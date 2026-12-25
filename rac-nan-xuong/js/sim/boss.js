// Khung chung của trùm: xương, di chuyển, tay chân (IK), kịch bản đòn đánh bằng generator.
// Mỗi trùm là một file dữ liệu + não trong js/sim/bosses/. (Studio Đỏ - combat giữ file này)
import { clamp, damp, angDiff, angStep, angDamp, hyp, sat, lerp } from '../core/math.js';
import { Skeleton, ST, LUAT } from './spine.js';

export class Boss {
  constructor(w, def) {
    this.w = w; this.def = def; this.sk = new Skeleton(def);
    const s = def.start || {};
    this.x = s.x ?? 0; this.z = s.z ?? -3; this.ang = s.ang ?? Math.PI / 2; this.look = this.ang; this.sp = 0;
    this.phase = 1; this.finale = false; this.noRac = false; this.ghost = false;
    this.mv = { mode: 'idle', speed: 0, turn: 1.5 };
    this.anim = { name: 'idle', t: 0, dur: 0 };      // phần hình đọc cái này để diễn
    this.mood = 'dau';                               // dau | gian | lim | phe | hien
    this.stunT = 0; this.wait = 0; this.script = null; this.t = 0; this.rage = 0; this.tempo = 1;
    this.d = {};                                     // chỗ để dữ liệu riêng của từng trùm
    this.chains = (def.chains || []).map(c => ({
      driver: 0, maxBend: 0.5, align: 1.2, neck: 0.8, wave: null, ...c,
      idx: c.nodes.map(id => this.sk.id[id].i),
      gap: c.nodes.map((id, k) => (Array.isArray(c.gap) ? c.gap[k] : c.gap) ?? 1.5), // gap[k] = khoảng cách từ khớp k tới khớp k+1
    }));
    this.limbs = (def.limbs || []).map(l => ({ planted: true, stride: 2.2, lift: 1.1, up: 0.8, out: 0.7, rootNode: l.nodes.length === 3, at: [0, 1, 1], ...l, idx: l.nodes.map(id => this.sk.id[id].i), a: this.sk.id[l.anchor].i, x: 0, y: 0, z: 0, stepT: 0, sx: 0, sz: 0, free: false, k: 10 }));
    this.limb = {}; for (const l of this.limbs) this.limb[l.name] = l;
    this.reset();
    def.init?.(this, w);
  }
  n(id) { return this.sk.id[id]; }
  /** Khớp này khỏi chưa? Khỏi rồi thì đòn của chỗ đó phải tắt (R6). Pha 3 luôn trả false. */
  cured(id) { return this.sk.id[id].st === ST.CURED && !this.finale; }
  get ripe() { return this.sk.count(ST.RIPE); }
  get active() { return this.sk.treat.filter(n => n.st === ST.STIFF || n.st === ST.RIPE); }

  // ------------------------------------------------------------ PHA
  startPhase(k) {
    this.phase = k; this.finale = k >= 3; const ph = this.def.phases || [];
    const inPhase = j => (ph[j] ? new Set(ph[j].joints) : new Set());
    if (this.finale) {
      for (const n of this.sk.treat) { n.st = ST.STIFF; n.max = n.hp = this.baseHp(n) * LUAT.FINAL_HP; n.heat = 0; n.armor = 0; n.kink0 = n.kink0 || 0.8; }
    } else {
      const cur = inPhase(k - 1), old = k === 2 ? inPhase(0) : new Set();
      for (const n of this.sk.treat) {
        n.max = this.baseHp(n); n.hp = n.max; n.heat = 0;
        n.st = cur.has(n.id) ? ST.STIFF : old.has(n.id) ? ST.CURED : ST.LOCK;
        n.armor = n.st === ST.STIFF || n.st === ST.LOCK ? n.armorMax : 0;
      }
    }
    for (const n of this.sk.treat) n.cling = n.plaster = n.ngam = n.hold = 0;
    if (!this.finale) this.w.stats.can = Math.max(this.w.stats.can, this.sk.longest());
    this.def.onPhase?.(this, this.w, k);
    this.restart();
  }
  baseHp(n) { return (this.def.nodes[n.i].hp || 0) * this.w.D.hp * LUAT.DAY * (LUAT.DAY_CA[this.def.so]?.[this.finale ? 1 : 0] ?? 1); }
  phaseDone() { return this.sk.treat.every(n => n.st === ST.CURED || n.st === ST.LOCK); }

