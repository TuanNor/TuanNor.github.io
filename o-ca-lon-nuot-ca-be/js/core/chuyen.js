// MỘT CHUYẾN: chuỗi vật chủ nuốt nhau, giữa hai màn là mẹt hàng "ba giây tự do". Thuần dữ liệu, JSON hoá được, tất định theo hạt giống.
// Chuyến có hai nguồn ngẫu nhiên tách nhau: mỗi màn một hạt giống riêng (tính từ c.seed và số màn), chợ dùng c.r. Nhờ vậy đổi mẹt không làm đổi đuôi ở màn sau.
import { taoMan, chiSoThe } from './luat.js';
import { taoRng, ngau, chon, xao, chonNang } from './rng.js';
import { LOAI, MO_SAN } from '../data/loai.js';
import { BAOBOI, TUI_BAOBOI } from '../data/baoboi.js';
import { VATCHU } from '../data/vatchu.js';
import { THUCDON, THUCDON_DAU } from '../data/thucdon.js';
import { VIECBEP, THUCDON_ITNHAT, OT } from '../data/viecbep.js';
import { MO_SAN_BB, DO_CAY } from '../data/mokhoa.js';

// ---------- CON SỐ KINH TẾ ----------
export const KINH_TE = {
  vayDau: 4,
  thoat: 4, trum: 2,                    // thưởng thoát màn; vật chủ trùm thêm 2
  luotThua: 5,                          // mỗi lượt kéo thừa 1 vảy, tối đa
  bacDu: [1.25, 1.6, 2, 3, 5],          // sức ợ vượt mục tiêu mấy lần thì thêm 1 vảy mỗi bậc (tối đa 5)
  giaBan: [3, 5, 7, 11],                // giá bạn đường theo độ hiếm; khách quen giảm nửa
  soBan: 3, soBB: 2, soViec: 2, soOt: 2,
  giaDoi: 2,                            // đổi mẹt: 2, 3, 4… về 2 ở chợ sau
  coc: { gia: 3, mat: [0, .2, .35, .5], vay: [3, 5, 8, 12] },  // mat[i] = tỉ lệ cóc nuốt mất nếu đang cầm món tầng i mà chọc tiếp
};
export const KHONG_DAY = { dau: 60, nhan: 3.8, gat: .3 };                // mục tiêu Không Đáy: dau × nhan mỗi màn, từ màn 10 mỗi màn nhân gắt thêm, rồi × he của vật chủ
const K = KINH_TE;
const co = (c, id) => c.bb.includes(id);
const chep = x => JSON.parse(JSON.stringify(x));
const loi = (lyDo = '') => ({ ok: false, lyDo, sk: [] });
const duoc = (...sk) => ({ ok: true, lyDo: '', sk });
const hat = (a, b) => { let x = Math.imul((a >>> 0) ^ Math.imul(b + 1, 0x9E3779B1), 0x85EBCA6B); x = Math.imul(x ^ (x >>> 13), 0xC2B2AE35); return (x ^ (x >>> 16)) >>> 0; };
const gonSo = x => Number(x.toPrecision(2));

// ---------- MỞ CHUYẾN ----------
const taoKy = cay => ({ cay, man: 0, thoat: [], thang: 0, oMax: 0, lopMax: 0, khitMax: 0, conMax: 0, loaiMax: 0, cangMax: 0, kienMax: 0, uMax: 0, oMotMan: 0, thuaMax: 0, vayMax: 0, keo: 0, soO: 0, vang: 0, hang: 0, hoaRong: 0, ot: 0, coc4: 0, gap: {} });
function themThe(c, sp, tu) { const cid = ++c.soThe; c.the[cid] = { cid, sp, co: tu ? tu.co : 0, hoi: tu ? tu.hoi : 0, chua: tu ? tu.chua : 0 }; return cid; }
export function taoChuyen({ thucDon = THUCDON_DAU, cay = 0, seed = 1, mo = MO_SAN, moBB = MO_SAN_BB, khongDay = 0, kichBan = null } = {}) {
  const T = THUCDON[thucDon];
  const c = { v: 1, seed: seed >>> 0, r: taoRng(hat(seed, 977)), thucDon, cay, khongDay: khongDay ? 1 : 0, tuDay: khongDay ? 0 : -1, lop: 0, the: {}, soThe: 0, uid: 1, bb: [...T.bb], vay: K.vayDau, tepCong: 0, mo: [...mo], moBB: [...moBB], buoc: 'man', man: null, cho: null, khach: [], ot: '', kichBan, hoc: null, ky: taoKy(cay) };
  for (const [sp, n] of T.con) for (let i = 0; i < n; i++) themThe(c, sp);
  return c;
}
// thắng rồi mà còn muốn đi: chuyến thường rẽ xuống Không Đáy, giữ nguyên thực đơn và túi
export function diTiep(c) {
  if (c.buoc !== 'thang') return loi();
  c.khongDay = 1; c.tuDay = c.lop; c.buoc = 'cho'; return duoc();
}

