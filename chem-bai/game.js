'use strict';
// PROTOTYPE - NOT FOR PRODUCTION
// Chém Bài bản 3: vuốt chém ghép tay poker + xây bộ bùa. Phần vẽ, âm thanh, nhập liệu. Luật nằm trong core.js.
// ============================== Nền tảng (giữ để kiểm bằng máy) ==============================
const Core = window.ChemBaiCore;
const params = new URLSearchParams(location.search);
const tune = new Proxy({}, { get: (_, k) => CONFIG[k].value });
let N = Core.numbers(CONFIG);           // các con số của luật, đọc lại mỗi khi vào bàn mới
const STEP = 1 / 60;
const W = 720, H = 1280;
const FD = '"Alfa Slab One", "Be Vietnam Pro", system-ui, sans-serif'; // chữ tiêu đề, số trên lá bài
const FT = '"Be Vietnam Pro", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; // chữ thường
const clock = window.GAME_CLOCK || { now: () => performance.now() / 1000 };
let rng = Core.makeRng(1);              // ngẫu nhiên của luật chơi (theo seed)
const vr = Core.makeRng(99);            // ngẫu nhiên chỉ để vẽ (tia lửa, rung)
const events = [];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  const r = s * Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * r); canvas.height = Math.round(H * r);
  canvas.style.width = Math.round(W * s) + 'px'; canvas.style.height = Math.round(H * s) + 'px';
  canvas.style.marginTop = Math.max(0, Math.floor((innerHeight - H * s) / 2)) + 'px';
  ctx.setTransform(r, 0, 0, r, 0, 0);
}
addEventListener('resize', fit); fit();
if (document.fonts && document.fonts.load) { ['400 40px "Alfa Slab One"', '500 20px "Be Vietnam Pro"', '700 20px "Be Vietnam Pro"'].forEach(f => document.fonts.load(f, 'Chém Bài ệ').catch(() => {})); }

function store(k, v) { try { if (v === undefined) return localStorage.getItem('chembai3.' + k); localStorage.setItem('chembai3.' + k, String(v)); } catch (e) { return null; } }
function unstore(k) { try { localStorage.removeItem('chembai3.' + k); } catch (e) {} }
function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const fmtM = m => (Math.abs(m - Math.round(m)) < 0.005 ? fmt(m) : (m >= 100 ? fmt(m) : m.toFixed(1).replace('.', ',')));

// ============================== Âm thanh (Web Audio, không dùng file) ==============================
let audio = null, muted = false;
function startAudio() {
  try {
    if (!audio) {
      const ac = window.GAME_AUDIO || new (window.AudioContext || window.webkitAudioContext)();
      const out = ac.createGain(); out.gain.value = muted ? 0 : tune.volume; out.connect(ac.destination);
      const nb = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate), d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
      audio = { ac, out, nb };
    }
    if (audio.ac.state === 'suspended') audio.ac.resume();
  } catch (e) { audio = null; }
}
function setMuted(m) { muted = m; if (audio) audio.out.gain.value = m ? 0 : tune.volume; }
function tone(freq, dur, type, vol, when, slideTo) {
  if (!audio || muted) return;
  const t = audio.ac.currentTime + (when || 0), o = audio.ac.createOscillator(), g = audio.ac.createGain();
  o.type = type || 'triangle'; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audio.out); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, vol, f0, f1, when) {
  if (!audio || muted) return;
  const t = audio.ac.currentTime + (when || 0), s = audio.ac.createBufferSource(), f = audio.ac.createBiquadFilter(), g = audio.ac.createGain();
  s.buffer = audio.nb; f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(audio.out); s.start(t); s.stop(t + dur + 0.02);
}
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
const SCALE = [0, 2, 4, 7, 9]; // ngũ cung: mỗi nấc đếm lên một bậc
const sfx = {
  slice(i) { noise(0.12, 0.35, 5200, 900); tone(PENTA[Math.min(i, 6)], 0.16, 'triangle', 0.22); },
  bip() { tone(180, 0.35, 'sawtooth', 0.22, 0, 60); noise(0.25, 0.3, 400, 120); },
  count(i, big) { const k = Math.min(i, 22), f = 330 * Math.pow(2, (Math.floor(k / 5) * 12 + SCALE[k % 5]) / 12); tone(f, 0.13, 'triangle', 0.2); if (big) { tone(f * 1.5, 0.22, 'square', 0.09); noise(0.18, 0.16, 6000, 2000); } },
  hand(tier) { const n = 2 + Math.min(tier, 5); for (let i = 0; i < n; i++) tone(PENTA[(i + (tier > 3 ? 2 : 0)) % 7] * (tier >= 6 ? 1.5 : 1), 0.22, 'triangle', 0.2, i * 0.07); if (tier >= 4) noise(0.35, 0.18, 7000, 2500, 0.05); },
  miss() { tone(160, 0.2, 'sine', 0.2, 0, 90); },
  clear() { [0, 2, 4, 5, 6].forEach((k, i) => tone(PENTA[k], 0.3, 'triangle', 0.22, i * 0.09)); },
  fail() { [392, 330, 262].forEach((f, i) => tone(f, 0.35, 'triangle', 0.2, i * 0.16)); },
  tap() { tone(700, 0.06, 'square', 0.08); },
  coin() { tone(1320, 0.07, 'square', 0.1); tone(1760, 0.16, 'triangle', 0.16, 0.06); },
  deny() { tone(200, 0.12, 'square', 0.1); tone(150, 0.16, 'square', 0.1, 0.1); },
  boss() { tone(110, 0.7, 'sawtooth', 0.16, 0, 70); noise(0.5, 0.12, 300, 90); },
};

// ============================== Bút vẽ ==============================
const COL = {
  ink: '#1c1730', cream: '#f7edd6', creamDim: '#b9ae98', gold: '#ffc94a', goldDeep: '#e09a1c',
  bich: '#26304f', co: '#d43d3d', ro: '#e07a12', chuon: '#23855a',
  bip: '#8f4dff', bipDark: '#1a1030', bipSoft: '#c9a8ff', // tím: màu của nguy hiểm (lá Bịp, luật của chủ sòng)
  slow: '#6fe3ff',                              // xanh lơ: chỉ dành cho "thời gian chậm"
  diem: '#2c66d8', nhan: '#d6453d',             // ô Điểm xanh dương, ô Nhân đỏ
  white: '#fffaf0', dim: 'rgba(255,250,240,0.62)', panel: '#221a3a', panel2: '#2b2145',
};
const ENH_LOOK = { ngoc: { face: '#d9f2e6', edge: '#2fa37c' }, son: { face: '#ffdcd4', edge: '#c8372d' }, vang: { face: '#ffe7a0', edge: '#c98a12' }, phale: { face: '#eaf1ff', edge: '#7f95c9' } };
const KIND_BG = { diem: '#1d2f55', nhan: '#4a1f2b', xnhan: '#611a1a', luat: '#2b2145', xu: '#3d3214' };
const KIND_NAME = { diem: 'cộng Điểm', nhan: 'cộng Nhân', xnhan: 'nhân Nhân', luat: 'đổi luật', xu: 'kiếm xu' };
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function text(s, x, y, size, c, align, font, weight, outline) {
  ctx.font = (weight || (font === FT ? 700 : 400)) + ' ' + size + 'px ' + (font || FD);
  ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
  if (outline) { ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(4, size * 0.16); ctx.strokeStyle = outline; ctx.strokeText(s, x, y); }
  ctx.fillStyle = c; ctx.fillText(s, x, y);
}
// chữ một dòng tự thu nhỏ cho vừa bề ngang
function fitText(s, x, y, size, maxW, c, align, font, weight, outline) {
  ctx.font = (weight || (font === FT ? 700 : 400)) + ' ' + size + 'px ' + (font || FD);
  const w = ctx.measureText(s).width; text(s, x, y, w > maxW ? Math.max(12, Math.floor(size * maxW / w)) : size, c, align, font, weight, outline);
}
function wrap(s, x, y, maxW, size, col, align) { // trả về số dòng
  ctx.font = '500 ' + size + 'px ' + FT; const words = s.split(' '), lines = []; let line = '';
  words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
  if (line) lines.push(line);
  lines.forEach((l, i) => text(l, x, y + i * size * 1.3, size, col, align || 'left', FT, 500));
  return lines.length;
}
function suitPath(suit, s) {
  ctx.beginPath();
  if (suit === 'co') { ctx.moveTo(0, s * 0.92); ctx.bezierCurveTo(-s * 1.45, -s * 0.05, -s * 0.72, -s * 1.05, 0, -s * 0.38); ctx.bezierCurveTo(s * 0.72, -s * 1.05, s * 1.45, -s * 0.05, 0, s * 0.92); }
  else if (suit === 'ro') { ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.3, -s * 0.35, s * 0.78, 0); ctx.quadraticCurveTo(s * 0.3, s * 0.35, 0, s); ctx.quadraticCurveTo(-s * 0.3, s * 0.35, -s * 0.78, 0); ctx.quadraticCurveTo(-s * 0.3, -s * 0.35, 0, -s); }
  else if (suit === 'bich') { ctx.moveTo(0, -s); ctx.bezierCurveTo(s * 1.45, -s * 0.02, s * 0.75, s * 0.95, s * 0.08, s * 0.32); ctx.lineTo(s * 0.34, s); ctx.lineTo(-s * 0.34, s); ctx.lineTo(-s * 0.08, s * 0.32); ctx.bezierCurveTo(-s * 0.75, s * 0.95, -s * 1.45, -s * 0.02, 0, -s); }
  else { const r = s * 0.44; ctx.arc(0, -s * 0.5, r, 0, 7); ctx.moveTo(-s * 0.5 + r, s * 0.12); ctx.arc(-s * 0.5, s * 0.12, r, 0, 7); ctx.moveTo(s * 0.5 + r, s * 0.12); ctx.arc(s * 0.5, s * 0.12, r, 0, 7); ctx.moveTo(-s * 0.14, -s * 0.3); ctx.lineTo(s * 0.14, -s * 0.3); ctx.lineTo(s * 0.3, s); ctx.lineTo(-s * 0.3, s); ctx.closePath(); }
}
function drawSuit(suit, x, y, s, color) { ctx.save(); ctx.translate(x, y); suitPath(suit, s); ctx.fillStyle = color || COL[suit]; ctx.fill(); ctx.restore(); }
// Đồng xu cổ: tròn, lỗ vuông
function drawCoin(x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = COL.gold; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.16); ctx.strokeStyle = COL.goldDeep; ctx.stroke();
  ctx.fillStyle = '#6b4a10'; ctx.fillRect(x - r * 0.3, y - r * 0.3, r * 0.6, r * 0.6);
}
// Dấu của lá đặc biệt: mỗi loại một hình khác nhau, không chỉ khác màu
function enhBadge(enh, x, y, r) {
  const L = ENH_LOOK[enh]; ctx.save(); ctx.translate(x, y); ctx.fillStyle = L.edge; ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.5;
  if (enh === 'ngoc') { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (enh === 'son') { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = L.face; ctx.fillRect(-r * 0.45, -r * 0.12, r * 0.9, r * 0.24); ctx.fillRect(-r * 0.12, -r * 0.45, r * 0.24, r * 0.9); }
  else if (enh === 'vang') drawCoin(0, 0, r);
  else { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * 0.38 : r * 1.15; i ? ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q) : ctx.moveTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}

// Vẽ một lá bài tâm tại (0,0). o: { dim, glow, mini, back }
function drawCard(spec, w, h, o) {
  o = o || {};
  const x = -w / 2, y = -h / 2, r = w * 0.11;
  if (o.back) { drawCardBack(w, h); return; }
  if (spec.bip) {
    ctx.beginPath(); // viền răng cưa: hình bóng khác hẳn lá thường
    const n = 7, zz = w * 0.05;
    ctx.moveTo(x, y);
    for (let i = 1; i <= n; i++) ctx.lineTo(x + w * i / n, y + (i % 2 ? zz : 0));
    for (let i = 1; i <= n + 2; i++) ctx.lineTo(x + w - (i % 2 ? zz : 0), y + h * i / (n + 2));
    for (let i = 1; i <= n; i++) ctx.lineTo(x + w - w * i / n, y + h - (i % 2 ? zz : 0));
    for (let i = 1; i <= n + 2; i++) ctx.lineTo(x + (i % 2 ? zz : 0), y + h - h * i / (n + 2));
    ctx.closePath();
    ctx.fillStyle = COL.bipDark; ctx.fill(); ctx.lineWidth = w * 0.05; ctx.strokeStyle = COL.bip; ctx.stroke();
    ctx.fillStyle = COL.bip; // hai mắt xếch
    [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * w * 0.08, -h * 0.1); ctx.quadraticCurveTo(k * w * 0.22, -h * 0.26, k * w * 0.36, -h * 0.16); ctx.quadraticCurveTo(k * w * 0.22, -h * 0.06, k * w * 0.08, -h * 0.1); ctx.fill(); });
    ctx.beginPath(); ctx.moveTo(-w * 0.26, h * 0.1); // miệng răng cưa
    for (let i = 1; i <= 6; i++) ctx.lineTo(-w * 0.26 + w * 0.52 * i / 6, h * (i % 2 ? 0.17 : 0.1));
    ctx.lineWidth = w * 0.035; ctx.strokeStyle = COL.bip; ctx.stroke();
    if (!o.mini) text('BỊP', 0, h * 0.34, w * 0.2, COL.bip);
    return;
  }
  const L = spec.enh ? ENH_LOOK[spec.enh] : null, c = o.dim ? '#8c8576' : COL[spec.suit];
  rr(x, y, w, h, r); ctx.fillStyle = o.dim ? COL.creamDim : L ? L.face : COL.cream; ctx.fill();
  if (spec.enh === 'phale' && !o.dim) { ctx.save(); rr(x, y, w, h, r); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = w * 0.09; [-0.25, 0.2].forEach(k => { ctx.beginPath(); ctx.moveTo(x + w * (0.2 + k), y + h); ctx.lineTo(x + w * (0.75 + k), y); ctx.stroke(); }); ctx.restore(); }
  ctx.lineWidth = w * (L && !o.dim ? 0.055 : 0.035); ctx.strokeStyle = o.glow ? COL.gold : L && !o.dim ? L.edge : COL.ink; rr(x, y, w, h, r); ctx.stroke();
  if (!L) { rr(x + w * 0.07, y + w * 0.07, w * 0.86, h - w * 0.14, r * 0.6); ctx.lineWidth = 1.5; ctx.strokeStyle = o.dim ? 'rgba(0,0,0,0.12)' : c + '55'; ctx.stroke(); }
  const lab = Core.rankLabel(spec.rank);
  text(lab, 0, -h * 0.13, h * (lab.length > 1 ? 0.36 : 0.42), c);
  drawSuit(spec.suit, 0, h * 0.27, h * 0.13, c);
  if (L && !o.dim) enhBadge(spec.enh, x + w * 0.2, y + w * 0.21, w * 0.12);
}
function drawCardBack(w, h) {
  rr(-w / 2, -h / 2, w, h, w * 0.14); ctx.fillStyle = '#7a2330'; ctx.fill(); ctx.lineWidth = Math.max(2, w * 0.03); ctx.strokeStyle = COL.gold; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -h * 0.28); ctx.lineTo(w * 0.26, 0); ctx.lineTo(0, h * 0.28); ctx.lineTo(-w * 0.26, 0); ctx.closePath(); ctx.fillStyle = COL.gold; ctx.fill();
}
function miniCard(x, y, w, h, fill, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); rr(-w / 2, -h / 2, w, h, w * 0.18); ctx.fillStyle = fill || COL.cream; ctx.fill(); ctx.lineWidth = Math.max(1.2, w * 0.1); ctx.strokeStyle = COL.ink; ctx.stroke(); ctx.restore(); }
function arrowHead(x, y, ang, sz) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang - 0.5) * sz, y - Math.sin(ang - 0.5) * sz); ctx.lineTo(x - Math.cos(ang + 0.5) * sz, y - Math.sin(ang + 0.5) * sz); ctx.closePath(); ctx.fill(); }

