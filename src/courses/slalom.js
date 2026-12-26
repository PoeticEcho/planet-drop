// Course 3 — 궤도 슬라롬 (Orbit Slalom)
// A long descending zigzag of banked rails with rotating reversal gates, split-path islands,
// deflector pegs and boost strips, dropping into a mid-course **vortex checkpoint** (a second
// swirling funnel that feeds the lower half) and ending in the final warp vortex + portal.
// v2: layoutSeed re-modulates the zigzag mirror, stage obstacles (gate / island jitter, spin
// direction & speed), boost strip positions, plus tri-blade windmills, oscillating sweeper
// blocks, bumper discs, ramp-plane gravity fields (attract / repel) and wormhole pairs.
// v3: the course is doubled — 28 stages in two 14-stage halves joined by the mid vortex basin
// (wide swirling checkpoint) — so a full run takes ~2× the v2 time (~110–135 s sim ≈ 55–68 s at 2×).
// Gimmicks are spread over both halves; each wormhole only hops 2–3 stages ahead.
// v4: 셔터 에어록 (1 timed gate), 시소 저울 다리 (2 ramps replaced by hinged planks), 갈림길 듀얼 램프
// (1 tent splitter → cyan / magenta lanes), 점프 패드 (2 kick pads), section theme colours, stage labels.
import { qFromBasis, qAxisAngle, qMul, clamp, smoothstep } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';
import {
  layoutRng, jit, sign, pick, quatFacing, addGravityField, addWormhole,
  bladeSpinnerSolid, sweeperSolid, bumperDiscSolid,
} from './gimmicks.js';
import {
  ensureHost, seesawStage, shutterGateStage, jumpPad, stageLabel, STAGE_THEME,
} from './stages.js';

// A swirling funnel basin (surface + rails + orbiting arms) centred at `cx`.
function addVortex(solids, lrng, {
  cx = 0, rimR, rimY, throatR, throatY, exp = 0.5, nseg = 24,
  edges = [0.0, 0.12, 0.34, 0.64, 1.0],
  armR0 = 1.05, armR1 = 2.35, armH = 0.42, armSpin = 0.8, armKick = 0.32,
  armColors = ['#c4b5fd', '#ff9de2'], innerRingR = 0, innerRingColor = '#a78bfa',
  rimColor = '#ff7ad9', throatColor = '#ff7ad9', glowColor = '#ff7ad9',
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
        pos: [cx + rm * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, rm * s + Nv[2] * -0.15],
        quat: qFromBasis(Uu, Nv, T),
        style: { kind: 'hidden' },
        phys: { mat: 'surface' },
      });
    }
  }
  solids.push({
    t: 'shell', collide: false, pos: [cx, 0, 0],
    style: { kind: 'funnelShell', rimR, throatR, rimY, throatY, exp },
  });
  if (innerRingR) solids.push({ t: 'torus', collide: false, pos: [cx, rimY + 0.04, 0], style: { kind: 'rimRing', radius: innerRingR, tube: 0.055, color: innerRingColor } });
  solids.push({ t: 'torus', collide: false, pos: [cx, rimY + 0.02, 0], style: { kind: 'rimRing', radius: rimR + 0.03, tube: 0.07, color: rimColor } });
  solids.push({ t: 'torus', collide: false, pos: [cx, throatY + 0.03, 0], style: { kind: 'throatRing', radius: throatR + 0.04, tube: 0.07, color: throatColor } });
  solids.push({ t: 'disc', collide: false, pos: [cx, throatY - 0.05, 0], style: { kind: 'throatGlow', radius: throatR * 0.96, color: glowColor } });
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
      pos: [cx, 0, 0],
      shapePos: [lp[0] * cph + lp[2] * sph, lp[1], -lp[0] * sph + lp[2] * cph],
      shapeQuat: ph ? qMul(qAxisAngle(0, 1, 0, ph), baseQ) : baseQ,
      motion: { type: 'spin', axis: [0, 1, 0], speed: armSpin },
      style: { kind: 'spinner', color: armColors[ai % armColors.length], length: len },
      phys: { mat: 'spinner', kick: armKick, tag: 'spinner' },
    });
  }
  return { cx, rimR, rimY, throatR, throatY, exp, DR, DY, yOf, slope };
}

