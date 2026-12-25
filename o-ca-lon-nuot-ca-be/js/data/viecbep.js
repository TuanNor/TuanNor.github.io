// Việc bếp: chỉnh MỘT con trong thực đơn, giữ suốt chuyến. gia = giá vảy, mo = câu hiện cho người chơi.
// doi = phần cộng thêm vào thẻ (co cỡ, hoi hơi, chua bụng chứa); lam = việc đặc biệt. Xử lý ở core/chuyen.js.
export const VIECBEP = {
  tambo:    { ten: 'Tẩm Bổ',    gia: 3, mo: 'Một con được +4 hơi.',                         doi: { hoi: 4 } },
  chonghi:  { ten: 'Cho Nghỉ',  gia: 3, mo: 'Bỏ một con khỏi thực đơn.',                    lam: 'bo' },
  nhandoi:  { ten: 'Nhân Đôi',  gia: 5, mo: 'Thêm một con y hệt vào thực đơn.',             lam: 'chep' },
  nhinan:   { ten: 'Nhịn Ăn',   gia: 3, mo: 'Một con nhỏ đi 1 cỡ (bé nhất là cỡ 1).',       doi: { co: -1 } },
  vobeo:    { ten: 'Vỗ Béo',    gia: 4, mo: 'Một con to thêm 1 cỡ (to nhất là cỡ 9).',      doi: { co: 1 } },
  nongbung: { ten: 'Nong Bụng', gia: 4, mo: 'Bụng một con chứa thêm được 1 con.',           doi: { chua: 1 } },
  khaubung: { ten: 'Khâu Bụng', gia: 3, mo: 'Bụng một con chứa bớt đi 1 con, cho dễ căng.', doi: { chua: -1 } },
};
// ít hơn nữa thì cả thực đơn nằm hết trong bụng, họng không còn cái đuôi nào để kéo
export const THUCDON_ITNHAT = 8;

// Ăn Ớt: ở chợ, tự chịu MỘT điều bất lợi cho màn sau để lấy vảy NGAY. Mỗi mẹt bày 2 quả, ăn tối đa 1 quả, đã nuốt thì không nhả.
// doi = cộng vào vật chủ kế tiếp (luot, cho, cu) hoặc nhân mục tiêu (heso); luat = cờ luật thêm vào.
export const OT = {
  chithien: { ten: 'Ớt Chỉ Thiên', vay: 5, mo: 'Màn sau bớt 2 lượt kéo.',                doi: { luot: -2 } },
  hiem:     { ten: 'Ớt Hiểm',      vay: 5, mo: 'Màn sau cần sức ợ cao gấp rưỡi.',        doi: { heso: 1.5 } },
  chuong:   { ten: 'Ớt Chuông',    vay: 4, mo: 'Màn sau bớt 1 chỗ nằm.',                 doi: { cho: -1 } },
  xiem:     { ten: 'Ớt Xiêm',      vay: 3, mo: 'Màn sau không cù họng được.',            doi: { cu: -99 } },
  bot:      { ten: 'Ớt Bột',       vay: 3, mo: 'Màn sau cay mờ mắt: đuôi không đề tên.', luat: { toi: 1 } },
};
