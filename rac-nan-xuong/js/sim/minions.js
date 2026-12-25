// Cục Đau và các con nhỏ. (Studio Đỏ - combat giữ file này)
// Bốn loại, mỗi loại một cách trị:
//   cuc   tụm thành đám nhào tới, chạm là đau      -> bắn trúng một con là cả đám vỡ dây chuyền
//   bam   mặc kệ người, bò tới khớp chín làm nguội -> chạy đè lên cho bẹp, hoặc bắn rơi khỏi khớp trước khi mất chuỗi
//   phun  đứng xa, phồng má rồi phun viên đau      -> áp sát thì nó lùi, dồn vào góc; vỡ rơi hai giọt dầu
//   no    lại gần thì phồng lên rồi nổ to          -> quả bom của mình: cho nó nổ cạnh lưng trùm thì khớp cứng mềm đi
import { hyp, damp, angDamp } from '../core/math.js';
import { ST, soften } from './spine.js';

export const LOAI = {
  cuc:  { r: 0.55, hp: 7,  speed: 3.7, oil: 1 },
  bam:  { r: 0.48, hp: 4,  speed: 4.3, oil: 1 },
  phun: { r: 0.62, hp: 13, speed: 2.6, oil: 2 },
  no:   { r: 0.7,  hp: 15, speed: 3.1, oil: 2 },
};
export const MAX_MINION = 14;                                  // nhiều hơn là rối mắt trên điện thoại
const NO = { R: 1.75, LUC: 8, TRE: 0.07 };                     // con vỡ kéo con đứng sát vỡ theo: tầm, lực, trễ mấy giây (để nghe bốp… bốp… bốp)
const BOM = { R: 2.7, MEM: 30, LUC: 20, NGOI: 0.9 };           // loại 'no': tầm nổ, làm mềm khớp cứng, lực lên Cục Đau khác, ngòi cháy mấy giây
/** R5: bắn khớp cứng mềm tới đâu thì Cục Đau bị NẶN ra tới đó (như nặn mụn). Mỗi khớp nặn được mấy con, loại gì, theo thứ tự ca và pha.
 *  Mỗi ca chỉ thêm một loại mới. Trùm muốn khác thì đặt def.nan = [[pha 1], [pha 2], [pha 3]], mỗi pha là danh sách loại để bốc. */
const NAN = { 1: [['cuc'], ['cuc', 'bam'], ['cuc']], 2: [['cuc', 'phun'], ['cuc', 'bam', 'phun'], ['cuc']], 3: [['cuc', 'bam'], ['cuc', 'phun', 'no'], ['cuc']], 4: [['cuc', 'no'], ['cuc', 'bam', 'no'], ['cuc', 'bam']], 5: [['bam', 'cuc', 'phun'], ['bam', 'no', 'cuc'], ['cuc']], 6: [['cuc', 'bam', 'no', 'phun'], ['cuc', 'bam', 'no', 'phun'], ['cuc', 'bam']] };
export const NAN_SO = [1, 2, 1], NAN_DONG = 6;                 // mỗi khớp nặn ra mấy nhúm ở pha 1, 2, 3 · trên sân đã có ngần này con thì thôi nặn
const NHUM = { cuc: ['cuc', 'cuc', 'cuc', 'cuc'], bam: ['bam', 'bam'], phun: ['phun', 'cuc', 'cuc'], no: ['no', 'cuc', 'cuc', 'cuc'] };      // một nhúm nặn ra gồm những con nào
const DAM = { XA: 8, DONG: 6, NHAO: 2 };                       // cách nhau dưới 8 m thì nhập đám, mỗi đám tối đa 6 con, chỉ 2 đám nhào vào cùng lúc, đám khác vờn quanh

