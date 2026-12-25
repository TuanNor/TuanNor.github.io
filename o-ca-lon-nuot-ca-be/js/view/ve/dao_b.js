// ĐỒ NGHỀ RIÊNG CỦA HỌA SĨ 2: hình thuôn, vằn, và các hoa văn dân gian (khoáy, hoa gấm, tiền xu, hồi văn, vây lửa, lọn bờm).
// Dùng chung cho con_b.js, con_b2.js, duoi_b.js. Hàm nhận v là bộ khắc của gop() trong kit.js.
import { C, to, net, hinh, thon, tron, bau, bungTruoc, ro } from './kit.js';

export const sin = Math.sin, cos = Math.cos, PI = Math.PI, HAI = [-1, 1];
// đường cong bậc ba t → [x,y]; noi() nối hai đường thành một
export const cb = (x0, y0, x1, y1, x2, y2, x3, y3) => t => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t; return [a * x0 + b * x1 + d * x2 + e * x3, a * y0 + b * y1 + d * y2 + e * y3]; };
export const noi = (f, g) => t => t < .5 ? f(t * 2) : g(t * 2 - 1);
export const phap = (d, t) => { const [x0, y0] = d(Math.max(0, t - .01)), [x1, y1] = d(Math.min(1, t + .01)), l = Math.hypot(x1 - x0, y1 - y0) || 1; return [-(y1 - y0) / l, (x1 - x0) / l]; };
// bề dày dọc thân: đều · thon dần về ngọn
export const deu = w => () => w;
export const nhon = (w0, w1 = 0) => t => w0 + (w1 - w0) * t;
// hình thuôn chạy dọc một đường cong (đuôi, cổ, vòi, tay), ngọn bo tròn: tính điểm một lần lúc nạp file, mỗi khung chỉ phát lại nên rất nhẹ
export function thuon(d, w, m = 18, hoGoc = false) {
  const A = [], B = [];
  for (let i = 0; i <= m; i++) { const t = i / m, [x, y] = d(t), [a, b] = phap(d, t), h = w(t); A.push(x + a * h, y + b * h); B.push(x - a * h, y - b * h); }
  const [x, y] = d(1), [a, b] = phap(d, 1), h = w(1); // chỏm tròn
  if (h > .01) for (let i = 1; i < 7; i++) { const g = i / 7 * PI, u = cos(g) * h, v = sin(g) * h; A.push(x + a * u + b * v, y + b * u - a * v); }
  return c => { c.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) c.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) c.lineTo(B[i], B[i + 1]); if (!hoGoc) c.closePath(); };
}
// khoang vằn cắt ngang một thân thuôn, tại các vị trí ds
export const vanNgang = (v, d, w, ds, day = .07, cong = .03) => { for (const t of ds) { const [x, y] = d(t), [a, b] = phap(d, t), h = w(t) * .98; v.thon(x + a * h, y + b * h, x + b * cong, y - a * cong, x - a * h, y - b * h, day); } };
// khoáy Đông Hồ: hai dấu phẩy ôm nhau, đầu tròn đuôi nhọn
export function xoay(v, x, y, r, ch = 1, so = 2) {
  for (let k = 0; k < so; k++) v.duong(p => {
    const q = k * 2 * PI / so, A = [], B = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14, g = q + ch * t * 4.1, R = r * (.2 + .8 * t), h = r * .19 * (1 - t) ** .7; A.push(x + cos(g) * (R + h), y + sin(g) * (R + h)); B.push(x + cos(g) * Math.max(0, R - h), y + sin(g) * Math.max(0, R - h)); }
    p.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) p.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) p.lineTo(B[i], B[i + 1]); p.closePath();
  });
}
// vành bụng ở lớp đè: chỉ in phần thấp hơn cằm (y > yc), để đầu vẫn nằm trên vành
export function vanh(c, b, yc) { c.save(); c.beginPath(); c.rect(-1.5, yc, 3, 3); c.clip(); bungTruoc(c, b[0], b[1], b[2]); c.restore(); }
export const tho = (tt, nhanh = 2.1) => sin((tt.t || 0) * nhanh) * .012; // nhịp thở: chỉ nhấc đầu, không động vào ô cửa bụng
// má phồng khi nín hơi: hai quả bóng hai bên mồm, r = 0 thì thôi
export function maPhong(c, x, y, r, mau, p) { if (!(p > .08)) return; for (const s of HAI) { hinh(c, mau, tron(s * (x + r * p * .3), y, r * (.35 + .65 * p)), .055); if (ro(26)) thon(c, s * (x + r * p * .75), y - r * .5 * p, s * (x + r * p * .95), y - r * .2 * p, s * (x + r * p * .85), y + r * .25 * p, .035, C.diep); } }
// một quả má phồng (con nhìn nghiêng)
export function maPhong1(c, x, y, r, mau, p) { if (!(p > .08)) return; const R = r * (.35 + .65 * p); hinh(c, mau, tron(x, y, R), .055); if (ro(26)) thon(c, x - R * .55, y - R * .1, x - R * .5, y - R * .5, x - R * .1, y - R * .62, .045, C.diep); }
// mồm há hết cỡ để đón mồi. (x,y) = giữa môi trên, w = nửa bề rộng, h = chiều sâu lúc há to nhất; nanh = [[x, dài]…] mọc từ môi trên, rang = số răng cửa
export function haMom(c, x, y, w, h, mo, nanh, rang = 0) {
  const H = h * mo, W = w * (.7 + .3 * mo), f = c => { c.moveTo(x - W, y); c.bezierCurveTo(x - W * .9, y - H * .26, x + W * .9, y - H * .26, x + W, y); c.bezierCurveTo(x + W * 1.14, y + H * .72, x + W * .64, y + H, x, y + H); c.bezierCurveTo(x - W * .64, y + H, x - W * 1.14, y + H * .72, x - W, y); };
  to(c, C.nau, f, 0, 0);
  if (ro(14)) { to(c, C.than, bau(x, y + H * .34, W * .56, H * .24), 0, 0); to(c, C.sen, bau(x, y + H * .76, W * .66, H * .2), 0, 0); if (ro(30) && mo > .4) thon(c, x, y + H * .64, x + .005, y + H * .76, x, y + H * .9, .032, C.son); }
  if (rang) { const k = W * 1.5 / rang; to(c, C.diep, c => { for (let i = 0; i < rang; i++) c.rect(x - W * .75 + k * (i + .06), y - H * .16, k * .88, H * .16 + .09); }, 0, 0); if (ro(24)) for (let i = 1; i < rang; i++) thon(c, x - W * .75 + k * i, y - H * .16, x - W * .75 + k * i, y - .02, x - W * .75 + k * i, y + .1, .022); }
  if (nanh) for (const [a, l] of nanh) hinh(c, C.diep, c => { const u = x + a * W, v = y - H * .1; c.moveTo(u - .055, v); c.quadraticCurveTo(u - .04, v + l * mo * .7, u, v + l * mo + .02); c.quadraticCurveTo(u + .04, v + l * mo * .7, u + .055, v); }, .03);
  net(c, f, .062);
}
// bọc quanh ve/truoc: cả con (cả vành bụng) phập phồng theo nhịp thở và nở ra lúc nín hơi; tâm nở là ô cửa bụng nên con nằm trong không trượt
export function phapPhong(con, id) {
  const [x, y] = con.bung, lech = id.length * 1.7 + id.charCodeAt(0);
  const boc = f => function (c, tt) { const p = tt.phong || 0, h = sin((tt.t || 0) * 2.1 + lech) * .007, a = 1 + h + .055 * p, b = 1 - h + .035 * p; c.translate(x, y); c.scale(a, b); c.translate(-x, -y); f.call(con, c, tt); c.translate(x, y); c.scale(1 / a, 1 / b); c.translate(-x, -y); };
  con.ve = boc(con.ve); con.truoc = boc(con.truoc); return con;
}
// họng của con mõm dài khi há: hình quạt từ khớp hàm (x,y), lấp khoảng giữa hai hàm để vai không lộ ra trong mồm
export function hong(c, x, y, r, xuong, len) { to(c, C.nau, c => { c.moveTo(x, y); c.arc(x, y, r, PI - xuong, PI + len); c.closePath(); }, 0, 0); if (ro(16)) to(c, C.than, c => { c.moveTo(x - .02, y); c.arc(x - .02, y, r * .5, PI - xuong, PI + len); c.closePath(); }, 0, 0); }
// "đang bình thường": không há, không phởn, không hoảng… thì mới bày nét hài riêng quanh mồm (lè lưỡi, nhe răng, tô son)
export const binhThuong = tt => !((tt.mo || 0) > .05 || tt.vui > .7 || tt.so > .3 || tt.xanh > .4 || tt.chin || tt.phong > .3);
export const THAN = c => { c.moveTo(-.98, .1); c.bezierCurveTo(-1, -.6, -.55, -1, 0, -1); c.bezierCurveTo(.55, -1, 1, -.6, .98, .1); c.bezierCurveTo(.98, .7, .56, 1.02, 0, 1.02); c.bezierCurveTo(-.56, 1.02, -.98, .7, -.98, .1); };

