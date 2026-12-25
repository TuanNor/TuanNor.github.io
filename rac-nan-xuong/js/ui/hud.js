// Giao diện trong trận: phim X-quang thay thanh máu, tim, nút RẮC, lướt, bài thuốc, cần ảo, bong bóng lời thoại, mũi tên ngoài màn hình.
// Chỉ đọc world, không bao giờ sửa. Các hàm main.js gọi: constructor(app), start(w), update(dt, w), on(e, w), stop(). (Studio Xanh - giao diện giữ)
import { ST, LUAT } from '../sim/spine.js';
import { BAI } from '../sim/remedies.js';
import { clamp, damp, hyp } from '../core/math.js';
import { h, svg } from './dom.js';
import { HINH, TIM, hinh } from './hinh.js';
import { Phim, chuoiDai } from './phim.js';
import { GoiY } from './goiy.js';
import { GiuLoi } from './loi.js';
import { CHU, BENH_NGAN, loi } from '../data/chu.js';

export const PHIM_TAT = { chuot: { rac: 'Chuột phải', dash: 'Space', remedy: 'Q' }, taycam: { rac: 'X', dash: 'A', remedy: 'B' }, cham: {} };
const TREO = 48;                                   // khoảng chừa dưới phim để treo nhãn "×5"
const VONG = 2 * Math.PI * 54;

