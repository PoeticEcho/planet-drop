// Shared funnel / vortex-bowl helpers (v1–v4): physics surface built from ring segments
// (`makeWell`), rim walls + glow rings, bumpers, orbiting comet arms, and the swirl force.
import { qFromBasis, qAxisAngle, qMul, clamp, smoothstep } from '../core/qmath.js';

// A circular gravity well: surface y = throatY + (rimY-throatY) * ((r-throatR)/(rimR-throatR))^exp
export function makeWell({ cx = 0, cz = 0, rimR, rimY, throatR, throatY, exp = 0.5, nseg = 28, edges = [0, 0.085, 0.23, 0.46, 0.72, 1.0], gravity = 15 }) {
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

export function addWellRim(well, { ringRadius, ringY, wallH = 0.68, nseg = 28, wallColor = '#3fc9ff', ringColor = '#5ee7ff', rimGlow = '#ffd166', throatGlow = '#ff5fd2' }) {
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

export function addWellBumpers(well, list, BR, rng) {
  const centers = [];
  const solids = well.solids;
  list.forEach(([r0, deg0], idx) => {
    const r = r0 + (rng ? (rng() * 2 - 1) * 0.06 : 0);
    const deg = deg0 + (rng ? (rng() * 2 - 1) * 7 : 0);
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

export function addWellArms(well, arms) {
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

// Swirl force: keeps the marble orbiting the well at its local circular speed (soft, no trap).
export function wellSwirl(well, ball, h, race, opt = {}) {
  const p = ball.body.position;
  const v = ball.body.velocity;
  const dx = p.x - well.cx, dz = p.z - well.cz;
  const r = Math.hypot(dx, dz);
  if (r < 0.05 || r > well.rimR + 0.45) return false;
  if (p.y < well.throatY - 0.45 || p.y > well.rimY + 1.5) return false;
  const accel = opt.accel ?? 9, drag = opt.drag ?? 0.55, agit = opt.agit ?? 1.6;
  // v5: per-ball, per-bowl dwell guard — a marble that has orbited long past the planned spiral
  // slowly loses the swirl lift and sinks out, so no single ball can circle forever.
  const dwellKey = well.cx + ':' + well.cz;
  ball._wd = ball._wd || {};
  const wd = (ball._wd[dwellKey] = (ball._wd[dwellKey] || 0) + h);
  if (p.y < well.throatY - 0.1) ball._wd[dwellKey] = 0;        // dropped through → next visit starts fresh
  const d0 = opt.dwellStart ?? 25, d1 = opt.dwellEnd ?? 38;
  const hold = 1 - smoothstep(d0, d1, wd);                     // 1 → 0 as dwell passes the window
  const orbit = (opt.orbit ?? 0.86) * hold + 0.5 * (1 - hold);
  const centerFade = smoothstep(well.throatR, well.throatR + 0.85, r);
  const rimFade = 1 - smoothstep(Math.max(well.throatR + 0.5, well.rimR - 0.55), well.rimR, r) * 0.6;
  const tx = -dz / r, tz = dx / r;
  const vt = v.x * tx + v.z * tz;
  const k = well.slopeOf(r);
  const inv = 1 / Math.sqrt(1 + k * k);
  const vOrb = Math.sqrt(well.g * r * k * inv * inv);
  const a = accel * centerFade * rimFade * h * (0.35 + 0.65 * hold);
  if (vt < orbit * vOrb) {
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

// A conical vortex basin for the vertical-plane slalom: surface + glow rings + orbiting arms.
export function addVortex(solids, lrng, {
  cx = 0, cz = 0, rimR, rimY, throatR, throatY, exp = 0.5, nseg = 24,
  edges = [0.0, 0.12, 0.34, 0.64, 1.0],
  armR0 = 1.05, armR1 = 2.35, armH = 0.42, armSpin = 0.8, armKick = 0.32,
  armColors = ['#c4b5fd', '#ff9de2'], innerRingR = 0, innerRingColor = '#a78bfa',
  rimColor = '#ff7ad9', throatColor = '#ff7ad9', glowColor = '#ff7ad9',
  rimWallH = 0,
}) {
  const DR = rimR - throatR, DY = rimY - throatY;
  const yOf = (r) => throatY + DY * Math.pow(clamp((r - throatR) / DR, 0, 1), exp);
  const slope = (r) => {
    const u = clamp((r - throatR) / DR, 0.03, 1);
    return (DY * exp * Math.pow(u, exp - 1)) / DR;
  };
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
      const Uu = [ur * c, uy, ur * s];
      const Nv = [nr * c, ny, nr * s];
      const T = [-s, 0, c];
      const midY = (y0 + y1) / 2;
      solids.push({
        t: 'box',
        half: [chord / 2 + 0.04, 0.15, Wf / 2],
        pos: [cx + rm * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, cz + rm * s + Nv[2] * -0.15],
        quat: qFromBasis(Uu, Nv, T),
        style: { kind: 'hidden' },
        phys: { mat: 'surface' },
      });
    }
  }
  solids.push({
    t: 'shell', collide: false, pos: [cx, 0, cz],
    style: { kind: 'funnelShell', rimR, throatR, rimY, throatY, exp },
  });
  if (innerRingR) solids.push({ t: 'torus', collide: false, pos: [cx, rimY + 0.04, cz], style: { kind: 'rimRing', radius: innerRingR, tube: 0.055, color: innerRingColor } });
  solids.push({ t: 'torus', collide: false, pos: [cx, rimY + 0.02, cz], style: { kind: 'rimRing', radius: rimR + 0.03, tube: 0.07, color: rimColor } });
  solids.push({ t: 'torus', collide: false, pos: [cx, throatY + 0.03, cz], style: { kind: 'throatRing', radius: throatR + 0.04, tube: 0.07, color: throatColor } });
  solids.push({ t: 'disc', collide: false, pos: [cx, throatY - 0.05, cz], style: { kind: 'throatGlow', radius: throatR * 0.96 } });
  if (rimWallH > 0) {
    const RW = rimR + 0.14;
    const Ww = ((2 * Math.PI * RW) / nseg) * 1.1;
    for (let i = 0; i < nseg; i++) {
      const th = (i * 2 * Math.PI) / nseg;
      const c = Math.cos(th), s = Math.sin(th);
      solids.push({
        t: 'box', half: [Ww / 2, rimWallH, 0.14], pos: [cx + RW * c, rimY + rimWallH - 0.12, cz + RW * s],
        quat: qFromBasis([-s, 0, c], [0, 1, 0], [-c, 0, -s]),
        style: { kind: 'rimWall', color: '#3fc9ff', cx, cz, radius: RW + 0.14 },
        phys: { mat: 'rail' },
      });
    }
  }
  // orbiting vortex arms (reversal spinners following the well profile)
  for (let ai = 0; ai < armColors.length; ai++) {
    const r0 = armR0, r1 = armR1, h = armH;
    const y0 = yOf(r0), y1 = yOf(r1);
    const len = Math.hypot(r1 - r0, y1 - y0);
    const ur = (r1 - r0) / len, uy = (y1 - y0) / len;
    const nr = -uy, ny = ur;
    const rm = (r0 + r1) / 2, ym = (y0 + y1) / 2;
    const ph = (ai * 2 * Math.PI) / armColors.length;
    const cph = Math.cos(ph), sph = Math.sin(ph);
    const lp = [rm + nr * h, ym + ny * h, 0];
    const baseQ = qFromBasis([ur, uy, 0], [nr, ny, 0], [0, 0, 1]);
    solids.push({
      t: 'box', half: [len / 2, 0.13, 0.17],
      pos: [cx, 0, cz],
      shapePos: [lp[0] * cph + lp[2] * sph, lp[1], -lp[0] * sph + lp[2] * cph],
      shapeQuat: ph ? qMul(qAxisAngle(0, 1, 0, ph), baseQ) : baseQ,
      motion: { type: 'spin', axis: [0, 1, 0], speed: armSpin },
      style: { kind: 'spinner', color: armColors[ai % armColors.length], length: len },
      phys: { mat: 'spinner', kick: armKick, tag: 'spinner' },
    });
  }
  return { cx, cz, rimR, rimY, throatR, throatY, exp, DR, DY, yOf, slope };
}

export function vortexSwirl(V, p, v, h, race, grav, accel = 8, drag = 0.5, agit = 1.4) {
  const dx = p.x - V.cx, dz = p.z - V.cz;
  const r = Math.hypot(dx, dz);
  if (r < 0.05 || r > V.rimR + 0.35) return false;
  const centerFade = smoothstep(V.throatR + 0.05, V.throatR + 0.75, r);
  const rimFade = 1 - smoothstep(V.rimR - 0.55, V.rimR, r) * 0.6;
  const tx = -dz / r, tz = dx / r;
  const vt = v.x * tx + v.z * tz;
  const k = V.slope(r);
  const inv = 1 / Math.sqrt(1 + k * k);
  const vOrb = Math.sqrt(grav * r * k * inv * inv);
  if (vt < 0.86 * vOrb) {
    const a = accel * centerFade * rimFade * h;
    v.x += tx * a; v.z += tz * a;
  }
  const d = 1 - drag * centerFade * h;
  v.x -= tx * vt * (1 - d);
  v.z -= tz * vt * (1 - d);
  const rng = race.rng || Math.random;
  v.x += (rng() - 0.5) * agit * h; v.z += (rng() - 0.5) * agit * h;
  return true;
}
