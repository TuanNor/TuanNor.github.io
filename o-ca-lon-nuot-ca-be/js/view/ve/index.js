// CỔNG HÌNH: mọi nơi khác chỉ gọi hình qua file này.
// Đơn vị: bán kính thân = 1, tâm (0,0), y hướng xuống.
import * as kit from './kit.js';
import { LOAI } from '../../data/loai.js';
import { BANG_KHUNG } from './khung.js';
export { C } from './kit.js';
const { C, K, hinh, thon, tron, bau, doiMat, mieng, bung, bungTruoc, giot, gop, ro, datCo, datTuThe, mauTam, mauVang, traMau } = kit;

// File của họa sĩ nào chưa có hoặc đang hỏng thì bỏ qua, loài đó dùng hình lùi: game không bao giờ trắng màn vì một con vật.
const nap = f => import(f).catch(e => { console.warn('[hình] chưa nạp được ' + f + ': ' + e.message); return {}; });
const [conA, conB, duoiA, duoiB, nen, canh, bt, logo] = await Promise.all(['./con_a.js', './con_b.js', './duoi_a.js', './duoi_b.js', './nen.js', './canh.js', './bieutuong.js', './logo.js'].map(nap));
export const CON = { ...conA.CON, ...conB.CON };
export const DUOI = { ...duoiA.DUOI, ...duoiB.DUOI };

// ---- Hình lùi cho loài chưa vẽ: một cái bụng tròn vui vẻ ghi tên loài ------------------------------------------------------
const M = ['sen', 'ma', 'dat', 'go', 'hoe', 'son', 'sim', 'cham', 'tro', 'nau'];
const mauLui = sp => M[(sp.charCodeAt(0) + sp.charCodeAt(1)) % M.length];
function veLui(c, tt, sp) {
  const m = C[mauLui(sp)]; hinh(c, m, tron(0, 0, 1), .08); hinh(c, m, bau(0, -.8, .5, .36), .07);
  doiMat(c, 0, -.9, .2, .13, tt); mieng(c, 0, -.62, .15, tt);
  if (BUNG[sp]) bung(c, BUNG[sp].x, BUNG[sp].y, BUNG[sp].r); else { c.fillStyle = C.than; c.font = '.4px sans-serif'; c.textAlign = 'center'; c.fillText((LOAI[sp] ? LOAI[sp].ten : sp).slice(0, 8), 0, .3); }
}

// ---- Bảng chỗ: ô cửa bụng, miệng, tầm phủ hình -------------------------------------------------------------------------------
export const BUNG = {}, MIENG = {}, KHUNG = {};
for (const sp of new Set([...Object.keys(LOAI), ...Object.keys(CON)])) {
  const n = CON[sp], b = n ? n.bung : LOAI[sp].chua ? [0, .15, .66] : null, m = n && n.mieng || [0, -.7, .25];
  BUNG[sp] = b ? { x: b[0], y: b[1], r: b[2] } : null; MIENG[sp] = { x: m[0], y: m[1], r: m[2] };
  KHUNG[sp] = BANG_KHUNG[sp] || { l: -1.15, t: -1.3, r: 1.15, b: 1.1 };
}
const giua = k => ({ x: (k.l + k.r) / 2, y: (k.t + k.b) / 2, r: Math.max(k.r - k.l, k.b - k.t) / 2 });

// Đổi cả bảng màu sang âm bản cho màn 9. Màn ấy lộn ruột: Tép nuốt được tất cả, nên Tép bỗng có ô cửa bụng như ai.
// Tép no được thu vừa khít khung của Tép thường, để chỗ nằm của nó trong bụng người khác không đổi.
let lonRuot = false; const NO = { x: 0, y: 0, s: 1 };
if (CON.tepno) { const a = giua(KHUNG.tep), b = giua(KHUNG.tepno); NO.s = a.r / b.r; NO.x = a.x - b.x * NO.s; NO.y = a.y - b.y * NO.s; }
const thuNo = o => ({ x: NO.x + o.x * NO.s, y: NO.y + o.y * NO.s, r: o.r * NO.s }), miengTep = MIENG.tep;
export function datBangMau(ten) { kit.datBangMau(ten); lonRuot = ten === 'am' && !!CON.tepno; BUNG.tep = lonRuot ? thuNo(BUNG.tepno) : null; MIENG.tep = lonRuot ? thuNo(MIENG.tepno) : miengTep; }
function hinhCua(c, sp) { if (lonRuot && sp === 'tep') { c.translate(NO.x, NO.y); c.scale(NO.s, NO.s); return CON.tepno; } return CON[sp]; }

