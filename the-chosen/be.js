// NĂM NĂM ĐẦU ĐỜI. Ba cảnh lúc còn bế, chỉ có những việc một đứa bé làm được, rồi lớn lên tới năm tuổi.
// Lựa chọn: [câu bấm, chuyện xảy ra, chỉ số được cộng, câu người khác kể lại về sau]. {n} = người đang nuôi.
var BE = (function () {
  const nuoi = L => L.co.den_nuoi ? 'nữ tu trực đêm' : L.nha === 'bo_roi' ? 'người nhặt được tôi' : L.nha === 'mo_coi' ? 'người hàng xóm đang nuôi tôi' : 'người nhà';
  const DEM = {
    bo_roi: ['Có ai đó đặt tôi xuống, rất nhẹ, trong một cái giỏ lót rơm. Người ấy cởi áo ngoài đắp cho tôi, đứng lại một lúc lâu, rồi tiếng bước chân xa dần. Giờ thì chỉ còn gió, và cái áo thì vẫn còn ấm.', [
      ['Khóc thật to', 'Một ô cửa sáng đèn. Có người chạy ra, bế tôi lên.', 4, 'khóc tới khi có người nghe thấy'],
      ['Mút ngón tay', 'Tôi tự dỗ mình. Gần sáng thì {n} đi ngang, rồi dừng lại.', 2, 'tự dỗ mình tới sáng'],
      ['Nắm chặt mép áo', 'Lúc {n} bế tôi lên, phải gỡ mãi tôi mới chịu buông cái áo.', 5, 'nắm chặt một cái áo không chịu buông'],
      ['Mở mắt nhìn trời', 'Có một ngôi sao không nhấp nháy. Tôi nhìn nó tới khi {n} tới.', 1, 'nằm im nhìn một ngôi sao']]],
    den: ['Các nữ tu quấn tôi trong tấm vải trắng rồi đặt vào chiếc nôi cuối dãy, chiếc duy nhất còn trống. Căn phòng này dài lắm, và lúc nào cũng có một em bé đang khóc. Em này vừa nín thì em khác bắt đầu.', [
      ['Khóc theo cho có bạn', 'Cả phòng khóc theo. {N} bật cười, rồi bế từng em một.', 4, 'khóc theo cho có bạn'],
      ['Mút ngón tay', 'Tôi ngủ trước cả những em lớn hơn.', 2, 'tự dỗ mình ngủ'],
      ['Nắm chặt ngón tay của nữ tu', '{N} đành đứng cạnh nôi tới khi trời sáng.', 5, 'nắm chặt một ngón tay không chịu buông'],
      ['Nhìn ngọn nến trên tường', 'Ngọn nến rung mỗi lần có người đi qua. Tôi nhận ra điều đó.', 1, 'nằm im nhìn một ngọn nến']]],
    mo_coi: ['Tôi ra đời giữa một căn phòng đông người, vậy mà không ai cười. Họ chuyền tôi từ tay này sang tay khác, rất cẩn thận, và tránh nhìn về phía chiếc giường. Người đang bế tôi lúc này không phải là mẹ.', [
      ['Khóc thật to', 'Cả phòng như thở ra được. Có người bảo: ít nhất em bé còn khỏe.', 4, 'khóc thay cho cả căn phòng'],
      ['Mút ngón tay', 'Tôi nằm yên. {N} khen tôi ngoan, rồi quay mặt đi.', 2, 'nằm yên không quấy ai'],
      ['Nắm chặt ngón tay đang chìa ra', '{N} định đặt tôi xuống, rồi lại thôi.', 5, 'nắm chặt một ngón tay không chịu buông'],
      ['Mở mắt nhìn từng người', 'Tôi nhìn lần lượt từng khuôn mặt, như đang tìm ai.', 1, 'nhìn từng khuôn mặt như đang tìm ai']]],
    nha: ['Thế giới đầu tiên tôi biết là một tấm chăn ấm và rất nhiều tiếng cười. Mấy khuôn mặt cùng cúi xuống, cái nào cũng to và mờ, tranh nhau xem tôi giống ai. Rồi có một ngón tay chìa ra trước mặt tôi.', [
      ['Khóc thật to', 'Mọi người cùng cười. Tôi khóc to hơn nữa.', 4, 'khóc to tới mức hàng xóm sang hỏi thăm'],
      ['Mút ngón tay', 'Tôi tìm thấy ngón tay của mình, và thấy vậy là đủ.', 2, 'tự dỗ mình ngủ'],
      ['Nắm chặt ngón tay đang chìa ra', 'Ngón tay ấy định rút lại. Tôi không cho.', 5, 'nắm chặt một ngón tay không chịu buông'],
      ['Mở mắt nhìn', 'Tôi nhìn ánh nến nhảy trên trần tới lúc ngủ quên.', 1, 'nằm im nhìn ánh nến trên trần']]]
  };
  const DAY_NAM = ['Tôi tròn một tuổi. {N} đặt tôi xuống giữa sàn, bày quanh tôi mấy món đồ trong nhà, rồi lùi lại nín thở. Người ta tin rằng món đầu tiên một em bé chạm vào sẽ nói trước cả đời người ấy. Còn tôi thì chỉ thấy món nào cũng sáng bóng.', [
    ['Bò tới khúc củi to nhất', 'Tôi ôm nó bằng cả hai tay, và nhấc được một đầu.', 5, 'chọn khúc củi to nhất'],
    ['Đập đập lên cuốn sách', 'Tôi xé mất một trang. {N} bảo thế cũng là đọc.', 1, 'chọn cuốn sách, rồi xé một trang'],
    ['Cầm cái búa gỗ gõ xuống sàn', 'Tôi gõ đều tay, tới khi có người xin tôi thôi.', 3, 'chọn cái búa gỗ'],
    ['Cầm cái chuông, đưa cho người ngồi cạnh', 'Người ấy lắc chuông. Tôi cười, thế là ai cũng phải lắc một lượt.', 4, 'chọn cái chuông rồi đem cho'],
    ['Bỏ hết, bò ra phía cửa', '{N} bế tôi về chỗ cũ ba lần. Lần nào tôi cũng bò ra lại.', 2, 'bỏ hết đồ, bò ra phía cửa']]];
  const TIENG = ['Tôi hai tuổi, và vẫn chưa chịu nói. Hôm nay thì khác. Từ sáng tôi cứ mấp máy môi, nhăn mặt, rồi lại thôi. {N} bỏ dở việc đang làm, ngồi hẳn xuống sàn trước mặt tôi, và đợi.', [
    ['Gọi người đang bế mình', 'Chưa tròn tiếng, nhưng người ấy hiểu.', 4, 'biết gọi người đang bế mình'],
    ['“Không!”', 'Tôi nói lại lần nữa, to hơn, vì thấy nó có tác dụng.', 2, 'biết nói “Không!”'],
    ['Chỉ ra ngoài: “Gì?”', 'Từ hôm đó, mỗi ngày tôi hỏi câu ấy một trăm lần.', 1, 'hỏi “Gì?” cả ngày'],
    ['Nhại tiếng con chó ngoài sân', 'Giống tới mức con chó sủa lại.', 3, 'nhại được tiếng chó sủa'],
    ['Không nói gì, tụt xuống đất và chạy', 'Được bốn bước thì ngã. Tôi đứng dậy chạy tiếp.', 0, 'không nói gì, chỉ chạy']]];
  const TANG = {
    QT: ['Nhà nhiều phòng tới mức tôi từng lạc trong đó một buổi chiều.', [-3, 5, 0, 0, 0], 'có người đọc sách cho nghe từ sớm', 'việc gì cũng có người làm hộ'],
    TN: ['Tôi quen ngủ gật giữa tiếng đếm tiền và mùi vải mới.', [0, 0, -3, 0, 5], 'gặp khách lạ mỗi ngày', 'thiếu gì cũng có ngay'],
    TD: ['Tôi theo người lớn đi làm, ngồi trong một cái gùi.', [5, -3, 0, 0, 0], 'theo người lớn đi làm', 'nhà không có sách'],
    DD: ['Tôi biết im lặng đúng lúc trước khi biết nói tròn câu.', [0, -4, 5, 2, 0], 'quen chịu đói, chịu rét', 'nhà không có sách']
  };
  const NHA = {
    du: 'Tối nào cũng có người thổi tắt nến cho tôi.', mot: 'Trong nhà có một chiếc ghế không ai ngồi.',
    mo_coi: 'Người ta kể cho tôi nghe về cha mẹ, mỗi người kể một kiểu.', bo_roi: 'Người nhặt được tôi nuôi tôi qua năm mùa đông, rồi một sáng không dậy nữa.', den: 'Hai mươi em nhỏ ngủ chung một căn phòng dài, và ai cũng gọi các nữ tu là mẹ.'
  };
  const NUOC = { 'Elvar': 'Ngoài cửa sổ là lúa. Xa hơn lúa vẫn là lúa.', 'Tháp Bạc': 'Đêm nào đỉnh tháp cũng sáng, nên tôi chưa từng thấy đêm thật sự tối.', 'Solenne': 'Tôi tập đếm bằng những ngọn nến.', 'Varo': 'Tôi biết mặc cả trước khi biết buộc dây giày.', 'Đất Tro': 'Tôi cứ tưởng tro là tuyết, tới khi có người bảo ở nơi khác tuyết lạnh.' };
  // nhà chỉ có một người thì đêm đầu tiên cũng chỉ có một khuôn mặt
  const DEM_MOT = 'Thế giới đầu tiên tôi biết là một tấm chăn ấm và một giọng hát rất khẽ, sai nhịp. Một khuôn mặt cúi xuống, to và mờ, nhìn tôi thật lâu, như tìm xem tôi giống ai. Rồi có một ngón tay chìa ra trước mặt tôi.';
  const VUNG = { mo_da: 'Tôi quen ngủ giữa tiếng búa. Hôm nào mỏ nghỉ thì tôi lại thức.', rung_bien: 'Ngoài cửa sổ là cây. Xa hơn cây vẫn là cây.', cang_muoi: 'Ngoài cửa sổ là cột buồm. Tôi tập đếm bằng chúng, và hôm nào cũng ra một số khác.', kinh_do: 'Ngoài cửa sổ là mái nhà. Xa hơn mái nhà vẫn là mái nhà.' }; // Elvar không phải chỗ nào cũng có ruộng lúa
  const TOC = { 'Elf': [1, 'Elf vốn tinh ý', 0, 'Elf mảnh người'], 'Lùn': [2, 'người lùn vốn lì', 4, 'người lùn ít nói'], 'Thú nhân': [5, 'thú nhân vốn khỏe', 1, 'thú nhân không quen ngồi yên'], 'Ma tộc': [0, 'Ma tộc cứng cáp từ nhỏ', 2, 'Ma tộc dễ bị cám dỗ'] };
  const hoa = s => s.charAt(0).toUpperCase() + s.slice(1), thay = (s, L) => s.replace(/\{n\}/g, nuoi(L)).replace(/\{N\}/g, hoa(nuoi(L)));
  function canh(L, i) {
    const [ten, bo] = [['Đêm đầu tiên', L.nha === 'bo_roi' ? DEM.bo_roi : L.co.den_nuoi ? DEM.den : L.nha === 'mo_coi' ? DEM.mo_coi : DEM.nha], ['Ngày đầy năm', DAY_NAM], ['Tiếng nói đầu tiên', TIENG]][i];
    const mot = i === 0 && L.nha === 'mot' && bo === DEM.nha;
    return { ten, ke: thay(mot ? DEM_MOT : bo[0], L), ch: bo[1].map(c => ({ t: c[0], ra: thay(c[1], L), i: c[2], nho: c[3] })) };
  }
  const DUOC = 2; // lúc còn bế thì chỉ có được, chưa có gì để mất
  function chon(L, i, k) { const s = canh(L, i), c = s.ch[k]; L.them[c.i] += DUOC; L.beNho = (L.beNho || []).concat({ ten: s.ten, nho: c.nho, i: c.i, tuoi: i }); L.be = i + 1; return c.ra; }
  // lên năm: hoàn cảnh ngấm vào chỉ số. Trừ đều 1 điểm để tổng sức vẫn ngang bản cũ
  function lonLen(L) { const t = TANG[L.cls] || TANG.TD; L.be = 4; for (let j = 0; j < 5; j++) L.them[j] += t[1][j] - 1; L.them[5] += t[1][0] - 1; if (/bo_roi|mo_coi/.test(L.nha)) { L.them[2] += 3; L.them[4] -= 3; } }
  const keLon = L => [VUNG[L.vungSinh] || NUOC[L.nuocSinh], (TANG[L.cls] || TANG.TD)[0], L.co.den_nuoi ? NHA.den : NHA[L.nha]].filter(Boolean);
  function viSao(L, j) { // vì sao chỉ số j cao hay thấp
    const r = [], t = TANG[L.cls] || TANG.TD, q = TOC[L.nua], GQ = { suc_voc: 5, tri_nho: 1, kheo_tay: 3, an_noi: 4 }; if (GQ[L.gift] === j) r.push('trời cho');
    if (q && q[0] === j) r.push(q[1]); if (q && q[2] === j) r.push(q[3]); if (t[1][j] > 2) r.push(t[2]); if (t[1][j] < 0) r.push(t[3]); if (/bo_roi|mo_coi/.test(L.nha)) { if (j === 2) r.push('phải tự lo từ sớm'); if (j === 4) r.push('ít người trò chuyện'); }
    (L.beNho || []).forEach(b => { if (b.i === j) r.push(b.tuoi === 2 ? `hai tuổi: ${b.nho}` : `${b.tuoi ? 'một tuổi' : 'mới sinh'} đã ${b.nho}`); }); return r;
  }
  // tuổi nhỏ nhất (tính theo tuổi người) để gặp mỗi chuyện thời thơ ấu; thêm số thứ hai là tuổi lớn nhất
  const TUOI_SK = { 101: [5], 102: [5], 108: [5], 109: [5], 107: [5], E1: [5], E4: [5], T01: [5], C4: [5], 110: [7], 103: [7], 105: [7], 106: [7], C1: [7], B5: [7, 8], 104: [7], C2: [8], H1: [8], 111: [8] };
  // chuyện chỉ hợp vài tuổi thì nặng ký hơn khi tới đúng tuổi, để không bị hiếm đi
  const NANG = { B5: 3, C2: 3.5, H1: 3, 111: 4, 110: 2, C1: 1.4 };
  return { canh, chon, lonLen, keLon, viSao, TUOI_SK, NANG, SO: 3 };
})();
if (typeof module !== 'undefined') module.exports = BE;
