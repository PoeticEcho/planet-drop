// v4 creative stage kit — reusable physics + visual builders for the new gimmick stages:
//   · seesawStage      시소 저울 다리 (load-driven tilting plank, spring restore, ±22° clamp)
//   · shutterGateStage 열렸다 닫히는 셔터 게이트 (timed guillotine airlock, safety-held close)
//   · paddleWheelStage 우주 물레방아 (ring chamber + multi-paddle rotor, scoop & carry)
//   · jumpPad          점프 패드 (force trigger: kick along pad normal + sideways, cooldown)
//   · ringBumper       링 범퍼 (circle of bumper spheres + glowing torus)
//   · vHopper          V자 모래시계 슈트 (V funnel in the x-y plane with side walls)
//   · stageLabel       단 이름을 띄우는 발광 라벨 (procedural canvas sprite)
// Every builder writes into a shared `host` object ({ solids, updaters, jumpPads, tickers, heldChecks }).
import { qFromBasis, qAxisAngle, qMul, qRotate, clamp } from '../core/qmath.js';
import { quatFacing, jit, sign } from './gimmicks.js';

export const qConj = (q) => [-q[0], -q[1], -q[2], q[3]];

export function ensureHost(host) {
  if (!host.solids) host.solids = [];
  if (!host.updaters) host.updaters = [];
  if (!host.jumpPads) host.jumpPads = [];
  if (!host.tickers) host.tickers = [];
  if (!host.heldChecks) host.heldChecks = [];
  if (!host.gravityFields) host.gravityFields = [];
  if (!host.wormholes) host.wormholes = [];
  return host;
}

export const STAGE_THEME = {
  seesaw: { color: '#ffd166', glow: '#ffb347' },
  shutter: { color: '#ff5a3d', glow: '#ffd166' },
  splitFast: { color: '#5ee7ff', glow: '#9ff3ff' },
  splitVar: { color: '#ff5fd2', glow: '#ffb0ea' },
  wheel: { color: '#8affc1', glow: '#3ee6a8' },
  jump: { color: '#b388ff', glow: '#ffffff' },
  hourglass: { color: '#ff7ad9', glow: '#ffd166' },
  ramp: { color: '#5ee7ff', glow: '#8affc1' },
};

// ------------------------------------------------------------------------------------------
// 시소 저울 다리 — kinematic plank hinged on its local Z axis. Balls resting on either side
// load a torque (m·g·x); a spring pulls back to rest and the tilt is clamped to maxTiltDeg.
// The body is set to the current angle each sub-step and cannon integrates ω·h to the next.
export function seesawStage(host, {
  center, baseQuat = [0, 0, 0, 1], len, wid, thick = 0.12, maxTiltDeg = 22,
  stiff = 70, damp = 8, bias = 0, inertia = 2.4, gEff = 11, restAngle = 0,
  color = STAGE_THEME.seesaw.color, glow = STAGE_THEME.seesaw.glow, maxOmega = 1.55,
}) {
  ensureHost(host);
  const maxTilt = (maxTiltDeg * Math.PI) / 180;
  const solid = {
    t: 'box', half: [len / 2, thick / 2, wid / 2], pos: center.slice(), quat: baseQuat.slice(),
    motion: { type: 'custom' },
    style: { kind: 'seesaw', len, wid, thick, color, glow },
    phys: { mat: 'surface', tag: 'seesaw' },
  };
  host.solids.push(solid);
  host.solids.push({
    t: 'fulcrum', collide: false, pos: center.slice(), quat: baseQuat.slice(),
    style: { kind: 'seesawFulcrum', len, wid, thick, color: glow },
  });
  const axis = qRotate(baseQuat, [0, 0, 1]);
  const state = { angle: restAngle, omega: 0, wasTilted: false, dir: 0 };
  host.updaters.push({
    reset() { state.angle = restAngle; state.omega = 0; state.wasTilted = false; state.dir = 0; },
    step(h, race) {
      const body = race.bodyBySolid.get(solid);
      if (!body) return;
      const qCur = qMul(baseQuat, qAxisAngle(0, 0, 1, state.angle));
      const qInv = qConj(qCur);
      let load = 0;
      const balls = race.balls;
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        if (!b.active) continue;
        const p = b.body.position;
        const l = qRotate(qInv, [p.x - center[0], p.y - center[1], p.z - center[2]]);
        if (Math.abs(l[0]) < len / 2 + 0.24 && Math.abs(l[2]) < wid / 2 + 0.24 && l[1] > -0.42 && l[1] < 0.95) load += l[0] * (b.weight || 1);
      }
      const torque = -gEff * load * Math.cos(state.angle) - stiff * (state.angle - restAngle) - damp * state.omega + bias;
      state.omega += (torque / inertia) * h;
      state.omega = clamp(state.omega, -maxOmega, maxOmega);
      if (Math.abs(state.omega) < 0.03 && Math.abs(torque) < 0.5) state.omega *= 0.86;
      let next = state.angle + state.omega * h;
      if (next > maxTilt) { next = maxTilt; if (state.omega > 0) state.omega = 0; }
      else if (next < -maxTilt) { next = -maxTilt; if (state.omega < 0) state.omega = 0; }
      body.quaternion.set(qCur[0], qCur[1], qCur[2], qCur[3]);
      body.angularVelocity.set(axis[0] * state.omega, axis[1] * state.omega, axis[2] * state.omega);
      state.angle = next;
      const tilted = Math.abs(state.angle) > maxTilt * 0.72;
      if (tilted && !state.wasTilted) race.stats.seesawTilts++;
      state.wasTilted = tilted;
      solid._tilt = state.angle / maxTilt;
    },
  });
  return { solid, state };
}

