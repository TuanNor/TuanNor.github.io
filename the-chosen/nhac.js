// NHẠC. Chọn bài theo lúc đang sống, chuyển mượt, và nhớ chỗ đang dở để quay lại sau trận đánh.
var Nhac = (() => {
  const DAI = { doi_nguoi: 117.4, tuoi_tho: 108.8, ra_duong: 127, bong_toi: 136.5, giap_mat: 89.6, lan_cuoi: 134.3 }; // giây; trận đánh thì nối vòng đúng nhịp, bài khác thì hết hẳn rồi nghỉ
  const KHOA = 'the-chosen-nhac', TO = .62; let bat = true, dang = null, bai = null, hen = 0, tu = 0, cho = null; const giu = {};
  try { bat = localStorage.getItem(KHOA) !== 'tat'; } catch (e) {}
  const tao = (k, t) => { const a = new Audio(`nhac/${k}.mp3`); a.preload = 'auto'; a.volume = 0; if (t) a.addEventListener('loadedmetadata', () => { a.currentTime = t; }, { once: true }); return a; };
  function am(a, dich, giay, xong) { clearInterval(a._f); const d = a.volume, t0 = performance.now(); a._f = setInterval(() => { const x = Math.min(1, (performance.now() - t0) / (giay * 1000)); a.volume = Math.max(0, Math.min(1, d + (dich - d) * x)); if (x === 1) { clearInterval(a._f); if (xong) xong(); } }, 50); }
  function choi(k, giay, tuDau) {
    const a = tao(k, tuDau ? 0 : giu[k] || 0); dang = a; bai = k; tu = performance.now(); cho = null;
    a.play().then(() => { if (dang === a) am(a, TO, giay); }).catch(() => { if (dang === a) cho = k; });
    a.ontimeupdate = () => { if (dang !== a) return; if (k === 'giap_mat' && a.currentTime >= DAI[k] - .12) { const b = tao(k); b.volume = a.volume; dang = b; b.ontimeupdate = a.ontimeupdate; b.play().catch(() => {}); vong(b, k); } };
    a.onended = () => { if (dang !== a) return; giu[k] = 0; clearTimeout(hen); hen = setTimeout(() => { if (dang === a && bat) choi(ke(k), 2, true); }, 6000); };
  }
  function vong(b, k) { b.ontimeupdate = () => { if (dang === b && b.currentTime >= DAI[k] - .12) { const c = tao(k); c.volume = b.volume; dang = c; c.play().catch(() => {}); vong(c, k); } }; }
  // từ thiếu niên tới trung niên có hai bài thay nhau
  const ke = k => k === 'ra_duong' ? 'doi_nguoi' : k === 'doi_nguoi' && nhom === 'doi' ? 'ra_duong' : k; let nhom = '';
  function thoi(giay) { const a = dang; if (!a) return; if (bai) giu[bai] = a.currentTime; clearTimeout(hen); dang = null; bai = null; am(a, 0, giay, () => { a.pause(); a.src = ''; }); }
  // lúc: 'bia' | 'be' | 'doi' | 'toi' | 'tran' | 'cuoi'
  function theo(luc) {
    const HOP = { bia: ['doi_nguoi'], be: ['tuoi_tho'], doi: ['ra_duong', 'doi_nguoi'], toi: ['bong_toi'], tran: ['giap_mat'], cuoi: ['lan_cuoi'] }[luc];
    if (luc === nhom && dang) return; const truoc = nhom; 
    // chuyện tối chỉ thoáng qua thì để bài ấy ngân thêm một lúc, khỏi đổi nhạc liên tục
    if (bai === 'bong_toi' && luc !== 'tran' && luc !== 'cuoi' && performance.now() - tu < 45000) { return; }
    nhom = luc; if (!bat) return; if (HOP.includes(bai)) return; if (truoc === 'tran' || luc === 'tran') { thoi(.7); if (luc === 'tran') giu.giap_mat = 0; choi(HOP[0], luc === 'tran' ? .4 : 2.5); return; }
    thoi(2.2); choi(HOP[0], 2.5, luc === 'cuoi' || luc === 'be');
  }
  function doi() { bat = !bat; try { localStorage.setItem(KHOA, bat ? 'bat' : 'tat'); } catch (e) {} if (bat) { const n = nhom || 'bia'; nhom = ''; theo(n); } else thoi(.6); return bat; }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', () => { if (cho && dang && bat) { const a = dang; cho = null; a.play().then(() => am(a, TO, 2)).catch(() => {}); } });
    document.addEventListener('visibilitychange', () => { if (!dang) return; if (document.hidden) dang.pause(); else if (bat) dang.play().catch(() => {}); });
  }
  return { theo, doi, dangBat: () => bat, _xem: () => ({ bai, nhom, to: dang && dang.volume, t: dang && dang.currentTime, dung: dang && dang.paused }) };
})();
