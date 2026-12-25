// 9 vật chủ, từ trong ra ngoài. luat = cờ luật riêng (xử lý trong core/luat.js). cho = số chỗ nằm, luot = lượt kéo, dich = sức ợ cần đạt.
// he = với luật này, người chơi khéo ợ được mấy phần so với bụng trống trơn (bot đo). Không Đáy nhân vào mục tiêu, vì ở đó vật chủ nào cũng có thể gặp ở bất cứ độ sâu nào.
export const VATCHU = [
  { id: 'caco',  ten: 'Cá Cờ',    hinh: 'caco',  cho: 5, luot: 8,  dich: 60, he: 1,      luat: {},                     moTa: 'Bụng hiền, không có trò gì. Tha hồ mà lồng.' , vao: 'Tép Riu đang hát thì có tiếng "ực".' },
  { id: 'ech',   ten: 'Ếch',      hinh: 'ech',   cho: 6, luot: 10, dich: 250, he: 1.5,     luat: { luoi: 3 },            moTa: 'Lưỡi dính: cứ 3 lượt kéo lại đớp thêm 1 con nhỏ rơi xuống.', vao: 'Hoá ra con cá cờ vừa bị ếch đớp.' },
  { id: 'ran',   ten: 'Rắn',      hinh: 'ran',   cho: 6, luot: 10, dich: 500, he: 0.8,     luat: { keNhau: 1 },          moTa: 'Bụng ống: chỉ nuốt được con sát bên. Con mới chen vào đâu cũng được.', vao: 'Con ếch vừa nhảy tót vào mồm rắn.' },
  { id: 'cu',    ten: 'Cú Mèo',   hinh: 'cu',    cho: 6, luot: 11, dich: 3600, he: 0.6,    luat: { toi: 1, anVung: .4 }, moTa: 'Tối om: đuôi không đề tên. Con nào cũng hay ăn vụng trước khi rơi.', vao: 'Đêm xuống, cú mèo gắp con rắn đi.' },
  { id: 'bo',    ten: 'Bò Vàng',  hinh: 'bo',    cho: 8, luot: 15, dich: 20000, he: 0.012,    luat: { coBop: 2, bopVang: 1 }, trum: 1, moTa: 'Cứ 2 lượt kéo khép 1 chỗ nằm, chật quá có đứa bị văng. Ợ là mở hết.', vao: 'Cú ngủ ngày trong đống rơm. Bò ăn rơm.' },
  { id: 'sau',   ten: 'Cá Sấu',   hinh: 'sau',   cho: 6, luot: 12, dich: 26000, he: 1,   luat: { soi: 2 },             moTa: 'Nuốt sỏi: cứ 2 lượt kéo lại rơi 1 hòn Sỏi không có hơi.', vao: 'Bò ra sông uống nước. Sông có cá sấu.' },
  { id: 'cavoi', ten: 'Cá Voi',   hinh: 'cavoi', cho: 8, luot: 16, dich: 48000, he: 0.15,  luat: { trieu: 3 },           moTa: 'Thuỷ triều: cứ 3 lượt kéo, con nào bụng rỗng nằm ngoài là trôi.', vao: 'Sông chảy ra biển. Biển có cá voi.' },
  { id: 'rong',  ten: 'Rồng',     hinh: 'rong',  cho: 8, luot: 15, dich: 140000, he: 0.2,  luat: { lua: 1 }, trum: 1,    moTa: 'Lửa ruột: nằm đúng chỗ lửa là chín, hơi gấp ba, hết nuốt được ai.', vao: 'Cá voi nhảy lên khoe bụng. Rồng bay ngang.' },
  { id: 'ban',   ten: 'Bạn',      hinh: 'ban',   cho: 7, luot: 17, dich: 200000, he: 1.5, luat: { lon: 1 }, trum: 1,    moTa: 'Lộn ruột: con NHỎ mới nuốt được con TO, kể cả Tép.', vao: 'Rồng bay qua màn hình. Còn ai đang ngồi trước màn hình ấy nhỉ?' },
];
