// ĐỒ NGHỀ DIỄN CẢNH (Đạo diễn cảnh giữ, dùng chung cho tiengo.js và phim.js):
// chữ Ợ khắc tay, số khắc, con dấu, dải giấy, bóng tối bằng vòng mực, tia nét, đám hơi.
// Hàm nào cũng chỉ vẽ theo tham số; thứ duy nhất được nhớ là kho ảnh đã khắc sẵn (viền chữ rất đắt trên điện thoại).
import { C, P, thon, bau } from './ve/kit.js';

export const FONT = 'Lalezar, "Arial Black", sans-serif';
export const MUC = '#231a16', GIAY = '#fbf3e0', SON = '#c4412a';   // cố định: màn 9 đảo bảng màu C nhưng bóng tối vẫn phải tối, giấy vẫn phải sáng

// ---------- nhịp ----------
export const kep = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const pha = (a, b, u) => a + (b - a) * u;
export const doan = (T, a, b) => b > a ? kep((T - a) / (b - a)) : +(T >= b);   // T đang ở đâu trong đoạn [a,b], 0..1
export const ra = u => 1 - (1 - u) ** 3;                    // vào nhanh, ra chậm
export const vao = u => u * u * u;                          // vào chậm, ra nhanh
export const em = u => u * u * (3 - 2 * u);                 // êm hai đầu
export const nay = u => { const v = u - 1; return 1 + 2.7 * v * v * v + 1.7 * v * v; };   // vượt quá đích một chút rồi về
export const tat = (t, tau) => t < 0 ? 0 : Math.exp(-t / tau);   // dư âm của một cú chạm xảy ra t giây trước
export const bam = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };   // "ngẫu nhiên" cố định theo i, để cảnh nào diễn lại cũng y hệt

// ---------- số kiểu Việt ----------
const cham3 = s => s.replace(/\B(?=(\d{3})+$)/g, '.');
export function soVN(n) { // dưới 10 nghìn tỷ thì ghi đủ từng chữ số, vì nhìn số dài ra là một phần của cái sướng
  if (n >= 1e13) for (const [m, ten] of [[1e18, ' tỷ tỷ'], [1e15, ' triệu tỷ'], [1e12, ' nghìn tỷ']]) if (n >= m) return (n / m >= 1000 ? cham3(String(Math.floor(n / m))) : String(Math.floor(n / m * 100) / 100).replace('.', ',')) + ten;
  return cham3(String(Math.round(n)));
}

// ---------- kho ảnh khắc sẵn ----------
const KHO = new Map(), NET = Math.min(2.5, Math.max(1.5, globalThis.devicePixelRatio || 1));
function trongKho(khoa, f) {
  let a = KHO.get(khoa); if (a) return a;
  a = f(); if (!coFont()) return a;                          // phông chưa về thì vẽ tạm, đừng nhớ
  if (KHO.size > 160) KHO.delete(KHO.keys().next().value);   // chơi lâu cũng không phình bộ nhớ
  KHO.set(khoa, a); return a;
}
let _font = false;
export const coFont = () => _font || (_font = typeof document === 'undefined' || !document.fonts || document.fonts.check('40px Lalezar', 'Ợ0'));
if (typeof document !== 'undefined' && document.fonts) document.fonts.load('40px Lalezar', 'Ợ0×!').catch(() => {});   // gọi sớm để con dấu đầu tiên không khắc nhầm phông
function banKhac(w, h, ve) { const a = document.createElement('canvas'); a.width = Math.max(1, Math.ceil(w * NET)); a.height = Math.max(1, Math.ceil(h * NET)); a.w = w; a.h = h; const c = a.getContext('2d'); c.scale(NET, NET); c.translate(w / 2, h / 2); ve(c); return a; }
let _do = null; const thuoc = () => _do || (_do = document.createElement('canvas').getContext('2d'));
// in một bản khắc lên màn, tâm ở (x,y)
export function dong(c, a, x, y, co = 1, q = 0, sx = 1, sy = 1) { c.save(); c.translate(x, y); if (q) c.rotate(q); c.scale(co * sx, co * sy); c.drawImage(a, -a.w / 2, -a.h / 2, a.w, a.h); c.restore(); }

