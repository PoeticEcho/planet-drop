// Bundle src/ into a self-contained static site under dist/ (no runtime CDN requests).
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });

const result = await esbuild.build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  sourcemap: false,
  target: ['es2020'],
  outdir: path.join(dist, 'assets'),
  entryNames: 'app',
  assetNames: '[name]',
  loader: { '.css': 'css' },
  legalComments: 'none',
  metafile: true,
  logLevel: 'info',
});

fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));

const out = Object.entries(result.metafile.outputs).map(([f, m]) => {
  const p = path.relative(root, path.resolve(root, f));
  return `${p}  ${(m.bytes / 1024).toFixed(1)} kB`;
});
console.log('built:\n  ' + out.join('\n  '));
