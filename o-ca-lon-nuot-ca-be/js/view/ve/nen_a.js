// BẢN KHẮC BỤNG 1–3: cá cờ, ếch, rắn. Cách đọc b và cấu trúc một bụng: xem đầu nen_chung.js.
import { G, kep, lan, thang, cong2, cong3, cung, kin, ho, tronD, bauD, duong, haiDau, motDau, deu, khac, vet, dien, vien, vanh, mang, tronP, bauP, luoc, xoanP, canhSen, laSen, thanhP } from './khac.js';
import { mep, haiBen, thanhBung, gan, giay, canhGa, loHong, daiMoi, mepMoi, bongBong, matNuoc } from './nen_chung.js';
const PI = Math.PI, HAI = PI * 2;

export const BUNG_A = {
  // ---------- 1. CÁ CỜ: ấm và tò mò. Cổ họng là bông sen úp ngược, thành bụng là vảy tròn tan dần vào giữa. Con cá này từng cắn câu mà thoát.
  caco: {
    P: { nen: '#fae3ce', vach: '#f2cfb9', lop: ['#f5c3b0', '#eda18f', '#dd8071', '#c96659', '#b85650', '#a54a47'], tuong: '#8f3d3d', net: '#7d2f30', sau: '#43161c', sang: '#fdf1e2', vang: '#f2cd7c', nuoc: ['#f3b5a3', '#e79684', '#d57868'] },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, ry, r, P } = b;
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      const s = 26 * u; khac(g, P.vach, t => { for (let j = 0, y = hy; y < h + s; y += s * .62, j++) for (let x = (j & 1) * s * .5 - s; x < w + s; x += s) if (r() < Math.pow(gan(b, x, y), 2.4) * .95) t(cung(x, y, s * .46, s * .5, .25, PI - .25), haiDau(2.3 * u), 8); });
      thanhBung(g, b, P.lop[3], mep(b, 26 * u));
      const vay = (x, y, q, m) => { mang(g, P.lop[m], P.net, (1.5 + Math.min(m, 3) * .4) * u, tronD(x, y, q), 22, m < 4 ? P.sang : null); khac(g, m < 2 ? P.sang : m < 4 ? P.net : P.lop[m - 2], t => { t(cung(x, y, q * .68, q * .68, 2.1, 4.6), haiDau((1.9 + m * .2) * u), 8); t(cung(x, y, q * .36, q * .36, 2, 4.8), haiDau(1.7 * u), 7); }); };
      // hàng vảy phủ kín phía trên họng, càng lên càng tối
      for (let y = -10 * u, k = 0; y < hy + 2; y += 15 * u, k++) { const m = kep(Math.round((hy - y) / (24 * u)), 2, 5); for (let x = hx - Math.ceil(hx / (30 * u)) * 30 * u + (k & 1) * 15 * u; x < w + 20 * u; x += 30 * u) vay(x, y, 17 * u, m); }
      haiBen(g, b, () => {
        for (let j = 0; j < 6; j++) { // vảy lớn và đậm dần ra phía mép ngoài
          const R = u * (13 + j * 6), f = mep(b, u * (j * 15 + j * j - 1)), n = Math.round((h + b.le) / (R * 1.42));
          for (let i = 0; i < n; i++) { const p = f((i + (j & 1 ? .5 : 0)) / n), q = R * (.9 + r() * .22); if (p[0] - q > X || p[1] - q > h || p[1] + q < 0) continue; vay(p[0], p[1], q, j); }
        }
      });
      canhGa(g, b, 126 * u, P.tuong, P.sau, 3.4 * u);
      if (b.le > 150 * u) haiBen(g, b, () => { for (let i = 0; i < 6; i++) { const y = h * (.2 + i * .125), x = X - b.le + 150 * u; thanhP(g, '#a04a47', P.sau, 2 * u, cong2(X + 20, y - 40 * u, lan(x, X, .4), y - 44 * u, x + 10 * u, y + 34 * u), t => (13 - t * 10) * u, 18); } }); // xương dăm lấp ló sau cánh gà
      if (!b.boQua.hong) { vongSen(g, b, 0, 1.03, .42, .36, P.lop[1], P.lop[3], .5); vongSen(g, b, 0, 1, .32, .34, P.lop[0], P.lop[2], 0); vongSen(g, b, 0, .98, .19, .26, P.sang, P.lop[1], .5); loHong(g, b, P.sau, P.net, P.net); }
      luoiCau(g, b); giay(g, b, 'rgba(150,70,50,.1)');
    },
    moi(g, b) { const { P, u } = b; vongSen(g, b, 1, 1.12, .34, .3, P.sang, P.lop[1], .5); vongSen(g, b, 1, 1.24, .34, .38, P.lop[0], P.lop[2], 0); vongSen(g, b, 1, 1.5, .34, .4, P.lop[1], P.lop[3], .5); },
    song: { chu: 184, cao: 74, gan: .3, dinh: .16, nhanh: 7, ve(g, b, k) { // sóng vảy, cứ bốn con sóng lại có một ngọn cuộn
      const { P, u } = b, s = b.chu / 4, R = s * .58, y = b.cao * .16 + R; g.fillStyle = P.nuoc[k]; g.fillRect(0, y, b.w + b.chu, b.cao);
      for (let i = 0; i * s <= b.w + b.chu * 2; i++) { const x = i * s, m = i % 4, q = R * [1, .94, 1.05, .97][m], f = cung(x, y, q, q * [1, .95, 1.04, 1][m], PI, HAI);
        dien(g, P.nuoc[k], tronP(x, y, q)); khac(g, P.net, t => t(f, haiDau(3 * u), 18));
        khac(g, P.sang, t => { if (m === 2) xoanP(t, x, y - q * .2, q * .56, 1.2, 2.5 * u, 1, 2.7); else for (let e = 1; e < 4; e++) t(cung(x, y, q * (1 - e * .24), q * (1 - e * .23), PI * 1.09, PI * (1.9 - e * .02)), haiDau((2.5 - e * .3) * u), 9); }); }
    } },
    vat: [{ hang: 0, x: .13, xn: .25, s: 25, y: -.2, q: -.25, ve: phaoCau }, { hang: 1, x: .88, xn: .7, s: 24, y: 0, q: .12, ve: thuyenSen }],
    dong(c, b, t) { bongBong(c, b, t, b.P.sang, b.P.lop[1], 8); },
  },

  // ---------- 2. ẾCH: ngộ nghĩnh. Hai bên là lá sen chồng lá sen, lưỡi hồng cuộn cạnh họng. Ếch ngồi đáy giếng: nuốt luôn cái gàu và cái vung.
  ech: {
    P: { nen: '#e9eec7', vach: '#d7e0ad', la: ['#c6d78f', '#a3c06f', '#7ba65c', '#568e5b'], tuong: '#2f5c43', net: '#1f4234', sau: '#132a22', sang: '#f5f8df', luoi: '#e99a88', luoiT: '#b04f49', nuoc: ['#b5d6a4', '#8cbf94', '#62a284'], tro: '#c9b48a' },
    tinh(g, b) {
      const { w, h, X, u, hx, hy, r, P, ngang } = b;
      g.fillStyle = P.nen; g.fillRect(0, 0, w, h);
      // vòng nước lan như mưa rơi mặt ao, thưa dần vào giữa
      khac(g, P.vach, t => { for (let i = 0; i < 60; i++) { const x = r() * w, y = hy + r() * (h - hy); if (r() > Math.pow(gan(b, x, y), 1.8)) continue; const R = (12 + r() * 20) * u; for (let j = 0; j < 3; j++) { const k = R * (1 - j * .32), a = r() * 6; t(cung(x, y, k, k * .42, a, a + 4.6), haiDau(2 * u), 16); } } });
      thanhBung(g, b, P.la[3], mep(b, 24 * u));
      // da ếch phía trên họng: nốt sần so le
      for (let y = 4 * u, k = 0; y < hy; y += 17 * u, k++) for (let x = (k & 1) * 17 * u; x < w; x += 34 * u) mang(g, P.la[2], P.net, 1.4 * u, bauD(x + (r() - .5) * 9 * u, y, (5 + r() * 4) * u, (3.6 + r() * 2.4) * u), 14, P.la[1]);
      haiBen(g, b, () => {
        for (let j = 0; j < 4; j++) { const f = mep(b, u * (j * 28 - 2)), R0 = (25 + j * 13) * u, n = Math.round((h + b.le) / (R0 * 1.45));
          for (let i = 0; i < n; i++) { const p = f((i + r() * .5 + (j & 1 ? .4 : 0)) / n), R = R0 * (.82 + r() * .4); if (p[0] - R > X || p[1] - R > h || p[1] + R < 0) continue; laSen(g, p[0], p[1], R, r() * 6, P.la[j], P.net, j < 2 ? P.la[j + 1] : P.la[j - 2], (1.5 + j * .35) * u, .8 + r() * .2, r() < .3 ? .2 : 0); } }
        if (ngang) for (let i = 0; i < 2; i++) nuSen(g, hx + b.hr * 1.26 + i * 74 * u, hy + (72 + i * 44) * u, 20 * u, P, -.3 + i * .5);
      });
      canhGa(g, b, 128 * u, P.tuong, P.sau, 3.4 * u);
      if (b.le > 150 * u) haiBen(g, b, () => { for (let i = 0; i < 4; i++) laSen(g, X - (10 + (i & 1) * 46) * u, h * (.16 + i * .24), 84 * u, 2 + i, '#386a4b', P.sau, '#477d57', 2.2 * u, .95, 0); });
      if (!b.boQua.hong) hongEch(g, b); giay(g, b, 'rgba(40,80,40,.1)');
    },
    moi(g, b) { // hàm trên của ếch: dải môi xanh, hàng răng cưa bé tí
      const { u, P, r } = b, f = mepMoi(b), F = daiMoi(b, 26 * u); mang(g, P.la[2], P.net, 3 * u, F, 60, P.sang);
      khac(g, P.net, t => { t(f, haiDau(4.6 * u), 50); t(s => [f(s)[0], f(s)[1] - (11 + 5 * Math.sin(s * PI)) * u], haiDau(2.6 * u), 50); for (let i = 2; i < 40; i++) { const p = f(i / 41); t(thang(p[0], p[1] - 1, p[0] + (r() - .5) * 3 * u, p[1] + 4.5 * u), motDau(3.2 * u), 3); } });
      khac(g, P.la[0], t => t(s => [f(s)[0], f(s)[1] - (23 + 7 * Math.sin(s * PI)) * u], haiDau(3.4 * u), 50));
    },
    song: { chu: 260, cao: 84, gan: .32, dinh: .24, nhanh: 6, ve(g, b, k) { // mặt ao: sóng dẹt, bèo tấm, lá súng
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .24, f = x => y0 + (Math.sin(x / b.chu * HAI) * 5 + Math.sin(x / b.chu * HAI * 3 + 1) * 2.4) * u;
      matNuoc(g, b, P.nuoc[k], P.net, f, x => (2 + 1.1 * Math.sin(x / b.chu * HAI * 2)) * u);
      for (let x0 = -b.chu; x0 < W + b.chu; x0 += b.chu) { const q = (a, d, l, m) => t => t(cong2(x0 + a * u, f(x0 + a * u) + d * u, x0 + (a + l * .5) * u, f(x0 + (a + l * .5) * u) + (d + 5) * u, x0 + (a + l) * u, f(x0 + (a + l) * u) + d * u), haiDau(m * u), 10);
        khac(g, P.sang, t => { q(12, 10, 60, 2.6)(t); q(96, 14, 44, 2.2)(t); q(170, 9, 66, 2.6)(t); q(40, 26, 50, 2)(t); q(210, 27, 44, 2)(t); }); khac(g, P.net, t => { q(60, 20, 40, 1.6)(t); q(140, 30, 60, 1.6)(t); });
        const xl = x0 + (60 + k * 70) * u; laSen(g, xl, f(xl) + 7 * u, 25 * u, 5.6, P.la[1 + (k + 1) % 2], P.net, P.la[3], 1.9 * u, .3, .22); for (const a of [20, 29, 128, 138, 214]) { const x = x0 + (a + k * 40) * u; mang(g, P.la[0], P.net, 1.1 * u, bauD(x, f(x) + (a % 3) * 2 * u, 4.6 * u, 2.4 * u), 10); } }
    } },
    vat: [{ hang: 1, x: .86, xn: .68, s: 27, y: -.12, q: .1, ve: caiVung }, { treo: 1, s: 42, x: b => b.ngang ? b.hx - b.hr * 1.24 : 33 * b.u, y: b => b.ngang ? b.hy - 40 * b.u : b.hy + 14 * b.u, ve: caiGau }],
    dong(c, b, t) { bongBong(c, b, t, b.P.sang, b.P.la[2], 6); },
  },

  // ---------- 3. RẮN: chật chội. Cả màn là vảy thoi, chỉ khoét ra một khúc ruột chữ S. Rắn và thang: nó nuốt luôn cả cái thang.
  ran: {
    P: { nen: '#f9e9bd', vach: '#e8c877', vay: ['#d69f42', '#c98e36', '#b97a2b', '#a66824'], tuong: '#74401a', net: '#5e2c14', netN: '#8a4d1c', sau: '#3a170f', sang: '#fdf2cf', son: '#b8452e', nuoc: ['#e9b95a', '#d69c3e', '#ba7b2c'] },
    tinh(g, b) {
      const { w, h, u, hx, P } = b, s = 40 * u, e = s * 1.18;
      g.fillStyle = P.vay[3]; g.fillRect(0, 0, w, h);
      for (let j = -1; j * e * .5 < h + e; j++) for (let i = -Math.ceil(hx / s) - 1; hx + i * s < w + s; i++) { const x = hx + (i + (j & 1) * .5) * s, y = j * e * .5, xa = kep((Math.abs(x - hx) - (b.X - hx - b.le) - 20 * u) / (110 * u), 0, 1), k = (Math.abs(((i * 2 + (j & 1)) % 8 + 8) % 8 - 4) + Math.abs((j % 8 + 8) % 8 - 4)) % 4, f = kin([[x, y - e * .5], [x, y - e * .5], [x + s * .47, y], [x + s * .47, y], [x, y + e * .47], [x, y + e * .47], [x - s * .47, y], [x - s * .47, y]]);
        dien(g, P.vay[Math.min(3, (k >> 1) + Math.round(xa * 2.4))], duong(f, 16), 1 * u, .8 * u); vanh(g, xa > .5 ? P.netN : P.net, 1.4 * u, f, 16); if (xa < .7) khac(g, P.vay[0], t => t(cong2(x - s * .3, y - e * .06, x - s * .16, y - e * .24, x, y - e * .34), haiDau(2.2 * u), 6)); if (!k) dien(g, xa > .5 ? P.tuong : P.son, bauP(x, y + e * .02, s * .12, e * .13)); }
      canhGa(g, b, 150 * u, P.tuong, P.sau, 3.4 * u);
      if (b.le > 170 * u) haiBen(g, b, () => khac(g, '#8a5024', t => { const S = 74 * u; for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { const x = b.X - (i + (j & 1) * .5) * S, y = j * S * .62; if (x < b.X - b.le + 186 * u) continue; for (const k of [-1, 1]) t(cong2(x, y - S * .5, x + k * S * .3, y - S * .2, x + k * S * .42, y), haiDau(3.4 * u), 8); } }));
      if (!b.boQua.ruot) ruot(g, b); if (!b.boQua.hong) hongRan(g, b); giay(g, b, 'rgba(90,40,10,.12)');
    },
    moi(g, b) { // vòm miệng rắn: hàng vảy dẹt rủ xuống, hai nanh ở hai mép
      const { u, hx, hy, hr, ry, P } = b, n = Math.round(hr / (13 * u));
      for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 - 1, x = hx + a * hr * 1.02, k = hr * 1.02 / n, y1 = hy + (3.4 - 5 * a * a * a * a) * u, y = hy - ry * 1.15 - 12 * u * (1 - a * a), d = y1 - y; mang(g, P.vay[i & 1 ? 0 : 2], P.net, 2.2 * u, kin([[x - k * .97, y], [x - k * .97, y], [x + k * .97, y], [x + k * .97, y], [x + k * .84, y + d * .8], [x, y + d], [x - k * .84, y + d * .8]]), 26, P.sang); khac(g, P.sang, t => t(cong2(x - k * .5, y + d * .3, x - k * .5, y + d * .66, x - k * .1, y + d * .82), haiDau(2.6 * u), 8)); }
      khac(g, P.net, t => t(cong2(hx - hr * 1.06, hy - ry * 1.1, hx, hy - ry * 1.32 - 24 * u, hx + hr * 1.06, hy - ry * 1.1), haiDau(5 * u), 40));
      haiBen(g, b, () => { const x = hx + hr * .985, S = 118 * u, f = kin([[x - S * .17, hy - S * .3], [x - S * .17, hy - S * .3], [x + S * .15, hy - S * .24], [x + S * .15, hy - S * .24], [x + S * .16, hy + S * .16], [x - S * .1, hy + S * .5], [x - S * .1, hy + S * .5], [x - S * .07, hy + S * .16]]); mang(g, P.sang, P.net, 3 * u, f, 44); khac(g, P.vach, t => t(cong2(x + S * .07, hy - S * .14, x + S * .1, hy + S * .14, x - S * .04, hy + S * .38), haiDau(4 * u), 12)); });
    },
    song: { chu: 150, cao: 60, gan: .36, dinh: .3, nhanh: 9, ve(g, b, k) { // nhớt: lưỡi sóng dài kéo xiên
      const { P, u } = b, W = b.w + b.chu, y0 = b.cao * .3; g.fillStyle = P.nuoc[k]; g.fillRect(0, y0 + 14 * u, W, b.cao);
      for (let x = -b.chu; x < W + b.chu; x += b.chu / 3) { const L = b.chu / 3, f = kin([[x - L * .2, y0 + 18 * u], [x + L * .2, y0 + 2 * u], [x + L * .72, y0 - 9 * u], [x + L * 1.08, y0 - 2 * u], [x + L * .96, y0 + 8 * u], [x + L * 1.1, y0 + 20 * u], [x + L * .4, y0 + 40 * u]]); dien(g, P.nuoc[k], duong(f, 40)); khac(g, P.net, t => t(s => f(s * .56 + .02), haiDau(3 * u), 26)); khac(g, P.sang, t => { t(cong2(x + L * .24, y0 + 7 * u, x + L * .6, y0 - 4 * u, x + L * .94, y0 + 1 * u), haiDau(2.4 * u), 9); t(cong2(x + L * .3, y0 + 17 * u, x + L * .56, y0 + 8 * u, x + L * .82, y0 + 10 * u), haiDau(1.9 * u), 8); }); }
    } },
    vat: [{ hang: 0, x: .12, xn: .25, s: 28, y: -.1, q: -.5, ve: caiThang }, { hang: 1, x: .9, xn: .68, s: 16, y: -.1, q: .3, ve: xucXac }],
  },
};

