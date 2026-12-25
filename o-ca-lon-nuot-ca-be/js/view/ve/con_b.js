// CON VẬT, NỬA SAU (Họa sĩ 2): các loài cỡ 4 đến 9. File này: thú, chim, cá. Họ nhà dài và huyền thoại ở con_b2.js.
// Mỗi con = một cái bụng tròn bán kính 1 + đầu + chân đuôi, một ý hài riêng và một chi tiết dân gian riêng (ghi ở dòng đầu mỗi con).
// ve() vẽ từ sau ra trước; truoc() vẽ lại phần nào đè lên ô cửa bụng (mõm, tay, vòi) để che mép con nằm bên trong.
import { C, P, to, net, hinh, thon, tron, bau, mat, doiMat, mieng, bung, ong, gop, maHong, vanIn, ro } from './kit.js';
import { sin, cos, PI, HAI, cb, noi, deu, nhon, thuon, vanNgang, xoay, hoaGam, vanh, tho, maPhong, maPhong1, haMom, hong, phapPhong, binhThuong, THAN } from './dao_b.js';
import { CON2 } from './con_b2.js';

export const CON = { ...CON2 };


// ===================================================== CỠ 5 =====================================================
// LỢN · Đông Hồ: khoáy âm dương trên đùi, tai lá, nhai dở cành ráy. Hài: ngồi bệt, bụng xệ, mồm lúc nào cũng dính cái lá.
const dLon = t => [.03 + .34 * t - .13 * sin(t * 8.4), -.06 * t - .13 * (1 - cos(t * 8.4))], DUOI_LON = thuon(dLon, t => .058 - .02 * t, 30);
const laRay = c => { c.moveTo(-.18, -.47); c.bezierCurveTo(-.3, -.62, -.62, -.6, -.72, -.32); c.bezierCurveTo(-.52, -.2, -.3, -.26, -.18, -.47); };
CON.lon = {
  bung: [0, .23, .67], mieng: [0, -.44, .3],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.94, -.18); c.rotate(sin(t * 5) * .1); hinh(c, C.sen, DUOI_LON, .036); c.restore();
    hinh(c, C.sen, THAN, .085); vanIn(c, 'lon');
    for (const s of HAI) { hinh(c, C.nau, c => { c.moveTo(s * .42, .98); c.lineTo(s * .4, 1.13); c.lineTo(s * .8, 1.13); c.lineTo(s * .82, .92); c.closePath(); }, .055); hinh(c, C.sen, bau(s * .74, .72, .35, .32, s * -.3), .07); }
    if (ro(22)) gop(c, 'lon.khoay', C.son, v => { xoay(v, -.78, .73, .22, -1); xoay(v, .78, .73, .22, 1); });
    bung(c, 0, .23, .67); this.dau(c, tt);
  },
  dau(c, tt) {
    const mo = tt.mo || 0;
    c.save(); c.translate(0, tho(tt) - .07 * mo);
    for (const s of HAI) { c.save(); c.translate(s * .4, -1.05); c.rotate(s * (.3 * (tt.so || 0) + .03 * sin((tt.t || 0) * 2.2))); c.translate(-s * .4, 1.05); hinh(c, C.son, c => { c.moveTo(s * .2, -1.16); c.bezierCurveTo(s * .34, -1.44, s * .7, -1.5, s * 1.02, -1.36); c.bezierCurveTo(s * 1.0, -1.06, s * .84, -.88, s * .56, -.86); c.closePath(); }, .065); if (ro(30)) gop(c, 'lon.tai' + s, C.nau, v => { for (let i = 0; i < 3; i++) v.thon(s * (.5 + .05 * i), -1.09 + .07 * i, s * (.66 + .04 * i), -1.26 + .09 * i, s * (.86 + .02 * i), -1.32 + .13 * i, .035); }); c.restore(); }
    hinh(c, C.sen, c => { c.moveTo(0, -1.3); c.bezierCurveTo(.36, -1.3, .56, -1.14, .6, -.92); c.bezierCurveTo(.74, -.8, .74, -.56, .5, -.46); c.bezierCurveTo(.3, -.38, -.3, -.38, -.5, -.46); c.bezierCurveTo(-.74, -.56, -.74, -.8, -.6, -.92); c.bezierCurveTo(-.56, -1.14, -.36, -1.3, 0, -1.3); }, .075);
    if (ro(24)) gop(c, 'lon.trai', C.nau, v => { v.thon(-.1, -1.28, -.02, -1.38, .02, -1.47, .05); v.thon(0, -1.28, .05, -1.36, .14, -1.42, .045); v.thon(-.12, -1.0, 0, -1.05, .12, -1.0, .035); v.thon(-.09, -1.07, 0, -1.12, .09, -1.07, .03); });
    doiMat(c, 0, -.95, .315, .13, tt, { mi: C.sen, may: .8 }); maHong(c, -.5, -.7, .1); maHong(c, .5, -.7, .1); maPhong(c, .44, -.64, .26, C.sen, tt.phong);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.62, .36, .62, mo, [[-.62, .1], [.62, .1]]); else mieng(c, 0, -.52, .2, tt, { cong: .5 });
    c.save(); c.translate(0, -.1 * mo); hinh(c, C.hoe, bau(0, -.75, .25, .17), .06); to(c, C.than, bau(-.09, -.75, .035, .065), 0, 0); to(c, C.than, bau(.09, -.75, .035, .065), 0, 0); c.restore();
    c.save(); c.translate(-.2 - .14 * mo, -.48); c.rotate(sin((tt.t || 0) * 4) * .06 + .3 * mo); c.translate(.18, .47); hinh(c, C.go, laRay, .05); if (ro(34)) gop(c, 'lon.la', C.than, v => { v.thon(-.2, -.46, -.42, -.5, -.66, -.34, .028); v.thon(-.36, -.47, -.42, -.52, -.46, -.55, .02); v.thon(-.42, -.45, -.46, -.36, -.48, -.29, .02); }); c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); c.save(); c.translate(0, tho(tt) - .07 * (tt.mo || 0)); this.mom(c, tt); c.restore(); },
};

// ===================================================== CỠ 7 =====================================================
// HỔ · Hàng Trống: mày lửa, bờm má xoè, vằn khắc to. Hài: ngồi oai như ông năm dinh mà mắt lác, lòi mẩu lưỡi.
const dHo = noi(cb(.62, .78, 1.1, 1.05, 1.32, .8, 1.12, .42), cb(1.12, .42, .96, .1, 1.05, -.2, 1.34, -.3)), wHo = deu(.115), DUOI_HO = thuon(dHo, wHo, 24);
const BOM_HO = c => { c.moveTo(0, -1.32); for (const p of [[.42, -1.36, .64, -1.12], [.82, -1.1, 1.02, -1.08], [.88, -.96, .86, -.88], [.96, -.8, 1.04, -.68], [.88, -.66, .82, -.6], [.8, -.46, .8, -.32], [.66, -.4, .56, -.46], [.3, -.38, 0, -.4], [-.3, -.38, -.56, -.46], [-.66, -.4, -.8, -.32], [-.8, -.46, -.82, -.6], [-.88, -.66, -1.04, -.68], [-.96, -.8, -.86, -.88], [-.88, -.96, -1.02, -1.08], [-.82, -1.1, -.64, -1.12], [-.42, -1.36, 0, -1.32]]) c.quadraticCurveTo(...p); c.closePath(); };
CON.ho = {
  bung: [0, .23, .66], mieng: [0, -.44, .32],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.7, .85); c.rotate(sin(t * 1.8) * .05); c.translate(-.7, -.85); hinh(c, C.hoe, DUOI_HO, .06); gop(c, 'ho.duoi', C.than, v => { vanNgang(v, dHo, wHo, [.32, .44, .56, .68, .78], .085, .05); vanNgang(v, dHo, wHo, [.9, .95, 1], .13); }); c.restore();
    hinh(c, C.hoe, THAN, .085); vanIn(c, 'hoho');
    gop(c, 'ho.van', C.than, v => { for (const s of HAI) { v.thon(s * .985, -.18, s * .84, -.1, s * .74, -.16, .1); v.thon(s * .985, .1, s * .86, .14, s * .76, .06, .1); v.thon(s * .97, .36, s * .84, .36, s * .74, .26, .095); v.thon(s * .89, .62, s * .78, .58, s * .68, .46, .085); v.thon(s * .88, -.46, s * .74, -.36, s * .66, -.42, .085); } });
    for (const s of HAI) hinh(c, C.hoe, c => { c.moveTo(s * .1, 1.13); c.bezierCurveTo(s * .02, .86, s * .2, .76, s * .4, .76); c.bezierCurveTo(s * .66, .76, s * .8, .9, s * .72, 1.13); c.closePath(); }, .07);
    if (ro(22)) gop(c, 'ho.mong', C.than, v => { for (const s of HAI) for (const x of [.27, .42, .57]) v.thon(s * x, .95, s * (x + .01), 1.03, s * x, 1.12, .045); });
    bung(c, 0, .23, .66); this.dau(c, tt);
  },
  dau(c, tt) {
    const mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.6) - .07 * mo);
    for (const s of HAI) { c.save(); c.translate(s * .5, -1.24); c.rotate(s * .4 * so); hinh(c, C.hoe, tron(0, 0, .185), .065); to(c, C.nau, tron(0, .01, .085), 0, 0); c.restore(); }
    hinh(c, C.diep, BOM_HO, .07); // bờm má trắng, xoè từng túm như lửa
    hinh(c, C.hoe, c => { c.moveTo(0, -1.3); c.bezierCurveTo(.4, -1.32, .62, -1.12, .6, -.88); c.bezierCurveTo(.58, -.62, .34, -.5, 0, -.5); c.bezierCurveTo(-.34, -.5, -.58, -.62, -.6, -.88); c.bezierCurveTo(-.62, -1.12, -.4, -1.32, 0, -1.3); }, .05);
    gop(c, 'ho.mat', C.than, v => { v.thon(-.15, -1.24, 0, -1.3, .15, -1.24, .055); v.thon(-.12, -1.16, 0, -1.21, .12, -1.16, .055); v.thon(-.08, -1.08, 0, -1.12, .08, -1.08, .05); for (const s of HAI) { v.thon(s * .6, -.94, s * .5, -.9, s * .42, -.93, .065); v.thon(s * .58, -.78, s * .48, -.76, s * .4, -.8, .06); v.thon(s * .5, -.64, s * .43, -.64, s * .36, -.7, .05); } });
    if (ro(26)) gop(c, 'ho.bom', C.than, v => { for (const s of HAI) { v.thon(s * .92, -1.0, s * .8, -.98, s * .7, -.99, .035); v.thon(s * .94, -.72, s * .82, -.74, s * .7, -.76, .035); v.thon(s * .74, -.5, s * .66, -.56, s * .6, -.62, .035); } });
    doiMat(c, 0, -.92, .245, .145, tt, { mi: C.hoe, lac: -.55 });
    for (const s of HAI) { c.save(); c.translate(s * .28, -1.14); c.rotate(s * .3 * so); c.translate(-s * .28, 1.14); hinh(c, C.diep, c => { c.moveTo(s * .08, -1.03); c.quadraticCurveTo(s * .2, -1.21, s * .31, -1.14); c.quadraticCurveTo(s * .35, -1.27, s * .53, -1.25); c.quadraticCurveTo(s * .45, -1.17, s * .49, -1.07); c.quadraticCurveTo(s * .3, -1.09, s * .08, -1.03); }, .038); c.restore(); } // mày lửa
    maPhong(c, .3, -.62, .26, C.diep, tt.phong);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.6, .38, .64, mo, [[-.56, .2], [.56, .2], [-.24, .09], [.24, .09]]); else mieng(c, 0, -.56, .19, tt, { cong: .25 });
    if (binhThuong(tt)) hinh(c, C.sen, c => { c.moveTo(.0, -.55); c.lineTo(.15, -.55); c.bezierCurveTo(.18, -.37, .02, -.36, .0, -.55); }, .035); // lòi mẩu lưỡi
    c.save(); c.translate(0, -.1 * mo);
    for (const s of HAI) hinh(c, C.diep, bau(s * .13, -.65, .16, .115, s * .15), .045);
    if (ro(26)) gop(c, 'ho.ria', C.than, v => { for (const s of HAI) { for (const [x, y] of [[.12, -.66], [.18, -.62], [.2, -.69]]) v.cham(s * x, y, .014); v.thon(s * .24, -.67, s * .46, -.7, s * .64, -.62, .026); v.thon(s * .25, -.62, s * .42, -.58, s * .56, -.48, .026); } });
    hinh(c, C.son, c => { c.moveTo(-.13, -.8); c.quadraticCurveTo(0, -.86, .13, -.8); c.quadraticCurveTo(.09, -.68, 0, -.66); c.quadraticCurveTo(-.09, -.68, -.13, -.8); }, .042);
    c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.4); c.save(); c.translate(0, tho(tt, 1.6) - .07 * (tt.mo || 0)); this.mom(c, tt); c.restore(); },
};

