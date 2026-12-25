// MƯỜI PHÚT ĐẦU: dãy đuôi soạn sẵn, các bước dẫn tay và câu mách. Biên kịch viết, Giao diện chạy.
//
// CÁCH CHẠY
// Sau khi sân khấu diễn xong một hành động, đưa lần lượt từng sự kiện ev của sk[] vào (su = ev.t). Lúc vừa mở màn: su = 'vaoMan'.
//   const b = buocKe(xong, su, m, ev)      → bước dẫn tay phải hiện, hoặc null (chỉ chạy ở màn 1 của chuyến đầu tiên)
//   const k = meoKe(daXem, su, m, ev)      → {id, noi, chi} mẹo gặp lần đầu, hoặc null (chạy ở mọi màn khi không có bước dẫn tay)
//   s.chiTay(chiThat(b.chi, m))            → đổi chỗ chỉ thành số ô thật lúc này. Kết quả {nut:'cu'|'nha'} là nút của giao diện: tự nhấp nháy nút đó.
// Người chơi làm đúng hành động b.cho thì xong.push(b.id). Làm việc khác ở bước không khoá thì cất câu đi, không mắng.
// b.khoa = chỉ nhận đúng chỗ tay chỉ. Mẹo gặp lần đầu: mỗi lúc một câu, cách nhau ít nhất một hành động, nhớ mãi trong bản lưu.
import { LOAI } from './loai.js';
import { VATCHU } from './vatchu.js';

// NHỊP CHUYẾN ĐẦU TIÊN (ước tính): mỗi chặng đúng một thứ mới, thứ mới luôn gặp ở chỗ an toàn trước
//   0:00  phim mở đầu 8 giây · 0:10 kéo cái đuôi đầu · 0:20 tiếng ợ đầu tiên, con con (10/60), để thấy một lớp là chưa đủ
//   0:30  Ếch rơi xuống trước, Nòng Nọc rơi sau: khoan nuốt, chờ con vừa khít · 1:10 phát ợ thứ hai gần 200, thoát
//   1:20  chợ 1 chỉ có bạn đường và bảo bối · màn 2 (Ếch): đuôi run, đuôi vàng, cù họng
//   4:00  chợ 2 thêm việc bếp, đổi mẹt · màn 3 (Rắn): thứ tự chen chỗ
//   7:00  chợ 3 thêm Cóc Nhả Của và ớt · màn 4 (Cú Mèo): tắt chữ trên đuôi để hỏi "thuộc mặt chưa?"

// Màn 1 của chuyến đầu: đuôi ra đúng thứ tự này, hết dãy mới rút ngẫu nhiên.
// Con 1 (Cá Rô) để ợ thử một phát con con. Con 2 và 3 (Ếch rồi Nòng Nọc) để lại đúng một khe cỡ 2 ở giữa.
// Con 4 lại là Cá Rô: lúc này đã biết mặt cái đuôi, nên người chơi tự thấy phải chờ nó. Con 5 (Rắn) để ai tham thì lồng thêm lớp nữa.
export const KICH_BAN_DAU = ['caro', 'ech', 'nong', 'caro', 'ran', 'nong', 'ech', 'caro', 'lon', 'nong', 'ga'].map(sp => ({ sp }));

// ---------- NHÌN VÀO BỤNG ----------
const coTep = n => n.sp === 'tep' || n.kids.some(coTep);
const oTep = m => m.cho.findIndex(n => n && coTep(n));                      // chỗ của con ngoài cùng đang ôm Tép
const nhanDuoc = (n, them = 0) => n && !n.chin && n.kids.length + them < n.chua;
const conKhit = m => { const t = m.cho[oTep(m)]; return m.cho.findIndex(n => n && n !== t && n.co === t.co + 1 && nhanDuoc(n)); };
const conQuaTo = m => { const t = m.cho[oTep(m)]; return m.cho.some(n => n && n !== t && n.co > t.co + 1 && nhanDuoc(n)); };
const duoiKhit = m => { const t = m.cho[oTep(m)]; return m.duoi.findIndex(d => LOAI[d.sp].co === t.co + 1 && LOAI[d.sp].chua > 0); };
const conCho = m => m.cho.slice(0, m.cho.length - m.khep).some(n => !n);

