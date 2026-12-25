// LƯU: ghi trên máy trước (localStorage), rồi mới gửi lên sổ mây nếu người chơi có đăng nhập, để PC và điện thoại chơi tiếp cùng một chuyến.
// Hai luật: (1) không bao giờ bắt trò chơi chờ; (2) không ghi đè bản mới hơn của máy khác.
import { taoSoTay } from '../data/mokhoa.js';

const KHOA = 'o.luu.1';

const soMoi = () => ({
  xoaLuc: 0,                                       // lần cuối bấm "xoá sạch": bản nào xoá sau thì thắng, máy kia không làm dữ liệu cũ sống lại
  tay: taoSoTay(),                                 // sổ của lõi (data/mokhoa.js): thứ đã mở, số liệu cộng dồn, kỷ lục
  loai: {}, bb: {}, vatchu: {}, sao: {},           // id → số: loài đã gặp, bảo bối đã cầm, số lần thoát từng vật chủ, sao Thế Bụng
  thay: {}, chon: {},                              // thứ đã xem (hướng dẫn, mẹo, phim); lựa chọn lần trước
});
const caiDatMoi = () => ({ nhac: 70, tieng: 90, nhanh: 0, giamRung: false, chuTo: false });

// Gộp hai cuốn sổ: số thì lấy lớn hơn, danh sách thì hợp lại. Không mất gì của máy nào.
function gop(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b])];
  if (a && b && typeof a === 'object' && typeof b === 'object') { const r = { ...a }; for (const k in b) r[k] = k in a ? gop(a[k], b[k]) : b[k]; return r; }
  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  return b ?? a;
}
function gopSo(a, b) { const x = a.xoaLuc || 0, y = b.xoaLuc || 0; return x === y ? gop(a, b) : x > y ? a : b; }

