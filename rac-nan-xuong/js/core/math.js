// Toán dùng chung cho cả phần luật (sim) lẫn phần hình (view). Không đụng DOM, không đụng THREE.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const sat = v => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const inv = (a, b, v) => sat((v - a) / (b - a));
export const smooth = t => t * t * (3 - 2 * t);
/** Tiến dần về đích, không phụ thuộc tốc độ khung hình. k càng lớn càng nhanh. */
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
/** Hiệu góc ngắn nhất từ a tới b, trong (-PI, PI]. */
export const angDiff = (a, b) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d <= -Math.PI) d += TAU;
  return d;
};
export const angDamp = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export const angStep = (a, b, max) => a + clamp(angDiff(a, b), -max, max);
export const angLerp = (a, b, t) => a + angDiff(a, b) * t;
export const hyp = (x, z) => Math.sqrt(x * x + z * z);
export const dist = (a, b) => hyp(a.x - b.x, a.z - b.z);

/** Khoảng cách từ điểm tới đoạn thẳng, kèm vị trí t (0..1) trên đoạn. */
export function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const L = dx * dx + dz * dz;
  const t = L > 1e-9 ? sat(((px - ax) * dx + (pz - az) * dz) / L) : 0;
  return { d: hyp(px - ax - dx * t, pz - az - dz * t), t };
}

export const ease = {
  inQuad: t => t * t,
  outQuad: t => 1 - (1 - t) * (1 - t),
  inCubic: t => t * t * t,
  outCubic: t => 1 - Math.pow(1 - t, 3),
  outQuint: t => 1 - Math.pow(1 - t, 5),
  outExpo: t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOut: t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  outBack: t => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
  outElastic: t => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1),
};

/** Lò xo giảm chấn: s = {x, v}; gọi mỗi khung. */
export function spring(s, target, k, c, dt) {
  s.v += ((target - s.x) * k - s.v * c) * dt;
  s.x += s.v * dt;
  return s.x;
}

/** Ngẫu nhiên có hạt giống: cùng hạt thì cùng kết quả, để bot chơi lại y hệt. */
export class Rng {
  constructor(seed = 1) { this.s = (seed >>> 0) || 1; }
  next() {
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) { return a + (b - a) * this.next(); }
  int(a, b) { return Math.floor(this.range(a, b + 1)); }
  chance(p) { return this.next() < p; }
  sign() { return this.next() < 0.5 ? -1 : 1; }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}
