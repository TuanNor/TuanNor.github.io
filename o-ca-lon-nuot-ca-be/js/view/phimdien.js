// DIỄN XUẤT TRONG PHIM: mỗi `viec` của Biên kịch (bảng VIEC ở data/chuyenke.js) là một hàm đặt tư thế. Thêm động tác = thêm một hàm vào bảng.
// TEP[viec](f, a, u, e, d, N): f = phim · a = Tép {x,y,s,q,sx,sy,an,tt} · u = 0..1 của nhịp · e = giây trong nhịp · d = độ dài nhịp · N = nhịp
//   f.tu = Tép lúc hết nhịp trước (để đi tiếp từ đó) · f.nha = chỗ đứng chính · f.ST = cỡ thường · f.do = những đạo cụ đang có trên màn · f.cang = góc hai càng
import { doan, kep, pha, ra, vao, em, nay, tat } from './donghe.js';

const TAU = Math.PI * 2;
const ve = (f, a, u, x = f.nha.x - (f.host.go > .5 ? f.k * .3 : 0), y = f.nha.y, s = f.ST) => { const k = em(kep(u)); a.x = pha(f.tu.x, x, k); a.y = pha(f.tu.y, y, k); a.s = pha(f.tu.s, s, k); };
const tho = (f, a, k = 1) => { a.y += Math.sin(f.t * 2.4) * f.ST * .04 * k; };
const chop = (a, e, luc, dai = .12) => { if (e > luc && e < luc + dai) a.tt.nham = 1; };
const mot = (f, ten, viec) => { if (!f.do[ten]) { f.do[ten] = 1; viec(f.s.hu); } };   // việc chỉ làm một lần trong nhịp: rung, rắc giấy

