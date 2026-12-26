import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const ls = Number(process.argv[2] || 101), n = Number(process.argv[3] || 15);
const parts = presetList(n).map((name) => ({ name, weight: 1 }));
const course = buildCourse('track', { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, parts, { spawnSeed: 1000 + ls * 31 + n });
race.setPick('last', 1); race.start(7 + ls);
const origRescue = course.rescue.bind(course);
let cnt = 0;
course.rescue = (ball, r) => {
  const p = ball.body.position, v = ball.body.velocity;
  console.log(`OOB rescue t=${race.time.toFixed(1)} ball${ball.num} pos(${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)}) v=${Math.hypot(v.x, v.y, v.z).toFixed(1)} oobCount=${race.stats.oob}`);
  origRescue(ball, r);
};
let guard = 0;
while (race.state === 'racing' && guard++ < 20000) race.advance(0.1, 1);
console.log('done', race.time.toFixed(1), 'oob', race.stats.oob, 'finish', race.finishOrder.map((b) => b.finishTime.toFixed(0)).join(','));
