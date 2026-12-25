// Quà sau ca: khách biếu bài thuốc mới, rồi chọn một trong ba toa trên quầy. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU } from '../../data/chu.js';
import { BAI } from '../../sim/remedies.js';
import { hinh } from '../hinh.js';

const KIEU = { 'giữ ấm': 'k1', 'chuỗi': 'k2', 'Cục Đau': 'k3', 'tay chân': 'k4', 'bài thuốc': 'k5' };
export default f => {
  const L = f.luu.d, C = CHU.qua, bai = f.luu.no?.bai, quay = h('div.quay'), el = h('div.qua', h('div.ke'), quay), het = () => { f.app.end(); f.toi('phongcho'); }, tiep = () => { const n = f.luu.no; if (!n) het(); else if (n.bai) f.toi('qua'); else toa(); };
  /** Ba toa trên quầy. Không để sẵn con trỏ ở toa đầu: tay còn đập phím thì không chọn nhầm; phím mũi tên hoặc 1, 2, 3 để tới toa. */
  const toa = () => {
    const ds = f.bocToa(3); if (!ds.length) return het(); let chon = false; el.classList.remove('coBai'); const hop = ds.map((t, i) => { const b = nut('.hop.' + (KIEU[t.nhom] || 'k1'), [h('span.nap'), h('span.hinh', svg(hinh(t.icon))), h('b', t.ten), h('span.mota', t.mota), t.nhom && h('small', t.nhom)], e => { if (chon) return; if (!e.isTrusted && f.app.input.pad && document.activeElement !== b) return hop[0].focus();          // tay cầm: chưa chọn hộp nào thì A chỉ đưa tới hộp đầu
      chon = true; f.tieng('chon'); L.toa.push(t.id); f.luu.ghi(); b.classList.add('duoc'); setTimeout(tiep, 620); }); b.style.setProperty('--i', i); return b; });
    quay.replaceChildren(h('h2', C.toa), h('div.batoa', { tabIndex: -1, 'data-chinh': '' }, hop)); f.imT = performance.now() + 500; f.nhin(el);
  };
  if (bai) { const b = BAI[bai]; el.classList.add('coBai'); quay.append(h('h2', C.bai), h('div.bieu', svg(hinh(b.icon))), h('h3', b.ten), h('p', b.mota || ''), nut('.cao.to', C.nhan, () => { if (L.bai.includes(bai)) return; L.bai.push(bai); L.dung = bai; f.luu.ghi(); f.tieng('chon'); tiep(); }, { 'data-chinh': '' })); } else toa();
  return { el, vao: () => f.app.end(), phim: e => { const b = quay.querySelectorAll('.hop')[+/^(?:Digit|Numpad)([123])$/.exec(e.code)?.[1] - 1]; b?.focus(); return !!b; } };
};
