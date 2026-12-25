// Chị Im Lặng: rắn men sứ trắng hoa lam, búi tóc cài trâm, chuỗi ngọc trai, môi lúc nào cũng mím. (Studio Đỏ - họa sĩ giữ)
// Ý: đẹp và lạnh như món đồ bày trên bàn, ai cũng khen mà không ai hỏi. Khớp nào khỏi thì bông hoa lam chỗ đó mới lộ ra; pha 3 lớp men rạn.
import { THREE, canvasTex, xVat, MAU } from '../toon.js';
import { Roi, KhuonMat, Mieng, gapMat, nanDa, truc, dung, cau, nhong, non, tru, vanh, ong, tam, hop, napChu } from '../roi.js';
import { HINH } from '../fx.js';
import { sat, lerp, damp, clamp, smooth, angDiff, TAU } from '../../core/math.js';

const SU = 0xf5f3ee, LAM = 0x2b4fae, NHAT = 0xdfe6f2, MOI = 0xb0386a, TOC = 0x232a4a, HONG = 0xf2b3c6, BAC = 0xc9d2e4, NGOC = 0xfbf7f0, CUC = 0x97337f, CUC2 = 0x6f2362;
const V = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), C2 = new THREE.Color();

/** Hoa văn lam trên men trắng, lặp mỗi hai khớp; bông hoa nằm đúng chỗ khớp. ran: thêm vết rạn. */
const MEN = ran => { const t = canvasTex(512, 1024, (g, W, H) => {
  const L = '#2b4fae', Y = v => (1 - v) * H; g.fillStyle = '#f7f5f0'; g.fillRect(0, 0, W, H); g.fillStyle = '#dde5f3'; g.fillRect(0, Y(0.93), W, Y(0.57) - Y(0.93)); g.strokeStyle = '#a9bbde'; g.lineWidth = 5; for (let x = 32; x < W; x += 64) { g.beginPath(); g.moveTo(x, Y(0.93)); g.lineTo(x, Y(0.57)); g.stroke(); }
  g.lineCap = 'round'; for (const v of [0.005, 0.495]) { const y = v < 0.1 ? Y(v) : Y(v), d = v < 0.1 ? -1 : 1; g.fillStyle = L; g.fillRect(0, y - 26, W, 9); g.fillRect(0, y + 17, W, 9); g.lineWidth = 7; g.strokeStyle = L; for (let x = 0; x < W; x += 64) { g.beginPath(); g.arc(x + 32, y + d * 14, 21, d > 0 ? Math.PI : 0, d > 0 ? 0 : Math.PI); g.stroke(); } }
  const hoa = x => { const y = Y(0.25); g.save(); g.translate(x, y); g.fillStyle = L; for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); g.beginPath(); g.ellipse(0, -72, 17, 34, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = '#7f9ddb'; for (let i = 0; i < 12; i++) { g.save(); g.rotate((i + 0.5) * TAU / 12); g.beginPath(); g.ellipse(0, -44, 9, 20, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = L; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.fill(); g.fillStyle = '#f7f5f0'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(Math.cos(i * TAU / 6) * 12, Math.sin(i * TAU / 6) * 12, 4.5, 0, TAU); g.fill(); } g.strokeStyle = L; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 116, 0, TAU); g.stroke(); g.restore(); };
  for (const x of [0, 256, 512]) hoa(x);
  for (const x0 of [0, 256]) for (const d of [-1, 1]) { g.strokeStyle = L; g.lineWidth = 8; g.beginPath(); g.moveTo(x0 + 96, Y(0.25) + d * 92); g.bezierCurveTo(x0 + 112, Y(0.25) + d * 176, x0 + 150, Y(0.25) + d * 176, x0 + 166, Y(0.25) + d * 92); g.stroke(); g.fillStyle = L; for (const [a, b, r] of [[128, 176, 0], [100, 150, 0.9], [156, 150, -0.9], [128, 60, 0], [128, 118, 0]]) { g.beginPath(); g.ellipse(x0 + a, Y(0.25) + d * b, 9, b > 100 ? 21 : 14, r * d, 0, TAU); g.fill(); } g.beginPath(); g.arc(x0 + 128, Y(0.25) + d * 20, 7, 0, TAU); g.fill(); }
  if (ran) { g.strokeStyle = '#5a6488'; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 20; i++) { let x = r() * W, y = H * 0.46 + r() * H * 0.54, a = r() * TAU; g.lineWidth = 3 + r() * 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { a += (r() - 0.5) * 1.7; x += Math.cos(a) * 32; y += Math.sin(a) * 32; g.lineTo(x, y); } g.stroke(); } }
}); t.wrapS = THREE.RepeatWrapping; t.repeat.set(17 / 2, 1); return t; };

