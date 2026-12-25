// Tạm dừng giữa ca. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU } from '../../data/chu.js';
import { TOA } from '../../sim/perks.js';
import { hinh } from '../hinh.js';
export default f => {
  const C = CHU.dung, toa = f.luu.d.toa.map(k => TOA.find(t => t.id === k)).filter(Boolean);
  return { el: h('div.tamdung', h('div.giay.hep', h('h2', C.ten), toa.length > 0 && h('div.toadung', toa.map(t => h('i', { title: t.ten + ': ' + t.mota }, svg(hinh(t.icon))))), nut('.cao.to', C.tiep, () => f.dongLop(), { 'data-chinh': '' }), nut('.nhan', C.lai, () => f.lamLaiPha()), nut('.nhan', C.caiDat, () => f.mo('caidat')), nut('.nhan', C.ve, () => f.veCho()))) };
};
