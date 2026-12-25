// CON VẬT, NỬA SAU (tiếp): họ nhà dài (rắn, lươn, trăn) và bốn huyền thoại (rắn nuốt đuôi, rồng, tỳ hưu, thao thiết).
// Năm con dài phải khác nhau ngay từ bóng đen: rắn = vòng + đầu ngồi trên, lươn = thắt nút, trăn = xếp khoanh, rắn nuốt đuôi = vòng kín có vây, rồng = vành sóng + bờm.
import { C, P, to, net, hinh, thon, tron, bau, mat, doiMat, mieng, bung, ong, gop, maHong, vanIn, ro } from './kit.js';
import { sin, cos, PI, HAI, cb, noi, phap, deu, nhon, thuon, vanNgang, xoay, hoaGam, dongXu, hoiVan, vayLua, xoanOc, LUOI_LUA, vanh, tho, maPhong, maPhong1, haMom, hong, binhThuong, THAN } from './dao_b.js';

export const CON2 = {};

// ===================================================== HỌ NHÀ DÀI =================================================
// RẮN · Hài: rắn quấn khăn rằn. Đầu bẹt cười toe, hàm dưới tháo khớp được nên há to hơn cả người.
const DUOI_RAN = thuon(cb(.5, .98, 1.02, 1.22, 1.36, 1.02, 1.22, .52), nhon(.15, .012), 16);
CON2.ran = {
  bung: [0, .17, .67], mieng: [-.42, -.88, .32],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.6, 1); c.rotate(sin(t * 2.3) * .07); c.translate(-.6, -1); hinh(c, C.hoe, DUOI_RAN, .06); if (ro(20)) gop(c, 'ran.duoi', C.son, v => { v.cham(1.03, 1.05, .055, .08, .3); v.cham(1.18, .92, .045, .065, 1.2); v.cham(1.22, .75, .032, .05, 1.5); }); c.restore();
    hinh(c, C.hoe, tron(0, .16, .97), .085); vanIn(c, 'ranran', .8, .98);
    gop(c, 'ran.dom', C.son, v => { for (let i = 0; i < 15; i++) { const a = -1.0 + i * .3, r = .86, k = i % 2 ? .6 : 1; v.duong(p => { for (let j = 0; j < 4; j++) { const g = a + j * PI / 2, e = (j % 2 ? .1 : .08) * k; p[j ? 'lineTo' : 'moveTo'](cos(a) * r + cos(g) * e, .16 + sin(a) * r + sin(g) * e); } p.closePath(); }); } });
    bung(c, 0, .17, .67); this.dau(c, tt); this.khan(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = Math.max(tt.mo || 0, tt.chin ? .3 : 0), len = .5 * mo, xuong = .38 * mo;
    c.save(); c.translate(0, tho(tt, 1.6) - .07 * mo); c.rotate(sin(t * 1.1) * .012);
    const le = binhThuong(tt) ? Math.max(0, sin(t * 2.2)) ** 3 : 0; // lưỡi thè theo nhịp
    if (le > .02) { c.save(); c.translate(-.74, -.85); c.rotate(sin(t * 16) * .12); c.scale(le, 1); hinh(c, C.son, c => { c.moveTo(.06, -.025); c.lineTo(-.18, -.02); c.lineTo(-.34, -.12); c.lineTo(-.25, .01); c.lineTo(-.34, .12); c.lineTo(-.18, .035); c.lineTo(.06, .03); c.closePath(); }, .03); c.restore(); }
    if (mo > .05) hong(c, .32, -.88, .88, xuong, len);
    c.save(); c.translate(.32, -.86); c.rotate(-xuong); // hàm dưới
    if (mo > .05) hinh(c, C.sen, c => { c.moveTo(-.1, .0); c.bezierCurveTo(-.36, -.14, -.6, -.12, -.8, -.05); c.lineTo(-.96, -.15); c.lineTo(-.9, -.02); c.lineTo(-1.0, .04); c.bezierCurveTo(-.7, .08, -.3, .1, -.1, .0); }, .035);
    hinh(c, C.hoe, c => { c.moveTo(.04, -.18); c.bezierCurveTo(-.3, .0, -.8, -.03, -1.02, -.06); c.bezierCurveTo(-1.1, .06, -.98, .17, -.8, .21); c.bezierCurveTo(-.4, .3, .1, .3, .16, .04); c.quadraticCurveTo(.18, -.1, .04, -.18); }, .065); c.restore();
    c.save(); c.translate(.32, -.9); c.rotate(len); c.translate(-.32, .9); // nửa đầu trên
    if (mo > .05) for (const x of [-.6, -.36]) hinh(c, C.diep, c => { c.moveTo(x - .055, -.96); c.quadraticCurveTo(x - .055, -.8, x + .04, -.68); c.quadraticCurveTo(x + .07, -.82, x + .07, -.95); c.closePath(); }, .035);
    hinh(c, C.hoe, c => { c.moveTo(.44, -.84); c.bezierCurveTo(.54, -1.16, .32, -1.42, .02, -1.42); c.bezierCurveTo(-.3, -1.44, -.6, -1.3, -.78, -1.1); c.bezierCurveTo(-.88, -.98, -.82, -.86, -.7, -.88); c.bezierCurveTo(-.4, -.8, 0, -.76, .24, -.86); c.bezierCurveTo(.32, -.89, .4, -.88, .44, -.84); }, .075);
    gop(c, 'ran.tran', C.son, v => { v.cham(.3, -1.1, .05, .07, -.3); v.cham(.35, -.97, .03, .045, -.2); v.cham(.22, -1.26, .035, .05, -.6); }); // hoa văn sau gáy
    if (ro(20)) { to(c, C.than, bau(-.7, -1.04, .03, .02, -.5), 0, 0); if (mo < .05) thon(c, .2, -.86, .3, -.92, .3, -1.0, .045); }
    maHong(c, .1, -.98, .085);
    mat(c, -.4, -1.23, .175, tt.nx, tt.ny, tt.nham, { mi: C.hoe }); mat(c, -.02, -1.27, .19, tt.nx, tt.ny, tt.nham, { mi: C.hoe });
    c.restore();
    if (tt.phong > .1) { hinh(c, C.hoe, bau(-.24, -.84, .3 * tt.phong + .1, .2 * tt.phong + .06), .05); mieng(c, -.68, -.86, .2, tt); }
    c.restore();
  },
  khan(c, tt) { // khăn rằn: ca rô than trên nền giấy, hai đầu khăn vắt bên phải
    const g = sin((tt.t || 0) * 2.2) * .05;
    for (const [q, i] of [[g + .5, 0], [g * 1.4 + .08, 1]]) { c.save(); c.translate(.52, -.56); c.rotate(q - .3); hinh(c, C.diep, c => { c.moveTo(-.1, 0); c.lineTo(.1, -.04); c.lineTo(.2, .46); c.lineTo(-.08, .5); c.closePath(); }, .05); if (ro(16)) gop(c, 'ran.khan' + i, C.than, v => v.duong(p => { for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) if ((a + b) % 2) p.rect(-.08 + b * .075 + a * .012, .04 + a * .085, .07, .08); })); c.restore(); }
    hinh(c, C.diep, KHAN_RAN, .055); if (ro(16)) gop(c, 'ran.khanvong', C.than, v => { for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { const a = cbKhan(i / 9), b = cbKhan((i + .95) / 9), d = -.075 + j * .075, e = d + .07; v.duong(p => { p.moveTo(a[0] + a[2] * d, a[1] + a[3] * d); p.lineTo(b[0] + b[2] * d, b[1] + b[3] * d); p.lineTo(b[0] + b[2] * e, b[1] + b[3] * e); p.lineTo(a[0] + a[2] * e, a[1] + a[3] * e); p.closePath(); }); } });
    hinh(c, C.diep, bau(.52, -.6, .12, .1, .5), .05); if (ro(20)) gop(c, 'ran.nut', C.than, v => v.duong(p => { p.rect(.46, -.64, .06, .06); p.rect(.53, -.58, .06, .05); }));
  },
  truoc(c, tt) { vanh(c, this.bung, -.46); this.khan(c, tt); if ((tt.mo || 0) > .05 || tt.chin) this.dau(c, tt); },
};
const dKhan = cb(-.46, -.7, -.26, -.48, .24, -.46, .52, -.62), KHAN_RAN = thuon(dKhan, deu(.085), 14), cbKhan = t => { const [x, y] = dKhan(t), [a, b] = phap(dKhan, t); return [x, y, a, b]; };

