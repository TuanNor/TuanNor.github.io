// LUẬT MỘT MÀN (một cái bụng). Thuần dữ liệu, không đụng màn hình, tất định theo hạt giống.
// Mọi hành động trả {ok, lyDo?, sk:[sự kiện...]}; phần nhìn/nghe chỉ việc diễn lại danh sách sự kiện theo thứ tự.
// Ai gặp ai thì sao và cái gì xảy ra trước: docs/06_BANG_TUONG_TAC.md. Sửa luật ở đây thì sửa bảng ở đó.
import { LOAI, MO_SAN } from '../data/loai.js';
import { VATCHU } from '../data/vatchu.js';
import { ngau, xao, chonNang, taoRng } from './rng.js';

// tỉ lệ mở thưởng, ghi công khai cho người chơi. hang* = con rơi xuống đã ngậm sẵn thứ gì đó; long = trong bụng con ngậm sẵn lại có con nữa
export const TY_LE = { vang: .05, hang: .14, hangDen: .3, hangLon: .25, long: .45 };
export const CHUA_TEP_LON = 3;                                        // bụng lộn ngược: Tép nuốt được mấy con
const MO_IT_NHAT = 3, CO_LON_NHAT = 9;                                // bò co bóp không khép quá mức này; không con nào vượt cỡ 9

// ---------- CON VẬT VÀ CÁI CÂY ----------
let _uid = 1;                                                         // chỉ dùng khi tạo con ngoài một màn; trong màn thì đếm ở m.uid
export const datUid = n => { _uid = Math.max(_uid, n); };
export const layUid = () => _uid;
const co = (m, id) => m.bb.includes(id);
export const chepCay = n => ({ ...n, kids: n.kids.map(chepCay) });
export const sucChua = (m, n) => n.sp === 'tep' ? (m.luat.lon ? CHUA_TEP_LON : 0) : n.chua + (n.chua > 1 && co(m, 'quan') ? 1 : 0);   // Quần Thun chỉ nới bụng vốn đã rộng, để bụng chật vẫn dễ căng

// chỉ số thật của một thẻ trong thực đơn (đã tính việc bếp): {co, hoi, chua}. Dùng chung cho màn chơi, chợ và giao diện.
export function chiSoThe({ sp, co = 0, hoi = 0, chua = 0 }) {
  const L = LOAI[sp]; return { co: L.co + co, hoi: L.hoi + hoi, chua: L.chua ? Math.max(1, L.chua + chua) : 0 };
}
export function taoCon(sp, the, m) {
  const n = { uid: m ? m.uid++ : _uid++, sp, cid: the ? the.cid : 0, ...chiSoThe(the || { sp }), kids: [], tuoi: 0 };
  if (sp === 'tep' && m) n.hoi += m.tepCong || 0;
  return n;
}
export const duyet = (n, f, sau = 0, cha = null) => { f(n, sau, cha); for (const k of n.kids) duyet(k, f, sau + 1, n); };
export const duyetTatCa = (m, f) => { for (const n of m.cho) if (n) duyet(n, f); };
export const coTep = n => n.sp === 'tep' || n.kids.some(coTep);
export const oTep = m => m.cho.findIndex(n => n && coTep(n));         // chỗ đang chứa Tép (−1 chỉ khi Tép đã thoát)
const caoBung = n => n.kids.length ? 1 + Math.max(...n.kids.map(caoBung)) : 0;   // số lớp bụng, kể cả bụng của chính nó

