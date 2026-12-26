import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const ls = +(process.argv[3] || 101);
const n = +(process.argv[4] || 9);
const T = +(process.argv[5] || 130);
const course = buildCourse(cid, { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({ name, weight: 1 })), { spawnSeed: 1000 + ls * 31 + n });
race.setPick('last', 1);
race.start(7 + ls);
let g = 0;
while (race.state === 'racing' && race.time < T && g++ < 100000) race.advance(0.05, 1);
console.log('t', race.time.toFixed(1), 'state', race.state, 'stats', JSON.stringify(race.stats));
for (const b of race.balls) {
  const p = b.body.position, v = b.body.velocity;
  console.log(b.num, b.name, b.finished ? `FIN@${b.finishTime.toFixed(1)} rank ${b.rank}` : '', 'pos', [p.x,p.y,p.z].map(x=>x.toFixed(2)).join(','), 'v', Math.hypot(v.x,v.y,v.z).toFixed(2), 'prog', course.progress(p).toFixed(3), 'still', (b.still||0).toFixed(1), 'stuck', b.stuck, 'stillCount', b.still);
}
