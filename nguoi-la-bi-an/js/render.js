'use strict';
// ===== VẼ CẢNH PIXEL 320×180, góc 3/4 top-down =====
const W = 320, H = 180;
let ctx = null;

const shadeCache = {};
function shade(hex, f) {
  const key = hex + f; if (shadeCache[key]) return shadeCache[key];
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return (shadeCache[key] = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''));
}
function R(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
function disc(cx, cy, r, c) { ctx.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); ctx.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); } }
function glow(x, y, r, rgb, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
const lerp = (a, b, p) => a + (b - a) * Math.max(0, Math.min(1, p));
const ease = p => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
const seg = (t, t0, t1) => (t - t0) / (t1 - t0);
function rng(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

// ---------- NHÂN VẬT ----------
function person(x, y, o) {
  x = Math.round(x); y = Math.round(y);
  const by = o.bow ? 1 : 0, skin = o.skin, hair = o.hair, body = o.body;
  R(x - 1, y + 22, 12, 1, 'rgba(0,0,0,.28)'); R(x + 1, y + 23, 8, 1, 'rgba(0,0,0,.16)');
  const legTop = o.female ? y + 18 : y + 16, legH = y + 22 - legTop;
  const lf = o.walk === 1 ? 1 : 0, rf = o.walk === -1 ? 1 : 0;
  R(x + 2, legTop, 2, legH - lf, o.leg); R(x + 6, legTop, 2, legH - rf, o.leg);
  R(x + 2, y + 21 - lf, 2, 1, '#151312'); R(x + 6, y + 21 - rf, 2, 1, '#151312');
  if (o.female) {
    R(x + 1, y + 8, 8, 5, body); R(x, y + 13, 10, 6, body);
    R(x + 1, y + 8, 1, 5, shade(body, 0.14)); R(x, y + 13, 1, 6, shade(body, 0.1));
    R(x + 8, y + 8, 1, 5, shade(body, -0.2)); R(x + 9, y + 13, 1, 6, shade(body, -0.2)); R(x, y + 18, 10, 1, shade(body, -0.3));
    R(x - 1, y + 9, 1, 5, shade(body, -0.1)); R(x + 10, y + 9, 1, 5, shade(body, -0.1));
    R(x - 1, y + 14, 1, 1, skin); R(x + 10, y + 14, 1, 1, skin);
  } else {
    R(x + 1, y + 8, 8, 8, body);
    R(x + 1, y + 8, 1, 8, shade(body, 0.14)); R(x + 8, y + 8, 1, 8, shade(body, -0.2)); R(x + 1, y + 15, 8, 1, shade(body, -0.3));
    R(x, y + 9, 1, 6, shade(body, -0.1)); R(x + 9, y + 9, 1, 6, shade(body, -0.1));
    R(x, y + 15, 1, 1, skin); R(x + 9, y + 15, 1, 1, skin);
    if (o.shirt && !o.back) { R(x + 4, y + 8, 2, 2, o.shirt); if (o.tie) R(x + 4, y + 9, 2, 2, o.tie); }
  }
  const hy = y + by;
  if (o.back) {
    R(x + 2, hy + 1, 6, 7, skin);
    R(x + 1, hy, 8, 7, hair); R(x + 2, hy, 3, 1, shade(hair, 0.25));
    if (o.style === 'long') { R(x + 1, hy + 7, 8, 4, hair); }
    if (o.style === 'bun') R(x + 3, hy - 2, 4, 2, hair);
    if (o.band) { R(x + 1, hy + 1, 8, 1, '#ece8de'); R(x + 4, hy + 2, 1, 2, '#d8d3c8'); }
    return;
  }
  R(x + 2, hy + 1, 6, 7, skin); R(x + 7, hy + 1, 1, 7, shade(skin, -0.14)); R(x + 3, hy + 7, 4, 1, shade(skin, -0.08));
  if (o.style === 'bald') { R(x + 1, hy + 2, 1, 3, hair); R(x + 8, hy + 2, 1, 3, hair); R(x + 3, hy + 1, 3, 1, shade(skin, 0.15)); }
  else {
    R(x + 1, hy, 8, 2, hair); R(x + 1, hy + 2, 1, 3, hair); R(x + 8, hy + 2, 1, 2, hair);
    R(x + 2, hy, 3, 1, shade(hair, 0.28));
    if (o.style === 'long') { R(x + 1, hy + 2, 1, 9, hair); R(x + 8, hy + 2, 1, 9, hair); }
    if (o.style === 'bun') R(x + 3, hy - 2, 4, 2, hair);
  }
  if (o.band) R(x + 1, hy + 1, 8, 1, '#ece8de');
  if (o.glasses) { R(x + 2, hy + 4, 6, 1, '#050505'); R(x + 3, hy + 4, 1, 1, '#4a4a4a'); }
  else if (o.bow) R(x + 3, hy + 4, 4, 1, shade(skin, -0.28));
  else { const e = Math.max(-1, Math.min(1, o.look || 0)); R(x + 3 + e, hy + 4, 1, 1, '#2a2420'); R(x + 6 + e, hy + 4, 1, 1, '#2a2420'); }
}

function umbrella(x, y) {
  const cx = x + 5, top = y - 10;
  [[6, 0], [12, 1], [16, 2], [18, 3], [20, 4]].forEach(([w, r]) => R(cx - w / 2, top + r, w, 1, '#121214'));
  R(cx - 10, top + 5, 20, 1, '#08080a');
  for (let i = 0; i < 5; i++) R(cx - 9 + i * 4, top + 6, 2, 1, '#08080a');
  R(cx - 4, top + 1, 4, 1, '#34343a'); R(cx - 7, top + 2, 3, 1, '#2a2a30'); R(cx, top - 1, 1, 1, '#2a2a30');
  R(cx + 6, top + 6, 1, 11, '#5e5e62'); R(cx + 5, top + 17, 1, 1, '#5e5e62');
}

function limo(x, y, lit) {
  x = Math.round(x); y = Math.round(y);
  R(x - 2, y + 25, 100, 3, 'rgba(0,0,0,.35)');
  R(x + 10, y + 2, 72, 8, '#1b1b1e'); R(x + 12, y + 2, 66, 1, '#2c2c31');
  R(x, y + 9, 96, 13, '#0f0f11'); R(x, y + 10, 96, 1, '#2a2a2f'); R(x, y + 17, 96, 1, '#6a6e72');
  R(x + 14, y + 5, 62, 5, '#2f3a40'); for (let i = 0; i < 4; i++) R(x + 30 + i * 12, y + 5, 2, 5, '#141416');
  R(x + 18, y + 5, 2, 1, '#6d7d86'); R(x + 46, y + 5, 3, 1, '#6d7d86'); R(x + 60, y + 6, 2, 1, '#55646c');
  R(x + 82, y + 7, 14, 3, '#151517'); R(x, y + 7, 10, 3, '#151517');
  R(x + 93, y + 12, 3, 3, lit ? '#fff4cc' : '#cfc7aa'); R(x, y + 12, 2, 3, '#8a1020');
  [14, 70].forEach(wx => { R(x + wx, y + 19, 12, 7, '#060606'); R(x + wx + 4, y + 21, 4, 3, '#5a5a5e'); });
}

// ---------- NỀN TỪNG ĐỊA ĐIỂM (vẽ một lần) ----------
const bgCache = {};
function ground(r, base, dots) { R(0, 0, W, H, base); for (let i = 0; i < 1400; i++) R(Math.floor(r() * W), Math.floor(r() * H), 1, 1, dots[Math.floor(r() * dots.length)]); }
function smallTomb(x, y, roof) {
  R(x - 1, y + 14, 18, 2, 'rgba(0,0,0,.25)');
  R(x, y + 4, 16, 10, '#8d8a80'); R(x, y + 4, 16, 1, '#a4a197'); R(x + 15, y + 4, 1, 10, '#76736a');
  R(x + 5, y + 6, 6, 5, '#77746b');
  if (roof) { R(x - 2, y + 1, 20, 3, '#5b524a'); R(x - 3, y + 3, 22, 1, '#4a423b'); R(x + 2, y, 12, 1, '#6a6058'); R(x + 1, y + 1, 3, 1, '#5e7040'); }
  else { R(x + 1, y + 2, 14, 2, '#a4a197'); }
}
function granite(x, y) {
  R(x - 1, y + 16, 14, 2, 'rgba(0,0,0,.3)');
  R(x, y, 12, 3, '#5d6366'); R(x, y + 3, 12, 13, '#3c4144'); R(x + 11, y + 3, 1, 13, '#2c3033');
  R(x + 3, y + 6, 6, 1, '#555b5e'); R(x + 3, y + 8, 6, 1, '#555b5e'); R(x - 2, y + 15, 16, 2, '#4a5054');
}
function pine(x, y, s) {
  R(x - 1, y + 10 * s, 3, 4 * s, '#4a3626');
  for (let i = 0; i < 4; i++) {
    const w = (4 + i * 3) * s, yy = y + i * 3 * s;
    for (let r = 0; r < 4 * s; r++) { const ww = Math.round(w * (r + 1) / (4 * s)); R(x - ww, yy + r, ww * 2 + 1, 1, r % 3 === 0 ? '#4a6e5c' : '#36584a'); }
  }
  R(x - 2 * s, y + 2 * s, 2, 1, '#4d6f5e');
}
function buildBg(loc) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const old = ctx; ctx = c.getContext('2d'); const r = rng(loc.length * 97 + 11);
  if (loc === 'village') {
    ground(r, '#67744a', ['#707e51', '#5c6a42', '#778358']);
    R(0, 0, W, 16, '#3c4a2c'); for (let i = 0; i < 120; i++) R(Math.floor(r() * W), Math.floor(r() * 16), 2, 1, r() < 0.5 ? '#4f6236' : '#2f3b22');
    for (let x = 4; x < W; x += 11) R(x, 0, 1, 15, '#6f7a3a');
    R(0, 140, 130, 40, '#8b7a5a'); for (let i = 0; i < 300; i++) R(Math.floor(r() * 130), 140 + Math.floor(r() * 40), 1, 1, r() < 0.5 ? '#7d6d50' : '#9a8968');
    R(0, 140, 130, 1, '#6d6046'); R(0, 158, 120, 1, '#7a6a4d'); R(0, 168, 125, 1, '#7a6a4d');
    for (let y = 150; y < H; y += 4) { R(170, y, W - 170, 2, '#7d8a3a'); R(170, y + 2, W - 170, 2, '#6f7c32'); }
    R(166, 146, W - 166, 4, '#8a7a52'); R(166, 146, W - 166, 1, '#9d8d64');
    for (let i = 0; i < 60; i++) R(172 + Math.floor(r() * 148), 152 + Math.floor(r() * 28), 1, 2, '#93a24a');
    R(30, 22, 6, 22, '#4a3a28'); R(26, 40, 14, 4, '#4a3a28'); R(34, 22, 1, 20, '#5d4a34');
    [[24, 8, 22, '#3f5130'], [46, 14, 18, '#3f5130'], [12, 18, 14, '#3f5130'], [26, 6, 18, '#4c6338'], [44, 10, 13, '#4c6338'], [22, 2, 10, '#5d7744'], [38, 4, 8, '#5d7744']].forEach(([x, y, rr, col]) => disc(x, y, rr, col));
    for (let i = 0; i < 80; i++) R(4 + Math.floor(r() * 60), Math.floor(r() * 30), 1, 1, '#6c8650');
    smallTomb(40, 96, true); smallTomb(272, 20, true); smallTomb(292, 96, true); smallTomb(12, 64, false);
  } else if (loc === 'city') {
    ground(r, '#56635e', ['#5f6c67', '#4e5b56', '#65726c']);
    R(0, 0, W, 12, '#6a6e70'); R(0, 12, W, 2, '#55595b'); for (let x = 2; x < W; x += 6) { R(x, 0, 1, 10, '#2a2d30'); R(x - 1, 0, 3, 1, '#2a2d30'); }
    [[16, 24], [40, 24], [262, 24], [286, 24], [16, 54], [40, 54], [286, 54], [16, 84], [292, 84], [272, 116]].forEach(([x, y]) => granite(x, y));
    R(0, 138, W, 2, '#7a7e80'); R(0, 140, W, 40, '#2c3033'); for (let i = 0; i < 250; i++) R(Math.floor(r() * W), 140 + Math.floor(r() * 40), 1, 1, r() < 0.5 ? '#33383b' : '#262a2d');
    for (let x = 6; x < W; x += 24) R(x, 160, 12, 1, '#b9b28c');
    [[150, 168, 22], [60, 150, 14], [232, 128, 10], [96, 30, 8]].forEach(([x, y, w]) => { R(x, y, w, 3, '#34444c'); R(x + 2, y + 1, w - 6, 1, '#5d727c'); });
    [[118, 104], [302, 104]].forEach(([x, y]) => { R(x, y, 2, 36, '#25282b'); R(x - 3, y - 2, 8, 3, '#25282b'); R(x - 2, y + 1, 6, 1, '#f5dfa0'); });
  } else {
    ground(r, '#587058', ['#617a61', '#4f6650', '#75643f']);
    R(0, 14, W, 2, '#6a5236'); for (let x = 3; x < W; x += 14) R(x, 8, 2, 10, '#5a4430');
    R(0, 142, 128, 38, '#8a8578'); for (let i = 0; i < 260; i++) R(Math.floor(r() * 128), 142 + Math.floor(r() * 38), 1, 1, r() < 0.5 ? '#77736a' : '#9b978a');
    [[10, 0, 2], [36, -6, 2], [66, -4, 1], [292, -2, 2], [312, 34, 2], [4, 54, 2], [306, 108, 2], [292, 148, 2], [150, -10, 1], [214, -8, 1]].forEach(([x, y, s]) => pine(x, y, s));
    smallTomb(40, 98, false); smallTomb(300, 78, false);
  }
  ctx = old; return c;
}

// ---------- VỊ TRÍ ----------
const REL = [[98, 46], [88, 72], [100, 98], [212, 44], [226, 70], [214, 96], [68, 60], [246, 56], [134, 104], [172, 108]];
const REL_COL = [
  { skin: '#c7b29a', hair: '#3b3631', body: '#6e6a64', leg: '#2f2c29', band: true },
  { skin: '#bfa88f', hair: '#2a2622', body: '#7b766e', leg: '#34302c', style: 'long', female: true },
  { skin: '#c9b49c', hair: '#8c867e', body: '#625e58', leg: '#2b2926', style: 'bald' },
  { skin: '#c4ad94', hair: '#2e2a26', body: '#75706a', leg: '#302d2a', band: true },
  { skin: '#cbb59e', hair: '#6b655d', body: '#686460', leg: '#2d2b28', style: 'bun', female: true },
  { skin: '#bda690', hair: '#24201d', body: '#807a72', leg: '#36322e' },
  { skin: '#c7b29a', hair: '#3f3a35', body: '#6a665f', leg: '#2e2b28', female: true, style: 'long', band: true },
  { skin: '#c2ab93', hair: '#2b2723', body: '#77726b', leg: '#33302c' },
  { skin: '#c7b29a', hair: '#2f2b27', body: '#6c6862', leg: '#2e2b28', band: true },
  { skin: '#c2ab93', hair: '#4a443e', body: '#7a756e', leg: '#33302c', female: true, style: 'bun', band: true }];
const STR_SPOT = [262, 112], DOOR = [80, 128], REPORTER_IN = [330, 96], REPORTER_AT = [232, 100];

function strangerPos(t, hasLimo) {
  if (t < 10) return null;
  if (hasLimo) {
    if (t < 14) return null;
    if (t < 20) { const p = ease(seg(t, 14, 20)); return { x: lerp(DOOR[0], STR_SPOT[0], p), y: lerp(DOOR[1], STR_SPOT[1], p), walk: true }; }
    if (t < 54) return { x: STR_SPOT[0], y: STR_SPOT[1] };
    if (t < 61) { const p = ease(seg(t, 54, 61)); return { x: lerp(STR_SPOT[0], DOOR[0], p), y: lerp(STR_SPOT[1], DOOR[1], p), walk: true }; }
    return null;
  }
  if (t < 17) { const p = ease(seg(t, 10, 17)); return { x: lerp(330, STR_SPOT[0], p), y: STR_SPOT[1], walk: true }; }
  if (t < 54) return { x: STR_SPOT[0], y: STR_SPOT[1] };
  if (t < 61) { const p = ease(seg(t, 54, 61)); return { x: lerp(STR_SPOT[0], 334, p), y: STR_SPOT[1], walk: true }; }
  return null;
}
function limoX(t) {
  if (t < 10) return -110; if (t < 14) return lerp(-110, 4, ease(seg(t, 10, 14)));
  if (t < 62) return 4; return lerp(4, 340, Math.pow(Math.max(0, Math.min(1, seg(t, 62, 67))), 2));
}
const inSacred = t => SACRED.some(w => t >= w[0] && t <= w[1]);

// ---------- VẼ CẢNH ----------
// st: {loc, props:Set, actor, t, L (đám tang đang chạy hoặc null), order, hover, dt}
const SCENE = { hits: [] };
let prevStr = null, stepT = 0, smokeT = 0, envT = 0;

function drawScene(c, st) {
  ctx = c;
  const P = st.props, t = st.t, L = st.L, loc = st.loc, dt = st.dt || 0;
  const rainOn = loc === 'city' || P.has('rain'), heavy = P.has('rain');
  bgCache[loc] = bgCache[loc] || buildBg(loc);
  ctx.drawImage(bgCache[loc], 0, 0);
  SCENE.hits = [];

  // ban kèn
  if (P.has('band')) [[18, 112], [32, 116], [46, 112]].forEach(([x, y], i) => {
    person(x, y, { skin: '#c9b9a4', hair: '#e8e3d6', body: '#d8d4c8', leg: '#5a5650', band: true });
    R(x + 9, y + 10, 4, 1, '#c9a24a'); R(x + 12, y + 9, 2, 3, '#e0bb5a');
    if (L && L.phase === 'run' && Math.random() < dt * 1.5) FX.notes(x + 12, y + 6);
  });

  // mộ chính
  R(128, 60, 64, 4, 'rgba(0,0,0,.25)');
  R(146, 34, 28, 4, '#b4b8b2'); R(146, 38, 28, 20, '#8f948e'); R(149, 41, 22, 15, '#838882');
  R(146, 38, 1, 20, '#a2a7a1'); R(173, 38, 1, 20, '#73786f');
  R(156, 42, 8, 6, '#3d3a36'); R(157, 43, 6, 4, '#b8a890'); R(159, 44, 2, 2, '#6a5a4a');
  R(152, 50, 16, 1, '#6f746e'); R(154, 52, 12, 1, '#6f746e'); R(150, 58, 20, 3, '#7a7f79');
  R(134, 56, 6, 5, '#7a4a3a'); R(180, 56, 6, 5, '#7a4a3a');
  [[133, 53], [136, 52], [138, 54], [179, 53], [182, 52], [184, 54]].forEach(([x, y]) => { R(x, y, 3, 2, '#c9a03a'); R(x + 1, y, 1, 1, '#e2bd5a'); });
  R(156, 61, 8, 3, '#a88a4a'); R(156, 61, 8, 1, '#c2a45e');
  [157, 159, 161].forEach((x, i) => { R(x, 56, 1, 5, '#6a2020'); R(x, 56, 1, 1, Math.random() < 0.85 ? '#ff9a40' : '#ffd080'); });
  smokeT += dt; if (smokeT > 0.35) { smokeT = 0; FX.smoke(159, 55); }
  if (L && inSacred(t) && st.order === 0) { const a = 0.55 + 0.45 * Math.sin(t * 5); ctx.globalAlpha = a; R(158, 20, 1, 9, '#f6efda'); R(159, 20, 5, 1, '#f6efda'); R(159, 24, 3, 1, '#f6efda'); ctx.globalAlpha = 1; }
  if (P.has('wreath')) {
    for (let k = 0; k < 28; k++) { const an = k / 28 * Math.PI * 2; R(205 + Math.cos(an) * 7, 27 + Math.sin(an) * 7, 2, 2, k % 2 ? '#e8e2d4' : '#d6cfbd'); }
    [[199, 24], [212, 26], [204, 35], [210, 33], [201, 31]].forEach(([x, y]) => R(x, y, 2, 2, '#a3152a'));
    R(203, 37, 6, 9, '#a3152a'); R(204, 38, 4, 1, '#e8e2d4'); R(204, 40, 4, 1, '#e8e2d4');
    R(199, 37, 1, 14, '#5a4a3a'); R(212, 37, 1, 14, '#5a4a3a');
  }
  if (P.has('lantern')) [[124, 30], [196, 30]].forEach(([x, y]) => {
    R(x + 2, y + 6, 1, 30, '#4a3626'); R(x, y, 6, 7, '#c8563a'); R(x, y + 1, 6, 1, '#e07a4a'); R(x + 1, y - 1, 4, 1, '#2a2020'); R(x + 1, y + 7, 4, 1, '#2a2020'); R(x + 2, y + 8, 1, 2, '#d8b040');
  });
  R(132, 66, 56, 26, '#4a3a2c'); R(134, 67, 52, 24, '#2a1f18'); R(134, 85, 52, 6, '#1e1611');
  R(192, 66, 22, 22, '#6e5846'); R(193, 65, 20, 2, '#806a56'); for (let i = 0; i < 12; i++) R(194 + (i * 7) % 18, 68 + (i * 5) % 18, 1, 1, '#5a4636');
  const cy = t < 26 ? 66 : t < 33 ? lerp(66, 80, ease(seg(t, 26, 33))) : 80;
  const sunk = t >= 33;
  R(146, cy, 28, 11, sunk ? '#3d2418' : '#5a3523'); R(146, cy, 28, 2, sunk ? '#4a2c1e' : '#6e432c');
  R(146, cy + 5, 28, 1, '#a88a4a'); R(158, cy + 2, 4, 3, '#a88a4a');
  if (t >= 26 && t < 33) { R(150, 62, 1, cy - 62, '#8a7a5a'); R(169, 62, 1, cy - 62, '#8a7a5a'); }
  if (P.has('rose') && L && t >= 56) { R(148, 60, 3, 2, '#b3172c'); R(151, 61, 4, 1, '#2e5b2e'); }
  if (P.has('letter') && (!L || t >= 58)) { R(164, 59, 8, 5, '#ece6d2'); R(164, 59, 8, 1, '#d6cfb8'); R(167, 61, 2, 2, '#a3152a'); if (Math.sin(t * 2) > 0.9) R(170, 59, 1, 1, '#ffffff'); }

  // nhân vật theo chiều sâu
  const items = [];
  const sp = strangerPos(t, P.has('limo'));
  const actor = ACTORS.find(a => a.id === st.actor) || ACTORS[2];
  const sacred = L && L.phase === 'run' && inSacred(t), cer = L && L.phase === 'ceremony';
  const walkF = Math.floor(t * 7) % 2 ? 1 : -1;

  REL.forEach(([hx, hy], i) => {
    let x = hx, y = hy, walking = false, active = null;
    if (L) {
      const inc = L.incidents.find(n => n.rel === i && n.type === 'approach' && n.state !== 'wait');
      if (inc && sp) {
        const p = inc.state === 'active' ? (t - inc.start) / inc.dur * 0.85 : Math.max(0, inc.pEnd * 0.85 - (t - inc.endT) / 1.4);
        // đi vòng phía dưới huyệt nếu đứng bên trái mộ, không băng qua huyệt
        const tx = sp.x - 14, ty = sp.y, e = ease(p);
        if (hx < 190) {
          const wy = Math.max(hy, 100), d1 = Math.abs(wy - hy), d2 = Math.hypot(tx - hx, ty - wy), k = d1 / (d1 + d2 || 1);
          if (e < k) { x = hx; y = lerp(hy, wy, e / k); } else { const q = (e - k) / (1 - k || 1); x = lerp(hx, tx, q); y = lerp(wy, ty, q); }
        } else { x = lerp(hx, tx, e); y = lerp(hy, ty, e); }
        walking = p > 0 && p < 0.85; if (inc.state === 'active') active = inc;
      }
    }
    const back = i >= 8;
    const look = sp && !back ? Math.sign(sp.x - x) : 0;
    const bow = (sacred || cer) && !active;
    if (active) { active.pos = [x, y]; SCENE.hits.push({ inc: active, x, y }); }
    items.push({ y, draw: () => {
      person(x, y, Object.assign({}, REL_COL[i], { back, look, bow, walk: walking ? walkF : 0 }));
      if (active) alertIcon(x, y, '!', active, t, st.hover === active.id);
    } });
  });

  if (sp) {
    const moving = sp.walk;
    if (moving) { stepT += dt; if (stepT > 0.28 && L) { stepT = 0; SFX.step(); } }
    items.push({ y: sp.y, draw: () => {
      const male = !actor.female;
      person(sp.x, sp.y, { skin: '#d8c7b3', hair: actor.hair, style: actor.female ? 'long' : (actor.id === 'quy' ? 'bald' : 'short'), female: actor.female,
        body: '#111113', leg: '#0a0a0b', shirt: male ? '#e8e3d6' : null, tie: male ? '#0a0a0b' : null,
        glasses: P.has('glass'), bow: cer, walk: moving ? walkF : 0, look: L && L.incidents.some(n => n.type === 'forget' && n.state === 'active') ? (Math.floor(t * 3) % 2 ? 1 : -1) : 0 });
      if (P.has('rose') && !(L && t >= 56)) { R(sp.x + 10, sp.y + 13, 2, 2, '#b3172c'); R(sp.x + 10, sp.y + 15, 1, 3, '#2e5b2e'); }
      if (P.has('umb')) umbrella(sp.x, sp.y);
      if (L && t >= 38 && t < 54 && Math.random() < dt * 1.6) FX.tear(sp.x + (P.has('glass') ? 7 : 6), sp.y + 6);
      const fg = L && L.incidents.find(n => n.type === 'forget' && n.state === 'active');
      if (fg) { fg.pos = [sp.x, sp.y]; SCENE.hits.push({ inc: fg, x: sp.x, y: sp.y }); alertIcon(sp.x, sp.y - (P.has('umb') ? 6 : 0), '?', fg, t, st.hover === fg.id); }
      if (P.has('rose') && L && t >= 54 && t < 56 && Math.random() < dt * 3) FX.petal(sp.x + 10, sp.y + 14);
    } });
  }

  if (L) L.incidents.filter(n => n.type === 'reporter' && n.state !== 'wait').forEach(n => {
    let p = n.state === 'active' ? (t - n.start) / n.dur : Math.max(0, n.pEnd - (t - n.endT) / 1.2);
    p = Math.min(1, p);
    const x = lerp(REPORTER_IN[0], REPORTER_AT[0], ease(p * 1.1)), y = lerp(REPORTER_IN[1], REPORTER_AT[1], ease(p * 1.1));
    if (p <= 0 && n.state !== 'active') return;
    const active = n.state === 'active' ? n : null;
    if (active) { n.pos = [x, y]; SCENE.hits.push({ inc: n, x, y }); }
    items.push({ y, draw: () => {
      person(x, y, { skin: '#c9a888', hair: '#3a3020', body: '#8a7a52', leg: '#3a3a40', look: -1, walk: (p > 0 && p < 0.9) ? walkF : 0 });
      R(x - 1, y - 1, 10, 2, '#5a4a2a');
      R(x - 2, y + 9, 5, 4, '#101010'); R(x - 3, y + 10, 2, 2, '#2a2a2a'); R(x - 3, y + 10, 1, 1, '#9ab0c0');
      if (active) alertIcon(x, y, '!', n, t, st.hover === n.id);
    } });
  });

  if (P.has('limo')) {
    const lx = L ? limoX(t) : 4, moving = L && ((t > 10 && t < 14) || (t > 62 && t < 67));
    if (moving && Math.random() < dt * 20) FX.exhaust(lx - 2, 158);
    items.push({ y: 136, draw: () => limo(lx, 136, moving) });
    if (moving) items.push({ y: 999, draw: () => { ctx.globalCompositeOperation = 'lighter'; glow(lx + 104, 150, 22, '255,240,200', 0.35); ctx.globalCompositeOperation = 'source-over'; } });
  }

  items.sort((a, b) => a.y - b.y).forEach(it => it.draw());
  FX.draw(ctx);

  // thời tiết
  if (rainOn) drawRain(dt, heavy ? 2 : 1);
  if (loc === 'village') { envT += dt; if (envT > 1.6) { envT = 0; FX.leaf(20 + Math.random() * 40, 20 + Math.random() * 10); if (L && Math.random() < 0.4) SFX.cricket(); } }

  // ánh sáng
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = loc === 'village' ? '#f7e6cf' : loc === 'city' ? '#cfd8e4' : '#e0ece8'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  if (loc === 'village') glow(10, -20, 170, '255,170,90', 0.16);
  if (loc === 'city') [[119, 104], [303, 104]].forEach(([x, y]) => { glow(x, y, 10, '255,220,150', 0.5); glow(x, y + 34, 34, '255,210,140', 0.14); });
  if (loc === 'pine') for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(255,250,220,0.035)'; ctx.beginPath(); ctx.moveTo(250 + i * 30, 0); ctx.lineTo(280 + i * 30, 0); ctx.lineTo(150 + i * 30, H); ctx.lineTo(110 + i * 30, H); ctx.fill(); }
  glow(159, 56, 10 + Math.random() * 2, '255,160,70', 0.35);
  if (P.has('lantern')) [[127, 34], [199, 34]].forEach(([x, y]) => glow(x, y, 26 + Math.sin(t * 7 + x) * 1.5, '255,140,80', 0.33));
  ctx.globalCompositeOperation = 'source-over';
  if (loc === 'pine' || P.has('fog')) drawFog(t, P.has('fog') ? (loc === 'pine' ? 1.6 : 1.1) : 0.6);

  // khoảnh khắc thiêng và kết lễ
  if (sacred) darkAround(0.32);
  if (cer) {
    darkAround(Math.min(0.62, L.cer / 2 * 0.62));
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,240,200,${Math.min(0.12, L.cer * 0.05)})`;
    ctx.beginPath(); ctx.moveTo(148, 0); ctx.lineTo(172, 0); ctx.lineTo(188, 92); ctx.lineTo(132, 92); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  }
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  FX.drawScreen(ctx, W, H);
}

function darkAround(a) {
  const g = ctx.createRadialGradient(160, 62, 26, 160, 62, 150);
  g.addColorStop(0, 'rgba(6,8,10,0)'); g.addColorStop(1, `rgba(6,8,10,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

const drops = Array.from({ length: 220 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 140 + Math.random() * 60, gy: 20 + Math.random() * 160 }));
function drawRain(dt, k) {
  const n = k === 2 ? 220 : 110;
  ctx.fillStyle = 'rgba(200,215,222,0.45)';
  for (let i = 0; i < n; i++) {
    const d = drops[i]; d.y += d.v * dt; d.x -= d.v * dt * 0.18;
    if (d.y >= d.gy) { if (Math.random() < 0.5) FX.splash(d.x, d.gy); d.y = -4 - Math.random() * 20; d.x = Math.random() * (W + 40); d.gy = 20 + Math.random() * 160; }
    ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, 3);
  }
}
const fogs = Array.from({ length: 9 }, (_, i) => ({ x: Math.random() * W, y: 30 + i * 17, r: 40 + Math.random() * 30, v: 3 + Math.random() * 4 }));
function drawFog(t, k) {
  fogs.forEach(f => {
    const x = ((f.x + t * f.v) % (W + 120)) - 60;
    const g = ctx.createRadialGradient(x, f.y, 0, x, f.y, f.r);
    g.addColorStop(0, `rgba(225,232,230,${0.13 * k})`); g.addColorStop(1, 'rgba(225,232,230,0)');
    ctx.fillStyle = g; ctx.fillRect(x - f.r, f.y - f.r, f.r * 2, f.r * 2);
  });
}

function alertIcon(x, y, ch, inc, t, hover) {
  x = Math.round(x); const ix = x, iy = Math.round(y) - 17;
  const bob = Math.round(Math.sin(t * 6) * 0.8);
  R(ix, iy + bob, 10, 12, '#2a2521'); R(ix + 1, iy + 1 + bob, 8, 10, '#e8b84a');
  const k = '#2a2521', yy = iy + bob;
  if (ch === '!') { R(ix + 4, yy + 2, 2, 5, k); R(ix + 4, yy + 8, 2, 2, k); }
  else { R(ix + 3, yy + 2, 4, 1, k); R(ix + 6, yy + 3, 1, 2, k); R(ix + 4, yy + 5, 2, 1, k); R(ix + 4, yy + 6, 1, 1, k); R(ix + 4, yy + 8, 2, 2, k); }
  const left = Math.max(0, (inc.start + inc.dur - t) / inc.dur);
  ctx.strokeStyle = left < 0.3 ? '#e86a4a' : '#e8b84a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(ix + 5, yy + 6, 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left); ctx.stroke();
  if (hover) {
    const c = '#f6ecd0', x0 = x - 4, y0 = Math.round(y) - 3, x1 = x + 13, y1 = Math.round(y) + 25;
    R(x0, y0, 3, 1, c); R(x0, y0, 1, 3, c); R(x1 - 2, y0, 3, 1, c); R(x1, y0, 1, 3, c);
    R(x0, y1, 3, 1, c); R(x0, y1 - 2, 1, 3, c); R(x1 - 2, y1, 3, 1, c); R(x1, y1 - 2, 1, 3, c);
  }
}

// chân dung khách trên hồ sơ (48×48)
function drawPortrait(c, p) {
  ctx = c.getContext('2d'); ctx.clearRect(0, 0, 48, 48);
  R(0, 0, 48, 48, '#d9d1bd'); R(2, 2, 44, 44, '#cfc6b0');
  R(8, 34, 32, 14, p.coat); R(8, 34, 32, 2, shade(p.coat, 0.15)); R(20, 34, 8, 6, shade(p.skin, -0.05)); R(22, 36, 4, 6, '#e8e3d6');
  R(14, 10, 20, 24, p.skin); R(32, 10, 2, 24, shade(p.skin, -0.12)); R(14, 31, 20, 3, shade(p.skin, -0.08));
  const h = p.hair;
  if (p.style === 'bald') { R(12, 14, 3, 10, h); R(33, 14, 3, 10, h); R(18, 10, 8, 2, shade(p.skin, 0.15)); }
  else {
    R(12, 6, 24, 7, h); R(12, 13, 3, 9, h); R(33, 13, 3, 6, h); R(15, 6, 8, 2, shade(h, 0.25));
    if (p.style === 'long') { R(10, 12, 4, 26, h); R(34, 12, 4, 26, h); }
    if (p.style === 'bun') R(18, 1, 12, 6, h);
    if (p.style === 'side') { R(14, 12, 10, 2, h); }
  }
  R(18, 20, 3, 2, '#2a2420'); R(27, 20, 3, 2, '#2a2420');
  if (p.glasses) { R(16, 19, 7, 1, '#3a3530'); R(25, 19, 7, 1, '#3a3530'); R(16, 23, 7, 1, '#3a3530'); R(25, 23, 7, 1, '#3a3530'); R(23, 20, 2, 1, '#3a3530'); }
  R(21, 28, 6, 1, shade(p.skin, -0.3)); R(19, 25, 1, 1, shade(p.skin, -0.18));
  ctx.globalCompositeOperation = 'multiply'; R(0, 0, 48, 48, '#e6dcc4'); ctx.globalCompositeOperation = 'source-over';
}

// icon đạo cụ (16×16)
function drawPropIcon(c, id) {
  ctx = c.getContext('2d'); ctx.clearRect(0, 0, 16, 16);
  const icons = {
    limo: () => { R(1, 6, 14, 5, '#111'); R(3, 4, 9, 3, '#222'); R(4, 5, 7, 2, '#3a4a52'); R(3, 10, 3, 3, '#000'); R(10, 10, 3, 3, '#000'); R(14, 7, 1, 1, '#fff4cc'); },
    umb: () => { R(3, 3, 10, 2, '#111'); R(2, 5, 12, 2, '#111'); R(5, 2, 6, 1, '#111'); R(8, 7, 1, 7, '#666'); R(7, 13, 1, 1, '#666'); R(5, 3, 2, 1, '#3a3a3a'); },
    rain: () => { R(3, 2, 10, 4, '#7d8a96'); R(2, 4, 12, 3, '#6a7682'); [[4, 9], [8, 10], [11, 8], [6, 12], [10, 13]].forEach(([x, y]) => R(x, y, 1, 2, '#a8c8d8')); },
    rose: () => { R(6, 2, 4, 4, '#b3172c'); R(7, 3, 2, 2, '#d63040'); R(7, 6, 1, 8, '#2e5b2e'); R(8, 9, 2, 1, '#3d7a3d'); },
    glass: () => { R(2, 6, 5, 3, '#111'); R(9, 6, 5, 3, '#111'); R(7, 7, 2, 1, '#111'); R(3, 6, 1, 1, '#555'); R(10, 6, 1, 1, '#555'); },
    letter: () => { R(2, 4, 12, 8, '#ece6d2'); R(2, 4, 12, 1, '#c8c0a8'); R(3, 5, 5, 3, '#d6cfb8'); R(8, 5, 5, 3, '#d6cfb8'); R(7, 7, 2, 2, '#a3152a'); },
    lantern: () => { R(7, 1, 1, 2, '#4a3626'); R(4, 3, 8, 9, '#c8563a'); R(4, 4, 8, 1, '#e07a4a'); R(5, 2, 6, 1, '#2a2020'); R(5, 12, 6, 1, '#2a2020'); R(7, 13, 1, 2, '#d8b040'); },
    fog: () => { R(1, 5, 9, 2, '#cfd8d6'); R(5, 8, 10, 2, '#b8c4c2'); R(2, 11, 8, 2, '#dfe6e4'); },
    wreath: () => { disc(8, 7, 5, '#e8e2d4'); disc(8, 7, 2, '#2a2a2a'); R(4, 4, 1, 1, '#a3152a'); R(11, 6, 1, 1, '#a3152a'); R(6, 11, 4, 4, '#a3152a'); },
    band: () => { R(3, 6, 8, 2, '#c9a24a'); R(10, 4, 4, 6, '#e0bb5a'); R(2, 7, 2, 1, '#c9a24a'); R(11, 5, 2, 4, '#f2d27a'); }
  };
  (icons[id] || (() => {}))();
}
