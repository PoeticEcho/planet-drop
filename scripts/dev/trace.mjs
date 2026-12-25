import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const n = +(process.argv[3] || 9);
const mode = process.argv[4] || 'raw';
const T = +(process.argv[5] || 8), dt = +(process.argv[6] || 0.5);
const seed = +(process.argv[7] || 77);
const course = buildCourse(cid);
if (mode === 'noarms') course.solids = course.solids.filter(s => !s.motion);
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({name, weight:1})));
race.setPick('last', 1);
race.start(seed);
const adv = (sec) => { let left = sec; while (left > 1e-9 && race.state === 'racing') { const d = Math.min(0.1, left); race.advance(d, 1); left -= d; } };
for (let t = 0; t < T - 1e-9 && race.state === 'racing'; t += dt) {
  adv(dt);
  const s = race.balls.map(b => b.finished ? 'F' : `${b.body.position.x.toFixed(1)},${b.body.position.y.toFixed(1)},${b.body.position.z.toFixed(1)}`);
  console.log(race.time.toFixed(1), s.slice(0, 12).join(' | '));
}
let guard = 0;
while (race.state === 'racing' && guard++ < 6000) race.advance(0.1, 1);
console.log(`END t=${race.time.toFixed(1)} fin=${race.finishOrder.length}/${n} stuck=${race.stats.stuck} oob=${race.stats.oob}`);
console.log('times', race.finishOrder.map(b => b.finishTime.toFixed(1)).join(','));
