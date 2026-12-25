// HUD TRONG BỤNG: vật chủ và luật đang chạy, thanh sức ợ, lượt kéo, bảo bối, ba nút Cù họng / Ợ / Nhả, thẻ xem nhanh.
// Chỉ đọc trạng thái màn; mọi ý định của người chơi đi qua các hàm truyền vào (ng.*).
import { LOAI } from '../data/loai.js';
import { BAOBOI, TUI_BAOBOI } from '../data/baoboi.js';
import { oTep, tinhTo, sucChua, choTrong } from '../core/luat.js';
import { tao, thay, so, icon, heSo } from './dom.js';
import { hinhCon, hinhTo, hinhBaoBoi, hinhDuoi, hinhVatChu } from './hinh.js';
import { theCon, theLoai, timCon } from './the.js';
import { banTay } from '../view/dungcanh.js';

// Luật của vật chủ đang ở nhịp nào? Người chơi phải biết TRƯỚC khi nó xảy ra, nên luôn đếm ngược theo lượt kéo.
// Trả [[câu, có nguy không, là luật tĩnh]]: chỉ báo nguy khi thật sự có con sắp gặp chuyện, để màu vàng không thành nhàm.
function nhipLuat(m) {
  const L = m.luat, ds = [], con = n => n - (m.daKeo % n), trong = choTrong(m).length, ho = m.cho.some(x => x && !x.kids.length && x.sp !== 'tep' && x.sp !== 'tyhuu');
  if (L.trieu) { const n = L.trieu - m.nuoc; ds.push([n > 1 ? `Nước cuốn sau ${n} lượt kéo` : ho ? 'Kéo lượt nữa là nước cuốn con bụng rỗng!' : 'Nước sắp dâng, mà ai cũng no rồi', n === 1 && ho]); }
  if (L.coBop) ds.push(m.cho.length - m.khep <= 3 ? [`Khép ${m.khep} chỗ, hết cỡ rồi. Ợ thì mở lại`, false] : L.bopVang && trong <= 1 ? ['Chật rồi! Kéo nữa là có con bị bóp văng', true] : [`Khép ${m.khep} chỗ, ${con(L.coBop) > 1 ? 'sau ' + con(L.coBop) + ' lượt' : 'lượt sau'} khép thêm 1`, false]);
  if (L.lua) { const x = m.cho[m.lua], nguy = !!(x && !x.chin && x.sp !== 'tep' && x.sp !== 'tyhuu'); ds.push([nguy ? `Kéo lượt nữa là ${LOAI[x.sp].ten} chín!` : `Lửa sắp liếm chỗ số ${m.lua + 1}`, nguy]); }
  if (L.luoi) ds.push([`Lưỡi đớp thêm 1 con sau ${con(L.luoi)} lượt`, false]);
  if (L.soi) ds.push([`Rơi 1 hòn sỏi sau ${con(L.soi)} lượt kéo`, false]);
  if (L.keNhau) ds.push(['Chỉ nuốt được con nằm sát bên', false, true]);
  if (L.toi) ds.push(['Tối om: phải tự nhớ đuôi con nào', false, true]);
  if (L.lon) ds.push(['Lộn ruột: con NHỎ nuốt con TO', false, true]);
  return ds.sort((a, b) => b[1] - a[1]);
}
// Những con còn nằm chờ trong họng (chưa ló đuôi): biết còn con gì mới tính được nên chờ hay nuốt luôn. Loài chưa gặp thì để "?".
export function conTrongHong(m, daGap) {
  const dem = {}; for (const cid of m.rut) { const t = m.the[cid]; if (t) dem[t.sp] = (dem[t.sp] || 0) + 1; }
  const ds = Object.keys(dem).sort((a, b) => LOAI[a].co - LOAI[b].co), la = ds.filter(sp => !daGap(sp)).reduce((a, sp) => a + dem[sp], 0);
  return tao('div.hong', null, tao('h4', null, `Còn trong họng: ${m.rut.length} con`), ds.length ? tao('div.hong-ds', null, ds.filter(daGap).map(sp => tao('span', { title: LOAI[sp].ten }, hinhCon(sp, 38), tao('b.so', null, '×' + dem[sp]))), la ? tao('span.la', { title: 'Loài chưa gặp' }, tao('b.lz', null, '?'), tao('b.so', null, '×' + la)) : null) : tao('p.phu', null, 'Hết sạch. Kéo nữa thì những con đã ợ ra quay lại xếp hàng.'));
}

