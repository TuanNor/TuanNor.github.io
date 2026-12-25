// THẺ CON VẬT: hình lớn, cỡ, hơi, bụng chứa, số nhân và VÌ SAO, tài lẻ, rồi từng lớp bên trong. Dùng cho cột phải PC và tờ giấy trên điện thoại.
import { LOAI, TEN_HIEM } from '../data/loai.js';
import { tinhTo, sucChua } from '../core/luat.js';
import { tao, thay, so, dau, icon, moTo, heSo } from './dom.js';
import { hinhCon, hinhTo, hinhDuoi } from './hinh.js';

const timCay = (cay, uid) => { if (cay.uid === uid) return cay; for (const k of cay.kids) { const r = timCay(k, uid); if (r) return r; } return null; };
function timDuong(con, uid) { if (con.uid === uid) return [con]; for (const k of con.kids) { const r = timDuong(k, uid); if (r) return [con, ...r]; } return null; }
export function timCon(m, uid) { for (let i = 0; i < m.cho.length; i++) { const n = m.cho[i], d = n && timDuong(n, uid); if (d) return { goc: n, o: i, duong: d, con: d[d.length - 1] }; } return null; }

export const o = (nhan, gia, them) => tao('span.o', null, tao('small', null, nhan), tao('b.so', null, gia), them && tao('i', null, them));
// ba con số căn bản của một loài; the = phần chỉnh trong thực đơn
export function baSo(L, the = {}) {
  const co = L.co + (the.co || 0), hoi = L.hoi + (the.hoi || 0), chua = Math.max(L.chua ? 1 : 0, L.chua + (the.chua || 0));
  return tao('div.baso', null, o('cỡ', co), o('hơi', hoi), o('bụng chứa', chua ? (chua >= 99 ? 'vô tận' : chua) : 'không'));
}

// Câu nhân của một cái bụng: ×4 = 2 một lớp bụng + 1 vừa khít + 1 căng bụng; thiếu gì thì nói luôn cách kiếm
function vangNhan(m, n, cay) {
  const chua = sucChua(m, n), khitVoi = m.luat.lon ? n.co + 1 : n.co - 1, ds = [];
  for (const [ly, x] of cay.nhanCT) ds.push(tao('li.co', null, tao('b.so', null, ds.length ? '+' + heSo(x) : heSo(x)), ly));
  if (!cay.khit) ds.push(tao('li.chua', null, tao('b.so', null, '?'), `Chưa khít: cần một con cỡ ${khitVoi}`));
  if (!cay.cang && chua < 90) ds.push(tao('li.chua', null, tao('b.so', null, '?'), `Chưa căng: còn chứa ${chua - n.kids.length} con`));
  return tao('ul.vi-sao', null, ds);
}

