// GIAO DIỆN VÀ LUỒNG CHƠI. Luật nằm ở rules.js, hình ở scene.js.
{
const $ = i => document.getElementById(i), { MAN, MON, IDS, TROI, NGUOI, TAINAN, giai, sinh, khuc, dem, dung, cho, nguoiCua } = LUAT, L = 'caphochiu2';
const TENKHUC = { 1: 'đầu phố', 2: 'cuối phố', 3: 'cả phố' };
const HINH = {
  NHE: '<path d="M20 3c12 3 17 13 13 24l-10 2-4-1C8 27 4 19 8 9z" fill="#d9a45b"/><path d="M20 28 12 8M21 28 21 5M22 28 30 10" stroke="#8a5a24" stroke-width="1.6"/><path d="m19 27 5 1-2 10h-4z" fill="#8a4a28"/>',
  TO: '<path d="m25 25 11 11" stroke="#a9552d" stroke-width="6" stroke-linecap="round"/><circle cx="17" cy="17" r="13" fill="#bfe8ef" stroke="#d8443a" stroke-width="4"/><path d="M10 15c1-4 4-6 7-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
  TRON: '<rect x="4" y="16" width="30" height="18" rx="8" fill="#f08aa0"/><rect x="10" y="20" width="18" height="8" rx="4" fill="#d96a84"/><circle cx="12" cy="9" r="5" fill="#dff4fb"/><circle cx="23" cy="6" r="3.500" fill="#dff4fb"/><circle cx="31" cy="11" r="3" fill="#dff4fb"/>',
  MUA: '<path d="M3 20C5 2 35 2 37 20c-4-4-8-4-11 0-4-4-8-4-12 0-3-4-7-4-11 0z" fill="#4a86d8"/><path d="M20 6v26c0 6-8 6-8 1" stroke="#a9552d" stroke-width="3" fill="none" stroke-linecap="round"/>',
  HAI: '<rect x="6" y="28" width="28" height="8" rx="2" fill="#d8443a"/><path d="M12 28c0-6 5-6 5-12h6c0 6 5 6 5 12z" fill="#a9552d"/><circle cx="20" cy="10" r="7" fill="#c47a48"/>',
  NOI: '<path d="M5 15h8L29 4v32L13 25H5z" fill="#b6c3ca"/><path d="M29 4v32" stroke="#e8683f" stroke-width="4"/><path d="M34 14c3 4 3 8 0 12" stroke="#e8683f" stroke-width="3" fill="none" stroke-linecap="round"/>',
  DEM: '<rect x="3" y="4" width="34" height="5" rx="2" fill="#a9552d"/><path d="M6 9h28v24l-5 3-4-3-5 3-5-3-4 3-5-3z" fill="#4a50ad"/><path d="M24 14a8 8 0 1 0 3 11 7 7 0 0 1-3-11z" fill="#ffe27a"/>' };
const icon = id => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">${HINH[id]}</svg>`;
const sao = b => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1 3.300 7 7.700.9-5.700 5.200 1.500 7.600L12 18l-6.800 3.700 1.500-7.600L1 8.900 8.700 8z" fill="${b ? '#e6a413' : '#d9cba6'}"/></svg>`;
const mon = id => MON.find(m => m.id === id), moiCo = id => MAN.findIndex(m => m.ke.includes(id)); // ngày món này lần đầu lên kệ

let luu = { sao: {}, so: [], tieng: 1, ngay: 0 }; try { luu = { ...luu, ...JSON.parse(localStorage[L]) }; } catch {}
const ghi = () => { try { localStorage[L] = JSON.stringify(luu); } catch {} };
let ngay = 0, man, dat = {}, buoc = 0, nho = 0, lich = [], loi = '', loiGiai, the = {}, truoc = {}, vua;

let ac; function keu(ds, d = .13) { if (!luu.tieng) return; try { ac ??= new AudioContext(); ac.resume(); ds.forEach((h, i) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + i * .09; o.type = 'triangle'; o.frequency.value = h; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.15, s + .008); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); }); } catch {} }

