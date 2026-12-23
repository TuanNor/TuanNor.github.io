// LUẬT CHƠI (không dính tới hình ảnh, chạy được trong Node để bot chơi thử).
// Cả game chỉ có hai thao tác: đưa diều vào chỗ sáng, và buông dây khi con vật loé trắng.
// Mọi vị trí tính trên "mặt trời": x ngang (0 = giữa), y cao (0 = sát mây). 1 đơn vị = 0,42 rad.
// Mỗi luật là một lớp có update(dt, diều, báo) → true khi xong. a: mức trợ giúp 0..1.
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hyp = Math.hypot, ease = (k, dt) => 1 - Math.exp(-k * dt);
const rng = s => () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; };

// ---------- vùng trời, mức trợ giúp, con diều ----------
export class Field { // vùng trời chơi được, co giãn theo màn dọc / ngang
  constructor(bx = 1.35, by = 1.1) { this.set(bx, by); }
  set(bx, by) { this.bx = bx; this.by = by; this.k = clamp(bx / 1.05, 0.62, 1); } // k: hệ số thu nhỏ khoảng cách khi màn hẹp
}
export const HELP = { 'Thư thả': 1, 'Vừa sức': 0.55, 'Thử thách': 0 };
export class Assist { // người chơi vấp thì tự đỡ thêm một chút, chơi tốt thì bớt lại
  constructor(base = 1) { this.base = base; this.adj = 0; }
  get a() { return clamp(this.base + (this.base > 0 ? this.adj : 0), 0, 1.2); }
  good() { this.adj = Math.max(-0.25, this.adj - 0.05); }
  bad() { this.adj = Math.min(0.35, this.adj + 0.12); }
}
export class Kite { // diều: lò xo bám theo tay, có quán tính
  constructor(f) { this.f = f; this.x = 0; this.y = f.by * 0.5; this.vx = this.vy = 0; this.tx = 0; this.ty = this.y; this.hold = true; this.stun = 0; this.cap = 0; this.gx = this.gy = 0; this.mx = this.my = 0; this.rel = false; }
  drag(dx, dy) { this.aim(this.tx + dx, this.ty + dy); }
  aim(x, y) { const f = this.f; if (!Number.isFinite(x + y)) return; this.tx = clamp(x, -f.bx, f.bx); this.ty = clamp(y, -0.06, f.by); }
  carry(dx, dy) { if (this.rel) this.drag(dx, dy); }                       // ngón tay, bàn phím: diều trôi theo con vật
  magnet(x, y, R, s) {                                                     // nam châm nhẹ kéo diều về chỗ sáng khi đã ở gần
    const dx = x - this.tx, dy = y - this.ty, w = clamp(s, 0, 0.8) * (1 - smooth(R * 0.5, R, hyp(dx, dy)));
    this.mx = dx * w; this.my = dy * w;
  }
  update(dt, pull) {
    this.stun = Math.max(0, this.stun - dt);
    const w = this.stun > 0 ? 3.2 : 11.5, z = 0.88;
    let ax = w * w * (this.tx + this.mx + this.gx - this.x) - 2 * z * w * this.vx, ay = w * w * (this.ty + this.my + this.gy - this.y) - 2 * z * w * this.vy;
    if (pull) { ax += pull.x * pull.k; ay += pull.y * pull.k; }
    if (this.rel) this.drag(this.mx * ease(1.6, dt), this.my * ease(1.6, dt)); // tay rê tương đối: bù dần sai lệch
    this.mx = this.my = 0; this.vx += ax * dt; this.vy += ay * dt; if (this.cap) { const s = hyp(this.vx, this.vy); if (s > this.cap) { this.vx *= this.cap / s; this.vy *= this.cap / s; } this.cap = 0; } this.x += this.vx * dt; this.y += this.vy * dt;
    const f = this.f;
    if (Math.abs(this.x) > f.bx * 1.06) { this.x = Math.sign(this.x) * f.bx * 1.06; this.vx *= -0.2; }
    if (this.y < -0.10) { this.y = -0.10; this.vy *= -0.2; }
    if (this.y > f.by * 1.05) { this.y = f.by * 1.05; this.vy *= -0.2; }
  }
}

// ---------- câu hát: chuỗi nốt [phách, x, cao độ] thành đường bay ----------
export const semiY = (s, f) => (0.10 + 0.80 * clamp(s / 19, 0, 1)) * f.by;
export class Phrase {
  constructor(notes, f) { this.n = notes.map(([b, x, s]) => ({ b, s, x: x * f.bx * 0.86, y: semiY(s, f), hit: 0 })); this.len = notes[notes.length - 1][0]; }
  at(b, o = {}) { // nội suy Hermite theo thời gian nốt
    const n = this.n, L = n.length - 1;
    if (b <= n[0].b) { o.x = n[0].x; o.y = n[0].y; return o; }
    if (b >= n[L].b) { o.x = n[L].x; o.y = n[L].y; return o; }
    let i = 0; while (n[i + 1].b < b) i++;
    const p1 = n[i], p2 = n[i + 1], p0 = n[Math.max(0, i - 1)], p3 = n[Math.min(L, i + 2)], h = p2.b - p1.b, t = (b - p1.b) / h;
    const m1 = h / Math.max(0.01, p2.b - p0.b), m2 = h / Math.max(0.01, p3.b - p1.b), t2 = t * t, t3 = t2 * t;
    for (const k of ['x', 'y']) {
      const a = (p2[k] - p0[k]) * m1 * 0.85, c = (p3[k] - p1[k]) * m2 * 0.85;
      o[k] = (2 * t3 - 3 * t2 + 1) * p1[k] + (t3 - 2 * t2 + t) * a + (-2 * t3 + 3 * t2) * p2[k] + (t3 - t2) * c;
    }
    return o;
  }
}