// ===================================================== CỠ 6 =====================================================
// BÒ VÀNG · khoáy trán, thừng xỏ mũi, nhai bông lúa. Hài: đốm trên người là tấm bản đồ kho báu, đường gạch dẫn tới dấu X ngay cạnh bụng.
CON.bo = {
  bung: [0, .24, .66], mieng: [0, -.42, .3],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.95, .1); c.rotate(sin(t * 2.4) * .14); net(c, c => { c.moveTo(0, 0); c.bezierCurveTo(.2, -.02, .28, .2, .2, .5); }, .075); hinh(c, C.nau, c => { c.moveTo(.2, .44); c.bezierCurveTo(.34, .6, .3, .78, .16, .88); c.bezierCurveTo(.06, .76, .08, .56, .2, .44); }, .05); c.restore();
    for (const s of HAI) { hinh(c, C.dat, c => { c.moveTo(s * .3, .8); c.lineTo(s * .34, 1.0); c.lineTo(s * .74, 1.0); c.lineTo(s * .84, .6); c.closePath(); }, .065); hinh(c, C.than, c => { c.moveTo(s * .34, 1); c.lineTo(s * .32, 1.14); c.lineTo(s * .52, 1.14); c.lineTo(s * .54, 1.06); c.lineTo(s * .57, 1.14); c.lineTo(s * .78, 1.14); c.lineTo(s * .74, 1); c.closePath(); }, .04); }
    hinh(c, C.dat, THAN, .085); vanIn(c, 'bobo');
    gop(c, 'bo.dom', C.nau, v => { // lục địa, đảo to đảo nhỏ
      v.duong(p => { p.moveTo(-.93, -.04); p.bezierCurveTo(-.97, -.42, -.82, -.68, -.6, -.78); p.bezierCurveTo(-.46, -.66, -.62, -.58, -.54, -.48); p.bezierCurveTo(-.68, -.42, -.62, -.28, -.76, -.24); p.bezierCurveTo(-.74, -.1, -.86, .06, -.93, -.04); });
      v.duong(p => { p.moveTo(.94, .1); p.bezierCurveTo(.96, .4, .86, .66, .72, .78); p.bezierCurveTo(.62, .78, .7, .64, .74, .58); p.bezierCurveTo(.7, .5, .8, .44, .8, .36); p.bezierCurveTo(.76, .24, .86, .04, .94, .1); });
      v.cham(-.86, .2, .05, .04, .4); v.cham(.8, -.44, .07, .05, 1.1); v.cham(.88, -.26, .035, .026); v.cham(.7, -.6, .03, .024);
    });
    if (ro(20)) gop(c, 'bo.duong', C.diep, v => { for (const [x, y, q] of [[-.86, -.16, 1.9], [-.89, .06, 1.6], [-.88, .3, 1.45], [-.82, .5, 1.2]]) v.thon(x - cos(q) * .06, y - sin(q) * .06, x + .01, y, x + cos(q) * .06, y + sin(q) * .06, .04); v.thon(.79, .24, .85, .32, .92, .41, .055); v.thon(.93, .24, .86, .32, .79, .41, .055); }); // lối đi gạch đứt, rồi dấu X
    bung(c, 0, .24, .66); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.7) - .07 * mo);
    for (const s of HAI) { hinh(c, C.diep, c => { c.moveTo(s * .22, -1.16); c.bezierCurveTo(s * .48, -1.16, s * .6, -1.3, s * .52, -1.54); c.bezierCurveTo(s * .82, -1.36, s * .76, -1.04, s * .34, -1.0); c.closePath(); }, .06); if (ro(24)) gop(c, 'bo.sung' + s, C.than, v => { v.thon(s * .53, -1.53, s * .68, -1.44, s * .69, -1.28, .08); v.thon(s * .42, -1.14, s * .44, -1.08, s * .42, -1.02, .03); v.thon(s * .5, -1.16, s * .54, -1.1, s * .52, -1.03, .03); }); }
    const vay = sin(t * 3) > .93 ? .12 : 0; // lâu lâu phẩy tai đuổi ruồi
    for (const s of HAI) { c.save(); c.translate(s * .42, -.98); c.rotate(s * (vay - .3 * so)); hinh(c, C.dat, c => { c.moveTo(0, -.1); c.bezierCurveTo(s * .24, -.22, s * .5, -.16, s * .62, .02); c.bezierCurveTo(s * .44, .18, s * .2, .18, 0, .1); c.closePath(); }, .06); to(c, C.sen, c => { c.moveTo(s * .14, -.02); c.bezierCurveTo(s * .28, -.1, s * .42, -.06, s * .5, .02); c.bezierCurveTo(s * .38, .1, s * .24, .1, s * .14, -.02); }, 0, 0); c.restore(); }
    hinh(c, C.dat, c => { c.moveTo(0, -1.26); c.bezierCurveTo(.34, -1.28, .5, -1.1, .47, -.92); c.bezierCurveTo(.45, -.8, .38, -.72, .36, -.6); c.bezierCurveTo(.34, -.44, -.34, -.44, -.36, -.6); c.bezierCurveTo(-.38, -.72, -.45, -.8, -.47, -.92); c.bezierCurveTo(-.5, -1.1, -.34, -1.28, 0, -1.26); }, .075);
    gop(c, 'bo.mat', C.nau, v => v.duong(p => { p.moveTo(.1, -1.2); p.bezierCurveTo(.3, -1.24, .45, -1.1, .42, -.92); p.bezierCurveTo(.41, -.8, .34, -.74, .25, -.76); p.bezierCurveTo(.1, -.8, .02, -1.02, .1, -1.2); }));
    hinh(c, C.nau, c => { c.moveTo(-.2, -1.2); c.quadraticCurveTo(-.2, -1.36, -.06, -1.3); c.quadraticCurveTo(0, -1.43, .1, -1.31); c.quadraticCurveTo(.24, -1.34, .2, -1.19); c.quadraticCurveTo(.1, -1.08, .06, -1.16); c.quadraticCurveTo(0, -1.04, -.06, -1.15); c.quadraticCurveTo(-.12, -1.07, -.2, -1.2); }, .045);
    doiMat(c, 0, -.94, .235, .125, tt, { mi: C.dat, sup: .3 });
    if (ro(26)) gop(c, 'bo.mi', C.than, v => { for (const s of HAI) for (let i = 0; i < 3; i++) v.thon(s * (.335 + .03 * i), -1.01 + .045 * i, s * (.385 + .03 * i), -1.05 + .05 * i, s * (.43 + .03 * i), -1.06 + .065 * i, .025); });
    maPhong(c, .36, -.62, .24, C.sen, tt.phong);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, nhai = binhThuong(tt) ? sin(t * 3.4) * .035 : 0; // hàm dưới đưa qua đưa lại: đang nhai lại
    if (mo > .05) haMom(c, 0, -.62, .37, .66, mo, null, 0);
    c.save(); c.translate(-.34, -.56); c.rotate(nhai * 3 - .06 + .4 * mo); net(c, c => { c.moveTo(.06, 0); c.quadraticCurveTo(-.14, .06, -.3, -.04); }, .04, C.than); if (ro(16)) { gop(c, 'bo.luavien', C.than, v => { for (let i = 0; i < 5; i++) { const x = -.24 - i * .062, y = -.01 - i * .05; v.cham(x, y - .055, .072, .045, .95); v.cham(x - .035, y + .045, .072, .045, .05); } }); gop(c, 'bo.lua', C.hoe, v => { for (let i = 0; i < 5; i++) { const x = -.24 - i * .062, y = -.01 - i * .05; v.cham(x, y - .055, .05, .026, .95); v.cham(x - .035, y + .045, .05, .026, .05); } }); } c.restore(); // bông lúa ngậm bên mép
    c.save(); c.translate(nhai * .5, -.08 * mo);
    hinh(c, C.sen, c => { c.moveTo(0, -.8); c.bezierCurveTo(.26, -.82, .47, -.74, .46, -.59); c.bezierCurveTo(.45, -.41, .2, -.42, 0, -.42); c.bezierCurveTo(-.2, -.42, -.45, -.41, -.46, -.59); c.bezierCurveTo(-.47, -.74, -.26, -.82, 0, -.8); }, .06);
    for (const s of HAI) to(c, C.than, bau(s * .2, -.68, .06, .042, s * .5), 0, 0);
    if (mo < .05) { c.translate(nhai, 0); mieng(c, 0, -.53, .24, tt, { cong: .28, day: .045 }); c.translate(-nhai, 0); }
    if (ro(22)) net(c, c => { c.moveTo(-.09, -.7); c.bezierCurveTo(-.13, -.53, .13, -.53, .09, -.7); }, .05, C.go); // thừng xỏ mũi
    c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 1.7) - .07 * tt.mo); this.mom(c, tt); c.restore(); } },
};

// ===================================================== CỠ 4 =====================================================
// MÈO · mèo mướp, lục lạc cổ đỏ. Hài: mèo là chất lỏng, thân chảy tràn thành vũng, một giọt mèo đang nhỏ xuống.
const VUNG_MEO = c => { c.moveTo(-.5, -.86); c.bezierCurveTo(-.9, -.62, -.99, -.2, -.96, .2); c.bezierCurveTo(-.94, .6, -1.02, .74, -1.16, .84); c.bezierCurveTo(-1.36, .98, -1.24, 1.12, -1.04, 1.08); c.bezierCurveTo(-.94, 1.06, -.92, 1.02, -.84, 1.04); c.bezierCurveTo(-.74, 1.08, -.8, 1.24, -.68, 1.24); c.bezierCurveTo(-.56, 1.24, -.62, 1.08, -.5, 1.06); c.bezierCurveTo(-.36, 1.04, -.24, 1.12, -.08, 1.1); c.bezierCurveTo(.06, 1.08, .08, 1.06, .18, 1.08); c.bezierCurveTo(.28, 1.12, .24, 1.2, .34, 1.2); c.bezierCurveTo(.44, 1.2, .4, 1.08, .52, 1.06); c.bezierCurveTo(.72, 1.04, .84, 1.14, 1.04, 1.12); c.bezierCurveTo(1.3, 1.1, 1.3, .92, 1.12, .8); c.bezierCurveTo(.98, .7, .94, .5, .95, .2); c.bezierCurveTo(.98, -.2, .88, -.62, .5, -.86); c.closePath(); };
CON.meo = {
  bung: [0, .2, .66], mieng: [0, -.46, .3],
  ve(c, tt) {
    const t = tt.t || 0, g = (t * .55) % 1;
    c.save(); c.translate(1.02, .78); c.rotate(sin(t * 1.6) * .09); c.translate(-1.02, -.78); hinh(c, C.tro, DUOI_MEO, .06); gop(c, 'meo.duoi', C.than, v => { vanNgang(v, dMeo, wMeo, [.42, .56, .7, .84], .075, .04); vanNgang(v, dMeo, wMeo, [.97], .1, .02); }); c.restore();
    hinh(c, C.tro, bau(-1.2 + .02 * g, 1.13 + Math.max(0, g - .55) * .16, .07 * Math.min(1, g * 2.2), .06 * Math.min(1, g * 2.2)), .045); // giọt mèo
    hinh(c, C.tro, VUNG_MEO, .085);
    gop(c, 'meo.van', C.than, v => { for (const s of HAI) { v.thon(s * .91, -.32, s * .8, -.24, s * .7, -.36, .08); v.thon(s * .955, -.05, s * .86, .02, s * .76, -.1, .085); v.thon(s * .955, .22, s * .86, .29, s * .77, .19, .085); v.thon(s * .96, .5, s * .86, .56, s * .74, .48, .08); v.thon(s * 1.02, .8, s * .88, .84, s * .7, .72, .075); } v.thon(-1.08, .98, -.9, .9, -.7, .97, .045); v.thon(.52, .99, .76, .92, 1.0, .98, .045); v.thon(-.3, 1.03, -.1, .98, .12, 1.03, .035); });
    bung(c, 0, .2, .66); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.5) - .06 * mo);
    for (const s of HAI) { c.save(); c.translate(s * .42, -1.1); c.rotate(s * (.55 * so + (s > 0 && sin(t * 2.3) > .95 ? .2 : 0))); hinh(c, C.tro, c => { c.moveTo(s * -.24, .02); c.bezierCurveTo(s * -.14, -.18, s * .02, -.32, s * .16, -.38); c.bezierCurveTo(s * .24, -.28, s * .26, -.06, s * .2, .2); c.closePath(); }, .065); to(c, C.sen, c => { c.moveTo(s * -.08, -.04); c.quadraticCurveTo(s * .02, -.2, s * .12, -.26); c.quadraticCurveTo(s * .16, -.12, s * .12, .06); c.closePath(); }, 0, 0); c.restore(); }
    hinh(c, C.tro, c => { c.moveTo(0, -1.2); c.bezierCurveTo(.4, -1.22, .74, -1.08, .74, -.82); c.bezierCurveTo(.74, -.52, .42, -.42, 0, -.42); c.bezierCurveTo(-.42, -.42, -.74, -.52, -.74, -.82); c.bezierCurveTo(-.74, -1.08, -.4, -1.22, 0, -1.2); }, .075);
    gop(c, 'meo.tran', C.than, v => { v.thon(0, -1.18, .01, -1.08, 0, -1, .065); for (const s of HAI) { v.thon(s * .14, -1.17, s * .13, -1.08, s * .09, -1.02, .06); v.thon(s * .71, -.86, s * .6, -.86, s * .5, -.9, .055); v.thon(s * .69, -.7, s * .6, -.72, s * .52, -.78, .05); } });
    doiMat(c, 0, -.87, .29, .15, tt, { mi: C.tro, sup: .34, long: C.ma });
    maPhong(c, .3, -.6, .26, C.diep, tt.phong);
    this.mom(c, tt); this.vong(c, tt); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.62, .34, .6, mo, [[-.6, .15], [.6, .15]]);
    c.save(); c.translate(0, -.08 * mo);
    for (const s of HAI) hinh(c, C.diep, bau(s * .11, -.64, .135, .095, s * .1), .038);
    if (mo < .05) mieng(c, 0, -.555, .1, tt, { cong: .2 });
    hinh(c, C.sen, c => { c.moveTo(-.075, -.745); c.quadraticCurveTo(0, -.78, .075, -.745); c.quadraticCurveTo(.045, -.67, 0, -.66); c.quadraticCurveTo(-.045, -.67, -.075, -.745); }, .035);
    if (ro(26)) gop(c, 'meo.ria', C.than, v => { for (const s of HAI) { v.thon(s * .22, -.68, s * .5, -.74, s * .82, -.68, .024); v.thon(s * .23, -.63, s * .5, -.62, s * .8, -.54, .024); v.thon(s * .2, -.59, s * .42, -.52, s * .66, -.42, .022); } }); c.restore();
  },
  vong(c, tt) { // vòng cổ trôi lềnh bềnh trên người mèo; há mồm thì vòng tụt xuống
    c.save(); c.translate(0, .1 * (tt.mo || 0));
    if (!((tt.mo || 0) > .3)) hinh(c, C.son, c => { c.moveTo(-.5, -.5); c.bezierCurveTo(-.24, -.38, .24, -.38, .5, -.5); c.bezierCurveTo(.5, -.42, .47, -.38, .44, -.36); c.bezierCurveTo(.2, -.26, -.2, -.26, -.44, -.36); c.bezierCurveTo(-.47, -.38, -.5, -.42, -.5, -.5); }, .042);
    c.translate(0, -.3); c.rotate(sin((tt.t || 0) * 3) * .14); if (!((tt.mo || 0) > .3)) { hinh(c, C.hoe, tron(0, .07, .1), .045); if (ro(24)) { to(c, C.than, tron(0, .11, .024), 0, 0); thon(c, -.09, .06, 0, .09, .09, .06, .026); } } c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); c.save(); c.translate(0, tho(tt, 1.5) - .06 * (tt.mo || 0)); if ((tt.mo || 0) > .05) this.mom(c, tt); this.vong(c, tt); c.restore(); },
};
const dMeo = noi(cb(1.02, .92, 1.3, .92, 1.38, .62, 1.24, .38), cb(1.24, .38, 1.12, .18, 1.18, -.02, 1.36, -.06)), wMeo = deu(.095), DUOI_MEO = thuon(dMeo, wMeo, 22);

