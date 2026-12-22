'use strict';
// ===== LUỒNG GAME =====
const $ = s => document.querySelector(s);
const clamp = v => Math.max(0, Math.min(100, Math.round(v)));
const prop = id => PROPS.find(x => x.id === id);
const actorOf = id => ACTORS.find(x => x.id === id);
const fmt = o => ['h', 't', 'b'].filter(k => o[k]).map(k => `${LABEL[k]} ${o[k] > 0 ? '+' : ''}${o[k]}`).join(' · ');
const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);

// ---------- LƯU ----------
const G = { best: {}, tut: {}, seenIntro: false, order: 0 };
function load() { try { const d = JSON.parse(localStorage.getItem('nlba_v3') || '{}'); Object.assign(G, { best: d.best || {}, tut: d.tut || {}, seenIntro: !!d.seenIntro }); } catch (e) {} }
function save() { try { localStorage.setItem('nlba_v3', JSON.stringify({ best: G.best, tut: G.tut, seenIntro: G.seenIntro })); } catch (e) {} }
const totals = () => {
  let money = 0, st = 0; Object.values(G.best).forEach(b => { money += b.profit; st += b.stars; }); return { money, st };
};
const weekDone = w => ORDERS.every((o, i) => o.week !== w || G.best[i]);
const weekOpen = w => w === 0 || weekDone(w - 1);
const orderOpen = i => { const o = ORDERS[i]; if (!weekOpen(o.week)) return false; const prev = ORDERS.findIndex(x => x.week === o.week); return i === prev || !!G.best[i - 1]; };

// ---------- KHUNG ----------
let screen = 'intro', plan = null, live = null, cv = null, cctx = null, hoverId = null, paused = false;
function updHeader() {
  const t = totals();
  $('#hMoney').textContent = t.money; $('#hRep').textContent = t.st + '/27';
  $('#hMute').textContent = SFX.muted ? 'Bật tiếng' : 'Tắt tiếng';
}
function show(name, html) {
  screen = name; const el = $('#screen');
  el.classList.remove('in'); el.innerHTML = html; void el.offsetWidth; el.classList.add('in');
  cv = $('#cv'); cctx = cv ? cv.getContext('2d') : null; hoverId = null;
  if (cv) { cv.addEventListener('mousemove', onMove); cv.addEventListener('mouseleave', () => { hoverId = null; cv.style.cursor = ''; }); cv.addEventListener('click', onClickScene); }
  updHeader(); ambience();
}
document.addEventListener('click', e => { SFX.init(); if (e.target.closest('button,.item,.ocard')) SFX.click(); }, true);
document.addEventListener('mouseover', e => { const b = e.target.closest('button,.item,.ocard'); if (b && !b.contains(e.relatedTarget)) SFX.hover(); });

function ambience() {
  const loc = screen === 'live' || screen === 'plan' ? WEEKS[ORDERS[G.order].week].loc : screen === 'brief' ? WEEKS[ORDERS[G.order].week].loc : null;
  const P = plan ? plan.props : new Set();
  if (!loc) return SFX.setAmbience({ wind: 0.25 });
  SFX.setAmbience({
    rain: loc === 'city' ? (P.has('rain') ? 1 : 0.55) : (P.has('rain') ? 0.85 : 0),
    wind: loc === 'pine' ? 0.8 : loc === 'village' ? 0.45 : 0.3,
    crowd: screen === 'live' && live && live.phase === 'run' ? 0.7 : 0
  });
}

function barsHTML(s, need, nums, id) {
  return ['h', 't', 'b'].map(k => {
    const v = clamp(s[k]), met = v >= need[k];
    return `<div class="bar"><div class="lab"><span>${LABEL[k]}</span>
      <span class="${met ? 'ok' : 'bad'}">${nums ? v + ' / ' + need[k] : (met ? 'đạt ngưỡng' : 'chưa đạt')}</span></div>
      <div class="tw"><div class="track"><div class="fill" ${id ? `data-v="${v}" style="width:0;` : `style="width:${v}%;`}background:${COLOR[k]}"></div></div>
      <div class="tick" style="left:calc(${need[k]}% - 1px)"></div></div></div>`;
  }).join('');
}

