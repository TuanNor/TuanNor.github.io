// CHUYỆN KỂ: kịch bản phim ngắn. Biên kịch viết lời và nhịp, Đạo diễn cảnh vẽ.
//
// Một cảnh: { canh, nhip: [{ ms, ai, viec, noi?, kem?, canh? }] }
//   ai   = 'tep' | id vật chủ | 'ke' (người kể chuyện, chữ hiện ở mép dưới) | 'bonuoc' (con bọ nước bằng đầu kim, chỉ có ở kết)
//   viec = động tác chính của nhịp; kem = động tác của con vật kế, diễn cùng lúc phía sau. Nghĩa từng việc: bảng VIEC.
//   noi  = câu hiện trong bong bóng của ai. canh trong một nhịp = đổi sang cảnh ấy từ nhịp đó trở đi.
// Chợ "ba giây tự do" mở ra giữa lúc thoát và lúc bị nuốt, nên mỗi cảnh chuyển cắt làm hai ở nhịp thứ `cho`.
// Lấy phim để diễn: layPhim('mo_dau' | 'thoat' | 'bi_nuot' | 'loi_duoi' | 'ket', { tu, den, lan }) → { canh, nhip }
//   lan = số lần đã xem phim này trước đó (thoát, bị nuốt, mở đầu: số chuyến đã đi; lối dưới: số lần đã thua; kết: số lần đã thắng).
//   Đi lại thì Tép nhớ chuyện cũ: `khac` là các bộ câu thay thế { số thứ tự nhịp: câu mới }, dùng xoay vòng, động tác giữ nguyên.
//
// Mạch đùa: mỗi lần thoát Tép lại hét "TỰ DO!", mỗi lần tưởng một kiểu, càng về sau càng biết trước. Hết màn 8 nó mới nhìn ra ngoài và thấy bàn tay lâu nay là của ai.
// Câu hát mở đầu bị cắt đúng chữ cuối; cả game nợ người chơi chữ ấy, tới cảnh kết mới trả.

export const VIEC = {
  mo_man: 'cảnh hiện ra, chưa ai làm gì',
  hat: 'lắc lư hát, mắt lim dim',
  bay_ra: 'bắn vút ra khỏi mồm con cũ, xoay vài vòng',
  tu_do: 'giơ hai tay hét, chữ to đập vào màn hình',
  thi_tham: 'đặt càng lên miệng, chữ bé xíu',
  ngo: 'đứng hình, chớp mắt, nhìn quanh',
  chay: 'chạy lạch bạch về phía con kế mà không biết',
  bam: 'ôm lấy, giật giật thử',
  nup: 'chui vào, chỉ thò hai con mắt',
  dem: 'giơ càng đếm từng ngón',
  thang_nhien: 'khoanh tay, mặt chán đời',
  troi: 'bị nước cuốn đi, vẫn đứng yên một dáng',
  nham_mat: 'co người nhắm tịt mắt chờ bị nuốt, không có gì xảy ra',
  quay_lai: 'từ từ quay mặt nhìn thẳng ra người chơi',
  bung_to: 'bụng căng tròn choán gần hết màn hình, bên trong thấy cả đám',
  o_be: 'ợ một tiếng bé xíu, một bong bóng bay lên',
  dinh_kinh: 'bay vèo tới, bẹp dính lên mặt kính',
  vay: 'dính trên kính, vẫy một càng',
  truot_kinh: 'tuột dần xuống theo mặt kính',
  truot: 'trượt tuột xuống lối dưới, khuất khỏi hình',
  tom: 'rơi xuống sông, một cột nước con con',
  noi_len: 'ngoi lên, đội cọng rong trên đầu',
  luoi_tha: 'cái lưỡi hồng thả lủng lẳng như sợi dây',
  mom_ha: 'cái mồm há sẵn, chờ rất lịch sự',
  mat_sang: 'hai con mắt tròn sáng lên như hai mặt trăng',
  chop_mat: 'hai mặt trăng chớp một cái',
  khoc: 'ngụy trang làm khúc gỗ, nước mắt chảy ròng ròng',
  nuot: 'mồm khép lại, tối màn',
  nin: 'cả màn hình nín thở, phồng lên',
  o_to: 'cả màn hình ợ, rung, giấy bay',
  toi: 'nền tối, chỉ còn dòng chữ',
};

