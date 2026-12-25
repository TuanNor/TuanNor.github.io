// PHIM CẮT CẢNH: mở đầu · được ợ văng ra · bị con kế nuốt · đi lối dưới · kết.
// Lời và nhịp nằm ở data/chuyenke.js (Biên kịch): mỗi nhịp có `ai` làm `viec` gì, `kem` là con kế đang làm gì phía sau. File này chỉ biết diễn từng việc.
// Trò đùa lặp lại cả game: văng ra → "TỰ DO!" → một nhịp im → cái bóng đen hiện ra sau lưng, há mồm → Ực! mồm khép thành vòng tròn đen.
//
// TEP[viec] đặt tư thế cho Tép · DEN[viec] đặt tư thế cho con kế (cả hai ở phimdien.js) · phần vẽ ở đây thì chung.
import { veCon, veTruoc, veCanh, veNen, MIENG, BUNG, C, datBangMau } from './ve/index.js';
import { P, thon, tron, bau, net } from './ve/kit.js';
import { veTo, xoaKhoAnh } from './to.js';
import { layPhim } from '../data/chuyenke.js';
import { TEP, DEN } from './phimdien.js';
import { MUC, GIAY, SON, kep, pha, doan, ra, vao, em, nay, tat, bam, dong, chuKhac, chuO, chamThan, soKhac, vongMuc, tiaNet, vongChan, damHoi, chiMat, giamDong, biChen, dungLuon } from './donghe.js';

const TAU = Math.PI * 2, THUONG = 'Itim, "Comic Sans MS", sans-serif', NUOC = '#7fb0a6';
// [cỡ so với cạnh ngắn, màu môi, số răng mỗi hàm] của từng vật chủ khi hiện ra khổng lồ
const HOST = { caco: [1.15, '#e79482', 0], ech: [.95, '#4b8a69', 0], ran: [.98, '#e9b43c', 2], cu: [.9, '#e9b43c', 0], bo: [1.02, '#e79482', 5], sau: [.98, '#4b8a69', 9], cavoi: [.72, '#2b4c70', 0], rong: [.98, '#c4412a', 9], ban: [1, '#e79482', 8] };
const NGANG = { caco: 1, ran: 1, sau: 1, rong: 1 };          // con quay mặt sang trái thì hiện ra từ mép phải; con nhìn thẳng thì trồi lên từ dưới
const TIENG = { bay_ra: 'thoat', tu_do: 'tudo', nuot: 'bi_nuot', truot: 'loi_duoi', luoi_tha: 'luoi', mom_ha: 'ha_mom', o_be: 'o_1', nin: 'o_nin', o_to: 'o_5', dinh_kinh: 'roi', noi_len: 'nuoc_dang' };

export async function dienPhim(s, ten, du = {}) {
  const boQua = () => s.nhanhLen || !!(s.caidat && s.caidat.boHet), kb = layPhim(ten, du);
  if (!kb || boQua()) return;
  if (ten === 'ket') doiBang('am');                         // còn đang trong bụng lộn ngược: âm bản. Cả màn hình ợ một phát thì màu trở lại (xem vaoNhip)
  const p = new Phim(s, ten, kb, du); s.bus.phat('giay', { ten: 'phim_vao', phim: ten });
  await s.vong((dt, t) => boQua() || p.khung(Math.min(dt, .05), t));
  if (biChen(s)) return dungLuon();
  if (ten === 'ket') doiBang('duong');                      // bỏ qua giữa chừng thì cũng phải trả lại bảng màu ban ngày
  s.bus.phat('giay', { ten: 'phim_xong', phim: ten });
}
function doiBang(ten) { datBangMau(ten); xoaKhoAnh(); }      // con nhỏ có ảnh vẽ sẵn theo bảng màu cũ, đổi bảng thì phải khắc lại

class Phim {
  constructor(s, ten, kb, du) {
    this.s = s; this.ten = ten; this.giam = giamDong(s); this.kho = new Map(); this.xep();
    let t = 0; this.nhip = kb.nhip.map(n => ({ ...n, t0: t, t1: t += n.ms / 1000 })); this.dai = t; this.T = 0; this.i = -1; this.canh = kb.canh;
    this.den = ten === 'ket' ? 'ban' : du.den || 'caco'; this.cu = du.tu || 'caco';
    this.tep = { x: this.nha.x, y: this.nha.y, s: this.ST, q: 0, sx: 1, sy: 1, an: false, sp: 'tep', to: null, tt: {} }; this.tu = { ...this.tep };
    this.host = { hien: 0, tuoi: 0, ra: false, viec: '', oy: 0, s: 1, go: 0, tt: {} }; this.cam = { x: 0, y: 0, z: 1 }; this.do = {}; this.cang = [0, 0];
    if (ten === 'bi_nuot') { // nối tiếp nửa trước chợ: ai đã hiện ra thì vẫn đứng đó
      const truoc = layPhim('thoat', du).nhip, cuoi = truoc[truoc.length - 1]; if (cuoi && cuoi.kem) { this.host.hien = 1; this.host.tuoi = 9; this.host.ra = true; } if (truoc.some(n => n.viec === 'nup')) { this.do.rom = 1; this.tu.y = this.tep.y = this.nha.y + this.ST * .34; }
    }
  }

