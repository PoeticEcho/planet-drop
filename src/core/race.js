// Race core — pure physics (cannon-es), no rendering. Runs in the browser and in Node tests.
import * as CANNON from 'cannon-es';
import { makeRng, hash32, qAxisAngle, qMul, clamp } from './qmath.js';

export const BALL_R = 0.3;
export const FIXED_STEP = 1 / 120;

const C = CANNON;

function quatToCannon(q, out) {
  out.set(q[0], q[1], q[2], q[3]);
  return out;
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
    this.maxSpeed = 16;
    this.stuckTimer = 0;
    this.runSeed = 1;
    this.stats = { impacts: 0, boosts: 0, stuck: 0, rescues: 0, maxSpeed: 0, oob: 0 };
    this.bodyTags = new Map();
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
    this.stats = { impacts: 0, boosts: 0, stuck: 0, rescues: 0, maxSpeed: 0, oob: 0 };
    this.result = null;
    this.finishOrder = [];
    this.time = 0;
    this.accum = 0;
    this.state = 'idle';
    this.kinematics = [];
    this.bodyTags = new Map();
    this.ballByBodyId = new Map();

    const world = new C.World({
      gravity: new C.Vec3(0, -(course.gravity ?? 14), 0),
      allowSleep: true,
    });
    this.world = world;
    world.broadphase = new C.SAPBroadphase(world);
    world.solver.iterations = course.solverIterations ?? 8;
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
    cm(mats.ball, mats.surface, 0.06, 0.25);
    cm(mats.ball, mats.rail, 0.04, 0.30);
    cm(mats.ball, mats.bumper, 0.04, 0.70);
    cm(mats.ball, mats.spinner, 0.08, 0.30);
    cm(mats.ball, mats.soft, 0.02, 0.05);
    cm(mats.ball, mats.ball, 0.03, 0.36);

    // ---- static & kinematic solids from the course description
    for (const s of course.solids) {
      if (s.collide === false) continue;
      const body = new C.Body({
        mass: 0,
        type: s.motion ? C.Body.KINEMATIC : C.Body.STATIC,
        material: mats[s.phys?.mat ?? 'surface'],
      });
      const shape = this._makeShape(s);
      const off = s.shapePos ? new C.Vec3(...s.shapePos) : new C.Vec3(0, 0, 0);
      const sq = s.shapeQuat ? quatToCannon(s.shapeQuat, new C.Quaternion()) : new C.Quaternion();
      body.addShape(shape, off, sq);
      body.position.set(s.pos[0], s.pos[1], s.pos[2]);
      if (s.quat) quatToCannon(s.quat, body.quaternion);
      body.userData = {
        kind: s.style?.kind ?? 'solid',
        tag: s.phys?.tag ?? s.style?.kind ?? 'solid',
        kick: s.phys?.kick ?? 0,
        solid: s,
      };
      if (s.style?.kind) this.bodyTags.set(body.id, s.style.kind);
      if (s.motion) {
        const m = s.motion;
        if (m.type === 'spin') {
          const ax = m.axis || [0, 1, 0];
          const len = Math.hypot(ax[0], ax[1], ax[2]) || 1;
          body.angularVelocity.set((ax[0] / len) * m.speed, (ax[1] / len) * m.speed, (ax[2] / len) * m.speed);
          body.linearDamping = 0;
          body.angularDamping = 0;
          this.kinematics.push({ body, axis: [ax[0] / len, ax[1] / len, ax[2] / len], speed: m.speed });
        }
      }
      if (!s.motion) body.updateMassProperties();
      world.addBody(body);
    }

    // ---- balls
    const n = this.participants.length;
    const idleRng = makeRng((hash32(course.id) ^ (n * 2654435761)) >>> 0);
    const sphere = new C.Sphere(BALL_R);
    this.balls = [];
    for (let i = 0; i < n; i++) {
      const p = this.participants[i];
      const body = new C.Body({
        mass: 1,
        shape: sphere,
        material: mats.ball,
        linearDamping: 0.01,
        angularDamping: 0.25,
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
      };
      body.addEventListener('collide', (ev) => this._onBallCollide(ball, ev));
      this.balls.push(ball);
      this.ballByBodyId.set(body.id, ball);
      world.addBody(body);
    }

    // place idle (asleep) at spawn positions
    const poseRng = makeRng((hash32(course.id) ^ (n * 2654435761)) >>> 0);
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
    this.stats = { impacts: 0, boosts: 0, stuck: 0, rescues: 0, maxSpeed: 0, oob: 0 };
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
      b.kickCooldown = 0;
      b.lastProgress = 0;
      b.lastImpactTime = -1;
      b.bumperHits = 0;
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
  // In idle we only advance the kinematic spinners so the scene stays alive.
  advanceIdle(dt) {
    if (!this.kinematics.length) return;
    const d = Math.min(dt, 0.05);
    for (const k of this.kinematics) {
      const dq = qAxisAngle(k.axis[0], k.axis[1], k.axis[2], k.speed * d);
      const q = k.body.quaternion;
      const cur = [q.x, q.y, q.z, q.w];
      const out = qMul(dq, cur);
      q.set(out[0], out[1], out[2], out[3]);
    }
  }

  advance(dt, speed = 1) {
    if (this.state === 'racing') {
      this.accum += Math.min(dt, 0.1) * speed;
      let steps = 0;
      const maxSteps = 12 + Math.ceil(speed * 10);
      while (this.accum >= FIXED_STEP && steps < maxSteps && this.state === 'racing') {
        this._step(FIXED_STEP);
        this.accum -= FIXED_STEP;
        steps++;
      }
      if (this.accum > FIXED_STEP * maxSteps) this.accum = 0;
      return steps;
    }
    if (this.state === 'idle') this.advanceIdle(dt);
    return 0;
  }

  _step(h) {
    const course = this.course;
    this.time += h;
    const balls = this.balls;

    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.active) continue;
      const body = b.body;
      if (b.kickCooldown > 0) b.kickCooldown -= h;
      course.forces(b, h, this);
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
        if (moved < 0.08 && sp < 0.5) {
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
        const sg = Math.abs(along) > 0.02 ? Math.sign(along) : (Math.random() < 0.5 ? -1 : 1);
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
      this._emit('impact', ball, tag, impact, kick > 0);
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
