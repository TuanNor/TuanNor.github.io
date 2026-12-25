// LÒNG DẠ DÀY 9 VẬT CHỦ. File này là "máy in": lo bộ đệm, sóng dịch vị, vật trôi. Bản khắc của từng bụng nằm ở nen_a, nen_b, nen_c; đồ nghề chung ở nen_chung.
// Luật chung: than đặc và tương phản mạnh chỉ có ở cổ họng và mép ngoài; khoảng giữa chỉ lệch nhau rất ít độ sáng để các con vật nổi lên.
// tt = { nuoc 0..1, khep, lua, rung 0..1, bc: bố cục của bocuc.js, boQua: {hong,ruot,ngan} món nào sân khấu tự vẽ,
//        hoặc khi không có bc: hong:{x,y,r}, duong:[{x,y}], be }
import { ngau, kep } from './khac.js';
import { BUNG_A } from './nen_a.js';
import { BUNG_B } from './nen_b.js';
import { BUNG_C } from './nen_c.js';
const BUNG = { ...BUNG_A, ...BUNG_B, ...BUNG_C };
// [màu khoảng giữa, màu thành bụng, màu tối nhất] cho giao diện nhuộm theo bụng đang chơi
export const MAU_BUNG = Object.fromEntries(Object.entries(BUNG).map(([k, b]) => [k, [b.P.nen, b.P.tuong, b.P.sau]]));

const TRONG = {}, KHO = [], NHO = 4;                      // giữ tối đa 4 bụng: đủ cho lúc chuyển cảnh, không ngốn bộ nhớ điện thoại
const tam = (w, h, d) => { const a = document.createElement('canvas'); a.width = Math.max(1, Math.ceil(w * d)); a.height = Math.max(1, Math.ceil(h * d)); const g = a.getContext('2d'); g.scale(d, d); return [a, g]; };

