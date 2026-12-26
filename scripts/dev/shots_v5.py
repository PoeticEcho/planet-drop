import functools, http.server, os, socketserver, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist')
DL = os.environ.get('PD_DOWNLOAD_DIR', '/workspace/downloads')
PORT = 8966
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=httpd.serve_forever, daemon=True).start()
LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
def pin(pg, l, s, seed, pick='first', n=1):
    pg.evaluate('''([l, s, pk, seed, n]) => { const d = window.__planetDrop; d.pause(true); d.setPickMode(pk, n);
        d.loadRace({ layoutSeed: l, spawnSeed: s }); const r = d.race; if (r.updaters) for (const u of r.updaters) if (u.reset) u.reset(r);
        d.app.state = "racing"; r.start(seed); }''', [l, s, pick, seed, n])
    pg.wait_for_timeout(250)
with sync_playwright() as p:
    b = p.chromium.launch(args=LAUNCH)
    c = b.new_context(viewport={'width': 1280, 'height': 800})
    pg = c.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    pg.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg.wait_for_timeout(600)
    # 1) follow-picked on funnel: pick 8th place friend in the live leaderboard
    pin(pg, 101, 1000 + 101 * 31 + 9, 7 + 101, pick='first', n=1)
    pg.evaluate('window.__planetDrop.stepTo(2.2)')
    pg.click('#camSeg button[data-cam="follow"]')
    pg.wait_for_timeout(300)
    idx = pg.evaluate('window.__planetDrop.race.standings()[7].ball.idx')
    pg.click(f'#boardList .brow[data-idx="{idx}"]')
    pg.wait_for_timeout(300)
    pg.evaluate('window.__planetDrop.stepTo(3.4)')
    pg.wait_for_timeout(1100)
    pg.screenshot(path=os.path.join(DL, 'planet-drop-v5-follow-picked.png'))
    print('follow', pg.evaluate('''() => { const d = window.__planetDrop; return { fi: d.app.followIdx, name: d.race.balls[d.app.followIdx].name, mode: d.rig.mode, chip: !!document.getElementById('boardFollow').hidden }; }'''))
    pg.click('#camSeg button[data-cam="top"]')
    # 2) ribbon track desktop at 2x 11 s
    pg.click('#courseTabs .ctab[data-course="track"]')
    pg.wait_for_timeout(600)
    pin(pg, 101, 1000 + 101 * 31 + 9, 7 + 101, pick='first', n=1)
    pg.evaluate('window.__planetDrop.stepTo(22)')
    pg.wait_for_timeout(900)
    pg.screenshot(path=os.path.join(DL, 'planet-drop-v5-track.png'))
    print('track running', pg.evaluate('window.__planetDrop.snapshot().renderer'))
    print('errs', errs)
    b.close()
httpd.shutdown()
