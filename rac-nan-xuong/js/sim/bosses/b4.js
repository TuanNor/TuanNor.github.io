// BN4 — Bác Đá Tảng, người đá khuân vác. (Studio Xanh - bot trùm giữ file này)
// Tính cách: việc gì cũng "để bác", tưởng người chơi là phụ hồ nên quăng gạch cho bắt, đầm nền, vỗ tay phủi bụi, mệt thì ngồi phịch.
// Mẹo riêng: khớp nào cũng bọc đá. Bắn vỡ từng viên, hoặc đứng sát tường (hay sau tảng đá bác vừa ném) dụ bác lăn tới rồi né: đá rụng cả mảng.
// Xương chữ X: ngực là ngã tư, đạp vào đó thì RẮC tỏa ra cả đầu, hai tay, hai chân cùng lúc.
import { TAU, clamp, damp, hyp, sat, smooth, lerp } from '../../core/math.js';
import { ST } from '../spine.js';
import { rut, giay, noi, dai, khe, cucDau, toiThanh, ho, demHo, MEO_CUC } from './xanh.js';

const LAN = { V: 16, RONG: 4.6, THEM: 3.6, DAI: 15.5, LE: 2.6 };        // lăn: tốc độ, bề rộng, quá người chơi thêm mấy mét, dài nhất, bán kính quả cầu
const RUNG = 88;                                                         // đâm tường thì mỗi khớp rụng chừng này đá
// Chỗ từng khớp nằm khi cuộn thành quả cầu: góc quanh trục lăn, bán kính, lệch ngang
const CAU = {
  dau: [2.6, 1.3, 0], co: [2.05, 1.7, 0], nguc: [1.15, 1.1, 0], that: [0.15, 1.5, 0], hong: [-0.75, 1.7, 0],
  vaiT: [1.5, 1.5, -1.3], khuyuT: [2.6, 1.9, -1.4], banT: [-2.75, 1.9, -0.8], vaiP: [1.5, 1.5, 1.3], khuyuP: [2.6, 1.9, 1.4], banP: [-2.75, 1.9, 0.8],
  goiT: [-1.65, 1.9, -1], chanT: [-2.25, 1.9, -1.1], goiP: [-1.65, 1.9, 1], chanP: [-2.25, 1.9, 1.1],
};
const HANG = [-0.95, 1.4, 0.75];                                         // gốc đùi khi cuộn

