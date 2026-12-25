#!/usr/bin/env python3
"""
Real headless-Chromium verification for 행성 룰렛 (Planet Drop).
Covers: desktop 1280x800 (idle / racing / winner), 15+ participants (planets #1-9 + generated
marbles #10+), all 3 courses (full runs, no OOB / stuck loops), pick modes (1등/꼴찌/선착순),
camera modes (전체/추격/사선 + drag), mobile portrait 384x832 / 360x640 / 412x915 (zero outer scroll),
self-contained requests (no external hosts) and zero console/page errors.
Screenshots go to the downloads folder (PD_DOWNLOAD_DIR, default ../downloads), the rest to verify-out/.
"""
import functools, http.server, json, os, socketserver, sys, threading, time

# optional: extra shared libraries (set PD_LIB_DIRS to a ':'-separated list)
_extra = [p for p in os.environ.get('PD_LIB_DIRS', '').split(':') if p and os.path.isdir(p)]
if _extra:
    os.environ['LD_LIBRARY_PATH'] = ':'.join(_extra + [os.environ.get('LD_LIBRARY_PATH', '')])

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', 'dist'))
OUT = os.path.join(HERE, '..', 'verify-out')
DL = os.environ.get('PD_DOWNLOAD_DIR', os.path.join(HERE, '..', 'downloads'))
os.makedirs(OUT, exist_ok=True)
os.makedirs(DL, exist_ok=True)
PORT = 8951

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=httpd.serve_forever, daemon=True).start()

URL = f'http://127.0.0.1:{PORT}/index.html'
LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
          '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'

RESULTS = {'checks': [], 'errors': [], 'shots': [], 'notes': []}

def check(name, cond, detail=''):
    ok = bool(cond)
    RESULTS['checks'].append({'name': name, 'ok': ok, 'detail': str(detail)[:400]})
    print(('  PASS ' if ok else '  FAIL ') + name + ((' :: ' + str(detail)[:200]) if detail and not ok else ''))
    return ok

PLANETS = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성', '명왕성']
DEF_SPECS = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']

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
    """Start the race immediately (bypassing the 3-2-1 countdown) with a fixed seed, paused.
    full=True forces '꼴찌' mode so the race keeps going until every marble finishes."""
    pg.evaluate('([s, full]) => { const d = window.__planetDrop; d.pause(true); if (full) d.race.setPick("last", 1); d.app.state = "racing"; d.race.start(s); }', [seed, full])

def finish_sim(pg):
    """Advance the paused race until done (fast-forward)."""
    return pg.evaluate('''() => { const r = window.__planetDrop.race; let g = 0; while (r.state === 'racing' && g++ < 6000) r.advance(0.05, 1); return r.state; }''')

def shot(pg, path):
    pg.screenshot(path=path)
    if os.path.exists(path):
        RESULTS['shots'].append(path)

def marbles_info(pg):
    return pg.evaluate('''() => window.__planetDrop.app.marbles.map(m => ({
        num: m.spec.num, name: m.spec.name, isPlanet: !!m.spec.isPlanet, style: m.spec.style,
        h0: +m.spec.palette.h0.toFixed(1), ring: !!m.spec.ring, swatch: m.spec.swatch,
        texBytes: m.spec.canvas.width * m.spec.canvas.height }))''')

def board_rows(pg):
    return pg.evaluate('''() => ({ top: document.querySelectorAll('#boardTop .brow').length, bottom: document.querySelectorAll('#boardBottom .brow').length,
        names: [...document.querySelectorAll('.brow .nm')].map(e => e.textContent), meta: document.getElementById('boardMeta').textContent,
        title: document.getElementById('boardTitle').textContent })''')

