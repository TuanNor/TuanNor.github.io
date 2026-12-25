// ĐUÔI, NỬA SAU (Họa sĩ 2): thứ thò ra từ cổ họng để người chơi nắm mà giật. Treo từ (0,0) xuống khoảng (0,1.6), gốc giấu ở y = -.12.
// Phải đoán được loài chỉ bằng hình bóng, nên mỗi cái một dáng: móc câu, xoắn lò xo, chổi, chân vịt, vòng tròn, răng cưa…
import { C, to, net, hinh, thon, tron, bau, mat, ong, gop, lung, vienLung, khoang, LUNG, ro } from './kit.js';
import { sin, cos, PI, HAI, thuon, cb, noi, xoay, hoaGam, hoiVan, dongXu, LUOI_LUA } from './dao_b.js';
import { duoiChuot } from './duoi_a.js';

// đu đưa quanh một khớp
function du(c, x, y, q, f) { c.save(); c.translate(x, y); c.rotate(q); c.translate(-x, -y); f(); c.restore(); }
// đường chạy dọc sống lưng, lệch sang bên k lần bề dày (sọc bụng, vệt bóng)
const doc = (k, a, b) => c => { for (let i = a; i <= b; i++) { const x = LUNG.x[i] - sin(LUNG.g[i]) * LUNG.r[i] * k, y = LUNG.y[i] + cos(LUNG.g[i]) * LUNG.r[i] * k; i > a ? c.lineTo(x, y) : c.moveTo(x, y); } };
const giotRoi = (c, x, y, r, mau) => hinh(c, mau, c => { c.moveTo(x, y - r * 1.6); c.bezierCurveTo(x + r * .3, y - r * .7, x + r, y - r * .2, x + r, y + r * .3); c.bezierCurveTo(x + r, y + r * 1.25, x - r, y + r * 1.25, x - r, y + r * .3); c.bezierCurveTo(x - r, y - r * .2, x - r * .3, y - r * .7, x, y - r * 1.6); }, .045);

const LONG_GA = [[.72, .9, 'cham'], [-.72, .92, 'nau'], [.38, 1.16, 'go'], [-.38, 1.18, 'hoe'], [0, 1.34, 'son']];
const LONG_NHONG = [[.3, 1.28], [-.3, 1.28], [.15, 1.4], [-.15, 1.4], [0, 1.48]];
const DUOI_CAO = c => { c.moveTo(-.13, -.12); c.bezierCurveTo(-.1, .16, -.52, .34, -.55, .82); c.bezierCurveTo(-.56, 1.2, -.24, 1.4, .1, 1.68); c.bezierCurveTo(.3, 1.4, .54, 1.2, .5, .78); c.bezierCurveTo(.46, .38, .12, .2, .13, -.12); };
const KHOANH_TRAN = (x, y0, y1) => c => { const r = (y1 - y0) / 2; c.moveTo(-x + r, y0); c.lineTo(x - r, y0); c.bezierCurveTo(x + r * .25, y0, x + r * .25, y1, x - r, y1); c.lineTo(-x + r, y1); c.bezierCurveTo(-x - r * .25, y1, -x - r * .25, y0, -x + r, y0); };
// thòng lọng của rắn nuốt đuôi: cổ xuống bên trái, đuôi vòng từ bên phải xuống rồi chui vào mồm
const VONG_ORO = thuon(noi(cb(.34, -.12, .66, .3, .74, .9, .44, 1.24), cb(.44, 1.24, .3, 1.42, .1, 1.46, -.12, 1.3)), t => .16 * (1 - t) + .045, 26), CO_ORO = thuon(cb(-.26, -.12, -.52, .2, -.56, .6, -.42, .98), t => .16 + .03 * t, 14);

