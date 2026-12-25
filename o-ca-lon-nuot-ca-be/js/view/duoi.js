// CÁI ĐUÔI THÒ RA TỪ CỔ HỌNG: dây thật (chuỗi mắt nối nhau), nắm kéo thì giãn như cao su, thả thì bật lại.
// Vì sao cắt lát: họa sĩ vẽ đuôi thẳng đứng; sân khấu in một lần ra ảnh rồi cắt thành lát mỏng, dán từng lát theo đường cong
// của dây. Loài nào cũng uốn được mà không bắt họa sĩ vẽ lại, và mỗi khung chỉ tốn vài chục lần dán ảnh.
// Các lát dùng chung một trục ngang (vuông góc với đường gốc–chót) và chỉ xiên theo dây, nên mép lát này trùng khít mép lát kia:
// xoay từng lát thì mép đuôi to bản sẽ lởm chởm răng cưa.
import { veDuoi } from './ve/index.js';

const M = 7, LAT_MAX = 22;                                       // số mắt dây, số lát ảnh
const TREN = -.16, DUOI = 1.96, NGANG = 1.08;                // khung ảnh đuôi theo đơn vị của họa sĩ (đuôi dài 1,6)
export const NGUONG_KEO = 72;                                // kéo quá chiều dài tự nhiên bấy nhiêu px thì "póc!"
const kep = (x, a, b) => x < a ? a : x > b ? b : x;
let _dpr = 2;
export const datDoNetDuoi = d => { _dpr = d; };

export class Duoi {
  constructor(so) {
    this.so = so; this.d = null;                             // d = {sp, cid, vang, hang, dut} đang treo ở đây
    this.x = new Float64Array(M); this.y = new Float64Array(M); this.ox = new Float64Array(M); this.oy = new Float64Array(M);
    this.nx = this.ny = this.nxD = 0; this.dai = 100;        // điểm treo (nxD: chỗ đang trượt tới) và chiều dài tự nhiên
    this.ra = 0; this.vra = 0; this.raDich = 0; this.tre = 0;// độ thò ra khỏi cổ họng 0..1
    this.gian = 1; this.vgian = 0; this.cang = 0;            // độ giãn và độ căng (1 = sắp bung)
    this.nam = -1; this.gx = this.gy = 0;                    // mắt đang bị nắm, điểm nắm
    this.giat = 1 + so * .8; this.pha = so * 2.1; this.the = 0; this.re = 0;
    this.anh = null; this.khoaAnh = ''; this.henAnh = 0;
    this.pt = { x: 0, y: 0, tx: 0, ty: 1 };
  }
  truot(x, ngay = false) { this.nxD = x; if (ngay && x !== this.nx) this.neo(x, this.ny, this.dai); }
  neo(x, y, dai) {
    const dx = x - this.nx, dy = y - this.ny; this.nx = this.nxD = x; this.ny = y;
    if (Math.abs(dai - this.dai) > .5 || !this.x[0]) { this.dai = dai; this.xep(); } else for (let i = 0; i < M; i++) { this.x[i] += dx; this.ox[i] += dx; this.y[i] += dy; this.oy[i] += dy; }
  }
  xep() { const n = this.dai * this.ra / (M - 1); for (let i = 0; i < M; i++) { this.x[i] = this.ox[i] = this.nx; this.y[i] = this.oy[i] = this.ny + n * i; } }
  // treo một đuôi mới (null = trống); tre = giây chờ trước khi thò ra
  dat(d, tre = 0, luon = false) { this.d = d; this.nam = -1; this.cang = 0; this.gian = 1; this.vgian = 0; this.tre = tre; this.vra = 0; this.ra = luon && d ? 1 : 0; this.raDich = d ? 1 : 0; this.the = luon ? 1 : 0; this.xep(); this.pha = Math.random() * 6; }
  rut() { this.raDich = 0; this.nam = -1; }                  // bị hút tọt lên (cù họng)
  mat() { this.d = null; this.ra = 0; this.raDich = 0; this.nam = -1; this.cang = 0; }   // con vật đã bung ra khỏi cổ họng
  get coDo() { return !!this.d && this.ra > .3 && this.raDich === 1; }