// ------------------------------------------------------------------------------------------
// 열렸다 닫히는 셔터 게이트 — a kinematic guillotine door that lifts along `liftLocal`, holds
// the queue behind it (`behindLocal`) for closedDwell seconds, then opens for openDwell and
// floods the lane. Closing is held while any marble is inside the door's sweep box.
export function shutterGateStage(host, {
  base, frameQuat = [0, 0, 0, 1], half, closedLocal, liftLocal = [0, 1, 0], liftDist = 1.3,
  closedDwell = 2.8, openDwell = 1.5, phase = 0.3, speed = 1.35,
  behindLocal = [-1, 0, 0], queueLen = 8.2, queueNear = 0.55,
  color = STAGE_THEME.shutter.color, glow = STAGE_THEME.shutter.glow, initialDwell = null,
}) {
  ensureHost(host);
  const qInv = qConj(frameQuat);
  const worldOf = (l) => { const r = qRotate(frameQuat, l); return [base[0] + r[0], base[1] + r[1], base[2] + r[2]]; };
  const lLen = Math.hypot(liftLocal[0], liftLocal[1], liftLocal[2]) || 1;
  const liftU = [liftLocal[0] / lLen, liftLocal[1] / lLen, liftLocal[2] / lLen];
  const bLen = Math.hypot(behindLocal[0], behindLocal[1], behindLocal[2]) || 1;
  const behindU = [behindLocal[0] / bLen, behindLocal[1] / bLen, behindLocal[2] / bLen];
  const liftIdx = Math.abs(liftU[0]) > 0.5 ? 0 : Math.abs(liftU[1]) > 0.5 ? 1 : 2;
  const behindIdx = Math.abs(behindU[0]) > 0.5 ? 0 : Math.abs(behindU[1]) > 0.5 ? 1 : 2;
  const lateralIdx = 3 - liftIdx - behindIdx;
  const solid = {
    t: 'box', half: half.slice(), pos: worldOf(closedLocal), quat: frameQuat.slice(),
    motion: { type: 'custom' },
    style: { kind: 'shutterGate', half: half.slice(), color, glow, liftDist },
    phys: { mat: 'rail', tag: 'shutterGate' },
  };
  solid._open01 = 0;
  solid._state = 'closed';
  host.solids.push(solid);

  // frame posts + lintel (visual only)
  {
    const postHalf = [0.1, 0.1, 0.1];
    postHalf[liftIdx] = (half[liftIdx] * 2 + liftDist + 0.5) / 2;
    postHalf[behindIdx] = Math.max(0.09, half[behindIdx] * 0.75);
    for (const s of [-1, 1]) {
      const lp = closedLocal.slice();
      lp[lateralIdx] += s * (half[lateralIdx] + 0.22);
      lp[liftIdx] += (liftDist * 0.5) - 0.1;
      host.solids.push({ t: 'post', collide: false, pos: worldOf(lp), quat: frameQuat.slice(), style: { kind: 'shutterPost', half: postHalf, color: glow } });
    }
    const lp = closedLocal.slice();
    lp[liftIdx] = half[liftIdx] + liftDist + 0.12;
    const beamHalf = [0.1, 0.1, 0.1];
    beamHalf[lateralIdx] = half[lateralIdx] + 0.32;
    beamHalf[behindIdx] = Math.max(0.09, half[behindIdx] * 0.75);
    beamHalf[liftIdx] = 0.09;
    host.solids.push({ t: 'post', collide: false, pos: worldOf(lp), quat: frameQuat.slice(), style: { kind: 'shutterPost', half: beamHalf, color: glow, lamp: true, gate: solid } });
  }

  const margin = [0, 0, 0];
  margin[lateralIdx] = 0.42;
  margin[behindIdx] = 0.5 + (queueLen > 6.1 ? 2.2 : 0);
  margin[liftIdx] = 1.25;
  const sweepClear = (race) => {
    const balls = race.balls;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const p = b.body.position;
      const l = qRotate(qInv, [p.x - base[0], p.y - base[1], p.z - base[2]]);
      if (Math.abs(l[0] - closedLocal[0]) < half[0] + margin[0] &&
          Math.abs(l[1] - closedLocal[1]) < half[1] + margin[1] &&
          Math.abs(l[2] - closedLocal[2]) < half[2] + margin[2]) return false;
    }
    return true;
  };

  const initTimer = initialDwell ?? closedDwell * (0.1 + 0.9 * clamp(phase, 0, 0.999));
  const st = { off: 0, mode: 'closed', timer: initTimer, blocked: 0 };
  host.updaters.push({
    reset() { st.off = 0; st.mode = 'closed'; st.timer = initTimer; st.blocked = 0; },
    step(h, race) {
      const body = race.bodyBySolid.get(solid);
      if (!body) return;
      let move = 0;
      if (st.mode === 'closed') {
        // heavy traffic (30+ marbles): keep the door cycling fast so the queue never backs up and packs
        st.timer -= h * ((race.balls ? race.balls.length : 0) >= 30 ? 6 : 1);
        if (st.timer <= 0) { st.mode = 'opening'; race.stats.shutterOpens++; }
      } else if (st.mode === 'opening') {
        st.off = Math.min(liftDist, st.off + speed * h);
        move = 1;
        if (st.off >= liftDist) { st.mode = 'open'; st.timer = openDwell; st.blocked = 0; }
      } else if (st.mode === 'open') {
        st.timer -= h;
        if (st.timer <= 0) {
          if (sweepClear(race)) st.mode = 'closing';
          else { race.stats.shutterHolds++; st.blocked += h; if (st.blocked > 1.1) { st.mode = 'closing'; st.blocked = 0; } }
        }
      } else if (st.mode === 'closing') {
        if (sweepClear(race)) {
          st.blocked = 0;
          st.off = Math.max(0, st.off - speed * h);
          move = -1;
          if (st.off <= 0) { st.mode = 'closed'; st.timer = closedDwell; }
        } else {
          // safety sensor: a marble is under the door → stop, and if it lingers, re-open to let it pass
          race.stats.shutterHolds++;
          st.blocked += h;
          if (st.blocked > 0.5) { st.mode = 'opening'; st.blocked = 0; }
        }
      }
      const lp = [closedLocal[0] + liftU[0] * st.off, closedLocal[1] + liftU[1] * st.off, closedLocal[2] + liftU[2] * st.off];
      const wp = worldOf(lp);
      body.position.set(wp[0], wp[1], wp[2]);
      body.previousPosition.set(wp[0], wp[1], wp[2]);
      body.interpolatedPosition.set(wp[0], wp[1], wp[2]);
      const lw = qRotate(frameQuat, liftU);
      body.velocity.set(lw[0] * move * speed, lw[1] * move * speed, lw[2] * move * speed);
      body.aabbNeedsUpdate = true;
      solid._open01 = st.off / liftDist;
      solid._state = st.mode;
    },
  });

  // marbles queued behind the closed door are 'held' (anti-stuck skips nudging them)
  host.heldChecks.push((p) => {
    if (st.off > liftDist * 0.25) return false;
    const l = qRotate(qInv, [p.x - base[0], p.y - base[1], p.z - base[2]]);
    const along = (l[0] - closedLocal[0]) * behindU[0] + (l[1] - closedLocal[1]) * behindU[1] + (l[2] - closedLocal[2]) * behindU[2];
    if (along < queueNear || along > queueLen) return false;
    if (Math.abs(l[lateralIdx] - closedLocal[lateralIdx]) > half[lateralIdx] + 0.45) return false;
    if (Math.abs(l[liftIdx] - closedLocal[liftIdx]) > half[liftIdx] + 1.1) return false;
    return true;
  });

  return { solid, state: st };
}

