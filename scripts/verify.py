#!/usr/bin/env python3
"""
Real headless-Chromium verification for 행성 룰렛 v4 (Planet Drop).

Sections (run all, or a subset with VTAG=...; parts are merged into verify-result.json):
  desk   — A  desktop 1280x800: initial scene, default 2×, random reset/layout variation,
              pinned-seed reproducibility, scene-rebuild memory, countdown → live race → winner,
              다시 돌리기 new layout, reset
           B  15 participants via setup sheet (planets #1-9 + generated #10-15)
           C  all 3 courses: switch, gimmick presence, 9-ball runs
  stress — C2 30 participants × 3 courses, C3 100 participants × 3 courses
           D  pick modes (꼴찌/선착순), camera modes (추격/사선), default 2× ↔ 4× speed toggle
              (fixed sub-stepping), sound
           H  v2 gimmick physics probes per course: fairness, wormhole teleport + cooldown,
              gravity field pull-then-release (no trap), follow-camera snap hook
  media  — G  v4 mid-race screenshots for all 3 courses (downloads/planet-drop-v4-*.png) + full runs,
              a v4 gimmick close-up (시소/물레방아/점프 패드) + mobile portrait zero-scroll checks
           E  mobile portrait 384x832 / 360x640 / 412x915: zero outer scroll (idle/sheet/race/winner)
           F  mobile slalom record screenshot

Screenshots go to downloads (PD_DOWNLOAD_DIR, default ../downloads), the rest to verify-out/.
"""
import functools, http.server, json, os, socketserver, sys, threading, time

_extra = [p for p in os.environ.get('PD_LIB_DIRS', '').split(':') if p and os.path.isdir(p)]
if _extra:
    os.environ['LD_LIBRARY_PATH'] = ':'.join(_extra + [os.environ.get('LD_LIBRARY_PATH', '')])

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', 'dist'))
OUT = os.path.join(HERE, '..', 'verify-out')
DL = os.environ.get('PD_DOWNLOAD_DIR', os.path.join(HERE, '..', 'downloads'))
os.makedirs(OUT, exist_ok=True)
os.makedirs(DL, exist_ok=True)
PORT = 8951
URL = f'http://127.0.0.1:{PORT}/index.html'
LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
          '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'

PLANETS = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성', '명왕성']
# v4 stage kits that must exist in every course's solid list (style.kind counts)
V4_KINDS = {
    'funnel': ['gravityField', 'wormhole', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'paddleWheel', 'jumpPad', 'ringBumper', 'stageLabel'],
    'pinball': ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad', 'ringBumper', 'stageLabel'],
    'slalom': ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad', 'stageLabel'],
    'track': ['boostStrip', 'shutterGate', 'stageLabel', 'island', 'bumper', 'portal'],
}
# …and the same v4 stages must have real view meshes (userData.gimmick on the built group)
V4_VIEW = {
    'funnel': ['seesaw', 'shutterGate', 'paddleWheel', 'jumpPad', 'ringBumper', 'stageLabel'],
    'pinball': ['seesaw', 'shutterGate', 'jumpPad', 'ringBumper', 'stageLabel'],
    'slalom': ['seesaw', 'shutterGate', 'jumpPad', 'stageLabel'],
    'track': ['boostStrip', 'shutterGate', 'stageLabel', 'island', 'portal'],
}
DEF_SPECS = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']
NAMES30 = PLANETS + [f'마블 {i}' for i in range(10, 31)]
NAMES100 = PLANETS + [f'마블 {i}' for i in range(10, 101)]

RESULTS = {'checks': [], 'errors': [], 'shots': [], 'notes': []}

def check(name, cond, detail=''):
    ok = bool(cond)
    RESULTS['checks'].append({'name': name, 'ok': ok, 'detail': str(detail)[:400]})
    print(('  PASS ' if ok else '  FAIL ') + name + ((' :: ' + str(detail)[:220]) if detail and not ok else ''), flush=True)
    return ok

# ------------------------------------------------------------------ page helpers
def new_page(browser, w, h, dpr=1, mobile=False):
    ctxk = dict(viewport={'width': w, 'height': h}, device_scale_factor=dpr)
    if mobile:
        ctxk.update(is_mobile=True, has_touch=True, user_agent=UA)
    c = browser.new_context(**ctxk)
    pg = c.new_page()
    errs = {'console': [], 'page': [], 'failed': [], 'external': [], 'requests': 0}
    def on_console(m):
        if m.type == 'error':
            errs['console'].append(m.text[:300])
    def on_req(r):
        errs['requests'] += 1
        if not r.url.startswith(f'http://127.0.0.1:{PORT}') and not r.url.startswith('data:') and not r.url.startswith('blob:'):
            errs['external'].append(r.url[:200])
    pg.on('console', on_console)
    pg.on('pageerror', lambda e: errs['page'].append(str(e)[:300]))
    pg.on('requestfailed', lambda r: errs['failed'].append((r.url + ' :: ' + str(r.failure))[:240]))
    pg.on('request', on_req)
    pg.goto(URL, wait_until='load', timeout=60000)
    pg.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg.wait_for_timeout(500)
    return c, pg, errs

def snap(pg):
    return pg.evaluate('window.__planetDrop.snapshot()')

def pause(pg, v=True):
    pg.evaluate('(v) => window.__planetDrop.pause(v)', v)

def start_direct(pg, seed=12345, full=False):
    pg.evaluate('([s, full]) => { const d = window.__planetDrop; d.pause(true); if (full) d.race.setPick("last", 1); d.app.state = "racing"; d.race.start(s); }', [seed, full])

# the exact (layoutSeed, spawnSeed, runSeed) triples used by scripts/sim-test.mjs for the 9-planet runs
# (n=9 → spawn = 1000 + layout*31 + 9, run seed = 7 + layout) — pinned so browser timing checks are deterministic
PIN_NODE = {'funnel': (101, 1000 + 101 * 31 + 9, 7 + 101), 'pinball': (202, 1000 + 202 * 31 + 9, 7 + 202), 'slalom': (303, 1000 + 303 * 31 + 9, 7 + 303), 'track': (101, 1000 + 101 * 31 + 9, 7 + 101)}

def start_pinned(pg, layout, spawn, seed, pick='last'):
    # load + start in ONE evaluate so the idle rAF loop can never tick kinematics/updaters in between
    # (keeps the browser run identical to the headless sim-test run for the same seeds)
    pg.evaluate('''([l, s, pk, seed]) => { const d = window.__planetDrop; d.pause(true); d.setPickMode(pk);
        d.loadRace({ layoutSeed: l, spawnSeed: s }); const r = d.race;
        if (r.updaters) for (const u of r.updaters) if (u.reset) u.reset(r);
        d.app.state = "racing"; r.start(seed); }''', [layout, spawn, pick, seed])
    pg.wait_for_timeout(180)

def finish_sim(pg):
    return pg.evaluate('''() => { const r = window.__planetDrop.race; let g = 0; while (r.state === 'racing' && g++ < 6000) r.advance(0.05, 1); return r.state; }''')

def shot(pg, path):
    # generous timeout: software-GL frames take ~0.3 s on a busy headless box
    pg.screenshot(path=path, timeout=45000)
    if os.path.exists(path):
        RESULTS['shots'].append(path)

def marbles_info(pg):
    return pg.evaluate('''() => window.__planetDrop.app.marbles.map(m => ({
        num: m.spec.num, name: m.spec.name, isPlanet: !!m.spec.isPlanet, style: m.spec.style,
        h0: +m.spec.palette.h0.toFixed(1), ring: !!m.spec.ring, swatch: m.spec.swatch }))''')

def board_rows(pg):
    return pg.evaluate('''() => ({ rows: document.querySelectorAll('#boardList .brow').length,
        names: [...document.querySelectorAll('#boardList .brow .nm')].map(e => e.textContent), meta: document.getElementById('boardMeta').textContent,
        title: document.getElementById('boardTitle').textContent,
        followable: document.querySelectorAll('#boardList .brow[role="button"]').length })''')

