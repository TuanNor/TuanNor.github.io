'use strict';
// ===== VFX: hạt, vòng lan, chớp sáng, viền đỏ =====
const FX = (() => {
  const parts = [], rings = [];
  let flash = 0, redPulse = 0, goldPulse = 0;

  function add(p) { if (parts.length < 600) parts.push(Object.assign({ vx: 0, vy: 0, g: 0, life: 1, age: 0, size: 1, drag: 0, fade: true }, p)); }

  const api = {
    clear() { parts.length = 0; rings.length = 0; flash = redPulse = goldPulse = 0; },
    add,
    splash(x, y) { for (let i = 0; i < 2; i++) add({ x, y, vx: (Math.random() - 0.5) * 18, vy: -10 - Math.random() * 10, g: 60, life: 0.25, color: '#cfdde3' }); },
    smoke(x, y, col) { add({ x: x + (Math.random() - 0.5) * 2, y, vx: (Math.random() - 0.5) * 3, vy: -6 - Math.random() * 4, life: 2.6, size: 1, color: col || '#d8d6d0', alpha: 0.5, grow: 0.6 }); },
    puff(x, y, n) { for (let i = 0; i < (n || 10); i++) { const a = Math.random() * Math.PI * 2, s = 10 + Math.random() * 20; add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.6 - 6, drag: 3, life: 0.6 + Math.random() * 0.3, size: 2, color: '#bdbab2', alpha: 0.7 }); } },
    motes(x, y, n, col) { for (let i = 0; i < (n || 14); i++) add({ x: x + (Math.random() - 0.5) * 40, y: y + (Math.random() - 0.5) * 16, vx: (Math.random() - 0.5) * 4, vy: -8 - Math.random() * 14, life: 1.4 + Math.random(), color: col || '#f3e2a8', twinkle: true }); },
    petal(x, y) { add({ x, y, vx: 6 + Math.random() * 6, vy: 4, life: 3, color: '#b3172c', sway: Math.random() * 6, size: 1 }); },
    leaf(x, y) { add({ x, y, vx: 8 + Math.random() * 6, vy: 10 + Math.random() * 4, life: 6, color: Math.random() < 0.5 ? '#8a7a3a' : '#6d6a32', sway: Math.random() * 6, size: 2, fade: false, groundY: 150 + Math.random() * 25 }); },
    tear(x, y) { add({ x, y, vy: 10, g: 30, life: 0.5, color: '#a9d0e2' }); },
    exhaust(x, y) { add({ x, y, vx: -8 - Math.random() * 6, vy: -3, drag: 1, life: 0.9, size: 2, color: '#77766f', alpha: 0.5, grow: 1 }); },
    notes(x, y) { add({ x, y, vx: (Math.random() - 0.5) * 6, vy: -12, life: 1.2, color: '#e8d48a', note: true }); },
    ring(x, y, col, max) { rings.push({ x, y, r: 2, max: max || 70, col: col || '240,234,214', age: 0 }); },
    flash(v) { flash = Math.max(flash, v); },
    red(v) { redPulse = Math.max(redPulse, v); },
    gold(v) { goldPulse = Math.max(goldPulse, v); },

    update(dt) {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.age += dt;
        if (p.age >= p.life) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt;
        if (p.drag) { p.vx *= 1 - p.drag * dt; p.vy *= 1 - p.drag * dt; }
        p.x += (p.vx + (p.sway ? Math.sin(p.age * 3 + p.sway) * 8 : 0)) * dt;
        p.y += p.vy * dt;
        if (p.groundY && p.y >= p.groundY) { p.y = p.groundY; p.vx = 0; p.vy = 0; p.sway = 0; }
        if (p.grow) p.size += p.grow * dt;
      }
      for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.age += dt; r.r += 55 * dt; if (r.r > r.max) rings.splice(i, 1); }
      flash = Math.max(0, flash - dt * 2.2); redPulse = Math.max(0, redPulse - dt * 1.6); goldPulse = Math.max(0, goldPulse - dt * 1.2);
    },

    draw(ctx) {
      for (const p of parts) {
        const k = p.fade ? 1 - p.age / p.life : 1;
        let a = (p.alpha == null ? 1 : p.alpha) * k;
        if (p.twinkle) a *= 0.6 + 0.4 * Math.sin(p.age * 14);
        ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = p.color;
        const s = Math.max(1, Math.round(p.size)), x = Math.round(p.x), y = Math.round(p.y);
        if (p.note) { ctx.fillRect(x, y, 1, 3); ctx.fillRect(x - 1, y + 2, 2, 1); ctx.fillRect(x + 1, y, 1, 1); }
        else ctx.fillRect(x, y, s, s);
      }
      ctx.globalAlpha = 1;
      for (const r of rings) {
        const a = 0.55 * (1 - r.r / r.max);
        ctx.strokeStyle = `rgba(${r.col},${a})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
      }
    },
    drawScreen(ctx, W, H) {
      if (redPulse > 0) {
        const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.7);
        g.addColorStop(0, 'rgba(160,20,30,0)'); g.addColorStop(1, `rgba(160,20,30,${0.45 * redPulse})`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      if (goldPulse > 0) {
        const g = ctx.createRadialGradient(160, 60, 10, 160, 60, 160);
        g.addColorStop(0, `rgba(255,236,180,${0.28 * goldPulse})`); g.addColorStop(1, 'rgba(255,236,180,0)');
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      }
      if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.min(0.85, flash)})`; ctx.fillRect(0, 0, W, H); }
    }
  };
  return api;
})();