  // Đo màn hình. Xoay điện thoại giữa phim thì Tép được dời theo tỉ lệ, phim chạy tiếp.
  xep() {
    const { W, H } = this.s, W0 = this.W, H0 = this.H, S0 = this.ST; this.W = W; this.H = H; this.dung = H > W; this.k = Math.min(W, H); this.ST = this.k * (this.dung ? .165 : .15);
    this.nha = { x: W / 2, y: H * (this.dung ? .56 : .6) }; this.bo = { x: this.nha.x + this.ST * 2.05, y: this.nha.y + this.ST * .55 }; this.vung = this._cu = null;
    if (W0) for (const a of [this.tep, this.tu]) { a.x *= W / W0; a.y *= H / H0; a.s *= this.ST / S0; }
  }

  // ---------- đồng hồ ----------
  khung(dt, t) {
    const n = this.nhip; if (this.s.W !== this.W || this.s.H !== this.H) this.xep(); this.T += dt; this.t = t; this.dt = dt; if (this.T >= this.dai) return true;
    while (this.i + 1 < n.length && this.T >= n[this.i + 1].t0) this.vaoNhip(n[++this.i]);
    const N = n[this.i], e = this.T - N.t0, d = N.t1 - N.t0, u = kep(e / d), a = this.tep, H = this.host, tt = a.tt, ht = H.tt, laTep = N.ai === 'tep';
    a.sx = a.sy = 1; a.q = 0; a.an = false; a.sp = 'tep'; a.to = null; tt.t = t; tt.mo = tt.nham = tt.vui = tt.so = tt.phong = tt.xanh = tt.nx = 0; tt.ny = .1; this.cang[0] = this.cang[1] = this.cam.x = this.cam.y = 0; this.cam.z = 1;
    (TEP[laTep ? N.viec : N.viec === 'toi' ? 'an' : N.ai === 'ke' || N.ai === 'bonuoc' ? 'doi' : 'canh'] || TEP.doi)(this, a, u, e, d, N);
    const viec = laTep ? N.kem : HOST[N.ai] ? N.viec : ''; H.viec = viec; if (viec) H.ra = true;
    if (H.ra) { H.tuoi += dt; H.hien = Math.min(1, H.hien + dt / (viec === 'nuot' ? .16 : .42)); }
    H.oy = 0; H.s = 1; H.trang = false; ht.t = t; ht.mo = ht.nham = ht.vui = ht.so = ht.phong = 0; ht.nx = -.2; ht.ny = .7; if (DEN[viec]) DEN[viec](this, H, u, e, d);
    this.ve(N, u, e, d); return false;
  }
  vaoNhip(N) {
    Object.assign(this.tu, this.tep); const am = this.s.am;
    if (N.canh && N.canh !== this.canh) { this.canh = N.canh; this.host.ra = false; this.do = {}; if (N.canh === 'binhminh') am.nhac('ket'); }
    if (N.viec === 'o_to') doiBang('duong');
    if (N.viec === 'nuot' && N.ai === 'tep') am.phat('uc', { cao: 1.5 }); else if (TIENG[N.viec]) am.phat(TIENG[N.viec]); else if (N.ai === 'tep' && N.noi) am.phat('tep_noi');
    if (N.kem && TIENG[N.kem] && !this.do['keu' + N.kem]) { this.do['keu' + N.kem] = 1; am.phat(TIENG[N.kem], { tre: .3 }); }
    this.s.bus.phat('giay', { ten: 'phim_nhip', phim: this.ten, ai: N.ai, noi: N.noi || '' });
  }

