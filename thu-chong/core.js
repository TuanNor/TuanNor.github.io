// Luật chơi thuần, không đụng tới hình, tiếng hay trình duyệt, nên máy test chạy được.
// Thời gian T tính bằng giây theo nhạc: T = 0 là phách đầu của vòng 1.
class Sim {
  constructor(cfg) {
    this.c = cfg;
    this.beat = 60 / cfg.bpm;
    this.N = cfg.beatsPerLoop;
    this.loopLen = this.N * this.beat;
    this.DT = 1 / 120;
    this.samples = Math.round(this.loopLen / this.DT);
    this.k = -Math.round(cfg.countInBeats * this.beat / this.DT);   // đếm bước nguyên để không trôi nhịp
    this.T = this.k * this.DT;
    this.state = 'play';             // play | win | lose
    this.p = { x: 180, y: 290, hp: cfg.player.hp, inv: 0, lock: 0, vx: 0, vy: 0, face: -Math.PI / 2 };
    this.boss = { x: 180, y: 180, hp: cfg.boss.hp, phase: 1 };
    this.tracks = cfg.tracks.map(() => null);   // bản thu của từng nhạc cụ
    this.broken = cfg.tracks.map(() => false);
    this.cur = 0;                    // nhạc cụ đang thu
    this.choice = null;              // người chơi tự chọn cho vòng sau
    this.loop = -1;
    this.lastBeat = -cfg.countInBeats - 1;
    this.rec = this.blank();
    this.pending = null;             // cú bấm sớm thuộc về phách đầu vòng sau
    this.bullets = []; this.shots = []; this.shields = []; this.big = null; this.slam = null;
    this.beatHits = {};
    this.events = [];
    this.stat = { on: 0, off: 0, err: [], bestChord: 0, broke: 0, taken: 0 };
    this.input = { x: 0, y: 0 };
  }
  blank() { return { path: new Float32Array(this.samples * 2), hits: Array(this.N).fill(0), weak: [], filled: 0 }; }
  emit(type, o) { this.events.push(Object.assign({ type }, o)); }
  loopT() { const t = this.T - Math.max(0, this.loop) * this.loopLen; return this.loop >= 0 ? Math.max(0, t) : t; }

  // Nhạc cụ sẽ thu ở vòng kế tiếp
  nextTrack() {
    const empty = this.tracks.findIndex((t, i) => !t && i !== this.cur);
    if (empty >= 0 && this.loop < this.c.tracks.length - 1) return empty;
    if (this.choice !== null) return this.choice;
    const br = this.broken.findIndex((b, i) => b && i !== this.cur);
    return br >= 0 ? br : this.cur;
  }
  canChoose() { return this.loop >= this.c.tracks.length - 1; }
  choose(i) {
    if (!this.canChoose() || this.loopLen - this.loopT() < 0.3) return false;
    this.choice = i; return true;
  }

  // Những bản thu sẽ vang lên ở phách tuyệt đối ab (phần âm thanh hỏi trước một chút)
  soundsAt(ab) {
    if (ab < 0) return [];
    const lp = Math.floor(ab / this.N), b = ab % this.N, out = [];
    const next = lp > this.loop && this.state === 'play';
    const nt = next ? this.nextTrack() : this.cur;
    this.c.tracks.forEach((_, i) => {
      const live = this.state === 'play' && i === nt;
      if (live) return;
      const src = next && i === this.cur ? this.rec : this.tracks[i];
      if (!src || (this.broken[i] && !(next && i === this.cur))) return;
      if (src.hits[b]) out.push({ track: i, beat: b, q: src.hits[b] });
    });
    return out;
  }