// ---------- HÁT THEO: đốm sáng bay một câu, đưa diều bay theo. Bay sát ngay từ lượt đầu thì khỏi lượt hai ----------
// opt.hide: tới lượt mình thì đốm sáng tắt (nhớ). opt.mirror: bay đối xứng với bạn múa (soi gương), không có lượt nghe trước.
export class Lure {
  constructor(phrases, f, spb, a = 1, opt = {}) {
    this.f = f; this.spb = spb; this.a = a; this.opt = opt; this.p = phrases.map(n => new Phrase(opt.mirror ? n.map(([b, x, s]) => [b, -x, s]) : n, f));
    const w = f.k * (opt.wide || 1) * (1 + 0.35 * a); this.r0 = 0.17 * w; this.r1 = 0.46 * w;
    this.i = 0; this.s = { x: 0, y: 0 }; this.scores = []; this.tries = 0; this.need = opt.need ?? 0.34; this.vis = 1; this.lost = 0; this.close = 0; this.tw = 0; this._turn();
  }
  _turn() { this.mode = this.opt.mirror ? 'wait' : 'call'; this.b = this.opt.mirror ? 0 : this.i ? -1.0 : -0.6; this.acc = this.w = 0; this.with = 0; this.tw = 0; this.cur.at(0, this.s); for (const n of this.cur.n) n.hit = 0; }
  get cur() { return this.p[Math.min(this.i, this.p.length - 1)]; }
  get score() { return this.scores.reduce((a, b) => a + b, 0) / Math.max(1, this.scores.length); }
  _pass(sc, ev, along) { this.scores.push(sc); this.i++; ev('phrase', sc, along); if (this.i >= this.p.length) { this.mode = 'done'; return true; } this._turn(); return false; }
  update(dt, k, ev) {
    if (this.mode === 'done') return true;
    const P = this.cur, pb = this.b, d = hyp(k.x - this.s.x, k.y - this.s.y), c = this.close = smooth(this.r1, this.r0, d);
    k.magnet(this.s.x, this.s.y, 0.85 * this.f.k, (this.mode === 'call' ? 0.25 : 0.12) + 0.42 * this.a);
    if (this.mode === 'call') {
      if (this.b > 0) { this.acc += c * dt; this.w += dt; }
      this.with = clamp(this.with + (c > 0.3 ? 2.2 : -1.4) * dt, 0, 1);
      this.b += dt / this.spb * lerp(1, 0.40 + 0.60 * c, this.with); P.at(this.b, this.s);
      for (const n of P.n) if (pb < n.b && this.b >= n.b) { ev('call', n); if (this.with > 0.5) { n.hit = 1; ev('hit', n, c); } }
      if (this.b > P.len + 0.45) {
        const sc = this.acc / Math.max(this.w, 0.01);
        if (sc > 0.55) return this._pass(clamp(sc * 1.08, 0, 1), ev, true);
        this.mode = 'wait'; this.b = 0; this.tw = 0; P.at(0, this.s); for (const n of P.n) n.hit = 0; ev('turn');
      }
      return false;
    }
    if (this.mode === 'wait') { this.tw += dt; if (d < this.r0 * 1.5) { this.mode = 'resp'; this.b = -0.2; this.acc = this.w = 0; ev('go'); } return false; }
    // tới lượt mình: đốm sáng chờ diều nên không ai bị bỏ lại; bay sát và liền tay thì điểm cao
    this.b += dt / this.spb * (0.14 + 0.86 * Math.pow(c, 0.7)); P.at(this.b, this.s); if (this.b > 0) { this.acc += c * dt; this.w += dt; }
    if (this.opt.hide) { this.lost = c > 0.35 ? Math.max(0, this.lost - dt * 2) : this.lost + dt; this.vis += ((this.lost > 1.5 - 0.7 * this.a ? 1 : 0) - this.vis) * ease(5, dt); }
    for (const n of P.n) if (pb < n.b && this.b >= n.b) { n.hit = c > 0.2 ? 1 : -1; ev(n.hit > 0 ? 'hit' : 'miss', n, c); }
    if (this.b > P.len + 0.12) {
      const flow = Math.min(1, (P.len + 0.12) * this.spb / Math.max(this.w, 0.01) * 1.12), sc = clamp(0.60 * this.acc / Math.max(this.w, 0.01) + 0.40 * flow, 0, 1); this.tries++;
      if (sc >= this.need || this.tries > this.i + 1) return this._pass(sc, ev, false);
      ev('again', sc); this._turn();
    }
    return false;
  }
}

