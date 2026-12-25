// TÉP LẨM BẨM: nhìn chuyện vừa xảy ra rồi chọn một câu trong data/loi.js. Nói thưa thôi, nhưng chuyện lạ (voi giả chuột,
// huyền thoại, ợ xong một phát) thì luôn có câu. Bước dẫn tay và mẹo được ưu tiên: đang có chúng thì Tép im.
import { LOAI } from '../data/loai.js';
import { taoMieng } from '../data/loi.js';
import { duyet, choTrong, coTep } from '../core/luat.js';

const NGHI = 7000;                                       // giữa hai câu thường cách nhau ít nhất bấy lâu
export function taoTepNoi(ng) {
  const mieng = taoMieng(Math.random);
  let luc = 0, lopCu = 0;
  function noi(loai, nhanh = null, chac = false) { const c = mieng.noi(loai, nhanh, chac); if (c) { luc = performance.now(); ng.hud.noi(c); ng.am.phat('tep_noi'); } return c; }

  // sự kiện → [loại lời, có phải chuyện lạ không]
  function chon(e, m) {
    if (e.t === 'roi') {
      const con = e.con; if (e.nguon === 'luoi') return ['luoi']; if (e.nguon === 'soi') return ['soi']; if (e.nguon !== 'keo') return null;
      if (con.sp === 'voi') return ['voi_chuot', 1]; if (LOAI[con.sp].hiem === 3) return ['huyen_thoai', 1];
      return con.vang ? ['duoi_vang', 1] : con.kids.length && con.sp !== 'sau' ? ['no_san'] : con.co >= 7 ? ['con_to'] : null;
    }
    if (e.t === 'nuot' && !e.tu_dong) {
      const y = m.cho[e.vao]; if (!y) return null;
      if (coTep(y)) { const n = e.lop >= 8 ? 8 : e.lop >= 6 ? 6 : e.lop >= 4 ? 4 : 0; if (n > lopCu) { lopCu = n; return ['sau' + n, 1]; } }
      let lech = 0; duyet(y, x => { if (x.uid === e.uid) lech = Math.abs(y.co - x.co); });
      return e.khit ? ['khit'] : e.cang ? ['cang'] : lech >= 3 ? ['long'] : null;
    }
    if (e.t === 'o') { lopCu = 0; if (e.tong >= e.dich) return null; return e.to.diem > (ng.luu.so.tay.ky.oMax || 0) && e.to.diem >= 900 ? ['ky_luc', 1] : [e.to.diem < e.dich * .25 ? 'o_yeu' : 'o_vua', 1]; }
    if (e.t === 'trieu') return e.di.length ? ['troi'] : null;
    if (e.t === 'gai') return [e.ly === 'bop' ? 'bop' : 'gai', 1];
    return { cu: ['cu_hong'], khep: ['khep'], nuong: ['nuong'], tyhuu: ['ty_huu', 1], lui: ['nha_ra'], hoarong: ['hoa_rong', 1] }[e.t] || null;
  }
  return {
    mieng, noi,
    vaoMan(m) { lopCu = 0; if (m.ot) noi('an_ot'); else noi('bi_nuot', m.vc); },
    xet(sk, m) {
      if (m.xong) return; const nghi = performance.now() - luc > NGHI;
      for (const e of [...sk].reverse()) { const c = chon(e, m); if (c && (c[1] || nghi) && noi(c[0])) return; }
      if (!nghi || !sk.some(e => e.t === 'keo')) return;
      if (m.luot === 2) noi('con2'); else if (m.luot > 0 && !choTrong(m).length) noi('het_cho');
    },
  };
}
