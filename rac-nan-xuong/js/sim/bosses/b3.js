// BN3 — Mẹ Bống, bọ cạp cõng mười hai đứa con. (Studio Đỏ - bot trùm giữ file này)
// Đàn con không phải địch: thấy khớp chín ấm là xúm vào hơ tay, làm khớp mau nguội. Chạy sát ngang thì tụi nhỏ tưởng chơi đuổi bắt,
// nối đuôi chạy theo; dắt ngang qua nôi thì chúng nhảy vào ngủ. Không dắt cũng thắng được, chỉ là khớp nguội nhanh hơn.
// Pha 2 lâu lâu một đứa đòi bế: nó leo lên lưng mẹ là khớp đã khỏi chỗ đó đau lại. Chạy ngang dụ nó đi trước khi nó leo là chặn được.
import { clamp, damp, angDiff, angDamp, hyp, lerp, sat, TAU } from '../../core/math.js';
import { ST } from '../spine.js';
import { giay, nghi, dien, lay, het, ho, quayVe, lech, xa, toi, don, loi, danh, giuAm, nhac } from './nghe.js';

const DUOI = [['duoi1', 0.3], ['duoi2', 0.58], ['duoi3', 0.82], ['kim', 1]];                        // chỗ từng khúc đuôi trên đường cong lúc vươn tới
const NOI = { x: -8.6, z: 5.9, r: 2.3 };                                                          // ngay bên trái chỗ người chơi vào trận, lúc nào cũng dễ thấy
const BE = { cho: 4.5, toiDa: 6, cung: 0.85 };                            // mấy giây lại có một đứa đòi bế · tối đa mấy lần · khớp cứng lại bao nhiêu phần
const CON = { hoi: 0.06, nhom: 3, thay: 2.5, theo: 7.4, met: 11 };   // mỗi đứa làm khớp nguội thêm bao nhiêu mỗi giây · tối đa mấy đứa một khớp · chạy ngang trong mấy mét thì chúng để ý · tốc độ chạy theo · mấy giây thì mệt

