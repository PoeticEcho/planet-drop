import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const c = buildCourse('track', { layoutSeed: 101 });
const race = new Race();
race.loadCourse(c, presetList(1).map(name => ({ name, weight: 1 })), { spawnSeed: 1 });
race.setPick('last', 1); race.start(7);
const b = race.balls[0];
const inner = c.track.ribbons[3].nodes; const n = inner[18];
b.body.position.set(n.x, n.y + 0.31, n.z); b.body.previousPosition.copy(b.body.position); b.body.velocity.set(0, 0, 0); b.body.angularVelocity.set(0, 0, 0); b.body.wakeUp();
b.lastCheck.copy(b.body.position); b.anchor.copy(b.body.position); b.lastProgress = c.progress(b.body.position);
const contactsAt = (tag) => {
  const p = b.body.position; const lines = [];
  for (const ct of race.world.contacts) if (ct.bi === b.body || ct.bj === b.body) {
    const o = ct.bi === b.body ? ct.bj : ct.bi; const ud = o.userData || {};
    lines.push(`${ud.kind}/${ud.solid?.phys?.mat}@${ud.solid?.pos?.map(v => v.toFixed(2)).join(',')} n=${[ct.ni.x, ct.ni.y, ct.ni.z].map(v => v.toFixed(2)).join(',')}`);
  }
  console.log(tag, 'pos', [p.x, p.y, p.z].map(v => v.toFixed(2)).join(','), 'v', [b.body.velocity.x, b.body.velocity.y, b.body.velocity.z].map(v => v.toFixed(2)).join(','), 'w', [b.body.angularVelocity.x, b.body.angularVelocity.y, b.body.angularVelocity.z].map(v => v.toFixed(2)).join(','), 'contacts:', lines.join(' | '));
};
b.body.addEventListener("collide", (ev) => { const ud = ev.body.userData || {}; console.log("COLLIDE", race.time.toFixed(3), "with", ud.kind, ud.solid?.pos?.map(v=>v.toFixed(2)).join(","), "vel", Math.hypot(b.body.velocity.x,b.body.velocity.y,b.body.velocity.z).toFixed(2)); });
let next = 0;
while (race.time < 3) {
  race.advance(0.02, 1);
  if (race.time >= next) { next += 0.15; contactsAt(race.time.toFixed(2)); }
}