// ----- gom số đo: bản khắc cũ còn dùng được không? So bằng số chứ không so bằng object, vì sân khấu có thể dựng lại bc giống hệt -----
const DO = new Float64Array(13);
function doDac(v, tt) {
  const bc = tt.bc, ho = bc ? bc.hong : tt.hong, D = bc ? bc.cho : tt.duong, q = tt.boQua;
  DO[0] = v.w; DO[1] = v.h; DO[2] = ho ? ho.x - v.x : v.w / 2; DO[3] = ho ? ho.y - v.y : kep(v.h * .085, 40, 78);
  DO[4] = ho ? (ho.r || ho.rong / 2) : Math.min(v.w * .42, v.h * .34); DO[5] = bc ? bc.V.y + bc.V.h - v.y : v.h - kep(v.h * .155, 64, 132); DO[6] = bc ? bc.V.y + bc.cao - v.y : v.h * .32;
  DO[7] = D ? D.length : 0; DO[8] = D && D.length ? D[0].x + D[0].y * 3 : 0; DO[9] = D && D.length ? D[D.length - 1].x + D[D.length - 1].y * 3 : 0; DO[10] = bc && bc.R || tt.be || 0;
  DO[11] = (q ? (q.hong ? 1 : 0) + (q.ruot ? 2 : 0) + (q.ngan ? 4 : 0) : 0) + (bc ? 8 : 0); DO[12] = ho && ho.be || 0;
}
function layBo(id, v, tt) {
  doDac(v, tt);
  tim: for (let i = 0; i < KHO.length; i++) {
    const b = KHO[i]; if (b.id !== id) continue; for (let k = 0; k < DO.length; k++) if (Math.abs(b.so[k] - DO[k]) > .6) continue tim;
    if (i) { KHO.splice(i, 1); KHO.unshift(b); } return b;
  }
  const b = dungBo(id, v, tt); KHO.unshift(b); if (KHO.length > NHO) KHO.pop(); return b;
}
function dungBo(id, v, tt) {
  const B = BUNG[id] || BUNG.caco, so = Float64Array.from(DO), [w, h, hx, hy, hr, day, tren] = so, bc = tt.bc, d = kep((typeof devicePixelRatio === 'number' && devicePixelRatio) || 1, 1, 2);
  const b = { id, B, P: B.P, so, w, h, hx, hy, hr, tren, d, ngang: w > h, boQua: tt.boQua || TRONG, r: ngau(id.length * 97 + id.charCodeAt(0) * 13 + id.charCodeAt(1)) };
  b.u = kep(Math.min(w / 390, h / 700), .62, 1.6);                                   // cỡ hoa văn đi theo cạnh hẹp, để dọc và ngang cùng một nét dao
  b.ry = Math.max((so[12] || kep(hr * .15, 16, 30)) * 1.36, 26 * b.u);                // nửa bề cao lỗ họng: trùm quá số của sân khấu, vì môi trên sẽ che mất nửa trên
  b.X = hx + Math.max(hx, w - hx);                                                     // mép phải tính theo bên rộng hơn, để vẽ gương hai bên vẫn kín khi họng không nằm giữa màn
  // thành bụng chỉ dày tới sát con ngoài cùng: vân gỗ rậm mà nằm sau lưng con vật thì mắt không tách ra được
  const xoe = bc && bc.cho.length ? Math.max(...bc.cho.map(o => Math.abs(o.x - v.x - hx) + o.r)) + 8 * b.u : Math.min(w * .93, h * 1.3) / 2;
  b.le = kep(b.X - hx - xoe, 22, b.X * .4);
  b.muc = Math.min(h - 46 * b.u, day + 2);                                             // mặt dịch vị lúc lặng: ngang đáy vùng chơi
  b.ruot = bc ? bc.ruot && { be: bc.ruot.be, diem: bc.ruot.diem.map(p => [p[0] - v.x, p[1] - v.y]) } : tt.duong && { be: tt.be || 0, diem: tt.duong.map(p => [p.x - v.x, p.y - v.y]) };
  b.ngan = bc && bc.ngan && bc.ngan.map(o => ({ x: o.x - v.x, y: o.y - v.y, w: o.w, h: o.h }));
  const [cv, g] = tam(w, h, d); b.tinh = cv; B.tinh(g, b);
  if (B.moi && !b.boQua.hong) { const [a, q] = tam(w, hy + 60 * b.u, d); B.moi(q, b); b.moi = a; b.moiH = hy + 60 * b.u; }
  if (B.song) {
    b.chu = B.song.chu * b.u; b.cao = B.song.cao * b.u; b.song = [];
    // mỗi dải sóng dài hơn màn đúng một chu kỳ, nên chỉ cần trượt ảnh là nước chảy mãi không lộ mối nối
    for (let k = 0; k < 3; k++) { const [a, q] = tam(w + b.chu, b.cao, d); B.song.ve(q, b, k); b.song.push(a); }
  }
  // vật trôi vẽ quanh tâm; vật treo (treo:1) lấy đầu dây làm gốc nên chừa ô phía dưới nhiều hơn
  b.vat = (B.vat || []).map(o => { const s = o.s * b.u, [a, q] = tam(s * 2.4, s * 2.4, d); q.translate(s * 1.2, o.treo ? s * .2 : s * 1.2); q.scale(s, s); o.ve(q, b.P); return { o, s, a }; });
  return b;
}
// dựng sẵn bụng kế tiếp trong lúc đang chiếu phim, để vào màn không bị khựng
export function chuanBiNen(id, v, tt = TRONG) { layBo(id, v, tt); }

