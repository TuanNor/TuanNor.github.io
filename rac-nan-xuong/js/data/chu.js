// Mọi chữ của giao diện, gom một chỗ để dễ sửa giọng. Lời của bệnh nhân lấy từ js/sim/bosses/b*.js; chưa có thì dùng TAM ở dưới. (Studio Xanh - giao diện giữ)

export const CHU = {
  ten: 'Phòng khám cột sống quái vật',
  dan: 'Thầy chỉ nắn quái vật. Người thật đau lưng thì đi khám bác sĩ nha.',
  tua: { moi: 'Mở cửa khám', tiep: 'Khám tiếp', dem: 'Ca trực đêm', caiDat: 'Cài đặt' },
  boQua: 'Bỏ qua', tiep: 'Tiếp', veCho: 'Về phòng chờ', dong: 'Xong', napCa: 'Có liền…', rotMang: 'Mạng rớt, thử lại',
  moDau: [
    'Đêm đó, quái vật tràn vào thành phố.',
    'Súng đạn không ăn thua.',
    'Ai cũng chạy. Riêng bạn đứng lại nhìn.',
    'Ủa… nó đang ôm lưng.',
    'Sáng hôm sau, đầu hẻm có bảng hiệu mới.',
  ],
  phongCho: { moi: 'Mời số', het: 'Hết số', toiLuot: 'Tới lượt', daKhoi: 'Đã khỏi', doi: 'Đang chờ', khoa: 'Từ từ, chưa tới số.', ghe: 'Ủa, ghế này của ai?', veTua: 'Màn tựa' },
  phieu: { ten: 'Phiếu khám số', ho: 'Họ tên', loai: 'Loài', benh: 'Khai bệnh', ganh: 'Đang gánh', ghi: 'Thầy dặn', bai: 'Bài thuốc mang theo', toa: 'Toa đang dùng', vao: 'Mời vào', sau: 'Để sau' },
  vaoCa: { pha2: ['Còn nửa lưng nữa', 'Đòn dày hơn đó, coi chừng'], pha3: ['RẮC TOÀN THÂN', 'Làm chín hết mọi khớp rồi đạp một cú'], b7: ['Tới lượt lưng của bạn', 'Không ai đánh ai nữa. Nắn thôi.'] },
  thua: { ten: 'Thầy trật lưng rồi!', dinh: 'Dính nhiều nhất', lan: n => (n > 1 ? `${n} lần` : '1 lần'), lai: 'Đứng dậy khám tiếp', phu: 'Nhờ người phụ', phuMota: 'có người đỡ lưng, thêm 2 tim', nhe: 'Đổi sang Nhẹ tay', nheMota: 'thêm 2 tim, đòn ra chậm hơn', meoChung: 'Lướt xuyên qua đòn thì không mất tim.' },
  ketQua: { ten: 'Khách nhận xét', dau: 'ĐÃ KHỎI', tong: 'Tay nghề', qua: 'Nhận quà', tiep: 'Khách tiếp theo', xong: 'Xong ca', kiLuc: 'Kỷ lục mới' },
  qua: { bai: 'Khách biếu bài thuốc', nhan: 'Cất vào túi', toa: 'Kê một toa mang theo', het: 'Tủ thuốc hết toa mới rồi.' },
  ket: ['Còn bạn?', 'Ngồi thẳng lưng lên nào.'],
  ds: {
    anh: 'Ảnh kỷ niệm, chụp lúc sáu giờ sáng. Lần đầu cả bọn đứng thẳng.',
    doi: [
      { ten: 'Studio Đỏ', biet: 'Xưởng Nắn Xương', viec: [['Đánh đấm và cảm giác tay', 'Bot Combat'], ['Trùm ca 1, 3, 5', 'Bot Trùm Đỏ'], ['Nhân vật và sân', 'Bot Họa Sĩ Đỏ'], ['Hiệu ứng, máy quay, cú RẮC', 'Bot Hiệu Ứng'], ['Nhạc ca 1, 3, 5', 'Bot Nhạc Đỏ'], ['Bắt lỗi Studio Xanh', 'Bot Soát Đỏ']] },
      { ten: 'Studio Xanh', biet: 'Phòng Khám Đêm', viec: [['Kỹ sư trưởng', 'Bot Kỹ Sư'], ['Trùm ca 2, 4, 6', 'Bot Trùm Xanh'], ['Nhân vật và sân', 'Bot Họa Sĩ Xanh'], ['Giao diện, lời thoại, màn kết', 'Bot Giao Diện'], ['Nhạc ca 2, 4, 6 và phòng khám', 'Bot Nhạc Xanh'], ['Tiếng động', 'Bot Tiếng Động'], ['Bắt lỗi Studio Đỏ', 'Bot Soát Xanh']] },
    ],
    het: ['Không con quái nào bị đau trong lúc làm game. Vài con bot thì hơi mỏi.', 'Chữ: Dela Gothic One, Bangers, Baloo 2, Mali (giấy phép OFL). Hình 3D: three.js (MIT).', 'Cảm ơn bạn đã ngồi thẳng lưng.'],
    mo: 'Mới mở: Ca trực đêm', demo: 'Vào ca trực đêm', tua: 'Màn tựa',
  },
  truc: { ten: 'Ca trực đêm', ai: 'Đêm nay khám ai', tay: 'Độ khó', luat: 'Luật đêm nay', lac: 'Rút luật khác', khong: 'Khỏi luật', khongMota: 'Đêm nay khám bình thường.', vao: 'Vào ca' },
  dung: { ten: 'Nghỉ tay chút', tiep: 'Khám tiếp', lai: 'Làm lại pha này', caiDat: 'Cài đặt', ve: 'Về phòng chờ' },
  caiDat: { ten: 'Cài đặt', nhac: 'Âm nhạc', tieng: 'Tiếng động', rungHinh: 'Rung màn hình', rung: 'Rung máy', tuBan: 'Tự bắn khi trỏ trúng', taiTrai: 'Thuận tay trái', doKho: 'Độ khó', khoSau: 'Bấm Làm lại pha này là ăn ngay.', net: 'Độ nét', xoa: 'Xóa hết tiến độ', xoaHoi: 'Xóa thật không? Bấm lần nữa', daXoa: 'Đã xóa. Mở cửa lại từ đầu.' },
  doKho: { de: 'Nhẹ tay', vua: 'Vừa tay', kho: 'Nặng tay' },
  net: { tu: 'Tự chỉnh', dep: 'Đẹp', nhe: 'Nhẹ máy' },
  /** Lời khen sau cú RẮC, theo số khớp. */
  khen: [[12, 'Thông kinh lạc!'], [9, 'Nghe đã lỗ tai!'], [7, 'Nhẹ cả lưng!'], [5, 'Đã quá!'], [3, 'Đã!']],
};