// Biểu tượng bùa: mỗi bùa một hình riêng, vẽ trong ô cạnh `s`. Màu nền ô theo nhóm (cộng Điểm, cộng Nhân, nhân Nhân, đổi luật, kiếm xu).
function drawCharm(id, x, y, s, o) {
  o = o || {}; const kind = Core.CHARMS[id].kind;
  ctx.save(); ctx.translate(x, y);
  rr(-s / 2, -s / 2, s, s, s * 0.2); ctx.fillStyle = KIND_BG[kind]; ctx.fill(); ctx.lineWidth = o.sel ? 5 : 2.5; ctx.strokeStyle = o.sel ? COL.white : COL.gold; ctx.stroke();
  if (kind === 'xnhan') { rr(-s / 2 + s * 0.07, -s / 2 + s * 0.07, s * 0.86, s * 0.86, s * 0.15); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,201,74,0.6)'; ctx.stroke(); }
  const u = s / 64; ctx.lineWidth = 5 * u; ctx.strokeStyle = COL.gold; ctx.fillStyle = COL.gold; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const line = (...p) => { ctx.beginPath(); ctx.moveTo(p[0] * u, p[1] * u); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i] * u, p[i + 1] * u); ctx.stroke(); };
  const poly = (...p) => { ctx.beginPath(); ctx.moveTo(p[0] * u, p[1] * u); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i] * u, p[i + 1] * u); ctx.closePath(); ctx.fill(); };
  const dot = (cx, cy, r) => { ctx.beginPath(); ctx.arc(cx * u, cy * u, r * u, 0, 7); ctx.fill(); };
  switch (id) {
    case 'songhy': ctx.beginPath(); ctx.arc(-9 * u, 0, 13 * u, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(9 * u, 0, 13 * u, 0, 7); ctx.stroke(); break;
    case 'bonla': for (let i = 0; i < 4; i++) miniCard((-19 + i * 12.5) * u, (i % 2 ? 3 : -3) * u, 11 * u, 28 * u, COL.cream, (i - 1.5) * 0.1); ctx.strokeStyle = COL.gold; ctx.lineWidth = 3 * u; line(-24, 22, 24, 22); break;
    case 'thuanbuom': ctx.fillStyle = COL.cream; poly(-2, -22, -2, 8, -20, 8); ctx.fillStyle = '#ffd98a'; poly(3, -16, 3, 8, 18, 8); ctx.fillStyle = COL.gold; poly(-22, 12, 22, 12, 15, 22, -15, 22); ctx.lineWidth = 3 * u; line(0, -24, 0, 12); break;
    case 'lato': poly(-20, 14, -22, -12, -9, 0, 0, -16, 9, 0, 22, -12, 20, 14); break;
    case 'lanho': line(0, 18, 0, -2); ctx.fillStyle = '#58c48b'; ctx.beginPath(); ctx.ellipse(-10 * u, -6 * u, 11 * u, 6 * u, -0.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(10 * u, -10 * u, 11 * u, 6 * u, 0.6, 0, 7); ctx.fill(); break;
    case 'themluot': ctx.save(); ctx.translate(-6 * u, 2 * u); ctx.scale(0.6, 0.6); drawCardBack(34 * u, 48 * u); ctx.restore(); ctx.strokeStyle = COL.gold; ctx.lineWidth = 5 * u; line(10, -12, 24, -12); line(17, -19, 17, -5); break;
    case 'tinhtam': ctx.strokeStyle = COL.slow; ctx.fillStyle = COL.slow; ctx.beginPath(); ctx.moveTo(-13 * u, -18 * u); ctx.lineTo(13 * u, -18 * u); ctx.lineTo(-13 * u, 18 * u); ctx.lineTo(13 * u, 18 * u); ctx.closePath(); ctx.stroke(); poly(-7, 16, 7, 16, 0, 6); break;
    case 'batbip': ctx.save(); ctx.scale(0.42 * u, 0.42 * u); drawCard({ bip: true }, 76, 106, { mini: true }); ctx.restore(); ctx.strokeStyle = COL.gold; ctx.lineWidth = 5 * u; line(-22, 22, 22, -22); break;
    case 'tamda': dot(0, -11, 8.5); dot(-12, 9, 8.5); dot(12, 9, 8.5); break;
    case 'sitinh': drawSuit('co', 0, 1 * u, 17 * u, '#ff6b6b'); ctx.lineWidth = 3.5 * u; line(-24, 12, 24, -12); arrowHead(24 * u, -12 * u, -0.46, 9 * u); break;
    case 'luoimac': ctx.save(); suitPath('bich', 19 * u); ctx.fillStyle = '#7f95d8'; ctx.fill(); ctx.lineWidth = 2.5 * u; ctx.stroke(); ctx.restore(); break;
    case 'gontay': miniCard(-15 * u, 2 * u, 13 * u, 28 * u, COL.cream, -0.25); miniCard(0, -1 * u, 13 * u, 28 * u, COL.cream, 0); miniCard(15 * u, 2 * u, 13 * u, 28 * u, COL.cream, 0.25); break;
    case 'maidao': poly(-8, 16, 16, -20, 23, -23, 21, -15, -2, 21); ctx.fillStyle = '#9a8f7c'; poly(-22, 10, -6, 4, -2, 12, -18, 20); ctx.lineWidth = 2.5 * u; line(12, 8, 20, 12); line(14, 16, 22, 22); break;
    case 'quentay': ctx.lineWidth = 4.5 * u; ctx.beginPath(); ctx.arc(0, 0, 15 * u, -2.6, 0.2); ctx.stroke(); ctx.fillStyle = COL.gold; arrowHead(15 * u * Math.cos(0.2) + 1 * u, 15 * u * Math.sin(0.2) + 5 * u, 1.75, 10 * u); ctx.beginPath(); ctx.arc(0, 0, 15 * u, 0.55, 3.35); ctx.stroke(); arrowHead(15 * u * Math.cos(3.35) - 1 * u, 15 * u * Math.sin(3.35) - 5 * u, -1.4, 10 * u); break;
    case 'ongheo': ctx.fillStyle = '#f09aab'; ctx.beginPath(); ctx.ellipse(-2 * u, 3 * u, 19 * u, 14 * u, 0, 0, 7); ctx.fill(); poly(-14, -8, -10, -19, -4, -9); ctx.beginPath(); ctx.ellipse(17 * u, 3 * u, 6 * u, 7 * u, 0, 0, 7); ctx.fill(); ctx.fillRect(-12 * u, 13 * u, 6 * u, 8 * u); ctx.fillRect(4 * u, 13 * u, 6 * u, 8 * u); ctx.fillStyle = COL.ink; dot(8, -2, 2); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3 * u; line(-7, -9, 3, -9); drawCoin(-2 * u, -19 * u, 6 * u); break;
    case 'tayao': ctx.fillStyle = '#7a5ad0'; poly(-23, -12, 6, -20, 14, 14, -18, 21); miniCard(15 * u, -4 * u, 15 * u, 22 * u, COL.cream, 0.5); ctx.fillStyle = COL.gold; ctx.strokeStyle = COL.gold; ctx.lineWidth = 3 * u; line(6, -20, 14, 14); break;
    case 'capbai': miniCard(-8 * u, 0, 20 * u, 30 * u, COL.cream, -0.2); miniCard(8 * u, 0, 20 * u, 30 * u, '#ffe7a0', 0.2); ctx.fillStyle = COL.ink; dot(-8, 0, 3); dot(8, 0, 3); break;
    case 'dubo': for (let i = 0; i < 5; i++) miniCard((-20 + i * 10) * u, (Math.abs(i - 2) * 3) * u, 11 * u, 26 * u, COL.cream, (i - 2) * 0.16); break;
    case 'canhbac': ctx.fillStyle = '#ff7b2e'; ctx.beginPath(); ctx.moveTo(0, -22 * u); ctx.bezierCurveTo(18 * u, -4 * u, 18 * u, 20 * u, 0, 20 * u); ctx.bezierCurveTo(-18 * u, 20 * u, -14 * u, 0, -6 * u, -6 * u); ctx.bezierCurveTo(-4 * u, -14 * u, 0, -14 * u, 0, -22 * u); ctx.fill(); ctx.fillStyle = '#ffd86a'; ctx.beginPath(); ctx.ellipse(0, 10 * u, 7 * u, 9 * u, 0, 0, 7); ctx.fill(); break;
    case 'thobac': ctx.fillStyle = '#cfeaff'; poly(0, -19, 17, -5, 0, 21, -17, -5); ctx.strokeStyle = '#4a79b8'; ctx.lineWidth = 2.5 * u; line(-17, -5, 17, -5); line(-7, -5, 0, 21); line(7, -5, 0, 21); line(-7, -5, 0, -19); line(7, -5, 0, -19); break;
    case 'vetban': ctx.lineWidth = 5 * u; line(20, -22, -2, 2); ctx.fillStyle = '#e8c27a'; poly(-6, -6, 8, 8, -8, 24, -24, 8); ctx.strokeStyle = COL.ink; ctx.lineWidth = 2 * u; line(-12, 4, -2, 16); line(-17, 9, -7, 20); break;
    case 'kenbai': miniCard(-6 * u, 3 * u, 22 * u, 32 * u, COL.cream, -0.1); ctx.strokeStyle = COL.gold; ctx.lineWidth = 4.5 * u; ctx.beginPath(); ctx.arc(8 * u, -4 * u, 14 * u, -2.2, 0.7); ctx.stroke(); ctx.fillStyle = COL.gold; arrowHead(8 * u + 14 * u * Math.cos(0.7) - 2 * u, -4 * u + 14 * u * Math.sin(0.7) + 5 * u, 2.2, 10 * u); break;
    case 'locla': ctx.fillStyle = '#58c48b'; ctx.beginPath(); ctx.ellipse(-4 * u, -4 * u, 20 * u, 10 * u, -0.7, 0, 7); ctx.fill(); ctx.strokeStyle = '#1f6f48'; ctx.lineWidth = 2.5 * u; line(-16, 10, 8, -17); drawCoin(13 * u, 13 * u, 9 * u); break;
    case 'laikep': drawCoin(-9 * u, 12 * u, 9 * u); drawCoin(-9 * u, 2 * u, 9 * u); drawCoin(-9 * u, -8 * u, 9 * u); ctx.strokeStyle = COL.gold; ctx.lineWidth = 5 * u; line(13, 18, 13, -12); ctx.fillStyle = COL.gold; arrowHead(13 * u, -21 * u, -Math.PI / 2, 12 * u); break;
  }
  ctx.restore();
}
// Dấu hiệu của từng chủ sòng (vẽ trong vòng tròn tím)
function drawBoss(boss, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = COL.bipDark; ctx.fill(); ctx.lineWidth = Math.max(3, r * 0.09); ctx.strokeStyle = COL.bip; ctx.stroke();
  const u = r / 40; ctx.strokeStyle = COL.bipSoft; ctx.fillStyle = COL.bipSoft; ctx.lineWidth = 5 * u; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const slash = () => { ctx.strokeStyle = COL.bip; ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(-24 * u, 24 * u); ctx.lineTo(24 * u, -24 * u); ctx.stroke(); };
  switch (boss.id) {
    case 'laogio': [-12, 0, 12].forEach((yy, i) => { ctx.beginPath(); ctx.moveTo(-24 * u, yy * u); ctx.bezierCurveTo(-8 * u, (yy - 10) * u, 6 * u, (yy + 10) * u, (22 - i * 6) * u, yy * u); ctx.stroke(); }); break;
    case 'baup': drawCardBack(34 * u, 48 * u); break;
    case 'mubip': ctx.save(); ctx.scale(0.5 * u, 0.5 * u); drawCard({ bip: true }, 76, 106, { mini: true }); ctx.restore(); break;
    case 'thayky': drawSuit(boss.suit || 'co', 0, 0, 22 * u, COL.bipSoft); slash(); break;
    case 'laokho': text('1', -4 * u, 2 * u, 46 * u, COL.bipSoft); text('lần', 16 * u, 12 * u, 15 * u, COL.bipSoft, 'center', FT, 700); break;
    case 'muhoi': ctx.beginPath(); ctx.arc(0, 2 * u, 16 * u, -2.4, 0.9); ctx.stroke(); ctx.fillStyle = COL.bipSoft; arrowHead(16 * u * Math.cos(0.9) - 3 * u, 2 * u + 16 * u * Math.sin(0.9) + 6 * u, 2.3, 12 * u); slash(); break;
    case 'laotham': text('4+', 0, 2 * u, 38 * u, COL.bipSoft); break;
    case 'thomay': ctx.beginPath(); ctx.moveTo(-20 * u, 20 * u); ctx.lineTo(18 * u, -18 * u); ctx.stroke(); ctx.beginPath(); ctx.arc(20 * u, -20 * u, 4 * u, 0, 7); ctx.stroke(); ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.moveTo(20 * u, -20 * u); ctx.bezierCurveTo(30 * u, 0, -6 * u, -4 * u, 4 * u, 14 * u); ctx.bezierCurveTo(10 * u, 26 * u, -14 * u, 28 * u, -20 * u, 20 * u); ctx.stroke(); break;
  }
  ctx.restore();
}
// Hình của một món hàng ở chợ (sách luyện, phép lá)
function drawItemIcon(it, x, y, s) {
  if (it.kind === 'charm') { drawCharm(it.id, x, y, s); return; }
  ctx.save(); ctx.translate(x, y); const u = s / 64;
  rr(-s / 2, -s / 2, s, s, s * 0.2); ctx.fillStyle = it.kind === 'book' ? '#1f3a34' : '#3a2a1f'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COL.gold; ctx.stroke();
  if (it.kind === 'book') { // cuốn sách mở
    ctx.fillStyle = COL.cream; ctx.beginPath(); ctx.moveTo(0, -14 * u); ctx.quadraticCurveTo(-12 * u, -22 * u, -24 * u, -16 * u); ctx.lineTo(-24 * u, 14 * u); ctx.quadraticCurveTo(-12 * u, 8 * u, 0, 16 * u); ctx.quadraticCurveTo(12 * u, 8 * u, 24 * u, 14 * u); ctx.lineTo(24 * u, -16 * u); ctx.quadraticCurveTo(12 * u, -22 * u, 0, -14 * u); ctx.fill();
    ctx.strokeStyle = COL.ink; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(0, -14 * u); ctx.lineTo(0, 16 * u); ctx.stroke();
    ctx.fillStyle = COL.goldDeep; ctx.beginPath(); ctx.moveTo(12 * u, 4 * u); ctx.lineTo(12 * u, -10 * u); ctx.lineTo(6 * u, -4 * u); ctx.lineTo(18 * u, -4 * u); ctx.closePath(); ctx.fill();
  } else if (it.kind === 'kham') { ctx.scale(0.46 * u, 0.46 * u); drawCard({ rank: it.rank, suit: 'bich', enh: it.enh }, 84, 116); }
  else if (it.kind === 'loc') { ctx.save(); ctx.scale(0.46 * u, 0.46 * u); drawCard({ rank: it.rank, suit: 'bich' }, 84, 116, { dim: true }); ctx.restore(); ctx.strokeStyle = COL.nhan; ctx.lineWidth = 6 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-18 * u, -18 * u); ctx.lineTo(18 * u, 18 * u); ctx.moveTo(18 * u, -18 * u); ctx.lineTo(-18 * u, 18 * u); ctx.stroke(); }
  else { drawSuit(it.from, -15 * u, 0, 12 * u, it.from === 'bich' ? '#8fa2e0' : COL[it.from]); drawSuit(it.to, 16 * u, 0, 12 * u, it.to === 'bich' ? '#8fa2e0' : COL[it.to]); ctx.fillStyle = COL.gold; ctx.strokeStyle = COL.gold; ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.moveTo(-5 * u, 0); ctx.lineTo(3 * u, 0); ctx.stroke(); arrowHead(7 * u, 0, 0, 7 * u); }
  ctx.restore();
}
function lantern(x, y, s, glowA) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, s * 5); g.addColorStop(0, 'rgba(255,170,70,' + glowA + ')'); g.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = g; ctx.fillRect(x - s * 5, y - s * 5, s * 10, s * 10);
  ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - s * 1.5); ctx.lineTo(x, y - s * 4); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, s * 0.95, s * 1.2, 0, 0, 7); ctx.fillStyle = '#d8432f'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,120,0.7)'; ctx.lineWidth = 2;
  [-0.5, 0, 0.5].forEach(k => { ctx.beginPath(); ctx.ellipse(x, y, s * 0.95 * Math.cos(k * 1.6), s * 1.2, 0, 0, 7); ctx.stroke(); });
  ctx.fillStyle = COL.goldDeep; ctx.fillRect(x - s * 0.45, y - s * 1.36, s * 0.9, s * 0.2); ctx.fillRect(x - s * 0.45, y + s * 1.16, s * 0.9, s * 0.2);
  ctx.strokeStyle = COL.goldDeep; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + s * 1.36); ctx.lineTo(x, y + s * 2.3); ctx.stroke();
}