  // ---------- một khung ----------
  ve(N, u, e, d) {
    const { c } = this.s, { W, H, k, t } = this, a = this.tep; c.save();
    if (N.viec === 'toi') { this.veToi(c, N, e, d); c.restore(); return; }
    const z = this.cam.z; if (z !== 1 || this.cam.x || this.cam.y) { c.translate(W / 2 + this.cam.x, H / 2 + this.cam.y); c.scale(z, z); c.translate(-W / 2, -H / 2); }
    const v = this.vung || (this.vung = { x: -14, y: -14, w: W + 28, h: H + 28 }); if (this.do.bung) veNen(c, this.cu, v, t); else veCanh(c, this.canh, v, t);
    if (N.viec === 'bay_ra' || this.do.cu > 0) this.veConCu(c, N, e);
    if (this.do.lo) this.veLo(c);
    if (N.viec === 'tu_do' && !this.giam) tiaNet(c, a.x, a.y, this.ST * 1.7, k * 1.6, 26, t, { mau: SON, day: 1.5 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + .01 });
    this.veHost(c); if (N.viec === 'hat') this.veNot(c, N.ai === 'bonuoc' ? { ...this.bo, s: this.ST * .5 } : a, e);
    if (!a.an) this.veTep(c, a);
    this.veDaoCu(c, N, u, e, d); c.restore(); c.save(); this.veLoi(c, N, u, e, d);   // lời đứng ngoài máy quay: phóng to mặt Tép thì chữ vẫn đọc được
    if (N.viec === 'nuot' && N.ai !== 'tep') this.veKhep(c, e, d, N);
    else if (this.i === 0 && e < .34 && this.ten !== 'bi_nuot') { const m = N.viec === 'bay_ra' ? this.mieng0() : this.nha; this.mepMom(c, m.x, m.y, Math.hypot(W, H) * vao(doan(e, 0, .34)), '', 0); }   // từ trong họng nhìn ra: sáng dần
    c.restore();
  }
  veToi(c, N, e, d) { // màn đen, chỉ còn dòng chữ
    const { W, H, k } = this; c.fillStyle = MUC; c.fillRect(-20, -20, W + 40, H + 40); if (e < .12) return;
    const px = this.dung ? 32 : 44, y = H * .47; dong(c, chuKhac(N.noi, px, GIAY, MUC, .06), W / 2, y, nay(doan(e, .12, .3)) * kep((d - e) / .12));
    if (this.ten === 'loi_duoi') { if (e > .55) { const m = y + px * 1.4 + 4 * Math.sin(this.t * 8); P(c, c => { c.moveTo(W / 2 - 13, m); c.lineTo(W / 2 + 13, m); c.lineTo(W / 2, m + 18 * doan(e, .55, .75)); }); c.fillStyle = GIAY; c.fill(); } return; }
    if (e < .3) return; c.save(); c.translate(W / 2, y + k * .22); c.scale(k * .1, k * .1); chiMat(() => veCon(c, 'tep', { t: 0, nham: e % 1.6 < .13 ? 1 : .5, ny: .1 })); c.restore();   // vẫn là đôi mắt ấy trong bóng tối
  }
  veTep(c, a) {
    c.save(); c.translate(a.x, a.y); if (a.q) c.rotate(a.q); c.scale(a.s * a.sx, a.s * a.sy);
    if (a.to) veTo(c, a.to, a.s, { tuThe: (n, sau) => sau ? { t: this.t + n.uid, ny: .3, so: a.tt.so ? 1 : 0, vui: a.tt.so ? 0 : .8 } : a.tt }); else { veCon(c, a.sp, a.tt); veTruoc(c, a.sp, a.tt); }
    if (a.sp === 'tepno' && !a.to) { const b = BUNG.tepno; c.save(); c.translate(b.x, b.y); c.scale(.16, .16); this.hinhBo(c); c.restore(); }
    if (this.cang[0]) this.veCang(c, -.72, .3, this.cang[0]); if (this.cang[1]) this.veCang(c, .42, .12, this.cang[1]);
    c.restore();
  }
  veCang(c, x, y, g) { // càng giơ lên: bình thường Tép giấu càng, chỉ lôi ra lúc cần diễn
    c.save(); c.translate(x, y); c.rotate(g); c.lineCap = c.lineJoin = 'round'; const t = c => { c.moveTo(0, 0); c.quadraticCurveTo(.3, .1, .56, 0); };
    P(c, t); c.strokeStyle = C.than; c.lineWidth = .27; c.stroke(); P(c, t); c.strokeStyle = C.son; c.lineWidth = .13; c.stroke();
    for (const s of [-1, 1]) { P(c, c => { c.moveTo(.5, 0); c.bezierCurveTo(.56, s * .3, .86, s * .32, 1.02, s * .1); c.bezierCurveTo(.86, s * .14, .74, s * .1, .68, 0); c.closePath(); }); c.strokeStyle = C.than; c.stroke(); c.fillStyle = C.son; c.fill(); }
    c.restore();
  }

