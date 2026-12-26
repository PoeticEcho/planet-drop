// Course 2 — 소행성 핀볼 (Asteroid Pinball)
// A long tilted cosmic pinball board in three zones:
//   Upper Bumper Field  →  Mid Spinner & Split Asteroid Gates  →  Lower Switchback Chute
// …ending in a swirling vortex bowl under the board's tail that drops into the warp portal.
// v2: layoutSeed re-modulates peg / asteroid / splitter jitter, spinner direction & speed,
// boost pads, a tri/quad-blade windmill, an oscillating sweeper block, bumper discs,
// two board-plane gravity fields (attract / repel) and two wormhole pairs into the chute tiers.
// v3: doubled — four board zones (A Upper Bumper Field, B Spinner & Split Gates, C Asteroid
// Corridor, D Outer Plinko Field, joined by four funnel necks) and a 12-tier switchback chute;
// wormholes only hop from the last neck / board end into the first tiers (~110–135 s sim).
// v4: 셔터 에어록 (timed gate at neck N2) · 시소 저울 (tilting plank replacing chute tier 7) ·
// 점프 패드 (4 kick pads at the Zone A / Zone D exits) · 링 범퍼 (two bumper rings) ·
// theme-coloured switchback tiers + glowing stage labels.
import { qFromBasis, qAxisAngle, qMul, clamp, smoothstep } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';
import {
  layoutRng, jit, sign, pick, quatFacing, addGravityField, addWormhole,
  bladeSpinnerSolid, sweeperSolid, bumperDiscSolid,
} from './gimmicks.js';
import {
  ensureHost, seesawStage, shutterGateStage, jumpPad, ringBumper, stageLabel, STAGE_THEME,
} from './stages.js';

