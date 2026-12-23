// Dữ liệu hành trình: 8 vùng trời, 24 màn, bài ru của ông, lời trong sổ.
// Nốt nhạc: [phách, x từ -1 tới 1, cao độ tính bằng nửa cung trên Rê 4]. Độ cao trên trời = cao độ của nốt.
const P1 = [[0, -0.75, 7], [1, -0.30, 9], [1.5, 0.0, 7], [2, 0.35, 5], [3, 0.8, 2]];
const P2 = [[0, 0.7, 5], [1, 0.25, 7], [2, -0.25, 12], [3, -0.7, 9]];
const P3 = [[0, -0.6, 12], [0.5, -0.25, 14], [1, 0.1, 12], [2, 0.55, 9], [2.5, 0.25, 7], [3, -0.15, 5]];
const P4 = [[0, 0.55, 2], [1, 0.05, 5], [2, -0.45, 7], [2.5, -0.65, 5], [3.25, 0.0, 0]];
export const LULLABY = [P1, P2, P3, P4];

export const REGIONS = [ // mus: nhạc của vùng
  { id: 'dawn', name: 'Bến Mây', line: 'học nghe', mus: 'dawn' },
  { id: 'sen', name: 'Đầm Sen', line: 'học đợi', mus: 'dawn' },
  { id: 'dusk', name: 'Ruộng Trời', line: 'học buông', mus: 'dusk' },
  { id: 'suong', name: 'Vịnh Sương', line: 'học nhớ', mus: 'night' },
  { id: 'storm', name: 'Cửa Giông', line: 'học giữ', mus: 'storm' },
  { id: 'hoi', name: 'Phố Đèn', line: 'học sẻ chia', mus: 'dusk' },
  { id: 'sao', name: 'Sông Ngân', line: 'học nối', mus: 'night' },
  { id: 'night', name: 'Đêm Trăng', line: 'học lặng yên', mus: 'night' },
];