// LƯƠN · nhớt loáng như men gốm. Hài: "lươn lẹo": thắt nút quanh bụng, mắt đảo lia lịa, mồm huýt sáo như không có chuyện gì.
const LUON_DUOI = thuon(noi(cb(-.62, -.36, -.3, -.72, .1, -.8, .5, -.86), cb(.5, -.86, .78, -.91, .94, -1.04, 1.04, -1.28)), t => t < .72 ? .165 - .09 * t : .1 + .08 * sin((t - .72) * PI / .28) - .28 * Math.max(0, t - .9), 28);
const LUON_CO = c => { c.moveTo(.855, -.02); c.bezierCurveTo(.76, -.48, .4, -1.02, -.06, -1.22); c.bezierCurveTo(-.36, -1.36, -.7, -1.42, -.9, -1.28); c.bezierCurveTo(-1.06, -1.18, -1.06, -1.0, -.94, -.9); c.bezierCurveTo(-.76, -.76, -.46, -.74, -.24, -.7); c.bezierCurveTo(.14, -.64, .62, -.46, .74, .02); };
CON2.luon = {
  bung: [0, .2, .67], mieng: [-.86, -1.0, .24],
  ve(c, tt) {
    const t = tt.t || 0, so = tt.so || 0;
    c.save(); c.translate(.2, -.8); c.rotate(sin(t * 2.6) * .07 - .14 * so); c.translate(-.2, .8); hinh(c, C.sim, LUON_DUOI, .07); if (ro(22)) gop(c, 'luon.duoi', C.diep, v => { v.thon(.2, -.93, .5, -.99, .74, -1.03, .035); v.thon(.96, -1.14, 1.02, -1.19, 1.05, -1.26, .03); }); c.restore();
    hinh(c, C.ma, VUNG_NHOT, .055); if (ro(22)) gop(c, 'luon.nhot', C.diep, v => { v.thon(-.84, 1.04, -.7, .96, -.52, .97, .04); v.cham(.92, 1.05, .045, .03); v.cham(.78, 1.09, .025); }); // vũng nhớt nó ngồi lên
    hinh(c, C.sim, tron(0, .19, .92), .085);
    to(c, C.sim, bau(-.6, -.42, .17, .1, -.7), 0, 0); // gốc đuôi tan vào thân
    c.lineWidth = .07; c.strokeStyle = C.hoe; c.beginPath(); c.arc(0, .2, .79, 0, 6.3); c.stroke(); // bụng vàng
    if (ro(20)) gop(c, 'luon.loang', C.diep, v => { v.thon(-.84, .02, -.86, -.3, -.61, -.51, .055); v.thon(-.86, .3, -.88, .2, -.86, .12, .042); v.thon(.6, .82, .75, .68, .83, .5, .038); });
    bung(c, 0, .2, .67); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = Math.max(tt.mo || 0, tt.chin ? .5 : 0), ngo = tt.so ? 0 : Math.round(sin(t * 1.4)) * .8; // liếc trái liếc phải
    c.save(); c.translate(.82, -.02); c.rotate(sin(t * 1.9) * .014 + .03 * mo); c.translate(-.82, .02);
    hinh(c, C.sim, LUON_CO, .08);
    if (ro(20)) gop(c, 'luon.co', C.diep, v => { v.thon(-.34, -1.16, -.02, -1.04, .26, -.86, .045); v.thon(.36, -.78, .46, -.7, .52, -.6, .04); }); if (ro(24)) gop(c, 'luon.mang', C.than, v => { v.thon(-.3, -.98, -.24, -.9, -.28, -.8, .04); v.thon(-.2, -.96, -.14, -.88, -.18, -.8, .035); });
    if (mo > .05) { const w = .13 + .13 * mo, h = .1 + .24 * mo; hinh(c, C.sim, bau(-.88, -.98, w + .07, h + .07, .2), .06); to(c, C.nau, bau(-.89, -.98, w, h, .2), 0, 0); if (ro(16)) { to(c, C.than, bau(-.87, -1.02, w * .5, h * .4, .2), 0, 0); to(c, C.sen, bau(-.89, -.98 + h * .62, w * .6, h * .28, .2), 0, 0); } net(c, bau(-.89, -.98, w, h, .2), .045); }
    else if (tt.vui > .7) mieng(c, -.82, -1.0, .17, tt); else if (tt.so > .3 || tt.xanh > .4) mieng(c, -.82, -.98, .15, tt);
    else { hinh(c, C.sen, bau(-1.0, -1.04, .07, .075), .045); to(c, C.than, bau(-1.02, -1.04, .028, .036), 0, 0); if (ro(20) && !(tt.phong > .3)) { const k = (t * 1.2) % 1; for (const [y, d] of [[-.1, .09], [.02, .12], [.14, .09]]) thon(c, -1.09 - .02 * k, -1.04 + y * .6, -1.12 - .02 * k, -1.04 + y * .8, -1.1 - d * .8 - .02 * k, -1.04 + y, .032); } } // chu môi huýt sáo
    maPhong1(c, -.68, -.9, .28, C.sim, tt.phong);
    mat(c, -.78, -1.23, .13, (tt.nx || 0) + ngo, tt.ny, tt.nham, { mi: C.sim, sup: .25 }); mat(c, -.48, -1.23, .14, (tt.nx || 0) + ngo, tt.ny, tt.nham, { mi: C.sim, sup: .25 });
    if (ro(20)) { thon(c, -.92, -1.39, -.8, -1.43, -.67, -1.38, .05); thon(c, -.6, -1.4, -.46, -1.43, -.34, -1.34, .05); }
    c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.5); },
};
const VUNG_NHOT = c => { c.moveTo(-.96, 1.06); c.bezierCurveTo(-1.0, .94, -.7, .9, -.5, .88); c.lineTo(.6, .88); c.bezierCurveTo(.9, .9, 1.12, .97, 1.06, 1.08); c.bezierCurveTo(1.0, 1.18, .82, 1.12, .66, 1.14); c.bezierCurveTo(.4, 1.18, .2, 1.16, 0, 1.15); c.bezierCurveTo(-.3, 1.16, -.5, 1.18, -.72, 1.14); c.bezierCurveTo(-.86, 1.13, -.94, 1.14, -.96, 1.06); };

