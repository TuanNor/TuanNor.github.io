// Gợi ý đúng lúc, đúng chỗ, tự tắt khi người chơi đã làm được; làm được rồi thì nhớ, lần sau thôi nhắc. (Studio Xanh - giao diện giữ)
// Mỗi lúc chỉ một gợi ý, tối đa năm sáu chữ, đặt ngay cạnh thứ phải nhìn hoặc phải bấm.
import { ST } from '../sim/spine.js';
import { BAI } from '../sim/remedies.js';
import { clamp, damp, hyp } from '../core/math.js';
import { h, svg } from './dom.js';
import { HINH } from './hinh.js';
import { chonCho } from './loi.js';

const PHIM = { rac: 'Chuột phải', dash: 'Space', remedy: 'Q' };
const kbd = (...k) => k.map(q => h('kbd', q));

export class GoiY {
  constructor(hud) {
    this.hud = hud; this.el = h('div#hGoi', h('i.day'), h('div.chu'), h('div.ngon', svg(HINH.ngon))); [this.day, this.chu, this.ngon] = this.el.children; this.luat = h('div#hLuat'); document.body.append(this.el, this.luat); this.tat();
  }
  tat() { this.dang = this.meo = null; this.hangMeo = []; this.el.className = 'an'; this.luat.className = ''; this.nutSang(null); this.w = null; }
  /** Ca xong rồi thì thôi nhắc. */
  tat2() { this.hoc = false; this.dang = this.meo = null; this.hangMeo = []; this.el.className = ''; this.luat.className = ''; this.nutSang(null); }
  start(w) { this.w = w; this.dang = this.meo = null; this.hangMeo = []; this.im = true; this.t = 0; this.lau = 0; this.nghi = 0; this.di = 0; this.mem = 0; this.don = 0; this.x = w.player.x; this.z = w.player.z; this.el.className = ''; this.luat.className = ''; this.nutSang(null); this.hoc = w.boss.def.id !== 'b7'; }
  /** Đã làm được việc này: ghi nhớ và tắt gợi ý. */
  xong(k) { const N = this.hud.nho; if (N[k]) return; N[k] = 1; this.hud.khiBiet?.(k); if (this.dang?.k !== k) return; if (this.im) { this.dang = null; return; } this.el.classList.add('duoc'); this.dang = { k: 'nghi', cho: null }; this.nghi = 0.55; this.nutSang(null); }
  on(e, w) {
    if (!this.w) return;
    if (e.type === 'soft' && (e.src ?? 'sung') === 'sung') { this.mem += e.amt; if (this.mem > 170) this.xong('ban'); } else if (e.type === 'ripe') this.xong('ban'); else if (e.type === 'leap') this.xong('dap'); else if (e.type === 'dash') this.xong('luot'); else if (e.type === 'remedy') this.xong('thuoc');
    else if (e.type === 'crackEnd') { if (e.n >= 2) this.xong('noi'); else this.don++; }
  }
  /** Mẹo riêng của trận (trùm phát sự kiện goiy). Bị cảnh RẮC hay băng rôn chen ngang thì chờ rồi nói lại, không mất.
   *  Đang nói dở mà có mẹo mới thì xếp hàng: câu đang hiện được đọc đủ (giu giây, theo số chữ) rồi mới tới câu sau. */
  noi(text, dur = 4) {
    const giu = clamp(text.split(' ').length * 0.26, 2.5, Math.max(2.5, dur)), q = { text, t: Math.max(dur, giu), giu, o: -1, doi: 0, da: 0, cho: 0 }, m = this.meo; if (!m) { this.meo = q; return; }
    if (m.text === text || this.hangMeo.some(k => k.text === text)) return; this.hangMeo.push(q); m.t = Math.min(m.t, Math.max(0.05, giu0(m)));
  }
  meoSau() { this.meo = this.hangMeo.shift() || null; if (this.meo && this.hangMeo.length) this.meo.t = Math.min(this.meo.t, this.meo.giu); }