// ================= Đồ nghề của từng bụng =================
function vongSen(g, b, tren, k, dl, rg, mau, dau, le) { // một vành cánh sen quanh họng; tren=1 là hàng cánh trên rủ xuống, tren=0 là hàng dưới xoè ra
  const { u, hx, hy, hr, ry, P } = b, R = 150 * u, n = Math.round(hr / (21 * u));
  for (let i = 0; i <= n; i++) { const s = (i + le) / n * 2 - 1; if (s > 1.04) continue; const v = Math.sqrt(Math.max(0, 1 - s * s));
    if (tren) canhSen(g, hx + s * hr * 1.03, hy + 5 * u - (1 - v) * 16 * u - R * dl * k, R * dl, R * rg, PI / 2 - s * .2, mau, dau, P.net, 2 * u, 5);
    else canhSen(g, hx + s * hr * k, hy + ry * v * .82, R * dl * (.8 + .3 * v), R * rg, PI / 2 - s * 1.05, mau, dau, P.net, 2 * u, 5); }
}
function luoiCau(g, b) { // mẩu cước và lưỡi câu còn mắc ở góc họng: con cá này từng thoát một lần
  const { u, hx, hy, hr, w, P, ngang } = b, x = ngang ? hx + hr * 1.26 : w - 36 * u, y = hy + (ngang ? 60 : 70) * u;
  vet(g, P.sang, cong3(hx + hr * .93, hy + 6 * u, x - 20 * u, y - 24 * u, x + 26 * u, y - 24 * u, x, y + 22 * u), deu(2.2 * u), 24);
  const f = t => t < .5 ? [x, y + (22 + t * 2 * 34) * u] : [x - 11 * u + Math.cos((t - .5) * 2 * 3.5) * 11 * u, y + (56 + Math.sin((t - .5) * 2 * 3.5) * 14) * u];
  thanhP(g, G.tro, P.net, 1.5 * u, f, t => (4.4 - t * 1.8) * u, 30); dien(g, P.net, bauP(x, y + 21 * u, 4 * u, 3 * u)); khac(g, P.net, t => t(thang(x - 21 * u, y + 53 * u, x - 14 * u, y + 60 * u), motDau(4 * u), 4));
}
function phaoCau(g, P) { vien(g, P.net, .09, c => { c.moveTo(.02, -.62); c.quadraticCurveTo(.4, -1.12, .95, -.85); }); const f = bauD(0, .12, .42, .56); mang(g, P.sang, P.net, .12, f, 30); g.save(); g.beginPath(); duong(f, 30)(g); g.clip(); dien(g, P.lop[3], c => { c.moveTo(-1, .1); c.quadraticCurveTo(0, .24, 1, .1); c.lineTo(1, .42); c.quadraticCurveTo(0, .56, -1, .42); }); g.restore(); vanh(g, P.net, .12, f, 30); mang(g, P.vang, P.net, .09, kin([[-.09, -.72], [.09, -.72], [.1, -.42], [-.1, -.42]]), 16); }
function thuyenSen(g, P) { const f = kin([[-1.05, -.35], [-1.05, -.35], [-.4, .02], [.3, .02], [1.1, -.45], [1.1, -.45], [.75, .35], [.05, .58], [-.7, .36]]); mang(g, P.lop[0], P.net, .1, f, 40, P.sang); khac(g, P.lop[3], t => { for (let i = -2; i < 3; i++) t(cong2(i * .13, .46, i * .27, .3, i * .38, .1), motDau(.09), 6); }); }

