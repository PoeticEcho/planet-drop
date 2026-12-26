import * as CANNON from 'cannon-es';
import { qFromBasis } from '../../src/core/qmath.js';

function trial({ grav = 8.5, deg, len = 120, fric = 0.06, angDamp = 0.25, linDamp = 0.01, rest = 0.16 }) {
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
  const res = {}; let t = 0; const h = 1 / 120; let s = 0;
  while (t < 200 && s < len - 0.5) {
    world.step(h); t += h;
    const p = bd.position; s = p.x * T[0] + p.y * T[1];
    const v = Math.hypot(bd.velocity.x, bd.velocity.y, bd.velocity.z);
    for (const m of [10, 20, 40, 80, 110]) if (res[m] === undefined && s >= m) res[m] = `${t.toFixed(1)}s v=${v.toFixed(2)}`;
    if (s >= len - 0.5) res.end = `${t.toFixed(1)}s v=${v.toFixed(2)}`;
  }
  return res;
}
for (const deg of [3, 5, 7, 9, 12, 15, 20, 25, 30]) console.log(deg + 'deg', JSON.stringify(trial({ deg })));
