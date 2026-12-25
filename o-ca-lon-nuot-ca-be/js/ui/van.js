// VÒNG ĐỜI MỘT CHUYẾN: mở đầu → trong bụng → ba giây tự do → bụng kế tiếp → … → kết. Thế Bụng và màn tập dượt cũng chạy ở đây.
// Lõi luật là nguồn sự thật: đổi trạng thái và LƯU trước, diễn hoạt cảnh sau, nên tắt máy giữa cảnh nào cũng không mất gì.
import * as L from '../core/luat.js';
import * as X from '../core/chuyen.js';
import * as T from '../core/thebung.js';
import { VATCHU } from '../data/vatchu.js';
import { BAOBOI } from '../data/baoboi.js';
import { PHU_DE_BB } from '../data/loi.js';
import { xetMo, nhanMo, gopKy } from '../data/mokhoa.js';
import { datBangMau } from '../view/ve/index.js';
import { taoHud, conTrongHong } from './hud.js';
import { moTheCon } from './the.js';
import { nhan, xoaNhan, moTo, tao, hoi, dongHet } from './dom.js';
import { hinhBaoBoi, hinhVatChu, xoaKhoHinh } from './hinh.js';
import { hinhMo, loaiMo } from './ketqua.js';

const NHAC = { caco: 'b1', ech: 'b1', ran: 'b2', cu: 'b2', bo: 'trum1', sau: 'b3', cavoi: 'b3', rong: 'trum2', ban: 'trum3' };
const vatChu = id => VATCHU.find(v => v.id === id) || VATCHU[0];