// ---- Hoa văn ----
// hoa gấm: hình thoi hai lớp, để hở ruột
export const hoaGam = (v, x, y, k, q = 0) => v.duong(p => { for (const [r, d] of [[k, 1], [k * .72, -1]]) { for (let i = 0; i <= 4; i++) { const a = q + d * i * PI / 2, u = x + cos(a) * r * (i % 2 ? .8 : 1), w = y + sin(a) * r * (i % 2 ? .8 : 1); i ? p.lineTo(u, w) : p.moveTo(u, w); } p.closePath(); } });
// đồng tiền xu lỗ vuông
export const dongXu = (v, x, y, r) => v.duong(p => { p.moveTo(x + r, y); p.arc(x, y, r, 0, 2 * PI); p.closePath(); const k = r * .42; p.moveTo(x - k, y - k); p.lineTo(x - k, y + k); p.lineTo(x + k, y + k); p.lineTo(x + k, y - k); p.closePath(); });
// hồi văn chữ triện trên đồ đồng
export const hoiVan = (v, x, y, k, l = 1, d = 1, w = .034) => v.duong(p => { const Q = [[-1, 1], [-1, -1], [1, -1], [1, .55], [-.4, .55], [-.4, -.4], [.4, -.4], [.4, .05]]; for (let i = 0; i + 1 < Q.length; i++) { const [a, b] = Q[i], [e, f] = Q[i + 1], x0 = x + Math.min(a * l, e * l) * k - w / 2, x1 = x + Math.max(a * l, e * l) * k + w / 2, y0 = y + Math.min(b * d, f * d) * k - w / 2, y1 = y + Math.max(b * d, f * d) * k + w / 2; p.rect(x0, y0, x1 - x0, y1 - y0); } });
// một chiếc vây hình ngọn lửa mọc ở góc g trên vành bán kính r (tâm (0,Y)); d > 0: bản to hơn để làm viền than
export function vayLua(v, g, r, h, w, d, Y = .1) { v.duong(p => { const x = a => cos(g + a), y = a => sin(g + a); p.moveTo(x(w + d * .6) * r, Y + y(w + d * .6) * r); p.quadraticCurveTo(x(w * .7 + d) * (r + h * .7), Y + y(w * .7 + d) * (r + h * .7), x(w * 1.5) * (r + h + d), Y + y(w * 1.5) * (r + h + d)); p.quadraticCurveTo(x(-w * .6 - d) * (r + h * .8 + d), Y + y(-w * .6 - d) * (r + h * .8 + d), x(-w - d * .6) * r, Y + y(-w - d * .6) * r); p.closePath(); }); }
// một lưỡi lửa cong, gốc (0,0), ngọn ~(0.16,1): chót đuôi rồng
export const LUOI_LUA = c => { c.moveTo(-.15, -.02); c.bezierCurveTo(-.3, .3, -.22, .62, .16, 1); c.bezierCurveTo(.1, .78, .28, .66, .22, .4); c.bezierCurveTo(.2, .2, .16, .08, .13, -.02); c.closePath(); };
// xoắn ốc một dải liền (lọn bờm nghê), đầu ngoài nhọn, tâm tròn
export function xoanOc(v, x, y, r, ch, w) { v.duong(p => { const A = [], B = [], m = 30; for (let i = 0; i <= m; i++) { const t = i / m, g = -PI / 2 + ch * t * 9.2, R = r * (1 - t * .9), h = w * .5 * Math.min(1, t * 5 + .15); A.push(x + cos(g) * (R + h), y + sin(g) * (R + h)); B.push(x + cos(g) * Math.max(0, R - h), y + sin(g) * Math.max(0, R - h)); } p.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) p.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) p.lineTo(B[i], B[i + 1]); p.closePath(); }); v.cham(x, y, w * .62); }
