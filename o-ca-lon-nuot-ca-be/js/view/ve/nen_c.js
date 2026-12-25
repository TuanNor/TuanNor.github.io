// BẢN KHẮC BỤNG 7–9: cá voi, rồng, và Bạn. Cách đọc b và cấu trúc một bụng: xem đầu nen_chung.js.
import { kep, lan, thang, cong2, cong3, cung, kin, ho, tronD, bauD, duong, haiDau, motDau, deu, khac, vet, dien, vien, vanh, mang, tronP, bauP, luoc, xoanP, may, thanhP } from './khac.js';
import { mep, haiBen, thanhBung, gan, giay, canhGa, loHong, daiMoi, mepMoi, bongBong, matNuoc } from './nen_chung.js';
const PI = Math.PI, HAI = PI * 2;

export const BUNG_C = {
  // ---------- 7. CÁ VOI: mênh mông. Vòm xương sườn lồng nhau như gian nhà thờ, nhạt dần về phía xa. Trong bụng có con thuyền gỗ mắt mở, chai thư, mỏ neo.
  cavoi: {
    dang: 1,                                                                           // bụng duy nhất có nước dâng theo tt.nuoc
    P: { nen: '#d9ebea', vach: '#c5dee0', lop: ['#a9cdd4', '#7eb0bd', '#558ea1', '#38708a'], tuong: '#173449', net: '#163348', sau: '#0a1e2e', xuong: '#fbf5e6', xuongT: '#cfc7ae', sang: '#f8fcf8', go: '#b9834a', goT: '#8a5a30', nuoc: ['#86bccb', '#5597ae', '#34738f'] },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, ry, tren, muc, le, P } = b, a0 = X - le - hx;
      // một vòm: hai chân đứng, trên là cung bầu
      const vom = (a, dinh) => { const c = Math.min(a * .82, (muc - dinh) * .7), n = [[hx + a * .96, h + 20], [hx + a * 1.02, lan(dinh + c, h, .45)], [hx + a, dinh + c]]; for (let i = 1; i < 8; i++) { const q = i / 8 * PI; n.push([hx + Math.cos(q) * a, dinh + c - Math.sin(q) * c]); } n.push([hx - a, dinh + c], [hx - a * 1.02, lan(dinh + c, h, .45)], [hx - a * .96, h + 20]); return ho(n); };
      g.fillStyle = P.tuong; g.fillRect(0, 0, w, h);
      const lop = [[a0 + 132 * u, -70 * u, P.lop[3], 17], [a0 + 88 * u, -42 * u, P.lop[2], 15], [a0 + 48 * u, -8 * u, P.lop[1], 13], [a0 + 13 * u, hy - ry * 1.2, P.lop[0], 11], [a0 - 16 * u, hy + ry * .4, P.nen, 0], [a0 * .74, lan(tren, muc, .04), '#e1f0ee', 6], [a0 * .5, lan(tren, muc, .26), '#e9f4f1', 5], [a0 * .28, lan(tren, muc, .46), '#f0f8f4', 4]];
      lop.forEach(([a, d, mau, day], i) => {
        const f = vom(a, d); dien(g, mau, duong(f, 60));
        if (i < 5) khac(g, i < 4 ? P.lop[Math.max(0, 2 - i)] : P.lop[0], t => { for (let k = 0; k < 54; k++) { const s = .06 + k / 54 * .88, p = f(s), q = f(s + .004), dx = q[0] - p[0], dy = q[1] - p[1], m = Math.hypot(dx, dy) || 1, l = (9 + 7 * Math.sin(k * 1.9)) * u; t(thang(p[0], p[1], p[0] - dy / m * -l, p[1] + dx / m * -l), motDau(3.4 * u), 3); } });
        if (!day) return; const xa = i > 4, mx = xa ? P.xuong : i > 2 ? P.xuong : [P.lop[1], P.xuongT, '#e8e0c8'][i], nt = xa ? P.lop[0] : P.net;
        thanhP(g, mx, nt, (xa ? 1.3 : 2.4) * u, f, t => day * u * (.62 + .38 * Math.abs(Math.cos(t * PI)) + .05 * Math.sin(t * 40)), 90); if (!xa) khac(g, P.xuongT, t => t(s => { const p = f(.03 + s * .94); return [p[0] + (p[0] > hx ? 2.4 : 2) * u, p[1] + 2 * u]; }, s => day * .26 * u, 80));
        // đốt sống ở đỉnh vòm phía xa
        if (xa) for (const e of [-1, 0, 1]) mang(g, P.xuong, nt, 1.3 * u, bauD(hx + e * day * 1.9 * u, d + Math.abs(e) * 1.5 * u, day * u, day * 1.25 * u), 18);
      });
      if (!b.boQua.hong) hongCaVoi(g, b); giay(g, b, 'rgba(20,60,80,.12)');
    },
    moi(g, b) { // tấm sừng hàm: rèm lược rủ, giữa ngắn cho đuôi lộ ra, hai bên dài như ria mép
      const { u, hx, hy, hr, ry, P } = b, n = Math.round(hr / (5.6 * u)); for (let i = 0; i < n; i++) { const s = (i + .5) / n * 2 - 1, k = hr * 1.05 / n, x = hx + s * hr * 1.05, y0 = hy - ry * 1.2 + 4 * u * s * s, m = kep((Math.abs(s) - .84) / .16, 0, 1), y1 = hy + (3 + ((i * 7) % 5) * .8 + m * m * 58) * u, q = s * 5 * u * m; mang(g, i & 1 ? P.lop[2] : P.lop[3], P.net, 1.5 * u, kin([[x - k * .98, y0], [x - k * .98, y0], [x + k * .98, y0], [x + k * .98, y0], [x + k * .8 + q * .6, lan(y0, y1, .7)], [x + q, y1], [x + q, y1], [x - k * .8 + q * .6, lan(y0, y1, .7)]]), 24); khac(g, P.sang, t => t(cong2(x - k * .3, y0 + 8 * u, x - k * .3 + q * .3, lan(y0, y1, .6), x + q, y1 - 3 * u), haiDau(1.7 * u), 7)); }
      const L = kin([[hx - hr * 1.12, hy - ry * .7], [hx - hr * 1.12, hy - ry * .7], [hx - hr * .5, hy - ry * .98], [hx, hy - ry * 1.06], [hx + hr * .5, hy - ry * .98], [hx + hr * 1.12, hy - ry * .7], [hx + hr * 1.12, hy - ry * .7], [hx + hr * .6, hy - ry * 1.6 - 13 * u], [hx, hy - ry * 1.8 - 16 * u], [hx - hr * .6, hy - ry * 1.6 - 13 * u]]); mang(g, P.lop[1], P.net, 3 * u, L, 60, P.sang); khac(g, P.sang, t => t(cong2(hx - hr * .86, hy - ry * 1.1, hx, hy - ry * 1.72 - 12 * u, hx + hr * .5, hy - ry * 1.34 - 6 * u), haiDau(4 * u), 40));
    },
    song: { chu: 228, cao: 108, gan: .33, dinh: .36, nhanh: 13, ve: songLon },
    vat: [{ hang: 0, x: .2, xn: .29, s: 46, y: -.34, q: -.06, ve: thuyen }, { hang: 1, x: .86, xn: .66, s: 24, y: -.12, q: .5, ve: chaiThu }, { treo: 1, s: 46, x: b => b.ngang ? b.hx + b.hr * 1.3 : b.w - 32 * b.u, y: b => b.ngang ? b.hy - 50 * b.u : b.hy + 30 * b.u, ve: moNeo }],
    dong(c, b, t) { bongBong(c, b, t, b.P.sang, b.P.lop[1], 9); },
    // Nước dâng qua các con: dải ngọn sóng đậm ngay mặt nước, còn dưới mặt nước phải trong, vì lúc nước lên chính là lúc người chơi cần nhìn rõ từng con để cứu.
    de(c, b, t, tt) {
      const n = tt.nuoc || 0; if (n < .02) return; const S = b.B.song, u = b.u;
      if (!b.ngon) { const W = b.w + b.chu, a = document.createElement('canvas'); a.width = Math.ceil(W * b.d); a.height = Math.ceil(b.cao * b.d); const g = a.getContext('2d'); g.scale(b.d, b.d); S.ve(g, b, 1); const y = x => b.cao * .42 + (15 + 5 * Math.sin(x / b.chu * HAI * 2) + 3 * Math.sin(x / b.chu * HAI * 5)) * u; g.globalCompositeOperation = 'destination-out'; dien(g, '#000', c => { c.moveTo(0, b.cao + 9); for (let x = 0; x <= W + 6; x += 6) c.lineTo(x, y(x)); c.lineTo(W + 9, b.cao + 9); }); g.globalCompositeOperation = 'source-over'; khac(g, b.P.sang, q => q(s => [s * W, y(s * W) - 1.5 * u], s => (2.2 + Math.sin(s * W / b.chu * HAI * 3)) * u, W / 6 | 0)); b.ngon = a; }
      const y = b.muc - n * Math.max(0, b.muc - b.tren - 6) + b.cao * (S.gan * .8 - S.dinh) + Math.sin(t * 1.3) * 3 * u, troi = (t * 24 * u) % b.chu, k = Math.min(1, n * 8);
      c.globalAlpha = .2 * k; c.fillStyle = b.P.nuoc[1]; c.fillRect(0, y + b.cao * .42 + 13 * u, b.w, b.h); c.globalAlpha = .9 * k; c.drawImage(b.ngon, -troi, y, b.w + b.chu, b.cao); c.globalAlpha = 1;
    },
  },

  // ---------- 8. RỒNG: rực và căng. Vảy nhọn, đao lửa bốc dọc hai thành, râu cuộn quanh họng. Rồng bay ngang trời nên nuốt cả máy bay, cánh diều, tràng pháo tép.
  rong: {
    P: { nen: '#ee9a5c', vach: '#e2854a', lop: ['#e0733f', '#c5502f', '#a23824', '#7e281c'], tuong: '#33100e', net: '#3b120f', sau: '#1d0807', sang: '#ffe9b6', vang: '#f0b03c', lua: ['#f7cd70', '#efa042', '#da6b2d'], nuoc: ['#d8592c', '#b43c23', '#8a291b'], loi: ['#f6bb55', '#e98a3b', '#c9532a'] },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, r, muc, P } = b;
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      khac(g, P.vach, t => { for (let i = 0; i < 70; i++) { const x = r() * w, y = hy + r() * (h - hy); if (r() > Math.pow(gan(b, x, y), 1.7)) continue; const R = (8 + r() * 8) * u, c = r() < .5 ? 1 : -1; xoanP(t, x, y, R, 1.3, 2.8 * u, c, 0); t(cong2(x + R, y, x + R * .7, y + R * 1.3, x - R * 1.7, y + R * 1.2), haiDau(2.8 * u), 9); } }); // mây xoắn chìm
      thanhBung(g, b, P.lop[3], mep(b, 26 * u));
      const vay = (x, y, R, q, m) => { g.save(); g.translate(x, y); g.rotate(q); mang(g, P.lop[m], P.net, (1.6 + m * .3) * u, kin([[-R * .7, -R * .6], [R * .2, -R * .84], [R, 0], [R, 0], [R * .2, R * .84], [-R * .7, R * .6]]), 26, m < 3 ? P.sang : null); khac(g, m < 2 ? P.sang : P.lop[m - 2], t => { t(cong2(-R * .1, -R * .56, R * .5, -R * .34, R * .7, 0), haiDau(2.4 * u), 8); t(thang(-R * .3, 0, R * .5, 0), haiDau(2.6 * u), 6); }); g.restore(); };
      for (let y = -10 * u, k = 0; y < hy; y += 14 * u, k++) for (let x = hx - Math.ceil(hx / (26 * u)) * 26 * u + (k & 1) * 13 * u; x < w + 20 * u; x += 26 * u) vay(x, y, 17 * u, PI / 2, kep(Math.round((hy - y) / (30 * u)), 1, 3));
      haiBen(g, b, () => { for (let j = 0; j < 5; j++) { const R = (14 + j * 5.5) * u, f = mep(b, u * (j * 21 + 2)), n = Math.round((h + b.le) / (R * 1.24)); for (let i = 0; i < n; i++) { const p = f((i + (j & 1) * .5) / n); if (p[0] - R > X || p[1] + R < 0) continue; vay(p[0], p[1], R * (.94 + r() * .12), PI * .74, Math.min(3, j)); } } });
      // cánh gà mép lửa: các ngọn đao nhọn hoắt chĩa vào trong
      const m = mep(b, 134 * u); canhGa(g, b, 134 * u, P.tuong, P.sau, 3 * u, t => { const q = m(t), k = (t * 11) % 1; return [q[0] - 44 * u * Math.pow(1 - k, 2.2) + 12 * u, q[1] - 10 * u * k]; });
      haiBen(g, b, () => { const x0 = X - b.le; for (const [x, H, k] of [[84, 250, 2], [22, 170, 1], [128, 150, 1], [60, 100, 0]]) ngonLua(g, x0 + x * u, muc + 40 * u, H * .27 * u, H * u, k & 1 ? 1 : -1, P.nuoc[k], P.loi[k], P.net, 3 * u); });
      if (!b.boQua.hong) hongRong(g, b); giay(g, b, 'rgba(70,10,5,.14)', 'rgba(255,240,200,.26)');
    },
    moi(g, b) { // dải mây lửa cuộn ngang môi trên, hai nanh cong ở hai mép
      const { u, hx, hy, hr, ry, P } = b, n = Math.round(hr / (17 * u));
      const L = kin([[hx - hr * 1.08, hy - ry * .4], [hx - hr * 1.08, hy - ry * .4], [hx, hy - ry * .3], [hx + hr * 1.08, hy - ry * .4], [hx + hr * 1.08, hy - ry * .4], [hx + hr * .6, hy - ry * 1.2 - 12 * u], [hx, hy - ry * 1.4 - 18 * u], [hx - hr * .6, hy - ry * 1.2 - 12 * u]]); mang(g, P.lop[1], P.net, 3 * u, L, 60, P.sang);
      khac(g, P.lop[0], t => { for (let j = 0; j < 2; j++) for (let i = 0; i < n * 2; i++) { const s = (i + .5 + j * .5) / n - 1, y = hy - ry * (1 + .22 * (1 - s * s)) - (6 + j * 9) * u * (1 - s * s); if (Math.abs(s) < .84 - j * .16) t(cung(hx + s * hr, y, 9 * u, 7 * u, .3, PI - .3), haiDau(2.8 * u), 8); } });
      for (let i = 0; i < n; i++) { const s = (i + .5) / n * 2 - 1, k = hr * 1.03 / n, x = hx + s * hr * 1.02, y = hy - 10.5 * u - 3 * u * s * s; mang(g, i & 1 ? P.lua[1] : P.lua[0], P.net, 2.2 * u, tronD(x, y, Math.min(14 * u, k * 1.02)), 26, P.sang); khac(g, P.net, t => xoanP(t, x, y, Math.min(14 * u, k) * .68, 1.4, 2.6 * u, s < 0 ? 1 : -1, s < 0 ? .6 : 2.5)); }
      haiBen(g, b, () => { const x = hx + hr * .99, S = 110 * u, f = kin([[x - S * .16, hy - S * .28], [x - S * .16, hy - S * .28], [x + S * .16, hy - S * .24], [x + S * .16, hy - S * .24], [x + S * .12, hy + S * .2], [x - S * .16, hy + S * .5], [x - S * .16, hy + S * .5], [x - S * .1, hy + S * .14]]); mang(g, P.sang, P.net, 3 * u, f, 44); khac(g, P.vang, t => t(cong2(x + S * .07, hy - S * .1, x + S * .06, hy + S * .16, x - S * .09, hy + S * .38), haiDau(4 * u), 12)); });
    },
    song: { chu: 240, cao: 124, gan: .32, dinh: .6, nhanh: 18, nhay: .06, ve(g, b, k) { // biển lửa: mỗi ngọn ba lưỡi, lõi sáng, càng gần càng trầm để không tranh mắt với nút bấm
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .64, L = b.chu / 3; g.fillStyle = P.nuoc[k]; g.fillRect(0, y0, W, b.cao);
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu) for (const [i, H, l] of [[0, 72, 1], [1, 54, -1], [2, 63, 1]]) ngonLua(g, x0 + (i + .5 + k * .3) * L, y0 + 7 * u, L * .56, H * u, l, P.nuoc[k], P.loi[k], P.net, 2.8 * u);
      khac(g, P.loi[k], t => { for (let x = -L; x < W; x += L / 2) t(cong2(x + (k * .3 * 2 + .12) * L * .5, y0 + 20 * u, x + (k * .3 * 2 + .5) * L * .5, y0 + 14 * u, x + (k * .3 * 2 + .9) * L * .5, y0 + 21 * u), haiDau(3 * u), 8); });
    } },
    vat: [{ hang: 0, x: .2, xn: .3, s: 38, y: -1.1, q: -.16, ve: mayBay }, { treo: 1, s: 48, x: b => b.ngang ? b.hx - b.hr * 1.3 : 31 * b.u, y: b => b.ngang ? b.hy - 46 * b.u : b.hy + 22 * b.u, ve: trangPhao }, { treo: 1, s: 44, x: b => b.ngang ? b.hx + b.hr * 1.36 : b.w - 34 * b.u, y: b => b.ngang ? b.hy - 40 * b.u : b.hy + 26 * b.u, ve: caiDieu }],
    dong(c, b, t) { // tàn lửa bay lên
      c.fillStyle = b.P.sang; c.beginPath(); for (let i = 0; i < 18; i++) { const k = (t * (.07 + .03 * (i % 4)) + i * .173) % 1, x = b.hx + ((i * .618) % 1 * 2 - 1) * (b.X - b.hx - b.le + 10 * b.u) + Math.sin(t * 2 + i * 3) * 9 * b.u, y = b.muc - k * (b.muc - b.hy - 30 * b.u), R = (2.2 + i % 3) * b.u * (1 - k); c.moveTo(x, y - R * 1.6); c.lineTo(x + R * .8, y); c.lineTo(x, y + R * 1.6); c.lineTo(x - R * .8, y); c.closePath(); } c.fill();
    },
  },

  // ---------- 9. BẠN: bản khắc đảo màu. Khung màn hình là cái miệng của chính người đang chơi: môi, răng, lưỡi. Trong họng lơ lửng mấy thứ quen của màn hình.
  ban: {
    P: { nen: '#231a16', vach: '#382b23', lop: ['#3c2e26', '#33261f', '#2b201a', '#17100d'], tuong: '#7c2c22', moiS: '#a84a38', net: '#f1e4c8', sau: '#0e0a08', sang: '#fbf3e0', rang: '#efe2c5', rangT: '#b9a582', son: '#c9472f', luoi: '#5f241d', luoiS: '#8a3b2f' },
    tinh(g, b) {
      const { w, h, u, hx, tren, muc, r, P } = b, cx = hx, cy = lan(tren, muc, .5);
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      // họng sâu hun hút: vân gỗ đồng tâm khắc nét trắng rất mờ, thưa ở giữa
      khac(g, P.vach, t => { for (let i = 2; i < 17; i++) { const R = i * 26 * u, n = 3 + i % 3; for (let k = 0; k < n; k++) { const a = k / n * HAI + i * 1.3 + r() * .5; t(s => { const q = a + s * (HAI / n * .74), v = R * (1 + .03 * Math.sin(q * 5 + i)); return [cx + Math.cos(q) * v * .92, cy + Math.sin(q) * v * 1.12]; }, haiDau((1.4 + i * .12) * u), 26); } } });
      khungMieng(g, b); giay(g, b, 'rgba(0,0,0,.2)', 'rgba(241,228,200,.09)');
    },
    moi(g, b) { hamTren(g, b); },
    vat: [{ bay: 1, x: .16, y: .335, xn: -.86, yn: .3, s: 25, q: -.1, ve: conTro }, { bay: 1, x: .86, y: .36, xn: .84, yn: .3, s: 27, q: .12, ve: cucPin, them: vachPin }, { bay: 1, x: .5, y: .315, xn: 0, yn: .325, s: 17, q: .16, ve: oThongBao }, { bay: 1, x: .1, y: .56, xn: -.9, yn: .62, s: 21, q: .1, ve: songMang }, { bay: 1, x: .92, y: .6, xn: .88, yn: .62, s: 22, q: -.12, ve: oThongBao }],
    dong(c, b, t) { luoiBan(c, b, t); },
    truoc(c, b) { c.drawImage(b.duoi, 0, b.h - b.duoiH, b.w, b.duoiH); },
  },
};

