import { buildCourse } from '../../src/courses/index.js';
import { qRotate } from '../../src/core/qmath.js';
const qConj = (q) => [-q[0], -q[1], -q[2], q[3]];
const cid = process.argv[2] || 'funnel';
const ls = +(process.argv[3] || 101);
const P = process.argv.slice(4).map(Number);
const c = buildCourse(cid, { layoutSeed: ls });
for (const s of c.solids) {
  if (s.collide === false || !s.half || !s.pos) continue;
  const q = s.quat ? qConj(s.quat) : [0,0,0,1];
  const l = qRotate(q, [P[0]-s.pos[0], P[1]-s.pos[1], P[2]-s.pos[2]]);
  if (Math.abs(l[0]) <= s.half[0]+0.45 && Math.abs(l[1]) <= s.half[1]+0.45 && Math.abs(l[2]) <= s.half[2]+0.45) {
    console.log((s.style?.kind||s.t).padEnd(10), 'pos', s.pos.map(v=>v.toFixed(2)).join(','), 'half', s.half.map(v=>v.toFixed(2)).join(','), 'local', l.map(v=>v.toFixed(2)).join(','), 'quat', s.quat?.map(v=>v.toFixed(3)).join(','));
  }
}