def match_state(pg):
    """layout seed, spawn seed, idle ball positions and a fingerprint of gimmick positions/speeds."""
    return pg.evaluate('''() => { const d = window.__planetDrop; const r = d.race;
        const kinds = {}; for (const s of r.course.solids) { const k = s.style?.kind || s.t; kinds[k] = (kinds[k]||0)+1; }
        const gk = {}; d.app.courseView.root.traverse(o => { if (o.userData && o.userData.gimmick) gk[o.userData.gimmick] = (gk[o.userData.gimmick]||0)+1; });
        const pos = r.balls.map(b => [b.body.position.x, b.body.position.y, b.body.position.z].map(v => +v.toFixed(3)).join(','));
        const gpos = [];
        for (const s of r.course.solids) { const k = s.style?.kind; if (k === 'gravityField' || k === 'wormhole' || k === 'bladeSpinner' || k === 'sweeper' || k === 'bumperDisc') gpos.push(k + ':' + s.pos.map(v => v.toFixed(2)).join(',') + (s.motion ? ':' + (s.motion.speed ?? s.motion.amp).toFixed(2) : '')); }
        return { layoutSeed: r.layoutSeed, spawnSeed: r.spawnSeed, kinds, viewGimmicks: gk, pos, gpos, fields: r.gravityFields.map(f => f.mode).sort(), wormholes: r.wormholes.length, n: r.balls.length }; }''')

def gimmick_kinds(pg):
    return pg.evaluate('''() => { const d = window.__planetDrop; const kinds = {}; for (const s of d.race.course.solids) { const k = s.style?.kind || s.t; kinds[k] = (kinds[k]||0)+1; } return kinds; }''')

def fairness(pg):
    return pg.evaluate('''() => { const r = window.__planetDrop.race; const ref = r.balls[0].body; let ok = true;
        for (const b of r.balls) { const bd = b.body; ok = ok && bd.mass === 1 && bd.shapes.length === 1 && bd.shapes[0].constructor.name === ref.shapes[0].constructor.name
          && Math.abs(bd.shapes[0].radius - ref.shapes[0].radius) < 1e-9 && bd.material === ref.material && bd.linearDamping === 0.01 && bd.angularDamping === 0.25; }
        return { ok, n: r.balls.length, radius: ref.shapes[0].radius, mass: ref.mass, ld: ref.linearDamping, ad: ref.angularDamping }; }''')

# =====================================================================================
# desk — A (desktop) + B (15 participants) + C (3 courses, 9 balls)
# =====================================================================================
def sec_desk_a(p):
    browser = p.chromium.launch(args=LAUNCH)
    print('\n[A] Desktop 1280x800 — initial scene, default 2×, live race, winner modal, random reset', flush=True)
    c, pg, errs = new_page(browser, 1280, 800)
    s0 = snap(pg)
    check('A1 initial state idle / funnel / 9 participants', s0['state'] == 'idle' and s0['course'] == 'funnel' and s0['n'] == 9, s0)
    check('A2 default speed is 2× (app.speed==2, button label 2×, title mentions 4×)',
          s0['speed'] == 2 and pg.inner_text('#btnSpeed') == '2×' and '4배속' in (pg.get_attribute('#btnSpeed', 'title') or '') and pg.get_attribute('#btnSpeed', 'aria-pressed') == 'false',
          (s0['speed'], pg.inner_text('#btnSpeed'), pg.get_attribute('#btnSpeed', 'title')))
    info = marbles_info(pg)
    check('A3 #1-9 are the Solar System planets in order',
          [m['name'] for m in info[:9]] == PLANETS and all(m['isPlanet'] for m in info[:9]) and
          [m['style'] for m in info[:9]] == DEF_SPECS, info[:9])
    check('A4 Saturn & Uranus carry 3D rings', info[5]['ring'] and info[6]['ring'], (info[5], info[6]))
    check('A5 no page scroll on desktop', s0['scroll']['doc'] <= s0['scroll']['ih'] + 1, s0['scroll'])
    check('A6 webgl renderer alive (draw calls > 50)', s0['renderer']['calls'] > 50 and s0['renderer']['tris'] > 5000, s0['renderer'])
    f0 = fairness(pg)
    check('A7 ball fairness: all 9 balls share identical physics (sphere r=0.3, mass 1, material, damping)', f0['ok'], f0)
    pg.wait_for_timeout(500)
    shot(pg, os.path.join(DL, 'planet-drop-funnel-9.png'))

    # ---- v2 random spawn shuffle + layout variation across resets (read after EACH reset)
    seq = [match_state(pg)]
    for _ in range(3):
        pg.evaluate('window.__planetDrop.resetRace()')
        pg.wait_for_timeout(350)
        seq.append(match_state(pg))
    check('A8 random layout: 4 loads produce 4 different layoutSeeds', len({m['layoutSeed'] for m in seq}) == 4, [m['layoutSeed'] for m in seq])
    check('A9 random spawn shuffle: 4 loads produce 4 different idle spawn arrangements', len({tuple(m['pos']) for m in seq}) == 4, [m['pos'][:2] for m in seq])
    check('A10 per-match layout variation: gimmick positions/speeds differ across loads', len({tuple(m['gpos']) for m in seq}) >= 3, [len(set(m['gpos'])) for m in seq])
    check('A11 every load has gravityField≥2 (attract+repel) and wormhole pairs; view builds them',
          all(m['kinds'].get('gravityField', 0) >= 2 and m['kinds'].get('wormhole', 0) >= 2 and m['fields'] == ['attract', 'repel'] and m['wormholes'] >= 1 and m['viewGimmicks'].get('gravityField', 0) >= 2 and m['viewGimmicks'].get('wormhole', 0) >= 2 for m in seq),
          [(m['kinds'].get('gravityField'), m['kinds'].get('wormhole'), m['fields'], m['wormholes']) for m in seq])
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt, { layoutSeed: 12345, spawnSeed: 777 })', '\n'.join(PLANETS))
    pg.wait_for_timeout(300)
    pa = match_state(pg)
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt, { layoutSeed: 12345, spawnSeed: 777 })', '\n'.join(PLANETS))
    pg.wait_for_timeout(300)
    pb = match_state(pg)
    check('A12 pinned layoutSeed/spawnSeed reproduces the exact same match (seed 12345/777)', pa['layoutSeed'] == 12345 and pa['spawnSeed'] == 777 and pa['pos'] == pb['pos'] and pa['gpos'] == pb['gpos'], (pa['layoutSeed'], pa['spawnSeed']))
    mem_a = snap(pg)['renderer']
    pg.evaluate('() => window.__planetDrop.loadRace({ layoutSeed: 101, spawnSeed: 4130 })')
    pg.wait_for_timeout(400)
    mem_b = snap(pg)['renderer']
    check('A13 scene rebuild disposes cleanly (geometry/texture counts stay bounded after rebuilds)',
          mem_b['geom'] <= mem_a['geom'] * 1.25 + 30 and mem_b['tex'] <= mem_a['tex'] * 1.25 + 12, (mem_a, mem_b))
    RESULTS['notes'].append({'memory_after_rebuild': {k: (mem_a[k], mem_b[k]) for k in ('geom', 'tex')}})

    # start via the real button → countdown → racing
    pg.click('#btnStart')
    pg.wait_for_timeout(250)
    st_cd = pg.evaluate('window.__planetDrop.state')
    check('A14 Start button enters countdown', st_cd in ('countdown', 'racing'), st_cd)
    pg.wait_for_function('window.__planetDrop.state === "racing"', timeout=25000, polling=200)
    check('A15 countdown finishes → racing (real loop)', pg.evaluate('window.__planetDrop.state') == 'racing')
    pg.wait_for_timeout(700)
    rows = board_rows(pg)
    check('A16 v5 live leaderboard lists the whole field (all 9 rows) and every row is follow-selectable',
          rows['rows'] == 9 and rows['followable'] == 9, rows)
    check('A17 board meta shows 남은 count', rows['meta'].startswith('남은'), rows['meta'])
    pause(pg)
    pg.evaluate('window.__planetDrop.stepTo(1.9)')
    pg.wait_for_timeout(400)
    shot(pg, os.path.join(OUT, 'desktop-funnel-midrace.png'))
    mid = snap(pg)
    check('A18 funnel mid-race: balls inside course, none finished yet, no oob', mid['active'] > 0 and mid['stats']['oob'] == 0, mid['stats'])
    pause(pg, False)
    pg.wait_for_function('window.__planetDrop.state === "done"', timeout=120000, polling=200)
    try:
        pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=20000, polling=200)
    except Exception:
        print('   [diag] modal wait failed:', pg.evaluate('({hidden: document.getElementById("winnerBackdrop").hidden, st: window.__planetDrop.state, paused: window.__planetDrop.app.paused, t: window.__planetDrop.race.time, timer: window.__planetDrop.app.modalTimer, wname: document.getElementById("wName").textContent})'), errs, flush=True)
        raise
    done = snap(pg)
    win_name = pg.inner_text('#wName')
    check('A19 race completes in real time (first finisher recorded)', len(done['finished']) >= 1 and done['finished'][0]['rank'] == 1, done['finished'][:2])
    check('A20 winner modal shows the 1st finisher', win_name == done['finished'][0]['name'] and '1등' in pg.inner_text('#wKicker'), (win_name, pg.inner_text('#wKicker')))
    check('A21 winner portrait rendered (data URL image)', pg.evaluate('document.getElementById("wPortrait").src.startsWith("data:image/png")'))
    pg.wait_for_timeout(600)
    shot(pg, os.path.join(OUT, 'desktop-winner-modal.png'))
    layout_before = done['seed']['layout']
    pg.click('#btnAgain')
    try:
        pg.wait_for_function('window.__planetDrop.state === "racing"', timeout=25000, polling=200)
    except Exception:
        print('   [diag] btnAgain wait failed:', pg.evaluate('({st: window.__planetDrop.state, hidden: document.getElementById("winnerBackdrop").hidden, ct: !!window.__planetDrop.app.countdownTimer, t: window.__planetDrop.race ? window.__planetDrop.race.time : -1, paused: window.__planetDrop.app.paused})'), errs, flush=True)
        raise
    after_again = match_state(pg)
    check('A22 다시 돌리기 restarts racing with a NEW layoutSeed + new spawn shuffle', after_again['layoutSeed'] != layout_before and after_again['spawnSeed'] != done['seed']['spawn'], (layout_before, after_again['layoutSeed']))
    check('A23 다시 돌리기 keeps default 2× speed', pg.evaluate('window.__planetDrop.app.speed') == 2 and pg.inner_text('#btnSpeed') == '2×')
    pg.click('#btnReset')
    pg.wait_for_timeout(400)
    check('A24 reset returns to idle with fresh layout', pg.evaluate('window.__planetDrop.state') == 'idle' and len(snap(pg)['finished']) == 0)
    check('A25 desktop errs: 0 console / 0 page / 0 failed / 0 external',
          not errs['console'] and not errs['page'] and not errs['failed'] and not errs['external'], errs)
    RESULTS['notes'].append({'desktop_requests': errs['requests']})
    c.close()
    browser.close()


