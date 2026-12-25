// Thế giới của một ca chữa: chạy luật theo bước thời gian, không dính DOM hay THREE.
// Phần hình, tiếng, giao diện chỉ ĐỌC world và ăn world.events. (Studio Đỏ - combat giữ file này)
import { Rng, clamp, hyp, damp } from '../core/math.js';
import { ST, LUAT, coolAll, ripen, relapse, soften } from './spine.js';
import { Hazards } from './hazards.js';
import { Minions } from './minions.js';
import { Player, Shots, NC } from './player.js';
import { Remedy } from './remedies.js';
import { applyPerks } from './perks.js';
import { Boss } from './boss.js';

export const DO_KHO = {
  de:  { ten: 'Nhẹ tay',  tempo: 0.85, tele: 1.3,  hp: 0.85, tim: 2 },
  vua: { ten: 'Vừa tay',  tempo: 1,    tele: 1,    hp: 1,    tim: 0 },
  kho: { ten: 'Nặng tay', tempo: 1.18, tele: 0.85, hp: 1.15, tim: -1 },
};
const DT = 1 / 120; // bước luật dài nhất

export class World {
  /** o: {def, seed, diff, perks:[id | {add(mods)}], remedy:id|null, phase, deaths, truoc: stats của lần thua trước (để cộng dồn khi chấm điểm)} */
  constructor(o) {
    this.o = o; this.D = DO_KHO[o.diff] || DO_KHO.vua; this.rng = new Rng(o.seed || 1);
    this.mods = applyPerks(o.perks); this.mods.hpMax += this.D.tim;
    this.arena = { hw: 17, hd: 12, ...(o.def.arena || {}) };
    this.events = []; this.t = 0; this.rt = 0;
    this.mode = 'scene'; this.scene = { kind: 'vao', t: 0, dur: (o.def.introDur ?? 2.1) * (o.deaths ? 0.6 : 1) };                 // chơi lại thì vào nhanh
    this.slowmo = { f: 1, t: 0 }; this.hitstop = 0; this.crack = null;
    this.targets = [];                                    // vật bắn được khác của trùm: {x,z,r,off,onHit(t,w,amt)}
    this.oils = []; this.combo = 0; this.comboT = 0; this.da = 0;
    // free = chuỗi dài nhất trước cú RẮC toàn thân; can = chuỗi dài nhất mà bộ xương này cho phép gom
    this.stats = { time: 0, hurt: 0, rac: 0, joints: 0, best: 0, free: 0, can: 0, pop: 0, spawn: 0, combo: 0, relapse: 0, graze: 0, ...o.truoc, chains: o.truoc?.chains.slice() || [], by: { ...o.truoc?.by }, deaths: o.deaths || 0 };
    this.hz = new Hazards(this);
    const add = this.hz.add.bind(this.hz); this.hz.add = h => { if (h.tele) h.tele *= this.D.tele; return add(h); };
    this.minions = new Minions(this);
    this.boss = new Boss(this, o.def);
    this.player = new Player(this); const s = o.def.playerStart || {}; this.player.x = s.x ?? 0; this.player.z = s.z ?? this.arena.hd - 3;
    this.shots = new Shots(this);
    this.remedy = o.remedy ? new Remedy(this, o.remedy) : null;
    this.boss.startPhase(o.phase || 1);
  }
  emit(type, d = {}) { d.type = type; this.events.push(d); }
  slow(f, t) { this.slowmo.f = f; this.slowmo.t = t; }
  stop(t) { this.hitstop = Math.max(this.hitstop, t); }
  clampArena(o, r = 0) { const b = this.arena; o.x = clamp(o.x, -b.hw + r, b.hw - r); o.z = clamp(o.z, -b.hd + r, b.hd - r); }
  get playing() { return this.mode === 'play'; }

