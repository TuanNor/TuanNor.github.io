// ĐUÔI CỦA NHÓM A: thứ thò ra từ cổ họng để người chơi nắm mà giật. Treo từ (0,0) xuống khoảng (0,1.6).
// Mỗi loài phải nhận ra được chỉ bằng hình bóng, nên con nào không có đuôi đẹp thì thò chân, càng, vòi, mắt.
import { C, to, net, hinh, thon, tron, bau, mat, ong, gop, lung, vienLung, khoang, ro } from './kit.js';
import { cangCua } from './con_a.js';

const S = (t, nhanh = 1, lech = 0) => Math.sin((t || 0) * nhanh + lech);
// đu đưa quanh một khớp
function du(c, x, y, q, f) { c.save(); c.translate(x, y); c.rotate(q); c.translate(-x, -y); f(); c.restore(); }

// Đuôi Chuột: dây dài mảnh, đốt khoanh, chót cong. VOI DÙNG LẠI Y HỆT ("đầu voi đuôi chuột"), nên sửa ở đây là sửa cả hai.
export function duoiChuot(c, tt) {
  const t = tt.t || 0;
  lung(0, -.12, 1.57, 2.05, s => .5 * Math.sin(s * 5.2 - .5) + .16 * s * Math.sin(t * 2.4 - s * 4) - (s > .72 ? (s - .72) * 9.5 : 0), s => .135 * (1 - s) ** .85 + .032);
  to(c, C.sen, vienLung, .03, .02); if (ro(24)) for (let i = 2; i < 23; i += 2) khoang(c, i, .04, C.nau);
  net(c, vienLung, .06);
}