// CÁO · mặt nạ giấy bồi Trung thu. Hài: cáo mượn oai hùm, tự lấy than vẽ vằn hổ lên người mà vẽ méo, mặt nạ hổ đội lệch.
const DUOI_CAO = c => { c.moveTo(.55, .7); c.bezierCurveTo(.68, 1.08, .98, 1.22, 1.22, 1.06); c.bezierCurveTo(1.46, .88, 1.4, .52, 1.3, .28); c.bezierCurveTo(1.2, .06, 1.16, -.12, 1.22, -.36); c.bezierCurveTo(1.0, -.16, .86, .06, .84, .3); c.bezierCurveTo(.82, .5, .78, .62, .55, .7); };
CON.cao = {
  bung: [0, .23, .66], mieng: [0, -.42, .29],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.7, .9); c.rotate(sin(t * 1.9) * .06); c.translate(-.7, -.9); hinh(c, C.dat, DUOI_CAO, .07);
    hinh(c, C.diep, c => { c.moveTo(1.22, -.36); c.bezierCurveTo(1.0, -.16, .89, 0, .86, .16); c.quadraticCurveTo(.94, .06, 1.0, .17); c.quadraticCurveTo(1.07, .04, 1.13, .15); c.quadraticCurveTo(1.2, .03, 1.26, .14); c.bezierCurveTo(1.2, -.02, 1.17, -.16, 1.22, -.36); }, .055); if (ro(26)) gop(c, 'cao.duoi', C.than, v => { v.thon(.96, .92, 1.08, .78, 1.08, .5, .05); v.thon(1.14, .92, 1.26, .74, 1.24, .46, .05); }); c.restore();
    hinh(c, C.dat, THAN, .085); vanIn(c, 'caocao');
    // vằn hổ tự vẽ bằng than: cái cong cái thẳng, cái chảy mực, cái gạch xoá
    gop(c, 'cao.van', C.than, v => { v.thon(-.96, -.24, -.86, -.06, -.74, -.22, .08); v.thon(-.96, .04, -.88, .0, -.76, .1, .065); v.thon(-.95, .32, -.88, .46, -.78, .28, .085); v.thon(-.9, .6, -.82, .52, -.7, .58, .06); v.thon(.96, -.26, .88, -.18, .74, -.34, .07); v.thon(.97, .0, .84, .1, .76, -.06, .085); v.thon(.96, .28, .9, .22, .78, .3, .06); v.thon(.92, .5, .84, .62, .74, .5, .06); v.thon(-.86, .02, -.88, .12, -.86, .2, .04); v.thon(.85, .06, .87, .16, .85, .22, .04); v.cham(-.86, .24, .026, .036); v.cham(.85, .26, .022, .03); });
    for (const s of HAI) { hinh(c, C.than, c => { c.moveTo(s * .2, 1.13); c.bezierCurveTo(s * .16, .92, s * .3, .84, s * .44, .85); c.bezierCurveTo(s * .62, .85, s * .74, .96, s * .7, 1.13); c.closePath(); }, .06); if (ro(26)) for (const x of [.36, .5]) thon(c, s * x, .98, s * x, 1.04, s * x, 1.1, .03, C.dat); }
    bung(c, 0, .23, .66); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0;
    c.save(); c.translate(0, tho(tt, 2.4) - .06 * mo);
    for (const s of HAI) { c.save(); c.translate(s * .4, -1.08); c.rotate(s * (.4 * (tt.so || 0) + (s < 0 && sin(t * 1.7) > .94 ? -.14 : 0))); hinh(c, C.dat, c => { c.moveTo(s * -.24, .02); c.bezierCurveTo(s * -.12, -.22, s * .02, -.38, s * .16, -.44); c.bezierCurveTo(s * .28, -.3, s * .3, -.06, s * .24, .2); c.closePath(); }, .065); if (s < 0) { to(c, C.than, c => { c.moveTo(.0, -.24); c.quadraticCurveTo(-.08, -.36, -.15, -.39); c.quadraticCurveTo(-.24, -.28, -.25, -.12); c.quadraticCurveTo(-.12, -.13, 0, -.24); }, 0, 0); } c.restore(); }
    hinh(c, C.dat, c => { c.moveTo(0, -1.24); c.bezierCurveTo(.3, -1.26, .52, -1.18, .62, -1.0); c.bezierCurveTo(.7, -.88, .84, -.8, .96, -.7); c.bezierCurveTo(.76, -.7, .62, -.6, .46, -.52); c.bezierCurveTo(.3, -.44, .16, -.4, 0, -.4); c.bezierCurveTo(-.16, -.4, -.3, -.44, -.46, -.52); c.bezierCurveTo(-.62, -.6, -.76, -.7, -.96, -.7); c.bezierCurveTo(-.84, -.8, -.7, -.88, -.62, -1.0); c.bezierCurveTo(-.52, -1.18, -.3, -1.26, 0, -1.24); }, .075);
    for (const s of HAI) to(c, C.diep, c => { c.moveTo(s * .88, -.72); c.bezierCurveTo(s * .7, -.78, s * .46, -.7, s * .3, -.78); c.bezierCurveTo(s * .2, -.7, s * .08, -.68, 0, -.68); c.lineTo(0, -.43); c.bezierCurveTo(s * .16, -.43, s * .3, -.47, s * .44, -.55); c.bezierCurveTo(s * .6, -.63, s * .72, -.7, s * .88, -.72); }, 0, 0);
    doiMat(c, 0, -.88, .27, .13, tt, { mi: C.dat, sup: .34 });
    if (ro(20)) for (const s of HAI) thon(c, s * .12, -.86, s * .3, -1.07, s * .52, -1.02, .06); // đuôi mắt xếch
    maPhong(c, .3, -.6, .24, C.diep, tt.phong);
    this.mom(c, tt);
    if (ro(16)) thon(c, -.6, -1.0, -.2, -1.24, .3, -1.24, .05, C.son); // dây buộc mặt nạ
    c.save(); c.translate(.53, -1.23); c.scale(.92, .92); c.rotate(.36 + .05 * sin(t * 2.4) + .25 * (tt.so || 0)); this.matNa(c); c.restore(); c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.58, .34, .6, mo, [[-.6, .13], [.6, .13]]); else { mieng(c, .02, -.53, .15, tt, { cong: .5 }); if (binhThuong(tt) && ro(22)) thon(c, .15, -.55, .24, -.57, .27, -.66, .04); } // nhếch mép
    c.save(); c.translate(0, -.07 * mo); hinh(c, C.than, bau(0, -.67, .085, .06), .03); if (ro(26)) to(c, C.diep, bau(-.03, -.69, .022, .014), 0, 0); c.restore();
  },
  matNa(c) { // mặt nạ hổ giấy bồi, đội lệch
    for (const s of HAI) hinh(c, C.hoe, tron(s * .23, -.22, .1), .048);
    hinh(c, C.hoe, c => { c.moveTo(0, -.29); c.bezierCurveTo(.23, -.3, .37, -.14, .35, .05); c.bezierCurveTo(.32, .23, .16, .32, 0, .32); c.bezierCurveTo(-.16, .32, -.32, .23, -.35, .05); c.bezierCurveTo(-.37, -.14, -.23, -.3, 0, -.29); }, .055);
    if (!ro(16)) return;
    to(c, C.diep, bau(0, .16, .17, .1), 0, 0);
    gop(c, 'cao.matna', C.than, v => { v.cham(-.14, -.03, .055, .06); v.cham(.14, -.03, .055, .06); v.thon(-.08, -.23, 0, -.27, .08, -.23, .04); v.thon(-.055, -.16, 0, -.19, .055, -.16, .035); for (const s of HAI) { v.thon(s * .34, -.08, s * .28, -.06, s * .23, -.09, .042); v.thon(s * .335, .07, s * .27, .08, s * .21, .05, .042); v.thon(s * .05, -.1, s * .14, -.16, s * .24, -.12, .036); } v.thon(-.13, .19, 0, .28, .13, .19, .036); });
    to(c, C.son, bau(0, .09, .055, .04), 0, 0); if (ro(30)) for (const s of HAI) to(c, C.son, tron(s * .24, .15, .04), 0, 0);
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 2.4) - .06 * tt.mo); this.mom(c, tt); c.restore(); } },
};