// TRĂN · trăn gấm: vảy dệt thành hoa gấm. Hài: bà phú hộ, lấy chính đuôi mình vấn khăn, đeo chuỗi hạt, nốt ruồi duyên.
const khoanh = (x, y0, y1) => c => { const r = (y1 - y0) / 2, y = (y0 + y1) / 2; c.moveTo(-x + r, y0); c.lineTo(x - r, y0); c.bezierCurveTo(x + r * .25, y0, x + r * .25, y1, x - r, y1); c.lineTo(-x + r, y1); c.bezierCurveTo(-x - r * .25, y1, -x - r * .25, y0, -x + r, y0); };
CON2.tran = {
  bung: [0, .23, .66], mieng: [0, -.44, .29],
  ve(c, tt) {
    const t = tt.t || 0, xiet = 1 - .02 * Math.max(0, sin(t * 1.5)); // thỉnh thoảng siết nhẹ
    hinh(c, C.go, khoanh(1.08, .52, 1.08), .08); c.save(); c.scale(xiet, 1); hinh(c, C.go, khoanh(1.14, -.04, .58), .08); c.restore(); hinh(c, C.go, khoanh(.98, -.58, .04), .08); vanIn(c, 'tran', .8, .98);
    gop(c, 'tran.gam', C.hoe, v => { for (const s of HAI) { hoaGam(v, s * .78, -.28, .15); hoaGam(v, s * .925, .28, .16); hoaGam(v, s * .85, .79, .16); hoaGam(v, s * .56, .95, .08); hoaGam(v, s * .54, -.44, .085); } });
    if (ro(18)) gop(c, 'tran.nhuy', C.son, v => { for (const s of HAI) { v.cham(s * .78, -.28, .055, .045); v.cham(s * .925, .28, .06, .05); v.cham(s * .85, .79, .06, .05); } });
    if (ro(30)) gop(c, 'tran.vay', C.than, v => { for (const s of HAI) { v.thon(s * .66, -.04, s * .79, -.02, s * .9, -.12, .04); v.thon(s * .78, .5, s * .95, .53, s * 1.05, .4, .045); v.thon(s * .6, 1.02, s * .83, 1.03, s * .98, .92, .045); } });
    bung(c, 0, .23, .66); this.dau(c, tt); this.chuoi(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0;
    c.save(); c.translate(0, tho(tt, 1.4) - .06 * mo);
    c.save(); c.translate(.48, -1.18); c.rotate(sin(t * 2.4) * .12 - .3 * (tt.so || 0)); hinh(c, C.go, DUOI_TRAN, .055); c.restore(); // chót đuôi vểnh ra như chót khăn
    hinh(c, C.go, bau(0, -1.05, .63, .38), .075); gop(c, 'tran.khan', C.hoe, v => { for (let i = 0; i < 9; i++) { const a = PI + (i + .5) / 9 * PI; v.thon(cos(a - .05) * .44, -1.04 + sin(a - .05) * .25, cos(a) * .54, -1.05 + sin(a) * .315, cos(a + .05) * .6, -1.05 + sin(a + .05) * .35, .055); } }); // khăn vấn bằng chính cái đuôi
    hinh(c, C.go, c => { c.moveTo(0, -1.3); c.bezierCurveTo(.28, -1.3, .42, -1.16, .46, -.95); c.bezierCurveTo(.5, -.74, .4, -.5, 0, -.48); c.bezierCurveTo(-.4, -.5, -.5, -.74, -.46, -.95); c.bezierCurveTo(-.42, -1.16, -.28, -1.3, 0, -1.3); }, .07);
    gop(c, 'tran.tran', C.hoe, v => { hoaGam(v, 0, -1.14, .1, PI / 2); }); if (ro(20)) gop(c, 'tran.trannhuy', C.son, v => v.cham(0, -1.14, .042));
    doiMat(c, 0, -.92, .23, .145, tt, { mi: C.hoe, sup: .42 });
    if (ro(22)) gop(c, 'tran.mi', C.than, v => { for (const s of HAI) { for (let i = 0; i < 3; i++) v.thon(s * (.345 + .02 * i), -.97 + .05 * i, s * (.415 + .02 * i), -1.02 + .055 * i, s * (.46 + .02 * i), -1.04 + .07 * i, .03); v.thon(s * .1, -1.08, s * .24, -1.17, s * .38, -1.08, .035); } v.cham(-.04, -.76, .018, .025); v.cham(.04, -.76, .018, .025); });
    maPhong(c, .28, -.64, .25, C.go, tt.phong); maHong(c, -.32, -.72, .07); maHong(c, .32, -.72, .07);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.63, .35, .62, mo, [[-.5, .17], [.5, .17]]);
    else if (binhThuong(tt)) { hinh(c, C.son, c => { c.moveTo(-.12, -.62); c.quadraticCurveTo(-.055, -.7, 0, -.655); c.quadraticCurveTo(.055, -.7, .12, -.62); c.quadraticCurveTo(0, -.51, -.12, -.62); }, .035); thon(c, -.12, -.62, 0, -.6, .12, -.62, .025); } // môi son trái tim
    else mieng(c, 0, -.62, .19, tt, { cong: .4 });
    if (ro(20)) to(c, C.than, tron(.2 + .16 * mo, -.62, .024), 0, 0); // nốt ruồi duyên
  },
  chuoi(c, tt) { if ((tt.mo || 0) > .35) return; c.save(); c.translate(0, tho(tt, 1.4)); for (let i = 0; i < 7; i++) { const a = PI * (.13 + .74 * i / 6), k = i === 3 ? 1.35 : 1; hinh(c, i === 3 ? C.son : C.diep, tron(cos(a) * .48, -.62 + sin(a) * .3, .058 * k), .032); } c.restore(); },
  truoc(c, tt) { vanh(c, this.bung, -.42); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 1.4) - .06 * tt.mo); this.mom(c, tt); c.restore(); } this.chuoi(c, tt); },
};
const DUOI_TRAN = thuon(cb(-.1, .1, .14, -.02, .24, -.12, .42, -.22), nhon(.14, .025), 12);

