// CHỮ "Ợ!" VÀ TRANH BÌA. Chữ O là con cá tròn đang ợ, lòng chữ O chính là ô cửa bụng; cái móc là đuôi cá hất lên;
// dấu nặng là Tép Riu vừa văng ra; dấu ! là luồng hơi, chấm của nó là một cái bong bóng.
import { C, K, P, to, net, hinh, thon, tron, bau, mat, gop, bung, datCo, datTuThe, ro } from './kit.js';
import { CON } from './con_a.js';
import { G, ngau, kep, lan, thang, cong2, cung, kin, ho, tronD, bauD, duong, haiDau, motDau, khac, vet, dien, vanh, mang, tronP, bauP, hatDiep, luoc, xoanP, may, canhSen, laSen, thanhP } from './khac.js';
const PI = Math.PI, HAI = PI * 2, OX = -.36, OY = -.12, R = .55;

// ---------- chữ ----------
const DUOI = c => { c.moveTo(-.02, -.44); c.bezierCurveTo(.1, -.5, .19, -.53, .19, -.66); c.bezierCurveTo(.19, -.76, .15, -.84, .08, -.94); c.bezierCurveTo(.2, -.94, .27, -.88, .3, -.79); c.bezierCurveTo(.35, -.86, .42, -.89, .5, -.87); c.bezierCurveTo(.43, -.78, .46, -.68, .43, -.58); c.bezierCurveTo(.4, -.4, .28, -.29, .1, -.21); c.closePath(); };
const THAN = c => { c.moveTo(.58, -.82); c.bezierCurveTo(.68, -.89, .84, -.9, .95, -.83); c.bezierCurveTo(.9, -.46, .87, -.1, .81, .26); c.bezierCurveTo(.78, .33, .71, .33, .68, .26); c.bezierCurveTo(.68, -.1, .65, -.46, .58, -.82); c.closePath(); };
const muot = u => u * u * (3 - 2 * u), doan = (x, a, b) => kep((x - a) / (b - a), 0, 1);
// Một vòng 6 giây: ngồi chơi → hít Tép vào → phồng má nín → ỢỢ, Tép văng về đúng chỗ dấu nặng
function nhip(t) {
  const x = t % 6, hut = muot(doan(x, 4.1, 4.4)), nin = doan(x, 4.4, 4.75) * (1 - doan(x, 5.1, 5.16)), o = doan(x, 5.1, 5.2) * (1 - doan(x, 5.42, 5.75)), bay = 1 - Math.pow(1 - doan(x, 5.12, 5.5), 3);
  return { x, nin, o, trong: x > 4.4 && x < 5.12, k: x >= 5.12 ? bay : 1 - hut, rung: o * Math.sin(t * 70) };
}
export function veLogo(c, t = 0) {
  const n = nhip(t), tho = Math.sin(t * 2.1) * .008, z = 1 + tho + n.nin * .07 - n.o * .03; c.save(); datCo(c); datTuThe({ t });
  if (n.rung) c.translate(n.rung * .012, 0);
  // lót giấy quanh chữ: đặt lên nền nào cũng tách ra
  c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = C.diep; c.lineWidth = .2; for (const f of [tron(OX, OY, R * z), DUOI, THAN, tron(.745, .56, .13), tron(OX + .02, .7, n.trong ? .13 : .13 + .07 * n.k)]) { P(c, f); c.stroke(); c.fill(); }
  // luồng hơi (dấu !)
  c.save(); c.translate(.745, .3); c.rotate(n.o * .07 * Math.sin(t * 50)); c.scale(1, 1 + n.o * .1); c.translate(-.745, -.3); hinh(c, C.son, THAN, .07); if (ro(20)) { thon(c, .68, -.72, .735, -.32, .725, .1, .045, C.diep); thon(c, .86, -.74, .835, -.32, .79, .06, .035, C.nau); } c.restore();
  hinh(c, C.hoe, tron(.745, .56 - n.o * .05, .125), .07); if (ro(20)) thon(c, .665, .57, .66, .49, .74, .48, .04, C.diep);
  // đuôi hất lên thành cái móc
  c.save(); c.translate(.02, -.36); c.rotate(Math.sin(t * 2.6) * .035 + n.nin * .08 - n.o * .14); c.translate(-.02, .36); hinh(c, C.hoe, DUOI, .07); if (ro(26)) for (const [a, b, d, e, f, g] of [[.09, -.38, .27, -.44, .22, -.76], [.14, -.29, .37, -.4, .39, -.72]]) thon(c, a, b, d, e, f, g, .032); c.restore();
  // thân cá tròn = chữ O
  c.save(); c.translate(OX, OY); c.scale(z, z); hinh(c, C.son, tron(0, 0, R), .08);
  if (ro(40)) { gop(c, 'logovay', C.nau, v => v.vayCa(0, 0, .37, .53, -.86, 1.6, 2, .03)); gop(c, 'logosang', C.hoe, v => { for (let i = 0; i < 5; i++) { const a = 1.75 + i * .15; v.thon(Math.cos(a) * .4, Math.sin(a) * .4, Math.cos(a + .04) * .45, Math.sin(a + .04) * .45, Math.cos(a) * .51, Math.sin(a) * .51, .03); } }); }
  net(c, c => { c.moveTo(-.12, -.535); c.quadraticCurveTo(-.24, -.42, -.23, -.31); }, .05);                                       // nắp mang
  bung(c, 0, 0, .31, C.diep);
  const mo = .35 + n.o * .65 - n.nin * .35, so = n.nin + n.o; mat(c, -.36, -.27, .115 * (1 + so * .12), -.35 + n.nin * .3, .55 - n.o * .5, 0, { sup: .34 * (1 - Math.min(1, so)), mi: C.son });
  c.save(); c.translate(-.44, .29); c.rotate(-.6); // miệng chúc xuống phía dấu nặng
  if (n.nin > .3) { hinh(c, C.hoe, bau(0, 0, .1, .085), .06); net(c, c => { c.moveTo(-.06, 0); c.lineTo(.05, 0); }, .045); } else { hinh(c, C.hoe, bau(-.03, 0, .1 + mo * .06, .1 + mo * .1), .07); P(c, bau(-.045, 0, .045 + mo * .055, .045 + mo * .085)); c.fillStyle = C.than; c.fill(); }
  c.restore(); if (n.nin > .2) for (const [x, y] of [[-.5, .02], [-.2, .43]]) thon(c, x, y - .06, x - .05, y, x, y + .07, .035);
  c.restore();
  // Tép Riu = dấu nặng: bay cung từ miệng cá xuống dưới chữ O
  if (!n.trong) { const k = n.k, x = lan(-.78, OX + .02, k), y = lan(.3, .72, k) + Math.sin(k * PI) * .1 + Math.sin(t * 3) * .008, s = lan(.03, .2, k); c.save(); c.translate(x, y); c.rotate((1 - k) * -5); c.scale(s, s); datCo(c); CON.tep.ve(c, { t, nham: 0, nx: -.2, ny: -.6 }); c.restore(); datCo(c); }
  // Tép đang nằm trong bụng cá thì một bong bóng giữ chỗ dấu nặng: lúc nào nhìn cũng phải ra chữ Ợ, không thành Ơ
  else { hinh(c, C.sen, tron(OX + .02, .7, .13), .07); if (ro(20)) thon(c, OX - .06, .71, OX - .065, .63, OX + .02, .62, .04, C.diep); }
  if (n.o > .1) for (let i = 0; i < 4; i++) { const a = 2.02 + i * .24, r = .78 + n.o * .05; thon(c, OX + Math.cos(a) * r, OY + Math.sin(a) * r, OX + Math.cos(a) * (r + .05), OY + Math.sin(a) * (r + .05), OX + Math.cos(a) * (r + .13), OY + Math.sin(a) * (r + .13), .05); }
  c.restore();
}

