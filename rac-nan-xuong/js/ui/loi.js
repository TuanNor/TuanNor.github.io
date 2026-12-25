// Người giữ lời: trên màn hình mỗi lúc chỉ MỘT câu được nói, và câu đó tự né những chỗ đang phải nhìn
// (khớp đang bắn, chuỗi sắp đạp, chính người chơi, ba nút). (Studio Xanh - giao diện giữ)
import { damp } from '../core/math.js';
import { ST } from '../sim/spine.js';
import { h, svg } from './dom.js';
import { anhThe } from './tranh.js';

/** Chọn chỗ đặt khung chữ w×h trong các chỗ ứng viên [x, y, phạt]: chỗ nào ít che thứ đang phải nhìn nhất thì lấy; đang đứng đâu (cu) thì ưu tiên ở yên đó.
 *  cam: [[x, y, bán kính, nặng bao nhiêu]], tính bằng điểm ảnh. */
export function chonCho(ung, w, h, cam, cu = -1) {
  let best = 0, bs = 1e9;
  ung.forEach(([x, y, phat = 0], i) => { let s = phat - (i === cu ? 16 : 0); for (const [cx, cy, r, k] of cam) { const d = Math.hypot(Math.max(x - cx, 0, cx - x - w), Math.max(y - cy, 0, cy - y - h)); if (d < r) s += (r - d) * k; } if (s < bs) { bs = s; best = i; } });
  return best;
}
const kep = (v, a, b) => Math.max(a, Math.min(b, v));

export class GiuLoi {
  constructor(hud) { this.hud = hud; this.el = h('div.thoai', h('i'), h('span')); this.cam = []; this.start(); }
  start() { this.ai = ''; this.noi = null; this.cho = []; this.t = 0; this.el.className = 'thoai'; }
  get ban() { return !!(this.noi || this.cho.length); }
  /** Xếp hàng một câu thoại: rảnh tiếng mới nói. Chờ quá lâu thì bỏ, lời vãn thì không ai thiếu; câu chào lúc vào ca thì ráng chờ (kien, giây). */
  them(e) { if (!e.text) return; this.cho.push({ text: e.text, t: e.dur || 2.4, han: this.t + (e.kien || 3.5), kien: e.kien ? 5 : 1.5, ai: e.ai, luc: this.t, cho: e.x != null ? { x: e.x, y: e.y ?? 2, z: e.z } : null, im: 0 }); if (this.cho.length > 2) this.cho.shift(); }

