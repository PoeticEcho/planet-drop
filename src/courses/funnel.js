// Course 1 — 은하 깔때기 (Galaxy Funnel)
// A two-stage gravity well: a big swirling upper funnel (orbiting comet arms + glowing
// bumpers) drops into a second orbiting saucer, which feeds a 7-tier zigzag bounce chute
// with spinner gates, deflector pegs and side bumpers, ending in a swirling vortex bowl
// that spirals down into the warp portal.
// v2: every match is re-modulated from layoutSeed — spinner directions/speeds, bumper and peg
// jitter, mirrored zigzag chute, gravity fields (attract / repel), a wormhole pair, a tri-blade
// windmill, an oscillating sweeper block and glowing bumper discs.
// v3: the course is doubled — the chute is now 20 tiers in two 10-tier halves joined by a
// mid-course vortex basin (checkpoint with swirl arms + bumper ring), with two wormhole pairs,
// windmills, sweepers and bumper discs spread over both halves (~110–135 s sim ≈ 55–68 s at 2×).
import { qFromBasis, qAxisAngle, qMul, clamp, smoothstep } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';
import {
  layoutRng, jit, sign, pick, shuffled, quatFacing, addGravityField, addWormhole,
  bladeSpinnerSolid, sweeperSolid, bumperDiscSolid,
} from './gimmicks.js';

function makeWell({ cx = 0, cz = 0, rimR, rimY, throatR, throatY, exp = 0.5, nseg = 28, edges = [0, 0.085, 0.23, 0.46, 0.72, 1.0], gravity = 15 }) {
  const DR = rimR - throatR, DY = rimY - throatY;
  const yOf = (r) => throatY + DY * Math.pow(clamp((r - throatR) / DR, 0, 1), exp);
  const slopeOf = (r) => {
    if (r <= throatR + 1e-3) return 0;
    const u = clamp((r - throatR) / DR, 0.02, 1);
    return (DY * exp * Math.pow(u, exp - 1)) / DR;
  };
  const normalAt = (r, c, s) => {
    const k = slopeOf(r);
    const n = Math.sqrt(1 + k * k);
    return [(-k * c) / n, 1 / n, (-k * s) / n];
  };
  const pointAt = (r, th, h) => {
    const c = Math.cos(th), s = Math.sin(th);
    const N = normalAt(r, c, s);
    return {
      pos: [cx + r * c + N[0] * h, yOf(r) + N[1] * h, cz + r * s + N[2] * h],
      normal: N, tangent: [-s, 0, c],
    };
  };
  const solids = [];
  for (let b = 0; b < edges.length - 1; b++) {
    const r0 = throatR + DR * edges[b];
    const r1 = throatR + DR * edges[b + 1];
    const y0 = yOf(r0), y1 = yOf(r1);
    const chord = Math.hypot(r1 - r0, y1 - y0);
    const ur = (r1 - r0) / chord, uy = (y1 - y0) / chord;
    const nr = -uy, ny = ur;
    const rm = (r0 + r1) / 2;
    const Wf = ((2 * Math.PI * rm) / nseg) * 1.14;
    for (let i = 0; i < nseg; i++) {
      const th = ((i + 0.5) * 2 * Math.PI) / nseg;
      const c = Math.cos(th), s = Math.sin(th);
      const U = [ur * c, uy, ur * s];
      const Nv = [nr * c, ny, nr * s];
      const T = [-s, 0, c];
      const midY = (y0 + y1) / 2;
      solids.push({
        t: 'box',
        half: [chord / 2 + 0.04, 0.15, Wf / 2],
        pos: [cx + rm * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, cz + rm * s + Nv[2] * -0.15],
        quat: qFromBasis(U, Nv, T),
        style: { kind: 'hidden' },
        phys: { mat: 'surface' },
      });
    }
  }
  solids.push({
    t: 'shell', collide: false,
    pos: [cx, 0, cz],
    style: { kind: 'funnelShell', rimR, throatR, rimY, throatY, exp },
  });
  return { cx, cz, rimR, rimY, throatR, throatY, exp, DR, DY, g: gravity, yOf, slopeOf, normalAt, pointAt, solids };
}

function addWellRim(well, { ringRadius, ringY, wallH = 0.68, nseg = 28, wallColor = '#3fc9ff', ringColor = '#5ee7ff', rimGlow = '#ffd166', throatGlow = '#ff5fd2' }) {
  const solids = well.solids;
  const { cx, cz } = well;
  const Ww = ((2 * Math.PI * ringRadius) / nseg) * 1.1;
  for (let i = 0; i < nseg; i++) {
    const th = (i * 2 * Math.PI) / nseg;
    const c = Math.cos(th), s = Math.sin(th);
    const T = [-s, 0, c];
    solids.push({
      t: 'box', half: [Ww / 2, wallH, 0.14],
      pos: [cx + ringRadius * c, ringY + wallH - 0.12, cz + ringRadius * s],
      quat: qFromBasis(T, [0, 1, 0], [-c, 0, -s]),
      style: { kind: 'rimWall', color: wallColor, cx, cz, radius: ringRadius + 0.14 },
      phys: { mat: 'rail' },
    });
  }
  solids.push({ t: 'torus', collide: false, pos: [cx, ringY + wallH * 2 - 0.1, cz], style: { kind: 'rimRing', radius: ringRadius, tube: 0.07, color: ringColor } });
  solids.push({ t: 'torus', collide: false, pos: [cx, well.rimY + 0.02, cz], style: { kind: 'rimRing', radius: well.rimR + 0.02, tube: 0.06, color: rimGlow } });
  solids.push({ t: 'torus', collide: false, pos: [cx, well.throatY + 0.03, cz], style: { kind: 'throatRing', radius: well.throatR + 0.04, tube: 0.08, color: throatGlow } });
  solids.push({ t: 'disc', collide: false, pos: [cx, well.throatY - 0.05, cz], style: { kind: 'throatGlow', radius: well.throatR * 0.97 } });
}

