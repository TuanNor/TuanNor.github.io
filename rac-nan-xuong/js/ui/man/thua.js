// Thua: phim chụp lưng thầy trật mười hai đốt, dính đòn nào nhiều nhất, một mẹo đúng đòn đó, chơi lại trong một chạm. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU, loi } from '../../data/chu.js';
import { KET } from '../../sim/bosses/index.js';
import { phimTinh } from './phieu.js';
import { HINH, TIM } from '../hinh.js';
export default (f, { w, lien }) => {
  const C = CHU.thua, by = Object.entries(w.stats.by).sort((a, b) => b[1] - a[1])[0], m = (loi(w.boss.def, 'meo') || {})[by?.[0]] || C.meoChung, W = Math.min(620, innerWidth * 0.86), H = Math.min(W / 4.2, innerHeight * (innerHeight < 520 ? 0.17 : 0.22));
  const el = h('div.thua', h('div.phimthay', phimTinh(KET, 'dau', H * 4.2, H)), h('h2', C.ten), h('div.hai', h('div.giaynho', by && h('p.dinh', C.dinh, h('b', by[0]), h('i', C.lan(by[1]))), h('p.viet', m)),
    h('div.cot', nut('.cao.to', C.lai, () => f.choiLai(), { 'data-chinh': '' }), h('div.giup', f.ca?.diff !== 'de' && nut('.nhan.phu.nhe', [h('span.timphu', svg(HINH.nhetay)), h('span', h('b', C.nhe), h('em', C.nheMota))], () => { f.doiKho('de'); f.choiLai(); }), lien >= 2 && !f.ca?.phu && nut('.nhan.phu', [h('span.timphu', svg(TIM), svg(TIM)), h('span', h('b', C.phu), h('em', C.phuMota))], () => f.choiLai({ phu: true }))), nut('.nutchu', CHU.veCho, () => f.veCho()))));
  return { el, vao: () => f.app.hud.el.classList.add('an') };
};
