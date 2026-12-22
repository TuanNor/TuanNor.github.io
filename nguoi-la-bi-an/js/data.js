'use strict';
// ===== DỮ LIỆU GAME (chỉnh số ở đây) =====

const LABEL = { h: 'Hoành tráng', t: 'Trang trọng', b: 'Bí ẩn' };
const COLOR = { h: '#d1a94e', t: '#93aeb5', b: '#8a6fb3' };

const PROPS = [
  { id: 'limo',    name: 'Limousine đen',      cost: 150, h: 25, t: 5,  b: 15,  desc: 'Đến lặng lẽ, đi lặng lẽ.' },
  { id: 'umb',     name: 'Ô đen bóng',         cost: 20,  h: 0,  t: 5,  b: 10,  desc: 'Che nửa khuôn mặt.' },
  { id: 'rain',    name: 'Mưa nhân tạo',       cost: 80,  h: 10, t: 10, b: 15,  desc: 'Trời cũng khóc theo.' },
  { id: 'rose',    name: 'Hoa hồng đỏ thẫm',   cost: 30,  h: 5,  t: 5,  b: 10,  desc: 'Một bông duy nhất, đặt lên mộ.' },
  { id: 'glass',   name: 'Kính râm đen',       cost: 15,  h: 0,  t: -3, b: 8,   desc: 'Không ai thấy được ánh mắt.' },
  { id: 'letter',  name: 'Thư tay niêm phong', cost: 25,  h: 0,  t: 5,  b: 20,  desc: 'Để lại trên mộ, không ghi tên.' },
  { id: 'lantern', name: 'Đèn lồng giấy',      cost: 40,  h: 10, t: 10, b: 0,   desc: 'Hai ngọn đèn ấm bên mộ.' },
  { id: 'fog',     name: 'Khói sương',         cost: 60,  h: 5,  t: 0,  b: 15,  desc: 'Vị khách bước ra từ màn sương.' },
  { id: 'wreath',  name: 'Vòng hoa khổng lồ',  cost: 70,  h: 25, t: 5,  b: -10, desc: 'Rất to. Có ghi tên người gửi.' },
  { id: 'band',    name: 'Ban kèn trống',      cost: 90,  h: 30, t: -5, b: -5,  desc: 'Ồn ào, ai cũng quay lại nhìn.' }
];

// female: mặc váy, tóc dài · week: tuần mở khoá
const ACTORS = [
  { id: 'mai',  name: 'Cô Mai',   tag: 'Tân binh',      cost: 50,  h: 0,  t: 10, b: 10, forget: 0.55, calm: 0,   week: 0, female: true,  hair: '#1d1515', desc: 'Rẻ, nhiệt tình, hay quên vai.' },
  { id: 'khai', name: 'Anh Khải', tag: 'Lạnh như băng', cost: 100, h: 5,  t: 5,  b: 25, forget: 0.25, calm: 0.5, week: 0, female: false, hair: '#111111', desc: 'Ánh mắt khiến họ hàng ngại lại gần.' },
  { id: 'lan',  name: 'Bà Lan',   tag: 'Nước mắt thật', cost: 120, h: 0,  t: 20, b: 10, forget: 0.10, calm: 0,   week: 0, female: true,  hair: '#a9a49c', desc: 'Khóc như mất người thân thật. Hiếm khi quên vai.' },
  { id: 'quy',  name: 'Ông Quý',  tag: 'Bóng ma già',   cost: 170, h: 10, t: 15, b: 30, forget: 0.05, calm: 0.4, week: 1, female: false, hair: '#d8d4cc', desc: 'Ba mươi năm đóng vai người lạ. Đắt, nhưng gần như không sai.' }
];

const LOCATIONS = {
  village: { name: 'Nghĩa trang làng',      sub: 'Chiều tà, bên cánh đồng lúa', base: { h: 5,  t: 25, b: 5 } },
  city:    { name: 'Nghĩa trang thành phố', sub: 'Mưa phùn, đèn đường',          base: { h: 10, t: 20, b: 10 } },
  pine:    { name: 'Đồi thông',             sub: 'Sáng sớm, sương mù',           base: { h: 5,  t: 30, b: 15 } }
};

const WEEKS = [
  { name: 'Tuần 1', loc: 'village', note: 'Làm quen nghề.' },
  { name: 'Tuần 2', loc: 'city',    note: 'Có phóng viên săn ảnh.' },
  { name: 'Tuần 3', loc: 'pine',    note: 'Khách khó tính nhất.' }
];

