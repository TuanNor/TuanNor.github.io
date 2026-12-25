// KẾT QUẢ: hết chuyến (lối trên / lối dưới) và hết một Thế Bụng. Nút chơi lại luôn là nút to nhất, chạm một phát là đi.
import { VATCHU } from '../data/vatchu.js';
import { THUCDON } from '../data/thucdon.js';
import { conKhoa } from '../data/mokhoa.js';
import { MAN_THUA, MAN_THANG, BAC_O, bacO } from '../data/loi.js';
import { diTiep } from '../core/chuyen.js';
import { chamThe, tinThe } from '../core/thebung.js';
import { theMo } from './manthe.js';
import { tao, moTo, so, icon } from './dom.js';
import { hinhCon, hinhBaoBoi, hinhVatChu } from './hinh.js';

const chonCau = ds => ds[Math.floor(Math.random() * ds.length)];
// hình và tên loại của một thứ vừa mở hoặc sắp mở
export const hinhMo = (x, px) => x.loai === 'loai' ? hinhCon(x.id, px) : x.loai === 'bb' ? hinhBaoBoi(x.id, px) : x.loai === 'thucdon' ? hinhCon(THUCDON[x.id].con[0][0], px)
  : tao('span.mo-chu.lz', { kieu: `width:${px}px;height:${px}px;font-size:${px * .5}px` }, x.loai === 'cay' ? x.id : '∞');
export const loaiMo = x => ({ loai: 'con mới', bb: 'bảo bối mới', thucdon: 'thực đơn mới', cay: 'độ cay mới', khongday: 'lối chơi mới' }[x.loai]);
export const hangTien = x => tao('div.tien', null, tao('span.tien-ten', null, x.moc), tao('b.so', null, so(x.tien[0]) + '/' + so(x.tien[1])), tao('span.thanhnho', null, tao('i', { kieu: `width:${x.tien[0] / x.tien[1] * 100}%` })));

export function taoKetQua(ng) {
  const o = (nhan, gia, them) => tao('div.kq-o', null, tao('small', null, nhan), tao('b.so', null, gia), them && tao('span', null, them));
  // đường đã đi: chín cái bụng, qua rồi thì tươi, chưa tới thì nhắm mắt chờ
  function duongDi(c, thang) {
    const qua = c.ky.thoat.length, ds = c.khongDay ? c.ky.thoat.slice(-9) : VATCHU.map(v => v.id);
    return tao('div.kq-duong', { 'aria-label': `Đã thoát ${qua} vật chủ` }, ds.map((id, i) => { const da = c.khongDay || i < qua; return tao('span' + (da ? '.qua' : i === qua && !thang ? '.ket' : ''), { title: VATCHU.find(v => v.id === id).ten }, hinhVatChu(id, 38, da ? undefined : { nham: 1 })); }));
  }
  return {
    chuyen(c, thang, moMoi, kyLucMoi) {
      const k = c.ky, bac = BAC_O[bacO(k.oMax)], M = thang ? MAN_THANG : MAN_THUA, vc = VATCHU.find(v => v.id === (c.man ? c.man.vc : 'caco'));
      const gan = conKhoa(ng.luu.so.tay, {}).filter(x => x.tien[0] > 0).sort((a, b) => b.tien[0] / b.tien[1] - a.tien[0] / a.tien[1]).slice(0, 2);
      const to = moTo({ lop: 'day.kq' + (thang ? '.thang' : '.thua'), khoa: true, nhan: M.tieu_de, than: [
        tao('div.kq-dau', null, tao('div.kq-hinh', null, thang ? hinhCon('tep', 160, { vui: 1 }) : hinhCon('tep', 140, { vui: -.6, xanh: .35 })), tao('div', null, tao('h2', null, M.tieu_de), tao('p.kq-phu', null, chonCau(M.phu).replaceAll('{ten}', vc.ten)), !thang && tao('p.phu', null, 'Tép: ' + ng.tep.mieng.noi('thua', null, true)))),
        tao('div.kq-so', null, o('Tiếng ợ to nhất', so(k.oMax), k.oMax ? bac.ten + (kyLucMoi ? ', kỷ lục mới!' : '') : 'chưa ợ phát nào'), o('Tổ sâu nhất', k.lopMax + ' lớp'), o('Đuôi đã kéo', so(k.keo))),
        duongDi(c, thang), c.khongDay ? tao('p.phu', null, `Không Đáy: xuống tới bụng thứ ${c.lop + 1}.`) : null,
        moMoi.length ? tao('section.kq-mo', null, tao('h3', null, 'Chuyến này mở được'), tao('div.kq-ds', null, moMoi.map(x => tao('div.kq-mon', null, hinhMo(x, 60), tao('b.lz', null, x.ten), tao('small', null, loaiMo(x)))))) : null,
        gan.length ? tao('section.kq-gan', null, tao('h3', null, 'Sắp mở được'), gan.map(hangTien)) : null,
      ], chan: [tao('button.nut', { bam: () => { to.dong(); ng.veBia(); } }, 'Về bìa'),
        thang && !c.khongDay ? tao('button.nut', { mau: 'var(--sim)', bam: () => { to.dong(); if (diTiep(c).ok) ng.diTiepKhongDay(c); } }, MAN_THANG.nut_khong_day) : null,
        tao('button.nut.khoi', { bam: () => { to.dong(); ng.chuyenMoi({ thucDon: c.thucDon, cay: c.cay, khongDay: c.tuDay === 0 ? 1 : 0 }); } }, M.nut)] });
      ng.am.phat(moMoi.length ? 'mo_khoa' : 'nut');
    },

    // Thế Bụng: 0–3 sao, lồng lại ngay hoặc sang thế kế
    the(i, m) {
      const sao = chamThe(i, m.diem), t = tinThe(i), cu = ng.luu.so.sao[i] || 0;
      if (sao > cu) { ng.luu.so.sao[i] = sao; ng.luu.luuSo(); }
      const to = moTo({ lop: 'be.kqthe', khoa: true, nhan: 'Kết quả', than: [
        tao('div.saobay', { 'aria-label': sao + ' sao' }, [0, 1, 2].map(k => tao('span' + (k < sao ? '.co' : ''), { kieu: `animation-delay:${.12 + k * .16}s` }, icon('sao')))),
        tao('h2', null, so(m.diem)), tao('p.phu', null, BAC_O[bacO(m.diem)].ten), tao('p', null, ng.tep.mieng.noi('the_bung', sao, true)),
        sao < 3 ? tao('p', null, `Mốc ${sao + 1} sao: `, tao('b.so', null, so(m.moc[sao]))) : t.ngo ? tao('p.tai', null, t.ngo) : null,
        sao === 0 && t.goi ? tao('p.tai', null, 'Mách nhỏ: ' + t.goi) : null,
      ], chan: [tao('button.nut', { bam: () => { to.dong(); ng.manThe(); } }, 'Chọn thế'), tao('button.nut', { mau: 'var(--hoe)', bam: () => { to.dong(); ng.van.the(i); } }, 'Lồng lại'),
        !sao || !theMo(ng.luu.so.sao, i + 1) ? null : tao('button.nut.khoi', { bam: () => { to.dong(); ng.van.the(i + 1); } }, 'Thế kế')] });
      for (let k = 0; k < sao; k++) setTimeout(() => ng.am.phat('sao', { bac: [0, 2, 3][k] }), 160 + k * 160);
    },
  };
}
