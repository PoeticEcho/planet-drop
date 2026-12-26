// Course 1 — 은하 깔때기 v4 (Galaxy Funnel)
// A stage relay instead of a 20-tier zigzag chute:
//   상단 와이드 깔때기 (swirl well + comet arms + bumpers)
//   → 셔터 에어록 (timed guillotine gate: queue, then “우르르!” flood)
//   → 갈림길 듀얼 루트 (tent splitter → cyan 고속 위험 루트 [boost + sweeper] vs magenta 우회 변수 루트 [3날 바람개비 + 범퍼 클러스터])
//   → 시소 저울 다리 (load-driven tilting plank, spring restore ±22° — two streams, one balance)
//   → 중간 소용돌이 보울 (checkpoint swirl + orbit arms + bumpers)
//   → 우주 물레방아 (ring chamber + 4/5-paddle scoop wheel, direction/speed randomized)
//   → 점프 패드 아레나 (swirl saucer + 4 kick pads + 2 ring bumpers)
//   → V자 모래시계 슈트 (V funnel → bounce roof → goal)
//   → 피날레 골인 깔때기 (final vortex bowl → warp portal)
// v2 gimmicks kept & re-seeded: gravity fields (attract / repel), 2 wormhole pairs, 3-blade windmill,
// sweeper block, bumper discs. Every stage is re-modulated by layoutSeed (directions, timing, side,
// stiffness, colors, phases) so no two matches play the same.
import { qFromBasis, qAxisAngle, qMul, qRotate, clamp } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';
import {
  layoutRng, jit, sign, pick, quatFacing, addGravityField, addWormhole,
  bladeSpinnerSolid, sweeperSolid, bumperDiscSolid,
} from './gimmicks.js';
import { makeWell, addWellRim, addWellBumpers, addWellArms, wellSwirl } from './wells.js';
import {
  ensureHost, qConj, seesawStage, shutterGateStage, paddleWheelStage, jumpPad, ringBumper,
  vHopper, stageLabel, addBox, STAGE_THEME,
} from './stages.js';

