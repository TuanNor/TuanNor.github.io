// CÓC NHẢ CỦA: chọc bụng cóc, cóc ợ ra một món. Lấy luôn, hay nhét lại chọc tiếp để có món quý hơn với rủi ro ghi rõ.
import { cocChoc, cocLay, KINH_TE } from '../core/chuyen.js';
import { LOAI, TEN_HIEM } from '../data/loai.js';
import { BAOBOI } from '../data/baoboi.js';
import { tao, thay, moTo, nhan, ngu, so } from './dom.js';
import { hinhCon, hinhBaoBoi } from './hinh.js';
import { baSo } from './the.js';

const TANG = ['Con thường, hoặc ít vảy', 'Con ít gặp, hoặc bảo bối thường', 'Con hiếm, hoặc bảo bối ít gặp', 'Con huyền thoại, hoặc bảo bối hiếm'];
const tam = p => Math.round(p * 100) + '%';
const vay = n => tao('span.vay', null, so(n));

function theMon(q) {
  if (q.loai === 'vay') return tao('div.coc-mon', null, tao('div.hinhlon', null, tao('span.vay.to', null, so(q.n))), tao('h3', null, `${q.n} vảy`), tao('p.phu', null, 'Tiền tươi.'));
  if (q.loai === 'bb') return tao('div.coc-mon', null, hinhBaoBoi(q.id, 96), tao('h3', null, BAOBOI[q.id].ten), tao('p.phu', null, 'Bảo bối ' + TEN_HIEM[BAOBOI[q.id].hiem].toLowerCase()), tao('p', null, BAOBOI[q.id].mo));
  const L = LOAI[q.id]; return tao('div.coc-mon', null, hinhCon(q.id, 104), tao('h3', null, L.ten), tao('p.phu', null, 'Con ' + TEN_HIEM[L.hiem].toLowerCase()), baSo(L), L.tai && tao('p', null, L.tai));
}

export function moCoc({ c, am, ghi, xong, moGap, moBB, mieng, meo }) {
  const than = tao('div.coc'), chan = tao('div.coc-chan'); let ban = false, cau = mieng.noi('coc', 'chao');
  const to = moTo({ lop: 'coc-to', tieuDe: 'Cóc Nhả Của', than: [than], chan: [chan], khiDong: xong });
  const x = () => c.cho.coc;
  function ve(kieu) {
    const k = x(), q = k.mon, het = k.dong;
    thay(than, tao('div.coc-hinh' + (kieu ? '.' + kieu : ''), null, hinhCon('coc', q ? 104 : 140, { mo: het ? 0 : q ? .9 : .15, nham: het ? 1 : 0, phong: q ? 0 : .5, vui: het ? .8 : .2 })),
      cau && tao('p.coc-noi', null, cau),
      q ? theMon(q) : tao('p', null, het ? 'Cóc ngậm mồm rồi. Chợ sau quay lại nhé.' : 'Bụng cóc có bốn tầng của. Chọc một phát xem nó ợ ra cái gì.'), meo && !k.tang && !het && tao('p.loitep', null, 'Tép: ' + meo),
      tao('ol.coc-tang', null, TANG.map((t, i) => tao('li' + (k.tang === i + 1 ? '.day' : k.tang > i + 1 ? '.qua' : ''), null, tao('b.so', null, i + 1), tao('span', null, t), tao('small', null, i ? `${tam(KINH_TE.coc.mat[i])} mất trắng` : `${KINH_TE.coc.gia} vảy`)))));
    thay(chan, het ? tao('button.nut', { bam: () => to.dong() }, 'Về mẹt hàng')
      : q ? [tao('button.nut', { mau: 'var(--hoe)', bam: lay }, 'Lấy luôn'), k.tang < 4 ? tao('button.nut', { mau: 'var(--sen)', bam: choc }, tao('span', null, 'Nhét lại, chọc tiếp'), tao('small', null, `${tam(k.tyLeMat)} bị cóc nuốt mất`)) : null]
        : tao('button.nut.khoi' + (c.vay < k.gia ? '.mo' : ''), { bam: choc }, 'Chọc!', vay(k.gia)));
  }
  async function choc() {
    if (ban) return; const r = cocChoc(c); if (!r.ok) { am.phat('het_tien'); nhan(r.lyDo, { lac: true }); return; }
    ghi(); ban = true; am.phat('coc_choc'); if (r.sk[0].tang > 1 || r.sk[0].t === 'cocnuot') { cau = mieng.noi('coc', 'choc_tiep'); const e = than.querySelector('.coc-noi'); if (e) e.textContent = cau; } than.querySelector('.coc-hinh').classList.add('bichoc'); await ngu(420);
    const mat = r.sk[0].t === 'cocnuot'; am.phat(mat ? 'coc_nuot' : 'coc_nha'); cau = mieng.noi('coc', mat ? 'nuot_mat' : r.sk[0].tang >= 4 ? 'nha_het' : r.sk[0].tang === 3 ? 'nha_quy' : 'nha'); ban = false; ve(mat ? 'nuot' : 'nha');
  }
  function lay() {
    const q = x().mon, r = cocLay(c); if (!r.ok) { am.phat('lac'); nhan(r.lyDo, { lac: true }); return; }
    ghi(); am.phat('mua'); if (q.loai === 'ban') moGap(q.id); else if (q.loai === 'bb') moBB(q.id);
    nhan(mieng.noi('coc', 'lay', true));
    to.dong();
  }
  ve(); return to;
}