// ---------- DẪN TAY (màn 1, chuyến đầu) ----------
export const BUOC_DAU = [
  { id: 'keo_dau', khi: { su: 'vaoMan' }, noi: 'Có cái đuôi thò xuống kìa, kéo thử một phát đi!', chi: { duoi: 'caro' }, cho: 'keo', khoa: true },
  { id: 'nuot_dau', khi: { su: 'keo' }, noi: 'Kéo tôi thả vào bụng Cá Rô, tôi quen rồi.', chi: { nuot: 'tep>caro' }, cho: 'nuot', khoa: true },
  { id: 'o_dau', khi: { su: 'nuot' }, noi: 'Một lớp bụng là hơi nhân đôi, ợ thử xem sao!', chi: { o: true }, cho: 'o', khoa: true },
  // từ đây thả tay: câu chỉ gợi, làm khác cũng được
  { id: 'keo_nua', khi: { su: 'o', dk: m => !m.xong }, noi: 'Muốn ợ to phải nhiều lớp bụng, kéo thêm đi!', chi: { duoi: 'ech' }, cho: 'keo' },
  { id: 'dung_voi', khi: { su: 'keo', dk: m => conKhit(m) < 0 && conQuaTo(m) && m.luot > 0 && conCho(m) }, noi: 'Khoan chui vội, chờ con hơn tôi đúng một cỡ!', chi: { duoi: 'khit' }, cho: 'keo' },
  { id: 'vua_khit', khi: { su: 'keo', dk: m => conKhit(m) >= 0 }, noi: 'Hơn đúng một cỡ là vừa khít, thả tôi vào đi!', chi: { nuot: 'tep>khit' }, cho: 'nuot' },
  { id: 'chen_giua', khi: { su: 'nuot', dk: m => conKhit(m) < 0 && conQuaTo(m) && m.duoi[duoiKhit(m)]?.sp === 'caro' }, noi: 'Còn hở một cỡ, kéo Cá Rô xuống chen vào giữa!', chi: { duoi: 'khit' }, cho: 'keo' },
];
export function buocKe(xong, su, m, ev) {
  for (const b of BUOC_DAU) {
    if (xong.includes(b.id)) continue;
    if (b.khi.su === su && (!b.khi.dk || b.khi.dk(m, ev))) return b;
    if (b.khoa) return null;                                                 // ba bước khoá phải đi đúng thứ tự
  }
  return null;
}

// Đổi chỗ chỉ thành số ô thật. duoi: số | id loài | 'khit' | 'vang' | 'run' | 'dut' (vừa đứt). nuot: 'a>b' với a, b là id loài, 'tep' (con ngoài cùng ôm Tép) hoặc 'khit'.
export function chiThat(chi, m) {
  if (!chi) return null;
  if (chi.duoi !== undefined) {
    if (typeof chi.duoi === 'number') return chi;
    const tim = { khit: () => duoiKhit(m), vang: () => m.duoi.findIndex(d => d.vang), run: () => m.duoi.findIndex(d => d.hang), dut: () => m.duoi.findIndex(d => d.dut) }[chi.duoi] || (() => m.duoi.findIndex(d => d.sp === chi.duoi));
    return m.duoi.length ? { duoi: Math.max(0, tim()) } : null;
  }
  if (typeof chi.nuot === 'string') {
    const [a, b] = chi.nuot.split('>').map(x => x === 'tep' ? oTep(m) : x === 'khit' ? conKhit(m) : m.cho.findIndex(n => n && n.sp === x));
    return a >= 0 && b >= 0 ? { nuot: [a, b] } : null;
  }
  return chi;
}

// ---------- CÂU MÁCH THEO VẬT CHỦ ----------
// vao: Tép nói lúc vừa rơi vào bụng này LẦN ĐẦU TIÊN trong đời (những lần sau dùng LOI.bi_nuot).
// mach: khi người chơi lúng túng (để yên 12 giây, hoặc ợ xong chưa được một phần tư mục tiêu); mỗi màn tối đa một lần.
// Con số lấy thẳng từ luật của vật chủ, nên chỉnh cân bằng thì câu mách tự đúng theo.
const luat = id => VATCHU.find(v => v.id === id).luat, nhip = n => n > 1 ? `cứ ${n} lượt kéo` : 'mỗi lượt kéo', hoa = c => c[0].toUpperCase() + c.slice(1);
export const MEO_MAN = {
  caco: { vao: 'Bụng này trống trơn, cứ thong thả mà thử.', mach: 'Bé vào trước, to vào sau, cứ hơn một cỡ mà lồng.' },
  ech: { vao: `Ếch hay đớp vặt: ${nhip(luat('ech').luoi)} lại rơi thêm con nhỏ.`, mach: 'Con nhỏ rơi thêm thì nhét vào cho căng bụng.' },
  ran: { vao: 'Bụng rắn là cái ống, nằm sát nhau mới nuốt được.', mach: 'Thả con mới vào đúng khe giữa hai con đang nằm.' },
  cu: { vao: 'Tối như hũ nút, đuôi không đề tên, phải tự nhớ mặt.', mach: 'Nhìn kỹ hẵng kéo. Đuôi chuột coi chừng là voi.' },
  bo: { vao: `Bụng bò co dần: ${nhip(luat('bo').coBop)} là mất một chỗ nằm.`, mach: 'Chật quá thì ợ một phát, bụng bò lại phình ra.' },
  sau: { vao: `Cá sấu hay nuốt sỏi, ${nhip(luat('sau').soi)} là rơi một hòn.`, mach: 'Sỏi chẳng có hơi, nhưng nhét vào là căng bụng.' },
  cavoi: { vao: `${hoa(nhip(luat('cavoi').trieu))} nước lại dâng, đứa nào bụng rỗng là trôi.`, mach: 'Cho mỗi đứa ngậm một con, no bụng thì khỏi trôi.' },
  rong: { vao: 'Lửa liếm ai nấy chín: hơi gấp ba, hết nuốt được ai.', mach: 'Nhìn chỗ lửa sắp tới: đẩy con nhỏ vào, kéo con to ra.' },
  ban: { vao: 'Ruột lộn ngược rồi: ở đây bé mới nuốt được to.', mach: 'Con to nhất nằm trong cùng, tôi nuốt sau chót.' },
};