// ---- Lớp phủ chung cho mọi loài ------------------------------------------------------------------------------------------------
// viền tia vàng của khách quý: mặt trời tua tủa sau lưng. Màu kim chỉ dùng ở đây và ở đuôi vàng.
const saoTia = (r0, r1, r2, sl) => p => { for (let i = 0; i < sl; i++) { const a = i / sl * 6.2832, g = Math.PI / sl, d = i % 2 ? r1 : r2; p.lineTo(Math.cos(a - g) * r0, Math.sin(a - g) * r0);
  p.lineTo(Math.cos(a) * d, Math.sin(a) * d); } p.closePath(); };
function tiaVang(c, x, y, r, t = 0) {
  c.save(); c.translate(x, y); c.scale(r, r); c.rotate(t * .25);
  hinh(c, C.kim, saoTia(1.0, 1.13, 1.27, 24), .035);
  if (ro(24)) gop(c, 'tiavang', C.hoe, v => { for (let i = 0; i < 24; i++) { const a = (i + .5) / 24 * 6.2832;
    v.thon(Math.cos(a) * .7, Math.sin(a) * .7, Math.cos(a) * .82, Math.sin(a) * .82, Math.cos(a) * .94, Math.sin(a) * .94, .04); } });
  c.restore();
}
// đuôi vàng: tia toả hở giữa, để cái đuôi ngả vàng không chìm vào nền vàng
function tiaToa(c, x, y, r, t = 0) {
  c.save(); c.translate(x, y); c.scale(r, r); c.rotate(t * .3);
  hinh(c, C.kim, p => { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, d = i % 2 ? 1.06 : 1.22, m = i % 2 ? .9 : .94, w = .075; p.moveTo(Math.cos(a) * .7, Math.sin(a) * .7);
    p.lineTo(Math.cos(a + w) * m, Math.sin(a + w) * m); p.lineTo(Math.cos(a) * d, Math.sin(a) * d); p.lineTo(Math.cos(a - w) * m, Math.sin(a - w) * m); p.closePath(); } }, .032);
  c.restore();
}
// vệt nướng ở hai bên vai (chỗ thân còn trống giữa ô cửa bụng và mép ngoài)
const vetNuong = c => gop(c, 'nuong', C.nau, v => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -.72 + .3 * i, x = Math.cos(a) * .86, y = .06 + Math.sin(a) * .86;
  v.thon(s * (x - .07), y + .07, s * x, y - .015, s * (x + .055), y - .08, .075); } });
// khói thơm bốc lên từ con vừa chín
function khoiThom(c, x, y, t) { for (let i = -1; i <= 1; i++) { const d = Math.sin(t * 2 + i * 2) * .05; thon(c, x + i * .26, y, x + i * .26 + .14 + d, y - .14, x + i * .26 + d, y - .3, .045); } }

const K0 = {};
export function veCon(c, sp, tt = K0) {
  c.save(); const n = hinhCua(c, sp); datCo(c); datTuThe(tt);
  if (tt.vang) { const g = giua(KHUNG[sp]); tiaVang(c, g.x, g.y, g.r, tt.t); }
  if (tt.so) c.translate(Math.sin((tt.t || 0) * 46) * .022 * tt.so, 0);
  const doi = mauTam(tt);
  if (n) n.ve(c, tt); else veLui(c, tt, sp);
  if (tt.chin && ro(24)) n && n.nuong ? n.nuong(c, tt) : vetNuong(c);
  if (doi) traMau();
  c.restore();
}
export function veTruoc(c, sp, tt = K0) {
  c.save(); const n = hinhCua(c, sp), b = BUNG[sp]; datCo(c); datTuThe(tt); const doi = mauTam(tt);
  if (n && n.truoc) n.truoc(c, tt); else if (b) bungTruoc(c, b.x, b.y, b.r);
  if (doi) traMau();
  const k = KHUNG[sp];
  if (tt.chin && ro(20)) khoiThom(c, (k.l + k.r) / 2, k.t + .06, tt.t || 0);
  if (tt.so > .3 && ro(20)) { const d = ((tt.t || 0) * 1.6) % 1, x = (k.l + k.r) / 2 + MIENG[sp].x * .45, w = (k.r - k.l) * .27; for (const s of [-1, 1]) giot(c, x + s * w, k.t + .3 + d * .22, .08); }
  c.restore();
}
// Đuôi treo từ (0,0) xuống ~(0,1.6). tt.vang = đuôi vàng · tt.dut = đuôi thằn lằn đã đứt · tt.run 0..1 = run run (đã ăn no)
export function veDuoi(c, sp, tt = K0) {
  c.save(); datCo(c); datTuThe(tt); const t = tt.t || 0;
  if (tt.run) c.rotate(Math.sin(t * 38) * .045 * tt.run);
  if (tt.vang) { tiaToa(c, 0, .82, .82, t); mauVang(); }
  const f = DUOI[tt.dut && DUOI[sp + '_dut'] ? sp + '_dut' : sp];
  if (f) f(c, tt); else thon(c, 0, 0, .3, .8, 0, 1.6, .18, C[mauLui(sp)]);
  if (tt.vang) traMau();
  c.restore();
}