// ---------- TÍNH ĐIỂM ----------
const satKhit = (m, x, y) => x.co === y.co + (m.luat.lon ? 1 : -1) || x.sp === 'meo' || y.sp === 'meo';   // y ngậm x có vừa khít không
// Trả cây chi tiết: {uid, sp, co, hoi, hoiCong:[[lý do, số]], kids:[cây], lap, tong, nhan, nhanCT:[[lý do, số]], vo, v, khit, cang, sau}
function tinh(m, n, cha, sau, cx) {
  const hoiCong = [], sp = n.sp; let h = n.hoi;
  const cong = (ly, x) => { if (x) { h += x; hoiCong.push([ly, x]); } };
  if (sp === 'kien' && cha) cong('Đi đàn', 3 * (cha.kids.filter(x => x.sp === 'kien').length - 1));
  if (sp === 'dom') cong('Sáng bụng', sau);
  if (sp === 'chuot' && cha && cha.kids.length === 1) cong('Một mình', 8);
  if (sp === 'tep') { if (co(m, 'com')) cong('Cơm Nắm', 6); if (co(m, 'vay')) cong('Vảy Vàng', 2 * Math.floor(m.vay / 4)); }
  if (co(m, 'giapha') && cx.dem[sp] > 1 && sp !== 'soi') cong('Gia Phả', 3);
  if (co(m, 'doi') && cha && !n.kids.length && sp !== 'soi') cong('Đói Meo', 3);
  const kids = n.kids.map(k => tinh(m, k, n, sau + 1, cx)), lap = [];
  let tong = h; for (const k of kids) tong += k.v;
  for (const k of kids) if (k.sp === 'nhong' && kids.length > 1) { const b = kids.reduce((a, x) => x !== k && (!a || x.v > a.v) ? x : a, null); tong += b.v; lap.push(['Nhại', b.uid, b.v]); }
  if (sp === 'bo' && kids.length) { const t = kids.reduce((a, k) => a + k.v, 0); tong += t; lap.push(['Nhai lại', 0, t]); }
  let nhan = 1, khit = false, cang = false; const ct = [];
  if (kids.length) {
    const g = (ly, x) => { nhan += x; ct.push([ly, x]); };
    nhan = 0; g('Một lớp bụng', 2);
    khit = !!n.kh || n.kids.some(k => satKhit(m, k, n));              // n.kh: Ễnh Ương đã khít lúc nuốt, phình ra vẫn tính
    cang = n.kids.length >= sucChua(m, n) || n.kids.some(k => k.sp === 'noc');
    if (khit) g('Vừa khít', co(m, 'thuoc') ? 2 : 1);
    if (cang) g('Căng bụng', co(m, 'mam') ? n.kids.length : 1);
    const cua = n.kids.filter(k => k.sp === 'cua').length; if (cua) g('Cua kẹp', cua);
    if (co(m, 'aobo') && n.kids.length === 1) g('Áo Bó', 1);
    if (sp === 'cho' && ((cha && cha.sp === 'tep') || n.kids.some(k => k.sp === 'tep'))) g('Cứu hộ', 4);   // lộn ruột thì Tép ngậm Chó, vẫn là nằm sát nhau
    if (sp === 'cao' && cha && Math.abs(cha.co - n.co) >= 3) g('Mượn oai', 3);
    if (sp === 'enh') g('Phình bụng', n.kids.length);
    if (sp === 'bn' && n.kids.length > 1) g('Túi rộng', Math.floor(n.kids.length / 2));
    if (n.hut) g('Hút đàn', n.hut);                                   // Cá Voi: số con nó hút được lúc rơi xuống
    if (sp === 'tran') { const x = Math.floor(caoBung(n) / 2); if (x) g('Siết', x); }
    if (sp === 'ho' && !m.cho.some(x => x && x !== cx.goc && x.sp !== 'tyhuu')) g('Chúa rừng', 3);
    if (sp === 'khi') { const x = Math.max(0, ...kids.map(k => k.kids.length ? k.nhan : 0)); if (x) g('Bắt chước', x); }
    if (sp === 'rong') { const s = new Set(); for (const k of n.kids) duyet(k, x => s.add(x.sp)); g('Đủ mặt', s.size); }
    if (co(m, 'guong') && (sp === 'tep' || n.kids.some(k => k.sp === 'tep'))) { ct.push(['Gương Soi', nhan]); nhan *= 2; }        // lộn ruột: bụng của chính Tép
    if (sp === 'oro') { ct.push(['Nuốt chính mình', nhan * nhan - nhan]); nhan *= nhan; }
  }
  const vo = sp === 'oc' ? 2 : 1;
  return { uid: n.uid, sp, co: n.co, chin: !!n.chin, hoi: h, hoiCong, kids, lap, tong, nhan, nhanCT: ct, vo, v: Math.round(tong * nhan * vo), khit, cang, sau };
}
// Đường từ Tép qua các lớp bụng, và mấy lớp vừa khít liền nhau kể từ Tép. Lộn ruột thì Tép ở ngoài nên đi ngược vào trong, theo nhánh sâu nhất.
function duongTep(cay, lon) {
  if (lon) {
    if (cay.sp !== 'tep') return { duong: [], khitLien: 0 };
    const sau = c => c.kids.length ? 1 + Math.max(...c.kids.map(sau)) : 0, khit = c => c.khit ? 1 + Math.max(...c.kids.map(khit)) : 0, d = [];
    for (let c = cay; c.kids.length; c = c.kids.reduce((a, k) => sau(k) > sau(a) ? k : a)) d.unshift(c.uid);
    return { duong: d, khitLien: khit(cay) };
  }
  const d = []; (function tim(c) { if (c.sp === 'tep') return true; for (const k of c.kids) if (tim(k)) { d.push(c); return true; } return false; })(cay);
  let k = 0; while (k < d.length && d[k].khit) k++;
  return { duong: d.map(c => c.uid), khitLien: k };
}
// Tính cả tổ. Trả {cay, he:[[lý do, hệ số]], diem, lop, khitLien, duong}
export function tinhTo(m, goc) {
  const dem = {}; let lop = 0, trung = false, to = 0, tep = false;
  duyet(goc, (x, s) => { dem[x.sp] = (dem[x.sp] || 0) + 1; if (dem[x.sp] > 1) trung = true; if (s > lop) lop = s; if (x.co > to) to = x.co; if (x.sp === 'tep') tep = true; });
  const cay = tinh(m, goc, null, 0, { dem, goc }), { duong, khitLien } = duongTep(cay, m.luat.lon);
  const he = []; let x = 1; const nh = (ly, k) => { if (k !== 1) { he.push([ly, k]); x *= k; } };
  if (goc.kids.length && m.bb.length) {
    if (co(m, 'keo') && m.soO === 0) nh('Kẹo Bạc Hà', 2);
    if (co(m, 'ga')) nh('Nước Có Ga', 1 + m.soO);
    if (co(m, 'thang') && khitLien >= 4) nh('Cái Thang', 2);
    if (co(m, 'chay') && !trung) nh('Mâm Ngũ Quả', 2);
    if (co(m, 'rang') && to >= 7) nh('Răng Khểnh', 2);
    if (co(m, 'cat') && tep && m.tepVao >= 0) nh('Đồng Hồ Cát', 1 + (m.daKeo - m.tepVao) / 5);
  }
  return { cay, he, diem: Math.round(cay.v * x), lop, khitLien, duong };
}

