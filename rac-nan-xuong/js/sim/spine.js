// Bộ xương: trạng thái từng khớp, làm mềm, chín, nguội, tìm chuỗi. (Luật R1, R2, R3)
import { clamp } from '../core/math.js';

export const ST = { LOCK: 0, STIFF: 1, RIPE: 2, CURED: 3 };

/** Số gốc của luật khớp. Toa thuốc chỉnh qua world.mods, không sửa ở đây. */
export const LUAT = {
  // R1, R3: mềm, chín, nguội
  DAY: 2.4,            // độ dày chung của mọi khớp: nhân với hp ghi trong file trùm. Chỉnh nhịp cả game ở đây, rồi chỉnh RIPE_TIME theo cùng tỉ lệ
  DAY_CA: { 4: [1.12, 1.12], 5: [1.15, 1], 6: [1.3, 0.85] },   // ba trùm cuối dày hơn ở pha 1–2 vì tới đó ai cũng đã có 3–5 toa; số sau dành cho pha 3, giữ ngắn để là đỉnh chứ không lê thê
  RIPE_TIME: 16,       // s, một khớp chín đứng một mình nguội hết trong bao lâu (gấp chừng 4 lần thời gian bắn chín một khớp)
  NEIGHBOR_WARM: 0.6,  // nhân tốc độ nguội cho mỗi khớp chín nằm cạnh
  WARM_SOFT: 0.6,      // khớp cứng nằm cạnh khớp chín được sưởi: mỗi khớp chín kề bên làm nó mềm nhanh thêm chừng này lần
  CLING_COOL: 1.1,     // mỗi Cục Đau bám vào thì nguội nhanh thêm chừng này lần
  RELAPSE: 0.5,        // nguội hẳn thì cứng lại bao nhiêu phần
  REHEAT: 0.018,       // mỗi điểm làm mềm bắn vào khớp chín thì nóng lại chừng này
  SPLASH: 0.18,        // phần lực lan sang khớp cứng kế bên
  FINAL_HP: 0.78,      // pha 3: khớp đỏ lại nhưng chỉ cứng bằng chừng này
  // R2, R6: phần thưởng của cú RẮC, lớn dần theo độ dài chuỗi n
  STUN: n => (n < 2 ? 0 : Math.min(5.5, 0.8 + 0.7 * n)),    // trùm lịm đi bao lâu (đạp lẻ một khớp thì trùm không hề hấn)
  LIMP: 1.8,           // trong lúc trùm lịm (boss.stunT) hoặc tự buông lỏng (boss.hoT), cả người mềm oặt: khớp cứng mềm nhanh gấp chừng này
  WAVE_HIT: 32,        // sóng đập vào khớp cứng chặn đường: mỗi khớp trong chuỗi góp chừng này độ mềm
  HEAL: n => (n >= 5 ? 2 : n >= 2 ? 1 : 0),                 // hồi tim
  WAVE_R: n => Math.min(14, 2.6 + 0.9 * n),                 // sóng quét sạch đạn đau, Cục Đau quanh các khớp vừa khỏi
  RAGE_AT: 6,          // R4: ngần này khớp đang chín thì trùm quẫy dữ nhất
};

export class Skeleton {
  /** def.nodes: [{id, r, hp?, kink?, y?, armor?, part?}] ; hp > 0 nghĩa là khớp chữa được. */
  constructor(def) {
    this.nodes = def.nodes.map((n, i) => ({
      i, id: n.id, part: n.part || '', r: n.r,
      treat: (n.hp || 0) > 0, max: n.hp || 0, hp: n.hp || 0,
      st: (n.hp || 0) > 0 ? ST.LOCK : ST.CURED,
      heat: 0, cling: 0, warm: 0,        // warm = số khớp chín kề bên (tính mỗi khung)
      hold: 0,                           // >0: vừa chín, còn giữ nóng nguyên (toa Cao Con Hổ)
      plaster: 0,                        // >0: đang được dán cao, không nguội
      ngam: 0,                           // 0..1: đang ngấm dầu gió
      armor: n.armor || 0, armorMax: n.armor || 0,
      kink: n.kink ?? 0.8, kink0: n.kink ?? 0.8, kv: 0, side: i % 2 ? 1 : -1,
      x: 0, z: 0, y: n.y ?? n.r * 0.85, y0: n.y ?? n.r * 0.85, yo: 0,
      bx: 0, bz: 0, ang: 0, vx: 0, vz: 0,
      hitT: 9,                           // số giây từ lần trúng đạn gần nhất
    }));
    this.id = {};
    for (const n of this.nodes) this.id[n.id] = n;
    this.adj = this.nodes.map(() => []);
    for (const c of def.chains || []) for (let k = 1; k < c.nodes.length; k++) this.link(c.nodes[k - 1], c.nodes[k]);
    for (const l of def.limbs || []) {
      this.link(l.anchor, l.nodes[0]);
      for (let k = 1; k < l.nodes.length; k++) this.link(l.nodes[k - 1], l.nodes[k]);
    }
    for (const [a, b] of def.edges || []) this.link(a, b);
    this.treat = this.nodes.filter(n => n.treat);
  }
  link(a, b) {
    const A = this.id[a], B = this.id[b];
    if (!A || !B) throw new Error('Xương nối sai: ' + a + ' - ' + b);
    if (!this.adj[A.i].includes(B.i)) { this.adj[A.i].push(B.i); this.adj[B.i].push(A.i); }
  }
  get(id) { return this.id[id]; }
  count(st) { let c = 0; for (const n of this.treat) if (n.st === st) c++; return c; }
  /** Số khớp chín nằm ngay cạnh khớp n (hơi ấm R3). */
  ripeBeside(n) { let c = 0; for (const k of this.adj[n.i]) if (this.nodes[k].st === ST.RIPE) c++; return c; }