  /** Gọi mỗi khung hình với thời gian thật. Chia đều thành các bước ≤ 1/120 giây, để màn 60, 90, 120, 144 Hz đều mượt như nhau. */
  step(rdt, inp) {
    rdt = Math.min(rdt, 0.1); const n = Math.max(1, Math.ceil(rdt / DT - 0.01)), h = rdt / n, sau = n > 1 ? { ...inp, rac: false, dash: false, remedy: false } : inp;
    for (let i = 0; i < n; i++) this.tick(h, i ? sau : inp);
  }
  tick(rdt, inp) {
    this.rt += rdt;
    if (this.mode === 'crack' || this.hitstop > 0) this.player.nho(inp);      // thế giới đang đứng thì nút bấm vẫn được nhớ
    if (this.mode === 'crack') return this.stepCrack(rdt);
    if (this.hitstop > 0) { this.hitstop -= rdt; return; }
    const dt = this.slowmo.t > 0 ? rdt * this.slowmo.f : rdt;
    this.t += dt;
    if (this.mode === 'scene') this.stepScene(rdt, dt, inp);
    else if (this.mode === 'play') this.stepPlay(dt, inp);
    else { this.boss.update(dt); if (this.mode === 'win') { this.player.step(dt, { ...inp, fire: false, rac: false, remedy: false }); this.minions.step(dt, true); } this.stepOil(dt); }
    if (this.slowmo.t > 0) this.slowmo.t -= rdt;
  }
  stepScene(rdt, dt, inp) {
    const s = this.scene; s.t += rdt;
    this.player.inv = 1; this.player.step(dt, { ...inp, fire: false, rac: false, remedy: false }); this.boss.update(dt); this.stepOil(dt);
    if (s.t >= s.dur) { this.mode = 'play'; this.emit('go', { phase: this.boss.phase }); }
  }
  skipScene() { if (this.mode === 'scene') this.scene.t = this.scene.dur; }

  stepPlay(dt, inp) {
    this.stats.time += dt;
    this.player.step(dt, inp); if (this.mode !== 'play') return;
    this.shots.step(dt); this.remedy?.step(dt);
    this.boss.update(dt); this.minions.step(dt); this.hz.step(dt); if (this.mode !== 'play') return;
    this.stepOil(dt); coolAll(this, dt);
    const du = this.boss.finale && this.boss.sk.count(ST.STIFF) <= this.mods.finaleSkip;
    if (du && !this.allRipe) { this.emit('allRipe', { n: this.boss.ripe }); this.boss.def.onAllRipe?.(this.boss, this); }
    this.allRipe = du;
  }
  /** Dọn sạch mọi thứ đang bay trên sân: đạn, bài thuốc, đòn của trùm (đổi pha, tiếng kêu cuối của RẮC toàn thân). */
  donSan() { this.shots.list = []; this.remedy?.clear(); this.hz.clear(); }
  /** Báo cho hình và tiếng: một toa thuốc vừa có tác dụng. */
  perk(id, o = this.player) { this.emit('perk', { id, x: o.x, z: o.z }); }

