// LỜI THOẠI. Câu trong bong bóng ≤ 60 ký tự, câu trong Sổ Đuôi ≤ 70 ký tự. Không câu nào xuất hiện hai lần (tests/loi.test.mjs canh).
//
// GIỌNG
// Tép Riu xưng "tôi", gọi người chơi là "bạn": bé, chán đời, than suốt ngày nhưng chưa bao giờ xin thôi. Nghiêm túc với những chuyện vô lý.
// Bà Ốc Sên (chủ sạp, vẽ bằng anhCon('oc')) xưng "tôi", gọi Tép là "cậu": chậm nhất sông mà chợ nào cũng tới trước.
// Cóc Nhả Của xưng "cậu" (cậu ông Trời), gọi Tép là "cháu".
// Rải rác trong lời Tép có vài câu ngờ ngợ "có ai đang nhìn", "bàn tay ai": cài cho màn 9, đừng cắt.
//
// LẤY CÂU:  const mieng = taoMieng(Math.random);
//   mieng.noi('khit') · mieng.noi('bi_nuot', 'ech') · mieng.noi('ba_oc', 'chao') · mieng.noi('coc', 'nha') → câu, hoặc '' (lần này im cho đỡ nhàm)
//   mieng.noi('khit', null, true) → chắc chắn có câu.

