// Course 4 — 일반 레이싱 트랙 v5 (Orbit Grand Prix)
// A real continuous downhill 3D ribbon circuit — NOT a vertical drop:
//   Start straight (wide grid) → banked right sweeper → straight →
//   S-chicane (left · right · left) → timing split gate → duel route (inner fast & bumpy / outer long & clean) →
//   boost-strip straight → hairpin 180° → timing split gate #2 → wide finish straight → goal portal.
// Physics: the ribbon is built from overlapping oriented boxes (deck + two tall guardrails per segment).
// For the renderer the course carries the sampled centerlines (`course.track`), and course-view.js
// extrudes them into one continuous ribbon mesh with neon guardrails (no visible box seams).
// Every run is re-modulated by layoutSeed: boost-strip lanes / lengths, gate cadence, inner-lane
// obstacle layout, banking direction & the finish-straight boost side all change per match.
import { qFromBasis, qAxisAngle, clamp, lerp } from '../core/qmath.js';
import { slotOrder } from '../core/slotperm.js';
import { layoutRng, jit } from './gimmicks.js';
import {
  ensureHost, shutterGateStage, stageLabel, STAGE_THEME,
} from './stages.js';

const DEG = Math.PI / 180;

function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
function rotXZ(v, ang) { const c = Math.cos(ang), s = Math.sin(ang); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; }

// Orientation basis for a ribbon segment: local x = along the track, y = deck normal, z = lateral.
function basisAt(T, bank) {
  const t = norm(T);
  let up = [0, 1, 0];
  const d = dot(t, up);
  let n0 = norm(sub(up, mul(t, d)));
  // rotate n0 around t by `bank` (positive bank tilts the normal toward +lateral)
  const l0 = cross(t, n0);
  const c = Math.cos(bank), s = Math.sin(bank);
  const N = norm(add(mul(n0, c), mul(l0, s)));
  const L = norm(cross(t, N));
  return { T: t, N, L };
}

