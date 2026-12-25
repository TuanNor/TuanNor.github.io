// Màn kết — Thầy (lưng của chính người chơi). (Studio Xanh - bot trùm giữ file này)
// Không có đòn đánh. Người chơi là Anh Tám; năm bệnh nhân cũ đứng quanh bắn phụ, càng về cuối càng rộn ràng.
// Mỗi khớp chín thả ra một nỗi lo (bong bóng chữ) bay lơ lửng: bắn vỡ thì mấy khớp còn cứng mềm theo.
import { TAU, clamp, hyp, damp } from '../../core/math.js';
import { ST } from '../spine.js';
import { giupMem, ganNhat } from './xanh.js';

const N = 12, X0 = -6.3, CACH = 1.15, Z = -2;                            // tỉ lệ người thật, họa sĩ chốt
const L = Array.from({ length: N }, (_, i) => ({ id: 'l' + (i + 1), r: +(0.85 + 0.15 * Math.sin((i / (N - 1)) * Math.PI)).toFixed(3), y: 1, hp: 590, kink: 0.8 }));
const PHU = [['b2', 4, 9], ['b3', -3, 8.6], ['b4', 9.5, 6.5], ['b5', -1, -9.6], ['b6', 6, -9.4]];
const LO = ['Nốt ca này rồi nghỉ', 'Uống nước để lát nữa', 'Mỏi tí thôi, không sao', 'Ngồi thêm chút xíu', 'Lát nữa vươn vai', 'Ăn trưa lúc ba giờ cũng được', 'Mai mình tập thể dục',
  'Bật đèn thêm chút nữa', 'Đau lưng thì ai chẳng đau', 'Ngủ bốn tiếng đủ rồi', 'Mình còn trẻ mà', 'Cố nốt tuần này thôi', 'Để đó mình làm cho', 'Cuối năm nghỉ bù', 'Chưa nhắn lại cho mẹ',
  'Người ta đang cần mình', 'Ai mà chẳng mệt', 'Nghỉ là có lỗi', 'Mình chịu được mà', 'Đợi xong hết đã'];                                                // từ chuyện nhỏ tới chuyện sâu
const NUA = LO.length - N;                                               // chừng này khớp đầu tiên mềm được một nửa cũng thả một nỗi lo
const THAY = 'thay';
/** [lưng mềm được bao nhiêu phần, ai nói, câu, động tác của thầy]. Câu cuối cùng chỉ nói khi mọi khớp đã chín. */
const LOI = [
  [0, 'b1', 'Nằm yên nha thầy. Tới lượt thầy rồi.'], [0, THAY, 'Thôi khỏi. Thầy còn ba ca nữa...', 'nhot'],
  [0.14, 'b2', 'Hẹn ai cũng giữ, hẹn cái lưng thì quên!'], [0.24, THAY, 'Á! Nhột! Nhột!', 'cuoi'],
  [0.34, 'b3', 'Nằm im. Không là cô bế lên đó.'], [0.45, 'b4', 'Để bác. Thầy để đó bác.'], [0.55, THAY, 'Khò...', 'ngay'],
  [0.65, 'b5', 'Thầy mệt thì nói. Em học được rồi nè.'], [0.77, 'b6', 'Con cõng cả phòng khám hả? Nặng đó.'],
  [0.88, THAY, 'Ừ... hình như thầy cũng mỏi.'],
];
const LANG = 2.2;                                                        // chín hết: cả phòng im, thầy nói câu cuối, rồi mới được đạp

