// BN1 — Anh Tám Deadline, thằn lằn văn phòng: ca dạy chơi. (Studio Đỏ - bot trùm giữ file này)
// Chưa bị RẮC cú nào thì anh cứ quay lưng gõ phím, không đánh ai. RẮC rồi thì đòn vào từng cái một, thưa, cho tới khi người chơi RẮC được chuỗi 2.
// Đòn nào cũng là một tật của dân văn phòng; khớp nào khỏi thì tật chỗ đó hết.
// Pha 2: việc mới cứ rơi xuống lưng (khớp đã khỏi cứng lại), bắn rớt được khi nó còn trên trời. Pha 3: tắt máy, hết việc, chỉ còn thở dài.
import { damp, angDiff, lerp } from '../../core/math.js';
import { ST } from '../spine.js';
import { giay, nghi, dien, lay, het, ho, quayVe, lech, xa, toi, don, loi, danh, chumDan, nhac } from './nghe.js';

const VIEC = { cho: 5.5, roi: 3.6, hp: 70, toiDa: 6, cung: 0.8 };   // mấy giây một xấp · rơi trong bao lâu · bắn bao nhiêu thì rách · tối đa mấy xấp trúng lưng · khớp cứng lại bao nhiêu phần
const PI = Math.PI, GIAY_TO = ['của anh Ba', 'của chị Tư', 'của sếp', 'gấp!', 'bản cuối', 'bản cuối 2', 'bản cuối thiệt', 'gấp nữa!'];