// ---------- GIẰNG DÂY: chỗ sáng nằm phía sau con vật, đưa diều vào đó thì nó mệt. Nó loé trắng thì buông ----------
export class Tug {
  constructor(def, f, a = 1, seed = 1) {
    const d = this.d = { time: 10, speed: 0.55, moves: [{ x: 0.7, y: 0.45, t: 2.4 }], mid: 0.60, far: 0.98, low: 0.10, leapEvery: 0, leapWarn: 0.95, leapDur: 0.95, grace: 0.42, bolts: 0, boltWarn: 1.35, gust: 0, flip: 0, ...def }, k = f.k;
    d.speed *= 1 - 0.18 * a; d.time *= 1 - 0.15 * a; d.leapWarn *= 1 + 0.35 * a; d.grace += 0.40 * a; d.boltWarn *= 1 + 0.25 * a; d.gust *= 1 - 0.4 * a; if (d.leapEvery) d.leapEvery *= 1 + 0.15 * a;
    this.f = f; this.a = a; this.soft = a >= 0.9; this.rnd = rng(seed * 7919 + 13); this.mid = d.mid * k; this.far = d.far * k; this.max = this.far + 0.36 * k; this.r0 = 0.20 * k * (1 + 0.5 * a); this.r1 = 0.62 * k * (1 + 0.3 * a);
    this.x = def.x0 ?? 0; this.y = def.y0 ?? f.by * 0.45; this.vx = this.vy = 0; this.hx = 1; this.hy = 0; this.sa = Math.PI; this.s = { x: this.x, y: this.y }; this.E = 1; this.strands = 3; this.strain = 0; this.safe = 1.2; this.T = 0; this.close = 0; this.mode = 'swim'; this.mi = 0; this.lp = 0; this.leaps = [0, 0]; this.good = this.t = 0;
    this.leapT = d.leapEvery ? d.leapEvery * 0.8 : 1e9; this.flipT = d.flip || 1e9; this.bolts = []; this.boltT = 2.4; this.gT = 0; this.pull = { x: 0, y: 0, k: 0 }; this.next(); this._spot(9);
  }
  next() { // chọn nước đi kế tiếp từ kiểu bơi riêng của loài
    const m = this.d.moves, a = m[this.mi++ % m.length], f = this.f, s = this.rnd() < 0.5 && !a.fix ? -1 : 1, bx = Math.max(0.12, f.bx - 0.22 * f.k); this.mv = a; this.mt = a.t * (0.85 + this.rnd() * 0.3); this.tele = 0.4;
    this.gx = clamp((a.x ?? 0) * s * bx, -bx, bx); this.gy = clamp((a.y ?? 0.45) * f.by, this.d.low, f.by - 0.22);
    if (Math.abs(this.gx - this.x) + Math.abs(this.gy - this.y) < 0.25 * f.k) this.gx = -this.gx || bx * 0.6 * s;
    this.cir = a.cir ? { r: a.cir * f.k, w: (a.w ?? 2.2) * s, a: this.rnd() * 6.28 } : null; this.newMove = true;
  }
  _spot(dt) { // chỗ sáng xoay dần về phía ngược hướng bơi, luôn nằm trong vùng trời
    const f = this.f, w = Math.atan2(-this.hy, -this.hx), ok = q => { const x = this.x + Math.cos(q) * this.mid, y = this.y + Math.sin(q) * this.mid; return Math.abs(x) <= f.bx && y >= 0 && y <= f.by; };
    let best = w; for (let i = 0; i < 17; i++) { const q = w + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.196; if (ok(q)) { best = q; break; } }
    let da = ((best - this.sa + Math.PI * 3) % (Math.PI * 2)) - Math.PI; this.sa += clamp(da, -(2.7 - 0.7 * this.a) * dt, (2.7 - 0.7 * this.a) * dt);
    this.s.x = clamp(this.x + Math.cos(this.sa) * this.mid, -f.bx, f.bx); this.s.y = clamp(this.y + Math.sin(this.sa) * this.mid, 0, f.by);
  }
  update(dt, k, ev) {
    if (this.mode === 'done') return true; const d = this.d, f = this.f; this.t += dt; this.safe = Math.max(0, this.safe - dt); this.tele = Math.max(0, this.tele - dt);
    if (this.newMove) { this.newMove = false; ev('move'); } if ((this.mt -= dt) <= 0 && this.mode === 'swim') this.next();
    const ox = this.x, oy = this.y;
    if (this.mode === 'leap') { // đang bay trên trời
      this.lp += dt; const u = this.lp / d.leapDur; this.y = this.ly + Math.sin(Math.min(1, u) * Math.PI) * this.lh; this.x += this.lvx * dt;
      if (u >= 1) { this.mode = 'swim'; this.leapT = d.leapEvery * (0.8 + this.rnd() * 0.5); this.safe = Math.max(this.safe, 0.8); ev('land', this.leapOk); this.next(); }
    } else { // bơi tới đích, có lượn vòng
      const sp = d.speed * (this.mv.v ?? 1) * f.k * (0.72 + 0.28 * this.E) * (this.tele > 0 ? 0.35 : 1) * (this.mode === 'warn' ? 0.45 : 1); let gx = this.gx, gy = this.gy;
      if (this.cir) { this.cir.a += this.cir.w * dt; gx = clamp(gx + Math.cos(this.cir.a) * this.cir.r, -f.bx, f.bx); gy = Math.max(d.low, gy + Math.sin(this.cir.a) * this.cir.r); }
      const dx = gx - this.x, dy = gy - this.y, L = hyp(dx, dy) || 1e-4, q = Math.min(1, L / (0.22 * f.k)), ka = ease(3.4, dt);
      this.vx += (dx / L * sp * q - this.vx) * ka; this.vy += (dy / L * sp * q - this.vy) * ka; this.x += this.vx * dt; this.y += this.vy * dt;
      if (d.flip && this.mode === 'swim' && (this.flipT -= dt) <= 0) { this.flipT = d.flip * (0.8 + this.rnd() * 0.5); this.gx = -Math.sign(this.vx || 1) * (f.bx - 0.25 * f.k); this.gy = clamp(this.gy + (this.rnd() - 0.5) * 0.6 * f.by, 0.15 * f.by, 0.8 * f.by); this.mt = 1.9; this.cir = null; this.vx *= -0.35; ev('flip'); }
    }
    const hs = hyp(this.vx, this.vy); if (hs > 0.03 && this.mode !== 'leap') { const a = ease(6, dt); this.hx += (this.vx / hs - this.hx) * a; this.hy += (this.vy / hs - this.hy) * a; }
    // sắp nhảy: loé trắng thật lâu, rồi vọt lên; tới lúc đó còn giữ là đứt
    if (this.mode === 'swim' && (this.leapT -= dt) <= 0) { this.mode = 'warn'; this.lp = 0; ev('warn'); }
    if (this.mode === 'warn' && (this.lp += dt) >= d.leapWarn) { this.mode = 'leap'; this.lp = 0; this.ly = this.y; this.lh = Math.min(0.55 * f.k, f.by - this.y - 0.02); this.lvx = clamp(-this.x * 0.5, -0.25, 0.25); this.held = 0; this.leapOk = 0; ev('leap'); }
    if (this.mode === 'leap' && !this.leapOk) { if (k.hold) { this.held += dt; if (this.held > d.grace) { this.leapOk = -1; this.leaps[1]++; this.snap(k, ev, 'leap'); } } else { this.leapOk = 1; this.leaps[0]++; this.E = Math.max(0.02, this.E - 0.14); ev('letgo'); } }
    // diều trôi theo con vật, hút nhẹ về chỗ sáng
    this._spot(dt); k.carry((this.x - ox) * (0.55 + 0.35 * this.a), (this.y - oy) * (0.55 + 0.35 * this.a)); if (this.mode !== 'leap') k.magnet(this.s.x, this.s.y, 0.95 * f.k, 0.14 + 0.44 * this.a);
    const ex = k.x - this.x, ey = k.y - this.y, D = this.dist = hyp(ex, ey) || 1e-4, c = this.close = this.mode === 'leap' ? 0 : smooth(this.r1, this.r0, hyp(k.x - this.s.x, k.y - this.s.y)), over = clamp((D - this.far) / (this.max - this.far), 0, 1.3);
    this.T += ((over > 0 ? 0.74 + 0.26 * over : 0.30 + 0.40 * c) * (this.mode === 'leap' && !k.hold ? 0.3 : 1) - this.T) * ease(14, dt);
    if (this.mode !== 'leap' && !over) { this.E -= dt / d.time * (0.28 + 0.84 * c); if (c > 0.4) this.good += dt; }
    if (over > 0 && this.mode === 'swim' && this.safe <= 0) { this.strain += dt * (0.24 + 0.95 * over) * (1 - 0.45 * this.a); if (this.strain >= 1) this.snap(k, ev, 'tight'); } else this.strain = Math.max(0, this.strain - dt * 1.2);
    if (d.bolts) this._bolts(dt, k, ev);
    if (d.gust) { this.gT += dt; k.gx = Math.sin(this.gT * 0.9) * Math.sin(this.gT * 0.37 + 1) * d.gust * f.k; k.gy = Math.sin(this.gT * 1.3 + 2) * d.gust * 0.35 * f.k; }
    this.pull.x = -ex / D; this.pull.y = -ey / D; this.pull.k = clamp(over, 0, 1) * 10 * f.k;
    if (this.strands <= 0) { this.mode = 'done'; this.lost = true; return true; }
    if (this.E <= 0) { this.E = 0; this.mode = 'done'; ev('tired'); return true; } return false;
  }
  _bolts(dt, k, ev) { boltStep(this, dt, k, ev, this.mode === 'swim', this.E < 0.45 && this.a < 0.9 ? 2 : 1, this.d.bolts, this.d.boltWarn); }
  snap(k, ev, why) { this.strain = 0; this.strands = Math.max(this.soft ? 1 : 0, this.strands - 1); this.safe = 2; ev('snap', why, this.strands); k.vx += (k.x - this.x) * 3; k.vy += (k.y - this.y) * 3; }
}
// cột sét: mây rực lên trước, rồi mới đánh. Dùng chung cho trận rồng và màn hứng sáng
function boltStep(o, dt, k, ev, on, n, every, warn) {
  const f = o.f; if ((o.boltT -= dt) <= 0 && on) {
    o.boltT = every * (0.8 + o.rnd() * 0.5);
    for (let i = 0; i < n; i++) o.bolts.push({ x: clamp(k.x + (i ? (o.rnd() < 0.5 ? -1 : 1) * 0.55 * f.k : (o.rnd() - 0.5) * 0.2), -f.bx, f.bx), t: 0, w: 0.165 * f.k, warn, done: false }); ev('boltwarn');
  }
  for (const b of o.bolts) { b.t += dt; if (!b.done && b.t >= b.warn) { b.done = true; const hit = Math.abs(k.x - b.x) < b.w && o.safe <= 0; ev('bolt', b, hit); if (hit) { k.stun = 0.7; o.snap(k, ev, 'bolt'); } } }
  o.bolts = o.bolts.filter(b => b.t < b.warn + 0.4);
}