export default {
  id: 'b7', so: 7, studio: 'xanh', ten: 'Thầy', loai: 'Chính là bạn', benh: 'Lo cho lưng người ta, quên lưng mình',
  ganh: 'Tất cả bọn họ', loiVao: [], loiKhoi: ['...Nhẹ thiệt.'],
  arena: { hw: 17, hd: 11 }, start: { x: 0, z: Z, ang: Math.PI }, playerStart: { x: 0, z: 8 }, free: true, camNode: 'l6', startPhase: 3, introDur: 2.4,
  nodes: [{ id: 'dau', r: 1.6, y: 1.2 }, ...L, { id: 'hong', r: 1.8, y: 1 }],
  chains: [{ name: 'song', nodes: ['dau', ...L.map(l => l.id), 'hong'], gap: CACH, driver: 0 }],
  phases: [{ joints: [] }, { joints: [] }], nhac: { a: 'ket', b: 'ket' },
  danhGia: { 5: 'Lưng: thẳng. Người: ngủ ngon. Bác sĩ: sáu con quái vật.' },

  init(b, w) { Object.assign(b.d, { phu: PHU.map(([ai, x, z], i) => ({ ai, x, z, ang: Math.atan2(Z - z, -x), ban: 9, cho: 2.5 + i * 1.2, chao: false })), noi: 0, im: 1, lo: 0, nua: 0 }); b.mood = 'hien'; },
  layout(b, w, dt) {
    const d = b.d, S = b.sk.nodes; d.hoi = Math.sin(b.t * 1.15);          // hoi −1..1: nhịp thở, tấm lưng phập phồng theo
    for (let i = 0; i < S.length; i++) { const n = S[i], x = i === 0 ? -8.4 : i === N + 1 ? 7.8 : X0 + (i - 1) * CACH; n.ang = Math.PI; n.bx = x; n.bz = Z; n.x = x; n.z = Z + n.kink * n.side * n.r * 0.3; n.y = n.y0 + n.yo + d.hoi * 0.07; }
  },
  onRipe(b, w, n) { b.act('nhot', 0.6); thaLo(b, w, n); },
  onWin(b, w) { for (const t of w.targets) trungLo(t, w, 999); },         // một cú RẮC, mọi nỗi lo bay hết
  onAllRipe(b, w) { b.noRac = true; b.d.lang = LANG; b.act('tho', 2.4); w.emit('lang', { dur: LANG }); },
  update(b, w, dt) {
    stepLo(b, w, dt); const d = b.d; if (d.nua < NUA) for (const n of b.sk.treat) if (!n.nua && n.hp < n.max / 2 && d.nua < NUA) { n.nua = true; d.nua++; thaLo(b, w, n); }
    if (!d.lang) { stepPhu(b, w, dt); stepNoi(b, w, dt); return; }
    const t = d.lang; d.lang = Math.max(1e-6, t - dt); if (t > LANG - 0.7 && d.lang <= LANG - 0.7) b.say('Ừ. Thầy mệt.', 3); if (w.player.buf.rac > 0) { if (!d.muon) w.emit('racNho', {}); d.muon = true; w.player.buf.rac = 0; w.player.choRac = false; }   // bấm sớm thì nhớ, tới lúc là đạp
    if (d.lang < 0.5 && b.noRac) { b.noRac = false; if (d.muon) w.player.buf.rac = 0.3; }
  },
  brains: [function* (b) { while (true) { if (b.anim.name === 'idle') b.act('tho', 2.4); yield 5.4; } }],
};

