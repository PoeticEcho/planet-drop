// Course 4 — 입체 다운힐 그랑프리 v5.1 (3D Downhill Grand Prix) 🎢
// A real 3-D roller-coaster ribbon circuit with a big altitude drop (start ≈ +32 → finish ≈ −22):
//   ① START DIVE   — start grid, then an immediate steep plunge (≈ 25°) for explosive acceleration
//   ② HELIX        — 1.5-turn banked spiral descent (banks up to ~30°, stacked over itself)
//   ③ OVERPASS     — a bridge straight that flies OVER the lower return straight (≈ 17-unit clearance)
//   ④ S-CHICANE    — high-speed banking S-bends while still descending
//   ⑤ SPLIT DUEL   — inner (short, steep, bumpers + timing gate) vs outer (long arc + boost strips)
//   ⑥ WAVE / ROLLER— crest · hump · steep plunge · crest (real gravity, no jumps / teleports)
//   ⑦ FINAL SPRINT — widening steep straight with boost strips → finish portal
// Physics: the ribbon is built from overlapping oriented boxes (deck + two tall guardrails per segment).
// For the renderer the course carries the sampled 3-D centerlines (`course.track`), and course-view.js
// extrudes them into one continuous ribbon mesh with neon guardrails + scrolling speed chevrons.
// Every run is re-modulated by layoutSeed: boost-strip lanes / lengths, gate cadence, inner-lane
// obstacle layout and the finish-straight boost side all change per match.
import { qFromBasis, clamp, lerp } from '../core/qmath.js';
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

// Orientation basis for a ribbon segment: local x = along the track, y = deck normal, z = lateral.
function basisAt(T, bank) {
  const t = norm(T);
  const up = [0, 1, 0];
  const d = dot(t, up);
  const n0 = norm(sub(up, mul(t, d)));
  // rotate n0 around t by `bank` (positive bank tilts the normal toward +lateral = inside of a +turn)
  const l0 = cross(t, n0);
  const c = Math.cos(bank), s = Math.sin(bank);
  const N = norm(add(mul(n0, c), mul(l0, s)));
  const L = norm(cross(t, N));
  return { T: t, N, L };
}

// Layer palettes — 상단 시안 → 중단 바이올렛/골드 → 하단 마젠타/민트
const PAL = {
  cyan: { deck: '#5ee7ff', curb: '#ffd166', rail: '#9ff3ff', chevron: '#bdf6ff' },
  violet: { deck: '#a78bfa', curb: '#ffd166', rail: '#c4b5fd', chevron: '#e2d6ff' },
  gold: { deck: '#ffd166', curb: '#fff6d0', rail: '#ffe08a', chevron: '#fff0b0' },
  magenta: { deck: '#ff5fd2', curb: '#ffffff', rail: '#ffb0ea', chevron: '#ffd3f4' },
  mint: { deck: '#8affc1', curb: '#ffd166', rail: '#8affc1', chevron: '#d6ffec' },
};