// ---------- NHẢY DÂY: giữ, buông theo nhịp nhạc ----------
export class Hop {
  constructor(beats, spb, a = 1) { this.n = beats.map(b => ({ b, st: 0 })); this.spb = spb; this.b = -2; this.a = a; this.win = 0.34 + 0.22 * a; this.i = 0; this.ok = 0; this.neat = 0; this.last = beats[beats.length - 1]; this.rel = -9; this.was = true; this.strands = 3; }
  get score() { return (this.ok * 0.8 + this.neat * 0.2) / this.n.length; }
  update(dt, k, ev) { // mỗi cú nhảy: loé trắng trước một phách, vọt lên đúng phách, rơi xuống sau một phách
    const pb = this.b; this.b += dt / this.spb; if (this.was && !k.hold) this.rel = this.b; this.was = k.hold;
    for (const n of this.n) {
      if (pb < n.b - 1 && this.b >= n.b - 1) ev('warn', n);
      if (pb < n.b && this.b >= n.b) ev('leap', n);
      if (!n.st && k.hold && this.b > n.b - 1.7) n.arm = true;                       // phải đang giữ dây thì buông mới tính
      if (!n.st && n.arm && this.b >= n.b - 0.6 && !k.hold) n.st = 1;
      if (n.st === 1 && this.b >= n.b) { n.st = 2; this.ok++; const neat = Math.abs(this.rel - n.b) < 0.24 + 0.1 * this.a; if (neat) this.neat++; ev('good', n, neat); }
      if (!n.st && this.b > n.b + this.win) { n.st = -1; this.strands = Math.max(1, this.strands - 1); ev('bad', n); }
      if (pb < n.b + 1 && this.b >= n.b + 1) ev('land', n, n.st);
    }
    return this.b > this.last + 2;
  }
}

