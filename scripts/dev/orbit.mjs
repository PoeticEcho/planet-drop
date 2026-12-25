import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const seed = +(process.argv[2] || 5), n = +(process.argv[3] || 9), bi = +(process.argv[4] || 0);
const race = new Race();
race.loadCourse(buildCourse('funnel'), presetList(n).map(name => ({name, weight:1})));
race.setPick('last', 1);
race.start(seed);
const b = race.balls[bi];
for (let i = 0; i < 400 && race.state === 'racing'; i++) {
  race.advance(0.1, 1);
  if (i % 5 === 0) {
    const p = b.body.position, v = b.body.velocity, r = Math.hypot(p.x, p.z);
    if (p.y > 2.5) {
      const tx = -p.z/r, tz = p.x/r; const vt = v.x*tx + v.z*tz; const vr = (p.x*v.x + p.z*v.z)/r;
      console.log(race.time.toFixed(1), 'r', r.toFixed(2), 'y', p.y.toFixed(2), 'vt', vt.toFixed(2), 'vr', vr.toFixed(2), b.finished ? 'F' : '');
    }
  }
}