export default {
  id: 'b4', so: 4, studio: 'xanh', ten: 'Bác Đá Tảng', loai: 'Người đá khuân vác', benh: 'Lún cột sống vì cõng nguyên căn nhà',
  ganh: 'Căn nhà xây dở của ai đó, cõng mười năm rồi', tam: 'nguc',
  arena: { hw: 17.5, hd: 13 }, start: { x: 0, z: -4, ang: Math.PI / 2 }, playerStart: { x: 0, z: 9 }, margin: 2.6, phaseDur: [2.4, 4],
  nodes: [
    { id: 'dau', r: 1.15, y: 3.0 }, { id: 'co', r: 1.05, y: 3.3, hp: 230, kink: 0.6, armor: 80 }, { id: 'nguc', r: 2.05, y: 3.4, hp: 310, kink: 0.5, armor: 145 }, { id: 'that', r: 1.65, y: 3.0, hp: 230, kink: 0.8, armor: 105 }, { id: 'hong', r: 1.7, y: 2.6, hp: 230, kink: 0.6, armor: 105 },
    { id: 'vaiT', r: 1.2, y: 3.2, hp: 230, kink: 0.4, armor: 90 }, { id: 'khuyuT', r: 1.05, y: 2.4, hp: 225, kink: 0.7, armor: 80 }, { id: 'banT', r: 1.4, y: 0.9 },
    { id: 'vaiP', r: 1.2, y: 3.2, hp: 230, kink: 0.4, armor: 90 }, { id: 'khuyuP', r: 1.05, y: 2.4, hp: 225, kink: 0.7, armor: 80 }, { id: 'banP', r: 1.4, y: 0.9 },
    { id: 'goiT', r: 1.05, y: 1.8, hp: 190, kink: 0.6, armor: 90 }, { id: 'chanT', r: 1.1, y: 0.7 }, { id: 'goiP', r: 1.05, y: 1.8, hp: 190, kink: 0.6, armor: 90 }, { id: 'chanP', r: 1.1, y: 0.7 },
  ],
  chains: [{ name: 'song', nodes: ['dau', 'co', 'nguc', 'that', 'hong'], gap: [1.2, 1.7, 2.0, 1.7], driver: 2, neck: 0.8, maxBend: 0.35, align: 3 }],
  limbs: [
    { name: 'tayT', anchor: 'nguc', side: -1, at: [0.15, 1.05, 1], seg: [2.5, 2.7], nodes: ['vaiT', 'khuyuT', 'banT'], rest: [2.2, 3.6], stride: 2.6, up: 1, out: 0.8 },
    { name: 'tayP', anchor: 'nguc', side: 1, at: [0.15, 1.05, 1], seg: [2.5, 2.7], nodes: ['vaiP', 'khuyuP', 'banP'], rest: [2.2, 3.6], stride: 2.6, up: 1, out: 0.8 },
    { name: 'chanT', anchor: 'hong', side: -1, at: [-0.1, 0.7, 0.9], seg: [1.9, 1.9], nodes: ['goiT', 'chanT'], rest: [0.2, 2.2], stride: 2, up: 0.6, out: 1 },
    { name: 'chanP', anchor: 'hong', side: 1, at: [-0.1, 0.7, 0.9], seg: [1.9, 1.9], nodes: ['goiP', 'chanP'], rest: [0.2, 2.2], stride: 2, up: 0.6, out: 1 },
  ],
  phases: [{ joints: ['that', 'hong', 'goiT', 'goiP'] }, { joints: ['co', 'nguc', 'vaiT', 'khuyuT', 'vaiP', 'khuyuP'] }],
  nhac: { a: 'b4a', b: 'b4b' },

  loiVao: ['Phụ hồ mới hả cháu? Né ra kẻo bác giẫm.', 'Đau hả? Đau quen rồi, để bác làm nốt.'],
  loi: {
    p1: ['Để đó bác làm.', 'Nền này phải đầm cho chắc.'],
    nem: ['Bắt lấy nè cháu!'],
    lan: ['Đứng xê ra, bác lăn cho phẳng!'],
    tuong: ['Ui da. Tường này bác mới xây.', 'Chóng mặt quá. Cho bác ngồi chút.'],
    p2: ['Nhà người ta gửi, sao bỏ xuống được.', 'Ủa, chân bác nhẹ hẳn. Lạ ghê.'],
    ngoi: ['Bác ngồi một chút thôi nha.'],
    p3: ['Thôi... để xuống một lát vậy.', 'Cõng mười năm. Quên mất là nhà của ai.', 'Tay bác run. Cháu đừng đứng gần.'],
    het: ['Đạp nhẹ thôi. Trong ngực bác có tổ chim.'],
  },
  loiKhoi: ['Ngộ ghê. Đứng thẳng thì thấy được cả mái nhà.', 'Mai bác hỏi xem nhà này của ai.'],
  danhGia: {
    5: 'Mười năm nay bác mới ngồi dậy mà không kêu. Lần sau tới chơi, bác xây cho cái phòng khám.',
    4: 'Tốt. Trừ một sao vì đá rụng đầy sân, bác quét từ trưa tới giờ.',
    3: 'Lưng êm rồi mà tường thủng ba chỗ. Coi như huề.',
    2: 'Cháu bắt gạch dở lắm. Phụ hồ gì mà toàn né.',
    1: 'Bác tưởng cháu tới xách vữa. Ai dè cháu tới đạp bác.',
  },
  meo: {
    'Dậm đất': 'Thấy bác nhấc chân thì tìm khe hở của vòng sóng, hoặc lướt xuyên qua.',
    'Quăng đá': 'Bước khỏi vòng đỏ. Tảng đá nằm lại đó: dụ bác lăn vấp vào cho rụng đá.',
    'Lăn': 'Bác lăn thẳng một đường. Đứng sát tường rồi né ngang, bác đâm tường là rụng đá.',
    'Vỗ tay': 'Bác vỗ phía trước. Vòng ra sau lưng, hoặc áp sát ngực bác.',
    'Bụi vỗ tay': 'Bụi đá bay thưa. Lách giữa hai viên.',
    'Ngồi phịch': 'Bác nhổm mông lên thì chạy ra xa. Bác ngồi rồi thì tha hồ bắn.',
    'Xô vữa đổ': 'Xô vữa trên lưng bác hay sóng ra. Né xong nhớ đừng giẫm vũng, dính chân.',
    'Vữa ướt': 'Giẫm vào vũng vữa là chạy chậm hẳn. Đi vòng qua.',
    'Tay run': 'Bàn tay to nhưng rơi rất chậm. Thấy giơ lên là bước ra.',
    'Thở dài': 'Sóng chậm, khe rất rộng. Đứng yên trong khe là qua.',
    ...MEO_CUC,
  },

  init(b) { Object.assign(b.d, { cuon: 0, cuonToi: 0, quay: 0, nha: 0, cho: { x: 0, z: 0, ang: 0 }, chan: null, tay: null, gach: 2.5, lan: null, solan: 0 }); },
  layout(b, w, dt) {
    for (const c of b.chains) b.layoutChain(c, dt); for (const l of b.limbs) b.layoutLimb(l, dt);
    const d = b.d; if (d.cuon === undefined) return;
    d.cuon = d.cuonToi > d.cuon ? Math.min(1, d.cuon + dt * 2.6) : Math.max(0, d.cuon - dt * 3.2); if (d.cuon > 0) cuonLai(b, smooth(d.cuon));
    if (b.phase >= 3) d.nha = Math.min(1, d.nha + dt / 2.6);
  },
  onPhase(b, w, k) {
    const d = b.d; boDon(b); w.hz.clear(); if (k === 1) return; if (d.cuonToi !== undefined) d.cuonToi = 0;
    if (k >= 3) {
      for (const t of w.targets) if (t.kind === 'da') voDa(w, t, 0); b.mood = 'hien';
      d.cho = { x: clamp(b.x - Math.cos(b.ang) * 6, -w.arena.hw + 3.5, w.arena.hw - 3.5), z: clamp(b.z - Math.sin(b.ang) * 6, -w.arena.hd + 3.5, w.arena.hd - 3.5), ang: b.ang };
      b.act('dathanha', 3.2); w.emit('dathanha', { x: d.cho.x, z: d.cho.z }); noi(b, w, 'p3', 0);
    }
  },
  onInterrupt(b) { boDon(b); b.hoT = 0; },
  onArmorBreak(b, w, n) { w.emit('darung', { node: n.i, x: n.x, z: n.z }); w.oil(n.x, n.z, n.y); },
  onAllRipe(b, w) { b.d.noi.t = -99; noi(b, w, 'het'); b.idle(); },
  /** Bot chơi thử: còn từ hai khớp bọc đá thì đứng sát tường gần nhất để dụ bác lăn tới; bác đã cuộn lại thì lo né. */
  goiYBot(b, w, H) {
    if (H.tham < 4 || b.finale || b.d.cuonToi || b.stunT > 0 || b.active.filter(n => n.armor > 0).length < 2) return null; const p = w.player, B = w.arena, e = 2.4;
    const [x, z] = [[p.x, B.hd - e], [p.x, e - B.hd], [B.hw - e, p.z], [e - B.hw, p.z]].sort((m, n) => hyp(m[0] - p.x, m[1] - p.z) + 0.6 * hyp(m[0] - b.x, m[1] - b.z) - hyp(n[0] - p.x, n[1] - p.z) - 0.6 * hyp(n[0] - b.x, n[1] - b.z))[0]; return { di: { x, z } };
  },
  update(b, w, dt) { demHo(b, dt); stepLan(b, w, dt); stepGach(b, w, dt); chanDa(b, w); w.targets = w.targets.filter(t => !t.dead); },

  brains: [
    function* pha1(b, w) {
      while (true) {
        b.facePlayer(0.75, 2.4); yield 1.1; noi(b, w, 'p1');
        const chan = !b.cured('goiT') || !b.cured('goiP');                // R6: hai gối khỏi rồi thì hết dậm
        yield* DON[rut(b, 'p1', chan ? ['dam', 'nem', 'lan'] : ['nem', 'lan'])](b, w, 1);
        cucDau(b, w, 2); yield 0.6;
      }
    },
    function* pha2(b, w) {
      while (true) {
        b.facePlayer(1.3, 2.8); yield 0.8; noi(b, w, 'p2');
        const vai = !b.cured('vaiT') || !b.cured('vaiP'), khuyu = !b.cured('khuyuT') || !b.cured('khuyuP');
        yield* DON[rut(b, 'p2', ['ngoi', 'lan', ...(vai ? ['vo'] : []), ...(khuyu ? ['nem'] : [])])](b, w, 2);
        cucDau(b, w, 3); yield 0.5;
      }
    },
    function* pha3(b, w) {
      yield 0.6; while (true) { b.facePlayer(0.5, 0); yield 0.9; noi(b, w, 'p3', 7); yield* DON[rut(b, 'p3', ['tayrun', 'tho', 'tayrun'])](b, w, 3); cucDau(b, w, 1, ['cuc']); yield 0.9; }
    },
  ],
};