// ---------- HỨNG: chạm vào những giọt sáng đang rơi (có thể kèm sét) ----------
export class Catch {
  constructor(def, f, a = 1, seed = 1) {
    const d = this.d = { n: 14, every: 1.15, fall: 0.27, sway: 0.10, slant: 0, bolts: 0, boltWarn: 1.5, ...def }; d.fall *= 1 - 0.15 * a; d.boltWarn *= 1 + 0.25 * a;
    this.f = f; this.a = a; this.rnd = rng(seed * 6271 + 5); this.r = 0.21 * f.k * (1 + 0.55 * a); this.items = []; this.made = this.got = this.gone = 0; this.t = 0; this.next = 0.6; this.px = 0; this.strands = 3; this.safe = 1; this.bolts = []; this.boltT = 3.2;
  }
  get score() { return this.got / this.d.n; }
  update(dt, k, ev) {
    const d = this.d, f = this.f; this.t += dt; this.safe = Math.max(0, this.safe - dt);
    if (this.made < d.n && (this.next -= dt) <= 0) { // giọt sau luôn nằm trong tầm với tới được từ giọt trước
      this.next = d.every * (0.85 + this.rnd() * 0.3); const w = f.bx * 0.86; let x = this.px + (this.rnd() < 0.5 ? -1 : 1) * (0.35 + this.rnd() * 0.65) * Math.min(w, 0.95 * f.k); if (Math.abs(x) > w) x = this.px - (x - this.px); x = clamp(x, -w, w); this.px = x;
      this.items.push({ x0: x, x, y: f.by * 0.99, p: this.rnd() * 6.28, st: 0, t: 0, i: this.made++ }); ev('drop', this.items[this.items.length - 1]);
    }
    let low = null; for (const o of this.items) {
      o.t += dt; if (o.st) continue; o.y -= d.fall * f.by * dt; o.x0 += d.slant * dt; o.x = clamp(o.x0 + Math.sin(o.t * 1.3 + o.p) * d.sway * f.k, -f.bx, f.bx);
      if (hyp(k.x - o.x, k.y - o.y) < this.r) { o.st = 1; o.t = 0; this.got++; ev('got', o, this.got); } else if (o.y < 0.02) { o.st = -1; o.t = 0; this.gone++; ev('lost', o); } else if (!low || o.y < low.y) low = o;
    }
    this.low = low; if (low) k.magnet(low.x, low.y, 0.62 * f.k, 0.10 + 0.42 * this.a); this.items = this.items.filter(o => !o.st || o.t < 0.6);
    if (d.bolts) boltStep(this, dt, k, ev, this.made < d.n, 1, d.bolts, d.boltWarn);
    return this.made >= d.n && !this.items.some(o => !o.st);
  }
  snap(k, ev) { this.strands = Math.max(1, this.strands - 1); this.safe = 1.6; const lose = Math.min(2, this.got); this.got -= lose; ev('snap', 'bolt', this.strands, lose); }
}

