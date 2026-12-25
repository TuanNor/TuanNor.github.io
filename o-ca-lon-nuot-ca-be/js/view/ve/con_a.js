// 20 CON CỦA HỌA SĨ 1. Mỗi con: một cái bụng tròn (bán kính 1), một ý hài, một chi tiết dân gian.
// Cử động bằng cách xê dịch cả mảng (translate/rotate/scale) để hình vẫn là bản khắc sẵn, vẽ rất nhẹ.
import { C, P, to, net, hinh, thon, tron, bau, mat, doiMat, mieng, bung, bungTruoc, ong, gop, khoay, maHong, lung, vienLung, khoang, ro } from './kit.js';

const S = (t, nhanh = 1, lech = 0) => Math.sin((t || 0) * nhanh + lech);
// thân nở theo nhịp thở và lúc phồng; ô cửa bụng đứng yên nên con nằm trong không bị trượt
function tho(c, tt, x, y, f, k = 1) { const s = 1 + .012 * S(tt.t, 2.2, k) + .09 * (tt.phong || 0); c.save(); c.translate(x, y); c.scale(s, 1 + (s - 1) * .8); c.translate(-x, -y); f(); c.restore(); }
// xoay một mảng quanh khớp của nó
function khop(c, x, y, q, f, dx = 0, dy = 0) { c.save(); c.translate(x + dx, y + dy); c.rotate(q); c.translate(-x, -y); f(); c.restore(); }
// má phồng lên trước tiếng ợ: ds = [[x,y,r],...] theo tt.phong
function maPhong(c, tt, mau, ds) {
  const p = tt.phong || 0; if (p < .08) return;
  for (const [x, y, r] of ds) { const k = r * (.35 + .65 * p) / .3; c.save(); c.translate(x, y); c.scale(k, k); hinh(c, mau, tron(0, 0, .3), .075); if (ro(30)) gop(c, 'maphong', C.diep, v => v.thon(-.17, -.02, -.15, -.16, -.02, -.18, .055)); c.restore(); }
}
// soi gương trái phải: f(s) với s = -1 | 1, đã lật sẵn hệ trục nên chỉ cần vẽ nửa bên phải
function guong(c, f) { for (const s of [-1, 1]) { c.save(); c.scale(s, 1); f(s); c.restore(); } }

// ====================================================================================================================
// TÉP RIU: chán đời, mí sụp, quầng mắt, một râu vắt ngược, một râu rũ. Thân cong như dấu phẩy, nửa cái khoáy âm dương.
function matTep(c, tt, k = 1) { // mặt dùng chung cho Tép thường và Tép no
  const so = tt.so || 0;
  if (ro(30)) gop(c, 'tepquang', C.nau, v => { v.thon(-.86, -.2, -.66, -.08, -.44, -.2, .05); v.thon(-.3, -.2, -.06, -.06, .16, -.22, .055); });
  const o = { sup: .5 - .14 * (tt.vui || 0), mi: C.sen };
  mat(c, -.64, -.44, .24, tt.nx, tt.ny, tt.nham, o); mat(c, -.08, -.48, .28, tt.nx, tt.ny, tt.nham, o);
  maPhong(c, tt, C.sen, [[-.8, .1, .2], [-.02, .1, .23]]);
  mieng(c, -.42, .06 - .06 * (tt.mo || 0), .21 * k, tt, { cong: -.28, cao: .95, no: .75 });
  if (so < .3 && ro(26)) maHong(c, .22, -.1, .085);
}
function rauTep(c, tt) {
  const so = tt.so || 0; // hoảng thì hai râu dựng đứng
  khop(c, -.42, -.9, .05 * S(tt.t, 2.1) - .5 * so, () => thon(c, -.46, -.86, .05, -1.42, .98, -1.02, .085, C.son));
  khop(c, -.7, -.82, .07 * S(tt.t, 1.7, 1) + 1.2 * so, () => thon(c, -.68, -.82, -1.24, -1.12, -1.12, -.36, .085, C.son));
}
function gaiTep(c) { hinh(c, C.son, c => { c.moveTo(-.74, -.72); c.lineTo(-.98, -1.12); c.lineTo(-.66, -1.0); c.lineTo(-.58, -1.24); c.lineTo(-.32, -.92); }, .065); }
const tep = {
  bung: null, mieng: [-.42, .12, .3],
  ve(c, tt) {
    const v = S(tt.t, 3.2);
    rauTep(c, tt);
    khop(c, .1, .92, .1 * v, () => { // quạt đuôi
      hinh(c, C.son, c => { c.moveTo(.12, .84); c.bezierCurveTo(-.1, .6, -.42, .56, -.64, .64); c.bezierCurveTo(-.5, .82, -.2, .96, .08, .96); }, .07);
      hinh(c, C.son, c => { c.moveTo(.14, .9); c.bezierCurveTo(-.12, .88, -.4, .96, -.54, 1.12); c.bezierCurveTo(-.28, 1.18, 0, 1.12, .16, 1.0); }, .07);
    });
    for (let i = 0; i < 4; i++) khop(c, -.3 + .2 * i, .34, .12 * S(tt.t, 5, i * 1.3), () => thon(c, -.3 + .2 * i, .3, -.32 + .2 * i, .5, -.46 + .2 * i, .6, .075, C.son)); // chân bơi
    tho(c, tt, 0, 0, () => {
      gaiTep(c);
      hinh(c, C.sen, c => { c.moveTo(-1, -.32); c.bezierCurveTo(-1.02, -.8, -.56, -1, -.1, -.98); c.bezierCurveTo(.62, -.95, 1.06, -.42, 1.02, .18); c.bezierCurveTo(.98, .68, .62, 1.0, .16, 1.02);
        c.bezierCurveTo(-.02, 1.0, -.02, .8, .14, .74); c.bezierCurveTo(.4, .66, .5, .44, .34, .3); c.bezierCurveTo(.05, .42, -.38, .46, -.64, .34); c.bezierCurveTo(-.9, .2, -.98, -.02, -1, -.32);
        }, .095, () => { if (ro(22)) gop(c, 'tepdot', C.nau, v => { for (let i = 0; i < 5; i++) { const a = -.92 + .47 * i, x = .28, y = .08;
        v.thon(x + Math.cos(a) * .32, y + Math.sin(a) * .34, x + Math.cos(a + .16) * .52, y + Math.sin(a + .16) * .6, x + Math.cos(a) * .7, y + Math.sin(a) * .84, .075); } }); });
      if (ro(70)) { // cảnh ợ phóng Tép kín màn hình nên có thêm lớp nét khắc mảnh
        gop(c, 'tepmai', C.nau, v => { v.thon(.36, -.84, .5, -.36, .24, .2, .045); v.luoc(.22, .08, .66, 1.0, 1.75, 9, .13, .1, .03); v.luocThang(-.52, .26, .1, .24, 9, .02, .09, .03);
          for (const [x, y, r] of [[-.86, .02, .02], [-.8, .1, .015], [-.74, .0, .017], [.08, .02, .017], [.14, .09, .02], [.2, -.0, .014]]) v.cham(x, y, r); });
        gop(c, 'tepsang', C.diep, v => { v.thon(-.36, -.86, -.1, -.92, .2, -.86, .04); v.thon(.5, -.7, .74, -.56, .86, -.32, .045); });
      }
      matTep(c, tt);
    });
  },
  nuong(c) { gop(c, 'tepnuong', C.nau, v => { for (let i = 0; i < 3; i++) v.thon(-.06 + .13 * i, .24 - .02 * i, .02 + .13 * i, .1, .06 + .13 * i, -.06 - .02 * i, .075); }); },
};
// Tép no: chỉ có ở màn lộn ruột và cảnh kết. Bụng căng tròn mà mặt vẫn chán đời.
const DAUNO = c => { c.translate(-.06, -.62); c.scale(.66, .66); };
const tepno = {
  bung: [.02, .24, .7], mieng: [-.34, -.58, .15],
  ve(c, tt) {
    khop(c, .72, .82, .1 * S(tt.t, 3.2), () => { hinh(c, C.son, c => { c.moveTo(.6, .84); c.bezierCurveTo(.82, .7, 1.06, .7, 1.2, .8); c.bezierCurveTo(1.06, .94, .8, 1.0, .56, .98); }, .07);
      hinh(c, C.son, c => { c.moveTo(.56, .9); c.bezierCurveTo(.76, .94, .94, 1.02, 1, 1.14); c.bezierCurveTo(.8, 1.18, .56, 1.12, .42, 1.02); }, .07); });
    for (const x of [-.66, -.48]) khop(c, x, .9, .1 * S(tt.t, 5, x * 9), () => thon(c, x, .84, x - .08, 1.0, x - .2, 1.08, .09, C.son));
    tho(c, tt, .02, .24, () => {
      hinh(c, C.sen, bau(.02, .16, 1, .97), .085, () => { if (ro(22)) gop(c, 'tepnodot', C.nau, v => { for (let i = 0; i < 8; i++) { const a = -1.0 + .4 * i;
        v.thon(.02 + Math.cos(a) * .82, .18 + Math.sin(a) * .82, .02 + Math.cos(a + .07) * .88, .18 + Math.sin(a + .07) * .88, .02 + Math.cos(a) * .95, .18 + Math.sin(a) * .92, .06); } }); });
    });
    bung(c, .02, .24, .7);
  },
  truoc(c, tt) {
    bungTruoc(c, .02, .24, .7);
    c.save(); c.translate(0, .015 * S(tt.t, 2.2, -1)); DAUNO(c); rauTep(c, tt); gaiTep(c);
    hinh(c, C.sen, c => { c.moveTo(-1, -.32); c.bezierCurveTo(-1.02, -.8, -.56, -1, -.1, -.98); c.bezierCurveTo(.4, -.96, .62, -.6, .56, -.22); c.bezierCurveTo(.5, .14, .1, .3, -.3, .3);
      c.bezierCurveTo(-.8, .28, -.98, .02, -1, -.32); }, .11);
    matTep(c, tt); c.restore();
  },
};

