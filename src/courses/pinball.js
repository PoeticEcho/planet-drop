// Course 2 — 소행성 핀볼 (Asteroid Pinball)
// A tilted cosmic pinball slope: bumper pegs, counter-rotating spinner bars, gravity boost pads,
// asteroid bumpers and a final funnel that feeds the finish portal.
import { qFromBasis, qAxisAngle, qMul, clamp } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';

export function buildPinballCourse() {
  const BETA = (24 * Math.PI) / 180;
  const cosB = Math.cos(BETA), sinB = Math.sin(BETA);
  const U = [1, 0, 0];
  const V = [0, -cosB, sinB];      // downhill along the board
  const N = [0, sinB, cosB];       // board normal (up & toward the viewer)
  const O = [0, 7 * cosB, -7 * sinB];
  const W = (u, v, h) => [O[0] + u, O[1] + V[1] * v + N[1] * h, O[2] + V[2] * v + N[2] * h];
  const Qb = qFromBasis(U, [0, cosB, -sinB], N); // board frame: x=u, y=-v, z=normal
  const ql = (phi) => qMul(Qb, qAxisAngle(0, 0, 1, phi));
  const qCyl = qMul(Qb, qAxisAngle(1, 0, 0, Math.PI / 2)); // cylinder axis (local Y) -> board normal

  const BOARD_LEN = 16.2;
  const HALF_U = 3.8;   // playable half width
  const solids = [];

  // board slab (local half extents: x = u width, y = v length, z = h thickness)
  solids.push({
    t: 'box', half: [4.32, BOARD_LEN / 2 + 0.1, 0.25],
    pos: W(0, BOARD_LEN / 2, -0.25), quat: Qb,
    style: { kind: 'board', w: 8.64, len: BOARD_LEN }, phys: { mat: 'surface' },
  });
  // top wall
  solids.push({
    t: 'box', half: [4.3, 0.16, 0.42], pos: W(0, 0.18, 0.3), quat: Qb,
    style: { kind: 'rail', axis: 'u' }, phys: { mat: 'rail' },
  });
  // side rails
  for (const s of [-1, 1]) {
    solids.push({
      t: 'box', half: [0.24, BOARD_LEN / 2 + 0.1, 0.42], pos: W(s * 4.04, BOARD_LEN / 2, 0.3), quat: Qb,
      style: { kind: 'rail', axis: 'v', side: s }, phys: { mat: 'rail' },
    });
  }

  // final funnel walls converging to the exit gap
  {
    const topV = 13.3, gapV = 16.15, gapU = 0.95;
    const du = HALF_U - gapU, dv = gapV - topV;
    const len = Math.hypot(du, dv);
    for (const s of [-1, 1]) {
      const cu = s * (HALF_U + gapU) / 2, cv = (topV + gapV) / 2;
      const phi = s < 0 ? Math.atan2(-dv, du) : Math.atan2(-dv, -du);
      solids.push({
        t: 'box', half: [len / 2 + 0.05, 0.18, 0.56], pos: W(cu, cv, 0.42), quat: ql(phi),
        style: { kind: 'funnelWall', side: s }, phys: { mat: 'rail' },
      });
    }
  }
  // exit portal under the board end (visual)
  solids.push({ t: 'portal', collide: false, pos: W(0, BOARD_LEN + 0.35, 0.15), quat: Qb, style: { kind: 'portal', radius: 0.9, color: '#ff7ad9' } });

  // ---------- bumper pegs
  const PEG_R = 0.42, PEG_H = 1.0;
  const pegs = [];
  const addPeg = (u, v, r = PEG_R) => {
    pegs.push([u, v, r]);
    solids.push({
      t: 'cyl', r, rTop: r * 0.82, h: PEG_H, pos: W(u, v, 0.28), quat: qCyl,
      style: { kind: 'peg', r, h: PEG_H, color: '#5ee7ff' },
      phys: { mat: 'bumper', kick: 3.4, tag: 'peg' },
    });
  };
  for (const u of [-2.75, -1.45, 1.45, 2.75]) addPeg(u, 7.85);
  for (const u of [-1.9, 1.9]) addPeg(u, 10.25);
  for (const u of [-2.7, 0, 2.7]) addPeg(u, 11.55);

  // asteroid bumpers (big rock orbs overlapping the rails)
  for (const s of [-1, 1]) {
    const r = 0.78;
    solids.push({
      t: 'sphere', r, pos: W(s * 3.25, 10.25, 0.55),
      style: { kind: 'asteroid', r, seed: s > 0 ? 7 : 3 }, phys: { mat: 'bumper', kick: 4.2, tag: 'asteroid' },
    });
  }

  // ---------- rotating spinner bars (kinematic windmills in the board plane)
  const spinners = [
    { u: 0, v: 9.05, half: 1.1, speed: 3.0, color: '#ffd166' },
    { u: -1.95, v: 12.9, half: 0.85, speed: -3.4, color: '#ff7ad9' },
    { u: 1.95, v: 12.9, half: 0.85, speed: 3.4, color: '#5ee7ff' },
  ];
  for (const sp of spinners) {
    solids.push({
      t: 'box', half: [sp.half, 0.16, 0.3],
      pos: W(sp.u, sp.v, 0.42), quat: Qb,
      motion: { type: 'spin', axis: N, speed: sp.speed },
      style: { kind: 'spinner', color: sp.color, length: sp.half * 2 },
      phys: { mat: 'spinner', kick: 1.3, tag: 'spinner' },
    });
  }

  // ---------- gravity boost pads (zone + glowing chevron visuals)
  const pads = [
    { u0: -1.25, u1: 1.25, v0: 7.05, v1: 7.72, accel: 13, cap: 12.5, color: '#5ee7ff' },
    { u0: -1.3, u1: -0.5, v0: 10.66, v1: 11.3, accel: 13, cap: 12.5, color: '#8affc1' },
    { u0: 0.5, u1: 1.3, v0: 10.66, v1: 11.3, accel: 13, cap: 12.5, color: '#8affc1' },
  ];
  for (const p of pads) {
    solids.push({
      t: 'rect', collide: false,
      pos: W((p.u0 + p.u1) / 2, (p.v0 + p.v1) / 2, 0.035), quat: Qb,
      style: { kind: 'boostPad', w: p.u1 - p.u0, len: p.v1 - p.v0, color: p.color },
    });
  }

  const toUV = (p) => {
    const dy = p.y - O[1], dz = p.z - O[2];
    return [p.x - O[0], dy * V[1] + dz * V[2]];
  };

  const course = {
    id: 'pinball',
    name: '소행성 핀볼',
    nameEn: 'Asteroid Pinball',
    emoji: '☄️',
    gravity: 10,
    maxTime: 80,
    maxSpeed: 16,
    bounds: { min: [-4.6, -9.2, -3.6], max: [4.6, 7.0, 4.6] },
    center: [0, -1.0, 0.4],
    view: { fitW: 9.4, fitH: 15.8, center: [0, -1.0, 0.45] },
    camera: {
      follow(p) {
        const d = 8.6, up = -1.4, look = 1.5;
        return {
          pos: [p.x + N[0] * d + V[0] * up, p.y + N[1] * d + V[1] * up, p.z + N[2] * d + V[2] * up],
          target: [p.x + V[0] * look, p.y + V[1] * look, p.z + V[2] * look],
        };
      },
      orbit: { target: [0, -1.0, 0.4], azimuth: 0.32, elevation: 0.18 },
      top: { pos: [0, -1.0, 26], target: [0, -1.0, 0.45] },
    },
    solids,
    pads, pegs, spinners,
    spawn(i, n, weight, rng, idle) {
      const COLS = 11, colStep = 0.68, rowStep = 0.68;
      const cols = Math.min(COLS, n);
      const slot = slotOrder(course, i, n, rng, idle);
      const r = Math.floor(slot / cols);
      const c = slot % cols;
      const inRow = Math.min(cols, n - r * cols);
      const rowStart = -((inRow - 1) * colStep) / 2;
      let u = rowStart + c * colStep;
      let v = 0.95 + r * rowStep;
      if (!idle) { u += (rng() - 0.5) * 0.03; v += (rng() - 0.5) * 0.03; }
      u = clamp(u, -(HALF_U - 0.35), HALF_U - 0.35);
      const pos = W(u, v, 0.305);
      let vel = [0, 0, 0];
      if (!idle) {
        const wf = clamp(1 + 0.09 * (weight - 1), 0.8, 1.5);
        const vd = (0.55 + rng() * 1.5) * wf;
        const vs = (rng() - 0.5) * 1.1;
        vel = [
          U[0] * vs + V[0] * vd,
          U[1] * vs + V[1] * vd,
          U[2] * vs + V[2] * vd,
        ];
      }
      return { pos, vel };
    },
    forces(ball, h) {
      const p = ball.body.position;
      const [u, v] = toUV(p);
      // keep marbles hugging the tilted board (no launch-offs from spinner pinches)
      const vel0 = ball.body.velocity;
      const vh = vel0.x * N[0] + vel0.y * N[1] + vel0.z * N[2];
      if (vh > 1.5) {
        const ex = vh - 1.5;
        vel0.x -= N[0] * ex; vel0.y -= N[1] * ex; vel0.z -= N[2] * ex;
      }
      if (v < 6.5 || v > 14.2) return;
      for (let i = 0; i < pads.length; i++) {
        const pd = pads[i];
        if (u >= pd.u0 && u <= pd.u1 && v >= pd.v0 && v <= pd.v1) {
          const vel = ball.body.velocity;
          const vd = vel.x * V[0] + vel.y * V[1] + vel.z * V[2];
          if (vd < pd.cap) {
            const a = pd.accel * h;
            vel.x += V[0] * a; vel.y += V[1] * a; vel.z += V[2] * a;
            ball.boostFlag = true;
          }
        }
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      const [u, vv] = toUV(p);
      const push = 2.8 + attempt * 0.9;
      const side = (rng() - 0.5) * (1.8 + attempt * 0.5);
      v.x += V[0] * push + U[0] * side;
      v.y += V[1] * push;
      v.z += V[2] * push;
      if (attempt >= 3) {
        // hop down the board a little and toward the centre channel
        const nu = clamp(u * 0.6, -(HALF_U - 0.5), HALF_U - 0.5);
        const nv = clamp(vv + 0.55, 0.8, BOARD_LEN - 0.4);
        const q = W(nu, nv, 0.45);
        p.set(q[0], q[1], q[2]);
        v.set(V[0] * 1.5, V[1] * 1.5, V[2] * 1.5);
      }
    },
    rescue(ball) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const [u, vv] = toUV(p);
      if (vv > 15.6) {
        const q = W(0, 15.95, 0.32);
        p.set(q[0], q[1], q[2]);
      } else {
        const q = W(clamp(u, -2.5, 2.5), clamp(vv - 0.5, 0.8, 15.2), 0.5);
        p.set(q[0], q[1], q[2]);
      }
      v.set(V[0] * 1.6, V[1] * 1.6, V[2] * 1.6);
      ball.body.angularVelocity.set(0, 0, 0);
    },
    finish(p) {
      const [u, v] = toUV(p);
      return (v > 15.92 && Math.abs(u) < 1.4) || v > 16.75;
    },
    progress(p) {
      const [, v] = toUV(p);
      return clamp(v / 15.9, 0, 1);
    },
  };
  return course;
}