export const MO_DAU = {
  canh: 'song', nhip: [
    { ms: 1700, ai: 'ke', viec: 'mo_man', noi: 'Ngày xưa có con tép, bé lắm.' },
    { ms: 1900, ai: 'tep', viec: 'hat', noi: 'Sông sâu cá lớn vẫy vùng,' },
    { ms: 1900, ai: 'tep', viec: 'hat', kem: 'mom_ha', noi: 'Tép riu bé tẹo ung dung nằm…' },
    { ms: 700, ai: 'caco', viec: 'nuot', noi: 'Ực!' },
    { ms: 1500, ai: 'ke', viec: 'toi', noi: '…nằm trong.' },
  ],
};
// từ chuyến thứ hai: kể nhanh cho xong
const MO_DAU_LAI = {
  canh: 'song', nhip: [
    { ms: 1200, ai: 'ke', viec: 'mo_man', noi: 'Vẫn con tép ấy.' },
    { ms: 1500, ai: 'tep', viec: 'hat', kem: 'mom_ha', noi: 'Sông sâu cá lớn…' },
    { ms: 700, ai: 'caco', viec: 'nuot', noi: 'Ực!' },
  ],
  khac: [{ 0: 'Vẫn khúc sông ấy.', 1: 'Lần này hát nhanh: Sông…' }, { 0: 'Kể lại từ đầu nhé.', 1: 'Thôi khỏi hát, nuốt đi.' }],
};