  // ---------- con kế, khổng lồ sau lưng Tép: mồm nó luôn mở đúng chỗ Tép đứng ----------
  veHost(c) {
    const H = this.host, sp = this.den; if (!H.ra || H.hien <= 0 || sp === 'ban') return;
    if (H.trang) { this.veTrang(c, H); return; }
    if (sp === 'ech' && this.ten !== 'ket') { this.veLuoi(c); if (H.viec !== 'nuot') return; }
    H.go += ((H.viec === 'khoc' ? 1 : 0) - H.go) * (H.hien < .1 ? 1 : Math.min(1, this.dt * 26));   // cá sấu giả làm khúc gỗ: nằm thấp, Tép đứng trên mõm; tới lúc nuốt mới chồm lên
    const S = this.k * (HOST[sp] || HOST.caco)[0] * H.s * (1 - .34 * H.go), m = MIENG[sp] || { x: 0, y: -.6 }, an = 1 - ra(H.hien), { x: X, y: Y } = this.nha, w = this.dung ? this.W * .13 : this.k * .3;
    const x = pha(X - m.x * S, X + w, H.go) + (NGANG[sp] ? an * this.W : 0), y = pha(Y - (m.y + .06) * S, Y + this.ST * 1.02 + S * 1.04, H.go) + H.oy + (NGANG[sp] ? 0 : an * this.H * .8);
    c.save(); c.translate(x, y); c.scale(S, S); const ve = () => { veCon(c, sp, H.tt); veTruoc(c, sp, H.tt); };
    if (H.bong) { const b = BUNG[sp]; chiMat(ve); if (b) { c.fillStyle = MUC; P(c, tron(b.x, b.y, b.r * 1.14)); c.fill(); } } else ve();   // mới hiện thì chỉ là cái bóng đen có hai con mắt
    c.restore(); if (H.viec === 'khoc') this.veKhoc(c, x, y, S);
  }
  veLuoi(c) { // lưỡi ếch thả lủng lẳng như sợi dây cứu hộ
    const { ST, t } = this, dinh = this.do.dinh, x1 = this.nha.x + Math.sin(t * 2.2) * ST * (dinh ? .04 : .22), y1 = dinh ? this.tep.y - ST * .72 : pha(-ST, this.nha.y - ST * 1.55, ra(this.host.hien)), x0 = this.nha.x + ST * .3;
    const d = c => { c.moveTo(x0, -30); c.bezierCurveTo(x0 + Math.sin(t * 1.7) * ST * .5, y1 * .4, x1 - Math.sin(t * 2.2) * ST * .4, y1 * .7, x1, y1); }; c.lineCap = 'round';
    for (const [mau, w, r] of [[MUC, .5, .42], ['#e79482', .34, .34]]) { P(c, d); c.strokeStyle = mau; c.lineWidth = ST * w; c.stroke(); P(c, tron(x1, y1, ST * r)); c.fillStyle = mau; c.fill(); }
    P(c, d); c.strokeStyle = SON; c.lineWidth = ST * .05; c.stroke();
  }
  // Cú mèo: trời đã có sẵn một mặt trăng (canh.js, cảnh 'dem'), giờ sáng thêm một mặt trăng y hệt. Rồi cả hai cùng chớp. Số đo phải khớp mặt trăng thật.
  veTrang(c, h) {
    const w = this.W + 28, cao = this.H + 28, u = kep(Math.min(w / 390, cao / 700), .62, 1.7), R = 62 * u, x = -14 + w * .68, y = -14 + cao * .22;
    for (const lop of [[1.55, '#35527c'], [1.24, '#4a6a94'], null]) for (const s of [1, -1]) { // in quầng của cả hai trước, mặt trăng sau, để không quầng nào đè lên trăng bên kia
      c.save(); c.translate(s > 0 ? x : this.W - x, y); if (s < 0) { const z = Math.max(.01, nay(h.hien)); c.scale(z, z); }
      if (lop) { P(c, tron(0, 0, R * lop[0])); c.fillStyle = lop[1]; c.fill(); c.restore(); continue; }
      c.scale(1, Math.max(.05, h.chop)); P(c, tron(0, 0, R)); c.fillStyle = '#f4eed3'; c.fill(); c.strokeStyle = '#1a2845'; c.lineWidth = 3 * u; c.stroke();
      if (h.nguoi) { P(c, tron(-s * R * .12, R * .3, R * .44)); c.fillStyle = MUC; c.fill(); P(c, tron(-s * R * .12 - R * .15, R * .13, R * .13)); c.fillStyle = GIAY; c.fill(); }
      else { c.strokeStyle = '#cfc9a4'; for (const [a, b, p, q, g0, g1] of [[-.3, -.2, .2, .16, .4, 5], [.28, .3, .26, .2, 1, 5.6], [.1, -.5, .12, .1, 0, 5]]) { c.beginPath(); c.ellipse(R * a, R * b, R * p, R * q, 0, g0, g1); c.stroke(); } }
      c.restore();
    }
  }
  veKhoc(c, x, y, S) { // nước mắt cá sấu: phun thành hai vòi, chảy thành vũng
    for (let i = 0; i < 18; i++) { const u = (this.t * .8 + i / 18) % 1, s = i % 2 ? 1 : -1, r = S * .05 * (1 - u * .35); c.save(); c.translate(x + (s > 0 ? .5 : -.1) * S + s * u * S * .42, y - 1.3 * S + (u * u * 1.5 - u * .55) * S); c.rotate(-s * .7 * (1 - u)); c.scale(r, r); P(c, c => { c.moveTo(0, -1.4); c.bezierCurveTo(.3, -.7, .85, -.2, .8, .35); c.bezierCurveTo(.6, 1.05, -.6, 1.05, -.8, .35); c.bezierCurveTo(-.85, -.2, -.3, -.7, 0, -1.4); }); c.lineWidth = .5; c.strokeStyle = MUC; c.stroke(); c.fillStyle = '#bcd9da'; c.fill(); c.restore(); }
  }

  // ---------- con cũ vừa ợ ----------
  choCu() { return this._cu || (this._cu = this.dung ? { x: this.W * .25, y: this.H * .82, S: this.k * .34 } : { x: this.W * .17, y: this.H * .74, S: this.k * .3 }); }
  mieng0() { const q = this.choCu(), m = MIENG[this.cu] || { x: 0, y: -.6 }; return { x: q.x + m.x * q.S, y: q.y + m.y * q.S }; }
  veConCu(c, N, e) {
    const q = this.choCu(), dang = N.viec === 'bay_ra', { k } = this; this.do.cu = dang ? 1 : Math.max(0, this.do.cu - this.dt / .3); const di = vao(1 - this.do.cu), a = dang ? tat(e, .1) : 0;
    c.save(); c.translate(q.x - di * this.W * .6, q.y + di * this.H * .1); c.scale(q.S * (1 + .14 * a), q.S * (1 - .12 * a)); const tt = { t: this.t, mo: dang ? 1 - vao(doan(e, .3, .5)) : 0, vui: dang && e < .4 ? 0 : 1, nx: .6, ny: -.6 }; veCon(c, this.cu, tt); veTruoc(c, this.cu, tt); c.restore();
    if (!dang) return; const m = this.mieng0();              // ngoài này nghe ra cũng chỉ là một cái ợ
    for (let i = 0; i < 6; i++) { const u = doan(e, i * .03, .5 + i * .03); if (u > 0 && u < 1) damHoi(c, m.x + (bam(i) - .3) * k * .3 * u, m.y - k * .32 * u * (.4 + bam(i + 4)), k * .035 * Math.sin(Math.PI * u), i); }
    for (let i = 0; i < 4; i++) { const u = doan(e, .02 + i * .05, .5); if (u > 0 && u < 1) (i < 3 ? chuO : chamThan)(c, pha(m.x, this.nha.x, .12 + .2 * i) + i * 4, m.y - k * (.06 + .1 * i) - u * 20, k * (.026 + .011 * i) * nay(Math.min(1, u * 5)) * (1 - vao(u)), { q: .15 }); }
  }

