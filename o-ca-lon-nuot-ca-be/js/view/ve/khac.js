// BỘ DAO KHẮC cho tranh cỡ lớn (nền, phong cảnh, bìa). Khác kit.js ở chỗ: tính theo px, vẽ một lần vào canvas đệm, và gộp nhiều nét vào một path rồi tô một phát.
// Màu gốc để riêng ở đây vì nền và phong cảnh KHÔNG được đổi theo bảng âm bản của kit.js.
export const G = { than: '#231a16', son: '#c4412a', nau: '#8a2f22', hoe: '#e9b43c', dat: '#cf8a2e', cham: '#2b4c70', go: '#4b8a69', ma: '#93b557', sim: '#7b4a6c', sen: '#e79482', diep: '#fbf3e0', giay: '#f1e4c8', tro: '#b9aa90' };
const PI = Math.PI, HAI = PI * 2;
export const kep = (x, a, b) => x < a ? a : x > b ? b : x;
export const lan = (a, b, t) => a + (b - a) * t;

// số ngẫu nhiên có hạt giống: cùng một cái bụng thì lần nào khắc lại cũng ra đúng bản cũ
export function ngau(s) { let x = (s | 0) || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; }

// ----- đường đi của lưỡi dao: hàm t (0..1) → [x,y] -----
export const thang = (x0, y0, x1, y1) => t => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
export const cong2 = (x0, y0, cx, cy, x1, y1) => t => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
export const cong3 = (x0, y0, ax, ay, bx, by, x1, y1) => t => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * x0 + b * ax + c * bx + d * x1, a * y0 + b * ay + c * by + d * y1]; };
export const cung = (x, y, rx, ry, a0, a1) => t => { const a = a0 + (a1 - a0) * t; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; };
export const xoay = (x, y, r0, r1, a0, a1, det = 1) => t => { const a = a0 + (a1 - a0) * t, r = r0 + (r1 - r0) * t; return [x + Math.cos(a) * r, y + Math.sin(a) * r * det]; };
const cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
// đường mượt đi qua các điểm; lặp một điểm hai lần thì thành góc nhọn
export function kin(ds) { const n = ds.length; return t => { const x = (t - Math.floor(t)) * n, i = x | 0, u = x - i, a = ds[(i + n - 1) % n], b = ds[i % n], c = ds[(i + 1) % n], d = ds[(i + 2) % n]; return [cr(a[0], b[0], c[0], d[0], u), cr(a[1], b[1], c[1], d[1], u)]; }; }
export function ho(ds) { const n = ds.length - 1; return t => { const x = kep(t, 0, 1) * n, i = Math.min(n - 1, x | 0), u = x - i, a = ds[Math.max(0, i - 1)], b = ds[i], c = ds[i + 1], d = ds[Math.min(n, i + 2)]; return [cr(a[0], b[0], c[0], d[0], u), cr(a[1], b[1], c[1], d[1], u)]; }; }
export const tronD = (x, y, r) => cung(x, y, r, r, 0, HAI);
export const bauD = (x, y, a, b, q = 0) => t => { const g = t * HAI, u = Math.cos(g) * a, v = Math.sin(g) * b, c = Math.cos(q), s = Math.sin(q); return [x + u * c - v * s, y + u * s + v * c]; };
// đổi hàm đường thành path (kín hoặc hở)
export const duong = (f, n = 24, khep = true) => g => { for (let i = 0; i < n + (khep ? 0 : 1); i++) { const p = f(i / n); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } if (khep) g.closePath(); };

// ----- bề dày dọc theo nét -----
export const haiDau = w => t => w * Math.pow(Math.sin(PI * kep(t, 0, 1)), .65);                            // nhọn hai đầu
export const motDau = w => t => w * Math.pow(Math.max(0, 1 - t), .75);                                      // đầu đậm, cuối nhọn
export const deu = w => t => w * (.88 + .12 * Math.sin(t * 19));                                            // gần đều, hơi run tay