export const DUOI = {
  chuot: duoiChuot,
  // Nòng Nọc: sống thịt thuôn giữa hai vây mềm mép lượn sóng, quẫy nhanh
  nong(c, tt) {
    du(c, 0, 0, .1 * S(tt.t, 4.4), () => {
      hinh(c, C.go, c => { c.moveTo(-.1, -.12); c.bezierCurveTo(-.3, -.04, -.5, .14, -.42, .32); c.bezierCurveTo(-.36, .44, -.24, .44, -.26, .56); c.bezierCurveTo(-.3, .7, -.48, .74, -.4, .92);
        c.bezierCurveTo(-.32, 1.04, -.18, 1.02, -.18, 1.16); c.bezierCurveTo(-.2, 1.36, -.12, 1.5, .1, 1.64); c.bezierCurveTo(.22, 1.5, .3, 1.36, .24, 1.22); c.bezierCurveTo(.2, 1.08, .34, 1.04, .38, .9);
        c.bezierCurveTo(.42, .74, .26, .7, .28, .54); c.bezierCurveTo(.3, .42, .46, .4, .44, .22); c.bezierCurveTo(.42, .06, .28, -.04, .1, -.12); }, .07);
      hinh(c, C.cham, c => { c.moveTo(-.17, -.12); c.bezierCurveTo(-.2, .4, -.1, .9, .07, 1.34); c.bezierCurveTo(.14, .9, .2, .4, .17, -.12); }, .055);
      if (ro(26)) gop(c, 'dnong', C.cham, v => { for (const [x, y, l] of [[-.2, .1, -1], [-.19, .24, -1], [-.17, .66, -1], [-.15, .8, -1], [.2, .06, 1], [.2, .2, 1], [.18, .64, 1], [.16, .8, 1]]) v.thon(x, y, x + l * .1, y + .04, x + l * .17, y + .13, .045); });
    });
  },
  // Kiến: hai cẳng khuỳnh khuỳnh vẫn ôm chặt hạt thóc
  kien(c, tt) {
    const q = .05 * S(tt.t, 2.6);
    du(c, 0, 0, q, () => {
      ong(c, C.son, c => { c.moveTo(-.12, -.12); c.lineTo(-.46, .5); c.lineTo(-.2, 1.08); c.lineTo(-.3, 1.22); }, .11, .055);
        ong(c, C.son, c => { c.moveTo(.12, -.12); c.lineTo(.46, .42); c.lineTo(.24, 1.04); c.lineTo(.34, 1.18); }, .11, .055);
      du(c, 0, 1.2, .1 * S(tt.t, 5), () => { hinh(c, C.hoe, c => { c.moveTo(-.46, 1.34); c.bezierCurveTo(-.3, 1.12, .2, 1.08, .5, 1.24); c.bezierCurveTo(.34, 1.5, -.22, 1.58, -.46, 1.34); }, .06);
        if (ro(24)) gop(c, 'dkien', C.dat, v => { v.thon(-.34, 1.34, 0, 1.2, .36, 1.25, .045); v.thon(-.26, 1.42, 0, 1.36, .3, 1.35, .045); }); });
    });
  },
  // Đom Đóm: cái đèn lồng treo dây, có tua và tia sáng
  dom(c, tt) {
    du(c, 0, 0, .07 * S(tt.t, 2.1), () => {
      net(c, c => { c.moveTo(0, -.12); c.lineTo(0, .4); }, .07);
      if (ro(20)) { const k = 1 + .05 * S(tt.t, 5); c.save(); c.translate(0, .82); c.scale(k, k);
        gop(c, 'dtia', C.dat, v => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832 + .26; if (Math.abs(Math.sin(a)) > .9) continue; const r = .56, d = i % 2 ? .1 : .18;
        v.thon(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * (r + d / 2), Math.sin(a) * (r + d / 2), Math.cos(a) * (r + d), Math.sin(a) * (r + d), .06); } }); c.restore(); }
      du(c, 0, 1.22, .16 * S(tt.t, 2.1, -.8), () => gop(c, 'dtua', C.son, v => { for (let i = -2; i <= 2; i++) v.thon(i * .035, 1.2, i * .06, 1.42, i * .085, 1.62, .06); }));
      hinh(c, C.den, c => { c.moveTo(-.2, .44); c.lineTo(.2, .44); c.bezierCurveTo(.58, .58, .58, 1.06, .2, 1.2); c.lineTo(-.2, 1.2); c.bezierCurveTo(-.58, 1.06, -.58, .58, -.2, .44); }, .07);
      gop(c, 'dnan', C.dat, v => { v.thon(-.42, .68, 0, .62, .42, .68, .05); v.thon(-.48, .84, 0, .84, .48, .84, .05); v.thon(-.42, 1.0, 0, 1.06, .42, 1.0, .05); });
      hinh(c, C.son, bau(0, .42, .24, .07), .05); hinh(c, C.son, bau(0, 1.2, .22, .065), .05);
    });
  },
  // Muỗi: cái vòi cần trúc thẳng đuột, hai râu lông chim
  muoi(c, tt) {
    du(c, 0, 0, .04 * S(tt.t, 3.4), () => {
      for (const s of [-1, 1]) du(c, s * .06, .02, s * .08 * S(tt.t, 5, s), () => gop(c, 'dmuoi' + s, C.than, v => { v.thon(s * .06, -.06, s * .34, .06, s * .56, .46, .06);
        for (let i = 1; i < 7; i++) { const t = i / 7, u = 1 - t, x = s * (u * u * .06 + 2 * u * t * .34 + t * t * .56), y = u * u * -.06 + 2 * u * t * .06 + t * t * .46;
        v.thon(x, y, x + s * .08, y - .06, x + s * .17, y - .05, .04); v.thon(x, y, x - s * .01, y + .1, x - s * .06, y + .17, .04); } }));
      hinh(c, C.hoe, c => { c.moveTo(-.085, -.12); c.lineTo(-.075, 1.1); c.lineTo(-.02, 1.6); c.lineTo(.02, 1.6); c.lineTo(.075, 1.1); c.lineTo(.085, -.12); }, .05);
      gop(c, 'dmuoidot', C.than, v => { for (let i = 0; i < 4; i++) v.thon(-.12, .26 + .3 * i, 0, .3 + .3 * i, .12, .26 + .3 * i, .06); });
    });
  },
  // Cá Rô: đuôi quạt rách te tua, gai nhọn
  caro(c, tt) {
    du(c, 0, 0, .06 * S(tt.t, 2.6), () => {
      du(c, 0, .52, .12 * S(tt.t, 2.6, -.8), () => { hinh(c, C.hoe, c => { c.moveTo(-.13, .46); c.bezierCurveTo(-.4, .74, -.6, 1.0, -.66, 1.34); c.lineTo(-.42, 1.26); c.lineTo(-.34, 1.56);
        c.lineTo(-.13, 1.36); c.lineTo(.02, 1.64); c.lineTo(.15, 1.36); c.lineTo(.36, 1.54); c.lineTo(.42, 1.24); c.lineTo(.66, 1.3); c.bezierCurveTo(.58, .98, .4, .72, .13, .46); }, .07);
        if (ro(24)) gop(c, 'dcaro', C.dat, v => { for (let i = -2; i <= 2; i++) v.thon(i * .05, .62, i * .13, .9, i * .2, 1.2, .055); }); });
      hinh(c, C.go, c => { c.moveTo(-.34, -.12); c.bezierCurveTo(-.3, .2, -.18, .4, -.15, .58); c.bezierCurveTo(-.06, .66, .06, .66, .15, .58); c.bezierCurveTo(.18, .4, .3, .2, .34, -.12); }, .07);
      if (ro(26)) gop(c, 'dcarovay', C.cham, v => { for (const [x, y] of [[-.1, .1], [.12, .1], [0, .24], [-.08, .38], [.09, .38]]) v.thon(x - .08, y - .04, x, y + .1, x + .08, y - .04, .035); });
    });
  },
  // Cua: thò một cái càng, thỉnh thoảng kẹp vu vơ
  cua(c, tt) {
    const k = Math.max(0, S(tt.t, 2.4)); du(c, 0, 0, .06 * S(tt.t, 1.9), () => {
      ong(c, C.son, c => { c.moveTo(.04, -.12); c.lineTo(-.12, .3); c.lineTo(.02, .58); }, .2, .06);
      c.save(); c.translate(.02, .74); c.rotate(Math.PI + .1); c.scale(1.12, 1.12); cangCua(c, .15 + .6 * k * k); c.restore();
      hinh(c, C.son, tron(.02, .6, .15), .06);
    });
  },
  // Ốc Sên: hai con mắt thò xuống ngó người chơi, chớp lệch nhau
  oc(c, tt) {
    const cho = (x0, x1, x, y, r, p) => du(c, x0, 0, .1 * S(tt.t, 1.7, p), () => { ong(c, C.giay, c => { c.moveTo(x0, -.12); c.bezierCurveTo(x0 + x1, y * .35, x0 - x1 * .4, y * .7, x, y); }, .15, .055);
      hinh(c, C.giay, tron(x, y, r * 1.18), .06); mat(c, x, y + .02, r * .82, tt.nx || .5 * S(tt.t, .8, p), tt.ny === undefined ? .3 : tt.ny, ((tt.t || 0) * .45 + p) % 1 > .94 ? 1 : tt.nham, { mi: C.giay }); });
    cho(.16, .16, .32, .86, .23, 1.3); cho(-.12, -.2, -.24, 1.32, .27, 0);
  },
  // Thằn Lằn: ngoằn ngoèo ba khúc, tự quằn quại dù chưa ai đụng vào; vạch chấm chấm là chỗ sắp đứt
  tl(c, tt) {
    const t = tt.t || 0;
    lung(0, -.12, 1.57, 2.12, s => .98 * Math.min(1, s * 3.2) * Math.sin(s * 11.5 - t * 3.2 + 2.2), s => .23 * (1 - s) ** 1.15 + .03);
    to(c, C.diep, vienLung, 0, 0); to(c, C.ma, vienLung, .04, .03); for (let i = 6; i < 31; i += 3) khoang(c, i, .1 - .0022 * i, C.go);
    net(c, vienLung, .07);
    if (ro(22)) gop(c, 'dtlcat', C.than, v => { for (let i = 0; i < 5; i++) v.thon(-.22 + .09 * i, .02 + .012 * (i % 2), -.185 + .09 * i, .03, -.155 + .09 * i, .02 + .012 * (i % 2), .045); });
  },
  // Thằn Lằn sau khi đứt đuôi: mông băng bó, hai chân sau thò ra khua khoắng
  tl_dut(c, tt) {
    for (const s of [-1, 1]) { c.save(); c.scale(s, 1); du(c, .24, .1, .1 * S(tt.t, 4, s * 1.4), () => { ong(c, C.ma, c => { c.moveTo(.2, -.12); c.lineTo(.5, .34); c.lineTo(.36, .82); }, .15, .055);
      for (let i = -1; i <= 1; i++) { const a = 1.6 + i * .62; net(c, c => { c.moveTo(.36, .82); c.lineTo(.36 + Math.cos(a) * .16, .84 + Math.sin(a) * .16); }, .09);
      hinh(c, C.hoe, tron(.36 + Math.cos(a) * .22, .84 + Math.sin(a) * .22, .078), .045); } }); c.restore(); }
    du(c, 0, 0, .1 * S(tt.t, 5.5), () => {
      hinh(c, C.ma, c => { c.moveTo(-.3, -.12); c.bezierCurveTo(-.32, .2, -.26, .4, -.22, .6); c.lineTo(.22, .6); c.bezierCurveTo(.26, .4, .32, .2, .3, -.12); }, .07);
        gop(c, 'dtldut', C.go, v => { v.thon(-.27, .14, 0, .24, .27, .12, .085); });
      hinh(c, C.diep, c => { c.moveTo(-.28, .4); c.lineTo(.27, .34); c.lineTo(.25, .7); c.bezierCurveTo(.14, .84, -.14, .84, -.25, .7); }, .06);
        gop(c, 'dtlbang', C.tro, v => { v.thon(-.24, .52, 0, .54, .25, .46, .035); v.thon(-.23, .64, 0, .68, .24, .58, .035); });
        hinh(c, C.son, c => { c.moveTo(.2, .44); c.lineTo(.42, .3); c.lineTo(.44, .46); c.lineTo(.26, .48); c.lineTo(.42, .62); c.lineTo(.3, .68); c.closePath(); }, .045);
    });
  },
  // Cá Nóc: cái mông tròn đầy gai kẹt ở cổ họng, đuôi bé tí ve vẩy
  noc(c, tt) {
    const k = 1 + .025 * S(tt.t, 2.4); du(c, 0, .62, .34 * S(tt.t, 9), () => { hinh(c, C.dat, c => { c.moveTo(-.09, .6); c.lineTo(-.3, 1.14); c.lineTo(-.1, 1.04); c.lineTo(0, 1.24); c.lineTo(.11, 1.04);
      c.lineTo(.3, 1.14); c.lineTo(.09, .6); }, .06); });
    c.save(); c.scale(k, k);
    hinh(c, C.hoe, c => { c.moveTo(-.6, -.1); for (let i = 0; i <= 8; i++) { const a = Math.PI - .1 - i * (Math.PI - .2) / 8, b = .13; c.lineTo(Math.cos(a + b) * .62, .04 + Math.sin(a + b) * .62);
      c.lineTo(Math.cos(a) * .88, .04 + Math.sin(a) * .86); c.lineTo(Math.cos(a - b) * .62, .04 + Math.sin(a - b) * .62); } c.lineTo(.6, -.1); }, .055);
    hinh(c, C.hoe, c => { c.moveTo(-.64, -.12); c.bezierCurveTo(-.7, .4, -.36, .7, 0, .7); c.bezierCurveTo(.36, .7, .7, .4, .64, -.12); }, .07);
    gop(c, 'dnoc', C.nau, v => { for (const [x, y, r] of [[-.34, .14, .07], [.3, .06, .055], [.02, .3, .065], [-.12, .02, .045], [.34, .34, .045], [-.26, .42, .04]]) v.cham(x, y, r); }); c.restore();
  },
  // Ếch: một cẳng dài gập gối, bàn chân màng xoè như cái quạt
  ech(c, tt) {
    du(c, 0, 0, .05 * S(tt.t, 2.2), () => {
      hinh(c, C.go, c => { c.moveTo(.36, .34); c.bezierCurveTo(.3, .6, .02, .74, -.14, 1.0); c.lineTo(.04, 1.08); c.bezierCurveTo(.22, .86, .56, .72, .6, .44); }, .065);
      hinh(c, C.go, c => { c.moveTo(-.22, -.12); c.bezierCurveTo(-.18, .24, .1, .5, .4, .58); c.bezierCurveTo(.6, .62, .7, .42, .56, .28); c.bezierCurveTo(.38, .16, .24, .06, .22, -.12); }, .07);
      du(c, -.06, 1.02, .1 * S(tt.t, 3.1), () => {
        hinh(c, C.ma, c => { c.moveTo(-.12, .94); c.lineTo(-.62, 1.36); c.bezierCurveTo(-.5, 1.4, -.42, 1.42, -.36, 1.5); c.lineTo(-.3, 1.62); c.bezierCurveTo(-.2, 1.5, -.08, 1.5, 0, 1.64);
          c.bezierCurveTo(.08, 1.5, .18, 1.48, .28, 1.58); c.bezierCurveTo(.3, 1.44, .36, 1.36, .5, 1.3); c.lineTo(.04, .98); }, .065);
        gop(c, 'dech', C.go, v => { v.thon(-.12, 1.02, -.34, 1.22, -.54, 1.35, .09); v.thon(-.08, 1.06, -.22, 1.32, -.29, 1.54, .09); v.thon(-.04, 1.06, 0, 1.3, .01, 1.56, .09);
          v.thon(0, 1.04, .16, 1.24, .26, 1.5, .09); v.thon(.02, 1.02, .24, 1.14, .42, 1.28, .09); });
      });
      if (ro(24)) gop(c, 'dechdui', C.cham, v => { v.cham(.06, .16, .05, .035, .6); v.cham(.24, .36, .045, .03, .6); });
    });
  },
  // Cá Chép: đuôi chẻ hai dải lụa đỏ viền vàng
  chep(c, tt) {
    du(c, 0, 0, .05 * S(tt.t, 2), () => {
      for (const s of [-1, 1]) { c.save(); c.scale(s, 1); du(c, .04, .56, .08 * S(tt.t, 2, -.9 + s * .5), () => {
        hinh(c, C.son, c => { c.moveTo(-.03, .52); c.bezierCurveTo(.34, .66, .66, 1.04, .6, 1.66); c.bezierCurveTo(.5, 1.42, .36, 1.32, .26, 1.3); c.bezierCurveTo(.12, 1.24, .02, 1.04, -.02, .84); }, .07);
        if (ro(22)) gop(c, 'dchep', C.hoe, v => { v.thon(.08, .72, .36, .9, .5, 1.32, .08); v.thon(.06, .84, .24, .98, .34, 1.18, .07); });
      }); c.restore(); }
      hinh(c, C.son, c => { c.moveTo(-.34, -.12); c.bezierCurveTo(-.3, .22, -.16, .42, -.14, .62); c.bezierCurveTo(-.06, .72, .06, .72, .14, .62); c.bezierCurveTo(.16, .42, .3, .22, .34, -.12); }, .07);
      if (ro(24)) gop(c, 'dchepvay', C.hoe, v => { for (const [x, y] of [[-.13, .08], [.13, .08], [0, .2], [-.1, .32], [.1, .32], [0, .44]]) v.thon(x - .1, y - .05, x, y + .12, x + .1, y - .05, .04); });
    });
  },
  // Ễnh Ương: cái mông tròn vo với hai cẳng ngắn cũn khua khoắng
  enh(c, tt) {
    for (const s of [-1, 1]) { c.save(); c.scale(s, 1); du(c, .3, .7, .22 * S(tt.t, 4.6, s * 1.57), () => { hinh(c, C.dat, c => { c.moveTo(.16, .66); c.lineTo(.2, 1.06);
      c.bezierCurveTo(.0, 1.12, .0, 1.32, .16, 1.3); c.bezierCurveTo(.2, 1.42, .38, 1.42, .42, 1.3); c.bezierCurveTo(.58, 1.36, .66, 1.16, .5, 1.08); c.lineTo(.46, .62); }, .065); }); c.restore(); }
    const k = 1 + .03 * S(tt.t, 2.4); c.save(); c.scale(k, 1);
    hinh(c, C.dat, c => { c.moveTo(-.6, -.12); c.bezierCurveTo(-.86, .5, -.5, .96, 0, .96); c.bezierCurveTo(.5, .96, .86, .5, .6, -.12); }, .075);
    gop(c, 'denh', C.nau, v => { for (const s of [-1, 1]) v.duong(p => { p.moveTo(s * .34, -.08); p.bezierCurveTo(s * .56, .3, s * .52, .6, s * .34, .8); p.bezierCurveTo(s * .4, .5, s * .38, .2, s * .2, -.08); p.closePath(); }); });
    c.restore();
  },
  // Cóc Tía: bàn chân sần sùi quắp chặt xâu tiền
  coc(c, tt) {
    du(c, 0, 0, .05 * S(tt.t, 1.9), () => {
      du(c, 0, .6, .13 * S(tt.t, 1.9, -.8), () => {
        net(c, c => { c.moveTo(0, .5); c.lineTo(0, 1.56); }, .06, C.son);
        for (const y of [1.44, 1.18, .92]) { hinh(c, C.hoe, tron(0, y, .185), .06); gop(c, 'dcocxu' + y, C.than, v => v.duong(p => p.rect(-.055, y - .055, .11, .11))); }
      });
      hinh(c, C.sim, c => { c.moveTo(-.26, -.12); c.lineTo(-.34, .06); c.lineTo(-.25, .16); c.lineTo(-.33, .34); c.bezierCurveTo(-.62, .4, -.66, .68, -.44, .68);
        c.bezierCurveTo(-.46, .84, -.22, .88, -.16, .72); c.bezierCurveTo(-.08, .86, .1, .86, .16, .72); c.bezierCurveTo(.24, .88, .48, .84, .44, .68); c.bezierCurveTo(.66, .66, .6, .4, .33, .34);
        c.lineTo(.26, .18); c.lineTo(.35, .08); c.lineTo(.26, -.12); }, .07);
      gop(c, 'dcoc', C.son, v => { for (const [x, y, r] of [[-.12, .06, .06], [.12, .16, .05], [-.06, .3, .045], [.2, .42, .05], [-.26, .5, .045], [.02, .54, .04]]) v.cham(x, y, r); });
    });
  },
};