function addWellBumpers(well, list, BR, rng) {
  const centers = [];
  const solids = well.solids;
  list.forEach(([r0, deg0], idx) => {
    const r = r0 + (rng ? jit(rng, 0.06) : 0);
    const deg = deg0 + (rng ? jit(rng, 7) : 0);
    const th = (deg * Math.PI) / 180;
    const c = Math.cos(th), s = Math.sin(th);
    const Nv = well.normalAt(r, c, s);
    const pos = [well.cx + r * c + Nv[0] * 0.16, well.yOf(r) + Nv[1] * 0.16, well.cz + r * s + Nv[2] * 0.16];
    centers.push(pos);
    solids.push({
      t: 'sphere', r: BR, pos,
      style: { kind: 'bumper', r: BR, color: idx % 2 ? '#ff5fd2' : '#ffb347' },
      phys: { mat: 'bumper', kick: 2.6, tag: 'bumper' },
    });
  });
  return centers;
}

function addWellArms(well, arms) {
  const solids = well.solids;
  for (const a of arms) {
    const y0 = well.yOf(a.r0), y1 = well.yOf(a.r1);
    const len = Math.hypot(a.r1 - a.r0, y1 - y0);
    const ur = (a.r1 - a.r0) / len, uy = (y1 - y0) / len;
    const nr = -uy, ny = ur;
    const rm = (a.r0 + a.r1) / 2, ym = (y0 + y1) / 2;
    const ph = a.phase ?? 0;
    const cph = Math.cos(ph), sph = Math.sin(ph);
    const localPos = [rm + nr * a.h, ym + ny * a.h, 0];
    const shapePos = [localPos[0] * cph + localPos[2] * sph, localPos[1], -localPos[0] * sph + localPos[2] * cph];
    const baseQ = qFromBasis([ur, uy, 0], [nr, ny, 0], [0, 0, 1]);
    const shapeQuat = ph ? qMul(qAxisAngle(0, 1, 0, ph), baseQ) : baseQ;
    solids.push({
      t: 'box',
      half: [len / 2, 0.14, 0.2],
      pos: [well.cx, 0, well.cz],
      shapePos,
      shapeQuat,
      motion: { type: 'spin', axis: [0, 1, 0], speed: a.speed },
      style: { kind: 'spinner', color: a.color, length: len },
      phys: { mat: 'spinner', kick: a.kick ?? 0.45, tag: 'spinner' },
    });
  }
}

function wellSwirl(well, ball, h, race, opt = {}) {
  const p = ball.body.position;
  const v = ball.body.velocity;
  const dx = p.x - well.cx, dz = p.z - well.cz;
  const r = Math.hypot(dx, dz);
  if (r < 0.05 || r > well.rimR + 0.45) return false;
  if (p.y < well.throatY - 0.45 || p.y > well.rimY + 1.5) return false;
  const accel = opt.accel ?? 9, drag = opt.drag ?? 0.55, agit = opt.agit ?? 1.6;
  const centerFade = smoothstep(well.throatR, well.throatR + 0.85, r);
  const rimFade = 1 - smoothstep(Math.max(well.throatR + 0.5, well.rimR - 0.55), well.rimR, r) * 0.6;
  const tx = -dz / r, tz = dx / r;
  const vt = v.x * tx + v.z * tz;
  const k = well.slopeOf(r);
  const inv = 1 / Math.sqrt(1 + k * k);
  const vOrb = Math.sqrt(well.g * r * k * inv * inv);
  if (vt < 0.86 * vOrb) {
    const a = accel * centerFade * rimFade * h;
    v.x += tx * a; v.z += tz * a;
  }
  const d = 1 - drag * centerFade * h;
  v.x -= tx * vt * (1 - d);
  v.z -= tz * vt * (1 - d);
  const rng = race.rng || Math.random;
  v.x += (rng() - 0.5) * agit * h;
  v.z += (rng() - 0.5) * agit * h;
  return true;
}