// ---------- NUỐT, DỜI CHỖ, NHẢ RA ----------
const hong = (lyDo = '') => ({ ok: false, lyDo, sk: [] });
export function nuotDuoc(m, a, b) {                                   // con ở chỗ a chui vào bụng con ở chỗ b
  const x = m.cho[a], y = m.cho[b], khong = lyDo => ({ ok: false, lyDo });
  if (!x || !y || a === b || m.xong) return khong('');
  if (y.chin) return khong('Nó chín rồi, nuốt ai được nữa.');
  if (x.sp === 'tyhuu') return khong('Tỳ Hưu chỉ ăn, không cho ai ăn.');
  if (y.sp === 'tyhuu' && coTep(x)) return khong('Vào bụng Tỳ Hưu là không có đường ra đâu!');
  const chua = sucChua(m, y), lon = m.luat.lon; if (!chua) return khong(LOAI[y.sp].ten + ' không nuốt được ai.');
  if (m.luat.keNhau && !keNhau(m, a, b)) return khong('Bụng rắn dài: phải nằm sát bên mới nuốt được.');
  const d = lon ? x.co - y.co : y.co - x.co;                          // > 0 là đúng chiều; Rắn nuốt được cả bằng cỡ và lệch ngược 1 cỡ; Tỳ Hưu chiều nào cũng ăn
  if (d <= 0 && !(y.sp === 'ran' && d >= -1) && !(y.sp === 'tyhuu' && lon)) return khong(lon ? 'Bụng này lộn ngược: phải nhỏ hơn mới nuốt được!' : d === 0 ? 'Bằng cỡ nhau, nuốt không trôi.' : 'Con này to quá!');
  if (y.kids.length >= chua && y.sp !== 'tyhuu') return khong('Bụng đầy rồi.');
  return { ok: true };
}
// ruột rắn: các chỗ nối thành một hàng; con đã bị nuốt thì khoảng trống coi như liền. Tép nằm phao thì nổi bên trên, ai cũng với tới.
export function keNhau(m, a, b) {
  if (m.phao && (a === 0 || b === 0)) return true;
  for (let i = Math.min(a, b) + 1; i < Math.max(a, b); i++) if (m.cho[i]) return false;
  return true;
}
function anVao(m, y, x, sk) {                                         // y nuốt x (x đã rời chỗ). Mọi đường nuốt đều đi qua đây.
  if (y.sp === 'tyhuu') {                                             // chỉ ăn không nhả: hơi của cả tổ dồn hẳn cho Tép, thẻ về lại thực đơn
    let t = 0; duyet(x, k => { t += k.hoi; if (k.cid) m.bo.push(k.cid); });
    m.tepCong += t; duyetTatCa(m, k => { if (k.sp === 'tep') k.hoi += t; });
    sk.push({ t: 'tyhuu', tu: -1, uid: x.uid, an: y.uid, cong: t, cu: chepCay(x) }); return;
  }
  const khit = satKhit(m, x, y);
  if (x.sp === 'muoi' && y.hoi) { x.hoi += y.hoi; sk.push({ t: 'hut', uid: x.uid, tu: y.uid, hoi: y.hoi }); y.hoi = 0; }
  y.kids.push(x);
  if (y.sp === 'enh') { if (khit) y.kh = 1; if (y.co < CO_LON_NHAT) { y.co++; sk.push({ t: 'phinh', uid: y.uid, co: y.co }); } }
  if (m.tepVao < 0 && coTep(y)) m.tepVao = m.daKeo;
}
function suKienNuot(m, y, x, tu, vao, phu, tuDong) {                  // con tự nuốt nhờ tài lẻ cũng có đủ thông tin như người chơi kéo tay
  const s = tinhTo(m, y), e = { t: 'nuot', tu, vao, uid: x.uid, an: y.uid, nhan: s.cay.nhan, khit: s.cay.khit, cang: s.cay.cang, lop: s.lop, diem: s.diem };
  if (tuDong) e.tu_dong = 1;
  return [e, ...phu];
}
// xem trước: nuốt xong thì bụng b nhân mấy, tổ đáng bao nhiêu. Nuốt thử thật rồi trả lại, nên không bao giờ lệch với kết quả thật.
export function xemTruoc(m, a, b) {
  const c = nuotDuoc(m, a, b); if (!c.ok) return c;
  const x = m.cho[a], y = m.cho[b];
  if (y.sp === 'tyhuu') { let t = 0; duyet(x, k => { t += k.hoi; }); return { ok: true, tyhuu: true, tepCong: t }; }
  const truoc = tinhTo(m, x).diem, cu = { hx: x.hoi, hy: y.hoi, co: y.co, kh: y.kh, vao: m.tepVao };
  m.cho[a] = null; anVao(m, y, x, []); const s = tinhTo(m, y);
  y.kids.pop(); m.cho[a] = x; x.hoi = cu.hx; y.hoi = cu.hy; y.co = cu.co; m.tepVao = cu.vao; if (!cu.kh) delete y.kh;
  return { ok: true, truoc, sau: s.diem, nhan: s.cay.nhan, khit: s.cay.khit, cang: s.cay.cang, vo: s.cay.vo };
}
const DONG = ['cho', 'bo', 'rut', 'duoi', 'kb', 'r', 'luot', 'tepCong', 'tepVao', 'uid', 'daVang', 'soDuoi'];   // những thứ một lần nuốt có thể làm đổi
function luuBuoc(m) { const s = {}; for (const k of DONG) s[k] = m[k]; m.lui.push(JSON.stringify(s)); if (m.lui.length > 16) m.lui.shift(); }
export function nuot(m, a, b) {
  const c = nuotDuoc(m, a, b); if (!c.ok) return hong(c.lyDo);
  luuBuoc(m);
  const phu = [], x = m.cho[a], y = m.cho[b], soDuoi = m.duoi.length; m.cho[a] = null; anVao(m, y, x, phu);
  if (y.sp === 'tyhuu') phu[0].tu = a;
  const sk = y.sp === 'tyhuu' ? phu : suKienNuot(m, y, x, a, b, phu);
  if (m.bo.length) boDay(m);                                          // họng đang thiếu đuôi mà Tỳ Hưu vừa trả thẻ
  gaiHong(m, sk); if (m.duoi.length !== soDuoi) sk.push(suKienDuoi(m));
  return { ok: true, sk };
}
// dành cho máy giải và bot: nuốt không ghi sổ hoàn tác, không sự kiện, KHÔNG kiểm luật (tự gọi nuotDuoc trước)
export function nuotNhanh(m, a, b) { const x = m.cho[a]; m.cho[a] = null; anVao(m, m.cho[b], x, []); }
export function chuyen(m, a, b) {                                     // dời sang chỗ trống, miễn phí (né lửa, đưa vào lửa…)
  const x = m.cho[a]; if (m.xong || !x || a === b) return hong();
  if (m.luat.keNhau) return hong('Ruột rắn chật lắm, không trườn qua nhau được.');
  if (m.phao && b === 0 && x.sp !== 'tep') return hong('Phao này của Tép!');
  if (!choTrong(m, x).includes(b)) return hong('Chỗ này không nằm được.');
  luuBuoc(m); m.cho[b] = x; m.cho[a] = null;
  return { ok: true, sk: [{ t: 'chuyen', tu: a, den: b, uid: x.uid }] };
}
export function lui(m) {                                              // nhả ra: hoàn tác từng lần nuốt/dời kể từ lần kéo hoặc ợ gần nhất
  if (m.xong || !m.lui.length) return hong('Không có gì để nhả.');
  Object.assign(m, JSON.parse(m.lui.pop())); return { ok: true, sk: [{ t: 'lui' }] };
}

