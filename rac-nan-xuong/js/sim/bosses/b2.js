// BN2 — Cô Trăm Chân, rết giao hàng. (Studio Xanh - bot trùm giữ file này)
// Tính cách: không dừng được, sợ trễ, nhưng gặp đèn đỏ là đứng nghiêm. Người chơi điều khiển trận bằng hai cột đèn.
// Đèn xanh: cô chạy và ra đòn. Bắn đầy một cột đèn: vàng rồi đỏ, cô đứng im 4 giây. Hết đỏ: phóng thẳng theo hướng đang đứng.
import { TAU, clamp, hyp } from '../../core/math.js';
import { ST } from '../spine.js';
import { rut, giay, noi, dai, khe, cucDau, toiThanh, ganNhat, ho, demHo, MEO_CUC } from './xanh.js';

const D = Array.from({ length: 14 }, (_, i) => ({ id: 'd' + (i + 1), r: 1.05 - i * 0.012, y: 0.95, hp: 165, kink: 0.9, armor: [1, 4, 7, 8, 11, 14].includes(i + 1) ? 80 : 0 }));
// Kiện hàng che ba khớp ở đầu, giữa, cuối mỗi nửa thân: mở kiện giữa là hai đoạn nối thành một chuỗi dài.
export const MON = {   // món nằm trong từng kiện
  d1: ['goi', 'Gối ôm hình cá'], d4: ['banhkem', 'Bánh sinh nhật giao trễ ba ngày'], d7: ['hop', 'Cái hộp đựng một cái hộp'],
  d8: ['dep', 'Một chiếc dép trái'], d11: ['noicom', 'Nồi cơm điện đang nấu dở'], d14: ['meo', 'Con mèo tự chui vào'],
};
const DEN = { NAP: 66, VANG: 0.75, DO: 4.2, HOI: 6.5 };  // bắn bao nhiêu thì đổi đèn; vàng, đỏ mấy giây; mấy giây sau mới bắn lại được
const RAI = [1.5, 1.05];                                // vừa chạy vừa rớt hàng: pha 1, pha 2 mấy giây một thùng