/** Câu bệnh trên nhãn tên lúc vào ca. Tên với câu này cộng lại không quá bảy chữ: nhãn chỉ hiện chừng hai giây. */
export const BENH_NGAN = { b1: 'Ngồi mười bốn tiếng', b2: 'Chở hàng quá tải', b3: 'Bế mười hai đứa', b4: 'Cõng nguyên căn nhà', b5: 'Nghẹn câu "em ổn"', b6: 'Gánh cả thế gian' };

/** Thầy dặn trước ca: gợi đúng mẹo của từng bệnh nhân, không giải sẵn. */
export const DAN = {
  b1: 'Đuôi hay quất. Nắn đuôi trước cho hiền.',
  b2: 'Chạy suốt, nhưng gặp đèn đỏ là đứng lại đàng hoàng.',
  b3: 'Tụi nhỏ không phá đâu. Dụ tụi nó về nôi là êm.',
  b4: 'Khớp bọc đá. Đập vỡ đá rồi mới nắn được.',
  b5: 'Có cục tức chạy trong bụng. Đẩy cho nó ói ra.',
  b6: 'Nắn ngay trên lưng cụ. Nhẹ chân, có nhà dân.',
  b7: 'Lần này bạn nằm xuống. Để tụi nó lo.',
};

/** Chuyện vãn trong phòng chờ: [lúc còn đau], [lúc đã khỏi]. */
export const TAN_GAU = {
  b1: [['Wifi phòng khám mật khẩu gì vậy thầy?', 'Anh tranh thủ họp online xíu.', 'Ngồi đây mà vẫn nghe mail tới.'], ['Cổ anh quay được hai bên nè!', 'Sáu giờ rồi. Anh về nha.']],
  b2: [['Lẹ nha thầy, xe cô còn nổ máy.', 'Đơn này khách gọi ba cuộc rồi.', 'Cô ngồi có mười bốn đốt hà, ít mà.'], ['Hôm nay cô tắt máy luôn.', 'Lần đầu ngồi mà không canh đơn.']],
  b3: [['Đừng leo lên quạt con ơi!', 'Đứa nào khóc? Ờ, đứa nào cũng khóc.', 'Mẹ không mệt. Mẹ chớp mắt lâu thôi.'], ['Suỵt… tụi nhỏ ngủ hết rồi.', 'Mới ăn được tô phở còn nóng.']],
  b4: [['Ghế này chịu nổi bác không ta?', 'Bác đứng cũng được. Bác quen rồi.', 'Coi chừng, gạch rớt trúng đầu.'], ['Đứng thẳng mới biết mình cao.', 'Nhà ai nấy bê nha.']],
  b5: [['…', 'Em ổn. Em ngồi cho vui thôi.', 'Không có gì đâu.'], ['Em hơi mệt. Nói luôn vậy đó.', 'Tối nay em muốn ăn lẩu.']],
  b6: [['Khẽ thôi. Phố dưới vừa tắt đèn.', 'Cụ chờ được. Cụ chờ ba trăm năm rồi.', 'Hồi cụ còn trẻ, đường này là ruộng.'], ['Phố hôm nay hết rung rồi.', 'Cụ mới duỗi được cái chân sau.']],
  b7: [[], ['Ghế này ngồi thẳng cũng êm mà.', 'Hôm nay thầy khám ít thôi. Thiệt đó.', 'Còn ai đau lưng không?']],
};