// ---------- VẬT CHỦ VÀ MỤC TIÊU ----------
// Không Đáy: mỗi vòng xáo đủ 8 vật chủ (trừ Cá Cờ không có luật gì), không ai gặp hai màn liền.
export function vatChuO(c, lop) {
  if (c.tuDay < 0 || lop < c.tuDay) return VATCHU[lop];
  const ds = VATCHU.slice(1), k = lop - c.tuDay, vong = Math.floor(k / ds.length);
  const xep = v => xao(taoRng(hat(c.seed, 5000 + v)), ds), a = xep(vong);
  if (vong && a[0].id === xep(vong - 1).at(-1).id) [a[0], a[1]] = [a[1], a[0]];
  return a[k % ds.length];
}
export function mucTieu(c, lop, heso = 1) {
  const V = vatChuO(c, lop), day = c.tuDay >= 0 && lop >= c.tuDay; let d = V.dich;
  if (day) { d = KHONG_DAY.dau * V.he; for (let i = 1; i <= lop; i++) d *= KHONG_DAY.nhan + KHONG_DAY.gat * Math.max(0, i - 8); }   // càng xuống sâu càng gắt, nên ai rồi cũng tới đáy của mình
  for (const x of DO_CAY.slice(1, c.cay + 1)) heso *= x.heso || 1;
  return heso === 1 && !day ? d : Math.max(20, gonSo(d * heso));
}
function luatMan(c, lop, ot) { // vật chủ sau khi tính độ cay và quả ớt đã ăn
  const V = vatChuO(c, lop), r = { ...V, luat: { ...V.luat }, cu: 0 }; let heso = 1;
  for (const x of DO_CAY.slice(1, c.cay + 1)) { r.cu += x.cu || 0; if (V.trum) r.luot += x.luotTrum || 0; }
  if (ot) { const { doi = {}, luat } = OT[ot]; r.luot += doi.luot || 0; r.cho += doi.cho || 0; r.cu += doi.cu || 0; heso = doi.heso || 1; Object.assign(r.luat, luat); }
  r.dich = mucTieu(c, lop, heso); return r;
}
export const vatChuKe = c => vatChuO(c, c.lop);                          // c.lop = màn đang chơi, hoặc màn SẮP chơi nếu đang ở chợ
// để giao diện giới thiệu cái mồm đang há chờ (đã tính độ cay, quả ớt vừa ăn, bảo bối thêm chỗ)
export function thongTinMan(c, lop = c.lop) {
  const V = luatMan(c, lop, c.ot);
  return { lop, id: V.id, ten: V.ten, hinh: V.hinh, moTa: V.moTa, vao: V.vao, trum: V.trum || 0, luat: V.luat, dich: V.dich, luot: V.luot, cho: V.cho + (co(c, 'ruot') ? 1 : 0), cu: Math.max(0, 2 + (co(c, 'long') ? 2 : 0) + V.cu), ot: c.ot };
}

