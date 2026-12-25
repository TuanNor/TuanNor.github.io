// THỰC ĐƠN: những con sẽ rơi xuống ở các bụng sau, xếp thành bậc thang cỡ 1–9 để nhìn một cái là thấy đang hở bậc nào.
import { chiSoThe } from '../core/luat.js';
import { LOAI } from '../data/loai.js';
import { tao, thay, moTo, nhan } from './dom.js';
import { hinhCon } from './hinh.js';
import { moTheLoai } from './the.js';

// gom các con giống hệt nhau: [{sp, the, cids:[…]}], bé trước to sau
function gomThe(the) {
  const g = {}; for (const t of Object.values(the)) { const k = [t.sp, t.co, t.hoi, t.chua].join(); (g[k] = g[k] || { sp: t.sp, the: t, cids: [] }).cids.push(t.cid); }
  return Object.values(g).sort((a, b) => chiSoThe(a.the).co - chiSoThe(b.the).co || a.sp.localeCompare(b.sp));
}
const chua = x => x >= 90 ? '∞' : x || 'không';
const dongSo = t => { const x = chiSoThe(t); return `cỡ ${x.co}, hơi ${x.hoi}, bụng chứa ${chua(x.chua)}`; };
const daSua = t => !!(t.co || t.hoi || t.chua);

// Trước và sau khi làm một việc bếp
export function truocSau(V, t) {
  if (V.lam === 'bo') return tao('span', null, 'Rời thực đơn, không rơi xuống nữa.');
  if (V.lam === 'chep') return tao('span', null, 'Thêm một con y hệt: ' + dongSo(t) + '.');
  const n = { ...t }; for (const k in V.doi) n[k] += V.doi[k];
  const a = chiSoThe(t), b = chiSoThe(n);
  return [['co', 'cỡ'], ['hoi', 'hơi'], ['chua', 'bụng chứa']].filter(([k]) => a[k] !== b[k]).map(([k, ten]) => tao('span', null, ten + ' ', tao('b.so', null, a[k]), ' → ', tao('b.so.moi', null, b[k])));
}

// tt = {tieuDe, loi, meo (câu Tép mách lần đầu), hop(cid) → {ok, lyDo}, chon(cid), xacNhan(nhóm) → phần tử xem trước}. Không có chon thì chỉ để xem.
export function moThucDon(c, { chon, tieuDe = 'Thực đơn của bạn', loi, meo, hop, xacNhan } = {}) {
  const than = tao('div.thang'), chan = chon ? tao('div.chon-chan', null, tao('p.phu', null, 'Chạm vào một con để xem trước.')) : null, coCo = {};
  for (const g of gomThe(c.the)) { const k = chiSoThe(g.the).co; (coCo[k] = coCo[k] || []).push(g); }
  const lon = Math.max(...Object.keys(coCo).map(Number));
  const o = g => {
    const duoc = !hop || hop(g.cids[0]).ok;
    const bam = () => {
      if (!chon) { moTheLoai(g.sp, g.the); return; }
      if (!duoc) { nhan(hop(g.cids[0]).lyDo, { lac: true }); return; }
      than.querySelectorAll('.dangchon').forEach(x => x.classList.remove('dangchon')); n.classList.add('dangchon');
      thay(chan, xacNhan(g), tao('button.nut.khoi.be', { bam: () => { to.dong(); chon(g.cids[0]); } }, 'Làm luôn'));
    };
    const n = tao('button.oc' + (duoc ? '' : '.mo'), { title: LOAI[g.sp].ten + ': ' + dongSo(g.the), bam }, hinhCon(g.sp, 54), g.cids.length > 1 ? tao('b.so.dem', null, '×' + g.cids.length) : null, tao('small', null, LOAI[g.sp].ten), daSua(g.the) ? tao('i.sua', { title: 'Đã chỉnh ở bếp' }, 'đã sửa') : null);
    return n;
  };
  for (let k = 1; k <= Math.max(6, lon); k++) than.append(tao('div.bacthang' + (coCo[k] ? '' : '.ho'), null, tao('b.so', null, k), tao('div.hangcon', null, coCo[k] ? coCo[k].map(o) : tao('span.phu', null, k < lon ? 'hở bậc này, chưa có con nào' : 'chưa có con nào'))));
  const to = moTo({ lop: 'rong', tieuDe, than: [loi && tao('p.phu', null, loi), meo && tao('p.loitep', null, 'Tép: ' + meo), than], chan });
  return to;
}