// ---------- ICON ----------
const ICON = {};
function makeIcons() {
  PROPS.forEach(p => { const c = document.createElement('canvas'); c.width = 16; c.height = 16; drawPropIcon(c, p.id); ICON[p.id] = c.toDataURL(); });
  ACTORS.forEach(a => {
    const c = document.createElement('canvas'); c.width = 14; c.height = 28; ctx = c.getContext('2d');
    person(2, 3, { skin: '#d8c7b3', hair: a.hair, style: a.female ? 'long' : (a.id === 'quy' ? 'bald' : 'short'), female: a.female, body: '#111113', leg: '#0a0a0b', shirt: a.female ? null : '#e8e3d6', tie: a.female ? null : '#0a0a0b' });
    ICON['a_' + a.id] = c.toDataURL();
  });
  Object.keys(LOCATIONS).forEach(k => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawScene(c.getContext('2d'), { loc: k, props: new Set(k === 'city' ? ['umb'] : ['umb', 'rose']), actor: 'lan', t: 40, L: null, dt: 0 }); ICON['loc_' + k] = c.toDataURL('image/jpeg', 0.85); });
  FX.clear();
}

// ---------- MÀN HÌNH ----------
function intro() {
  show('intro', `<div class="grid"><div class="panel"><canvas id="cv" width="${W}" height="${H}"></canvas></div>
  <div class="panel"><h2>Dịch vụ “Người lạ bí ẩn”</h2>
  <p>Khách hàng trả tiền trước khi mất. Họ muốn đám tang của mình để lại <b>một câu hỏi không ai trả lời được</b>: một vị khách lạ đến, khóc lặng lẽ, rồi biến mất.</p>
  <p>Bạn là người dàn dựng tất cả.</p>
  <h3>Cách chơi</h3>
  <ol class="small how">
    <li>Đọc hồ sơ khách. Dùng ngân sách của họ để thuê <b>một diễn viên</b> và chọn đạo cụ. Tiền thừa là lợi nhuận.</li>
    <li>Đạt ngưỡng 3 thanh <b>Hoành tráng · Trang trọng · Bí ẩn</b> (vạch trắng là ngưỡng).</li>
    <li>Sự cố hiện bằng dấu <b>!</b> hoặc <b>?</b> trên đầu nhân vật: bấm vào người đó, hoặc phím <kbd>E</kbd>.</li>
    <li>Chuông vang, cả họ cúi đầu: đó là <b>khoảnh khắc thiêng</b>, bấm <kbd>F</kbd>. Bấm sai lúc bị trừ điểm.</li>
  </ol>
  <p class="small muted">3 địa điểm, 9 đơn hàng, khoảng 25–30 phút. Tiến độ tự lưu trong trình duyệt. Nên đeo tai nghe.</p>
  <button class="main" onclick="G.seenIntro=true;save();mapScreen()">Mở sổ đơn hàng</button></div></div>`);
}

function mapScreen() {
  const t = totals();
  show('map', `<div class="mapgrid">${WEEKS.map((w, wi) => {
    const open = weekOpen(wi), L = LOCATIONS[w.loc];
    return `<div class="week ${open ? '' : 'locked'}">
      <div class="wimg" style="background-image:url(${ICON['loc_' + w.loc]})"><span>${w.name}</span></div>
      <h3>${L.name}</h3><p class="small muted">${L.sub}. ${w.note}</p>
      ${ORDERS.map((o, i) => o.week !== wi ? '' : (() => {
        const ok = orderOpen(i), b = G.best[i];
        return `<div class="ocard ${ok ? '' : 'locked'}" ${ok ? `onclick="G.order=${i};brief()"` : ''}>
          <div><b>${o.name}</b><div class="small muted">${o.job}</div></div>
          <div class="r"><div class="st">${b ? stars(b.stars) : (ok ? 'Mới' : 'Khoá')}</div><div class="small muted">${o.budget} $</div></div></div>`;
      })()).join('')}
      ${open ? '' : '<p class="small muted">Hoàn thành tuần trước để mở.</p>'}</div>`;
  }).join('')}</div>
  <p class="small muted center">Tổng lợi nhuận tốt nhất: ${t.money} $ · Sao: ${t.st}/27 ·
  <a href="#" onclick="if(confirm('Xoá toàn bộ tiến độ?')){G.best={};G.tut={};save();mapScreen()}return false">Chơi lại từ đầu</a></p>`);
}

