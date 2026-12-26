// Race core — pure physics (cannon-es), no rendering. Runs in the browser and in Node tests.
import * as CANNON from 'cannon-es';
import { makeRng, hash32, qAxisAngle, qMul, clamp } from './qmath.js';

export const BALL_R = 0.3;
export const FIXED_STEP = 1 / 120;

// v5 pack dynamics ("우주 드래프트") — a positional, identity-blind rubber band that keeps the pack
// tight so the lead can change hands late in the race. Every marble is subject to the same rule
// (same physics body, same rule by gap to the leader), so ball fairness is untouched.
export const PACK_DEFAULT = {
  enabled: true,
  catchUp: 0.24,      // per-second speed gain rate for a trailing marble (× terminal speed)
  leaderSlow: 0.42,   // per-second speed loss rate for a lone leader
  startGap: 0.012,    // progress gap before drafting starts
  fullGap: 0.09,      // gap at which a trailer gets the full catch-up
  leadGap: 0.010,     // gap to 2nd place before the leader starts feeling the brake
  leadFade: 0.035,    // gap span over which the leader brake ramps to full
};

const C = CANNON;

function quatToCannon(q, out) {
  out.set(q[0], q[1], q[2], q[3]);
  return out;
}

// v4 stat counters (reset on load and start). v4 gimmicks report interaction counts here so
// the headless harness can prove each new stage really touches the marbles.
export function freshStats() {
  return {
    impacts: 0, boosts: 0, stuck: 0, rescues: 0, maxSpeed: 0, oob: 0, teleports: 0,
    fieldTouches: 0, maxFieldDwell: 0, maxWormPerBall: 0,
    seesawTilts: 0, shutterOpens: 0, shutterHolds: 0, jumpKicks: 0, wheelBalls: 0,
    splitA: 0, splitB: 0, hourglassDrops: 0, heldTicks: 0,
  };
}

export class Race {
  constructor() {
    this.listeners = {};
    this.state = 'idle';
    this.course = null;
    this.courseId = null;
    this.world = null;
    this.balls = [];
    this.participants = [];
    this.finishOrder = [];
    this.time = 0;
    this.accum = 0;
    this.pickMode = 'first';
    this.pickN = 3;
    this.result = null;
    this.kinematics = [];
    this.oscillators = [];
    this.gravityFields = [];
    this.wormholes = [];
    this.maxSpeed = 16;
    this.stuckTimer = 0;
    this.runSeed = 1;
    this.layoutSeed = 0;
    this.spawnSeed = 0;
    this.motionClock = 0;
    this.stats = freshStats();
    this.bodyTags = new Map();
    this.updaters = [];
    this.jumpPads = [];
    this.tickers = [];
    this.bodyBySolid = new Map();
    this.packCfg = { ...PACK_DEFAULT };
    this._packClock = 0;
  }

  on(type, fn) {
    this.listeners[type] = fn;
    return this;
  }

  _emit(type, ...args) {
    const fn = this.listeners[type];
    if (fn) fn(...args);
  }