export function buildFunnelCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('funnel', layoutSeed);
  const GRAV = 7;
  const host = ensureHost({ solids: [], gravityFields: [], wormholes: [] });
  const solids = host.solids;
  const addAt = (q, v, base) => { const r = qRotate(q, v); return [base[0] + r[0], base[1] + r[1], base[2] + r[2]]; };

  // ================================================================ 1) 상단 와이드 깔때기
  const upper = makeWell({
    rimR: 4.6, rimY: 8.0, throatR: 0.8, throatY: 3.7, exp: 0.4,
    nseg: 28, edges: [0.0, 0.085, 0.23, 0.46, 0.72, 1.0], gravity: GRAV,
  });
  addWellRim(upper, { ringRadius: upper.rimR + 0.12, ringY: upper.rimY, wallH: 1.12, nseg: 28 });
  const upperBumpers = addWellBumpers(upper, [
    [3.45, 25], [3.4, 115], [3.48, 205], [3.42, 295],
    [2.78, 68], [2.74, 158], [2.8, 248], [2.76, 338],
    [2.05, 40], [2.0, 130], [2.08, 220], [2.02, 310],
  ], 0.4, lrng);
  addWellArms(upper, [
    { r0: 2.5, r1: 3.95, h: 0.5, speed: sign(lrng) * (0.8 + lrng() * 0.3), color: pick(lrng, ['#5ee7ff', '#8affc1', '#a78bfa']), phase: lrng() * Math.PI * 2 },
    { r0: 1.75, r1: 3.0, h: 0.5, speed: sign(lrng) * (1.0 + lrng() * 0.4), color: pick(lrng, ['#ff7ad9', '#ffb347', '#ffd166']), phase: lrng() * Math.PI * 2 },
    { r0: 1.05, r1: 2.0, h: 0.5, speed: sign(lrng) * (1.35 + lrng() * 0.4), color: pick(lrng, ['#ffd166', '#5ee7ff', '#ff7ad9']), phase: lrng() * Math.PI * 2 },
  ]);

  // ================================================================ 2) 셔터 에어록 (timed airlock ramp)
  const AIR_TOP_X = -2.6, AIR_BOT_X = 2.9, AIR_TOP_Y = 3.02, AIR_BOT_Y = 2.10;
  const airLen = Math.hypot(AIR_BOT_X - AIR_TOP_X, AIR_TOP_Y - AIR_BOT_Y);
  const airAng = Math.atan2(AIR_TOP_Y - AIR_BOT_Y, AIR_BOT_X - AIR_TOP_X);
  const airC = [(AIR_TOP_X + AIR_BOT_X) / 2, (AIR_TOP_Y + AIR_BOT_Y) / 2, 0];
  const airQ = qAxisAngle(0, 0, 1, -airAng);
  const airQi = qConj(airQ);
  const AIR_Z = 1.38;
  const airDown = qRotate(airQ, [1, 0, 0]);     // downhill unit vector (toward +x)
  addBox(host, [airLen / 2, 0.12, AIR_Z], airC, airQ, { kind: 'ramp', color: STAGE_THEME.shutter.color }, { mat: 'surface' });
  for (const s of [-1, 1]) {
    addBox(host, [airLen / 2 + 0.08, 0.46, 0.09], addAt(airQ, [0, 0.34, s * (AIR_Z + 0.08)], airC), airQ, { kind: 'rail', color: '#ffb37a' }, { mat: 'rail' });
  }
  addBox(host, [0.12, 0.52, AIR_Z + 0.16], addAt(airQ, [-airLen / 2 - 0.1, 0.42, 0], airC), airQ, { kind: 'rail', color: '#ffd166' }, { mat: 'rail' });
  const gateD = 3.85 + jit(lrng, 0.15);           // down-slope distance from the ramp's top end
  const airGate = shutterGateStage(host, {
    base: airC, frameQuat: airQ,
    half: [0.13, 0.78, AIR_Z + 0.06],
    closedLocal: [-airLen / 2 + gateD, 0.12 + 0.78 - 0.04, 0],
    liftLocal: [0, 1, 0], liftDist: 1.25,
    // v5: no long opening hold — a short rhythmic airlock (≈4.5–6 s full cycle) that lets a small
    // burst through every beat, so the whole pack flows down together and keeps swapping places.
    closedDwell: 2.3 + lrng() * 1.2, openDwell: 1.15 + lrng() * 0.45,
    initialDwell: 0.9 + lrng() * 0.5, speed: 1.85, behindLocal: [-1, 0, 0], queueLen: 5.2,
    color: STAGE_THEME.shutter.color, glow: STAGE_THEME.shutter.glow,
  });

  // ================================================================ 3) 갈림길 듀얼 루트 (tent splitter + two lanes)
  const LANE_TOP_X = 4.55, LANE_BOT_X = -2.6, LANE_TOP_Y = 0.35, LANE_BOT_Y = -0.75;
  const laneLen = Math.hypot(LANE_TOP_X - LANE_BOT_X, LANE_TOP_Y - LANE_BOT_Y);
  const laneAng = Math.atan2(LANE_TOP_Y - LANE_BOT_Y, LANE_TOP_X - LANE_BOT_X);
  const laneC = [(LANE_TOP_X + LANE_BOT_X) / 2, (LANE_TOP_Y + LANE_BOT_Y) / 2, 0];
  const laneQ = qAxisAngle(0, 0, 1, laneAng);     // local +x = uphill (+x world), local y = lane normal
  const laneQi = qConj(laneQ);
  const LANE_ZC = 1.45, LANE_HZ = 1.2;
  const fastSide = sign(lrng);                    // +1 → +z lane is the fast risky route, -1 → -z lane
  const laneN = qRotate(laneQ, [0, 1, 0]);
  const laneDown = qRotate(laneQ, [-1, 0, 0]);    // downhill unit vector (toward -x)
  const laneSurf = (x, s, lift = 0) => {
    const xl = laneLen / 2 - (LANE_TOP_X - x);
    return addAt(laneQ, [xl, 0.12 + lift, s * LANE_ZC], laneC);
  };
  for (const s of [-1, 1]) {
    const fast = s === fastSide;
    addBox(host, [laneLen / 2, 0.12, LANE_HZ], [laneC[0], laneC[1], s * LANE_ZC], laneQ,
      { kind: 'ramp', color: fast ? STAGE_THEME.splitFast.color : STAGE_THEME.splitVar.color }, { mat: 'surface' });
    // outer wall
    // outer wall — tall enough that a 100-marble pile-up can't squeeze a marble over it
    addBox(host, [laneLen / 2 - 0.75, 1.15, 0.09], addAt(laneQ, [0.75, 1.13, s * (LANE_ZC + LANE_HZ + 0.08)], [laneC[0], laneC[1], 0]), laneQ,
      { kind: 'rail', color: fast ? '#9ff3ff' : '#ffb0ea' }, { mat: 'rail' });
  }
  // centre divider (block from floor to 0.9 above) + neon top edges
  addBox(host, [laneLen / 2 - 0.75, 0.42, 0.50], addAt(laneQ, [0.75, 0.42, 0], [laneC[0], laneC[1], 0]), laneQ, { kind: 'ramp', color: '#22305c' }, { mat: 'rail' });
  addBox(host, [laneLen / 2 - 0.75, 0.05, 0.05], addAt(laneQ, [0.75, 0.88, 0.50], [laneC[0], laneC[1], 0]), laneQ, { kind: 'railEdge', color: '#ff5fd2' }, null);
  addBox(host, [laneLen / 2 - 0.75, 0.05, 0.05], addAt(laneQ, [0.75, 0.88, -0.50], [laneC[0], laneC[1], 0]), laneQ, { kind: 'railEdge', color: '#5ee7ff' }, null);
  // top end / roof back wall (also stops marbles rolling off the splitter roof's far end)
  addBox(host, [0.16, 2.1, 2.8], [4.7, 2.3, 0], null, { kind: 'rail', color: '#ffd166' }, { mat: 'rail' });
  // tent splitter roof (under the airlock exit): ridge along x → slides marbles to z = ±1.62
  {
    const roofAng = (19.5 * Math.PI) / 180;
    const ry = 1.70, rx = 3.75, rHalf = 1.05;
    const slopeLen = 1.62 / Math.cos(roofAng);
    for (const s of [-1, 1]) {
      addBox(host, [rHalf, 0.09, slopeLen / 2], [rx, ry - (1.62 * Math.tan(roofAng)) / 2, s * 0.81], qAxisAngle(1, 0, 0, s * roofAng),
        { kind: 'ramp', color: '#f4efff' }, { mat: 'surface' });
    }
  }

  // ---- lane obstacles (role-based: fast = 시안, variable = 마젠타)
  const fastZ = fastSide * LANE_ZC, varZ = -fastSide * LANE_ZC;
  const boostStrips = [];
  for (const d of [1.05, 3.95, 5.6]) {
    const x = LANE_TOP_X - d - 0.5;
    boostStrips.push([d, d + 1.05]);
    solids.push({
      t: 'rect', collide: false, pos: laneSurf(x + 0.5, fastSide, 0.03), quat: quatFacing(laneN, [0, 0, 1]),
      style: { kind: 'boostStrip', w: LANE_HZ * 2 - 0.1, len: 1.1, color: STAGE_THEME.splitFast.color },
    });
  }
  // fast lane narrow slalom: alternating wall-attached deflector pegs (no pinch pockets)
  {
    const pegDs = [1.25, 2.45, 3.65, 4.85, 6.0];
    for (let i = 0; i < pegDs.length; i++) {
      const d = pegDs[i] + jit(lrng, 0.15);
      const pos = laneSurf(LANE_TOP_X - d, fastSide, 0.3);
      pos[2] += (i % 2 ? -1 : 1) * fastSide * (LANE_HZ - 0.1);
      solids.push({
        t: 'cyl', r: 0.26, h: 0.9, pos, quat: laneQ,
        style: { kind: 'peg', r: 0.26, h: 0.9, color: '#5ee7ff' },
        phys: { mat: 'soft', kick: 1.5, tag: 'peg', kickAxis: [0, 0, 1] },
      });
    }
  }
  // fast lane glowing bumper disc
  {
    const p = laneSurf(LANE_TOP_X - (4.9 + jit(lrng, 0.2)), fastSide, 0.2);
    p[2] -= fastSide * 1.08;
    solids.push(bumperDiscSolid({ pos: p, quat: laneQ, r: 0.33, h: 0.4, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }
  // variable lane: wall-attached bouncing disc mid-lane (the old centered windmill could pin marbles)
  {
    const p = laneSurf(LANE_TOP_X - (2.75 + jit(lrng, 0.2)), -fastSide, 0.2);
    p[2] += -fastSide * 1.02;
    solids.push(bumperDiscSolid({ pos: p, quat: laneQ, r: 0.34, h: 0.42, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }
  // variable lane: bumper cluster (zig-zag across the lane)
  for (const [d, lat] of [[1.35, 1.1], [2.05, -1.1], [3.35, 1.1], [4.05, -1.1], [4.75, 1.07]]) {
    const pos = laneSurf(LANE_TOP_X - d + jit(lrng, 0.1), -fastSide, 0.24);
    pos[2] += lat * (lrng() < 0.5 ? 1 : -1);
    solids.push({ t: 'sphere', r: 0.26, pos, style: { kind: 'bumper', r: 0.26, color: '#ff5fd2' }, phys: { mat: 'bumper', kick: 1.9, tag: 'bumper' } });
  }
  // variable lane bumper disc
  {
    const p = laneSurf(LANE_TOP_X - (2.2 + jit(lrng, 0.25)), -fastSide, 0.2);
    p[2] += fastSide * 1.08;
    solids.push(bumperDiscSolid({ pos: p, quat: laneQ, r: 0.34, h: 0.42, color: pick(lrng, ['#ffd166', '#8affc1', '#ff7ad9']) }));
  }

  // ---- 연결 바운스 슈트: the two lanes merge (converging walls) and slide down a 2-tier Z (only 2 ramps in a row)
  const Z_RAMPS = [];
  {
    const zHalf = 3.25;   // spans the whole lane width (+ margin) so fast lane exits land on the connector
    const defs = [
      // v5: both Z ramps sit 0.65 lower than v4 so the lane deck above leaves ≥0.74 clearance
      // (ball ⌀0.6) over the whole first ramp — no more wedge under the lane lip at the junction.
      { xh: -3.2, yh: -1.60, xl: 0.8, yl: -2.47, color: '#5ee7ff' },
      { xh: 2.8, yh: -3.00, xl: -3.0, yl: -4.20, color: '#ff5fd2' },
    ];
    for (let k = 0; k < defs.length; k++) {
      const df = defs[k];
      const dir = df.xl > df.xh ? 1 : -1;
      const span = Math.abs(df.xl - df.xh), drop = df.yh - df.yl;
      const len = Math.hypot(span, drop), ang = Math.atan2(drop, span);
      const cx = (df.xh + df.xl) / 2, cy = (df.yh + df.yl) / 2;
      const theta = dir > 0 ? -ang : ang;
      const q = qAxisAngle(0, 0, 1, theta);
      const lx = [dir > 0 ? Math.cos(ang) : -Math.cos(ang), -Math.sin(ang), 0];
      const nv = [-Math.sin(theta), Math.cos(theta), 0];
      addBox(host, [len / 2, 0.12, zHalf], [cx, cy, 0], q, { kind: 'ramp', color: df.color }, { mat: 'surface' });
      // rails: the first ramp's side rails stop short of its lip so a marble rolling back on ramp 1
      // has full clearance underneath (no wedge pocket at the U-turn)
      for (const s of [-1, 1]) addBox(host, [len / 2 + 0.05 - (k === 0 ? 0.3 : 0), 0.5, 0.09], [cx + nv[0] * 0.4 - (k === 0 ? 0.3 * dir : 0), cy + nv[1] * 0.4, s * (zHalf + 0.08)], q, { kind: 'rail', color: df.color }, { mat: 'rail' });
      // bounce wall at the ramp's high end (marbles arriving from uphill turn around and roll down);
      // tall enough to catch fast lane exits that bounce up in 100-marble crowds
      addBox(host, [0.1, 1.25, zHalf + 0.32], [df.xh - dir * 0.14, df.yh + 0.85, 0], null, { kind: 'rail', color: df.color }, { mat: 'rail' });
      // deflector peg mid-ramp
      const d = span * (0.45 + 0.1 * (lrng() - 0.5));
      const px = df.xh + lx[0] * d, py = df.yh + lx[1] * d;
      solids.push({ t: 'cyl', r: 0.19, h: 0.85, pos: [px + nv[0] * 0.36, py + nv[1] * 0.36, jit(lrng, 0.35)], style: { kind: 'peg', r: 0.19, h: 0.85, color: '#ffd166' }, phys: { mat: 'soft', kick: 1.6, tag: 'peg', kickAxis: [0, 0, 1] } });
      // side bumpers near the low end
      for (const s of [-1, 1]) {
        const dd = span - 0.55;
        solids.push({ t: 'sphere', r: 0.26, pos: [df.xh + lx[0] * dd + nv[0] * 0.3, df.yh + lx[1] * dd + nv[1] * 0.3, s * (zHalf - 0.18)], style: { kind: 'bumper', r: 0.26, color: '#5ee7ff' }, phys: { mat: 'bumper', kick: 1.8, tag: 'bumper' } });
      }
      Z_RAMPS.push({ xh: df.xh, yh: df.yh, xl: df.xl, yl: df.yl, lx, nv, cx, cy });
    }
  }

  // ================================================================ 4) 시소 저울 다리 (seesaw balance bridge)
  const SEE_X = -3.5, SEE_Y = -4.6;
  const seeQ = qFromBasis([0, 0, -1], [0, 1, 0], [1, 0, 0]);   // local x = -z (long axis), local z = +x (hinge)
  const seeStiff = 30 + lrng() * 10;
  const seeBias = sign(lrng) * (1.0 + lrng() * 2.4);
  const seesaw = seesawStage(host, {
    center: [SEE_X, SEE_Y, 0], baseQuat: seeQ, len: 5.4, wid: 1.45, thick: 0.12,
    maxTiltDeg: 19 + lrng() * 2, stiff: seeStiff, damp: 6.5 + lrng() * 2, bias: seeBias, maxOmega: 0.95,
    inertia: 6.0, gEff: GRAV, color: STAGE_THEME.seesaw.color, glow: STAGE_THEME.seesaw.glow,
  });
  // back catch wall behind the seesaw (overshoot bounces back onto the plank)
  addBox(host, [0.1, 0.7, 2.95], [-4.58, SEE_Y + 0.5, 0], null, { kind: 'rail', color: '#ffb347' }, { mat: 'rail' });
  // tall glass backstop behind the connector (barely visible, catches any marble flung past the Z ramps)
  addBox(host, [0.12, 4.0, 5.2], [-4.9, -0.4, 0], null, { kind: 'glassWall', axis: 'x' }, { mat: 'rail' });
  // side catch fences around the airlock → lanes → Z-ramp section: a 100-marble pile can squeeze a
  // marble over the lane walls; the fences bounce it back into the course instead of out of bounds
  for (const s of [-1, 1]) {
    addBox(host, [4.95, 3.9, 0.1], [-0.05, -0.4, s * 4.2], null, { kind: 'hidden', fence: 'z', side: s }, { mat: 'rail' });
  }

  // ================================================================ 5) 중간 소용돌이 보울 (checkpoint)
  const MID_RIM = -5.8;
  const MID = makeWell({
    cx: -3.5, cz: 0, rimR: 4.4, rimY: MID_RIM, throatR: 0.9, throatY: MID_RIM - 4.0, exp: 0.5,
    nseg: 28, edges: [0.0, 0.13, 0.36, 0.66, 1.0], gravity: GRAV,
  });
  addWellRim(MID, { ringRadius: MID.rimR + 0.12, ringY: MID.rimY, wallH: 2.2, nseg: 28, wallColor: '#3fc9ff', ringColor: '#5ee7ff', rimGlow: '#ffd166', throatGlow: '#ffd166' });
  // v5: the Z connector passes over the mid bowl's +x rim. Shorten just the rim-wall boxes that
  // would poke through the lower Z ramp so nothing rises out of the ramp surface (no snag wall).
  {
    const R1 = Z_RAMPS[1];
    for (const s of MID.solids) {
      if (!s.style || s.style.kind !== 'rimWall' || s.style.cx !== MID.cx) continue;
      const x = s.pos[0], z = s.pos[2];
      if (x < R1.xl - 0.2 || x > R1.xh + 0.2 || Math.abs(z) > 3.55) continue;
      const rampY = R1.yh + (R1.yl - R1.yh) * ((x - R1.xh) / (R1.xl - R1.xh));
      const bottom = s.pos[1] - s.half[1];
      const limit = rampY - 0.5;
      if (limit < bottom + 0.3) continue;
      if (bottom + s.half[1] * 2 > limit) {
        s.half[1] = (limit - bottom) / 2;
        s.pos[1] = (limit + bottom) / 2;
        s.style = { kind: 'hidden' };   // keep physics, hide the trimmed stub from the glass-cylinder view
      }
    }
  }
  addWellArms(MID, [
    { r0: 1.15, r1: 2.55, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#5ee7ff', kick: 0.32, phase: 0 },
    { r0: 1.15, r1: 2.55, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#ffd166', kick: 0.32, phase: Math.PI },
  ]);
  addWellBumpers(MID, [[2.75, 35], [2.72, 155], [2.78, 275]], 0.34, lrng);

  // ================================================================ 6) 입구 호퍼 + 우주 물레방아 (scoop wheel)
  const HOP_RIM = MID.throatY + 0.08;
  const HOP = makeWell({
    cx: -3.5, cz: 0, rimR: 1.32, rimY: HOP_RIM, throatR: 0.6, throatY: HOP_RIM - 0.76, exp: 0.6,
    nseg: 18, edges: [0.0, 0.34, 0.68, 1.0], gravity: GRAV,
  });
  const WHEEL_CX = -3.5, WHEEL_CY = HOP.throatY - 1.64;
  const wheelDir = sign(lrng);
  const wheelArms = lrng() < 0.55 ? 5 : 4;
  const wheelSpeed = wheelDir * (0.70 + lrng() * 0.16);   // ~7.5–9 s per turn: brisk and clearly visible
  const wheelExitAngle = wheelDir > 0 ? 0 : 180;
  const wheel = paddleWheelStage(host, {
    center: [WHEEL_CX, WHEEL_CY, 0], wallR: 1.62, hubR: 0.42, tipR: 1.5, thick: 0.08, depth: 1.9, arms: wheelArms, speed: wheelSpeed,
    entranceAngle: 90, entranceHalf: 32, exitAngle: wheelExitAngle, exitHalf: 40,
    color: STAGE_THEME.wheel.color, glow: STAGE_THEME.wheel.glow,
  });
  const WH_R = 2.15;

  // ================================================================ 7) 점프 패드 아레나 (swirl saucer + kick pads + ring bumpers)
  const ACX = WHEEL_CX - wheelDir * 1.055;   // arena / hourglass / finale sit under the wheel's exit side
  const ARENA_RIM = WHEEL_CY - 1.93;
  const ARENA = makeWell({
    cx: ACX, cz: 0, rimR: 3.4, rimY: ARENA_RIM, throatR: 0.72, throatY: ARENA_RIM - 2.6, exp: 0.5,
    nseg: 24, edges: [0.0, 0.12, 0.32, 0.6, 1.0], gravity: GRAV,
  });
  addWellRim(ARENA, { ringRadius: ARENA.rimR + 0.12, ringY: ARENA.rimY, wallH: 2.1, nseg: 24, wallColor: '#6d5bd0', ringColor: '#b388ff', rimGlow: '#ffffff', throatGlow: '#b388ff' });
  addWellArms(ARENA, [
    { r0: 1.1, r1: 2.45, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#b388ff', kick: 0.32, phase: 0 },
    { r0: 1.1, r1: 2.45, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#ece8ff', kick: 0.32, phase: Math.PI },
  ]);
  addWellBumpers(ARENA, [[2.62, 60], [2.6, 190], [2.66, 310]], 0.32, lrng);
  // oscillating sweeper block across the arena slope (wide bowl — no wall pinch)
  {
    const swDeg = lrng() * 360;
    const pt = ARENA.pointAt(2.55, (swDeg * Math.PI) / 180, 0.42);
    solids.push(sweeperSolid({
      pos: pt.pos, quat: quatFacing(pt.normal, pt.tangent), half: [0.32, 0.3, 0.5],
      axis: pt.tangent, amp: 0.95 + lrng() * 0.2, freq: 1.1 + lrng() * 0.5, phase: lrng() * Math.PI * 2,
      color: pick(lrng, ['#ff9de2', '#ffd166', '#8affc1']),
    }));
  }
  {
    const baseAng = lrng() * 360;
    for (let i = 0; i < 4; i++) {
      const a = (baseAng + i * 90 + jit(lrng, 16)) * Math.PI / 180;
      const r = 1.2 + lrng() * 0.75;
      const pt = ARENA.pointAt(r, a, 0.04);
      jumpPad(host, {
        pos: pt.pos, normal: pt.normal, tangent: pt.tangent, radius: 0.78,
        // v5: softer kick — a smooth hop that lands back in the bowl instead of a skyward launch
        up: 2.5 + lrng() * 0.5, side: (lrng() < 0.5 ? -1 : 1) * (1.25 + lrng() * 0.4), cd: 0.9,
        color: STAGE_THEME.jump.color, glow: STAGE_THEME.jump.glow, seed: lrng(),
      });
    }
    for (let i = 0; i < 2; i++) {
      const a = (baseAng + 45 + i * 180 + jit(lrng, 30)) * Math.PI / 180;
      const r = 2.15 + lrng() * 0.4;
      const pt = ARENA.pointAt(r, a, 0.38);
      ringBumper(host, {
        center: pt.pos, normal: pt.normal, tangent: pt.tangent, ringR: 0.8, count: 6, r: 0.24, kick: 2.0,
        color: '#ff8fe0', ringColor: '#ffd166', phase: lrng() * Math.PI * 2,
      });
    }
  }

  // ================================================================ 8) V자 모래시계 슈트 (V funnel + bounce roof)
  const HG = { cx: ACX, yTop: ARENA.throatY - 0.20, yThroat: ARENA.throatY - 1.30, yStair: ARENA.throatY - 1.9, yRoof: ARENA.throatY - 2.50, yRoofEdge: ARENA.throatY - 3.25 };
  vHopper(host, {
    cx: HG.cx, yTop: HG.yTop, yThroat: HG.yThroat, halfTop: 2.45, halfGap: 0.5, depthHalf: 1.05,
    thick: 0.12, color: STAGE_THEME.hourglass.color, glow: STAGE_THEME.hourglass.glow, wallH: 0.5,
  });
  {
    // hourglass lower bulb: a rounded bounce bar at the apex (no flat ridge a marble could balance on) + two spill plates
    const bx = HG.cx + jit(lrng, 0.16);
    solids.push({
      t: 'cyl', r: 0.2, h: 2.1, pos: [bx, HG.yRoof, 0], quat: qAxisAngle(1, 0, 0, Math.PI / 2),
      style: { kind: 'bumper', r: 0.2, color: STAGE_THEME.hourglass.glow }, phys: { mat: 'bumper', kick: 1.1, tag: 'bumper' },
    });
    const x0 = 0.16, y0 = HG.yRoof - 0.06;
    const dx = 2.35, dy = HG.yRoofEdge - y0;
    const sl = Math.hypot(dx, dy);
    const ang = Math.atan2(-dy, dx);
    for (const s of [-1, 1]) {
      addBox(host, [sl / 2, 0.08, 1.05], [bx + s * (x0 + dx / 2), y0 + dy / 2, 0], qAxisAngle(0, 0, 1, -s * ang),
        { kind: 'ramp', color: STAGE_THEME.hourglass.glow }, { mat: 'surface' });
    }
  }

  // ================================================================ 9) 피날레 골인 깔때기 (final vortex bowl)
  const FIN_RIM = HG.yRoofEdge + 0.20;
  const FIN = makeWell({
    cx: ACX, cz: 0, rimR: 3.7, rimY: FIN_RIM, throatR: 0.72, throatY: FIN_RIM - 3.2, exp: 0.5,
    nseg: 24, edges: [0.0, 0.13, 0.36, 0.66, 1.0], gravity: GRAV,
  });
  addWellRim(FIN, { ringRadius: FIN.rimR + 0.12, ringY: FIN.rimY, wallH: 2.0, nseg: 24, wallColor: '#3fc9ff', ringColor: '#ff7ad9', rimGlow: '#ffd166', throatGlow: '#5ee7ff' });
  addWellArms(FIN, [
    { r0: 1.0, r1: 2.4, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#c4b5fd', kick: 0.32, phase: 0 },
    { r0: 1.0, r1: 2.4, h: 0.44, speed: sign(lrng) * (0.85 + lrng() * 0.25), color: '#ff9de2', kick: 0.32, phase: Math.PI },
  ]);
  solids.push({ t: 'torus', collide: false, pos: [FIN.cx, FIN.rimY + 0.05, 0], style: { kind: 'rimRing', radius: 2.2, tube: 0.05, color: '#ff7ad9' } });
  solids.push({ t: 'portal', collide: false, pos: [FIN.cx, FIN.throatY - 0.35, 0], style: { kind: 'portal', radius: 0.8, color: '#5ee7ff' } });

  // ================================================================ 10) v2 gimmicks — gravity fields
  {
    const polA = lrng() < 0.5 ? 'attract' : 'repel';
    const polB = polA === 'attract' ? 'repel' : 'attract';
    const qHoriz = qAxisAngle(1, 0, 0, -Math.PI / 2);
    const thA = lrng() * Math.PI * 2;
    const rA = 2.35 + lrng() * 0.6;
    const pA = upper.pointAt(rA, thA, 0.95);
    addGravityField(host, { pos: pA.pos, quat: qHoriz, planeNormal: [0, 1, 0], radius: 2.05, polarity: polA, accel: 4.0, thickness: 1.75, phase: lrng() * 6.28 });
    const thB = lrng() * Math.PI * 2;
    const rB = 2.0 + lrng() * 0.45;
    const pB = MID.pointAt(rB, thB, 0.95);
    addGravityField(host, { pos: pB.pos, quat: qHoriz, planeNormal: [0, 1, 0], radius: 1.7, polarity: polB, accel: 3.8, thickness: 1.55, phase: lrng() * 6.28 });
  }

  // ================================================================ 11) wormhole pairs
  {
    // (0) upper funnel slope → splitter roof (skips the airlock wait)
    const thW = (pick(lrng, [0, 90, 180, 270]) + jit(lrng, 12)) * Math.PI / 180;
    const entry = upper.pointAt(2.1, thW, 0.52);
    addWormhole(host, 0, {
      entryPos: entry.pos, entryQuat: quatFacing(entry.normal, entry.tangent), entryR: 0.52, entryColor: '#ff5fd2',
      exitPos: laneSurf(LANE_TOP_X - (2.6 + lrng() * 1.0), -fastSide, 0.62), exitQuat: quatFacing(laneN, [0, 0, 1]), exitR: 0.46, exitColor: '#5ee7ff',
      exitVel: [laneDown[0] * 2.6, laneDown[1] * 2.6 - 0.4, 0], cooldown: 1.4,
    });
    // (1) mid bowl slope → hopper throat (just above the wheel entrance)
    const thW2 = lrng() * Math.PI * 2;
    const entry2 = MID.pointAt(2.35, thW2, 0.55);
    addWormhole(host, 1, {
      entryPos: entry2.pos, entryQuat: quatFacing(entry2.normal, entry2.tangent), entryR: 0.5, entryColor: '#ffd166',
      exitPos: [WHEEL_CX, HOP.throatY + 0.25, jit(lrng, 0.1)], exitQuat: quatFacing([0, 1, 0], [1, 0, 0]), exitR: 0.46, exitColor: '#a78bfa',
      exitVel: [jit(lrng, 0.3), -1.8, jit(lrng, 0.3)], cooldown: 1.4,
    });
  }

  // merge well solids
  for (const w of [upper, MID, HOP, ARENA, FIN]) for (const s of w.solids) solids.push(s);

  // ---- wheel-jam rescue: a marble that goes motionless inside the paddle wheel chamber (wedged on
  // the hub or between two paddles in a crowded layout) gets a gentle paddle-scoop push along the
  // wheel's rotation direction after ~2 s; if it is still stuck after two of those (~4 s in total) it
  // is popped out through the exit gap onto the arena bowl. Riding marbles (speed ≥ 0.35) are left alone.
  host.tickers.push((b, h, race) => {
    if (b.finished) return;
    const p = b.body.position, v = b.body.velocity;
    const dx = p.x - WHEEL_CX, dy = p.y - WHEEL_CY;
    const inRotor = dx * dx + dy * dy < 1.62 * 1.62 && Math.abs(p.z) < 1.2 && p.y > WHEEL_CY - 1.4;
    if (inRotor && Math.hypot(v.x, v.y, v.z) < 0.35) {
      b.wheelStill = (b.wheelStill || 0) + h;
      if (b.wheelStill > 2.0) {
        b.wheelStill = 0;
        b.wheelRescues = (b.wheelRescues || 0) + 1;
        const r = Math.hypot(dx, dy) || 1;
        const sg = wheelDir > 0 ? 1 : -1;
        if (b.wheelRescues <= 2) {
          // scoop assist: tangential shove in the rotation direction, rolled slightly off the hub
          v.x += (-dy / r) * sg * 1.4 + (dx / r) * 0.5;
          v.y += (dx / r) * sg * 1.4 + (dy / r) * 0.5 - 0.3;
        } else {
          b.wheelRescues = 0;
          const rnd = (race && race.rng) || Math.random;
          const thA = (WHEEL_CX > ACX ? 0 : Math.PI) + (rnd() - 0.5) * 0.9;
          const ptA = ARENA.pointAt(2.45, thA, 0.55);
          p.set(ptA.pos[0], ptA.pos[1], ptA.pos[2]);
          v.set(-Math.sin(thA) * 2.2, -0.6, Math.cos(thA) * 2.2);
          b.body.angularVelocity.set(0, 0, 0);
          race.stats.rescues++;
        }
      }
    } else b.wheelStill = 0;
  });

  // ---- split-lane + hourglass counters (tickers) & stage labels
  host.tickers.push((b, h, race) => {
    const p = b.body.position;
    if (p.x > LANE_BOT_X - 0.4 && p.x < LANE_TOP_X + 0.7 && p.y > -0.7 && p.y < 2.2) {
      const side = p.z > 0.52 ? 'R' : p.z < -0.52 ? 'L' : null;
      if (side && b.laneFlag !== side) {
        b.laneFlag = side;
        if (side === 'L') race.stats.splitA++; else race.stats.splitB++;
      }
    }
    if (p.y < HG.yTop + 0.05 && p.y > HG.yRoofEdge - 0.5 && Math.abs(p.x - HG.cx) < 2.7 && b.laneFlag !== 'hourglass') {
      b.laneFlag = 'hourglass';
      race.stats.hourglassDrops++;
    }
  });

  stageLabel(host, { pos: [1.9, 4.3, 1.9], text: '셔터 에어록', sub: 'TIMED FLOOD GATE', color: '#ff8a3d', scale: 0.85 });
  stageLabel(host, { pos: [2.4, 2.7, 2.6], text: '갈림길 듀얼 루트', sub: 'CYAN FAST · MAGENTA CHAOS', color: '#5ee7ff', scale: 0.85 });
  stageLabel(host, { pos: [-4.9, -2.45, 2.9], text: '시소 저울 다리', sub: 'SEESAW BRIDGE ±22°', color: '#ffd166', scale: 0.85 });
  stageLabel(host, { pos: [-0.6, MID_RIM - 0.8, 3.2], text: '중간 소용돌이 보울', sub: 'CHECKPOINT', color: '#5ee7ff', scale: 0.8 });
  stageLabel(host, { pos: [-1.0, WHEEL_CY, 2.4], text: '우주 물레방아', sub: 'SCOOP WHEEL', color: '#8affc1', scale: 0.85 });
  stageLabel(host, { pos: [-0.5, ARENA_RIM - 0.9, 2.8], text: '점프 패드 아레나', sub: 'KICK PADS + RING BUMPERS', color: '#b388ff', scale: 0.85 });
  stageLabel(host, { pos: [-0.9, (HG.yTop + HG.yThroat) / 2, 2.6], text: 'V자 모래시계 슈트', sub: 'HOURGLASS CHUTE', color: '#ff7ad9', scale: 0.8 });
  stageLabel(host, { pos: [-0.9, FIN_RIM - 1.6, 2.8], text: '피날레 골인 깔때기', sub: 'GOAL VORTEX', color: '#ffd166', scale: 0.8 });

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

  // ---- region predicates
  const inWheelBox = (p) => { const dx = p.x - WHEEL_CX, dy = p.y - WHEEL_CY; return dx * dx + dy * dy < WH_R * WH_R && Math.abs(p.z) < 1.3; };
  // the rotor chamber proper (inside the ring wall): only marbles here are 'riding the wheel'
  const inRotorChamber = (p) => { const dx = p.x - WHEEL_CX, dy = p.y - WHEEL_CY; return dx * dx + dy * dy < 1.62 * 1.62 && Math.abs(p.z) < 1.25 && p.y > WHEEL_CY - 1.35; };
  const inMidBowl = (p) => p.y <= MID.rimY + 0.25 && p.y > MID.throatY && Math.hypot(p.x - MID.cx, p.z) < MID.rimR + 0.3 && !inWheelBox(p);
  const inArena = (p) => p.y <= ARENA.rimY + 0.5 && p.y > ARENA.throatY && Math.hypot(p.x - ARENA.cx, p.z) < ARENA.rimR + 0.35;
  const inFinal = (p) => p.y <= FIN.rimY + 0.25 && p.y > FIN.throatY - 0.35 && Math.hypot(p.x - FIN.cx, p.z) < FIN.rimR + 0.3;
  const airLocal = (p) => qRotate(airQi, [p.x - airC[0], p.y - airC[1], p.z - airC[2]]);
  const laneLocal = (p) => qRotate(laneQi, [p.x - laneC[0], p.y - laneC[1], p.z - laneC[2]]);

  const finY = FIN.throatY - 0.35;
  const topRef = 8.9;
  const progKnots = [
    [9.0, 0.0], [3.7, 0.11], [2.1, 0.17], [0.8, 0.22], [0.35, 0.25], [-0.75, 0.28], [-1.6, 0.31], [-2.8, 0.35], [-4.2, 0.39], [SEE_Y, 0.41], [MID_RIM, 0.45],
    [MID.throatY, 0.52], [HOP.throatY, 0.56], [WHEEL_CY, 0.63], [WHEEL_CY - 1.62, 0.70], [ARENA_RIM, 0.72],
    [ARENA.throatY, 0.82], [FIN_RIM, 0.88], [FIN.throatY, 0.97], [finY, 1.0],
  ];
  const progressOf = (p) => {
    const y = p.y;
    if (y >= progKnots[0][0]) return 0;
    for (let i = 0; i < progKnots.length - 1; i++) {
      const [y0, p0] = progKnots[i], [y1, p1] = progKnots[i + 1];
      if (y <= y0 && y >= y1) return p0 + (p1 - p0) * clamp((y0 - y) / (y0 - y1), 0, 1);
    }
    return 1;
  };

  const centerY = (9.9 + (finY - 0.6)) / 2;
  const fitH = 9.9 - (finY - 0.6);
  const course = {
    id: 'funnel',
    name: '은하 깔때기',
    nameEn: 'Galaxy Funnel',
    emoji: '🌀',
    gravity: GRAV,
    maxTime: 260,
    maxSpeed: 10,
    // v5 pack dynamics — stronger draft so the whole field stays in touch through the gated stages
    pack: { catchUp: 0.30, leaderSlow: 0.55, startGap: 0.008, fullGap: 0.06, leadGap: 0.006, leadFade: 0.02 },
    bounds: { min: [-8.4, finY - 0.9, -5.4], max: [5.3, 9.6, 5.4] },
    center: [-1.5, centerY, 0],
    view: { fitW: 13.9, fitH: fitH + 0.4, center: [-1.5, centerY, 0], tilt: 0.5 },
    camera: {
      follow: { offset: [0, 0.6, 8.6], look: [0, -1.1, 0] },
      orbit: { target: [-1.5, centerY, 0], azimuth: 0.45, elevation: 0.28 },
      top: { pos: [-1.5, centerY, 24], target: [-1.5, centerY, 0] },
    },
    solids,
    stageMarks: [
      ['upperThroat', 3.7], ['airlockEnd', 2.10], ['roof', 1.70], ['lanesEnd', -0.75], ['zRampEnd', -4.2],
      ['midRim', MID_RIM], ['midThroat', MID.throatY], ['hopThroat', HOP.throatY], ['wheelCenter', WHEEL_CY],
      ['wheelBottom', WHEEL_CY - 1.62], ['arenaRim', ARENA_RIM], ['arenaThroat', ARENA.throatY],
      ['hgThroat', HG.yThroat], ['finRim', FIN_RIM], ['finThroat', FIN.throatY],
    ],
    bumpers: upper,
    gravityFields: host.gravityFields,
    wormholes: host.wormholes,
    jumpPads: host.jumpPads,
    updaters: host.updaters,
    tickers: host.tickers,
    held(p) {
      // marbles riding the paddle wheel are carried around by it — don't stall-nudge them
      if (inRotorChamber(p)) return true;
      for (let i = 0; i < host.heldChecks.length; i++) if (host.heldChecks[i](p)) return true;
      return false;
    },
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
      // the bowls keep a lid on wild launches
      if (p.y > FIN.rimY + 0.05 && v.y > 3.8) v.y = 3.8;
      // 1) upper funnel swirl
      {
        const r0 = Math.hypot(p.x, p.z);
        if (p.y > 3.64 && r0 < upper.rimR + 0.45) {
          if (wellSwirl(upper, ball, h, race, { accel: 9, drag: 0.10, agit: 2.0, orbit: 0.95 })) return;
        }
      }
      // 2) airlock ramp: gentle downhill assist so marbles never dither on the lip
      {
        const l = airLocal(p);
        if (Math.abs(l[2]) < AIR_Z + 0.15 && l[1] > -0.3 && l[1] < 0.95 && Math.abs(l[0]) < airLen / 2 + 0.2) {
          const vd = v.x * airDown[0] + v.y * airDown[1] + v.z * airDown[2];
          if (vd < 0.8) { v.x += airDown[0] * 0.8 * h; v.y += airDown[1] * 0.8 * h; v.z += airDown[2] * 0.8 * h; }
        }
      }
      // 3) split lanes: downhill assist + fast-lane boost strips
      {
        const l = laneLocal(p);
        if (Math.abs(l[2]) < LANE_ZC + LANE_HZ + 0.12 && l[1] > -0.25 && l[1] < 1.0 && Math.abs(l[0]) < laneLen / 2 + 0.25 && Math.abs(l[2]) > 0.52) {
          const side = l[2] > 0 ? 1 : -1;
          const vd = v.x * laneDown[0] + v.y * laneDown[1] + v.z * laneDown[2];
          if (vd < 1.3) { v.x += laneDown[0] * 1.5 * h; v.y += laneDown[1] * 1.5 * h; v.z += laneDown[2] * 1.5 * h; }
          if (side === fastSide) {
            const d = laneLen / 2 - l[0];
            for (let i = 0; i < boostStrips.length; i++) {
              if (d >= boostStrips[i][0] && d <= boostStrips[i][1] && vd < 6.6) {
                v.x += laneDown[0] * 9.0 * h; v.y += laneDown[1] * 9.0 * h; v.z += laneDown[2] * 9.0 * h;
              }
            }
          }
        }
      }
      // 4) mid vortex bowl swirl (v5: long, calm spiral — the pack regroups here)
      if (inMidBowl(p)) { if (wellSwirl(MID, ball, h, race, { accel: 9, drag: 0.16, agit: 1.0, orbit: 0.97, dwellStart: 24, dwellEnd: 34 })) return; }
      // 5) jump-pad arena swirl
      if (inArena(p)) { if (wellSwirl(ARENA, ball, h, race, { accel: 9, drag: 0.16, agit: 1.0, orbit: 0.97, dwellStart: 24, dwellEnd: 34 })) return; }
      // 6) final vortex bowl swirl
      if (inFinal(p)) { if (wellSwirl(FIN, ball, h, race, { accel: 9, drag: 0.2, agit: 1.0, orbit: 0.95, dwellStart: 22, dwellEnd: 32 })) return; }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      // v5: a position reset is a last resort — only after ~3 s of continuous stillness.
      const desperate = (ball.still || 0) >= 3.0 || (ball.trap || 0) >= 4.0;
      const push = Math.min(5.5, 2.0 + attempt * 0.55);
      // wheel chamber: push tangentially in the rotation direction
      if (inRotorChamber(p)) {
        const dx = p.x - WHEEL_CX, dy = p.y - WHEEL_CY;
        const r = Math.hypot(dx, dy) || 1;
        const sg = wheelDir > 0 ? 1 : -1;
        v.x += (-dy / r) * sg * push;
        v.y += (dx / r) * sg * push - 0.4;
        if (attempt >= 3) { v.x += (-dy / r) * sg * 1.5; v.y += (dx / r) * sg * 1.5; }
        return;
      }
      if (p.y > 3.7) {
        const r = Math.hypot(p.x, p.z) || 1;
        const tx = -p.z / r, tz = p.x / r;
        v.x += tx * 1.0 - (p.x / r) * push;
        v.z += tz * 1.0 - (p.z / r) * push;
        v.y -= 1.4;
        if (attempt >= 3) { p.x *= 0.8; p.z *= 0.8; v.y -= 1.5; }
        return;
      }
      if (p.y > 1.85 && p.x < 4.1) {
        // airlock ramp: push down-slope
        v.x += airDown[0] * push; v.y += airDown[1] * push; v.z -= p.z * 1.2;
        if (desperate && attempt >= 3) { const pt = addAt(airQ, [(rng() - 0.5) * 1.8, 0.6, (rng() - 0.5) * 1.4], airC); p.set(pt[0], pt[1], pt[2]); v.set(airDown[0] * 2.2, airDown[1] * 2.2, 0); }
        return;
      }
      if (p.y > -4.40 && p.y < -0.80 && p.x > -3.45 && p.x < 3.2) {
        // 2-tier Z connector: push along the current ramp (teleport goes AHEAD, never back to the top)
        const R0 = Z_RAMPS[0], R1 = Z_RAMPS[1];
        const yR0 = R0.yh + (R0.yl - R0.yh) * clamp((p.x - R0.xh) / (R0.xl - R0.xh), 0, 1);
        const R = (p.x <= R0.xl + 0.05 && p.y > yR0 - 0.35) ? R0 : R1;
        const bsp = Math.hypot(v.x, v.y, v.z);
        const zsg = p.z > 0 ? -1 : 1;
        v.x += R.lx[0] * push; v.y += R.lx[1] * push - 0.4;
        v.z += (Math.abs(p.z) > 1.7 ? zsg * 1.8 : (p.z > 0 ? 1 : -1) * 1.4);
        if (desperate && attempt >= 4) {
          if (R === Z_RAMPS[0]) {
            // wedged in the notch between the two Z ramps: drop it onto the lower ramp's upper third
            const R1 = Z_RAMPS[1], d = 1.35;
            p.set(R1.xh + R1.lx[0] * d, R1.yh + R1.lx[1] * d + 0.5, clamp(p.z, -1.6, 1.6));
            v.set(R1.lx[0] * 2.6, R1.lx[1] * 2.6, 0);
          } else { p.set(R.xl - R.lx[0] * 0.25, R.yl + 0.55, 0); v.set(R.lx[0] * 2.6, R.lx[1] * 2.6, 0); }
          return;
        }
        if (desperate && attempt >= 5 && bsp < 0.3) { p.set(R.cx + R.lx[0] * 1.4, R.cy + R.lx[1] * 1.4 + 0.45, (p.z > 0 ? 1 : -1) * 0.5); v.set(R.lx[0] * 2.4, R.lx[1] * 2.4, 0); }
        return;
      }
      if (p.y > -1.10 && p.x > -2.9 && p.x < 4.7) {
        // roof / lanes: push downhill (-x) and to whichever lane side we're on
        const side = p.z > 0 ? 1 : -1;
        v.x += laneDown[0] * push; v.y += laneDown[1] * push - 0.3; v.z += side * 1.8;
        if (desperate && attempt >= 3) { const pt = laneSurf(LANE_TOP_X - (0.8 + rng() * 2.4), side, 0.45); p.set(pt[0], pt[1], pt[2]); v.set(laneDown[0] * 2, laneDown[1] * 2, 0); }
        return;
      }
      if (p.y > MID.throatY - 0.1) {
        if (inMidBowl(p)) {
          const dx = p.x - MID.cx, dz = p.z;
          const r = Math.hypot(dx, dz) || 1;
          v.x += (-dz / r) * 1.1 - (dx / r) * push;
          v.z += (dx / r) * 1.1 - (dz / r) * push;
          v.y -= 1.3;
          if (desperate && attempt >= 3) { p.x = MID.cx + dx * 0.6; p.z = dz * 0.6; v.y -= 1.4; }
          return;
        }
        // seesaw region: slide toward the lower end
        const lowZ = Math.abs(seesaw.state.angle) > 0.05 ? (seesaw.state.angle < 0 ? -1 : 1) : (p.z >= 0 ? 1 : -1);
        v.z += lowZ * push; v.x -= 0.8; v.y -= 0.4;
        if (desperate && attempt >= 3) { p.set(SEE_X + jit(rng, 0.45), SEE_Y + 0.5, lowZ * (1.4 + rng() * 1.0)); v.set(0, 0, lowZ * 1.6); }
        return;
      }
      if (inArena(p)) {
        const dx = p.x - ARENA.cx, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        v.x += (-dz / r) * 1.1 - (dx / r) * push;
        v.z += (dx / r) * 1.1 - (dz / r) * push;
        v.y -= 1.3;
        if (desperate && attempt >= 3) { p.set(ARENA.cx + jit(rng, 0.12), ARENA.throatY + 0.6, jit(rng, 0.12)); v.set(0, -1.5, 0); }
        return;
      }
      if (p.y > ARENA.rimY + 0.1 && p.y < WHEEL_CY + 1.15) {
        // hopper / wheel exit zone: push toward the arena center; a marble wedged just outside
        // the wheel ring (between the ring wall and the arena rim) is dropped at the arena throat
        v.x += (WHEEL_CX - p.x) * 0.8; v.y -= 1.0; v.z -= p.z * 0.8;
        if (desperate && attempt >= 3) {
          p.set(ARENA.cx + jit(rng, 0.12), ARENA.throatY + 0.6, jit(rng, 0.12));
          v.set(0, -1.5, 0);
        }
        return;
      }
      if (inFinal(p)) {
        const dx = p.x - FIN.cx, dz = p.z;
        const r = Math.hypot(dx, dz) || 1;
        v.x += (-dz / r) * 1.1 - (dx / r) * push;
        v.z += (dx / r) * 1.1 - (dz / r) * push;
        v.y -= 1.3;
        if (desperate && attempt >= 3) { p.x = FIN.cx + dx * 0.7; p.z = dz * 0.7; v.y -= 1.4; }
        return;
      }
      if (p.y > HG.yRoofEdge - 0.1) {
        // V hourglass / stepped cascade: upper V pushes to the gap, treads push along their slope
        if (p.y > HG.yThroat + 0.05) v.x += (p.x < HG.cx ? 1 : -1) * push;
        else { v.y -= 2.4; v.x += (HG.cx - p.x) * 0.8; }     // past the lip: fall onto the bounce bar
        v.y -= 1.0; v.z -= p.z * 0.8;
        if (desperate && attempt >= 4 && Math.hypot(v.x, v.y, v.z) < 0.6) { p.set(HG.cx + jit(rng, 0.25), HG.yThroat - 0.45, p.z * 0.4); v.set(0, -2.4, 0); }
        return;
      }
      v.y -= 2.0;
    },
    rescue(ball, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rnd = (race && race.rng) || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      if (p.y < finY + 0.1) {
        p.set(FIN.cx + jit(rnd, 0.2), finY - 0.25, jit(rnd, 0.2));
        v.set(0, -2.2, 0);
      } else if (p.y < FIN.rimY + 0.2) {
        const th = Math.atan2(p.z, p.x - FIN.cx);
        const rr = 2.0;
        p.set(FIN.cx + Math.cos(th) * rr, FIN.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
      } else if (p.y < HG.yTop + 0.1) {
        p.set(HG.cx + (rnd() - 0.5) * 3.0, HG.yTop + 0.5, (rnd() - 0.5) * 1.6);
        v.set(0, -1.5, 0);
      } else if (p.y < ARENA.rimY + 0.15) {
        const th = Math.atan2(p.z, p.x - ARENA.cx);
        const rr = 2.2;
        p.set(ARENA.cx + Math.cos(th) * rr, ARENA.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
      } else if (p.y < MID.throatY + 0.15) {
        p.set(WHEEL_CX + (rnd() - 0.5) * 0.4, WHEEL_CY + 1.3, (rnd() - 0.5) * 0.4);
        v.set(0, -1.5, 0);
      } else if (p.y < MID.rimY + 0.15) {
        const th = Math.atan2(p.z, p.x - MID.cx) + 1.4;
        const rr = 1.8;
        p.set(MID.cx + Math.cos(th) * rr, MID.yOf(rr) + 0.4, Math.sin(th) * rr);
        v.set(-Math.sin(th) * 3.0, 0, Math.cos(th) * 3.0);
      } else if (p.y < -0.80) {
        const R = p.y > -2.90 ? Z_RAMPS[0] : Z_RAMPS[1];
        p.set(R.cx, R.cy + 1.0, (rnd() - 0.5) * 1.2);
        v.set(R.lx[0] * 2.4, R.lx[1] * 2.4, 0);
      } else if (p.y < 3.0) {
        const pt = laneSurf(LANE_TOP_X - (0.8 + rnd() * 2.4), p.z >= 0 ? 1 : -1, 0.5);
        p.set(pt[0], pt[1], pt[2]);
        v.set(laneDown[0] * 1.8, laneDown[1] * 1.8, 0);
      } else {
        p.set(0, upper.yOf(3.0) + 0.3, 0);
        v.set(0, 0, 2.6);
      }
    },
    finish(p) {
      return p.y < finY + 0.01 && Math.hypot(p.x - FIN.cx, p.z) < 2.0;
    },
    progress(p) {
      return progressOf(p);
    },
  };
  return course;
}