// nối một dải nét vào path hiện tại (chưa tô), để tô gộp cả trăm nét một lần
export function dai(g, f, d, n = 14) {
  const L = [], R = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = f(t), a = f(t - .002), b = f(t + .002), dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, h = d(t) / 2;
    L.push(p[0] - dy / m * h, p[1] + dx / m * h); R.push(p[0] + dy / m * h, p[1] - dx / m * h);
  }
  g.moveTo(L[0], L[1]);
  for (let i = 2; i < L.length; i += 2) g.lineTo(L[i], L[i + 1]);
  for (let i = R.length - 2; i >= 0; i -= 2) g.lineTo(R[i], R[i + 1]);
  g.closePath();
}
// khắc một loạt nét cùng màu: f(them) tự gọi them(đường, bề dày, số đốt)
export function khac(g, mau, f) { g.beginPath(); f((d, w, n) => dai(g, d, w, n)); g.fillStyle = mau; g.fill(); }
export function vet(g, mau, d, w, n) { g.beginPath(); dai(g, d, w, n); g.fillStyle = mau; g.fill(); }
export function dien(g, mau, f, lx = 0, ly = 0) { g.beginPath(); if (lx || ly) { g.save(); g.translate(lx, ly); f(g); g.restore(); } else f(g); g.fillStyle = mau; g.fill(); }
export function vien(g, mau, w, f) { g.beginPath(); f(g); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = mau; g.lineWidth = w; g.stroke(); }

// Nét bao kiểu dao khắc quanh một hình kín: mảnh ở phía sáng (trên trái), dày ở phía khuất (dưới phải). Cùng hướng sáng với các con vật.
export function vanh(g, mau, w, f, n = 24) {
  const A = [], B = []; let dt = 0, px = 0, py = 0;
  for (let i = 0; i <= n; i++) { const p = f((i % n) / n); if (i) dt += px * p[1] - p[0] * py; px = p[0]; py = p[1]; A.push(px, py); }
  const hg = dt > 0 ? 1 : -1;
  for (let i = 0; i <= n; i++) {
    const a = ((i + n - 1) % n) * 2, b = ((i + 1) % n) * 2, dx = A[b] - A[a], dy = A[b + 1] - A[a + 1], m = Math.hypot(dx, dy) || 1, nx = dy / m * hg, ny = -dx / m * hg;
    const d = w * (.42 + 1.05 * Math.max(0, nx * .55 + ny * .835) + .16 * Math.sin((i % n) * 1.9 + A[0])); B.push(A[i * 2] - nx * d, A[i * 2 + 1] - ny * d);
  }
  g.beginPath(); g.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) g.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) g.lineTo(B[i], B[i + 1]); g.closePath(); g.fillStyle = mau; g.fill();
  g.beginPath(); for (let i = 0; i < n * 2; i += 2) i ? g.lineTo(A[i], A[i + 1]) : g.moveTo(A[i], A[i + 1]); g.closePath(); g.lineJoin = 'round'; g.strokeStyle = mau; g.lineWidth = w * .72; g.stroke();
}
// mảng màu in lệch (hở vệt sáng phía trên trái) + nét bao dao khắc. lot = màu lộ ra ở chỗ in lệch
export function mang(g, mau, net, w, f, n = 24, lot = null) { const p = duong(f, n); if (lot) dien(g, lot, p); dien(g, mau, p, w * .55, w * .45); vanh(g, net, w, f, n); }
// gộp nhiều hình chồng nhau thành một khối chung viền: vẽ viền trước, đổ màu đè lên sau
export function khoi(g, mau, net, w, ds) { for (const f of ds) vien(g, net, w * 2, f); for (const f of ds) dien(g, mau, f); }
export const tronP = (x, y, r) => g => { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); };
export const bauP = (x, y, a, b, q = 0) => g => { g.moveTo(x + a * Math.cos(q), y + a * Math.sin(q)); g.ellipse(x, y, a, b, q, 0, 7); };

