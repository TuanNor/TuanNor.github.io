// BN6 — Cụ Rùa cõng thị trấn. (Studio Xanh - bot trùm giữ file này)
// Trận này đánh NGAY TRÊN LƯNG cụ. Khớp là dãy gò đất uốn chữ S giữa phố, nên không có gì để đuổi: chính mặt đất ép người chơi dời chỗ.
// Tính cách: gánh cả thế gian mà cứ bảo "không nặng", không dám nhúc nhích vì sợ phố thức giấc.
// Gò chưa khỏi thì chắn đường (lướt mới qua được); khỏi rồi thì xẹp phẳng, đi qua thoải mái.
import { TAU, clamp, damp, hyp, sat, smooth, lerp } from '../../core/math.js';
import { ST } from '../spine.js';
import { rut, giay, noi, dai, khe, cucDau, giupMem, ganNhat, ho, demHo, MEO_CUC } from './xanh.js';

const N = 18, DAI = 19.4, RONG = 6.4;                                   // số gò, phố dài và rộng bao nhiêu (m)
const G = Array.from({ length: N }, (_, i) => ({ id: 'g' + (i + 1), r: 1.12, y: 0.7, hp: 290, kink: 0.8 }));
/** Chia đều 18 gò theo chiều dài thật của chữ S; k = độ uốn −1..1. */
function phoS(k) {
  const M = 60, P = [], out = []; let L = 0;
  for (let i = 0; i <= M; i++) { const t = i / M, x = Math.sin(t * TAU) * RONG * k, z = (t - 0.5) * DAI; if (i) L += hyp(x - P[i - 1].x, z - P[i - 1].z); P.push({ x, z, L }); }
  let j = 0;
  for (let i = 0; i < N; i++) { const s = L * i / (N - 1); while (j < M - 1 && P[j + 1].L < s) j++; const a = P[j], b = P[j + 1], u = sat((s - a.L) / (b.L - a.L || 1)); out.push({ x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u) }); }
  return out;
}
const CHI = [['TT', -11, -7.2], ['TP', 11, -7.2], ['ST', -11, 7.2], ['SP', 11, 7.2], ['dau', 0, -9.5]];      // chỗ bốn chân và cái cằm nện xuống
const GIUP = [['b1', 3], ['b2', 6], ['b3', 10], ['b4', 13], ['b5', 16]];                                    // chữa được ngần này khớp thì ai tới
const GHE = [['b1', 0], ['b2', 0.14], ['b3', 0.28], ['b4', 0.44], ['b5', 0.75]];                           // pha 3: lưng mềm được ngần này phần thì ai tới
/** Lưng đã mềm được bao nhiêu phần, 0..1. Gò chín tính là mềm hẳn; đo vậy thì bắn dồn từng gò hay bắn rải đều thấy trận tiến lên. */
const mem = b => 1 - b.sk.treat.reduce((t, n) => t + n.hp / n.max, 0) / N;
const SO = ['', 'một', 'hai', 'ba'];
const LOI_GIUP = {
  b1: ['Tám việc khẩn à? Để anh trả lời hết!', 'Cụ nghỉ đi. Deadline để tụi con.'],
  b2: ['Giao cao dán đây! Khỏi ký nhận!', 'Con giao cụ một giấc ngủ. Miễn phí ship.'],
  b3: ['Đấm nhẹ thôi con! Đúng rồi, chỗ đó.', 'Suỵt, cả nhà. Cho cụ ngủ.'],
  b4: ['Để bác đỡ chân cho cụ.', 'Bác kê lưng cho cụ rồi đó.'],
  b5: ['CỤ ƠI! NGHỈ TAY ĐI!!!', 'Cụ mệt thì... cứ nói ra nghe.'],
};