export function buildFunnelCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('funnel', layoutSeed);
  const GRAV = 11;

  // ================================================================ 1) upper galaxy funnel
  const upper = makeWell({
    rimR: 4.6, rimY: 8.0, throatR: 0.95, throatY: 3.7, exp: 0.5,
    nseg: 28, edges: [0.0, 0.085, 0.23, 0.46, 0.72, 1.0], gravity: GRAV,
  });
  addWellRim(upper, { ringRadius: upper.rimR + 0.12, ringY: upper.rimY, wallH: 0.82, nseg: 28 });
  const upperBumpers = addWellBumpers(upper, [
    [3.8, 25], [3.72, 115], [3.85, 205], [3.78, 295],
    [2.9, 68], [2.86, 158], [2.92, 248], [2.88, 338],
    [2.05, 40], [2.0, 130], [2.08, 220], [2.02, 310],
  ], 0.4, lrng);
  // upper comet arms — random spin directions, speeds and starting phases
  addWellArms(upper, [
    { r0: 2.5, r1: 3.95, h: 0.5, speed: sign(lrng) * (0.8 + lrng() * 0.3), color: pick(lrng, ['#5ee7ff', '#8affc1', '#a78bfa']), phase: lrng() * Math.PI * 2 },
    { r0: 1.75, r1: 3.0, h: 0.5, speed: sign(lrng) * (1.0 + lrng() * 0.4), color: pick(lrng, ['#ff7ad9', '#ffb347', '#ffd166']), phase: lrng() * Math.PI * 2 },
    { r0: 1.05, r1: 2.0, h: 0.5, speed: sign(lrng) * (1.35 + lrng() * 0.4), color: pick(lrng, ['#ffd166', '#5ee7ff', '#ff7ad9']), phase: lrng() * Math.PI * 2 },
  ]);

  // ================================================================ 2) second orbiting saucer (offset)
  const SCX = -2.0;
  const saucer = makeWell({
    cx: SCX, cz: 0, rimR: 3.3, rimY: 3.35, throatR: 0.9, throatY: 1.72, exp: 0.5,
    nseg: 24, edges: [0.0, 0.12, 0.32, 0.6, 1.0], gravity: GRAV,
  });
  addWellRim(saucer, { ringRadius: saucer.rimR + 0.12, ringY: saucer.rimY, wallH: 0.85, nseg: 24, ringColor: '#ffd166', rimGlow: '#5ee7ff', throatGlow: '#ff7ad9' });
  addWellBumpers(saucer, [
    [2.55, 45], [2.52, 135], [2.58, 225], [2.5, 315],
  ], 0.32, lrng);
  // saucer petals: 2 or 3 arms (per-match variation)
  const saucerArmCount = lrng() < 0.55 ? 2 : 3;
  const saucerDir = sign(lrng);
  const saucerBaseSpeed = 0.95 + lrng() * 0.3;
  const saucerPhase0 = lrng() * Math.PI * 2;
  const saucerArms = [];
  for (let i = 0; i < saucerArmCount; i++) {
    saucerArms.push({
      r0: 0.95, r1: 3.05, h: 0.42,
      speed: saucerDir * saucerBaseSpeed * (1 + (lrng() - 0.5) * 0.12),
      color: ['#ffb347', '#5ee7ff', '#ff7ad9', '#a78bfa'][i % 4],
      phase: saucerPhase0 + (i * 2 * Math.PI) / saucerArmCount,
    });
  }
  addWellArms(saucer, saucerArms);
  // throat collar: guides marbles from the saucer throat straight down onto the chute's top ramp
  {
    const NCOL = 16, rCol = 1.04;
    const Wc = ((2 * Math.PI * rCol) / NCOL) * 1.15;
    for (let i = 0; i < NCOL; i++) {
      const th = (i * 2 * Math.PI) / NCOL;
      const c = Math.cos(th), s = Math.sin(th);
      const T = [-s, 0, c];
      saucer.solids.push({
        t: 'box', half: [Wc / 2, 0.22, 0.1],
        pos: [SCX + rCol * c, 1.68, rCol * s],
        quat: qFromBasis(T, [0, 1, 0], [-c, 0, -s]),
        style: { kind: 'rail', color: '#ffd166' },
        phys: { mat: 'rail' },
      });
    }
  }

  // ================================================================ 3) 18-tier zigzag bounce chute
  // v3: two 9-tier halves separated by a mid-course vortex basin (checkpoint) that catches the
  // balls from tier 8, swirls them around and drops them through its throat onto tier 9.
  const CX = -2.0;
  const WALL_Z = 1.35;
  const CHALF = 3.4;
  const RAMP_TOP = 1.0, PITCH = 1.45, DROP = 0.65, SPAN = 5.6;
  const N_RAMPS = 20;
  const MID_K = 9;            // last ramp of the upper half (0..9)
  const GAP_MID = 3.2;        // vertical break holding the mid vortex basin
  const yTopOf = (k) => RAMP_TOP - k * PITCH - (k > MID_K ? GAP_MID : 0);
  const lastYLo = yTopOf(N_RAMPS - 1) - DROP;
  const midRimY = yTopOf(MID_K) - DROP - 0.4;          // mid basin rim
  const midThroatY = midRimY - 2.55;                   // mid basin throat
  const finRimY = lastYLo - 0.4;                       // final bowl rim
  const finThroatY = finRimY - 2.6;                    // final bowl throat
  const chuteTop = 1.6, chuteBot = finThroatY - 0.45;
  const chMidY = (chuteTop + chuteBot) / 2;
  const chHalfY = (chuteTop - chuteBot) / 2;
  const solids = upper.solids;
  // (saucer is pushed into the same list by reference)
  const chuteSolids = [];
  chuteSolids.push({ t: 'box', half: [0.15, chHalfY, WALL_Z + 0.15], pos: [CX - CHALF - 0.15, chMidY, 0], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
  chuteSolids.push({ t: 'box', half: [0.15, chHalfY, WALL_Z + 0.15], pos: [CX + CHALF + 0.15, chMidY, 0], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
  chuteSolids.push({ t: 'box', half: [CHALF + 0.3, chHalfY, 0.15], pos: [CX, chMidY, -WALL_Z - 0.15], style: { kind: 'rail', axis: 'z' }, phys: { mat: 'rail' } });
  chuteSolids.push({ t: 'box', half: [CHALF + 0.3, chHalfY, 0.15], pos: [CX, chMidY, WALL_Z + 0.15], style: { kind: 'glassWall', axis: 'z' }, phys: { mat: 'rail' } });

  const chuteMirror = lrng() < 0.5 ? 1 : -1;   // mirror the whole switchback
  const rampInfo = [];
  const rampPoint = (R, d, lateral = 0) => {
    // d = distance from the ramp's high end along the slope, lateral = world-z offset
    return {
      x: R.cx + R.lx[0] * (d - R.len / 2),
      y: R.cy + R.lx[1] * (d - R.len / 2),
      off: d - R.len / 2,
    };
  };
  for (let k = 0; k < N_RAMPS; k++) {
    const dir = (k % 2 === 0 ? 1 : -1) * chuteMirror;
    const hy = yTopOf(k);
    const ly = hy - DROP;
    const cy = (hy + ly) / 2;
    const len = Math.hypot(SPAN, DROP);
    const ang = Math.atan2(DROP, SPAN);
    const theta = dir > 0 ? -ang : ang;
    const quat = qAxisAngle(0, 0, 1, theta);
    const lx = [dir > 0 ? Math.cos(ang) : -Math.cos(ang), -Math.sin(ang), 0];
    const nv = [-Math.sin(theta), Math.cos(theta), 0];
    // high end reaches the side wall, low end stops short so the ball drops through
    const cx = CX - dir * (CHALF - 0.04 - SPAN / 2);
    const R = { k, dir, hy, ly, cy, cx, len, ang, theta, quat, lx, nv };
    rampInfo.push(R);
    chuteSolids.push({
      t: 'box',
      half: [len / 2, 0.12, WALL_Z - 0.02],
      pos: [cx, cy, 0],
      quat,
      style: { kind: 'ramp', dir, color: k % 2 ? '#45c9ff' : '#3ee6a8' },
      phys: { mat: 'surface' },
    });
    // deflector peg at the middle of the ramp (jittered sideways)
    const pegZ = jit(lrng, 0.3);
    chuteSolids.push({
      t: 'cyl', r: 0.19, h: 0.8,
      pos: [cx, cy + 0.34, pegZ],
      style: { kind: 'peg', r: 0.19, h: 0.8, color: '#ffd166' },
      phys: { mat: 'soft', kick: 2.2, tag: 'peg', kickAxis: [0, 0, 1] },
    });
    // rotating reversal gate on alternating tiers (random direction & speed)
    if (k % 2 === 1) {
      const d = 0.92 + jit(lrng, 0.08);
      const px = cx - lx[0] * d + nv[0] * 0.42;
      const py = cy - lx[1] * d + nv[1] * 0.42;
      chuteSolids.push({
        t: 'box', half: [0.62, 0.24, 0.12],
        pos: [px, py, 0], quat,
        motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: sign(lrng) * (1.7 + lrng() * 0.6) },
        style: { kind: 'spinner', color: '#ff7ad9', length: 1.24 },
        phys: { mat: 'spinner', kick: 0.85, tag: 'spinner' },
      });
    }
    // side bounce bumpers hugging the walls at the ramp's low end
    for (const s of [-1, 1]) {
      const d = len - 0.55;
      const bx = cx + lx[0] * (d - len / 2);
      const by = cy + lx[1] * (d - len / 2) + 0.3;
      chuteSolids.push({
        t: 'sphere', r: 0.26, pos: [bx, by, s * (WALL_Z - 0.2)],
        style: { kind: 'bumper', r: 0.26, color: k % 2 ? '#5ee7ff' : '#ff5fd2' },
        phys: { mat: 'bumper', kick: 2.0, tag: 'bumper' },
      });
    }
  }

  // ---- v3 chute gimmicks: wormhole exits, tri-blade windmills, oscillating sweepers, bumper discs
  // (spread over BOTH halves of the 18-tier chute)
  const gimmickHost = { solids: chuteSolids, gravityFields: [], wormholes: [] };
  const kExit = pick(lrng, [1, 2]);
  const kExit2 = pick(lrng, [11, 12, 13]);
  const kBlade = pick(lrng, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18].filter((k) => k !== kExit && k !== kExit2));
  const kBlade2 = pick(lrng, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18].filter((k) => k !== kExit && k !== kExit2 && k !== kBlade));
  const kSweep = pick(lrng, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19].filter((k) => k !== kExit && k !== kExit2 && k !== kBlade && k !== kBlade2));
  const kSweep2 = pick(lrng, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19].filter((k) => k !== kExit && k !== kExit2 && k !== kBlade && k !== kBlade2 && k !== kSweep));
  const discRamps = [];
  for (const k of [0, 2, 4, 6, 8, 11, 12, 14, 16, 18, 19]) if (k !== kExit && k !== kExit2 && k !== kBlade && k !== kBlade2 && k !== kSweep && k !== kSweep2) discRamps.push(k);
  const discPick = [pick(lrng, discRamps.filter((k) => k <= MID_K)), pick(lrng, discRamps.filter((k) => k > MID_K))];

  // (a) tri-blade windmill spinners (one per half)
  for (const kb of [kBlade, kBlade2]) {
    const R = rampInfo[kb];
    const d = 1.95 + jit(lrng, 0.12);
    const p = rampPoint(R, d);
    chuteSolids.push(bladeSpinnerSolid({
      pos: [p.x + R.nv[0] * 0.42, p.y + R.nv[1] * 0.42, 0],
      arms: 3, halfLen: 0.62, thick: 0.14, depth: 0.11,
      speed: sign(lrng) * (1.7 + lrng() * 0.7), axis: [0, 0, 1],
      color: pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']),
    }));
  }
  // (b) oscillating sweeper blocks sliding across the ramp lane (one per half)
  for (const ks of [kSweep, kSweep2]) {
    const R = rampInfo[ks];
    const d = 4.15 + jit(lrng, 0.15);
    const p = rampPoint(R, d);
    chuteSolids.push(sweeperSolid({
      pos: [p.x + R.nv[0] * 0.48, p.y + R.nv[1] * 0.48, 0], quat: R.quat,
      half: [0.26, 0.28, 0.42], axis: [0, 0, 1], amp: 0.7 + lrng() * 0.08,
      freq: 1.05 + lrng() * 0.45, phase: lrng() * Math.PI * 2,
      color: pick(lrng, ['#ff9de2', '#ffd166', '#8affc1']),
    }));
  }
  // (c) glowing bumper discs on two ramps (one per half)
  for (const k of discPick) {
    const R = rampInfo[k];
    const d = 3.65 + jit(lrng, 0.25);
    const p = rampPoint(R, d);
    const z = sign(lrng) * (0.38 + lrng() * 0.18);
    chuteSolids.push(bumperDiscSolid({
      pos: [p.x + R.nv[0] * 0.21, p.y + R.nv[1] * 0.21, z], quat: R.quat,
      r: 0.34, h: 0.42, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']),
    }));
  }

  // ================================================================ 4) mid vortex basin (checkpoint) + final vortex bowl
  const midBowl = makeWell({
    cx: CX, cz: 0, rimR: 3.8, rimY: midRimY, throatR: 1.1, throatY: midThroatY, exp: 0.5,
    nseg: 28, edges: [0.0, 0.13, 0.36, 0.66, 1.0], gravity: GRAV,
  });
  chuteSolids.push({ t: 'torus', collide: false, pos: [CX, midBowl.rimY + 0.03, 0], style: { kind: 'rimRing', radius: midBowl.rimR + 0.02, tube: 0.06, color: '#5ee7ff' } });
  chuteSolids.push({ t: 'torus', collide: false, pos: [CX, midBowl.throatY + 0.03, 0], style: { kind: 'throatRing', radius: midBowl.throatR + 0.04, tube: 0.08, color: '#ffd166' } });
  chuteSolids.push({ t: 'disc', collide: false, pos: [CX, midBowl.throatY - 0.05, 0], style: { kind: 'throatGlow', radius: midBowl.throatR * 0.97 } });
  addWellArms(midBowl, [
    { r0: 1.15, r1: 2.55, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#5ee7ff', kick: 0.32, phase: 0 },
    { r0: 1.15, r1: 2.55, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#ffd166', kick: 0.32, phase: Math.PI },
  ]);
  addWellBumpers(midBowl, [[2.75, 35], [2.72, 155], [2.78, 275]], 0.34, lrng);

  const bowl = makeWell({
    cx: CX, cz: 0, rimR: 3.85, rimY: finRimY, throatR: 0.9, throatY: finThroatY, exp: 0.5,
    nseg: 28, edges: [0.0, 0.13, 0.36, 0.66, 1.0], gravity: GRAV,
  });
  // decorative inner ring + arms
  chuteSolids.push({ t: 'torus', collide: false, pos: [CX, bowl.rimY + 0.05, 0], style: { kind: 'rimRing', radius: 2.6, tube: 0.05, color: '#ff7ad9' } });
  addWellArms(bowl, [
    { r0: 1.0, r1: 2.4, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#c4b5fd', kick: 0.32, phase: 0 },
    { r0: 1.0, r1: 2.4, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#ff9de2', kick: 0.32, phase: Math.PI },
  ]);
  chuteSolids.push({ t: 'portal', collide: false, pos: [CX, bowl.throatY - 0.35, 0], style: { kind: 'portal', radius: 0.8, color: '#5ee7ff' } });

  // ================================================================ 5) gravity fields (attract / repel)
  const polarityA = lrng() < 0.5 ? 'attract' : 'repel';
  const polarityB = polarityA === 'attract' ? 'repel' : 'attract';
  const qHoriz = qAxisAngle(1, 0, 0, -Math.PI / 2);
  {
    const thA = lrng() * Math.PI * 2;
    const rA = 2.35 + lrng() * 0.6;
    const pA = upper.pointAt(rA, thA, 0.95);
    addGravityField(gimmickHost, {
      pos: pA.pos, quat: qHoriz, planeNormal: [0, 1, 0], radius: 2.05,
      polarity: polarityA, accel: 4.0, thickness: 1.75, phase: lrng() * 6.28,
    });
    // second field sits on the mid vortex basin slope (so both halves carry a field)
    const thB = lrng() * Math.PI * 2;
    const rB = 2.0 + lrng() * 0.45;
    const pB = midBowl.pointAt(rB, thB, 0.95);
    addGravityField(gimmickHost, {
      pos: pB.pos, quat: qHoriz, planeNormal: [0, 1, 0], radius: 1.7,
      polarity: polarityB, accel: 3.8, thickness: 1.55, phase: lrng() * 6.28,
    });
  }

  // ================================================================ 6) wormhole pairs (saucer → tier kExit, mid basin → tier kExit2)
  {
    const cardinals = [0, 90, 180, 270];
    const thW = (pick(lrng, cardinals) + jit(lrng, 12)) * Math.PI / 180;
    const entry = saucer.pointAt(2.1, thW, 0.52);
    const entryQuat = quatFacing(entry.normal, entry.tangent);
    const R = rampInfo[kExit];
    const d = 1.25;
    const p = rampPoint(R, d);
    const exitPos = [p.x + R.nv[0] * 0.62, p.y + R.nv[1] * 0.62, 0];
    const exitQuat = quatFacing(R.nv, R.lx);
    addWormhole(gimmickHost, 0, {
      entryPos: entry.pos, entryQuat, entryR: 0.52, entryColor: '#ff5fd2',
      exitPos, exitQuat, exitR: 0.46, exitColor: '#5ee7ff',
      exitVel: [R.lx[0] * 2.6, R.lx[1] * 2.6, 0], cooldown: 1.4,
    });
    const thW2 = lrng() * Math.PI * 2;
    const entry2 = midBowl.pointAt(2.35, thW2, 0.55);
    const entry2Quat = quatFacing(entry2.normal, entry2.tangent);
    const R2 = rampInfo[kExit2];
    const p2 = rampPoint(R2, 1.25);
    const exit2Pos = [p2.x + R2.nv[0] * 0.62, p2.y + R2.nv[1] * 0.62, 0];
    addWormhole(gimmickHost, 1, {
      entryPos: entry2.pos, entryQuat: entry2Quat, entryR: 0.5, entryColor: '#ffd166',
      exitPos: exit2Pos, exitQuat: quatFacing(R2.nv, R2.lx), exitR: 0.46, exitColor: '#a78bfa',
      exitVel: [R2.lx[0] * 2.6, R2.lx[1] * 2.6, 0], cooldown: 1.4,
    });
  }

  // merge all solids
  for (const s of saucer.solids) solids.push(s);
  for (const s of midBowl.solids) solids.push(s);
  for (const s of chuteSolids) solids.push(s);
  for (const s of bowl.solids) solids.push(s);

  // ================================================================ spawn layout on the upper well wall
  const LAYERS = [4.2, 3.55, 2.9, 2.25];
  const LAYER_CAP = LAYERS.map((r) => Math.floor((2 * Math.PI * r) / 0.68));

  function surfacePoint(r, th) {
    const c = Math.cos(th), s = Math.sin(th);
    const Nv = upper.normalAt(r, c, s);
    return [r * c + Nv[0] * 0.32, upper.yOf(r) + Nv[1] * 0.32, r * s + Nv[2] * 0.32];
  }
  function layout(n) {
    const counts = [];
    let remaining = n;
    for (let l = 0; l < LAYERS.length && remaining > 0; l++) {
      const c = Math.min(LAYER_CAP[l], remaining);
      counts.push(c);
      remaining -= c;
    }
    const out = [];
    const placed = [];
    for (let l = 0; l < counts.length; l++) {
      const k = counts[l];
      const r = LAYERS[l];
      const step = (2 * Math.PI) / k;
      const off = (l * 0.5 + 0.5) * step;
      for (let j = 0; j < k; j++) {
        const base = off + j * step;
        let chosen = base;
        for (let t = 0; t < 40; t++) {
          const cand = base + (t === 0 ? 0 : (t % 2 ? 1 : -1) * Math.ceil(t / 2) * 0.045 * step);
          const p = surfacePoint(r, cand);
          let bad = false;
          for (const bc of upperBumpers) {
            const dx = p[0] - bc[0], dy = p[1] - bc[1], dz = p[2] - bc[2];
            if (dx * dx + dy * dy + dz * dz < 0.78 * 0.78) { bad = true; break; }
          }
          if (!bad) {
            for (const q of placed) {
              const dx = p[0] - q[0], dy = p[1] - q[1], dz = p[2] - q[2];
              if (dx * dx + dy * dy + dz * dz < 0.635 * 0.635) { bad = true; break; }
            }
          }
          if (!bad) { chosen = cand; break; }
        }
        const p = surfacePoint(r, chosen);
        placed.push(p);
        out.push({ pos: p, th: chosen, r });
      }
    }
    return out;
  }

  const finY = bowl.throatY - 0.35;
  const topRef = 8.9;
  const inMidBowl = (p) => {
    const r = Math.hypot(p.x - CX, p.z);
    return p.y <= midBowl.rimY + 0.05 && p.y > midBowl.throatY - 0.3 && r < midBowl.rimR + 0.3;
  };
  const inChute = (p) => p.y < chuteTop && p.y > bowl.rimY + 0.1 && !inMidBowl(p) && Math.abs(p.x - CX) < CHALF + 0.25 && Math.abs(p.z) < WALL_Z + 0.2;
  const inSaucer = (p) => {
    const r = Math.hypot(p.x - SCX, p.z);
    return p.y <= upper.throatY - 0.25 && p.y > saucer.throatY - 0.3 && r < saucer.rimR + 0.3;
  };
  const inBowl = (p) => {
    const r = Math.hypot(p.x - CX, p.z);
    return p.y <= bowl.rimY + 0.05 && p.y > bowl.throatY - 0.4 && r < bowl.rimR + 0.3;
  };
  const rampAtY = (y) => {
    const gap = y < midBowl.throatY ? GAP_MID : 0;
    return clamp(Math.round((RAMP_TOP - y - gap) / PITCH), 0, N_RAMPS - 1);
  };
  const centerY = (9.9 + (bowl.throatY - 1.6)) / 2;
  const fitH = 9.9 - (bowl.throatY - 1.6);

  const course = {
    id: 'funnel',
    name: '은하 깔때기',
    nameEn: 'Galaxy Funnel',
    emoji: '🌀',
    gravity: GRAV,
    maxTime: 220,
    maxSpeed: 15,
    bounds: { min: [-5.6, bowl.throatY - 1.6, -5.2], max: [5.4, 9.9, 5.2] },
    center: [0, centerY, 0],
    view: { fitW: 10.6, fitH: fitH + 0.4, center: [0, centerY, 0], tilt: 0.5 },
    camera: {
      follow: { offset: [0, 0.6, 8.6], look: [0, -1.1, 0] },
      orbit: { target: [0, centerY, 0], azimuth: 0.45, elevation: 0.28 },
      top: { pos: [0, centerY, 24], target: [0, centerY, 0] },
    },
    solids,
    bumpers: upper,
    gravityFields: gimmickHost.gravityFields,
    wormholes: gimmickHost.wormholes,
    spawn(i, n, weight, rng, idle) {
      if (!course._layout || course._layoutN !== n) {
        course._layout = layout(n);
        course._layoutN = n;
      }
      const slot = slotOrder(course, i, n, rng, idle);
      const L = course._layout[slot % course._layout.length];
      const th = L.th;
      const c = Math.cos(th), s = Math.sin(th);
      let pos = L.pos.slice();
      if (!idle) {
        const jitter = (rng() - 0.5) * 0.04;
        pos = surfacePoint(L.r, th + jitter);
      }
      let vel = [0, 0, 0];
      if (!idle) {
        const wf = clamp(1 + 0.09 * (weight - 1), 0.8, 1.5);
        const v0 = (2.0 + rng() * 0.7 + (L.r - 2.5) * 0.1) * wf;
        vel = [-s * v0, 0, c * v0];
      }
      return { pos, vel };
    },
    forces(ball, h, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      // the wells keep a lid on wild launches: cap upward speed so marbles stay inside the rim
      if (p.y > bowl.rimY + 0.05 && v.y > 3.8) v.y = 3.8;
      // upper funnel swirl (top stage)
      if (p.y > upper.throatY - 0.3) {
        if (wellSwirl(upper, ball, h, race, { accel: 9, drag: 0.14, agit: 2.0 })) return;
      }
      // second saucer swirl
      if (inSaucer(p)) {
        if (wellSwirl(saucer, ball, h, race, { accel: 8.5, drag: 0.45, agit: 1.6 })) return;
      }
      // mid vortex basin swirl (checkpoint)
      if (inMidBowl(p)) {
        if (wellSwirl(midBowl, ball, h, race, { accel: 8, drag: 0.5, agit: 1.5 })) return;
      }
      // vortex bowl swirl
      if (inBowl(p)) {
        if (wellSwirl(bowl, ball, h, race, { accel: 8, drag: 0.55, agit: 1.4 })) return;
      }
      // chute: small downhill assist so marbles never dither on the lip
      if (inChute(p)) {
        const k = rampAtY(p.y);
        const R = rampInfo[k];
        const dy = Math.abs(p.y - R.cy);
        if (dy < 1.2) {
          const vd = v.x * R.lx[0] + v.y * R.lx[1];
          if (vd < 1.2) { v.x += R.lx[0] * 1.2 * h; v.y += R.lx[1] * 1.2 * h; }
        }
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      if (p.y > upper.throatY - 0.1) {
        const r = Math.hypot(p.x, p.z) || 1;
        const tx = -p.z / r, tz = p.x / r;
        v.x += tx * 1.0 - (p.x / r) * (2.6 + attempt * 0.8);
        v.z += tz * 1.0 - (p.z / r) * (2.6 + attempt * 0.8);
        v.y -= 1.4;
        if (attempt >= 3) { p.x *= 0.8; p.z *= 0.8; v.y -= 1.5; }
        return;
      }
      if (inSaucer(p)) {
        const dx = p.x - SCX, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        const tx = -dz / r, tz = dx / r;
        v.x += tx * 1.0 - (dx / r) * (2.4 + attempt * 0.7);
        v.z += tz * 1.0 - (dz / r) * (2.4 + attempt * 0.7);
        v.y -= 1.3;
        if (attempt >= 3) { p.x = SCX + dx * 0.75; p.z = dz * 0.75; v.y -= 1.4; }
        return;
      }
      if (inMidBowl(p)) {
        const dx = p.x - CX, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        const tx = -dz / r, tz = dx / r;
        v.x += tx * 1.1 - (dx / r) * (2.4 + attempt * 0.7);
        v.z += tz * 1.1 - (dz / r) * (2.4 + attempt * 0.7);
        v.y -= 1.3;
        if (attempt >= 3) { p.x = CX + dx * 0.6; p.z = dz * 0.6; v.y -= 1.4; }
        return;
      }
      if (inBowl(p)) {
        const dx = p.x - CX, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        const tx = -dz / r, tz = dx / r;
        v.x += tx * 1.1 - (dx / r) * (2.4 + attempt * 0.7);
        v.z += tz * 1.1 - (dz / r) * (2.4 + attempt * 0.7);
        v.y -= 1.3;
        if (attempt >= 3) { p.x = CX + dx * 0.75; p.z = dz * 0.75; v.y -= 1.4; }
        return;
      }
      // chute: shove toward the ramp's downhill side
      const k = rampAtY(p.y);
      const R = rampInfo[k];
      const push = 2.4 + attempt * 0.8;
      const side = p.z > 0.05 ? -1 : p.z < -0.05 ? 1 : (rng() < 0.5 ? -1 : 1);
      v.x += R.lx[0] * push;
      v.y += R.lx[1] * push - 0.6;
      v.z += side * (1.8 + attempt * 0.5);
      if (attempt >= 3) {
        p.x = CX + R.lx[0] * 0.4; p.y = R.cy + 0.35; p.z = side * 0.6;
        v.set(R.lx[0] * 1.8, R.lx[1] * 1.8, 0);
      }
    },
    rescue(ball) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      ball.body.angularVelocity.set(0, 0, 0);
      if (p.y < bowl.throatY - 0.25) {
        p.set(CX + (Math.random() - 0.5) * 0.3, bowl.throatY - 0.5, (Math.random() - 0.5) * 0.3);
        v.set(0, -2, 0);
      } else if (inBowl(p) || p.y <= bowl.rimY + 0.1) {
        const th = Math.atan2(p.z, p.x - CX);
        const rr = 2.2;
        p.set(CX + Math.cos(th) * rr, bowl.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
      } else if (inMidBowl(p) || (p.y <= midBowl.rimY + 0.1 && p.y > midBowl.throatY - 0.25)) {
        const th = Math.atan2(p.z, p.x - CX);
        const rr = 2.0;
        p.set(CX + Math.cos(th) * rr, midBowl.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
      } else if (inSaucer(p) || (p.y < upper.throatY && p.y > saucer.rimY)) {
        const dx = p.x - SCX, dz = p.z;
        const th = Math.atan2(dz, dx);
        const rr = 1.9;
        p.set(SCX + Math.cos(th) * rr, saucer.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 2.8, 0, Math.cos(th) * 2.8);
      } else if (inChute(p)) {
        const k = rampAtY(p.y);
        const R = rampInfo[k];
        p.set(R.cx, R.cy + 0.4, 0);
        v.set(R.lx[0] * 1.6, R.lx[1] * 1.6, 0);
      } else {
        p.set(3.0, upper.yOf(3.0) + 0.3, 0);
        v.set(0, 0, 2.6);
      }
    },
    finish(p) {
      return p.y < bowl.throatY - 0.35 && Math.hypot(p.x - CX, p.z) < 2.0;
    },
    progress(p) {
      const yMid = midBowl.throatY;
      if (p.y >= yMid) return clamp(0.5 * (topRef - p.y) / (topRef - yMid), 0, 0.5);
      return clamp(0.5 + 0.5 * (yMid - p.y) / (yMid - finY), 0.5, 1);
    },
  };
  return course;
}
