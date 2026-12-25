// Anh Tám Deadline: thằn lằn mập mặc sơ mi, cổ rùa, kính cận to, cõng hai chồng hồ sơ lệch. (Studio Đỏ - họa sĩ giữ)
// Hồ sơ nằm hai bên sườn chứ không nằm giữa lưng: sống lưng phải trống để người chơi luôn thấy khớp nào đỏ, khớp nào chín.
import { THREE, canvasTex, flat, xVat, roundBox } from '../toon.js';
import { Roi, KhuonMat, Mieng, DayMem, ToBay, gapMat, nanDa, truc, dung, cau, nhong, hop, non, tru, vanh, ong, tam } from '../roi.js';
import { HINH } from '../fx.js';
import { sat, lerp, damp, clamp, smooth, angDiff, TAU } from '../../core/math.js';

const DA = 0x96cc42, DAM = 0x6fa336, KEM = 0xeef3bd, AO = 0xf6f7ff, CV = 0x2f62e8, CV2 = 0x8fb2ff, KAKI = 0xb08a5e, NAU = 0x6a4330, QUANG = 0x7a5a9a, GONG = 0x2a2233, TOC = 0x4d7a24, LUOI = 0xff8fa8, DEN = 0x1d1622;
const cA = new THREE.Color(KEM), cB = new THREE.Color(DAM), V = new THREE.Vector3(), V2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const daDau = (x, y, z, c) => { c.set(DA).lerp(cA, smooth(sat((-y - 0.12) * 2.4))).lerp(cB, smooth(sat((y - 0.7) * 1.8)) * 0.55); };
const TEN = ['của anh Ba', 'nhờ Tám', 'GẤP', 'của sếp', 'làm giùm', 'của Lan', 'final_7', 'của Hùng', 'GẤP 2'];

/** Áo, quần, da vẽ trên một tấm trải quanh thân: ngang là dọc thân (128 điểm mỗi khớp), dọc là quanh thân, sống lưng ở 1/4 từ dưới lên. */
const TEX = () => canvasTex(1152, 512, (g, W, H) => {
  const X = s => s * 128, Y = v => (1 - v) * H, hex = c => '#' + c.toString(16).padStart(6, '0'), doc = (s0, s1, c) => { g.fillStyle = hex(c); g.fillRect(X(s0), 0, X(s1 - s0) + 1, H); }, net = (c, w, f) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); f(); g.stroke(); };
  doc(0, 9, DA); g.fillStyle = hex(KEM); g.fillRect(0, Y(0.9), W, Y(0.6) - Y(0.9)); g.fillStyle = hex(DAM); g.globalAlpha = 0.6; g.fillRect(0, Y(0.31), W, Y(0.19) - Y(0.31)); g.globalAlpha = 1;
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 6.5 + (i * 0.37) % 2.4 : 0.6 + (i * 0.31) % 1.7, v = 0.25 + ((i * 7) % 11 - 5) * 0.026; g.beginPath(); g.ellipse(X(s), Y(v), 13 + (i % 3) * 5, 11 + (i % 4) * 3, 0, 0, TAU); g.fillStyle = hex(DAM); g.fill(); }
  doc(2.38, 4.7, AO); for (let v = 0; v < 1; v += 1 / 26) { g.fillStyle = '#d9e2fb'; g.fillRect(X(2.38), Y(v), X(2.32), 4); }
  g.fillStyle = '#c3d3f3'; for (const [s, v, a, b] of [[3.35, 0.06, 38, 34], [3.35, 0.44, 38, 34], [4.25, 0.25, 62, 40], [4.3, 0.17, 30, 22]]) { g.beginPath(); g.ellipse(X(s), Y(v), a, b, 0.2, 0, TAU); g.fill(); }
  net('#8f9dc4', 5, () => { g.moveTo(X(2.95), Y(0.02)); g.quadraticCurveTo(X(3.2), Y(0.25), X(2.95), Y(0.48)); }); net('#8f9dc4', 4, () => { g.moveTo(X(3.12), Y(0.25)); g.lineTo(X(4.65), Y(0.25)); });
  g.fillStyle = hex(AO); g.beginPath(); g.moveTo(X(4.6), 0); for (let k = 0; k <= 16; k++) g.lineTo(X(4.78 + 0.09 * Math.sin(k * 1.9)), H * k / 16); g.lineTo(X(4.6), H); g.fill();
  const ao = g.getImageData(X(4.55), 0, X(0.4), H); doc(4.55, 4.95, NAU); doc(4.95, 6.42, KAKI); g.putImageData(ao, X(4.55), 0); g.fillStyle = hex(NAU); g.fillRect(X(4.9), 0, 26, H); g.fillStyle = '#d8d2c4'; g.fillRect(X(4.89), Y(0.29), 30, Y(0.21) - Y(0.29));
  net('#7d5f3e', 5, () => { g.moveTo(X(5.12), Y(0.25)); g.lineTo(X(6.4), Y(0.25)); }); for (const v of [0.1, 0.4]) { net('#7d5f3e', 5, () => { g.rect(X(5.4), Y(v + 0.055), 74, 56); }); g.fillStyle = '#7d5f3e'; g.beginPath(); g.arc(X(5.4) + 37, Y(v), 6, 0, TAU); g.fill(); } g.fillStyle = '#8f6d47'; g.fillRect(X(6.32), 0, 12, H);
  for (let i = 0; i < 6; i++) { g.fillStyle = hex(DAM); g.globalAlpha = 0.75; g.beginPath(); g.moveTo(X(6.7 + i * 0.42), Y(0.02)); g.quadraticCurveTo(X(6.95 + i * 0.42), Y(0.25), X(6.7 + i * 0.42), Y(0.48)); g.quadraticCurveTo(X(6.78 + i * 0.42), Y(0.25), X(6.7 + i * 0.42), Y(0.02)); g.fill(); g.globalAlpha = 1; }
});