  update(dt, w, { dich, n, choi }) {
    if (!this.hoc || !this.w) return; const p = w.player, N = this.hud.nho; this.t += dt; const d = hyp(p.x - this.x, p.z - this.z); this.x = p.x; this.z = p.z; if (choi && p.dashT <= 0 && d < 1) this.di += d; if (this.di > 3) this.xong('chay');
    if (this.nghi > 0) { if ((this.nghi -= dt) <= 0) this.dang = null; return; }
    const m = choi ? this.chon(w, p, N, dich, n) : null; if (m?.k !== this.dang?.k || m?.kieu !== this.dang?.kieu) { if (this.dang && this.lau < 0.7 && m && !m.gap) { if (!this.im) this.lau += dt; return; } this.dang = m; this.lau = 0; this.moi = true; if (m) this.chu.replaceChildren(...m.chu); } if (!this.im) this.lau += dt; if (m) this.dang.cho = m.cho;
  }
  /** Chọn việc đáng nhắc nhất lúc này. gap: phải hiện ngay. */
  chon(w, p, N, dich, n) {
    const cham = !this.hud.thuCong, tat = this.hud.phimTat, b = w.boss, gan = (f, xa = 99) => { let q = null, g = xa; for (const o of b.active) if (f(o)) { const d = hyp(o.x - p.x, o.z - p.z) - o.r; if (d < g) { g = d; q = o; } } return q; };
    if (!N.luot && w.hz.list.some(z => this.trung(z, p))) return { k: 'luot', gap: true, kieu: cham, chu: cham ? ['Lướt né!'] : [...kbd(tat.dash), 'lướt né!'], cho: cham ? { nut: 'bLuot' } : { nguoi: 1 } };
    if (!N.dap && dich) return { k: 'dap', gap: true, kieu: cham, chu: cham ? ['Chín rồi, đạp!'] : [...kbd(tat.rac), 'Chín rồi, đạp!'], cho: cham ? { nut: 'bRac' } : { khop: dich } };
    if (!N.dap && b.ripe && !b.finale) return { k: 'dapxa', gap: true, chu: ['Lại gần cục vàng'], cho: { khop: gan(o => o.st === ST.RIPE) } };
    if (!N.chay && this.t > 1.3) return { k: 'chay', kieu: cham, chu: cham ? ['Kéo để chạy'] : [...kbd('W', 'A', 'S', 'D'), 'chạy'], cho: cham ? { can: 1 } : { nguoi: 1 } };
    if (!N.ban) { const o = gan(q => q.st === ST.STIFF); if (o) { const xa = hyp(o.x - p.x, o.z - p.z) > 12.5; return { k: 'ban', kieu: cham + '' + xa, chu: [xa ? 'Lại gần cục đỏ' : cham ? 'Súng tự bắn cục đỏ cho mềm' : 'Rê chuột bắn cục đỏ cho mềm'], cho: { khop: o } }; } }
    if (N.dap && !N.noi && this.don > 0) { const c = gan(q => q.st === ST.STIFF && b.sk.adj[q.i].some(j => b.sk.nodes[j].st === ST.RIPE)); if (n >= 2) return { k: 'noi', gap: true, kieu: 'dap' + cham, chu: cham ? ['Nối rồi, đạp!'] : [...kbd(tat.rac), 'Nối rồi, đạp!'], cho: cham ? { nut: 'bRac' } : { khop: dich } }; if (c) return { k: 'noi', kieu: 'ke', chu: ['Khoan đạp, bắn luôn cục kế bên'], cho: { khop: c } }; }
    if (N.dap && !N.thuoc && w.remedy?.ready() && w.stats.time > 14) { if (gan(q => q.st === ST.STIFF, 8)) return { k: 'thuoc', kieu: cham, chu: cham ? ['Thử ' + BAI[w.remedy.id].ten] : [...kbd(tat.remedy), BAI[w.remedy.id].ten], cho: { nut: 'bThuoc' } }; }
    return null;
  }
  /** Đòn này sắp trúng người chơi không (ước lượng, chỉ để nhắc lướt). */
  trung(z, p) {
    if (z.phase === 'live' && z.type === 'bolt') return hyp(z.x - p.x, z.z - p.z) < 3.2; if (z.phase !== 'tele' || (z.teleMax || z.tele) - (z.t || 0) > 0.75) return false; const dx = p.x - z.x, dz = p.z - z.z, d = hyp(dx, dz);
    if (z.type === 'circle' || z.type === 'lob') return d < (z.r || 2); if (z.type === 'arc') return d < z.r && Math.cos(Math.atan2(dz, dx) - z.ang) > Math.cos(z.half || 1); if (z.type === 'line') { const u = dx * Math.cos(z.ang) + dz * Math.sin(z.ang), v = Math.abs(-dx * Math.sin(z.ang) + dz * Math.cos(z.ang)); return u > 0 && u < z.len && v < z.w / 2; } return z.type === 'ring' && d < 8;
  }
  /** Vẽ gợi ý và mẹo trận, chỉ khi tới lượt mình nói (loi.js chia lượt). */
  ve(dt, w, ai) {
    const noi = ai === 'goi' && !!this.dang;
    if (!noi) { if (!this.im) { this.im = true; this.el.className = ''; this.nutSang(null); } }
    else if (this.im || this.moi) { this.im = this.moi = false; this.el.className = 'hien'; this.wd = this.chu.offsetWidth; this.hg = this.chu.offsetHeight; this.o = -1; this.nutSang(this.dang.cho?.nut); this.hud.app.audio.ui?.('nhac'); }
    if (noi && this.dang.cho) this.dat(dt, w); this.veMeo(dt, ai === 'luat');
  }
  /** Mẹo trận: nằm trong khe dưới phim; khớp đang bắn hoặc người chơi lên tới đó thì dời xuống mép dưới. */
  veMeo(dt, noi) {
    const L = this.luat, m = this.meo; if (!noi) { if (m) { if (L.className) { if (m.da >= m.giu) this.meoSau(); m.da = m.cho = 0; m.t = Math.max(m.t, m.giu + 0.1); } if (this.meo) this.meo.cho += dt; } L.className = ''; return; } m.da += dt; m.cho = 0; if ((m.t -= dt) <= 0) { this.meoSau(); L.className = ''; return; }
    if (m.o < 0) { L.textContent = m.text; L.className = ''; L.style.transition = 'none'; m.w = L.offsetWidth; m.h = L.offsetHeight; } if ((m.doi -= dt) <= 0) { m.doi = 0.25; const u = this.hud.khe(m.w, m.h), o = chonCho(u, m.w, m.h, this.hud.loi.cam, m.o); if (o !== m.o) { L.style.left = u[o][0] + 'px'; L.style.top = u[o][1] + 'px'; if (m.o < 0) void L.offsetWidth; L.style.transition = ''; m.o = o; } } L.className = 'hien';
  }
  /** Nút đang được nhắc thì phập phồng, hai nút kia lùi lại cho khỏi rối. */
  nutSang(id) { this.hud.el?.classList.toggle('chinut', !!id); for (const b of [this.hud.bRac, this.hud.bLuot, this.hud.bThuoc]) b?.classList.toggle('goi', b.id === id); }
  /** Đặt nhãn cạnh thứ phải nhìn: nhắc về nút thì nằm trên nút; nhắc về khớp thì đứng cách ra một quãng, có dây nối tới khớp, không đè lên khớp nào. */
  dat(dt, w) {
    const c = this.dang.cho, H = this.hud, st = H.app.stage, W = H.W, V = H.vung, wd = this.wd, hg = this.hg; let bam = null, x, y, day = null;
    if (c.nut || c.can) {
      if (c.nut) { bam = H[c.nut].getBoundingClientRect(); x = bam.left + bam.width / 2; y = bam.top - (c.nut === 'bRac' ? 24 : 12); } else { x = V.trai ? W * 0.74 : W * 0.26; y = H.H * (H.doc ? 0.76 : 0.66) - 46; }
      const a = clamp(x, wd / 2 + 8, W - wd / 2 - 8); this.chu.style.setProperty('--d', clamp(x - a + wd / 2, 16, wd - 16).toFixed(0) + 'px'); this.lx = a - wd / 2; this.ly = Math.max(y - hg, H.P.y + H.P.h + 44);
    } else {
      const o = c.khop || w.player, s = st.toScreen(o.x, (o.y || 0) + (c.khop ? 0 : 0.9), o.z), r = (c.khop ? o.r * 1.05 : 1.2) * s.k, ung = GOC.map(([g, phat, xa]) => { const u = Math.cos(g), v = Math.sin(g), R = r + xa; return [clamp(s.x + u * (R + wd / 2) - wd / 2, 8, W - wd - 8), clamp(s.y + v * (R + hg / 2) - hg / 2, H.P.y + H.P.h + 40, H.H - hg - 12), phat]; });
      if ((this.doi -= dt) <= 0 || this.o < 0) { this.doi = 0.2; const k = chonCho(ung, wd, hg, H.loi.cam, this.o); if (this.o < 0) [this.lx, this.ly] = ung[k]; this.o = k; } this.lx = damp(this.lx, ung[this.o][0], 15, dt); this.ly = damp(this.ly, ung[this.o][1], 15, dt);
      const bx = clamp(s.x, this.lx + 14, this.lx + wd - 14), by = clamp(s.y, this.ly, this.ly + hg), L = Math.hypot(s.x - bx, s.y - by) || 1; if (L > r + 6) day = [bx, by, L - r - 2, Math.atan2(s.y - by, s.x - bx)];
    }
    this.chu.style.transform = `translate(${this.lx.toFixed(1)}px,${this.ly.toFixed(1)}px)`; this.chu.classList.toggle('duoi', !!(c.nut || c.can)); this.day.style.width = (day ? day[2] : 0).toFixed(1) + 'px'; if (day) this.day.style.transform = `translate(${day[0].toFixed(1)}px,${day[1].toFixed(1)}px) rotate(${day[3].toFixed(3)}rad)`;
    this.ngon.classList.toggle('an', !c.can && !(c.nut && !H.thuCong)); this.ngon.style.transform = c.can ? `translate(${x + Math.cos(this.t * 3.4) * 34 - 20}px,${y + 46 + Math.sin(this.t * 3.4) * 26}px)` : bam ? `translate(${bam.right - bam.width * 0.3}px,${bam.bottom - 30 + Math.abs(Math.sin(this.t * 5)) * 10}px)` : '';
  }
}
/** Câu đang hiện còn phải giữ thêm bao lâu nữa mới đủ đọc. */
const giu0 = m => m.giu - m.da;
/** Các chỗ đặt nhãn quanh một khớp: [góc, phạt, cách ra mấy điểm ảnh]. Phía trên và gần thì được ưu tiên. */
const GOC = [[34, 0], [96, 10], [165, 22]].flatMap(([xa, p]) => [[-90, 0], [-55, 4], [-125, 4], [-20, 9], [-160, 9], [35, 13], [145, 13], [90, 16]].map(([a, b]) => [a * Math.PI / 180, b + p, xa]));