export default {
  id: 'b3', so: 3, studio: 'do', ten: 'Mẹ Bống', loai: 'Bọ cạp cõng con', benh: 'Đau lưng kinh niên vì bế mười hai đứa',
  ganh: 'Mười hai đứa con, đứa nào cũng đòi bế',
  arena: { hw: 17, hd: 12.5 }, start: { x: 0, z: -4, ang: Math.PI / 2 }, playerStart: { x: 0, z: 8.5 },
  nodes: [
    { id: 'dau', r: 1.15, y: 1.2 }, { id: 'nguc', r: 1.7, y: 1.4, hp: 230, kink: 0.6 }, { id: 'lung1', r: 1.75, y: 1.5, hp: 230, kink: 0.8 }, { id: 'lung2', r: 1.6, y: 1.5, hp: 225, kink: 0.8 }, { id: 'hong', r: 1.35, y: 1.5, hp: 230, kink: 0.8 },
    { id: 'duoi1', r: 1.0, y: 2.0, hp: 225, kink: 1 }, { id: 'duoi2', r: 0.92, y: 3.0, hp: 215, kink: 1 }, { id: 'duoi3', r: 0.85, y: 4.0, hp: 215, kink: 1 }, { id: 'kim', r: 0.7, y: 4.8 },
    { id: 'khuyuT', r: 0.8, y: 1.4, hp: 195, kink: 0.8 }, { id: 'cangT', r: 1.15, y: 0.9 }, { id: 'khuyuP', r: 0.8, y: 1.4, hp: 195, kink: 0.8 }, { id: 'cangP', r: 1.15, y: 0.9 },
  ],
  chains: [{ name: 'song', nodes: ['dau', 'nguc', 'lung1', 'lung2', 'hong', 'duoi1', 'duoi2', 'duoi3', 'kim'], gap: [1.7, 1.9, 1.8, 1.6, 1.3, 1.0, 0.75, 0.6], driver: 1, neck: 0.4, maxBend: 0.4, align: 1.8 }],
  limbs: [
    { name: 'cangT', anchor: 'nguc', side: -1, at: [0.4, 0.8, 1], seg: [2.4, 2.6], nodes: ['khuyuT', 'cangT'], rest: [3.6, 2.6], planted: false, restY: 0.5, up: 0.5, out: 1 },
    { name: 'cangP', anchor: 'nguc', side: 1, at: [0.4, 0.8, 1], seg: [2.4, 2.6], nodes: ['khuyuP', 'cangP'], rest: [3.6, 2.6], planted: false, restY: 0.5, up: 0.5, out: 1 },
  ],
  phases: [{ joints: ['hong', 'duoi1', 'duoi2', 'duoi3'] }, { joints: ['nguc', 'lung1', 'lung2', 'khuyuT', 'khuyuP'] }], phaseDur: [2.4, 3.6],
  nhac: { a: 'b3a', b: 'b3b' }, tam: 'duoi3', nan: [['cuc', 'bam'], ['cuc', 'no'], []],                       // pha 3 ru con: không còn Cục Đau nào

  loiVao: ['Suỵt! Tụi nhỏ mới ngủ được năm phút.', 'Ai đó? Đừng có lại gần con tôi!'],
  loiKhoi: ['Mười hai đứa, đủ hết… mà lưng nhẹ hều.', 'Lần đầu có người hỏi mẹ có đau không.'],
  thoai: {
    con: ['Bống Ba! Không được chạy theo người lạ!', 'Ủa, nó chịu ngủ hả? Dỗ sao hay vậy?', 'Đủ mười hai cái chăn rồi. Cảm ơn nha.'],
    1: ['Một, hai, ba… đứa thứ tư đâu?', 'Lưng mẹ hả? Lưng mẹ để sau.', 'Đứa nào giấu chiếc dép của mẹ?', 'Mẹ không đau. Mẹ chỉ hơi… mỏi tí.'],
    2: ['Dọn đồ chơi! Đếm tới ba nha! Hai rưỡi…', 'Mẹ nói một lần thôi đó! Lần thứ mười!', 'Ăn cơm chưa? Không, hỏi anh đó.', 'Để đó mẹ làm. Cái gì cũng để đó mẹ làm.'],
    be: ['Rồi rồi, lên đây mẹ bế.', 'Bế một chút thôi đó… một chút thôi.'],
    3: ['Tắt đèn. Ngủ thôi các con.', 'Mẹ không ngủ đâu… mẹ chỉ nhắm mắt.', 'Hồi nhỏ, ai ru mẹ ta?', 'Mai mẹ nghỉ một bữa… được không ta?', 'Ờ… chỗ đó. Đau lâu lắm rồi.'],
  },
  danhGia: {
    5: 'Lần đầu sau ba năm tôi ngủ một mạch tới sáng. Tụi nhỏ cứ hỏi chừng nào thầy tới chơi nữa.',
    4: 'Đỡ đau hẳn. Trừ một sao vì đứa út đòi mang cây súng rung về nhà.',
    3: 'Lưng hết đau, nhưng thầy để mấy đứa nhỏ thức hơi khuya.',
    2: 'Đang nắn thì con khóc, tôi bế nó suốt nên nắn được có một nửa.',
    1: 'Về nhà đau lại y như cũ. Mà thôi, làm mẹ mà.',
  },
  meo: {
    'Chích đuôi': 'Bước ngang khỏi dải đỏ. Kim cắm sàn bị mắc lại, lúc đó bắn đuôi.',
    'Khâu vá': 'Mũi khâu đuổi theo nhanh hơn bạn chạy: né sang ngang, đừng chạy thẳng.',
    'Vả càng': 'Càng nào dang ra sau là càng đó sắp vả: lùi ra hoặc chạy ra sau lưng.',
    'Phi dép': 'Chiếc dép bay đi rồi quay về đúng đường cũ, đừng bước lại vào đường đó.',
    'Dọn đồ chơi': 'Đứng sát là dính cú gạt. Lùi xa cho khe rộng ra rồi lách qua đồ chơi.',
    'Trật tự!': 'Tiếng quát tới đâu thì lướt xuyên qua, hoặc chạy ra thật xa.',
    'Vòng ru': 'Khe hở đổi bên theo nhịp à… ơi: lắc qua, lắc lại như đưa nôi.',
    'Đắp chăn': 'Chăn phủ rất rộng nhưng rất chậm: chạy ngang ra khỏi mép chăn.',
    'Cục Đau nhào': 'Bắn một con là cả đám vỡ theo: dụ chúng tụm lại rồi hãy bắn.',
    'Cục Đau nổ': 'Con phồng to là sắp nổ: chạy xa, hoặc dụ nó nổ sát lưng mẹ Bống.',
  },

  init(b) { Object.assign(b.d, { beT: 5, beN: 0, tren: 12, so: 0, ben: 1, vet: [], hang: [], noi: { ...NOI, n: 0, tong: 12 }, dep: [], kim: { k: 0, muc: 0, x: 0, y: 0, z: 0, gx: 0, gy: 0, gz: 0, v: 10 } }); },
  onPhase(b, w, k) {
    if (k === 1 && !w.stats.deaths) b.d.loiT = 3;                       // giao diện đang đọc hai câu chào (loiVao), trùm im tới khi đọc xong
    b.d.kim.muc = 0; b.d.dep.length = 0; b.mood = 'dau'; for (const l of b.limbs) { l.free = false; l.k = 10; }
    if (k === 2) b.goto(0, -3.5, 3);
    if (k === 3) {
      for (const n of b.sk.treat) n.hp = n.max *= 1.1;                           // đứa nào còn thức thì leo hết về lưng mẹ
      b.goto(0, -2.5, 3); b.act('tatden', 2.6); loi(b, '3', 0); for (const l of b.limbs) l.rest = [1.7, 1.9];                        // hai càng khép lại ôm con
      w.minions.list = w.minions.list.filter(m => { if (m.type !== 'con' || m.st === 'ngu') return true; b.d.tren++; w.emit('conVe', { id: m.id, so: m.so, x: m.x, z: m.z }); return false; });
    }
  },
  onInterrupt(b) { b.d.kim.muc = 0; for (const l of b.limbs) l.k = 10; },
  layout(b, w, dt) { for (const c of b.chains) b.layoutChain(c, dt); for (const l of b.limbs) b.layoutLimb(l, dt); vuonDuoi(b, dt); },
  update(b, w, dt) {
    quanhNoi(b, w, dt); const p = w.player, V = b.d.vet, c = b.n('cangP'); b.hoT = Math.max(0, (b.hoT || 0) - dt); if (b.phase === 2) doiBe(b, w, dt);
    if (!V.length || hyp(p.x - V[0].x, p.z - V[0].z) > 0.55) { V.unshift({ x: p.x, z: p.z }); V.length = Math.min(V.length, 36); }   // vết chân người chơi, để đàn con nối đuôi
    b.d.hang = b.d.hang.filter(m => m.st === 'duoi' && !m.dead);
    for (const h of b.d.dep) {                                                    // chiếc dép: bay đi, chậm lại, rồi quay về tay mẹ
      if (h.dead || h.phase === 'tele') continue; h.dv -= 10 * dt; h.speed = Math.abs(h.dv); if (h.dv < 0) { h.ang = angDamp(h.ang, toi(h, c), h.ve ? 4 : 99, dt); h.ve = true; if (hyp(c.x - h.x, c.z - h.z) < 1.2) h.dead = true; }
    }
    b.d.dep = b.d.dep.filter(h => !h.dead);
  },
  stepCon,
  /** Người chơi rành thì chạy ngang dụ mấy đứa đang hơ khớp chín hoặc đòi bế, rồi dắt cả hàng về nôi. */
  goiYBot(b, w, H) {
    if (b.finale) return null; if (b.d.hang.length >= (H.ban ? 1 : 2)) return { di: b.d.noi };
    const m = H.ban && w.minions.list.find(m => m.type === 'con' && (m.st === 'suoi' || m.st === 'doi') && hyp(m.x - w.player.x, m.z - w.player.z) < 9); return m ? { di: m } : null;
  },

  brains: [
    function* pha1(b, w) {
      while (true) {
        const v = b.d.v1 = (b.d.v1 || 0) + 1; b.facePlayer(1.3, 2); loi(b, '1', 9); yield nghi(b, v < 5 ? 1.2 : 0.8);
        if ((v === 2 || v === 6) && b.d.tren > 7) yield* thaCon(b, w, v === 2 ? 2 : 3);
        else if (!b.cured('khuyuP') && lech(b) < 0.9 && xa(w, b) < 6 && b.d.vk !== v - 1) { b.d.vk = v; yield* vaCang(b, w, 1, 0.95, 5.8); }        // đứng sát mặt thì ăn càng
        else yield* danh(b, w, P1, 'p1');
      }
    },
    function* pha2(b, w) {
      while (true) {
        const v = b.d.v2 = (b.d.v2 || 0) + 1; b.facePlayer(1.7, 2.8); loi(b, '2', 8); yield nghi(b, 0.65);
        if ((v === 2 || v === 5) && b.d.tren > 0 && (!b.cured('lung1') || !b.cured('lung2'))) yield* thaCon(b, w, 3);
        else yield* danh(b, w, P2, 'p2');
      }
    },
    function* pha3(b, w) {                                                        // tắt đèn, ru con
      while (true) { b.facePlayer(0.3, 0.4); loi(b, '3', 7); yield nghi(b, 0.9); yield* danh(b, w, P3, 'p3'); }
    },
  ],
};

