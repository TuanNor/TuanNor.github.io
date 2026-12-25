// CHỌN THẾ BỤNG: tám chương, mỗi chương năm thế. Hai chương đầu mở sẵn; chương sau cần đủ 9 sao ở hai chương liền trước,
// nên kẹt một thế thì vẫn còn chín thế khác để đi vòng.
import { soThe, tinThe } from '../core/thebung.js';
import { tao, moTo, icon } from './dom.js';

const CHUONG = ['Bụng Cá Cờ', 'Bụng Ếch', 'Bụng Bò', 'Bụng Rắn', 'Bụng Cá Sấu', 'Lộn ruột', 'Bụng Cá Voi', 'Bụng Rồng'], MOI = 5, CAN = 9;
const saoChuong = (sao, c) => Array.from({ length: MOI }, (_, k) => sao[c * MOI + k] || 0).reduce((a, b) => a + b, 0);
const thieuSao = (sao, c) => c < 2 ? 0 : Math.max(0, CAN - saoChuong(sao, c - 1) - saoChuong(sao, c - 2));
export const theMo = (sao, i) => i < soThe() && !thieuSao(sao, Math.floor(i / MOI));

export function moThe(ng) {
  const S = ng.luu.so.sao, n = soThe(), tong = Object.values(S).reduce((a, b) => a + b, 0);
  const o = i => {
    const s = S[i] || 0, mo = theMo(S, i);
    return tao('button.o-the' + (mo ? '' : '.khoa') + (s ? '.xong' : ''), { disabled: !mo, 'aria-label': `Thế ${i + 1}, ${mo ? tinThe(i).ten : 'chưa mở'}, ${s} sao`, title: mo ? tinThe(i).ten : 'Chưa mở', bam: () => { ng.am.phat('nut'); to.dong(); ng.van.the(i); } },
      tao('b.so', null, i + 1), mo ? tao('span.basao', null, [0, 1, 2].map(k => icon('sao', k < s ? 'co' : ''))) : icon('khoa'));
  };
  const chuong = CHUONG.map((ten, c) => { const thieu = thieuSao(S, c); return tao('section.chuong' + (thieu ? '.khoa' : ''), null, tao('h3', null, `${c + 1}. ${ten}`, tao('small', null, thieu ? `cần thêm ${thieu} sao` : `${saoChuong(S, c)}/${MOI * 3} sao`)), tao('div.luoi-the', null, Array.from({ length: Math.max(0, Math.min(MOI, n - c * MOI)) }, (_, k) => o(c * MOI + k)))); });
  const to = moTo({ lop: 'rong', tieuDe: 'Thế Bụng', canhDau: tao('span.tongsao', null, icon('sao'), tao('b.so', null, `${tong}/${n * 3}`)), than: [tao('p.phu', null, 'Con vật có sẵn, chỉ được ợ một lần. Lồng sao cho to nhất? Hai chương liền nhau gom đủ 9 sao thì mở chương kế.'), tao('div.ds-chuong', null, chuong)] });
  return to;
}