// ------------------------------------------------------------------------------------------
// 우주 물레방아 — circular chamber (ring wall with an entrance & exit gap) + multi-paddle rotor.
// Marbles drop through the entrance gap, rest on the chamber wall and are swept by the paddles
// around to the exit gap, where they fall out. `speed` sign picks the rotation direction.
export function paddleWheelStage(host, {
  center, wallR = 1.62, hubR = 0.5, tipR = 1.48, depth = 1.7, arms = 5, speed = 0.75,
  entranceAngle = 135, entranceHalf = 26, exitAngle = 315, exitHalf = 26,
  color = STAGE_THEME.wheel.color, glow = STAGE_THEME.wheel.glow, wallThick = 0.16, segs = 40,
  entryNeck = null,
}) {
  ensureHost(host);
  const [cx, cy, cz = 0] = center;
  const angDiff = (a, b) => { let d = ((a - b) % 360 + 540) % 360 - 180; return Math.abs(d); };
  const inGap = (deg) => angDiff(deg, entranceAngle) <= entranceHalf || angDiff(deg, exitAngle) <= exitHalf;
  const dA = 360 / segs;
  const rMid = wallR + wallThick / 2;
  const arcHalf = ((wallR + wallThick) * Math.PI / segs) * 1.06;
  for (let i = 0; i < segs; i++) {
    const a = i * dA + dA / 2;
    if (inGap(a)) continue;
    const th = (a * Math.PI) / 180;
    const c = Math.cos(th), s = Math.sin(th);
    host.solids.push({
      t: 'box', half: [arcHalf, wallThick / 2, depth / 2 + 0.05],
      pos: [cx + rMid * c, cy + rMid * s, cz],
      quat: qFromBasis([-s, c, 0], [c, s, 0], [0, 0, -1]),
      style: { kind: 'wheelWall', color }, phys: { mat: 'rail' },
    });
  }
  // front / back glass sheets keep marbles inside the wheel plane
  for (const zs of [-1, 1]) {
    host.solids.push({
      t: 'box', half: [wallR + 0.35, wallR + 0.35, 0.07], pos: [cx, cy, cz + zs * (depth / 2 + 0.1)],
      style: { kind: 'glassWall', axis: 'z' }, phys: { mat: 'rail' },
    });
  }
  // decorative glow rings (local XY plane)
  host.solids.push({ t: 'ring', collide: false, pos: [cx, cy, cz], style: { kind: 'wheelRing', radius: wallR + wallThick + 0.05, tube: 0.07, color: glow } });
  host.solids.push({ t: 'ring', collide: false, pos: [cx, cy, cz], style: { kind: 'wheelRing', radius: tipR + 0.02, tube: 0.035, color, opacity: 0.5 } });
  // entrance collar: two plates from the entrance gap edges up to the neck opening
  if (entryNeck) {
    const [nx, ny, nHalf] = entryNeck;
    const gapA = (entranceAngle - entranceHalf) * Math.PI / 180;
    const gapB = (entranceAngle + entranceHalf) * Math.PI / 180;
    const pts = [
      [cx + wallR * Math.cos(gapA), cy + wallR * Math.sin(gapA)],
      [cx + wallR * Math.cos(gapB), cy + wallR * Math.sin(gapB)],
    ];
    const targets = [[nx - nHalf, ny], [nx + nHalf, ny]];
    // pair each gap edge with the neck edge on the same side of the entrance centre line
    const mid = entranceAngle * Math.PI / 180;
    const mx = cx + wallR * Math.cos(mid), my = cy + wallR * Math.sin(mid);
    const sideOf = (pt) => (pt[0] - nx) * (mx - nx) + (pt[1] - ny) * (my - ny);
    pts.sort((a, b) => sideOf(a) - sideOf(b));
    targets.sort((a, b) => sideOf(a) - sideOf(b));
    for (let k = 0; k < 2; k++) {
      const p0 = pts[k], p1 = targets[k];
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
      const len = Math.hypot(dx, dy);
      if (len < 0.05) continue;
      const quat = qAxisAngle(0, 0, 1, Math.atan2(dy, dx));
      host.solids.push({
        t: 'box', half: [len / 2 + 0.05, 0.08, depth / 2 + 0.02], pos: [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, cz], quat,
        style: { kind: 'wheelWall', color }, phys: { mat: 'rail' },
      });
    }
  }
  // multi-shape rotor
  const shapes = [];
  const thick = 0.1;
  for (let a = 0; a < arms; a++) {
    const ang = (a * 2 * Math.PI) / arms;
    const rm = (hubR + tipR) / 2, hl = (tipR - hubR) / 2;
    shapes.push({
      t: 'box', half: [hl, thick, (depth - 0.16) / 2],
      shapePos: [Math.cos(ang) * rm, Math.sin(ang) * rm, 0],
      shapeQuat: qAxisAngle(0, 0, 1, ang),
    });
  }
  shapes.push({ t: 'cyl', r: hubR - 0.03, h: depth - 0.24, shapePos: [0, 0, 0], shapeQuat: qAxisAngle(1, 0, 0, Math.PI / 2) });
  const rotor = {
    t: 'paddleWheel', shapes, pos: [cx, cy, cz], quat: [0, 0, 0, 1],
    motion: { type: 'spin', axis: [0, 0, 1], speed },
    style: { kind: 'paddleWheel', arms, hubR, tipR, thick, depth: depth - 0.16, color, glow },
    phys: { mat: 'spinner', kick: 0.42, tag: 'wheel' },
  };
  host.solids.push(rotor);
  host.tickers.push((b, h, race) => {
    if (b.laneFlag === 'wheel') return;
    const p = b.body.position;
    const dx = p.x - cx, dy = p.y - cy, dz = p.z - cz;
    if (dx * dx + dy * dy < (wallR - 0.15) * (wallR - 0.15) && Math.abs(dz) < depth / 2) {
      b.laneFlag = 'wheel';
      race.stats.wheelBalls++;
    }
  });
  const exitPos = [cx + wallR * Math.cos((exitAngle * Math.PI) / 180), cy + wallR * Math.sin((exitAngle * Math.PI) / 180), cz];
  const entrancePos = [cx + wallR * Math.cos((entranceAngle * Math.PI) / 180), cy + wallR * Math.sin((entranceAngle * Math.PI) / 180), cz];
  return { rotor, center: [cx, cy, cz], wallR, hubR, tipR, depth, exitPos, entrancePos };
}

