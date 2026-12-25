// BẢN KHẮC BỤNG 4–6: cú mèo, bò vàng, cá sấu. Cách đọc b và cấu trúc một bụng: xem đầu nen_chung.js.
import { G, kep, lan, thang, cong2, cong3, cung, kin, ho, tronD, bauD, duong, haiDau, motDau, deu, khac, vet, dien, vien, vanh, mang, tronP, bauP, luoc, longVu, thanhP } from './khac.js';
import { mep, haiBen, thanhBung, gan, giay, canhGa, loHong, daiMoi, mepMoi, bongBong, matNuoc } from './nen_chung.js';
const PI = Math.PI, HAI = PI * 2;

export const BUNG_B = {
  // ---------- 4. CÚ MÈO: đêm. Nhìn từ trong ra, hai con mắt cú là hai cửa sổ trăng rọi xuống giữa bụng. Cú hay chữ: nuốt cả cặp kính lẫn quyển sách.
  cu: {
    P: { nen: '#6e90b2', vach: '#7f9fbd', lop: ['#547699', '#40618a', '#2e4a72', '#213858'], tuong: '#131f38', net: '#0f1a30', sau: '#0a1222', sang: '#eef0e4', trang: '#cfdcd8', anh: '#a9c3d6', nuoc: ['#46688f', '#334f76', '#233a5a'] },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, r, P } = b;
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      khac(g, P.vach, t => { for (let y = hy + 20 * u; y < h; y += 13 * u) { let x = -r() * 60 * u; while (x < w) { const l = (30 + r() * 70) * u; if (r() < Math.pow(gan(b, x + l / 2, y), 1.5) * .8) t(cong2(x, y, x + l / 2, y + 3 * u, x + l, y), haiDau(2 * u), 8); x += l + (10 + r() * 30) * u; } } });
      thanhBung(g, b, P.lop[3], mep(b, 30 * u));
      for (let y = -22 * u, k = 0; y < hy - 6 * u; y += 19 * u, k++) { const m = kep(Math.round((hy - y) / (30 * u)), 1, 3); for (let x = hx - Math.ceil(hx / (27 * u)) * 27 * u + (k & 1) * 13 * u; x < w + 20 * u; x += 27 * u) longVu(g, x, y, 40 * u, 27 * u, PI / 2 + (x - hx) / w * -.5, P.lop[m], P.net, 1.8 * u, 6, P.lop[Math.max(0, m - 2)]); }
      haiBen(g, b, () => { for (let j = 0; j < 4; j++) { const f = mep(b, u * (j * 27 + 4)), n = Math.round((h + b.le) / ((25 + j * 5) * u)); for (let i = n; i >= 0; i--) { const p = f((i + (j & 1) * .5) / n); if (p[0] - 60 * u > X || p[1] < -60 * u) continue; const a = PI * (.7 - .12 * Math.min(1, i / n * 1.6)) + (r() - .5) * .2; longVu(g, p[0], p[1], (46 + j * 14) * u, (24 + j * 6) * u, a, P.lop[j], P.net, (1.6 + j * .3) * u, 8, j > 1 ? P.lop[j - 2] : P.anh); } } });
      canhGa(g, b, 150 * u, P.tuong, P.sau, 3.4 * u);
      if (b.le > 170 * u) haiBen(g, b, () => { for (let i = 4; i >= 0; i--) longVu(g, X + 20 * u, h * (.1 + i * .2), 190 * u, 74 * u, PI * .8, '#1a2945', P.sau, 2.4 * u, 9, '#263a5c'); });
      hongCu(g, b); giay(g, b, 'rgba(10,18,34,.2)', 'rgba(238,240,228,.18)');
    },
    moi(g, b) { // diềm lông rủ xuống che gốc đuôi, chính giữa là chóp mỏ
      const { u, hx, hy, hr, ry, P } = b, n = Math.round(hr / (11 * u));
      for (let j = 2; j >= 0; j--) for (let i = 0; i <= n; i++) { const a = (i + (j & 1) * .5) / n * 2 - 1; if (a > 1.02) continue; const d = ry * 1.1 + 12 * u, y = hy + (4 - 9 * a * a * a * a) * u - j * 14 * u; longVu(g, hx + a * hr * 1.04, y - d, d, 25 * u, PI / 2 - a * .16, P.lop[j], P.net, 1.8 * u, 6, j ? P.lop[0] : P.sang); }
      const s = 17 * u; mang(g, G.dat, P.net, 2.6 * u, kin([[hx - s, hy - ry * 1.1], [hx, hy - ry * 1.5], [hx + s, hy - ry * 1.1], [hx + s * .7, hy - ry * .3], [hx, hy + 9 * u], [hx, hy + 9 * u], [hx - s * .7, hy - ry * .3]]), 34, P.sang); khac(g, P.net, t => t(cong2(hx - s * .4, hy - ry * .95, hx - s * .36, hy - ry * .3, hx, hy + 3 * u), haiDau(2.8 * u), 10));
    },
    song: { chu: 220, cao: 66, gan: .34, dinh: .2, nhanh: 5, ve(g, b, k) { // nước đêm: vạch ngang, trăng vỡ lấp loáng
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .2; matNuoc(g, b, P.nuoc[k], P.net, x => y0 + Math.sin(x / b.chu * HAI * 2) * 3 * u, x => (1.8 + Math.sin(x / b.chu * HAI)) * u);
      const vach = (x0, ds, day) => t => { for (const [a, d, l] of ds) t(cong2(x0 + a * u, y0 + d * u, x0 + (a + l / 2) * u, y0 + (d + 2.5) * u, x0 + (a + l) * u, y0 + d * u), haiDau(day * u), 8); };
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu) { khac(g, P.anh, vach(x0, [[8, 8, 40], [70, 12, 26], [120, 7, 52], [30, 20, 30], [150, 22, 44]], 2.6)); khac(g, P.net, vach(x0, [[50, 16, 44], [100, 28, 60], [186, 14, 30]], 2)); }
    } },
    vat: [{ hang: 0, x: .14, xn: .25, s: 28, y: -.06, q: -.12, ve: quyenSach }, { hang: 1, x: .86, xn: .68, s: 25, y: -.05, q: .15, ve: capKinh }],
    dong(c, b, t) { sangMat(c, b, t); saoDem(c, b, t); },
  },

  // ---------- 5. BÒ VÀNG: bề thế rồi ép dần. Bốn ngăn dạ dày mà hàng phở nào cũng có: khăn lông, tổ ong, múi khế, lá sách.
  bo: {
    P: { nen: '#f6ebd0', vach: '#e8d5ad', lop: ['#dcbd8c', '#c59a68', '#a87648', '#8a5a34'], tuong: '#4f2c18', net: '#40210f', sau: '#2a130a', sang: '#fcf4e0', rom: '#dfae45', romT: '#b17d27', loi: '#cf8b74', loiT: '#a8604c', nuoc: ['#efdcb4', '#ddc08c', '#c39c66'] },
    tinh(g, b) { g.fillStyle = b.P.nen; g.fillRect(0, 0, b.w, b.h); bonNgan(g, b); if (!b.boQua.hong) hongBo(g, b); giay(g, b, 'rgba(90,50,20,.12)'); },
    moi(g, b) { // bò không có răng cửa trên, chỉ có đệm lợi: vẽ đúng thế, kèm nắm rơm nhai dở thò ra
      const { u, P, r } = b, f = mepMoi(b), F = s => { const p = f(s); return [p[0], p[1] + Math.sin(s * PI * 13) * 2.2 * u]; };
      for (let i = 0; i < 17; i++) { const p = F(.07 + i * .054); congRom(g, p[0], p[1] - 12 * u, (17 + r() * 12) * u, PI / 2 + (r() - .5) * 1.2, P, u); }
      mang(g, P.loi, P.net, 3 * u, daiMoi(b, 24 * u), 60, P.sang); khac(g, P.net, t => { t(F, haiDau(5 * u), 80); t(s => [F(s)[0], F(s)[1] - 12 * u], haiDau(2.4 * u), 80); }); luoc(g, P.loiT, s => [f(1 - s)[0], f(s)[1] - 15 * u], 54, 13 * u, 3.4 * u, r);
    },
    song: { chu: 210, cao: 78, gan: .33, dinh: .22, nhanh: 5, ve(g, b, k) { // sữa đặc: gờ sóng tròn nặng, lềnh bềnh rơm
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .22; matNuoc(g, b, P.nuoc[k], P.net, x => y0 - Math.abs(Math.sin(x / b.chu * HAI)) * 9 * u + 6 * u, x => (1.9 + 1.2 * Math.abs(Math.sin(x / b.chu * HAI))) * u, 5);
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu / 2) { khac(g, P.sang, t => t(cong2(x0 + 14 * u, y0 + 9 * u, x0 + 52 * u, y0 - 5 * u, x0 + 90 * u, y0 + 9 * u), haiDau(3 * u), 10)); khac(g, P.lop[1], t => t(cong2(x0 + 24 * u, y0 + 18 * u, x0 + 52 * u, y0 + 8 * u, x0 + 80 * u, y0 + 18 * u), haiDau(2.2 * u), 10)); }
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu) for (const [a, d, l, q] of [[20, 4, 42, .12], [44, 9, 34, -.3], [130, 6, 46, -.1], [150, 0, 30, .35]]) congRom(g, x0 + (a + k * 30) * u, y0 + d * u, l * u, q, P, u);
    } },
    vat: [{ hang: 0, x: .84, xn: .68, s: 32, y: -.12, q: .16, ve: nonLa }, { treo: 1, s: 32, x: b => b.ngang ? b.hx - b.hr * 1.24 : 32 * b.u, y: b => b.ngang ? b.hy - 34 * b.u : b.hy + 16 * b.u, ve: chuongBo }],
  },

  // ---------- 6. CÁ SẤU: đầm lầy, thở. Răng khấp khểnh, da gồ, rễ cây thõng, đáy lổn nhổn sỏi. Cá sấu nuốt đồng hồ báo thức và chiếc dép tổ ong.
  sau: {
    P: { nen: '#e2dfb4', vach: '#cfcb97', lop: ['#bdbd7d', '#9a9f60', '#77844d', '#5a6b41'], tuong: '#2b3725', net: '#242e1d', sau: '#151c12', sang: '#f5f1d6', dat: '#c8743f', datT: '#8c4426', soi: ['#c9c2ae', '#a39c88', '#7f7a69'], nuoc: ['#b0b472', '#87945a', '#647648'] },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, r, P, muc } = b;
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      // bùn khô nứt: vết nứt chữ Y thưa dần vào giữa
      khac(g, P.vach, t => { for (let i = 0; i < 90; i++) { const x = r() * w, y = hy + r() * (h - hy), l = (9 + r() * 13) * u, a = r() * 6; if (r() > Math.pow(gan(b, x, y), 1.7)) continue; for (let k = 0; k < 3; k++) { const q = a + k * 2.1 + r() * .4; t(cong2(x, y, x + Math.cos(q) * l * .5 + 2, y + Math.sin(q) * l * .5, x + Math.cos(q + .2) * l, y + Math.sin(q + .2) * l), motDau(2.8 * u), 6); } } });
      thanhBung(g, b, P.lop[3], mep(b, 24 * u));
      const gai = (x, y, a, c, q, m) => { g.save(); g.translate(x, y); g.rotate(q); mang(g, P.lop[m], P.net, (1.6 + m * .3) * u, kin([[-a, -c * .8], [-a, -c * .8], [a, -c], [a, -c], [a * .92, c * .9], [a * .92, c * .9], [-a * .9, c], [-a * .9, c]]), 28, P.sang); khac(g, m < 2 ? P.sang : P.lop[m - 2], t => t(cong2(-a * .7, c * .1, 0, -c * .5, a * .7, c * .05), haiDau(3 * u), 8)); khac(g, P.net, t => t(cong2(-a * .6, c * .42, 0, -c * .1, a * .62, c * .4), haiDau(2.2 * u), 8)); g.restore(); };
      for (let y = -4 * u, k = 0; y < hy; y += 17 * u, k++) for (let x = hx - Math.ceil(hx / (34 * u)) * 34 * u + (k & 1) * 17 * u; x < w + 20 * u; x += 34 * u) gai(x, y, 15 * u, 7.4 * u, 0, kep(Math.round((hy - y) / (30 * u)), 1, 3));
      haiBen(g, b, () => { for (let j = 0; j < 4; j++) { const f = mep(b, u * (j * 27 + 6)), dl = (20 + j * 7) * u, n = Math.round((h + b.le) / (dl * 1.02)); for (let i = 0; i < n; i++) { const p = f((i + (j & 1) * .5) / n), a = f((i + (j & 1) * .5) / n - .01), c = f((i + (j & 1) * .5) / n + .01); if (p[0] - 40 * u > X) continue; gai(p[0], p[1], dl * .48, (10 + j * 3.6) * u, Math.atan2(c[1] - a[1], c[0] - a[0]) + PI, j); } } });
      canhGa(g, b, 132 * u, P.tuong, P.sau, 3.4 * u);
      if (b.le > 170 * u) haiBen(g, b, () => { for (let i = 0; i < 12; i++) { const x = X - (i * 15 - 6) * u, H = (150 + 90 * Math.abs(Math.sin(i * 2.1))) * u; vet(g, i & 1 ? '#3d4d33' : '#354430', cong2(x, muc + 20 * u, x + 4 * u, muc - H * .6, x + (r() - .5) * 70 * u, muc - H), motDau((i % 4 ? 11 : 5) * u), 16); if (i % 4 === 0) dien(g, '#5a4630', bauP(x + 6 * u, muc - H * .84, 6 * u, 22 * u, .06)); } }); // cỏ lác
      re(g, b); if (!b.boQua.hong) hongSau(g, b);
      haiBen(g, b, () => { for (const [x, y, a, c, m] of [[14, -10, 21, 14, 1], [44, -4, 17, 12, 0], [70, 2, 14, 10, 2], [26, 4, 20, 13, 2], [92, 7, 11, 8, 0]]) daCuoi(g, X - b.le * .72 - x * u + 34 * u, muc + y * u, a * u, c * u, P.soi[m], P, u, r); });
      giay(g, b, 'rgba(50,60,20,.12)');
    },
    moi(g, b) { // hàm trên: lợi đất đỏ, răng nhọn so le
      const { u, hx, hy, hr, ry, P } = b, n = Math.round(hr / (13 * u)); for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 - 1, k = hr * 1.03 / n, x = hx + a * hr * 1.02, y = hy - ry * .52 - 7 * u * (1 - a * a), y1 = hy + (4 - (i % 3 === 1 ? 7 : 0) - 8 * a * a * a * a) * u; mang(g, P.sang, P.net, 2.4 * u, kin([[x - k * .94, y - 9 * u], [x - k * .94, y - 9 * u], [x + k * .94, y - 9 * u], [x + k * .94, y - 9 * u], [x + k * .5, y + (y1 - y) * .5], [x + k * .1, y1], [x + k * .1, y1], [x - k * .4, y + (y1 - y) * .5]]), 32); khac(g, P.vach, t => t(cong2(x + k * .5, y - 3 * u, x + k * .42, y + (y1 - y) * .4, x + k * .16, y + (y1 - y) * .72), haiDau(3 * u), 6)); }
      const L = kin([[hx - hr * 1.1, hy - ry * .2], [hx - hr * 1.1, hy - ry * .2], [hx - hr * .5, hy - ry * .62], [hx, hy - ry * .7], [hx + hr * .5, hy - ry * .62], [hx + hr * 1.1, hy - ry * .2], [hx + hr * 1.1, hy - ry * .2], [hx + hr * .6, hy - ry * 1.3 - 12 * u], [hx, hy - ry * 1.5 - 14 * u], [hx - hr * .6, hy - ry * 1.3 - 12 * u]]); mang(g, P.dat, P.net, 3 * u, L, 60, P.sang); luoc(g, P.datT, cong2(hx + hr, hy - ry * .3, hx, hy - ry * 1.2, hx - hr, hy - ry * .3), 46, 12 * u, 3.6 * u, b.r);
    },
    song: { chu: 240, cao: 70, gan: .34, dinh: .26, nhanh: 4, ve(g, b, k) { // đầm: mặt phẳng lặng, váng rêu, bong bóng bùn nửa nổi nửa chìm
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .26, f = x => y0 + Math.sin(x / b.chu * HAI * 2) * 2.2 * u; matNuoc(g, b, P.nuoc[k], P.net, f, x => (2 + Math.sin(x / b.chu * HAI * 3)) * u);
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu) {
        khac(g, P.sang, t => { for (const [a, d, l] of [[14, 8, 50], [96, 12, 34], [160, 7, 58], [60, 21, 44], [200, 22, 30]]) t(cong2(x0 + a * u, y0 + d * u, x0 + (a + l / 2) * u, y0 + (d + 1.5) * u, x0 + (a + l) * u, y0 + d * u), haiDau(2.2 * u), 8); });
        for (const [a, d, l] of [[30, 13, 38], [130, 17, 46], [186, 12, 26]]) { dien(g, P.lop[k ? 3 : 2], bauP(x0 + (a + k * 24) * u, y0 + d * u, l * .5 * u, 3.6 * u)); khac(g, P.net, t => t(cong2(x0 + (a + k * 24 - l * .5) * u, y0 + (d + 2) * u, x0 + (a + k * 24) * u, y0 + (d + 6) * u, x0 + (a + k * 24 + l * .5) * u, y0 + (d + 2) * u), haiDau(2.2 * u), 8)); }
        for (const [a, R] of [[76, 8], [90, 5], [214, 7]]) { const x = x0 + (a + k * 50) * u, y = f(x) + 1 * u; dien(g, P.nuoc[k], c => { c.arc(x, y, R * u, PI, 0); }); khac(g, P.net, t => t(cung(x, y, R * u, R * u, PI, HAI), haiDau(2.6 * u), 12)); khac(g, P.sang, t => t(cung(x, y, R * u * .6, R * u * .6, PI * 1.15, PI * 1.6), haiDau(2 * u), 6)); } }
    } },
    vat: [{ hang: 0, x: .17, xn: .27, s: 29, y: -.34, q: -.16, ve: dongHo, them: kimDongHo }, { hang: 1, x: .83, xn: .67, s: 33, y: -.16, q: .1, ve: depToOng }],
    dong(c, b, t) { bongBong(c, b, t, b.P.sang, b.P.lop[2], 6); },
  },
};