export const LOI = {
  // vừa rơi vào bụng vật chủ (lần đầu trong đời thì nói MEO_MAN[vc].vao trước, từ chuyến sau nói mấy câu này)
  bi_nuot: {
    caco: ['Ơ. Bụng ai thế này?', 'Tôi đang hát dở mà.', 'Nuốt thì cũng phải hỏi nhau một câu chứ.', 'Ướt hết cả râu rồi.'],
    ech: ['Hai cái bụng trong một buổi sáng.', 'Vừa ra khỏi cá, vào ngay ếch. Đời.', 'Ở đây toàn mùi ruồi.', 'Hoá ra cái dây ấy là cái lưỡi.'],
    ran: ['Nhà gì mà toàn hành lang.', 'Ít ra cũng được nằm duỗi thẳng.', 'Đi từ sáng chưa thấy cuối bụng đâu.', 'Con này mà mua thắt lưng thì tốn lắm.'],
    cu: ['Tối om. Thôi, đỡ phải nhìn.', 'Nhắm mắt hay mở mắt cũng thế.', 'Ai vừa giẫm lên râu tôi đấy?', 'Cú thức đêm, tôi cũng mất ngủ theo.'],
    bo: ['Bốn cái dạ dày. Đi lạc như chơi.', 'Rơm êm thật. Nhưng sắp bị nhai lại.', 'Cái tường vừa nhích vào. Tôi thề.', 'Rộng đấy. Để xem được bao lâu.'],
    sau: ['Nằm trên sỏi, sáng dậy đau lưng lắm.', 'Hàm răng đẹp. Nhìn từ trong ra.', 'Khóc thế mà nuốt nhanh ra phết.', 'Ai xây nhà trong này mà lắm sỏi thế?'],
    cavoi: ['Cái bụng này phải đi bằng thuyền.', 'Gọi một tiếng, mai mới nghe vọng lại.', 'Nó chẳng biết là nó vừa nuốt tôi đâu.', 'Nhà mặt biển mà chẳng có cửa sổ nào.'],
    rong: ['Nóng. Ai nhóm bếp trong bụng thế?', 'Nằm bụng rồng. Nói ra cũng oai.', 'Cong mất hai sợi râu rồi.', 'Chắc con này là cuối rồi. Nhỉ?'],
    ban: ['À. Hoá ra là bạn.', 'Bụng bạn réo to hơn bụng bò đấy.', 'Người quen cả. Cho ra cửa trước nhé?', 'Tay bạn ở ngoài, sao tôi lại ở trong?'],
  },

  // ---- lúc nuốt ----
  khit: ['Nồi nào úp vung nấy.', 'Vừa như may đo.', 'Khít rịt. Muỗi cũng không chui lọt.', 'Nằm thế này khỏi cần đắp chăn.', 'Vừa in. Đừng ai thở mạnh.', 'Đến cái râu tôi cũng vừa chỗ.'],
  cang: ['Căng như trống hội.', 'Đừng ai chọc vào lúc này.', 'Hết chỗ rồi, đứa nào muộn thì về.', 'Thêm hạt gạo nữa là bung chỉ.', 'Gõ vào nghe bùng bùng này.'],
  long: ['Rộng thùng thình. Gió lùa lạnh cả lưng.', 'Như mặc trộm áo của bố.', 'Hơi tản đi đâu hết cả rồi.', 'Lăn ba vòng chưa chạm thành bụng.'],
  sau4: ['Bốn lớp bụng. Ấm hơn chăn bông.', 'Nghe được cả tiếng bụng của cái bụng.', 'Đứa ngoài cùng nhớ tắt đèn nhé.', 'Tôi bắt đầu quên đường ra rồi.', 'Bụng trong bụng trong bụng. Chóng mặt.'],
  sau6: ['Sáu lớp. Gọi cơm chắc tuần sau mới tới.', 'Tôi là nhân bánh. Cái bánh sáu lớp vỏ.', 'Ngoài kia đang ngày hay đêm?', 'Hét ở đây chỉ mình tôi nghe.', 'Sâu thế này giếng cũng phải chào thua.'],
  sau8: ['Tám lớp. Giun phải gọi tôi bằng cụ.', 'Đào thêm tí nữa là sang bụng nhà bên.', 'Nó ợ hôm nay, chắc mai tôi mới ra tới.', 'Bé nhất mà nằm sâu nhất. Vinh dự quá cơ.'],
  nha_ra: ['Nhả ra rồi. Hơi ướt tí.', 'Nuốt vào nhả ra, coi tôi là kẹo à?', 'Đổi ý à? Đổi thì đổi.', 'Coi như chưa có chuyện gì nhé.'],
  ty_huu: ['Vào thì được, ra thì đừng hỏi.', 'Nó ăn mà hơi lại chạy sang tôi.', 'Thần giữ của. Giữ luôn cả bạn tôi.', 'Đi nhé. Đi hẳn nhé.'],

  // ---- lúc ợ ----
  o_yeu: ['Ợ thế này muỗi nó cười cho.', 'Hắt hơi còn to hơn.', 'Có tiếng gì không? Không à.', 'Lấy hơi thì voi, ợ ra thì chuột.', 'Coi như tập dượt.', 'Thở dài mà cũng tính là ợ à?'],
  o_vua: ['Nghe cũng ra tấm ra món.', 'Cổ họng nó hé ra một tí rồi kìa.', 'Nó nấc rồi. Phát nữa đi.', 'Được đấy. Nhưng nó còn cố ngậm miệng.'],
  o_to: ['Xin lỗi cả làng.', 'Cái đó… là tôi á?', 'Râu tôi thẳng đuột luôn rồi.', 'Ai hỏi thì bảo là sấm.', 'Bé hạt tiêu. Các cụ nói cấm có sai.', 'Hàng xóm sang mắng bây giờ.'],
  ky_luc: ['Kỷ lục mới. Ghi vào kẻo mai quên.', 'Chưa bao giờ tôi ợ to đến thế.', 'Tổ tiên nhà tép mà nghe được chắc khóc.', 'To thế mà vẫn chưa ai xin chữ ký.'],
  hoa_rong: ['Vượt Vũ Môn ngay trong bụng. Nể thật.', 'Nó hoá rồng. Tôi vẫn là tép.', 'Hôm qua nó còn rủ tôi đi ăn rêu đấy.', 'Thành rồng rồi nhớ mặt nhau nhé.'],

  // ---- con rơi xuống ----
  voi_chuot: ['Đuôi chuột mà! Rõ ràng đuôi chuột!', 'Đầu voi đuôi chuột. Các cụ dặn rồi.', 'Con chuột này ăn gì mà lớn thế?', 'Từ nay tôi không tin cái đuôi nào nữa.', 'Voi ơi, nằm lui ra tí được không?'],
  huyen_thoai: ['Con này tôi tưởng chỉ có trong tranh.', 'Khoan, để tôi vuốt lại râu đã.', 'Huyền thoại mà cũng bị nuốt. An ủi ghê.', 'Về kể chắc chẳng đứa nào tin.'],
  duoi_vang: ['Khách quý tới nhà. Lót thêm rơm đi.', 'Vàng thật đấy. Để tôi cắn thử.', 'Sang thế này mà cũng bị nuốt à?', 'Nhà có khách, đứa nào nằm gọn vào.'],
  no_san: ['Kéo một được hai. Lãi.', 'Nó ăn trưa xong mới tới.', 'Khách tới chơi còn dắt thêm khách.', 'Trong bụng nó có đứa vẫy tay kìa.'],
  con_to: ['Rung cả bụng. Ai vừa tới thế?', 'Tránh ra, tránh ra, nó rơi kìa!', 'To thế này thì nằm chỗ nào?', 'Bóng nó trùm hết chỗ tôi rồi.'],
  cu_hong: ['Cù nữa đi, nó sắp cười rồi.', 'Khục khục. Đấy, đuôi mới ra kìa.', 'Cù nó thôi, đừng cù tôi.', 'Nó nhịn cười khổ lắm kìa.'],

  // ---- luật từng vật chủ ----
  luoi: ['Ếch lại ăn vặt kìa.', 'Lưỡi dài thì khổ hàng xóm.', 'Có thêm bạn. Đứa này rơi cắm đầu.', 'Nó đớp mà có thèm nhìn đâu.'],
  khep: ['Bụng bò vừa nhích vào một gang.', 'Tường sát mũi tôi rồi đây này.', 'Nhà mặt phố mà thành ngõ cụt.', 'Nó hóp bụng kìa. Sắp chụp ảnh à?'],
  soi: ['Lại sỏi. Rải nữa là thành sân chùa.', 'Hòn này tròn, gối đầu được.', 'Sỏi thì không than. Thích thật.', 'Nó nuốt sỏi, còn tôi thì nghe lạo xạo.'],
  troi: ['Trôi rồi. Nó còn vẫy tay chào.', 'Bụng rỗng thì nhẹ, nhẹ thì trôi.', 'Đến nhanh, đi cũng nhanh.', 'Có thực mới vực được đạo. Đói là trôi.'],
  nuong: ['Nó bảo y như đi xông hơi.', 'Da nâu bóng. Hợp phết.', 'Chín rồi, lười há mồm luôn.', 'Thơm quá. Tôi không nói gì nhé.'],
  gai: ['Kẹt cứng. Để tôi gãi họng nó cái.', 'Phụt! Đứa nào nằm gần cửa thì đi.', 'Chật quá nên có đứa xin về.', 'Gãi một cái, đỡ được một chỗ.'],
  bop: ['Bụng bò bóp một cái, bay mất một đứa.', 'Đứa ấy bay ngược lên họng rồi. Chào nhé.', 'May quá, không phải tôi.', 'Chật mà cứ cố chen. Đấy, thấy chưa.'],
  an_ot: ['Ai vừa cho nó ăn ớt thế? Cay xè.', 'Tham vảy thì chịu cay.', 'Mồ hôi tôi chảy thành suối rồi.', 'Cay thế này ợ ra chắc có khói.'],

  // ---- tình thế ----
  het_cho: ['Chật như nêm. Ai nuốt ai giúp cái.', 'Hết chỗ nằm, đứng cũng khó.', 'Đứa nào vừa thở vào tai tôi đấy?', 'Thêm đứa nữa là phải nằm trên trần.'],
  con2: ['Còn hai lượt. Đừng run tay.', 'Hai lượt. Tôi đếm hộ chứ không giục.', 'Hai cái đuôi nữa thôi, ngắm cho kỹ.', 'Sắp hết đuôi rồi, tính đi là vừa.'],
  de_yen: ['Cứ nghĩ đi. Tôi có bận gì đâu.', 'Cái đuôi kia nó vẫy mãi kìa.', 'Tôi chợp mắt tí, có gì gọi.', 'Sao cứ thấy như có ai đang nhìn mình.', 'Bàn tay ai mà to thế nhỉ?', 'Cái bụng này chắc cũng nằm trong bụng khác.', 'Im quá. Nghe rõ cả bụng nó réo.', 'Hay bạn cũng bị ai nuốt rồi?'],
  quay_lai: ['Ô. Tưởng bạn quên tôi rồi.', 'Vẫn cái bụng cũ. Tôi đi đâu được.', 'Bạn đi lâu quá, tôi đếm hết nếp nhăn rồi.', 'Vào đi. Bụng còn chỗ.', 'Ai đấy? À, bàn tay kéo đuôi.'],
  thua: ['Có hai lối ra. Tôi vừa đi lối kia.', 'Ra được là được. Nhỉ?', 'Tôi cần tắm. Tắm lâu.', 'Thất bại là mẹ, mà mẹ chưa chịu đẻ.', 'Lối này nhanh thật. Nhưng không vui.', 'Thôi, coi như đi đường tắt.'],
  lam_lai: ['Chưa tính. Làm lại nào.', 'Nãy là nháp. Giờ mới thật.', 'Trượt chân tí thôi. Lại nhé.', 'Không ai thấy đâu. Làm lại đi.'],

  // ---- chợ "ba giây tự do" ----
  ba_oc: {
    chao: ['Mua nhanh lên, nó há mồm chờ kìa.', 'Tôi bò từ hôm kia mới kịp tới đây.', 'Chợ họp ba giây. Giây của ốc thì dài.', 'Hàng mới nhặt, còn ướt nguyên.', 'Lại cậu à? Vẫn chưa thoát à?', 'Cõng cả sạp trên lưng, mua giúp cho nhẹ.'],
    mua: ['Khéo chọn đấy. Mua rồi cấm trả.', 'Nhẹ lưng tôi quá, cảm ơn cậu.', 'Để tôi gói lá sen cho.', 'Vảy này sáng đấy. Cá nào thế?'],
    thieu_vay: ['Thiếu vảy rồi. Cười duyên không tính.', 'Nợ ốc thì ốc nhớ lâu lắm đấy.', 'Kiếm thêm vảy rồi quay lại nhé.', 'Nhìn thôi thì tôi không lấy vảy.'],
    ban: ['Nửa giá thôi, ngậm qua rồi còn gì.', 'Cũ người mới ta. Để đấy tôi nhận.', 'Tiếc à? Tiếc thì giữ, tôi không ép.', 'Cầm vảy này. Đừng khoe là tôi dễ tính.'],
    doi_met: ['Đổi mẹt thôi, chứ ốc không lật mẹt.', 'Từ từ. Tôi xoay người mất nửa buổi.', 'Mẹt này vừa lòng chưa?', 'Bày ra dọn vào, mỏi cả sừng.'],
    tui_day: ['Túi năm món là đầy. Bán bớt đi đã.', 'Nhét nữa là rách túi đấy cậu.', 'Tép mà ôm lắm thế, tay đâu bơi?', 'Bỏ ra một món rồi tính tiếp.'],
    ot: ['Ăn ớt lấy vảy. Cay thì đừng trách ốc.', 'Quả này nhỏ thôi, nhỏ mới cay.', 'Vảy trả trước, cay tính sau.', 'Uống nước vào càng cay đấy.'],
    roi: ['Đi nhé. Tôi bò trước, gặp ở bụng sau.', 'Chậm mà chắc. Cậu thì chỉ được cái chậm.', 'Nhớ lối trên nhé. Lối trên!', 'Vào đi, nó mỏi mồm lắm rồi.'],
  },
  coc: {
    chao: ['Cậu ông Trời đây. Chọc nhẹ thôi cháu.', 'Bụng cậu toàn của quý. Chọc thử đi.', 'Cậu nghiến răng một cái là mưa đấy.', 'Có vảy thì chọc. Cậu không nói thách.'],
    nha: ['Phụt! Cầm lấy, còn ấm.', 'Ộp. Món này cậu ngậm từ mùa mưa.', 'Đấy. Lấy luôn hay chọc nữa?', 'Cũng được. Trong này còn món hay hơn.'],
    nha_quy: ['Ấy, của gia truyền! Cháu chọc sâu thế.', 'Món này cậu định để dành cưới vợ.', 'Nhả ra mà tiếc đứt cả ruột.', 'Chọc nữa là cậu không hứa gì đâu.'],
    nha_het: ['Cậu hết của rồi. Cầm lấy mà chạy.', 'Đáy bụng rồi đấy. Không còn gì đâu.', 'Đến cái này mà cháu cũng moi ra được.', 'Thôi, cậu xẹp lép rồi đây này.'],
    choc_tiep: ['Tham thì thâm. Cậu nhắc rồi nhé.', 'Nhét lại à? Gan đấy.', 'Cậu không chắc nhả ra được nữa đâu.', 'Rồi, cậu thở sâu cái đã. Chọc!'],
    nuot_mat: ['Ực. Thôi chết, trôi mất rồi.', 'Nuốt lại rồi. Xin lỗi, quen mồm.', 'Của vào bụng cóc, trời đòi cũng chịu.', 'Hết. Cậu ngậm miệng đây.'],
    lay: ['Biết dừng là khôn. Cầm đi cháu.', 'Nhanh tay đấy. Cậu đang định nuốt lại.', 'Cầm cho chắc, trơn lắm.', 'Ừ, lấy đi cho cậu ngủ.'],
  },

  // ---- Thế Bụng (câu đố), theo số sao ----
  the_bung: {
    0: ['Nó còn chẳng buồn nấc. Xếp lại xem.', 'Nằm thứ tự này đau lưng quá.', 'Nghĩ lại xem đứa nào nên vào trước.', 'Chưa ra. Tôi vẫn ngồi đây.'],
    1: ['Ra được rồi. Nhưng còn kiểu hay hơn.', 'Một sao. Đủ thở, chưa đủ khoe.', 'Lọt qua khe cửa. Tính là lọt.', 'Được cái ra. Mất cái đẹp.'],
    2: ['Hai sao. Vẫn còn cách khít hơn đấy.', 'Khéo rồi. Nhưng tôi biết bạn khéo hơn.', 'Còn hở một tí ở đâu đấy.', 'Đứa ngoài cùng khen, đứa trong cùng chê.'],
    3: ['Ba sao. Không ai lồng hơn được nữa.', 'Tôi nằm yên mà cũng thấy tự hào.', 'Xếp thế này đem bày tủ kính được.', 'Đẹp. Ợ ra mà tiếc.'],
  },
};

