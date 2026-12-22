// Sân khấu, hiệu ứng và máy quay. Nền tĩnh vẽ sẵn một lần, mỗi khung hình chỉ vẽ thứ chuyển động.
class View {
  constructor(cv, cfg) {
    this.cv = cv; this.g = cv.getContext('2d'); this.cfg = cfg;
    this.calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    this.cx = .5; this.reset(); this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(cv.parentElement); this.fit();
  }
  reset() {
    this.fx = []; this.pt = []; this.act = {}; this.side = {}; this.sc = {}; this.run = {}; this.born = {};
    this.shake = this.punch = this.pop = this.pump = this.land = this.hurt = this.ray = this.rayN = this.dust = 0; this.dead = -1; this.boom = false;
  }
  fit() {
    const r = this.cv.parentElement.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (!r.width || !r.height) return;
    this.w = r.width; this.h = r.height; this.d = d; this.cv.width = Math.round(r.width * d); this.cv.height = Math.round(r.height * d);
    this.s = Math.min(r.width / 364, r.height / 372); this.k = d * this.s; this.makeStage();
  }
  shift(x) { if (x !== this.cx) { this.cx = x; this.fit(); } }   // dời sân sang bên để nhường chỗ cho chữ
  layer(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }

  makeStage() {
    const W = this.cv.width, H = this.cv.height, k = this.k, R = this.cfg.arenaR, cx = this.cx * W, g = (this.bg = this.layer(W, H)).getContext('2d');
    g.fillStyle = '#0e4744'; g.fillRect(0, 0, W, H); g.translate(cx, H / 2);
    // tia poster toả ra từ sân
    const far = Math.hypot(W, H); g.fillStyle = '#114f4b';
    for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * far, Math.sin(a) * far); g.lineTo(Math.cos(a + .157) * far, Math.sin(a + .157) * far); g.fill(); }
    g.scale(k, k);
    // chồng loa hai bên khi màn hình rộng
    const half = Math.max(cx, W - cx) / k;
    if (half > 250) for (const s of [-1, 1]) for (let q = 0; q < 3; q++) {
      const x = s * (238 + q * 84); if (Math.abs(x) - 40 > half) continue;
      for (let i = 0; i < 3 - q; i++) {
        const y = 186 - i * 90; g.fillStyle = '#0a3432'; g.fillRect(x - 38, y - 87, 76, 87); g.fillStyle = '#0d403d'; g.fillRect(x - 34, y - 83, 68, 79);
        g.fillStyle = '#0a3432'; Ve.dot(g, x, y - 33, 25); Ve.dot(g, x, y - 70, 8); g.fillStyle = '#15605a'; Ve.dot(g, x, y - 33, 18); g.fillStyle = '#0a3432'; Ve.dot(g, x, y - 33, 7);
      }
    }
    // cuộn băng: bóng đổ, vành, băng quấn nhiều vòng
    g.fillStyle = '#072a28'; Ve.dot(g, 0, 11, R + 12); g.fillStyle = '#e6d2a5'; Ve.dot(g, 0, 0, R + 11); g.fillStyle = '#b99d6a'; Ve.dot(g, 0, 1.5, R + 8.6); g.fillStyle = '#134f4b'; Ve.dot(g, 0, 0, R + 7.5);
    g.fillStyle = '#1d746c'; Ve.dot(g, 0, 0, R - 2);
    for (let r = R - 5; r > 48; r -= 4) { g.strokeStyle = (r / 4 | 0) % 3 ? 'rgba(9,48,46,.17)' : 'rgba(9,48,46,.34)'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
    for (const [w0, w1] of [[.34, .34], [.12, .16]]) { g.fillStyle = 'rgba(190,240,220,.07)'; for (const a of [-1.05, 2.09]) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R - 2, a - w0, a + w1); g.fill(); } }
    // lõi quay
    const q = (this.hub = this.layer(112 * k, 112 * k)).getContext('2d'); q.scale(k, k); q.translate(56, 56);
    q.fillStyle = '#0c3b38'; Ve.dot(q, 0, 0, 54); q.fillStyle = '#e6d2a5'; Ve.dot(q, 0, 0, 50);
    q.fillStyle = '#134f4b'; for (let i = 0; i < 3; i++) { const a = i * 2.0944; q.beginPath(); q.arc(0, 0, 42, a, a + 1.4); q.arc(0, 0, 20, a + 1.25, a + .15, true); q.closePath(); q.fill(); }
    q.fillStyle = '#e2392b'; Ve.dot(q, 0, 0, 12); q.fillStyle = '#e6d2a5'; Ve.dot(q, 0, 0, 6);
    const v = (this.vig = this.layer(160, 160)).getContext('2d'), gr = v.createRadialGradient(80, 80, 46, 80, 80, 112);
    gr.addColorStop(0, 'rgba(226,57,43,0)'); gr.addColorStop(1, 'rgba(226,57,43,.85)'); v.fillStyle = gr; v.fillRect(0, 0, 160, 160);
  }

  // ---- hạt và hiệu ứng ----
  add(o) { o.t0 = o.t = o.t || .4; this.fx.push(o); }
  spray(n, x, y, o) {
    if (this.calm) n = Math.ceil(n / 3);
    for (let i = 0; i < n && this.pt.length < 220; i++) {
      const a = (o.a || 0) + (Math.random() - .5) * (o.fan === undefined ? 6.283 : o.fan), v = o.v * (.35 + Math.random() * .75), t = o.t * (.6 + Math.random() * .6);
      this.pt.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g || 0, dr: o.dr || 3, t, t0: t, c: Array.isArray(o.c) ? o.c[Math.random() * o.c.length | 0] : o.c, k: o.k || 'dot', r: (o.r || 3) * (.6 + Math.random() * .7), q: Math.random() * 6, vq: (Math.random() - .5) * 14 });
    }
  }
  text(s, x, y, c, size = 15) { this.add({ k: 'txt', s, x, y, c, size, t: .7 }); }
  ev(e, sim) {
    const T = this.cfg.tracks, b = sim.boss, W = L();
    if (e.type === 'attack') {
      const t = T[e.track], key = e.mine ? 'me' : e.track, a = Math.atan2(b.y - e.y, b.x - e.x), c = t.color;
      this.act[key] = 0; this.side[key] = !this.side[key];
      if (sim.state === 'win' && !sim.demo) { this.spray(2, e.x + (b.x > e.x ? 12 : -12), e.y - 22, { c: [c, CREAM], a: -1.57, fan: 1.4, v: 70, t: 1, k: 'note', r: 5.5, dr: 1.2 }); return; }   // boss đã đổ: chỉ còn chơi nhạc
      if (!e.q) { this.spray(4, e.x, e.y - 6, { c: '#a9cfc6', v: 50, t: .3, r: 3 }); return; }
      if (t.id === 'trong') {
        this.add({ k: 'slash', x: e.x, y: e.y - 4, a, r: 50, c, t: .24, flip: this.side[key] ? 1 : -1, al: e.mine ? 1 : .75 });
        if (e.hit) { const hx = b.x - Math.cos(a) * 26, hy = b.y - Math.sin(a) * 22; this.add({ k: 'burst', x: hx, y: hy, c, r: e.q === 2 ? 25 : 18, t: .2 }); this.spray(e.mine ? 7 : 4, hx, hy, { c: [c, CREAM, '#ead4a8'], a: a + Math.PI, fan: 2, v: 210, t: .35, k: 'rect', r: 3 }); }
      }
      if (t.id === 'guitar') this.add({ k: 'string', x: e.x + Math.cos(a) * 12, y: e.y - 6, c, t: .32 });
      if (t.id === 'bass') this.add({ k: 'wave', x: e.x, y: e.y, c, r: 50, t: .4, al: e.mine ? .9 : .45 });
      if (t.id === 'sao') { this.spray(4, e.x + (b.x > e.x ? 16 : -16), e.y - 24, { c: [c, CREAM], a: -1.57, fan: 1.6, v: 60, t: .8, k: 'note', r: 5, dr: 1.5 }); this.add({ k: 'heal', x0: e.x, y0: e.y - 20, t: .45, c }); }
      if (e.mine && !e.hit) this.text(W.far, e.x, e.y - 34, CREAM, 13);
    }
    if (e.type === 'press') {
      const p = sim.p, c = e.q ? T[e.track].color : '#a9cfc6';
      if (e.warm) { this.act.me = 0; this.side.me = !this.side.me; }
      this.text(e.q === 2 ? W.perfect : e.q ? (e.err > 0 ? W.sLate : W.sEarly) : W.off, p.x, p.y - 44, c, e.q === 2 ? 19 : 14);
      if (e.q) this.add({ k: 'tick', x: p.x, y: p.y, c: e.q === 2 ? CREAM : c, r: e.q === 2 ? 17 : 9, t: .26 });
    }
    if (e.type === 'bossHit') { this.pop = Math.min(1, this.pop + (e.d > 8 ? 1 : .6)); if (T[e.track].id === 'guitar') this.add({ k: 'burst', x: b.x + (Math.random() - .5) * 26, y: b.y + (Math.random() - .5) * 30, c: T[2].color, r: 13, t: .16 }); }
    if (e.type === 'chord' && (sim.state === 'play' || sim.demo)) {
      this.fx = this.fx.filter(f => f.k !== 'chord'); this.add({ k: 'chord', n: e.n, x: b.x, y: b.y, t: .55 }); this.ray = 1; this.rayN = e.n; this.punch = Math.max(this.punch, e.n === 4 ? 1 : .55);
      if (e.n === 4) this.spray(10, b.x, b.y, { c: T.map(t => t.color), v: 250, t: .5, k: 'rect', r: 4 });
    }
    if (e.type === 'ring') { this.pump = 1; this.add({ k: 'ring', x: b.x, y: b.y + 12, r: 46, c: '#ffd27a', t: .25, w: 5 }); }
    if (e.type === 'aim') this.pump = Math.max(this.pump, .6);
    if (e.type === 'playerHit') { this.shake = 8; this.hurt = 1; this.spray(9, sim.p.x, sim.p.y, { c: [RED, CREAM], v: 170, t: .4, k: 'rect', r: 3 }); }
    if (e.type === 'slam') {
      const R = this.cfg.boss.slamR; this.shake = 12; this.land = 1; this.punch = 1;
      this.add({ k: 'ring', x: e.x, y: e.y + 10, r: R + 8, c: RED, t: .4, w: 14 }); this.add({ k: 'ring', x: e.x, y: e.y + 10, r: R - 14, c: CREAM, t: .3, w: 6 });
      for (let i = 0; i < 14; i++) { const a = i * .449; this.spray(1, e.x + Math.cos(a) * 40, e.y + 30 + Math.sin(a) * 14, { c: ['#cfe6dc', '#a9cfc6'], a, fan: .3, v: 190, t: .55, r: 7, dr: 5 }); }
    }
    if (e.type === 'block') { this.add({ k: 'burst', x: e.x, y: e.y, c: T[1].color, r: 12, t: .18 }); this.spray(3, e.x, e.y, { c: CREAM, v: 120, t: .25, r: 2 }); }
    if (e.type === 'saved') { this.text(W.saved, e.x, e.y - 18, CREAM, 19); this.add({ k: 'burst', x: e.x, y: e.y, c: CREAM, r: 34, t: .28 }); this.add({ k: 'ring', x: e.x, y: e.y, r: 54, c: '#f7c948', t: .4, w: 6 }); this.spray(12, e.x, e.y, { c: ['#e2392b', CREAM], v: 230, t: .5, k: 'rect', r: 4 }); this.shake = 6; }
    if (e.type === 'broken') { const c = T[e.track].color; this.shake = 10; this.text(W.broke, e.x, e.y - 24, c, 19); this.add({ k: 'burst', x: e.x, y: e.y, c, r: 34, t: .26 }); this.spray(14, e.x, e.y - 6, { c: [c, mixHex(c, '#ffffff', .5), MAROON], v: 190, t: 1, k: 'tape', r: 9, g: 160, up: 60 }); }
    if (e.type === 'loop' && e.n > 0) sim.ghosts().forEach(o => { if (e.from === o.i) this.born[o.i] = { t: .5 }; });
    if (e.type === 'bigFire') { this.shake = 5; this.pump = 1; }
    if (e.type === 'phase2') { this.shake = 10; this.punch = 1; this.pop = 1; this.spray(16, b.x, b.y - 20, { c: ['#ead4a8', '#a63325', MAROON], v: 200, t: .8, k: 'rect', r: 6, g: 260, up: 70 }); }
    if (e.type === 'win') { this.dead = 0; this.dx = b.x; this.dy = b.y; }
  }

  draw(sim, dt, ahead = 0) {
    if (!this.bg) return;
    const g = this.g, T = this.cfg.tracks, bt = sim.T / sim.beat, ph = bt - Math.floor(bt), pulse = Math.pow(1 - ph, 3), calm = this.calm, dec = r => Math.exp(-dt * r);
    this.shake *= dec(11); this.punch *= dec(8); this.pop *= dec(11); this.pump *= dec(6); this.land *= dec(9); this.hurt *= dec(4.5); this.ray *= dec(4);
    const z = calm ? 1 : 1 + this.punch * .022, q = calm ? 0 : this.shake, ox = Math.sin(sim.T * 57) * q, oy = Math.cos(sim.T * 74) * q * .8, X = this.cv.width / 2, Y = this.cv.height / 2, k = this.k * z;
    g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0e4744'; g.fillRect(0, 0, X * 2, Y * 2);
    g.setTransform(z, 0, 0, z, X - X * z + ox * this.k, Y - Y * z + oy * this.k); g.drawImage(this.bg, 0, 0);
    g.setTransform(k, 0, 0, k, X + (this.cx * 2 - 1) * X * z + (ox - 180) * k, Y + (oy - 180) * k);
    this.floor(sim, pulse);

    const gs = sim.ghosts(), b = sim.boss, demo = sim.demo, p = { x: sim.p.x + (sim.p.vx || 0) * ahead, y: sim.p.y + (sim.p.vy || 0) * ahead };
    if (sim.slam) this.slamArea(sim);
    for (const o of gs) this.trail(o, T[o.i].color);
    if (sim.big && sim.big.warn) this.field(sim, gs, pulse);
    for (const s of sim.shields) this.shield(s, sim.T);
    if (sim.state === 'play') this.target(sim, p, ph);

    // nhân vật xếp theo chiều sâu, người chơi luôn ở trên cùng
    const list = gs.map(o => ({ y: o.y, f: () => this.ghost(sim, o, dt, pulse) }));
    if (sim.state !== 'win' || demo || this.dead < 1) list.push({ y: b.y + 26, f: () => this.drawBoss(sim, p, dt, pulse, bt) });
    list.sort((m, n) => m.y - n.y).forEach(o => o.f());
    if (sim.state !== 'win') {
      const run = Math.min(1, Math.hypot(sim.p.vx || 0, sim.p.vy || 0) / 90);
      if (!(sim.p.inv > 0 && Math.floor(sim.T * 18) % 2)) this.musician('me', sim, p.x, p.y, sim.cur, Pal['me' + sim.cur], 1, run > .15 ? run : 0, sim.p.vx || 0, ph > .55 ? Math.pow((ph - .55) / .45, 1.5) : 0, dt, pulse, true);
      this.dust -= dt; if (run > .5 && this.dust < 0) { this.dust = .12; this.spray(1, p.x, p.y + 22, { c: '#5da79a', v: 18, t: .4, r: 4, up: 8 }); }
    }
    for (const s of sim.shots) {
      g.save(); g.translate(s.x, s.y); g.rotate(Math.atan2(b.y - s.y, b.x - s.x)); g.fillStyle = T[s.i].color; g.globalAlpha = .45; g.beginPath(); g.moveTo(0, -4); g.lineTo(-34, 0); g.lineTo(0, 4); g.fill();
      g.globalAlpha = 1; g.fillStyle = CREAM; g.beginPath(); g.moveTo(9, 0); g.quadraticCurveTo(-2, -8, -6, -4); g.quadraticCurveTo(-8, 0, -6, 4); g.quadraticCurveTo(-2, 8, 9, 0); g.fill(); g.restore();
    }
    for (const u of sim.bullets) this.bullet(u);
    if (sim.big && !sim.big.warn) { const m = sim.big; g.save(); g.translate(m.x, m.y); g.fillStyle = 'rgba(226,57,43,.25)'; Ve.dot(g, 0, 0, 19 + pulse * 4); g.rotate(sim.T * 11); Ve.namCham(g, 8, 6.5); g.restore(); if (Math.random() < dt * 40) this.spray(1, m.x, m.y, { c: '#ffd27a', v: 40, t: .3, r: 2.5 }); }
    this.particles(dt); this.effects(sim, dt, p);
    if (this.dead >= 0 && !demo) this.death(dt);
    for (const i in this.act) this.act[i] += dt;
    const low = sim.state === 'play' && sim.p.hp < 30;
    if (this.hurt > .03 || low) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.min(1, Math.max(this.hurt * .8, low ? .22 + pulse * .2 : 0)); g.drawImage(this.vig, 0, 0, X * 2, Y * 2); g.globalAlpha = 1; }
  }

  floor(sim, pulse) {
    const g = this.g, R = this.cfg.arenaR, f = sim.loop < 0 ? 0 : sim.loopT() / sim.loopLen, a0 = -Math.PI / 2, a = a0 + f * Math.PI * 2, c = this.cfg.tracks[sim.cur].color;
    g.save(); g.translate(180, 180); g.rotate(sim.loop < 0 ? 0 : f * 6.2832); g.globalAlpha = .5; g.drawImage(this.hub, -56, -56, 112, 112); g.restore(); g.globalAlpha = 1;
    // hòa âm: tia màu bật ra từ boss
    if (this.ray > .04) {
      const n = 16, b = sim.boss; g.save(); g.beginPath(); g.arc(180, 180, R - 2, 0, 7); g.clip(); g.globalAlpha = Math.min(.7, this.ray * (this.rayN === 4 ? .42 : .26));
      for (let i = 0; i < n; i++) { const q = i * 6.2832 / n + sim.loop * .3; g.fillStyle = this.cfg.tracks[i % this.rayN].color; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + Math.cos(q) * 340, b.y + Math.sin(q) * 340); g.lineTo(b.x + Math.cos(q + .2) * 340, b.y + Math.sin(q + .2) * 340); g.fill(); } g.restore();
    }
    g.fillStyle = 'rgba(255,243,220,.055)'; g.beginPath(); g.moveTo(180, 180); g.arc(180, 180, R - 2, a0, a); g.fill();
    const on = sim.loop < 0 ? -1 : Math.floor(f * 16);
    for (let i = 0; i < 16; i++) {
      const t = a0 + i / 16 * 6.2832, x = 180 + Math.cos(t) * (R + 3), y = 180 + Math.sin(t) * (R + 3), big = i % 4 === 0, u = i === on ? pulse * 2.5 : 0;
      g.fillStyle = '#0a3432'; Ve.dot(g, x, y, (big ? 6.5 : 4.6) + u); g.fillStyle = sim.rec.hits[i] ? c : i <= on ? CREAM : '#3b8a80'; Ve.dot(g, x, y, (big ? 4.6 : 2.9) + u);
    }
    g.save(); g.translate(180, 180); g.rotate(a); g.strokeStyle = CREAM; g.globalAlpha = .28 + pulse * .3; g.lineWidth = 2; g.beginPath(); g.moveTo(52, 0); g.lineTo(R - 4, 0); g.stroke(); g.globalAlpha = 1; g.fillStyle = CREAM; g.beginPath(); g.moveTo(R - 5, 0); g.lineTo(R - 14, -5); g.lineTo(R - 14, 5); g.fill(); g.restore();
  }
  // Vạch đích đứng yên quanh người; vòng màu khép vào chạm đích là đúng phách
  target(sim, p, ph) {
    const g = this.g, t = this.cfg.tracks[sim.cur], c = t.color, R = 30;
    if (t.range < 900) { const b = sim.boss; g.strokeStyle = c; g.globalAlpha = .55; g.lineWidth = 2; g.lineCap = 'butt'; g.setLineDash([7, 8]); g.lineDashOffset = -sim.T * 14; g.beginPath(); g.arc(b.x, b.y, t.range, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    if (sim.hitOpen()) { g.fillStyle = CREAM; g.globalAlpha = .92; Ve.dot(g, p.x, p.y, R + 4); g.globalAlpha = 1; }
    g.strokeStyle = '#0a3432'; g.lineWidth = 7; g.beginPath(); g.arc(p.x, p.y, R, 0, 7); g.stroke(); g.strokeStyle = CREAM; g.lineWidth = 3.4; g.stroke();
    g.strokeStyle = c; g.lineWidth = 4 + ph * 2.5; g.globalAlpha = .25 + ph * .75; g.beginPath(); g.arc(p.x, p.y, R + (1 - ph) * 50, 0, 7); g.stroke(); g.globalAlpha = 1;
  }
  slamArea(sim) {
    const g = this.g, R = this.cfg.boss.slamR, b = sim.boss, d = R * 6.2832 / 24;
    g.fillStyle = 'rgba(226,57,43,.2)'; Ve.dot(g, b.x, b.y, R); g.fillStyle = 'rgba(226,57,43,.38)'; Ve.dot(g, b.x, b.y, R * (1 - sim.slam.t / sim.slam.max));
    g.save(); g.translate(b.x, b.y); g.rotate(sim.T * .8); g.strokeStyle = '#ff6a52'; g.lineWidth = 6; g.lineCap = 'butt'; g.setLineDash([d, d]); g.lineDashOffset = 0; g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.stroke(); g.restore();
  }
  // đường sức từ nối nam châm với bản thu bị nhắm
  field(sim, gs, pulse) {
    const o = gs.find(q => q.i === sim.big.target), g = this.g; if (!o) return;
    const x0 = sim.boss.x - 1, y0 = sim.boss.y - 62, mx = (x0 + o.x) / 2, my = (y0 + o.y) / 2, dx = o.x - x0, dy = o.y - y0, d = Math.hypot(dx, dy) || 1; g.lineCap = 'round'; g.setLineDash([9, 9]); g.lineDashOffset = -sim.T * 90;
    for (let i = -2; i <= 2; i++) { g.strokeStyle = i ? '#ff8a6a' : '#ffd27a'; g.lineWidth = i ? 2 : 3.4; g.globalAlpha = .45 + .4 * Math.abs(Math.sin(sim.T * 9 + i)); g.beginPath(); g.moveTo(x0 + i * 6, y0); g.quadraticCurveTo(mx - dy / d * i * 30, my + dx / d * i * 30, o.x, o.y); g.stroke(); }
    g.setLineDash([]); g.globalAlpha = 1; g.strokeStyle = RED; g.lineWidth = 4; for (let i = 0; i < 4; i++) { const a = i * 1.5708 + sim.T * 2; g.beginPath(); g.arc(o.x, o.y, 27 + pulse * 6, a, a + .8); g.stroke(); }
  }
  shield(s, T) {
    const g = this.g, al = Math.min(1, s.t * 5); g.fillStyle = '#f7c948';
    for (const [r, o] of [[s.r, .3], [s.r * .7, .22]]) { g.globalAlpha = al * o; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i * .1309, w = r + Math.sin(a * 6 + T * 16) * 2.6; g.lineTo(s.x + Math.cos(a) * w, s.y + Math.sin(a) * w); } g.fill(); } g.globalAlpha = 1;
  }
  bullet(u) {
    const g = this.g, r = this.cfg.boss.bulletR, v = Math.hypot(u.vx, u.vy), nx = u.vx / v, ny = u.vy / v;
    g.fillStyle = 'rgba(255,210,122,.4)'; g.beginPath(); g.moveTo(u.x - ny * r, u.y + nx * r); g.lineTo(u.x - nx * 19, u.y - ny * 19); g.lineTo(u.x + ny * r, u.y - nx * r); g.fill();
    g.fillStyle = MAROON; Ve.dot(g, u.x, u.y, r + 2.8); g.fillStyle = '#ffd27a'; Ve.dot(g, u.x, u.y, r + .4); g.fillStyle = '#fffaf0'; Ve.dot(g, u.x - 1, u.y - 1, r * .55);
  }
  trail(o, c) {
    const g = this.g, s0 = Math.max(0, o.s - 80), P = o.t.path; if (o.s - s0 < 6) return;
    g.strokeStyle = c; g.lineCap = g.lineJoin = 'round';
    for (const [w, al, f] of [[7, .16, 0], [4, .3, .5]]) { g.lineWidth = w; g.globalAlpha = al; g.beginPath(); for (let s = Math.floor(s0 + (o.s - s0) * f); s <= o.s; s += 4) g.lineTo(P[s * 2], P[s * 2 + 1] + 20); g.stroke(); } g.globalAlpha = 1;
  }
  ghost(sim, o, dt, pulse) {
    const g = this.g, c = this.cfg.tracks[o.i].color, P = o.t.path, a = Math.max(0, o.s - 5), vx = (P[o.s * 2] - P[a * 2]) * 24, v = Math.hypot(vx, (P[o.s * 2 + 1] - P[a * 2 + 1]) * 24);
    const lb = sim.loopT() / sim.beat, nx = Math.ceil(lb + 1e-6), w = o.t.hits[nx % 16] && nx - lb < .34 ? 1 - (nx - lb) / .34 : 0, f = this.act[o.i] === undefined ? 0 : Math.max(0, 1 - this.act[o.i] * 4), win = sim.state === 'win', B = this.born[o.i];
    let al = win ? 1 : .6 + f * .4;
    // bản thu hiện ra như được in từ dải băng
    if (B && B.t > 0) {
      B.t -= dt; const q = Math.max(0, B.t / .5); al *= 1 - q * .8; g.globalAlpha = q * .9; g.fillStyle = c; g.fillRect(o.x - 13 * q, o.y - 170, 26 * q, 190); g.fillStyle = CREAM; g.fillRect(o.x - 5 * q, o.y - 170, 10 * q, 190); g.globalAlpha = 1;
      if (!B.p) { B.p = 1; this.spray(10, o.x, o.y + 10, { c: [c, CREAM], v: 130, t: .5, k: 'rect', r: 3, up: 40 }); this.add({ k: 'ring', x: o.x, y: o.y + 18, r: 42, c, t: .45, w: 5 }); }
    }
    this.musician(o.i, sim, o.x, o.y, o.i, Pal[(win ? 'me' : 'ma') + o.i], al, v > 14 ? Math.min(1, v / 90) : 0, vx, Math.pow(w, 1.5), dt, pulse, win);
  }
  musician(key, sim, x, y, i, pal, al, run, vx, w, dt, pulse, me) {
    const R = this.run[key] || (this.run[key] = { r: 0, s: 0, d: 1 }), age = this.act[key] === undefined ? 9 : this.act[key], st = age < .035 ? .4 + age / .035 * .6 : age < .32 ? Math.pow(1 - (age - .035) / .285, 2) : 0;
    const dx = sim.boss.x - x; if (Math.abs(dx) > 8) R.d = Math.sign(dx); const dir = R.d; R.r += (run - R.r) * Math.min(1, dt * 14); R.s += dt * (6 + 8 * run);
    // khăn băng từ: chuỗi điểm kéo theo cổ
    const ax = x - dir * 3, ay = y - 17 - Math.abs(Math.sin(R.s)) * R.r * 2; let S = this.sc[key];
    if (!S || Math.hypot(S[0].x - ax, S[0].y - ay) > 60) S = this.sc[key] = Array.from({ length: 8 }, (_, n) => ({ x: ax - dir * n * 4, y: ay + n * 1.5, px: ax - dir * n * 4, py: ay + n * 1.5 }));
    S[0].x = ax; S[0].y = ay; const damp = Math.exp(-dt * 5), h2 = Math.min(dt, .033) ** 2;
    for (let n = 1; n < S.length; n++) { const q = S[n], ux = (q.x - q.px) * damp, uy = (q.y - q.py) * damp; q.px = q.x; q.py = q.y; q.x += ux - dir * 240 * h2; q.y += uy + (190 + Math.sin(sim.T * 7 + n) * 420) * h2; }
    for (let it = 0; it < 2; it++) for (let n = 1; n < S.length; n++) { const m = S[n - 1], q = S[n], ex = q.x - m.x, ey = q.y - m.y, d = Math.hypot(ex, ey) || 1; q.x = m.x + ex / d * 4.3; q.y = m.y + ey / d * 4.3; }
    Ve.scarf(this.g, S, pal.scarf, al);
    Ve.nhacCong(this.g, { x, y, i, pal, al, st, w, run: R.r > .12 ? R.r : 0, step: R.s, back: Math.sign(vx * dir) || 1, dir, bob: pulse, side: this.side[key], T: sim.T, me });
  }
  drawBoss(sim, p, dt, pulse, bt) {
    const b = sim.boss, S = sim.slam, ib = ((bt % 4) + 4) % 4, wind = sim.loop >= 0 && ib > 3.2 ? (ib - 3.2) / .8 : 0, dying = this.dead >= 0 && !sim.demo;
    let h = 0; if (S && S.t < .5) { const u = 1 - S.t / .5; h = 4 * u * (1 - u) * 40; }
    Ve.boss(this.g, { x: dying ? this.dx + Math.sin(sim.T * 90) * 3 * this.dead : b.x, y: dying ? this.dy : b.y, h, pump: Math.max(this.pump, wind * .8, dying ? .7 : 0), look: Math.atan2(p.y - b.y, p.x - b.x), phase: b.phase, pop: dying ? .55 + .4 * Math.abs(Math.sin(this.dead * 22)) : this.pop, charge: sim.big && sim.big.warn ? 1 : 0, T: sim.T, pulse, land: this.land, crack: dying ? 2 : b.phase === 2 ? (b.hp < this.cfg.boss.hp * .25 ? 2 : 1) : 0 });
  }
  death(dt) {
    const a = this.dead, x = this.dx, y = this.dy; this.dead += dt;
    if (a < 1 && Math.floor(a * 6) !== Math.floor(this.dead * 6)) { this.add({ k: 'burst', x: x + (Math.random() - .5) * 50, y: y - 10 + (Math.random() - .5) * 60, c: '#ffd27a', r: 22, t: .22 }); this.shake = 5; }
    if (this.dead >= 1 && !this.boom) {
      this.boom = true; this.shake = 16; this.punch = 1.6; this.ray = 1.6; this.rayN = 4;
      this.add({ k: 'burst', x, y, c: CREAM, r: 110, t: .4 }); this.add({ k: 'ring', x, y, r: 190, c: '#ffd27a', t: .7, w: 16 });
      this.spray(26, x, y, { c: ['#ead4a8', '#a63325', MAROON, '#cdb181'], v: 330, t: 1.1, k: 'rect', r: 8, g: 380, up: 130 }); this.spray(34, x, y, { c: this.cfg.tracks.map(t => t.color), v: 300, t: 2, k: 'tape', r: 12, g: 90, up: 120, dr: 1.6 });
    }
  }
  particles(dt) {
    const g = this.g;
    for (const p of this.pt) {
      p.t -= dt; if (p.t <= 0) continue; const f = Math.exp(-dt * p.dr), q = p.t / p.t0; p.vx *= f; p.vy = p.vy * f + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.q += p.vq * dt; g.fillStyle = p.c;
      if (p.k === 'dot') { g.globalAlpha = Math.min(1, q * 1.6) * .8; Ve.dot(g, p.x, p.y, p.r * (.4 + q * .6)); continue; }
      g.globalAlpha = Math.min(1, q * 2.5); g.save(); g.translate(p.x, p.y); g.rotate(p.k === 'note' ? Math.sin(p.q) * .3 : p.q);
      if (p.k === 'rect') g.fillRect(-p.r, -p.r * .4, p.r * 2 * q, p.r * .8);
      if (p.k === 'tape') { g.strokeStyle = p.c; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 9; i++) g.lineTo(i * p.r * .32 - p.r * 1.3, Math.sin(i * .9 + p.q * 2) * p.r * .42); g.stroke(); }
      if (p.k === 'note') { const r = p.r; g.beginPath(); g.ellipse(0, 0, r * .62, r * .46, -.4, 0, 7); g.fill(); g.fillRect(r * .38, -r * 1.9, 1.5, r * 1.9); g.beginPath(); g.moveTo(r * .38, -r * 1.9); g.quadraticCurveTo(r * 1.3, -r * 1.4, r * .9, -r * .8); g.lineTo(r * .4, -r * 1.3); g.fill(); }
      g.restore();
    }
    g.globalAlpha = 1; this.pt = this.pt.filter(p => p.t > 0);
  }
  star(x, y, r, rot, inr) { const g = this.g; g.beginPath(); for (let i = 0; i < 14; i++) { const a = rot + i * Math.PI / 7, q = i % 2 ? r * inr : r * (i % 4 ? .78 : 1); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  effects(sim, dt, p) {
    const g = this.g, b = sim.boss, C = Math.cos, S = Math.sin;
    for (const e of this.fx) {
      e.t -= dt; const q = Math.min(1, 1 - Math.max(0, e.t / e.t0)), o = 1 - Math.pow(1 - q, 3); g.globalAlpha = Math.max(0, 1 - q);
      if (e.k === 'slash') { const s = e.flip, a1 = e.a + s * (-1.2 + o * 1.95), a0 = a1 - s * 2.1 * (1 - q * .5), m = (a0 + a1) / 2; g.globalAlpha = Math.min(1, (1 - q) * 1.7) * e.al; for (const [c, r, w] of [[e.c, e.r, 34], [CREAM, e.r - 3, 16]]) { g.fillStyle = c; g.beginPath(); g.arc(e.x, e.y, r, a0, a1, s < 0); g.quadraticCurveTo(e.x + C(m) * (r - w * .2), e.y + S(m) * (r - w * .2), e.x + C(a0) * r, e.y + S(a0) * r); g.fill(); } }
      if (e.k === 'burst') { g.globalAlpha = Math.min(1, (1 - q) * 2.2); g.fillStyle = e.c; this.star(e.x, e.y, e.r * (.45 + o * .6), e.x, .42); g.fillStyle = CREAM; this.star(e.x, e.y, e.r * (.3 + o * .32) * (1 - q * .6), e.x + .2, .4); }
      if (e.k === 'ring') { g.strokeStyle = e.c; g.lineWidth = (e.w || 4) * (1 - q) + .5; g.beginPath(); g.arc(e.x, e.y, e.r * (.3 + o * .7), 0, 7); g.stroke(); }
      if (e.k === 'tick') { g.strokeStyle = e.c; g.lineWidth = 3 * (1 - q) + .6; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * .6283 + .3, r = 34 + o * e.r, r2 = r + e.r * .55 * (1 - q); g.beginPath(); g.moveTo(e.x + C(a) * r, e.y + S(a) * r); g.lineTo(e.x + C(a) * r2, e.y + S(a) * r2); g.stroke(); } }
      if (e.k === 'wave') { g.globalAlpha = (1 - q) * e.al; g.strokeStyle = e.c; g.lineWidth = 4 * (1 - q) + 1; for (const u of [0, .22]) { const r = e.r * Math.max(.1, o - u); g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i * .1309, w = r + S(a * 8) * 3; g.lineTo(e.x + C(a) * w, e.y + S(a) * w); } g.stroke(); } }
      if (e.k === 'string') { const dx = b.x - e.x, dy = b.y - 6 - e.y, d = Math.hypot(dx, dy) || 1, am = 9 * (1 - q) * (1 - q); for (const [c, w] of [[e.c, 4], [CREAM, 1.4]]) { g.strokeStyle = c; g.lineWidth = w * (1 - q) + .4; g.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, s = S(u * Math.PI) * S(u * 18 + q * 40) * am; g.lineTo(e.x + dx * u - dy / d * s, e.y + dy * u + dx / d * s); } g.stroke(); } }
      if (e.k === 'heal') { const x = e.x0 + (p.x - e.x0) * o, y = e.y0 + (p.y - 10 - e.y0) * o - S(q * Math.PI) * 26; g.globalAlpha = 1 - q * .5; g.fillStyle = e.c; g.fillRect(x - 2, y - 6, 4, 12); g.fillRect(x - 6, y - 2, 12, 4); if (q > .8 && !e.d) { e.d = 1; this.spray(4, p.x, p.y, { c: [e.c, CREAM], v: 60, t: .5, up: 40, r: 2.6 }); } }
      if (e.k === 'txt' || e.k === 'chord') {
        const ch = e.k === 'chord', s = ch ? L().chord + e.n : e.s, sz = ch ? 17 + e.n * 3 : e.size, bump = q < .16 ? .6 + q / .16 * .6 : 1.2 - Math.min(1, (q - .16) / .14) * .2, y = e.y - o * 13 - (ch ? 104 : 0);
        g.globalAlpha = Math.min(1, (1 - q) * 2.4); g.save(); g.translate(Math.max(60, Math.min(300, e.x)), Math.max(26, y)); g.scale(bump, bump); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = sz + "px Bungee, 'Be Vietnam Pro', sans-serif"; g.strokeStyle = '#0a3432'; g.lineWidth = 5; g.strokeText(s, 0, 0); g.fillStyle = e.c || CREAM; g.fillText(s, 0, 0); g.restore();
      }
    }
    g.globalAlpha = 1; this.fx = this.fx.filter(e => e.t > 0);
  }
}
