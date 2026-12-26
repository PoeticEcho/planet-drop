// Headless physics harness (Node, no rendering) for 행성 룰렛 v4.
// Runs every course across several participant counts and MULTIPLE layoutSeeds, and checks:
//   - full finishes with 0 timeouts, minimal/0 out-of-bounds rescues
//   - v4 pacing: every 9-ball run's LAST finisher lands in 110–138 s of simulated (1×) time
//     (= 55–69 s of real time at the default 2× speed, 28–35 s at 4×)
//   - strict ball fairness (identical shape / mass / material / damping for every marble)
//   - gravity-field safety (a ball parked inside an attract / repel field is never trapped)
//   - wormhole trigger + cooldown (no immediate re-teleport loop, ≤3 warps per ball)
//   - per-load random spawn shuffle (different idle positions each load; reproducible with a pinned seed)
//   - per-match layout variation (different layoutSeed → different obstacle layout)
//   - v4 gimmick presence in every course (seesaw, shutterGate, jumpPad, ringBumper, paddleWheel …)
//     and that the new stages are really touched (tilt / gate opens / jump kicks / wheel balls)
//
//   node scripts/sim-test.mjs                              -> full matrix (3 courses × 4 counts × 3 layouts)
//   node scripts/sim-test.mjs --courses=funnel --counts=9,15 --layouts=101,202
//   node scripts/sim-test.mjs funnel 9 7                   -> legacy positional: course / count / runSeed
import { Race, BALL_R } from '../src/core/race.js';
import { buildCourse } from '../src/courses/index.js';
import { presetList } from '../src/core/participants.js';

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : def;
};
const flagged = (n) => argv.includes(`--${n}`);
const positional = argv.filter((a) => !a.startsWith('--'));
const verbose = flagged('v');

const courses = (opt('courses', positional[0] || 'funnel,pinball,slalom,track')).split(',');
const counts = (opt('counts', positional[1] || '9,15,30,100')).split(',').map(Number);
const layouts = (opt('layouts', '101,202,303')).split(',').map(Number);
const runSeedBase = Number(opt('runseed', '7'));
const skipProbe = flagged('skip-probe');

const REQUIRED_GIMMICKS = {
  funnel: ['gravityField', 'wormhole', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'paddleWheel', 'jumpPad', 'ringBumper'],
  pinball: ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad', 'ringBumper'],
  slalom: ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad'],
  track: ['boostStrip', 'shutterGate', 'stageLabel', 'island', 'bumper'],
};
// v5 pacing bands (sim seconds; 2× real = sim/2). funnel/pinball/slalom stay ~1 minute races,
// the new ribbon track targets 45–65 s real (90–130 s sim).
const PACE = { funnel: [90, 145], pinball: [90, 145], slalom: [90, 145], track: [90, 130] };
const fpStr = null;
let failed = 0;
const results = [];
const notes = [];
const trackSpeed = [];

function fail(msg) { failed++; console.log('   FAIL ' + msg); }

function kickCounts(course) {
  const k = {};
  for (const s of course.solids) { const key = s.style?.kind || s.t; k[key] = (k[key] || 0) + 1; }
  return k;
}

// fingerprint of the physical layout (sampled across the WHOLE solid list + kinematic speeds) to prove variation
function layoutFingerprint(course) {
  let h = 2166136261 >>> 0;
  const mix = (v) => { const x = Math.round(v * 1000); h ^= (x & 0xffffffff); h = Math.imul(h, 16777619) >>> 0; };
  let n = 0;
  const stride = Math.max(1, Math.floor(course.solids.length / 220));
  for (let i = 0; i < course.solids.length; i += stride) {
    const s = course.solids[i];
    if (s.pos) { mix(s.pos[0]); mix(s.pos[1]); mix(s.pos[2]); }
    if (s.style) { mix(s.style.len ?? 0); mix(s.style.w ?? 0); mix(s.style.color ? s.style.color.length : 0); }
    if (s.motion) { mix(s.motion.speed ?? s.motion.amp ?? 0); mix(s.motion.freq ?? 0); mix(s.motion.phase ?? 0); }
    if (++n >= 240) break;
  }
  for (const f of course.gravityFields) { mix(f.pos[0]); mix(f.pos[1]); mix(f.mode === 'attract' ? 1 : 2); }
  for (const w of course.wormholes) { mix(w.entry[0]); mix(w.exit[1]); }
  return h.toString(16);
}