  namLay(x, y) { // nắm: mắt nào gần tay nhất thì nằm trong tay, tối thiểu giữa đuôi
    let j = M - 1, kc = 1e9; for (let i = 3; i < M; i++) { const d = Math.hypot(this.x[i] - x, this.y[i] - y); if (d < kc) { kc = d; j = i; } }
    this.nam = j; this.lx = this.x[j] - x; this.ly = this.y[j] - y; this.gx = this.x[j]; this.gy = this.y[j]; this.vgian = 0;
  }
  keoToi(x, y) { // theo tay; trả độ căng
    this.lx *= .8; this.ly *= .8; this.gx = x + this.lx; this.gy = Math.max(this.ny + 12, y + this.ly);
    const d = Math.hypot(this.gx - this.nx, this.gy - this.ny), n = this.dai * this.nam / (M - 1), qua = d - n;
    // nửa sau của đoạn kéo thì ghì lại: tay đi 1, đuôi đi 0,7. Có ghì mới thấy là cao su.
    if (qua > NGUONG_KEO * .45) { const e = NGUONG_KEO * .45 + (qua - NGUONG_KEO * .45) * .72, k = (n + e) / d; this.gx = this.nx + (this.gx - this.nx) * k; this.gy = this.ny + (this.gy - this.ny) * k; }
    return (this.cang = kep(qua / NGUONG_KEO, 0, 1.3));
  }
  tha() { if (this.nam < 0) return; this.nam = -1; this.vgian = 0; this.cang = 0; }
  hich(luc) { for (let i = 2; i < M; i++) this.ox[i] -= luc * .2 * i / M; }               // đẩy ngang một cái (luc 5 = khẽ, 25 = quẫy mạnh)

