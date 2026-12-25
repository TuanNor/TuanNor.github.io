// CHỢ "BA GIÂY TỰ DO": mẹt hàng của Bà Ốc Sên giữa hai cái bụng. Giá cả, may rủi do core/chuyen.js quyết; ở đây chỉ bày ra và hỏi mua.
import * as X from '../core/chuyen.js';
import { LOAI } from '../data/loai.js';
import { BAOBOI, TUI_BAOBOI } from '../data/baoboi.js';
import { VIECBEP, OT } from '../data/viecbep.js';
import { tao, thay, moTo, nhan, icon, so, dau } from './dom.js';
import { hinhCon, hinhBaoBoi, hinhViec } from './hinh.js';
import { moTheLoai } from './the.js';
import { moThucDon, truocSau } from './thucdon.js';
import { moCoc } from './coc.js';
import { taoCanhCho } from './canhcho.js';

export const vay = n => tao('span.vay', null, so(n));
const giaNut = (gia, du, chu, bam) => tao('button.nut.be.gia' + (du ? '' : '.mo'), { mau: 'var(--hoe)', bam }, chu && tao('small', null, chu), vay(gia));
const dongDau = chu => tao('span.dongdau.lz', null, chu);

export function taoCho(ng) {
  const { am } = ng;
  let to = null, d = null, vayCu = null, cauTep = '';
  const canh = taoCanhCho();

  // Bà Ốc Sên nói một câu trong bong bóng cạnh sạp; câu rỗng nghĩa là lần này bà im
  const baNoi = ten => canh.noi(ng.tep.mieng.noi('ba_oc', ten));
  function hong(r) { const thieu = /vảy/.test(r.lyDo); am.phat(thieu ? 'het_tien' : 'lac'); nhan(r.lyDo, { lac: true }); if (thieu) baNoi('thieu_vay'); else if (/^Túi đầy/.test(r.lyDo)) baNoi('tui_day'); }
  function mua(loai, i, them) {
    const r = X.mua(d.c, loai, i, them); if (!r.ok) { hong(r); return false; }
    am.phat('mua'); d.ghi(); const e = r.sk[0];
    if (loai === 'ban') { ng.moGap(e.id); nhan(LOAI[e.id].ten + ' đi cùng bạn rồi!'); } else if (loai === 'bb') { ng.moBB(e.id); nhan('Đã giắt ' + BAOBOI[e.id].ten + ' vào túi.'); canh.noi(ng.hd.meoCho('bao_boi'), true); }
    ve(); if (!canh.dangNoi()) baNoi('mua'); return true;
  }

  // ---------- Từng món ----------
  const daCo = chu => dongDau(chu);
  function oBan(x, i) {
    const L = LOAI[x.sp], du = d.c.vay >= x.gia;
    const xem = () => { am.phat('nut'); const t = moTheLoai(x.sp, null, [x.het ? tao('p.phu', null, 'Đã đi cùng bạn.') : giaNut(x.gia, du, 'Rủ đi cùng', () => { if (mua('ban', i)) t.dong(); })]); };
    return tao('div.mon.ngang.ban-d' + (x.het ? '.het' : ''), null, tao('button.mon-hinh', { bam: xem, 'aria-label': 'Xem kỹ ' + L.ten }, hinhCon(x.sp, 78, x.khach ? { vang: 1 } : undefined)),
      tao('button.mon-chu', { bam: xem }, tao('b.lz', null, L.ten), tao('small.baso-n', null, `cỡ ${L.co} · hơi ${L.hoi} · chứa ${L.chua >= 90 ? '∞' : L.chua || 'không'}`), tao('small', null, (x.khach ? 'Khách quen, nửa giá. ' : '') + (L.tai || 'Không tài lẻ, được cái ngoan.'))), x.het ? daCo('Đã rủ') : giaNut(x.gia, du, '', () => mua('ban', i)));
  }
  // món nằm ngang: hình, tên, một câu tác dụng, nút giá
  const oNgang = (x, hinh, ten, mo, dau_, nut) => tao('div.mon.ngang' + (x.het ? '.het' : ''), null, tao('span.mon-hinh', null, hinh), tao('div.mon-chu', null, tao('b.lz', null, ten), tao('small', null, mo)), x.het ? daCo(dau_) : nut);
  const oBB = (x, i) => oNgang(x, hinhBaoBoi(x.id, 58), BAOBOI[x.id].ten, BAOBOI[x.id].mo, 'Đã giắt', giaNut(x.gia, d.c.vay >= x.gia, '', () => mua('bb', i)));
  function oViec(x, i) {
    const V = VIECBEP[x.id];
    const lam = () => {
      if (d.c.vay < x.gia) { hong({ lyDo: 'Không đủ vảy.' }); return; }
      am.phat('nut');
      moThucDon(d.c, { tieuDe: V.ten + ': chọn một con', loi: V.mo, meo: ng.hd.meoCho('viec_bep'), hop: cid => X.viecDuoc(d.c, x.id, cid), chon: cid => mua('viec', i, { cid }), xacNhan: g => tao('div.truocsau', null, hinhCon(g.sp, 48), tao('div', null, tao('b.lz', null, LOAI[g.sp].ten), truocSau(V, g.the))) });
    };
    return oNgang(x, hinhViec(x.id, 58), V.ten, V.mo, 'Xong', giaNut(x.gia, d.c.vay >= x.gia, '', lam));
  }
  function oOt(x) {
    const O = OT[x.id];
    const an = () => { const r = X.anOt(d.c, x.id); if (!r.ok) { hong(r); return; } am.phat('mua'); d.ghi(); nhan(`Xuýt xoa… được ${x.vay} vảy.`); ve(); const k = ng.hd.meoCho('ot'); if (k) canh.noi(k, true); else baNoi('ot'); };
    return oNgang(x, veOt(x.id), O.ten, O.mo, 'Cay!', tao('button.nut.be.gia' + (d.c.ot ? '.mo' : ''), { mau: 'var(--ma)', bam: an }, tao('small', null, 'Ăn, lấy'), vay(x.vay)));
  }
  function oCoc(coc) {
    const mo = () => { am.phat('nut'); moCoc({ c: d.c, meo: ng.hd.meoCho('coc'), am, ghi: d.ghi, xong: ve, moGap: ng.moGap, moBB: ng.moBB, mieng: ng.tep.mieng }); };
    return oNgang({}, hinhCon('coc', 72, { mo: coc.dong ? 0 : .5, nham: coc.dong ? 1 : 0 }), coc.dong ? 'Cóc ngậm mồm rồi' : coc.tang ? 'Cóc đang ngậm một món' : 'Chọc bụng cóc', coc.dong ? 'Chợ sau quay lại nhé.' : 'Chọc càng sâu món càng quý, mà càng dễ mất trắng. Tỉ lệ ghi sẵn.', '',
      coc.dong ? null : tao('button.nut.be.gia' + (!coc.tang && d.c.vay < coc.gia ? '.mo' : ''), { mau: 'var(--ma)', bam: mo }, coc.tang ? 'Xem món' : vay(coc.gia)));
  }
  function oTui() {                                      // cái túi: PC nằm cột trái, điện thoại nằm ngay trong mẹt bảo bối (CSS chọn)
    const c = d.c;
    const xem = id => () => {
      am.phat('nut');
      const ban = () => { X.banBB(c, id); am.phat('ban'); d.ghi(); t.dong(); ve(); baNoi('ban'); };
      const t = moTo({ lop: 'be', tieuDe: BAOBOI[id].ten, than: [tao('div.hinhlon', null, hinhBaoBoi(id, 120)), tao('p.tai', null, BAOBOI[id].mo)], chan: [tao('button.nut.gia', { mau: 'var(--sen)', bam: ban }, tao('small', null, 'Bán lại, lấy'), vay(X.giaBanBB(id)))] });
    };
    return tao('div.tui', null, tao('b.lz', null, `Túi ${c.bb.length}/${TUI_BAOBOI}`), tao('div.tui-hang', null, Array.from({ length: TUI_BAOBOI }, (_, i) => c.bb[i]
      ? tao('button.o-bb.co', { 'aria-label': BAOBOI[c.bb[i]].ten, title: BAOBOI[c.bb[i]].ten, bam: xem(c.bb[i]) }, hinhBaoBoi(c.bb[i], 40)) : tao('span.o-bb', { 'aria-hidden': 'true' }))));
  }
  const oKe = ke => tao('div.ke', null, tao('h3', null, tao('small', null, 'Mồm kế tiếp'), ke.ten, ke.trum ? tao('small.nhanh', null, 'trùm') : null), tao('p', null, ke.moTa), ke.ot && tao('p.cay', null, 'Ớt đang ngấm: ' + OT[ke.ot].mo),
    tao('div.ke-so', null, tao('span', null, 'cần ', tao('b.so', null, so(ke.dich)), ' sức ợ'), tao('span', null, tao('b.so', null, ke.luot), ' lượt kéo'), tao('span', null, tao('b.so', null, ke.cho), ' chỗ nằm')));

  // ---------- Bày mẹt ----------
  const vayE = tao('b.vay.vi', { role: 'status', 'aria-label': 'Vảy trong túi' });
  const muc = (ten, phu, lop, con) => tao('section.met.' + lop, null, tao('div.met-ten', null, tao('h3', null, ten), phu && tao('span.phu', null, phu)), tao('div.met-hang', null, con));
  function ve() {
    if (!to || !d.c.cho) return; const c = d.c, ch = c.cho, ke = X.thongTinMan(c), mo = d.moDan;
    thay(vayE, so(c.vay)); if (vayCu !== null && vayCu !== c.vay) { vayE.classList.remove('nay'); void vayE.offsetWidth; vayE.classList.add('nay'); } vayCu = c.vay;
    const cuon = [to.than, to.than.querySelector('.cho-hang')].map(e => e ? e.scrollTop : 0);      // vẽ lại xong thì đứng nguyên chỗ đang cuộn
    thay(to.than,
      tao('div.cho-tren', null, canh.el, oKe(ke),
        d.thuong && d.thuong.thuong.length ? tao('div.thuong', null, tao('b.lz', null, 'Vừa thoát, được'), d.thuong.thuong.map(([ly, x]) => tao('span', null, ly, ' ', tao('b.so', null, dau(x)))), cauTep && tao('i', null, 'Tép: ' + cauTep)) : null, oTui()),
      tao('div.cho-hang', null,
        muc('Bạn đường', 'rủ vào thực đơn', 'm-ban', ch.ban.map(oBan)),
        muc('Bảo bối', 'có tác dụng suốt chuyến', 'm-bb', [ch.bb.length ? ch.bb.map(oBB) : tao('p.phu', null, 'Hết món lạ rồi.'), oTui()]),
        mo >= 2 && muc('Việc bếp', 'sửa hẳn một con', 'm-viec', ch.viec.map(oViec)),
        mo >= 3 && muc('Cóc Nhả Của', 'tham thì thâm', 'm-coc', oCoc(ch.coc)),
        mo >= 3 && ch.ot && muc('Ăn Ớt', 'chịu cay, lấy vảy ngay', 'm-ot', ch.ot.map(oOt))));
    to.than.scrollTop = cuon[0]; const h = to.than.querySelector('.cho-hang'); if (h) h.scrollTop = cuon[1];
    nutDoi.hidden = mo < 2; nutDoi.classList.toggle('mo', c.vay < ch.giaDoi); thay(nutDoi, tao('span', null, 'Đổi mẹt'), vay(ch.giaDoi)); thay(nutTD, tao('span', null, 'Thực đơn'), tao('b.so', null, Object.keys(c.the).length));
    canh.dat(ke);
  }
  const nutDoi = tao('button.nut.be', { mau: 'var(--troi)', bam: () => { const r = X.doiMet(d.c); if (!r.ok) { hong(r); return; } am.phat('mua'); d.ghi(); ve(); to.than.querySelectorAll('.mon').forEach((e, i) => { e.style.animation = `nayvao .26s ${i * 22}ms var(--nay) backwards`; }); baNoi('doi_met'); } });
  const nutTD = tao('button.nut.be', { mau: 'var(--diep)', bam: () => { am.phat('nut'); moThucDon(d.c, { loi: 'Những con sẽ rơi xuống ở các bụng sau. Muốn lồng sâu thì đừng để hở bậc.' }); } });
  const nutDi = tao('button.nut.khoi.di', { bam: () => { am.phat('nut'); d.roi(); } }, 'Cho nuốt đi!');

  return {
    // du = {c, thuong, moDan 1..3 (chuyến đầu tiên mở dần cho khỏi ngợp), ghi(), roi()}
    mo(du) {
      if (to) to.dong(); d = du; vayCu = null; cauTep = du.thuong ? ng.tep.mieng.noi('o_to', null, true) : '';
      to = moTo({ lop: 'day.cho', khoa: true, nhan: 'Ba giây tự do', tieuDe: 'Ba giây tự do', canhDau: tao('div.dau-phai', null, vayE, tao('button.tron', { 'aria-label': 'Tạm dừng', bam: () => ng.tamDung() }, icon('dung'))), than: [], chan: [nutTD, nutDoi, nutDi] });
      ve(); canh.chay(); const k = ng.hd.meoCho('cho'); if (k) canh.noi(k, true); else baNoi('chao');
    },
    dong() { canh.dung(); if (to) { const x = to; to = null; x.dong(); } },
    ve, get dangMo() { return !!to; },
  };
}