function nuSen(g, x, y, s, P, q) { g.save(); g.translate(x, y); g.rotate(q); vet(g, P.net, cong2(0, -s * .2, s * .1, -s * 2, -s * .3, -s * 4), deu(s * .2), 12); for (const a of [-.42, .42, 0]) canhSen(g, Math.sin(a) * s * .1, -s * .4, s * 1.7, s * .8, PI / 2 + a, P.luoi, null, P.net, s * .09, 3); g.restore(); }
function hongEch(g, b) { // miệng ếch rộng ngoác nhìn từ trong: môi dưới dày có chấm, lưỡi hồng cuộn như ốc ở mép
  const { u, hx, hy, hr, ry, P, w, ngang } = b;
  const moi = (k, d) => kin([[hx - hr * 1.02 - k, hy - ry * .4], [hx - hr * 1.02 - k, hy - ry * .4], [hx - hr * .62, hy + ry * .84 + d], [hx, hy + ry * 1.1 + d * 1.15], [hx + hr * .62, hy + ry * .84 + d], [hx + hr * 1.02 + k, hy - ry * .4], [hx + hr * 1.02 + k, hy - ry * .4], [hx + hr * .6, hy - ry * 1.5], [hx, hy - ry * 1.7], [hx - hr * .6, hy - ry * 1.5]]);
  const X = ngang ? hx + hr * 1.16 : w - 42 * u, Y = hy + (ngang ? 84 : 82) * u, S = 26 * u;
  mang(g, P.la[1], P.net, 3.4 * u, moi(14 * u, 20 * u), 80, P.sang); khac(g, P.la[3], t => { for (let i = 0; i < 12; i++) { const a = lan(.24, PI - .24, i / 11), x = hx + Math.cos(a) * hr * .98, y = hy + Math.sin(a) * (ry + 11 * u) - 2 * u; t(cong2(x - 6 * u, y, x, y + 4 * u, x + 6 * u, y), haiDau(5 * u), 6); } });
  mang(g, P.sau, P.net, 2.6 * u, moi(0, 0), 80); khac(g, P.tuong, t => { for (let i = 0; i < 2; i++) t(cong2(hx - hr * (.8 - i * .2), hy + ry * .2, hx, hy + ry * (1.3 - i * .5), hx + hr * (.8 - i * .2), hy + ry * .2), haiDau((3 - i * .5) * u), 24); });
  thanhP(g, P.luoi, P.net, 2.2 * u, cong3(hx + hr * .62, hy - ry * .7, hx + hr * .8, hy + ry * 1.5, X - S * 1.5, Y - S * 1.9, X, Y - S * .84), t => (17 - t * 2) * u, 26); mang(g, P.luoi, P.net, 3 * u, tronD(X, Y, S), 36, P.sang); khac(g, P.luoiT, t => xoanP(t, X, Y, S * .74, 2.1, 4 * u, 1, -PI / 2));
}
function caiVung(g, P) { const f = kin([[-1.05, .18], [-1.05, .18], [-.7, -.28], [0, -.5], [.7, -.28], [1.05, .18], [1.05, .18], [0, .36]]); mang(g, P.tro, P.net, .11, f, 44, P.sang); mang(g, P.tro, P.net, .1, bauD(0, -.6, .2, .15), 18); khac(g, P.net, t => { t(cong2(-.8, .12, 0, .3, .8, .12), haiDau(.06), 12); t(cong2(-.5, -.06, -.3, -.24, 0, -.3), haiDau(.06), 8); }); }
function caiGau(g, P) { // gàu múc nước treo dây, gốc dây ở (0,0)
  thanhP(g, P.tro, P.net, .035, t => [Math.sin(t * 5) * .02, t * 1.02], () => .06, 12); vien(g, P.net, .06, c => { c.moveTo(-.42, 1.34); c.quadraticCurveTo(0, .66, .42, 1.34); });
  const f = kin([[-.46, 1.3], [-.46, 1.3], [.46, 1.3], [.46, 1.3], [.34, 1.98], [.34, 1.98], [-.34, 1.98], [-.34, 1.98]]); mang(g, P.tro, P.net, .075, f, 32, P.sang); khac(g, P.net, t => { for (const x of [-.2, 0, .2]) t(thang(x * 1.15, 1.38, x * .9, 1.92), haiDau(.035), 4); t(cong2(-.42, 1.5, 0, 1.58, .42, 1.5), deu(.06), 10); t(cong2(-.36, 1.8, 0, 1.87, .36, 1.8), deu(.06), 10); }); mang(g, P.net, P.net, .05, bauD(0, 1.3, .44, .1), 24);
}