export const CHUYEN = [
  { // tưởng được cứu
    tu: 'caco', den: 'ech', canh: 'ao', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
      { ms: 1700, ai: 'tep', viec: 'ngo', kem: 'luoi_tha', noi: 'Ai thả dây xuống cứu tôi kìa.' },
      { ms: 1300, ai: 'tep', viec: 'bam', kem: 'luoi_tha', noi: 'Dây gì mà dính thế.' },
      { ms: 700, ai: 'ech', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 2: 'Lại cái dây. Không bám nữa nhé.', 3: 'Thôi, bám tí cho vui.' },
      { 2: 'Dây cứu hộ của nhà ếch đây mà.', 3: 'Dính thật. Vẫn dính.' },
    ],
  },
  { // tự chạy vào
    tu: 'ech', den: 'ran', canh: 'bui', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
      { ms: 1500, ai: 'tep', viec: 'chay', kem: 'mom_ha', noi: 'Có cái hang, trốn vào đã!' },
      { ms: 1300, ai: 'ran', viec: 'mom_ha', noi: 'Mời vào. Nhà hơi dài.' },
      { ms: 700, ai: 'ran', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 2: 'Biết là rắn. Nhưng hang ấm.', 3: 'Khách quen. Vào đi.' },
      { 2: 'Trời sắp mưa, vào tạm vậy.', 3: 'Phòng cũ của cậu đấy.' },
    ],
  },
  { // mải ngắm cảnh
    tu: 'ran', den: 'cu', canh: 'dem', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
      { ms: 1700, ai: 'tep', viec: 'ngo', kem: 'mat_sang', noi: 'Đêm nay có tận hai mặt trăng.' },
      { ms: 1300, ai: 'tep', viec: 'ngo', kem: 'chop_mat', noi: 'Trăng vừa chớp mắt.' },
      { ms: 700, ai: 'cu', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 2: 'Hai mặt trăng. Chào bác Cú.', 3: 'Bác chớp mắt lộ rồi.' },
      { 2: 'Trăng gì mà có cả lông mày.', 3: 'Nó vừa nháy tôi thật.' },
    ],
  },
  { // khôn ra: không hét nữa, đi trốn
    tu: 'cu', den: 'bo', canh: 'dongrom', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 1000, ai: 'tep', viec: 'thi_tham', noi: 'Suỵt. Tự do.' },
      { ms: 1500, ai: 'tep', viec: 'nup', noi: 'Nằm trong rơm, đố ai thấy.' },
      { ms: 1500, ai: 'bo', viec: 'mom_ha', noi: 'Rơm hôm nay có tép. Sang.' },
      { ms: 700, ai: 'bo', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 1: 'Suỵt. Vẫn tự do.', 2: 'Lần này trốn tận đáy rơm.', 3: 'Đáy rơm hôm nay cũng có tép.' },
      { 1: 'Nói nhỏ thôi.', 2: 'Tôi là cọng rơm. Cọng rơm.', 3: 'Cọng này có râu. Ngon.' },
    ],
  },
  { // nhìn ra mẹo mà vẫn dính
    tu: 'bo', den: 'sau', canh: 'bensong', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
      { ms: 1400, ai: 'sau', viec: 'khoc', noi: 'Hu hu. Ai dỗ tôi với.' },
      { ms: 1600, ai: 'tep', viec: 'thang_nhien', kem: 'khoc', noi: 'Nước mắt cá sấu. Biết thừa.' },
      { ms: 700, ai: 'sau', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 2: 'Hu hu. Nhớ cậu quá.', 3: 'Nhớ tôi hay nhớ bữa trưa?' },
      { 2: 'Hu hu. Chẳng ai chơi cùng.', 3: 'Tại ai chơi cùng cũng mất tích.' },
    ],
  },
  { // kẻ nuốt còn chẳng biết là đang nuốt
    tu: 'sau', den: 'cavoi', canh: 'bien', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
      { ms: 1500, ai: 'tep', viec: 'thang_nhien', noi: 'Biển rộng thế, ai thèm tép.' },
      { ms: 800, ai: 'cavoi', viec: 'mom_ha', noi: 'Oáp.' },
      { ms: 1300, ai: 'tep', viec: 'troi', kem: 'mom_ha', noi: 'Nó chỉ ngáp thôi mà…' },
      { ms: 700, ai: 'cavoi', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 2: 'Nó mà ngáp thì bơi ngược.', 4: 'Bơi rồi đấy. Vẫn trôi.' },
      { 2: 'Đừng ngáp. Đừng có ngáp.', 4: 'Đã bảo đừng ngáp mà…' },
    ],
  },
  { // đếm ngược sẵn, lại trật nhịp
    tu: 'cavoi', den: 'rong', canh: 'may', cho: 3, nhip: [
      { ms: 600, ai: 'tep', viec: 'bay_ra' },
      { ms: 1600, ai: 'tep', viec: 'dem', noi: 'Tự do. Ba, hai, một…' },
      { ms: 1000, ai: 'tep', viec: 'ngo', noi: 'Ơ?' },
      { ms: 1300, ai: 'tep', viec: 'tu_do', kem: 'mom_ha', noi: 'Thoát thật rồi! TỰ…' },
      { ms: 700, ai: 'rong', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 1: 'Tự do. Lần này đếm tới mười.', 2: 'Một. Hai.', 3: 'Ba. Bốn. Năm…' },
      { 1: 'Tự do. Mây gì mà có vảy.', 2: 'Ơ.', 3: 'À, mây biết há mồm.' },
    ],
  },
  { // mời sẵn mà không ai ra, rồi nhìn thấy bạn
    tu: 'rong', den: 'ban', canh: 'manhinh', cho: 3, nhip: [
      { ms: 500, ai: 'tep', viec: 'bay_ra' },
      { ms: 1300, ai: 'tep', viec: 'thang_nhien', noi: 'Tự do. Ai nuốt thì mời.' },
      { ms: 900, ai: 'tep', viec: 'ngo', noi: 'Không có ai.' },
      { ms: 1500, ai: 'tep', viec: 'quay_lai', noi: 'Ơ. Tay ấy là của bạn à?' },
      { ms: 950, ai: 'tep', viec: 'ngo', kem: 'mom_ha', noi: 'Khoan, bạn nỡ…' },
      { ms: 700, ai: 'ban', viec: 'nuot', noi: 'Ực!' },
    ],
    khac: [
      { 1: 'Tự do. Bạn đấy à?', 2: 'Thấy tay rồi.', 3: 'Ăn cơm chưa? Thôi, đừng đáp.', 4: 'Mồm kìa.' },
    ],
  },
];
// Chuyến Không Đáy có thể rơi ngược về con cá đầu tiên
const VE_CA_CO = {
  den: 'caco', canh: 'song', cho: 3, nhip: [
    { ms: 600, ai: 'tep', viec: 'bay_ra' },
    { ms: 800, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
    { ms: 1300, ai: 'tep', viec: 'ngo', kem: 'mom_ha', noi: 'Con cá này quen quen.' },
    { ms: 1200, ai: 'caco', viec: 'mom_ha', noi: 'Ơ, lại ông à?' },
    { ms: 700, ai: 'caco', viec: 'nuot', noi: 'Ực!' },
  ],
};

export const KET = {
  canh: 'manhinh', nhip: [
    { ms: 1300, ai: 'tep', viec: 'bung_to', noi: 'Khoan. Để tôi.' },
    { ms: 1000, ai: 'tep', viec: 'o_be', noi: 'Ợ.' },
    { ms: 700, ai: 'ban', viec: 'nin' },
    { ms: 1700, ai: 'ban', viec: 'o_to', noi: 'ỢỢỢỢỢ!' },
    { ms: 900, ai: 'tep', viec: 'dinh_kinh', noi: 'Bẹp.' },
    { ms: 2000, ai: 'tep', viec: 'vay', noi: 'Cảm ơn nhé.' },
    { ms: 1100, ai: 'tep', viec: 'truot_kinh' },
    { ms: 1700, ai: 'ke', viec: 'mo_man', canh: 'binhminh', noi: 'Sáng ra, vẫn khúc sông ấy.' },
    { ms: 1000, ai: 'tep', viec: 'tu_do', noi: 'TỰ DO!' },
    { ms: 1400, ai: 'tep', viec: 'nham_mat' },
    { ms: 1600, ai: 'tep', viec: 'ngo', noi: 'Ơ. Không ai nuốt à?' },
    { ms: 2300, ai: 'tep', viec: 'hat', noi: 'Tép riu bé tẹo ung dung nằm ngoài.' },
    { ms: 1900, ai: 'bonuoc', viec: 'hat', noi: 'Bọ nước bé tẹo ung dung nằm…' },
    { ms: 700, ai: 'tep', viec: 'nuot', noi: 'Ực!' },
    { ms: 1100, ai: 'tep', viec: 'ngo', noi: 'Ơ.' },
    { ms: 1900, ai: 'ke', viec: 'toi', noi: '…nằm trong.' },
  ],
  khac: [{ 5: 'Lại cảm ơn nhé.', 10: 'Vẫn không ai nuốt à?', 12: 'Khoan, để tôi hát xong đã…' }],
};

// Thua: "có hai lối ra". Mỗi lần thua một câu khác, đi mãi thành quen.
export const LOI_DUOI = {
  canh: 'song', nhip: [
    { ms: 1200, ai: 'ke', viec: 'toi', noi: 'Có hai lối ra.' },
    { ms: 1200, ai: 'tep', viec: 'ngo', noi: 'Đừng. Đừng nói nữa.' },
    { ms: 800, ai: 'tep', viec: 'truot', noi: 'Bủm.' },
    { ms: 800, ai: 'tep', viec: 'tom', noi: 'Tõm.' },
    { ms: 1500, ai: 'tep', viec: 'noi_len', noi: 'Không ai được kể nhé.' },
  ],
  khac: [
    { 0: 'Lối trên bên kia mà.', 1: 'Biết. Nó đẩy tôi.', 4: 'Nước hôm nay mát phết.' },
    { 0: 'Lại lối này à?', 1: 'Quen đường rồi.', 4: 'Nhanh hơn lần trước đấy.' },
    { 0: 'Để tôi chỉ đường…', 1: 'Khỏi. Tôi tự trượt.', 4: 'Lần sau đi lối trên. Thề.' },
  ],
};

function doiCau(p, lan) { // lần 0 giữ nguyên, từ lần 1 xoay vòng qua các bộ câu khác rồi về câu gốc
  const b = (p.khac || [])[(lan % ((p.khac || []).length + 1)) - 1];
  return b ? p.nhip.map((n, i) => b[i] ? { ...n, noi: b[i] } : n) : p.nhip;
}
export function layPhim(ten, { den, lan = 0 } = {}) {
  // trò đùa nào cũng nằm ở con kế tiếp, nên cảnh chuyển chỉ cần biết đang tới bụng ai
  const p = ten === 'mo_dau' ? (lan ? MO_DAU_LAI : MO_DAU) : ten === 'ket' ? KET : ten === 'loi_duoi' ? LOI_DUOI : CHUYEN.find(x => x.den === den) || VE_CA_CO;
  const nhip = doiCau(p, ten === 'mo_dau' ? Math.max(0, lan - 1) : lan);
  return { canh: p.canh, nhip: ten === 'thoat' ? nhip.slice(0, p.cho) : ten === 'bi_nuot' ? nhip.slice(p.cho) : nhip };
}
