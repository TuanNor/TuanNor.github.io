// ĐỒ TRÊN SÂN KHẤU KHÔNG PHẢI CON VẬT: đệm chỗ nằm, vòng mời thả, phao bơi, nếp thịt khép chỗ, ngọn lửa đánh dấu chỗ, cọc đo nước,
// con sóng quét, lưỡi ếch, bàn tay chỉ dẫn. (Miệng cổ họng, ruột chữ S, vách ngăn bụng bò do nền lo, khớp theo bố cục truyền sang.)
import { C } from './ve/index.js';
import { thon } from './ve/kit.js';
import { tam, dan } from './nhan.js';

const MUC = '#231a16', VONG = Math.PI * 2;                   // MUC: mực luôn tối, kể cả khi màn 9 đảo bảng màu
const kep = (x, a, b) => x < a ? a : x > b ? b : x;
const bh = (x, y, a, b) => c => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, VONG); };
// ---------- CHỖ NẰM ----------
/** Đệm dạ dày dưới mỗi chỗ. toi = nền tối thì đệm sáng. */
export const dem = (R, toi) => tam('dem' + (R | 0) + (toi ? 't' : ''), 2 * R + 6, R * .62, c => {
  const m = toi ? '#f1e4c8' : MUC, a = R * .84, b = R * .2;
  c.globalAlpha = toi ? .14 : .15; c.fillStyle = m; bh(0, 0, a, b)(c); c.fill(); c.globalAlpha = toi ? .42 : .5;
  for (let i = 0; i < 4; i++) { const k = 1 - i * .2; thon(c, -a * k, b * (.1 + i * .16), 0, b * (1.5 - i * .22), a * k, b * (.1 + i * .16), R * .034 * (1 - i * .16), m); }
});
/** Vòng mời thả: nét đứt chạy quanh chỗ trống. */
export function vongMoi(c, x, y, r, t, manh, toi) {
  c.save(); c.translate(x, y); c.lineWidth = manh ? 4 : 2.4; c.lineCap = 'round'; c.setLineDash([9, 9]); c.lineDashOffset = -t * 34; c.globalAlpha = manh ? 1 : .55; c.strokeStyle = toi ? '#f1e4c8' : MUC;
  c.beginPath(); c.arc(0, 0, r, 0, VONG); c.stroke(); if (manh) { c.globalAlpha = .32; c.fillStyle = C.diep; c.setLineDash([]); c.fill(); } c.restore();
}

/** Bóng khắc của con đang nhấc trên tay: vạch chéo song song, không phải mảng mờ. Vẽ cho bán kính thân = R. */
export const bongKhac = R => tam('bong' + (R | 0), 2.3 * R, 2.3 * R, c => {
  c.beginPath(); c.arc(0, 0, R * 1.06, 0, VONG); c.clip(); c.globalAlpha = .5; c.rotate(-.7); const n = Math.round(R / 3.1);
  for (let i = -n; i <= n; i++) { const y = i * R * 1.1 / n, a = Math.sqrt(Math.max(0, R * R * 1.12 - y * y)); thon(c, -a, y, 0, y + 1.5, a, y, R * .06, MUC); }
});