// ================= Đồ nghề của từng bụng =================
function hongCu(g, b) { // đĩa mặt cú nhìn từ sau: lông toả quanh hai hốc mắt
  const { u, w, hx, hy, hr, ry, P, ngang } = b, R = ngang ? 48 * u : 33 * u;
  // màn ngang: mắt nằm hai bên họng; màn dọc chật nên mắt hé ra từ hai mép, ngay dưới họng
  b.mat = ngang ? [hx + hr * 1.06 + R * 1.1, hy + R * .75, R] : [w - 30 * u, hy + 106 * u, R];
  haiBen(g, b, () => { const [x, y] = b.mat; for (let j = 1; j >= 0; j--) for (let i = 0; i < 20; i++) { const a = (i + j * .5) / 20 * HAI; longVu(g, x + Math.cos(a) * R * .8, y + Math.sin(a) * R * .8, R * (.62 + j * .34), R * .42, a, P.lop[1 + j], P.net, 1.7 * u, 5, P.lop[0]); } mang(g, P.net, P.net, 2 * u, tronD(x, y, R * 1.04), 40); });
  if (b.boQua.hong) return; const n = Math.round(hr / (11 * u));
  for (let i = 0; i <= n; i++) { const a = lan(.06, PI - .06, i / n); longVu(g, hx + Math.cos(a) * hr * .97, hy + Math.sin(a) * ry * .7, (26 + 13 * Math.sin(a)) * u, 23 * u, lan(a, PI / 2, .4), P.lop[i & 1], P.net, 1.7 * u, 5, P.anh); }
  loHong(g, b, P.sau, P.net, P.lop[2]);
}
// hai luồng trăng từ mắt cú rọi chéo xuống; thỉnh thoảng cú chớp mắt là bụng tối đi một nhịp
function sangMat(c, b, t) {
  const { P, h, u } = b, [x, y, R] = b.mat, nh = t % 6.3, mo = nh < .22 ? Math.abs(nh / .11 - 1) : 1;
  for (const s of [1, -1]) { const X = s > 0 ? x : 2 * b.hx - x, q = 2 * b.hx - X;
    c.fillStyle = 'rgba(226,236,230,' + .1 * mo + ')'; c.beginPath(); c.moveTo(X - s * R * .2, y - R * .8); c.lineTo(X + s * R * .3, y + R * .9); c.lineTo(q + (X - q) * .6, h); c.lineTo(q - (X - q) * .12, h); c.closePath(); c.fill();
    c.save(); c.translate(X, y); c.scale(1, Math.max(.06, mo)); c.fillStyle = P.trang; c.beginPath(); c.arc(0, 0, R * .92, 0, 7); c.fill(); c.fillStyle = P.net; c.beginPath(); c.arc(-s * R * .1, R * .06, R * .4, 0, 7); c.fill(); c.strokeStyle = P.lop[1]; c.lineWidth = 1.8 * u; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * HAI; c.moveTo(Math.cos(a) * R * .55, Math.sin(a) * R * .55); c.lineTo(Math.cos(a) * R * .8, Math.sin(a) * R * .8); } c.stroke(); c.fillStyle = P.trang; c.beginPath(); c.arc(-s * R * .1 - R * .13, -R * .08, R * .1, 0, 7); c.fill(); c.restore(); }
}
const SAO = [[.13, .3, 1], [.86, .34, .8], [.3, .27, .6], [.7, .29, .7], [.09, .52, .7], [.91, .55, 1], [.5, .33, .55], [.17, .7, .8], [.84, .73, .7], [.62, .8, .5]];
function saoDem(c, b, t) { c.fillStyle = b.P.sang; c.beginPath(); const nua = Math.min(b.hx, b.X - b.hx - b.le + 30 * b.u); for (let i = 0; i < SAO.length; i++) { const [a, d, s] = SAO[i], x = b.hx + (a * 2 - 1) * nua, y = d * b.h, R = 7.5 * b.u * s * (.6 + .4 * Math.sin(t * 1.7 + i * 2.1)); for (let j = 0; j < 8; j++) { const q = j / 8 * HAI - PI / 2, k = j & 1 ? R * .26 : R; j ? c.lineTo(x + Math.cos(q) * k, y + Math.sin(q) * k) : c.moveTo(x + Math.cos(q) * k, y + Math.sin(q) * k); } c.closePath(); } c.fill(); }
function quyenSach(g, P) { mang(g, P.lop[0], P.net, .09, kin([[-1.08, -.3], [-1.08, -.3], [0, -.12], [1.08, -.3], [1.08, -.3], [1.08, .44], [1.08, .44], [0, .62], [-1.08, .44], [-1.08, .44]]), 48); for (const s of [-1, 1]) { mang(g, P.sang, P.net, .07, kin([[0, -.12], [0, -.12], [s * .4, -.42], [s * .96, -.4], [s * .96, -.4], [s * .96, .3], [s * .96, .3], [s * .4, .28], [0, .5], [0, .5]]), 44); khac(g, P.lop[1], t => { for (let i = 0; i < 4; i++) t(cong2(s * .16, -.02 + i * .12, s * .46, -.2 + i * .12, s * .82, -.2 + i * .13), haiDau(.05), 8); }); } }
function capKinh(g, P) { for (const s of [-1, 1]) { mang(g, P.anh, P.net, .13, tronD(s * .52, 0, .42), 30); dien(g, P.sang, c => { c.moveTo(s * .52 - .2, .12); c.lineTo(s * .52 + .02, -.24); c.lineTo(s * .52 + .14, -.22); c.lineTo(s * .52 - .1, .2); c.closePath(); }); vien(g, P.net, .1, c => { c.moveTo(s * .94, -.08); c.quadraticCurveTo(s * 1.08, -.2, s * 1.1, -.42); }); } vien(g, P.net, .11, c => { c.moveTo(-.13, -.06); c.quadraticCurveTo(0, -.2, .13, -.06); }); }