// ---------- MỘT MÀN ----------
export function moMan(c, tuy) {                                         // tuy = {kichBan}: dãy đuôi soạn sẵn cho lần chơi đầu tiên (đưa ở đây hay ở taoChuyen đều được)
  if (c.man && !c.man.xong) return { m: c.man, sk: [] };                 // màn đang dở (vừa mở lại trang) thì chơi tiếp
  const V = luatMan(c, c.lop, c.ot);
  const { m, sk } = taoMan({ lop: c.lop, vc: V, dich: V.dich, the: chep(c.the), bb: [...c.bb], vay: c.vay, mo: c.mo, tepCong: c.tepCong, seed: hat(c.seed, c.lop), uid: c.uid, kichBan: (tuy && tuy.kichBan) || c.kichBan });
  m.ot = c.ot; c.ot = ''; if (!c.lop) c.hoc = (tuy && tuy.kichBan) || c.kichBan; c.kichBan = null; c.man = m;
  return { m, sk };
}
// chuyến đầu đời: thua ở màn 1 thì chưa tính, làm lại với đúng dãy đuôi cũ. Gọi TRƯỚC xongMan; chuyến khác trả {ok:false}.
export function lamLaiMan(c) {
  if (c.buoc !== 'man' || c.lop || !c.hoc || !c.man || c.man.xong !== 'thua') return loi();
  c.man = null; return { ok: true, lyDo: '', ...moMan(c, { kichBan: c.hoc }) };
}
function gopMan(c, m) { // cộng số liệu của màn vào kỷ lục chuyến
  const k = c.ky, s = m.so, nhat = (a, x) => { k[a] = Math.max(k[a], x); };
  k.keo += m.daKeo; k.soO += m.soO; k.vang += m.khach.length; k.hang += s.hang; k.hoaRong += m.hoaRong;
  nhat('oMotMan', m.soO); nhat('oMax', m.oMax); nhat('lopMax', m.lopMax); nhat('khitMax', m.khitMax); nhat('conMax', s.con); nhat('loaiMax', s.loai); nhat('cangMax', s.cang); nhat('kienMax', s.kien); nhat('uMax', s.u);
  for (const [sp, n] of Object.entries(s.gap)) k.gap[sp] = (k.gap[sp] || 0) + n;
}
export function tinhThuong(c, m) {
  const ds = [['Thoát ra ngoài', Math.max(1, K.thoat + (vatChuO(c, c.lop).trum ? K.trum : 0) + DO_CAY.slice(1, c.cay + 1).reduce((a, x) => a + (x.vay || 0), 0))]];
  const thua = Math.min(K.luotThua, m.luot); if (thua) ds.push(['Lượt kéo thừa', thua]);
  if (m.luot && co(c, 'ong')) ds.push(['Ống Bơ', m.luot]);
  const du = K.bacDu.filter(x => m.diem >= m.dich * x).length; if (du) ds.push(['Ợ dư sức', du]);
  return ds;
}
// gọi khi màn đã xong (thoát hoặc thua). Thoát: trả thưởng, sang 'cho' (hoặc 'thang'). Thua: sang 'thua', không thưởng.
export function xongMan(c) {
  const m = c.man; if (c.buoc !== 'man' || !m || !m.xong) return { thuong: [], tong: 0 };
  gopMan(c, m); c.uid = m.uid;
  if (m.xong === 'thua') { c.buoc = 'thua'; return { thuong: [], tong: 0 }; }
  const thuong = tinhThuong(c, m), tong = thuong.reduce((a, x) => a + x[1], 0);
  c.the = chep(m.the); c.tepCong = m.tepCong; c.khach = [...new Set(m.khach)]; c.vay += tong;   // m.the có thể đã đổi: Chép hoá Rồng
  c.ky.man++; c.ky.thoat.push(m.vc); c.ky.thuaMax = Math.max(c.ky.thuaMax, m.luot); c.ky.vayMax = Math.max(c.ky.vayMax, c.vay);
  c.lop++;
  if (!c.khongDay && c.lop === VATCHU.length) { c.buoc = 'thang'; c.ky.thang = 1; } else c.buoc = 'cho';
  return { thuong, tong };
}