// ====================================================================================================================
// NÒNG NỌC: học trò của thầy đồ Cóc. Búi tóc cài bút lông, vừa mọc được hai cái chân ếch tí hon, khoe lắm.
const nong = {
  bung: [0, .28, .68], mieng: [-.02, -.44, .26],
  ve(c, tt) {
    khop(c, .82, -.1, .13 * S(tt.t, 5), () => { // đuôi lá phất phơ
      hinh(c, C.cham, c => { c.moveTo(.62, -.6); c.bezierCurveTo(.98, -.8, 1.04, -1.04, .86, -1.34); c.bezierCurveTo(1.34, -1.24, 1.5, -.8, 1.38, -.36); c.bezierCurveTo(1.3, -.06, 1.1, .16, .88, .3); }, .075);
      if (ro(26)) gop(c, 'nongduoi', C.than, v => { v.thon(.92, -.1, 1.22, -.42, 1.14, -1.0, .065); v.thon(1.04, -.12, 1.2, -.22, 1.28, -.38, .045); v.thon(1.1, -.4, 1.22, -.5, 1.3, -.68, .045); });
    });
    guong(c, s => khop(c, .38, 1.02, .1 * S(tt.t, 4, s), () => hinh(c, C.ma, c => { c.moveTo(.22, .9); c.lineTo(.26, 1.1); c.lineTo(.1, 1.22); c.lineTo(.34, 1.19); c.lineTo(.46, 1.27); c.lineTo(.55, 1.17);
      c.lineTo(.76, 1.18); c.lineTo(.58, 1.04); c.lineTo(.58, .84); }, .06)));
    khop(c, -.04, -.9, .1 * S(tt.t, 3.1), () => { gop(c, 'nongtoc', C.than, v => v.duong(p => { p.moveTo(-.18, -.9); p.bezierCurveTo(-.3, -1.16, -.14, -1.34, .14, -1.36);
      p.bezierCurveTo(.02, -1.22, .1, -1.08, .1, -.9); p.closePath(); })); hinh(c, C.son, bau(-.05, -1.0, .13, .06), .045);
      ong(c, C.hoe, c => { c.moveTo(-.46, -1.04); c.lineTo(.28, -1.17); }, .055, .042); gop(c, 'nongbut', C.than, v => v.duong(p => { p.moveTo(.22, -1.26); p.quadraticCurveTo(.44, -1.32, .62, -1.24);
        p.quadraticCurveTo(.46, -1.12, .25, -1.07); p.closePath(); })); });
    tho(c, tt, 0, .28, () => {
      hinh(c, C.cham, c => { c.moveTo(-1.02, .14); c.bezierCurveTo(-1.04, -.56, -.62, -.98, 0, -.98); c.bezierCurveTo(.62, -.98, 1.04, -.56, 1.02, .14); c.bezierCurveTo(1.0, .8, .56, 1.12, 0, 1.12);
        c.bezierCurveTo(-.56, 1.12, -1.0, .8, -1.02, .14); }, .085, () => { if (ro(30)) gop(c, 'nongcham', C.go, v => { v.chamVanh(0, .24, .88, -.4, .8, 5, .035, .055); v.chamVanh(0, .24, .88, 2.35, 3.55, 5, .035, .055); }); });
    });
    bung(c, 0, .28, .68);
    c.save(); c.translate(0, .015 * S(tt.t, 2.2, -1));
    for (const s of [-1, 1]) mat(c, s * .4 - .02, -.62 - .07 * (tt.mo || 0), .225, tt.nx, tt.ny, tt.nham, { mi: C.go });
    maHong(c, -.72, -.36, .075); maHong(c, .68, -.36, .075);
    c.restore();
  },
  truoc(c, tt) { bungTruoc(c, 0, .28, .68); maPhong(c, tt, C.go, [[-.5, -.22, .25], [.46, -.22, .25]]); mieng(c, -.02, -.6 + .015 * S(tt.t, 2.2, -1), .14, tt, { cong: .6, cao: .95, no: 1 }); },
};

// ====================================================================================================================
// KIẾN: đô vật hội làng. Khăn đầu rìu, tay gồng khoe chuột, mặt nghiêm như đang nâng cả thế giới.
const kien = {
  bung: [0, .22, .67], mieng: [0, -.58, .24],
  ve(c, tt) {
    const g = .06 * S(tt.t, 3) - .2 * (tt.mo || 0);
    guong(c, s => { // hai đôi chân dưới, khuỷu nhọn
      ong(c, C.nau, c => { c.moveTo(.8, .4); c.lineTo(1.16, .26); c.lineTo(1.2, .66); }, .07, .05); ong(c, C.nau, c => { c.moveTo(.66, .82); c.lineTo(1.06, .82); c.lineTo(1.08, 1.12); }, .07, .05);
      khop(c, .5, -.5, g, () => { // tay gồng
        hinh(c, C.son, c => { c.moveTo(.42, -.62); c.bezierCurveTo(.6, -.86, .86, -.86, .96, -.66); c.lineTo(.92, -1.02); c.bezierCurveTo(.92, -1.22, 1.22, -1.22, 1.22, -1.0); c.lineTo(1.2, -.5);
          c.bezierCurveTo(1.06, -.3, .7, -.26, .5, -.34); }, .07);
        if (ro(28)) thon(c, .66, -.68, .8, -.72, .9, -.56, .045);
      });
    });
    tho(c, tt, 0, .22, () => {
      hinh(c, C.son, bau(0, .22, .92, .9), .09, () => { if (ro(24)) gop(c, 'kienvan', C.nau, v => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = -.2 + .3 * i, x = Math.sqrt(Math.max(0, .83 - (y - .22) ** 2)); v.thon(s * (x - .12), y - .05, s * (x - .06), y + .03, s * (x + .0), y, .07); } }); });
    });
    bung(c, 0, .22, .67);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .22, .67);
    khop(c, 0, -.6, .03 * S(tt.t, 2.2, 1), () => {
      const r = .1 * S(tt.t, 4);
      guong(c, s => khop(c, .18, -1.14, r * s, () => { net(c, c => { c.moveTo(.14, -1.1); c.lineTo(.34, -1.42); c.lineTo(.64, -1.32); }, .11); }));
      hinh(c, C.son, c => { c.moveTo(-.5, -.94); c.bezierCurveTo(-.5, -1.22, -.26, -1.3, 0, -1.3); c.bezierCurveTo(.26, -1.3, .5, -1.22, .5, -.94); c.bezierCurveTo(.5, -.66, .26, -.5, 0, -.5);
        c.bezierCurveTo(-.26, -.5, -.5, -.66, -.5, -.94); }, .08);
      hinh(c, C.hoe, c => { c.moveTo(-.48, -1.06); c.bezierCurveTo(-.2, -1.2, .2, -1.2, .48, -1.06); c.lineTo(.42, -1.2); c.bezierCurveTo(.2, -1.32, -.2, -1.32, -.42, -1.2); }, .05);
      hinh(c, C.hoe, c => { c.moveTo(.1, -1.2); c.lineTo(-.06, -1.46); c.lineTo(.12, -1.36); c.lineTo(.3, -1.46); c.lineTo(.2, -1.2); }, .05); // hai tai khăn đầu rìu
      doiMat(c, 0, -.9, .2, .14, tt, { may: -1, mi: C.son });
      maPhong(c, tt, C.son, [[-.45, -.62, .21], [.45, -.62, .21]]); mieng(c, 0, -.67, .14, tt, { cong: -.35, cao: 1.0, no: .9, rang: 2 });
    });
  },
};

// ====================================================================================================================
// ĐOM ĐÓM: cái bụng là cái đèn lồng Trung thu, sáng quá nên phải đeo kính thầy bói.
const dom = {
  bung: [0, .2, .68], mieng: [0, -.54, .24],
  ve(c, tt) {
    const f = S(tt.t, 26) * .07;
    guong(c, s => khop(c, .4, -.56, f, () => { hinh(c, C.diep, c => { c.moveTo(.36, -.52); c.bezierCurveTo(.5, -1.02, 1.0, -1.24, 1.26, -1.06); c.bezierCurveTo(1.32, -.72, .96, -.38, .5, -.36); }, .065);
      if (ro(28)) gop(c, 'domcanh', C.tro, v => { v.thon(.52, -.54, .8, -.72, 1.1, -.96, .04); v.thon(.6, -.46, .84, -.52, 1.1, -.74, .035); }); }));
    if (ro(22)) { const k = .5 + .5 * S(tt.t, 3); c.save(); c.translate(0, .2); c.scale(1 + .03 * k, 1 + .03 * k);
      gop(c, 'domtia', C.dat, v => { for (let i = 0; i < 11; i++) { const a = -.25 + i * .366, r = i % 2 ? 1.06 : 1.03, d = i % 2 ? .1 : .2;
      v.thon(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * (r + d / 2), Math.sin(a) * (r + d / 2), Math.cos(a) * (r + d), Math.sin(a) * (r + d), .06); } }); c.restore(); }
    khop(c, 0, 1.08, .12 * S(tt.t, 2.6), () => { // tua đèn
      gop(c, 'domtua', C.son, v => { for (let i = -2; i <= 2; i++) v.thon(i * .03, 1.06, i * .05, 1.2, i * .075, 1.36, .055); }); hinh(c, C.son, bau(0, 1.1, .16, .07), .05);
    });
    tho(c, tt, 0, .2, () => {
      hinh(c, C.hoe, c => { c.moveTo(-.4, -.7); c.lineTo(.4, -.7); c.bezierCurveTo(1.16, -.44, 1.2, .74, .36, 1.08); c.lineTo(-.36, 1.08); c.bezierCurveTo(-1.2, .74, -1.16, -.44, -.4, -.7);
        }, .085, () => { if (ro(26)) gop(c, 'domnan', C.dat, v => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const y = -.42 + .25 * i, w = Math.sqrt(Math.max(.02, 1 - ((y - .2) / .98) ** 2)) * .92; v.thon(s * (w - .2), y, s * (w - .08), y - .015, s * w, y, .05); } }); });
    });
    bung(c, 0, .2, .68, C.den);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .2, .68);
    khop(c, 0, -.6, .035 * S(tt.t, 2.2, 1), () => {
      guong(c, s => { khop(c, .14, -1.1, .12 * S(tt.t, 3, s), () => { net(c, c => { c.moveTo(.13, -1.12); c.quadraticCurveTo(.2, -1.34, .42, -1.32); }, .055); P(c, tron(.42, -1.3, .055)); c.fillStyle = C.than; c.fill(); }); });
      hinh(c, C.son, c => { c.moveTo(-.46, -.84); c.bezierCurveTo(-.48, -1.2, -.2, -1.24, 0, -1.24); c.bezierCurveTo(.2, -1.24, .48, -1.2, .46, -.84); c.bezierCurveTo(.44, -.56, .2, -.46, 0, -.46);
        c.bezierCurveTo(-.2, -.46, -.44, -.56, -.46, -.84); }, .08);
      const so = tt.so || 0, tut = so > .3 || tt.chin ? .2 : (tt.nham || 0) * .02;
      if (tut >= .2) doiMat(c, 0, -.98, .19, .15, tt); else if (ro(20)) guong(c, () => thon(c, .06, -1.1, .2, -1.17 - .05 * (tt.vui || 0), .34, -1.08, .05));
      c.save(); c.translate(0, tut); // kính tròn đen, có quai
      thon(c, -.5, -.95, -.36, -.95, -.2, -.92, .05); thon(c, .5, -.95, .36, -.95, .2, -.92, .05); net(c, c => { c.moveTo(-.1, -.93); c.quadraticCurveTo(0, -.99, .1, -.93); }, .05);
      for (const s of [-1, 1]) { c.fillStyle = C.than; P(c, tron(s * .2, -.91, .165)); c.fill(); }
      const nx = (tt.nx || 0) * .05, ny = (tt.ny || 0) * .04; for (const s of [-1, 1]) thon(c, s * .2 - .09 + nx, -.9 + ny, s * .2 - .07 + nx, -.99 + ny, s * .2 + .01 + nx, -1.0 + ny, .05, C.diep);
      c.restore();
      maPhong(c, tt, C.son, [[-.42, -.56, .2], [.42, -.56, .2]]); mieng(c, 0, -.65, .13, tt, { cong: .5, cao: 1, no: 1 });
    });
  },
};

