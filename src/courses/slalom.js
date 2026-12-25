// Course 3 — 궤도 슬라롬 (Orbit Slalom)
// Descending zigzag banked rails with rotating reversal gates, split-path islands,
// boost strips and a final warp finish gate.
import { qAxisAngle, clamp } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';

export function buildSlalomCourse() {
  const Z_HALF = 1.55;          // playable half width (z)
  const X_WALL = 3.72;          // inner face of the x walls
  const N_RAMPS = 6;
  let slalomBasin = { bTop: -6.8, bBot: -7.4 };
  const RX = 6.2;               // horizontal run of one ramp
  const D = 1.55;               // vertical drop of one ramp
  const PITCH = 2.15;           // vertical distance between successive ramp tops
  const Y_TOP = 6.4;
  const ALPHA = Math.atan2(D, RX);
  const cosA = Math.cos(ALPHA), sinA = Math.sin(ALPHA);
  const LR = Math.hypot(RX, D);
  const SLOPE = D / RX;
  const solids = [];

  const rampInfo = [];
  for (let k = 0; k < N_RAMPS; k++) {
    const dir = k % 2 === 0 ? 1 : -1;
    const xHi = -dir * X_WALL;
    const yHi = Y_TOP - k * PITCH;
    const xLo = xHi + dir * RX;
    const yLo = yHi - D;
    const theta = dir > 0 ? -ALPHA : ALPHA;
    const quat = qAxisAngle(0, 0, 1, theta);
    const lx = [dir > 0 ? cosA : -cosA, -sinA, 0];            // downhill direction
    const nv = [-Math.sin(theta), Math.cos(theta), 0];  // surface normal
    const cx = (xHi + xLo) / 2, cy = (yHi + yLo) / 2;
    const R = { k, dir, xHi, yHi, xLo, yLo, theta, quat, lx, nv, cx, cy };
    rampInfo.push(R);

    // ramp slab
    solids.push({
      t: 'box', half: [LR / 2, 0.12, Z_HALF - 0.01],
      pos: [cx, cy, 0], quat,
      style: { kind: 'ramp', dir, color: k % 2 ? '#5ee7ff' : '#8affc1' },
      phys: { mat: 'surface' },
    });
    // glowing edge rails along both sides of the ramp
    for (const s of [-1, 1]) {
      solids.push({
        t: 'box', collide: false, half: [LR / 2, 0.06, 0.07],
        pos: [cx + nv[0] * 0.19, cy + nv[1] * 0.19, s * (Z_HALF - 0.02)], quat,
        style: { kind: 'railEdge', color: k % 2 ? '#5ee7ff' : '#8affc1' },
      });
    }
    // boost strip near the top of each ramp
    {
      const d0 = 0.55, d1 = 1.85;
      const dm = (d0 + d1) / 2;
      const bx = xHi + lx[0] * dm + nv[0] * 0.035, by = yHi + lx[1] * dm + nv[1] * 0.035;
      solids.push({
        t: 'rect', collide: false, pos: [bx, by, 0], quat,
        style: { kind: 'boostStrip', w: Z_HALF * 2 - 0.06, len: d1 - d0, color: '#ffd166' },
      });
    }
    // obstacle: reversal gate paddle (even ramps) or split-path island (odd ramps)
    if (k % 2 === 0) {
      const dm = 3.15;
      const px = xHi + lx[0] * dm + nv[0] * 0.46, py = yHi + lx[1] * dm + nv[1] * 0.46;
      solids.push({
        t: 'box', half: [0.78, 0.28, 0.14],
        pos: [px, py, 0], quat,
        motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: k % 4 === 0 ? 2.5 : -2.9 },
        style: { kind: 'spinner', color: '#ff7ad9', length: 1.56 },
        phys: { mat: 'spinner', kick: 1.1, tag: 'spinner' },
      });
    } else {
      const d0 = 2.0, d1 = 4.4, dm = (d0 + d1) / 2;
      const ix = xHi + lx[0] * dm + nv[0] * 0.32, iy = yHi + lx[1] * dm + nv[1] * 0.32;
      solids.push({
        t: 'box', half: [(d1 - d0) / 2, 0.5, 0.28],
        pos: [ix, iy, 0], quat,
        style: { kind: 'island', color: '#a78bfa' },
        phys: { mat: 'bumper', kick: 1.2, tag: 'island' },
      });
    }
  }

  // corridor walls (physics) — full-height glass box
  const wallTop = 7.05, wallBot = -8.05;
  const wcy = (wallTop + wallBot) / 2, why = (wallTop - wallBot) / 2;
  for (const s of [-1, 1]) {
    solids.push({
      t: 'box', half: [0.15, why, Z_HALF + 0.2], pos: [s * (X_WALL + 0.15), wcy, 0],
      style: { kind: 'glassWall', axis: 'x' }, phys: { mat: 'rail' },
    });
    solids.push({
      t: 'box', half: [X_WALL + 0.3, why, 0.15], pos: [0, wcy, s * (Z_HALF + 0.15)],
      style: { kind: 'glassWall', axis: 'z' }, phys: { mat: 'rail' },
    });
    // corner light columns (visual)
    solids.push({
      t: 'box', collide: false, half: [0.045, why, 0.045],
      pos: [s * (X_WALL + 0.08), wcy, s * (Z_HALF + 0.08)],
      style: { kind: 'railEdge', color: '#5ee7ff' },
    });
    solids.push({
      t: 'box', collide: false, half: [0.045, why, 0.045],
      pos: [s * (X_WALL + 0.08), wcy, -s * (Z_HALF + 0.08)],
      style: { kind: 'railEdge', color: '#5ee7ff' },
    });
  }

  // finish basin converging into the warp portal (deep enough below the last ramp edge)
  {
    const last = rampInfo[N_RAMPS - 1];
    const bTop = last.yLo - 0.9, bBot = bTop - 0.6, hole = 0.62;
    slalomBasin = { bTop, bBot };
    const dx = X_WALL - hole, dy = bTop - bBot;
    const len = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    const cx = (X_WALL + hole) / 2, cy = (bTop + bBot) / 2;
    solids.push({
      t: 'box', half: [len / 2, 0.12, Z_HALF - 0.01], pos: [cx, cy, 0], quat: qAxisAngle(0, 0, 1, ang),
      style: { kind: 'ramp', dir: -1, color: '#ff7ad9' }, phys: { mat: 'surface' },
    });
    solids.push({
      t: 'box', half: [len / 2, 0.12, Z_HALF - 0.01], pos: [-cx, cy, 0], quat: qAxisAngle(0, 0, 1, -ang),
      style: { kind: 'ramp', dir: 1, color: '#ff7ad9' }, phys: { mat: 'surface' },
    });
    solids.push({ t: 'portal', collide: false, pos: [0, bBot - 0.09, 0], style: { kind: 'portal', radius: 0.8, color: '#a78bfa' } });
  }

  const surfaceY = (k, x) => {
    const R = rampInfo[k];
    const d = R.dir > 0 ? x - R.xHi : R.xHi - x;
    return R.yHi - d * SLOPE;
  };
  const rampAt = (p) => {
    for (let k = 0; k < N_RAMPS; k++) {
      const R = rampInfo[k];
      const inX = R.dir > 0 ? (p.x >= R.xHi - 0.2 && p.x <= R.xLo + 0.6) : (p.x <= R.xHi + 0.2 && p.x >= R.xLo - 0.6);
      if (!inX) continue;
      if (Math.abs(p.y - surfaceY(k, clamp(p.x, Math.min(R.xHi, R.xLo), Math.max(R.xHi, R.xLo)))) < 1.5) return k;
    }
    return clamp(Math.floor((Y_TOP - p.y) / PITCH), 0, N_RAMPS - 1);
  };

  // spawn slots: rows stay clear of the paddle (even ramps) and the island (odd ramps)
  const ROWS_EVEN = [0.45, 1.12, 1.79, 4.51, 5.18];
  const ROWS_ODD = [0.45, 1.12, 4.72, 5.39];
  const Z_COLS = [-1.05, -0.35, 0.35, 1.05];
  const rampOffsets = [0];
  for (let k = 0; k < N_RAMPS; k++) {
    rampOffsets.push(rampOffsets[k] + (k % 2 === 0 ? ROWS_EVEN.length : ROWS_ODD.length) * Z_COLS.length);
  }
  const course = {
    id: 'slalom',
    name: '궤도 슬라롬',
    nameEn: 'Orbit Slalom',
    emoji: '🛸',
    gravity: 18,
    maxTime: 85,
    maxSpeed: 15,
    bounds: { min: [-4.2, -8.2, -2.0], max: [4.2, 7.2, 2.0] },
    center: [0, -0.35, 0],
    view: { fitW: 8.6, fitH: 15.4, center: [0, -0.35, 0] },
    camera: {
      follow(p) {
        return { pos: [p.x * 0.85, p.y + 0.9, p.z + 11.2], target: [p.x * 0.85, p.y - 0.7, p.z] };
      },
      orbit: { target: [0, -0.35, 0], azimuth: 0.5, elevation: 0.2 },
      top: { pos: [0, -0.35, 26], target: [0, -0.35, 0] },
    },
    solids, rampInfo,
    spawn(i, n, weight, rng, idle) {
      const slot = slotOrder(course, i, n, rng, idle);
      let k = 0;
      while (k < N_RAMPS - 1 && slot >= rampOffsets[k + 1]) k++;
      const j = slot - rampOffsets[k];
      const cols = Z_COLS.length;
      const rows = k % 2 === 0 ? ROWS_EVEN : ROWS_ODD;
      const row = Math.min(rows.length - 1, Math.floor(j / cols));
      const col = j % cols;
      const R = rampInfo[k];
      const d = rows[row];
      let z = Z_COLS[col];
      if (!idle) z += (rng() - 0.5) * 0.06;
      const px = R.xHi + R.lx[0] * d + R.nv[0] * 0.305;
      const py = R.yHi + R.lx[1] * d + R.nv[1] * 0.305;
      let vel = [0, 0, 0];
      if (!idle) {
        const wf = clamp(1 + 0.09 * (weight - 1), 0.8, 1.5);
        const v0 = (0.5 + rng() * 0.9) * wf;
        const vz = (rng() - 0.5) * 0.5;
        vel = [R.lx[0] * v0, R.lx[1] * v0, vz];
      }
      return { pos: [px, py, z], vel };
    },
    forces(ball, h) {
      const p = ball.body.position;
      const k = rampAt(p);
      const R = rampInfo[k];
      const dx = p.x - R.xHi, dy = p.y - R.yHi;
      const d = dx * R.lx[0] + dy * R.lx[1];
      const above = dx * R.nv[0] + dy * R.nv[1];
      if (d >= 0.55 && d <= 1.85 && above > 0 && above < 0.8 && Math.abs(p.z) < Z_HALF) {
        const v = ball.body.velocity;
        const vd = v.x * R.lx[0] + v.y * R.lx[1];
        if (vd < 10.5) {
          const a = 18 * h;
          v.x += R.lx[0] * a; v.y += R.lx[1] * a;
        }
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      const k = rampAt(p);
      const R = rampInfo[k];
      const push = 2.4 + attempt * 0.8;
      // break the symmetry: always push toward the nearer side rail
      const side = p.z > 0.05 ? 1 : p.z < -0.05 ? -1 : (rng() < 0.5 ? -1 : 1);
      v.x += R.lx[0] * push;
      v.y += R.lx[1] * push - 0.6;
      v.z += side * (2.2 + attempt * 0.6);
      if (attempt >= 2 && Math.abs(p.z) < 0.6) p.z = side * 0.95;
      if (attempt >= 3) {
        const x = clamp(p.x + R.lx[0] * 0.5, Math.min(R.xHi, R.xLo), Math.max(R.xHi, R.xLo));
        const y = surfaceY(k, x) + 0.45;
        p.set(x, y, side * 0.95);
        v.set(R.lx[0] * 1.6, R.lx[1] * 1.6, 0);
      }
    },
    rescue(ball) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      if (p.y < slalomBasin.bBot - 0.2) {
        p.set((Math.random() - 0.5) * 0.3, slalomBasin.bBot - 0.3, (Math.random() - 0.5) * 0.3);
        v.set(0, -2.5, 0);
      } else {
        const k = clamp(rampAt(p), 0, N_RAMPS - 1);
        const R = rampInfo[k];
        const x = clamp(p.x, Math.min(R.xHi, R.xLo), Math.max(R.xHi, R.xLo));
        p.set(x, surfaceY(k, x) + 0.42, clamp(p.z, -1.0, 1.0));
        v.set(R.lx[0] * 1.5, R.lx[1] * 1.5 - 0.3, 0);
      }
      ball.body.angularVelocity.set(0, 0, 0);
    },
    finish(p) {
      return p.y < slalomBasin.bBot - 0.3 && Math.abs(p.x) < 1.8;
    },
    progress(p) {
      return clamp((6.75 - p.y) / (6.75 - slalomBasin.bBot + 0.3), 0, 1);
    },
  };
  return course;
}
