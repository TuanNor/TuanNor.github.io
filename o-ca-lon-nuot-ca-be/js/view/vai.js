// VAI DIỄN: dáng dấp của từng con vật theo thời gian (nằm đâu, nhấc cao bao nhiêu, dẹt hay dài, há hay ngậm, nhìn ai).
// Vì sao dùng lò xo cho mọi thứ: người chơi bấm dồn dập, hoạt cảnh nào cũng có thể bị cắt ngang. Lò xo cắt ở đâu cũng
// chảy tiếp mượt từ đó, còn kịch bản khung khoá thì giật. Kịch bản chỉ việc "hích" lò xo.
import { MIENG } from './ve/index.js';
import { viTriCon, chanCua } from './to.js';

const kep = (x, a, b) => x < a ? a : x > b ? b : x;
const nn = (a, b) => a + Math.random() * (b - a);

export class Vai {
  constructor(n) {
    this.uid = n.uid; this.sp = n.sp; this.co = n.co; this.chin = 0; this.vang = 0;
    this.x = this.y = this.vx = this.vy = 0; this.px = this.vpx = this.pxD = 0; this.coCho = false;       // khi nằm ngoài (px CSS); (x,y) = tâm thân
    this.bx = this.by = this.bvx = this.bvy = 0; this.bs = 0; this.vbs = 0; this.cha = 0; this.roi = 0;   // khi nằm trong bụng (đơn vị của mẹ); roi > 0: còn đang rơi trong bụng
    this.nen = this.vnen = 0;                                  // > 0 dẹt ngang, < 0 kéo dài
    this.q = this.vq = this.qD = 0; this.dai = 0; this.daiD = 0;   // nghiêng, rướn
    this.mo = this.moD = this.phong = this.phongD = this.vui = this.vuiD = this.so = this.soD = this.mim = this.mimD = 0;
    this.nx = 0; this.ny = .25; this.lx = 0; this.ly = .25; this.henLiec = nn(0, 2);
    this.henChop = nn(.5, 5); this.nham = 0; this.chopCon = 0; this.henNgap = nn(6, 26); this.ngap = 0;
    this.nhac = this.vnhac = this.nhacD = 0; this.lac = 0; this.tru = 1;      // nhấc lên, lắc đầu, tru = 1: xoay và dẹt quanh bàn chân
    this.pha = nn(0, 9); this.nhip = 2.3 + n.co * .24;                          // con to thở chậm
    this.diem = 0; this.soHien = 0; this.nhan = 1; this.khit = this.cang = this.tep = false; this.hienNhan = 0; this.dap = 9; this.gay = 0;
    this.tt = { t: 0, mo: 0, nham: 0, nx: 0, ny: 0, vui: 0, phong: 0, xanh: 0, chin: 0, vang: 0, so: 0, dx: 0, dy: 0, q: 0, sx: 1, sy: 1, z: 1, an: false, cat: false, pha: this.pha };
  }
  hich(luc) { this.vnen += luc; }
  datCho(x, y, px) { this.x = x; this.y = y; this.px = px; this.vx = this.vy = this.vpx = 0; this.coCho = true; }

  // tới chỗ (x,y) với bán kính px; cung/ham = độ cứng và ma sát của lò xo
  toi(dt, x, y, px, cung = 250, ham = 24) {
    if (!this.coCho) this.datCho(x, y, px);
    const n = dt > .017 ? 2 : 1, h = dt / n;
    for (let i = 0; i < n; i++) {
      this.vx += ((x - this.x) * cung - this.vx * ham) * h; this.vy += ((y - this.y) * cung - this.vy * ham) * h; this.x += this.vx * h; this.y += this.vy * h;
      this.vpx += ((px - this.px) * 300 - this.vpx * 24) * h; this.px += this.vpx * h;
    }
  }
  // chỗ trong bụng mẹ
  trong(dt, v) {
    if (!this.bs) { this.bx = v.x; this.by = v.y; this.bs = v.s; this.bvx = this.bvy = this.vbs = 0; return; }
    const n = dt > .017 ? 2 : 1, h = dt / n;
    for (let i = 0; i < n; i++) {
      this.bvx += ((v.x - this.bx) * 190 - this.bvx * 15) * h; this.bvy += ((v.y - this.by) * 230 - this.bvy * 13) * h; this.bx += this.bvx * h; this.by += this.bvy * h;
      this.vbs += ((v.s - this.bs) * 260 - this.vbs * 21) * h; this.bs += this.vbs * h;
    }
    if (this.roi > 0) this.roi -= dt;
  }
  // vừa lọt qua cổ mẹ: xuất hiện ở miệng, rơi vào bụng
  vaoBung(cha, s) { const m = MIENG[cha.sp] || { x: 0, y: -.6 }; this.cha = cha.uid; this.bx = m.x * .4; this.by = m.y * .55; this.bs = s; this.bvx = nn(-.6, .6); this.bvy = 2.6; this.vbs = 0; this.roi = .5; this.coCho = false; this.nhacD = 0; this.nhac = 0; this.vnen = 5; }