  // ---------------------------------------------------------------- loading
  loadCourse(course, participants, opts = {}) {
    this.course = course;
    this.courseId = course.id;
    this.participants = participants.map((p) => ({ name: p.name, weight: p.weight ?? 1 }));
    this.maxSpeed = course.maxSpeed ?? 16;
    this.packCfg = course.pack === false ? null : { ...PACK_DEFAULT, ...(course.pack || {}) };
    // optional per-course ball physics (identical for every marble → fairness untouched);
    // courses without it keep the classic 0.01 / 0.25 damping.
    const bp = course.ballPhysics || {};
    this.ballPhysics = { linearDamping: bp.linearDamping ?? 0.01, angularDamping: bp.angularDamping ?? 0.25 };
    this._packClock = 0;
    this.stats = freshStats();
    this.result = null;
    this.finishOrder = [];
    this.time = 0;
    this.accum = 0;
    this.state = 'idle';
    this.kinematics = [];
    this.oscillators = [];
    this.updaters = course.updaters || [];
    this.jumpPads = course.jumpPads || [];
    this.tickers = course.tickers || [];
    this.bodyBySolid = new Map();
    // Fresh random spawn seed on every load / reset unless the caller pins one (tests).
    this.spawnSeed = (opts.spawnSeed ?? Math.floor(Math.random() * 0xffffffff)) >>> 0;
    this.layoutSeed = (course.layoutSeed ?? opts.layoutSeed ?? 0) >>> 0;
    this.gravityFields = (course.gravityFields || []).map((f) => ({
      ...f, pos: f.pos.slice(), planeNormal: f.planeNormal ? f.planeNormal.slice() : null,
    }));
    this.wormholes = (course.wormholes || []).map((w) => ({ ...w, entry: w.entry.slice(), exit: w.exit.slice(), exitVel: w.exitVel.slice() }));
    this.bodyTags = new Map();
    this.ballByBodyId = new Map();

    const world = new C.World({
      gravity: new C.Vec3(0, -(course.gravity ?? 14), 0),
      allowSleep: true,
    });
    this.world = world;
    world.broadphase = new C.SAPBroadphase(world);
    world.solver.iterations = course.solverIterations ?? 10;
    world.solver.tolerance = 0.002;
    world.defaultContactMaterial.friction = 0.1;
    world.defaultContactMaterial.restitution = 0.3;

    const mats = {
      ball: new C.Material('ball'),
      surface: new C.Material('surface'),
      rail: new C.Material('rail'),
      bumper: new C.Material('bumper'),
      spinner: new C.Material('spinner'),
      soft: new C.Material('soft'),
    };
    this.mats = mats;
    const cm = (a, b, friction, restitution) =>
      world.addContactMaterial(new C.ContactMaterial(a, b, {
        friction,
        restitution,
        contactEquationStiffness: 1e7,
        contactEquationRelaxation: 3,
      }));
    // NOTE: friction must stay well below tan(slope) of the gentlest course (≈0.10), otherwise
    // cannon's friction equation can hold a ball statically on a slope instead of letting it roll.
    const ct = course.contact || {};
    cm(mats.ball, mats.surface, ct.surfaceFriction ?? 0.06, ct.surfaceRestitution ?? 0.16);
    cm(mats.ball, mats.rail, 0.04, 0.18);
    cm(mats.ball, mats.bumper, 0.04, 0.52);
    cm(mats.ball, mats.spinner, 0.08, 0.18);
    cm(mats.ball, mats.soft, 0.02, 0.05);
    cm(mats.ball, mats.ball, 0.03, 0.10);

    // ---- static & kinematic solids from the course description
    for (const s of course.solids) {
      if (s.collide === false) continue;
      const body = new C.Body({
        mass: 0,
        type: s.motion ? C.Body.KINEMATIC : C.Body.STATIC,
        material: mats[s.phys?.mat ?? 'surface'],
      });
      const shapeList = s.shapes && s.shapes.length ? s.shapes : [s];
      for (const sh of shapeList) {
        const shape = this._makeShape(sh);
        const off = sh.shapePos ? new C.Vec3(...sh.shapePos) : new C.Vec3(0, 0, 0);
        const sq = sh.shapeQuat ? quatToCannon(sh.shapeQuat, new C.Quaternion()) : new C.Quaternion();
        body.addShape(shape, off, sq);
      }
      body.position.set(s.pos[0], s.pos[1], s.pos[2]);
      if (s.quat) quatToCannon(s.quat, body.quaternion);
      body.userData = {
        kind: s.style?.kind ?? 'solid',
        tag: s.phys?.tag ?? s.style?.kind ?? 'solid',
        kick: s.phys?.kick ?? 0,
        solid: s,
      };
      if (s.style?.kind) this.bodyTags.set(body.id, s.style.kind);
      this.bodyBySolid.set(s, body);
      if (s.motion) {
        const m = s.motion;
        if (m.type === 'spin') {
          const ax = m.axis || [0, 1, 0];
          const len = Math.hypot(ax[0], ax[1], ax[2]) || 1;
          body.angularVelocity.set((ax[0] / len) * m.speed, (ax[1] / len) * m.speed, (ax[2] / len) * m.speed);
          body.linearDamping = 0;
          body.angularDamping = 0;
          this.kinematics.push({ body, axis: [ax[0] / len, ax[1] / len, ax[2] / len], speed: m.speed });
        } else if (m.type === 'oscillate') {
          const ax = m.axis || [1, 0, 0];
          const len = Math.hypot(ax[0], ax[1], ax[2]) || 1;
          body.linearDamping = 0;
          body.angularDamping = 0;
          this.oscillators.push({
            body, base: [s.pos[0], s.pos[1], s.pos[2]],
            axis: [ax[0] / len, ax[1] / len, ax[2] / len],
            amp: m.amp ?? 0.6, freq: m.freq ?? 1.3, phase: m.phase ?? 0,
          });
        } else if (m.type === 'custom') {
          // v4: driven every sub-step by an updater registered in course.updaters
          body.linearDamping = 0;
          body.angularDamping = 0;
        }
      }
      if (!s.motion) body.updateMassProperties();
      world.addBody(body);
    }
    this._updateOscillators();

    // ---- balls
    const n = this.participants.length;
    const sphere = new C.Sphere(BALL_R);
    this.balls = [];
    for (let i = 0; i < n; i++) {
      const p = this.participants[i];
      const body = new C.Body({
        mass: 1,
        shape: sphere,
        material: mats.ball,
        linearDamping: this.ballPhysics.linearDamping,
        angularDamping: this.ballPhysics.angularDamping,
        allowSleep: false,
      });
      body.userData = { kind: 'ball', index: i };
      const ball = {
        idx: i,
        num: i + 1,
        name: p.name,
        weight: p.weight ?? 1,
        body,
        active: false,
        finished: false,
        finishTime: 0,
        rank: 0,
        spawn: null,
        lastCheck: new C.Vec3(),
        lastProgress: 0,
        stall: 0,
        stuck: 0,
        kickCooldown: 0,
        lastPos: [0, 0, 0],
        impactSpeed: 0,
        wormCooldown: 0,
        wormCount: 0,
        fieldDwell: new Float32Array(this.gravityFields.length),
        padCd: 0,
        laneFlag: null,
        still: 0,
        trap: 0,
        anchor: new C.Vec3(),
        packBoost: 0,
        leadBrake: 0,
        prog: 0,
      };
      body.addEventListener('collide', (ev) => this._onBallCollide(ball, ev));
      this.balls.push(ball);
      this.ballByBodyId.set(body.id, ball);
      world.addBody(body);
    }

    // place idle (asleep) at shuffled spawn positions (fresh random shuffle every load)
    const poseRng = makeRng((this.spawnSeed ^ hash32(course.id) ^ (n * 2654435761)) >>> 0);
    for (let i = 0; i < n; i++) {
      const s = course.spawn(i, n, this.balls[i].weight, poseRng, true);
      const b = this.balls[i];
      b.spawn = s;
      b.body.position.set(s.pos[0], s.pos[1], s.pos[2]);
      b.body.previousPosition.set(s.pos[0], s.pos[1], s.pos[2]);
      b.body.interpolatedPosition.set(s.pos[0], s.pos[1], s.pos[2]);
      b.body.velocity.set(0, 0, 0);
      b.body.angularVelocity.set(0, 0, 0);
      b.body.sleep();
    }
    for (const u of this.updaters) if (u.reset) u.reset(this);
    this.state = 'idle';
    return this;
  }

