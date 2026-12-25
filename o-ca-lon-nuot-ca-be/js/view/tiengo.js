// TIẾNG Ợ: khoảnh khắc đinh của cả game.
// Máy quay lao vào trong cùng, nơi Tép ngồi chán đời, rồi lùi ra từng lớp bụng: cộng tạch tạch, dấu son đóng cộp, tới con ngoài cùng
// thì phồng má, tái xanh, im… rồi ỢỢỢỢ! Cả bầy vọt lên cổ họng.
//
// Cách làm: kichbano.js đổi cây điểm thành mốc giờ; ở đây mỗi khung hình chỉ là hàm của giờ T, nên tua, chậm, chụp lại đều ra y hệt.
// Phát lên bus: `giay {ten}` với ten = 'o_vao' (giao diện nên ẩn HUD) · 'o_lop' {lop,nhan} · 'o_nin' · 'o_no' {bac,diem} (hiện lại thanh sức ợ) · 'o_xong';
//               `vong {tu, den, ms}` đúng lúc tiếng ợ nổ ra.
import { MIENG, BUNG, KHUNG, veCon, veTruoc } from './ve/index.js';
import { bung, bungTruoc, datCo } from './ve/kit.js';
import { veTo, viTriCon, tronCua, bungCua } from './to.js';
import { dungKich, soTai } from './kichbano.js';
import { GIAY, kep, pha, doan, ra, vao, em, nay, tat, bam, soVN, dong, soKhac, rongSo, chuO, chamThan, conDau, daiGiay, vongMuc, tiaNet, vongChan, damHoi, chiMat, giamDong, biChen, dungLuon } from './donghe.js';

const TAU = Math.PI * 2;
const TOC = [1, 1.6, 2.6];                                  // caidat.nhanh 0 · 1 · 2
const BUNG_RA = .1;                                         // sau khi nổ bao lâu thì cả bầy rời bụng nhau
// Năm bậc hoành tráng: số chữ Ợ, cỡ chữ lớn nhất (theo cạnh ngắn), rung (px), số tia, số đám hơi
const BAC = [null, { chu: 1, co: .13, rung: 3, tia: 0, hoi: 3 }, { chu: 2, co: .15, rung: 6, tia: 16, hoi: 5 }, { chu: 3, co: .175, rung: 10, tia: 26, hoi: 8 }, { chu: 5, co: .2, rung: 15, tia: 38, hoi: 11 }, { chu: 7, co: .235, rung: 23, tia: 54, hoi: 15 }];

export async function dienO(s, su, m) {
  const boHet = () => !!(s.caidat && s.caidat.boHet), tua = () => s.nhanhLen || boHet();
  let daBao = false;
  const bao = ms => { if (!daBao) { daBao = true; s.bus.phat('vong', { tu: su.tong - su.to.diem, den: su.tong, ms }); } };   // thanh sức ợ luôn được báo đúng một lần, kể cả khi tua
  const canh = tua() || !su.to.cay.kids.length ? null : new CanhO(s, su, m, bao);
  if (canh) {
    s.bus.phat('giay', { ten: 'o_vao', lop: su.to.lop }); if (s.giauTo) s.giauTo(su.o, true);
    await s.vong((dt, t) => tua() || canh.khung(Math.min(dt, .05) * canh.toc, t));
    if (biChen(s)) return dungLuon();
  }
  const bac = canh ? canh.K.bac : 2;
  if (!daBao && !boHet()) s.am.phat('o_' + bac);   // tua qua thì vẫn nghe được cái ợ
  s.am.chum(false); bao(boHet() ? 0 : 260);
  if (canh) s.bus.phat('giay', { ten: 'o_xong', bac });
}

// Phép dời hình {S,x,y}: điểm p trong hệ con ngoài cùng nằm ở S·p+(x,y) trên màn. Đi từ a sang b như một cú phóng quanh một điểm đứng yên.
function noiKhung(a, b, u, kq) {
  const S = a.S * Math.pow(b.S / a.S, u), d = a.S - b.S, ax = a.x, ay = a.y;
  if (Math.abs(d) < a.S * 1e-4) { kq.x = pha(ax, b.x, u); kq.y = pha(ay, b.y, u); kq.S = S; return kq; }
  const px = (b.x - ax) / d, py = (b.y - ay) / d, k = a.S - S;
  kq.S = S; kq.x = ax + k * px; kq.y = ay + k * py; return kq;
}
// Lùi như bị con dấu đẩy: bật mạnh lúc đầu, trôi chậm dần nhưng không đứng hẳn.
const bat = u => .95 * ra(Math.min(1, u / .74)) + .05 * u;

class CanhO {
  constructor(s, su, m, bao) {
    this.s = s; this.su = su; this.bao = bao; this.T = 0; this.t = 0; this.giam = giamDong(s);
    const dauDoi = m && m.lopSo === 1 && m.soO <= 1;         // lần ợ đầu đời: diễn chậm lại cho người mới kịp thấy luật
    const K = this.K = dungKich(su, { cham: this.giam ? 1 / 3 : dauDoi ? 1.3 : 1 });
    const cd = s.caidat || {}; this.toc = cd.tocDoO || TOC[cd.nhanh | 0] || 1;
    this.D = K.D; this.goc = su.con; this.B = BAC[K.lon ? Math.max(4, K.bac) : K.bac]; this.iTieng = this.iDau = 0; this.daNo = this.daNin = false;
    this.the = new Map(); this.nhun = new Map(); this.xep();
    for (const b of K.bay) if (b.i >= 0) this.nhun.set(K.duong[b.k].n.kids[b.i].uid, b.t0);
    this.cx = { tuThe: n => this.tuThe(n) };
    this.g = { S: 1, x: 0, y: 0 }; this.v = { x: 0, y: 0, s: 1 }; this.p = { x: 0, y: 0, r: 0, q: 0 };   // chỗ nháp, khỏi tạo object mỗi khung
  }