function brief() {
  const o = ORDERS[G.order], L = LOCATIONS[WEEKS[o.week].loc];
  show('brief', `<div class="grid"><div class="letter">
    <div class="lhead"><canvas id="portrait" width="48" height="48"></canvas>
      <div><p class="small">HỒ SƠ KHÁCH HÀNG #${G.order + 1} · ${L.name.toUpperCase()}</p>
      <h2>${o.name}, ${o.age} tuổi</h2><p>${o.job[0].toUpperCase() + o.job.slice(1)}.</p></div></div>
    <p class="wish">${o.wish}</p>
    ${o.family.map(f => `<p>• ${f}</p>`).join('')}
  </div><div class="panel">
    <h3 style="margin-top:0">Ngân sách</h3><p class="big">${o.budget} $</p>
    <h3>Ngưỡng tối thiểu</h3>
    <table>${['h', 't', 'b'].map(k => `<tr><td>${LABEL[k]}</td><td class="r">${o.need[k]}</td></tr>`).join('')}</table>
    <p class="small muted">Khoảng ${o.incidents} sự cố.${o.week >= 1 ? ' Có thể có phóng viên săn ảnh.' : ''}</p>
    <div class="row"><button onclick="mapScreen()">Về sổ đơn</button><button class="main" onclick="planStart()">Lên kế hoạch</button></div>
  </div></div>`);
  drawPortrait($('#portrait'), o.portrait);
}

function planScore(o, p) {
  const base = LOCATIONS[WEEKS[o.week].loc].base, s = { ...base }, notes = [];
  p.props.forEach(id => { const x = prop(id); s.h += x.h; s.t += x.t; s.b += x.b; });
  if (p.actor) { const a = actorOf(p.actor); s.h += a.h; s.t += a.t; s.b += a.b; }
  o.rules.forEach(r => { if (p.props.has(r.if)) { s.h += r.h || 0; s.t += r.t || 0; s.b += r.b || 0; notes.push(r); } });
  return { s, notes };
}
function planCost(p) { let c = 0; p.props.forEach(id => c += prop(id).cost); if (p.actor) c += actorOf(p.actor).cost; return c; }

function planStart() { plan = { props: new Set(), actor: null }; planScreen(); }
function planScreen() {
  const o = ORDERS[G.order];
  show('plan', `<div class="grid"><div>
    <div class="panel"><canvas id="cv" width="${W}" height="${H}"></canvas></div>
    <div class="panel mt"><h3 style="margin-top:0">Dự báo · ${o.name}</h3><div id="fc"></div><div id="notes"></div></div></div>
  <div class="panel">
    <div class="spread"><h3 style="margin-top:0">Ngân sách còn</h3><span id="left" class="big"></span></div>
    <h3>Diễn viên <span class="muted small">(chọn 1)</span></h3>
    <div class="cards">${ACTORS.map(a => {
      const lock = a.week > o.week;
      return `<div class="item actor ${lock ? 'locked' : ''}" data-a="${a.id}" ${lock ? '' : `onclick="pickActor('${a.id}')"`}>
        <img class="aico" src="${ICON['a_' + a.id]}" alt=""><div><div class="n">${a.name} <span class="muted small">· ${a.tag}</span></div>
        <div class="d">${lock ? 'Mở từ tuần ' + (a.week + 1) : a.desc}</div><div class="eff">${fmt(a)}</div></div><div class="cost">${a.cost} $</div></div>`;
    }).join('')}</div>
    <h3>Đạo cụ</h3>
    <div class="cards two">${PROPS.map(p => `<div class="item prop" data-p="${p.id}" onclick="toggleProp('${p.id}')">
      <img class="pico" src="${ICON[p.id]}" alt=""><div><div class="n">${p.name}</div><div class="d">${p.desc}</div><div class="eff">${fmt(p)}</div></div><div class="cost">${p.cost} $</div></div>`).join('')}</div>
    <div class="err" id="err"></div>
    <div class="row"><button onclick="brief()">Hồ sơ</button><button class="main grow" onclick="tryStart()">Bắt đầu đám tang</button></div>
  </div></div>`);
  refreshPlan();
}
function refreshPlan() {
  const o = ORDERS[G.order], { s, notes } = planScore(o, plan), left = o.budget - planCost(plan);
  $('#fc').innerHTML = barsHTML(s, o.need, false);
  $('#notes').innerHTML = notes.map(n => `<div class="small ${(n.h || 0) + (n.t || 0) + (n.b || 0) >= 0 ? 'ok' : 'bad'}">${n.note} (${fmt(n)})</div>`).join('');
  const el = $('#left'); el.textContent = left + ' $'; el.className = 'big ' + (left < 0 ? 'bad' : '');
  document.querySelectorAll('.item.prop').forEach(d => d.classList.toggle('on', plan.props.has(d.dataset.p)));
  document.querySelectorAll('.item.actor').forEach(d => d.classList.toggle('on', plan.actor === d.dataset.a));
  $('#err').textContent = '';
  ambience();
}
function pickActor(id) { plan.actor = id; SFX.toggle(true); refreshPlan(); }
function toggleProp(id) { const on = !plan.props.has(id); on ? plan.props.add(id) : plan.props.delete(id); SFX.toggle(on); refreshPlan(); }
function tryStart() {
  const o = ORDERS[G.order];
  if (!plan.actor) { $('#err').textContent = 'Cần thuê một diễn viên trước.'; SFX.bad(); return; }
  if (planCost(plan) > o.budget) { $('#err').textContent = 'Vượt ngân sách của khách. Bỏ bớt món nào đó.'; SFX.bad(); return; }
  startLive();
}