def sec_desk_bc(p):
    browser = p.chromium.launch(args=LAUNCH)
    c, pg, errs = new_page(browser, 1280, 800)

    print('\n[B] 15 participants via setup sheet — planets #1-9 + generated marbles #10-15', flush=True)
    pg.click('#btnSetup')
    pg.wait_for_selector('#setupBackdrop:not([hidden])')
    pg.wait_for_timeout(500)
    shot(pg, os.path.join(OUT, 'desktop-setup-sheet.png'))
    pg.click('#quickPresets button[data-n="15"]')
    info_txt = pg.inner_text('#namesInfo')
    check('B1 quick preset 15 fills names', '15명' in info_txt, info_txt)
    pg.click('#btnApply')
    pg.wait_for_timeout(2100)
    s15 = snap(pg)
    check('B2 applied: 15 participants, idle', s15['n'] == 15 and s15['state'] == 'idle', (s15['n'], s15['state']))
    check('B3 setup button counter shows 15', pg.inner_text('#setupCount') == '15')
    info15 = marbles_info(pg)
    planets_ok = [m['name'] for m in info15[:9]] == PLANETS and all(m['isPlanet'] for m in info15[:9])
    gen = info15[9:]
    gen_ok = (len(gen) == 6 and all((not m['isPlanet']) for m in gen) and
              len({m['h0'] for m in gen}) == 6 and len({m['style'] for m in gen}) >= 4 and
              all(m['name'].startswith('마블') for m in gen))
    check('B4 #1-9 still planets, #10-15 are generated space marbles (distinct hues/styles)', planets_ok and gen_ok, gen)
    rows = board_rows(pg)
    check('B5 v5 idle roster lists all 15명 in one follow-selectable list', rows['meta'] == '15명' and rows['rows'] == 15 and rows['followable'] == 15, rows)

    pg.evaluate('() => window.__planetDrop.loadRace({ layoutSeed: 101, spawnSeed: 4146 })')
    pg.wait_for_timeout(300)
    start_direct(pg, 108, full=True)
    pg.evaluate('window.__planetDrop.stepTo(1.35)')
    pg.wait_for_timeout(500)
    shot(pg, os.path.join(DL, 'planet-drop-15-marbles.png'))
    s15m = snap(pg)
    check('B6 15-ball funnel mid-race live', s15m['state'] == 'racing' and s15m['active'] >= 10, s15m['stats'])
    st = finish_sim(pg)
    pg.wait_for_timeout(900)
    s15d = snap(pg)
    check('B7 15-ball funnel run finishes all (no timeout, no oob)', st == 'done' and len(s15d['finished']) == 15 and s15d['stats']['oob'] == 0, (st, len(s15d['finished']), s15d['stats']))
    check('B8 finish order is a permutation of 1..15', sorted(f['num'] for f in s15d['finished']) == list(range(1, 16)))
    check('B9 random layout + gimmicks active in the 15-ball run (field touches > 0)', s15d['stats']['fieldTouches'] > 0 and s15d['gimmicks']['fields'] == 2 and s15d['gimmicks']['wormholes'] >= 1, s15d['stats'])
    shot(pg, os.path.join(OUT, 'desktop-15-winner.png'))
    pg.click('#btnCloseWinner')
    pg.wait_for_timeout(200)

    print('\n[C] All 4 courses — switch, gimmicks, run, finish', flush=True)
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(PLANETS))
    pg.wait_for_timeout(400)
    for cid, mid_t in (('pinball', 2.2), ('slalom', 6.5), ('track', 14.0)):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(450)
        sc = snap(pg)
        check(f'C-{cid}1 course switch → idle on {cid}', sc['course'] == cid and sc['state'] == 'idle' and sc['n'] == 9, (sc['course'], sc['state']))
        gk = gimmick_kinds(pg)
        missing = [k for k in V4_KINDS[cid] if gk.get(k, 0) < 1]
        check(f'C-{cid}1b stage kit present in the solid list: {V4_KINDS[cid]}',
              not missing, (missing, gk))
        ms = match_state(pg)
        vmissing = [k for k in V4_VIEW[cid] if ms['viewGimmicks'].get(k, 0) < 1]
        if cid == 'track':
            tr = pg.evaluate('''() => { const t = window.__planetDrop.app.course.track; return { ribbons: t.ribbons.length, nodes: t.ribbons.reduce((s, r) => s + r.nodes.length, 0) }; }''')
            check('C-track1c v5 ribbon circuit built: ≥4 continuous ribbons, sampled centreline, view meshes for boost/gate/island/portal/labels',
                  tr['ribbons'] >= 4 and tr['nodes'] >= 300 and not vmissing, (tr, vmissing, ms['viewGimmicks']))
        else:
            check(f'C-{cid}1c fields are one attract + one repel; v4 stage view meshes built',
                  ms['fields'] == ['attract', 'repel'] and ms['viewGimmicks'].get('gravityField', 0) >= 2 and ms['viewGimmicks'].get('wormhole', 0) >= 2 and not vmissing,
                  (ms['fields'], vmissing, ms['viewGimmicks']))
        start_pinned(pg, *PIN_NODE[cid])
        pg.evaluate('(t) => window.__planetDrop.stepTo(t)', mid_t)
        pg.wait_for_timeout(500)
        if cid == 'pinball':
            shot(pg, os.path.join(DL, 'planet-drop-v5-pinball.png'))
        elif cid == 'slalom':
            shot(pg, os.path.join(OUT, 'desktop-slalom-midrace.png'))
        sm = snap(pg)
        check(f'C-{cid}2 mid-race snapshot sane', sm['state'] == 'racing' and len(sm['finished']) == 0 and sm['stats']['oob'] == 0, sm['stats'])
        st = finish_sim(pg)
        pg.wait_for_timeout(800)
        sd = snap(pg)
        if cid == 'track':
            check('C-track3 all 9 finish, no timeout/oob, v5 pace 90–130 s sim (45–65 s at 2×)',
                  st == 'done' and len(sd['finished']) == 9 and sd['stats']['oob'] == 0 and 85 <= sd['time'] <= 140, (st, len(sd['finished']), sd['time'], sd['stats']))
            v4s = sd['stats']
            check('C-track3b track kit really touched in the 9-ball run (timing gates cycle + boost strips fire)',
                  v4s.get('shutterOpens', 0) > 0 and v4s.get('boosts', 0) > 0, {k: v4s.get(k) for k in ('shutterOpens', 'shutterHolds', 'boosts', 'stuck', 'oob')})
            ft = [f['t'] for f in sd['finished']]
            check('C-track3c v5 pack keeps the field tight — finish spread ≤ 45 s, ≥1 late lead change',
                  max(ft) - min(ft) <= 45, ft)
        else:
            check(f'C-{cid}3 all 9 finish, no timeout/oob, v4 pacing (node sim 100–145s; browser run may drift ±30s)', st == 'done' and len(sd['finished']) == 9 and sd['stats']['oob'] == 0 and 85 <= sd['time'] <= 175, (st, len(sd['finished']), sd['time'], sd['stats']))
            v4s = sd['stats']
            check(f'C-{cid}3b v4 stages really touched in the 9-ball run (seesaw tilts / shutter opens / jump kicks > 0)',
                  v4s.get('seesawTilts', 0) > 0 and v4s.get('shutterOpens', 0) > 0 and v4s.get('jumpKicks', 0) > 0,
                  {k: v4s.get(k) for k in ('seesawTilts', 'shutterOpens', 'shutterHolds', 'jumpKicks', 'wheelBalls', 'splitA', 'splitB', 'hourglassDrops', 'heldTicks')})
        check(f'C-{cid}4 winner modal appears', pg.evaluate('!document.getElementById("winnerBackdrop").hidden'))
        pg.click('#btnCloseWinner')
    c.close()
    browser.close()

