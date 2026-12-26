// Plan-view / clearance checker for the v5.1 track course (dev helper, not part of the test suite).
import { buildCourse } from '../../src/courses/index.js';

const ls = Number(process.argv[2] || 101);
const c = buildCourse('track', { layoutSeed: ls });
const tr = c.track;
const ribs = tr.ribbons;
const S = tr.sections;

console.log('--- sections (s, x, y, z, th) ---');
const mainRib = ribs[0].nodes.concat(...ribs.slice(1, 11).map((r) => r.nodes));
function at(s) {
  let best = null;
  for (const r of ribs.slice(0, 11)) for (const n of r.nodes) if (!best || Math.abs(n.s - s) < Math.abs(best.s - s)) best = n;
  return best;
}
for (const [k, v] of Object.entries(S)) {
  const n = at(v);
  if (n) console.log(k.padEnd(12), 's=' + v.toFixed(1).padStart(6), 'pos=(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ',' + n.z.toFixed(1) + ')');
}
console.log('finishS', tr.finishS.toFixed(1), 'yStart', tr.yStart.toFixed(2), 'yFinish', tr.yFinish.toFixed(2), 'drop', tr.drop.toFixed(2), 'length', tr.length.toFixed(1));
console.log('ribbons', ribs.length, 'nodes', ribs.reduce((a, r) => a + r.nodes.length, 0), 'solids', c.solids.length);
const kinds = {};
for (const s of c.solids) { const k = s.style?.kind || s.t; kinds[k] = (kinds[k] || 0) + 1; }
console.log(kinds);
console.log('view', JSON.stringify(c.view), 'center', c.center.map((v) => +v.toFixed(2)));

// pitch stats
let ymin = 1e9, ymax = -1e9;
for (const r of ribs) for (const n of r.nodes) { ymin = Math.min(ymin, n.y); ymax = Math.max(ymax, n.y); }
console.log('y range', ymin.toFixed(2), ymax.toFixed(2));

// ---- ASCII plan map (x → right, z ↓), cells labeled by ribbon layer
const all = [];
for (let ri = 0; ri < ribs.length; ri++) for (const n of ribs[ri].nodes) all.push({ ...n, ri });
let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
for (const n of all) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); z0 = Math.min(z0, n.z); z1 = Math.max(z1, n.z); }
const W = 100, H = 46;
const grid = Array.from({ length: H }, () => Array(W).fill(' '));
const chars = '0123456789ABCDEF';
for (const n of all) {
  const cx = Math.round((n.x - x0) / (x1 - x0) * (W - 1));
  const cy = Math.round((n.z - z0) / (z1 - z0) * (H - 1));
  const ch = chars[n.ri % chars.length];
  const cur = grid[cy][cx];
  grid[cy][cx] = cur === ' ' ? ch : (cur === ch ? ch : '*');
}
console.log('\n--- plan map (x ' + x0.toFixed(0) + '..' + x1.toFixed(0) + ', z ' + z0.toFixed(0) + '..' + z1.toFixed(0) + '; *=overlap) ---');
for (const row of grid) console.log(row.join(''));
console.log('legend: ' + ribs.map((r, i) => chars[i] + '=' + r.deckColor).join(' '));

// ---- clearance check
const HOR = Number(process.argv[3] || 2.6);
const VER = Number(process.argv[4] || 4.5);
let viol = 0, crossings = [];
for (let i = 0; i < all.length; i++) {
  for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    if (Math.abs(a.s - b.s) < 6) continue;
    const dh = Math.hypot(a.x - b.x, a.z - b.z);
    if (dh < HOR) {
      const dy = Math.abs(a.y - b.y);
      if (dy < VER) {
        if (viol < 25) console.log('  CLOSE ri', a.ri, '(s', a.s.toFixed(0), ') vs ri', b.ri, '(s', b.s.toFixed(0), ') dh', dh.toFixed(2), 'dy', dy.toFixed(2), 'y', a.y.toFixed(1), b.y.toFixed(1), 'xz', a.x.toFixed(1), a.z.toFixed(1), b.x.toFixed(1), b.z.toFixed(1));
        viol++;
      } else if (Math.abs(a.s - b.s) > 12) {
        crossings.push({ sa: a.s, sb: b.s, dy, x: a.x, z: a.z });
      }
    }
  }
}
console.log('close-pair violations (dh<' + HOR + ', dy<' + VER + '):', viol);
// summarize crossings (stacked / overpass)
if (crossings.length) {
  let minDy = 1e9;
  for (const k of crossings) minDy = Math.min(minDy, k.dy);
  const uniq = [];
  for (const k of crossings) {
    if (!uniq.some((u) => Math.hypot(u.x - k.x, u.z - k.z) < 4 && Math.abs(u.sa - k.sa) < 10)) uniq.push(k);
  }
  console.log('stacked/overpass crossings:', uniq.map((k) => `s${k.sa.toFixed(0)}/${k.sb.toFixed(0)} dy${k.dy.toFixed(1)}@(${k.x.toFixed(0)},${k.z.toFixed(0)})`).join('  '));
}

// height profile summary per 10 units of s
console.log('\n--- height profile (s : y / pitch) ---');
const mn = ribs.slice(0, 11).flatMap((r) => r.nodes).sort((a, b) => a.s - b.s);
let line = '';
for (let s = 0; s <= tr.finishS; s += 10) {
  const n = mn.reduce((p, q) => (Math.abs(q.s - s) < Math.abs(p.s - s) ? q : p), mn[0]);
  line += `s${s}:y${n.y.toFixed(1)} `;
  if ((s / 10) % 6 === 5) { console.log(line); line = ''; }
}
console.log(line);
