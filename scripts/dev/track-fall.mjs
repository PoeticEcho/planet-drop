import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const [ls, n, num, t0, t1] = process.argv.slice(2).map(Number);
const parts = presetList(n).map((name) => ({ name, weight: 1 }));
const course = buildCourse('track', { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, parts, { spawnSeed: 1000 + ls * 31 + n });
race.setPick('last', 1); race.start(7 + ls);
while (race.state === 'racing' && race.time < t0) race.advance(0.05, 1);
let next = race.time;
while (race.state === 'racing' && race.time < t1) {
  race.advance(0.05, 1);
  if (race.time >= next) {
    next += 0.15;
    const b = race.balls[num - 1];
    const p = b.body.position, v = b.body.velocity;
    const cs = race.world.contacts.filter((c) => c.bi === b.body || c.bj === b.body).map((c) => { const o = c.bi === b.body ? c.bj : c.bi; return `${o.userData?.kind}@(${o.position.x.toFixed(1)},${o.position.y.toFixed(1)},${o.position.z.toFixed(1)})`; }).join(' ');
    console.log(`${race.time.toFixed(2)} p(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}) v(${v.x.toFixed(1)},${v.y.toFixed(1)},${v.z.toFixed(1)}) ${cs}`);
  }
}