// act: kiểu màn (hàm cùng tên trong acts.js) · luat: luật mới dạy ở màn này (có thẻ hình) · ong: lời ông · xong: lời khép màn
export const STAGES = [
  // ---- Bến Mây: học nghe ----
  { id: 'com', r: 0, act: 'com', luat: 'hat', name: 'Cá cơm bạc', sub: 'đi cả đàn, hát rất khẽ', viec: 'Bay theo đốm sáng', ong: 'Muốn gọi ai, nghe họ hát trước đã.', xong: 'Chúng không cắn câu. Chúng đi theo.', spb: 60 / 72, voice: 'com', wide: 1.15,
    songs: [[[0, -0.6, 7], [1, 0.0, 9], [2, 0.6, 7]], [[0, 0.7, 7], [1, 0.25, 5], [2, -0.25, 9], [3, -0.7, 7]], P1] },
  { id: 'carp', r: 0, act: 'ca', luat: 'keo', name: 'Cá chép mây', sub: 'thích lượn vòng', viec: 'Hát, rồi giằng dây', ong: 'Nó kéo thì mình kéo lại. Vừa tay thôi.', xong: 'Con cá tự bơi vào ánh đèn.', spb: 60 / 76, voice: 'carp',
    songs: [[[0, 0.55, 7], [1, 0.0, 14], [2, -0.55, 7], [3, 0.0, 2]]],
    tug: { time: 9, speed: 0.46, moves: [{ x: 0.7, y: 0.45, t: 2.8 }, { x: 0.1, y: 0.62, t: 3.0, cir: 0.24, w: 1.7 }, { x: 0.8, y: 0.35, t: 2.6 }, { x: 0, y: 0.5, t: 2.4 }] } },
  { id: 'lao', r: 0, act: 'ca', name: 'Chép râu bạc', sub: 'già hơn cả bến thuyền', viec: 'Bài hát dài, con cá nặng', ong: 'Con này biết thuyền nhà mình. Con cứ hát, nó nhận ra.', xong: 'Nó đi một vòng quanh thuyền, như đếm xem còn thiếu ai.', spb: 60 / 72, voice: 'carp',
    songs: [P2, [[0, -0.7, 5], [1, -0.35, 12], [2, 0.0, 7], [3, 0.35, 12], [4, 0.7, 5]], [[0, 0.65, 14], [1, 0.2, 9], [1.5, 0.0, 7], [2, -0.2, 9], [3, -0.65, 14]]],
    tug: { time: 13, speed: 0.50, moves: [{ x: 0.75, y: 0.4, t: 2.6 }, { x: 0, y: 0.55, t: 4.2, cir: 0.36, w: 1.7 }, { x: 0.85, y: 0.65, t: 2.2, v: 1.15 }, { x: 0.3, y: 0.25, t: 2.2 }] } },
  // ---- Đầm Sen: học đợi ----
  { id: 'hung', r: 1, act: 'hung', luat: 'hung', name: 'Sương trên lá', sub: 'rơi lúc trời vừa sáng', viec: 'Hứng những giọt sương', ong: 'Giọt nào rơi cũng tới tay. Con đợi nó.', xong: 'Sương đầy một chum. Trà của ông ngày trước pha bằng thứ này.', hung: { n: 14, every: 1.25, fall: 0.25, sway: 0.10 } },
  { id: 'dan', r: 1, act: 'dan', luat: 'dan', name: 'Đàn cá con', sub: 'chưa biết đường về', viec: 'Dắt đàn đi, bay chậm thôi', ong: 'Đi chậm thôi. Có đứa đang theo sau con đấy.', xong: 'Đủ cả đàn. Không sót đứa nào.', way: [[-0.5, 0.45], [0.1, 0.68], [0.75, 0.5], [0.35, 0.25], [-0.35, 0.3], [-0.8, 0.6], [-0.2, 0.85], [0.5, 0.75], [0.0, 0.45]] },
  { id: 'thia', r: 1, act: 'ca', name: 'Cá lia thia', sub: 'đẹp mà hay trở mặt', viec: 'Nó quay đầu, con quay theo', ong: 'Cá lia thia hay trở mặt. Nó quay đâu, con quay đó.', xong: 'Xoè vây một cái chào rồi mới chịu theo.', spb: 60 / 80, voice: 'nguyet',
    songs: [[[0, -0.5, 9], [0.5, 0.0, 12], [1, 0.5, 9], [2, 0.0, 5], [3, -0.5, 9]], [[0, 0.6, 5], [1, -0.2, 7], [1.5, 0.3, 12], [2, -0.5, 14], [3, 0.2, 9]]],
    tug: { time: 11.5, speed: 0.50, flip: 3.3, moves: [{ x: 0.8, y: 0.5, t: 3.4 }, { x: 0.7, y: 0.35, t: 3.2 }, { x: 0.75, y: 0.68, t: 3.2 }] } },
  // ---- Ruộng Trời: học buông ----
  { id: 'chuon', r: 2, act: 'ca', luat: 'buong', name: 'Cá chuồn gió', sub: 'nhảy lúc không ai ngờ', viec: 'Loé trắng thì buông', ong: 'Nó nhảy thì con buông. Đừng tiếc.', xong: 'Buông đúng lúc, dây còn nguyên.', spb: 60 / 84, voice: 'chuon',
    songs: [P3], tug: { time: 11, speed: 0.54, leapEvery: 4.6, moves: [{ x: 0.85, y: 0.3, t: 2.2 }, { x: 0.3, y: 0.4, t: 2.0 }, { x: 0.8, y: 0.5, t: 2.2, v: 1.1 }, { x: 0, y: 0.35, t: 1.8 }] } },
  { id: 'nhay', r: 2, act: 'nhay', luat: 'nhip', name: 'Nhảy dây', sub: 'cả bầy chuồn rủ nhau', viec: 'Buông đúng lúc chúng nhảy', ong: 'Giữ, buông, giữ, buông. Như nhảy dây ấy.', xong: 'Chúng cười. Cá chuồn cười nghe như gió qua rạ.', spb: 60 / 76, beats: [3, 7, 11, 15, 18, 21, 24, 27, 30, 32, 34, 36, 38, 40] },
  { id: 'duoi', r: 2, act: 'ca', name: 'Cá đuối chiều', sub: 'nặng như một buổi chiều', viec: 'Kéo lâu, buông đúng', ong: 'Con này không dữ. Nó chỉ nặng. Con đợi nó.', xong: 'Nó bay dưới thuyền, che cho mình một khoảng gió.', spb: 60 / 72, voice: 'duoi',
    songs: [P4, [[0, -0.7, 12], [1, -0.3, 5], [1.5, 0.0, 2], [2, 0.3, 5], [3, 0.7, 14]]],
    tug: { time: 14, speed: 0.42, leapEvery: 7.0, leapDur: 1.1, low: 0.02, mid: 0.66, far: 1.06, moves: [{ x: 0.7, y: 0.08, t: 3.4 }, { x: 0.5, y: 0.6, t: 3.0 }, { x: 0.85, y: 0.12, t: 3.0, v: 1.15 }, { x: 0, y: 0.45, t: 3.4, cir: 0.2, w: 1.3 }] } },
  // ---- Vịnh Sương: học nhớ ----
  { id: 'nho', r: 3, act: 'nho', luat: 'nho', name: 'Tiếng ai trong sương', sub: 'nghe mà không thấy', viec: 'Đốm sáng tắt, con tự nhớ', ong: 'Sương xuống thì nhắm mắt mà nghe.', xong: 'Tiếng hát lùi vào sương. Hình như nó vừa gật đầu.', spb: 60 / 66, voice: 'rua', hide: true,
    songs: [[[0, -0.6, 5], [1, 0.0, 9], [2, 0.6, 5]], [[0, 0.6, 9], [1, 0.0, 5], [2, -0.6, 12]], [[0, -0.7, 7], [1, -0.2, 14], [2, 0.3, 7], [3, 0.7, 12]]] },
  { id: 'hac', r: 3, act: 'hac', luat: 'guong', name: 'Múa với hạc', sub: 'như soi vào gương', viec: 'Bay đối xứng với hạc', ong: 'Hạc sang trái thì con sang phải. Múa là vậy.', xong: 'Hạc cúi đầu. Ông từng cúi chào nó y như thế.', spb: 60 / 60, voice: 'hac',
    songs: [[[0, -0.35, 7], [1, -0.7, 12], [2, -0.35, 17], [3, -0.12, 12], [4, -0.35, 7]], [[0, -0.2, 5], [1, -0.75, 9], [2, -0.2, 14], [3, -0.75, 17], [4, -0.3, 12]], [[0, -0.6, 14], [1, -0.15, 9], [2, -0.6, 5], [3, -0.8, 12], [4, -0.4, 17], [5, -0.12, 9]]] },
  { id: 'rua', r: 3, act: 'rua', name: 'Cụ Rùa', sub: 'nhớ hết những gì từng nghe', viec: 'Nhớ bài hát, rồi giằng dây', ong: 'Cụ Rùa nhớ hết. Con hát sai, cụ hát lại cho nghe.', xong: 'Trên lưng cụ còn khắc một nét. Nét chữ của ông.', spb: 60 / 60, voice: 'rua', hide: true,
    songs: [[[0, 0.6, 5], [1, 0.1, 12], [2, -0.6, 7]], [[0, -0.65, 9], [1, -0.2, 5], [2, 0.3, 14], [3, 0.7, 9]]],
    tug: { time: 15, speed: 0.30, low: 0.12, mid: 0.70, far: 1.12, moves: [{ x: 0.6, y: 0.3, t: 4.2 }, { x: 0.1, y: 0.55, t: 4.4, cir: 0.22, w: 1.0 }, { x: 0.7, y: 0.45, t: 4.0 }] } },
  // ---- Cửa Giông: học giữ ----
  { id: 'neo', r: 4, act: 'neo', luat: 'gio', name: 'Neo diều', sub: 'cơn gió đầu của mùa giông', viec: 'Gió đẩy, kéo diều về chỗ sáng', ong: 'Gió đẩy thì mình đứng cho vững.', xong: 'Gió đi rồi. Con còn đây.', neo: { need: 4.6, gust: 0.62, every: 2.2, spots: [[-0.35, 0.55], [0.45, 0.42], [0.0, 0.70]] } },
  { id: 'set', r: 4, act: 'hung', luat: 'set', name: 'Hứng lửa trời', sub: 'nhặt giữa hai tiếng sét', viec: 'Hứng đốm sáng, tránh cột sét', ong: 'Sét không đánh lén. Mây rực chỗ nào, nó đánh chỗ đó.', xong: 'Đầy một vạt áo lửa trời. Không cháy sợi nào.', hung: { n: 15, every: 1.45, fall: 0.27, sway: 0.16, bolts: 4.0, boltWarn: 1.45 } },
  { id: 'rong', r: 4, act: 'rong', name: 'Vũ Môn', sub: 'cổng của những con cá gan lì', viec: 'Đưa cá chép vượt giông', ong: 'Có con phải đi qua giông mới thành rồng.', giua: 'Qua được rồi.', xong: 'Giông tan. Rồng đi trước dẫn đường.', spb: 60 / 92, voice: 'carp', name1: 'Cá chép vượt giông', sub1: 'đang tìm Vũ Môn', name2: 'Rồng', sub2: 'vừa mới hoá',
    songs: [[[0, 0.6, 2], [0.5, 0.3, 7], [1, 0.0, 12], [1.5, -0.35, 14], [2, -0.7, 9], [3, -0.1, 12]]],
    tug: { time: 7.5, speed: 0.55, gust: 0.08, moves: [{ x: 0.8, y: 0.35, t: 2.0 }, { x: 0.1, y: 0.6, t: 2.4, cir: 0.25, w: 2.2 }, { x: 0.85, y: 0.5, t: 1.9 }] },
    tug2: { time: 15, speed: 0.55, gust: 0.08, bolts: 4.0, leapEvery: 7.4, mid: 0.66, far: 1.04, moves: [{ x: 0.85, y: 0.3, t: 2.2 }, { x: 0.2, y: 0.6, t: 3.0, cir: 0.30, w: 1.9 }, { x: 0.9, y: 0.6, t: 2.2, v: 1.1 }, { x: 0, y: 0.25, t: 2.0 }] } },
  // ---- Phố Đèn: học sẻ chia ----
  { id: 'lua', r: 5, act: 'lua', luat: 'lua', name: 'Chia lửa', sub: 'phố chưa nhà nào lên đèn', viec: 'Lấy lửa ở đèn thuyền, đem lên thắp', ong: 'Chia lửa cho người ta, đèn mình có tối đi đâu.', xong: 'Tám nhà sáng. Có người ra cửa vẫy tay.', lua: { par: 3, burn: 5.6, lamps: [[-0.85, 0.42], [-0.55, 0.66], [-0.2, 0.82], [0.15, 0.62], [0.45, 0.80], [0.85, 0.66], [0.72, 0.38], [-0.45, 0.34]] } },
  { id: 'ruoc', r: 5, act: 'ruoc', luat: 'lai', name: 'Rước đèn', sub: 'cả xóm thuyền đi một hàng', viec: 'Lái thuyền theo hàng đèn', ong: 'Đường nào có đèn thì đi đường đó.', xong: 'Trẻ con chạy theo tới tận cuối bến.', ride: { v0: 9, v1: 8 }, rows: [[2.6, [], 0.0], [4.6, [-0.8], 0.3], [6.4, [0.75], -0.25], [8.2, [0.0], 0.62], [10.0, [0.8, -0.05], -0.55], [11.8, [-0.9, 0.5], -0.15], [13.6, [-0.35, 0.95], 0.35], [15.4, [0.2, -0.95], -0.4], [17.2, [-0.75, 0.75], 0.0], [19.0, [0.35], -0.35], [20.8, [-0.6, 0.9], 0.2], [22.6, [0.0, -0.95], 0.62], [24.4, [], 0.1]] },
  { id: 'pho', r: 5, act: 'lua', name: 'Cả phố lên đèn', sub: 'thuyền trôi, đèn cũng trôi', viec: 'Thắp mười lăm ngọn đèn trôi', ong: 'Nhà nào sáng đèn là nhà đó đợi người về.', xong: 'Pháo hoa. Lâu lắm rồi phố mới đông như vậy.', phao: true, lua: { par: 6, burn: 6.0, lamps: [[-0.25, 0.94, 0.08], [0.32, 0.46, 0.08], [-0.26, 0.28, 0.08], [-0.9, 0.36, 0.10], [-0.7, 0.62, 0.12], [-0.4, 0.80, 0.10], [-0.1, 0.56, 0.16], [0.2, 0.84, 0.12], [0.5, 0.60, 0.16], [0.85, 0.78, 0.08], [0.9, 0.46, 0.10], [0.62, 0.30, 0.10], [-0.5, 0.40, 0.14], [0.05, 0.36, 0.10], [-0.8, 0.86, 0.08]] } },
  // ---- Sông Ngân: học nối ----
  { id: 'gau', r: 6, act: 'sao', luat: 'noi', name: 'Cái Gàu', sub: 'bảy sao múc nước sông Ngân', viec: 'Bay từ sao này sang sao kia', ong: 'Sao xa nhau lắm. Mình nối lại thì thành hình.', xong: 'Cái gàu nghiêng xuống, múc một gàu sương.', sao: { stars: [[-0.92, 0.76], [-0.60, 0.88], [-0.28, 0.80], [0.04, 0.66], [0.12, 0.38], [0.66, 0.32], [0.76, 0.66]], path: [0, 1, 2, 3, 4, 5, 6, 3] } },
  { id: 'nong', r: 6, act: 'sao', luat: 'nhosao', name: 'Thần Nông', sub: 'ông thần của người làm ruộng', viec: 'Sao nháy theo thứ tự, con nhớ lấy', ong: 'Ngày xưa người ta nhìn ông Thần Nông mà biết mùa cấy.', xong: 'Ông Thần Nông ngồi dậy, phủi đất trên áo.', sao: { memory: 1, chunk: 4, stars: [[-0.88, 0.86], [-0.55, 0.70], [-0.90, 0.52], [-0.20, 0.58], [0.05, 0.40], [0.38, 0.28], [0.70, 0.34], [0.90, 0.54], [0.66, 0.66], [0.25, 0.86], [-0.45, 0.30]], path: [0, 1, 3, 4, 5, 6, 7, 8] } },
  { id: 'cau', r: 6, act: 'sao', luat: 'cau', name: 'Cầu Ô Thước', sub: 'mỗi năm bắc một lần', viec: 'Dắt quạ bắc cầu qua sông Ngân', ong: 'Quạ bắc cầu mỗi năm một lần. Năm nay con dắt chúng giúp ông.', xong: 'Hai ngôi sao đi về phía nhau. Cầu quạ kêu răng rắc mà không gãy.', cau: true, sao: { birds: 16, per: 2, lim: 0.56, stars: [[-0.98, 0.34], [-0.66, 0.30], [-0.56, 0.66], [-0.22, 0.52], [0.0, 0.82], [0.22, 0.52], [0.56, 0.66], [0.66, 0.30], [0.98, 0.34]], path: [0, 1, 2, 3, 4, 5, 6, 7, 8] } },
  // ---- Đêm Trăng: học lặng yên ----
  { id: 'sua', r: 7, act: 'sua', luat: 'yen', name: 'Sứa đèn', sub: 'chỉ đến khi ta lặng yên', viec: 'Đưa diều vào vòng sáng, giữ thật yên', ong: 'Trong tối, đứng yên cũng là một cách gọi.', xong: 'Đèn của chúng soi được cả đường về.' },
  { id: 'ru', r: 7, act: 'ru', name: 'Bài ru', sub: 'ông đã đi theo tiếng hát này', viec: 'Hát trọn bài ru của ông', ong: 'Cá Ông không ai câu được. Chỉ đi theo được thôi.', xong: 'Nó thuộc cả bài. Chỉ có ông mới hát cho nó nghe như vậy.', spb: 60 / 66, voice: 'ong', songs: [P1, P2, P3, P4] },
  { id: 'ong', r: 7, act: 'ong', name: 'Rừng đá', sub: 'Cá Ông kéo thuyền đi', viec: 'Theo Cá Ông qua rừng đá', ong: 'Nó nhận dây rồi. Nó đang kéo mình đi.', ride: {}, rows: [[2.4, [-0.75], 0.25], [4.2, [0.55], -0.35], [5.8, [-0.85, 0.15], 0.72], [7.4, [0.9, -0.1], -0.68], [9.0, [-0.55, 0.55], 0.0], [10.4, [0.0, 0.95], -0.62], [11.8, [-0.9, -0.15], 0.55], [13.2, [0.75, -0.55], 0.1], [14.5, [0.1, -0.95], 0.68], [15.8, [0.9, 0.2], -0.48], [17.0, [-0.75, 0.3], -0.2], [18.2, [-0.25, 0.85], 0.3], [19.4, [0.45, -0.95], -0.25], [20.5, [-0.7, 0.05], 0.62], [21.6, [0.8, -0.35], 0.22], [22.8, [-0.85, 0.6], -0.12], [24.4, [], 0.0]] },
];

