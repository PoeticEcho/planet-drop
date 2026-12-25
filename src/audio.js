// Tiny Web Audio synth: bounce blips, boost whooshes, countdown beeps, finish fanfare.
export class Sound {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
    this.lastBlip = 0;
    this.lastWarp = 0;
    this.lastJump = 0;
    this.blipsInWindow = 0;
    this.windowStart = 0;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { this.ctx = new AC(); } catch (e) { return null; }
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setEnabled(v) {
    this.enabled = v;
    if (this.master) this.master.gain.value = v ? 0.5 : 0;
  }

  _tone({ freq = 440, type = 'sine', dur = 0.12, gain = 0.08, slideTo = null, delay = 0, attack = 0.005 }) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  _noise({ dur = 0.25, gain = 0.05, from = 800, to = 2600 }) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.Q.value = 1.2;
    flt.frequency.setValueAtTime(from, ctx.currentTime);
    flt.frequency.exponentialRampToValueAtTime(to, ctx.currentTime + dur);
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(flt); flt.connect(g); g.connect(this.master);
    src.start();
  }

  // impact sound — throttled so a 100-marble pile-up stays a pleasant patter
  blip(tag, impact = 2, ballIdx = 0) {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastBlip < 38) return;
    if (now - this.windowStart > 500) { this.windowStart = now; this.blipsInWindow = 0; }
    if (this.blipsInWindow > 9) return;
    this.lastBlip = now; this.blipsInWindow++;
    const pitchVar = 1 + ((ballIdx * 37) % 11 - 5) * 0.035;
    const strength = Math.min(1, impact / 7);
    const bases = { bumper: 620, bumperDisc: 900, sweeper: 430, peg: 760, spinner: 520, asteroid: 300, surface: 240, ramp: 250, board: 230, rail: 340, funnelWall: 380, island: 480, rimWall: 320, solid: 260, hidden: 240, wheel: 430, seesaw: 300, shutterGate: 540, shutterPost: 320, ringBumper: 700 };
    const base = (bases[tag] || 260) * pitchVar;
    if (tag === 'bumper' || tag === 'bumperDisc' || tag === 'sweeper' || tag === 'peg' || tag === 'spinner' || tag === 'asteroid' || tag === 'island') {
      this._tone({ freq: base, slideTo: base * (tag === 'bumperDisc' ? 1.6 : 1.45), type: 'triangle', dur: tag === 'bumperDisc' ? 0.14 : 0.11, gain: 0.05 + strength * 0.07 });
    } else {
      this._tone({ freq: base, slideTo: base * 0.82, type: 'sine', dur: 0.07, gain: 0.025 + strength * 0.04 });
    }
  }

  boost() {
    if (!this.enabled) return;
    this._noise({ dur: 0.22, gain: 0.035, from: 600, to: 3200 });
  }

  // wormhole warp: crisp descending whoosh + warble ping
  warp() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastWarp < 55) return;
    this.lastWarp = now;
    this._noise({ dur: 0.34, gain: 0.055, from: 3000, to: 420 });
    this._tone({ freq: 1240, slideTo: 210, type: 'sine', dur: 0.3, gain: 0.085 });
    this._tone({ freq: 1860, slideTo: 540, type: 'triangle', dur: 0.17, gain: 0.035, delay: 0.02 });
  }

  // v4 jump pad: quick springy bounce chirp (throttled so a pile of kicks stays soft)
  jump() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastJump < 45) return;
    this.lastJump = now;
    this._tone({ freq: 320, slideTo: 880, type: 'triangle', dur: 0.13, gain: 0.075 });
    this._tone({ freq: 640, slideTo: 1420, type: 'sine', dur: 0.09, gain: 0.035, delay: 0.02 });
  }

  count(n) {
    this._tone({ freq: n <= 0 ? 880 : 440 + (3 - n) * 60, type: 'triangle', dur: 0.16, gain: 0.09 });
    if (n <= 0) this._tone({ freq: 1320, type: 'sine', dur: 0.3, gain: 0.06, delay: 0.02 });
  }

  finish(rank) {
    if (!this.enabled) return;
    if (rank <= 3) {
      const seq = rank === 1 ? [784, 988, 1175, 1568] : [660, 880, 1100];
      seq.forEach((f, i) => this._tone({ freq: f, type: 'triangle', dur: 0.22, gain: 0.075, delay: i * 0.07 }));
    } else {
      this._tone({ freq: 520, slideTo: 660, type: 'sine', dur: 0.14, gain: 0.05 });
    }
  }

  fanfare() {
    if (!this.enabled) return;
    const seq = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
    seq.forEach((f, i) => {
      this._tone({ freq: f, type: 'triangle', dur: 0.5, gain: 0.085, delay: i * 0.1 });
      this._tone({ freq: f * 2, type: 'sine', dur: 0.4, gain: 0.03, delay: i * 0.1 + 0.01 });
    });
    for (let i = 0; i < 6; i++) this._tone({ freq: 2093 + i * 260, type: 'sine', dur: 0.3, gain: 0.03, delay: 0.62 + i * 0.045 });
  }

  click() { this._tone({ freq: 700, slideTo: 980, type: 'triangle', dur: 0.06, gain: 0.045 }); }
}