// ================= Đồ nghề của từng bụng =================
function hongCaVoi(g, b) { // môi dưới rộng, dưới môi là các rãnh họng chạy xuống
  const { u, hx, hy, hr, ry, P } = b; khac(g, P.lop[0], t => { const n = Math.round(hr / (9 * u)); for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1, v = Math.sqrt(1 - s * s * .94), x = hx + s * hr * 1.02, y = hy + v * (ry + 12 * u); t(cong2(x, y, x + s * 4 * u, y + 26 * u, x - s * 12 * u, y + (44 + 26 * v + 10 * Math.sin(i * 2.3)) * u), motDau(4.6 * u), 10); } });
  mang(g, P.lop[1], P.net, 3.2 * u, bauD(hx, hy, hr * 1.08, ry + 15 * u), 70, P.sang); loHong(g, b, P.sau, P.net, P.lop[3]);
}
function songLon(g, b, k) { // sóng thuỷ ba: ngọn dựng lên rồi cuộn lại, sống sóng có vân song song, chân sóng có bọt
  const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .42; g.fillStyle = P.nuoc[k]; g.fillRect(0, y0 + 8 * u, W, b.cao);
  const con = (x, L, H) => {
    const f = ho([[x, y0 + 9 * u], [x + L * .22, y0 + 2 * u], [x + L * .46, y0 - H * .62], [x + L * .7, y0 - H], [x + L * .93, y0 - H * .8], [x + L * 1.02, y0 - H * .34], [x + L * .92, y0 - H * .1], [x + L * .8, y0 - H * .28], [x + L * .78, y0 - H * .06], [x + L * .88, y0 + 7 * u], [x + L * 1.06, y0 + 9 * u]]);
    dien(g, P.nuoc[k], c => { duong(f, 60, false)(c); c.lineTo(x + L * 1.06, y0 + 20 * u); c.lineTo(x, y0 + 20 * u); c.closePath(); }); khac(g, P.net, t => t(f, s => (2 + 1.6 * Math.sin(PI * s)) * u, 60));
    khac(g, P.sang, t => { for (let i = 0; i < 3; i++) { const d = (5 + i * 6.5) * u; t(ho([[x + L * (.2 + i * .06), y0 + (4 + i * 3) * u], [x + L * (.44 + i * .03), y0 - H * .62 + d], [x + L * .7, y0 - H + d], [x + L * (.9 - i * .03), y0 - H * .8 + d]]), haiDau((3 - i * .4) * u), 18); } });
    // bọt: mấy móng tròn ở đầu ngọn sóng
    for (const [a, d, R] of [[1.02, -.36, 4.4], [.94, -.12, 3.6], [1.1, -.16, 2.6]]) mang(g, P.sang, P.net, 1.4 * u, tronD(x + L * a, y0 + H * d, R * u), 14);
    khac(g, P.sang, t => { t(cong2(x + L * .5, y0 + 16 * u, x + L * .74, y0 + 10 * u, x + L, y0 + 17 * u), haiDau(2.6 * u), 10); t(cong2(x + L * .06, y0 + 22 * u, x + L * .3, y0 + 16 * u, x + L * .56, y0 + 24 * u), haiDau(2.4 * u), 10); });
  };
  for (let x = -b.chu; x < W + b.chu; x += b.chu) { con(x + k * 20 * u, b.chu * .5, 34 * u); con(x + b.chu * .5 + k * 20 * u, b.chu * .5, 23 * u); }
}
function thuyen(g, P) { // thuyền gỗ có vẽ mắt ở mũi, thắp đèn: nó vẫn nghĩ mình đang ra khơi
  thanhP(g, P.goT, P.net, .025, thang(.02, .1, .05, -.98), () => .07, 6); mang(g, P.sang, P.net, .05, kin([[.1, -.94], [.1, -.94], [.6, -.5], [.72, -.08], [.72, -.08], [.12, -.02], [.12, -.02], [.2, -.5]]), 34); khac(g, P.lop[1], t => { t(cong2(.2, -.66, .42, -.58, .5, -.54), haiDau(.04), 6); t(cong2(.2, -.36, .5, -.32, .66, -.28), haiDau(.04), 6); });
  mang(g, P.go, P.net, .06, kin([[-1.05, -.18], [-1.05, -.18], [-.5, .08], [.4, .1], [1.05, -.22], [1.05, -.22], [.78, .3], [.4, .46], [-.4, .46], [-.8, .28]]), 48, P.sang); khac(g, P.goT, t => { t(cong2(-.9, .06, 0, .34, .92, .02), haiDau(.06), 14); t(cong2(-.72, .24, 0, .44, .74, .2), haiDau(.05), 12); });
  mang(g, P.sang, P.net, .045, bauD(-.62, .1, .15, .1), 18); dien(g, P.net, tronP(-.64, .1, .055)); vien(g, P.net, .035, c => { c.moveTo(-.9, -.14); c.lineTo(-.92, -.46); }); mang(g, '#e9b43c', P.net, .045, bauD(-.92, -.56, .1, .13), 16);
}
function chaiThu(g, P) { mang(g, '#a9cbb4', P.net, .1, kin([[-.95, -.32], [.2, -.34], [.42, -.14], [.86, -.13], [.86, -.13], [.86, .13], [.86, .13], [.42, .14], [.2, .34], [-.95, .32], [-1.06, 0]]), 50, P.sang); mang(g, P.xuong, P.net, .06, kin([[-.72, -.16], [-.72, -.16], [.12, -.14], [.12, -.14], [.12, .16], [.12, .16], [-.72, .16], [-.72, .16]]), 28); khac(g, P.net, t => { for (const y of [-.05, .06]) t(thang(-.6, y, 0, y + .01), haiDau(.045), 4); }); mang(g, P.go, P.net, .07, kin([[.86, -.1], [.86, -.1], [1.08, -.1], [1.08, -.1], [1.08, .1], [1.08, .1], [.86, .1], [.86, .1]]), 20); }
function moNeo(g, P) { thanhP(g, P.goT, P.net, .03, t => [Math.sin(t * 6) * .025, t * .9], () => .055, 14); const m = P.xuongT; mang(g, m, P.net, .06, t => { const a = t * HAI; return [Math.cos(a) * .13, .98 + Math.sin(a) * .13]; }, 20); dien(g, P.net, tronP(0, .98, .06)); thanhP(g, m, P.net, .05, thang(0, 1.1, 0, 1.92), () => .12, 6); thanhP(g, m, P.net, .05, thang(-.3, 1.24, .3, 1.24), () => .1, 4); thanhP(g, m, P.net, .05, cong2(-.5, 1.56, 0, 2.3, .5, 1.56), t => .1 + .05 * Math.sin(t * PI), 18); for (const s of [-1, 1]) mang(g, m, P.net, .05, kin([[s * .62, 1.42], [s * .62, 1.42], [s * .34, 1.58], [s * .34, 1.58], [s * .58, 1.76], [s * .58, 1.76]]), 20); }