// ----- Nền từng sòng: càng vào sâu càng tối và lạnh, đèn lồng thưa dần; bàn chủ sòng có đôi mắt đang nhìn -----
// (thẻ ý đồ nghệ thuật: ấm và đông vui ở đầu ngõ, vắng và bị để ý khi thắng lớn)
const PLACES = [
  { name: 'Quán nước đầu ngõ', top: '#2e1d3a', bot: '#17101f', lanterns: [[64, 324, 0.95], [656, 324, 0.95], [360, 312, 0.75]], glow: 0.34 },
  { name: 'Sòng chợ đêm',      top: '#271840', bot: '#130d22', lanterns: [[64, 324, 0.95], [656, 324, 0.95]], glow: 0.28 },
  { name: 'Bến thuyền',        top: '#1b2444', bot: '#0d1024', lanterns: [[64, 326, 0.85], [656, 318, 0.7]], glow: 0.22 },
  { name: 'Lầu trà phố cổ',    top: '#1a1c40', bot: '#0c0c20', lanterns: [[360, 314, 0.8]], glow: 0.18 },
  { name: 'Chiếu của ông trùm', top: '#14163a', bot: '#09091a', lanterns: [[360, 314, 0.65]], glow: 0.13 },
  { name: 'Sòng không đáy',    top: '#101030', bot: '#060612', lanterns: [], glow: 0.1 },
];
const placeOf = ante => PLACES[Math.min(ante, PLACES.length - 1)];
const bgCache = {};
function background(ante, eyes) {
  const key = Math.min(ante, PLACES.length - 1) + (eyes ? 'e' : '');
  const P = placeOf(ante);
  if (!bgCache[key]) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g2 = c.getContext('2d');
    const g = g2.createLinearGradient(0, 0, 0, H); g.addColorStop(0, P.top); g.addColorStop(1, P.bot);
    g2.fillStyle = g; g2.fillRect(0, 0, W, H);
    g2.strokeStyle = 'rgba(255,255,255,0.028)'; g2.lineWidth = 2; // vân chiếu
    for (let y = 330; y < H; y += 26) { g2.beginPath(); g2.moveTo(0, y); g2.lineTo(W, y); g2.stroke(); }
    if (ante === 2) { g2.strokeStyle = 'rgba(140,170,255,0.07)'; g2.lineWidth = 3; for (let y = 1010; y < H; y += 38) { g2.beginPath(); for (let x = 0; x <= W; x += 40) g2.lineTo(x, y + Math.sin(x / 55 + y) * 7); g2.stroke(); } } // sóng nước ở bến thuyền
    if (eyes) { // bàn chủ sòng: bóng người đang nhìn - càng thắng lớn càng bị để ý
      g2.fillStyle = 'rgba(8,6,20,0.5)'; g2.beginPath(); g2.ellipse(360, 610, 250, 290, 0, 0, 7); g2.fill();
      g2.fillStyle = 'rgba(143,77,255,0.5)';
      [-1, 1].forEach(k => { g2.beginPath(); g2.moveTo(360 + k * 40, 570); g2.quadraticCurveTo(360 + k * 95, 530, 360 + k * 150, 562); g2.quadraticCurveTo(360 + k * 95, 594, 360 + k * 40, 570); g2.fill(); });
    }
    bgCache[key] = c;
  }
  ctx.drawImage(bgCache[key], 0, 0, W, H);
  const fl = 1 + Math.sin((state ? state.t : 0) * 3.1) * 0.05;
  P.lanterns.forEach(l => lantern(l[0], l[1], 26 * l[2], P.glow * fl));
}

// ============================== Trạng thái và luật chạy theo bước ==============================
let scene = 'title', state = null, helpOpen = false;
const hasCharm = id => state.run.charms.some(c => c.id === id);
function todaySeed() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
function loadSave() { try { const o = JSON.parse(store('save') || 'null'); return o && o.v === 3 && o.run && o.run.deck ? o : null; } catch (e) { return null; } }
function save(where) { store('save', JSON.stringify({ v: 3, mode: state.mode, seedv: state.seedv, rs: rng.get(), run: state.run, where, payout: state.payout })); }

function newRun(mode, resume) {
  N = Core.numbers(CONFIG);
  let seedv, run;
  if (resume) { seedv = resume.seedv; mode = resume.mode; rng = Core.makeRng(1); rng.set(resume.rs); run = resume.run; }
  else { seedv = Number(params.get('seed')) || (mode === 'daily' ? todaySeed() : (Math.floor(clock.now() * 1000) % 2147483646) + 1); const m = Core.newRun(seedv, N); run = m.run; rng = m.rng; }
  const tutParam = params.get('tut');
  state = { mode, seedv, run, tb: null, info: null, t: 0, shown: 0, cards: [], parts: [], floats: [], stroke: null, picked: [], phase: 'intro', timer: 0, banner: null,
    shake: 0, hitstop: 0, flash: 0, flashCol: '#fff', sleeveT: 9, lesson: 0, isLesson: false, focus: 0, live: null, count: null, chipsShown: 0, multShown: 0,
    pop: {}, tip: null, payout: resume ? resume.payout : null, sel: -1, deckOpen: false, toast: null, sleeveUsed: null, gained: '', newBest: false, oldBest: 0, slowNow: false,
    tut: tutParam === '1' || (tutParam !== '0' && !store('tut')) };
  if (resume && resume.where === 'shop' && run.shop) { state.info = Core.blindInfo(run, N); scene = 'shop'; }
  else { startTable(); scene = 'play'; }
}
function startTable() {
  const s = state, run = s.run; N = Core.numbers(CONFIG);
  Core.ensureBoss(run, rng); save('table');
  s.info = Core.blindInfo(run, N);
  s.tb = Core.makeTable(run, s.info, rng, { lessons: s.tut && run.cleared === 0 && run.ante === 0 && run.blind === 0 });
  s.lesson = 0; s.cards = []; s.picked = []; s.stroke = null; s.banner = null; s.count = null; s.shown = 0; s.live = null; s.sleeveUsed = null; s.tip = null; s.parts = []; s.floats = [];
  s.phase = 'intro'; s.timer = tune.intro_time + (s.info.boss ? 1.4 : 0);
  if (s.info.boss) sfx.boss();
}
function nextWave() {
  const s = state, tb = s.tb; let specs;
  s.isLesson = s.lesson < tb.lessons;
  specs = s.isLesson ? tb.lesson(s.lesson, s.run.sleeve) : tb.deal(s.run.sleeve);
  s.cards = launch(specs, s.isLesson);
  s.picked = []; s.stroke = null; s.live = null; s.focus = s.info.focus; s.phase = 'toss'; s.banner = null; s.sleeveUsed = null; s.count = null;
}
function launch(specs, lesson) {
  const n = specs.length, g = tune.gravity, y0 = H + tune.card_h * 0.7;
  const order = specs.map((_, i) => i); if (!lesson) Core.shuffle(order, rng);
  return specs.map((spec, i) => {
    let x, apex, delay, drift = 0, rot = 0, spin = 0;
    if (lesson && n === 2) { x = i ? 480 : 240; apex = 540; delay = 0; }
    else if (lesson && n === 3) { x = 180 + i * 180; apex = 560 - (i === 1 ? 60 : 0); delay = i * 0.06; }
    else if (lesson) { x = 110 + i * 125; apex = 660 - Math.sin(i / (n - 1) * Math.PI) * 240; delay = i * 0.06; }
    else { // hai tầng cao - thấp xen kẽ theo cột, để gần đỉnh các lá ít che nhau
      const slot = (W - 130) / n, col = order[i], band = (tune.apex_max - tune.apex_min) * 0.3;
      x = 65 + slot * (col + 0.5) + (rng() - 0.5) * slot * 0.22;
      apex = (col % 2 ? tune.apex_max - band : tune.apex_min) + rng() * band; delay = i * tune.toss_stagger;
      drift = (rng() - 0.5) * 30; rot = (rng() - 0.5) * 0.24; spin = (rng() - 0.5) * 0.28;
    }
    return { spec, x, y: y0, vx: drift, vy: -Math.sqrt(2 * g * (y0 - apex)), rot, spin, delay, live: false, sliced: false, gone: false, cut: 0, pop: 9 };
  });
}
const faceDown = c => !!c.spec.down && c.vy < -70 && !c.sliced; // lá úp của Bà Úp: lên gần tới đỉnh mới lật

