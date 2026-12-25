// ĐỒ NGHỀ CHUNG cho các bản khắc bụng (nen_a, nen_b, nen_c). Đơn vị px, gốc ở góc trên trái của vùng vẽ.
// b = {w,h, X: mép phải tính từ họng, u: cỡ hoa văn, le: bề dày thành bụng, muc: mặt dịch vị, tren: mép trên hàng chỗ nằm,
//      hx,hy,hr,ry: họng (giữa, vạch gốc đuôi, nửa bề rộng, nửa bề cao), ruot:{be,diem}, ngan:[{x,y,w,h}], r: ngẫu nhiên, P: màu, ngang: màn nằm ngang?}
// Mỗi bụng = { P: màu, tinh(g,b): phần đứng yên sau con vật, moi(g,b): môi trên đè gốc đuôi (không thấp quá vạch gốc đuôi),
//              song: dải sóng dịch vị, vat: đồ vật chủ từng nuốt, dong(c,b,t,tt): phần cử động }
import { lan, cong3, cung, kin, bauD, haiDau, khac, dien, mang, hatDiep } from './khac.js';
const PI = Math.PI;

// Mép khoang bụng bên phải, đi từ cổ họng xuống đáy (t 0..1); lui = nới ra ngoài mấy px. Bên trái là ảnh gương.
export function mep(b, lui = 0) {
  const { h, X, hx, hy, hr, le, tren } = b, x0 = hx + hr * 1.02, xa = Math.max(x0 + 4, X - le), c = Math.max(60, tren - hy), ya = Math.min(h * .6, tren + h * .06);
  const f1 = cong3(x0, hy + 6, lan(x0, xa, .5), hy + c * .1, xa, hy + c * .5, xa, ya), f2 = cong3(xa, ya, xa, h * .68, xa + le * .1, h * .84, xa - Math.min(30, le * .4), h * 1.03);
  const f = t => t < .5 ? f1(t * 2) : f2(t * 2 - 1); if (!lui) return f;
  return t => { const p = f(t), a = f(t - .004), e = f(t + .004), dx = e[0] - a[0], dy = e[1] - a[1], m = Math.hypot(dx, dy) || 1; return [p[0] + dy / m * lui, p[1] - dx / m * lui]; };
}
// vẽ hai bên đối xứng quanh cổ họng; mỗi bên vẫn rung tay khác nhau vì số ngẫu nhiên chạy tiếp
export function haiBen(g, b, f) { f(1); g.save(); g.translate(b.hx * 2, 0); g.scale(-1, 1); f(-1); g.restore(); }
export function khoang(b, f, n = 26) { return g => { for (let i = 0; i <= n; i++) { const p = f(i / n); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } for (let i = n; i >= 0; i--) { const p = f(i / n); g.lineTo(2 * b.hx - p[0], p[1]); } g.closePath(); }; }
// phần thành bụng = cả khung trừ khoang giữa
export function thanhBung(g, b, mau, f) { g.beginPath(); g.rect(-9, -9, b.w + 18, b.h + 18); khoang(b, f)(g); g.fillStyle = mau; g.fill('evenodd'); }
// độ gần thành bụng: 0 ở giữa khoang, 1 sát mép. Hoa văn thưa dần theo số này, thay cho chuyển màu
export const gan = (b, x, y) => { const a = (x - b.hx) / Math.max(60, b.X - b.hx - b.le * .7), c = (y - b.h * .56) / (b.h * .5); return Math.min(1.4, Math.hypot(a * .96, c * .92)); };
export const giay = (g, b, toi = 'rgba(80,40,20,.1)', sang = 'rgba(255,255,255,.34)') => hatDiep(g, b.w, b.h, b.r, sang, toi, b.w * b.h / 900);
// Cánh gà: mảng tối gần mắt nhất ở hai mép, lặng và ít nét. Nó ép mắt vào khoảng sáng ở giữa, và để các tờ giấy HUD đè lên vẫn dễ đọc.
export function canhGa(g, b, lui, mau, net, w, f = null) {
  if (b.le < lui * .5) return; const m = mep(b, lui), p = f || (t => { const q = m(t); return [q[0] + Math.sin(t * 21) * 7 * b.u, q[1]]; });
  haiBen(g, b, () => { dien(g, mau, c => { c.moveTo(b.X + 9, -9); for (let i = 0; i <= 60; i++) { const q = p(i / 60); if (!i) c.lineTo(q[0], -9); c.lineTo(q[0], q[1]); } c.lineTo(b.X + 9, b.h + 9); c.closePath(); }); khac(g, net, t => t(p, s => w * (.8 + .5 * Math.sin(s * 13)), 60)); });
}
// lòng họng: lỗ tối và các vành khắc lõm dần vào trong
export function loHong(g, b, toi, net, mau) { const { u, hx, hy, hr, ry } = b; mang(g, toi, net, 2.6 * u, bauD(hx, hy, hr * 1.01, ry), 70); khac(g, mau, t => { for (let i = 0; i < 3; i++) { const k = .9 - i * .2; t(cung(hx, hy - ry * .1 * i, hr * k, ry * (k - .06), .16, PI - .16), haiDau((3.2 - i * .5) * u), 30); } }); }
// dải môi trên ôm nửa trên của lỗ họng, mép dưới vừa che gốc đuôi để đuôi như chui từ trong ra
export const daiMoi = (b, day) => { const { hx, hr, ry, hy, u } = b, R = hr * 1.07; return kin([[hx - R, hy - ry * .2], [hx - R, hy - ry * .2], [hx - R * .5, hy + 2 * u], [hx, hy + 3.4 * u], [hx + R * .5, hy + 2 * u], [hx + R, hy - ry * .2], [hx + R, hy - ry * .2], [hx + R * .6, hy - ry * .8 - day], [hx, hy - ry * .98 - day * 1.1], [hx - R * .6, hy - ry * .8 - day]]); };
export const mepMoi = b => t => { const { hx, hr, hy, ry, u } = b, s = t * 2 - 1; return [hx + s * hr * 1.05, hy + 3.4 * u - (ry * .2 + 3 * u) * s * s * s * s]; };
export function bongBong(c, b, t, sang, net, n) {
  c.lineWidth = 1.8 * b.u; c.strokeStyle = net; c.fillStyle = sang;
  for (let i = 0; i < n; i++) {
    const k = (t * (.035 + .012 * (i % 3)) + i * .137) % 1, x = b.w * (.12 + .76 * ((i * .382) % 1)) + Math.sin(t * 1.3 + i * 2) * 7 * b.u, y = b.muc - k * (b.muc - b.hy - 40 * b.u), R = (3 + (i * 7 % 5) * 1.5) * b.u * Math.min(1, k * 8, (1 - k) * 8); if (R < .5) continue;
    c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.beginPath(); c.arc(x - R * .3, y - R * .35, R * .28, 0, 7); c.fill();
  }
}
// dải nước: đổ màu dưới đường mặt nước f(x) rồi khắc nét mặt nước dày mỏng
export function matNuoc(g, b, mau, net, f, day, buoc = 8) { const W = b.w + b.chu; dien(g, mau, c => { c.moveTo(0, b.cao); for (let x = 0; x <= W + buoc; x += buoc) c.lineTo(x, f(x)); c.lineTo(W + buoc, b.cao); }); khac(g, net, t => t(s => [s * W, f(s * W)], s => day(s * W), W / buoc | 0)); }