// ---------- ĐÁM TANG ----------
function startLive() {
  const o = ORDERS[G.order], a = actorOf(plan.actor);
  const rels = [0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5);
  const slots = o.incidents === 2 ? [INC_SLOTS[0], INC_SLOTS[1]] : INC_SLOTS.slice(0, o.incidents).sort((x, y) => x[0] - y[0]);
  const incidents = slots.map((sl, i) => {
    let type = Math.random() < a.forget ? 'forget' : (o.week >= 1 && Math.random() < 0.45 ? 'reporter' : 'approach');
    if (G.order === 0) type = i === 0 ? 'approach' : 'forget';
    if (G.order === 3 && i === 0) type = 'reporter';
    return { id: i, start: sl[0] + Math.random() * (sl[1] - sl[0]), dur: INC_DUR, type, rel: rels[i], state: 'wait', endT: 0, pEnd: 0, pos: null };
  });
  if (incidents.filter(i => i.type === 'forget').length > 1) incidents.forEach((i, k) => { if (k > 0 && i.type === 'forget' && Math.random() < 0.5) i.type = 'approach'; });
  live = { t: 0, phase: 'run', paused: false, sacredOn: [false, false], delta: { h: 0, t: 0, b: 0 }, log: [], incidents, fUsed: [false, false],
    wrong: 0, beat: -1, cer: 0, fCount: 0, base: planScore(o, plan), cues: {} };
  FX.clear(); paused = false;
  show('live', `<div class="grid"><div class="panel"><div class="cvwrap"><canvas id="cv" width="${W}" height="${H}"></canvas>
      <div class="pause" id="pause" hidden><div><h2>Tạm dừng</h2><p class="small">Bấm <kbd>Esc</kbd> hoặc nút dưới để chơi tiếp.</p><button class="main" onclick="togglePause()">Chơi tiếp</button></div></div></div>
      <div class="tut" id="tut" hidden></div></div>
    <div class="panel"><div class="caption" id="cap"></div>
      <div id="bars"></div><div id="incs"></div>
      <button id="fbtn" onclick="pressF()">F</button>
      <div class="small muted center">Bày tỏ lòng thành kính · <kbd>F</kbd> &nbsp; Xử lý sự cố · <kbd>E</kbd> &nbsp; Tạm dừng · <kbd>Esc</kbd></div>
      <div class="log" id="log"></div></div></div>`);
  renderLiveBars();
}
const liveScore = () => { const b = live.base.s; return { h: b.h + live.delta.h, t: b.t + live.delta.t, b: b.b + live.delta.b }; };
function renderLiveBars() { const el = $('#bars'); if (el) el.innerHTML = barsHTML(liveScore(), ORDERS[G.order].need, false); }
function apply(d, msg, good) {
  live.delta.h += d.h || 0; live.delta.t += d.t || 0; live.delta.b += d.b || 0;
  live.log.unshift({ msg, good, d });
  $('#log').innerHTML = live.log.map(l => `<div class="${l.good ? 'ok' : 'bad'}">${l.msg}${fmt(l.d) ? ` <span class="muted">(${fmt(l.d)})</span>` : ''}</div>`).join('');
  renderLiveBars();
}

