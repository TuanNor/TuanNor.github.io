// ẢNH NHỎ CHO GIAO DIỆN: con vật, đuôi, bảo bối, việc bếp, cả tổ lồng nhau. Vẽ một lần rồi giữ bản gốc, chỗ nào cần thì in lại.
import * as V from '../view/ve/index.js';
import { veTo, tronCua } from '../view/to.js';

const kho = new Map();
const dpr = () => Math.min(3, window.devicePixelRatio || 1);
export const xoaKhoHinh = () => kho.clear();              // gọi sau khi đổi bảng màu dương / âm

// Trả về một canvas mới mỗi lần (một canvas chỉ nằm được một chỗ trong trang) nhưng chép từ bản gốc nên rất nhẹ
function in_(khoa, px, ve) {
  const k = khoa + '@' + px; let goc = kho.get(k);
  if (!goc) { goc = ve(Math.round(px * dpr())); if (kho.size > 400) kho.clear(); kho.set(k, goc); }
  const e = document.createElement('canvas'); e.width = goc.width; e.height = goc.height;
  e.style.width = e.style.height = px + 'px'; e.setAttribute('aria-hidden', 'true');
  e.getContext('2d').drawImage(goc, 0, 0);
  return e;
}
export const hinhCon = (sp, px, tt) => in_('con' + sp + (tt ? JSON.stringify(tt) : ''), px, n => V.anhCon(sp, n, tt));
export const hinhDuoi = (sp, px, tt) => in_('duoi' + sp + (tt ? JSON.stringify(tt) : ''), px, n => V.anhDuoi(sp, n, tt));
export const hinhBaoBoi = (id, px) => in_('bb' + id, px, n => V.anhBaoBoi(id, n));
export const hinhViec = (id, px) => in_('viec' + id, px, n => V.anhViec(id, n));

// Cả tổ, nhìn thấu các lớp bụng. Không giữ bản gốc vì tổ đổi liên tục.
export function hinhTo(con, px) {
  const n = Math.round(px * dpr()), e = document.createElement('canvas'); e.width = e.height = n;
  e.style.width = e.style.height = px + 'px'; e.setAttribute('aria-hidden', 'true');
  veToVao(e, con); return e;
}
function veToVao(e, con, tuThe) {
  const c = e.getContext('2d'), n = e.width, t = tronCua(con.sp), s = n / 2 / (t.r * 1.04);
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, n, n);
  c.translate(n / 2, n / 2); c.scale(s, s); c.translate(-t.x, -t.y);
  veTo(c, con, s, { t: 0, toiThieu: 5, tuThe: tuThe || (k => ({ nx: 0, ny: .2, chin: k.chin, vang: k.vang })) });
}
// Chân dung vật chủ. "Bạn" không phải con vật nào: chỉ là một bàn tay
export function hinhVatChu(id, px, tt) {
  if (id === 'ban') return in_('ban', px, n => { const e = document.createElement('canvas'); e.width = e.height = n; const c = e.getContext('2d'); c.scale(n / 60, n / 60); veTay(c); return e; });
  return hinhCon(V.CON[id] ? id : 'caro', px, tt);
}
// bàn tay chỉ: nét than, mảng giấy lệch bản in (cùng kiểu với bàn tay chỉ dẫn)
export function veTay(c) {
  const d = new Path2D('M22 54Q12 44 9 34Q8 29 12 29Q16 29 19 36L19 12Q19 7 23 7Q27 7 27 12L27 27Q28 23 32 24Q35 24 35 29Q37 26 40 27Q43 28 43 32Q46 30 48 32Q51 34 50 40Q49 48 43 54Z');
  c.save(); c.translate(1.6, 1.3); c.fillStyle = V.C.sen; c.fill(d); c.restore();
  c.strokeStyle = V.C.than; c.lineWidth = 3.4; c.lineJoin = c.lineCap = 'round'; c.stroke(d); c.lineWidth = 2.2; c.stroke(new Path2D('M27 27V34M35 29V35M43 32V37'));
}