// ---------- chữ ----------
const CO = 84;                                               // cỡ khắc gốc của chữ số; in to nhỏ bằng cách phóng ảnh
function chuSo(k, mau) { // một ký tự: ảnh viền và ảnh ruột để riêng, in hết viền rồi mới in ruột thì chữ sát nhau không đè nét lên nhau
  return trongKho('so' + k + mau, () => {
    const d = thuoc(); d.font = `${CO}px ${FONT}`; const w = d.measureText(k).width, W = w + CO * .5, H = CO * 1.5;
    const ve = f => banKhac(W, H, c => { c.font = `${CO}px ${FONT}`; c.textAlign = 'center'; c.lineJoin = 'round'; f(c); });
    return { w, vien: ve(c => { c.strokeStyle = c.fillStyle = MUC; c.lineWidth = CO * .2; c.strokeText(k, CO * .03, CO * .4); c.strokeText(k, 0, CO * .33); }), ruot: ve(c => { c.fillStyle = mau; c.fillText(k, 0, CO * .33); }) };
  });
}
export function rongSo(txt, px, mau = GIAY) { let w = 0; for (const k of txt) w += k === ' ' ? CO * .24 : chuSo(k, mau).w; return w * px / CO; }
// Số khắc: từng chữ số nảy lệch nhau một nhịp. nhay = 0..1 độ mạnh cú nảy đang còn lại.
export function soKhac(c, txt, x, y, px, { mau = GIAY, nhay = 0, can = .5 } = {}) {
  const z = px / CO, tong = rongSo(txt, px, mau);
  for (let lop = 0; lop < 2; lop++) {
    let vx = x - tong * can, i = 0;
    for (const k of txt) {
      if (k === ' ') { vx += CO * .24 * z; continue; }
      const g = chuSo(k, mau), a = lop ? g.ruot : g.vien, w = g.w * z, dy = nhay ? -nhay * px * .2 * Math.abs(Math.sin(i * 1.9 + 1)) : 0;
      c.drawImage(a, vx + w / 2 - a.w * z / 2, y + dy - a.h * z / 2, a.w * z, a.h * z); vx += w; i++;
    }
  }
}
// Chữ thường trong cảnh ("TỰ DO!", "ỰC!"): khắc cả cụm một lần.
export const chuKhac = (txt, px, mau = GIAY, vien = MUC, day = .2) => trongKho(`${txt}|${px}|${mau}|${vien}|${day}`, () => {
  txt = txt.replace(/…/g, '...');                            // Lalezar vẽ dấu ba chấm dính thành một cục
  const d = thuoc(); d.font = `${px}px ${FONT}`; const w = d.measureText(txt).width;
  return banKhac(w + px * (day * 2 + .15), px * 1.75, c => { c.font = `${px}px ${FONT}`; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = vien; c.lineWidth = px * day; c.strokeText(txt, px * .03, px * .42); c.strokeText(txt, 0, px * .35); c.fillStyle = mau; c.fillText(txt, 0, px * .35); });
});