  _makeShape(s) {
    if (s.t === 'box') return new C.Box(new C.Vec3(s.half[0], s.half[1], s.half[2]));
    if (s.t === 'sphere') return new C.Sphere(s.r);
    if (s.t === 'cyl') return new C.Cylinder(s.rTop ?? s.r, s.rBot ?? s.r, s.h, s.seg ?? 12);
    throw new Error('unknown shape ' + s.t);
  }

  setPick(mode, n) {
    this.pickMode = mode;
    if (n != null) this.pickN = Math.max(1, Math.min(100, Math.floor(n)));
    if (mode === 'topN') this.pickN = Math.max(1, Math.min(this.balls.length, this.pickN));
  }

  // ---------------------------------------------------------------- start / reset
  reset() {
    this.loadCourse(this.course, this.participants, {});
  }

  start(seed) {
    if (!this.course) return;
    if (this.state === 'racing') return;
    this.runSeed = (seed ?? Math.floor(Math.random() * 0xffffffff)) >>> 0;
    const rng = makeRng((this.runSeed ^ hash32(this.course.id) ^ (this.balls.length * 7919)) >>> 0);
    this.rng = rng;
    this.time = 0;
    this.accum = 0;
    this.finishOrder = [];
    this.result = null;
    this.stuckTimer = 0;
    this.stats = freshStats();
    this.speedFactor = 1;
    for (const b of this.balls) {
      const s = this.course.spawn(b.idx, this.balls.length, b.weight, rng, false);
      b.spawn = s;
      b.active = true;
      b.finished = false;
      b.rank = 0;
      b.finishTime = 0;
      b.stuck = 0;
      b.stall = 0;
      b.noProg = 0;
      b.kickCooldown = 0;
      b.lastProgress = 0;
      b.lastImpactTime = -1;
      b.bumperHits = 0;
      b.wormCooldown = 0;
      b.wormCount = 0;
      b.padCd = 0;
      b.laneFlag = null;
      b.still = 0;
      b.trap = 0;
      b.packBoost = 0;
      b.leadBrake = 0;
      b.prog = 0;
      this._packClock = 0;
      b.anchor.set(s.pos[0], s.pos[1], s.pos[2]);
      if (b.fieldDwell) b.fieldDwell.fill(0);
      const body = b.body;
      if (!this.world.bodies.includes(body)) this.world.addBody(body);
      body.position.set(s.pos[0], s.pos[1], s.pos[2]);
      body.previousPosition.set(s.pos[0], s.pos[1], s.pos[2]);
      body.interpolatedPosition.set(s.pos[0], s.pos[1], s.pos[2]);
      body.quaternion.set(0, 0, 0, 1);
      body.previousQuaternion.set(0, 0, 0, 1);
      body.interpolatedQuaternion.set(0, 0, 0, 1);
      body.angularVelocity.set(0, 0, 0);
      body.velocity.set(s.vel[0], s.vel[1], s.vel[2]);
      body.force.set(0, 0, 0);
      body.torque.set(0, 0, 0);
      body.wakeUp();
      b.lastCheck.set(s.pos[0], s.pos[1], s.pos[2]);
    }
    this.state = 'racing';
  }