// portrait: chân dung trên hồ sơ
const ORDERS = [
  { week: 0, name: 'Ông Tư', age: 68, job: 'chủ tiệm sửa xe đạp đầu ngõ', budget: 400, need: { h: 25, t: 40, b: 40 }, incidents: 2,
    wish: '“Cả đời tôi chẳng có gì bí mật. Cho tôi một cái thôi.”',
    family: ['Bà Tư, vợ ông, rất hay để ý.', 'Ba người con, ai cũng nghĩ mình hiểu bố nhất.'],
    rules: [{ if: 'letter', b: 10, note: 'Lá thư không tên: đúng điều ông Tư muốn.' }],
    portrait: { skin: '#c9a888', hair: '#8c8780', style: 'short', coat: '#5a6b7a', female: false, glasses: false } },
  { week: 0, name: 'Bà Hạnh', age: 74, job: 'giáo viên văn về hưu', budget: 550, need: { h: 35, t: 60, b: 50 }, incidents: 3,
    wish: '“Đừng có kèn trống. Tôi ghét ồn ào.”',
    family: ['Học trò cũ đến rất đông.', 'Cô cháu gái làm nhà báo, rất tò mò.'],
    rules: [{ if: 'band', t: -30, note: 'Bà Hạnh đã dặn không kèn trống.' }, { if: 'rose', t: 10, note: 'Bà Hạnh thích hoa hồng.' }],
    portrait: { skin: '#d6b49a', hair: '#c9c4bc', style: 'bun', coat: '#6b4a5a', female: true, glasses: true } },
  { week: 0, name: 'Ông Bảy', age: 61, job: 'đại gia bất động sản', budget: 650, need: { h: 70, t: 55, b: 80 }, incidents: 4,
    wish: '“Phải thật hoành tráng. Nhưng không ai được biết ai thuê.”',
    family: ['Hai bà vợ cũ cùng đến.', 'Luật sư riêng đứng cạnh mộ, ghi chép mọi thứ.'],
    rules: [{ if: 'wreath', b: -20, note: 'Vòng hoa ghi tên người gửi. Luật sư đã chụp ảnh lại.' }, { if: 'limo', h: 10, note: 'Ông Bảy thích xe sang.' }],
    portrait: { skin: '#c49a7a', hair: '#1a1a1a', style: 'side', coat: '#2b2b33', female: false, glasses: false } },

  { week: 1, name: 'Cô Vy', age: 70, job: 'ca sĩ phòng trà về hưu', budget: 600, need: { h: 60, t: 60, b: 70 }, incidents: 3,
    wish: '“Tôi muốn ra đi như một bài hát buồn.”',
    family: ['Ban nhạc cũ hứa sẽ đến.', 'Người quản lý ngày xưa vẫn giữ sổ tay của cô.'],
    rules: [{ if: 'rain', t: 10, note: 'Mưa đúng chất một bài hát buồn.' }, { if: 'band', h: 10, t: 15, note: 'Cô Vy sống cả đời với nhạc sống.' }],
    portrait: { skin: '#dbb59a', hair: '#3a2420', style: 'long', coat: '#5a2a3a', female: true, glasses: false } },
  { week: 1, name: 'Ông Khang', age: 66, job: 'kế toán trưởng ba mươi năm', budget: 500, need: { h: 30, t: 60, b: 75 }, incidents: 4,
    wish: '“Cả đời tôi tính đúng từng đồng. Lần này, để họ tính không ra.”',
    family: ['Vợ ông giữ toàn bộ sổ sách gia đình.', 'Cậu con trai út làm thanh tra thuế.'],
    rules: [{ if: 'limo', t: -10, note: 'Ông Khang ghét phô trương tiền bạc.' }, { if: 'letter', b: 10, note: 'Một lá thư không có con số nào.' }],
    portrait: { skin: '#c9a888', hair: '#5a5650', style: 'short', coat: '#4a5560', female: false, glasses: true } },
  { week: 1, name: 'Bà Diệu', age: 79, job: 'chủ chuỗi tiệm vàng', budget: 900, need: { h: 80, t: 60, b: 85 }, incidents: 5,
    wish: '“Ba đứa con tranh nhau gia tài. Cho chúng một người để nghi ngờ.”',
    family: ['Ba người con không nói chuyện với nhau.', 'Luật sư sẽ đọc di chúc ngay sau lễ.'],
    rules: [{ if: 'wreath', b: -25, note: 'Ba người con đọc ngay tên trên vòng hoa.' }, { if: 'glass', b: 5, note: 'Không ai nhìn được mắt người lạ để đoán.' }],
    portrait: { skin: '#d2ad90', hair: '#e2ded6', style: 'bun', coat: '#7a5a20', female: true, glasses: false } },

  { week: 2, name: 'Thầy Minh', age: 72, job: 'nghệ nhân đàn bầu', budget: 550, need: { h: 35, t: 80, b: 65 }, incidents: 4,
    wish: '“Đừng để ai khóc to. Tôi muốn nghe gió.”',
    family: ['Học trò đàn đứng thành hàng.', 'Người vợ mù vẫn nhận ra tiếng bước chân từng người.'],
    rules: [{ if: 'band', t: -30, note: 'Kèn trống át mất tiếng gió.' }, { if: 'fog', t: 10, note: 'Sương và gió, đúng điều thầy muốn.' }],
    portrait: { skin: '#c9a888', hair: '#dcd8d0', style: 'bald', coat: '#3d4a3a', female: false, glasses: false } },
  { week: 2, name: 'Anh Phong', age: 58, job: 'phi công nghỉ hưu sớm', budget: 700, need: { h: 60, t: 50, b: 90 }, incidents: 5,
    wish: '“Tôi từng biến mất trên trời. Giờ biến mất dưới đất cũng phải đẹp.”',
    family: ['Đồng đội cũ mặc quân phục.', 'Em gái anh đã tìm anh suốt mười năm.'],
    rules: [{ if: 'limo', h: 5, note: 'Đúng phong cách của anh Phong.' }, { if: 'letter', b: 10, note: 'Lá thư viết bằng mực của nhật ký bay.' }],
    portrait: { skin: '#c49a7a', hair: '#2a2622', style: 'short', coat: '#3a4a5a', female: false, glasses: true } },
  { week: 2, name: 'Cụ Nguyệt', age: 96, job: 'người giữ một bí mật bảy mươi năm', budget: 1000, need: { h: 80, t: 75, b: 95 }, incidents: 6,
    wish: '“Tôi đã giữ một bí mật bảy mươi năm. Đến lúc cả họ phải đoán.”',
    family: ['Bốn thế hệ con cháu, hơn sáu mươi người.', 'Cụ để lại một chiếc hộp khoá, không ai có chìa.'],
    rules: [{ if: 'rose', b: 10, note: 'Bông hồng như bông cụ ép trong sách năm 1956.' }, { if: 'wreath', b: -25, note: 'Vòng hoa có tên, hết bí mật.' }, { if: 'band', t: -20, note: 'Cụ chưa bao giờ thích ồn.' }],
    portrait: { skin: '#d8b8a0', hair: '#f0ece4', style: 'bun', coat: '#4a3a4a', female: true, glasses: true } }
];