export function buildPinballCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('pinball', layoutSeed);
  const GRAV = 8;
  const BETA = (32 * Math.PI) / 180;
  const cosB = Math.cos(BETA), sinB = Math.sin(BETA);
  const U = [1, 0, 0];
  const V = [0, -cosB, sinB];      // downhill along the board
  const N = [0, sinB, cosB];       // board normal (up & toward the viewer)
  const O = [0, 0, 0];
  const W = (u, v, h) => [O[0] + u, O[1] + V[1] * v + N[1] * h, O[2] + V[2] * v + N[2] * h];
  const Qb = qFromBasis(U, [0, cosB, -sinB], N); // board frame: x=u, y=-v, z=normal
  const ql = (phi) => qMul(Qb, qAxisAngle(0, 0, 1, phi));
  const qCyl = qMul(Qb, qAxisAngle(1, 0, 0, Math.PI / 2)); // cylinder axis (local Y) -> board normal

  // ------------------------------------------------------------------ layout constants
  const HALF_U = 3.76;             // playable half width
  const V_BAY = 5.9;               // launch bay (spawn grid) ends here
  const A0 = 5.9, A1 = 10.4;       // Zone A — Upper Bumper Field
  const N1 = { v0: 10.4, v1: 11.0, gap: 1.25 };
  const B0 = 11.0, B1 = 15.0;      // Zone B — Mid Spinner & Split Asteroid Gates
  const N2 = { v0: 15.0, v1: 15.6, gap: 1.2 };
  const C0 = 15.6, C1 = 19.6;      // Zone C — Asteroid Corridor (v3)
  const N3 = { v0: 19.6, v1: 20.2, gap: 1.2 };
  const D0 = 20.2, D1 = 24.2;      // Zone D — Outer Plinko Field (v3)
  const N4 = { v0: 24.2, v1: 24.8, gap: 1.2 };
  const V_END = 24.92;
  const MID_V = 15.4;              // v-centre the overview camera aims at
  const BOARD_LEN = V_END;
  // Zone E — world-space switchback chute hanging under the board's tail (v3: 12 tiers)
  const ZC = V[2] * V_END;         // z centre of the chute
  const CH = 3.4;                  // chute half width (x)
  const ZW = 1.35;                 // chute half depth (z)
  const RAMP_TOP = V[1] * V_END - 0.95;
  const PITCH = 1.45, DROP = 0.65, SPAN = 5.6, N_TIERS = 12;
  const PIN_SEESAW_TIER = 7;            // v4: this chute tier is the seesaw bridge
  const TIER_THEME = ['#ff5a3d', '#ffd166', '#8affc1', '#5ee7ff', '#b388ff', '#ff5fd2'];
  const CHUTE_TOP = RAMP_TOP + 1.45;   // chute walls reach above the board tail so fast exits cannot fly over

  const solids = [];
  const gravityFields = [];
  const wormholes = [];
  const gHost = ensureHost({ solids, gravityFields, wormholes });

  // ------------------------------------------------------------------ board slab + rails
  solids.push({
    t: 'box', half: [4.3, BOARD_LEN / 2 + 0.1, 0.25],
    pos: W(0, BOARD_LEN / 2, -0.25), quat: Qb,
    style: { kind: 'board', w: 8.6, len: BOARD_LEN }, phys: { mat: 'surface' },
  });
  solids.push({
    t: 'box', half: [4.28, 0.16, 0.62], pos: W(0, 0.18, 0.62), quat: Qb,
    style: { kind: 'rail', axis: 'u' }, phys: { mat: 'rail' },
  });
  for (const s of [-1, 1]) {
    solids.push({
      t: 'box', half: [0.24, BOARD_LEN / 2 + 0.1, 0.95], pos: W(s * 4.02, BOARD_LEN / 2, 0.78), quat: Qb,
      style: { kind: 'rail', axis: 'v', side: s }, phys: { mat: 'rail' },
    });
    // taller side walls around the launch bay (keeps dense starting crowds on the board)
    solids.push({
      t: 'box', half: [0.22, V_BAY / 2 + 0.2, 0.95], pos: W(s * 4.04, V_BAY / 2, 0.88), quat: Qb,
      style: { kind: 'rail', axis: 'v', side: s }, phys: { mat: 'rail' },
    });
  }

  // zone-neck funnel walls converging to an exit gap
  const addNeck = (v0, v1, gap) => {
    const du = HALF_U - gap, dv = v1 - v0;
    const len = Math.hypot(du, dv);
    for (const s of [-1, 1]) {
      const cu = (s * (HALF_U + gap)) / 2, cv = (v0 + v1) / 2;
      const phi = s < 0 ? Math.atan2(-dv, du) : Math.atan2(-dv, -du);
      solids.push({
        t: 'box', half: [len / 2 + 0.05, 0.16, 0.85], pos: W(cu, cv, 0.62), quat: ql(phi),
        style: { kind: 'funnelWall', side: s }, phys: { mat: 'rail' },
      });
    }
  };
  addNeck(N1.v0, N1.v1, N1.gap);
  addNeck(N2.v0, N2.v1, N2.gap);
  addNeck(N3.v0, N3.v1, N3.gap);
  addNeck(N4.v0, N4.v1, N4.gap);


  // ------------------------------------------------------------------ blade windmill placement (Zone A)
  const bladeA = {
    u: pick(lrng, [-1.45, 0, 1.45]), v: 8.52 + jit(lrng, 0.12),
    arms: lrng() < 0.5 ? 3 : 4, half: lrng() < 0.5 ? 0.84 : 0.78,
    speed: sign(lrng) * (1.6 + lrng() * 0.7),
    color: pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']),
  };
  const distUV = (u1, v1, u2, v2) => Math.hypot(u1 - u2, v1 - v2);

  // ------------------------------------------------------------------ pegs, bumpers, spinners, pads
  const pegs = [];
  const addPeg = (u, v, r = 0.32, kick = 2.6) => {
    pegs.push([u, v, r]);
    solids.push({
      t: 'cyl', r, rTop: r * 0.82, h: 1.0, pos: W(u, v, 0.28), quat: qCyl,
      style: { kind: 'peg', r, h: 1.0, color: '#5ee7ff' },
      phys: { mat: 'bumper', kick, tag: 'peg' },
    });
  };
  // Zone A — staggered plinko rows (jittered; pegs inside the windmill sweep are skipped)
  const rowsA = [
    [6.8, [-2.9, -1.45, 0, 1.45, 2.9]],
    [7.95, [-2.9, -1.45, 0, 1.45, 2.9]],
    [9.1, [-2.9, -1.45, 0, 1.45, 2.9]],
  ];
  for (const [v0, us] of rowsA) {
    const v = v0 + jit(lrng, 0.07);
    for (const u0 of us) {
      const u = clamp(u0 + jit(lrng, 0.12), -(HALF_U - 0.55), HALF_U - 0.55);
      if (distUV(u, v, bladeA.u, bladeA.v) < bladeA.half + 0.32 + 0.26) continue;
      addPeg(u, v);
    }
  }
  // Zone B — a few deflector pegs around the gates (jittered)
  for (const [u0, v0] of [[-1.6, 12.8], [1.6, 12.8], [-2.85, 13.75], [2.85, 13.75], [-1.3, 14.2], [1.3, 14.2]]) {
    addPeg(clamp(u0 + jit(lrng, 0.13), -3.2, 3.2), v0 + jit(lrng, 0.09), 0.3, 2.8);
  }

  // asteroid bumpers hugging the side rails (jittered along the lane)
  const addAsteroid = (u, v, r = 0.68, kick = 3.0) => {
    solids.push({
      t: 'sphere', r, pos: W(u, v, 0.42),
      style: { kind: 'asteroid', r, seed: ((u * 7 + v * 13) | 0) & 7 },
      phys: { mat: 'bumper', kick, tag: 'asteroid' },
    });
  };
  addAsteroid(-3.0, 6.55 + jit(lrng, 0.2)); addAsteroid(3.0, 6.55 + jit(lrng, 0.2));
  addAsteroid(-3.0, 9.0 + jit(lrng, 0.2)); addAsteroid(3.0, 9.0 + jit(lrng, 0.2));
  // v3: no asteroid right after neck N1 (it formed a pinch pocket with the side spinner)
  addAsteroid(-3.0, 13.4 + jit(lrng, 0.2)); addAsteroid(3.0, 13.4 + jit(lrng, 0.2));

  // split gates (inverted-V deflectors) in Zone B — apex / spread vary per match
  const addSplitter = (vApex0, spread0 = 1.3, drop0 = 1.3, color = '#a78bfa') => {
    const vApex = vApex0 + jit(lrng, 0.15);
    const spread = spread0 + jit(lrng, 0.1);
    const drop = drop0 + jit(lrng, 0.1);
    const len = Math.hypot(spread, drop);
    for (const s of [-1, 1]) {
      const cu = (s * spread) / 2, cv = vApex + drop / 2;
      const phi = Math.atan2(-drop, s * spread);
      solids.push({
        t: 'box', half: [len / 2, 0.1, 0.34], pos: W(cu, cv, 0.34), quat: ql(phi),
        style: { kind: 'island', color }, phys: { mat: 'bumper', kick: 1.3, tag: 'island' },
      });
    }
  };
  addSplitter(11.3, 1.25, 1.25, '#a78bfa');
  addSplitter(13.0, 1.35, 1.35, '#7c5cff');

  // rotating spinner windmills (directions & speeds randomized)
  const spinners = [];
  const addSpinner = (u, v, half, speed, color) => {
    spinners.push({ u, v, half, speed });
    solids.push({
      t: 'box', half: [half, 0.16, 0.3],
      pos: W(u, v, 0.42), quat: Qb,
      motion: { type: 'spin', axis: N, speed },
      style: { kind: 'spinner', color, length: half * 2 },
      phys: { mat: 'spinner', kick: 0.95, tag: 'spinner' },
    });
  };
  for (const [u0, v0, half] of [[0, 7.4, 0.7], [0, 9.3, 0.8]]) {
    if (distUV(u0, v0, bladeA.u, bladeA.v) < bladeA.half + half + 0.28) continue;
    addSpinner(u0 + jit(lrng, 0.08), v0 + jit(lrng, 0.06), half, sign(lrng) * (1.6 + lrng() * 0.7), pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']));
  }

  // ---- v2: Zone A tri/quad-blade windmill
  solids.push(bladeSpinnerSolid({
    pos: W(bladeA.u, bladeA.v, 0.42), arms: bladeA.arms, halfLen: bladeA.half,
    thick: 0.16, depth: 0.12, speed: bladeA.speed, frameQuat: Qb, color: bladeA.color,
  }));
  // ---- v2: Zone B 4-blade windmill (centre of the lower gate field)
  solids.push(bladeSpinnerSolid({
    pos: W(0, 13.95 + jit(lrng, 0.06), 0.42), arms: lrng() < 0.6 ? 4 : 3, halfLen: 0.78,
    thick: 0.16, depth: 0.12, speed: sign(lrng) * (1.5 + lrng() * 0.6), frameQuat: Qb,
    color: pick(lrng, ['#ff7ad9', '#ffd166', '#a78bfa']),
  }));

  // Zone B side obstacles: spinner or glowing bumper disc (per side, per match)
  const sideColor = ['#5ee7ff', '#ff7ad9', '#8affc1'];
  for (const s of [-1, 1]) {
    const u = s * (2.35 + jit(lrng, 0.06)), v = 12.35 + jit(lrng, 0.08);
    if (lrng() < 0.5) {
      addSpinner(u, v, 0.9, sign(lrng) * (2.1 + lrng() * 0.6), pick(lrng, sideColor));
    } else {
      solids.push(bumperDiscSolid({ pos: W(u, v, 0.36), quat: qCyl, r: 0.42, h: 0.46, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
    }
  }
  // Zone A side bumper discs (skipped if the windmill sits too close)
  for (const s of [-1, 1]) {
    const u = s * (2.18 + jit(lrng, 0.05)), v = 8.52 + jit(lrng, 0.08);
    if (distUV(u, v, bladeA.u, bladeA.v) < bladeA.half + 0.4 + 0.26) continue;
    solids.push(bumperDiscSolid({ pos: W(u, v, 0.36), quat: qCyl, r: 0.4, h: 0.44, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }

  // ---- v2: oscillating sweeper block across Zone A's exit lane (v ≈ 9.8)
  solids.push(sweeperSolid({
    pos: W(0, 9.8 + jit(lrng, 0.06), 0.45), quat: Qb,
    half: [0.5, 0.28, 0.34], axis: U, amp: 1.2 + lrng() * 0.25,
    freq: 1.0 + lrng() * 0.45, phase: lrng() * Math.PI * 2,
    color: pick(lrng, ['#ff9de2', '#ffd166', '#8affc1']),
  }));

  // ================================================================ v3: Zone C — Asteroid Corridor (15.6–19.6)
  // mirrors Zone B: split gates, deflector pegs, central windmill, side spin/disc, rail asteroids
  const bladeC = {
    u: pick(lrng, [-1.4, 0, 1.4]), v: 18.55 + jit(lrng, 0.12),
    arms: lrng() < 0.5 ? 3 : 4, half: lrng() < 0.5 ? 0.84 : 0.78,
    speed: sign(lrng) * (1.5 + lrng() * 0.65),
    color: pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']),
  };
  addSplitter(16.55 + jit(lrng, 0.08), 1.3, 1.3, '#7c5cff');
  addSplitter(17.9, 1.35, 1.35, '#a78bfa');
  for (const [u0, v0] of [[-1.6, 17.35], [1.6, 17.35], [-2.85, 18.3], [2.85, 18.3], [-1.3, 18.75], [1.3, 18.75]]) {
    const u = clamp(u0 + jit(lrng, 0.13), -3.2, 3.2), v = v0 + jit(lrng, 0.09);
    if (distUV(u, v, bladeC.u, bladeC.v) < bladeC.half + 0.32 + 0.26) continue;
    addPeg(u, v, 0.3, 2.8);
  }
  addAsteroid(-3.0, 18.7 + jit(lrng, 0.15)); addAsteroid(3.0, 18.7 + jit(lrng, 0.15));
  solids.push(bladeSpinnerSolid({
    pos: W(bladeC.u, bladeC.v, 0.42), arms: bladeC.arms, halfLen: bladeC.half,
    thick: 0.16, depth: 0.12, speed: bladeC.speed, frameQuat: Qb, color: bladeC.color,
  }));
  // two glowing bumper discs flank the zone exit (kept away from the neck entry lane)
  for (const s of [-1, 1]) {
    solids.push(bumperDiscSolid({ pos: W(s * (2.55 + jit(lrng, 0.05)), 19.1 + jit(lrng, 0.06), 0.36), quat: qCyl, r: 0.4, h: 0.44, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }

  // ================================================================ v3: Zone D — Outer Plinko Field (20.2–24.2)
  // mirrors Zone A: staggered plinko rows, windmill, deflector spinners, side bumper discs, sweeper exit
  const bladeD = {
    u: pick(lrng, [-1.45, 0, 1.45]), v: 22.82 + jit(lrng, 0.12),
    arms: lrng() < 0.5 ? 3 : 4, half: lrng() < 0.5 ? 0.84 : 0.78,
    speed: sign(lrng) * (1.6 + lrng() * 0.7),
    color: pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']),
  };
  for (const [v0, us] of [[21.2, [-2.9, -1.45, 0, 1.45, 2.9]], [22.35, [-2.9, -1.45, 0, 1.45, 2.9]], [23.5, [-2.9, -1.45, 0, 1.45, 2.9]]]) {
    const v = v0 + jit(lrng, 0.07);
    for (const u0 of us) {
      const u = clamp(u0 + jit(lrng, 0.12), -(HALF_U - 0.55), HALF_U - 0.55);
      if (distUV(u, v, bladeD.u, bladeD.v) < bladeD.half + 0.32 + 0.26) continue;
      addPeg(u, v);
    }
  }
  addAsteroid(-3.0, 23.15 + jit(lrng, 0.15)); addAsteroid(3.0, 23.15 + jit(lrng, 0.15));
  solids.push(bladeSpinnerSolid({
    pos: W(bladeD.u, bladeD.v, 0.42), arms: bladeD.arms, halfLen: bladeD.half,
    thick: 0.16, depth: 0.12, speed: bladeD.speed, frameQuat: Qb, color: bladeD.color,
  }));
  for (const [u0, v0, half] of [[0, 21.78, 0.7], [0, 23.62, 0.8]]) {
    if (distUV(u0, v0, bladeD.u, bladeD.v) < bladeD.half + half + 0.28) continue;
    addSpinner(u0 + jit(lrng, 0.08), v0 + jit(lrng, 0.06), half, sign(lrng) * (1.6 + lrng() * 0.7), pick(lrng, ['#ffd166', '#ff7ad9', '#5ee7ff']));
  }
  for (const s of [-1, 1]) {
    const u = s * (2.18 + jit(lrng, 0.05)), v = 22.82 + jit(lrng, 0.08);
    if (distUV(u, v, bladeD.u, bladeD.v) < bladeD.half + 0.4 + 0.26) continue;
    solids.push(bumperDiscSolid({ pos: W(u, v, 0.36), quat: qCyl, r: 0.4, h: 0.44, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }
  // oscillating sweeper block across Zone D's entry lane (v ≈ 20.52, just past neck N3)
  solids.push(sweeperSolid({
    pos: W(0, 20.52 + jit(lrng, 0.03), 0.45), quat: Qb,
    half: [0.5, 0.28, 0.34], axis: U, amp: 1.2 + lrng() * 0.25,
    freq: 1.0 + lrng() * 0.45, phase: lrng() * Math.PI * 2,
    color: pick(lrng, ['#ff9de2', '#ffd166', '#8affc1']),
  }));

  // gravity boost pads (zone + glowing chevrons) — positions jitter per match
  const pads = [];
  const addPad = (u0, u1, v0, v1, accel, cap, color = '#5ee7ff') => {
    pads.push({ u0, u1, v0, v1, accel, cap });
    solids.push({
      t: 'rect', collide: false,
      pos: W((u0 + u1) / 2, (v0 + v1) / 2, 0.035), quat: Qb,
      style: { kind: 'boostPad', w: u1 - u0, len: v1 - v0, color },
    });
  };
  {
    const bayC = jit(lrng, 0.4);
    addPad(-1.1 + bayC, 1.1 + bayC, 5.25, 5.8, 6.5, 8.0, '#5ee7ff');
    addPad(-1.1 + bayC, 1.1 + bayC, 6.05, 6.4, 6.5, 8.0, '#5ee7ff');
    const g = 0.45 + lrng() * 0.25;   // side gate pads shift with the gates
    addPad(-0.45 - g - 0.6, -0.45 - g + 0.65, 11.05, 11.5, 6.5, 8.0, '#8affc1');
    addPad(0.45 + g - 0.65, 0.45 + g + 0.6, 11.05, 11.5, 6.5, 8.0, '#8affc1');
    const botC = jit(lrng, 0.35);
    addPad(-0.8 + botC, 0.8 + botC, 14.45, 14.85, 6.5, 8.0, '#8affc1');
    // v3: Zone C pads (mirror Zone B) + Zone D entry / exit pads
    addPad(-0.45 - g - 0.6, -0.45 - g + 0.65, 15.65, 16.1, 6.5, 8.0, '#8affc1');
    addPad(0.45 + g - 0.65, 0.45 + g + 0.6, 15.65, 16.1, 6.5, 8.0, '#8affc1');
    addPad(-0.8 + botC, 0.8 + botC, 19.05, 19.45, 6.5, 8.0, '#8affc1');
    addPad(-1.1 + bayC, 1.1 + bayC, 20.35, 20.75, 6.5, 8.0, '#5ee7ff');
    const botD = jit(lrng, 0.35);
    addPad(-0.8 + botD, 0.8 + botD, 23.72, 24.1, 6.5, 8.0, '#8affc1');
  }

  // ------------------------------------------------------------------ Zone C — world-space switchback chute under the tail
  const tiers = [];
  const chuteMirror = lrng() < 0.5 ? 1 : -1;
  const tierPoint = (T, d) => {
    // d = distance down-slope from the tier's high end
    return {
      x: T.cx + T.lx[0] * (d - T.len / 2),
      y: T.cy + T.lx[1] * (d - T.len / 2),
    };
  };
  {
    const chMidY = (CHUTE_TOP + (RAMP_TOP - (N_TIERS - 1) * PITCH - DROP - 0.6)) / 2;
    const chHalfY = (CHUTE_TOP - (RAMP_TOP - (N_TIERS - 1) * PITCH - DROP - 0.6)) / 2;
    solids.push({ t: 'box', half: [0.45, chHalfY, ZW + 0.5], pos: [-CH - 0.45, chMidY, ZC], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
    solids.push({ t: 'box', half: [0.45, chHalfY, ZW + 0.5], pos: [CH + 0.45, chMidY, ZC], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
    solids.push({ t: 'box', half: [CH + 0.9, chHalfY, 0.45], pos: [0, chMidY, ZC - ZW - 0.45], style: { kind: 'rail', axis: 'z' }, phys: { mat: 'rail' } });
    solids.push({ t: 'box', half: [CH + 0.9, chHalfY, 0.45], pos: [0, chMidY, ZC + ZW + 0.45], style: { kind: 'glassWall', axis: 'z' }, phys: { mat: 'rail' } });

    for (let k = 0; k < N_TIERS; k++) {
      const dir = (k % 2 === 0 ? 1 : -1) * chuteMirror;
      const hy = RAMP_TOP - k * PITCH;
      const ly = hy - DROP;
      const cy = (hy + ly) / 2;
      const len = Math.hypot(SPAN, DROP);
      const ang = Math.atan2(DROP, SPAN);
      const theta = dir > 0 ? -ang : ang;
      const quat = qAxisAngle(0, 0, 1, theta);
      const lx = [dir > 0 ? Math.cos(ang) : -Math.cos(ang), -Math.sin(ang), 0];
      const nv = [-Math.sin(theta), Math.cos(theta), 0];
      const cx = -dir * (CH - 0.04 - SPAN / 2);
      tiers.push({ k, dir, hy, ly, cy, cx, len, ang, theta, quat, lx, nv });
      if (k === PIN_SEESAW_TIER) {
        // v4: 시소 저울 bridge — a hinged plank replaces this tier (tip left or right under load)
        seesawStage(gHost, {
          center: [cx, cy + 0.05, ZC], baseQuat: [0, 0, 0, 1], len: SPAN - 0.32, wid: 2 * ZW - 0.22, thick: 0.12,
          maxTiltDeg: 12, stiff: 28, damp: 6.5, bias: 1.2 * chuteMirror,
          inertia: 4.2, gEff: GRAV,
        });
        stageLabel(gHost, { pos: [CH + 0.9, cy + 0.4, ZC], text: '시소 저울', sub: 'SEESAW BRIDGE', color: '#ffd166', scale: 0.6 });
        continue;
      }
      solids.push({
        t: 'box', half: [len / 2, 0.12, ZW - 0.02], pos: [cx, cy, ZC], quat,
        style: { kind: 'ramp', dir, color: TIER_THEME[k % TIER_THEME.length] }, phys: { mat: 'surface' },
      });
      // deflector peg at mid-ramp (jittered laterally)
      solids.push({
        t: 'cyl', r: 0.19, rTop: 0.16, h: 0.8, pos: [cx, cy + 0.34, ZC + jit(lrng, 0.28)],
        style: { kind: 'peg', r: 0.19, h: 0.8, color: '#ffd166' },
        phys: { mat: 'soft', kick: 1.4, tag: 'peg', kickAxis: [0, 0, 1] },
      });
      // rotating reversal gate on alternating tiers (random direction & speed)
      if (k % 2 === 1) {
        const d = 0.92 + jit(lrng, 0.07);
        solids.push({
          t: 'box', half: [0.6, 0.24, 0.12],
          pos: [cx - lx[0] * d + nv[0] * 0.42, cy - lx[1] * d + nv[1] * 0.42, ZC], quat,
          motion: { type: 'spin', axis: [nv[0], nv[1], 0], speed: sign(lrng) * (1.3 + lrng() * 0.35) },
          style: { kind: 'spinner', color: '#ff7ad9', length: 1.2 },
          phys: { mat: 'spinner', kick: 0.5, tag: 'spinner' },
        });
      }
      // single side bumper on the wall end of each ramp (adds late deflections)
      {
        const sgn = dir > 0 ? -1 : 1;
        const d = len - 0.6;
        solids.push({
          t: 'sphere', r: 0.25, pos: [cx + lx[0] * (d - len / 2), cy + lx[1] * (d - len / 2) + 0.3, ZC + sgn * (ZW - 0.22)],
          style: { kind: 'bumper', r: 0.25, color: k % 2 ? '#5ee7ff' : '#ff5fd2' },
          phys: { mat: 'bumper', kick: 1.8, tag: 'bumper' },
        });
      }
    }
  }
  const CHUTE_BOT = RAMP_TOP - (N_TIERS - 1) * PITCH - DROP - 0.6;

  // ------------------------------------------------------------------ gravity fields on the board plane
  {
    const polA = lrng() < 0.5 ? 'attract' : 'repel';
    const polB = polA === 'attract' ? 'repel' : 'attract';
    addGravityField(gHost, {
      pos: W(jit(lrng, 0.6), 8.5 + jit(lrng, 0.3), 0.3), quat: Qb, planeNormal: N,
      radius: 1.7, polarity: polA, accel: 4.0, thickness: 0.8, phase: lrng() * 6.28,
    });
    addGravityField(gHost, {
      pos: W(jit(lrng, 0.8), 17.65 + jit(lrng, 0.35), 0.3), quat: Qb, planeNormal: N,
      radius: 1.6, polarity: polB, accel: 3.8, thickness: 0.8, phase: lrng() * 6.28,
    });
  }

  // ------------------------------------------------------------------ wormhole pairs (board → chute tiers)
  {
    const pairs = [
      { u: sign(lrng) * 2.35, v: 19.55 + jit(lrng, 0.05), tier: 0, a: '#ff5fd2', b: '#5ee7ff' },
      { u: sign(lrng) * 2.4, v: 24.05 + jit(lrng, 0.05), tier: 1, a: '#ffd166', b: '#a78bfa' },
    ];
    for (let pi = 0; pi < pairs.length; pi++) {
      const pr = pairs[pi];
      const entryPos = W(pr.u, pr.v, 0.45);
      const entryQuat = quatFacing(N, U);
      const T = tiers[pr.tier];
      const tp = tierPoint(T, 1.25);
      const exitPos = [tp.x + T.nv[0] * 0.62, tp.y + T.nv[1] * 0.62, ZC];
      const exitQuat = quatFacing(T.nv, T.lx);
      addWormhole(gHost, pi, {
        entryPos, entryQuat, entryR: 0.52, entryColor: pr.a,
        exitPos, exitQuat, exitR: 0.46, exitColor: pr.b,
        exitVel: [T.lx[0] * 2.7, T.lx[1] * 2.7, 0], cooldown: 1.35,
      });
    }
  }

  // ------------------------------------------------------------------ v4 stages (after the v3 layout draws, so the
  // pinned layoutSeeds keep their exact v3 obstacle layout)
  // (a) 셔터 에어록 at neck N2 (v 15.0–15.6). Board frame Qb: local x = u, local y = uphill (-V), local z = N.
  const GATE_V = N2.v1 - 0.08;
  shutterGateStage(gHost, {
    base: W(0, GATE_V, 0), frameQuat: Qb,
    half: [N2.gap / 2 + 0.06, 0.1, 0.62],
    closedLocal: [0, 0, 0.62], liftLocal: [0, 0, 1], liftDist: 1.35,
    closedDwell: 3.4 + lrng() * 1.0, openDwell: 1.1 + lrng() * 0.3,
    initialDwell: 2.4 + lrng() * 1.0, speed: 1.6,
    behindLocal: [0, 1, 0], queueLen: 1.45, queueNear: 0.14,
  });
  // (b) ring bumpers at the Zone A / Zone C exits (marbles bounce off or thread around them)
  ringBumper(gHost, {
    center: W(0, 10.08, 0.3), normal: N, tangent: U, ringR: 0.62, count: 6, r: 0.2, kick: 2.4,
    color: '#ff8fe0', ringColor: '#ffd166', phase: 0.3,
  });
  ringBumper(gHost, {
    center: W(0, 19.42, 0.3), normal: N, tangent: U, ringR: 0.62, count: 6, r: 0.2, kick: 2.4,
    color: '#8affc1', ringColor: '#ff7ad9', phase: 0.9,
  });
  // (c) jump pads at the Zone A / Zone D exits
  for (const [pu, pv] of [[-1.85, 10.1], [1.85, 10.1], [-1.85, 24.02], [1.85, 24.02]]) {
    const jp = W(pu, pv, 0.03);
    jumpPad(gHost, {
      pos: jp, normal: N, tangent: U, radius: 0.72, up: 1.6 + lrng() * 0.3, side: (lrng() < 0.5 ? -1 : 1) * (0.9 + lrng() * 0.3), cd: 0.9,
      color: STAGE_THEME.jump.color, glow: STAGE_THEME.jump.glow, seed: lrng(),
    });
  }
  stageLabel(gHost, { pos: W(3.05, 15.5, 1.55), text: '셔터 에어록', sub: 'TIMED FLOOD GATE', color: '#ff8a3d', scale: 0.72 });
  stageLabel(gHost, { pos: W(-2.9, 10.1, 1.5), text: '점프 패드', sub: 'KICK PADS', color: '#b388ff', scale: 0.66 });
  stageLabel(gHost, { pos: W(2.9, 19.42, 1.5), text: '링 범퍼', sub: 'BUMPER RING', color: '#ffd166', scale: 0.66 });

  // ------------------------------------------------------------------ final vortex bowl under the board tail
  const BOWL_R = 3.85, BOWL_RIM_Y = RAMP_TOP - (N_TIERS - 1) * PITCH - DROP - 0.75, BOWL_THROAT_Y = BOWL_RIM_Y - 2.3;
  const BOWL_CX = 0, BOWL_CZ = ZC;
  const BOWL_THROAT_R = 0.9;
  const bDR = BOWL_R - BOWL_THROAT_R, bDY = BOWL_RIM_Y - BOWL_THROAT_Y;
  const bowlY = (r) => BOWL_THROAT_Y + bDY * Math.pow(clamp((r - BOWL_THROAT_R) / bDR, 0, 1), 0.5);
  const bowlSlope = (r) => {
    if (r <= BOWL_THROAT_R + 1e-3) return 0;
    const u = clamp((r - BOWL_THROAT_R) / bDR, 0.03, 1);
    return (bDY * 0.5 * Math.pow(u, -0.5)) / bDR;
  };
  {
    const NSEG = 26;
    const EDGES = [0.0, 0.13, 0.36, 0.66, 1.0];
    for (let b = 0; b < EDGES.length - 1; b++) {
      const r0 = BOWL_THROAT_R + bDR * EDGES[b], r1 = BOWL_THROAT_R + bDR * EDGES[b + 1];
      const y0 = bowlY(r0), y1 = bowlY(r1);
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
          t: 'box', half: [chord / 2 + 0.04, 0.15, Wf / 2],
          pos: [BOWL_CX + rm * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, BOWL_CZ + rm * s + Nv[2] * -0.15],
          quat: qFromBasis(Uu, Nv, T),
          style: { kind: 'hidden' }, phys: { mat: 'surface' },
        });
      }
    }
    solids.push({
      t: 'shell', collide: false, pos: [BOWL_CX, 0, BOWL_CZ],
      style: { kind: 'funnelShell', rimR: BOWL_R, throatR: BOWL_THROAT_R, rimY: BOWL_RIM_Y, throatY: BOWL_THROAT_Y, exp: 0.5 },
    });
    solids.push({ t: 'torus', collide: false, pos: [BOWL_CX, BOWL_RIM_Y + 0.04, BOWL_CZ], style: { kind: 'rimRing', radius: BOWL_R + 0.03, tube: 0.07, color: '#ff7ad9' } });
    solids.push({ t: 'torus', collide: false, pos: [BOWL_CX, BOWL_THROAT_Y + 0.03, BOWL_CZ], style: { kind: 'throatRing', radius: BOWL_THROAT_R + 0.04, tube: 0.07, color: '#5ee7ff' } });
    solids.push({ t: 'disc', collide: false, pos: [BOWL_CX, BOWL_THROAT_Y - 0.05, BOWL_CZ], style: { kind: 'throatGlow', radius: BOWL_THROAT_R * 0.96 } });
    // rim wall around the bowl so dense packs never spill through the gap under the chute lip
    {
      const RSEG = 24, RIM_R = BOWL_R + 0.14, RIM_H = 0.95;
      const Wrw = ((2 * Math.PI * RIM_R) / RSEG) * 1.1;
      for (let i = 0; i < RSEG; i++) {
        const th = (i * 2 * Math.PI) / RSEG;
        const c = Math.cos(th), s = Math.sin(th);
        const T = [-s, 0, c];
        solids.push({
          t: 'box', half: [Wrw / 2, RIM_H, 0.14],
          pos: [BOWL_CX + RIM_R * c, BOWL_RIM_Y + RIM_H - 0.12, BOWL_CZ + RIM_R * s],
          quat: qFromBasis(T, [0, 1, 0], [-c, 0, -s]),
          style: { kind: 'rimWall', color: '#3fc9ff', cx: BOWL_CX, cz: BOWL_CZ, radius: RIM_R + 0.14 },
          phys: { mat: 'rail' },
        });
      }
    }
    // two orbiting vortex arms (random direction & speed)
    const bDir = sign(lrng), bSpd = 0.8 + lrng() * 0.25;
    for (const ph of [0, Math.PI]) {
      const r0 = 1.0, r1 = 2.7, h = 0.42;
      const y0 = bowlY(r0), y1 = bowlY(r1);
      const len = Math.hypot(r1 - r0, y1 - y0);
      const ur = (r1 - r0) / len, uy = (y1 - y0) / len;
      const nr = -uy, ny = ur;
      const rm = (r0 + r1) / 2, ym = (y0 + y1) / 2;
      const lp = [rm + nr * h, ym + ny * h, 0];
      const cph = Math.cos(ph), sph = Math.sin(ph);
      const baseQ = qFromBasis([ur, uy, 0], [nr, ny, 0], [0, 0, 1]);
      solids.push({
        t: 'box', half: [len / 2, 0.13, 0.17],
        pos: [BOWL_CX, 0, BOWL_CZ],
        shapePos: [lp[0] * cph + lp[2] * sph, lp[1], -lp[0] * sph + lp[2] * cph],
        shapeQuat: ph ? qMul(qAxisAngle(0, 1, 0, ph), baseQ) : baseQ,
        motion: { type: 'spin', axis: [0, 1, 0], speed: bDir * bSpd },
        style: { kind: 'spinner', color: ph ? '#ff9de2' : '#c4b5fd', length: len },
        phys: { mat: 'spinner', kick: 0.3, tag: 'spinner' },
      });
    }
    solids.push({ t: 'portal', collide: false, pos: [BOWL_CX, BOWL_THROAT_Y - 0.35, BOWL_CZ], style: { kind: 'portal', radius: 0.82, color: '#a78bfa' } });
  }
  const FIN_Y = BOWL_THROAT_Y - 0.4;

  // ------------------------------------------------------------------ helpers
  const toUV = (p) => {
    const dy = p.y - O[1], dz = p.z - O[2];
    return [p.x - O[0], dy * V[1] + dz * V[2]];
  };
  const toH = (p) => {
    const dy = p.y - O[1], dz = p.z - O[2];
    return dy * N[1] + dz * N[2];
  };
  const inBowl = (p) => {
    const r = Math.hypot(p.x - BOWL_CX, p.z - BOWL_CZ);
    return p.y < BOWL_RIM_Y + 0.05 && p.y > BOWL_THROAT_Y - 0.4 && r < BOWL_R + 0.3;
  };
  const bowlSwirl = (p, v, h, race, accel = 8, drag = 0.55, agit = 1.4) => {
    const dx = p.x - BOWL_CX, dz = p.z - BOWL_CZ;
    const r = Math.hypot(dx, dz);
    if (r < 0.05 || r > BOWL_R + 0.4) return;
    const centerFade = smoothstep(BOWL_THROAT_R, BOWL_THROAT_R + 0.85, r);
    const rimFade = 1 - smoothstep(BOWL_R - 0.6, BOWL_R, r) * 0.6;
    const tx = -dz / r, tz = dx / r;
    const vt = v.x * tx + v.z * tz;
    const k = bowlSlope(r);
    const inv = 1 / Math.sqrt(1 + k * k);
    const vOrb = Math.sqrt(GRAV * r * k * inv * inv);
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
  };
  const inChute = (p) => p.y < CHUTE_TOP && p.y > BOWL_RIM_Y + 0.05 && Math.abs(p.x) < CH + 0.3 && Math.abs(p.z - ZC) < ZW + 0.25;
  const tierAtY = (y) => clamp(Math.round((RAMP_TOP - y) / PITCH), 0, N_TIERS - 1);

  // ------------------------------------------------------------------ spawn grid in the launch bay
  const COLS = 12, COL_STEP = 0.62, ROW_STEP = 0.62;

  const course = {
    id: 'pinball',
    name: '소행성 핀볼',
    nameEn: 'Asteroid Pinball',
    emoji: '☄️',
    gravity: GRAV,
    maxTime: 260,
    maxSpeed: 14,
    watchdogTeleport: true, watchdogSec: 9,   // v5: a marble resting on a plank is rescued to the track
    bounds: { min: [-4.9, BOWL_THROAT_Y - 1.8, -3.6], max: [4.9, 4.0, BOWL_CZ + BOWL_R + 0.6] },
    center: [0, (0.4 + BOWL_THROAT_Y) / 2, V[2] * MID_V],
    view: { fitW: 9.8, fitH: (0.9 - BOWL_THROAT_Y) + 0.8, center: [0, (0.4 + BOWL_THROAT_Y) / 2, V[2] * MID_V], tilt: BETA },
    camera: {
      follow(p) {
        const d = 8.6, up = -1.4, look = 1.5;
        return {
          pos: [p.x + N[0] * d + V[0] * up, p.y + N[1] * d + V[1] * up, p.z + N[2] * d + V[2] * up],
          target: [p.x + V[0] * look, p.y + V[1] * look, p.z + V[2] * look],
        };
      },
      orbit: { target: [0, (0.4 + BOWL_THROAT_Y) / 2, V[2] * MID_V], azimuth: 0.32, elevation: 0.18 },
      top: { pos: [0, -10, 26], target: [0, (0.4 + BOWL_THROAT_Y) / 2, V[2] * MID_V] },
    },
    solids, pads, pegs, spinners, tiers,
    gravityFields, wormholes,
    updaters: gHost.updaters, jumpPads: gHost.jumpPads, tickers: gHost.tickers,
    held(p) {
      for (let i = 0; i < gHost.heldChecks.length; i++) if (gHost.heldChecks[i](p)) return true;
      return false;
    },
    bowl: { rimR: BOWL_R, rimY: BOWL_RIM_Y, throatR: BOWL_THROAT_R, throatY: BOWL_THROAT_Y, cx: BOWL_CX, cz: BOWL_CZ },
    spawn(i, n, weight, rng, idle) {
      const cols = Math.min(COLS, n);
      const slot = slotOrder(course, i, n, rng, idle);
      const r = Math.floor(slot / cols);
      const c = slot % cols;
      const inRow = Math.min(cols, n - r * cols);
      const rowStart = -((inRow - 1) * COL_STEP) / 2;
      let u = rowStart + c * COL_STEP;
      let v = 0.72 + r * ROW_STEP;
      if (!idle) { u += (rng() - 0.5) * 0.03; v += (rng() - 0.5) * 0.03; }
      u = clamp(u, -(HALF_U - 0.35), HALF_U - 0.35);
      const pos = W(u, v, 0.305);
      let vel = [0, 0, 0];
      if (!idle) {
        const wf = clamp(1 + 0.09 * (weight - 1), 0.8, 1.5);
        const vd = (0.55 + rng() * 1.2) * wf;
        const vs = (rng() - 0.5) * 0.9;
        vel = [U[0] * vs + V[0] * vd, U[1] * vs + V[1] * vd, U[2] * vs + V[2] * vd];
      }
      return { pos, vel };
    },
    forces(ball, h, race) {
      const p = ball.body.position;
      const vel = ball.body.velocity;
      if (p.y > BOWL_RIM_Y + 0.05 && vel.y > 3.8) vel.y = 3.8;
      if (inBowl(p)) { bowlSwirl(p, vel, h, race, 6.5, 1.5, 1.4); return; }
      const [u, v] = toUV(p);
      const hh = toH(p);
      // keep marbles hugging the tilted board (no launch-offs from spinner / bumper pinches)
      const vh = vel.x * N[0] + vel.y * N[1] + vel.z * N[2];
      if (vh > 0.35) {
        const ex = vh - 0.35;
        vel.x -= N[0] * ex; vel.y -= N[1] * ex; vel.z -= N[2] * ex;
      }
      if (v < 0 || v > V_END + 0.5) return;
      // zone boost pads
      if (Math.abs(hh) < 0.8) {
        const sp2 = vel.x * vel.x + vel.y * vel.y + vel.z * vel.z;
        for (let i = 0; i < pads.length; i++) {
          const pd = pads[i];
          if (u >= pd.u0 && u <= pd.u1 && v >= pd.v0 && v <= pd.v1) {
            const vd = vel.x * V[0] + vel.y * V[1] + vel.z * V[2];
            if (vd < pd.cap && sp2 < 64) {
              const a = pd.accel * h;
              vel.x += V[0] * a; vel.y += V[1] * a; vel.z += V[2] * a;
              ball.boostFlag = true;
            }
          }
        }
      }
      // switchback chute (world-space): small downhill assist so marbles never dither on a lip
      if (inChute(p)) {
        const k = tierAtY(p.y);
        const T = tiers[k];
        if (T && Math.abs(p.y - T.cy) < 1.1) {
          const vd = vel.x * T.lx[0] + vel.y * T.lx[1];
          if (vd < 1.6) { vel.x += T.lx[0] * 2.6 * h; vel.y += T.lx[1] * 2.6 * h; }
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
      if (inBowl(p)) {
        const dx = p.x - BOWL_CX, dz = p.z - BOWL_CZ;
        const r = Math.hypot(dx, dz) || 1;
        const tx = -dz / r, tz = dx / r;
        v.x += tx * 1.1 - (dx / r) * (2.3 + attempt * 0.7);
        v.z += tz * 1.1 - (dz / r) * (2.3 + attempt * 0.7);
        v.y -= 1.2;
        if (desperate && attempt >= 3) { p.x *= 0.8; p.z = BOWL_CZ + dz * 0.8; v.y -= 1.4; }
        return;
      }
      const [u, vv] = toUV(p);
      if (inChute(p)) {
        const k = tierAtY(p.y);
        const T = tiers[k];
        const push = 2.2 + attempt * 0.8;
        const side = p.z > ZC + 0.05 ? -1 : p.z < ZC - 0.05 ? 1 : (rng() < 0.5 ? -1 : 1);
        v.x += T.lx[0] * push; v.y += T.lx[1] * push - 0.6; v.z += side * (1.8 + attempt * 0.5);
        if (desperate && attempt >= 3) {
          p.set(T.cx + T.lx[0] * 0.4, T.cy + 0.35, ZC + side * 0.6);
          v.set(T.lx[0] * 1.8, T.lx[1] * 1.8, 0);
        }
        return;
      }
      const push = 2.2 + attempt * 0.8;
      const side = (rng() - 0.5) * (1.6 + attempt * 0.4);
      v.x += V[0] * push + U[0] * side;
      v.y += V[1] * push;
      v.z += V[2] * push;
      if (desperate && attempt >= 4) {
        // deep rescue: the marble is wedged in a pocket (splitter notch + boost pad) — drop it
        // at the mouth of the next funnel neck so it rejoins the regular flow
        const nk = [N1, N2, N3, N4].find((n) => n.v0 > vv + 0.5);
        const nvDrop = nk ? nk.v0 + 0.22 : Math.min(V_END - 0.6, vv + 2.4);
        const q = W(0, nvDrop, 0.45);
        p.set(q[0], q[1], q[2]);
        v.set(V[0] * 1.6, V[1] * 1.6, V[2] * 1.6);
        return;
      }
      if (desperate && attempt >= 3) {
        const nu = clamp(u * 0.6, -(HALF_U - 0.5), HALF_U - 0.5);
        const nv = clamp(vv + 0.6, 0.9, V_END - 0.5);
        const q = W(nu, nv, 0.45);
        p.set(q[0], q[1], q[2]);
        v.set(V[0] * 1.5, V[1] * 1.5, V[2] * 1.5);
      }
    },
    rescue(ball, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rnd = (race && race.rng) || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      if (p.y < BOWL_THROAT_Y - 0.2) {
        p.set(BOWL_CX + (rnd() - 0.5) * 0.3, BOWL_THROAT_Y - 0.5, BOWL_CZ + (rnd() - 0.5) * 0.3);
        v.set(0, -2.2, 0);
        return;
      }
      if (p.y < BOWL_RIM_Y + 0.15) {
        const th = Math.atan2(p.z - BOWL_CZ, p.x - BOWL_CX);
        const rr = 2.5;
        p.set(BOWL_CX + Math.cos(th) * rr, bowlY(rr) + 0.4, BOWL_CZ + Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
        return;
      }
      const [u, vv] = toUV(p);
      if (inChute(p) || p.y < CHUTE_TOP) {
        const k = tierAtY(Math.min(p.y, CHUTE_TOP - 0.1));
        const T = tiers[k];
        p.set(T.cx, T.cy + 0.4, ZC);
        v.set(T.lx[0] * 1.6, T.lx[1] * 1.6, 0);
        return;
      }
      const nu = clamp(u % 6, -2.5, 2.5), nv = clamp(vv - 0.4, 0.9, V_END - 0.4);
      const q = W(nu, nv, 0.5);
      p.set(q[0], q[1], q[2]);
      v.set(V[0] * 1.6, V[1] * 1.6, V[2] * 1.6);
    },
    finish(p) {
      return p.y < FIN_Y && Math.hypot(p.x - BOWL_CX, p.z - BOWL_CZ) < 2.2;
    },
    progress(p) {
      const total = V_END + (RAMP_TOP - BOWL_THROAT_Y);
      if (inChute(p) || p.y <= BOWL_RIM_Y + 0.25) {
        return clamp((V_END + (V[1] * V_END - p.y)) / total, 0, 1);
      }
      const [, v] = toUV(p);
      return clamp(v / total, 0, 1);
    },
  };
  return course;
}

// rotate a vector by a quaternion (helper for world-space spin axes)
function qRotV(q, v) {
  const [x, y, z, w] = q;
  const [vx, vy, vz] = v;
  const ix = w * vx + y * vz - z * vy;
  const iy = w * vy + z * vx - x * vz;
  const iz = w * vz + x * vy - y * vx;
  const iw = -x * vx - y * vy - z * vz;
  return [
    ix * w + iw * -x + iy * -z - iz * -y,
    iy * w + iw * -y + iz * -x - ix * -z,
    iz * w + iw * -z + ix * -y - iy * -x,
  ];
}
