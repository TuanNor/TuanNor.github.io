// HIỆU ỨNG KHẮC GỖ: hạt giấy, mực bắn, bụi, bọt, giọt nước, lửa, chữ nảy, vòng nét, chùm tia, rung màn hình, dừng hình.
// Vì sao có hồ chứa: mỗi cú nuốt ra vài chục hạt; tạo mới từng hạt thì điện thoại khựng lúc dọn rác, đúng lúc cần sướng nhất.
//
// Dùng chung cho sân khấu và hai cảnh của Đạo diễn (s.hu):
//   hu.hat(kieu, x, y, n, tuy)   kieu: 'giay' 'muc' 'bui' 'bot' 'nuoc' 'lua' 'tia' 'sao' 'vay'
//        tuy = {goc (rad, hướng bay), toa (rad, độ xoè, mặc định cả vòng), v (px/s), co (px), song (giây), nang (px/s²), mau (chuỗi | mảng), rong (px, rắc quanh điểm)}
//   hu.chu(chu, x, y, tuy)       tuy = {co, mau, vien, nen, song, bay (px), q (rad), kieu:'nay'|'dap'|'troi', tre (giây), font}
//   hu.vong(x, y, tuy)           tuy = {r0, r1, song, mau, day, rang (số răng cưa, 0 = tròn trơn)}
//   hu.tia(x, y, tuy)            tuy = {n, r0, r1, song, mau, day}
//   hu.rung(luc px, ms) · hu.dung(ms) · hu.xoa() · hu.ve(ctx) (sân khấu tự gọi; gọi tay nếu muốn chọn thứ tự lớp)
//   hu.rx, hu.ry = độ rung khung này (vòng vẽ của sân khấu đã tự dời ctx, cảnh riêng không phải lo)
//   anhChu(chu, co, tuy) → {cv,w,h}: chữ vẽ sẵn, tâm ở giữa; veChu(ctx, chu, x, y, co, tuy)
import { C } from './ve/index.js';

const VONG = Math.PI * 2;
const TOI_DA = { hat: 340, chu: 22, vong: 16, tia: 12 };
const nn = (a, b) => a + Math.random() * (b - a);
const kep = (x, a, b) => x < a ? a : x > b ? b : x;

// ---------- CHỮ VẼ SẴN ----------
// Viền chữ là thứ đắt nhất của canvas trên điện thoại, nên mỗi chữ chỉ vẽ một lần ra ảnh rồi dán lại.
let _dpr = 2, _do = null;
const khoChu = new Map();
export function datDpr(d) { if (d !== _dpr) { _dpr = d; khoChu.clear(); } }
export const xoaKhoChu = () => khoChu.clear();
const FONT = { to: 'Lalezar, "Arial Black", sans-serif', thuong: 'Itim, "Comic Sans MS", sans-serif' };
export function anhChu(chu, co, { mau = C.diep, vien = C.than, day = co * .2, font = 'to', dpr = _dpr } = {}) {
  const khoa = chu + '|' + (co | 0) + mau + vien + (day * 10 | 0) + font + dpr, cu = khoChu.get(khoa);
  if (cu) return cu;
  if (!_do) _do = document.createElement('canvas').getContext('2d');
  const f = `${co}px ${FONT[font] || font}`; _do.font = f;
  const w = Math.ceil(_do.measureText(chu).width + day * 2 + 4), h = Math.ceil(co * 1.5 + day * 2);
  const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * dpr)); cv.height = Math.max(1, Math.ceil(h * dpr));
  const c = cv.getContext('2d'); c.scale(dpr, dpr); c.font = f; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const y = h / 2 + co * .3;                                 // chữ Việt có dấu mũ và dấu nặng: chừa đều trên dưới
  if (vien && day) { c.strokeStyle = vien; c.lineWidth = day * 2; c.strokeText(chu, w / 2, y); c.strokeText(chu, w / 2 + day * .22, y + day * .4); }
  c.fillStyle = mau; c.fillText(chu, w / 2, y);
  if (khoChu.size > 220) khoChu.delete(khoChu.keys().next().value);
  const a = { cv, w, h }; khoChu.set(khoa, a); return a;
}
export function veChu(c, chu, x, y, co, tuy) { const a = anhChu(chu, co, tuy); c.drawImage(a.cv, x - a.w / 2, y - a.h / 2, a.w, a.h); return a; }