// ------------------------------------------------------------------------------------------
// 점프 패드 — glowing pad; a marble rolling over it is flung along the pad normal (+up) and
// sideways along the pad tangent (sign = side the marble came from), with a per-ball cooldown.
export function jumpPad(host, {
  pos, normal, tangent, radius = 0.7, up = 4.4, side = 2.0, cd = 0.85,
  color = STAGE_THEME.jump.color, glow = STAGE_THEME.jump.glow, seed = 0.5,
}) {
  ensureHost(host);
  const nl = Math.hypot(normal[0], normal[1], normal[2]) || 1;
  const n = [normal[0] / nl, normal[1] / nl, normal[2] / nl];
  let t = [tangent[0], tangent[1], tangent[2]];
  const dt = t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
  t = [t[0] - dt * n[0], t[1] - dt * n[1], t[2] - dt * n[2]];
  const tl = Math.hypot(t[0], t[1], t[2]) || 1;
  t = [t[0] / tl, t[1] / tl, t[2] / tl];
  const idx = host.jumpPads.length;
  const pad = { idx, pos: pos.slice(), normal: n, tangent: t, radius, up, side, cd, seed };
  host.jumpPads.push(pad);
  host.solids.push({
    t: 'jumpPad', collide: false, pos: pos.slice(), quat: quatFacing(n, t),
    style: { kind: 'jumpPad', radius, color, glow, idx, phase: idx * 1.3 },
  });
  return pad;
}

