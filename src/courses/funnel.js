// Course 1 — 은하 깔때기 (Galaxy Funnel)
// A curved "gravity well" funnel (shallow rim, steep throat) with orbiting comet arms,
// glowing bumpers, a central drop gate, and a lower bounce chute ending in a finish portal.
import { qFromBasis, qAxisAngle, clamp, smoothstep } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';

export function buildFunnelCourse() {
  const RIM_R = 4.35, RIM_Y = 5.55, THROAT_R = 0.95, THROAT_Y = 1.55;
  const DR = RIM_R - THROAT_R, DY = RIM_Y - THROAT_Y;
  const EXP = 0.5;
  const yOf = (r) => {
    const u = clamp((r - THROAT_R) / DR, 0, 1);
    return THROAT_Y + DY * Math.pow(u, EXP);
  };
  const slopeOf = (r) => {
    const u = clamp((r - THROAT_R) / DR, 0.02, 1);
    return (DY * EXP * Math.pow(u, EXP - 1)) / DR;
  };
  const normalAt = (r, c, s) => {
    const k = slopeOf(r);
    const n = Math.sqrt(1 + k * k);
    return [(-k * c) / n, 1 / n, (-k * s) / n];
  };
  const solids = [];

  // ---------- funnel panels: radial bands of the curved well (28 angular x 5 bands)
  const NSEG = 28;
  const U_EDGES = [0.0, 0.085, 0.23, 0.46, 0.72, 1.0];
  for (let b = 0; b < U_EDGES.length - 1; b++) {
    const r0 = THROAT_R + DR * U_EDGES[b];
    const r1 = THROAT_R + DR * U_EDGES[b + 1];
    const y0 = yOf(r0), y1 = yOf(r1);
    const chord = Math.hypot(r1 - r0, y1 - y0);
    const ur = (r1 - r0) / chord, uy = (y1 - y0) / chord; // outward-up unit tangent (radial plane)
    const nr = -uy, ny = ur;                               // up-inward normal (radial plane)
    const rm = (r0 + r1) / 2;
    const Wf = ((2 * Math.PI * rm) / NSEG) * 1.14;
    for (let i = 0; i < NSEG; i++) {
      const th = ((i + 0.5) * 2 * Math.PI) / NSEG;
      const c = Math.cos(th), s = Math.sin(th);
      const U = [ur * c, uy, ur * s];
      const Nv = [nr * c, ny, nr * s];
      const T = [-s, 0, c];
      const midR = rm, midY = (y0 + y1) / 2;
      solids.push({
        t: 'box',
        half: [chord / 2 + 0.04, 0.15, Wf / 2],
        pos: [midR * c + Nv[0] * -0.15, midY + Nv[1] * -0.15, midR * s + Nv[2] * -0.15],
        quat: qFromBasis(U, Nv, T),
        style: { kind: 'hidden' },
        phys: { mat: 'surface' },
      });
    }
  }
  // smooth visible shell (lathe profile), spiral galaxy texture wrapped around
  solids.push({
    t: 'shell', collide: false,
    style: { kind: 'funnelShell', rimR: RIM_R, throatR: THROAT_R, rimY: RIM_Y, throatY: THROAT_Y, exp: EXP },
  });

  // ---------- outer rim wall
  const wallR = RIM_R + 0.12;
  const NW = 28;
  const Ww = ((2 * Math.PI * wallR) / NW) * 1.1;
  for (let i = 0; i < NW; i++) {
    const th = (i * 2 * Math.PI) / NW;
    const c = Math.cos(th), s = Math.sin(th);
    const T = [-s, 0, c];
    solids.push({
      t: 'box', half: [Ww / 2, 0.7, 0.14],
      pos: [wallR * c, RIM_Y + 0.58, wallR * s],
      quat: qFromBasis(T, [0, 1, 0], [-c, 0, -s]),
      style: { kind: 'rimWall' },
      phys: { mat: 'rail' },
    });
  }
  solids.push({ t: 'torus', collide: false, pos: [0, RIM_Y + 1.28, 0], style: { kind: 'rimRing', radius: wallR, tube: 0.07, color: '#5ee7ff' } });
  solids.push({ t: 'torus', collide: false, pos: [0, RIM_Y + 0.02, 0], style: { kind: 'rimRing', radius: RIM_R + 0.02, tube: 0.06, color: '#ffd166' } });
  solids.push({ t: 'torus', collide: false, pos: [0, THROAT_Y + 0.03, 0], style: { kind: 'throatRing', radius: THROAT_R + 0.04, tube: 0.08, color: '#ff5fd2' } });
  solids.push({ t: 'disc', collide: false, pos: [0, THROAT_Y - 0.05, 0], style: { kind: 'throatGlow', radius: THROAT_R * 0.97 } });

  // ---------- funnel bumpers (glowing orbs embedded in the well)
  const bumpers = [
    [3.55, 25], [3.45, 115], [3.6, 205], [3.5, 295],
    [2.7, 68], [2.72, 158], [2.75, 248], [2.68, 338],
    [1.9, 40], [1.86, 130], [1.95, 220], [1.88, 310],
  ];
  const BR = 0.4;
  const bumperCenters = [];
  bumpers.forEach(([r, deg], idx) => {
    const th = (deg * Math.PI) / 180;
    const c = Math.cos(th), s = Math.sin(th);
    const Nv = normalAt(r, c, s);
    const pos = [r * c + Nv[0] * 0.16, yOf(r) + Nv[1] * 0.16, r * s + Nv[2] * 0.16];
    bumperCenters.push(pos);
    solids.push({
      t: 'sphere', r: BR, pos,
      style: { kind: 'bumper', r: BR, color: idx % 2 ? '#ff5fd2' : '#ffb347' },
      phys: { mat: 'bumper', kick: 2.6, tag: 'bumper' },
    });
  });

  // ---------- orbiting comet arms (kinematic sweepers following the well profile)
  const arms = [
    { r0: 2.95, r1: 4.2, h: 0.5, speed: 0.85, color: '#5ee7ff' },
    { r0: 1.95, r1: 3.15, h: 0.5, speed: 1.15, color: '#ff7ad9' },
    { r0: 1.08, r1: 2.05, h: 0.5, speed: 1.5, color: '#ffd166' },
  ];
  for (const a of arms) {
    const y0 = yOf(a.r0), y1 = yOf(a.r1);
    const len = Math.hypot(a.r1 - a.r0, y1 - y0);
    const ur = (a.r1 - a.r0) / len, uy = (y1 - y0) / len;
    const nr = -uy, ny = ur;
    const rm = (a.r0 + a.r1) / 2, ym = (y0 + y1) / 2;
    const U0 = [ur, uy, 0];
    const N0 = [nr, ny, 0];
    const T0 = [0, 0, 1];
    solids.push({
      t: 'box',
      half: [len / 2, 0.14, 0.2],
      pos: [0, 0, 0],
      shapePos: [rm + N0[0] * a.h, ym + N0[1] * a.h, 0],
      shapeQuat: qFromBasis(U0, N0, T0),
      motion: { type: 'spin', axis: [0, 1, 0], speed: a.speed },
      style: { kind: 'spinner', color: a.color, length: len },
      phys: { mat: 'spinner', kick: 0.45, tag: 'spinner' },
    });
  }

  // ---------- lower bounce chute
  const WALL_Z = 1.2;
  const RAMP_TOP = 1.2, PITCH = 1.95, DROP = 1.15, SPAN = 4.2;
  const N_RAMPS = 4;
  const basinTop = RAMP_TOP - (N_RAMPS - 1) * PITCH - DROP - 0.85;
  const basinBot = basinTop - 0.6;
  const chuteTop = 2.1, chuteBot = basinBot - 0.35;
  const chMidY = (chuteTop + chuteBot) / 2;
  const chHalfY = (chuteTop - chuteBot) / 2;
  solids.push({ t: 'box', half: [0.15, chHalfY, WALL_Z + 0.15], pos: [-2.62, chMidY, 0], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
  solids.push({ t: 'box', half: [0.15, chHalfY, WALL_Z + 0.15], pos: [2.62, chMidY, 0], style: { kind: 'rail', axis: 'y' }, phys: { mat: 'rail' } });
  solids.push({ t: 'box', half: [2.8, chHalfY, 0.15], pos: [0, chMidY, -WALL_Z - 0.15], style: { kind: 'rail', axis: 'z' }, phys: { mat: 'rail' } });
  solids.push({ t: 'box', half: [2.8, chHalfY, 0.15], pos: [0, chMidY, WALL_Z + 0.15], style: { kind: 'glassWall', axis: 'z' }, phys: { mat: 'rail' } });

  for (let k = 0; k < N_RAMPS; k++) {
    const dir = k % 2 === 0 ? 1 : -1;
    const hy = RAMP_TOP - k * PITCH;
    const ly = hy - DROP;
    const cy = (hy + ly) / 2;
    const len = Math.hypot(SPAN, DROP);
    const ang = Math.atan2(DROP, SPAN);
    // high end reaches the side wall, low end stops short so the ball drops through
    const cx = -dir * 0.4;
    solids.push({
      t: 'box',
      half: [len / 2, 0.12, WALL_Z - 0.02],
      pos: [cx, cy, 0],
      quat: qAxisAngle(0, 0, 1, dir > 0 ? -ang : ang),
      style: { kind: 'ramp', dir, color: k % 2 ? '#45c9ff' : '#3ee6a8' },
      phys: { mat: 'surface' },
    });
    const pz = 0;
    solids.push({
      t: 'cyl', r: 0.2, h: 0.85,
      pos: [cx, cy + 0.36, pz],
      style: { kind: 'peg', r: 0.2, h: 0.85, color: '#ffd166' },
      phys: { mat: 'soft', kick: 2.4, tag: 'peg', kickAxis: [0, 0, 1] },
    });
  }

  // final basin converging into the finish portal
  const holeHalf = 0.62;
  {
    const dx = 2.47 - holeHalf;
    const dy = basinTop - basinBot;
    const len = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    const cx = (2.47 + holeHalf) / 2, cy = (basinTop + basinBot) / 2;
    solids.push({
      t: 'box', half: [len / 2, 0.12, WALL_Z - 0.02],
      pos: [cx, cy, 0], quat: qAxisAngle(0, 0, 1, ang),
      style: { kind: 'ramp', dir: -1, color: '#ff7ad9' }, phys: { mat: 'surface' },
    });
    solids.push({
      t: 'box', half: [len / 2, 0.12, WALL_Z - 0.02],
      pos: [-cx, cy, 0], quat: qAxisAngle(0, 0, 1, -ang),
      style: { kind: 'ramp', dir: 1, color: '#ff7ad9' }, phys: { mat: 'surface' },
    });
  }
  solids.push({ t: 'portal', collide: false, pos: [0, basinBot - 0.05, 0], style: { kind: 'portal', radius: 0.78, color: '#5ee7ff' } });

  // ---------- spawn layout on the well wall (outer layers first, nudged clear of bumpers)
  const LAYERS = [3.9, 3.28, 2.66, 2.04];
  const LAYER_CAP = LAYERS.map((r) => Math.floor((2 * Math.PI * r) / 0.68));

  function surfacePoint(r, th) {
    const c = Math.cos(th), s = Math.sin(th);
    const Nv = normalAt(r, c, s);
    return [r * c + Nv[0] * 0.32, yOf(r) + Nv[1] * 0.32, r * s + Nv[2] * 0.32];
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
          for (const bc of bumperCenters) {
            const dx = p[0] - bc[0], dy = p[1] - bc[1], dz = p[2] - bc[2];
            if (dx * dx + dy * dy + dz * dz < 0.80 * 0.80) { bad = true; break; }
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

  const course = {
    id: 'funnel',
    name: '은하 깔때기',
    nameEn: 'Galaxy Funnel',
    emoji: '🌀',
    gravity: 16,
    maxTime: 80,
    maxSpeed: 15,
    bounds: { min: [-4.8, -7.0, -4.8], max: [4.8, 7.2, 4.8] },
    center: [0, 0.0, 0],
    view: { fitW: 9.8, fitH: 14.4, center: [0, 0.0, 0], tilt: 0.55 },
    camera: {
      follow: { offset: [0, 0.5, 8.4], look: [0, -1.0, 0] },
      orbit: { target: [0, 0.0, 0], azimuth: 0.45, elevation: 0.28 },
      top: { pos: [0, 0.0, 24], target: [0, 0.0, 0] },
    },
    solids,
    bumpers, bumperCenters,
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
      const r = Math.hypot(p.x, p.z);
      const v = ball.body.velocity;
      if (p.y > THROAT_Y - 0.4 && p.y < RIM_Y + 1.5 && r < 4.75 && r > 0.05) {
        const centerFade = smoothstep(0.95, 1.75, r); // swirl fades at the throat
        const rimFade = 1 - smoothstep(4.1, 4.6, r) * 0.6;
        const tx = -p.z / r, tz = p.x / r;
        const vt = v.x * tx + v.z * tz;
        const k = slopeOf(r);
        const inv = 1 / Math.sqrt(1 + k * k);
        const vOrb = Math.sqrt(16 * r * k * inv * inv); // circular-orbit speed on the well wall
        if (vt < 0.86 * vOrb) {
          const a = 9 * centerFade * rimFade * h;
          v.x += tx * a; v.z += tz * a;
        }
        // gentle tangential drag — lets orbits decay so the marble keeps spiralling inward
        const drag = 1 - 0.55 * centerFade * h;
        v.x -= tx * vt * (1 - drag);
        v.z -= tz * vt * (1 - drag);
        // gentle agitation: keeps marbles from resting in a pocket
        const rng = race.rng || Math.random;
        const nx = rng() - 0.5, nz = rng() - 0.5;
        v.x += nx * 1.6 * h; v.z += nz * 1.6 * h;
      } else if (p.y <= THROAT_Y - 0.4) {
        const rng = race.rng || Math.random;
        v.x += (rng() - 0.5) * 0.7 * h;
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      if (p.y > THROAT_Y - 0.1) {
        const r = Math.hypot(p.x, p.z) || 1;
        const tx = -p.z / r, tz = p.x / r;
        v.x += tx * 1.0 - (p.x / r) * (2.6 + attempt * 0.8);
        v.z += tz * 1.0 - (p.z / r) * (2.6 + attempt * 0.8);
        v.y -= 1.4;
        if (attempt >= 3) { p.x *= 0.8; p.z *= 0.8; v.y -= 1.5; }
      } else {
        const side = p.x > 0 ? -1 : 1;
        v.x += side * (1.8 + attempt * 0.8);
        v.y -= 1.4 + attempt * 0.4;
        v.z += (rng() > 0.5 ? 1 : -1) * (0.9 + rng() * 0.9);
        if (attempt >= 3) {
          p.x = side * 0.9;
          p.y += 0.32;
          p.z = clamp(p.z, -0.9, 0.9);
        }
      }
    },
    rescue(ball) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      if (p.y > THROAT_Y) {
        p.set(3.0, yOf(3.0) + 0.3, 0);
        v.set(0, 0, 2.6);
      } else if (p.y < basinBot - 0.1) {
        p.set((Math.random() - 0.5) * 0.3, basinBot - 0.3, (Math.random() - 0.5) * 0.3);
        v.set(0, -2, 0);
      } else {
        p.set(clamp(p.x, -1.2, 1.2), clamp(p.y, basinTop + 0.4, 1.3) + 0.4, 0);
        v.set(0, -1.2, 0);
      }
      ball.body.angularVelocity.set(0, 0, 0);
    },
    finish(p) {
      return p.y < basinBot - 0.25 && Math.abs(p.x) < 1.6 && Math.abs(p.z) < 2.2;
    },
    progress(p) {
      return clamp((6.1 - p.y) / (6.1 - basinBot + 0.25), 0, 1);
    },
  };
  return course;
}