  // Đo lại mọi chỗ đứng: gọi lúc mở cảnh, và mỗi khi màn hình đổi cỡ (xoay điện thoại giữa chừng). Giờ T giữ nguyên nên cảnh diễn tiếp không vấp.
  xep() { const { s } = this; this.W0 = s.W; this.H0 = s.H; this.V0 = s.V; this.b = this.boCuc(); this.dungDuong(); this.chup = this.chu = this.bay = null; this.net = s.c.canvas.width / s.W; this.anh = []; this.canChup = this.giam ? 0 : this.D - 1; this.daHoang = false; }
  // ---------- bố cục: con số luôn ở một chỗ cho mắt nghỉ, bụng luôn ở một chỗ, dấu rơi vào khoảng giữa ----------
  boCuc() {
    const { s } = this, G = s.V || { x: 0, y: 0, w: s.W, h: s.H }, V = this.V = G.h < 330 ? { x: G.x, y: G.y * .3, w: G.w, h: s.H * .97 - G.y * .3 } : G;   // điện thoại xoay ngang quá lùn: HUD đang ẩn nên lấn cả chỗ của nó
    const dung = V.h > V.w * 1.05, k = Math.min(V.w, V.h), o = (x, y, them) => ({ x: V.x + V.w * x, y: V.y + V.h * y, ...them });
    if (dung) return { dung, k, F: o(.5, .625), R: Math.min(V.w * .42, V.h * .275), so: o(.5, .095, { px: Math.min(V.w * .205, V.h * .13), rong: V.w * .92 }), dau: o(.8, .232, { px: Math.min(V.w * .27, V.h * .17) }), giay: o(.38, .23, { px: Math.min(24, V.w * .062) }), hang: o(.5, .95, { rong: V.w * .92, px: Math.min(40, V.w * .1) }) };
    return { dung, k, F: o(.34, .56), R: Math.min(V.h * .43, V.w * .25), so: o(.75, .2, { px: Math.min(V.h * .21, V.w * .1), rong: V.w * .46 }), dau: o(.84, .52, { px: V.h * .3 }), giay: o(.67, .52, { px: Math.min(30, V.h * .055) }), hang: o(.75, .86, { rong: V.w * .44, px: Math.min(48, V.h * .09) }) };
  }
  // vị trí mọi con trên đường lùi tính trong hệ con ngoài cùng, và khung hình "vừa vặn" cho từng con
  dungDuong() {
    const { duong } = this.K, { F, R } = this.b, s = this.s; let g = { s: 1, x: 0, y: 0 };
    this.G = duong.map((d, j) => { if (j) { const v = viTriCon(duong[j - 1].n, d.i, {}); g = { s: g.s * v.s, x: g.x + g.s * v.x, y: g.y + g.s * v.y }; } return g; });
    this.A = duong.map((d, j) => { const t = tronCua(d.n.sp), Sj = R / t.r, q = this.G[j], S = Sj / q.s; return { S, x: F.x - t.x * Sj - S * q.x, y: F.y - t.y * Sj - S * q.y }; });
    const z = this.giam ? 1 : 1.09, cy = F.y - R * .35, a = this.A[0]; this.gNin = { S: a.S * z, x: F.x + (a.x - F.x) * z, y: cy + (a.y - cy) * z };   // lúc nín: dí sát vào mặt con ngoài cùng
    const vt = s.viTriTo ? s.viTriTo(this.su.o) : null, o = vt || s.oCho(this.su.o); this.goc0 = { S: vt ? vt.px : o.r / tronCua(this.goc.sp).r, x: o.x, y: o.y };
    this.chiSo = new Map(duong.map((d, j) => [d.n.uid, j]));
  }

  // ---------- máy quay ----------
  may(T) {
    const { K, A, g, D } = this;
    if (T >= K.no.to) return noiKhung(this.gNin, this.goc0, ra(doan(T, K.no.to + BUNG_RA, K.no.to + BUNG_RA + .28)), g);   // nổ xong: bật lùi về nguyên cái dạ dày
    if (T > K.nin.t0) return noiKhung(A[0], this.gNin, em(doan(T, K.nin.t0, K.nin.im)), g);
    if (this.giam) return Object.assign(g, A[0]);
    if (T < K.vao[1]) { // lao vào: bám theo Tép, kéo nó về giữa trước rồi mới phóng, nếu không thì cuối cú lao hình sẽ giật ngang
      const u = T / K.vao[1], z = em(u) * .35 + u * u * .65, t = tronCua(K.duong[D].n.sp), q = this.G[D], wx = q.x + q.s * t.x, wy = q.y + q.s * t.y, a = this.goc0, S = a.S * Math.pow(A[D].S / a.S, z), e = ra(u);
      g.S = S; g.x = pha(a.S * wx + a.x, this.b.F.x, e) - S * wx; g.y = pha(a.S * wy + a.y, this.b.F.y, e) - S * wy; return g;
    }
    let i = -1; while (i + 1 < K.may.length && K.may[i + 1].t0 <= T) i++;
    if (i < 0) return Object.assign(g, A[D]);
    const x = K.may[i]; return noiKhung(A[x.k + 1], A[x.k], bat(doan(T, x.t0, x.t1)), g);
  }
  muc(T) { let l = this.D; for (const x of this.K.may) if (T > x.t0) l = x.k + 1 - bat(doan(T, x.t0, x.t1)); return l; }   // đang ở lớp nào: D ở chỗ Tép, 0 ở con ngoài cùng