// ===================================================== CỠ 9: HUYỀN THOẠI ===========================================
// RẮN NUỐT ĐUÔI · thân đúc như vành trống đồng: vòng tròn tiếp tuyến cứ chạy mãi vào mồm. Hài: nhìn cái đuôi trong mồm mà không hiểu của ai.
const oroRong = a => .165 - .1 * a; // a: 0 ở cổ → 1 ở chót đuôi
const ORO = (() => { const R = .775, A = [], B = []; for (let i = 0; i <= 60; i++) { const k = i / 60, g = -1.95 - k * 5.62, w = oroRong(k) * 2; A.push(cos(g) * (R + w), .1 + sin(g) * (R + w)); B.push(cos(g) * R * .9, .1 + sin(g) * R * .9); } return c => { c.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) c.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) c.lineTo(B[i], B[i + 1]); c.closePath(); }; })();
CON2.oro = {
  bung: [0, .1, .68], mieng: [.4, -.72, .22],
  ve(c, tt) {
    const t = tt.t || 0;
    // vây lửa dọc sống lưng, nhỏ dần về đuôi
    gop(c, 'oro.vayvien', C.than, v => { for (let i = 1; i < 15; i++) { const k = i / 16, g = -1.95 - k * 5.35, r = .775 + oroRong(k) * 2 - .04, h = .3 - .16 * k; vayLua(v, g, r, h, .16 - .06 * k, .045); } });
    gop(c, 'oro.vay', C.son, v => { for (let i = 1; i < 15; i++) { const k = i / 16, g = -1.95 - k * 5.35, r = .775 + oroRong(k) * 2 - .04, h = .3 - .16 * k; vayLua(v, g, r, h, .16 - .06 * k, 0); } });
    hinh(c, C.cham, ORO, .08);
    c.save(); P(c, ORO); c.clip(); c.translate(0, .1); c.rotate((t * .22) % (2 * PI / 15)); gop(c, 'oro.trongdong', C.hoe, v => { for (let i = 0; i < 15; i++) { const g = i / 15 * 2 * PI, x = cos(g) * .9, y = sin(g) * .9, h = g + 2 * PI / 15; v.duong(p => { p.arc(x, y, .062, 0, 2 * PI); p.closePath(); p.moveTo(x + .036, y); p.arc(x, y, .036, 0, 2 * PI, true); p.closePath(); }); v.cham(x, y, .016); v.thon(cos(g) * .97, sin(g) * .97, cos((g + h) / 2) * .905, sin((g + h) / 2) * .905, cos(h) * .84, sin(h) * .84, .032); } }); c.restore();
    bung(c, 0, .1, .68); this.dau(c, tt);
  },
  dau(c, tt, de) {
    const t = tt.t || 0, mo = Math.max(tt.mo || 0, tt.chin ? .3 : 0), so = tt.so || 0;
    c.save(); c.translate(-.2, -.95); c.rotate(.36 + sin(t * 1.5) * .015); c.translate(.2, .95);
    if (!de) for (const [q, k] of [[-.62, 1], [-1.05, .9], [-1.5, .75]]) { c.save(); c.translate(-.42, -1.02); c.rotate(q + sin(t * 2 + q * 3) * .05); hinh(c, C.son, c => { c.moveTo(.02, .13); c.bezierCurveTo(-.2 * k, .1, -.36 * k, -.06, -.62 * k, .02); c.bezierCurveTo(-.46 * k, -.2, -.2 * k, -.27, .06, -.15); c.closePath(); }, .05); c.restore(); } // bờm lửa
    this.hamDuoi(c, mo);
    c.save(); c.translate(-.3, -.9); c.rotate(-.34 * mo); c.translate(.3, .9);
    hinh(c, C.cham, c => { c.moveTo(-.44, -.7); c.bezierCurveTo(-.68, -.92, -.64, -1.3, -.3, -1.41); c.bezierCurveTo(-.04, -1.48, .2, -1.4, .34, -1.27); c.bezierCurveTo(.5, -1.22, .74, -1.2, .82, -1.06); c.bezierCurveTo(.88, -.93, .76, -.84, .62, -.88); c.bezierCurveTo(.36, -.9, .1, -.92, -.12, -.78); c.closePath(); }, .075);
    if (ro(20)) gop(c, 'oro.mat', C.hoe, v => { v.thon(-.52, -.96, -.53, -1.2, -.33, -1.33, .05); v.thon(.42, -1.17, .56, -1.15, .7, -1.06, .04); v.thon(-.44, -.84, -.36, -.79, -.22, -.8, .035); v.cham(-.37, -1.0, .035); v.cham(-.27, -.92, .025); });
    if (ro(24)) to(c, C.than, bau(.7, -1.06, .03, .02, .4), 0, 0);
    for (const x of [.64, .44, .24]) hinh(c, C.diep, c => { c.moveTo(x - .045, -.9); c.lineTo(x + .045, -.9); c.lineTo(x, -.77); c.closePath(); }, .03);
    const nh = sin(t * .8) > .3 ? 0 : 1; // khi thì nhìn cái đuôi, khi thì nhìn ta
    mat(c, -.2, -1.2, .17, nh ? .8 : tt.nx, nh ? .7 : tt.ny, tt.nham, { mi: C.cham }); mat(c, .17, -1.22, .155, nh ? .7 : tt.nx, nh ? .8 : tt.ny, tt.nham, { mi: C.cham });
    if (ro(18)) { thon(c, -.4, -1.36 - .05 * so, -.24, -1.47, -.06, -1.38, .05); thon(c, .04, -1.41, .17, -1.47, .32, -1.36, .05); }
    if (tt.phong > .1) hinh(c, C.cham, tron(-.1, -.82, .1 + .13 * tt.phong), .05);
    c.restore(); c.restore();
  },
  hamDuoi(c, mo) { c.save(); c.translate(-.24, -.72); c.rotate(.34 * mo); hinh(c, C.cham, c => { c.moveTo(-.1, -.16); c.lineTo(.58, -.01); c.bezierCurveTo(.72, .03, .7, .16, .56, .17); c.bezierCurveTo(.3, .2, .02, .18, -.12, .04); c.closePath(); }, .055); c.restore(); },
  truoc(c, tt) { vanh(c, this.bung, -.52); this.dau(c, tt, true); },
};