// ---- Ảnh rời cho giao diện -------------------------------------------------------------------------------------------------------
function anh(px, f) { const a = document.createElement('canvas'); a.width = a.height = Math.max(1, Math.round(px)); const c = a.getContext('2d'); c.translate(a.width / 2, a.height / 2); const cu = K.khacNgay;
  K.khacNgay = true; f(c, a.width / 2); K.khacNgay = cu; return a; }
export const anhCon = (sp, px, tt) => anh(px, (c, h) => { const g = giua(KHUNG[sp] || KHUNG.tep), s = h / (g.r * (tt && tt.vang ? 1.28 : 1.04)); c.scale(s, s); c.translate(-g.x, -g.y); veCon(c, sp, tt); veTruoc(c, sp, tt); });
export const anhDuoi = (sp, px, tt) => anh(px, (c, h) => { const s = h / (tt && tt.vang ? 1.08 : .92); c.scale(s, s); c.translate(0, -.84); veDuoi(c, sp, tt); });
const anhO = (f, id, px, col) => anh(px, (c, h) => { c.scale(h, h); datCo(c); if (f) f(c, id); else hinh(c, C[col], tron(0, 0, .8), .12); });
export const anhBaoBoi = (id, px) => anhO(bt.veBaoBoi, id, px, 'hoe');
export const anhViec = (id, px) => anhO(bt.veViec, id, px, 'ma');
export const anhDau = (id, px) => anhO(bt.veDau, id, px, 'sen');

// Khắc sẵn mọi loài để lần đầu một con rơi xuống không bị khựng. Tự chạy dần lúc trình duyệt rảnh, mỗi nhịp hai loài.
export function khacSan(ds = Object.keys(CON)) { for (const sp of ds) anh(4, c => { c.scale(110, 110); veCon(c, sp); veTruoc(c, sp); if (DUOI[sp]) veDuoi(c, sp); }); }
if (typeof document !== 'undefined') {
  const ds = Object.keys(CON), hen = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 400 }) : f => setTimeout(f, 40);
  const tiep = () => { khacSan(ds.splice(0, 2)); if (ds.length) hen(tiep); }; hen(tiep);
}

// ---- Phần của Họa sĩ 3: nền, cảnh, biểu tượng, chữ -----------------------------------------------------------------------------------
const phang = m => (c, id, v) => { c.fillStyle = m; c.fillRect(v.x, v.y, v.w, v.h); };
const khong = () => {};
export const veNen = nen.veNen || phang('#f1e4c8'), veNenTruoc = nen.veNenTruoc || khong, chuanBiNen = nen.chuanBiNen || khong, MAU_BUNG = nen.MAU_BUNG || {};
export const veCanh = canh.veCanh || phang('#cfe0d8');
export const veBaoBoi = bt.veBaoBoi || khong, veViec = bt.veViec || khong, veDau = bt.veDau || khong;
export const veLogo = logo.veLogo || (c => hinh(c, C.son, tron(0, 0, .8))), veBia = logo.veBia || ((c, v) => phang('#f1e4c8')(c, '', v)), choBia = logo.choBia || (v => ({ logo: v, nut: v }));