// Khúc ruột chữ S chạy qua các chỗ nằm; không có danh sách thì tự uốn ba khúc.
function duongRuot(b) {
  const { w, h, hx, muc, tren } = b; let D = b.ruot && b.ruot.diem, be = b.ruot && b.ruot.be;
  if (!D) { const x = Math.min(w * .28, h * .42), y = tren + 60 * b.u, dy = (muc - y) / 2.3; D = [[-1, 0], [0, 0], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 2], [0, 2], [1, 2]].map(([i, j]) => [hx + i * x, y + j * dy]); }
  const n = D.length; if (!be) { let k = 1e9; for (let i = 1; i < n; i++) k = Math.min(k, Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1])); be = kep(k * .98, 60 * b.u, 190 * b.u); }
  // chỗ quành thì phình ra ngoài cho tròn; đầu ruột nối lên buồng họng, cuối ruột chui xuống dưới
  const ds = [[lan(D[0][0], hx, .4), D[0][1] - be * .9]], phai = i => Math.sign(D[i][0] - (D[i - 1] ? D[i - 1][0] : hx)) || 1;
  for (let i = 0; i < n; i++) { const p = D[i], q = D[i + 1]; ds.push(p); if (q && Math.abs(q[1] - p[1]) > be * .5) ds.push([kep((p[0] + q[0]) / 2 + phai(i) * be * .34, be * .42, w - be * .42), (p[1] + q[1]) / 2]); }
  const num = [[lan(D[0][0], hx, .4) + (phai(1) || 1) * be * .5, D[0][1] - be * .5 + 9 * b.u, phai(1) || 1, 14 * b.u]];   // núm = đầu nếp gấp, chỗ vách giữa hai khúc ruột kết thúc
  for (let i = 0; i < n - 1; i++) { const p = D[i], q = D[i + 1]; if (Math.abs(q[1] - p[1]) > be * .5) { const g = Math.max(7 * b.u, (Math.abs(q[1] - p[1]) - be) / 2 + 5 * b.u); num.push([(p[0] + q[0]) / 2 - phai(i) * (be * .16 + g * .7), (p[1] + q[1]) / 2, -phai(i), g]); } }
  const c = D[n - 1], s = phai(n - 1); num.push([c[0] - s * be * .26, c[1] + be * .5 + 9 * b.u, -s, 12 * b.u]); ds.push([kep(c[0] + s * be * .8, be * .4, w - be * .4), c[1] + be * .5], [c[0] + s * be * .3, h + be]);
  return { f: ho(ds), be, num, n: ds.length, y0: D[0][1] - be * .5 };
}
function ruot(g, b) {
  const { u, hx, hy, hr, P, r, w } = b, R = duongRuot(b), m = R.n * 14, F = duong(R.f, m, false), y1 = R.y0, rx = Math.min(hr * 1.06, w / 2 - 22 * u);
  const buong = k => kin([[hx - rx * .98 - k, hy - 10 * u], [hx - rx - k, lan(hy, y1, .5)], [hx - rx * .8 - k * .7, y1 + 4 * u + k * .7], [hx, y1 + 12 * u + k], [hx + rx * .8 + k * .7, y1 + 4 * u + k * .7], [hx + rx + k, lan(hy, y1, .5)], [hx + rx * .98 + k, hy - 10 * u], [hx, hy - 40 * u]]);
  const net = (d, mau) => { g.beginPath(); F(g); g.lineWidth = d; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = mau; g.stroke(); };
  net(R.be + 9 * u, P.net); dien(g, P.net, duong(buong(8 * u), 50), 2 * u, 3 * u); net(R.be + 3 * u, P.son); dien(g, P.son, duong(buong(4 * u), 50));
  net(R.be - 3 * u, P.vach); dien(g, P.vach, duong(buong(0), 50));
  // gờ ruột: hàng nét lược mọc từ hai mép vào, lòng ruột ở giữa để trống cho con vật
  // phía trong khúc quành gấp thì bỏ nét, không thì chúng dồn vào nhau thành cục đen
  khac(g, P.net, t => { const k = Math.round(m * 1.3), goc = s => { const a = R.f(s - .004), c = R.f(s + .004); return Math.atan2(c[1] - a[1], c[0] - a[0]); }; for (let i = Math.ceil(k / (R.n - 1)); i < k; i++) { const s = i / k, p = R.f(s), a = R.f(s - .002), c = R.f(s + .002), dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, B = R.be / 2 - 1.5 * u, d = R.be * (.1 + .045 * r()), v = R.f(s + .012), z = R.f(s - .012); let q = goc(s + .012) - goc(s - .012); if (q > PI) q -= HAI; if (q < -PI) q += HAI; const cong = q / (Math.hypot(v[0] - z[0], v[1] - z[1]) || 1); for (const e of [-1, 1]) if (cong * e * B < .55) t(cong2(p[0] + nx * e * B, p[1] + ny * e * B, p[0] + nx * e * (B - d * .6) + dx / l * 3, p[1] + ny * e * (B - d * .6) + dy / l * 3, p[0] + nx * e * (B - d) + dx / l * 6 * u, p[1] + ny * e * (B - d) + dy / l * 6 * u), motDau(3 * u), 5); } });
  net(R.be * .78, P.nen); dien(g, P.nen, duong(buong(-9 * u), 50));
  luoc(g, P.vach, buong(-9 * u), 70, 15 * u, 3 * u, r, .1);
  for (const [x, y, s, k] of R.num) { // s = hướng vách chạy về; nét lược toả quanh nửa còn lại
    dien(g, P.vach, bauP(x, y, k + 9 * u, k + 9 * u)); khac(g, P.net, t => { for (let i = 0; i <= 12; i++) { const a = (s > 0 ? PI : 0) + lan(-1.45, 1.45, i / 12), c = Math.cos(a), q = Math.sin(a); t(thang(x + c * k, y + q * k, x + c * (k + 9 * u), y + q * (k + 9 * u)), motDau(3.2 * u), 4); } });
    dien(g, P.son, c => { c.arc(x, y, k + 1.5 * u, 0, 7); c.rect(s > 0 ? x : x - k, y - k * .7, k, k * 1.4); }); mang(g, P.vay[1], P.net, 2.4 * u, tronD(x, y, k), 24, P.sang);
  }
}
function hongRan(g, b) { // miệng rắn dẹt, gờ môi có răng lược; hai nanh nằm ở lớp môi trên
  const { u, hx, hy, hr, ry, P } = b; mang(g, P.vay[0], P.net, 3.2 * u, bauD(hx, hy, hr * 1.07, ry + 15 * u), 70, P.sang); luoc(g, P.net, bauD(hx, hy, hr * 1.07, ry + 15 * u), 80, 11 * u, 3.4 * u, b.r); loHong(g, b, P.sau, P.net, '#7a3a1c');
}
function caiThang(g, P) { for (const s of [-.28, .28]) mang(g, P.vay[0], P.net, .075, kin([[s - .07, -1.05], [s + .07, -1.05], [s * 1.25 + .07, 1.05], [s * 1.25 - .07, 1.05]]), 20, P.sang); for (let i = 0; i < 5; i++) { const y = -.8 + i * .4; thanhP(g, P.sang, P.net, .045, thang(-.3 - i * .012, y, .3 + i * .012, y + .02), () => .085, 4); } }
function xucXac(g, P) { mang(g, P.sang, P.net, .13, kin([[-.8, -.72], [-.8, -.72], [.78, -.8], [.78, -.8], [.8, .76], [.8, .76], [-.74, .82], [-.74, .82]]), 40); for (const [x, y] of [[-.38, -.36], [.38, -.38], [0, 0], [-.36, .4], [.4, .38]]) dien(g, x || y ? P.net : P.son, tronP(x, y, .15)); }
