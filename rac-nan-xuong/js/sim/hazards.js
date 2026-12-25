// Thư viện đòn đánh của trùm. (Studio Đỏ - combat giữ file này) Mọi đòn đều có lúc BÁO (tele) rồi mới có hại (live).
// Trùm chỉ gọi w.hz.<đòn>({...}); phần hình tự vẽ theo type + phase + t.
import { angDiff, hyp, segDist, clamp } from '../core/math.js';

let UID = 1;
const NE_SAT = 0.5;          // đòn quét đúng chỗ mình vừa lướt đi chưa đầy nửa giây thì là "né sát"
export class Hazards {
  constructor(w) { this.w = w; this.list = []; }
  add(h) {
    h.id = UID++; h.t = 0; h.phase = h.tele > 0 ? 'tele' : 'live'; h.hit = false;
    h.dmg ??= 1; h.style ??= 'dau';
    this.list.push(h);
    this.w.emit('hazard', { id: h.id, htype: h.type, style: h.style });
    return h;
  }
  /** Vùng tròn dưới đất: báo rồi nện. follow: () => ({x,z}) để bám theo trong lúc báo. */
  circle(o) { return this.add({ type: 'circle', r: 2, tele: 0.8, life: 0.14, ...o }); }
  /** Vòng sóng lan ra. gaps: [{a, half}] là các khe hở (góc thế giới). Lướt xuyên được. */
  ring(o) { return this.add({ type: 'ring', r0: 0.5, r1: 16, speed: 8, w: 1, tele: 0.5, life: 99, gaps: [], ...o }); }
  /** Dải thẳng từ (x,z) theo góc ang, dài len, rộng w. */
  line(o) { return this.add({ type: 'line', len: 14, w: 1.6, tele: 0.8, life: 0.18, ...o }); }
  /** Hình quạt: tâm (x,z), bán kính r, hướng ang, nửa góc half, khoét trong inner. */
  arc(o) { return this.add({ type: 'arc', r: 6, half: 0.9, inner: 0, tele: 0.75, life: 0.16, ...o }); }
  /** Viên đau bay thẳng. turn > 0 thì bẻ dần theo người chơi. */
  bolt(o) { return this.add({ type: 'bolt', r: 0.42, speed: 7, tele: 0, life: 5, turn: 0, ...o }); }
  /** Ném vòng cung tới (x,z), t giây sau thì nện một vùng tròn r. */
  lob(o) { return this.add({ type: 'lob', r: 1.8, tele: o.dur ?? 1, life: 0.14, h: 5, ...o }); }
  /** Vũng dưới đất: kind 'cham' làm chạy chậm, 'dau' gây đau. */
  puddle(o) { return this.add({ type: 'puddle', r: 2, tele: 0.4, life: 6, kind: 'cham', dmg: o.kind === 'dau' ? 1 : 0, ...o }); }
  /** Một chùm đạn tỏa n viên quanh góc ang, xòe spread radian (TAU = kín vòng). */
  fan(o) {
    const n = o.n ?? 8, sp = o.spread ?? 1.2, full = sp > 6.2;
    for (let i = 0; i < n; i++) {
      const a = o.ang + (full ? (i / n) * sp : n === 1 ? 0 : (i / (n - 1) - 0.5) * sp);
      this.bolt({ ...o, n: undefined, spread: undefined, ang: a });
    }
  }
  clear(kind) { this.list = kind ? this.list.filter(h => h.type !== kind) : []; }

  step(dt) {
    const w = this.w, p = w.player, B = w.arena;
    for (const h of this.list) {
      h.t += dt;
      if (h.phase === 'tele') {
        if (h.follow) { const f = h.follow(); if (f) { h.x = f.x; h.z = f.z; if (f.ang !== undefined) h.ang = f.ang; } }
        if (h.t >= h.tele) { h.phase = 'live'; h.t = 0; w.emit('hazardLive', { id: h.id, htype: h.type, style: h.style, x: h.x, z: h.z, r: h.r }); h.onLive?.(h); }
        else continue;
      }
      if (h.type === 'bolt') {
        if (h.turn) h.ang += clamp(angDiff(h.ang, Math.atan2(p.z - h.z, p.x - h.x)), -h.turn * dt, h.turn * dt);
        h.x += Math.cos(h.ang) * h.speed * dt; h.z += Math.sin(h.ang) * h.speed * dt;
        if (Math.abs(h.x) > B.hw + 2 || Math.abs(h.z) > B.hd + 2) h.dead = true;
      } else if (h.type === 'ring') {
        h.rad = h.r0 + h.speed * h.t;
        if (h.rad > h.r1) h.dead = true;
      }
      if (h.t > h.life) h.dead = true;
      if (h.dead) { h.onEnd?.(h); continue; }
      // chạm người chơi
      const cham = this.touch(h, p);
      if (!cham && !h.ne && h.dmg > 0 && w.t - p.luot.t < NE_SAT && this.touch(h, p.luot)) { h.ne = true; w.neSat(true); }        // không lướt thì đã dính: tính là né sát
      if (cham) {
        if (h.type === 'puddle' && h.kind === 'cham') { p.slowT = 0.15; continue; }
        if (h.dmg > 0 && !h.hit) {
          const r = w.hurt(h.dmg, { type: h.type, style: h.style, ten: h.ten, x: h.x, z: h.z });
          if (r === 'hurt' || h.type === 'bolt') h.hit = h.type !== 'puddle';
          if (h.type === 'bolt' && r !== 'dodge') h.dead = true;
        }
      }
    }
    this.list = this.list.filter(h => !h.dead);
  }
  /** Người chơi có đang đứng trong vùng có hại không. pad > 0 để hỏi "suýt trúng". */
  touch(h, p, pad = 0) {
    const pr = p.r * 0.8 + pad, dx = p.x - h.x, dz = p.z - h.z, d = hyp(dx, dz);
    switch (h.type) {
      case 'circle': case 'lob': return d < h.r + pr * 0.5;
      case 'puddle': return d < h.r;
      case 'bolt': return d < h.r + pr;
      case 'ring': {
        const rad = h.rad ?? h.r0;
        if (Math.abs(d - rad) > h.w * 0.5 + pr * 0.5) return false;
        const a = Math.atan2(dz, dx);
        for (const g of h.gaps) if (Math.abs(angDiff(a, g.a)) < g.half) return false;
        return true;
      }
      case 'line': {
        const s = segDist(p.x, p.z, h.x, h.z, h.x + Math.cos(h.ang) * h.len, h.z + Math.sin(h.ang) * h.len);
        return s.d < h.w * 0.5 + pr * 0.5;
      }
      case 'arc':
        return d < h.r + pr * 0.5 && d > h.inner - pr * 0.5 && Math.abs(angDiff(Math.atan2(dz, dx), h.ang)) < h.half + 0.35 * pr / Math.max(d, 0.5);
    }
    return false;
  }
}
