// CÀI ĐẶT, TẠM DỪNG, CÁCH CHƠI, CHỌN CHUYẾN: các tờ giấy phụ quanh trò chơi.
import { tao, thay, moTo, hoi, nhan } from './dom.js';
import { hinhCon, hinhTo, hinhDuoi } from './hinh.js';
import { THUCDON } from '../data/thucdon.js';
import { DO_CAY } from '../data/mokhoa.js';
import { LOAI } from '../data/loai.js';

// ---------- Cài đặt ----------
export function moCaiDat(ng) {
  const D = ng.luu.caidat, doi = () => { ng.luu.luuCaiDat(); ng.apCaiDat(); };
  const keo = (ten, khoa, thu) => { const o = tao('input', { type: 'range', min: '0', max: '100', step: '5', value: String(D[khoa]), id: 'cd-' + khoa, 'aria-label': ten }), s = tao('b.so', null, D[khoa]); const to = () => o.style.setProperty('--phan', o.value + '%'); to(); o.addEventListener('input', () => { D[khoa] = +o.value; s.textContent = o.value; to(); doi(); }); o.addEventListener('change', () => thu && thu()); return tao('label.cd-hang', { for: 'cd-' + khoa }, tao('span', null, ten), o, s); };
  const gat = (ten, khoa, phu) => { const n = tao('button.gat', { role: 'switch', 'aria-checked': String(!!D[khoa]), bam: () => { D[khoa] = !D[khoa]; n.setAttribute('aria-checked', String(D[khoa])); ng.am.phat('nut'); doi(); } }, tao('i')); return tao('div.cd-hang', null, tao('span', null, ten, phu && tao('small', null, phu)), n); };
  const toc = tao('div.chonmot', { role: 'radiogroup', 'aria-label': 'Tốc độ cảnh ợ' }, ['Thường', 'Nhanh', 'Rất nhanh'].map((t, i) => { const n = tao('button', { role: 'radio', 'aria-checked': String(D.nhanh === i), bam: () => { D.nhanh = i; [...toc.children].forEach((x, k) => x.setAttribute('aria-checked', String(k === i))); ng.am.phat('nut'); doi(); } }, t); return n; }));
  const xoa = async () => { if (await hoi({ tieuDe: 'Xoá sạch thật à?', loi: 'Sổ Đuôi, kỷ lục, thứ đã mở khoá và chuyến đang đi sẽ mất hết, trên cả các máy khác của bạn. Không lấy lại được.', co: 'Xoá sạch', khong: 'Thôi, giữ lại', mau: 'var(--sen)' })) { ng.luu.xoaHet(); to.dong(); ng.veBia(); nhan('Sổ trắng tinh rồi. Làm lại từ đầu nhé.'); } };
  const to = moTo({ lop: 'vua', tieuDe: 'Cài đặt', than: [
    keo('Nhạc', 'nhac'), keo('Tiếng động', 'tieng', () => ng.am.phat('uc')),
    tao('div.cd-hang.doc', null, tao('span', null, 'Tốc độ cảnh ợ'), toc),
    gat('Giảm rung', 'giamRung', 'màn hình đỡ lắc, cảnh ợ ngắn lại'), gat('Chữ to', 'chuTo'),
    tao('div.cd-nut', null, tao('button.nut.be', { mau: 'var(--troi)', bam: () => { ng.am.phat('nut'); moCachChoi(ng); } }, 'Xem cách chơi'),
      tao('button.nut.be', { mau: 'var(--ma)', bam: async () => { to.dong(); ng.hocLai(); } }, 'Chơi lại phần hướng dẫn'), tao('button.nut.be', { mau: 'var(--sen)', bam: xoa }, 'Xoá dữ liệu')),
  ] });
  return to;
}

// ---------- Tạm dừng ----------
export function moTamDung(ng) {
  const v = ng.van, trong = v.dangTrongMan(), nut = (chu, mau, f) => tao('button.nut', { mau, bam: () => { ng.am.phat('nut'); f(); } }, chu);
  const to = moTo({ lop: 'be.dung', tieuDe: 'Nghỉ tay tí', khiDong: () => ng.s.tamDung(false), than: [tao('div.hinhlon', null, hinhCon('tep', 96, { nham: 1 })), tao('div.dscot', null,
    tao('button.nut.khoi', { bam: () => { ng.am.phat('nut'); to.dong(); } }, 'Chơi tiếp'),
    trong && nut('Xem lại luật', 'var(--troi)', () => { to.dong(); v.xemLuat(); }), nut('Cách chơi', 'var(--ma)', () => moCachChoi(ng)), nut('Cài đặt', 'var(--hoe)', () => moCaiDat(ng)),
    trong && v.theSo >= 0 && nut('Lồng lại từ đầu', 'var(--sen)', () => { to.dong(); v.lamLaiThe(); }), trong && v.theSo < 0 && nut('Chịu thua', 'var(--sen)', () => { to.dong(); v.chiuThua(); }),
    nut(v.theSo >= 0 ? 'Về bìa' : 'Về bìa (đã lưu)', 'var(--diep)', () => { to.dong(); ng.veBia(); }))] });
  ng.s.tamDung(true); return to;
}

