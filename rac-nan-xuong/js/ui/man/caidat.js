// Cài đặt: gán vào app.caiDat là tự lưu và có tác dụng ngay. (Studio Xanh - giao diện giữ)
import { h, nut } from '../dom.js';
import { CHU } from '../../data/chu.js';
export default f => {
  const C = CHU.caiDat, c = f.app.caiDat, dong = (k, ...o) => h('div.muc', h('span', C[k]), ...o);
  const keo = k => { const i = h('input', { type: 'range', min: 0, max: 1, step: 0.05, ariaLabel: C[k] }); i.value = c[k]; const to = () => i.style.setProperty('--v', i.value * 100 + '%'); to(); i.addEventListener('input', () => { c[k] = +i.value; to(); }); i.addEventListener('change', () => f.tieng('chon')); return dong(k, i); };
  const gat = k => { const b = nut('.congtac' + (c[k] ? '.bat' : ''), '', () => { c[k] = !c[k]; b.classList.toggle('bat', c[k]); b.setAttribute('aria-checked', c[k]); f.tieng('bam'); }, { role: 'switch', ariaLabel: C[k] }); b.setAttribute('aria-checked', c[k]); return dong(k, b); };
  const chon = (k, B, dang = c[k], gan = v => { c[k] = v; }) => { const ds = Object.entries(B).map(([v, t]) => nut('.nhan' + (dang === v ? '.dang' : ''), t, () => { gan(v); ds.forEach((d, i) => d.classList.toggle('dang', Object.keys(B)[i] === v)); f.tieng('chon'); })); return dong(k, h('div.baonhieu', ds)); };
  const dangCa = f.ten === 'choi' && f.ca, luuY = dangCa && h('p.luuy'), kho = chon('doKho', CHU.doKho, dangCa ? f.ca.diff : c.doKho, v => { f.doiKho(v, true); if (luuY) luuY.textContent = v === f.app.o?.diff ? '' : C.khoSau; }); if (luuY) kho.append(luuY);
  let hoi = false; const xoa = nut('.nutchu', C.xoa, () => { if (!hoi) { hoi = true; xoa.textContent = C.xoaHoi; return; } f.luu.xoa(); f.app.hud.nho = f.luu.d.hoc; xoa.textContent = C.daXoa; xoa.disabled = true; if (!f.app.w) setTimeout(() => f.toi('tua'), 700); });
  return { el: h('div.caidat', h('div.giay.hep', { 'data-cuon': '' }, h('h2', C.ten), keo('nhac'), keo('tieng'), keo('rungHinh'), f.app.input.touch && gat('rung'), !f.app.input.touch && gat('tuBan'), f.app.input.touch && gat('taiTrai'), kho, chon('net', CHU.net), h('footer', nut('.cao', CHU.dong, () => f.dongLop(), { 'data-chinh': '' }), !f.app.w && xoa))) };
};
