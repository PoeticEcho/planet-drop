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

const courses = (opt('courses', positional[0] || 'funnel,pinball,slalom')).split(',');
const counts = (opt('counts', positional[1] || '9,15,30,100')).split(',').map(Number);
const layouts = (opt('layouts', '101,202,303')).split(',').map(Number);
const runSeedBase = Number(opt('runseed', '7'));
const skipProbe = flagged('skip-probe');

const REQUIRED_GIMMICKS = {
  funnel: ['gravityField', 'wormhole', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'paddleWheel', 'jumpPad', 'ringBumper'],
  pinball: ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad', 'ringBumper'],
  slalom: ['gravityField', 'wormhole', 'bladeSpinner', 'sweeper', 'bumperDisc', 'seesaw', 'shutterGate', 'jumpPad'],
};
const PACE_MIN = 110, PACE_MAX = 138;   // v4 band (sim seconds; 2× real = 55–69 s)
let failed = 0;
const results = [];
const notes = [];

function fail(msg) { failed++; console.log('   FAIL ' + msg); }

function kickCounts(course) {
  const k = {};
  for (const s of course.solids) { const key = s.style?.kind || s.t; k[key] = (k[key] || 0) + 1; }
  return k;
}

// fingerprint of the physical layout (first solids positions + kinematic speeds) to prove variation
function layoutFingerprint(course) {
  let h = 2166136261 >>> 0;
  const mix = (v) => { const x = Math.round(v * 1000); h ^= (x & 0xffffffff); h = Math.imul(h, 16777619) >>> 0; };
  let n = 0;
  for (const s of course.solids) {
    if (s.collide === false) continue;
    if (s.pos) { mix(s.pos[0]); mix(s.pos[1]); mix(s.pos[2]); }
    if (s.motion) { mix(s.motion.speed ?? s.motion.amp ?? 0); mix(s.motion.freq ?? 0); mix(s.motion.phase ?? 0); }
    if (++n >= 120) break;
  }
  for (const f of course.gravityFields) { mix(f.pos[0]); mix(f.pos[1]); mix(f.mode === 'attract' ? 1 : 2); }
  for (const w of course.wormholes) { mix(w.entry[0]); mix(w.exit[1]); }
  return h.toString(16);
}