// ---------- CHỖ NẰM VÀ THẢ XUỐNG ----------
export const choMo = m => m.cho.length - m.khep;                      // chỗ bị khép (bò co bóp) luôn là những chỗ cuối
// các chỗ trống mà con n nằm được. Phao Bơi là chỗ số 0, chỉ Tép nằm được.
export function choTrong(m, n = null) {
  const r = [], laTep = n && n.sp === 'tep';
  for (let i = m.phao && !laTep ? 1 : 0; i < choMo(m); i++) if (!m.cho[i]) r.push(i);
  return r;
}
// thả con vào bụng; trả chỗ nằm, hết chỗ thì −1 và không có gì xảy ra. i = chỗ muốn thả; ruột rắn thì i = số con nằm bên trái chỗ chen.
function tha(m, n, sk, nguon, i = -1) {
  const tr = choTrong(m, n), tepPhao = m.phao && n.sp === 'tep'; if (!tr.length) return -1;
  const e = { t: 'roi', nguon, o: 0, con: chepCay(n) };
  if (tepPhao) m.cho[i = 0] = n;
  else if (m.luat.keNhau) {
    const dau = m.phao, hang = m.cho.slice(dau).filter(Boolean), k = Math.max(0, Math.min(hang.length, i < 0 ? hang.length : i - (dau && m.cho[0] ? 1 : 0)));
    hang.splice(k, 0, n); for (let j = dau; j < m.cho.length; j++) m.cho[j] = hang[j - dau] || null;
    i = k + dau; e.chen = true; e.hang = m.cho.map(x => x ? x.uid : 0);
  } else {
    if (!tr.includes(i)) i = (m.luat.lua && tr.find(j => j !== m.lua)) ?? tr[0];   // không chỉ chỗ thì tránh chỗ lửa sắp liếm
    m.cho[i] = n;
  }
  duyet(n, x => { m.so.gap[x.sp] = (m.so.gap[x.sp] || 0) + 1; });
  e.o = i; sk.push(e); return i;
}
// đẩy con ít điểm nhất ra ngoài (không bao giờ đụng tổ của Tép); thẻ của nó về lại thực đơn. Trả chỗ vừa trống, −1 nếu không có ai để đẩy.
function dayRa(m, sk, ly, mat = 0) {
  let o = -1, it = Infinity;
  m.cho.forEach((n, j) => { if (n && !coTep(n)) { const d = n.sp === 'tyhuu' ? 1e300 : tinhTo(m, n).diem; if (d < it) { it = d; o = j; } } });
  if (o < 0) return -1;
  const n = m.cho[o]; m.cho[o] = null; m.luot -= mat; duyet(n, x => { if (x.cid) m.bo.push(x.cid); });
  sk.push({ t: 'gai', ly, o, uid: n.uid, con: chepCay(n), mat }); return o;
}

