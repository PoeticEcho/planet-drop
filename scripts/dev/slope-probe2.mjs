import * as CANNON from 'cannon-es';
import { qFromBasis } from '../../src/core/qmath.js';

function trial({ grav = 8.5, deg, len = 140, fric = 0.06, angDamp = 0.25, linDamp = 0.01, rest = 0.16 }) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -grav, 0), allowSleep: false });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.solver.iterations = 10; world.solver.tolerance = 0.002;
  const ball = new CANNON.Material('ball'), surf = new CANNON.Material('surface');
  world.addContactMaterial(new CANNON.ContactMaterial(ball, surf, { friction: fric, restitution: rest, contactEquationStiffness: 1e7, contactEquationRelaxation: 3 }));
  const a = deg * Math.PI / 180;
  const T = [Math.cos(a), -Math.sin(a), 0], N = [Math.sin(a), Math.cos(a), 0];
  const q = qFromBasis(T, N, [0, 0, 1]);
  for (let i = 0; i < len / 2; i++) {
    const s = (i + 0.5) * 2;
    const b = new CANNON.Body({ mass: 0, material: surf, shape: new CANNON.Box(new CANNON.Vec3(1.05, 0.12, 1.8)) });
    b.position.set(T[0] * s - N[0] * 0.12, T[1] * s - N[1] * 0.12, 0);
    b.quaternion.set(q[0], q[1], q[2], q[3]);
    world.addBody(b);
  }
  const bd = new CANNON.Body({ mass: 1, material: ball, shape: new CANNON.Sphere(0.3), linearDamping: linDamp, angularDamping: angDamp, allowSleep: false });
  bd.position.set(T[0] * 0.5 + N[0] * 0.31, T[1] * 0.5 + N[1] * 0.31, 0);
  world.addBody(bd);
  let t = 0; const h = 1 / 120; let s = 0, v = 0;
  while (t < 400 && s < len - 0.5) {
    world.step(h); t += h;
    const p = bd.position; s = p.x * T[0] + p.y * T[1];
    v = Math.hypot(bd.velocity.x, bd.velocity.y, bd.velocity.z);
  }
  // terminal = speed at the end (averaged over the last 10%)
  return { t: +t.toFixed(1), v: +v.toFixed(2) };
}
for (const cfg of [
  { angDamp: 0.25, fric: 0.06, linDamp: 0.01 },
  { angDamp: 0.15, fric: 0.06, linDamp: 0.01 },
  { angDamp: 0.08, fric: 0.06, linDamp: 0.01 },
  { angDamp: 0.15, fric: 0.04, linDamp: 0.0 },
  { angDamp: 0.08, fric: 0.03, linDamp: 0.0 },
  { angDamp: 0.0, fric: 0.03, linDamp: 0.0 },
]) {
  const row = [];
  for (const deg of [4, 6, 8, 10, 14, 20]) row.push(`${deg}°:${trial({ deg, ...cfg }).v}`);
  console.log(JSON.stringify(cfg), '->', row.join('  '));
}