  // ------------------------------------------------------------ NÃO
  restart() { const br = this.def.brains[Math.min(this.phase, this.def.brains.length) - 1]; this.script = br(this, this.w); this.wait = 0.5; }
  /** Bị RẮC: ngắt đòn đang ra, khựng ngay tại chỗ (đang lao cũng dừng) và lịm đi stun giây. */
  interrupt(stun) {
    this.stunT = Math.max(this.stunT, stun); this.script = null; this.idle(); this.sp = 0;
    for (const l of this.limbs) l.free = false;
    this.w.hz.list = this.w.hz.list.filter(h => h.phase !== 'tele' || h.keep);
    this.def.onInterrupt?.(this, this.w);
  }
  act(name, dur = 0.6) { this.anim = { name, t: 0, dur }; this.w.emit('act', { name, dur }); }
  say(text, dur = 2.4) { this.w.emit('say', { text, dur }); }

  // Lệnh di chuyển (gọi trong não)
  idle() { this.mv = { mode: 'idle', speed: 0, turn: 1.5 }; }
  goto(x, z, speed = 3, o = {}) { this.mv = { mode: 'to', x, z, speed, turn: 1.6, stop: 1, ...o }; }
  dir(ang, speed, o = {}) { this.mv = { mode: 'dir', ang, speed, turn: 2, ...o }; }
  facePlayer(turn = 1.4, speed = 0) { this.mv = { mode: 'face', speed, turn }; }
  orbit(cx, cz, r, speed, o = {}) { this.mv = { mode: 'orbit', cx, cz, r, speed, turn: 2.2, cw: 1, ...o }; }
  toPlayer() { const p = this.w.player; return Math.atan2(p.z - this.z, p.x - this.x); }

  // ------------------------------------------------------------ MỖI KHUNG
  update(dt) {
    this.t += dt; this.anim.t += dt; if (this.anim.dur > 0 && this.anim.t > this.anim.dur) this.anim = { name: 'idle', t: 0, dur: 0 };
    this.rage = damp(this.rage, sat(this.ripe / (this.finale ? this.sk.treat.length : LUAT.RAGE_AT)), 3, dt);
    this.tempo = this.w.D.tempo * (1 + 0.3 * this.rage);          // R4: càng nhiều khớp chín càng dữ
    if (this.w.mode === 'play') {
      if (this.stunT > 0) { this.stunT -= dt; this.mood = 'lim'; if (this.stunT <= 0) { this.mood = 'dau'; this.w.emit('bossWake', {}); this.restart(); } }
      else if (this.script) {
        this.wait -= dt * this.tempo;
        for (let g = 0; g < 40 && this.wait <= 0 && this.script; g++) {
          const r = this.script.next();
          if (r.done) { this.restart(); break; }
          this.wait += r.value ?? 1 / 60;
        }
      }
      this.def.update?.(this, this.w, dt);
    }
    this.move(dt); this.layout(dt);
  }
  move(dt) {
    const m = this.mv, p = this.w.player; let want = 0, ta = this.ang;
    if (m.mode === 'to') { const d = hyp(m.x - this.x, m.z - this.z); if (d > m.stop) { ta = Math.atan2(m.z - this.z, m.x - this.x); want = m.speed * sat(d / 2.5); } }
    else if (m.mode === 'dir') { ta = m.ang; want = m.speed; }
    else if (m.mode === 'face') { ta = this.toPlayer(); want = m.speed; }
    else if (m.mode === 'orbit') {
      const a = Math.atan2(this.z - m.cz, this.x - m.cx), R = hyp(this.x - m.cx, this.z - m.cz), la = a + m.cw * 0.5;
      ta = Math.atan2(m.cz + Math.sin(la) * m.r - this.z, m.cx + Math.cos(la) * m.r - this.x); if (Math.abs(R - m.r) < 0.3 * m.r) ta = angStep(ta, a + m.cw * Math.PI / 2, 0.4); want = m.speed;
    }
    this.ang = angStep(this.ang, ta, (m.turn ?? 1.5) * dt);
    this.sp = damp(this.sp, want, m.acc ?? 4, dt);
    this.x += Math.cos(this.ang) * this.sp * dt; this.z += Math.sin(this.ang) * this.sp * dt;
    if (!m.free && !this.def.free) { const b = this.w.arena, k = this.def.margin ?? 2; this.x = clamp(this.x, -b.hw + k, b.hw - k); this.z = clamp(this.z, -b.hd + k, b.hd - k); }
    const want2 = this.mood === 'lim' ? this.ang : this.ang + clamp(angDiff(this.ang, Math.atan2(p.z - this.z, p.x - this.x)), -1.1, 1.1);
    this.look = angDamp(this.look, want2, 3, dt);
  }

