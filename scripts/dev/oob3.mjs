import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
import { qAxisAngle, makeRng } from '../../src/core/qmath.js';
const cid = process.argv[2] || 'funnel', n = +(process.argv[3] || 9);
const nSeeds = +(process.argv[4] || 10);
for (let seed = 1; seed <= nSeeds; seed++) {
  const course = buildCourse(cid);
  const race = new Race();
  race.loadCourse(course, presetList(n).map(name => ({name, weight:1})));
  // randomize kinematic arm phases like the idle spin does
  const prg = makeRng(seed * 99991 + 5);
  for (const k of race.kinematics) { const a = prg() * Math.PI * 2; const q = qAxisAngle(k.axis[0], k.axis[1], k.axis[2], a); k.body.quaternion.set(q[0], q[1], q[2], q[3]); }
  const origRescue = course.rescue;
  let oobs = [];
  course.rescue = (ball, r) => { const p = ball.body.position; oobs.push(`#${ball.num} t=${r.time.toFixed(2)} (${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)}) v=${ball.body.velocity.length().toFixed(1)}`); return origRescue(ball, r); };
  race.setPick('last', 1);
  race.start(seed * 1234 + 7);
  let guard = 0;
  while (race.state === 'racing' && guard++ < 4000) race.advance(0.1, 1);
  console.log(`seed ${seed}: t=${race.time.toFixed(1)} stuck=${race.stats.stuck} oob=${race.stats.oob} first=${race.finishOrder[0]?.finishTime.toFixed(1)} | ${oobs.slice(0,4).join(' ; ')}`);
}