  /** Sóng RẮC từ khớp gốc: chạy qua khớp chín và khớp khỏi, khớp cứng/khóa chặn lại.
   *  jump = mỗi lần được nhảy qua mấy khớp cứng liền nhau (toa Mạch Lạc: 1). Khớp cứng chỉ được tính khi nó là
   *  cây cầu nằm GIỮA hai khớp chín; khớp cứng ở đầu cụt vẫn chặn sóng như thường. */
  wave(startIdx, jump = 0) {
    const seen = new Map([[startIdx, { d: 0, j: jump, p: -1 }]]), q = [startIdx], out = new Map();
    while (q.length) {
      const i = q.shift(), s = seen.get(i);
      if (this.nodes[i].treat && this.nodes[i].st === ST.RIPE)       // tới được khớp chín: nhận nó và mọi cây cầu trên đường về
        for (let k = i; k >= 0 && !out.has(k); k = seen.get(k).p) if (this.nodes[k].treat && this.nodes[k].st !== ST.CURED) out.set(k, seen.get(k).d);
      for (const k of this.adj[i]) {
        const m = this.nodes[k]; let j = s.j;
        if (m.st === ST.LOCK) continue;
        if (m.st === ST.STIFF) { if (m.armor > 0 || j <= 0) continue; j--; } else if (m.st === ST.RIPE) j = jump;      // tới được khớp chín thì lấy đà lại
        const old = seen.get(k);
        if (old && old.j >= j) continue;
        seen.set(k, { d: s.d + 1, j, p: i }); q.push(k);
      }
    }
    return [...out].map(([i, d]) => ({ i, d })).sort((a, b) => a.d - b.d || a.i - b.i);
  }
  /** Chuỗi khớp chín dài nhất đang có (để HUD và bot biết). */
  best(jump = 0) {
    let best = null;
    const done = new Set();
    for (const n of this.treat) {
      if (n.st !== ST.RIPE || done.has(n.i)) continue;
      const w = this.wave(n.i, jump);
      if (!jump) for (const o of w) done.add(o.i);
      if (!best || w.length > best.length) best = w;
    }
    return best || [];
  }
  /** Các khớp cứng đứng chặn ngay mép một chuỗi (sóng đi qua khớp khỏi rồi đập vào chúng). */
  blockers(order) {
    const seen = new Set(order.map(o => o.i)), q = [...seen], out = [];
    while (q.length) for (const k of this.adj[q.shift()]) {
      if (seen.has(k)) continue; seen.add(k); const m = this.nodes[k];
      if (m.st === ST.STIFF) out.push(m); else if (m.st === ST.CURED) q.push(k);
    }
    return out;
  }
  /** Đường xương ngắn nhất giữa hai khớp, gồm cả hai đầu. */
  path(a, b) {
    const from = new Map([[a, -1]]), q = [a];
    while (q.length && !from.has(b)) { const i = q.shift(); for (const k of this.adj[i]) if (!from.has(k)) { from.set(k, i); q.push(k); } }
    const out = []; for (let k = from.has(b) ? b : -1; k >= 0; k = from.get(k)) out.push(k); return out.reverse();
  }
  /** Chuỗi dài nhất CÓ THỂ gom với các khớp đang mở (để chấm điểm công bằng cho từng loại xương). */
  longest() {
    const seen = new Set(); let best = 0;
    for (const n of this.treat) {
      if (seen.has(n.i) || (n.st !== ST.STIFF && n.st !== ST.RIPE)) continue;
      let c = 0; const q = [n.i]; seen.add(n.i);
      while (q.length) { const i = q.shift(), m = this.nodes[i]; if (m.treat && m.st !== ST.CURED) c++; for (const k of this.adj[i]) if (!seen.has(k) && this.nodes[k].st !== ST.LOCK) { seen.add(k); q.push(k); } }
      best = Math.max(best, c);
    }
    return best;
  }
}