// ------------------------------------------------------------------ unit probes (once per course)
function probeCourse(cid) {
  if (skipProbe) return;
  const parts1 = [{ name: 'probe', weight: 1 }];
  // (a) fairness: all balls identical physics (damping = the course's optional ballPhysics, default 0.01/0.25)
  {
    const race = new Race();
    const course = buildCourse(cid, { layoutSeed: 909 });
    race.loadCourse(course, presetList(9).map((name) => ({ name, weight: 1 })), { spawnSeed: 909 });
    const ref = race.balls[0].body;
    const bp = course.ballPhysics || {};
    const expLin = bp.linearDamping ?? 0.01, expAng = bp.angularDamping ?? 0.25;
    let ok = true;
    for (const b of race.balls) {
      const bd = b.body;
      ok = ok && bd.mass === 1 && bd.shapes.length === 1 && bd.shapes[0] instanceof ref.shapes[0].constructor &&
        Math.abs(bd.shapes[0].radius - BALL_R) < 1e-9 && bd.material === race.mats.ball &&
        bd.linearDamping === expLin && bd.angularDamping === expAng && bd.allowSleep === false &&
        bd.type === ref.type;
    }
    if (!ok) fail(`[${cid}] ball physics differs across marbles (fairness)`);
    else notes.push(`[${cid}] fairness: 9/9 balls identical (sphere r=${BALL_R}, mass 1, same material, damping ${expLin}/${expAng})`);
  }
  // (a2) v5 ribbon track probe: sampled ribbons present (continuous deck per route)
  const probeCourseDef = buildCourse(cid, { layoutSeed: 909 });
  if (cid === 'track') {
    const ribs = probeCourseDef.track && probeCourseDef.track.ribbons ? probeCourseDef.track.ribbons : [];
    const totalNodes = ribs.reduce((s, r) => s + r.nodes.length, 0);
    if (ribs.length < 4 || totalNodes < 300) fail(`[track] ribbon track geometry missing (ribbons=${ribs.length}, nodes=${totalNodes})`);
    else notes.push(`[track] ribbon circuit: ${ribs.length} ribbons / ${totalNodes} centreline samples, ${probeCourseDef.solids.length} solids`);
    const tr = probeCourseDef.track || {};
    let yLo = 1e9, yHi = -1e9;
    for (const r of ribs) for (const n of r.nodes) { yLo = Math.min(yLo, n.y); yHi = Math.max(yHi, n.y); }
    const len = tr.length ?? 0, drop = (tr.yStart ?? 0) - (tr.yFinish ?? 0);
    notes.push(`[track] v5.1 downhill profile: y ${yHi.toFixed(1)} → ${yLo.toFixed(1)} (start ${(tr.yStart ?? 0).toFixed(1)} → finish ${(tr.yFinish ?? 0).toFixed(1)}), drop ${drop.toFixed(1)} units, path ${len.toFixed(0)} units, mean grade ${(Math.asin(drop / len) / Math.PI * 180).toFixed(1)}°`);
    if (drop < 45) fail(`[track] total drop ${drop.toFixed(1)} < 45 units (v5.1 wants a real downhill)`);
    if (!(probeCourseDef.maxSpeed >= 14)) fail(`[track] maxSpeed cap ${probeCourseDef.maxSpeed} too low for a downhill sprint`);
  }
  const hasFields = (probeCourseDef.gravityFields || []).length >= 2;
  const hasWorms = (probeCourseDef.wormholes || []).length >= 1;
  // (b) gravity field never traps: park a ball at each field centre with zero velocity; it must escape
  if (hasFields) {
    for (let fi = 0; fi < 2; fi++) {
      const race = new Race();
      const course = buildCourse(cid, { layoutSeed: 909 });
      race.loadCourse(course, parts1, { spawnSeed: 1 });
      race.setPick('last', 1);
      race.start(1);
      const f = race.gravityFields[fi];
      if (!f) { fail(`[${cid}] missing gravity field #${fi}`); continue; }
      const b = race.balls[0];
      b.body.position.set(f.pos[0] + 0.05, f.pos[1], f.pos[2]);
      b.body.previousPosition.copy(b.body.position);
      b.body.velocity.set(0, 0, 0);
      b.body.wakeUp();
      let g = 0, moved = 0;
      const t0 = race.time;
      while (race.state === 'racing' && race.time - t0 < 6 && g++ < 200) {
        race.advance(0.05, 1);
        const p = b.body.position;
        moved = Math.max(moved, Math.hypot(p.x - f.pos[0], p.y - f.pos[1], p.z - f.pos[2]));
      }
      const dwell = b.fieldDwell[fi];
      const trapped = moved < 0.8 && race.state === 'racing';
      if (trapped) fail(`[${cid}] gravity field #${fi} (${f.mode}) trapped a parked ball (moved ${moved.toFixed(2)} in 6s)`);
      else notes.push(`[${cid}] field #${fi} ${f.mode}: parked ball escaped (moved ${moved.toFixed(1)}, field dwell ${dwell.toFixed(2)}s, force caps at ${f.dwellEnd}s)`);
    }
  }
  // (c) wormhole trigger + cooldown: ball placed at the entry teleports once, then cooldown blocks an instant re-teleport
  if (hasWorms) {
    const race = new Race();
    const course = buildCourse(cid, { layoutSeed: 909 });
    race.loadCourse(course, parts1, { spawnSeed: 1 });
    race.setPick('last', 1);
    race.start(2);
    const w = race.wormholes[0];
    const b = race.balls[0];
    b.body.position.set(w.entry[0], w.entry[1], w.entry[2]);
    b.body.previousPosition.copy(b.body.position);
    b.body.velocity.set(0, 0, 0);
    b.body.wakeUp();
    race.advance(0.02, 1);
    const dx = b.body.position.x - w.exit[0], dy = b.body.position.y - w.exit[1], dz = b.body.position.z - w.exit[2];
    const atExit = Math.hypot(dx, dy, dz) < 1.2;
    const tele1 = race.stats.teleports;
    // force the ball back onto the entry inside the cooldown window: it must NOT teleport again yet
    b.body.position.set(w.entry[0], w.entry[1], w.entry[2]);
    b.body.velocity.set(0, 0, 0);
    b.body.wakeUp();
    race.advance(0.02, 1);
    const tele2 = race.stats.teleports;
    if (!atExit || tele1 !== 1) fail(`[${cid}] wormhole did not teleport ball to exit (atExit=${atExit}, teleports=${tele1})`);
    else if (tele2 !== 1) fail(`[${cid}] wormhole cooldown failed — instant re-teleport (teleports=${tele2})`);
    else notes.push(`[${cid}] wormhole: entry → exit teleport OK, ${w.cooldown}s per-ball cooldown blocks instant loops`);
  }
}