function vortexSwirl(V, p, v, h, race, grav, accel = 8, drag = 0.5, agit = 1.4) {
  const dx = p.x - V.cx, dz = p.z;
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

export function buildSlalomCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('slalom', layoutSeed);
  const Z_HALF = 1.55;          // playable half width (z)
  const X_WALL = 3.9;           // inner face of the x walls
  const N_RAMPS = 28;           // v3: 14 upper + 14 lower stages
  const RX = 6.0;               // horizontal run of one ramp
  const D = 0.62;               // vertical drop of one ramp
  const PITCH = 1.3;            // vertical distance between successive ramp tops
  const Y_TOP = 6.4;
  const GRAV = 10.5;
  const ALPHA = Math.atan2(D, RX);
  const cosA = Math.cos(ALPHA), sinA = Math.sin(ALPHA);
  const LR = Math.hypot(RX, D);
  const SLOPE = D / RX;
  const solids = [];
  const gravityFields = [];
  const wormholes = [];
  const gHost = ensureHost({ solids, gravityFields, wormholes });

  const startDir = lrng() < 0.5 ? 1 : -1;     // mirror the whole zigzag
  const rampInfo = [];
  const extras = Array.from({ length: N_RAMPS }, () => []); // spawn-blocking extras per ramp

  // ---------------------------------------------------------------- v3 mid-vortex checkpoint
  // Upper half = ramps 0..MID_K, then a vertical break GAP_MID hosting the mid vortex basin,
  // then ramps MID_K+1..N_RAMPS-1. The basin centre is offset toward the drop side so the ball
  // landing from ramp MID_K swings around the funnel before falling through the throat onto ramp LAND_K.
  const MID_K = 13;
  const LAND_K = MID_K + 1;
  const GAP_MID = 3.35;
  const yHiOf = (k) => Y_TOP - k * PITCH - (k > MID_K ? GAP_MID : 0);
  const MID_CX = -1.0 * startDir;
  const MID_RIM_R = 3.5, MID_THROAT_R = 1.15;
  const MID_RIM_Y = yHiOf(MID_K) - D - 0.43;
  const MID_THROAT_Y = MID_RIM_Y - 2.5;

  // pre-choose which ramps carry the v2/v3 gimmicks (spread over BOTH halves)
  const gateRamps = [];
  const islandRamps = [];
  for (let k = 0; k < N_RAMPS; k++) {
    if (k === LAND_K) continue;
    if (k % 4 === 0 || k % 4 === 3) gateRamps.push(k); else islandRamps.push(k);
  }
  const bladeCandA = [0, 4, 8, 12, 16, 20, 24].filter((k) => k !== LAND_K);
  const bladeK = pick(lrng, bladeCandA);
  const bladeL = pick(lrng, bladeCandA.filter((k) => k !== bladeK));
  const bladeCandB = [3, 7, 15, 19, 23, 27].filter((k) => k !== LAND_K && k !== bladeK && k !== bladeL);
  const bladeK2 = lrng() < 0.55 ? pick(lrng, bladeCandB) : -1;
  const sweepCand = gateRamps.filter((k) => k !== bladeK && k !== bladeK2 && k !== bladeL);
  const sweepK1 = pick(lrng, sweepCand);
  const sweepK2 = pick(lrng, sweepCand.filter((k) => k !== sweepK1));
  const sweepK3 = pick(lrng, sweepCand.filter((k) => k !== sweepK1 && k !== sweepK2));
  const sweepSet = new Set([sweepK1, sweepK2, sweepK3]);
  const e1 = pick(lrng, [2, 3, 6, 7]);
  const e2 = pick(lrng, [17, 18, 21, 22]);
  const x1 = e1 + 2 + (lrng() < 0.5 ? 0 : 1);
  const x2 = e2 + 2 + (lrng() < 0.5 ? 0 : 1);
  const fieldCandA = [0, 3, 4, 7, 8, 11].filter((k) => k !== bladeK && k !== bladeK2 && k !== bladeL);
  const fieldCandB = [16, 19, 20, 23, 24].filter((k) => k !== bladeK && k !== bladeK2 && k !== bladeL);
  const fieldRamps = [pick(lrng, fieldCandA), pick(lrng, fieldCandB)];
  const discCandA = [1, 2, 5, 6, 9, 10].filter((k) => k !== e1 && k !== x1);
  const discCandB = [17, 18, 21, 22, 25, 26].filter((k) => k !== e2 && k !== x2 && k !== LAND_K);
  const discKs = [pick(lrng, discCandA), pick(lrng, discCandB)];

  // ---- v4 stage ramps (picked from the ramps no v2/v3 gimmick is using)
  const v4Taken = new Set([LAND_K, bladeK, bladeL, sweepK1, sweepK2, sweepK3, e1, e2, x1, x2, ...fieldRamps, ...discKs]);
  if (bladeK2 >= 0) v4Taken.add(bladeK2);
  const v4Free = [];
  for (let k = 1; k < N_RAMPS - 1; k++) if (!v4Taken.has(k)) v4Free.push(k);
  const v4Used = new Set();
  const pickV4 = (list) => { const c = list.filter((k) => !v4Used.has(k)); if (!c.length) return -1; const v = pick(lrng, c); v4Used.add(v); return v; };
  const shutterK = pickV4(v4Free.filter((k) => k <= 12));
  const splitK = pickV4(v4Free.filter((k) => k >= 4));
  const seeK1 = pickV4(v4Free.filter((k) => k > 13));
  const seeK2 = pickV4(v4Free.filter((k) => k < 13));
  const jumpKs = [pickV4(v4Free.filter((k) => k < 13)), pickV4(v4Free.filter((k) => k > 13))];
  // section themes: 4 colour bands of 7 ramps each (cyan/mint → violet/pink → gold/rose → emerald/indigo)
  const SEC_THEME = [
    { a: '#5ee7ff', b: '#8affc1' },
    { a: '#a78bfa', b: '#ff7ad9' },
    { a: '#ffd166', b: '#ff9de2' },
    { a: '#3ee6a8', b: '#7c5cff' },
  ];
  const themeOf = (k) => SEC_THEME[Math.min(SEC_THEME.length - 1, Math.floor(k / 7))];

  for (let k = 0; k < N_RAMPS; k++) {
    const dir = (k % 2 === 0 ? 1 : -1) * startDir;
    const xHi = -dir * X_WALL;
    const yHi = yHiOf(k);
    const xLo = xHi + dir * RX;
    const yLo = yHi - D;
    const theta = dir > 0 ? -ALPHA : ALPHA;
    const quat = qAxisAngle(0, 0, 1, theta);
    const lx = [dir > 0 ? cosA : -cosA, -sinA, 0];            // downhill direction
    const nv = [-Math.sin(theta), Math.cos(theta), 0];  // surface normal
    const cx = (xHi + xLo) / 2, cy = (yHi + yLo) / 2;
    const R = {
      k, dir, xHi, yHi, xLo, yLo, theta, quat, lx, nv, cx, cy, kind: 'gate',
      boost0: 0.45 + lrng() * 0.2, boost1: 0,
    };
    R.boost1 = R.boost0 + 1.1 + lrng() * 0.25;
    rampInfo.push(R);
    const P = (d, z = 0, h = 0) => [xHi + lx[0] * d + nv[0] * h, yHi + lx[1] * d + nv[1] * h, z];
    const thm = themeOf(k);
    const isSee = k === seeK1 || k === seeK2;
    const isShutter = k === shutterK;
    const isSplit = k === splitK;
    const isJump = jumpKs.includes(k);

    if (isSee) {
      // v4: 시소 저울 다리 — the ramp slab is replaced by a hinged plank that spans the slot
      // (the marble's weight tips the plank down under it, then the spring restores the far end)
      R.kind = 'seesaw';
      const baseQ = qFromBasis([lx[0], lx[1], 0], [nv[0], nv[1], 0], [0, 0, 1]);
      seesawStage(gHost, {
        center: [cx, cy + 0.06, 0], baseQuat: baseQ, len: LR - 0.5, wid: Z_HALF * 2 - 0.12, thick: 0.12,
        maxTiltDeg: 10 + lrng() * 2.5, stiff: 24 + lrng() * 8, damp: 6 + lrng() * 1.5,
        bias: sign(lrng) * (0.4 + lrng() * 1.0), inertia: 2.6, gEff: GRAV,
      });
      stageLabel(gHost, { pos: [xLo, cy + 1.15, Z_HALF + 0.75], text: '시소 저울', sub: 'SEESAW BRIDGE', color: '#ffd166', scale: 0.6 });
      continue;
    }

    // ramp slab
    solids.push({
      t: 'box', half: [LR / 2, 0.12, Z_HALF - 0.01],
      pos: [cx, cy, 0], quat,
      style: { kind: 'ramp', dir, color: k % 2 ? thm.b : thm.a },
      phys: { mat: 'surface' },
    });
    // glowing edge rails along both sides of the ramp
    for (const s of [-1, 1]) {
      solids.push({
        t: 'box', collide: false, half: [LR / 2, 0.06, 0.07],
        pos: [cx + nv[0] * 0.19, cy + nv[1] * 0.19, s * (Z_HALF - 0.02)], quat,
        style: { kind: 'railEdge', color: k % 2 ? thm.b : thm.a },
      });
    }
    // boost strip near the top of each ramp (position varies per match)
    {
      const d0 = R.boost0, d1 = R.boost1;
      const dm = (d0 + d1) / 2;
      const b = P(dm, 0, 0.035);
      solids.push({
        t: 'rect', collide: false, pos: b, quat,
        style: { kind: 'boostStrip', w: Z_HALF * 2 - 0.06, len: d1 - d0, color: k % 3 === 0 ? '#ffd166' : '#ff9de2' },
      });
    }
    // stage obstacles: rotating reversal gate / split island (+ pegs on some stages)
    const mod = k % 4;
    if (isShutter) {
      // v4: 셔터 에어록 — a timed portcullis across the lane (queue up hill, then “우르르!”)
      R.kind = 'gate';
      const dGate = 3.55 + jit(lrng, 0.15);
      shutterGateStage(gHost, {
        base: [cx, cy, 0], frameQuat: quat,
        half: [0.12, 0.62, Z_HALF - 0.03],
        closedLocal: [dGate - LR / 2, 0.12 + 0.62 - 0.04, 0],
        liftLocal: [0, 1, 0], liftDist: 1.35,
        closedDwell: 4.2 + lrng() * 1.2, openDwell: 1.1 + lrng() * 0.3,
        initialDwell: 2.6 + lrng() * 1.2, speed: 1.6,
        behindLocal: [-1, 0, 0], queueLen: 5.4,
        color: STAGE_THEME.shutter.color, glow: STAGE_THEME.shutter.glow,
      });
      extras[k].push({ d: dGate, r: 0.5 });
      const lp = P(dGate, 0, 2.0);
      stageLabel(gHost, { pos: [lp[0], lp[1], Z_HALF + 0.75], text: '셔터 에어록', sub: 'TIMED FLOOD GATE', color: '#ff8a3d', scale: 0.6 });
    } else if (isSplit) {
      // v4: 갈림길 듀얼 램프 — tent splitter → cyan (+z) fast lane vs magenta (−z) chaos lane
      R.kind = 'split';
      const d0 = 1.55 + jit(lrng, 0.1), d1 = 4.55 + jit(lrng, 0.1);
      const dm = (d0 + d1) / 2, halfLen = (d1 - d0) / 2;
      solids.push({ t: 'box', half: [halfLen, 0.26, 0.06], pos: P(dm, 0, 0.26), quat, style: { kind: 'rail', color: '#f4efff' }, phys: { mat: 'rail' } });
      const roofW = 0.62, roofDrop = 0.42, sl = Math.hypot(roofW, roofDrop), rAng = Math.atan2(roofDrop, roofW);
      for (const s of [-1, 1]) {
        solids.push({
          t: 'box', half: [halfLen, 0.06, sl / 2], pos: P(dm, (s * roofW) / 2, 0.5 - roofDrop / 2),
          quat: qMul(quat, qAxisAngle(1, 0, 0, s * rAng)),
          style: { kind: 'ramp', color: s > 0 ? STAGE_THEME.splitFast.color : STAGE_THEME.splitVar.color }, phys: { mat: 'surface' },
        });
      }
      solids.push({
        t: 'rect', collide: false, pos: P(dm + 0.4, 0.95, 0.035), quat,
        style: { kind: 'boostStrip', w: 0.95, len: Math.max(0.8, d1 - d0 - 0.6), color: STAGE_THEME.splitFast.color },
      });
      solids.push({
        t: 'rect', collide: false, pos: P(dm - 0.2, -0.95, 0.03), quat,
        style: { kind: 'boostStrip', w: 0.95, len: Math.max(0.8, d1 - d0 - 0.9), color: STAGE_THEME.splitVar.color },
      });
      extras[k].push({ d: dm, r: 0.5 });
      const lp = P(dm, 0, 1.7);
      stageLabel(gHost, { pos: [lp[0], lp[1], Z_HALF + 0.75], text: '갈림길 듀얼 램프', sub: 'CYAN FAST · MAGENTA CHAOS', color: '#5ee7ff', scale: 0.6 });
    } else if (k === LAND_K) {
      // landing ramp just below the mid vortex: keep d≈2.9 clear, paddle sits low on the ramp
      R.kind = 'gate';
      const dm = 4.32 + jit(lrng, 0.07);
      const c = P(dm, 0, 0.42);
      const spin = sign(lrng) * (1.7 + lrng() * 0.7);
      solids.push({
        t: 'box', half: [0.66, 0.26, 0.13],
        pos: c, quat,
        motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: spin },
        style: { kind: 'spinner', color: pick(lrng, ['#ff7ad9', '#ffd166', '#a78bfa']), length: 1.48 },
        phys: { mat: 'spinner', kick: 0.85, tag: 'spinner' },
      });
      extras[k].push({ d: dm, r: 0.66 });
    } else if (mod === 0 || mod === 3) {
      R.kind = 'gate';
      if (k === bladeK || k === bladeK2 || k === bladeL) {
        // tri-blade windmill spinner at the stage centre (arms in the world XY plane)
        const dm = 3.7 + jit(lrng, 0.2);
        const c = P(dm, 0, 0.42);
        solids.push(bladeSpinnerSolid({
          pos: c, arms: 3, halfLen: 0.66, thick: 0.13, depth: 0.11,
          speed: sign(lrng) * (1.6 + lrng() * 0.6), axis: [0, 0, 1],
          color: pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']),
        }));
        extras[k].push({ d: dm, r: 0.7 });
        R.kind = 'island';   // spawn rows: use the open-lane row set
      } else {
        // rotating reversal gate (spinner paddle across the middle of the ramp)
        const dm = 3.7 + jit(lrng, 0.25);
        const c = P(dm, 0, 0.42);
        const spin = sign(lrng) * (1.7 + lrng() * 0.7);
        solids.push({
          t: 'box', half: [0.66, 0.26, 0.13],
          pos: c, quat,
          motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: spin },
          style: { kind: 'spinner', color: pick(lrng, ['#ff7ad9', '#ffd166', '#a78bfa']), length: 1.48 },
          phys: { mat: 'spinner', kick: 0.85, tag: 'spinner' },
        });
        if (mod === 3) {
          // two deflector pegs flanking the lower half of the ramp (jittered)
          const d = 4.55 + jit(lrng, 0.12);
          for (const z of [-0.62 + jit(lrng, 0.1), 0.62 + jit(lrng, 0.1)]) {
            const q = P(d, z, 0.36);
            solids.push({
              t: 'cyl', r: 0.19, h: 0.8, pos: q, quat,
              style: { kind: 'peg', r: 0.19, h: 0.8, color: '#ffd166' },
              phys: { mat: 'soft', kick: 2.2, tag: 'peg', kickAxis: [0, 0, 1] },
            });
          }
          R.kind = 'gatepeg';
        }
      }
    } else {
      // split-path island: marbles flow down the left or right channel around it
      const d0 = 1.95 + lrng() * 0.25;
      const d1 = 4.25 + lrng() * 0.25;
      const dm = (d0 + d1) / 2;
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
        const d = 4.9 + jit(lrng, 0.08);
        const q = P(d, 0, 0.36);
        solids.push({
          t: 'cyl', r: 0.2, h: 0.8, pos: q, quat,
          style: { kind: 'peg', r: 0.2, h: 0.8, color: '#ffd166' },
          phys: { mat: 'soft', kick: 2.3, tag: 'peg', kickAxis: [0, 0, 1] },
        });
        R.kind = 'islandpeg';
      }
    }

    // ---- v2: oscillating sweeper block sliding across the lane (before the stage obstacle)
    if (isJump) {
      // v4: 점프 패드 — a pair of glowing kick pads mid-ramp
      const dJ = 2.45 + jit(lrng, 0.15);
      for (const s of [-1, 1]) {
        jumpPad(gHost, {
          pos: P(dJ, s * 0.88, 0.04), normal: [nv[0], nv[1], 0], tangent: [0, 0, 1], radius: 0.55,
          up: 1.6 + lrng() * 0.3, side: s * (1.0 + lrng() * 0.3), cd: 0.9,
          color: STAGE_THEME.jump.color, glow: STAGE_THEME.jump.glow, seed: lrng(),
        });
      }
      extras[k].push({ d: dJ, z: 0.88, r: 0.55 });
      const lp = P(dJ, 0, 1.5);
      stageLabel(gHost, { pos: [lp[0], lp[1], Z_HALF + 0.75], text: '점프 패드', sub: 'KICK PADS', color: '#b388ff', scale: 0.56 });
    }
    if (sweepSet.has(k)) {
      const d = 2.05 + lrng() * 0.3;
      const c = P(d, 0, 0.48);
      solids.push(sweeperSolid({
        pos: c, quat, half: [0.26, 0.3, 0.36], axis: [0, 0, 1],
        amp: 0.8 + lrng() * 0.1, freq: 1.1 + lrng() * 0.5, phase: lrng() * Math.PI * 2,
        color: pick(lrng, ['#ff9de2', '#ffd166', '#8affc1']),
      }));
      extras[k].push({ d, r: 0.32 });
    }
    // ---- v2: glowing bumper disc on chosen island ramps (side of the lane)
    if (discKs.includes(k)) {
      const d = 1.2 + lrng() * 0.3;
      const z = sign(lrng) * 0.62;
      const c = P(d, z, 0.2);
      solids.push(bumperDiscSolid({
        pos: c, quat, r: 0.34, h: 0.4, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']),
      }));
      extras[k].push({ d, z, r: 0.4 });
    }
  }

  // ---- v3 mid vortex checkpoint basin (wide swirling funnel between the two halves)
  const MIDV = addVortex(solids, lrng, {
    cx: MID_CX, rimR: MID_RIM_R, rimY: MID_RIM_Y, throatR: MID_THROAT_R, throatY: MID_THROAT_Y,
    exp: 0.5, nseg: 24, edges: [0.0, 0.13, 0.36, 0.66, 1.0],
    armR0: 1.0, armR1: 2.35, armH: 0.42, armSpin: sign(lrng) * (0.85 + lrng() * 0.25), armKick: 0.32,
    armColors: ['#c4b5fd', '#ff9de2', '#5ee7ff'], innerRingR: 2.45, innerRingColor: '#5ee7ff',
    rimColor: '#ffd166', throatColor: '#5ee7ff', glowColor: '#5ee7ff',
  });
  // a pair of glowing bumper discs on the basin slope (split / bounce break)
  {
    const thB = lrng() * Math.PI * 2;
    for (const ph of [thB, thB + Math.PI * 0.92]) {
      const rr = 2.35 + lrng() * 0.25;
      const c = Math.cos(ph), s = Math.sin(ph);
      const yy = MIDV.yOf(rr);
      solids.push({
        t: 'sphere', r: 0.3,
        pos: [MID_CX + rr * c, yy + 0.34, rr * s],
        style: { kind: 'bumper', r: 0.3, color: '#ffb347' },
        phys: { mat: 'bumper', kick: 2.4, tag: 'bumper' },
      });
    }
  }

  // ---- v2: ramp-plane gravity fields (one attract, one repel — one per half)
  {
    const polA = lrng() < 0.5 ? 'attract' : 'repel';
    for (let fi = 0; fi < 2; fi++) {
      const k = clamp(fieldRamps[fi], 0, N_RAMPS - 1);
      const R = rampInfo[k];
      const d = 3.7 + jit(lrng, 0.15);
      const z = jit(lrng, 0.35);
      const c = [R.xHi + R.lx[0] * d + R.nv[0] * 0.3, R.yHi + R.lx[1] * d + R.nv[1] * 0.3, z];
      addGravityField(gHost, {
        pos: c, quat: quatFacing(R.nv, R.lx), planeNormal: R.nv,
        radius: 1.5, polarity: fi === 0 ? polA : (polA === 'attract' ? 'repel' : 'attract'),
        accel: 4.0, thickness: 0.65, phase: lrng() * 6.28,
      });
    }
  }

  // ---- v2: wormhole pairs (each hops only 2–3 stages ahead — one pair per half)
  {
    const defs = [
      { ek: e1, xk: x1, a: '#ff5fd2', b: '#5ee7ff' },
      { ek: e2, xk: x2, a: '#ffd166', b: '#a78bfa' },
    ];
    for (let pi = 0; pi < defs.length; pi++) {
      const { ek, xk, a, b } = defs[pi];
      const ER = rampInfo[ek];
      const dE = 4.75 + jit(lrng, 0.1);
      const zE = sign(lrng) * 1.02;
      const entryPos = [ER.xHi + ER.lx[0] * dE + ER.nv[0] * 0.5, ER.yHi + ER.lx[1] * dE + ER.nv[1] * 0.5, zE];
      const XR = rampInfo[clamp(xk, 0, N_RAMPS - 1)];
      const dX = 1.15;
      const zX = jit(lrng, 0.2);
      const exitPos = [XR.xHi + XR.lx[0] * dX + XR.nv[0] * 0.65, XR.yHi + XR.lx[1] * dX + XR.nv[1] * 0.65, zX];
      addWormhole(gHost, pi, {
        entryPos, entryQuat: quatFacing(ER.nv, ER.lx), entryR: 0.52, entryColor: a,
        exitPos, exitQuat: quatFacing(XR.nv, XR.lx), exitR: 0.46, exitColor: b,
        exitVel: [XR.lx[0] * 2.8, XR.lx[1] * 2.8, 0], cooldown: 1.35,
      });
      extras[ek].push({ d: dE, z: zE, r: 0.52 });
      extras[clamp(xk, 0, N_RAMPS - 1)].push({ d: dX, z: zX, r: 0.46 });
    }
  }

  // ---------------------------------------------------------------- final warp vortex (spiral drop)
  const V_RIM_R = 4.3, V_THROAT_R = 0.62;
  const V_RIM_Y = rampInfo[N_RAMPS - 1].yLo - 0.28;
  const V_THROAT_Y = V_RIM_Y - 2.8;
  const VV = addVortex(solids, lrng, {
    cx: 0, rimR: V_RIM_R, rimY: V_RIM_Y, throatR: V_THROAT_R, throatY: V_THROAT_Y,
    exp: 0.5, nseg: 24, edges: [0.0, 0.12, 0.34, 0.64, 1.0],
    armR0: 1.05, armR1: 2.35, armH: 0.42, armSpin: sign(lrng) * (0.72 + lrng() * 0.2), armKick: 0.32,
    armColors: ['#c4b5fd', '#ff9de2'], innerRingR: 2.95, innerRingColor: '#a78bfa',
    rimColor: '#ff7ad9', throatColor: '#ff7ad9', glowColor: '#ff7ad9',
  });
  solids.push({ t: 'portal', collide: false, pos: [0, V_THROAT_Y - 0.32, 0], style: { kind: 'portal', radius: 0.82, color: '#a78bfa' } });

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
    const gapShift = p.y < yHiOf(LAND_K) ? GAP_MID : 0;
    return clamp(Math.floor((Y_TOP - p.y - gapShift) / PITCH), 0, N_RAMPS - 1);
  };
  const inMidVortex = (p) => p.y <= MIDV.rimY + 0.04 && p.y > MIDV.throatY - 0.2 &&
    Math.hypot(p.x - MIDV.cx, p.z) < MIDV.rimR + 0.35;

  // spawn slots: rows stay clear of the paddle (gate ramps), the island (island ramps), pegs
  // and the per-match pieces recorded in `extras`.
  const ROWS_GATE = [0.42, 1.05, 1.68, 4.42, 5.02];
  const ROWS_GATEPEG = [0.42, 1.05, 1.68, 3.62, 4.2, 4.78];
  const ROWS_ISLAND = [0.42, 1.05, 4.62, 5.2];
  const ROWS_ISLANDPEG = [0.42, 1.05, 4.55, 5.12];
  const ROWS_SPLIT = [0.42, 1.05];
  const Z_COLS = [-1.05, -0.35, 0.35, 1.05];
  const baseRowsFor = (kind) => (kind === 'seesaw' ? [] : kind === 'split' ? ROWS_SPLIT : kind === 'gate' ? ROWS_GATE : kind === 'gatepeg' ? ROWS_GATEPEG : kind === 'island' ? ROWS_ISLAND : ROWS_ISLANDPEG);
  const rowsFor = (k) => {
    const base = baseRowsFor(rampInfo[k].kind);
    const ex = extras[k];
    if (!ex.length) return base;
    return base.filter((d) => !ex.some((e) => {
      const clearance = e.r + 0.32;
      if (Math.abs(d - e.d) >= clearance) return false;
      if (e.z == null) return true;
      // a lateral portal/disc blocks a row only if one of its spawn columns is close in z
      return Z_COLS.some((z) => Math.abs(z - e.z) < clearance);
    }));
  };
  const rampRows = rampInfo.map((_, k) => rowsFor(k));
  const rampOffsets = [0];
  for (let k = 0; k < N_RAMPS; k++) rampOffsets.push(rampOffsets[k] + rampRows[k].length * Z_COLS.length);
  const slotCount = rampOffsets[N_RAMPS];

  const yTopRef = 6.75;
  const yFinRef = V_THROAT_Y - 0.35;
  const centerY = (wallTop + wallBot) / 2;
  const fitH = (wallTop - wallBot) + 1.4;
  const course = {
    id: 'slalom',
    name: '궤도 슬라롬',
    nameEn: 'Orbit Slalom',
    emoji: '🛸',
    gravity: GRAV,
    maxTime: 260,
    maxSpeed: 15,
    bounds: { min: [-4.4, V_THROAT_Y - 1.6, -2.0], max: [4.4, 7.4, 2.0] },
    center: [0, centerY, 0],
    view: { fitW: 9.6, fitH, center: [0, centerY, 0] },
    camera: {
      follow(p) {
        return { pos: [p.x * 0.85, p.y + 0.9, p.z + 11.2], target: [p.x * 0.85, p.y - 0.7, p.z] };
      },
      orbit: { target: [0, centerY, 0], azimuth: 0.5, elevation: 0.2 },
      top: { pos: [0, centerY, 26], target: [0, centerY, 0] },
    },
    solids, rampInfo,
    gravityFields, wormholes,
    updaters: gHost.updaters, jumpPads: gHost.jumpPads, tickers: gHost.tickers,
    held(p) {
      for (let i = 0; i < gHost.heldChecks.length; i++) if (gHost.heldChecks[i](p)) return true;
      return false;
    },
    vortex: { rimR: V_RIM_R, rimY: V_RIM_Y, throatR: V_THROAT_R, throatY: V_THROAT_Y },
    midVortex: { cx: MID_CX, rimR: MID_RIM_R, rimY: MID_RIM_Y, throatR: MID_THROAT_R, throatY: MID_THROAT_Y },
    slotCount,
    spawn(i, n, weight, rng, idle) {
      const slot = slotOrder(course, i, n, rng, idle) % slotCount;
      let k = 0;
      while (k < N_RAMPS - 1 && slot >= rampOffsets[k + 1]) k++;
      const j = slot - rampOffsets[k];
      const cols = Z_COLS.length;
      const rows = rampRows[k];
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
      // top lid: cap upward launches on the first stages so no marble can hop over the open top
      if (p.y > Y_TOP - 2.6 && v.y > 3.0) v.y = 3.0;
      // final warp vortex swirl
      if (p.y < V_RIM_Y + 0.04 && p.y > V_THROAT_Y - 0.3 && r < V_RIM_R + 0.35 && r > 0.05) {
        vortexSwirl(VV, p, v, h, race, GRAV, 8, 0.5, 1.4);
        return;
      }
      // mid-course vortex checkpoint swirl
      if (inMidVortex(p)) {
        vortexSwirl(MIDV, p, v, h, race, GRAV, 8, 0.5, 1.4);
        return;
      }
      if (p.y < V_RIM_Y - 0.5) return;
      const k = rampAt(p);
      const R = rampInfo[k];
      const dx = p.x - R.xHi, dy = p.y - R.yHi;
      const d = dx * R.lx[0] + dy * R.lx[1];
      const above = dx * R.nv[0] + dy * R.nv[1];
      if (d >= R.boost0 && d <= R.boost1 && above > 0 && above < 0.8 && Math.abs(p.z) < Z_HALF) {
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
      // v5: position resets only after ~3 s of continuous stillness; everything else is a push.
      const desperate = (ball.still || 0) >= 3.0 || (ball.trap || 0) >= 4.0;
      if (p.y < V_RIM_Y - 0.02) {
        const r = Math.hypot(p.x, p.z) || 1;
        const tx = -p.z / r, tz = p.x / r;
        v.x += tx * 1.1 - (p.x / r) * (2.2 + attempt * 0.7);
        v.z += tz * 1.1 - (p.z / r) * (2.2 + attempt * 0.7);
        v.y -= 1.2;
        if (desperate && attempt >= 3) { p.x *= 0.8; p.z *= 0.8; v.y -= 1.4; }
        return;
      }
      if (p.y < MIDV.rimY + 0.02 && p.y > MIDV.throatY - 0.3 && Math.hypot(p.x - MIDV.cx, p.z) < MIDV.rimR + 0.3) {
        const dx = p.x - MIDV.cx, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        const tx = -dz / r, tz = dx / r;
        v.x += tx * 1.1 - (dx / r) * (2.2 + attempt * 0.7);
        v.z += tz * 1.1 - (dz / r) * (2.2 + attempt * 0.7);
        v.y -= 1.2;
        if (desperate && attempt >= 3) { p.x = MIDV.cx + dx * 0.55; p.z = dz * 0.55; v.y -= 1.4; }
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
      if (desperate && attempt >= 2 && Math.abs(p.z) < 0.6) p.z = side * 0.95;
      if (desperate && attempt >= 3) {
        const x = clamp(p.x + R.lx[0] * 0.5, Math.min(R.xHi, R.xLo), Math.max(R.xHi, R.xLo));
        const y = surfaceY(k, x) + 0.45;
        p.set(x, y, side * 0.95);
        v.set(R.lx[0] * 1.6, R.lx[1] * 1.6, 0);
      }
    },
    rescue(ball, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rnd = (race && race.rng) || Math.random;
      const r = Math.hypot(p.x, p.z);
      if (p.y < V_THROAT_Y - 0.2 || (p.y < V_RIM_Y && r < V_THROAT_R + 0.25)) {
        p.set((rnd() - 0.5) * 0.3, V_THROAT_Y - 0.5, (rnd() - 0.5) * 0.3);
        v.set(0, -2.5, 0);
      } else if (p.y < V_RIM_Y - 0.02) {
        const th = Math.atan2(p.z, p.x);
        const rr = 2.2;
        p.set(Math.cos(th) * rr, VV.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.2, 0, Math.cos(th) * 3.2);
      } else if (p.y < MIDV.rimY + 0.05 && p.y > MIDV.throatY - 0.25 && Math.hypot(p.x - MIDV.cx, p.z) < MIDV.rimR + 0.6) {
        const th = Math.atan2(p.z, p.x - MIDV.cx);
        const rr = 1.7;
        p.set(MIDV.cx + Math.cos(th) * rr, MIDV.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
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
      const yMid = MIDV.throatY;
      if (p.y >= yMid) return clamp(0.5 * (yTopRef - p.y) / (yTopRef - yMid), 0, 0.5);
      return clamp(0.5 + 0.5 * (yMid - p.y) / (yMid - yFinRef), 0.5, 1);
    },
  };
  return course;
}