// mỏ chim nhìn nghiêng, quay sang trái, há bằng cách bẻ hai nửa quanh gốc (x,y). chop: màu chót mỏ
function moChim(c, x, y, mo, tt, dai, mauTren, mauDuoi, chop) {
  const k = dai * (1 + .18 * mo); c.save(); c.translate(x, y);
  if (mo > .03) { to(c, C.nau, c => { c.moveTo(k * .16, -.04); c.lineTo(-k * .8, -.46 * mo * k - .02); c.quadraticCurveTo(-k * .3, .1 * mo, -k * .72, .5 * mo * k + .04); c.lineTo(k * .16, .1); c.closePath(); }, 0, 0); if (mo > .25) hinh(c, C.sen, c => { c.moveTo(k * .1, .08); c.bezierCurveTo(-k * .2, -.02, -k * .4, .1 * mo, -k * .56, .24 * mo * k); c.bezierCurveTo(-k * .3, .3 * mo * k, -k * .1, .16, k * .1, .08); }, .032); }
  c.save(); c.rotate(-.55 * mo); hinh(c, mauDuoi, c => { c.moveTo(k * .16, .02); c.lineTo(-k * .62, .09); c.bezierCurveTo(-k * .42, .2, -k * .1, .21, k * .16, .17); c.closePath(); }, .045); c.restore();
  c.save(); c.rotate(.52 * mo); hinh(c, mauTren, c => { c.moveTo(k * .16, .04); c.bezierCurveTo(-k * .2, .09, -k * .6, .08, -k * .92, .15); c.bezierCurveTo(-k * .84, -.08, -k * .4, -.21, k * .16, -.17); c.closePath(); }, .05); if (chop) to(c, chop, c => { c.moveTo(-k * .56, .07); c.quadraticCurveTo(-k * .64, -.02, -k * .6, -.08); c.quadraticCurveTo(-k * .82, .02, -k * .87, .12); c.closePath(); }, 0, 0); if (ro(28)) thon(c, -k * .26, -.05, -k * .18, -.085, -k * .08, -.07, .03); c.restore();
  c.restore();
}
const LONG_GA = [[.02, 'cham'], [.4, 'go'], [.78, 'nau'], [1.14, 'hoe']];
// GÀ MÁI · Đàn gà Đông Hồ: lông răng lược, khoáy ở vai cánh, đuôi lá. Hài: mẹ thì oai vệ, dưới cánh thò ra một đứa con đang hóng chuyện.
CON.ga = {
  bung: [-.02, .2, .67], mieng: [-.86, -.92, .26],
  ve(c, tt) {
    const t = tt.t || 0, so = tt.so || 0;
    c.save(); c.translate(.6, -.5); c.rotate(sin(t * 2) * .03 + .14 * so); c.translate(-.6, .5); // đuôi: bốn chiếc lông lá
    for (const [q, m] of LONG_GA) { c.save(); c.translate(.54, -.46); c.rotate(q); hinh(c, C[m], c => { c.moveTo(-.12, .02); c.bezierCurveTo(-.2, -.36, -.08, -.7, .18, -.8); c.bezierCurveTo(.3, -.54, .28, -.18, .14, .06); c.closePath(); }, .06); if (ro(28)) thon(c, .02, -.1, 0, -.46, .15, -.7, .035); c.restore(); } c.restore();
    for (const x of [-.3, .2]) { ong(c, C.hoe, c => { c.moveTo(x, .9); c.lineTo(x, 1.1); c.moveTo(x - .2, 1.15); c.lineTo(x, 1.1); c.lineTo(x + .15, 1.15); }, .055, .035); }
    // đứa con thò đầu dưới cánh mẹ, thỉnh thoảng rụt vào
    c.save(); c.translate(1.05 - .12 * Math.max(0, sin(t * .9)) ** 8, .66 + .03 * sin(t * 3.4)); c.rotate(.1); hinh(c, C.hoe, tron(0, 0, .2), .055); hinh(c, C.son, c => { c.moveTo(.14, -.06); c.lineTo(.3, .01); c.lineTo(.14, .08); c.closePath(); }, .04); if (ro(18)) { to(c, C.diep, tron(.03, -.05, .066), 0, 0); net(c, tron(.03, -.05, .066), .026); to(c, C.than, tron(.045, -.045, .032), 0, 0); } if (ro(24)) gop(c, 'ga.long', C.than, v => { v.thon(-.02, -.19, 0, -.25, .04, -.28, .03); v.thon(-.06, -.18, -.08, -.24, -.06, -.29, .03); }); c.restore();
    hinh(c, C.son, c => { c.moveTo(-.98, .1); c.bezierCurveTo(-1, -.5, -.6, -.9, -.06, -.92); c.bezierCurveTo(.5, -.95, .84, -.84, .98, -.5); c.bezierCurveTo(1.06, -.2, 1.02, .14, .94, .38); c.bezierCurveTo(.8, .8, .46, 1.0, 0, 1.0); c.bezierCurveTo(-.56, 1.0, -.96, .68, -.98, .1); }, .085); vanIn(c, 'gaga');
    if (ro(22)) gop(c, 'ga.uc', C.nau, v => { v.luoc(0, .1, .8, 2.0, 3.5, 7, .13, .3, .06); v.luoc(0, .08, .82, .9, 1.9, 5, .1, .3, .05); });
    this.canh(c, tt); bung(c, -.02, .2, .67); this.dau(c, tt);
  },
  canh(c, tt) {
    const t = tt.t || 0; c.save(); c.translate(.7, -.4); c.rotate(-.05 + .03 * sin(t * 2.1) - .34 * (tt.so || 0)); c.translate(-.7, .4);
    hinh(c, C.nau, c => { c.moveTo(.44, -.64); c.bezierCurveTo(.76, -.8, 1.1, -.6, 1.14, -.2); c.bezierCurveTo(1.17, .14, 1.08, .42, .92, .66); c.bezierCurveTo(.88, .56, .84, .5, .78, .46); c.bezierCurveTo(.84, .06, .74, -.32, .44, -.64); }, .07);
    if (ro(20)) gop(c, 'ga.canh', C.hoe, v => { xoay(v, .86, -.4, .16, 1); v.thon(.86, -.14, .98, .0, .97, .22, .055); v.thon(.86, .06, .94, .2, .92, .42, .05); v.thon(1.0, -.2, 1.08, -.06, 1.07, .12, .05); }); c.restore();
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, p = tt.phong || 0, gat = Math.max(0, sin(t * 2.6)) ** 6 * .05; // gật gù như gà đi
    c.save(); c.translate(-.02 - gat, tho(tt) + gat * .5);
    hinh(c, C.hoe, c => { c.moveTo(-.68, -1.06); c.bezierCurveTo(-.72, -.8, -.86, -.62, -.96, -.36); c.quadraticCurveTo(-.84, -.42, -.78, -.42); c.quadraticCurveTo(-.76, -.34, -.7, -.3); c.quadraticCurveTo(-.62, -.42, -.56, -.46); c.quadraticCurveTo(-.5, -.4, -.42, -.38); c.quadraticCurveTo(-.36, -.5, -.28, -.54); c.quadraticCurveTo(-.18, -.48, -.06, -.5); c.quadraticCurveTo(-.02, -.6, .08, -.68); c.bezierCurveTo(-.08, -.82, -.12, -.98, -.14, -1.1); c.closePath(); }, .07);
    if (ro(24)) gop(c, 'ga.co', C.nau, v => { v.thon(-.62, -.88, -.68, -.7, -.78, -.52, .045); v.thon(-.5, -.86, -.52, -.7, -.6, -.54, .045); v.thon(-.38, -.84, -.36, -.72, -.4, -.56, .045); v.thon(-.26, -.84, -.2, -.74, -.18, -.62, .045); });
    maPhong1(c, -.5, -.68, .3, C.hoe, p); // diều phồng
    c.save(); c.translate(-.1 * mo + .06 * mo, .02 * mo); c.translate(-.4, -1.0); c.rotate(.14 * mo); c.translate(.4, 1.0);
    c.save(); c.translate(-.4, -1.3); c.rotate(.05 * sin(t * 5) + .2 * (tt.so || 0)); c.translate(.4, 1.3); hinh(c, C.son, c => { c.moveTo(-.66, -1.24); c.bezierCurveTo(-.74, -1.38, -.6, -1.46, -.52, -1.35); c.bezierCurveTo(-.5, -1.54, -.3, -1.54, -.32, -1.35); c.bezierCurveTo(-.18, -1.46, -.06, -1.34, -.16, -1.18); c.closePath(); }, .055); c.restore();
    moChim(c, -.6, -1.02, mo, tt, .42, C.hoe, C.hoe);
    hinh(c, C.son, c => { c.moveTo(-.6, -.9); c.bezierCurveTo(-.76, -.74, -.62, -.6, -.52, -.7); c.bezierCurveTo(-.46, -.78, -.48, -.86, -.5, -.9); c.closePath(); }, .045);
    hinh(c, C.son, c => { c.moveTo(-.42, -1.32); c.bezierCurveTo(-.2, -1.32, -.1, -1.18, -.12, -1.04); c.bezierCurveTo(-.14, -.88, -.3, -.82, -.44, -.84); c.bezierCurveTo(-.6, -.86, -.68, -.96, -.67, -1.08); c.bezierCurveTo(-.66, -1.24, -.56, -1.32, -.42, -1.32); }, .06);
    mat(c, -.4, -1.09, .15, tt.nx, tt.ny, tt.nham, { mi: C.son }); if (ro(22)) thon(c, -.57, -1.22 - .04 * (tt.so || 0), -.4, -1.33, -.23, -1.2, .05);
    c.restore(); c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.46); },
};

// NHỒNG · đậu cành trúc trong lồng, mỏ son. Hài: hai mảng da vàng sau gáy thành cái tai nghe, chuyên nghe lỏm rồi nhại lại, mỏ không lúc nào ngậm.
const canhNhong = s => c => { c.moveTo(s * .5, -.62); c.bezierCurveTo(s * .92, -.7, s * 1.14, -.36, s * 1.12, .06); c.bezierCurveTo(s * 1.1, .42, s * .98, .7, s * .7, .98); c.bezierCurveTo(s * .74, .74, s * .78, .5, s * .78, .24); c.bezierCurveTo(s * .78, -.1, s * .7, -.36, s * .5, -.62); };
CON.nhong = {
  bung: [0, .2, .66], mieng: [-.62, -.82, .26],
  ve(c, tt) {
    const t = tt.t || 0, so = tt.so || 0;
    c.save(); c.translate(.3, .9); c.rotate(sin(t * 2.7) * .06); for (const q of [-.42, -.72, -1.0]) { c.save(); c.rotate(q); hinh(c, C.cham, c => { c.moveTo(-.1, -.1); c.lineTo(-.11, .36); c.quadraticCurveTo(0, .46, .11, .36); c.lineTo(.1, -.1); c.closePath(); }, .05); c.restore(); } c.restore(); // đuôi ngắn ba chiếc lông
    hinh(c, C.ma, THUOC_TRUC, .05); if (ro(20)) gop(c, 'nhong.dot', C.than, v => { for (const x of [-.86, -.02, .82]) { v.thon(x, .99, x + .02, 1.07, x, 1.15, .045); v.thon(x + .05, .99, x + .07, 1.07, x + .05, 1.15, .03); } });
    hinh(c, C.cham, c => { c.moveTo(-.94, .04); c.bezierCurveTo(-.94, -.58, -.56, -.98, 0, -.98); c.bezierCurveTo(.56, -.98, .94, -.58, .94, .04); c.bezierCurveTo(.94, .66, .56, 1.02, 0, 1.02); c.bezierCurveTo(-.56, 1.02, -.94, .66, -.94, .04); }, .085);
    if (ro(26)) gop(c, 'nhong.uc', C.go, v => v.luoc(0, .16, .8, .9, 2.24, 7, .1, .2, .05));
    for (const s of HAI) { c.save(); c.translate(s * .6, -.56); c.rotate(s * (-.05 + .03 * sin(t * 2.2 + s) - .34 * so)); c.translate(-s * .6, .56); hinh(c, C.cham, canhNhong(s), .07);
      if (ro(16)) { to(c, C.diep, c => { c.moveTo(s * .82, .3); c.quadraticCurveTo(s * .96, .36, s * 1.05, .28); c.quadraticCurveTo(s * 1.04, .42, s * .98, .54); c.quadraticCurveTo(s * .9, .56, s * .81, .5); c.closePath(); }, 0, 0); gop(c, 'nhong.canh' + s, C.go, v => { v.thon(s * .72, -.5, s * .92, -.34, s * .98, -.06, .05); v.thon(s * .84, -.5, s * 1.02, -.32, s * 1.05, -.06, .045); v.thon(s * .8, -.2, s * .88, .02, s * .88, .2, .045); }); } c.restore(); }
    for (const x of [-.26, .26]) for (const d of [-.09, 0, .09]) hinh(c, C.hoe, bau(x + d, 1.0, .045, .09, d * 2), .032); // ngón chân quặp cành
    bung(c, 0, .2, .66); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, noi = binhThuong(tt) && !tt.nham ? Math.max(0, sin(t * 9) * sin(t * 1.3)) * .4 : 0, mo = Math.max(tt.mo || 0, noi, tt.chin ? .4 : 0); // lép bép luôn mồm
    c.save(); c.translate(0, tho(tt, 2.6)); c.rotate(noi * .07 + .06 * (tt.mo || 0));
    maPhong1(c, -.12, -.56, .3, C.cham, tt.phong);
    if (ro(14)) gop(c, 'nhong.chom', C.than, v => { v.thon(-.16, -1.3, -.22, -1.4, -.34, -1.44, .085); v.thon(-.02, -1.32, -.04, -1.45, -.14, -1.52, .09); v.thon(.12, -1.32, .14, -1.43, .08, -1.51, .08); });
    moChim(c, -.36, -.86, mo, tt, .62, C.son, C.son, C.hoe);
    hinh(c, C.cham, c => { c.moveTo(.02, -1.4); c.bezierCurveTo(.34, -1.4, .56, -1.18, .56, -.92); c.bezierCurveTo(.56, -.62, .32, -.44, .02, -.44); c.bezierCurveTo(-.24, -.44, -.36, -.56, -.36, -.72); c.quadraticCurveTo(-.3, -.86, -.38, -1.0); c.bezierCurveTo(-.44, -1.2, -.28, -1.4, .02, -1.4); }, .075);
    // tai nghe bằng da vàng: quai vòng qua đỉnh đầu, chụp ở một bên
    net(c, c => { c.moveTo(.5, -.96); c.bezierCurveTo(.5, -1.5, -.34, -1.5, -.44, -1.06); }, .13); ong(c, C.hoe, c => { c.moveTo(.5, -.98); c.bezierCurveTo(.48, -1.47, -.32, -1.47, -.43, -1.06); }, .045, .035);
    hinh(c, C.hoe, c => { c.moveTo(.36, -1.12); c.bezierCurveTo(.56, -1.2, .7, -1.04, .68, -.86); c.bezierCurveTo(.66, -.68, .5, -.6, .36, -.68); c.bezierCurveTo(.3, -.82, .3, -.98, .36, -1.12); }, .055); if (ro(26)) gop(c, 'nhong.tai', C.than, v => { v.thon(.44, -1.02, .5, -.9, .44, -.76, .035); v.thon(.53, -1.0, .59, -.88, .53, -.76, .03); });
    mat(c, -.22, -1.1, .155, tt.nx, tt.ny, tt.nham, { mi: C.cham }); mat(c, .14, -1.09, .17, tt.nx, tt.ny, tt.nham, { mi: C.cham });
    c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); },
};
const THUOC_TRUC = c => { c.moveTo(-1.16, .98); c.lineTo(1.16, .98); c.quadraticCurveTo(1.24, 1.07, 1.16, 1.16); c.lineTo(-1.16, 1.16); c.quadraticCurveTo(-1.24, 1.07, -1.16, .98); };