/** Nếp thịt khép một chỗ lại như miệng túi rút dây, k = 0 mở … 1 kín. Mới nhú ra quanh mép là đang báo "sắp khép". */
function tuiRut(c, R, trong) {
  const n = 20, meo = (r, d) => { for (let i = 0; i <= n * 2; i++) { const a = i / n * Math.PI, k = r * (1 + (i % 2 ? d : -d)); c.lineTo(Math.cos(a) * k, Math.sin(a) * k * .96); } c.closePath(); };
  c.beginPath(); meo(R, .025); c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = MUC; c.stroke();
  c.beginPath(); meo(R, .025); if (trong > 2) meo(trong, .05); c.fillStyle = C.sen; c.fill('evenodd');
  for (let i = 0; i < n; i++) { const a = (i + .5) / n * VONG, x = Math.cos(a), y = Math.sin(a) * .96, r0 = Math.max(trong + 1, R * .07), r1 = R * (i % 2 ? .93 : .8), g = a + .12; if (r1 > r0 + 3) thon(c, x * r0, y * r0, Math.cos(g) * (r0 + r1) / 2, Math.sin(g) * .96 * (r0 + r1) / 2, x * r1, y * r1, R * (i % 2 ? .06 : .045), C.nau); }
  if (trong > 2) { c.beginPath(); meo(trong, .05); c.lineWidth = 3.4; c.strokeStyle = MUC; c.stroke(); }
}
const tuiKin = R => tam('kin' + (R | 0), 2.2 * R + 10, 2.2 * R + 10, c => { tuiRut(c, R, 0); c.strokeStyle = MUC; c.lineWidth = R * .07; c.lineCap = 'round'; c.beginPath(); for (const [a, b] of [[-.5, .13], [.55, .11], [1.6, .12]]) { c.moveTo(-Math.cos(a) * b * R, -Math.sin(a) * b * R); c.lineTo(Math.cos(a) * b * R, Math.sin(a) * b * R); } c.stroke(); });
export function nepKhep(c, x, y, R, k, t) {
  if (k <= .01) return; const r = R * .93; if (k > .985) { dan(c, tuiKin(r), x, y + R * .06); return; }
  c.save(); c.translate(x + Math.sin(t * 27) * .8, y + R * .06); tuiRut(c, r, r * (1 - k)); c.restore();
}

/** Phao Bơi: chỗ số 0 chỉ Tép nằm được. lop −1 = nửa vòng sau lưng, 1 = nửa vòng trước bụng. */
export function phaoBoi(c, o, t, lop) {
  const R = o.r, a = tam('phao' + lop + (R | 0), R * 2, R, c => {
    const rx = R * .72, ry = R * .2, day = R * .25; c.beginPath(); c.rect(-R, lop < 0 ? -R : 0, 2 * R, R); c.clip(); c.lineCap = 'butt';
    const vong = (w, m, a0 = 0, a1 = VONG) => { c.strokeStyle = m; c.lineWidth = w; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, a0, a1); c.stroke(); };
    vong(day + 5, MUC); vong(day, '#fbf3e0'); for (let i = 0; i < 6; i++) vong(day, '#c4412a', i * VONG / 6 + .1, i * VONG / 6 + .62); vong(1.6, MUC);
  });
  dan(c, a, o.x, o.san - R * .16 + Math.sin(t * 2.1) * 1.5);
}

// ---------- LỬA RUỘT ----------
const LUA = typeof Path2D === 'undefined' ? null : (() => { const p = new Path2D(); p.moveTo(0, -1); p.bezierCurveTo(.12, -.6, .62, -.42, .5, 0); p.bezierCurveTo(.42, .3, -.42, .3, -.5, 0); p.bezierCurveTo(-.6, -.32, -.24, -.4, -.22, -.68); p.quadraticCurveTo(-.06, -.72, 0, -1); return p; })();
/** Bụi lửa ở chân một chỗ. cao = 0..1.6 (1 = liếm tới đầu). lop: -1 sau lưng con vật, 1 trước mặt. Nhảy 11 nhịp/giây cho ra chất khắc gỗ. */
export function lua(c, o, t, cao, lop) {
  const n = Math.floor(t * 11), R = o.r, ds = lop < 0 ? [-.52, .5, -.02] : [-.78, .26, .76, -.3]; if (cao <= .02 || !LUA) return;
  for (let i = 0; i < ds.length; i++) {
    const s = Math.sin(n * 2.4 + i * 1.9 + lop), h = R * (.42 + .2 * s) * (.5 + cao * 1.25) * (lop < 0 ? 1.18 : .82), w = R * .4 * (1 + .12 * Math.sin(n * 1.7 + i));
    c.save(); c.translate(o.x + ds[i] * R, o.san + R * (lop < 0 ? -.02 : .08)); c.transform(1, 0, .1 * s, 1, 0, 0); c.scale(w, h);
    c.fillStyle = MUC; c.save(); c.translate(0, .03); c.scale(1.22, 1.13); c.fill(LUA); c.restore(); c.fillStyle = '#c4412a'; c.fill(LUA); c.scale(.56, .6); c.fillStyle = '#e9b43c'; c.fill(LUA); c.restore();
  }
}