// Quả ớt vẽ bằng SVG: mảng phẳng lệch bản in và nét khắc, hợp với các hình khác
const MAU_OT = { chithien: '#c4412a', hiem: '#d9632f', chuong: '#cf8a2e', xiem: '#93b557', bot: '#8a2f22' };
function veOt(id) {
  const beo = id === 'chuong', hinh = beo ? 'M16 24Q30 14 44 24Q48 44 38 52Q30 56 22 52Q12 44 16 24Z' : id === 'hiem' ? 'M22 20Q30 13 37 20Q39 34 30 47Q22 36 22 20Z' : 'M18 20Q30 12 38 20Q44 40 24 55Q28 40 18 20Z';
  const e = tao('span.ot'); e.innerHTML = `<svg viewBox="0 0 60 60" width="54" height="54" aria-hidden="true"><path transform="translate(1.6 1.4)" fill="${MAU_OT[id]}" d="${hinh}"/><g fill="none" stroke="#231a16" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="${hinh}"/><path d="${beo ? 'M30 24V48' : 'M31 25Q33 33 30 40'}" stroke-width="2.2"/><path fill="#4b8a69" d="M20 21Q28 10 38 20Q30 17 20 21Z"/><path d="M29 14Q30 7 37 5"/></g></svg>`;
  return e;
}
