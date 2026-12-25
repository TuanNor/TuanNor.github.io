// THẺ CỦA MỘT KIẾP: một tấm ảnh dọc 1080 × 1350 để giữ lại hoặc gửi cho người khác.
// Tranh nằm sẵn trong thư mục the (dạng chữ), để lưu được cả khi mở game bằng cách bấm đúp index.html.
// TRANG: địa chỉ chơi game, in ở góc dưới. Để trống thì không in.
var THE_KET = (() => {
  const W = 1080, H = 1350, CAO = 860, TRANG = ''; let cv = null, tenFile = 'kiep.png';
  const nap = ma => new Promise((ok, hong) => {
    const mo = () => { const a = new Image(); a.onload = () => ok(a); a.onerror = hong; a.src = window.THE_ANH[ma]; };
    if (window.THE_ANH && window.THE_ANH[ma]) return mo(); const s = document.createElement('script'); s.src = `the/${ma}.js`; s.onload = mo; s.onerror = hong; document.head.append(s);
  });
  // chỉ lấy một hoặc hai câu cuối: đủ để người lạ đọc mà vẫn muốn hỏi tiếp
  function cauCuoi(t) {
    const cau = t.match(/[^.!?]+(?:[.!?]+”?|$)/g).map(s => s.trim()).filter(Boolean); let ra = cau.pop();
    while (cau.length && (ra.length < 45 || (ra + cau[cau.length - 1]).length < 105)) ra = cau.pop() + ' ' + ra; return ra;
  }
  // xuống dòng, chia đều các dòng để không có dòng lẻ một chữ
  function dong(c, t, rong) {
    const chu = t.split(' '), xep = r => { const ds = ['']; chu.forEach(w => { const x = ds[ds.length - 1], y = x ? x + ' ' + w : w; if (c.measureText(y).width > r && x) ds.push(w); else ds[ds.length - 1] = y; }); return ds; };
    const n = xep(rong).length; let r = rong; while (r > 200 && xep(r - 12).length === n) r -= 12; return xep(r);
  }
  function soi(c, d, y0) { // sợi chỉ thật của đời ấy: mỗi nút một chuyện, đường cong nối chuyện cũ với chuyện mới
    const n = d.soi.length; if (n < 2) return; const X = i => 96 + (W - 192) * i / (n - 1), Y = i => y0 + Math.sin(i * 1.1) * 13;
    c.lineCap = 'round'; c.strokeStyle = d.mau; c.shadowColor = '#000a'; c.shadowBlur = 14;
    c.globalAlpha = .75; c.lineWidth = 3; d.soi.forEach((tu, i) => { if (tu >= 0 && tu < i) { const h = Math.min(120, 34 + (X(i) - X(tu)) * .24); c.beginPath(); c.moveTo(X(tu), Y(tu) - 9); c.quadraticCurveTo((X(tu) + X(i)) / 2, Y(tu) - h - 30, X(i), Y(i) - 9); c.stroke(); } });
    c.globalAlpha = 1; c.lineWidth = 7; c.beginPath(); c.moveTo(X(0), Y(0)); for (let i = 1; i < n; i++) { const m = (X(i - 1) + X(i)) / 2; c.bezierCurveTo(m, Y(i - 1), m, Y(i), X(i), Y(i)); } c.stroke();
    c.shadowBlur = 0; c.lineWidth = 4; c.fillStyle = '#f0e2bd'; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(X(i), Y(i), i === n - 1 ? 13 : 9, 0, 7); c.fill(); c.stroke(); }
  }
  async function ve(canvas, d) {
    cv = canvas; cv.width = W; cv.height = H; tenFile = `${d.ten} - ${d.tua}.png`; const c = cv.getContext('2d'), CO = '"Cormorant Garamond", Georgia, serif', EB = '"EB Garamond", Georgia, serif';
    const chu = d.ten + d.tua + d.loi + 'đơưạ'; const [a] = await Promise.all([nap(d.ma).catch(() => null), ...[`600 100px ${CO}`, `400 40px ${EB}`, `500 36px ${EB}`].map(f => document.fonts.load(f, chu).catch(() => 0))]);
    c.fillStyle = '#0b0906'; c.fillRect(0, 0, W, H); if (a) c.drawImage(a, 0, 0, W, CAO);
    let g = c.createLinearGradient(0, CAO - 420, 0, CAO); [[0, '#0b090600'], [.45, '#0b090673'], [.8, '#0b0906d9'], [1, '#0b0906']].forEach(([x, m]) => g.addColorStop(x, m)); c.fillStyle = g; c.fillRect(0, CAO - 420, W, 421);
    soi(c, d, 745); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    let co = 112; c.font = `600 ${co}px ${CO}`; while (c.measureText(d.tua).width > W - 130 && co > 78) c.font = `600 ${co -= 2}px ${CO}`; c.fillStyle = '#f8eed4'; c.fillText(d.tua, W / 2, 890);
    c.font = `500 38px ${EB}`; c.fillStyle = '#d9bd80'; c.fillText(`${d.ten}. ${d.dong}.`, W / 2, 956);
    c.font = `400 43px ${EB}`; c.fillStyle = '#ece2cc'; const ds = dong(c, cauCuoi(d.loi), W - 200), y = 1048 + Math.max(0, 3 - ds.length) * 14; ds.forEach((t, i) => c.fillText(t, W / 2, y + i * 57));
    c.textAlign = 'left'; c.font = `600 40px ${CO}`; c.fillStyle = '#d9c48f'; c.fillText('The Chosen for your life', 72, H - 62); c.textAlign = 'right'; c.font = `400 32px ${EB}`; c.fillStyle = '#b3a588'; c.fillText(TRANG || `Kiếp thứ ${d.kiep}`, W - 72, H - 62);
  }
  const tep = () => new Promise((ok, hong) => { try { cv.toBlob(b => b ? ok(new File([b], tenFile, { type: 'image/png' })) : hong(), 'image/png'); } catch (e) { hong(e); } });
  const luu = async () => { const f = await tep(), u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = tenFile; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  const guiDuoc = () => { try { return !!navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] }); } catch (e) { return false; } };
  const gui = async () => navigator.share({ files: [await tep()], title: 'The Chosen for your life' });
  return { ve, luu, gui, guiDuoc, cauCuoi };
})();
if (typeof module !== 'undefined') module.exports = THE_KET;