// ---------- HÌNH HẠT (đơn vị: cỡ hạt = 1) ----------
const duong = f => { const p = new Path2D(); f(p); return p; };
const GIAY = [
  duong(p => { p.moveTo(-.9, -.5); p.lineTo(.7, -.8); p.lineTo(1, .5); p.lineTo(-.6, .7); p.closePath(); }),
  duong(p => { p.moveTo(-.8, -.7); p.lineTo(.9, -.2); p.lineTo(-.2, .9); p.closePath(); }),
  duong(p => { p.moveTo(-1, -.25); p.lineTo(.9, -.45); p.lineTo(1, .15); p.lineTo(-.9, .4); p.closePath(); }),
];
const MUC = [
  duong(p => { p.moveTo(-1.5, 0); p.quadraticCurveTo(-.4, -.8, .5, -.72); p.arc(.45, 0, .74, -1.5, 1.5); p.quadraticCurveTo(-.4, .8, -1.5, 0); }),
  duong(p => { p.arc(0, 0, .85, 0, VONG); }),
];
const GIOT = duong(p => { p.moveTo(-1.6, 0); p.quadraticCurveTo(-.3, -.75, .4, -.7); p.arc(.4, 0, .7, -VONG / 4, VONG / 4); p.quadraticCurveTo(-.3, .75, -1.6, 0); });
const BUI = duong(p => { p.arc(0, 0, 1, 2.6, 6.1); p.moveTo(.62, .1); p.arc(.1, .1, .52, 0, 3.4, true); });
const LUA = duong(p => { p.moveTo(0, -1.5); p.bezierCurveTo(.2, -.8, 1, -.4, .8, .35); p.bezierCurveTo(.65, 1, -.65, 1, -.8, .35); p.bezierCurveTo(-.95, -.2, -.35, -.35, -.35, -.85); p.quadraticCurveTo(-.1, -.9, 0, -1.5); });
const TIA = duong(p => { p.moveTo(-1.7, 0); p.quadraticCurveTo(0, -.34, 1.4, 0); p.quadraticCurveTo(0, .34, -1.7, 0); });
const SAO = duong(p => { for (let i = 0; i < 8; i++) { const a = i / 8 * VONG, r = i % 2 ? .3 : 1.25; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } p.closePath(); });
const VAY = duong(p => { p.moveTo(-.8, -.6); p.quadraticCurveTo(0, -1, .8, -.6); p.quadraticCurveTo(.8, .7, 0, .95); p.quadraticCurveTo(-.8, .7, -.8, -.6); });

// mỗi loại hạt có tính nết riêng; người gọi chỉ cần nói tên
const LOAI_HAT = {
  giay: { song: .95, v: 300, co: 5.5, nang: 620, can: 2.4, lat: 1 },
  muc: { song: .5, v: 330, co: 3.6, nang: 900, can: 1.2, theo: 1 },
  bui: { song: .5, v: 90, co: 8, nang: -40, can: 3.5 },
  bot: { song: 1.1, v: 60, co: 5, nang: -190, can: 1.6 },
  nuoc: { song: .7, v: 360, co: 4.6, nang: 1000, can: .6, theo: 1 },
  lua: { song: .55, v: 110, co: 8, nang: -330, can: 2 },
  tia: { song: .3, v: 460, co: 9, nang: 0, can: 4.5, theo: 1 },
  sao: { song: .6, v: 120, co: 6, nang: 60, can: 2.6 },
  vay: { song: 1, v: 260, co: 6.5, nang: 760, can: 1.4, lat: 1 },
};
const MAU_HAT = {
  giay: () => [C.son, C.hoe, C.go, C.sen, C.cham][Math.random() * 5 | 0], muc: () => C.than, bui: () => C.than, bot: () => C.diep, nuoc: () => C.cham,
  lua: () => Math.random() < .5 ? '#e08a2e' : '#e9b43c', tia: () => C.than, sao: () => C.kim || '#ffc83a', vay: () => C.hoe,
};

