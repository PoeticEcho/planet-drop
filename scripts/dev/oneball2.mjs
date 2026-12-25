import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'slalom';
const num = +(process.argv[3] || 4);
const t0 = +(process.argv[4] || 32);
const t1 = +(process.argv[5] || 37);
const course = buildCourse(cid);
const race = new Race();
race.loadCourse(course, presetList(+(process.env.N||9)).map((name) => ({ name, weight: 1 })));
race.setPick('last', 1);
race.start(7);
let next = t0;
while (race.state === 'racing' && race.time < t1) {
  race.advance(0.02, 1);
  if (race.time >= next) {
    next += 0.2;
    const b = race.balls[num - 1];
    if (!b.active || b.finished) continue;
    const p = b.body.position, v = b.body.velocity;
    const cs = race.world.contacts.filter((c) => c.bi === b.body || c.bj === b.body).map((c) => {
      const o = c.bi === b.body ? c.bj : c.bi;
      return `${o.userData?.kind}@(${o.position.x.toFixed(2)},${o.position.y.toFixed(2)},${o.position.z.toFixed(2)})`;
    });
    console.log(`t=${race.time.toFixed(2)} p=(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}) v=(${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}) ${cs.join(' ; ')}`);
  }
}