// Câu nào gặp quá nhiều thì chỉ thỉnh thoảng mới nói (số = phần những lần có nói). Loại không có tên ở đây thì lần nào cũng nói.
const IT_NOI = { khit: .3, cang: .4, long: .35, nha_ra: .5, luoi: .5, khep: .4, soi: .3, troi: .6, nuong: .35, bop: .7, cu_hong: .6, con_to: .5, no_san: .6 };
export function taoMieng(ngau) {
  const chong = {};                                                        // mỗi loại một chồng câu đã trộn, nói hết chồng mới trộn lại
  return {
    noi(loai, nhanh = null, chac = false) {
      const ds = nhanh === null ? LOI[loai] : LOI[loai]?.[nhanh];
      if (!Array.isArray(ds) || (!chac && ngau() > (IT_NOI[loai] ?? 1))) return '';
      const k = chong[loai + nhanh] = chong[loai + nhanh] || { con: [], cuoi: '' };
      if (!k.con.length) {
        k.con = ds.slice(); for (let i = k.con.length - 1; i > 0; i--) { const j = Math.floor(ngau() * (i + 1)); [k.con[i], k.con[j]] = [k.con[j], k.con[i]]; }
        if (k.con.length > 1 && k.con.at(-1) === k.cuoi) k.con.unshift(k.con.pop());   // đầu chồng mới không trùng câu vừa nói
      }
      return (k.cuoi = k.con.pop());
    },
  };
}