export const TEP = {
  an(f, a) { a.an = true; },
  doi(f, a, u, e, d, N) { // chưa tới lượt: đứng thở. Riêng câu đầu phim thì bơi tít đằng xa, vì "bé lắm"
    if (f.ten === 'mo_dau' && f.i === 0) { a.x = f.W * (.4 + .14 * u); a.y = f.nha.y + f.k * .06 + Math.sin(e * 5) * 4; a.s = f.ST * .2; a.q = .1 * Math.sin(e * 6); return; }
    if (N.canh) { a.an = true; a.x = f.nha.x; a.y = f.H * 1.2; return; }
    ve(f, a, e / .3); tho(f, a); chop(a, e, .5);
  },
  canh(f, a, u, e, d, N) { // con kế đang diễn. Bị nuốt thì cam chịu, không giãy
    if (N.viec === 'nin' || N.viec === 'o_to') return ngoi(f, a, u, e, d, N);
    if (N.viec !== 'nuot') { if (!f.do.rom) { ve(f, a, e / .3); tho(f, a); } else { a.x = f.tu.x; a.y = f.tu.y; } a.tt.nx = .7; a.tt.ny = -.4; chop(a, e, d * .5); return; }
    const k = em(doan(e, 0, d * .3)); a.x = pha(f.tu.x, f.nha.x, k); a.y = pha(f.tu.y, f.nha.y, k); a.s = f.ST * (1 - .12 * u); a.tt.nham = e > d * .62 && e < d * .74 ? 1 : .35; a.tt.ny = 0; a.q = .1 * Math.sin(e * 9) * (1 - u);
    if (f.do.dinh && e < d * .3) a.y = f.tu.y + f.ST * .5 * Math.sin(doan(e, 0, d * .16) * Math.PI) - f.H * .5 * vao(doan(e, d * .16, d * .28)); if (u > .3) f.do.rom = 0;
  },
  bay_ra(f, a, u, e) {
    const m = f.mieng0(), v = ra(u), w = 1 - v, cx = pha(m.x, f.nha.x, .45), cy = f.H * .02; a.x = w * w * m.x + 2 * w * v * cx + v * v * f.nha.x; a.y = w * w * m.y + 2 * w * v * cy + v * v * f.nha.y;
    a.s = f.ST * pha(.4, 1, v); a.q = f.giam ? 0 : -w * TAU * 2.4; a.tt.so = 1; a.sx = 1 - .2 * w; a.sy = 1 + .25 * w; if (!f.giam) f.cam.z = 1 + .05 * tat(e, .08);
  },
  tu_do(f, a, u, e) {
    if (f.tu.an) { f.tu.x = f.nha.x; f.tu.y = f.H * 1.15; } ve(f, a, e / .12); const n = Math.abs(Math.sin(u * TAU)), v = .3 * Math.sin(e * 22); a.y -= n * f.ST * .55; a.sy = 1 + .12 * n; a.sx = 1 - .07 * n; a.tt.vui = a.tt.mo = 1; f.cang[0] = -2.3 + v; f.cang[1] = -.85 - v;
    if (!f.giam) f.cam.z = 1 + .07 * tat(e - .1, .09); if (e >= .1) mot(f, 'phao', hu => { hu.rung(6, 200); hu.hat('giay', f.W / 2, f.H * .3, 26, { v: f.k * 1.1 }); });
  },
  thi_tham(f, a, u, e) { ve(f, a, e / .15, f.nha.x, f.nha.y + f.ST * .12); a.sy = .9; a.sx = 1.06; a.tt.nx = Math.sin(e * 11) > 0 ? 1 : -1; a.tt.so = .15; f.cang[0] = -.75; },
  ngo(f, a, u, e, d) { // đứng hình trước, chớp mắt sau, rồi mới dám nhìn quanh: cái buồn cười nằm ở khoảng đứng hình
    ve(f, a, e / .15); a.tt.nham = .1; chop(a, e, d * .3); chop(a, e, d * .42, .08); a.tt.nx = u < .5 ? 0 : u < .68 ? -1 : u < .86 ? 1 : 0; a.tt.ny = u < .5 ? 0 : -.5;
    if (f.do.no) a.sp = 'tepno';
    if (f.ten === 'loi_duoi') { f.do.bung = f.do.lo = 1; a.x = f.nha.x; a.y = f.H * .86 - f.ST * 1.15; a.tt.nx = 0; a.tt.ny = u < .45 ? 1 : 0; a.tt.so = u < .45 ? 0 : .4; }
  },
  chay(f, a, u, e) { const n = Math.abs(Math.sin(e * 13)); a.x = pha(f.nha.x - f.W * .36, f.nha.x, u); a.y = f.nha.y - n * f.ST * .32; a.s = f.ST; a.sx = -1; a.q = .16 * Math.sin(e * 13); a.tt.so = .5; f.cang[1] = -.9 - .5 * n; if (n < .12 && !f.giam) f.s.hu.hat('bui', a.x - f.ST * .5, f.nha.y + f.ST, 1, { goc: Math.PI, toa: .8, v: 90 }); },
  bam(f, a, u, e) { f.do.dinh = 1; const g = Math.abs(Math.sin(e * 5.2)); ve(f, a, e / .2, f.nha.x, f.nha.y - f.ST * .12); a.y += g * f.ST * .42; a.sy = 1 + .1 * g; a.q = .07 * Math.sin(e * 10.4); f.cang[0] = -1.75; f.cang[1] = -1.35; a.tt.ny = -.8; a.tt.nham = .2; },
  nup(f, a, u, e) { f.do.rom = 1; ve(f, a, e / .28, f.nha.x, f.nha.y + f.ST * .34); a.tt.nx = u < .45 ? 0 : u < .7 ? -1 : 1; a.tt.nham = e < .3 ? .6 : .1; },
  dem(f, a, u, e, d) { const q = tat(e % (d / 3), .08); ve(f, a, e / .15); a.y -= f.ST * .16 * q; a.tt.nham = .35; a.tt.nx = .3; f.cang[1] = -1.05 + .3 * q; },
  thang_nhien(f, a, u, e, d) { ve(f, a, e / .18); tho(f, a, .5); a.tt.nham = .38; chop(a, e, d * .55, .16); },
  troi(f, a, u) { const g = u * TAU * .9; a.x = pha(f.tu.x + Math.sin(g) * f.k * .34 * (1 - u), f.nha.x, u * u); a.y = pha(f.tu.y - Math.sin(g * .5) * f.k * .12, f.nha.y, u); a.s = f.ST; a.q = Math.sin(g) * .5; a.tt.nham = .38; },
  nham_mat(f, a, u, e) { ve(f, a, e / .1, f.nha.x, f.nha.y + f.ST * .1); a.sy = .84; a.sx = 1.1; a.tt.nham = u > .74 && u < .9 ? .55 : 1; a.tt.nx = .8; if (!f.giam) a.x += Math.sin(e * 60) * 1.6 * (1 - doan(u, .5, .7)); },
  quay_lai(f, a, u, e) { const v = em(doan(u, .18, .62)); ve(f, a, e / .1); a.tt.nx = v - 1; a.tt.ny = 0; a.tt.nham = .38 * (1 - v); f.cam.z = 1 + .55 * v; f.cam.y = -(f.nha.y - f.H / 2) * .66 * v; },
  hat(f, a, u, e) { ve(f, a, e / .3); const g = Math.sin(e * 4.2); a.q = .15 * g; a.y -= Math.abs(g) * f.ST * .14; a.tt.nham = Math.sin(e * 2.1) > -.4 ? 1 : .3; a.tt.vui = .5; a.tt.mo = .25 + .55 * Math.abs(Math.sin(e * 8.4)); f.cang[1] = -.7 + .35 * g; },
  nuot(f, a, u, e) { // Tép tự đi nuốt: con bọ nước vừa hát đúng câu nó từng hát
    const v = em(doan(e, 0, .2)), g = em(doan(e, .3, .5)), q = tat(e - .2, .09); a.x = pha(pha(f.tu.x, f.bo.x + f.ST * .45, v), f.nha.x, g); a.y = pha(pha(f.tu.y, f.bo.y - f.ST * .1, v), f.nha.y, g); a.s = f.ST; a.tt.mo = e < .2 ? 1 : 0; a.sx = 1 + .14 * q; a.sy = 1 - .1 * q; a.tt.phong = e > .2 ? .5 : 0; a.tt.nham = e > .2 && e < .4 ? 1 : 0; f.do.no = 1;
  },
  // ---- cảnh kết
  bung_to: ngoi, o_be: ngoi,
  dinh_kinh(f, a, u, e) {
    f.do.kinh = 1; const v = doan(e, 0, .2), b = tat(e - .2, .11); a.x = pha(f.W * .5, f.W * .57, v); a.y = pha(f.H * .2, f.H * .5, v); a.s = f.ST * 1.95 * pha(.08, 1, vao(v)); a.q = f.giam ? .1 : pha(9, .12, v);
    if (e <= .2) { a.tt.so = 1; return; } a.sx = 1.05 + .3 * b; a.sy = .97 - .26 * b; a.tt.nham = e < .55 ? 1 : .3; mot(f, 'bep', hu => hu.rung(9, 220));
  },
  vay(f, a, u, e, d) { a.x = f.tu.x; a.y = f.tu.y; a.s = f.tu.s; a.q = .12 + .03 * Math.sin(e * 3); a.sx = 1.05; a.sy = .97; a.tt.vui = .6; a.tt.ny = 0; f.cang[0] = -2.2 + .42 * Math.sin(e * 9); chop(a, e, d * .6); },
  truot_kinh(f, a, u) { const b = Math.min(3, Math.floor(u * 4)), v = (b + em(kep((u * 4 - b) * 1.6))) / 4; a.x = f.tu.x; a.s = f.tu.s; a.y = f.tu.y + v * v * f.H * .85; a.q = .12 - .05 * v; a.sx = 1.05; a.sy = .97 + .05 * Math.sin(u * 25); a.tt.nham = .38; },   // tuột từng nấc, kêu ken két
  // ---- lối dưới
  truot(f, a, u, e) {
    f.do.bung = f.do.lo = 1; const y1 = f.H * .86, v = vao(doan(u, .22, .5)); a.x = f.nha.x + (u < .22 ? Math.sin(e * 50) * 3 : 0); a.y = pha(f.tu.y, y1, v); a.s = f.ST * (1 - .75 * v); a.q = f.giam ? 0 : v * 8; a.tt.so = 1; a.an = v >= 1;
    if (a.an) mot(f, 'bum', hu => { hu.rung(6, 200); hu.hat('bui', f.nha.x, y1, 16, { goc: -Math.PI / 2, toa: 1.6, v: f.k * .8 }); });
  },
  tom(f, a, u) { f.do.bung = f.do.lo = 0; const v = vao(doan(u, 0, .34)); a.x = f.W / 2; a.y = pha(-f.ST, f.H * .72, v); a.s = f.ST * .8; a.q = f.giam ? 0 : 5 * (1 - v); a.sy = 1.15; a.tt.so = 1; a.an = v >= 1; if (a.an) mot(f, 'tom', hu => { hu.rung(4, 180); hu.hat('nuoc', f.W / 2, f.H * .67, 22, { goc: -Math.PI / 2, toa: 1.5, v: f.k * 1.3 }); }); },
  noi_len(f, a, u, e, d) { a.x = f.W / 2; a.s = f.ST; a.y = pha(f.H * .86, f.H * .66, nay(doan(e, .08, .4))) + Math.sin(e * 3) * 4; a.q = .06 * Math.sin(e * 2.4); a.tt.nham = .38; chop(a, e, d * .55, .16); },
};
// Màn kết: Tép căng tròn choán gần hết màn hình, bên trong thấy cả đám. Nó ợ một tiếng bé xíu, rồi cả màn hình mới ợ.
function ngoi(f, a, u, e, d, N) {
  const v = N.viec; a.to = f.ca || (f.ca = caDam()); a.x = f.W / 2; a.y = f.H * .53; a.s = Math.min(f.W * .43, f.H * .33); a.tt.nham = .35; a.tt.ny = 0;
  if (v === 'bung_to') { a.s *= nay(doan(e, 0, .3)); a.sy = 1 + .05 * Math.sin(e * 9) * tat(e - .3, .4); a.sx = 2 - a.sy; }
  if (v === 'o_be') { const g = tat(e - .1, .1); a.tt.mo = e > .1 && e < .4 ? .8 : 0; a.sx = 1 + .05 * g; a.sy = 1 - .05 * g; }
  if (v === 'nin') { a.tt.nx = u < .5 ? -1 : 1; a.tt.nham = .1; if (!f.giam) { f.cam.z = 1 + .09 * em(u); f.cam.x = Math.sin(f.t * 67) * 3 * u; } }
  if (v === 'o_to') { mot(f, 'oTo', hu => { hu.rung(24, 1200); hu.hat('giay', f.W / 2, f.H * .7, 60, { v: f.k * 1.7, goc: -Math.PI / 2, toa: 2.6 }); }); const g = vao(doan(e, .05, .4)); a.y -= g * f.H; a.q = f.giam ? 0 : g * 7; a.s *= 1 - .7 * g; a.tt.so = 1; if (!f.giam) f.cam.z = 1 + .1 * tat(e, .12); a.an = g >= 1; }
}
function caDam() { let u = 1; const N = (sp, ...kids) => ({ uid: u++, sp, co: 5, kids }); return N('tepno', N('rong', N('voi', N('lon', N('ran', N('ech')))), N('meo')), N('cavoi', N('sau', N('ga'))), N('bo', N('chuot'))); }

// H = con kế: bong (chỉ là bóng đen có mắt) · trang (cú mèo giả làm mặt trăng) · s (phóng) · tuoi (giây từ lúc ló ra)
export const DEN = {
  mom_ha(f, H) { H.bong = H.tuoi < .45; H.tt.mo = ra(doan(H.tuoi, .45, .75)) * (.86 + .1 * Math.sin(f.t * 3)); H.tt.vui = .3; },   // bóng đen trước, mồm sau
  luoi_tha() {},
  mat_sang(f, H) { H.trang = true; H.nguoi = false; H.chop = 1; },
  chop_mat(f, H, u, e) { const v = doan(e, .34, .62); H.trang = true; H.chop = 1 - Math.sin(Math.PI * v); H.nguoi = v > .5; },
  khoc(f, H, u, e) { H.bong = false; H.tt.nham = 1; H.tt.vui = -1; H.tt.mo = .06 + .07 * Math.abs(Math.sin(e * 7)); },
  nuot(f, H, u, e, d) { H.bong = false; H.tt.mo = 1; H.s = 1 + .5 * vao(doan(e, 0, d * .34)); H.tt.ny = .4; },
};