const mucNuoc = (b, nuoc) => b.muc - (nuoc || 0) * Math.max(0, b.muc - b.tren - 6);
function veSong(c, b, t, tt, tu = 0, den = 99) {
  // nước dâng thì giãn các hàng sóng ra chứ không thêm hàng: vùng nước sau lưng con vật vẫn êm, và số lần vẽ không đổi
  const S = b.B.song, y0 = mucNuoc(b, b.B.dang ? tt.nuoc : 0), g0 = b.cao * S.gan, n = Math.min(den, Math.ceil((b.h - b.muc) / g0) + 1), buoc = Math.max(g0, (b.h - y0) / (n - 1)), ho = buoc - b.cao * (1 - S.dinh);
  for (let i = tu; i < n; i++) {
    const k = Math.min(2, i), chieu = i & 1 ? -1 : 1, troi = ((t * S.nhanh * b.u * (1 + (i % 4) * .25) * chieu + i * 37) % b.chu + b.chu) % b.chu;
    const y = y0 + i * buoc - b.cao * S.dinh + Math.sin(t * 1.1 + i * 1.3) * 3.2 * b.u;
    const cao = b.cao * (1 + (S.nhay ? S.nhay * (1 + kep(+tt.lua || 0, 0, 1) * 1.6) * (Math.sin(t * 6 + i * 2.1) + .6 * Math.sin(t * 11 + i)) : 0));   // lửa thì phập phồng, gốc đứng yên
    c.drawImage(b.song[k], -troi, y + b.cao - cao, b.w + b.chu, cao);
    if (ho > 0) { c.fillStyle = b.P.nuoc[k]; c.fillRect(0, y + b.cao - 1, b.w, ho + 24 * b.u); }
    for (let j = 0; j < b.vat.length; j++) if (b.vat[j].o.hang === i) veVat(c, b, b.vat[j], t, y + b.cao * S.dinh);
  }
}
function veVat(c, b, q, t, y) {
  const o = q.o, x = (b.ngang ? o.xn : o.x) * b.w, n = Math.sin(t * .9 + o.x * 9);
  c.save(); c.translate(x, y + (o.y || 0) * q.s + n * 4 * b.u); c.rotate((o.q || 0) + Math.sin(t * .7 + o.x * 5) * .09); c.drawImage(q.a, -q.s * 1.2, -q.s * 1.2, q.s * 2.4, q.s * 2.4); if (o.them) { c.scale(q.s, q.s); o.them(c, t, b.P); } c.restore();
}
// vật treo đung đưa quanh đầu dây; vật bay (bay:1) lững lờ quanh chỗ của nó, x tính từ họng ra hai bên khi màn nằm ngang
function veTreo(c, b, t) {
  for (let j = 0; j < b.vat.length; j++) { const q = b.vat[j], o = q.o;
    if (o.bay) { const x = b.ngang ? b.hx + o.xn * (b.X - b.hx - b.le + 16 * b.u) : o.x * b.w, y = (b.ngang ? o.yn : o.y) * b.h; c.save(); c.translate(x + Math.sin(t * .5 + j * 2) * 5 * b.u, y + Math.cos(t * .7 + j * 3) * 7 * b.u); c.rotate(o.q + Math.sin(t * .4 + j) * .14); c.drawImage(q.a, -q.s * 1.2, -q.s * 1.2, q.s * 2.4, q.s * 2.4); if (o.them) { c.scale(q.s, q.s); o.them(c, t, b.P); } c.restore(); continue; }
    if (!o.treo) continue; c.save(); c.translate(q.o.x(b), q.o.y(b)); c.rotate(Math.sin(t * 1.1 + j) * .07); c.drawImage(q.a, -q.s * 1.2, -q.s * .2, q.s * 2.4, q.s * 2.4); c.restore(); }
}
function mo(c, b, v, r, t) { // mở khung vẽ; rung = dạ dày rùng mình
  c.save(); c.beginPath(); c.rect(v.x, v.y, v.w, v.h); c.clip(); c.translate(v.x, v.y);
  if (r) { const z = 1 + r * .022; c.translate(b.hx + Math.sin(t * 61) * r * 3, b.h / 2 + Math.cos(t * 47) * r * 3); c.scale(z, z); c.translate(-b.hx, -b.h / 2); }
}
export function veNen(c, id, v, t = 0, tt = TRONG) {
  const b = layBo(id, v, tt); mo(c, b, v, tt.rung || 0, t);
  c.drawImage(b.tinh, 0, 0, b.w, b.h);
  if (b.B.dong) b.B.dong(c, b, t, tt);
  veTreo(c, b, t);
  if (b.song) veSong(c, b, t, tt);
  if (b.B.truoc) b.B.truoc(c, b, t, tt);
  c.restore();
}
// Lớp đè lên trước con vật và đuôi: môi trên của họng (đuôi như chui từ trong ra), sóng cá voi dâng qua chân, tàn lửa.
export function veNenTruoc(c, id, v, t = 0, tt = TRONG) {
  const b = layBo(id, v, tt); if (!b.moi && !b.B.de) return; mo(c, b, v, tt.rung || 0, t);
  if (b.moi) { const s = 1 + (tt.rung || 0) * .12 * Math.sin(t * 40); c.translate(0, b.hy); c.scale(1, s); c.drawImage(b.moi, 0, -b.hy, b.w, b.moiH); c.scale(1, 1 / s); c.translate(0, -b.hy); }
  if (b.B.de) b.B.de(c, b, t, tt, veSong);
  c.restore();
}
