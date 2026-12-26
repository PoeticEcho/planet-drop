import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const ls = +(process.argv[3] || 101);
const ballIdx = +(process.argv[4] || 0);
const course = buildCourse(cid, { layoutSeed: ls });
const origNudge = course.nudge.bind(course);
let nudgeLog = [];
course.nudge = (b, attempt, race) => { if (b.idx === ballIdx) nudgeLog.push(`t=${race.time.toFixed(2)} nudge attempt=${attempt} pos=${[b.body.position.x,b.body.position.y,b.body.position.z].map(v=>v.toFixed(2))} still=${(b.still||0).toFixed(1)} sp=${Math.hypot(b.body.velocity.x,b.body.velocity.y,b.body.velocity.z).toFixed(2)}`); return origNudge(b, attempt, race); };
const race = new Race();
race.loadCourse(course, presetList(1).map(name => ({ name, weight: 1 })), { spawnSeed: 1000 + ls * 31 + 1 });
race.setPick('last', 1);
race.start(7 + ls);
let next = 0;
while (race.state === 'racing' && race.time < 200) {
  race.advance(0.05, 1);
  if (race.time >= next) {
    next += 1.0;
    const b = race.balls[ballIdx]; if (b.finished) break;
    const p = b.body.position, v = b.body.velocity;
    console.log(`t=${race.time.toFixed(1)} pos=${[p.x,p.y,p.z].map(x=>x.toFixed(2)).join(',')} sp=${Math.hypot(v.x,v.y,v.z).toFixed(2)} prog=${course.progress(p).toFixed(3)} stuck=${b.stuck} still=${(b.still||0).toFixed(1)}`);
  }
}
console.log('nudges:', nudgeLog.length); console.log(nudgeLog.slice(0, 25).join('\n'));
console.log('stats', JSON.stringify(race.stats));
