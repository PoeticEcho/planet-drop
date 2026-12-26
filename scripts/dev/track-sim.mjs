// v5.1 track speed / pacing probe: 9-planet race per layoutSeed → finish times, speed distribution,
// late lead changes, oob, boosts, gates.
import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';

const layouts = (process.argv[2] || '101,202,303').split(',').map(Number);
const n = Number(process.argv[3] || 9);
const parts = presetList(n).map((name) => ({ name, weight: 1 }));

for (const ls of layouts) {
  const race = new Race();
  const course = buildCourse('track', { layoutSeed: ls });
  race.loadCourse(course, parts, { spawnSeed: 1000 + ls * 31 + n });
  race.setPick('last', 1);
  race.start(7 + ls);
  let guard = 0, next = 0.25;
  const sp = [];
  let leadNum = null, pendNum = null, pendSince = 0;
  const leadChanges = [];
  while (race.state === 'racing' && guard++ < 40000) {
    race.advance(0.1, 1);
    if (race.time >= next) {
      next += 0.25;
      for (const b of race.balls) {
        if (!b.active) continue;
        const v = b.body.velocity;
        sp.push(Math.hypot(v.x, v.y, v.z));
      }
      const st = race.standings().filter((x) => !x.finished);
      if (st.length > 1) {
        const num = st[0].ball.num;
        if (num === leadNum) pendNum = null;
        else if (num === pendNum) { if (race.time - pendSince >= 0.5) { leadChanges.push(+pendSince.toFixed(1)); leadNum = num; pendNum = null; } }
        else { pendNum = num; pendSince = race.time; }
      }
    }
  }
  sp.sort((a, b) => a - b);
  const q = (p) => sp[Math.floor(p * (sp.length - 1))].toFixed(2);
  const mean = sp.reduce((a, b) => a + b, 0) / sp.length;
  const fin = race.finishOrder.map((b) => +b.finishTime.toFixed(1));
  const firstT = fin[0];
  const late = leadChanges.filter((t) => t >= firstT * 0.5);
  const s = race.stats;
  console.log(`L=${ls} n=${n} done=${race.state} time=${race.time.toFixed(1)} oob=${s.oob} stuck=${s.stuck} rescues=${s.rescues} boosts=${s.boosts} gates=${s.shutterOpens} holds=${s.shutterHolds}`);
  console.log(`  finish[0]=${fin[0]} last=${fin[fin.length - 1]} spread=${(fin[fin.length - 1] - fin[0]).toFixed(1)}  (2× real last ${(fin[fin.length - 1] / 2).toFixed(1)}s)`);
  console.log(`  speed mean=${mean.toFixed(2)} p50=${q(0.5)} p75=${q(0.75)} p90=${q(0.9)} p99=${q(0.99)} max=${sp[sp.length - 1].toFixed(2)}  statMax=${s.maxSpeed.toFixed(2)}`);
  console.log(`  lead changes=${leadChanges.length} late(≥${(firstT * 0.5).toFixed(1)}s)=${late.length} [${late.join(', ')}]`);
  console.log('  order:', race.finishOrder.map((b) => `${b.num}:${b.finishTime.toFixed(1)}`).join(' '));
}
