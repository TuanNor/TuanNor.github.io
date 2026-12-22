// Tiếng tạm tổng hợp bằng code. Sau này thay bằng 4 track xuất từ REAPER.
// Mỗi nhạc cụ được chia sẵn thành 16 phách. Đánh trúng phách nào thì phách đó mới kêu.
// Vòng hợp âm: Am - F - C - G, mỗi hợp âm một ô nhịp.
const Score = {
  // [lệch so với phách (theo phách), tiếng]
  trong: [
    [[0,'k'],[.5,'h']], [[0,'s'],[.5,'h']], [[0,'k'],[.5,'k']], [[0,'s'],[.5,'h']],
    [[0,'k'],[.5,'h']], [[0,'s'],[.75,'k']], [[0,'h'],[.5,'k']], [[0,'s'],[.5,'h']],
    [[0,'k'],[.5,'h']], [[0,'s'],[.5,'h']], [[0,'k'],[.5,'k']], [[0,'s'],[.5,'h'],[.75,'h']],
    [[0,'k'],[.5,'h']], [[0,'s'],[.5,'k']], [[0,'t'],[.5,'t']], [[0,'s'],[.25,'s'],[.5,'t'],[.75,'t']],
  ],
  // [lệch, nốt MIDI, độ dài theo phách]
  bass: [
    [[0,45,.9]], [[.5,45,.4]], [[0,52,.9]], [[0,43,.4],[.5,45,.4]],
    [[0,41,1]], [[0,41,.4],[.5,48,.4]], [[0,45,.9]], [[.5,43,.4]],
    [[0,48,.9]], [[0,43,.9]], [[0,48,.4],[.5,50,.4]], [[0,52,.9]],
    [[0,43,.9]], [[.5,50,.4]], [[0,47,.4],[.5,50,.4]], [[0,43,.4],[.5,44,.4]],
  ],
  guitar: [
    [[0,57],[.5,64]], [[0,69],[.5,64]], [[0,72],[.5,69]], [[0,64],[.5,60]],
    [[0,53],[.5,60]], [[0,65],[.5,69]], [[0,72],[.5,69]], [[0,65],[.5,60]],
    [[0,60],[.5,64]], [[0,67],[.5,72]], [[0,76],[.5,72]], [[0,67],[.5,64]],
    [[0,55],[.5,62]], [[0,67],[.5,71]], [[0,74],[.5,71]], [[0,67],[.25,69],[.5,71],[.75,74]],
  ],
  sao: [
    [[0,76,.95]], [[0,74,.45],[.5,76,.45]], [[0,72,.95]], [[0,69,.95]],
    [[0,77,.95]], [[0,76,.45],[.5,74,.45]], [[0,72,.95]], [[0,69,.45],[.5,72,.45]],
    [[0,79,.95]], [[0,76,.95]], [[0,74,.45],[.5,72,.45]], [[0,76,.95]],
    [[0,74,.95]], [[0,71,.45],[.5,74,.45]], [[0,79,.95]], [[0,74,.45],[.5,71,.45]],
  ],
  pad: [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]],
};
class Sound {
  constructor(cfg) { this.cfg = cfg; this.beat = 60 / cfg.bpm; this.ctx = null; this.vol = 1; }
  start() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      this.ctx = new C({ latencyHint: 'interactive' });
      const c = this.ctx, comp = c.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 3;
      this.out = c.createGain(); this.out.gain.value = 0.7 * this.vol;
      this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000;
      this.out.connect(this.lp); this.lp.connect(comp); comp.connect(c.destination);
      const lv = { trong: .8, bass: .42, guitar: .52, sao: .24, nen: .5, fx: .44, fxr: .44 };
      this.bus = {};
      for (const k in lv) { const g = c.createGain(); g.gain.value = lv[k]; g.connect(this.out); this.bus[k] = g; }
      const n = c.sampleRate, nb = c.createBuffer(1, n, n), d = nb.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = nb; this.plucks = {};
      // phòng thu nhỏ: chút vang cho tiếng gảy, sáo và hiệu ứng, để trống và bass khô
      const L2 = Math.floor(n * .85), ib = c.createBuffer(2, L2, n); for (let h = 0; h < 2; h++) { const q = ib.getChannelData(h); let lp = 0; for (let i = 0; i < L2; i++) { lp += .45 * ((Math.random() * 2 - 1) - lp); q[i] = lp * Math.pow(1 - i / L2, 3.2); } }
      const rv = c.createConvolver(), rg = c.createGain(); rv.buffer = ib; rg.gain.value = .5; rv.connect(rg); rg.connect(this.out);
      for (const [k, a] of [['guitar', .3], ['sao', .4], ['fxr', .6], ['trong', .06]]) { const g = c.createGain(); g.gain.value = a; this.bus[k].connect(g); g.connect(rv); }
      for (const b of Score.guitar) for (const x of b) this.pluck(x[1]);
    }
    return this.ctx.resume();
  }
  hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  latency() { return (this.ctx.outputLatency || this.ctx.baseLatency || 0); }
  setVol(v) { this.vol = v; if (this.out) this.out.gain.setTargetAtTime(0.7 * v, this.ctx.currentTime, .02); }

  env(dest, when, peak, dur, att = .003) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + att);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(att + .01, dur));
    g.connect(dest); return g;
  }
  osc(type, f, when, dur, dest) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, when);
    o.connect(dest); o.start(when); o.stop(when + dur + .05); return o;
  }
  noise(when, dur, peak, type, f, dest) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const q = this.ctx.createBiquadFilter(); q.type = type; q.frequency.value = f;
    s.connect(q); q.connect(this.env(dest, when, peak, dur, .001)); s.start(when, Math.random() * .5, dur + .05);
  }
  drum(k, when, v) {
    const d = this.bus.trong;
    if (k === 'k') { const o = this.osc('sine', 130, when, .2, this.env(d, when, .95 * v, .2)); o.frequency.exponentialRampToValueAtTime(48, when + .09); }
    if (k === 's') { this.noise(when, .15, .5 * v, 'highpass', 1500, d); this.osc('triangle', 195, when, .1, this.env(d, when, .4 * v, .1)); }
    if (k === 'h') this.noise(when, .045, .22 * v, 'highpass', 7500, d);
    if (k === 't') { const o = this.osc('sine', 190, when, .2, this.env(d, when, .7 * v, .2)); o.frequency.exponentialRampToValueAtTime(100, when + .15); }
  }
  // Dây gảy theo cách Karplus–Strong: tiếng dây mộc, không méo
  pluck(m) {
    if (this.plucks[m]) return this.plucks[m];
    const sr = this.ctx.sampleRate, f = this.hz(m), N = Math.round(sr / f - .5), len = Math.floor(sr * .9);
    const b = this.ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < N; i++) { lp += .55 * ((Math.random() * 2 - 1) - lp); d[i] = lp; }
    for (let i = N; i < len; i++) d[i] = .997 * .5 * (d[i - N] + (i > N ? d[i - N - 1] : 0));
    for (let i = 0; i < 1500; i++) d[len - 1 - i] *= i / 1500;
    return (this.plucks[m] = { b, rate: f / (sr / (N + .5)) });
  }
  note(track, n, when, v) {
    const c = this.ctx, B = this.beat;
    if (track === 'trong') return this.drum(n[1], when, v);
    if (track === 'guitar') {
      const p = this.pluck(n[1]), s = c.createBufferSource(), g = c.createGain();
      s.buffer = p.b; s.playbackRate.value = p.rate; g.gain.value = .9 * v; s.connect(g); g.connect(this.bus.guitar); s.start(when); return;
    }
    const f = this.hz(n[1]), dur = n[2] * B;
    if (track === 'bass') {
      const e = this.env(this.bus.bass, when, .8 * v, dur + .06, .008);
      this.osc('triangle', f, when, dur, e);
      const h = c.createGain(); h.gain.value = .22; h.connect(e); this.osc('sine', f * 2, when, dur, h);
    } else {
      const g = c.createGain(); g.connect(this.bus.sao);
      g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(.7 * v, when + .04);
      g.gain.setValueAtTime(.7 * v, when + dur - .06); g.gain.linearRampToValueAtTime(0, when + dur);
      const o = this.osc('sine', f, when, dur, g), h = c.createGain(); h.gain.value = .16; h.connect(g); this.osc('sine', f * 2, when, dur, h);
      const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5; lg.gain.setValueAtTime(0, when); lg.gain.linearRampToValueAtTime(f * .006, when + .25);
      l.connect(lg); lg.connect(o.frequency); l.start(when); l.stop(when + dur + .05);
      this.noise(when, .06, .12 * v, 'bandpass', f * 2, this.bus.sao);
    }
  }
  // Mở tiếng một phách của một nhạc cụ. Bấm trễ thì nốt đầu kêu ngay, nốt sau vẫn đúng chỗ.
  playBeat(track, b, at, q) {
    const now = this.ctx.currentTime + .002, v = q === 2 ? 1 : .8;
    for (const n of Score[track][b]) this.note(track, n, Math.max(now, at + n[0] * this.beat), v);
  }
  background(ab, at) {
    const b = ((ab % 16) + 16) % 16;
    // tiếng mõ gõ từng phách, phách đầu ô nhịp cao hơn: nghe là biết lúc đánh
    const hz = b % 4 ? 880 : 1320; this.osc('sine', hz, at, .06, this.env(this.bus.nen, at, b % 4 ? .5 : .7, .06, .001)); this.noise(at, .02, .2, 'bandpass', hz * 2, this.bus.nen);
    if (ab >= 0 && b % 4 === 0) for (const m of Score.pad[b >> 2]) {
      const g = this.ctx.createGain(), d = this.beat * 4;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05, at + .35);
      g.gain.setValueAtTime(.05, at + d - .3); g.gain.linearRampToValueAtTime(0, at + d + .1);
      g.connect(this.bus.nen); this.osc('triangle', this.hz(m), at, d + .1, g);
    }
  }
  // ---- tiếng động: chất gỗ, băng từ, nam châm; cao độ nằm trong giọng La thứ để hợp nhạc ----
  tone(type, f0, f1, t, dur, v, dest, att) { const o = this.osc(type, f0, t, dur, this.env(dest, t, v, dur, att)); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur); return o; }
  sweep(t, dur, v, f0, f1, q, dest, att = .01) {
    const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = this.noiseBuf; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + dur);
    s.connect(b); b.connect(this.env(dest, t, v, dur, att)); s.start(t, Math.random() * .4, dur + .05);
  }
  fx(k, v = 1) {
    if (!this.ctx) return; const t = this.ctx.currentTime + .002, d = this.bus.fx, w = this.bus.fxr;
    // nút bấm và tay người chơi
    if (k === 'tap') { this.noise(t, .014, .3, 'bandpass', 2600, d); this.tone('sine', 520, 300, t, .035, .16, d, .001); }
    if (k === 'off') { this.noise(t, .05, .28, 'lowpass', 600, d); this.tone('triangle', 175, 120, t, .07, .22, d, .002); }
    if (k === 'click') { this.noise(t, .012, .5, 'bandpass', 3200, d); this.noise(t + .045, .02, .4, 'bandpass', 1500, d); this.tone('sine', 160, 110, t + .045, .05, .3, d, .001); }
    // đòn trúng thùng loa gỗ: đầu gõ khô, thân quanh 164 Hz
    if (k === 'thunk') { this.noise(t, .018, .36 * v, 'bandpass', 2100, d); this.tone('triangle', 230, 158, t, .11, .42 * v, d, .001); }
    if (k === 'pick') { this.noise(t, .012, .22, 'highpass', 3800, d); this.tone('sine', 660, 640, t, .06, .1, d, .001); }
    if (k === 'heal') { this.tone('sine', 1319, 0, t, .22, .17, w, .01); this.tone('sine', 1760, 0, t + .06, .26, .15, w, .01); }
    if (k === 'block') { this.tone('sine', 330, 294, t, .16, .3, w, .002); this.noise(t, .02, .16, 'bandpass', 1300, d); }
    if (k === 'chord') { [69, 76, 81, 84].forEach((m, i) => this.tone('sine', this.hz(m), 0, t + i * .018, .5, .1, w, .004)); this.sweep(t, .3, .12, 3000, 9000, 1, w); }
    // boss: màng loa thở, nam châm rít, thùng gỗ nặng
    if (k === 'puff') { this.tone('sine', 150, 62, t, .16, .42, d, .003); this.sweep(t, .14, .26, 900, 260, .8, d); }
    if (k === 'spit') { this.tone('sine', 230, 120, t, .09, .24, d, .002); this.sweep(t, .08, .16, 1500, 600, 1, d); }
    if (k === 'rise') { this.sweep(t, .46, .24, 260, 1700, 2, d, .3); this.tone('triangle', 82, 165, t, .46, .2, d, .3); }
    if (k === 'slam') { this.tone('sine', 120, 41, t, .38, .95, d, .002); this.noise(t, .05, .6, 'bandpass', 900, d); this.sweep(t, .45, .36, 700, 120, .7, w); this.tone('triangle', 190, 120, t + .012, .1, .35, d, .001); }
    if (k === 'hurt') { this.noise(t, .1, .5, 'lowpass', 1100, d); this.tone('triangle', 311, 147, t, .17, .5, d, .002); this.tone('triangle', 330, 156, t, .17, .3, d, .002); }
    if (k === 'warn') { for (let i = 0; i < 4; i++) { this.tone('triangle', 659, 0, t + i * .25, .1, .24, w, .004); this.tone('triangle', 622, 0, t + i * .25 + .1, .1, .2, w, .004); } this.tone('sine', 110, 220, t, 1.9, .16, d, .5); }
    if (k === 'whoosh') { this.sweep(t, .5, .95, 400, 2400, 1.4, w, .12); this.tone('triangle', 220, 440, t, .4, .16, d, .05); }
    // băng từ: tua, đứt, chùng
    if (k === 'print') { for (let i = 0; i < 7; i++) this.tone('triangle', 700 + i * 190, 900 + i * 210, t + i * .022, .03, .1, w, .002); this.noise(t + .17, .015, .5, 'bandpass', 2800, d); this.tone('sine', 170, 120, t + .17, .07, .4, d, .001); }
    if (k === 'break') { this.tone('triangle', 880, 70, t, .7, .4, w, .003); this.tone('triangle', 932, 66, t + .02, .66, .22, w, .003); for (let i = 0; i < 9; i++) this.noise(t + i * .036, .02, .42 - i * .035, 'bandpass', 3400 - i * 210, d); }
    if (k === 'save') { this.noise(t, .03, .5, 'bandpass', 2400, d); this.tone('triangle', 988, 960, t, .3, .26, w, .001); [76, 81, 88].forEach((m, i) => this.tone('sine', this.hz(m), 0, t + .05 + i * .06, .32, .18, w, .004)); }
    if (k === 'phase') { this.tone('triangle', 220, 55, t, .9, .5, w, .01); this.noise(t, .06, .5, 'bandpass', 1400, d); this.noise(t + .09, .05, .4, 'bandpass', 900, d); this.sweep(t, .9, .3, 2600, 200, 1.2, w); }
    if (k === 'dying') { for (let i = 0; i < 6; i++) { this.noise(t + i * .167, .04, .4, 'bandpass', 1200 + i * 150, d); this.tone('triangle', 200 + i * 35, 120, t + i * .167, .1, .36, d, .002); } const b = t + 1; this.tone('sine', 130, 33, b, .8, 1, d, .002); this.noise(b, .09, .7, 'bandpass', 1100, d); this.sweep(b, 1.1, .5, 2600, 140, .7, w); [57, 64, 69, 73, 76, 81].forEach((m, i) => this.tone('triangle', this.hz(m), 0, b + .12 + i * .05, 1.5, .13, w, .01)); }
    if (k === 'win') [69, 73, 76, 81].forEach((m, i) => this.tone('sine', this.hz(m), 0, t + i * .07, .5, .16, w, .005));
  }
  // Thua: cả bản nhạc chùng xuống như băng bị ngắt điện
  tapeStop() { const t = this.ctx.currentTime; this.lp.frequency.cancelScheduledValues(t); this.lp.frequency.setValueAtTime(9000, t); this.lp.frequency.exponentialRampToValueAtTime(130, t + .9); this.tone('triangle', 294, 36, t, 1, .5, this.bus.fx, .01); this.tone('triangle', 440, 52, t, 1, .3, this.bus.fx, .01); }
  normal() { const t = this.ctx.currentTime; this.lp.frequency.cancelScheduledValues(t); this.lp.frequency.setValueAtTime(20000, t); }
}
