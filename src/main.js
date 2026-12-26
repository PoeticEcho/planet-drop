// 행성 룰렛 (Planet Drop) — main entry: UI wiring, render loop, race orchestration.
import './style.css';
import * as THREE from 'three';
import { Race } from './core/race.js';
import { buildCourse, COURSE_META } from './courses/index.js';
import { parseParticipants, presetText, MAX_PARTICIPANTS, MIN_PARTICIPANTS } from './core/participants.js';
import { marbleSpec, createMarbleObject, renderPortrait, initMarbleAssets, MARBLE_R } from './render/marbles.js';
import { buildCourseView } from './render/course-view.js';
import { createStage } from './render/scene.js';
import { Particles } from './render/effects.js';
import { Sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const _euler = new THREE.Euler();

const canvas = $('stage');
const stage = createStage(canvas);
const { renderer, scene, camera, rig } = stage;
initMarbleAssets();

const race = new Race();
const sound = new Sound();
const particles = new Particles(scene);

const app = {
  courseId: 'funnel',
  course: null,
  courseView: null,
  marbles: [],
  state: 'idle',
  speed: 2,
  layoutSeed: 0,
  cameraMode: 'top',
  followIdx: null,            // v5: friend picked in the left leaderboard → camera follows that ball
  rowEls: new Map(), boardSig: '',
  pickMode: 'first',
  pickN: 3,
  nameText: presetText(9),
  countdownTimer: null,
  boardTimer: 0,
  t: 0,
  lastWinner: null,
  modalTimer: null,
  toastTimer: null,
};

// ---------------------------------------------------------------- helpers
function swatchOf(ball) { return marbleSpec(ball.num).swatch; }

function toast(msg, ms = 1800) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(app.toastTimer);
  app.toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

function portalPoint(course) {
  const p = course.solids.find((s) => s.style && s.style.kind === 'portal');
  return p ? p.pos : course.view.center;
}

// ---------------------------------------------------------------- race setup
function disposeMarble(m) {
  scene.remove(m.obj.body);
  scene.remove(m.obj.badge);
  m.obj.mat.dispose(); m.obj.tex.dispose(); m.obj.badgeMat.map.dispose(); m.obj.badgeMat.dispose(); m.obj.halo.material.dispose();
}

function updateSpeedButton() {
  const btn = $('btnSpeed');
  const fast = app.speed === 4;
  btn.textContent = app.speed + '×';
  btn.classList.toggle('is-on', fast);
  btn.setAttribute('aria-pressed', String(fast));
  btn.title = fast ? '4배속 (빠르게) — 누르면 2배속' : '2배속 (기본) — 누르면 4배속';
}

function loadRace(opts = {}) {
  clearCountdown();
  clearTimeout(app.modalTimer);
  hideWinner(true);
  if (app.courseView) { app.courseView.dispose(); app.courseView = null; }
  for (const m of app.marbles) disposeMarble(m);
  app.marbles = [];

  // Fresh per-match layout seed (obstacles / gimmicks) unless a test pins one
  app.layoutSeed = (opts.layoutSeed ?? Math.floor(Math.random() * 0xffffffff)) >>> 0;
  app.course = buildCourse(app.courseId, { layoutSeed: app.layoutSeed });
  const parsed = parseParticipants(app.nameText);
  let list = parsed.list;
  if (list.length > MAX_PARTICIPANTS) list = list.slice(0, MAX_PARTICIPANTS);
  if (list.length < MIN_PARTICIPANTS) { app.nameText = presetText(9); list = parseParticipants(app.nameText).list; }

  // Fresh random spawn seed on every load unless pinned (Fisher-Yates shuffle of spawn slots)
  const loadOpts = {};
  if (opts.spawnSeed != null) loadOpts.spawnSeed = opts.spawnSeed;
  race.loadCourse(app.course, list, loadOpts);
  race.setPick(app.pickMode, Math.min(app.pickN, list.length));
  // v5 board: rows belong to the previous field → rebuild them for the new marbles
  app.rowEls.clear(); app.boardSig = ''; $('boardList').innerHTML = '';
  app.courseView = buildCourseView(scene, app.course, race.world);
  // per-course scene fog: the 3-D circuit is ~10× larger, so its camera sits far back and the default
  // space fog would wash the whole track out (desktop and phone alike)
  if (scene.fog) scene.fog.density = app.course.view.fog ?? 0.0085;

  const low = stage.soft && list.length > 45;
  for (let i = 0; i < list.length; i++) {
    const spec = marbleSpec(i + 1);
    const obj = createMarbleObject(spec, { low });
    scene.add(obj.body);
    scene.add(obj.badge);
    app.marbles.push({ obj, spec, fade: 1 });
  }
  // v3: the courses are ~2× longer, so the whole-course camera sits farther back. Scale the number
  // badge and glow halo with the fit distance so every marble still reads clearly in the 전체 view.
  rig.setCourse(app.course);
  const fitK = Math.max(1, Math.min(2.0, rig.fitDist / 34));
  const badgeScale = (list.length > 60 ? 0.3 : list.length > 30 ? 0.36 : 0.42) * Math.min(1.8, fitK);
  for (const m of app.marbles) {
    m.obj.badge.scale.set(badgeScale, badgeScale, 1);
    m.obj.halo.scale.setScalar(MARBLE_R * 3.6 * Math.min(1.4, fitK));
  }

  app.state = 'idle';
  app.speed = 2;                 // v2: 2× is the default race speed (toggle → 4×)
  app.focusCam = null;
  app.followIdx = null;
  updateSpeedButton();
  rig.snap();
  syncMarbles(0, true);
  rig.update(0.016);
  updateHudAll();
  updateStartButton();
}

function setCourse(id) {
  if (!COURSE_META.some((c) => c.id === id)) return;
  if (id === app.courseId && app.course) return;
  app.courseId = id;
  for (const b of document.querySelectorAll('#courseTabs .ctab')) b.classList.toggle('is-active', b.dataset.course === id);
  loadRace();
}

// ---------------------------------------------------------------- marble sync
function syncMarbles(dt, snap = false) {
  const idle = app.state === 'idle' || app.state === 'countdown' || snap;
  for (let i = 0; i < app.marbles.length; i++) {
    const m = app.marbles[i];
    const b = race.balls[i];
    if (!b) continue;
    const body = b.body;
    if (b.finished) {
      m.fade = Math.max(0, m.fade - dt * 3.4);
      const p = b.lastPos;
      m.obj.body.visible = m.fade > 0.02;
      m.obj.body.position.set(p[0], p[1], p[2]);
      m.obj.body.scale.setScalar(Math.max(0.02, m.fade));
      m.obj.badge.visible = m.fade > 0.25;
      m.obj.badge.position.set(p[0], p[1] + 0.8, p[2]);
      continue;
    }
    const p = body.interpolatedPosition;
    m.obj.body.visible = true;
    m.obj.body.scale.setScalar(1);
    m.obj.body.position.set(p.x, p.y, p.z);
    if (idle) {
      _euler.set(0.32, app.t * 0.55 + i * 0.61, 0.14);
      m.obj.body.quaternion.setFromEuler(_euler);
    } else {
      const q = body.interpolatedQuaternion;
      m.obj.body.quaternion.set(q.x, q.y, q.z, q.w);
    }
    m.obj.badge.visible = true;
    const lift = m.spec.ring && (m.spec.ring.tilt < 45) ? 0.96 : 0.8;
    m.obj.badge.position.set(p.x, p.y + lift, p.z);
  }
}

// ---------------------------------------------------------------- HUD
function updateCourseTabs() {
  for (const b of document.querySelectorAll('#courseTabs .ctab')) b.classList.toggle('is-active', b.dataset.course === app.courseId);
}

function rowHtml(s) {
  const sw = swatchOf(s.ball);
  const pct = s.finished ? '완주' : Math.round(s.progress * 100) + '%';
  const sel = app.followIdx === s.ball.idx ? ' is-follow' : '';
  const aria = app.followIdx === s.ball.idx ? 'true' : 'false';
  return `<li class="brow${s.finished ? ' is-win' : ''}${sel}" data-idx="${s.ball.idx}" role="button" tabindex="0" aria-pressed="${aria}" title="${esc(s.ball.name)} 추적하기"><span class="rk">${s.rank}</span>` +
    `<span class="sw" style="background:${sw};color:${sw}"></span>` +
    `<span class="nm">${esc(s.ball.name)}</span><span class="eye" aria-hidden="true">👁</span><span class="pc">${pct}</span></li>`;
}

function renderBoard() {
  const listEl = $('boardList'), sepEl = $('boardSep'), botEl = $('boardBottom');
  const board = $('board');
  const n = race.balls.length;
  let st;
  if (app.state === 'idle' || app.state === 'countdown') {
    st = race.balls.map((b, i) => ({ ball: b, rank: i + 1, progress: 0, finished: false }));
  } else {
    st = race.standings();
  }
  // v5: the whole field is listed (one compact, internally scrollable list) so any friend — 1위부터
  // N위까지 — can be tapped to follow that marble's camera. Rows are live DOM nodes patched in
  // place (never a full innerHTML rebuild), so a tap is never lost while the ranking updates.
  const titleTxt = (app.state === 'idle' || app.state === 'countdown') ? '출전 명단'
    : app.state === 'racing' ? '실시간 순위' : '최종 결과';
  const metaTxt = (app.state === 'idle' || app.state === 'countdown') ? `${n}명`
    : app.state === 'racing' ? `남은 ${race.activeCount()}` : `완주 ${race.finishOrder.length}`;
  const followBall = app.followIdx != null ? race.balls[app.followIdx] : null;
  const sig = st.map((s) => `${s.ball.idx}:${s.rank}:${s.finished ? 'F' : Math.round(s.progress * 100)}`).join('|')
    + `#${app.state}#${app.followIdx ?? ''}#${titleTxt}#${metaTxt}`;
  if (sig === app.boardSig) return;      // nothing visible changed → leave the DOM alone
  app.boardSig = sig;

  const keepTop = listEl.scrollTop;
  for (let i = 0; i < st.length; i++) {
    const s = st[i];
    const li = boardRowEl(s.ball.idx, s.ball.name);
    if (listEl.children[i] !== li) listEl.insertBefore(li, listEl.children[i] || null);
    li.children[0].textContent = String(s.rank);
    li.children[4].textContent = s.finished ? '완주' : Math.round(s.progress * 100) + '%';
    li.classList.toggle('is-win', !!s.finished);
    li.classList.toggle('is-follow', app.followIdx === s.ball.idx);
    li.setAttribute('aria-pressed', app.followIdx === s.ball.idx ? 'true' : 'false');
  }
  while (listEl.children.length > st.length) listEl.removeChild(listEl.lastElementChild);
  listEl.scrollTop = keepTop;
  botEl.innerHTML = '';
  sepEl.hidden = true;
  board.classList.toggle('is-idle', app.state === 'idle' || app.state === 'countdown');
  board.classList.toggle('is-racing', app.state === 'racing');
  const followEl = $('boardFollow');
  if (followBall) { followEl.hidden = false; $('followName').textContent = followBall.name; }
  else { followEl.hidden = true; }
  $('boardTitle').textContent = titleTxt;
  $('boardMeta').textContent = metaTxt;
}

// v5: rows are created once per marble and then patched in place.
function boardRowEl(idx, name) {
  let li = app.rowEls.get(idx);
  if (li) return li;
  li = document.createElement('li');
  li.className = 'brow';
  li.dataset.idx = idx;
  li.setAttribute('role', 'button');
  li.setAttribute('tabindex', '0');
  li.title = `${name} 추적하기`;
  const sw = swatchOf(race.balls[idx]);
  li.innerHTML = `<span class="rk"></span><span class="sw" style="background:${sw};color:${sw}"></span><span class="nm">${esc(name)}</span><span class="eye" aria-hidden="true">👁</span><span class="pc"></span>`;
  app.rowEls.set(idx, li);
  return li;
}

// v5: pick a friend in the leaderboard → the follow camera locks onto that marble (tap again or
// press 전체/사선 to release). Selecting the same row twice goes back to chasing the leader.
function pickFollow(idx) {
  if (!race.balls[idx]) return;
  if (app.followIdx === idx) {
    app.followIdx = null;
    toast('추적 해제 · 선두 추격으로 복귀');
    renderBoard();
    return;
  }
  app.followIdx = idx;
  app.cameraMode = 'follow';
  rig.setMode('follow');
  for (const b of document.querySelectorAll('#camSeg button')) b.classList.toggle('is-active', b.dataset.cam === 'follow');
  const nm = race.balls[idx].name;
  if (app.state === 'racing' || app.state === 'done') toast(`👁 ${nm} 추적 중 — 같은 행을 다시 누르면 해제`);
  else toast(`👁 ${nm} 선택 — 출발하면 이 친구를 추적합니다`);
  renderBoard();
}

function modeLabel() {
  if (app.pickMode === 'last') return '🐢 꼴찌 뽑기';
  if (app.pickMode === 'topN') return `🏁 선착순 ${Math.min(app.pickN, race.balls.length || app.pickN)}명`;
  return '🎯 1등 뽑기';
}

function updateHudAll() {
  $('setupCount').textContent = String(race.balls.length);
  $('modeChip').textContent = modeLabel();
  renderBoard();
  updateStartButton();
}

function updateStartButton() {
  const btn = $('btnStart'), ico = $('startIco'), txt = $('startTxt'), clock = $('raceClock');
  const s = app.state;
  if (s === 'idle') {
    btn.classList.remove('is-racing'); btn.disabled = false;
    ico.textContent = '▶'; txt.textContent = '출발!'; clock.textContent = '';
  } else if (s === 'countdown') {
    btn.classList.add('is-racing'); btn.disabled = true;
    ico.textContent = '✦'; txt.textContent = '준비…'; clock.textContent = '';
  } else if (s === 'racing') {
    btn.classList.add('is-racing'); btn.disabled = true;
    ico.textContent = '⏱'; txt.textContent = app.speed === 4 ? '4배속 질주' : '2배속 질주';
    clock.textContent = race.time.toFixed(1) + 's';
  } else {
    btn.classList.remove('is-racing'); btn.disabled = false;
    ico.textContent = '↻'; txt.textContent = '다시 돌리기'; clock.textContent = race.time.toFixed(1) + 's';
  }
}

// ---------------------------------------------------------------- countdown / start / reset
function showCount(text) {
  const el = $('countdown'), sp = $('countdownText');
  sp.textContent = text;
  el.hidden = false;
  sp.style.animation = 'none';
  void sp.offsetWidth; // restart pop animation
  sp.style.animation = '';
}
function hideCount() { $('countdown').hidden = true; }
function clearCountdown() {
  if (app.countdownTimer) { clearInterval(app.countdownTimer); app.countdownTimer = null; }
  hideCount();
}

function beginRace() {
  if (app.state === 'countdown' || app.state === 'racing') return;
  // "다시 돌리기" after a finished race: rebuild the course with a fresh layoutSeed + spawn shuffle
  if (app.state === 'done') loadRace();
  hideWinner(); hideSheet();
  sound.ensure(); sound.click();
  particles.clear();
  for (const m of app.marbles) m.fade = 1;
  app.state = 'countdown';
  updateStartButton();
  renderBoard();
  let n = 3;
  showCount(String(n)); sound.count(n);
  // wall-clock deadline: on a slow device (few fps) setInterval callbacks can only run between long
  // frames, which stretched the 3-2-1 countdown to many seconds — the frame loop ends it on time
  app.countdownEnd = performance.now() + 4 * 380 + 120;
  app.countdownTimer = setInterval(() => {
    n--;
    if (n > 0) { showCount(String(n)); sound.count(n); }
    else if (n === 0) { showCount('출발!'); sound.count(0); }
    else {
      clearInterval(app.countdownTimer); app.countdownTimer = null; hideCount();
      doStart();
    }
  }, 380);
}

function doStart() {
  const seed = (Math.floor(Math.random() * 0xffffffff)) >>> 0;
  race.start(seed);
  app.state = 'racing';
  app.boardTimer = 0;
  app.fadeDone = false;
  syncMarbles(0);
  updateStartButton();
  renderBoard();
}

function resetRace() {
  clearCountdown();
  clearTimeout(app.modalTimer);
  app.state = 'idle';
  loadRace();
}

// ---------------------------------------------------------------- race events
race.on('impact', (ball, tag, impact, kicked, bodyId) => {
  sound.blip(tag, impact, ball.idx);
  if (bodyId != null && app.courseView && (tag === 'bumper' || tag === 'asteroid' || tag === 'bumperDisc' || tag === 'ringBumper')) app.courseView.flash(bodyId);
  if (kicked && app.state === 'racing' && Math.random() < 0.35) {
    const p = ball.body.position;
    particles.spark([p.x, p.y, p.z], (tag === 'bumper' || tag === 'asteroid' || tag === 'bumperDisc' || tag === 'ringBumper') ? '#ff8fe0' : '#7fe9ff', 3, 2.6);
  }
});

// v4 jump pad kick: short bounce chirp + pad flare + purple sparks
race.on('jump', (ball, pad) => {
  sound.jump();
  if (app.courseView) app.courseView.padPulse(pad);
  const p = ball.body.position;
  particles.spark([p.x, p.y, p.z], '#b388ff', 6, 3.4);
});

// Wormhole warp: ring burst + crisp whoosh + sparks at both portals
race.on('warp', (ball, w) => {
  sound.warp();
  if (app.courseView) app.courseView.warpPulse(w);
  particles.spark(w.entry, w.entryColor || '#ff9de2', 8, 3.4);
  particles.spark(w.exit, w.exitColor || '#5ee7ff', 10, 4.4);
});

race.on('finish', (ball) => {
  sound.finish(ball.rank);
  const pt = portalPoint(app.course);
  particles.burst([ball.lastPos[0], ball.lastPos[1], ball.lastPos[2]], { count: 26, speed: 5.5, up: 1, life: 0.9, depth: 0.5 });
  if (ball.rank === 1) particles.burst(pt, { count: 90, speed: 8.5, up: 1.1, life: 1.5 });
});

race.on('done', (result) => onRaceDone(result));

function onRaceDone(result) {
  if (app.state !== 'racing') return;
  app.state = 'done';
  app.lastWinner = result;
  sound.fanfare();
  const pt = portalPoint(app.course);
  particles.burst(pt, { count: 240, speed: 11, up: 1.2, life: 2.3, depth: 0.8 });
  updateStartButton();
  renderBoard();
  clearTimeout(app.modalTimer);
  app.modalTimer = setTimeout(() => showWinner(result), 520);
}

// ---------------------------------------------------------------- winner modal
function showWinner(result) {
  const winners = result.winners;
  const main = winners[0];
  const n = race.balls.length;
  $('wKicker').textContent = result.mode === 'last' ? '🐢 꼴찌 당첨' : result.mode === 'topN' ? `🏁 선착순 ${result.pickN}명` : '🏆 1등 당첨';
  const img = $('wPortrait');
  try { img.src = renderPortrait(marbleSpec(main.num)); } catch (e) { img.removeAttribute('src'); }
  img.alt = main.name;
  $('wName').textContent = main.name;
  const t = result.time.toFixed(1);
  $('wSub').textContent = result.mode === 'last'
    ? `꼴찌 완주 ${t}초 · ${n}명 중 ${n}위`
    : result.mode === 'topN'
      ? `선착순 ${result.pickN}명 · ${t}초`
      : `완주 ${t}초 · ${n}명 중 1위`;

  const order = result.order;
  let rows;
  if (result.mode === 'topN') rows = order.slice(0, result.pickN);
  else if (result.mode === 'last') rows = order.slice(-3);
  else rows = order.slice(0, 3);
  $('wList').innerHTML = rows.map((b) => {
    const sw = swatchOf(b);
    return `<li><span class="r">${b.rank}위</span><span class="sw" style="background:${sw}"></span><span class="n">${esc(b.name)}</span><span class="t">${b.finishTime.toFixed(1)}초</span></li>`;
  }).join('');
  $('wList').hidden = rows.length <= 1 && result.mode !== 'topN';
  $('winnerBackdrop').hidden = false;
  // extra confetti after the modal pops
  const pt = portalPoint(app.course);
  setTimeout(() => particles.burst(pt, { count: 120, speed: 10, up: 1.0, life: 1.8 }), 120);
}

function hideWinner(silent = false) {
  $('winnerBackdrop').hidden = true;
  if (!silent && app.state === 'done') { /* keep state */ }
}

// ---------------------------------------------------------------- setup sheet
function openSheet() {
  const ta = $('namesInput');
  ta.value = app.nameText;
  $('pickN').value = String(app.pickN);
  $('pickNField').hidden = app.pickMode !== 'topN';
  for (const b of document.querySelectorAll('#pickSeg button')) b.classList.toggle('is-active', b.dataset.mode === app.pickMode);
  $('sheetError').hidden = true;
  updateSheetInfo();
  $('setupBackdrop').hidden = false;
}
function hideSheet() { $('setupBackdrop').hidden = true; }

function updateSheetInfo() {
  const { list, truncated } = parseParticipants($('namesInput').value);
  const info = $('namesInfo');
  const n = list.length;
  let msg = `${n}명 · 1~9번은 태양계 행성, 10번부터 자동 생성 우주 마블`;
  if (n > 9) msg = `${n}명 · 1~9번 태양계 행성 + ${n - 9}개 자동 생성 우주 마블`;
  if (truncated > 0) msg += ` (최대 ${MAX_PARTICIPANTS}명 — ${truncated}명 제외)`;
  info.textContent = msg;
  // mark active quick preset
  for (const b of document.querySelectorAll('#quickPresets button')) {
    b.classList.toggle('is-active', presetText(+b.dataset.n) === $('namesInput').value.replace(/\r/g, '').trim());
  }
}

function applySheet() {
  const err = $('sheetError');
  const parsed = parseParticipants($('namesInput').value);
  if (parsed.list.length < MIN_PARTICIPANTS) {
    err.textContent = `참가자를 최소 ${MIN_PARTICIPANTS}명 입력해 주세요.`;
    err.hidden = false;
    return;
  }
  const list = parsed.list.slice(0, MAX_PARTICIPANTS);
  app.nameText = list.map((p) => (p.weight !== 1 ? `${p.name}*${p.weight}` : p.name)).join('\n');
  app.pickN = Math.max(1, Math.min(list.length, Math.max(1, parseInt($('pickN').value, 10) || 1)));
  err.hidden = true;
  hideSheet();
  loadRace();
  toast(parsed.truncated ? `${MAX_PARTICIPANTS}명으로 맞췄어요 · ${app.pickMode === 'last' ? '꼴찌' : app.pickMode === 'topN' ? '선착순 ' + app.pickN + '명' : '1등'} 뽑기` : `${list.length}명 준비 완료!`);
}

function setPickMode(mode) {
  app.pickMode = mode;
  for (const b of document.querySelectorAll('#pickSeg button')) b.classList.toggle('is-active', b.dataset.mode === mode);
  $('pickNField').hidden = mode !== 'topN';
  race.setPick(mode, app.pickN);
  $('modeChip').textContent = modeLabel();
}

// ---------------------------------------------------------------- camera helpers
function computeFollow(lp, info) {
  const cf = app.course.camera;
  const P = { x: lp[0], y: lp[1], z: lp[2] };
  if (typeof cf.follow === 'function') return cf.follow(P, info);
  const off = cf.follow.offset, look = cf.follow.look;
  return { pos: [lp[0] + off[0], lp[1] + off[1], lp[2] + off[2]], target: [lp[0] + look[0], lp[1] + look[1], lp[2] + look[2]] };
}

// speed (u/s, 1× sim units) of the marble the follow camera is riding: picked friend or current leader
function leaderSpeed() {
  if (app.state !== 'racing' && app.state !== 'done') return 0;
  let b = null;
  if (app.followIdx != null) {
    b = race.balls[app.followIdx];
    if (b && b.finished) return 0;
  } else {
    const st = race.standings().find((s) => !s.finished);
    b = st ? st.ball : null;
  }
  if (!b) return 0;
  const v = b.body.velocity;
  return Math.hypot(v.x, v.y, v.z);
}

function leaderPos() {
  if (app.state !== 'racing' && app.state !== 'done') return null;
  // v5: a friend picked in the leaderboard takes priority — keep following until they finish
  if (app.followIdx != null) {
    const fb = race.balls[app.followIdx];
    if (fb) {
      if (fb.finished) return fb.lastPos;
      const q = fb.body.interpolatedPosition;
      return [q.x, q.y, q.z];
    }
  }
  const st = race.standings();
  const leader = st.find((s) => !s.finished);
  if (leader) { const p = leader.ball.body.interpolatedPosition; return [p.x, p.y, p.z]; }
  if (race.finishOrder.length) return race.finishOrder[race.finishOrder.length - 1].lastPos;
  return null;
}

function setCamera(mode) {
  app.cameraMode = mode;
  rig.setMode(mode);
  for (const b of document.querySelectorAll('#camSeg button')) b.classList.toggle('is-active', b.dataset.cam === mode);
  if (app.followIdx != null) { app.followIdx = null; renderBoard(); }
  if (mode === 'follow') {
    const lp = leaderPos();
    if (!lp) toast('출발하면 선두 구슬을 추격합니다');
  }
}

// ---------------------------------------------------------------- layout / resize
function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, stage.soft ? 1 : 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const topH = document.querySelector('.topbar').offsetHeight;
  const dockH = document.querySelector('.dock').offsetHeight;
  rig.setViewport(w, h, { top: topH, bottom: dockH - 6 });
  rig.snap();
}

