// Ngoại hình BN2 — Cô Trăm Chân: rết giao hàng, áo chống nắng hoa nhí, mũ bảo hiểm, 28 cái chân mang dép đủ kiểu. (Studio Xanh - họa sĩ giữ)
import { THREE, G, MAU, canvasTex, xVat } from '../toon.js';
import { Roi, gapMat, KhuonMat, Mieng, nanDa, truc, dung, cau, nhong, hop, tru, vanh, ong, tam, chom, non } from '../roi.js';
import { chanHaiDoan, theo, netMat, doDau, conNguoi, vienTan, anCham, CAM } from '../xanhkit.js';
import { HINH } from '../fx.js';
import { angDiff, clamp, damp, lerp, sat, smooth, TAU, ease } from '../../core/math.js';

const DA = 0xf2a87c, DA2 = 0xdc8a62, TIM = 0x7a4fb8, NEP = 0xa877e0, AO = '#ffdcec', MU = 0x2fb0ea;
const D = Array.from({ length: 14 }, (_, i) => 'd' + (i + 1)), V = new THREE.Vector3(), W = new THREE.Vector3(), H = new THREE.Vector3(), F = new THREE.Vector3(), K = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

/** Vải áo chống nắng: hai đốt một lần lặp. Trục ngang chạy dọc thân, trục dọc quấn quanh thân (0.25 là sống lưng). */
function vaiHoa() {
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = AO; g.fillRect(0, 0, w, h); const hoa = (x, y, r, mau, a) => { for (const ox of [-w, 0, w]) { g.save(); g.translate(x + ox, y); g.rotate(a); g.fillStyle = mau; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(Math.cos(i * TAU / 5) * r * 0.62, Math.sin(i * TAU / 5) * r * 0.62, r * 0.5, r * 0.4, i * TAU / 5, 0, TAU); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, r * 0.3, 0, TAU); g.fill(); g.restore(); } };
    const L = [[40, 30], [150, 78], [70, 118], [190, 170], [36, 206], [128, 232], [214, 26], [226, 108]]; for (const k of [0, 1]) L.forEach(([x, y], i) => { const X = 128 + (x - 128) * 0.74; hoa(X + k * 256, y, i % 3 ? 17 : 25, i % 2 ? '#8f62d9' : '#c08cf0', i * 1.3); });
    g.fillStyle = '#6d45ab'; g.fillRect(0, 262, w, 250); g.fillStyle = '#8a5fcb'; for (let i = 0; i < 16; i++) g.fillRect(i * 32 + 4, 262, 10, 250);          // bụng: vải thun gân
    for (const x of [0, 256, 512]) { g.fillStyle = '#a877e0'; g.fillRect(x - 20, 0, 40, h); g.fillStyle = '#7a4fb8'; g.fillRect(x - 5, 0, 10, h); }          // nẹp thun giữa hai đốt
  }); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.repeat.set(7.5, 1); t.offset.set(0.25, 0); return t;
}

/** Sáu kiểu dép, gắn vào khớp bàn chân (mũi dép hướng +x). */
const DEP = [
  (R, k) => { R.them(k, hop(0.8, 0.13, 0.4, 0.06, 1), 0xf6ecd0, { x: 0.13, y: -0.06 }).them(k, vanh(0.2, 0.075, 8, 5, Math.PI).rotateY(Math.PI / 2), 0xe6d7ae, { x: 0.2, y: -0.02, sx: 2.6 }); },   // tổ ong
  (R, k) => { R.them(k, hop(0.76, 0.1, 0.36, 0.05, 1), 0x3f86e8, { x: 0.13, y: -0.08 }); for (const s of [-1, 1]) R.them(k, nhong(0.05, 0.34, 5), 0xffffff, { x: 0.2, y: 0.02, z: s * 0.09, ry: s * 0.45, rz: -0.25, vien: false }); },   // dép lào
  (R, k) => { R.them(k, cau(0.4, 0.18, 0.21, 9, 6), 0x7fd2f2, { x: 0.14, y: -0.02 }).them(k, tru(0.2, 0.17, 0.42, 9), 0x7fd2f2, { x: -0.04, y: 0.2 }).them(k, tru(0.225, 0.225, 0.08, 9), 0xffffff, { x: -0.04, y: 0.4 }); },   // ủng mưa
  (R, k) => { R.them(k, hop(0.62, 0.09, 0.3, 0.04, 1), 0xd45fc0, { x: 0.12, y: 0.0, rz: -0.3 }).them(k, tru(0.05, 0.035, 0.26, 6), 0x9c3d90, { x: -0.16, y: -0.02 }).them(k, cau(0.2, 0.12, 0.16, 8, 5), 0xd45fc0, { x: 0.3, y: 0.0 }); },   // guốc cao gót
  (R, k) => { R.them(k, cau(0.4, 0.2, 0.21, 9, 6), 0xffffff, { x: 0.12, y: 0.0 }).them(k, hop(0.8, 0.1, 0.4, 0.05, 1), 0x4668d8, { x: 0.13, y: -0.1 }).them(k, hop(0.12, 0.26, 0.42, 0.04, 1), 0x4668d8, { x: 0.1, y: 0.02, vien: false }); },   // giày chạy
  (R, k) => { R.them(k, cau(0.38, 0.23, 0.26, 9, 6), 0xe9ddff, { x: 0.13, y: 0.0 }); for (const s of [-1, 1]) R.them(k, nhong(0.055, 0.2, 5), 0xe9ddff, { x: 0.12, y: 0.26, z: s * 0.1, rz: 1.9 }).them(k, cau(0.035, 0.05, 0.035, 5, 4), 0x2a1d3a, { x: 0.46, y: 0.07, z: s * 0.09, vien: false }); },   // dép bông tai thỏ
];
/** Kiện hàng theo món bên trong: [dài, cao, ngang, màu thùng, màu băng keo, màu trong ruột]. */
const KIEN = { goi: [1.75, 0.95, 1.5, 0xf4f3ff, 0x5a7de0, 0x8fa4e8], banhkem: [1.45, 1.05, 1.45, 0x5cc4ee, 0xffffff, 0x2f86b8], hop: [1.6, 1.2, 1.6, 0xc8965e, 0xf5e6c6, 0x8a5f35], noicom: [1.55, 1.25, 1.55, 0xc8965e, 0x7fb4ff, 0x8a5f35], dep: [1.85, 0.8, 1.25, 0x6f8df2, 0xffffff, 0x3d58b8], meo: [1.6, 1.2, 1.6, 0xb98650, 0xf5e6c6, 0x7a522c] };