export default {
  id: 'b1', so: 1, studio: 'do', ten: 'Anh Tám Deadline', loai: 'Thằn lằn văn phòng', benh: 'Cổ rùa, vẹo lưng vì ngồi 14 tiếng',
  ganh: 'Việc của cả phòng, vì ai nhờ cũng gật',
  arena: { hw: 17, hd: 12 }, start: { x: 0, z: -5.5, ang: -PI / 2 }, playerStart: { x: 0, z: 9.5 },
  nodes: [
    { id: 'dau', r: 1.35, y: 1.5 },
    { id: 'co1', r: 0.95, y: 1.5, hp: 200, kink: 1 }, { id: 'co2', r: 1.1, y: 1.6, hp: 210, kink: 1 },
    { id: 'vai', r: 1.5, y: 1.7, hp: 230, kink: 0.7 }, { id: 'lung', r: 1.7, y: 1.8, hp: 230, kink: 0.9 }, { id: 'hong', r: 1.5, y: 1.6, hp: 225, kink: 0.8 },
    { id: 'duoi1', r: 1.05, y: 1.1, hp: 175, kink: 1 }, { id: 'duoi2', r: 0.8, y: 0.8, hp: 150, kink: 1 },
    { id: 'duoi3', r: 0.52, y: 0.5 }, { id: 'duoi4', r: 0.28, y: 0.3 },
  ],
  chains: [{
    name: 'song', nodes: ['dau', 'co1', 'co2', 'vai', 'lung', 'hong', 'duoi1', 'duoi2', 'duoi3', 'duoi4'], gap: [1.5, 1.35, 1.7, 2.1, 2.1, 1.8, 1.55, 1.3, 1.1, 1],
    driver: 3, neck: 0.9, maxBend: 0.55, align: 1.3, wave: { amp: 0.12, len: 0.7, speed: 5 },
    // đuôi cong vồng sang một bên lúc lấy đà rồi quất hẳn sang bên kia
    swing: (b, k) => (b.d.quat && k > 2 ? (b.d.quat === 1 ? -2.6 : 16) * b.d.benDuoi : 0),
  }],
  phases: [{ joints: ['lung', 'hong', 'duoi1', 'duoi2'] }, { joints: ['co1', 'co2', 'vai'] }], phaseDur: [2.4, 3.4],
  nhac: { a: 'b1a', b: 'b1b' }, tam: 'duoi2',                                      // RẮC toàn thân chạy từ đuôi lên tới cổ: cái cổ rùa thẳng ra sau cùng

  loiVao: ['Chờ anh xíu, gửi nốt cái mail này thôi.', 'Đau lưng hả? Đau từ hồi quý ba lận.'],
  loiKhoi: ['Ủa… ngoài kia trời sáng rồi hả?', 'Thôi, hôm nay anh về đúng giờ.'],
  thoai: {
    day: ['Khoan, anh đang dở tay.', 'Ủa, ai xoa dưới đuôi vậy? Làm tiếp đi.'],
    rac: ['Ui da! Ủa… mà đã ghê.', 'Ngồi thẳng được luôn nè. Lạ ta.'],
    1: ['Dạ sếp, em làm liền đây ạ!', 'Ly cà phê thứ tám. Hay thứ chín ta?', 'Họp mười lăm phút. Hai tiếng sau…'],
    2: ['Trễ rồi! Tránh ra cho anh chạy!', 'Bản cuối. Bản cuối 2. Bản cuối thiệt.', 'Ai nhờ anh cũng gật. Riết gù luôn.', 'Ủa, anh quay cổ qua trái được rồi!'],
    viec: ['Dạ được, để em làm luôn cho!', 'Thêm một việc nữa hả? Dạ… được.'],
    3: ['Thôi… tắt máy.', 'Cả chồng này, không tờ nào của anh.', 'Anh Ba nhờ. Chị Tư nhờ. Sếp nhờ…', 'Chưa ai hỏi anh có mệt không.', 'Hóa ra buông xuống… nhẹ vậy hả.'],
  },
  danhGia: {
    5: 'Lưng thẳng, cổ ngắn lại, sáu giờ có mặt ở nhà. Con tôi hỏi chú này là ai. Năm sao!',
    4: 'Nắn rất đã. Trừ một sao vì lúc nằm tôi vẫn nghe tiếng mail tới.',
    3: 'Hết đau, nhưng kêu lắt nhắt từng cục, giống y cuộc họp sáng nay.',
    2: 'Nắn lâu quá, tôi nằm trên giường mà trả lời được mười bốn cái mail.',
    1: 'Nắn xong vẫn hơi vẹo. May là tôi quen rồi. Cho xin cái hóa đơn.',
  },
  meo: {
    'Đập phím Enter': 'Thấy phím Enter trồi lên dưới chân thì bước ra, nhớ đổi hướng.',
    'Mưa email': 'Phong bì xếp hàng trước miệng rồi mới bay: nhìn khe mà đứng, càng xa càng rộng.',
    'Quất đuôi': 'Đuôi cong lên là sắp quất: chạy vòng ra trước mặt anh Tám.',
    'Đổ hồ sơ': 'Nhìn mấy ô tròn dưới đất, đứng vào chỗ trống giữa các ô.',
    'Lao vào deadline': 'Bước ngang khỏi dải đỏ. Xong anh Tám đứng thở, cứ thế mà bắn.',
    'Thở dài': 'Đứng ngang hông anh Tám, hơi thở chỉ phả ra trước và sau.',
    'Gục đầu lên phím': 'Chạy ngang ra xa trước mặt anh, dòng chữ trôi rất chậm.',
    'Chồng hồ sơ đổ': 'Chồng giấy nghiêng về phía bạn: chạy ngang, đừng chạy lùi.',
    'Cục Đau nhào': 'Bắn một con là cả đám vỡ theo: dụ chúng tụm lại rồi hãy bắn.',
  },

  init(b) { Object.assign(b.d, { day: true, tap: true, quat: 0, benDuoi: 1, hoso: 1, tat: false, viecT: 4, viecN: 0, viecSo: 0 }); },
  onPhase(b, w, k) {
    if (k === 1 && !w.stats.deaths) b.d.loiT = 3;                       // giao diện đang đọc hai câu chào (loiVao), trùm im tới khi đọc xong
    b.d.quat = 0; b.mood = 'dau'; w.targets.length = 0; if (k > 1 || w.stats.deaths) b.d.day = false;
    // Dạy từng bước: mới đầu chỉ hai khớp đuôi đau và đã mềm sẵn một nửa (qua vạch nặn nên chưa có Cục Đau nào); RẮC được rồi cơn đau mới lộ lên hông và lưng
    if (b.d.day) { b.n('duoi2').hp *= 0.42; b.n('duoi1').hp *= 0.5; b.n('hong').st = b.n('lung').st = ST.LOCK; }
    if (k === 2) { b.goto(0, -3, 3); loi(b, 'rac', 0); }
    if (k === 3) { for (const n of b.sk.treat) n.hp = n.max *= 1.25; b.d.tat = true; b.goto(0, -3.5, 3.2); b.act('tatmay', 2.4); loi(b, '3', 0); }
  },
  onInterrupt(b) { b.d.quat = 0; },
  onCrack(b, w, n, crack) { if (crack.k < crack.n || b.finale) return; if (b.d.day) moLung(b, w); else if (crack.n > 1) b.d.tap = false; loi(b, 'rac', 0); },   // đạp lẻ một khớp cũng tính là đã học xong
  onWin(b) { b.d.hoso = 0; b.d.quat = 0; },
  update(b, w, dt) {
    const d = b.d, T = b.sk.treat; b.hoT = Math.max(0, (b.hoT || 0) - dt); if (b.phase === 2) stepViec(b, w, dt); 
    d.hoso = damp(d.hoso, b.finale ? 1.3 : 1 - 0.75 * T.filter(n => n.st === ST.CURED).length / T.length, 2, dt);
  },

  /** Người chơi rành thì bắn rớt việc mới trước khi nó chạm lưng. */
  goiYBot(b, w, H) { const t = H.ban && w.targets.find(t => t.t > 0.5); return t ? { ban: t, di: Math.hypot(t.x - w.player.x, t.z - w.player.z) > 9 ? t : null } : null; },

  brains: [
    function* pha1(b, w) {
      if (b.d.day) yield* dayChoi(b);
      while (true) {
        const vong = b.d.vong = (b.d.vong || 0) + 1, ranh = b.d.tap ? 3 : vong < 5 ? 1.25 : 0.8;   // còn đang tập thì đòn thưa; sau đó bốn đòn đầu vẫn cách xa cho kịp nhìn
        b.facePlayer(1.1, 1.4); loi(b, '1', 9); yield nghi(b, ranh);
        // đứng sau lưng thì ăn đuôi, còn lại bốc lần lượt
        const sau = lech(b) > 1.7 && xa(w, b.n('hong')) < 8.5 && b.d.dq !== vong - 1;
        if (sau && conDuoi(b)) { b.d.dq = vong; yield* quatDuoi(b, w); } else if (b.d.tap) yield* (vong % 2 ? dapPhim(b, w, 1) : phunMail(b, w, [4], 1.8)); else yield* danh(b, w, P1, 'p1');
      }
    },
    function* pha2(b, w) {
      while (true) {
        const moi = (b.d.v2 = (b.d.v2 || 0) + 1) < 4, tap = b.d.tap || moi;                      // ba đòn đầu của pha 2 cũng vào từng cái một, rồi mới dồn
        b.facePlayer(1.6, 2.4); loi(b, '2', 8); yield nghi(b, b.d.tap ? 2.6 : moi ? 1.8 : 0.65);
        if (tap) yield* danh(b, w, TAP, 'tap'); else yield* danh(b, w, P2, 'p2');
      }
    },
    function* pha3(b, w) {                                                                       // tắt máy rồi: chậm, rộng, chỉ còn thở dài
      while (true) { b.facePlayer(0.35, 0.5); loi(b, '3', 7); yield nghi(b, 1); yield* danh(b, w, P3, 'p3'); }
    },
  ],
};

