// Hai mươi giây mở đầu: năm bức tranh, chạm để lật, bỏ qua được. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU } from '../../data/chu.js';
import { CANH } from '../canh.js';
const DAI = [4, 3.8, 4, 4.2, 4];
export default f => {
  let i = -1, hen = 0; const khung = h('div.khungtranh'), chu = h('p.loike'), xong = () => { clearTimeout(hen); f.luu.d.xemMo = true; f.luu.ghi(); f.toi('phongcho'); };
  const buoc = () => {
    clearTimeout(hen); if (++i >= CANH.length) return xong(); const cu = khung.lastChild, t = h('div.tranhke.t' + (i + 1), svg(CANH[i])); khung.append(t); if (cu) setTimeout(() => cu.remove(), 420);
    chu.textContent = CHU.moDau[i]; chu.className = 'loike' + (i === 3 ? ' nghi' : ''); void chu.offsetWidth; chu.classList.add('hien'); f.tieng('de', i); [...cham.children].forEach((c, k) => c.classList.toggle('roi', k <= i)); hen = setTimeout(buoc, DAI[i] * 1000);
  }, cham = h('div.cham5', CANH.map(() => h('i')));
  return { el: h('div.modau', { onclick: buoc }, khung, h('div.loi', chu, cham), nut('.nhan.boqua', CHU.boQua, e => { e.stopPropagation(); xong(); })), vao: buoc, ra: () => clearTimeout(hen), lui: xong, phim: e => { if (['Space', 'Enter', 'ArrowRight'].includes(e.code)) { e.preventDefault(); buoc(); } } };
};