// ---------- chữ Ợ ----------
// Vành chữ O là cái mồm đang há, có lưỡi; móc và dấu nặng là hai miếng gỗ rời. Bán kính vành = 1.
const THAN_O = c => { c.moveTo(-1, .03); c.bezierCurveTo(-1.04, -.66, -.6, -1.13, .02, -1.11); c.bezierCurveTo(.62, -1.1, 1.03, -.6, .99, .05); c.bezierCurveTo(.96, .7, .54, 1.13, -.04, 1.11); c.bezierCurveTo(-.61, 1.09, -.97, .64, -1, .03); c.closePath(); };
const MOC_O = c => { c.moveTo(.56, -.88); c.bezierCurveTo(.86, -.86, .98, -.98, .93, -1.3); c.lineTo(1.3, -1.46); c.bezierCurveTo(1.52, -1.02, 1.38, -.56, .93, -.3); c.closePath(); };
const NANG_O = c => { c.moveTo(-.29, 1.6); c.lineTo(-.06, 1.38); c.lineTo(.27, 1.48); c.lineTo(.33, 1.78); c.lineTo(.08, 2); c.lineTo(-.25, 1.91); c.closePath(); };
const THAN_CAM = c => { c.moveTo(-.34, -1.5); c.lineTo(.4, -1.6); c.lineTo(.19, .5); c.lineTo(-.14, .48); c.closePath(); };
const NANG_CAM = c => { c.moveTo(-.28, 1.02); c.lineTo(-.02, .78); c.lineTo(.29, .92); c.lineTo(.3, 1.24); c.lineTo(.02, 1.42); c.lineTo(-.27, 1.28); c.closePath(); };
function ghepGo(c, ds, mau, w, vien = MUC) { // nhiều miếng gỗ chung một viền: viền trước, ruột sau, nên chỗ nối không lộ nét
  c.lineJoin = 'round'; c.strokeStyle = vien; c.lineWidth = w * 2;
  c.translate(w * .4, w * .7); for (const f of ds) { P(c, f); c.stroke(); } c.translate(-w * .4, -w * .7);
  for (const f of ds) { P(c, f); c.stroke(); }
  c.fillStyle = mau; for (const f of ds) { P(c, f); c.fill(); }
}
export function chuO(c, x, y, r, { q = 0, sx = 1, sy = 1, mau = SON, ha = 1, vien } = {}) {
  c.save(); c.translate(x, y); if (q) c.rotate(q); c.scale(r * sx, r * sy);
  ghepGo(c, [THAN_O, MOC_O, NANG_O], mau, .13, vien);
  const mieng = bau(-.02, .04, .46, .2 + .42 * ha);
  P(c, mieng); c.fillStyle = '#5a1c15'; c.fill();
  if (r > 12) {
    c.save(); P(c, mieng); c.clip(); P(c, bau(0, .22 + .47 * ha, .31, .25)); c.fillStyle = '#e79482'; c.fill(); c.restore();
    thon(c, -.84, -.34, -.92, .12, -.7, .56, .1, GIAY); thon(c, -.62, -.66, -.74, -.54, -.79, -.44, .08, GIAY);
    thon(c, .5, .83, .74, .65, .84, .34, .07, '#8a2f22'); thon(c, 1.18, -1.28, 1.28, -.96, 1.12, -.68, .07, GIAY);
  }
  P(c, mieng); c.strokeStyle = MUC; c.lineWidth = .1; c.stroke();
  c.restore();
}
export function chamThan(c, x, y, r, { q = 0, mau = SON, vien } = {}) {
  c.save(); c.translate(x, y); if (q) c.rotate(q); c.scale(r, r); ghepGo(c, [THAN_CAM, NANG_CAM], mau, .13, vien);
  if (r > 12) thon(c, -.14, -1.3, -.12, -.6, -.03, .2, .07, GIAY);
  c.restore();
}

