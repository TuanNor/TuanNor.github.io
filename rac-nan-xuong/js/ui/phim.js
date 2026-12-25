// Tấm phim X-quang: vẽ đúng bộ xương của bệnh nhân bằng canvas 2D. Dùng cho thanh máu trong trận, phiếu khám, màn thua, màn tựa.
// Chỉ ĐỌC khớp ({st, hp, max, heat, armor, cling, kink, side}), không bao giờ sửa. (Studio Xanh - giao diện giữ)
import { ST } from '../sim/spine.js';
import { soDo } from '../data/phim.js';

export const TAU = Math.PI * 2;
/** Màu xương: [thịt xương, viền sáng]. Đỏ/vàng/xanh chỉ dùng đúng nghĩa đau/chín/khỏi. */
export const SAC = { trang: ['#9fdcec', '#f2feff'], dau: ['#ff3355', '#ffd3da'], chin: ['#ffc21a', '#fff6d2'], khoi: ['#2fe0a5', '#dcfff1'], mo: ['#2b5463', '#5f8b99'] };
const kho = new Map();
const sat = v => (v < 0 ? 0 : v > 1 ? 1 : v);

// ------------------------------------------------------------------ ĐỐT SỐNG (vẽ sẵn một lần, sau chỉ dán hình)
const THAN = new Path2D('M-.5,-.46Q0,-.36 .5,-.46Q.61,-.46 .58,-.3Q.5,0 .58,.3Q.61,.46 .5,.46Q0,.36 -.5,.46Q-.61,.46 -.58,.3Q-.5,0 -.58,-.3Q-.61,-.46 -.5,-.46Z');
const MOM = new Path2D('M-.27,-.42L-.42,-.9Q-.4,-1.1 -.16,-1.08Q.06,-1.04 .08,-.86L.25,-.42ZM-.27,.42L-.42,.9Q-.4,1.1 -.16,1.08Q.06,1.04 .08,.86L.25,.42Z');
const GAI = new Path2D('M-.16,0Q-.06,-.15 .18,-.1Q.6,0 .18,.1Q-.06,.15 -.16,0Z');
/** Một đốt sống nhìn từ trên xuống, trục xương nằm ngang. Hai cuống cung tròn và gai giữa làm nó hao hao mặt con cú, đúng như phim thật. */
export function anhDot(sac, px) {
  const R = px <= 10 ? 20 : px <= 20 ? 40 : px <= 44 ? 80 : 150, key = sac + R; let c = kho.get(key); if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = Math.ceil(R * 2.5); const g = c.getContext('2d'), [m, s] = SAC[sac];
  g.translate(c.width / 2, c.height / 2); g.scale(R, R); g.lineJoin = 'round';
  g.fillStyle = m; g.strokeStyle = s; g.globalAlpha = 0.62; g.fill(MOM); g.globalAlpha = 0.9; g.fill(THAN); g.globalAlpha = 1; g.lineWidth = 0.075; g.stroke(MOM); g.lineWidth = 0.1; g.stroke(THAN);
  g.globalAlpha = 0.85; g.fillStyle = s; g.fill(GAI); g.lineWidth = 0.07; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(-0.2, q * 0.23, 0.13, 0.1, 0, 0, TAU); g.stroke(); }
  kho.set(key, c); return c;
}
export function veDot(g, x, y, r, ang, sac) { const c = anhDot(sac, r * (g._ti || 1)), k = r * 2.5; g.translate(x, y); g.rotate(ang); g.drawImage(c, -k / 2, -k / 2, k, k); g.rotate(-ang); g.translate(-x, -y); }

