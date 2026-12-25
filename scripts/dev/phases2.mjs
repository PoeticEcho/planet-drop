// Phase timing probe: when does each ball first reach 10%..100% progress?
//   node scripts/dev/phases2.mjs <course> <n> <seed> [--full]
import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';

const cid = process.argv[2] || 'funnel';
const n = +(process.argv[3] || 9);
const seed = +(process.argv[4] || 7);
const course = buildCourse(cid);
const race = new Race();
race.loadCourse(course, presetList(n).map((name) => ({ name, weight: 1 })));
race.setPick('last', 1);

const marks = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const hit = race.balls.map(() => new Array(marks.length).fill(null));
let impacts = 0, kicks = 0;
const tags = {};
race.on('impact', (ball, tag, impact, kicked) => { impacts++; if (kicked) kicks++; tags[tag] = (tags[tag] || 0) + 1; });

race.start(seed);
let guard = 0;
while (race.state === 'racing' && guard++ < 8000) {
  race.advance(0.05, 1);
  race.balls.forEach((b, i) => {
    if (b.finished) {
      for (let m = 0; m < marks.length; m++) if (hit[i][m] == null) hit[i][m] = b.finishTime;
      return;
    }
    if (!b.active) return;
    const pr = course.progress(b.body.position);
    for (let m = 0; m < marks.length; m++) if (hit[i][m] == null && pr >= marks[m] - 1e-6) hit[i][m] = race.time;
  });
}
console.log(`${cid} n=${n} seed=${seed} done t=${race.time.toFixed(1)} finishes=${race.finishOrder.length}/${n} stuck=${race.stats.stuck} rescues=${race.stats.rescues} oob=${race.stats.oob} impacts=${impacts} kicks=${kicks} maxV=${race.stats.maxSpeed.toFixed(1)}`);
console.log('tags', JSON.stringify(tags));
const order = race.finishOrder;
const show = [order[0], order[Math.floor(order.length / 2)], order[order.length - 1]];
for (const b of show) {
  const i = b.idx;
  console.log(`#${b.num} ${b.name} fin ${b.finishTime.toFixed(1)} :: ` + marks.map((m, mi) => `${Math.round(m * 100)}%=${hit[i][mi] == null ? '-' : hit[i][mi].toFixed(1)}`).join(' '));
}