/** Chữ tạm, dùng khi file trùm chưa có trường tương ứng. */
export const TAM = {
  b1: { ganh: 'Hồ sơ của cả phòng', loiVao: ['Chờ anh gõ nốt cái mail…'], loiKhoi: ['Ủa… cái trần nhà màu trắng hả?'], danhGia: 'Lưng kêu một phát mà cả phòng tưởng gãy bàn. Mai anh xin nghỉ phép đi ngủ.' },
  b2: { ganh: 'Hàng của cả thành phố', loiVao: ['Tránh đường, đơn hỏa tốc!'], loiKhoi: ['Nhẹ như chưa nhận đơn nào.'], danhGia: 'Thầy nắn mười bốn đốt nhanh hơn em giao mười bốn đơn. Lần sau freeship cho thầy.' },
  b3: { ganh: 'Mười hai đứa con', loiVao: ['Suỵt… tụi nó mới ngủ.'], loiKhoi: ['Lần đầu tui được duỗi lưng đó.'], danhGia: 'Ngủ được một giấc tám tiếng. Tụi nhỏ gửi thầy một con vịt cao su.' },
  b4: { ganh: 'Căn nhà xây dở của người khác', loiVao: ['Để tui bê nốt đã.'], loiKhoi: ['Đứng thẳng thấy cả mặt trời.'], danhGia: 'Tui đặt căn nhà xuống rồi. Té ra nó tự đứng được.' },
  b5: { ganh: 'Những lời không nói', loiVao: ['Em ổn mà.'], loiKhoi: ['Thật ra… em mệt.'], danhGia: 'Nói ra được rồi. Dài lắm, em kể ba tiếng.' },
  b6: { ganh: 'Cả thế gian', loiVao: ['Khẽ thôi, dưới phố đang ngủ.'], loiKhoi: ['Ờ… vai trái hết kêu rồi con.'], danhGia: 'Ba trăm năm mới được ngả lưng. Cả thị trấn hạ xuống êm ru.' },
  b7: { ganh: 'Tất cả bọn họ', loiVao: ['Thôi… để tui nằm chút.'], loiKhoi: ['…'], danhGia: '' },
};
/** Lấy một trường lời thoại của trùm, thiếu thì lấy bản tạm. */
export const loi = (def, truong) => def[truong] ?? TAM[def.id]?.[truong] ?? '';
/** Câu khách viết theo số sao: danhGia có thể là một chuỗi hoặc {5..1}. */
export function nhanXet(def, sao) { const d = loi(def, 'danhGia'); if (typeof d === 'string') return d; for (let s = sao; s >= 1; s--) if (d[s]) return d[s]; return d[5] || ''; }

/** Luật vui của Ca trực đêm: mỗi luật bẻ vài con số của người chơi, đưa vào trận như một toa thuốc. */
export const LUAT_VUI = [
  { id: 'v-lienthanh', ten: 'Súng liên thanh', mota: 'Bắn nhanh gần gấp đôi, mỗi viên yếu hơn chút.', add: m => { m.fireRate *= 1.9; m.gunDmg *= 0.68; } },
  { id: 'v-loxo', ten: 'Giày gắn lò xo', mota: 'Chạy nhanh, lướt xa, hồi lướt lẹ.', add: m => { m.speed *= 1.25; m.dashLen *= 1.35; m.dashCd *= 1.5; } },
  { id: 'v-voi', ten: 'Khớp vội', mota: 'Khớp chín rất lẹ mà nguội cũng rất lẹ.', add: m => { m.soften *= 1.9; m.ripeTime *= 0.55; } },
  { id: 'v-li', ten: 'Khớp lì', mota: 'Khớp khó chín hơn nhưng giữ nóng rất lâu.', add: m => { m.soften *= 0.75; m.ripeTime *= 2.2; } },
  { id: 'v-giay', ten: 'Thầy giấy', mota: 'Bớt 3 tim, súng mạnh gấp rưỡi.', add: m => { m.hpMax -= 3; m.gunDmg *= 1.6; } },
  { id: 'v-banong', ten: 'Súng ba nòng', mota: 'Mỗi lần bóp cò ra ba viên.', add: m => { m.extraShot += 2; m.gunDmg *= 0.5; } },
  { id: 'v-nay', ten: 'Đạn cao su', mota: 'Viên đạn nảy sang khớp kế bên hai lần.', add: m => { m.bounce += 2; m.gunDmg *= 0.75; } },
  { id: 'v-xakho', ten: 'Xả kho thuốc', mota: 'Bài thuốc hồi cực nhanh.', add: m => { m.remedyCd *= 0.35; } },
  { id: 'v-chandai', ten: 'Chân dài', mota: 'Đứng xa vẫn nhảy tới đạp được.', add: m => { m.racRange *= 2; m.range += 4; } },
];
/** Người phụ: mời sau hai lần thua. */
export const NGUOI_PHU = { id: 'nguoiphu', ten: 'Người phụ', add: m => { m.hpMax += 2; } };
