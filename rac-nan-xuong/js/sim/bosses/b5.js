// BN5 — Chị Im Lặng, rắn nuốt cục tức. (Studio Đỏ - bot trùm giữ file này)
// Cục tức chạy tới lui trong bụng, qua khớp nào khớp đó cứng lại một phần. RẮC ngay sau lưng nó thì đẩy được nó về phía miệng;
// tới miệng thì chị ho ra, bắn vỡ nó là cả người chị mềm đi. Không bắn kịp thì chị nuốt lại.
import { clamp, damp, angDiff, hyp, sat, TAU } from '../../core/math.js';
import { ST, soften } from '../spine.js';
import { giay, nghi, dien, lay, het, ho, quayVe, toi, don, loi, danh, chumDan, giuAm, nhac } from './nghe.js';

const T = Array.from({ length: 16 }, (_, i) => ({ id: 't' + (i + 1), r: +(1.12 - Math.abs(i - 5) * 0.045).toFixed(3), hp: i < 8 ? 190 : 165, kink: 0.9 }));
const CUC = { v: 1.5, cung: 0.1, nguoi: 0.42, gan: 2.3, hp: 75, moc: 14 };   // tốc độ (khớp/giây) · mỗi giây ở cạnh khớp cứng thì cứng lại bao nhiêu phần · khớp chín nguội thêm bao nhiêu · "sát lưng" là trong mấy khớp · máu cục tức · bao lâu thì lại nuốt cục mới
const THAT = ['Em mệt.', 'Em buồn.', 'Em cũng đau.', 'Sao không ai hỏi?', 'Nghe em nói đi.'];

