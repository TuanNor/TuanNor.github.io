// Bộ máy âm thanh: WebAudio thuần, không thư viện. (Studio Xanh - tiếng động giữ). Bảng tiếng ở audiobang.js, file tiếng ở audio/ (dựng bằng audio/xuong/dung.py).
//
// Phần khác chỉ gọi: unlock() · preload(id, tiếnĐộ) · start(w) · on(e, w) · update(dt, w) · stop() · scene(tên) · ui(tên, k) · vol({nhac, tieng}) · pause(bool).
// Đồng hồ âm thanh (ctx.currentTime) là chuẩn: chuỗi RẮC và nhạc được hẹn giờ trước vài chục mili giây nên máy có giật hình thì tiếng vẫn đều.
import { LUAT, NOTGOC, NOTMACDINH, CHU, DONGTAC, DON, RIENG, NOI } from './audiobang.js';
const GOC = new URL('../../audio/', import.meta.url), KIEMTRA = /[?&]test\b/.test(globalThis.location?.search || '');
const db = v => 10 ** (v / 20), st = k => 2 ** (k / 12), kep = (v, a, b) => (v < a ? a : v > b ? b : v), ngau = (a, b) => a + Math.random() * (b - a);
const NHO = globalThis.matchMedia?.('(pointer: coarse)').matches, TOIDA = NHO ? 26 : 40, SRNHAC = NHO ? 32000 : 44100;      // điện thoại: nhạc giải nén ở 32 kHz cho nhẹ bộ nhớ
const GIONG = /^(ren|gat|hum|a|aa|hit|tho|phu|uc|hoc|ngap|ngay|phi|suyt|quat|dem|ru|thode|run|thi|khay|hat|ho|that|nac|nhot|cuoi|chao)$/;
for (const [k, ds] of [['rac', 'crac rop rob cup'], ['bao', 'baonhe baonang baotia baovong'], ['moc', 'moc60 moc66 moc72 moc78 moc84 moc90']]) for (const t of ds.split(' ')) LUAT[t] = LUAT[k];
const luatCua = ten => { if (LUAT[ten]) return LUAT[ten]; const [a, b] = ten.split('_'); return /^b\d$/.test(a) ? (/^t[A-Z]$/.test(b) ? LUAT.tiet : GIONG.test(b) ? LUAT.giong : LUAT.vat) : LUAT[a] || LUAT.vat; };
const note = n => (typeof n === 'number' ? (n > 127 ? 69 + 12 * Math.log2(n / 440) : n) : (m => m ? { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) : 60)(/^([A-G])([#b]?)(-?\d)$/.exec(n)));

/** Một bản nhạc đang phát: luôn biết mình ở giây nào của bài để canh đầu ô nhịp. */
class Ban {
  constructor(m, b, luc, tu, vao = 0) {
    const c = m.ctx, s = this.s = c.createBufferSource(), g = this.g = c.createGain(); this.b = b; this.luc = luc; this.tu = tu; s.buffer = b.buf;
    if (b.lap) { s.loop = true; s.loopStart = b.ls + b.lech; s.loopEnd = b.le + b.lech; } s.connect(g); g.connect(m.locNhac); s.start(luc, Math.max(0, tu + b.lech));
    g.gain.setValueAtTime(vao > 0 ? 0 : 1, Math.max(0, luc - .001)); if (vao > 0) g.gain.linearRampToValueAtTime(1, luc + vao);
  }
  vt(t) { const { ls, le } = this.b, p = this.tu + t - this.luc; return p < le ? p : ls + (p - ls) % (le - ls); }
  /** Lần đầu ô nhịp (hoặc phách) kế tiếp kể từ lúc t. */
  moc(t, d = this.b.o) { const { dau, le } = this.b, p = this.vt(t), q = dau + Math.ceil((p - dau) / d - 1e-3) * d; return t + Math.min(q, le) - p; }
  dung(t, tat = .02) { const g = this.g.gain; try { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + tat); this.s.stop(t + tat + .02); } catch {} }
}

export class AudioEngine {
  constructor() {
    this.gia = false; this.nhun = 0; this.ctx = null; this.am = {}; this.nhom = {}; this.kho = {}; this.nap_ = {}; this.lan = {}; this.truoc = {}; this.dang = []; this.v = { nhac: .7, tieng: .9 }; this.not = NOTMACDINH; this.bai = {}; this.ban = null; this.muon = null; this.lech = 0;
    this.id = null; this.w = null; this.cr = null; this.dem = {}; this.cang = 0; this.dungGame = false; this.moc_ = {}; this.canh = null;
    this.chung = this._json('manifest.json').then(m => { this.mf = m; this.coNhac = new Set(m.nhac || []); return Promise.all([this._goi('rac'), this._goi('racm'), this._goi('chung')]); }).catch(() => {});
    // Điện thoại chỉ cho mở tiếng khi NHẤC ngón tay (pointerup, touchend), không phải lúc chạm xuống, nên tự nghe thêm ở đây. Giữ nghe mãi: có cuộc gọi hay đổi tab thì lần chạm kế tiếp tiếng lại có.
    for (const k of ['pointerup', 'touchend', 'click', 'keydown']) globalThis.addEventListener?.(k, () => this.unlock(), { capture: true, passive: true });
    globalThis.document?.addEventListener?.('visibilitychange', () => { if (!this.ctx || this.gia) return; (document.hidden ? this.ctx.suspend?.() : this.ctx.resume?.())?.catch?.(() => {}); });
  }
  get chay() { return !!this.ctx && (this.gia || this.ctx.state === 'running'); }

  // ------------------------------------------------------------ NẠP
  async _json(p) { const r = await fetch(new URL(p, GOC)); if (!r.ok) throw new Error(p); return r.json(); }
  async _nap(p, sr = 44100) {
    const r = await fetch(new URL(p, GOC)); if (!r.ok) throw new Error(p); const ab = await r.arrayBuffer(), O = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext, oc = new O(1, 1, sr);
    return new Promise((ok, loi) => { const q = oc.decodeAudioData(ab, ok, loi); q?.catch?.(loi); });
  }
  /** Nạp một gói tiếng (nhiều tiếng ghép trong một file). MP3 bị trễ vài chục mili giây tùy trình duyệt: đo bằng tiếng tách mốc ở giây 0,05. */
  _goi(ten) {
    return this.nap_[ten] ||= (async () => {
      const tep = this.mf?.goi?.[ten]; if (!tep) return; const buf = await this._nap(tep); let lech = 0;
      if (tep.endsWith('.mp3')) { const d = buf.getChannelData(0), n = Math.min(d.length, buf.sampleRate * .15 | 0); let k = 0, m = 0; for (let i = 0; i < n; i++) { const a = Math.abs(d[i]); if (a > m) { m = a; k = i; } } if (m > .1) lech = k / buf.sampleRate - .05; this.lech = lech; }
      this.kho[ten] = buf; for (const k in this.mf.am) { const a = this.mf.am[k]; if (a[0] !== ten) continue; this.am[k] = { buf, b: a[1] + lech, d: a[2], v: a[3], m: a[4] }; const n = k.startsWith('moc') ? k : k.replace(/\d+$/, ''); (this.nhom[n] ||= []).includes(k) || this.nhom[n].push(k); }
    })().catch(() => {});
  }
  _bai(ten) {
    return this.bai[ten] ||= (async () => {
      await this.chung; if (KIEMTRA && !this.coNhac?.has(ten)) return null; const [j, buf] = await Promise.all([this._json(`nhac/${ten}.json`).catch(() => ({})), this._nap(`nhac/${ten}.mp3`, SRNHAC)]);
      const tre = j.dai ? (buf.duration - j.dai > .015 ? kep(buf.duration - j.dai, 0, .055) : 0) : this.lech, lech = Math.min(tre, .03), bpm = j.bpm || 120, nhip = j.nhip || j.beatsPerBar || 4, le = Math.min(j.loopEnd ?? buf.duration, buf.duration - lech), ls = Math.min(j.loopStart ?? 0, le - .1);
      return { ten, buf, lech, bpm, phach: 60 / bpm, o: nhip * 60 / bpm, ls, le, lap: le - ls > 1, dau: j.dau ?? ls, not: (j.not?.length ? j.not.map(note) : NOTMACDINH), to: db(j.to ?? 0) };
    })().catch(() => null);
  }
  /** Tải trước tiếng và nhạc của một ca. */
  async preload(id, tien = () => {}) {
    await this.chung; tien(.4); const n = this._nhacCua(id); await Promise.all([this._goi(id).then(() => tien(.6)), n.a && this._bai(n.a)]); tien(1);
  }
  _nhacCua(id) { return id === 'b7' ? { a: 'ket', b: 'ket' } : { a: id + 'a', b: id + 'b' }; }

  // ------------------------------------------------------------ MỞ KHÓA, ĐƯỜNG DÂY
  unlock() {
    if (this.gia) return; const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return;
    if (!this.ctx) { try { this._day(new C({ latencyHint: 'interactive' })); this.ctx.onstatechange = () => this._tiepNhac(); } catch { this.ctx = null; return; } }
    if (this.ctx.state === 'running') return this._tiepNhac(); if (globalThis.document?.hidden) return;
    try { const s = this.ctx.createBufferSource(); s.buffer = this.ctx.createBuffer(1, 1, 22050); s.connect(this.ctx.destination); s.start(); this.ctx.resume?.()?.then?.(() => this._tiepNhac())?.catch?.(() => {}); } catch { /* máy không cho thì đợi lần chạm sau */ }
  }
  _tiepNhac() { const m = this.muon; if (m && !this.ban && this.chay) { this.muon = null; this.nhac(m.ten, m); } }
  _g(den, v = 1) { const g = this.ctx.createGain(); g.gain.value = v; g.connect(den); return g; }
  /** Dựng đường dây: từng loại tiếng → tiếng động → tổng → nén nhẹ → chặn đỉnh → loa. Nhạc đi riêng qua một bộ lọc để "hút" khi RẮC. */
  _day(c) {
    this.ctx = c; const mem = c.createWaveShaper(), N = 2048, k = new Float32Array(N); for (let i = 0; i < N; i++) { const x = (i / (N - 1)) * 2 - 1, a = Math.abs(x); k[i] = Math.sign(x) * (a < .7 ? a : .7 + .28 * Math.tanh((a - .7) / .28)); } mem.curve = k; mem.connect(c.destination);
    const bu = this._g(mem, .78), nen = c.createDynamicsCompressor(); nen.threshold.value = -9; nen.knee.value = 8; nen.ratio.value = 6; nen.attack.value = .004; nen.release.value = .17; nen.connect(bu); this.tong = this._g(nen, 1);
    this.tieng = this._g(this.tong); this.game = this._g(this.tieng); this.duong = {}; for (const d of ['sung', 'cham', 'rac', 'thuong', 'don', 'bao', 'thuoc', 'giong', 'nhip']) this.duong[d] = this._g(this.game); this.duong.ui = this._g(this.tieng);
    this.nhacTo = this._g(this.tong); this.nhacNe = this._g(this.nhacTo); this.nhacHut = this._g(this.nhacNe); const l = this.locNhac = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 12000; l.Q.value = .5; l.connect(this.nhacHut);
    const v = c.createConvolver(); v.normalize = true; v.buffer = this._phong(); this.vang = this._g(v, 1); const vr = this.vangVe = this._g(this.game, .9); v.connect(vr); this.apVol();
  }
  /** Căn phòng ấm 0,9 giây (tự sinh, không tốn file). */
  _phong() {
    const sr = this.ctx.sampleRate, n = sr * .9 | 0, b = this.ctx.createBuffer(2, n, sr); let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 1073741824) - 1;
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let y = 0; for (let i = 0; i < n; i++) { const t = i / n, a = .42 * (1 - t) ** 1.5 + .05; y += (r() - y) * a; d[i] = i < sr * .008 ? 0 : y * Math.exp(-6.2 * t); } for (const [ms, g] of [[9, .5], [14, .4], [21, .33], [32, .22]]) d[(ms + ch * 2.3) * sr / 1000 | 0] += g; }
    return b;
  }
  vol(v = {}) { for (const k of ['nhac', 'tieng']) if (v[k] != null && isFinite(v[k])) this.v[k] = kep(+v[k], 0, 1); this.apVol(); }
  volume(v) { this.vol(v); }
  apVol() { if (!this.ctx) return; const t = this.ctx.currentTime; this.tieng.gain.setTargetAtTime((this.v.tieng / .9) ** 2, t, .03); this.nhacTo.gain.setTargetAtTime(.40 * (this.v.nhac / .7) ** 2, t, .03); }
  pause(on) {
    this.dungGame = !!on; if (!this.ctx) return; const t = this.ctx.currentTime; this.game.gain.cancelScheduledValues(t); this.game.gain.setTargetAtTime(on ? 0 : 1, t, on ? .025 : .05); this.nhacNe.gain.cancelScheduledValues(t); this.nhacNe.gain.setTargetAtTime(on ? .32 : 1, t, .08); this.locNhac.frequency.cancelScheduledValues(t); this.locNhac.frequency.setTargetAtTime(on ? 650 : 12000, t, .08); if (!on) this.nhacHut.gain.setTargetAtTime(1, t, .05);
  }

  // ------------------------------------------------------------ PHÁT MỘT TIẾNG
  /** o: {t: giờ phát, g: dB thêm, k: đổi cao độ (bán cung), x, z: chỗ kêu trên sân, vang, dai: phát tối đa mấy giây, tu: bỏ qua mấy giây đầu, ep: không xét nhịp tối thiểu, rate} */
  phat(ten, o = {}) {
    if (!this.chay) return null; const ds = this.nhom[ten]; if (!ds) return null;
    const [duong, cach, max, lechK, lechTo, uu, vang] = luatCua(ten), c = this.ctx, now = c.currentTime, t = Math.max(now, o.t || 0); if (!o.ep && t - (this.lan[ten] ?? -9) < cach) return null; this.lan[ten] = t;
    this.dang = this.dang.filter(v => v.het > now); const cung = this.dang.filter(v => v.ten === ten); if (cung.length >= max) this._cat(cung[0]);
    if (this.dang.length >= TOIDA) { let y = null; for (const v of this.dang) if (!y || v.uu < y.uu) y = v; if (y.uu > uu) return null; this._cat(y); }
    let i = Math.random() * ds.length | 0; if (ds.length > 1 && i === this.truoc[ten]) i = (i + 1 + (Math.random() * (ds.length - 1) | 0)) % ds.length; if (o.i != null) i = o.i % ds.length; this.truoc[ten] = i; const a = this.am[ds[i]];
    const s = c.createBufferSource(); s.buffer = a.buf; const rate = (o.rate ?? 1) * st((o.k || 0) + ngau(-lechK, lechK)); s.playbackRate.value = rate; const vt = this._cho(o.x, o.z), g = c.createGain(), to = a.v * db((o.g || 0) + ngau(-lechTo, lechTo) + vt[1]), tu = Math.min(o.tu || 0, a.d - .02), dai = Math.min(a.d - tu, (o.dai ?? 99) * rate);
    g.gain.value = to; s.connect(g); let ra = g; if (Math.abs(vt[0]) > .04 && c.createStereoPanner) { ra = c.createStereoPanner(); ra.pan.value = vt[0]; g.connect(ra); } ra.connect(this.duong[duong]); const gv = o.vang ?? vang; if (gv > 0) { const q = this._g(this.vang, gv); ra.connect(q); }
    s.start(t, a.b + tu, dai); const het = t + dai / rate; if (o.dai) { g.gain.setValueAtTime(to, Math.max(now, het - .03)); g.gain.linearRampToValueAtTime(0, het); }
    const v = { ten, s, g, het, uu, t, rate }; this.dang.push(v); return v;
  }
  _cat(v) { const t = this.ctx.currentTime; try { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, .006); v.s.stop(t + .035); } catch {} v.het = 0; }
  /** Chỗ kêu trên sân -> [lệch trái phải, nhỏ đi bao nhiêu dB]. */
  _cho(x, z) {
    if (x == null || !this.w) return [0, 0]; const p = this.w.player, d = Math.hypot(x - p.x, (z ?? p.z) - p.z); let pan = (x - p.x) / 13; const S = globalThis.RAC?.app?.stage; if (S?.toScreen && !this.gia) { const q = S.toScreen(x, 1, z ?? 0); if (q && isFinite(q.x)) pan = (q.x / innerWidth) * 2 - 1; } return [kep(pan, -1, 1) * .55, -kep((d - 5) * .32, 0, 5)];
  }
  /** Tiếng mốc (cú chính) rơi đúng giờ t: phát sớm hơn một chút. */
  _dung(ten, t, o = {}) { const ds = this.nhom[ten]; if (!ds) return; const i = o.i ?? (Math.random() * ds.length | 0); return this.phat(ten, { ...o, ep: true, i, t: t - this.am[ds[i % ds.length]].m / st(o.k || 0) }); }
  /** Gõ mộc cầm đúng nốt MIDI. */
  moc(n, t, g = 0, vang) { let b = 60; for (const q of [60, 66, 72, 78, 84, 90]) if (Math.abs(q - n) < Math.abs(b - n)) b = q; return this.phat('moc' + b, { ep: true, t, k: n - b, g, vang }); }
  /** Nốt thứ i trong thang âm của bản nhạc đang phát (quá dãy thì lên quãng tám). */
  nac(i) { const N = this.not, n = N.length; return N[i % n] + 12 * (i / n | 0); }
  /** Nhiều tiếng dồn một lúc thì rải ra cho nghe được từng cái. */
  _rai(ten, buoc) { const t = this.ctx.currentTime, m = Math.max(t, (this.moc_[ten] ?? 0) + buoc); this.moc_[ten] = m; return m; }
  /** Nhạc né xuống một chút cho tiếng khác nổi lên. */
  _ne(dbNe, giu, ve = .25) { if (this.dungGame) return; const g = this.nhacNe.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(db(dbNe), t, .015); g.setTargetAtTime(1, t + giu, ve); }

  // ------------------------------------------------------------ NHẠC
  /** Phát bản ten. o: {doi: 'dauo' = đợi đầu ô nhịp của bản cũ, cho: đợi ít nhất mấy giây, vao: to dần trong mấy giây, tat: bản cũ nhỏ dần} */
  async nhac(ten, o = {}) {
    if (ten && this.ban?.b.ten === ten && !this.muon) return; this.muon = ten ? { ...o, ten } : null; const toi = this.muon; if (!ten) { this.ban?.dung(this.ctx.currentTime, o.tat ?? .5); this.ban = null; return; }
    const b = await this._bai(ten); if (this.muon !== toi) return; if (!b && o.thay && o.thay !== ten) return this.nhac(o.thay, { ...o, thay: null }); if (!b) { if (!o.giu) { if (this.ban && this.chay) this.ban.dung(this.ctx.currentTime, .6); this.ban = null; } this.muon = null; return; } if (!this.chay) return;
    this.muon = null; const cu = this.ban, now = this.ctx.currentTime; let t = now + .06 + (o.cho || 0); if (cu && o.doi === 'dauo') { t = cu.moc(t); if (b.dau > .02) while (t - b.dau < now + .03) t += cu.b.o; }
    this.not = b.not; this.ban = new Ban(this, b, Math.max(now + .01, o.doi === 'dauo' ? t - b.dau : t), 0, o.vao ?? 0); cu?.dung(Math.max(now, t - .04), o.tat ?? .45); if (o.mo) { const f = this.locNhac.frequency, g = this.nhacHut.gain; f.cancelScheduledValues(t); f.setTargetAtTime(12000, t - .02, .04); g.cancelScheduledValues(t); g.setTargetAtTime(1, t - .03, .02); }
    for (const k in this.bai) if (k !== ten && k !== 'phongkham' && !(this.w && k === this._nhacCua(this.id).b)) delete this.bai[k];            // chỉ giữ nhạc của ca đang chơi cho nhẹ máy
  }
  /** RẮC: nhạc bị hút lại (lọc thấp, nhỏ dần), tắt hẳn trước tiếng cuối. Chuỗi ngắn thì chỉ nhún xuống một cái. */
  _hutNhac(c) {
    const t = c.t0, f = this.locNhac.frequency, g = this.nhacHut.gain, now = this.ctx.currentTime, cuoi = t + c.hits[c.n - 1].t; f.cancelScheduledValues(now); g.cancelScheduledValues(now); f.setValueAtTime(Math.max(60, f.value), now); g.setValueAtTime(Math.max(.001, g.value), now);
    if (!c.sau) { f.exponentialRampToValueAtTime(1500, now + .08); g.linearRampToValueAtTime(.55, now + .08); f.setTargetAtTime(12000, cuoi + .12, .06); g.setTargetAtTime(1, cuoi + .12, .06); return; }
    const vao = t + c.hits[0].t; f.exponentialRampToValueAtTime(420, Math.max(now + .08, vao)); g.linearRampToValueAtTime(.42, Math.max(now + .08, vao)); const im = Math.max(vao + .02, cuoi - (c.n >= 4 ? (c.full ? .40 : .19) : .1)); g.linearRampToValueAtTime(.30, im); g.linearRampToValueAtTime(0, im + .05); f.setValueAtTime(420, im);
    if (c.n >= 4) { const q = this.vangVe.gain, a = cuoi - (c.full ? .36 : .15); q.cancelScheduledValues(now); q.setValueAtTime(.9, Math.max(now, a)); q.linearRampToValueAtTime(0, Math.max(now, a) + .05); q.setValueAtTime(.9, cuoi - .012); }      // tắt luôn đuôi vang: im bặt thật sự rồi mới nổ
  }
  /** Nhạc ập về: nhảy tới đầu ô nhịp gần nhất của bài để phách mạnh rơi đúng lúc T. */
  _nhacVe(c, T) {
    const h = this.ban, f = this.locNhac.frequency, g = this.nhacHut.gain; if (c.full) return; if (!h) { g.cancelScheduledValues(T); g.setValueAtTime(1, T); f.cancelScheduledValues(T); f.setValueAtTime(12000, T); return; }
    const { dau, o, ls, le } = h.b; let k = Math.round((h.vt(T) - dau) / o); if (c.n >= 6) k = Math.round(k / 4) * 4; let p = dau + k * o; while (p > le - o * .5) p -= le - ls; if (p < 0) p = dau;
    const m = new Ban(this, h.b, T - .012, Math.max(0, p - .012)); h.dung(Math.max(this.ctx.currentTime, T - .06), .03); this.ban = m; g.cancelScheduledValues(T - .02); f.cancelScheduledValues(T - .02);
    if (c.sangB) { g.setValueAtTime(.42, T - .012); f.setValueAtTime(700, T - .012); } else { g.setValueAtTime(1, T - .012); f.setValueAtTime(13000, T - .012); if (c.n >= 6) this.phat('apve', { ep: true, t: T }); }
  }

  // ------------------------------------------------------------ CÚ RẮC
  _batDauRac(e, w) {
    const N = w.boss.sk.nodes, n = N[e.node], bc = new Set(e.hits.map(h => h.i)), sangB = w.boss.phase === 2 && w.boss.sk.treat.every(q => q.st === 3 || q.st === 0 || bc.has(q.i));
    this.nhun = 0; const c = this.cr = { n: e.n, full: e.full, hits: e.hits, dur: e.dur, k: 0, t0: this.ctx.currentTime - (w.crack?.t || 0), sau: e.n >= 3 || e.full, sangB, ve: false, cao: e.hits.filter(h => N[h.i].plaster > 0).map(h => h.i), dem: {} };
    this.phat('dap', { x: n.x, z: n.z }); const d0 = e.hits[0].t; if (c.sau) this.phat('hut', { t: c.t0, tu: Math.max(0, .42 - d0), g: e.full ? 2 : 0 }); this._hutNhac(c); this._henRac(w);
  }
  /** Hẹn trước các tiếng sẽ kêu trong 0,12 giây tới. Lệch đồng hồ quá 45 mili giây (máy khựng, vừa tạm dừng) thì canh lại. */
  _henRac(w) {
    const c = this.cr; if (!c) return; const now = this.ctx.currentTime; if (w.crack) { const t = now - w.crack.t; if (Math.abs(t - c.t0) > .045) c.t0 = t; } const N = w.boss.sk.nodes;
    while (c.k < c.n && c.t0 + c.hits[c.k].t < now + .15) { const h = c.hits[c.k]; this._motRac(c, c.k++, Math.max(now, c.t0 + h.t), N[h.i]); }
    if (!c.ve && c.sau && c.t0 + c.dur < now + .12) { c.ve = true; this._nhacVe(c, Math.max(now + .015, c.t0 + c.dur)); }
  }
  _motRac(c, k, t, n) {
    const cuoi = k === c.n - 1, u = c.n > 1 ? k / (c.n - 1) : 1, cho = { x: n.x, z: n.z }, goc = this.not[0];
    if (!cuoi) { const ten = CHU[k % CHU.length]; c.dem[ten] = (c.dem[ten] ?? (Math.random() * 3 | 0)) + 1; this._dung(ten, t, { ...cho, i: c.dem[ten] % (this.nhom[ten]?.length || 1), k: Math.min(5, .3 * k), g: -3.5 + 5 * u }); this.moc(this.nac(k), t, -2 + 5 * u); return; }
    const co = c.full ? 3 : c.n >= 6 ? 2 : c.n >= 3 ? 1 : 0; if (c.sau) for (const v of this.dang) if (v.ten === 'hut') this._cat(v); this._dung(['cuoi_nho', 'cuoi_vua', 'cuoi_lon', 'cuoi_toan'][co], t, co === 0 ? cho : {});
    const nen = goc < 66 ? goc + 12 : goc; [[0, 4], [7, 1], [12, 3], [19, -2], [24, 0]].slice(0, 1 + co + (co > 1 ? 1 : 0)).forEach(([q, g], i) => this.moc(nen + q > 96 ? nen + q - 12 : nen + q, t + .004 + i * .014, g + co, .3 + .1 * co)); if (co === 3) this.moc(goc, t + .002, 4, .5);
    if (c.cao.length) this.phat('cao_xe', { ep: true, t: t + .05, g: Math.min(3, c.cao.length) });
  }

  // ------------------------------------------------------------ CA CHỮA
  start(w) {
    this.w = w; this.id = w.boss.def.id; this.cr = null; this.lang = false; this.canh = null; this.dem = {}; this.cang = 0; this.dungGame = false; this.not = NOTMACDINH; const n = this._nhacCua(this.id); if (this.ctx) this.pause(false);
    this.chung.then(() => this._goi(this.id)); this.nhac(w.boss.phase >= 3 ? n.b : n.a, { vao: .05, tat: .4, mo: true, thay: n.a }); if (w.boss.phase < 3) this.chung.then(() => this.w === w && setTimeout(() => this.w === w && this._bai(n.b), 9000));
  }
  stop() { this.w = null; this.cr = null; if (!this.ctx) { this.muon = null; return; } for (const v of this.dang) if (v.ten !== 'ui') this._cat(v); if (this.ban && this.ban.b.ten !== 'phongkham') this.nhac(null, { tat: .35 }); }
  update(dt, w) {
    if (!this.chay || !w) return; if (this.cr) { this._henRac(w); return; } const b = w.boss, now = this.ctx.currentTime;
    if (this.nhun && now > this.nhun) { this.nhun = 0; this.nhacHut.gain.setTargetAtTime(1, now, .08); }                                                                         // nhảy hụt thì trả nhạc lại
    if (w.mode !== 'play') return; const act = b.active.length || 1, r = b.ripe, muc = r < 2 ? 0 : kep(r / act, 0, 1); this.cang += (muc - this.cang) * Math.min(1, dt * 2.5);
    if (!this.lang && now - (this.lan.loc_ || 0) > .12) { this.lan.loc_ = now; this.locNhac.frequency.setTargetAtTime(9500 + 9500 * this.cang, now, .15); }                    // càng nhiều khớp chín nhạc càng sáng, càng căng
    for (const q of w.targets) if (q.kind === 'viec' && q.dur) { const u = q.t / q.dur; if (now > (q.keu || 0)) { q.keu = now + .62 - .5 * u; if (q.t > .3) this.phat('b1_ping', { ep: true, x: q.x, z: q.z, k: 5 * u, g: -5 + 6 * u }); } }              // việc mới đang rơi: ting ting dồn dần
    if (this.cang > .22) { const p = this.ban ? this.ban.b.phach : .5, d = this.cang > .75 ? p * 2 : p * 4, t = this.ban ? this.ban.moc(now + .02, d) : Math.ceil(now / d) * d; if (t - (this.lan.timdap_ || 0) > d * .5 && t < now + .1) { this.lan.timdap_ = t; this.phat('timdap', { ep: true, t, g: -7 + 9 * this.cang }); } }
  }

  on(e, w) { if (!this.chay) return; const f = XU[e.type]; if (f) f(this, e, w); else { const r = RIENG[e.type]; if (r) { const ten = typeof r === 'function' ? r(e) : r; this.phat(ten, { x: e.x, z: e.z, k: e.k ? this.nac(Math.round(e.k * 8)) - this.not[0] : 0 }); } } }
  /** Giọng của trùm: g = tên giọng (ren, gat, a, aa…). Trùm đang nói câu khác thì nhường. */
  giong(g, o = {}) { const t = this.ctx.currentTime; if (!o.ep && t < (this.moc_.giong || 0)) return null; const v = this.phat(this.id + '_' + g, { x: this.w?.boss.x, z: this.w?.boss.z, ...o }); if (v) { this.moc_.giong = v.het + (o.nghi ?? .15); if (o.ne) this._ne(o.ne, v.het - t); } return v; }
  /** Lẩm bẩm theo đúng câu chữ: mỗi chữ một tiếng, nguyên âm gần giống, lên xuống theo dấu thanh tiếng Việt. */
  noi(text, dur = 2.4, id = this.id, x, z) {
    const [buoc, goc, luyen] = NOI[id] || NOI.b1, now = this.ctx.currentTime, chu = String(text).normalize('NFC').split(/\s+/).filter(s => /\p{L}/u.test(s)); if (!chu.length || !this.nhom[id + '_tA']) return; const toiDa = Math.max(1, Math.min(chu.length, Math.floor(dur * .92 / buoc))); let t = now + .03;
    for (let i = 0; i < toiDa; i++) {
      const s = chu[i], tr = s.normalize('NFD').toLowerCase(), am = (/[ơư]|\u031b/.test(tr) ? 'W' : /a/.test(tr) ? 'A' : /e/.test(tr) ? 'E' : /o/.test(tr) ? 'O' : /y/.test(tr) ? 'I' : /u/.test(tr) ? 'U' : 'I'), dau = tr.includes('\u0301') ? 1 : tr.includes('\u0300') ? 2 : tr.includes('\u0309') ? 3 : tr.includes('\u0303') ? 4 : tr.includes('\u0323') ? 5 : 0;
      const [a, b, c] = [[1.5, 1.5, 1], [1, 3, 6], [-1.5, -3, -5], [0, -4, 1], [2, -2, 6], [-1, -4, -7]][dau], hoi = i === toiDa - 1 && s.endsWith('?') ? 3 : 0, xuong = -2 * i / toiDa, v = this.phat(`${id}_t${am}`, { ep: true, t, k: xuong, rate: goc, g: s === s.toUpperCase() && s.length > 1 ? 3 : 0, x, z });
      if (v) { const r = v.s.playbackRate, d = (v.het - t) * .9; r.setValueAtTime(v.rate * st(a * luyen), t); r.linearRampToValueAtTime(v.rate * st(b * luyen), t + d * .45); r.linearRampToValueAtTime(v.rate * st(c * luyen + hoi), t + d); }
      t += buoc * ngau(.88, 1.12) * (dau === 5 ? .85 : 1) + (/[,;:]$/.test(s) ? .13 : /[.!?…]$/.test(s) ? .24 : 0);
    }
    this.moc_.giong = t + .1; this._ne(-2.5, t - now);
  }
  /** Tắt hẳn mọi tiếng trong s giây (đòn "Ừ." của Chị Im Lặng: im lặng chính là lời báo). */
  imHan(s) { const t = this.ctx.currentTime; for (const g of [this.game.gain, this.nhacNe.gain]) { g.cancelScheduledValues(t); g.setTargetAtTime(.03, t, .03); g.setTargetAtTime(1, t + s, .012); } }

  // ------------------------------------------------------------ MÀN HÌNH, NÚT BẤM
  scene(ten) {
    this.canh = ten; if (!ten) return; this.chung.then(async () => { if (this.canh !== ten) return; const coTua = this.coNhac?.has('tua'), M = { tua: coTua ? 'tua' : 'phongkham', modau: 'phongkham', phongcho: 'phongkham', ketqua: 'phongkham', thua: 'phongkham', danhsach: this.coNhac?.has('ket') ? 'ket' : 'phongkham' }[ten];
      if (ten === 'ket') { this.muon = null; if (this.ctx) this.nhac(null, { tat: .8 }); return; } if (this.ctx) { const t = this.ctx.currentTime, k = ten === 'thua' ? [900, .7] : ten === 'modau' ? [2600, .75] : [12000, 1]; this.locNhac.frequency.cancelScheduledValues(t); this.nhacHut.gain.cancelScheduledValues(t); this.locNhac.frequency.setTargetAtTime(k[0], t, .25); this.nhacHut.gain.setTargetAtTime(k[1], t, .25); } if (M) this.nhac(M, { vao: .8, tat: .8 }); });
  }
  ui(ten, k = 1) {
    if (!this.chay) return; const now = this.ctx.currentTime;
    if (ten === 'racTua') { const c = CHU[(k - 1) % 4], g = this.not[0]; if (k >= 4) { this._dung('cuoi_lon', now + .09); this.moc(g + 12, now + .09, 4); this.moc(g + 19, now + .1, 1); this.moc(g + 24, now + .12, 2); } else { this._dung(c, now + .05, { g: k }); this.moc(this.nac(k * 2 - 2), now + .05, k); } return; }
    if (ten === 'sao') return void (this.phat('ui_sao', { ep: true, k: this.nac(4 + (k - 1) * 2 % 12) - 72, g: k - 1 }), k >= 5 && this.moc(this.not[0] + 24, now + .02, 2)); this.phat('ui_' + ten, { ep: true });
  }
}

