import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const n = +(process.argv[3] || 9);
const seed = +(process.argv[4] || 5);
const course = buildCourse(cid);
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({name, weight:1})));
race.setPick('last', 1);
race.start(seed);
const marks = race.balls.map(() => ({ throat: null, maxY: -99 }));
let lastLog = 0;
while (race.state === 'racing') {
  race.advance(0.1, 1);
  race.balls.forEach((b, i) => {
    const m = marks[i];
    if (b.finished) return;
    const p = b.body.position;
    if (cid === 'funnel') { if (m.throat == null && p.y < 1.55) m.throat = race.time; }
    if (cid === 'pinball') { if (m.throat == null && race.course.progress(p) > 0.45) m.throat = race.time; }
    if (cid === 'slalom') { if (m.throat == null && race.course.progress(p) > 0.3) m.throat = race.time; }
    if (p.y > m.maxY) m.maxY = p.y;
  });
}
console.log('finish times', race.finishOrder.map(b => `${b.num}:${b.finishTime.toFixed(1)}`).join(' '));
console.log('phase', race.balls.map((b, i) => `${b.num}:${marks[i].throat?.toFixed(1)}->${b.finishTime.toFixed(1)}`).join(' '));