export class HieuUng {
  constructor() {
    const tao = (n, f) => Array.from({ length: n }, f);
    this.h = tao(TOI_DA.hat, () => ({ s: 0, d: 1, k: '', x: 0, y: 0, vx: 0, vy: 0, q: 0, vq: 0, co: 1, mau: '', nang: 0, can: 0, bien: 0, pha: 0 })); this.ih = 0; this.conHat = 0;
    this.c = tao(TOI_DA.chu, () => ({ s: 0, d: 1, tre: 0, chu: '', x: 0, y: 0, co: 20, mau: '', vien: '', nen: '', bay: 0, q: 0, kieu: 'nay', font: 'to' })); this.ic = 0;
    this.v = tao(TOI_DA.vong, () => ({ s: 0, d: 1, x: 0, y: 0, r0: 0, r1: 0, mau: '', day: 3, rang: 0 })); this.iv = 0;
    this.t = tao(TOI_DA.tia, () => ({ s: 0, d: 1, x: 0, y: 0, r0: 0, r1: 0, mau: '', day: 4, n: 10, pha: 0 })); this.it = 0;
    this.rx = this.ry = 0; this.lucRung = 0; this.hetRung = 0; this.dRung = 1; this.phaRung = 0;
    this.nghi = 0;                                            // giây còn phải dừng hình
    this.giam = false;                                        // người chơi xin bớt chuyển động: không rung, ít hạt
    this.W = 0;                                               // bề ngang màn hình, để chữ nảy không tràn mép
    this.daVe = false;
  }
  xoa() { for (const ds of [this.h, this.c, this.v, this.t]) for (const x of ds) x.s = 0; this.lucRung = this.hetRung = this.nghi = this.rx = this.ry = 0; this.conHat = 0; }
  get dangCo() { return this.conHat > 0 || this.hetRung > 0 || this.c.some(x => x.s > 0) || this.v.some(x => x.s > 0) || this.t.some(x => x.s > 0); }

  hat(kieu, x, y, n = 8, { goc = 0, toa = VONG, v, co, song, nang, mau, rong = 0 } = {}) {
    const L = LOAI_HAT[kieu]; if (!L) return;
    if (this.giam) n = Math.ceil(n * .4);
    for (let i = 0; i < n; i++) {
      const p = this.h[this.ih]; this.ih = (this.ih + 1) % TOI_DA.hat;
      const a = goc + (Math.random() - .5) * toa, b = (v ?? L.v) * nn(.35, 1.15);
      p.k = kieu; p.d = p.s = (song ?? L.song) * nn(.75, 1.25); p.x = x + nn(-rong, rong); p.y = y + nn(-rong, rong) * .6;
      p.vx = Math.cos(a) * b; p.vy = Math.sin(a) * b; p.q = L.theo ? a : nn(0, VONG); p.vq = nn(-9, 9); p.co = (co ?? L.co) * nn(.6, 1.3);
      p.mau = Array.isArray(mau) ? mau[Math.random() * mau.length | 0] : mau || MAU_HAT[kieu](); p.nang = nang ?? L.nang; p.can = L.can; p.bien = Math.random() * 3 | 0; p.pha = nn(0, 6);
    }
  }
  chu(chu, x, y, { co = 26, mau = C.diep, vien = C.than, nen = '', song = .95, bay = 34, q = 0, kieu = 'nay', tre = 0, font = 'to' } = {}) {
    const k = this.c[this.ic]; this.ic = (this.ic + 1) % TOI_DA.chu;
    k.chu = String(chu); k.x = x; k.y = y; k.co = co; k.mau = mau; k.vien = vien; k.nen = nen; k.d = k.s = song; k.bay = bay; k.q = q; k.kieu = kieu; k.tre = tre; k.font = font;
    return k;
  }
  vong(x, y, { r0 = 8, r1 = 60, song = .38, mau = C.than, day = 5, rang = 0 } = {}) {
    const k = this.v[this.iv]; this.iv = (this.iv + 1) % TOI_DA.vong;
    k.x = x; k.y = y; k.r0 = r0; k.r1 = r1; k.d = k.s = song; k.mau = mau; k.day = day; k.rang = rang;
  }
  tia(x, y, { n = 12, r0 = 30, r1 = 70, song = .32, mau = C.than, day = 5 } = {}) {
    const k = this.t[this.it]; this.it = (this.it + 1) % TOI_DA.tia;
    k.x = x; k.y = y; k.n = n; k.r0 = r0; k.r1 = r1; k.d = k.s = song; k.mau = mau; k.day = day; k.pha = Math.random();
  }
  rung(luc = 5, ms = 220) { if (this.giam) return; if (luc >= this.lucRung * (this.hetRung / this.dRung || 0)) { this.lucRung = Math.min(luc, 26); this.hetRung = this.dRung = ms / 1000; } }
  dung(ms = 45) { this.nghi = Math.max(this.nghi, Math.min(this.giam ? ms * .5 : ms, 160) / 1000); }