/** Cục u gồ ghề của khớp cứng (3 dáng khác nhau). */
function anhCuc(v, px) {
  const R = px <= 10 ? 22 : px <= 20 ? 44 : px <= 44 ? 88 : 150, key = 'cuc' + v + R; let c = kho.get(key); if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = Math.ceil(R * 2.6); const g = c.getContext('2d'); g.translate(c.width / 2, c.height / 2); g.scale(R, R);
  const n = 8, D = Array.from({ length: n }, (_, i) => 0.86 + 0.2 * Math.sin(i * 2.4 + v * 1.9) * (i % 2 ? 1 : -0.6)); g.beginPath();
  for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, b = ((i - 0.5) / n) * TAU, q = D[i % n]; if (!i) g.moveTo(Math.cos(a) * q, Math.sin(a) * q); else g.quadraticCurveTo(Math.cos(b) * 1.18, Math.sin(b) * 1.18, Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = '#ff3355'; g.fill(); g.lineWidth = 0.13; g.strokeStyle = '#1a1420'; g.stroke(); g.globalAlpha = 0.28; g.fillStyle = '#7a0a2a'; g.beginPath(); g.ellipse(0.12, 0.3, 0.66, 0.5, 0.2, 0, TAU); g.fill();
  g.globalAlpha = 0.75; g.fillStyle = '#ffb3c0'; g.beginPath(); g.ellipse(-0.3, -0.44, 0.24, 0.13, -0.6, 0, TAU); g.fill(); kho.set(key, c); return c;
}

// ------------------------------------------------------------------ HỘP SỌ (đơn vị r = 1, mặt quay sang trái)
const P2 = s => new Path2D(s);
const SO = {
  thanlan: { v: P2('M-1.3,-.16Q-.8,-.6 .05,-.74Q.72,-.76 .92,-.34Q1,0 .92,.34Q.72,.76 .05,.74Q-.8,.6 -1.3,.16Q-1.42,0 -1.3,-.16Z'), mat: [[0.12, 0.4, 0.27, 0.2]], net: P2('M-1.18,-.26L-1.1,-.12L-1,-.36L-.9,-.18L-.8,-.44L-.68,-.24L-.58,-.52M-1.18,.26L-1.1,.12L-1,.36L-.9,.18L-.8,.44L-.68,.24L-.58,.52M-1.08,-.05l.1,0M-1.08,.05l.1,0') },
  ret: { v: P2('M-.7,-.5Q-.2,-.86 .4,-.7Q.9,-.5 .9,0Q.9,.5 .4,.7Q-.2,.86 -.7,.5Q-.94,0 -.7,-.5Z'), mat: [[-0.2, 0.36, 0.2, 0.17]], net: P2('M-.76,-.3Q-1.3,-.42 -1.36,-.04Q-1.16,-.18 -.86,-.12M-.76,.3Q-1.3,.42 -1.36,.04Q-1.16,.18 -.86,.12M-.4,-.66Q-.9,-1.5 -1.7,-1.7M-.4,.66Q-.9,1.5 -1.7,1.7') },
  bocap: { v: P2('M-.8,-.62Q-.3,-.84 .9,-.8L.98,.8Q-.3,.84 -.8,.62Q-1,0 -.8,-.62Z'), mat: [[-0.42, 0.18, 0.13, 0.12], [-0.5, 0.48, 0.1, 0.09]], net: P2('M-.84,-.34Q-1.24,-.4 -1.3,-.12M-.84,.34Q-1.24,.4 -1.3,.12M.2,-.7L.2,.7') },
  da: { v: P2('M-.9,-.5L-.6,-.82L.6,-.86L.94,-.5L.94,.5L.6,.86L-.6,.82L-.9,.5L-1,0Z'), mat: [[-0.16, 0.36, 0.24, 0.17]], net: P2('M-.94,-.22L-.62,-.2M-.98,0L-.62,0M-.94,.22L-.62,.2M.2,-.84L.34,-.4L.16,-.1') },
  ran: { v: P2('M-1.24,-.3Q-.9,-.66 -.1,-.66Q.5,-.96 .96,-.6Q.8,0 .96,.6Q.5,.96 -.1,.66Q-.9,.66 -1.24,.3Q-1.36,0 -1.24,-.3Z'), mat: [[-0.14, 0.34, 0.22, 0.16]], net: P2('M-1.16,-.3Q-1.5,-.22 -1.62,.0M-1.16,.3Q-1.5,.22 -1.62,.0M-.3,0L.7,0') },
  rua: { v: P2('M-1.24,0Q-1,-.34 -.62,-.52Q.1,-.86 .7,-.6Q1,-.3 1,0Q1,.3 .7,.6Q.1,.86 -.62,.52Q-1,.34 -1.24,0Z'), mat: [[-0.2, 0.36, 0.23, 0.17]], net: P2('M-1.1,0L-.6,0M.3,-.7Q.56,0 .3,.7') },
  nguoi: { v: P2('M-.98,0Q-.98,-.8 -.1,-.86Q.84,-.86 .98,-.3Q1.04,0 .98,.3Q.84,.86 -.1,.86Q-.98,.8 -.98,0Z'), mat: [], net: P2('M-.5,-.76Q-.36,0 -.5,.76M-.3,-.83Q-.16,0 -.3,.83M.02,-.88Q.2,-1.08 .36,-.86M.02,.88Q.2,1.08 .36,.86M.3,-.5Q.5,-.2 .34,0Q.5,.2 .3,.5') },
};
export function veSo(g, kieu, x, y, r, ang = 0, sac = 'trang') {
  const s = SO[kieu] || SO.thanlan, [m, v] = SAC[sac]; g.save(); g.translate(x, y); g.rotate(ang); g.scale(r, r); g.lineJoin = g.lineCap = 'round';
  g.globalAlpha = 0.6; g.fillStyle = m; g.fill(s.v); g.globalAlpha = 1; g.strokeStyle = v; g.lineWidth = 0.1; g.stroke(s.v); g.lineWidth = 0.08; g.stroke(s.net);
  g.fillStyle = '#062230'; for (const [a, b, rx, ry] of s.mat) for (const q of [-1, 1]) { g.beginPath(); g.ellipse(a, b * q, rx, ry, 0, 0, TAU); g.fill(); g.stroke(); } g.restore();
}
/** Xương ống: hai đầu phình. */
export function veOng(g, ax, ay, bx, by, w, sac = 'trang') {
  const [m, s] = SAC[sac], a = Math.atan2(by - ay, bx - ax), L = Math.hypot(bx - ax, by - ay); g.save(); g.translate(ax, ay); g.rotate(a); g.beginPath();
  g.moveTo(w * 0.5, -w * 0.42); g.lineTo(L - w * 0.5, -w * 0.42); g.arc(L - w * 0.3, -w * 0.45, w * 0.62, Math.PI * 0.75, Math.PI * 2.1); g.arc(L - w * 0.3, w * 0.45, w * 0.62, -Math.PI * 0.1, Math.PI * 1.25); g.lineTo(w * 0.5, w * 0.42); g.arc(w * 0.3, w * 0.45, w * 0.62, -Math.PI * 0.25, Math.PI * 1.1); g.arc(w * 0.3, -w * 0.45, w * 0.62, Math.PI * 0.9, Math.PI * 2.25); g.closePath();
  g.globalAlpha *= 0.55; g.fillStyle = m; g.fill(); g.globalAlpha /= 0.55; g.strokeStyle = s; g.lineWidth = Math.max(0.12, w * 0.2); g.lineJoin = 'round'; g.stroke(); g.restore();
}
/** Đầu mút các chi: càng, bàn tay, bàn chân, kim chích, khung chậu. */
function veDauChi(g, id, x, y, r, ang) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(r, r); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = SAC.trang[1]; g.fillStyle = SAC.trang[0]; g.lineWidth = 0.13; let p = null;
  if (/^cang/.test(id)) p = P2('M-.7,-.3Q-.2,-.92 .7,-.72Q1.2,-.6 1.5,-.16Q.9,-.3 .42,-.06Q.9,.02 1.34,.3Q.9,.72 .2,.68Q-.6,.6 -.7,.24Z');
  else if (/^kim/.test(id)) p = P2('M-.5,-.5Q.3,-.7 .6,-.1Q.9,.5 1.6,.5Q.7,.96 .1,.6Q-.5,.6 -.5,-.5Z');
  else if (/^hong/.test(id)) p = P2('M-.5,-.24Q-.6,-1.06 .2,-1.1Q.86,-1 .62,-.4Q.4,-.12 .62,.0Q.4,.12 .62,.4Q.86,1 .2,1.1Q-.6,1.06 -.5,.24Z');
  if (p) { g.globalAlpha = 0.55; g.fill(p); g.globalAlpha = 1; g.stroke(p); }
  else { g.lineWidth = 0.2; for (let i = -2; i <= 2; i++) { const a = i * 0.3, l = /^ban/.test(id) ? 1.25 - Math.abs(i) * 0.12 : 1.05 - Math.abs(i) * 0.1; g.beginPath(); g.moveTo(Math.cos(a) * 0.1 - 0.3, Math.sin(a) * 0.9); g.lineTo(Math.cos(a) * l * 0.62, Math.sin(a) * l * 1.05); g.moveTo(Math.cos(a) * l * 0.82, Math.sin(a) * l * 1.2); g.lineTo(Math.cos(a) * l * 1.12, Math.sin(a) * l * 1.42); g.stroke(); } g.globalAlpha = 0.6; g.beginPath(); g.ellipse(-0.45, 0, 0.4, 0.6, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.lineWidth = 0.12; g.stroke(); }
  g.restore();
}

/** Đường nối các khớp chín trong chuỗi dài nhất. Sóng đi được qua khớp khỏi nên giữ khớp khỏi nằm giữa, tỉa nhánh cụt. */
export function chuoiDai(sk, jump = 0) {
  const best = sk.best(jump); if (!best.length) return null;
  const goc = best[0].i, S = new Set(best.map(o => o.i)), N = sk.nodes, tham = new Set([goc]), q = [goc];
  while (q.length) for (const k of sk.adj[q.shift()]) if (!tham.has(k) && (S.has(k) || N[k].st === ST.CURED)) { tham.add(k); q.push(k); }
  for (let doi = true; doi;) { doi = false; for (const i of tham) if (!S.has(i) && sk.adj[i].filter(k => tham.has(k)).length < 2) { tham.delete(i); doi = true; } }
  const canh = []; for (const i of tham) for (const k of sk.adj[i]) if (k > i && tham.has(k)) canh.push([i, k]); return { khop: S, canh, n: best.length };
}

/** Khớp tĩnh cho hình xem trước (phiếu khám): kieu 'dau' = đang đau, 'khoi' = đã thẳng lưng. */
export function khopTinh(def, kieu = 'dau') {
  const treat = n => (n.hp || 0) > 0, nodes = def.nodes.map((n, i) => ({ i, id: n.id, treat: treat(n), st: kieu === 'khoi' || !treat(n) ? ST.CURED : ST.STIFF, hp: 1, max: 1, heat: 0, armor: 0, armorMax: 0, cling: 0, kink: kieu === 'khoi' || !treat(n) ? 0 : n.kink ?? 0.8, side: i % 2 ? 1 : -1 }));
  const adj = nodes.map(() => []), id = Object.fromEntries(nodes.map(n => [n.id, n])), noi = (a, b) => { adj[id[a].i].push(id[b].i); adj[id[b].i].push(id[a].i); };
  for (const c of def.chains || []) for (let k = 1; k < c.nodes.length; k++) noi(c.nodes[k - 1], c.nodes[k]); for (const l of def.limbs || []) { noi(l.anchor, l.nodes[0]); for (let k = 1; k < l.nodes.length; k++) noi(l.nodes[k - 1], l.nodes[k]); }
  return { nodes, adj, treat: nodes.filter(n => n.treat), id };
}

// ------------------------------------------------------------------ TẤM PHIM
export class Phim {
  /** sk: {nodes, adj, treat} của trận thật hoặc khopTinh(def). o: {nhan: chữ góc phim, kep: có kẹp, duoi: px chừa dưới phim để treo nhãn chuỗi} */
  constructor(def, sk, o = {}) { this.def = def; this.sk = sk; this.S = soDo(def); this.o = o; this.nhay = sk.nodes.map(() => 0); this.rung = 0; this.sang = 0; this.P = sk.nodes.map(() => ({ x: 0, y: 0, r: 1, a: 0 })); this.W = 0; }
  /** W, H tính bằng px màn hình; ti = độ nét. */
  dat(W, H, ti = Math.min(2, devicePixelRatio || 1)) {
    if (W === this.W && H === this.H && ti === this.ti) return; this.W = W; this.H = H; this.ti = ti; const o = this.o, mx = o.mx ?? Math.max(8, H * 0.09), my = o.my ?? Math.max(5, H * 0.07), k = Math.min((W - mx * 2) / 100, (H - my * 2) / 24), x0 = (W - 100 * k) / 2, y0 = (H - 24 * k) / 2; this.k = k;
    const N = this.sk.nodes, A = this.sk.adj; for (const n of N) { const q = this.S.k[n.id], p = this.P[n.i]; p.x = x0 + q[0] * k; p.y = y0 + q[1] * k; p.r = q[2] * k; }
    for (const n of N) { const L = A[n.i]; let a = null, b = null; for (const j of L) { if (j < n.i && (a == null || j > a)) a = j; if (j > n.i && (b == null || j < b)) b = j; } const pa = this.P[a ?? n.i], pb = this.P[b ?? n.i]; this.P[n.i].a = L.length ? Math.atan2(pb.y - pa.y, pb.x - pa.x) : 0; }
    this.x0 = x0; this.y0 = y0; this.nen = this.veNen(); this.bong = this.veBong();
  }
  vien(g, W, H, e = 0) { const v = Math.min(14, H * 0.16), r = Math.min(7, H * 0.08); g.beginPath(); g.moveTo(r + e, e); g.lineTo(W - v - e, e); g.lineTo(W - e, v + e); g.lineTo(W - e, H - r - e); g.quadraticCurveTo(W - e, H - e, W - r - e, H - e); g.lineTo(r + e, H - e); g.quadraticCurveTo(e, H - e, e, H - r - e); g.lineTo(e, r + e); g.quadraticCurveTo(e, e, r + e, e); g.closePath(); }
  mat(ve) { const c = document.createElement('canvas'); c.width = Math.ceil(this.W * this.ti); c.height = Math.ceil(this.H * this.ti); const g = c.getContext('2d'); g._ti = this.ti; g.scale(this.ti, this.ti); ve(g); return c; }
  veNen() {
    const { W, H, k, S, P, x0, y0 } = this, N = this.sk.nodes, A = this.sk.adj, X = v => x0 + v * k, Y = v => y0 + v * k;
    return this.mat(g => {
      this.vien(g, W, H, 1.5); const d = g.createRadialGradient(W * 0.5, H * 0.45, H * 0.1, W * 0.5, H * 0.5, W * 0.62); d.addColorStop(0, '#13485a'); d.addColorStop(0.6, '#0b2f3f'); d.addColorStop(1, '#061c27'); g.fillStyle = d; g.fill(); g.save(); g.clip();
      // hạt phim: rất nhẹ, để tấm phim không phẳng lì như một cái khung giao diện
      let s = 7; const ng = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < W * H * 0.006; i++) { g.fillStyle = `rgba(201,246,255,${0.02 + ng() * 0.05})`; g.fillRect(ng() * W, ng() * H, 1, 1); }
      // mô mềm: nhiều nét to dần, mờ chồng lên nhau (không dùng filter vì Safari không có)
      g.lineCap = g.lineJoin = 'round'; for (const [x, y, rx, ry] of S.bong || []) for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(140,215,235,.05)'; g.beginPath(); g.ellipse(X(x), Y(y), (rx - i * 1.2) * k, (ry - i * 0.5) * k, 0, 0, TAU); g.fill(); if (!i) { g.strokeStyle = 'rgba(180,235,250,.4)'; g.lineWidth = 1.2; g.stroke(); } }
      for (const q of [2.9, 2.45, 2.05]) { g.strokeStyle = 'rgba(120,205,228,.075)'; for (const n of N) for (const j of A[n.i]) if (j > n.i) { const a = P[n.i], b = P[j]; g.lineWidth = Math.min(a.r, b.r) * q; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } for (const n of N) { g.fillStyle = 'rgba(120,205,228,.05)'; g.beginPath(); g.arc(P[n.i].x, P[n.i].y, P[n.i].r * q * 0.52, 0, TAU); g.fill(); } }
      for (const c of S.chi || []) { const p = P[N.findIndex(n => n.id === c[0])]; if (!p) continue; const w = c[c.length - 1] * 1.7 * k * 0.62; let ax = p.x, ay = p.y; for (let i = 1; i < c.length - 1; i++) { const bx = X(c[i][0]), by = Y(c[i][1]); g.globalAlpha = 0.72; if (w > 2) veOng(g, ax, ay, bx, by, w); else { g.strokeStyle = SAC.trang[1]; g.lineWidth = Math.max(1, w); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); } ax = bx; ay = by; } g.globalAlpha = 1; }
      // xương sườn cho đốt nào to
      const ng2 = S.suon ?? 1.2, tb = N.filter(n => n.treat).reduce((a, n) => a + P[n.i].r, 0) / Math.max(1, N.filter(n => n.treat).length); const tu = S.suonTu ? [N.findIndex(n => n.id === S.suonTu[0]), N.findIndex(n => n.id === S.suonTu[1])] : null;
      for (const n of N) { const p = P[n.i], co = tu ? n.i >= tu[0] && n.i <= tu[1] : n.treat && p.r > tb * ng2 && !/khuyu|vai[TP]|goi/.test(n.id); if (!co) continue; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.strokeStyle = 'rgba(214,248,255,.5)'; g.lineWidth = Math.max(1, p.r * 0.13); const R = p.r * (tu ? 2.2 : 1); for (const q of tu ? [0] : [-0.5, 0, 0.5]) for (const s2 of [-1, 1]) { g.beginPath(); g.moveTo(q * p.r, 0); g.quadraticCurveTo(q * p.r - p.r * 0.2, s2 * R * 1.5, q * p.r + p.r * 0.55, s2 * R * 1.72); g.stroke(); } g.restore(); }
      // đốt đệm giữa hai khớp, đầu, đuôi, đầu chi
      for (const n of N) for (const j of A[n.i]) if (j > n.i) { const a = P[n.i], b = P[j], L = Math.hypot(b.x - a.x, b.y - a.y); if (/^dau$/.test(n.id) && L < a.r + b.r) continue; if (L - (a.r + b.r) * 0.5 > Math.min(a.r, b.r) * 0.3) { g.globalAlpha = 0.6; veDot(g, (a.x + b.x) / 2, (a.y + b.y) / 2, Math.min(a.r, b.r) * 0.5, Math.atan2(b.y - a.y, b.x - a.x), 'trang'); g.globalAlpha = 1; } }
      for (const n of N) { const p = P[n.i]; if (n.treat) continue; if (n.id === 'dau') veSo(g, S.so, p.x, p.y, p.r, 0); else if (/^(cang|ban|chan|kim|hong)/.test(n.id)) { const m = P[A[n.i][0]]; veDauChi(g, n.id, p.x, p.y, p.r, /^hong/.test(n.id) ? 0 : Math.atan2(p.y - m.y, p.x - m.x)); } else veDot(g, p.x, p.y, p.r, p.a, 'trang'); }
      if (this.o.nhan) { g.fillStyle = 'rgba(201,246,255,.82)'; g.font = '700 13px "Baloo 2",sans-serif'; g.textBaseline = 'alphabetic'; g.fillText(this.o.nhan, 10, H - 8); }
      g.restore(); this.vien(g, W, H, 1.5); g.strokeStyle = '#1a1420'; g.lineWidth = 3; g.stroke(); this.vien(g, W, H, 3.6); g.strokeStyle = 'rgba(201,246,255,.32)'; g.lineWidth = 1.2; g.stroke();
    });
  }
  /** Vệt bóng của mặt phim, dán trên cùng. */
  veBong() { const { W, H } = this; return this.mat(g => { this.vien(g, W, H, 3); g.clip(); g.fillStyle = 'rgba(235,252,255,.055)'; for (const [a, b] of [[0.06, 0.2], [0.24, 0.28], [0.7, 0.9]]) { g.beginPath(); g.moveTo(W * a + H * 0.5, 0); g.lineTo(W * b + H * 0.5, 0); g.lineTo(W * b - H * 0.5, H); g.lineTo(W * a - H * 0.5, H); g.fill(); } }); }
  /** Một khớp vừa kêu. */
  keu(i, manh = 1) { this.nhay[i] = 1; this.rung = Math.max(this.rung, 2 + 5 * manh); this.sang = Math.max(this.sang, 0.35 + 0.65 * manh); }
  /** Vị trí khớp i trên phim lúc này (đã tính vẹo). */
  cho(n) { const p = this.P[n.i], off = (n.treat ? n.kink : 0) * n.side * p.r * 0.42; return { x: p.x - Math.sin(p.a) * off, y: p.y + Math.cos(p.a) * off, r: p.r, a: p.a + (n.treat ? n.kink : 0) * n.side * 0.34 }; }

  /** Vẽ một khung. o: {dt, t, finale, chuoi (kết quả chuoiDai), mo: độ đục của tấm phim, khớp thì luôn rõ} */
  ve(g, o = {}) {
    const { dt = 0, t = 0, finale = false, mo = 1 } = o, { W, H, ti } = this, N = this.sk.nodes, R = this.P; g._ti = ti; this.rung = Math.max(0, this.rung - dt * 26); this.sang = Math.max(0, this.sang - dt * 2.6);
    g.save(); if (this.rung > 0.05) g.translate((Math.random() - 0.5) * this.rung, (Math.random() - 0.5) * this.rung); g.globalAlpha = mo; g.drawImage(this.nen, 0, 0, W, H); g.globalAlpha = 1; if (this.sang > 0.01) { this.vien(g, W, H, 3); g.fillStyle = `rgba(201,246,255,${this.sang * 0.24})`; g.fill(); }
    const C = N.map(n => this.cho(n)), ch = o.chuoi; g.lineCap = g.lineJoin = 'round';
    if (ch && ch.n > 1) {                                            // chuỗi dài nhất: một ống vàng liền mạch, viền mực, có vệt sáng chạy
      const vach = (w, c) => { g.strokeStyle = c; g.beginPath(); for (const [a, b] of ch.canh) { g.moveTo(C[a].x, C[a].y); g.lineTo(C[b].x, C[b].y); } g.lineWidth = w; g.stroke(); }; const w = Math.max(6, this.k * 2.6); vach(w + 4, '#1a1420'); vach(w, '#ffc21a'); g.setLineDash([w * 0.5, w * 1.5]); g.lineDashOffset = -t * 46; vach(w * 0.42, '#fff6d2'); g.setLineDash([]);
    }
    for (const n of N) {
      if (!n.treat) continue; const p = C[n.i], r = p.r, f = this.nhay[n.i]; if (f > 0) this.nhay[n.i] = Math.max(0, f - dt * 3.2);
      if (n.st === ST.LOCK) { g.globalAlpha = 0.85; veDot(g, p.x, p.y, r * 0.86, p.a, 'mo'); g.globalAlpha = 1; }
      else if (n.st === ST.CURED) veDot(g, p.x, p.y, r * (0.92 + f * 0.5), p.a, 'khoi');
      else if (n.st === ST.STIFF) {
        const k = n.max ? sat(n.hp / n.max) : 1, s = r * (0.78 + 0.26 * k) * (n.hitT < 0.07 ? 1.12 : 1), c = anhCuc(n.i % 3, s * ti), z = s * 2.6; veDot(g, p.x, p.y, r * 0.96, p.a, 'dau'); g.translate(p.x, p.y); g.rotate(n.i); g.drawImage(c, -z / 2, -z / 2, z, z); g.rotate(-n.i); g.translate(-p.x, -p.y);
        if (n.armor > 0) { const q = r * 1.06; g.beginPath(); for (let i = 0; i < 6; i++) g[i ? 'lineTo' : 'moveTo'](p.x + Math.cos(i * 1.047 + 0.4) * q, p.y + Math.sin(i * 1.047 + 0.4) * q); g.closePath(); g.fillStyle = '#8f9ba3'; g.fill(); g.strokeStyle = '#1a1420'; g.lineWidth = Math.max(1.5, r * 0.16); g.stroke(); const h = n.armorMax ? n.armor / n.armorMax : 1; if (h < 0.75) { g.beginPath(); g.moveTo(p.x - q * 0.5, p.y - q * 0.6); g.lineTo(p.x, p.y - q * 0.1); g.lineTo(p.x - q * 0.2, p.y + q * 0.3); if (h < 0.4) { g.moveTo(p.x, p.y - q * 0.1); g.lineTo(p.x + q * 0.6, p.y + q * 0.35); } g.stroke(); } }
        else if (k < 0.97) { g.lineWidth = Math.max(2, r * 0.26); g.strokeStyle = 'rgba(26,20,32,.7)'; g.beginPath(); g.arc(p.x, p.y, r * 1.08, 0, TAU); g.stroke(); g.strokeStyle = '#ffc21a'; g.beginPath(); g.arc(p.x, p.y, r * 1.08, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - k)); g.stroke(); }
      } else {
        const h = finale ? 1 : n.heat, gap = h < 0.3 && !finale, on = !gap || Math.sin(t * 22) > -0.3, s = r * (0.92 + 0.07 * Math.sin(t * 9 + n.i)); g.beginPath(); g.arc(p.x, p.y, s, 0, TAU); g.fillStyle = on ? '#ffc21a' : '#fff6d2'; g.fill(); g.lineWidth = Math.max(1.5, r * 0.15); g.strokeStyle = '#1a1420'; g.stroke();
        veDot(g, p.x, p.y, s * 0.62, p.a, 'chin'); if (!finale) { g.lineWidth = Math.max(2.5, r * 0.3); g.strokeStyle = 'rgba(26,20,32,.75)'; g.beginPath(); g.arc(p.x, p.y, r * 1.2, 0, TAU); g.stroke(); g.lineWidth = Math.max(2, r * 0.22); g.strokeStyle = gap ? '#ff3355' : '#fff6d2'; g.beginPath(); g.arc(p.x, p.y, r * 1.2, -Math.PI / 2, -Math.PI / 2 + TAU * h); g.stroke(); }
        for (let i = 0; i < Math.min(3, n.cling | 0); i++) { const a = -0.8 + i * 1.6 + t, q = r * 0.42; g.beginPath(); g.arc(p.x + Math.cos(a) * r * 1.2, p.y + Math.sin(a) * r * 1.2, q, 0, TAU); g.fillStyle = '#7a1238'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#1a1420'; g.stroke(); }
      }
      if (f > 0) { g.globalAlpha = f; g.lineWidth = 3 * f + 1; g.strokeStyle = '#f2feff'; g.beginPath(); g.arc(p.x, p.y, r * (1 + (1 - f) * 2.4), 0, TAU); g.stroke(); g.globalAlpha = 1; }
    }
    g.globalAlpha = mo; g.drawImage(this.bong, 0, 0, W, H); if (this.o.kep) this.veKep(g); g.globalAlpha = 1; g.restore(); this.C = C; return C;
  }
  /** Hai cái kẹp sắt giữ phim ở mép trên. */
  veKep(g) { const { W, H } = this, h = Math.min(16, H * 0.2), w = Math.min(34, W * 0.09); for (const x of [W * 0.16, W * 0.84]) { g.fillStyle = '#b9c6c9'; g.strokeStyle = '#1a1420'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x - w / 2, -8); g.lineTo(x + w / 2, -8); g.lineTo(x + w * 0.38, h); g.lineTo(x - w * 0.38, h); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e6eef0'; g.fillRect(x - w * 0.3, -2, w * 0.6, h * 0.3); } }
}