export function buildTrackCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('track', layoutSeed);
  const GRAV = 8.5;
  const SLOPE = 0.047;            // descent per unit of track length (~2.7°)
  const BANK_K = 0.72;            // bank angle per unit curvature (rad·units)
  const BANK_MAX = 0.15;          // ~8.6°
  const W_MAIN = 1.8;             // half width of the standard ribbon
  const W_START = 2.35;           // wide start grid / finish straight
  const LANE_OFF = 2.2;           // split lane center offset from the base line
  const LANE_W = 1.16;            // split lane half width
  const RAIL_H = 2.6;             // invisible catch-fence height (physics); the visible neon rail is 1.46
  const RAIL_T = 0.12;
  const DECK_T = 0.24;

  const host = ensureHost({ solids: [], gravityFields: [], wormholes: [] });
  const solids = host.solids;

  // ------------------------------------------------------------------ ribbon node store
  // node: { p:[x,y,z], th (heading in xz), s (cumulative arc length along its own ribbon),
  //         w (half width), bank }
  function makeNodes() {
    const nodes = [];
    let st = null;   // { x, z, th, s }
    const push = (x, z, th, s, w, bank) => { nodes.push({ x, z, th, s, w, bank }); };

    const api = {
      nodes,
      begin(x, z, th, s0 = 0) { st = { x, z, th, s: s0 }; return api; },
      state() { return { x: st.x, z: st.z, th: st.th, s: st.s }; },
      // straight of length len between half-widths w0 → w1
      straight(len, w0, w1 = w0) {
        const n = Math.max(1, Math.round(len / 0.8));
        const ds = len / n;
        for (let i = 0; i < n; i++) {
          const f = (i + 0.5) / n;
          st.x += Math.cos(st.th) * ds; st.z += Math.sin(st.th) * ds; st.s += ds;
          const w = lerp(w0, w1, f);
          push(st.x, st.z, st.th, st.s, w, 0);
        }
        return api;
      },
      // arc turning dTheta (rad, + = toward +lateral) with radius R
      arc(dTheta, R, w0, w1 = w0) {
        const n = Math.max(2, Math.ceil(Math.abs(dTheta) / 0.048));
        const step = dTheta / n;
        const sgn = Math.sign(dTheta);
        const L0 = [-Math.sin(st.th), Math.cos(st.th)];
        const cx = st.x + sgn * R * L0[0], cz = st.z + sgn * R * L0[1];
        const len = Math.abs(dTheta) * R;
        const ds = len / n;
        const bank = clamp(sgn * BANK_K / R, -BANK_MAX, BANK_MAX);
        for (let i = 0; i < n; i++) {
          const f = (i + 0.5) / n;
          const th = st.th + step * (i + 0.5);
          const L = [-Math.sin(th), Math.cos(th)];
          st.x = cx - sgn * R * L[0]; st.z = cz - sgn * R * L[1];
          st.s += ds;
          push(st.x, st.z, th, st.s, lerp(w0, w1, f), bank);
        }
        st.th += dTheta;
        return api;
      },
    };
    return api;
  }

  // ------------------------------------------------------------------ main circuit path
  const T0 = makeNodes();
  const X0 = -16, Z0 = -11;
  T0.begin(X0, Z0, 0);
  T0.straight(26, W_START, W_START);          // 1) start grid straight (wide)
  const sStartEnd = 26;
  T0.arc(90 * DEG, 5.5, W_MAIN, W_MAIN);      // 2) banked right sweeper
  const sSweepEnd = sStartEnd + 5.5 * Math.PI / 2;
  T0.straight(10, W_MAIN);                    // 3) right straight (timing gate #1 sits here)
  const sG1 = sSweepEnd + 4.5;
  T0.arc(90 * DEG, 5.5, W_MAIN, W_MAIN);      // 4) banked top-right sweeper
  const sCorner2 = sSweepEnd + 10 + 5.5 * Math.PI / 2;
  T0.straight(6, W_MAIN);                     // 5) top straight
  T0.arc(-50 * DEG, 5.0, W_MAIN);             // 6) S-chicane (left · straight · right · straight · left)
  T0.straight(2.0, W_MAIN);
  T0.arc(100 * DEG, 5.0, W_MAIN);
  T0.straight(2.0, W_MAIN);
  T0.arc(-50 * DEG, 5.0, W_MAIN);
  const sChicEnd = sCorner2 + 6 + (50 + 100 + 50) * DEG * 5.0 + 4.0;
  T0.straight(3.0, W_MAIN, LANE_OFF + LANE_W);   // 7) widen for the split
  const A = T0.state();                        // split start
  T0.arc(90 * DEG, 8.0, LANE_OFF + LANE_W, LANE_OFF + LANE_W);   // base line of the split (island line)
  const B = T0.state();                        // rejoin
  T0.straight(4.2, LANE_OFF + LANE_W, W_MAIN); // merge fan
  T0.straight(8.5, W_MAIN);                    // 8) boost-strip straight
  T0.arc(180 * DEG, 5.6, W_MAIN, W_MAIN);      // 9) hairpin (heading -z → +z)
  const sHairpinEnd = B.s + 4.2 + 8.5 + 5.6 * Math.PI;
  T0.straight(4.0, W_MAIN, W_MAIN);            // 10) timing gate #2
  const sG2 = sHairpinEnd + 2.2;
  T0.straight(13, W_START, W_START);           // 11) wide finish straight
  const END = T0.state();

  // y assignment along the main line: descending linearly with arc length from y0
  const sMain0 = 0;
  const yStart = 13.0;
  const yAtMain = (s) => yStart - SLOPE * (s - sMain0);
  const sA = A.s;
  const sB = B.s;       // base arc length counts for the descent too (equal drop both lanes)
  const yA = yAtMain(sA), yB = yAtMain(sB);
  const yEnd = yAtMain(END.s);
  const finishS = END.s - 3.0;
  const yFinish = yAtMain(finishS);
  const yProg0 = yAtMain(16.2);

  // ------------------------------------------------------------------ split lanes (inner / outer)
  // outer: R = 8 + LANE_OFF (long, clean, banking milder); inner: R = 8 - LANE_OFF (short & steeper)
  const laneOuter = makeNodes();
  const laneInner = makeNodes();
  {
    const dTh = 90 * DEG;
    const sg = Math.sign(dTh);
    const L0 = [-Math.sin(A.th), Math.cos(A.th)];
    // lanes are CONCENTRIC with the base arc (radius 8): outer = 8 + LANE_OFF (longer), inner = 8 - LANE_OFF
    const CB = [A.x + sg * 8.0 * L0[0], A.z + sg * 8.0 * L0[1]];
    const makeLane = (store, R) => {
      const n = Math.max(2, Math.ceil(Math.abs(dTh) / 0.042));
      const step = dTh / n;
      const len = Math.abs(dTh) * R;
      const ds = len / n;
      let s = 0;
      const bank = clamp(sg * BANK_K / R, -BANK_MAX, BANK_MAX);
      for (let i = 0; i < n; i++) {
        const th = A.th + step * (i + 0.5);
        const L = [-Math.sin(th), Math.cos(th)];
        const x = CB[0] - sg * R * L[0], z = CB[1] - sg * R * L[1];
        s += ds;
        store.push({ x, z, th, s, w: LANE_W, bank, f: (i + 0.5) / n, len });
      }
    };
    makeLane(laneOuter.nodes, 8.0 + LANE_OFF);
    makeLane(laneInner.nodes, 8.0 - LANE_OFF);
  }

  // Convert a node list to world nodes (with y) and build physics solids for the ribbon.
  const ribbons = [];    // { nodes: [...worldNodes], kind: 'main' | 'lane' }
  function worldNodes(list, yOf, sMap) {
    return list.map((n, i) => {
      const y = yOf(n);
      return { x: n.x, y, z: n.z, th: n.th, w: n.w, bank: n.bank || 0, s: sMap ? sMap(i, n) : n.s, T: null, N: null, L: null };
    });
  }

  function emitRibbon(wn, { deckColor = '#5ee7ff', curb = '#ffd166', railColor = '#5ee7ff', noBreak = false, railSides = [-1, 1] } = {}) {
    // per-node oriented frames (central difference along the ribbon)
    for (let i = 0; i < wn.length; i++) {
      const a = wn[Math.max(0, i - 1)], b = wn[Math.min(wn.length - 1, i + 1)];
      const f = basisAt([b.x - a.x, b.y - a.y, b.z - a.z], wn[i].bank || 0);
      wn[i].T = f.T; wn[i].N = f.N; wn[i].L = f.L; wn[i].rib = wn;
    }
    // Build oriented segment frames, then merge collinear runs into single long boxes (far fewer
    // physics bodies on straights) — visuals come from course.track (one continuous ribbon mesh).
    const segs = [];
    for (let i = 0; i < wn.length - 1; i++) {
      const a = wn[i], b = wn[i + 1];
      const pa = [a.x, a.y, a.z], pb = [b.x, b.y, b.z];
      const Traw = sub(pb, pa);
      const len = Math.hypot(Traw[0], Traw[1], Traw[2]);
      if (len < 1e-4) continue;
      const bank = (a.bank + b.bank) / 2;
      const { T, N, L } = basisAt(Traw, bank);
      const mid = mul(add(pa, pb), 0.5);
      const w = (a.w + b.w) / 2;
      segs.push({ a: pa, b: pb, T, N, L, mid, len, w, bank, kappa: 0 });
    }
    // local curvature per segment (for outer-edge box extension on bends)
    for (let k = 0; k < segs.length; k++) {
      const p = segs[Math.max(0, k - 1)], n = segs[Math.min(segs.length - 1, k + 1)];
      const span = p.len + n.len;
      segs[k].kappa = span > 1e-4 ? Math.acos(clamp(dot(p.T, n.T), -1, 1)) / span : 0;
    }
    // group: collinear runs (up to 7 units) and short bend runs (up to ~3 samples / 0.1 rad turn)
    let i = 0;
    while (i < segs.length) {
      const g = segs[i];
      const straightRun = i + 1 < segs.length && dot(segs[i + 1].T, g.T) > 0.99997 && Math.abs(segs[i + 1].w - g.w) < 0.004;
      const maxTurn = 0.10, maxLen = straightRun ? 7.0 : 1.9;
      let j = i + 1;
      let kmax = g.kappa;
      while (j < segs.length) {
        const s = segs[j];
        if (Math.abs(s.w - g.w) > 0.004) break;
        if (Math.acos(clamp(dot(s.T, g.T), -1, 1)) > maxTurn) break;
        if (Math.abs(dot(s.N, g.N)) < 0.99) break;
        const eLen = Math.hypot(segs[j].b[0] - g.a[0], segs[j].b[1] - g.a[1], segs[j].b[2] - g.a[2]);
        if (eLen > maxLen) break;
        if (s.kappa > kmax) kmax = s.kappa;
        j++;
      }
      const last = segs[j - 1];
      const A0 = g.a, B0 = last.b;
      const Traw = sub(B0, A0);
      const total = Math.hypot(Traw[0], Traw[1], Traw[2]);
      if (total < 1e-4) { i = j; continue; }
      const bank = (g.bank + last.bank) / 2;
      const { T, N, L } = basisAt(Traw, bank);
      const mid = mul(add(A0, B0), 0.5);
      const w = g.w;
      // deck: extend the chord box so its ends still cover the OUTER edge of the bend
      const hl = total * 0.5 * (kmax > 1e-3 ? 1 + (w + RAIL_T + 0.2) * kmax : 1.03);
      const quat = qFromBasis(T, N, L);
      solids.push({
        t: 'box', half: [hl, DECK_T / 2, w + 0.16], pos: add(mid, mul(N, -DECK_T / 2)), quat,
        style: { kind: 'hidden' }, phys: { mat: 'surface' },
      });
      // rails: chords of the RAIL line itself (between the group's boundary cross-sections) so they
      // join cleanly on both the inner and outer side of every bend (no protruding teeth)
      const nA = wn[i], nB = wn[j];
      for (const sd of railSides) {
        const pA = add(add([nA.x, nA.y, nA.z], mul(nA.L, sd * (nA.w + RAIL_T))), mul(nA.N, RAIL_H / 2 - 0.04));
        const pB = add(add([nB.x, nB.y, nB.z], mul(nB.L, sd * (nB.w + RAIL_T))), mul(nB.N, RAIL_H / 2 - 0.04));
        const rt = sub(pB, pA); const rlen = Math.hypot(rt[0], rt[1], rt[2]);
        if (rlen < 1e-4) continue;
        const rf = basisAt(rt, (nA.bank + nB.bank) / 2);
        solids.push({
          t: 'box', half: [rlen * 0.5 * 1.02, RAIL_H / 2, RAIL_T], pos: mul(add(pA, pB), 0.5),
          quat: qFromBasis(rf.T, rf.N, rf.L), style: { kind: 'hidden' }, phys: { mat: 'rail' },
        });
      }
      i = j;
    }
    ribbons.push({ nodes: wn, deckColor, curb, railColor, noBreak: !!arguments[1]?.noBreak });
  }

  // main ribbon: split into [start .. A] and [B .. finish] — the base arc between A and B is only
  // the island line (no deck under the two lanes)
  const mainFull = worldNodes(T0.nodes, (n) => yAtMain(n.s));
  const iAend = Math.max(0, T0.nodes.findIndex((n) => n.s > sA + 1e-6) - 1);
  let iBstart = T0.nodes.findIndex((n) => n.s >= sB - 1e-6);
  if (iBstart < 0) iBstart = T0.nodes.length - 1;
  const mainPre = mainFull.slice(0, iAend + 1);
  const mainPost = mainFull.slice(iBstart);
  const mainWN = [...mainPre, ...mainPost];   // logical main line (s jumps across the split)
  emitRibbon(mainPre, { deckColor: '#5ee7ff', curb: '#ffd166', railColor: '#9ff3ff', noBreak: true });
  emitRibbon(mainPost, { deckColor: '#5ee7ff', curb: '#ffd166', railColor: '#9ff3ff' });

  const outerWN = worldNodes(laneOuter.nodes, (n) => lerp(yA, yB, n.f), (i, n) => lerp(sA, sB, n.f));
  const innerWN = worldNodes(laneInner.nodes, (n) => lerp(yA, yB, n.f), (i, n) => lerp(sA, sB, n.f));
  emitRibbon(outerWN, { deckColor: '#ff5fd2', curb: '#ffffff', railColor: '#ffb0ea', railSides: [-1] });
  emitRibbon(innerWN, { deckColor: '#8affc1', curb: '#ffd166', railColor: '#8affc1', railSides: [1] });

  // per-node oriented frames (central difference along each ribbon) for camera / nudges / lookup
  for (const wn of [mainPre, mainPost, outerWN, innerWN]) {
    for (let i = 0; i < wn.length; i++) {
      const a = wn[Math.max(0, i - 1)], b = wn[Math.min(wn.length - 1, i + 1)];
      const f = basisAt([b.x - a.x, b.y - a.y, b.z - a.z], wn[i].bank || 0);
      wn[i].T = f.T; wn[i].N = f.N; wn[i].L = f.L; wn[i].rib = wn;
    }
  }

  // center island along the base arc between the two lanes (visible block divider)
  {
    const base = T0.nodes; // nodes between A and B are contiguous in the main list
    let iA = base.findIndex((n) => n.s >= sA - 1e-6);
    let iB = base.findIndex((n) => n.s > sB + 1e-6);
    if (iB < 0) iB = base.length;
    const seg = base.slice(iA, iB);
    const islandHalf = LANE_OFF - LANE_W + 0.05;
    for (let i = 0; i < seg.length - 1; i++) {
      const a = seg[i], b = seg[i + 1];
      const pa = [a.x, yAtMain(a.s), a.z], pb = [b.x, yAtMain(b.s), b.z];
      const Traw = sub(pb, pa); const len = Math.hypot(...Traw); if (len < 1e-4) continue;
      const { T, N, L } = basisAt(Traw, (a.bank + b.bank) / 2);
      const mid = mul(add(pa, pb), 0.5);
      solids.push({
        t: 'box', half: [len * 0.56, 0.55, islandHalf], pos: add(mid, mul(N, 0.55 - 0.1)), quat: qFromBasis(T, N, L),
        style: { kind: 'island', color: '#ffd166' }, phys: { mat: 'rail' },
      });
    }
    // V-shaped splitter nose: two angled blades from the island tip at A out to the island's front
    // corners so marbles arriving near the centre are deflected smoothly into one of the two lanes.
    {
      const n0 = seg[0];
      const nf = base.find((n) => n.s >= sA + 1.15) || seg[seg.length - 1];
      const p0 = [n0.x, yAtMain(n0.s), n0.z];
      const pc = [nf.x, yAtMain(nf.s), nf.z];
      const fc = basisAt(sub(pc, p0), 0);
      for (const sd of [-1, 1]) {
        const tip = add(p0, mul(fc.N, 0.48));
        const corner = add(add(pc, mul(fc.L, sd * (islandHalf + 0.02))), mul(fc.N, 0.48));
        const d = sub(corner, tip); const len = Math.hypot(...d);
        const f = basisAt(d, 0);
        solids.push({
          t: 'box', half: [len / 2, 0.5, 0.11], pos: mul(add(tip, corner), 0.5), quat: qFromBasis(f.T, f.N, f.L),
          style: { kind: 'island', color: '#ffd166' }, phys: { mat: 'rail' },
        });
      }
    }
  }

  // start-line back wall (keeps a 100-marble grid from being squeezed off the back edge)
  {
    const n0 = mainPre[0], n1 = mainPre[2];
    const f = basisAt([n1.x - n0.x, n1.y - n0.y, n1.z - n0.z], 0);
    solids.push({
      t: 'box', half: [0.16, 1.1, n0.w + 0.45], pos: add(add([n0.x, n0.y, n0.z], mul(f.T, -0.45)), mul(f.N, 0.95)),
      quat: qFromBasis(f.T, f.N, f.L), style: { kind: 'hidden' }, phys: { mat: 'rail' },
    });
  }

  // end wall behind the finish line (catches marbles that cross late; they finish at the line)
  {
    const last = mainPost[mainPost.length - 1];
    const prev = mainPost[mainPost.length - 3];
    const Traw = [last.x - prev.x, last.y - prev.y, last.z - prev.z];
    const { T, N, L } = basisAt(Traw, 0);
    solids.push({
      t: 'box', half: [0.14, 1.6, last.w + 0.5], pos: add([last.x, last.y, last.z], mul(N, 1.5)),
      quat: qFromBasis(T, N, L), style: { kind: 'rail', color: '#ffd166' }, phys: { mat: 'rail' },
    });
  }

  // ------------------------------------------------------------------ helpers: sample lookup
  const allWN = [...mainWN, ...outerWN, ...innerWN];
  const M = mainWN.length;
  function nearestNode(p) {
    let best = null, bd = 1e9;
    for (let i = 0; i < allWN.length; i++) {
      const n = allWN[i];
      const dx = p.x - n.x, dy = p.y - n.y, dz = p.z - n.z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bd) { bd = d; best = i; }
    }
    return { node: allWN[best], idx: best, dist: Math.sqrt(bd) };
  }
  function frameAtNode(n) {
    return { node: n, T: n.T, N: n.N, L: n.L };
  }
  function mainIndexNear(s) {
    let lo = 0, hi = M - 1;
    while (lo < hi) {
      const md = (lo + hi) >> 1;
      if (mainWN[md].s < s) lo = md + 1; else hi = md;
    }
    // snap to the closer neighbour (s jumps across the split)
    if (lo > 0 && Math.abs(mainWN[lo - 1].s - s) < Math.abs(mainWN[lo].s - s)) lo--;
    return clamp(lo, 0, M - 1);
  }
  function frameAtS(s) {
    const node = mainWN[mainIndexNear(s)];
    return { node, T: node.T, N: node.N, L: node.L };
  }
  // local track coordinates of a world point: relative to the nearest ribbon sample
  function local(p) {
    const nn = nearestNode(p).node;
    const d = sub([p.x, p.y, p.z], [nn.x, nn.y, nn.z]);
    return { s: nn.s, lat: dot(d, nn.L), up: dot(d, nn.N), T: nn.T, N: nn.N, L: nn.L, node: nn };
  }

  // ------------------------------------------------------------------ gates (timing split gates)
  const gateDefs = [];
  {
    // gate #1: after the first sweeper; gate #2: between the hairpin and the finish straight
    for (const gs of [sG1, sG2]) {
      const f = frameAtS(gs);
      const n = f.node;
      const base = [n.x, n.y, n.z];
      const frameQuat = qFromBasis(f.T, f.N, f.L);   // local x = along, y = normal, z = lateral
      gateDefs.push(shutterGateStage(host, {
        base, frameQuat,
        half: [0.12, 0.74, n.w + 0.05],
        closedLocal: [0, 0.12 + 0.74 - 0.04, 0],
        liftLocal: [0, 1, 0], liftDist: 1.3,
        closedDwell: 2.6 + lrng() * 1.0, openDwell: 1.25 + lrng() * 0.4,
        initialDwell: gs === sG1 ? 2.2 + lrng() * 0.6 : null,
        speed: 1.9, behindLocal: [-1, 0, 0], queueLen: 6.4, queueNear: 0.5,
        color: STAGE_THEME.shutter.color, glow: STAGE_THEME.shutter.glow,
      }));
      // stage label next to the gate
      stageLabel(host, {
        pos: [n.x + f.L[0] * (n.w + 1.2) + f.N[0] * 1.4, n.y + f.L[1] * (n.w + 1.2) + f.N[1] * 1.4, n.z + f.L[2] * (n.w + 1.2) + f.N[2] * 1.4],
        text: gs === sG1 ? '타이밍 게이트' : '최종 게이트', sub: 'TIMING SPLIT GATE', color: '#ff8a3d', scale: 0.72,
      });
    }
  }

  // ------------------------------------------------------------------ boost strips (random lanes / lengths per match)
  // A strip: { s0, s1, lat (center lateral offset), halfW, accel, cap }
  const strips = [];
  {
    const addStrip = (sMid, len, lat, halfW, color) => {
      const f = frameAtS(sMid);
      const n = f.node;
      const p = add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, 0.045)));
      strips.push({ s0: sMid - len / 2, s1: sMid + len / 2, lat, halfW, accel: 4.0, cap: 3.4, frame: f, color });
      solids.push({
        t: 'rect', collide: false, pos: p, quat: qFromBasis(mul(f.L, -1), f.T, f.N),
        style: { kind: 'boostStrip', w: halfW * 2, len, color },
      });
    };
    const lanes3 = [-1.15, 0, 1.15], sides = [-1.0, 1.0], sides2 = [-1.3, 0, 1.3];
    // (a) start straight — center lane, between the grid and the first sweeper
    addStrip(17.0, 1.8, 0, 0.85, '#5ee7ff');
    // (b) merge straight after the split — random lane + random length
    addStrip(sB + 4.2 + 3.6 + jit(lrng, 0.8), 2.4 + lrng() * 1.4, lanes3[Math.floor(lrng() * 3) % 3], 0.8, '#8affc1');
    // (c) straight before the hairpin exit / gate #2 — random side
    addStrip(sG2 - 3.2, 2.0 + lrng() * 1.0, sides[Math.floor(lrng() * 2) % 2], 0.78, '#ffd166');
    // (d) finish straight — random lane
    addStrip(finishS - 8.0, 3.0 + lrng() * 1.4, sides2[Math.floor(lrng() * 3) % 3], 0.85, '#ff9de2');
    // (e) final kick strip on the finish straight
    addStrip(finishS - 3.2, 1.8, sides[Math.floor(lrng() * 2) % 2] * 1.2, 0.7, '#b388ff');
  }

  // ------------------------------------------------------------------ inner lane obstacles (fast & bumpy)
  {
    const n = innerWN.length;
    const defs = lrng() < 0.5 ? [0.3, 0.54, 0.76] : [0.28, 0.5, 0.72];
    for (let k = 0; k < defs.length; k++) {
      const i = clamp(Math.round(defs[k] * (n - 1)), 1, n - 2);
      const a = innerWN[i], b = innerWN[i + 1];
      const Traw = [b.x - a.x, b.y - a.y, b.z - a.z];
      const { T, N, L } = basisAt(Traw, a.bank || 0);
      const side = k % 2 ? 1 : -1;
      const pos = add([a.x, a.y, a.z], add(mul(L, side * (LANE_W - 0.42)), mul(N, 0.3)));
      solids.push({
        t: 'sphere', r: 0.26, pos,
        style: { kind: 'bumper', r: 0.26, color: k % 2 ? '#ff5fd2' : '#ffd166' },
        phys: { mat: 'bumper', kick: 1.5, tag: 'bumper' },
      });
    }
    // one low bumper disc tucked against the outer side of the inner lane (leaves a clean corridor)
    const im = clamp(Math.round(0.6 * (n - 1)), 1, n - 2);
    const a = innerWN[im], b = innerWN[im + 1];
    const Traw = [b.x - a.x, b.y - a.y, b.z - a.z];
    const { T, N, L } = basisAt(Traw, a.bank || 0);
    solids.push({
      t: 'cyl', r: 0.24, rTop: 0.2, h: 0.34, pos: add([a.x, a.y, a.z], add(mul(L, -(LANE_W - 0.42)), mul(N, 0.22))), quat: qFromBasis(T, N, L),
      style: { kind: 'bumperDisc', r: 0.24, h: 0.34, color: '#ff8fe0' }, phys: { mat: 'bumper', kick: 1.9, tag: 'bumperDisc' },
    });
  }

  // ------------------------------------------------------------------ labels / portal / start banner
  {
    const mk = (s, lat, text, sub, color, up = 1.6, scale = 0.8) => {
      const f = frameAtS(s), n = f.node;
      const p = add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, up)));
      stageLabel(host, { pos: p, text, sub, color, scale });
    };
    mk(4.0, W_START + 1.4, '출발', 'START GRID', '#5ee7ff', 2.0, 0.82);
    mk(sStartEnd + 3.0, W_MAIN + 1.5, '뱅킹 코너', 'BANKED SWEEPER', '#ffd166', 1.7, 0.74);
    mk(sCorner2 + 3.5, W_MAIN + 1.4, 'S자 시케인', 'S-CHICANE', '#a78bfa', 1.6, 0.74);
    mk(sA + 4.5, LANE_OFF + LANE_W + 1.3, '갈래길', 'INNER FAST · OUTER CLEAN', '#8affc1', 1.7, 0.74);
    mk(sB + 9.0, W_MAIN + 1.5, '부스트 스트립', 'BOOST STRIP', '#8affc1', 1.5, 0.7);
    mk(sB + 4.2 + 8.5 + 5.6 * Math.PI - 2.6, W_MAIN + 1.5, '헤어핀', 'HAIRPIN 180°', '#ff7ad9', 1.6, 0.74);
    mk(finishS - 5.5, W_START + 1.4, '피니시 스트레이트', 'FINISH STRAIGHT', '#ffd166', 1.8, 0.74);
  }
  // finish portal arch on the finish line
  {
    const f = frameAtS(finishS), n = f.node;
    const p = add([n.x, n.y, n.z], mul(f.N, 0.05));
    solids.push({ t: 'portal', collide: false, pos: add(p, mul(f.N, 0.9)), quat: qFromBasis(f.T, f.N, f.L), style: { kind: 'portal', radius: 0.95, color: '#5ee7ff' } });
    // checkered finish bar across the deck
    solids.push({
      t: 'rect', collide: false, pos: add(p, mul(f.N, 0.03)), quat: qFromBasis(mul(f.L, -1), f.T, f.N),
      style: { kind: 'boostStrip', w: W_START * 2, len: 0.55, color: '#ffffff' },
    });
  }

  // ------------------------------------------------------------------ course API
  const topY = yStart + 0.6;
  const botY = yEnd - 0.6;
  const xs = allWN.map((n) => n.x), zs = allWN.map((n) => n.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2, cy = (topY + botY) / 2;
  const wX = maxX - minX + 4.5, wZ = maxZ - minZ + 4.5, wY = topY - botY + 1.5;
  const TILT = 0.92;
  const fitH = wZ * Math.sin(TILT) + wY * Math.cos(TILT) + 2.0;
  const fitW = Math.max(wX + 2.0, fitH * 0.9);

  function nearestSampleIdx(p) { return nearestNode(p).idx; }

  function spawnPointOnMain(s, lat) {
    const f = frameAtS(s), n = f.node;
    return add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, 0.305)));
  }

  const course = {
    id: 'track',
    name: '오비트 그랑프리',
    nameEn: 'Orbit Grand Prix',
    emoji: '🏁',
    gravity: GRAV,
    maxTime: 260,
    maxSpeed: 9.5,
    watchdogTeleport: true, watchdogSec: 10,   // v5: a marble snagged for 10 s without progress is rescued ahead
    pack: { catchUp: 0.34, leaderSlow: 0.50, startGap: 0.010, fullGap: 0.085, leadGap: 0.008, leadFade: 0.03, vmax: 4.2 },
    bounds: { min: [minX - 4.5, botY - 1.8, minZ - 4.5], max: [maxX + 4.5, topY + 2.2, maxZ + 4.5] },
    center: [cx, cy, cz],
    view: { fitW, fitH, center: [cx, cy, cz], tilt: TILT },
    camera: {
      follow(P) {
        const nn = nearestNode(P).node;
        const { T, N } = nn;
        const back = 3.3, up = 2.0, look = 2.4;
        return {
          pos: [P.x - T[0] * back + N[0] * up, P.y - T[1] * back + N[1] * up, P.z - T[2] * back + N[2] * up],
          target: [P.x + T[0] * look + N[0] * 0.2, P.y + T[1] * look + N[1] * 0.2, P.z + T[2] * look + N[2] * 0.2],
        };
      },
      orbit: { target: [cx, cy - 0.5, cz], azimuth: 0.55, elevation: 0.62 },
      top: { pos: [cx, cy, 26], target: [cx, cy, cz] },
    },
    solids,
    track: { ribbons, finishS, yFinish },
    gravityFields: host.gravityFields,
    wormholes: host.wormholes,
    jumpPads: host.jumpPads,
    updaters: host.updaters,
    tickers: host.tickers,
    held(p) {
      for (let i = 0; i < host.heldChecks.length; i++) if (host.heldChecks[i](p)) return true;
      return false;
    },
    spawn(i, n, weight, rng, idle) {
      // grid on the start straight: up to 5 across, rows stacked 0.74–0.85 apart toward the back
      const cols = n <= 3 ? n : n <= 15 ? 3 : 5;
      const latStep = 0.9;
      const rows = Math.ceil(n / cols);
      const spacing = rows > 1 ? Math.min(0.85, 14.2 / (rows - 1)) : 0;
      const slot = slotOrder(course, i, n, rng, idle);
      const row = Math.floor(slot / cols);
      const col = slot % cols;
      const inRow = Math.min(cols, n - row * cols);
      const lat = (col - (inRow - 1) / 2) * latStep;
      const s = 15.5 - row * spacing;
      let pos = spawnPointOnMain(s, lat);
      if (!idle) {
        pos = spawnPointOnMain(s, clamp(lat + (rng() - 0.5) * 0.05, -(W_START - 0.4), W_START - 0.4));
      }
      let vel = [0, 0, 0];
      if (!idle) {
        const f = frameAtS(s);
        const wf = clamp(1 + 0.09 * (weight - 1), 0.8, 1.5);
        const v0 = (0.35 + rng() * 0.55) * wf;
        const lat0 = (rng() - 0.5) * 0.35;
        vel = [f.T[0] * v0 + f.L[0] * lat0, f.T[1] * v0 + f.L[1] * lat0, f.T[2] * v0 + f.L[2] * lat0];
      }
      return { pos, vel };
    },
    forces(ball, h, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      // boost strips: accelerate along the local tangent while inside the strip's lane window
      const nn = nearestNode(p).node;
      const s = nn.s;
      for (let k = 0; k < strips.length; k++) {
        const st = strips[k];
        if (s >= st.s0 && s <= st.s1) {
          const f = st.frame, n = f.node;
          const d = sub([p.x, p.y, p.z], [n.x, n.y, n.z]);
          const lat = dot(d, f.L);
          if (Math.abs(lat - st.lat) <= st.halfW + 0.25) {
            const vd = v.x * f.T[0] + v.y * f.T[1] + v.z * f.T[2];
            if (vd < st.cap) {
              v.x += f.T[0] * st.accel * h; v.y += f.T[1] * st.accel * h; v.z += f.T[2] * st.accel * h;
              ball.boostFlag = true;
              race.stats.boosts++;
            }
          }
        }
      }
    },
    nudge(ball, attempt, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rng = race.rng || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      const desperate = (ball.still || 0) >= 3.0 || (ball.trap || 0) >= 4.0;
      const nn = nearestNode(p).node;
      const { T, N, L } = nn;
      const push = 2.0 + attempt * 0.6;
      v.x += T[0] * push; v.y += T[1] * push - 0.2; v.z += T[2] * push;
      v.x += L[0] * jit(rng, 1.2); v.y += L[1] * jit(rng, 1.2); v.z += L[2] * jit(rng, 1.2);
      if (desperate && attempt >= 3) {
        // drop back onto the same ribbon slightly ahead; at the end of a split lane, drop onto the
        // merge fan instead (main line just past the rejoin)
        let n = nn.rib[Math.min(nn.rib.length - 1, nn.rib.indexOf(nn) + 3)];
        if (nn.rib !== mainPre && nn.rib !== mainPost && n.s >= sB - 0.6) {
          const n0 = Math.max(sB + 1.0, nn.s + 1.2);
          n = frameAtS(Math.min(finishS - 1.5, n0)).node;
        }
        const q = add([n.x, n.y, n.z], mul(n.N, 0.42));
        p.set(q[0], q[1], q[2]);
        v.set(n.T[0] * 1.8, n.T[1] * 1.8, n.T[2] * 1.8);
      }
    },
    rescue(ball, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rnd = (race && race.rng) || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      const nn = nearestNode(p).node;
      const rib = nn.rib;
      let j = clamp(rib.indexOf(nn), 2, Math.max(2, rib.length - 3));
      let n = rib[j];
      if (rib !== mainPre && rib !== mainPost && j >= rib.length - 3) n = frameAtS(Math.min(finishS - 1.5, sB + 1.0)).node;
      const q = add([n.x, n.y, n.z], mul(n.N, 0.45));
      p.set(q[0], q[1], q[2]);
      v.set(n.T[0] * 1.6 + (rnd() - 0.5) * 0.4, n.T[1] * 1.6, n.T[2] * 1.6 + (rnd() - 0.5) * 0.4);
    },
    finish(p) {
      // y descends monotonically along the whole circuit, so crossing the finish y = crossing the line
      return p.y <= yFinish + 0.01;
    },
    progress(p) {
      return clamp((yProg0 - p.y) / (yProg0 - yFinish), 0, 1);
    },
  };
  return course;
}