export const DUOI = {
  // Rắn: uốn ba khúc gắt, chót thẳng và nhọn, buộc cái khăn rằn (để không lẫn với đuôi Chuột)
  ran(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 2.15, s => 1.15 * sin(s * 9.4 + .2 * s * sin(t * 2.2)) * Math.min(1, s * 5) * (1 - .4 * s), s => .2 * (1 - s) ** .7 + .014);
    to(c, C.hoe, vienLung, .035, .025);
    c.fillStyle = C.son; c.beginPath(); for (let i = 2; i < 29; i += 4) { const g = LUNG.g[i], r = LUNG.r[i] * .6, x = LUNG.x[i], y = LUNG.y[i], u = cos(g) * r * 1.2, v = sin(g) * r * 1.2, a = -sin(g) * r, b = cos(g) * r; c.moveTo(x + u, y + v); c.lineTo(x + a, y + b); c.lineTo(x - u, y - v); c.lineTo(x - a, y - b); c.closePath(); } c.fill();
    net(c, vienLung, .065);
    const k = 18, x = LUNG.x[k], y = LUNG.y[k]; c.save(); c.translate(x, y); c.rotate(LUNG.g[k] - 1.57);
    for (const s of HAI) { c.save(); c.rotate(s * (.95 + .1 * sin(t * 3 + s)) - .2); hinh(c, C.diep, c => { c.moveTo(-.06, 0); c.lineTo(-.15, .46); c.lineTo(.13, .48); c.lineTo(.07, 0); c.closePath(); }, .05); if (ro(18)) gop(c, 'dran', C.than, v => v.duong(p => { for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) if ((a + b) % 2) p.rect(-.11 + b * .075, .08 + a * .09, .072, .085); })); c.restore(); }
    hinh(c, C.diep, bau(0, 0, .2, .085), .05); if (ro(18)) gop(c, 'dranvong', C.than, v => v.duong(p => { for (let i = 0; i < 5; i++) p.rect(-.17 + i * .075, i % 2 ? -.06 : 0, .07, .06); })); c.restore();
  },
  // Mèo: đuôi tròn đều móc câu, mà là chất lỏng nên cứ nhỏ giọt ở chỗ võng nhất
  meo(c, tt) {
    const t = tt.t || 0, g = (t * .6) % 1;
    lung(0, -.12, 1.57, 2.55, s => .3 * sin(s * 4.6) + .07 * s * sin(t * 1.8 - s * 3) - 2.95 * Math.min(1, Math.max(0, (s - .48) / .46)), () => .125);
    let k = 0; for (let i = 0; i < 33; i++) if (LUNG.y[i] > LUNG.y[k]) k = i;
    const x = LUNG.x[k], y = LUNG.y[k] + .1; giotRoi(c, x, y + .14 + Math.max(0, g - .55) * .5, .07 * Math.min(1, g * 2.4), C.tro);
    hinh(c, C.tro, c => { c.moveTo(x - .13, y - .03); c.quadraticCurveTo(x - .05, y + .05, x, y + .13); c.quadraticCurveTo(x + .05, y + .05, x + .13, y - .03); }, .05);
    to(c, C.tro, vienLung, .03, .022); for (let i = 3; i < 32; i += 3) khoang(c, i, i > 29 ? .16 : .09, C.than);
    net(c, vienLung, .065);
  },
  // Gà Mái: chùm lông lá xoè như cái quạt, mỗi chiếc một màu
  ga(c, tt) {
    LONG_GA.forEach(([q, d, m], i) => { c.save(); c.translate(q * .16, .12); c.rotate(-q + .05 * sin((tt.t || 0) * 2.4 + i)); c.scale(1, d);
      hinh(c, C[m], c => { c.moveTo(-.1, -.06); c.bezierCurveTo(-.24, .4, -.2, .8, .06, 1.12); c.bezierCurveTo(.26, .8, .24, .4, .1, -.06); c.closePath(); }, .06);
      if (ro(22)) gop(c, 'dga', C.than, v => { v.thon(0, .1, -.01, .5, .05, 1.0, .035); for (let i = 0; i < 4; i++) { const y = .3 + .17 * i; v.thon(0, y, -.06, y + .06, -.12, y + .14, .028); v.thon(.01, y, .08, y + .05, .14, y + .13, .028); } }); c.restore(); });
    hinh(c, C.son, c => { c.moveTo(-.42, -.12); c.bezierCurveTo(-.44, .12, -.36, .26, -.24, .22); c.quadraticCurveTo(-.18, .38, -.08, .26); c.quadraticCurveTo(0, .42, .09, .26); c.quadraticCurveTo(.2, .38, .25, .22); c.bezierCurveTo(.36, .26, .44, .12, .42, -.12); }, .07);
    if (ro(24)) gop(c, 'dgaphao', C.nau, v => { for (const x of [-.26, -.09, .09, .26]) v.thon(x, -.04, x * 1.08, .06, x * 1.05, .16, .05); });
  },
  // Lươn: trơn loáng, chót bẹt như mái chèo, nhớt nhỏ xuống
  luon(c, tt) {
    const t = tt.t || 0, g = (t * .5) % 1;
    lung(0, -.12, 1.57, 1.85, s => .95 * sin(s * 6.6 + .5 * s * sin(t * 1.6)) * Math.min(1, s * 4) * .8, s => s < .56 ? .19 - .13 * s : .117 + .13 * sin(Math.min(1, (s - .56) / .4) * PI) - .22 * Math.max(0, s - .86));
    giotRoi(c, LUNG.x[32], LUNG.y[32] + .1 + Math.max(0, g - .5) * .5, .06 * Math.min(1, g * 2.4), C.ma);
    to(c, C.sim, vienLung, .035, .025); c.lineCap = 'round'; c.lineWidth = .075; c.strokeStyle = C.hoe; c.beginPath(); doc(-.5, 0, 28)(c); c.stroke();
    if (ro(18)) { c.lineWidth = .045; c.strokeStyle = C.diep; c.beginPath(); doc(.45, 3, 11)(c); doc(.45, 14, 17)(c); doc(.42, 23, 27)(c); c.stroke(); }
    net(c, vienLung, .07);
  },
  // Cáo: cây chổi lông to, chót trắng
  cao(c, tt) {
    du(c, 0, 0, .09 * sin((tt.t || 0) * 2.1), () => {
      hinh(c, C.dat, DUOI_CAO, .075);
      hinh(c, C.diep, c => { c.moveTo(-.5, 1.06); c.quadraticCurveTo(-.4, 1.02, -.34, 1.12); c.quadraticCurveTo(-.24, .98, -.14, 1.1); c.quadraticCurveTo(-.02, .96, .08, 1.1); c.quadraticCurveTo(.2, .98, .28, 1.1); c.quadraticCurveTo(.38, 1.0, .46, 1.04); c.bezierCurveTo(.4, 1.3, .22, 1.46, .1, 1.68); c.bezierCurveTo(-.14, 1.46, -.42, 1.34, -.5, 1.06); }, .055);
      if (ro(24)) gop(c, 'dcao', C.than, v => { v.thon(-.36, .6, -.42, .78, -.38, .96, .05); v.thon(-.2, .42, -.28, .64, -.24, .86, .05); v.thon(.28, .5, .36, .7, .32, .92, .05); v.thon(.02, .3, 0, .56, .04, .82, .045); });
    });
  },
  // Nhồng: năm chiếc lông thẳng đuột, chót trắng, xếp như nan quạt gấp
  nhong(c, tt) {
    LONG_NHONG.forEach(([x, d], i) => { c.save(); c.translate(x * .7, .1); c.rotate(-x * .55 + .03 * sin((tt.t || 0) * 3 + i)); hinh(c, C.cham, c => { c.moveTo(-.12, -.1); c.lineTo(-.15, d - .1); c.quadraticCurveTo(-.14, d + .02, 0, d + .03); c.quadraticCurveTo(.14, d + .02, .15, d - .1); c.lineTo(.12, -.1); c.closePath(); }, .055); to(c, C.diep, c => { c.moveTo(-.115, d - .2); c.quadraticCurveTo(0, d - .26, .115, d - .2); c.lineTo(.115, d - .06); c.quadraticCurveTo(0, d - .02, -.115, d - .06); c.closePath(); }, 0, 0); if (ro(24)) thon(c, 0, .3, .005, d * .6, 0, d - .3, .035, C.go); c.restore(); });
    hinh(c, C.cham, c => { c.moveTo(-.4, -.12); c.bezierCurveTo(-.44, .14, -.34, .34, -.22, .3); c.quadraticCurveTo(-.12, .46, 0, .34); c.quadraticCurveTo(.12, .46, .22, .3); c.bezierCurveTo(.34, .34, .44, .14, .4, -.12); }, .07);
    if (ro(24)) gop(c, 'dnhong', C.go, v => { for (const x of [-.24, -.08, .08, .24]) v.thon(x, -.02, x * 1.06, .08, x, .2, .05); });
  },
  // Lợn: cái mông hồng có khoáy, đuôi xoắn lò xo
  lon(c, tt) {
    const t = tt.t || 0, k = 1 + .1 * sin(t * 6);
    c.save(); c.translate(0, .34); c.rotate(.06 * sin(t * 3)); c.scale(1, k);
    for (const truoc of [0, 1]) for (let i = 0; i < 4; i++) { const y = .1 + i * .27, r = .25 - i * .035; ong(c, C.sen, c => { for (let j = 0; j <= 8; j++) { const a = (truoc ? PI : 0) + j / 8 * PI, x = cos(a) * r, z = y + (a - (truoc ? 0 : 0)) / (2 * PI) * .27 + sin(a) * -.05; j ? c.lineTo(x, z) : c.moveTo(x, z); } }, .125, .05); }
    c.restore();
    hinh(c, C.sen, c => { c.moveTo(-.58, -.12); c.bezierCurveTo(-.7, .26, -.42, .56, -.06, .46); c.quadraticCurveTo(0, .42, .06, .46); c.bezierCurveTo(.42, .56, .7, .26, .58, -.12); }, .075);
    gop(c, 'dlon', C.son, v => { xoay(v, -.32, .18, .17, -1); xoay(v, .32, .18, .17, 1); });
  },
  // Chó Cứu Hộ: đuôi vẫy tít, còn mắc nguyên cái phao
  cho(c, tt) {
    const t = tt.t || 0, X = 0, Y = .66;
    const phao = (a, b, ten) => { hinh(c, C.son, c => { c.arc(X, Y, .45, a, b); c.arc(X, Y, .24, b, a, true); c.closePath(); }, .06); gop(c, 'dphao' + ten, C.diep, v => { for (const g of [.78, 2.36, 3.92, 5.5]) if (g > a && g < b) v.duong(p => { p.arc(X, Y, .43, g - .22, g + .22); p.arc(X, Y, .265, g + .22, g - .22, true); p.closePath(); }); }); };
    phao(0, PI, 'duoi');
    lung(0, -.12, 1.57, 1.76, s => (.3 + .55 * s) * sin(t * 10 - s * 1.2) * .5 + .3 * s, s => .15 + .07 * sin(s * PI) - .12 * s ** 4);
    to(c, C.hoe, vienLung, .035, .025); if (ro(22)) for (const i of [12, 17, 22]) khoang(c, i, .045, C.dat);
    c.fillStyle = C.diep; c.beginPath(); for (let i = 26; i <= 32; i++) { const r = LUNG.r[i] * .92; i > 26 ? c.lineTo(LUNG.x[i] - sin(LUNG.g[i]) * r, LUNG.y[i] + cos(LUNG.g[i]) * r) : c.moveTo(LUNG.x[i] - sin(LUNG.g[i]) * r, LUNG.y[i] + cos(LUNG.g[i]) * r); } for (let i = 32; i >= 26; i--) { const r = LUNG.r[i] * .92; c.lineTo(LUNG.x[i] + sin(LUNG.g[i]) * r, LUNG.y[i] - cos(LUNG.g[i]) * r); } c.closePath(); c.fill();
    net(c, vienLung, .07); phao(PI, 2 * PI, 'tren');
  },
  // Khỉ: đuôi dài cuộn trôn ốc, ôm khư khư quả chuối
  khi(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 2.7, s => .5 * sin(s * 4.2 + .2) + .07 * sin(t * 2.2 - s * 3) - (s > .44 ? (s - .44) * 15 : 0), s => .105 - .03 * s);
    const x = LUNG.x[29], y = LUNG.y[29];
    hinh(c, C.hoe, c => { c.moveTo(x - .5, y - .14); c.bezierCurveTo(x - .46, y + .2, x - .1, y + .36, x + .34, y + .16); c.lineTo(x + .44, y + .2); c.lineTo(x + .42, y + .08); c.bezierCurveTo(x + .16, y + .08, x - .14, y + .04, x - .32, y - .2); c.lineTo(x - .42, y - .26); c.closePath(); }, .06); if (ro(22)) thon(c, x - .38, y - .08, x - .16, y + .16, x + .26, y + .14, .04, C.dat);
    to(c, C.nau, vienLung, .03, .022); if (ro(26)) for (let i = 3; i < 28; i += 3) khoang(c, i, .03, C.dat);
    net(c, vienLung, .06);
  },
  // Bồ Nông: đôi chân màng đạp vịt
  bn(c, tt) {
    const t = tt.t || 0;
    for (const s of HAI) { const k = sin(t * 4 + (s > 0 ? PI : 0)); du(c, s * .24, 0, .1 * k, () => {
      ong(c, C.hoe, c => { c.moveTo(s * .24, -.12); c.lineTo(s * .24, .92 + .12 * s); }, .11, .055); hinh(c, C.hoe, bau(s * .24, .46 + .06 * s, .1, .085), .05);
      c.save(); c.translate(s * .24, .9 + .12 * s); c.rotate(.16 * k); hinh(c, C.hoe, c => { c.moveTo(0, -.1); c.bezierCurveTo(-.12, .1, -.32, .26, -.4, .46); c.quadraticCurveTo(-.26, .4, -.17, .54); c.quadraticCurveTo(-.06, .44, 0, .6); c.quadraticCurveTo(.06, .44, .17, .54); c.quadraticCurveTo(.26, .4, .4, .46); c.bezierCurveTo(.32, .26, .12, .1, 0, -.1); }, .06); gop(c, 'dbn', C.dat, v => { v.thon(-.03, .02, -.2, .24, -.34, .4, .05); v.thon(0, .02, 0, .3, 0, .5, .05); v.thon(.03, .02, .2, .24, .34, .4, .05); }); c.restore(); }); }
    hinh(c, C.diep, c => { c.moveTo(-.54, -.12); c.quadraticCurveTo(-.5, .16, -.36, .1); c.quadraticCurveTo(-.3, .28, -.17, .14); c.quadraticCurveTo(-.08, .34, .02, .16); c.quadraticCurveTo(.1, .32, .2, .14); c.quadraticCurveTo(.32, .26, .38, .08); c.quadraticCurveTo(.5, .14, .54, -.12); }, .065);
  },
  // Bò: sợi thừng dài, đầu là túm lông như cái phất trần, có con ruồi vo ve
  bo(c, tt) {
    const t = tt.t || 0, q = .2 * sin(t * 2.6);
    du(c, 0, 0, q * .5, () => {
      ong(c, C.dat, c => { c.moveTo(0, -.12); c.bezierCurveTo(.16, .3, -.14, .6, .02, 1.02); }, .1, .055);
      du(c, .02, 1.0, q, () => { hinh(c, C.nau, c => { c.moveTo(-.08, .94); c.bezierCurveTo(-.34, 1.12, -.34, 1.4, -.2, 1.62); c.quadraticCurveTo(-.12, 1.56, -.08, 1.5); c.quadraticCurveTo(-.02, 1.66, .06, 1.74); c.quadraticCurveTo(.12, 1.62, .14, 1.52); c.quadraticCurveTo(.2, 1.58, .3, 1.58); c.bezierCurveTo(.4, 1.34, .34, 1.1, .12, .94); c.closePath(); }, .065); if (ro(22)) gop(c, 'dbo', C.dat, v => { v.thon(-.1, 1.08, -.2, 1.24, -.18, 1.42, .05); v.thon(.02, 1.08, 0, 1.3, .05, 1.52, .05); v.thon(.12, 1.08, .24, 1.24, .22, 1.42, .05); }); });
    });
    if (ro(18)) { const x = .42 + .1 * sin(t * 5), y = .62 + .12 * cos(t * 7); for (const s of HAI) hinh(c, C.diep, bau(x + s * .06, y - .06, .06, .035, s * -.7 + .3 * sin(t * 40)), .024); to(c, C.than, bau(x, y, .05, .065), 0, 0); }
  },
  // Trăn: thân gấm xếp khoanh như thúng, chót đuôi thò ra ngoe nguẩy
  tran(c, tt) {
    const t = tt.t || 0, x = 1 - .035 * Math.max(0, sin(t * 1.8));
    du(c, 0, 0, .03 * sin(t * 1.6), () => {
      du(c, .2, 1.24, .16 * sin(t * 3.2), () => hinh(c, C.go, CHOT_TRAN, .06));
      hinh(c, C.go, c => { c.moveTo(-.22, -.12); c.lineTo(-.24, .4); c.lineTo(.24, .4); c.lineTo(.22, -.12); }, .07);
      hinh(c, C.go, KHOANH_TRAN(.46, .98, 1.36), .07); c.save(); c.scale(x, 1); hinh(c, C.go, KHOANH_TRAN(.6, .6, 1.04), .07); c.restore(); hinh(c, C.go, KHOANH_TRAN(.52, .24, .66), .07);
      gop(c, 'dtran', C.hoe, v => { hoaGam(v, 0, .45, .13); hoaGam(v, -.3, .45, .1); hoaGam(v, .3, .45, .1); hoaGam(v, -.19, .82, .13); hoaGam(v, .19, .82, .13); hoaGam(v, 0, 1.17, .11); hoaGam(v, -.26, 1.17, .08); hoaGam(v, .26, 1.17, .08); hoaGam(v, 0, .06, .11); });
      if (ro(20)) gop(c, 'dtrannhuy', C.son, v => { for (const [a, b] of [[0, .45], [-.19, .82], [.19, .82], [0, 1.17], [0, .06]]) v.cham(a, b, .042); });
    });
  },
  // Cá Sấu: dày ở gốc, hai mép răng cưa
  sau(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 1.86, s => .34 * sin(s * 3.6 + .3) + .12 * s * sin(t * 1.9 - s * 3), s => .33 * (1 - s) ** .9 + .02);
    hinh(c, C.nau, c => { for (const s of HAI) for (let i = 2; i < 29; i += 4) { const g = LUNG.g[i], r = LUNG.r[i], x = LUNG.x[i] - sin(g) * r * .8 * s, y = LUNG.y[i] + cos(g) * r * .8 * s, d = .2 - .0035 * i, w = .1; c.moveTo(x - cos(g) * w, y - sin(g) * w); c.lineTo(x - sin(g) * d * s + cos(g) * .1, y + cos(g) * d * s + sin(g) * .1); c.lineTo(x + cos(g) * w, y + sin(g) * w); c.closePath(); } }, .05);
    to(c, C.go, vienLung, .035, .025); for (let i = 4; i < 30; i += 4) khoang(c, i, .06, C.than); if (ro(24)) for (let i = 6; i < 26; i += 4) to(c, C.ma, bau(LUNG.x[i], LUNG.y[i], LUNG.r[i] * .3, LUNG.r[i] * .22), 0, 0);
    net(c, vienLung, .075);
  },
  // Hổ: dày đều, vằn than to bản, chót đen, ve vẩy chậm rãi ra vẻ ông lớn
  ho(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 2.0, s => .72 * sin(s * 5.6 - .2) + .16 * s * sin(t * 1.7 - s * 3), s => .165 + .02 * s);
    to(c, C.hoe, vienLung, .035, .025); for (let i = 2; i < 25; i += 4) khoang(c, i, .15, C.than);
    c.fillStyle = C.than; c.beginPath(); for (let i = 27; i <= 32; i++) c.lineTo(LUNG.x[i] - sin(LUNG.g[i]) * LUNG.r[i], LUNG.y[i] + cos(LUNG.g[i]) * LUNG.r[i]); c.arc(LUNG.x[32], LUNG.y[32], LUNG.r[32], LUNG.g[32] + 1.57, LUNG.g[32] - 1.57, true); for (let i = 32; i >= 27; i--) c.lineTo(LUNG.x[i] + sin(LUNG.g[i]) * LUNG.r[i], LUNG.y[i] - cos(LUNG.g[i]) * LUNG.r[i]); c.fill();
    if (ro(24)) { c.lineCap = 'round'; c.lineWidth = .045; c.strokeStyle = C.diep; c.beginPath(); doc(.5, 0, 3)(c); doc(.5, 8, 11)(c); doc(.5, 28, 31)(c); c.stroke(); }
    net(c, vienLung, .07);
  },
  // Voi: đầu voi đuôi chuột, dùng đúng cái đuôi Chuột của Họa sĩ 1
  voi: duoiChuot,
  // Cá Voi: cuống to rồi xoè ra cái quạt nước
  cavoi(c, tt) {
    const t = tt.t || 0, v = sin(t * 2);
    du(c, 0, 0, .05 * v, () => {
      c.save(); c.translate(0, 1.0); c.scale(1, 1 + .1 * sin(t * 2 - .8)); c.translate(0, -1.0);
      hinh(c, C.cham, c => { c.moveTo(-.1, .92); c.bezierCurveTo(-.3, 1.0, -.62, .98, -.84, 1.26); c.bezierCurveTo(-.66, 1.54, -.3, 1.6, 0, 1.42); c.bezierCurveTo(.3, 1.6, .66, 1.54, .84, 1.26); c.bezierCurveTo(.62, .98, .3, 1.0, .1, .92); c.closePath(); }, .075);
      if (ro(20)) gop(c, 'dcavoi', C.diep, v => { for (const s of HAI) { v.thon(s * .12, 1.1, s * .4, 1.12, s * .68, 1.24, .05); v.thon(s * .1, 1.2, s * .3, 1.28, s * .52, 1.36, .045); } v.thon(0, 1.06, 0, 1.2, 0, 1.32, .045); }); c.restore();
      hinh(c, C.cham, c => { c.moveTo(-.34, -.12); c.bezierCurveTo(-.34, .4, -.14, .7, -.12, 1.0); c.quadraticCurveTo(0, 1.08, .12, 1.0); c.bezierCurveTo(.14, .7, .34, .4, .34, -.12); }, .075);
      if (ro(22)) gop(c, 'dcavoicuong', C.diep, v => { v.thon(-.14, -.08, -.14, .3, -.04, .7, .045); v.thon(.02, -.08, .02, .34, .01, .8, .045); v.thon(.18, -.08, .18, .3, .07, .66, .045); });
      gop(c, 'dcavoiha', C.tro, v => { v.cham(-.24, .12, .035); v.cham(.25, .3, .03); });
    });
  },
  // Rồng: ba khúc uốn đều kiểu thời Lý, vây vàng ở lưng mỗi khúc, chót là chùm lửa xanh
  rong(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 1.95, s => 1.02 * sin(s * 12.6) * Math.min(1, s * 6) + .14 * s * sin(t * 1.8 - s * 5), s => .185 - .11 * s);
    hinh(c, C.hoe, c => { for (const [i, b] of [[3, -1], [7, 1], [10, 1], [14, -1], [18, -1], [22, 1], [26, 1]]) { const g = LUNG.g[i], r = LUNG.r[i] * .7, x = LUNG.x[i] - sin(g) * r * b, y = LUNG.y[i] + cos(g) * r * b, d = .27 - .004 * i, u = -sin(g) * b, v = cos(g) * b; c.moveTo(x - cos(g) * .12, y - sin(g) * .12); c.quadraticCurveTo(x + u * d * .9, y + v * d * .9, x + u * d + cos(g) * .2, y + v * d + sin(g) * .2); c.quadraticCurveTo(x + u * d * .35 + cos(g) * .15, y + v * d * .35 + sin(g) * .15, x + cos(g) * .12, y + sin(g) * .12); c.closePath(); } }, .045);
    c.save(); c.translate(LUNG.x[30], LUNG.y[30]); c.rotate((LUNG.g[32] - 1.57) * .35);
    for (const [q, d, m] of [[1.15, .36, 'go'], [-1.15, .36, 'go'], [.6, .48, 'ma'], [-.6, .48, 'ma'], [0, .56, 'go']]) { c.save(); c.rotate(q + .07 * sin(t * 3 + q * 2)); c.scale(q < 0 ? -d : d, d); hinh(c, C[m], LUOI_LUA, .1); if (ro(26)) thon(c, 0, .12, -.1, .5, .1, .82, .05); c.restore(); } c.restore();
    to(c, C.son, vienLung, .035, .025); if (ro(18)) for (let i = 2; i < 30; i += 2) khoang(c, i, .035, C.nau);
    c.lineCap = 'round'; c.lineWidth = .05; c.strokeStyle = C.hoe; c.beginPath(); doc(0, 1, 29)(c); c.stroke();
    net(c, vienLung, .07);
  },
  // Tỳ Hưu: đuôi nghê ngọc cuộn ba khoáy như đám mây, buộc chỉ đỏ đeo đồng tiền
  tyhuu(c, tt) {
    const t = tt.t || 0;
    du(c, 0, 0, .05 * sin(t * 1.7), () => {
      du(c, 0, 1.0, .14 * sin(t * 1.7 - .9), () => { net(c, c => { c.moveTo(0, .98); c.lineTo(0, 1.3); }, .06, C.son); hinh(c, C.hoe, tron(0, 1.42, .19), .06); gop(c, 'dtyhuuxu', C.than, v => v.duong(p => p.rect(-.06, 1.36, .12, .12))); if (ro(24)) gop(c, 'dtyhuutua', C.son, v => { for (const x of [-.05, 0, .05]) v.thon(x * .6, 1.6, x, 1.68, x * 1.5, 1.76, .045); }); });
      hinh(c, C.go, c => { c.moveTo(-.17, -.12); c.bezierCurveTo(-.16, .1, -.2, .18, -.34, .22); c.bezierCurveTo(-.62, .26, -.66, .66, -.4, .7); c.bezierCurveTo(-.42, .92, -.2, .96, -.12, .86); c.quadraticCurveTo(-.06, 1.0, 0, 1.12); c.quadraticCurveTo(.06, 1.0, .12, .86); c.bezierCurveTo(.2, .96, .42, .92, .4, .7); c.bezierCurveTo(.66, .66, .62, .26, .34, .22); c.bezierCurveTo(.2, .18, .16, .1, .17, -.12); }, .075);
      gop(c, 'dtyhuu', C.ma, v => { xoay(v, -.32, .46, .18, -1); xoay(v, .32, .46, .18, 1); xoay(v, 0, .7, .15, 1); v.thon(0, -.04, .01, .18, 0, .44, .06); v.thon(-.09, -.04, -.09, .1, -.14, .24, .04); v.thon(.09, -.04, .09, .1, .14, .24, .04); });
    });
  },
  // Rắn Nuốt Đuôi: thòng lọng kín, cái đuôi đang nằm trong chính mồm mình
  oro(c, tt) {
    const t = tt.t || 0;
    du(c, 0, 0, .05 * sin(t * 1.5), () => {
      gop(c, 'dorovien', C.than, v => VAY_ORO(v, .045)); gop(c, 'dorovay', C.son, v => VAY_ORO(v, 0));
      hinh(c, C.cham, VONG_ORO, .07); gop(c, 'dorohoa', C.hoe, v => { for (const [x, y, r] of [[.44, .08, .062], [.57, .36, .058], [.63, .64, .052], [.6, .92, .046], [.47, 1.18, .036]]) v.duong(p => { p.arc(x, y, r, 0, 2 * PI); p.closePath(); p.moveTo(x + r * .55, y); p.arc(x, y, r * .55, 0, 2 * PI, true); p.closePath(); }); v.thon(.5, .14, .5, .24, .53, .3, .03); v.thon(.62, .42, .6, .5, .61, .57, .03); v.thon(.64, .7, .6, .78, .62, .86, .028); });
      hinh(c, C.cham, CO_ORO, .07); gop(c, 'dorohoa2', C.hoe, v => { for (const [x, y, r] of [[-.36, .08, .062], [-.47, .36, .062], [-.5, .64, .062]]) v.duong(p => { p.arc(x, y, r, 0, 2 * PI); p.closePath(); p.moveTo(x + r * .55, y); p.arc(x, y, r * .55, 0, 2 * PI, true); p.closePath(); }); v.thon(-.4, .14, -.4, .24, -.45, .3, .03); v.thon(-.5, .42, -.46, .5, -.5, .57, .03); });
      // cái đầu chúc xuống, ngậm đúng chót đuôi
      const k = .06 + .06 * Math.max(0, sin(t * 3.4));
      du(c, -.4, 1.16, k, () => hinh(c, C.cham, c => { c.moveTo(-.42, 1.24); c.bezierCurveTo(-.36, 1.46, -.06, 1.62, .16, 1.56); c.bezierCurveTo(.26, 1.52, .24, 1.42, .14, 1.42); c.bezierCurveTo(-.04, 1.42, -.2, 1.32, -.24, 1.18); c.closePath(); }, .055));
      du(c, -.4, 1.0, -k, () => { hinh(c, C.cham, c => { c.moveTo(-.66, 1.02); c.bezierCurveTo(-.64, .8, -.36, .76, -.2, .84); c.bezierCurveTo(0, .92, .2, 1.02, .28, 1.14); c.bezierCurveTo(.34, 1.26, .22, 1.32, .12, 1.28); c.bezierCurveTo(-.06, 1.26, -.2, 1.24, -.3, 1.32); c.bezierCurveTo(-.5, 1.36, -.66, 1.22, -.66, 1.02); }, .065); for (const x of [.1, -.06]) hinh(c, C.diep, c => { c.moveTo(x - .04, 1.24); c.lineTo(x + .045, 1.27); c.lineTo(x - .01, 1.38); c.closePath(); }, .028); mat(c, -.34, 1.02, .13, tt.nx === undefined ? .6 : tt.nx, tt.ny === undefined ? .7 : tt.ny, tt.nham, { mi: C.cham }); if (ro(20)) { to(c, C.than, bau(.17, 1.13, .028, .02, .6), 0, 0); thon(c, -.5, .86, -.34, .78, -.18, .88, .045); } });
    });
  },
  // Thao Thiết: đuôi đồng khắc hồi văn, mà chót đuôi cũng là một cái mồm
  thao(c, tt) {
    const t = tt.t || 0, h = .5 + .5 * sin(t * 4.4), m = .1 + .34 * h * h;
    du(c, 0, 0, .06 * sin(t * 1.8), () => {
      hinh(c, C.sim, c => { c.moveTo(-.27, -.12); c.bezierCurveTo(-.26, .24, -.17, .42, -.15, .8); c.lineTo(.15, .8); c.bezierCurveTo(.17, .42, .26, .24, .27, -.12); }, .07);
      gop(c, 'dthao', C.hoe, v => { hoiVan(v, 0, .06, .12, 1, 1, .036); hoiVan(v, 0, .36, .1, -1, 1, .032); hoiVan(v, 0, .62, .08, 1, 1, .028); });
      c.save(); c.translate(0, 1.14);
      to(c, C.nau, tron(0, .02, .3), 0, 0); to(c, C.sen, bau(0, .1, .16, .1), 0, 0);
      for (const s of HAI) { c.save(); c.rotate(-s * m); gop(c, 'dthaorv' + s, C.than, v => RANG_THAO(v, s, .025)); gop(c, 'dthaor' + s, C.diep, v => RANG_THAO(v, s, 0));
        hinh(c, C.sim, c => { c.moveTo(0, -.36); c.bezierCurveTo(s * .36, -.4, s * .5, -.06, s * .42, .2); c.bezierCurveTo(s * .38, .38, s * .22, .46, s * .06, .46); c.bezierCurveTo(s * .14, .34, s * .16, .24, s * .15, .12); c.bezierCurveTo(s * .14, -.02, s * .08, -.1, 0, -.12); c.closePath(); }, .065);
        mat(c, s * .26, -.1, .085, tt.nx || 0, tt.ny || .3, tt.nham, { mi: C.sim }); if (ro(20)) hinh(c, C.hoe, c => { c.moveTo(s * .1, -.24); c.quadraticCurveTo(s * .24, -.36, s * .42, -.22); c.quadraticCurveTo(s * .26, -.26, s * .1, -.24); }, .03); c.restore(); }
      c.restore();
    });
  },
};
const CHOT_TRAN = thuon(cb(.1, 1.2, .3, 1.36, .5, 1.42, .52, 1.68), t => .12 * (1 - t) + .02, 12);
// vây lửa quanh thòng lọng của rắn nuốt đuôi (e > 0: bản to hơn làm viền)
function VAY_ORO(v, e) { for (const [x, y, q, k] of [[.6, .06, -.35, .2], [.77, .4, -.12, .19], [.81, .76, .12, .17], [.7, 1.12, .6, .15], [.44, 1.42, 1.1, .12], [-.5, .06, 3.5, .2], [-.66, .4, 3.2, .2], [-.7, .74, 3.0, .18]]) v.duong(p => { const a = cos(q), b = sin(q), w = .1 + e, h = k + e * 1.6; p.moveTo(x - b * w - a * .06, y + a * w - b * .06); p.quadraticCurveTo(x + a * h * .5 - b * w, y + b * h * .5 + a * w, x + a * h + b * .1, y + b * h - a * .1); p.quadraticCurveTo(x + a * h * .4 + b * w, y + b * h * .4 - a * w, x + b * w - a * .06, y - a * w - b * .06); p.closePath(); }); }
function RANG_THAO(v, s, e) { v.duong(p => { for (const [y, h] of [[.02, .12], [.16, .14], [.3, .11]]) { p.moveTo(s * .17, y - .07 - e); p.lineTo(s * (.17 - h) - s * e * 1.6, y); p.lineTo(s * .17, y + .07 + e); p.closePath(); } }); }