// ---------- TIẾNG Ợ TO CỠ NÀO ----------
// Mốc đặt quanh mục tiêu của chín vật chủ, nên cứ đi thêm một bụng là được nghe một bậc to hơn.
export const BAC_O = [
  { tu: 0, ten: 'Ợ con con', phu: 'Muỗi bay qua còn không thèm nghe.' },
  { tu: 60, ten: 'Ợ ra tiếng', phu: 'Có đứa quay lại nhìn.' },
  { tu: 250, ten: 'Ợ rung râu', phu: 'Râu ai nấy rung, trừ con ốc.' },
  { tu: 900, ten: 'Ợ bật nắp vung', phu: 'Nồi cơm nhà bên mất cái vung.' },
  { tu: 3000, ten: 'Ợ bay nón', phu: 'Cả chợ chạy đi nhặt nón.' },
  { tu: 12000, ten: 'Ợ tốc mái đình', phu: 'Các cụ ra xem có bão không.' },
  { tu: 40000, ten: 'Ợ lật thuyền', phu: 'Dân chài đòi bồi thường.' },
  { tu: 150000, ten: 'Ợ dậy sóng', phu: 'Ngoài khơi cấm tàu ra biển.' },
  { tu: 600000, ten: 'Ợ lở núi', phu: 'Thần núi đang dọn nhà.' },
  { tu: 2500000, ten: 'Ợ động trời', phu: 'Ngọc Hoàng hỏi: đứa nào?' },
];
export const bacO = diem => { let i = BAC_O.length - 1; while (i && diem < BAC_O[i].tu) i--; return i; };   // 0..9
export const tenO = diem => BAC_O[bacO(diem)].ten;