// Dòng thời gian đám tang (giây)
const BEATS = [
  { t: 0,  cap: 'Họ hàng lần lượt tụ tập quanh mộ.' },
  { t: 10, cap: 'Một vị khách lạ xuất hiện…' },
  { t: 26, cap: 'Hạ huyệt. Mọi người lặng im.' },
  { t: 38, cap: 'Vị khách lạ đứng lặng, khóc không thành tiếng.' },
  { t: 54, cap: 'Vị khách quay lưng, bước đi không một lời.' },
  { t: 66, cap: 'Cả họ nhìn theo. Không ai kịp hỏi một câu.' }
];
const SACRED = [[27, 30.5], [55, 58.5]];
const END_T = 72;
const INC_SLOTS = [[13, 19], [39, 44], [31, 35], [45, 51], [19, 23], [48, 52]];
const INC_DUR = 4.5;
const WRONG_F = ['Một người họ hàng quay lại nhìn bạn.', '“Ủa, đã tới lúc đâu?”', 'Ông chú khẽ ho một tiếng.', 'Ai đó thì thầm: “Người bên nào vậy?”', 'Cô cháu nhà báo bắt đầu ghi chép.'];

if (typeof module !== 'undefined') module.exports = { PROPS, ACTORS, LOCATIONS, WEEKS, ORDERS };