// ---------------------------------------------------------------- render loop
let lastT = performance.now();
function frame(now) {
  // frame dt cap 0.4 s (physics uses fixed 1/120 sub-steps, so slow devices still keep true
  // 2×/4× pacing: the old 0.1 s cap made a 3-fps software-GL machine run at a quarter speed)
  const dt = Math.min(0.4, Math.max(0.001, (now - lastT) / 1000));
  lastT = now;
  app.t += dt;

  if (!app.paused && (app.state === 'racing' || app.state === 'idle' || app.state === 'countdown')) {
    race.advance(dt, app.state === 'racing' ? app.speed : 1);
  }
  if (app.state === 'countdown' && app.countdownEnd && performance.now() >= app.countdownEnd) {
    clearInterval(app.countdownTimer); app.countdownTimer = null; hideCount(); doStart();
  }
  if (app.courseView) app.courseView.update(dt, app.t);
  syncMarbles(dt);
  particles.update(dt);

  for (const l of stage.starLayers) {
    l.mat.opacity = l.base * (0.8 + 0.2 * Math.sin(app.t * 1.25 + l.phase));
    l.pts.rotation.y += l.speed * dt * 0.25;
  }
  stage.nebula.rotation.z += dt * 0.004;

  if (app.cameraMode === 'follow') {
    const lp = leaderPos();
    if (lp) {
      const f = computeFollow(lp, { speed: leaderSpeed() });
      const nf = { pos: new THREE.Vector3(f.pos[0], f.pos[1], f.pos[2]), target: new THREE.Vector3(f.target[0], f.target[1], f.target[2]), speed01: f.speed01 || 0 };
      // v5: no hard snap — the rig glides with a faster damping rate across big jumps (wormhole)
      rig.follow = nf;
      rig.setLeader(true);
    } else { rig.follow = null; rig.setLeader(null); }
  } else { rig.follow = null; rig.setLeader(null); }
  rig.update(dt);
  if (app.focusCam) {
    camera.position.set(app.focusCam.pos[0], app.focusCam.pos[1], app.focusCam.pos[2]);
    camera.lookAt(app.focusCam.target[0], app.focusCam.target[1], app.focusCam.target[2]);
  }

  if (app.state === 'racing') {
    app.boardTimer += dt;
    if (app.boardTimer >= 0.2) { app.boardTimer = 0; renderBoard(); updateStartButton(); }
  }
  // the winner dialog freezes the race: don't re-render the frozen 3-D scene underneath it (on a
  // slow software-GL device a blurred dialog over a live canvas drops frames to <1 fps)
  if (app.state !== 'done' || $('winnerBackdrop').hidden) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- bind UI
function bind() {
  $('courseTabs').addEventListener('click', (e) => {
    const b = e.target.closest('.ctab'); if (!b) return;
    sound.click();
    setCourse(b.dataset.course);
  });
  $('btnSetup').addEventListener('click', () => { sound.click(); openSheet(); });
  $('sheetClose').addEventListener('click', hideSheet);
  $('setupBackdrop').addEventListener('click', (e) => { if (e.target.id === 'setupBackdrop') hideSheet(); });
  $('namesInput').addEventListener('input', updateSheetInfo);
  $('quickPresets').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $('namesInput').value = presetText(+b.dataset.n);
    updateSheetInfo();
  });
  $('pickSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    setPickMode(b.dataset.mode);
  });
  $('pickNDec').addEventListener('click', () => { const i = $('pickN'); i.value = String(Math.max(1, (+i.value || 1) - 1)); });
  $('pickNInc').addEventListener('click', () => { const i = $('pickN'); i.value = String(Math.min(MAX_PARTICIPANTS, (+i.value || 1) + 1)); });
  $('pickN').addEventListener('change', () => { const i = $('pickN'); i.value = String(Math.max(1, Math.min(MAX_PARTICIPANTS, parseInt(i.value, 10) || 1))); });
  $('btnApply').addEventListener('click', () => { sound.click(); applySheet(); });

  $('camSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    sound.click();
    setCamera(b.dataset.cam);
  });
  // v5: tap / click a leaderboard row to follow that friend's marble
  const onBoardPick = (e) => {
    const row = e.target.closest('.brow'); if (!row) return;
    sound.click();
    pickFollow(+row.dataset.idx);
  };
  $('boardList').addEventListener('click', onBoardPick);
  $('boardList').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('.brow'); if (!row) return;
    e.preventDefault(); sound.click(); pickFollow(+row.dataset.idx);
  });
  $('boardFollow').addEventListener('click', () => { sound.click(); app.followIdx = null; renderBoard(); toast('추적 해제 · 선두 추격으로 복귀'); });
  $('btnSpeed').addEventListener('click', () => {
    app.speed = app.speed === 2 ? 4 : 2;
    updateSpeedButton();
    sound.click();
    updateStartButton();
  });
  $('btnSound').addEventListener('click', () => {
    const on = !sound.enabled;
    sound.enabled = on;
    sound.setEnabled(on);
    $('btnSound').classList.toggle('is-on', on);
    $('btnSound').classList.toggle('is-off', !on);
    $('btnSound').textContent = on ? '🔊' : '🔇';
    $('btnSound').setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('planet-drop-sound', on ? '1' : '0'); } catch (e) { /* ignore */ }
    if (on) sound.click();
  });
  $('btnReset').addEventListener('click', () => { sound.click(); resetRace(); });
  $('btnStart').addEventListener('click', () => {
    if (app.state === 'idle') beginRace();
    else if (app.state === 'done') { hideWinner(); beginRace(); }
  });
  $('btnAgain').addEventListener('click', () => { sound.click(); hideWinner(); beginRace(); });
  $('btnCloseWinner').addEventListener('click', hideWinner);
  $('winnerBackdrop').addEventListener('click', (e) => { if (e.target.id === 'winnerBackdrop') hideWinner(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (!$('setupBackdrop').hidden) hideSheet(); else if (!$('winnerBackdrop').hidden) hideWinner(); }
    if (e.code === 'Space' && $('setupBackdrop').hidden && $('winnerBackdrop').hidden) {
      e.preventDefault();
      if (app.state === 'idle' || app.state === 'done') { hideWinner(); beginRace(); }
    }
  });
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
}