  // ---------- diễn xuất ----------
  tuThe(n) {
    let p = this.the.get(n.uid); if (!p) this.the.set(n.uid, p = { t: 0, lech: bam(n.uid) * 9, nx: 0, ny: .3, nham: 0, mo: 0, vui: 0, phong: 0, xanh: 0, so: 0, dx: 0, dy: 0, q: 0, sx: 1, sy: 1, chin: n.chin || 0, vang: 0 });
    const K = this.K, T = this.T, j = this.chiSo.get(n.uid), tep = n.sp === 'tep';
    p.t = this.t + p.lech; p.mo = p.phong = p.xanh = p.so = p.dx = p.dy = p.q = 0; p.sx = p.sy = 1; p.nx = 0; p.ny = tep ? .1 : .5; p.nham = !tep && (this.t + p.lech) % 3.1 < .12 ? 1 : 0;
    if (j === undefined) { // anh em cùng bụng: tới lượt mình góp hơi thì nhún một cái, há mồm
      const luc = this.nhun.get(n.uid);
      if (luc !== undefined && T > luc - .1) { const a = tat(T - luc, .07); p.dy = -.32 * Math.sin(Math.PI * doan(T, luc - .1, luc + .12)); p.mo = T < luc ? doan(T, luc - .1, luc) : a; p.sy = 1 + .16 * a; p.sx = 1 - .1 * a; }
      if (T > K.nin.t0) p.so = .8;
      return p;
    }
    const l = K.lop[this.D - 1 - j];                          // lớp mà con này là cái bụng
    if (l) {
      const e = T - l.h; if (T > l.t0 && e < 0) { p.ny = 1; p.so = .25 * doan(T, l.t0, l.h); }
      if (e >= 0) { const a = tat(e, .06); if (e < .1) p.nham = 1; p.sx = 1 + .07 * a; p.sy = 1 - .05 * a; p.phong = .5 * tat(e, .5); }
    }
    if (T > K.nin.t0) { if (j === 0) this.nin(p, tep); else p.so = tep ? 0 : .8; }   // ai cũng hoảng, trừ Tép: Tép quen rồi
    return p;
  }
  // con ngoài cùng nín hơi: phồng dần, tái dần, run dần, rồi đứng im phăng phắc, chớp mắt một cái
  nin(p, tep) {
    const K = this.K, T = this.T, u = doan(T, K.nin.t0, K.nin.im), im = T >= K.nin.im, chop = pha(K.nin.im, K.nin.t1, .45);
    p.phong = u; p.xanh = tep ? u * .5 : u; p.so = im ? .2 : .55 * u; p.ny = 0; p.nham = im && T > chop && T < chop + .08 ? 1 : 0;
    p.sx = 1 + .07 * u; p.sy = 1 + .05 * u; if (!im && !this.giam) { p.dx = Math.sin(this.t * 71) * .022 * u; p.q = Math.sin(this.t * 53) * .018 * u; }
    if (T > K.no.t0) { const e = T - K.no.t0; p.phong = 0; p.mo = 1; p.xanh = .25; p.so = .3; p.nham = 0; p.sx = 1 + .2 * tat(e, .07); p.sy = 1 - .16 * tat(e, .07); }
  }

