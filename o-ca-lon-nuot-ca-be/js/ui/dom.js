// ĐỒ NGHỀ GIAO DIỆN: tạo phần tử, biểu tượng nét khắc, số kiểu Việt, lời nhắn nổi, tờ giấy (hộp mở đè lên).
export const $ = (s, goc = document) => goc.querySelector(s);

// tao('button.nut.be', {bam: f, title: '…', mau: 'var(--ma)'}, 'chữ', phần tử, [danh sách])
export function tao(moTa, tt, ...con) {
  const [the, ...lop] = moTa.split('.');
  const e = document.createElement(the || 'div');
  if (lop.length) e.className = lop.join(' ');
  if (the === 'button') e.type = 'button';
  for (const k in tt || {}) {
    const v = tt[k];
    if (v == null || v === false) continue;
    if (k === 'bam') e.addEventListener('click', v);
    else if (k === 'mau') e.style.setProperty('--mau', v);
    else if (k === 'kieu') e.style.cssText = v;
    else if (k === 'disabled') e.disabled = true;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...con.flat(9).filter(x => x != null && x !== false && x !== ''));
  return e;
}
export const thay = (e, ...con) => { e.replaceChildren(...con.flat(9).filter(x => x != null && x !== false && x !== '')); return e; };

// Biểu tượng nét khắc 24×24, cùng một bề dày để đứng cạnh chữ Lalezar không bị yếu
const NET = {
  dung: 'M4 6.5q4-2 8 0t8 0M4 12.5q4-2 8 0t8 0M4 18.5q4-2 8 0t8 0',
  dong: 'M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5',
  ve: 'M14.5 5L7 12l7.5 7',
  toi: 'M9.5 5L17 12l-7.5 7',
  caidat: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.6a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8zM9 14.6a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8z',
  nha: 'M8.5 5L4 9.5 8.5 14M4.5 9.5H14a5.2 5.2 0 010 10.4H9.5',
  cu: 'M4.5 19.5C8 14 9 6.500 19.500 4.500 19 13 14 16.500 8.500 16.500M8.200 14.500L15 8.500',
  mach: 'M9 18.500h6M10 21h4M12 3a6 6 0 00-3.600 10.800c.900.700 1.100 1.400 1.100 2.200h5c0-.800.200-1.500 1.100-2.200A6 6 0 0012 3z',
  lai: 'M19.500 12a7.500 7.500 0 11-2.400-5.500M19.500 4v4h-4',
  khoa: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3M12 14.500v2',
  xem: 'M3 12q9-10 18 0-9 10-18 0zM12 9.200a2.800 2.800 0 100 5.600 2.800 2.800 0 000-5.600z',
  sao: 'M12 3.500l2.500 5.600 6 .6-4.500 4.100 1.300 6-5.300-3.200-5.300 3.200 1.300-6-4.500-4.100 6-.6z',
};
export function icon(ten, them = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'net ' + them); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', NET[ten]); s.append(p);
  return s;
}

// ---------- Số ----------
const cham = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const BAC = [[1e18, 'tỉ tỉ'], [1e15, 'triệu tỉ'], [1e12, 'nghìn tỉ'], [1e9, 'tỉ'], [1e6, 'triệu']];
// 1248 → 1.248 · 12.345.678 → 12,3 triệu (Không Đáy leo tới số rất to, viết đủ thì không ai đọc nổi)
export function so(n) {
  n = Math.round(n);
  if (n < 1e7) return cham(n);
  for (const [moc, ten] of BAC) if (n >= moc) { const x = n / moc; return (x >= 100 ? cham(Math.floor(x)) : String(Math.floor(x * 10) / 10).replace('.', ',')) + ' ' + ten; }
}
export const heSo = x => String(Math.round(x * 100) / 100).replace('.', ',');       // 1.5 → 1,5
export const dau = x => (x > 0 ? '+' : '') + String(x).replace('-', '−');