function veDau(R) {
  R.khop('dau'); R.k.dau.rotation.order = 'YZX'; R.khop('mat', 'dau');
  R.them('dau', cau(1.12, 0.96, 1.16, 18, 12), DA, { x: -0.05, y: 0.12 });
  R.them('mat', cau(0.72, 0.56, 0.92, 14, 9), DA, { x: 0.52, y: -0.12 }).them('mat', cau(0.15, 0.11, 0.17, 10, 7), DA2, { x: 1.2, y: 0.16, vien: false });
  R.them('mat', cau(0.62, 0.32, 0.88, 14, 7), (x, y, z, c) => c.set(Math.sin(x * 11 + 1) * Math.sin(z * 9) > 0.45 ? 0x8f62d9 : 0xffcfe4), { x: 0.6, y: -0.55 });          // khẩu trang kéo xuống cằm
  for (const s of [-1, 1]) R.them('mat', ong([[0.7, -0.5, s * 0.82], [0.1, -0.15, s * 1.12], [-0.5, 0.35, s * 1.02]], 0.035, 0.035, 10, 5), 0xffffff, { vien: false });
  const mat = [-1, 1].map(s => gapMat(R, 'm' + s, 'mat', { x: 0.55, y: 0.62, z: s * 0.5, r: 0.5, ben: s, da: DA, iris: 0x6d45ab, conTo: 0.46, xoay: 0.28, ngua: 0.42, may: 0x4a2a6e, mayDay: 0.17, mayDai: 0.95, mayY: 1.26 }));
  for (const s of [-1, 1]) { R.khop('ma' + s, 'mat', 0.82, 0.02, s * 0.74); R.them('ma' + s, cau(0.1, 0.17, 0.2, 12, 8), 0xff9fb4, { ry: -s * 0.85, vien: false, sang: 0.12 }); }
  R.khop('luoi', 'mat', 1.06, -0.12, 0.2); R.them('luoi', nhong(0.15, 0.32, 9), 0xff8fa8, { x: 0.2, y: -0.03, rz: -0.75, sy: 0.6 });
  // mũ bảo hiểm nửa đầu, đội hơi ngửa ra sau để chừa mặt
  R.khop('mu', 'dau', -0.3, 0.34, 0); R.k.mu.rotation.z = 0.46; R.them('mu', chom(1.24, 18, 7), MU, { sy: 0.96 }).them('mu', vanh(1.22, 0.085, 22, 5).rotateX(Math.PI / 2), 0x1f6fa8, { y: 0.02 });
  R.them('mu', vanh(1.2, 0.13, 14, 4, Math.PI), 0xffffff, { sz: 1.7, vien: false }).them('mu', hop(0.62, 0.42, 0.06, 0.04, 1), 0xffffff, { x: -1.0, y: 0.6, ry: Math.PI / 2, rx: 0.0, rz: 0, vien: false }).them('mu', cau(0.13, 0.1, 0.13, 10, 6), 0x1f6fa8, { y: 1.2 });
  R.khop('kinh', 'mu', 0.95, 0.42, 0); R.k.kinh.rotation.z = 0.75; for (const s of [-1, 1]) R.them('kinh', cau(0.09, 0.2, 0.3, 11, 7), 0xbfeaff, { x: 0.08, z: s * 0.33, sang: 0.25 }); R.them('kinh', nhong(0.05, 0.3, 6).rotateY(Math.PI / 2), 0x1f6fa8, { x: 0.06, vien: false });
  for (const s of [-1, 1]) { let cha = 'dau'; for (let i = 0; i < 6; i++) { const t = `r${s}${i}`; R.khop(t, cha, i ? 0.44 : 0.16, i ? 0 : 1.02, i ? 0 : s * 0.42); R.them(t, tru(0.075 - i * 0.007, 0.085 - i * 0.007, 0.47, 7).rotateZ(-Math.PI / 2), i % 2 ? 0x8f62d9 : 0x5b3596, { x: 0.22 }); cha = t; } R.them(cha, cau(0.17, 0.17, 0.17, 10, 7), 0xffcfe4, { x: 0.5 }); }
  // hai tay đeo găng chống nắng (cặp chân đầu), tay trái đeo đồng hồ
  for (const s of [-1, 1]) {
    R.khop('t1' + s); R.them('t1' + s, tru(0.17, 0.2, 1, 8).rotateZ(-Math.PI / 2), 0xffcfe4, { x: 0.5 }).them('t1' + s, cau(0.2, 0.2, 0.2, 9, 6), 0xffcfe4, { x: 1 });
    R.khop('t2' + s); R.them('t2' + s, tru(0.13, 0.17, 1, 8).rotateZ(-Math.PI / 2), NEP, { x: 0.5 }).them('t2' + s, vanh(0.17, 0.05, 12, 5).rotateY(Math.PI / 2), s < 0 ? 0x2a2140 : 0xffffff, { x: 0.8 }); if (s < 0) R.them('t2' + s, tru(0.13, 0.13, 0.07, 10), 0xffffff, { x: 0.8, y: 0.17, sang: 0.3 });
    R.khop('t3' + s); R.them('t3' + s, cau(0.29, 0.17, 0.24, 11, 7), NEP, { x: 0.16 }).them('t3' + s, cau(0.15, 0.1, 0.09, 8, 5), NEP, { x: 0.1, z: -s * 0.24, ry: s * 0.6 }).them('t3' + s, cau(0.05, 0.04, 0.05, 6, 4), 0xffffff, { x: 0.18, y: 0.16, vien: false });
  }
  return mat;
}
function veKien(R, id, mon) {
  const [a, h, b, mau, keo, ruot] = KIEN[mon]; R.khop('k' + id); R.k['k' + id].rotation.order = 'YZX';
  R.them('k' + id, hop(a, h, b, 0.08, 1), mau, { y: h / 2 }).them('k' + id, hop(a - 0.16, 0.04, b - 0.16, 0.01, 0), ruot, { y: h + 0.005, vien: false }).them('k' + id, hop(0.24, h + 0.03, b + 0.03, 0.03, 0), keo, { y: h / 2, vien: false }).them('k' + id, hop(a * 0.34, h * 0.36, 0.02, 0.005, 0), 0xffffff, { x: a * 0.26, y: h * 0.45, z: b / 2 + 0.015, vien: false }).them('k' + id, hop(0.02, h * 0.36, b * 0.34, 0.005, 0), 0xffffff, { x: -a / 2 - 0.015, y: h * 0.45, vien: false });
  for (const s of [-1, 1]) { const n = `n${id}${s}`; R.khop(n, 'k' + id, 0, h + 0.03, s * b / 2); R.them(n, hop(a - 0.02, 0.07, b / 2 - 0.02, 0.03, 0), mau, { z: -s * b / 4 }).them(n, hop(0.24, 0.085, b / 2, 0.02, 0), keo, { z: -s * b / 4, vien: false }); }
  if (mon === 'meo') { R.khop('duoimeo', 'k' + id, -a / 2, h * 0.55, 0); R.them('duoimeo', ong([[0, 0, 0], [-0.4, 0.05, 0], [-0.66, 0.4, 0.05], [-0.6, 0.78, 0]], 0.1, 0.07, 12, 7), 0xfff3ea).them('k' + id, tru(0.17, 0.17, 0.03, 10).rotateZ(Math.PI / 2), 0x4a2f18, { x: -a / 2 - 0.02, y: h * 0.55, vien: false }); }
}
const MON = {   // món trong kiện hàng
  goi(R, k) { R.them(k, cau(0.85, 0.42, 0.55, 16, 10), (x, y, z, c) => c.set(Math.sin(x * 9) > 0.55 ? 0xffffff : 0x6fb7ff), { y: 0.42 }).them(k, tam([[0, 0], [-0.55, 0.42], [-0.42, 0], [-0.55, -0.42]], 0.22, 0.08), 0x4a8fe8, { x: -0.72, y: 0.42, rx: Math.PI / 2 }); for (const s of [-1, 1]) R.them(k, cau(0.1, 0.12, 0.06, 8, 6), 0x1d1622, { x: 0.5, y: 0.62, z: s * 0.32, vien: false }); },
  banhkem(R, k) { R.them(k, tru(0.72, 0.76, 0.5, 18), 0xfff3e2, { y: 0.27, rz: 0.06 }).them(k, tru(0.45, 0.5, 0.4, 16), 0xffc4e2, { y: 0.68, x: 0.08, rz: -0.12 }); for (let i = 0; i < 7; i++) R.them(k, cau(0.12, 0.11, 0.12, 7, 5), 0xc79bff, { x: Math.cos(i * 0.9) * 0.6, y: 0.55, z: Math.sin(i * 0.9) * 0.6, vien: false }); for (const x of [-0.15, 0.2]) R.them(k, tru(0.035, 0.035, 0.34, 6), 0x6fb7ff, { x, y: 1.02, rz: x, vien: false }); },
  hop(R, k) { R.them(k, hop(1.0, 0.7, 1.0, 0.06, 1), 0xb98650, { y: 0.36 }).them(k, hop(0.56, 0.42, 0.56, 0.05, 1), 0xd9ab74, { y: 0.92, ry: 0.5 }).them(k, hop(0.26, 0.22, 0.26, 0.04, 1), 0xf0d2a4, { y: 1.24, ry: 1.1 }); },
  noicom(R, k) { R.them(k, tru(0.62, 0.52, 0.62, 18), 0xf3f0ff, { y: 0.33 }).them(k, chom(0.62, 18, 6), 0xf3f0ff, { y: 0.64, sy: 0.55 }).them(k, tru(0.64, 0.64, 0.1, 18), 0x6f8df2, { y: 0.64 }).them(k, cau(0.12, 0.09, 0.12, 8, 6), 0x6f8df2, { y: 1.02 }).them(k, hop(0.05, 0.26, 0.34, 0.02, 1), 0x3a3150, { x: 0.58, y: 0.32, rz: -0.08 }); for (const s of [-1, 1]) R.them(k, hop(0.3, 0.12, 0.2, 0.04, 1), 0x3a3150, { y: 0.5, z: s * 0.66 }); },
  dep(R, k) { R.them(k, hop(1.5, 0.2, 0.7, 0.09, 2), 0xf6ecd0, { y: 0.12 }).them(k, vanh(0.36, 0.13, 12, 7, Math.PI).rotateY(Math.PI / 2), 0xe6d7ae, { x: 0.18, y: 0.18, sx: 2.3 }); },
  meo(R, k) {
    R.them(k, cau(0.42, 0.44, 0.38, 14, 10), 0xfff3ea, { x: -0.1, y: 0.42 }).them(k, cau(0.4, 0.34, 0.4, 16, 11), (x, y, z, c) => c.set(z > 0.06 && y > 0.05 ? 0x8a7aa6 : 0xfff3ea), { x: 0.18, y: 0.98 }).them(k, ong([[-0.4, 0.2, 0], [-0.8, 0.18, 0.1], [-0.95, 0.5, 0.15], [-0.8, 0.8, 0.1]], 0.1, 0.07, 12, 7), 0x8a7aa6);
    for (const s of [-1, 1]) R.them(k, non(0.15, 0.26, 5), s > 0 ? 0x8a7aa6 : 0xfff3ea, { x: 0.14, y: 1.22, z: s * 0.22, rx: s * 0.25 }).them(k, cau(0.05, 0.09, 0.06, 7, 5), 0x1d1622, { x: 0.54, y: 1.02, z: s * 0.16, vien: false }).them(k, nhong(0.1, 0.14, 7), 0xfff3ea, { x: 0.26, y: 0.12, z: s * 0.18 }); R.them(k, cau(0.05, 0.035, 0.05, 6, 4), 0xff9fb4, { x: 0.58, y: 0.93, vien: false });
  },
};
/** Đồ treo hông ở các đốt không có kiện hàng: hộp cơm, ly trà sữa, bọc rau, gói quà. */
const TREO = [
  [1, k => [[hop(0.6, 0.5, 0.46, 0.06, 0), 0xc8965e, { y: -0.05 }], [hop(0.14, 0.52, 0.48, 0.02, 0), 0xf5e6c6, { y: -0.05, vien: false }]]], [-1, k => [[tru(0.24, 0.18, 0.56, 10), 0xe9d9c4, { y: -0.05 }], [tru(0.26, 0.26, 0.07, 10), 0xffffff, { y: 0.25 }], [tru(0.03, 0.03, 0.4, 5), 0x6fb7ff, { x: 0.06, y: 0.42, rz: -0.3, vien: false }]]],
  [1, k => [[cau(0.4, 0.42, 0.34, 11, 8), 0xe9ddff, {}], [tru(0.05, 0.16, 0.22, 7), 0xe9ddff, { y: 0.44 }]]], [-1, k => [[hop(0.66, 0.42, 0.42, 0.06, 0), 0x6f8df2, {}], [hop(0.7, 0.1, 0.46, 0.03, 0), 0xffffff, { y: 0.1, vien: false }]]],
  [1, k => [[tru(0.2, 0.2, 0.9, 10).rotateZ(Math.PI / 2), 0xffc4e2, {}], [vanh(0.21, 0.035, 10, 5).rotateY(Math.PI / 2), 0xffffff, { x: 0.2, vien: false }]]], [-1, k => [[hop(0.56, 0.56, 0.44, 0.06, 0), 0xb98650, {}], [hop(0.58, 0.12, 0.46, 0.02, 0), 0x7fb4ff, { vien: false }]]],
  [1, k => [[cau(0.36, 0.38, 0.32, 10, 7), 0xbfe0ff, {}], [tru(0.05, 0.14, 0.2, 7), 0xbfe0ff, { y: 0.4 }]]], [-1, k => [[hop(0.5, 0.4, 0.4, 0.05, 0), 0xe8ecff, {}], [hop(0.12, 0.42, 0.42, 0.02, 0), 0x8f62d9, { vien: false }]]],
];