  hurt(dmg, info = {}) {
    const p = this.player; if (this.mode !== 'play' || p.leap) return 'dodge';
    if (p.dashT > 0 || p.inv > 0) {
      if (p.dashT > 0) this.neSat();
      return 'dodge';
    }
    if (p.dai?.co) {                                                                    // toa Đai Lưng: đỡ một đòn rồi rỗng, đòn dội ngược làm mềm mọi khớp cứng
      p.dai.co = false; p.dai.hoi = this.t + 12; p.inv = 1; this.stop(0.07); this.perk('dailung'); this.emit('shield', { x: p.x, z: p.z });
      for (const q of this.boss.sk.treat) if (q.st === ST.STIFF && !q.armor) soften(this, q, this.mods.daiDoi, 'doi');
      return 'hurt';
    }
    p.hp -= dmg; p.inv = NC.HURT_IF; this.stats.hurt += dmg; const k = info.ten || info.style || info.type; this.stats.by[k] = (this.stats.by[k] || 0) + 1;
    this.emit('hurt', { ...info, hp: p.hp, x: p.x, z: p.z }); this.stop(0.09);
    if (p.hp <= 0) { this.shots.list = []; this.remedy?.clear(); this.mode = 'lose'; this.loseBy = k; this.emit('lose', { by: k, phase: this.boss.phase }); }
    return 'hurt';
  }
  /** Vừa lướt né sát một đòn (lướt xuyên qua nó, hoặc lướt đi ngay trước khi nó quét tới): Trà Đá làm bắn nhanh, Đai Lưng được nạp. */
  neSat(quet = false) {
    const p = this.player, m = this.mods; if (p.grazeT > this.t) return; p.grazeT = this.t + 0.5; this.stats.graze++; this.emit('graze', { x: p.x, z: p.z });
    if (m.grazeFire) { p.tinhT = m.grazeFire; this.perk('trada'); }
    if (quet && p.dai && !p.dai.co && this.t >= p.dai.hoi) {                              // đai chỉ nạp khi đòn quét trúng chỗ vừa rời đi, đỡ xong nghỉ 12 giây: lướt bừa không ăn được
      p.dai.co = true; this.perk('dailung'); this.emit('shieldReady', { x: p.x, z: p.z }); }
  }
  /** du = được vượt quá số tim tối đa bao nhiêu (toa Rượu Thuốc). */
  heal(n, du = 0) { const p = this.player, o = p.hp; p.hp = Math.max(o, Math.min(p.hpMax + du, o + n)); if (p.hp > o) this.emit('heal', { n: p.hp - o }); }
  oil(x, z, y = 0.5) { const a = this.rng.range(0, 6.283), s = this.rng.range(2, 5); this.oils.push({ x, z, y: y + 0.4, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 5, t: 0 }); }
  /** Toa Dầu Nóng: giọt dầu vừa nhặt thấm cả lưng, khớp chín nóng lại, khớp cứng mềm thêm. */
  damDau() { for (const n of this.boss.sk.treat) if (n.st === ST.RIPE) n.heat = Math.min(1, n.heat + this.mods.oilWarm); else if (n.st === ST.STIFF && !n.armor) soften(this, n, this.mods.oilSoft, 'giot'); }
  stepOil(dt) {
    const p = this.player;
    for (const o of this.oils) {
      o.t += dt;
      if (o.t < 0.35) { o.vy -= 18 * dt; o.y = Math.max(0.3, o.y + o.vy * dt); o.x += o.vx * dt; o.z += o.vz * dt; continue; }
      const dx = p.x - o.x, dz = p.z - o.z, d = hyp(dx, dz) || 1, sp = 6 + (o.t - 0.35) * 40; o.x += dx / d * sp * dt; o.z += dz / d * sp * dt; o.y = damp(o.y, 1, 6, dt);
      if (d < 0.7 || d < sp * dt) { o.dead = true; this.da += 5; this.remedy?.oil(1); this.emit('oil', { x: p.x, z: p.z }); if (this.mods.oilWarm) this.damDau(); }
    }
    this.oils = this.oils.filter(o => !o.dead);
  }