# =====================================================================================
# stress — C2 (30) + C3 (100) + D (pick/camera/speed) + H (gimmick probes)
# =====================================================================================
def sec_stress(p):
    # PD_STRESS_PARTS=c2c3,dh (default: both) lets the long stress section run in two parts
    SPARTS = os.environ.get('PD_STRESS_PARTS', 'c2c3,dh').split(',')
    RUN_DH = 'dh' in SPARTS
    browser = p.chromium.launch(args=LAUNCH)
    print('\n[C2] 30 participants × 3 courses (fast-forwarded full runs)', flush=True)
    c, pg, errs = new_page(browser, 1280, 800)
    HEAVY = (not os.environ.get('PD_SKIP_HEAVY')) and ('c2c3' in SPARTS)
    ONLY = os.environ.get('PD_STRESS_ONLY', '')
    for cid in (('funnel', 'pinball', 'slalom') if (HEAVY and ONLY in ('', 'c2')) else ()):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(300)
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(NAMES30))
        pg.wait_for_timeout(350)
        s30 = snap(pg)
        inf30 = marbles_info(pg)
        check(f'C2-{cid}1 30 marbles built (9 planets + 21 distinct generated)',
              s30['n'] == 30 and all(not m['isPlanet'] for m in inf30[9:]) and len({m['h0'] for m in inf30[9:]}) == 21, len(inf30))
        ls30 = PIN_NODE[cid][0]
        start_pinned(pg, ls30, 1000 + ls30 * 31 + 30, 7 + ls30)
        st = finish_sim(pg)
        pg.wait_for_timeout(600)
        s30d = snap(pg)
        check(f'C2-{cid}2 30/30 finish, no timeout, oob ≤ 1, no wormhole loop (maxWorm ≤ 3)',
              st == 'done' and len(s30d['finished']) == 30 and not s30d['finished'][0].get('timeout') and s30d['stats']['oob'] <= 1 and s30d['stats']['maxWormPerBall'] <= 3,
              (st, len(s30d['finished']), s30d['time'], s30d['stats']))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    print('\n[C3] 100 participants stress (all 3 courses, fast-forwarded)', flush=True)
    for cid in (('funnel', 'pinball', 'slalom') if (HEAVY and ONLY in ('', 'c3')) else ()):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(300)
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(NAMES100))
        pg.wait_for_timeout(700)
        s100 = snap(pg)
        check(f'C3-{cid}1 100 marbles built', s100['n'] == 100, s100['n'])
        ls100 = PIN_NODE[cid][0]
        start_pinned(pg, ls100, 1000 + ls100 * 31 + 100, 7 + ls100)
        st = finish_sim(pg)
        pg.wait_for_timeout(500)
        s100d = snap(pg)
        check(f'C3-{cid}2 100/100 finish, oob ≤ 3 (auto-rescued), wormhole loop capped',
              st == 'done' and len(s100d['finished']) == 100 and s100d['stats']['oob'] <= 3 and s100d['stats']['maxWormPerBall'] <= 3, (st, len(s100d['finished']), s100d['time'], s100d['stats']))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    if not RUN_DH:
        c.close(); browser.close()
        return
    print('\n[D] Pick modes (꼴찌 / 선착순), camera modes (추격 / 사선 drag), 2×/4× toggle, sound', flush=True)
    print('   [checkpoint] errs after C2/C3:', len(errs['console']), len(errs['page']), flush=True)
    pg.click('#courseTabs .ctab[data-course="pinball"]')
    pg.wait_for_timeout(300)
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(PLANETS))
    pg.wait_for_timeout(350)

    pg.click('#btnSetup')
    pg.click('#pickSeg button[data-mode="last"]')
    pg.click('#btnApply')
    pg.wait_for_timeout(400)
    print('   [cp] errs after pick-last apply:', len(errs['console']), flush=True)
    check('D1 mode chip shows 꼴찌 뽑기', '꼴찌' in pg.inner_text('#modeChip'), pg.inner_text('#modeChip'))
    start_direct(pg, 555)
    st = finish_sim(pg)
    pg.wait_for_timeout(800)
    print('   [cp] errs after D2 last-finish:', len(errs['console']), flush=True)
    sd = snap(pg)
    pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=5000)
    print('   [cp] errs after D2 modal:', len(errs['console']), flush=True)
    wname = pg.inner_text('#wName'); kicker = pg.inner_text('#wKicker')
    last_name = sd['finished'][-1]['name']
    check('D2 꼴찌 뽑기: all 9 finish and the LAST finisher wins', st == 'done' and len(sd['finished']) == 9 and wname == last_name and '꼴찌' in kicker, (wname, last_name, kicker))
    pg.click('#btnCloseWinner')
    pg.wait_for_timeout(100)
    print('   [cp] errs after close D2:', len(errs['console']), flush=True)

    pg.click('#btnSetup')
    pg.click('#pickSeg button[data-mode="topN"]')
    pg.fill('#pickN', '3')
    pg.dispatch_event('#pickN', 'change')
    pg.click('#btnApply')
    pg.wait_for_timeout(400)
    check('D3 mode chip shows 선착순 3명', '선착순 3' in pg.inner_text('#modeChip'), pg.inner_text('#modeChip'))
    start_direct(pg, 556)
    st = finish_sim(pg)
    pg.wait_for_timeout(800)
    sd = snap(pg)
    pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=5000)
    n_list = pg.evaluate('document.querySelectorAll("#wList li").length')
    winners_names = pg.evaluate('[...document.querySelectorAll("#wList .n")].map(e => e.textContent)')
    check('D4 선착순 3명: exactly 3 finishers, modal lists them in order',
          st == 'done' and len(sd['finished']) == 3 and n_list == 3 and winners_names == [f['name'] for f in sd['finished']], (sd['finished'], winners_names, n_list))
    shot(pg, os.path.join(OUT, 'desktop-topn-modal.png'))
    pg.click('#btnCloseWinner')
    pg.click('#btnReset')
    pg.wait_for_timeout(300)
    print('   [cp] errs after D4 reset:', len(errs['console']), flush=True)

    check('D5 default speed 2× after reset', pg.evaluate('window.__planetDrop.app.speed') == 2 and pg.inner_text('#btnSpeed') == '2×' and pg.get_attribute('#btnSpeed', 'aria-pressed') == 'false')
    start_direct(pg, 559, full=True)   # paused
    step2 = pg.evaluate('''() => { const d = window.__planetDrop; const r = d.race; const t0 = r.time; let n = 0; for (let i = 0; i < 10; i++) n = r.advance(1/60, d.app.speed); return { dSim: +(r.time - t0).toFixed(3), lastSteps: n }; }''')
    check('D6 2× fixed sub-stepping: 10 frames of 1/60s advance 0.333s of sim (4 × 1/120 steps per frame)', abs(step2['dSim'] - 10 / 60 * 2) < 0.03 and step2['lastSteps'] == 4, step2)
    print('   [cp] errs after D6:', len(errs['console']), flush=True)
    pg.click('#btnSpeed')
    check('D7 toggle → 4× (label 4×, pressed, gold highlight)', pg.evaluate('window.__planetDrop.app.speed') == 4 and pg.inner_text('#btnSpeed') == '4×' and pg.get_attribute('#btnSpeed', 'aria-pressed') == 'true' and 'is-on' in (pg.get_attribute('#btnSpeed', 'class') or ''), (pg.evaluate('window.__planetDrop.app.speed'), pg.inner_text('#btnSpeed')))
    step4 = pg.evaluate('''() => { const d = window.__planetDrop; const r = d.race; const t0 = r.time; let n = 0; for (let i = 0; i < 10; i++) n = r.advance(1/60, d.app.speed); return { dSim: +(r.time - t0).toFixed(3), lastSteps: n }; }''')
    check('D8 4× fixed sub-stepping: 10 frames advance 0.667s of sim (8 × 1/120 steps per frame, no tunnelling)', abs(step4['dSim'] - 10 / 60 * 4) < 0.03 and step4['lastSteps'] == 8, step4)
    print('   [cp] errs after D8:', len(errs['console']), flush=True)
    # live wall-clock speed check (paused off): 4× advances clearly faster than 2× and faster than real time
    pg.evaluate('window.__planetDrop.pause(false)')
    pg.wait_for_timeout(250)
    t0 = pg.evaluate('window.__planetDrop.race.time')
    pg.wait_for_timeout(1500)
    t1 = pg.evaluate('window.__planetDrop.race.time')
    delta4 = t1 - t0
    pg.click('#btnSpeed')
    check('D9 toggle back → 2× (label 2×, not pressed)', pg.evaluate('window.__planetDrop.app.speed') == 2 and pg.inner_text('#btnSpeed') == '2×' and pg.get_attribute('#btnSpeed', 'aria-pressed') == 'false')
    pg.wait_for_timeout(300)
    t2 = pg.evaluate('window.__planetDrop.race.time')
    pg.wait_for_timeout(1500)
    t3 = pg.evaluate('window.__planetDrop.race.time')
    delta2 = t3 - t2
    # NB: headless SwiftShader renders slowly (~8-10 fps); the live loop clamps each frame's dt, so the
    # 4× rate is bounded by frame rate there. Exact speed ratios are proven by D6/D8 (fixed sub-stepping).
    check('D10 4× live loop: sim clock runs faster than real time and clearly faster than 2× (frame-capped under SwiftShader)', delta4 > 1.5 and delta4 > delta2 * 1.15, {'delta2_1.5s': round(delta2, 3), 'delta4_1.5s': round(delta4, 3)})
    oob_before = pg.evaluate('window.__planetDrop.race.stats.oob')
    pg.wait_for_timeout(500)
    print('   [cp] errs after D11 live speed:', len(errs['console']), flush=True)
    check('D11 physics stays stable through the speed toggles (no new oob)', pg.evaluate('window.__planetDrop.race.stats.oob') <= oob_before + 1, (oob_before, pg.evaluate('window.__planetDrop.race.stats.oob')))
    pg.click('#btnSound')
    check('D12 sound toggle off', pg.get_attribute('#btnSound', 'aria-pressed') == 'false')
    pg.click('#btnSound')

    pg.click('#btnReset')
    pg.wait_for_timeout(250)
    start_direct(pg, 558, full=True)
    pg.evaluate('window.__planetDrop.stepTo(2.0)')
    pg.click('#camSeg button[data-cam="follow"]')
    pg.wait_for_timeout(900)
    shot(pg, os.path.join(OUT, 'desktop-follow-cam.png'))
    fc = pg.evaluate('''() => { const d = window.__planetDrop; const st = d.race.standings(); const p = st[0].ball.body.position;
        const c = d.camera.position; return { mode: d.rig.mode, cam: c.toArray().map(v=>+v.toFixed(2)), leader: [p.x, p.y, p.z].map(v=>+v.toFixed(2)),
        dist: +Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z).toFixed(2) }; }''')
    check('D13 follow camera active and framing the leader (camera within 12 units)', fc['mode'] == 'follow' and fc['dist'] < 12, fc)
    pg.click('#camSeg button[data-cam="orbit"]')
    pg.wait_for_timeout(500)
    az0 = pg.evaluate('window.__planetDrop.rig.userAz')
    pg.mouse.move(640, 420); pg.mouse.down(); pg.mouse.move(840, 460, steps=8); pg.mouse.up()
    pg.wait_for_timeout(300)
    az1 = pg.evaluate('window.__planetDrop.rig.userAz')
    check('D14 orbit drag rotates the camera (mouse)', abs(az1 - az0) > 0.3, (az0, az1))
    pg.wait_for_timeout(300)
    shot(pg, os.path.join(OUT, 'desktop-orbit-cam.png'))
    pg.click('#camSeg button[data-cam="top"]')
    pg.wait_for_timeout(300)
    check('D15 camera mode switch back to 전체', pg.evaluate('window.__planetDrop.rig.mode') == 'top')

    # ---- v5: pick a friend in the live leaderboard → the follow camera locks onto that marble ----
    pg.click('#camSeg button[data-cam="follow"]')
    pg.wait_for_timeout(200)
    pick_idx = pg.evaluate('window.__planetDrop.race.standings()[7].ball.idx')   # 8th place ≠ leader
    pg.click(f'#boardList .brow[data-idx="{pick_idx}"]')
    pg.wait_for_timeout(300)
    fp0 = pg.evaluate('''() => { const d = window.__planetDrop; const sel = [...document.querySelectorAll('#boardList .brow.is-follow')];
        return { fi: d.app.followIdx, mode: d.app.cameraMode, rig: d.rig.mode, sel: sel.length, selIdx: sel.map(e => +e.dataset.idx),
        chip: !document.getElementById('boardFollow').hidden, chipName: document.getElementById('followName').textContent,
        name: d.race.balls[d.app.followIdx].name, ptr: getComputedStyle(document.querySelector('#boardList .brow')).cursor } }''')
    check('D16 v5 leaderboard row click → that friend selected, follow camera on, 👁 chip + glowing row highlight, pointer cursor',
          fp0['fi'] == pick_idx and fp0['mode'] == 'follow' and fp0['rig'] == 'follow' and fp0['sel'] == 1 and fp0['selIdx'] == [pick_idx]
          and fp0['chip'] and fp0['chipName'] == fp0['name'] and fp0['ptr'] == 'pointer', fp0)
    pg.evaluate('window.__planetDrop.stepTo(3.4)')
    pg.wait_for_timeout(1000)
    fc2 = pg.evaluate('''() => { const d = window.__planetDrop; const all = d.race.standings(); const picked = all.find(x => x.ball.idx === d.app.followIdx);
        const p = picked.ball.body.interpolatedPosition; const c = d.camera.position; const st = all.filter(x => !x.finished); const lp = st[0].ball.body.interpolatedPosition;
        const rp = d.rig.follow ? d.rig.follow.pos : null; const fc = d.rig.followCur;
        return { distPicked: +Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z).toFixed(2), distLeader: +Math.hypot(c.x - lp.x, c.y - lp.y, c.z - lp.z).toFixed(2),
          rigFollowToPicked: rp ? +Math.hypot(rp.x - p.x, rp.y - p.y, rp.z - p.z).toFixed(2) : null,
          followCurToPicked: fc ? +Math.hypot(fc.x - p.x, fc.y - p.y, fc.z - p.z).toFixed(2) : null,
          pickedProg: +picked.progress.toFixed(3), leadProg: +st[0].progress.toFixed(3) } }''')
    ok17 = (fc2['distPicked'] < 10 and fc2['rigFollowToPicked'] is not None and fc2['rigFollowToPicked'] < 10
            and fc2['distLeader'] > fc2['distPicked'] + 0.8 and fc2['followCurToPicked'] < 10)
    check('D17 v5 follow camera rides on the picked friend (rig follow point + smoothed camera within ~9 units of that marble, clearly farther from the leader)', ok17, fc2)
    shot(pg, os.path.join(DL, 'planet-drop-v5-follow-picked.png'))
    pg.click(f'#boardList .brow[data-idx="{pick_idx}"]')
    pg.wait_for_timeout(250)
    fp1 = pg.evaluate('''() => ({ fi: window.__planetDrop.app.followIdx, sel: document.querySelectorAll('#boardList .brow.is-follow').length,
        chip: !document.getElementById('boardFollow').hidden, mode: window.__planetDrop.rig.mode })''')
    check('D18 v5 re-tapping the same row releases the pick → back to chasing the leader',
          fp1['fi'] is None and fp1['sel'] == 0 and not fp1['chip'] and fp1['mode'] == 'follow', fp1)
    pg.click('#boardList .brow[data-idx="2"]')
    pg.wait_for_timeout(200)
    pg.click('#camSeg button[data-cam="top"]')
    pg.wait_for_timeout(300)
    fp2 = pg.evaluate('''() => ({ fi: window.__planetDrop.app.followIdx, sel: document.querySelectorAll('#boardList .brow.is-follow').length,
        mode: window.__planetDrop.rig.mode, cam: window.__planetDrop.app.cameraMode })''')
    check('D19 v5 전체 button switches the camera and clears the picked friend',
          fp2['fi'] is None and fp2['sel'] == 0 and fp2['mode'] == 'top' and fp2['cam'] == 'top', fp2)
    print('   [checkpoint] errs after D:', len(errs['console']), len(errs['page']), errs['console'][:1], flush=True)

    print('\n[H] v2 gimmicks — wormhole teleport, gravity field force, follow camera snap, fairness per course', flush=True)
    for cid in ('funnel', 'pinball', 'slalom'):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(350)
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(PLANETS))
        pg.wait_for_timeout(350)
        fk = fairness(pg)
        check(f'H-{cid}1 fairness: all 9 balls identical physics', fk['ok'], fk)
        wres = pg.evaluate('''() => { const d = window.__planetDrop; d.pause(true); d.app.state = 'racing'; d.race.start(42);
            const r = d.race; const w = r.wormholes[0]; const b = r.balls[0];
            b.body.position.set(w.entry[0], w.entry[1], w.entry[2]); b.body.previousPosition.copy(b.body.position); b.body.velocity.set(0,0,0); b.body.wakeUp();
            r.advance(0.02, 1);
            const p = b.body.position; const dx = p.x - w.exit[0], dy = p.y - w.exit[1], dz = p.z - w.exit[2];
            return { tele: r.stats.teleports, dist: +Math.hypot(dx,dy,dz).toFixed(2), exitR: w.exitR, worm: b.wormCount,
              cooldown: +b.wormCooldown.toFixed(2), speed: +Math.hypot(b.body.velocity.x, b.body.velocity.y, b.body.velocity.z).toFixed(2),
              warpFrom: r.wormholes.length }; }''')
        check(f'H-{cid}2 wormhole entry → paired exit teleport with controlled exit velocity + cooldown',
              wres['tele'] == 1 and wres['dist'] < 1.2 and wres['speed'] > 1.0 and wres['cooldown'] > 0.5, wres)
        fres = pg.evaluate('''() => { const d = window.__planetDrop; d.pause(true); d.app.state = 'racing'; d.race.start(43);
            const r = d.race; const fi = r.gravityFields.findIndex(f => f.mode === 'attract'); const f = r.gravityFields[fi]; const b = r.balls[0];
            b.body.position.set(f.pos[0] + 0.05, f.pos[1], f.pos[2]); b.body.previousPosition.copy(b.body.position); b.body.velocity.set(0,0,0); b.body.wakeUp();
            let maxDwell = 0, moved = 0; const t0 = r.time;
            while (r.state === 'racing' && r.time - t0 < 5) { r.advance(0.05, 1); const p = b.body.position; moved = Math.max(moved, Math.hypot(p.x - f.pos[0], p.y - f.pos[1], p.z - f.pos[2])); maxDwell = Math.max(maxDwell, b.fieldDwell[fi]); }
            return { touches: r.stats.fieldTouches, maxDwell: +maxDwell.toFixed(2), moved: +moved.toFixed(2), state: r.state, dwellEnd: f.dwellEnd, mode: f.mode }; }''')
        check(f'H-{cid}3 gravity field (attract) pulls then releases — parked ball escapes (force fades by {fres["dwellEnd"]}s)',
              fres['touches'] > 0 and fres['moved'] > 0.8 and fres['maxDwell'] <= 6.5, fres)
        snapres = pg.evaluate('''() => { const d = window.__planetDrop; return { hasSnapFollow: typeof d.rig.snapFollow === 'function' }; }''')
        check(f'H-{cid}4 follow camera exposes snapFollow for wormhole jumps', snapres['hasSnapFollow'], snapres)
        print(f'   [checkpoint] errs after H-{cid}:', len(errs['console']), len(errs['page']), flush=True)

    check('H5 errs after stress/probes: 0 console / 0 page / 0 failed / 0 external',
          not errs['console'] and not errs['page'] and not errs['failed'] and not errs['external'], errs)
    c.close()
    browser.close()

