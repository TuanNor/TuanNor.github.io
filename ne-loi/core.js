// Né Lời - luật thuần (không vẽ, không âm thanh). Chạy được trong trình duyệt và trong Node để test.
// Bản 3: nhiều dịp (chương), mỗi dịp một dàn nhân vật và 3 màn. Lối chơi "bẻ lái": vuốt hất câu hỏi sang người thích chủ đề đó.
// Thứ tự một bước (step): (1) đang đổi chỗ thì chỉ đếm giờ -> (2) sinh câu hỏi (câu tập / câu hỏi thêm của người bị hất nhầm / câu thường)
// -> (3) câu hỏi di chuyển, câu "đổi ý" lật chủ đề -> (4) câu đã hất tới người nhận -> (5) câu chưa hất tới chỗ bạn -> (6) đủ rôm rả thì qua màn, tới mốc thì đổi chỗ.
(function (root) {
  'use strict';
  const W = 720, H = 1280, KID = { x: 360, y: 1040 }, PI = Math.PI;
  // dir: hướng người chơi nghĩ tới chỗ đó (trái, lên, phải...), dùng cùng với hướng thật khi ngắm
  const SEATS = {
    L: { x: 104, y: 570, dir: PI }, T: { x: 360, y: 262, dir: -PI / 2 }, R: { x: 616, y: 570, dir: 0 },                 // bàn 3 người
    L4: { x: 104, y: 680, dir: PI }, TL: { x: 172, y: 330, dir: -2.0 }, TR: { x: 548, y: 330, dir: -1.14 }, R4: { x: 616, y: 680, dir: 0 }, // bàn 4 người
  };
  const LAYOUT = { 3: ['L', 'T', 'R'], 4: ['L4', 'TL', 'TR', 'R4'] };
  // Năm họ chủ đề dùng chung cho mọi dịp: cùng màu, cùng hình thì luôn là cùng một kiểu chuyện.
  const FAMILY = {
    xu:   { col: '#2f4a6b', label: 'tiền bạc' },
    tim:  { col: '#d6457e', label: 'tình duyên' },
    bat:  { col: '#8a5230', label: 'ăn uống' },
    sach: { col: '#2f7d4f', label: 'học hành, công việc' },
    ly:   { col: '#6b4a9c', label: 'nhậu nhẹt' },
  };
  // Mỗi người: fam = họ chủ đề người đó thích; qs = câu người KHÁC hỏi bạn về chủ đề đó; right = câu người đó nói khi nhận đúng câu hỏi;
  // tease = câu người đó nói khi câu MÌNH hỏi bị người khác giành trả lời; wrong = khi bị hất nhầm; gift = khi quà của mình bị hất đi.
  const CHAPTERS = [
    { id: 'tet', name: 'Cơm Tết', where: 'Nhà nội, ba ngày Tết', gift: 'lixi', giftName: 'LÌ XÌ', you: 'cháu',
      cast: [
        { id: 'bachai', name: 'Bác Hai', fam: 'xu', label: 'tiền bạc',
          qs: ['Lương bao nhiêu?', 'Mua nhà chưa?', 'Bao giờ lên chức?', 'Thưởng Tết mấy tháng?', 'Việc có ổn định không?', 'Để dành được mấy rồi?'],
          right: ['Chuyện tiền nong để tôi!', 'Hồi xưa lương tôi ba cọc…', 'Nhà cửa phải hỏi tôi chứ!', 'Đất giờ sốt lắm đấy nhé!', 'Vàng lại lên rồi kìa!'],
          tease: ['Ơ, tôi hỏi cháu cơ mà!', 'Lại cướp lời tôi rồi!', 'Thôi, mời cả nhà nói!'], wrong: ['Hỏi tôi chuyện đó làm gì?', 'Tôi biết gì chuyện ấy!'], gift: 'Ơ, trả lại à?' },
        { id: 'banoi', name: 'Bà Nội', fam: 'bat', label: 'ăn ở',
          qs: ['Sao gầy thế?', 'Ăn thêm bát nữa!', 'Lại thức khuya hả?', 'Ở chơi mấy hôm?', 'Mặc thế có lạnh không?', 'Dạo này khỏe không?'],
          right: ['Ăn uống thì để bà dặn!', 'Cả nhà ăn thêm đi nào!', 'Gầy là phải tẩm bổ!', 'Để bà nấu thêm nồi chè!', 'Giò này bà gói đấy!'],
          tease: ['Cha bố anh, tôi hỏi cháu mà!', 'Để yên cho nó ăn!', 'Bà hỏi nó chứ hỏi ai!'], wrong: ['Bà biết gì chuyện ấy!', 'Bà già rồi, hỏi bà chi!'], gift: 'Cầm lấy, bà cho mà!' },
        { id: 'coba', name: 'Cô Ba', fam: 'tim', label: 'tình duyên',
          qs: ['Có người yêu chưa?', 'Bao giờ cưới?', 'Sao chưa dẫn về?', 'Kén quá hả?', 'Định ở vậy à?', 'Bao giờ có em bé?'],
          right: ['Chuyện cưới xin để em lo!', 'Em biết một đám hợp lắm!', 'Yêu đương phải hỏi em chứ!', 'Ối giời, chuyện này dài lắm!', 'Con bé nhà bên xinh lắm!'],
          tease: ['Ơ kìa, em đang hỏi nó mà!', 'Cứ để nó nói đã nào!', 'Lại lạc đề rồi đấy!'], wrong: ['Ơ, hỏi em chi vậy?', 'Em chịu, em không rành!'], gift: 'Chê ít hả con?' },
      ],
      kid: ['Dạ… dạ…', 'Dạ… cũng tàm tạm ạ…', 'Dạ con… chưa ạ…', 'Dạ… con ăn miếng giò đã ạ…'],
      final: { asker: 'banoi', text: 'Ăn no chưa con?', yes: 'Dạ, con no rồi bà ạ.', no: 'Cái đứa này… bà hỏi thật mà!', moral: 'Có những câu hỏi không cần né.' },
      levels: [
        { name: 'Cơm tất niên', teach: 'color', lessons: true, need: 280, travel: 3.6, gap: [1.5, 1.0], max: 3,
          story: 'Bác với cô mải bàn chuyện nhà đất. Bạn gắp vội được miếng giò.' },
        { name: 'Sáng mùng một', teach: 'gift', need: 480, travel: 3.1, gap: [1.15, 0.75], max: 4, gift: 6,
          story: 'Bà kể chuyện ngày xưa, cả nhà xúm lại nghe. Bạn ăn được nửa bát.' },
        { name: 'Tối mùng một', teach: 'swap', need: 620, travel: 2.9, gap: [1.0, 0.68], max: 4, gift: 8, swaps: { mode: 'pair', at: [0.34, 0.68] },
          story: 'Không ai còn nhớ là chưa hỏi xong bạn. Bạn ăn nốt bát cơm.' },
      ] },
    { id: 'cuoi', name: 'Ăn cưới', where: 'Đám cưới thằng bạn thân', gift: 'bat', giftName: 'MIẾNG NGON', you: 'cháu',
      cast: [
        { id: 'chubay', name: 'Chú Bảy', fam: 'xu', label: 'tính tiền',
          qs: ['Mừng bao nhiêu thế?', 'Một mâm mấy triệu nhỉ?', 'Phong bì dày không?', 'Cưới này có lãi không?', 'Lương đủ cưới vợ chưa?', 'Đi xe gì tới đấy?'],
          right: ['Để chú bấm máy tính!', 'Lãi lỗ chú tính trong đầu!', 'Mâm này chú đoán ba triệu!', 'Phong bì phải hỏi chú!', 'Sáu mươi mâm, nhân lên xem!'],
          tease: ['Tôi hỏi nó cơ mà!', 'Ai cho chen ngang thế?', 'Thôi thì nghe vậy!'], wrong: ['Cái đó không tính ra tiền!', 'Chú chỉ biết cộng trừ thôi!'], gift: 'Chú gắp cho mà chê à?' },
        { id: 'disau', name: 'Dì Sáu', fam: 'tim', label: 'mai mối',
          qs: ['Bao giờ tới lượt cháu?', 'Đi một mình à?', 'Bắt được hoa cưới chưa?', 'Thích cô phù dâu không?', 'Ế thật đấy à?', 'Năm sau cưới nhé?'],
          right: ['Để dì mai mối cho!', 'Dì có sẵn ba đám đây!', 'Cháu gái dì ngoan lắm!', 'Đưa số điện thoại đây dì!', 'Dì mát tay lắm đấy!'],
          tease: ['Ông này, để tôi hỏi nó!', 'Cứ nhao nhao cả lên!', 'Tôi hỏi trước cơ mà!'], wrong: ['Dì chỉ rành mai mối thôi!', 'Hỏi dì làm chi chuyện đó?'], gift: 'Dì gắp cho mà chê à?' },
        { id: 'bactam', name: 'Bác Tám', fam: 'ly', label: 'nhậu nhẹt',
          qs: ['Dô đi chứ cháu!', 'Uống được mấy chai?', 'Sao không cạn ly?', 'Tửu lượng khá không?', 'Trăm phần trăm nhé?', 'Lát đi tăng hai không?'],
          right: ['Một, hai, ba, dô!', 'Bàn này để bác tiếp!', 'Rượu vào lời mới ra!', 'Cạn ly mừng cô dâu!', 'Bác uống thay cả họ!'],
          tease: ['Ơ, bác mời cháu nó mà!', 'Lại giành nói với bác!', 'Thế thì phạt một ly!'], wrong: ['Bác chỉ biết dô thôi!', 'Chuyện đó để mai tỉnh đã!'], gift: 'Miếng ngon mà cũng né?' },
      ],
      kid: ['Dạ… cháu đi một mình ạ…', 'Dạ… cháu xin phép…', 'Dạ… cháu uống kém ạ…'],
      final: { asker: 'disau', text: 'Hôm nay vui không cháu?', yes: 'Dạ, vui lắm dì ạ.', no: 'Ơ, dì hỏi thật lòng mà!', moral: 'Người ta hỏi nhiều vì quý mình.' },
      levels: [
        { name: 'Bàn số bảy', teach: 'cast', lessons: true, need: 420, travel: 3.1, gap: [1.1, 0.7], max: 5, gift: 7,
          story: 'Chú Bảy đang tính xem đám này lãi bao nhiêu. Không ai nhìn bạn nữa.' },
        { name: 'À mà…', teach: 'flip', need: 560, travel: 3.2, gap: [1.1, 0.75], max: 4, flip: 0.4,
          story: 'Dì Sáu đổi ý ba lần trong một câu. May mà bạn kịp nghe hết.' },
        { name: 'Đi chúc rượu', teach: 'swap', need: 700, travel: 2.9, gap: [1.0, 0.66], max: 5, flip: 0.25, gift: 8, swaps: { mode: 'pair', at: [0.3, 0.62] },
          story: 'Cả bàn đứng dậy đi chúc rượu. Bạn ở lại với đĩa gà.' },
      ] },
    { id: 'lop', name: 'Họp lớp', where: 'Mười năm ra trường', gift: 'bat', giftName: 'MIẾNG NGON', you: 'mày',
      cast: [
        { id: 'quan', name: 'Quân', fam: 'xu', label: 'thành đạt',
          qs: ['Giờ làm ở đâu rồi?', 'Lương mấy chục củ?', 'Lên sếp chưa?', 'Mua ô tô chưa?', 'Đi mấy nước rồi?', 'Có nhà riêng chưa?'],
          right: ['Công ty tao vừa lên sàn!', 'Xe tao đỗ ngay ngoài kia!', 'Để tao phát danh thiếp!', 'Tuần sau tao bay Singapore!', 'Tao vừa chốt lô đất!'],
          tease: ['Tao hỏi nó chứ hỏi mày à?', 'Lại khoe rồi kìa!', 'Biết rồi, nói mãi!'], wrong: ['Cái đó tao không kinh doanh!', 'Tao chỉ rành tiền thôi!'], gift: 'Tao gắp cho mà chê?' },
        { id: 'cohanh', name: 'Cô Hạnh', fam: 'sach', label: 'chuyện đi học',
          qs: ['Còn nhớ bị ghi sổ không?', 'Hồi đó hay trốn tiết hả?', 'Ai chép bài của em?', 'Điểm Toán hồi đó mấy?', 'Còn thuộc bài thơ không?', 'Ai vẽ bậy lên bàn?'],
          right: ['Cô còn giữ sổ đầu bài đây!', 'Lớp mình xưa nghịch lắm!', 'Để cô đọc tên từng đứa!', 'Cô nhớ hết, không sót ai!', 'Bàn cuối là quậy nhất!'],
          tease: ['Các em trật tự nào!', 'Cô đang hỏi bạn ấy mà!', 'Lại nói leo rồi!'], wrong: ['Chuyện đó cô không dạy!', 'Cô chỉ nhớ chuyện lớp thôi!'], gift: 'Cô gắp cho mà em né à?' },
        { id: 'hoa', name: 'Hoa', fam: 'tim', label: 'chuyện tình lớp',
          qs: ['Vợ con gì chưa?', 'Còn nhớ con Lan không?', 'Hồi đó thích ai?', 'Vẫn một mình à?', 'Thư tình đâu rồi?', 'Crush cũ ngồi kia kìa!'],
          right: ['Chuyện tình lớp mình tớ rành!', 'Tớ nhớ hết ai thích ai!', 'Để tớ ghép đôi lại nhé!', 'Hồi đó có sáu cặp cơ!', 'Thư tình tớ vẫn giữ đây!'],
          tease: ['Ơ, tớ đang hỏi nó mà!', 'Cứ để nó khai đã!', 'Lại chuyện cũ rích!'], wrong: ['Tớ chỉ rành chuyện yêu thôi!', 'Hỏi tớ chi chuyện ấy?'], gift: 'Tớ gắp cho mà chê à?' },
        { id: 'tung', name: 'Tùng', fam: 'ly', label: 'bia bọt',
          qs: ['Uống đi mày!', 'Sao ly còn đầy thế?', 'Hát một bài đi!', 'Lát đi karaoke nhé?', 'Không say không về nhé?', 'Cụng cái nào!'],
          right: ['Anh em mình dô cái đã!', 'Bia này tao bao hết!', 'Để tao hát mở màn!', 'Một, hai, ba, uống!', 'Tao chưa say, tao thề!'],
          tease: ['Tao mời nó cơ mà!', 'Thế mày uống thay nó nhé!', 'Phạt, phạt, phạt!'], wrong: ['Tao chỉ biết nhậu thôi!', 'Hỏi khó thế, uống đã!'], gift: 'Mồi ngon mà mày né à?' },
      ],
      kid: ['Ờ… tao cũng thường thôi…', 'Ờ thì… vẫn vậy…', 'Thôi, tao xin…'],
      final: { asker: 'cohanh', text: 'Em sống có vui không?', yes: 'Dạ, em vẫn ổn cô ạ.', no: 'Em vẫn hay lảng như xưa!', moral: 'Có người hỏi không phải để so sánh.' },
      levels: [
        { name: 'Gặp lại lớp cũ', teach: 'four', lessons: true, need: 480, travel: 3.3, gap: [1.2, 0.8], max: 4,
          story: 'Quân phát hết một hộp danh thiếp. Bạn nhận ba cái.' },
        { name: 'Phòng karaoke', teach: 'plain', dark: true, lessons: 1, need: 520, travel: 3.4, gap: [1.25, 0.85], max: 4, plain: 1,
          story: 'Tùng hát tới bài thứ tư. Không ai nghe, nhưng cũng không ai hỏi bạn.' },
        { name: 'Chụp ảnh kỷ yếu', teach: 'rotate', need: 720, travel: 3.0, gap: [1.0, 0.7], max: 5, gift: 8, plain: 0.25, swaps: { mode: 'rotate', at: [0.3, 0.62] },
          story: 'Cả lớp chen nhau vào khung hình. Bạn đứng hàng sau cho đỡ bị hỏi.' },
      ] },
    { id: 'ramat', name: 'Ra mắt', where: 'Lần đầu về nhà người yêu', gift: 'bat', giftName: 'MIẾNG NGON', you: 'cháu',
      cast: [
        { id: 'bactrai', name: 'Bác trai', fam: 'xu', label: 'sự nghiệp',
          qs: ['Cháu làm nghề gì?', 'Lương tháng bao nhiêu?', 'Có nhà riêng chưa?', 'Đi làm bằng xe gì?', 'Tiết kiệm được mấy?', 'Định bao giờ mua nhà?'],
          right: ['Đàn ông phải có sự nghiệp!', 'Hồi bác đi bộ đội ấy à…', 'Nhà này một tay bác dựng!', 'Kinh tế phải vững đã!', 'Bác ba mươi tuổi đã có nhà!'],
          tease: ['Bác đang hỏi nó cơ mà!', 'Để cho nó trả lời!', 'Cả nhà để tôi hỏi nào!'], wrong: ['Tôi không rành chuyện đó!', 'Hỏi lạc đề rồi cháu ạ!'], gift: 'Bác gắp cho mà chê?' },
        { id: 'ongnoi', name: 'Ông nội', fam: 'sach', label: 'gia phả, học hành',
          qs: ['Quê cháu ở đâu?', 'Bố mẹ làm nghề gì?', 'Học trường nào ra?', 'Tuổi con gì thế?', 'Nhà có mấy anh em?', 'Biết đánh cờ không?'],
          right: ['Để ông giở gia phả ra!', 'Tuổi này hợp tuổi này…', 'Họ nhà ông mười ba đời!', 'Ông xem tướng không sai đâu!', 'Ngày xưa ông đỗ đầu huyện!'],
          tease: ['Trật tự, để ông hỏi!', 'Lũ trẻ giờ nhanh mồm thật!', 'Ông chưa hỏi xong cơ mà!'], wrong: ['Ông lẫn rồi, đừng hỏi ông!', 'Cái đó sách không ghi!'], gift: 'Ông gắp cho mà từ chối?' },
        { id: 'bacgai', name: 'Bác gái', fam: 'bat', label: 'bếp núc',
          qs: ['Cháu biết nấu cơm không?', 'Ăn được mắm tôm không?', 'Rửa bát có sạch không?', 'Thích ăn món gì?', 'Sao ăn ít thế cháu?', 'Biết làm nem không?'],
          right: ['Vào bếp phải hỏi bác!', 'Để bác gắp thêm cho!', 'Canh này bác ninh ba tiếng!', 'Con gái bác khéo y bác!', 'Nem này bác cuốn từ sáng!'],
          tease: ['Để tôi hỏi cho ra nhẽ!', 'Cứ tranh phần tôi!', 'Thôi được, mời nói!'], wrong: ['Bác chỉ rành bếp núc thôi!', 'Cái đó bác chịu!'], gift: 'Bác gắp cho mà không ăn?' },
        { id: 'emna', name: 'Em Na', fam: 'tim', label: 'chuyện yêu đương',
          qs: ['Anh yêu chị em vì gì?', 'Ai tỏ tình trước thế?', 'Hôn nhau chưa đấy?', 'Người yêu cũ mấy người?', 'Có hay ghen không?', 'Bao giờ cưới chị em?'],
          right: ['Chuyện anh chị em biết hết!', 'Em đọc trộm tin nhắn rồi!', 'Để em kể vụ tỏ tình!', 'Chị em khóc ba lần đấy!', 'Ảnh hai người em có cả!'],
          tease: ['Em đang hỏi anh ấy mà!', 'Người lớn cứ ngắt lời!', 'Kệ, lát em hỏi tiếp!'], wrong: ['Em còn bé, em không biết!', 'Hỏi em chi chuyện ấy?'], gift: 'Em gắp cho mà anh né?' },
      ],
      kid: ['Dạ… cháu… dạ…', 'Dạ… cũng tạm ạ…', 'Dạ… cháu uống nước đã ạ…'],
      final: { asker: 'bacgai', text: 'Cháu có thương nó không?', yes: 'Dạ, cháu thương thật lòng ạ.', no: 'Câu này mà cũng lảng à?', moral: 'Câu quan trọng nhất thì đừng bẻ lái.' },
      levels: [
        { name: 'Chào cả nhà', teach: 'cast', lessons: true, need: 520, travel: 3.1, gap: [1.1, 0.72], max: 5, gift: 7,
          story: 'Ông nội giở gia phả tới đời thứ bảy. Bạn được ngồi yên mười phút.' },
        { name: 'Mâm cơm ra mắt', teach: 'mix', need: 700, travel: 3.0, gap: [1.0, 0.68], max: 5, gift: 8, flip: 0.3, plain: 0.25,
          story: 'Bác gái gắp cho bạn miếng thứ sáu. Bác trai gật gù.' },
        { name: 'Ngồi uống trà', teach: 'rotate', need: 820, travel: 2.8, gap: [0.95, 0.62], max: 5, gift: 7, flip: 0.25, plain: 0.25, swaps: { mode: 'rotate', at: [0.4, 0.75] },
          story: 'Em Na kể hết vụ tỏ tình. Bạn đỏ mặt, nhưng cả nhà cười.' },
      ] },
    { id: 'cty', name: 'Tất niên công ty', where: 'Tiệc cuối năm', gift: 'lixi', giftName: 'PHONG BÌ THƯỞNG', you: 'em',
      cast: [
        { id: 'chithu', name: 'Chị Thu', fam: 'xu', label: 'sổ sách, tiền nong',
          qs: ['Hóa đơn tháng trước đâu?', 'Thưởng Tết tiêu gì em?', 'Tạm ứng hoàn chưa?', 'Lương đủ sống không?', 'Quỹ phòng đóng chưa?', 'Có vay nợ gì không?'],
          right: ['Số má cứ để chị!', 'Chị nhớ từng tờ hóa đơn!', 'Quyết toán là nghề của chị!', 'Thưởng Tết chị tính xong rồi!', 'Thiếu một nghìn chị cũng biết!'],
          tease: ['Chị hỏi nó chứ hỏi ai!', 'Lại chen vào sổ sách!', 'Thiếu chứng từ đấy nhé!'], wrong: ['Cái đó không có hóa đơn!', 'Chị chỉ rành con số thôi!'], gift: 'Thưởng mà cũng né à?' },
        { id: 'sep', name: 'Sếp Tổng', fam: 'sach', label: 'công việc',
          qs: ['Deadline xong chưa em?', 'Báo cáo đâu rồi?', 'KPI quý này đạt không?', 'Mai họp sớm được không?', 'Tết trực được không em?', 'Slide sửa chưa thế?'],
          right: ['Để anh nói về tầm nhìn!', 'Năm sau tăng trưởng gấp đôi!', 'Tinh thần là quan trọng nhất!', 'Anh phát biểu vài lời nhé!', 'Chúng ta là một gia đình!'],
          tease: ['Anh đang hỏi em nó mà!', 'Ai cho ngắt lời sếp?', 'Thôi, ghi vào biên bản!'], wrong: ['Việc đó không trong KPI!', 'Cái này em hỏi phòng khác!'], gift: 'Phong bì thưởng mà chê à?' },
        { id: 'chihang', name: 'Chị Hằng', fam: 'tim', label: 'hóng chuyện tình',
          qs: ['Có bồ chưa em?', 'Thích ai trong phòng?', 'Sao chưa chịu cưới?', 'Chị mai mối cho nhé?', 'Tin nhắn của ai đấy?', 'Valentine đi với ai?'],
          right: ['Chuyện này chị nắm rõ nhất!', 'Chị có hẳn danh sách đây!', 'Phòng bên có đứa hợp lắm!', 'Để chị lập nhóm chat!', 'Tin này chị mới hóng được!'],
          tease: ['Chị đang hỏi nó mà!', 'Đang hay lại ngắt!', 'Lát chị hỏi riêng nhé!'], wrong: ['Chị chỉ hóng chuyện tình thôi!', 'Cái đó chị không buôn!'], gift: 'Thưởng mà em chê à?' },
        { id: 'anhdung', name: 'Anh Dũng', fam: 'ly', label: 'khoản dô',
          qs: ['Dô đi em ơi!', 'Uống vì tập thể nào!', 'Lát tăng hai chứ?', 'Hát một bài đi em!', 'Không say không về nhé?', 'Ly này mời sếp chưa?'],
          right: ['Bàn này để anh cân!', 'Anh uống thay cả phòng!', 'Một, hai, ba, dô!', 'Để anh bấm bài tủ!', 'Tửu lượng anh là KPI!'],
          tease: ['Anh mời em nó cơ mà!', 'Giành mic của anh à?', 'Thế phạt ba ly nhé!'], wrong: ['Anh chỉ lo khoản dô thôi!', 'Tỉnh rồi anh trả lời sau!'], gift: 'Phong bì mà em né à?' },
      ],
      kid: ['Dạ… em đang làm ạ…', 'Dạ… em xin phép…', 'Dạ… sắp xong rồi ạ…'],
      final: { asker: 'sep', text: 'Năm qua em vất vả không?', yes: 'Dạ, cũng vất nhưng vui ạ.', no: 'Hỏi thăm thật mà cũng né!', moral: 'Đôi khi sếp cũng chỉ hỏi thăm.' },
      levels: [
        { name: 'Khai tiệc', teach: 'cast', lessons: true, need: 600, travel: 2.9, gap: [1.0, 0.62], max: 6, gift: 7,
          story: 'Sếp phát biểu "vài lời" đã hai mươi phút. Bạn ăn xong món khai vị.' },
        { name: 'Sếp phát biểu', teach: 'mix', need: 800, travel: 2.8, gap: [0.9, 0.58], max: 6, gift: 7, flip: 0.35, plain: 0.35,
          story: 'Chị Hằng đã có tin mới để hóng. Không phải tin về bạn.' },
        { name: 'Tăng hai', teach: 'all', dark: true, need: 950, travel: 2.7, gap: [0.85, 0.52], max: 6, gift: 6, flip: 0.3, plain: 0.6, swaps: { mode: 'rotate', at: [0.25, 0.5, 0.75] },
          story: 'Anh Dũng ôm mic không buông. Cả phòng quên luôn cái deadline.' },
      ] },
  ];
  // Bảng tra phẳng
  const LEVELS = [], PERSON = {};
  CHAPTERS.forEach((ch, ci) => { ch.cast.forEach(p => { PERSON[p.id] = p; p.ch = ci; }); ch.levels.forEach((L, k) => { L.ch = ci; L.k = k; L.index = LEVELS.length; LEVELS.push(L); }); });

  function makeRng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const Core = { W, H, KID, SEATS, LAYOUT, FAMILY, CHAPTERS, LEVELS, PERSON, makeRng };
  Core.measure = (text, size) => text.length * size * 0.52; // trình duyệt thay bằng phép đo thật của canvas

  const V = (C, k) => C[k].value;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
  const seatPos = (r, pid) => SEATS[r.seats[pid]];
  const expertOf = (r, fam) => r.pids.find(p => PERSON[p].fam === fam);

  // li: số thứ tự màn (0..14). opts.final = true: câu hỏi thật lòng cuối chương của màn đó.
  function createRound(li, C, teas, opts) {
    const L = LEVELS[li], ch = CHAPTERS[L.ch], pids = ch.cast.map(p => p.id), lay = LAYOUT[pids.length], fin = !!(opts && opts.final);
    const seats = {}, busy = {}; pids.forEach((p, i) => { seats[p] = lay[i]; busy[p] = 0; });
    const r = {
      li, ch: L.ch, L, fin, pids, idx: li, t: 0, phase: 'play', meter: 0, need: fin ? Infinity : L.need, teas: teas == null ? V(C, 'hp') : teas, combo: 0, maxCombo: 0,
      bubbles: [], extra: [], busy, seats, swap: null, swapT: 0, swaps: 0,
      nextSpawn: 0.8, pauseUntil: 0, lastArrival: -9, spawnCount: 0, lastAsker: '', lastText: '', lessons: [], lesson: 0, nextId: 1,
      rights: 0, wrongs: 0, misses: 0, nears: 0, gifts: 0, flips: 0, final: null, ev: [],
    };
    if (fin) addBubble(r, C, { kind: 'final', asker: ch.final.asker, text: ch.final.text, travel: V(C, 'final_travel') });
    else if (L.lessons) { // câu tập: mỗi người một câu (hoặc chỉ một câu), người ngồi kế bên hỏi
      const n = L.lessons === true ? pids.length : L.lessons;
      for (let i = 0; i < n; i++) { const ex = pids[i], asker = pids[(i + 1) % pids.length]; r.lessons.push({ asker, fam: PERSON[ex].fam, text: PERSON[ex].qs[0], plain: !!L.plain }); }
    }
    return r;
  }

  function addBubble(r, C, o) {
    const from = seatPos(r, o.asker), d0 = dist(from, KID), ux = (KID.x - from.x) / d0, uy = (KID.y - from.y) / d0;
    const x = from.x + ux * 78, y = from.y + uy * 78, d = dist({ x, y }, KID), speed = d / o.travel;
    const wOf = t => Core.measure(t, 27) + (o.kind === 'final' ? 48 : 70);
    const b = {
      id: r.nextId++, kind: o.kind || 'q', fam: o.fam || '', asker: o.asker, text: o.text || '', guide: !!o.guide, plain: !!o.plain,
      flip: o.flip ? { fam: o.flip.fam, text: o.flip.text, at: o.travel * V(C, 'flip_at'), w: wOf(o.flip.text) } : null, flipped: false,
      x, y, vx: ux * speed, vy: uy * speed, state: 'fly', target: null, mult: 1, near: false, age: 0, dead: false,
      w: o.kind === 'gift' ? 62 : wOf(o.text || ''), h: o.kind === 'gift' ? 84 : 56,
    };
    r.bubbles.push(b);
    return b;
  }
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  function question(r, rng, asker, notFam) { // một câu hỏi về chủ đề mà người hỏi KHÔNG phải là người thích
    const fams = r.pids.filter(p => p !== asker).map(p => PERSON[p].fam).filter(f => f !== notFam);
    const fam = pick(rng, fams), qs = PERSON[expertOf(r, fam)].qs;
    let text; do { text = pick(rng, qs); } while (text === r.lastText);
    return { fam, text };
  }
  function spawn(r, C, rng, forcedAsker) {
    const L = r.L;
    const isGift = !forcedAsker && L.gift > 0 && (r.spawnCount + 1) % L.gift === 0;
    let asker = forcedAsker;
    if (!asker) { // người đang mải nói chuyện thì không hỏi
      let opts = r.pids.filter(p => r.busy[p] <= r.t); if (!opts.length) { r.nextSpawn = r.t + 0.1; return null; }
      if (opts.length > 1) opts = opts.filter(p => p !== r.lastAsker);
      asker = pick(rng, opts);
    }
    const travel = L.travel * (isGift ? V(C, 'lixi_slow') : 1);
    const arrive = r.t + travel * (1 - V(C, 'kid_r') / (dist(seatPos(r, asker), KID) - 78));
    if (arrive < r.lastArrival + V(C, 'min_arrive_gap')) { // không để hai câu tới nơi sát nhau: lùi lại một chút
      if (forcedAsker) r.extra.unshift({ at: r.t + 0.12, asker: forcedAsker }); else r.nextSpawn = r.t + 0.12;
      return null;
    }
    r.lastArrival = Math.max(r.lastArrival, arrive); r.spawnCount++; r.lastAsker = asker;
    if (isGift) return addBubble(r, C, { kind: 'gift', asker, travel });
    const q = question(r, rng, asker); r.lastText = q.text;
    const plain = !!L.plain && rng() < L.plain;
    let flip = null; if (L.flip && rng() < L.flip) { flip = question(r, rng, asker, q.fam); r.lastText = flip.text; } // câu hỏi "à mà…": giữa đường đổi sang chủ đề khác
    return addBubble(r, C, { kind: 'q', asker, fam: q.fam, text: q.text, travel, plain, flip });
  }

  // Hướng vuốt (dx, dy) trên câu hỏi b đang chỉ vào ai. Một người được tính theo HAI cách, lấy cách khớp hơn:
  // (1) hướng thật từ câu hỏi tới chỗ người đó, (2) hướng "trái / lên / phải" của chỗ ngồi (người chơi hay vuốt theo cách này).
  // Trả về id người khớp nhất nếu lệch dưới aim_assist, không thì null.
  function aim(r, b, dx, dy, C) {
    if (Math.hypot(dx, dy) < 1e-6) return null;
    const ang = Math.atan2(dy, dx); let best = null;
    for (const pid of r.pids) {
      const p = seatPos(r, pid), geo = Math.abs(wrap(ang - Math.atan2(p.y - b.y, p.x - b.x))), lay = Math.abs(wrap(ang - p.dir)), d = Math.min(geo, lay);
      if (d < V(C, 'aim_assist') && (!best || d < best.d - 1e-9 || (Math.abs(d - best.d) <= 1e-9 && geo < best.geo))) best = { pid, d, geo };
    }
    return best ? best.pid : null;
  }
  // Người chơi hất câu hỏi `id` theo hướng (dx, dy). Trả về { target, near } hoặc null nếu không hất được (hướng không chỉ vào ai).
  function fling(r, id, dx, dy, C) {
    const b = r.bubbles.find(o => o.id === id);
    if (!b || b.dead || (b.state !== 'fly' && b.state !== 'hold') || r.phase !== 'play') return null;
    const pid = aim(r, b, dx, dy, C); if (!pid) return null;
    b.near = !b.guide && b.kind === 'q' && dist(b, KID) < V(C, 'near_r');
    b.mult = b.near ? V(C, 'near_mult') : 1;
    const sp = V(C, 'fling_speed'), p = seatPos(r, pid), d = dist(p, b) || 1;
    b.target = pid; b.vx = (p.x - b.x) / d * sp; b.vy = (p.y - b.y) / d * sp; b.state = 'flung'; b.flip = null; // đã hất thì không đổi ý nữa
    r.ev.push({ type: 'fling', id: b.id, target: pid, near: b.near, x: b.x, y: b.y });
    return { target: pid, near: b.near };
  }

  function deliver(r, b, pid, C) {
    b.dead = true;
    if (b.kind === 'gift') { r.combo = 0; r.ev.push({ type: 'gift_back', person: pid }); return; }
    if (b.kind === 'final') { r.final = 'flicked'; r.phase = 'done'; r.ev.push({ type: 'final_flicked', person: pid }); return; }
    if (PERSON[pid].fam === b.fam) {
      const g = Math.round(V(C, 'gain') * b.mult * (1 + Math.min(r.combo, V(C, 'combo_cap')) * V(C, 'combo_step')));
      r.meter += g; r.combo++; r.maxCombo = Math.max(r.maxCombo, r.combo); r.rights++; if (b.near) r.nears++;
      if (b.guide) r.lesson++;
      else { const until = r.t + V(C, 'chat_time'); r.busy[pid] = until; r.busy[b.asker] = until; } // hai người quay sang nói chuyện với nhau
      r.ev.push({ type: 'right', person: pid, asker: b.asker, gain: g, near: b.near, combo: r.combo });
    } else {
      const lose = b.guide ? 0 : Math.min(r.meter, V(C, 'wrong_cost')); // hất nhầm: cả bàn cụt hứng, rôm rả tụt (để vuốt bừa không qua được màn)
      r.combo = 0; r.wrongs++; r.meter -= lose;
      r.ev.push({ type: 'wrong', person: pid, expert: expertOf(r, b.fam), lose });
      if (!b.guide) { r.busy[pid] = 0; r.extra.push({ at: r.t + V(C, 'wrong_delay'), asker: pid }); } // người bị hỏi nhầm quay ra hỏi thêm
    }
  }
  function arrive(r, b, C) { // câu hỏi tới chỗ bạn
    b.dead = true;
    if (b.kind === 'gift') {
      r.gifts++;
      if (r.teas < V(C, 'hp')) { r.teas++; r.ev.push({ type: 'gift_heal' }); } else { r.meter += V(C, 'lixi_bonus'); r.ev.push({ type: 'gift_bonus', gain: V(C, 'lixi_bonus') }); }
      return;
    }
    if (b.kind === 'final') { r.final = 'accepted'; r.phase = 'done'; r.ev.push({ type: 'final_accepted' }); return; }
    r.teas--; r.combo = 0; r.misses++;
    r.ev.push({ type: 'miss', text: b.text, asker: b.asker });
    r.bubbles.forEach(o => { if (o.kind === 'q') o.dead = true; }); // các câu khác tan, cho thở một nhịp
    r.extra.length = 0; r.pauseUntil = r.t + V(C, 'miss_pause'); r.nextSpawn = Math.max(r.nextSpawn, r.pauseUntil); r.lastArrival = r.pauseUntil;
    if (r.teas <= 0) { r.phase = 'out'; r.ev.push({ type: 'out' }); }
  }
  function doSwap(r, C) {
    const from = Object.assign({}, r.seats), lay = LAYOUT[r.pids.length], at = s => r.pids.find(p => r.seats[p] === s);
    if (r.L.swaps.mode === 'rotate') r.pids.forEach(p => { r.seats[p] = lay[(lay.indexOf(from[p]) + 1) % lay.length]; });      // cả bàn dịch một ghế
    else { const a = r.swaps % 2 === 0 ? at(lay[0]) : at(lay[1]), b = r.swaps % 2 === 0 ? at(lay[lay.length - 1]) : at(lay[0]); r.seats[a] = from[b]; r.seats[b] = from[a]; } // hai người đổi chỗ cho nhau
    r.swap = { from };
    r.phase = 'swap'; r.swapT = V(C, 'swap_time'); r.swaps++; r.bubbles.length = 0; r.extra.length = 0; r.lastArrival = -9; r.pids.forEach(p => { r.busy[p] = 0; });
    r.ev.push({ type: 'swap' });
  }

  function step(r, dt, C, rng) {
    r.ev.length = 0;
    if (r.phase === 'won' || r.phase === 'out' || r.phase === 'done') return r;
    r.t += dt;
    if (r.phase === 'swap') { r.swapT -= dt; if (r.swapT <= 0) { r.phase = 'play'; r.swap = null; r.nextSpawn = r.t + 0.5; } return r; }
    // (2) sinh câu hỏi
    if (!r.fin) {
      if (r.lesson < r.lessons.length) {
        if (!r.bubbles.length && r.t >= r.nextSpawn) { const q = r.lessons[r.lesson]; addBubble(r, C, { kind: 'q', asker: q.asker, fam: q.fam, text: q.text, travel: r.L.travel, guide: true, plain: q.plain }); r.nextSpawn = r.t + 0.5; }
      } else {
        if (r.extra.length && r.extra[0].at <= r.t) spawn(r, C, rng, r.extra.shift().asker);
        const flying = r.bubbles.filter(b => b.kind === 'q' && b.state !== 'flung').length;
        if (r.t >= r.nextSpawn && r.t >= r.pauseUntil && flying < r.L.max) {
          const f = Math.min(1, r.meter / r.need);
          const made = spawn(r, C, rng);
          if (made) r.nextSpawn = r.t + r.L.gap[0] + (r.L.gap[1] - r.L.gap[0]) * f; // càng rôm rả càng hỏi dồn
        }
      }
    }
    // (3)-(5) di chuyển, đổi ý, tới người nhận, tới chỗ bạn
    const kidR = V(C, 'kid_r');
    for (const b of r.bubbles) {
      if (b.dead) continue;
      b.age += dt;
      if (b.state === 'hold') continue;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.state === 'fly') {
        if (b.flip && b.age >= b.flip.at) { b.fam = b.flip.fam; b.text = b.flip.text; b.w = b.flip.w; b.flip = null; b.flipped = true; r.flips++; r.ev.push({ type: 'flip', id: b.id }); }
        if (b.guide && dist(b, KID) <= V(C, 'lesson_hold_r')) { b.state = 'hold'; b.vx = b.vy = 0; continue; }
        if (dist(b, KID) < kidR) { arrive(r, b, C); if (r.phase !== 'play') break; }
      } else if (dist(b, seatPos(r, b.target)) < 64) { deliver(r, b, b.target, C); if (r.phase !== 'play') break; }
    }
    r.bubbles = r.bubbles.filter(b => !b.dead);
    // (6) qua màn, đổi chỗ
    if (r.phase === 'play' && !r.fin) {
      if (r.meter >= r.need) { r.phase = 'won'; r.bubbles.length = 0; r.extra.length = 0; r.ev.push({ type: 'round_won' }); }
      else if (r.L.swaps && r.swaps < r.L.swaps.at.length && r.meter / r.need >= r.L.swaps.at[r.swaps]) doSwap(r, C);
    }
    return r;
  }
  // số hoa mai của một lần qua màn: không dính câu nào 3, dính một câu 2, còn lại 1
  const starsOf = r => r.misses === 0 ? 3 : r.misses === 1 ? 2 : 1;

  Core.createRound = createRound; Core.step = step; Core.fling = fling; Core.aim = aim; Core.seatPos = seatPos; Core.expertOf = expertOf; Core.starsOf = starsOf;
  root.NeLoiCore = Core;
  if (typeof module !== 'undefined') module.exports = Core;
})(typeof window !== 'undefined' ? window : globalThis);