// Đoạn thẳng p0-p1 có cắt lá bài (hình chữ nhật xoay) không
function segHitsCard(p0, p1, c) {
  const hw = tune.card_w / 2 - tune.hit_inset, hh = tune.card_h / 2 - tune.hit_inset, cs = Math.cos(-c.rot), sn = Math.sin(-c.rot);
  const loc = p => { const dx = p.x - c.x, dy = p.y - c.y; return { x: dx * cs - dy * sn, y: dx * sn + dy * cs }; };
  const a = loc(p0), b = loc(p1); let t0 = 0, t1 = 1; const d = { x: b.x - a.x, y: b.y - a.y };
  for (const [p, q] of [[-d.x, a.x + hw], [d.x, hw - a.x], [-d.y, a.y + hh], [d.y, hh - a.y]]) {
    if (Math.abs(p) < 1e-9) { if (q < 0) return false; }
    else { const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } }
  }
  return true;
}

// ----- Nhát chém -----
const maxCards = () => (state.isLesson ? tune.max_cards : state.info.maxCards);
function ctxNow() { // hoàn cảnh chấm điểm của nhát đang chém
  const s = state;
  if (s.isLesson) return { N, charms: [], levels: {}, sleeve: s.lesson === 2 ? s.run.sleeve : null };
  return Core.ctxOf(s.run, s.tb, N, s.tb.wavesLeft === 1);
}
function ptrDown(x, y) {
  if (scene !== 'play' || state.phase !== 'toss' || state.stroke) return;
  state.stroke = { pts: [{ x, y }], lx: x, ly: y }; state.tip = null;
  sliceAlong({ x, y }, { x, y });
}
function ptrMove(x, y) {
  const s = state && state.stroke; if (!s || scene !== 'play' || state.phase !== 'toss') return;
  const p0 = { x: s.lx, y: s.ly }, p1 = { x, y };
  s.pts.push(p1); if (s.pts.length > 14) s.pts.shift(); s.lx = x; s.ly = y;
  sliceAlong(p0, p1);
}
function ptrUp() {
  const s = state && state.stroke; if (!s) return;
  if (scene === 'play' && state.phase === 'toss' && state.picked.length) resolveStroke();
  else state.stroke = null;
}
function sliceAlong(p0, p1) {
  const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x), max = maxCards();
  for (const c of state.cards) {
    if (!c.live || c.sliced || c.gone) continue;
    if (state.picked.length >= max) break;
    if (!segHitsCard(p0, p1, c)) continue;
    c.sliced = true; c.cut = ang; state.picked.push(c);
    if (c.spec.bip) { sfx.bip(); buzz(40); } else { sfx.slice(state.picked.length - 1); buzz(12); }
    for (let i = 0; i < 9; i++) spark(c.x, c.y, c.spec.bip ? COL.bip : COL.gold);
    halves(c);
  }
  if (state.picked.length) state.live = Core.scoreHand(state.picked.map(c => c.spec), ctxNow());
  if (state.picked.length >= max) resolveStroke();
}
function resolveStroke() {
  const s = state, run = s.run, specs = s.picked.map(c => c.spec), cx = ctxNow(), res = Core.scoreHand(specs, cx), sleeveBefore = cx.sleeve || null;
  s.stroke = null; s.live = null;
  let ok = true, hint = '';
  if (s.isLesson) {
    const want = Core.LESSON_WANT[s.lesson];
    if (res.id === want && !res.voided && (s.lesson < 2 || res.sleeveUsed)) {
      s.lesson++;
      if (s.lesson >= 2) { run.sleeve = Core.sleeveAfter(specs, sleeveBefore); s.sleeveT = 0; } // từ bài tập 2: lá cuối chui vào tay áo
      if (s.lesson >= s.tb.lessons) { store('tut', 1); s.tut = false; }
    } else { ok = false; hint = s.lesson === 0 ? 'Chém cả 2 lá số 8' : s.lesson === 1 ? 'Chém đủ 5 lá Cơ trong một đường' : 'Chém lá cùng số với lá trong tay áo'; }
  } else {
    const before = run.sleeve; Core.commit(run, s.tb, specs, res); s.tb.wavesLeft--;
    if (run.sleeve !== before) s.sleeveT = 0;
    if (res.xu > 0) sfx.coin();
  }
  s.sleeveUsed = ok && res.sleeveUsed ? sleeveBefore : null; // lá tay áo vừa được ghép vào tay bài (để vẽ trong khay)
  events.push({ type: 'hand', id: res.id, total: ok && !s.isLesson ? res.total : 0, raw: res.total, voided: res.voided, lesson: s.isLesson, zero: res.zero });
  if (!ok) { sfx.miss(); s.banner = { label: 'Chưa đúng', sub: hint, t: 0, bad: true }; s.phase = 'resolve'; s.timer = 1.4; return; }
  if (res.voided) { s.shake = 16; s.flash = 0.4; s.flashCol = COL.bip; buzz(120); s.banner = { label: 'Dính Bịp', sub: 'Tay bài bị hủy', t: 0, bad: true, voided: true }; s.phase = 'resolve'; s.timer = 1.35; return; }
  if (!res.id) { sfx.miss(); s.banner = { label: 'Chỉ có Bịp', sub: 'Không có tay bài', t: 0, bad: true }; s.phase = 'resolve'; s.timer = 1.1; return; }
  res.scoring.forEach(i => { if (i >= 0) s.picked[i].scored = true; });
  const n = res.steps.length, tier = Core.HANDS[res.id].tier;
  s.count = { res, i: 0, t: 0.28, stepT: Math.max(tune.count_min, tune.count_step - 0.005 * n), pending: s.isLesson ? 0 : res.total, lesson: s.isLesson, tail: -1 };
  s.chipsShown = 0; s.multShown = 0; s.pop = {};
  s.banner = { label: res.name, lv: res.steps[0].lv, t: 0, tier, counting: true };
  if (s.picked.length >= 4 || tier >= 4) { s.hitstop = tune.hitstop; buzz(60); }
  s.shake = 4 + tier; s.phase = 'count';
}
const trayGeom = () => { const n = state.picked.length, sl = state.sleeveUsed ? 1 : 0, m = n + sl, small = m >= 6, gap = small ? 84 : 96; return { n, gap, mw: small ? 74 : 84, mh: small ? 103 : 117, x0: W / 2 - (m - 1) * gap / 2 + sl * gap, y: 1126 }; }; // có lá tay áo thì khay thêm một chỗ bên trái; đủ 6 chỗ thì thu nhỏ để không đè lên ô Tay áo
const trayPos = i => { const g = trayGeom(); return { x: g.x0 + i * g.gap, y: g.y }; }; // i = -1 là lá tay áo
const stripPos = j => ({ x: 57 + j * 62, y: 226 });
function applyStep(st, i) {
  const s = state; s.chipsShown = st.chips; s.multShown = st.mult;
  let p;
  if (st.k === 'hand') { s.banner.pulse = 0; sfx.count(0); return; }
  if (st.k === 'charm') { s.pop['c' + st.j] = 0; p = stripPos(st.j); p = { x: p.x, y: p.y + 58 }; if (st.pi !== undefined) s.pop['k' + st.pi] = 0; }
  else { s.pop['k' + st.pi] = 0; p = trayPos(st.pi); p = { x: p.x, y: p.y - 78 }; }
  let txt, col;
  if (st.dead) { txt = 'kỵ'; col = COL.bipSoft; }
  else if (st.xm) { txt = '×' + fmtM(st.xm); col = COL.nhan; s.shake = Math.max(s.shake, 9); s.boxPop = 0; }
  else if (st.dm) { txt = '+' + fmtM(st.dm); col = COL.nhan; }
  else if (st.dx) { txt = '+' + st.dx + ' xu'; col = COL.gold; }
  else { txt = '+' + st.dc; col = '#8fb6ff'; }
  s.floats.push({ x: p.x, y: p.y, txt, t: 0, col, small: true, big: !!st.xm });
  if (st.dead) sfx.miss(); else sfx.count(i, !!st.xm);
  if (st.xm) buzz(25);
}
function advanceCount(dt) {
  const s = state, c = s.count;
  if (c.tail >= 0) { c.tail -= dt; if (c.tail <= 0) finishCount(); return; }
  c.t -= dt;
  while (c.t <= 0 && c.i < c.res.steps.length) { const st = c.res.steps[c.i]; applyStep(st, c.i); c.i++; c.t += c.stepT * (st.xm ? 1.7 : 1); }
  if (c.i >= c.res.steps.length) c.tail = Math.max(0.12, c.stepT * 1.6);
}
function finishCount() {
  const s = state, c = s.count, res = c.res, tier = Core.HANDS[res.id].tier, b = s.banner;
  b.counting = false; b.total = res.total; b.zero = res.zero; b.lesson = c.lesson; b.t2 = 0; b.bad = !!res.zero;
  if (res.zero) { sfx.bip(); s.shake = 12; s.flash = 0.3; s.flashCol = COL.bip; }
  else {
    sfx.hand(tier); s.shake = 6 + tier * 2 + Math.min(12, Math.log10(res.total + 1) * 2.5); s.flash = tier >= 4 || res.total >= s.info.target * 0.5 ? 0.34 : 0.16; s.flashCol = COL.gold; buzz(40);
  }
  s.count = null; s.phase = 'resolve'; s.timer = res.zero ? 1.6 : tier >= 4 ? 1.5 : 1.15;
}
function missed() { // cả lượt rơi hết mà chưa chém
  const s = state, tb = s.tb; s.stroke = null; sfx.miss();
  if (s.isLesson) s.banner = { label: 'Thử lại nhé', sub: '', t: 0, bad: true };
  else if (tb.skipsLeft > 0) { tb.skipsLeft--; s.banner = { label: 'Bỏ lượt', sub: tb.skipsLeft ? 'Còn ' + tb.skipsLeft + ' lần bỏ' : 'Hết lần bỏ: lần sau là mất lượt', t: 0, bad: true, plain: true }; }
  else { tb.wavesLeft--; s.banner = { label: 'Trượt!', sub: 'Mất một lượt', t: 0, bad: true }; }
  events.push({ type: 'miss', skips: tb.skipsLeft, waves: tb.wavesLeft }); s.phase = 'resolve'; s.timer = 0.85;
}
function skipWave() { // nút "Bỏ lượt": cho cả lượt rơi luôn, chỉ bấm được khi còn lần bỏ
  const s = state; if (scene !== 'play' || s.phase !== 'toss' || s.isLesson || s.picked.length || s.tb.skipsLeft <= 0) return;
  s.cards.forEach(c => { c.gone = true; });
}
function spark(x, y, col) { const a = vr() * 6.283, v = 120 + vr() * 380; state.parts.push({ k: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, t: 0, life: 0.35 + vr() * 0.35, col }); }
function halves(c) { // hai nửa lá bài văng ra hai bên đường chém
  const nx = -Math.sin(c.cut), ny = Math.cos(c.cut);
  [-1, 1].forEach(k => state.parts.push({ k: 'h', card: c, side: k, x: c.x, y: c.y, rot: c.rot, vx: c.vx * 0.3 + nx * k * (90 + vr() * 60), vy: -140 + ny * k * 90, spin: k * (1.2 + vr()), t: 0, life: 0.8 }));
}

// ----- Chợ đêm -----
function openShop() { const s = state; s.run.shop = Core.rollShop(s.run, rng, N); s.sel = -1; s.deckOpen = false; s.toast = null; scene = 'shop'; save('shop'); }
function leaveShop() { const s = state; Core.advance(s.run); s.payout = null; s.sel = -1; s.deckOpen = false; startTable(); scene = 'play'; }
function toast(msg) { state.toast = { msg, t: 0 }; }
function buyItem(i) {
  const s = state, it = s.run.shop[i]; if (!it) return;
  const r = Core.buy(s.run, it, N);
  if (r.ok) { sfx.coin(); events.push({ type: 'buy', kind: it.kind, id: it.id || it.hand || it.enh || it.kind }); if (it.kind === 'charm') s.sel = s.run.charms.length - 1; else toast('Đã dùng: ' + Core.itemName(it)); save('shop'); }
  else { sfx.deny(); toast(r.why); }
}
function sellSel() { const s = state; if (s.sel < 0) return; const v = Core.sell(s.run, s.sel); s.sel = -1; sfx.coin(); toast('Bán được ' + v + ' xu'); events.push({ type: 'sell' }); save('shop'); }
function moveSel(d) { const s = state; if (s.sel < 0) return; s.sel = Core.move(s.run, s.sel, d); save('shop'); }
function rerollShop() { const s = state; if (Core.reroll(s.run, rng, N)) { sfx.coin(); events.push({ type: 'reroll' }); save('shop'); } else { sfx.deny(); toast('Thiếu xu'); } }

