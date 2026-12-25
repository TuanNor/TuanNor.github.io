// SỰ KIỆN RẢI RÁC (điểm "?"). Mỗi lựa chọn cộng tối đa 1 điểm tính cách.
// o: loại vùng gặp được (bỏ trống = đâu cũng gặp) · st: từ chặng nào tới chặng nào · mau: xanh an toàn, vang rủi ro, do có thể chết
// chi: [chỉ số 0-4, cộng bao nhiêu] · danh: sức đánh của kẻ địch
var RR = [
{ id: 'r01', ten: 'Cô bé lạc', mau: 'xanh', ke: 'Một cô bé ngồi giữa đường, tay ôm chiếc giày, không khóc nữa vì đã khóc xong rồi.', ch: [
  { t: 'Cõng cô bé đi tìm nhà', p: 'lac', ta: 3, uy: 3, ra: 'Người mẹ ôm cả hai người. Uy tín +3.' }, { t: 'Chỉ đường rồi đi tiếp', chi: [1, 1] }, { t: 'Lấy chiếc giày bạc của cô bé', p: 'muu', ta: -4, tien: 6 }] },
{ id: 'r02', ten: 'Xe hàng sa lầy', mau: 'xanh', st: [2, 5], ke: 'Một xe hàng lún tới trục. Người đánh xe nhìn trời sắp mưa, rồi nhìn tôi.', ch: [
  { t: 'Ghé vai đẩy', p: 'manh', ta: 2, chi: [0, 3] }, { t: 'Giúp, nhưng đòi tiền trước', p: 'muu', tien: 8 }, { t: 'Đi vòng qua', chi: [2, 1] }] },
{ id: 'r03', ten: 'Người kể chuyện ở quán trọ', mau: 'xanh', ke: 'Một ông già kể chuyện sáu ngọn đèn. Kể tới ngọn thứ năm thì ông dừng, hỏi có ai biết ngọn thứ sáu không.', ch: [
  { t: 'Ngồi lại nghe hết đêm', p: 'chan', chi: [1, 3] }, { t: 'Bịa ra ngọn thứ sáu', p: 'lac', chi: [4, 3] }, { t: 'Cãi rằng chuyện đó sai', p: 'kieu', chi: [2, 2] }] },
{ id: 'r04', ten: 'Túi tiền rơi', mau: 'xanh', ke: 'Một cái túi nằm cạnh giếng. Bên trong có tiền, và một lọn tóc trẻ con buộc chỉ đỏ.', ch: [
  { t: 'Ngồi đợi người mất quay lại', p: 'chan', ta: 4, uy: 4, ra: 'Người đàn ông chỉ hỏi về lọn tóc. Uy tín +4.' }, { t: 'Giữ tiền, để lọn tóc lại', p: 'muu', ta: -3, tien: 10 }, { t: 'Không đụng vào', chi: [2, 1] }] },
{ id: 'r05', ten: 'Người cùng đường', mau: 'xanh', st: [2, 4], ke: 'Có người đi cùng hướng với tôi từ sáng. Tới chiều, hai người đã chia nhau ổ bánh.', ch: [
  { t: 'Rủ đi tiếp cùng nhau', p: 'lac', add: 'ban' }, { t: 'Chúc may mắn rồi rẽ lối khác', chi: [2, 2] }, { t: 'Hỏi dò xem người ấy mang gì', p: 'muu', chi: [4, 2] }] },
{ id: 'r06', ten: 'Mùa gặt thiếu người', mau: 'xanh', o: ['ruong'], ke: 'Lúa chín rục mà nửa số trai làng đã ra tường. Bà chủ ruộng đưa liềm cho bất cứ ai đi ngang.', ch: [
  { t: 'Gặt tới tối, không lấy công', p: 'than', ta: 4, chi: [0, 2] }, { t: 'Gặt lấy công', tien: 7, chi: [0, 1] }, { t: 'Đi tiếp', chi: [2, 1] }] },
{ id: 'r07', ten: 'Tiếng gõ dưới hầm', mau: 'vang', o: ['mo'], st: [2, 5], ke: 'Lò đã đóng cửa ba ngày. Vậy mà dưới đó có tiếng gõ, đều như người ta gõ cửa.', ch: [
  { t: 'Bám dây xuống xem', p: 'manh', ta: 4, chi: [2, 4], uy: 5, ra: 'Còn hai người sống. Uy tín +5.' }, { t: 'Đi gọi thêm người', p: 'chan', ta: 3, chi: [4, 2] }, { t: 'Nói mình không nghe gì', ta: -4, chi: [2, -1] }] },
{ id: 'r08', ten: 'Tên tôi trên bức tường cũ', mau: 'xanh', st: [2, 5], ke: 'Trên một bức tường đổ, có ai khắc tên tôi. Nét khắc đã mòn, cũ hơn tuổi của tôi nhiều.', ch: [
  { t: 'Đặt tay lên nét khắc', p: 'than', g: -1, ra: 'Tay tôi vừa khít từng nét. Tôi bớt nắm chặt một chút.' }, { t: 'Cạo tên đó đi', p: 'kieu', g: 1, chi: [2, 3] }, { t: 'Coi như trùng tên', chi: [1, 1] }] },
{ id: 'r09', ten: 'Toán cướp chặn đường', mau: 'do', o: ['ruong', 'rung', 'trai'], st: [2, 5], ke: 'Ba người bước ra từ bụi cây. Người trẻ nhất cầm dao còn run tay.', ch: [
  { t: 'Rút vũ khí', p: 'manh', ai: 'Bọn cướp', danh: 42, thuong: 14, chet: 'một toán cướp đường' }, { t: 'Đưa tiền', tien: -10 }, { t: 'Mời họ ăn trước đã', p: 'lac', ta: 3, chi: [4, 3], tien: -3 }] },
{ id: 'r10', ten: 'Con thú bị bẫy', mau: 'vang', o: ['rung'], ke: 'Một con nai mắc chân trong bẫy sắt. Dấu bẫy là của nhà lãnh chúa.', ch: [
  { t: 'Gỡ bẫy', p: 'lac', ta: 4, chi: [3, 2] }, { t: 'Lấy thịt đem về', chi: [0, 2], tien: 4 }, { t: 'Để đó, bẫy của người ta', chi: [2, 1] }] },
{ id: 'r11', ten: 'Ổ quái trong rừng', mau: 'do', o: ['rung', 'tro', 'ho', 'denhoang'], st: [3, 4], ke: 'Xương chất thành vòng quanh một cái hang. Trong hang có thứ gì đang thở.', ch: [
  { t: 'Vào hang', p: 'manh', ai: 'Con thú', danh: 62, thuong: 25, chet: 'con quái trong hang' }, { t: 'Đánh dấu chỗ này cho người sau tránh', p: 'chan', ta: 4, uy: 4, ra: 'Dân quanh vùng biết ơn. Uy tín +4.' }, { t: 'Lùi lại thật khẽ', chi: [3, 2] }] },
{ id: 'r12', ten: 'Người bốc hàng thiếu một tay', mau: 'xanh', o: ['cang'], st: [2, 5], ke: 'Tàu sắp nhổ neo mà hàng còn đầy bến. Người cai cảng hét giá gấp đôi.', ch: [
  { t: 'Vác tới khi tàu chạy', chi: [0, 3], tien: 9 }, { t: 'Nhường việc cho người đói hơn', p: 'chan', ta: 4, uy: 2 }, { t: 'Đứng ra chia người, lấy phần đầu', p: 'muu', chi: [4, 3], tien: 5 }] },
{ id: 'r13', ten: 'Người biết đường qua Tường', mau: 'vang', o: ['cang', 'rung', 'tuong', 'trai'], st: [3, 4], ke: 'Một người đàn bà bán muối nói nhỏ: “Có những chuyến hàng không đi qua cổng. Cần thêm một đôi vai.”', ch: [
  { t: 'Đi một chuyến với bà ấy', p: 'muu', ta: -3, tien: 12, set: ['buon_lau'], ra: 'Từ nay tôi biết lối qua Tường Tro.' }, { t: 'Mua muối, không hỏi thêm', tien: -2, chi: [1, 1] }, { t: 'Báo lính gác', p: 'kieu', uy: 4, ta: 1 }] },
{ id: 'r14', ten: 'Đám rước Mẹ Ánh Sáng', mau: 'xanh', o: ['den', 'denhoang'], ke: 'Đoàn người cầm nến đi qua. Một bà cụ hết hơi ngồi xuống bên đường, nến vẫn cháy.', ch: [
  { t: 'Đỡ bà đi nốt đoạn đường', p: 'than', ta: 4, chi: [2, 2] }, { t: 'Cầm nến đi thay bà', p: 'chan', ta: 3, uy: 3 }, { t: 'Hỏi bà đã bao giờ thấy Mẹ chưa', p: 'muu', chi: [1, 3] }] },
{ id: 'r15', ten: 'Bài thi bỏ quên', mau: 'xanh', o: ['thap'], st: [1, 4], ke: 'Một tờ giấy bay từ cửa sổ tháp xuống. Trên đó là lời giải của một bài phép, viết sai ở dòng cuối.', ch: [
  { t: 'Sửa dòng cuối rồi gửi trả', p: 'chan', chi: [1, 3], ta: 2 }, { t: 'Bán cho học trò lười', p: 'muu', tien: 8, ta: -2 }, { t: 'Chép lại để tự học', p: 'kieu', chi: [1, 4] }] },
{ id: 'r16', ten: 'Ván cờ giao kèo', mau: 'vang', o: ['thanh', 'cang'], st: [2, 5], ke: 'Một nhà buôn bày bàn cờ giữa chợ. Ai thắng được mười đồng. Ai thua thì ký tên vào một tờ giấy.', ch: [
  { t: 'Ngồi xuống chơi', p: 'kieu', chi: [1, 3], tien: 6 }, { t: 'Đọc to tờ giấy cho cả chợ nghe', p: 'chan', ta: 4, uy: 6, ra: 'Bàn cờ dẹp ngay chiều đó. Uy tín +6.' }, { t: 'Đứng xem', chi: [1, 1] }] },
{ id: 'r17', ten: 'Lính gác ngủ gật', mau: 'xanh', o: ['tuong'], st: [2, 5], ke: 'Người lính trên Tường Tro ngủ gục, tay còn nắm dây chuông. Anh ta đã thức ba đêm.', ch: [
  { t: 'Đứng gác thay tới sáng', p: 'than', ta: 4, chi: [2, 3] }, { t: 'Lay dậy và mắng', p: 'kieu', chi: [2, 1] }, { t: 'Lấy đồ của anh ta', p: 'muu', ta: -5, tien: 7 }] },
{ id: 'r18', ten: 'Người đọc tên', mau: 'xanh', o: ['tro', 'ho', 'tuong'], ke: 'Một bà lão đọc tên người chết trước cánh đồng tro. Bà nói đọc hết thì trời sáng, mà chưa bao giờ đọc hết.', ch: [
  { t: 'Đọc cùng bà một trang', p: 'than', ta: 4, g: -1, ra: 'Có một cái tên làm tôi nghẹn lại. Tôi bớt nắm chặt một chút.' }, { t: 'Hỏi vì sao không ai chép lại', p: 'chan', chi: [1, 3] }, { t: 'Đi qua thật nhanh', chi: [2, 1] }] },
{ id: 'r19', ten: 'Sàn đấu đêm', mau: 'do', o: ['trai', 'thanh', 'tro'], st: [3, 4], ke: 'Người ta quây một vòng rơm và treo hai ngọn đèn. Kẻ thách đấu to gấp rưỡi tôi.', ch: [
  { t: 'Bước vào vòng', p: 'manh', ai: 'Tay đấu sĩ', danh: 54, thuong: 20, chet: 'một trận đấu trên sàn rơm' }, { t: 'Đặt cược cho kẻ to con', p: 'muu', tien: 6 }, { t: 'Băng bó cho người vừa thua', p: 'than', ta: 4, chi: [3, 2] }] },
{ id: 'r20', ten: 'Lò rèn nguội', mau: 'xanh', o: ['mo', 'trai', 'thanh'], ke: 'Người thợ già ngồi trước lò đã tắt. Ông bảo tay ông không còn nghe lời nữa.', ch: [
  { t: 'Làm đôi tay cho ông một ngày', p: 'than', ta: 3, chi: [3, 4] }, { t: 'Xin mua lại bộ búa', tien: -6, chi: [3, 5] }, { t: 'Ngồi nghe ông kể chuyện cũ', chi: [1, 2] }] },
{ id: 'r21', ten: 'Thầy thuốc hết thuốc', mau: 'xanh', st: [2, 5], ke: 'Một thầy thuốc hỏi ai biết chỗ mọc cỏ lưỡi bạc. Trong lều của ông có bảy người nằm.', ch: [
  { t: 'Đi hái suốt đêm', p: 'chan', ta: 5, chi: [1, 2], uy: 3 }, { t: 'Bán cho ông mớ cỏ mình có', p: 'muu', tien: 7, ta: -1 }, { t: 'Nói không biết', chi: [2, 1] }] },
{ id: 'r22', ten: 'Chiếc hộp nhạc không chủ', mau: 'xanh', st: [1, 5], ke: 'Ở chợ có chiếc hộp nhạc chỉ còn chơi được nửa bài. Tôi ngân nốt nửa còn lại mà không biết mình học ở đâu.', ch: [
  { t: 'Mua nó', tien: -4, g: -1, ra: 'Đêm đó tôi ngủ rất sâu. Tôi bớt nắm chặt một chút.' }, { t: 'Hát to cho cả chợ nghe', p: 'lac', chi: [4, 3] }, { t: 'Bỏ đi thật nhanh', p: 'kieu', chi: [2, 2] }] },
{ id: 'r23', ten: 'Cầu gãy sau mưa', mau: 'vang', st: [2, 5], ke: 'Nước cuốn mất nhịp giữa của cây cầu. Hai bên bờ, mỗi bên có vài người đứng gọi nhau.', ch: [
  { t: 'Bơi sang buộc dây', p: 'manh', ta: 4, chi: [0, 3], uy: 4 }, { t: 'Vẽ cách dựng lại nhịp cầu', p: 'chan', chi: [3, 3], ta: 2 }, { t: 'Dựng bè, thu tiền đưa khách', p: 'muu', tien: 10 }] },
{ id: 'r24', ten: 'Ông già tập đi', mau: 'xanh', st: [5, 5], ke: 'Một ông già tập đi lại sau cơn ốm. Ông rủ tôi thi xem ai tới gốc cây trước.', ch: [
  { t: 'Thi, và để ông thắng', p: 'than', ta: 2, g: -1, ra: 'Ông biết, nhưng vẫn cười. Tôi bớt nắm chặt một chút.' }, { t: 'Thi, và thắng ông', p: 'kieu', chi: [0, 2] }, { t: 'Ngồi xuống cạnh ông', add: 'ban' }] },
];
if (typeof module !== 'undefined') module.exports = RR;