// ---------- con dấu, dải giấy ----------
// Dấu son: vuông = số nhân của một lớp bụng, tròn = hệ số nhân cả lần ợ. Mép mòn, son lỗ chỗ như dấu đóng tay.
export function conDau(txt, px, kieu = 'vuong') {
  return trongKho(`${txt}|${kieu}|${px}`, () => banKhac(px * 1.26, px * 1.26, c => {
    c.scale(px / 2, px / 2); c.lineJoin = 'round';
    const mep = (r, g) => c => { const n = 40; for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2, k = 1 + (bam(i + g) - .5) * .05, ca = Math.cos(a), sa = Math.sin(a), d = kieu === 'vuong' ? 1 / Math.pow(Math.abs(ca) ** 9 + Math.abs(sa) ** 9, 1 / 9) : 1.07; c.lineTo(ca * d * r * k, sa * d * r * k); } c.closePath(); };
    P(c, mep(.9, 3)); c.lineWidth = .3; c.strokeStyle = MUC; c.stroke(); c.lineWidth = .18; c.strokeStyle = GIAY; c.stroke();
    P(c, mep(.9, 3)); c.fillStyle = SON; c.fill(); P(c, mep(.77, 9)); c.lineWidth = .05; c.strokeStyle = GIAY; c.stroke();
    let co = 1.16; c.font = `${co}px ${FONT}`; const w = c.measureText(txt).width; if (w > 1.38) co *= 1.38 / w;
    c.font = `${co}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = GIAY; c.fillText(txt, 0, co * .35);
    c.beginPath(); for (let i = 0; i < 60; i++) { const x = (bam(i) - .5) * 1.75, y = (bam(i + 70) - .5) * 1.75, r = .008 + bam(i + 140) * .02; c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.globalAlpha = .6; c.fill();
  }));
}
// Dải giấy ghi lý do: chữ son = lý do nhân, chữ than = lý do cộng.
export function daiGiay(txt, px, son = false) {
  return trongKho(`${txt}|${px}|dai${+son}`, () => {
    const d = thuoc(); d.font = `${px}px ${FONT}`; const w = d.measureText(txt).width + px * 1.05, h = px * 1.32;
    return banKhac(w + 10, h + 10, c => {
      const f = c => { c.moveTo(-w / 2, -h / 2 + 1); c.lineTo(w / 2 - 1, -h / 2); c.lineTo(w / 2 - px * .17, -h * .16); c.lineTo(w / 2, h * .14); c.lineTo(w / 2 - 2, h / 2); c.lineTo(-w / 2 + 1, h / 2 - 1); c.lineTo(-w / 2 + px * .17, h * .1); c.lineTo(-w / 2, -h * .2); c.closePath(); };
      c.lineJoin = 'round'; c.fillStyle = c.strokeStyle = MUC; c.lineWidth = Math.max(2.4, px * .16); c.save(); c.translate(1.5, 2.6); P(c, f); c.stroke(); c.restore(); P(c, f); c.stroke();
      P(c, f); c.fillStyle = GIAY; c.fill(); c.font = `${px}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = son ? SON : MUC; c.fillText(txt, 0, px * .345);
    });
  });
}