/** Bắn vào khớp. Trả về 'soft' | 'ripe' | 'heat' | 'armor' | 'break' | 'deflect' | null */
export function soften(w, node, amt, src = 'sung') {
  if (!node.treat || node.st === ST.CURED) return null;
  if (node.st === ST.LOCK) { w.emit('deflect', { node: node.i, src }); return 'deflect'; }
  if (src !== 'lan') node.hitT = 0;                                     // chỉ khớp bắn trúng thẳng mới chớp, khớp bị mềm lây thì không
  if (node.armor > 0) {
    node.armor -= amt * w.mods.armorDmg;
    if (node.armor <= 0) { node.armor = 0; w.emit('armorBreak', { node: node.i }); w.boss.def.onArmorBreak?.(w.boss, w, node); return 'break'; }
    w.emit('armorHit', { node: node.i, amt });
    return 'armor';
  }
  if (node.st === ST.RIPE) {
    node.heat = Math.min(1, node.heat + amt * LUAT.REHEAT * w.mods.reheat);
    w.emit('heat', { node: node.i, amt, src });
    return 'heat';
  }
  const cu = node.hp; node.hp -= amt * w.mods.soften * (1 + suoi(w, node)) * (w.boss.stunT > 0 || w.boss.hoT > 0 ? LUAT.LIMP : 1);          // hoT: trùm tự buông lỏng (đứng thở, đếm con…)
  w.minions.nan(node, cu);
  if (node.hp <= 0) { ripen(w, node, src); return 'ripe'; }
  w.emit('soft', { node: node.i, amt, k: node.hp / node.max, src });
  return 'soft';
}

/** Hơi ấm khớp cứng nhận từ các khớp chín kề bên (R3). Khớp còn nóng hổi nhờ Cao Con Hổ thì sưởi mạnh hơn; có Mạch Lạc thì hơi ấm truyền được qua một khớp cứng. */
function suoi(w, n) {
  const sk = w.boss.sk; let s = 0;
  for (const k of sk.adj[n.i]) { const m = sk.nodes[k]; if (m.st === ST.RIPE) s += m.hold > 0 ? w.mods.hotWarm : 1; else if (w.mods.chainJump && m.st === ST.STIFF && sk.ripeBeside(m)) s++; }
  return s * LUAT.WARM_SOFT * w.mods.warmSoft;
}

export function ripen(w, node, src = '') {
  if (!node.treat || node.st !== ST.STIFF) return;
  node.st = ST.RIPE; node.hp = 0; node.heat = 1; node.armor = 0; node.hold = w.mods.holdHeat;
  const size = w.boss.sk.wave(node.i, w.mods.chainJump).length; w.stop(0.05);          // khựng một chút cho đã (GDD §8 bậc 3)
  w.emit('ripe', { node: node.i, size, src });
  w.boss.def.onRipe?.(w.boss, w, node);
}
/** Khớp chín cứng lại phan phần (nguội hẳn, hoặc đỡ đòn thay người nhờ toa Đai Lưng). */
export function relapse(w, n, phan = LUAT.RELAPSE * w.mods.relapse) {
  n.heat = 0; n.st = ST.STIFF; n.hp = n.max * clamp(phan, 0.1, 1);
  w.stats.relapse++; w.emit('relapse', { node: n.i });
}

/** Khớp chín này đang được giữ ấm, không gì làm nguội được: đang dán cao, vừa chín nhờ Cao Con Hổ, hoặc nằm trong dãy ≥ 3 khớp chín có Chăn Ấm.
 *  Trùm nào làm nguội khớp theo kiểu riêng (đàn con, cục tức) thì hỏi hàm này trước khi trừ heat. */
export function duocGiu(w, n) {
  const sk = w.boss.sk; if (n.plaster > 0 || n.hold > 0) return true;
  return w.mods.warmRow && !n.cling && (sk.ripeBeside(n) >= 2 || sk.adj[n.i].some(k => sk.nodes[k].st === ST.RIPE && sk.ripeBeside(sk.nodes[k]) >= 2));
}
/** Nguội dần mỗi khung (R3). */
export function coolAll(w, dt) {
  const sk = w.boss.sk;
  for (const n of sk.nodes) { n.hitT += dt; if (n.plaster > 0) n.plaster -= dt; }
  if (w.boss.finale) return;             // pha 3 không nguội
  for (const n of sk.treat) {
    if (n.st !== ST.RIPE) continue;
    n.warm = sk.ripeBeside(n); const giu = duocGiu(w, n); if (n.hold > 0) n.hold -= dt;
    if (giu) continue;
    const rate = Math.pow(LUAT.NEIGHBOR_WARM, n.warm) * (1 + LUAT.CLING_COOL * n.cling) / (LUAT.RIPE_TIME * w.mods.ripeTime);
    n.heat -= rate * dt;
    if (n.heat <= 0) relapse(w, n);
  }
}