// ---------- ĐUÔI ----------
const NANG_LAC = [10, 5, 2, .7], NANG_VANG = [0, 5, 4, 1.6];          // trọng số theo độ hiếm: con đi lạc, khách quý
function rutThe(m) { if (!m.rut.length) { m.rut = xao(m.r, m.bo); m.bo = []; } return m.rut.length ? m.rut.pop() : null; }
function conLac(m, loc) {                                             // một loài đã mở khoá, không cần có trong thực đơn
  const ds = m.mo.filter(id => LOAI[id].hiem >= 0 && loc(LOAI[id])); return ds.length ? chonNang(m.r, ds.map(id => [id, NANG_LAC[LOAI[id].hiem]])) : null;
}
// "ăn no rồi mới rơi": con cỡ 3 trở lên có thể đã ngậm sẵn, có khi lồng mấy lớp. Lộn ruột thì con bé ngậm con to.
function anSan(m, d) {
  const lon = m.luat.lon, x = chiSoThe(m.the[d.cid] || { sp: d.sp });
  if (!x.chua || (lon ? x.co > 6 : x.co < 3) || d.sp === 'tyhuu' || d.sp === 'thao') return null;
  if (ngau(m.r) >= Math.max(lon ? TY_LE.hangLon : TY_LE.hang, co(m, 'den') ? TY_LE.hangDen : 0, m.luat.anVung || 0)) return null;
  const ngam = c0 => {
    const sp = conLac(m, L => (lon ? L.co > c0 : L.co < c0) && L.hiem <= (lon ? 2 : 1)); if (!sp) return null;
    return { sp, trong: LOAI[sp].chua && ngau(m.r) < TY_LE.long ? ngam(LOAI[sp].co) : null };
  };
  return ngam(x.co);
}
function taoDuoi(m, vangChac) {
  m.soDuoi++;
  if (m.kb.length) {                                                  // dãy soạn sẵn cho lần chơi đầu; lấy đúng thẻ trong thực đơn nếu có
    const k = m.kb.shift(), i = m.rut.findIndex(c => m.the[c].sp === k.sp); return { cid: i >= 0 ? m.rut.splice(i, 1)[0] : 0, hang: null, ...k };
  }
  let vang = vangChac || (m.lopSo > 1 && ngau(m.r) < TY_LE.vang), d = null;
  if (!vang && m.lopSo > 1 && !m.daVang && m.soDuoi >= 10) vang = true;                   // bảo hiểm: màn nào cũng gặp ít nhất một đuôi vàng
  if (vang) {
    const coRoi = new Set(Object.values(m.the).map(t => t.sp)), quy = m.mo.filter(id => LOAI[id].hiem >= 1), la = quy.filter(id => !coRoi.has(id)), kho = la.length ? la : quy;
    if (kho.length) { m.daVang++; d = { sp: chonNang(m.r, kho.map(id => [id, NANG_VANG[LOAI[id].hiem]])), cid: 0, vang: true }; }
  }
  if (!d) { const c = rutThe(m); if (c === null) return null; d = { sp: m.the[c].sp, cid: c }; }
  d.hang = anSan(m, d); return d;
}
const boiHang = (n, h, m) => { for (let cha = n, c = h; c; c = c.trong) { const k = taoCon(c.sp, null, m); cha.kids.push(k); cha = k; } };
function boDay(m) { while (m.duoi.length < 3) { const d = taoDuoi(m); if (!d) break; m.duoi.push(d); } }
const suKienDuoi = m => ({ t: 'duoi', ds: m.duoi.map(x => ({ ...x })) });