export default {
  id: 'b5', so: 5, studio: 'do', ten: 'Chị Im Lặng', loai: 'Rắn nuốt cục tức', benh: 'Nghẹn mười sáu đốt vì "em ổn mà"',
  ganh: 'Những câu chưa bao giờ nói ra',
  arena: { hw: 19, hd: 13 }, start: { x: -8.5, z: -0.5, ang: Math.PI }, playerStart: { x: 0, z: 9 }, margin: 1.5,
  nodes: [{ id: 'dau', r: 1.25, y: 1.4 }, ...T, { id: 'chot', r: 0.42, y: 0.4 }],
  chains: [{ name: 'song', nodes: ['dau', ...T.map(t => t.id), 'chot'], gap: 1.45, driver: 0, maxBend: 0.5, align: 0.15, wave: { amp: 0.55, len: 0.62, speed: 4 } }],
  phases: [{ joints: T.slice(8).map(t => t.id) }, { joints: T.slice(0, 8).map(t => t.id) }], phaseDur: [2.4, 3.6],
  nhac: { a: 'b5a', b: 'b5b' }, tam: 't16', nan: [['cuc', 'bam'], ['cuc', 'bam', 'no'], []],              // pha 3 nói thật rồi: không còn Cục Đau nào

  loiVao: ['Em không sao.', 'Thiệt mà. Anh làm gì thì làm đi.'],
  loiKhoi: ['Em hơi buồn. Vậy thôi. Nói ra được rồi.', 'Cơm nguội hết rồi. Mình hâm lại ăn nha.'],
  thoai: {
    1: ['Không có gì đâu.', 'Anh cứ làm việc của anh đi.', 'Nuốt xuống là xong thôi mà.', 'Em có nói gì đâu.'],
    2: ['Sao cũng được.', 'Em có giận đâu.', 'Lần nào cũng vậy thôi mà.', 'Em quen rồi.'],
    ra: ['Khụ… ai cho anh thấy cái đó?', 'Khụ… nó nằm đó lâu lắm rồi.'],
    nuot: ['Không sao, em nuốt lại được.'],
    vo: ['Ơ… nói ra được rồi nè.', 'Nhẹ… nhẹ hẳn luôn.'],
    3: ['Em mệt.', 'Em đợi anh hỏi từ hôm sinh nhật.', 'Nuốt riết, đầy tới cổ luôn rồi.', 'Cũng không phải tại anh hết đâu.', 'Cảm ơn… vì đã chịu nghe.'],
  },
  danhGia: {
    5: 'Lần đầu sau sáu năm tôi nói được câu "em mệt". Tối đó cả nhà ăn cơm nóng. Cảm ơn thầy.',
    4: 'Rất tốt. Còn một chuyện nhỏ, mà lần này tôi nói luôn: ghế phòng chờ hơi cứng.',
    3: 'Cũng được. Không, ý tôi là được thật đó. Cũng được.',
    2: 'Không sao đâu ạ. (Có sao.)',
    1: 'Ừ.',
  },
  meo: {
    'Không sao': 'Ba câu bay thẳng và chậm: bước ngang một bước là qua.',
    'Em ổn': 'Câu này bay vòng rồi mới quẹo vào bạn: chạy liên tục, đừng đứng lại.',
    'Tùy anh': 'Vòng sóng có hai khe, trái hay phải tùy bạn. Chọn sớm rồi đứng vào khe.',
    'Ừ': 'Chị im bặt là sắp có tiếng "Ừ" rất to: chạy hẳn ra khỏi vòng tròn.',
    'Cái liếc': 'Ba tia liếc nối nhau, tia sau nhắm chỗ bạn đang chạy tới: đổi hướng.',
    'Dằn chén': 'Nhìn bóng chén dưới bàn, đứng vào chỗ không có bóng.',
    'Siết lòng': 'Chạy ra chỗ hở giữa đầu và đuôi, hoặc lướt xuyên qua thân.',
    'Bỏ đi một mạch': 'Bước ngang khỏi dải đỏ. Chị đi rồi thì cứ đuổi theo mà bắn.',
    'Lời nói thật': 'Chữ to nhưng trôi rất chậm, cứ thong thả đi vòng qua.',
    'Nước mắt': 'Đứng giữa các giọt, chúng luôn chừa lối.',
    'Tiếng thở run': 'Khe hở đổi bên sau mỗi hơi thở: lắc qua, lắc lại.',
    'Cục Đau nhào': 'Bắn một con là cả đám vỡ theo: dụ chúng tụm lại rồi hãy bắn.',
    'Cục Đau nổ': 'Con phồng to là sắp nổ: chạy xa, hoặc dụ nó nổ sát thân chị.',
  },

  init(b) { b.d.r0 = b.sk.nodes.map(n => n.r); b.d.cw = 1; b.d.cuc = { st: 'trong', pos: 12, chieu: 1, ket: 0, toi: null, nut: -1, hen: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 1.15, hp: CUC.hp, max: CUC.hp, t: 0 }; },
  onPhase(b, w, k) {
    if (k === 1 && !w.stats.deaths) b.d.loiT = 3;                       // giao diện đang đọc hai câu chào (loiVao), trùm im tới khi đọc xong
    const c = b.d.cuc; b.mood = 'dau'; b.d.gio = 0; w.targets.length = 0; c.toi = null; c.ket = 0;
    if (k === 2) { if (c.st !== 'het') { c.st = 'trong'; c.pos = 6; c.chieu = -1; c.hp = c.max; } else c.hen = Math.min(c.hen, 5); b.goto(0, -4, 3); }
    if (k === 3) { for (const n of b.sk.treat) n.hp = n.max *= 0.88; const d = b.n('dau'); Object.assign(c, { st: 'hien', pos: -1, nut: -1, x: d.x + 2, z: d.z + 1, y: 0, r: 0.7 }); w.emit('cucRa', { x: c.x, z: c.z }); b.act('noithat', 2.4); loi(b, '3', 0); phong(b); }
  },
  onInterrupt(b) { b.d.gio = 0; },
  onCrack(b, w, n, crack) { if (crack.k === crack.n && !b.finale) dayCuc(b, w, crack); },
  update(b, w, dt) {
    stepCuc(b, w, dt); phong(b); b.hoT = Math.max(0, (b.hoT || 0) - dt);
    if (b.d.gio) for (const [id, k] of [['t14', 0.5], ['t15', 1.3], ['t16', 2.2], ['chot', 3]]) b.n(id).yo = damp(b.n(id).yo, k * b.d.gio, 14, dt);   // giơ đuôi trước khi dằn chén
  },

  /** Người chơi rành: cục tức văng ra thì bắn nó trước; còn trong bụng thì chờ nó chạy tới sát khớp chín rồi mới đạp để đẩy nó lên. */
  goiYBot(b, w, H) {
    const c = b.d.cuc; if (!H.ban || b.finale) return null; if (c.st === 'ngoai') return { ban: c, di: hyp(c.x - w.player.x, c.z - w.player.z) > 7 ? c : null };
    return c.st === 'trong' && c.nut < 0 && b.ripe >= 2 && b.sk.treat.every(n => n.st !== ST.RIPE || n.heat > 0.4) ? { dungRac: true } : null;
  },

  brains: [
    function* pha1(b, w) {
      while (true) { luon(b, w, 3.6); loi(b, '1', 9); yield nghi(b, (b.d.v1 = (b.d.v1 || 0) + 1) < 4 ? 1.7 : 1.25); yield* danh(b, w, P1, 'p1'); }
    },
    function* pha2(b, w) {
      while (true) { luon(b, w, 4.4); loi(b, '2', 9); yield nghi(b, 1.05); yield* danh(b, w, P2, 'p2'); }
    },
    function* pha3(b, w) {                                                        // "Em mệt." Mọi thứ chậm lại.
      while (true) { b.orbit(0, 0, 6.6, 1.7, { cw: b.d.cw }); loi(b, '3', 8); yield nghi(b, 1.1); yield* danh(b, w, P3, 'p3'); }
    },
  ],
};

