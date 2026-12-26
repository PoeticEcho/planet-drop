import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const ls = +(process.argv[3] || 101);
const n = +(process.argv[4] || 9);
const course = buildCourse(cid, { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({ name, weight: 1 })), { spawnSeed: 1000 + ls * 31 + n });
race.setPick('last', 1);
race.start(7 + ls);
let lastLeader = null, changes = [], t = 0, nextSample = 0, firstFinishT = null;
const order = [];
while (race.state === 'racing' && t < 300) {
  race.advance(0.05, 1);
  t = race.time;
  if (t >= nextSample) {
    nextSample += 0.25;
    const st = race.standings().filter(s => !s.finished);
    if (st.length > 1) {
      const lead = st[0].ball.num;
      if (lastLeader !== null && lead !== lastLeader) changes.push(+t.toFixed(1));
      lastLeader = lead;
    }
    if (firstFinishT === null && race.finishOrder.length) firstFinishT = race.time;
  }
}
const tf = firstFinishT ?? race.time;
const half = tf * 0.5;
const late = changes.filter(c => c >= half);
console.log(`${cid} L=${ls} n=${n}: done=${race.state} t=${race.time.toFixed(1)} firstFinish=${tf.toFixed(1)} changes=${changes.length} late(>=${half.toFixed(1)}s)=${late.length} at [${changes.join(',')}]`);
console.log('finish:', race.finishOrder.map(b => `${b.num}:${b.finishTime.toFixed(1)}`).join(' '));