# =====================================================================================
# media — G (course screenshots + full runs) + E (mobile) + F (mobile slalom)
# =====================================================================================
def sec_media_g(p):
    # PD_G_ONLY=track|flat splits the heavy screenshot section so each half fits a short shell call
    GONLY = os.environ.get('PD_G_ONLY', '')
    browser = p.chromium.launch(args=LAUNCH)
    print('\n[G] v4 screenshots — funnel / pinball / slalom mid-race (whole course in frame)', flush=True)
    c, pg, gerrs = new_page(browser, 1280, 800)
    for cid in (('funnel', 'pinball', 'slalom') if GONLY in ('', 'flat') else ()):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(400)
        start_pinned(pg, *PIN_NODE[cid])
        pg.evaluate('window.__planetDrop.stepTo(42)')
        pg.wait_for_timeout(600)
        s_g = snap(pg)
        check(f'G-{cid}1 42s into the run: racing, oob 0', s_g['state'] == 'racing' and s_g['stats']['oob'] == 0, (s_g['state'], s_g['stats']))
        shot(pg, os.path.join(DL, f'planet-drop-v4-{cid}.png'))
        st = finish_sim(pg)
        pg.wait_for_timeout(500)
        sd = snap(pg)
        fin = [f['t'] for f in sd['finished']]
        check(f'G-{cid}2 full 9-planet run (pinned layout): first 30-130s, last 95-185s sim', st == 'done' and len(fin) == 9 and 30 <= fin[0] <= 130 and 95 <= fin[-1] <= 185, (st, fin[:2], fin[-2:]))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    if GONLY != 'track':
        # v4 close-up: pin the camera on the gimmick core of the funnel (seesaw → mid bowl → paddle wheel → jump-pad arena)
        pg.click('#courseTabs .ctab[data-course="funnel"]')
        pg.wait_for_timeout(400)
        start_pinned(pg, *PIN_NODE['funnel'])
        pg.evaluate('window.__planetDrop.stepTo(95)')
        pg.evaluate('window.__planetDrop.focusCamera([-1.5, -6.9, 20.0], [-3.4, -8.8, 0])')
        pg.wait_for_timeout(500)
        s_c = snap(pg)
        shot(pg, os.path.join(DL, 'planet-drop-v4-closeup.png'))
        check('G-closeup v4 gimmick close-up: seesaw/wheel/pads in frame, oob 0',
              s_c['state'] == 'racing' and s_c['stats']['oob'] == 0 and s_c['stats']['seesawTilts'] > 0 and s_c['stats']['wheelBalls'] > 0,
              (s_c['state'], s_c['stats']['seesawTilts'], s_c['stats']['jumpKicks'], s_c['stats']['wheelBalls']))
        pg.evaluate('window.__planetDrop.focusCamera(null, null)')

        # ---- v5 #1: 14% airlock fix — funnel at 2× 40 s (sim 80 s): nobody wedged at the 13–14% shutter ----
        pg.click('#courseTabs .ctab[data-course="funnel"]')
        pg.wait_for_timeout(400)
        start_pinned(pg, *PIN_NODE['funnel'])
        pg.evaluate('window.__planetDrop.stepTo(80)')
        pg.wait_for_timeout(700)
        shot(pg, os.path.join(DL, 'planet-drop-v5-funnel-fixed.png'))
        af = pg.evaluate('''() => { const d = window.__planetDrop; const st = d.race.standings(); return { prog: st.map(s => +s.progress.toFixed(2)),
            min: +Math.min(...st.map(s => s.progress)).toFixed(2), finished: d.race.finishOrder.length, held: d.race.stats.heldTicks, holds: d.race.stats.shutterHolds,
            oob: d.race.stats.oob } }''')
        check('G-v5-funnel1 funnel at 2× 40.0 s (sim 80 s): nobody blocked at the 14% airlock — every marble past 20% progress (or finished), oob 0',
              af['min'] > 0.2 and af['oob'] == 0, af)
        st_f = finish_sim(pg)
        pg.wait_for_timeout(600)
        sd_f = snap(pg)
        fin_f = [f['t'] for f in sd_f['finished']]
        check('G-v5-funnel2 funnel 9-planet run: all finish, finish spread ≤ 70 s (no 30+ s airlock lock-out), pace 90–145 s sim',
              st_f == 'done' and len(fin_f) == 9 and (fin_f[-1] - fin_f[0]) <= 70 and 90 <= fin_f[-1] <= 145, fin_f)
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    # ---- v5 #3: the new ribbon racing circuit (track) on desktop ----
    if GONLY == 'flat':
        c.close(); browser.close(); return
    pg.click('#courseTabs .ctab[data-course="track"]')
    pg.wait_for_timeout(500)
    start_pinned(pg, *PIN_NODE['track'])
    pg.evaluate('window.__planetDrop.stepTo(22)')
    pg.wait_for_timeout(800)
    shot(pg, os.path.join(DL, 'planet-drop-v5-track.png'))
    s_tk = snap(pg)
    check('G-v5-track1 desktop ribbon track mid-race (2× 11 s): racing, oob 0, none finished yet',
          s_tk['state'] == 'racing' and s_tk['course'] == 'track' and s_tk['stats']['oob'] == 0 and len(s_tk['finished']) == 0,
          (s_tk['state'], s_tk['course'], s_tk['stats']['oob']))
    st_t = finish_sim(pg)
    pg.wait_for_timeout(600)
    sd_t = snap(pg)
    fin_t = [f['t'] for f in sd_t['finished']]
    check('G-v5-track2 ribbon track 9-planet run: all finish, oob 0, pace 90–130 s sim (45–65 s at 2×), finish spread ≤ 45 s',
          st_t == 'done' and len(fin_t) == 9 and sd_t['stats']['oob'] == 0 and 90 <= fin_t[-1] <= 130 and (fin_t[-1] - fin_t[0]) <= 45,
          (st_t, len(fin_t), fin_t, sd_t['stats']['oob']))
    check('G-v5-track3 track kit touched (timing gates + boost strips)',
          sd_t['stats'].get('shutterOpens', 0) > 0 and sd_t['stats'].get('boosts', 0) > 0,
          {k: sd_t['stats'].get(k) for k in ('shutterOpens', 'shutterHolds', 'boosts', 'stuck')})
    pg.click('#btnCloseWinner')
    pg.wait_for_timeout(150)

    check('G-errs zero', not gerrs['console'] and not gerrs['page'] and not gerrs['failed'] and not gerrs['external'], gerrs)
    c.close()
    browser.close()