// ------------------------------------------------------------ CỤC TỨC
/** Thân phình ra ở chỗ cục tức đang nằm (da ống tự có cục u, bắn vào cũng dễ trúng hơn). */
function phong(b) { const c = b.d.cuc, r0 = b.d.r0; for (const n of b.sk.nodes) n.r = r0[n.i] * (c.st === 'trong' ? 1 + 0.4 * Math.exp(-((n.i - c.pos) ** 2) / 0.6) : 1); }
function stepCuc(b, w, dt) {
  const c = b.d.cuc, N = b.sk.nodes, dau = N[0], [lo, hi] = b.phase === 1 ? [8.5, 16] : [1.8, 8.5]; c.t += dt; c.nut = -1;
  if (c.st === 'trong') {
    if (c.toi !== null) { c.pos = Math.max(c.toi, c.pos - 16 * dt); if (c.pos <= c.toi) { c.toi = null; c.ket = 3; if (c.pos < 0.8) return hoRa(b, w); if (c.pos < 3) b.act('nghen', 1); } }
    else if (c.ket > 0) c.ket -= dt;                                              // bị đẩy xong thì kẹt lại một lúc: lúc này mà gom chuỗi
    else {
      const cu = Math.round(c.pos); c.pos += c.chieu * CUC.v * dt; if (c.pos >= hi) { c.pos = hi; c.chieu = -1; } else if (c.pos <= lo && c.chieu < 0) c.chieu = 1;
      const i = Math.round(c.pos), n = N[clamp(i, 1, 16)]; if (i !== cu && (n.st === ST.STIFF || n.st === ST.RIPE)) w.emit('cucQua', { node: n.i });
      for (const q of N) if (q.treat && Math.abs(q.i - c.pos) < 0.8) { if (q.st === ST.STIFF) q.hp = Math.min(q.max, q.hp + q.max * CUC.cung * dt); else if (q.st === ST.RIPE && !giuAm(w, q)) q.heat = Math.max(0.001, q.heat - CUC.nguoi * dt); }
    }
    const f = Math.floor(clamp(c.pos, 0, 16)), a = N[f], z = N[f + 1], k = c.pos - f; c.x = a.x + (z.x - a.x) * k; c.z = a.z + (z.z - a.z) * k; c.y = a.y;
    for (const q of N) if (q.st === ST.RIPE && q.i > c.pos - 0.5 && q.i - c.pos < CUC.gan) { c.nut = q.i; nhac(b, 'nut', 'Cục tức chạy sát khớp chín rồi! Đạp ngay để tống nó lên miệng.'); break; }   // khớp chín nằm sát lưng nó: đạp vào đây là đẩy được
  } else if (c.st === 'ngoai') {
    const d = hyp(dau.x - c.x, dau.z - c.z) || 1, ve = c.t > 1.3 && b.stunT < 1.2 ? Math.min(4.6, 2 + (c.t - 1.3) * 0.45) : 0;
    c.vx = damp(c.vx, (dau.x - c.x) / d * ve, 2.4, dt); c.vz = damp(c.vz, (dau.z - c.z) / d * ve, 2.4, dt); c.x += c.vx * dt; c.z += c.vz * dt; w.clampArena(c, c.r);
    c.vy -= 22 * dt; c.y += c.vy * dt; if (c.y < 0) { c.y = 0; c.vy = Math.abs(c.vy) > 2 ? -c.vy * 0.5 : 0; } c.vat.x = c.x; c.vat.z = c.z;
    if (ve && d < 1.9) { c.st = 'trong'; c.pos = 1.5; c.chieu = 1; c.ket = 0.8; c.hp = c.max; w.targets.length = 0; b.act('nuotlai', 0.8); w.emit('cucNuot', {}); loi(b, 'nuot', 0); }
  } else if (c.st === 'het') { c.hen -= dt; if (c.hen <= 0) Object.assign(c, { st: 'trong', pos: hi, chieu: -1, ket: 0.6, hp: c.max }); }
  else if (c.st === 'hien') { const a = dau.ang + 2; c.x = damp(c.x, dau.x + Math.cos(a) * 2.6, 1.2, dt); c.z = damp(c.z, dau.z + Math.sin(a) * 2.6, 1.2, dt); }
}
/** Sóng RẮC vừa xong. Có khớp kêu ngay sau lưng cục tức thì nó bị tống về phía miệng, chuỗi càng dài càng xa. */
function dayCuc(b, w, crack) {
  const c = b.d.cuc; if (c.st !== 'trong') return; const sau = crack.hits.map(h => h.i).filter(i => i > c.pos - 0.5);
  if (!sau.length || Math.min(...sau) - c.pos > CUC.gan) return;
  c.toi = Math.max(0.5, c.pos - 2 - 1.3 * crack.n); c.chieu = 1; c.ket = 0; w.emit('cucDay', { tu: c.pos, toi: c.toi });
}
function hoRa(b, w) {
  const c = b.d.cuc, d = b.n('dau'), a = toi(d, w.player);
  Object.assign(c, { st: 'ngoai', t: 0, x: d.x + Math.cos(a) * 1.8, z: d.z + Math.sin(a) * 1.8, y: 1.2, vx: Math.cos(a) * 8, vz: Math.sin(a) * 8, vy: 6 });
  c.vat = { id: 'cuctuc', kind: 'cuctuc', x: c.x, z: c.z, r: 1.15, bias: -6, off: false, onHit: (_, w2, amt) => trungCuc(b, w2, amt) }; w.targets.push(c.vat);
  b.interrupt(Math.max(b.stunT, 2.6)); b.act('ho', 1.8); w.emit('cucRa', { x: c.x, z: c.z }); loi(b, 'ra', 0); nhac(b, 'ra', 'Chị ho ra cục tức rồi! Bắn vỡ nó trước khi chị nuốt lại.');
}
function trungCuc(b, w, amt) {
  const c = b.d.cuc, p = w.player, a = toi(p, c); if (c.st !== 'ngoai') return; c.hp -= amt; c.vx += Math.cos(a) * 1.1; c.vz += Math.sin(a) * 1.1; w.emit('cucTrung', { x: c.x, z: c.z, k: Math.max(0, c.hp / c.max) });
  if (c.hp > 0) return;
  c.st = 'het'; c.hen = CUC.moc; w.targets.length = 0; w.emit('cucVo', { x: c.x, z: c.z }); for (let i = 0; i < 6; i++) w.oil(c.x, c.z, 1);
  b.interrupt(Math.max(b.stunT, 3.4)); loi(b, 'vo', -1); b.d.loiT = w.t + 12;                       // vừa nói ra được thì một lúc lâu sau mới lại chối "không có gì đâu"
  for (const n of b.sk.treat) { if (n.st === ST.RIPE) n.heat = 1; else if (n.st === ST.STIFF) soften(w, n, n.max * 0.2, 'cuc'); }   // chị đang lịm nên lực nhân đôi: khớp cứng mềm chừng 40%
}

