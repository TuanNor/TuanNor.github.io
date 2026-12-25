// Phiếu khám trước khi vào ca: bệnh nhân thật đứng thở bên cạnh, tờ phiếu viết tay kẹp phim X-quang, chọn bài thuốc mang theo. (Studio Xanh - giao diện giữ)
import { h, nut, svg, ngu } from '../dom.js';
import { CHU, DAN, loi } from '../../data/chu.js';
import { boss } from '../../sim/bosses/index.js';
import { BAI } from '../../sim/remedies.js';
import { TOA } from '../../sim/perks.js';
import { anhThe } from '../tranh.js';
import { hinh } from '../hinh.js';
import { Phim, khopTinh } from '../phim.js';

/** Tấm phim nhỏ vẽ một lần (không cử động). */
export function phimTinh(def, kieu, W, H) { const c = h('canvas.phimnho'), F = new Phim(def, khopTinh(def, kieu)), ti = Math.min(2, devicePixelRatio || 1) * 1.25; F.dat(W, H, ti); c.width = W * ti; c.height = H * ti; const g = c.getContext('2d'); g.scale(ti, ti); F.ve(g, { t: 1 }); return c; }

/** Bệnh nhân 3D đứng cạnh tờ giấy: màn ngang lệch trái, màn dọc lên trên. Xoay máy thì dời theo. Trả về hàm dọn dẹp. */
export function dungBen(f, id, khoi, el) {
  const dat = () => { const doc = innerWidth / innerHeight < 0.85; return { khoi, gan: doc ? 1.15 : 1.05, lechX: doc ? 0 : -0.24, lechY: doc ? 0.3 : 0 }; }, xoay = () => { const s = f.app.stage; if (s.canh) { Object.assign(s.canh, dat()); s.resize(); } vuaGiay(el); };
  f.app.nen(id, { kieu: 'tho', ...dat() }); el.classList.add('cohinh'); addEventListener('resize', xoay); return () => removeEventListener('resize', xoay);
}
/** Giấy dài hơn chỗ trống thì gọn lại từng nấc (phim nhỏ đi, bớt dòng Loài, tên lên đầu phiếu, bỏ phim). Gọn hết cỡ mà vẫn dài thì hiện mũi tên báo còn chữ ở dưới. */
export function vuaGiay(el) {
  const g = el.firstChild, N = ['gon1', 'gon2', 'gon3', 'gon4'], du = () => g.scrollHeight > g.clientHeight + 2; g.classList.remove(...N, 'con'); for (const c of N) if (du()) g.classList.add(c); if (g.scrollHeight <= g.clientHeight + 9) return;
  g.classList.add('con'); g.onscroll = () => g.classList.toggle('con', g.scrollTop + g.clientHeight < g.scrollHeight - 6);
}

const ROT = { dang: 'Mạng chập chờn, đang tải lại…', thua: 'Mạng rớt, thử lại nha.', nut: 'Thử lại' };

export default (f, { id }) => {
  const d = boss(id), L = f.luu.d, C = CHU.phieu, dong = (a, b, lop = '') => h('p' + lop, h('span', a), h('b', b)), b7 = id === 'b7', khoi = b7 ? L.ket : !!L.sao[id];
  const mota = h('span.mota'), bai = h('div.bai'), veBai = () => { const b = BAI[L.dung] || BAI.giachoi; mota.replaceChildren(h('b', b.ten + '. '), b.mota || ''); bai.replaceChildren(...L.bai.filter(k => BAI[k]).map(k => nut('.lo' + (k === L.dung ? '.dang' : ''), svg(hinh(BAI[k].icon)), () => { f.tieng('chon'); L.dung = k; f.luu.ghi(); veBai(); vuaGiay(el); }, { ariaLabel: BAI[k].ten, title: BAI[k].ten }))); }; veBai();
  const toa = L.toa.map(k => TOA.find(t => t.id === k)).filter(Boolean), ve = () => { f.app.end(); f.toi('phongcho'); };
  // Mạng rớt lúc tải hình bệnh nhân: nói ra và ở lại phiếu; có mạng lại thì bấm là vào, khỏi tải lại trang. (Studio Xanh - kỹ sư thêm, phiếu X24)
  const baoRot = h('p', { role: 'status', style: 'display:none;flex:1 0 100%;box-sizing:border-box;margin:0;padding:6px 12px;border-radius:4px;background:var(--tim);color:#fff;font:700 16px/1.3 var(--thuong);text-align:center' }), rot = (chu, thua) => { baoRot.textContent = chu; baoRot.style.display = chu ? 'block' : 'none'; Object.assign(baoRot.parentNode.style, { flexWrap: chu ? 'wrap' : '', rowGap: chu ? '8px' : '' }); if (!nutVao.classList.contains('nap')) nutVao.textContent = thua ? ROT.nut : C.vao; vuaGiay(el); };
  const tai = khi => f.app.preload(id, (k, lan) => { khi?.(k); if (lan) rot(ROT.dang); }).then(() => { if (baoRot.textContent) rot(''); return true; }, () => { rot(ROT.thua, true); return false; });
  const vaoKham = async () => {
    if (nutVao.classList.contains('nap')) return; f.tieng('dau'); if (baoRot.textContent) rot(''); const cho = setTimeout(() => { nutVao.classList.add('nap'); nutVao.textContent = CHU.napCa; }, 160), duoc = await tai(k => nutVao.style.setProperty('--k', Math.round(k * 100) + '%'));
    clearTimeout(cho); nutVao.classList.remove('nap'); nutVao.textContent = duoc ? C.vao : ROT.nut; if (duoc && f.man?.el === el) f.vaoCa(id, { nut: nutVao });
  }, nutVao = nut('.cao.to', C.vao, vaoKham, { 'data-chinh': '' });
  const el = h('div.phieu.nua', h('div.giay', { 'data-cuon': '' }, h('header', h('div.anhthe' + (khoi ? '.lanh' : '.benh'), svg(anhThe(id, khoi))), h('div', h('small.pk', CHU.ten), h('small.tk', d.ten), h('h2', b7 ? 'Phiếu khám cuối' : `${C.ten} ${d.so}`))),
    dong(C.ho, d.ten, '.hoten'), dong(C.loai, d.loai, '.loai'), dong(C.benh, d.benh), dong(C.ganh, loi(d, 'ganh')), dong(C.ghi, DAN[id], '.dan'), phimTinh(d, khoi ? 'khoi' : 'dau', 330, 72),
    !b7 && h('div.mang', h('span', C.bai), bai, mota), !b7 && toa.length > 0 && h('div.toadung', h('span', C.toa), ...toa.map(t => h('i', { title: t.ten + ': ' + t.mota }, svg(hinh(t.icon))))),
    h('footer', baoRot, nutVao, nut('.nhan', C.sau, ve))));
  let don = null; return { el, lui: ve, ra: () => don?.(), async vao() { vuaGiay(el); document.fonts.ready.then(() => vuaGiay(el)); const [duoc] = await Promise.all([tai(), ngu(360)]); if (duoc && f.man?.el === el) don = dungBen(f, id, khoi, el); } };
};