// ------------------------------------------------------------ ĐUÔI KIM
/** Đuôi rời thế cong tự nhiên (kim.muc = 0) để giơ lên hoặc vươn qua đầu cắm xuống (muc = 1), kéo giãn như dây thun. */
function vuonDuoi(b, dt) {
  const q = b.d.kim, H = b.n('hong'); if (!q) return; q.k = damp(q.k, q.muc, q.muc ? 9 : 5, dt); if (q.k < 0.01) { const m = b.n('kim'); q.x = m.x; q.y = m.y; q.z = m.z; return; }
  for (const a of ['x', 'y', 'z']) q[a] = damp(q[a], q['g' + a], q.v, dt);
  const d = hyp(q.x - H.x, q.z - H.z), my = Math.max(H.y, q.y) + 1.5 + d * 0.32, mx = (H.x + q.x) / 2, mz = (H.z + q.z) / 2;
  for (const [id, u] of DUOI) { const n = b.n(id), i = 1 - u; n.x = lerp(n.x, i * i * H.x + 2 * i * u * mx + u * u * q.x, q.k); n.z = lerp(n.z, i * i * H.z + 2 * i * u * mz + u * u * q.z, q.k); n.y = lerp(n.y, i * i * H.y + 2 * i * u * my + u * u * q.y, q.k); }
}
function kimToi(b, x, y, z, v) { Object.assign(b.d.kim, { muc: 1, gx: x, gy: y, gz: z, v }); }
function gioKim(b, f = 0.4) { const H = b.n('hong'), c = Math.cos(b.ang), s = Math.sin(b.ang); kimToi(b, H.x + c * f, 7, H.z + s * f, 9); }