export function congRom(g, x, y, l, q, P, u) { const dx = Math.cos(q) * l, dy = Math.sin(q) * l; thanhP(g, P.rom, P.net, 1.1 * u, cong2(x, y, x + dx * .5, y + dy * .5 - 3 * u, x + dx, y + dy), () => 3.4 * u, 6); }
// Bốn vân dạ dày, mỗi hàm phủ kín hình chữ nhật cho trước (đã cắt mép sẵn ở ngoài)
const VAN = [
  (g, b, x0, y0, x1, y1) => { const { u, P } = b, s = 9.5 * u; g.fillStyle = P.lop[2]; g.fillRect(x0, y0, x1 - x0, y1 - y0); khac(g, P.lop[0], t => { for (let j = 0, y = y0; y < y1 + s; y += s * .86, j++) for (let x = x0 + (j & 1) * s * .5; x < x1 + s; x += s) { const a = 1 + Math.sin(x * .03 + y * .02) * .6; t(cong2(x, y, x + Math.cos(a) * 4 * u, y + Math.sin(a) * 4 * u, x + Math.cos(a - .4) * 8 * u, y + Math.sin(a - .4) * 8 * u), motDau(4.6 * u), 4); } }); },            // khăn lông
  (g, b, x0, y0, x1, y1) => { const { u, P, r } = b, s = 15 * u; g.fillStyle = P.lop[1]; g.fillRect(x0, y0, x1 - x0, y1 - y0); for (let j = -1; y0 + j * s * 1.5 < y1 + s; j++) for (let i = -1; x0 + i * s * 1.74 < x1 + s * 2; i++) { const x = x0 + (i + (j & 1) * .5) * s * 1.74 + (r() - .5) * 3 * u, y = y0 + j * s * 1.5 + (r() - .5) * 3 * u, f = kin([0, 1, 2, 3, 4, 5].map(k => [x + Math.cos(k * PI / 3 + PI / 6) * s * .92, y + Math.sin(k * PI / 3 + PI / 6) * s * .92])); dien(g, P.lop[3], duong(f, 18)); vanh(g, P.net, 1.5 * u, f, 18); dien(g, '#6b4125', bauP(x + 1.5 * u, y + 2 * u, s * .42, s * .4)); khac(g, P.lop[0], t => t(cung(x, y, s * .62, s * .6, 3.5, 5.2), haiDau(2.4 * u), 6)); } },   // tổ ong
  (g, b, x0, y0, x1, y1) => { const { u, P } = b; g.fillStyle = P.lop[1]; g.fillRect(x0, y0, x1 - x0, y1 - y0); const n = Math.ceil((x1 - x0) / (17 * u)) + 2; for (let i = -1; i < n; i++) { const x = x0 + i * 17 * u; thanhP(g, i & 1 ? P.lop[2] : P.lop[0], P.net, 1.3 * u, cong2(x + 14 * u, y0 - 9, x - 26 * u, (y0 + y1) / 2, x + 14 * u, y1 + 9), t => (4 + 11 * Math.sin(PI * t)) * u, 14); } },       // múi khế
  (g, b, x0, y0, x1, y1) => { const { u, P } = b; g.fillStyle = P.lop[2]; g.fillRect(x0, y0, x1 - x0, y1 - y0); const n = Math.ceil((x1 - x0) / (8.5 * u)) + 4; for (const [k, m, d] of [[0, P.net, 2.6], [1, P.lop[0], 3.4]]) khac(g, m, t => { for (let i = -2 + k; i < n; i += 2) { const x = x0 + i * 8.5 * u; t(cong2(x + 18 * u, y0 - 6, x - (8 + 6 * Math.sin(i)) * u, (y0 + y1) / 2, x + 18 * u, y1 + 6), haiDau(d * u), 12); } }); },    // lá sách
];
// buồng trên, chỗ ba cái đuôi treo
const buongD = (b, k) => { const { hx, hy, hr, tren, w, u } = b, rx = Math.min(hr * 1.08, w / 2 - 24 * u), y1 = tren - 10 * u; return kin([[hx - rx - k, hy - 6 * u], [hx - rx * .98 - k, lan(hy, y1, .6)], [hx - rx * .7 - k * .7, y1 + k], [hx, y1 + 7 * u + k], [hx + rx * .7 + k * .7, y1 + k], [hx + rx * .98 + k, lan(hy, y1, .6)], [hx + rx + k, hy - 6 * u], [hx, hy - 40 * u]]); };
function bonNgan(g, b) {
  const { w, h, u, hx, r, P, tren, muc, ngan } = b, yn = lan(tren, muc, .5);
  const N = ngan && !b.boQua.ngan ? ngan : [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ x: i ? hx + 5 : 18, y: j ? yn + 4 : tren, w: hx - 23, h: (muc - tren) / 2 - 8 })), mot = N.every(o => Math.abs(o.y - N[0].y) < 4);
  // thành bụng: mỗi ngăn một vân, lan từ ngăn ra tận mép màn
  g.save(); g.beginPath(); g.rect(-9, -9, w + 18, h + 18); duong(buongD(b, 0), 60)(g); g.clip('evenodd');
  N.forEach((o, i) => { const x0 = mot ? (i ? o.x - 5 : -9) : i % 2 ? hx : -9, x1 = mot ? (i < N.length - 1 ? o.x + o.w + 5 : w + 9) : i % 2 ? w + 9 : hx, y0 = mot || i < 2 ? -9 : o.y - 4, y1 = mot || i > 1 ? h + 9 : N[2].y - 4; g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); VAN[i % 4](g, b, x0, y0, x1, y1); g.restore(); });
  g.restore();
  canhGa(g, b, 122 * u, P.tuong, P.sau, 3.4 * u);
  if (b.le > 160 * u) haiBen(g, b, () => khac(g, '#65402a', t => { for (let i = 0; i < 46; i++) { const x = b.X - r() * (b.le - 170 * u), y = h * (.12 + r() * .8), q = PI / 2 + (r() - .5) * .7, l = (40 + r() * 50) * u; t(cong2(x, y, x + Math.cos(q) * l * .5 + 6 * u, y + Math.sin(q) * l * .5, x + Math.cos(q) * l, y + Math.sin(q) * l), haiDau(3.6 * u), 8); } })); // rơm chìm
  mang(g, P.nen, P.net, 2.8 * u, buongD(b, 0), 60, P.sang); luoc(g, P.vach, buongD(b, -3 * u), 80, 10 * u, 3 * u, r);
  if (b.boQua.ngan) return;
  // từng ngăn khoét ra khoang sáng có gờ dày; góc nào cũng tròn vì đây là túi thịt chứ không phải cái hộp
  for (const o of N) { const cx = o.x + o.w / 2, cy = o.y + o.h / 2, f = k => t => { const a = t * HAI, c = Math.cos(a), s = Math.sin(a), e = Math.pow(Math.abs(c) ** 5 + Math.abs(s) ** 5, -1 / 5), v = 1 + .012 * Math.sin(a * 5 + o.x) + .01 * Math.sin(a * 9 + o.y); return [cx + c * e * v * (o.w / 2 + k), cy + s * e * v * (o.h / 2 + k)]; };
    mang(g, P.lop[0], P.net, 2.6 * u, f(3 * u), 64, P.sang); dien(g, P.nen, duong(f(-5 * u), 64)); luoc(g, P.lop[1], f(-4 * u), Math.round((o.w + o.h) / (7 * u)), 11 * u, 3 * u, r); vanh(g, P.lop[2], 1.4 * u, f(-5 * u), 64); }
}
function hongBo(g, b) { // hàm dưới: răng bẹt nhai rơm, rơm còn vướng kẽ răng rủ xuống
  const { u, hx, hy, hr, ry, P, r } = b;
  mang(g, P.loi, P.net, 3.2 * u, bauD(hx, hy, hr * 1.07, ry + 17 * u), 70, P.sang); loHong(g, b, P.sau, P.net, P.tuong);
  for (let i = 0; i < 18; i++) { const a = lan(-.92, .92, i / 17) + (r() - .5) * .06, x = hx + a * hr * .98, y = hy + ry * Math.sqrt(1 - a * a); congRom(g, x, y, (20 + r() * 28) * u, PI / 2 + (r() - .5) * 1.1 - a * .5, P, u * 1.1); }
  const n = Math.round(hr / (15 * u)); for (let i = 0; i < n; i++) { const a = lan(PI * .96, PI * .04, i / (n - 1)), k = Math.sin(a), x = hx + Math.cos(a) * hr * .99, y = hy + k * ry + 1 * u, s = (12.5 + 2.5 * k) * u, d = (17 + 7 * k) * u; g.save(); g.translate(x, y); g.rotate((PI / 2 - a) * -.3); mang(g, P.sang, P.net, 2.4 * u, kin([[-s, -d * .5], [-s, -d * .5], [s, -d * .5], [s, -d * .5], [s * .96, d * .5], [0, d * .62], [-s * .96, d * .5]]), 30); khac(g, P.vach, t => t(thang(s * .4, -d * .3, s * .42, d * .3), haiDau(3 * u), 4)); g.restore(); }
}
function nonLa(g, P) { mang(g, P.rom, P.net, .08, kin([[0, -.72], [0, -.72], [1.1, .34], [1.1, .34], [0, .52], [-1.1, .34], [-1.1, .34]]), 40, P.sang); khac(g, P.romT, t => { for (let i = 0; i < 4; i++) { const k = .28 + i * .2; t(cong2(-1.1 * k, -.72 + 1.06 * k, 0, -.72 + 1.24 * k, 1.1 * k, -.72 + 1.06 * k), haiDau(.06), 12); } for (const x of [-.6, -.2, .2, .6]) t(thang(0, -.6, x, .4), motDau(.04), 5); }); vien(g, P.net, .05, c => { c.moveTo(-.6, .44); c.quadraticCurveTo(-.5, .95, .1, .92); }); }
function chuongBo(g, P) { thanhP(g, P.romT, P.net, .04, t => [Math.sin(t * 4) * .03, t * 1], () => .08, 10); mang(g, P.rom, P.net, .08, kin([[-.18, .98], [-.18, .98], [.18, .98], [.18, .98], [.34, 1.4], [.56, 1.82], [.56, 1.82], [-.56, 1.82], [-.56, 1.82], [-.34, 1.4]]), 40, P.sang); khac(g, P.net, t => t(cong2(-.42, 1.62, 0, 1.72, .42, 1.62), deu(.05), 8)); dien(g, P.net, tronP(0, 1.94, .13)); }