  /** Sang pha: bỏ lời còn sót của pha cũ. Câu trùm vừa nói trong chính khung này là câu mở pha mới (world.js cho trùm nói rồi mới báo phase): giữ lại, ráng chờ băng rôn xong. */
  sangPha() { this.noi = null; this.el.classList.remove('hien'); this.cho = this.cho.filter(q => q.luc === this.t); for (const q of this.cho) { q.han = this.t + 10; q.kien = 5; } }
  /** Lúc này ai được nói. Chen ngang được: cảnh RẮC, băng rôn, nhắc gấp (lướt, đạp), mẹo của trận. Còn lại thì ai đang nói cứ nói cho xong.
   *  Mẹo của trận chỉ nói một lần cả ca nên đã hiện là giữ đủ lâu để đọc hết (m.giu), và không bị nhắc gấp bắt chờ quá 1,2 giây. */
  phanLoi(w) {
    const H = this.hud, t = H.t, G = H.goiY, khen = H.khen.han > t; while (this.cho[0]?.han < this.t) this.cho.shift();
    if (w.mode === 'crack') return 'rac'; if (H.bang.han > t) return 'bang'; const m = G.meo; if (m && ((this.ai === 'luat' && m.da < m.giu) || m.cho > 1.2)) return 'luat'; if (G.dang?.gap) return 'goi'; if (m) return 'luat';
    if ((this.ai === 'khen' && khen) || (this.ai === 'thoai' && this.noi) || (this.ai === 'goi' && G.dang && G.lau < 2)) return this.ai;
    return khen ? 'khen' : this.ban ? 'thoai' : G.dang ? 'goi' : '';
  }
  /** Những chỗ đang phải nhìn: người chơi, khớp đang bắn, cả chuỗi sắp đạp, khớp đang chữa khác, ba nút. */
  vungNhin(w, song) {
    const st = this.hud.app.stage, p = w.player, C = this.cam, dich = p.target?.n; C.length = 0; const S = new Set((song || []).map(o => o.i)), them = (x, y, z, r, k) => { const s = st.toScreen(x, y, z); C.push([s.x, s.y, r * s.k + 12, k]); };
    them(p.x, p.y + 0.9, p.z, 1.2, 3); for (const n of w.boss.active) { const q = n === dich || S.has(n.i); them(n.x, n.y + n.r * 0.4, n.z, n.r * (q ? 1.5 : 1.05), q ? 5 : n.st === ST.RIPE ? 2.5 : 0.7); }
    if (!this.hud.thuCong) for (const [x, y, r] of this.hud.tamNut) C.push([x, y, r + 6, 2]); return C;
  }
  update(dt, w, song) {
    this.t += dt; const H = this.hud, ai = this.ai = this.phanLoi(w); H.dat('im', ai !== 'khen', H.khen); if (ai && ai !== 'rac' && ai !== 'bang') this.vungNhin(w, song); H.goiY.ve(dt, w, ai); this.veThoai(dt, w, ai === 'thoai');
  }
  /** Bong bóng: bám đầu người nói nếu chỗ đó trống, không thì dời xuống khe dưới tấm phim, kèm ảnh thẻ cho biết ai nói. */
  veThoai(dt, w, noi) {
    const H = this.hud, E = this.el; let q = this.noi;
    if (!noi) { if (q) { q.im += dt; E.classList.remove('hien'); if (q.im > q.kien || q.t < 1) this.noi = null; } return; }
    if (!q) { if (!(q = this.noi = this.cho.shift())) return; E.lastChild.textContent = q.text; q.anh = q.ai || w.boss.def.id; q.anh = /^(b[1-6]|noi)$/.test(q.anh) ? q.anh : ''; if (q.anh && E._anh !== q.anh) { E._anh = q.anh; E.firstChild.replaceChildren(svg(anhThe(q.anh))); } E.classList.remove('khe', 'hien'); H.c.khe = false; q.w = E.offsetWidth; q.h = E.offsetHeight; q.o = -1; q.doi = 0; q.ngoai = false; }
    if ((q.t -= dt) <= 0) { this.noi = null; E.classList.remove('hien'); return; }
    const st = H.app.stage, V = H.vung, W = H.W, d = H.dauTrum(w), c = q.cho || { x: d.x, y: d.y + d.r * 1.15, z: d.z }, s = st.toScreen(c.x, c.y, c.z), m = q.cho ? null : st.toScreen(d.x, d.y + d.r * 0.3, d.z), R = m ? d.r * m.k : 0, o3 = q.cho || d, g = st.toScreen(o3.x, o3.y, o3.z);
    if (!q.ngoai && q.anh && (g.x < 0 || g.x > W || g.y < 0 || g.y > H.H)) { q.ngoai = true; E.classList.add('khe'); H.c.khe = true; q.w = E.offsetWidth; q.h = E.offsetHeight; q.doi = 0; }          // mặt người nói ra khỏi khung hình: gắn ảnh thẻ để biết ai nói, giữ tới hết câu
    // chỗ đứng: trên đầu (lệch phải, lệch trái), bên phải, bên trái, dưới cằm, rồi mới tới các khe dành cho chữ. Không che khớp đang ngắm, cũng không che mặt chính người đang nói.
    const day = H.H - (H.doc ? 200 : 24), kx = x => kep(x, 8, W - q.w - 8), ky = y => kep(y, V.y0 + 8, day - q.h), tren = ky(s.y - q.h - 20), ben = ky(s.y + R * 0.85 - q.h / 2), xa = m ? 8 : 999, cam = m ? [...this.cam, [m.x, m.y, R * 0.95, 2]] : this.cam;
    const ung = [[kx(s.x - q.w * 0.3), tren, 0], [kx(s.x - q.w * 0.7), tren, 5], [kx(s.x + R + 12), ben, xa], [kx(s.x - R - 12 - q.w), ben, xa], [kx(s.x - q.w * 0.3), ky(s.y + R * 1.9 + 12), xa + 6], ...H.khe(q.w + (q.anh && !q.ngoai ? 40 : 0), q.h)];
    if ((q.doi -= dt) <= 0 || q.o < 0) { q.doi = 0.2; const o = chonCho(ung, q.w, q.h, cam, q.o); if (q.o < 0) { q.x = ung[o][0]; q.y = ung[o][1]; } q.o = o; }
    const u = ung[q.o]; q.x = damp(q.x, u[0], 16, dt); q.y = damp(q.y, u[1], 16, dt); E.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; E.style.setProperty('--d', kep(s.x - q.x, 18, q.w - 18).toFixed(0) + 'px');
    H.dat('khe', q.ngoai || q.o > 4, E); H.dat('khongduoi', q.ngoai || q.o > 1 || s.y <= q.y + q.h + 4, E); if (!E.classList.contains('hien')) { void E.offsetWidth; E.classList.add('hien'); }
  }
}
