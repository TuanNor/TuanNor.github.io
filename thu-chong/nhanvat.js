// Vẽ nhạc công và boss bằng nét phẳng kiểu poster. Tay chân có khớp thật nên động tác liền mạch.
// Nhạc công cao khoảng 6 đầu. Khăn quàng là một dải băng từ bay theo quán tính.
const mixHex = (a, b, k) => {
  const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
const CREAM = '#fff3dc', DARK = '#12302e', RED = '#ff4a3a', MAROON = '#3a0f0a';
const Pal = {};
CFG.tracks.forEach((t, i) => {
  const c = t.color;
  Pal['me' + i] = { coat: c, coat2: mixHex(c, '#7a2b1c', .28), skin: '#f0b487', skin2: '#d8946a', hair: '#2a1712', pants: DARK, shoe: CREAM, acc: CREAM, scarf: mixHex(c, '#ffffff', .45) };
  Pal['ma' + i] = { coat: c, coat2: mixHex(c, '#0a3432', .3), skin: mixHex(c, '#ffffff', .55), skin2: mixHex(c, '#ffffff', .3), hair: mixHex(c, '#0a3432', .62), pants: mixHex(c, '#0a3432', .55), shoe: mixHex(c, '#ffffff', .6), acc: mixHex(c, '#ffffff', .7), scarf: mixHex(c, '#ffffff', .3) };
});

const Ve = {
  dot(g, x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 6.2832); g.fill(); },
  // Tay hoặc chân hai khúc: tự gập khớp để bàn tay tới đúng điểm cần tới
  limb(g, ax, ay, bx, by, l1, l2, bend, w, col) {
    let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01; const m = l1 + l2 - .05;
    if (d > m) { bx = ax + dx / d * m; by = ay + dy / d * m; d = m; }
    const c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), a = Math.atan2(by - ay, bx - ax) + bend * Math.acos(c);
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + Math.cos(a) * l1, ay + Math.sin(a) * l1); g.lineTo(bx, by); g.stroke();
    return [bx, by];
  },
  scarf(g, pts, col, al) {
    g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.globalAlpha = al;
    for (let i = 1; i < pts.length; i++) { g.lineWidth = 4.4 - i * .42; g.beginPath(); g.moveTo(pts[i - 1].x, pts[i - 1].y); g.lineTo(pts[i].x, pts[i].y); g.stroke(); }
    g.globalAlpha = 1;
  },
  // o: x, y, i nhạc cụ, pal, al, st lực đánh 0–1, w lấy đà 0–1, run 0–1, step pha bước, dir hướng nhìn, bob nhún theo phách, side tay nào đánh
  nhacCong(g, o) {
    const p = o.pal, id = CFG.tracks[o.i].id, st = o.st, w = o.w * (1 - st), F = 1.12;
    g.save(); g.translate(o.x, o.y);
    g.globalAlpha = o.al * .45; g.fillStyle = '#062624'; g.beginPath(); g.ellipse(0, 23, 13 - o.bob, 4, 0, 0, 7); g.fill(); g.globalAlpha = o.al;
    g.scale(o.dir * F, F);
    const hop = o.run ? Math.abs(Math.sin(o.step)) * 1.8 : -o.bob * 1.6, hy = -hop, lean = o.run * .13 * o.back + st * (id === 'sao' ? -.12 : .13) - w * .07;
    // chân
    const foot = k => { const q = o.step + k * Math.PI; return o.run ? [Math.sin(q) * 8.5 * o.back, 20 - Math.max(0, Math.cos(q)) * 6] : [k ? -4.6 : 4.8 + st * 2, 20]; };
    for (const k of [1, 0]) { const f = foot(k), e = this.limb(g, k ? -1.4 : 1.4, hy, f[0], f[1], 10.4, 10.4, -1, 4.6, k ? mixHexC(p.pants, .18) : p.pants); g.strokeStyle = p.shoe; g.lineWidth = 3.4; g.beginPath(); g.moveTo(e[0] - .8, e[1] + .4); g.lineTo(e[0] + 3.4, e[1] + .6); g.stroke(); }
    g.translate(0, hy); g.rotate(lean);
    const SH = -13.5, side = o.side ? 1 : 0;
    let hA, hB;   // bàn tay trước, bàn tay sau
    if (id === 'trong') { const up = -14 - w * 9, hitY = -3.5; hA = [10.5, side ? up + 3 : up + (hitY - up) * st]; hB = [7, side ? up + (hitY - up) * st : up + 3]; if (!st && !w) { hA[1] = -9; hB[1] = -8; } }
    else if (id === 'sao') { const r = st * 1.6; hA = [13, -17.6 - r]; hB = [8.4, -17 - r]; }
    else { hA = [3.5 + st * 1.2, -4.5 + (o.side ? -1 : 1) * (st * 4.4) - w * 3.4]; hB = [id === 'bass' ? 15.5 : 12.5, id === 'bass' ? -11.5 : -10.5]; }
    // tay sau
    this.limb(g, -2.4, SH + 1.2, hB[0], hB[1], 8, 8, 1, 3.3, p.coat2); g.fillStyle = p.skin2; this.dot(g, hB[0], hB[1], 1.9);
    if (id === 'trong') this.dui(g, hB, side ? st : 0, w, p);
    // thân áo
    g.fillStyle = p.coat; g.beginPath(); g.moveTo(-5.2, SH + .6); g.quadraticCurveTo(0, SH - 2.4, 5.2, SH + .6); g.lineTo(4.4, -1); g.quadraticCurveTo(5.6, 2.6, 5, 4.2); g.quadraticCurveTo(0, 6, -5.4, 4.2); g.quadraticCurveTo(-5.2, 1.6, -4, -1); g.closePath(); g.fill();
    g.fillStyle = p.coat2; g.beginPath(); g.moveTo(-5.2, SH + .6); g.lineTo(-1.2, SH - .7); g.lineTo(-1.6, 4.9); g.quadraticCurveTo(-3.6, 4.9, -5.4, 4.2); g.quadraticCurveTo(-5.2, 1.6, -4, -1); g.closePath(); g.fill();
    // đầu
    g.save(); g.translate(1.1, SH - 6.1); g.rotate(-lean * .6 + (id === 'sao' ? -.08 : .04));
    g.strokeStyle = p.skin2; g.lineWidth = 2.8; g.beginPath(); g.moveTo(-.6, 3); g.lineTo(-1, 6); g.stroke();
    g.fillStyle = p.skin; g.beginPath(); g.ellipse(.5, 0, 3.5, 4, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(3.4, -.8); g.lineTo(5, .9); g.lineTo(3.4, 1.4); g.fill();
    g.fillStyle = p.hair; g.beginPath(); g.moveTo(3.7, -1.6); g.quadraticCurveTo(3.4, -5.6, -.6, -5.3); g.quadraticCurveTo(-5, -4.9, -4.6, .4); g.quadraticCurveTo(-4.6, 3.6, -2.2, 3.4); g.quadraticCurveTo(-1.2, 1, -1, -1.2); g.quadraticCurveTo(1.6, -1.2, 3.7, -1.6); g.fill();
    this.dot(g, 2.5, .2, .62);
    g.strokeStyle = p.acc; g.lineWidth = 1.5; g.beginPath(); g.arc(-.6, -.4, 5.1, -2.55, -.75); g.stroke(); g.fillStyle = p.acc; g.beginPath(); g.ellipse(-1.2, .6, 1.8, 2.3, 0, 0, 7); g.fill();
    g.restore();
    // nhạc cụ
    if (id === 'trong') {
      g.strokeStyle = p.acc; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-3, SH + 1); g.lineTo(6, -1); g.stroke();
      const sq = st * 1.2; g.fillStyle = p.acc; g.fillRect(1.6, -2 + sq, 13.4, 8 - sq); g.beginPath(); g.ellipse(8.3, 6, 6.7, 2.3, 0, 0, 7); g.fill();
      g.strokeStyle = p.coat; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(2 + i * 2.55, i % 2 ? .4 + sq : 6.4); g.stroke();
      g.fillStyle = p.hair; g.beginPath(); g.ellipse(8.3, -2 + sq, 6.9, 2.5, 0, 0, 7); g.fill(); g.fillStyle = CREAM; g.beginPath(); g.ellipse(8.3, -2 + sq, 5.7, 1.8, 0, 0, 7); g.fill();
    } else if (id === 'sao') {
      g.save(); g.translate(3.8, -17.9 - st * 1.6); g.rotate(.03 - st * .1); g.strokeStyle = p.hair; g.lineWidth = 2.7; g.beginPath(); g.moveTo(-1, 0); g.lineTo(18, .4); g.stroke(); g.strokeStyle = p.acc; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-.6, -.2); g.lineTo(17.6, .2); g.stroke(); g.restore();
    } else {
      const b = id === 'bass', n = b ? 25 : 19; g.save(); g.translate(1.6, -3.2); g.rotate(-.5 - st * .06);
      g.strokeStyle = p.hair; g.lineWidth = 2.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(n, 0); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(n, 0); g.lineTo(n + 3, b ? -1 : 1); g.stroke();
      g.fillStyle = o.pal.coat === CFG.tracks[o.i].color && o.me ? (b ? '#8a3f12' : '#c4372a') : p.coat2; g.beginPath();
      if (b) { g.moveTo(5.4, -2); g.quadraticCurveTo(4.6, -6.8, .6, -5); g.quadraticCurveTo(-3, -3.4, -5, -5.4); g.quadraticCurveTo(-10, -5.6, -9.4, 0); g.quadraticCurveTo(-9.6, 5.8, -4.4, 5.2); g.quadraticCurveTo(-1, 3.4, 1.6, 5.4); g.quadraticCurveTo(5, 6, 5.4, 2); }
      else { g.ellipse(-4.6, 0, 5, 5.8, 0, 0, 7); g.ellipse(1.4, 0, 3.6, 4.5, 0, 0, 7); }
      g.fill(); g.fillStyle = p.hair; if (b) g.fillRect(-3.6, -2, 2, 4); else this.dot(g, .2, 0, 1.7);
      g.strokeStyle = p.acc; g.lineWidth = .7; g.beginPath(); const v = st * 1.2 * Math.sin(o.T * 90); g.moveTo(-5.5, -.4); g.quadraticCurveTo(n / 2 - 3, -.4 + v, n, -.4); g.stroke(); g.restore();
    }
    // tay trước
    this.limb(g, 2.6, SH + 1.4, hA[0], hA[1], 8, 8, 1, 3.5, mixHexC(p.coat, -.12)); g.fillStyle = p.skin; this.dot(g, hA[0], hA[1], 2.1);
    if (id === 'trong') this.dui(g, hA, side ? 0 : st, w, p);
    g.restore(); g.globalAlpha = 1;
  },
  dui(g, h, st, w, p) { const a = -.95 - w * .75 + st * 1.35; g.strokeStyle = p.acc; g.lineWidth = 1.7; g.beginPath(); g.moveTo(h[0] - Math.cos(a) * 2, h[1] - Math.sin(a) * 2); g.lineTo(h[0] + Math.cos(a) * 10, h[1] + Math.sin(a) * 10); g.stroke(); g.fillStyle = p.acc; this.dot(g, h[0] + Math.cos(a) * 10, h[1] + Math.sin(a) * 10, 1.4); },

  // Nam châm chữ U: thứ xóa được băng từ
  namCham(g, r, w) {
    g.lineCap = 'butt'; g.strokeStyle = MAROON; g.lineWidth = w + 3; g.beginPath(); g.moveTo(-r, -r * .95 - 1.5); g.lineTo(-r, 0); g.arc(0, 0, r, Math.PI, 0, true); g.lineTo(r, -r * .95 - 1.5); g.stroke();
    g.strokeStyle = '#e2392b'; g.lineWidth = w; g.beginPath(); g.moveTo(-r, -r * .5); g.lineTo(-r, 0); g.arc(0, 0, r, Math.PI, 0, true); g.lineTo(r, -r * .5); g.stroke();
    g.strokeStyle = '#ff7a66'; g.lineWidth = w * .22; g.beginPath(); g.moveTo(-r - w * .22, -r * .5); g.lineTo(-r - w * .22, 0); g.arc(0, 0, r + w * .22, Math.PI, Math.PI * .55, true); g.stroke();
    g.fillStyle = CREAM; g.fillRect(-r - w / 2, -r * .95, w, r * .46); g.fillRect(r - w / 2, -r * .95, w, r * .46);
  },
  // o: x, y, h độ cao nhảy, pump màng loa 0–1, look hướng mắt, phase, pop trúng đòn 0–1, charge nạp nam châm 0–1, T, pulse, crack
  boss(g, o) {
    const T = o.T, wob = o.phase === 2 ? 1 : .45;
    g.save(); g.translate(o.x, o.y);
    const sh = 1 - o.h / 90; g.globalAlpha = .5 * sh; g.fillStyle = '#062624'; g.beginPath(); g.ellipse(2, 43, 38 * sh, 9 * sh, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    g.translate(0, 42 - o.h);
    const sq = o.pop * .07 + (o.land || 0) * .16 - (o.h > 2 ? .05 : 0) + o.pulse * .025; g.rotate(Math.sin(T * Math.PI * 2) * .025 * wob); g.scale(1 + sq, 1 - sq);
    // dây cáp là tay
    const arm = (sx, sy, k, d) => {
      const s = T * 3 + k * 2, ex = d * (47 + Math.sin(s) * 5 + o.pump * 7), ey = sy + 26 + Math.cos(s * 1.3) * 7 * wob - o.pump * 26 - o.charge * 30;
      g.lineCap = 'round'; g.strokeStyle = MAROON; g.lineWidth = 6; g.beginPath(); g.moveTo(sx, sy); g.bezierCurveTo(sx + d * 26, sy - 18 - o.pump * 8, ex + d * 9, ey - 30, ex, ey); g.stroke();
      g.strokeStyle = '#6d2219'; g.lineWidth = 2; g.stroke();
      g.save(); g.translate(ex, ey); g.rotate(d * (-.5 + Math.sin(s) * .25)); g.fillStyle = '#e2392b'; g.fillRect(-4, -2, 8, 9); g.fillStyle = '#d9c08c'; g.fillRect(-2, 7, 4, 8); g.beginPath(); g.moveTo(-2, 15); g.lineTo(2, 15); g.lineTo(0, 18.5); g.fill(); g.restore();
    };
    arm(-27, -44, 0, -1); arm(30, -44, 1, 1); if (o.phase === 2) { arm(-27, -20, 2.4, -1); arm(30, -20, 3.7, 1); }
    // chân gỗ
    g.fillStyle = MAROON; g.beginPath(); g.moveTo(-22, -6); g.lineTo(-11, -6); g.lineTo(-13, 3); g.lineTo(-23, 3); g.fill(); g.beginPath(); g.moveTo(12, -6); g.lineTo(23, -6); g.lineTo(24, 3); g.lineTo(14, 3); g.fill();
    // nam châm trên đầu
    g.save(); g.translate(-1, -89 - o.pulse * 1.5); g.rotate(o.charge * Math.sin(T * 40) * .05); this.namCham(g, 14, 9);
    if (o.charge > 0 || o.phase === 2) { g.strokeStyle = '#ffe9a8'; g.lineWidth = 1.8; g.globalAlpha = .35 + o.charge * .65; g.beginPath(); for (let i = 0; i <= 7; i++) g.lineTo(-14 + i * 4, -15 + (i % 7 ? Math.sin(T * 60 + i * 2.6) * (2.5 + o.charge * 5) : 0)); g.stroke(); g.globalAlpha = 1; }
    g.restore();
    const box = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
    g.fillStyle = MAROON; box(-33, -82, 68, 79, 8); g.fill();
    g.fillStyle = '#a63325'; box(22, -80, 11, 75, 5); g.fill(); g.fillStyle = '#c84a35'; g.fillRect(24, -74, 2, 62);
    g.fillStyle = '#ead4a8'; box(-31, -80, 56, 75, 6); g.fill();
    g.fillStyle = '#f7e6c2'; box(-31, -80, 56, 7, 4); g.fill(); g.fillStyle = '#cdb181'; g.fillRect(-31, -13, 56, 3);
    g.fillStyle = '#a98a59'; for (const q of [[-27, -70], [21, -70], [-27, -17], [21, -17]]) this.dot(g, q[0], q[1], 1.5);
    // mắt: hai loa nhỏ, mí sụp giận dữ
    for (const ex of [-16, 10]) {
      g.fillStyle = '#b89a66'; this.dot(g, ex, -58, 11.5); g.fillStyle = MAROON; this.dot(g, ex, -58, 9.8);
      g.fillStyle = o.phase === 2 ? '#ff5a3c' : '#e2392b'; this.dot(g, ex + Math.cos(o.look) * 3.6, -58 + Math.sin(o.look) * 3.2, 4.6); g.fillStyle = CREAM; this.dot(g, ex + Math.cos(o.look) * 3.6 - 1.3, -59.6 + Math.sin(o.look) * 3.2, 1.3);
      const m = ex < 0 ? 1 : -1, lid = o.phase === 2 ? 4.5 : 2; g.fillStyle = '#ead4a8'; g.beginPath(); g.moveTo(ex - 13, -71); g.lineTo(ex + 13, -71); g.lineTo(ex + 12.5, -65 + (m > 0 ? lid + 1 : -2)); g.lineTo(ex - 12.5, -65 + (m > 0 ? -2 : lid + 1)); g.closePath(); g.fill();
      g.strokeStyle = MAROON; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - 11, -65 + (m > 0 ? -2 : lid + 1)); g.lineTo(ex + 11, -65 + (m > 0 ? lid + 1 : -2)); g.stroke();
    }
    // miệng: loa trầm, màng phồng lên trước khi nhả đạn
    g.fillStyle = '#b89a66'; this.dot(g, -3, -29, 21); g.fillStyle = MAROON; this.dot(g, -3, -29, 19); const m = o.pump * 4 + o.pulse * 1.5;
    g.fillStyle = '#5d1c14'; this.dot(g, -3, -29, 15.5 + m * .6); g.fillStyle = '#7d2a1e'; this.dot(g, -3, -29, 11.5 + m * .8); g.fillStyle = '#a83a28'; this.dot(g, -3, -29, 7.5 + m); g.fillStyle = mixHex('#d9402f', '#ffd27a', Math.min(1, o.pump)); this.dot(g, -3, -29, 4 + m * 1.3);
    g.fillStyle = 'rgba(255,243,220,.16)'; g.beginPath(); g.arc(-3, -29, 19, 3.4, 5); g.arc(-3, -29, 12, 5, 3.4, true); g.fill();
    if (o.crack > 0) { g.strokeStyle = MAROON; g.lineWidth = 2.2; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(24, -72); g.lineTo(13, -46); g.lineTo(21, -38); g.lineTo(15, -18); g.lineTo(20, -6); if (o.crack > 1) { g.moveTo(-31, -40); g.lineTo(-20, -44); g.lineTo(-24, -20); g.lineTo(-14, -8); g.moveTo(-4, -80); g.lineTo(-1, -70); g.lineTo(-7, -62); } g.stroke(); }
    if (o.pop > .55) { g.globalAlpha = (o.pop - .55) * 1.5; g.fillStyle = '#fff'; box(-31, -80, 56, 75, 6); g.fill(); g.globalAlpha = 1; }
    g.restore();
  },
};
const _mx = {};
function mixHexC(c, k) { const id = c + k; return _mx[id] || (_mx[id] = mixHex(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k))); }