function dungRoi(R) {
  const da = (x, y, z, c) => { c.set(SU).lerp(C2.set(NHAT), smooth(sat((-y - 0.15) * 3))); };
  R.khop('dau').rotation.order = 'YZX'; R.them('dau', cau(1.2, 0.86, 1.2, 24, 16), da, { y: 0.1, x: -0.02 }).them('dau', cau(1.16, 0.62, 0.9, 22, 15), da, { x: 0.8, y: -0.08 });
  for (const b of [-1, 1]) { const t = b < 0 ? 'T' : 'P'; R.khop('ma' + t, 'dau', 0.5, -0.16, b * 0.78); R.them('ma' + t, cau(0.5, 0.42, 0.44, 14, 11), (x, y, z, c) => { c.set(SU).lerp(C2.set(HONG), smooth(sat(1.35 - Math.hypot(x - 0.24, y - 0.12, (z * b - 0.24)) * 2.4)) * 0.95); }); R.them('dau', cau(0.05, 0.035, 0.08, 8, 6), LAM, { x: 1.9, y: 0.1, z: b * 0.19, vien: false }); }
  R.them('dau', cau(0.05, 0.05, 0.05, 8, 6), TOC, { x: 1.62, y: -0.02, z: 0.6, vien: false });                 // nốt ruồi duyên
  for (const [x, z, s] of [[0.98, 0, 1], [0.72, -0.17, 0.72], [0.72, 0.17, 0.72]]) R.them('dau', cau(0.2, 0.05, 0.075, 10, 6), LAM, { x, z, y: x > 0.9 ? 0.525 : 0.66, s, rz: x > 0.9 ? -0.3 : -0.25, ry: z * 2, vien: false });   // cánh hoa trên trán
  const mat = [-1, 1].map(b => gapMat(R, 'mat' + (b < 0 ? 'T' : 'P'), 'dau', { x: 0.58, y: 0.38, z: b * 0.62, r: 0.54, ben: b, da: LAM, da2: SU, iris: 0x8a7bd0, xoay: 0.42, ngua: 0.42, conTo: 0.4, may: TOC, mayDai: 1.0, mayDay: 0.085, mayY: 1.2, mayX: 0.62 }));
  for (const b of [-1, 1]) { const t = 'mat' + (b < 0 ? 'T' : 'P'); R.them(t + '_duoi', cau(0.01, 0.01, 0.01, 4, 3), SU, { vien: false }); for (const [a, l] of [[0.75, 0.34], [1.05, 0.4], [1.35, 0.36]]) R.them(t + '_tren', non(0.045, l, 5).rotateX(b * Math.PI / 2), 0x1d1622, { x: Math.cos(a) * 0.55, z: b * Math.sin(a) * 0.55, y: 0.02, ry: b * (Math.PI / 2 - a) * 0.8, rx: -b * 0.35, vien: false }); }
  // tóc: mũ tóc rẽ ngôi, hai lọn ôm má, búi và trâm
  R.them('dau', cau(1.12, 0.78, 1.3, 24, 14), TOC, { x: -0.42, y: 0.3 }); for (const b of [-1, 1]) R.them('dau', cau(0.72, 0.26, 0.42, 16, 10), TOC, { x: 0.12, y: 0.74, z: b * 0.52, ry: b * 0.5, rz: -0.28, rx: b * 0.45 }).them('dau', ong([[0.1, 0.5, b * 1.12], [0.35, -0.05, b * 1.24], [0.2, -0.5, b * 1.16]], 0.2, 0.05, 12, 8), TOC);
  R.khop('bui', 'dau', -0.98, 0.98, 0); R.them('bui', cau(0.62, 0.52, 0.62, 18, 12), TOC).them('bui', vanh(0.42, 0.045, 24, 6).rotateX(1.2), 0x4a5690, { y: 0.16, vien: false }).them('bui', vanh(0.24, 0.04, 20, 6).rotateX(1.2), 0x4a5690, { y: 0.34, x: 0.06, vien: false });
  R.khop('tram', 'bui', 0, 0.12, 0); R.them('tram', nhong(0.06, 2.0, 8).rotateY(Math.PI / 2), BAC, { rx: 0.2 }).them('tram', cau(0.2, 0.2, 0.2, 12, 9), NGOC, { z: 1.16, y: -0.23 }).them('tram', cau(0.11, 0.11, 0.11, 10, 7), NGOC, { z: 1.2, y: -0.55 }).them('tram', cau(0.09, 0.13, 0.09, 10, 7), LAM, { z: 1.2, y: -0.8 });
  R.khop('xoa', 'dau', -0.5, 0.35, 0); for (const b of [-1, 1]) for (const [x, l, w] of [[0.25, 1.9, 0.24], [-0.25, 2.2, 0.28], [-0.7, 2.0, 0.26]]) R.them('xoa', ong([[x, 0.25, b * 0.9], [x - 0.15, -0.35, b * 1.35], [x - 0.35, -1.0, b * 1.5], [x - 0.65, -l * 0.62, b * (1.35 + w)]], w, 0.05, 16, 8), TOC);
  for (const b of [-1, 1]) R.them('dau', cau(0.14, 0.14, 0.14, 12, 9), NGOC, { x: -0.02, y: -0.42, z: b * 1.18 });
  R.khop('luoi', 'dau', 1.82, -0.3, 0); R.them('luoi', ong([[0, 0, 0], [0.5, 0.03, 0], [0.95, -0.1, 0]], 0.13, 0.1, 12, 7), 0xe0709a); for (const b of [-1, 1]) R.them('luoi', ong([[0.9, -0.08, 0], [1.15, -0.12, b * 0.1], [1.4, -0.02, b * 0.22]], 0.085, 0.03, 8, 6), 0xe0709a);
  for (const b of [-1, 1]) { const t = b < 0 ? 'T' : 'P'; R.khop('le' + t, 'dau', 1.05, 0.02, b * 0.68); R.them('le' + t, cau(0.12, 0.34, 0.11, 10, 8), 0xa9dcff, { rz: 0.5, y: -0.05, vien: false, sang: 0.35 }).them('le' + t, cau(0.15, 0.17, 0.15, 10, 8), 0xa9dcff, { x: 0.08, y: -0.36, vien: false, sang: 0.35 }); }
  // chuỗi ngọc trai, nơ ở chót đuôi
  R.khop('co'); for (let i = 0; i < 17; i++) { const a = (i / 17) * TAU; R.them('co', cau(0.17, 0.17, 0.17, 10, 8), NGOC, { y: Math.sin(a) * 0.98, z: Math.cos(a) * 1.04 }); }
  R.khop('chot'); R.them('chot', cau(0.2, 0.17, 0.2), LAM, { y: 0.3 }); for (const b of [-1, 1]) R.them('chot', tam([[0, 0], [0.5, 0.34], [0.86, 0.26], [0.86, -0.26], [0.5, -0.34]], 0.12, 0.05, true).rotateX(Math.PI / 2), LAM, { y: 0.34, ry: b * Math.PI / 2, rz: 0.12 });
  // cục tức: cái mặt dùng chung, quả cầu tím khi văng ra, quả cầu hiền ở pha 3
  R.khop('cuc').rotation.order = 'YZX'; const tim = (x, y, z, c) => c.set(CUC).lerp(C2.set(CUC2), smooth(sat(-y * 1.2 + 0.2))); R.khop('cucB', 'cuc'); R.them('cucB', cau(0.98, 0.98, 0.98, 24, 17), tim); for (const [x, y, z] of [[-0.5, 0.75, 0.45], [-0.3, 0.8, -0.5], [-0.8, 0.1, 0.6]]) R.them('cucB', cau(0.24, 0.2, 0.24, 10, 8), CUC2, { x, y, z, vien: false }); R.khop('cucH', 'cuc'); R.them('cucH', cau(0.97, 0.97, 0.97, 22, 15), (x, y, z, c) => c.set(0xe3b4e2).lerp(C2.set(HONG), smooth(sat(1 - Math.hypot(x - 0.7, y + 0.12, Math.abs(z) - 0.55) * 2.6)))).them('cucH', ong([[0, 0.94, 0], [0.05, 1.2, 0.05], [0.2, 1.32, 0.05]], 0.07, 0.05, 8, 6), CUC2);
  R.khop('mt'); for (const x of [-0.55, 0.35]) R.them('mt', tam([[-0.5, -0.62], [0.05, -0.62], [0.75, 0], [0.05, 0.62], [-0.5, 0.62], [0.2, 0]], 0.26, 0.05).rotateX(Math.PI / 2), MAU.chin, { x, sang: 0.35 });                 // mũi tên: đạp khớp này là đẩy được cục tức
  const matC = [-1, 1].map(b => gapMat(R, 'mc' + (b < 0 ? 'T' : 'P'), 'cuc', { x: 0.66, y: 0.26, z: b * 0.36, r: 0.33, ben: b, da: CUC2, xoay: 0.4, ngua: 0.3, conTo: 0.42, mayDai: 1.0, mayDay: 0.2, mayY: 1.05, mayX: 0.8 }));
  return { mat, matC };
}