// ------------------------------------------------------------------------------------------
// 링 범퍼 — a ring of bumper spheres (with a glowing torus) that marbles bounce off or thread.
export function ringBumper(host, {
  center, normal, tangent, ringR = 0.85, count = 6, r = 0.26, kick = 2.6,
  color = '#ff8fe0', ringColor = '#ffd166', phase = 0,
}) {
  ensureHost(host);
  const nl = Math.hypot(normal[0], normal[1], normal[2]) || 1;
  const n = [normal[0] / nl, normal[1] / nl, normal[2] / nl];
  let t1 = [tangent[0], tangent[1], tangent[2]];
  const d1 = t1[0] * n[0] + t1[1] * n[1] + t1[2] * n[2];
  t1 = [t1[0] - d1 * n[0], t1[1] - d1 * n[1], t1[2] - d1 * n[2]];
  const l1 = Math.hypot(t1[0], t1[1], t1[2]) || 1;
  t1 = [t1[0] / l1, t1[1] / l1, t1[2] / l1];
  const t2 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]];
  for (let i = 0; i < count; i++) {
    const a = phase + (i * 2 * Math.PI) / count;
    const c = Math.cos(a), s = Math.sin(a);
    host.solids.push({
      t: 'sphere', r,
      pos: [center[0] + ringR * (c * t1[0] + s * t2[0]), center[1] + ringR * (c * t1[1] + s * t2[1]), center[2] + ringR * (c * t1[2] + s * t2[2])],
      style: { kind: 'bumper', r, color: i % 2 ? color : ringColor },
      phys: { mat: 'bumper', kick, tag: 'ringBumper' },
    });
  }
  host.solids.push({
    t: 'ring', collide: false, pos: center.slice(), quat: quatFacing(n, t1),
    style: { kind: 'ringBumper', radius: ringR, tube: r * 0.72, color: ringColor },
  });
}