// ------------------------------------------------------------------ main matrix
let prevFingerprint = null;
const fingerprints = new Set();
const spawnSets = new Set();
// spawn-shuffle probe: same layout + different spawn seeds → different idle positions; pinned seed → identical
for (const cid of courses) {
  const course = buildCourse(cid, { layoutSeed: 101 });
  const parts = presetList(9).map((name) => ({ name, weight: 1 }));
  const r1 = new Race(); r1.loadCourse(course, parts, { spawnSeed: 11 });
  const r2 = new Race(); r2.loadCourse(buildCourse(cid, { layoutSeed: 101 }), parts, { spawnSeed: 22 });
  const r3 = new Race(); r3.loadCourse(buildCourse(cid, { layoutSeed: 101 }), parts, { spawnSeed: 11 });
  const posOf = (r) => r.balls.map((b) => [b.body.position.x, b.body.position.y, b.body.position.z].map((v) => +v.toFixed(3)).join(',')).join('|');
  const p1 = posOf(r1), p2 = posOf(r2), p3 = posOf(r3);
  if (p1 === p2) fail(`[${cid}] idle spawn shuffle: two different spawn seeds produced identical positions`);
  else if (p1 !== p3) fail(`[${cid}] pinned spawnSeed is not reproducible`);
  else notes.push(`[${cid}] spawn shuffle: fresh shuffle differs between loads, pinned seed reproduces`);
  spawnSets.add(p1.split('|').slice().sort().join('|'));
}

