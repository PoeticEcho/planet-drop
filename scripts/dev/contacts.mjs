import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'funnel';
const n = +(process.argv[3] || 2);
const t0 = +(process.argv[4] || 5.1);
const bi = +(process.argv[5] || 1);
const mode = process.argv[6] || 'noarms';
const course = buildCourse(cid);
if (mode === 'noarms') course.solids = course.solids.filter(s => !s.motion);
const race = new Race();
race.loadCourse(course, presetList(n).map(name => ({name, weight:1})));
race.setPick('last', 1);
race.start(77);
const adv = (s) => { let left = s; while (left > 1e-9 && race.state === "racing") { const d = Math.min(0.1, left); race.advance(d, 1); left -= d; } }; adv(t0);
const b = race.balls[bi];
const world = race.world;
for (const c of world.contacts) {
  if (c.bi === b.body || c.bj === b.body) {
    const other = c.bi === b.body ? c.bj : c.bi;
    console.log('contact with', other.userData?.kind, other.position.toArray().map(v=>+v.toFixed(2)), 'ni', c.ni.toArray().map(v=>+v.toFixed(2)), 'ri', c.ri.toArray().map(v=>+v.toFixed(3)), 'rj', c.rj.toArray().map(v=>+v.toFixed(3)));
  }
}
console.log('ball pos', b.body.position.toArray().map(v=>+v.toFixed(3)), 'sleep?', b.body.sleepState);