function tutorial(key, html) {
  if (G.tut[key]) return false;
  if (['sacred', 'approach', 'forget', 'final'].includes(key) && G.order !== 0) return false;
  G.tut[key] = true; save(); live.paused = true;
  const el = $('#tut'); el.hidden = false;
  el.innerHTML = html + '<br><button onclick="resumeTut()">Đã hiểu (Enter)</button>';
  return true;
}
function resumeTut() { if (!live || paused) return; live.paused = false; $('#tut').hidden = true; }
function togglePause() {
  if (!live || live.paused && !paused) return;
  paused = !paused; live.paused = paused; $('#pause').hidden = !paused;
}

const INC_TXT = {
  approach: ['<b>Một người họ hàng</b> đang tiến lại gần vị khách lạ.', 'Cho người kéo bác ấy đi uống trà'],
  forget: ['<b>Diễn viên quên vai</b>, đứng ngơ ngác giữa đám đông.', 'Ra hiệu nhắc vai'],
  reporter: ['<b>Phóng viên</b> đang chen vào chụp ảnh vị khách lạ.', 'Gọi bảo vệ mời ra ngoài']
};
function renderInc() {
  const el = $('#incs'); if (!el) return;
  el.innerHTML = live.incidents.filter(i => i.state === 'active').map(i =>
    `<div class="inc">${INC_TXT[i.type][0]}<div class="timer" data-id="${i.id}"></div>
      <button onclick="resolveInc(${i.id})">${INC_TXT[i.type][1]} (E)</button></div>`).join('');
}
function resolveInc(id) {
  const i = live.incidents.find(x => x.id === id);
  if (!i || i.state !== 'active' || live.paused) return;
  i.state = 'ok'; i.pEnd = Math.min(1, (live.t - i.start) / i.dur); i.endT = live.t;
  if (i.pos) FX.puff(i.pos[0] + 5, i.pos[1] + 12, 8);
  SFX.puff(); SFX.good();
  if (i.type === 'approach') apply({ b: 2 }, 'Người dẫn khách đã kéo bác ấy đi uống trà.', true);
  else if (i.type === 'forget') apply({ t: 2 }, 'Diễn viên lấy lại nhịp.', true);
  else apply({ b: 2 }, 'Bảo vệ lịch sự mời phóng viên ra ngoài.', true);
  hoverId = null; renderInc();
}
function failInc(i) {
  i.state = 'fail'; i.endT = live.t; i.pEnd = 1; FX.red(0.8); SFX.bad();
  if (i.type === 'approach') apply({ b: -15 }, 'Người họ hàng hỏi được tên. May là tên giả, nhưng Bí ẩn đã giảm.', false);
  else if (i.type === 'forget') apply({ t: -10, b: -8 }, 'Diễn viên lỡ cười nhầm lúc. Cả họ nhíu mày.', false);
  else { FX.flash(0.9); SFX.shutter(); apply({ b: -15 }, 'Phóng viên chụp được mặt vị khách lạ. Ảnh lên mạng trong một giờ.', false); }
}

function pressF() {
  if (screen !== 'live' || !live || live.paused) return;
  if (live.phase === 'final') {
    live.phase = 'ceremony'; live.cer = 0; live.fCount++;
    $('#cap').textContent = 'Cả họ cúi đầu. Không ai nói gì.';
    $('#fbtn').classList.remove('pulse'); SFX.bell(); FX.ring(160, 62, '255,240,200', 120); ambience(); return;
  }
  if (live.phase !== 'run') return;
  live.fCount++;
  const idx = SACRED.findIndex(w => live.t >= w[0] && live.t <= w[1]);
  const btn = $('#fbtn'); btn.classList.remove('hitok', 'hitbad'); void btn.offsetWidth;
  if (idx >= 0 && !live.fUsed[idx]) {
    live.fUsed[idx] = true; FX.motes(160, 70, 18); FX.gold(1); SFX.good(); btn.classList.add('hitok');
    apply({ t: 8 }, 'Đúng khoảnh khắc. Cả họ cúi đầu theo.', true);
  } else {
    live.wrong++; FX.red(0.35); SFX.bad(); btn.classList.add('hitbad');
    apply({ t: -4 }, WRONG_F[(live.wrong - 1) % WRONG_F.length], false);
  }
}