function hongSau(g, b) { // hàm dưới cá sấu: răng nhọn chĩa lên, khấp khểnh
  const { u, hx, hy, hr, ry, P } = b; mang(g, P.dat, P.net, 3.2 * u, bauD(hx, hy, hr * 1.08, ry + 16 * u), 70, P.sang); luoc(g, P.datT, bauD(hx, hy, hr * 1.08, ry + 16 * u), 90, 10 * u, 3.4 * u, b.r); loHong(g, b, P.sau, P.net, P.tuong);
  const n = Math.round(hr / (14 * u)); for (let i = 0; i <= n; i++) { const a = lan(PI * .95, PI * .05, i / n), x = hx + Math.cos(a) * hr * .98, y = hy + Math.sin(a) * ry, k = 11 * u, d = (15 + (i % 3 ? 0 : 7) - 4 * Math.abs(Math.cos(a))) * u; mang(g, P.sang, P.net, 2.2 * u, kin([[x - k, y + 4 * u], [x - k, y + 4 * u], [x - k * .4, y - d * .5], [x + k * .1, y - d], [x + k * .1, y - d], [x + k * .5, y - d * .4], [x + k, y + 4 * u], [x + k, y + 4 * u]]), 30); }
}
function re(g, b) { // rễ cây đầm lầy đâm thủng trần, thõng xuống hai bên họng
  const { u, hx, hy, hr, h, X, P, ngang } = b;
  haiBen(g, b, s => { const x0 = ngang ? hx + hr * 1.12 : X - 34 * u; for (let i = 0; i < 4; i++) { const x = x0 + i * (ngang ? 30 : 11) * u, l = h * (ngang ? .5 : .34) * (1 - i * .16) * (s > 0 ? 1 : .86), f = ho([[x + 10 * u, -9], [x - 6 * u, hy + l * .2], [x + 9 * u, hy + l * .5], [x - 4 * u, hy + l * .8], [x + 6 * u, hy + l]]); thanhP(g, i & 1 ? P.datT : '#a65a31', P.net, 2 * u, f, t => (10 - i * 1.4) * u * Math.pow(1 - t, .6) + .6 * u, 34); khac(g, P.dat, t => t(s2 => { const p = f(s2 * .8); return [p[0] - 1.6 * u, p[1]]; }, motDau(2.6 * u), 24)); for (const [k, d] of [[.45, 1], [.68, -1]]) { const p = f(k); thanhP(g, P.datT, P.net, 1.6 * u, cong2(p[0], p[1], p[0] + d * 9 * u, p[1] + 14 * u, p[0] + d * 12 * u, p[1] + 34 * u), motDau(4.6 * u), 12); } } });
}
function daCuoi(g, x, y, a, c, mau, P, u, r) { const q = r() * 6, f = kin([0, 1, 2, 3, 4, 5].map(i => [x + Math.cos(i * 1.047 + q) * a * (.9 + r() * .2), y + Math.sin(i * 1.047 + q) * c * (.9 + r() * .2)])); mang(g, mau, P.net, 2.2 * u, f, 30, P.sang); khac(g, P.net, t => t(cong2(x - a * .1, y + c * .5, x + a * .4, y + c * .46, x + a * .66, y + c * .04), haiDau(2.4 * u), 8)); }
function dongHo(g, P) { // đồng hồ báo thức hai chuông; kim vẽ riêng cho nó chạy
  for (const s of [-1, 1]) { thanhP(g, P.net, P.net, .02, thang(s * .4, .7, s * .62, 1), () => .12, 4); g.save(); g.translate(s * .5, -.72); g.rotate(s * .6); mang(g, P.dat, P.net, .08, t => { const a = PI + t * PI; return t > .98 ? [-.32, 0] : [Math.cos(a) * .32, Math.sin(a) * .3]; }, 22, P.sang); g.restore(); }
  thanhP(g, P.soi[2], P.net, .03, cong2(-.14, -.86, 0, -1.12, .14, -.86), () => .08, 8); mang(g, P.dat, P.net, .1, tronD(0, .02, .8), 44, P.sang); mang(g, P.sang, P.net, .07, tronD(0, .02, .6), 40); khac(g, P.net, t => { for (let i = 0; i < 12; i++) { const a = i / 12 * HAI, c = Math.cos(a), s = Math.sin(a), k = i % 3 ? .47 : .4; t(thang(c * .55, .02 + s * .55, c * k, .02 + s * k), deu(i % 3 ? .05 : .09), 2); } });
}
function kimDongHo(c, t, P) { c.strokeStyle = P.net; c.lineCap = 'round'; for (const [v, l, w] of [[.02, .26, .11], [.24, .4, .08]]) { const a = Math.floor(t * 2) / 2 * v * HAI - 1; c.lineWidth = w; c.beginPath(); c.moveTo(0, .02); c.lineTo(Math.cos(a) * l, .02 + Math.sin(a) * l); c.stroke(); } c.strokeStyle = P.datT; c.lineWidth = .05; const a = Math.floor(t) / 60 * HAI * 5; c.beginPath(); c.moveTo(0, .02); c.lineTo(Math.cos(a) * .46, .02 + Math.sin(a) * .46); c.stroke(); }
function depToOng(g, P) { // dép tổ ong: chiếc dép nhựa thủng lỗ mà nhà nào cũng từng có
  mang(g, P.sang, P.net, .09, kin([[-1.02, .06], [-.9, -.26], [-.3, -.22], [.4, -.34], [.98, -.18], [1.04, .14], [.5, .34], [-.4, .3], [-.9, .3]]), 44, P.sang); for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) dien(g, P.net, bauP(-.72 + i * .28 + j * .14, -.02 + j * .14, .06, .045));
  mang(g, '#7d9fa6', P.net, .09, kin([[-.02, .24], [-.02, .24], [.06, -.5], [.3, -.72], [.62, -.66], [.86, -.3], [.84, .2], [.84, .2], [.6, .02], [.3, .06]]), 40, P.sang); for (const [x, y] of [[.24, -.42], [.44, -.48], [.62, -.38], [.3, -.2], [.52, -.22], [.7, -.14]]) dien(g, P.net, bauP(x, y, .055, .055));
}