const scenes = {
  title: {
    update(dt) { tAnim += dt; if (pressed('Enter') || pressed('Space')) newRun('free'); },
    draw() { drawTitle(); },
  },
  play: {
    update(dt) {
      if (pressed('KeyP') || pressed('Escape')) { scene = 'pause'; return; }
      const s = state, tb = s.tb;
      if (s.hitstop > 0) { s.hitstop -= dt; return; }
      const vis = tb.score - (s.count ? s.count.pending : 0);
      s.t += dt; s.sleeveT += dt; s.shown += (vis - s.shown) * Math.min(1, dt * 9); if (Math.abs(vis - s.shown) < 0.6) s.shown = vis;
      s.shake = Math.max(0, s.shake - dt * 40); s.flash = Math.max(0, s.flash - dt * 2.2);
      if (s.banner) { s.banner.t += dt; if (s.banner.t2 !== undefined) s.banner.t2 += dt; if (s.banner.pulse !== undefined) s.banner.pulse += dt; }
      if (s.boxPop !== undefined) s.boxPop += dt;
      Object.keys(s.pop).forEach(k => { s.pop[k] += dt; });
      if (s.tip) { s.tip.t += dt; if (s.tip.t > 3.2) s.tip = null; }
      s.floats.forEach(f => { f.t += dt; }); s.floats = s.floats.filter(f => f.t < (f.small ? 0.6 : 1.1));
      const holding = !!s.stroke && s.phase === 'toss';
      if (holding) s.focus = Math.max(0, s.focus - dt);
      const ts = (holding && s.focus > 0 ? tune.slow : 1) * (s.isLesson ? tune.lesson_speed : s.info.speed);
      s.slowNow = holding && s.focus > 0;
      const pdt = dt * (s.slowNow ? 0.35 : 1);
      s.parts.forEach(p => { p.t += pdt; p.x += p.vx * pdt; p.y += p.vy * pdt; p.vy += (p.k === 'h' ? 900 : 700) * pdt; if (p.k === 'h') p.rot += p.spin * pdt; });
      s.parts = s.parts.filter(p => p.t < p.life);

      if (s.phase === 'intro') { s.timer -= dt; if (s.timer <= 0) nextWave(); return; }
      // bài bay
      let alive = 0;
      for (const c of s.cards) {
        if (c.gone || c.sliced) continue;
        if (c.delay > 0) { c.delay -= dt * ts; alive++; continue; }
        c.live = true; const d = dt * ts * (s.phase !== 'toss' ? 1.7 : 1);
        c.x += c.vx * d; c.y += c.vy * d; c.vy += tune.gravity * d; c.rot += c.spin * d;
        if (c.vy > 0 && c.y > H + tune.card_h) c.gone = true; else alive++;
      }
      if (s.phase === 'toss' && alive === 0) { if (s.picked.length) resolveStroke(); else missed(); }
      else if (s.phase === 'count') advanceCount(dt);
      else if (s.phase === 'resolve') {
        s.timer -= dt;
        if (s.timer <= 0) {
          const done = s.lesson >= tb.lessons;
          if (done && tb.score >= s.info.target) {
            s.payout = Core.payout(s.run, s.info, tb.wavesLeft, N);
            s.phase = 'clear'; s.timer = 2.0; sfx.clear(); s.cards = []; s.flash = 0.4; s.flashCol = COL.gold; s.banner = null; s.picked = []; s.sleeveUsed = null;
            events.push({ type: 'clear', ante: s.run.ante, blind: s.run.blind, payout: s.payout.total });
          } else if (done && !s.isLesson && tb.wavesLeft <= 0) { s.gained = 'còn thiếu ' + fmt(s.info.target - tb.score) + ' điểm'; sfx.fail(); finish(false); }
          else nextWave();
        }
      } else if (s.phase === 'clear') {
        s.timer -= dt;
        if (s.timer <= 0) { if (s.info.final) finish(true); else openShop(); }
      }
    },
    draw() { drawPlay(); },
  },
  shop: {
    update(dt) { const s = state; s.t += dt; if (s.toast) { s.toast.t += dt; if (s.toast.t > 1.8) s.toast = null; } if (pressed('Enter') && !s.deckOpen) leaveShop(); },
    draw() { drawShop(); if (state.deckOpen) { buttons = []; drawDeck(); } },
  },
  pause: {
    update() { if (pressed('KeyP') || pressed('Escape')) scene = 'play'; },
    draw() { drawPlay(true); drawPause(); },
  },
  over: {
    update(dt) { state.t += dt; if (pressed('KeyR') || pressed('Enter')) newRun(state.mode); },
    draw() { drawPlay(true); drawEnd(false); },
  },
  results: {
    update(dt) { state.t += dt; },
    draw() { drawPlay(true); drawEnd(true); },
  },
  figures: {
    update(dt) { tAnim += dt; },
    draw() { drawFigures(); },
  },
};
function finish(win) {
  const s = state, key = s.mode === 'daily' ? 'daily.' + todaySeed() : 'best';
  const old = Number(store(key)) || 0, now = s.run.cleared;
  s.newBest = now > old; if (s.newBest) store(key, now); s.oldBest = Math.max(old, now);
  if (win) store('won', 1);
  s.stroke = null; s.cards = []; s.banner = null; s.picked = []; s.floats = []; s.count = null; s.sleeveUsed = null; s.phase = 'done'; s.parts = [];
  events.push({ type: win ? 'win' : 'lose', cleared: now });
  unstore('save');
  scene = win ? 'results' : 'over';
}
function goEndless() { const s = state; s.run.endless = true; s.info = Core.blindInfo(s.run, N); openShop(); } // thắng sòng cuối rồi chơi tiếp: mốc cứ nhân lên mãi

// ============================== Vẽ từng màn ==============================
let tAnim = 0, buttons = [], helpPage = 0;
function button(id, x, y, w, h, label, onTap, o) {
  o = o || {};
  rr(x, y, w, h, Math.min(22, h / 2)); ctx.fillStyle = o.fill || COL.gold; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = o.stroke || COL.ink; ctx.stroke();
  if (label) fitText(label, x + w / 2, y + h / 2 + 2, o.size || 34, w - 20, o.color || COL.ink, 'center', o.font || FD);
  buttons.push({ id, x, y, w, h, onTap });
}
const SOFT = { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 28, font: FT };
function iconButton(id, x, y, kind, onTap) { // nút tròn nhỏ góc trên: ?, tạm dừng, loa
  const r = 30; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = 'rgba(20,14,36,0.75)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COL.gold; ctx.stroke();
  ctx.strokeStyle = COL.gold; ctx.fillStyle = COL.gold; ctx.lineWidth = 5; ctx.lineCap = 'round';
  if (kind === 'help') text('?', x, y + 2, 36, COL.gold);
  else if (kind === 'pause') { ctx.beginPath(); ctx.moveTo(x - 8, y - 11); ctx.lineTo(x - 8, y + 11); ctx.moveTo(x + 8, y - 11); ctx.lineTo(x + 8, y + 11); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(x - 14, y - 6); ctx.lineTo(x - 6, y - 6); ctx.lineTo(x + 3, y - 14); ctx.lineTo(x + 3, y + 14); ctx.lineTo(x - 6, y + 6); ctx.lineTo(x - 14, y + 6); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 3.5; if (muted) { ctx.beginPath(); ctx.moveTo(x + 9, y - 8); ctx.lineTo(x + 19, y + 8); ctx.moveTo(x + 19, y - 8); ctx.lineTo(x + 9, y + 8); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(x + 4, y, 12, -0.8, 0.8); ctx.stroke(); } }
  buttons.push({ id, x: x - r - 6, y: y - r - 6, w: r * 2 + 12, h: r * 2 + 12, onTap });
}
function topButtons(withPause) {
  iconButton('mute', W - 50, 50, 'mute', () => setMuted(!muted));
  iconButton('help', W - 124, 50, 'help', () => { helpOpen = true; helpPage = 0; });
  if (withPause) iconButton('pause', W - 198, 50, 'pause', () => { scene = 'pause'; });
}
function money(x, y, v, size, align) { // đồng xu + số, canh phải theo x
  const s = fmt(v); ctx.font = '400 ' + size + 'px ' + FD; const w = ctx.measureText(s).width;
  const rx = align === 'left' ? x + size * 0.9 + w : x;
  text(s, rx, y + 1, size, COL.gold, 'right', FD, 400, COL.ink); drawCoin(rx - w - size * 0.55, y, size * 0.4);
}
const blindTitle = (run, info) => 'Sòng ' + (run.ante + 1) + (run.endless ? '' : '/' + N.antes) + ' · ' + (info.boss ? Core.BOSSES[info.boss.id].name : info.kind);
const bossRule = b => Core.BOSSES[b.id].text(N, b);

function drawTitle() {
  state = state || { t: 0 }; state.t = tAnim; background(0);
  // vài lá bài lượn phía sau cho thấy ngay game chơi gì
  const demo = [{ rank: 14, suit: 'bich' }, { rank: 13, suit: 'co', enh: 'son' }, { rank: 12, suit: 'ro' }, { rank: 11, suit: 'chuon', enh: 'vang' }, { rank: 10, suit: 'co' }];
  demo.forEach((d, i) => { const ph = tAnim * 0.55 + i * 1.3, x = 110 + i * 125, y = 720 + Math.sin(ph) * 40 - Math.sin(i / 4 * Math.PI) * 90;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(ph * 0.8) * 0.18); drawCard(d, 112, 156); ctx.restore(); });
  const k = (tAnim * 0.6) % 1.6; if (k < 1) { ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = COL.gold; ctx.shadowBlur = 22; ctx.strokeStyle = COL.white; ctx.lineWidth = 9 * (1 - k * 0.5);
    ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20 * Math.min(1, k * 1.4), x = 40 + u * 640, y = 730 - Math.sin(u * Math.PI) * 95; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
  text('CHÉM', W / 2, 250, 150, COL.gold, 'center', FD, 400, COL.ink);
  text('BÀI', W / 2, 390, 150, COL.white, 'center', FD, 400, COL.ink);
  text('Vuốt một đường · ghép một tay bài · gom bùa phá sòng', W / 2, 492, 26, COL.dim, 'center', FT, 500);
  const sv = loadSave(); let y = 880;
  if (sv) {
    const info = Core.blindInfo(sv.run, N);
    button('resume', 160, y, 400, 96, 'CHƠI TIẾP', () => newRun(sv.mode, sv), { size: 44 });
    text('Sòng ' + (sv.run.ante + 1) + ' · ' + (sv.where === 'shop' ? 'đang ở chợ đêm' : info.kind) + ' · ' + sv.run.charms.length + ' bùa', W / 2, y + 122, 23, COL.dim, 'center', FT, 500);
    y += 150; button('play', 160, y, 400, 76, 'Ván mới', () => newRun('free'), SOFT); y += 92;
  } else { button('play', 160, y, 400, 96, 'CHƠI', () => newRun('free'), { size: 46 }); y += 116; }
  const db = Number(store('daily.' + todaySeed())) || 0;
  button('daily', 160, y, 400, 76, 'Ván hôm nay' + (db ? ' · qua ' + db + ' bàn' : ''), () => newRun('daily'), SOFT);
  const best = Number(store('best')) || 0;
  text(best ? 'Kỷ lục: qua ' + best + ' bàn' + (store('won') ? ' · đã thắng sòng' : '') : 'Một ván: 5 sòng, mỗi sòng 3 bàn', W / 2, 1236, 24, best ? COL.gold : COL.dim, 'center', FT, 700);
  topButtons(false);
}