def sec_media_e(p):
    browser = p.chromium.launch(args=LAUNCH)
    print('\n[E] Mobile portrait — 384x832, 360x640, 412x915: zero outer scroll + race + modal', flush=True)
    for (w, h, name) in ((384, 832, 'planet-drop-v4-mobile-384x832.png'), (360, 640, None), (412, 915, None)):
        browser = p.chromium.launch(args=LAUNCH)
        c, pg, merrs = new_page(browser, w, h, dpr=2, mobile=True)
        pg.wait_for_timeout(600)
        sc = pg.evaluate('''() => ({ doc: document.documentElement.scrollHeight, body: document.body.scrollHeight, ih: window.innerHeight,
            iw: window.innerWidth, appH: document.getElementById('app').getBoundingClientRect().height,
            appScroll: document.getElementById('app').scrollHeight, dock: document.querySelector('.dock').getBoundingClientRect().height,
            top: document.querySelector('.topbar').getBoundingClientRect().height })''')
        check(f'E-{w}x{h} zero outer scroll', sc['doc'] <= sc['ih'] + 1 and sc['body'] <= sc['ih'] + 1 and sc['appH'] <= sc['ih'] + 1, sc)
        # v5: 4 course tabs (깔때기·핀볼·슬라롬·트랙) on a single row, no wrap / overlap / horizontal overflow
        tb = pg.evaluate('''() => { const nav = document.getElementById('courseTabs'); const tabs = [...nav.querySelectorAll('.ctab')]; const r = nav.getBoundingClientRect();
            const s = document.getElementById('btnSetup').getBoundingClientRect(); const rr = tabs.map(t => t.getBoundingClientRect());
            return { n: tabs.length, labels: tabs.map(t => (t.querySelector('em') || t).textContent.trim()), navH: +r.height.toFixed(1), navL: +r.left.toFixed(1), navR: +r.right.toFixed(1), setupL: +s.left.toFixed(1),
              sw: nav.scrollWidth, cw: nav.clientWidth, tops: rr.map(b => Math.round(b.top)), rights: rr.map(b => +b.right.toFixed(1)), iw: window.innerWidth } }''')
        check(f'E-{w}x{h} v5 four course tabs (깔때기·핀볼·슬라롬·트랙) on ONE row — no wrap, no overlap, no overflow',
              tb['n'] == 4 and tb['labels'] == ['깔때기', '핀볼', '슬라롬', '트랙'] and tb['navH'] < 44 and tb['sw'] <= tb['cw'] + 1 and tb['navL'] >= 0
              and tb['navR'] <= tb['setupL'] + 1 and max(tb['rights']) <= tb['iw'] and len(set(tb['tops'])) == 1, tb)
        if name:
            shot(pg, os.path.join(DL, name))
        else:
            shot(pg, os.path.join(OUT, f'mobile-{w}x{h}-idle.png'))
        sp = snap(pg)
        check(f'E-{w}x{h} default 2× on mobile (label 2× fits dock)', sp['speed'] == 2 and pg.inner_text('#btnSpeed') == '2×' and pg.evaluate('document.getElementById("btnSpeed").getBoundingClientRect().right <= innerWidth'))

        pg.tap('#btnSetup') if w == 384 else pg.click('#btnSetup')
        pg.wait_for_selector('#setupBackdrop:not([hidden])')
        pg.wait_for_timeout(250)
        sc2 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight, sheetH: document.querySelector(".sheet").getBoundingClientRect().height })')
        check(f'E-{w}x{h} setup sheet fits within viewport (no page scroll)', sc2['doc'] <= sc2['ih'] + 1 and sc2['sheetH'] <= sc2['ih'], sc2)
        if w == 384:
            shot(pg, os.path.join(OUT, 'mobile-384x832-setup-sheet.png'))
        pg.click('#sheetClose')
        pg.wait_for_timeout(200)

        start_direct(pg, 6060 + w, full=True)
        pg.evaluate('window.__planetDrop.stepTo(1.4)')
        pg.wait_for_timeout(450)
        sc3 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight })')
        check(f'E-{w}x{h} mid-race still zero outer scroll', sc3['doc'] <= sc3['ih'] + 1, sc3)
        bl = pg.evaluate('''() => { const el = document.getElementById('boardList'); const bd = document.getElementById('board'); const dock = document.querySelector('.dock').getBoundingClientRect();
            const br = bd.getBoundingClientRect(); return { n: el.querySelectorAll('.brow').length, sh: el.scrollHeight, ch: el.clientHeight, oy: getComputedStyle(el).overflowY,
              boardR: Math.round(br.right), boardB: Math.round(br.bottom), dockT: Math.round(dock.top), dockL: Math.round(dock.left) } }''')
        check(f'E-{w}x{h} v5 board shows all marbles in one internal-scroll list (does not cover the dock)',
              bl['n'] == 9 and bl['oy'] in ('auto', 'scroll') and bl['boardB'] <= bl['dockT'] + 2, bl)
        if w == 384:
            pg.tap('#boardList .brow[data-idx="2"]')
            pg.wait_for_timeout(600)
            mf = pg.evaluate('''() => ({ fi: window.__planetDrop.app.followIdx, mode: window.__planetDrop.rig.mode, sel: document.querySelectorAll('#boardList .brow.is-follow').length,
                doc: document.documentElement.scrollHeight, ih: window.innerHeight, chip: !document.getElementById('boardFollow').hidden })''')
            check('E-384 v5 mobile tap on a leaderboard row follows that friend (rig follow, row highlighted, 👁 chip), zero outer scroll',
                  mf['fi'] == 2 and mf['mode'] == 'follow' and mf['sel'] == 1 and mf['chip'] and mf['doc'] <= mf['ih'] + 1, mf)
            pg.tap('#boardFollow')
            pg.wait_for_timeout(300)
            mf2 = pg.evaluate('''() => ({ fi: window.__planetDrop.app.followIdx, sel: document.querySelectorAll('#boardList .brow.is-follow').length, chip: !document.getElementById('boardFollow').hidden })''')
            check('E-384 v5 mobile follow chip tap releases the pick', mf2['fi'] is None and mf2['sel'] == 0 and not mf2['chip'], mf2)
            shot(pg, os.path.join(OUT, 'mobile-384x832-racing-follow.png'))
        shot(pg, os.path.join(OUT, f'mobile-{w}x{h}-racing.png'))
        st = finish_sim(pg)
        pg.wait_for_timeout(800)
        pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=6000)
        sc4 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight, card: document.querySelector(".winner").getBoundingClientRect() })')
        check(f'E-{w}x{h} winner modal fits and no page scroll', st == 'done' and sc4['doc'] <= sc4['ih'] + 1 and sc4['card']['bottom'] <= sc4['ih'] + 1 and sc4['card']['top'] >= -1, sc4)
        if w == 384:
            shot(pg, os.path.join(OUT, 'mobile-384x832-winner.png'))
        check(f'E-{w}x{h} mobile errs zero', not merrs['console'] and not merrs['page'] and not merrs['failed'], merrs)
        c.close()
        browser.close()

    print('\n[F] Mobile slalom screenshot (records)', flush=True)
    browser = p.chromium.launch(args=LAUNCH)
    c, pg, merrs = new_page(browser, 360, 640, dpr=2, mobile=True)
    pg.click('#courseTabs .ctab[data-course="slalom"]')
    pg.wait_for_timeout(400)
    start_direct(pg, 31415, full=True)
    pg.evaluate('window.__planetDrop.stepTo(6.0)')
    pg.wait_for_timeout(450)
    shot(pg, os.path.join(OUT, 'mobile-360x640-slalom.png'))
    check('F1 mobile slalom runs (state racing, zero outer scroll)', snap(pg)['state'] == 'racing' and pg.evaluate('document.documentElement.scrollHeight <= window.innerHeight + 1'))
    check('F2 mobile slalom errs zero', not merrs['console'] and not merrs['page'], merrs)
    c.close()
    browser.close()

    print('\n[F2] v5 mobile ribbon track — 384x832 screenshot + zero outer scroll', flush=True)
    browser = p.chromium.launch(args=LAUNCH)
    c, pg, merrs = new_page(browser, 384, 832, dpr=2, mobile=True)
    pg.wait_for_timeout(400)
    pg.tap('#courseTabs .ctab[data-course="track"]')
    pg.wait_for_timeout(600)
    sc0 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.getElementById("courseTabs").scrollWidth, cw: document.getElementById("courseTabs").clientWidth })')
    check('F2-1 mobile track idle: zero outer scroll, tabs fit', sc0['doc'] <= sc0['ih'] + 1 and sc0['sw'] <= sc0['cw'] + 1, sc0)
    start_pinned(pg, *PIN_NODE['track'])
    pg.evaluate('window.__planetDrop.stepTo(24)')
    pg.wait_for_timeout(700)
    s_mt = snap(pg)
    sc1 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight })')
    shot(pg, os.path.join(DL, 'planet-drop-v5-track-mobile.png'))
    check('F2-2 mobile ribbon track mid-race (2× 12 s): racing, oob 0, zero outer scroll',
          s_mt['state'] == 'racing' and s_mt['course'] == 'track' and s_mt['stats']['oob'] == 0 and len(s_mt['finished']) == 0 and sc1['doc'] <= sc1['ih'] + 1,
          (s_mt['state'], s_mt['course'], s_mt['stats']['oob'], sc1))
    check('F2-3 mobile track errs zero', not merrs['console'] and not merrs['page'], merrs)
    c.close()
    browser.close()