// Thẻ luật: hiện lúc gặp lần đầu và trong trang Cách chơi. [chuột / phím] nằm sau dấu |
export const LUAT = {
  hat: { ten: 'Bay theo', chu: 'Đưa diều vào đốm sáng rồi bay theo nó.' },
  keo: { ten: 'Giằng dây', chu: 'Chỗ sáng nằm sau lưng con cá. Đưa diều vào đó thì nó mệt. Dây đỏ là kéo xa quá.' },
  hung: { ten: 'Hứng', chu: 'Đưa diều chạm vào giọt sáng trước khi nó rơi xuống mây.' },
  dan: { ten: 'Dắt đàn', chu: 'Bay chậm thì cả đàn theo kịp. Lỡ nhanh thì dừng lại đợi.' },
  buong: { ten: 'Buông', chu: 'Cá loé trắng là sắp nhảy: nhấc tay ra. Nó rơi xuống thì chạm lại.|Cá loé trắng là sắp nhảy: bấm chuột (hoặc phím cách) để buông.' },
  nhip: { ten: 'Buông theo nhịp', chu: 'Vòng sáng khép lại là lúc cá nhảy: nhấc tay ra rồi chạm lại.|Vòng sáng khép lại là lúc cá nhảy: bấm chuột (hoặc phím cách).' },
  nho: { ten: 'Nhớ đường bay', chu: 'Đốm sáng bay một lần rồi tắt. Bay lại đúng đường nó vừa bay.' },
  guong: { ten: 'Soi gương', chu: 'Hạc bay bên trái, diều bay đúng như vậy ở bên phải.' },
  gio: { ten: 'Gió giật', chu: 'Vệt gió thổi về đâu, diều sắp bị đẩy về đó. Kéo ngược lại, giữ trong chỗ sáng.' },
  set: { ten: 'Cột sét', chu: 'Cột đỏ hiện ở đâu, sét đánh xuống đó. Bay ra khỏi cột.' },
  lua: { ten: 'Chia lửa', chu: 'Hạ diều xuống gần đèn thuyền để lấy lửa, rồi bay lên thắp các ngọn đèn. Mỗi lần lấy được ba ngọn lửa.' },
  lai: { ten: 'Lái thuyền', chu: 'Rê sang hai bên để thuyền đi qua các vòng sáng.' },
  noi: { ten: 'Nối sao', chu: 'Bay tới ngôi sao đang nháy. Dây diều sẽ nối chúng lại.' },
  nhosao: { ten: 'Nhớ thứ tự', chu: 'Bốn ngôi sao nháy lần lượt rồi tắt. Nối lại đúng thứ tự đó.' },
  cau: { ten: 'Bắc cầu', chu: 'Bay chậm cho quạ theo kịp. Tới mỗi ngôi sao, hai con ở lại làm nhịp cầu.' },
  yen: { ten: 'Lặng yên', chu: 'Đưa diều vào vòng sáng rồi đừng rê nữa. Đợi sứa tới.' },
};

export const PROLOGUE = ['Ông ngoại tôi là người câu mây cuối cùng của làng.', 'Một đêm trăng, ông thả diều rồi đi mãi chưa về.', 'Sáng nay, con diều của ông tự trôi về bến. Dây vẫn còn ấm.', 'Trong thuyền có cuốn sổ. Tám vùng trời, tám điều ông dặn.'];
export const ENDING = ['Từ hôm đó, hễ trời nổi gió, tôi lại nghe tiếng sáo diều.', 'Dây không đứt.', 'Chỉ là dài ra thôi.'];
