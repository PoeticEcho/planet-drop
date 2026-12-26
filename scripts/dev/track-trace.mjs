// Per-ball section arrival trace for the v5.1 track (to find where the pack gets stuck).
import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';

const ls = Number(process.argv[2] || 101);
const n = Number(process.argv[3] || 9);
const parts = presetList(n).map((name) => ({ name, weight: 1 }));
const race = new Race();
const course = buildCourse('track', { layoutSeed: ls });
race.loadCourse(course, parts, { spawnSeed: 1000 + ls * 31 + n });
race.setPick('last', 1);
race.start(7 + ls);
const S = course.track.sections;
const marks = [['gridEnd', S.gridEnd], ['helixStart', S.helixStart], ['bridgeStart', S.bridgeStart], ['bridgeEnd', S.bridgeEnd], ['chicEnd', S.chicEnd], ['splitA', S.chicEnd + 4], ['splitB', S.connStart - 20], ['waveStart', S.waveStart], ['waveEnd', S.waveEnd], ['connStart', S.connStart], ['finalStart', S.finalStart], ['finish', course.track.finishS]];
// use y-based progress fraction as a proxy for "where": progress = (yProg0 - y)/(yProg0 - yFinish)
const fr = [0.05, 0.142, 0.23, 0.63, 0.72, 0.78, 0.86, 0.92, 0.97, 1.0];
const got = parts.map(() => ({}));
const lastProg = parts.map(() => 0);
let guard = 0, next = 0.5, prevProg = parts.map(() => 0);
const trace = [];
while (race.state === 'racing' && guard++ < 40000) {
  race.advance(0.1, 1);
  if (race.time >= next) {
    next += 1.0;
    const row = [];
    for (const b of race.balls) {
      if (b.finished) { row.push('F'); continue; }
      const pr = course.progress(b.body.position);
      const sp = Math.hypot(b.body.velocity.x, b.body.velocity.y, b.body.velocity.z);
      row.push(`${(pr * 100).toFixed(0)}%/${sp.toFixed(1)}`);
    }
    trace.push(`${race.time.toFixed(0).padStart(3)}s ` + row.join('  '));
  }
}
console.log(trace.join('\n'));
console.log('finish', race.finishOrder.map((b) => `${b.num}:${b.finishTime.toFixed(1)}`).join(' '));