  // trả thời gian thật sự trôi trong cảnh: khi dừng hình thì gần như đứng im (chừa 4% cho đỡ chết cứng)
  buoc(dt) {
    if (this.nghi > 0) { this.nghi -= dt; dt *= .04; }
    if (this.hetRung > 0) {
      this.hetRung -= dt; const k = Math.max(0, this.hetRung / this.dRung), a = this.lucRung * k * k; this.phaRung += dt * 62;
      this.rx = Math.sin(this.phaRung * 1.13) * a; this.ry = Math.cos(this.phaRung * .91 + 1) * a;
    } else this.rx = this.ry = 0;
    let con = 0;
    for (const p of this.h) if (p.s > 0) {
      p.s -= dt; if (p.s <= 0) continue; con++;
      const g = Math.max(0, 1 - p.can * dt); p.vx *= g; p.vy = p.vy * g + p.nang * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (LOAI_HAT[p.k].theo) p.q = Math.atan2(p.vy, p.vx); else p.q += p.vq * dt;
      if (p.k === 'giay') p.x += Math.sin(p.pha + p.s * 9) * 26 * dt;
    }
    this.conHat = con;
    for (const k of this.c) if (k.s > 0) { if (k.tre > 0) k.tre -= dt; else k.s -= dt; }
    for (const k of this.v) if (k.s > 0) k.s -= dt;
    for (const k of this.t) if (k.s > 0) k.s -= dt;
    return dt;
  }