// ------------------------------------------------------------------ THÂN THỂ
/** Bị ngắt giữa chừng: buông tay chân, thôi lăn, mở người ra. */
function boDon(b) { const d = b.d; d.lan = null; d.cuonToi = 0; d.chan = d.tay = null; for (const l of b.limbs) l.free = false; }
/** Kéo mọi khớp về quả cầu đang lăn (k = 0..1). Tay chân cắm lại ngay dưới thân để lúc mở ra không bị kéo dài. */
function cuonLai(b, k) {
  const N = b.sk.id, c = Math.cos(b.ang), s = Math.sin(b.ang), y0 = 2.35;
  const cho = ([f, r, o]) => { const a = f - b.d.quay, u = r * Math.cos(a); return { x: b.x + c * u - s * o, y: y0 + r * Math.sin(a), z: b.z + s * u + c * o }; };
  const keo = (q, t) => { q.x = lerp(q.x, t.x, k); q.y = lerp(q.y, t.y, k); q.z = lerp(q.z, t.z, k); };
  for (const id in CAU) keo(N[id], cho(CAU[id]));
  for (const l of b.limbs) {
    const L = l.idx.map(i => b.sk.nodes[i]), q = n => ({ x: n.x, y: n.y, z: n.z });
    if (l.rootNode) { l.root = { ...q(L[0]), ang: b.ang }; l.mid = q(L[1]); l.end = q(L[2]); } else { keo(l.root, cho([HANG[0], HANG[1], HANG[2] * l.side])); l.mid = q(L[0]); l.end = q(L[1]); }
    const r = b.limbRest(l); l.x = r.x; l.z = r.z; l.y = 0; l.stepT = 0;
  }
}
/** Đưa bàn tay/bàn chân tới chỗ: f trước mặt, o ra ngoài, y cao. */
function dua(b, ten, f, o, y, k = 9) { const l = b.limb[ten], A = b.sk.nodes[l.a], c = Math.cos(b.ang), s = Math.sin(b.ang); l.free = true; l.k = k; l.gx = A.x + c * f - s * o * l.side; l.gz = A.z + s * f + c * o * l.side; l.gy = y; return l; }

