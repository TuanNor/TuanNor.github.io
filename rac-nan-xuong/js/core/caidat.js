// Cài đặt và chỗ lưu của game. Trình duyệt chặn localStorage (chế độ riêng tư, mở từ ổ đĩa) thì vẫn chơi được, chỉ là không nhớ. (Studio Xanh - kỹ sư giữ)

/** Đọc một món đã lưu; hỏng hoặc chưa có thì trả về macDinh. */
export function doc(khoa, macDinh = null) {
  try { const s = localStorage.getItem('rac.' + khoa); return s == null ? macDinh : JSON.parse(s); } catch { return macDinh; }
}
/** Lưu một món. Trả về false nếu máy không cho lưu. */
export function ghi(khoa, giaTri) {
  try { localStorage.setItem('rac.' + khoa, JSON.stringify(giaTri)); return true; } catch { return false; }
}

const itChuyenDong = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

export const MAC_DINH = {
  nhac: 0.7,        // âm lượng nhạc 0..1
  tieng: 0.9,       // âm lượng tiếng động 0..1
  rung: true,       // rung điện thoại, tay cầm
  tuBan: true,      // PC: trỏ trúng đích là tự bắn, khỏi giữ chuột (điện thoại luôn tự bắn)
  rungHinh: 1,      // độ rung màn hình 0..1 (0 = tắt hẳn)
  doKho: 'vua',     // de | vua | kho
  taiTrai: false,   // điện thoại: đổi cần chạy sang nửa phải
  net: 'tu',        // tu (tự chỉnh theo máy) | dep | nhe
};

const so01 = v => (typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : undefined), mot = (...ds) => v => (ds.includes(v) ? v : undefined), dungSai = v => (typeof v === 'boolean' ? v : undefined);
/** Mỗi trường chỉ nhận giá trị hợp lệ; dữ liệu lưu hỏng hoặc bị sửa bậy thì bỏ qua, lấy mặc định. */
const HOP = { nhac: so01, tieng: so01, rungHinh: so01, rung: dungSai, tuBan: dungSai, taiTrai: dungSai, doKho: mot('de', 'vua', 'kho'), net: mot('tu', 'dep', 'nhe') };

/** Mở bảng cài đặt: gán thẳng `cd.nhac = 0.5` là tự lưu và gọi khiDoi(tên, giá trị). */
export function moCaiDat(khiDoi) {
  const cu = doc('caidat', null), d = { ...MAC_DINH, rungHinh: itChuyenDong() ? 0.25 : 1 };
  if (cu && typeof cu === 'object') for (const k in HOP) d[k] = HOP[k](cu[k]) ?? d[k];
  return new Proxy(d, { set(o, k, v) { if (HOP[k]) v = HOP[k](v) ?? o[k]; if (o[k] !== v) { o[k] = v; ghi('caidat', o); khiDoi?.(k, v); } return true; } });
}
