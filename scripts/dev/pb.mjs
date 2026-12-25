import * as CANNON from 'cannon-es';
import { Race } from '../../src/core/race.js';
import { buildCourse } from '../../src/courses/index.js';
import { presetList } from '../../src/core/participants.js';
const course = buildCourse('pinball');
const race = new Race();
race.loadCourse(course, presetList(9).map(name => ({name, weight:1})));
race.setPick('last', 1);
const beta = 24*Math.PI/180, B=Math.cos(beta), S=Math.sin(beta);
const V=[0,-B,S], N=[0,S,B], O=[0,7*B,-7*S];
const uv = p => { const dy=p.y-O[1], dz=p.z-O[2]; return { u:p.x, v: dy*V[1]+dz*V[2], h: dy*N[1]+dz*N[2] }; };
race.start(1);
console.log('spawn', race.balls.slice(0,2).map(b => uv(b.body.position)));
for (let i=0;i<4;i++){ race.advance(1/120,1); console.log(i, uv(race.balls[0].body.position), race.balls[0].body.velocity.y.toFixed(2)); }
// list board body
const board = race.world.bodies.find(b => b.userData?.kind === 'board');
console.log('board body', board.position.toArray(), board.quaternion.toArray(), board.shapes[0].halfExtents, board.aabb.lowerBound, board.aabb.upperBound);
console.log('ball', race.balls[0].body.position, 'aabb', race.balls[0].body.aabb.lowerBound, race.balls[0].body.aabb.upperBound);
console.log('contacts', race.world.contacts.length);
