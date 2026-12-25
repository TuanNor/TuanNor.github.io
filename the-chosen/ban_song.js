// NGƯỜI BẠN BÊN SÔNG: một người đi cùng cả đời, mỗi chặng gặp lại một lần.
// Muốn: thấy biển, vì cha ra khơi chưa về. Giấu: hồi trẻ đã tới con dốc cuối cùng, nghe thấy sóng rồi quay về, vì đã hứa xem cùng nhau.
// Viên sỏi: hai viên từ ngày hứa (C2), mỗi người một viên, gặp lại nhau ở C10. {song} = tên người bạn ấy.
// ke_neu / ra_neu: [[điều kiện, lời thay]], lấy dòng đầu tiên đúng.
var BAN_SONG = (() => {
  const ai = ['cha_me', 'anh_em', 'con', 'nguoi_yeu', 'ban', 'dong_doi', 'thay'];
  const EV = [
  { id: 'C7', st: 2, ten: 'Đôi giày ngoài cửa', req: { flags: ['ban_tu_nho'], song: 1 }, w: 2, wmod: {}, tag: [],
    ke: 'Nhà {song} có một đôi giày đàn ông đặt ngoài cửa, sáng nào cũng được lau sạch, dù trong nhà chỉ có hai mẹ con. Hôm nay tôi lỡ chân đá nó lăn xuống bậc. {Ay} nhặt lên, phủi bụi, đặt lại đúng chỗ cũ, mũi giày quay ra đường. “Để nó trông đường giùm,” {ay} nói. Cha {ay} ra biển từ hồi {ay} chưa biết đếm.',
    nhac: [['loi_hua_song', 'Giờ tôi mới hiểu vì sao hồi ấy chiều nào {ay} cũng đếm thuyền.']],
    ch: [
    { loai: 'thien', t: 'Hỏi {ay} về cha', p: { chan: 1, than: 1 }, ta: 6, set: ['biet_cha_ra_bien'], ra: 'Ông hay huýt sáo, đi giày to, và hứa sẽ mang về một vỏ ốc. Chỉ có ba điều, {ay} kể xong trong một hơi. Rồi {ay} hỏi tôi thấy ông có về không. Tôi bảo có. Đó là lần đầu tiên tôi mong một điều mình vừa nói là thật.' },
    { loai: 'ac', t: 'Nói thẳng là ông ấy chết rồi', p: { kieu: 1 }, ta: -6, g: 1, set: ['biet_cha_ra_bien'], ra: '“Chết rồi,” tôi nói, vì cả phố ai cũng biết. {Ay} gật đầu, như nghe tôi báo trời sắp mưa. Sáng hôm sau đi ngang, tôi thấy đôi giày vẫn ở đó, vẫn được lau sạch. Chỉ có {ay} là từ đấy ít kể chuyện với tôi.' },
    { loai: 'ngo_lo', t: 'Cúi xuống buộc lại dây giày của mình', nguong: ['YC', 18], ra: 'Tôi buộc dây giày rất lâu. {Ay} đợi tôi buộc xong rồi mới nói sang chuyện cá. Đi được một quãng, tôi ngoái lại. Hai mũi giày vẫn quay ra đường, như đang ngóng ai.' },
    { loai: 'nho', t: 'Nhờ cả nhà mời hai mẹ con sang ăn cơm', p: { than: 1 }, ta: 5, set: ['biet_cha_ra_bien'], ai: ['cha_me', 'anh_em'], nguong: ['GT', 13], ra: 'Nhà tôi dọn thừa một cái bát. Không ai nhắc, nhưng ai cũng thấy. Mẹ {ay} nhìn cái bát, nhẹ nhàng úp nó lại, rồi ăn rất ngon miệng. Lúc về, {ay} nắm tay tôi lắc lắc, và quên không nói cảm ơn.' }] },
  { id: 'C8', st: 3, ten: 'Muối trên gót giày', req: { flags: ['loi_hua_song'], noflags: ['ban_song_yeu'], song: 1 }, w: 3, wmod: {}, tag: [],
    ke: '{song} đi đâu mất hai mươi ngày, rồi hiện ra trước cửa nhà tôi với một giỏ trứng. {Ay} bảo đi thăm bà dì. Tôi chưa từng nghe {ay} có bà dì nào. Gót giày {ay} viền một lớp gì trắng trắng, khô và ráp. Nhân lúc {ay} quay đi, tôi quệt thử một ngón tay, đưa lên lưỡi. Mặn.',
    nhac: [['biet_cha_ra_bien', 'Đôi giày cũ ngoài cửa nhà {ay}, hôm nay tôi thấy nằm ở chân {ay}.'], ['loi_hua_song', 'Bên bờ sông năm ấy, chúng tôi đã hứa sẽ đi cùng nhau.']],
    ch: [
    { loai: 'thien', t: 'Hỏi: “Cậu ra biển rồi à?”', p: { chan: 1 }, ta: 5, set: ['nghi_da_di'], ra: '{Ay} im một lúc lâu rồi lắc đầu. “Chưa thấy,” {ay} nói. Tôi để ý là {ay} không nói “chưa đi”. Chúng tôi luộc trứng ăn. Quả cuối cùng {ay} bẻ đôi, nhường tôi nửa nhiều lòng đỏ, như người đang xin lỗi.' },
    { loai: 'ac', t: 'Trách {ay} đi mà không gọi mình', p: { kieu: 1 }, ta: -6, g: 1, set: ['nghi_da_di'], ra: 'Tôi bảo lời hứa của {ay} chẳng đáng một đồng. {Ay} không cãi. “Ừ, đáng lẽ phải gọi cậu,” {ay} nói, rồi đặt giỏ trứng xuống bậc cửa. Rất lâu về sau tôi mới nhớ ra: năm ấy {ay} đã gọi tôi hai lần. Cả hai lần tôi đều bận.' },
    { loai: 'ngo_lo', t: 'Khen trứng ngon, không hỏi gì', nguong: ['YC', 30], ra: '“Trứng nhà dì ngon nhỉ,” tôi nói. {Ay} nhìn tôi, biết là tôi biết, và ngồi nán lại rất lâu. Hình như {ay} đợi tôi hỏi. Tôi thì tưởng im lặng như thế là tử tế.' },
    { loai: 'nho', t: 'Nhờ người quen hỏi dò ngoài bến', p: { muu: 1 }, ta: 2, set: ['nghi_da_di', 'biet_con_doc'], ai, nguong: ['GT', 22], ra: 'Người quen của tôi hỏi khắp bến. Có một ông đánh xe chở muối nhớ ra: một người trẻ xin đi nhờ, tới chân con dốc cuối cùng thì xuống, đứng đó từ sáng tới trưa, rồi lại xin đi nhờ về. “Chỉ còn đúng một con dốc nữa thôi mà,” ông bảo, tới giờ vẫn chưa hiểu.' }] },
  { id: 'C9', st: 4, ten: 'Quãng đường ngắn dần', req: { flags: ['loi_hua_song'], noflags: ['ban_song_yeu', 'ban_song_mat', 'giu_loi_hua'], song: 1 }, w: 4, wmod: {}, tag: ['di_xa'],
    ke: '{song} ngã từ mái nhà hồi mùa đông, từ đó phải chống gậy. Chiều chiều chúng tôi vẫn đi dạo, hồi đầu ra tới tận bến, về sau chỉ tới gốc cây, rồi chỉ tới đầu ngõ. Hôm nay đi được nửa ngõ thì người ấy ngồi xuống bậc cửa nhà người ta, cười: “Biển mà ở ngay đây thì tiện nhỉ.” Người ấy nói như đùa. Bao nhiêu năm nay, lần nào người ấy cũng nói như đùa.',
    nhac: [['quen_loi_hua', 'Lá thư của người ấy vẫn nằm trong ngăn kéo nhà tôi.'], ['biet_con_doc', 'Tôi nhớ lời ông đánh xe chở muối, về con dốc cuối cùng.'], ['loi_hua_song', 'Hai vạch trên gốc cây vẫn còn, vỏ cây đã liền gần kín.']],
    ch: [
    { loai: 'thien', t: 'Sáng mai thuê xe, đưa người ấy ra biển', p: { chan: 1, lac: 1 }, ta: 8, g: -1, set: ['giu_loi_hua', 'xa_nha'], unset: ['quen_loi_hua'], gl: [[2, 4], ['t', 4]], ra: 'Tôi thuê một chiếc xe chở muối, lót rơm thật dày. Tới chân con dốc cuối cùng, người ấy bảo dừng, và nắm lấy tay tôi. “Đợi đã. Cho tôi nghe một lúc.” Chúng tôi ngồi nghe sóng, vai chạm vai, không ai nói câu nào. Rồi người ấy đưa cây gậy cho tôi cầm hộ, vịn vào tay tôi, và chúng tôi đi lên.' },
    { loai: 'ac', t: 'Bảo người ấy từng này tuổi rồi, đừng mơ nữa', p: { kieu: 1 }, ta: -6, g: 1, set: ['quen_loi_hua'], ra: '“Từng này tuổi rồi, mơ gì nữa,” tôi nói, và thấy mình nói đúng. Người ấy gật gù. Từ hôm đó người ấy không nhắc tới biển, cũng không đùa nữa. Chúng tôi vẫn đi dạo mỗi chiều, chỉ là chậm hơn, và ít khi có chuyện gì để nói.' },
    { loai: 'ngo_lo', t: 'Đỡ người ấy dậy, hẹn sang xuân', nguong: ['YC', 34], set: ['quen_loi_hua'], ra: '“Sang xuân nhé,” tôi nói, và đỡ người ấy dậy. “Ừ, sang xuân.” Người ấy nhẹ tới mức tôi giật mình. Chúng tôi cùng nhìn cái cây đầu ngõ, năm nào nó cũng ra lá trước tiên. Tôi không nhớ mình đã hẹn câu ấy bao nhiêu lần rồi.' },
    { loai: 'nho', t: 'Nhờ lũ trẻ trong xóm mang biển về đây', p: { lac: 1, than: 1 }, ta: 5, set: ['nghi_da_di'], ai, nguong: ['GT', 22], ra: 'Lũ trẻ hòa muối vào một chậu nước, đặt trước mặt người ấy, rồi thi nhau làm tiếng sóng. Có em làm cả tiếng chim. Người ấy nhúng hai bàn chân vào, nhắm mắt lại. “Đúng rồi,” người ấy bảo, “đúng là tiếng này.” Tôi ngồi bên cạnh, tự hỏi làm sao người ấy biết.' }] },
  { id: 'C10', st: 5, ten: 'Con dốc cuối cùng', req: { flags: ['loi_hua_song'], hoac: [{ noflags: ['ban_song_yeu'] }, { bonds: ['nguoi_yeu'] }] }, w: 4, wmod: {}, tag: [],
    ke: '{song} tới vào buổi chiều, ngồi xuống cạnh tôi, và đặt lên bàn một viên sỏi. Viên của tôi vẫn ở trong túi áo. Tôi đặt nó xuống bên cạnh. “Có chuyện này tôi chưa kể,” người ấy nói. “Hồi trẻ tôi đã ra tới đó rồi. Tới chân con dốc cuối cùng. Nghe thấy cả sóng. Mà tôi không lên.” Người ấy xoay viên sỏi cho hai viên chạm nhau. “Đã hứa là xem cùng nhau.”',
    ke_neu: [
      ['giu_loi_hua&ban_song_mat', 'Có người trẻ tuổi tới tìm tôi, tự xưng là cháu của {song}, tay cầm một viên sỏi bọc trong vải. Tôi đặt viên của mình xuống bên cạnh. Người cháu được dặn phải kể lại cho đủ: hôm chúng tôi đi biển là lần thứ hai của {song}. Lần thứ nhất đi một mình, hồi còn trẻ, tới chân con dốc cuối cùng, nghe thấy cả sóng, đứng từ sáng tới trưa, rồi quay về. Vì đã hứa là xem cùng nhau.'],
      ['giu_loi_hua&ban_song_yeu', 'Đêm ấy mưa, hai chúng tôi nằm nghe. {song} đặt vào lòng bàn tay tôi một viên sỏi, cạnh viên của tôi. “Hôm mình đi biển ấy,” người tôi thương nói, “là lần thứ hai của tôi.” Rồi kể về lần thứ nhất: hồi trẻ, một mình, tới chân con dốc cuối cùng, nghe thấy cả sóng, đứng từ sáng tới trưa, và quay về. Mưa thưa dần. “Đã hứa là xem cùng nhau.”'],
      ['ban_song_mat', 'Có người trẻ tuổi tới tìm tôi, tự xưng là cháu của {song}, tay cầm một viên sỏi bọc trong vải. Viên của tôi vẫn ở trong túi áo. Người cháu được dặn phải kể lại cho đủ: hồi trẻ, {song} từng đi nhờ xe muối ra biển. Tới chân con dốc cuối cùng, nghe thấy cả sóng, {song} đứng lại từ sáng tới trưa, rồi quay về. Vì đã hứa là xem cùng nhau.'],
      ['ban_song_yeu', 'Đêm ấy mưa, hai chúng tôi nằm nghe. {song} đặt vào lòng bàn tay tôi một viên sỏi. Viên của tôi vẫn ở trong túi áo, treo đầu giường. “Có chuyện này chưa kể,” người tôi thương nói. “Hồi trẻ, đã ra tới đó một lần rồi. Tới chân con dốc cuối cùng. Nghe thấy cả sóng. Mà không lên.” Mưa thưa dần. “Đã hứa là xem cùng nhau.”'],
      ['giu_loi_hua', '{song} tới vào buổi chiều, ngồi xuống cạnh tôi, và đặt lên bàn một viên sỏi. Tôi đặt viên của mình xuống bên cạnh. “Hôm mình đi biển ấy,” người ấy nói, “là lần thứ hai của tôi.” Rồi người ấy kể về lần thứ nhất: một mình, tới chân con dốc cuối cùng, nghe thấy cả sóng, đứng từ sáng tới trưa, và quay về. “Đã hứa là xem cùng nhau.”']],
    nhac: [['biet_con_doc', 'Vậy ra ông đánh xe chở muối năm ấy đã kể đúng.'], ['nghi_da_di', 'Tôi nhớ vị mặn trên đầu ngón tay mình, năm nào.'], ['quen_loi_hua', '“Biển có thật.” Lá thư đã nói rồi, mà tôi đọc không ra.'], ['loi_hua_song', 'Tôi nhớ bờ sông, mười bốn chiếc thuyền, và hai vạch trên gốc cây.']],
    ch: [
    { loai: 'thien', t: 'Xin lỗi vì đã để người ấy đợi', p: { than: 1, chan: 1 }, ta: 6, g: -1, ra: '“Xin lỗi,” tôi nói, “vì đã bắt cậu đợi.” Người ấy xua tay. “Đợi thì có sao. Cả đời tôi có người để mà đợi.” Chúng tôi đổi sỏi cho nhau. Viên của người ấy nằm trong tay tôi, còn ấm.',
      ra_neu: [['ban_song_mat', 'Tôi xin lỗi một viên sỏi. Người cháu quay mặt đi chỗ khác để tôi nói cho hết. Rồi tôi đặt hai viên cạnh nhau trên bậu cửa sổ, phía trông ra đường. Đêm ấy gió thổi từ hướng biển, hoặc là tôi muốn tin như vậy.']] },
    { loai: 'ac', t: 'Trách người ấy dại, có một con dốc mà không lên', p: { kieu: 1 }, ta: -4, g: 1, ra: '“Dại thế,” tôi nói, to hơn mình định. “Có mỗi một con dốc.” Tôi nói rất lâu về chuyện để phí cả một đời. Không ai cãi lại. Tôi nói mãi, tới khi nhận ra người mình đang mắng là ai.',
      ra_neu: [['giu_loi_hua', '“Dại thế,” tôi nói, to hơn mình định. “Đã tới tận đó rồi.” Tôi nói rất lâu về những năm lẽ ra hai chúng tôi đã có. Không ai cãi lại. Tôi nói mãi, tới khi nhận ra ai mới là người đã bắt người kia đợi.']] },
    { loai: 'ngo_lo', t: 'Cất hai viên sỏi đi, nói sang chuyện khác', nguong: ['YC', 34], ra: 'Tôi cất cả hai viên sỏi vào ngăn kéo, rồi hỏi chuyện mùa màng. Câu trả lời thì tôi không nghe. Khuya, tôi dậy mở ngăn kéo, ngồi lắc nhẹ cho hai viên sỏi chạm nhau. Nghe hơi giống tiếng sóng.' },
    { loai: 'nho', t: 'Nhờ lũ trẻ mang hai viên sỏi ra biển', p: { lac: 1, than: 1 }, ta: 5, g: -1, ai, nguong: ['GT', 20], ra: 'Lũ trẻ đi hai mươi ngày, về với khuôn mặt sạm nắng. Chúng đã đặt hai viên sỏi trên đỉnh con dốc cuối cùng, cạnh nhau, chỗ vừa nghe được vừa nhìn được. Cô bé nhỏ nhất khoe đếm được mười bốn chiếc thuyền. Tôi chưa từng kể cho cô bé nghe con số ấy.' }] }];
  EV.forEach(e => DL.EV.push(e));
  // C3 không còn tới khi hai người đã ra biển rồi
  const c3 = DL.EV.find(e => e.id === 'C3'); c3.req = Object.assign({}, c3.req, { noflags: (c3.req.noflags || []).concat('giu_loi_hua') });
  // mỗi chặng người bạn ấy có những chuyện này; chặng nào chưa gặp thì chuyện cuối chặng ưu tiên cho người ấy
  const CHANG = { 2: ['C6', 'C7'], 3: ['C8', 'C5'], 4: ['C9', 'C3', '405'], 5: ['C10'] }, HEN = { 2: .85, 3: .9, 4: .9, 5: .7 };
  // lời ở màn cuối đời
  const KET_SONG = [
    ['!loi_hua_song', '{song} chỉ hỏi tôi về biển đúng một lần. Hôm ấy tôi ném một hòn đá xuống nước.'],
    ['giu_loi_hua&ban_song_mat', 'Tôi tới biển muộn, trong túi có một viên sỏi. Tôi đếm thuyền cho cả hai.'],
    ['giu_loi_hua', 'Tôi và {song} đã đi hết con dốc cuối cùng, vai chạm vai. Biển có thật.'],
    ['phan_ban', 'Tôi từng phản {song} một lần. Vậy mà ở con dốc cuối cùng, vẫn có một chỗ để dành cho tôi.'],
    ['ban_song_mat', '{song} đợi ở chân con dốc cuối cùng. Còn tôi thì luôn có việc của ngày mai.'],
    ['ban_song_yeu', 'Chúng tôi ở bên nhau gần trọn đời, và biển vẫn cách đó một con dốc.'],
    ['ban_tu_nho', 'Viên sỏi vẫn nằm trong túi áo tôi. Con dốc vẫn ở đó.']];
  return { CHANG, HEN, KET_SONG };
})();
if (typeof module !== 'undefined') module.exports = BAN_SONG;