function mo(k, m, st) {
  ngay = k; man = m || (k < 0 ? sinh(Math.random() * 1e9 | 0, k === -2) : MAN[k]); loiGiai = giai(man);
  dat = Object.fromEntries(IDS.map(i => [i, man.ket?.includes(i) ? 3 : man.bat?.[i] || 0])); if (st) ({ dat, buoc, nho, lich } = st); else { buoc = nho = 0; lich = []; }
  loi = man.ket ? 'Ô gọi mưa kẹt rồi, hôm nay không đòi về được.' : man.bat ? 'Bấm một món đang ở ngoài để đòi về.' : man.cuoi ? 'Hàng trên đặt ở đầu phố, hàng dưới đặt ở cuối phố. Mưa và Đêm trùm cả hai.' : 'Bấm một món để cho mượn, bấm lần nữa để đòi về. Cả phố sẽ chịu.';
  if (matchMedia('(max-width:600px)').matches && !man.ket && !man.bat && k && k !== 13) loi = man.ke_chuyen; // màn hẹp: lời dẫn nằm luôn ở kệ
  if (k >= 0) { luu.ngay = k; ghi(); }
  dung_(); ve(); CANH.xong();
}
// dựng khung một lần mỗi ngày; các lần bấm sau chỉ thay chữ
function dung_() {
  const hai = !!man.cuoi; CANH.chia(hai); $('ten').textContent = (ngay < 0 ? '' : `Ngày ${ngay + 1}: `) + man.ten; $('ke').textContent = man.ke_chuyen;
  $('khach').className = $('mon').className = hai ? 'chia' : '';
  $('khach').innerHTML = nguoiCua(man).map((ds, z) => `<section class="khu"><h3>${z ? 'Cuối phố' : 'Đầu phố'}</h3><div>${ds.map(n => `<article id="t-${n}"><canvas aria-hidden="true"></canvas><h4>${NGUOI[n].ten}<span></span></h4><p class="xin"></p><p class="dap"></p></article>`).join('')}</div></section>`).join('');
  the = {}; truoc = {}; man.nguoi.concat(man.cuoi || []).forEach(n => { const e = $('t-' + n); e.onclick = () => e.classList.toggle('moi'); the[n] = { e, c: e.querySelector('canvas'), s: e.querySelector('span'), x: e.querySelector('.xin'), d: e.querySelector('.dap') }; });
  const nut = (m, v, r) => { const an = !man.ke.includes(m.id) && !man.ket?.includes(m.id), troi = hai && TROI.includes(m.id), cot = IDS.indexOf(m.id) + 2; return `<button data-m="${m.id}" data-v="${v}" class="${an ? 'vang ' : ''}${troi ? 'troi ' : ''}${moiCo(m.id) === ngay && ngay ? 'co' : ''}" style="${hai ? `grid-column:${cot};grid-row:${troi ? '1/3' : r}` : ''}" ${an ? 'tabindex="-1"' : ''} aria-label="${m.ten}${hai ? ', ' + TENKHUC[v] : ''}. ${m.luat}">${icon(m.id)}<small>${m.nhan}</small></button>`; };
  $('mon').innerHTML = hai ? `<i style="grid-row:1">Đầu\nphố</i><i style="grid-row:2">Cuối\nphố</i>` + MON.map(m => TROI.includes(m.id) ? nut(m, 3) : nut(m, 1, 1) + nut(m, 2, 2)).join('') : MON.map(m => nut(m, 3)).join('');
}
function ve() {
  const [a, b] = nguoiCua(man), t = [khuc(dat, 1), khuc(dat, 2)], ok = [{}, {}]; let so = 0;
  [a, b].forEach((ds, z) => ds.forEach(n => {
    const g = NGUOI[n], o = the[n], v = ok[z][n] = g.ok(t[z]); so += v; const x = `“${g.dich && t[z].NOI ? g.dich : g.xin}”`, d = (v ? g.vui : g.buon)(t[z]);
    if (o.x.textContent !== x) o.x.textContent = x; o.d.textContent = d; o.e.classList.toggle('ok', v); o.s.textContent = v ? 'Chịu được' : 'Chưa chịu';
    if (truoc[n]?.[0] !== v) CANH.chandung(o.c, n, v); const doi = truoc[n] && truoc[n][1] !== d; o.e.classList.remove('moi'); if (doi) { void o.e.offsetWidth; o.e.classList.add('moi'); } truoc[n] = [v, d];
  }));
  const tong = a.length + b.length, het = so === tong; CANH.dat([{ t: t[0], dan: a, ok: ok[0] }, { t: t[1], dan: b, ok: ok[1] }]);
  document.querySelectorAll('#mon button').forEach(q => { q.setAttribute('aria-pressed', dat[q.dataset.m] === +q.dataset.v); q.toggleAttribute('data-ket', !!man.ket?.includes(q.dataset.m)); });
  $('luat').innerHTML = `<span>${loi}</span>`; $('chot').disabled = !het; $('chot').classList.toggle('duoc', het); $('chot').textContent = het ? 'Đóng cửa tiệm' : `${so}/${tong} người chịu`; $('undo').disabled = !lich.length;
  return { t, het };
}
function bam(id, v) {
  const m = mon(id); if (!cho(man, id).includes(v)) v = cho(man, id).at(-1);
  if (man.ket?.includes(id)) { loi = `${m.ten} kẹt rồi, không đòi về được.`; ve(); keu([150, 130]); return; }
  const cu = dat[id], a = [khuc(dat, 1), khuc(dat, 2)]; lich.push({ ...dat }); if (lich.length > 60) lich.shift(); dat = { ...dat, [id]: cu === v ? 0 : v }; buoc++;
  loi = cu === v ? `Đã đòi về: ${m.ten}.` : `${m.ten}${man.cuoi ? ` (${TENKHUC[v]})` : ''}: ${m.luat}`; CANH.no(cu === v ? cu : v, cu === v ? '#e8d5a8' : '#ffd84f');
  const { t, het } = capnhat(a); if (!het) keu(cu === v ? [420, 300] : [330, 500]); navigator.vibrate?.(8);
}
function capnhat(a) { // ghi sổ mọi tai nạn vừa xảy ra lần đầu
  const t = [khuc(dat, 1), khuc(dat, 2)], moi = TAINAN.filter(q => !luu.so.includes(q.id) && [0, 1].some(z => t[z][q.id] && !a[z][q.id]) && (man.cuoi || t[0][q.id])); if (moi.length) { luu.so.push(...moi.map(q => q.id)); ghi(); loi = `<b>Tai nạn mới: ${moi[0].ten}.</b> ${moi[0].ke}`; }
  const r = ve(); if (r.het) keu([523, 659, 784, 1046], .35); else if (moi.length) keu([523, 659, 784], .3); return r;
}
function lui() { if (!lich.length) return; dat = lich.pop(); loi = 'Đã lùi một bước.'; ve(); keu([300, 260]); }
const kc = l => IDS.filter(i => l[i] !== dat[i]).length;
function goiy() {
  const l = [...loiGiai].sort((a, b) => kc(a) - kc(b))[0], thua = IDS.find(i => dat[i] && !l[i]), sai = IDS.find(i => dat[i] !== l[i]), x = thua || sai; nho = 1; if (!x) { loi = 'Đủ rồi đó, đóng cửa tiệm thôi.'; return ve(); }
  loi = l[x] ? `<b>Gợi ý:</b>&nbsp;thử đặt ${mon(x).ten}${man.cuoi && l[x] < 3 ? ' ở ' + TENKHUC[l[x]] : ''}.` : `<b>Gợi ý:</b>&nbsp;thử đòi ${mon(x).ten} về.`; ve();
}
function xong() {
  if ($('chot').disabled) return; const it = dem(loiGiai[0]), han = 2 * Math.max(1, man.bat ? 7 : it) + 2, d = [[1, 'Cả phố đều chịu được'], [dem(dat) === it, man.bat ? 'Trả phố về như cũ' : `Dùng ít món nhất có thể (${it} món)`], [!nho && buoc <= han, `Xong trong ${han} lần bấm, không cần gợi ý (bạn bấm ${buoc})`]], n = d.filter(q => q[0]).length, cuoi = ngay === MAN.length - 1;
  if (ngay >= 0) { luu.sao[ngay] = Math.max(luu.sao[ngay] || 0, n); luu.ngay = Math.min(ngay + 1, MAN.length - 1); ghi(); }
  hop(`<h2>${cuoi ? 'Tiệm nghỉ một hôm' : 'Hết ngày'}</h2><p>${cuoi ? 'Bạn cất cả bảy món lên kệ. Không ai bay, không ai trượt, không cái nồi nào cãi nhau. Bà Ngoại ngồi trước cửa tới tối. Ông nội ghi ở cuối tờ giấy: “Món quý nhất là hôm không ai cần mượn gì.”' : 'Tiệm đóng cửa. Ngoài phố, mọi chuyện tạm coi là bình thường.'}</p><ul class="sao">${d.map(q => `<li>${sao(q[0])}${q[1]}</li>`).join('')}</ul><div class="cuoi"><button data-d="${ngay < 0 ? ngay : cuoi ? -2 : ngay + 1}" autofocus>${ngay < 0 ? 'Phố khác' : cuoi ? 'Chơi phố ngẫu nhiên' : 'Sang ngày mai'}</button><button class="phu" data-d="lai">Chơi lại ngày này</button></div>`);
}
function hop(h) { $('hop').innerHTML = h; if (!$('hop').open) $('hop').showModal(); }
const o = (m, i) => `<button data-d="${i}" class="${i === ngay ? 'dang' : ''}">Ngày ${i + 1}<br>${m.ten}<span>${[1, 2, 3].map(z => sao((luu.sao[i] || 0) >= z)).join('')}</span></button>`;