  // ---------- một khung hình ----------
  khung(dt, t) {
    const { K, s } = this, c = s.c; if (s.W !== this.W0 || s.H !== this.H0 || s.V !== this.V0) this.xep(); if (!this.chup) this.chupNen(t);
    this.T += dt; this.t = t; this.phatTieng();
    const T = Math.min(this.T, K.het), no = T - K.no.to, g = this.may(T);
    this.chupDan(T); c.save(); c.imageSmoothingQuality = 'medium';
    if (no >= 0 && !this.giam) { const z = 1 + this.B.rung * (K.lon ? .008 : .0045) * tat(no, .1); c.translate(s.W / 2, s.H / 2); c.scale(z, z); c.translate(-s.W / 2, -s.H / 2); }   // cả khung hình nảy một cú
    if (no < BUNG_RA) this.veTrong(c, g, no >= 0 && no < .06 && K.bac > 1 && !this.giam); else this.veNenDay(c, g);
    this.veToi(c, g, T);
    if (no >= 0) this.veNo(c, T, no); else { if (K.lon && T >= K.no.t0) this.veOTiHon(c, T - K.no.t0); this.veCong(c, g, T); }
    this.veDau(c, T); this.veSo(c, T);
    c.restore();
    return this.T >= K.het;
  }
  // chụp cái dạ dày một lần làm phông: phóng ảnh chụp thì nhẹ hơn vẽ lại cả sân khấu ở mỗi khung lao vào
  chupNen(t) {
    const s = this.s, c = s.c; c.save(); s.veChinh(t); c.restore();
    const a = this.chup = document.createElement('canvas'); a.width = c.canvas.width; a.height = c.canvas.height; a.getContext('2d').drawImage(c.canvas, 0, 0);
  }
  veNenDay(c, g) {
    const s = this.s, z = g.S / this.goc0.S; c.save();
    if (z < 1.02 && this.T > this.K.no.to) s.veChinh(this.t);   // đã lùi hẳn: để sân khấu sống lại, mấy con nằm ngoài còn kịp giật mình
    else { c.translate(g.x - this.goc0.x * z, g.y - this.goc0.y * z); c.scale(z, z); c.drawImage(this.chup, 0, 0, s.W, s.H); }
    c.restore();
  }
  // Vẽ từ "căn phòng" đang đứng trở vào: con sâu nhất mà ô cửa bụng đã trùm kín màn hình. Mọi thứ ngoài nó không ai thấy nên khỏi vẽ.
  // chop: đúng lúc nổ thì phông biến thành tờ giấy trắng tinh trong vài khung, đang tối om mà bật sáng nên thấy tiếng ợ to hơn hẳn
  veTrong(c, g, chop) {
    const { W, H } = this.s, d = this.K.duong;
    for (let j = this.D - 1; j >= 0; j--) {
      const n = d[j].n, b = bungCua(n.sp), q = this.G[j], S = g.S * q.s, x = g.x + g.S * q.x, y = g.y + g.S * q.y, X = x + b.x * S, Y = y + b.y * S;
      if (Math.hypot(Math.max(X, W - X), Math.max(Y, H - Y)) > b.r * S * .95) continue;
      c.save(); c.translate(x, y); c.scale(S, S); datCo(c); bung(c, b.x, b.y, b.r);
      this.veRuot(c, j, S, x, y);
      datCo(c); bungTruoc(c, b.x, b.y, b.r); c.restore(); return;
    }
    if (chop) { c.fillStyle = this.K.lon ? '#c4412a' : GIAY; c.fillRect(-40, -40, W + 80, H + 80); } else this.veNenDay(c, g);
    c.save(); c.translate(g.x, g.y); c.scale(g.S, g.S); this.veNut(c, 0, g.S); c.restore();
  }
  // mọi con trong bụng con thứ j của đường lùi. Có (x,y) là chỗ đứng trên màn hình thì bỏ qua con nào nằm ngoài khung.
  veRuot(c, j, S, x, y) {
    const { duong } = this.K, n = duong[j].n, { W, H } = this.s, trong = duong[j + 1];
    for (let i = 0; i < n.kids.length; i++) {
      const k = n.kids[i], { x: vx, y: vy, s: vs } = viTriCon(n, i, this.v);
      if (x !== undefined) { const r = tronCua(k.sp).r * vs * S * 1.4, kx = x + vx * S, ky = y + vy * S; if (kx < -r || ky < -r || kx > W + r || ky > H + r) continue; }
      c.save(); c.translate(vx, vy); c.scale(vs, vs);
      if (trong && trong.i === i) this.veTrenDuong(c, j + 1, S * vs); else veTo(c, k, S * vs, this.cx, j + 1, n);
      c.restore();
    }
  }
  // con thứ j trên đường lùi: đang tới lượt diễn hoặc đang quá to thì vẽ nét thật, còn lại dán ảnh
  veTrenDuong(c, j, S) {
    const a = this.anh[j], l = this.K.lop[this.D - 1 - j], dien = l && this.T > l.t0 && this.T < l.t1 + .12;
    if (a && !dien && S <= a.S * 1.05) c.drawImage(a.cv, a.x, a.y, a.w, a.h); else this.veNut(c, j, S);
  }
  veNut(c, j, S, p = this.tuThe(this.K.duong[j].n)) {
    const n = this.K.duong[j].n, b = bungCua(n.sp); c.save(); c.translate(p.dx, p.dy); if (p.q) c.rotate(p.q); c.scale(p.sx, p.sy); veCon(c, n.sp, p);
    if (n.kids.length) { datCo(c); if (!BUNG[n.sp]) bung(c, b.x, b.y, b.r); c.save(); c.beginPath(); c.arc(b.x, b.y, b.r * .985, 0, TAU); c.clip(); this.veRuot(c, j, S); c.restore(); datCo(c); if (!BUNG[n.sp]) bungTruoc(c, b.x, b.y, b.r); }
    veTruoc(c, n.sp, p); c.restore();
  }

