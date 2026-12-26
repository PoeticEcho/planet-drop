// Stage: renderer, deep-space environment (starfield + nebulae), lights, and the camera rig.
import * as THREE from 'three';
import { makeStarTexture, makeNebulaTexture } from './textures.js';

export function createStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  // software GL (headless SwiftShader) → slightly cheaper settings
  let soft = false;
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    soft = /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch (e) { soft = false; }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050818, 0.0085);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);
  camera.position.set(0, 0, 24);

  scene.add(new THREE.AmbientLight(0x5570b0, 0.55));
  const hemi = new THREE.HemisphereLight(0x9fd8ff, 0x1b1140, 0.85);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(6, 10, 14);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x7a6bff, 0.7);
  fill.position.set(-7, -4, -6);
  scene.add(fill);

  // ---------- starfield (3 parallax layers, soft twinkle)
  const starTex = makeStarTexture();
  const starLayers = [];
  const palette = ['#ffffff', '#d6ecff', '#ffe2b0', '#ffc2ee', '#a9d4ff', '#b8ffe6'];
  let seed = 1234567;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const specs = [{ n: 950, size: 0.55, r0: 85, op: 0.95 }, { n: 420, size: 1.05, r0: 95, op: 0.85 }, { n: 120, size: 2.1, r0: 105, op: 0.9 }];
  specs.forEach((sp, li) => {
    const pos = new Float32Array(sp.n * 3), col = new Float32Array(sp.n * 3);
    const c = new THREE.Color();
    for (let i = 0; i < sp.n; i++) {
      const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const r = sp.r0 + rnd() * 30;
      pos[i * 3] = Math.cos(th) * s * r; pos[i * 3 + 1] = u * r * 0.85; pos[i * 3 + 2] = Math.sin(th) * s * r - 30;
      c.set(palette[Math.floor(rnd() * palette.length)]);
      const b = 0.55 + rnd() * 0.45;
      col[i * 3] = c.r * b; col[i * 3 + 1] = c.g * b; col[i * 3 + 2] = c.b * b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: sp.size, map: starTex, vertexColors: true, transparent: true, opacity: sp.op, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false, fog: false });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    scene.add(pts);
    starLayers.push({ pts, mat, base: sp.op, speed: 0.006 + li * 0.005, phase: li * 1.7 });
  });

  // ---------- nebula glows
  const nebula = new THREE.Group();
  const nebDefs = [
    { c1: 'rgba(120,80,255,0.55)', c2: 'rgba(40,140,255,0.45)', pos: [-48, 26, -70], scale: 120, op: 0.55 },
    { c1: 'rgba(255,80,190,0.5)', c2: 'rgba(90,60,255,0.4)', pos: [55, -18, -75], scale: 110, op: 0.45 },
    { c1: 'rgba(60,220,255,0.45)', c2: 'rgba(40,90,255,0.4)', pos: [10, 40, -90], scale: 130, op: 0.4 },
    { c1: 'rgba(255,170,80,0.4)', c2: 'rgba(255,90,180,0.35)', pos: [-30, -35, -80], scale: 95, op: 0.35 },
  ];
  for (const nd of nebDefs) {
    const mat = new THREE.SpriteMaterial({ map: makeNebulaTexture(nd.c1, nd.c2), transparent: true, opacity: nd.op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
    const sp = new THREE.Sprite(mat);
    sp.position.set(...nd.pos);
    sp.scale.setScalar(nd.scale);
    nebula.add(sp);
  }
  scene.add(nebula);

  const rig = new CameraRig(camera, canvas);
  return { renderer, scene, camera, rig, starLayers, nebula, soft, key };
}

export class CameraRig {
  constructor(camera, dom) {
    this.camera = camera;
    this.dom = dom;
    this.mode = 'top';
    this.course = null;
    this.fitDist = 22;
    this.baseFov = 42;        // viewport fov (42 landscape / 52 portrait); follow mode widens it with speed
    this.followSpeed01 = 0;
    this.zoom = 1;
    this.userAz = 0; this.userEl = 0;
    this.baseAz = 0.4; this.baseEl = 0.22;
    this.insets = { top: 0, bottom: 0 };
    this.width = 1; this.height = 1;
    this.drag = null;
    this.lastDragAt = -10;
    this.time = 0;
    this.curPos = new THREE.Vector3(0, 0, 24);
    this.curTarget = new THREE.Vector3(0, 0, 0);
    this.followCur = new THREE.Vector3(); this.followTargetCur = new THREE.Vector3(); this.followInit = false;
    this.leader = null;
    this._bind();
  }

  _bind() {
    const el = this.dom;
    el.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'orbit') return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (!this.drag || e.pointerId !== this.drag.id) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      this.drag.x = e.clientX; this.drag.y = e.clientY;
      this.userAz -= dx * 0.006;
      this.userEl = Math.max(-0.35 - this.baseEl, Math.min(1.25 - this.baseEl, this.userEl + dy * 0.004));
      this.lastDragAt = this.time;
    });
    const up = (e) => { if (this.drag && e.pointerId === this.drag.id) { this.drag = null; this.lastDragAt = this.time; } };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => {
      if (this.mode === 'follow') return;
      e.preventDefault();
      this.zoom = Math.max(0.62, Math.min(1.45, this.zoom * (1 + Math.sign(e.deltaY) * 0.07)));
    }, { passive: false });
  }

  setViewport(w, h, insets) {
    this.width = w; this.height = h;
    if (insets) this.insets = insets;
    this.camera.aspect = w / h;
    this.baseFov = w / h < 0.7 ? 52 : 42;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    this.updateFit();
  }

  setCourse(course) {
    this.course = course;
    const o = course.camera?.orbit || {};
    this.baseAz = o.azimuth ?? 0.4;
    this.baseEl = o.elevation ?? 0.2;
    this.userAz = 0; this.userEl = 0;
    this.zoom = 1;
    this.followInit = false;
    this.updateFit();
  }

  setMode(mode) {
    this.mode = mode;
    this.followInit = false;
    this.drag = null;
  }

  // active view description: a course may carry a portrait-specific framing (it then fits the camera
  // to the rotated orientation instead of fitting a wide box into a narrow phone screen)
  activeView() {
    const v = this.course.view;
    return (this.camera.aspect < 0.78 && v.portrait) ? { ...v, ...v.portrait } : v;
  }

  updateFit() {
    if (!this.course) return;
    const v = this.activeView();
    const vfov = (this.camera.fov * Math.PI) / 180;
    const aspect = this.camera.aspect;
    const usable = Math.max(0.35, (this.height - this.insets.top - this.insets.bottom) / this.height);
    const dH = (v.fitH / 2) / (Math.tan(vfov / 2) * usable);
    const dW = (v.fitW / 2) / (Math.tan(vfov / 2) * aspect);
    this.fitDist = Math.max(dH, dW) * 1.05;
  }

  setLeader(pos) { this.leader = pos; }

  update(dt) {
    this.time += dt;
    if (!this.course) return;
    const cam = this.camera;
    const curView = this.activeView();
    const center = new THREE.Vector3(...curView.center);
    const vfov = (cam.fov * Math.PI) / 180;
    const fullH = 2 * Math.tan(vfov / 2) * this.fitDist;
    const shiftY = (((this.insets.bottom - this.insets.top) / 2) / this.height) * fullH;

    if (this.mode === 'follow' && this.leader && this.follow) {
      const f = this.follow;
      if (!this.followInit) {
        this.followCur.copy(f.pos); this.followTargetCur.copy(f.target);
        this.followInit = true;
      } else {
        // v5: smooth damped follow — normal tracking eases in (~0.18 s), while a big jump (wormhole)
        // glides across quickly instead of a hard cut
        const jump = this.followCur.distanceTo(f.pos);
        const rate = jump > 8 ? 7.5 : 5.0;
        const k = 1 - Math.exp(-rate * dt);
        this.followCur.lerp(f.pos, k);
        this.followTargetCur.lerp(f.target, k);
      }
      cam.position.copy(this.followCur);
      cam.lookAt(this.followTargetCur);
      // speed FOV: a small widening as the chased marble picks up speed (v5.1 downhill feel)
      const sp = this.follow.speed01 || 0;
      this.followSpeed01 += (sp - this.followSpeed01) * (1 - Math.exp(-3.5 * dt));
      const tf = this.baseFov * (1 + 0.16 * this.followSpeed01);
      if (Math.abs(cam.fov - tf) > 0.03) { cam.fov += (tf - cam.fov) * (1 - Math.exp(-4 * dt)); cam.updateProjectionMatrix(); }
      this.curPos.copy(this.followCur); this.curTarget.copy(this.followTargetCur);
      return;
    }
    if (Math.abs(cam.fov - this.baseFov) > 0.03) { cam.fov += (this.baseFov - cam.fov) * (1 - Math.exp(-4 * dt)); cam.updateProjectionMatrix(); }
    this.followSpeed01 = 0;

    const target = new THREE.Vector3();
    const pos = new THREE.Vector3();
    if (this.mode === 'orbit') {
      if (!this.drag && this.time - this.lastDragAt > 2.5) this.userAz += dt * 0.06;
      const az = this.baseAz + this.userAz;
      const el = Math.max(-0.35, Math.min(1.35, this.baseEl + this.userEl));
      target.copy(center); target.y += shiftY * 0.6;
      const d = this.fitDist * this.zoom * 0.98;
      pos.set(target.x + Math.sin(az) * Math.cos(el) * d, target.y + Math.sin(el) * d, target.z + Math.cos(az) * Math.cos(el) * d);
    } else {
      // 'top' — full-course framing view; with view.azimuth it is a 3/4 oblique (v5.1 track)
      target.copy(center); target.y += shiftY;
      const d = this.fitDist * this.zoom;
      const tilt = curView.tilt ?? 0.3;
      const az = curView.azimuth ?? 0;
      const ce = Math.cos(tilt);
      pos.set(target.x + Math.sin(az) * ce * d, target.y + Math.sin(tilt) * d, target.z + Math.cos(az) * ce * d);
    }
    const k = this.followInit === false && this._snapNeeded ? 1 : 1 - Math.exp(-9 * dt);
    this.curPos.lerp(pos, k); this.curTarget.lerp(target, k);
    if (this._snapNeeded) { this.curPos.copy(pos); this.curTarget.copy(target); this._snapNeeded = false; }
    cam.position.copy(this.curPos);
    cam.lookAt(this.curTarget);
  }

  snap() { this._snapNeeded = true; this.followInit = false; }
  snapFollow() { this.followInit = false; }
}