export function taoLuu({ khiDoi = () => {}, dangChoi = () => false } = {}) {
  let ban = { v: 1, may: '', chuyen: null, chuyenLuc: 0, so: soMoi(), caidat: caiDatMoi() };
  let hong = false;                                // máy cấm localStorage thì chơi bình thường, chỉ không nhớ được
  try {
    const cu = JSON.parse(localStorage.getItem(KHOA) || 'null');
    if (cu && cu.v === 1) ban = { ...ban, ...cu, so: gop(soMoi(), cu.so || {}), caidat: { ...caiDatMoi(), ...cu.caidat } };
  } catch { hong = true; }
  if (!ban.may) ban.may = Math.random().toString(36).slice(2, 10);
  const lucMo = ban.chuyenLuc;                     // bản chuyến lúc vừa mở trang, để biết máy khác có đi xa hơn không
  let daDi = false;                                // đã đụng vào chuyến trong lần mở này chưa
  let xungDot = null;                              // chuyến của máy khác đang chờ người chơi chọn

  function ghi() { if (hong) return; try { localStorage.setItem(KHOA, JSON.stringify(ban)); } catch { hong = true; } }
  const L = {
    get so() { return ban.so; }, get caidat() { return ban.caidat; }, get chuyen() { return ban.chuyen; }, get xungDot() { return xungDot; },
    ghi,
    luuChuyen(c) { ban.chuyen = c; ban.chuyenLuc = Date.now(); daDi = true; ghi(); henGui('chuyen'); },
    boChuyen() { ban.chuyen = null; ban.chuyenLuc = Date.now(); daDi = true; ghi(); henGui('chuyen'); },
    luuSo() { ghi(); henGui('so'); },
    luuCaiDat() { ghi(); },
    // người chơi chọn: lấy chuyến của máy kia hay giữ chuyến ở đây
    chonXungDot(layMayKia) { const x = xungDot; xungDot = null; if (!x) return; if (layMayKia) { ban.chuyen = x.chuyen; ban.chuyenLuc = x.luc; daDi = false; ghi(); } else { ban.chuyenLuc = Date.now(); ghi(); henGui('chuyen'); } khiDoi('chuyen'); },
    xoaHet() { ban = { v: 1, may: ban.may, chuyen: null, chuyenLuc: Date.now(), so: { ...soMoi(), xoaLuc: Date.now() }, caidat: ban.caidat }; xungDot = null; ghi(); henGui('so'); henGui('chuyen'); khiDoi('so'); },
    toanBo: () => ban,
    // bản chụp khi trang được thay phiên bản mới giữa lúc đang chơi
    nhanBanChup(b) { if (b && b.v === 1 && b.chuyenLuc >= ban.chuyenLuc) { ban = { ...ban, ...b, so: gopSo(ban.so, b.so || soMoi()) }; ghi(); } },
  };

  // ---------- Sổ mây ----------
  const may = { chuyen: null, so: null };          // tham chiếu hai tờ: data/users/<id>/chuyen và /so
  const ro = { chuyen: false, so: false };         // đã đọc được bản thật trên mây chưa; chưa đọc thì tuyệt đối chưa ghi
  const hen = {}, dangGui = {}, conNua = {};
  const goi = ten => ten === 'so' ? { may: ban.may, luc: Date.now(), du: JSON.stringify(ban.so) }
    // bỏ các bước hoàn tác cho nhẹ; gói thành chuỗi vì tổ lồng sâu vượt giới hạn 32 tầng của kho
    : { may: ban.may, luc: ban.chuyenLuc, du: JSON.stringify(ban.chuyen, (k, v) => k === 'lui' ? [] : v) };
  function henGui(ten) { if (!may[ten] || !ro[ten] || (ten === 'chuyen' && xungDot)) return; clearTimeout(hen[ten]); hen[ten] = setTimeout(() => gui(ten), 2500); }
  async function gui(ten) {                        // mỗi tờ chỉ một lần ghi một lúc
    if (dangGui[ten]) { conNua[ten] = true; return; }
    dangGui[ten] = true;
    try { await may[ten].set(goi(ten)); } catch (e) { if (e && e.code !== 'unavailable') may[ten] = null; }   // người xem không có quyền ghi: thôi, vẫn còn bản trên máy
    dangGui[ten] = false;
    if (conNua[ten]) { conNua[ten] = false; henGui(ten); }
  }
  function nhanSo(d) {
    let x = null; try { x = d && JSON.parse(d.du); } catch { /* tờ hỏng: coi như chưa có */ }
    const cu = JSON.stringify(ban.so);
    if (x) ban.so = gopSo(ban.so, gop(soMoi(), x));
    const moi = JSON.stringify(ban.so);
    if (moi !== cu) { ghi(); khiDoi('so'); }
    if (!d || moi !== d.du) henGui('so');
  }
  function nhanChuyen(d) {
    if (!d) { if (ban.chuyen) henGui('chuyen'); return; }
    if (d.may === ban.may && d.luc <= ban.chuyenLuc) { if (d.luc < ban.chuyenLuc) henGui('chuyen'); return; }
    let c = null; try { c = JSON.parse(d.du); } catch { return; }
    if (!daDi && !dangChoi()) { if (d.luc > ban.chuyenLuc) { ban.chuyen = c; ban.chuyenLuc = d.luc; ghi(); khiDoi('chuyen'); } else if (d.luc < ban.chuyenLuc) henGui('chuyen'); return; }
    // Đã đi vài bước ở đây rồi mới biết máy kia đi xa hơn từ trước đó: không tự quyết, để người chơi chọn
    if (d.luc > lucMo && c && d.may !== ban.may) { xungDot = { chuyen: c, luc: d.luc }; clearTimeout(hen.chuyen); khiDoi('xungdot'); } else henGui('chuyen');
  }
  async function noiMay() {
    try {
      const cl = window.claude; if (!cl || !cl.use) return;
      const [db, nguoi] = await Promise.all([cl.use('db'), cl.use('user')]);      // có thể null, có thể tới trễ cả phút
      const id = db && nguoi && await nguoi.id(); if (!id) return;
      const nghe = (ten, nhan) => { may[ten] = db.doc('data/users/' + id + '/' + ten); may[ten].onSnapshot(s => { if (s.metadata.fromCache || s.metadata.hasPendingWrites) return; ro[ten] = true; nhan(s.exists ? s.data() : null); }, () => { may[ten] = null; }); };
      nghe('so', nhanSo); nghe('chuyen', nhanChuyen);
    } catch { /* không có mây thì thôi */ }
  }
  L.noiMay = noiMay;
  // rời trang: đẩy nốt phần đang chờ
  document.addEventListener('visibilitychange', () => { if (document.hidden) for (const ten of ['so', 'chuyen']) if (hen[ten] && may[ten] && ro[ten]) { clearTimeout(hen[ten]); hen[ten] = 0; gui(ten); } });
  return L;
}