// ===================================================== CỠ 5 (tiếp) ================================================
// CHÓ CỨU HỘ · chó vàng bốn mắt (hai đốm trên mày), đeo thùng gỗ. Hài: thân là cái phao cứu sinh, tự cứu mình trước đã; một tai vểnh một tai cụp.
const DAI_PHAO = [-.72, .72, 2.42, 3.86]; // góc bốn khúc trắng của phao
CON.cho = {
  bung: [0, .2, .66], mieng: [0, -.44, .3],
  ve(c, tt) {
    const t = tt.t || 0, vui = 1 + (tt.vui || 0) - (tt.so || 0) * .9;
    c.save(); c.translate(.82, .5); c.rotate(sin(t * 11) * .2 * vui); hinh(c, C.hoe, c => { c.moveTo(-.12, -.1); c.bezierCurveTo(.12, -.1, .3, -.24, .3, -.62); c.bezierCurveTo(.52, -.44, .56, -.02, .34, .2); c.bezierCurveTo(.18, .34, -.04, .32, -.14, .2); c.closePath(); }, .065); to(c, C.diep, c => { c.moveTo(.3, -.54); c.bezierCurveTo(.4, -.46, .46, -.32, .45, -.2); c.quadraticCurveTo(.38, -.28, .29, -.26); c.quadraticCurveTo(.32, -.4, .3, -.54); }, 0, 0); c.restore();
    hinh(c, C.hoe, c => { c.moveTo(-.62, .1); c.bezierCurveTo(-.7, -.5, -.5, -.86, 0, -.86); c.bezierCurveTo(.5, -.86, .7, -.5, .62, .1); c.closePath(); }, .07);
    for (const s of HAI) { hinh(c, C.hoe, c => { c.moveTo(s * .24, 1.2); c.bezierCurveTo(s * .18, .98, s * .34, .88, s * .48, .9); c.bezierCurveTo(s * .7, .9, s * .82, 1.04, s * .76, 1.2); c.closePath(); }, .065); if (ro(24)) for (const x of [.42, .56]) thon(c, s * x, 1.06, s * x, 1.12, s * x, 1.18, .035); }
    // phao: vòng son, bốn khúc trắng, hai bên có dây chạc
    if (ro(18)) for (const s of HAI) net(c, c => { c.moveTo(s * .76, -.36); c.quadraticCurveTo(s * 1.26, .2, s * .76, .78); }, .055);
    hinh(c, C.son, tron(0, .2, .95), .085);
    for (const a of DAI_PHAO) hinh(c, C.diep, c => { c.moveTo(cos(a - .19) * .74, .2 + sin(a - .19) * .74); c.lineTo(cos(a - .19) * .95, .2 + sin(a - .19) * .95); c.arc(0, .2, .95, a - .19, a + .19); c.lineTo(cos(a + .19) * .74, .2 + sin(a + .19) * .74); c.closePath(); }, .045);
    if (ro(30)) gop(c, 'cho.phao', C.nau, v => { for (const [a, b] of [[-.42, .42], [2.72, 3.56], [.98, 2.16]]) for (let i = 0; i < 6; i++) { const g = a + (b - a) * (i + .5) / 6; v.thon(cos(g) * .9, .2 + sin(g) * .9, cos(g + .03) * .87, .2 + sin(g + .03) * .87, cos(g + .06) * .84, .2 + sin(g + .06) * .84, .03); } });
    bung(c, 0, .2, .66); this.dau(c, tt); this.tay(c, tt);
  },
  tay(c, tt) { // hai tay vắt lên thành phao
    const q = .5 * (tt.so || 0); for (const s of HAI) { c.save(); c.translate(s * .8, -.36); c.rotate(-s * q); c.translate(-s * .8, .36); hinh(c, C.hoe, c => { c.moveTo(s * .52, -.62); c.bezierCurveTo(s * .7, -.72, s * .92, -.6, s * .93, -.42); c.bezierCurveTo(s * .94, -.24, s * .78, -.16, s * .66, -.22); c.bezierCurveTo(s * .52, -.28, s * .46, -.46, s * .52, -.62); }, .06); if (ro(26)) for (const d of [0, .1]) thon(c, s * (.7 + d), -.3 - d * .4, s * (.71 + d), -.25 - d * .4, s * (.7 + d), -.2 - d * .5, .035); c.restore(); } },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 3) - .06 * mo);
    c.save(); c.translate(.4, -1.14); c.rotate(-.5 * so + (sin(t * 1.9) > .93 ? .14 : 0)); hinh(c, C.nau, c => { c.moveTo(-.2, .04); c.bezierCurveTo(-.14, -.24, .06, -.38, .26, -.32); c.bezierCurveTo(.44, -.26, .52, -.1, .5, .08); c.bezierCurveTo(.4, -.04, .3, -.04, .16, .2); c.closePath(); }, .065); c.restore(); // tai vểnh gập đầu
    hinh(c, C.hoe, c => { c.moveTo(0, -1.32); c.bezierCurveTo(.36, -1.34, .56, -1.14, .56, -.88); c.bezierCurveTo(.56, -.62, .36, -.42, 0, -.42); c.bezierCurveTo(-.36, -.42, -.56, -.62, -.56, -.88); c.bezierCurveTo(-.56, -1.14, -.36, -1.34, 0, -1.32); }, .075);
    to(c, C.diep, c => { c.moveTo(-.05, -1.27); c.quadraticCurveTo(0, -1.29, .05, -1.27); c.bezierCurveTo(.08, -1.06, .1, -.92, .3, -.8); c.bezierCurveTo(.42, -.68, .34, -.47, 0, -.46); c.bezierCurveTo(-.34, -.47, -.42, -.68, -.3, -.8); c.bezierCurveTo(-.1, -.92, -.08, -1.06, -.05, -1.27); }, 0, 0);
    c.save(); c.translate(-.42, -1.18); c.rotate(.6 * so + .05 * sin(t * 2)); hinh(c, C.nau, c => { c.moveTo(.16, -.06); c.bezierCurveTo(-.06, -.22, -.4, -.1, -.46, .2); c.bezierCurveTo(-.5, .44, -.38, .66, -.22, .64); c.bezierCurveTo(-.06, .6, -.06, .3, .1, .16); c.closePath(); }, .065); c.restore(); // tai cụp
    to(c, C.nau, bau(-.23, -1.14, .075, .045, -.3), 0, 0); to(c, C.nau, bau(.23, -1.14, .075, .045, .3), 0, 0); // chó bốn mắt
    doiMat(c, 0, -.94, .225, .13, tt, { mi: C.hoe });
    maPhong(c, .3, -.62, .25, C.diep, tt.phong);
    this.mom(c, tt); c.restore();
  },
  mom(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0;
    if (binhThuong(tt)) { c.save(); c.translate(.1, -.56); c.scale(1, 1 + .16 * sin(t * 11)); hinh(c, C.sen, c => { c.moveTo(-.09, -.02); c.lineTo(.09, -.02); c.bezierCurveTo(.13, .26, -.11, .26, -.09, -.02); }, .042); if (ro(28)) thon(c, 0, 0, .005, .06, 0, .13, .025); c.restore(); } // thè lưỡi thở hồng hộc
    if (mo > .05) haMom(c, 0, -.62, .34, .62, mo, [[-.62, .11], [.62, .11]]); else mieng(c, 0, -.58, .2, tt, { cong: .55 });
    c.save(); c.translate(0, -.06 * mo); hinh(c, C.than, c => { c.moveTo(-.12, -.78); c.quadraticCurveTo(0, -.84, .12, -.78); c.bezierCurveTo(.12, -.7, .06, -.65, 0, -.65); c.bezierCurveTo(-.06, -.65, -.12, -.7, -.12, -.78); }, .035); if (ro(24)) to(c, C.diep, bau(-.045, -.765, .03, .016), 0, 0); c.restore();
  },
  thung(c, tt) { // thùng gỗ đai tre lủng lẳng dưới cằm; há mồm thì tạt sang bên
    const mo = tt.mo || 0;
    c.save(); c.translate(.34 * mo, -.4 + .12 * mo); c.rotate(sin((tt.t || 0) * 2.3) * .07 - .5 * mo);
    hinh(c, C.dat, c => { c.moveTo(-.2, 0); c.quadraticCurveTo(0, -.04, .2, 0); c.quadraticCurveTo(.27, .13, .2, .26); c.quadraticCurveTo(0, .3, -.2, .26); c.quadraticCurveTo(-.27, .13, -.2, 0); }, .055);
    gop(c, 'cho.thung', C.than, v => { v.thon(-.11, -.01, -.16, .13, -.11, .27, .05); v.thon(.11, -.01, .16, .13, .11, .27, .05); v.thon(-.03, .06, 0, .07, .04, .06, .022); v.thon(-.04, .2, 0, .21, .04, .2, .022); }); hinh(c, C.son, tron(0, .13, .05), .03);
    c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.4); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 3) - .06 * tt.mo); this.mom(c, tt); c.restore(); } this.thung(c, tt); },
};