export class Minions {
  constructor(w) { this.w = w; this.list = []; this.uid = 1; this.hen = []; }
  /** node: khớp mà nó bò ra (để có hình bật ra từ lưng trùm). */
  spawn(type, x, z, node = null, o = {}) {
    if (type !== 'con' && this.list.reduce((s, m) => s + (m.type !== 'con'), 0) >= MAX_MINION) return null;
    const c = LOAI[type] || LOAI.cuc, w = this.w;
    const m = { id: this.uid++, type, x, z, y: 0, vx: 0, vz: 0, a: 0, r: c.r, hp: c.hp, hpMax: c.hp, t: w.rng.range(0, 2), cd: w.rng.range(1.2, 2.4), on: null, born: 0.55, st: '', oilT: 0, hitT: 0, trap: false, ...o };
    if (node) {
      const a = o.huong ?? w.rng.range(0, Math.PI * 2), d = node.r + 1.6; m.x = node.x; m.z = node.z; m.y = node.y + node.r;
      m.vx = Math.cos(a) * d / 0.55; m.vz = Math.sin(a) * d / 0.55;
    }
    if (type !== 'con') w.stats.spawn++;
    this.list.push(m); w.emit('spawn', { id: m.id, loai: type, x: m.x, z: m.z, node: node?.i, nan: !!o.nan });
    return m;
  }
  /** Khớp vừa mềm từ mức cu xuống n.hp: qua một vạch thì một Cục Đau bị nặn ra. */
  nan(n, cu) {
    const w = this.w, k = w.boss.phase - 1, L = (w.boss.def.nan || NAN[w.boss.def.so])?.[k]; if (!L?.length) return;
    const so = NAN_SO[k] + 1; for (let j = 1; j < so; j++) { const vach = n.max * j / so; if (cu > vach && n.hp <= vach && this.list.reduce((s, m) => s + (m.type !== 'con'), 0) < NAN_DONG) { const a = w.rng.range(0, 6.283); NHUM[w.rng.pick(L)].forEach((t, i) => this.spawn(t, 0, 0, n, { nan: true, huong: a + (i - 1) * 0.35 })); } }
  }
  hurt(m, amt, a = 0, chain = 0) {
    if (m.dead || m.type === 'con') return;
    m.hp -= m.oilT > 0 ? amt * 1.5 : amt; m.hitT = 0.12; m.vx += Math.cos(a) * 3.2; m.vz += Math.sin(a) * 3.2;
    if (m.hp <= 0) this.pop(m, chain); else this.w.emit('minionHit', { id: m.id, loai: m.type, x: m.x, z: m.z });
  }
  /** Vỡ. chain = thứ tự trong dây chuyền: con này bị con thứ mấy kéo theo. */
  pop(m, chain = 0) {
    if (m.dead) return; m.dead = true; const w = this.w, sk = w.boss.sk, bom = m.type === 'no';
    if (m.on != null) sk.nodes[m.on].cling = Math.max(0, sk.nodes[m.on].cling - 1);
    if (m.type === 'con') return;
    w.combo++; w.comboT = 1.6; w.stats.pop++; w.stats.combo = Math.max(w.stats.combo, w.combo); w.da += 10 * Math.min(10, w.combo);
    w.emit('pop', { id: m.id, loai: m.type, x: m.x, z: m.z, y: m.y, r: m.r, combo: w.combo, chain });
    for (let i = 0; i < LOAI[m.type].oil + (w.combo % 5 === 0 ? 2 : 0); i++) w.oil(m.x, m.z, m.y);                        // cứ đủ 5 con liên tiếp thì thưởng thêm hai giọt
    this.hen.push({ t: NO.TRE, x: m.x, z: m.z, r: bom ? BOM.R : NO.R, luc: bom ? BOM.LUC : NO.LUC, chain: chain + 1 });
    if (bom) this.nemBom(m.x, m.z);
    if (w.mods.popSoften) for (const n of sk.treat) if (n.st === ST.STIFF && hyp(n.x - m.x, n.z - m.z) < n.r + 3) { soften(w, n, w.mods.popSoften, 'ngai'); w.perk('ngaicuu', n); }
  }
  nemBom(x, z) { const w = this.w; w.emit('boom', { x, z, r: BOM.R }); for (const n of w.boss.sk.treat) if (n.st === ST.STIFF && hyp(n.x - x, n.z - z) < n.r + BOM.R) soften(w, n, BOM.MEM, 'bom'); }
  /** Sóng RẮC quét qua: con nào trong tầm thì vỡ, con gần vỡ trước. */
  quet(trung, xa) { this.list.filter(m => m.type !== 'con' && trung(m)).sort((a, b) => xa(a) - xa(b)).forEach((m, k) => { m.voT = 0.03 + k * 0.05; }); }

