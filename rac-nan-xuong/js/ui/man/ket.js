// Màn kết. Nền tối, một cột sống đang gù từ từ thẳng dậy, hai câu chữ, im năm giây không nút bấm, rồi mới tới danh sách. (Studio Xanh - giao diện giữ)
import { h } from '../dom.js';
import { CHU } from '../../data/chu.js';
import { veDot, veSo, TAU } from '../phim.js';
const HIEN2 = 2.2, THANG = [2.7, 6.6], HET = HIEN2 + 5.4;      // câu hai hiện lúc nào, xương thẳng dần trong khoảng nào, khi nào sang danh sách
export default f => {
  const cv = h('canvas'), g = cv.getContext('2d'), a = h('p.c1', CHU.ket[0]), b = h('p.c2', CHU.ket[1]), el = h('div.ket', cv, h('div.cau', a, b)); let t = 0, cu = 0, raf = 0, W = 0, H = 0, ti = 1;
  function ve() {
    if (cv.clientWidth !== W || cv.clientHeight !== H) { W = cv.clientWidth; H = cv.clientHeight; ti = Math.min(2, devicePixelRatio || 1); cv.width = W * ti; cv.height = H * ti; }
    const u = Math.max(0, Math.min(1, (t - THANG[0]) / (THANG[1] - THANG[0]))), k = u * u * (3 - 2 * u), hien = Math.min(1, t / 1.4), n = 12, r = Math.min(H * 0.032, W * 0.09), buoc = r * 1.72, tho = Math.sin(t * 1.5) * 0.5; g.setTransform(ti, 0, 0, ti, 0, 0); g._ti = ti; g.clearRect(0, 0, W, H); g.globalAlpha = hien;
    let x = W / 2 - r * 2.6 * (1 - k), y = H * 0.93, ang = -Math.PI / 2; const P = [];
    for (let i = 0; i < n; i++) { const q = i / (n - 1), gu = (0.05 + 0.2 * q) * (1 - k) - 0.075 * k * Math.sin(q * TAU); ang += gu * (i > 2 ? 1 : 0.3); P.push([x, y, ang]); x += Math.cos(ang) * buoc; y += Math.sin(ang) * (buoc + tho * 0.05); }
    g.lineCap = 'round'; for (const m of [4.6, 3.6, 2.6]) { g.strokeStyle = 'rgba(120,205,228,.045)'; g.lineWidth = r * m; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.lineTo(x, y); g.stroke(); }
    P.forEach((p, i) => veDot(g, p[0], p[1], r, p[2], k > (i + 1) / (n + 1) ? 'khoi' : 'trang')); veSo(g, 'nguoi', x + Math.cos(ang) * r * 1.2, y + Math.sin(ang) * r * 1.2, r * 2.3, ang + Math.PI); g.globalAlpha = 1;
  }
  const vong = now => { raf = requestAnimationFrame(vong); t += Math.min(0.05, (now - (cu || now)) / 1000); cu = now; ve(); a.classList.toggle('hien', t > 0.7); b.classList.toggle('hien', t > HIEN2); if (t > HET) { cancelAnimationFrame(raf); f.toi('danhsach'); } };
  return { el, vao() { f.luu.d.ket = true; f.luu.ghi(); f.app.end(); raf = requestAnimationFrame(vong); }, ra: () => cancelAnimationFrame(raf) };
};