export default {
  id: 'b6', so: 6, studio: 'xanh', ten: 'Cụ Rùa', loai: 'Rùa cõng thị trấn', benh: 'Vẹo mười tám đốt vì gánh cả thế gian',
  ganh: 'Cả một thị trấn, từ hồi phố mới có ba nóc nhà',
  arena: { hw: 18, hd: 13.5 }, start: { x: 0, z: 0, ang: -Math.PI / 2 }, playerStart: { x: 9, z: 9 }, free: true, phaseDur: [2.4, 4.2],
  nodes: [{ id: 'dau', r: 2.2, y: 2 }, ...G, { id: 'duoi', r: 0.8, y: 0.6 }],
  chains: [{ name: 'song', nodes: ['dau', ...G.map(g => g.id), 'duoi'], gap: 1.4, driver: 0 }],
  phases: [{ joints: G.slice(9).map(g => g.id) }, { joints: G.slice(0, 9).map(g => g.id) }],
  nhac: { a: 'b6a', b: 'b6b' },

  loiVao: ['Nhẹ chân thôi con. Cả phố đang ngủ.', 'Cụ không đau. Cụ chỉ... hơi mỏi.'],
  loi: {
    p1: ['Cụ mà nhúc nhích là đổ cả chợ.', 'Nặng gì đâu. Có một thị trấn chứ mấy.', 'Cụ cõng từ hồi phố mới có ba nhà.'],
    p2: ['Cụ mà ngồi xuống thì ai đỡ?', 'Ơ... cụ quay cổ được rồi này.'],
    giup: ['Các con... sao lại tới đây?', 'Chân cẳng mới khỏi, đừng chạy.'],
    p3: ['Suỵt. Để cụ nín thở.', 'Lâu lắm rồi chưa ai hỏi cụ mệt không.'],
    met: ['Ừ. ...Cụ mệt.'],                                               // đáp lời chị Im Lặng, câu quan trọng nhất trận
    het: ['Cả phố đang áp tai nghe lưng cụ kìa.'],
  },
  loiKhoi: ['Cụ vừa duỗi chân. Phố vẫn còn nguyên.', 'Hóa ra đặt xuống một lát cũng được.'],
  danhGia: {
    5: 'Đêm qua cụ trở mình được một cái. Cả phố trở theo, không ai thức giấc. Cảm ơn con.',
    4: 'Đỡ nhiều. Trừ một sao vì lúc con đạp, nồi canh nhà bà Tư sóng ra ngoài.',
    3: 'Lưng thì êm rồi, mà cái chợ bị lệch qua trái. Tiểu thương đang kiện.',
    2: 'Con chạy lộn xộn quá, mấy con gà mất ngủ, sáng nay quên gáy.',
    1: 'Cụ ba trăm tuổi, chưa thấy ai đạp lưng cụ mà ngã nhiều như vậy.',
  },
  meo: {
    'Gò trồi': 'Ba ụ trồi lên đúng hướng bạn đang chạy. Bẻ hướng sang bên là thoát.',
    'Đất nứt': 'Vết nứt chạy thẳng từ gò còn đau tới chỗ bạn. Bước ngang một bước.',
    'Bàn chân cụ': 'Bóng chân phủ góc nào thì chạy khỏi góc đó, còn hơn một giây.',
    'Cụ tựa cằm': 'Nửa sân trên bị nện thì chạy xuống, tới lượt nửa dưới thì chạy lên.',
    'Động đất': 'Sóng chạy từ đầu cụ xuống. Đứng vào khe, hoặc lướt xuyên qua.',
    'Nước tràn': 'Tường nước luôn có chỗ hở. Không kịp tới chỗ hở thì lướt xuyên qua.',
    'Nhịp tim': 'Sóng chậm, khe rất rộng. Có hai vòng thì đứng chỗ hai khe trùng nhau.',
    'Tim đập dồn': 'Bốn vòng liền, khe trôi dần về một phía. Cứ đi theo khe, đừng đứng lại.',
    ...MEO_CUC,
  },

  init(b) {
    const d = b.d; b.ghost = true;                                       // tự lo va chạm với gò (xem chanGo)
    Object.assign(d, { uon: 1, uonTu: 1, uonToi: 1, uonT: 1, chi: CHI.map(([ten, x, z]) => ({ ten, x, z, gio: 0, dap: 9, T: 0, t: 0 })), hen: [], da: {}, giup: null, nghiGiup: 0, quanh: [], cao: [], dam: [], do: 0, go: 2 });
  },
  layout(b, w, dt) {
    const L = b.sk.nodes, P = phoS(b.d.uon ?? 1), n0 = P.length;
    for (let i = 0; i < L.length; i++) {
      const n = L[i], q = i === 0 ? { x: 0, z: -16.2 } : i > n0 ? { x: 0, z: 15 } : P[i - 1], t = i === 0 ? P[0] : i > n0 ? P[n0 - 1] : null;
      const u = t ? q : P[Math.max(0, i - 2)], v = t ? t : P[Math.min(n0 - 1, i)], a = i > n0 ? Math.atan2(v.z - q.z, v.x - q.x) : Math.atan2(u.z - v.z, u.x - v.x), off = n.kink * n.side * n.r * 0.4;
      n.ang = a; const x = q.x - Math.sin(a) * off, z = q.z + Math.cos(a) * off; if (dt > 0) { n.vx = (x - n.x) / dt; n.vz = (z - n.z) / dt; }
      n.bx = q.x; n.bz = q.z; n.x = x; n.z = z; n.y = n.y0 + n.yo + Math.sin(b.t * 1.2 + i * 0.4) * 0.05;
    }
  },
  onPhase(b, w, k) {
    const d = b.d; w.hz.clear(); d.go = 2.2; d.cao.length = d.dam.length = 0; d.do = 0; if (d.giup) d.giup = null; for (const c of d.chi) { c.T = 0; c.gio = 0; }
    if (k >= 3) { b.mood = 'hien'; for (const n of b.sk.treat) n.max = n.hp *= 0.82; d.hen = []; d.da = {}; d.yen = d.bao = false; d.nghiGiup = 4; noi(b, w, 'p3', 0); w.emit('aptai', {}); }     // dân phố nằm áp tai xuống đất nghe
  },
  onInterrupt(b) { b.hoT = 0; for (const c of b.d.chi) if (c.dap > 0.4) { c.T = 0; } },
  onAllRipe(b, w) { const d = b.d; w.hz.clear(); d.lang = true; if (!d.da.b5) { d.da.b5 = true; d.hen = []; moi(b, w, 'b5'); } d.noi.t = -99; noi(b, w, 'het'); },
  update(b, w, dt) { demHo(b, dt); stepUon(b, dt); chanGo(b, w); stepChi(b, dt); stepGo(b, w, dt); stepGiup(b, w, dt); },

  brains: [
    function* pha1(b, w) {
      while (true) {
        yield 0.9; noi(b, w, 'p1');
        yield* DON[rut(b, 'p1', ['nut', 'chan', 'uon'])](b, w, 1);
        dam(b, w, 3, 7); yield 0.8;
      }
    },
    function* pha2(b, w) {
      while (true) {
        yield 0.7; noi(b, w, 'p2');
        yield* DON[rut(b, 'p2', b.d.do > 0 ? ['nut', 'nuoc', 'uon'] : ['dongdat', 'nuoc', 'nuasan', 'nut', 'uon'])](b, w, 2);
        dam(b, w, 4, 9); yield 0.7;
      }
    },
    /** Đất lặng, chỉ còn nhịp tim. Lưng càng mềm tim càng đổi: một vòng, hai vòng lệch khe, rồi đập dồn; cụ nói ra được là mệt thì tim lặng đi một nhịp và êm hẳn. */
    function* pha3(b, w) {
      yield 1.4;
      while (true) {
        const k = mem(b);
        if (b.d.do > 0) { b.act('thodai', 1.8); yield 1.2; }                // bác Đá đang kê lưng cho cụ: tim nghỉ
        else yield* DON.nhiptim(b, w, k < 0.26 ? 1 : k < 0.5 ? 2 : 3);
        dam(b, w, 2, 5); yield k < 0.26 ? 1.7 : 1.1;
      }
    },
  ],
};