function dungRoi(R) {
  // ---- ĐẦU
  R.khop('dau').rotation.order = 'YZX'; R.them('dau', cau(1.28, 1.08, 1.6, 22, 15), daDau, { y: 0.1 }).them('dau', cau(1.2, 0.8, 1.42, 22, 14), daDau, { x: 0.78, y: -0.12 });
  for (const b of [-1, 1]) { const t = b < 0 ? 'T' : 'P'; R.khop('ma' + t, 'dau', 0.72, -0.28, b * 1.0); R.them('ma' + t, cau(0.6, 0.5, 0.5, 14, 10), daDau, {}); R.them('dau', cau(0.1, 0.07, 0.1, 8, 6), DAM, { x: 1.86, y: 0.2, z: b * 0.3, vien: false }); }
  const mat = [-1, 1].map(b => gapMat(R, 'mat' + (b < 0 ? 'T' : 'P'), 'dau', { x: 0.52, y: 0.74, z: b * 0.75, r: 0.72, ben: b, da: DA, quang: QUANG, xoay: 0.24, ngua: 0.4, conTo: 0.42, may: GONG, mayDai: 1.0, mayDay: 0.15, mayY: 1.24, mayX: 0.62 }));
  // kính: gọng vuông bo góc, càng kính, vệt lóa
  R.khop('kinh', 'dau'); const gk = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, k = 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)), 4) + Math.pow(Math.abs(Math.sin(a)), 4), 0.25); gk.push([0, Math.sin(a) * k * 0.7, Math.cos(a) * k * 0.8]); }
  for (const b of [-1, 1]) { const o = { x: 1.2, y: 1.06, z: b * 0.95, ry: -0.24 * b, rz: 0.4 }; R.them('kinh', ong(gk, 0.105, 0.105, 48, 8, true), GONG, { ...o, vien: false }); for (const [q, w] of [[0.1, 0.09], [-0.07, 0.045]]) R.them('kinh', hop(0.02, 0.42, w, 0.01, 1).rotateX(0.5), 0xffffff, { x: 1.22, y: 1.26, z: b * 0.95 + q + 0.42, ry: -0.24 * b, rz: 0.4, vien: false, sang: 0.8 }); R.them('kinh', ong([[1.02, 1.02, b * 1.68], [0.3, 0.92, b * 1.68], [-0.45, 0.62, b * 1.5]], 0.08, 0.06, 12, 6), GONG, { vien: false }); }
  R.them('kinh', ong([[1.33, 1.06, -0.2], [1.42, 1.14, 0], [1.33, 1.06, 0.2]], 0.09, 0.09, 8, 6), GONG, { vien: false });
  // mào rối như tóc chưa chải
  R.khop('toc', 'dau', -0.25, 0.95, 0); for (const [x, z, h, rx, rz] of [[0.45, 0.05, 0.75, 0.1, 0.35], [0.2, -0.38, 0.8, -0.65, 0.15], [0.15, 0.4, 0.95, 0.75, -0.05], [-0.15, 0, 1.15, -0.12, -0.4], [-0.45, -0.3, 0.8, -0.5, -0.8], [-0.5, 0.28, 0.85, 0.45, -0.9]]) R.them('toc', non(0.3, h, 7).scale(1, 1, 0.55), TOC, { x, z, y: -0.12, rx, rz });
  // lưỡi, bong bóng mũi, cà vạt quấn đầu (pha 3)
  R.khop('luoi', 'dau', 1.86, -0.3, 0.12); R.them('luoi', cau(0.62, 0.11, 0.33, 14, 8), LUOI, { x: 0.5 }).them('luoi', cau(0.3, 0.115, 0.045, 8, 6), 0xe06a88, { x: 0.5, y: 0.012, vien: false }); R.khop('bong', 'dau', 1.95, 0.28, 0.42); R.them('bong', cau(0.5, 0.5, 0.5, 16, 11), 0xbfe6ff, { x: 0.38, y: 0.1, sang: 0.25 }).them('bong', cau(0.12, 0.09, 0.05, 8, 6), 0xffffff, { x: 0.6, y: 0.4, z: -0.18, vien: false, sang: 0.8 });
  const soc = (x, y, z, c) => c.set(Math.sin((x + z * 0.7) * 7) > 0.35 ? CV2 : CV); R.khop('bang', 'dau', -0.02, 0.72, 0); R.them('bang', vanh(1.18, 0.2, 40, 8).scale(1.02, 1.28, 0.9).rotateX(Math.PI / 2), soc, { rz: -0.16 }).them('bang', cau(0.28, 0.26, 0.24), CV, { x: -0.35, z: 1.5, y: 0.05 }).them('bang', tam([[0, -0.16], [-1.5, -0.34], [-1.85, 0], [-1.5, 0.34], [0, 0.16]], 0.08, 0.03), soc, { x: -0.4, z: 1.62, y: -0.05, rx: 0.5, rz: 0.55, ry: -0.5 }).them('bang', tam([[0, -0.14], [-1.1, -0.26], [-1.1, 0.26], [0, 0.14]], 0.08, 0.03), CV, { x: -0.4, z: 1.6, y: 0.05, rx: 0.4, rz: 0.1, ry: -0.75 });
  // ---- CỔ ÁO, CÀ VẠT
  R.khop('co'); R.them('co', vanh(1.1, 0.24, 30, 8).rotateY(Math.PI / 2), AO, { sy: 0.92, sx: 1.25 }); for (const b of [-1, 1]) R.them('co', tam([[-0.3, 0.05], [0.5, 0.05], [1.25, 0.72], [0.35, 1.25], [-0.3, 1.1]], 0.12, 0.05), AO, { x: 0.05, y: 1.16, rx: b * (Math.PI / 2 + 0.55), rz: -0.12 }); R.them('co', cau(0.42, 0.36, 0.44), CV, { x: 0.4, y: 0.62, z: 1.08 });
  for (let i = 0; i < 5; i++) R.khop('cv' + i); const rong = i => [0.32, 0.42, 0.52, 0.62, 0.7, 0.74][i], sc = i => (x, y, z, c) => c.set(((x + i * 0.62) * 0.9 + z * 0.8 + 9) % 1.1 < 0.34 ? CV2 : CV);
  for (let i = 0; i < 5; i++) { const a = rong(i), b = rong(i + 1), g = new THREE.BoxGeometry(0.66, 0.12, 1, 2, 1, 2).translate(0.31, 0, 0), P = g.attributes.position; for (let k = 0; k < P.count; k++) P.setZ(k, P.getZ(k) * 2 * lerp(a, b, sat(P.getX(k) / 0.62))); g.computeVertexNormals(); R.them('cv' + i, g, sc(i), i < 4 ? { noi: 'cv' + (i + 1), f: x => (x - 0.36) * 2.2 } : {}); }
  R.them('cv4', tam([[0, -0.72], [0.6, 0], [0, 0.72]], 0.08, 0.02).rotateX(Math.PI / 2), sc(5), { x: 0.62 });
  // ---- HỒ SƠ: đai vòng qua lưng, hai tấm ván, hai chồng
  R.khop('dai'); R.them('dai', vanh(1.62, 0.12, 34, 6).rotateY(Math.PI / 2), NAU, { sy: 0.9 }); const bia = [0x7d6bd6, 0x4f9be0, 0xe39bc4, 0xc9b48a, 0x5fb6c9, 0x9a7fe0, 0xe8a06a];
  for (const [t, n, z, x] of [['a', 9, -2.5, 0], ['b', 5, 2.4, 0.1]]) { R.them('dai', hop(1.95, 0.16, 1.7, 0.06, 1), 0x8a6a4c, { x, y: -0.62, z }).them('dai', ong([[x, -0.6, z * 0.98], [x, 0.4, z * 0.66], [x, 1.28, z * 0.3]], 0.09, 0.09, 8, 6), NAU); R.khop('hs' + t, 'dai', x, -0.52, z);
    for (let i = 0; i < n; i++) { const k = R.khop('hs' + t + i, 'hs' + t, 0, i * 0.38, 0); k.userData.lech = (Math.sin(i * 5.3 + n) * 0.13); const w = 1.75 - (i % 3) * 0.12, d = 1.42 - (i % 2) * 0.12; R.them('hs' + t + i, hop(w - 0.16, 0.24, d - 0.14, 0.03, 1), 0xf4f1e6, { y: 0.18, vien: false }); for (const y of [0.055, 0.325]) R.them('hs' + t + i, hop(w, 0.06, d, 0.03, 1), bia[(i * 2 + n) % 7], { y }); R.them('hs' + t + i, hop(0.06, 0.32, d, 0.03, 1), bia[(i * 2 + n) % 7], { x: -w / 2, y: 0.19 }).them('hs' + t + i, hop(0.42, 0.02, 0.16, 0.01, 1), 0xffffff, { x: 0.35, y: 0.37, z: 0.3 - (i % 3) * 0.3, vien: false }); } }
  // ---- BÀN TAY đệm tròn, đồng hồ, GIÀY da
  for (const [t, b] of [['T', -1], ['P', 1]]) {
    R.khop('tay' + t).rotation.order = 'YZX'; R.them('tay' + t, cau(0.52, 0.27, 0.46), DA); for (const [a, l] of [[-0.75, 0.62], [-0.25, 0.8], [0.25, 0.8], [0.75, 0.62]]) R.them('tay' + t, nhong(0.13, l * 0.7, 8), DA, { x: Math.cos(a) * l * 0.75, z: Math.sin(a) * l * 0.95, ry: -a }).them('tay' + t, cau(0.24, 0.15, 0.23, 12, 8), KEM, { x: Math.cos(a) * (l + 0.3), z: Math.sin(a) * (l + 0.38), y: 0.02 });
    R.khop('giay' + t).rotation.order = 'YZX'; R.them('giay' + t, cau(0.78, 0.4, 0.44), 0x5a3a2c, { x: 0.25, y: 0.24 }).them('giay' + t, hop(1.5, 0.16, 0.86, 0.08, 2), 0x2c1d1a, { x: 0.22, y: 0.04 }).them('giay' + t, tru(0.42, 0.46, 0.34, 14), 0xe9e4f5, { x: -0.12, y: 0.52 }).them('giay' + t, nhong(0.05, 0.4, 6).rotateY(Math.PI / 2), 0xd9c4a4, { x: 0.32, y: 0.62, vien: false }).them('giay' + t, nhong(0.05, 0.34, 6).rotateY(Math.PI / 2), 0xd9c4a4, { x: 0.52, y: 0.58, vien: false });
  }
  R.khop('dongho'); R.them('dongho', vanh(0.36, 0.1, 18, 6).rotateY(Math.PI / 2), 0x4a4358).them('dongho', tru(0.28, 0.28, 0.14, 16), 0xf2f4ff, { y: 0.4, sang: 0.3 }).them('dongho', hop(0.2, 0.03, 0.05, 0.01, 1), DEN, { x: 0.07, y: 0.48, vien: false }).them('dongho', hop(0.05, 0.03, 0.17, 0.01, 1), DEN, { y: 0.48, z: 0.07, vien: false });
  // ---- VIỆC MỚI (pha 2): xấp hồ sơ buộc dây treo dưới bong bóng thông báo đỏ số 1
  for (let i = 0; i < 3; i++) { const v = 'viec' + i; R.khop(v); R.them(v, hop(2.3, 0.62, 1.8, 0.05, 1), 0xf4f1e6).them(v, hop(2.5, 0.14, 2, 0.05, 1), 0xf0a7c8, { y: 0.36 }).them(v, hop(2.5, 0.14, 2, 0.05, 1), 0xf0a7c8, { y: -0.36 }).them(v, hop(2.56, 0.94, 0.16, 0.04, 1), NAU, { z: -0.62, vien: false }).them(v, hop(0.16, 0.94, 2.06, 0.04, 1), NAU, { x: -0.86, vien: false });
    R.khop(v + 'b', v, 0, 0.4, 0); R.them(v + 'b', nhong(0.05, 1.3, 5).rotateZ(Math.PI / 2), 0xffffff, { x: -0.5, y: 0.75, vien: false }).them(v + 'b', cau(0.95, 0.95, 0.95, 18, 12), 0xff3355, { x: -0.5, y: 2.2, sang: 0.25 }); for (const [w, h, x, y, rz] of [[0.24, 0.98, 0.05, 0, 0], [0.36, 0.2, -0.14, 0.34, 0.7], [0.62, 0.2, 0.05, -0.46, 0]]) R.them(v + 'b', hop(w, h, 0.1, 0.04, 1).rotateZ(rz).translate(x, y, 0).rotateX(-0.945), 0xffffff, { x: -0.5, y: 2.2 + 0.77, z: 0.56, vien: false, sang: 0.5 }); }
  // ---- CHÓT ĐUÔI cuốn quai ly cà phê
  R.khop('chot'); R.them('chot', ong([[0.35, 0, 0], [-0.4, 0.05, 0], [-0.95, 0.25, 0.1], [-1.05, 0.72, 0.05], [-0.7, 0.85, 0], [-0.55, 0.55, -0.05]], 0.27, 0.1, 22, 8), DA); R.khop('ly', 'chot', -0.85, 0.62, 0); R.them('ly', vanh(0.34, 0.1, 20, 7), AO, { x: -0.28 }).them('ly', tru(0.66, 0.56, 1.15, 20), (x, y, z, c) => c.set(Math.abs(y - 0.12) < 0.14 ? CV : AO), { x: -1.02 }).them('ly', tru(0.56, 0.56, 0.05, 20), 0x4a2a1c, { x: -1.02, y: 0.57, vien: false });
  return mat;
}