  // ---------- chụp sẵn: vẽ con vật là phần tốn nhất, mà con đã qua lượt thì chỉ còn nhỏ dần đi ----------
  // Mỗi khung chụp một con, từ trong ra ngoài (ảnh con ngoài dán lại ảnh con trong), xong trước khi máy quay tới nơi. Chưa kịp chụp thì cứ vẽ nét thật.
  chupDan(T) {
    const { K } = this; if (this.canChup > 0) this.chupCon(this.canChup--);
    if (T < K.nin.t0) return;
    if (!this.daHoang) { this.daHoang = true; if (this.anh[1]) this.chupCon(1, .8); }   // sắp nổ: con nằm sát ngoài cùng cũng hoảng
    if (!this.bay) this.dungBay(); for (let i = Math.ceil(this.toc) * (this.bay.length > 8 ? 2 : 1); i > 0; i--) { const d = this.bay.find(x => !x.anh); if (d) d.anh = this.chupLe(d); }   // phải xong trước cú nổ
  }
  toAnh(sp, S, ve) { // S = px cho một bán kính thân
    const k = KHUNG[sp] || { l: -1.15, t: -1.3, r: 1.15, b: 1.1 }, le = .2, z = S * this.net, w = k.r - k.l + 2 * le, h = k.b - k.t + 2 * le, cv = document.createElement('canvas'), x = k.l - le, y = k.t - le;
    cv.width = Math.ceil(w * z); cv.height = Math.ceil(h * z); const c = cv.getContext('2d'); c.imageSmoothingQuality = 'medium'; c.setTransform(z, 0, 0, z, -x * z, -y * z); ve(c); return { cv, x, y, w, h, S };
  }
  chupCon(j, so = 0) { // con thứ j kèm cả ruột gan bên trong, ở cỡ gần vừa khung
    const n = this.K.duong[j].n, S = .85 * this.b.R / tronCua(n.sp).r, p = this.tuThe(n); p.dx = p.dy = p.q = p.nham = p.mo = p.phong = 0; p.sx = p.sy = 1; p.so = so; this.anh[j] = this.toAnh(n.sp, S, c => this.veNut(c, j, S, p));
  }
  chupLe(d) { const p = { t: this.t, nx: 0, ny: .3, so: d.tep ? 0 : 1, mo: d.tep ? 0 : .8, chin: d.n.chin || 0, vang: 0 }; return this.toAnh(d.n.sp, Math.max(d.S, this.b.k * .14), c => { veCon(c, d.n.sp, p); veTruoc(c, d.n.sp, p); }); }   // một con riêng lẻ, bụng rỗng, để quay tít trên không

  // ---------- bóng tối ----------
  veToi(c, g, T) {
    const { K, D } = this, { W, H } = this.s, { F, R } = this.b, xa = Math.hypot(W, H) * .62; let sang, mem;
    if (T >= K.no.to) return;
    if (this.giam) { vongMuc(c, W, H, F.x, F.y, R * 1.9, R * .6, 0, .8); return; }
    if (T < K.vao[1]) { const u = doan(T, K.vao[1] * .15, K.vao[1]); sang = pha(xa * 1.5, 0, ra(u)); mem = pha(xa * .5, 4, u); }
    else if (T < K.loi[1]) { const u = doan(T, pha(K.loi[0], K.loi[1], .35), K.loi[1]); sang = R * 1.25 * ra(u); mem = 4 + R * .45 * u; }
    else {
      const u = 1 - this.muc(T) / D, e = em(doan(T, K.nin.t0, K.nin.im));
      sang = pha(pha(R * 1.25, R * 2.15, Math.pow(u, 1.25)), R * 1.75, e); mem = pha(pha(R * .45, R * .8, u), R * .55, e);   // ra tới ngoài cùng vẫn giữ một vành tối: mắt dồn vào bụng, phông phóng to bị nhoè cũng khuất đi
    }
    vongMuc(c, W, H, F.x, F.y, sang, mem, Math.log(g.S));
    const loi = K.duong[D].n;                                 // trong bóng tối đặc chỉ còn đôi mắt của Tép
    if (T < K.loi[1] && T > K.vao[1] * .8 && sang < R * .95 && loi.sp === 'tep') {
      const q = this.G[D], S = g.S * q.s, p = this.tuThe(loi), t = tronCua('tep'); p.nham = doan(T, K.loi[0], K.loi[1]) < .18 ? 1 : 0;
      c.save(); c.translate(g.x + g.S * q.x, g.y + g.S * q.y); c.scale(S, S); c.beginPath(); c.rect(t.x - 2, t.y - 2, 4, 4); c.arc(t.x, t.y, Math.max(.01, (sang - mem) / S), 0, TAU, true); c.clip();
      chiMat(() => veCon(c, 'tep', p)); c.restore();
    }
  }

  // ---------- cộng: số bay từ từng con vào con số chính, lý do nằm cạnh con đó ----------
  choCon(g, k, i, giuaBung) { // tâm con thứ i trong bụng con thứ k của đường lùi trên màn hình; i<0 là chính nó (trên đầu, hoặc giữa bụng)
    const d = this.K.duong[k], q = this.G[k], S = g.S * q.s, p = this.p; let x = 0, y = giuaBung ? .2 : -.75, r = .5;
    if (i >= 0) { const v = viTriCon(d.n, i, this.v), t = tronCua(d.n.kids[i].sp); x = v.x + t.x * v.s; y = v.y + t.y * v.s; r = t.r * v.s; }
    p.x = g.x + g.S * q.x + x * S; p.y = g.y + g.S * q.y + y * S; p.r = r * S; return p;
  }
  veCong(c, g, T) {
    const { K, b } = this;
    for (const x of K.bay) if (T >= x.t0 - .02 && T < x.t1) {
      const u = doan(T, x.t0, x.t1), e = em(u), p = this.choCon(g, x.k, x.i, x.bung);
      soKhac(c, x.chu, pha(p.x, b.so.x, e), pha(p.y, b.so.y, e) - Math.sin(u * Math.PI) * b.k * .06, (x.lon ? 1.2 : 1) * b.k * .105 * (1 - .25 * e), { mau: x.lon ? '#f3d06a' : GIAY });
    }
    for (const x of K.giay) {
      const t1 = x.t1 ?? K.loi[1] + .1; if (T < x.t0 || T >= t1) continue;
      const p = this.choCon(g, x.k, x.i), a = daiGiay(x.chu, b.giay.px * .86), w = a.w / 2 + 4;
      dong(c, a, kep(p.x, w, this.s.W - w), p.y - Math.min(p.r, b.R * .6) - a.h * (.5 + .78 * (x.chong || 0)), nay(doan(T, x.t0, x.t0 + .1)) * (1 - vao(doan(T, t1 - .07, t1))), -.05);
    }
  }

