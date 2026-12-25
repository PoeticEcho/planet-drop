import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const n = +(process.argv[3] || 2);
const t0 = +(process.argv[4] || 5.0), t1 = +(process.argv[5] || 5.5);
const bi = +(process.argv[6] || 0);
const mode = process.argv[7] || 'raw';
const course = buildCourse(cid);
if (mode === 'noarms') course.solids = course.solids.filter(s => !s.motion);
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({name, weight:1})));
race.setPick('last', 1);
race.start(+(process.env.SEED || 77));
while (race.time < t0 - 1e-9 && race.state === 'racing') race.advance(1/120, 1);
const b = race.balls[bi];
while (race.time < t1 && race.state === 'racing' && b.active) {
  race.advance(1/120, 1);
  const p = b.body.position, v = b.body.velocity;
  console.log(race.time.toFixed(3), 'p', p.x.toFixed(2), p.y.toFixed(2), p.z.toFixed(2), 'r', Math.hypot(p.x,p.z).toFixed(2), 'v', v.x.toFixed(2), v.y.toFixed(2), v.z.toFixed(2), 'w', b.body.angularVelocity.length().toFixed(1));
}
