// Shared per-match gimmick builders — random layout helpers, gravity fields, wormhole pairs,
// blade spinners, oscillating sweepers and bumper discs. Pure data (imported by courses and tests).
import { qFromBasis, qAxisAngle, qMul, qRotate, makeRng, hash32 } from '../core/qmath.js';

// Deterministic per-match layout RNG: same (course id, layoutSeed) → same course.
export function layoutRng(id, layoutSeed) {
  const mix = ((hash32(id) ^ Math.imul(layoutSeed >>> 0, 2654435761)) >>> 0) || 0x9e3779b9;
  return makeRng(mix);
}

export const jit = (rng, amt) => (rng() * 2 - 1) * amt;
export const sign = (rng) => (rng() < 0.5 ? -1 : 1);
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];
export function shuffled(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// Quaternion whose local +Z points along `n`; local X follows the projected `tangent` (or any perpendicular).
export function quatFacing(n, tangent) {
  const nl = Math.hypot(n[0], n[1], n[2]) || 1;
  const nn = [n[0] / nl, n[1] / nl, n[2] / nl];
  let t = tangent || (Math.abs(nn[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]);
  const d = t[0] * nn[0] + t[1] * nn[1] + t[2] * nn[2];
  let x = [t[0] - d * nn[0], t[1] - d * nn[1], t[2] - d * nn[2]];
  const xl = Math.hypot(x[0], x[1], x[2]);
  if (xl < 1e-5) {
    x = Math.abs(nn[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const d2 = x[0] * nn[0] + x[1] * nn[1] + x[2] * nn[2];
    x = [x[0] - d2 * nn[0], x[1] - d2 * nn[1], x[2] - d2 * nn[2]];
  }
  const xr = Math.hypot(x[0], x[1], x[2]) || 1;
  x = [x[0] / xr, x[1] / xr, x[2] / xr];
  const y = [nn[1] * x[2] - nn[2] * x[1], nn[2] * x[0] - nn[0] * x[2], nn[0] * x[1] - nn[1] * x[0]];
  return qFromBasis(x, y, nn);
}

export const FIELD_COLORS = { attract: '#a78bfa', repel: '#4dffd2' };
export const WORM_COLORS = { a: '#ff5fd2', b: '#5ee7ff', c: '#ffd166', d: '#a78bfa' };

// ---- Gravity field: pushes/pulls balls inside a disc region (plane-projected if planeNormal given).
// Writes both the physics definition (course.gravityFields) and its visual solid (course.solids).
export function addGravityField(course, {
  pos, quat, planeNormal = null, radius, polarity = 'attract', accel = null,
  thickness = 1.0, dwellStart = 1.15, dwellEnd = 2.0, maxRadial = 2.6, phase = 0,
}) {
  const mode = polarity === 'attract' ? 'attract' : 'repel';
  const a = accel ?? (mode === 'attract' ? 4.2 : 4.0);
  const def = {
    pos: pos.slice(), radius, mode, accel: a,
    planeNormal: planeNormal ? planeNormal.slice() : null,
    thickness, dwellStart, dwellEnd, maxRadial, phase,
  };
  course.gravityFields.push(def);
  course.solids.push({
    t: 'gravityField', collide: false, pos: pos.slice(), quat,
    style: { kind: 'gravityField', radius, polarity: mode, color: FIELD_COLORS[mode], phase },
  });
  return def;
}

// ---- Wormhole pair: an entry sphere sensor teleports a ball to the paired exit with controlled velocity.
export function addWormhole(course, pair, {
  entryPos, entryQuat, entryR = 0.54, entryColor,
  exitPos, exitQuat, exitR = 0.48, exitColor,
  exitVel = [0, -2.5, 0], cooldown = 1.35,
}) {
  const idx = course.wormholes.length;
  const pairId = pair ?? idx;
  const a = entryColor ?? WORM_COLORS.a;
  const b = exitColor ?? WORM_COLORS.b;
  const def = {
    pair: pairId, entry: entryPos.slice(), entryR, exit: exitPos.slice(), exitR, exitVel: exitVel.slice(), cooldown,
    entryQuat, exitQuat, entryColor: a, exitColor: b,
  };
  course.wormholes.push(def);
  course.solids.push({
    t: 'wormhole', collide: false, pos: entryPos.slice(), quat: entryQuat,
    style: { kind: 'wormhole', role: 'entry', radius: entryR, color: a, pair: pairId, phase: idx * 1.7 },
  });
  course.solids.push({
    t: 'wormhole', collide: false, pos: exitPos.slice(), quat: exitQuat,
    style: { kind: 'wormhole', role: 'exit', radius: exitR, color: b, pair: pairId, phase: idx * 1.7 + 0.9 },
  });
  return def;
}

// ---- Cross / tri-blade windmill spinner (multi-shape kinematic body)
export function bladeSpinnerSolid({
  pos, arms = 3, halfLen = 0.68, thick = 0.14, depth = 0.11, speed = 2.0,
  axis = null, frameQuat = null, color = '#ffd166', kick = 0.95,
}) {
  const shapes = [];
  for (let a = 0; a < arms; a++) {
    const ang = (a * 2 * Math.PI) / arms;
    const localPos = [Math.cos(ang) * halfLen, Math.sin(ang) * halfLen, 0];
    const shapePos = frameQuat ? qRotate(frameQuat, localPos) : localPos;
    const localQ = qAxisAngle(0, 0, 1, ang);
    const shapeQuat = frameQuat ? qMul(frameQuat, localQ) : localQ;
    shapes.push({ t: 'box', half: [halfLen, thick, depth], shapePos, shapeQuat });
  }
  const spinAxis = axis || (frameQuat ? qRotate(frameQuat, [0, 0, 1]) : [0, 0, 1]);
  return {
    t: 'bladeSpinner', shapes, pos: pos.slice(), quat: frameQuat || [0, 0, 0, 1],
    motion: { type: 'spin', axis: spinAxis, speed },
    style: { kind: 'bladeSpinner', arms, half: halfLen, thick, depth, color },
    phys: { mat: 'spinner', kick, tag: 'spinner' },
  };
}

// ---- Oscillating sweeper block (kinematic block sliding along `axis` with amplitude `amp`)
export function sweeperSolid({
  pos, quat = [0, 0, 0, 1], half, axis, amp, freq = 1.3, phase = 0, color = '#ff9de2', kick = 0.7,
}) {
  const l = Math.hypot(axis[0], axis[1], axis[2]) || 1;
  return {
    t: 'box', half, pos: pos.slice(), quat,
    motion: { type: 'oscillate', axis: [axis[0] / l, axis[1] / l, axis[2] / l], amp, freq, phase },
    style: { kind: 'sweeper', half, color },
    phys: { mat: 'spinner', kick, tag: 'sweeper' },
  };
}

// ---- High-restitution glowing bumper disc (cylinder standing on the local Y axis)
export function bumperDiscSolid({ pos, quat, r = 0.4, h = 0.44, color = '#ffd166', kick = 3.4 }) {
  return {
    t: 'cyl', r, rTop: r * 0.92, h, pos: pos.slice(), quat,
    style: { kind: 'bumperDisc', r, h, color },
    phys: { mat: 'bumper', kick, tag: 'bumperDisc' },
  };
}

// ---- Jittered peg helper (kept in one place so all courses clamp the same way)
export function clampJitter(rng, base, amt) {
  return base + jit(rng, amt);
}