  press(at = this.T) {
    if (this.state !== 'play' || this.p.lock > 0) return null;
    const ab = Math.round(at / this.beat), err = at - ab * this.beat, w = this.c.window;
    let q = Math.abs(err) <= w.perfect ? 2 : Math.abs(err) <= w.good ? 1 : 0;
    if (ab < 0) {                    // đang tập: chỉ báo đúng hay lệch, không ghi vào băng
      if (q && this.warm === ab) return null;
      if (q) this.warm = ab;
      this.p.lock = 0.12; this.emit('press', { q, err, track: this.cur, ab, warm: true });
      return { q, err };
    }
    const early = ab >= (Math.max(0, this.loop) + 1) * this.N || this.loop < 0;
    const b = ab % this.N;
    if (q && !early && this.rec.hits[b]) q = 0;
    if (q && early && this.pending !== null) q = 0;
    const tr = early && this.loop >= 0 ? this.nextTrack() : this.cur;
    if (q) {
      this.stat.on++; this.stat.err.push(err);
      if (early) this.pending = q; else this.rec.hits[b] = q;
      this.p.lock = 0.12;
    } else {
      this.stat.off++;
      if (this.loop >= 0) this.rec.weak.push(this.loopT());
      this.p.lock = this.c.weakLock;
    }
    this.attack(tr, this.p, q, ab, true);
    this.emit('press', { q, err, track: tr, beat: b, ab });
    return { q, err };
  }

  // Ngay lúc này bấm có trúng không? Hình và nút bấm dựa vào đây để sáng lên
  hitOpen() {
    const ab = Math.round(this.T / this.beat);
    if (this.state !== 'play' || Math.abs(this.T - ab * this.beat) > this.c.window.good) return false;
    if (ab < 0) return this.warm !== ab;
    const early = ab >= (Math.max(0, this.loop) + 1) * this.N || this.loop < 0;
    return early ? this.pending === null : !this.rec.hits[ab % this.N];
  }

  attack(i, who, q, ab, mine) {
    const t = this.c.tracks[i], b = this.boss;
    const f = q === 2 ? this.c.perfectFactor : q === 1 ? 1 : this.c.weakFactor;
    const d = Math.hypot(who.x - b.x, who.y - b.y), hit = d <= t.range;
    this.emit('attack', { track: i, x: who.x, y: who.y, q, mine, hit });
    if (t.shieldR && q) this.shields.push({ x: who.x, y: who.y, r: t.shieldR, t: t.shieldTime, i });
    if (t.heal && q) {
      this.p.hp = Math.min(this.c.player.hp, this.p.hp + t.heal);
    }
    if (!hit) return;
    let dmg = t.dmg * f;
    if (q) {
      const n = (this.beatHits[ab] = (this.beatHits[ab] || 0) + 1);
      if (n > 1) dmg += this.c.chordBonus;
      if (n > this.stat.bestChord) this.stat.bestChord = n;
      if (n >= 3) this.emit('chord', { n });
    }
    if (t.range > 900) this.shots.push({ x: who.x, y: who.y, i, dmg, t: 0 });
    else this.hurtBoss(dmg, i);
  }
  hurtBoss(d, i) {
    if (this.state !== 'play') return;
    this.boss.hp -= d;
    this.emit('bossHit', { d, track: i });
    if (this.boss.hp <= 0) { this.boss.hp = 0; this.win(); }
  }
  hurtPlayer(d) {
    if (this.p.inv > 0 || this.state !== 'play') return;
    this.p.hp -= d; this.p.inv = this.c.player.invul; this.stat.taken += d;
    this.emit('playerHit', { d });
    if (this.p.hp <= 0) { this.p.hp = 0; this.state = 'lose'; this.emit('lose', {}); }
  }
  win() {
    // Giữ phần vừa thu; phách chưa kịp đánh thì lấy từ bản cũ
    const old = this.tracks[this.cur], b0 = Math.floor(this.loopT() / this.beat) + 1, s0 = this.rec.filled;
    for (let b = b0; b < this.N; b++) if (!this.rec.hits[b]) this.rec.hits[b] = old ? old.hits[b] : 0;
    for (let s = s0; s < this.samples; s++) {
      this.rec.path[s * 2] = old ? old.path[s * 2] : this.p.x;
      this.rec.path[s * 2 + 1] = old ? old.path[s * 2 + 1] : this.p.y;
    }
    this.tracks[this.cur] = this.rec;
    this.broken = this.broken.map(() => false);
    this.bullets = []; this.big = null; this.slam = null;
    this.state = 'win'; this.stat.time = this.T; this.stat.loops = this.loop + 1;
    this.emit('win', {});
  }