  /** Đặt cả bộ xương vào chỗ ngay lập tức (lúc vào trận, lúc đổi pha). */
  reset() {
    for (const c of this.chains) {
      let px = this.x, pz = this.z; const a = this.ang;
      const D = this.sk.nodes[c.idx[c.driver]]; D.bx = px; D.bz = pz; D.ang = a;
      for (let k = c.driver - 1; k >= 0; k--) { px += Math.cos(a) * c.gap[k]; pz += Math.sin(a) * c.gap[k]; const n = this.sk.nodes[c.idx[k]]; n.bx = px; n.bz = pz; n.ang = a; }
      px = this.x; pz = this.z;
      for (let k = c.driver + 1; k < c.idx.length; k++) { px -= Math.cos(a) * c.gap[k - 1]; pz -= Math.sin(a) * c.gap[k - 1]; const n = this.sk.nodes[c.idx[k]]; n.bx = px; n.bz = pz; n.ang = a; }
    }
    this.layout(0);
    for (const l of this.limbs) { const r = this.limbRest(l); l.x = r.x; l.z = r.z; l.y = 0; }
    this.layout(0);
  }

  layout(dt) {
    if (this.def.layout) { this.def.layout(this, this.w, dt); this.kinks(dt); return; }
    this.kinks(dt);
    for (const c of this.chains) this.layoutChain(c, dt);
    for (const l of this.limbs) this.layoutLimb(l, dt);
  }
  /** Khớp vẹo bật thẳng khi khỏi (lò xo nảy quá đà một chút). */
  kinks(dt) {
    for (const n of this.sk.nodes) {
      const shake = n.st === ST.RIPE ? Math.sin(this.t * 34 + n.i) * 0.12 : 0;
      const tgt = !n.treat || n.st === ST.CURED ? 0 : n.kink0 + shake;
      n.kv += ((tgt - n.kink) * 240 - n.kv * 15) * dt; n.kink += n.kv * dt;
      n.yo = damp(n.yo, 0, 6, dt);
    }
  }
  layoutChain(c, dt) {
    const N = this.sk.nodes, id = c.idx, d = c.driver, t = this.t;
    const D = N[id[d]]; D.bx = this.x; D.bz = this.z; D.ang = this.ang;
    let px = this.x, pz = this.z;
    const bend = angDiff(this.ang, this.look) * c.neck;
    for (let k = d - 1; k >= 0; k--) {
      const n = N[id[k]], a = this.ang + bend * ((d - k) / d);
      px += Math.cos(a) * c.gap[k]; pz += Math.sin(a) * c.gap[k]; n.bx = px; n.bz = pz; n.ang = a;
    }
    let prev = this.ang;
    for (let k = d + 1; k < id.length; k++) {
      const n = N[id[k]], p = N[id[k - 1]], g = c.gap[k - 1];
      let a = Math.atan2(p.bz - n.bz, p.bx - n.bx), da = clamp(angDiff(prev, a), -c.maxBend, c.maxBend);
      da *= Math.exp(-c.align * dt);
      if (c.swing) da += c.swing(this, k - d, t) * dt;           // trùm tự quất đuôi: trả về tốc độ xoay thêm
      a = prev + da; n.bx = p.bx - Math.cos(a) * g; n.bz = p.bz - Math.sin(a) * g; n.ang = a; prev = a;
    }
    for (let k = 0; k < id.length; k++) {
      const n = N[id[k]]; let off = n.kink * n.side * n.r * 0.42;
      if (c.wave) off += Math.sin(t * c.wave.speed - k * c.wave.len) * c.wave.amp * (0.35 + 0.65 * sat(this.sp / 4));
      off += Math.sin(t * 22 + k * 1.7) * 0.07 * this.rage;
      const x = n.bx - Math.sin(n.ang) * off, z = n.bz + Math.cos(n.ang) * off;
      if (dt > 0) { n.vx = (x - n.x) / dt; n.vz = (z - n.z) / dt; }
      n.x = x; n.z = z; n.y = n.y0 + n.yo + Math.sin(t * 2.1 + k * 0.6) * 0.05 * n.r;
    }
  }
  limbRoot(l) {
    const A = this.sk.nodes[l.a], [f, o, u] = l.at, c = Math.cos(A.ang), s = Math.sin(A.ang);
    return { x: A.x + c * f * A.r - s * o * l.side * A.r, z: A.z + s * f * A.r + c * o * l.side * A.r, y: A.y0 * u + A.yo, ang: A.ang };
  }
  limbRest(l) {
    const A = this.sk.nodes[l.a], [f, o] = l.rest, c = Math.cos(A.ang), s = Math.sin(A.ang);
    return { x: A.x + c * f - s * o * l.side, z: A.z + s * f + c * o * l.side };
  }
  layoutLimb(l, dt) {
    const N = this.sk.nodes, R = this.limbRoot(l);
    if (l.free) { l.x = damp(l.x, l.gx ?? l.x, l.k, dt); l.z = damp(l.z, l.gz ?? l.z, l.k, dt); l.y = damp(l.y, l.gy ?? 0, l.k, dt); l.stepT = 0; }
    else if (l.planted) {
      const r = this.limbRest(l);
      if (l.stepT > 0) {
        l.stepT -= dt / 0.26; const k = 1 - sat(l.stepT); l.x = lerp(l.sx, r.x, k); l.z = lerp(l.sz, r.z, k); l.y = Math.sin(k * Math.PI) * l.lift;
        if (l.stepT <= 0) { l.y = 0; this.w.emit('step', { x: l.x, z: l.z, big: true }); }
      } else if (hyp(r.x - l.x, r.z - l.z) > l.stride && !this.limbs.some(o => o !== l && o.stepT > 0 && o.side !== l.side)) { l.stepT = 1; l.sx = l.x; l.sz = l.z; }
      else l.y = damp(l.y, 0, 12, dt);
    } else { const r = this.limbRest(l); l.x = damp(l.x, r.x, 8, dt); l.z = damp(l.z, r.z, 8, dt); l.y = damp(l.y, l.restY ?? 1, 8, dt); }
    // IK 2 đoạn: gốc vai -> khuỷu -> đầu chi
    const [l1, l2] = l.seg; let dx = l.x - R.x, dy = l.y + (l.endY ?? 0.5) - R.y, dz = l.z - R.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-3;
    const max = (l1 + l2) * 0.995; if (d > max) { const k = max / d; dx *= k; dy *= k; dz *= k; d = max; }
    const ux = dx / d, uy = dy / d, uz = dz / d, a = clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    let ox = -Math.sin(R.ang) * l.side * l.out, oy = l.up, oz = Math.cos(R.ang) * l.side * l.out; const dt2 = ox * ux + oy * uy + oz * uz;
    ox -= ux * dt2; oy -= uy * dt2; oz -= uz * dt2; const ol = Math.sqrt(ox * ox + oy * oy + oz * oz) || 1;
    const mid = { x: R.x + ux * a + ox / ol * h, y: R.y + uy * a + oy / ol * h, z: R.z + uz * a + oz / ol * h }, end = { x: R.x + dx, y: R.y + dy, z: R.z + dz };
    const set = (n, q, ang) => { if (dt > 0) { n.vx = (q.x - n.x) / dt; n.vz = (q.z - n.z) / dt; } n.x = q.x; n.z = q.z; n.y = q.y + n.yo; n.bx = q.x; n.bz = q.z; n.ang = ang; };
    const aa = Math.atan2(end.z - R.z, end.x - R.x), L = l.idx;
    l.root = R; l.mid = mid; l.end = end;
    if (l.rootNode) { set(N[L[0]], R, aa); set(N[L[1]], mid, aa); if (L[2] != null) set(N[L[2]], end, aa); }
    else { set(N[L[0]], mid, aa); if (L[1] != null) set(N[L[1]], end, aa); }
    if (l.kinkOut !== false) for (const i of L) { const n = N[i]; const off = n.kink * n.side * n.r * 0.25; n.x -= Math.sin(aa) * off; n.z += Math.cos(aa) * off; }
  }
}
