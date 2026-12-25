// VẼ TỔ LỒNG NHAU: một con, trong bụng nó là các con khác, cứ thế vào trong.
// Mọi toạ độ tính theo "bán kính thân" của con đang vẽ.
import { veCon, veTruoc, BUNG, KHUNG, C } from './ve/index.js';
import { bung, bungTruoc } from './ve/kit.js';

// Xếp n hình tròn vào hình tròn bán kính 1: [x, y, r]. n lớn thì xếp xoắn ốc.
const XEP = {
  1: [[0, 0, .97]],
  2: [[-.47, .04, .54], [.47, .04, .54]],
  3: [[-.46, -.28, .48], [.46, -.28, .48], [0, .5, .48]],
  4: [[-.42, -.42, .41], [.42, -.42, .41], [-.42, .42, .41], [.42, .42, .41]],
  5: [[0, -.62, .37], [.59, -.19, .37], [.37, .5, .37], [-.37, .5, .37], [-.59, -.19, .37]],
  6: [[0, 0, .33], [0, -.66, .33], [.63, -.2, .33], [.39, .54, .33], [-.39, .54, .33], [-.63, -.2, .33]],
  7: [[0, 0, .33], [0, -.66, .33], [.57, -.33, .33], [.57, .33, .33], [0, .66, .33], [-.57, .33, .33], [-.57, -.33, .33]],
};
export function xepBung(n) {
  if (XEP[n]) return XEP[n];
  const r = .82 / Math.sqrt(n), a = []; for (let i = 0; i < n; i++) { const q = i * 2.39996, d = (1 - r) * Math.sqrt((i + .5) / n); a.push([Math.cos(q) * d, Math.sin(q) * d, r]); }
  return (XEP[n] = a);
}
const KHUNG_LUI = { l: -1.15, t: -1.3, r: 1.15, b: 1.1 };
// Tép (và mọi con bình thường không có ô cửa) ở màn lộn ruột cũng nuốt được: khi ấy nó mọc tạm một cái bụng tròn.
const BUNG_TAM = { x: .06, y: .12, r: .7 };
export const bungCua = sp => BUNG[sp] || BUNG_TAM;
// hộp bao của một loài quy về hình tròn: tâm + bán kính, để đặt vừa vào một chỗ tròn
const _tron = {};
export function tronCua(sp) {
  if (_tron[sp]) return _tron[sp];
  const k = KHUNG[sp] || KHUNG_LUI;
  return (_tron[sp] = { x: (k.l + k.r) / 2, y: (k.t + k.b) / 2, r: Math.max(k.r - k.l, k.b - k.t) / 2 });
}
// con thứ i nằm ở đâu trong hệ toạ độ của mẹ n: {x, y, s} (s = tỉ lệ thu nhỏ). Máy quay cảnh ợ cũng dùng hàm này để biết đường lùi ra.
export function viTriCon(n, i, ra = {}) {
  const b = bungCua(n.sp), [x, y, r] = xepBung(n.kids.length)[i], t = tronCua(n.kids[i].sp), s = b.r * r * .96 / t.r;
  ra.x = b.x + x * b.r - t.x * s; ra.y = b.y + y * b.r - t.y * s; ra.s = s; return ra;
}
// Bán kính thân (px) của một con cỡ `co` khi con to nhất được bán kính P. Đường cong thoải: cỡ 3–4 đã bằng ba phần tư cỡ 9
// để còn ngắm được tranh và nhìn vào bụng; ai nuốt được ai thì đã có dấu mộc ghi cỡ.
const THEO_CO = [.48, .57, .64, .7, .75, .8, .85, .9, .95, 1];
export function banKinh(sp, co, P) { const k = KHUNG[sp] || KHUNG_LUI; return P * THEO_CO[Math.max(0, Math.min(9, Math.round(co)))] * Math.min(1.06, 2.59 / (k.b - k.t), 2.6 / (k.r - k.l)); }
export const chanCua = sp => (KHUNG[sp] || KHUNG_LUI).b;       // từ tâm thân xuống bàn chân
export const dinhCua = sp => (KHUNG[sp] || KHUNG_LUI).t;       // từ tâm thân lên đỉnh đầu