export function theCon(m, uid, { chon, px = 150 } = {}) {
  const t = timCon(m, uid); if (!t) return null;
  const { goc, duong, con: n } = t, L = LOAI[n.sp], to = tinhTo(m, goc), cay = timCay(to.cay, uid), chua = sucChua(m, n), cha = duong[duong.length - 2];
  const cong = cay.hoiCong.map(([ly, x]) => `${dau(x)} ${ly}`).join(', ');
  const khitVoi = m.luat.lon ? n.co + 1 : n.co - 1;
  const than = tao('div.thecon');
  if (cha && chon) than.append(tao('button.raingoai', { bam: () => chon(cha.uid) }, icon('ve'), 'Đang nằm trong bụng ' + LOAI[cha.sp].ten));
  than.append(tao('div.hinhlon', null, hinhTo(n, px), n.kids.length ? tao('span.trien', { title: 'Số nhân của bụng này' }, '×' + heSo(cay.nhan * cay.vo)) : null),
    tao('h3.ten', null, L.ten, n.chin ? tao('small.nhanh', null, 'chín rồi') : null, n.vang ? tao('small.nhanh.vang', null, 'khách quý') : null),
    tao('div.baso', null, o('cỡ', n.co), o('hơi', cay.hoi, cong && `(gốc ${n.hoi})`), o('bụng', chua ? `${n.kids.length}/${chua >= 90 ? '∞' : chua}` : 'không')));
  if (cong) than.append(tao('p.phu', null, 'Hơi cộng thêm: ' + cong + '.'));
  if (L.tai) than.append(tao('p.tai', null, tao('b', null, 'Tài lẻ: '), L.tai));
  if (n.chin) than.append(tao('p.phu', null, 'Chín thơm: hơi gấp ba, nhưng hết nuốt được ai.'));
  if (n.kids.length) {
    const trong = cay.tong - cay.hoi;
    than.append(tao('h4', null, 'Bụng này đáng bao nhiêu?'),
      tao('p.tinh', null, tao('span', null, `hơi ${so(cay.hoi)}`), ' + ', tao('span', null, `trong bụng ${so(trong)}`), ' = ', tao('b.so', null, so(cay.tong))),
      vangNhan(m, n, cay),
      tao('p.tinh.ra', null, `${so(cay.tong)} × ${heSo(cay.nhan)}${cay.vo > 1 ? ' × ' + cay.vo + ' (vỏ)' : ''} = `, tao('b.so', null, so(cay.v))));
    for (const [ly, , x] of cay.lap) than.append(tao('p.phu', null, `${ly}: tính thêm ${so(x)}.`));
    if (n === goc && to.he.length) than.append(tao('p.tinh.ra', null, 'Cả lần ợ: ', to.he.map(([ly, x]) => `${ly} ×${heSo(x)}`).join(', '), ' = ', tao('b.so', null, so(to.diem))));
    than.append(tao('h4', null, 'Trong bụng'), tao('div.dstrong', null, cay.kids.map(k => {
      const con = n.kids.find(x => x.uid === k.uid);
      return tao('button.dong', { bam: chon ? () => chon(k.uid) : null }, hinhCon(k.sp, 40, k.chin ? { chin: 1 } : undefined),
        tao('span', null, tao('b', null, LOAI[k.sp].ten), tao('small', null, `cỡ ${k.co} · hơi ${k.hoi}`)), con.kids.length ? tao('span.trien', null, '×' + heSo(k.nhan * k.vo)) : null, tao('b.so', null, so(k.v)), con.kids.length || LOAI[k.sp].tai ? icon('toi') : null);
    })));
  } else if (chua && !n.chin) than.append(tao('p.phu', null, khitVoi >= 0 && khitVoi <= 9 ? `Ngậm con cỡ ${khitVoi} thì vừa khít.` : 'Bụng đang rỗng.'));
  return than;
}

// Thẻ một loài (sổ tay, chợ, thực đơn): the = {co, hoi, chua} phần chỉnh thêm
export function theLoai(sp, the, { px = 130, duoi = true } = {}) {
  const L = LOAI[sp];
  return tao('div.thecon', null, tao('div.hinhlon', null, hinhCon(sp, px), duoi && L.hiem >= 0 ? tao('span.duoinho', { title: 'Đuôi của nó' }, hinhDuoi(sp, 64)) : null),
    tao('h3.ten', null, L.ten, L.hiem > 0 ? tao('small.nhanh', null, TEN_HIEM[L.hiem].toLowerCase()) : null), baSo(L, the),
    L.tai ? tao('p.tai', null, tao('b', null, 'Tài lẻ: '), L.tai) : tao('p.phu', null, 'Không có tài lẻ gì, được cái ngoan.'),
    L.chua > 0 && L.co > 0 ? tao('p.phu', null, `Ngậm con cỡ ${L.co + ((the && the.co) || 0) - 1} thì vừa khít.`) : null);
}

// Mở thành tờ giấy; chạm một lớp trong bụng thì lật tiếp vào con đó
export function moTheCon(m, uid) {
  const vo = tao('div'); const lat = id => { const t = theCon(m, id, { chon: lat, px: 170 }); if (t) { thay(vo, t); vo.closest('.to-than')?.scrollTo(0, 0); } };
  const to = moTo({ lop: 'xemcon', nhan: 'Xem con vật', than: [vo] }); lat(uid); return to;
}
export const moTheLoai = (sp, the, chan) => moTo({ lop: 'xemcon', nhan: LOAI[sp].ten, than: [theLoai(sp, the, { px: 170 })], chan });