// ------------------------------------------------------------------ LĂN, TẢNG ĐÁ, GẠCH RƠI
function stepLan(b, w, dt) {
  const q = b.d.lan; if (!q) return; const ds = Math.min(LAN.V * dt, q.L - q.s); q.s += ds; b.sp = 0; b.mv = { mode: 'idle', speed: 0, turn: 0 }; b.ang = q.a; b.d.quay += ds / 2.4;
  b.x = q.x + Math.cos(q.a) * q.s; b.z = q.z + Math.sin(q.a) * q.s; if (q.s < q.L - 1e-6) return;
  b.d.lan = null; w.emit('lan', { on: false }); if (q.va) damTuong(b, w, q);
}
/** Đâm tường hoặc vấp đá: đá trên người rụng cả mảng, bác ngồi ngẩn ra. Khoảng hở lớn nhất trận. */
function damTuong(b, w, q) {
  if (q.va.kind) voDa(w, q.va, 1); const x = b.x + Math.cos(q.a) * LAN.LE, z = b.z + Math.sin(q.a) * LAN.LE;
  b.interrupt(2.7); b.act('damtuong', 2.7); w.emit('damtuong', { x, z, a: q.a }); noi(b, w, 'tuong', 4);
  for (const n of b.active) if (n.armor > 0) { n.armor -= RUNG; if (n.armor <= 0) { n.armor = 0; w.emit('armorBreak', { node: n.i }); b.def.onArmorBreak(b, w, n); } else w.emit('armorHit', { node: n.i, amt: RUNG }); }
  for (const m of w.minions.list) if (m.type !== 'con' && hyp(m.x - x, m.z - z) < 6) w.minions.pop(m);
}
function datDa(b, w, x, z) {
  const D = w.targets.filter(t => t.kind === 'da' && !t.dead); if (D.length >= 3) voDa(w, D[0], 0);
  w.targets.push({ id: 'da' + (b.d.sda = (b.d.sda || 0) + 1), kind: 'da', x, z, r: 1.05, hp: 46, hpMax: 46, bias: 6, onHit(t, w2, amt) { t.hp -= amt; if (t.hp <= 0) voDa(w2, t, 2); } });
}
function voDa(w, t, dau) { if (t.dead) return; t.dead = t.off = true; for (let i = 0; i < dau; i++) w.oil(t.x, t.z, 0.8); w.emit('davo', { x: t.x, z: t.z }); }
/** Tảng đá và căn nhà đã đặt xuống thì chắn đường (lướt qua được đá). */
function chanDa(b, w) {
  const p = w.player; if (p.leap || p.dashT > 0) return;
  const day = (x, z, r) => { const dx = p.x - x, dz = p.z - z, d = hyp(dx, dz), m = r + p.r * 0.8; if (d < m && d > 1e-4) { p.x += dx / d * (m - d); p.z += dz / d * (m - d); } };
  for (const t of w.targets) if (t.kind === 'da' && !t.dead) day(t.x, t.z, t.r); if (b.phase >= 3) day(b.d.cho.x, b.d.cho.z, 2.4); w.clampArena(p, p.r);
}
/** Nền trận: xô vữa treo trên căn nhà cứ sóng sánh đổ vào chỗ người chơi sắp tới, để lại vũng dính chân (dính lúc bác lăn là nguy). */
function stepGach(b, w, dt) {
  const d = b.d; if (b.finale || b.stunT > 0 || d.cuonToi || (d.gach -= dt * b.tempo) > 0) return; d.gach = 3.3 * w.rng.range(0.85, 1.2);
  const p = w.player, n = b.n('that'), a = w.rng.range(0, TAU), e = w.rng.range(0, 1.4); w.hz.lob({ x0: n.x, z0: n.z, x: p.x + p.vx * 0.35 + Math.cos(a) * e, z: p.z + p.vz * 0.35 + Math.sin(a) * e, dur: 1.15, r: 1.35, h: 7, style: 'gach', ten: 'Xô vữa đổ', onLive: h => w.hz.puddle({ x: h.x, z: h.z, r: 1.75, tele: 0, life: 5, kind: 'cham', style: 'vua', ten: 'Vữa ướt' }) });
}

