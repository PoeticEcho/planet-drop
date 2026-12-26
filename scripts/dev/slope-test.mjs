import * as CANNON from 'cannon-es';
import { qAxisAngle, qFromBasis, qRotate } from '../../src/core/qmath.js';

function trial({ grav, slopeDeg, width = 3.6, len = 100, seg = 2, iters = 10, angDamp = 0.25, restore = 0.16, fric = 0.06 }) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -grav, 0), allowSleep: false });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.solver.iterations = iters;
  world.solver.tolerance = 0.002;
  const ball = new CANNON.Material('ball'), surf = new CANNON.Material('surface');
  world.addContactMaterial(new CANNON.ContactMaterial(ball, surf, { friction: fric, restitution: restore, contactEquationStiffness: 1e7, contactEquationRelaxation: 3 }));
  world.defaultContactMaterial.friction = 0.1; world.defaultContactMaterial.restitution = 0.3;
  const ang = slopeDeg * Math.PI / 180;
  const T = [Math.cos(ang), -Math.sin(ang), 0]; // along +x downhill
  const N = [Math.sin(ang), Math.cos(ang), 0];
  const L = [0, 0, 1];
  const q = qFromBasis(T, N, L);
  for (let i = 0; i < len / seg; i++) {
    const s = (i + 0.5) * seg;
    const pos = [T[0] * s - N[0] * 0.12, T[1] * s - N[1] * 0.12 + 0, 0];
    const b = new CANNON.Body({ mass: 0, material: surf, shape: new CANNON.Box(new CANNON.Vec3(seg * 0.55, 0.12, width / 2)) });
    b.position.set(pos[0], pos[1], pos[2]); b.quaternion.set(q[0], q[1], q[2], q[3]); world.addBody(b);
  }
  const bd = new CANNON.Body({ mass: 1, material: ball, shape: new CANNON.Sphere(0.3), linearDamping: 0.01, angularDamping: angDamp, allowSleep: false });
  bd.position.set(T[0] * 0.5 + N[0] * 0.32, T[1] * 0.5 + N[1] * 0.32, 0);
  world.addBody(bd);
  let t = 0, h = 1 / 120, sTraveled = 0, last = 0;
  const marks = {};
  while (t < 400 && sTraveled < len - 0.5) {
    world.step(h); t += h;
    const p = bd.position;
    sTraveled = p.x * T[0] + p.y * T[1];
    const v = Math.hypot(bd.velocity.x, bd.velocity.y, bd.velocity.z);
    for (const m of [25, 50, 75, 100]) if (marks[m] === undefined && sTraveled >= m) marks[m] = [t.toFixed(1), v.toFixed(2)];
  }
  const v = Math.hypot(bd.velocity.x, bd.velocity.y, bd.velocity.z);
  return { grav, slopeDeg, t: t.toFixed(1), s: sTraveled.toFixed(1), v: v.toFixed(2), marks };
}
for (const grav of [5, 8, 14]) for (const slopeDeg of [2, 3, 4, 6, 8]) console.log(JSON.stringify(trial({ grav, slopeDeg })));