// ------------------------------------------------------------ CHIÊU
const con = (...ids) => b => ids.some(id => !b.cured(id));                      // còn khớp nào trong nhóm chưa khỏi thì đòn đó còn
const P1 = [
  { lam: noi },
  { con: con('t15', 't16'), lam: danChen },
  { lam: (b, w) => tuyAnh(b, w, 1.2) },
  { con: con('t12', 't13'), lam: quaySiet },
];
const P2 = [
  { con: con('t1', 't2'), lam: emOn },
  { con: con('t5', 't6'), lam: function* (b, w) { yield* boDi(b, w); yield* ho(b, 'lang', 1.6); } },                 // bỏ đi rồi… đứng khựng, chờ có ai gọi lại không
  { con: con('t7', 't8'), lam: function* (b, w) { yield* u(b, w); if (!b.cured('t1')) yield* noi(b, w); } },
  { con: con('t3', 't4'), lam: function* (b, w) { yield* tuyAnh(b, w); yield 0.35; yield* tuyAnh(b, w, 0.8); } },
  { con: con('t7', 't8'), lam: liec },
  { con: con('t1', 't2'), lam: vongImLang },
];
const P3 = [
  { lam: function* (b, w) { yield* noiThat(b, w); yield 1.4; } },
  { lam: function* (b, w) { yield* khoc(b, w); yield* ho(b, 'lang', 2.2); } },
  { lam: function* (b, w) { yield* cuonTron(b, w); yield* ho(b, 'lang', 1.8); } },
];
function luon(b, w, sp) { const p = w.player; if (w.rng.chance(0.3)) b.d.cw *= -1; b.orbit(clamp(p.x * 0.45, -8, 8), clamp(p.z * 0.45, -4, 4), 7.4, sp, { cw: b.d.cw }); }
const mieng = (b, a) => { const d = b.n('dau'); return { x: d.x + Math.cos(a) * 1.4, z: d.z + Math.sin(a) * 1.4 }; };

