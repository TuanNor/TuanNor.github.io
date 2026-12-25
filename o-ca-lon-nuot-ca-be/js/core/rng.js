// Ngẫu nhiên có hạt giống. Trạng thái nằm trong một object {s} để lưu ván và hoàn tác được.
export const taoRng = seed => ({ s: (seed >>> 0) || 1 });
export function ngau(r) {
  r.s = (r.s + 0x6D2B79F5) | 0;
  let t = Math.imul(r.s ^ (r.s >>> 15), 1 | r.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const nguyen = (r, n) => Math.floor(ngau(r) * n);
export const chon = (r, a) => a[nguyen(r, a.length)];
export function xao(r, a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = nguyen(r, i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// chọn theo trọng số: ds = [[giá trị, trọng số], ...]
export function chonNang(r, ds) {
  let t = 0; for (const [, w] of ds) t += w;
  let x = ngau(r) * t;
  for (const [v, w] of ds) { x -= w; if (x < 0) return v; }
  return ds[ds.length - 1][0];
}
