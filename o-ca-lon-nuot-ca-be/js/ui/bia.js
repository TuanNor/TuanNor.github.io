// BÌA SỐNG: một tổ lồng nhau đang thở giữa trang; lâu lâu (hoặc bị chọc) thì ợ Tép ra, Tép vừa hét "Tự do!" đã rơi tọt lại vào mồm.
// Cả trò đùa của game gói trong tám giây. Hình tải sau chữ, nên bìa hiện được ngay kể cả khi hình chưa về.
import { $, tao, thay, icon } from './dom.js';

const N = (sp, ...kids) => ({ uid: ++N.u, sp, co: 0, hoi: 0, chua: 0, kids }); N.u = 9000;
const KHONG_TO = { khongTo: true };                      // tranh nền của Họa sĩ chừa giữa cho tổ sống
const kep = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, em = u => u * u * (3 - 2 * u);
const nay = u => { const v = u - 1; return 1 + 2.7 * v * v * v + 1.7 * v * v; };

export function taoBia(ng) {
  const el = $('#bia'), cv = $('#bia-ve'), nutE = $('#bia-nut'), gocE = $('#bia-goc');
  let V = null, veTo = null, viTriCon = null, tronCua = null, khung = 0, hien = true, t0 = 0, o = -9, hen = 6, troX = 0, troY = .3, ds = [], logoCo = '';
  const to = N('rong', N('voi', N('lon', N('ran', N('ech', N('caro'))))));       // Tép vẽ riêng để còn bay ra bay vào
  for (let n = to; n; n = n.kids[0]) ds.push(n);
  const tep = N('tep'); ds[ds.length - 1].kids.push(tep);
  const NHIP = .13, NO = ds.length * NHIP + .5, BAY = 1.35, HET = NO + BAY + .5;      // sóng phồng chạy từ trong ra ngoài, nín, nổ, Tép bay một vòng rồi rơi lại

  // ---------- hình ----------
  async function napHinh() {
    try { const [a, b] = await Promise.all([import('../view/ve/index.js'), import('../view/to.js')]); V = a; ({ veTo, viTriCon, tronCua } = b); } catch (e) { console.warn('bìa thiếu hình:', e); return; }
    el.classList.add('cohinh'); if (hien) chay();
  }
  function tuThe(n) {
    const i = ds.indexOf(n), T = (performance.now() - t0) / 1000, e = T - o, p = { t: T + n.uid, nx: troX, ny: troY, vui: .35, sx: 1, sy: 1 };
    const tho = Math.sin(T * 1.7 - i * .55) * .012; p.sx += tho; p.sy -= tho * .6; if ((T * .31 + i * .37) % 1 < .035) p.nham = 1;
    if (n === tep) { p.vui = -.4; p.nham = .45; p.an = e > NO && e < NO + BAY; return p; }
    if (e > 0 && e < HET) {
      const luot = (ds.length - 1 - i) * NHIP, a = kep((e - luot) / .22), b = Math.sin(Math.PI * a);
      p.sx += .1 * b; p.sy += .1 * b; if (e > luot && e < NO) p.phong = .4;
      if (i === 0) { const nin = kep((e - ds.length * NHIP) / .4); if (e < NO) { p.phong = nin; p.xanh = nin * .7; p.sx += .06 * nin; p.dx = Math.sin(T * 70) * .02 * nin; } else { p.mo = e < NO + BAY ? 1 : 1 - kep((e - NO - BAY) / .16); p.nham = e > NO + BAY ? 1 : 0; p.sy += .1 * Math.exp(-(e - NO) * 9); } }
    }
    return p;
  }
  function ve() {
    const W = el.clientWidth, H = el.clientHeight, k = Math.min(2, window.devicePixelRatio || 1); if (!W || !H) return;
    const w = Math.round(W * k), h = Math.round(H * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const c = cv.getContext('2d'), T = (performance.now() - t0) / 1000, e = T - o, vung = { x: 0, y: 0, w: W, h: H };
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); V.veBia(c, vung, T, KHONG_TO);
    const oTo = $('.bia-to').getBoundingClientRect(), t = tronCua(to.sp), R = Math.min(oTo.width, oTo.height) * .485, s = R / t.r, cx = oTo.left + oTo.width / 2, cy = oTo.top + oTo.height * .505, x0 = cx - t.x * s, y0 = cy - t.y * s;
    if (e > 0 && e < NO) { c.translate(Math.sin(T * 60) * 1.4 * kep(e / NO), 0); }
    c.save(); c.translate(x0, y0); c.scale(s, s); veTo(c, to, s, { t: T, tuThe }); c.restore();
    if (e >= NO && e < HET) veBay(c, e - NO, x0, y0, s, R);
    veLogo(T);
  }
  // Tép vọt khỏi mồm, lộn vòng, đứng khựng ở đỉnh, rồi rơi đúng lại chỗ cũ
  function veBay(c, e, x0, y0, s, R) {
    const m = V.MIENG[to.sp] || { x: 0, y: -.7 }, mx = x0 + m.x * s, my = y0 + m.y * s, u = kep(e / BAY), cao = Math.min(my - 24, R * 1.15), y = my - Math.sin(Math.PI * u) * cao, x = mx + Math.sin(u * Math.PI) * R * .28, z = R * .17;
    if (e < BAY) { c.save(); c.translate(x, y); c.rotate(em(u) * 12.566); c.scale(z, z); V.veCon(c, 'tep', { t: e, vui: u < .62 ? 1 : -.6, so: u > .62 ? 1 : 0, nx: 0, ny: u > .6 ? 1 : -1 }); V.veTruoc(c, 'tep', { t: e }); c.restore(); }
    const co = Math.min(R * .5, 96), chu = (txt, a, x, y, px, mau, q) => { if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(q); c.scale(a, a); c.font = `${px}px Lalezar`; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#231a16'; c.lineWidth = px * .2; c.strokeText(txt, 2, 3); c.strokeText(txt, 0, 0); c.fillStyle = mau; c.fillText(txt, 0, 0); c.restore(); };
    if (e < .8) chu('Ợ!', nay(kep(e / .18)) * (1 - kep((e - .6) / .2)), mx - R * .66, my - R * .1, co, '#fbf3e0', -.16);
    if (e > .42 && e < 1.05) chu('Tự do!', nay(kep((e - .42) / .16)) * (1 - kep((e - .92) / .12)), x + R * .12, y - z * 2, co * .42, '#fbf3e0', .05);
  }
  function veLogo() {
    const l = $('#bia-logo'); if (!l || !V.veLogo) return; const r = $('.logo').getBoundingClientRect(), n = Math.round(r.height * Math.min(2, window.devicePixelRatio || 1)); if (!n) return;
    const T = (performance.now() - t0) / 1000, khoa = n + '|' + Math.floor(T * 12); if (khoa === logoCo) return; logoCo = khoa;
    if (l.width !== n) { l.width = l.height = n; } l.hidden = false; const c = l.getContext('2d'); c.setTransform(n / 2, 0, 0, n / 2, n / 2, n / 2); c.clearRect(-1, -1, 2, 2); V.veLogo(c, T);
  }
  let truoc = 0;
  function vong(t) {
    khung = 0; if (!hien || document.hidden) return; khung = requestAnimationFrame(vong); if (t - truoc < 30) return; truoc = t;
    const T = (t - t0) / 1000; if (T - o > HET && T > hen) oMot();
    ve();
  }
  function oMot() { const T = (performance.now() - t0) / 1000; if (T - o < HET) return; o = T; hen = T + HET + 9 + Math.random() * 6; setTimeout(() => { if (hien) ng.am.phat('o_' + (2 + Math.floor(Math.random() * 3)), { to: .7 }); }, NO * 1000); }
  function chay() { if (!t0) t0 = performance.now(); if (!khung) khung = requestAnimationFrame(vong); }
  el.addEventListener('pointermove', e => { troX = kep(e.clientX / el.clientWidth * 2 - 1, -1, 1); troY = kep(e.clientY / el.clientHeight * 2 - 1, -1, 1); });
  $('.bia-to').addEventListener('click', () => { if (V) oMot(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && hien) chay(); });

  // ---------- nút ----------
  function veNut() {
    const S = ng.luu.so, c = ng.luu.chuyen, T = S.tay, nut = (chu, phu, mau, f, lop = '', them) => tao('button.nut' + lop, { mau, bam: () => { ng.am.phat('nut'); f(); }, ...them }, tao('span', null, chu), phu && tao('small', null, phu));
    const conDo = !!c, xongRoi = c && /thang|thua/.test(c.buoc), nhieuLuaChon = T.moTD.length > 1 || T.cay > 0, diMoi = () => nhieuLuaChon ? ng.chonChuyen() : ng.chuyenMoi({});
    thay(nutE,
      conDo ? nut(xongRoi ? 'Xem kết quả' : 'Đi tiếp', xongRoi ? 'chuyến vừa rồi' : ng.moTaChuyen(c), 'var(--sen)', () => ng.tiep(), '.khoi.lon') : nut('Đi một chuyến', null, 'var(--sen)', diMoi, '.khoi.lon'),
      tao('div.bia-hang', null,
        conDo && !xongRoi && nut('Đi một chuyến', 'làm lại từ đầu', 'var(--troi)', async () => { if (await ng.hoiBo()) diMoi(); }, '.phu-n'),
        nut('Thế Bụng', 'câu đố', 'var(--ma)', () => ng.manThe(), '.phu-n'),
        nut('Sổ Đuôi', 'gặp ' + Object.keys(S.loai).length + ' loài', 'var(--hoe)', () => ng.manSo(), '.phu-n'),
        nut('Không Đáy', T.khongDay ? 'đi mãi' : 'thắng để mở', 'var(--sim)', () => ng.khongDay(), '.phu-n' + (T.khongDay ? '' : '.mo'))));
    thay(gocE, tao('button.tron', { 'aria-label': 'Cài đặt', bam: () => { ng.am.phat('nut'); ng.manCaiDat(); } }, icon('caidat')));
  }
  napHinh();
  return { hien() { hien = true; veNut(); hen = (performance.now() - t0) / 1000 + 5; if (V) chay(); }, an() { hien = false; cancelAnimationFrame(khung); khung = 0; }, veNut, viTriCon: () => viTriCon };
}