export default {
  ten: 'Cô Trăm Chân', da: DA, bung: 0xffdcec,
  pal: { da: 0xffffff, da2: 0xffffff, bung: 0xffffff, chan: TIM }, body: { w: 1.0, h: 0.82, bung: 0.7 }, rim: 0x5a4a78, vien: 0.085, giap: true, so: false,
  don: { hang: { color: 0xff3355 } },
  build({ view, grp, boss, stage }) {
    anCham(view);
    const N = boss.sk.nodes, id = t => boss.sk.id[t], fx = () => view.fx || dung.fx;
    nanDa(view, { tex: vaiHoa(), phong(s, o, b) { const f = s - Math.floor(s), p = Math.pow(Math.sin(f * Math.PI), 6), e = Math.min(1, s); o.w = (1 - 0.15 * p) * (1 + 0.1 * xep) * (0.72 + 0.28 * e); o.h = (1 - 0.12 * p) * (1 - 0.36 * xep) * (1 + phong * Math.sin(Math.min(1, s / 15) * Math.PI)); o.y = -0.3 * xep; } });
    let xep = 0, phong = 0;                                            // xep: nằm bẹp; phong: thân phồng theo hơi thở
    const R = new Roi(grp), O = new Roi(grp), mat = veDau(R), hang = boss.d.hang || {}, mon = {}, treo = {}; for (const n of boss.sk.treat) { if (!n.armorMax) { if (Object.keys(treo).length < TREO.length) treo[n.id] = TREO[Object.keys(treo).length]; continue; } const d = n.id, m = MON[hang[n.i]] ? hang[n.i] : 'hop', t = 'mon' + d; veKien(R, d, m); O.khop(t); MON[m](O, t); mon[d] = { t, m, st: 0, k: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: 0, va: 0 }; }
    for (const d in treo) { R.khop('o' + d); R.k['o' + d].rotation.order = 'YZX'; for (const [g, c, o] of treo[d][1]()) R.them('o' + d, g, c, o); }
    // đuôi: hai chân dài lê theo và biển số xe
    R.khop('duoi'); R.k.duoi.rotation.order = 'YZX'; for (const s of [-1, 1]) R.them('duoi', ong([[0, 0.1, s * 0.25], [-0.8, 0.35, s * 0.7], [-1.7, 0.1, s * 1.0], [-2.5, -0.35, s * 0.8]], 0.15, 0.06, 16, 7), TIM); R.them('duoi', hop(0.08, 0.5, 0.9, 0.04, 1), 0xffffff, { x: -0.42, y: 0.42, rz: 0.5 }).them('duoi', hop(0.03, 0.12, 0.66, 0.01, 1), 0x2a2140, { x: -0.47, y: 0.5, rz: 0.5, vien: false }).them('duoi', hop(0.03, 0.1, 0.46, 0.01, 1), 0x2a2140, { x: -0.4, y: 0.32, rz: 0.5, vien: false });
    vienTan(R.xong({ vien: 0.08, rim: 0x4a3f5e }), 0.08); vienTan(O.xong({ vien: 0.07, rim: 0x4a3f5e, bong: false }), 0.07); const mieng = new Mieng(R.k.mat, { be: (y, z) => 0.52 + 0.74 * Math.sqrt(Math.max(0.05, 1 - ((y + 0.12) / 0.58) ** 2 - (z / 0.95) ** 2)), y: -0.08, rong: 0.42, cao: 0.42, muc: 0.055 }), mt = new KhuonMat(R, mat, mieng);
    // 26 chân còn lại: đùi áo hoa, cẳng da, bàn chân mang dép
    const L = new Roi(grp), chan = []; for (let i = 1; i < 14; i++) for (const s of [-1, 1]) { const t = `${i}_${s}`, kieu = (i * 5 + (s > 0 ? 2 : 0)) % 6; L.khop('a' + t); L.khop('b' + t); L.khop('c' + t); L.k['c' + t].rotation.order = 'YZX'; L.them('a' + t, tru(0.12, 0.17, 1.0, 7).rotateZ(-Math.PI / 2), 0xf3b9dc, { x: 0.5 }).them('a' + t, cau(0.165, 0.165, 0.165, 7, 5), 0xa877e0, { x: 1.0 }).them('b' + t, tru(0.09, 0.13, 0.95, 7).rotateZ(-Math.PI / 2), DA, { x: 0.47 }); DEP[kieu](L, 'c' + t); chan.push({ t, i, s, n: id(D[i]), rung: Math.random() * 9, nhac: 0, f: new THREE.Vector3() }); }
    vienTan(L.xong({ vien: 0.05, rim: 0x4a3f5e }), 0.05);
    // gói hàng giao nhầm từ năm ngoái: chỉ thấy khi chụp X-quang
    const goi = new THREE.Mesh(gopHop(), xVat({ map: canvasTex(256, 256, (g, w) => { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, w, w); g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(8, 8, 240, 240); g.beginPath(); g.moveTo(128, 8); g.lineTo(128, 248); g.stroke(); g.fillStyle = '#03131b'; g.fillRect(24, 140, 208, 84); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 34px "Baloo 2",sans-serif'; g.fillText('NĂM NGOÁI', 128, 178); g.fillText('nhầm nhà', 128, 212); }) })); goi.renderOrder = 7; grp.add(goi);
    const P0 = { y: 0, ngua: 0, nghieng: 0, xoay: 0, rau: 0.62, tam: 0, nhun: 0, tay: 0, cao: 0 }, P = { ...P0 }; let t = 0, pha = 0, sp = 0, dam = 0, moHoi = 0, truocX = N[0].x, truocZ = N[0].z, gian = 0;
    const co = { siet: 1, ruga: 1, phong: 1, nemhang: 1, trahang: 1, cuon: 1, nhipchan: 1 };
    return {
      update(dt, b) {
        t += dt; const h = N[0], A = b.anim, q = A.dur ? sat(A.t / A.dur) : 0, lim = b.stunT > 0 || b.mood === 'lim', phe = b.mood === 'phe', T = {}, dd = doDau(b), p3 = b.phase >= 3, w = b.w; gian = damp(gian, co[A.name] && !lim ? 1 : 0, 10, dt);
        const v = Math.hypot(h.x - truocX, h.z - truocZ) / Math.max(dt, 1e-3); truocX = h.x; truocZ = h.z; sp = damp(sp, Math.min(v, 22), 10, dt); pha += Math.min(sp * 1.9, 24) * dt;
        T.nhun = Math.sin(t * 5) * 0.03; T.rau = lerp(0.3, 0.75, dd) + Math.sin(t * 2.1) * 0.06; T.ngua = 0.1 * dd - 0.12;
        switch (lim ? 'lim' : phe ? 'phe' : A.name) {
          case 'lim': T.ngua = 0.75; T.y = -0.35; T.rau = -0.4 + Math.sin(t * 9) * 0.12; T.nghieng = Math.sin(t * 3) * 0.28; break;
          case 'phe': T.ngua = 0.4; T.y = 0.15 + Math.abs(Math.sin(t * 4)) * 0.25; T.rau = 1.1 + Math.sin(t * 8) * 0.25; T.nghieng = Math.sin(t * 4) * 0.2; T.tay = 1; break;
          case 'ruga': T.y = 0.5 + Math.sin(t * 40) * 0.05; T.ngua = 0.25; T.rau = 1.5; T.tay = -1; break;
          case 'phong': T.y = -0.25; T.ngua = -0.25; T.rau = -0.75; break;
          case 'nemhang': T.y = lerp(0.1, 0.7, q); T.ngua = 0.35 * q; T.rau = 1.2; break;
          case 'cuon': case 'siet': T.tam = 1; T.rau = 0.1; T.ngua = -0.1; T.y = A.name === 'siet' ? 0.45 * q : 0; break;
          case 'nhipchan': T.ngua = 0.1; T.nhun = Math.abs(Math.sin(t * 15)) * 0.14; T.rau = 0.9; break;
          case 'thang': T.y = 0.3; T.ngua = 0.5; T.rau = 1.4; T.tay = 1; break;
          case 'dungden': T.y = 0.3 + Math.sin(t * 2.4) * 0.05; T.ngua = 0.18; T.rau = 0.85; T.cao = Math.sin(t * 1.5) > 0.2 ? 1 : 0; T.xoay = T.cao ? -0.55 : Math.sin(t * 0.9) * 0.3; break;
          case 'chongmat': T.nghieng = Math.sin(t * 7) * 0.35; T.ngua = 0.35; T.rau = 0.1; break;
          case 'trahang': T.y = 0.3 * Math.sin(t * 46); T.rau = 1.4; T.nghieng = Math.sin(t * 38) * 0.2; break;
          case 'thodai': T.y = lerp(0.35, -0.4, smooth(sat((q - 0.55) / 0.45))); T.ngua = lerp(0.35, -0.45, smooth(sat((q - 0.55) / 0.45))); T.rau = lerp(0.9, 0.0, q); break;
          case 'nghi': T.y = -0.48; T.ngua = -0.05; T.rau = -0.2 + Math.sin(t * 1.4) * 0.1; break;
        }
        if (p3 && !lim && !phe) { T.ngua = (T.ngua || 0) - 0.12; T.rau -= 0.35; } theo(P, P0, T, 9, dt);
        xep = damp(xep, lim ? 0.85 : A.name === 'nghi' ? 1 : A.name === 'phong' ? 0.45 : 0, 7, dt); phong = damp(phong, A.name === 'thodai' && !lim ? (q < 0.55 ? 0.5 : -0.2) : phe ? 0.08 * Math.sin(t * 4) : 0, 6, dt);
        // --- đầu: mặt luôn "liếc" về phía máy quay cho người xem thấy nét mặt
        const c = Math.cos(h.ang), s = Math.sin(h.ang), d = angDiff(h.ang, CAM), nhin = clamp(angDiff(b.ang, b.look), -0.6, 0.6) * (lim ? 0 : 1), X = R.k, hy = h.y + 0.16 + P.y + P.nhun, lac = lim || phe || A.name === 'dungden' || A.name === 'nghi' ? clamp(d, -1.5, 1.5) * 0.8 : 0.42 * Math.sin(d);
        X.dau.position.set(h.x + c * 0.12, hy, h.z + s * 0.12); X.dau.rotation.set(P.nghieng, -h.ang - lac - nhin * 0.5 - P.xoay, P.ngua); const sq = 1 + Math.sin(t * 5) * 0.012; X.dau.scale.set(1.12 * sq, 1.12 / sq, 1.12 * sq); X.mat.rotation.y = -0.36 * Math.sin(d);
        mt.update(dt, netMat(b, gian > 0.5, dd), lim ? 5 : 12, !lim); conNguoi(mt); const m = mt.p; X.luoi.scale.setScalar(Math.max(0.001, m.luoi)); X.luoi.rotation.z = Math.sin(t * 6) * 0.12; for (const e of [-1, 1]) X['ma' + e].scale.setScalar(Math.max(0.001, m.ma)); X.kinh.rotation.z = 0.75 + P.y * 0.2; X.mu.rotation.x = p3 ? 0.16 : 0;
        for (const e of [-1, 1]) for (let i = 0; i < 6; i++) { const k = X[`r${e}${i}`], trong = P.tam * 0.3; k.rotation.set(0, i ? -e * (0.05 + trong * 0.6) : -e * (0.5 - 0.35 * sat(-P.rau) - trong), i ? lerp(-0.42, 0.02, sat(P.rau)) * 0.72 + Math.sin(t * 6 - i * 0.8 + e) * (0.05 + 0.05 * sp / 12) + (P.rau < 0 ? 0.24 * -P.rau : 0) : lerp(0.35, 1.45, sat(P.rau * 0.7 + 0.2)) + (P.rau < 0 ? 1.15 * -P.rau : 0)); }
        // --- hai tay găng
        const n1 = id('d1'), c1 = Math.cos(n1.ang), s1 = Math.sin(n1.ang);
        for (const e of [-1, 1]) {
          H.set(n1.x + c1 * 0.45 - s1 * e * 0.85, n1.y + P.y * 0.5, n1.z + s1 * 0.45 + c1 * e * 0.85); const buoc = Math.sin(pha * 0.9 + (e > 0 ? Math.PI : 0)), chay = sat(sp / 2);
          F.set(n1.x + c1 * (1.55 + buoc * 0.35 * chay) - s1 * e * 1.5, 0.16 + Math.max(0, Math.cos(pha * 0.9 + (e > 0 ? Math.PI : 0))) * 0.35 * chay, n1.z + s1 * (1.55 + buoc * 0.35 * chay) + c1 * e * 1.5);
          if (P.tay < -0.3) { const g = (t * 7 + e) % 1; F.x += c1 * lerp(0.5, -0.6, g); F.z += s1 * lerp(0.5, -0.6, g); F.y += Math.sin(g * Math.PI) * 0.2; }            // cào đất như bò tót
          else if (P.tay > 0.3) F.set(H.x + c1 * 0.9 - s1 * e * 0.8, H.y + 1.5 * P.tay + Math.sin(t * 9 + e) * 0.15, H.z + s1 * 0.9 + c1 * e * 0.8);
          if (e < 0 && P.cao > 0.05) { V.set(h.x + c * 1.5 + Math.sin(-h.ang) * 0.3, hy + 0.25, h.z + s * 1.5 + 0.7); F.lerp(V, P.cao); }                                       // đưa cổ tay lên xem giờ
          if (lim) F.set(H.x + c1 * 0.8 - s1 * e * 1.3, 0.18, H.z + s1 * 0.8 + c1 * e * 1.3);
          chanHaiDoan(X['t1' + e], X['t2' + e], H, F, 1, 1, -s1 * e * 0.7, 1, c1 * e * 0.7, K); X['t3' + e].position.copy(F); truc(X['t3' + e], V.copy(F).sub(K).setY(F.y > 0.5 ? F.y - K.y : 0.0), UP);
        }
        // --- chân: sóng chạy từ đầu xuống đuôi; đòn "dậm" thì nhấc theo đúng vòng báo dưới đất
        dam = 0; const nhac = {}; for (const z of w.hz.list) if (z.style === 'chan' && z.thu != null) nhac[z.thu] = z.phase === 'live' ? -0.2 : Math.max(nhac[z.thu] || 0, smooth(sat(z.t / z.tele * 1.4)) * 1.15);
        const siet = A.name === 'siet' && !lim ? q : 0, nghi = lim || A.name === 'nghi', mo = sat((sp - 9) / 5);
        for (const g of chan) {
          const n = g.n, ca = Math.cos(n.ang), sa = Math.sin(n.ang), e = g.s, ph = pha - g.i * 0.95 + (e > 0 ? Math.PI : 0), chay = sat(sp / 1.6), nho = g.i > 10 ? 1 - (g.i - 10) * 0.07 : 1; let ra = (1.68 + (nghi ? 0.35 : 0)) * nho, toi = 0.12 + Math.cos(ph) * 0.46 * chay, cao = Math.max(0, Math.sin(ph)) * (0.42 + 0.15 * mo) * chay; g.nhac = damp(g.nhac, nhac[n.i] ?? 0, nhac[n.i] < 0 ? 60 : 14, dt); cao += Math.max(0, g.nhac) * 0.95; ra += g.nhac * 0.25;
          if (A.name === 'ruga' && g.i <= 3 && !lim) { const k = (t * 7 + g.i * 0.3 + e * 0.25) % 1; toi += lerp(0.45, -0.55, k); cao += Math.sin(k * Math.PI) * 0.2; }
          if (A.name === 'dungden' && !lim) cao += g.i % 4 === 1 && e > 0 ? Math.max(0, Math.sin(t * 9)) * 0.14 : 0;                                                                  // nhịp chân sốt ruột
          if (siet) { const ben = (b.mv.cw ?? 1) > 0 ? 1 : -1; if (e === ben) cao += siet * 1.3; }
          if (lim) cao += Math.max(0, Math.sin(t * 17 + g.rung * 5)) * 0.12; if (phe) cao += Math.max(0, Math.sin(t * 9 - g.i * 0.8)) * 0.4;
          const wb = view.j[n.i].w.x; H.set(n.x - sa * e * n.r * (0.78 + wb), n.y - 0.05 - xep * 0.4, n.z + ca * e * n.r * (0.78 + wb)); g.f.set(n.x + ca * toi - sa * e * ra, 0.17 + cao, n.z + sa * toi + ca * e * ra);
          chanHaiDoan(L.k['a' + g.t], L.k['b' + g.t], H, g.f, 1, 0.95, -sa * e * 0.45, 1, ca * e * 0.45, K); const B = L.k['c' + g.t]; B.position.copy(g.f); B.rotation.set(0, -n.ang - e * 0.55, lim ? 0.7 + Math.sin(t * 13 + g.rung) * 0.3 : -sat(cao) * 0.5);
        }
        // --- kiện hàng che khớp
        for (const k in mon) {
          const n = id(k), B = X['k' + k], f = n.armorMax ? sat(n.armor / n.armorMax) : 0, wb = view.j[n.i].w.x, o = mon[k], day = view.top(n, 0.82) - xep * 0.45; let nay = Math.abs(Math.sin(pha * 0.5 + n.i)) * 0.06 * sat(sp / 5);
          if (A.name === 'nemhang' && !lim) nay += Math.max(0, Math.sin(clamp(q * 3.4 - (14 - n.i) * 0.14, 0, 1) * Math.PI)) * 0.9; if (n.armor > 0) { o.hien = true; B.scale.set(1 + wb * 1.2, (0.72 + 0.28 * smooth(f)) * (1 - wb * 1.6), 1 + wb * 1.2); } else B.scale.setScalar(damp(B.scale.x, 0.0001, 16, dt));
          B.position.set(n.x, day + nay, n.z); B.rotation.set((1 - f) * 0.16 * Math.sin(n.i) + wb, -n.ang + (1 - f) * 0.25, Math.sin(t * 3 + n.i) * 0.03 + (1 - f) * 0.1);
          for (const e of [-1, 1]) X[`n${k}${e}`].rotation.x = e * (smooth(sat((0.85 - f) / 0.6)) * 1.15 + nay * 0.5 + Math.abs(wb) * 1.5); if (o.m === 'meo') X.duoimeo.rotation.set(Math.sin(t * 2.6) * 0.5, Math.sin(t * 1.7) * 0.3, 0);
          veMon(o, O.k[o.t], n, day, f, dt);
        }
        O.hien = Object.values(mon).some(o => O.k[o.t].scale.x > 0.01);
        for (const k in treo) { const n = id(k), e = treo[k][0], B = X['o' + k], ca = Math.cos(n.ang), sa = Math.sin(n.ang), wb = view.j[n.i].w.x, con = n.st !== 3 && !phe; const s0 = damp(B.scale.x, con ? 1 : 0.0001, con ? 6 : 9, dt); B.scale.setScalar(s0); const nay = A.name === 'nemhang' || A.name === 'trahang' ? Math.abs(Math.sin(t * 13 + n.i)) * 0.55 : Math.abs(Math.sin(pha * 0.6 + n.i)) * 0.1 * sat(sp / 4), ra = 1.12 + wb; B.position.set(n.x - sa * e * ra, n.y + 0.22 + nay + (con ? 0 : (1 - s0) * 2.5) - xep * 0.4, n.z + ca * e * ra); B.rotation.set(e * (0.18 + nay * 0.4), -n.ang, Math.sin(t * 4 + n.i) * 0.08); }
        const u = id('duoi'); X.duoi.position.set(u.x, u.y - xep * 0.25, u.z); X.duoi.rotation.set(0, -u.ang + Math.sin(t * 3) * 0.12, phe ? 0.35 + Math.sin(t * 7) * 0.2 : 0.05);
        // --- mồ hôi, nước bắn, xoay vòng vòng
        const f = fx(); if (f && (moHoi -= dt) < 0 && G.uX.value < 0.01) {
          if (lim) { moHoi = 0.16; const a = t * 5; f.hat({ x: h.x + Math.cos(a) * 1.5, y: hy + 1.7, z: h.z + Math.sin(a) * 1.5, life: 0.5, s0: 0.5, s1: 0.1, color: 0xffffff, shape: HINH.sao, sang: true }); }
          else if (A.name === 'phong') { moHoi = 0.03; for (const e of [-1, 1]) f.hat({ x: h.x - s * e * 1.4, y: 0.2, z: h.z + c * e * 1.4, vx: -s * e * 5 - c * 2, vz: c * e * 5 - s * 2, vy: 3.5, grav: 12, life: 0.45, s0: 0.42, color: 0xcfe0ff, shape: HINH.dom, al: 0.8 }); }
          else if (!phe) { moHoi = 0.55 + Math.random() * 0.5; const e = Math.random() < 0.5 ? -1 : 1; f.hat({ x: h.x - s * e * 1.1, y: hy + 1.1, z: h.z + c * e * 1.1, vx: -s * e * 2.4, vz: c * e * 2.4, vy: 3, grav: 12, life: 0.6, s0: 0.42, s1: 0.2, color: 0xa9ddff, shape: HINH.giot, rot: 0 }); }
        }
        goi.visible = G.uX.value > 0.01; if (goi.visible) { const n = id('d7'); goi.position.set(n.x, n.y + 0.2, n.z); goi.rotation.set(0.35 + Math.sin(t * 3) * 0.1, -n.ang + t * 0.8, 0.2); }
      },
      on(e) { if (e.type === 'armorBreak' || e.type === 'roihang') { const n = N[e.node], o = mon[n.id]; if (!o || o.st) return; const a = n.ang + (Math.random() < 0.5 ? 1 : -1) * (Math.PI / 2) + (Math.random() - 0.5) * 0.6; Object.assign(o, { st: 1, k: 0, x: n.x, y: view.top(n) + 0.5, z: n.z, vx: Math.cos(a) * 4.2, vz: Math.sin(a) * 4.2, vy: 8.5, va: 7 }); const f = fx(), c = KIEN[o.m][3]; f?.burst(n.x, view.top(n) + 0.8, n.z, { n: 16, color: [c, 0xf5e6c6, KIEN[o.m][5]], speed: 7, up: 8, grav: 16, s0: 0.75, shape: HINH.cao, life: 0.9, vr: 14 }); } },
      dispose() { R.dispose(); O.dispose(); L.dispose(); },
    };
    /** Món đồ: nằm trong thùng → văng lên → nảy trên đường → vài giây sau thì mất. Con mèo thì nhảy lên mũ cô ngồi. */
    function veMon(o, B, n, day, f, dt) {
      const nho = v => B.scale.setScalar(Math.max(0.0001, v)); if (o.st === 0) { const k = o.hien && n.armor > 0 ? smooth(sat((0.6 - f) / 0.5)) : 0; nho(k * 0.8); B.position.set(n.x, day + 0.35 + k * 0.35, n.z); B.rotation.set(0, -n.ang, Math.sin(t * 5) * 0.1); return; }
      o.k += dt; if (o.st === 1) { o.vy -= 20 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.a += o.va * dt; if (o.y < 0.05) { o.y = 0.05; if (Math.abs(o.vy) < 2.5) { o.st = 2; o.k = 0; } o.vy *= -0.42; o.vx *= 0.5; o.vz *= 0.5; o.va *= 0.35; } }
      if (o.st === 2 && o.m === 'meo' && o.k > 0.9) { o.st = 4; o.k = 0; } if (o.st === 2 && o.k > 7) { o.st = 3; o.k = 0; }
      if (o.st === 4) { const X = R.k.dau, k = sat(o.k / 0.55); W.set(-0.42, 1.36, 0).applyQuaternion(X.quaternion).multiplyScalar(1.12).add(X.position); B.position.set(lerp(o.x, W.x, k), lerp(o.y, W.y, k) + Math.sin(k * Math.PI) * 2.2, lerp(o.z, W.z, k)); nho(1); B.rotation.set(0, -CAM + Math.sin(t * 0.7) * 0.5, Math.sin(t * 2) * 0.05); return; }
      const nen = o.st === 1 ? 1 : 1 + Math.sin(o.k * 26) * 0.18 * Math.exp(-o.k * 7); nho(o.st === 3 ? 1 - sat(o.k / 0.4) : 1); B.scale.y *= nen; B.position.set(o.x, o.y, o.z); B.rotation.set(o.st === 1 ? o.a * 0.6 : 0, o.a, 0);
      if (o.st === 2 && o.m === 'noicom' && Math.random() < dt * 9) fx()?.hat({ x: o.x, y: 1.2, z: o.z, vy: 1.8, life: 0.8, s0: 0.5, s1: 1, color: 0xffffff, al: 0.5, shape: HINH.khoi });
    }
  },
};
const gopHop = () => new THREE.BoxGeometry(1.25, 1.0, 1.25);
