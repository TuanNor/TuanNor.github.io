// Chữ và bảng trên màn hình: ít, đúng lúc. Mỗi chỗ chỉ một việc.
import { ve } from './hinh.js'; import { LUAT, REGIONS, STAGES } from './story.js';
const $ = i => document.getElementById(i), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const LUA = '<svg viewBox="0 0 18 24" aria-hidden="true"><path fill="currentColor" d="M9 0c1.5 5 7.500 7.500 7.500 14.500A7.500 8.500 0 0 1 9 23.500 7.500 8.500 0 0 1 1.500 14.500C1.500 10.500 4 9 5 6c1 1.500 1.500 2.500 2 4C8.500 7.500 9.500 4 9 0z"/></svg>';
const nut = (t, f, c) => { const b = el('button', c, t); b.onclick = () => f(b); return b; };
export const luatChu = (id, dev) => { const q = LUAT[id].chu.split('|'); return dev === 'tay' ? q[0] : q[1] || q[0]; };
export const ui = {
  timers: {}, dev: 'tay',
  _s(id, on) { $(id).classList.toggle('on', on); },
  load(f, msg) { $('nap').querySelector('i').style.width = Math.round(f * 100) + '%'; if (msg) $('nap').querySelector('p').textContent = msg; },
  loaded() { const n = $('nap'); n.style.opacity = 0; n.style.pointerEvents = 'none'; setTimeout(() => n.remove(), 1300); },
  title(on, moi, rows) { this._s('tua', on); this.prompt(on ? moi : ''); const w = $('tuanut'); w.textContent = ''; w.classList.toggle('on', !!(on && rows)); if (on && rows) for (const [t, f] of rows) w.append(nut(t, f)); },
  prompt(t) { if (t) $('moi').firstElementChild.textContent = t; this._s('moi', !!t); },
  note(t) { if (t) $('so').textContent = t; this._s('so', !!t); },
  hint(t) { if (t) $('hd').textContent = t; this._s('hd', !!t); },
  name(n, s) { if (n) { const e = $('ten'); e.children[0].textContent = n; e.children[1].textContent = s || ''; } this._s('ten', !!n); this.count(''); },
  count(t) { $('dem').textContent = t || ''; },
  strands(n) { $('soi').style.display = n < 0 ? 'none' : 'flex'; [...$('soi').children].forEach((e, i) => e.classList.toggle('dut', i >= n)); },
  card(a, b, k) { if (a) { const e = $('the').children; e[0].textContent = k || ''; e[1].textContent = a; e[2].textContent = b || ''; } this._s('the', !!a); },
  shout(t, col) { const e = $('keu'); if (t) { e.textContent = t; e.style.color = col || ''; } e.classList.toggle('on', !!t); },
  word(t, ms = 1300) { $('loi').textContent = t; this._s('loi', true); clearTimeout(this.timers.w); this.timers.w = setTimeout(() => this._s('loi', false), ms); },
  flames(n, on = true) { $('luaso').textContent = n; this._s('lua', on); },
  pauseBtn(on) { $('dung').style.visibility = on ? 'visible' : 'hidden'; },
  onPause(f) { $('dung').onclick = f; },
  // ---- thẻ luật: lần đầu gặp thì hiện to ở giữa, chạm một cái là thu xuống góc, làm được rồi thì tắt ----
  rule(id, big, moi) {
    const e = $('luat'); if (!id) { e.classList.remove('on'); this._stop?.(); this._stop = null; this.rid = null; return; } if (this.rid !== id) { this._stop?.(); this.rid = id; e.querySelector('b').textContent = LUAT[id]?.ten || ''; this._stop = ve(e.querySelector('canvas'), id, this.dev); } e.querySelector('span').textContent = LUAT[id] ? luatChu(id, this.dev) : ''; e.querySelector('em').textContent = moi || ''; e.classList.toggle('to', !!big); e.classList.add('on');
  },
  tay(id, chu) { const e = $('luat'); this._stop?.(); this.rid = 'x' + id; e.querySelector('b').textContent = ''; e.querySelector('span').textContent = chu; e.querySelector('em').textContent = ''; this._stop = ve(e.querySelector('canvas'), id, this.dev); e.classList.remove('to'); e.classList.add('on'); }, // hình nhỏ dạy tay lúc mở đầu
  panel(title, rows, light = false) { // rows: [chữ, hàm, lớp] | phần tử
    const b = $('bang'), d = b.firstElementChild; d.textContent = ''; if (!title) { b.classList.remove('on'); return; } d.append(el('h2', '', title)); for (const r of rows) d.append(r instanceof Node ? r : nut(...r)); b.classList.toggle('nhe', light); b.classList.add('on'); b.scrollTop = 0; d.querySelector('button')?.focus({ preventScroll: true });
  },
  pair(...r) { const w = el('div', 'doi'); for (const x of r) if (x) w.append(nut(...x)); return w; },
  // ---- bảng xong màn ----
  result(o) { // {ten, n, best, xong, last, on(tên nút)}
    const e = $('ket'), d = e.firstElementChild; d.textContent = ''; if (!o) { e.classList.remove('on'); return; } const f = el('div', 'balua'); f.innerHTML = LUA.repeat(3); [...f.children].forEach((s, i) => { if (i < o.n) { s.classList.add('chay'); s.style.animationDelay = 0.15 + i * 0.22 + 's'; } }); f.setAttribute('role', 'img'); f.setAttribute('aria-label', `${o.n} trên 3 ngọn lửa`); const p = el('p', '', o.xong); d.append(f, el('h2', '', o.ten), p); const w = el('div', 'ba'); w.append(nut('Chơi lại', () => o.on('lai')), nut(o.tiep || 'Màn tiếp', () => o.on('tiep'), 'chinh'), nut('Bản đồ', () => o.on('bando'))); d.append(w); e.classList.add('on'); w.children[1].focus({ preventScroll: true });
  },
  // ---- bản đồ: tám dải trời, ba màn mỗi dải ----
  map(o) { // {fl, mo, cur, pick(i), back(), all()}
    const e = $('bando'), d = e.firstElementChild; d.textContent = ''; if (!o) { e.classList.remove('on'); return; } const top = el('header'), sum = Object.values(o.fl).reduce((a, b) => a + b, 0); top.append(nut('Quay lại', o.back, 'nho'), el('h2', '', 'Tám vùng trời')); const s = el('span', 'tong'); s.innerHTML = LUA; s.append(`${sum}/72`); top.append(s); d.append(top); const g = el('div', 'dai');
    REGIONS.forEach((R, r) => { const b = el('section', 'vung'), open = o.mo >= r * 3; b.style.backgroundImage = `linear-gradient(90deg,rgba(16,16,48,.62),rgba(16,16,48,.10) 62%),url(anh/${R.id}.jpg)`; b.classList.toggle('khoa', !open); const h = el('h3'); h.append(el('b', '', R.name), el('small', '', R.line)); b.append(h); const w = el('div', 'nut3'); STAGES.forEach((S, i) => { if (S.r !== r) return; const n = o.fl[S.id] || 0, k = nut('', () => o.pick(i), i === o.cur ? 'day' : ''); k.disabled = i > o.mo; k.setAttribute('aria-label', `Màn ${i + 1}: ${S.name}, ${n} trên 3 ngọn lửa${i > o.mo ? ', chưa mở' : ''}`); const c = el('i', '', i + 1); const f = el('u'); f.innerHTML = LUA.repeat(3); [...f.children].forEach((q, j) => q.classList.toggle('chay', j < n)); k.append(c, el('span', '', S.name), f); w.append(k); }); b.append(w); g.append(b); });
    d.append(g); if (o.mo < STAGES.length - 1) { const q = el('p', 'chuthich', 'Xong một màn thì mở màn kế tiếp. '); q.append(nut('Mở hết các màn', o.all, 'nho gach')); d.append(q); } e.classList.add('on'); const c = d.querySelectorAll('.nut3 button')[Math.min(o.cur ?? o.mo, STAGES.length - 1)]; c?.scrollIntoView({ block: 'center' }); (c?.disabled ? top.firstElementChild : c)?.focus({ preventScroll: true });
  },
  // ---- trang Cách chơi ----
  guide(o) { // {seen, back()}
    const e = $('cach'), d = e.firstElementChild; d.textContent = ''; (this._ve || []).forEach(f => f()); this._ve = []; if (!o) { e.classList.remove('on'); return; } const T = this.dev, w = { tay: ['Đặt một ngón tay chỗ nào cũng được rồi rê. Diều bay theo hướng tay.', 'Cá loé trắng là sắp nhảy. Nhấc tay ra để buông dây, nó rơi xuống thì chạm lại.'], chuot: ['Diều bay theo con trỏ chuột, không cần giữ nút.', 'Cá loé trắng là sắp nhảy. Bấm chuột để buông dây, nó rơi xuống thì thả nút.'], phim: ['Dùng phím mũi tên hoặc WASD để đưa diều.', 'Cá loé trắng là sắp nhảy. Bấm phím cách để buông dây, nó rơi xuống thì thả phím.'] }[T] || ['Dùng cần trái để đưa diều.', 'Cá loé trắng là sắp nhảy. Bấm một nút để buông dây.'];
    const top = el('header'); top.append(nut('Quay lại', o.back, 'nho'), el('h2', '', 'Cách chơi'), el('span')); d.append(top); const g = el('div', 'the3'), add = (id, t, p) => { const a = el('article'), cv = el('canvas'); a.append(cv); const x = el('div'); x.append(el('b', '', t), el('p', '', p)); a.append(x); g.append(a); this._ve.push(ve(cv, id, T)); }; e.classList.add('on');
    add('dieu', 'Đưa diều', w[0]); add('sang', 'Tìm chỗ sáng', 'Màn nào cũng vậy: chỗ nào sáng thì đưa diều vào đó.'); add('buong', 'Loé trắng thì buông', w[1]); add('daydo', 'Màu của dây', 'Dây vàng là vừa tay. Dây đỏ là kéo xa quá, đưa diều lại gần kẻo đứt sợi.'); add('balua', 'Ba ngọn lửa', 'Xong màn được một ngọn, làm khéo được hai, ba ngọn. Lửa làm đèn thuyền sáng hơn.'); d.append(g);
    const L = Object.keys(LUAT).filter(k => o.seen[k]); if (L.length) { d.append(el('h3', '', 'Những điều đã học')); const h = g; const g2 = el('div', 'the3'); d.append(g2); for (const k of L) { const a = el('article'), cv = el('canvas'); a.append(cv); const x = el('div'); x.append(el('b', '', LUAT[k].ten), el('p', '', luatChu(k, T))); a.append(x); g2.append(a); this._ve.push(ve(cv, k, T)); } } d.append(el('p', 'chuthich ghi', 'Tiếng đàn piano: Salamander Grand Piano của Alexander Holm (CC BY 3.0). Nhạc cụ khác: VCSL và VSCO 2 CE của Versilian Studios, BBC Symphony Orchestra và LABS của Spitfire Audio. Tiếng động: BigSoundBank, Kenney. Dựng hình bằng three.js. Phông chữ Charm và Be Vietnam Pro.')); e.scrollTop = 0; top.firstElementChild.focus({ preventScroll: true });
  },
  free(opts, cur, pick) { const w = $('tuado'); w.textContent = ''; w.classList.toggle('on', !!opts); if (opts) opts.forEach(([k, t]) => { const b = nut(t, () => { [...w.children].forEach(x => x.className = ''); b.className = 'dang'; pick(k); }, k === cur ? 'dang' : ''); w.append(b); }); },
  hideAll() { for (const i of ['tua', 'moi', 'so', 'hd', 'ten', 'the', 'loi']) this._s(i, false); $('tuanut').classList.remove('on'); this.shout(''); this.rule(null); this.result(null); this.map(null); this.guide(null); },
};