// ---------- bóng tối khắc gỗ ----------
// Bóng tối là các vòng mực đồng tâm: vòng dày thì liền thành đen, vòng mảnh dần thì ánh sáng như được khắc ra.
// sang = bán kính vùng sáng (px) · mem = nửa bề rộng chỗ chuyển · troi = số lần phóng to của máy quay (log), để vòng trôi cùng thành bụng.
const Q = 1.17, LN = Math.log(Q);
export function vongMuc(c, W, H, x, y, sang, mem, troi = 0, dam = 1) {
  const xa = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40, r0 = Math.max(5, sang - mem);
  if (r0 > xa || dam < .03) return;
  c.save(); c.strokeStyle = c.fillStyle = MUC;
  const p = troi / LN, f = p - Math.floor(p), so = Math.floor(p);
  for (let k = Math.floor(Math.log(r0) / LN - f); k < 90; k++) {
    const r = Math.exp((k + f) * LN); if (r > xa * 1.1) break;
    const u = kep((r - (sang - mem)) / (2 * mem)) * dam; if (u < .05) continue;
    if (u > .94) { c.beginPath(); c.rect(-40, -40, W + 80, H + 80); c.arc(x, y, r / Math.sqrt(Q), 0, Math.PI * 2, true); c.fill(); break; }   // từ đây ra ngoài đặc kín: tô một mảng cho nhanh
    const h = k - so; c.lineWidth = r * (Q - 1) * u; c.beginPath(); c.ellipse(x, y, r * (1 + .014 * bam(h)), r * (1 - .014 * bam(h + 70)), bam(h + 33) * 3, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
}

// Tia nét toả từ một điểm: nhảy 14 hình/giây cho ra chất hoạt hình in tay.
export function tiaNet(c, x, y, r0, r1, n, T, { mau = MUC, day = 1 } = {}) {
  const h = Math.floor(T * 14) * 31; c.fillStyle = mau; c.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i + bam(i + h) * .8) / n * Math.PI * 2, d = r0 * (1 + bam(i + h + 9) * .55), w = (.012 + bam(i + h + 5) * .03) * day;
    c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.lineTo(x + Math.cos(a - w) * r1, y + Math.sin(a - w) * r1); c.lineTo(x + Math.cos(a + w) * r1, y + Math.sin(a + w) * r1); c.closePath();
  }
  c.fill();
}
// Vành chấn động đứt nét đang nở ra
export function vongChan(c, x, y, r, w, mau = MUC, lech = 0) {
  c.save(); c.strokeStyle = mau; c.lineWidth = w; c.lineCap = 'round'; c.beginPath();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + lech + bam(i) * .3, d = .38 + bam(i + 20) * .22; c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.arc(x, y, r, a, a + d); }
  c.stroke(); c.restore();
}
// Đám hơi cuộn kiểu mây Đông Hồ, bán kính ~1 trước khi phóng
const HOI = c => { c.moveTo(-.95, .42); c.bezierCurveTo(-1.35, .1, -1.05, -.45, -.62, -.34); c.bezierCurveTo(-.6, -.95, .2, -1.1, .42, -.6); c.bezierCurveTo(1, -.78, 1.3, -.1, .92, .16); c.bezierCurveTo(1.05, .6, .5, .78, .2, .56); c.bezierCurveTo(-.1, .85, -.7, .8, -.95, .42); c.closePath(); };
export function damHoi(c, x, y, r, i = 0, { q = 0, mau = '#93b557' } = {}) {
  c.save(); c.translate(x, y); if (q) c.rotate(q); c.scale(r * (i % 2 ? -1 : 1), r); c.lineJoin = c.lineCap = 'round';
  P(c, HOI); c.strokeStyle = MUC; c.lineWidth = .24; c.stroke(); c.fillStyle = mau; c.fill();
  c.lineWidth = .1; c.beginPath(); c.moveTo(-.45, .2); c.bezierCurveTo(-.62, -.12, -.12, -.42, .12, -.12); c.bezierCurveTo(.26, .1, -.02, .26, -.12, .1); c.moveTo(.42, -.18); c.bezierCurveTo(.72, -.3, .84, .02, .6, .12); c.stroke();
  c.restore();
}
// Mọi thứ hoá đen, chỉ còn lòng trắng mắt: đổi tạm bảng màu nên khớp đúng nét vẽ của họa sĩ, khỏi phải biết mắt nằm ở đâu.
export function chiMat(ve) {
  const luu = { ...C }; for (const k in C) C[k] = MUC; C.diep = GIAY;
  try { ve(); } finally { Object.assign(C, luu); }
}
// Cảnh bị cảnh khác chen ngang (bỏ về bìa rồi vào chuyến mới ngay): đứng im luôn, đừng quay về. Quay về thì sân khấu tưởng cảnh MỚI đã xong và dẹp mất nó.
export const biChen = s => !!s.canh;
export const dungLuon = () => new Promise(() => {});
// Người chơi xin bớt chuyển động (cài đặt trong game hoặc của máy)
export const giamDong = s => { const d = s.caidat || {}; return !!(d.giamRung || d.giamChuyenDong) || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches); };
