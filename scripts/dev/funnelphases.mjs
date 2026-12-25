import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const n = +(process.argv[2] || 9);
const seed = +(process.argv[3] || 7);
const course = buildCourse('funnel');
const race = new Race();
race.loadCourse(course, presetList(n).map((name) => ({ name, weight: 1 })));
race.setPick('last', 1);
const levels = [3.7, 1.7, 1.0, -0.05, -1.5, -2.95, -4.4, -5.85, -7.3, -8.75, -11.35];
const hit = race.balls.map(() => new Array(levels.length).fill(null));
race.start(seed);
let g = 0;
while (race.state === 'racing' && g++ < 8000) {
  race.advance(0.05, 1);
  race.balls.forEach((b, i) => {
    if (!b.active && !b.finished) return;
    const y = b.finished ? -99 : b.body.position.y;
    for (let m = 0; m < levels.length; m++) if (hit[i][m] == null && y < levels[m]) hit[i][m] = b.finished ? b.finishTime : race.time;
  });
}
console.log(`done t=${race.time.toFixed(1)} fin=${race.finishOrder.length} stuck=${race.stats.stuck} rescues=${race.stats.rescues} oob=${race.stats.oob}`);
console.log('levels:', levels.join(' '));
const order = race.finishOrder;
for (const b of [order[0], order[Math.floor(order.length / 2)], order[order.length - 1]]) {
  console.log(`#${b.num} fin ${b.finishTime.toFixed(1)} ::`, hit[b.idx].map((t) => t == null ? '-' : t.toFixed(1)).join(' '));
}