// ---------- DẮT: đàn nhỏ bay sau diều; bay nhanh quá thì rớt lại, chậm lại thì chúng theo kịp ----------
export class Lead {
  constructor(way, f, a = 1, opt = {}) { this.f = f; this.a = a; this.way = way.map(([x, y]) => ({ x: x * f.bx * 0.88, y: y * f.by, got: 0 })); this.n = opt.n ?? 12; this.with = this.n; this.lim = (opt.lim ?? 0.72) * (0.55 + 0.45 * f.k) * (1 + 0.40 * a); this.i = 0; this.v = 0; this.out = this.inn = this.dwell = 0; this.r = 0.20 * f.k * (1 + 0.4 * a); this.fast = 0; this.low = this.n; this.gust = opt.gust || 0; this.t = 0; }
  get s() { return this.way[Math.min(this.i, this.way.length - 1)]; }
  get score() { return (0.6 * this.with + 0.4 * this.low) / this.n; } // tính cả lúc rớt nhiều nhất
  pace(dt, k, ev) { // nhịp bay của cả đàn, dùng chung cho màn bắc cầu
    if (this.a > 0) k.cap = this.lim * (1.05 + (1 - Math.min(1, this.a)) * 1.6);                 // có trợ giúp thì diều tự nặng tay, rê vội cũng không bỏ đàn lại quá xa
    this.v += (hyp(k.vx, k.vy) - this.v) * ease(4.5, dt); const q = this.fast = this.v / this.lim;
    if (q > 1) { this.inn = 0; this.out += dt * (0.7 + 2.0 * (q - 1)); if (this.out > 0.42 * (1 + 1.2 * this.a) && this.with > 0) { this.out = 0; this.with--; this.low = Math.min(this.low, this.with); ev('stray', this.with); } }
    else { this.out = Math.max(0, this.out - dt); if (q < 0.8 && this.with < this.n) { this.inn += dt; if (this.inn > 0.40 - 0.12 * this.a) { this.inn = 0; this.with++; ev('join', this.with); } } }
  }
  update(dt, k, ev) {
    this.t += dt; this.pace(dt, k, ev); if (this.gust) { k.gx = Math.sin(this.t * 0.8) * Math.sin(this.t * 0.31 + 1) * this.gust * this.f.k * (1 - 0.4 * this.a); k.gy = Math.sin(this.t * 1.1) * this.gust * 0.3 * this.f.k; }
    const w = this.s, d = hyp(k.x - w.x, k.y - w.y); this.near = d < this.r * 1.6; if (d < 0.35 * this.f.k) k.magnet(w.x, w.y, 0.4 * this.f.k, 0.4 * this.a);
    if (d < this.r) { this.dwell += dt; const last = this.i === this.way.length - 1; if (this.dwell > (last ? 0.9 : 0.25)) { this.dwell = 0; w.got = 1; this.i++; ev('light', this.i, last); if (last) { k.gx = k.gy = 0; return true; } } } else this.dwell = 0;
    return false;
  }
}

// ---------- NEO: gió giật đẩy diều, kéo về lại chỗ sáng ----------
export class Anchor {
  constructor(def, f, a = 1, seed = 1) { const d = this.d = { spots: [[0, 0.5]], need: 5, gust: 0.62, every: 2.3, ...def }; this.f = f; this.a = a; this.rnd = rng(seed * 3571 + 7); this.gu = d.gust * f.k * (1 - 0.38 * a); this.r = 0.26 * f.k * (1 + 0.45 * a); this.spots = d.spots.map(([x, y]) => ({ x: x * f.bx, y: y * f.by })); this.i = 0; this.p = 0; this.t = 0; this.gt = -1.2; this.dir = { x: 1, y: 0 }; this.in = this.all = 0; this.w = 0; }
  get s() { return this.spots[Math.min(this.i, this.spots.length - 1)]; }
  get score() { return clamp(this.in / Math.max(this.all, 0.1) * 1.12, 0, 1); }
  update(dt, k, ev) { // mỗi cơn: vệt gió báo hướng trước 0,8 giây rồi mới đẩy
    const pg = this.gt, d = this.d; this.t += dt; this.gt += dt; if (pg < 0 && this.gt >= 0) { const l = this.rnd() < 0.5 ? -1 : 1; this.dir = { x: l, y: (this.rnd() - 0.5) * 0.7 }; ev('wind', this.dir); }
    const u = clamp((this.gt - 0.8) / 1.25, 0, 1); this.w = Math.sin(u * Math.PI); this.tell = this.gt >= 0 && this.gt < 0.8 ? this.gt / 0.8 : 0; k.gx = this.dir.x * this.w * this.gu; k.gy = this.dir.y * this.w * this.gu; if (this.gt > 2.05 + d.every * 0.35) this.gt = -d.every * 0.5 * (0.7 + this.rnd() * 0.6);
    const s = this.s, D = hyp(k.x - s.x, k.y - s.y), ok = this.ok = D < this.r; k.magnet(s.x, s.y, 0.7 * this.f.k, 0.30 * this.a); if (this.p > 0) { this.all += dt; if (ok) this.in += dt; }
    if (ok) this.p += dt / d.need; else this.p = Math.max(0, this.p - dt / d.need * 0.3);
    if (this.p >= 1) { this.p = 0; this.i++; ev('spot', this.i); if (this.i >= this.spots.length) { k.gx = k.gy = 0; return true; } } return false;
  }
}