// ------------------------------------------------------------ ĐÀN CON
const doi = (m, st, t = 0) => { m.st = st; m.tt = t; };
function* thaCon(b, w, n) {
  yield* ho(b, 'thacon', 0.9); const L = b.n('lung2'), a0 = b.ang + Math.PI;
  for (let i = 0; i < n && b.d.tren > 0; i++) {
    const so = b.d.so++, a = a0 + (i - (n - 1) / 2) * 1.1; b.d.tren--;
    const m = w.minions.spawn('con', L.x, L.z, null, { so, r: 0.45, y: 2.6, a, born: 0, on: -1, x0: L.x, z0: L.z, x1: L.x + Math.cos(a) * 4.6, z1: L.z + Math.sin(a) * 4.6 });
    if (m) { doi(m, 'tuot', 0.75); w.emit('conXuong', { id: m.id, so }); } yield giay(b, 0.16);
  }
  yield* ho(b, 'demcon', 1.8);
}
/** Cái nôi là vật cứng: người chơi đi vòng quanh (lướt thì nhảy qua được), còn mẹ không bao giờ giẫm lại gần. */
function quanhNoi(b, w, dt) {
  const K = b.d.noi, p = w.player; let dx = p.x - K.x, dz = p.z - K.z, d = hyp(dx, dz); const R = K.r + p.r; if (d < R && d > 1e-3 && p.dashT <= 0 && !p.leap) { p.x += dx / d * (R - d); p.z += dz / d * (R - d); }
  dx = b.x - K.x; dz = b.z - K.z; d = hyp(dx, dz) || 1; if (d < 7) { const k = Math.min(7 - d, 4 * dt); b.x += dx / d * k; b.z += dz / d * k; }
}
/** Lâu lâu một đứa còn thức mếu máo "Mẹ ơi, bế!" rồi lạch bạch chạy về leo lên một khớp đã khỏi. */
function doiBe(b, w, dt) {
  const d = b.d; if (b.stunT <= 0) d.beT -= dt; if (d.beT > 0 || d.beN >= BE.toiDa) return; d.beT = BE.cho;
  const J = ['hong', 'lung2', 'lung1', 'duoi1'].map(id => b.n(id)).filter(n => n.st === ST.CURED && !w.minions.list.some(m => m.type === 'con' && m.dich === n.i && (m.st === 'doi' || m.st === 'ngoi')));
  const C = w.minions.list.filter(m => m.type === 'con' && (m.st === 'ngo' || m.st === 'toi' || m.st === 'suoi')); if (!J.length || !C.length) return;
  const m = w.rng.pick(C), n = w.rng.pick(J); m.on = null; m.dich = n.i; doi(m, 'doi', 1); w.emit('conDoi', { id: m.id, node: n.i, x: m.x, z: m.z });
}
function stepCon(b, w, m, dt) {
  const p = w.player, N = b.sk.nodes, K = b.d.noi; m.tt -= dt; let tx = m.x, tz = m.z, sp = 0;
  if (m.st === 'ngu') return;
  if (m.st === 'ngoi') {                                                          // ngồi trên lưng mẹ, khớp dưới mông nó đau lại; RẮC một cái là tuột xuống cười khanh khách
    const n = N[m.dich]; m.x = n.x; m.z = n.z; m.y = n.y + n.r * 0.8; m.a = n.ang; if (n.st !== ST.CURED) return;
    const a = w.rng.range(0, TAU); Object.assign(m, { on: -1, x0: n.x, z0: n.z, x1: n.x + Math.cos(a) * 3.6, z1: n.z + Math.sin(a) * 3.6 }); return doi(m, 'tuot', 0.75);
  }
  if (m.st === 'tuot' || m.st === 'nhay') {                                       // đang bay theo đường cong: tuột khỏi lưng, hoặc nhảy vào nôi
    const D = m.st === 'tuot' ? 0.75 : 0.55, k = 1 - sat(m.tt / D); m.x = lerp(m.x0, m.x1, k); m.z = lerp(m.z0, m.z1, k); m.y = (m.st === 'tuot' ? 2.6 * (1 - k) : 0.5 * k) + Math.sin(k * Math.PI) * 1.4;
    if (m.tt > 0) return;
    if (m.st === 'tuot') { m.y = 0; m.on = null; w.clampArena(m, m.r); return doi(m, 'ngo', 0.6); }
    m.y = 0.5; doi(m, 'ngu'); K.n++; w.emit('conNgu', { id: m.id, so: m.so, n: K.n, tong: K.tong, x: m.x, z: m.z }); w.oil(m.x, m.z, 1); w.oil(m.x, m.z, 1); b.d.loiI ??= {}; loi(b, 'con', 0); return;
  }
  const dp = hyp(p.x - m.x, p.z - m.z);
  if (m.st !== 'duoi' && dp < CON.thay && hyp(p.vx, p.vz) > 4.5 && !(m.met > w.t)) {   // chạy sát ngang: "Đuổi bắt hả? Em chơi với!"
    m.on = null; doi(m, 'duoi', CON.met); b.d.hang.push(m); w.emit('conDuoi', { id: m.id, n: b.d.hang.length, x: m.x, z: m.z });
    nhac(b, 'duoi', 'Chúng tưởng chơi đuổi bắt! Dắt ngang cái nôi là chúng ngủ.');
    if (K.n < 5 && !(b.d.chiT > w.t)) { b.d.chiT = w.t + 7; w.emit('say', { text: 'Nôi bên này nè!', dur: 3.6, x: K.x, y: 2.4, z: K.z, ai: 'noi' }); }   // bong bóng bám vào nôi, nằm ngoài màn hình thì dừng ở mép và chỉ về phía đó
  }
  if (m.st === 'duoi') {
    const i = b.d.hang.indexOf(m), q = b.d.vet[Math.min(b.d.vet.length - 1, 3 + i * 2)] || p; tx = q.x; tz = q.z; sp = CON.theo;
    if (hyp(m.x - K.x, m.z - K.z) < K.r + 1.2) { const s = K.n * 2.4, R = K.r * 0.62 * Math.sqrt(((K.n * 5) % 12 + 1) / 12); Object.assign(m, { on: -1, x0: m.x, z0: m.z, x1: K.x + Math.cos(s) * R, z1: K.z + Math.sin(s) * R }); return doi(m, 'nhay', 0.55); }
    if (m.tt <= 0 || dp > 10) { m.met = w.t + 1.5; doi(m, 'ngo', 0.8); }
  } else if (m.st === 'doi') {
    const n = N[m.dich]; tx = n.x; tz = n.z; sp = m.tt > 0 ? 0 : 3; if (n.st !== ST.CURED) doi(m, 'ngo', 0.3);
    else if (hyp(tx - m.x, tz - m.z) < n.r + 0.7) { m.on = -1; doi(m, 'ngoi'); b.d.beN++; n.st = ST.STIFF; n.hp = n.max * BE.cung; n.kv += 9; w.emit('conLeo', { id: m.id, node: n.i, x: n.x, z: n.z }); loi(b, 'be', 0); return; }
  } else {
    if (m.st === 'suoi') {
      const n = N[m.on]; if (n.st !== ST.RIPE) { m.on = null; doi(m, 'ngo', 0.5); }
      else { const a = m.goc; tx = n.x + Math.cos(a) * (n.r + 0.75); tz = n.z + Math.sin(a) * (n.r + 0.75); sp = 4; if (!giuAm(w, n)) n.heat = Math.max(0.001, n.heat - CON.hoi * dt); }
    } else if (m.tt <= 0) {                                                       // tìm khớp chín gần nhất còn chỗ để hơ tay
      let best = null, bd = 1e9; for (const n of b.sk.treat) if (n.st === ST.RIPE && w.minions.list.filter(o => o.type === 'con' && o !== m && o.dich === n.i && (o.st === 'toi' || o.st === 'suoi')).length < CON.nhom) { const d = hyp(n.x - m.x, n.z - m.z); if (d < bd) { bd = d; best = n; } }
      if (best) { if (m.st !== 'toi' || m.dich !== best.i) { m.st = 'toi'; m.dich = best.i; m.goc = Math.atan2(m.z - best.z, m.x - best.x) + (m.so % 3 - 1) * 0.6; } tx = best.x + Math.cos(m.goc) * (best.r + 0.7); tz = best.z + Math.sin(m.goc) * (best.r + 0.7); sp = 4.4; if (hyp(tx - m.x, tz - m.z) < 0.5) { m.on = best.i; m.st = 'suoi'; w.emit('conAm', { id: m.id, node: best.i }); nhac(b, 'am', 'Tụi nhỏ hơ tay làm khớp mau nguội. Chạy sát ngang rủ chúng chơi!'); } }
      else { m.st = 'ngo'; if (!(m.lan > 0)) { const a = w.rng.range(0, TAU); m.lx = b.x + Math.cos(a) * 5.5; m.lz = b.z + Math.sin(a) * 5.5; m.lan = w.rng.range(1.5, 3); } m.lan -= dt; tx = m.lx; tz = m.lz; sp = 2; }
    }
  }
  const dx = tx - m.x, dz = tz - m.z, d = hyp(dx, dz); const v = sp * sat(d / 0.8); m.vx = damp(m.vx, d > 0.05 ? dx / d * v : 0, 10, dt); m.vz = damp(m.vz, d > 0.05 ? dz / d * v : 0, 10, dt); m.x += m.vx * dt; m.z += m.vz * dt; w.clampArena(m, m.r);
  const chay = hyp(m.vx, m.vz); m.y = chay > 0.6 ? Math.abs(Math.sin(m.t * 11)) * 0.32 : 0; const n = m.st === 'suoi' && N[m.on]; m.a = angDamp(m.a, n ? toi(m, n) : chay > 0.4 ? Math.atan2(m.vz, m.vx) : toi(m, p), 9, dt);
}