// ---------- NƯỚC CÁ VOI ----------
/** Cọc đo nước: vạch 3-2-1, phao leo dần. con = số lượt kéo còn lại, muc = 0..1 (mượt). */
export function cocNuoc(c, x, y, h, con, muc, t) {
  dan(c, tam('coc' + (h | 0), 44, h + 26, c => {
    c.fillStyle = MUC; c.beginPath(); c.roundRect(-9, -h / 2 - 4, 18, h + 8, 5); c.fill(); c.fillStyle = '#fbf3e0'; c.beginPath(); c.roundRect(-6.4, -h / 2 - 1.4, 12.8, h + 2.8, 3); c.fill();
    c.fillStyle = MUC; for (let i = 0; i <= 9; i++) c.fillRect(-6.4, h / 2 - h * i / 9 - .7, i % 3 ? 4 : 9, 1.6);
  }), x, y);
  for (let i = 1; i <= 3; i++) dan(c, tam('vach' + i + (con === i ? 'x' : ''), 28, 26, c => { c.font = `${con === i ? 23 : 16}px Lalezar, sans-serif`; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#fbf3e0'; c.lineWidth = 5; c.strokeText(i, 0, 7); c.fillStyle = con === i ? '#c4412a' : MUC; c.fillText(i, 0, 7); }), x + 19, y + h / 2 - h * (3 - i + .5) / 3);
  const fy = y + h / 2 - h * kep(muc, 0, 1) + Math.sin(t * 3) * 1.6; c.save(); c.translate(x, fy); c.rotate(Math.sin(t * 2.2) * .12);
  c.fillStyle = MUC; bh(0, 0, 13, 8.4)(c); c.fill(); c.fillStyle = '#c4412a'; bh(0, 0, 10.6, 6)(c); c.fill(); c.fillStyle = '#fbf3e0'; c.fillRect(-3, -5.8, 6, 11.6); c.restore();
}
const SONG = c => (w, H) => { c.moveTo(0, H); c.bezierCurveTo(.18 * w, .62 * H, .3 * w, .03 * H, .58 * w, .03 * H); c.bezierCurveTo(.79 * w, .03 * H, .96 * w, .1 * H, .94 * w, .28 * H); c.bezierCurveTo(.87 * w, .2 * H, .76 * w, .2 * H, .7 * w, .3 * H); c.bezierCurveTo(.62 * w, .46 * H, .74 * w, .8 * H, .93 * w, H); c.closePath(); };
// con sóng khắc sẵn: lưng sóng có nét chạy theo dòng, đầu sóng cuộn thành móng vuốt bọt trắng
const anhSong = (w, H) => tam('song' + (w | 0) + '|' + (H | 0), w + 24, H + 40, c => {
  c.translate(-w / 2, -H / 2 + 10); c.beginPath(); SONG(c)(w, H); c.lineWidth = 11; c.strokeStyle = MUC; c.stroke(); c.fillStyle = '#2f6480'; c.fill(); c.save(); c.clip();
  c.fillStyle = '#5b98ab'; c.beginPath(); c.moveTo(.93 * w, H); c.bezierCurveTo(.74 * w, .8 * H, .62 * w, .46 * H, .7 * w, .3 * H); c.bezierCurveTo(.76 * w, .2 * H, .87 * w, .2 * H, .94 * w, .28 * H); c.bezierCurveTo(.8 * w, .13 * H, .6 * w, .17 * H, .55 * w, .4 * H); c.bezierCurveTo(.5 * w, .66 * H, .66 * w, .86 * H, .76 * w, H); c.closePath(); c.fill();
  for (let i = 0; i < 9; i++) { const u = i / 8; thon(c, w * (.06 + .6 * u), H * 1.02, w * (.24 + .33 * u), H * (.42 + .1 * u), w * (.5 + .1 * u), H * (.1 + .1 * u), 8 - u * 3, i % 2 ? '#a8cad0' : '#fbf3e0'); }
  for (let i = 0; i < 5; i++) thon(c, w * (.66 + .03 * i), H * (.34 + .05 * i), w * (.61 + .035 * i), H * (.6 + .03 * i), w * (.78 + .03 * i), H * 1.02, 4, MUC); c.restore();
  const bot = [[.44, .09, 9], [.51, .055, 12], [.59, .035, 14], [.67, .035, 15], [.75, .05, 16], [.82, .085, 16], [.885, .14, 15], [.925, .21, 13], [.94, .285, 10], [.87, .235, 9], [.8, .225, 8]], k = Math.min(w / 420, H / 420);
  for (const v of [1, 0]) for (const [x, y, r] of bot) { c.fillStyle = v ? MUC : '#fbf3e0'; for (const [dx, dy, z] of [[0, 0, 1], [.95, .55, .62], [.55, 1.15, .5]]) bh(x * w + dx * r * k * 1.1, y * H + dy * r * k * 1.1, (r * z + (v ? 3 : 0)) * k, (r * z + (v ? 3 : 0)) * k)(c), c.fill(); }
});
/** Con sóng quét ngang bụng cá voi, k = 0 → 1 từ trái sang phải. Trả x của mặt sóng để cuốn các con theo. */
export function songQuet(c, V, day, k, t) { // day = mép dưới màn hình: chân sóng phải khuất hẳn, không lộ đáy
  const w = Math.min(620, V.w * .72 + 170), dinh = V.y + V.h * .28, H = day - dinh + 26, x = V.x - w * 1.02 + (V.w + w * 1.15) * k, a = anhSong(w, H); dan(c, a, x + w / 2, dinh + H / 2 + 10 + Math.sin(t * 9) * 3); return x + w * .74;
}

// ---------- LƯỠI ẾCH ----------
export function luoiEch(c, x0, y0, x1, y1, day = 13) {
  const cx = (x0 + x1) / 2 + (x1 > x0 ? 1 : -1) * 34, cy = y0 + (y1 - y0) * .35, ve = (w, m) => { c.strokeStyle = m; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); };
  c.save(); c.lineCap = 'round'; ve(day + 6, MUC); ve(day, '#d8584a'); ve(day * .28, '#f0a493'); c.fillStyle = MUC; bh(x1, y1, day * .95 + 3, day * .75 + 3)(c); c.fill(); c.fillStyle = '#d8584a'; bh(x1, y1, day * .95, day * .75)(c); c.fill(); c.restore();
}

// ---------- BÀN TAY CHỈ DẪN ----------
/** Bàn tay cắt giấy, đầu ngón trỏ ở đúng (0,0). bam = 0..1 ngón nhấn xuống. */
export function banTay(c, x, y, bam = 0, z = 1) {
  const a = tam('tay', 92, 110, c => {
    c.translate(-18, -44); c.lineJoin = c.lineCap = 'round';
    const tay = c => { c.beginPath(); c.moveTo(-7.5, 7); c.quadraticCurveTo(-7, -3, 0, -3); c.quadraticCurveTo(7.4, -3, 7.8, 7); c.lineTo(9, 30); c.quadraticCurveTo(17, 25, 21, 32); c.quadraticCurveTo(29, 28, 32, 36); c.quadraticCurveTo(41, 34, 42, 44); c.quadraticCurveTo(44, 62, 36, 74); c.lineTo(5, 76); c.quadraticCurveTo(-6, 66, -17, 50); c.quadraticCurveTo(-20, 40, -10, 41); c.lineTo(-5, 46); c.closePath(); };
    c.fillStyle = MUC; tay(c); c.lineWidth = 7; c.strokeStyle = MUC; c.stroke(); c.fillStyle = '#fbf3e0'; tay(c); c.fill();
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(21, 33); c.lineTo(20, 46); c.moveTo(32, 37); c.lineTo(31, 48); c.moveTo(9, 30); c.lineTo(9, 44); c.stroke();
    c.fillStyle = MUC; c.beginPath(); c.roundRect(1, 73, 39, 17, 3); c.fill(); c.fillStyle = '#c4412a'; c.beginPath(); c.roundRect(4, 76, 33, 11, 2); c.fill();
  });
  c.save(); c.translate(x, y); c.rotate(-.3 + bam * .1); c.scale(z * (1 - bam * .08), z * (1 - bam * .08)); c.drawImage(a.cv, -a.w / 2 + 18, -a.h / 2 + 44, a.w, a.h); c.restore();
}
