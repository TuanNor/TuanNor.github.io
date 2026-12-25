// Danh sách hai studio bot, tấm ảnh cả bọn đứng thẳng, mở Ca trực đêm. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU } from '../../data/chu.js';
import { benhNhan, thay, net } from '../tranh.js';
import { BENH_NHAN } from '../../sim/bosses/index.js';
export default f => {
  const C = CHU.ds, anh = h('div.anhchung', h('div.dan', ...BENH_NHAN.map(b => h('i.lanh', svg(benhNhan(b.id))))), h('i.thaygiua', svg(`<svg viewBox="-26 -106 56 112" aria-hidden="true"><g stroke="${net.M}" stroke-linejoin="round" stroke-linecap="round" fill="none">${thay('dung')}</g></svg>`)));
  const bang = h('div.bangten', { 'data-cuon': '' }, h('h2', 'RẮC!'), h('p.nho', CHU.ten), C.doi.map(d => h('section', h('h3', d.ten, h('span', d.biet)), d.viec.map(([a, b]) => h('p', h('span', a), h('b', b))))), C.het.map(s => h('p.cuoi', s)), h('div.cuoinut', h('h3', C.mo), nut('.cao.to', C.demo, () => { f.trucDem = true; f.toi('trucdem'); }), nut('.nhan', C.tua, () => f.toi('tua'))));
  let raf = 0, cu = 0, y = 0, tuTroi = true; const thoi = () => { tuTroi = false; }, vong = now => { if (!tuTroi) return; raf = requestAnimationFrame(vong); const dt = Math.min(0.05, (now - (cu || now)) / 1000); cu = now; y += dt * 34; bang.scrollTop = Math.max(0, y - 60); };
  for (const s of ['wheel', 'pointerdown', 'touchstart', 'keydown']) bang.addEventListener(s, thoi, { passive: true });
  return { el: h('div.danhsach', h('figure', anh, h('figcaption', C.anh)), bang), lui: () => f.toi('tua'), vao: () => { raf = requestAnimationFrame(vong); }, ra: () => { tuTroi = false; cancelAnimationFrame(raf); } };
};
