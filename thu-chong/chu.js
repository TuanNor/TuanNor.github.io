// Chữ trong game, hai thứ tiếng
const CHU = {
  vi: {
    boss: 'Kẻ Xóa Băng', hp: 'Máu của bạn', early: 'Sớm', late: 'Trễ', hit: 'Đánh', names: ['Trống', 'Bass', 'Guitar', 'Sáo'], roles: ['chém gần', 'khiên chặn đạn', 'bắn từ xa', 'hồi máu'],
    keys: 'Di chuyển: WASD hoặc mũi tên. Đánh: phím cách hoặc J. Chọn băng thu đè: 1–4.',
    intro: 'Mỗi tiếng mõ là một lần đánh. Bấm khi vòng màu khép chạm vạch trắng quanh người. Cứ 8 giây, bản thu của chính bạn ở lại đánh cùng bạn.',
    touch: 'Tay trái kéo ở bất cứ đâu bên trái để đi, tay phải chạm bên phải để đánh.', play: 'Bắt đầu thu', doc: 'Tài liệu thiết kế', note: 'Nhớ bật tiếng. Nhạc là bản tạm, nhạc chính thức làm trong REAPER.',
    paused: 'Tạm dừng', resume: 'Chơi tiếp', again: 'Đánh lại từ đầu', cal: 'Chỉnh nhịp: nếu bấm đúng mà game hay báo trễ, bấm dấu cộng.', lost: 'Hết băng', retry: 'Thu lại', won: 'Bài này do bạn đánh', more: 'Thu bài khác',
    warm: 'Tập bấm: vạch quanh người sáng là đánh', count: n => 'Vào trận sau ' + n, r0: 'Đang thu Trống: lại gần boss mà đánh', r1: 'Đó là bạn của 8 giây trước! Giờ cầm Bass', rec: (n, r) => `Đang thu ${n}: ${r}`,
    full: 'Băng đầy! Chạm dải băng muốn thu đè', p2: 'Boss bắt đầu di chuyển, bản thu cũ sẽ đánh hụt', aim: n => `Nam châm nhắm vào bản ${n}! Chạy ra đỡ`, end: 'Nghe lại đi, cả ban này là bạn',
    perfect: 'Chuẩn!', sLate: 'Hơi trễ', sEarly: 'Hơi sớm', off: 'Lệch', far: 'Xa quá', saved: 'Đỡ được!', broke: 'Vỡ băng', chord: 'Hòa âm ×',
    lostMsg: (l, p) => `Bạn trụ được ${l} vòng, boss còn ${p}% máu.`, st: ['Thời gian', 'Phách có tiếng trong bài', 'Bấm trúng nhịp', 'Độ lệch trung bình', 'Độ đều tay', 'Bản thu bị vỡ'], sec: ' giây', lt: 'trễ', er: 'sớm',
  },
  en: {
    boss: 'The Tape Eraser', hp: 'Your health', early: 'Early', late: 'Late', hit: 'Hit', names: ['Drums', 'Bass', 'Guitar', 'Flute'], roles: ['close slash', 'bullet shield', 'long shot', 'healing'],
    keys: 'Move: WASD or arrows. Hit: Space or J. Pick a tape to overdub: 1–4.',
    intro: 'Every woodblock tick is one hit. Press when the coloured ring closes onto the white line around you. Every 8 seconds, your own recording stays and fights beside you.',
    touch: 'Left thumb: drag anywhere on the left to move. Right thumb: tap the right side to hit.', play: 'Start recording', doc: 'Design document (Vietnamese)', note: 'Turn your sound on. The music is a placeholder; the final score is being made in REAPER.',
    paused: 'Paused', resume: 'Resume', again: 'Restart', cal: 'Timing: if you press right but often read as late, tap plus.', lost: 'Out of tape', retry: 'Record again', won: 'You played all of this', more: 'Record another',
    warm: 'Warm-up: hit when the ring around you lights up', count: n => 'Starting in ' + n, r0: 'Recording Drums: get close and hit', r1: 'That is you, 8 seconds ago! Now take the Bass', rec: (n, r) => `Recording ${n}: ${r}`,
    full: 'Tape full! Tap a track to overdub it', p2: 'The boss starts moving, old takes will miss', aim: n => `The magnet targets ${n}! Go block it`, end: 'Listen back: the whole band is you',
    perfect: 'Perfect!', sLate: 'Late', sEarly: 'Early', off: 'Off beat', far: 'Too far', saved: 'Saved!', broke: 'Tape broken', chord: 'Harmony ×',
    lostMsg: (l, p) => `You lasted ${l} loops. The boss had ${p}% health left.`, st: ['Time', 'Beats heard in your song', 'Hits on beat', 'Average offset', 'Steadiness', 'Takes broken'], sec: ' s', lt: 'late', er: 'early',
  },
};
let LANG = 'vi';
try { LANG = localStorage.getItem('thuchong-lang') || localStorage.getItem('lang') || LANG; } catch (e) {}
if (!CHU[LANG]) LANG = 'vi';
const L = () => CHU[LANG];
