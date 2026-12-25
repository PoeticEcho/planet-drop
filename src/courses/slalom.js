// Course 3 — 궤도 슬라롬 (Orbit Slalom)
// A long descending zigzag of banked rails (12 stages) with rotating reversal gates,
// split-path islands, deflector pegs and boost strips, ending in a swirling warp vortex
// that spirals down into the finish portal.
import { qFromBasis, qAxisAngle, qMul, clamp, smoothstep } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';

export function buildSlalomCourse() {
  const Z_HALF = 1.55;          // playable half width (z)
  const X_WALL = 3.9;           // inner face of the x walls
  const N_RAMPS = 14;
  const RX = 6.0;               // horizontal run of one ramp
  const D = 0.62;               // vertical drop of one ramp
  const PITCH = 1.3;           // vertical distance between successive ramp tops
  const Y_TOP = 6.4;
  const GRAV = 10.5;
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
    const R = { k, dir, xHi, yHi, xLo, yLo, theta, quat, lx, nv, cx, cy, kind: 'gate', rows: null, rowsBottom: null };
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
      const d0 = 0.5, d1 = 1.7;
      const dm = (d0 + d1) / 2;
      const bx = xHi + lx[0] * dm + nv[0] * 0.035, by = yHi + lx[1] * dm + nv[1] * 0.035;
      solids.push({
        t: 'rect', collide: false, pos: [bx, by, 0], quat,
        style: { kind: 'boostStrip', w: Z_HALF * 2 - 0.06, len: d1 - d0, color: k % 3 === 0 ? '#ffd166' : '#ff9de2' },
      });
    }
    // stage obstacles: rotating reversal gate / split island (+ pegs on some stages)
    const mod = k % 4;
    if (mod === 0 || mod === 3) {
      // rotating reversal gate (spinner paddle across the middle of the ramp)
      const dm = 3.7;
      const px = xHi + lx[0] * dm + nv[0] * 0.42, py = yHi + lx[1] * dm + nv[1] * 0.42;
      const spin = (k % 4 === 0 ? 1 : -1) * (1.9 + (k % 3) * 0.2);
      solids.push({
        t: 'box', half: [0.66, 0.26, 0.13],
        pos: [px, py, 0], quat,
        motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: spin },
        style: { kind: 'spinner', color: '#ff7ad9', length: 1.48 },
        phys: { mat: 'spinner', kick: 0.85, tag: 'spinner' },
      });
      R.kind = 'gate';
      if (mod === 3) {
        // two deflector pegs flanking the lower half of the ramp
        for (const z of [-0.62, 0.62]) {
          const d = 4.55;
          const qx = xHi + lx[0] * d + nv[0] * 0.36, qy = yHi + lx[1] * d + nv[1] * 0.36;
          solids.push({
            t: 'cyl', r: 0.19, h: 0.8, pos: [qx, qy, z], quat,
            style: { kind: 'peg', r: 0.19, h: 0.8, color: '#ffd166' },
            phys: { mat: 'soft', kick: 2.2, tag: 'peg', kickAxis: [0, 0, 1] },
          });
        }
        R.kind = 'gatepeg';
      }
    } else {
      // split-path island: marbles flow down the left or right channel around it
      const d0 = 2.0, d1 = 4.35, dm = (d0 + d1) / 2;
      const ix = xHi + lx[0] * dm + nv[0] * 0.3, iy = yHi + lx[1] * dm + nv[1] * 0.3;
      solids.push({
        t: 'box', half: [(d1 - d0) / 2, 0.46, 0.3],
        pos: [ix, iy, 0], quat,
        style: { kind: 'island', color: mod === 1 ? '#a78bfa' : '#7c5cff' },
        phys: { mat: 'bumper', kick: 1.25, tag: 'island' },
      });
      R.kind = 'island';
      if (mod === 2) {
        // a single centre peg just past the island's tail
        const d = 4.95;
        const qx = xHi + lx[0] * d + nv[0] * 0.36, qy = yHi + lx[1] * d + nv[1] * 0.36;
        solids.push({
          t: 'cyl', r: 0.2, h: 0.8, pos: [qx, qy, 0], quat,
          style: { kind: 'peg', r: 0.2, h: 0.8, color: '#ffd166' },
          phys: { mat: 'soft', kick: 2.3, tag: 'peg', kickAxis: [0, 0, 1] },
        });
        R.kind = 'islandpeg';
      }
    }
  }

  // ---------------------------------------------------------------- warp vortex (final spiral drop)
  const V_RIM_R = 4.3, V_RIM_Y = -11.4, V_THROAT_R = 0.62, V_THROAT_Y = -14.2;
  const V_DR = V_RIM_R - V_THROAT_R, V_DY = V_RIM_Y - V_THROAT_Y, V_EXP = 0.5;
  const vyOf = (r) => {
    const u = clamp((r - V_THROAT_R) / V_DR, 0, 1);
    return V_THROAT_Y + V_DY * Math.pow(u, V_EXP);
  };
  const vslope = (r) => {
    const u = clamp((r - V_THROAT_R) / V_DR, 0.03, 1);
    return (V_DY * V_EXP * Math.pow(u, V_EXP - 1)) / V_DR;
  };
  const vNormal = (r, c, s) => {
    const k = vslope(r);
    const n = Math.sqrt(1 + k * k);
    return [(-k * c) / n, 1 / n, (-k * s) / n];
  };
  {
    const NSEG = 24;
    const U_EDGES = [0.0, 0.12, 0.34, 0.64, 1.0];
    for (let b = 0; b < U_EDGES.length - 1; b++) {
      const r0 = V_THROAT_R + V_DR * U_EDGES[b];
      const r1 = V_THROAT_R + V_DR * U_EDGES[b + 1];
      const y0 = vyOf(r0), y1 = vyOf(r1);
      const chord = Math.hypot(r1 - r0, y1 - y0);
      const ur = (r1 - r0) / chord, uy = (y1 - y0) / chord;
      const nr = -uy, ny = ur;
      const rm = (r0 + r1) / 2;
      const Wf = ((2 * Math.PI * rm) / NSEG) * 1.14;
      for (let i = 0; i < NSEG; i++) {
        const th = ((i + 0.5) * 2 * Math.PI) / NSEG;
        const c = Math.cos(th), s = Math.sin(th);
        const Uu = [ur * c, uy, ur * s];
        const Nv = [nr * c, ny, nr * s];
        const T = [-s, 0, c];
        const midY = (y0 + y1) / 2;
        solids.push({
          t: 'box',
          half: [chord / 2 + 0.04, 0.15, Wf / 2],
          pos: [rm * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, rm * s + Nv[2] * -0.15],
          quat: qFromBasis(Uu, Nv, T),
          style: { kind: 'hidden' },
          phys: { mat: 'surface' },
        });
      }
    }
    solids.push({
      t: 'shell', collide: false,
      style: { kind: 'funnelShell', rimR: V_RIM_R, throatR: V_THROAT_R, rimY: V_RIM_Y, throatY: V_THROAT_Y, exp: V_EXP },
    });
    solids.push({ t: 'torus', collide: false, pos: [0, V_RIM_Y + 0.04, 0], style: { kind: 'rimRing', radius: 2.95, tube: 0.055, color: '#a78bfa' } });
    solids.push({ t: 'torus', collide: false, pos: [0, V_THROAT_Y + 0.03, 0], style: { kind: 'throatRing', radius: V_THROAT_R + 0.04, tube: 0.07, color: '#ff7ad9' } });
    solids.push({ t: 'disc', collide: false, pos: [0, V_THROAT_Y - 0.05, 0], style: { kind: 'throatGlow', radius: V_THROAT_R * 0.96 } });
    // two orbiting vortex arms (reversal spinners following the well profile)
    const vArms = [
      { r0: 1.05, r1: 2.35, h: 0.42, speed: 0.78, color: '#c4b5fd', phase: 0 },
      { r0: 1.05, r1: 2.35, h: 0.42, speed: 0.78, color: '#ff9de2', phase: Math.PI },
    ];
    for (let ai = 0; ai < vArms.length; ai++) {
      const a = vArms[ai];
      const y0 = vyOf(a.r0), y1 = vyOf(a.r1);
      const len = Math.hypot(a.r1 - a.r0, y1 - y0);
      const ur = (a.r1 - a.r0) / len, uy = (y1 - y0) / len;
      const nr = -uy, ny = ur;
      const rm = (a.r0 + a.r1) / 2, ym = (y0 + y1) / 2;
      const ph = a.phase ?? 0;
      const cph = Math.cos(ph), sph = Math.sin(ph);
      const lp = [rm + nr * a.h, ym + ny * a.h, 0];
      const baseQ = qFromBasis([ur, uy, 0], [nr, ny, 0], [0, 0, 1]);
      solids.push({
        t: 'box', half: [len / 2, 0.13, 0.17],
        pos: [0, 0, 0],
        shapePos: [lp[0] * cph + lp[2] * sph, lp[1], -lp[0] * sph + lp[2] * cph],
        shapeQuat: ph ? qMul(qAxisAngle(0, 1, 0, ph), baseQ) : baseQ,
        motion: { type: 'spin', axis: [0, 1, 0], speed: a.speed },
        style: { kind: 'spinner', color: a.color, length: len },
        phys: { mat: 'spinner', kick: 0.32, tag: 'spinner' },
      });
    }
    solids.push({ t: 'portal', collide: false, pos: [0, V_THROAT_Y - 0.32, 0], style: { kind: 'portal', radius: 0.82, color: '#a78bfa' } });
  }

  // corridor walls (physics)
  const wallTop = 7.05, wallBot = V_THROAT_Y - 0.5;
  const wcy = (wallTop + wallBot) / 2, why = (wallTop - wallBot) / 2;
  const zWallBot = V_THROAT_Y - 0.5;
  const zcy = (wallTop + zWallBot) / 2, zhy = (wallTop - zWallBot) / 2;
  for (const s of [-1, 1]) {
    solids.push({
      t: 'box', half: [0.15, why, Z_HALF + 0.2], pos: [s * (X_WALL + 0.15), wcy, 0],
      style: { kind: 'glassWall', axis: 'x' }, phys: { mat: 'rail' },
    });
    solids.push({
      t: 'box', half: [X_WALL + 0.3, zhy, 0.15], pos: [0, zcy, s * (Z_HALF + 0.15)],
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

  const surfaceY = (k, x) => {
    const R = rampInfo[k];
    const d = R.dir > 0 ? x - R.xHi : R.xHi - x;
    return R.yHi - d * SLOPE;
  };
  const rampAt = (p) => {
    let best = -1, bestD = 1e9;
    for (let k = 0; k < N_RAMPS; k++) {
      const R = rampInfo[k];
      const inX = R.dir > 0 ? (p.x >= R.xHi - 0.2 && p.x <= R.xLo + 0.6) : (p.x <= R.xHi + 0.2 && p.x >= R.xLo - 0.6);
      if (!inX) continue;
      const dy = Math.abs(p.y - surfaceY(k, clamp(p.x, Math.min(R.xHi, R.xLo), Math.max(R.xHi, R.xLo))));
      if (dy < 1.1 && dy < bestD) { bestD = dy; best = k; }
    }
    if (best >= 0) return best;
    return clamp(Math.floor((Y_TOP - p.y) / PITCH), 0, N_RAMPS - 1);
  };

  // spawn slots: rows stay clear of the paddle (gate ramps), the island (island ramps) and pegs
  const ROWS_GATE = [0.42, 1.05, 1.68, 4.42, 5.02];
  const ROWS_GATEPEG = [0.42, 1.05, 1.68, 3.62, 4.2, 4.78];
  const ROWS_ISLAND = [0.42, 1.05, 4.62, 5.2];
  const ROWS_ISLANDPEG = [0.42, 1.05, 4.55, 5.12];
  const rowsFor = (kind) => (kind === 'gate' ? ROWS_GATE : kind === 'gatepeg' ? ROWS_GATEPEG : kind === 'island' ? ROWS_ISLAND : ROWS_ISLANDPEG);
  const Z_COLS = [-1.05, -0.35, 0.35, 1.05];
  const rampOffsets = [0];
  for (let k = 0; k < N_RAMPS; k++) {
    rampOffsets.push(rampOffsets[k] + rowsFor(rampInfo[k].kind).length * Z_COLS.length);
  }
  const slotCount = rampOffsets[N_RAMPS];

  const yTopRef = 6.75;
  const yFinRef = V_THROAT_Y - 0.35;
  const course = {
    id: 'slalom',
    name: '궤도 슬라롬',
    nameEn: 'Orbit Slalom',
    emoji: '🛸',
    gravity: GRAV,
    maxTime: 125,
    maxSpeed: 15,
    bounds: { min: [-4.4, V_THROAT_Y - 1.6, -2.0], max: [4.4, 7.4, 2.0] },
    center: [0, -3.9, 0],
    view: { fitW: 9.6, fitH: 23.4, center: [0, -3.9, 0] },
    camera: {
      follow(p) {
        return { pos: [p.x * 0.85, p.y + 0.9, p.z + 11.2], target: [p.x * 0.85, p.y - 0.7, p.z] };
      },
      orbit: { target: [0, -3.9, 0], azimuth: 0.5, elevation: 0.2 },
      top: { pos: [0, -3.9, 26], target: [0, -3.9, 0] },
    },
    solids, rampInfo, vortex: { rimR: V_RIM_R, rimY: V_RIM_Y, throatR: V_THROAT_R, throatY: V_THROAT_Y },
    spawn(i, n, weight, rng, idle) {
      const slot = slotOrder(course, i, n, rng, idle) % slotCount;
      let k = 0;
      while (k < N_RAMPS - 1 && slot >= rampOffsets[k + 1]) k++;
      const j = slot - rampOffsets[k];
      const cols = Z_COLS.length;
      const rows = rowsFor(rampInfo[k].kind);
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
    forces(ball, h, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const r = Math.hypot(p.x, p.z);
      // warp vortex swirl
      if (p.y < V_RIM_Y + 0.04 && p.y > V_THROAT_Y - 0.3 && r < V_RIM_R + 0.35 && r > 0.05) {
        const centerFade = smoothstep(V_THROAT_R + 0.05, V_THROAT_R + 0.75, r);
        const rimFade = 1 - smoothstep(V_RIM_R - 0.55, V_RIM_R, r) * 0.6;
        const tx = -p.z / r, tz = p.x / r;
        const vt = v.x * tx + v.z * tz;
        const k = vslope(r);
        const inv = 1 / Math.sqrt(1 + k * k);
        const vOrb = Math.sqrt(GRAV * r * k * inv * inv);
        if (vt < 0.86 * vOrb) {
          const a = 8 * centerFade * rimFade * h;
          v.x += tx * a; v.z += tz * a;
        }
        const drag = 1 - 0.5 * centerFade * h;
        v.x -= tx * vt * (1 - drag);
        v.z -= tz * vt * (1 - drag);
        const rng = race.rng || Math.random;
        v.x += (rng() - 0.5) * 1.4 * h; v.z += (rng() - 0.5) * 1.4 * h;
        return;
      }
      if (p.y < V_RIM_Y - 0.5) return;
      const k = rampAt(p);
      const R = rampInfo[k];
      const dx = p.x - R.xHi, dy = p.y - R.yHi;
      const d = dx * R.lx[0] + dy * R.lx[1];
      const above = dx * R.nv[0] + dy * R.nv[1];
      if (d >= 0.5 && d <= 1.7 && above > 0 && above < 0.8 && Math.abs(p.z) < Z_HALF) {
        const vd = v.x * R.lx[0] + v.y * R.lx[1];
        if (vd < 10.5) {
          const a = 12 * h;
          v.x += R.lx[0] * a; v.y += R.lx[1] * a;
        }
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      if (p.y < V_RIM_Y - 0.02) {
        const r = Math.hypot(p.x, p.z) || 1;
        const tx = -p.z / r, tz = p.x / r;
        v.x += tx * 1.1 - (p.x / r) * (2.2 + attempt * 0.7);
        v.z += tz * 1.1 - (p.z / r) * (2.2 + attempt * 0.7);
        v.y -= 1.2;
        if (attempt >= 3) { p.x *= 0.8; p.z *= 0.8; v.y -= 1.4; }
        return;
      }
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
      const r = Math.hypot(p.x, p.z);
      if (p.y < V_THROAT_Y - 0.2 || (p.y < V_RIM_Y && r < V_THROAT_R + 0.25)) {
        p.set((Math.random() - 0.5) * 0.3, V_THROAT_Y - 0.5, (Math.random() - 0.5) * 0.3);
        v.set(0, -2.5, 0);
      } else if (p.y < V_RIM_Y - 0.02) {
        const th = Math.atan2(p.z, p.x);
        const rr = 2.2;
        p.set(Math.cos(th) * rr, vyOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.2, 0, Math.cos(th) * 3.2);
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
      return p.y < V_THROAT_Y - 0.35 && Math.hypot(p.x, p.z) < 1.9;
    },
    progress(p) {
      return clamp((yTopRef - p.y) / (yTopRef - yFinRef), 0, 1);
    },
  };
  return course;
}