// ----- chất giấy và gỗ -----
// thớ gỗ: vân tấm ván in hằn lên mảng màu, đi vòng quanh vài mắt gỗ
export function vanGo(g, w, h, r, mau, n, day = 1) {
  const mk = [0, 1, 2].map(() => [r() * w, r() * h, 30 + r() * 60]);
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const y0 = (i + r()) / n * h, x0 = r() * w * .7 - w * .1, dl = w * (.25 + r() * .6), k = Math.max(6, dl / 26 | 0);
    dai(g, t => { const x = x0 + dl * t; let y = y0 + Math.sin(x * .012 + i) * 3; for (const m of mk) { const dx = x - m[0], dy = y0 - m[1], q = Math.exp(-(dx * dx + dy * dy) / (m[2] * m[2] * 3)); y += Math.sign(dy || 1) * q * m[2] * .5; } return [x, y]; }, haiDau(day * (.6 + r() * .9)), k);
  }
  g.fillStyle = mau; g.fill();
}
// giấy điệp: vảy điệp lấp lánh, gộp theo hai màu để chỉ tô hai lần
export function hatDiep(g, w, h, r, sang, toi, n) {
  for (const [mau, m] of [[sang, n], [toi, n * .55]]) {
    g.beginPath();
    for (let i = 0; i < m; i++) { const x = r() * w, y = r() * h, a = r() * 3.14, l = 1 + r() * 5, d = .4 + r() * .7, c = Math.cos(a), s = Math.sin(a); g.moveTo(x - s * d, y + c * d); g.lineTo(x + c * l - s * d, y + s * l + c * d); g.lineTo(x + c * l + s * d, y + s * l - c * d); g.lineTo(x + s * d, y - c * d); g.closePath(); }
    g.fillStyle = mau; g.fill();
  }
}
// lược: hàng nét nhọn mọc vuông góc từ một đường, dùng thay cho bóng đổ
export function luoc(g, mau, f, n, dl, w, r, lech = 0) {
  khac(g, mau, them => { for (let i = 0; i <= n; i++) { const t = i / n, p = f(t), a = f(t - .002), b = f(t + .002), dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, l = dl * (.6 + .4 * r() + .25 * Math.sin(i * 1.7)), nx = -dy / m, ny = dx / m; them(cong2(p[0], p[1], p[0] + nx * l * .5 + dx / m * l * lech, p[1] + ny * l * .5 + dy / m * l * lech, p[0] + nx * l + dx / m * l * lech * 2, p[1] + ny * l + dy / m * l * lech * 2), motDau(w * (.7 + r() * .5)), 5); } });
}
// xoáy ốc: khoáy của lợn Đông Hồ, dùng cho sóng, mây, lưỡi cuộn
export function xoanP(them, x, y, r, vong, w, chieu = 1, a0 = 0, det = 1) { them(xoay(x, y, r, r * .08, a0, a0 + chieu * vong * HAI, det), t => w * (.35 + .65 * Math.sin(PI * Math.min(1, t * .8 + .2))), Math.max(18, vong * 22 | 0)); }
// mây (cũng là bọt sóng): cụm khoáy tròn có đuôi, cao ~1s, rộng ~2.6s
export function may(g, x, y, s, mau, net, w, lat = 1) {
  g.save(); g.translate(x, y); g.scale(lat * s, s); const v = w / s;
  khoi(g, mau, net, v, [tronP(-.62, .06, .3), tronP(-.12, -.2, .44), tronP(.46, .02, .34), c => { c.moveTo(-1.35, .38); c.quadraticCurveTo(-.9, .05, -.4, .1); c.lineTo(.6, .1); c.quadraticCurveTo(1, .1, 1.45, .34); c.quadraticCurveTo(.2, .44, -1.35, .38); }]);
  khac(g, net, t => { xoanP(t, -.12, -.2, .3, 1.35, v * 1.1, 1, 2.6); xoanP(t, -.62, .06, .19, 1.2, v, -1, .6); xoanP(t, .46, .02, .22, 1.2, v, 1, 2.8); t(cong2(-1.05, .34, -.3, .24, .3, .34), haiDau(v * .9), 10); t(cong2(.5, .32, .8, .2, 1.2, .32), haiDau(v * .8), 8); });
  g.restore();
}

