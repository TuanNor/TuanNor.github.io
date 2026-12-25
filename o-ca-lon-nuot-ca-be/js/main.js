// KHỞI ĐỘNG VÀ NỐI DÂY. Bìa hiện trước bằng phần nhẹ (chữ, nút, bản lưu); sân khấu, hình, tiếng tải sau lưng.
// Mỗi phần hỏng chỉ làm mất đúng phần đó: thiếu tiếng thì chơi câm, thiếu phim thì bỏ qua phim.
import { taoBus } from './ui/bus.js';
import { $, tao, thay, nhan, hoi, moTo, toTren, dangMo } from './ui/dom.js';
import { taoLuu } from './ui/luu.js';
import { taoBia } from './ui/bia.js';
import { VATCHU } from './data/vatchu.js';

const bus = taoBus(), goc = document.documentElement, than = document.body;

// ---------- Tiếng: một cái vỏ gọi được ngay cả khi máy phát chưa tải xong hoặc hỏng ----------
let mayTieng = null; const nho = {};
const am = new Proxy({}, { get: (_, ten) => (...a) => {
  if (/^(nhac|lopNhac|amLuong)$/.test(ten)) nho[ten] = a;                   // tải xong thì làm lại đúng ý gần nhất
  try { return mayTieng && mayTieng[ten] ? mayTieng[ten](...a) : 0; } catch (e) { console.warn('tiếng:', ten, e); return 0; }
} });
import('./audio/amthanh.js').then(m => { mayTieng = m.am; for (const k in nho) am[k](...nho[k]); if (daCham) am.mo(); }).catch(e => console.warn('chơi không tiếng:', e));
let daCham = false;
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { if (!daCham) { daCham = true; am.mo(); } }, { capture: true });

// ---------- Lưu và cài đặt ----------
const luu = taoLuu({ dangChoi: () => than.dataset.man !== 'bia', khiDoi: ten => { if (than.dataset.man === 'bia') ng.bia && ng.bia.veNut(); if (ten === 'xungdot') hoiXungDot(); } });
const caidat = { nhanh: 0, giamRung: false, boHet: false, daGap: () => false };      // object sống: sân khấu đọc lại mỗi lần dùng
const itDong = matchMedia('(prefers-reduced-motion: reduce)');
function apCaiDat() {
  const D = luu.caidat; caidat.nhanh = D.nhanh; caidat.giamRung = D.giamRung || itDong.matches;
  goc.dataset.chu = D.chuTo ? 'to' : ''; goc.dataset.rung = caidat.giamRung ? 'it' : '';
  am.amLuong({ nhac: D.nhac / 100, tieng: D.tieng / 100 }); if (ng.van) requestAnimationFrame(() => ng.van.doiCo());
}
itDong.addEventListener('change', apCaiDat);

// ---------- Ngữ cảnh chung cho mọi tờ giấy ----------
const hat = () => (Math.random() * 4294967296) >>> 0;
const phu = (f, file = 'caidat') => async (...a) => { await sanSang; return (await import(`./ui/${file}.js`))[f](ng, ...a); };
const ng = {
  luu, bus, am, caidat, apCaiDat, s: null, hud: null, van: null, bia: null, hd: null, tep: null, cho: null, ketQua: null,
  manHinh(ten) { than.dataset.man = ten; if (ng.s) ng.s.tamDung(ten !== 'man'); if (ten === 'bia') ng.bia.hien(); else ng.bia.an(); },
  dangRanh: () => !!ng.van && !ng.van.dien,
  moGap(sp) { if (!luu.so.loai[sp]) { luu.so.loai[sp] = 1; luu.luuSo(); } }, moBB(id) { luu.so.bb[id] = 1; luu.luuSo(); },
  chuyenMoi: vao(tuy => ng.van.batDau({ seed: hat(), ...tuy })), tiep: vao(() => ng.van.tiep()), hocLai: vao(() => ng.van.tapDuot()), diTiepKhongDay: c => ng.van.diTiepKhongDay(c),
  khongDay: vao(() => luu.so.tay.khongDay ? boDo().then(ok => ok && phu('moChonChuyen')({ khongDay: 1 })) : nhan('Thắng một chuyến đã, rồi đáy mới mở nắp.', { lac: true })),
  chonChuyen: phu('moChonChuyen'), manThe: phu('moThe', 'manthe'), manCaiDat: phu('moCaiDat'), tamDung: phu('moTamDung'),
  manSo: phu('moSoDuoi', 'soduoi'),
  veBia: () => ng.van.veBia(), hoiBo,
  moTaChuyen: c => { const v = VATCHU[Math.min(8, c.lop)]; return c.buoc === 'cho' ? `ở mẹt hàng, trước bụng ${c.khongDay ? 'thứ ' + (c.lop + 1) : v.ten}` : c.khongDay ? `Không Đáy, bụng thứ ${c.lop + 1}` : `bụng ${v.ten}, ${c.lop + 1}/9`; },
};
const boDo = async () => !luu.chuyen || hoiBo();
function hoiBo() { return hoi({ tieuDe: 'Bỏ chuyến đang dở?', loi: `Bạn đang ở ${ng.moTaChuyen(luu.chuyen)}. Đi chuyến mới thì chuyến này coi như xong.`, co: 'Bỏ, đi chuyến mới', khong: 'Thôi', mau: 'var(--sen)' }); }
// nút trên bìa bấm được ngay; phần nặng chưa về thì chờ một chút kèm một câu cho vui
function vao(f) { return async (...a) => { if (!ng.van) { const { CHO_TAI } = await import('./data/loi.js'); nhan(CHO_TAI[Math.floor(Math.random() * CHO_TAI.length)], { ms: 6000 }); } await sanSang; return f(...a); }; }