  // ---------------------------------------------------------------- stepping
  // In idle we only advance the kinematic spinners / oscillators / v4 updaters so the scene stays alive.
  advanceIdle(dt) {
    if (!this.kinematics.length && !this.oscillators.length && !this.updaters.length) return;
    const d = Math.min(dt, 0.05);
    this.motionClock += d;
    for (const k of this.kinematics) {
      const dq = qAxisAngle(k.axis[0], k.axis[1], k.axis[2], k.speed * d);
      const q = k.body.quaternion;
      const cur = [q.x, q.y, q.z, q.w];
      const out = qMul(dq, cur);
      q.set(out[0], out[1], out[2], out[3]);
    }
    this._updateOscillators();
    for (const u of this.updaters) u.step(d, this);
  }

  _updateOscillators() {
    const t = this.motionClock;
    for (const o of this.oscillators) {
      const ph = o.freq * t + o.phase;
      const s = Math.sin(ph), c = Math.cos(ph);
      const body = o.body;
      const px = o.base[0] + o.axis[0] * o.amp * s;
      const py = o.base[1] + o.axis[1] * o.amp * s;
      const pz = o.base[2] + o.axis[2] * o.amp * s;
      body.position.set(px, py, pz);
      body.previousPosition.set(px, py, pz);
      body.interpolatedPosition.set(px, py, pz);
      const vs = o.amp * o.freq * c;
      body.velocity.set(o.axis[0] * vs, o.axis[1] * vs, o.axis[2] * vs);
      body.aabbNeedsUpdate = true;
    }
  }

  // Gravity fields: smooth-falloff attract / repel acceleration with a strict speed cap and a
  // per-ball dwell timer that fades the force to zero after `dwellEnd` seconds — no traps.
  _applyGravityFields(ball, h) {
    const fields = this.gravityFields;
    if (!fields || !fields.length) return;
    const p = ball.body.position;
    const v = ball.body.velocity;
    const dwell = ball.fieldDwell;
    for (let i = 0; i < fields.length; i++) {
      const f = fields[i];
      const dx = p.x - f.pos[0], dy = p.y - f.pos[1], dz = p.z - f.pos[2];
      let fx = dx, fy = dy, fz = dz;
      if (f.planeNormal) {
        const n = f.planeNormal;
        const dn = dx * n[0] + dy * n[1] + dz * n[2];
        if (Math.abs(dn) > f.thickness) {
          if (dwell[i] > 0) dwell[i] = Math.max(0, dwell[i] - h * 2.5);
          continue;
        }
        fx -= dn * n[0]; fy -= dn * n[1]; fz -= dn * n[2];
      }
      const d2 = fx * fx + fy * fy + fz * fz;
      const R = f.radius;
      if (d2 >= R * R) {
        if (dwell[i] > 0) dwell[i] = Math.max(0, dwell[i] - h * 2.5);
        continue;
      }
      const d = Math.sqrt(d2);
      if (dwell[i] === 0) this.stats.fieldTouches++;
      dwell[i] += h;
      if (dwell[i] > this.stats.maxFieldDwell) this.stats.maxFieldDwell = dwell[i];
      // dwell safety: force melts away after dwelling too long so balls can never get pinned
      let dwellFade = 1;
      if (dwell[i] > f.dwellStart) {
        dwellFade = clamp(1 - (dwell[i] - f.dwellStart) / Math.max(0.05, f.dwellEnd - f.dwellStart), 0, 1);
      }
      if (dwellFade <= 0) continue;
      const u = clamp(d / R, 0, 1);
      const edge = 1 - u * u;
      let fall = edge * edge;                    // smooth falloff to zero at the rim
      if (f.mode === 'attract' && d < R * 0.3) fall *= (d / (R * 0.3)) * (d / (R * 0.3)); // soft core (passes over center)
      const a = Math.min(f.accel, 6.5) * fall * dwellFade;
      if (a < 0.02) continue;
      const inv = 1 / Math.max(d, 1e-3);
      const dir = f.mode === 'attract' ? -1 : 1;
      // cap the field-driven radial speed (natural gravity is untouched)
      const vr = (v.x * fx + v.y * fy + v.z * fz) * inv * dir;
      if (vr > f.maxRadial) continue;
      let ax = fx * inv * a * dir, ay = fy * inv * a * dir, az = fz * inv * a * dir;
      if (f.planeNormal) {
        const n = f.planeNormal;
        const an = ax * n[0] + ay * n[1] + az * n[2];
        ax -= an * n[0]; ay -= an * n[1]; az -= an * n[2];
      }
      v.x += ax * h; v.y += ay * h; v.z += az * h;
    }
  }