// ---------- CÁC MÀN HÌNH ----------
export const BIA = {
  khau_hieu: 'Có hai lối ra. Cố mà đi lối trên.',
  cau: ['Cá lớn nuốt cá bé. Bé nhất là tôi.', 'Bấm đi. Tôi chờ trong bụng.', 'Chín cái bụng. Tôi nằm trong cùng.', 'Ợ không xấu. Ợ bé mới xấu.', 'Nằm đây ấm. Nhưng tôi muốn về sông.'],
};
export const CHO_TAI = ['Đang nhồi cá vào bụng cá…', 'Đang treo đuôi lên cổ họng…', 'Đang dạy voi giấu đuôi…', 'Đang lau răng cho cá sấu…', 'Đang đếm kiến. Nhầm. Đếm lại…', 'Đang xin phép con rồng…', 'Đang chờ bà Ốc Sên bò tới…', 'Đang gỡ mèo ra khỏi cái lọ…', 'Đang hong khô con tép…', 'Đang tập cho cóc ngậm miệng…'];
// {ten} = tên vật chủ đang nhốt Tép
export const MAN_THUA = {
  tieu_de: 'Lối dưới', nut: 'Đi chuyến nữa',
  phu: ['Tép đã ra khỏi bụng {ten}. Bằng lối kia.', '{ten} không ợ. {ten} chỉ thở dài.', 'Bụng {ten} thắng. Tạm thời.', 'Thoát thì thoát rồi, đừng hỏi lối nào.', 'Bụng {ten} chật, lối dưới thì trơn.'],
};
export const MAN_THANG = {
  tieu_de: 'TỰ DO!', nut: 'Đi chuyến nữa', nut_khong_day: 'Nhảy xuống Không Đáy',
  phu: ['Chín cái bụng, một con tép.', 'Con bọ nước gửi lời chào.', 'Cảm ơn bàn tay kéo đuôi.', 'Bé nhất sông, ợ to nhất trời.'],
};

