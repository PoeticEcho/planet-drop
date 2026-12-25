#!/usr/bin/env python3
"""Smoke test — loads dist/ in headless Chromium (SwiftShader WebGL), captures console + a screenshot."""
import functools, http.server, json, os, socketserver, sys, threading

_extra = [p for p in ('/workspace/.chromium-libs/usr/lib/x86_64-linux-gnu',
                      '/workspace/.libs/root/usr/lib/x86_64-linux-gnu',
                      '/workspace/tmp/libs/root/usr/lib/x86_64-linux-gnu') if os.path.isdir(p)]
if _extra:
    os.environ['LD_LIBRARY_PATH'] = ':'.join(_extra + [os.environ.get('LD_LIBRARY_PATH', '')])

from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'tmp', 'pd-smoke')
os.makedirs(OUT, exist_ok=True)
PORT = 8931

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=httpd.serve_forever, daemon=True).start()

LAUNCH = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
          '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']

with sync_playwright() as p:
    b = p.chromium.launch(args=LAUNCH)
    c = b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=1)
    pg = c.new_page()
    errs = {'console': [], 'page': [], 'failed': []}
    pg.on('console', lambda m: errs['console'].append(m.text[:400]) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: errs['page'].append(str(e)[:400]))
    pg.on('requestfailed', lambda r: errs['failed'].append(r.url + ' :: ' + str(r.failure)))
    pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load', timeout=60000)
    pg.wait_for_function('window.__planetDrop && window.__planetDrop.state === "idle"', timeout=30000)
    pg.wait_for_timeout(1500)
    print('snapshot:', json.dumps(pg.evaluate('window.__planetDrop.snapshot()'), ensure_ascii=False))
    pg.screenshot(path=os.path.join(OUT, 'smoke-desktop.png'))
    b.close()
httpd.shutdown()
print(json.dumps(errs, ensure_ascii=False, indent=1))