/** Cục Đau đùn lên từ gò còn cứng, tối đa `max` con trên sân. Càng về sau càng có con phun và con nổ. */
function dam(b, w, n, max) {
  const co = w.minions.list.filter(m => m.type !== 'con').length, L = b.finale ? ['cuc'] : b.phase === 1 ? ['cuc', 'bam', 'bam', 'cuc', 'no'] : ['cuc', 'bam', 'bam', 'phun', 'no'];
  cucDau(b, w, Math.min(n, max - co), L);
}

// ------------------------------------------------------------------ MẶT ĐẤT
function stepUon(b, dt) { const d = b.d; if (d.uonT >= 1) return; d.uonT = Math.min(1, d.uonT + dt / 1.6); d.uon = lerp(d.uonTu, d.uonToi, smooth(d.uonT)); }
/** Gò chưa khỏi chắn đường và đẩy người chơi khi phố uốn; gò đã khỏi thì đi qua. Lướt và đang nhảy thì xuyên được. */
function chanGo(b, w) {
  const p = w.player; if (p.leap || p.dashT > 0) return;
  for (const n of b.sk.treat) {
    if (n.st === ST.CURED) continue; const dx = p.x - n.x, dz = p.z - n.z, d = hyp(dx, dz), m = n.r * 0.82 + p.r;
    if (d < m && d > 1e-4) { p.x += dx / d * (m - d); p.z += dz / d * (m - d); }
  }
  w.clampArena(p, p.r);
}
function stepChi(b, dt) { for (const c of b.d.chi) { c.dap += dt; if (c.T > 0) { c.t += dt; c.gio = smooth(sat(c.t / c.T)); if (c.t >= c.T) { c.T = 0; c.dap = 0; } } else c.gio = damp(c.gio, 0, c.dap < 0.5 ? 30 : 5, dt); } }
/** Nền trận: ba ụ đất trồi lên nối nhau, đón đầu đúng hướng đang chạy. Cứ chạy thẳng là dính, phải bẻ hướng. */
function stepGo(b, w, dt) {
  const d = b.d; if (b.finale || b.stunT > 0 || (d.go -= dt * b.tempo) > 0) return; d.go = (b.phase === 1 ? 4.3 : 3.5) * w.rng.range(0.85, 1.2);
  const p = w.player, v = hyp(p.vx, p.vz), a = v > 1 ? Math.atan2(p.vz, p.vx) : w.rng.range(0, TAU); b.d.goA = a;
  for (let i = 0; i < 3; i++) w.hz.circle({ x: p.x + Math.cos(a) * i * 2.5, z: p.z + Math.sin(a) * i * 2.5, r: 1.45, tele: 0.85 + i * 0.17, style: 'go', ten: 'Gò trồi', thu: i });
}