export default {
  pal: { da: SU, da2: SU, bung: NHAT, chan: SU }, body: { w: 1.04, h: 0.96, bung: 0.76 }, so: false, rim: 0x3a4666, vien: 0.09, suon: 9, don: {},
  paint(u, th, c) { c.setRGB(1, 1, 1); },
  build({ view, grp, boss }) {
    const R = new Roi(grp), { mat, matC } = dungRoi(R); R.xong({ vien: 0.08, rim: 0x3a4666 }); const K = R.k, N = boss.sk.nodes, dauN = boss.sk.id.dau, chotN = boss.sk.id.chot;
    const mieng = new Mieng(K.dau, { be: (y, z) => 0.8 + 1.16 * Math.sqrt(Math.max(0.03, 1 - ((y + 0.08) / 0.62) ** 2 - (z / 0.9) ** 2)) + 0.03, y: -0.16, rong: 0.5, cao: 0.62, muc: 0.085, moi: MOI }), km = new KhuonMat(R, mat, mieng);
    const miengC = new Mieng(K.cuc, { be: (y, z) => 0.99 * Math.sqrt(Math.max(0.05, 1 - y * y - z * z)) + 0.02, y: -0.28, rong: 0.42, cao: 0.42, muc: 0.05 }), kc = new KhuonMat(R, matC, miengC);
    const men = MEN(false), menRan = MEN(true), da = view.skins[0], col = da.g.attributes.color; col.setUsage(THREE.DynamicDrawUsage); const p = { ngua: 0.3, ngh: 0, xoay: 0, y: 0.5, w: 1, h: 1, bui: 0, tam: 0, xoa: 0, le: 0, song: 0 }; let t = 0, giot = 0, khoiT = 0, ran = false, kC = 1;
    nanDa(view, { tex: men, phong(s, o) {
      const f = s - Math.floor(s), A = N[Math.min(17, Math.floor(s))], B = N[Math.min(17, Math.floor(s) + 1)], e = Math.sin(Math.PI * f) ** 2, cg = ((A.st === 3 ? 0 : 1) + (B.st === 3 ? 0 : 1)) * 0.5; o.w = 1 - 0.1 * cg * e; o.h = 1 - 0.07 * cg * e;
      if (s < 0.8) { const q = lerp(0.55, 1, smooth(sat((s - 0.15) / 0.6))); o.w *= q; o.h *= q; } if (s < 3.6) o.y += p.y * (1 - s / 3.6) ** 2; const th = Math.sin(t * 2.2 - s * 0.5) * 0.022; o.w *= p.w + th; o.h *= p.h + th; o.y += p.song * (0.5 + 0.5 * Math.sin(t * 7 - s * 0.9)) * 0.55 * sat(s / 2);
    } });
    // chữ EM MỆT nằm dọc trong bụng, chỉ thấy khi X-quang
    const chuM = ['E', 'M', 'M', 'Ệ', 'T'].map(c => { const tx = canvasTex(256, 256, g => ve(g, c)); napChu().then(() => { ve(tx.image.getContext('2d'), c); tx.needsUpdate = true; }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2 + 0.45), xVat({ mau: 0xfff2d8, map: tx })); m.renderOrder = 7; grp.add(m); return m; });
    function ve(g, c) { g.clearRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.font = '400 180px "Dela Gothic One", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 128, 142); }
    const fx = () => view.fx || dung.fx;

    function dien(dt) {
      const a = boss.anim, k = a.dur ? sat(a.t / a.dur) : 0, n = a.name, m = boss.mood, T = boss.sk.treat, khoi = T.filter(q => q.st === 3).length / T.length, lim = m === 'lim' || (boss.stunT > 0 && m !== 'phe' && m !== 'hien'), f = {}, p3 = boss.phase >= 3, w = boss.w, g = angDiff(dauN.ang, Math.atan2(w.player.z - dauN.z, w.player.x - dauN.x)), cam = angDiff(dauN.ang, Math.PI / 2), ne = g > 0 ? -1 : 1;
      // nền: mí sụp, môi mím, mắt nhìn đi chỗ khác. Càng khỏi càng dịu; pha 3 mới chịu nhìn thẳng vào mình
      const q = { ngua: 0.3, ngh: 0, xoay: clamp(cam * 0.35, -0.8, 0.8), y: 0.75, w: 1, h: 1, bui: 0, tam: 0, xoa: p3 ? 1 : 0, le: p3 ? 0.8 : 0, song: 0 }; let nhanh = 9, nhay = true;
      f.mo = lerp(0.56, 0.8, khoi); f.may = lerp(-0.25, 0, khoi); f.mayY = 0.1; f.xeo = lerp(0.15, 0, khoi); f.cong = lerp(-0.35, 0.35, khoi); f.rong = lerp(0.8, 1.05, khoi); f.mom = 0.05; f.run = 0.35 * (1 - khoi) + boss.rage * 0.7; f.nx = p3 ? clamp((g - q.xoay) * 1.2, -0.9, 0.9) : 0.75 * ne; f.ny = -0.2;
      if (boss.rage > 0.5) { f.ma = 0.5 * boss.rage; f.may = 0.4; }
      if (p3) { f.may = -0.9; f.mo = 0.86; f.cong = -0.3; }
      switch (n) {
        case 'noi': q.y = 1.5; q.xoay = 0.9 * ne; q.ngua = 0.45; f.mo = 0.35; f.mom = 0.16; f.mayY = 0.6; break;
        case 'noi_ra': q.y = 1.4; q.xoay = 0.7 * ne; f.mo = 0.3; f.mom = 0.55; f.rong = 0.75; nhanh = 24; break;
        case 'cuoi': q.y = 1.2; q.xoay = clamp(g, -1, 1); f.cong = 0.95; f.rong = 1.35; f.mom = 0.32; f.rang = 0.95; f.moP = -0.45 + 0.25 * Math.sin(t * 43); f.mo = 0.75; f.may = 0.25; f.nx = 0; break;
        case 'cuoi_ra': q.y = 1.2; q.xoay = clamp(g, -1, 1); f.cong = 1; f.rong = 1.5; f.mom = 0.5; f.rang = 0.9; f.moP = -0.5; f.nx = 0; nhanh = 22; break;
        case 'tuyanh': q.y = 2.0; q.ngua = 0.72; f.mo = 0; f.mayY = 0.9; f.cong = -0.15; f.rong = 0.7; nhay = false; break;
        case 'tuyanh_ra': q.y = 1.9; q.ngua = 0.5; q.xoay = 1.2 * ne; q.ngh = -0.2 * ne; f.mo = 0; f.mayY = 0.6; f.mom = 0.4; f.rong = 0.6; nhay = false; nhanh = 24; break;
        case 'u': q.y = 2.5; q.ngua = 0.15; q.xoay = clamp(g, -1.1, 1.1); f.mo = 0.42; f.xeo = 0.8; f.may = 0.75; f.nx = 0; f.con = 0.7; f.cong = -0.1; f.rong = 0.7; f.run = 0; nhay = false; break;
        case 'u_ra': q.y = 1.1; q.ngua = -0.35; q.xoay = clamp(g, -1.1, 1.1); f.mo = 0.2; f.mom = 0.5; f.rong = 0.55; f.may = 0.8; nhanh = 32; break;
        case 'nguyt': q.y = 1.4; q.ngh = -0.3 * ne; q.xoay = 0.25 * ne; f.mo = 0.45; f.nx = -1.1 * ne; f.ny = 0; f.xeo = 0.7; f.may = 0.9; f.con = 0.75; f.rong = 0.65; nhay = false; break;
        case 'nguyt_ra': q.y = 1.4; q.ngh = 0.2 * ne; f.nx = lerp(-1.1, 1.1, k) * ne; f.mo = 0.5; f.xeo = 0.9; f.may = 1; nhanh = 26; nhay = false; break;
        case 'danchen': q.y = 1.3; q.xoay = 1.0 * ne; f.may = 0.8; f.xeo = 0.6; f.ma = 0.5 + 0.4 * k; f.rong = 0.55; f.mo = 0.65; break;
        case 'danchen_ra': q.y = 0.7; q.ngua = 0; f.kin = 0.4; f.mo = 0; f.may = 1; f.rong = 0.6; f.ma = 0.9; nhanh = 26; break;
        case 'quay': q.y = 0.9; q.ngua = 0.2; f.mo = 0.5; f.xeo = 0.4; f.nx = clamp(g, -1, 1); break;
        case 'siet': q.w = 0.9 - 0.04 * Math.sin(t * 24); q.h = 1.07; f.mo = 0; f.kin = 0.35; f.ma = 0.9; f.rong = 0.5; f.may = 0.8; f.run = 1; nhay = false; break;
        case 'siet_ra': q.w = 1.12; q.h = 0.9; f.mom = 0.5; f.rong = 0.8; f.mo = 0.3; nhanh = 22; break;
        case 'bodi': q.y = 1.8; q.ngua = 0.55; q.xoay = 0.7 * ne; f.mo = 0; f.mayY = 0.7; f.cong = -0.5; nhay = false; break;
        case 'bodi_ra': q.y = 0.3; q.ngua = 0.02; f.mo = 0; f.cong = -0.7; f.may = -0.7; q.le = 0.7; q.w = 0.93; nhanh = 20; nhay = false; break;
        case 'nghen': q.y = 1.7; q.ngua = 0.35 + 0.2 * Math.sin(t * 16); f.mo = 1.1; f.con = 0.55; f.mayY = 1; f.may = -0.6; f.ma = 1.35; f.rong = 0.45; f.run = 1; nhanh = 16; break;
        case 'ho': { const c = Math.max(0, Math.sin(t * 15)); q.y = 0.5 - 0.6 * c; q.ngua = 0.25 - 0.55 * c; f.mom = 0.35 + 0.95 * c; f.rong = 1.15; f.mo = 0; f.kin = 0.6; f.may = -0.8; q.bui = 0.35 * c; f.luoi = c; q.le = 0.5; nhanh = 26; nhay = false; break; }
        case 'nuotlai': q.y = 0.6; q.ngua = 0.2; q.xoay = clamp(angDiff(dauN.ang, Math.atan2(boss.d.cuc.z - dauN.z, boss.d.cuc.x - dauN.x)), -1, 1); f.mom = 1.4 * (1 - k); f.rong = 1.2; f.ma = 1.2 * k; f.mo = 0.9; nhanh = 18; break;
        case 'noithat': q.y = -0.25; q.ngua = 0.42; q.xoay = clamp(g, -1.1, 1.1); f.nx = 0; f.mo = 0.95; f.may = -1; f.mayY = 0.3; f.cong = -0.45; f.mom = 0.12 + 0.12 * Math.sin(t * 7); f.rong = 0.7; f.run = 0.9; q.le = 1; break;
        case 'noithat_ra': q.y = -0.3; q.ngua = 0.35; q.xoay = clamp(g, -1.1, 1.1); f.nx = 0; f.mom = 0.45; f.rong = 0.8; f.mo = 0.6; f.may = -1; q.le = 1; break;
        case 'khoc': case 'khoc_ra': q.y = 1.2; q.ngua = 0.8 + 0.05 * Math.sin(t * 14); f.mom = 0.65 + 0.15 * Math.sin(t * 14); f.cong = -0.95; f.rong = 1.15; f.mo = 0; f.kin = 0.5; f.may = -1; f.run = 0.7; q.le = 1.25; nhay = false; break;
        case 'cuontron': q.y = -0.4; q.xoay = 1.3 * ne; q.ngua = -0.1; f.mo = 0.12; f.cong = -0.5; q.w = 1.05; q.h = 0.94; f.may = -1; break;
        case 'cuontron_ra': q.y = 0.1; q.w = 0.95; f.mom = 0.35; f.rong = 0.5; f.mo = 0.25; break;
        case 'lang': q.y = -0.62; q.ngua = 0.12; q.ngh = 0.12; f.mo = 0.5; f.nx = 0; f.ny = 0.3; f.cong = -0.15; q.h = 0.95; nhanh = 4; break;
      }
      if (lim && n !== 'ho') { Object.assign(q, { y: -0.35, ngua: 0.42 + 0.06 * Math.sin(t * 5), ngh: 0.42 * Math.sin(t * 1.5) + 0.25, xoay: clamp(cam * 0.6, -1.2, 1.2) + 0.2 * Math.sin(t * 2), w: 1.12, h: 0.8, bui: 0.9, tam: 1, song: 0.7, le: 0 }); Object.assign(f, { mo: 0.2, moT: 0.35 + 0.1 * Math.sin(t * 4), kin: 0, ny: 1.5, nx: -0.3, xeo: -0.7, may: -0.8, mayY: 0.8, mom: 0.85 + 0.12 * Math.sin(t * 6), cong: 1, rong: 1.35, rang: 0, luoi: 1, run: 0, ma: 0.3, con: 0.85 }); nhay = false; nhanh = 12; }
      else if (m === 'phe') { const c = Math.abs(Math.sin(t * 8.5)) * (0.6 + 0.4 * Math.sin(t * 2.3)); Object.assign(q, { y: 1.1 + 0.25 * Math.sin(t * 4), ngua: 0.36 + 0.08 * Math.sin(t * 8.5), ngh: 0.18 * Math.sin(t * 3.1), xoay: clamp(cam * 0.6, -1.2, 1.2) + 0.3 * Math.sin(t * 2.1), le: 0, song: 0.35 }); Object.assign(f, { mo: 0.05, kin: 1, may: -0.2, mayY: 0.6 + 0.3 * c, mom: 0.25 + 0.75 * c, cong: 0.95, rong: 1.35, rang: 0.25, run: 0, ma: 0.15 }); nhay = false; nhanh = 20; }  // khỏi rồi thì nói không ngừng
      else if (m === 'hien') { q.y = 0.9; q.le = 0; Object.assign(f, { mo: 0.88, may: -0.1, xeo: 0, mom: 0.35, cong: 1, rong: 1.25, run: 0, nx: 0 }); }
      for (const x in p) p[x] = damp(p[x], q[x], x === 'xoa' || x === 'le' ? 4 : nhanh, dt); km.update(dt, f, nhanh, nhay); return { lim, n, k, khoi, p3 };
    }
    function datCuc(dt, S) {
      const c = boss.d.cuc, G = K.cuc, st = c?.st || 'het', f = { may: 1, xeo: 1, mo: 0.8, cong: -0.7, mom: 0.35, rang: 0.9, rong: 1, run: 0.6, con: 0.8 }; let v = 0;
      if (st === 'trong') { // ép mặt vào lớp da, lệch về phía máy quay để không trốn sau khớp
        const i = clamp(Math.floor(c.pos), 0, 16), u = c.pos - i, A = N[i], B = N[i + 1], r = lerp(A.r, B.r, u), an = lerp(A.ang, B.ang, u), sd = Math.cos(an) >= 0 ? 1 : -1; G.position.set(lerp(A.x, B.x, u) - Math.sin(an) * sd * r * 0.34, lerp(A.y, B.y, u) + r * 0.12 + (i < 4 ? p.y * (1 - c.pos / 3.6) ** 2 : 0), lerp(A.z, B.z, u) + Math.cos(an) * sd * r * 0.34); G.rotation.set(0, -Math.PI / 2 + 0.15 * Math.sin(t * 9), 0.75); v = r * 1.16; f.nx = 0.6 * Math.sin(t * 3); K.cucB.scale.setScalar(0.001); K.cucH.scale.setScalar(0.001);
        if (c.toi !== null && c.toi !== undefined) { f.mo = 1.1; f.con = 0.5; f.may = -1; f.mom = 0.9; f.rang = 0; f.cong = -0.6; }
      } else if (st === 'ngoai') { const k = clamp(c.hp / c.max, 0, 1); kC = damp(kC, k, 10, dt); const lan = Math.atan2(c.vz, c.vx); G.position.set(c.x, c.y + c.r * (0.62 + 0.38 * kC), c.z); G.rotation.set(Math.sin(t * 17) * 0.1 * (1 - kC) + 0.25 * Math.sin(t * 6), -(Math.PI / 2 + clamp(angDiff(Math.PI / 2, lan), -0.45, 0.45)), 0.55 + 0.12 * Math.sin(t * 11)); v = c.r * (0.66 + 0.34 * kC) * (1 + 0.05 * Math.sin(t * 13)); K.cucB.scale.setScalar(1); K.cucH.scale.setScalar(0.001); if (kC < 0.5) { f.may = -1; f.xeo = -0.8; f.cong = -1; f.rang = 0; f.mom = 0.6; f.run = 1; } if ((khoiT -= dt) < 0 && fx()) { khoiT = 0.14; fx().hat({ x: c.x + (Math.random() - 0.5), y: c.y + c.r * 2, z: c.z, vy: 3, vx: (Math.random() - 0.5) * 2, life: 0.55, s0: 0.5, s1: 1, al: 0.7, color: 0xe6d3ee, shape: HINH.khoi }); } }
      else if (st === 'hien' || boss.finale) { G.position.set(c.x, 0.72 + 0.12 * Math.abs(Math.sin(t * 3)), c.z); G.rotation.set(0.12 * Math.sin(t * 2), -Math.PI / 2, 0.5); v = 0.75; K.cucB.scale.setScalar(0.001); K.cucH.scale.setScalar(1); Object.assign(f, { may: -0.6, xeo: -0.5, mo: 0.9, cong: S.p3 && boss.mood !== 'phe' ? 0.2 : 1, mom: 0.15, rang: 0, rong: 0.7, run: 0, con: 1.1 }); }
      const xiu = st === 'ngoai' ? lerp(0.66, 1, kC) : 1; G.scale.set(Math.max(0.001, v * (2 - xiu) ** 0.5), Math.max(0.001, v * xiu), Math.max(0.001, v * (2 - xiu) ** 0.5)); miengC.m.visible = v > 0.01;
      const nu = st === 'trong' && c.nut >= 0 ? N[c.nut] : null, T = K.mt; if (nu) { const pr = N[Math.max(0, c.nut - 1)]; V.set(pr.x - nu.x, 0, pr.z - nu.z).normalize(); const bay = 0.35 * ((t * 1.6) % 1); T.position.set(nu.x + V.x * (1.0 + bay), nu.y + nu.r + 1.25, nu.z + V.z * (1.0 + bay)); T.rotation.set(0, -Math.atan2(V.z, V.x), 0); T.scale.setScalar(0.95); } else T.scale.setScalar(0.001); kc.update(dt, f, 14);
      // tô bầm chỗ cục tức đang nằm
      const P = col.array, W = da.K + 1; for (let j = 0; j < da.R; j++) { const s = clamp((j - da.cap) / da.M, 0, 17), k = st === 'trong' ? Math.exp(-((s - c.pos) ** 2) / 0.55) : 0; for (let q = 0; q < W; q++) { const i = (j * W + q) * 3; P[i] = 1 - 0.36 * k; P[i + 1] = 1 - 0.76 * k; P[i + 2] = 1 - 0.42 * k; } } col.needsUpdate = true;
    }
    return {
      update(dt) {
        t += dt; const S = dien(dt); if (S.p3 !== ran) { ran = S.p3; da.mat.map = ran ? menRan : men; }
        const c = Math.cos(dauN.ang), s = Math.sin(dauN.ang), D = K.dau; D.position.set(dauN.x + c * 0.15, dauN.y + 0.1 + p.y, dauN.z + s * 0.15); D.rotation.set(p.ngh, -dauN.ang - p.xoay, p.ngua); D.updateMatrixWorld(true);
        for (const x of ['maT', 'maP']) { const v = 0.94 + km.p.ma * 0.8; K[x].scale.set(v, v, v); } const lu = km.p.luoi; K.luoi.scale.setScalar(Math.max(0.001, lu)); K.luoi.rotation.set(0, 0.5 * Math.sin(t * 7), -0.35 + 0.35 * Math.sin(t * 9)); for (const x of ['leT', 'leP']) K[x].scale.set(p.le || 0.001, (p.le || 0.001) * (1 + 0.12 * Math.sin(t * 5)), p.le || 0.001);
        K.bui.rotation.set(0.5 * p.bui, 0, 0.12 * Math.sin(t * 2.6) + 0.5 * p.bui); K.bui.scale.setScalar(lerp(1, 0.72, p.xoa)); K.tram.scale.setScalar(Math.max(0.001, 1 - p.xoa)); K.tram.rotation.set(0.12 * Math.sin(t * 5) + 0.7 * p.tam, 0, 0); K.xoa.scale.setScalar(Math.max(0.001, p.xoa)); K.xoa.rotation.x = 0.05 * Math.sin(t * 1.9);
        const A = N[0], B = N[1], u = 0.78; K.co.position.set(lerp(A.x, B.x, u), lerp(A.y, B.y, u) + p.y * (1 - u / 3.6) ** 2, lerp(A.z, B.z, u)); truc(K.co, V.set(A.x - B.x, A.y - B.y + p.y * 0.3, A.z - B.z), UP); const rc = lerp(A.r, B.r, u) * 1.02; K.co.scale.set(1, rc * p.h, rc * p.w);
        const q = N[16]; K.chot.position.set(chotN.x, chotN.y + 0.05, chotN.z); truc(K.chot, V.set(q.x - chotN.x, q.y - chotN.y, q.z - chotN.z), UP); K.chot.rotateY(S.lim || boss.mood === 'phe' ? 0.6 * Math.sin(t * 16) : 0); datCuc(dt, S);
        // chữ trong bụng luôn đọc xuôi từ trái sang phải
        const L = [5, 6, 7, 8, 9].map(i => N[i]).sort((x, y) => x.x - y.x); chuM.forEach((m, i) => { const e = L[i]; m.position.set(e.x, e.y + 0.3, e.z); });
        // nước mắt
        if (fx() && p.le > 0.6 && (giot -= dt) < 0) { giot = S.n.startsWith('khoc') ? 0.05 : 0.32; const b = Math.random() < 0.5 ? -1 : 1; V.set(1.1, -0.1, b * 0.7).applyMatrix4(D.matrixWorld); const m = S.n.startsWith('khoc') ? 1 : 0.2; fx().hat({ x: V.x, y: V.y, z: V.z, vx: (c * 2 - s * b * 4) * m, vz: (s * 2 + c * b * 4) * m, vy: 5 * m, grav: 14, life: 0.8, s0: 0.42, s1: 0.3, color: 0xa9dcff, shape: HINH.giot }); }
      },
      on(e) { if (e.type === 'act' && e.name === 'nguyt_ra' && fx()) { V.set(1.15, 0.7, 0.62).applyMatrix4(K.dau.matrixWorld); fx().hat({ x: V.x, y: V.y, z: V.z, life: 0.3, s0: 2.2, s1: 0.4, color: 0xffffff, shape: HINH.sao, sang: true }); } else if (e.type === 'cucTrung') { kC = Math.max(0, e.k); } else if (e.type === 'crackHit') p.bui = 0.6; },
      dispose() { R.dispose(); men.dispose(); menRan.dispose(); for (const m of chuM) m.material.uniforms.uM.value.dispose(); },
    };
  },
};