function cue(key, t, fn) { if (!live.cues[key] && live.t >= t) { live.cues[key] = true; fn(); } }
function updateLive(dt) {
  const L = live, a = actorOf(plan.actor), loc = WEEKS[ORDERS[G.order].week].loc;
  if (L.paused) return;
  if (L.phase === 'run') {
    L.t += dt;
    if (plan.props.has('limo')) { cue('e1', 10, () => SFX.engine(4.2)); cue('d1', 14, () => SFX.door()); cue('d2', 61, () => SFX.door()); cue('e2', 62, () => SFX.engine(5)); }
    if (plan.props.has('letter')) cue('paper', 58, () => SFX.paper());
    if (plan.props.has('band')) cue('horn' + Math.floor(L.t / 6), Math.floor(L.t / 6) * 6, () => { if (!inSacred(L.t)) SFX.horn(); });
    if (loc === 'city' && plan.props.has('rain')) { cue('th1', 18, () => { SFX.thunder(); FX.flash(0.35); }); cue('th2', 47, () => { SFX.thunder(); FX.flash(0.3); }); }
    SACRED.forEach((w, k) => {
      if (!L.sacredOn[k] && L.t >= w[0]) {
        L.sacredOn[k] = true; SFX.bell(); FX.ring(160, 62); setTimeout(() => FX.ring && FX.ring(160, 62), 300);
        tutorial('sacred', '<b>Khoảnh khắc thiêng.</b> Chuông vang, cả họ cúi đầu, cảnh tối dịu lại. Đây là lúc bấm <b>F</b>.<br>Ở đơn này có chữ F hiện trên mộ để bạn làm quen. Từ đơn sau không còn chữ F, bạn phải nhìn cảnh để nhận ra.');
      }
    });
    let bi = 0; BEATS.forEach((b, i) => { if (L.t >= b.t) bi = i; });
    if (bi !== L.beat) { L.beat = bi; $('#cap').textContent = BEATS[bi].cap; }
    let changed = false;
    L.incidents.forEach(i => {
      if (i.state === 'wait' && L.t >= i.start) {
        if (i.type === 'approach' && Math.random() < a.calm) {
          i.state = 'auto'; i.endT = L.t; i.pEnd = 0.2;
          apply({ b: 3 }, `${a.name} liếc nhẹ. Người họ hàng ngại, quay về chỗ.`, true);
        } else {
          i.state = 'active'; SFX.alert();
          if (i.type === 'approach') tutorial('approach', '<b>Dấu ! trên đầu</b>: một người họ hàng đang đi tới hỏi chuyện vị khách lạ.<br>Bấm thẳng vào người đó (hoặc phím <b>E</b>) trước khi vòng thời gian quanh dấu ! khép lại.');
          else if (i.type === 'forget') tutorial('forget', '<b>Dấu ? trên đầu diễn viên</b>: diễn viên quên vai.<br>Bấm vào diễn viên (hoặc phím <b>E</b>) để ra hiệu nhắc trước khi vòng thời gian khép lại.');
          else tutorial('reporter', '<b>Phóng viên săn ảnh</b> đang đi vào từ mép phải, máy ảnh hướng về vị khách lạ.<br>Bấm vào phóng viên (hoặc phím <b>E</b>) để gọi bảo vệ, trước khi đèn flash nháy.');
        }
        changed = true;
      } else if (i.state === 'active' && L.t > i.start + i.dur) { failInc(i); changed = true; }
    });
    if (changed) renderInc();
    document.querySelectorAll('.timer').forEach(el => {
      const i = L.incidents[+el.dataset.id]; el.style.width = Math.max(0, (i.start + i.dur - L.t) / i.dur * 100) + '%';
    });
    if (L.t >= END_T) {
      L.t = END_T; L.phase = 'final';
      $('#cap').textContent = 'Đến lúc bày tỏ lòng thành kính. Bấm F trước mộ.';
      $('#fbtn').classList.add('pulse'); renderInc();
      tutorial('final', '<b>Kết thúc buổi lễ.</b> Bấm <b>F</b> trước mộ để bày tỏ lòng thành kính. Sau đó là phần chấm điểm.');
    }
  } else if (L.phase === 'ceremony') {
    L.cer += dt; if (Math.random() < dt * 8) FX.motes(160, 80, 1);
    if (L.cer > 3.6) finishOrder();
  }
}