  // ---------- con dấu: rơi cộp, đứng một nhịp, rồi về xếp hàng ở dưới như tờ hoá đơn ----------
  veDau(c, T) {
    const { K, b } = this, n = K.dau.length, H = b.hang, buoc = Math.min(H.px * 1.18, H.rong / n), nho = Math.min(H.px, buoc * .94), het = vao(doan(T, K.no.to, K.no.to + .22));
    if (het >= 1) return;
    for (let i = 0; i < n; i++) {
      const d = K.dau[i], e = T - d.t; if (e < -.075) break;
      const sau = i + 1 < n ? K.dau[i + 1].t - d.t : Math.max(.2, K.nin.im - d.t), giu = Math.min(sau - .1, .34) * .7, ve = em(doan(e, giu, giu + .15));
      const px = b.dau.px * Math.min(1.22, .8 + .07 * d.nhan), a = conDau(d.chu, 120, d.tronTria ? 'tron' : 'vuong'), q0 = (bam(i + 3) - .5) * .3 - .06;
      if (e < 0) { const u = 1 + e / .075; dong(c, a, b.dau.x, b.dau.y - (1 - u) * b.k * .12, px / 120 * pha(2.7, 1, u * u), q0 - (1 - u) * .5); continue; }
      if (ve < 1) this.veLyDo(c, d, e, giu);
      const nen = tat(e, .05), hx = H.x + (i - (n - 1) / 2) * buoc;
      dong(c, a, pha(b.dau.x, hx, ve), pha(b.dau.y, H.y, ve) - Math.sin(ve * Math.PI) * b.k * .05 + het * b.k * .5, pha(px, nho, ve) / 120, q0 * (1 - ve * .6) + het * (bam(i) - .5) * 3, 1 + .16 * nen, 1 - .13 * nen);
      if (e < .16) vongChan(c, b.dau.x, b.dau.y, px * (.6 + e * 3.4), b.k * .018 * (1 - e / .16), undefined, i);
    }
  }
  veLyDo(c, d, e, giu) {
    const b = this.b, n = d.ly.length, px = b.giay.px * (n > 3 ? .86 : 1);
    for (let i = 0; i < n; i++) {
      const z = nay(doan(e, .01 + i * .035, .1 + i * .035)) * (1 - vao(doan(e, giu + .02, giu + .12))); if (e < .01 + i * .035 || z <= .02) continue;
      dong(c, daiGiay(d.ly[i], px, true), b.giay.x + (i % 2 ? 1 : -1) * px * .35, b.giay.y + (i - (n - 1) / 2) * px * 1.62, z, i % 2 ? .035 : -.045);
    }
  }

  // ---------- con số ----------
  veSo(c, T) {
    const { K, b } = this; if (T < K.so[0].t) return;
    let i = 0; while (i + 1 < K.so.length && K.so[i + 1].t <= T) i++;
    const txt = soVN(soTai(K, T)), nhay = K.so[i].manh * tat(T - K.so[i].t, .09), no = T - K.no.to, tan = vao(doan(T, K.het - .2, K.het));
    let { x, y } = b.so, px = b.so.px * pha(.66, 1, 1 - this.muc(T) / this.D) * (1 + .3 * nhay);
    if (T < K.loi[1] + .2) { const u = em(doan(T, K.loi[1] - .02, K.loi[1] + .2)), { F, R } = b; x = pha(F.x + R * .62, x, u); y = pha(F.y - R * .82, y, u); }   // con số sinh ra ngay cạnh mồm Tép
    if (no > 0) { px *= (1 + .22 * nay(doan(no, 0, .14))) * (1 - .75 * tan); y = pha(y, this.V.y - 10, tan); }                                        // ợ xong thì bay lên nhập vào thanh sức ợ
    const rong = rongSo(txt, px); if (rong > b.so.rong) px *= b.so.rong / rong;
    soKhac(c, txt, x, y, px, { nhay });
    if (no <= .1) return;
    const y1 = y + px * .5, dai = K.het - K.no.to, { su } = this, du = su.tong >= su.dich, q = b.k * (b.dung ? .33 : .26);
    if (K.D >= 3) { const a = daiGiay(`${su.to.lop} LỚP BỤNG`, b.giay.px); dong(c, a, x - (du ? q * .5 : 0), y1 + a.h * .62, nay(doan(no, .1, .24)) * (1 - tan), -.03); }
    const e = no - dai * .42; if (e < -.08) return;           // chốt hạ: đủ thì đóng dấu, chưa đủ thì nói thẳng còn thiếu bao nhiêu
    if (du) { const u = kep(1 + e / .08); dong(c, conDau('THOÁT!', 150, 'tron'), x + (K.D >= 3 ? q * .62 : 0), y1 + q * .58, q / 150 * pha(2.4, 1, u * u) * (1 - tan), .16 - (1 - u) * .5 + tan, 1 + .14 * tat(e, .05), 1 - .12 * tat(e, .05)); }
    else if (e > 0) { const a = daiGiay(`Còn thiếu ${soVN(su.dich - su.tong)}`, b.giay.px * .92); dong(c, a, x, y1 + a.h * (K.D >= 3 ? 1.62 : .66), nay(doan(e, 0, .12)) * (1 - tan), .025); }
  }