// ====================================================================================================================
// MUỖI: vòi là cái cần trúc uống rượu cần, mắt lác vì cứ nhìn vào đầu vòi, chân khoang.
const muoi = {
  bung: [.06, .24, .66], mieng: [-.04, -.56, .22],
  ve(c, tt) {
    const f = S(tt.t, 34) * .08;
    for (const [q, m] of [[.34, 0], [0, 1]]) khop(c, .24, -.6, f * (m ? 1 : -1) + q, () => { hinh(c, C.diep, c => { c.moveTo(.16, -.56); c.bezierCurveTo(.3, -1.0, .86, -1.36, 1.12, -1.26);
      c.bezierCurveTo(1.22, -1.0, .8, -.52, .3, -.42); }, .06); if (ro(28)) gop(c, 'muoicanh', C.tro, v => { v.thon(.3, -.58, .6, -.86, .98, -1.16, .04); v.thon(.42, -.54, .68, -.68, .94, -.92, .035); }); });
    const chan = [[[-.5, .72], [-1.12, .34], [-1.14, 1.12]], [[-.3, .98], [-.74, .72], [-.72, 1.18]], [[.62, .72], [1.18, .4], [1.2, 1.12]], [[.44, .98], [.84, .76], [.84, 1.18]]];
    chan.forEach((p, i) => khop(c, p[0][0], p[0][1], .05 * S(tt.t, 4, i * 2), () => { const g = c => { c.moveTo(...p[0]); c.lineTo(...p[1]); c.lineTo(...p[2]); }; net(c, g, .1);
      if (ro(70)) { c.save(); c.lineCap = 'butt'; c.setLineDash([.06, .13]); c.strokeStyle = C.tro; c.lineWidth = .05; P(c, g); c.stroke(); c.restore(); } }));
    tho(c, tt, .06, .24, () => {
      hinh(c, C.tro, bau(.06, .22, .9, .88), .085, () => { if (ro(24)) gop(c, 'muoivan', C.than, v => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = -.18 + .28 * i, x = Math.sqrt(Math.max(0, .79 - (y - .22) ** 2)); v.thon(.06 + s * (x - .13), y, .06 + s * (x - .06), y - .02, .06 + s * (x - .01), y, .07); } }); });
    });
    bung(c, .06, .24, .66);
  },
  truoc(c, tt) {
    bungTruoc(c, .06, .24, .66);
    khop(c, -.1, -.6, .04 * S(tt.t, 2.2, 1), () => {
      khop(c, -.4, -.72, -.35 * (tt.mo || 0) + .03 * S(tt.t, 5), () => { // cần trúc
        ong(c, C.hoe, c => { c.moveTo(-.38, -.72); c.lineTo(-1.14, -.14); }, .075, .045); gop(c, 'muoicantruc', C.than, v => { for (let i = 1; i < 4; i++) { const x = -.38 - .2 * i, y = -.72 + .153 * i;
          v.thon(x - .045, y - .06, x, y, x + .045, y + .06, .04); } });
      });
      for (const s of [0, 1]) khop(c, -.05, -1.08, .1 * S(tt.t, 3, s * 2), () => gop(c, 'muoirau' + s, C.than, v => { const x = s ? .1 : -.24, y = -1.1, dx = s ? .3 : -.34, dy = -.22;
        v.thon(x, y, x + dx * .4, y + dy, x + dx, y + dy, .045); for (let i = 1; i < 5; i++) { const t = i / 5, u = x + dx * t, w = y + dy * (1 - (1 - t) ** 2);
        v.thon(u, w, u + .02, w - .06, u + .03, w - .12, .03); v.thon(u, w, u - .02, w + .06, u - .03, w + .1, .03); } }));
      hinh(c, C.sim, c => { c.moveTo(-.5, -.8); c.bezierCurveTo(-.5, -1.08, -.3, -1.16, -.06, -1.16); c.bezierCurveTo(.2, -1.16, .36, -1.02, .34, -.8); c.bezierCurveTo(.32, -.56, .14, -.48, -.06, -.48);
        c.bezierCurveTo(-.3, -.48, -.48, -.58, -.5, -.8); }, .075);
      const o = { lac: -.5, sup: .22, mi: C.sim }; mat(c, -.24, -.86, .165, (tt.nx || 0) - .5, (tt.ny || 0) + .3, tt.nham, o); mat(c, .13, -.88, .165, (tt.nx || 0) - .7, (tt.ny || 0) + .3, tt.nham, o);
      maPhong(c, tt, C.sim, [[-.46, -.58, .19], [.34, -.58, .2]]);
      if ((tt.mo || 0) > .05 || tt.vui > .5 || tt.phong > .3) mieng(c, -.05, -.65, .13, tt, { cong: .4, cao: 1, no: .9 });
    });
  },
};

// ====================================================================================================================
// TRỨNG: chưa nở đã hóng chuyện. Hé vỏ nhìn trộm, chân thò sẵn ra ngoài, vỏ đóng khoáy son. Không có bụng nên vẽ thật to.
const trung = {
  bung: null, mieng: [0, -.02, .2],
  ve(c, tt) {
    const he = .13 + .24 * (tt.mo || 0) + .06 * (tt.so || 0) - .05 * (tt.nham || 0) + .012 * S(tt.t, 2.2);
    guong(c, s => khop(c, .3, .95, .09 * S(tt.t, 4, s * 1.5), () => { hinh(c, C.dat, c => { c.moveTo(.22, .86); c.lineTo(.26, 1.08); c.lineTo(.08, 1.2); c.lineTo(.3, 1.17); c.lineTo(.42, 1.26);
      c.lineTo(.48, 1.16); c.lineTo(.68, 1.18); c.lineTo(.42, 1.04); c.lineTo(.4, .84); }, .055); }));
    tho(c, tt, 0, .2, () => {
      hinh(c, C.hoe, c => { c.moveTo(-.84, .1); c.bezierCurveTo(-.84, -.5, -.5, -.72, 0, -.72); c.bezierCurveTo(.5, -.72, .84, -.5, .84, .1); }, .06); // gà con bên trong
      doiMat(c, 0, -.2, .3, .235, tt); hinh(c, C.son, c => { c.moveTo(-.13, -.06); c.lineTo(0, -.16 - .05 * (tt.mo || 0)); c.lineTo(.13, -.06); c.lineTo(0, .08); }, .045);
      hinh(c, C.giay, c => { c.moveTo(-.9, .1); c.lineTo(-.66, -.02); c.lineTo(-.46, .16); c.lineTo(-.22, .0); c.lineTo(.04, .18); c.lineTo(.26, .02); c.lineTo(.48, .17); c.lineTo(.68, -.02); c.lineTo(.9, .1);
        c.bezierCurveTo(.94, .68, .56, 1.06, 0, 1.06); c.bezierCurveTo(-.56, 1.06, -.94, .68, -.9, .1); }, .085);
      gop(c, 'trungcham', C.dat, v => { for (const [x, y, r] of [[-.52, .42, .06], [-.2, .66, .045], [.14, .5, .035], [.5, .44, .07], [.32, .8, .045], [-.4, .78, .035], [-.08, .34, .03], [.66, .22, .03]]) v.cham(x, y, r, r * 1.25, .3); });
      if (ro(30)) gop(c, 'trungbong', C.tro, v => { for (let i = 0; i < 4; i++) { const a = .25 + .2 * i;
        v.thon(Math.cos(a) * .66, .1 + Math.sin(a) * .74, Math.cos(a + .1) * .76, .1 + Math.sin(a + .1) * .84, Math.cos(a + .16) * .72, .1 + Math.sin(a + .16) * .8, .05); } });
      khop(c, -.7, -.3, -.1 - .12 * (tt.mo || 0) + .02 * S(tt.t, 2.2), () => { // nửa vỏ trên đội như cái mũ
        hinh(c, C.giay, c => { c.moveTo(-.88, -.12); c.bezierCurveTo(-.84, -.76, -.46, -1.2, 0, -1.2); c.bezierCurveTo(.46, -1.2, .84, -.76, .88, -.12); c.lineTo(.68, -.26); c.lineTo(.48, -.08);
          c.lineTo(.26, -.24); c.lineTo(.04, -.06); c.lineTo(-.22, -.24); c.lineTo(-.46, -.08); c.lineTo(-.66, -.26); c.closePath(); }, .085);
        gop(c, 'trungcham2', C.dat, v => { for (const [x, y, r] of [[-.36, -.68, .055], [.44, -.5, .05], [-.52, -.4, .035], [.04, -.42, .035]]) v.cham(x, y, r, r * 1.25, -.3); }); khoay(c, .08, -.82, .19, C.son);
      }, 0, -he);
    });
  },
  nuong(c) { gop(c, 'trungnuong', C.nau, v => { for (let i = 0; i < 3; i++) v.thon(-.5 + .3 * i, .84 - .04 * i, -.36 + .3 * i, .62, -.26 + .3 * i, .4 + .03 * i, .08); }); },
};

// ====================================================================================================================
// ĐUÔI THẰN LẰN: đứt rồi vẫn ngọ nguậy, cong thành dấu hỏi "ơ, thân đâu?". Vết đứt lành lặn như khúc gỗ cưa.
const duoitl = {
  bung: null, mieng: [0, .72, .16],
  ve(c, tt) {
    const t = tt.t || 0, f = 1 + 1.6 * (tt.so || 0), m = (s, a, b) => { s = Math.min(1, Math.max(0, (s - a) / (b - a))); return s * s * (3 - 2 * s); };
    lung(-.12, 1.0, -Math.PI / 2, 3.75, s => .13 * Math.sin(t * 5 * f - s * 6) * (.3 + s) + .95 * m(s, .12, .36) - (4.6 - 1.2 * (tt.so || 0)) * m(s, .3, 1), s => .43 * (1 - s) ** .72 + .05);
    to(c, C.diep, vienLung, 0, 0); to(c, C.ma, vienLung, .05, .04); for (let i = 7; i < 32; i += 3) khoang(c, i, .1 * (1 - i / 45), C.go);
    net(c, vienLung, .085);
    hinh(c, C.giay, bau(-.12, 1.02, .46, .15), .07); if (ro(26)) gop(c, 'duoitlvan', C.dat, v => { v.duong(p => { p.ellipse(-.12, 1.02, .27, .085, 0, 0, 6.2832);
      p.ellipse(-.12, 1.02, .22, .06, 0, 6.2832, 0, true); }); v.cham(-.12, 1.02, .08, .03); });
    c.save(); c.translate(-.09 + .02 * S(t, 5 * f), .02 * S(t, 2.2)); doiMat(c, 0, .44, .19, .2, tt, { mi: C.ma, may: ro(26) ? 1 : 0 }); mieng(c, 0, .74, .13, tt, { cong: -.4 }); c.restore();
  },
  nuong(c) { gop(c, 'duoitlnuong', C.nau, v => { v.thon(-.4, .3, -.42, .2, -.36, .08, .07); v.thon(-.3, .18, -.32, .08, -.26, -.04, .07); }); },
};

