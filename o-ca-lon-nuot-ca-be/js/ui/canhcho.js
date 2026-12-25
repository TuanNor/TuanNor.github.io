// CẢNH TRÊN MẸT HÀNG: Tép đứng bờ này, Bà Ốc Sên ngồi sạp, cái mồm kế tiếp há sẵn ở mép kia, chờ rất lịch sự.
import { tao, thay } from './dom.js';
import { veTay } from './hinh.js';
import { veCanh, veCon, veTruoc, KHUNG, CON } from '../view/ve/index.js';

// Vật chủ kế tiếp sống ở đâu thì mẹt hàng bày ở đó
const CANH = { caco: 'song', ech: 'ao', ran: 'bui', cu: 'dem', bo: 'dongrom', sau: 'bensong', cavoi: 'bien', rong: 'may', ban: 'manhinh' };
const NHIP = 45;                                        // vẽ khoảng 20 hình một giây là đủ sống, chừa máy cho phần còn lại

export function taoCanhCho() {
  const cv = tao('canvas', { 'aria-hidden': 'true' }), ba = tao('div.bong-ba', { role: 'status' }), tep = tao('div.bong-ba.cuatep', { role: 'status' }), el = tao('div.cho-canh', null, cv, ba, tep);
  let ke = null, khung = 0, luc = 0, t0 = 0, hen = 0;
  function ve(t) {
    const W = el.clientWidth, H = el.clientHeight; if (!ke || !W || !H) return;
    const k = Math.min(2, window.devicePixelRatio || 1), w = Math.round(W * k), h = Math.round(H * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const c = cv.getContext('2d'), g = (t - t0) / 1000;
    c.setTransform(k, 0, 0, k, 0, 0); veCanh(c, CANH[ke.id] || 'song', { x: 0, y: 0, w: W, h: H }, g, {});
    // chân chạm đất: đặt theo đáy khung hình của từng loài
    const dat = (sp, x, dat_, cao, tt) => { const q = KHUNG[sp] || { t: -1.3, b: 1.1 }, px = cao / (q.b - q.t); c.save(); c.translate(x, dat_ - q.b * px); c.scale(px, px); veCon(c, sp, tt); veTruoc(c, sp, tt); c.restore(); };
    const sp = CON[ke.hinh] ? ke.hinh : null, tho = Math.sin(g * 2.1);
    if (sp) dat(sp, W - Math.min(W * .17, H * .5), H * 1.16 + tho * 3, H * 1.12, { t: g, mo: .72 + tho * .2, nx: -.9, ny: .15, vui: .5 });
    else { // cái mồm cuối cùng là người đang chơi: chỉ thấy một bàn tay khổng lồ thò vào, trỏ đúng Tép
      const z = Math.min(H, W * .8) / 78; c.save(); c.translate(W * .62 + Math.sin(g * 2.1) * 6, H * .6); c.rotate(-1.35 + tho * .05); c.scale(z, z); c.translate(-23, -8); veTay(c); c.restore();
    }
    dat('oc', W * .15, H * .97, H * .5, { t: g, nx: .6, ny: 0, vui: .7 });
    dat('tep', W * .42, H * .95 - Math.abs(Math.sin(g * 4.4)) * 4, H * .34, { t: g, nx: .9, ny: -.2 });
  }
  const vong = t => { khung = requestAnimationFrame(vong); if (t - luc > NHIP) { luc = t; ve(t); } };
  return {
    el, dat(k) { ke = k; requestAnimationFrame(t => ve(t)); },
    chay() { t0 = performance.now(); cancelAnimationFrame(khung); khung = requestAnimationFrame(vong); },
    dangNoi: () => tep.classList.contains('hien'),
    dung() { cancelAnimationFrame(khung); clearTimeout(hen); },
    // mỗi lúc một người nói: Bà Ốc Sên, hoặc Tép khi có mẹo gặp lần đầu
    noi(chu, laTep) { if (!chu) return; clearTimeout(hen); const b = laTep ? tep : ba; ba.classList.remove('hien'); tep.classList.remove('hien'); thay(b, chu); void b.offsetWidth; b.classList.add('hien'); hen = setTimeout(() => b.classList.remove('hien'), laTep ? 7000 : 5200); },
  };
}
