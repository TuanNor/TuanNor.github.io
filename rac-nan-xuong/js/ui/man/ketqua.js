// Phiếu đánh giá khách để lại sau ca: đóng sao, câu viết tay, bảng điểm, dấu "Đã khỏi". (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU, nhanXet } from '../../data/chu.js';
import { boss } from '../../sim/bosses/index.js';
import { anhThe } from '../tranh.js';
import { dungBen, vuaGiay } from './phieu.js';

export default (f, { id, kq, kiLuc }) => {
  const d = boss(id), C = CHU.ketQua, hen = []; const sau = (s, g) => hen.push(setTimeout(g, s * 1000)), tiep = () => f.veCho(), qua = !!f.luu.no && !f.trucDem; let hien = false, don = null;
  const sao = Array.from({ length: 5 }, () => h('i', '★')), dong = kq.dong.map(x => h('p', h('span', x.ten), h('b', String(x.giaTri)), h('em', x.diem ? (x.diem > 0 ? '+' : '−') + Math.abs(Math.round(x.diem)) : ''))), diem = kq.tong ?? kq.da, tong = h('b', '0'), hang = h('div.hangso', h('small', kiLuc ? C.kiLuc : C.tong), tong, h('small', 'trên 100'), h('strong', kq.xepHang || ''));
  const el = h('div.ketqua.nua', h('div.giay', { 'data-cuon': '' }, h('header', h('div.anhthe.lanh', svg(anhThe(id))), h('div', h('small', C.ten), h('div.sao', { ariaLabel: `${kq.sao} trên 5 sao` }, sao))), h('p.viet', `“${nhanXet(d, kq.sao)}”`), h('p.ky', d.ten, h('span.mocdau', C.dau)), h('div.bang', dong), hang, h('footer', nut('.cao.to', qua ? C.qua : C.xong, tiep, { 'data-chinh': '' }))));
  return { el, lui: tiep, ra: () => { hen.forEach(clearTimeout); don?.(); }, phim: e => { if (hien || (e.code !== 'Space' && e.code !== 'Enter')) return; xongHet(); e.preventDefault(); return true; }, vao() {
    don = dungBen(f, id, true, el); vuaGiay(el);
    sao.forEach((s, i) => sau(0.45 + i * 0.17, () => { s.classList.add(i < kq.sao ? 'co' : 'rong'); if (i < kq.sao) f.tieng('sao', i + 1); })); dong.forEach((p, i) => sau(1.45 + i * 0.12, () => p.classList.add('co'))); const t0 = 1.5 + dong.length * 0.12; sau(t0, () => dem(diem)); sau(t0 + 0.75, () => { hien = true; el.classList.add('dadau'); f.tieng('dau'); });
  } };
  function dem(n) { hang.classList.add('co'); const t0 = performance.now(), b = () => { const k = Math.min(1, (performance.now() - t0) / 650); tong.textContent = String(Math.round(n * (1 - (1 - k) ** 3))); if (k < 1 && el.isConnected) requestAnimationFrame(b); }; b(); }
  function xongHet() { hien = true; hen.forEach(clearTimeout); sao.forEach((s, i) => s.classList.add(i < kq.sao ? 'co' : 'rong')); dong.forEach(p => p.classList.add('co')); hang.classList.add('co'); tong.textContent = String(diem); el.classList.add('dadau'); }
};