// ---------- CHỢ "BA GIÂY TỰ DO" ----------
const lonNhat = c => Math.max(0, ...Object.values(c.the).map(t => chiSoThe(t).co));
const giaCon = sp => K.giaBan[LOAI[sp].hiem];
function bayHang(c) {
  const ch = c.cho, sau = c.lop;
  ch.ban = ch.ban.filter(x => x.khach && !x.het);                        // khách quen chưa rủ thì vẫn đứng chờ
  const daCo = new Set(ch.ban.map(x => x.sp)), nang = id => [10, 5 + sau * .4, 1.5 + sau * .5, .2 + sau * .15][LOAI[id].hiem];
  const them = loc => { const ds = c.mo.filter(id => LOAI[id].hiem >= 0 && !daCo.has(id) && loc(LOAI[id])); if (!ds.length) return false; const sp = chonNang(c.r, ds.map(id => [id, nang(id)])); daCo.add(sp); ch.ban.push({ sp, gia: giaCon(sp) }); return true; };
  // mẹt nào cũng có ít nhất một con to hơn con to nhất trong thực đơn 1–2 cỡ: thiếu nó thì cái thang cụt, thua vì đen chứ không vì dở
  const to = lonNhat(c); if (to < 9 && !ch.ban.some(x => LOAI[x.sp].co > to)) them(L => L.co > to && L.co <= to + 2) || them(L => L.co > to);
  while (ch.ban.length < K.soBan && them(() => true));
  ch.bb = []; const kho = c.moBB.filter(id => !co(c, id));
  while (ch.bb.length < K.soBB && kho.length) { const id = chonNang(c.r, kho.map(x => [x, [10, 7, 3 + sau * .3][BAOBOI[x].hiem]])); kho.splice(kho.indexOf(id), 1); ch.bb.push({ id, gia: BAOBOI[id].gia }); }
  ch.viec = xao(c.r, Object.keys(VIECBEP)).slice(0, K.soViec).map(id => ({ id, gia: VIECBEP[id].gia }));
}
export function moCho(c) {
  if (c.buoc !== 'cho') return loi();
  if (c.cho) return duoc();                                              // mở lại trang giữa chợ: giữ nguyên mẹt
  const ke = vatChuKe(c);
  c.cho = { ban: c.khach.slice(0, 2).map(sp => ({ sp, gia: Math.ceil(giaCon(sp) / 2), khach: 1 })), bb: [], viec: [], giaDoi: K.giaDoi, coc: { gia: K.coc.gia, tang: 0, mon: null, tyLeMat: 0, dong: 0 },
    ot: xao(c.r, Object.keys(OT).filter(id => !(OT[id].luat && Object.keys(OT[id].luat).every(l => ke.luat[l])))).slice(0, K.soOt).map(id => ({ id, vay: OT[id].vay })) };
  bayHang(c); return duoc();
}
const oCho = c => c.buoc === 'cho' && c.cho;
export function doiMet(c) {
  if (!oCho(c)) return loi(); if (c.vay < c.cho.giaDoi) return loi('Không đủ vảy.');
  c.vay -= c.cho.giaDoi++; bayHang(c); return duoc({ t: 'doimet' });
}
// việc bếp này làm với con này được không (giao diện dùng để làm mờ con không hợp)
export function viecDuoc(c, id, cid) {
  const t = c.the[cid], V = VIECBEP[id]; if (!t || !V) return loi('Chọn một con trong thực đơn đã.');
  const L = LOAI[t.sp], x = chiSoThe(t), d = V.doi || {};
  if (V.lam === 'bo' && Object.keys(c.the).length <= THUCDON_ITNHAT) return loi('Thực đơn chỉ còn ' + THUCDON_ITNHAT + ' con, bỏ nữa thì hết đuôi mà kéo.');
  if (d.co < 0 && x.co <= 1) return loi('Nó bé nhất rồi.');
  if (d.co > 0 && x.co >= 9) return loi('Nó to nhất rồi.');
  if (d.chua && (!L.chua || t.sp === 'tyhuu')) return loi('Bụng con này không chỉnh được.');
  if (d.chua < 0 && x.chua <= 1) return loi('Bụng nó chật nhất rồi.');
  return duoc();
}
export function mua(c, loai, i, { cid } = {}) {
  const x = oCho(c) && (c.cho[loai] || [])[i]; if (!x || !['ban', 'bb', 'viec'].includes(loai)) return loi();
  if (x.het) return loi('Hết hàng rồi.'); if (c.vay < x.gia) return loi('Không đủ vảy.');
  let sk;
  if (loai === 'ban') sk = { t: 'mua', loai, id: x.sp, cid: themThe(c, x.sp) };
  else if (loai === 'bb') {
    if (c.bb.length >= TUI_BAOBOI) return loi('Túi đầy ' + TUI_BAOBOI + ' món rồi, bán bớt một món đã.');
    if (co(c, x.id)) return loi('Có món này rồi.');
    c.bb.push(x.id); sk = { t: 'mua', loai, id: x.id };
  } else {
    const d = viecDuoc(c, x.id, cid); if (!d.ok) return d;
    const V = VIECBEP[x.id], t = c.the[cid]; sk = { t: 'mua', loai, id: x.id, cid: Number(cid) };
    if (V.lam === 'bo') delete c.the[cid]; else if (V.lam === 'chep') sk.moi = themThe(c, t.sp, t); else for (const k in V.doi) t[k] += V.doi[k];
  }
  c.vay -= x.gia; x.het = 1; return duoc(sk);
}
export const giaBanBB = id => Math.floor(BAOBOI[id].gia / 2);
export function banBB(c, id) {
  if (!oCho(c) || !co(c, id)) return loi();
  c.bb.splice(c.bb.indexOf(id), 1); c.vay += giaBanBB(id); return duoc({ t: 'banbb', id, vay: giaBanBB(id) });
}
export function anOt(c, id) { // nuốt một quả ớt: lấy vảy ngay, màn sau chịu
  const x = oCho(c) && c.cho.ot.find(o => o.id === id); if (!x) return loi();
  if (c.ot) return loi('Ăn một quả thôi, bỏng họng đấy.');
  c.ot = id; x.het = 1; c.vay += x.vay; c.ky.ot++; c.ky.vayMax = Math.max(c.ky.vayMax, c.vay); return duoc({ t: 'anot', id, vay: x.vay });
}

