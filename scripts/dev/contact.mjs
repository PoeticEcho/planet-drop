import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const cid = process.argv[2] || 'track';
const ls = +(process.argv[3] || 101);
const T = +(process.argv[4] || 20);
const N = +(process.argv[5] || 1);
const BIDX = +(process.argv[6] || 0);
const course = buildCourse(cid, { layoutSeed: ls });
const race = new Race();
race.loadCourse(course, presetList(N).map(name => ({ name, weight: 1 })), { spawnSeed: 1000 + ls * 31 + N });
race.setPick('last', 1);
race.start(7 + ls);
while (race.state === 'racing' && race.time < T) race.advance(0.05, 1);
const b = race.balls[BIDX];
const p = b.body.position;
console.log('t', race.time.toFixed(2), 'pos', [p.x,p.y,p.z].map(v=>v.toFixed(3)).join(','), 'v', [b.body.velocity.x,b.body.velocity.y,b.body.velocity.z].map(v=>v.toFixed(3)).join(','), 'still', b.still, 'trap', b.trap, 'stuck', b.stuck);
const bodyById = new Map(race.world.bodies.map(x => [x.id, x]));
for (const c of race.world.contacts) {
  if (c.bi === b.body || c.bj === b.body) {
    const other = c.bi === b.body ? c.bj : c.bi;
    const ud = other.userData || {};
    console.log('contact with body', other.id, 'kind', ud.kind, 'solid pos', ud.solid?.pos?.map(v=>v.toFixed(2)).join(','), 'half', ud.solid?.half?.map(v=>v.toFixed(2)).join(','), 'mat', ud.solid?.phys?.mat, 'n', [c.ni.x,c.ni.y,c.ni.z].map(v=>v.toFixed(2)).join(','), 'pen', c.getImpactVelocityAlongNormal?.());
  }
}