// ----- cây cỏ, lông lá -----
// cánh sen: gân chạy dọc chụm về mũi, đầu cánh đậm màu hơn
export function canhSen(g, x, y, dl, rg, q, mau, dau, net, w, gan = 5) {
  g.save(); g.translate(x, y); g.rotate(q); const k = rg / 2, f = kin([[0, 0], [dl * .16, -k * .78], [dl * .5, -k], [dl * .82, -k * .52], [dl, 0], [dl, 0], [dl * .82, k * .52], [dl * .5, k], [dl * .16, k * .78]]);
  dien(g, mau, duong(f, 36), w * .5, w * .4);
  if (dau) { g.save(); g.beginPath(); duong(f, 36)(g); g.clip(); dien(g, dau, c => { c.moveTo(dl * 1.1, -k); c.lineTo(dl * .82, -k * .9); c.quadraticCurveTo(dl * .5, 0, dl * .82, k * .9); c.lineTo(dl * 1.1, k); c.closePath(); }); g.restore(); }
  vanh(g, net, w, f, 36);
  if (gan) khac(g, net, t => { for (let i = 0; i < gan; i++) { const s = gan > 1 ? i / (gan - 1) * 2 - 1 : 0; t(cong2(dl * .08, s * k * .4, dl * .5, s * k * .92, dl * (.8 - Math.abs(s) * .12), s * k * .3), haiDau(w * .62), 9); } });
  g.restore();
}
// lá thon có gân xương cá
export function la(g, x, y, dl, rg, q, mau, net, w, gan = 5) {
  g.save(); g.translate(x, y); g.rotate(q); const k = rg / 2, f = kin([[0, 0], [0, 0], [dl * .3, -k], [dl * .68, -k * .72], [dl, 0], [dl, 0], [dl * .68, k * .72], [dl * .3, k]]);
  dien(g, mau, duong(f, 32), w * .5, w * .4); vanh(g, net, w, f, 32);
  if (gan) khac(g, net, t => { t(thang(0, 0, dl * .9, 0), motDau(w * 1.2), 6); for (let i = 1; i <= gan; i++) { const p = i / (gan + 1) * .8 + .04, m = Math.sin(PI * Math.min(1, p * .9 + .14)) * k; for (const s of [-1, 1]) t(cong2(dl * p, 0, dl * (p + .07), s * m * .5, dl * (p + .18), s * m * .8), motDau(w * .8), 6); } });
  g.restore();
}
// lá sen nhìn từ trên: mép lượn, gân toả từ rốn lá rồi chẻ đôi. det = độ dẹt khi nhìn nghiêng, q xoay lá trước khi ép dẹt nên lá nổi trên nước luôn nằm ngang
export function laSen(g, x, y, r, q, mau, net, gan, w, det = 1, khuyet = 0) {
  g.save(); g.translate(x, y); g.scale(1, det);
  const f = t => { const a = khuyet + t * (HAI - khuyet * 2), k = r * (1 + .035 * Math.sin(a * 7 + q * 5) + .025 * Math.sin(a * 13)); return [Math.cos(a + q) * k, Math.sin(a + q) * k]; }, m = t => { const e = t < .5 ? 1 : -1, k = r * .16 * (t < .5 ? t : 1 - t) / .04; return [Math.cos(q + e * khuyet) * k, Math.sin(q + e * khuyet) * k]; }, F = khuyet ? t => t < .04 || t > .96 ? m(t) : f((t - .04) / .92) : f;
  dien(g, mau, duong(F, 60), w * .6, w * .5); vanh(g, net, w, F, 60);
  khac(g, gan, t => { const n = 13; for (let i = 0; i < n; i++) { const a = q + khuyet + (i + .5) / n * (HAI - khuyet * 2), c = Math.cos(a), s = Math.sin(a); t(cong2(c * r * .1, s * r * .1, c * r * .4 - s * r * .02, s * r * .4 + c * r * .02, c * r * .66, s * r * .66), motDau(w * 1.15), 6); for (const d of [-.13, .13]) t(cong2(c * r * .56, s * r * .56, Math.cos(a + d * .4) * r * .74, Math.sin(a + d * .4) * r * .74, Math.cos(a + d) * r * .93, Math.sin(a + d) * r * .93), motDau(w * .8), 5); } });
  dien(g, gan, tronP(0, 0, r * .07)); g.restore();
}
// lông vũ: thân lông + tua lược hai bên
export function longVu(g, x, y, dl, rg, q, mau, net, w, tua = 9, sang = null) {
  g.save(); g.translate(x, y); g.rotate(q); const k = rg / 2, f = kin([[0, 0], [dl * .12, -k * .7], [dl * .5, -k], [dl * .86, -k * .74], [dl, 0], [dl * .86, k * .74], [dl * .5, k], [dl * .12, k * .7]]);
  dien(g, mau, duong(f, 32), w * .5, w * .4); vanh(g, net, w, f, 32);
  khac(g, sang || net, t => { t(thang(0, 0, dl * .84, 0), motDau(w * 1.3), 6); for (let i = 1; i <= tua; i++) { const p = i / (tua + 1); for (const s of [-1, 1]) t(cong2(dl * p * .86, 0, dl * (p * .86 + .03), s * k * .45, dl * (p * .86 + .12), s * k * .74), motDau(w * .75), 5); } });
  g.restore();
}
// khúc xương, sợi râu, rễ: dải có viền
export function thanhP(g, mau, net, w, f, d, n = 22) { g.beginPath(); dai(g, f, t => d(t) + w * 2, n); g.fillStyle = net; g.fill(); g.beginPath(); dai(g, f, d, n); g.fillStyle = mau; g.fill(); }