  // ---------- tiếng ợ ----------
  // Chữ Ợ xếp thành dòng chéo lên, chữ sau to hơn chữ trước. Màn dọc chật bề ngang nên chuỗi dài thì bẻ làm hai dòng.
  xepChu() {
    const { dung, F, R, k } = this.b, { V } = this, n = this.B.chu, LON = dung ? 1.24 : 1.17, ds = this.chu = [];
    const dong = !dung || n <= 3 ? [n] : [n >> 1, n - (n >> 1)], cuoi = n > 1 ? 1 : 0;   // cái ợ bé tí thì không đáng một dấu chấm than
    dong.forEach((m, d) => {
      const het = d === dong.length - 1, co = i => Math.pow(LON, i); let rong = 0; for (let i = 0; i < m; i++) rong += 2.14 * co(i); if (het && cuoi) rong += .95 * co(m);
      const x0 = dung ? V.x + V.w * .03 : F.x + R * (n > 3 ? -.55 : .45), x1 = V.x + V.w * .97, r = Math.min((x1 - x0) * (dong.length > 1 && !het ? .72 : 1) / rong, k * this.B.co * 1.12 / co(m - 1)), y = dung ? F.y + R * (dong.length > 1 ? (d ? .52 : -.72) : -.06) : V.y + V.h * .62;
      let x = dung ? (dong.length > 1 && !het ? x0 + R * .1 : (x0 + x1 - rong * r) / 2) : x0;
      for (let i = 0; i < m; i++) { const q = r * co(i); ds.push({ x: x + 1.07 * q, y: y - (x + q - (x0 + x1) / 2) * .1 + Math.sin(ds.length * 2.3) * q * .13, r: q, q: -.1 + Math.sin(ds.length * 2.1 + 1) * .13 }); x += 2.14 * q; }
      if (het && cuoi) { const q = r * co(m); ds.push({ x: x + .5 * q, y: y - (x - (x0 + x1) / 2) * .1 - q * .1, r: q * .98, q: .1, than: true }); }
    });
  }
  veNo(c, T, no) {
    const { K, s, B, giam, t } = this, { W, H } = s, { k } = this.b, g = this.gNin, dai = K.het - K.no.to, tan = vao(doan(T, K.het - .2, K.het)), xa = Math.hypot(W, H);
    const net = K.lon ? GIAY : undefined, mg = MIENG[this.goc.sp] || { x: 0, y: -.6 }, mx = K.lon ? W / 2 : g.S * mg.x + g.x, my = K.lon ? H * .98 : g.S * mg.y + g.y;   // lộn ruột: tiếng ợ trào lên từ mép dưới, tức là từ bụng người chơi
    if (!giam && B.tia && no < dai * .72) tiaNet(c, mx, my, k * pha(.2, .75, ra(doan(no, 0, dai * .6))), xa, B.tia, t, { mau: net, day: 1 - .8 * doan(no, dai * .2, dai * .72) });
    if (!giam) for (let i = 0; i < 3; i++) { const u = doan(no, i * .07, .4 + i * .09); if (u > 0 && u < 1) vongChan(c, mx, my, pha(k * .1, xa * .6, ra(u)), k * .03 * (1 - u), net, i); }
    this.veBay(c, no, dai, false);
    for (let i = 0; i < B.hoi; i++) { // hơi phụt ra từ mồm
      const u = (no - .02 - i * .022) / (.45 + bam(i) * .3); if (u <= 0 || u >= 1) continue;
      const a = -Math.PI / 2 + (bam(i + 5) - .5) * 2.7, d = ra(u) * k * (.25 + .5 * bam(i + 8));
      damHoi(c, mx + Math.cos(a) * d, my + Math.sin(a) * d - u * k * .1, k * (.035 + .06 * bam(i + 2)) * Math.sin(Math.PI * Math.min(1, u * 1.25 + .12)), i, { q: bam(i) - .5 + u });
    }
    // chữ Ợ: chữ nhỏ ra trước, chữ sau to hơn, dập xuống theo nhịp; tiếng ợ thật to đến đâu thì chữ rung đến đó
    if (!this.chu) this.xepChu();
    const n = this.chu.length, buoc = Math.min(.085, dai * .42 / n), am = Math.max(s.am.mucTai ? s.am.mucTai('o_' + K.bac, no) || 0 : 0, tat(no, dai * .4) * .8), rg = giam ? 0 : am * k * .012;
    for (let i = 0; i < n; i++) {
      const e = no - .015 - i * buoc; if (e <= 0) break;
      const p = this.chu[i], u = doan(e, 0, .1), z = p.r * (giam ? 1 : pha(.2, 1, nay(u))) * (1 - tan), d = tat(e - .1, .06);
      const x = pha(mx, p.x, ra(u)) + Math.sin(t * 83 + i * 2) * rg, y = pha(my, p.y, ra(u)) + Math.cos(t * 71 + i) * rg - tan * k * .2;
      if (p.than) chamThan(c, x, y, z, { q: p.q + tan, vien: net }); else chuO(c, x, y, z, { vien: net, q: p.q + tan * (i % 2 ? 1.2 : -1.2), sx: 1 + .1 * d, sy: 1 - .08 * d, ha: .75 + .25 * Math.sin(t * 24 + i) });
    }
    this.veBay(c, no, dai, true);
  }
  // cả bầy bung khỏi bụng nhau, quay tít vọt lên cổ họng: Tép ra đầu tiên như cái nút chai, con ngoài cùng ra sau chót
  dungBay() {
    const g = this.gNin, ds = this.bay = [];
    const di = (n, S, x, y, sau) => { ds.push({ n: { ...n, kids: [] }, S, x, y, sau, tep: n.sp === 'tep' }); n.kids.forEach((k, i) => { const v = viTriCon(n, i, {}); di(k, S * v.s, x + S * v.x, y + S * v.y, sau + 1); }); };
    di(this.goc, g.S, g.x, g.y, 0); [...ds].sort((a, b) => b.tep - a.tep || b.sau - a.sau).forEach((d, i) => { d.thu = i; });
  }
  veBay(c, no, dai, daDi) { // daDi: con đang bay nằm trên chữ Ợ, con chưa kịp bay nằm dưới
    if (no < BUNG_RA) return; if (!this.bay) this.dungBay();
    const { s, giam } = this, { k, F, R } = this.b, h = s.hong || { x: this.V.x + this.V.w / 2, y: this.V.y }, lech = Math.min(.035, dai * .3 / this.bay.length), bay = Math.min(.6, dai * .6);
    for (const d of this.bay) {
      const u = kep((no - BUNG_RA - d.thu * lech) / bay); if (u >= 1 || (u > 0) !== daDi) continue;
      // bung ra khỏi bụng rồi leo theo hình lò xo quanh trục đi lên cổ họng; phía gần thì to, phía xa thì nhỏ
      const bung = em(Math.min(1, u / .26)), leo = vao(kep((u - .1) / .9)) * .6 + kep((u - .1) / .9) * .4, goc = d.thu * 2.4 + u * TAU * 1.6, ban = giam ? 0 : k * .3 * Math.sin(Math.PI * Math.min(1, u * .92 + .08));
      const tx = pha(F.x, h.x, leo), ty = pha(F.y - R * .1, h.y - k * .05, leo), co = k * (d.tep ? .1 : .068 + .006 * (d.n.co || 1)) * (1 + .3 * Math.sin(goc)) * (1 - .55 * leo);
      const x = pha(d.x, tx + Math.cos(goc) * ban, bung), y = pha(d.y, ty + Math.sin(goc) * ban * .34, bung), z = pha(d.S, co, bung), a = d.anh || (d.anh = this.chupLe(d));
      c.save(); c.translate(x, y); if (!giam) c.rotate((d.thu % 2 ? -1 : 1) * TAU * (1.2 + bam(d.thu)) * u); c.scale(z, z); c.drawImage(a.cv, a.x, a.y, a.w, a.h); c.restore();
    }
  }
  // màn lộn ruột: Tép chỉ ợ được một tiếng bé xíu; nửa giây sau cả màn hình mới rung
  veOTiHon(c, e) { const { F, R, k } = this.b, u = doan(e, 0, .1), z = nay(u) * (1 - vao(doan(e, .3, .4))); if (z > .02) chuO(c, F.x + R * .55, F.y - R * (.75 + .25 * u), k * .035 * z, { q: .15 }); }

