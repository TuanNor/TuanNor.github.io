'use strict';
// ===== ÂM THANH: tổng hợp bằng Web Audio, không dùng file ngoài =====
// Chỉ có tiếng động và tiếng nền (mưa, gió, đám đông, dế), không có nhạc.

const SFX = (() => {
  let ac = null, master = null, amb = {}, noiseBuf = null;
  let muted = false;
  try { muted = localStorage.getItem('nlba_mute') === '1'; } catch (e) {}

  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return true; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      makeAmbience();
      return true;
    } catch (e) { ac = null; return false; }
  }

  function noiseSrc() { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; }

  function makeAmbience() {
    const mk = (type, freq, q) => {
      const src = noiseSrc(), f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7; g.gain.value = 0;
      src.connect(f).connect(g).connect(master); src.start();
      return { g, f };
    };
    amb.rain = mk('highpass', 900);
    amb.rainLow = mk('lowpass', 500);
    amb.wind = mk('lowpass', 320);
    amb.crowd = mk('bandpass', 420, 1.2);
  }

  // mức tiếng nền: {rain:0..1, wind:0..1, crowd:0..1}
  function setAmbience(lv) {
    if (!ac) return;
    const t = ac.currentTime;
    const set = (n, v) => amb[n] && amb[n].g.gain.setTargetAtTime(v, t, 0.6);
    set('rain', (lv.rain || 0) * 0.16); set('rainLow', (lv.rain || 0) * 0.12);
    set('wind', (lv.wind || 0) * 0.22); set('crowd', (lv.crowd || 0) * 0.05);
  }
  function windGust(t) { if (amb.wind) amb.wind.f.frequency.setTargetAtTime(260 + 140 * Math.sin(t * 0.4), ac.currentTime, 0.5); }

  function env(g, t0, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + dec);
  }
  function tone(freq, type, peak, dec, delay, a) {
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = freq; env(g, t0, a || 0.005, peak, dec);
    o.connect(g).connect(master); o.start(t0); o.stop(t0 + (a || 0.005) + dec + 0.05);
    return o;
  }
  function burst(type, freq, q, peak, dec, delay) {
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0), s = noiseSrc(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = type; f.frequency.value = freq; f.Q.value = q || 1; env(g, t0, 0.003, peak, dec);
    s.connect(f).connect(g).connect(master); s.start(t0, Math.random()); s.stop(t0 + dec + 0.05);
  }

  const api = {
    init, setAmbience, windGust,
    get muted() { return muted; },
    toggleMute() {
      muted = !muted;
      try { localStorage.setItem('nlba_mute', muted ? '1' : '0'); } catch (e) {}
      if (master) master.gain.setTargetAtTime(muted ? 0 : 0.8, ac.currentTime, 0.05);
      return muted;
    },
    click()  { tone(880, 'triangle', 0.05, 0.06); },
    hover()  { tone(1320, 'sine', 0.012, 0.03); },
    toggle(on) { tone(on ? 660 : 440, 'triangle', 0.05, 0.08); tone(on ? 990 : 330, 'sine', 0.025, 0.1, 0.03); },
    // chuông chùa: nhiều partial không hoà âm, ngân dài
    bell() {
      [[196, 0.22, 5], [392, 0.10, 4], [523, 0.07, 3], [784, 0.05, 2.4], [1046, 0.03, 1.8]].forEach(([f, v, d]) => tone(f, 'sine', v, d, 0, 0.01));
      burst('bandpass', 2400, 3, 0.04, 0.08);
    },
    step()   { burst('bandpass', 1800 + Math.random() * 900, 1.5, 0.035, 0.05); },
    engine(dur) {
      if (!ac) return;
      const t0 = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(42, t0); o.frequency.linearRampToValueAtTime(58, t0 + dur * 0.4); o.frequency.linearRampToValueAtTime(38, t0 + dur);
      f.type = 'lowpass'; f.frequency.value = 260;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.4); g.gain.setValueAtTime(0.09, t0 + dur - 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(f).connect(g).connect(master); o.start(t0); o.stop(t0 + dur + 0.1);
    },
    door()   { burst('lowpass', 500, 1, 0.12, 0.12); tone(110, 'sine', 0.08, 0.15); },
    good()   { tone(587, 'sine', 0.06, 0.5); tone(880, 'sine', 0.045, 0.7, 0.09); },
    bad()    { tone(90, 'sine', 0.16, 0.35); burst('lowpass', 300, 1, 0.08, 0.2); },
    puff()   { burst('bandpass', 700, 0.8, 0.05, 0.25); },
    shutter() { burst('highpass', 3000, 1, 0.16, 0.04); burst('highpass', 2200, 1, 0.12, 0.05, 0.07); tone(2400, 'square', 0.02, 0.05, 0.02); },
    paper()  { for (let i = 0; i < 4; i++) burst('highpass', 3500 + Math.random() * 2000, 1, 0.03, 0.04, i * 0.05); },
    alert()  { tone(740, 'triangle', 0.04, 0.12); tone(988, 'triangle', 0.035, 0.12, 0.08); },
    thunder() { burst('lowpass', 140, 0.7, 0.3, 2.5); burst('lowpass', 80, 0.7, 0.2, 3, 0.3); },
    cricket() { for (let i = 0; i < 3; i++) tone(4200 + Math.random() * 300, 'sine', 0.006, 0.03, i * 0.06); },
    horn()   { [220, 277, 330].forEach((f, i) => tone(f, 'sawtooth', 0.018, 0.5, i * 0.01, 0.06)); },
    coin()   { tone(1318, 'square', 0.025, 0.08); tone(1760, 'square', 0.02, 0.12, 0.06); },
    star(i)  { tone(660 + i * 220, 'triangle', 0.05, 0.35); }
  };
  return api;
})();