  ghosts() {
    const s = Math.min(this.samples - 1, Math.max(0, Math.floor(this.loopT() / this.DT)));
    const out = [];
    this.tracks.forEach((t, i) => {
      if (!t || this.broken[i] || (this.state === 'play' && i === this.cur)) return;
      out.push({ i, x: t.path[s * 2], y: t.path[s * 2 + 1], s, t });
    });
    return out;
  }
  bossPos(lb) {
    if (this.boss.phase === 1) return [180, 180];
    const P = this.c.boss.path, bar = Math.floor(lb / 4) % 4, k = Math.min(1, (lb % 4) / 1);
    const a = P[(bar + 3) % 4], b = P[bar], e = k * k * (3 - 2 * k);
    return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
  }

  startLoop(n) {
    const from = n > 0 && this.state === 'play' ? this.cur : -1;
    if (n > 0 && this.state === 'play') {
      const nt = this.nextTrack();
      this.tracks[this.cur] = this.rec; this.broken[this.cur] = false;
      this.cur = nt; this.broken[nt] = false; this.choice = null;
      if (this.boss.phase === 1 && this.boss.hp < this.c.boss.hp * this.c.boss.phase2At) {
        this.boss.phase = 2; this.emit('phase2', {});
      }
      this.rec = this.blank();
    }
    this.loop = n;
    if (this.pending !== null && this.state === 'play') { this.rec.hits[0] = this.pending; }
    this.pending = null;
    this.emit('loop', { n, track: this.cur, from });
  }

  onBeat(ab) {
    if (ab < 0) { this.emit('count', { n: -ab }); return; }
    const b = ab % this.N, B = this.c.boss, bo = this.boss;
    if (b === 0) this.startLoop(ab / this.N);
    this.emit('beat', { b, ab });
    delete this.beatHits[ab - 3];
    for (const g of this.ghosts()) if (g.t.hits[b]) this.attack(g.i, g, g.t.hits[b], ab, false);
    if (this.state !== 'play') return;
    const L = this.loop, inBar = b % 4, bar = b >> 2;
    // Đòn boss luôn rơi đúng phách
    if (inBar === 0 && (L > 0 || bar > 1)) {
      const n = Math.min(12, 5 + L), off = bar * 0.35; this.emit('ring', {});
      for (let k = 0; k < n; k++) this.fire(off + k * Math.PI * 2 / n);
    }
    if (inBar === 2 && b !== B.slamBeat && (L > 0 || bar > 0)) {
      const a = Math.atan2(this.p.y - bo.y, this.p.x - bo.x), m = L < 2 ? 0 : 1; this.emit('aim', {});
      for (let k = -m; k <= m; k++) this.fire(a + k * 0.3);
    }
    if (L > 0 && b === B.slamBeat - B.slamWarn) this.slam = { t: B.slamWarn * this.beat, max: B.slamWarn * this.beat };
    const often = bo.phase === 2 || L % 2 === 0;
    if (L >= B.bigFromLoop && often && b === B.bigWarnBeat) {
      const g = this.ghosts(); if (g.length) this.big = { target: g[L % g.length].i, warn: true, x: bo.x, y: bo.y };
      if (this.big) this.emit('bigWarn', { track: this.big.target });
    }
    if (this.big && this.big.warn && b === B.bigFireBeat) { this.big.warn = false; this.big.x = bo.x; this.big.y = bo.y; this.emit('bigFire', {}); }
  }
  fire(a) {
    const B = this.c.boss, r = B.r * 0.8;
    this.bullets.push({ x: this.boss.x + Math.cos(a) * r, y: this.boss.y + Math.sin(a) * r, vx: Math.cos(a) * B.bulletSpeed, vy: Math.sin(a) * B.bulletSpeed });
  }

