// Rung tay: điện thoại Android và tay cầm. iPhone không cho web rung nên im lặng bỏ qua. (Studio Xanh - kỹ sư giữ)

// Mỗi sự kiện rung bao lâu (mili giây) và mạnh cỡ nào (tay cầm, 0..1). Việc nhỏ thì rung nhỏ, để dành cú mạnh cho RẮC.
const KIEU = {
  ripe: () => [14, 0.25],
  dash: () => [8, 0.15],
  hurt: () => [[45, 30, 70], 0.8],
  armorBreak: () => [20, 0.35],
  crackHit: e => (e.last ? [e.full ? 220 : 40 + Math.min(80, e.n * 10), 1] : [16, 0.3 + 0.3 * (e.k / e.n)]),
  win: () => [[60, 60, 60, 60, 160], 0.6],
};

export class RungTay {
  constructor() { this.bat = true; this.nghi = 0; }
  on(e, tayCam) {
    if (!this.bat) return; const f = KIEU[e.type]; if (!f) return;
    const t = performance.now(); if (t < this.nghi && !e.last) return;       // hai tiếng rung dính nhau thì nghe như lỗi
    const [ms, manh] = f(e), dai = Array.isArray(ms) ? ms.reduce((a, b) => a + b, 0) : ms; this.nghi = t + dai + 12;
    try {
      if (tayCam) tayCam.vibrationActuator?.playEffect?.('dual-rumble', { duration: dai, strongMagnitude: manh, weakMagnitude: manh * 0.6 })?.catch?.(() => {});
      else navigator.vibrate?.(ms);
    } catch { /* máy không cho rung thì thôi */ }
  }
}