// ---------- CHIA LỬA: lấy lửa ở đèn thuyền, đem lên thắp đèn người ta. Lửa trên diều chỉ cháy một lúc ----------
export class Fire {
  constructor(def, f, a = 1) { const d = this.d = { lamps: [], burn: 5.5, cap: 3, par: 3, src: [0.30, 0.02], ...def }; this.f = f; this.a = a; this.burn = d.burn * (0.60 + 0.85 * a); this.r = 0.19 * f.k * (1 + 0.45 * a); this.src = { x: d.src[0] * f.k, y: d.src[1] }; this.lamps = d.lamps.map(([x, y, m = 0], i) => ({ x0: x * f.bx * 0.92, x: x * f.bx * 0.92, y: y * f.by, m, i, lit: 0 })); this.fire = 0; this.left = 0; this.trips = 0; this.lit = 0; this.t = 0; this.outs = 0; }
  get score() { return clamp(1 - Math.max(0, this.trips - this.d.par) * 0.17, 0.3, 1); }
  get s() { if (!this.fire) return this.src; let b = null, bd = 9; for (const l of this.lamps) if (!l.lit) { const q = hyp(l.x - this.kx, l.y - this.ky); if (q < bd) { bd = q; b = l; } } return b || this.src; }
  update(dt, k, ev) {
    this.t += dt; this.kx = k.x; this.ky = k.y; for (const l of this.lamps) if (l.m) l.x = clamp(l.x0 + Math.sin(this.t * 0.55 + l.i * 1.7) * l.m * this.f.k, -this.f.bx, this.f.bx);
    if (this.fire && (this.left -= dt) <= 0) { this.fire = 0; this.outs++; ev('out'); }
    if (hyp(k.x - this.src.x, k.y - this.src.y) < this.r * 1.35) { if (this.fire < this.d.cap && !this.at) { this.at = true; this.fire = this.d.cap; this.left = this.burn; this.trips++; ev('take'); } if (this.fire) this.left = this.burn; } else this.at = false;
    if (this.fire) for (const l of this.lamps) if (!l.lit && hyp(k.x - l.x, k.y - l.y) < this.r) { l.lit = 1; this.lit++; this.fire--; this.left = Math.min(this.burn, this.left + 0.8); ev('lit', l, this.lit); if (!this.fire) { ev('empty'); break; } }
    const s = this.s; k.magnet(s.x, s.y, 0.45 * this.f.k, 0.08 + 0.42 * this.a); return this.lit >= this.lamps.length;
  }
}

// ---------- NỐI SAO: bay từ sao này sang sao kia. memory: sao nhấp nháy một lượt rồi tắt. birds: phải dắt đủ chim tới ----------
export class Stars {
  constructor(def, f, a = 1) { const d = this.d = { stars: [], path: [], memory: 0, birds: 0, ...def }; this.f = f; this.a = a; this.st = d.stars.map(([x, y], i) => ({ x: x * f.bx * 0.9, y: y * f.by, i, on: 0, wrong: 0 })); this.i = 0; this.r = 0.17 * f.k * (1 + 0.5 * a); this.mode = d.memory ? 'show' : 'fly'; this.b = -0.8; this.to = d.chunk || d.path.length; this.strays = 0; this.err = 0; this.dwell = 0; this.len = 0; this.ideal = 0; this.links = []; this.stuck = 0; this.lead = d.birds ? new Lead([[0, 0]], f, a, { n: d.birds, lim: d.lim || 0.80 }) : null; }
  get s() { return this.st[this.d.path[Math.min(this.i, this.d.path.length - 1)]]; }
  get prev() { return this.i ? this.st[this.d.path[this.i - 1]] : null; }
  get score() { return this.d.memory ? clamp(1 - this.err * 0.09, 0.2, 1) : this.lead ? clamp(1 - this.strays * 0.06, 0.3, 1) : clamp(this.ideal / Math.max(this.len, 0.01) * (1.06 + 0.36 * this.a), 0.3, 1); }
  update(dt, k, ev) {
    if (this.mode === 'show') { // sao nháy lần lượt từ chỗ đang đứng tới hết đoạn
      const from = Math.max(0, this.i - 1), pb = this.b; this.b += dt / (0.52 + 0.14 * this.a); for (let j = 0; j < this.to - from; j++) if (pb < j && this.b >= j) ev('show', this.st[this.d.path[from + j]], j);
      if (this.b > this.to - from + 0.4) { this.mode = 'fly'; this.stuck = 0; ev('turn'); } return false;
    }
    if (this.i) this.len += hyp(k.vx, k.vy) * dt; if (this.lead) this.lead.pace(dt, k, (n, v) => { if (n === 'stray') this.strays++; ev(n, v); });
    const s = this.s, d = hyp(k.x - s.x, k.y - s.y); this.stuck += dt; this.hint = !this.d.memory || this.stuck > 6.5 - 3 * this.a; if (this.hint || d < 0.32 * this.f.k) k.magnet(s.x, s.y, 0.5 * this.f.k, 0.10 + 0.42 * this.a);
    if (d < this.r) { // chim chưa theo kịp thì đứng đợi
      const need = this.lead && this.i ? Math.min(this.d.per || 3, this.lead.n) : 0; this.short = need > 0 && this.lead.with < need; this.dwell += dt;
      if (this.dwell > 0.14 && !this.short) { this.dwell = 0; this.stuck = 0; if (this.i) { const p = this.prev; this.links.push([p.i, s.i]); this.ideal += hyp(p.x - s.x, p.y - s.y); } s.on = 1; this.i++; if (need) { this.lead.n -= need; this.lead.with = Math.min(this.lead.n, this.lead.with - need); } ev('star', s, this.i, this.links.length); if (this.i >= this.d.path.length) return true; if (this.d.memory && this.i >= this.to) { this.to = Math.min(this.d.path.length, this.to + this.d.chunk - 1); this.mode = 'show'; this.b = -0.7; } } else if (this.short && !this.told) { this.told = true; ev('short'); }
    } else { this.dwell = 0; this.told = false; this.short = false; }
    if (this.d.memory) for (const o of this.st) { if (o === s || o.on || o === this.prev) { o.wrong = 0; continue; } if (hyp(k.x - o.x, k.y - o.y) < this.r * 0.8 && hyp(k.vx, k.vy) < 0.5 * this.f.k) { o.wrong += dt; if (o.wrong > 0.35) { o.wrong = -2.5; this.err++; ev('wrong', o); } } else o.wrong = Math.min(0, o.wrong + dt); }
    return false;
  }
}