/** Hết phần dạy: hông và lưng cũng đau, anh Tám quay lại. */
function moLung(b, w) { b.d.day = false; for (const id of ['hong', 'lung']) if (b.n(id).st === ST.LOCK) b.n(id).st = ST.STIFF; w.emit('moKhop', { nodes: [b.n('hong').i, b.n('lung').i] }); }

// ------------------------------------------------------------ VIỆC MỚI (pha 2)
/** "Ting!" — đồng nghiệp ném thêm một xấp việc. Nó lơ lửng rơi xuống một khớp đã khỏi; bắn rách thì thôi, để rơi trúng thì khớp đó cứng lại. */
function stepViec(b, w, dt) {
  const d = b.d, N = b.sk.nodes;
  if (b.stunT <= 0) d.viecT -= dt;
  if (d.viecT <= 0 && d.viecN < VIEC.toiDa) {
    const J = ['lung', 'hong', 'duoi1', 'duoi2'].map(id => b.n(id)).filter(n => n.st === ST.CURED && !w.targets.some(t => t.node === n.i)); d.viecT = VIEC.cho;
    for (let i = d.viecSo ? 2 : 1; i > 0 && J.length; i--) {                          // lần đầu một xấp, các lần sau hai xấp một lượt: chọn xấp nào mà bắn
      const n = J.splice(Math.floor(w.rng.next() ** 1.6 * J.length), 1)[0], hp = VIEC.hp * w.D.hp, so = ++d.viecSo;
      w.targets.push({ id: 'viec' + so, kind: 'viec', node: n.i, x: n.x, z: n.z, y: 7, r: 1.25, bias: -2.2, off: false, t: 0, dur: VIEC.roi * w.D.tele, hp, max: hp, chu: GIAY_TO[so % GIAY_TO.length], onHit: trungViec });
      w.emit('viecToi', { id: 'viec' + so, node: n.i, dur: VIEC.roi * w.D.tele }); nhac(b, 'viec', 'Việc mới rơi xuống lưng anh Tám kìa! Bắn rách nó trên trời.');
    }
  }
  for (const t of w.targets) {
    const n = N[t.node]; t.t += dt; t.x = n.x; t.z = n.z; t.y = lerp(7, n.y + n.r, Math.min(1, t.t / t.dur)); if (t.t < t.dur || t.xong) continue;
    t.xong = true; d.viecN++; if (n.st === ST.CURED) { n.st = ST.STIFF; n.hp = n.max * VIEC.cung; n.kv += 9; } w.emit('viecRoi', { node: n.i, x: n.x, z: n.z }); loi(b, 'viec', 0);
  }
  w.targets = w.targets.filter(t => !t.xong);
}
function trungViec(t, w, amt) { t.hp -= amt; if (t.hp > 0) return w.emit('viecTrung', { id: t.id, x: t.x, z: t.z, y: t.y, k: t.hp / t.max }); t.xong = true; w.emit('viecVo', { id: t.id, x: t.x, z: t.z, y: t.y }); w.oil(t.x, t.z, 2); w.oil(t.x, t.z, 2); }