// ---------------------------------------------------------------- boot
try {
  const saved = localStorage.getItem('planet-drop-sound');
  if (saved === '0') { sound.enabled = false; $('btnSound').classList.remove('is-on'); $('btnSound').classList.add('is-off'); $('btnSound').textContent = '🔇'; $('btnSound').setAttribute('aria-pressed', 'false'); }
} catch (e) { /* ignore */ }

bind();
updateSpeedButton();
loadRace();
onResize();
requestAnimationFrame((t) => { lastT = t; requestAnimationFrame(frame); });

// debug / verification hooks
window.__planetDrop = {
  get state() { return app.state; },
  get race() { return race; },
  get app() { return app; },
  get rig() { return rig; },
  get camera() { return camera; },
  setCourse, beginRace, resetRace, setCamera, setPickMode, pickFollow,
  loadRace,
  // verification helper: pin the camera on a stage for a close-up shot (null releases it)
  focusCamera(pos, target) { app.focusCam = pos ? { pos, target } : null; },
  pause(v) { app.paused = !!v; },
  applyNames(text, opts) { app.nameText = text; loadRace(opts || {}); },
  snapshot() {
    const r = race;
    return {
      state: app.state,
      course: app.courseId,
      n: r.balls.length,
      pickMode: r.pickMode, pickN: r.pickN,
      time: +r.time.toFixed(2),
      finished: r.finishOrder.map((b) => ({ num: b.num, name: b.name, rank: b.rank, t: +b.finishTime.toFixed(2) })),
      active: r.activeCount(),
      stats: r.stats,
      cameraMode: app.cameraMode, speed: app.speed,
      followIdx: app.followIdx,
      followName: app.followIdx != null && race.balls[app.followIdx] ? race.balls[app.followIdx].name : null,
      seed: { layout: r.layoutSeed, spawn: r.spawnSeed },
      gimmicks: { fields: r.gravityFields.length, wormholes: r.wormholes.length },
      viewport: { w: innerWidth, h: innerHeight },
      scroll: { doc: document.documentElement.scrollHeight, body: document.body.scrollHeight, ih: window.innerHeight },
      renderer: { soft: stage.soft, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geom: renderer.info.memory.geometries, tex: renderer.info.memory.textures },
    };
  },
  // fast-forward the simulation (for screenshots): advance sim to targetTime seconds
  stepTo(targetTime) {
    let guard = 0;
    while (race.state === 'racing' && race.time < targetTime && guard++ < 5000) {
      race.advance(0.05, 1);
    }
    syncMarbles(0);
  },
};