export default {
  id: 'b2', so: 2, studio: 'xanh', ten: 'Cô Trăm Chân', loai: 'Rết giao hàng', benh: 'Trẹo mười bốn đốt vì chở quá tải',
  ganh: 'Hàng của cả thành phố, và một gói giao nhầm từ năm ngoái',
  arena: { hw: 19, hd: 13 }, start: { x: -10, z: -6, ang: 0 }, playerStart: { x: 4, z: 8 }, margin: 1.5,
  nodes: [{ id: 'dau', r: 1.15, y: 1.05 }, ...D, { id: 'duoi', r: 0.55, y: 0.6 }],
  chains: [{ name: 'song', nodes: ['dau', ...D.map(d => d.id), 'duoi'], gap: 1.5, driver: 0, maxBend: 0.62, align: 0.25, wave: { amp: 0.28, len: 0.9, speed: 7 } }],
  phases: [{ joints: ['d8', 'd9', 'd10', 'd11', 'd12', 'd13', 'd14'] }, { joints: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'] }],
  nhac: { a: 'b2a', b: 'b2b' },

  loiVao: ['Né ra né ra! Cô còn chín mươi đơn!', 'Đau lưng hả? Có. Để giao xong đã.'],
  loi: {
    p1: ['Tránh đường! Hàng dễ vỡ!', 'Trễ ba phút là người ta cho một sao đó!', 'Trăm cái chân mà không chân nào rảnh.'],
    do: ['Đèn đỏ hả? Rồi, rồi, cô đứng.', 'Luật là luật. Mà lẹ lên giùm cô!'],
    hang: ['Ủa, ai gửi cái này vậy trời?', 'Thôi rớt rồi. Nhẹ lưng thiệt.'],
    vang: ['Đèn vàng là đèn chạy cho lẹ!'],
    p2: ['Cô mà nghỉ thì ai giao?', 'Lưng... hình như thẳng ra rồi?'],
    p3: ['Khuya rồi. Đèn chớp vàng rồi.', 'Giờ này đi hay dừng, không ai bảo nữa.', 'Còn đúng một gói. Tìm hoài không ra nhà.'],
    nghi: ['Đèn đỏ hả? ...May quá.'],
    het: ['Cho cô đứng yên một chút nha.'],
  },
  loiKhoi: ['Nhẹ quá. Mai cô nghỉ. Nghỉ nguyên một ngày.', 'Ủa, gói cuối này... đề tên cô mà?'],
  danhGia: {
    5: 'Giao cái lưng đúng hẹn, nguyên vẹn, không móp. Thầy mà đi giao hàng là cô thất nghiệp.',
    4: 'Nhẹ hẳn. Trừ một sao vì thầy bật đèn đỏ hoài, cô trễ mất bảy đơn.',
    3: 'Cũng đỡ. Nhưng thầy đạp lộn đốt số tám hai lần. Cô có đếm.',
    2: 'Lưng thì thẳng mà hàng rớt hết. Ai đền cái bánh sinh nhật?',
    1: 'Thầy đứng giữa ngã tư suốt buổi. Người gì không biết nhìn đường.',
  },
  meo: {
    'Phóng qua đường': 'Thấy vạch đỏ dưới đất thì bước ngang ra, xong quay lại bắn vào sườn cô.',
    'Ném hàng': 'Thùng rơi chỗ bạn đang đứng. Cứ đi tiếp là trượt hết.',
    'Rớt hàng': 'Đừng đứng yên một chỗ mà bắn: vừa đi vừa bắn.',
    'Vượt đèn vàng': 'Đừng đứng trước mặt cô lúc bắn cột đèn.',
    'Dậm trăm chân': 'Chân dậm từ đầu xuống đuôi. Lùi khỏi thân cô ba bước là yên.',
    'Siết vòng': 'Bị quây thì lướt xuyên qua người cô, hoặc chạy ra chỗ hở trước mặt cô.',
    'Trả hàng': 'Hàng rơi theo hàng lối, giữa các vòng đỏ luôn có đường trống.',
    'Thở dài': 'Sóng chậm có khe. Đứng vào khe, hoặc lướt xuyên qua.',
    ...MEO_CUC,
  },

  init(b, w) {
    const d = b.d; d.hang = {}; for (const id in MON) d.hang[b.n(id).i] = MON[id][0];
    d.den = { mau: 'xanh', nap: 0, t: 0, dur: 0, hoi: 0, tu: 0 };
    const trung = (t, w2, amt) => {                                       // bắn cột nào cũng nạp chung một đèn
      const q = d.den; q.nap = Math.min(1, q.nap + amt / DEN.NAP); q.hitT = 0; q.tu = 0; w2.emit('dennap', { k: q.nap, x: t.x, z: t.z });
      if (q.nap >= 1) doiDen(b, w2, 'vang', t);
    };
    for (const [id, x, z] of [['den1', -9, -6], ['den2', 9, 6]]) w.targets.push({ id, kind: 'den', x, z, r: 0.85, bias: 2.5, off: false, nap: 0, onHit: trung });
  },
  onPhase(b, w, k) {
    const d = b.d; d.phong = null; d.rai = 2; w.hz.clear();
    if (d.den) { doiDen(b, w, k >= 3 ? 'chop' : 'xanh'); d.den.hoi = 2; d.den.tu = k === 1 ? 5.5 : 0; }     // pha 1: đèn tự đỏ một lần cho người chơi thấy
    if (k >= 3) b.mood = 'hien';
  },
  onInterrupt(b) { const d = b.d; d.phong = null; d.khongrai = false; b.hoT = 0; if (d.den.mau === 'do') d.den.xl = false; },   // còn đỏ thì tỉnh dậy lại đứng nghiêm (stepDen chen lại)
  onArmorBreak(b, w, n) {
    const [mon, ten] = MON[n.id]; for (let i = 0; i < 3; i++) w.oil(n.x, n.z, n.y + 1);
    w.emit('roihang', { node: n.i, mon, ten, x: n.x, z: n.z }); noi(b, w, 'hang');
  },
  onAllRipe(b, w) { b.d.noi.t = -99; noi(b, w, 'het'); b.idle(); },
  /** Bot chơi thử: cột đèn đang sáng xanh và có vòng nạp thì bắn cho đỏ, vì đỏ là cô đứng im, khớp mềm gấp đôi. */
  goiYBot(b, w, H) {
    const p = w.player, t = ganNhat(w.targets.filter(q => q.kind === 'den' && !q.off), p.x, p.z); if (H.tham < 4 || !t || b.active.filter(n => n.st === ST.STIFF).length < 2) return null;
    return hyp(t.x - p.x, t.z - p.z) < 11.5 ? { ban: t } : { di: t };
  },
  update(b, w, dt) { demHo(b, dt); stepDen(b, w, dt); stepPhong(b, w, dt); stepRai(b, w, dt); },

  brains: [
    function* pha1(b, w) {
      while (true) {
        yield* chay(b, w, 6.4, 1.9); noi(b, w, 'p1');
        yield* DON[rut(b, 'p1', ['phong', 'nem', 'nhip'])](b, w, 1);
        cucDau(b, w, 2); yield* thong(b, w, 0.9);
      }
    },
    function* pha2(b, w) {
      while (true) {
        yield* chay(b, w, 7.4, 1.4); noi(b, w, 'p2');
        yield* DON[rut(b, 'p2', ['phong2', 'cuon', 'nemchay', 'nhip'])](b, w, 2);
        cucDau(b, w, 3); yield* thong(b, w, 0.8);
      }
    },
    function* pha3(b, w) {
      while (true) {
        di(b, w); yield 1.6; noi(b, w, 'p3', 7);
        yield* DON[rut(b, 'p3', ['buocnang', 'thodai', 'trahang'])](b, w, 3);
        cucDau(b, w, 2, ['cuc']); yield 0.8;
      }
    },
  ],
};

// ------------------------------------------------------------------ ĐÈN GIAO THÔNG
function doiDen(b, w, mau, t) {
  const q = b.d.den; q.mau = mau; q.t = 0; q.xl = false; q.dur = mau === 'vang' ? (b.phase === 2 ? 0.65 * w.D.tele + 0.62 : DEN.VANG) : mau === 'do' ? DEN.DO + (b.finale ? 1 : 0) : 0;
  if (mau === 'xanh' || mau === 'chop') { q.nap = 0; q.hoi = DEN.HOI; }
  for (const c of w.targets) if (c.kind === 'den') c.off = true;
  w.emit('den', { mau, x: t?.x, z: t?.z });
}
function stepDen(b, w, dt) {
  const q = b.d.den; q.t += dt; q.hitT = (q.hitT ?? 9) + dt;
  if (q.tu > 0 && (q.tu -= dt) <= 0) { doiDen(b, w, 'vang', w.targets[0]); w.emit('goiy', { text: 'Đèn đỏ thì cô đứng lại. Bắn cột đèn để bật đèn đỏ!', dur: 4.5 }); }
  if (q.mau === 'vang') { if (!q.xl && b.stunT <= 0) { q.xl = true; chen(b, w, denVang(b, w)); } if (q.t >= q.dur) doiDen(b, w, 'do'); }
  else if (q.mau === 'do') { if (!q.xl && b.stunT <= 0) { q.xl = true; chen(b, w, denDo(b, w)); } if (q.t >= q.dur) doiDen(b, w, b.finale ? 'chop' : 'xanh'); }
  else {
    if (q.hoi > 0) { q.hoi -= dt; if (q.hoi <= 0) w.emit('den', { mau: 'san' }); }       // 'san': đèn bắn lại được
    if (q.hitT > 2.5) q.nap = Math.max(0, q.nap - 0.12 * dt);
  }
  const mo = (q.mau === 'xanh' || q.mau === 'chop') && q.hoi <= 0 && !b.d.phong;
  for (const c of w.targets) if (c.kind === 'den') { c.off = !mo; c.nap = q.nap; }
}
/** Chen một kịch bản vào giữa: bỏ đòn đang báo, chạy xong thì não của pha tự chạy lại. */
function chen(b, w, g) { b.d.phong = null; b.d.khongrai = false; b.script = g; b.wait = 0; w.hz.list = w.hz.list.filter(h => h.phase !== 'tele' || h.keep); }
function* denVang(b, w) {
  if (b.phase === 2) { noi(b, w, 'vang', 3); yield* phong(b, w, { a: b.ang, tele: 0.65, max: 13, ten: 'Vượt đèn vàng' }); return yield 9; }   // pha 2: thấy vàng là ráng vượt
  b.act('thang', DEN.VANG); b.dir(b.ang, 0, { acc: 5, turn: 0.4 }); yield 9;
}
function* denDo(b, w) {
  const T = Math.max(0.1, b.d.den.dur - b.d.den.t); b.idle(); b.act(b.finale ? 'nghi' : 'dungden', T); b.hoT = Math.max(0, b.finale ? T : T - 0.95 * w.D.tele);   // đứng yên thật thì khớp mới mềm gấp đôi
  b.d.noi && (b.d.noi.t -= 3); noi(b, w, b.finale ? 'nghi' : 'do');
  if (b.finale) { yield giay(b, T); return; }
  yield giay(b, Math.max(0, T - 0.95 * w.D.tele));                                  // giây cuối đèn đỏ: rồ ga, vạch đường ngay trước mặt
  yield* phong(b, w, { a: b.ang, tele: 0.95, ten: 'Phóng qua đường' }); yield* thong(b, w, 0.8);
}

// ------------------------------------------------------------------ CHẠY
/** Chạy vòng quanh người chơi để cả dàn khớp lướt qua trước mũi súng, khỏi phải đuổi. */
function* chay(b, w, v, t) {
  const p = w.player, cx = clamp(p.x * 0.4, -6, 6), cz = clamp(p.z * 0.35, -3, 3), a = Math.atan2(b.z - cz, b.x - cx);
  let cw = Math.cos(b.ang - a - Math.PI / 2) >= 0 ? 1 : -1; if (w.rng.chance(0.25)) cw = -cw;
  b.orbit(cx, cz, 8.2, v, { cw, turn: 2.6 }); yield t;
}
/** Sau mỗi đòn: chạy chậm lại, thở. Khoảng hở để bắn. */
function* thong(b, w, t) { yield* chay(b, w, 3, t); }
function di(b, w) { const p = w.player; b.orbit(clamp(p.x * 0.3, -5, 5), clamp(p.z * 0.3, -3, 3), 7.6, 2.4, { cw: b.d.cw ||= 1, turn: 1.2 }); }

/** Phóng theo làn: báo cả làn, rồi đầu chạy tới khúc nào thì khúc đó đau. */
function* phong(b, w, o) {
  const V = 25, le = 1.6, a = o.a, L = clamp(toiThanh(w, b.x, b.z, a, le), 3, o.max || 99); b.d.phong = null;
  b.dir(a, 0, { turn: 7, acc: 9 }); b.act('ruga', o.tele * w.D.tele); w.emit('coi', { x: b.x, z: b.z });
  const [h] = dai(w, { x: b.x, z: b.z, ang: a, L: L + 1, w: 3, tele: o.tele, speed: V, doan: 5, style: 'lan', ten: o.ten });
  h.onLive = () => { b.d.phong = { a, L, V, s: 0, x: b.x, z: b.z }; b.act('phong', L / V); };
  yield giay(b, o.tele * w.D.tele + L / V + 0.12); b.d.phong = null;
}
function stepPhong(b, w, dt) {
  const q = b.d.phong; if (!q) return; q.s = Math.min(q.L, q.s + q.V * dt); b.sp = 0; b.mv = { mode: 'idle', speed: 0, turn: 0 };
  b.ang = q.a; b.x = q.x + Math.cos(q.a) * q.s; b.z = q.z + Math.sin(q.a) * q.s;
}

/** Vừa chạy vừa rớt hàng: mỗi thùng nhắm chỗ người chơi sắp tới. Chỉ rơi từ đốt còn đau (R6), đèn đỏ thì thôi. */
function stepRai(b, w, dt) {
  const d = b.d; if (b.finale || b.stunT > 0 || d.den.mau === 'do' || d.phong || d.khongrai) return;
  if ((d.rai -= dt * b.tempo) > 0) return; d.rai = RAI[b.phase - 1] * w.rng.range(0.85, 1.15); const J = b.active; if (!J.length) return;
  const q = w.rng.pick(J), p = w.player, a = w.rng.range(0, TAU), e = w.rng.range(0, 1.6);
  w.hz.lob({ x0: q.x, z0: q.z, x: p.x + p.vx * 0.35 + Math.cos(a) * e, z: p.z + p.vz * 0.35 + Math.sin(a) * e, dur: 1, r: 1.45, h: 4.5, style: 'hang', ten: 'Rớt hàng' });
}

// ------------------------------------------------------------------ BỘ ĐÒN
const DON = {
  * phong(b, w) { yield* phong(b, w, { a: b.toPlayer(), tele: 0.95, ten: 'Phóng qua đường' }); },
  /** Pha 2: phóng hai lượt thành chữ X, lượt sau báo ngắn hơn, dọc đường rớt hàng. */
  * phong2(b, w) {
    for (let i = 0; i < 2; i++) {
      const x = b.x, z = b.z, a = b.toPlayer(), L = toiThanh(w, x, z, a, 3); yield* phong(b, w, { a, tele: i ? 0.8 : 0.95, ten: 'Phóng qua đường' });
      for (let k = 1; k <= 3; k++) { const s = L * k / 3.6, e = (k % 2 ? 1 : -1) * 2.9; w.hz.lob({ x0: b.x, z0: b.z, x: x + Math.cos(a) * s - Math.sin(a) * e, z: z + Math.sin(a) * s + Math.cos(a) * e, dur: 0.95, r: 1.7, h: 4, style: 'hang', ten: 'Ném hàng' }); }
    }
  },
  /** Ném hàng: thùng đầu rơi đúng chỗ đang đứng, các thùng sau đón đường chạy. */
  * nem(b, w, k) {
    b.orbit(0, 0, 8.4, 4, { cw: Math.cos(b.ang - Math.atan2(b.z, b.x) - Math.PI / 2) >= 0 ? 1 : -1 }); b.act('nemhang', 0.75); yield 0.75;
    const p = w.player, n = 5;
    for (let i = 0; i < n; i++) {
      const q = b.sk.nodes[3 + Math.floor(w.rng.range(0, 10))], u = i * 0.16, a = w.rng.range(0, TAU), e = i % 2 ? 2.6 : 0;
      w.hz.lob({ x0: q.x, z0: q.z, x: p.x + p.vx * u + Math.cos(a) * e, z: p.z + p.vz * u + Math.sin(a) * e, dur: 1, r: 1.8, h: 6, style: 'hang', ten: 'Ném hàng', onLive: h => { if (i === 0) w.minions.spawn('cuc', h.x, h.z); } });
      yield 0.2;
    }
    yield 0.5;
  },
  /** Pha 2: vừa chạy vừa ném, thùng rải theo đường chạy của người chơi. */
  * nemchay(b, w) { yield* chay(b, w, 8.5, 0.2); for (let i = 0; i < 2; i++) yield* DON.nem(b, w, 2); },
  /** Trăm chân dậm lần lượt từ đầu xuống đuôi, hai bên thân. Pha 2 dậm thêm một lượt ngược lên. */
  * nhip(b, w, k) {
    const N = b.sk.nodes, step = 0.105, luot = k >= 2 ? 2 : 1, T = 0.72; b.dir(b.ang, 1.6, { acc: 6, turn: 0.3 }); b.act('nhipchan', (T + 14 * step) * w.D.tele);
    for (let l = 0; l < luot; l++) {
      for (let j = 1; j <= 14; j++) { const n = N[l ? 15 - j : j]; if (n.st === ST.CURED) continue; dam(w, n, 1.95, 1.3, T, 'Dậm trăm chân'); yield giay(b, step); }
      yield 0.35;
    }
    yield 0.5;
  },
  /** Pha 2: chạy quây thành cái chuồng quanh người chơi rồi siết. Chuồng luôn hở một phần tư ở trước mặt cô. */
  * cuon(b, w) {
    const p = w.player, cx = clamp(p.x, -11, 11), cz = clamp(p.z, -5.5, 5.5), a = Math.atan2(b.z - cz, b.x - cx), cw = Math.cos(b.ang - a - Math.PI / 2) >= 0 ? 1 : -1;
    b.d.khongrai = true; b.act('cuon', 2.2); b.orbit(cx, cz, 4.9, 12.5, { cw, turn: 5, acc: 6 }); yield 2.1;
    b.act('siet', 0.95 * w.D.tele); b.orbit(cx, cz, 4.7, 5, { cw, turn: 5 }); w.hz.circle({ x: cx, z: cz, r: 3.9, tele: 0.95, life: 0.2, style: 'siet', ten: 'Siết vòng' }); yield giay(b, 0.95 * w.D.tele + 0.1);
    b.d.khongrai = false; b.idle(); yield* ho(b, 'chongmat', 1.6);          // chóng mặt: khoảng hở lớn
  },
  // ---- pha 3: đi bộ, mệt, đòn rộng và chậm
  * buocnang(b, w) {
    const N = b.sk.nodes, step = 0.2; b.act('nhipchan', (1.15 + 7 * step) * w.D.tele);
    for (let j = 1; j <= 14; j += 2) { dam(w, N[j], 2.7, 2.1, 1.15, 'Dậm trăm chân'); yield giay(b, step); }
    yield 1.1;
  },
  * thodai(b, w) {
    b.dir(b.ang, 0.4, { acc: 4 }); b.act('thodai', 1.2 * w.D.tele); const h = b.n('dau');
    w.hz.ring({ x: h.x, z: h.z, speed: 5.2, w: 1.1, r1: 30, tele: 1.2, gaps: khe(3, 0.42, w.rng.range(0, TAU)), style: 'thodai', ten: 'Thở dài' }); yield 2;
  },
  /** Cả núi hàng bật tung: thùng rơi so le như bàn cờ, giữa các vòng luôn có lối đi. */
  * trahang(b, w) {
    b.dir(b.ang, 0.3, { acc: 4 }); b.act('trahang', 1.4); yield 1.1; const p = w.player, so = w.rng.int(0, 1), ox = clamp(p.x, -9, 9), oz = clamp(p.z, -5, 5);
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
      if ((i + j + 9) % 2 !== so) continue; const x = ox + i * 4.4, z = oz + j * 4.6; if (Math.abs(x) > 18 || Math.abs(z) > 12.4) continue;
      const q = b.sk.nodes[w.rng.int(2, 13)]; w.hz.lob({ x0: q.x, z0: q.z, x, z, dur: 1.45, r: 2.35, h: 9, style: 'hang', ten: 'Trả hàng' });
    }
    yield 1.6;
  },
};
/** Một cặp chân dậm xuống hai bên khớp n. */
function dam(w, n, xa, r, tele, ten) {
  for (const s of [-1, 1]) w.hz.circle({ x: n.bx - Math.sin(n.ang) * s * xa, z: n.bz + Math.cos(n.ang) * s * xa, r, tele, life: 0.12, style: 'chan', ten, thu: n.i });
}
