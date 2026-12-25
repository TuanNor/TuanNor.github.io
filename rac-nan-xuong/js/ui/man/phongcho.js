// Phòng chờ khám: sáu bệnh nhân ngồi ghế xếp hàng, chuyện vãn trong lúc đợi. Chữa hết sáu người thì thấy cái ghế trống thứ bảy. (Studio Xanh - giao diện giữ)
import { h, nut, svg } from '../dom.js';
import { CHU, TAN_GAU } from '../../data/chu.js';
import { BENH_NHAN, KET } from '../../sim/bosses/index.js';
import { benhNhan } from '../tranh.js';
import { HINH } from '../hinh.js';

const kim = (deg, dai, w) => `<line x1="50" y1="50" x2="50" y2="${50 - dai}" stroke="#1a1420" stroke-width="${w}" stroke-linecap="round" transform="rotate(${deg} 50 50)"/>`;
/** Đồng hồ treo tường chạy giờ thật của người chơi. */
const dongHo = () => { const d = new Date(), p = d.getMinutes(), g = d.getHours() % 12; return svg(`<svg class="dongho" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="#fff" stroke="#1a1420" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<line x1="50" y1="11" x2="50" y2="${i % 3 ? 15 : 20}" stroke="#1a1420" stroke-width="4" transform="rotate(${i * 30} 50 50)"/>`).join('')}${kim(g * 30 + p / 2, 22, 7)}${kim(p * 6, 33, 5)}<circle cx="50" cy="50" r="5" fill="#35206b"/></svg>`); };

export default f => {
  const L = f.luu.d, C = CHU.phongCho, xong = L.ca >= BENH_NHAN.length, ds = xong ? [...BENH_NHAN, KET] : BENH_NHAN; let hen = 0, truoc = -1;
  const khach = ds.map((b, i) => {
    const la7 = b.id === 'b7', khoi = i < L.ca || (la7 && L.ket), luot = i === L.ca && !khoi, sao = L.sao[b.id] || 0;
    return nut('.khach' + (khoi ? '.lanh' : '.benh') + (luot ? '.luot' : ''), [h('span.noi'), svg(benhNhan(b.id)), h('span.the', h('i', String(la7 && !khoi ? '?' : b.so)), h('b', la7 && !khoi ? C.ghe : b.ten), h('em', khoi ? '★'.repeat(sao) || C.daKhoi : luot ? C.toiLuot : C.doi))], e => { if (i > L.ca) { f.tieng('khoa'); return noi(i, C.khoa); } f.tieng('lat'); f.toi('phieu', { id: b.id }); }, luot || (la7 && khoi) ? { 'data-chinh': '' } : {});
  });
  /** Một người buột miệng nói một câu. */
  const noi = (i, chu) => { const e = khach[i]?.firstChild; if (!e) return; for (const k of khach) k.firstChild.classList.remove('hien'); e.textContent = chu; e.style.setProperty('--x', '0px'); void e.offsetWidth; const r = e.getBoundingClientRect(), lech = r.left < 8 ? 8 - r.left : r.right > innerWidth - 8 ? innerWidth - 8 - r.right : 0; e.style.setProperty('--x', lech + 'px'); e.classList.add('hien'); clearTimeout(hen); hen = setTimeout(() => { e.classList.remove('hien'); hen = setTimeout(vanChuyen, 1100); }, 3000); };
  const vanChuyen = () => { const thay = khach.map((k, i) => i).filter(i => { const r = khach[i].getBoundingClientRect(); return i !== truoc && (ds[i].id !== 'b7' || L.ket) && r.left > -r.width * 0.3 && r.right < innerWidth + r.width * 0.3; }), i = truoc < 0 && L.ca < 6 ? L.ca : thay[(Math.random() * thay.length) | 0]; if (i == null) { truoc = -1; hen = setTimeout(vanChuyen, 1500); return; } truoc = i; const v = TAN_GAU[ds[i].id][i < L.ca || ds[i].id === 'b7' ? 1 : 0]; noi(i, v[(Math.random() * v.length) | 0]); };
  const hang = h('div.hang', { 'data-cuon': '' }, khach), el = h('div.phongcho', h('div.tuong', dongHo(), h('div.bangchu', ...['RẮC', 'RỐP CỤP', 'CRẮC RỘP BỤP', 'NGỒI THẲNG LƯNG LÊN', 'đọc được dòng này thì mắt tốt, lưng thì chưa chắc'].map(s => h('span', s)))), h('div.so', h('span', xong ? C.het : C.moi), h('b', xong ? '…' : String(L.ca + 1))), h('div.san'), hang, h('div.goc', nut('.nhan', C.veTua, () => f.toi('tua')), nut('.nhan.tronnho', svg(HINH.rang), () => f.mo('caidat'), { ariaLabel: CHU.tua.caiDat })));
  return { el, lui: () => f.toi('tua'), vao() { f.app.end(); const e = khach[Math.min(L.ca, khach.length - 1)]; hang.scrollLeft = e.offsetLeft + e.offsetWidth / 2 - hang.clientWidth / 2; hen = setTimeout(vanChuyen, 700); f.app.preload(ds[Math.min(L.ca, ds.length - 1)].id).catch(() => {}); }, ra: () => clearTimeout(hen) };
};