export function taoHud(ng) {
  const e = {}, phim = (k) => tao('kbd', null, k);
  e.chuHinh = tao('span.chu-hinh'); e.chuTen = tao('b.lz'); e.chuBac = tao('span.chu-bac'); e.chuLuat = tao('span.chu-luat');
  e.chuMo = tao('p.chu-mo');
  e.chu = tao('button.hud-chu.giay.nho', { bam: ng.xemLuat, 'aria-label': 'Đọc lại luật của cái bụng này' }, e.chuHinh, tao('span.chu-than', null, tao('span.chu-dong', null, e.chuTen, e.chuBac), e.chuMo, e.chuLuat));
  e.dung = tao('button.tron.hud-dung', { bam: ng.tamDung, 'aria-label': 'Tạm dừng', title: 'Tạm dừng (Esc)' }, icon('dung'));
  e.luotSo = tao('b.so'); e.luotChu = tao('span', null, 'lượt kéo');
  e.luot = tao('div.hud-luot.giay.nho', { role: 'status' }, e.luotSo, e.luotChu);
  e.co = tao('i.co'); e.them = tao('i.them'); e.moc = tao('span.moc');
  e.thanh = tao('div.thanh', { role: 'progressbar', 'aria-label': 'Sức ợ', 'aria-valuemin': '0', 'aria-valuemax': '100' }, e.co, e.them, e.moc);
  e.sucCo = tao('span'); e.sucThem = tao('b.suc-them'); e.sucDich = tao('span');
  e.suc = tao('div.hud-suc.giay.nho', null, tao('div.suc-chu', null, tao('span.lz', null, 'Sức ợ'), tao('span.suc-so', null, e.sucCo, e.sucThem, e.sucDich)), e.thanh);
  e.san = tao('div.hud-san');
  e.oBB = Array.from({ length: TUI_BAOBOI }, (_, i) => tao('button.o-bb', { bam: () => ng.xemBaoBoi(i) }));
  e.bb = tao('div.hud-bb', { 'aria-label': 'Bảo bối' }, e.oBB);
  e.loi = tao('div.hud-loi', { role: 'status' });
  e.xem = tao('button.hud-xem.giay.nho', { bam: () => dangXem && dangXem.uid && ng.moThe(dangXem.uid), hidden: true });
  e.duoiHang = tao('div.hud-hang', null, e.bb, e.loi, e.xem);
  e.cuSo = tao('b.so.dem'); e.cu = tao('button.nut.be.n-cu', { mau: 'var(--troi)', bam: () => ng.lam({ t: 'cu' }), title: 'Cù họng: đổi cả ba cái đuôi (phím Q)' }, icon('cu'), tao('span', null, 'Cù họng'), e.cuSo, phim('Q'));
  e.nha = tao('button.nut.be.n-nha', { mau: 'var(--hoe)', bam: () => ng.lam({ t: 'lui' }), title: 'Nhả ra: làm lại bước vừa nuốt (phím Z)' }, icon('nha'), tao('span', null, 'Nhả ra'), phim('Z'));
  e.mach = tao('button.nut.be.hud-mach', { mau: 'var(--hoe)', bam: ng.mach, title: 'Mách một nước' }, icon('mach'), tao('span', null, 'Mách'));
  e.lai = tao('button.nut.be.n-cu', { mau: 'var(--troi)', bam: ng.longLai, title: 'Lồng lại từ đầu' }, icon('lai'), tao('span', null, 'Lồng lại'));
  e.oSo = tao('span.o-so'); e.oThich = tao('span.o-thich');
  e.o = tao('button.nut-o', { bam: () => ng.lam({ t: 'o' }), title: 'Ợ! (phím cách)' }, tao('span.o-tia'), tao('span.o-dau'), tao('span.o-chu.lz', null, 'Ợ!'), e.oSo);
  e.nut = tao('div.hud-nut', null, e.cu, e.lai, tao('div.o-khung', null, e.o, e.oThich), e.nha);
  e.the = tao('aside.hud-the.giay', { 'aria-label': 'Thẻ con vật' });
  const goc = tao('div', { id: 'hud' }, e.chu, e.dung, e.luot, e.mach, e.suc, e.san, e.duoiHang, e.nut, e.the);

  goc.addEventListener('click', ev => { if (ev.detail && document.activeElement !== document.body) document.activeElement.blur(); });   // bấm nút bằng chuột xong thì trả phím cách về cho nút Ợ
  let m = null, vc = null, dangXem = null, tepTo = null, henLoi = 0, cotPhai = false, bbCu = '', vongDen = null;

  // ---------- Thanh sức ợ ----------
  // Thế Bụng có ba vạch sao, thang đo kéo tới vạch thứ ba; màn thường thì tới mục tiêu
  const tran = () => m.moc ? m.moc[2] : m.dich;
  function veThanh(coDiem, them) {
    const t = tran(), a = Math.min(1, coDiem / t), b = Math.min(1 - a, them / t);
    e.co.style.width = a * 100 + '%'; e.them.style.left = a * 100 + '%'; e.them.style.width = b * 100 + '%';
    e.thanh.setAttribute('aria-valuenow', Math.round(a * 100));
    e.sucCo.textContent = so(coDiem); e.sucDich.textContent = m.moc ? '' : '/ ' + so(m.dich);
    e.sucThem.textContent = them ? '+' + so(them) : '';
  }
  // Ý định "vong" do cảnh ợ phát ra: thanh dâng cùng nhịp với tiếng ợ
  function vong({ tu, den, ms = 700 }) {
    if (!m) return; vongDen = den; const t0 = performance.now();
    e.suc.classList.add('dang');
    (function chay(t) { if (vongDen !== den) return; const k = Math.min(1, (t - t0) / Math.max(1, ms)), q = 1 - (1 - k) ** 3; veThanh(tu + (den - tu) * q, 0); if (k < 1) requestAnimationFrame(chay); else { vongDen = null; e.suc.classList.remove('dang'); } })(t0);
  }

  function capNhat(moi, { giuVong = false } = {}) {
    if (moi) m = moi; if (!m) return;
    const i = oTep(m), goc_ = i >= 0 ? m.cho[i] : null;
    tepTo = goc_ && goc_.kids.length ? tinhTo(m, goc_) : null;
    const diem = tepTo ? tepTo.diem : 0, du = !!tepTo && m.diem + diem >= (m.moc ? m.moc[0] : m.dich), conThieu = (m.moc ? m.moc[0] : m.dich) - m.diem - diem;
    if (!giuVong && vongDen === null) veThanh(m.diem, diem);
    // lượt kéo: số to, đổi giọng khi sắp hết (chữ đổi chứ không chỉ đổi màu)
    e.luotSo.textContent = m.luot; e.luotChu.textContent = m.luot === 0 ? 'hết lượt!' : m.luot <= 2 ? 'lượt cuối' : 'lượt kéo';
    e.luot.classList.toggle('gap', m.luot <= 2); e.luot.hidden = !!m.moc; e.mach.hidden = e.lai.hidden = !m.moc;
    // nút Ợ
    e.o.classList.toggle('trong', !tepTo); e.o.classList.toggle('du', du); e.o.setAttribute('aria-disabled', String(!tepTo));
    e.oSo.textContent = tepTo ? so(diem) : ''; e.oSo.style.setProperty('--thu', tepTo ? Math.min(1, 5 / so(diem).length) : 1);
    e.oThich.textContent = !tepTo ? 'Cho ai đó nuốt Tép đã' : du ? (m.moc ? 'Đạt mốc rồi!' : 'Đủ để thoát rồi!') : `Còn thiếu ${so(conThieu)}`;
    e.suc.classList.toggle('du', du);
    // cù họng, nhả ra
    e.cuSo.textContent = m.cu; e.cu.classList.toggle('mo', m.cu <= 0); e.cu.hidden = !!m.moc;
    e.nha.classList.toggle('mo', !m.lui.length);
    // nhịp luật
    const nhip = nhipLuat(m).filter(x => !cotPhai || !x[2]); thay(e.chuLuat, nhip.length ? nhip.slice(0, cotPhai ? 3 : 1).map(([c]) => tao('span', null, c)) : cotPhai ? null : m.moc ? 'Chỉ được ợ một lần' : 'Bụng trống trơn, cứ thong thả');
    e.chuLuat.hidden = !e.chuLuat.childNodes.length;
    e.chu.classList.toggle('gap', nhip.some(x => x[1]));
    // bảo bối
    const bb = m.bb.join(); if (bb !== bbCu) { bbCu = bb; e.oBB.forEach((n, k) => { const id = m.bb[k]; n.classList.toggle('co', !!id); n.disabled = !id; n.title = id ? BAOBOI[id].ten + ': ' + BAOBOI[id].mo : ''; n.setAttribute('aria-label', id ? BAOBOI[id].ten : 'Ô trống'); thay(n, id && hinhBaoBoi(id, 40)); }); }
    e.duoiHang.classList.toggle('khongbb', !m.bb.length);
    if (dangXem) xem(dangXem); else if (cotPhai) veCot();
  }

  // ---------- Xem con đang trỏ ----------
  const theDuoi = d => {                                // cái đuôi: biết tên rồi thì kể, chưa thì để tò mò
    const sp = d.sp === 'voi' ? 'chuot' : d.sp, biet = !m.luat.toi && ng.daGap(d.sp);
    const trong = d.hang && m.bb.includes('den') ? tao('p', null, 'Đèn Pin soi thấy trong bụng nó: ' + (function k(h) { return h ? LOAI[h.sp].ten + (h.trong ? ' ngậm ' + k(h.trong) : '') : ''; })(d.hang)) : null;
    if (biet) return { sp, tao: () => { const t = theLoai(sp, d.sp === 'voi' ? null : m.the[d.cid], { px: 120 }); if (sp === 'chuot' && ng.daGap('voi')) t.append(tao('p.phu', null, 'Coi chừng: đuôi Voi trông y hệt đuôi Chuột.')); if (trong) t.append(trong); return t; } };
    return { sp: null, tao: () => tao('div.thecon', null, tao('div.hinhlon', null, hinhDuoi(d.sp, 130, d.vang ? { vang: 1 } : undefined)), tao('h3.ten', null, m.luat.toi ? 'Tối quá…' : 'Đuôi con gì đây?'), tao('p.phu', null, m.luat.toi ? 'Cú không bật đèn. Nhớ lại xem đuôi này của con nào.' : 'Chưa gặp con này bao giờ. Kéo xuống mới biết.'), trong) };
  };
  function veCot() {                                    // cột phải PC: con đang trỏ, không thì chính tổ của Tép
    let n = null;
    if (dangXem && dangXem.uid) n = theCon(m, dangXem.uid, { chon: id => xem({ uid: id }), px: 150 });
    else if (dangXem && m.duoi[dangXem.duoi]) n = theDuoi(m.duoi[dangXem.duoi]).tao();
    if (!n && tepTo) n = tao('div', null, tao('h3.cot-dau', null, 'Tổ của Tép'), theCon(m, tepTo.cay.uid, { chon: id => xem({ uid: id }), px: 130 }));
    if (!n) { // Tép nằm trơ: chỉ cách vào bụng, kèm tổ to nhất đang nằm ngoài (thứ đáng cho Tép chui vào) hoặc ba luật nhân
      const to = m.cho.filter(x => x && x.kids.length && x.sp !== 'tyhuu').map(x => [x, tinhTo(m, x).diem]).sort((p, q) => q[1] - p[1])[0];
      n = tao('div', null, tao('div.cho', null, hinhCon('tep', to ? 64 : 96), tao('p', null, m.luat.lon ? 'Lộn ruột: Tép bé nhất nên nuốt được hết. Cỡ 1 là khít nhất.' : 'Tép đang nằm trơ. Cho con to hơn đúng 1 cỡ nuốt là khít nhất.')),
        to ? [tao('h3.cot-dau', null, 'Tổ to nhất ngoài kia'), theCon(m, to[0].uid, { chon: id => xem({ uid: id }), px: 110 })] : tao('ul.vi-sao', null, [['×2', 'Mỗi lớp bụng nhân đôi mọi thứ bên trong'], ['+1', 'Vừa khít: to hơn đúng 1 cỡ'], ['+1', 'Căng bụng: nhét đủ sức chứa']].map(([x, chu]) => tao('li', null, tao('b.so', null, x), chu))));
    }
    thay(e.the, tao('div.cuon', null, n, m.moc ? null : conTrongHong(m, ng.daGap)));
  }
  function xem(d) {
    dangXem = d;
    if (cotPhai) { veCot(); return; }
    let ds = null;
    if (d && d.uid) {
      const t = timCon(m, d.uid); if (t) {
        const n = t.con, L = LOAI[n.sp], c = sucChua(m, n), tt = t.goc === n && n.kids.length ? tinhTo(m, n) : null;
        ds = [hinhTo(n, 44), tao('span.x-than', null, tao('span.x-ten', null, tao('b.lz', null, L.ten), tao('span', null, `cỡ ${n.co}`), tao('span', null, `hơi ${n.hoi}`), c ? tao('span', null, `bụng ${n.kids.length}/${c >= 90 ? '∞' : c}`) : null),
          tao('span.x-tai', null, n.chin ? 'Chín rồi, hết nuốt được ai.' : L.tai || (c ? `Ngậm con cỡ ${m.luat.lon ? n.co + 1 : n.co - 1} thì vừa khít.` : 'Hiền khô.'))), tt ? tao('span.trien', null, '×' + heSo(tt.cay.nhan * tt.cay.vo)) : null, icon('toi')];
      }
    } else if (d && m.duoi[d.duoi]) {
      const x = theDuoi(m.duoi[d.duoi]), L = x.sp && LOAI[x.sp], th = m.the[m.duoi[d.duoi].cid] || {};
      ds = [hinhDuoi(m.duoi[d.duoi].sp, 44), tao('span.x-than', null, tao('span.x-ten', null, tao('b.lz', null, L ? L.ten : m.luat.toi ? 'Tối quá…' : 'Đuôi con gì đây?'), L && tao('span', null, `cỡ ${L.co + (th.co || 0)}`), L && tao('span', null, `hơi ${L.hoi + (th.hoi || 0)}`)), tao('span.x-tai', null, L ? L.tai || 'Kéo xuống dùng được liền.' : m.luat.toi ? 'Nhớ lại xem đuôi này của con nào.' : 'Kéo xuống mới biết.'))];
    }
    e.xem.hidden = !ds; e.duoiHang.classList.toggle('dangxem', !!ds); if (ds) thay(e.xem, ds);
  }

  // ---------- Tép nói ----------
  // ms = 0: giữ tới khi được thay (bước dẫn tay); boQua: hiện thêm nút bỏ qua hướng dẫn
  function noi(chu, { ms = 4200, boQua = null } = {}) {
    clearTimeout(henLoi);
    if (!chu) { e.loi.classList.remove('hien'); return; }
    thay(e.loi, tao('span.mat', null, hinhCon('tep', 44)), tao('span.cau', null, tao('span', null, chu), boQua && tao('button.boqua', { bam: boQua, 'aria-label': 'Bỏ qua hướng dẫn' }, 'Bỏ qua')));
    e.loi.classList.toggle('giu', !ms); e.loi.classList.remove('hien'); void e.loi.offsetWidth; e.loi.classList.add('hien');
    if (ms) henLoi = setTimeout(() => e.loi.classList.remove('hien'), ms);
  }
  // nhấp nháy một nút của giao diện; riêng nút Ợ có thêm bàn tay chỉ vào
  let tay = null;
  function nhap(ten) {
    for (const [k, n] of [['cu', e.cu], ['nha', e.nha], ['o', e.o], ['lai', e.lai]]) n.classList.toggle('nhap', k === ten);
    if (ten === 'o' && !tay) { tay = tao('canvas.o-tay', { 'aria-hidden': 'true' }); const k = 2; tay.width = 96 * k; tay.height = 124 * k; tay.style.width = '96px'; tay.style.height = '124px'; const c = tay.getContext('2d'); c.scale(k, k); banTay(c, 26, 10, 1, 1); e.o.parentNode.append(tay); }
    if (ten !== 'o' && tay) { tay.remove(); tay = null; }
  }

  const boCuc = matchMedia('(min-width:940px) and (min-height:521px) and (min-aspect-ratio:6/5)');
  const doiBoCuc = () => { cotPhai = boCuc.matches; dangXem = null; e.xem.hidden = true; e.duoiHang.classList.remove('dangxem'); if (m) capNhat(); };
  boCuc.addEventListener('change', doiBoCuc);
  cotPhai = boCuc.matches;

  return {
    el: goc, capNhat, xem, noi, nhap, vong,
    vaoMan(m_, vc_, bac) {
      m = m_; vc = vc_; dangXem = null; vongDen = null; bbCu = ' '; noi(null); nhap(null);
      thay(e.chuHinh, hinhVatChu(vc.id, cotPhai ? 128 : 44)); e.chuTen.textContent = vc.ten; e.chuTen.classList.toggle('dai', vc.ten.length > 15); e.chuBac.textContent = bac; e.chuMo.textContent = vc.moTa;
      e.xem.hidden = true; e.duoiHang.classList.remove('dangxem'); goc.classList.toggle('la-the', !!m.moc); goc.classList.toggle('dayhoc', ng.dangDay());
      thay(e.moc, m.moc ? m.moc.map((x, i) => tao('i', { kieu: `left:${Math.min(100, x / m.moc[2] * 100)}%` }, icon('sao'))) : null);
      capNhat(m);
    },
    // vùng trống cho sân khấu, đo từ chính lưới HUD nên bố cục nào cũng khớp
    vung() { const r = e.san.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; },
    laCot: () => cotPhai,
    // bấm nút chưa dùng được: nói lý do ngay tại nút
    lac(ten) { const n = { o: e.o, cu: e.cu, lui: e.nha, keo: e.luot }[ten]; if (!n) return; n.classList.remove('lac'); void n.offsetWidth; n.classList.add('lac'); },
  };
}