// ------------------------------------------------------------------------------------------
// V자 모래시계 슈트 — V funnel in the x-y plane (depth along z) with glowing side walls.
// Top opening ±halfTop at yTop converging to a gap ±halfGap at yThroat.
export function vHopper(host, {
  cx = 0, cz = 0, yTop, yThroat, halfTop, halfGap, depthHalf, thick = 0.12,
  color = STAGE_THEME.hourglass.color, glow = STAGE_THEME.hourglass.glow, wallH = 0.55,
}) {
  ensureHost(host);
  const dx = halfTop - halfGap, dy = yTop - yThroat;
  const len = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);
  for (const s of [-1, 1]) {
    const x0 = cx + s * halfTop, x1 = cx + s * halfGap;
    const mx = (x0 + x1) / 2, my = (yTop + yThroat) / 2;
    const quat = qAxisAngle(0, 0, 1, s > 0 ? ang : -ang);
    // plate normal (up toward the inside of the V)
    const nx = s > 0 ? -Math.sin(ang) : Math.sin(ang);   // points inward/up
    const ny = Math.cos(ang);
    host.solids.push({
      t: 'box', half: [len / 2, thick / 2, depthHalf], pos: [mx, my, cz], quat,
      style: { kind: 'ramp', color }, phys: { mat: 'surface' },
    });
    for (const zs of [-1, 1]) {
      host.solids.push({
        t: 'box', half: [len / 2 + 0.06, wallH, 0.07],
        pos: [mx + nx * (wallH - thick), my + ny * (wallH - thick), cz + zs * (depthHalf + 0.05)], quat,
        style: { kind: 'rail', color: glow }, phys: { mat: 'rail' },
      });
    }
  }
}

// ------------------------------------------------------------------------------------------
// 발광 단 이름 라벨 (sprite; the renderer draws text on a canvas — no external assets)
export function stageLabel(host, { pos, text, sub = '', color = '#ffd166', scale = 1.0 }) {
  ensureHost(host);
  host.solids.push({ t: 'label', collide: false, pos: pos.slice(), style: { kind: 'stageLabel', text, sub, color, scale } });
}

// ------------------------------------------------------------------------------------------
// 작은 헬퍼: 회전한 박스 하나 추가
export function addBox(host, half, pos, quat, style, phys) {
  host.solids.push({ t: 'box', half: half.slice(), pos: pos.slice(), quat: quat ? quat.slice() : [0, 0, 0, 1], style, phys: phys || { mat: 'surface' } });
  return host.solids[host.solids.length - 1];
}
