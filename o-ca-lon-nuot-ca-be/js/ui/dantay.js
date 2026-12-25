// DẪN TAY VÀ MẸO: chạy dữ liệu data/huongdan.js. Bước dẫn tay chỉ có ở màn 1 của chuyến đầu; mẹo thì gặp chuyện lần đầu mới nói.
// Nguyên tắc: mỗi lúc một câu, dạy bằng việc làm, làm khác thì cất câu đi chứ không mắng, lúc nào cũng bỏ qua được.
import { buocKe, meoKe, chiThat, MEO_MAN, BUOC_DAU, KICH_BAN_DAU } from '../data/huongdan.js';
import { nhan, dangMo } from './dom.js';

const CHO_NGHI = 12000, CHO_THAN = 24000;               // đứng yên bấy lâu thì coi như đang bí · rồi bấy lâu nữa thì Tép than một câu cho đỡ vắng

export function taoDanTay(ng) {
  const { luu } = ng;
  let dang = null, m = null, henBi = 0, daMach = false, tap = null;       // tap = sổ nháp khi chơi lại phần hướng dẫn: không đụng sổ thật
  const da = k => tap ? tap.has(k) : !!luu.so.thay[k];
  const daXem = tien => tap ? [...tap].filter(k => k.startsWith(tien)).map(k => k.slice(tien.length)) : Object.keys(luu.so.thay).filter(k => k.startsWith(tien)).map(k => k.slice(tien.length));
  const ghi = k => { if (tap) tap.add(k); else { luu.so.thay[k] = 1; luu.luuSo(); } };
  const chuyenDau = () => !(luu.so.tay.tong.chuyen > 0);
  const conBuoc = () => (tap || chuyenDau()) && BUOC_DAU.some(b => !da('hd_' + b.id));

  function chi(c) { const t = chiThat(c, m), nut = t && (t.nut || (t.o && 'o')); ng.hud.nhap(nut || null); ng.s.chiTay(nut ? null : t); }
  function hien(k) {                                    // k = {id, noi, chi, cho?, khoa?}
    dang = k; ng.am.phat('tep_noi');
    ng.hud.noi(k.noi, { ms: k.cho ? 0 : 6500, boQua: k.cho ? boQua : null });
    if (k.chi) chi(k.chi);
  }
  function cat() { if (!dang) return; dang = null; ng.hud.noi(null); ng.hud.nhap(null); ng.s.chiTay(null); }
  function boQua() { for (const b of BUOC_DAU) ghi('hd_' + b.id); ng.am.phat('nut'); cat(); }
  function henMach() {
    clearTimeout(henBi);
    henBi = setTimeout(() => { if (m && !m.xong && !dang && !dangMo() && !document.hidden && ng.dangRanh()) { if (daMach || m.moc) ng.tep.noi('de_yen'); else mach(); } henMach(); }, daMach ? CHO_THAN : CHO_NGHI);
  }
  function mach() { const k = MEO_MAN[m.vc]; if (daMach || !k || m.moc) return; daMach = true; ng.hud.noi(k.mach, { ms: 7000 }); ng.am.phat('tep_noi'); }

  return {
    chuyenDau, dangChay: () => !!dang, conBuoc,
    // đuôi soạn sẵn cho màn 1 của chuyến đầu
    kichBan: c => c.lop === 0 && !c.khongDay && (tap || chuyenDau()) ? { kichBan: KICH_BAN_DAU } : undefined,
    // gọi sau khi sân khấu diễn xong; ds = các sự kiện vừa rồi, mở màn thì [{t:'vaoMan'}]
    su(ds, man) {
      m = man; if (!m || m.xong) return; const moMan = ds[0] && ds[0].t === 'vaoMan'; if (moMan) daMach = false;
      henMach(); if (dang && dang.cho) return;
      if (m.lopSo === 1 && !m.moc && conBuoc()) for (const e of ds) { const b = buocKe(daXem('hd_'), e.t, m, e); if (b) { if (!da('vao_' + m.vc)) ghi('vao_' + m.vc); hien(b); return; } }
      if (moMan) { if (m.moc) return; if (MEO_MAN[m.vc] && !da('vao_' + m.vc)) { ghi('vao_' + m.vc); hien({ id: '', noi: MEO_MAN[m.vc].vao }); } else ng.tep.vaoMan(m); return; }
      if (dang) return;                                  // câu trước còn đang hiện: để lần sau
      for (const e of ds) { const k = meoKe(daXem('meo_'), e.t, m, e); if (k) { ghi('meo_' + k.id); hien(k); return; } }
      if (ds.some(e => e.t === 'o') && m.diem < m.dich / 4) mach();
    },
    // người chơi vừa làm gì: đúng việc đang dạy thì đánh dấu đã học
    truoc(y) { clearTimeout(henBi); if (!dang) return; if (dang.cho === y.t) ghi('hd_' + dang.id); cat(); },
    // bước khoá: chỉ nhận đúng chỗ bàn tay đang chỉ
    choPhep(y) {
      if (!dang || !dang.khoa) return true;
      const t = chiThat(dang.chi, m) || {}, dung = y.t === dang.cho && (y.t === 'keo' ? y.duoi === t.duoi : y.t === 'nuot' ? t.nuot && y.tu === t.nuot[0] && y.vao === t.nuot[1] : true);
      if (!dung) { nhan('Làm theo bàn tay chỉ đã nhé.'); chi(dang.chi); }
      return dung;
    },
    // mẹo ở chợ: trả câu để nơi gọi tự đặt vào chỗ không che nút nào ('' = đã nói rồi)
    meoCho(ten) { const k = meoKe(daXem('meo_'), ten); if (!k) return ''; ghi('meo_' + k.id); ng.am.phat('tep_noi'); return k.noi; },
    dung() { clearTimeout(henBi); cat(); m = null; },
    // chơi lại phần hướng dẫn (trong cài đặt): bật sổ nháp, xong thì cất
    tapDuot(bat) { tap = bat ? new Set() : null; },
  };
}
