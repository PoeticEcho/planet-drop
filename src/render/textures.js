// Procedural canvas textures — every pixel is generated at runtime (no external images).
import * as THREE from 'three';
import { makeRng, hash32 } from '../core/qmath.js';

function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function toTexture(canvas, { repeat = false, nearest = false } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  } else {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
  }
  if (nearest) { t.magFilter = THREE.NearestFilter; }
  t.needsUpdate = true;
  return t;
}

const hsl = (h, s, l, a = 1) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;

function softBlob(ctx, x, y, r, color, alpha = 1, squashY = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squashY);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, color);
  g.addColorStop(0.55, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function speckle(ctx, w, h, rng, count, light = true, alpha = 0.12) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w, y = rng() * h, r = 0.4 + rng() * 1.3;
    ctx.fillStyle = light ? `rgba(255,255,255,${alpha * (0.4 + rng())})` : `rgba(0,0,10,${alpha * (0.4 + rng())})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

function vShade(ctx, w, h, top = 'rgba(0,0,0,0.35)', mid = 'rgba(0,0,0,0)', bottom = 'rgba(0,0,0,0.42)') {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(0.42, mid);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function craters(ctx, w, h, rng, n, baseDark = 'rgba(30,28,26,0.45)', rimLight = 'rgba(255,255,255,0.16)') {
  for (let i = 0; i < n; i++) {
    const x = rng() * w, y = 18 + rng() * (h - 36), r = 3 + rng() * rng() * 20;
    const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
    g.addColorStop(0, baseDark);
    g.addColorStop(0.72, baseDark.replace(/[\d.]+\)$/, '0.22)'));
    g.addColorStop(0.86, rimLight);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * (0.75 + rng() * 0.35), rng() * 3, 0, Math.PI * 2); ctx.fill();
  }
}

function wavyBand(ctx, w, y, amp, thick, color, rng, waveCount = 3) {
  const ph = rng() * 6.28;
  const f = waveCount * 2 * Math.PI / w;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 8) {
    const yy = y + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph * 1.7) * amp * 0.35;
    if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  for (let x = w; x >= 0; x -= 8) {
    const yy = y + thick + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph * 1.7) * amp * 0.35;
    ctx.lineTo(x, yy);
  }
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------- Solar System planets (#1–9)
export const PLANET_DEFS = [
  { num: 1, kr: '수성', en: 'Mercury', hue: 30, accent: '#b9b4ac', type: 'mercury' },
  { num: 2, kr: '금성', en: 'Venus', hue: 44, accent: '#f0c56a', type: 'venus' },
  { num: 3, kr: '지구', en: 'Earth', hue: 205, accent: '#4ea8ff', type: 'earth' },
  { num: 4, kr: '화성', en: 'Mars', hue: 16, accent: '#ff6a3d', type: 'mars' },
  { num: 5, kr: '목성', en: 'Jupiter', hue: 28, accent: '#ffb066', type: 'jupiter' },
  { num: 6, kr: '토성', en: 'Saturn', hue: 45, accent: '#ffd98a', type: 'saturn' },
  { num: 7, kr: '천왕성', en: 'Uranus', hue: 184, accent: '#7fe3ee', type: 'uranus' },
  { num: 8, kr: '해왕성', en: 'Neptune', hue: 224, accent: '#5a7cff', type: 'neptune' },
  { num: 9, kr: '명왕성', en: 'Pluto', hue: 34, accent: '#e2c7a2', type: 'pluto' },
];

function paintMercury(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#6f6b66'); g.addColorStop(0.5, '#9b968f'); g.addColorStop(1, '#605c58');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    softBlob(ctx, rng() * w, rng() * h, 20 + rng() * 50, rng() > 0.5 ? 'rgba(60,57,54,0.35)' : 'rgba(190,185,176,0.28)', 1, 0.7);
  }
  craters(ctx, w, h, rng, 90, 'rgba(46,43,40,0.5)', 'rgba(230,225,215,0.2)');
  speckle(ctx, w, h, rng, 260, true, 0.1);
  vShade(ctx, w, h);
}

function paintVenus(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#c99a4c'); g.addColorStop(0.5, '#f4dfae'); g.addColorStop(1, '#b8883f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const cols = ['rgba(255,244,214,0.85)', 'rgba(224,176,92,0.75)', 'rgba(250,226,170,0.7)', 'rgba(196,140,58,0.55)'];
  for (let i = 0; i < 18; i++) {
    wavyBand(ctx, w, (i / 18) * h + (rng() - 0.5) * 10, 9 + rng() * 12, 6 + rng() * 16, cols[i % cols.length], rng, 2 + (i % 3));
  }
  for (let i = 0; i < 8; i++) {
    softBlob(ctx, rng() * w, rng() * h, 30 + rng() * 60, 'rgba(255,248,225,0.42)', 1, 0.55);
  }
  vShade(ctx, w, h, 'rgba(90,60,10,0.35)', 'rgba(0,0,0,0)', 'rgba(80,50,10,0.4)');
}

function paintEarth(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#1a4fb8'); g.addColorStop(0.5, '#1f6fde'); g.addColorStop(1, '#173f9c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 20; i++) softBlob(ctx, rng() * w, rng() * h, 30 + rng() * 50, 'rgba(70,150,255,0.30)', 1, 0.7);
  // continents
  const land = ['#3e8f43', '#5aa64b', '#2f7440', '#8f9150', '#a58b5a'];
  const clusters = 11;
  for (let c = 0; c < clusters; c++) {
    const cx = rng() * w, cy = 30 + rng() * (h - 60);
    const n = 5 + Math.floor(rng() * 7);
    for (let k = 0; k < n; k++) {
      const a = rng() * 6.28, d = rng() * 44;
      softBlob(ctx, cx + Math.cos(a) * d * 1.4, cy + Math.sin(a) * d * 0.65, 10 + rng() * 22, land[Math.floor(rng() * land.length)], 0.92, 0.8);
    }
  }
  // ice caps
  for (const s of [0, 1]) {
    const y = s ? h : 0;
    softBlob(ctx, w * 0.3, y, 60, 'rgba(240,250,255,0.95)', 1, 0.42);
    softBlob(ctx, w * 0.8, y, 52, 'rgba(240,250,255,0.9)', 1, 0.42);
  }
  // clouds
  for (let i = 0; i < 34; i++) {
    const x = rng() * w, y = 16 + rng() * (h - 32);
    for (let k = 0; k < 4; k++) softBlob(ctx, x + (rng() - 0.5) * 46, y + (rng() - 0.5) * 10, 9 + rng() * 16, 'rgba(255,255,255,0.5)', 0.8, 0.5);
  }
  vShade(ctx, w, h, 'rgba(0,0,30,0.3)', 'rgba(0,0,0,0)', 'rgba(0,0,40,0.4)');
}

function paintMars(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#a83a1c'); g.addColorStop(0.5, '#d06134'); g.addColorStop(1, '#93301a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) softBlob(ctx, rng() * w, rng() * h, 20 + rng() * 56, rng() > 0.45 ? 'rgba(96,34,18,0.5)' : 'rgba(232,130,84,0.35)', 1, 0.7);
  // Valles Marineris canyon
  ctx.strokeStyle = 'rgba(70,22,12,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  let y0 = h * 0.56;
  ctx.moveTo(w * 0.12, y0);
  for (let x = w * 0.12; x < w * 0.62; x += 12) { y0 += (rng() - 0.5) * 7; ctx.lineTo(x, y0); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(250,170,120,0.25)'; ctx.lineWidth = 2;
  ctx.stroke();
  // polar caps
  softBlob(ctx, w * 0.5, 0, 70, 'rgba(255,248,240,0.95)', 1, 0.36);
  softBlob(ctx, w * 0.5, h, 46, 'rgba(255,248,240,0.85)', 1, 0.34);
  craters(ctx, w, h, rng, 26, 'rgba(70,22,10,0.4)', 'rgba(255,190,150,0.18)');
  speckle(ctx, w, h, rng, 200, true, 0.08);
  vShade(ctx, w, h, 'rgba(40,10,0,0.3)', 'rgba(0,0,0,0)', 'rgba(40,10,0,0.4)');
}

function paintJupiter(ctx, w, h, rng) {
  const bands = ['#d8b48a', '#b7794a', '#f0dcc0', '#c98d55', '#e8c9a0', '#9c6238', '#e2bf94', '#f4e7d2', '#c08652', '#a86b40'];
  ctx.fillStyle = '#d9b58c'; ctx.fillRect(0, 0, w, h);
  let y = 0, i = 0;
  while (y < h) {
    const th = 8 + rng() * 20;
    wavyBand(ctx, w, y, 5 + rng() * 5, th, bands[i % bands.length], rng, 2 + (i % 3));
    // fine turbulence strokes
    ctx.globalAlpha = 0.25;
    for (let k = 0; k < 12; k++) {
      ctx.strokeStyle = rng() > 0.5 ? '#fff3e0' : '#7a4a28';
      ctx.lineWidth = 1 + rng() * 2;
      const sx = rng() * w, sy = y + rng() * th;
      ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(sx + 14, sy + (rng() - 0.5) * 8, sx + 26, sy + (rng() - 0.5) * 8, sx + 40, sy + (rng() - 0.5) * 5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    y += th; i++;
  }
  // Great Red Spot
  const gx = w * 0.62, gy = h * 0.64, gw = 46, gh = 25;
  const rg = ctx.createRadialGradient(gx, gy, 2, gx, gy, gw);
  rg.addColorStop(0, '#e0674a'); rg.addColorStop(0.45, '#c4472c'); rg.addColorStop(0.8, '#9d3320'); rg.addColorStop(1, 'rgba(160,80,50,0)');
  ctx.save(); ctx.translate(gx, gy); ctx.scale(1, gh / gw); ctx.translate(-gx, -gy);
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, gy, gw, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,200,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(gx, gy, gw * 0.78, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  vShade(ctx, w, h, 'rgba(60,30,0,0.35)', 'rgba(0,0,0,0)', 'rgba(50,25,0,0.4)');
}

function paintSaturn(ctx, w, h, rng) {
  const bands = ['#e9cf96', '#d8b46e', '#f4e3ba', '#cfa65f', '#efe0bd', '#dcbf84'];
  ctx.fillStyle = '#e2c489'; ctx.fillRect(0, 0, w, h);
  let y = 0, i = 0;
  while (y < h) {
    const th = 10 + rng() * 18;
    wavyBand(ctx, w, y, 3 + rng() * 3, th, bands[i % bands.length], rng, 2 + (i % 2));
    y += th; i++;
  }
  vShade(ctx, w, h, 'rgba(80,50,0,0.32)', 'rgba(0,0,0,0)', 'rgba(70,40,0,0.42)');
}

function paintUranus(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#5cc3d6'); g.addColorStop(0.5, '#93e2ea'); g.addColorStop(1, '#49a9c0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) wavyBand(ctx, w, (i / 9) * h + rng() * 10, 3, 5 + rng() * 6, i % 2 ? 'rgba(255,255,255,0.16)' : 'rgba(40,140,170,0.18)', rng, 2);
  for (let i = 0; i < 10; i++) softBlob(ctx, rng() * w, rng() * h, 26 + rng() * 40, 'rgba(220,255,255,0.16)', 1, 0.6);
  vShade(ctx, w, h, 'rgba(0,50,70,0.32)', 'rgba(0,0,0,0)', 'rgba(0,40,60,0.4)');
}

function paintNeptune(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#162f8f'); g.addColorStop(0.5, '#2a55d6'); g.addColorStop(1, '#122a80');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) softBlob(ctx, rng() * w, rng() * h, 24 + rng() * 44, 'rgba(90,130,255,0.22)', 1, 0.65);
  // faint white streaks
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const y = 26 + rng() * (h - 52), x = rng() * w, len = 30 + rng() * 70;
    ctx.strokeStyle = `rgba(210,230,255,${0.2 + rng() * 0.3})`;
    ctx.lineWidth = 2 + rng() * 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len * 0.5, y - 5, x + len, y + 2); ctx.stroke();
  }
  // dark storm spot
  const gx = w * 0.34, gy = h * 0.58;
  const rg = ctx.createRadialGradient(gx, gy, 2, gx, gy, 30);
  rg.addColorStop(0, 'rgba(8,16,70,0.9)'); rg.addColorStop(0.7, 'rgba(10,20,90,0.5)'); rg.addColorStop(1, 'rgba(10,20,90,0)');
  ctx.save(); ctx.translate(gx, gy); ctx.scale(1, 0.6); ctx.translate(-gx, -gy);
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, gy, 30, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  vShade(ctx, w, h, 'rgba(0,0,40,0.32)', 'rgba(0,0,0,0)', 'rgba(0,0,40,0.42)');
}

function paintPluto(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#b49a78'); g.addColorStop(0.5, '#e0cba6'); g.addColorStop(1, '#a58a68');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 20; i++) softBlob(ctx, rng() * w, rng() * h, 18 + rng() * 40, rng() > 0.5 ? 'rgba(120,92,64,0.42)' : 'rgba(245,232,210,0.4)', 1, 0.7);
  // Tombaugh Regio heart (light)
  const hx = w * 0.56, hy = h * 0.6, s = 34;
  ctx.fillStyle = 'rgba(248,238,220,0.92)';
  ctx.beginPath();
  ctx.moveTo(hx, hy + s * 1.15);
  ctx.bezierCurveTo(hx - s * 1.5, hy + s * 0.1, hx - s * 0.95, hy - s * 0.85, hx, hy - s * 0.3);
  ctx.bezierCurveTo(hx + s * 0.95, hy - s * 0.85, hx + s * 1.5, hy + s * 0.1, hx, hy + s * 1.15);
  ctx.fill();
  craters(ctx, w, h, rng, 14, 'rgba(90,66,44,0.35)', 'rgba(255,245,225,0.18)');
  vShade(ctx, w, h, 'rgba(60,40,10,0.3)', 'rgba(0,0,0,0)', 'rgba(60,40,10,0.4)');
}

const PAINTERS = {
  mercury: paintMercury, venus: paintVenus, earth: paintEarth, mars: paintMars, jupiter: paintJupiter,
  saturn: paintSaturn, uranus: paintUranus, neptune: paintNeptune, pluto: paintPluto,
};

export function paintPlanet(def) {
  const w = 512, h = 256;
  const c = cv(w, h);
  const ctx = c.getContext('2d');
  const rng = makeRng(hash32('planet-' + def.en));
  PAINTERS[def.type](ctx, w, h, rng);
  return c;
}

// ---------------------------------------------------------------- generated space marbles (#10–100)
export function paletteFor(num) {
  const h0 = (num * 137.508 + 205) % 360;
  const h1 = (h0 + 140 + ((num * 53) % 70)) % 360;
  const h2 = (h0 + 42) % 360;
  return {
    h0, h1, h2,
    c0: hsl(h0, 82, 56),
    c1: hsl(h1, 78, 60),
    c2: hsl(h2, 92, 70),
    dark: hsl(h0, 48, 11),
    deep: hsl(h1, 55, 14),
    accent: hsl(h1, 92, 68),
  };
}

const MARBLE_STYLES = ['nebula', 'comet', 'exoplanet', 'asteroid', 'cryo', 'lava'];

export function marbleStyleFor(num) {
  return MARBLE_STYLES[(num - 10) % MARBLE_STYLES.length];
}
export function marbleHasRing(num) {
  // every 4th generated marble (and a couple of specific ones) carries a mini ring
  return ((num * 7 + 3) % 11) < 3;
}

function paintNebula(ctx, w, h, rng, pal) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, pal.dark); g.addColorStop(0.5, pal.deep); g.addColorStop(1, pal.dark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) {
    const c = [pal.c0, pal.c1, pal.c2, 'rgba(255,255,255,0.85)'][i % 4];
    softBlob(ctx, rng() * w, rng() * h, 18 + rng() * 46, c, 0.55 + rng() * 0.3, 0.7 + rng() * 0.5);
  }
  ctx.strokeStyle = pal.c2; ctx.globalAlpha = 0.5; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const x = rng() * w, y = rng() * h;
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 30, y + (rng() - 0.5) * 40, x + 50, y + (rng() - 0.5) * 40, x + 80, y + (rng() - 0.5) * 30);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  speckle(ctx, w, h, rng, 70, true, 0.55);
}

function paintComet(ctx, w, h, rng, pal) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, pal.deep); g.addColorStop(0.5, pal.dark); g.addColorStop(1, pal.deep);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, rng, 50, true, 0.4);
  // bright comet streak across the sphere
  const ang = -0.5 + rng() * 1.0;
  const cx = w * (0.25 + rng() * 0.5), cy = h * (0.3 + rng() * 0.4);
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(ang);
  const lg = ctx.createLinearGradient(-90, 0, 90, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.35, pal.c0); lg.addColorStop(0.5, '#ffffff'); lg.addColorStop(0.62, pal.c2); lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -16, 90, 0); ctx.quadraticCurveTo(0, 16, -90, 0);
  ctx.fill();
  ctx.globalAlpha = 0.8; ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(8, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  softBlob(ctx, cx, cy, 30, pal.c2, 0.6, 1);
}

function paintExoplanet(ctx, w, h, rng, pal) {
  ctx.fillStyle = pal.dark; ctx.fillRect(0, 0, w, h);
  let y = 0, i = 0;
  while (y < h) {
    const th = 8 + rng() * 18;
    const col = [pal.c0, pal.c1, pal.c2, pal.dark, pal.deep][i % 5];
    wavyBand(ctx, w, y, 4 + rng() * 5, th, col, rng, 2 + (i % 3));
    y += th; i++;
  }
  softBlob(ctx, rng() * w, h * (0.35 + rng() * 0.3), 28 + rng() * 16, pal.c2, 0.7, 0.6);
  softBlob(ctx, rng() * w, h * (0.3 + rng() * 0.4), 22, pal.c1, 0.5, 0.5);
  vShade(ctx, w, h, 'rgba(0,0,10,0.35)', 'rgba(0,0,0,0)', 'rgba(0,0,10,0.42)');
}

function paintAsteroid(ctx, w, h, rng, pal) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#5a5348'); g.addColorStop(0.5, '#8b8172'); g.addColorStop(1, '#4d463c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 18; i++) softBlob(ctx, rng() * w, rng() * h, 14 + rng() * 34, rng() > 0.5 ? 'rgba(40,36,30,0.45)' : 'rgba(190,180,165,0.28)', 1, 0.75);
  craters(ctx, w, h, rng, 40, 'rgba(30,26,22,0.55)', 'rgba(230,220,205,0.2)');
  // glowing mineral veins in the marble's signature colour
  ctx.strokeStyle = pal.c0; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.85; ctx.lineCap = 'round';
  for (let v = 0; v < 3; v++) {
    let x = rng() * w, y = rng() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (rng() - 0.5) * 46; y += (rng() - 0.4) * 30; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  speckle(ctx, w, h, rng, 90, true, 0.16);
}

function paintCryo(ctx, w, h, rng, pal) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, hsl(pal.h0, 45, 72)); g.addColorStop(0.5, hsl(pal.h0, 30, 90)); g.addColorStop(1, hsl(pal.h1, 40, 62));
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) softBlob(ctx, rng() * w, rng() * h, 22 + rng() * 40, 'rgba(255,255,255,0.4)', 1, 0.7);
  // ice cracks
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    ctx.strokeStyle = rng() > 0.5 ? hsl(pal.h1, 70, 45, 0.55) : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.2 + rng() * 2;
    let x = rng() * w, y = rng() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) { x += (rng() - 0.5) * 50; y += (rng() - 0.5) * 26; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  vShade(ctx, w, h, 'rgba(0,20,40,0.25)', 'rgba(0,0,0,0)', 'rgba(0,20,40,0.3)');
}

function paintLava(ctx, w, h, rng, pal) {
  ctx.fillStyle = '#141018'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) softBlob(ctx, rng() * w, rng() * h, 14 + rng() * 30, pal.deep, 0.8, 0.8);
  // glowing cracks
  for (let i = 0; i < 12; i++) {
    const glow = pal.c2;
    ctx.strokeStyle = glow; ctx.lineWidth = 4.5; ctx.globalAlpha = 0.25; ctx.lineCap = 'round';
    let x = rng() * w, y = rng() * h;
    const pts = [[x, y]];
    for (let k = 0; k < 5; k++) { x += (rng() - 0.5) * 44; y += (rng() - 0.35) * 24; pts.push([x, y]); }
    for (const lw of [5, 2.2]) {
      ctx.lineWidth = lw; ctx.globalAlpha = lw === 5 ? 0.3 : 0.95;
      ctx.strokeStyle = lw === 5 ? pal.c0 : glow;
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  softBlob(ctx, rng() * w, rng() * h, 30, pal.c0, 0.45, 0.7);
}

const MARBLE_PAINTERS = { nebula: paintNebula, comet: paintComet, exoplanet: paintExoplanet, asteroid: paintAsteroid, cryo: paintCryo, lava: paintLava };

export function paintMarble(num) {
  const w = 256, h = 128;
  const c = cv(w, h);
  const ctx = c.getContext('2d');
  const rng = makeRng(hash32('marble-' + num));
  const pal = paletteFor(num);
  MARBLE_PAINTERS[marbleStyleFor(num)](ctx, w, h, rng, pal);
  return { canvas: c, palette: pal, style: marbleStyleFor(num) };
}

// ring texture: radial alpha gradient (u = inner -> outer)
export function makeRingTexture(colorHex, { gap = true, opacity = 0.9 } = {}) {
  const w = 128, h = 4;
  const c = cv(w, h), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0.0, hexA(colorHex, 0));
  g.addColorStop(0.08, hexA(colorHex, 0.75 * opacity));
  g.addColorStop(0.42, hexA(colorHex, opacity));
  if (gap) { g.addColorStop(0.58, hexA(colorHex, 0.15)); g.addColorStop(0.64, hexA(colorHex, 0.04)); g.addColorStop(0.7, hexA(colorHex, 0.9 * opacity)); }
  g.addColorStop(0.9, hexA(colorHex, 0.55 * opacity));
  g.addColorStop(1.0, hexA(colorHex, 0));
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function hexA(hex, a) {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}

// ---------------------------------------------------------------- sprites & environment
export function makeGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(120,200,255,0.45)') {
  const s = 128; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, inner); g.addColorStop(0.25, mid); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

export function makeStarTexture() {
  const s = 64; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.85)'); g.addColorStop(0.5, 'rgba(160,200,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

export function makeNebulaTexture(colorA, colorB) {
  const s = 256; const c = cv(s, s), ctx = c.getContext('2d');
  for (let i = 0; i < 6; i++) {
    const x = s * (0.25 + Math.random() * 0.5), y = s * (0.25 + Math.random() * 0.5);
    softBlob(ctx, x, y, s * (0.25 + Math.random() * 0.25), i % 2 ? colorA : colorB, 0.5, 0.7 + Math.random() * 0.4);
  }
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.9)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  ctx.globalCompositeOperation = 'source-over';
  return new THREE.CanvasTexture(c);
}

export function makeBadgeTexture(num, accent) {
  const s = 128; const c = cv(s, s), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  // dark disc
  ctx.beginPath(); ctx.arc(s / 2, s / 2, 52, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(4,8,24,0.86)'; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = accent; ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `800 ${num > 99 ? 46 : num > 9 ? 56 : 66}px Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.fillText(String(num), s / 2, s / 2 + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// spiral galaxy swirl for the funnel shell (u = around, v = along profile)
export function makeFunnelTexture() {
  const w = 1024, h = 512; const c = cv(w, h), ctx = c.getContext('2d');
  const rng = makeRng(424242);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#4b3cb0');
  g.addColorStop(0.3, '#3a34a0');
  g.addColorStop(0.7, '#1d2a6e');
  g.addColorStop(1, '#0b1038');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // spiral arms: streaks following diagonal bands (wraps around horizontally)
  const armColors = ['rgba(94,231,255,0.85)', 'rgba(255,95,210,0.75)', 'rgba(255,209,102,0.7)', 'rgba(167,139,250,0.8)', 'rgba(255,255,255,0.9)'];
  for (let arm = 0; arm < 9; arm++) {
    const col = armColors[arm % armColors.length];
    const phase = (arm / 9) * w;
    for (let rep = -1; rep <= 1; rep++) {
      let x = phase + rep * w, y = -20;
      ctx.strokeStyle = col; ctx.lineCap = 'round';
      while (y < h + 20) {
        const seg = 70 + rng() * 90, drop = 34 + rng() * 26, bend = (rng() - 0.5) * 26;
        ctx.globalAlpha = 0.10 + rng() * 0.30; ctx.lineWidth = 1.2 + rng() * 5;
        ctx.beginPath(); ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + seg * 0.45, y + bend, x + seg * 0.6, y + drop - bend, x + seg, y + drop);
        ctx.stroke();
        x += seg; y += drop;
      }
    }
  }
  ctx.globalAlpha = 1;
  ctx.globalAlpha = 1;
  // star dust
  for (let i = 0; i < 520; i++) {
    const x = rng() * w, y = rng() * h, r = 0.6 + rng() * 1.8;
    ctx.fillStyle = rng() > 0.7 ? 'rgba(255,225,170,0.9)' : 'rgba(210,240,255,0.85)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // glowing bands
  for (let i = 0; i < 6; i++) {
    const y = (i / 6) * h + 20;
    const lg = ctx.createLinearGradient(0, y - 14, 0, y + 14);
    lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.5, 'rgba(140,200,255,0.16)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg; ctx.fillRect(0, y - 14, w, 28);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = 4;
  return t;
}

export function makeBoardTexture(len) {
  const w = 512, h = 1024; const c = cv(w, h), ctx = c.getContext('2d');
  const rng = makeRng(9911);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#060a22'); g.addColorStop(0.5, '#0a1233'); g.addColorStop(1, '#070b26');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) softBlob(ctx, rng() * w, rng() * h, 60 + rng() * 120, i % 2 ? 'rgba(70,60,190,0.22)' : 'rgba(30,120,170,0.18)', 1, 0.8);
  // neon grid lines
  ctx.strokeStyle = 'rgba(94,231,255,0.10)'; ctx.lineWidth = 2;
  for (let x = 0; x <= w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y <= h; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  // dotted orbit rings near the lower half
  ctx.strokeStyle = 'rgba(255,209,102,0.12)'; ctx.lineWidth = 3;
  for (const rr of [150, 260, 380]) { ctx.beginPath(); ctx.arc(w / 2, h * 0.62, rr, 0, Math.PI * 2); ctx.stroke(); }
  speckle(ctx, w, h, rng, 380, true, 0.5);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function makeChevronTexture(color) {
  const w = 128, h = 128; const c = cv(w, h), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 0; k < 2; k++) {
    const y = 24 + k * 64;
    ctx.strokeStyle = color; ctx.globalAlpha = k === 0 ? 0.95 : 0.55;
    ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(w / 2, y + 34); ctx.lineTo(w - 18, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  return t;
}

// Gravity field disc: glowing translucent disc + concentric rings (procedural, per polarity colour)
export function makeFieldTexture(color) {
  const s = 256; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, hexA(color, 0.05));
  g.addColorStop(0.2, hexA(color, 0.22));
  g.addColorStop(0.55, hexA(color, 0.4));
  g.addColorStop(0.82, hexA(color, 0.26));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = hexA(color, 0.95);
  for (const [rr, lw] of [[0.3, 4], [0.55, 6], [0.8, 3]]) {
    ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.5 * rr, 0, Math.PI * 2); ctx.stroke();
  }
  // radial spokes
  ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(s / 2 + Math.cos(a) * s * 0.28, s / 2 + Math.sin(a) * s * 0.28);
    ctx.lineTo(s / 2 + Math.cos(a) * s * 0.46, s / 2 + Math.sin(a) * s * 0.46);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makePortalTexture(color) {
  const s = 256; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, hexA(color, 0.95));
  g.addColorStop(0.5, hexA(color, 0.45));
  g.addColorStop(0.85, hexA(color, 0.08));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  // swirl arms
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let a = 0; a < 3; a++) {
    ctx.beginPath();
    for (let k = 0; k <= 40; k++) {
      const t = k / 40, r = 10 + t * 112, th = a * 2.094 + t * 3.6;
      const x = s / 2 + Math.cos(th) * r, y = s / 2 + Math.sin(th) * r;
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeRockTexture(seed) {
  const w = 256, h = 128; const c = cv(w, h), ctx = c.getContext('2d');
  const rng = makeRng(seed * 7919 + 17);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#6a6157'); g.addColorStop(0.5, '#9a8f80'); g.addColorStop(1, '#584f46');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 22; i++) softBlob(ctx, rng() * w, rng() * h, 12 + rng() * 36, rng() > 0.5 ? 'rgba(40,34,28,0.5)' : 'rgba(210,196,176,0.3)', 1, 0.8);
  craters(ctx, w, h, rng, 46, 'rgba(28,24,20,0.6)', 'rgba(230,220,200,0.22)');
  speckle(ctx, w, h, rng, 120, true, 0.15);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeThroatGlowTexture() {
  const s = 128; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,120,220,0.75)'); g.addColorStop(0.75, 'rgba(150,80,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeConfettiTexture() {
  const s = 32; const c = cv(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}
