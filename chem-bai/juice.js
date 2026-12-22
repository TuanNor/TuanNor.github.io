// PROTOTYPE - NOT FOR PRODUCTION
// Bộ hiệu ứng và âm thanh dùng chung: quầng sáng, hạt, vệt vuốt mượt, loé sáng, nhạc cụ gõ gảy tổng hợp. Không cần file ảnh hay file tiếng.
(function (root) {
'use strict';
const TAU = Math.PI * 2, J = { quality: 2 };
let sd = 20261222; const rand = () => (sd = (sd * 16807) % 2147483647) / 2147483647, rnd = (a, b) => a + (b - a) * rand();
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
J.rnd = rnd; J.clamp = cl; J.lerp = (a, b, k) => a + (b - a) * k;
J.outCubic = k => 1 - Math.pow(1 - cl(k, 0, 1), 3); J.outBack = k => { k = cl(k, 0, 1) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
J.mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
J.rgb = hex => { const n = parseInt(hex.slice(1), 16); return hex.length === 4 ? [(n >> 8 & 15) * 17, (n >> 4 & 15) * 17, (n & 15) * 17] : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
J.mix = (a, b, k) => { const p = J.rgb(a), q = J.rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

// ---------- Quầng sáng vẽ sẵn (nhẹ hơn shadowBlur nhiều lần) ----------
const glows = {};
function glowOf(col) {
  if (glows[col]) return glows[col];
  const c = J.mk(128, 128), g = c.getContext('2d'), [r, gg, b] = J.rgb(col), k = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  [[0, 1], [0.12, 0.72], [0.3, 0.32], [0.55, 0.1], [0.8, 0.02], [1, 0]].forEach(s => k.addColorStop(s[0], `rgba(${r},${gg},${b},${s[1]})`)); g.fillStyle = k; g.fillRect(0, 0, 128, 128);
  return (glows[col] = c);
}
J.glow = (ctx, x, y, r, col, a, soft) => { if (a <= 0.004 || r <= 0) return; const o = ctx.globalCompositeOperation, ga = ctx.globalAlpha; if (!soft) ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = ga * Math.min(1, a); ctx.drawImage(glowOf(col), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = ga; ctx.globalCompositeOperation = o; };

// ---------- Loé sáng toàn cảnh: thu nhỏ khung hình, giữ phần sáng, cộng ngược lại ----------
let b1, b2, b3;
J.bloom = (ctx, cv, k) => {
  if (J.quality < 2) return; const w = cv.width >> 2, h = cv.height >> 2; if (w < 8 || h < 8) return;
  if (!b1 || b1.width !== w || b1.height !== h) { b1 = J.mk(w, h); b2 = J.mk(w >> 1, h >> 1); b3 = J.mk(w >> 3, h >> 3); }
  const g1 = b1.getContext('2d'), g2 = b2.getContext('2d'), g3 = b3.getContext('2d');
  g1.globalCompositeOperation = 'copy'; g1.drawImage(cv, 0, 0, w, h); g1.globalCompositeOperation = 'multiply'; g1.drawImage(b1, 0, 0); g1.drawImage(b1, 0, 0); // tự nhân: vùng tối tắt hẳn, vùng sáng còn lại
  g2.globalCompositeOperation = 'copy'; g2.drawImage(b1, 0, 0, b2.width, b2.height); g3.globalCompositeOperation = 'copy'; g3.drawImage(b2, 0, 0, b3.width, b3.height);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
  ctx.globalAlpha = k * 0.55; ctx.drawImage(b2, 0, 0, cv.width, cv.height); ctx.globalAlpha = k * 0.75; ctx.drawImage(b3, 0, 0, cv.width, cv.height); ctx.restore();
};

// ---------- Tự hạ chất lượng khi máy đuối ----------
const pf = { ema: 16, bad: 0 };
J.fixedQ = /[?&]q=([012])/.exec(location.search); if (J.fixedQ) J.quality = +J.fixedQ[1];
J.frame = (ms, onDrop) => { // gọi mỗi khung với thời gian giữa hai khung
  if (J.fixedQ || ms > 200 || ms <= 0) return; pf.ema += (ms - pf.ema) * 0.05; pf.bad = pf.ema > 24 ? pf.bad + 1 : 0;
  if (pf.bad > 80 && J.quality > 0) { J.quality--; pf.bad = 0; pf.ema = 16; onDrop && onDrop(J.quality); }
};
J.dpr = () => Math.min(root.devicePixelRatio || 1, [1, 1.5, 2][J.quality]);

// ---------- Hạt ----------
J.FX = class {
  constructor(cap) { this.a = []; this.cap = cap || 420; }
  add(p) { p.t = 0; if (!p.d) p.d = 0.5; if (this.a.length < this.cap * (J.quality ? 1 : 0.5)) this.a.push(p); return p; }
  clear() { this.a.length = 0; }
  // tia lửa kéo vệt: ang là hướng chính, spread là độ toả
  sparks(x, y, col, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const a = (o.ang === undefined ? 0 : o.ang) + rnd(-1, 1) * (o.spread === undefined ? Math.PI : o.spread), v = (o.v || 420) * rnd(0.25, 1); this.add({ k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g === undefined ? 700 : o.g, drag: o.drag || 2.6, d: (o.d || 0.45) * rnd(0.6, 1.25), col: Array.isArray(col) ? col[i % col.length] : col, r: (o.r || 3.4) * rnd(0.6, 1.2) }); } }
  flash(x, y, r, col, d) { this.add({ k: 'flash', x, y, r, col, d: d || 0.18 }); }
  ring(x, y, r, col, d, w) { this.add({ k: 'ring', x, y, r, col, d: d || 0.4, w: w || 8 }); }
  star(x, y, r, col, d) { this.add({ k: 'star', x, y, r, col, d: d || 0.3, rot: rnd(-0.3, 0.3) }); }
  smoke(x, y, col, n, o) { o = o || {}; for (let i = 0; i < n; i++) this.add({ k: 'smoke', x: x + rnd(-1, 1) * (o.w || 20), y: y + rnd(-1, 1) * (o.h || 14), vx: rnd(-1, 1) * (o.v || 40), vy: -rnd(0.2, 1) * (o.up || 40), g: 0, drag: 1.4, d: (o.d || 0.9) * rnd(0.7, 1.3), r: (o.r || 34) * rnd(0.7, 1.3), col, al: o.al || 0.35 }); }
  bits(x, y, cols, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const a = (o.ang === undefined ? -Math.PI / 2 : o.ang) + rnd(-1, 1) * (o.spread === undefined ? 1.2 : o.spread), v = (o.v || 520) * rnd(0.35, 1); this.add({ k: 'bit', shape: o.shape || 'paper', x: x + rnd(-1, 1) * (o.w || 0), y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g === undefined ? 620 : o.g, drag: o.drag || 1.5, d: (o.d || 1.3) * rnd(0.7, 1.25), r: (o.r || 8) * rnd(0.7, 1.3), col: cols[i % cols.length], rot: rnd(0, TAU), spin: rnd(-9, 9), fl: rnd(0, TAU), fs: rnd(6, 14) }); } }
  // đốm sáng bay về một điểm (điểm số bay vào ô, vào thanh)
  mote(x, y, tx, ty, col, o) { o = o || {}; this.add({ k: 'mote', x, y, x0: x, y0: y, tx, ty, cx: (x + tx) / 2 + rnd(-1, 1) * (o.bend || 90), cy: (y + ty) / 2 + rnd(-1, 1) * (o.bend || 90), col, d: o.d || 0.4, wait: o.wait || 0, r: o.r || 9, hit: o.hit }); }
  update(dt) {
    for (const p of this.a) {
      if (p.wait > 0) { p.wait -= dt; continue; } p.t += dt;
      if (p.vx !== undefined) { const q = Math.exp(-(p.drag || 0) * dt); p.vx *= q; p.vy = p.vy * q + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      if (p.spin) { p.rot += p.spin * dt; p.fl += p.fs * dt; if (p.shape === 'petal') p.x += Math.sin(p.fl * 0.4) * 40 * dt; }
      if (p.k === 'mote') { const u = Math.min(1, p.t / p.d), e = u * u * (3 - 2 * u), i = 1 - e; p.lx = p.x; p.ly = p.y; p.x = i * i * p.x0 + 2 * i * e * p.cx + e * e * p.tx; p.y = i * i * p.y0 + 2 * i * e * p.cy + e * e * p.ty; if (u >= 1 && p.hit) { p.hit(); p.hit = null; } }
    }
    let n = 0; for (const p of this.a) if (p.t < p.d) this.a[n++] = p; this.a.length = n;
  }
  draw(ctx, only) {
    ctx.save(); ctx.lineCap = 'round';
    for (const p of this.a) {
      if (p.wait > 0 || (only && !only(p))) continue; const u = p.t / p.d, a = 1 - u;
      if (p.k === 'spark') { const L = 0.035 + 0.02 * a; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a * 1.5); ctx.strokeStyle = p.col; ctx.lineWidth = p.r * (0.35 + a * 0.75); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * L, p.y - p.vy * L); ctx.stroke(); if (a > 0.55) { ctx.strokeStyle = '#fff'; ctx.lineWidth *= 0.45; ctx.stroke(); } }
      else if (p.k === 'flash') { J.glow(ctx, p.x, p.y, p.r * (0.7 + 0.5 * J.outCubic(u)), p.col, a * a); J.glow(ctx, p.x, p.y, p.r * 0.45 * a, '#ffffff', a); }
      else if (p.k === 'ring') { const e = J.outCubic(u); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * 0.85; ctx.strokeStyle = p.col; ctx.lineWidth = p.w * a + 0.6; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * e, 0, TAU); ctx.stroke(); ctx.globalAlpha = a * 0.25; ctx.lineWidth = p.w * 3 * a + 0.6; ctx.stroke(); }
      else if (p.k === 'star') { const q = p.r * (u < 0.25 ? u * 4 : 1 - (u - 0.25) * 0.9), w = q * 0.13; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(-q, 0); ctx.quadraticCurveTo(0, w * 0.4, 0, w); ctx.quadraticCurveTo(0, w * 0.4, q, 0); ctx.quadraticCurveTo(0, -w * 0.4, 0, -w); ctx.quadraticCurveTo(0, -w * 0.4, -q, 0); ctx.fill(); ctx.rotate(Math.PI / 2); } ctx.restore(); J.glow(ctx, p.x, p.y, q * 0.5, p.col, a * 0.8); }
      else if (p.k === 'smoke') { ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; J.glow(ctx, p.x, p.y, p.r * (0.6 + u * 1.3), p.col, p.al * a * Math.min(1, u * 8), true); }
      else if (p.k === 'mote') { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.8; ctx.strokeStyle = p.col; ctx.lineWidth = p.r * 0.6; if (p.lx !== undefined) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - (p.x - p.lx) * 3.2, p.y - (p.y - p.ly) * 3.2); ctx.stroke(); } ctx.globalAlpha = 1; J.glow(ctx, p.x, p.y, p.r * 2.6, p.col, 0.9); J.glow(ctx, p.x, p.y, p.r, '#ffffff', 0.9); }
      else if (p.k === 'bit') {
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.min(1, a * 3); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); const f = Math.cos(p.fl); ctx.scale(1, Math.max(0.12, Math.abs(f))); ctx.fillStyle = f < 0 ? J.mix(p.col, '#000000', 0.25) : p.col;
        if (p.shape === 'petal') { ctx.beginPath(); ctx.moveTo(-p.r, 0); ctx.quadraticCurveTo(0, -p.r * 0.9, p.r, 0); ctx.quadraticCurveTo(0, p.r * 0.9, -p.r, 0); ctx.fill(); }
        else if (p.shape === 'coin') { ctx.beginPath(); ctx.arc(0, 0, p.r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(90,58,8,0.75)'; ctx.fillRect(-p.r * 0.28, -p.r * 0.28, p.r * 0.56, p.r * 0.56); }
        else if (p.shape === 'shard') { ctx.beginPath(); ctx.moveTo(-p.r, p.r * 0.5); ctx.lineTo(p.r * 0.2, -p.r); ctx.lineTo(p.r, p.r * 0.7); ctx.closePath(); ctx.fill(); }
        else ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        ctx.restore();
      }
    }
    ctx.restore();
  }
};