// ====================================================================================================================
// Miệng cá: đôi môi dày nhìn nghiêng. q = hướng mõm (0 = sang trái)
function moiCa(c, x, y, r, tt, mau, q = 0) {
  const mo = Math.max(tt.mo || 0, tt.chin ? .3 : 0), h = r * (.5 + 1.0 * mo), l = r * (.42 + .5 * mo);
  c.save(); c.translate(x, y); c.rotate(q);
  if (mo > .05) { hinh(c, mau, bau(-l * .3, 0, l * 1.25, h * 1.25), .06); to(c, C.nau, bau(-l * .5, 0, l * .72, h * .84), 0, 0); net(c, bau(-l * .5, 0, l * .72, h * .84), .045); }
  else { // khép: hai múi môi dày, khoé nhếch theo vui buồn
    const m = (tt.vui || 0) * r * .5 - (tt.so || 0) * r * .4, d = tt.phong > .3 ? .8 : 1;
    net(c, c => { c.moveTo(-.1 * r, .02 * r); c.quadraticCurveTo(r * .5, m * .1, r * .95, -m - r * .06); }, .055);
    hinh(c, mau, bau(-.2 * r, .36 * r * d, .52 * r, .36 * r, .22), .055); hinh(c, mau, bau(-.28 * r, -.3 * r * d, .58 * r, .4 * r, -.22), .055);
  }
  c.restore();
}
// CÁ RÔ: cá rô rạch lên bờ. Vây bụng thành hai cái chân đi tập tễnh, vây lưng dựng như đầu gai, mặt câng.
const caro = {
  bung: [.13, .2, .66], mieng: [-.95, .1, .2],
  ve(c, tt) {
    khop(c, .86, .12, .16 * S(tt.t, 4.2), () => { hinh(c, C.hoe, c => { c.moveTo(.8, -.14); c.bezierCurveTo(1.02, -.36, 1.2, -.5, 1.4, -.5); c.lineTo(1.31, -.16); c.lineTo(1.44, .1); c.lineTo(1.31, .34);
      c.lineTo(1.38, .7); c.bezierCurveTo(1.16, .66, .96, .5, .8, .38); }, .07); if (ro(26)) gop(c, 'caroduoi', C.dat, v => { for (let i = 0; i < 4; i++) v.thon(.96, .02 + .07 * i, 1.14, -.1 + .17 * i, 1.32, -.3 + .27 * i, .045); }); });
    [[-.34, 0], [.36, 2.6]].forEach(([x, p]) => khop(c, x, .92, .2 * S(tt.t, 4.2, p), () => hinh(c, C.hoe, c => { c.moveTo(x - .1, .84); c.lineTo(x - .08, 1.06); c.lineTo(x - .3, 1.18);
      c.lineTo(x - .02, 1.16); c.lineTo(x + .02, 1.24); c.lineTo(x + .12, 1.15); c.lineTo(x + .3, 1.18); c.lineTo(x + .14, 1.02); c.lineTo(x + .16, .82); }, .055)));
    tho(c, tt, .13, .2, () => {
      const g = .05 * S(tt.t, 2.2) + .12 * (tt.so || 0) + .06 * (tt.mo || 0); // vây gai dựng lên khi hoảng
      c.save(); c.translate(0, -.7); c.scale(1, 1 + g); c.translate(0, .7);
      hinh(c, C.hoe, c => { c.moveTo(-.52, -.7); c.lineTo(-.5, -1.16); c.lineTo(-.26, -.98); c.lineTo(-.12, -1.32); c.lineTo(.1, -1.04); c.lineTo(.3, -1.28); c.lineTo(.46, -.96); c.lineTo(.7, -1.08);
        c.lineTo(.8, -.58); }, .07); c.restore();
      hinh(c, C.go, c => { c.moveTo(-1.04, .06); c.bezierCurveTo(-1.02, -.5, -.62, -.94, .02, -.94); c.bezierCurveTo(.64, -.94, 1.04, -.48, 1.04, .1); c.bezierCurveTo(1.04, .68, .6, 1.03, .04, 1.03);
        c.bezierCurveTo(-.56, 1.03, -1.02, .7, -1.04, .06); }, .085, () => { if (ro(30)) gop(c, 'carovay', C.cham, v => { v.vayLuoi(0, .05, .98, .185, .13, .2, .76, (x, y) => x < -.3 - .25 * (y + .6) && y < .62, .042); }); });
      if (ro(24)) gop(c, 'caromang', C.than, v => v.thon(-.46, -.66, -.76, -.34, -.62, -.02, .05));
    });
    bung(c, .13, .2, .66);
    mat(c, -.88, -.44, .15, tt.nx, tt.ny, tt.nham, { mi: C.ma, sup: .22 }); mat(c, -.52, -.52, .2, tt.nx, tt.ny, tt.nham, { mi: C.ma, sup: .22 });
    if (!(tt.vui > .5) && ro(22)) { thon(c, -1.0, -.66, -.88, -.64, -.76, -.56, .06); thon(c, -.72, -.74, -.52, -.8, -.34, -.7, .06); }
    maPhong(c, tt, C.go, [[-.74, .3, .3]]); moiCa(c, -.94, .12, .2, tt, C.hoe, .25);
  },
};

// ====================================================================================================================
// SỎI: mặt lạnh như tiền, chuyện gì cũng mặc kệ. Cả đội chỉ mình nó góc cạnh. Đầu mọc rêu và một mầm cây, mình có vết khắc
// mặt trời trống đồng: chắc nằm đây lâu lắm rồi.
const soi = {
  bung: null, mieng: [0, .3, .26],
  ve(c, tt) {
    khop(c, .12, -.84, .1 * S(tt.t, 1.8), () => { net(c, c => { c.moveTo(.12, -.8); c.quadraticCurveTo(.08, -1.0, .16, -1.14); }, .06);
      for (const s of [-1, 1]) hinh(c, C.ma, c => { c.moveTo(.15, -1.1); c.quadraticCurveTo(.15 + s * .12, -1.36, .15 + s * .36, -1.26); c.quadraticCurveTo(.15 + s * .26, -1.04, .15, -1.1); }, .05); });
    tho(c, tt, 0, .4, () => {
      hinh(c, C.tro, c => { c.moveTo(-.98, .5); c.lineTo(-1.06, -.02); c.lineTo(-.78, -.58); c.lineTo(-.3, -.88); c.lineTo(.42, -.86); c.lineTo(.88, -.46); c.lineTo(1.08, .1); c.lineTo(.96, .6);
        c.lineTo(.52, .92); c.lineTo(-.46, .94); c.closePath(); }, .095);
      gop(c, 'soimat', C.giay, v => v.duong(p => { p.moveTo(-.94, -.02); p.lineTo(-.7, -.5); p.lineTo(-.3, -.74); p.lineTo(-.5, -.34); p.lineTo(-.74, .1); p.closePath(); }));
      if (ro(22)) gop(c, 'soinet', C.than, v => { v.thon(.5, .84, .66, .5, .98, .3, .05); v.thon(.62, .56, .56, .3, .66, .06, .04); v.thon(-.5, .86, -.62, .66, -.88, .52, .04);
        for (let i = 0; i < 4; i++) v.thon(.74 + .06 * i, .62 - .13 * i, .8 + .06 * i, .6 - .13 * i, .86 + .05 * i, .54 - .13 * i, .035);
        for (const [x, y] of [[.1, .74], [-.2, .8], [.3, .66], [-.72, .3], [.8, -.16]]) v.cham(x, y, .028, .022); });
      if (ro(34)) gop(c, 'soikhac', C.than, v => { const x = -.6, y = .56; v.cham(x, y, .035); for (let i = 0; i < 8; i++) { const a = i * .785; v.thon(x + Math.cos(a) * .06, y + Math.sin(a) * .06, x + Math.cos(a) * .1, y + Math.sin(a) * .1, x + Math.cos(a) * .15, y + Math.sin(a) * .15, .034); } v.luoc(x, y, .185, 0, 5.9, 16, .03, .1, .022); });
      hinh(c, C.ma, c => { c.moveTo(-.44, -.82); c.lineTo(-.3, -.92); c.lineTo(.42, -.9); c.lineTo(.66, -.68); c.bezierCurveTo(.56, -.52, .46, -.6, .36, -.68); c.bezierCurveTo(.26, -.5, .1, -.52, .04, -.68);
        c.bezierCurveTo(-.06, -.56, -.2, -.6, -.22, -.72); c.bezierCurveTo(-.32, -.66, -.42, -.7, -.44, -.82); }, .06);
      const lanh = { ...tt, so: 0, vui: 0, xanh: tt.xanh }; // không biết sợ, cũng chẳng biết vui
      for (const s of [-1, 1]) mat(c, s * .31, -.12, .22, tt.nx, tt.ny, tt.nham, { sup: .52, mi: C.tro, tt: lanh });
      if (ro(20)) { thon(c, -.6, -.42, -.32, -.44, -.08, -.4, .085); thon(c, .6, -.42, .32, -.44, .08, -.4, .085); }
      if (tt.mo > .05) mieng(c, 0, .3, .24, { mo: tt.mo * .5 }, { luoi: 0 }); else net(c, c => { c.moveTo(-.24, .33); c.lineTo(.24, .33 + .03 * (tt.vui || 0)); }, .07);
    });
  },
};

// ====================================================================================================================
// CUA: nói ngang. Càng to càng bé, mắt mỗi con ngó một phương, mép lúc nào cũng sùi bọt.
export function cangCua(c, mo) { // khớp cổ tay ở (0,0), càng hướng lên, há theo mo
  hinh(c, C.son, c => { c.moveTo(-.12, .1); c.bezierCurveTo(-.42, -.02, -.46, -.42, -.24, -.7); c.bezierCurveTo(-.2, -.5, -.12, -.4, .02, -.34); c.bezierCurveTo(.3, -.3, .34, -.02, .14, .1); }, .075);
  khop(c, .1, -.22, .16 + .5 * mo, () => hinh(c, C.son, c => { c.moveTo(-.06, -.26); c.bezierCurveTo(.0, -.5, -.02, -.66, -.14, -.8); c.bezierCurveTo(.24, -.74, .42, -.4, .28, -.12);
    c.bezierCurveTo(.16, -.02, .0, -.1, -.06, -.26); }, .07));
  if (ro(28)) khoay(c, -.1, -.16, .13, C.nau);
}
const cua = {
  bung: [0, .26, .66], mieng: [0, -.44, .26],
  ve(c, tt) {
    const kep = .5 + .5 * S(tt.t, 3.1), mo = Math.max(tt.mo || 0, .35 * kep * kep, tt.so || 0);
    guong(c, s => { for (let i = 0; i < 3; i++) khop(c, .8, .3 + .24 * i, .07 * S(tt.t, 5, i * 1.6 + s), () => { const y = .3 + .25 * i;
      ong(c, C.son, c => { c.moveTo(.78 - .06 * i, y); c.lineTo(1.16 - .07 * i, y - .06 + .05 * i); c.lineTo(1.24 - .1 * i, y + .3); }, .075, .05); }); });
    guong(c, s => { const k = s < 0 ? 1.06 : .84; ong(c, C.son, c => { c.moveTo(.7, -.24); c.lineTo(.98, -.42); }, .17, .06); c.save(); c.translate(.98, -.46 + .03 * S(tt.t, 3.1, s));
      c.rotate(-.12 - .1 * (tt.mo || 0)); c.scale(-k, k); cangCua(c, mo); c.restore(); });
    guong(c, s => khop(c, .2, -.62, .1 * S(tt.t, 2.4, s * 2), () => { ong(c, C.son, c => { c.moveTo(.2, -.6); c.lineTo(.23, -.96); }, .09, .05); }));
    tho(c, tt, 0, .26, () => {
      hinh(c, C.son, c => { c.moveTo(-.98, .1); c.bezierCurveTo(-.98, -.42, -.6, -.74, 0, -.74); c.bezierCurveTo(.6, -.74, .98, -.42, .98, .1); c.bezierCurveTo(.98, .7, .56, 1.08, 0, 1.08);
        c.bezierCurveTo(-.56, 1.08, -.98, .7, -.98, .1); }, .085, () => { if (ro(28)) gop(c, 'cuavan', C.nau, v => { for (const s of [-1, 1]) { v.cham(s * .56, -.46, .05); v.cham(s * .74, -.3, .04);
        v.cham(s * .86, -.08, .032); v.luoc(0, .26, .84, s > 0 ? .5 : 2.1, s > 0 ? 1.05 : 2.65, 5, .1, .1, .04); } }); });
    });
    bung(c, 0, .26, .66);
    for (const s of [-1, 1]) khop(c, s * .2, -.62, s * .1 * S(tt.t, 2.4, s * 2), () => mat(c, s * .235, -1.06, .17, (tt.nx || 0) + s * .7, (tt.ny || 0) - s * .25, tt.nham, { mi: C.son }));
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .26, .66);
    maPhong(c, tt, C.son, [[-.36, -.46, .24], [.36, -.46, .24]]); mieng(c, 0, -.57, .15, tt, { cong: -.3, cao: .95, no: 1 });
    if (ro(26) && !(tt.mo > .3)) for (let i = 0; i < 3; i++) { const p = ((tt.t || 0) * .5 + i / 3) % 1, r = .035 + .035 * Math.sin(p * Math.PI); c.save(); c.translate(.17 + .07 * i, -.6 - .16 * p);
      c.scale(r * 10, r * 10); to(c, C.diep, tron(0, 0, .1), 0, 0); net(c, tron(0, 0, .1), .04); c.restore(); }
  },
};