// ------------------------------------------------------------------ BỘ ĐÒN
/** Giơ một chi lên rồi nện: k = số thứ tự trong CHI. */
function nen(b, w, k, tele) {
  const c = b.d.chi[k], cam = k === 4; c.T = tele * w.D.tele; c.t = 0; c.dap = 9;
  w.hz.circle({ x: c.x, z: c.z, r: cam ? 7.4 : 7, tele, life: 0.2, style: cam ? 'cam' : 'banchan', ten: cam ? 'Cụ tựa cằm' : 'Bàn chân cụ' });
}
const DON = {
  /** Vết nứt chạy từ gò còn đau tới chỗ người chơi (R6: gò khỏi rồi thì không nứt nữa). */
  * nut(b, w, k) {
    const p = w.player; b.act('nutdat', 0.95 * w.D.tele);
    for (let i = 0; i < (k === 1 ? 3 : 4); i++) {
      const J = b.active; if (!J.length) return; const q = i === 0 ? ganNhat(J, p.x, p.z) : w.rng.pick(J), x = p.x + p.vx * 0.2, z = p.z + p.vz * 0.2, a = Math.atan2(z - q.z, x - q.x);
      dai(w, { x: q.x, z: q.z, ang: a, L: Math.min(18, hyp(x - q.x, z - q.z) + 5), w: 1.9, tele: 0.95, speed: 34, doan: 3.6, style: 'nut', ten: 'Đất nứt' }); yield 0.42;
    }
    yield 0.8;
  },
  /** Bàn chân đập xuống đúng góc sân người chơi đang đứng. */
  * chan(b, w) {
    const p = w.player, k = (p.z < 0 ? 0 : 2) + (p.x < 0 ? 0 : 1); b.act('dapchan', 1.25 * w.D.tele); nen(b, w, k, 1.25); yield 0.9;
    const j = 3 - k; nen(b, w, j, 1.25); yield giay(b, 1.3 * w.D.tele);  // rồi tới góc chéo: chạy sang góc kia thì đừng đứng lại
  },
  /** Cụ vặn mình: cả dãy phố uốn sang bên kia, đẩy người chơi đi. */
  * uon(b, w) {
    const d = b.d; d.uonTu = d.uon; d.uonToi = d.uon > 0 ? -1 : 1; d.uonT = 0; w.emit('uon', { toi: d.uonToi }); yield* ho(b, 'vanminh', 1.7);     // vươn vai thì gân cốt giãn ra: khoảng hở của cụ
  },
  /** Sóng giật từ cổ chạy xuống hết lưng, có hai khe. */
  * dongdat(b, w) {
    b.act('dongdat', w.D.tele);
    for (let i = 0; i < 2; i++) {
      const g = w.rng.range(-0.36, 0.36), h = g + (g > 0 ? -1 : 1) * w.rng.range(0.34, 0.5);
      w.hz.ring({ x: 0, z: -16.5, r0: 1, r1: 34, speed: 9, w: 1.1, tele: 1, gaps: [{ a: Math.PI / 2 + g, half: 0.13 }, { a: Math.PI / 2 + h, half: 0.13 }], style: 'dongdat', ten: 'Động đất' }); yield giay(b, 1.25);
    }
    yield 0.9;
  },
  /** Mai nghiêng, nước giếng tràn thành bức tường quét ngang phố. Mỗi giọt là một viên đau: RẮC một cú là cả tường hóa giọt dầu. */
  * nuoc(b, w) {
    const s = w.rng.sign(), B = w.arena, ho = [w.rng.range(-10, -2.5), w.rng.range(2.5, 10)]; b.act('nuoctran', 1.4 * w.D.tele); w.emit('nghieng', { ben: s, dur: 1.4 * w.D.tele });
    for (let z = -B.hd + 0.5; z < B.hd; z += 1.12) if (!ho.some(h => Math.abs(z - h) < 2)) w.hz.bolt({ x: -s * (B.hw - 0.3), z, ang: s > 0 ? 0 : Math.PI, speed: 6.6, r: 0.55, tele: 1.4, life: 8, style: 'nuoc', ten: 'Nước tràn' });
    yield giay(b, 1.4 * w.D.tele + 2.2); yield* DON.nut(b, w, 1);
  },
  /** Nửa sân trên rồi nửa sân dưới (cằm và hai chân trước, rồi hai chân sau), hoặc ngược lại. */
  * nuasan(b, w) {
    const tren = w.player.z < 0; b.act('dapdau', 1.35 * w.D.tele);
    for (const nua of tren ? [[0, 1, 4], [2, 3]] : [[2, 3], [0, 1, 4]]) { for (const k of nua) nen(b, w, k, 1.35); yield giay(b, 1.45 * w.D.tele); }
    yield 0.4;
  },
  /** Pha 3, nhịp tim. muc 1: một vòng · 2: hai vòng, khe lệch nhau nửa bề rộng · 3: bốn vòng dồn, khe trôi dần về một phía
   *  (ba vòng sau báo 0,75 giây thôi cho đỡ rối mắt; sóng chậm nên ra tới người chơi vẫn còn hơn hai giây). */
  * nhiptim(b, w, muc) {
    const a = w.rng.range(0, TAU), ben = w.rng.sign(), so = [1, 2, 4][muc - 1], half = [0.58, 0.5, 0.5][muc - 1], troi = [0, 0.48, 0.3][muc - 1], nghi = muc === 3 ? [1, 0.85, 0.5, 0] : [0.45, 0];
    for (let i = 0; i < so; i++) {
      b.act('nhiptim', (i ? 0.5 : 1.2) * w.D.tele);
      w.hz.ring({ x: 0, z: 0, r0: 0.5, r1: 24, speed: muc === 1 ? 5 : 5.4, w: 0.9, tele: muc === 3 && i ? 0.75 : 1.2, gaps: khe(3, half, a + ben * troi * i), style: 'nhiptim', ten: muc === 3 ? 'Tim đập dồn' : 'Nhịp tim' }); if (i < so - 1) yield giay(b, nghi[i]);
    }
    yield giay(b, 1.2 * w.D.tele); b.act('thodai', 1.8); yield muc === 3 ? 1.5 : 0.8;
  },
};

