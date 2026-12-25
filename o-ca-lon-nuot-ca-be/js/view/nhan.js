// DẤU VÀ NHÃN TRÊN SÂN KHẤU: dấu mộc ghi cỡ, triện ×n, dải tổng hơi, thẻ treo trên đuôi, nhãn xem trước khi nuốt.
// Tất cả khắc một lần ra ảnh rồi dán lại: chữ có viền là thứ đắt nhất của canvas trên điện thoại.
import { C } from './ve/index.js';

const TO = 'Lalezar, "Arial Black", sans-serif', THUONG = 'Itim, "Comic Sans MS", sans-serif';
const kho = new Map(); let _dpr = 2, _do = null;
export const xoaKhoNhan = () => kho.clear();
export function datDoNetNhan(d) { if (d !== _dpr) { _dpr = d; kho.clear(); } }
const rong = (chu, f) => { if (!_do) _do = document.createElement('canvas').getContext('2d'); _do.font = f; return _do.measureText(chu).width; };
/** Khắc một hình vào ảnh, gọi lại cùng khoá thì lấy ảnh cũ. Gốc toạ độ ở giữa ảnh. */
export function tam(khoa, w, h, ve) {
  const cu = kho.get(khoa); if (cu) return cu;
  const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * _dpr)); cv.height = Math.max(1, Math.ceil(h * _dpr));
  const c = cv.getContext('2d'); c.scale(_dpr, _dpr); c.translate(w / 2, h / 2); c.lineJoin = c.lineCap = 'round'; c.textAlign = 'center'; ve(c);
  if (kho.size > 260) kho.delete(kho.keys().next().value);
  const a = { cv, w, h }; kho.set(khoa, a); return a;
}
export const dan = (c, a, x, y, z = 1, q = 0) => { if (q || z !== 1) { c.save(); c.translate(x, y); if (q) c.rotate(q); c.scale(z, z); c.drawImage(a.cv, -a.w / 2, -a.h / 2, a.w, a.h); c.restore(); } else c.drawImage(a.cv, x - a.w / 2, y - a.h / 2, a.w, a.h); };

// ---------- số kiểu Việt, gọn cho vừa nhãn ----------
const cham = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export function soGon(n) {
  n = Math.round(n); if (n < 1e6) return cham(n);
  for (const [m, t] of [[1e15, ' triệu tỷ'], [1e12, ' nghìn tỷ'], [1e9, ' tỷ'], [1e6, ' triệu']]) if (n >= m) { const v = n / m; return (v >= 100 ? cham(Math.floor(v)) : String(Math.floor(v * 10) / 10).replace('.', ',')) + t; }
}

// mép khắc tay: vòng tròn hơi méo, mỗi dấu méo một kiểu theo số của nó
function meo(c, r, hat, bien = .035) { c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, k = r * (1 + bien * Math.sin(a * 3 + hat) + bien * .6 * Math.sin(a * 7 + hat * 2.3)); c.lineTo(Math.cos(a) * k, Math.sin(a) * k); } c.closePath(); }