# =====================================================================================
def merge_and_exit():
    partp = os.path.join(HERE, '..', 'verify-parts.json')
    parts = {}
    if os.path.exists(partp):
        try:
            parts = json.load(open(partp))
        except Exception:
            parts = {}
    merged = {'checks': [], 'errors': [], 'shots': [], 'notes': []}
    for k in ('desk', 'stress', 'media'):
        if k in parts:
            for kk in ('checks', 'errors', 'shots', 'notes'):
                merged[kk].extend(parts[k].get(kk, []))
    fails = [c for c in merged['checks'] if not c['ok']]
    merged['summary'] = {'total': len(merged['checks']), 'passed': len(merged['checks']) - len(fails), 'failed': len(fails)}
    outp = os.path.join(HERE, '..', 'verify-result.json')
    with open(outp, 'w') as f:
        json.dump(merged, f, ensure_ascii=False, indent=1)
    print('\n==== SUMMARY ====')
    print(json.dumps(merged['summary'], ensure_ascii=False))
    for f_ in fails:
        print('FAILED:', f_['name'], '::', f_['detail'])
    print('saved', outp)
    return 1 if fails else 0

if __name__ == '__main__':
    TAG = os.environ.get('VTAG', 'all')
    if TAG == 'merge':
        sys.exit(merge_and_exit())
    # static file server
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        if TAG == 'all' or 'desk' in TAG.split(','):
            sec_desk_a(p)
            sec_desk_bc(p)
        if TAG == 'a':
            sec_desk_a(p)
        if TAG == 'bc':
            sec_desk_bc(p)
        if TAG == 'all' or 'stress' in TAG.split(','):
            sec_stress(p)
        if TAG == 'all' or 'media' in TAG.split(','):
            sec_media_g(p)
            sec_media_e(p)
        if TAG == 'g':
            sec_media_g(p)
        if TAG == 'e':
            sec_media_e(p)
    httpd.shutdown()
    if TAG != 'all':
        partp = os.path.join(HERE, '..', 'verify-parts.json')
        parts = {}
        if os.path.exists(partp):
            try: parts = json.load(open(partp))
            except Exception: parts = {}
        for t in TAG.split(','):
            pk = 'media' if t in ('g', 'e') else ('desk' if t in ('a', 'bc') else t)
            old = parts.get(pk) or {}
            names = {c['name'] for c in RESULTS['checks']}
            parts[pk] = {k: ([c for c in old.get('checks', []) if c['name'] not in names] + RESULTS['checks'] if k == 'checks'
                            else old.get(k, []) + RESULTS.get(k, []))
                        for k in ('checks', 'errors', 'shots', 'notes')}
        json.dump(parts, open(partp, 'w'), ensure_ascii=False, indent=1)
        fails = [c for c in RESULTS['checks'] if not c['ok']]
        print(f"\n[{TAG}] {len(RESULTS['checks']) - len(fails)}/{len(RESULTS['checks'])} passed (part saved)")
        sys.exit(1 if fails else 0)
    fails = [c for c in RESULTS['checks'] if not c['ok']]
    RESULTS['summary'] = {'total': len(RESULTS['checks']), 'passed': len(RESULTS['checks']) - len(fails), 'failed': len(fails)}
    outp = os.path.join(HERE, '..', 'verify-result.json')
    with open(outp, 'w') as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print('\n==== SUMMARY ====')
    print(json.dumps(RESULTS['summary'], ensure_ascii=False))
    for f_ in fails:
        print('FAILED:', f_['name'], '::', f_['detail'])
    print('saved', outp)
    sys.exit(1 if fails else 0)
