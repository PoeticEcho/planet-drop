// Lightweight GPU particle pool for confetti / starbursts and impact sparks.
import * as THREE from 'three';
import { makeConfettiTexture } from './textures.js';

const MAX = 520;
const _tmpColor = new THREE.Color();

export class Particles {
  constructor(scene) {
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 3);
    this.vel = new Float32Array(MAX * 3);
    this.life = new Float32Array(MAX);
    this.maxLife = new Float32Array(MAX);
    this.grav = new Float32Array(MAX);
    this.drag = new Float32Array(MAX);
    this.cursor = 0;
    this.alive = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.geo = geo;
    const mat = new THREE.PointsMaterial({
      size: 0.26, map: makeConfettiTexture(), vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, opacity: 0.95, toneMapped: false,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    for (let i = 0; i < MAX; i++) this.pos[i * 3 + 1] = -999;
  }

  spawn(x, y, z, vx, vy, vz, color, life, gravity = 9, drag = 0.6) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    const c = _tmpColor.set(color);
    this.col[i * 3] = c.r; this.col[i * 3 + 1] = c.g; this.col[i * 3 + 2] = c.b;
    this.life[i] = life; this.maxLife[i] = life; this.grav[i] = gravity; this.drag[i] = drag;
  }

  /** Big celebratory burst (confetti + starburst) */
  burst(origin, { count = 160, colors = ['#5ee7ff', '#ffd166', '#ff5fd2', '#a78bfa', '#8affc1', '#ffffff'], speed = 9, up = 1, life = 1.7, depth = 0.6 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const el = (Math.random() - 0.25) * 1.6;
      const sp = speed * (0.35 + Math.random() * 0.85);
      const vx = Math.cos(a) * Math.cos(el) * sp;
      const vz = Math.sin(a) * Math.cos(el) * sp * depth;
      const vy = Math.abs(Math.sin(el)) * sp * up + Math.random() * 2.5;
      const col = colors[Math.floor(Math.random() * colors.length)];
      this.spawn(origin[0] + (Math.random() - 0.5) * 0.5, origin[1] + Math.random() * 0.4, origin[2] + (Math.random() - 0.5) * 0.5, vx, vy, vz, col, life * (0.6 + Math.random() * 0.7), 7.5, 0.9);
    }
  }

  spark(origin, color, count = 5, speed = 3.4) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, el = Math.random() * Math.PI - Math.PI / 2;
      const sp = speed * (0.4 + Math.random() * 0.8);
      this.spawn(origin[0], origin[1], origin[2], Math.cos(a) * Math.cos(el) * sp, Math.sin(el) * sp + 0.8, Math.sin(a) * Math.cos(el) * sp, color, 0.38 + Math.random() * 0.3, 3.5, 1.6);
    }
  }

  update(dt) {
    const { pos, vel, life, grav, drag } = this;
    let alive = 0;
    for (let i = 0; i < MAX; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) { pos[i * 3 + 1] = -999; continue; }
      alive++;
      const d = Math.max(0, 1 - drag[i] * dt);
      vel[i * 3] *= d; vel[i * 3 + 2] *= d; vel[i * 3 + 1] = (vel[i * 3 + 1] - grav[i] * dt) * d;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
    }
    this.alive = alive;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
    this.points.visible = alive > 0;
  }

  clear() {
    for (let i = 0; i < MAX; i++) { this.life[i] = 0; this.pos[i * 3 + 1] = -999; }
    this.geo.attributes.position.needsUpdate = true;
    this.points.visible = false;
  }
}