// ---------- Vệt vuốt: nối cong qua mọi điểm chạm, thon hai đầu, tan dần theo thời gian thật ----------
J.Trail = class {
  constructor(o) { this.p = []; this.o = Object.assign({ life: 0.2, w: 15, edge: '#ffc94a', core: '#fffdf4' }, o); }
  add(x, y, t) { const l = this.p[this.p.length - 1]; if (l && Math.hypot(x - l.x, y - l.y) < 2.5) return; this.p.push({ x, y, t }); if (this.p.length > 90) this.p.shift(); }
  cut() { if (this.p.length) this.p.push(null); }
  draw(ctx, now, tint) {
    const o = this.o; while (this.p.length && (!this.p[0] || now - this.p[0].t > o.life)) this.p.shift();
    let seg = []; const segs = [seg]; for (const q of this.p) { if (!q) { seg = []; segs.push(seg); } else seg.push(q); }
    for (const s of segs) if (s.length > 1) this.ribbon(ctx, s, now, tint);
  }
  ribbon(ctx, s, now, tint) {
    const o = this.o, c = []; // Catmull-Rom qua các điểm thật
    for (let i = 0; i < s.length - 1; i++) { const a = s[i - 1] || s[i], b = s[i], d = s[i + 1], e = s[i + 2] || d, n = Math.min(6, 1 + (Math.hypot(d.x - b.x, d.y - b.y) / 14 | 0));
      for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; c.push({ x: 0.5 * (2 * b.x + (d.x - a.x) * u + (2 * a.x - 5 * b.x + 4 * d.x - e.x) * u2 + (3 * b.x - a.x - 3 * d.x + e.x) * u3), y: 0.5 * (2 * b.y + (d.y - a.y) * u + (2 * a.y - 5 * b.y + 4 * d.y - e.y) * u2 + (3 * b.y - a.y - 3 * d.y + e.y) * u3), t: b.t + (d.t - b.t) * u }); } }
    c.push(s[s.length - 1]); const n = c.length; if (n < 2) return;
    const shape = (k, w) => { ctx.beginPath(); const L = [], R = [];
      for (let i = 0; i < n; i++) { const p = c[Math.max(0, i - 1)], q = c[Math.min(n - 1, i + 1)], l = Math.hypot(q.x - p.x, q.y - p.y) || 1, nx = -(q.y - p.y) / l, ny = (q.x - p.x) / l, u = i / (n - 1), age = cl(1 - (now - c[i].t) / o.life, 0, 1), ww = w * age * Math.pow(u, 0.7) * (u > 0.9 ? 1 - (u - 0.9) * 7 : 1); L.push([c[i].x + nx * ww, c[i].y + ny * ww]); R.push([c[i].x - nx * ww, c[i].y - ny * ww]); }
      ctx.moveTo(L[0][0], L[0][1]); for (const p of L) ctx.lineTo(p[0], p[1]); for (let i = n - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath(); ctx.fill(); };
    ctx.save(); const col = tint || o.edge; ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.16; ctx.fillStyle = col; shape(0, o.w * 2.7); ctx.globalAlpha = 0.3; shape(0, o.w * 1.6); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 0.95; shape(0, o.w * 0.82); ctx.fillStyle = o.core; ctx.globalAlpha = 1; shape(0, o.w * 0.42);
    const h = c[n - 1], a = cl(1 - (now - h.t) / o.life, 0, 1); J.glow(ctx, h.x, h.y, o.w * 3, col, a * 0.7); ctx.restore();
  }
};