// ---------- SỔ ĐUÔI: mỗi loài một câu giới thiệu ----------
export const SO_DUOI = {
  tep: 'Bé nhất sông, lì nhất bụng. Tôi đấy.',
  nong: 'Đứt đuôi con nòng nọc thì thành ếch. Chưa đứt thì thành mồi.',
  kien: 'Kiến tha lâu cũng đầy tổ. Đi một con thì buồn thiu.',
  dom: 'Cái đèn lồng biết bay. Nằm càng sâu càng sáng.',
  muoi: 'Bé mà háu. Đứa nào nuốt nó là bị hút ngược.',
  trung: 'Chưa nở, chưa biết đời có gì chờ sẵn.',
  duoitl: 'Bỏ của chạy lấy người. Đây là của, người chạy rồi.',
  caro: 'Bữa nào cũng có mặt, lần nào cũng bị nuốt trước.',
  soi: 'Không hơi, không than, không trả lời.',
  cua: 'Ngang như cua. Nằm trong bụng vẫn kẹp.',
  oc: 'Cõng cả nhà trên lưng, đi chậm nhưng lúc nào cũng ở nhà.',
  tl: 'Kéo mạnh chỉ được cái đuôi. Nó tính cả rồi.',
  noc: 'Giận là phồng. Mà nó giận suốt ngày.',
  ech: 'Ếch ngồi đáy giếng. Giờ thì ngồi đáy bụng.',
  chuot: 'Chuột sa chĩnh gạo, và không muốn chia cho ai.',
  chep: 'Chờ ngày vượt Vũ Môn. Bụng càng nhiều lớp, cửa càng gần.',
  enh: 'Ăn một miếng phình một cỡ, mơ to bằng con bò.',
  coc: 'Con cóc là cậu ông Trời. Cậu cho thêm lượt đấy.',
  ran: 'Nuốt trước, nghĩ sau. Con to hơn nó cũng nuốt.',
  meo: 'Mèo là chất lỏng. Rót vào đâu cũng vừa.',
  ga: 'Cục ta cục tác. Nằm trong bụng sấu vẫn đẻ đều.',
  luon: 'Lủi như lươn. Ợ ra rồi, quay đi quay lại đã thấy nó.',
  cao: 'Cáo mượn oai hùm. Không có hùm thì mượn tạm voi.',
  nhong: 'Nói leo có nghề. Đứa nào to tiếng nhất là nó nhại.',
  lon: 'Ăn no lại nằm. Càng nằm hơi càng nồng.',
  cho: 'Thấy Tép là ngậm. Nó bảo đấy là cứu hộ.',
  khi: 'Thấy đứa trong bụng làm gì là làm theo y hệt.',
  bn: 'Cái túi biết bay. Nhét sáu đứa vẫn kêu đói.',
  bo: 'Nhai lại cho kỹ. Ăn một bữa tính hai bữa.',
  tran: 'Thích ôm. Ôm chặt quá nên hết bạn.',
  sau: 'Khóc xong mới ăn. Khóc cũng là để ăn.',
  ho: 'Một rừng không có hai hổ. Một bụng cũng thế.',
  voi: 'Đầu voi đuôi chuột. Giật nhầm một lần là nhớ cả đời.',
  cavoi: 'Há mồm ngáp thôi cũng trúng bữa trưa.',
  rong: 'Nghe nói hồi bé nó là cá chép.',
  tyhuu: 'Chỉ có vào, không có ra. Nhà giàu là phải thế.',
  oro: 'Đói quá nuốt luôn mình. Thấy cũng được.',
  thao: 'Ăn cả làng, nhưng bắt xếp hàng từ bé tới to.',
};
// Phụ đề bảo bối
export const PHU_DE_BB = {
  thuoc: 'Nào ai lấy thước mà đo lòng bò.',
  quan: 'Mặc từ mùng một Tết tới giờ chưa cởi.',
  aobo: 'Mặc vào là phải hóp bụng.',
  mam: 'Ăn cỗ đi trước, lội nước theo sau.',
  men: 'Để càng lâu càng bốc.',
  ga: 'Uống một ngụm, ợ ba ngày.',
  keo: 'The mát. Phát đầu bao giờ cũng thơm.',
  khan: 'Ợ xong nhớ lau mồm.',
  com: 'Mẹ nắm cho, to hơn cả đứa cầm.',
  phao: 'Nổi lềnh bềnh, khỏi tranh giường với ai.',
  ruot: 'Tưởng thừa, hoá ra lại thiếu.',
  long: 'Cù vào cổ họng, đến rồng cũng sặc.',
  gang: 'Kéo đuôi cả ngày không phồng tay.',
  den: 'Soi bụng nhà người ta hơi vô duyên. Cứ soi.',
  guong: 'Soi vào thấy hai con tép. Đỡ cô đơn.',
  thang: 'Trèo từ trong ra ngoài, hụt một bậc là ngã.',
  giapha: 'Họ hàng gặp nhau trong bụng, mừng lắm.',
  chay: 'Mỗi thứ một quả. Kỵ nhất là trùng.',
  vay: 'Của để dành. Tiêu là hết thiêng.',
  ong: 'Năng nhặt chặt bị.',
  chua: 'Một con làm chúa, cả họ được nhờ.',
  rang: 'Có răng khểnh thì ợ cũng duyên.',
  doi: 'Đói cho sạch, rỗng cho thơm.',
  cau: 'Thả câu trong cổ họng. Nghề này hiếm.',
  cat: 'Có công nằm chờ, có ngày ợ to.',
};