// ------------------------------------------------------------ CHIÊU
const P1 = [
  { con: b => !b.cured('duoi3'), lam: chich },
  { lam: phiDep },
  { con: b => !b.cured('duoi1') || !b.cured('duoi2'), lam: khau },
];
const P2 = [
  { con: b => !b.cured('khuyuT') || !b.cured('khuyuP'), lam: donDoChoi },
  { con: b => !b.cured('nguc'), lam: function* (b, w) { yield* quat(b, w); yield 0.7; } },
  { con: b => !b.cured('khuyuT') || !b.cured('khuyuP'), lam: vaCang },
  { con: b => !b.cured('khuyuP'), lam: function* (b, w) { yield* phiDep(b, w, 2); } },
  { con: b => !b.cured('nguc') && !(b.cured('khuyuT') && b.cured('khuyuP')), lam: function* (b, w) { yield* quat(b, w); yield* donDoChoi(b, w); } },
];
const P3 = [
  { lam: function* (b, w) { yield* ru(b, w, 3); yield* ho(b, 'gatgu', 2.2); } },
  { lam: function* (b, w) { yield* dapChan(b, w); yield 0.9; } },
  { lam: function* (b, w) { yield* ru(b, w, 3); yield* dapChan(b, w); yield* ho(b, 'gatgu', 2); } },
];