  advance(to) { let n = 0; while (this.T + this.DT <= to && n++ < 400) this.step(); }
  step() {
    const dt = this.DT, c = this.c, p = this.p, B = c.boss;
    if (this.state === 'lose') { this.T = ++this.k * dt; return; }
    this.T = ++this.k * dt;
    const bi = Math.floor(this.T / this.beat + 1e-6);
    if (bi > this.lastBeat) { this.lastBeat = bi; this.onBeat(bi); }
    // người chơi
    p.lock = Math.max(0, p.lock - dt); p.inv = Math.max(0, p.inv - dt);
    if (this.state === 'play') {
      let { x, y } = this.input; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
      // vận tốc bắt theo tay thay vì bật tắt, nên đi và dừng đều mềm
      const P = c.player, r = 1 - Math.exp(-dt * (m > 0.05 ? P.accel : P.brake)); p.vx += (x * P.speed - p.vx) * r; p.vy += (y * P.speed - p.vy) * r;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (m > 0.1) p.face = Math.atan2(y, x);
      const dx = p.x - 180, dy = p.y - 180, d = Math.hypot(dx, dy), R = c.arenaR - c.player.r;
      if (d > R) { p.x = 180 + dx / d * R; p.y = 180 + dy / d * R; }
      if (this.loop >= 0) {
        const s = Math.min(this.samples - 1, Math.floor(this.loopT() / dt));
        for (let k = this.rec.filled; k <= s; k++) { this.rec.path[k * 2] = p.x; this.rec.path[k * 2 + 1] = p.y; }
        this.rec.filled = Math.max(this.rec.filled, s + 1);
      }
    }
    // boss
    if (this.loop >= 0) { const q = this.bossPos(this.loopT() / this.beat); this.boss.x = q[0]; this.boss.y = q[1]; }
    const gs = this.ghosts();
    if (this.state === 'play') for (const g of gs) for (const w of g.t.weak) {
      const lt = this.loopT(); if (w <= lt && w > lt - dt) this.attack(g.i, g, 0, 0, false);
    }
    // khiên bám theo người tạo ra nó
    for (const s of this.shields) {
      s.t -= dt;
      const o = s.i === this.cur && this.state === 'play' ? p : gs.find(g => g.i === s.i);
      if (o) { s.x = o.x; s.y = o.y; }
    }
    this.shields = this.shields.filter(s => s.t > 0);
    const shielded = o => this.shields.some(s => Math.hypot(s.x - o.x, s.y - o.y) < s.r);
    // đạn phe mình
    for (const s of this.shots) {
      const dx = this.boss.x - s.x, dy = this.boss.y - s.y, d = Math.hypot(dx, dy), v = 620 * dt;
      if (d < v + 14 || this.state !== 'play') { s.done = true; if (this.state === 'play') this.hurtBoss(s.dmg, s.i); }
      else { s.x += dx / d * v; s.y += dy / d * v; }
    }
    this.shots = this.shots.filter(s => !s.done);
    if (this.state !== 'play') return;
    // đạn boss
    for (const b of this.bullets) {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (Math.hypot(b.x - 180, b.y - 180) > c.arenaR + 6) b.done = true;
      else if (shielded(b)) { b.done = true; this.emit('block', { x: b.x, y: b.y }); }
      else if (p.inv <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < B.bulletR + p_r(c)) { b.done = true; this.hurtPlayer(B.bulletDmg); }
    }
    this.bullets = this.bullets.filter(b => !b.done);
    if (this.slam) {
      this.slam.t -= dt;
      if (this.slam.t <= 0) {
        if (Math.hypot(p.x - this.boss.x, p.y - this.boss.y) < B.slamR) this.hurtPlayer(B.slamDmg);
        this.emit('slam', { x: this.boss.x, y: this.boss.y }); this.slam = null;
      }
    }
    // đòn phá băng: bám theo một bản thu, chặn được bằng khiên hoặc bằng thân mình
    const G = this.big;
    if (G && !G.warn) {
      const g = gs.find(o => o.i === G.target);
      if (!g) { this.big = null; return; }
      const dx = g.x - G.x, dy = g.y - G.y, d = Math.hypot(dx, dy), v = B.bigSpeed * dt;
      if (shielded(G)) { this.emit('saved', { x: G.x, y: G.y, by: 'khien' }); this.big = null; return; }
      if (Math.hypot(p.x - G.x, p.y - G.y) < B.bigR + p_r(c)) { this.emit('saved', { x: G.x, y: G.y, by: 'than' }); this.big = null; this.hurtPlayer(B.bigDmg); return; }
      if (d < v + 8) { this.broken[g.i] = true; this.stat.broke++; this.emit('broken', { track: g.i, x: g.x, y: g.y }); this.big = null; }
      else { G.x += dx / d * v; G.y += dy / d * v; }
    }
  }
}
function p_r(c) { return c.player.r * 0.6; }   // vùng trúng đòn nhỏ hơn hình vẽ cho đỡ oan
if (typeof module !== 'undefined') module.exports = Sim;
