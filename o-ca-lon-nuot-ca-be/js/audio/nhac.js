// DỮ LIỆU NHẠC (sinh ra từ nhac_nguon/may/xuat.py, đừng sửa tay). Ý đồ từng bản: docs/10_NHAC.md
// lop   : các file phát ĐỒNG BỘ, cùng độ dài, cộng dồn: [0 gõ + bass, 1 đàn gảy + tiết tấu, 2 giai điệu + bè dày].
//         hub và ket chỉ có MỘT file đủ bè: ngoài bụng thì không có chuyện lồng, nghe trọn bản luôn.
// dau   : đầu vòng lặp (giây). Từ 0 tới dau là một nhịp LẤY ĐÀ, chỉ nghe lần đầu: cứ start(khi, 0), loopStart = dau, loopEnd = cuoi.
// Hai mép vòng đều chép dư phần kế bên nên bộ giải mã MP3 lệch vài chục mili giây vẫn nối liền.
// bpm   : số phách mỗi phút (nhịp 6/8 tính theo phách ba móc đơn) · phach: số phách một ô.
// giong : MỌI bản dùng chung năm nốt Đô Rê Fa Sol La, chỉ đổi nốt chủ (chu) → tiếng động lên dây theo năm nốt này thì luôn hợp.
export const NHAC = {
  hub: { lop: ['audio/nhac/hub.mp3'], bpm: 100.0, phach: 4, giong: 'Rê thứ ngũ cung', chu: 'Rê', dau: 0.6, cuoi: 58.2, to: 1 },
  b1: { lop: ['audio/nhac/b1_0.mp3', 'audio/nhac/b1_1.mp3', 'audio/nhac/b1_2.mp3'], bpm: 115.965, phach: 4, giong: 'Fa ngũ cung (cùng năm nốt Rê Fa Sol La Đô)', chu: 'Fa', dau: 0.5174, cuoi: 58.4657, to: 1 },
  b2: { lop: ['audio/nhac/b2_0.mp3', 'audio/nhac/b2_1.mp3', 'audio/nhac/b2_2.mp3'], bpm: 92, phach: 4, giong: 'Rê thứ ngũ cung, lách nửa cung', chu: 'Rê', dau: 0.6522, cuoi: 52.8971, to: 1 },
  b3: { lop: ['audio/nhac/b3_0.mp3', 'audio/nhac/b3_1.mp3', 'audio/nhac/b3_2.mp3'], bpm: 57.857, phach: 2, giong: 'Sol ngũ cung (cùng năm nốt Rê Fa Sol La Đô)', chu: 'Sol', dau: 1.037, cuoi: 50.8148, to: 1 },
  trum1: { lop: ['audio/nhac/trum1_0.mp3', 'audio/nhac/trum1_1.mp3', 'audio/nhac/trum1_2.mp3'], bpm: 80.0, phach: 4, giong: 'Rê thứ, bị ép lên từng nửa cung', chu: 'Rê', dau: 0.75, cuoi: 48.75, to: 1 },
  trum2: { lop: ['audio/nhac/trum2_0.mp3', 'audio/nhac/trum2_1.mp3', 'audio/nhac/trum2_2.mp3'], bpm: 131.987, phach: 4, giong: 'Rê thứ ngũ cung', chu: 'Rê', dau: 0.4546, cuoi: 22.275, to: 1,
    doan2: { lop: ['audio/nhac/trum2b_0.mp3', 'audio/nhac/trum2b_1.mp3', 'audio/nhac/trum2b_2.mp3'], bpm: 131.987, phach: 4, giong: 'Rê thứ ngũ cung', chu: 'Rê', dau: 1.8184, cuoi: 34.549, to: 1 } },
  trum3: { lop: ['audio/nhac/trum3_0.mp3', 'audio/nhac/trum3_1.mp3', 'audio/nhac/trum3_2.mp3'], bpm: 126.0, phach: 3.5, giong: 'Rê Fa Sol La Đô soi gương, nhịp 7/8', chu: 'Rê', dau: 0.4762, cuoi: 20.4762, to: 1,
    doan2: { lop: ['audio/nhac/trum3b_0.mp3', 'audio/nhac/trum3b_1.mp3', 'audio/nhac/trum3b_2.mp3'], bpm: 126.0, phach: 3.5, giong: 'Rê Fa Sol La Đô soi gương, nhịp 7/8', chu: 'Rê', dau: 0.4762, cuoi: 30.4762, to: 1 } },
  ket: { lop: ['audio/nhac/ket.mp3'], bpm: 75.938, phach: 4, giong: 'Fa ngũ cung (cùng năm nốt Rê Fa Sol La Đô)', chu: 'Fa', dau: 0.7901, cuoi: 57.679, to: 1 },
};