export function taoVan(ng) {
  const { luu, bus, am, caidat } = ng;
  // kieu: 'chuyen' (có lưu) · 'the' (câu đố) · 'tap' (chơi lại phần hướng dẫn, không lưu, không tính vào sổ)
  let kieu = 'chuyen', c = null, m = null, dien = false, choLam = null, phien = 0, theSo = -1, daMoi = '', nuoc = [];
  const daGap = sp => !!luu.so.loai[sp];
  caidat.daGap = daGap;

  const hud = ng.hud = taoHud({
    mach: () => machNuoc(), longLai: () => { am.phat('nut'); V.lamLaiThe(); },
    daGap, dangDay: () => !!m && m.lopSo === 1 && kieu !== 'the' && ng.hd.conBuoc(), lam: y => lam(y), tamDung: () => ng.tamDung(), xemLuat: () => { am.phat('nut'); xemLuat(); },
    moThe: uid => { am.phat('nut'); moTheCon(m, uid); }, xemBaoBoi: i => { am.phat('nut'); xemBaoBoi(m.bb[i]); },
  });
  document.body.append(hud.el);

  // ---------- Hình và nhạc theo vật chủ ----------
  function thayVo(id) {                                 // màn cuối: cả bản khắc đảo màu, kể cả giao diện
    const am_ = id === 'ban', g = document.documentElement; if (am_ === (g.dataset.ban === 'am')) return;
    if (am_) g.dataset.ban = 'am'; else delete g.dataset.ban;
    datBangMau(am_ ? 'am' : 'duong'); xoaKhoHinh();
  }
  function chinhNhac() {                                // tổ của Tép càng sâu, nhạc càng thêm bè; hai trùm cuối đổi đoạn ở nửa sau
    if (!m) return; const i = L.oTep(m), n = i >= 0 ? m.cho[i] : null, lop = n && n.kids.length ? L.tinhTo(m, n).lop : 0, ten = NHAC[m.vc] || 'b1';
    am.nhac(ten, (ten === 'trum2' || ten === 'trum3') && (m.soO > 0 || m.luot <= vatChu(m.vc).luot / 2) ? { doan: 2 } : undefined); am.lopNhac(lop >= 4 ? 2 : lop >= 2 ? 1 : 0);
  }
  function ghiNho(sk) { let moi = false; for (const e of sk) if (e.t === 'roi' && e.con) L.duyet(e.con, x => { if (!daGap(x.sp)) { luu.so.loai[x.sp] = 1; moi = true; } }); if (moi) luu.luuSo(); }
  const ghi = () => { if (kieu === 'chuyen' && c) luu.luuChuyen(c); };

  // ---------- Vào một cái bụng ----------
  async function vaoMan(sk) {                           // sk = null: mở lại màn đang dở
    const ph = ++phien, vc = vatChu(m.vc); ng.manHinh('man'); dien = true; choLam = null; daMoi = '';
    thayVo(m.vc); hud.vaoMan(m, kieu === 'the' ? { ...vc, ten: T.tinThe(theSo).ten, moTa: 'Chỉ được ợ một lần. Lồng sao cho to nhất.' } : vc, kieu === 'the' ? `thế ${theSo + 1}` : kieu === 'tap' ? 'tập dượt' : c.khongDay ? `bụng thứ ${c.lop + 1}` : `bụng ${c.lop + 1}/9`);
    ng.s.vung(hud.vung()); ng.s.vaoMan(m, vc); chinhNhac(); ghi();
    if (sk) { ghiNho(sk); await dienSk(sk); } else ng.s.dongBo(m);
    if (ph !== phien) return; dien = false; hud.capNhat(m);
    if (m.xong) return xongMan(ph);                     // mở lại đúng lúc vừa ợ xong
    if (sk || kieu !== 'chuyen') ng.hd.su([{ t: 'vaoMan' }], m); else ng.tep.noi('quay_lai');
  }
  async function dienSk(sk) { try { await ng.s.dien(sk, m); } catch (loi) { console.error('hoạt cảnh lỗi, bỏ qua:', loi); ng.s.dongBo(m); } }
  const moManMoi = () => { const r = X.moMan(c, ng.hd.kichBan(c)); m = r.m; return vaoMan(r.sk); };

  // ---------- Một hành động ----------
  const LAM = { keo: y => L.keo(m, y.duoi, y.o ?? -1), nuot: y => L.nuot(m, y.tu, y.vao), chuyen: y => L.chuyen(m, y.tu, y.den), lui: () => L.lui(m), cu: () => L.cu(m), o: () => kieu === 'the' ? T.oThe(m) : L.o(m), thua: () => L.chiuThua(m) };
  async function lam(y) {
    if (!m || document.body.dataset.man !== 'man' || !LAM[y.t]) return false;
    if (dien) { choLam = y; ng.s.tua(); return false; } // đang diễn: tua cho nhanh rồi làm tiếp ý vừa rồi
    if (m.xong || !ng.hd.choPhep(y)) { ng.s.dongBo(m); return false; }
    const kq = LAM[y.t](y);
    if (!kq.ok) { am.phat('lac'); hud.lac(y.t); if (kq.lyDo) nhan(kq.lyDo, { lac: true }); ng.s.dongBo(m); return false; }
    if (y.t === 'nuot') nuoc.push([y.tu, y.vao]); else if (y.t === 'lui') nuoc.pop(); else if (y.t === 'chuyen') nuoc.push(null);      // nhớ các nước đã đi để mách nước kế trong Thế Bụng
    const ph = phien; dien = true; ghiNho(kq.sk); ghi();
    ng.hd.truoc(y); if (kieu === 'the') { ng.s.chiTay(null); hud.nhap(null); } hud.xem(null); hud.capNhat(m, { giuVong: y.t === 'o' });
    await dienSk(kq.sk);
    if (ph !== phien) return true;
    dien = false; hud.capNhat(m); chinhNhac();
    if (m.xong) { await xongMan(ph); return true; }
    ng.hd.su(kq.sk, m); if (!ng.hd.dangChay()) ng.tep.xet(kq.sk, m); hetCach();
    if (choLam) { const x = choLam; choLam = null; lam(x); }
    return true;
  }
  // Hết lượt, Tép nằm trơ, nhưng còn nhả lại được: nói rõ lối ra thay vì để người chơi ngồi nhìn
  function hetCach() {
    if (!m.lui.length || !L.hetDuong({ ...m, lui: [] })) return;
    const dau = m.luot + '|' + m.lui.length; if (dau === daMoi) return; daMoi = dau;
    hud.nhap('nha'); nhan('Hết đường ợ rồi! Nhả ra, lồng cách khác thử xem.', { ms: 4200 });
  }

  // ---------- Xong một cái bụng ----------
  async function xongMan(ph) {
    ng.hd.dung(); hud.noi(null);
    if (kieu === 'the') { ng.ketQua.the(theSo, m); return; }
    if (kieu === 'tap') { ng.hd.tapDuot(false); const xong = m.xong === 'thoat'; V.veBia(); nhan(xong ? 'Thuộc bài rồi đấy. Đi một chuyến thật đi!' : 'Không sao, vào chuyến thật rồi quen.', { ms: 3600 }); return; }
    if (m.xong === 'thua' && c.lop === 0 && !c.khongDay && ng.hd.chuyenDau()) {      // bụng đầu tiên trong đời: chưa tính thua, làm lại luôn
      ng.tep.noi('lam_lai', null, true); return moManMoi();
    }
    const vc = vatChu(m.vc), thoat = m.xong === 'thoat', r = X.xongMan(c);
    if (thoat) luu.so.vatchu[m.vc] = (luu.so.vatchu[m.vc] || 0) + 1;
    const mo = xetMo(luu.so.tay, kyMoi(c)); if (mo.length) { luu.so.tay = nhanMo(luu.so.tay, mo); c.vuaMo = [...(c.vuaMo || []), ...mo]; }
    luu.luuSo(); ghi();
    const ke = c.buoc === 'cho' ? X.vatChuKe(c) : null;
    await phim(c.buoc === 'thang' ? 'ket' : thoat ? 'thoat' : 'loi_duoi', { tu: vc.id, den: ke && ke.id, vc, ke });
    if (ph !== phien) return; thayVo('');
    if (c.buoc === 'cho') vaoCho(r, mo); else ketThuc();
  }
  async function phim(ten, du) {
    xoaNhan(); if (caidat.boHet) return;
    // lan = đã xem cảnh này mấy lần (lần sau Tép nói câu khác). Hai nửa trước và sau chợ của một cảnh dùng chung một số đếm.
    const k = 'phim_' + (ten === 'thoat' || ten === 'bi_nuot' ? du.den : ten), lan = luu.so.thay[k] || 0;
    document.body.classList.add('phim'); am.lopNhac(0);
    try { await ng.s.phim(ten, { ...du, lan }); } catch (loi) { console.error('phim lỗi, bỏ qua:', loi); }
    document.body.classList.remove('phim'); if (ten !== 'thoat') { luu.so.thay[k] = lan + 1; luu.luuSo(); }
  }

  // ---------- Ba giây tự do ----------
  function vaoCho(thuong, mo = []) {
    m = null; ng.manHinh('cho'); am.nhac('hub'); X.moCho(c); ghi();
    ng.cho.mo({ c, thuong, moDan: ng.hd.chuyenDau() ? c.lop : 9, ghi, roi: roiCho });
    if (mo.length) { am.phat('mo_khoa'); nhan(tao('span.nhanmo', null, mo.slice(0, 3).map(x => hinhMo(x, 40)), tao('span', null, `Mở được ${mo.length > 1 ? mo.length + ' thứ mới' : loaiMo(mo[0])}: `, tao('b.lz', null, mo.map(x => x.ten).join(', ')))), { ms: 3800 }); }
  }
  async function roiCho() {
    const ke = X.vatChuKe(c), tu = X.vatChuO(c, Math.max(0, c.lop - 1)), r = X.roiCho(c); if (!r.ok) return;
    ng.cho.dong(); ghi(); const ph = ++phien; m = null; ng.manHinh('man'); am.phat('ha_mom');
    await phim('bi_nuot', { tu: tu.id, den: ke.id, vc: ke }); if (ph === phien) await moManMoi();
  }

  // ---------- Hết chuyến ----------
  // Thắng rồi nhảy tiếp xuống Không Đáy thì chuyến ấy đã cộng vào sổ một lần: lần sau chỉ cộng phần đi thêm.
  function kyMoi(x) {
    const k = { ...x.ky, gap: { ...x.ky.gap } }, d = x.daChot; if (!d) return k;
    for (const t of ['keo', 'vang', 'soO', 'hang', 'thang', 'hoaRong', 'ot']) k[t] = Math.max(0, (k[t] || 0) - (d[t] || 0));
    for (const sp in d.gap) k.gap[sp] = Math.max(0, (k.gap[sp] || 0) - d.gap[sp]); return k;
  }
  function chot(x) { const T_ = luu.so.tay, kl = x.ky.oMax > (T_.ky.oMax || 0); luu.so.tay = gopKy(T_, kyMoi(x)); if (x.daChot) luu.so.tay.tong.chuyen--; x.daChot = JSON.parse(JSON.stringify(x.ky)); luu.luuSo(); luu.boChuyen(); return kl; }
  function ketThuc() {
    const x = c, thang = x.buoc === 'thang', kl = chot(x); c = m = null; ng.manHinh('ketqua'); am.nhac(thang ? 'ket' : 'hub');
    ng.ketQua.chuyen(x, thang, x.vuaMo || [], kl);
  }

  // Mách nước ở Thế Bụng: lần đầu một câu gợi, bấm nữa thì chỉ tay nước kế (nếu nãy giờ đi đúng đường của máy giải)
  let daGoi = -1;
  function machNuoc() {
    const t = T.tinThe(theSo); if (dien || m.xong) return; am.phat('nut');
    if (daGoi !== theSo && t.goi) { daGoi = theSo; hud.noi(t.goi, { ms: 9000 }); am.phat('tep_noi'); return; }
    const dung = nuoc.every((n, k) => n && t.giai[k] && n[0] === t.giai[k][0] && n[1] === t.giai[k][1]);
    if (!dung) { hud.noi('Lồng lại từ đầu đi rồi tôi chỉ cho.', { ms: 5000 }); hud.nhap('lai'); return; }
    if (nuoc.length < t.giai.length) ng.s.chiTay({ nuot: t.giai[nuoc.length] }); else hud.nhap('o');
  }

  // ---------- Tờ giấy nhỏ trong màn ----------
  function xemLuat() {
    const vc = vatChu(m.vc);
    moTo({ lop: 'be', tieuDe: kieu === 'the' ? T.tinThe(theSo).ten : vc.ten, than: [tao('div.hinhlon', null, hinhVatChu(vc.id, 140)), tao('p.tai', null, vc.moTa), kieu === 'the' ? tao('p', null, 'Chỉ được ợ một lần. Lồng sao cho phát ợ ấy to nhất.') : vc.vao && tao('p.phu', null, vc.vao),
      tao('p', null, 'Mỗi lớp bụng nhân 2. Vừa khít (to hơn đúng 1 cỡ) nhân thêm 1. Căng bụng (hết chỗ chứa) nhân thêm 1.'), kieu !== 'the' && conTrongHong(m, daGap)] });
  }
  function xemBaoBoi(id) { if (id) moTo({ lop: 'be', tieuDe: BAOBOI[id].ten, than: [tao('div.hinhlon', null, hinhBaoBoi(id, 120)), tao('p.tai', null, BAOBOI[id].mo), tao('p.loitep', null, PHU_DE_BB[id])] }); }

  // ---------- Nghe sân khấu ----------
  ng.s.loc = y => ng.hd.choPhep(y);                     // bước dẫn tay khoá: chặn ngay lúc thả tay, con vật tự về chỗ
  bus.nghe('y', lam);
  bus.nghe('xem', d => { if (m && !dien) hud.xem(d); });
  bus.nghe('boxem', () => { if (m) hud.xem(null); });
  bus.nghe('lydo', d => { am.phat('lac'); nhan(d.chu, { lac: true }); });
  bus.nghe('vong', d => { hud.vong(d); if (d.ms > 120) am.phat('vong'); });
  // cảnh ợ: HUD lui đi cho mắt dồn vào bụng, tới lúc nổ thì thanh sức ợ hiện lại để thấy nó dâng
  bus.nghe('giay', ({ ten }) => { const l = document.body.classList; if (ten === 'o_vao') l.add('canho'); else if (ten === 'o_no') l.add('ono'); else if (ten === 'o_xong') l.remove('canho', 'ono'); });

  const V = {
    lam, get c() { return c; }, get m() { return m; }, get dien() { return dien; }, get theSo() { return kieu === 'the' ? theSo : -1; },
    dangTrongMan: () => !!m && !m.xong && document.body.dataset.man === 'man', xemLuat,
    doiCo() { if (m) ng.s.vung(hud.vung()); },
    async batDau(tuy) {                                  // chuyến mới (chuyến cũ còn dở thì cộng vào sổ rồi mới bỏ)
      dongHet(); if (luu.chuyen) chot(luu.chuyen);
      kieu = 'chuyen'; const T_ = luu.so.tay; c = X.taoChuyen({ ...tuy, mo: T_.mo, moBB: T_.moBB }); m = null; ghi();
      const ph = ++phien; ng.manHinh('man'); if (!c.khongDay) await phim('mo_dau', { tu: null, den: VATCHU[0].id, vc: VATCHU[0] });
      if (ph === phien) await moManMoi();
    },
    async tiep() {                                       // chơi tiếp đúng chỗ đang dở
      dongHet(); kieu = 'chuyen'; c = luu.chuyen; m = null; if (!c) return V.veBia();
      if (c.buoc === 'cho') return vaoCho(null); if (c.buoc !== 'man') return ketThuc();
      if (!c.man) return moManMoi(); m = c.man; return vaoMan(null);
    },
    async the(i) { dongHet(); kieu = 'the'; theSo = i; c = null; nuoc = []; const r = T.moThe(i); m = r.m; return vaoMan(r.sk); },
    lamLaiThe: () => V.the(theSo),
    async tapDuot() { dongHet(); kieu = 'tap'; c = X.taoChuyen({ seed: 1 }); ng.hd.tapDuot(true); return moManMoi(); },
    diTiepKhongDay(x) { kieu = 'chuyen'; c = x; c.vuaMo = []; ghi(); vaoCho(null); },
    veBia() { ++phien; dien = false; choLam = null; ng.hd.dung(); ng.hd.tapDuot(false); ng.cho.dong(); dongHet(); ng.s && ng.s.chiTay(null); thayVo(''); c = m = null; document.body.classList.remove('phim', 'canho', 'ono'); ng.manHinh('bia'); am.nhac('hub'); am.lopNhac(0); },
    async chiuThua() { if (V.dangTrongMan() && await hoi({ tieuDe: 'Đi lối dưới thật à?', loi: 'Chuyến này sẽ kết thúc ở đây.', co: 'Đi lối dưới', khong: 'Khoan đã', mau: 'var(--sen)' })) lam({ t: 'thua' }); },
  };
  return V;
}