export function keoDuoc(m) {
  const khong = lyDo => ({ ok: false, lyDo });
  if (m.xong) return khong('');
  if (m.luot <= 0) return khong('Hết lượt kéo rồi.');
  if (!m.duoi.length) return khong('Họng hết đuôi rồi. Ợ đi cho chúng nó quay lại!');
  if (!choTrong(m).length) return khong('Hết chỗ nằm. Cho nuốt bớt hoặc ợ đi!');
  return { ok: true };
}
// Một lượt kéo: rơi → trừ lượt → tài lúc rơi → nhịp của đàn đã nằm sẵn → nhịp vật chủ → đuôi mới → gỡ kẹt → xét thua
export function keo(m, i, o = -1) {
  const c = keoDuoc(m), d = m.duoi[i]; if (!c.ok || !d) return hong(c.lyDo);
  const sk = [], cu = new Set(); duyetTatCa(m, x => cu.add(x)); m.lui = [];
  let mat = true, n;
  if (d.sp === 'tl' && !d.dut) { d.dut = true; mat = false; n = taoCon('duoitl', null, m); sk.push({ t: 'dut', duoi: i }); }   // Thằn Lằn: lần đầu chỉ được cái đuôi, con thì vẫn bám trên họng
  else {
    m.duoi.splice(i, 1); n = taoCon(d.sp, m.the[d.cid], m); if (d.hang) { boiHang(n, d.hang, m); m.so.hang++; }
    if (d.vang) { n.vang = 1; m.khach.push(d.sp); }
    if (d.sp === 'sau') n.kids.push(taoCon('soi', null, m));
  }
  const oRoi = tha(m, n, sk, 'keo', o), mienGang = mat && co(m, 'gang') && ++m.demGang % 4 === 0;
  if (mienGang) { mat = false; sk.push({ t: 'mienluot', ly: 'Găng Tay' }); }
  sk.unshift({ t: 'keo', duoi: i, sp: n.sp, uid: n.uid, o: oRoi, vang: !!d.vang, hang: !!d.hang, mat });
  if (mat) m.luot--;
  m.daKeo++;
  if (n.sp === 'cavoi') hutConBe(m, n, sk);
  if (n.sp === 'thao') nuotSach(m, n, sk);
  nhipDan(m, cu, sk);
  if (co(m, 'chua') && m.daKeo % 4 === 0) tha(m, taoCon('kien', null, m), sk, 'kienchua');
  nhipVatChu(m, cu, sk);
  const truoc = m.duoi.length; boDay(m);
  if (truoc === 2 && m.duoi.length === 3) m.duoi.splice(i, 0, m.duoi.pop());   // đuôi mới chui ra đúng chỗ vừa kéo, hai đuôi kia đứng yên cho người chơi khỏi nhắm nhầm
  gaiHong(m, sk); sk.push(suKienDuoi(m));
  if (hetDuong(m)) { m.xong = 'thua'; sk.push({ t: 'thua' }); }
  return { ok: true, sk };
}
// Cá Voi: hút con cỡ 1–2 nằm ngoài, tới khi đầy bụng. Tài lẻ thắng luật bụng nên lộn ruột vẫn hút.
function hutConBe(m, n, sk) {
  for (let j = 0; j < m.cho.length && n.kids.length < sucChua(m, n); j++) {
    const x = m.cho[j]; if (!x || x === n || x.co < 1 || x.co > 2 || coTep(x)) continue;
    const phu = []; m.cho[j] = null; n.hut = (n.hut || 0) + 1; anVao(m, n, x, phu); sk.push(...suKienNuot(m, n, x, j, m.cho.indexOf(n), phu, true));
  }
}
// Thao Thiết: nuốt sạch con nằm ngoài, tự lồng con nọ vào con kia theo đúng chiều của bụng này; ai không lồng được thì nằm thẳng trong bụng nó.
function nuotSach(m, n, sk) {
  const lon = m.luat.lon, ds = m.cho.map((x, j) => [x, j]).filter(([x]) => x && x !== n && x.sp !== 'tyhuu').sort(([a], [b]) => lon ? b.co - a.co : a.co - b.co);
  const vao = (y, x) => anVao(m, y, x, []), tu = []; let om = null;    // om = chuỗi đang ôm dở
  for (const [x, j] of ds) {
    if (n.kids.length >= sucChua(m, n) - 1) break;                    // chừa một chỗ cho chuỗi đang ôm dở
    m.cho[j] = null; tu.push(j);
    if (!om) om = x;
    else if (!x.chin && (lon ? x.co < om.co : x.co > om.co) && x.kids.length < sucChua(m, x)) { vao(x, om); om = x; }
    else vao(n, x);                                                   // sỏi, con chín, con trùng cỡ: vào thẳng bụng nó, không làm đứt chuỗi
  }
  if (om) vao(n, om);
  if (tu.length) sk.push({ t: 'thao', uid: n.uid, o: m.cho.indexOf(n), con: chepCay(n), tu });
}
// một nhịp trôi qua với những con ĐÃ nằm sẵn trước lượt này, mỗi con đúng một lần dù vừa bị ai hút vào
function nhipDan(m, cu, sk) {
  const lon = [], de = [], men = co(m, 'men');
  duyetTatCa(m, (x, s) => {
    if (!cu.has(x)) return;
    const them = (x.sp === 'lon' && x.kids.length ? 2 : 0) + (men && s > 0 && x.sp !== 'soi' ? 1 : 0);
    if (them) { x.hoi += them; lon.push([x.uid, them]); }
    if (++x.tuoi % 3 === 0 && x.sp === 'ga' && !x.chin && x.kids.length < sucChua(m, x)) de.push(x);
  });
  if (lon.length) sk.push({ t: 'lon', ds: lon });
  for (const x of de) { const t = taoCon('trung', null, m); x.kids.push(t); sk.push({ t: 'de', uid: x.uid, trung: t.uid }); }
}