// ---------- Cách chơi: bốn hình, mỗi hình một luật ----------
function moCachChoi(ng) {
  const N = (sp, ...kids) => ({ uid: 0, sp, co: LOAI[sp].co, kids }), tep = () => N('tep');
  const o = (hinh, dauSo, ten, chu) => tao('div.cach', null, tao('div.cach-hinh', null, hinh, dauSo && tao('span.trien', null, dauSo)), tao('div', null, tao('h3', null, ten), tao('p', null, chu)));
  moTo({ lop: 'vua', tieuDe: 'Cách chơi', than: [
    o(hinhDuoi('caro', 92), null, 'Kéo đuôi', 'Mỗi lần kéo tốn 1 lượt, một con rơi xuống bụng. Chơi nhiều thì thuộc đuôi con nào ra con nấy.'),
    o(hinhTo(N('ech', tep()), 104), '×2', 'Cho nuốt nhau', 'Kéo con nhỏ thả vào con to, hoặc chạm con nhỏ rồi chạm con to. Mỗi lớp bụng nhân đôi mọi thứ bên trong. Nuốt nhầm thì bấm Nhả ra.'),
    o(hinhTo(N('ran', N('ech', N('caro', N('nong', tep())))), 116), '×3', 'Vừa khít, căng bụng', 'To hơn đúng 1 cỡ là vừa khít: nhân thêm 1. Nhét đủ sức chứa là căng bụng: nhân thêm 1 nữa.'),
    o(hinhCon('ech', 104, { mo: 1, phong: .6 }), null, 'Ợ!', 'Tổ nào có Tép bên trong thì ợ được. Đủ sức ợ là thoát, chưa đủ thì Tép rơi lại, làm tiếp. Hết lượt kéo mà chưa đủ thì đi lối dưới.'),
    tao('p.phu.phimtat', null, 'Trên máy tính: 1 2 3 kéo đuôi, phím cách để ợ, Z nhả ra, Q cù họng, Esc tạm dừng.')] });
}

// ---------- Chọn thực đơn và độ cay trước khi đi (chỉ hiện khi đã mở thêm lựa chọn) ----------
export function moChonChuyen(ng, { khongDay = 0 } = {}) {
  const T = ng.luu.so.tay, C = ng.luu.so.chon; let td = T.moTD.includes(C.td) ? C.td : T.moTD[0], cay = Math.min(C.cay || 0, T.cay);
  const hop = tao('div.dscot'), veLai = () => thay(hop,
    tao('h3', null, 'Đi với ai?'), tao('div.chon-td', { role: 'radiogroup' }, Object.keys(THUCDON).map(id => { const D = THUCDON[id], mo = T.moTD.includes(id); return tao('button.o-td' + (id === td ? '.dang' : '') + (mo ? '' : '.khoa'), { role: 'radio', 'aria-checked': String(id === td), disabled: !mo, bam: () => { td = id; ng.am.phat('nut'); veLai(); } }, tao('span.td-hinh', null, D.con.slice(0, 4).map(([sp]) => mo ? hinhCon(sp, 38) : hinhDuoi(sp, 38))), tao('span', null, tao('b.lz', null, mo ? D.ten : 'Chưa mở'), tao('small', null, mo ? D.mo : 'Xem mốc mở khoá trong Sổ Đuôi.'))); })),
    T.cay > 0 && [tao('h3', null, 'Độ cay'), tao('div.chonmot', { role: 'radiogroup' }, Array.from({ length: T.cay + 1 }, (_, i) => tao('button', { role: 'radio', 'aria-checked': String(i === cay), bam: () => { cay = i; ng.am.phat('nut'); veLai(); } }, i))), tao('div.phu', null, cay ? DO_CAY.slice(1, cay + 1).map(x => tao('p', null, x.mo)) : DO_CAY[0].mo)]);
  veLai();
  const to = moTo({ lop: 'vua', tieuDe: khongDay ? 'Xuống Không Đáy' : 'Chuyến mới', than: [hop], chan: [tao('button.nut.khoi', { bam: () => { Object.assign(C, { td, cay }); ng.luu.luuSo(); to.dong(); ng.chuyenMoi({ thucDon: td, cay, khongDay }); } }, 'Lên đường!')] });
  return to;
}
