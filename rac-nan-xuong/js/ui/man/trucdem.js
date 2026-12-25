// Ca trực đêm: chọn lại ca bất kỳ, độ khó, rút một luật vui. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU, LUAT_VUI } from '../../data/chu.js';
import { BENH_NHAN } from '../../sim/bosses/index.js';
import { anhThe } from '../tranh.js';
export default f => {
  const C = CHU.truc, L = f.luu.d, rut = cu => { const ds = LUAT_VUI.filter(l => l !== cu); return ds[(Math.random() * ds.length) | 0]; }, o = f.demCu || (f.demCu = { id: 'b1', diff: f.app.caiDat.doKho, luat: rut() }), ve = () => { f.trucDem = false; f.toi('tua'); };
  const ai = BENH_NHAN.map(b => nut('.anhbn.lanh', [svg(anhThe(b.id)), h('b', b.ten), h('em', '★'.repeat(L.sao[b.id] || 0) || '·')], () => { o.id = b.id; f.tieng('chon'); dau(); })), kho = Object.entries(CHU.doKho).map(([k, t]) => nut('.nhan', t, () => { o.diff = k; f.tieng('chon'); dau(); })), luat = h('div.xam');
  const dau = () => { ai.forEach((e, i) => e.classList.toggle('dang', BENH_NHAN[i].id === o.id)); kho.forEach((e, i) => e.classList.toggle('dang', Object.keys(CHU.doKho)[i] === o.diff)); luat.replaceChildren(h('b', o.luat?.ten || C.khong), h('span', o.luat?.mota || C.khongMota)); };
  dau(); const el = h('div.trucdem', h('div.dencu', h('h2', C.ten)), h('div.haicot', h('div.dsbn', { role: 'group', ariaLabel: C.ai }, ai), h('div.cot', h('div.baonhieu', { role: 'group', ariaLabel: C.tay }, kho), h('small', C.luat), luat, h('div.baonhieu', nut('.nhan', C.lac, () => { o.luat = rut(o.luat); f.tieng('lat'); luat.classList.remove('lac'); void luat.offsetWidth; luat.classList.add('lac'); dau(); }), nut('.nhan', C.khong, () => { o.luat = null; f.tieng('chon'); dau(); })), nut('.cao.to', C.vao, e => f.vaoCa(o.id, { truc: true, diff: o.diff, them: o.luat ? [o.luat] : [], nut: e.currentTarget }), { 'data-chinh': '' }), nut('.nutchu', C.veTua || 'Màn tựa', ve))));
  return { el, lui: ve, vao: () => f.app.end() };
};