// ---------- Lời nhắn nổi ----------
let nhanGiu = null;
export function nhan(chu, { ms = 2000, lac = false } = {}) {
  if (!chu) return;
  const cho = $('#loinhan'); if (!cho) return;
  if (nhanGiu && nhanGiu.chu === chu && nhanGiu.e.isConnected) { nhanGiu.e.classList.remove('lac'); void nhanGiu.e.offsetWidth; nhanGiu.e.classList.add('lac'); clearTimeout(nhanGiu.hen); }
  else { while (cho.children.length >= 2) cho.firstChild.remove(); const e = tao('div.nhan.giay.nho' + (lac ? '.lac' : ''), null, chu); cho.append(e); nhanGiu = { chu, e }; }
  const g = nhanGiu;
  g.hen = setTimeout(() => { g.e.classList.add('di'); setTimeout(() => g.e.remove(), 180); }, ms);
}

export function xoaNhan() { const cho = $('#loinhan'); if (cho) cho.replaceChildren(); nhanGiu = null; }

// ---------- Tờ giấy mở đè lên trò chơi ----------
const chong = [];
export const dangMo = () => chong.length > 0;
export const toTren = () => chong[chong.length - 1] || null;
// tt = {lop: thêm lớp css, tieuDe, than: [..], chan: [..], khoa: true = không cho đóng ngang, khiDong}
export function moTo(tt) {
  const cu = document.activeElement;
  const nutDong = tt.khoa ? null : tao('button.tron.dongto', { 'aria-label': 'Đóng lại', bam: () => dong() }, icon('dong'));
  const dau_ = tt.tieuDe || nutDong ? tao('header.to-dau', null, tt.tieuDe && tao('h2.tieude', null, tt.tieuDe), tt.canhDau, nutDong) : null;
  const than = tao('div.to-than', null, tt.than);
  const to = tao('section.to.giay' + (tt.lop ? '.' + tt.lop : ''), { role: 'dialog', 'aria-modal': 'true', 'aria-label': typeof tt.tieuDe === 'string' ? tt.tieuDe : tt.nhan, tabindex: '-1' }, dau_, than, tt.chan && tao('footer.to-chan', null, tt.chan));
  const nen = tao('div.nento' + (tt.lop ? '.n-' + tt.lop.split('.')[0] : ''), null, to);
  if (!tt.khoa) nen.addEventListener('pointerdown', e => { if (e.target === nen) dong(); });
  // giữ con trỏ Tab ở trong tờ giấy đang mở
  nen.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const ds = [...to.querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]')].filter(x => x.offsetParent !== null);
    if (!ds.length) { e.preventDefault(); return; }
    const d = ds[0], c = ds[ds.length - 1];
    if (e.shiftKey && (document.activeElement === d || document.activeElement === to)) { e.preventDefault(); c.focus(); } else if (!e.shiftKey && document.activeElement === c) { e.preventDefault(); d.focus(); }
  });
  let xong = false;
  function dong(ly) {
    if (xong) return; xong = true;
    chong.splice(chong.indexOf(o), 1);
    nen.classList.add('di'); setTimeout(() => nen.remove(), 160);
    if (cu && cu.isConnected && cu.focus) cu.focus({ preventScroll: true });
    if (tt.khiDong) tt.khiDong(ly);
  }
  const o = { el: to, than, dong, khoa: !!tt.khoa };
  chong.push(o);
  $('#to').append(nen);
  to.focus({ preventScroll: true });
  return o;
}
export function dongHet() { for (const o of chong.slice().reverse()) o.dong('het'); }

// Hỏi lại bằng tờ giấy trong trang (khung sandbox cấm confirm). Trả Promise<bool>.
export function hoi({ tieuDe, loi, co = 'Ừ', khong = 'Thôi', mau }) {
  return new Promise(xong => {
    let chon = false;
    const to = moTo({ lop: 'be', tieuDe, than: [loi && tao('p', null, loi)], khiDong: () => xong(chon),
      chan: [tao('button.nut', { bam: () => to.dong() }, khong), tao('button.nut', { mau: mau || 'var(--hoe)', bam: () => { chon = true; to.dong(); } }, co)] });
  });
}
export const ngu = ms => new Promise(r => setTimeout(r, ms));