function drawPlay(frozen) {
  const s = state, run = s.run, info = s.info, tb = s.tb;
  ctx.save();
  if (s.shake > 0.3 && !frozen) ctx.translate((vr() - 0.5) * s.shake, (vr() - 0.5) * s.shake);
  background(run.ante, !!info.boss);
  if (s.slowNow) { // thời gian chậm: viền xanh lơ, nền tối lại để lá bài nổi lên
    ctx.fillStyle = 'rgba(6,10,30,0.32)'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, H * 0.62); g.addColorStop(0, 'rgba(111,227,255,0)'); g.addColorStop(1, 'rgba(111,227,255,0.22)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  // đường dẫn tay cho bài tập
  if (s.phase === 'toss' && s.isLesson && !s.picked.length) {
    let cs = s.cards.filter(c => c.live && !c.gone).sort((a, b) => a.x - b.x);
    if (s.lesson === 2 && run.sleeve) { const m = cs.find(c => c.spec.rank === run.sleeve.rank); cs = m ? [{ x: m.x - 70, y: m.y + 26 }, m, { x: m.x + 70, y: m.y - 26 }] : []; }
    if (cs.length >= 2) {
      ctx.save(); ctx.setLineDash([14, 14]); ctx.lineDashOffset = -s.t * 60; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,201,74,0.9)'; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cs[0].x - 90, cs[0].y + 10); cs.forEach(c => ctx.lineTo(c.x, c.y)); const L = cs[cs.length - 1]; ctx.lineTo(L.x + 90, L.y + 10); ctx.stroke(); ctx.restore();
      const u = (s.t * 0.9) % 1, n = cs.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), a = cs[i], b = cs[i + 1], q = f - i;
      ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * q, a.y + (b.y - a.y) * q, 22, 0, 7); ctx.fillStyle = 'rgba(255,250,240,0.85)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = COL.gold; ctx.stroke();
      rr(40, s.lesson === 2 ? 292 : 302, W - 80, s.lesson === 2 ? 92 : 60, 18); ctx.fillStyle = 'rgba(8,6,20,0.78)'; ctx.fill();
      if (s.lesson === 2) { text('Lá cuối bạn vừa chém đã chui vào TAY ÁO', W / 2, 318, 27, COL.gold, 'center', FT, 700); text('Chém lá cùng số để ghép Đôi với nó', W / 2, 356, 27, COL.white, 'center', FT, 700); }
      else text(s.lesson === 0 ? 'Vuốt một đường qua 2 lá giống số' : 'Một đường cong qua cả 5 lá cùng chất', W / 2, 333, 29, COL.white, 'center', FT, 700);
    }
  }
  // lá bài đang bay
  for (const c of s.cards) {
    if (!c.live || c.gone || c.sliced) continue;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
    if (c.spec.bip) { ctx.shadowColor = COL.bip; ctx.shadowBlur = 24; }
    drawCard(c.spec, tune.card_w, tune.card_h, { dim: s.phase !== 'toss', back: faceDown(c) }); ctx.restore();
  }
  // nửa lá bài và tia lửa
  for (const p of s.parts) {
    const a = 1 - p.t / p.life;
    if (p.k === 's') { ctx.globalAlpha = a; ctx.fillStyle = p.col; ctx.fillRect(p.x - 4, p.y - 4, 8, 8); ctx.globalAlpha = 1; continue; }
    ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.6); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    const rel = p.card.cut - p.rot; ctx.save(); ctx.rotate(rel); ctx.beginPath(); ctx.rect(-200, p.side > 0 ? 0 : -200, 400, 200); ctx.restore(); ctx.clip();
    drawCard(p.card.spec, tune.card_w, tune.card_h, { glow: p.card.scored }); ctx.restore();
  }
  // vệt dao
  if (s.stroke && s.stroke.pts.length > 1) {
    const pts = s.stroke.pts; ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = COL.gold; ctx.shadowBlur = 20;
    for (let i = 1; i < pts.length; i++) { ctx.strokeStyle = i > pts.length - 4 ? COL.white : COL.gold; ctx.globalAlpha = i / pts.length; ctx.lineWidth = 3 + 11 * i / pts.length; ctx.beginPath(); ctx.moveTo(pts[i - 1].x, pts[i - 1].y); ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
  if (s.flash > 0) { ctx.globalAlpha = Math.min(0.34, s.flash); ctx.fillStyle = s.flashCol; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

  // ----- HUD -----
  ctx.fillStyle = 'rgba(8,6,20,0.42)'; ctx.fillRect(0, 0, W, 282);
  fitText(blindTitle(run, info).toUpperCase(), 30, 38, 29, 430, info.boss ? COL.bipSoft : COL.gold, 'left');
  if (info.boss) fitText(bossRule(info.boss), 30, 76, 22, 440, COL.bipSoft, 'left', FT, 700);
  else text(placeOf(run.ante).name, 30, 76, 23, COL.dim, 'left', FT, 500);
  const bx = 30, by = 104, bw = W - 60, bh = 40, frac = Math.max(0, Math.min(1, s.shown / info.target));
  rr(bx, by, bw, bh, 20); ctx.fillStyle = 'rgba(10,8,22,0.7)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COL.gold; ctx.stroke();
  if (frac > 0.02) { rr(bx + 4, by + 4, (bw - 8) * frac, bh - 8, 16); ctx.fillStyle = COL.gold; ctx.fill(); }
  text(fmt(s.shown) + ' / ' + fmt(info.target), W / 2, by + bh / 2 + 1, 26, COL.white, 'center', FD, 400, COL.ink);
  // lượt còn lại (mỗi lượt một lá úp), số lần bỏ, xu
  text('Lượt', 30, 174, 22, COL.dim, 'left', FT, 500);
  for (let i = 0; i < info.waves; i++) { ctx.save(); ctx.translate(98 + i * 29, 174); ctx.globalAlpha = i < tb.wavesLeft ? 1 : 0.22; drawCardBack(21, 30); ctx.restore(); }
  const sx0 = 112 + info.waves * 29;
  if (info.skips > 0 || (info.boss && info.boss.id === 'muhoi')) {
    text('Bỏ', sx0, 174, 22, COL.dim, 'left', FT, 500);
    for (let i = 0; i < info.skips; i++) { ctx.beginPath(); ctx.arc(sx0 + 50 + i * 26, 174, 9, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = COL.gold; ctx.stroke(); if (i < tb.skipsLeft) { ctx.fillStyle = COL.gold; ctx.fill(); } }
    if (!info.skips) text('0', sx0 + 44, 174, 22, COL.bipSoft, 'left', FT, 700);
  }
  if (s.isLesson && s.phase !== 'intro') text('Bài tập · không tốn lượt', W - 30, 174, 21, COL.gold, 'right', FT, 500);
  else money(W - 30, 174, run.money, 30);
  // dải bùa: nổ từ trái sang phải
  for (let j = 0; j < N.slots; j++) {
    const p = stripPos(j), c = run.charms[j];
    if (!c) { rr(p.x - 27, p.y - 27, 54, 54, 11); ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,201,74,0.28)'; ctx.stroke(); ctx.setLineDash([]); continue; }
    const pt = s.pop['c' + j], k = pt !== undefined && pt < 0.25 ? 1 + (0.25 - pt) * 1.6 : 1;
    drawCharm(c.id, p.x, p.y - (k - 1) * 20, 54 * k, { sel: s.tip && s.tip.j === j });
    if ((c.id === 'maidao' || c.id === 'quentay') && c.n > 0) text('+' + c.n, p.x + 25, p.y + 22, 17, COL.white, 'right', FT, 700, COL.ink);
    if (!frozen) buttons.push({ id: 'tip' + j, x: p.x - 31, y: p.y - 31, w: 62, h: 62, onTap: () => { s.tip = s.tip && s.tip.j === j ? null : { j, t: 0 }; } });
  }
  if (!run.charms.length && !s.isLesson) text('Chưa có bùa · mua ở chợ đêm', stripPos(N.slots - 1).x + 44, 226, 20, COL.dim, 'left', FT, 500);
  // thanh "chậm"
  if (s.phase === 'toss') { const f = s.focus / info.focus; rr(30, 264, W - 60, 9, 4.5); ctx.fillStyle = 'rgba(111,227,255,0.16)'; ctx.fill(); if (f > 0.01) { rr(30, 264, (W - 60) * f, 9, 4.5); ctx.fillStyle = COL.slow; ctx.fill(); } }
  if (!frozen) topButtons(true);
  if (s.tip && run.charms[s.tip.j]) { // chạm vào bùa: hiện lời ghi trên bùa
    const c = run.charms[s.tip.j], C = Core.CHARMS[c.id];
    rr(24, 290, W - 48, 96, 16); ctx.fillStyle = 'rgba(20,14,36,0.95)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COL.gold; ctx.stroke();
    text(C.name, 44, 316, 24, COL.gold, 'left'); wrap(C.text(N, c.n), 44, 350, W - 88, 20, COL.white);
  }

  // ----- Nút bỏ lượt -----
  if (s.phase === 'toss' && !s.isLesson && !s.picked.length && !frozen) {
    const can = tb.skipsLeft > 0;
    if (can) button('skip', 22, 1100, 148, 60, 'Bỏ lượt · ' + tb.skipsLeft, skipWave, { fill: 'rgba(43,33,69,0.92)', color: COL.gold, stroke: COL.gold, size: 22, font: FT });
    else { rr(22, 1100, 148, 60, 22); ctx.fillStyle = 'rgba(20,14,36,0.6)'; ctx.fill(); text('Hết lần bỏ', 96, 1131, 20, COL.dim, 'center', FT, 500); }
  }
  // ----- Khay tay bài: các lá vừa chém -----
  if (s.picked.length) {
    const g = trayGeom();
    const one = (spec, i, scored) => { const pt = s.pop['k' + i], k = pt !== undefined && pt < 0.22 ? 1 + (0.22 - pt) * 1.5 : 1; ctx.save(); ctx.translate(g.x0 + i * g.gap, g.y - (scored ? 16 : 0) - (k - 1) * 40); ctx.scale(k, k); drawCard(spec, g.mw, g.mh, { glow: scored, dim: s.phase !== 'toss' && !scored && !spec.bip }); ctx.restore(); };
    s.picked.forEach((c, i) => one(c.spec, i, c.scored));
    if (s.phase !== 'toss' && s.sleeveUsed) { one(s.sleeveUsed, -1, true); text('tay áo', g.x0 - g.gap, g.y + 66, 19, COL.gold, 'center', FT, 700, COL.ink); }
    if (s.live && s.phase === 'toss') fitText(s.live.voided ? 'Dính Bịp!' : s.live.zero ? s.live.name + ' · 0 điểm' : s.live.name + ' · ' + fmt(s.live.chips) + ' × ' + fmtM(s.live.mult) + ' = ' + fmt(s.live.total), W / 2, 1228, 29, 540, s.live.voided || s.live.zero ? COL.bipSoft : COL.gold, 'center', FT, 700, COL.ink);
  }
  // ----- Tay áo: lá cuối của nhát trước, tự ghép vào nhát sau -----
  if (!(tb.lessons > 0 && s.lesson < 2)) { // hai bài tập đầu chưa nhắc tới tay áo
    const sx = W - 62, sy = 1150, k = Math.min(1, s.sleeveT * 5), pop = 1 + Math.max(0, 0.3 - s.sleeveT) * 1.4, sewn = info.boss && info.boss.id === 'thomay';
    text('Tay áo', sx, sy - 76, 21, sewn ? COL.bipSoft : COL.gold, 'center', FT, 700, COL.ink);
    ctx.save(); ctx.translate(sx, sy); ctx.setLineDash([7, 7]); ctx.lineWidth = 3; ctx.strokeStyle = sewn ? COL.bip : 'rgba(255,201,74,0.7)'; rr(-36, -50, 72, 100, 9); ctx.stroke(); ctx.setLineDash([]);
    if (run.sleeve) { ctx.scale(pop, pop); ctx.globalAlpha = k * (sewn ? 0.45 : 1); ctx.rotate(-0.08); drawCard(run.sleeve, 64, 90, { glow: s.sleeveT < 0.8, dim: sewn }); }
    ctx.restore(); text(sewn ? 'đang bị khâu' : run.sleeve ? 'ghép vào nhát sau' : 'lá cuối mỗi nhát', W - 14, sy + 70, 17, sewn ? COL.bipSoft : COL.dim, 'right', FT, 500);
  }
  // ----- Bảng tên tay bài và hai ô Điểm × Nhân -----
  const b = s.banner;
  if (b) {
    const pop = Math.min(1, b.t * 7), sc = 0.6 + 0.4 * pop + Math.max(0, 0.18 - b.t) * 1.2, col = b.voided || b.zero ? COL.bipSoft : b.bad ? COL.white : COL.gold;
    const scoring = b.counting || b.total !== undefined, lab = b.label.toUpperCase() + (b.lv ? ' · CẤP ' + (b.lv + 1) : '');
    ctx.save(); ctx.translate(W / 2, scoring ? 772 : 905); ctx.scale(sc, sc); ctx.globalAlpha = pop;
    fitText(lab, 0, 0, lab.length > 12 ? 54 : 70, 620, col, 'center', FD, 400, COL.ink);
    if (!scoring && b.sub) text(b.sub, 0, 64, 32, COL.white, 'center', FT, 700, COL.ink);
    ctx.restore();
    if (scoring) {
      const bp = s.boxPop !== undefined && s.boxPop < 0.2 ? 1 + (0.2 - s.boxPop) * 1.2 : 1;
      const box = (cx, label, val, fill, k) => { ctx.save(); ctx.translate(cx, 850); ctx.scale(k, k); rr(-78, -34, 156, 68, 14); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = COL.ink; ctx.stroke(); fitText(val, 0, 2, 40, 140, COL.white, 'center', FD, 400, COL.ink); ctx.restore(); text(label, cx, 900, 18, COL.dim, 'center', FT, 700, COL.ink); };
      box(W / 2 - 104, 'Điểm', fmt(s.chipsShown), COL.diem, 1); text('×', W / 2, 850, 40, COL.white, 'center', FD, 400, COL.ink); box(W / 2 + 104, 'Nhân', fmtM(s.multShown), COL.nhan, bp);
      if (!b.counting) {
        const k2 = 1 + Math.max(0, 0.16 - b.t2) * 2;
        ctx.save(); ctx.translate(W / 2, 956); ctx.scale(k2, k2);
        if (b.zero) { text('0 điểm', 0, 0, 44, COL.bipSoft, 'center', FD, 400, COL.ink); ctx.restore(); fitText(b.zero, W / 2, 1002, 23, 640, COL.bipSoft, 'center', FT, 700, COL.ink); }
        else { text('= ' + fmt(b.total), 0, 0, 52, COL.gold, 'center', FD, 400, COL.ink); ctx.restore(); if (b.lesson) text('Bài tập: chưa tính điểm', W / 2, 1002, 22, COL.dim, 'center', FT, 700, COL.ink); }
      }
    }
  }
  s.floats.forEach(f => {
    if (f.small) { const a = 1 - f.t / 0.6; ctx.globalAlpha = Math.min(1, a * 2); text(f.txt, f.x, f.y - f.t * (f.y > 900 ? 34 : 60), f.big ? 40 : 28, f.col, 'center', FD, 400, COL.ink); ctx.globalAlpha = 1; }
    else { ctx.globalAlpha = 1 - f.t / 1.1; text(f.txt, f.x, f.y - f.t * f.t * 660, 56, f.col, 'center', FD, 400, COL.ink); ctx.globalAlpha = 1; }
  });

  // ----- Bảng giới thiệu bàn -----
  if (s.phase === 'intro') {
    ctx.fillStyle = 'rgba(8,6,20,0.8)'; ctx.fillRect(0, 392, W, 560);
    let y = 462;
    if (info.boss) {
      text('CHỦ SÒNG', W / 2, y, 64, COL.bipSoft, 'center', FD, 400, COL.ink);
      drawBoss(info.boss, 126, 592, 62); text(Core.BOSSES[info.boss.id].name, 216, 560, 42, COL.white, 'left');
      wrap(bossRule(info.boss), 216, 606, 470, 25, COL.bipSoft); y = 706;
    } else { text('SÒNG ' + (run.ante + 1) + ' · ' + info.kind.toUpperCase(), W / 2, y, 60, COL.gold, 'center', FD, 400, COL.ink); text(placeOf(run.ante).name, W / 2, 536, 30, COL.white, 'center', FT, 700); y = 600; }
    text('Mốc ' + fmt(info.target) + ' điểm · ' + info.waves + ' lượt tung' + (info.skips ? ' · bỏ được ' + info.skips + ' lần' : ''), W / 2, y, 27, COL.white, 'center', FT, 700);
    text('Thưởng ' + info.reward + ' xu · mỗi lượt dư thêm ' + N.reward_wave + ' xu', W / 2, y + 42, 24, COL.dim, 'center', FT, 500);
    y += 108;
    if (tb.lessons) text('Ba bài tập đầu không tốn lượt', W / 2, y, 27, COL.gold, 'center', FT, 500);
    else if (run.ante === 0 && run.blind === 0) { text('Không ưng bài thì cứ để rơi', W / 2, y, 26, COL.gold, 'center', FT, 500); text('Mỗi bàn được bỏ ' + info.skips + ' lần mà không mất lượt', W / 2, y + 36, 24, COL.dim, 'center', FT, 500); }
    else if (run.ante === 0 && run.blind === 1) { ctx.save(); ctx.translate(150, y + 30); ctx.rotate(-0.1); drawCard({ bip: true }, 84, 117); ctx.restore(); text('Lá mới: LÁ BỊP', 226, y, 32, COL.bipSoft, 'left', FD); text('Chém trúng là hỏng cả tay', 226, y + 42, 24, COL.white, 'left', FT, 500); text('Lách đường vuốt qua nó', 226, y + 76, 24, COL.dim, 'left', FT, 500); }
    else if (!info.boss && run.bosses[run.ante]) { const bs = run.bosses[run.ante]; drawBoss(bs, 90, y + 18, 34); text('Chủ sòng đang chờ: ' + Core.BOSSES[bs.id].name, 140, y, 24, COL.bipSoft, 'left', FT, 700); fitText(bossRule(bs), 140, y + 34, 21, 550, COL.dim, 'left', FT, 500); }
    text('Chạm để bắt đầu', W / 2, 918, 23, COL.dim, 'center', FT, 500);
  }
  if (s.phase === 'clear') {
    const p = s.payout; ctx.fillStyle = 'rgba(8,6,20,0.66)'; ctx.fillRect(0, 440, W, 500);
    text('QUA BÀN!', W / 2, 520, 92, COL.gold, 'center', FD, 400, COL.ink);
    const rows = [['Thắng ' + info.kind.toLowerCase(), p.base]]; if (p.waves) rows.push(['Dư ' + tb.wavesLeft + ' lượt', p.waves]); if (p.interest) rows.push(['Lãi xu để dành', p.interest]); if (p.locla) rows.push(['Bùa Lộc Lá', p.locla]);
    rows.forEach((r, i) => { const a = Math.min(1, Math.max(0, (2.0 - s.timer - 0.25 - i * 0.2) * 6)); ctx.globalAlpha = a; text(r[0], W / 2 - 150, 616 + i * 44, 27, COL.white, 'left', FT, 500); text('+' + r[1] + ' xu', W / 2 + 150, 616 + i * 44, 27, COL.gold, 'right', FT, 700); ctx.globalAlpha = 1; });
    money(W / 2 + 60, 850, run.money, 54);
  }
}

// ----- Chợ đêm: mua bùa, sách luyện, phép lá -----
function nextInfo(run) { const c = { ante: run.blind === 2 ? run.ante + 1 : run.ante, blind: (run.blind + 1) % 3, bosses: run.bosses, charms: run.charms, endless: run.endless }; return { c, info: Core.blindInfo(c, N) }; }
function drawWare(it, i, x, y, w, h) {
  const run = state.run, why = Core.canBuy(run, it, N);
  rr(x, y, w, h, 18); ctx.fillStyle = COL.panel; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = it.sold ? 'rgba(255,201,74,0.25)' : COL.gold; ctx.stroke();
  if (it.sold) { ctx.globalAlpha = 0.3; drawItemIcon(it, x + w / 2, y + 96, 84); ctx.globalAlpha = 1; text('Đã mua', x + w / 2, y + 190, 28, COL.dim, 'center', FT, 700); return; }
  drawItemIcon(it, x + 58, y + 60, 84);
  fitText(Core.itemName(it), x + 112, y + 44, 27, w - 124, COL.gold, 'left');
  const C = it.kind === 'charm' ? Core.CHARMS[it.id] : null;
  fitText(C ? 'bùa ' + Core.RAR_NAME[C.rar] + ' · ' + KIND_NAME[C.kind] : it.kind === 'book' ? 'sách luyện' : 'phép lá · đổi bộ bài', x + 112, y + 80, 19, w - 124, C && C.kind === 'xnhan' ? '#ff9a8f' : COL.dim, 'left', FT, 500);
  wrap(Core.itemText(it, N, run), x + 18, y + 128, w - 36, 20, COL.white);
  const can = !why;
  button('buy' + i, x + 18, y + h - 66, w - 36, 52, (why && why !== 'Thiếu xu' ? why : 'Mua · ' + it.price + ' xu'), () => buyItem(i), can ? { size: 25, font: FT } : { size: why === 'Thiếu xu' ? 25 : 20, font: FT, fill: '#3a3350', color: COL.dim, stroke: 'rgba(255,250,240,0.25)' });
}
function drawShop() {
  const s = state, run = s.run;
  background(run.ante, false); ctx.fillStyle = 'rgba(8,6,20,0.6)'; ctx.fillRect(0, 0, W, H);
  text('CHỢ ĐÊM', 34, 54, 52, COL.gold, 'left', FD, 400, COL.ink);
  money(W - 170, 54, run.money, 40);
  topButtons(false);
  const p = s.payout;
  if (p) fitText('Vừa nhận: thắng bàn +' + p.base + (p.waves ? ' · lượt dư +' + p.waves : '') + (p.interest ? ' · lãi +' + p.interest : '') + (p.locla ? ' · Lộc Lá +' + p.locla : ''), 34, 110, 21, 650, COL.dim, 'left', FT, 500);
  // bùa đang giữ
  text('Bùa của bạn ' + run.charms.length + '/' + N.slots + ' · nổ từ trái sang phải', 34, 156, 21, COL.white, 'left', FT, 700);
  for (let j = 0; j < N.slots; j++) {
    const x = 80 + j * 104, y = 232, c = run.charms[j];
    if (!c) { rr(x - 46, y - 46, 92, 92, 18); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,201,74,0.3)'; ctx.stroke(); ctx.setLineDash([]); continue; }
    drawCharm(c.id, x, y, 92, { sel: s.sel === j });
    if ((c.id === 'maidao' || c.id === 'quentay') && c.n > 0) text('+' + c.n, x + 42, y + 36, 21, COL.white, 'right', FT, 700, COL.ink);
    buttons.push({ id: 'own' + j, x: x - 50, y: y - 50, w: 100, h: 100, onTap: () => { s.sel = s.sel === j ? -1 : j; } });
  }
  button('deck', 566, 186, 124, 92, '', () => { s.deckOpen = true; }, { fill: COL.panel2, stroke: COL.gold });
  miniCard(606, 222, 26, 36, COL.cream, -0.2); miniCard(628, 220, 26, 36, COL.cream, 0); miniCard(650, 222, 26, 36, COL.cream, 0.2);
  text('Bộ bài ' + run.deck.length, 628, 260, 19, COL.gold, 'center', FT, 700);
  // bùa đang chọn: xem lời, đổi chỗ, bán
  rr(24, 292, W - 48, 128, 16); ctx.fillStyle = 'rgba(20,14,36,0.8)'; ctx.fill();
  if (s.sel >= 0 && run.charms[s.sel]) {
    const c = run.charms[s.sel], C = Core.CHARMS[c.id];
    text(C.name, 42, 318, 26, COL.gold, 'left'); wrap(C.text(N, c.n), 42, 352, 400, 20, COL.white);
    button('left', 464, 302, 70, 50, '◀', () => moveSel(-1), { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 24, font: FT });
    button('right', 544, 302, 70, 50, '▶', () => moveSel(1), { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 24, font: FT });
    button('sell', 464, 360, 212, 50, 'Bán · +' + Core.sellPrice(c) + ' xu', sellSel, { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 22, font: FT });
  } else {
    text(run.charms.length ? 'Chạm vào một lá bùa để xem, đổi chỗ hoặc bán.' : 'Bùa làm điểm nhảy vọt. Mua lá đầu tiên ở dưới.', 42, 330, 22, COL.white, 'left', FT, 500);
    fitText('Xếp bùa cộng Nhân đứng trước, bùa nhân Nhân (×) đứng sau thì lợi nhất.', 42, 366, 19, 636, COL.dim, 'left', FT, 500);
    text('Để dành: cứ ' + N.interest_per + ' xu đang có thì mỗi bàn lãi 1 xu (tối đa ' + N.interest_cap * (hasCharm('laikep') ? 2 : 1) + ').', 42, 396, 19, COL.dim, 'left', FT, 500);
  }
  // hàng bán
  const shop = run.shop || [];
  shop.forEach((it, i) => drawWare(it, i, 24 + (i % 2) * 344, 436 + Math.floor(i / 2) * 292, 328, 280));
  const rc = Core.rerollCost(run, N);
  const nx = nextInfo(run), bs = run.bosses[nx.c.ante];
  fitText('Tiếp: ' + blindTitle(nx.c, nx.info) + ' · mốc ' + fmt(nx.info.target) + ' điểm', 34, 1036, 22, 650, COL.white, 'left', FT, 700);
  if (bs) wrap((nx.info.boss ? 'Luật của chủ sòng: ' : 'Chủ sòng đang chờ: ' + Core.BOSSES[bs.id].name + ' · ') + bossRule(bs), 34, 1068, 652, 20, COL.bipSoft);
  button('reroll', 24, 1130, 252, 96, 'Đổi hàng · ' + rc + ' xu', rerollShop, run.money >= rc ? { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 24, font: FT } : { fill: '#3a3350', color: COL.dim, stroke: 'rgba(255,250,240,0.25)', size: 24, font: FT });
  button('go', 292, 1130, 404, 96, 'VÀO BÀN', leaveShop, { size: 42 });
  if (s.toast) { const a = Math.min(1, (1.8 - s.toast.t) * 3); ctx.globalAlpha = a; rr(W / 2 - 220, 600, 440, 70, 20); ctx.fillStyle = 'rgba(8,6,20,0.94)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COL.gold; ctx.stroke(); fitText(s.toast.msg, W / 2, 636, 26, 410, COL.white, 'center', FT, 700); ctx.globalAlpha = 1; }
}
// Bảng bộ bài: 4 chất × 13 số, thấy ngay lá nào đã lọc, đã nhuộm, đã khảm
function drawDeck() {
  const run = state.run; ctx.fillStyle = 'rgba(8,6,20,0.985)'; ctx.fillRect(0, 0, W, H);
  text('BỘ BÀI · ' + run.deck.length + ' LÁ', W / 2, 96, 50, COL.gold, 'center', FD, 400, COL.ink);
  text('Mỗi lượt tung rút ' + N.wave_size + ' lá từ đây', W / 2, 150, 23, COL.dim, 'center', FT, 500);
  const ranks = [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2], cw = 48, ch = 66, gx = 52, x0 = 22 + cw / 2 + 12;
  Core.SUITS.forEach((su, r) => {
    const y = 250 + r * 96, n = run.deck.filter(c => c.suit === su).length;
    ranks.forEach((rk, k) => {
      const cs = run.deck.filter(c => c.suit === su && c.rank === rk), x = x0 + k * gx;
      if (!cs.length) { rr(x - cw / 2, y - ch / 2, cw, ch, 6); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,250,240,0.16)'; ctx.stroke(); ctx.setLineDash([]); return; }
      ctx.save(); ctx.translate(x, y); drawCard(cs[0], cw, ch); ctx.restore();
      if (cs.length > 1) { ctx.beginPath(); ctx.arc(x + cw / 2 - 4, y - ch / 2 + 4, 12, 0, 7); ctx.fillStyle = COL.gold; ctx.fill(); text('' + cs.length, x + cw / 2 - 4, y - ch / 2 + 5, 16, COL.ink, 'center', FT, 700); }
    });
    text(Core.SUIT_NAME[su] + ': ' + n + ' lá', 34, y + 46, 18, COL.dim, 'left', FT, 500);
  });
  let y = 660; text('Lá đặc biệt', 34, y, 24, COL.gold, 'left');
  Core.ENH_IDS.forEach((e, i) => { const n = run.deck.filter(c => c.enh === e).length, yy = y + 52 + i * 62; ctx.save(); ctx.translate(60, yy); drawCard({ rank: 8, suit: 'bich', enh: e }, 36, 50); ctx.restore(); text(Core.ENH[e].name + ' · ' + n + ' lá', 96, yy - 12, 22, n ? COL.white : COL.dim, 'left', FT, 700); text(Core.ENH[e].text(N), 96, yy + 14, 19, COL.dim, 'left', FT, 500); });
  y = 960; text('Tay bài đã luyện', 34, y, 24, COL.gold, 'left');
  const lv = Core.HAND_ORDER.filter(id => state.run.levels[id]);
  if (!lv.length) text('Chưa luyện tay bài nào', 34, y + 40, 21, COL.dim, 'left', FT, 500);
  lv.slice(0, 6).forEach((id, i) => { const h = Core.handNow(id, run.levels); text(Core.HANDS[id].name + ' cấp ' + (h.lv + 1) + ': ' + h.chips + ' × ' + h.mult, 34 + (i % 2) * 340, y + 40 + Math.floor(i / 2) * 32, 21, COL.white, 'left', FT, 500); });
  button('closedeck', 210, 1150, 300, 84, 'Đóng', () => { state.deckOpen = false; }, { size: 34 });
}
function drawPause() {
  ctx.fillStyle = 'rgba(8,6,20,0.92)'; ctx.fillRect(0, 0, W, H);
  text('TẠM DỪNG', W / 2, 420, 72, COL.gold, 'center', FD, 400, COL.ink);
  button('resume', 160, 540, 400, 92, 'Chơi tiếp', () => { scene = 'play'; }, { size: 36 });
  button('hands', 160, 660, 400, 80, 'Bảng tay bài', () => { helpOpen = true; helpPage = 0; }, SOFT);
  button('home', 160, 764, 400, 80, 'Về màn đầu', () => { scene = 'title'; }, SOFT);
  text('Ván được lưu ở đầu mỗi bàn và ở chợ đêm', W / 2, 890, 22, COL.dim, 'center', FT, 500);
}
function drawEnd(win) {
  const s = state, run = s.run; ctx.fillStyle = 'rgba(8,6,20,0.93)'; ctx.fillRect(0, 0, W, H);
  text(win ? 'PHÁ SÒNG!' : 'HẾT LƯỢT', W / 2, 250, 86, win ? COL.gold : COL.white, 'center', FD, 400, COL.ink);
  if (win) text('Bạn đã thắng cả ' + N.antes + ' sòng', W / 2, 330, 30, COL.white, 'center', FT, 700);
  else fitText(blindTitle(run, s.info) + ' · ' + s.gained, W / 2, 330, 28, 660, COL.dim, 'center', FT, 500);
  text('' + run.cleared, W / 2, 450, 120, COL.gold, 'center', FD, 400, COL.ink);
  text('bàn đã qua', W / 2, 532, 26, COL.dim, 'center', FT, 500);
  if (run.stats.best) fitText('Tay bài đẹp nhất: ' + run.stats.best.name + ' · ' + fmt(run.stats.best.total) + ' điểm', W / 2, 604, 27, 660, COL.white, 'center', FT, 700);
  text(s.newBest ? 'Kỷ lục mới!' : 'Kỷ lục' + (s.mode === 'daily' ? ' hôm nay' : '') + ': qua ' + s.oldBest + ' bàn', W / 2, 650, 26, s.newBest ? COL.gold : COL.dim, 'center', FT, 700);
  run.charms.forEach((c, i) => drawCharm(c.id, W / 2 - (run.charms.length - 1) * 42 + i * 84, 748, 70));
  let y = 850;
  if (win) { button('endless', 110, y, 500, 96, 'Chơi tiếp vô tận', goEndless, { size: 36 }); y += 116; button('again', 160, y, 400, 78, 'Ván mới', () => newRun(s.mode), SOFT); y += 96; }
  else { button('again', 160, y, 400, 96, 'Chơi lại', () => newRun(s.mode), { size: 40 }); y += 116; }
  button('home', 160, y, 400, 78, 'Về màn đầu', () => { scene = 'title'; }, SOFT);
}
function drawHelp() {
  ctx.fillStyle = 'rgba(8,6,20,0.985)'; ctx.fillRect(0, 0, W, H);
  const levels = state && state.run ? state.run.levels : {};
  if (helpPage === 0) {
    text('BẢNG TAY BÀI', W / 2, 96, 54, COL.gold, 'center', FD, 400, COL.ink);
    text('Tổng = Điểm × Nhân', W / 2, 150, 25, COL.white, 'center', FT, 700);
    Core.HAND_ORDER.slice().reverse().forEach((id, i) => {
      const h = Core.HANDS[id], now = Core.handNow(id, levels), y = 226 + i * 88;
      rr(40, y - 38, W - 80, 76, 16); ctx.fillStyle = 'rgba(43,33,69,0.85)'; ctx.fill();
      text(h.name + (now.lv ? ' · cấp ' + (now.lv + 1) : ''), 64, y - 12, 28, COL.gold, 'left'); text(h.how, 64, y + 20, 22, COL.dim, 'left', FT, 500);
      text(now.chips + ' × ' + now.mult, W - 64, y, 32, COL.white, 'right');
    });
    text('Lá 2-10: điểm bằng số · J Q K: 10 · A: 11', W / 2, 1030, 22, COL.dim, 'center', FT, 500);
    text('Tính từng lá theo thứ tự chém, rồi tới bùa từ trái sang phải', W / 2, 1064, 22, COL.dim, 'center', FT, 500);
  } else {
    text('LÁ ĐẶC BIỆT', W / 2, 96, 50, COL.gold, 'center', FD, 400, COL.ink);
    Core.ENH_IDS.forEach((e, i) => { const y = 190 + i * 84; ctx.save(); ctx.translate(84, y); drawCard({ rank: 8, suit: 'bich', enh: e }, 50, 70); ctx.restore(); text(Core.ENH[e].name, 134, y - 14, 26, COL.white, 'left', FT, 700); text(Core.ENH[e].text(N), 134, y + 18, 21, COL.dim, 'left', FT, 500); });
    text('CHỦ SÒNG', W / 2, 540, 50, COL.bipSoft, 'center', FD, 400, COL.ink);
    Core.BOSS_IDS.forEach((id, i) => { const y = 612 + i * 62, b = { id, suit: 'co' }; drawBoss(b, 66, y, 25); text(Core.BOSSES[id].name, 106, y - 12, 22, COL.white, 'left', FT, 700); fitText(id === 'thayky' ? 'Một chất bài không ghi điểm' : bossRule(b), 106, y + 14, 19, 580, COL.dim, 'left', FT, 500); });
  }
  button('helppage', 60, 1140, 290, 84, helpPage ? 'Tay bài' : 'Lá đặc biệt, chủ sòng', () => { helpPage = 1 - helpPage; }, { fill: COL.panel2, color: COL.gold, stroke: COL.gold, size: 24, font: FT });
  button('closehelp', 370, 1140, 290, 84, 'Đóng', () => { helpOpen = false; }, { size: 34 });
}
function drawFigures() {
  state = state || { t: 0 }; state.t = tAnim; background(1); ctx.fillStyle = 'rgba(8,6,20,0.45)'; ctx.fillRect(0, 0, W, H);
  text('Mọi hình trong game', W / 2, 44, 30, COL.gold);
  const cards = [[{ rank: 14, suit: 'bich' }, 'Bích'], [{ rank: 13, suit: 'co' }, 'Cơ'], [{ rank: 7, suit: 'ro' }, 'Rô'], [{ rank: 10, suit: 'chuon' }, 'Chuồn'], [{ bip: true }, 'Lá Bịp'], [null, 'Lá úp']];
  cards.forEach((c, i) => { ctx.save(); ctx.translate(70 + i * 116, 150); c[0] ? drawCard(c[0], 92, 128) : drawCardBack(92, 128); ctx.restore(); text(c[1], 70 + i * 116, 232, 20, COL.white, 'center', FT, 700); });
  Core.ENH_IDS.forEach((e, i) => { ctx.save(); ctx.translate(70 + i * 116, 330); drawCard({ rank: [9, 12, 5, 14][i], suit: Core.SUITS[i], enh: e }, 92, 128); ctx.restore(); text(Core.ENH[e].name, 70 + i * 116, 412, 20, COL.white, 'center', FT, 700); });
  drawCoin(534, 330, 30); text('Xu', 534, 412, 20, COL.white, 'center', FT, 700);
  drawItemIcon({ kind: 'book', hand: 'doi' }, 650, 330, 70); text('Sách luyện', 650, 412, 20, COL.white, 'center', FT, 700);
  Core.CHARM_IDS.forEach((id, i) => { const x = 66 + (i % 6) * 118, y = 500 + Math.floor(i / 6) * 124; drawCharm(id, x, y, 78); fitText(Core.CHARMS[id].name, x, y + 56, 17, 114, COL.white, 'center', FT, 700); });
  Core.BOSS_IDS.forEach((id, i) => { const x = 66 + (i % 8) * 84, y = 1030; drawBoss({ id, suit: 'ro' }, x, y, 34); fitText(Core.BOSSES[id].name, x, y + 52, 16, 82, COL.bipSoft, 'center', FT, 700); });
  [{ kind: 'kham', enh: 'son', rank: 8 }, { kind: 'loc', rank: 3 }, { kind: 'nhuom', from: 'chuon', to: 'co' }].forEach((it, i) => { drawItemIcon(it, 90 + i * 130, 1170, 70); text(Core.itemName(it), 90 + i * 130, 1222, 18, COL.white, 'center', FT, 700); });
  [['diem', 'Điểm'], ['nhan', 'Nhân']].forEach((b, i) => { rr(470 + i * 120, 1140, 104, 56, 12); ctx.fillStyle = COL[b[0]]; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = COL.ink; ctx.stroke(); text(b[1], 522 + i * 120, 1170, 24, COL.white, 'center', FD, 400, COL.ink); });
}

// ============================== Nhập liệu ==============================
const down = new Set(), hit = new Set();
const pressed = code => hit.has(code);
addEventListener('keydown', e => { startAudio(); if (!e.repeat) { down.add(e.code); hit.add(e.code); } if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); });
addEventListener('keyup', e => down.delete(e.code));
addEventListener('blur', () => { down.clear(); if (scene === 'play' && !params.get('manual')) scene = 'pause'; });
function toLogical(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
function tap(x, y) { // chạm vào nút; trả về true nếu trúng
  for (let i = buttons.length - 1; i >= 0; i--) { const b = buttons[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { sfx.tap(); b.onTap(); return true; } }
  return false;
}
let activePtr = null;
canvas.addEventListener('pointerdown', e => {
  e.preventDefault(); startAudio(); const p = toLogical(e);
  if (helpOpen) { tap(p.x, p.y); return; }
  if (tap(p.x, p.y)) return;
  if (scene === 'play') { // chạm để đi nhanh qua các đoạn chờ
    const s = state;
    if (s.tip) s.tip = null;
    if (s.phase === 'intro') { s.timer = 0; return; }
    if (s.phase === 'count') { s.count.stepT = 0.03; s.count.t = Math.min(s.count.t, 0.03); return; }
    if (s.phase === 'resolve') { s.timer = Math.min(s.timer, 0.12); return; }
    if (s.phase === 'clear') { if (s.timer < 1.2) s.timer = 0; return; }
  }
  if (activePtr === null) { activePtr = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} ptrDown(p.x, p.y); }
});
canvas.addEventListener('pointermove', e => { if (e.pointerId !== activePtr) return; e.preventDefault(); const p = toLogical(e); ptrMove(p.x, p.y); });
function endPtr(e) { if (e.pointerId !== activePtr) return; activePtr = null; ptrUp(); }
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('contextmenu', e => e.preventDefault());

// ============================== Vòng lặp: bước cố định ==============================
function step() {
  if (pressed('KeyM')) setMuted(!muted);
  if (helpOpen) { if (pressed('Escape') || pressed('Enter')) helpOpen = false; }
  else scenes[scene].update(STEP);
  hit.clear();
}
let last, acc = 0;
function tick() {
  const now = clock.now(); acc += Math.min(now - last, 0.25); last = now;
  while (acc >= STEP) { step(); acc -= STEP; }
  drawFrame();
}
function drawFrame() { buttons = []; scenes[scene].draw(); if (helpOpen) { buttons = []; drawHelp(); } }
function frame() { tick(); requestAnimationFrame(frame); }
function timer() { if (document.visibilityState === 'visible' && clock.now() - last > 0.1) tick(); }

window.game = {
  get scene() { return scene; }, get state() { return state; }, get events() { return events; }, get buttons() { return buttons; }, get N() { return N; },
  press(code) { hit.add(code); }, hold(code, on) { on ? down.add(code) : down.delete(code); },
  step(n = 1, draw = true) { for (let i = 0; i < n; i++) step(); if (draw) drawFrame(); },
  ptrDown, ptrMove, ptrUp, tap, newRun, skipWave, buyItem, leaveShop, loadSave, setScene(s) { scene = s; }, setHelp(on, page) { helpOpen = !!on; helpPage = page || 0; },
};

scene = params.get('scene') || 'title';
if (scene !== 'title' && scene !== 'figures') scene = 'title';
last = clock.now();
if (params.get('manual') === '1') drawFrame();
else { requestAnimationFrame(frame); setInterval(timer, 50); }
