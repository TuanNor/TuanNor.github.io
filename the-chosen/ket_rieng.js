// CÁI KẾT KỂ ĐÚNG ĐỜI VỪA SỐNG. 48 lời kết giữ nguyên tên và ý; tệp này làm hai việc:
// 1. doan(L, k): một đoạn ngắn đứng trước lời kết, kể nghề, việc lớn nhất, và ai còn ở lại.
// 2. loi(L, k): lời kết, đã đổi những câu không khớp với đời này (quán chưa từng mở, thanh kiếm chưa từng cầm, người con không có).
var KET_RIENG = (function () {
  // [sống thiện, sống ác]
  const NGHE = {
    thay_thuoc: ['Tôi làm thầy thuốc. Có những người còn sống chỉ vì đêm ấy tôi chịu dậy mở cửa.', 'Tôi làm thầy thuốc, và biết rõ người ta sẵn lòng trả bao nhiêu khi đang sợ.'],
    phap_su: ['Tôi là pháp sư. Tôi học được nhiều câu thần chú, và dùng ít hơn nhiều.', 'Tôi là pháp sư. Tôi hay hỏi mình có làm được không, và ít khi hỏi có nên làm không.'],
    tho_ren: ['Tôi làm thợ rèn. Bản lề, lưỡi cày và móng ngựa của tôi còn dùng được lâu hơn tôi.', 'Tôi làm thợ rèn. Tôi chưa bao giờ hỏi người mua định dùng lưỡi dao vào việc gì.'],
    thuong_gia: ['Tôi đi buôn cả đời, và cố giữ cho cái cân được thẳng.', 'Tôi đi buôn cả đời. Nhìn ai, tôi cũng thấy món lời trước, rồi mới thấy con người.'],
    hiep_si: ['Tôi là kỵ sĩ. Tôi rút kiếm ít hơn người ta kể, và nhớ hết từng lần.', 'Tôi là kỵ sĩ. Lời thề thì tôi thuộc, chỉ là tôi hay đọc nó cho người khác nghe.'],
    linh: ['Tôi đi lính. Thứ tôi mang về được là tên của những người không về.', 'Tôi đi lính. Người ta ra lệnh, tôi làm theo, và tôi trốn sau câu ấy suốt đời.'],
    linh_danh_thue: ['Tôi đánh thuê. Tiền công thì tôi tiêu hết, còn mặt người thì tôi nhớ.', 'Tôi đánh thuê. Ai trả đủ thì tôi đứng về phía ấy, và tôi ngủ được, phần lớn các đêm.'],
    dau_si: ['Tôi từng là đấu sĩ. Khán đài gọi tên tôi, còn tôi chỉ nhớ tên những người đứng đối diện.', 'Tôi từng là đấu sĩ. Khi không còn ai reo nữa, tôi vẫn đi tìm người để thắng.'],
    dao_tac: ['Tôi sống bằng nghề trộm. Có vài cánh cửa tôi mở được mà đã khép lại, nhẹ như lúc tới.', 'Tôi sống bằng nghề trộm. Khóa nào tôi cũng mở được, nên chẳng tin cánh cửa nào.'],
    gian_diep: ['Tôi là gián điệp. Tôi từng mang nhiều cái tên, và cố không làm hại ai bằng cái nào.', 'Tôi là gián điệp. Tôi đổi tên nhiều tới mức, lúc cần thật lòng, tôi không biết phải dùng tên nào.'],
    quan: ['Tôi làm thư ký. Có những lá đơn đáng lẽ bị bỏ quên, mà tôi đã đặt lên trên cùng.', 'Tôi làm thư ký. Nét chữ của tôi rất đẹp, và tôi không hay đọc lại xem nó vừa nói gì về ai.'],
    tham_hiem: ['Tôi đi thám hiểm. Bản đồ tôi vẽ còn nhiều chỗ trống, tôi cố ý để lại cho người sau.', 'Tôi đi thám hiểm. Nơi nào tôi cũng muốn là người tới trước, kể cả khi ở đó đã có người.'],
    khong: ['Tôi không theo hẳn nghề nào. Ai cần thì tôi làm, xong việc thì tôi về.', 'Tôi không theo hẳn nghề nào. Tôi sống bằng việc của người khác, và ít khi hỏi họ có bằng lòng không.']
  };
  // việc lớn nhất: nhiệm vụ chính, đã tới, đã lỡ, hoặc đi được nửa đường rồi lỡ. {ten}, {ay} như trong nhiem_vu.js
  const VIEC = {
    vien_chinh: ['Hôm giữ cầu Sông Xám, tôi đứng cạnh {ten}, và cây cầu còn tới bây giờ.', 'Cầu Sông Xám gãy hôm tôi ở nhà. {ten} nằm lại đó, và chỗ {ay} để phần tôi trên cầu thì vẫn trống.', 'Tôi đã tới đầu cầu Sông Xám, và không bước lên nó. {ten} nằm lại đó, và chỗ {ay} để phần tôi trên cầu thì vẫn trống.'],
    mua_dich: ['Tôi đã chở xe thuốc vào Phố Thấp, nơi {ten} đang đợi, và rồi hàng rào ở đó được hạ xuống.', 'Phố Thấp đợi thuốc rất lâu. Tôi không tới, và {ten} mất đôi mắt ở đó.', 'Thuốc đã ra khỏi kho nhờ tôi, rồi nằm lại ngoài hàng rào Phố Thấp. {ten} mất đôi mắt ở đó.'],
    mon_no: ['Tôi đứng làm chứng cho {ten} trước tòa Varo, và một món nợ ba đời đã bị xóa.', 'Hôm tòa Varo gọi người làm chứng, ghế của tôi trống. {ten} trả cho cái ghế ấy bằng mười năm.', 'Tôi đã tìm ra sự thật về con dấu, rồi để trống ghế nhân chứng. {ten} trả cho cái ghế ấy bằng mười năm.'],
    thap_nut: ['Đêm Tháp Bạc nứt, tôi ở đó cùng thầy {ten}, và sáng ra tháp vẫn đứng.', 'Đêm Tháp Bạc nứt, thầy {ten} kéo chuông tới tiếng cuối cùng. Tôi có nghe, và đã trở mình ngủ tiếp.', 'Tôi đã nói cho người ta biết về vết nứt, và nghĩ thế là đủ. Đêm tháp gãy, thầy {ten} kéo chuông tới tiếng cuối cùng.'],
    goi_ten: ['Bên miệng Hố Một Vạn, tôi và {ten} đã đọc tên người ta tới khi trời sáng, và Hố ngủ yên.', 'Có một cái tên tôi suýt quên hẳn: {ten}. Hôm {ay} cần người gọi, tôi đã không tới.', 'Có một cái tên tôi suýt quên hẳn: {ten}. Tôi đưa {ay} ra tới miệng Hố, rồi để {ay} đọc một mình.']
  };
  // nhiệm vụ thành, nhưng ở phần cuối tôi đã chọn vì mình
  const VIEC_AC = {
    vien_chinh: 'Cầu Sông Xám giữ được, phần lớn nhờ {ten}. Hôm ấy tôi mải đuổi theo ba người, và tới giờ vẫn nhớ đám lau ấy.',
    mua_dich: 'Phố Thấp qua được mùa dịch. Người ta cảm ơn tôi vì một câu nói cho yên lòng, còn {ten} thì thức thay phần tôi.',
    mon_no: 'Tôi nói hết sự thật trước tòa Varo, kể cả điều {ten} đã xin tôi đừng nói. Món nợ thì được xóa. Lần ấy thì không.',
    thap_nut: 'Tháp Bạc còn đứng, và sổ sách ghi đó là công của Hội đồng. Tôi biết vì sao trong đó thiếu tên thầy {ten}.',
    goi_ten: 'Bên miệng Hố Một Vạn, tôi đọc tên người mình quen trước. {ten} đọc nốt phần còn lại, và không trách tôi câu nào.'
  };
  const VO_KHI = ['hiep_si', 'linh', 'linh_danh_thue', 'dau_si'];
  // chỗ người ta quây quần, thay cho “cái quán tôi mở”
  const CHO = { thay_thuoc: 'gian nhà tôi khám bệnh', phap_su: 'cái chòi tôi đọc sách', tho_ren: 'cái lò rèn của tôi', hiep_si: 'cái sân tôi dạy trẻ con cầm kiếm gỗ', linh: 'cái bếp lửa tôi hay ngồi kể chuyện', linh_danh_thue: 'cái bếp lửa tôi hay ngồi kể chuyện', dau_si: 'cái sân tôi dạy người ta ngã cho đỡ đau', dao_tac: 'căn nhà không bao giờ khóa của tôi', gian_diep: 'cái bàn tôi hay ngồi nghe chuyện', quan: 'cái bàn tôi viết thư giùm', tham_hiem: 'chỗ tôi dựng lều lần cuối', khong: 'cái bếp lửa tôi nhóm mỗi tối' };
  const co = (L, b) => L.nguoi.some(n => n.loai === b);
  // người gần nhất lúc cuối; cha mẹ không tính, vì lúc này tôi cũng đã già
  const THU = { nguoi_yeu: 0, con: 1, anh_em: 2, ban: 3, dong_doi: 4, thay: 5 }, LA = { nguoi_yeu: 'người tôi thương', con: 'con tôi', ban: 'bạn tôi', dong_doi: 'đồng đội cũ', thay: 'thầy tôi' };
  const ganNhat = L => L.nguoi.filter(n => n.loai in THU && !n.bo).sort((a, b) => (b.song ? 1 : 0) - (a.song ? 1 : 0) || THU[a.loai] - THU[b.loai] || (b.sau || 0) - (a.sau || 0));
  const goi = n => n.loai === 'anh_em' ? 'anh chị em tôi' : n.song && n.loai === 'ban' ? `${n.ten}, người bạn bên sông` : `${n.ten}, ${LA[n.loai]}`;
  const hoa = s => s.charAt(0).toUpperCase() + s.slice(1);
  function oLai(L) {
    const ds = ganNhat(L), kieu = ds.filter((n, i) => ds.findIndex(x => x.loai === n.loai) === i).slice(0, 2);
    if (!kieu.length) return L.chet ? '' : ['con', 'nguoi_yeu', 'ban', 'dong_doi', 'anh_em'].some(b => L.mat && L.mat[b]) ? 'Những người từng ở cạnh tôi, tôi đã mất dần từng người.' : 'Tôi quen nhiều người, mà không giữ được ai ở lại.';
    return kieu.length === 1 ? `Người còn lại tới cuối là ${goi(kieu[0])}.` : `Tới cuối, tôi vẫn còn ${goi(kieu[0])}, và ${goi(kieu[1])}.`;
  }
  function doan(L, k) {
    if (L.st < 3) return ''; const x = k.h === 'thien' ? 0 : 1, ra = [NGHE[L.prof || 'khong'][x].replace('Tôi đi buôn cả đời', L.doiNghe ? 'Nửa đời sau tôi đi buôn' : 'Tôi đi buôn cả đời')], n = L.nv;
    if (n && n.kq && VIEC[n.id]) ra.push((n.kq === 'duoc' && n.ac ? VIEC_AC[n.id] : VIEC[n.id][n.kq === 'duoc' ? 0 : n.g3 === 1 ? 2 : 1]).replace(/\{ten\}/g, n.ten).replace(/\{ay\}/g, n.nu ? 'cô ấy' : 'anh ấy'));
    const o = oLai(L); if (o) ra.push(o); return ra.join(' ');
  }
  // [khóa kết, khi nào, câu gốc, câu thay]. {gan} = tên người gần nhất
  const con = L => !co(L, 'con'), nha = L => !['cha_me', 'anh_em', 'con', 'nguoi_yeu'].some(b => co(L, b)), tay = L => !VO_KHI.includes(L.prof), gan = L => { const n = ganNhat(L)[0]; return n && n.loai !== 'anh_em' ? n : null; };
  // hôm gặp kẻ mình khinh nhất: quỳ (0, 1, 4), không chịu (2, 3), hay đứng nguyên (5)
  const hom = (L, ...ds) => L.nhat.some(x => ds.includes(x.ma)), khongQuy = L => hom(L, 'F_kieu:2', 'F_kieu:3'), dung = L => hom(L, 'F_kieu:5'), quy = L => hom(L, 'F_kieu:0', 'F_kieu:1', 'F_kieu:4');
  const DOI = [
    ['kieu_buon_thien', khongQuy, 'Cả đời tôi không cúi đầu trước ai. Rồi kẻ tôi khinh nhất giữ trong tay mạng sống của những người vô tội, và chỉ đòi đúng một điều. Tôi quỳ xuống, giữa căn phòng đầy người đang đợi để cười. Họ được tha, từng người một đi ngang qua tôi ra cửa.', 'Cả đời tôi không cúi đầu trước ai, kể cả hôm kẻ tôi khinh nhất chỉ đòi đúng một điều ấy. Những người sau cánh cửa đã trả thay cho cái lưng thẳng của tôi. Nhiều năm sau, tôi quay lại căn phòng bỏ không, và quỳ xuống một mình.'],
    ['kieu_buon_thien', dung, 'Cả đời tôi không cúi đầu trước ai. Rồi kẻ tôi khinh nhất giữ trong tay mạng sống của những người vô tội, và chỉ đòi đúng một điều. Tôi quỳ xuống, giữa căn phòng đầy người đang đợi để cười. Họ được tha, từng người một đi ngang qua tôi ra cửa.', 'Cả đời tôi không cúi đầu trước ai, và có một hôm cả căn phòng đã đứng lên cùng tôi. Rồi ai về nhà nấy, còn tôi vẫn đứng, vì không biết làm gì khác. Tới một sáng, đầu gối tôi tự khuỵu xuống giữa nhà.'],
    ['kieu_dang_thien', quy, 'Tôi không chịu lùi bước nào, và mất gần hết mọi thứ vì điều đó. Vậy mà những người còn lại vẫn ngồi', 'Tôi chỉ cúi đầu đúng một lần, và phần đời còn lại không kể với ai là vì sao. Những người còn lại vẫn ngồi'],
    ['kieu_hau_thien', L => khongQuy(L) || dung(L), 'Có một ngày tôi cúi đầu để cứu người khác, và thấy trời không sập.', 'Phải gần hết đời tôi mới cúi đầu lần đầu tiên, để xin lỗi một em nhỏ mà tôi đã mắng oan. Trời không sập.'],
    ['kieu_buon_thien', gan, 'Không ai ở lại đỡ tôi đứng lên.', '{gan} tới đỡ tôi đứng lên, và tôi không dám nhìn lên.'],
    ['kieu_lang_thien', L => L.gioi === 'nữ', 'một ông bà già sống trên đồi', 'một bà già sống trên đồi'],
    ['kieu_lang_thien', L => L.gioi !== 'nữ', 'một ông bà già sống trên đồi', 'một ông già sống trên đồi'],
    ['kieu_lang_ac', gan, 'Tôi chỉnh lại cổ áo, dù không ai tới.', 'Tôi chỉnh lại cổ áo, rồi thấy {gan} đứng ở cửa.'],
    ['manh_buon_thien', tay, 'tay còn nắm chuôi kiếm', 'hai tay còn nắm chặt, như đang giữ ai'],
    ['manh_dang_ac', nha, 'nhờ vậy nhà tôi được yên', 'nhờ vậy người quanh tôi được yên'],
    ['manh_dang_ac', con, 'Con cháu tôi lớn lên không biết cái giá', 'Lớp trẻ quanh tôi lớn lên không biết cái giá'],
    ['manh_lang_thien', tay, 'Tôi treo kiếm lên và không lấy xuống nữa.', 'Thanh kiếm tự vệ mua hồi trẻ, tôi treo lên vách và không lấy xuống nữa.'],
    ['manh_lang_ac', gan, 'Người ta tìm thấy tôi ngồi quay mặt ra cửa', '{gan} tìm thấy tôi ngồi quay mặt ra cửa'],
    ['lac_dang_thien', nha, 'Tôi cười để cả nhà khỏi sợ', 'Tôi cười để mọi người khỏi sợ'],
    ['lac_hau_thien', L => L.prof !== 'thuong_gia', 'cái quán tôi mở', '{cho}'],
    ['than_buon_thien', nha, 'Tôi chỉ muốn cả nhà ở cạnh nhau', 'Tôi chỉ muốn mọi người ở cạnh nhau'],
    ['than_buon_ac', L => gan(L) && ganNhat(L).length === 1, 'Họ rời đi từng người.', 'Họ rời đi từng người, tới khi chỉ còn {gan}.'],
    ['than_buon_ac', nha, 'Tôi làm mọi chuyện vì người nhà', 'Tôi làm mọi chuyện vì người mình thương'],
    ['than_dang_thien', con, 'người con út hỏi tôi muốn đi đâu nhất', 'người trẻ nhất trong phòng hỏi tôi muốn đi đâu nhất'],
    ['than_dang_ac', nha, 'Vì người nhà, tôi đã lấy', 'Vì người của mình, tôi đã lấy'],
    ['than_hau_thien', con, 'Người nhỏ nhất trong nhà lớn lên giữa mọi người, không phải trước một hàng bia mộ.', 'Những người tôi thương già đi bên cạnh tôi, không phải sau một hàng bia mộ.']
  ];
  function loi(L, k, KET) {
    const ma = `${k.p}_${k.q}_${k.h}`; let s = KET[`${k.p}_${k.q}`][k.h === 'thien' ? 1 : 2];
    for (const [m, khi, cu, moi] of DOI) if (m === ma && khi(L)) { const n = ganNhat(L)[0]; s = s.replace(cu, moi.replace('{gan}', n ? n.ten : '').replace('{cho}', CHO[L.prof || 'khong'])); }
    return s;
  }
  return { NGHE, VIEC, CHO, DOI, doan, loi };
})();
if (typeof module !== 'undefined') module.exports = KET_RIENG;
