// Headless physics harness (Node, no rendering): runs every course for several participant counts
// and reports finish times, stuck-ball rescues and out-of-bounds events.
//   node scripts/sim-test.mjs            -> full matrix
//   node scripts/sim-test.mjs funnel 9   -> single case
import { Race } from '../src/core/race.js';
import { buildCourse } from '../src/courses/index.js';
import { presetList } from '../src/core/participants.js';

const args = process.argv.slice(2);
const courses = args[0] ? [args[0]] : ['funnel', 'pinball', 'slalom'];
const counts = args[1] ? [parseInt(args[1], 10)] : [9, 15, 30, 100];
const seeds = args[2] && !args[2].startsWith('-') ? args[2].split(',').map(Number) : [7];
const verbose = args.includes('-v');

let failed = 0;
for (const cid of courses) {
  for (const n of counts) {
    for (const seed of seeds) {
      const race = new Race();
      const parts = presetList(n).map((name) => ({ name, weight: 1 }));
      race.loadCourse(buildCourse(cid), parts);
      race.setPick('last', 1);
      race.start(seed);
      const t0 = Date.now();
      let guard = 0;
      while (race.state === 'racing' && guard++ < 4000) race.advance(0.1, 1);
      const ms = Date.now() - t0;
      const order = race.finishOrder;
      const times = order.map((b) => +b.finishTime.toFixed(2));
      const ok = race.state === 'done' && order.length === n && !race.result.timeout;
      if (!ok) failed++;
      console.log(
        `${ok ? 'OK ' : 'FAIL'} ${cid.padEnd(7)} n=${String(n).padEnd(3)} seed=${seed} ` +
        `t=${race.time.toFixed(1)}s fin=${order.length}/${n} ` +
        `stuck=${race.stats.stuck} oob=${race.stats.oob} maxV=${race.stats.maxSpeed.toFixed(1)} ` +
        `wall=${ms}ms first=${times.slice(0, 3).join(',')} last=${times[times.length - 1]}`
      );
      if (verbose) {
        console.log('   order:', order.map((b) => `${b.num}:${b.name}@${b.finishTime.toFixed(1)}`).join(' '));
      }
    }
  }
}
console.log(failed ? `\n${failed} case(s) FAILED` : '\nall cases finished');
process.exit(failed ? 1 : 0);