// ====================================================================================================================
// ỐC SÊN: cõng nhà theo nghĩa đen, trên vỏ có cả mái đình ngói đỏ đầu đao cong.
const oc = {
  bung: [.14, .08, .67], mieng: [-.96, .52, .13],
  ve(c, tt) {
    hinh(c, C.giay, c => { c.moveTo(-1.18, .5); c.bezierCurveTo(-1.2, .16, -.7, .1, -.62, .46); c.bezierCurveTo(-.54, .74, -.3, .82, .2, .84); c.lineTo(.86, .84);
      c.bezierCurveTo(1.08, .86, 1.2, .98, 1.36, 1.1); c.lineTo(-.7, 1.1); c.bezierCurveTo(-1.02, 1.1, -1.16, .84, -1.18, .5); }, .08);
    if (ro(26)) gop(c, 'occhan', C.tro, v => { for (let i = 0; i < 9; i++) v.thon(-.66 + .2 * i, 1.08, -.64 + .2 * i, 1.0, -.7 + .2 * i, .94, .045); });
    for (const [x, y, p] of [[-.84, -.62, 1.4], [-1.18, -.4, 0]]) khop(c, x + .06, .24, .09 * S(tt.t, 2.1, p) - (tt.so ? .2 : 0), () => { ong(c, C.giay, c => { c.moveTo(x + .06, .3);
      c.quadraticCurveTo(x + .02, 0, x, y); }, .1, .05); mat(c, x, y, .165, tt.nx, tt.ny, tt.nham, { mi: C.giay }); });
    mieng(c, -.95, .56, .12, tt, { cong: .5, cao: 1.1 }); maHong(c, -.72, .56, .06); maPhong(c, tt, C.giay, [[-1.14, .58, .2], [-.74, .6, .22]]);
    tho(c, tt, .14, .08, () => {
      hinh(c, C.dat, c => { c.moveTo(-.8, .3); c.bezierCurveTo(-.94, -.42, -.46, -.88, .14, -.88); c.bezierCurveTo(.74, -.88, 1.12, -.44, 1.12, .08); c.bezierCurveTo(1.12, .62, .74, .98, .16, .98);
        c.bezierCurveTo(-.3, .98, -.7, .74, -.8, .3); }, .085, () => { if (ro(24)) gop(c, 'ocvan', C.nau, v => { for (let i = 0; i < 17; i++) { const a = -1.15 + i * .3;
        v.thon(.14 + Math.cos(a) * .78, .06 + Math.sin(a) * .77, .14 + Math.cos(a + .1) * .84, .06 + Math.sin(a + .1) * .83, .14 + Math.cos(a + .06) * .91, .06 + Math.sin(a + .06) * .89, .055); } }); });
    });
    bung(c, .14, .08, .67);
    khop(c, .14, -.8, .02 * S(tt.t, 2.2, 1) + .1 * (tt.so || 0) * S(tt.t, 30), () => { // mái đình
      hinh(c, C.son, c => { c.moveTo(-.62, -1.02); c.bezierCurveTo(-.52, -.8, -.36, -.78, .14, -.8); c.bezierCurveTo(.64, -.78, .8, -.8, .9, -1.02); c.bezierCurveTo(.74, -.94, .56, -1.0, .42, -1.24);
        c.lineTo(-.14, -1.24); c.bezierCurveTo(-.28, -1.0, -.46, -.94, -.62, -1.02); }, .07);
      if (ro(26)) gop(c, 'ocngoi', C.nau, v => { for (let i = 0; i < 7; i++) { const x = -.26 + .134 * i; v.thon(x, -.86, x * .92 + .02, -1.0, .14 + (x - .14) * .62, -1.18, .05); } });
      hinh(c, C.hoe, c => { c.moveTo(-.24, -1.22); c.lineTo(-.3, -1.36); c.lineTo(-.1, -1.28); c.lineTo(.38, -1.28); c.lineTo(.58, -1.36); c.lineTo(.52, -1.22); }, .05);
    });
  },
};

// ====================================================================================================================
// THẰN LẰN: Thạch Sùng tiếc của, chép miệng rồi tự liếm mắt. Cổ còn đeo đồng tiền, mông băng bó vì đuôi vừa đứt.
const tl = {
  bung: [.04, .24, .67], mieng: [-.62, -.66, .2],
  ve(c, tt) {
    const t = tt.t || 0;
    khop(c, .55, .9, .18 * S(t, 6), () => { ong(c, C.ma, c => { c.moveTo(.44, .84); c.lineTo(.74, 1.02); }, .24, .06);
      hinh(c, C.diep, c => { c.moveTo(.64, 1.14); c.lineTo(.84, .88); c.lineTo(.98, .98); c.bezierCurveTo(1.04, 1.1, .92, 1.24, .8, 1.24); }, .055); net(c, c => { c.moveTo(.76, 1.08); c.lineTo(.9, 1.12); }, .05, C.son); });
    guong(c, s => { // bốn chân ngón tròn, bám như dán vào kính
      for (const [x, y, u, w, q, p] of [[.74, -.14, 1.06, -.46, -.6, 0], [.72, .7, 1.08, .92, .8, 2]]) if (!(s > 0 && y > 0)) khop(c, x, y, .07 * S(t, 2.6, p + s), () => {
        ong(c, C.ma, c => { c.moveTo(x - .1, y + .06); c.lineTo(u, w); }, .17, .055);
        for (let i = -1; i <= 1; i++) { const a = q + i * .72; net(c, c => { c.moveTo(u, w); c.lineTo(u + Math.cos(a) * .15, w + Math.sin(a) * .15); }, .09); hinh(c, C.hoe, tron(u + Math.cos(a) * .2, w + Math.sin(a) * .2, .07), .045); }
      });
    });
    tho(c, tt, .04, .24, () => {
      hinh(c, C.ma, c => { c.moveTo(-.9, .2); c.bezierCurveTo(-.92, -.4, -.5, -.7, .06, -.7); c.bezierCurveTo(.6, -.7, .98, -.4, .98, .2); c.bezierCurveTo(1.0, .74, .56, 1.1, .04, 1.1);
        c.bezierCurveTo(-.5, 1.1, -.92, .74, -.9, .2); }, .085, () => { if (ro(26)) gop(c, 'tlvan', C.go, v => { for (let i = 0; i < 9; i++) { const a = -.72 + i * .3;
        v.thon(.04 + Math.cos(a) * .77, .22 + Math.sin(a) * .74, .04 + Math.cos(a + .08) * .84, .22 + Math.sin(a + .08) * .8, .04 + Math.cos(a) * .91, .22 + Math.sin(a) * .87, .09); } }); });
    });
    bung(c, .04, .24, .67);
  },
  truoc(c, tt) {
    bungTruoc(c, .04, .24, .67); const t = tt.t || 0;
    if (ro(26)) khop(c, .24, -.5, .1 * S(tt.t, 2.6), () => { gop(c, 'tlday', C.son, v => { v.thon(-.1, -.44, .06, -.34, .22, -.33, .055); v.thon(.52, -.56, .42, -.36, .22, -.33, .055); });
      hinh(c, C.hoe, tron(.22, -.24, .115), .05); gop(c, 'tlxu', C.than, v => v.duong(p => p.rect(.185, -.275, .07, .07))); }); // đồng tiền kẽm lỗ vuông
    const ha = .34 * (tt.mo || 0) + (tt.chin ? .1 : 0);
    khop(c, .3, -.62, .035 * S(t, 2.2, 1), () => { // đầu nhìn nghiêng, mõm dài
      khop(c, .1, -.66, -ha, () => { hinh(c, C.ma, c => { c.moveTo(.2, -.76); c.lineTo(-.8, -.7); c.bezierCurveTo(-.92, -.6, -.7, -.48, -.4, -.44); c.bezierCurveTo(-.1, -.4, .2, -.42, .36, -.52); }, .075); });
      maPhong(c, tt, C.hoe, [[-.28, -.44, .3]]);
      if (ha > .02) hinh(c, C.nau, c => { c.moveTo(.18, -.72); c.lineTo(-.76, -.76 - ha * .35); c.lineTo(-.7, -.7 + ha * .6); }, .05);
      khop(c, .2, -.7, ha * .55, () => {
        hinh(c, C.ma, c => { c.moveTo(-.96, -.78); c.bezierCurveTo(-.94, -.98, -.62, -1.0, -.44, -1.04); c.bezierCurveTo(-.3, -1.28, .08, -1.32, .26, -1.12); c.bezierCurveTo(.5, -.94, .52, -.62, .34, -.5);
          c.bezierCurveTo(.16, -.56, .06, -.66, -.1, -.68); c.lineTo(-.86, -.66); c.bezierCurveTo(-.94, -.66, -.98, -.7, -.96, -.78); }, .08);
        if (ro(26)) gop(c, 'tldau', C.go, v => { v.thon(.18, -1.16, .3, -.98, .3, -.78, .09); v.cham(.02, -.84, .04); v.cham(-.62, -.88, .035); v.cham(.12, -.7, .035); });
          if (ro(26)) gop(c, 'tlmui', C.than, v => { v.cham(-.85, -.84, .03, .022); v.thon(.36, -.8, .3, -.72, .36, -.66, .04); });
        mat(c, -.5, -1.06, .12, tt.nx, tt.ny, tt.nham, { mi: C.ma, khe: 1 }); mat(c, -.16, -1.03, .235, tt.nx, tt.ny, tt.nham, { mi: C.ma, khe: 1, trong: C.hoe });
        if (!ha) net(c, c => { const k = .1 * (tt.vui || 0); c.moveTo(-.9, -.7); c.quadraticCurveTo(-.4, -.6 + k * .4, .08, -.74 - k); }, .055);
      });
      const p = (t * .22) % 1; // lâu lâu chép miệng, thè lưỡi liếm mắt
      if (p > .82 && !ha && !tt.so && !tt.nham && ro(20)) { const k = Math.sin((p - .82) / .18 * Math.PI);
        net(c, c => { c.moveTo(-.7, -.68); c.bezierCurveTo(-.9 - .3 * k, -.62, -.84 - .3 * k, -1.02 * k - .7 * (1 - k), -.7 + .36 * k, -.72 - .36 * k); }, .12, C.son); }
    });
  },
};