// Ngọn lửa ba lưỡi như đao lửa chạm đình làng. x,y = giữa gốc, W = nửa bề rộng, lat = ngả trái hay phải. Đường bao để hở ở gốc nên các ngọn xếp chồng không lộ vạch chân.
const LUA = [[-.95, 0], [-1.18, .25, -.74, .34, -.82, .64], [-.6, .54, -.5, .44, -.48, .3], [-.5, .62, -.04, .68, .14, 1.06], [.1, .8, .44, .66, .44, .36], [.52, .5, .74, .54, .82, .78], [.86, .52, 1.14, .3, .95, 0]];
const LOI = [[-.52, 0], [-.7, .2, -.34, .3, -.36, .46], [-.24, .4, -.2, .34, -.18, .28], [-.18, .46, .04, .5, .1, .74], [.1, .56, .3, .44, .3, .2], [.42, .3, .5, .32, .56, .48], [.58, .28, .68, .16, .52, 0], [.3, -.2, -.3, -.2, -.52, 0]];
const vach = (ds, x, y, W, H, lat) => c => { const X = a => x + a * W * lat, Y = d => y - d * H; ds.forEach((p, i) => i ? c.bezierCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), X(p[4]), Y(p[5])) : c.moveTo(X(p[0]), Y(p[1]))); };
function ngonLua(g, x, y, W, H, lat, mau, loi, net, w) {
  const f = vach(LUA, x, y, W, H, lat); dien(g, mau, f); dien(g, loi, vach(LOI, x, y + 1, W, H, lat)); vien(g, net, w, f); g.save(); g.translate(w * .25, w * .3); vien(g, net, w * .6, f); g.restore();
}
function hongRong(g, b) { // viền họng là một vòng ngọn lửa, râu rồng cuộn ra hai bên
  const { u, hx, hy, hr, ry, P, ngang, X } = b, n = Math.round(hr / (11 * u));
  for (let j = 1; j >= 0; j--) for (let i = 0; i <= n; i++) { const a = lan(PI * .985, PI * .015, (i + j * .5) / n); if (a < 0) continue; const ca = Math.cos(a), sa = Math.sin(a), x = hx + ca * hr, y = hy + sa * ry * .8, l = (22 + (i % 3) * 8 + j * 16) * u * (.7 + .5 * sa), k = 11 * u, q = lan(a, PI / 2, .45), c = Math.cos(q), s = Math.sin(q), e = (i & 1 ? 1 : -1) * 6 * u; mang(g, P.lua[j ? 2 : i % 2], P.net, 2 * u, kin([[x - s * k, y + c * k], [x - s * k, y + c * k], [x + c * l * .5 - s * (k * .7 - e), y + s * l * .5 + c * (k * .7 - e)], [x + c * l - s * -e, y + s * l + c * -e], [x + c * l - s * -e, y + s * l + c * -e], [x + c * l * .5 + s * (k * .7 + e), y + s * l * .5 - c * (k * .7 + e)], [x + s * k, y - c * k], [x + s * k, y - c * k]]), 30, P.sang); }
  loHong(g, b, P.sau, P.net, P.lop[2]);
  haiBen(g, b, () => { const x = hx + hr * 1.02, x1 = ngang ? x + 150 * u : X - 26 * u, y1 = hy + (ngang ? 96 : 128) * u, f = t => t < .62 ? cong3(x, hy - 10 * u, x + (ngang ? 70 : 34) * u, hy - 26 * u, x1 + 34 * u, y1 - 70 * u, x1 + 13 * u, y1)(t / .62) : [x1 - 3 * u + Math.cos((t - .62) / .38 * 6.6) * (16 - (t - .62) / .38 * 11) * u, y1 + Math.sin((t - .62) / .38 * 6.6) * (16 - (t - .62) / .38 * 11) * u]; thanhP(g, P.lua[0], P.net, 2 * u, f, t => (9 - 6 * t) * u, 60); });
}
function mayBay(g, P) { // máy bay cánh bằng bé xíu mắc trên sóng lửa
  mang(g, P.lop[0], P.net, .07, kin([[.62, -.08], [.62, -.08], [.98, -.52], [1.12, -.5], [1.02, .02], [1.02, .02]]), 28, P.sang); mang(g, P.sang, P.net, .085, kin([[-1.1, .06], [-.96, -.16], [-.5, -.24], [.5, -.18], [1.06, -.04], [1.08, .06], [.4, .22], [-.6, .24], [-.98, .18]]), 48); mang(g, P.lop[1], P.net, .07, kin([[-.22, .06], [-.22, .06], [.2, .04], [.2, .04], [.62, .62], [.62, .62], [.36, .64], [.36, .64]]), 30, P.sang); for (let i = 0; i < 5; i++) dien(g, P.net, bauP(-.46 + i * .2, -.06, .05, .055)); dien(g, P.net, c => { c.moveTo(-.98, -.08); c.quadraticCurveTo(-.84, -.17, -.7, -.16); c.lineTo(-.72, -.04); c.closePath(); });
}
function trangPhao(g, P) { // tràng pháo tép: Tép Riu nhìn thấy chắc giật mình
  thanhP(g, P.lua[1], P.net, .02, t => [Math.sin(t * 5) * .03, t * 1.95], () => .045, 14); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const y = .42 + i * .21; g.save(); g.translate(s * .05, y); g.rotate(s * -.62); mang(g, i % 3 === 2 ? P.lua[0] : P.lop[1], P.net, .045, kin([[-.07 + s * .17, -.02], [-.07 + s * .17, -.02], [.07 + s * .17, -.02], [.07 + s * .17, -.02], [.07 + s * .17, .27], [.07 + s * .17, .27], [-.07 + s * .17, .27], [-.07 + s * .17, .27]]), 18, P.sang); g.restore(); }
}
function caiDieu(g, P) { vien(g, P.net, .035, c => { c.moveTo(0, 0); c.quadraticCurveTo(-.1, .4, 0, .8); }); mang(g, P.lua[0], P.net, .06, kin([[0, .72], [0, .72], [.62, 1.16], [.62, 1.16], [0, 1.66], [0, 1.66], [-.62, 1.16], [-.62, 1.16]]), 32, P.sang); dien(g, P.lop[1], c => { c.moveTo(0, .8); c.lineTo(.5, 1.16); c.lineTo(0, 1.16); c.closePath(); c.moveTo(0, 1.58); c.lineTo(-.5, 1.16); c.lineTo(0, 1.16); c.closePath(); }); khac(g, P.net, t => { t(thang(0, .74, 0, 1.64), deu(.04), 3); t(thang(-.58, 1.16, .58, 1.16), deu(.04), 3); }); vien(g, P.lop[2], .055, c => { c.moveTo(0, 1.66); c.bezierCurveTo(.3, 1.8, -.24, 1.94, .08, 2.12); }); }