  // ------------------------------------------------------------ RẮC
  /** Người chơi vừa giẫm xuống khớp n: thế giới dừng, sóng RẮC chạy qua từng khớp. */
  startCrack(n) {
    const sk = this.boss.sk, m = this.mods, full = this.boss.finale; let order = sk.wave(n.i, m.chainJump);
    if (full) { for (const q of sk.treat) if (q.st === ST.STIFF) { ripen(this, q, 'gang'); this.perk(m.gang ? 'gangsat' : 'machlac', q); } }   // pha 3 còn thiếu khớp mà vẫn được đạp là nhờ toa
    else if (m.gang) { const q = sk.blockers(order).filter(q => q.armor <= 0).sort((a, b) => a.hp - b.hp)[0]; if (q) { ripen(this, q, 'gang'); this.perk('gangsat', q); } }
    order = sk.wave(n.i, m.chainJump); this.hitstop = 0; const N = order.length;
    for (const o of order) if (sk.nodes[o.i].st === ST.STIFF) this.perk('machlac', sk.nodes[o.i]);
    if (!N) { this.player.hopOff(n, 0); return; }
    const lead = N >= 6 || full ? 0.42 : N >= 3 ? 0.26 : 0.1;
    let t = lead, gap = 0.17, lastD = 0; const hits = [];
    order.forEach((o, k) => {
      if (k > 0 && o.d !== lastD) { t += gap; gap = Math.max(0.055, gap * 0.88); }
      else if (k > 0) t += 0.02;                                     // hai nhánh nổ gần như cùng lúc
      if (k === N - 1 && N >= 4) t += full ? 0.42 : 0.2;             // im một nhịp trước tiếng cuối
      lastD = o.d; hits.push({ i: o.i, d: o.d, t, k });
    });
    const tail = full ? 1.3 : N >= 6 ? 0.75 : N >= 3 ? 0.45 : 0.22;
    this.mode = 'crack'; this.crack = { t: 0, k: 0, n: N, hits, dur: t + tail, full, from: n.i, cx: n.x, cz: n.z };
    this.player.inv = 9; this.stats.rac++; this.stats.best = Math.max(this.stats.best, N); if (!full) this.stats.free = Math.max(this.stats.free, N); this.stats.chains.push(N);
    this.emit('crackStart', { n: N, full, node: n.i, hits, dur: this.crack.dur });
  }
  stepCrack(rdt) {
    const c = this.crack, sk = this.boss.sk; c.t += rdt; this.boss.kinks(rdt); this.boss.layout(0);
    while (c.k < c.n && c.t >= c.hits[c.k].t) {
      const h = c.hits[c.k], n = sk.nodes[h.i]; n.st = ST.CURED; n.heat = 0; n.hp = 0; n.cling = 0; n.plaster = 0; n.ngam = 0; n.kv -= 14;
      this.stats.joints++; c.k++;
      this.emit('crackHit', { node: h.i, k: c.k, n: c.n, last: c.k === c.n, full: c.full });
      this.boss.def.onCrack?.(this.boss, this, n, c); if (c.full && c.k === c.n) this.donSan();
    }
    if (c.t >= c.dur) this.endCrack();
  }
  /** Hết sóng: càng nhiều khớp kêu một lượt thì quét càng rộng, trùm lịm càng lâu, hồi càng nhiều tim, đập khớp chặn đường càng mạnh. */
  endCrack() {
    const c = this.crack, b = this.boss, sk = b.sk, m = this.mods, n = sk.nodes[c.from], N = c.n, R = LUAT.WAVE_R(N) * m.racWave, tan = [];
    this.crack = null; this.mode = 'play'; this.da += 50 * N * N;
    const xa = o => { let d = 1e9; for (const h of c.hits) { const q = sk.nodes[h.i]; d = Math.min(d, hyp(q.x - o.x, q.z - o.z)); } return d; }, trung = o => c.full || xa(o) < R;
    for (const h of this.hz.list) {
      if (!trung(h)) continue;
      if (h.type === 'bolt') { this.oil(h.x, h.z, 1); tan.push([h.x, h.z]); h.dead = true; } else if (h.type !== 'puddle' || N >= 3) h.dead = true;
    }
    this.hz.list = this.hz.list.filter(h => !h.dead); this.minions.quet(trung, xa);
    this.heal(LUAT.HEAL(N)); if (m.racHeal && N >= 2) { this.heal(m.racHeal, 2); this.perk('ruouthuoc'); }
    if (!c.full) {
      for (const q of sk.blockers(c.hits)) { const amt = LUAT.WAVE_HIT * N; soften(this, q, amt, 'song'); this.emit('waveHit', { node: q.i, amt, n: N }); }
      if (m.after) { for (const q of sk.treat) if (q.st === ST.STIFF && !q.armor) soften(this, q, m.after * N, 'song'); this.perk('duchan'); }
    }
    const stun = LUAT.STUN(N), het = !c.full && b.phaseDone(); if (stun > 0 || het) b.interrupt(stun); this.player.hopOff(n, N);        // đạp lẻ 1 khớp: trùm chỉ giật mình, đòn đang ra vẫn ra; riêng khớp cuối pha thì luôn ngắt để sang pha không kẹt tư thế cũ
    this.emit('crackEnd', { n: N, full: c.full, x: n.x, z: n.z, R, stun, tan });
    if (c.full) { this.mode = 'win'; b.mood = 'phe'; b.noRac = true; this.hz.clear(); this.emit('win', { stats: this.stats, da: this.da }); b.def.onWin?.(b, this); return; }
    if (het) this.nextPhase();
  }
  nextPhase() {
    const b = this.boss, k = b.phase + 1; this.donSan(); for (const m of this.minions.list) if (m.type !== 'con') this.minions.pop(m); this.minions.list = this.minions.list.filter(m => !m.dead);
    this.mode = 'scene'; this.scene = { kind: 'pha', phase: k, t: 0, dur: b.def.phaseDur?.[k - 2] ?? (k === 3 ? 3.2 : 2.2) };
    b.stunT = b.hoT = 0; b.mood = 'dau'; b.startPhase(k); this.allRipe = false; this.heal(1);
    this.emit('phase', { phase: k });
  }
}