// ------------------------------------------------------------------ BỆNH NHÂN CŨ TỚI GIÚP
const noiHo = (w, g, k) => w.emit('say', { ai: g.ai, text: LOI_GIUP[g.ai][k], dur: 2.8, x: g.x, y: 2.6, z: g.z });
function stepGiup(b, w, dt) {
  const d = b.d; d.do = Math.max(0, d.do - dt); d.nghiGiup -= dt;
  for (const c of d.cao) { c.t -= dt; giupMem(w, b.sk.nodes[c.node], 11 * dt, 'cao'); } d.cao = d.cao.filter(c => c.t > 0);
  for (const i of b.finale ? d.dam : []) giupMem(w, b.sk.nodes[i], 15 * dt);
  if (b.finale) { xepGhe(b); baoSapXong(b, w); } else { const c = b.sk.count(ST.CURED); for (const [ai, moc] of GIUP) if (c >= moc && !d.da[ai]) { d.da[ai] = true; d.hen.push(ai); } }
  if (!d.giup) { if (d.hen.length && d.nghiGiup <= 0 && b.stunT <= 0) moi(b, w, d.hen.shift()); return; }
  const g = d.giup; g.t += dt; (b.finale ? quyQuanh : VIEC[g.ai])(b, w, g, dt);
  if (g.t >= g.dur) { d.giup = null; d.nghiGiup = b.finale ? 0.5 : 6; w.emit('giupxong', { ai: g.ai }); }
}
function moi(b, w, ai) {
  const d = b.d, p = w.player, i = +ai[1] - 1, a = Math.PI * (0.15 + 0.35 * i) + (b.finale ? 0 : 0.3), g = { ai, t: 0, dur: b.finale ? 4.2 : 5, x: 0, z: 0, k: 0, buoc: 0 };
  if (b.finale) { g.x = Math.cos(a) * 14; g.z = Math.sin(a) * 9.5; } else { g.x = (p.x < 0 ? 1 : -1) * 14.5; g.z = clamp(-p.z, -8, 8); }   // vào từ phía đối diện để không che người chơi
  if (ai === 'b1' && !b.finale) { for (let j = 0; j < 7; j++) cucDau(b, w, 1); }                            // ùn ra cả đám rồi mới có người tới dọn
  d.giup = g; w.emit('giup', { ai, x: g.x, z: g.z, dur: g.dur, ten: '' });
  if (!b.finale) noi(b, w, 'giup', 3);
}
/** Pha 3: ai tới lúc nào. Sắp xong mà chị Im Lặng chưa tới thì mời chị vào trước, vì câu chị hỏi là câu quan trọng nhất trận. */
function xepGhe(b) {
  const d = b.d, q = GHE.find(g => !d.da[g[0]]), k = mem(b); if (d.giup || d.hen.length || !q) return;
  const ai = k > 0.82 && !d.da.b5 ? 'b5' : k >= q[1] ? q[0] : null; if (ai) { d.da[ai] = true; d.hen.push(ai); }
}
/** Cụ đã nói ra và chỉ còn ba gò trở xuống: tim ngừng một nhịp cho nghe rõ tiếng báo, ở đúng phía gò còn sót. */
function baoSapXong(b, w) {
  const d = b.d, J = b.active.filter(n => n.st === ST.STIFF), con = J.length - (w.mods.finaleSkip || 0); if (d.bao || !d.yen || con < 1 || con > 3 || d.quanh.length === 0) return;   // toa Mạch Lạc, Găng Sắt lo giùm vài khớp nên trừ ra, cho khớp với số trên nút
  d.bao = true; const q = ganNhat(d.quanh, J[0].x, J[0].z); w.hz.clear(); b.wait = Math.max(b.wait, giay(b, 1.8)); w.emit('say', { ai: q.ai, text: `Nghe kìa! Còn ${SO[con]} chỗ nữa thôi!`, dur: 2.6, x: q.x, y: 2.6, z: q.z });
}
/** Pha 3: mỗi người ghé vào làm đúng việc quen tay của mình một lần. */
const VIECGHE = {
  b1(b, w, g) { g.don = 6; },                                             // trả lời sáu Cục Đau đang vây người chơi
  b2(b, w) { w.heal(1); b.active.filter(n => n.st === ST.STIFF).slice(0, 2).forEach(n => { b.d.cao.push({ node: n.i, t: 5 }); w.emit('dancao', { node: n.i, x: n.x, z: n.z }); }); },
  b3(b, w, g) { b.d.dam = b.active.filter(n => n.st === ST.STIFF).sort((m, n) => hyp(m.x - w.player.x, m.z - w.player.z) - hyp(n.x - w.player.x, n.z - w.player.z)).slice(0, 5).map(n => n.i); w.emit('damlung', { nodes: b.d.dam, dur: g.dur - g.t }); },
  b4(b, w, g) { b.d.do = 4.5; for (const h of w.hz.list) if (h.type === 'ring') h.dead = true; w.hz.list = w.hz.list.filter(h => !h.dead); w.emit('dochan', { x: g.x, z: g.z }); },
  b5() {},
};
/** Cụ nói ra được rồi: tim lặng hẳn một nhịp, rồi đập thật êm, khe rộng gần nửa vòng, cho tới cú RẮC. */
function* yen(b, w) {
  w.hz.clear(); b.act('thodai', 1.8); yield giay(b, 2.4);
  while (true) { b.act('nhiptim', 1.3 * w.D.tele); w.hz.ring({ x: 0, z: 0, r0: 0.5, r1: 24, speed: 4.4, w: 0.8, tele: 1.3, gaps: khe(3, 0.72, w.rng.range(0, TAU)), style: 'nhiptim', ten: 'Nhịp tim' }); yield giay(b, 1.4); b.act('thodai', 1.8); yield 2.2; }
}
/** Pha 3: từng người tới, quỳ xuống bên một khúc phố, đấm mềm giúp bốn gò gần nhất rồi ở lại. */
function quyQuanh(b, w, g, dt) {
  if (g.k === 0 && g.t > 0.7) { g.k = 1; noiHo(w, g, 1); VIECGHE[g.ai](b, w, g); b.d.quanh.push({ ai: g.ai, x: g.x, z: g.z }); g.go = b.sk.treat.filter(n => n.st === ST.STIFF).sort((m, n) => hyp(m.x - g.x, m.z - g.z) - hyp(n.x - g.x, n.z - g.z)).slice(0, 4).map(n => n.i); }
  if (g.go) for (const i of g.go) giupMem(w, b.sk.nodes[i], 17 * dt);
  if (g.don > 0 && g.t > 1 + (6 - g.don) * 0.13) { g.don--; traLoi(b, w, g); }
  if (g.k === 1 && g.t > 2.9) { g.k = 2; if (g.ai === 'b3') noi(b, w, 'p3', 0); if (g.ai === 'b5') { noi(b, w, 'met', 0); if (!w.allRipe) { b.d.yen = true; b.script = yen(b, w); b.wait = 0; } } }
  if (g.t >= g.dur) b.d.dam = [];
}
/** Một lá thư: đập vỡ Cục Đau gần người chơi nhất, hết cục thì gửi vào một gò còn cứng. */
function traLoi(b, w, g) {
  const p = w.player, m = w.minions.list.filter(q => q.type !== 'con' && !q.dead).sort((x, y) => hyp(x.x - p.x, x.z - p.z) - hyp(y.x - p.x, y.z - p.z))[0];
  if (m) { w.emit('thugui', { x0: g.x, z0: g.z, x: m.x, z: m.z }); return w.minions.pop(m); }
  const J = b.active.filter(q => q.st === ST.STIFF); if (!J.length) return; const n = w.rng.pick(J); w.emit('thugui', { x0: g.x, z0: g.z, x: n.x, z: n.z, node: n.i }); giupMem(w, n, 16);
}
const VIEC = {
  /** Anh Tám: "trả lời" từng Cục Đau một, hết cục thì gửi vào gò. */
  b1(b, w, g, dt) {
    if (g.k === 0 && g.t > 1) { g.k = 1; noiHo(w, g, 0); }
    if (g.t < 1.5 || g.t < 1.5 + g.buoc * 0.13 || g.buoc >= 20) return; g.buoc++; traLoi(b, w, g);
  },
  /** Cô Trăm Chân: chạy dọc phố, dán ba miếng cao vào ba gò còn cứng, kèm ly trà đá hồi một tim. */
  b2(b, w, g, dt) {
    const L = b.sk.treat, u = sat((g.t - 0.6) / 3.2), q = L[Math.min(N - 1, Math.floor((1 - u) * (N - 1)))]; g.x = q.bx + 2.4; g.z = q.bz;
    if (g.k === 0 && g.t > 0.7) { g.k = 1; noiHo(w, g, 0); const J = b.active.filter(n => n.st === ST.STIFF); g.dich = [0.15, 0.5, 0.85].map(f => J[Math.floor(f * J.length)]).filter(Boolean).map(n => n.i); }
    if (g.dich) for (const i of g.dich.slice()) if (L[0].i + Math.floor((1 - u) * (N - 1)) <= i) { g.dich.splice(g.dich.indexOf(i), 1); const n = b.sk.nodes[i]; n.plaster = Math.max(n.plaster, 9); b.d.cao.push({ node: i, t: 7 }); w.emit('dancao', { node: i, x: n.x, z: n.z }); }
    if (g.k === 1 && g.t > 4) { g.k = 2; w.heal(1); }
  },
  /** Đàn con nhà Mẹ Bống: hồi trước sưởi nhầm, giờ biết đấm lưng thật. Năm gò liền nhau vừa mềm vừa giữ nóng. */
  b3(b, w, g, dt) {
    if (g.k === 0 && g.t > 0.7) { g.k = 1; noiHo(w, g, 0); const c = ganNhat(b.active, w.player.x, w.player.z) || b.sk.treat[4], J = b.active.sort((m, n) => Math.abs(m.i - c.i) - Math.abs(n.i - c.i)).slice(0, 5); b.d.dam = J.map(n => n.i); w.emit('damlung', { nodes: b.d.dam, dur: g.dur - g.t }); }
    for (const i of b.d.dam) { const n = b.sk.nodes[i]; if (n.st === ST.RIPE) n.heat = 1; else giupMem(w, n, 24 * dt); }
    if (g.t >= g.dur) b.d.dam = [];
  },
  /** Bác Đá Tảng: chống chân cụ lên, một lúc lâu không còn đập chân hay động đất. */
  b4(b, w, g) {
    if (g.k === 0 && g.t > 0.6) { g.k = 1; noiHo(w, g, 0); b.d.do = 11; for (const h of w.hz.list) if (['banchan', 'cam', 'dongdat'].includes(h.style)) h.dead = true; w.hz.list = w.hz.list.filter(h => !h.dead); for (const c of b.d.chi) c.T = 0; w.emit('dochan', { x: g.x, z: g.z }); b.interrupt(1.6); }
  },
  /** Chị Im Lặng: lần đầu tiên trong đời lên tiếng. Mọi đòn tan hết, cụ ngẩn người ra. */
  b5(b, w, g) {
    if (g.k === 0 && g.t > 1.3) { g.k = 1; noiHo(w, g, 0); w.emit('hettoang', { x: g.x, z: g.z }); for (const h of w.hz.list) if (h.type === 'bolt') w.oil(h.x, h.z, 1); w.hz.clear(); for (const m of w.minions.list) if (m.type !== 'con') w.minions.pop(m); b.interrupt(3.4); }
  },
};