// ---------------------------------------------------------------- SỰ KIỆN CỦA LUẬT -> TIẾNG
const nut = (w, i) => { const n = w.boss.sk.nodes[i]; return n ? { x: n.x, z: n.z } : {}; };
const dien = (a, ds, dur) => { for (const m of ds || []) { const [ten, cho = 0, g = 0] = Array.isArray(m) ? m : [m], o = { t: a.ctx.currentTime + cho, g, x: a.w.boss.x, z: a.w.boss.z, dai: dur > 1.3 ? dur - cho + .4 : undefined }; ten.startsWith('g:') ? a.giong(ten.slice(2), { ...o, ep: true }) : a.phat(ten, o); } };
const XU = {
  shoot: (a, e) => a.phat('sung', { k: 3.5 * (e.ghi || 0), g: 2.5 * (e.ghi || 0) }),                                                                       // ghì súng sát khớp: rung cao và dày hơn
  soft: (a, e, w) => { if (e.src === 'sung' || !e.src) a.phat('bup', { ...nut(w, e.node), k: -2.5 + 9 * (1 - e.k), g: 2 * (1 - e.k) }); },                     // khớp càng sắp chín tiếng càng cao, càng rõ
  heat: (a, e, w) => { if (e.src === 'sung' || !e.src) a.phat('nongl', nut(w, e.node)); },
  armorHit: (a, e, w) => a.phat('gachda', nut(w, e.node)), deflect: (a, e, w) => a.phat('coc', nut(w, e.node)),
  impact: (a, e) => { if (e.node == null && e.m == null) a.phat('coc', { x: e.x, z: e.z, k: 5 }); },
  armorBreak: (a, e, w) => a.phat('vogiap', nut(w, e.node)),
  ripe: (a, e, w) => { const n = a.nac(Math.min(e.size, 14) - 1); a.phat('chin', { ...nut(w, e.node), k: (n < 72 ? n + 12 : n) - NOTGOC.chin, g: Math.min(3, e.size * .4) }); if (Math.random() < .45) a.giong('ren', { g: -4, nghi: 1.4 }); },
  relapse: (a, e, w) => { a.phat('nguoi', nut(w, e.node)); a.giong('ren', { g: -5, nghi: 1.5 }); }, waveHit: (a, e, w) => a.phat('coc', { ...nut(w, e.node), k: -5, g: 4 }),
  leap: a => { a.phat('nhay'); a.phat('thay_nhay'); if (a.ban) { const t = a.ctx.currentTime; a.locNhac.frequency.cancelScheduledValues(t); a.locNhac.frequency.setTargetAtTime(2200, t, .09); a.nhacHut.gain.cancelScheduledValues(t); a.nhacHut.gain.setTargetAtTime(.72, t, .09); a.nhun = t + .7; } },
  crackStart: (a, e, w) => a._batDauRac(e, w),
  crackEnd: (a, e, w) => {
    const c = a.cr; if (c) { a._henRac(w); while (c.k < c.n) { const h = c.hits[c.k]; a._motRac(c, c.k++, a.ctx.currentTime, w.boss.sk.nodes[h.i]); } if (c.sau && !c.ve) a._nhacVe(c, a.ctx.currentTime + .02); } a.cr = null;
    if (e.full) a.giong('aa', { ep: true, ne: -5, nghi: 1 }); else a.giong(e.n >= 5 ? 'aa' : 'a', { ep: true, g: e.n >= 5 ? -3 : e.n >= 3 ? 0 : -3, ne: -2.5, nghi: .8 });
  },
  bossWake: a => a.giong('hum', { g: -2 }),
  pop: (a, e) => { const t = a._rai('boc', .045), k = Math.min(15, Math.max(e.combo || 1, 1) - 1); a.phat('boc', { ep: true, t, k: a.nac(k) - a.not[0] - 3, x: e.x, z: e.z, g: Math.min(4, k * .4) }); },
  comboEnd: (a, e) => a.phat('chuoivo', { g: Math.min(4, e.n * .4) }), minionHit: (a, e) => a.phat('keu', { x: e.x, z: e.z }), spawn: (a, e) => (e.loai === 'con' ? 0 : a.phat(e.nan ? 'phun' : 'nho', { x: e.x, z: e.z, k: e.nan ? 3 : 0, g: e.nan ? 3 : 0 })), phongma: (a, e) => a.phat('phong', { x: e.x, z: e.z, g: -7, k: 5, dai: e.dur }), shield: (a, e) => { a.phat('coc', { x: e.x, z: e.z, g: 9, k: -3 }); a.phat('toa', { g: 4 }); }, cling: (a, e, w) => a.phat('bam', nut(w, e.node)), fuse: (a, e) => a.phat('phong', { x: e.x, z: e.z }), boom: (a, e) => a.phat('no', { x: e.x, z: e.z }),
  oil: (a, e) => { const t = a.ctx.currentTime; a.dauK = t - (a.moc_.tung ?? 0) < .8 ? Math.min(11, (a.dauK || 0) + 1) : 0; a.phat('tung', { ep: true, t: a._rai('tung', .04), k: a.nac(a.dauK) + 12 - NOTGOC.tung, x: e.x, z: e.z }); },
  heal: (a, e) => { const t = a.ctx.currentTime; for (let i = 0; i < Math.min(3, e.n); i++) a.phat('tim', { ep: true, t: t + i * .13, k: a.nac(i * 2) - a.not[0] }); },
  hurt: a => { a.phat('trung'); a.phat('thay_dau', { t: a.ctx.currentTime + .05 }); a._ne(-9, .16, .22); }, dash: a => a.phat('luot'), graze: a => a.phat('ne'), racFail: (a, e) => a.phat('khong', { k: { xa: 0, chuachin: -2, thieu: 2 }[e.ly] || 0 }), perk: a => a.phat('toa'),
  hazard: (a, e, w) => {
    const h = w.hz.list.find(q => q.id === e.id), ht = e.htype || h?.type; if (!h) return; const d = DON[a.id + ':' + e.style] || DON[e.style], cho = { x: h.x, z: h.z };
    if (!(h.tele > 0)) { if (ht === 'bolt' && !(d && d[1] === null)) a.phat('dan', { ...cho, k: e.style === 'nuocbot' ? 4 : 0 }); return; } if (ht === 'bolt') return; const bao = d && d[0] !== undefined ? d[0] : ht === 'ring' ? 'baovong' : ht === 'line' ? 'baotia' : ht === 'lob' ? 'roi' : (h.r || 2) >= 2.8 ? 'baonang' : 'baonhe';
    if (bao && ht !== 'puddle') { const ds = a.nhom[bao]; if (ds) { const dai = a.am[ds[0]].d; a.phat(bao, { ...cho, rate: kep(dai / h.tele, .55, 1.9) }); } }                          // kéo giãn cho hết đúng lúc đòn nện xuống
  },
  hazardLive: (a, e, w) => {
    const h = w.hz.list.find(q => q.id === e.id), ht = e.htype || h?.type, d = DON[a.id + ':' + e.style] || DON[e.style], cho = { x: e.x ?? h?.x, z: e.z ?? h?.z }; if (d && d[1] === null) return; const co = ht === 'ring' ? 'song' : ht === 'line' ? 'vet' : ht === 'arc' ? 'vut' : ht === 'puddle' ? 'vung' : ht === 'bolt' ? 'dan' : (e.r || h?.r || 2) >= 2.8 ? 'nennang' : 'nennhe';
    if (d && d[1]) { const k = d[1] === 'b2_not' ? a.nac((a.dem.not = (a.dem.not || 0) + 1) % 10) - a.not[0] : 0; a.phat(d[1], { ...cho, k }); if (/^(b\d_(dam|da|vo|u|song)|nen)/.test(d[1]) === false && ht !== 'puddle') a.phat(co, { ...cho, g: -6 }); } else a.phat(co, cho);
  },
  act: (a, e) => { const T = DONGTAC[a.id]; if (e.name === 'u' && a.id === 'b5') { a.imHan(e.dur); return; } if (T && e.name in T) dien(a, T[e.name], e.dur); else if (!/_ra$|^idle$/.test(e.name)) a.giong('gat', { g: -2, nghi: 1.5 }); },
  say: (a, e) => a.noi(e.text, e.dur, e.ai || a.id, e.x, e.z),
  phase: (a, e) => { const n = a._nhacCua(a.id); if (e.phase >= 3) { a.nhac(n.b, { doi: 'dauo', cho: .9, tat: .9, mo: true, giu: true }); a.phat('chuyenpha', { g: -2 }); } else a.phat('chuyenpha'); },
  go: a => { a.phat('vao'); a.nhacHut.gain.setTargetAtTime(1, a.ctx.currentTime, .1); }, allRipe: a => { a.phat('chinhet'); a._ne(-4, .7); },
  win: a => { a.muon = null; if (a.id !== 'b7') { a.nhac('phongkham', { cho: 2.2, vao: 2, tat: .2, mo: true }); a.phat('thang', { t: a.ctx.currentTime + 1.4 }); } else a.nhac(null, { tat: .3 }); }, lose: a => { a.phat('thua'); a.giong('hum', { ep: true, t: a.ctx.currentTime + .8 }); const h = a.ban, t = a.ctx.currentTime; if (h) { h.s.playbackRate.setTargetAtTime(.55, t, .45); a.nhacHut.gain.setTargetAtTime(.25, t + .2, .5); a.locNhac.frequency.setTargetAtTime(500, t, .4); } },
  // bài thuốc (docs/02-ky-thuat.md mục 7)
  remedy: (a, e) => a.phat({ giachoi: 'giac_phong', caodan: 'cao_phong', kimcham: 'kim_phong', daugio: 'dau_phong', danong: 'da_nem' }[e.id] || 'giac_phong'), remedyReady: a => a.phat('hoixong'), remedyFail: a => a.phat('khong'),
  stick: (a, e) => a.phat({ chen: 'giac_dinh', cao: 'cao_dan', kim: 'kim_cam' }[e.kind] || 'cao_dan', { x: e.x, z: e.z }), cupPop: (a, e) => a.phat('giac_bop', { x: e.x, z: e.z, k: a.nac((e.k || 1) - 1) - a.not[0] - 2 }), patchPeel: (a, e) => a.phat('cao_xe', { x: e.x, z: e.z }),
  needlePierce: (a, e) => a.phat('kim_xuyen', { x: e.x, z: e.z, k: ((e.k || 1) - 1) * 1.5 }), needleMiss: (a, e) => a.phat('kim_roi', { x: e.x, z: e.z }), needleDrop: (a, e) => a.phat('kim_roi', { x: e.x, z: e.z }), zapStart: a => a.phat('set_dau'), zapHit: (a, e, w) => a.phat('set_giat', { ...nut(w, e.node), k: a.nac((e.k || 1) - 1) - a.not[0] - 4 }), zapEnd: a => a.phat('set_tan'),
  sprayStart: (a, e) => { a.xit = a.phat('dau_xit', { dai: e.dur }); }, sprayEnd: a => { if (a.xit && a.xit.het > a.ctx.currentTime) a._cat(a.xit); a.xit = null; }, soakBurst: (a, e, w) => a.phat('dau_bung', { ...nut(w, e.node), k: a.nac((e.k || 1) - 1) - a.not[0] - 3, g: -3 + 3 * (e.ngam ?? 1) }), slip: (a, e) => a.phat('truot', { x: e.x, z: e.z }), dissolve: (a, e) => a.phat('tan', { x: e.x, z: e.z }),
  stoneHit: (a, e) => a.phat('da_nay', { x: e.x, z: e.z, k: Math.min(9, ((e.n || 1) - 1) * 1.1) }), stoneEnd: (a, e) => a.phat('da_vo', { x: e.x, z: e.z }),
  // riêng từng ca
  viecToi: a => a.phat('b1_ting'), viecRoi: (a, e) => { a.phat('b1_bep', { x: e.x, z: e.z }); a.phat('nguoi', { x: e.x, z: e.z }); }, moKhop: a => { a.phat('nguoi'); a.giong('ren', { ep: true }); }, conLeo: (a, e) => { a.phat('b3_cuoi', { x: e.x, z: e.z }); a.phat('nguoi', { x: e.x, z: e.z, g: -3 }); }, dancao: (a, e) => a.phat('bup', { x: e.x, z: e.z, k: 4 }),
  phuban: (a, e) => a.phat('sung', { x: e.x, z: e.z, g: -6, k: { b1: -3, b2: 4, b3: 1, b4: -6, b5: 2, b6: -8 }[e.ai] || 0 }), goiy: a => a.phat('ui_nhac', { ep: true }),
  lang: a => { const t = a.ctx.currentTime; a.nhacHut.gain.cancelScheduledValues(t); a.nhacHut.gain.setTargetAtTime(.08, t, .5); a.locNhac.frequency.cancelScheduledValues(t); a.locNhac.frequency.setTargetAtTime(420, t, .4); a.lang = true; },        // màn kết: cả phòng nín thở chờ cú RẮC cuối
  step: (a, e) => a.phat(a.id === 'b4' ? 'b4_buoc' : 'buoc', { x: e.x, z: e.z }), den: (a, e) => a.phat({ san: 'toa', do: 'b2_dendo', vang: 'b2_denvang', xanh: 'b2_denxanh', chop: 'b2_denvang' }[e.mau], { x: e.x, z: e.z }), dennap: (a, e) => a.phat('b2_nap', { x: e.x, z: e.z, k: 14 * (e.k || 0) }),
  lan: (a, e) => { if (e.on === false && a.xeLan) { a._cat(a.xeLan); a.xeLan = null; } else if (e.on) a.xeLan = a.phat('b4_lan'); }, giup: (a, e) => a.phat('b6_chao_' + e.ai, { x: e.x, z: e.z }) || a.phat('b7_dam', { x: e.x, z: e.z }), hazardEnd: () => {},
};
