import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'slalom';
const n = +(process.argv[3] || 9);
const seed = +(process.argv[4] || 7);
const course = buildCourse(cid);
const race = new Race();
race.loadCourse(course, presetList(n).map((name) => ({ name, weight: 1 })));
race.setPick('last', 1);
const origNudge = course.nudge.bind(course);
const logs = [];
course.nudge = (ball, attempt, rc) => {
  const p = ball.body.position;
  logs.push(`t=${rc.time.toFixed(1)} #${ball.num} att=${attempt} p=(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}) prog=${course.progress(p).toFixed(2)} v=${ball.body.velocity.length().toFixed(1)}`);
  return origNudge(ball, attempt, rc);
};
race.start(seed);
let g = 0;
while (race.state === 'racing' && g++ < 8000) race.advance(0.05, 1);
const byAtt = {};
for (const l of logs) { const a = l.match(/att=(\d)/)[1]; byAtt[a] = (byAtt[a] || 0) + 1; }
console.log('nudges', logs.length, 'byAttempt', JSON.stringify(byAtt));
console.log(logs.filter((l) => l.includes('att=2') || l.includes('att=3')).slice(0, 40).join('\n'));
console.log('finish times', race.finishOrder.map((b) => b.finishTime.toFixed(1)).join(','));