export class Hud {
  constructor(app) {
    this.app = app; this.khiDung = null; this.nho = {}; this.cho = []; this.t = 0; this.W = 0; this.w = null;
    const nutTron = (id, viec, ten, ...con) => { const b = h('button.tron#' + id, { ariaLabel: ten, tabIndex: -1 }, ...con, h('kbd')); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); b.classList.add('an2'); app.input.press(viec); }); for (const s of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(s, () => b.classList.remove('an2')); return b; };
    this.bRac = nutTron('bRac', 'rac', 'Nhảy đạp', svg('<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="de" cx="60" cy="60" r="53"/><circle class="ranh" cx="60" cy="60" r="54"/><circle class="vong" cx="60" cy="60" r="54" transform="rotate(-90 60 60)"/></svg>'), h('span.hoi'), h('b', 'RẮC'), h('i'));
    this.bLuot = nutTron('bLuot', 'dash', 'Lướt', svg(HINH.luot)); this.bThuoc = nutTron('bThuoc', 'remedy', 'Bài thuốc', h('span.hinh'), h('span.lan'));
    this.phimC = h('canvas#hPhim'); this.g = this.phimC.getContext('2d');
    this.el = h('div#hud.an', h('div#hDau'), h('div#hTim'), this.phimC, h('div#hDen', h('i'), h('i'), h('i')), h('button#hDung', { ariaLabel: 'Tạm dừng', tabIndex: -1, onclick: () => this.khiDung?.() }, svg(HINH.dung)), h('div#hCan', h('i')), this.bRac, this.bLuot, this.bThuoc,
      h('div.mui#hMui1', h('i')), h('div.mui#hMui2', h('i')), (this.loi = new GiuLoi(this)).el, h('div#hKhen'), h('div#hBang'), h('div#hDinh'), h('div#hToa'), h('i#hDo')); document.body.append(this.el);
    const q = s => this.el.querySelector(s); this.dTim = q('#hTim'); this.den = q('#hDen'); this.can = q('#hCan'); this.mui = [q('#hMui1'), q('#hMui2')]; this.khen = q('#hKhen'); this.bang = q('#hBang'); this.dinh = q('#hDinh'); this.toa = q('#hToa'); this.do = q('#hDo');
    this.goiY = new GoiY(this); app.input.onKieu = () => { this.W = 0; }; addEventListener('resize', () => { this.W = 0; });
  }
  get thuCong() { return this.app.input.kieu !== 'cham'; }
  get phimTat() { return PHIM_TAT[this.app.input.kieu] || PHIM_TAT.chuot; }

  start(w) {
    this.w = w; const d = w.boss.def, b7 = d.id === 'b7'; this.cho = []; this.c = {}; this.timCu = -1; this.W = 0; this.gio = 0; this.el.classList.remove('an'); this.el.className = ''; this.el.classList.toggle('ketca', b7); this.loi.start();
    for (const e of [this.khen, this.bang, this.dinh, this.toa]) { e.className = ''; e.han = 0; } this.toaQuen = new Set(); this.nhan = null; this.den.classList.remove('hien'); this.bThuoc.classList.toggle('an', !w.remedy); if (w.remedy) this.bThuoc.querySelector('.hinh').innerHTML = hinh(BAI[w.remedy.id]?.icon);
    this.phim = new Phim(d, w.boss.sk, { kep: true }); this.goiY.start(w); this.xep();
    if (!w.stats.deaths && w.boss.phase === (d.startPhase || 1)) { const L = [].concat(loi(d, 'loiVao')); this.bienVao(d, w); [[0.85, L[0]], [4.6, L[1]]].forEach(([s, chu]) => chu && this.hen(s, () => this.noi({ text: chu, dur: clamp(chu.split(' ').length * 0.28, 1.8, 2.8), kien: 8 }))); }          // hai câu chào: nhãn tên vừa bóc là nói câu đầu, nhường một lượt cho gợi ý rồi nói câu sau
  }
  stop() { this.el.classList.add('an'); this.app.canvas.classList.remove('chin'); this.cho = []; this.w = null; this.goiY.tat(); }
  /** Hẹn sau s giây trong trận (đứng yên khi tạm dừng). */
  hen(s, f) { this.cho.push({ s, f }); }

  // ------------------------------------------------------------ XẾP CHỖ theo cỡ màn hình, vùng tai thỏ, tay thuận
  xep() {
    const W = this.W = innerWidth, H = this.H = innerHeight, s = getComputedStyle(this.do), px = k => parseFloat(s[k]) || 0, t = px('paddingTop'), r = px('paddingRight'), b = px('paddingBottom'), l = px('paddingLeft'), doc = this.doc = W / H < 0.85, thap = !doc && H < 520, cham = !this.thuCong;
    const pw = doc ? Math.min(W - 16 - l - r, 560) : thap ? Math.min(280, W * 0.33) : Math.min(372, W * 0.272), ph = Math.round(pw / (doc ? 4.1 : 4.6)), P = this.P = { x: Math.round(doc ? (W - pw) / 2 : (W + l - r - pw) / 2), y: doc ? t + 48 : t - 5, w: Math.round(pw), h: ph };
    this.phim.o.nhan = ph >= 84 && !doc ? this.w.boss.def.ten : ''; this.phim.W = 0; this.phim.dat(P.w, P.h); const ti = this.phim.ti; this.phimC.width = P.w * ti; this.phimC.height = (P.h + TREO) * ti; Object.assign(this.phimC.style, { left: P.x + 'px', top: P.y + 'px', width: P.w + 'px', height: P.h + TREO + 'px' });
    const trai = this.app.input.taiTrai && cham, u = this.u = cham ? clamp(Math.min(W, H) * 0.27, 94, 122) : 88, d = cham ? clamp(u * 0.62, 58, 72) : 56, cx = u / 2 + (cham ? 18 : 22), cy = u / 2 + (cham ? 20 : 26), xa = u * 0.63 + 9 + d / 2, dat = (el, x, y, kt) => { x += trai ? l : r; y += b; const X = trai ? x : W - x, Y = H - y; this.tamNut.push([X, Y, kt / 2]); Object.assign(el.style, { width: kt + 'px', height: kt + 'px', left: X - kt / 2 + 'px', top: Y - kt / 2 + 'px' }); }; this.tamNut = [];
    dat(this.bRac, cx, cy, u); dat(this.bLuot, cx + xa * 0.99, cy - u * 0.2, d); dat(this.bThuoc, cx + xa * 0.56, cy + xa * 0.84, d);
    Object.assign(this.dTim.style, { left: l + 12 + 'px', top: t + (doc ? 10 : 9) + 'px' }); Object.assign(this.den.style, doc ? { left: 'auto', right: r + 58 + 'px', top: t + 10 + 'px' } : { left: P.x + P.w + 10 + 'px', right: 'auto', top: t + 8 + 'px' }); this.khen.style.top = this.bang.style.top = P.y + P.h + (doc ? 46 : 34) + 'px'; Object.assign(this.dinh.style, { left: l + 14 + 'px', top: (doc ? P.y + P.h + 12 : t + 46) + 'px' });
    this.el.classList.toggle('cham', cham); this.el.classList.toggle('phimtat', !cham); this.el.classList.toggle('doc', doc); for (const [e, k] of [[this.bRac, 'rac'], [this.bLuot, 'dash'], [this.bThuoc, 'remedy']]) e.lastChild.textContent = this.phimTat[k] || '';
    const benNut = doc ? 0.03 : thap ? 0.09 : 0.05, benKia = doc ? 0.03 : 0.05; this.app.stage.le = { tren: (P.y + P.h) / H, duoi: (doc ? 0.22 : thap ? 0.14 : 0.06) + b / H, trai: (trai ? benNut : benKia) + l / W, phai: (trai ? benKia : benNut) + r / W };          // mép dưới là chỗ ngón tay và ba nút: máy quay giữ người chơi ở phía trên
    this.vung = { day: b + (doc ? cy + xa * 0.84 + d / 2 + 14 : 20), x1L: r + 14, x0: l + 34, x1: W - r - 34, y0: P.y + P.h + 34, y1: H - b - 34, nutX: cham ? cx + xa + d : 0, nutY: cham ? cy + xa + d * 0.5 : 0, trai }; this.el.style.setProperty('--day', this.vung.day + 'px'); for (const k of ['x', 'y', 'w', 'h']) this.el.style.setProperty('--p' + k, P[k] + 'px');
    this.choTim = (doc ? W - r - 58 - (this.w.boss.d.den ? 78 : 0) : P.x) - l - 20; this.timCu = -1;
  }

  // ------------------------------------------------------------ SỰ KIỆN
  on(e, w) {
    this.goiY.on(e, w);
    switch (e.type) {
      case 'say': this.noi(e); break;
      case 'goiy': this.goiY.noi(e.text, e.dur); break;
      case 'crackStart': this.phim.sang = 1; this.keuLai = e.hits.map(q => q.i); if (e.n >= 3 || e.full) this.el.classList.add('rut'); break;          // nhường cả màn hình cho cảnh X-quang
      case 'crackHit': this.phim.keu(e.node, e.last ? 1 : 0.35 + 0.4 * (e.k / e.n)); break;
      case 'crackEnd': { if (this.el.classList.contains('rut')) { this.el.classList.remove('rut'); this.hen(0.2, () => this.keuLai.forEach(i => this.phim.keu(i, 0.5))); } const k = CHU.khen.find(q => e.n >= q[0]); if (k && !e.full) this.hen(0.4, () => this.bat(this.khen, h('b', k[1]), 1)); break; }          // chờ chữ RẮC! tan đã rồi mới khen
      case 'heal': for (let i = 0; i < e.n; i++) this.dTim.children[w.player.hp - 1 - i]?.classList.add('ve'); this.hen(0.5, () => this.dTim.querySelectorAll('.ve').forEach(q => q.classList.remove('ve'))); break;
      case 'hurt': this.bat(this.el.firstChild, null, 0.5); if (e.ten) this.bat(this.dinh, e.ten, 1.4); break;
      case 'shield': this.bat(this.dinh, 'Đai lưng đỡ giùm', 1.2); break;
      case 'phase': this.loi.sangPha(); if (e.phase > 1) this.bien(CHU.vaoCa['pha' + e.phase], e.phase === 3 ? 3.2 : 2.2, e.phase === 3); break;
      case 'lose': this.goiY.tat2(); this.loi.start(); break;
      case 'win': this.goiY.tat2(); this.loi.start(); this.bat(this.bang, h('em', CHU.ketQua.dau), 1.6, 'dau'); { const L = [].concat(loi(w.boss.def, 'loiKhoi')); this.hen(1.7, () => this.noi({ text: L[0], dur: 2.8 })); } break;
      case 'racFail': this.bat(this.bRac, null, 0.35, 'hut'); this.lyDo = { t: 0.9, chu: e.ly === 'xa' ? 'lại gần' : e.ly === 'thieu' ? `còn ${e.n}` : 'chưa chín' }; break;
      case 'racNho': this.lyDo = { t: 3, chu: '…' }; break;                       // cả phòng đang im mà đã bấm: nút nín thở theo, tới lúc là đạp
      case 'remedyReady': this.bat(this.bThuoc, null, 0.5, 'xongHoi'); break;
      case 'remedyFail': this.bat(this.bThuoc, null, 0.35, 'hut'); break;
      case 'perk': this.nhayToa(e.id); break;
    }
  }
  /** Bật một khối trong s giây rồi tự tắt (gọi lại thì chạy lại từ đầu). */
  bat(el, con, s, lop = 'hien') { if (con != null) el.replaceChildren(...[].concat(con)); if (el === this.bang) { el.className = ''; el.style.translate = ''; } el.classList.remove(lop); void el.offsetWidth; el.classList.add(lop); el.han = this.t + s; const k = (el._k = (el._k || 0) + 1); this.hen(s, () => { if (el._k === k) el.classList.remove(lop); }); }
  bien([a, b], s, to) { this.bat(this.bang, [h('b', a), h('span', b)], s, to ? 'pha3' : 'pha'); }
  /** Tên bệnh nhân lúc vào ca: nhãn giấy dán đè lên tấm phim, vào trận là bóc ra. Máy quay luôn chừa chỗ tấm phim nên không bao giờ che mặt ai. */
  bienVao(d, w) { if (d.id === 'b7') return this.bien(CHU.vaoCa.b7, 3); this.bat(this.bang, [h('b', d.ten), h('span', BENH_NGAN[d.id] || d.benh)], 9, 'ten'); this.nhan = { t: 0, het: Math.max(1.9, w.scene?.dur || 0) }; }
  /** Cái đầu của trùm (nơi có mặt). */
  dauTrum(w) { const b = w.boss; return b.sk.id[b.def.matNode ?? 'dau'] || b.sk.nodes[0]; }
  /** Nhãn tên giữ tới lúc vào trận, ít nhất 1,85 giây cho kịp đọc bảy chữ. Máy quay lùi về làm mặt trùm lên tới nhãn thì nhãn trượt né: màn ngang né sang bên, màn dọc né lên trên; hết chỗ né mà đã đủ giờ đọc thì bóc luôn. */
  bocNhan(dt, w) {
    const q = this.nhan; if (!q) return; q.t += dt; const P = this.P, n = this.dauTrum(w), s = this.app.stage.toScreen(n.x, n.y + n.r * 0.3, n.z), R = n.r * s.k * 0.95 + 8, day = Math.max(P.y, 0) + P.h + 5; let x = 0, y = 0;
    if (s.y - R < day && s.x + R > P.x && s.x - R < P.x + P.w) { if (this.doc) y = Math.max(s.y - R - day, 4 - Math.max(P.y, 0)); else { const tr = s.x - R - P.x - P.w, ph = s.x + R - P.x, dt2 = P.x + tr < 8, dp = P.x + P.w + ph > this.W - 60; x = dt2 && !dp ? ph : dp && !dt2 ? tr : -tr < ph ? tr : ph; x = clamp(x, 8 - P.x, this.W - 60 - P.x - P.w); } }
    q.x = damp(q.x || 0, x, 14, dt); q.y = damp(q.y || 0, y, 14, dt); this.bang.style.translate = `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`; const con = s.y - R * 0.8 < day + q.y && s.x + R * 0.8 > P.x + q.x && s.x - R * 0.8 < P.x + P.w + q.x; if (q.t < q.het && !(q.t > 1.85 && con)) return;
    this.nhan = null; this.bang.classList.add('boc'); this.bang.han = this.t + 0.2; this.hen(0.2, () => { if (this.bang.classList.contains('boc')) { this.bang.className = ''; this.bang.style.translate = ''; } });
  }
  async nhayToa(id) { this._toa ||= (await import('../sim/perks.js')).TOA; const t = this._toa.find(q => q.id === id); if (t && !(this.toaT > 0)) { this.toaT = 0.8; this.bat(this.toa, [svg(hinh(t.icon)), !this.toaQuen.has(id) && t.ten], 0.9); this.toa.classList.toggle('gon', this.toaQuen.has(id)); this.toaQuen.add(id); } }
  noi(e) { this.loi.them(e); }

  // ------------------------------------------------------------ MỖI KHUNG
  update(dt, w) {
    if (!this.w) return; const dung = this.app.paused; if (dung) dt = 0; this.t += dt;
    if (this.cho.length && dt) { for (const c of this.cho) c.s -= dt; const x = this.cho.filter(c => c.s <= 0); if (x.length) { this.cho = this.cho.filter(c => c.s > 0); for (const c of x) c.f(); if (this.app.w !== w || !this.w) return; } }
    if (!this.W || this.W !== innerWidth || this.H !== innerHeight) this.xep(); if (dung) return; this.toaT = Math.max(0, (this.toaT || 0) - dt);
    const p = w.player, b = w.boss, sk = b.sk, choi = w.mode === 'play', ch = chuoiDai(sk, w.mods.chainJump), dich = p.racTarget(), lang = b.finale && b.noRac, song = dich ? sk.wave(dich.i, w.mods.chainJump) : null, n = song ? song.length : 0, thieu = b.finale ? Math.max(0, sk.count(ST.STIFF) - w.mods.finaleSkip) : 0;
    this.bocNhan(dt, w); this.deNut(p); this.veTim(p); this.vePhim(dt, w, ch, thieu, lang); this.veRac(dt, w, dich, n, thieu, choi && !lang); this.veHoi(w, p); this.veCan(); this.veMui(w, choi); this.goiY.update(dt, w, { dich, n, choi: choi && !(this.bang.han > this.t) }); this.loi.update(dt, w, song); if (b.d.den) this.veDen(b.d.den);
    this.dat('nguy', p.hp <= 1 && choi); this.dat('chin', !!dich && this.thuCong, this.app.canvas);          // đạp được thì tâm ngắm hóa vàng, khỏi thêm chữ quanh khớp
  }
  /** Bật/tắt lớp CSS, chỉ đụng DOM khi thật sự đổi. */
  dat(lop, v, el = this.el) { const k = lop + (el.id || ''); if (this.c[k] !== v) { this.c[k] = v; el.classList.toggle(lop, v); } }
  /** Người chơi lỡ chạy xuống dưới ba nút (góc sân) thì nút trong ra, lúc nào cũng thấy mình. */
  deNut(p) { const s = this.app.stage.toScreen(p.x, p.y + 0.9, p.z); this.dat('xuyen', !this.thuCong && this.tamNut.some(([x, y, r]) => hyp(s.x - x, s.y - y) < r + 14)); }
  veTim(p) {
    const n = Math.max(p.hpMax, p.hp); if (this.dTim.children.length !== n) { this.dTim.replaceChildren(...Array.from({ length: n }, () => h('i', { html: TIM }))); this.timCu = -1; } if (p.hp === this.timCu) return; this.dTim.style.setProperty('--rt', Math.min(34, this.choTim / n).toFixed(1) + 'px'); const mat = this.timCu > p.hp; this.timCu = p.hp;
    [...this.dTim.children].forEach((e, i) => { e.classList.toggle('trat', i >= p.hp); e.classList.toggle('du', i >= p.hpMax); if (mat && i === p.hp) { e.classList.remove('vua'); void e.offsetWidth; e.classList.add('vua'); } });
  }
  vePhim(dt, w, ch, thieu, lang) {
    const g = this.g, F = this.phim, P = this.P, ti = F.ti, b = w.boss, che = this.coGiSau(w); this.mo = damp(this.mo ?? 1, che ? 0.34 : 1, 7, dt);
    if ((this.gio += dt) < 1 / 45 && w.mode !== 'crack') return; const d = this.gio; this.gio = 0; g.setTransform(ti, 0, 0, ti, 0, 0); g.clearRect(0, 0, P.w, P.h + TREO); g.globalAlpha = 1;
    const C = F.ve(g, { dt: d, t: this.t, finale: b.finale, chuoi: ch, mo: this.mo });
    let chu = '', nen = '#ffc21a', x = 0, day = 0; if (lang) chu = ''; else if (b.finale && w.mode === 'play') { chu = thieu ? `còn ${thieu} khớp` : 'ĐẠP!'; nen = thieu ? '#eaf0ea' : nen; x = P.w / 2; day = P.h; } else if (ch && ch.n > 1 && w.mode !== 'win') { chu = `×${ch.n}`; for (const i of ch.khop) { x += C[i].x / ch.khop.size; day = Math.max(day, C[i].y + C[i].r); } }
    if (!chu) { this.c.nhan = 0; return; } const nhun = this.c.nhan === chu ? Math.max(0, (this.c.nhanT || 0) - d * 4) : 1; this.c.nhan = chu; this.c.nhanT = nhun;
    const co = (b.finale ? 23 : Math.min(28, 19 + (ch?.n || 0) * 1.2)) + nhun * 7; g.font = `400 ${co}px Bangers,"Dela Gothic One"`; const rong = g.measureText(chu).width + 22, cao = co * 1.12, y = P.h + 6; x = clamp(x, rong / 2 + 4, P.w - rong / 2 - 4); g.strokeStyle = '#1a1420'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, day); g.lineTo(x, y + 4); g.stroke();
    g.save(); g.translate(x, y + cao / 2); g.rotate(Math.sin(this.t * 3) * 0.04 - 0.03); g.beginPath(); g.moveTo(-rong / 2, -cao / 2); g.lineTo(rong / 2 - 7, -cao / 2); g.lineTo(rong / 2, -cao / 2 + 7); g.lineTo(rong / 2, cao / 2); g.lineTo(-rong / 2, cao / 2); g.closePath(); g.fillStyle = nen; g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = '#1a1420'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(chu, 0, co * 0.06); g.restore();
  }
  /** Người chơi, đầu trùm hoặc khớp đang chữa có nằm sau tấm phim không: có thì phim trong ra, khớp trên phim vẫn rõ. */
  coGiSau(w) { const st = this.app.stage, P = this.P, sau = (x, y, z, le) => { const s = st.toScreen(x, y, z); return s.x > P.x - le && s.x < P.x + P.w + le && s.y < P.y + P.h + le; }; if (sau(w.player.x, 1, w.player.z, 14)) return true; const N = w.boss.sk.nodes; if (sau(N[0].x, N[0].y, N[0].z, 6)) return true; for (const n of w.boss.active) if (sau(n.x, n.y, n.z, -4)) return true; return false; }
  veRac(dt, w, dich, n, thieu, choi) {
    const b = w.boss, B = this.bRac, ripe = b.ripe, keu = w.mode === 'crack' ? w.crack : null, xa = choi && !dich && ripe > 0 && !b.finale; this.lyDo && (this.lyDo.t -= dt) <= 0 && (this.lyDo = null);
    this.dat('san', !!dich || !!keu, B); this.dat('xa', xa, B); this.dat('het', b.finale && !!dich, B);
    const to = keu ? 0.95 + 0.3 * (keu.k / keu.n) : dich ? (b.finale ? 1.25 : 0.94 + Math.min(1, (n - 1) / 8) * 0.31) : 0.84; this.co = damp(this.co ?? to, to, 14, dt); const run = dich ? Math.min(3.6, b.finale ? 3.6 : (n - 1) * 0.55) * (window.__rung ?? 1) : 0, th = dich ? Math.sin(this.t * 9) * 0.018 : 0;
    B.style.transform = `translate(${((Math.random() - 0.5) * run * 2).toFixed(1)}px,${((Math.random() - 0.5) * run * 2).toFixed(1)}px) scale(${(this.co + th).toFixed(3)})`;
    if (dich || keu) this.lyDo = null; const chu = this.lyDo ? this.lyDo.chu : keu ? (keu.k ? '×' + keu.k : '') : dich ? (b.finale ? 'cả lưng!' : n > 1 ? '×' + n : '') : b.finale && choi ? `còn ${thieu}` : xa ? 'lại gần' : ''; if (chu !== this.c.chuRac) { this.c.chuRac = chu; B.children[3].textContent = chu; B.children[3].style.fontSize = /^×/.test(chu) ? 25 + Math.min(9, n || keu?.k || 0) * 2 + 'px' : ''; }
    const hoi = dich && !b.finale ? Math.min(3, (LUAT.HEAL ? LUAT.HEAL(n) : n >= 5 ? 2 : n >= 2 ? 1 : 0) + (n >= 4 ? w.mods.racHeal : 0)) : 0; if (hoi !== this.c.hoi) { this.c.hoi = hoi; B.children[1].innerHTML = TIM.repeat(hoi); }
    let am = 1; if (dich && !b.finale) for (const o of b.sk.wave(dich.i, w.mods.chainJump)) { const q = b.sk.nodes[o.i]; if (q.st === ST.RIPE) am = Math.min(am, q.heat); } const v = dich ? Math.round(am * 60) / 60 : 0; if (v !== this.c.vong) { this.c.vong = v; B.firstChild.lastChild.style.strokeDasharray = `${v * VONG} ${VONG}`; this.dat('gap', dich && am < 0.3, B); }
  }
  veHoi(w, p) {
    const d = Math.round((1 - clamp(p.dashCd / 0.8, 0, 1)) * 20) * 5; if (d !== this.c.luot) { this.c.luot = d; this.bLuot.style.setProperty('--k', d + '%'); this.dat('xong', d === 100, this.bLuot); }
    const r = w.remedy; if (!r) return; const max = r.chargeMax || 1, co = r.charge ?? (r.ready() ? 1 : 0), k = co >= max ? 100 : Math.round((1 - clamp(r.cd / (r.cdMax || 1), 0, 1)) * 50) * 2; if (k !== this.c.thuoc) { this.c.thuoc = k; this.bThuoc.style.setProperty('--k', k + '%'); } this.dat('xong', co > 0, this.bThuoc); if (max > 1 && this.c.lan !== co) { this.c.lan = co; this.bThuoc.children[1].textContent = '●'.repeat(co) + '○'.repeat(max - co); }
  }
  veCan() { const s = this.app.input.touch ? this.app.input.stick?.() : null; this.dat('co', !!s, this.can); if (!s) return; const e = this.can; if (this.c.rCan !== s.r) { this.c.rCan = s.r; e.style.width = e.style.height = s.r * 2 + 'px'; } e.style.transform = `translate(${s.x0 - s.r}px,${s.y0 - s.r}px)`; e.firstChild.style.transform = `translate(${s.x - s.x0}px,${s.y - s.y0}px)`; }
  /** Các khe để dành cho chữ, không dính vào chỗ đánh nhau: ngay dưới phim, hai góc trên, mép dưới. Trả về [x, y, phạt]. */
  khe(w, h) { const P = this.P, W = this.W, y = P.y + P.h + (this.doc ? 44 : 38), g = (W - w) / 2, V = this.vung; return this.doc ? [[g, y, 22], [10, y, 26], [W - w - 10, y, 26], [g, this.H - V.day - h, 30]] : [[g, y, 22], [V.x0 - 22, y, 24], [W - w - V.x1L, y, 24], [V.x0 - 22, this.H - V.day - h, 34], [g, this.H - V.day - h, 36]]; }
  /** Mũi tên ở mép: (1) không còn chỗ đau nào trong khung hình, (2) khớp chín sắp nguội nằm ngoài khung hình. */
  veMui(w, choi) {
    const st = this.app.stage, V = this.vung, p = w.player, trong = s => s.x > 6 && s.x < this.W - 6 && s.y > this.P.y + this.P.h - 10 && s.y < this.H - 6; let gan = null, gd = 1e9, nguoi = null, thay = false;
    if (choi) for (const n of w.boss.active) { const s = st.toScreen(n.x, n.y, n.z), t = trong(s), d = hyp(n.x - p.x, n.z - p.z); if (t) thay = true; else { if (d < gd) { gd = d; gan = n; } if (n.st === ST.RIPE && n.heat < 0.45 && !w.boss.finale && (!nguoi || n.heat < nguoi.heat)) nguoi = n; } }
    this.datMui(0, thay ? null : gan, V); this.datMui(1, nguoi && nguoi !== (thay ? null : gan) ? nguoi : null, V);
  }
  datMui(k, n, V) {
    const e = this.mui[k]; this.dat('hien', !!n, e); if (!n) return; const s = this.app.stage.toScreen(n.x, n.y, n.z), cx = this.W / 2, cy = this.H / 2; let x = clamp(s.x, V.x0, V.x1), y = clamp(s.y, V.y0, V.y1); if (V.nutX && (V.trai ? x < V.nutX : x > this.W - V.nutX)) y = Math.min(y, this.H - V.nutY - 20);
    e.style.transform = `translate(${x}px,${y}px)`; e.firstChild.style.transform = `rotate(${Math.atan2(s.y - y || s.y - cy, s.x - x || s.x - cx)}rad)`; this.dat('chin', n.st === ST.RIPE, e);
  }
  /** Ca 2: đèn giao thông, để khỏi phải ngước tìm cột đèn. */
  veDen(d) { this.dat('hien', true, this.den); const m = { do: 0, vang: 1, xanh: 2, chop: 1 }[d.mau] ?? 2; if (m !== this.c.den) { this.c.den = m; [...this.den.children].forEach((e, i) => e.classList.toggle('sang', i === m)); } const k = Math.round((d.nap || 0) * 20); if (k !== this.c.nap) { this.c.nap = k; this.den.style.setProperty('--nap', k * 5 + '%'); } }
}