// ---------- Đọc đủ mọi điểm chạm giữa hai khung hình ----------
J.points = e => { const l = e.getCoalescedEvents ? e.getCoalescedEvents() : null; return l && l.length ? l : [e]; };

// ---------- Âm thanh: nhiều lớp (đầu tiếng, thân, đuôi), có vang nhẹ, không méo ----------
J.Audio = class {
  constructor(ac, vol, o) {
    o = o || {}; this.ac = ac; this.muted = false; this.vol = vol; this.last = {}; this.strings = {};
    this.out = ac.createGain(); this.out.gain.value = vol; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; c.attack.value = 0.002; c.release.value = 0.12; this.out.connect(c).connect(ac.destination);
    const sr = ac.sampleRate, nb = this.nb = ac.createBuffer(1, sr * 2, sr), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rand() * 2 - 1;
    const len = sr * (o.room || 0.7) | 0, ir = ac.createBuffer(2, len, sr); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const u = i / len; lp += ((rand() * 2 - 1) - lp) * (0.75 - 0.5 * u); q[i] = lp * Math.pow(1 - u, 3.2) * (i < sr * 0.008 ? 0 : 1); } }
    this.rev = ac.createConvolver(); this.rev.buffer = ir; const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 260; this.send = ac.createGain(); this.send.gain.value = o.wet || 0.32; this.send.connect(hp).connect(this.rev).connect(this.out); // lọc trầm trước khi vang: không bị ồm
  }
  mute(m) { this.muted = m; this.out.gain.setTargetAtTime(m ? 0 : this.vol, this.ac.currentTime, 0.015); }
  gate(key, ms) { const n = this.ac.currentTime; if (n - (this.last[key] === undefined ? -9 : this.last[key]) < ms / 1000) return false; this.last[key] = n; return true; }
  bus(o) { const g = this.ac.createGain(); let tail = g; if (o.pan && this.ac.createStereoPanner) { const p = this.ac.createStereoPanner(); p.pan.value = cl(o.pan, -0.8, 0.8); g.connect(p); tail = p; } tail.connect(this.out); if (o.rev) { const s = this.ac.createGain(); s.gain.value = o.rev; tail.connect(s).connect(this.send); } return g; }
  env(g, t, vol, dur, att) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + (att || 0.003)); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, (att || 0.003) + 0.01)); }
  // tiếng ồn lọc: gió, giấy, vải, bụi
  n(o) { if (this.muted) return; const ac = this.ac, t = ac.currentTime + (o.at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = this.bus(o); s.buffer = this.nb; s.loop = true; f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); this.env(g, t, o.v, o.d, o.att); s.connect(f).connect(g); s.start(t, rand() * 1.5); s.stop(t + o.d + 0.03); }
  // một âm đơn có trượt cao độ
  o(o) { if (this.muted) return; const ac = this.ac, t = ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = this.bus(o); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); this.env(g, t, o.v, o.d, o.att); s.connect(g); s.start(t); s.stop(t + o.d + 0.03); }
  // vật gõ: nhiều âm riêng tắt nhanh chậm khác nhau. m: [[tỉ số, độ to, giây tắt], …]
  modal(o) { if (this.muted) return; const k = 1 + rnd(-1, 1) * (o.var === undefined ? 0.012 : o.var); for (const q of o.m) this.o({ f: o.f * q[0] * k, d: q[2] * (o.len || 1), v: o.v * q[1], att: o.att || 0.002, at: o.at, pan: o.pan, rev: o.rev }); if (o.click) this.n({ f: o.cf || 3800, q: 0.7, d: 0.018, v: o.v * o.click, at: o.at, pan: o.pan }); }
  // dây gảy (Karplus-Strong): đàn tranh, đàn nguyệt
  pluck(o) { if (this.muted) return; const ac = this.ac, base = Math.round(o.f), key = base + '|' + (o.damp || 0.5); let b = this.strings[key];
    if (!b) { const sr = ac.sampleRate, N = Math.round(sr / base), len = sr * 1.3 | 0; b = ac.createBuffer(1, len, sr); const d = b.getChannelData(0), ring = new Float32Array(N); let lp = 0; for (let i = 0; i < N; i++) { lp += ((rand() * 2 - 1) - lp) * 0.62; ring[i] = lp; } const dm = o.damp || 0.5, loss = Math.pow(0.001, 1 / (base * (o.ring || 1.1))); for (let i = 0; i < len; i++) { const j = i % N, nx = ring[(j + 1) % N], v = ring[j]; d[i] = v * Math.min(1, (len - i) / (sr * 0.1)); ring[j] = (v * (1 - dm) + nx * dm) * loss; } this.strings[key] = b; }
    const t = ac.currentTime + (o.at || 0), s = ac.createBufferSource(), g = this.bus(o); s.buffer = b; s.playbackRate.value = o.f / base * (1 + rnd(-1, 1) * 0.0025); if (o.bend) { s.playbackRate.setValueAtTime(o.f / base * o.bend, t); s.playbackRate.linearRampToValueAtTime(o.f / base, t + 0.09); } g.gain.setValueAtTime(o.v, t); s.connect(g); s.start(t); }
  // giọng nói líu lo: nguồn răng cưa qua hai bộ lọc nguyên âm
  voice(o) { if (this.muted) return; const ac = this.ac, V = { a: [760, 1250], o: [480, 880], e: [520, 1850], i: [330, 2250], u: [350, 760] }[o.vow || 'a'], t = ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = this.bus(o); s.type = 'sawtooth'; s.frequency.setValueAtTime(o.f, t); s.frequency.linearRampToValueAtTime(o.f2 || o.f, t + o.d); this.env(g, t, o.v * 3.2, o.d, 0.014); for (let i = 0; i < 2; i++) { const f = ac.createBiquadFilter(), q = ac.createGain(); f.type = 'bandpass'; f.frequency.value = V[i] * (o.size || 1); f.Q.value = 6; q.gain.value = i ? 0.7 : 1; s.connect(f).connect(q).connect(g); } s.start(t); s.stop(t + o.d + 0.03); }
};
// Bảng vật liệu: [tỉ số so với âm gốc, độ to, giây tắt]
J.MAT = {
  bamboo: [[1, 1, 0.16], [2.76, 0.32, 0.07], [5.4, 0.14, 0.035]],                      // đàn t'rưng, mõ tre
  wood: [[1, 1, 0.09], [2.3, 0.4, 0.05], [4.1, 0.2, 0.025]],                           // gõ gỗ
  coin: [[1, 0.8, 0.16], [1.47, 0.7, 0.22], [2.09, 0.6, 0.12], [2.56, 0.45, 0.16], [3.4, 0.2, 0.08]], // đồng xu
  china: [[1, 1, 0.28], [1.83, 0.6, 0.2], [2.71, 0.45, 0.13], [4.3, 0.25, 0.06]],      // chén sứ
  gong: [[1, 0.8, 1.7], [1.52, 0.5, 1.3], [2.0, 0.55, 1.1], [2.74, 0.4, 0.8], [3.76, 0.25, 0.5], [5.2, 0.12, 0.3]], // cồng
  bell: [[1, 1, 2.2], [2.01, 0.55, 1.6], [2.76, 0.42, 1.1], [5.4, 0.2, 0.5]],           // chuông
  steel: [[1, 0.8, 0.3], [1.71, 0.7, 0.26], [2.43, 0.6, 0.2], [3.9, 0.5, 0.14], [5.6, 0.35, 0.09]], // thép chạm thép
};
root.Juice = J;
})(typeof window !== 'undefined' ? window : globalThis);