// --- Miệng người chơi ---
function rang(g, x, y0, y1, k, P, u, kieu) { // kieu: 0 răng cửa · 1 răng nanh · 2 răng hàm. y0 = chân răng, y1 = đầu răng
  const d = y1 - y0, f = kieu === 1 ? [[x - k, y0], [x - k, y0], [x + k, y0], [x + k, y0], [x + k * .72, y0 + d * .62], [x + k * .08, y1 + d * .06], [x - k * .72, y0 + d * .62]] : [[x - k, y0], [x - k, y0], [x + k, y0], [x + k, y0], [x + k * .98, y0 + d * .82], [x + k * .6, y1], [x - k * .6, y1], [x - k * .98, y0 + d * .82]]; mang(g, P.rang, P.sau, 2.6 * u, kin(f), 34);
  khac(g, P.rangT, t => { t(cong2(x + k * .62, y0 + d * .12, x + k * .7, y0 + d * .5, x + k * .54, y0 + d * .84), haiDau(3 * u), 8); if (kieu === 2) t(cong2(x - k * .3, y1 - d * .22, x, y1 - d * .08, x + k * .3, y1 - d * .22), haiDau(2.6 * u), 6); });
}
const hangRang = (b, xa) => { const { hx, u } = b, ds = []; let x = hx, i = 0; while (x - hx < xa) { const k = [17, 16, 14.5, 15, 16, 17][Math.min(i, 5)] * u * (i > 5 ? 1 - Math.min(.4, (i - 5) * .05) : 1); ds.push([x - hx + k, k * .97, i === 2 ? 1 : i > 2 ? 2 : 0]); x += k * 2; i++; } return ds; }; // từ giữa ra: hai cửa, nanh, hàm
const vetMoi = (g, f, n, dl, mau, w, b) => luoc(g, mau, f, n, dl, w, b.r, .12);
function khungMieng(g, b) { // môi viền quanh màn hình (phần nằm sau con vật); hàm dưới khắc riêng để đè lên lưỡi
  const { w, h, u, hx, hy, ry, muc, P, X } = b, xa = X - hx, day = Math.max(15 * u, b.le * .72), y0 = hy - ry - 8 * u;
  const hoc = k => t => { const a = t * HAI, c = Math.cos(a), s = Math.sin(a), e = Math.pow(Math.pow(Math.abs(c), 4.6) + Math.pow(Math.abs(s), 4.6), -1 / 4.6), cy = lan(y0, muc + 60 * u, .5); return [hx + c * e * (xa - day + k), cy + s * e * ((muc + 60 * u - y0) / 2 + 24 * u + k)]; };
  g.beginPath(); g.rect(-9, -9, w + 18, h + 18); duong(hoc(0), 90)(g); g.fillStyle = P.tuong; g.fill('evenodd');
  vetMoi(g, hoc(3 * u), 120, 24 * u, P.moiS, 5 * u, b); vetMoi(g, hoc(34 * u), 110, 34 * u, P.lop[3], 5 * u, b); vanh(g, P.net, 3.4 * u, hoc(0), 110); vanh(g, P.luoi, 3 * u, hoc(-7 * u), 110);
  if (b.le > 90 * u) haiBen(g, b, () => khac(g, P.moiS, t => { for (let i = 0; i < 9; i++) { const x = hx + xa - i * day * .1, k = i * 9 * u; t(cong2(x, y0 + 44 * u + k, x - 26 * u, lan(y0, muc, .5), x, muc - 24 * u - k), haiDau(3.4 * u), 18); } })); // thớ cơ má
  // hàm dưới: ảnh riêng, vẽ sau lưỡi
  const H = h - muc + 34 * u, a = document.createElement('canvas'); a.width = Math.ceil(w * b.d); a.height = Math.ceil(H * b.d); const q = a.getContext('2d'); q.scale(b.d, b.d); q.translate(0, -(h - H)); b.duoi = a; b.duoiH = H;
  const yr = x => muc + 14 * u + Math.pow(Math.abs(x) / xa, 2.4) * -26 * u, loi = k => [...Array(13)].map((_, i) => { const s = i / 6 - 1, x = s * (xa + 10); return [hx + x, yr(x) + 25 * u + k]; });
  dien(q, P.tuong, c => { duong(ho(loi(0)), 60, false)(c); c.lineTo(w + 30, h + 9); c.lineTo(-30, h + 9); c.closePath(); });
  for (const [x, k, kieu] of hangRang(b, xa)) for (const s of [-1, 1]) rang(q, hx + s * x, yr(x) + 30 * u, yr(x) - (kieu === 1 ? 9 : 3) * u, k, P, u, kieu);
  dien(q, P.luoi, c => { duong(ho(loi(-4 * u)), 60, false)(c); const d = loi(12 * u); for (let i = d.length - 1; i >= 0; i--) c.lineTo(...d[i]); c.closePath(); }); khac(q, P.net, t => { t(ho(loi(-4 * u)), deu(3 * u), 70); }); dien(q, P.tuong, c => { duong(ho(loi(9 * u)), 60, false)(c); c.lineTo(w + 30, h + 9); c.lineTo(-30, h + 9); c.closePath(); }); khac(q, P.net, t => t(ho(loi(9 * u)), s => (3.6 + Math.sin(s * 17)) * u, 70)); luoc(q, P.moiS, ho(loi(13 * u)), 70, 26 * u, 5.4 * u, b.r, .1); luoc(q, P.lop[3], t => { const p = ho(loi(0))(1 - t); return [p[0], h - 2]; }, 60, 30 * u, 6 * u, b.r, .1);
}
function hamTren(g, b) { // hàm trên đè gốc đuôi: ba cái đuôi thò ra từ kẽ răng của người chơi
  const { w, u, hx, hy, ry, P, X } = b, xa = X - hx, yl = x => hy - ry * 1.12 - 6 * u + Math.pow(Math.abs(x) / xa, 2.2) * 20 * u, bo = k => [...Array(13)].map((_, i) => { const x = (i / 6 - 1) * (xa + 10); return [hx + x, yl(x) + k]; });
  for (const [x, k, kieu] of hangRang(b, xa)) for (const s of [-1, 1]) rang(g, hx + s * x, yl(x) - 6 * u, Math.max(yl(x) + 24 * u, hy + (kieu === 1 ? 6 : 3) * u + Math.pow(x / xa, 2.2) * 12 * u), k, P, u, kieu);
  dien(g, P.luoi, c => { duong(ho(bo(4 * u)), 60, false)(c); c.lineTo(w + 30, -9); c.lineTo(-30, -9); c.closePath(); }); khac(g, P.net, t => t(ho(bo(4 * u)), deu(3 * u), 70));
  dien(g, P.tuong, c => { duong(ho(bo(-9 * u)), 60, false)(c); c.lineTo(w + 30, -9); c.lineTo(-30, -9); c.closePath(); }); khac(g, P.net, t => t(ho(bo(-9 * u)), s => (3.6 + Math.sin(s * 15)) * u, 70)); luoc(g, P.moiS, t => ho(bo(-13 * u))(1 - t), 80, 24 * u, 5.4 * u, b.r, -.1); luoc(g, P.lop[3], ho(bo(-9 * u).map(p => [p[0], 2])), 70, 26 * u, 6 * u, b.r, .1);
}
function luoiBan(c, b, t) { // cái lưỡi nhấp nhô ngay dưới chân các con
  if (!b.luoi) { const { u, P } = b, R = Math.min(b.X - b.hx - b.le * .4, 300 * u), H = 96 * u, a = document.createElement('canvas'); a.width = R * 2.1 * b.d; a.height = H * b.d; const g = a.getContext('2d'); g.scale(b.d, b.d); g.translate(R * 1.05, 0);
    const f = kin([[-R, H + 10], [-R * .96, H * .5], [-R * .6, H * .16], [-R * .16, H * .1], [0, H * .17], [R * .16, H * .1], [R * .6, H * .16], [R * .96, H * .5], [R, H + 10]]); mang(g, P.luoi, P.net, 3 * u, f, 70, P.luoiS); khac(g, P.net, q => q(cong2(0, H * .22, 3 * u, H * .5, 0, H * .92), motDau(4 * u), 10)); khac(g, P.luoiS, q => { for (let j = 0; j < 5; j++) for (let i = -9; i <= 9; i++) { const x = (i + (j & 1) * .5) * R * .1, y = H * (.3 + j * .13) + Math.abs(i) * Math.abs(i) * .28 * u; if (Math.abs(x) > 8 * u && Math.abs(x) < R * .86) q(cong2(x - 4 * u, y, x, y - 4 * u, x + 4 * u, y), haiDau(3 * u), 5); } }); b.luoi = a; b.luoiR = R; b.luoiH = H; }
  const z = 1 + .035 * Math.sin(t * 1.5); c.drawImage(b.luoi, b.hx - b.luoiR * 1.05, b.muc + 22 * b.u - b.luoiH * .72 * z, b.luoiR * 2.1, b.luoiH * z);
}
function conTro(g, P) { mang(g, P.nen, P.net, .11, kin([[-.5, -.92], [-.5, -.92], [.62, .1], [.62, .1], [.14, .18], [.14, .18], [.42, .78], [.42, .78], [.12, .92], [.12, .92], [-.14, .3], [-.14, .3], [-.5, .58], [-.5, .58]]), 56); khac(g, P.rangT, t => t(cong2(-.3, -.5, -.32, 0, -.32, .24), haiDau(.09), 8)); }
function cucPin(g, P) { mang(g, P.nen, P.net, .1, kin([[-.94, -.42], [-.94, -.42], [.74, -.44], [.74, -.44], [.76, .44], [.76, .44], [-.94, .42], [-.94, .42]]), 32); mang(g, P.net, P.net, .05, kin([[.84, -.18], [.84, -.18], [1.02, -.16], [1.02, .16], [.84, .18], [.84, .18]]), 20); }
function vachPin(c, t, P) { c.fillStyle = P.son; const n = Math.floor(t * .7) % 4; for (let i = 0; i <= n; i++) c.fillRect(-.78 + i * .37, -.26, .26, .52); } // cục pin sạc mãi không đầy
function oThongBao(g, P) { mang(g, P.nen, P.net, .13, kin([[-.8, -.72], [-.72, -.8], [.6, -.8], [.78, -.7], [.8, .66], [.7, .8], [-.7, .8], [-.8, .7]]), 40); khac(g, P.rangT, t => { t(thang(-.46, -.2, .34, -.2), haiDau(.14), 4); t(thang(-.46, .14, .44, .14), haiDau(.14), 4); t(thang(-.46, .46, .1, .46), haiDau(.14), 4); }); mang(g, P.son, P.net, .1, tronD(.74, -.74, .34), 22); }
function songMang(g, P) { khac(g, P.net, t => { for (let i = 0; i < 3; i++) t(cung(0, .62, .5 + i * .36, .5 + i * .36, PI * 1.24, PI * 1.76), haiDau(.24), 16); }); dien(g, P.son, tronP(0, .5, .19)); }