// ---------- CÓC NHẢ CỦA: bốn tầng, dừng lúc nào cũng được ----------
function quaCoc(c, tang) { // tầng 1 con thường hoặc ít vảy · 2 con ít gặp / bảo bối thường · 3 con hiếm / bảo bối ít gặp · 4 con huyền thoại / bảo bối hiếm
  const con = c.mo.filter(id => LOAI[id].hiem === tang - 1), bb = c.moBB.filter(id => BAOBOI[id].hiem === tang - 2 && !co(c, id)), k = ngau(c.r);
  if (con.length && (k < .6 || (!bb.length && tang > 1))) return { loai: 'ban', id: chon(c.r, con) };
  return bb.length ? { loai: 'bb', id: chon(c.r, bb) } : { loai: 'vay', n: K.coc.vay[tang - 1] };
}
export function cocChoc(c) {
  if (!oCho(c)) return loi(); const x = c.cho.coc;
  if (x.dong) return loi('Cóc ngậm mồm rồi, chợ sau nhé.'); if (x.tang >= 4) return loi('Hết của rồi, lấy đi thôi.');
  if (!x.tang) { if (c.vay < x.gia) return loi('Không đủ vảy.'); c.vay -= x.gia; }
  else if (ngau(c.r) < x.tyLeMat) { x.dong = 1; const mat = x.mon; x.mon = null; x.tyLeMat = 0; return duoc({ t: 'cocnuot', mon: mat }); }
  x.tang++; x.mon = quaCoc(c, x.tang); x.tyLeMat = x.tang < 4 ? K.coc.mat[x.tang] : 0; if (x.tang === 4) c.ky.coc4++;
  return duoc({ t: 'cocnha', tang: x.tang, mon: { ...x.mon } });
}
export function cocLay(c) {
  if (!oCho(c)) return loi(); const x = c.cho.coc, q = x.mon; if (x.dong || !q) return loi();
  if (q.loai === 'bb' && c.bb.length >= TUI_BAOBOI) return loi('Túi đầy ' + TUI_BAOBOI + ' món rồi, bán bớt một món đã.');
  const sk = { t: 'coclay', mon: q }; if (q.loai === 'ban') sk.cid = themThe(c, q.id); else if (q.loai === 'bb') c.bb.push(q.id); else c.vay += q.n;
  x.dong = 1; x.mon = null; x.tyLeMat = 0; return duoc(sk);
}
export function roiCho(c) {
  if (!oCho(c)) return loi();
  c.buoc = 'man'; c.cho = null; c.khach = []; c.man = null; return duoc();
}
