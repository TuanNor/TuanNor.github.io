// Nối luật chơi với tiếng, hình và nút bấm. Đồng hồ âm thanh là gốc, được làm mượt theo từng khung hình.
{
  const $ = id => document.getElementById(id), T = CFG.tracks, body = document.body;
  const snd = new Sound(CFG), view = new View($('cv'), CFG);
  let sim = demo(), t0 = 0, sched = 0, on = false, last = 0, clk = 0, sayT = 0, bigSeen = false, warm = [], cal = 0, played = false, muted = false;
  try { cal = +localStorage.getItem('thuchong-cal') || 0; muted = localStorage.getItem('thuchong-mute') === '1'; } catch (e) {}
  const keep = (k, v) => { try { localStorage.setItem('thuchong-' + k, v); } catch (e) {} };

  // Màn chờ: cả ban nhạc tự chơi quanh boss
  function demo() {
    const d = new Sim(CFG), at = [[108, 214, 9], [252, 218, 8], [84, 128, 12], [282, 132, 11]]; d.demo = true; d.state = 'win'; d.k = 0; d.T = 0; d.lastBeat = -1; d.p.x = 180; d.p.y = 420;
    at.forEach(([x, y, r], i) => { const t = d.blank(); for (let s = 0; s < d.samples; s++) { const a = s / d.samples * 6.2832 * 2 + i; t.path[s * 2] = x + Math.cos(a) * r; t.path[s * 2 + 1] = y + Math.sin(a) * r * .6; } t.hits = t.hits.map((_, b) => (i === 0 || (i === 1 && b % 2 === 0) || (i === 2 && b % 4 !== 3) || (i === 3 && b % 4 === 0)) ? 2 : 0); d.tracks[i] = t; });
    return d;
  }

  $('tapes').innerHTML = T.map((t, i) => `<button class="tape" id="tape${i}" style="--c:${t.color}"><b></b><span class="cells">${'<i></i>'.repeat(16)}<u hidden></u></span></button>`).join('');
  const tapes = T.map((_, i) => { const el = $('tape' + i); return { el, cells: [...el.querySelectorAll('i')], head: el.querySelector('u') }; });
  const songNow = () => snd.ctx.currentTime - t0 - snd.latency() - cal / 1000;   // chỗ tai đang nghe tới
  const say = (s, d = 2.6) => { $('say').firstElementChild.textContent = s; $('say').classList.add('on'); sayT = d; };

  function words() {
    const W = L(); document.documentElement.lang = LANG;
    document.querySelectorAll('[data-w]').forEach(e => { e.textContent = W[e.dataset.w]; });
    tapes.forEach((t, i) => { t.el.querySelector('b').textContent = W.names[i]; t.el.setAttribute('aria-label', W.names[i]); });
    $('lang').textContent = LANG === 'vi' ? 'English' : 'Tiếng Việt'; $('mute').setAttribute('aria-pressed', muted);
  }
  async function begin() {
    for (const o of ['intro', 'menu', 'lost', 'won']) $(o).hidden = true;
    body.classList.remove('wait'); view.shift(.5);
    await snd.start(); snd.setVol(muted ? 0 : 1); snd.normal();
    const n = played ? CFG.countInBeats : CFG.warmupBeats; warm = [];   // trận đầu có 8 phách tập
    sim = new Sim(Object.assign({}, CFG, { countInBeats: n })); view.reset(); clearMarks(); bigSeen = false; $('hit').style.setProperty('--c', T[0].color);
    t0 = snd.ctx.currentTime + (n + 1) * 60 / CFG.bpm; sched = -n; played = true; on = true; clk = songNow();
  }
  function pause() { if (!on || sim.state !== 'play') return; on = false; snd.fx('click'); setTimeout(() => { if (!on) snd.ctx.suspend(); }, 70); clearInput(); $('menu').hidden = false; $('cv2').textContent = cal + ' ms'; }
  async function resume() { $('menu').hidden = true; await snd.start(); clk = songNow(); on = true; }

  // Xếp tiếng trước một chút để không bị khựng
  function schedule() {
    const c = snd.ctx.currentTime; if (sim.state === 'lose') return;
    while (t0 + sched * sim.beat < c + 0.13) {
      const at = t0 + sched * sim.beat;
      if (at > c - 0.05) { snd.background(sched, Math.max(at, c)); for (const s of sim.soundsAt(sched)) snd.playBeat(T[s.track].id, s.beat, at, s.q); }
      sched++;
    }
  }
  // Tính đúng thời điểm ngón tay chạm, không phải lúc khung hình kế tiếp được vẽ
  function hit(e) {
    if (!on || sim.state !== 'play') return;
    const now = performance.now(), age = e && e.timeStamp ? Math.max(0, Math.min(60, now - e.timeStamp)) : 0;
    const r = sim.press(clk + Math.min(50, now - last) / 1000 - age / 1000);
    if (!r) return;
    snd.fx(r.q ? 'tap' : 'off'); if (r.q && navigator.vibrate) try { navigator.vibrate(r.q === 2 ? 12 : 7); } catch (x) {}
    $('hit').classList.add('dn'); setTimeout(() => $('hit').classList.remove('dn'), 90); events();
  }
  function events() {
    const W = L(), ev = sim.events; sim.events = [];
    for (const e of ev) {
      view.ev(e, sim); if (sim.demo) continue;
      if (e.type === 'press') {
        mark(e.err, e.q); if (e.warm) warm.push(e.err);
        if (e.q) snd.playBeat(T[e.track].id, ((e.ab % 16) + 16) % 16, t0 + e.ab * sim.beat, e.q);
      }
      if (e.type === 'attack' && e.q && e.hit && T[e.track].id === 'trong') snd.fx('thunk', e.mine ? 1 : .5);
      if (e.type === 'bossHit' && T[e.track].id === 'guitar') snd.fx('pick');
      if (e.type === 'attack' && e.q && T[e.track].id === 'sao' && e.mine) snd.fx('heal');
      if (e.type === 'chord' && e.n === 4) snd.fx('chord');
      if (e.type === 'count') { if (e.n > 4) say(W.warm, 2); else say(W.count(e.n), 1); }
      if (e.type === 'loop') {
        const n = W.names[e.track]; if (e.n === 0) autoCal(); else snd.fx('print');
        if (e.n === 0) say(W.r0, 3); else if (e.n === 1) say(W.r1, 4.5); else if (e.n < 4) say(W.rec(n, W.roles[e.track]), 3); else if (e.n === 4) say(W.full, 4.5);
        $('hit').style.setProperty('--c', T[e.track].color);
      }
      if (e.type === 'beat' && e.b === CFG.boss.slamBeat - 1 && sim.slam) snd.fx('rise');
      if (e.type === 'phase2') { say(W.p2, 4); snd.fx('phase'); }
      if (e.type === 'bigWarn') { snd.fx('warn'); if (!bigSeen) { say(W.aim(W.names[e.track]), 4); bigSeen = true; } }
      const f = { ring: 'puff', aim: 'spit', playerHit: 'hurt', slam: 'slam', bigFire: 'whoosh', broken: 'break', saved: 'save', block: 'block' }[e.type]; if (f) snd.fx(f);
      if (e.type === 'lose') { clearInput(); snd.tapeStop(); const s = sim; setTimeout(() => { if (sim !== s) return; $('lostmsg').textContent = L().lostMsg(sim.loop + 1, Math.ceil(sim.boss.hp / CFG.boss.hp * 100)); $('lost').hidden = false; }, 1100); }
      if (e.type === 'win') { clearInput(); snd.fx('dying'); say(W.end, 5); const s = sim; setTimeout(() => { if (sim === s) result(); }, 3600); }
    }
  }
  // Dựa vào mấy cú tập để tự bù độ trễ của loa, tai nghe và tay người chơi
  function autoCal() {
    if (warm.length < 5) return;
    const a = warm.slice().sort((x, y) => x - y), m = a[a.length >> 1] * 1000, spread = (a[a.length - 2] - a[1]) * 1000;
    if (Math.abs(m) > 30 && spread < 160) { setCal(Math.round(m / 10) * 10); clearMarks(); }
  }
  function result() {
    const W = L(), s = sim.stat, n = sim.tracks.reduce((a, t) => a + (t ? t.hits.filter(Boolean).length : 0), 0), N = s.err.length || 1, avg = s.err.reduce((a, b) => a + b, 0) / N * 1000, dev = Math.sqrt(s.err.reduce((a, b) => a + (b * 1000 - avg) ** 2, 0) / N);
    const v = [Math.round(s.time) + W.sec, n + '/64', Math.round(100 * s.on / ((s.on + s.off) || 1)) + '%', Math.abs(Math.round(avg)) + ' ms ' + (avg >= 0 ? W.lt : W.er), '± ' + Math.round(dev) + ' ms', s.broke];
    $('stats').innerHTML = W.st.map((k, i) => `<dt>${k}</dt><dd>${v[i]}</dd>`).join(''); $('won').hidden = false; snd.fx('win');
  }
  // Thanh đo độ lệch: bề ngang bằng đúng một phách, chính giữa là đúng phách
  const zone = $('zone'), NT = 20, half = 30 / CFG.bpm, pos = e => 50 + Math.max(-1, Math.min(1, e / half)) * 50;
  const ticks = Array.from({ length: NT }, () => { const i = document.createElement('i'); i.className = 'tick'; zone.insertBefore(i, $('avg')); return i; });
  let marks = [], markN = 0;
  for (const [c, w] of [['.g', CFG.window.good], ['.p', CFG.window.perfect]]) { const z = zone.querySelector(c); z.style.left = pos(-w) + '%'; z.style.right = pos(-w) + '%'; }
  function mark(err, q) {
    const el = ticks[markN++ % NT]; marks.push({ el, err }); if (marks.length > NT) marks.shift();
    el.style.left = pos(err) + '%'; el.style.background = q === 2 ? '#fff3dc' : q === 1 ? '#f7c948' : '#ff4a3a';
    marks.forEach((m, i) => { m.el.style.opacity = .15 + .85 * (i + 1) / marks.length; });
    const l8 = marks.slice(-8); $('avg').style.left = pos(l8.reduce((a, m) => a + m.err, 0) / l8.length) + '%';
  }
  function clearMarks() { marks = []; ticks.forEach(t => { t.style.opacity = 0; }); $('avg').style.left = '50%'; }

  let ghostHp = 1, sig = '';
  function hud(dt) {
    const bt = clk / sim.beat, play = sim.state === 'play', nt = play && sim.canChoose() ? sim.nextTrack() : -1, f = sim.loop < 0 ? 0 : sim.loopT() / sim.loopLen, now = play && sim.loop >= 0 ? ((Math.round(bt) % 16) + 16) % 16 : -1;
    $('needle').style.transform = `translateX(${(bt + .5 - Math.floor(bt + .5)) * 100}%)`; $('hit').style.setProperty('--ring', 1 + (1 - (bt - Math.floor(bt))) * .3); $('hit').classList.toggle('open', sim.hitOpen());
    const hp = sim.boss.hp / CFG.boss.hp; ghostHp = hp > ghostHp ? hp : ghostHp + (hp - ghostHp) * Math.min(1, dt * 4); $('bhp').lastElementChild.style.transform = `scaleX(${hp})`; $('bhp').firstElementChild.style.transform = `scaleX(${ghostHp})`; $('hp').lastElementChild.style.transform = `scaleX(${sim.p.hp / CFG.player.hp})`;
    tapes.forEach(t => { t.head.style.transform = `translateX(${f * t.cw}px)`; });
    // chỉ đụng tới DOM khi có gì thật sự đổi
    const s = [sim.cur, nt, now, sim.broken.join(), sim.state, sim.rec.hits.join(''), sim.loop].join('|'); if (s === sig) return; sig = s;
    tapes.forEach((t, i) => {
      const rec = play && sim.cur === i, src = rec ? sim.rec : sim.tracks[i];
      t.el.className = 'tape' + (src ? ' has' : '') + (rec ? ' rec' : '') + (nt === i ? ' next' : '') + (sim.broken[i] ? ' broken' : '');
      t.cells.forEach((c, b) => { c.className = (src && src.hits[b] ? 'on' : '') + (rec && b === now ? ' now' : ''); }); t.head.hidden = !(src && !sim.broken[i]);
    });
  }
  const measure = () => tapes.forEach(t => { t.cw = t.cells[0].parentElement.clientWidth; }); new ResizeObserver(measure).observe($('tapes')); measure();

  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    if (sim.demo) { clk = sim.T + dt; sim.acc = (sim.acc || 0) + dt; while (sim.acc > sim.DT) { sim.acc -= sim.DT; sim.step(); } events(); view.draw(sim, dt); return; }
    if (!on) return;
    // đồng hồ âm thanh nhảy từng nấc: chạy theo khung hình rồi nắn dần về đúng nhạc
    const a = songNow(), gap = a - clk - dt; clk = Math.abs(gap) > .06 ? a : clk + dt + gap * Math.min(1, dt * 8);
    sim.input = readInput(); sim.advance(clk); schedule(); events(); view.draw(sim, dt, Math.max(0, Math.min(.0167, clk - sim.T))); hud(dt);
    if (sayT > 0 && (sayT -= dt) <= 0) $('say').classList.remove('on');
  }

  // ---- điều khiển ----
  const keys = {}, stick = { id: null, x: 0, y: 0, cx: 0, cy: 0 }, st = $('stick'), nub = st.firstElementChild;
  function readInput() {
    const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
    return x || y ? { x, y } : { x: stick.x, y: stick.y };
  }
  function stickEnd() { stick.id = null; stick.x = stick.y = 0; st.classList.remove('live'); st.style.transform = nub.style.transform = ''; }
  function clearInput() { for (const k in keys) keys[k] = false; stickEnd(); }
  // Cần ảo hiện ngay dưới ngón cái, kéo quá tầm thì cần đi theo tay
  const REACH = 44;
  function stickMove(e) {
    let dx = e.clientX - stick.cx, dy = e.clientY - stick.cy, d = Math.hypot(dx, dy);
    if (d > REACH * 1.25) { const o = d - REACH * 1.25; stick.cx += dx / d * o; stick.cy += dy / d * o; dx = e.clientX - stick.cx; dy = e.clientY - stick.cy; d = REACH * 1.25; }
    const m = Math.min(1, Math.max(0, (d - 5) / (REACH - 5))), v = Math.pow(m, 1.25); stick.x = d ? dx / d * v : 0; stick.y = d ? dy / d * v : 0;
    st.style.transform = `translate(${stick.cx - stick.hx}px,${stick.cy - stick.hy}px)`; nub.style.transform = `translate(${dx * .8}px,${dy * .8}px)`;
  }
  document.addEventListener('pointerdown', e => {
    if (!on || sim.state !== 'play' || e.target.closest('.ov,#pause,#mute')) return;
    const tape = e.target.closest('.tape'); if (tape) { tap = { i: +tape.id.slice(4), id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }; if (e.pointerType === 'mouse' || e.clientX >= innerWidth / 2) { e.preventDefault(); return; } }
    e.preventDefault(); if (e.pointerType === 'mouse') { if (!e.target.closest('#stick')) hit(e); return; }
    if (e.clientX < innerWidth / 2) { if (stick.id !== null) return; const r = st.getBoundingClientRect(); stick.hx = r.left + r.width / 2; stick.hy = r.top + r.height / 2; stick.id = e.pointerId; stick.cx = e.clientX; stick.cy = e.clientY; st.classList.add('live'); stickMove(e); }
    else hit(e);
  }, { passive: false });
  document.addEventListener('pointermove', e => { if (e.pointerId === stick.id) stickMove(e); });
  // chạm nhanh vào dải băng là chọn, còn đặt tay lên đó rồi kéo thì vẫn là đi
  let tap = null;
  document.addEventListener('pointerup', e => { if (tap && tap.id === e.pointerId) { if (e.timeStamp - tap.t < 260 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 12) pick(tap.i); tap = null; } });
  for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, e => { if (e.pointerId === stick.id) stickEnd(); });
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('touchmove', e => { if (on && sim.state === 'play') e.preventDefault(); }, { passive: false });
  document.addEventListener('touchstart', e => { if (on && sim.state === 'play' && !e.target.closest('.ov,button')) e.preventDefault(); }, { passive: false });
  addEventListener('keydown', e => {
    const K = /^(Space|Arrow)/.test(e.code);
    if (e.repeat) { if (on && K) e.preventDefault(); return; }
    if (e.code === 'Escape' || e.code === 'KeyP') { on ? pause() : !$('menu').hidden && resume(); return; }
    if (!on || sim.state !== 'play') return;
    keys[e.code] = true; if (K) e.preventDefault(); if (e.code === 'Space' || e.code === 'KeyJ') hit(e);
    if (/^Digit[1-4]$/.test(e.code)) pick(+e.code[5] - 1);
  });
  addEventListener('keyup', e => { keys[e.code] = false; if (on && e.code === 'Space' && sim.state === 'play') e.preventDefault(); });
  addEventListener('blur', clearInput);
  const pick = i => { if (on && sim.choose(i)) snd.fx('click'); };
  $('play').onclick = $('again1').onclick = $('again2').onclick = $('again3').onclick = begin; $('pause').onclick = pause; $('resume').onclick = resume;
  function setCal(d) { cal = Math.max(-300, Math.min(300, cal + d)); $('cv2').textContent = cal + ' ms'; keep('cal', cal); }
  $('cm').onclick = () => setCal(-10); $('cp').onclick = () => setCal(10);
  $('lang').onclick = () => { LANG = LANG === 'vi' ? 'en' : 'vi'; keep('lang', LANG); words(); };
  $('mute').onclick = () => { muted = !muted; snd.setVol(muted ? 0 : 1); keep('mute', muted ? 1 : 0); words(); $('mute').blur(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (sim.state === 'play' && on) pause(); else if (snd.ctx) snd.ctx.suspend(); } else if (sim.state === 'win' && snd.ctx) snd.ctx.resume(); });
  const place = () => view.shift(!body.classList.contains('wait') ? .5 : innerWidth > 860 ? .67 : innerWidth > innerHeight ? .76 : .5); addEventListener('resize', place);
  words(); place(); requestAnimationFrame(frame);
  window.__tc = { get sim() { return sim; }, get clk() { return clk; }, songNow, snd, view, stick, readInput };   // cho máy test
}