// ---------- LẶNG YÊN: giữ diều lặng trong gió để sứa tìm đến ----------
export class Still {
  constructor(f, a = 1, n = 3) { this.f = f; this.a = a; this.n = n; this.i = 0; this.p = 0; this.need = 2.7; this.t = 0; this.v = 0; this.scares = 0; this.spots = [[-0.45, 0.62], [0.42, 0.40], [0.0, 0.78]].map(([x, y]) => ({ x: x * f.bx, y: y * f.by })); this.r = 0.30 * f.k * (1 + 0.3 * a); this.lim = 0.42 * f.k * (1 + 0.45 * a); }
  get s() { return this.spots[Math.min(this.i, this.n - 1)]; }
  get score() { return clamp(1 - this.scares * 0.13, 0.2, 1); }
  update(dt, k, ev) {
    this.t += dt; const g = 0.10 * this.f.k * (1 - 0.35 * this.a); k.gx = Math.sin(this.t * 1.1) * g; k.gy = Math.sin(this.t * 0.8 + 1) * g * 0.7; const s = this.s, d = hyp(k.x - s.x, k.y - s.y); if (d > this.r * 0.5) k.magnet(s.x, s.y, 0.6 * this.f.k, 0.2 * this.a);
    this.v += (hyp(k.vx, k.vy) - this.v) * ease(6, dt); this.near = d < this.r; const ok = this.ok = this.near && this.v < this.lim;
    if (ok) this.p += dt / this.need; else if (this.near && this.v > this.lim * 1.8) { if (this.p > 0.2) { this.scares++; ev('scare'); } this.p = Math.max(0, this.p - dt * 0.9 - 0.12); } else this.p = Math.max(0, this.p - dt * 0.25);
    if (this.p >= 1) { this.p = 0; this.i++; ev('came', this.i); if (this.i >= this.n) { k.gx = k.gy = 0; return true; } } return false;
  }
}

// ---------- LÁI THUYỀN: rê ngang, đi qua các vòng sáng ----------
export class Ride {
  constructor(rows, a = 1, opt = {}) { // rows: [giây, [x cột…], x vòng sáng]
    this.a = a; this.half = opt.half ?? 8.5; this.v0 = (opt.v0 ?? 13) * (1 - 0.10 * a); this.v1 = (opt.v1 ?? 13) * (1 - 0.15 * a); this.x = this.vx = this.tx = this.t = this.z = 0; this.strands = 3; this.safe = 1; this.lights = this.total = 0; this.dur = rows[rows.length - 1][0] + 2.2; this.obs = []; this.gates = [];
    for (const [T, xs, g] of rows) { let z = 0; for (let t = 0; t < T; t += 0.02) z += this.speed(t) * 0.02; for (const x of xs) this.obs.push({ x: x * this.half, z, r: 2.35 - 0.45 * a, hit: false, pass: false }); if (g !== undefined && g !== null) { this.gates.push({ x: g * this.half, z, got: 0 }); this.total++; } }
  }
  get score() { return this.lights / Math.max(1, this.total); }
  speed(t) { return this.v0 + this.v1 * smooth(2, 26, t); }
  steer(dx) { this.tx = clamp(this.tx + dx, -this.half, this.half); }
  update(dt, ev) {
    this.t += dt; this.v = this.speed(this.t); this.z += this.v * dt; this.safe = Math.max(0, this.safe - dt); const w = 7.5, nx = this.gates.find(g => !g.got && g.z > this.z); if (nx && nx.z - this.z < 34) this.tx += (nx.x - this.tx) * ease(0.95 * this.a, dt); // vòng sáng kéo nhẹ mũi thuyền
    this.vx += (w * w * (this.tx - this.x) - 2 * 0.95 * w * this.vx) * dt; this.x += this.vx * dt;
    for (const o of this.obs) { const dz = o.z - this.z, g = Math.abs(o.x - this.x); if (!o.pass && dz < 0) { o.pass = true; if (g < o.r + 1.4 && !o.hit) ev('near', o); } if (!o.hit && this.safe <= 0 && Math.abs(dz) < 1.7 && g < o.r + 0.95) { o.hit = true; this.safe = 1.3; this.strands = Math.max(0, this.strands - 1); this.tx = clamp(this.x + Math.sign(this.x - o.x || 1) * 3.4, -this.half, this.half); ev('crash', o, this.strands); } }
    for (const g of this.gates) if (!g.got && g.z < this.z) { g.got = Math.abs(g.x - this.x) < 2.7 * (1 + 0.25 * this.a) ? 1 : -1; if (g.got > 0) this.lights++; ev(g.got > 0 ? 'gate' : 'gatemiss', g); }
    return this.t >= this.dur;
  }
}

// một ngọn lửa cho việc làm xong, ngọn thứ hai khi làm tốt, ngọn thứ ba khi làm thật khéo
export const flames = (score, strands = 3) => 1 + (score >= 0.60 ? 1 : 0) + (score >= 0.82 && strands >= 3 ? 1 : 0);