  buoc(dt, t, giam) {
    if (!this.d) return;
    if (this.tre > 0) { this.tre -= dt; return; }
    if (this.nx !== this.nxD) { const d = Math.abs(this.nxD - this.nx) < .3 ? this.nxD - this.nx : (this.nxD - this.nx) * Math.min(1, dt * 8); this.nx += d; for (let i = 0; i < M; i++) { this.x[i] += d * .94; this.ox[i] += d * .94; } }   // trượt sang chỗ mới: cả dây đi cùng, chỉ trễ nhẹ, không quất lên trần
    // thò ra bằng lò xo: tuột xuống quá đà rồi nảy về
    const k = this.raDich ? 170 : 420, f = this.raDich ? 15 : 40; this.vra += ((this.raDich - this.ra) * k - this.vra * f) * dt; this.ra = Math.max(0, this.ra + this.vra * dt);
    if (this.nam < 0) {
      this.vgian += ((1 - this.gian) * 520 - this.vgian * 13) * dt; this.gian = kep(this.gian + this.vgian * dt, .7, 2.6);
      this.giat -= dt; if (this.giat <= 0 && this.ra > .8) { this.giat = 2.2 + Math.random() * 4.5; if (!giam) { this.hich((Math.random() < .5 ? -1 : 1) * (5 + Math.random() * 6)); this.vgian += 1.6 + Math.random() * 1.4; } }
    }
    this.the += ((this.nam < 0 && this.ra > .7 ? 1 : 0) - this.the) * Math.min(1, dt * 14);
    const n = M - 1, h = Math.min(dt, .034) / 2, nghi = this.dai * this.ra / n, gio = giam ? 4 : 13, X = this.x, Y = this.y, OX = this.ox, OY = this.oy;
    if (this.nam > 0) this.gian = Math.max(1, Math.hypot(this.gx - this.nx, this.gy - this.ny) / Math.max(1, nghi * this.nam));
    const L = nghi * this.gian;
    for (let b = 0; b < 2; b++) {
      for (let i = 1; i <= n; i++) {
        const vx = (X[i] - OX[i]) * .981, vy = (Y[i] - OY[i]) * .981; OX[i] = X[i]; OY[i] = Y[i];
        X[i] += vx + Math.sin(t * 1.5 + this.pha + i * .55) * gio * h * h * i * 1.6; Y[i] += vy + 1700 * h * h;
      }
      for (let v = 0; v < 7; v++) {
        X[0] = this.nx; Y[0] = this.ny; if (this.nam > 0) { X[this.nam] = this.gx; Y[this.nam] = this.gy; }
        for (let i = 0; i < n; i++) {
          const dx = X[i + 1] - X[i], dy = Y[i + 1] - Y[i], d = Math.hypot(dx, dy) || 1e-3, e = (d - L) / d, a = i === 0 || i === this.nam ? 0 : i + 1 === this.nam ? 1 : .5;
          X[i] += dx * e * a; Y[i] += dy * e * a; X[i + 1] -= dx * e * (1 - a); Y[i + 1] -= dy * e * (1 - a);
        }
        for (let i = 0; i < n - 1; i++) { const dx = X[i + 2] - X[i], dy = Y[i + 2] - Y[i], d = Math.hypot(dx, dy) || 1e-3, can = 1.72 * L; if (d < can) { const e = (can - d) / d * .25; X[i + 2] += dx * e; Y[i + 2] += dy * e; if (i) { X[i] -= dx * e; Y[i] -= dy * e; } } }   // hơi cứng, không gấp khúc như sợi chỉ
      }
    }
  }
  // vị trí và hướng dây tại u (0 = gốc, 1 = chót; ngoài khoảng thì kéo thẳng ra)
  diem(u) {
    const p = this.pt, X = this.x, Y = this.y, n = M - 1; let s = u * n, i = kep(Math.floor(s), 0, n - 1); const w = s - i, a = Math.max(0, i - 1), b = Math.min(n, i + 2), g = kep(w, 0, 1), g2 = g * g;
    const tx0 = (X[i + 1] - X[a]) / (i + 1 - a), ty0 = (Y[i + 1] - Y[a]) / (i + 1 - a), tx1 = (X[b] - X[i]) / (b - i), ty1 = (Y[b] - Y[i]) / (b - i), g3 = g2 * g;
    const h0 = 2 * g3 - 3 * g2 + 1, h1 = g3 - 2 * g2 + g, h2 = -2 * g3 + 3 * g2, h3 = g3 - g2;
    p.x = h0 * X[i] + h1 * tx0 + h2 * X[i + 1] + h3 * tx1; p.y = h0 * Y[i] + h1 * ty0 + h2 * Y[i + 1] + h3 * ty1;
    let tx = tx0 + (tx1 - tx0) * g, ty = ty0 + (ty1 - ty0) * g; if (w !== g) { p.x += tx * (w - g); p.y += ty * (w - g); }
    const d = Math.hypot(tx, ty) || 1; p.tx = tx / d; p.ty = ty / d; return p;
  }
  inAnh(t) { // in đuôi ra ảnh; đuôi vàng in lại 8 lần/giây cho tia quay
    const d = this.d, khoa = d.sp + (d.vang ? 'v' : '') + (d.dut ? 'd' : '') + (this.dai | 0) + _dpr + (d.vang ? (t * 8 | 0) : '');
    if (khoa === this.khoaAnh) return this.anh;
    const s = this.dai / 1.6 * _dpr, w = Math.ceil(2 * NGANG * s), h = Math.ceil((DUOI - TREN) * s), a = this.anh || (this.anh = document.createElement('canvas'));
    if (a.width !== w || a.height !== h) { a.width = w; a.height = h; } const c = a.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
    c.setTransform(s, 0, 0, s, w / 2, -TREN * s); veDuoi(c, d.sp, { t, vang: d.vang ? 1 : 0, dut: d.dut ? 1 : 0 }); this.khoaAnh = khoa; return a;
  }
  // dây càng cong thì cắt càng mỏng; treo gần thẳng thì vài lát là đủ, đỡ cho máy yếu
  soLat(rung) { if (rung) return LAT_MAX; const ax = this.x[M - 1] - this.x[0], ay = this.y[M - 1] - this.y[0], d = Math.hypot(ax, ay) || 1; let cong = 0; for (let i = 1; i < M - 1; i++) cong = Math.max(cong, Math.abs((this.x[i] - this.x[0]) * ay - (this.y[i] - this.y[0]) * ax) / d); return Math.min(LAT_MAX, 5 + Math.ceil(cong * 1.7)); }
  ve(c, t) {
    if (!this.d || this.ra <= .02 || this.tre > 0) return;
    const no = this.d.hang ? 1.5 : 0, cg = this.nam > 0 && this.cang > .5 ? (this.cang - .5) * 3.4 : 0, LAT = this.soLat(no || cg);
    const a = this.inAnh(t), don = this.dai / 1.6, hl = a.height / LAT, dv = (DUOI - TREN) / LAT, w = 2 * NGANG * don / Math.sqrt(this.gian) / a.width;
    let ax = this.x[M - 1] - this.x[0], ay = this.y[M - 1] - this.y[0]; const al = Math.hypot(ax, ay) || 1; ax /= al; ay /= al; if (al < 4) { ax = 0; ay = 1; }
    const lech = v => { const u = v / 1.6, k = u < 0 ? 0 : u > 1 ? 1 : u; return (no ? Math.sin(t * 43 + v * 9) * no * k : 0) + (cg ? Math.sin(t * 190 + v * 21) * cg * Math.sin(k * 3.14) : 0); };   // no sẵn thì run run; căng hết cỡ thì rung bần bật như dây đàn
    // lúc đang thò ra thì chỉ thấy phần dưới của đuôi trượt xuống, không phải cả cái đuôi bị ép lùn
    const r = this.ra, cho = v => (v / 1.6 - 1 + r) / r, tu = Math.max(0, Math.floor(((1 - r) * 1.6 - .2 - TREN) / dv));
    let v = TREN + dv * tu, p = this.diem(cho(v)), l = lech(v), x0 = p.x + ay * l, y0 = p.y - ax * l;
    for (let i = tu; i < LAT; i++) {
      v += dv; p = this.diem(cho(v)); l = lech(v); const x1 = p.x + ay * l, y1 = p.y - ax * l, cao = Math.min(hl + 1.5, a.height - i * hl);
      c.save(); c.transform(ay * w, -ax * w, (x1 - x0) / hl, (y1 - y0) / hl, x0, y0); c.drawImage(a, 0, i * hl, a.width, cao, -a.width / 2, 0, a.width, cao); c.restore(); x0 = x1; y0 = y1;
    }
  }
  get chot() { return this.diem(1); }
}