/** "Không sao." — ba câu bay thẳng, nói mà không thèm nhìn. */
function* noi(b, w) {
  b.mv.speed = 1.6; const T = 0.5 * w.D.tele; b.act('noi', 0.35 + T); yield giay(b, 0.35); const a = toi(b.n('dau'), w.player);
  chumDan(w, { ...mieng(b, a), ang: a, n: 3, spread: 0.72, ra: 1, tele: 0.5, speed: 5.6, r: 0.54, style: 'loinoi', chu: 'Không sao.', ten: 'Không sao' }); yield giay(b, T); b.act('noi_ra', 0.35); yield 0.7;
}
/** "Em ổn." — bay sang hai bên như không nhắm ai, rồi quẹo vào người chơi. */
function* emOn(b, w) {
  b.mv.speed = 2; yield* lay(b, 'cuoi', 0.8); const a = toi(b.n('dau'), w.player);
  for (const g of [-1.75, 1.75, -1.05, 1.05]) { w.hz.bolt({ ...mieng(b, a + g), ang: a + g, speed: 6.6, turn: 1.25, life: 3.2, r: 0.58, style: 'loinoi', chu: 'Em ổn.', ten: 'Em ổn' }); if (g > 0) yield giay(b, 0.3); }
  yield 0.8;
}
/** "Tùy anh." — vòng sóng hai khe, trái hay phải tự chọn. */
function* tuyAnh(b, w, tele = 1) {
  b.mv.speed = 1; const d = b.n('dau'), a = toi(d, w.player);
  const h = dien(b, 'tuyanh', w.hz.ring({ x: d.x, z: d.z, r0: 1.4, r1: 24, speed: 6.4, w: 1.1, tele, style: 'tuyanh', chu: 'Tùy anh.', ten: 'Tùy anh', gaps: [{ a: a - 0.72, half: 0.4 }, { a: a + 0.72, half: 0.4 }] }), 0.5);
  yield* het(b, h, 0.7);
}
/** "Ừ." — im bặt, rồi một chữ rất nhỏ mà rất nặng. */
function* u(b, w) { b.idle(); const q = don(w, 0.15); yield* het(b, dien(b, 'u', w.hz.circle({ x: q.x, z: q.z, r: 3.9, tele: 1.1, life: 0.2, style: 'u', chu: 'Ừ.', ten: 'Ừ' }), 0.4), 0.7); }
/** Ba cái liếc nối nhau, cái sau nhắm chỗ đang chạy tới. */
function* liec(b, w) {
  b.mv.speed = 0.8; let h;
  for (let i = 0; i < 3; i++) {
    const d = b.n('dau'), q = don(w, i * 0.2); h = w.hz.line({ x: d.x, z: d.z, ang: toi(d, q), len: 26, w: 0.95, tele: 0.78, life: 0.16, style: 'nguyt', ten: 'Cái liếc', onLive: i ? () => b.act('nguyt_ra', 0.3) : undefined });
    if (!i) dien(b, 'nguyt', h); if (i < 2) yield giay(b, 0.4);
  }
  yield* het(b, h, 0.8);
}
/** Dằn mâm xán chén: đuôi quất xuống bàn, chén đĩa nảy lên rồi rơi quanh người chơi. */
function* danChen(b, w) {
  b.mv.speed = 1.2; b.d.gio = 1; yield* lay(b, 'danchen', 0.9); b.d.gio = 0; const c = b.n('chot'), a0 = w.rng.range(0, TAU), p = w.player;
  for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 5, q = i ? { x: p.x + Math.cos(a) * w.rng.range(3.2, 4.8), z: p.z + Math.sin(a) * w.rng.range(3.2, 4.8) } : don(w, 0.15); w.clampArena(q, 1); w.hz.lob({ x0: c.x, z0: c.z, x: q.x, z: q.z, dur: 0.95 + i * 0.09, r: 1.4, h: 5, style: 'chen', ten: 'Dằn chén' }); }
  yield 1.6;
}
/** Chạy một vòng quanh người chơi. Thân dài 25 m quây được ba phần tư vòng: luôn chừa một góc hở, và lướt xuyên thân được. */
function* quay(b, w, R = 5.4, sp = 12.5) {
  const p = w.player, A = w.arena, c = { x: clamp(p.x, -A.hw + R + 1.2, A.hw - R - 1.2), z: clamp(p.z, -A.hd + R + 1.2, A.hd - R - 1.2) }, a = Math.atan2(b.z - c.z, b.x - c.x);
  const cw = Math.sin(b.ang - a) >= 0 ? 1 : -1; b.act('quay', 2.6); b.orbit(c.x, c.z, R, sp, { cw, turn: 5.5, acc: 5 });
  let truoc = a, di = 0; for (let t = 0; t < 3.6 && di < 4.9; t += 1 / 30) { yield giay(b, 1 / 30); const n = Math.atan2(b.z - c.z, b.x - c.x); if (Math.abs(hyp(b.x - c.x, b.z - c.z) - R) < 1.8) di += Math.max(0, angDiff(truoc, n) * cw); truoc = n; }
  return { ...c, R, cw };
}
function* quaySiet(b, w) {
  const v = yield* quay(b, w); b.orbit(v.x, v.z, v.R - 0.5, 2.6, { cw: v.cw, turn: 5 });
  yield* het(b, dien(b, 'siet', w.hz.circle({ x: v.x, z: v.z, r: v.R - 1.1, tele: 1.5, life: 0.22, style: 'siet', ten: 'Siết lòng' }), 0.4)); yield* ho(b, 'lang', 1.6);                                              // siết xong thì mỏi, buông lỏng cả người
}
/** Pha 2: quây lại rồi nói lẫy từ mép vòng (bụng đã khỏi nên không siết nữa). */
function* vongImLang(b, w) { const v = yield* quay(b, w, 6, 12); b.orbit(v.x, v.z, v.R, 5, { cw: v.cw, turn: 5 }); for (let i = 0; i < 2; i++) { yield* noi(b, w); b.mv.speed = 5; } yield 1.1; }
/** Quay ngoắt, bỏ đi một mạch sang đầu bàn bên kia. */
function* boDi(b, w) {
  b.dir(b.toPlayer(), 1.5, { turn: 6 }); yield* quayVe(b, 0.7, 5, 0.25); const a = b.toPlayer(); b.mood = 'gian'; b.dir(a, 0.5, { turn: 6 });
  const h = dien(b, 'bodi', w.hz.line({ x: b.x, z: b.z, ang: a, len: 21, w: 2.8, tele: 0.9, life: 0.5, style: 'bodi', ten: 'Bỏ đi một mạch', follow: () => ({ x: b.x, z: b.z }), onLive: () => b.dir(a, 21, { turn: 0, acc: 12 }) }), 0.9);
  yield* het(b, h); yield giay(b, 0.8); b.mood = 'dau'; b.dir(a, 1.2, { turn: 0.2 });
}
/** Nói thật: chữ to, trôi chậm như lá rơi. */
function* noiThat(b, w) {
  for (let i = 0; i < 3; i++) {
    b.mv.speed = 0.8; const T = 0.55 * w.D.tele, da = i ? 0.35 : 0.75; b.act('noithat', da + T); yield giay(b, da); const a = toi(b.n('dau'), w.player) + (i - 1) * 0.22;   // chữ hiện ra trước miệng, đọng một chút rồi mới trôi
    w.hz.bolt({ ...mieng(b, a), ang: a, tele: 0.55, speed: 3.4, turn: 0.2, life: 7, r: 1, style: 'loithat', chu: THAT[(b.d.that = (b.d.that ?? -1) + 1) % THAT.length], ten: 'Lời nói thật' }); yield giay(b, T); b.act('noithat_ra', 0.5);
  }
}
function* khoc(b, w) {
  b.idle(); const p = w.player, a0 = w.rng.range(0, TAU); let h;
  for (let i = 0; i < 6; i++) { const q = i ? { x: p.x + Math.cos(a0 + i * TAU / 5) * 4.7, z: p.z + Math.sin(a0 + i * TAU / 5) * 4.7 } : { x: p.x, z: p.z }; w.clampArena(q, 0.5); const o = w.hz.circle({ x: q.x, z: q.z, r: 2, tele: 1.4 + (i ? 0.35 : 0), life: 0.2, style: 'nuocmat', ten: 'Nước mắt' }); if (!i) h = dien(b, 'khoc', o, 0.5); }
  yield* het(b, h, 0.8);
}
function* cuonTron(b, w) {
  b.mv.speed = 0.6; const m = b.n('t5'), a = toi(m, w.player); let h;
  for (let i = 0; i < 3; i++) { h = w.hz.ring({ x: m.x, z: m.z, r0: 1.2, r1: 24, speed: 4.6, w: 1.2, tele: i ? 1.1 : 1.6, style: 'thodai', ten: 'Tiếng thở run', gaps: [{ a: a + (i % 2 ? 0.5 : -0.5), half: 0.5 }] }); dien(b, 'cuontron', h, 0.6); yield* het(b, h, 0.6); }
}