$('mon').onclick = e => { const b = e.target.closest('button'); if (b) { b.classList.remove('co'); vua = b; bam(b.dataset.m, +b.dataset.v); } };
$('mon').onpointerover = e => { const b = e.target.closest('button'); if (b && b !== vua && e.pointerType === 'mouse') { vua = null; const m = mon(b.dataset.m); $('luat').innerHTML = `<span><b>${m.ten}.</b> ${m.luat}${man.cuoi ? ` Chịu: ${TENKHUC[b.dataset.v]}.` : ''}</span>`; } };
$('mon').onpointerleave = () => { vua = null; $('luat').innerHTML = `<span>${loi}</span>`; };
$('undo').onclick = lui; $('goiy').onclick = goiy; $('lai').onclick = () => mo(ngay, man); $('chot').onclick = xong;
const tieng = () => { $('btieng').textContent = luu.tieng ? 'Tiếng: bật' : 'Tiếng: tắt'; }; $('btieng').onclick = () => { luu.tieng = luu.tieng ? 0 : 1; ghi(); tieng(); keu([523]); };
$('bso').onclick = () => hop(`<h2>Sổ tai nạn ${luu.so.length}/${TAINAN.length}</h2><p>Hai món ở cùng một khúc phố có thể đẻ ra chuyện thứ ba.</p><dl class="so">${TAINAN.map(q => luu.so.includes(q.id) ? `<div><dt>${q.ten}</dt><dd>${q.cap.map(z => mon(z).nhan).join(' + ')}. ${q.ke}</dd></div>` : `<div class="an"><dt>Chưa xảy ra</dt><dd>Thử cho mượn hai món cùng lúc xem.</dd></div>`).join('')}</dl><div class="cuoi"><button data-d="x">Đóng sổ</button></div>`);
$('bngay').onclick = () => hop(`<h2>Chọn ngày</h2><h3>Một con phố</h3><div class="ds">${MAN.map((m, i) => m.cuoi ? '' : o(m, i)).join('')}<button class="phu" data-d="-1">Phố ngẫu nhiên<br>Đúng một cách giải</button></div><h3>Phố chia hai khúc</h3><div class="ds">${MAN.map((m, i) => m.cuoi ? o(m, i) : '').join('')}<button class="phu" data-d="-2">Hai khúc ngẫu nhiên<br>Đúng một cách giải</button></div><div class="cuoi"><button data-d="x">Đóng</button></div>`);
$('hop').onclick = e => { const d = e.target === $('hop') ? 'x' : e.target.closest('[data-d]')?.dataset.d; if (d === undefined) return; $('hop').close(); if (d === 'x') return; d === 'lai' ? mo(ngay, man) : mo(+d); scrollTo(0, 0); };
addEventListener('keydown', e => {
  if ($('hop').open || e.metaKey || e.altKey) return; const s = /^Digit([1-7])$/.exec(e.code), p = e.key.toLowerCase();
  if (s && !e.ctrlKey) { const id = IDS[s[1] - 1]; if (man.ke.includes(id)) bam(id, man.cuoi ? (TROI.includes(id) ? 3 : e.shiftKey ? 2 : 1) : 3); } else if (p === 'z') lui(); else if (e.ctrlKey) return; else if (p === 'r') mo(ngay, man); else if (p === 'h') goiy(); else if (p === 'enter' && document.activeElement === document.body) xong();
});
tieng(); const h = window.claude?.hot; h?.snapshot?.(() => ({ ngay, man, dat, buoc, nho, lich }));
man = MAN[luu.ngay] || MAN[0]; CANH.mo($('canh')); mo(Math.min(luu.ngay, MAN.length - 1) || 0); h?.ready?.(s => { if (s?.man) mo(s.ngay, s.man, s); });
}