// ---------- LUẬT RIÊNG CỦA VẬT CHỦ ----------
function nhipVatChu(m, cu, sk) {
  const L = m.luat, k = m.daKeo;
  if (L.luoi && k % L.luoi === 0) { const id = conLac(m, x => x.co >= 1 && x.co <= 2 && x.hiem <= 1); if (id) tha(m, taoCon(id, null, m), sk, 'luoi'); }
  if (L.soi && k % L.soi === 0) tha(m, taoCon('soi', null, m), sk, 'soi');
  if (L.trieu) {
    m.nuoc = k % L.trieu; if (m.nuoc) sk.push({ t: 'nuoc', muc: m.nuoc });
    else {                                                            // chỉ cuốn con đã nằm đó từ trước; con vừa rơi xuống còn bám được, nên lúc nào cũng kịp trở tay
      const di = []; m.cho.forEach((x, j) => { if (x && cu.has(x) && !x.kids.length && x.sp !== 'tep' && x.sp !== 'tyhuu') { di.push([j, x.uid]); if (x.cid) m.bo.push(x.cid); m.cho[j] = null; } });
      sk.push({ t: 'trieu', di });
    }
  }
  if (L.coBop && k % L.coBop === 0) khepCho(m, sk);
  if (L.lua) lienLua(m, sk);
}
function khepCho(m, sk) {                                             // bò co bóp: khép chỗ cuối; có con nằm đó thì dồn vào trong; đầy kín thì con ít điểm nhất bị bóp văng lên họng
  const cuoi = choMo(m) - 1, x = m.cho[cuoi];
  if (choMo(m) <= MO_IT_NHAT) { if (m.luat.bopVang) dayRa(m, sk, 'bop'); return; }
  if (x) {
    if (!choTrong(m, x).length && dayRa(m, sk, 'bop') < 0) return;
    if (m.cho[cuoi]) { const tr = choTrong(m, x)[0]; m.cho[tr] = x; m.cho[cuoi] = null; sk.push({ t: 'chuyen', tu: cuoi, den: tr, uid: x.uid, ep: 1 }); }
  }
  m.khep++; sk.push({ t: 'khep', khep: m.khep });
}
function lienLua(m, sk) {                                             // lửa liếm chỗ đã báo trước rồi bò sang chỗ kế; bỏ qua chỗ đang khép và cái phao
  const o = m.lua, x = m.cho[o];
  if (x && !x.chin && !['tep', 'tyhuu', 'soi'].includes(x.sp)) { x.chin = 1; x.hoi *= 3; sk.push({ t: 'nuong', o, uid: x.uid, hoi: x.hoi }); } else sk.push({ t: 'lualiem', o });
  m.lua = o + 1 < choMo(m) ? o + 1 : m.phao; sk.push({ t: 'luatoi', o: m.lua });
}
export function cu(m) {                                               // cù họng: đổi cả ba đuôi, đuôi vàng thì ở lại
  if (m.xong) return hong();
  if (m.cu <= 0) return hong('Hết lượt cù rồi.');
  if (!m.duoi.some(d => !d.vang)) return hong(m.duoi.length ? 'Toàn khách quý, cù làm gì.' : 'Họng hết đuôi rồi, cù ai bây giờ.');
  m.lui = []; m.cu--;
  const di = m.duoi.filter(d => !d.vang && d.cid).map(d => d.cid), giu = m.duoi.map((d, i) => [d, i]).filter(([d]) => d.vang); m.duoi = giu.map(([d]) => d);
  if (m.rut.length < 3) { m.rut = [...xao(m.r, m.bo), ...m.rut]; m.bo = []; }             // sắp cạn thì trộn con đã dùng vào trước, để đừng gặp lại ngay ba đuôi vừa cù
  boDay(m); m.bo.push(...di); boDay(m);
  m.duoi.splice(0, giu.length); for (const [d, i] of giu) m.duoi.splice(i, 0, d);          // khách quý vẫn treo đúng chỗ cũ
  return { ok: true, sk: [{ t: 'cu' }, suKienDuoi(m)] };
}

// ---------- KẸT CỨNG VÀ HẾT ĐƯỜNG ----------
// kẹt cứng: còn lượt mà không kéo được (đầy chỗ, hoặc họng hết đuôi), không ai nuốt được ai, Tép nằm một mình nên cũng không ợ được
export function ket(m) {
  if (m.xong || m.luot <= 0 || keoDuoc(m).ok) return false;
  const t = oTep(m); return t >= 0 && !m.cho[t].kids.length && !m.cho.some((x, a) => x && m.cho.some((y, b) => y && nuotDuoc(m, a, b).ok));
}
// Tép tự gãi họng: con ít điểm nhất bật ra ngoài, mất 1 lượt nhưng luôn chừa lại 1 lượt để còn kéo
function gaiHong(m, sk) { while (ket(m) && dayRa(m, sk, 'ket', m.luot > 1 ? 1 : 0) >= 0) boDay(m); }
// Tép có còn cách nào vào bụng ai không, kể cả phải cho vài con nuốt nhau trước (ruột rắn: dọn đường cho Tép nằm sát con to)
function tepVaoDuoc(m) {
  const t = oTep(m), n = m.cho.length;
  for (let i = 0; i < n; i++) if (nuotDuoc(m, t, i).ok || nuotDuoc(m, i, t).ok) return true;
  if (m.luat.keNhau) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
    if (a === t || b === t || !nuotDuoc(m, a, b).ok) continue;
    const thu = { ...m, bo: [], cho: m.cho.map(x => x && chepCay(x)) }, x = thu.cho[a]; thu.cho[a] = null; anVao(thu, thu.cho[b], x, []);
    if (tepVaoDuoc(thu)) return true;
  }
  return false;
}
// Thua thật: không còn cách nào cho Tép vào bụng ai mà ợ. Còn nhả ra được thì chưa tính là hết đường.
export function hetDuong(m) {
  if (m.xong || m.lui.length) return false;
  const t = oTep(m); if (t < 0 || m.cho[t].kids.length) return false;
  return m.luot > 0 ? ket(m) : !tepVaoDuoc(m);
}
export function chiuThua(m) { if (m.xong) return hong(); m.xong = 'thua'; return { ok: true, sk: [{ t: 'thua' }] }; }

