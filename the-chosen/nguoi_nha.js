// LỜI KỂ PHẢI ĐÚNG NGƯỜI. Truyện viết cho nhà đông đủ; ai không có con, không còn cha mẹ, hoặc sống một mình thì đổi đúng câu ấy.
// Mỗi dòng: [mã chuyện, hoàn cảnh, câu gốc, câu thay]. Sửa câu gốc ở loi_van thì phải sửa ở đây (kiem_nguoi_nha.js sẽ báo).
// Hoàn cảnh: MOT = chỉ còn cha · KHONG_ME · KHONG_CHA_ME · KHONG_ANH_EM · KHONG_CON · MOT_MINH = không cha mẹ, anh chị em, con, người thương
//            CO_NHA_KHONG_CON = có người nhà nhưng không có con
var NGUOI_NHA = (function () {
  const co = (L, b) => L.nguoi.some(n => n.loai === b);
  const HOAN_CANH = {
    MOT: L => L.nha === 'mot',
    KHONG_ME: L => L.nha !== 'du', // mẹ mất từ trước khi tôi kịp nhớ
    KHONG_CHA_ME: L => !co(L, 'cha_me'),
    KHONG_ANH_EM: L => !co(L, 'anh_em'),
    KHONG_CON: L => !co(L, 'con'),
    MOT_MINH: L => !['cha_me', 'anh_em', 'con', 'nguoi_yeu'].some(b => co(L, b)),
    CO_NHA_KHONG_CON: L => !co(L, 'con') && ['cha_me', 'anh_em', 'nguoi_yeu'].some(b => co(L, b))
  };
  const DOI = [
    // ---- Thơ ấu ----
    ['103', 'MOT', 'Ở lại chăm cha mẹ', 'Ở lại chăm cha'],
    ['104', 'KHONG_ANH_EM', 'người em út đã liếm sạch bát của mình', 'một em nhỏ nhà hàng xóm, sang ngồi nhờ, đã liếm sạch bát của mình'],
    ['104', 'MOT', 'Theo cha mẹ đi xin ăn', 'Theo cha đi xin ăn'],
    ['104', 'MOT', 'Tôi theo cha mẹ đi từ cổng này', 'Tôi theo cha đi từ cổng này'],
    ['104', 'MOT', 'nhìn thấy cha mẹ mình cúi đầu', 'nhìn thấy cha mình cúi đầu'],
    ['109', 'MOT', 'Bảo cha mẹ mời người cứu mình', 'Bảo cha mời người cứu mình'],
    ['109', 'MOT', 'Cha mẹ tôi giữ người ấy lại ăn cơm', 'Cha tôi giữ người ấy lại ăn cơm'],
    // ---- Thiếu niên ----
    ['201', 'MOT_MINH', 'hứa gửi tiền về nhà', 'hứa gửi tiền về cho xóm cũ'],
    ['201', 'MOT_MINH', 'tôi ngoái lại thì cả nhà vẫn còn đứng ở cổng', 'tôi ngoái lại thì cánh cổng đã nhỏ xíu, và không có ai đứng ở đó'],
    ['201', 'MOT', 'Hỏi cha mẹ rồi mới quyết', 'Hỏi cha rồi mới quyết'],
    ['201', 'MOT', 'Cha mẹ tôi thì thầm với nhau tới khuya sau cánh cửa đóng. Sáng ra, mắt mẹ đỏ hoe', 'Cha tôi đi đi lại lại tới khuya sau cánh cửa đóng. Sáng ra, mắt cha đỏ hoe'],
    ['201', 'MOT', 'cúi chào hai người thật thấp', 'cúi chào cha thật thấp'],
    ['203', 'MOT_MINH', 'Đêm đó cả nhà ăn cơm không ai nói gì.', 'Đêm đó tôi ăn cơm một mình, và nghe rõ cả tiếng thìa chạm bát.'],
    ['207', 'MOT_MINH', 'Đêm nay cả nhà thắp đèn.', 'Đêm nay phòng nào cũng thắp đèn.'],
    ['208', 'MOT_MINH', 'Luyện ngày đêm để che cho người nhà', 'Luyện ngày đêm để che cho những người yếu hơn'],
    ['208', 'MOT_MINH', 'không ai trong nhà đẩy ngã được tôi nữa', 'không ai trên sân tập đẩy ngã được tôi nữa'],
    ['210', 'MOT', 'Nhờ mẹ xin cho vào học', 'Nhờ cha xin cho vào học'],
    ['210', 'MOT', 'Mẹ mang tới một rổ trứng', 'Cha mang tới một rổ trứng'],
    ['210', 'MOT', 'Mẹ sửa lại cổ áo cho tôi', 'Cha sửa lại cổ áo cho tôi'],
    ['T02', 'MOT_MINH', 'Nhà tôi không ai đọc được', 'Quanh tôi không ai đọc được'],
    ['T03', 'KHONG_CHA_ME', 'Mẹ tôi nói sang chuyện món súp, nhanh quá, còn cha thì nhìn', 'Bà cô tôi nói sang chuyện món súp, nhanh quá, còn ông bác thì nhìn'],
    ['T03', 'MOT', 'Mẹ tôi nói sang chuyện món súp', 'Bà cô tôi nói sang chuyện món súp'],
    ['T03', 'MOT_MINH', 'Cả nhà nhìn tôi, nửa sợ nửa mừng', 'Cả bàn nhìn tôi, nửa sợ nửa mừng'],
    ['H2', 'MOT_MINH', 'Không ai trong nhà từng nhận được thư', 'Quanh đây chưa ai từng nhận được thư'],
    ['B2', 'KHONG_ANH_EM', 'Nhận trả phần nợ thay cha để em được đi học', 'Nhận trả phần nợ thay cha, để nó dừng lại ở mình'],
    ['B2', 'KHONG_ANH_EM', 'đổi lại cái tên của em tôi không bao giờ được viết vào đó. Sáng hôm sau em ôm sách đi học. Còn tôi ra bến vác hàng', 'đổi lại dưới tên tôi không được viết thêm cái tên nào nữa. Sáng hôm sau tôi ra bến vác hàng'],
    // ---- Trưởng thành ----
    ['304', 'MOT', 'Nhờ cha mẹ lên trông cháu', 'Nhờ cha lên trông cháu'],
    ['304', 'MOT', 'Cha mẹ tôi lên, mang theo gà, chăn và bốn mươi năm kinh nghiệm trái ngược nhau. Hai người cãi nhau xem quấn tã thế nào.', 'Cha tôi lên, mang theo gà, chăn và ba cách quấn tã trái ngược nhau. Cách nào cha cũng quả quyết là đúng.'],
    ['304', 'MOT', 'nằm giữa, nhìn hết người này tới người kia, rồi cười', 'nằm yên, nhìn cha, nhìn sang tôi, rồi cười'],
    ['309', 'MOT_MINH', 'tôi vẫn còn đủ tên của mọi người trong nhà', 'tôi vẫn còn đủ tên của từng người mình thương'],
    ['319', 'KHONG_ME', 'một bài mà mẹ tôi cũng từng hát', 'một bài tôi thấy quen, dù không nhớ ai từng hát cho mình'],
    ['330', 'KHONG_CHA_ME', 'Cha đọc xong bảo cả lũ đều hư. Rồi ông gửi', 'Người bác cả đọc xong bảo cả lũ đều hư. Rồi ông gửi'],
    ['330', 'MOT', 'kể cả cha mẹ tôi. Kể cả tôi', 'kể cả cha tôi. Kể cả tôi'],
    ['B4', 'MOT_MINH', 'Cả nhà tôi đã quỳ xuống cảm ơn', 'Chúng tôi đã quỳ xuống cảm ơn'],
    ['B4', 'MOT_MINH', 'trong nhà vắng đi một người', 'chiếc ghế cạnh cửa sổ không còn ai ngồi'],
    ['B4', 'MOT_MINH', 'cầm tay người nhà tôi', 'cầm tay người tôi thương'],
    // ---- Trung niên ----
    ['F_kieu', 'MOT_MINH', 'Thà chết không cúi đầu, kéo cả nhà theo', 'Thà chết không cúi đầu, kéo cả người khác theo'],
    ['F_kieu', 'MOT_MINH', 'Người nhà tôi bị đưa vào đứng cạnh tôi', 'Những người từng tin tôi bị đưa vào đứng cạnh tôi'],
    ['F_lac', 'MOT_MINH', 'Trong nhà có người đang hát', 'Nhà bên có người đang hát'],
    ['F_than', 'MOT_MINH', 'Thỉnh thoảng có người trong nhà ra tìm tôi', 'Thỉnh thoảng có người từ phòng bệnh ra tìm tôi'],
    ['F_than', 'KHONG_ANH_EM', 'Gọi anh chị em cùng chăm', 'Gọi con về cùng chăm'],
    ['401', 'MOT', 'Cha mẹ qua đời', 'Cha qua đời'],
    ['401', 'MOT', 'Cha mẹ tôi, bà viết, đi thanh thản', 'Cha tôi, bà viết, đi thanh thản'],
    ['401', 'MOT', 'Trong nhà vẫn còn mùi của cha mẹ', 'Trong nhà vẫn còn mùi của cha'],
    ['401', 'MOT', 'hai ông bà vẫn bảo để cửa', 'ông cụ vẫn bảo để cửa'],
    ['401', 'MOT', 'về việc ai từng làm cha mẹ khổ nhất', 'về việc ai từng làm cha khổ nhất'],
    ['401', 'MOT', 'cha mẹ giữ lại vì hôm ấy', 'cha giữ lại vì hôm ấy'],
    ['403', 'CO_NHA_KHONG_CON', 'Trong nhà, bọn trẻ đang tranh nhau miếng bánh cuối cùng.', 'Trong nhà, có người đang gọi tôi vào ăn kẻo nguội.'],
    ['403', 'MOT_MINH', 'Trong nhà, bọn trẻ đang tranh nhau miếng bánh cuối cùng.', 'Trong nhà, ấm nước tôi vừa đun bắt đầu reo.'],
    ['403', 'MOT_MINH', 'Một mình đánh lui kẻ thù, che cho người nhà', 'Một mình đánh lui kẻ thù, không kéo ai vào'],
    ['403', 'MOT_MINH', 'Tôi bảo người nhà rằng tôi ra ngoài có chút việc. Chúng tôi đi tới tận cánh đồng, để không ai trong nhà phải nghe thấy.', 'Tôi vào tắt bếp, rồi khép cửa lại. Chúng tôi đi tới tận cánh đồng, để cả xóm không ai phải nghe thấy.'],
    ['403', 'MOT_MINH', 'có người đã để phần bánh. Tôi nói mình ngã. Mọi người giả vờ tin.', 'bà hàng xóm đang đứng ở cổng. Tôi nói mình ngã. Bà giả vờ tin, rồi đi lấy cho tôi chậu nước.'],
    ['403', 'MOT_MINH', 'và ai sẽ là người ra mở cửa', 'và cánh cửa ấy giờ không còn ai mở'],
    ['407', 'KHONG_CON', 'Gõ cửa phòng con, ngồi bên giường', 'Gõ cửa phòng người thương, ngồi bên giường'],
    ['408', 'MOT_MINH', 'Tôi dặn cả nhà đừng ai ăn quả', 'Tôi dặn cả xóm đừng ai ăn quả'],
    ['410', 'MOT_MINH', 'Người nhà đứng nhìn tôi, tay còn cầm thìa, không ai dám bước lại gần.', 'Người hàng xóm sang xin lửa đứng sững ở ngưỡng cửa, không dám bước lại gần.'],
    ['410', 'MOT_MINH', 'Trút giận lên người nhà', 'Trút giận lên người đang đứng đó'],
    ['410', 'MOT_MINH', 'Người nhà tôi dọn dẹp, rất im lặng, rất khéo, như những người đã quen.', 'Người ấy nhặt mảnh vỡ giúp tôi, rất im lặng, rất khéo, rồi về.'],
    ['B11', 'MOT_MINH', 'có tiếng bước chân của người nhà', 'có tiếng bước chân của người trọ phòng bên'],
    ['B11', 'MOT_MINH', 'và người nhà tôi đang nép ở một góc, cánh tay bị cào dài. Không ai kêu. Họ sợ tôi giật mình.', 'và người trọ phòng bên đang nép ở một góc, cánh tay bị cào dài. Người ấy không kêu, vì sợ tôi giật mình.'],
    ['B12', 'MOT_MINH', 'để lại thư và tiền cho người ở nhà', 'để lại thư và tiền nhờ hàng xóm trông nhà'],
    ['B12', 'MOT_MINH', 'Tôi hôn từng người trong lúc họ ngủ.', 'Tôi luồn chìa khóa qua khe cửa nhà bên.'],
    ['B12', 'MOT_MINH', 'và người ở lại sẽ phải trả lời', 'và hàng xóm sẽ phải trả lời'],
    ['S11', 'MOT_MINH', 'người nhà tôi đang cãi nhau', 'mọi người đang cãi nhau'],
    ['C3', 'KHONG_CON', 'Bọn trẻ chạy ào xuống nước, hét ầm lên.', 'Có người chạy ào xuống nước, hét ầm lên như trẻ con.'],
    ['S9b', 'MOT_MINH', 'Tôi dặn người nhà: tới lúc ấy', 'Tôi dặn bà hàng xóm: tới lúc ấy'],
    // ---- Cuối đời ----
    ['503', 'KHONG_CON', 'Bọn trẻ hỏi người ấy tên là gì', 'Có người hỏi người ấy tên là gì'],
    ['S8', 'KHONG_CON', 'Ngồi giữa đám cháu, để chúng', 'Ngồi giữa đám trẻ trong bộ tộc, để chúng'],
    ['S8', 'MOT_MINH', 'và cả nhà cùng đi với tôi ra mộ Garrak', 'và mấy người quen cùng đi với tôi ra mộ Garrak'],
    // ---- Chuyện cũ quay lại, bí mật, nhiệm vụ phụ ----
    ['hồi âm 210:1', 'MOT_MINH', 'và người nhà chạy đi mua thuốc', 'và hàng xóm chạy đi mua thuốc'],
    ['hồi âm 210:1', 'MOT_MINH', 'vì cả nhà đang đứng nhìn, và mong lắm', 'vì mọi người đang đứng nhìn, và mong lắm'],
    ['hồi âm 321:1', 'MOT_MINH', 'Người trong nhà kể lại, cười', 'Người trọ phòng bên kể lại, cười'],
    ['hồi âm 321:1', 'MOT_MINH', 'Từ đó tôi ngủ riêng, khóa cửa, nhét khăn vào miệng. Họ lo', 'Từ đó tôi dọn ra ở riêng, khóa cửa, nhét khăn vào miệng. Người ta lo'],
    ['bí mật wren', 'KHONG_CHA_ME', 'Mẹ tôi bảo kiếp trước', 'Bà hàng xóm bảo kiếp trước'],
    ['bí mật wren', 'MOT', 'Mẹ tôi bảo kiếp trước', 'Cha tôi bảo kiếp trước'],
    ['phụ banh', 'MOT', 'Trời mưa, cha mẹ tôi không ra đồng được', 'Trời mưa, cha tôi không ra đồng được'],
    ['phụ banh', 'MOT', 'Nhào bột cùng cha mẹ', 'Nhào bột cùng cha'],
    ['phụ banh', 'MOT', 'Mẹ kể hồi nhỏ mẹ cũng ghét mưa', 'Cha kể hồi nhỏ cha cũng ghét mưa'],
    ['phụ banh', 'MOT', 'Cha kể một chuyện mà mẹ bảo là bịa. Cha thề là thật. Tới giờ tôi vẫn chưa biết ai đúng.', 'Cha kể một chuyện nghe như bịa. Cha thề là thật. Tới giờ tôi vẫn chưa biết có nên tin không.'],
    ['phụ cha_me_gia', 'MOT', 'nét chữ của cha mẹ to hơn hẳn', 'nét chữ của cha to hơn hẳn'],
    ['phụ cha_me_gia', 'MOT', 'Chỉ ngồi, và để cha mẹ nói', 'Chỉ ngồi, và để cha nói']
  ];
  // chuyện chỉ hợp lý khi có gia tộc hoặc có cha: người không có thì không gặp
  const nhat = L => L.nha === 'bo_roi';
  const TRANH = { '206': L => !co(L, 'cha_me'), T03: nhat, '207': nhat, '208': nhat, C4: nhat, B2: nhat };
  const hop = (id, L) => !(TRANH[id] && TRANH[id](L));
  function sua(s, L) {
    if (!s || !L || !L.nguoi) return s; const dung = {};
    for (const [, k, cu, moi] of DOI) if (s.includes(cu) && (dung[k] ??= HOAN_CANH[k](L))) s = s.replace(cu, moi);
    return s;
  }
  // ---- số năm tính tới bây giờ ----
  // Truyện viết cho năm Tro 300. Thế giới già đi qua các kiếp, nên “ba trăm năm nay” phải lớn theo.
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const tram = n => n < 10 ? SO[n] + ' trăm' : `${n < 100 ? SO[Math.floor(n / 10)] : Math.floor(n / 10)} nghìn${n % 10 ? ` ${SO[n % 10]} trăm` : ''}`;
  function suaNam(s, nam) {
    const them = Math.floor((nam || 300) / 100) - 3; if (!s || them < 1) return s;
    return s.replace(/(một nghìn hai|ba|năm) trăm năm/gi, (m, k) => {
      const t = tram({ 'một nghìn hai': 12, ba: 3, 'năm': 5 }[k.toLowerCase()] + them) + ' năm'; return m[0] === m[0].toUpperCase() ? t[0].toUpperCase() + t.slice(1) : t; });
  }
  return { DOI, HOAN_CANH, TRANH, hop, sua, suaNam };
})();
if (typeof module !== 'undefined') module.exports = NGUOI_NHA;