function finishOrder() {
  const o = ORDERS[G.order], s = liveScore(), cost = planCost(plan), idx = G.order;
  const fin = { h: clamp(s.h), t: clamp(s.t), b: clamp(s.b) };
  const st = ['h', 't', 'b'].filter(k => fin[k] >= o.need[k]).length;
  const income = Math.round(o.budget * (0.4 + 0.2 * st)), profit = income - cost;
  const prev = G.best[idx];
  if (!prev || st > prev.stars || (st === prev.stars && profit > prev.profit)) G.best[idx] = { stars: st, profit };
  save();
  const gossip = fin.b >= 85 ? 'Một năm sau, đám giỗ vẫn chỉ bàn một chuyện: “Rốt cuộc vị khách lạ đó là ai?”'
    : fin.b >= 60 ? 'Họ hàng bàn tán suốt bữa cơm, rồi chia làm hai phe giả thuyết.'
    : fin.b >= 35 ? 'Có người thắc mắc được vài hôm, rồi quên.'
    : 'Cô cháu họ nhận ra vị khách lạ từng đóng quảng cáo dầu gội. Bí mật không giữ nổi qua bữa trưa.';
  const lastOfWeek = !ORDERS.some((x, i) => i > idx && x.week === o.week);
  const next = lastOfWeek ? 'weekEnd(' + o.week + ')' : (G.order++, 'brief()');
  const L = live; live = null;
  show('result', `<div class="grid"><div class="panel">
    <h2>Đám tang của ${o.name}</h2><div class="stars" id="stars">${'<span>☆</span>'.repeat(3)}</div>
    ${barsHTML(fin, o.need, true, true)}
    <p class="gossip">${gossip}</p>
    <h3>Diễn biến</h3><div class="log full">
      ${L.base.notes.map(n => `<div class="${(n.h || 0) + (n.t || 0) + (n.b || 0) >= 0 ? 'ok' : 'bad'}">${n.note} <span class="muted">(${fmt(n)})</span></div>`).join('')}
      ${L.log.slice().reverse().map(l => `<div class="${l.good ? 'ok' : 'bad'}">${l.msg}${fmt(l.d) ? ` <span class="muted">(${fmt(l.d)})</span>` : ''}</div>`).join('')}
    </div></div>
    <div class="panel"><h3 style="margin-top:0">Sổ sách</h3><table>
      <tr><td>Khách trả (${40 + 20 * st}% ngân sách)</td><td class="r" id="inc">0 $</td></tr>
      <tr><td>Chi phí diễn viên và đạo cụ</td><td class="r">−${cost} $</td></tr>
      <tr><td><b>Lợi nhuận</b></td><td class="r ${profit >= 0 ? 'ok' : 'bad'}"><b id="pro">0 $</b></td></tr>
      <tr><td>Số lần bấm F</td><td class="r">${L.fCount}</td></tr></table>
    <p class="small muted">Đạt cả 3 ngưỡng nhận đủ ngân sách; mỗi ngưỡng trượt mất 20%. Sổ đơn lưu kết quả tốt nhất.</p>
    <div class="row"><button onclick="G.order=${idx};planStart()">Làm lại đơn này</button><button class="main grow" onclick="${next}">${lastOfWeek ? 'Tổng kết tuần' : 'Đơn tiếp theo'}</button></div>
    </div></div>`);
  requestAnimationFrame(() => document.querySelectorAll('.fill[data-v]').forEach(f => f.style.width = f.dataset.v + '%'));
  const sp = document.querySelectorAll('#stars span');
  for (let k = 0; k < st; k++) setTimeout(() => { sp[k].textContent = '★'; sp[k].classList.add('pop'); SFX.star(k); }, 500 + k * 380);
  countUp($('#inc'), income, 900); countUp($('#pro'), profit, 1200, true);
}
function countUp(el, to, ms, coin) {
  const t0 = performance.now();
  const step = now => { const p = Math.min(1, (now - t0) / ms); el.textContent = Math.round(to * p * (2 - p)) + ' $'; if (p < 1) requestAnimationFrame(step); else if (coin && to > 0) SFX.coin(); };
  requestAnimationFrame(step);
}