  // Wormhole pairs: entering the entry sphere teleports the ball to the paired exit portal.
  _applyWormholes(ball, h) {
    if (ball.wormCooldown > 0) { ball.wormCooldown = Math.max(0, ball.wormCooldown - h); return; }
    const list = this.wormholes;
    if (!list || !list.length) return;
    if ((ball.wormCount || 0) >= 3) return;   // a marble may warp at most 3 times per race
    const p = ball.body.position;
    const v = ball.body.velocity;
    for (let i = 0; i < list.length; i++) {
      const w = list[i];
      const dx = p.x - w.entry[0], dy = p.y - w.entry[1], dz = p.z - w.entry[2];
      if (dx * dx + dy * dy + dz * dz > w.entryR * w.entryR) continue;
      const rng = this.rng || Math.random;
      const ex = w.exit[0] + (rng() - 0.5) * 0.1;
      const ey = w.exit[1];
      const ez = w.exit[2] + (rng() - 0.5) * 0.1;
      const ev = w.exitVel;
      p.set(ex, ey, ez);
      ball.body.previousPosition.set(ex, ey, ez);
      ball.body.interpolatedPosition.set(ex, ey, ez);
      v.set(ev[0] + (rng() - 0.5) * 0.5, ev[1] + (rng() - 0.5) * 0.2, ev[2] + (rng() - 0.5) * 0.5);
      ball.body.angularVelocity.set(0, 0, 0);
      ball.body.force.set(0, 0, 0);
      ball.body.torque.set(0, 0, 0);
      ball.body.aabbNeedsUpdate = true;
      ball.wormCooldown = w.cooldown ?? 1.35;
      ball.wormCount = (ball.wormCount || 0) + 1;
      if (ball.wormCount > this.stats.maxWormPerBall) this.stats.maxWormPerBall = ball.wormCount;
      ball.lastCheck.set(ex, ey, ez);
      ball.stall = 0;
      this.stats.teleports++;
      this._emit('warp', ball, w);
      return;
    }
  }

  advance(dt, speed = 1) {
    if (this.state === 'racing') {
      // catch-up cap raised from 0.1 s: on slow software-GL devices (~3 fps) a 0.1 s clamp made a 2×
      // race run at a quarter speed; physics still uses the fixed 1/120 sub-step so nothing changes
      this.accum += Math.min(dt, 0.4) * speed;
      let steps = 0;
      const maxSteps = 16 + Math.ceil(speed * 48);
      while (this.accum >= FIXED_STEP && steps < maxSteps && this.state === 'racing') {
        this._step(FIXED_STEP);
        this.accum -= FIXED_STEP;
        steps++;
      }
      if (this.accum > FIXED_STEP * maxSteps) this.accum = 0;
      // v5 physics↔render interpolation: publish previous→current poses blended by the leftover
      // accumulator fraction (alpha) so the renderer draws smooth sub-step motion at any speed.
      this._interpolate(clamp(this.accum / FIXED_STEP, 0, 1));
      return steps;
    }
    if (this.state === 'idle') this.advanceIdle(dt);
    return 0;
  }