  /** het = trận đã xong: không con nào nghĩ hay đi nữa, chỉ vỡ nốt những con sóng RẮC đã quét trúng. */
  step(dt, het = false) {
    const w = this.w, p = w.player;
    if (w.combo && (w.comboT -= dt) <= 0) { if (w.combo >= 3) w.emit('comboEnd', { n: w.combo, x: p.x, z: p.z }); w.combo = 0; }
    for (const h of this.hen) if ((h.t -= dt) <= 0) for (const m of this.list) if (m.type !== 'con' && !m.dead && hyp(m.x - h.x, m.z - h.z) < h.r + m.r) this.hurt(m, h.luc, Math.atan2(m.z - h.z, m.x - h.x), h.chain);
    this.hen = this.hen.filter(h => h.t > 0);
    if (!het) this.chiaDam();
    for (const m of this.list) {
      if (m.dead) continue; m.t += dt; m.hitT = Math.max(0, m.hitT - dt);
      if (m.type === 'con') { if (!het) w.boss.def.stepCon?.(w.boss, w, m, dt); continue; }
      if (m.voT > 0 && (m.voT -= dt) <= 0) { this.pop(m); continue; }
      if (het) continue;
      if (m.born > 0) { m.born -= dt; m.x += m.vx * dt; m.z += m.vz * dt; m.y = Math.max(0, m.y - 5 * dt); if (m.born <= 0) { m.y = 0; m.vx = m.vz = 0; } w.clampArena(m, m.r); continue; }
      if (m.trap) { m.y = 0; m.vx = m.vz = 0; continue; }                                                                 // đang bị chén giác úp
      if (m.oilT > 0) { this.truot(m, dt); continue; }
      if (m.type === 'bam') this.stepBam(m, dt); else if (m.type === 'phun') this.stepPhun(m, dt); else this.stepNhao(m, dt);
    }
    this.tach(); this.list = this.list.filter(m => !m.dead);
  }
  /** Chia đám: con gần người chơi nhất dẫn đầu (loại 'no' luôn được dẫn), mấy con quanh đó lẽo đẽo theo sát để vỡ là vỡ cả chùm.
   *  Chỉ vài đám được nhào vào cùng lúc, đám khác vờn quanh chờ lượt. */
  chiaDam() {
    const p = this.w.player, d = m => hyp(m.x - p.x, m.z - p.z) - (m.type === 'no' ? 9 : 0), dau = [];
    for (const m of this.list.filter(m => (m.type === 'cuc' || m.type === 'no') && m.born <= 0 && !m.trap && !(m.oilT > 0)).sort((a, b) => d(a) - d(b))) {
      const q = m.type === 'no' ? null : dau.find(q => q.dong < DAM.DONG && hyp(q.x - m.x, q.z - m.z) < DAM.XA); m.theo = q || null;
      if (q) m.cho = q.dong++; else { m.dong = 1; m.vao = dau.length < DAM.NHAO; dau.push(m); }
    }
    for (const q of dau) for (const m of this.list) if (m.theo === q) m.dong = q.dong;
  }
  /** Đi tới (tx, tz) bằng những cú nhảy lóc cóc. keep = khoảng cách muốn giữ. */
  di(m, tx, tz, speed, keep, dt) {
    const dx = tx - m.x, dz = tz - m.z, d = hyp(dx, dz) || 1, hop = Math.max(0, Math.sin(m.t * 7)), v = d > keep ? speed * (0.55 + hop * 0.9) : d < keep - 1.5 ? -speed * 0.8 : 0;
    m.y = hop * 0.45; m.vx = damp(m.vx, dx / d * v, 6, dt); m.vz = damp(m.vz, dz / d * v, 6, dt); m.x += m.vx * dt; m.z += m.vz * dt; m.a = angDamp(m.a, Math.atan2(dz, dx), 10, dt);
    this.neThan(m); this.w.clampArena(m, m.r); return d;
  }
  cham(m, pad = 0) { const p = this.w.player; return !p.leap && hyp(p.x - m.x, p.z - m.z) < m.r * 0.75 + p.r * 0.75 + pad; }
  stepNhao(m, dt) {
    const w = this.w, p = w.player, bom = m.type === 'no';
    if (m.st === 'phong') {                                                                                                // phồng lên, hết ngòi thì nổ: đau cả người lẫn Cục Đau khác, nhưng làm mềm khớp cứng
      m.vx = damp(m.vx, 0, 5, dt); m.vz = damp(m.vz, 0, 5, dt); m.x += m.vx * dt; m.z += m.vz * dt; m.fuse -= dt; if (m.fuse > 0) return;
      w.hz.circle({ x: m.x, z: m.z, r: BOM.R, tele: 0, life: 0.1, style: 'cucno', ten: 'Cục Đau nổ' }); this.pop(m); return;
    }
    const v = LOAI[m.type].speed, gan = hyp(p.x - m.x, p.z - m.z) < 2.4, q = m.theo; let d;
    if (q && !gan) { m.t = q.t - m.cho * 0.11; const a = m.cho * 2.4 + q.id, r = q.r + m.r + 0.12 * m.cho; d = this.di(m, q.x + Math.cos(a) * r, q.z + Math.sin(a) * r, v * 1.7, 0, dt); }        // theo sát con dẫn đầu, nhảy nối nhịp nhau như gợn sóng
    else { const vong = m.id * 2.4 + m.t * 0.7, xa = bom || m.vao || gan ? 0 : 5; d = this.di(m, p.x + Math.cos(vong) * xa, p.z + Math.sin(vong) * xa, m.dong > 1 && !gan ? v * 0.85 : v, 0, dt); }
    if (bom) { if (d < 2.4) { m.st = 'phong'; m.fuse = BOM.NGOI; w.emit('fuse', { id: m.id, loai: 'no', x: m.x, z: m.z, r: BOM.R, dur: BOM.NGOI }); } }
    else if (this.cham(m) && w.hurt(1, { type: 'cham', ten: 'Cục Đau nhào', x: m.x, z: m.z }) === 'hurt') { const a = Math.atan2(m.z - p.z, m.x - p.x); m.vx = Math.cos(a) * 9; m.vz = Math.sin(a) * 9; }
  }
  stepBam(m, dt) {
    const w = this.w, sk = w.boss.sk;
    if (m.on != null) {
      const n = sk.nodes[m.on];
      if (n.st === ST.RIPE) { m.x = n.x + Math.cos(m.id * 2.4) * n.r * 0.7; m.z = n.z + Math.sin(m.id * 2.4) * n.r * 0.7; m.y = n.y + n.r * 0.75; return; }
      n.cling = Math.max(0, n.cling - 1); m.on = null; m.y = 0;
    }
    if (this.cham(m, 0.15)) { this.pop(m); return; }                                                                       // không cắn ai: chạy đè lên là bẹp
    let best = null, bd = 1e9; for (const n of sk.treat) { const d = hyp(n.x - m.x, n.z - m.z); if (n.st === ST.RIPE && n.cling < 2 && d < bd) { bd = d; best = n; } }
    if (best) { this.di(m, best.x, best.z, LOAI.bam.speed, 0, dt); if (hyp(best.x - m.x, best.z - m.z) < best.r + m.r + 0.25) { m.on = best.i; m.vx = m.vz = 0; best.cling++; w.emit('cling', { id: m.id, loai: 'bam', node: best.i, x: m.x, z: m.z }); } }
    else { const a = m.id * 2.4 + m.t * 0.4; this.di(m, w.boss.x + Math.cos(a) * 5, w.boss.z + Math.sin(a) * 5, 2.2, 0, dt); }                 // chưa có khớp chín thì lảng vảng rình
  }
  stepPhun(m, dt) {
    const w = this.w, p = w.player, d = this.di(m, p.x, p.z, m.st === 'lay' ? 0 : LOAI.phun.speed, 7, dt); m.y = 0.1; m.cd -= dt;
    if (m.st === 'lay') { if (m.cd <= 0) { m.st = ''; m.cd = 2.6; w.hz.bolt({ x: m.x, z: m.z, ang: Math.atan2(p.z - m.z, p.x - m.x), speed: 6.5, style: 'nuocbot', ten: 'Cục Đau phun' }); } }
    else if (m.cd <= 0 && d < 10) { m.st = 'lay'; m.cd = 0.7; w.emit('phongma', { id: m.id, loai: 'phun', x: m.x, z: m.z, dur: 0.7 }); }                 // phồng má báo trước rồi mới phun
  }
  /** Trượt té vì dầu gió: không cắn được ai, tông vào tường hoặc vào nhau thì vỡ. */
  truot(m, dt) {
    const w = this.w, B = w.arena; m.oilT -= dt; m.y = 0; m.a += 14 * dt; const v = hyp(m.vx, m.vz), k = v > 14 ? 14 / v : 1; m.vx = damp(m.vx * k, 0, 0.9, dt); m.vz = damp(m.vz * k, 0, 0.9, dt); m.x += m.vx * dt; m.z += m.vz * dt;
    if (v > 5 && (Math.abs(m.x) > B.hw - m.r || Math.abs(m.z) > B.hd - m.r || this.list.some(o => o !== m && o.type !== 'con' && !o.dead && o.on == null && hyp(o.x - m.x, o.z - m.z) < m.r + o.r))) this.hurt(m, 9, Math.atan2(-m.vz, -m.vx));
    w.clampArena(m, m.r);
  }
  /** Không chui dưới bụng trùm (khuất mất, người chơi không thấy). */
  neThan(m) { for (const n of this.w.boss.sk.nodes) { if (n.y - n.r > 0.9) continue; const dx = m.x - n.x, dz = m.z - n.z, d = hyp(dx, dz), s = n.r * 0.7 + m.r; if (d < s && d > 1e-4) { m.x += dx / d * (s - d); m.z += dz / d * (s - d); } } }
  /** Tách nhau ra cho đỡ chồng đống. */
  tach() {
    const L = this.list;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (a.on != null || b.on != null) continue;
      const dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz), m = a.r + b.r;
      if (d < m && d > 1e-4) { const k = (m - d) * 0.5 / d; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; }
    }
  }
}
