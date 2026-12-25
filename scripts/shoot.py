#!/usr/bin/env python3
"""Ad-hoc screenshot helper: loads dist/, sets up a scenario, steps sim to time T, saves a PNG."""
import argparse, functools, http.server, json, os, socketserver, threading

_extra = [p for p in ('/workspace/.chromium-libs/usr/lib/x86_64-linux-gnu',
                      '/workspace/.libs/root/usr/lib/x86_64-linux-gnu',
                      '/workspace/tmp/libs/root/usr/lib/x86_64-linux-gnu') if os.path.isdir(p)]
if _extra:
    os.environ['LD_LIBRARY_PATH'] = ':'.join(_extra + [os.environ.get('LD_LIBRARY_PATH', '')])

from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('--w', type=int, default=1280)
ap.add_argument('--h', type=int, default=800)
ap.add_argument('--dpr', type=float, default=1)
ap.add_argument('--course', default='funnel')
ap.add_argument('--n', type=int, default=9)
ap.add_argument('--t', type=float, default=0)      # sim seconds to fast-forward (0 = idle)
ap.add_argument('--cam', default='top')
ap.add_argument('--pick', default='first')
ap.add_argument('--topn', type=int, default=3)
ap.add_argument('--out', default='/workspace/tmp/pd-shots/shot.png')
ap.add_argument('--mobile', action='store_true')
ap.add_argument('--wait', type=int, default=700)
ap.add_argument('--modal', action='store_true')
args = ap.parse_args()

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
PORT = 8941
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=httpd.serve_forever, daemon=True).start()

LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
          '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
os.makedirs(os.path.dirname(args.out), exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(args=LAUNCH)
    ctxk = dict(viewport={'width': args.w, 'height': args.h}, device_scale_factor=args.dpr)
    if args.mobile:
        ctxk.update(is_mobile=True, has_touch=True, user_agent=UA)
    c = b.new_context(**ctxk)
    pg = c.new_page()
    errs = []
    pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)[:300]))
    pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load', timeout=60000)
    pg.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg.evaluate(f'window.__planetDrop.setCourse("{args.course}")')
    if args.n != 9:
        pg.evaluate('''(n) => { const app = window.__planetDrop.app; const { presetText } = { presetText: null }; }''', args.n)
        names = ['수성','금성','지구','화성','목성','토성','천왕성','해왕성','명왕성'] + [f'마블 {i}' for i in range(10, args.n + 1)]
        pg.evaluate('(txt) => window.__planetDrop.applyNames(txt)', '\n'.join(names[:args.n]))
    pg.evaluate('(m) => window.__planetDrop.setPickMode(m)', args.pick)
    if args.pick == 'topN':
        pg.evaluate('(n) => { const r = window.__planetDrop.race; r.setPick("topN", n); }', args.topn)
    pg.evaluate('(m) => window.__planetDrop.setCamera(m)', args.cam)
    if args.t > 0:
        pg.evaluate('() => { window.__planetDrop.pause(true); window.__planetDrop.app.state = "racing"; window.__planetDrop.race.start(12345); }')
        pg.evaluate('(t) => window.__planetDrop.stepTo(t)', args.t)
        if args.modal:
            pg.evaluate('''() => { const r = window.__planetDrop.race; let g = 0; while (r.state === 'racing' && g++ < 4000) r.advance(0.05, 1); }''')
            pg.wait_for_timeout(1400)
    pg.wait_for_timeout(args.wait)
    pg.screenshot(path=args.out)
    snap = pg.evaluate('window.__planetDrop.snapshot()')
    print(json.dumps(snap, ensure_ascii=False))
    if errs: print('ERRORS', errs)
    b.close()
httpd.shutdown()