  song(dt, t, nhinX, nhinY, coNguoi, giam) { // thở, chớp, liếc, ngáp
    this.vnen += (-this.nen * 420 - this.vnen * 11.5) * dt; this.nen = kep(this.nen + this.vnen * dt, -.42, .42);
    const qd = this.qD + (this.lac > 0 ? Math.sin(this.lac * 34) * .2 * Math.min(1, this.lac * 4) : 0); if (this.lac > 0) this.lac -= dt;
    this.vq += ((qd - this.q) * 330 - this.vq * 22) * dt; this.q += this.vq * dt;
    this.vnhac += ((this.nhacD - this.nhac) * 340 - this.vnhac * 21) * dt; this.nhac += this.vnhac * dt;
    const k = Math.min(1, dt * 15), k2 = Math.min(1, dt * 9); this.dai += (this.daiD - this.dai) * k; this.mo += (this.moD - this.mo) * Math.min(1, dt * (this.moD < this.mo ? 26 : 17)); this.phong += (this.phongD - this.phong) * k2; this.vui += (this.vuiD - this.vui) * k2; this.so += (this.soD - this.so) * k; this.mim += (this.mimD - this.mim) * k;
    if (t > this.henChop) { this.chopCon = .13; this.henChop = t + (Math.random() < .18 ? .24 : nn(1.8, 6)); }
    this.chopCon -= dt; this.nham = this.chopCon > 0 ? 1 : 0;
    if (t > this.henNgap) { if (this.moD < .1 && this.nhacD < .1 && !giam) this.ngap = 1.5; this.henNgap = t + nn(12, 34); }
    if (this.ngap > 0) this.ngap -= dt;
    if (coNguoi) { this.lx = kep((nhinX - this.x) / 130, -1, 1); this.ly = kep((nhinY - this.y) / 130, -1, 1); }
    else if (t > this.henLiec) { this.henLiec = t + nn(1.2, 4.2); if (Math.random() < .35) { this.lx = 0; this.ly = .25; } else { this.lx = nn(-1, 1); this.ly = nn(-.6, .8); } }
    const e = Math.min(1, dt * 11); this.nx += (this.lx - this.nx) * e; this.ny += (this.ly - this.ny) * e;
    this.dap += dt; this.gay = Math.max(0, this.gay - dt);
  }
  // gom lại thành tư thế cho họa sĩ + phép biến hình cho máy vẽ
  tuThe(t, ngoai, vt) {
    const p = this.tt, tho = Math.sin(t * 6.283 / this.nhip + this.pha), ng = this.ngap > 0 ? Math.sin((1 - this.ngap / 1.5) * Math.PI) : 0;
    p.t = t + this.pha; p.mo = Math.max(this.mo, ng * .95); p.nham = Math.max(this.nham, ng > .35 ? 1 : 0, this.mim > .5 ? .5 : 0); p.nx = this.nx; p.ny = this.ny;
    p.vui = this.vui - this.mim * .8; p.phong = this.phong; p.so = this.so > .05 ? this.so : 0; p.chin = this.chin; p.vang = this.vang; p.cat = false;
    const nen = this.nen - this.dai * .16 - ng * .05, sy = 1 - nen + tho * .017, sx = 1 + nen * .82 - tho * .011; p.sx = sx; p.sy = sy; p.q = this.q; p.z = 1; p.dx = p.dy = 0;
    if (ngoai) { const ch = chanCua(this.sp) * this.tru; if (ch) { p.dx = Math.sin(this.q) * sy * ch; p.dy = ch * (1 - Math.cos(this.q) * sy); } }
    else if (vt) { // trong bụng: lệch bao nhiêu so với chỗ chuẩn thì dời bấy nhiêu, cộng thêm chút nhúc nhích
      const s = vt.s || 1; p.dx = (this.bx - vt.x) / s + Math.sin(t * 1.3 + this.pha * 2) * .025; p.dy = (this.by - vt.y) / s + tho * .035; p.z = this.bs / s; p.q = this.q + Math.sin(t * 1.7 + this.pha) * .05;
    }
    return p;
  }
}

const NHAP = Array.from({ length: 16 }, () => ({ x: 0, y: 0, s: 1 }));
/** Bước mọi con nằm trong bụng n. lay(con) → Vai. */
export function buocTrong(n, lay, dt, t, giam, sau = 0) {
  for (let i = 0; i < n.kids.length; i++) {
    const k = n.kids[i], v = lay(k), vt = viTriCon(n, i, NHAP[sau]); if (v.cha !== n.uid) { v.cha = n.uid; v.bs = 0; }
    v.trong(dt, vt); v.song(dt, t, 0, 0, false, giam); if (k.kids.length) buocTrong(k, lay, dt, t, giam, sau + 1);
  }
}