/** Khớp gập hai đoạn: gốc h, đích f, dài l1 l2; gối gập lên và ra ngoài (ox, oz). Với quá tầm thì tay dài ra như cao su. */
function gap2(h, f, l1, l2, ox, oz, k) { const dx = f.x - h.x, dy = f.y - h.y, dz = f.z - h.z, d = Math.hypot(dx, dy, dz) || 0.01, a = d > l1 + l2 ? d * l1 / (l1 + l2) : clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), 0.1, l1), e = d > l1 + l2 ? 0.05 : Math.sqrt(Math.max(0.01, l1 * l1 - a * a)); k.x = h.x + dx / d * a + ox * e * 0.55; k.y = h.y + dy / d * a + e * 0.75; k.z = h.z + dz / d * a + oz * e * 0.55; return k; }

export default {
  pal: { da: DA, da2: DAM, bung: KEM, chan: DA }, body: { w: 1.02, h: 0.92, bung: 0.74 }, so: false, rim: 0x2f3040, vien: 0.1, don: { email: { color: 0xff4766 }, phim: { color: 0xff3355 } },
  paint(u, th, c) { c.setRGB(1, 1, 1); },
  legs: [{ node: 'vai', side: -1, l1: 1.7, l2: 1.6, r: 0.4, out: 2.15, fwd: 1.5, stride: 1.5, pha: 0.1, hy: 0.85 }, { node: 'vai', side: 1, l1: 1.7, l2: 1.6, r: 0.4, out: 2.15, fwd: 1.5, stride: 1.5, pha: 0.6, hy: 0.85 }, { node: 'hong', side: -1, l1: 1.5, l2: 1.5, r: 0.5, out: 2.1, fwd: -0.1, stride: 1.5, pha: 0.7, hy: 0.8 }, { node: 'hong', side: 1, l1: 1.5, l2: 1.5, r: 0.5, out: 2.1, fwd: -0.1, stride: 1.5, pha: 0.2, hy: 0.8 }],
  build({ view, grp, boss }) {
    const R = new Roi(grp), mat = dungRoi(R); R.xong({ vien: 0.085, rim: 0x2f3040, cuoi: /^bang/ }); const K = R.k, N = i => boss.sk.id[i];
    const be = (y, z) => 0.78 + 1.2 * Math.sqrt(Math.max(0.03, 1 - ((y + 0.12) / 0.8) ** 2 - (z / 1.42) ** 2)) + 0.03, mieng = new Mieng(K.dau, { be, y: -0.16, rong: 0.95, cao: 0.8, muc: 0.062 }), km = new KhuonMat(R, mat, mieng);
    const day = new DayMem([K.cv0, K.cv1, K.cv2, K.cv3, K.cv4], 0.62, { nang: 13, can: 2.6, day: 0.16 }), giay = new ToBay(grp, new THREE.PlaneGeometry(0.62, 0.84).rotateX(-Math.PI / 2), flat({ color: 0xfbfaf2, side: THREE.DoubleSide }), 70);
    // dáng: p là giá trị đang có, tiến dần về đích của động tác hiện tại
    const p = { ngua: 0.3, ngh: 0, xoay: 0, y: 0, x: 0, w: 1, h: 1, tY: 0, ng: 0, bang: 0, bong: 0, gT: 0, gP: 0, run: 0, rz: 0, lui: 0 }, dT = { x: 0, y: 0, z: 0 }, dP = { x: 0, y: 0, z: 0 }, hT = { x: 0, y: 0, z: 0, n: 0 }, hP = { x: 0, y: 0, z: 0, n: 0 }, kk = { x: 0, y: 0, z: 0 }; let tayDap = 1, ld = { x: 0, z: 0, vx: 0, vz: 0, ox: 0, oz: 0 }, t = 0, tung = 0, da = 0, hs = 1, moHoi = 0;
    nanDa(view, { tex: TEX(), phong(s, o) {
      const i = Math.floor(s), f = s - i, A = boss.sk.nodes[Math.min(9, i)], B = boss.sk.nodes[Math.min(9, i + 1)], e = Math.sin(Math.PI * f) ** 2, cg = ((A.st === 3 ? 0 : 1) + (B.st === 3 ? 0 : 1)) * 0.5; o.w = 1 - (0.03 + 0.11 * cg) * e; o.h = 1 - (0.02 + 0.08 * cg) * e;
      if (s < 1) { const q = lerp(0.62, 1, smooth(sat((s - 0.25) / 0.7))); o.w *= q; o.h *= q; } if (s < 2) o.y += p.y * (1 - s / 2); const g = sat(1 - Math.abs(s - 4) / 2.4); o.w *= 1 + 0.1 * g; const th = Math.sin(t * 2.3) * 0.018 * g; o.w *= lerp(1, p.w, g) + th; o.h *= lerp(1, p.h, smooth(sat(g * 1.6))) + th; o.y += p.tY * sat(1.4 - Math.abs(s - 4) / 4.5) - (1 - p.h) * 0.35 * g;
    } });
    // vật lạ trong bụng: bấm kim và cây bút bi
    const xv = xVat({ mau: 0xffe9b8 }), lung = new THREE.Group(); grp.add(lung); const mk = (g, x, y, z, rx, ry, rz) => { const m = new THREE.Mesh(g, xv); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.renderOrder = 7; lung.add(m); };
    mk(roundBox(1.35, 0.16, 0.36, 0.07), 0.1, -0.28, 0.25, 0, 0.5, 0); mk(roundBox(1.25, 0.2, 0.32, 0.09), 0.12, 0.05, 0.27, 0, 0.5, 0.24); mk(new THREE.CylinderGeometry(0.09, 0.09, 1.35, 10), -0.35, 0.05, -0.5, 0, 0.6, Math.PI / 2 - 0.3); mk(new THREE.ConeGeometry(0.09, 0.26, 10), -1.02, -0.16, -0.95, 0, 0.6, Math.PI / 2 + 0.3);

    const xepTay = (d, fw, y, la) => { d.x = fw; d.y = y; d.z = la; };
    function dien(dt) {
      const a = boss.anim, k = a.dur ? sat(a.t / a.dur) : 0, n = a.name, m = boss.mood, T = boss.sk.treat, khoi = T.filter(q => q.st === 3).length / T.length, lim = m === 'lim' || (boss.stunT > 0 && m !== 'phe' && m !== 'hien'), f = {}, q = { ngua: 0.3 - 0.05 * khoi, ngh: 0, xoay: 0, y: -0.18 + 0.3 * khoi, x: 0, w: 1, h: 1, tY: 0, ng: 0, bang: boss.phase >= 3 ? 1 : 0, bong: 0, gT: 0, gP: 0, run: 0, rz: 0, lui: 0 }; let nhanh = 10, nhay = true;
      // mặt nền: càng nhiều khớp khỏi càng dịu
      f.mo = 0.72 + 0.16 * khoi; f.may = lerp(-0.5, 0.05, khoi); f.xeo = lerp(-0.35, 0, khoi); f.cong = lerp(-0.42, 0.45, khoi); f.run = 0.55 * (1 - khoi) + boss.rage * 0.5; const g = angDiff(N('dau').ang, Math.atan2(boss.w.player.z - N('dau').z, boss.w.player.x - N('dau').x)); q.xoay = clamp(g * 0.55, -1.05, 1.05); f.nx = clamp((g - q.xoay) * 1.1, -0.9, 0.9); f.ny = -0.25;     // ngoái đầu tìm người đang bắn mình
      if (m === 'gian') { f.may = 0.8; f.xeo = 0.7; f.mo = 0.8; f.cong = -0.6; f.rang = 1; f.mom = 0.3; }
      if (boss.rage > 0.5) { q.run = boss.rage; f.mayY = 0.3; }
      switch (n) {
        case 'gophim': { q.ngua = -0.02; q.y = -0.42; q.x = 0.25; f.ny = -0.9; f.nx = 0; f.mo = 0.5; q.gT = q.gP = 1; f.cong = -0.1; f.run = 0; xepTay(dT, 3.2 + 0.25 * Math.sin(t * 7), 0.22 + 0.55 * Math.max(0, Math.sin(t * 26)), 1.75); xepTay(dP, 3.2 + 0.25 * Math.cos(t * 6), 0.22 + 0.55 * Math.max(0, Math.sin(t * 26 + 2.4)), 1.75); break; }
        case 'dapphim': { const c = smooth(sat(k * 1.6)), r = Math.sin(t * 55) * 0.1 * k; q.ngua = 0.42; q.ngh = -0.14 * tayDap; q['g' + (tayDap < 0 ? 'T' : 'P')] = 1; xepTay(tayDap < 0 ? dT : dP, lerp(2.4, 3.9, c), lerp(0.6, 4.4, c) + r, lerp(2.3, 3.2, c) + r); (tayDap < 0 ? hT : hP).n = -1.25; f.mo = 1; f.con = 0.7; f.may = 0.7; f.xeo = 0.4; f.rang = 1; f.mom = 0.35 + 0.1 * k; f.run = 0.8; q.tY = 0.2 * c; nhanh = 13; break; }
        case 'dapphim_ra': q.ngua = 0.05; q.y = -0.3; q['g' + (tayDap < 0 ? 'T' : 'P')] = 1; xepTay(tayDap < 0 ? dT : dP, 3.7, 0.2, 2.0); f.kin = 1; f.mom = 0.7; f.rang = 0.3; f.may = 0.9; q.tY = k < 0.5 ? 0.45 * Math.sin(k * TAU) : 0; q.w = 1.06; nhanh = 34; break;
        case 'lactay': { const d = tayDap < 0 ? dT : dP; q['g' + (tayDap < 0 ? 'T' : 'P')] = 1; xepTay(d, 4.6, 2.5 + 0.2 * Math.sin(t * 31), 1.9 + 0.5 * Math.sin(t * 23)); q.xoay = 0.45 * tayDap; q.ngua = 0.24; f.mom = 0.45 + 0.2 * Math.sin(t * 12); f.rong = 0.36; f.ma = 0.35; f.may = -1; f.mo = 0.55; f.nx = 0.3 * tayDap; nhanh = 16; break; }
        case 'phunmail': q.ngua = 0.35 + 0.5 * k; q.x = -0.35 * k; q.y = 0.15; f.ma = 1.1 * smooth(k); f.mo = 0.95; f.con = 0.55; f.rong = 0.3; f.mom = 0.05; f.may = -0.5; f.mayY = 0.7; q.w = 1 + 0.07 * k; break;
        case 'phunmail_ra': q.ngua = 0.12; q.x = 0.45; f.mom = 1.15; f.rong = 1.1; f.kin = 0.9; f.may = 0.5; nhanh = 30; break;
        case 'vungduoi': q.xoay = 0.55; q.ngh = 0.16; f.rang = 1; f.mom = 0.3; f.xeo = 0.5; f.may = 0.6; f.nx = 0.9; q.w = 1 - 0.05 * k; q.tY = -0.12 * k; break;
        case 'vungduoi_ra': q.xoay = -0.4; f.mom = 0.9; f.may = 0.7; f.xeo = 0.6; nhanh = 28; break;
        case 'runlung': q.tY = -0.35 + 0.16 * Math.sin(t * 38); q.ng = Math.sin(t * 19) * 0.3; f.mo = 0; f.kin = 0.7; f.rang = 1; f.mom = 0.32; f.run = 1; q.run = 1; nhanh = 30; break;
        case 'runlung_ra': q.tY = 0.6 * Math.sin(k * Math.PI); q.ngua = 0.5; f.mom = 0.9; f.may = 0.6; nhanh = 30; break;
        case 'lao': q.gT = 1; xepTay(dT, 4.2, 2.4 + 0.05 * Math.sin(t * 40), 0.95); hT.n = 0.9; q.xoay = -0.35; q.x = -0.3; f.mo = 1.15; f.con = 0.42; f.mayY = 1; f.may = -0.6; f.nx = -0.6; f.ny = -0.4; f.mom = 0.5 * k; f.rong = 0.6; q.lui = 1; nhanh = 18; break;
        case 'lao_ra': q.ngua = -0.05; q.x = 0.6; q.gT = q.gP = 1; xepTay(dT, 4.9, 0.5, 1.6); xepTay(dP, 4.9, 0.5, 1.6); f.mom = 1; f.rang = 0.45; f.kin = 1; f.may = 0.8; q.w = 0.9; q.h = 0.94; nhanh = 30; break;
        case 'thohonhen': q.ngua = 0.16 + 0.08 * Math.sin(t * 9); q.y = -0.55; q.tY = -0.3; f.mo = 0.42; f.may = -0.9; f.mom = 0.5 + 0.2 * Math.sin(t * 18); f.luoi = 1; f.rong = 0.8; q.w = 1.04 + 0.04 * Math.sin(t * 18); q.h = 0.93; break;
        case 'tatmay': q.gP = k < 0.75 ? 1 : 0; xepTay(dP, 4.4, lerp(1, 3.6, smooth(sat(k * 2))), 1.2); q.ngua = k < 0.6 ? 0.5 : 0.05; q.y = k < 0.6 ? 0.1 : -0.5; q.tY = k < 0.6 ? 0 : -0.35; f.mo = k < 0.6 ? 0.6 : 0.3; f.may = -0.9; f.cong = -0.5; nhanh = 6; break;
        case 'thodai': q.ngua = 0.34 + 0.2 * k; q.w = 1 + 0.17 * k; q.h = 1 + 0.16 * k; f.ma = 0.8 * k; f.mo = 0.3; f.may = -0.7; f.rong = 0.35; q.tY = 0.2 * k; break;
        case 'thodai_ra': q.ngua = 0.1; q.y = -0.4; q.w = 0.95; q.h = 0.84; f.mom = 0.75; f.rong = 0.42; f.mo = 0; f.may = -0.8; nhanh = 12; break;
        case 'gucdau': q.ngua = 0.22 - 0.5 * sat(k * 1.1) + 0.14 * Math.sin(k * 22) * (1 - k); q.y = -0.3 - 0.4 * k; f.mo = lerp(0.4, 0, k); f.cong = 0; f.rong = 0.5; f.mom = 0.25 * Math.sin(k * 3); nhay = false; break;
        case 'gucdau_ra': q.ngua = -0.42; q.y = -0.72; q.x = 0.2; q.ngh = 0.22; f.mo = 0; f.lech = 0.7; f.mom = 0.25; f.rong = 0.6; q.bong = 0.5 + 0.5 * Math.sin(t * 3); nhay = false; nhanh = 20; break;
        case 'dochong': q.rz = 0.3 * smooth(k); q.ngh = 0.3 * k; q.ng = -1.15 * k * k; f.mo = 1; f.con = 0.5; f.mayY = 0.8; f.may = -0.8; f.mom = 0.4 * k; f.nx = -0.9; break;
        case 'dochong_ra': q.rz = 0.15; q.ng = -1.5; f.mo = 1.1; f.con = 0.4; f.mom = 0.8; f.may = -1; nhanh = 16; break;
        case 'ngugat': q.ngua = 0.02 + 0.06 * Math.sin(t * 1.6); q.y = -0.5; f.mo = 0; f.cong = 0.1; f.rong = 0.6; f.mom = 0.18 + 0.12 * Math.sin(t * 1.6); q.bong = 0.45 + 0.55 * Math.sin(t * 1.6); f.luoi = 0.4; nhay = false; q.h = 0.95 + 0.03 * Math.sin(t * 1.6); nhanh = 6; break;
      }
      if (lim) { Object.assign(q, { ngua: 0.42 + 0.05 * Math.sin(t * 5), ngh: 0.26 * Math.sin(t * 1.7), xoay: 0.12 * Math.sin(t * 2.2), y: -0.62, x: 0.1, w: 1.16, h: 0.74, tY: -0.25, ng: 0.35 * Math.sin(t * 2), gT: 0, gP: 0, bong: 0, rz: 0 }); Object.assign(f, { mo: 0.16 + 0.1 * Math.sin(t * 4), kin: 0, ny: 1.6, nx: 0.35 * Math.sin(t * 1.7), xeo: -0.6, may: -0.75, mayY: 0.8, mom: 0.62 + 0.1 * Math.sin(t * 6), cong: 0.95, rong: 1.02, rang: 0, luoi: 1, run: 0, con: 0.85, ma: 0.1 }); nhay = false; nhanh = 14; }
      else if (m === 'phe') { Object.assign(q, { ngua: 0.34, ngh: 0.1 * Math.sin(t * 2), y: 0.05 + 0.08 * Math.sin(t * 4), w: 1.04, h: 0.95, tY: 0.05 * Math.sin(t * 4), bang: q.bang, gT: 0, gP: 0 }); Object.assign(f, { mo: 0, kin: 1, may: -0.3, mayY: 0.5, mom: 0.75, cong: 1, rong: 1.1, rang: 0.25, luoi: 0, run: 0, ma: 0.15 }); nhay = false; }
      else if (m === 'hien') { q.y = 0.22; q.ngua = 0.3; Object.assign(f, { mo: 0.9, may: -0.15, xeo: 0, mom: 0.3, cong: 0.9, rong: 0.95, run: 0 }); }
      for (const x in p) p[x] = damp(p[x], q[x], x === 'bang' ? 5 : nhanh, dt); km.update(dt, f, nhanh, nhay); da = lim ? 1 : 0; return { lim, k, n, khoi };
    }
    const datDau = (dt, S) => {
      const n = N('dau'), c = Math.cos(n.ang), s = Math.sin(n.ang), r = Math.sin(t * 47) * 0.05 * p.run, D = K.dau; D.position.set(n.x + c * (0.28 + p.x) - s * r, n.y + 0.12 + p.y, n.z + s * (0.28 + p.x) + c * r); D.rotation.set(p.ngh, -n.ang - p.xoay, p.ngua);
      for (const [x, z] of [['maT', 0.4], ['maP', 0.4]]) { const v = 0.86 + km.p.ma * 0.95; K[x].scale.set(v, v, v); } const lu = km.p.luoi; K.luoi.scale.setScalar(Math.max(0.001, lu)); K.luoi.rotation.set(0.25 * Math.sin(t * 5), 0.3 * Math.sin(t * 6.3) * da, -0.75 - 0.18 * Math.sin(t * 12)); K.bong.scale.setScalar(Math.max(0.001, p.bong)); K.bang.scale.setScalar(Math.max(0.001, p.bang)); K.toc.rotation.set(0.1 * Math.sin(t * 9) * p.run, 0, -0.1 + 0.05 * Math.sin(t * 2.4)); K.toc.scale.set(1, lerp(1, 0.72, p.bang), 1);
      K.kinh.position.set(0.02, boss.phase >= 3 ? -0.12 : -0.04 * (1 - S.khoi), 0); K.kinh.rotation.x = boss.phase >= 3 ? 0.12 : 0.05 * (1 - S.khoi);
      if ((S.n === 'thohonhen' || S.n === 'dapphim' || boss.rage > 0.6) && fx() && (moHoi -= dt) < 0) { moHoi = 0.16; const b = Math.random() < 0.5 ? -1 : 1; fx().hat({ x: n.x - s * b * 1.3, y: n.y + 1.7, z: n.z + c * b * 1.3, vx: -s * b * 3, vz: c * b * 3, vy: 4, grav: 14, life: 0.6, s0: 0.42, s1: 0.3, color: 0xbfe6ff, shape: HINH.giot }); }
    };
    const fx = () => view.fx || dung.fx;
    function datDo(dt, S) { // cổ áo, cà vạt, hồ sơ, chót đuôi
      const c2 = N('co2'), va = N('vai'), lu = N('lung'), giua = (B, a, b, u, dy) => { B.position.set(lerp(a.x, b.x, u), lerp(a.y, b.y, u) + dy, lerp(a.z, b.z, u)); truc(B, V.set(a.x - b.x, (a.y - b.y) * 0.5, a.z - b.z), UP); };
      giua(K.co, c2, va, 0.42, p.y * 0.2 + p.tY * 0.5); giua(K.dai, va, lu, 0.52, p.tY); K.dai.rotateX(p.rz); K.dai.scale.set(1, p.h * (1 + 0.02 * Math.sin(t * 2.3)), p.w);
      K.co.updateMatrix(); V.set(0.42, 0.66, 1.3).applyMatrix4(K.co.matrix); const lx = -Math.sin(va.ang), lz = Math.cos(va.ang), gio = S.n === 'lao_ra' ? 60 : 0;
      day.update(dt, V, (i, w) => { w.x += lx * 16 + Math.cos(va.ang) * (3 - gio) + Math.sin(t * 3 + i) * 1.5; w.z += lz * 16 + Math.sin(va.ang) * (3 - gio); w.y += 3 + gio * 0.3; }, [{ x: va.x, y: va.y, z: va.z, r: va.r * 1.12 }, { x: c2.x, y: c2.y, z: c2.z, r: c2.r * 1.1 }, { x: lu.x, y: lu.y, z: lu.z, r: lu.r * 1.12 }], V2.set(lx * 0.9, 1, lz * 0.9)); for (let i = 0; i < 5; i++) K['cv' + i].scale.setScalar(Math.max(0.001, 1 - p.bang));
      // chồng hồ sơ: lò xo theo gia tốc của lưng, càng lên cao càng lắc
      const ax = (lu.vx || 0) - ld.ox, az = (lu.vz || 0) - ld.oz; ld.ox = lu.vx || 0; ld.oz = lu.vz || 0; const h = Math.min(dt, 1 / 30), co = Math.cos(va.ang), si = Math.sin(va.ang), af = ax * co + az * si, al = -ax * si + az * co; ld.vx += (-ld.x * 70 - ld.vx * 5) * h - clamp(af, -4, 4) * 0.35; ld.vz += (-ld.z * 70 - ld.vz * 5) * h - clamp(al, -4, 4) * 0.35; ld.x = clamp(ld.x + ld.vx * h, -0.8, 0.8); ld.z = clamp(ld.z + ld.vz * h, -0.8, 0.8);
      const muc = boss.d.hoso ?? 1 - 0.8 * S.khoi; hs = damp(hs, S.n === 'dochong_ra' ? 0.12 : muc, 6, dt); for (const [q, n] of [['a', 9], ['b', 5]]) for (let i = 0; i < n; i++) { const B = K['hs' + q + i], u = (i + 1) / n, e = u * u, co2 = sat(hs * n - i + 0.15); B.scale.setScalar(Math.max(0.001, smooth(co2))); B.position.set(B.userData.lech * 0.7 + ld.x * e * 0.9, i * 0.38, B.userData.lech + ld.z * e * 0.9 + p.ng * e * 1.5 + 0.05 * Math.sin(t * 2 + i) * u); B.position.y -= Math.abs(p.ng) * e * 0.5; B.rotation.set(-(p.ng * u * 0.55 + ld.z * u * 0.4), B.userData.lech * 1.2, ld.x * u * 0.4); }
      const d4 = N('duoi4'), d3 = N('duoi3'); K.chot.position.set(d4.x, d4.y + 0.05, d4.z); truc(K.chot, V.set(d3.x - d4.x, 0.12, d3.z - d4.z), UP); K.ly.rotation.set(clamp((d4.vx * -Math.sin(d4.ang) + d4.vz * Math.cos(d4.ang)) * 0.05, -0.7, 0.7), 0, 0.08 * Math.sin(t * 3)); lung.position.set(lu.x, lu.y, lu.z); lung.rotation.y = -lu.ang;
    }
    function veChan(dt, S) { // bỏ hình chân mặc định, vẽ lại có tay áo xắn, quần tây, giày
      const D = view.limbs, L = view.legs; D.begin();
      for (let i = 0; i < 4; i++) {
        const g = L[i]; if (!g.h) continue; const n = boss.sk.id[g.node], c = Math.cos(n.ang), s = Math.sin(n.ang), b = g.side, ox = -s * b, oz = c * b, H = { x: g.h.x, y: g.h.y + p.tY * 0.7, z: g.h.z }, truoc = i < 2, t2 = b < 0 ? 'T' : 'P'; let F = { x: g.f.x, y: g.f.y, z: g.f.z };
        if (truoc) { // tay: hòa giữa chỗ đang chống và chỗ động tác muốn
          const d = b < 0 ? dT : dP, w = p['g' + t2], hh = b < 0 ? hT : hP, tx = n.x + c * d.x + ox * d.z, tz = n.z + s * d.x + oz * d.z; hh.x = damp(hh.x || tx, tx, 26, dt); hh.y = damp(hh.y, d.y, 26, dt); hh.z = damp(hh.z || tz, tz, 26, dt); const e = smooth(sat(w)); F.x = lerp(F.x, hh.x, e); F.y = lerp(F.y, hh.y, e); F.z = lerp(F.z, hh.z, e); hh.n = damp(hh.n, 0, 4, dt);
          gap2(H, F, g.l1, g.l2, ox, oz, kk); D.cap(H.x, H.y, H.z, kk.x, kk.y, kk.z, 0.48, AO); const u = 0.28, mx = lerp(kk.x, F.x, u), my = lerp(kk.y, F.y, u), mz = lerp(kk.z, F.z, u); D.cap(kk.x, kk.y, kk.z, mx, my, mz, 0.42, AO); D.cap(mx, my, mz, F.x, F.y + 0.1, F.z, 0.3, DA);
          const B = K['tay' + t2]; B.scale.setScalar(1 + 0.5 * smooth(sat((F.y - 1.2) / 2.4))); B.position.set(F.x, F.y + 0.05, F.z); B.rotation.set(0, -n.ang - b * 0.25 * (1 - e), hh.n * e + (F.y > 0.6 ? -0.25 : 0)); if (b < 0) { const q = K.dongho; q.position.set(lerp(mx, F.x, 0.62), lerp(my, F.y + 0.1, 0.62), lerp(mz, F.z, 0.62)); truc(q, V.set(F.x - mx, F.y - my, F.z - mz), UP); }
        } else { // chân sau; lúc lịm vì sướng thì một chân đạp liên hồi như chó được gãi
          if (S.lim && b > 0) { const r = Math.sin(t * 44); F.x += c * (0.35 * r) + ox * 0.5; F.z += s * (0.35 * r) + oz * 0.5; F.y = 0.7 + 0.45 * r; } gap2(H, F, g.l1, g.l2, ox, oz, kk); D.cap(H.x, H.y, H.z, kk.x, kk.y, kk.z, 0.62, KAKI); D.cap(kk.x, kk.y, kk.z, F.x, F.y + 0.35, F.z, 0.44, KAKI); const B = K['giay' + t2]; B.position.set(F.x, F.y - 0.12, F.z); B.rotation.set(0, -n.ang - b * 0.35, S.lim && b > 0 ? 0.4 : 0);
        }
        g.h = H; g.k = { ...kk }; g.f = F;
      }
    }
    // nhãn trên bìa và vòng đỏ khép dần quanh khớp sắp bị rơi trúng
    const nhan = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95).rotateX(-Math.PI / 2), flat({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.visible = false; grp.add(m); return m; }), khoNhan = {}, vongR = new THREE.RingGeometry(0.86, 1, 36).rotateX(-Math.PI / 2), vong = [0, 1, 2].map(() => { const m = new THREE.Mesh(vongR, flat({ color: 0xff3355, transparent: true, depthTest: false, depthWrite: false })); m.renderOrder = 3; m.visible = false; grp.add(m); return m; }), rung = {};
    const layNhan = c => khoNhan[c] ||= canvasTex(256, 128, g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(6, 14, 244, 100, 14); g.fill(); g.fillStyle = '#3a2f55'; g.textAlign = 'center'; g.textBaseline = 'middle'; let co = 58; do { g.font = `700 ${co}px "Baloo 2", sans-serif`; co -= 4; } while (g.measureText(c).width > 226 && co > 20); g.fillText(c, 128, 68); });
    function datViec(dt) {
      const L = boss.w.targets.filter(q => q.kind === 'viec');
      for (let i = 0; i < 3; i++) {
        const q = L[i], B = K['viec' + i]; nhan[i].visible = vong[i].visible = !!q; if (!q) { B.scale.setScalar(0.001); continue; }
        const k = q.hp / q.max, u = sat(q.t / q.dur), r = rung[q.id] = damp(rung[q.id] || 0, 0, 7, dt), s = (0.72 + 0.28 * k) * lerp(0.3, 1, sat(q.t * 5)), lac = Math.sin(t * 3 + i * 2) * 0.16 + r * Math.sin(t * 60) * 0.3; B.position.set(q.x + Math.sin(t * 2.2 + i) * 0.3 * (1 - u), q.y + 0.4, q.z); B.rotation.set(lac * 0.7, 0.1 * Math.sin(t * 1.7 + i), lac + (1 - k) * 0.4); B.scale.setScalar(s); K['viec' + i + 'b'].scale.setScalar(1 + 0.08 * Math.sin(t * 9)); B.updateMatrixWorld(true);
        const n = nhan[i], tx = layNhan(q.chu || 'gấp!'); if (n.material.map !== tx) { n.material.map = tx; n.material.needsUpdate = true; } V.set(0.2, 0.54, 0.16).applyMatrix4(B.matrixWorld); n.position.copy(V); n.quaternion.copy(B.quaternion); n.scale.setScalar(s); const N0 = boss.sk.nodes[q.node], v = vong[i]; v.position.set(N0.x, N0.y + N0.r * 0.95, N0.z); v.scale.setScalar(lerp(3.6, 1.15, u) * (1 + 0.04 * Math.sin(t * 22))); v.material.opacity = 0.45 + 0.5 * u;
      }
    }
    const xoGiay = (n, sl, m = 1) => { for (let i = 0; i < sl; i++) { const a = Math.random() * TAU, z = Math.random() < 0.65 ? -2.4 : 2.3, c = Math.cos(n.ang), s = Math.sin(n.ang), y = 2 + hs * 2.6 * Math.random(); giay.tung(n.x - s * z, y + 1, n.z + c * z, Math.cos(a) * 4 * m, 3 + Math.random() * 5 * m, Math.sin(a) * 4 * m); } };
    return {
      update(dt) { t += dt; const S = dien(dt); R.gon = boss.phase < 3 && p.bang < 0.01; datDau(dt, S); datDo(dt, S); veChan(dt, S); datViec(dt); giay.update(dt); },
      on(e) {
        const lu = N('lung');
        if (e.type === 'soft') { tung += e.amt; ld.vx += (Math.random() - 0.5) * 1.2; ld.vz += (Math.random() - 0.5) * 1.2; if (tung > 34) { tung = 0; if (hs > 0.15) xoGiay(lu, 1); } }
        else if (e.type === 'ripe') xoGiay(lu, 3); else if (e.type === 'crackHit') { ld.vx += (Math.random() - 0.5) * 7; ld.vz += (Math.random() - 0.5) * 7; xoGiay(lu, e.last ? 12 : 4, 1.3); }
        else if (e.type === 'viecTrung') { rung[e.id] = 1; giay.tung(e.x, e.y + 0.5, e.z, (Math.random() - 0.5) * 7, 4, (Math.random() - 0.5) * 7); }
        else if (e.type === 'viecVo') { for (let i = 0; i < 14; i++) { const a = Math.random() * TAU; giay.tung(e.x, e.y + 0.5, e.z, Math.cos(a) * 7, 2 + Math.random() * 5, Math.sin(a) * 7); } fx()?.text('RẸT', e.x, e.y + 1.4, e.z, { size: 1.6, color: '#ffffff', dur: 0.6 }); }
        else if (e.type === 'viecRoi') { ld.vx += 5; ld.vz += 4; hs = Math.min(1.2, hs + 0.25); xoGiay(boss.sk.nodes[e.node], 4); fx()?.text('BỊCH', e.x, 4, e.z, { size: 1.6, color: '#ff3355', dur: 0.7 }); }
        else if (e.type === 'act') { if (e.name === 'dapphim') { const q = boss.w.player, n = N('vai'); tayDap = -Math.sin(n.ang) * (q.x - n.x) + Math.cos(n.ang) * (q.z - n.z) < 0 ? -1 : 1; } else if (e.name === 'runlung_ra' || e.name === 'dochong_ra') xoGiay(lu, 16, 1.6); }
      },
      dispose() { R.dispose(); for (const c in khoNhan) khoNhan[c].dispose(); },
    };
  },
};
