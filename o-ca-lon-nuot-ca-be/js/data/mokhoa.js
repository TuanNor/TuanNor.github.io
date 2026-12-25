// MỞ KHOÁ: chơi tới mốc nào thì mở thêm con mới, bảo bối mới, thực đơn mới, độ cay, Không Đáy. Hàm ở đây đều thuần: không sửa đầu vào.
// soTay = cuốn sổ giữ qua mọi chuyến (giao diện cất vào bộ nhớ máy). ky = số liệu của chuyến đang chơi (core/chuyen.js ghi).
import { LOAI, MO_SAN } from './loai.js';
import { BAOBOI } from './baoboi.js';
import { THUCDON, THUCDON_DAU } from './thucdon.js';

export const MO_SAN_BB = ['thuoc', 'quan', 'aobo', 'mam', 'men', 'keo', 'khan', 'com', 'phao', 'ruot', 'long', 'gang', 'giapha', 'rang', 'doi'];

// Độ cay cộng dồn: chọn cay 3 là chịu cả 1, 2, 3.
export const DO_CAY = [
  { ten: 'Không cay', mo: 'Chuyến đi bình thường.' },
  { ten: 'Cay 1',     mo: 'Vật chủ nào cũng cần sức ợ cao gấp rưỡi.',      heso: 1.5 },
  { ten: 'Cay 2',     mo: 'Thoát mỗi màn được ít đi 1 vảy.',               vay: -1 },
  { ten: 'Cay 3',     mo: 'Không được cù họng nữa.',                    cu: -2 },
  { ten: 'Cay 4',     mo: 'Ba vật chủ trùm bớt 3 lượt kéo.',               luotTrum: -3 },
  { ten: 'Cay 5',     mo: 'Sức ợ cần đạt cao gấp ba chuyến bình thường.', heso: 2 },
];

// Mốc: do = số liệu trong ky, can = cần bao nhiêu, don = cộng dồn qua mọi chuyến; thoat = phải thoát được vật chủ này.
const moc = (loai, id, cau, dk) => ({ loai, id, moc: cau, ...dk });
export const MOC = [
  moc('bb', 'ga',      'Ợ 3 lần trong một màn',                          { do: 'oMotMan', can: 3 }),
  moc('thucdon', 'hangsau', 'Ợ một tổ sâu 5 lớp',                        { do: 'lopMax', can: 5 }),
  moc('bb', 'thang',   'Ợ một tổ có 4 lớp vừa khít liền nhau',           { do: 'khitMax', can: 4 }),
  moc('loai', 'muoi',  'Kéo tổng cộng 60 cái đuôi',                      { do: 'keo', can: 60, don: 1 }),
  moc('loai', 'cao',   'Thoát khỏi bụng Rắn',                            { thoat: 'ran' }),
  moc('bb', 'den',     'Gặp 5 con đã ăn no rồi mới rơi',                 { do: 'hang', can: 5, don: 1 }),
  moc('loai', 'noc',   'Ợ một tổ có 4 cái bụng căng',                    { do: 'cangMax', can: 4 }),
  moc('thucdon', 'okien', 'Ợ một tổ có 8 con',                           { do: 'conMax', can: 8 }),
  moc('loai', 'nhong', 'Thoát khỏi bụng Cú Mèo',                         { thoat: 'cu' }),
  moc('bb', 'ong',     'Thoát một màn mà còn thừa 5 lượt kéo',           { do: 'thuaMax', can: 5 }),
  moc('loai', 'coc',   'Ợ 4 lần trong một màn',                          { do: 'oMotMan', can: 4 }),
  moc('loai', 'khi',   'Ợ một tổ sâu 6 lớp',                             { do: 'lopMax', can: 6 }),
  moc('bb', 'vay',     'Có 20 vảy trong túi cùng lúc',                   { do: 'vayMax', can: 20 }),
  moc('bb', 'chua',    'Ợ một tổ có 4 con Kiến',                         { do: 'kienMax', can: 4 }),
  moc('loai', 'ho',    'Thoát khỏi bụng Bò Vàng',                        { thoat: 'bo' }),
  moc('thucdon', 'aococ', 'Ợ tổng cộng 40 lần',                          { do: 'soO', can: 40, don: 1 }),
  moc('bb', 'chay',    'Ợ một tổ có 7 loài khác nhau',                   { do: 'loaiMax', can: 7 }),
  moc('loai', 'enh',   'Ợ một tổ có 10 con',                             { do: 'conMax', can: 10 }),
  moc('bb', 'cat',     'Để Tép nằm trong tổ 8 lượt kéo rồi mới ợ',       { do: 'uMax', can: 8 }),
  moc('bb', 'cau',     'Kéo tổng cộng 8 cái đuôi vàng',                  { do: 'vang', can: 8, don: 1 }),
  moc('bb', 'guong',   'Một phát ợ đạt 50.000',                          { do: 'oMax', can: 50000 }),
  moc('loai', 'cavoi', 'Thoát khỏi bụng Cá Voi',                         { thoat: 'cavoi' }),
  moc('loai', 'oro',   'Ợ một tổ sâu 8 lớp',                             { do: 'lopMax', can: 8 }),
  moc('loai', 'tyhuu', 'Kéo tổng cộng 400 cái đuôi',                     { do: 'keo', can: 400, don: 1 }),
  moc('loai', 'thao',  'Thoát khỏi bụng Rồng',                           { thoat: 'rong' }),
  moc('khongday', 1,   'Thắng một chuyến',                               { do: 'thang', can: 1 }),
  ...[1, 2, 3, 4, 5].map(n => moc('cay', n, n === 1 ? 'Thắng một chuyến' : 'Thắng một chuyến ở độ cay ' + (n - 1), { do: 'thang', can: 1, cay: n - 1 })),
];