// ------------------------------------------------------------------ unit probes (once per course)
function probeCourse(cid) {
  if (skipProbe) return;
  const parts1 = [{ name: 'probe', weight: 1 }];
  // (a) fairness: all balls identical physics
  {
    const race = new Race();
    const course = buildCourse(cid, { layoutSeed: 909 });
    race.loadCourse(course, presetList(9).map((name) => ({ name, weight: 1 })), { spawnSeed: 909 });
    const ref = race.balls[0].body;
    let ok = true;
    for (const b of race.balls) {
      const bd = b.body;
      ok = ok && bd.mass === 1 && bd.shapes.length === 1 && bd.shapes[0] instanceof ref.shapes[0].constructor &&
        Math.abs(bd.shapes[0].radius - BALL_R) < 1e-9 && bd.material === race.mats.ball &&
        bd.linearDamping === 0.01 && bd.angularDamping === 0.25 && bd.allowSleep === false &&
        bd.type === ref.type;
    }
    if (!ok) fail(`[${cid}] ball physics differs across marbles (fairness)`);
    else notes.push(`[${cid}] fairness: 9/9 balls identical (sphere r=${BALL_R}, mass 1, same material, damping 0.01/0.25)`);
  }
  // (b) gravity field never traps: park a ball at each field centre with zero velocity; it must escape
  {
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
  {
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
    if (kinds.wormhole < 2) fail(`[${cid}] L=${ls} wormhole pair missing`);
    if ((course0.gravityFields || []).length < 2) fail(`[${cid}] L=${ls} needs 2 gravity fields`);
    const modes = course0.gravityFields.map((f) => f.mode).sort().join('+');
    if (modes !== 'attract+repel') fail(`[${cid}] L=${ls} gravity fields should be one attract + one repel (got ${modes})`);

    for (const n of counts) {
      const race = new Race();
      const parts = presetList(n).map((name) => ({ name, weight: 1 }));
      race.loadCourse(buildCourse(cid, { layoutSeed: ls }), parts, { spawnSeed: 1000 + ls * 31 + n });
      race.setPick('last', 1);
      race.start(runSeedBase + ls);
      const t0 = Date.now();
      let guard = 0;
      while (race.state === 'racing' && guard++ < 4000) race.advance(0.1, 1);
      const ms = Date.now() - t0;
      const order = race.finishOrder;
      const times = order.map((b) => +b.finishTime.toFixed(2));
      const s = race.stats;
      const timeout = !!(race.result && race.result.timeout);
      const oobLimit = n >= 100 ? 3 : n >= 30 ? 1 : 0;  // 9–15 balls: 0, 30 balls: ≤1, 100 balls: ≤3 (auto-rescued)
      // v4 pacing band: 9-planet run must finish (last finisher) in 110–138 s of sim time
      const paceOk = n !== 9 || (times[times.length - 1] >= PACE_MIN && times[times.length - 1] <= PACE_MAX);
      // v4: the new stages must actually interact with the marbles in every 9-ball run
      const v4Touched = n !== 9 || (s.seesawTilts > 0 && s.shutterOpens > 0 && s.jumpKicks > 0);
      const ok = race.state === 'done' && order.length === n && !timeout && s.oob <= oobLimit && s.maxWormPerBall <= 3 && paceOk && v4Touched;
      if (!paceOk) console.log(`   FAIL [${cid}] L=${ls} 9-ball last finisher ${times[times.length - 1]}s outside v4 band ${PACE_MIN}–${PACE_MAX}s (2× real ${(times[times.length - 1] / 2).toFixed(1)}s)`);
      if (!v4Touched) console.log(`   FAIL [${cid}] L=${ls} v4 stage not touched in 9-ball run: tilt=${s.seesawTilts} gates=${s.shutterOpens} jumps=${s.jumpKicks}`);
      if (!ok) failed++;
      results.push({ cid, ls, n, ok, time: +race.time.toFixed(1), fin: order.length, oob: s.oob, stuck: s.stuck, tele: s.teleports, fields: s.fieldTouches, maxDwell: +s.maxFieldDwell.toFixed(2), maxWorm: s.maxWormPerBall, first: times[0], last: times[times.length - 1], fp, v4: { tilt: s.seesawTilts, gates: s.shutterOpens, jumps: s.jumpKicks, wheel: s.wheelBalls, splitA: s.splitA, splitB: s.splitB, hg: s.hourglassDrops }, kinds: { g: kinds.gravityField, w: kinds.wormhole, b: kinds.bladeSpinner, s: kinds.sweeper, d: kinds.bumperDisc, ss: kinds.seesaw, sg: kinds.shutterGate, jp: kinds.jumpPad, rb: kinds.ringBumper, pw: kinds.paddleWheel } });
      console.log(
        `${ok ? 'OK ' : 'FAIL'} ${cid.padEnd(7)} n=${String(n).padEnd(3)} L=${ls} ` +
        `t=${race.time.toFixed(1)}s fin=${order.length}/${n} stuck=${s.stuck} oob=${s.oob} ` +
        `tele=${s.teleports} wormMax=${s.maxWormPerBall} fieldHits=${s.fieldTouches} dwellMax=${s.maxFieldDwell.toFixed(1)} ` +
        `maxV=${s.maxSpeed.toFixed(1)} wall=${ms}ms first=${times[0] ?? '-'} last=${times[times.length - 1] ?? '-'} fp=${fp} ` +
        `v4[tilt=${s.seesawTilts} gate=${s.shutterOpens} jump=${s.jumpKicks} wheel=${s.wheelBalls}]`
      );
      if (n === 9) console.log(`      → v4 pace: sim ${times[times.length - 1]}s · 2× real ${(times[times.length - 1] / 2).toFixed(1)}s · 4× real ${(times[times.length - 1] / 4).toFixed(1)}s`);
      if (verbose) {
        console.log('   order:', order.map((b) => `${b.num}:${b.name}@${b.finishTime.toFixed(1)}`).join(' '));
      }
    }
  }
}

console.log('\n---- checks ----');
for (const nt of notes) console.log('  · ' + nt);
console.log(`\nlayouts distinct fingerprints: ${fingerprints.size} / ${courses.length * layouts.length}`);
console.log(failed ? `\n${failed} case(s) FAILED` : `\nall ${results.filter((r) => r.ok).length} cases finished — 0 timeouts, 0 traps`);
process.exit(failed ? 1 : 0);