// ---------- GẶP LẦN ĐẦU ----------
// Thứ tự trong bảng là thứ tự ưu tiên khi hai mẹo cùng tới lúc. Sáu mục cuối do chợ gọi: meoKe(daXem, 'cho'|'ban_duong'|'bao_boi'|'viec_bep'|'coc'|'ot').
export const MEO_LAN_DAU = {
  duoi_vang: { khi: { su: 'duoi', dk: m => m.duoi.some(d => d.vang) }, noi: 'Đuôi vàng là khách quý, chỉ ghé đúng bụng này thôi.', chi: { duoi: 'vang' } },
  tl_dut: { khi: { su: 'dut' }, noi: 'Đứt mỗi cái đuôi, không mất lượt, kéo lại phát nữa.', chi: { duoi: 'dut' } },
  het_cho: { khi: { su: 'duoi', dk: m => !conCho(m) && m.luot > 0 }, noi: 'Hết chỗ nằm rồi, cho đứa này nuốt đứa kia đi.', chi: null },
  du_suc: { khi: { su: 'nuot', dk: (m, ev) => m.diem + (ev?.diem || 0) >= m.dich && !!m.cho[ev.vao] && coTep(m.cho[ev.vao]) }, noi: 'Đủ sức thoát rồi, ợ luôn hay lồng thêm lớp nữa?', chi: null },
  cang_bung: { khi: { su: 'nuot', dk: (m, ev) => !!ev?.cang && (m.cho[ev.vao]?.kids.length || 0) > 1 }, noi: 'Nhét đầy bụng là căng, căng bụng thì nhân thêm 1.', chi: null },
  nha_ra: { khi: { su: 'nuot', dk: (m, ev) => !!ev && !ev.tu_dong && !ev.khit && m.daKeo > 1 }, noi: 'Nuốt nhầm thì bấm Nhả ra, chưa kéo tiếp là còn kịp.', chi: { nut: 'nha' } },
  duoi_run: { khi: { su: 'duoi', dk: m => m.duoi.some(d => d.hang) }, noi: 'Đuôi run run là nó ăn no rồi, kéo một được hai.', chi: { duoi: 'run' } },
  cu_hong: { khi: { su: 'duoi', dk: m => m.lopSo > 1 && m.daKeo > 1 && m.cu > 0 && !m.luat.lon && duoiKhit(m) < 0 && conKhit(m) < 0 }, noi: 'Chê cả ba đuôi thì cù họng, nó sặc ra đuôi khác.', chi: { nut: 'cu' } },
  gai: { khi: { su: 'gai', dk: (m, ev) => ev?.ly === 'ket' && ev.mat > 0 }, noi: 'Kẹt cứng thì tôi gãi họng, một con bật ra, tốn 1 lượt.', chi: null },
  bop: { khi: { su: 'gai', dk: (m, ev) => ev?.ly === 'bop' }, noi: 'Chật kín mà bụng còn co, đứa yếu nhất văng lên họng.', chi: null },
  cho: { khi: { su: 'cho' }, noi: 'Nó há mồm chờ lịch sự lắm, cứ mua sắm thong thả.', chi: null },
  ban_duong: { khi: { su: 'ban_duong' }, noi: 'Rủ rồi thì từ bụng sau, đuôi nó cũng thò xuống cùng.', chi: null },
  bao_boi: { khi: { su: 'bao_boi' }, noi: 'Bảo bối giắt vào túi là có tác dụng suốt chuyến.', chi: null },
  viec_bep: { khi: { su: 'viec_bep' }, noi: 'Việc bếp là sửa hẳn một con, từ bụng sau nó đã khác rồi.', chi: null },
  coc: { khi: { su: 'coc' }, noi: 'Chọc bụng cóc lấy quà, tham quá là nó nuốt lại đấy.', chi: null },
  ot: { khi: { su: 'ot' }, noi: 'Ăn ớt là có vảy ngay, nhưng bụng sau phải chịu cay.', chi: null },
};
export function meoKe(daXem, su, m, ev) {
  for (const [id, k] of Object.entries(MEO_LAN_DAU)) if (!daXem.includes(id) && k.khi.su === su && (!k.khi.dk || k.khi.dk(m, ev))) return { id, noi: k.noi, chi: k.chi };
  return null;
}