  _interpolate(alpha) {
    const balls = this.balls;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const body = b.body;
      const pp = body.previousPosition, p = body.position, ip = body.interpolatedPosition;
      // a teleport (wormhole / rare rescue) must not smear across the map for one frame
      const dx = p.x - pp.x, dy = p.y - pp.y, dz = p.z - pp.z;
      if (dx * dx + dy * dy + dz * dz > 6.25) {
        ip.copy(p);
        body.interpolatedQuaternion.copy(body.quaternion);
        continue;
      }
      pp.lerp(p, alpha, ip);
      body.previousQuaternion.slerp(body.quaternion, alpha, body.interpolatedQuaternion);
      body.interpolatedQuaternion.normalize();
    }
  }

  // v5 pack dynamics — recomputed every 0.05 s: who is trailing (draft boost) and whether the
  // leader is far enough ahead to feel a gentle governor.
  _updatePack() {
    const pk = this.packCfg;
    if (!pk || !pk.enabled) return;
    const course = this.course;
    const balls = this.balls;
    let lead = -1, second = -1;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const pr = course.progress(b.body.position);
      b.prog = pr;
      if (pr > lead) { second = lead; lead = pr; } else if (pr > second) second = pr;
    }
    if (lead < 0 || second < 0) {
      for (const b of balls) { b.packBoost = 0; b.leadBrake = 0; }
      return;
    }
    const bt = clamp((lead - second - pk.leadGap) / pk.leadFade, 0, 1);
    const span = Math.max(1e-4, pk.fullGap - pk.startGap);
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const gap = lead - b.prog;
      b.packBoost = clamp((gap - pk.startGap) / span, 0, 1);
      b.leadBrake = gap <= 1e-6 ? bt : 0;
    }
  }

  _applyPack(ball, h) {
    const pk = this.packCfg;
    if (!pk || !pk.enabled) return;
    const k = ball.packBoost * pk.catchUp - ball.leadBrake * pk.leaderSlow;
    if (k === 0) return;
    const v = ball.body.velocity;
    if (v.x * v.x + v.y * v.y + v.z * v.z < 0.04) return;
    const m = 1 + k * h;
    v.x *= m; v.y *= m; v.z *= m;
    // optional soft ceiling for draft assists (keeps a boosted chaser from rocketing off a banked bend)
    if (pk.vmax) {
      const sp = Math.hypot(v.x, v.y, v.z);
      if (sp > pk.vmax) { const f = pk.vmax / sp; v.x *= f; v.y *= f; v.z *= f; }
    }
  }

  // v4 jump pads: stepping on a pad flings the ball along the pad normal + sideways (per-ball cooldown).
  _applyJumpPads(ball, h) {
    if (ball.padCd > 0) { ball.padCd -= h; return; }
    const pads = this.jumpPads;
    if (!pads || !pads.length) return;
    const p = ball.body.position;
    for (let i = 0; i < pads.length; i++) {
      const pd = pads[i];
      const dx = p.x - pd.pos[0], dy = p.y - pd.pos[1], dz = p.z - pd.pos[2];
      if (dx * dx + dy * dy + dz * dz > pd.radius * pd.radius) continue;
      const n = pd.normal;
      const dn = dx * n[0] + dy * n[1] + dz * n[2];
      if (dn < -0.25 || dn > 0.9) continue;
      const t = pd.tangent;
      const dt = dx * t[0] + dy * t[1] + dz * t[2];
      const sg = dt >= 0 ? 1 : -1;
      const v = ball.body.velocity;
      const kickN = pd.up * (0.85 + 0.3 * (pd.seed ?? 0.5));
      const kickT = pd.side * sg;
      v.x += n[0] * kickN + t[0] * kickT;
      v.y += n[1] * kickN + t[1] * kickT;
      v.z += n[2] * kickN + t[2] * kickT;
      ball.padCd = pd.cd;
      this.stats.jumpKicks++;
      this._emit('jump', ball, pd);
      return;
    }
  }

  _step(h) {
    const course = this.course;
    this.time += h;
    this.motionClock += h;
    this._updateOscillators();
    for (const u of this.updaters) u.step(h, this);
    const balls = this.balls;

    this._packClock += h;
    if (this._packClock >= 0.05) { this._packClock = 0; this._updatePack(); }
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const body = b.body;
      if (b.kickCooldown > 0) b.kickCooldown -= h;
      course.forces(b, h, this);
      this._applyJumpPads(b, h);
      if (this.tickers.length) for (const t of this.tickers) t(b, h, this);
      this._applyGravityFields(b, h);
      this._applyPack(b, h);
      // clamp runaway speed
      const v = body.velocity;
      let sp2 = v.x * v.x + v.y * v.y + v.z * v.z;
      const ms = this.maxSpeed;
      if (sp2 > ms * ms) {
        const f = ms / Math.sqrt(sp2);
        v.x *= f; v.y *= f; v.z *= f;
        sp2 = ms * ms;
      }
      if (sp2 > this.stats.maxSpeed * this.stats.maxSpeed) this.stats.maxSpeed = Math.sqrt(sp2);
    }

    this.world.step(h);

    // wormhole teleports (post-integration, before finish/bounds checks)
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      this._applyWormholes(b, h);
    }

    // finish / bounds / stall checks
    const end = this.time > (course.maxTime ?? 80);
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const p = b.body.position;
      if (course.finish(p, b)) {
        this._finishBall(b);
        if (this.state !== 'racing') return;
        continue;
      }
      const bd = course.bounds;
      if (
        p.y < bd.min[1] - 2.5 || p.y > bd.max[1] + 4 ||
        p.x < bd.min[0] - 2.5 || p.x > bd.max[0] + 2.5 ||
        p.z < bd.min[2] - 2.5 || p.z > bd.max[2] + 2.5
      ) {
        this.stats.oob++;
        this.stats.rescues++;
        this.stats.stuck++;
        course.rescue(b, this);
      }
    }

    // periodic anti-stuck
    this.stuckTimer += h;
    if (this.stuckTimer >= 0.45) {
      const dtc = this.stuckTimer;
      this.stuckTimer = 0;
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        if (!b.active) continue;
        const p = b.body.position;
        const v = b.body.velocity;
        const dx = p.x - b.lastCheck.x, dy = p.y - b.lastCheck.y, dz = p.z - b.lastCheck.z;
        const moved = Math.hypot(dx, dy, dz);
        const sp = Math.hypot(v.x, v.y, v.z);
        const prog = course.progress(p);
        // v5: how long has this marble been truly motionless, or jiggling inside one small pocket
        // without making net progress? Teleport-style rescues only after ~3–4 s of that; everything
        // before is a gentle velocity nudge.
        if (sp < 0.06) b.still = (b.still || 0) + dtc; else b.still = 0;
        // v4: marbles queued behind a closed shutter gate are 'held' on purpose — don't nudge them
        const held = !!(course.held && course.held(p));
        if (held) { b.still = 0; b.trap = 0; b.anchor.set(p.x, p.y, p.z); }
        else if (prog > b.lastProgress + 0.004) {
          b.trap = 0; b.anchor.set(p.x, p.y, p.z);
        } else {
          const ax = p.x - b.anchor.x, ay = p.y - b.anchor.y, az = p.z - b.anchor.z;
          if (ax * ax + ay * ay + az * az > 1.44) { b.anchor.set(p.x, p.y, p.z); b.trap = 0; }   // roaming freely (e.g. swirling a bowl)
          else b.trap = (b.trap || 0) + dtc;
        }
        if (held) {
          this.stats.heldTicks++;
          b.stuck = 0;
          b.stall = 0;
        } else if (moved < 0.08 && sp < 0.5) {
          b.stuck++;
          this.stats.stuck++;
          if (b.stuck >= 3) this.stats.rescues++;
          course.nudge(b, b.stuck, this);
        } else if (prog <= b.lastProgress + 0.004) {
          b.stall += dtc;
          if (b.stall > 3.5) {
            b.stall = 0;
            b.stuck = Math.max(b.stuck + 1, 2);
            this.stats.stuck++;
            course.nudge(b, b.stuck, this);
          }
        } else {
          b.stall = 0;
          if (moved > 0.2) b.stuck = 0;
        }
        // v4 net-progress watchdog: a marble that keeps moving but never advances (pocket /
        // boost-pad trampoline / resting on a gate plank) gets a strong nudge after 14 s without new
        // progress (courses with watchdogTeleport may use the desperate rescue instead)
        if (held) b.noProg = 0;
        else if (prog <= b.lastProgress + 0.004) {
          b.noProg = (b.noProg || 0) + dtc;
          if (b.noProg > (course.watchdogSec || 14)) {
            b.noProg = 0;
            this.stats.rescues++;
            b.stuck = Math.max(b.stuck, 4);
            if (course.watchdogTeleport) b.trap = Math.max(b.trap || 0, 4.5);
            course.nudge(b, 4, this);
          }
        } else b.noProg = 0;
        if (prog > b.lastProgress) b.lastProgress = prog;
        b.lastCheck.set(p.x, p.y, p.z);
      }
    }

    if (end && this.state === 'racing') {
      // time limit — remaining balls are ranked by progress
      const rest = balls.filter((b) => b.active).sort((a, c) => course.progress(c.body.position) - course.progress(a.body.position));
      for (const b of rest) {
        b.forced = true;
        this._finishBall(b);
      }
    }
  }

  _onBallCollide(ball, ev) {
    if (!ball.active) return;
    const other = ev.body;
    const ud = other.userData || {};
    const contact = ev.contact;
    let impact = 0;
    try { impact = Math.abs(contact.getImpactVelocityAlongNormal()); } catch (e) { impact = 0; }
    if (impact < 0.6) return;
    this.stats.impacts++;
    const tag = ud.tag || 'solid';
    const kick = ud.kick || 0;
    if (kick > 0 && ball.kickCooldown <= 0) {
      const p = ball.body.position;
      const o = other.position;
      let dx, dy, dz;
      if (ud.solid && ud.solid.motion) {
        // moving bar: push along the bar's local velocity at the ball position (ω × r)
        const rx = p.x - o.x, ry = p.y - o.y, rz = p.z - o.z;
        const w = other.angularVelocity;
        dx = w.y * rz - w.z * ry; dy = w.z * rx - w.x * rz; dz = w.x * ry - w.y * rx;
        dx += other.velocity.x; dy += other.velocity.y; dz += other.velocity.z;
      } else if (ud.solid && ud.solid.phys && ud.solid.phys.kickAxis) {
        // deflect sideways along a given axis (e.g. pegs on a slope) instead of straight back
        const kx = ud.solid.phys.kickAxis;
        const along = (p.x - o.x) * kx[0] + (p.y - o.y) * kx[1] + (p.z - o.z) * kx[2];
        // deterministic tie-break (same run seeds → same run in node and the browser)
        const sg = Math.abs(along) > 0.02 ? Math.sign(along) : ((ball.idx + Math.floor(this.time * 120)) % 2 ? -1 : 1);
        dx = kx[0] * sg; dy = kx[1] * sg; dz = kx[2] * sg;
      } else {
        dx = p.x - o.x; dy = p.y - o.y; dz = p.z - o.z;
      }
      const l = Math.hypot(dx, dy, dz) || 1;
      const k = kick * clamp(impact / 4, 0.35, 1.25);
      ball.body.velocity.x += (dx / l) * k;
      ball.body.velocity.y += (dy / l) * k;
      ball.body.velocity.z += (dz / l) * k;
      ball.kickCooldown = 0.09;
      ball.bumperHits = (ball.bumperHits || 0) + 1;
    }
    if (impact > 0.9 && this.time - (ball.lastImpactTime ?? -1) > 0.05) {
      ball.lastImpactTime = this.time;
      this._emit('impact', ball, tag, impact, kick > 0, other.id);
    }
  }

  _finishBall(b) {
    if (b.finished) return;
    b.finished = true;
    b.active = false;
    b.finishTime = this.time;
    b.rank = this.finishOrder.length + 1;
    const p = b.body.position;
    const v = b.body.velocity;
    b.lastPos = [p.x, p.y, p.z];
    b.lastVel = [v.x, v.y, v.z];
    this.finishOrder.push(b);
    try { this.world.removeBody(b.body); } catch (e) { /* ignore */ }
    this._emit('finish', b);

    const n = this.pickMode === 'topN' ? this.pickN : this.pickMode === 'last' ? this.balls.length : 1;
    if (this.finishOrder.length >= n) this._end(false);
  }

  _end(timeout) {
    if (this.state === 'done') return;
    this.state = 'done';
    let winners;
    const order = this.finishOrder;
    if (this.pickMode === 'last') winners = [order[order.length - 1]];
    else if (this.pickMode === 'topN') winners = order.slice(0, this.pickN);
    else winners = order.slice(0, 1);
    this.result = {
      mode: this.pickMode,
      pickN: this.pickN,
      winners,
      order: order.slice(),
      time: this.time,
      timeout: !!timeout,
    };
    this._emit('done', this.result);
  }

  // ---------------------------------------------------------------- standings
  // Returns [{ball, rank, progress, finished}] for every ball.
  standings() {
    const course = this.course;
    const fin = this.finishOrder;
    const out = [];
    for (let i = 0; i < fin.length; i++) {
      out.push({ ball: fin[i], rank: i + 1, progress: 1, finished: true });
    }
    const act = this.balls
      .filter((b) => !b.finished)
      .map((b) => ({ ball: b, progress: clamp(course.progress(b.body.position), 0, 0.999) }));
    act.sort((a, c) => c.progress - a.progress || a.ball.idx - c.ball.idx);
    for (let i = 0; i < act.length; i++) {
      out.push({ ball: act[i].ball, rank: out.length + 1, progress: act[i].progress, finished: false });
    }
    return out;
  }

  activeCount() {
    return this.balls.reduce((s, b) => s + (b.active ? 1 : 0), 0);
  }
}
