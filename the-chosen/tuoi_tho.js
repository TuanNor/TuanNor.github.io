// TUỔI THỌ. Sức mạnh, phép và thuốc giả kim làm người ta sống lâu hơn tộc mình. Dữ liệu và lời kể ở đây; luật chạy ở luat.js.
var TUOI_THO = (function () {
  // phần trăm tuổi thọ thêm theo cấp, tính trên tuổi thọ của tộc. Cấp 9, 10 không già đi nữa
  const CAP = [0, 3, 6, 10, 15, 21, 28, 36, 45, 100, 100];
  // aura chạy trong thân nên giữ thân tốt nhất; rèn thân kém hơn; vòng phép nằm quanh tim nên tự nó giữ ít, phần còn lại phải nhờ phép
  const DUONG = { aura: 1, than: .75, vong: .6 };
  const TEN = { aura: 'Aura', than: 'Rèn thân', vong: 'Vòng phép' };
  const LOI = { aura: 'Aura giữ cho máu tôi ấm, nên thân thể già chậm lại', than: 'Xương cốt đã quen chịu đựng, nên thân thể già chậm lại', vong: 'Mana giữ nhịp cho tim, nên thân thể già chậm lại' };
  const PHEP = { ten: 'Phép Giữ Năm', cap: 3, st: 3, them: 7, mo: 'mỗi chặng thử một lần, không tốn lượt', duoc: 'Tôi vẽ vòng tròn quanh ghế, ngồi vào giữa, và đếm ngược. Khi mở mắt, cây nến vẫn cao như lúc mới thắp.', hong: 'Tôi đếm sai một nhịp. Cây nến cháy hết trong chớp mắt, và lưng tôi còng xuống theo nó.' };
  // thuốc của người giả kim: mỗi loại cả đời chỉ có tác dụng một lần
  const THUOC = {
    thuoc_re: { ten: 'Rượu rễ trăm năm', loi: 'Rễ ngâm lâu hơn cả tuổi người bán.', tho: 4, hai: 'KL-3', gia: 16, uong: 'Đắng tới tận gót chân. Từ hôm ấy tay tôi hơi run, còn tim thì đập rất chậm và rất đều.' },
    thuoc_bac: { ten: 'Viên bạc nuốt chửng', loi: 'Người luyện nó dặn: đừng nhai.', tho: 6, hai: 'GT-5', gia: 28, uong: 'Nó lạnh suốt đường đi xuống. Sau đó tôi ít thấy đói, ít thấy buồn, và cũng ít muốn nói chuyện.' },
    thuoc_tro: { ten: 'Giọt đỏ của nhà giả kim', loi: 'Ba mươi năm đun mới được một giọt. Ông ấy đem bán, chứ không uống.', tho: 10, hai: 'YC-8', gia: 48, uong: 'Một giọt, ngọt như quả chín quá tay. Đêm ấy tôi mơ thấy ông già giả kim ngồi ở cuối giường, hỏi tôi định dùng chỗ năm ấy vào việc gì.' }
  };
  // hai chuyện chỉ gặp khi sống lâu hơn người bên cạnh. can: phần trăm cần có
  const CHUYEN = [
    { ten: 'Sợi tóc bạc', can: 10, t: 'vm_toc_bac', ke: '{Ten} tìm trên đầu tôi một sợi tóc bạc, tìm mãi không thấy. Rồi {ten} cúi xuống cho tôi xem tóc mình, trắng gần hết. Không ai trách ai. Chỉ là từ hôm ấy, chúng tôi thôi nhắc tới chuyện sang năm.', ch: [
      ['Chia cho {ten} một nửa số năm tôi có thêm', 'Người ta bảo phép ấy khó lắm. Hóa ra chỉ cần thật lòng muốn cho. Sáng hôm sau, tóc {ten} có lại vài sợi đen, và tôi tìm thấy sợi bạc đầu tiên của mình.', 'g-1', 'chia'],
      ['Ở lại, tiễn {ten} tới cuối đường', 'Tôi nấu cháo, vá áo, đọc thư giùm. Mùa đông năm ấy, {ten} ngủ rồi không dậy nữa. Tôi ngồi đó tới sáng, trong tay vẫn còn rất nhiều năm.', 'YC+4 g-1', 'mat'],
      ['Đi xa, trước khi {ten} phải nhìn tôi thêm nữa', 'Tôi để lại một lá thư ngắn: cứ coi như tôi cũng đang già đi ở một nơi nào đó. Đi được nửa ngày đường thì tôi nhớ ra mình quên ghi ngày tháng.', 'KL+4 uy+3 g+1', 'mat']] },
    { ten: 'Cái tên trên băng ghế', can: 28, t: 'quan_tro_dong', ke: 'Quán cũ đã đổi chủ ba lần. Người chủ mới chỉ vào một cái tên khắc trên băng ghế, mòn gần hết, và hỏi tôi có biết là ai không. Đó là tên tôi.', ch: [
      ['Kể cho cậu ấy nghe, từ đầu', 'Tôi kể tới lúc quán đóng cửa. Hôm sau có thêm sáu người tới nghe. Không ai cho tôi trả tiền rượu, trừ tiền cái ghế tôi lỡ làm gãy ở đoạn cao trào.', 'uy+6 tien-4', ''],
      ['Bảo là không biết', 'Cậu gật đầu, rồi lấy khăn lau cái ghế. Tôi uống hết cốc và đi ra. Ngoài đường trời sáng lạ, và nhẹ, như vừa đặt xuống một thứ gì.', 'g-1 uy-4', ''],
      ['Xin con dao, khắc thêm tên cậu ấy bên cạnh', 'Cậu bảo mình đã làm được gì đâu mà khắc. Tôi bảo người đầu tiên khắc ở đây cũng nói vậy. Tôi cứa vào tay một chút, và có thêm một người bạn.', 'ban KL-3', '']] }
  ];
  const o = { CAP, DUONG, TEN, LOI, PHEP, THUOC, CHUYEN }, V = typeof TM !== 'undefined' ? TM.VAT : require('./them.js').VAT;
  const TENCHI = { KL: 'Khéo léo', GT: 'Giao tiếp', YC: 'Ý chí' };
  for (const k in THUOC) { const T = THUOC[k]; V[k] = { ten: T.ten, loi: T.loi, dung: 1, tho: T.tho, gia: T.gia, st: 3, hinh: 'lo', duoc: `Uống một lần: sống thêm khoảng ${T.tho}% tuổi thọ, ${TENCHI[T.hai.slice(0, 2)]} −${T.hai.slice(3)}` }; }
  return o;
})();
if (typeof module !== 'undefined') module.exports = TUOI_THO;