// KHỈ · vòng kim cô, tóc xoáy. Hài: bắt chước Tề Thiên mà gậy như ý là cái đũa cả vắt đuôi; tay gãi đầu, tay vỗ bụng.
CON.khi = {
  bung: [0, .23, .66], mieng: [0, -.44, .32],
  ve(c, tt) {
    const t = tt.t || 0, gai = this.gai(tt);
    c.save(); c.translate(-.7, .84); c.rotate(sin(t * 1.7) * .05); c.translate(.7, -.84);
    c.save(); c.translate(-1.12, .34); c.rotate(-.35); hinh(c, C.hoe, c => { c.moveTo(-.055, -.58); c.quadraticCurveTo(0, -.66, .055, -.58); c.lineTo(.045, .44); c.lineTo(-.045, .44); c.closePath(); }, .04); if (ro(22)) gop(c, 'khi.dua', C.son, v => v.duong(p => { p.rect(-.05, -.48, .1, .07); p.rect(-.05, -.36, .1, .035); })); c.restore(); // gậy như ý = cái đũa cả
    ong(c, C.nau, c => { c.moveTo(-.66, .84); c.bezierCurveTo(-1.12, 1.16, -1.44, .8, -1.26, .42); c.bezierCurveTo(-1.18, .24, -.94, .26, -.96, .44); c.bezierCurveTo(-.98, .56, -1.14, .54, -1.14, .42); }, .1, .05); c.restore();
    ong(c, C.nau, c => { c.moveTo(-.8, -.32); c.quadraticCurveTo(-1.34, -.62, -1.02, -1.04); c.lineTo(-.66, -1.24); }, .19, .06); // tay giơ lên gãi đầu
    hinh(c, C.nau, THAN, .085); vanIn(c, 'khikhi');
    if (ro(24)) gop(c, 'khi.long', C.dat, v => { v.luoc(0, .16, .82, -.5, .9, 7, .11, .25, .05); v.luoc(0, .16, .82, 2.3, 3.7, 7, .11, -.25, .05); });
    for (const s of HAI) { hinh(c, C.sen, c => { c.moveTo(s * .16, 1.13); c.bezierCurveTo(s * .1, .98, s * .24, .9, s * .4, .9); c.bezierCurveTo(s * .64, .88, s * .86, .98, s * .84, 1.13); c.closePath(); }, .06); if (ro(26)) for (const x of [.32, .46, .6]) thon(c, s * x, 1.02, s * (x + .01), 1.07, s * x, 1.12, .035); }
    bung(c, 0, .23, .66); this.dau(c, tt, gai); this.tay(c, tt);
  },
  gai: tt => sin((tt.t || 0) * 13) * (sin((tt.t || 0) * .9) > 0 ? 1 : 0) * .05, // gãi một hồi lại nghỉ
  dau(c, tt, gai) {
    const mo = tt.mo || 0;
    c.save(); c.translate(0, tho(tt, 2.3) - .06 * mo); c.rotate(gai * .5);
    for (const s of HAI) { hinh(c, C.nau, bau(s * .58, -.9, .19, .22), .065); to(c, C.sen, bau(s * .6, -.89, .1, .13), 0, 0); }
    hinh(c, C.nau, c => { c.moveTo(0, -1.4); c.bezierCurveTo(.36, -1.4, .58, -1.2, .58, -.9); c.bezierCurveTo(.58, -.6, .36, -.42, 0, -.42); c.bezierCurveTo(-.36, -.42, -.58, -.6, -.58, -.9); c.bezierCurveTo(-.58, -1.2, -.36, -1.4, 0, -1.4); }, .075);
    hinh(c, C.sen, c => { c.moveTo(0, -1.04); c.bezierCurveTo(.1, -1.18, .44, -1.16, .45, -.92); c.bezierCurveTo(.46, -.82, .42, -.8, .44, -.68); c.bezierCurveTo(.44, -.52, .24, -.46, 0, -.46); c.bezierCurveTo(-.24, -.46, -.44, -.52, -.44, -.68); c.bezierCurveTo(-.42, -.8, -.46, -.82, -.45, -.92); c.bezierCurveTo(-.44, -1.16, -.1, -1.18, 0, -1.04); }, .05);
    hinh(c, C.hoe, c => { c.moveTo(-.54, -1.12); c.bezierCurveTo(-.3, -1.28, .3, -1.28, .54, -1.12); c.lineTo(.5, -1.21); c.bezierCurveTo(.3, -1.36, -.3, -1.36, -.5, -1.21); c.closePath(); }, .04); // vòng kim cô
    for (const s of HAI) hinh(c, C.hoe, c => { c.moveTo(0, -1.24); c.bezierCurveTo(s * .02, -1.42, s * .27, -1.44, s * .25, -1.28); c.bezierCurveTo(s * .23, -1.19, s * .11, -1.23, s * .14, -1.29); c.bezierCurveTo(s * .09, -1.33, s * .05, -1.27, 0, -1.24); }, .036);
    doiMat(c, 0, -.93, .19, .14, tt, { mi: C.sen, may: -.8 });
    if (ro(24)) { to(c, C.than, bau(-.05, -.745, .024, .016), 0, 0); to(c, C.than, bau(.05, -.745, .024, .016), 0, 0); }
    maPhong(c, .3, -.62, .27, C.sen, tt.phong);
    this.mom(c, tt);
    c.save(); c.translate(-.52, -1.28); c.rotate(.3 + gai * 3); hinh(c, C.sen, c => { c.moveTo(-.16, .06); c.bezierCurveTo(-.18, -.1, -.02, -.16, .06, -.1); c.bezierCurveTo(.14, -.1, .2, -.02, .17, .04); c.bezierCurveTo(.2, .1, .14, .16, .08, .13); c.bezierCurveTo(0, .2, -.14, .18, -.16, .06); }, .05); if (ro(28)) gop(c, 'khi.ngon', C.than, v => { v.thon(.15, -.03, .08, -.02, .02, 0, .028); v.thon(.15, .05, .08, .05, .03, .05, .028); }); c.restore(); // bàn tay gãi
    c.restore();
  },
  mom(c, tt) {
    const mo = tt.mo || 0;
    if (mo > .05) haMom(c, 0, -.66, .4, .66, mo, null, 6);
    else if (binhThuong(tt)) { // nhe răng cười trừ
      const f = c => { c.moveTo(-.31, -.69); c.quadraticCurveTo(0, -.62, .31, -.69); c.bezierCurveTo(.27, -.47, -.27, -.47, -.31, -.69); }; to(c, C.diep, f, 0, 0); if (ro(20)) gop(c, 'khi.rang', C.than, v => { for (const x of [-.2, -.1, 0, .1, .2]) v.thon(x, -.67, x, -.6, x * .96, -.52, .022); v.thon(-.26, -.6, 0, -.55, .26, -.6, .022); }); net(c, f, .045);
    } else mieng(c, 0, -.62, .26, tt, { cong: .5, rang: 4 });
  },
  tay(c, tt) { // tay phải vỗ lên vành bụng
    const v = Math.max(0, sin((tt.t || 0) * 4.2)) * .05;
    ong(c, C.nau, c => { c.moveTo(.82, -.34); c.quadraticCurveTo(1.3, -.1, 1.12, .3); c.lineTo(.9, .42); }, .19, .06);
    c.save(); c.translate(.78 + v, .42); hinh(c, C.sen, c => { c.moveTo(.14, -.12); c.bezierCurveTo(0, -.18, -.1, -.14, -.2, -.13); c.bezierCurveTo(-.28, -.1, -.24, -.03, -.2, -.03); c.bezierCurveTo(-.28, 0, -.27, .07, -.2, .07); c.bezierCurveTo(-.24, .12, -.2, .17, -.12, .16); c.bezierCurveTo(0, .2, .14, .16, .17, .06); c.closePath(); }, .05); if (ro(26)) gop(c, 'khi.vo', C.than, v => { v.thon(-.2, -.03, -.12, -.03, -.06, -.02, .028); v.thon(-.2, .07, -.12, .06, -.05, .06, .028); }); c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.42); if ((tt.mo || 0) > .05) { c.save(); c.translate(0, tho(tt, 2.3) - .06 * tt.mo); c.rotate(this.gai(tt) * .5); this.mom(c, tt); c.restore(); } this.tay(c, tt); },
};

// ===================================================== CỠ 6 (tiếp) ================================================
// BỒ NÔNG · lông cánh răng lược. Hài: cái bụng chính là cái túi dưới mỏ, nặng đến nỗi phải lấy cánh ra đỡ, thân thì bé xíu đằng sau.
CON.bn = {
  bung: [-.08, .2, .72], mieng: [-.42, -.84, .3],
  ve(c, tt) {
    const t = tt.t || 0;
    for (const x of [.44, .86]) { ong(c, C.hoe, c => { c.moveTo(x, .8); c.lineTo(x + .02, 1.06); }, .07, .045); hinh(c, C.hoe, c => { c.moveTo(x + .02, 1.0); c.quadraticCurveTo(x - .16, 1.06, x - .24, 1.18); c.quadraticCurveTo(x - .1, 1.13, x - .02, 1.18); c.quadraticCurveTo(x + .06, 1.13, x + .2, 1.18); c.quadraticCurveTo(x + .16, 1.05, x + .02, 1.0); }, .05); }
    hinh(c, C.diep, c => { c.moveTo(.5, -.8); c.bezierCurveTo(1.0, -.76, 1.22, -.4, 1.24, .02); c.lineTo(1.36, .3); c.lineTo(1.24, .34); c.lineTo(1.3, .52); c.lineTo(1.16, .5); c.bezierCurveTo(1.12, .8, .9, .96, .5, .98); c.closePath(); }, .075); // thân con con đằng sau
    if (ro(24)) gop(c, 'bn.than', C.tro, v => { v.thon(1.0, -.42, 1.1, -.24, 1.12, -.02, .05); v.thon(1.06, -.1, 1.16, .08, 1.16, .26, .045); });
    hinh(c, C.sen, c => { c.moveTo(-1.02, -.74); c.bezierCurveTo(-1.16, -.3, -1.1, .4, -.84, .74); c.bezierCurveTo(-.62, 1.0, -.36, 1.05, -.06, 1.05); c.bezierCurveTo(.3, 1.05, .62, .94, .78, .66); c.bezierCurveTo(1.02, .3, .98, -.4, .66, -.84); c.closePath(); }, .085); // túi
    if (ro(22)) gop(c, 'bn.gan', C.son, v => { v.thon(-.92, -.62, -1.02, -.3, -.98, 0, .04); v.thon(-.78, -.64, -.88, -.46, -.9, -.24, .035); v.thon(-1.0, .22, -.96, .5, -.82, .7, .04); v.thon(-.88, .28, -.86, .48, -.76, .62, .032); v.thon(.56, -.66, .72, -.4, .78, -.14, .04); v.thon(.42, -.66, .52, -.56, .6, -.42, .035); v.thon(-.5, .92, -.2, .99, .1, .98, .035); });
    bung(c, -.08, .2, .72); this.dau(c, tt); this.canh(c, tt);
  },
  dau(c, tt) {
    const mo = Math.max(tt.mo || 0, tt.chin ? .3 : 0), so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 2));
    if (ro(14)) gop(c, 'bn.mao', C.than, v => { v.thon(.66, -1.3, .84, -1.42, 1.06, -1.38, .075); v.thon(.74, -1.2, .92, -1.26, 1.12, -1.18, .075); v.thon(.78, -1.08, .94, -1.08, 1.08, -.98, .065); });
    if (mo > .05) hinh(c, C.nau, c => { c.moveTo(-1.02, -.7); c.lineTo(.5, -1.0); c.lineTo(.62, -.74); c.bezierCurveTo(.2, -.5, -.6, -.5, -1.02, -.7); }, .05); // lòng mỏ dưới lộ ra khi há
    if (mo > .3 && ro(22)) to(c, C.sen, c => { c.moveTo(.4, -.8); c.bezierCurveTo(0, -.86, -.4, -.8, -.56, -.68); c.bezierCurveTo(-.3, -.6, .2, -.62, .4, -.8); }, 0, 0);
    c.save(); c.translate(.5, -.98); c.rotate(.55 * mo + .02 * (tt.phong || 0) * sin((tt.t || 0) * 30)); c.translate(-.5, .98); // mỏ trên bật ngược lên
    hinh(c, C.hoe, c => { c.moveTo(.5, -1.2); c.bezierCurveTo(.1, -1.12, -.6, -.98, -1.12, -.86); c.bezierCurveTo(-1.26, -.82, -1.24, -.68, -1.16, -.6); c.bezierCurveTo(-1.1, -.7, -1.0, -.72, -.9, -.73); c.bezierCurveTo(-.4, -.76, .1, -.8, .62, -.84); c.closePath(); }, .065);
    if (ro(24)) gop(c, 'bn.mo', C.dat, v => { v.thon(-.98, -.8, -.3, -.92, .36, -1.0, .045); v.thon(-1.14, -.76, -1.16, -.7, -1.14, -.64, .04); }); c.restore();
    c.save(); c.translate(.58, -1.02); c.rotate(.12 * mo); c.translate(-.58, 1.02);
    hinh(c, C.diep, c => { c.moveTo(.58, -1.42); c.bezierCurveTo(.84, -1.42, .96, -1.22, .94, -1.0); c.bezierCurveTo(.92, -.78, .78, -.68, .6, -.68); c.bezierCurveTo(.42, -.7, .34, -.86, .36, -1.06); c.bezierCurveTo(.36, -1.28, .42, -1.42, .58, -1.42); }, .07);
    maPhong1(c, .74, -.78, .3, C.diep, tt.phong);
    to(c, C.sen, bau(.56, -1.08, .2, .22), 0, 0); mat(c, .55, -1.08, .17, tt.nx, tt.ny, tt.nham, { mi: C.sen, sup: .12 });
    if (ro(18)) thon(c, .34, -1.3 - .08 * so, .52, -1.42 + .06 * so, .72, -1.3 - .02 * so, .055);
    c.restore(); c.restore();
  },
  canh(c, tt) { // cánh vòng ra trước đỡ túi
    const g = sin((tt.t || 0) * 3) * .02 - .12 * (tt.so || 0);
    c.save(); c.translate(1.1, -.1); c.rotate(g); c.translate(-1.1, .1);
    hinh(c, C.diep, c => { c.moveTo(1.06, -.34); c.bezierCurveTo(1.32, -.1, 1.28, .44, 1.0, .76); c.bezierCurveTo(.8, .96, .52, 1.06, .26, 1.0); c.quadraticCurveTo(.34, .94, .36, .9); c.quadraticCurveTo(.26, .88, .2, .82); c.quadraticCurveTo(.34, .8, .4, .74); c.quadraticCurveTo(.34, .7, .32, .64); c.bezierCurveTo(.62, .62, .86, .3, .82, -.12); c.closePath(); }, .065);
    to(c, C.cham, c => { c.moveTo(.98, .6); c.bezierCurveTo(.78, .84, .56, .96, .36, .96); c.lineTo(.41, .9); c.lineTo(.3, .84); c.lineTo(.45, .77); c.lineTo(.41, .68); c.bezierCurveTo(.54, .65, .64, .58, .72, .48); c.quadraticCurveTo(.76, .56, .82, .5); c.quadraticCurveTo(.86, .6, .98, .6); }, 0, 0);
    if (ro(24)) gop(c, 'bn.canh', C.than, v => { v.thon(.46, .87, .66, .82, .82, .66, .035); v.thon(.5, .76, .64, .7, .76, .56, .035); v.thon(1.1, -.12, 1.18, .14, 1.08, .38, .04); v.thon(.98, -.06, 1.06, .14, .96, .36, .04); }); c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.62); this.canh(c, tt); },
};