// ====================================================================================================================
// CÁ NÓC: nín thở cả đời, răng thỏ, hai vây bé tí vẫy lấy vẫy để. Càng phồng gai càng dài.
const noc = {
  bung: [0, .31, .63], mieng: [0, -.36, .3],
  ve(c, tt) {
    const ph = tt.phong || 0, so = tt.so || 0;
    khop(c, .06, -.8, .16 * S(tt.t, 6), () => hinh(c, C.dat, c => { c.moveTo(-.08, -.76); c.lineTo(-.2, -1.22); c.lineTo(.02, -1.12); c.lineTo(.18, -1.28); c.lineTo(.24, -.76); }, .06));
    guong(c, s => khop(c, .9, .1, .4 * S(tt.t, 13, s), () => { hinh(c, C.dat, c => { c.moveTo(.86, -.02); c.lineTo(1.2, -.16); c.lineTo(1.14, .04); c.lineTo(1.26, .16); c.lineTo(1.12, .22);
      c.lineTo(1.16, .38); c.lineTo(.86, .22); }, .055); }));
    tho(c, tt, 0, .31, () => {
      c.save(); c.translate(0, .12); const k = 1 + .07 * ph + .05 * so; c.scale(k, k);
      hinh(c, C.hoe, c => { for (let i = 0; i < 18; i++) { const a = -1.3 + i / 18 * 6.2832, b = .12, r = .93, d = 1.14; if (i) c.lineTo(Math.cos(a - b) * r, Math.sin(a - b) * r);
        else c.moveTo(Math.cos(a - b) * r, Math.sin(a - b) * r); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); c.lineTo(Math.cos(a + b) * r, Math.sin(a + b) * r); } c.closePath(); }, .055); c.restore();
      hinh(c, C.hoe, tron(0, .12, .97), .08, () => { gop(c, 'nocbung', C.diep, v => v.duong(p => { p.moveTo(-.9, .3); p.bezierCurveTo(-.5, .14, .5, .14, .9, .3); p.bezierCurveTo(.8, .82, .4, 1.03, 0, 1.03);
        p.bezierCurveTo(-.4, 1.03, -.8, .82, -.9, .3); })); if (ro(28)) gop(c, 'noccham', C.nau, v => { for (const s of [-1, 1]) for (const [x, y, r] of [[.74, -.2, .06], [.83, .02, .045], [.78, .2, .035]]) v.cham(s * x, y, r); }); });
    });
    bung(c, 0, .31, .63);
    if (ro(26)) khoay(c, 0, -.72, .11, C.nau); // khoáy trán
    for (const s of [-1, 1]) mat(c, s * .46, -.52, .215, (tt.nx || 0) + s * .25, tt.ny, tt.nham, { mi: C.hoe });
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .31, .63); const ph = tt.phong || 0, so = tt.so || 0; maPhong(c, tt, C.hoe, [[-.42, -.18, .25], [.42, -.18, .25]]);
    if ((tt.mo || 0) > .05 || tt.chin || tt.vui > .7 || so > .3) mieng(c, 0, -.53, .19, tt, { rang: 2, cao: .95, no: .8 });
    else { hinh(c, C.sen, bau(0, -.5, .165 + .03 * ph, .1), .055); gop(c, 'nocrang', C.diep, v => v.duong(p => p.rect(-.085, -.49, .17, .14)));
      net(c, c => { c.moveTo(-.09, -.48); c.lineTo(-.085, -.345); c.lineTo(.085, -.345); c.lineTo(.09, -.48); }, .04); thon(c, 0, -.5, .004, -.42, 0, -.36, .03); }
  },
};

// ====================================================================================================================
// ẾCH: ếch ngồi đáy giếng, tưởng trời bằng cái vung nên lúc nào cũng tự đắc. Đội lá sen như trẻ chăn trâu.
const ech = {
  bung: [0, .27, .68], mieng: [0, -.56, .42],
  ve(c, tt) {
    guong(c, s => { hinh(c, C.go, c => { c.moveTo(.56, .4); c.bezierCurveTo(1.2, .1, 1.36, .92, .86, 1.0); c.lineTo(1.24, 1.14); c.lineTo(.5, 1.14); c.bezierCurveTo(.36, 1.0, .46, .6, .56, .4); }, .075);
      if (ro(24)) gop(c, 'echdui', C.than, v => { for (let i = 0; i < 3; i++) v.thon(.96 + .07 * i, .46 + .1 * i, 1.03 + .06 * i, .6 + .08 * i, .98 + .04 * i, .78 + .06 * i, .05); }); });
    tho(c, tt, 0, .27, () => {
      hinh(c, C.go, c => { c.moveTo(-.98, .16); c.bezierCurveTo(-1.0, -.5, -.6, -.86, 0, -.86); c.bezierCurveTo(.6, -.86, 1.0, -.5, .98, .16); c.bezierCurveTo(.96, .8, .5, 1.1, 0, 1.1);
        c.bezierCurveTo(-.5, 1.1, -.96, .8, -.98, .16); }, .085, () => { if (ro(28)) gop(c, 'echcham', C.cham, v => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -.42 + .3 * i;
        v.cham(s * Math.cos(a) * .87, .22 + Math.sin(a) * .87, .045, .07); } }); });
    });
    bung(c, 0, .27, .68);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .27, .68);
    c.save(); c.translate(0, .014 * S(tt.t, 2.2, -1)); const m = tt.mo || 0;
    hinh(c, C.go, c => { c.moveTo(-.82, -.74); c.bezierCurveTo(-.86, -1.04, -.46, -1.1, 0, -1.08); c.bezierCurveTo(.46, -1.1, .86, -1.04, .82, -.74); c.bezierCurveTo(.76, -.5, .4, -.4, 0, -.4);
      c.bezierCurveTo(-.4, -.4, -.76, -.5, -.82, -.74); }, .08);
    guong(c, () => hinh(c, C.go, tron(.5, -1.02, .265), .07)); for (const s of [-1, 1]) mat(c, s * .5, -1.03, .2, tt.nx, tt.ny === undefined ? -.3 : tt.ny, tt.nham, { sup: .24, mi: C.ma });
    if (m > .05) mieng(c, 0, -.76, .6, tt, { cao: .8, no: .1 }); else mieng(c, 0, -.74, .6, tt, { cong: .38, day: .06 });
    if (ro(26)) { gop(c, 'echmui', C.than, v => { v.cham(-.09, -.88, .025, .035); v.cham(.09, -.88, .025, .035); }); if (!m && !tt.phong) { thon(c, -.7, -.76, -.62, -.72, -.62, -.64, .05); thon(c, .7, -.76, .62, -.72, .62, -.64, .05); } }
    maPhong(c, tt, C.ma, [[-.72, -.6, .28], [.72, -.6, .28]]);
    khop(c, .1, -1.12, -.1 + .04 * S(tt.t, 2.2, .6), () => { // lá sen đội đầu, cuống vểnh
      net(c, c => { c.moveTo(.08, -1.32); c.quadraticCurveTo(.06, -1.46, .2, -1.5); }, .075);
      hinh(c, C.ma, c => { c.moveTo(-.5, -1.1); c.bezierCurveTo(-.5, -1.2, -.36, -1.2, -.3, -1.28); c.bezierCurveTo(-.2, -1.38, -.02, -1.36, .08, -1.38); c.bezierCurveTo(.2, -1.36, .36, -1.38, .46, -1.28);
        c.bezierCurveTo(.52, -1.2, .66, -1.2, .68, -1.1); c.bezierCurveTo(.54, -1.02, .46, -1.1, .36, -1.02); c.bezierCurveTo(.24, -.96, .16, -1.06, .06, -1.0);
        c.bezierCurveTo(-.06, -.96, -.12, -1.06, -.22, -1.02); c.bezierCurveTo(-.34, -.98, -.42, -1.06, -.5, -1.1); }, .065);
      if (ro(26)) gop(c, 'echla', C.go, v => { for (const [x, y] of [[-.36, -1.12], [-.18, -1.08], [.06, -1.06], [.28, -1.08], [.5, -1.14]]) v.thon(.08, -1.33, (x + .08) / 2, -1.2, x, y, .04); });
    }, 0, -.2 * (tt.so || 0));
    c.restore();
  },
};

// ====================================================================================================================
// CHUỘT: chú rể trong đám cưới chuột. Mũ cánh chuồn rung rinh, tai to, răng cửa vẩu, tay ôm bụng.
const chuot = {
  bung: [0, .29, .67], mieng: [0, -.46, .3],
  ve(c, tt) {
    const t = tt.t || 0;
    khop(c, .7, .84, .07 * S(t, 2.3), () => ong(c, C.sen, c => { c.moveTo(.6, .84); c.bezierCurveTo(1.0, 1.06, 1.3, .86, 1.18, .52); c.bezierCurveTo(1.1, .28, 1.24, .1, 1.3, .0); }, .075, .05));
    guong(c, s => hinh(c, C.sen, bau(.36, 1.1, .27, .1), .06));
    tho(c, tt, 0, .29, () => {
      hinh(c, C.tro, c => { c.moveTo(-.98, .32); c.bezierCurveTo(-1.0, -.3, -.5, -.8, 0, -.8); c.bezierCurveTo(.5, -.8, 1.0, -.3, .98, .32); c.bezierCurveTo(.96, .84, .5, 1.12, 0, 1.12);
        c.bezierCurveTo(-.5, 1.12, -.96, .84, -.98, .32); }, .085, () => { if (ro(28)) gop(c, 'chuotlong', C.than, v => { v.luoc(0, .29, .8, -.3, .85, 7, .1, .12, .04); v.luoc(0, .29, .8, 2.3, 3.45, 7, .1, -.12, .04); }); });
    });
    bung(c, 0, .29, .67);
  },
  truoc(c, tt) { // hai tay ôm vành bụng
    bungTruoc(c, 0, .29, .67); const t = tt.t || 0;
    guong(c, s => khop(c, .74, .3, .06 * S(tt.t, 2.2, 1), () => { hinh(c, C.sen, c => { c.moveTo(.86, .12); c.bezierCurveTo(.7, .1, .52, .2, .5, .34); c.bezierCurveTo(.52, .4, .6, .38, .62, .36);
      c.bezierCurveTo(.56, .46, .6, .52, .68, .46); c.bezierCurveTo(.66, .56, .74, .58, .8, .48); c.lineTo(.9, .42); }, .05); }));
    khop(c, 0, -.56, .035 * S(t, 2.2, 1), () => {
      const vay = .12 * S(t, 9) * (.4 + .6 * Math.abs(S(t, .9))) + .3 * (tt.so || 0) * S(t, 40);
      guong(c, s => khop(c, .5, -.8, .05 * S(t, 2.6, s) - .12 * (tt.so || 0), () => { hinh(c, C.tro, tron(.7, -.9, .32), .075); hinh(c, C.sen, tron(.71, -.89, .18), .045); }));
      guong(c, s => khop(c, .16, -1.3, vay, () => { hinh(c, C.cham, c => { c.moveTo(.1, -1.27); c.bezierCurveTo(.3, -1.36, .66, -1.46, .78, -1.36); c.bezierCurveTo(.82, -1.24, .56, -1.2, .1, -1.24); }, .05);
        if (ro(30)) thon(c, .26, -1.29, .5, -1.34, .7, -1.33, .035, C.hoe); })); // cánh chuồn
      hinh(c, C.tro, c => { c.moveTo(-.62, -.66); c.bezierCurveTo(-.62, -.98, -.36, -1.14, 0, -1.14); c.bezierCurveTo(.36, -1.14, .62, -.98, .62, -.66); c.bezierCurveTo(.58, -.46, .3, -.38, 0, -.38);
        c.bezierCurveTo(-.3, -.38, -.58, -.46, -.62, -.66); }, .08);
      hinh(c, C.cham, c => { c.moveTo(-.34, -1.02); c.bezierCurveTo(-.36, -1.2, -.26, -1.28, -.17, -1.28); c.lineTo(-.15, -1.48); c.lineTo(.15, -1.48); c.lineTo(.17, -1.28);
        c.bezierCurveTo(.26, -1.28, .36, -1.2, .34, -1.02); c.bezierCurveTo(.12, -1.12, -.12, -1.12, -.34, -1.02); }, .055); // mũ
      if (ro(22)) hinh(c, C.hoe, tron(0, -1.19, .07), .04);
      maPhong(c, tt, C.tro, [[-.44, -.6, .28], [.44, -.6, .28]]); hinh(c, C.giay, bau(0, -.62, .27, .19), .055); hinh(c, C.sen, bau(0, -.76, .1, .07), .05);
      doiMat(c, 0, -.88, .27, .14, tt, { mi: C.tro, may: -.7 });
      if (tt.mo > .05 || tt.chin || tt.so > .3 || tt.xanh > .4) mieng(c, 0, -.62, .17, tt, { rang: 2, cao: 1, no: .9 });
      else { net(c, c => { c.moveTo(-.18, -.64 - .05 * (tt.vui || 0)); c.quadraticCurveTo(-.08, -.52, 0, -.64); c.quadraticCurveTo(.08, -.52, .18, -.64 - .05 * (tt.vui || 0)); }, .05);
        hinh(c, C.diep, c => { c.moveTo(-.075, -.58); c.lineTo(-.065, -.44); c.lineTo(.065, -.44); c.lineTo(.075, -.58); c.closePath(); }, .035); thon(c, 0, -.57, .004, -.5, 0, -.44, .025); }
      if (ro(24)) gop(c, 'chuotria', C.than, v => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) v.thon(s * .24, -.66 + .04 * i, s * .5, -.72 + .08 * i, s * .82, -.74 + .14 * i, .028); });
    });
  },
};

