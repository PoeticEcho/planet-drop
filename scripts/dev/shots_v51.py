import functools, http.server, os, socketserver, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist')
DL = os.environ.get('PD_DOWNLOAD_DIR', '/workspace/downloads')
PORT = 8967
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=httpd.serve_forever, daemon=True).start()
LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']

def pin(pg, l=101, s=1000 + 101 * 31 + 9, seed=7 + 101, pick='last'):
    pg.evaluate('''([l, s, pk, seed]) => { const d = window.__planetDrop; d.pause(true); d.setPickMode(pk, 1);
        d.loadRace({ layoutSeed: l, spawnSeed: s }); const r = d.race; if (r.updaters) for (const u of r.updaters) if (u.reset) u.reset(r);
        d.app.state = "racing"; r.start(seed); }''', [l, s, pick, seed])
    pg.wait_for_timeout(200)

def cam(pg, mode):
    pg.click(f'#camSeg button[data-cam="{mode}"]')
    pg.wait_for_timeout(300)

def step(pg, t):
    pg.evaluate('(t) => window.__planetDrop.stepTo(t)', t)
    pg.wait_for_timeout(1400)

def shot(pg, name):
    p = os.path.join(DL, name)
    pg.screenshot(path=p)
    print('shot', p, pg.evaluate('(() => { const d = window.__planetDrop; const r = d.race; const st = r.standings()[0]; const v = st.ball.body.velocity; return { t: +r.time.toFixed(1), lead: st.ball.num, v: +Math.hypot(v.x,v.y,v.z).toFixed(1), fov: +d.camera.fov.toFixed(1), mode: d.rig.mode }; })()'))

with sync_playwright() as p:
    b = p.chromium.launch(args=LAUNCH)
    c = b.new_context(viewport={'width': 1280, 'height': 800})
    pg = c.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' else None)
    pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    pg.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg.wait_for_timeout(500)
    pg.click('#courseTabs .ctab[data-course="track"]')
    pg.wait_for_timeout(800)
    shot(pg, 'planet-drop-v51-track-idle.png')

    # 1) overview — 전체 (3/4 oblique) at t=22 (pack in the helix)
    pin(pg)
    step(pg, 22)
    shot(pg, 'planet-drop-v51-track-overview.png')

    # 2) chase — 추격 cam at the start dive (t=10.2, ~10 u/s)
    pin(pg)
    cam(pg, 'follow')
    step(pg, 10.2)
    shot(pg, 'planet-drop-v51-track-chase.png')

    # 3) mid candidates in chase cam: bridge exit (52.8) / split outer lane (62.6) / wave plunge (74.0)
    step(pg, 52.8)
    shot(pg, 'planet-drop-v51-track-mid_a.png')
    step(pg, 62.6)
    shot(pg, 'planet-drop-v51-track-mid_b.png')
    step(pg, 74.0)
    shot(pg, 'planet-drop-v51-track-mid_c.png')

    # 4) follow a friend by clicking the board row (picked chase), t=18 (helix)
    pin(pg)
    cam(pg, 'follow')
    step(pg, 18)
    rows = pg.query_selector_all('#boardList .brow[role="button"]')
    if rows:
        rows[-1].click()
        pg.wait_for_timeout(1200)
        shot(pg, 'planet-drop-v51-track-pick.png')
    print('errs', errs[:5])
    c.close()

    b2 = p.chromium.launch(args=LAUNCH)
    c2 = b2.new_context(viewport={'width': 384, 'height': 832}, device_scale_factor=1, is_mobile=True, has_touch=True,
                        user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36')
    pg2 = c2.new_page()
    errs2 = []
    pg2.on('pageerror', lambda e: errs2.append(str(e)[:300]))
    pg2.on('console', lambda m: errs2.append(m.text[:300]) if m.type == 'error' else None)
    pg2.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    pg2.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg2.wait_for_timeout(400)
    pg2.tap('#courseTabs .ctab[data-course="track"]')
    pg2.wait_for_timeout(700)
    pin(pg2)
    pg2.evaluate('window.__planetDrop.stepTo(24)')
    pg2.wait_for_timeout(900)
    sc = pg2.evaluate('({ doc: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.getElementById("courseTabs").scrollWidth, cw: document.getElementById("courseTabs").clientWidth })')
    print('mobile scroll', sc)
    shot(pg2, 'planet-drop-v51-track-mobile.png')
    print('errs2', [e for e in errs2 if 'AudioContext' not in e][:5])
    b2.close()
    b.close()
httpd.shutdown()