  // ---------- tiếng và mốc ----------
  phatTieng() {
    const { K, s, b, T } = this;
    while (this.iTieng < K.tieng.length && K.tieng[this.iTieng][0] <= T) { const [, ten, o] = K.tieng[this.iTieng++]; s.am.phat(ten, o); if (ten === 'o_vao') s.am.chum(true); }
    while (this.iDau < K.dau.length && K.dau[this.iDau].t <= T) {
      const d = K.dau[this.iDau++]; if (T < K.nin.t0) s.am.chum(true);
      if (s.hu) { s.hu.hat('muc', b.dau.x, b.dau.y, 5 + Math.min(9, d.nhan * 2), { v: b.k * .9 }); s.hu.rung(Math.min(9, 2 + d.nhan * .9), 130); }
      s.bus.phat('giay', { ten: 'o_lop', lop: this.D - d.k, nhan: d.nhan });
    }
    if (!this.daNin && T >= K.nin.t0) { this.daNin = true; s.bus.phat('giay', { ten: 'o_nin' }); }
    if (!this.daNo && T >= K.no.to) {
      this.daNo = true; s.am.chum(false); this.bao(Math.round(Math.min(900, (K.het - K.no.to) * 750 / this.toc)));
      s.bus.phat('giay', { ten: 'o_no', bac: K.bac, diem: K.diem }); if (s.hu) s.hu.rung(this.B.rung, 240 + K.bac * 110);
    }
  }
}
