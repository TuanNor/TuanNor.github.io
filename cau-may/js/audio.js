// Âm thanh: nhạc hai lớp theo chương, tiếng sáo diều đổi theo độ căng dây, giọng từng loài, tiếng gió mưa.
const SFX = ['roar', 'whale', 'breach', 'splash', 'leap', 'whoosh', 'dash', 'snap', 'bite', 'thunder', 'thunder2', 'charge', 'flame', 'crash'], LOOP = { wind: 16, wind2: 13, rain: 11, flag: 10, creak: 3.1 }, PAD = 0.25;
const VOICE = { com: ['glock', 12, 0.5], carp: ['tranh', 0, 0.9], chuon: ['nguyet', 0, 0.95], duoi: ['clar', -12, 0.75], ong: ['hop', 0, 0.9], rua: ['cello', -12, 0.95], hac: ['clar', 0, 0.55], nguyet: ['nguyet', 0, 0.95], chuong: ['chuong', 12, 0.55], sao: ['sao', 0, 0.62] };
const VO = { sao: [0.04, 0.55, 0.9], ong: [0.12, 1.2, 1.6], rua: [0.09, 0.9, 1.3], hac: [0.03, 0.5, 0.8] }, NEXT = { dawn: 'dusk', dusk: 'night', night: 'storm', storm: 'dusk', deep: 'ketthuc' }; // giọng ngân: vào, giữ, tắt
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export class Audio {
  constructor() { this.on = true; this.b = {}; this.l = {}; this.mus = null; this.want = null; this.drv = 0; this.last = {}; }
  async _get(n) { if (this.b[n]) return this.b[n]; const r = await fetch(`audio/${n}.mp3`); if (!r.ok) throw new Error(n); return this.b[n] = await this.c.decodeAudioData(await r.arrayBuffer()); }
  async load(tick) { // tải trước phần cần ngay; nhạc các chương sau tải dần khi đang chơi
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.c = new AC({ latencyHint: 'interactive' }); this.out = c.createGain(); this.out.gain.value = 0; const cp = c.createDynamicsCompressor(); cp.threshold.value = -12; cp.ratio.value = 3; cp.attack.value = 0.006; cp.release.value = 0.22; const lm = c.createDynamicsCompressor(); lm.threshold.value = -4; lm.knee.value = 0; lm.ratio.value = 20; lm.attack.value = 0.001; lm.release.value = 0.12; const end = this.end = c.createGain(); end.gain.value = 0.82; this.out.connect(cp); cp.connect(lm); lm.connect(end); end.connect(c.destination); // chặn đỉnh để không bao giờ vỡ tiếng
      const bus = v => { const g = c.createGain(); g.gain.value = v; g.connect(this.out); return g; }; this.bm = bus(0.72); this.bs = bus(0.9); this.bv = bus(0.9); const n = Math.floor(c.sampleRate * 2.8), ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += ((Math.random() * 2 - 1) - lp) * (0.62 - 0.5 * t); d[i] = lp * Math.pow(1 - t, 3.2); } } const cv = this.rv = c.createConvolver(); cv.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.55; cv.connect(rg); rg.connect(this.out);
      this.bank = await (await fetch('audio/giong.json')).json(); await tick(Promise.all([this._get('giong'), ...SFX.map(s => this._get(s)), ...Object.keys(LOOP).map(s => this._get(s))])); await tick(Promise.all([this._get('dawn_A'), this._get('dawn_B')]));
      for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => { if (this.live && !this.hush && c.state !== 'running') c.resume(); }, { passive: true });
    } catch (e) { console.warn('Âm thanh không tải được, game vẫn chơi được:', e.message); this.c = null; }
  }
  start() { // gọi từ cú chạm đầu tiên
    const c = this.c; if (!c || this.live) { c?.resume(); return; } this.live = true; c.resume(); this.out.gain.setTargetAtTime(this.on ? 1 : 0, c.currentTime, 0.4);
    for (const n in LOOP) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.b[n]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOP[n]; g.gain.value = 0; s.connect(g); g.connect(this.bs); s.start(0, PAD + Math.random() * 2); this.l[n] = { s, g }; }
    const F = this.fl = { g: c.createGain(), f: c.createBiquadFilter(), v: [] }; F.g.gain.value = 0; F.f.type = 'lowpass'; F.f.frequency.value = 2400; F.f.connect(F.g); F.g.connect(this.bv); F.g.connect(this.rv); const b = this.bank.sao[1]; F.base = b[1]; for (let i = 0; i < 2; i++) { const s = c.createBufferSource(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (p.pan) p.pan.value = i ? 0.22 : -0.22; s.buffer = this._flute(b); s.loop = true; s.detune.value = i ? 5 : -5; s.connect(p); p.connect(F.f); s.start(0, i * 0.7); F.v.push(s); }
    if (this.want) { const w = this.want; this.want = null; this.music(w); }
  }
  _flute([t0]) { // cắt đoạn ngân của sáo thành vòng lặp liền mạch
    const B = this.b.giong, sr = B.sampleRate, L = Math.floor(sr * 2.0), X = Math.floor(sr * 0.5), o = Math.floor((t0 + 0.9) * sr), out = this.c.createBuffer(1, L, sr), d = out.getChannelData(0), a = B.getChannelData(0); for (let i = 0; i < L; i++) { let v = a[o + i]; if (i < X) { const w = i / X; v = v * Math.sqrt(w) + a[o + L + i] * Math.sqrt(1 - w); } d[i] = v; } return out;
  }
  note(semi, kind, vel = 0.8, pan = 0) {
    if (!this.live) return; const [bk, tr, k] = VOICE[kind] || VOICE.sao; this._play(bk, 62 + semi + tr, vel * k, pan, VO[kind] || [0.002, 9, 0.6]); if (kind === 'ong') this._play('cello', 38 + semi, vel * 0.5, -pan, [0.2, 1.4, 1.8]);
  }
  _play(bk, m, v, pan, [at, hold, rel]) {
    const c = this.c, L = this.bank[bk]; if (!L) return; let b = L[0]; for (const q of L) if (Math.abs(q[1] - m) < Math.abs(b[1] - m)) b = q; const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + 0.005, r = 2 ** ((m - b[1]) / 12), dur = (b[2] + b[3]) / r; s.buffer = this.b.giong; s.playbackRate.value = r; const h = Math.min(hold, dur - rel * 0.5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.setValueAtTime(v, t + Math.max(at, h)); g.gain.setTargetAtTime(0, t + Math.max(at, h), rel / 3); s.connect(g); let o = g; if (c.createStereoPanner) { o = c.createStereoPanner(); o.pan.value = clamp(pan, -1, 1) * 0.5; g.connect(o); } o.connect(this.bv); const w = c.createGain(); w.gain.value = 0.55; o.connect(w); w.connect(this.rv); s.start(t, b[0], b[2] + b[3]);
  }
  _shot(n, v = 1, r = 1, wet = 0, bus = this.bs) { const c = this.c, now = c.currentTime; if (now - (this.last[n] || -9) < 0.07) return; this.last[n] = now; const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.b[n]; if (!s.buffer) return; s.playbackRate.value = r; g.gain.value = v; s.connect(g); g.connect(bus); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w); w.connect(this.rv); } s.start(); return s; }
  sfx(n) {
    if (!this.live) return; const R = () => 0.94 + Math.random() * 0.12; const seq = (a, k, d, v) => a.forEach((s, i) => setTimeout(() => this.live && !this.hush && this.note(s, k, v), i * d));
    switch (n) {
      case 'whoosh': this._shot('whoosh', 0.55, R()); break; case 'launch': this._shot('flame', 0.35, 0.8); seq([2, 7, 12, 14], 'tranh_', 90, 0.5); break; case 'tick': this.note(12, 'chuong', 0.32); break;
      case 'phrase': seq([7, 12, 19], 'carp', 85, 0.55); break; case 'good': seq([12, 14, 19], 'chuong', 70, 0.6); break; case 'calm': seq([0, 5, 7, 12, 14, 19], 'carp', 130, 0.62); break; case 'lost': seq([9, 7, 2], 'duoi', 240, 0.5); break;
      case 'flame': this._shot('flame', 0.85, R()); this.note([0, 5, 9, 12][Math.floor(Math.random() * 4)] + 12, 'chuong', 0.45); break; case 'warn': seq([19, 24], 'com', 120, 0.95); this._shot('charge', 0.35, 1.5); break;
      case 'leap': this._shot('leap', 0.8, R()); break; case 'splash': this._shot('splash', 0.6, R()); break; case 'dash': this._shot('dash', 0.7, R()); break; case 'bite': this._shot('bite', 0.95, R()); break; case 'snap': this._shot('snap', 1.0, R()); break; case 'turn': this._shot('splash', 0.16, 1.5 * R()); break;
      case 'charge': this._shot('charge', 0.55, 0.8); break; case 'thunder': this._shot('thunder', 0.95, R()); break; case 'thunderfar': this._shot('thunder2', 0.5, 0.85 + Math.random() * 0.2); break; case 'roar': setTimeout(() => this._shot('roar', 0.95), 350); break; case 'rise': this._shot('thunder2', 0.6, 0.7); this._shot('whoosh', 0.7, 0.6); break;
      case 'whale': this._shot('whale', 0.85, 0.96 + Math.random() * 0.08); break; case 'breach': this._shot('breach', 1.0); break; case 'crash': this._shot('crash', 0.95, R()); break; case 'near': this._shot('dash', 0.4, 0.7); break;
      case 'letgo': this._shot('snap', 0.35, 0.6); this._shot('whoosh', 0.8, 0.8); break; case 'farflute': break; case 'gust': this._shot('whoosh', 0.6, 0.55 + Math.random() * 0.1); break; case 'wrong': this.note(-5, 'duoi', 0.4); break; case 'phao': this._shot('flame', 0.7, 0.55 + Math.random() * 0.5); this._shot('snap', 0.28, 0.5 + Math.random() * 0.4); break; case 'chirp': this.note([19, 21, 24, 26][Math.floor(Math.random() * 4)], 'com', 0.35); break;
    }
  }
  async music(id) { // nhạc hai lớp: A luôn chạy, B vào lúc gay cấn
    this.want = id; if (!this.c || !this.live) return; const c = this.c, old = this.mus; if (old?.id === id) return; if (id === 'thinh') { this._stop(old, 0.5); this.mus = null; return; }
    const f = id === 'after' ? 'dawn' : id, one = id === 'ketthuc', solo = one || id === 'deep'; let A, B; try { [A, B] = await Promise.all([this._get(f + '_A'), solo ? null : this._get(f + '_B')]); } catch { return; } if (this.want !== id || this.mus?.id === id) return; this._stop(this.mus, one ? 0.25 : 2.6);
    const L = this.bank._len[f], t = c.currentTime + 0.08, m = this.mus = { id, t, s: [], a: c.createGain(), b: c.createGain() }; m.a.connect(this.bm); m.b.connect(this.bm); m.b.gain.value = 0; m.a.gain.setValueAtTime(one ? 1 : 0.0001, t); if (!one) m.a.gain.linearRampToValueAtTime(1, t + 2.2);
    for (const [bf, g] of [[A, m.a], [B, m.b]]) if (bf) { const s = c.createBufferSource(); s.buffer = bf; if (!one) { s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + L; } s.connect(g); s.start(t, PAD); m.s.push(s); } this.drive(this.drv);
    const nx = NEXT[f]; for (const k of Object.keys(this.b)) if (/_[AB]$/.test(k) && ![f, nx].includes(k.slice(0, -2))) delete this.b[k]; /* nhạc vùng cũ: trả lại bộ nhớ */ if (nx) setTimeout(() => { if (this.mus !== m) return; this._get(nx + '_A').catch(() => {}); if (nx !== 'ketthuc') this._get(nx + '_B').catch(() => {}); }, 6000);
  }
  preload(id) { if (this.c) { this._get(id + '_A').catch(() => {}); } }
  beat(spb) { const m = this.mus; return this.live && !this.hush && m && this.c.state === 'running' ? (this.c.currentTime - m.t - (this.c.outputLatency || 0) * 0.5) / spb : NaN; } // đang ở phách thứ mấy của bài
  _stop(m, d) { if (!m) return; const t = this.c.currentTime; for (const g of [m.a, m.b]) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, d / 3); } for (const s of m.s) s.stop(t + d * 2 + 0.2); }
  drive(v) { this.drv = v; const m = this.mus; if (!m || !this.live) return; const t = this.c.currentTime; m.b.gain.cancelScheduledValues(t); m.b.gain.setTargetAtTime(v ? 0.95 : 0, t, v ? 0.35 : 1.1); }
  update(dt, o) { // o: {t căng 0..1, hold, wind, rain, gone, tug}
    if (!this.live) return; const t = this.c.currentTime, k = (this._k = (this._k || 0) + dt); if (k < 0.033) return; this._k = 0; const set = (n, v) => this.l[n].g.gain.setTargetAtTime(v, t, 0.18); set('wind', 0.16 + 0.10 * o.wind); set('wind2', clamp(o.wind - 0.12, 0, 1) * 0.55); set('rain', o.rain * 0.85); set('flag', o.gone ? 0 : 0.10 + 0.14 * o.wind + (o.tug ? 0.10 : 0)); set('creak', o.tug && o.hold ? clamp((o.t - 0.62) * 1.5, 0, 0.55) : 0);
    const F = this.fl, T = clamp(o.t, 0, 1.2), semi = T < 0.36 ? -5 + T * 14 : T < 0.72 ? 0 + (T - 0.36) * 19.4 : 7 + (T - 0.72) * 24; F.g.gain.setTargetAtTime(o.gone ? 0 : o.tug ? 0.10 + 0.17 * T : 0.05 + 0.10 * T, t, 0.12); F.f.frequency.setTargetAtTime(900 + 3200 * T, t, 0.1); for (const s of F.v) s.playbackRate.setTargetAtTime(2 ** ((62 + semi - F.base) / 12), t, 0.09);
  }
  mute(m) { this.on = !m; if (this.live) this.out.gain.setTargetAtTime(m ? 0 : 1, this.c.currentTime, 0.1); }
  pause(p) { this.hush = p; if (!this.live) return; if (p) this.c.suspend(); else this.c.resume(); }
}
VOICE.tranh_ = ['tranh', 0, 0.8];