// ---------- Ợ ----------
function ghiSo(m, goc, to) {                                          // số liệu của tổ vừa ợ, cho các mốc mở khoá (data/mokhoa.js)
  const s = m.so, loai = new Set(), nhat = (k, x) => { s[k] = Math.max(s[k], x); }; let con = 0, kien = 0, cang = 0;
  duyet(goc, x => { con++; loai.add(x.sp); if (x.sp === 'kien') kien++; }); duyet(to.cay, x => { if (x.cang) cang++; });
  nhat('con', con); nhat('loai', loai.size); nhat('kien', kien); nhat('cang', cang); if (m.tepVao >= 0) nhat('u', m.daKeo - m.tepVao);
  m.oMax = Math.max(m.oMax, to.diem); m.lopMax = Math.max(m.lopMax, to.lop); m.khitMax = Math.max(m.khitMax, to.khitLien);
}
// Một lần ợ: tính điểm → cả tổ bay đi (Cóc cho lượt, Chép hoá Rồng) → Khăn Ăn → mở chỗ khép → đủ thì thoát → Tép rơi lại → Lươn tuột lại → đuôi mới → gỡ kẹt → xét thua
export function o(m) {
  const i = oTep(m); if (i < 0 || m.xong) return hong();
  const goc = m.cho[i], sk = []; if (!goc.kids.length) return hong(m.luat.lon ? 'Tép chưa nuốt ai thì lấy hơi đâu mà ợ.' : 'Tép chưa nằm trong bụng ai thì lấy hơi đâu mà ợ.');
  const to = tinhTo(m, goc), trai = m.cho.slice(0, i).filter(Boolean).length, lai = [], soDuoi = m.duoi.length;
  m.lui = []; m.diem += to.diem; m.soO++; ghiSo(m, goc, to);
  sk.push({ t: 'o', o: i, to, tong: m.diem, dich: m.dich, con: chepCay(goc) });
  m.cho[i] = null; m.tepVao = -1;
  duyet(goc, (x, s) => {
    if (x.sp === 'coc' && !(x.cid && m.cocDa.includes(x.cid))) { if (x.cid) m.cocDa.push(x.cid); m.luot += 3; sk.push({ t: 'themluot', ly: 'Cóc Tía', n: 3 }); }   // mỗi con một lần mỗi màn, không thì lượt kéo đẻ ra mãi
    if (x.sp === 'chep' && s >= 5) { m.hoaRong++; if (x.cid) Object.assign(m.the[x.cid], { sp: 'rong', co: 0, chua: 0 }); sk.push({ t: 'hoarong', uid: x.uid }); }
    if (x.sp === 'luon' && x.co > 1) lai.push(x); else if (x.cid) m.bo.push(x.cid);
  });
  if (co(m, 'khan') && m.demKhan < 4) { m.demKhan++; m.luot++; sk.push({ t: 'themluot', ly: 'Khăn Ăn', n: 1 }); }
  if (m.khep) { m.khep = 0; sk.push({ t: 'mochu' }); }
  if (m.diem >= m.dich) { m.xong = 'thoat'; sk.push({ t: 'thoat', du: m.luot }); return { ok: true, sk }; }
  tha(m, taoCon('tep', null, m), sk, 'tep', m.luat.keNhau ? trai : i);
  for (const x of lai) { Object.assign(x, { kids: [], tuoi: 0, co: x.co - 1 }); delete x.chin; if (tha(m, x, sk, 'luon') < 0 && x.cid) m.bo.push(x.cid); }
  boDay(m); gaiHong(m, sk); if (m.duoi.length !== soDuoi) sk.push(suKienDuoi(m));         // thực đơn mỏng: ợ xong mới có con quay lại họng
  if (hetDuong(m)) { m.xong = 'thua'; sk.push({ t: 'thua' }); }
  return { ok: true, sk };
}

// ---------- MỞ MÀN ----------
// tuy = { lop (0..), the: {cid: {cid, sp, co?, hoi?, chua?}}, bb: [id], vay, mo: [id loài], tepCong, dich?, heso?, seed, vc?, uid?, kichBan? }
export function taoMan(tuy) {
  const V = tuy.vc || VATCHU[tuy.lop], bb = tuy.bb || [], phao = bb.includes('phao') ? 1 : 0;
  const m = {
    r: taoRng(tuy.seed), vc: V.id, lopSo: tuy.lop + 1, luat: { ...V.luat }, xong: '',
    cho: Array((V.cho || 6) + (bb.includes('ruot') ? 1 : 0) + phao).fill(null), khep: 0, phao,         // phao = 1: chỗ số 0 là phao, để dành cho Tép
    duoi: [], the: tuy.the, rut: [], bo: [], kb: (tuy.kichBan || []).map(d => ({ ...d })),             // rut = chồng thẻ chờ, bo = thẻ đã dùng, kb = dãy đuôi soạn sẵn
    luot: V.luot, daKeo: 0, cu: Math.max(0, 2 + (bb.includes('long') ? 2 : 0) + (V.cu || 0)),
    diem: 0, dich: Math.round((tuy.dich || V.dich) * (tuy.heso || 1)), soO: 0,
    bb, vay: tuy.vay || 0, mo: tuy.mo || MO_SAN, tepCong: tuy.tepCong || 0, tepVao: -1,                // tepVao = lượt kéo lúc Tép vào tổ
    khach: [], daVang: 0, soDuoi: 0, demKhan: 0, demGang: 0, cocDa: [], hoaRong: 0, nuoc: 0, lua: phao, uid: tuy.uid || 1,
    oMax: 0, lopMax: 0, khitMax: 0, so: { con: 0, loai: 0, cang: 0, kien: 0, u: 0, hang: 0, gap: {} }, lui: [],
  };
  m.rut = xao(m.r, Object.keys(m.the).map(Number));
  const sk = []; tha(m, taoCon('tep', null, m), sk, 'tep');
  if (bb.includes('chua')) tha(m, taoCon('kien', null, m), sk, 'kienchua');
  if (bb.includes('cau')) { const kb = m.kb; m.kb = []; const d = taoDuoi(m, true); if (d) m.duoi.push(d); m.kb = kb; }
  boDay(m); sk.push(suKienDuoi(m));
  return { m, sk };
}