for (const cid of courses) {
  probeCourse(cid);
  for (const ls of layouts) {
    const course0 = buildCourse(cid, { layoutSeed: ls });
    const kinds = kickCounts(course0);
    for (const g of (REQUIRED_GIMMICKS[cid] || [])) {
      if (!kinds[g]) fail(`[${cid}] L=${ls} missing gimmick kind '${g}'`);
    }
    const fp = layoutFingerprint(course0);
    if (fingerprints.has(cid + ':' + fp)) fail(`[${cid}] L=${ls} layout fingerprint identical to another layoutSeed`);
    fingerprints.add(cid + ':' + fp);
    if (cid !== 'track') {
      if (kinds.wormhole < 2) fail(`[${cid}] L=${ls} wormhole pair missing`);
      if ((course0.gravityFields || []).length < 2) fail(`[${cid}] L=${ls} needs 2 gravity fields`);
      const modes = course0.gravityFields.map((f) => f.mode).sort().join('+');
      if (modes !== 'attract+repel') fail(`[${cid}] L=${ls} gravity fields should be one attract + one repel (got ${modes})`);
    } else {
      if ((course0.solids.filter((s) => s.style?.kind === 'boostStrip')).length < 4) fail(`[track] L=${ls} needs ≥4 boost strips`);
      if ((course0.solids.filter((s) => s.style?.kind === 'shutterGate')).length < 2) fail(`[track] L=${ls} needs 2 timing gates`);
    }
    const [PACE_MIN, PACE_MAX] = PACE[cid] || [100, 145];

    for (const n of counts) {
      const race = new Race();
      const parts = presetList(n).map((name) => ({ name, weight: 1 }));
      race.loadCourse(buildCourse(cid, { layoutSeed: ls }), parts, { spawnSeed: 1000 + ls * 31 + n });
      race.setPick('last', 1);
      race.start(runSeedBase + ls);
      const t0 = Date.now();
      let guard = 0;
      // v5 inversion telemetry (sampled every 0.25 s of sim time): the leader (best unfinished marble)
      // must hold for ≥ 0.5 s to count as a lead change → we count the changes that happen after the
      // race's halfway point (50 % of the winner's finish time).
      let leadNum = null, pendNum = null, pendSince = 0, nextSample = 0.25;
      const leadChanges = [];
      const speedSamples = [];
      while (race.state === 'racing' && guard++ < 4000) {
        race.advance(0.1, 1);
        while (race.time >= nextSample) {
          nextSample += 0.25;
          if (cid === 'track') for (const b of race.balls) if (b.active) { const v = b.body.velocity; speedSamples.push(Math.hypot(v.x, v.y, v.z)); }
          const st = race.standings().filter((x) => !x.finished);
          if (st.length > 1) {
            const num = st[0].ball.num;
            if (num === leadNum) pendNum = null;
            else if (num === pendNum) {
              if (race.time - pendSince >= 0.5) { leadChanges.push(+pendSince.toFixed(1)); leadNum = num; pendNum = null; }
            } else { pendNum = num; pendSince = race.time; }
          }
        }
      }
      const ms = Date.now() - t0;
      const order = race.finishOrder;
      const times = order.map((b) => +b.finishTime.toFixed(2));
      const s = race.stats;
      const timeout = !!(race.result && race.result.timeout);
      // n=100 on the 3-D downhill track: a 100-marble squeeze at speed can pop a marble over the
      // 4.4-unit catch fence (cannon contact solve); it is auto-rescued, so allow ≤5 of 100 there.
      const oobLimit = n >= 100 ? (cid === 'track' ? 5 : 3) : n >= 30 ? (cid === 'track' ? 2 : 1) : 0;
      const firstT = times[0] ?? 0;
      const lateChanges = leadChanges.filter((t) => t >= firstT * 0.5);
      const paceOk = n !== 9 || (times[times.length - 1] >= PACE_MIN && times[times.length - 1] <= PACE_MAX);
      // v5.1 track speed telemetry (9-ball runs): mean / p90 / p99 / peak marble speed over the race
      let spStat = null;
      if (cid === 'track' && n === 9 && speedSamples.length) {
        const sorted = speedSamples.slice().sort((a, b) => a - b);
        const qt = (p) => sorted[Math.floor(p * (sorted.length - 1))];
        spStat = { mean: speedSamples.reduce((a, b) => a + b, 0) / speedSamples.length, p50: qt(0.5), p90: qt(0.9), p99: qt(0.99), max: sorted[sorted.length - 1], n: sorted.length };
        trackSpeed.push({ ls, ...spStat, first: times[0], last: times[times.length - 1] });
      }
      // v5: the stage kits must actually interact with the marbles in every 9-ball run
      const v4Touched = n !== 9 || (cid === 'track'
        ? (s.shutterOpens > 0 && s.boosts > 0)
        : (s.seesawTilts > 0 && s.shutterOpens > 0 && s.jumpKicks > 0));
      const ok = race.state === 'done' && order.length === n && !timeout && s.oob <= oobLimit && s.maxWormPerBall <= 3 && paceOk && v4Touched;
      if (!paceOk) console.log(`   FAIL [${cid}] L=${ls} 9-ball last finisher ${times[times.length - 1]}s outside pace band ${PACE_MIN}–${PACE_MAX}s (2× real ${(times[times.length - 1] / 2).toFixed(1)}s)`);
      if (!v4Touched) console.log(`   FAIL [${cid}] L=${ls} stage kit not touched in 9-ball run: tilt=${s.seesawTilts} gates=${s.shutterOpens} jumps=${s.jumpKicks} boosts=${s.boosts}`);
      if (!ok) failed++;
      results.push({ cid, ls, n, ok, time: +race.time.toFixed(1), fin: order.length, oob: s.oob, stuck: s.stuck, tele: s.teleports, fields: s.fieldTouches, maxDwell: +s.maxFieldDwell.toFixed(2), maxWorm: s.maxWormPerBall, first: times[0], last: times[times.length - 1], fp, lead: leadChanges.length, lateLead: lateChanges.length, lateTimes: lateChanges,
        v4: { tilt: s.seesawTilts, gates: s.shutterOpens, jumps: s.jumpKicks, wheel: s.wheelBalls, splitA: s.splitA, splitB: s.splitB, hg: s.hourglassDrops, boosts: s.boosts }, kinds: { g: kinds.gravityField, w: kinds.wormhole, b: kinds.bladeSpinner, s: kinds.sweeper, d: kinds.bumperDisc, ss: kinds.seesaw, sg: kinds.shutterGate, jp: kinds.jumpPad, rb: kinds.ringBumper, pw: kinds.paddleWheel, bs: kinds.boostStrip } });
      console.log(
        `${ok ? 'OK ' : 'FAIL'} ${cid.padEnd(7)} n=${String(n).padEnd(3)} L=${ls} ` +
        `t=${race.time.toFixed(1)}s fin=${order.length}/${n} stuck=${s.stuck} oob=${s.oob} ` +
        `tele=${s.teleports} wormMax=${s.maxWormPerBall} fieldHits=${s.fieldTouches} dwellMax=${s.maxFieldDwell.toFixed(1)} ` +
        `maxV=${s.maxSpeed.toFixed(1)} wall=${ms}ms first=${times[0] ?? '-'} last=${times[times.length - 1] ?? '-'} fp=${fp} ` +
        `v4[tilt=${s.seesawTilts} gate=${s.shutterOpens} jump=${s.jumpKicks} wheel=${s.wheelBalls} boost=${s.boosts}]` +
        (n === 9 ? ` lead[changes=${leadChanges.length} late(≥${(firstT * 0.5).toFixed(1)}s)=${lateChanges.length}]` : '')
      );
      if (n === 9) console.log(`      → v5 pace: sim ${times[times.length - 1]}s · 2× real ${(times[times.length - 1] / 2).toFixed(1)}s · 4× real ${(times[times.length - 1] / 4).toFixed(1)}s | inversion: ${lateChanges.length} late lead changes at [${lateChanges.join(', ')}]`);
      if (verbose) {
        console.log('   order:', order.map((b) => `${b.num}:${b.name}@${b.finishTime.toFixed(1)}`).join(' '));
      }
    }
  }
}