// ====================================================================================================================
// CÁ CHÉP: ngóng trăng, mơ hoá rồng nên tự buộc hai cành cây lên đầu làm sừng.
const chep = {
  bung: [.12, .24, .67], mieng: [-.94, -.02, .2],
  ve(c, tt) {
    const t = tt.t || 0;
    khop(c, .84, .3, .13 * S(t, 2.6), () => { // đuôi dải lụa
      hinh(c, C.son, c => { c.moveTo(.78, .1); c.bezierCurveTo(1.0, -.02, 1.02, -.42, 1.38, -.66); c.bezierCurveTo(1.34, -.3, 1.2, -.06, 1.26, .2); c.bezierCurveTo(1.36, .5, 1.42, .8, 1.3, 1.08);
        c.bezierCurveTo(1.14, .82, .98, .64, .78, .56); }, .075);
      if (ro(24)) gop(c, 'chepduoi', C.hoe, v => { v.thon(.92, .16, 1.12, -.02, 1.26, -.42, .08); v.thon(.96, .3, 1.1, .26, 1.18, .18, .07); v.thon(.92, .44, 1.14, .56, 1.28, .86, .08); });
    });
    khop(c, .1, .96, .1 * S(t, 2.6, 1), () => hinh(c, C.hoe, c => { c.moveTo(-.2, .9); c.bezierCurveTo(-.18, 1.14, .06, 1.28, .34, 1.22); c.bezierCurveTo(.28, 1.12, .3, 1.0, .34, .88); }, .065));
    tho(c, tt, .12, .24, () => {
      hinh(c, C.hoe, c => { c.moveTo(-.2, -.74); c.bezierCurveTo(-.1, -1.18, .34, -1.3, .74, -1.12); c.bezierCurveTo(.72, -.98, .8, -.8, .92, -.46); }, .07);
      if (ro(24)) gop(c, 'chepvay', C.dat, v => { for (let i = 0; i < 5; i++) v.thon(-.02 + .19 * i, -.84 + .035 * i * i, .1 + .18 * i, -.98 + .02 * i * i, .16 + .16 * i, -1.12 + .012 * i * i, .055); });
      hinh(c, C.son, c => { c.moveTo(-1.06, -.06); c.bezierCurveTo(-.98, -.6, -.52, -.92, .06, -.92); c.bezierCurveTo(.68, -.92, 1.06, -.44, 1.06, .14); c.bezierCurveTo(1.06, .72, .62, 1.07, .08, 1.07);
        c.bezierCurveTo(-.52, 1.07, -1.0, .64, -1.06, -.06); }, .085, () => { if (ro(28)) gop(c, 'chepvaycheo', C.hoe, v => { v.vayLuoi(.02, .07, .99, .18, .12, .24, .77, (x, y) => x < -.3 - .25 * (y + .6) && y < .62, .042); }); });
      if (ro(24)) gop(c, 'chepmang', C.than, v => { v.thon(-.42, -.64, -.68, -.3, -.6, .06, .055); });
    });
    bung(c, .12, .24, .67);
    khop(c, -.3, -.8, .06 * S(t, 2.2, .8) + .16 * (tt.so || 0), () => { // sừng cành cây, dây buộc cằm
      const canh = c => { c.moveTo(-.52, -.74); c.lineTo(-.62, -1.06); c.moveTo(-.57, -.92); c.lineTo(-.76, -1.0); c.moveTo(-.24, -.86); c.lineTo(-.2, -1.2); c.moveTo(-.22, -1.02); c.lineTo(-.04, -1.14);
        c.moveTo(-.2, -1.2); c.lineTo(-.3, -1.32); };
      ong(c, C.dat, canh, .07, .045); gop(c, 'chepday', C.diep, v => { v.thon(-.66, -.72, -.4, -.86, -.12, -.84, .075); });
    });
    mat(c, -.84, -.36, .14, (tt.nx || 0) - .1, tt.ny === undefined ? -.8 : tt.ny, tt.nham, { mi: C.son }); mat(c, -.5, -.42, .21, (tt.nx || 0) - .1, tt.ny === undefined ? -.8 : tt.ny, tt.nham, { mi: C.son });
    maPhong(c, tt, C.son, [[-.74, .24, .3]]); moiCa(c, -.98, .02, .2, tt, C.hoe, .42);
    khop(c, -.9, .14, .12 * S(t, 2.4), () => { thon(c, -.96, .14, -1.28, .22, -1.22, .52, .07); thon(c, -.88, .2, -1.06, .36, -.98, .62, .06); });
  },
};

// ====================================================================================================================
// ỄNH ƯƠNG: phường bát âm một mình. Hai túi kêu phồng xẹp thổi kèn, hai tay bé tẹo cầm dùi gõ bụng mình làm trống.
const enh = {
  bung: [0, .26, .7], mieng: [0, -.56, .36],
  ve(c, tt) {
    const t = tt.t || 0;
    guong(c, s => { hinh(c, C.dat, c => { c.moveTo(.3, .96); c.lineTo(.3, 1.1); c.bezierCurveTo(.24, 1.2, .74, 1.22, .72, 1.1); c.lineTo(.6, .86); }, .06); });
    tho(c, tt, 0, .26, () => {
      hinh(c, C.dat, c => { c.moveTo(-1.06, .12); c.bezierCurveTo(-1.08, -.6, -.58, -1.02, 0, -1.02); c.bezierCurveTo(.58, -1.02, 1.08, -.6, 1.06, .12); c.bezierCurveTo(1.04, .78, .6, 1.1, 0, 1.1);
        c.bezierCurveTo(-.6, 1.1, -1.04, .78, -1.06, .12); }, .085);
      guong(c, () => hinh(c, C.nau, c => { c.moveTo(.42, -.86); c.bezierCurveTo(.78, -.68, .96, -.3, .96, .1); c.bezierCurveTo(.96, .34, .9, .52, .82, .66); c.bezierCurveTo(.88, .2, .84, -.3, .42, -.86); }, .035));
      if (ro(28)) gop(c, 'enhcham', C.hoe, v => { v.cham(0, -.92, .07, .04); v.cham(-.16, -.88, .04, .03); v.cham(.17, -.88, .045, .03); });
    });
    bung(c, 0, .26, .7);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .26, .7); const t = tt.t || 0;
    guong(c, s => { // dùi giơ lên rồi gõ xuống mặt trống, hai tay lệch nhịp
      const go = Math.max(0, S(t, 3.4, s > 0 ? 0 : Math.PI)) ** 3;
      khop(c, 1.0, .22, -.95 * go + .3 * (tt.so || 0) * S(t, 40), () => { ong(c, C.hoe, c => { c.moveTo(1.02, .2); c.lineTo(.94, -.24); }, .055, .045); hinh(c, C.son, tron(.93, -.32, .095), .05); });
      hinh(c, C.dat, c => { c.moveTo(.8, .3); c.bezierCurveTo(.86, .1, 1.0, .06, 1.12, .12); c.bezierCurveTo(1.22, .2, 1.14, .36, 1.02, .36); c.bezierCurveTo(.96, .38, .9, .4, .84, .44); }, .055);
    });
    c.save(); c.translate(0, .014 * S(t, 2.2, -1)); const p = Math.max(tt.phong || 0, .3 + .3 * Math.max(0, S(t, 3.4))) * (tt.mo ? .4 : 1);
    for (const s of [-1, 1]) { c.save(); c.translate(s * .46, -.6); const k = .35 + p * .85; c.scale(s * k, k); hinh(c, C.sen, tron(.16, 0, .3), .075);
      if (ro(30)) gop(c, 'enhtui', C.diep, v => v.thon(.02, -.14, .1, -.22, .2, -.2, .06)); c.restore(); }
    for (const s of [-1, 1]) { hinh(c, C.dat, tron(s * .3, -.98, .21), .065); mat(c, s * .3, -.98, .15, tt.nx, tt.ny, tt.nham, { sup: .35, mi: C.nau }); }
    if (tt.mo > .05) mieng(c, 0, -.74, .4, tt, { cao: .85, no: .12 }); else if (tt.vui > .5 || tt.so > .3 || tt.xanh > .4) mieng(c, 0, -.7, .28, tt);
      else { net(c, bau(0, -.68, .12, .09), .055); thon(c, -.4, -.7, -.26, -.64, -.16, -.68, .05); thon(c, .4, -.7, .26, -.64, .16, -.68, .05); }
    c.restore();
  },
};

// ====================================================================================================================
// CÓC TÍA: thầy đồ Cóc dạy lũ nòng nọc. Khăn xếp, râu ria, mặt cau có, miệng ngậm đồng tiền cấm có nhả.
const coc = {
  bung: [0, .3, .66], mieng: [0, -.5, .4],
  ve(c, tt) {
    const t = tt.t || 0;
    guong(c, s => { hinh(c, C.sim, c => { c.moveTo(.6, .36); c.bezierCurveTo(1.0, .24, 1.26, .6, 1.1, .9); c.lineTo(1.26, 1.1); c.bezierCurveTo(1.2, 1.2, .56, 1.2, .5, 1.1);
      c.bezierCurveTo(.4, .9, .48, .6, .6, .36); }, .075); if (ro(26)) gop(c, 'cocdui', C.son, v => { v.cham(.96, .58, .06); v.cham(1.04, .78, .045); v.cham(.84, .5, .035); }); });
    tho(c, tt, 0, .3, () => {
      hinh(c, C.sim, c => { c.moveTo(-.96, .2); c.lineTo(-1.03, .06); c.lineTo(-.93, -.08); c.lineTo(-.94, -.24); c.lineTo(-.8, -.32); c.lineTo(-.76, -.48); c.bezierCurveTo(-.5, -.78, -.2, -.8, 0, -.8);
        c.bezierCurveTo(.2, -.8, .5, -.78, .76, -.48); c.lineTo(.8, -.32); c.lineTo(.94, -.24); c.lineTo(.93, -.08); c.lineTo(1.03, .06); c.lineTo(.96, .2); c.bezierCurveTo(1.0, .86, .5, 1.12, 0, 1.12);
        c.bezierCurveTo(-.5, 1.12, -1.0, .86, -.96, .2); }, .085, () => { if (ro(24)) gop(c, 'coccham', C.son, v => { for (const s of [-1, 1]) for (const [x, y, r] of [[.84, .0, .055], [.88, .26, .05], [.74, -.26, .045], [.82, .5, .04]]) v.cham(s * x, y, r); }); });
    });
    bung(c, 0, .3, .66);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .3, .66); const t = tt.t || 0;
    c.save(); c.translate(0, .014 * S(t, 2.2, -1));
    hinh(c, C.sim, c => { c.moveTo(-.8, -.62); c.lineTo(-.86, -.8); c.lineTo(-.7, -.92); c.bezierCurveTo(-.5, -1.12, -.2, -1.1, 0, -1.1); c.bezierCurveTo(.2, -1.1, .5, -1.12, .7, -.92); c.lineTo(.86, -.8);
      c.lineTo(.8, -.62); c.bezierCurveTo(.66, -.44, .3, -.36, 0, -.36); c.bezierCurveTo(-.3, -.36, -.66, -.44, -.8, -.62); }, .08);
    khop(c, 0, -1.1, .025 * S(t, 2.2, .5), () => { // khăn xếp chữ nhân, hoảng thì nảy khỏi đầu
      hinh(c, C.cham, c => { c.moveTo(-.6, -.98); c.bezierCurveTo(-.68, -1.12, -.6, -1.3, -.44, -1.34); c.bezierCurveTo(-.24, -1.46, .24, -1.46, .44, -1.34); c.bezierCurveTo(.6, -1.3, .68, -1.12, .6, -.98);
        c.bezierCurveTo(.3, -1.1, -.3, -1.1, -.6, -.98); }, .07);
      if (ro(22)) gop(c, 'cockhan', C.hoe, v => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) v.thon(s * (.54 - .04 * i), -1.05 - .1 * i, s * .24, -1.2 - .09 * i, s * -.02, -1.3 - .05 * i, .05); });
    }, 0, -.16 * (tt.so || 0));
    if (ro(26)) gop(c, 'cocdau', C.son, v => { v.cham(-.66, -.76, .04); v.cham(.66, -.74, .05); v.cham(.0, -.98, .045, .035); });
    for (const s of [-1, 1]) mat(c, s * .36, -.9, .185, tt.nx, tt.ny, tt.nham, { sup: .3, mi: C.sen, trong: C.hoe });
    if (!(tt.so > .3) && ro(18)) for (const s of [-1, 1]) thon(c, s * .1, -.94, s * .3, -1.1, s * .62, -1.1, .11); // lông mày cau
    maPhong(c, tt, C.sim, [[-.62, -.58, .28], [.62, -.58, .28]]);
    const m = tt.mo || 0; if (m > .05) { mieng(c, 0, -.7, .5, tt, { cao: .85, no: .15 }); } else mieng(c, 0, -.6, .5, tt, { cong: -.26, day: .06 });
    c.save(); c.translate(0, .16 * m); hinh(c, C.hoe, tron(0, -.6, .13), .05); if (ro(24)) gop(c, 'cocxu', C.than, v => v.duong(p => p.rect(-.04, -.64, .08, .08))); c.restore();
    for (const s of [-1, 1]) khop(c, s * .3, -.62, s * .08 * S(t, 2.4), () => thon(c, s * .22, -.64, s * .6, -.66, s * .74, -.34, .05)); // ria thầy đồ
    c.restore();
  },
};