// ---------- tranh bìa ----------
// tâm và bán kính vầng sáng: đúng chỗ giao diện đặt tổ sống
const tamBia = v => v.w > v.h ? { x: v.w * .32, y: v.h * .55, r: v.h * .42, ngang: true } : { x: v.w * .5, y: v.h * .47, r: Math.min(v.w * .47, v.h * .25), ngang: false };
export function choBia(v) { return v.w > v.h ? { logo: { x: v.x + v.w * .62, y: v.y + v.h * .06, w: v.w * .33, h: v.h * .4 }, nut: { x: v.x + v.w * .62, y: v.y + v.h * .5, w: v.w * .33, h: v.h * .44 } } : { logo: { x: v.x + v.w * .1, y: v.y + v.h * .03, w: v.w * .8, h: v.h * .22 }, nut: { x: v.x + v.w * .08, y: v.y + v.h * .68, w: v.w * .84, h: v.h * .3 } }; }
const B = { troi: '#f3dfb6', tia: '#eed29d', vang: '#fdf5e3', nui: ['#dcc78e', '#bdb67c', '#94a06a'], net: '#7a5a35', nuoc: ['#a9cbb9', '#7fb0a4', '#5b938e'], sang: '#f6fbf1', netN: '#2f5f60' };
let kho = null;
function dungBia(w, h, day) {
  const d = Math.min(2, globalThis.devicePixelRatio || 1), tam = (a, b) => { const e = document.createElement('canvas'); e.width = Math.ceil(a * d); e.height = Math.ceil(b * d); const g = e.getContext('2d'); g.scale(d, d); return [e, g]; };
  const m = tamBia({ w, h }), u = kep(Math.min(w / 390, h / 700), .7, 1.6), r = ngau(77), yn = h * (m.ngang ? .74 : .6), [nen, g] = tam(w, h);
  g.fillStyle = B.troi; g.fillRect(0, 0, w, h); const xa = Math.hypot(w, h);
  dien(g, B.tia, c => { for (let i = 0; i < 20; i++) { const a = i / 20 * HAI + .08; c.moveTo(m.x, m.y); c.lineTo(m.x + Math.cos(a - .075) * xa, m.y + Math.sin(a - .075) * xa); c.lineTo(m.x + Math.cos(a + .075) * xa, m.y + Math.sin(a + .075) * xa); c.closePath(); } });
  // vầng sáng sau tổ: chỗ sáng và lặng nhất tranh
  dien(g, '#f6cf8f', tronP(m.x, m.y, m.r * 1.12)); luoc(g, '#d99a55', tronD(m.x, m.y, m.r * 1.12), 90, -13 * u, 4 * u, r); mang(g, B.vang, B.net, 2.4 * u, tronD(m.x, m.y, m.r), 90);
  // mây ở góc
  for (const [x, y, s, l] of m.ngang ? [[.06, .13, 54, 1], [.55, .1, 40, -1], [.95, .2, 50, 1], [.04, .5, 34, 1]] : [[.07, .3, 36, 1], [.95, .27, 38, -1], [.02, .1, 32, 1], [.98, .08, 30, -1]]) may(g, x * w, y * h, s * u, B.vang, '#b98a4e', 2.2 * u, l);
  // núi ba lớp, càng xa càng nhạt
  B.nui.forEach((mau, i) => { const f = ho([...Array(9)].map((_, j) => [w * (j / 8 * 1.1 - .05), yn - (62 - i * 18) * u * (.45 + .55 * Math.abs(Math.sin(j * 1.9 + i * 2.2))) + i * 6 * u])); dien(g, mau, c => { duong(f, 70, false)(c); c.lineTo(w + 40, h); c.lineTo(-40, h); c.closePath(); }); khac(g, i < 2 ? '#a58d58' : B.net, t => { t(f, haiDau((2 + i * .7) * u), 90); for (let j = 1; j < 40; j++) { const p = f(j / 40); if (j % 3) t(cong2(p[0], p[1] + 5 * u, p[0] + 5 * u, p[1] + 14 * u, p[0] + 3 * u, p[1] + (18 + r() * 12) * u), motDau(2.6 * u), 6); } }); });
  // khung khắc: hai đường viền, góc có xoắn mây
  const k = 9 * u; for (const [e, l, mau] of [[k, 4.6 * u, G.than], [k + 7 * u, 1.8 * u, G.than]]) { g.strokeStyle = mau; g.lineWidth = l; g.lineJoin = 'round'; g.strokeRect(e, e, w - e * 2, h - e * 2); }
  const goc = tam(w, h); // khung nằm trên sóng nên để ở ảnh riêng
  const q = goc[1]; q.drawImage(nen, 0, 0, w, h); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, w, h);
  for (const [e, l] of [[k, 4.6 * u], [k + 7 * u, 1.8 * u]]) { q.strokeStyle = G.than; q.lineWidth = l; q.lineJoin = 'round'; q.strokeRect(e, e, w - e * 2, h - e * 2); }
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { q.save(); q.translate(sx > 0 ? 0 : w, sy > 0 ? 0 : h); q.scale(sx, sy); dien(q, G.than, c => { c.moveTo(0, 0); c.lineTo(46 * u, 0); c.quadraticCurveTo(40 * u, 13 * u, 27 * u, 14 * u); c.quadraticCurveTo(15 * u, 15 * u, 14 * u, 27 * u); c.quadraticCurveTo(13 * u, 40 * u, 0, 46 * u); c.closePath(); }); khac(q, G.hoe, t => xoanP(t, 14 * u, 14 * u, 8 * u, 1.3, 3 * u, 1, .8)); q.restore(); }
  // cây cỏ hai góc dưới, đè lên sóng
  const sen = (x, y, s, l) => { q.save(); q.translate(x, y); q.scale(l * s, s); vet(q, '#3f6b4f', cong2(0, 1.2, .1, .4, 0, -.2), () => .07, 10); for (const a of [-1.15, 1.15, -.7, .7, -.3, .3, 0]) canhSen(q, 0, -.12, .72, .36, -PI / 2 + a, '#f0a898', '#d9705c', '#7d2f30', .035, 4); q.restore(); };
  const yd = h + 6 * u; for (const [x, s, a] of m.ngang ? [[.02, 62, 0], [.1, 46, 1], [.6, 38, 2], [.985, 58, 0], [.92, 42, 1]] : [[.03, 40, 0], [.17, 27, 1], [.97, 42, 0], [.84, 28, 1]]) laSen(q, x * w, yd - s * .5 * u, s * u, a, ['#7fae66', '#96bd70', '#689a5c'][a], '#234a3a', '#4b7d4a', 2.2 * u, .42, .2);
  for (const [x, y, s, l] of m.ngang ? [[.055, .9, 46, 1], [.955, .9, 42, -1]] : [[.08, .925, 28, 1], [.925, .93, 27, -1]]) sen(x * w, y * h, s * u, l);
  hatDiep(g, w, h, r, 'rgba(255,255,255,.4)', 'rgba(120,80,40,.12)', w * h / 800);
  // dải sóng trượt
  const chu = 150 * u, cao = 70 * u, song = B.nuoc.map((mau, i) => { const [e, c] = tam(w + chu, cao), y0 = cao * .34; c.fillStyle = mau; c.fillRect(0, y0, w + chu, cao); for (let x = -chu; x < w + chu * 2; x += chu) for (const [a, L, H] of [[0, .52, 17], [.5, .5, 12]]) { const X = x + (a + i * .17) * chu, W = L * chu, f = cong2(X, y0 + 5 * u, X + W * .5, y0 - H * 1.7 * u, X + W, y0 + 5 * u); dien(c, mau, z => { z.moveTo(X, y0 + 6 * u); z.quadraticCurveTo(X + W * .5, y0 - H * 1.7 * u, X + W, y0 + 6 * u); }); khac(c, B.netN, t => t(f, haiDau(3 * u), 16)); khac(c, B.sang, t => { xoanP(t, X + W * .55, y0 + 1 * u, H * .46 * u, 1.2, 2.2 * u, 1, 2.6); t(cong2(X + W * .1, y0 + 8 * u, X + W * .3, y0 - H * .5 * u, X + W * .42, y0 - H * .5 * u), haiDau(2.4 * u), 8); t(cong2(X + W * .2, y0 + 17 * u, X + W * .5, y0 + 12 * u, X + W * .9, y0 + 18 * u), haiDau(2 * u), 8); }); } return e; });
  return { w, h, u, m, yn, nen, khung: goc[0], song, chu, cao, day };
}
function dayCa(c, b, t) { // cá lớn ngậm cá vừa ngậm cá bé ngậm Tép: chồng thẳng đứng như cột đình
  const { m, u } = b, s0 = m.r * 1.02, ds = [[0, .36, s0 * .74, C.go, C.ma], [0, -.12, s0 * .47, C.hoe, C.dat], [0, -.46, s0 * .28, C.sen, C.son]]; c.save(); c.translate(m.x, m.y);
  const dau = (y, s, mau, vayM, i) => { const mo = 1 + Math.sin(t * 2 + i) * .03; c.save(); c.translate(0, y); c.scale(s, s); datCo(c); for (const q of [-1, 1]) hinh(c, vayM, c => { c.moveTo(q * .7, .3); c.quadraticCurveTo(q * 1.5, .2, q * 1.35, .95); c.quadraticCurveTo(q, .8, q * .7, .8); }, .07); hinh(c, mau, c => { c.moveTo(-.78, -.2); c.bezierCurveTo(-1.02, .3, -.9, 1, -.6, 1.4); c.lineTo(.6, 1.4); c.bezierCurveTo(.9, 1, 1.02, .3, .78, -.2); c.closePath(); }, .08); gop(c, 'biavay', C.than, v => { for (let j = 0; j < 4; j++) for (let k = -2; k <= 2; k++) { const x = (k + (j & 1) * .5) * .27, yy = .52 + j * .2; v.thon(x - .12, yy, x, yy + .17, x + .12, yy, .03); } }); for (const q of [-1, 1]) mat(c, q * .62, .1, .17, -q * .3, -.6); hinh(c, vayM, bau(0, -.2, .82 * mo, .3), .08); P(c, bau(0, -.2, .66 * mo, .2)); c.fillStyle = C.nau; c.fill(); net(c, bau(0, -.2, .66 * mo, .2), .05); c.restore(); };
  const moi = (y, s, vayM, i) => { const mo = 1 + Math.sin(t * 2 + i) * .03; c.save(); c.translate(0, y); c.scale(s, s); datCo(c); c.beginPath(); c.ellipse(0, -.2, .82 * mo, .3, 0, 0, PI); c.ellipse(0, -.2, .66 * mo, .2, 0, PI, 0, true); c.closePath(); c.fillStyle = vayM; c.fill(); net(c, c => { c.moveTo(.82 * mo, -.2); c.ellipse(0, -.2, .82 * mo, .3, 0, 0, PI); }, .08); net(c, c => { c.moveTo(.66 * mo, -.2); c.ellipse(0, -.2, .66 * mo, .2, 0, 0, PI); }, .05); c.restore(); };
  // con trong vẽ sau con ngoài, bị cắt ở mép miệng, rồi mới phủ môi trước lên
  const ngam = i => { if (i > 2) { const s = s0 * .15; c.save(); c.translate(0, s0 * -.63 + Math.sin(t * 2.4) * 2 * u); c.scale(s, s); datCo(c); CON.tep.ve(c, { t, nx: -.2, ny: .3 }); c.restore(); return; } const [, y, s, mau, v] = ds[i]; dau(y * s0, s, mau, v, i); c.save(); c.beginPath(); c.rect(-s * 4, -s0 * 3, s * 8, s0 * 3 + y * s0 - .2 * s); c.ellipse(0, y * s0 - .2 * s, .66 * s, .2 * s, 0, 0, HAI); c.clip(); ngam(i + 1); c.restore(); moi(y * s0, s, v, i); };
  c.beginPath(); c.arc(0, 0, m.r * 1.0, 0, 7); c.save(); c.clip(); ngam(0); c.restore(); c.restore();
}
// tt.khongTo: giao diện tự đặt một tổ sống ở giữa vầng sáng thì chỉ vẽ nền
export function veBia(c, v, t = 0, tt = {}) {
  if (!kho || Math.abs(kho.w - v.w) > 1 || Math.abs(kho.h - v.h) > 1) kho = dungBia(v.w, v.h); const b = kho;
  c.save(); c.beginPath(); c.rect(v.x, v.y, v.w, v.h); c.clip(); c.translate(v.x, v.y); c.drawImage(b.nen, 0, 0, b.w, b.h);
  if (!tt.khongTo) dayCa(c, b, t);
  const n = Math.ceil((b.h - b.yn) / (b.cao * .55)) + 1; for (let i = 0; i < n; i++) { const k = Math.min(2, i), l = ((t * (6 + i * 3) * b.u * (i & 1 ? -1 : 1) + i * 40) % b.chu + b.chu) % b.chu, y = b.yn + i * b.cao * .55 - b.cao * .1 + Math.sin(t * 1.2 + i) * 2.5 * b.u; c.drawImage(b.song[k], -l, y, b.w + b.chu, b.cao); }
  c.drawImage(b.khung, 0, 0, b.w, b.h); c.restore();
}
