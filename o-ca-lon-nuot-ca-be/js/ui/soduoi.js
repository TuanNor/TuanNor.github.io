// SỔ ĐUÔI: album mọi loài (chưa gặp thì chỉ thấy cái đuôi), bảo bối, vật chủ đã thoát, kỷ lục và các mốc mở khoá.
import { LOAI } from '../data/loai.js';
import { BAOBOI } from '../data/baoboi.js';
import { VATCHU } from '../data/vatchu.js';
import { conKhoa } from '../data/mokhoa.js';
import { SO_DUOI, PHU_DE_BB, BAC_O, bacO } from '../data/loi.js';
import { tao, thay, moTo, so, icon } from './dom.js';
import { hinhCon, hinhDuoi, hinhBaoBoi, hinhVatChu } from './hinh.js';
import { theLoai } from './the.js';
import { hangTien } from './ketqua.js';

export function moSoDuoi(ng, trangDau = 'duoi') {
  const S = ng.luu.so, tay = S.tay, khoa = conKhoa(tay, {}), mocCua = (loai, id) => khoa.find(x => x.loai === loai && x.id === id);
  const dsLoai = Object.keys(LOAI).filter(id => LOAI[id].hiem >= 0 || id === 'tep').sort((a, b) => LOAI[a].co - LOAI[b].co);
  const dsBB = Object.keys(BAOBOI).sort((a, b) => BAOBOI[a].hiem - BAOBOI[b].hiem);
  const gap = dsLoai.filter(id => S.loai[id] || id === 'tep').length, cam = dsBB.filter(id => S.bb[id]).length, thoat = VATCHU.filter(v => S.vatchu[v.id]).length;

  // ---------- từng trang ----------
  function xemLoai(id) {
    ng.am.phat('nut'); const biet = S.loai[id] || id === 'tep', x = mocCua('loai', id);
    if (biet) { const t = theLoai(id, null, { px: 150 }); t.append(tao('p.loitep', null, SO_DUOI[id])); const n = tay.gap[id]; if (n) t.append(tao('p.phu', null, `Đã gặp ${so(n)} lần.`)); moTo({ lop: 'xemcon', nhan: LOAI[id].ten, than: [t] }); return; }
    moTo({ lop: 'xemcon', nhan: 'Chưa gặp', than: [tao('div.thecon', null, tao('div.hinhlon', null, hinhDuoi(id === 'voi' ? 'chuot' : id, 170)), tao('h3.ten', null, 'Đuôi con gì đây?'), x ? [tao('p', null, 'Chưa chịu ra mặt. Muốn nó lang thang trong họng thì:'), hangTien(x)] : tao('p', null, 'Nó đang ở đâu đó trong họng. Cứ kéo là gặp.'))] });
  }
  const trang = {
    duoi: ['Đuôi', `${gap}/${dsLoai.length}`, () => tao('div.album', null, dsLoai.map(id => {
      const biet = S.loai[id] || id === 'tep', x = !biet && mocCua('loai', id);
      return tao('button.o-album' + (biet ? '' : '.chua'), { bam: () => xemLoai(id), 'aria-label': biet ? LOAI[id].ten : 'Chưa gặp' }, biet ? hinhCon(id, 68) : hinhDuoi(id === 'voi' ? 'chuot' : id, 68), tao('b.lz', null, biet ? LOAI[id].ten : '?'), biet ? tao('small', null, 'cỡ ' + LOAI[id].co) : x ? icon('khoa') : tao('small', null, 'chưa gặp'));
    }))],
    bb: ['Bảo bối', `${cam}/${dsBB.length}`, () => tao('div.album.rongra', null, dsBB.map(id => {
      const biet = S.bb[id], x = mocCua('bb', id), B = BAOBOI[id];
      const xem = () => { ng.am.phat('nut'); moTo({ lop: 'be', tieuDe: biet || !x ? B.ten : 'Chưa mở', than: [tao('div.hinhlon' + (biet ? '' : '.toi'), null, hinhBaoBoi(id, 120)), biet || !x ? [tao('p.tai', null, B.mo), tao('p.loitep', null, PHU_DE_BB[id])] : [tao('p', null, 'Muốn bà Ốc Sên bày món này ra mẹt thì:'), hangTien(x)]] }); };
      return tao('button.o-album' + (biet ? '' : '.chua'), { bam: xem, 'aria-label': biet || !x ? B.ten : 'Chưa mở' }, hinhBaoBoi(id, 60), tao('b.lz', null, biet || !x ? B.ten : '?'), x ? icon('khoa') : tao('small', null, biet ? 'đã cầm' : 'chưa cầm'));
    }))],
    vc: ['Vật chủ', `${thoat}/9`, () => tao('div.ds-vc', null, VATCHU.map((v, i) => { const n = S.vatchu[v.id] || 0, biet = n || S.thay['vao_' + v.id]; return tao('div.dong-vc' + (biet ? '' : '.chua'), null, biet ? hinhVatChu(v.id, 62) : tao('span.mo-chu.lz', { kieu: 'width:62px;height:62px;font-size:34px' }, '?'), tao('div', null, tao('b.lz', null, `${i + 1}. ${biet ? v.ten : 'Chưa biết là ai'}`), tao('p', null, biet ? v.moTa : 'Có thứ gì đó to hơn đang há mồm chờ.')), n ? tao('span.dongdau.lz', null, n > 1 ? 'Thoát ×' + n : 'Đã thoát') : null); }))],
    ky: ['Kỷ lục', '', () => { const k = tay.ky, t = tay.tong, sao = Object.values(S.sao).reduce((a, b) => a + b, 0); return tao('div.ky', null,
      [['Tiếng ợ to nhất', so(k.oMax || 0), k.oMax ? BAC_O[bacO(k.oMax)].ten : ''], ['Tổ sâu nhất', (k.lopMax || 0) + ' lớp'], ['Tổ đông nhất', (k.conMax || 0) + ' con'], ['Khít liền nhau', (k.khitMax || 0) + ' lớp'], ['Số chuyến', so(t.chuyen || 0)], ['Lối trên', so(t.thang || 0) + ' lần'], ['Đuôi đã kéo', so(t.keo || 0)], ['Sao Thế Bụng', so(sao)], ['Đuôi vàng', so(t.vang || 0)]].map(([a, b, c]) => tao('div.kq-o', null, tao('small', null, a), tao('b.so', null, b), c && tao('span', null, c))),
      khoa.length ? tao('section.ds-moc', null, tao('h3', null, 'Còn mở được nữa'), khoa.map(hangTien)) : null); }],
  };

  // ---------- thẻ trang ----------
  const than = tao('div.trang-so'), nut = {};
  const lat = ten => { for (const k in nut) { nut[k].classList.toggle('dang', k === ten); nut[k].setAttribute('aria-selected', String(k === ten)); } thay(than, trang[ten][2]()); than.closest('.to-than')?.scrollTo(0, 0); };
  const the = tao('div.thetrang', { role: 'tablist' }, Object.entries(trang).map(([k, [ten, dem]]) => (nut[k] = tao('button.the-t', { role: 'tab', bam: () => { ng.am.phat('nut'); lat(k); } }, tao('b.lz', null, ten), dem && tao('small', null, dem)))));
  const to = moTo({ lop: 'rong.soduoi', tieuDe: 'Sổ Đuôi', than: [the, than] }); lat(trangDau); return to;
}