ng.bia = taoBia(ng); apCaiDat();

// ---------- Tải phần nặng ----------
const sanSang = (async () => {
  const [sk, van, cho, kq, dt, tn] = await Promise.all(['./view/sankhau.js', './ui/van.js', './ui/cho.js', './ui/ketqua.js', './ui/dantay.js', './ui/tepnoi.js'].map(d => import(d)));
  await Promise.all(['16px Lalezar', '16px Itim'].map(f => document.fonts.load(f, 'Ợ ừ 0×').catch(() => {})));      // chữ trên canvas cần phông về trước
  ng.s = new sk.SanKhau({ canvas: $('#san'), bus, am, caidat });
  ng.tep = tn.taoTepNoi(ng); ng.hd = dt.taoDanTay(ng); ng.cho = cho.taoCho(ng); ng.ketQua = kq.taoKetQua(ng); ng.van = van.taoVan(ng);
  apCaiDat(); ng.s.tamDung(true);
})();
sanSang.catch(e => { console.error(e); thay($('#bia-nut'), tao('p', null, 'Tải hỏng mất rồi. Mở lại trang giúp Tép với.')); });

// ---------- Hai máy cùng một chuyến ----------
function hoiXungDot() {
  const x = luu.xungDot; if (!x || hoiXungDot.dang) return; hoiXungDot.dang = true;
  const gio = new Date(x.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
  const xong = lay => { hoiXungDot.dang = false; luu.chonXungDot(lay); if (lay && ng.van) ng.tiep(); };
  const to = moTo({ lop: 'be', khoa: true, tieuDe: 'Máy kia đi xa hơn', than: [tao('p', null, `Lúc ${gio}, bạn đã chơi trên một máy khác: ${ng.moTaChuyen(x.chuyen)}. Đi tiếp chuyến nào?`)],
    chan: [tao('button.nut', { bam: () => { to.dong(); xong(false); } }, 'Chuyến ở đây'), tao('button.nut', { mau: 'var(--hoe)', bam: () => { to.dong(); xong(true); } }, 'Chuyến máy kia')] });
}

// ---------- Bàn phím và cỡ màn hình ----------
addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = toTren(), trong = than.dataset.man === 'man' && ng.van && !than.classList.contains('phim');
  if (e.key === 'Escape') { if (t && !t.khoa) t.dong(); else if (trong || than.dataset.man === 'cho') ng.tamDung(); return; }
  if (!trong || t || (ng.s && ng.s.dangGiu)) return;
  const k = e.key.toLowerCase(), y = k >= '1' && k <= '3' ? { t: 'keo', duoi: +k - 1 } : k === ' ' ? { t: 'o' } : k === 'z' ? { t: 'lui' } : k === 'q' ? { t: 'cu' } : null;
  if (!y || (k === ' ' && document.activeElement.matches('button:focus-visible'))) return;       // đang đi bằng Tab thì phím cách là bấm nút đó
  e.preventDefault(); ng.van.lam(y);
});
let henCo = 0; const doiCo = () => { cancelAnimationFrame(henCo); henCo = requestAnimationFrame(() => ng.van && ng.van.doiCo()); };
addEventListener('resize', doiCo); addEventListener('orientationchange', () => setTimeout(doiCo, 250));
document.addEventListener('contextmenu', e => { if (!e.target.closest('input')) e.preventDefault(); });
document.addEventListener('gesturestart', e => e.preventDefault());                    // Safari: khỏi phóng trang khi hai ngón lỡ chạm

// ---------- Vào bìa ngay; nếu trang vừa được thay bản mới giữa lúc đang chơi thì mở lại đúng chỗ ----------
ng.manHinh('bia'); luu.noiMay();
function moLai(d) { if (moLai.xong || !d || !d.luu) return; moLai.xong = true; luu.nhanBanChup(d.luu); ng.bia.veNut(); if (/man|cho/.test(d.man) && luu.chuyen && than.dataset.man === 'bia') ng.tiep(); }
try {
  const nong = window.claude && window.claude.hot;
  if (nong && nong.snapshot) nong.snapshot(() => ({ luu: luu.toanBo(), man: than.dataset.man }));
  if (nong && nong.ready) nong.ready(moLai); else if (nong) moLai(nong.data);
} catch (e) { console.warn('không giữ được chỗ khi thay bản:', e); }

// ---------- Cho bot kiểm thử ----------
window.__o = {
  get c() { return ng.van && ng.van.c; }, get m() { return ng.van && ng.van.m; }, get s() { return ng.s; }, am, ng, sanSang, dangMo,
  nhanh(bat = true) { caidat.boHet = bat; },
  async lam(y) { // hành động trong bụng thì qua đúng cửa người chơi hay đi; việc ở chợ thì gọi lõi rồi bày lại mẹt
    await sanSang; const v = ng.van, c = v.c;
    if (/^(keo|nuot|chuyen|lui|cu|o|thua)$/.test(y.t)) return v.lam(y);
    if (y.t === 'batDau') return v.batDau({ seed: 1, ...y }); if (y.t === 'tiep') return v.tiep(); if (y.t === 'the') return v.the(y.i); if (y.t === 'bia') return v.veBia();
    const X = await import('./core/chuyen.js'), viec = { mua: () => X.mua(c, y.loai, y.i, { cid: y.cid }), banBB: () => X.banBB(c, y.id), doiMet: () => X.doiMet(c), anOt: () => X.anOt(c, y.id), cocChoc: () => X.cocChoc(c), cocLay: () => X.cocLay(c) }[y.t];
    if (y.t === 'roiCho') { document.querySelector('.di').click(); return { ok: true }; }
    const r = viec ? viec() : { ok: false }; if (r.ok) { luu.luuChuyen(c); ng.cho.ve(); } return r;
  },
};