// ------------------------------------------------------------ CHIÊU
const conDuoi = b => !b.cured('duoi1') || !b.cured('duoi2');
const P1 = [
  { lam: (b, w) => dapPhim(b, w, 1) },
  { lam: (b, w) => phunMail(b, w, [5], 1.5) },
  { con: conDuoi, lam: quatDuoi },
  { con: b => !b.cured('lung') || !b.cured('hong'), lam: (b, w) => runLung(b, w, 4) },
  { lam: (b, w) => dapPhim(b, w, 2) },
];
const P2 = [
  { con: b => !b.cured('co2'), lam: function* (b, w) { yield* lao(b, w); yield* ho(b, 'thohonhen', 1.5); } },
  { con: b => !b.cured('co1'), lam: function* (b, w) { yield* phunMail(b, w, [5, 4], 1.65); yield 0.5; } },
  { con: b => !b.cured('vai'), lam: (b, w) => dapPhim(b, w, 3) },
  { con: b => !b.cured('co2'), lam: function* (b, w) { yield* lao(b, w); yield 0.1; yield* lao(b, w, 0.7); yield* ho(b, 'thohonhen', 1.9); } },
  { con: b => !b.cured('co1') && !b.cured('vai'), lam: function* (b, w) { yield* phunMail(b, w, [5], 1.5); yield 0.3; yield* dapPhim(b, w, 2); } },
  { con: conDuoi, lam: quatDuoi },
  { con: b => !b.cured('lung') || !b.cured('hong'), lam: (b, w) => runLung(b, w, 4) },
];
const TAP = [                                                                                    // đầu pha 2, và cả pha 2 của người chưa gom được chuỗi 2: từng đòn một, đứng yên giữa khe phong bì cũng không trúng
  { con: b => !b.cured('co1'), lam: (b, w) => phunMail(b, w, [4], 1.8) },
  { con: b => !b.cured('vai'), lam: (b, w) => dapPhim(b, w, 1) },
  { con: b => !b.cured('co2'), lam: function* (b, w) { yield* lao(b, w); yield* ho(b, 'thohonhen', 1.9); } },
];
const P3 = [
  { lam: function* (b, w) { yield* thoDai(b, w, 1); yield 0.8; } },
  { lam: function* (b, w) { yield* gucDau(b, w); yield* ho(b, 'ngugat', 2.2); } },
  { lam: function* (b, w) { yield* doChong(b, w); yield 1.2; } },
  { lam: function* (b, w) { yield* thoDai(b, w, 2); yield* ho(b, 'ngugat', 1.8); } },
];