// RỒNG · rồng thời Lý: thân uốn đều như sóng, mào lửa trên mũi, bờm bay, móng ba vuốt, không sừng. Hài: vồ được viên ngọc thì nhìn thèm như trẻ con nhìn kẹo.
const VANH_RONG = c => { for (let i = 0; i <= 90; i++) { const a = i / 90 * 2 * PI, r = .965 + .055 * sin(a * 9); i ? c.lineTo(cos(a) * r, .12 + sin(a) * r) : c.moveTo(cos(a) * r, .12 + sin(a) * r); } c.closePath(); };
const VAY_LUNG = [-.52, .17, 2.97, 3.66]; // chỉ mọc ở hai bên sườn: dưới đã có chân, trên đã có bờm
const dRong = noi(cb(.5, .86, .86, 1.12, 1.2, .98, 1.12, .66), cb(1.12, .66, 1.06, .48, 1.0, .38, 1.08, .18)), DUOI_RONG = thuon(dRong, nhon(.145, .05), 24);
const toc = (x, y, a, b, u, w, day) => thuon(cb(x, y, x + a, y + b, u - a * .5, w + b * .9, u, w), t => day * (1 - t) ** .8 + .004, 16);
const BOM_RONG = [toc(.2, -1.26, .28, -.22, .86, -1.32, .11), toc(.36, -1.14, .3, -.14, 1.08, -1.06, .12), toc(.42, -.97, .3, .02, 1.08, -.76, .12), toc(.36, -.8, .24, .14, .94, -.5, .1)];
CON2.rong = {
  bung: [0, .14, .67], mieng: [-.44, -.86, .32],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.65, .85); c.rotate(sin(t * 1.6) * .04); c.translate(-.65, -.85);
    for (const [q, d, m] of [[2.6, .3, 'ma'], [3.65, .3, 'ma'], [3.12, .42, 'go']]) { c.save(); c.translate(1.08, .22); c.rotate(q + .07 * sin(t * 3 + q * 2)); c.scale(d, d); hinh(c, C[m], LUOI_LUA, .12); c.restore(); } // chót đuôi là chùm lửa
    hinh(c, C.son, DUOI_RONG, .06); if (ro(22)) gop(c, 'rong.duoi', C.hoe, v => vanNgang(v, dRong, t => .1 * (1 - t), [.2, .3, .4, .5, .6, .7, .8], .035, .04)); c.restore();
    for (const s of HAI) { // chân dưới ba vuốt, lông khuỷu
      hinh(c, C.go, c => { c.moveTo(s * .74, .68); c.quadraticCurveTo(s * .96, .7, s * 1.05, .6); c.quadraticCurveTo(s * 1.0, .76, s * 1.08, .84); c.quadraticCurveTo(s * .96, .88, s * .9, .96); c.closePath(); }, .045);
      hinh(c, C.son, c => { c.moveTo(s * .4, .8); c.bezierCurveTo(s * .46, .7, s * .84, .66, s * .9, .88); c.bezierCurveTo(s * .92, 1.02, s * .8, 1.07, s * .62, 1.07); c.lineTo(s * .4, 1.07); c.closePath(); }, .06); for (const x of [.44, .6, .76]) hinh(c, C.diep, c => { c.moveTo(s * x - .06, 1.02); c.quadraticCurveTo(s * x, .96, s * x + .06, 1.02); c.quadraticCurveTo(s * x + .05, 1.11, s * x - s * .05, 1.14); c.quadraticCurveTo(s * x - .06, 1.08, s * x - .06, 1.02); }, .032); }
    gop(c, 'rong.vayvien', C.than, v => { for (const g of VAY_LUNG) vayLua(v, g, .93, .21, .1, .045, .12); }); gop(c, 'rong.vay', C.hoe, v => { for (const g of VAY_LUNG) vayLua(v, g, .93, .21, .1, 0, .12); }); // vây lưng nằm trong từng khúc uốn
    hinh(c, C.son, VANH_RONG, .085); vanIn(c, 'rongrong', .8, .98);
    if (ro(18)) gop(c, 'rong.vaycon', C.nau, v => { for (let i = 0; i < 27; i++) { const a = -.8 + i * .176, b = a + .176, m = a + .088; v.thon(cos(a) * .825, .12 + sin(a) * .825, cos(m) * .97, .12 + sin(m) * .97, cos(b) * .825, .12 + sin(b) * .825, .036); if (i % 2) v.cham(cos(m) * .86, .12 + sin(m) * .86, .02); } });
    if (ro(22)) gop(c, 'rong.bung', C.hoe, v => { for (let i = 0; i < 34; i++) { const a = -.8 + i * .14, r = .785; v.thon(cos(a) * r, .13 + sin(a) * r, cos(a + .05) * (r + .035), .13 + sin(a + .05) * (r + .035), cos(a + .1) * r, .13 + sin(a + .1) * r, .035); } });
    bung(c, 0, .14, .67); this.dau(c, tt); this.ngoc(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0), so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.7)); c.rotate(sin(t * 1.2) * .012);
    BOM_RONG.forEach((f, i) => { c.save(); c.translate(.4, -1.05); c.rotate(sin(t * 2.2 + i * .8) * .045 - .14 * so); c.translate(-.4, 1.05); hinh(c, i % 2 ? C.go : C.ma, f, .05); c.restore(); });
    if (ro(34)) gop(c, 'rong.bomtoc', C.than, v => { v.thon(.5, -1.15, .72, -1.18, .92, -1.08, .028); v.thon(.54, -.93, .76, -.91, .94, -.79, .028); v.thon(.36, -1.29, .56, -1.37, .74, -1.32, .026); });
    if (mo > .05) hong(c, .38, -.88, .98, .42 * mo, .32 * mo);
    this.hamDuoi(c, tt, mo);
    c.save(); c.translate(.4, -.9); c.rotate(.32 * mo); c.translate(-.4, .9); // hàm trên + mào lửa trên mũi
    if (mo > .05) to(c, C.nau, c => { c.moveTo(-.9, -.98); c.lineTo(.4, -.92); c.lineTo(.3, -.8); c.quadraticCurveTo(-.3, -.8, -.86, -.92); c.closePath(); }, 0, 0);
    c.save(); c.translate(-.7, -1.22); c.rotate(sin(t * 2.8) * .05); c.scale(.7, .64); hinh(c, C.go, c => { c.moveTo(-.1, .08); c.bezierCurveTo(-.26, -.06, -.12, -.16, -.24, -.3); c.bezierCurveTo(-.06, -.26, -.08, -.12, .0, -.16); c.bezierCurveTo(.06, -.24, -.04, -.32, .04, -.46); c.bezierCurveTo(.18, -.36, .1, -.2, .2, -.2); c.bezierCurveTo(.26, -.2, .26, -.28, .36, -.3); c.bezierCurveTo(.3, -.14, .3, .0, .12, .1); c.closePath(); }, .07); if (ro(30)) gop(c, 'rong.mao', C.ma, v => { v.thon(-.06, .02, -.08, -.1, -.14, -.2, .04); v.thon(.06, 0, .1, -.16, .08, -.32, .045); }); c.restore();
    for (const x of [-.7, -.42]) hinh(c, C.diep, c => { c.moveTo(x - .055, -1.0); c.quadraticCurveTo(x - .06, -.84, x + .04, -.72); c.quadraticCurveTo(x + .06, -.86, x + .06, -.98); c.closePath(); }, .034);
    hinh(c, C.son, c => { c.moveTo(.44, -.84); c.bezierCurveTo(.6, -1.04, .5, -1.36, .18, -1.4); c.bezierCurveTo(-.02, -1.42, -.2, -1.37, -.3, -1.26); c.bezierCurveTo(-.42, -1.2, -.56, -1.24, -.68, -1.3); c.bezierCurveTo(-.88, -1.37, -1.02, -1.22, -.97, -1.07); c.bezierCurveTo(-.94, -.97, -.82, -.94, -.7, -.96); c.bezierCurveTo(-.36, -.92, 0, -.96, .22, -.92); c.bezierCurveTo(.32, -.9, .38, -.86, .44, -.84); }, .075);
    if (ro(20)) gop(c, 'rong.mat', C.hoe, v => { v.thon(-.86, -1.02, -.4, -.96, .1, -1.0, .045); v.thon(.34, -1.3, .44, -1.14, .4, -.96, .045); v.cham(.24, -1.02, .03); v.cham(.32, -.95, .022); });
    if (ro(18)) to(c, C.than, bau(-.82, -1.19, .05, .032, -.5), 0, 0);
    if (ro(20)) { c.save(); c.translate(-.9, -1.08); c.rotate(.12 * sin(t * 2)); net(c, c => { c.moveTo(0, 0); c.bezierCurveTo(-.12, .06, -.26, -.02, -.22, -.16); c.bezierCurveTo(-.2, -.23, -.13, -.21, -.14, -.15); }, .045); c.restore(); } // râu mép xoăn
    maPhong1(c, .2, -.9, .3, C.son, tt.phong);
    const them = tt.so || tt.nham ? 0 : .55; // mắt dính vào viên ngọc
    mat(c, -.12, -1.21, .17, (tt.nx || 0) * .5 - them, (tt.ny || 0) * .5 + .4, tt.nham, { mi: C.son }); mat(c, .23, -1.24, .18, (tt.nx || 0) * .5 - them, (tt.ny || 0) * .5 + .4, tt.nham, { mi: C.son });
    for (const [x, q] of [[-.14, -.14], [.24, .1]]) { c.save(); c.translate(x, -1.39 - .04 * so); c.rotate(q); hinh(c, C.go, c => { c.moveTo(-.17, .06); c.quadraticCurveTo(-.06, -.1, .08, -.05); c.quadraticCurveTo(.14, -.11, .26, -.09); c.quadraticCurveTo(.18, .01, .16, .05); c.quadraticCurveTo(0, -.01, -.17, .06); }, .036); c.restore(); } // mày
    c.restore(); c.restore();
  },
  hamDuoi(c, tt, mo) { // hàm dưới, lưỡi, chòm râu
    const t = tt.t || 0; c.save(); c.translate(.3, -.84); c.rotate(-.42 * mo); c.translate(-.3, .84);
    for (const [x, y, q] of [[-.5, -.66, .1], [-.3, -.62, -.12], [-.1, -.6, -.3]]) { c.save(); c.translate(x, y); c.rotate(q + sin(t * 2.6 + x * 5) * .08); hinh(c, C.go, c => { c.moveTo(-.07, -.06); c.bezierCurveTo(-.08, .08, .02, .12, -.04, .26); c.bezierCurveTo(.08, .16, .1, .04, .07, -.06); c.closePath(); }, .038); c.restore(); }
    if (mo > .05) { to(c, C.nau, c => { c.moveTo(.4, -.94); c.lineTo(-.84, -1.0); c.lineTo(-.8, -.8); c.lineTo(.3, -.7); c.closePath(); }, 0, 0); hinh(c, C.sen, c => { c.moveTo(.2, -.8); c.bezierCurveTo(-.1, -.96, -.4, -.9, -.56, -.98); c.bezierCurveTo(-.7, -1.02, -.72, -.9, -.6, -.84); c.lineTo(.1, -.7); c.closePath(); }, .038); }
    for (const x of [-.72, -.48]) hinh(c, C.diep, c => { c.moveTo(x - .05, -.8); c.quadraticCurveTo(x - .04, -.94, x + .02, -1.0); c.quadraticCurveTo(x + .06, -.9, x + .06, -.8); c.closePath(); }, .032);
    hinh(c, C.son, c => { c.moveTo(.42, -.92); c.bezierCurveTo(.1, -.8, -.4, -.82, -.78, -.88); c.bezierCurveTo(-.92, -.86, -.92, -.7, -.76, -.67); c.bezierCurveTo(-.36, -.58, .1, -.54, .36, -.64); c.bezierCurveTo(.5, -.7, .52, -.84, .42, -.92); }, .06); c.restore();
  },
  ngoc(c, tt) { // tay trước ôm viên ngọc
    c.save(); c.translate(-.93, -.36 + sin((tt.t || 0) * 2.4) * .02);
    hinh(c, C.go, c => { c.moveTo(.06, .1); c.quadraticCurveTo(-.06, .24, -.2, .24); c.quadraticCurveTo(-.1, .32, -.1, .42); c.quadraticCurveTo(.04, .36, .14, .4); c.closePath(); }, .042);
    ong(c, C.son, c => { c.moveTo(.2, .26); c.quadraticCurveTo(-.06, .24, -.04, .04); }, .12, .05);
    hinh(c, C.diep, tron(-.08, -.12, .15), .05); gop(c, 'rong.ngoc', C.sen, v => xoay(v, -.08, -.12, .1, -1));
    for (const [x, y, q] of [[-.2, .0, .5], [-.07, .04, 0], [.06, .0, -.5]]) { c.save(); c.translate(x, y); c.rotate(q); hinh(c, C.diep, c => { c.moveTo(-.045, .04); c.quadraticCurveTo(-.06, -.06, .0, -.13); c.quadraticCurveTo(.06, -.06, .045, .04); c.closePath(); }, .03); c.restore(); }
    c.restore();
  },
  truoc(c, tt) { const mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0); vanh(c, this.bung, -.46); if (mo > .05) { c.save(); c.translate(0, tho(tt, 1.7)); this.hamDuoi(c, tt, mo); c.restore(); } },
};