export const taoSoTay = () => ({ v: 1, mo: [...MO_SAN], moBB: [...MO_SAN_BB], moTD: [THUCDON_DAU], cay: 0, khongDay: 0, tong: {}, ky: {}, gap: {} });
const NGAN = { loai: 'mo', bb: 'moBB', thucdon: 'moTD' };              // loại phần thưởng → ngăn trong sổ
const daMo = (s, x) => x.loai === 'cay' ? (s.cay || 0) >= x.id : x.loai === 'khongday' ? !!s.khongDay : (s[NGAN[x.loai]] || []).includes(x.id);
export const tenMo = x => x.loai === 'loai' ? LOAI[x.id].ten : x.loai === 'bb' ? BAOBOI[x.id].ten : x.loai === 'thucdon' ? THUCDON[x.id].ten : x.loai === 'cay' ? DO_CAY[x.id].ten : 'Không Đáy';

// đang đi tới đâu trên một mốc: [đã có, cần có] (để vẽ thanh tiến độ trong Sổ Đuôi)
export function tienDo(soTay, ky, x) {
  const k = ky || {};
  if (x.thoat) return [(k.thoat || []).includes(x.thoat) ? 1 : 0, 1];
  if (x.cay !== undefined && (k.cay || 0) < x.cay) return [0, x.can];
  const co = x.don ? ((soTay.tong || {})[x.do] || 0) + (k[x.do] || 0) : Math.max(k[x.do] || 0, x.do === 'thang' ? 0 : (soTay.ky || {})[x.do] || 0);
  return [Math.min(co, x.can), x.can];
}
// những thứ VỪA mở nhờ chuyến này: [{loai:'loai'|'bb'|'thucdon'|'cay'|'khongday', id, ten, moc}]
export function xetMo(soTay, ky) {
  const r = [];
  for (const x of MOC) { if (daMo(soTay, x)) continue; const [a, b] = tienDo(soTay, ky, x); if (a >= b) r.push({ loai: x.loai, id: x.id, ten: tenMo(x), moc: x.moc }); }
  return r;
}
// những thứ còn khoá, kèm tiến độ: [{loai, id, ten, moc, tien:[có, cần]}]
export const conKhoa = (soTay, ky) => MOC.filter(x => !daMo(soTay, x)).map(x => ({ loai: x.loai, id: x.id, ten: tenMo(x), moc: x.moc, tien: tienDo(soTay, ky, x) }));
// cất phần thưởng vào sổ, trả sổ mới (gọi ngay khi vừa khoe xong, giữa chuyến cũng được)
export function nhanMo(soTay, ds) {
  const s = { ...soTay, mo: [...soTay.mo], moBB: [...soTay.moBB], moTD: [...soTay.moTD] };
  for (const x of ds) { if (x.loai === 'cay') s.cay = Math.max(s.cay || 0, x.id); else if (x.loai === 'khongday') s.khongDay = 1; else if (!s[NGAN[x.loai]].includes(x.id)) s[NGAN[x.loai]].push(x.id); }
  return s;
}
// cộng số liệu một chuyến vào sổ, trả sổ mới. Gọi ĐÚNG MỘT LẦN khi chuyến kết thúc (thắng, thua hoặc bỏ), sau khi đã xetMo.
const DON = ['keo', 'vang', 'soO', 'hang', 'thang', 'hoaRong', 'ot'];
const NHAT = ['oMax', 'lopMax', 'khitMax', 'conMax', 'loaiMax', 'cangMax', 'kienMax', 'uMax', 'oMotMan', 'thuaMax', 'vayMax', 'man'];
export function gopKy(soTay, ky) {
  const s = { ...soTay, tong: { ...soTay.tong }, ky: { ...soTay.ky }, gap: { ...soTay.gap } };
  s.tong.chuyen = (s.tong.chuyen || 0) + 1;
  for (const k of DON) s.tong[k] = (s.tong[k] || 0) + (ky[k] || 0);
  for (const k of NHAT) s.ky[k] = Math.max(s.ky[k] || 0, ky[k] || 0);
  for (const [sp, n] of Object.entries(ky.gap || {})) s.gap[sp] = (s.gap[sp] || 0) + n;
  return s;
}