// ===================================================== CỠ 7, 8 ====================================================
// CÁ SẤU · vảy lưng xếp như mái đình. Hài: vừa nhe răng cười vừa nhỏ nước mắt cá sấu.
const DUOI_SAU = thuon(noi(cb(.5, .8, .95, 1.16, 1.36, 1.04, 1.3, .56), cb(1.3, .56, 1.26, .3, 1.14, .16, 1.3, -.08)), t => .2 * (1 - t) + .014, 22);
CON.sau = {
  bung: [0, .24, .66], mieng: [-.46, -.8, .32],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.6, .85); c.rotate(sin(t * 1.7) * .05); c.translate(-.6, -.85);
    gop(c, 'sau.gaiduoi', C.than, v => v.duong(p => { for (const [x, y, q, k] of [[1.24, .98, .62, .16], [1.37, .74, .12, .16], [1.34, .47, -.2, .14], [1.25, .25, -.1, .12]]) { p.moveTo(x + cos(q + 1.9) * k, y + sin(q + 1.9) * k); p.lineTo(x + cos(q) * k * 1.1, y + sin(q) * k * 1.1); p.lineTo(x + cos(q - 1.9) * k, y + sin(q - 1.9) * k); p.closePath(); } }));
    hinh(c, C.go, DUOI_SAU, .06); if (ro(24)) gop(c, 'sau.vanduoi', C.than, v => { v.thon(.9, .82, 1.0, .9, 1.0, 1.02, .04); v.thon(1.08, .74, 1.2, .8, 1.26, .92, .04); v.thon(1.16, .56, 1.28, .58, 1.36, .66, .035); v.thon(1.14, .36, 1.22, .37, 1.28, .4, .03); }); c.restore();
    hinh(c, C.nau, c => { c.moveTo(.4, -.98); for (const [a, b, x, y] of [[.62, -1.14, .66, -.84], [.92, -.94, .84, -.62], [1.12, -.64, .96, -.34], [1.22, -.28, 1.0, -.04], [1.24, .1, .98, .24]]) { c.lineTo(a, b); c.lineTo(x, y); } c.lineTo(.6, .2); c.closePath(); }, .06); // gai lưng ló sau vai
    hinh(c, C.go, THAN, .085); vanIn(c, 'sausau');
    if (ro(20)) gop(c, 'sau.vay', C.than, v => { for (const s of HAI) for (let i = 0; i < 5; i++) { const y = -.42 + i * .24, x = Math.sqrt(Math.max(.1, .92 - y * y)); v.thon(s * (x - .17), y - .05, s * (x - .09), y + .05, s * (x - .01), y - .02, .045); } });
    if (ro(26)) gop(c, 'sau.cham', C.ma, v => { for (const s of HAI) for (let i = 0; i < 5; i++) { const y = -.3 + i * .24, x = Math.sqrt(Math.max(.1, .92 - y * y)); v.cham(s * (x - .09), y - .03, .035, .025); } });
    for (const s of HAI) hinh(c, C.go, c => { c.moveTo(s * .14, 1.15); c.lineTo(s * .2, 1.04); c.bezierCurveTo(s * .26, .86, s * .5, .8, s * .68, .84); c.bezierCurveTo(s * .8, .9, s * .82, 1.02, s * .8, 1.15); c.lineTo(s * .64, 1.09); c.lineTo(s * .54, 1.15); c.lineTo(s * .42, 1.08); c.lineTo(s * .32, 1.15); c.lineTo(s * .24, 1.09); c.closePath(); }, .065);
    bung(c, 0, .24, .66); this.dau(c, tt); this.tay(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0), so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.5)); if (mo > .05) hong(c, .42, -.82, 1.12, .28 * mo, .42 * mo);
    this.hamDuoi(c, mo);
    // hàm trên bật lên
    c.save(); c.translate(.44, -.88); c.rotate(.42 * mo); c.translate(-.44, .88);
    if (mo > .05) to(c, C.nau, c => { c.moveTo(-1.16, -.9); c.lineTo(.44, -.88); c.lineTo(.4, -.78); c.quadraticCurveTo(-.3, -.76, -1.1, -.84); c.closePath(); }, 0, 0);
    this.rang(c, 'sau.rangtren', -.86, 1);
    hinh(c, C.go, c => { c.moveTo(.6, -.82); c.bezierCurveTo(.74, -1.04, .64, -1.28, .44, -1.36); c.bezierCurveTo(.2, -1.44, -.08, -1.36, -.18, -1.2); c.bezierCurveTo(-.4, -1.12, -.62, -1.08, -.84, -1.1); c.bezierCurveTo(-.92, -1.24, -1.16, -1.22, -1.22, -1.08); c.bezierCurveTo(-1.3, -.98, -1.28, -.86, -1.16, -.84); c.bezierCurveTo(-.7, -.8, -.1, -.86, .2, -.9); c.bezierCurveTo(.36, -.92, .5, -.84, .6, -.82); }, .075);
    if (ro(18)) { to(c, C.than, bau(-1.04, -1.09, .055, .032, -.3), 0, 0); if (!mo) thon(c, .2, -.9, .44, -.96, .5, -1.1, .05); }
    if (ro(22)) gop(c, 'sau.mom', C.than, v => { v.thon(-.72, -1.0, -.62, -.96, -.5, -1.0, .035); v.thon(-.42, -1.02, -.32, -.98, -.2, -1.03, .035); v.cham(-.82, -.96, .022); v.cham(-.12, -.97, .022); v.cham(-.6, -.89, .018); });
    maPhong1(c, .36, -.84, .32, C.go, tt.phong);
    hinh(c, C.ma, bau(.02, -1.27, .2, .17), .05); hinh(c, C.ma, bau(.42, -1.3, .2, .17), .05);
    mat(c, 0, -1.27, .16, tt.nx, tt.ny, tt.nham, { mi: C.go, sup: .26 }); mat(c, .4, -1.3, .16, tt.nx, tt.ny, tt.nham, { mi: C.go, sup: .26 });
    if (ro(18)) { thon(c, -.2, -1.4 - .05 * so, -.02, -1.51, .14, -1.42, .055); thon(c, .26, -1.44, .44, -1.54, .6, -1.42 - .05 * so, .055); }
    if (!tt.chin && ro(12)) this.nuocMat(c, t); c.restore(); c.restore();
  },
  hamDuoi(c, mo) {
    c.save(); c.translate(.34, -.72); c.rotate(-.28 * mo); c.translate(-.34, .72);
    if (mo > .05) { to(c, C.nau, c => { c.moveTo(.4, -.94); c.lineTo(-1.12, -.92); c.lineTo(-1.1, -.72); c.lineTo(.3, -.62); c.closePath(); }, 0, 0); hinh(c, C.sen, c => { c.moveTo(.26, -.74); c.bezierCurveTo(-.1, -.92, -.6, -.92, -.82, -.78); c.lineTo(-.8, -.7); c.lineTo(.2, -.66); c.closePath(); }, .04); }
    this.rang(c, 'sau.rangduoi', -.8, -1);
    hinh(c, C.go, c => { c.moveTo(.56, -.86); c.bezierCurveTo(.2, -.72, -.5, -.74, -1.16, -.8); c.bezierCurveTo(-1.26, -.72, -1.22, -.6, -1.08, -.58); c.bezierCurveTo(-.6, -.5, .1, -.42, .46, -.5); c.bezierCurveTo(.66, -.56, .7, -.74, .56, -.86); }, .065); if (ro(24)) gop(c, 'sau.cam', C.ma, v => { v.thon(-.98, -.66, -.4, -.58, .26, -.54, .05); }); c.restore();
  },
  nuocMat(c, t) { // nước mắt cá sấu: rơm rớm rồi lăn
    const k = (t * .42) % 1, y = -1.08 + Math.max(0, k - .5) * .7, r = .105 * Math.min(1, k * 3);
    hinh(c, C.diep, c => { c.moveTo(-.13, y - r * 1.5); c.bezierCurveTo(-.13 + r * .3, y - r * .7, -.13 + r, y - r * .2, -.13 + r, y + r * .3); c.bezierCurveTo(-.13 + r, y + r * 1.3, -.13 - r, y + r * 1.3, -.13 - r, y + r * .3); c.bezierCurveTo(-.13 - r, y - r * .2, -.13 - r * .3, y - r * .7, -.13, y - r * 1.5); }, .04);
  },
  rang(c, ten, y, d) { gop(c, ten + 'v', C.than, v => rangCua(v, y, d, .028)); gop(c, ten, C.diep, v => rangCua(v, y, d, 0)); },
  tay(c, tt) { // hai tay ngắn cũn đặt lên bụng, không với tới mặt để lau nước mắt
    const g = sin((tt.t || 0) * 2.6) * .05 - .5 * (tt.so || 0);
    for (const s of HAI) { c.save(); c.translate(s * .86, -.1); c.rotate(s * (g + .1)); hinh(c, C.go, c => { c.moveTo(s * .08, -.12); c.bezierCurveTo(s * -.1, -.2, s * -.3, -.1, s * -.36, .02); c.lineTo(s * -.42, .1); c.lineTo(s * -.33, .1); c.lineTo(s * -.32, .18); c.lineTo(s * -.24, .12); c.lineTo(s * -.18, .18); c.lineTo(s * -.14, .1); c.bezierCurveTo(s * -.02, .1, s * .08, .06, s * .08, -.12); }, .055); c.restore(); }
  },
  truoc(c, tt) { const mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0); vanh(c, this.bung, -.46); if (mo > .05) { c.save(); c.translate(0, tho(tt, 1.5)); this.hamDuoi(c, mo); c.restore(); } this.tay(c, tt); },
};
function rangCua(v, y, d, e) { v.duong(p => { for (let i = 0; i < 8; i++) { const x = -1.08 + i * .175, w = .07 + e * 1.3, h = .13 + (i % 3 === 0 ? .04 : 0) + e * 2; p.moveTo(x - w, y - d * .05); p.lineTo(x + w, y - d * .05); p.lineTo(x, y + d * h); p.closePath(); } }); }

// VOI · khăn trán thêu, tua chỉ. Hài: to đùng, tai như hai cái quạt nan, mà cái đuôi bé tí y như đuôi chuột.
CON.voi = {
  bung: [0, .24, .67], mieng: [0, -.44, .28],
  ve(c, tt) {
    const t = tt.t || 0;
    c.save(); c.translate(.94, .3); c.rotate(sin(t * 7) * .22); net(c, c => { c.moveTo(0, 0); c.bezierCurveTo(.14, -.02, .2, .1, .16, .24); }, .05); if (ro(20)) gop(c, 'voi.duoi', C.than, v => { v.thon(.16, .22, .12, .3, .1, .36, .035); v.thon(.16, .22, .17, .32, .18, .38, .035); }); c.restore(); // đuôi bé tí
    for (const s of HAI) { hinh(c, C.tro, c => { c.moveTo(s * .24, .8); c.lineTo(s * .22, 1.1); c.quadraticCurveTo(s * .22, 1.16, s * .3, 1.16); c.lineTo(s * .82, 1.16); c.quadraticCurveTo(s * .9, 1.16, s * .9, 1.1); c.lineTo(s * .92, .5); c.closePath(); }, .07); for (const x of [.36, .55, .74]) hinh(c, C.diep, c => { c.moveTo(s * x - .07, 1.15); c.bezierCurveTo(s * x - .07, 1.03, s * x + .07, 1.03, s * x + .07, 1.15); c.closePath(); }, .035); }
    hinh(c, C.tro, THAN, .085);
    for (const s of HAI) hinh(c, C.son, c => { c.moveTo(s * .62, -.74); c.bezierCurveTo(s * .86, -.58, s * .97, -.28, s * .965, .12); c.quadraticCurveTo(s * .965, .24, s * .93, .34); c.lineTo(s * .7, .3); c.lineTo(s * .5, -.5); c.closePath(); }, .055); // áo voi chiến, viền tua
    gop(c, 'voi.ao', C.hoe, v => { for (const s of HAI) { v.thon(s * .72, .24, s * .84, .28, s * .92, .25, .05); for (let i = 0; i < 4; i++) v.thon(s * (.73 + .062 * i), .34, s * (.735 + .063 * i), .4, s * (.73 + .064 * i), .46, .045); hoaGam(v, s * .84, -.08, .085); v.cham(s * .83, -.32, .03); v.cham(s * .86, .12, .03); } });
    if (ro(24)) gop(c, 'voi.nhan', C.than, v => { for (const s of HAI) { v.thon(s * .9, .56, s * .84, .6, s * .74, .54, .035); v.thon(s * .84, .7, s * .76, .74, s * .68, .68, .035); } });
    bung(c, 0, .24, .67); this.dau(c, tt);
  },
  dau(c, tt) {
    const t = tt.t || 0, mo = tt.mo || 0, so = tt.so || 0;
    c.save(); c.translate(0, tho(tt, 1.3) - .04 * mo);
    for (const s of HAI) { c.save(); c.translate(s * .42, -.9); c.rotate(s * (sin(t * 1.9) * .05 - .22 * so)); // tai quạt nan
      hinh(c, C.tro, c => { c.moveTo(0, -.3); c.bezierCurveTo(s * .3, -.6, s * .82, -.5, s * .84, -.06); c.bezierCurveTo(s * .86, .3, s * .62, .56, s * .4, .5); c.bezierCurveTo(s * .2, .46, s * .1, .3, 0, .24); c.closePath(); }, .07);
      to(c, C.sen, c => { c.moveTo(s * .12, -.2); c.bezierCurveTo(s * .34, -.44, s * .7, -.36, s * .72, -.04); c.bezierCurveTo(s * .73, .22, s * .56, .42, s * .4, .38); c.bezierCurveTo(s * .24, .34, s * .16, .2, s * .12, .12); c.closePath(); }, 0, 0);
      if (ro(20)) gop(c, 'voi.tai' + s, C.son, v => { for (let i = 0; i < 6; i++) { const a = -.72 + i * .31, r = .6 - .04 * Math.abs(i - 2.5); v.thon(s * (.14 + cos(a) * .06), sin(a) * .06, s * (.14 + cos(a) * r * .5), sin(a) * r * .5 + .02, s * (.12 + cos(a) * r), sin(a) * r * .92, .032); } }); c.restore(); }
    hinh(c, C.tro, c => { c.moveTo(0, -1.36); c.bezierCurveTo(.34, -1.38, .54, -1.16, .54, -.9); c.bezierCurveTo(.54, -.68, .42, -.5, .26, -.44); c.lineTo(-.26, -.44); c.bezierCurveTo(-.42, -.5, -.54, -.68, -.54, -.9); c.bezierCurveTo(-.54, -1.16, -.34, -1.38, 0, -1.36); }, .075);
    hinh(c, C.son, c => { c.moveTo(-.3, -1.29); c.quadraticCurveTo(0, -1.42, .3, -1.29); c.lineTo(.17, -1.02); c.quadraticCurveTo(0, -.86, -.17, -1.02); c.closePath(); }, .05); // khăn trán
    if (ro(16)) gop(c, 'voi.khan', C.hoe, v => { v.thon(-.24, -1.26, 0, -1.35, .24, -1.26, .035); xoay(v, 0, -1.13, .09, 1); v.cham(-.16, -1.18, .022); v.cham(.16, -1.18, .022); });
    doiMat(c, 0, -.86, .33, .115, tt, { mi: C.tro, sup: .2 }); if (ro(24)) gop(c, 'voi.mi', C.than, v => { for (const s of HAI) { v.thon(s * .22, -.99, s * .34, -1.06, s * .45, -.97, .03); v.thon(s * .27, -.69, s * .35, -.66, s * .43, -.7, .025); } });
    maPhong(c, .32, -.6, .26, C.tro, tt.phong);
    this.voi(c, tt); c.restore();
  },
  voi(c, tt) { // vòi: bình thường cuộn chữ S trước bụng, há mồm hoặc phởn thì vung thẳng lên trời
    const t = tt.t || 0, mo = tt.mo || 0, len = Math.max(mo, tt.vui > .7 ? 1 : 0), vung = len > .15, f = vung ? VOI_VUNG : VOI_CUON;
    if (mo > .05) haMom(c, 0, -.56, .3, .56, mo); else if (tt.vui > .7) mieng(c, 0, -.5, .24, tt);
    for (const s of HAI) hinh(c, C.diep, c => { c.moveTo(s * .19, -.56); c.bezierCurveTo(s * .24, -.34, s * .5, -.3, s * .7, -.58); c.bezierCurveTo(s * .56, -.48, s * .42, -.48, s * .37, -.62); }, .05); // ngà
    c.save(); c.translate(0, -.78); c.rotate(sin(t * 1.4) * (.05 - .03 * len)); if (vung) c.scale(1, .55 + .45 * len);
    hinh(c, C.tro, f.hinh, .065); to(c, C.tro, bau(0, vung ? .16 : -.06, .125, .1), 0, 0); if (ro(20)) gop(c, 'voi.voi' + vung, C.than, v => { vanNgang(v, f.d, f.w, [.22, .34, .46, .58, .7, .8], .032, .025); }); const [x, y] = f.d(1); to(c, C.sen, bau(x, y, .05, .035, .6), 0, 0); c.restore();
  },
  truoc(c, tt) { vanh(c, this.bung, -.44); c.save(); c.translate(0, tho(tt, 1.3) - .04 * (tt.mo || 0)); this.voi(c, tt); c.restore(); },
};
// hai dáng vòi: cuộn trước bụng · vung lên trời
const voiVoi = (a, b) => { const d = noi(cb(...a), cb(...b)), w = t => .145 - .075 * t; return { d, w, hinh: thuon(d, w, 26, true) }; };
const VOI_CUON = voiVoi([0, -.06, .02, .2, .1, .5, -.06, .62], [-.06, .62, -.2, .72, -.4, .6, -.42, .36]), VOI_VUNG = voiVoi([0, .16, .02, -.12, .04, -.34, .02, -.5], [.02, -.5, 0, -.72, -.16, -.84, -.34, -.74]);