/** Đang tập (chưa tự gom được chuỗi 2): mọi đòn báo lâu hơn chừng này lần; ba đòn đầu của pha 2 cũng lâu hơn một chút. */
const cham = b => (b.d.tap ? 1.3 : b.phase === 2 && b.d.v2 < 4 ? 1.15 : 1);
/** Chưa bị RẮC cú nào: cắm mặt gõ phím, không đánh ai. */
function* dayChoi(b) {
  let i = 0; b.idle(); while (b.d.day) { if (i++) loi(b, 'day', 9); b.act('gophim', 1.6); yield giay(b, 1.6); }
  b.facePlayer(1.6, 0.6); yield 1;
}
function* dapPhim(b, w, n = 1, tele = 0.92) {
  let h; b.idle(); tele *= cham(b); if (b.d.tap) n = 1;
  for (let i = 0; i < n; i++) {
    const q = don(w, i ? 0.22 : 0);                                                              // cú sau đón đầu: chạy thẳng mãi là dính
    h = w.hz.circle({ x: q.x, z: q.z, r: 2.3, tele, life: 0.16, style: 'phim', chu: 'ENTER', ten: 'Đập phím Enter', onLive: i ? () => b.act('dapphim_ra', 0.3) : undefined });
    if (!i) dien(b, 'dapphim', h); if (i < n - 1) yield giay(b, 0.55);
  }
  yield* het(b, h); yield* ho(b, 'lactay', 1);
}
/** dot = số phong bì mỗi đợt; các đợt cùng khoảng cách góc nên đợt sau lấp đúng khe của đợt trước. */
function* phunMail(b, w, dot, xoe) {
  yield* quayVe(b, 0.8, 3.2, 0.6); b.facePlayer(1.6, 0); const te = 0.4 * cham(b), T = te * w.D.tele; b.act('phunmail', 0.35 + T); yield giay(b, 0.35);
  for (let i = 0; i < dot.length; i++) {                                                         // phong bì xếp hàng trước miệng rồi mới bay: nhìn là thấy khe
    const d = b.n('dau'), a = toi(d, w.player); if (!i) b.idle();
    chumDan(w, { x: d.x, z: d.z, ang: a, n: dot[i], spread: xoe * (dot[i] - 1) / (dot[0] - 1), ra: 2, tele: te, speed: 6.2, r: 0.4, style: 'email', ten: 'Mưa email' });
    yield giay(b, T); b.act('phunmail_ra', 0.3); if (i < dot.length - 1) yield giay(b, 0.12);
  }
  yield 0.7;
}
function* quatDuoi(b, w) {
  const g = b.n('hong'), d = b.d; b.idle(); d.benDuoi = angDiff(g.ang + PI, toi(g, w.player)) >= 0 ? 1 : -1; d.quat = 1;
  const h = dien(b, 'vungduoi', w.hz.arc({ x: g.x, z: g.z, r: 7.2, ang: g.ang + PI, half: 1.2, inner: 0.9, tele: 0.9 * cham(b), life: 0.18, style: 'duoi', ten: 'Quất đuôi', onLive: () => { d.quat = 2; caPhe(b, w); } }));
  yield* het(b, h); yield giay(b, 0.35); d.quat = 0; yield 0.8;
}
/** Chót đuôi cuốn quai ly cà phê: quất là văng, chỗ cà phê đổ thì trơn, chạy chậm. */
function caPhe(b, w) {
  const c = b.n('duoi4'), q = don(w, 0.4, 2);
  w.hz.lob({ x0: c.x, z0: c.z, x: q.x, z: q.z, dur: 0.8, r: 1.6, h: 4, dmg: 0, style: 'caphe', ten: 'Cà phê đổ',
    onLive: h => w.hz.puddle({ x: h.x, z: h.z, r: 2.3, tele: 0, life: 7, kind: 'cham', style: 'caphe', ten: 'Cà phê đổ' }) });
}
function* runLung(b, w, n) {
  b.idle(); yield* lay(b, 'runlung', 1); const L = b.n('lung'), a0 = w.rng.range(0, 6.28);
  for (let i = 0; i < n; i++) {
    const q = i ? { x: w.player.x + Math.cos(a0 + i * 2.1) * w.rng.range(2.9, 4.4), z: w.player.z + Math.sin(a0 + i * 2.1) * w.rng.range(2.9, 4.4) } : don(w, 0.1); w.clampArena(q, 1);
    w.hz.lob({ x0: L.x, z0: L.z, x: q.x, z: q.z, dur: 0.95 + i * 0.12, r: 1.55, h: 6, style: 'hoso', chu: GIAY_TO[(b.d.giay = (b.d.giay ?? -1) + 1) % GIAY_TO.length], ten: 'Đổ hồ sơ' });
  }
  yield 1.5;
}
function* lao(b, w, tele = 0.8) {
  yield* quayVe(b, 0.7, 5, 0.2); const a = b.toPlayer(); b.mood = 'gian'; b.dir(a, -1.8, { turn: 7 }); nhac(b, 'lao', 'Dải đỏ thì bước ngang ra, đừng chạy lùi!', 3.5);
  const h = dien(b, 'lao', w.hz.line({ x: b.x, z: b.z, ang: a, len: 14.5, w: 3.3, tele: tele * cham(b), life: 0.4, style: 'lao', chu: 'DEADLINE', ten: 'Lao vào deadline', follow: () => ({ x: b.x, z: b.z }), onLive: () => b.dir(a, 23, { turn: 0, acc: 16 }) }), 0.5);
  yield* het(b, h); yield giay(b, 0.42); b.idle(); b.mood = 'dau';
}
function* thoDai(b, w, n) {
  for (let i = 0; i < n; i++) {
    b.idle(); const g = b.n('vai');
    const h = dien(b, 'thodai', w.hz.ring({ x: g.x, z: g.z, r0: 1.4, r1: 21, speed: 5.2, w: 1.2, tele: 1.1, style: 'thodai', ten: 'Thở dài', gaps: [{ a: b.ang + PI / 2, half: 0.62 }, { a: b.ang - PI / 2, half: 0.62 }] }), 0.6);
    yield* het(b, h, 0.5);
  }
}
/** Ngủ gục, má đè lên bàn phím: chữ hhhhh bò ra ngoằn ngoèo. */
function* gucDau(b, w) {
  yield* quayVe(b, 0.8, 1.6, 0.7); b.idle(); const g = b.n('dau'), a0 = toi(g, w.player);          // cái trán đập xuống trong vùng đỏ, chữ chạy ra đúng hướng vùng đỏ chỉ
  yield* het(b, dien(b, 'gucdau', w.hz.arc({ x: g.x, z: g.z, r: 4, ang: a0, half: 0.75, inner: 0, tele: 1.2, life: 0.16, style: 'chudai', ten: 'Gục đầu lên phím' }), 1.2));
  for (let i = 0; i < 12; i++) {
    const d = b.n('dau'), a = a0 + Math.sin(i * 0.75) * 0.62;
    w.hz.bolt({ x: d.x + Math.cos(a) * 3.2, z: d.z + Math.sin(a) * 3.2, ang: a, tele: 0.3, speed: 4.4, r: 0.38, life: 7, style: 'chudai', chu: 'h', ten: 'Gục đầu lên phím' }); yield giay(b, 0.1);
  }
}
function* doChong(b, w) {
  b.idle(); const L = b.n('lung'), h = dien(b, 'dochong', w.hz.line({ x: L.x, z: L.z, ang: toi(L, w.player), len: 17, w: 5.2, tele: 1.5, life: 0.3, style: 'hoso', chu: 'của cả phòng', ten: 'Chồng hồ sơ đổ' }), 0.5);
  yield* het(b, h);
}