function weekEnd(w) {
  const list = ORDERS.map((o, i) => ({ o, i })).filter(x => x.o.week === w);
  const st = list.reduce((s, x) => s + (G.best[x.i] ? G.best[x.i].stars : 0), 0);
  const title = st >= 8 ? 'Đạo diễn của những câu hỏi' : st >= 5 ? 'Người lạ chuyên nghiệp' : 'Vẫn còn bị nhận ra';
  const last = w === WEEKS.length - 1;
  show('week', `<div class="grid"><div class="panel"><h2>Hết ${WEEKS[w].name.toLowerCase()} · ${LOCATIONS[WEEKS[w].loc].name}</h2>
    <table>${list.map(({ o, i }) => `<tr><td>${o.name}</td><td class="st">${stars(G.best[i].stars)}</td><td class="r ${G.best[i].profit >= 0 ? 'ok' : 'bad'}">${G.best[i].profit} $</td></tr>`).join('')}</table>
    <p class="gossip">Danh hiệu tuần: ${title}</p>
    ${last ? '<p>Bạn đã đi hết ba địa điểm. Cụ Nguyệt mang bí mật của mình đi, và cả họ sẽ còn đoán rất lâu.</p>' : ''}</div>
    <div class="panel"><p>${last ? 'Cảm ơn bạn đã chơi bản thử.' : 'Tuần sau: ' + LOCATIONS[WEEKS[w + 1].loc].name + '. ' + WEEKS[w + 1].note}</p>
    <button class="main" onclick="mapScreen()">Về sổ đơn hàng</button></div></div>`);
  SFX.bell();
}

// ---------- CHUỘT, PHÍM ----------
function sceneXY(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
function hitAt(lx, ly) { return SCENE.hits.find(h => Math.abs(lx - (h.x + 5)) <= 9 && ly >= h.y - 22 && ly <= h.y + 25); }
function onMove(e) {
  if (screen !== 'live' || !live) return;
  const [lx, ly] = sceneXY(e), h = hitAt(lx, ly), id = h ? h.inc.id : null;
  if (id !== hoverId && id !== null) SFX.hover();
  hoverId = id; cv.style.cursor = h ? 'pointer' : '';
}
function onClickScene(e) {
  if (screen !== 'live' || !live || live.paused || live.phase !== 'run') return;
  const [lx, ly] = sceneXY(e), h = hitAt(lx, ly);
  if (h) resolveInc(h.inc.id);
}
document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'm' && !e.repeat) { SFX.init(); SFX.toggleMute(); updHeader(); return; }
  if (screen !== 'live' || !live || e.repeat) return;
  if (k === 'escape') { togglePause(); return; }
  if (live.paused) { if (!paused && (k === 'enter' || k === ' ')) { e.preventDefault(); resumeTut(); } return; }
  if (k === 'f') { SFX.init(); pressF(); }
  if (k === 'e') {
    const act = live.incidents.filter(x => x.state === 'active').sort((a, b) => (a.start + a.dur) - (b.start + b.dur));
    if (act[0]) resolveInc(act[0].id);
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && live && !live.paused) togglePause(); });

// ---------- VÒNG LẶP ----------
let last = performance.now(), introT = 40;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  FX.update(dt);
  if (cctx) {
    if (screen === 'intro') { introT = 38 + ((now / 1000) % 14); drawScene(cctx, { loc: 'village', props: new Set(['rain', 'umb', 'rose', 'limo', 'lantern']), actor: 'lan', t: 40, L: null, dt }); }
    else if (screen === 'plan') drawScene(cctx, { loc: WEEKS[ORDERS[G.order].week].loc, props: plan.props, actor: plan.actor, t: 40, L: null, dt });
    else if (screen === 'live' && live) {
      updateLive(dt);
      if (live) drawScene(cctx, { loc: WEEKS[ORDERS[G.order].week].loc, props: plan.props, actor: plan.actor, t: live.t, L: live, order: G.order, hover: hoverId, dt: live.paused ? 0 : dt });
    }
  }
  requestAnimationFrame(frame);
}

load(); makeIcons();
$('#hMute').onclick = () => { SFX.init(); SFX.toggleMute(); updHeader(); };
G.seenIntro ? mapScreen() : intro();
requestAnimationFrame(frame);