// TỲ HƯU · tạc bằng ngọc như con nghê đình làng, vảy là tiền xu. Hài: chỉ ăn không nhả, dưới bụng khoá trái bằng ổ khoá đồng, mặt tự mãn.
const LOC_TYHUU = [[-.66, -.62, .2, -1], [-.72, -.92, .21, -1], [-.54, -1.2, .19, -1], [.66, -.62, .2, 1], [.72, -.92, .21, 1], [.54, -1.2, .19, 1]];
CON2.tyhuu = {
  bung: [0, .2, .67], mieng: [0, -.44, .36],
  ve(c, tt) {
    const t = tt.t || 0;
    for (const s of HAI) { c.save(); c.translate(s * .84, -.28); c.rotate(s * (sin(t * 2.4) * .07 - .25 * (tt.so || 0) + (tt.vui > .7 ? .2 * sin(t * 14) : 0))); c.scale(.76, .9); // cánh lửa
      hinh(c, C.hoe, c => { c.moveTo(s * -.1, .2); c.quadraticCurveTo(s * .24, .3, s * .4, .16); c.quadraticCurveTo(s * .32, .12, s * .3, .06); c.quadraticCurveTo(s * .46, .02, s * .5, -.14); c.quadraticCurveTo(s * .38, -.12, s * .32, -.16); c.quadraticCurveTo(s * .44, -.26, s * .42, -.44); c.bezierCurveTo(s * .2, -.4, s * 0, -.26, s * -.1, -.06); c.closePath(); }, .065); if (ro(26)) gop(c, 'tyhuu.canh' + s, C.nau, v => { v.thon(s * .02, -.04, s * .18, -.16, s * .34, -.32, .04); v.thon(s * .04, .08, s * .2, .02, s * .38, -.06, .04); }); c.restore(); }
    for (const s of HAI) hinh(c, C.go, c => { c.moveTo(s * .14, 1.1); c.bezierCurveTo(s * .08, .88, s * .26, .76, s * .5, .76); c.bezierCurveTo(s * .82, .74, s * .94, .9, s * .88, 1.1); c.closePath(); }, .07);
    hinh(c, C.go, THAN, .085); vanIn(c, 'tyhuu');
    gop(c, 'tyhuu.xu', C.ma, v => { for (const s of HAI) { dongXu(v, s * .8, -.31, .095); dongXu(v, s * .855, -.07, .09); dongXu(v, s * .86, .17, .09); dongXu(v, s * .82, .41, .09); } });
    for (const s of HAI) { hinh(c, C.go, c => { c.moveTo(s * .16, 1.11); c.bezierCurveTo(s * .1, .93, s * .28, .83, s * .48, .83); c.bezierCurveTo(s * .74, .83, s * .86, .95, s * .82, 1.11); c.closePath(); }, .06); if (ro(18)) for (const x of [.32, .49, .66]) hinh(c, C.diep, c => { c.moveTo(s * x - .055, 1.05); c.quadraticCurveTo(s * x, .95, s * x + .055, 1.05); c.lineTo(s * x, 1.13); c.closePath(); }, .03); if (ro(28)) gop(c, 'tyhuu.chan' + s, C.ma, v => xoay(v, s * .72, .95, .09, s)); }
    bung(c, 0, .2, .67); this.dau(c, tt); this.khoa(c, tt);
  },
  dau(c, tt) {
    const mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.4) - .06 * mo);
    for (const [x, y, r] of LOC_TYHUU) hinh(c, C.ma, tron(x, y, r), .06); if (ro(14)) gop(c, 'tyhuu.loc', C.than, v => { for (const [x, y, r, d] of LOC_TYHUU) xoanOc(v, x, y, r * .78, d, .045); });
    hinh(c, C.hoe, c => { c.moveTo(-.13, -1.2); c.bezierCurveTo(-.13, -1.34, -.04, -1.44, .17, -1.47); c.bezierCurveTo(.09, -1.39, .1, -1.31, .14, -1.2); c.closePath(); }, .055); if (ro(22)) gop(c, 'tyhuu.sung', C.nau, v => { v.thon(-.1, -1.31, 0, -1.28, .1, -1.32, .03); v.thon(-.06, -1.37, .02, -1.35, .08, -1.38, .028); }); // một sừng
    hinh(c, C.go, c => { c.moveTo(0, -1.28); c.bezierCurveTo(.34, -1.3, .54, -1.18, .56, -.96); c.bezierCurveTo(.72, -.88, .74, -.58, .5, -.48); c.bezierCurveTo(.3, -.4, -.3, -.4, -.5, -.48); c.bezierCurveTo(-.74, -.58, -.72, -.88, -.56, -.96); c.bezierCurveTo(-.54, -1.18, -.34, -1.3, 0, -1.28); }, .075);
    doiMat(c, 0, -.99, .26, .145, tt, { mi: C.ma, sup: .46 });
    for (const s of HAI) hinh(c, C.hoe, c => { const y = -1.15 - .05 * so; c.moveTo(s * .07, y + .03); c.quadraticCurveTo(s * .18, y - .12, s * .3, y - .06); c.quadraticCurveTo(s * .38, y - .16, s * .54, y - .1); c.quadraticCurveTo(s * .46, y - .02, s * .46, y + .05); c.quadraticCurveTo(s * .3, y - .02, s * .07, y + .03); }, .038); // mày lửa nhướng
    maPhong(c, .4, -.66, .26, C.go, tt.phong);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.68, .46, .68, mo, [[-.82, .16], [.82, .16]], 6);
    else if (binhThuong(tt)) { // mím cười, hai răng nanh chìa lên, má độn đầy tiền
      net(c, c => { c.moveTo(-.44, -.72); c.bezierCurveTo(-.34, -.5, .34, -.5, .46, -.76); }, .06); for (const s of HAI) hinh(c, C.diep, c => { c.moveTo(s * .3 - .05, -.6); c.lineTo(s * .3 + .05, -.6); c.lineTo(s * .3 + s * .01, -.74); c.closePath(); }, .03); if (ro(20)) { thon(c, -.5, -.76, -.45, -.7, -.38, -.7, .045); thon(c, .4, -.74, .48, -.74, .53, -.82, .045); }
    } else mieng(c, 0, -.62, .34, tt, { cong: .4, rang: 4 });
    c.save(); c.translate(0, -.08 * mo); hinh(c, C.ma, c => { c.moveTo(-.17, -.76); c.bezierCurveTo(-.22, -.88, -.08, -.92, 0, -.88); c.bezierCurveTo(.08, -.92, .22, -.88, .17, -.76); c.bezierCurveTo(.1, -.72, -.1, -.72, -.17, -.76); }, .045); if (ro(22)) { to(c, C.than, bau(-.08, -.79, .034, .022), 0, 0); to(c, C.than, bau(.08, -.79, .034, .022), 0, 0); } c.restore();
  },
  khoa(c, tt) { // ổ khoá đồng: chỉ có lối vào
    c.save(); c.translate(0, .8); c.rotate(sin((tt.t || 0) * 2) * .08); net(c, c => { c.moveTo(-.12, .1); c.bezierCurveTo(-.12, -.1, .12, -.1, .12, .1); }, .06);
    hinh(c, C.hoe, c => { c.moveTo(-.19, .06); c.lineTo(.19, .06); c.quadraticCurveTo(.23, .19, .16, .31); c.quadraticCurveTo(0, .34, -.16, .31); c.quadraticCurveTo(-.23, .19, -.19, .06); }, .055); if (ro(14)) { to(c, C.than, tron(0, .16, .042), 0, 0); to(c, C.than, c => { c.moveTo(-.025, .17); c.lineTo(.025, .17); c.lineTo(.035, .26); c.lineTo(-.035, .26); c.closePath(); }, 0, 0); } c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 1.4) - .06 * tt.mo); this.mom(c, tt); c.restore(); } this.khoa(c, tt); },
};