// CÁ VOI · Cá Ông: mày trắng hiền từ, bụng rãnh, sóng cuộn. Hài: đội trên cột nước là cái thuyền thúng, trong thúng có người... à con cò đang ngủ, không biết mình ở đâu.
const DAU_CAVOI = c => { c.moveTo(-1.1, .04); c.bezierCurveTo(-1.14, -.7, -.7, -1.12, 0, -1.12); c.bezierCurveTo(.7, -1.12, 1.14, -.7, 1.1, .04); c.bezierCurveTo(1.06, .7, .6, 1.1, 0, 1.1); c.bezierCurveTo(-.6, 1.1, -1.06, .7, -1.1, .04); };
CON.cavoi = {
  bung: [0, .32, .65], mieng: [0, -.44, .4],
  ve(c, tt) {
    const t = tt.t || 0, n = sin(t * 3) * .04;
    // cột nước hai ngọn cuộn khoáy, thuyền thúng cưỡi ở giữa
    c.save(); c.translate(0, -1.0); c.scale(.86, .8 + n);
    hinh(c, C.diep, c => { c.moveTo(-.14, .1); c.bezierCurveTo(-.1, -.1, -.1, -.2, -.22, -.24); c.bezierCurveTo(-.38, -.28, -.42, -.12, -.32, -.1); c.bezierCurveTo(-.4, .04, -.66, -.04, -.64, -.24); c.bezierCurveTo(-.62, -.46, -.3, -.5, -.1, -.36); c.lineTo(.1, -.36); c.bezierCurveTo(.3, -.5, .62, -.46, .64, -.24); c.bezierCurveTo(.66, -.04, .4, .04, .32, -.1); c.bezierCurveTo(.42, -.12, .38, -.28, .22, -.24); c.bezierCurveTo(.1, -.2, .1, -.1, .14, .1); c.closePath(); }, .058);
    if (ro(18)) gop(c, 'cavoi.nuoc', C.cham, v => { for (const s of HAI) { v.thon(s * .06, .08, s * .03, -.12, s * .12, -.27, .04); v.thon(s * .54, -.12, s * .58, -.36, s * .28, -.4, .042); v.thon(s * .46, -.06, s * .5, -.26, s * .32, -.32, .034); } }); c.restore();
    c.save(); c.translate(0, -1.32 - n * .5); c.rotate(sin(t * 2.1) * .11); c.scale(.86, .86); this.thung(c, t); c.restore();
    // cuống đuôi ló sau hông, quạt đuôi vểnh lên
    c.save(); c.translate(.87, .62); c.rotate(.12 + sin(t * 1.8) * .06); c.scale(.76, .86); hinh(c, C.cham, c => { c.moveTo(-.3, .2); c.bezierCurveTo(.1, .36, .38, .12, .42, -.2); c.bezierCurveTo(.56, -.22, .7, -.36, .66, -.6); c.bezierCurveTo(.52, -.62, .4, -.54, .35, -.42); c.bezierCurveTo(.28, -.56, .14, -.66, -.02, -.62); c.bezierCurveTo(-.02, -.4, .08, -.26, .2, -.2); c.lineTo(-.1, .0); c.closePath(); }, .065); if (ro(26)) gop(c, 'cavoi.duoi', C.diep, v => { v.thon(.1, -.52, .22, -.42, .3, -.28, .035); v.thon(.58, -.5, .46, -.42, .38, -.28, .035); }); c.restore();
    hinh(c, C.cham, DAU_CAVOI, .09); vanIn(c, 'cavoi', .8, .96);
    to(c, C.diep, c => { c.moveTo(-1.03, .06); c.bezierCurveTo(-.76, -.16, .76, -.16, 1.03, .06); c.bezierCurveTo(.99, .66, .58, 1.04, 0, 1.04); c.bezierCurveTo(-.58, 1.04, -.99, .66, -1.03, .06); }, 0, 0); // bụng trắng có rãnh
    if (ro(18)) gop(c, 'cavoi.ranh', C.cham, v => { for (const s of HAI) { v.thon(s * .99, .1, s * .98, .46, s * .74, .82, .045); v.thon(s * .9, .06, s * .92, .44, s * .66, .86, .04); v.thon(s * .8, .04, s * .84, .34, s * .74, .6, .035); } });
    c.save(); c.translate(-.96, .36); c.rotate(sin(t * 1.8 + 1) * .1); hinh(c, C.cham, c => { c.moveTo(.06, -.2); c.bezierCurveTo(-.12, -.1, -.22, .14, -.24, .42); c.bezierCurveTo(-.12, .42, .06, .32, .12, .1); c.closePath(); }, .06); c.restore(); // vây
    bung(c, 0, .32, .65); this.dau(c, tt);
  },
  thung(c, t) { // thuyền thúng tre, con cò ngủ gật, mái chèo gác mạn
    if (ro(16)) { net(c, c => { c.moveTo(.12, .06); c.lineTo(.34, -.1); }, .042); hinh(c, C.dat, c => { c.moveTo(.3, -.12); c.bezierCurveTo(.34, -.24, .44, -.26, .48, -.2); c.bezierCurveTo(.48, -.12, .42, -.06, .35, -.05); c.closePath(); }, .035);
      c.save(); c.translate(-.04, .03 + .015 * sin(t * 1.5)); hinh(c, C.diep, c => { c.moveTo(-.13, .06); c.bezierCurveTo(-.16, -.16, .14, -.18, .14, .06); c.closePath(); }, .04); thon(c, -.1, -.03, -.2, .0, -.27, .08, .055, C.dat); thon(c, -.07, -.05, -.03, -.015, .02, -.05, .028); c.restore(); }
    hinh(c, C.hoe, c => { c.moveTo(-.33, .0); c.quadraticCurveTo(0, .09, .33, .0); c.bezierCurveTo(.31, .27, -.31, .27, -.33, .0); }, .055);
    if (ro(20)) gop(c, 'cavoi.thung', C.nau, v => { for (let i = 0; i < 6; i++) { const x = -.24 + .096 * i; v.thon(x, .07, x + .03, .12, x + .05, .17, .028); v.thon(x + .045, .07, x + .01, .12, x - .01, .17, .028); } });
  },
  dau(c, tt) {
    const mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0), so = tt.so || 0, p = tt.phong || 0;
    c.save(); c.translate(0, tho(tt, 1.2) - .05 * mo);
    if (ro(24)) gop(c, 'cavoi.ha', C.tro, v => { v.cham(-.9, -.4, .035); v.cham(-.96, -.28, .025); v.cham(.92, -.38, .035); v.cham(.2, -1.0, .03); v.cham(.28, -.94, .02); v.cham(-.24, -.98, .022); }); // hà bám
    this.mom(c, tt, mo);
    if (p > .1) for (const s of HAI) hinh(c, C.cham, tron(s * .62, -.42, .14 + .16 * p), .06);
    doiMat(c, 0, -.76, .56, .15, tt, { mi: C.cham, sup: .28 });
    for (const s of HAI) hinh(c, C.diep, c => { const y = -.97 - .06 * so; c.moveTo(s * .34, y); c.bezierCurveTo(s * .42, y - .16, s * .7, y - .14, s * .88, y + .13); c.quadraticCurveTo(s * .8, y + .1, s * .77, y + .15); c.quadraticCurveTo(s * .7, y + .05, s * .63, y + .08); c.quadraticCurveTo(s * .55, y + .0, s * .49, y + .05); c.quadraticCurveTo(s * .43, y - .02, s * .34, y); }, .042); // mày bạc
    if (!mo) { maHong(c, -.72, -.45, .075, C.sen); maHong(c, .72, -.45, .075, C.sen); }
    c.restore();
  },
  mom(c, tt, mo) { // một nụ cười rộng hết mặt; há ra thì thấy tấm lược sừng
    if (mo > .05) {
      const f = c => { c.moveTo(-.84, -.5); c.bezierCurveTo(-.56, -.56 - .24 * mo, .56, -.56 - .24 * mo, .84, -.5); c.bezierCurveTo(.78, -.46 + .6 * mo, -.78, -.46 + .6 * mo, -.84, -.5); };
      to(c, C.nau, f, 0, 0);
      if (ro(14)) { c.save(); P(c, f); c.clip(); to(c, C.than, bau(0, -.4 + .1 * mo, .34, .12 * mo), 0, 0); to(c, C.sen, bau(0, -.44 + .42 * mo, .5, .16 * mo), 0, 0); c.translate(0, -.16 * mo); gop(c, 'cavoi.luocv', C.than, v => { for (let i = -9; i <= 9; i++) v.thon(i * .085 + .012, -.68 + .003 * i * i, i * .084 + .012, -.48, i * .082 + .012, -.33 + .0014 * i * i, .08); }); gop(c, 'cavoi.luoc', C.diep, v => { for (let i = -9; i <= 9; i++) v.thon(i * .085, -.68 + .003 * i * i, i * .084, -.48, i * .082, -.35 + .0014 * i * i, .06); }); c.restore(); }
      net(c, f, .07); return;
    }
    if (tt.so > .3 || tt.xanh > .4) { mieng(c, 0, -.5, .5, tt); return; }
    if (tt.phong > .3) { mieng(c, 0, -.48, .36, tt); return; }
    const k = .05 * (tt.vui || 0); net(c, c => { c.moveTo(-.86, -.58); c.bezierCurveTo(-.5, -.36 + k, .5, -.36 + k, .86, -.58); }, .07); if (ro(18)) for (const s of HAI) thon(c, s * .8, -.64, s * .88, -.6, s * .92, -.5, .05); if (tt.vui > .7) mieng(c, 0, -.44, .34, tt);
  },
  truoc(c, tt) { const mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0); vanh(c, this.bung, -.36); if (mo > .05) { c.save(); c.translate(0, tho(tt, 1.2) - .05 * mo); this.mom(c, tt, mo); c.restore(); } },
};

for (const id in CON) phapPhong(CON[id], id);
