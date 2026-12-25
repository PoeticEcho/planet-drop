// Marble catalog (#1–9 Solar System planets, #10+ generated space marbles) and Three.js builders.
import * as THREE from 'three';
import {
  PLANET_DEFS, paintPlanet, paintMarble, paletteFor, marbleStyleFor, marbleHasRing,
  makeRingTexture, makeBadgeTexture, makeGlowTexture,
} from './textures.js';
import { marbleName } from '../core/participants.js';

export const MARBLE_R = 0.3;

const specCache = new Map();

export function marbleSpec(num) {
  if (specCache.has(num)) return specCache.get(num);
  let spec;
  if (num <= 9 && PLANET_DEFS[num - 1]) {
    const d = PLANET_DEFS[num - 1];
    spec = {
      num, name: d.kr, en: d.en, canvas: paintPlanet(d), style: d.type, glow: d.accent, isPlanet: true,
      palette: { c0: d.accent, c1: d.accent, c2: '#ffffff', dark: '#0a1030', deep: '#101840', accent: d.accent, h0: d.hue, h1: d.hue, h2: d.hue },
      swatch: d.accent,
    };
  } else {
    const { canvas, palette, style } = paintMarble(num);
    spec = { num, name: marbleName(num), en: 'Space Marble ' + num, canvas, palette, style, glow: palette.c1, isPlanet: false, swatch: palette.c1 };
  }
  spec.ring = ringFor(num, spec);
  specCache.set(num, spec);
  return spec;
}

function ringFor(num, spec) {
  if (num === 6) return { inner: 1.4, outer: 2.38, tilt: 26.7, opacity: 0.95, gap: true, color: '#f6dc9a' };
  if (num === 7) return { inner: 1.62, outer: 1.88, tilt: 80, opacity: 0.85, gap: false, color: '#9feef5' };
  if (num >= 10 && marbleHasRing(num)) {
    return { inner: 1.5, outer: 2.05, tilt: 12 + ((num * 37) % 52), opacity: 0.88, gap: false, color: spec.palette.accent };
  }
  return null;
}

// Shared geometry + glow resources (created lazily after the renderer exists).
let shared = null;
export function initMarbleAssets() {
  if (shared) return shared;
  shared = {
    geoHi: new THREE.SphereGeometry(MARBLE_R, 28, 20),
    geoLo: new THREE.SphereGeometry(MARBLE_R, 18, 12),
    glowTex: makeGlowTexture('rgba(255,255,255,0.95)', 'rgba(140,190,255,0.35)'),
    ringTexCache: new Map(),
    ringGeoCache: new Map(),
  };
  return shared;
}

function ringGeometry(inner, outer) {
  const key = inner.toFixed(3) + ':' + outer.toFixed(3);
  const sh = initMarbleAssets();
  if (sh.ringGeoCache.has(key)) return sh.ringGeoCache.get(key);
  const geo = new THREE.RingGeometry(inner, outer, 56, 1);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i), pos.getY(i));
    uv.setXY(i, (r - inner) / (outer - inner), 0.5);
  }
  sh.ringGeoCache.set(key, geo);
  return geo;
}

function ringMesh(ring, radiusScale) {
  const sh = initMarbleAssets();
  const key = ring.color + ':' + ring.gap + ':' + ring.opacity;
  let map = sh.ringTexCache.get(key);
  if (!map) { map = makeRingTexture(ring.color, { gap: ring.gap, opacity: ring.opacity }); sh.ringTexCache.set(key, map); }
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  const mesh = new THREE.Mesh(ringGeometry(ring.inner, ring.outer), mat);
  mesh.rotation.x = Math.PI / 2; // lay the ring into the equatorial (XZ) plane
  const holder = new THREE.Group();
  holder.add(mesh);
  holder.rotation.z = (ring.tilt * Math.PI) / 180;
  holder.scale.setScalar(radiusScale);
  return holder;
}

/** Full marble object: rotating body group + always-facing number badge sprite. */
export function createMarbleObject(spec, { low = false } = {}) {
  const sh = initMarbleAssets();
  const tex = new THREE.CanvasTexture(spec.canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.46,
    metalness: 0.05,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.52,
  });
  const body = new THREE.Group();
  const mesh = new THREE.Mesh(low ? sh.geoLo : sh.geoHi, mat);
  body.add(mesh);
  if (spec.ring) body.add(ringMesh(spec.ring, MARBLE_R));
  const glowMat = new THREE.SpriteMaterial({
    map: sh.glowTex, color: spec.glow, transparent: true, opacity: 0.32,
    blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true,
  });
  const halo = new THREE.Sprite(glowMat);
  halo.scale.setScalar(MARBLE_R * 3.6);
  body.add(halo);

  const badgeTex = makeBadgeTexture(spec.num, spec.glow);
  const badgeMat = new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false, depthWrite: false });
  const badge = new THREE.Sprite(badgeMat);
  badge.scale.set(0.42, 0.42, 1);
  badge.renderOrder = 20;
  return { body, badge, mat, halo, badgeMat, tex };
}

// ---------------------------------------------------------------- winner portrait (offscreen render)
let portrait = null;
export function renderPortrait(spec) {
  if (!portrait) {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(220, 220, false);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 20);
    camera.position.set(0, 0.15, 4.4);
    camera.lookAt(0, 0, 0);
    const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(2.5, 2.2, 4);
    const rim = new THREE.DirectionalLight(0x66ccff, 1.4); rim.position.set(-3, -1, -2);
    scene.add(new THREE.AmbientLight(0x8899cc, 0.9), key, rim);
    portrait = { renderer, scene, camera, holder: new THREE.Group() };
    portrait.scene.add(portrait.holder);
  }
  const { renderer, scene, holder } = portrait;
  holder.clear();
  const tex = new THREE.CanvasTexture(spec.canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.05, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.3 });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat);
  mesh.rotation.y = -0.55;
  mesh.rotation.x = 0.12;
  holder.add(mesh);
  if (spec.ring) holder.add(ringMesh(spec.ring, 1));
  renderer.render(scene, portrait.camera);
  return renderer.domElement.toDataURL('image/png');
}