// THAO THIẾT · cái đỉnh đồng có quai, có chân, hoa văn hồi. Hài: mồm chiếm hết người nên bụng với mồm là một; tay cầm sẵn đôi đũa, bát sứ men lam.
const DINH = c => { c.moveTo(-.86, -.98); c.lineTo(.86, -.98); c.bezierCurveTo(.8, -.82, .84, -.74, .94, -.56); c.bezierCurveTo(1.16, -.14, 1.12, .62, .66, .92); c.bezierCurveTo(.4, 1.06, -.4, 1.06, -.66, .92); c.bezierCurveTo(-1.12, .62, -1.16, -.14, -.94, -.56); c.bezierCurveTo(-.84, -.74, -.8, -.82, -.86, -.98); };
CON2.thao = {
  bung: [0, .24, .66], mieng: [0, .24, .6],
  ve(c, tt) {
    const t = tt.t || 0;
    // ba chân đỉnh
    for (const s of HAI) hinh(c, C.sim, c => { c.moveTo(s * .34, .84); c.bezierCurveTo(s * .4, 1.0, s * .36, 1.08, s * .3, 1.18); c.lineTo(s * .78, 1.18); c.bezierCurveTo(s * .74, 1.0, s * .84, .92, s * .9, .7); c.closePath(); }, .07);
    if (ro(20)) gop(c, 'thao.chan', C.hoe, v => { for (const s of HAI) { v.thon(s * .4, 1.02, s * .56, 1.06, s * .74, 1.02, .045); for (const x of [.42, .54, .66]) v.thon(s * x, 1.09, s * x, 1.13, s * x, 1.17, .035); } });
    // hai quai
    for (const s of HAI) { hinh(c, C.sim, c => { c.moveTo(s * .4, -.98); c.lineTo(s * .42, -1.3); c.quadraticCurveTo(s * .42, -1.5, s * .62, -1.5); c.quadraticCurveTo(s * .84, -1.5, s * .84, -1.3); c.lineTo(s * .84, -.98); c.closePath(); }, .065); hinh(c, C.giay, c => { c.moveTo(s * .54, -.98); c.lineTo(s * .55, -1.24); c.quadraticCurveTo(s * .55, -1.36, s * .63, -1.36); c.quadraticCurveTo(s * .71, -1.36, s * .71, -1.24); c.lineTo(s * .71, -.98); c.closePath(); }, .045); }
    this.tay(c, tt, -1);
    hinh(c, C.sim, DINH, .085);
    hinh(c, C.sim, c => { c.moveTo(-.9, -1.08); c.lineTo(.9, -1.08); c.quadraticCurveTo(.97, -.99, .88, -.9); c.lineTo(-.88, -.9); c.quadraticCurveTo(-.97, -.99, -.9, -1.08); }, .06); if (ro(18)) gop(c, 'thao.mieng', C.hoe, v => { for (let i = 0; i < 9; i++) hoiVan(v, -.76 + i * .19, -.985, .055, i % 2 ? 1 : -1, 1, .022); });
    if (ro(14)) gop(c, 'thao.van', C.hoe, v => { for (const s of HAI) { hoiVan(v, s * .9, .02, .095, s, 1); hoiVan(v, s * .93, .3, .085, s, -1); hoiVan(v, s * .82, .58, .08, s, 1); } });
    this.mom(c, tt); this.mat(c, tt);
  },
  mom(c) { // môi son + lòng mồm = ô cửa bụng
    bung(c, 0, .24, .66); hinh(c, C.son, MOI_THAO, .055);
  },
  mat(c, tt) {
    const so = tt.so || 0; c.save(); c.translate(0, tho(tt, 1.8));
    // sống mũi + cánh mũi kiểu mặt thú đồ đồng
    hinh(c, C.hoe, c => { c.moveTo(-.07, -.86); c.lineTo(.07, -.86); c.lineTo(.09, -.6); c.bezierCurveTo(.24, -.62, .26, -.44, .12, -.44); c.lineTo(-.12, -.44); c.bezierCurveTo(-.26, -.44, -.24, -.62, -.09, -.6); c.closePath(); }, .05); if (ro(20)) { to(c, C.than, tron(-.13, -.52, .028), 0, 0); to(c, C.than, tron(.13, -.52, .028), 0, 0); }
    for (const s of HAI) hinh(c, C.hoe, c => { const y = -.82 - .05 * so; c.moveTo(s * .14, y + .1); c.bezierCurveTo(s * .2, y - .08, s * .5, y - .12, s * .68, y - .02); c.bezierCurveTo(s * .82, y + .06, s * .8, y + .24, s * .68, y + .22); c.bezierCurveTo(s * .72, y + .12, s * .64, y + .06, s * .54, y + .06); c.bezierCurveTo(s * .4, y + .02, s * .26, y + .04, s * .14, y + .1); }, .045); // mày cong xoắn đuôi
    doiMat(c, 0, -.6, .4, .175, tt, { mi: C.sim, lac: -.25 });
    c.restore();
  },
  rang(c, tt) { // răng trên răng dưới, há ngậm theo mo
    const mo = tt.mo || 0, k = tt.phong > .3 ? .9 : .5 - .42 * mo + .04 * sin((tt.t || 0) * 2.2);
    for (const [d, ten] of [[1, 'tren'], [-1, 'duoi']]) { c.save(); c.translate(0, .24 - d * (.66 - .12 * (k - .5))); c.scale(1, .55 + k * .9); gop(c, 'thao.rv' + ten, C.than, v => rangThao(v, d, .03)); gop(c, 'thao.r' + ten, C.diep, v => rangThao(v, d, 0)); c.restore(); }
  },
  tay(c, tt, s) { // tay phải cầm đũa, tay trái bưng bát
    const t = tt.t || 0;
    c.save(); c.translate(s * 1.0, -.1); c.rotate(s * sin(t * 3 + s) * .06);
    if (s < 0) { for (const [q, x] of [[-.18, 0], [.02, .07]]) { c.save(); c.translate(-.18 + x, .06); c.rotate(q + .1 * Math.max(0, sin(t * 6))); hinh(c, C.hoe, c => { c.moveTo(-.022, .16); c.lineTo(-.03, -.62); c.lineTo(.03, -.62); c.lineTo(.022, .16); c.closePath(); }, .034); if (ro(24)) to(c, C.son, c => c.rect(-.026, -.58, .052, .1), 0, 0); c.restore(); } }
    else { hinh(c, C.diep, c => { c.moveTo(-.06, -.1); c.lineTo(.36, -.1); c.bezierCurveTo(.36, .1, .26, .16, .22, .17); c.lineTo(.08, .17); c.bezierCurveTo(.02, .16, -.06, .1, -.06, -.1); }, .05); if (ro(20)) gop(c, 'thao.bat', C.cham, v => { v.thon(-.03, -.04, .15, -.02, .33, -.04, .03); xoay(v, .15, .07, .05, 1); v.cham(.04, .05, .018); v.cham(.26, .05, .018); }); }
    hinh(c, C.sim, c => { c.moveTo(s * -.12, .02); c.bezierCurveTo(s * .02, -.02, s * .1, .04, s * .22, .06); c.bezierCurveTo(s * .34, .1, s * .32, .26, s * .2, .25); c.bezierCurveTo(s * .08, .27, s * -.04, .28, s * -.14, .24); c.closePath(); }, .055); if (ro(24)) { thon(c, s * .2, .12, s * .25, .13, s * .28, .14, .03); thon(c, s * .19, .19, s * .24, .2, s * .27, .2, .03); }
    c.restore();
  },
  truoc(c, tt) { vanhMom(c); this.rang(c, tt); this.tay(c, tt, 1); },
};
const MOI_THAO = c => { c.moveTo(.8, .24); c.arc(0, .24, .8, 0, 6.2831); c.closePath(); c.moveTo(.65, .24); c.arc(0, .24, .65, 0, -6.2831, true); c.closePath(); }; // môi son: vành khăn
const vanhMom = c => { hinh(c, C.son, MOI_THAO, .055); if (ro(30)) gop(c, 'thao.sang', C.diep, v => { v.thon(-.58, .06, -.52, -.22, -.28, -.36, .05); }); };
function rangThao(v, d, e) { v.duong(p => { for (const [x, h, w] of d > 0 ? [[-.42, .2, .1], [-.2, .15, .085], [0, .13, .08], [.2, .15, .085], [.42, .2, .1]] : [[-.32, .17, .09], [-.11, .12, .08], [.11, .12, .08], [.32, .17, .09]]) { const y = d * (Math.sqrt(.4356 - x * x) - .66) * -1 - d * .02, W = w + e, H = h + e * 1.8; p.moveTo(x - W, y - d * e); p.quadraticCurveTo(x - W * .5, y + d * H * .7, x, y + d * H); p.quadraticCurveTo(x + W * .5, y + d * H * .7, x + W, y - d * e); p.closePath(); } }); }