/** Dấu mộc tròn ghi cỡ: giấy trắng, vành mực, số to. */
export const dauCo = (co, r) => tam('co' + co + '|' + (r * 2 | 0), r * 2 + 8, r * 2 + 8, c => {
  c.fillStyle = C.than; meo(c, r + 1.6, co); c.fill(); c.fillStyle = C.diep; meo(c, r - 1, co + 2, .02); c.fill();
  c.strokeStyle = C.than; c.lineWidth = 1; meo(c, r - 3, co + 1, .02); c.stroke();
  c.fillStyle = C.than; c.font = `${r * 1.62}px ${TO}`; c.fillText(co, 0, r * .56);
});
/** Triện đỏ ghi số nhân của một cái bụng. khit, cang: thêm viền răng cho biết đây là bụng "được ăn thêm". */
export const dauNhan = (nhan, r, khit, cang) => tam('nh' + nhan + '|' + (r * 2 | 0) + (khit ? 'k' : '') + (cang ? 'c' : ''), r * 3.4, r * 3, c => {
  const chu = '×' + (Number.isInteger(nhan) ? nhan : String(Math.round(nhan * 10) / 10).replace('.', ',')), f = `${r * 1.5}px ${TO}`, w = Math.max(r * .92, rong(chu, f) / 2 + r * .3), h = r * .92;
  const hop = (them, m) => { c.beginPath(); c.roundRect(-w - them, -h - them, 2 * (w + them), 2 * (h + them), m); };
  c.fillStyle = C.diep;
  if (khit || cang) { c.beginPath(); const n = 22; for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, k = i % 2 ? 1.12 : 1.36; c.lineTo(Math.cos(a) * w * k * 1.12, Math.sin(a) * h * k * 1.16); } c.closePath(); c.fillStyle = C.than; c.fill(); }
  c.fillStyle = C.diep; hop(2.2, r * .4); c.fill(); c.fillStyle = '#c4412a'; hop(0, r * .3); c.fill();
  c.strokeStyle = '#fbf3e0'; c.lineWidth = Math.max(.8, r * .07); hop(-r * .14, r * .2); c.stroke();
  c.fillStyle = '#fbf3e0'; c.font = f; c.fillText(chu, 0, r * .52);
});
/** Tổng hơi dưới tổ. kieu 0 con lẻ (chữ trần) · 1 tổ (dải giấy) · 2 tổ đang giữ Tép (dải giấy viền son: chỉ tổ này mới ợ được). */
export const nhanHoi = (v, kieu, u = 1) => {
  const so = soGon(v), f1 = `${(kieu ? 19 : 16) * u}px ${TO}`, f2 = `${12.5 * u}px ${THUONG}`, w1 = rong(so, f1), w2 = rong('hơi', f2), w = w1 + w2 + 4 * u, h = 20 * u;
  return tam('hoi' + so + kieu + (u * 20 | 0), w + 26, h + 10, c => {
    if (kieu) {
      const a = w / 2 + 8 * u, b = h / 2; const dai = k => { c.beginPath(); c.moveTo(-a - k, -b - k); c.lineTo(a + k, -b - k); c.lineTo(a - 4 * u + k, 0); c.lineTo(a + k, b + k); c.lineTo(-a - k, b + k); c.lineTo(-a + 4 * u - k, 0); c.closePath(); };
      c.fillStyle = kieu === 2 ? '#c4412a' : C.than; dai(kieu === 2 ? 2.4 : 1.6); c.fill(); c.fillStyle = C.diep; dai(0); c.fill();
    }
    else { c.fillStyle = C.diep; c.fillRect(-w / 2, -4 * u, w, 8 * u); }   // lấp khe giữa số và chữ cho nền khỏi lọt qua
    c.textAlign = 'left'; const viet = (chu, f, x, y) => { c.font = f; if (!kieu) { c.strokeStyle = C.diep; c.lineWidth = 4 * u; c.strokeText(chu, x, y); } c.fillStyle = C.than; c.fillText(chu, x, y); };
    viet(so, f1, -w / 2, 6.4 * u); viet('hơi', f2, -w / 2 + w1 + 4 * u, 5.4 * u);
  });
};
/** Thẻ treo trên đuôi: tên + cỡ, hoặc dấu hỏi. ben = treo bên cạnh (màn thấp). */
export const anhThe = ({ ten, co, la, vang }, u = 1) => {
  const f = `${15 * u}px ${THUONG}`, w = la ? 34 * u : rong(ten, f) + 36 * u, h = 26 * u;
  return tam('the' + (la ? '?' : ten + co) + (vang ? 'v' : '') + (u * 20 | 0), w + 10, h + 14, c => {
    const hop = k => { c.beginPath(); c.moveTo(-w / 2 + 6 - k, -h / 2 - k); c.lineTo(w / 2 - 6 + k, -h / 2 - k); c.lineTo(w / 2 + k, -h / 2 + 6 - k); c.lineTo(w / 2 + k, h / 2 + k); c.lineTo(-w / 2 - k, h / 2 + k); c.lineTo(-w / 2 - k, -h / 2 + 6 - k); c.closePath(); };
    const muc = vang ? '#231a16' : C.than, giay = vang ? '#fbf3e0' : C.diep;    // thẻ vàng giữ mực đen giấy trắng cả ở màn âm bản, không thì chữ trắng chìm vào nền kim
    c.translate(0, 2); c.fillStyle = muc; hop(2); c.fill(); c.fillStyle = vang ? C.kim || '#ffc83a' : C.diep; hop(0); c.fill();
    c.fillStyle = muc; c.beginPath(); c.arc(0, -h / 2, 2.4 * u, 0, 7); c.fill();
    if (la) { c.fillStyle = '#c4412a'; c.font = `${23 * u}px ${TO}`; c.fillText('?', 0, 8 * u); return; }
    const x = -w / 2 + 15 * u; c.fillStyle = muc; c.beginPath(); c.arc(x, 0, 10 * u, 0, 7); c.fill();
    c.fillStyle = giay; c.font = `${17 * u}px ${TO}`; c.fillText(co, x, 6 * u);
    c.fillStyle = muc; c.font = f; c.textAlign = 'left'; c.fillText(ten, x + 14 * u, 5 * u);
  });
};
/** Nhãn khi rê con này lên miệng con kia: "×3 VỪA KHÍT · 24 → 72". */
export const nhanXem = ({ nhan, chu, tu, den }, u = 1) => {
  const f1 = `${17 * u}px ${TO}`, f2 = `${25 * u}px ${TO}`, so = tu === null ? soGon(den) : `${soGon(tu)} → ${soGon(den)}`, wn = nhan ? 40 * u : 0, w1 = chu ? rong(chu, f1) : 0, w2 = rong(so, f2), w = Math.max(w1, w2) + wn + 26 * u, h = (chu ? 54 : 36) * u;
  return tam('xem' + nhan + chu + so + (u * 20 | 0), w + 12, h + 12, c => {
    const hop = k => { c.beginPath(); c.roundRect(-w / 2 - k, -h / 2 - k, w + 2 * k, h + 2 * k, 9 + k); };
    c.fillStyle = C.than; hop(2.6); c.fill(); c.fillStyle = C.diep; hop(0); c.fill();
    const x = -w / 2 + 12 * u + wn, g = x + (w - wn - 24 * u) / 2;
    if (nhan) { const r = 17 * u, X = -w / 2 + 8 * u + r; c.save(); c.translate(X, 0); c.rotate(-.12); c.fillStyle = '#c4412a'; c.beginPath(); c.roundRect(-r, -r, 2 * r, 2 * r, 6 * u); c.fill(); c.strokeStyle = '#fbf3e0'; c.lineWidth = 1.2 * u; c.beginPath(); c.roundRect(-r + 2.6 * u, -r + 2.6 * u, 2 * r - 5.2 * u, 2 * r - 5.2 * u, 4 * u); c.stroke(); c.fillStyle = '#fbf3e0'; const s = '×' + String(Math.round(nhan * 10) / 10).replace('.', ','); c.font = `${(s.length > 2 ? 19 : 25) * u}px ${TO}`; c.fillText(s, 0, 8.6 * u); c.restore(); }
    if (chu) { c.fillStyle = '#c4412a'; c.font = f1; c.fillText(chu, g, -6 * u); }
    c.fillStyle = C.than; c.font = f2; c.fillText(so, g, (chu ? 18 : 9) * u);
  });
};
/** Chữ ngắn trên dải giấy (tên con mới gặp, "Đói quá"…). */
export const nhanChu = (chu, u = 1, mau = C.diep, font = 'to') => { const f = `${(font === 'to' ? 19 : 15) * u}px ${font === 'to' ? TO : THUONG}`, w = rong(chu, f) + 20 * u, h = 27 * u; return tam('chu' + chu + mau + font + (u * 20 | 0), w + 8, h + 8, c => { c.fillStyle = C.than; c.beginPath(); c.roundRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4, 8); c.fill(); c.fillStyle = mau; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6); c.fill(); c.fillStyle = C.than; c.font = f; c.fillText(chu, 0, 6.4 * u); }); };