// ------------------------------------------------------------------ BỘ ĐÒN
const DON = {
  /** Đầm nền: nhấc một chân (chân nào chưa khỏi), nện xuống thành vòng sóng ba khe. Lượt sau nện hai nhịp, khe đổi chỗ. */
  * dam(b, w) {
    const ds = ['goiT', 'goiP'].filter(g => !b.cured(g)), dau = !b.d.dadam; b.d.dadam = true;
    for (let i = 0; i < (dau ? 1 : 2); i++) {
      const ten = 'chan' + ds[i % ds.length].slice(-1), T = i ? 0.75 : 1, a = w.rng.range(0, TAU); b.idle(); b.d.chan = ten; b.act('damdat', T * w.D.tele); const l = dua(b, ten, 0.6, 2, 2.5);
      w.hz.ring({ x: l.x, z: l.z, r0: 0.8, r1: 26, speed: 8, w: 1, tele: T, gaps: khe(3, 0.42, a), style: 'dam', ten: 'Dậm đất' }).onLive = () => { l.gy = 0; l.k = 40; b.d.chan = null; };
      yield giay(b, T * w.D.tele + 0.18); l.free = false;
    }
    yield 0.9;
  },
  /** Quăng đá cho "phụ hồ" bắt: đá nằm lại sân làm chỗ cho bác vấp. */
  * nem(b, w, k) {
    b.facePlayer(2.2, 0.8); if (k === 1) noi(b, w, 'nem', 3); const tay = ['tayT', 'tayP'].filter((t, i) => !b.cured(i ? 'khuyuP' : 'khuyuT')), n = k === 1 ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const ten = tay[i % tay.length] || 'tayP', T = i ? 0.55 : 0.9; b.d.tay = ten; b.act('nemda', T); const l = dua(b, ten, -2.2, 2.6, 5); yield giay(b, T);
      const p = w.player, x = clamp(p.x + p.vx * 0.45, -w.arena.hw + 1.5, w.arena.hw - 1.5), z = clamp(p.z + p.vz * 0.45, -w.arena.hd + 1.5, w.arena.hd - 1.5); dua(b, ten, 3.6, 1.6, 2.2, 26);
      w.hz.lob({ x0: l.x, z0: l.z, x, z, dur: 0.95, r: 2.1, h: 6, style: 'da', ten: 'Quăng đá', onLive: h => datDa(b, w, h.x, h.z) }); yield 0.22; l.free = false;
    }
    b.d.tay = null; yield 0.9;
  },
  /** Cuộn tròn rồi lăn thẳng về phía người chơi, quá thêm vài mét. Có tường hay tảng đá trên đường thì đâm sầm. Pha 2 lăn liền hai lượt. */
  * lan(b, w, k) {
    const d = b.d; if (d.solan++ === 0) w.emit('goiy', { text: 'Đứng sát tường dụ bác lăn tới, rồi né. Đá trên người bác sẽ rụng!', dur: 5 }); noi(b, w, 'lan', 3);
    for (let i = 0; i < k; i++) {
      const T = i ? 0.85 : 1.1, p = w.player, a = Math.atan2(p.z + p.vz * 0.2 - b.z, p.x + p.vx * 0.2 - b.x), tuong = toiThanh(w, b.x, b.z, a, LAN.LE), muon = clamp(hyp(p.x - b.x, p.z - b.z) + LAN.THEM, 8, LAN.DAI);
      let L = Math.min(tuong, muon), va = muon >= tuong - 0.4 ? { tuong: true } : null; d.cuonToi = 1; b.act('conglai', T * w.D.tele); b.dir(a, 0, { turn: 6, acc: 9 });
      for (const t of w.targets) if (t.kind === 'da' && !t.dead) { const dx = t.x - b.x, dz = t.z - b.z, s = dx * Math.cos(a) + dz * Math.sin(a), e = Math.abs(-dx * Math.sin(a) + dz * Math.cos(a)); if (s > 2.5 && s - 2.2 < L && e < t.r + 1.5) { L = s - 2.2; va = t; } }
      const [h] = dai(w, { x: b.x, z: b.z, ang: a, L: L + 2, w: LAN.RONG, tele: T, speed: LAN.V, doan: 4.2, style: 'lan', ten: 'Lăn' });
      h.onLive = () => { d.lan = { a, L, s: 0, x: b.x, z: b.z, va: va?.dead ? null : va }; b.act('lan', L / LAN.V); w.emit('lan', { on: true }); };
      yield giay(b, T * w.D.tele + L / LAN.V + 0.1);                    // đâm trúng thì bị ngắt ở đây, không chạy tiếp
    }
    d.cuonToi = 0; b.act('mora', 0.6); yield 1;
  },
  /** Dang tay rồi vỗ một phát phủi bụi: quạt lớn trước mặt, bụi đá văng ra. */
  * vo(b, w) {
    b.facePlayer(1.4, 0); yield 0.35; b.idle(); const T = 1; b.act('dangtay', T * w.D.tele); for (const t of ['tayT', 'tayP']) dua(b, t, -0.6, 5, 3.2);
    const c = Math.cos(b.ang), s = Math.sin(b.ang);
    w.hz.arc({ x: b.x, z: b.z, r: 9, ang: b.ang, half: 1.1, inner: 3.3, tele: T, life: 0.18, style: 'votay', ten: 'Vỗ tay' }).onLive = () => {
      for (const t of ['tayT', 'tayP']) dua(b, t, 4.4, 0.5, 2.4, 40); w.hz.fan({ x: b.x + c * 5, z: b.z + s * 5, ang: b.ang, n: 7, spread: 2.3, speed: 7.5, r: 0.38, style: 'bui', ten: 'Bụi vỗ tay' });
    };
    yield giay(b, T * w.D.tele + 0.3); for (const t of ['tayT', 'tayP']) b.limb[t].free = false;
    if (w.rng.chance(0.5)) return yield* DON.ngoi(b, w); yield 0.8;
  },
  /** Mệt quá thì ngồi phịch xuống. Ngồi rồi là nghỉ thật: khoảng hở. */
  * ngoi(b, w) {
    b.dir(b.toPlayer(), 3.5, { turn: 3 }); yield 0.4; b.idle(); noi(b, w, 'ngoi', 3); b.act('ngoiphich', w.D.tele); w.hz.circle({ x: b.x, z: b.z, r: 5.6, tele: 1, life: 0.16, style: 'ngoi', ten: 'Ngồi phịch' });
    yield giay(b, w.D.tele + 0.05); yield* ho(b, 'ngoinghi', 1.7);
  },
  // ---- pha 3: căn nhà đã đặt xuống, quỳ, tay run
  /** Bàn tay to run bần bật rồi rơi xuống phía người chơi; cứ hai lần thì một lần dư chấn lan ra, rất chậm. */
  * tayrun(b, w) {
    const p = w.player, k = Math.sin(b.toPlayer() - b.ang) < 0 ? 'tayT' : 'tayP', a = b.toPlayer(), R = clamp(hyp(p.x - b.x, p.z - b.z), 3.5, 8), x = b.x + Math.cos(a) * R, z = b.z + Math.sin(a) * R, T = 1.6, vang = (b.d.sotay = (b.d.sotay || 0) + 1) % 2 === 0;
    b.d.tay = k; b.act('runtay', T * w.D.tele); const l = b.limb[k]; l.free = true; l.k = 5; l.gx = lerp(b.x, x, 0.6); l.gz = lerp(b.z, z, 0.6); l.gy = 5.4;
    w.hz.circle({ x, z, r: 4.1, tele: T, life: 0.18, style: 'runtay', ten: 'Tay run' }).onLive = () => { l.gx = x; l.gz = z; l.gy = 0; l.k = 30; if (vang) w.hz.ring({ x, z, r0: 4, r1: 22, speed: 4.6, w: 0.9, tele: 1.2, gaps: khe(3, 0.56, w.rng.range(0, TAU)), style: 'thodai', ten: 'Thở dài' }); };
    yield giay(b, T * w.D.tele + 0.7); l.free = false; b.d.tay = null; yield vang ? 1.2 : 0.5;
  },
  * tho(b, w) {
    const a = w.rng.range(0, TAU);
    for (let i = 0; i < 2; i++) { b.act('thodai', 1.3 * w.D.tele); w.hz.ring({ x: b.x, z: b.z, r0: 1.5, r1: 24, speed: 4.7, w: 1, tele: 1.3, gaps: khe(3, 0.56, a + i * 0.3), style: 'thodai', ten: 'Thở dài' }); yield giay(b, 1.95 * w.D.tele); }
    yield 0.6;
  },
};