  // ---------- mồm khép: ta đang đứng trong họng nó nhìn ra ----------
  mepMom(c, x, y, r, moi, rang, ry = r) {
    const { W, H, k } = this; c.save(); c.fillStyle = MUC; c.beginPath(); c.rect(-60, -60, W + 120, H + 120); c.ellipse(x, y, Math.max(0, r), Math.max(0, ry), 0, 0, TAU, true); c.fill();
    if (moi && r > 2) {
      const w = Math.min(k * .075, r * .3); c.lineWidth = w; c.strokeStyle = moi; c.beginPath(); c.ellipse(x, y, r + w * .5, ry + w * .5, 0, 0, TAU); c.stroke(); c.lineWidth = Math.max(2, w * .14); c.strokeStyle = MUC; c.beginPath(); c.ellipse(x, y, r, ry, 0, 0, TAU); c.stroke();
      const dai = Math.min(r * .34, k * .11), g = .075; c.lineJoin = 'round'; c.lineWidth = Math.max(1.5, k * .006); c.fillStyle = GIAY;
      for (const s of [-1, 1]) for (let i = 0; i < rang; i++) { const a = -Math.PI / 2 * s + (i - (rang - 1) / 2) * .2; P(c, c => { c.moveTo(x + Math.cos(a - g) * r, y + Math.sin(a - g) * ry); c.lineTo(x + Math.cos(a) * (r - dai), y + Math.sin(a) * (ry - dai)); c.lineTo(x + Math.cos(a + g) * r, y + Math.sin(a + g) * ry); c.closePath(); }); c.fill(); c.stroke(); }
    }
    c.restore();
  }
  veKhep(c, e, d, N) { // lao tới · khép còn vừa cái mặt Tép · khựng một nhịp cho Tép kịp chớp mắt · tắt
    const { W, H, ST } = this, a = this.tep, [, moi, rang] = HOST[this.den] || HOST.caco, m = ST * 1.25, q = em(doan(e, d * .2, d * .5)); if (e < d * .2) return;
    this.mepMom(c, pha(W / 2, a.x, q), pha(H / 2, a.y, q), e < d * .84 ? pha(Math.hypot(W, H) * .62, m, ra(doan(e, d * .2, d * .58))) : m * (1 - vao(doan(e, d * .84, d * .97))), moi, rang);
    dong(c, chuKhac(N.noi.toUpperCase(), this.dung ? 84 : 120, SON, GIAY, .16), W / 2, H * (this.dung ? .82 : .86) + 4 * Math.sin(this.t * 60) * tat(e - d * .34, .1), pha(2.2, 1, vao(doan(e, d * .2, d * .34))) * (1 - vao(doan(e, d * .88, d))), -.07);
  }