console.log('\n---- checks ----');
for (const nt of notes) console.log('  · ' + nt);
// v5 inversion report (9-planet runs): how often does the lead change hands after the halfway point?
console.log('\n---- inversion report (n=9, late lead changes after 50% of the winner\'s finish time) ----');
const invSummary = [];
for (const cid of courses) {
  const rows = results.filter((r) => r.cid === cid && r.n === 9);
  if (!rows.length) continue;
  const late = rows.map((r) => r.lateLead);
  const mean = late.reduce((a, b) => a + b, 0) / late.length;
  const rate1 = late.filter((x) => x >= 1).length / late.length;
  const rate3 = late.filter((x) => x >= 3).length / late.length;
  invSummary.push({ cid, runs: rows.length, mean: +mean.toFixed(1), min: Math.min(...late), max: Math.max(...late), rate1: +rate1.toFixed(2), rate3: +rate3.toFixed(2) });
  console.log(`  ${cid.padEnd(7)} runs=${rows.length}  late lead changes: mean ${mean.toFixed(1)} (min ${Math.min(...late)}, max ${Math.max(...late)})  ≥1: ${(rate1 * 100).toFixed(0)}%  ≥3: ${(rate3 * 100).toFixed(0)}%   [${late.join(', ')}]`);
}
console.log(`\nlayouts distinct fingerprints: ${fingerprints.size} / ${courses.length * layouts.length}`);
if (trackSpeed.length) {
  console.log('\n---- v5.1 track speed report (n=9) ----');
  for (const r of trackSpeed) {
    console.log(`  L=${r.ls} samples=${r.n} mean=${r.mean.toFixed(2)} p50=${r.p50.toFixed(2)} p90=${r.p90.toFixed(2)} p99=${r.p99.toFixed(2)} peak=${r.max.toFixed(2)} u/s | first ${r.first}s last ${r.last}s (2× real ${(r.last / 2).toFixed(1)}s)`);
  }
  const avg = (f) => trackSpeed.reduce((a, r) => a + f(r), 0) / trackSpeed.length;
  console.log(`  AVERAGE mean=${avg((r) => r.mean).toFixed(2)} p90=${avg((r) => r.p90).toFixed(2)} p99=${avg((r) => r.p99).toFixed(2)} peak=${avg((r) => r.max).toFixed(2)} u/s | last finish ${avg((r) => r.last).toFixed(1)}s sim = ${(avg((r) => r.last) / 2).toFixed(1)}s at 2×`);
}
console.log(failed ? `\n${failed} case(s) FAILED` : `\nall ${results.filter((r) => r.ok).length} cases finished — 0 timeouts, 0 traps`);
process.exit(failed ? 1 : 0);