export function buildTrackCourse({ layoutSeed = 0 } = {}) {
  const lrng = layoutRng('track', layoutSeed);
  const GRAV = 9.0;
  const BANK_MAX = 0.55;          // ~31.5° max banking
  const W_MAIN = 2.1;             // half width of the standard ribbon
  const W_START = 2.6;            // wide start grid / final sprint
  const LANE_OFF = 2.45;          // split lane center offset from the base line
  const LANE_W = 1.2;             // split lane half width
  const RAIL_H = 4.4;             // invisible catch-fence height (physics); the visible neon rail is 1.5
  const RAIL_T = 0.14;
  const DECK_T = 0.26;

  const host = ensureHost({ solids: [], gravityFields: [], wormholes: [] });
  const solids = host.solids;

  // ------------------------------------------------------------------ 3-D path builder
  // st: { x, y, z, th (heading in xz, radians), s (3-D arc length) }
  // straight/arc take pitch in degrees (positive = descending).
  function makePath(x0, y0, z0, th0) {
    const nodes = [];
    const st = { x: x0, y: y0, z: z0, th: th0, s: 0 };
    const DS = 0.82;
    const api = { nodes, st };
    const push = (w, bank, pitch) => { nodes.push({ x: st.x, y: st.y, z: st.z, th: st.th, s: st.s, w, bank, pitch }); };

    api.straight = (len, p0, p1, w0, w1 = w0) => {
      const n = Math.max(1, Math.round(len / DS));
      const ds = len / n;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        const p = lerp(p0, p1, u) * DEG;
        st.x += Math.cos(st.th) * ds * Math.cos(p);
        st.z += Math.sin(st.th) * ds * Math.cos(p);
        st.y -= ds * Math.sin(p);
        st.s += ds;
        push(lerp(w0, w1, u), 0, lerp(p0, p1, u));
      }
      return api;
    };

    // dTh > 0 = right turn on screen (towards +lateral), R = horizontal radius
    api.arc = (dThDeg, R, p0, p1, w0, w1 = w0, bankMax = 0, bankRampIn = null) => {
      const dTh = dThDeg * DEG;
      const n = Math.max(2, Math.ceil(Math.abs(dTh) / 0.045));
      const sgn = Math.sign(dTh);
      const L0x = -Math.sin(st.th), L0z = Math.cos(st.th);
      const cx = st.x + sgn * R * L0x, cz = st.z + sgn * R * L0z;
      const th0 = st.th, s0 = st.s;
      const pAvg = ((p0 + p1) / 2) * DEG;
      const len = Math.abs(dTh) * R / Math.cos(pAvg);
      const ds = len / n;
      // Banking is ramped in/out along the arc (a rigid deck cannot twist instantly). The ramp is a
      // fixed share of the arc, and the bank is capped so the INSIDE edge still rolls downhill while
      // the ramp is twisting: inner-edge slope = sin(pitch) − w·dbank/ds ≥ 0 (a small −0.01 margin),
      // otherwise slow marbles stall in the trough of a banked ramp.
      const ramp = Math.min(0.45 * len, bankRampIn ?? 30);
      const wIn = Math.max(0.5, Math.min(w0, w1) - 0.14);
      const bMax = Math.min(bankMax, Math.max(0, Math.sin(pAvg) - 0.01) * ramp / wIn);
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        const th = th0 + dTh * (i + 0.5) / n;
        const Lx = -Math.sin(th), Lz = Math.cos(th);
        st.x = cx - sgn * R * Lx; st.z = cz - sgn * R * Lz;
        const p = lerp(p0, p1, u) * DEG;
        st.y -= ds * Math.sin(p);
        st.th = th; st.s = s0 + len * u;
        const dEdge = Math.min(u * len, (1 - u) * len);
        const r = clamp(dEdge / ramp, 0, 1);
        // bank leans the deck normal towards the INSIDE of the turn (sign follows the turn direction)
        push(lerp(w0, w1, u), sgn * bMax * r * r * (3 - 2 * r), lerp(p0, p1, u));
      }
      const thEnd = th0 + dTh;
      st.x = cx - sgn * R * (-Math.sin(thEnd));
      st.z = cz - sgn * R * Math.cos(thEnd);
      st.th = thEnd;
      st.s = s0 + len;
      return api;
    };
    return api;
  }

  // ------------------------------------------------------------------ main circuit (3-D)
  const P = makePath(-37, 32.0, -26, 0);
  const S = {};

  // ① START GRID + START DIVE — 시안 (상단, y ≈ +32 → +18.5)
  P.straight(26, 4.5, 4.5, W_START, W_START);
  S.gridEnd = P.st.s;
  P.straight(12, 4.5, 12.0, W_START, W_START);            // wide dive entry (lets a 100-marble grid fan out)
  P.straight(14, 12.0, 19.0, W_START, W_MAIN);            // gradual funnel over 14 units
  P.straight(10, 19.0, 20.0, W_MAIN);
  P.straight(14, 20.0, 8.0, W_MAIN);                      // crest: bleeds speed before the helix entry
  S.helixStart = P.st.s;

  // ② HELIX BANKING DOWNHILL — 바이올렛 (2.5 turns, R 11, bank up to 30°, 3 stacked levels)
  P.arc(900, 11.0, 5.4, 5.4, W_MAIN, W_MAIN, 0.52, 20);
  S.bridgeStart = P.st.s;

  // ③ OVERPASS BRIDGE — 골드 (flies over the return straight below)
  P.straight(32, 5.4, 3.0, W_MAIN);
  S.bridgeEnd = P.st.s;

  // ④ S-CHICANE — 바이올렛 / 골드 / 바이올렛
  P.arc(-45, 6.0, 3.0, 9.5, W_MAIN, W_MAIN, 0.5, 3.0);
  S.chicA = P.st.s;
  P.arc(90, 5.5, 9.5, 8.5, W_MAIN, W_MAIN, 0.5, 3.0);
  S.chicB = P.st.s;
  P.arc(-45, 6.0, 8.5, 8.0, W_MAIN, W_MAIN, 0.5, 3.0);
  S.chicEnd = P.st.s;

  // ⑤ SPLIT DUEL DOWNHILL — widen fan, then the two lanes share the 90° base arc (R 12)
  P.straight(4.0, 8.0, 8.0, W_MAIN, LANE_OFF + LANE_W);
  const A = { ...P.st };
  const sA = A.s;
  P.arc(-90, 12.0, 8.0, 11.0, LANE_OFF + LANE_W, LANE_OFF + LANE_W);
  const B = { ...P.st };
  const sB = B.s;
  P.straight(4.2, 11.0, 9.5, LANE_OFF + LANE_W, W_MAIN);
  P.straight(2.5, 9.5, 9.5, W_MAIN);
  P.arc(-90, 8.5, 9.5, 8.5, W_MAIN, W_MAIN, 0.45, 6.0);       // → heading east along the south lane
  S.waveStart = P.st.s;

  // ⑥ WAVE / ROLLER — 마젠타 (crest · flat roll · steep plunge · crest)
  P.straight(6, 8.5, 3.5, W_MAIN);
  P.straight(3, 3.5, 3.5, W_MAIN);
  S.waveDip = P.st.s;
  P.straight(4, 3.5, 14.0, W_MAIN);
  P.straight(8, 14.0, 11.5, W_MAIN);
  P.straight(5, 11.5, 4.5, W_MAIN);
  S.waveEnd = P.st.s;

  // ⑦ UNDER-PASS + NORTH RETURN — 민트 (passes under the overpass bridge, then turns west)
  P.straight(3, 4.5, 4.25, W_MAIN);
  P.arc(-90, 11.0, 4.25, 3.75, W_MAIN, W_MAIN, 0.45, 6.0);    // → heading north (wide, gentle corner)
  S.connStart = P.st.s;
  P.straight(24, 3.75, 3.25, W_MAIN);                          // under the bridge
  P.arc(-90, 9.0, 3.25, 3.0, W_MAIN, W_MAIN, 0.45, 6.0);       // → heading west
  S.finalStart = P.st.s;

  // ⑧ FINAL SPRINT — 민트 → 골드 (steep, wide, boost strips)
  P.straight(10, 3.25, 9.0, W_MAIN, W_START);
  P.straight(24, 9.0, 14.5, W_START, W_START);
  const END = { ...P.st };
  const finishS = END.s - 1.6;

  const mainNodes = P.nodes;
  // y lookup along the main line (monotonic except the tiny roller hump)
  function yAtMainS(s) {
    let lo = 0, hi = mainNodes.length - 1;
    if (s <= mainNodes[0].s) return mainNodes[0].y;
    if (s >= mainNodes[hi].s) return mainNodes[hi].y;
    while (lo < hi - 1) { const md = (lo + hi) >> 1; if (mainNodes[md].s < s) lo = md; else hi = md; }
    const a = mainNodes[lo], b = mainNodes[hi];
    return lerp(a.y, b.y, (s - a.s) / Math.max(1e-6, b.s - a.s));
  }
  const yStart = mainNodes[0].y;
  const yFinish = yAtMainS(finishS);
  const yProg0 = yAtMainS(20.0);
  const finNode = mainNodes.reduce((b, n) => (Math.abs(n.s - finishS) < Math.abs(b.s - finishS) ? n : b), mainNodes[0]);
  const finishPos = [finNode.x, finNode.y, finNode.z];

  // ------------------------------------------------------------------ split lanes (inner / outer)
  // concentric with the base 90° arc (R 12): inner = 12 − LANE_OFF (short & steep), outer = 12 + LANE_OFF
  const laneOuter = [];
  const laneInner = [];
  {
    const dTh = -90 * DEG;
    const sg = Math.sign(dTh);
    const L0 = [-Math.sin(A.th), Math.cos(A.th)];
    const CB = [A.x + sg * 12.0 * L0[0], A.z + sg * 12.0 * L0[1]];
    const makeLane = (store, R) => {
      const n = Math.max(2, Math.ceil(Math.abs(dTh) / 0.042));
      const len = Math.abs(dTh) * R;
      const ramp = 0.45 * len;
      const sinP = (A.y - B.y) / Math.max(1, len);
      const bank = Math.min(clamp(sg * 5.6 / R, -BANK_MAX, BANK_MAX),
        Math.max(0, sinP - 0.01) * ramp / (LANE_W - 0.14));
      // n+1 nodes: f = 0 and f = 1 lie exactly on the split cross-sections so the lane decks
      // join the widen fan / merge fan flush (no crack a marble can snag in)
      for (let i = 0; i <= n; i++) {
        const f = i / n;
        const th = A.th + dTh * f;
        const L = [-Math.sin(th), Math.cos(th)];
        const x = CB[0] - sg * R * L[0], z = CB[1] - sg * R * L[1];
        const bankR = clamp(Math.min(f, 1 - f) * len / ramp, 0, 1);
        store.push({
          x, y: lerp(A.y, B.y, f), z, th, s: lerp(sA, sB, f), w: LANE_W,
          bank: bank * bankR * bankR * (3 - 2 * bankR), f,
        });
      }
    };
    makeLane(laneOuter, 12.0 + LANE_OFF);
    makeLane(laneInner, 12.0 - LANE_OFF);
  }

  // ------------------------------------------------------------------ ribbon emission (physics + render list)
  const ribbons = [];    // { nodes: [...worldNodes], deckColor, curb, railColor, chevron }
  function worldNodes(list) {
    return list.map((n) => ({ x: n.x, y: n.y, z: n.z, th: n.th, w: n.w, bank: n.bank || 0, s: n.s, T: null, N: null, L: null }));
  }

  // Static geometry is baked into compound bodies of ~11 units of track: cannon's collision matrix
  // is O(bodies²) per sub-step, and 1000+ single-box bodies (v5 had 399) would eat ~0.7 s of CPU
  // per simulated second — this keeps the 3-D circuit at full 2× pace with ~130 bodies.
  function pushChunked(boxes, mat, maxSpan) {
    let i = 0;
    while (i < boxes.length) {
      const shapes = [];
      let span = 0, prev = null;
      while (i < boxes.length) {
        const b = boxes[i];
        const step = prev ? Math.hypot(b.pos[0] - prev.pos[0], b.pos[1] - prev.pos[1], b.pos[2] - prev.pos[2]) : 0;
        if (prev && span + step > maxSpan) break;
        span += step;
        shapes.push({ t: 'box', half: b.half, shapePos: b.pos, shapeQuat: b.quat });
        prev = b; i++;
      }
      solids.push({
        t: 'compound', pos: [0, 0, 0], quat: [0, 0, 0, 1], shapes,
        style: { kind: 'hidden', chunk: shapes.length }, phys: { mat },
      });
    }
  }

  function emitRibbon(wn, pal, { railSides = [-1, 1] } = {}) {
    for (let i = 0; i < wn.length; i++) {
      const a = wn[Math.max(0, i - 1)], b = wn[Math.min(wn.length - 1, i + 1)];
      const f = basisAt([b.x - a.x, b.y - a.y, b.z - a.z], wn[i].bank || 0);
      wn[i].T = f.T; wn[i].N = f.N; wn[i].L = f.L; wn[i].rib = wn;
    }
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
    for (let k = 0; k < segs.length; k++) {
      const p = segs[Math.max(0, k - 1)], n = segs[Math.min(segs.length - 1, k + 1)];
      const span = p.len + n.len;
      segs[k].kappa = span > 1e-4 ? Math.acos(clamp(dot(p.T, n.T), -1, 1)) / span : 0;
    }
    let i = 0;
    const deckBoxes = [];
    const railBoxes = [];
    while (i < segs.length) {
      const g = segs[i];
      const straightRun = i + 1 < segs.length && dot(segs[i + 1].T, g.T) > 0.99997 && Math.abs(segs[i + 1].w - g.w) < 0.004;
      const maxTurn = straightRun ? 0.10 : 0.12, maxLen = straightRun ? 7.0 : 2.3;
      let j = i + 1;
      let kmax = g.kappa;
      while (j < segs.length) {
        const s = segs[j];
        if (Math.abs(s.w - g.w) > 0.004) break;
        if (Math.acos(clamp(dot(s.T, g.T), -1, 1)) > maxTurn) break;
        // one rigid deck box cannot twist: stop the group as soon as the bank differs by > ~2°
        // (otherwise a banked ramp opens a wedge gap at the box edge a marble could fall into)
        if (Math.abs(dot(s.N, g.N)) < 0.9990) break;
        if (Math.abs(s.bank - g.bank) > 0.04) break;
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
      const hl = total * 0.5 * (kmax > 1e-3 ? 1 + (w + RAIL_T + 0.2) * kmax : 1.03);
      const quat = qFromBasis(T, N, L);
      const deckPos = add(mid, mul(N, -DECK_T / 2));
      deckBoxes.push({
        half: [hl, DECK_T / 2, w + 0.16], pos: deckPos, quat,
      });
      // invisible catch-roof: with 60–100 marbles squeezing through a banked corner, cannon's contact
      // solve can pop a marble several units straight up — the roof (same glass “catch fence” idea,
      // closed overhead) drops it back onto its own deck instead of out of the world
      railBoxes.push({
        half: [hl, 0.08, w + 0.16], pos: add(mid, mul(N, RAIL_H - 0.06)), quat,
      });
      i = j;
    }
    // guard rails: coarser chords than the deck (a wall needs no deck-level tessellation) — a chord
    // may span several deck groups while the turn and the banking stay small, which keeps the
    // static body count (and cannon's O(n²) collision matrix) low.
    if (railSides.length) {
      for (const sd of railSides) {
        let i = 0;
        while (i < wn.length - 1) {
          let j = i + 1;
          while (j < wn.length - 1) {
            const nj = wn[j + 1];
            const chord = Math.hypot(nj.x - wn[i].x, nj.y - wn[i].y, nj.z - wn[i].z);
            if (chord > 3.2) break;
            if (Math.abs(nj.bank - wn[i].bank) > 0.05) break;
            if (Math.acos(clamp(dot(nj.T, wn[i].T), -1, 1)) > 0.13) break;
            if (Math.abs(nj.w - wn[i].w) > 0.004) break;
            j++;
          }
          const nA = wn[i], nB = wn[j];
          // vertical catch-fence walls anchored on the (banked) deck edges: on a banked turn the
          // old bank-perpendicular inner rail leaned away from the track and its normal kicked
          // marbles upward; a vertical wall always pushes sideways only.
          const pA = [nA.x + nA.L[0] * sd * nA.w, nA.y + nA.L[1] * sd * nA.w, nA.z + nA.L[2] * sd * nA.w];
          const pB = [nB.x + nB.L[0] * sd * nB.w, nB.y + nB.L[1] * sd * nB.w, nB.z + nB.L[2] * sd * nB.w];
          const rt = sub(pB, pA); const rlen = Math.hypot(rt[0], rt[1], rt[2]);
          if (rlen > 1e-4) {
            const T = mul(rt, 1 / rlen);
            const upv = [0, 1, 0];
            const Nu = norm(sub(upv, mul(T, dot(T, upv))));
            const Lu = cross(T, Nu);
            railBoxes.push({
              half: [rlen * 0.5 * 1.04, RAIL_H / 2, RAIL_T],
              pos: add(mul(add(pA, pB), 0.5), mul(Nu, RAIL_H / 2 - 0.06)),
              quat: qFromBasis(T, Nu, Lu),
            });
          }
          i = j;
        }
      }
    }
    pushChunked(deckBoxes, 'surface', 11);
    pushChunked(railBoxes, 'rail', 13);
    ribbons.push({ nodes: wn, deckColor: pal.deck, curb: pal.curb, railColor: pal.rail, chevron: pal.chevron, deckCount: deckBoxes.length, railCount: railBoxes.length });
  }

  // slice helper: nodes with s in [s0, s1] (inclusive ends)
  function sliceByS(s0, s1) {
    const out = [];
    for (const n of mainNodes) if (n.s >= s0 - 1e-6 && n.s <= s1 + 1e-6) out.push(n);
    return out;
  }
  const boundaryNode = (s) => {
    // nearest existing main node at the boundary so consecutive slices share their seam node
    let best = mainNodes[0], bd = 1e9;
    for (const n of mainNodes) { const d = Math.abs(n.s - s); if (d < bd) { bd = d; best = n; } }
    return best.s;
  };

  // main line slices (one ribbon per stage / layer colour)
  const bGrid = boundaryNode(S.gridEnd);
  const bHelix = boundaryNode(S.helixStart);
  const bBridge = boundaryNode(S.bridgeStart);
  const bChicA = boundaryNode(S.chicA);
  const bChicB = boundaryNode(S.chicB);
  const bChicEnd = boundaryNode(S.chicEnd);
  const bWave = boundaryNode(S.waveStart);
  const bWaveEnd = boundaryNode(S.waveEnd);
  const bFinal = boundaryNode(S.finalStart);

  const preEnd = boundaryNode(sA);
  const postStart = boundaryNode(sB);

  const partGrid = worldNodes(sliceByS(0, bGrid));
  const partDive = worldNodes(sliceByS(bGrid, bHelix));
  const partHelix = worldNodes(sliceByS(bHelix, bBridge));
  const partBridge = worldNodes(sliceByS(bBridge, bChicA));
  const partChicA = worldNodes(sliceByS(bChicA, bChicB));
  const partChicB = worldNodes(sliceByS(bChicB, bChicEnd));
  const partFan = worldNodes(sliceByS(bChicEnd, preEnd));
  const partMerge = worldNodes(sliceByS(postStart, bWave));
  const partWave = worldNodes(sliceByS(bWave, bWaveEnd));
  const partConn = worldNodes(sliceByS(bWaveEnd, bFinal));
  const partFinal = worldNodes(sliceByS(bFinal, mainNodes[mainNodes.length - 1].s + 1));

  emitRibbon(partGrid, PAL.cyan);
  emitRibbon(partDive, PAL.cyan);
  emitRibbon(partHelix, PAL.violet);
  emitRibbon(partBridge, PAL.gold);
  emitRibbon(partChicA, PAL.violet);
  emitRibbon(partChicB, PAL.gold);
  emitRibbon(partFan, PAL.violet);
  emitRibbon(partMerge, PAL.mint);
  emitRibbon(partWave, PAL.magenta);
  emitRibbon(partConn, PAL.mint);
  emitRibbon(partFinal, PAL.gold);

  const outerWN = worldNodes(laneOuter);
  const innerWN = worldNodes(laneInner);
  // the split turns LEFT (dTheta<0), so +L is the OUTER side of the outer lane and the island
  // side of the inner lane: rail the outside of each lane + the island face.
  emitRibbon(outerWN, PAL.magenta, { railSides: [1] });
  emitRibbon(innerWN, PAL.mint, { railSides: [-1] });

  const mainWN = [...partGrid, ...partDive, ...partHelix, ...partBridge, ...partChicA, ...partChicB, ...partFan, ...partMerge, ...partWave, ...partConn, ...partFinal];
  const allWN = [...mainWN, ...outerWN, ...innerWN];
  const M = mainWN.length;

  // center island along the base arc between the two lanes (visible block divider)
  {
    const seg = sliceByS(preEnd, postStart);
    const islandHalf = LANE_OFF - LANE_W + 0.05;
    // V-shaped splitter nose first: two angled blades from the centre tip at A out to the
    // island’s front corners 1.2 units downstream, so marbles arriving anywhere in the middle
    // are deflected smoothly into one of the two lanes (the block itself starts after the V).
    const nfIdx = Math.max(1, seg.findIndex((n) => n.s >= sA + 1.2));
    const nfI = nfIdx < 0 ? seg.length - 1 : nfIdx;
    const n0 = seg[0], nf = seg[nfI];
    {
      const p0 = [n0.x, n0.y, n0.z];
      const pc = [nf.x, nf.y, nf.z];
      const fc = basisAt(sub(pc, p0), 0);
      for (const sd of [-1, 1]) {
        const tip = add(p0, mul(fc.N, 0.48));
        const corner = add(add(pc, mul(fc.L, sd * (islandHalf + 0.04))), mul(fc.N, 0.48));
        const d = sub(corner, tip); const len = Math.hypot(...d);
        const f = basisAt(d, 0);
        solids.push({
          t: 'box', half: [len / 2, 0.5, 0.12], pos: mul(add(tip, corner), 0.5), quat: qFromBasis(f.T, f.N, f.L),
          style: { kind: 'island', color: '#ffd166' }, phys: { mat: 'rail' },
        });
      }
    }
    const islandBoxes = [];
    // solid wedge nose: the island grows from a 0.24 tip at A to the full island width over the first
    // 1.2 units, so there is no hole between the two lanes a fast marble could drop into
    for (let i = 0; i < nfI; i++) {
      const a = seg[i], b = seg[i + 1];
      const pa = [a.x, a.y, a.z], pb = [b.x, b.y, b.z];
      const Traw = sub(pb, pa); const len = Math.hypot(...Traw); if (len < 1e-4) continue;
      const { T, N, L } = basisAt(Traw, (a.bank + b.bank) / 2);
      const u = clamp((b.s - sA) / Math.max(0.4, nf.s - sA), 0, 1);
      const hw = lerp(0.24, islandHalf, u);
      const mid = mul(add(pa, pb), 0.5);
      islandBoxes.push({
        half: [len * 0.58, 0.55, hw], pos: add(mid, mul(N, 0.55 - 0.1)), quat: qFromBasis(T, N, L),
        style: { kind: 'island', color: '#ffd166' },
      });
    }
    for (let i = nfI; i < seg.length - 1; i++) {
      const a = seg[i], b = seg[i + 1];
      const pa = [a.x, a.y, a.z], pb = [b.x, b.y, b.z];
      const Traw = sub(pb, pa); const len = Math.hypot(...Traw); if (len < 1e-4) continue;
      const { T, N, L } = basisAt(Traw, (a.bank + b.bank) / 2);
      const mid = mul(add(pa, pb), 0.5);
      islandBoxes.push({
        half: [len * 0.56, 0.55, islandHalf], pos: add(mid, mul(N, 0.55 - 0.1)), quat: qFromBasis(T, N, L),
        style: { kind: 'island', color: '#ffd166' },
      });
    }
    // visual island solids (course-view draws each box) + one compact compound for physics
    for (const b of islandBoxes) solids.push({ t: 'box', collide: false, half: b.half, pos: b.pos, quat: b.quat, style: b.style });
    pushChunked(islandBoxes, 'rail', 14);
  }

  // start-line back wall (keeps a 100-marble grid from being squeezed off the back edge)
  {
    const n0 = partGrid[0], n1 = partGrid[2];
    const f = basisAt([n1.x - n0.x, n1.y - n0.y, n1.z - n0.z], 0);
    solids.push({
      t: 'box', half: [0.16, 1.1, n0.w + 0.45], pos: add(add([n0.x, n0.y, n0.z], mul(f.T, -0.45)), mul(f.N, 0.95)),
      quat: qFromBasis(f.T, f.N, f.L), style: { kind: 'hidden' }, phys: { mat: 'rail' },
    });
  }

  // end wall behind the finish line
  {
    const last = mainWN[mainWN.length - 1];
    const prev = mainWN[mainWN.length - 3];
    const Traw = [last.x - prev.x, last.y - prev.y, last.z - prev.z];
    const { T, N, L } = basisAt(Traw, 0);
    solids.push({
      t: 'box', half: [0.14, 1.6, last.w + 0.5], pos: add([last.x, last.y, last.z], mul(N, 1.5)),
      quat: qFromBasis(T, N, L), style: { kind: 'rail', color: '#ffd166' }, phys: { mat: 'rail' },
    });
  }

  // ------------------------------------------------------------------ helpers: sample lookup
  function nearestNode(p) {
    let best = null, bi = 0, bd = 1e9;
    for (let i = 0; i < allWN.length; i++) {
      const n = allWN[i];
      const dx = p.x - n.x, dy = p.y - n.y, dz = p.z - n.z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bd) { bd = d; best = n; bi = i; }
    }
    return { node: best, idx: bi, dist: Math.sqrt(bd) };
  }
  function mainIndexNear(s) {
    let lo = 0, hi = M - 1;
    while (lo < hi) {
      const md = (lo + hi) >> 1;
      if (mainWN[md].s < s) lo = md + 1; else hi = md;
    }
    if (lo > 0 && Math.abs(mainWN[lo - 1].s - s) < Math.abs(mainWN[lo].s - s)) lo--;
    return clamp(lo, 0, M - 1);
  }
  function frameAtS(s) {
    const node = mainWN[mainIndexNear(s)];
    return { node, T: node.T, N: node.N, L: node.L };
  }
  // nearest node on the main list by s (respecting the lane jump across [sA, sB])
  function mainNodeAfter(s) {
    // first main node with node.s >= s and (node.s < sA || node.s > sB - 1) — skips the lane gap
    let best = null;
    for (const n of mainWN) if (n.s >= s - 1e-6 && !(n.s >= sA && n.s < sB - 1e-6)) { best = n; break; }
    return best || mainWN[mainWN.length - 1];
  }

  // ------------------------------------------------------------------ gates (timing split gates)
  // #1: on the overpass bridge (main line) · #2: on the inner split lane (short steep route)
  const gateDefs = [];
  {
    // gate #1 — bridge straight (main line, ~6 units after the bridge begins: flat-ish after the helix)
    {
      const gs = bBridge + 9.0;
      const f = frameAtS(gs);
      const n = f.node;
      gateDefs.push(shutterGateStage(host, {
        base: [n.x, n.y, n.z],
        frameQuat: qFromBasis(f.T, f.N, f.L),
        half: [0.12, 0.74, n.w + 0.05],
        closedLocal: [0, 0.12 + 0.74 - 0.04, 0],
        liftLocal: [0, 1, 0], liftDist: 1.3,
        closedDwell: 2.4 + lrng() * 1.0, openDwell: 1.25 + lrng() * 0.4,
        initialDwell: 2.2 + lrng() * 0.6,
        speed: 1.9, behindLocal: [-1, 0, 0], queueLen: 6.4, queueNear: 0.5,
        color: STAGE_THEME.shutter.color, glow: STAGE_THEME.shutter.glow,
      }));
      stageLabel(host, {
        pos: add([n.x, n.y, n.z], add(mul(f.L, n.w + 1.3), mul(f.N, 1.5))),
        text: '타이밍 게이트', sub: 'TIMING SPLIT GATE', color: '#ff8a3d', scale: 0.72,
      });
    }
    // gate #2 — inner lane of the split (dives with a timed door)
    {
      const i = Math.round(innerWN.length * (0.40 + lrng() * 0.06));
      const n = innerWN[clamp(i, 2, innerWN.length - 3)];
      gateDefs.push(shutterGateStage(host, {
        base: [n.x, n.y, n.z],
        frameQuat: qFromBasis(n.T, n.N, n.L),
        half: [0.12, 0.74, LANE_W + 0.05],
        closedLocal: [0, 0.12 + 0.74 - 0.04, 0],
        liftLocal: [0, 1, 0], liftDist: 1.3,
        closedDwell: 2.0 + lrng() * 0.8, openDwell: 1.35 + lrng() * 0.35,
        initialDwell: 1.6 + lrng() * 0.6,
        speed: 1.9, behindLocal: [-1, 0, 0], queueLen: 6.0, queueNear: 0.5,
        color: STAGE_THEME.shutter.color, glow: STAGE_THEME.shutter.glow,
      }));
      stageLabel(host, {
        pos: add(add([n.x, n.y, n.z], mul(n.L, -(LANE_W + 1.15))), mul(n.N, 1.5)),
        text: '인코스 게이트', sub: 'INNER TIMING GATE', color: '#ff8a3d', scale: 0.66,
      });
    }
  }

  // ------------------------------------------------------------------ boost strips (random lanes / lengths per match)
  // A strip: { s0, s1, lat, halfW, accel, cap, frame } — frame = node frame at the strip centre
  const strips = [];
  const STRIP_ACCEL = 7.0, STRIP_CAP = 14.0;
  function addStripOnMain(sMid, len, lat, halfW, color, accel = STRIP_ACCEL, cap = STRIP_CAP) {
    const f = frameAtS(sMid);
    pushStrip(f, len, lat, halfW, color, sMid, sMid, accel, cap);
  }
  function pushStrip(f, len, lat, halfW, color, s0, s1, accel = STRIP_ACCEL, cap = STRIP_CAP) {
    const n = f.node;
    const p = add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, 0.05)));
    // fast per-strip test in the strip's own frame (no nearest-node scan per sub-step)
    strips.push({ s0, s1, lat, halfW, accel, cap, frame: f, color, center: [n.x, n.y, n.z], halfLen: len / 2 + 0.35 });
    solids.push({
      t: 'rect', collide: false, pos: p, quat: qFromBasis(mul(f.L, -1), f.T, f.N),
      style: { kind: 'boostStrip', w: halfW * 2, len, color },
    });
  }
  function addStripOnLane(wn, fMid, len, lat, halfW, color) {
    const i = clamp(Math.round(fMid * (wn.length - 1)), 2, wn.length - 3);
    const n = wn[i];
    const f = { node: n, T: n.T, N: n.N, L: n.L };
    pushStrip(f, len, lat, halfW, color, n.s - len / 2, n.s + len / 2);
  }
  {
    const lanes3 = [-1.2, 0, 1.2], sides = [-1.0, 1.0], sides2 = [-1.4, 0, 1.4];
    // (a) start grid — centre lane, gentle launch pad only (a strong strip here would fire marbles
    //     into the rows ahead and pop the 100-marble grid over the rails)
    addStripOnMain(18.5, 2.0, 0, 0.9, '#5ee7ff', 2.4, 3.8);
    // (b) start dive — random lane on the plunge, long strip
    addStripOnMain(S.gridEnd + 18.0 + lrng() * 6.0, 5.0 + lrng() * 2.0, lanes3[Math.floor(lrng() * 3) % 3], 0.85, '#9ff3ff');
    // (c) overpass bridge — random side, random length
    addStripOnMain(bBridge + 18.0 + jit(lrng, 2.0), 3.6 + lrng() * 1.6, sides[Math.floor(lrng() * 2) % 2] * 1.0, 0.8, '#ffe08a');
    // (d) outer split lane — boost strips (two windows, random lengths)
    addStripOnLane(outerWN, 0.34 + lrng() * 0.06, 4.2 + lrng() * 1.2, 0, 0.86, '#ffb0ea');
    addStripOnLane(outerWN, 0.66 + lrng() * 0.06, 4.0 + lrng() * 1.2, 0, 0.86, '#ffb0ea');
    // (e) wave plunge — random lane
    addStripOnMain(S.waveDip + 10.5 + lrng() * 2.5, 4.5 + lrng() * 1.5, lanes3[Math.floor(lrng() * 3) % 3], 0.85, '#ffb0ea');
    // (f) final sprint — random lane, long strip
    addStripOnMain(finishS - 16.0, 5.0 + lrng() * 1.5, sides2[Math.floor(lrng() * 3) % 3], 0.9, '#8affc1');
    // (g) final kick strip just before the line
    addStripOnMain(finishS - 7.0, 4.0, sides[Math.floor(lrng() * 2) % 2] * 1.3, 0.85, '#ffe08a');
  }

  // ------------------------------------------------------------------ inner lane obstacles (fast & bumpy)
  {
    const n = innerWN.length;
    const defs = lrng() < 0.5 ? [0.18, 0.72, 0.86] : [0.2, 0.7, 0.84];
    for (let k = 0; k < defs.length; k++) {
      const i = clamp(Math.round(defs[k] * (n - 1)), 1, n - 2);
      const a = innerWN[i], b = innerWN[i + 1];
      const Traw = [b.x - a.x, b.y - a.y, b.z - a.z];
      const { T, N, L } = basisAt(Traw, a.bank || 0);
      const side = k % 2 ? 1 : -1;
      const pos = add([a.x, a.y, a.z], add(mul(L, side * (LANE_W - 0.44)), mul(N, 0.3)));
      solids.push({
        t: 'sphere', r: 0.26, pos,
        style: { kind: 'bumper', r: 0.26, color: k % 2 ? '#ff5fd2' : '#ffd166' },
        phys: { mat: 'bumper', kick: 1.6, tag: 'bumper' },
      });
    }
    // one low bumper disc tucked against the side of the inner lane (leaves a clean corridor)
    const im = clamp(Math.round(0.62 * (n - 1)), 1, n - 2);
    const a = innerWN[im], b = innerWN[im + 1];
    const Traw = [b.x - a.x, b.y - a.y, b.z - a.z];
    const { T, N, L } = basisAt(Traw, a.bank || 0);
    solids.push({
      t: 'cyl', r: 0.24, rTop: 0.2, h: 0.34, pos: add([a.x, a.y, a.z], add(mul(L, -(LANE_W - 0.44)), mul(N, 0.22))), quat: qFromBasis(T, N, L),
      style: { kind: 'bumperDisc', r: 0.24, h: 0.34, color: '#ff8fe0' }, phys: { mat: 'bumper', kick: 1.9, tag: 'bumperDisc' },
    });
  }

  // ------------------------------------------------------------------ labels / portal / checkered finish
  {
    const mk = (s, lat, text, sub, color, up = 1.9, scale = 0.8) => {
      const f = frameAtS(s), n = f.node;
      const p = add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, up)));
      stageLabel(host, { pos: p, text, sub, color, scale });
    };
    mk(3.0, W_START + 1.5, '출발 · 고도 +32', 'START GRID · LAYER 1', '#5ee7ff', 2.2, 0.82);
    mk(S.gridEnd + 16.0, W_MAIN + 1.6, '스타트 다이브', 'START DIVE · 25°', '#5ee7ff', 1.8, 0.74);
    mk(S.helixStart + 14.0, -(W_MAIN + 2.0), '나선 뱅킹 다운힐', 'HELIX BANKING · 1.5 TURN', '#c4b5fd', 2.0, 0.76);
    mk(S.bridgeStart + 15.0, W_MAIN + 1.6, '고가 오버패스', 'OVERPASS · LAYER 2', '#ffe08a', 1.8, 0.76);
    mk(S.bridgeEnd + 5.0, -(W_MAIN + 1.7), 'S자 고속 시케인', 'S-CHICANE', '#c4b5fd', 1.7, 0.74);
    mk(sA + 3.0, LANE_OFF + LANE_W + 1.4, '갈림길 다운힐', 'INNER STEEP · OUTER BOOST', '#8affc1', 1.8, 0.74);
    mk(S.waveStart + 12.0, W_MAIN + 1.6, '웨이브 롤러', 'WAVE ROLLER · LAYER 3', '#ffb0ea', 1.7, 0.74);
    mk(S.connStart + 12.0, W_MAIN + 1.6, '언더패스 환류', 'UNDER THE BRIDGE', '#8affc1', 1.7, 0.7);
    mk(S.finalStart + 6.0, W_START + 1.5, '파이널 스프린트', 'FINAL SPRINT', '#ffe08a', 1.9, 0.76);
  }
  // finish portal arch + checkered finish bar
  {
    const f = frameAtS(finishS), n = f.node;
    const p = add([n.x, n.y, n.z], mul(f.N, 0.05));
    solids.push({ t: 'portal', collide: false, pos: add(p, mul(f.N, 0.9)), quat: qFromBasis(f.T, f.N, f.L), style: { kind: 'portal', radius: 0.95, color: '#5ee7ff' } });
    solids.push({
      t: 'rect', collide: false, pos: add(p, mul(f.N, 0.03)), quat: qFromBasis(mul(f.L, -1), f.T, f.N),
      style: { kind: 'boostStrip', w: W_START * 2, len: 0.55, color: '#ffffff' },
    });
  }

  // ------------------------------------------------------------------ camera / view fit (3/4 oblique)
  const xs = allWN.map((n) => n.x), zs = allWN.map((n) => n.z), ys = allWN.map((n) => n.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const topY = Math.max(...ys) + 0.8, botY = Math.min(...ys) - 0.8;
  const TILT = 0.70;      // elevation from the horizontal (rad) — 3/4 oblique, not a flat top view
  const AZIM = 0.40;      // camera azimuth offset (rad)
  // project the whole circuit onto the screen plane of a camera at (az, tilt) → fit box + centre
  function viewFit(az, tilt) {
    const camDir = [Math.sin(az) * Math.cos(tilt), Math.sin(tilt), Math.cos(az) * Math.cos(tilt)];
    const scrR = norm(cross([0, 1, 0], camDir));
    const scrU = norm(cross(camDir, scrR));
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const n of allWN) {
      const u = n.x * scrR[0] + n.y * scrR[1] + n.z * scrR[2];
      const v = n.x * scrU[0] + n.y * scrU[1] + n.z * scrU[2];
      if (u < a0) a0 = u; if (u > a1) a1 = u; if (v < b0) b0 = v; if (v > b1) b1 = v;
    }
    const cu = (a0 + a1) / 2, cv = (b0 + b1) / 2;
    return {
      fitW: (a1 - a0) + 3.0, fitH: (b1 - b0) + 2.0,
      center: [scrR[0] * cu + scrU[0] * cv, scrR[1] * cu + scrU[1] * cv, scrR[2] * cu + scrU[2] * cv],
    };
  }
  const landFit = viewFit(AZIM, TILT);
  // portrait phones: the circuit is much wider than tall — swing the camera 90° around so its long
  // axis runs down the phone screen (fills the portrait frame instead of a thin band)
  const P_AZIM = AZIM + Math.PI / 2, P_TILT = 0.66;
  const portFit = viewFit(P_AZIM, P_TILT);
  const fitW = landFit.fitW, fitH = landFit.fitH;
  const cx = landFit.center[0], cy = landFit.center[1], cz = landFit.center[2];

  function spawnPointOnMain(s, lat) {
    const f = frameAtS(s), n = f.node;
    return add([n.x, n.y, n.z], add(mul(f.L, lat), mul(f.N, 0.305)));
  }

  // ------------------------------------------------------------------ course API
  const course = {
    id: 'track',
    name: '오비트 그랑프리',
    nameEn: 'Orbit Grand Prix',
    emoji: '🏁',
    gravity: GRAV,
    maxTime: 260,
    maxSpeed: 14.2,
    // v5.1 downhill tuning: lighter ball damping + slightly lower roll friction so the long drops actually
    // build speed (identical for every marble — fairness untouched)
    ballPhysics: { linearDamping: 0.006, angularDamping: 0.15 },
    contact: { surfaceFriction: 0.05 },
    solverIterations: 14,           // dense 100-marble packs at speed: more iterations → no pop-outs
    watchdogTeleport: true, watchdogSec: 10,
    pack: { catchUp: 0.30, leaderSlow: 0.52, startGap: 0.010, fullGap: 0.085, leadGap: 0.008, leadFade: 0.03, vmax: 12.5 },
    // the ceiling is generous: a hard 100-marble squeeze can pop a marble a few units straight up
    // in cannon; if it drops back into the ribbon corridor that is a harmless hop, not an escape
    bounds: { min: [minX - 5, botY - 2.5, minZ - 5], max: [maxX + 5, topY + 9.0, maxZ + 5] },
    center: [cx, cy, cz],
    view: {
      fitW, fitH, center: [cx, cy, cz], tilt: TILT, azimuth: AZIM,
      fog: 0.0022,      // the 3-D circuit is ~10× larger than the flat courses: thin the scene fog
      portrait: { fitW: portFit.fitW, fitH: portFit.fitH, center: portFit.center, tilt: P_TILT, azimuth: P_AZIM },
    },
    camera: {
      follow(P, info) {
        const nn = nearestNode(P).node;
        const { T, N } = nn;
        // dynamic chase cam: behind and above the marble, further back / higher / looking further
        // ahead as it picks up speed (a 3-D downhill rail view, not a close-up of the deck)
        const sp = info && info.speed != null ? info.speed : 0;
        const sf = clamp((sp - 2.0) / 10.5, 0, 1);
        const back = 5.2 + 2.4 * sf, up = 3.4 + 1.5 * sf, look = 3.4 + 2.6 * sf;
        return {
          pos: [P.x - T[0] * back + N[0] * up, P.y - T[1] * back + N[1] * up, P.z - T[2] * back + N[2] * up],
          target: [P.x + T[0] * look + N[0] * 0.15, P.y + T[1] * look + N[1] * 0.15, P.z + T[2] * look + N[2] * 0.15],
          speed01: sf,
        };
      },
      orbit: { target: [cx, cy - 0.5, cz], azimuth: 0.62, elevation: 0.56 },
      top: { pos: [cx, cy, 26], target: [cx, cy, cz] },
    },
    solids,
    track: { ribbons, finishS, yFinish, yStart, yProg0, sections: S, drop: yStart - yFinish, length: END.s },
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
      // grid on the start straight: up to 5 across, rows stacked 0.75–0.85 apart toward the back
      const cols = n <= 3 ? n : n <= 15 ? 3 : 5;
      const latStep = 0.9;
      const rows = Math.ceil(n / cols);
      const spacing = rows > 1 ? Math.min(0.9, 16.0 / (rows - 1)) : 0;
      const slot = slotOrder(course, i, n, rng, idle);
      const row = Math.floor(slot / cols);
      const col = slot % cols;
      const inRow = Math.min(cols, n - row * cols);
      const lat = (col - (inRow - 1) / 2) * latStep;
      const s = 20.0 - row * spacing;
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
      const px = p.x, py = p.y, pz = p.z;
      for (let k = 0; k < strips.length; k++) {
        const st = strips[k];
        const f = st.frame;
        const dx = px - st.center[0], dy = py - st.center[1], dz = pz - st.center[2];
        const along = dx * f.T[0] + dy * f.T[1] + dz * f.T[2];
        if (along < -st.halfLen || along > st.halfLen) continue;
        const lat = dx * f.L[0] + dy * f.L[1] + dz * f.L[2];
        if (Math.abs(lat - st.lat) > st.halfW + 0.25) continue;
        const up = dx * f.N[0] + dy * f.N[1] + dz * f.N[2];
        if (up < -0.6 || up > 0.9) continue;
        const vd = v.x * f.T[0] + v.y * f.T[1] + v.z * f.T[2];
        if (vd < st.cap) {
          v.x += f.T[0] * st.accel * h; v.y += f.T[1] * st.accel * h; v.z += f.T[2] * st.accel * h;
          ball.boostFlag = true;
          race.stats.boosts++;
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
      const { T, L } = nn;
      const push = 2.2 + attempt * 0.7;
      v.x += T[0] * push; v.y += T[1] * push - 0.2; v.z += T[2] * push;
      v.x += L[0] * jit(rng, 1.2); v.y += L[1] * jit(rng, 1.2); v.z += L[2] * jit(rng, 1.2);
      if (desperate && attempt >= 3) {
        let n = nn.rib[Math.min(nn.rib.length - 1, nn.rib.indexOf(nn) + 3)];
        if (nn.rib !== mainWN && n.s >= sB - 0.6) {
          const n0 = Math.max(sB + 1.0, nn.s + 1.2);
          n = frameAtS(Math.min(finishS - 1.5, n0)).node;
        }
        const q = add([n.x, n.y, n.z], mul(n.N, 0.42));
        p.set(q[0], q[1], q[2]);
        v.set(n.T[0] * 2.0, n.T[1] * 2.0, n.T[2] * 2.0);
      }
    },
    rescue(ball, race) {
      const p = ball.body.position;
      const v = ball.body.velocity;
      const rnd = (race && race.rng) || Math.random;
      ball.body.angularVelocity.set(0, 0, 0);
      const nn = nearestNode(p).node;
      const rib = nn.rib;
      const j = clamp(rib.indexOf(nn), 2, Math.max(2, rib.length - 3));
      let n = rib[j];
      if (rib !== mainWN && j >= rib.length - 3) n = frameAtS(Math.min(finishS - 1.5, sB + 1.0)).node;
      const q = add([n.x, n.y, n.z], mul(n.N, 0.45));
      p.set(q[0], q[1], q[2]);
      v.set(n.T[0] * 1.8 + (rnd() - 0.5) * 0.4, n.T[1] * 1.8, n.T[2] * 1.8 + (rnd() - 0.5) * 0.4);
    },
    finish(p) {
      // y descends monotonically along the whole circuit (only a tiny roller hump mid-course), so
      // crossing the finish altitude + being at the finish gate = crossing the line. The horizontal
      // check keeps a marble that falls off somewhere else from "finishing" while it drops past
      // the finish altitude.
      if (p.y > yFinish + 0.01) return false;
      const dx = p.x - finishPos[0], dz = p.z - finishPos[2];
      return dx * dx + dz * dz < 16.0;
    },
    progress(p) {
      return clamp((yProg0 - p.y) / (yProg0 - yFinish), 0, 1);
    },
  };
  return course;
}
