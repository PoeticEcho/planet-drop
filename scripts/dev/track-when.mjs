import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const ls = 101, n = 9;
const course = buildCourse('track', { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, presetList(n).map((name) => ({ name, weight: 1 })), { spawnSeed: 1000 + ls * 31 + 9 });
race.setPick('last', 1); race.start(7 + ls);
const targets = [40, 60, 76, 110, 150, 200, 240, 255, 275, 300, 320, 345, 370, 395, 420, 440, 453];
let ti = 0; const out = [];
let guard = 0;
while (race.state === 'racing' && ti < targets.length && guard++ < 4000) {
  race.advance(0.05, 1);
  const st = race.standings().filter((x) => !x.finished);
  if (!st.length) break;
  const b = st[0].ball; const p = b.body.position;
  const nn = course.nearestNode ? null : null;
  for (const r of course.track.ribbons) { let hit = null; for (const nd of r.nodes) { if (Math.hypot(nd.x - p.x, nd.y - p.y, nd.z - p.z) < 1.6) { if (!hit || nd.s > hit.s) hit = nd; } } if (hit && hit.s >= targets[ti]) { out.push(`s=${targets[ti]} at t=${race.time.toFixed(1)} v=${Math.hypot(b.body.velocity.x,b.body.velocity.y,b.body.velocity.z).toFixed(1)} pos(${p.x.toFixed(0)},${p.y.toFixed(0)},${p.z.toFixed(0)})`); ti++; break; } }
}
console.log(out.join('\n'));