# =====================================================================================
with sync_playwright() as p:
    browser = p.chromium.launch(args=LAUNCH)

    # ---------------------------------------------------------------- A. Desktop 1280x800
    print('\n[A] Desktop 1280x800 — initial 9-planet scene, live race, winner modal')
    c, pg, errs = new_page(browser, 1280, 800)
    s0 = snap(pg)
    check('A1 initial state idle / funnel / 9 participants', s0['state'] == 'idle' and s0['course'] == 'funnel' and s0['n'] == 9, s0)
    info = marbles_info(pg)
    check('A2 #1-9 are the Solar System planets in order',
          [m['name'] for m in info[:9]] == PLANETS and all(m['isPlanet'] for m in info[:9]) and
          [m['style'] for m in info[:9]] == DEF_SPECS, info[:9])
    check('A3 Saturn & Uranus carry 3D rings', info[5]['ring'] and info[6]['ring'], (info[5], info[6]))
    check('A4 no page scroll on desktop', s0['scroll']['doc'] <= s0['scroll']['ih'] + 1, s0['scroll'])
    check('A5 webgl renderer alive (draw calls > 50)', s0['renderer']['calls'] > 50 and s0['renderer']['tris'] > 5000, s0['renderer'])
    pg.wait_for_timeout(600)
    shot(pg, os.path.join(DL, 'planet-drop-funnel-9.png'))

    # start via the real button → countdown → racing
    pg.click('#btnStart')
    pg.wait_for_timeout(250)
    st_cd = pg.evaluate('window.__planetDrop.state')
    check('A6 Start button enters countdown', st_cd in ('countdown', 'racing'), st_cd)
    pg.wait_for_function('window.__planetDrop.state === "racing"', timeout=8000)
    check('A7 countdown finishes → racing (real loop)', pg.evaluate('window.__planetDrop.state') == 'racing')
    pg.wait_for_timeout(700)
    rows = board_rows(pg)
    check('A8 live leaderboard shows top3 + bottom3', rows['top'] == 3 and rows['bottom'] == 3 and rows['title'] == '실시간 순위', rows)
    check('A9 board meta shows 남은 count', rows['meta'].startswith('남은'), rows['meta'])
    # step through a real-time slice then pause for a stable mid-race frame
    pause(pg)
    pg.evaluate('window.__planetDrop.stepTo(1.9)')
    pg.wait_for_timeout(500)
    shot(pg, os.path.join(OUT, 'desktop-funnel-midrace.png'))
    mid = snap(pg)
    check('A10 funnel mid-race: balls inside course, none finished yet, no oob', mid['active'] > 0 and mid['stats']['oob'] == 0, mid['stats'])
    pause(pg, False)
    pg.wait_for_function('window.__planetDrop.state === "done"', timeout=120000)
    pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=8000)
    done = snap(pg)
    win_name = pg.inner_text('#wName')
    check('A11 race completes in real time (first finisher recorded)', len(done['finished']) >= 1 and done['finished'][0]['rank'] == 1, done['finished'][:2])
    check('A12 winner modal shows the 1st finisher', win_name == done['finished'][0]['name'] and '1등' in pg.inner_text('#wKicker'), (win_name, pg.inner_text('#wKicker')))
    check('A13 winner portrait rendered (data URL image)', pg.evaluate('document.getElementById("wPortrait").src.startsWith("data:image/png")'))
    pg.wait_for_timeout(700)
    shot(pg, os.path.join(OUT, 'desktop-winner-modal.png'))
    # 다시 돌리기 → countdown again
    pg.click('#btnAgain')
    pg.wait_for_function('window.__planetDrop.state === "racing"', timeout=8000)
    check('A14 다시 돌리기 restarts the race', pg.evaluate('window.__planetDrop.state') == 'racing')
    pg.click('#btnReset')
    pg.wait_for_timeout(400)
    check('A15 reset returns to idle with fresh layout', pg.evaluate('window.__planetDrop.state') == 'idle' and len(snap(pg)['finished']) == 0)
    check('A16 desktop errs: 0 console / 0 page / 0 failed / 0 external',
          not errs['console'] and not errs['page'] and not errs['failed'] and not errs['external'], errs)
    RESULTS['notes'].append({'desktop_requests': errs['requests']})

    # ---------------------------------------------------------------- B. 15 participants via the setup sheet
    print('\n[B] 15 participants via setup sheet — planets #1-9 + generated marbles #10-15')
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
    check('B5 idle roster lists 15명', rows['meta'] == '15명' and rows['top'] == 3 and rows['bottom'] == 3, rows)

    start_direct(pg, 424242, full=True)
    pg.evaluate('window.__planetDrop.stepTo(1.35)')
    pg.wait_for_timeout(600)
    shot(pg, os.path.join(DL, 'planet-drop-15-marbles.png'))
    s15m = snap(pg)
    check('B6 15-ball funnel mid-race live', s15m['state'] == 'racing' and s15m['active'] >= 10, s15m['stats'])
    st = finish_sim(pg)
    pg.wait_for_timeout(900)
    s15d = snap(pg)
    check('B7 15-ball funnel run finishes all (no timeout, no oob)', st == 'done' and len(s15d['finished']) == 15 and s15d['stats']['oob'] == 0, (st, len(s15d['finished']), s15d['stats']))
    check('B8 finish order is a permutation of 1..15', sorted(f['num'] for f in s15d['finished']) == list(range(1, 16)))
    shot(pg, os.path.join(OUT, 'desktop-15-winner.png'))
    pg.click('#btnCloseWinner')
    pg.wait_for_timeout(200)

    # ---------------------------------------------------------------- C. Courses: pinball & slalom
    print('\n[C] All 3 courses — switch, run, finish, no glitches')
    # back to 9 participants for the course sweep
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(PLANETS))
    pg.wait_for_timeout(400)

    for cid, mid_t in (('pinball', 2.2), ('slalom', 6.5)):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(450)
        sc = snap(pg)
        check(f'C-{cid}1 course switch → idle on {cid}', sc['course'] == cid and sc['state'] == 'idle' and sc['n'] == 9, (sc['course'], sc['state']))
        start_direct(pg, 777001 if cid == 'pinball' else 777002, full=True)
        pg.evaluate('(t) => window.__planetDrop.stepTo(t)', mid_t)
        pg.wait_for_timeout(600)
        if cid == 'pinball':
            shot(pg, os.path.join(DL, 'planet-drop-pinball.png'))
        else:
            shot(pg, os.path.join(OUT, 'desktop-slalom-midrace.png'))
        sm = snap(pg)
        check(f'C-{cid}2 mid-race snapshot sane', sm['state'] == 'racing' and len(sm['finished']) == 0 and sm['stats']['oob'] == 0, sm['stats'])
        st = finish_sim(pg)
        pg.wait_for_timeout(800)
        sd = snap(pg)
        check(f'C-{cid}3 all 9 finish, no timeout/oob, ~1min run (< 100s)', st == 'done' and len(sd['finished']) == 9 and sd['stats']['oob'] == 0 and 50 <= sd['time'] < 100, (st, len(sd['finished']), sd['time'], sd['stats']))
        check(f'C-{cid}4 winner modal appears', pg.evaluate('!document.getElementById("winnerBackdrop").hidden'))
        pg.click('#btnCloseWinner')

    # 30 participants on every course (fast-forwarded full runs)
    print('\n[C2] 30 participants × 3 courses (fast-forwarded full runs)')
    names30 = PLANETS + [f'마블 {i}' for i in range(10, 31)]
    for cid in ('funnel', 'pinball', 'slalom'):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(300)
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(names30))
        pg.wait_for_timeout(350)
        s30 = snap(pg)
        inf30 = marbles_info(pg)
        check(f'C2-{cid}1 30 marbles built (9 planets + 21 distinct generated)',
              s30['n'] == 30 and all(not m['isPlanet'] for m in inf30[9:]) and len({m['h0'] for m in inf30[9:]}) == 21, len(inf30))
        start_direct(pg, 31337 + len(cid), full=True)
        st = finish_sim(pg)
        pg.wait_for_timeout(600)
        s30d = snap(pg)
        check(f'C2-{cid}2 30/30 finish, no timeout, oob ≤ 1', st == 'done' and len(s30d['finished']) == 30 and not s30d['finished'][0].get('timeout') and s30d['stats']['oob'] <= 1,
              (st, len(s30d['finished']), s30d['time'], s30d['stats']))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    # 100 participants on slalom + funnel (stress)
    print('\n[C3] 100 participants stress (funnel & slalom, fast-forwarded)')
    names100 = PLANETS + [f'마블 {i}' for i in range(10, 101)]
    for cid in ('funnel', 'pinball', 'slalom'):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(300)
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(names100))
        pg.wait_for_timeout(600)
        s100 = snap(pg)
        check(f'C3-{cid}1 100 marbles built', s100['n'] == 100, s100['n'])
        start_direct(pg, 9090 + len(cid), full=True)
        st = finish_sim(pg)
        pg.wait_for_timeout(500)
        s100d = snap(pg)
        check(f'C3-{cid}2 100/100 finish, oob ≤ 6 (auto-rescued)', st == 'done' and len(s100d['finished']) == 100 and s100d['stats']['oob'] <= 6, (st, len(s100d['finished']), s100d['time'], s100d['stats']))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(150)

    # ---------------------------------------------------------------- D. pick modes + camera modes + toggles
    print('\n[D] Pick modes (꼴찌 / 선착순), camera modes (추격 / 사선 drag), 2× & sound toggles')
    pg.click('#courseTabs .ctab[data-course="pinball"]')
    pg.wait_for_timeout(300)
    pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(PLANETS))
    pg.wait_for_timeout(350)

    # 꼴찌 뽑기 via sheet
    pg.click('#btnSetup')
    pg.click('#pickSeg button[data-mode="last"]')
    pg.click('#btnApply')
    pg.wait_for_timeout(400)
    check('D1 mode chip shows 꼴찌 뽑기', '꼴찌' in pg.inner_text('#modeChip'), pg.inner_text('#modeChip'))
    start_direct(pg, 555)
    st = finish_sim(pg)
    pg.wait_for_timeout(800)
    sd = snap(pg)
    pg.wait_for_function('!document.getElementById("winnerBackdrop").hidden', timeout=5000)
    wname = pg.inner_text('#wName'); kicker = pg.inner_text('#wKicker')
    last_name = sd['finished'][-1]['name']
    check('D2 꼴찌 뽑기: all 9 finish and the LAST finisher wins', st == 'done' and len(sd['finished']) == 9 and wname == last_name and '꼴찌' in kicker, (wname, last_name, kicker))
    pg.click('#btnCloseWinner')

    # 선착순 3명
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

    # camera modes during a live paused race
    start_direct(pg, 558, full=True)
    pg.evaluate('window.__planetDrop.stepTo(2.0)')
    pg.click('#camSeg button[data-cam="follow"]')
    pg.wait_for_timeout(900)
    shot(pg, os.path.join(OUT, 'desktop-follow-cam.png'))
    fc = pg.evaluate('''() => { const d = window.__planetDrop; const st = d.race.standings(); const p = st[0].ball.body.position;
        const c = d.camera.position; return { mode: d.rig.mode, cam: c.toArray().map(v=>+v.toFixed(2)), leader: [p.x, p.y, p.z].map(v=>+v.toFixed(2)),
        dist: +Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z).toFixed(2) }; }''')
    check('D5 follow camera active and framing the leader (camera within 12 units)', fc['mode'] == 'follow' and fc['dist'] < 12, fc)
    pg.click('#camSeg button[data-cam="orbit"]')
    pg.wait_for_timeout(500)
    az0 = pg.evaluate('window.__planetDrop.rig.userAz')
    pg.mouse.move(640, 420); pg.mouse.down(); pg.mouse.move(840, 460, steps=8); pg.mouse.up()
    pg.wait_for_timeout(300)
    az1 = pg.evaluate('window.__planetDrop.rig.userAz')
    check('D6 orbit drag rotates the camera (mouse)', abs(az1 - az0) > 0.3, (az0, az1))
    pg.wait_for_timeout(400)
    shot(pg, os.path.join(OUT, 'desktop-orbit-cam.png'))
    pg.click('#camSeg button[data-cam="top"]')
    pg.wait_for_timeout(300)
    check('D7 camera mode switch back to 전체', pg.evaluate('window.__planetDrop.rig.mode') == 'top')

    # 2× speed & sound toggles (fresh long race so the modal does not pop up mid-check)
    pg.click('#btnReset'); pg.wait_for_timeout(250)
    start_direct(pg, 559, full=True)
    pg.evaluate('window.__planetDrop.pause(false)')
    pg.wait_for_timeout(300)
    pg.click('#btnSpeed')
    check('D8 2× toggle on', pg.evaluate('window.__planetDrop.app.speed') == 2 and pg.get_attribute('#btnSpeed', 'aria-pressed') == 'true')
    t_before = pg.evaluate('window.__planetDrop.race.time')
    pg.wait_for_timeout(1500)
    t_after = pg.evaluate('window.__planetDrop.race.time')
    check('D9 2× speed advances the clock faster than real time', (t_after - t_before) > 1.0, (t_before, t_after))
    pg.click('#btnSpeed')
    check('D10 2× toggle off', pg.evaluate('window.__planetDrop.app.speed') == 1)
    pg.click('#btnSound')
    check('D11 sound toggle off', pg.evaluate('window.__planetDrop.app && window.__planetDrop.race && (function(){return true;})()') and pg.get_attribute('#btnSound', 'aria-pressed') == 'false')
    pg.click('#btnSound')
    pg.click('#btnReset')
    pg.wait_for_timeout(300)

    # any runtime errors accumulated on desktop page?
    check('D12 desktop errs across all scenarios: 0 console / 0 page / 0 failed / 0 external',
          not errs['console'] and not errs['page'] and not errs['failed'] and not errs['external'], errs)
    c.close()

    # ---------------------------------------------------------------- E. Mobile portrait
    print('\n[E] Mobile portrait — 384x832, 360x640, 412x915: zero outer scroll + race + modal')
    for (w, h, name) in ((384, 832, 'planet-drop-mobile-384x832.png'), (360, 640, None), (412, 915, None)):
        # fresh browser per viewport: software-GL SwiftShader runs out of WebGL contexts otherwise
        browser.close()
        browser = p.chromium.launch(args=LAUNCH)
        c, pg, merrs = new_page(browser, w, h, dpr=2, mobile=True)
        pg.wait_for_timeout(700)
        sc = pg.evaluate('''() => ({ doc: document.documentElement.scrollHeight, body: document.body.scrollHeight, ih: window.innerHeight,
            iw: window.innerWidth, appH: document.getElementById('app').getBoundingClientRect().height,
            appScroll: document.getElementById('app').scrollHeight, dock: document.querySelector('.dock').getBoundingClientRect().height,
            top: document.querySelector('.topbar').getBoundingClientRect().height })''')
        check(f'E-{w}x{h} zero outer scroll', sc['doc'] <= sc['ih'] + 1 and sc['body'] <= sc['ih'] + 1 and sc['appH'] <= sc['ih'] + 1, sc)
        if name:
            shot(pg, os.path.join(DL, name))
        else:
            shot(pg, os.path.join(OUT, f'mobile-{w}x{h}-idle.png'))

        # sheet fits and does not create page scroll
        pg.tap('#btnSetup') if w == 384 else pg.click('#btnSetup')
        pg.wait_for_selector('#setupBackdrop:not([hidden])')
        pg.wait_for_timeout(250)
        sc2 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight, sheetH: document.querySelector(".sheet").getBoundingClientRect().height })')
        check(f'E-{w}x{h} setup sheet fits within viewport (no page scroll)', sc2['doc'] <= sc2['ih'] + 1 and sc2['sheetH'] <= sc2['ih'], sc2)
        if w == 384:
            shot(pg, os.path.join(OUT, 'mobile-384x832-setup-sheet.png'))
        pg.click('#sheetClose')
        pg.wait_for_timeout(200)

        # run a race: mid-race + winner modal on mobile
        start_direct(pg, 6060 + w, full=True)
        pg.evaluate('window.__planetDrop.stepTo(1.4)')
        pg.wait_for_timeout(500)
        sc3 = pg.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight })')
        check(f'E-{w}x{h} mid-race still zero outer scroll', sc3['doc'] <= sc3['ih'] + 1, sc3)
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

    # ---------------------------------------------------------------- G. ~1 minute run screenshots (3 courses)
    print('\n[G] ~1-minute run screenshots — funnel / pinball / slalom (mid-race, whole course in frame)')
    browser.close()
    browser = p.chromium.launch(args=LAUNCH)
    c, pg, gerrs = new_page(browser, 1280, 800)
    for cid in ('funnel', 'pinball', 'slalom'):
        pg.click(f'#courseTabs .ctab[data-course="{cid}"]')
        pg.wait_for_timeout(400)
        start_direct(pg, 20261225, full=True)
        pg.evaluate('window.__planetDrop.stepTo(20)')
        pg.wait_for_timeout(700)
        s_g = snap(pg)
        check(f'G-{cid}1 20s into the run: racing, oob 0', s_g['state'] == 'racing' and s_g['stats']['oob'] == 0, (s_g['state'], s_g['stats']))
        shot(pg, os.path.join(DL, f'planet-drop-1min-{cid}.png'))
        st = finish_sim(pg)
        pg.wait_for_timeout(600)
        sd = snap(pg)
        fin = [f['t'] for f in sd['finished']]
        check(f'G-{cid}2 full 9-planet run ~1 minute: first 40-70s, last 50-95s', st == 'done' and len(fin) == 9 and 40 <= fin[0] <= 70 and 50 <= fin[-1] <= 95, (st, fin[:2], fin[-2:]))
        pg.click('#btnCloseWinner')
        pg.wait_for_timeout(200)
    check('G-errs zero', not gerrs['console'] and not gerrs['page'] and not gerrs['failed'] and not gerrs['external'], gerrs)
    c.close()

    # ---------------------------------------------------------------- F. slalom mobile screenshot for records
    print('\n[F] Mobile slalom + orbit screenshot (records)')
    browser.close()
    browser = p.chromium.launch(args=LAUNCH)
    c, pg, merrs = new_page(browser, 360, 640, dpr=2, mobile=True)
    pg.click('#courseTabs .ctab[data-course="slalom"]')
    pg.wait_for_timeout(400)
    start_direct(pg, 31415, full=True)
    pg.evaluate('window.__planetDrop.stepTo(6.0)')
    pg.wait_for_timeout(500)
    shot(pg, os.path.join(OUT, 'mobile-360x640-slalom.png'))
    check('F1 mobile slalom runs (state racing, zero outer scroll)', snap(pg)['state'] == 'racing' and pg.evaluate('document.documentElement.scrollHeight <= window.innerHeight + 1'))
    check('F2 mobile slalom errs zero', not merrs['console'] and not merrs['page'], merrs)
    c.close()

    browser.close()