  // ---------- đạo cụ ----------
  veDaoCu(c, N, u, e, d) {
    const { W, H, k, ST } = this, a = this.tep, v = N.viec;
    if (this.ten === 'mo_dau' && this.i === 0 && e > .5) { const q = ra(doan(e, .5, .95)) * 6.9, r = ST * .5; c.lineCap = 'round'; c.strokeStyle = SON; c.lineWidth = ST * .07; c.beginPath(); for (let i = 0; i <= 26; i++) { const g = -2 + q * i / 26; c.lineTo(a.x + Math.cos(g) * r * (1 + .02 * g), a.y + Math.sin(g) * r * (.86 + .02 * g)); } c.stroke(); }   // "bé lắm": phải khoanh lại mới thấy
    if (this.do.rom) this.veRom(c, a.x, this.nha.y + ST * .62, ST);
    if (v === 'dem') { const i = Math.min(2, Math.floor(e / d * 3)), q = e - i * d / 3; soKhac(c, String(3 - i), a.x + ST * 1.55, a.y - ST * 1.35, ST * 1.5 * pha(1.9, 1, ra(doan(q, 0, .12))), { mau: '#f3d06a' }); }
    if (N.ai === 'bonuoc' || v === 'nuot' && N.ai === 'tep' && e < .2) { const r = Math.max(4, ST * .085); c.save(); c.translate(this.bo.x + Math.sin(this.t * 5) * 3, this.bo.y + Math.cos(this.t * 4) * 2); c.scale(r, r); this.hinhBo(c); c.restore(); }
    if (v === 'o_be') { const q = doan(e, .1, .9); chuO(c, a.x + ST * .9 + Math.sin(e * 7) * 5, a.y - a.s * .7 - ST * (.6 + q * 1.5), ST * .17 * nay(doan(e, .1, .22)) * (1 - vao(doan(e, .8, .98))), { q: .15 }); }
    if (v === 'nin') vongMuc(c, W, H, W / 2, H / 2, pha(k * .95, k * .5, em(u)), k * .3, 0);
    if (v === 'o_to') this.veOTo(c, e, d);
    if (this.do.kinh) this.veKinh(c, a, v);
    if (v === 'tom') { const q = doan(u, .3, 1), y = H * .68; for (let i = 0; i < 9 && q > 0; i++) { const g = (i - 4) / 4, h = Math.sin(Math.PI * Math.min(1, q * 1.15)) * k * (.34 - .2 * Math.abs(g)); thon(c, W / 2 + g * k * .1, y, W / 2 + g * k * .16, y - h * .7, W / 2 + g * k * (.2 + .06 * q), y - h, k * .04 * (1 - q * .6), i % 2 ? NUOC : GIAY); } if (q > 0) vongChan(c, W / 2, y, k * (.1 + .3 * q), k * .012 * (1 - q)); this.veSongNuoc(c, y); }
    if (v === 'noi_len') { c.save(); c.translate(a.x, a.y); c.rotate(a.q); c.scale(ST, ST); for (let i = 0; i < 5; i++) thon(c, -.75 + i * .22, -.86, -.95 + i * .26, -1.35 - .1 * (i % 2), -1.15 + i * .42, -.7 + .5 * (i % 4 ? 0 : 1), .17, i % 2 ? C.ma : C.go); c.restore(); this.veSongNuoc(c, H * .68); }
    if (this.den === 'ban' && this.canh === 'manhinh' && !this.do.kinh && v !== 'nuot' && (this.host.ra || this.ten === 'ket')) this.veMomBan(c, v, u, e);
  }
  veMomBan(c, v, u, e) { // khung màn hình hoá thành cái mồm: con kế, và cũng là cái bụng cuối cùng, chính là bạn
    let m = 1 - .16 * ra(this.host.hien) + .01 * Math.sin(this.t * 3); if (this.ten === 'ket') m = v === 'nin' ? .98 - .13 * em(u) : v === 'o_to' ? pha(.85, 1.5, nay(doan(e, 0, .16))) : .98 + .008 * Math.sin(this.t * 2.2);
    this.mepMom(c, this.W / 2, this.H / 2, this.W * .74 * m, HOST.ban[1], this.dung ? 6 : 9, this.H * .62 * m);
  }
  veRom(c, x, y, S) { // đống rơm Tép chui vào, chừa đúng hai con mắt
    c.save(); c.translate(x, y); c.scale(S, S); const f = c => { c.moveTo(-2.3, 1.5); c.bezierCurveTo(-2.1, .3, -1.2, -.35, -.5, -.3); c.bezierCurveTo(-.1, -.5, .4, -.45, .6, -.25); c.bezierCurveTo(1.4, -.3, 2.2, .4, 2.3, 1.5); c.closePath(); };
    P(c, f); c.fillStyle = C.hoe; c.fill(); net(c, c => { c.moveTo(-2.3, 1.5); c.bezierCurveTo(-2.1, .3, -1.2, -.35, -.5, -.3); c.bezierCurveTo(-.1, -.5, .4, -.45, .6, -.25); c.bezierCurveTo(1.4, -.3, 2.2, .4, 2.3, 1.5); }, .09); for (let i = 0; i < 13; i++) thon(c, -2.3 + i * .38, 1.42, -2.35 + i * .39, 1.7, -2.5 + i * .42 + .2 * bam(i), 1.72 + .24 * bam(i + 3), .16, i % 3 ? C.hoe : C.dat); for (let i = 0; i < 34; i++) { const a = -2 + 4 * bam(i), b = 1.25 - bam(i + 40) * 1.4 * (1 - a * a / 5.5); thon(c, a - .28, b + .1, a, b - .1 + .2 * (bam(i + 9) - .5), a + .3, b + .06 * (i % 3 - 1), .055, i % 3 ? C.dat : C.than); }
    c.restore();
  }
  hinhBo(c) { // con bọ nước bằng đầu kim: một chấm có hai con mắt
    P(c, tron(0, 0, 1)); c.fillStyle = C.than; c.fill(); for (const s of [-1, 1]) { P(c, tron(s * .45, -.45, .42)); c.fillStyle = GIAY; c.fill(); P(c, tron(s * .4, -.38, .18)); c.fillStyle = MUC; c.fill(); thon(c, s * .7, .4, s * 1.6, .2, s * 1.9, 1.2, .3); }
  }
  veNot(c, a, e) { for (let i = 0; i < 4; i++) { const u = (e * .55 + i / 4) % 1, r = a.s * .15 * Math.sin(Math.PI * u); if (r < 1) continue; c.save(); c.translate(a.x + a.s * (1.1 + .5 * Math.sin(u * 7 + i * 2)), a.y - a.s * (.7 + u * 1.9)); c.rotate(.25 * Math.sin(e * 3 + i)); c.scale(r, r); c.fillStyle = MUC; P(c, bau(0, 1, .75, .55, -.3)); c.fill(); c.fillRect(.5, -1.5, .3, 2.5); if (i % 2) { P(c, c => { c.moveTo(.5, -1.5); c.quadraticCurveTo(1.7, -1.1, 1.4, -.1); c.quadraticCurveTo(1.2, -.8, .5, -.8); }); c.fill(); } c.restore(); } }
  veLo(c) { // cái lối dưới, có biển chỉ đường đàng hoàng
    const { W, H, k } = this, x = W / 2, y = H * .86; P(c, bau(x, y, k * .3, k * .085)); c.fillStyle = MUC; c.fill(); c.lineWidth = k * .014; c.strokeStyle = MUC; P(c, bau(x, y, k * .335, k * .105)); c.stroke();
    c.save(); c.translate(x + k * .3, y - k * .03); c.rotate(.05); c.fillStyle = MUC; c.fillRect(-4, -k * .2, 8, k * .2); const a = chuKhac('LỐI DƯỚI', Math.round(k * .058), MUC, GIAY, 0), w = a.w + 16, h = k * .095; c.fillRect(-w / 2 - 3, -k * .27 - 3, w + 6, h + 6); c.fillStyle = '#e9c98b'; c.fillRect(-w / 2, -k * .27, w, h); dong(c, a, 0, -k * .27 + h / 2 - k * .006); c.restore();
  }
  veSongNuoc(c, y) { // chính dòng sông của cảnh, in lại lần nữa đè lên nửa dưới của Tép; mặt nước là một nét gợn
    const { W, H, t } = this, mat = c => { c.moveTo(-20, y); for (let x = -20; x <= W + 40; x += 40) c.quadraticCurveTo(x + 20, y - 9 + 5 * Math.sin(t * 2 + x), x + 40, y + 3 * Math.sin(t * 2.3 + x * .02)); };
    c.save(); P(c, c => { mat(c); c.lineTo(W + 60, H + 20); c.lineTo(-20, H + 20); c.closePath(); }); c.clip(); veCanh(c, this.canh, this.vung, t); c.restore(); P(c, mat); c.strokeStyle = MUC; c.lineWidth = 3; c.stroke();
  }
  veKinh(c, a, v) { // mặt kính màn hình: hai nhát sáng chéo, và vệt nhoè lúc Tép tuột xuống
    const { W, H, k } = this; c.save(); if (v === 'truot_kinh') { c.globalAlpha = .5; for (const s of [-.5, .45]) thon(c, a.x + s * a.s, this.tu.y, a.x + s * a.s + 4, (a.y + this.tu.y) / 2, a.x + s * a.s, a.y, a.s * .16, GIAY); }
    c.globalAlpha = .55; c.fillStyle = GIAY; for (const [x, w] of [[.12, .05], [.2, .022]]) { P(c, c => { c.moveTo(W * x, -20); c.lineTo(W * x + k * w, -20); c.lineTo(W * x - H * .3 + k * w, H + 20); c.lineTo(W * x - H * .3, H + 20); }); c.fill(); } c.restore();
  }
  veOTo(c, e, d) { // bạn, người đang chơi, ợ
    const { W, H, k, dung, t } = this, n = dung ? 5 : 6, rg = this.giam ? 0 : k * .012 * tat(e, d * .5); if (e < .07 && !this.giam) { c.fillStyle = GIAY; c.fillRect(-20, -20, W + 40, H + 40); } if (!this.giam && e < d * .7) tiaNet(c, W / 2, H, k * .5, Math.hypot(W, H) * 1.1, 46, t, { day: 1.4 });
    for (let i = 0; i <= n; i++) { const g = e - .03 - i * .07; if (g <= 0) break; const z = pha(.2, 1, nay(doan(g, 0, .1))) * (1 - vao(doan(e, d - .22, d))), r = dung ? k * (.13 + .024 * i) : H * (.1 + .022 * i), x = dung ? W * (.22 + .56 * (i % 2)) : W * (.08 + .145 * i), y = dung ? H * (.14 + .145 * i) : H * (.62 - .035 * i); (i < n ? chuO : chamThan)(c, x + Math.sin(t * 83 + i) * rg, y + Math.cos(t * 71 + i) * rg, r * z, { q: Math.sin(i * 2.1) * .2, ha: .8 + .2 * Math.sin(t * 22 + i) }); }
  }