/** Chích: kim cắm xuống sàn thì mắc lại hơn một giây, cả khúc đuôi vươn ra trước mặt: chỗ hở để bắn đuôi. */
function* chich(b, w) {
  yield* quayVe(b, 0.6, 4, 0.25); b.idle(); const n = b.n('nguc'), a = toi(n, w.player), L = clamp(xa(w, n), 5, 10); b.dir(a, 0, { turn: 4 }); gioKim(b, 0.5);
  const h = dien(b, 'chich', w.hz.line({ x: n.x, z: n.z, ang: a, len: 11, w: 1.9, tele: 0.85, life: 0.18, style: 'chich', ten: 'Chích đuôi', onLive: () => kimToi(b, n.x + Math.cos(a) * L, 0.35, n.z + Math.sin(a) * L, 34) }));
  yield* het(b, h); yield giay(b, 0.3); b.act('mackim', 1.4); b.hoT = 1.4; yield giay(b, 1.4); b.d.kim.muc = 0; yield 0.3;
}
/** Khâu vá: kim nhấp từng mũi đuổi theo người chơi. */
function* khau(b, w) {
  yield* quayVe(b, 0.6, 4, 0.4); b.idle(); const g = b.n('dau'); let a = toi(g, w.player), x = g.x + Math.cos(a) * 1.4, z = g.z + Math.sin(a) * 1.4, h; gioKim(b, 2.4);
  for (let i = 0; i < 7; i++) {
    a += clamp(angDiff(a, toi({ x, z }, w.player)), -0.34, 0.34); x += Math.cos(a) * 1.8; z += Math.sin(a) * 1.8; const l = i % 2 ? 0.45 : -0.45, X = x - Math.sin(a) * l, Z = z + Math.cos(a) * l;
    h = w.hz.circle({ x: X, z: Z, r: 1.3, tele: 0.8, life: 0.12, style: 'khau', ten: 'Khâu vá', onLive: () => { kimToi(b, X, 0.4, Z, 40); if (i) b.act('khau_ra', 0.18); } }); if (!i) dien(b, 'khau', h, 0.18); yield giay(b, 0.2);
  }
  yield* het(b, h); yield giay(b, 0.6); b.d.kim.muc = 0; yield 0.5;
}
/** Vả càng: càng nào chưa khỏi thì vả; còn cả hai thì vả qua rồi vả lại. */
function* vaCang(b, w, n = 2, tele = 0.85, r = 6.2) {
  yield* quayVe(b, 0.5, 4, 0.5); b.idle(); const A = [['T', -1], ['P', 1]].filter(([k]) => !b.cured('khuyu' + k)); if (A.length > 1 && w.rng.chance(0.5)) A.reverse();
  for (const [k, s] of A.slice(0, n)) {
    const n = b.n('nguc'), l = b.limb['cang' + k], a = b.ang; const cho = (f, o) => { l.free = true; l.gx = n.x + Math.cos(a) * f - Math.sin(a) * o * s; l.gz = n.z + Math.sin(a) * f + Math.cos(a) * o * s; };
    l.k = 9; l.gy = 1.6; cho(-0.6, 4.6);
    const h = dien(b, 'kep' + k, w.hz.arc({ x: n.x, z: n.z, r, ang: a + s * 0.25, half: 1.1, inner: 0.8, tele, life: 0.18, style: 'cang', ten: 'Vả càng', onLive: () => { l.k = 26; l.gy = 0.4; cho(4.9, -1.8); } }));
    yield* het(b, h); yield giay(b, 0.3); l.free = false; b.facePlayer(2.4, 0.5); yield giay(b, 0.2);
  }
  yield 0.7;
}
/** Phi dép tổ ong: bay tới rồi vòng về tay mẹ. */
function* phiDep(b, w, n = 1) {
  yield* quayVe(b, 0.6, 3.5, 0.5); const l = b.limb.cangP;
  for (let i = 0; i < n; i++) {
    b.facePlayer(1.6, 0.4); const g = b.n('nguc'); l.free = true; l.k = 8; l.gx = g.x - Math.cos(b.ang) * 1.4 - Math.sin(b.ang) * 2.4; l.gz = g.z - Math.sin(b.ang) * 1.4 + Math.cos(b.ang) * 2.4; l.gy = 3.4;
    const T = 0.42 * w.D.tele, da = i ? 0.3 : 0.45; b.act('phidep', da + T); yield giay(b, da); const a = toi(g, don(w, 0.12)), c = { x: g.x + Math.cos(a) * 2.4, z: g.z + Math.sin(a) * 2.4 };   // chiếc dép ló ra đúng hướng sắp bay rồi mới vụt
    b.d.dep.push(w.hz.bolt({ ...c, ang: a, tele: 0.42, speed: 13, dv: 13, r: 0.55, life: 4.5, style: 'dep', ten: 'Phi dép' })); yield giay(b, T);
    b.act('phidep_ra', 0.35); l.k = 24; l.gx = g.x + Math.cos(a) * 4.4; l.gz = g.z + Math.sin(a) * 4.4; l.gy = 1.4; yield giay(b, 0.35); l.free = false;
  }
  yield 0.9;
}
/** Dọn đồ chơi: hai càng gạt cả đống đồ chơi lăn tới trước. Khuỷu nào khỏi thì nửa quạt bên đó hết. */
function* donDoChoi(b, w) {
  yield* quayVe(b, 0.5, 4, 0.5); b.idle(); const g = b.n('dau'), a = b.ang, n = 9, T = b.cured('khuyuT'), P = b.cured('khuyuP'), nua = T || P ? 0.62 : 1.2;
  for (let i = 0; i < n; i++) {                                                   // đồ chơi gom sẵn trước hai càng suốt lúc lấy đà, gạt xong 0,3 giây mới lăn: thấy khe từ đầu
    const k = i / (n - 1) - 0.5; if ((k < -0.05 && T) || (k > 0.05 && P)) continue; const A = a + k * 2.4;
    w.hz.bolt({ x: g.x + Math.cos(A) * 3.1, z: g.z + Math.sin(A) * 3.1, ang: A, tele: 1.2, speed: i % 2 ? 7 : 5.2, r: 0.5, mon: i % 4, style: 'dochoi', ten: 'Dọn đồ chơi' });
  }
  const h = dien(b, 'gatdochoi', w.hz.arc({ x: g.x, z: g.z, r: 4, ang: a + (T ? 0.62 : P ? -0.62 : 0), half: nua, inner: 0.6, tele: 0.9, life: 0.16, style: 'dochoi', ten: 'Dọn đồ chơi' }), 0.4); yield* het(b, h);
  yield 1.3;
}
function* quat(b, w) {
  b.idle(); const n = b.n('nguc'); b.mood = 'gian';
  const h = dien(b, 'quat', w.hz.ring({ x: n.x, z: n.z, r0: 1.4, r1: 11.5, speed: 8.6, w: 1, tele: 1, style: 'quat', chu: 'TRẬT TỰ!', ten: 'Trật tự!' }), 0.5); yield* het(b, h, 0.4); b.mood = 'dau';
}
/** Ru con: khe hở đổi bên theo nhịp "à… ơi", người chơi lắc qua lắc lại như đang đưa nôi. */
function* ru(b, w, n) {
  b.idle(); const g = b.n('lung1'), a = toi(g, w.player); let h;
  for (let i = 0; i < n; i++) { b.d.ben = i % 2 ? 1 : -1; h = dien(b, 'ru', w.hz.ring({ x: g.x, z: g.z, r0: 1.4, r1: 21, speed: 4.8, w: 1, tele: i ? 1 : 1.3, style: 'ru', chu: i % 2 ? 'ơi' : 'à', ten: 'Vòng ru', gaps: [{ a: a + b.d.ben * 0.54, half: 0.55 }] }), 0.6); yield* het(b, h, 0.65); }
}
/** Đắp chăn: tấm chăn rất rộng phủ xuống đúng chỗ người chơi, chậm, bước ngang là ra khỏi mép. */
function* dapChan(b, w) {
  b.idle(); const n = b.n('nguc'), a = toi(n, w.player), h = dien(b, 'dapchan', w.hz.line({ x: n.x, z: n.z, ang: a, len: 26, w: 8.6, tele: 1.55, life: 0.25, style: 'chan', ten: 'Đắp chăn' }), 0.5); yield* het(b, h, 0.6);
}