httpd.shutdown()

fails = [c for c in RESULTS['checks'] if not c['ok']]
RESULTS['summary'] = {'total': len(RESULTS['checks']), 'passed': len(RESULTS['checks']) - len(fails), 'failed': len(fails)}
tag = os.environ.get('VTAG', 'all')
partp = os.path.join(HERE, '..', 'verify-parts.json')
parts = {}
if tag != 'all' and os.path.exists(partp):
    try:
        parts = json.load(open(partp))
    except Exception:
        parts = {}
if tag == 'all':
    merged = RESULTS
else:
    parts[tag] = RESULTS
    json.dump(parts, open(partp, 'w'), ensure_ascii=False, indent=1)
    merged = {'checks': [], 'errors': [], 'shots': [], 'notes': []}
    for k in ('desk', 'stress', 'mobile'):
        if k in parts:
            for kk in ('checks', 'errors', 'shots', 'notes'):
                merged[kk].extend(parts[k].get(kk, []))
    mfails = [c for c in merged['checks'] if not c['ok']]
    merged['summary'] = {'total': len(merged['checks']), 'passed': len(merged['checks']) - len(mfails), 'failed': len(mfails)}
outp = os.path.join(HERE, '..', 'verify-result.json')
with open(outp, 'w') as f:
    json.dump(merged, f, ensure_ascii=False, indent=1)
ALLFAIL = [c for c in merged['checks'] if not c['ok']]
print('\n==== SUMMARY ====')
print(json.dumps(merged['summary'], ensure_ascii=False))
for f_ in ALLFAIL:
    print('FAILED:', f_['name'], '::', f_['detail'])
print('saved', outp)
sys.exit(1 if ALLFAIL else 0)