  // ---------- lời ----------
  beDong(txt, px, rong) { // bẻ dòng, nhớ lại để khỏi đo mỗi khung
    const khoa = txt + px + rong; let r = this.kho.get(khoa); if (r) return r; const c = this.s.c, ds = ['']; let w = 0; c.save(); c.font = `${px}px ${THUONG}`;
    for (const t of txt.split(' ')) { const n = ds[ds.length - 1], m = n ? n + ' ' + t : t; if (n && c.measureText(m).width > rong) ds.push(t); else ds[ds.length - 1] = m; } for (const x of ds) w = Math.max(w, c.measureText(x).width); c.restore(); this.kho.set(khoa, r = { ds, w }); return r;
  }
  bongNoi(c, txt, x, y, px, rong, dx, dy, z = 1) { // bong bóng giấy cắt tay, đuôi chỉ về (dx,dy)
    const { ds, w } = this.beDong(txt, px, rong), h = ds.length * px * 1.22, a = w / 2 + px * .85, b = h / 2 + px * .55; x = kep(x, a + 8, Math.max(a + 8, this.W - a - 8)); c.save(); c.translate(x, y); c.scale(z, z);
    const xa = Math.hypot(dx - x, dy - y), g = Math.atan2(dy - y, dx - x), L = Math.min(xa * .72, b + px * 2.6), tx = Math.cos(g) * L, ty = Math.sin(g) * L, s = ty > 0 ? 1 : -1, gx = kep(tx * .4, -a * .7, a * .7);
    const than = c => { c.moveTo(-a, -b * .55); c.quadraticCurveTo(-a * .98, -b, -a * .8, -b * 1.02); c.lineTo(a * .82, -b * .97); c.quadraticCurveTo(a, -b * .92, a * 1.01, -b * .5); c.lineTo(a * .98, b * .6); c.quadraticCurveTo(a * .96, b, a * .78, b * .98); c.lineTo(-a * .84, b * 1.03); c.quadraticCurveTo(-a * 1.01, b * .96, -a, b * .5); c.closePath(); };
    const manh = xa > b ? [than, c => { c.moveTo(gx - px * .6, s * b * .86); c.lineTo(tx, ty); c.lineTo(gx + px * .6, s * b * .86); c.closePath(); }] : [than];   // thân và đuôi là hai mảnh giấy chung một viền
    c.lineJoin = 'round'; c.strokeStyle = MUC; c.lineWidth = px * .3; c.translate(2.5, 4); for (const f of manh) { P(c, f); c.stroke(); } c.translate(-2.5, -4); for (const f of manh) { P(c, f); c.stroke(); } c.fillStyle = GIAY; for (const f of manh) { P(c, f); c.fill(); }
    c.fillStyle = MUC; c.font = `${px}px ${THUONG}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; ds.forEach((l, i) => c.fillText(l, 0, -h / 2 + px * (.93 + i * 1.22))); c.restore();
  }
  veLoi(c, N, u, e, d) {
    if (!N.noi || e < .04 || N.viec === 'nuot' && N.ai !== 'tep' || N.viec === 'o_to' || N.viec === 'o_be') return;
    const { W, H, k, dung, cam } = this, g = this.tep, ST = this.ST * cam.z, a = { x: W / 2 + cam.x + (g.x - W / 2) * cam.z, y: H / 2 + cam.y + (g.y - H / 2) * cam.z, s: g.s * cam.z }, px = dung ? 23 : 31, tan = 1 - vao(doan(e, d - .09, d)), z = nay(doan(e, .04, .17)) * tan; if (z <= .02) return;
    if (N.ai === 'ke') { this.bongNoi(c, N.noi, W / 2, H * .9, px, W * .84, W / 2, H * .9, z); return; }
    if (/^TỰ DO/.test(N.noi)) { const v = doan(e, .04, .13), n = tat(e - .13, .06); dong(c, chuKhac(N.noi, dung ? 88 : 150, SON, GIAY, .15), W / 2, H * (dung ? .24 : .22), pha(2.6, 1, v * v) * tan, -.06, 1 + .12 * n, 1 - .1 * n); return; }
    const tieng = { truot: [.72, .3], tom: [.5, .32], dinh_kinh: [.5, .16], nuot: [.5, .24] }[N.viec];
    if (tieng) { dong(c, chuKhac(N.noi, dung ? 62 : 92, SON, GIAY, .15), W * tieng[0], H * tieng[1], z, -.08); return; }
    if (N.ai === 'bonuoc') { this.bongNoi(c, N.noi, dung ? W * .5 : this.bo.x + 60, H * .32, Math.round(px * .74), W * .7, this.bo.x, this.bo.y - 8, z); return; }
    if (N.ai !== 'tep') { this.bongNoi(c, N.noi, dung ? W / 2 : W * .74, H * (dung ? .13 : .17), Math.round(px * 1.12), W * (dung ? .8 : .36), this.nha.x + (dung ? N.viec === 'khoc' ? k * .17 : 0 : k * .2), this.nha.y - k * .1, z); return; }
    if (dung && this.host.ra && this.den !== 'ban') { this.bongNoi(c, N.noi, W / 2, Math.min(H * .86, a.y + ST * 2.7), px, W * .84, a.x - a.s * .2, a.y + a.s * .8, z); return; }   // con kế đang chiếm nửa trên màn hình: Tép nói ở dưới cho khỏi che mắt nó
    this.bongNoi(c, N.noi, dung ? W / 2 : this.host.ra && !NGANG[this.den] && this.den !== 'ech' ? W * .1 : a.x - k * .52, dung ? Math.max(H * .15, a.y - ST * 3.7) : this.host.trang ? a.y - ST * .7 : Math.max(H * .16, a.y - ST * 2.5), Math.round(px * (N.viec === 'thi_tham' ? .74 : 1)), W * (dung ? .82 : .34), a.x - a.s * .3, a.y - a.s * .7, z);
  }
}