  ve(c) {
    this.daVe = true;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    for (const k of this.v) if (k.s > 0) {
      const t = 1 - k.s / k.d, u = 1 - (1 - t) ** 3, r = k.r0 + (k.r1 - k.r0) * u; c.strokeStyle = k.mau; c.lineWidth = Math.max(.4, k.day * (1 - t));
      c.beginPath();
      if (!k.rang) c.arc(k.x, k.y, r, 0, VONG);
      else for (let i = 0; i <= k.rang * 2; i++) { const a = i / k.rang * Math.PI, q = r * (i % 2 ? .9 : 1.06); c.lineTo(k.x + Math.cos(a) * q, k.y + Math.sin(a) * q); }
      c.stroke();
    }
    for (const k of this.t) if (k.s > 0) {                    // chùm nét khắc toả ra: đầu to đuôi nhọn
      const t = 1 - k.s / k.d, ra = 1 - (1 - t) ** 3, vao = t * t, a0 = k.r0 + (k.r1 - k.r0) * vao, a1 = k.r0 + (k.r1 - k.r0) * ra; c.fillStyle = k.mau; c.beginPath();
      for (let i = 0; i < k.n; i++) {
        const a = (i + k.pha) / k.n * VONG, cx = Math.cos(a), sx = Math.sin(a), d = k.day * (1 - t) * (i % 2 ? .6 : 1), b = i % 2 ? .8 : 1;
        c.moveTo(k.x + cx * a0, k.y + sx * a0); c.lineTo(k.x + cx * a1 * b - sx * d, k.y + sx * a1 * b + cx * d); c.lineTo(k.x + cx * a1 * b * 1.05, k.y + sx * a1 * b * 1.05); c.lineTo(k.x + cx * a1 * b + sx * d, k.y + sx * a1 * b - cx * d); c.closePath();
      }
      c.fill();
    }
    if (this.conHat) for (const p of this.h) if (p.s > 0) this.veHat(c, p);
    for (const k of this.c) if (k.s > 0 && k.tre <= 0) this.veChuNay(c, k);
    c.restore();
  }
  veHat(c, p) {
    const u = p.s / p.d, k = p.k; let r = p.co * (u < .35 ? u / .35 : 1);
    if (k === 'bui') r = p.co * (.5 + (1 - u) * 1.1); else if (k === 'lua') r = p.co * kep(u * 1.6, 0, 1);
    if (r < .3) return;
    c.save(); c.translate(p.x, p.y);
    if (k === 'lua') { c.scale(r, r); c.fillStyle = C.than; c.save(); c.scale(1.28, 1.2); c.fill(LUA); c.restore(); c.fillStyle = p.mau; c.fill(LUA); c.restore(); return; }
    c.rotate(p.q);
    if (k === 'giay' || k === 'vay') { c.scale(r, r * (.25 + .75 * Math.abs(Math.cos(p.pha + p.s * 11)))); const h = k === 'vay' ? VAY : GIAY[p.bien]; c.fillStyle = p.mau; c.fill(h); c.strokeStyle = C.than; c.lineWidth = .32; c.stroke(h); }
    else if (k === 'muc') { c.scale(r, r); c.fillStyle = p.mau; c.fill(MUC[p.bien % 2]); }
    else if (k === 'nuoc') { c.scale(r, r); c.fillStyle = C.than; c.save(); c.scale(1.3, 1.45); c.fill(GIOT); c.restore(); c.fillStyle = p.mau; c.fill(GIOT); }
    else if (k === 'bui') { c.scale(r, r); c.strokeStyle = p.mau; c.lineWidth = .3 * u + .06; c.stroke(BUI); }
    else if (k === 'bot') { c.scale(r, r); c.lineWidth = .3; c.strokeStyle = C.than; c.beginPath(); c.arc(0, 0, 1, 0, VONG); c.fillStyle = p.mau; c.fill(); c.stroke(); }
    else if (k === 'tia') { c.scale(r, r); c.fillStyle = p.mau; c.fill(TIA); }
    else { c.scale(r, r); c.fillStyle = p.mau; c.fill(SAO); c.strokeStyle = C.than; c.lineWidth = .16; c.stroke(SAO); }
    c.restore();
  }
  veChuNay(c, k) {
    const t = (k.d - k.s), u = t / k.d; let z = 1, dy = 0, q = k.q;
    if (k.kieu === 'dap') { z = t < .09 ? 2.3 - t / .09 * 1.42 : 1 - .12 * Math.exp(-(t - .09) * 16) * Math.cos((t - .09) * 40); dy = 0; }       // đóng dấu: từ to đập xuống
    else if (k.kieu === 'troi') { z = Math.min(1, t / .1); dy = -k.bay * u; }
    else { z = t < .1 ? .3 + t / .1 * .95 : 1 + .25 * Math.exp(-(t - .1) * 11) * Math.cos((t - .1) * 30); dy = -k.bay * (1 - (1 - u) ** 2.4); }     // nảy: vọt quá đà rồi về
    if (u > .8) z *= 1 - ((u - .8) / .2) ** 2;                                                                                                   // co lại rồi mới mất, không tắt phụt
    if (z <= .02) return;
    const a = anhChu(k.chu, k.co, { mau: k.mau, vien: k.vien, font: k.font });
    const nua = Math.min(a.w / 2 + (k.nen ? 9 : 0), this.W / 2 || 1e9), x = this.W ? kep(k.x, nua + 2, this.W - nua - 2) : k.x;
    c.save(); c.translate(x, k.y + dy); if (q) c.rotate(q); c.scale(z, z);
    if (k.nen) { c.fillStyle = C.than; c.beginPath(); c.roundRect(-a.w / 2 - 9, -k.co * .72 - 2, a.w + 18, k.co * 1.44 + 5, 7); c.fill(); c.fillStyle = k.nen; c.beginPath(); c.roundRect(-a.w / 2 - 6, -k.co * .72 + 1, a.w + 12, k.co * 1.44 - 2, 5); c.fill(); }
    c.drawImage(a.cv, -a.w / 2, -a.h / 2, a.w, a.h); c.restore();
  }
}