// ---------- ẢNH VẼ SẴN CHO CON NHỎ ----------
// Con nằm sâu trong bụng chỉ vài chục điểm ảnh, vẽ lại từng nét mỗi khung là phí. Khắc sẵn 4 nhịp × 3 vẻ mặt rồi dán,
// còn thở, lắc, nảy thì đã có phép dời hình lo, nên nhìn vẫn sống.
const NGUONG = 62;                                             // bán kính (điểm ảnh máy) lớn hơn thì vẽ nét thật
const TRAN = 5.5e6;                                            // trần bộ nhớ ảnh: khoảng 22 MB
const kho = new Map(), soLoai = new Map(); let _dpr = 2, dienTich = 0, conDuocTao = 4;
const TT_ANH = { t: 0, nx: 0, ny: .25, nham: 0, mo: 0, chin: 0, vang: 0, vui: 0 };
export function datDoNet(d) { if (d !== _dpr) { _dpr = d; xoaKhoAnh(); } }
export function xoaKhoAnh() { kho.clear(); dienTich = 0; }
export const khungMoi = () => { conDuocTao = 4; };            // mỗi khung hình chỉ khắc thêm tối đa 4 ảnh để không khựng
export const soAnh = () => ({ anh: kho.size, mp: dienTich / 1e6 });
function layAnh(sp, pm, tt) {
  let si = soLoai.get(sp); if (si === undefined) soLoai.set(sp, si = soLoai.size);
  const nac = Math.max(0, Math.ceil(Math.log(pm / 7) / .2624)), ve = tt.nham > .55 ? 1 : tt.mo > .4 ? 2 : 0, pha = ((tt.t || 0) * 2.6 + (tt.pha || 0)) & 3;
  const goc = ((si * 32 + nac) * 4 + (tt.chin ? 2 : 0) + (tt.vang ? 1 : 0)) * 16, khoa = goc + ve * 4 + pha;
  const cu = kho.get(khoa); if (cu) return cu;
  if (conDuocTao <= 0) { const tam = kho.get(goc) || kho.get(goc + ve * 4) || kho.get(goc + pha); if (tam) return tam; }
  conDuocTao--;
  const s = 7 * Math.exp(nac * .2624), k = KHUNG[sp] || KHUNG_LUI, le = tt.vang ? .42 : .14, w = Math.ceil((k.r - k.l + 2 * le) * s), h = Math.ceil((k.b - k.t + 2 * le) * s);
  if (dienTich + 2 * w * h > TRAN) xoaKhoAnh();
  const cv = document.createElement('canvas'); cv.width = 2 * w; cv.height = h; const c = cv.getContext('2d');
  TT_ANH.t = pha * .42; TT_ANH.nham = ve === 1 ? 1 : 0; TT_ANH.mo = ve === 2 ? .8 : 0; TT_ANH.chin = tt.chin || 0; TT_ANH.vang = tt.vang || 0; TT_ANH.vui = tt.vui || 0;
  for (const truoc of [0, 1]) {
    c.setTransform(s, 0, 0, s, (le - k.l) * s + truoc * w, (le - k.t) * s);
    if (truoc) veTruoc(c, sp, TT_ANH); else veCon(c, sp, TT_ANH);
  }
  dienTich += 2 * w * h; const a = { cv, w, h, x: k.l - le, y: k.t - le, dw: w / s, dh: h / s }; kho.set(khoa, a); return a;
}

const TRONG = {}, NGAN = Array.from({ length: 16 }, () => ({ x: 0, y: 0, s: 1 }));   // chỗ nháp theo độ sâu, khỏi tạo object mỗi khung
// cx = {
//   tuThe(n, sau, cha, v) → tư thế (có thể thêm dx, dy, q, sx, sy, z, an; cat = cắt theo viền bụng; pha = lệch nhịp), v = chỗ của nó trong bụng mẹ
//   sauCon(c, n, px, sau, cha)  gọi sau khi vẽ xong một con (đóng dấu ×n…)
//   toiThieu: px nhỏ nhất còn vẽ hình (nhỏ hơn thành chấm) · song: true = luôn vẽ nét thật · khongCat: true = chỉ cắt viền bụng khi tư thế bảo cat }
export function veTo(c, n, px, cx, sau = 0, cha = null, v = null) {
  const tt = (cx.tuThe && cx.tuThe(n, sau, cha, v)) || TRONG;
  if (tt.an) return;
  c.save();
  if (tt.dx || tt.dy) c.translate(tt.dx || 0, tt.dy || 0);
  if (tt.q) c.rotate(tt.q);
  if (tt.sx || tt.sy || tt.z) { const z = tt.z || 1; c.scale((tt.sx || 1) * z, (tt.sy || 1) * z); px *= z; }
  if (px < (cx.toiThieu || 3.6)) { cham(c, n.sp); c.restore(); return; }
  const coCon = n.kids.length > 0, a = !cx.song && px * _dpr < NGUONG ? layAnh(n.sp, px * _dpr, tt) : null;
  if (a) c.drawImage(a.cv, 0, 0, a.w, a.h, a.x, a.y, a.dw, a.dh); else veCon(c, n.sp, tt);
  if (coCon) {
    const b = bungCua(n.sp), cat = !cx.khongCat || tt.cat;
    if (!BUNG[n.sp]) bung(c, b.x, b.y, b.r);
    if (cat) { c.save(); c.beginPath(); c.arc(b.x, b.y, b.r * .985, 0, 7); c.clip(); }
    for (let i = 0; i < n.kids.length; i++) { const v = viTriCon(n, i, NGAN[sau]); c.save(); c.translate(v.x, v.y); c.scale(v.s, v.s); veTo(c, n.kids[i], px * v.s, cx, sau + 1, n, v); c.restore(); }
    if (cat) c.restore();
    if (!BUNG[n.sp]) bungTruoc(c, b.x, b.y, b.r);
  }
  if (a) c.drawImage(a.cv, a.w, 0, a.w, a.h, a.x, a.y, a.dw, a.dh); else veTruoc(c, n.sp, tt);
  if (cx.sauCon) cx.sauCon(c, n, px, sau, cha);
  c.restore();
}
function cham(c, sp) { c.fillStyle = C.than; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.fillStyle = sp === 'tep' ? C.sen : C.hoe; c.beginPath(); c.arc(0, 0, .58, 0, 7); c.fill(); }