// ------------------------------------------------------------------ NỖI LO
function thaLo(b, w, n) {
  const d = b.d; if (d.lo >= LO.length) return; const ten = LO[d.lo++], a = w.rng.range(0, TAU);
  w.targets.push({ id: 'lo' + d.lo, kind: 'lo', ten, x: n.x, z: n.z, r: 0.95, y: n.y + 0.5, hp: 30, hpMax: 30, bias: -1, can: true, vx: Math.cos(a) * 1.6, vz: Math.abs(Math.sin(a)) * 2 + 1, t: 0, onHit: trungLo });
}
/** Vỡ một nỗi lo: rơi hai giọt dầu, ba khớp cứng gần đó mềm theo. */
function trungLo(t, w, amt) {
  t.hp -= amt; if (t.hp > 0 || t.dead) return; t.dead = t.off = true; w.emit('loVo', { x: t.x, z: t.z, y: t.y, ten: t.ten, k: (w.boss.d.vo = (w.boss.d.vo || 0) + 1) });
  for (let i = 0; i < 2; i++) w.oil(t.x, t.z, t.y); const J = w.boss.sk.treat.filter(n => n.st === ST.STIFF).sort((a, b) => hyp(a.x - t.x, a.z - t.z) - hyp(b.x - t.x, b.z - t.z));
  for (const n of J.slice(0, 3)) giupMem(w, n, 22, 'lo');
}
/** Bay là là quanh giường, chậm như bong bóng, không ra khỏi sân. */
function stepLo(b, w, dt) {
  const B = w.arena;
  for (const t of w.targets) {
    t.t += dt; t.vx = damp(t.vx, Math.sin(t.t * 0.7 + t.x) * 0.7, 0.8, dt); t.vz = damp(t.vz, Math.cos(t.t * 0.6 + t.z) * 0.6, 0.8, dt); t.x = clamp(t.x + t.vx * dt, -B.hw + 2, B.hw - 2); t.z = clamp(t.z + t.vz * dt, -B.hd + 2, B.hd - 2);
    t.y = damp(t.y, 2 + 0.3 * Math.sin(t.t * 1.7), 1.6, dt); if (Math.abs(t.z - Z) < 1.6) t.vz += (t.z >= Z ? 1 : -1) * 2.4 * dt;      // đừng đậu trên sống lưng, che mất khớp
  }
  w.targets = w.targets.filter(t => !t.dead); const T = w.targets;
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {              // chữ dài nên hai bong bóng phải tách nhau theo chiều dọc màn hình
    const dx = Math.abs(T[i].x - T[j].x), dz = T[j].z - T[i].z; if (dx > 4.8 || Math.abs(dz) > 1.9) continue; const k = (dz >= 0 ? 1 : -1) * 3 * dt; T[i].z -= k; T[j].z += k;
  }
}

// ------------------------------------------------------------------ BỆNH NHÂN BẮN PHỤ
/** Lần lượt từng người nhập cuộc; càng nhiều khớp chín bắn càng dồn, để đoạn cuối rộn lên. */
function stepPhu(b, w, dt) {
  const chin = b.ripe;
  for (const q of b.d.phu) {
    q.ban += dt; if ((q.cho -= dt) > 0) continue; const n = ganNhat(b.sk.treat, q.x, q.z, m => m.st === ST.STIFF); if (!n) continue;
    if (!q.chao) { q.chao = true; w.emit('giup', { ai: q.ai, x: q.x, z: q.z, dur: 1, ten: '' }); }
    q.cho = 1.15 / (1 + chin * 0.13) * w.rng.range(0.8, 1.2); q.ban = 0; q.ang = Math.atan2(n.z - q.z, n.x - q.x);
    w.shots.fire(q.x + Math.cos(q.ang), q.z + Math.sin(q.ang), q.ang, { dmg: 9, ai: q.ai }); w.emit('phuban', { ai: q.ai, x: q.x, z: q.z, a: q.ang });
  }
}

// ------------------------------------------------------------------ LỜI
function stepNoi(b, w, dt) {
  const d = b.d, S = b.sk.treat, mem = 1 - S.reduce((t, n) => t + n.hp / n.max, 0) / S.length; d.im -= dt; const c = LOI[d.noi]; if (!c || mem < c[0] || d.im > 0) return;
  d.noi++; d.im = 4.2; const [, ai, text, act] = c; if (act) b.act(act, { nhot: 0.6, cuoi: 1.2, ngay: 2 }[act]);
  if (ai === THAY) return b.say(text, 2.8); const q = ai === 'b1' ? w.player : d.phu.find(p => p.ai === ai); w.emit('say', { ai, text, dur: 2.8, x: q.x, y: 2.8, z: q.z });
}