// ====================================================================================================================
// CÁ CỜ (vật chủ đầu tiên): vây lưng đúng là lá cờ hội ngũ sắc, viền răng cưa, bay phấp phới.
const caco = {
  bung: [.1, .22, .68], mieng: [-.96, .04, .24],
  ve(c, tt) {
    const t = tt.t || 0;
    khop(c, .84, .2, .12 * S(t, 3), () => { // đuôi hai dải phướn
      hinh(c, C.son, c => { c.moveTo(.8, -.12); c.bezierCurveTo(1.0, -.3, 1.18, -.34, 1.46, -.2); c.bezierCurveTo(1.26, -.12, 1.2, .02, 1.12, .2); c.bezierCurveTo(1.22, .38, 1.3, .6, 1.52, .72);
        c.bezierCurveTo(1.22, .84, .98, .7, .8, .48); }, .075);
      if (ro(24)) gop(c, 'cacoduoi', C.hoe, v => { v.thon(.92, .02, 1.08, -.14, 1.3, -.2, .06); v.thon(.92, .34, 1.08, .56, 1.32, .7, .06); v.thon(.92, .16, 1.02, .18, 1.08, .2, .06); });
    });
    khop(c, .1, -.7, .05 * S(t, 2.7), () => { // cờ hội
      c.save(); c.translate(.1, -.7); c.transform(1, 0, .06 * S(t, 2.7, 1), 1, 0, 0); c.translate(-.1, .7);
      hinh(c, C.go, c => { c.moveTo(-.44, -.6); c.lineTo(-.5, -.82); c.lineTo(-.36, -.92); c.lineTo(-.46, -1.08); c.lineTo(-.3, -1.16); c.lineTo(-.36, -1.36); c.lineTo(-.12, -1.3); c.lineTo(.02, -1.44);
        c.lineTo(.18, -1.32); c.lineTo(.36, -1.44); c.lineTo(.48, -1.3); c.lineTo(.7, -1.36); c.lineTo(.74, -1.16); c.lineTo(.92, -1.08); c.lineTo(.82, -.92); c.lineTo(.96, -.78); c.lineTo(.86, -.46); }, .065);
      hinh(c, C.hoe, c => { c.moveTo(-.3, -.6); c.lineTo(-.26, -1.2); c.lineTo(.66, -1.2); c.lineTo(.74, -.6); }, .045); hinh(c, C.son, c => { c.moveTo(-.14, -.6); c.lineTo(-.1, -1.06); c.lineTo(.5, -1.06); c.lineTo(.56, -.6); }, .045);
      c.restore();
    });
    khop(c, .0, .94, .12 * S(t, 3, 1), () => hinh(c, C.son, c => { c.moveTo(-.3, .86); c.bezierCurveTo(-.36, 1.12, -.16, 1.24, -.02, 1.3); c.bezierCurveTo(-.0, 1.16, .2, 1.14, .5, 1.22);
      c.bezierCurveTo(.44, 1.06, .42, .98, .44, .84); }, .06));
    tho(c, tt, .1, .22, () => {
      hinh(c, C.cham, c => { c.moveTo(-1.08, .06); c.bezierCurveTo(-1.02, -.5, -.6, -.86, .04, -.86); c.bezierCurveTo(.66, -.86, 1.06, -.44, 1.06, .14); c.bezierCurveTo(1.06, .7, .62, 1.05, .06, 1.05);
        c.bezierCurveTo(-.54, 1.05, -1.02, .7, -1.08, .06); }, .085, () => { gop(c, 'cacosoc', C.son, v => { for (const [a, w] of [[-1.98, .13], [-1.6, .15], [-1.2, .15], [-.8, .13], [-.42, .1], [.02, .08], [.45, .1], [.86, .12], [1.28, .13], [1.7, .13], [2.1, .12]]) v.thon(.09 + Math.cos(a) * .74, .19 + Math.sin(a) * .74, .06 + Math.cos(a + .08) * .88, .13 + Math.sin(a + .08) * .86, .04 + Math.cos(a) * 1.02, .1 + Math.sin(a) * .98, w); }); });
      if (ro(24)) gop(c, 'cacomang', C.hoe, v => v.thon(-.5, -.5, -.76, -.2, -.66, .16, .07));
    });
    bung(c, .1, .22, .68);
    mat(c, -.88, -.36, .15, tt.nx, tt.ny, tt.nham, { mi: C.go }); mat(c, -.54, -.44, .215, tt.nx, tt.ny, tt.nham, { mi: C.go });
    maPhong(c, tt, C.cham, [[-.74, .3, .3]]); moiCa(c, -.98, .1, .22, tt, C.sen, .2);
  },
};

// ====================================================================================================================
// CÚ MÈO (vật chủ đêm): ngủ một mắt, canh một mắt, lâu lâu đổi phiên. Lông khắc kiểu răng lược.
const cu = {
  bung: [0, .32, .64], mieng: [0, -.44, .16],
  ve(c, tt) {
    const t = tt.t || 0;
    guong(c, () => { hinh(c, C.hoe, c => { c.moveTo(.2, .98); c.lineTo(.16, 1.18); c.lineTo(.27, 1.12); c.lineTo(.34, 1.22); c.lineTo(.42, 1.12); c.lineTo(.54, 1.18); c.lineTo(.5, .96); }, .055); });
    guong(c, s => khop(c, .84, -.2, .05 * S(t, 2.2) - .35 * (tt.so || 0) - .15 * (tt.phong || 0), () => { // cánh khép hai bên
      hinh(c, C.nau, c => { c.moveTo(.66, -.4); c.bezierCurveTo(1.08, -.36, 1.24, .1, 1.18, .52); c.lineTo(1.08, .46); c.lineTo(1.06, .74); c.lineTo(.92, .66); c.lineTo(.84, .92); c.lineTo(.6, .7); }, .07);
      if (ro(26)) gop(c, 'cucanh', C.hoe, v => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - (i > 1); j++) v.thon(.92 + .08 * j, -.16 + .22 * i + .06 * j, .98 + .08 * j, -.04 + .22 * i + .06 * j, .96 + .07 * j, .06 + .22 * i + .06 * j, .055); });
    }));
    tho(c, tt, 0, .32, () => {
      hinh(c, C.dat, c => { c.moveTo(-.94, .3); c.bezierCurveTo(-.98, -.4, -.6, -.8, 0, -.8); c.bezierCurveTo(.6, -.8, .98, -.4, .94, .3); c.bezierCurveTo(.92, .84, .5, 1.12, 0, 1.12);
        c.bezierCurveTo(-.5, 1.12, -.92, .84, -.94, .3); }, .085, () => { if (ro(24)) gop(c, 'culong', C.nau, v => { v.luoc(0, .32, .75, .1, 3.04, 21, .1, .06, .06); }); });
    });
    bung(c, 0, .32, .64);
  },
  truoc(c, tt) {
    bungTruoc(c, 0, .32, .64); const t = tt.t || 0;
    khop(c, 0, -.5, .05 * S(t, 1.1), () => {
      hinh(c, C.nau, c => { c.moveTo(-.86, -.66); c.bezierCurveTo(-.9, -.9, -.84, -1.14, -.94, -1.42); c.bezierCurveTo(-.66, -1.34, -.5, -1.2, -.3, -1.14); c.bezierCurveTo(-.1, -1.18, .1, -1.18, .3, -1.14);
        c.bezierCurveTo(.5, -1.2, .66, -1.34, .94, -1.42); c.bezierCurveTo(.84, -1.14, .9, -.9, .86, -.66); c.bezierCurveTo(.8, -.4, .42, -.3, 0, -.28); c.bezierCurveTo(-.42, -.3, -.8, -.4, -.86, -.66); }, .085);
      if (ro(24)) gop(c, 'cutran', C.hoe, v => { v.thon(-.76, -1.24, -.6, -1.14, -.5, -1.06, .06); v.thon(.76, -1.24, .6, -1.14, .5, -1.06, .06); v.thon(0, -1.1, -.03, -1.0, 0, -.9, .06);
        v.thon(-.12, -1.08, -.12, -1.0, -.08, -.94, .045); v.thon(.12, -1.08, .12, -1.0, .08, -.94, .045); });
      guong(c, () => hinh(c, C.giay, tron(.4, -.72, .4), .06));
      if (ro(24)) gop(c, 'cumat', C.dat, v => { for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832;
        v.thon(s * .4 + Math.cos(a) * .29, -.72 + Math.sin(a) * .29, s * .4 + Math.cos(a) * .32, -.72 + Math.sin(a) * .32, s * .4 + Math.cos(a) * .36, -.72 + Math.sin(a) * .36, .035); } });
      const phien = S(t, .7) > 0 ? 1 : -1; // mắt nào đang ngủ
      for (const s of [-1, 1]) mat(c, s * .4, -.72, .26, tt.nx, tt.ny, tt.nham, { trong: C.hoe, mi: C.dat, sup: s === phien ? .55 : 0 });
      maPhong(c, tt, C.dat, [[-.52, -.34, .22], [.52, -.34, .22]]);
      const m = tt.mo || 0; if (m > .05) mieng(c, 0, -.46, .2 + .12 * m, tt, { cao: 1.1 });
      hinh(c, C.hoe, c => { c.moveTo(-.13, -.6); c.bezierCurveTo(-.06, -.68, .06, -.68, .13, -.6); c.lineTo(0, -.34); c.closePath(); }, .055);
    });
  },
};

export const CON = { tep, tepno, nong, kien, dom, muoi, trung, duoitl, caro, soi, cua, oc, tl, noc, ech, chuot, chep, enh, coc, caco, cu };
