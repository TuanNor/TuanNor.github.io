// SÂN KHẤU: cái bụng đang chơi. Giữ vòng vẽ, bản đang nhìn thấy, và cổng cho giao diện (hợp đồng §4).
// Hai trạng thái song song: `m` là luật (đã xong ngay khi bấm), `nhin` là thứ mắt đang thấy (đi sau vài trăm mili giây).
// dien() dắt `nhin` đuổi theo `m` từng sự kiện một; dongBo() chốt cho hai bên khớp hẳn, lúc nào gọi cũng an toàn.
import * as VE from './ve/index.js';
import { LOAI } from '../data/loai.js';
import { tinhTo, coTep, sucChua } from '../core/luat.js';
import { veTo, viTriCon, banKinh, chanCua, dinhCua, bungCua, datDoNet, xoaKhoAnh, khungMoi, soAnh } from './to.js';
import { chiaVung, chinhCo, choGan, NHAN } from './bocuc.js';
import { Duoi, datDoNetDuoi } from './duoi.js';
import { HieuUng, datDpr, xoaKhoChu } from './hieuung.js';
import { Vai, buocTrong } from './vai.js';
import { dan, dauCo, dauNhan, nhanHoi, anhThe, datDoNetNhan, xoaKhoNhan, soGon } from './nhan.js';
import { dem, vongMoi, nepKhep, lua, cocNuoc, songQuet, luoiEch, banTay, bongKhac, phaoBoi } from './dungcanh.js';
import { DIEN } from './dien.js';
import { Tay } from './tay.js';

const { C } = VE, MIENG0 = { x: 0, y: -.7, r: .25 };
const kep = (x, a, b) => x < a ? a : x > b ? b : x;
const chep = n => ({ ...n, kids: n.kids.map(chep) });
const kyCay = n => { let h = n.uid * 8 + n.co + (n.chin ? 977 : 0); for (const k of n.kids) h = (h * 31 + kyCay(k)) | 0; return h; };        // chữ ký của một tổ: đổi là phải khắc lại ngay
const timCay = (n, uid) => { if (n.uid === uid) return n; for (const k of n.kids) { const r = timCay(k, uid); if (r) return r; } return null; };
const IM = { phat() { return 0; }, lap() {}, nhac() {}, lopNhac() {}, chum() {}, mo() {}, amLuong() {} };
const CX_TINH = {};                                          // tổ vẽ đứng yên, không cần tư thế
const LE = 14;                                               // nền vẽ dư mỗi bên, để rung màn hình không hở mép

export class SanKhau {
  constructor({ canvas, bus, am, caidat }) {
    this.canvas = canvas; this.c = canvas.getContext('2d', { alpha: false }); this.bus = bus || { phat() {}, nghe() {} }; this.am = am || IM; this.caidat = caidat || {};
    this.hu = new HieuUng(); this.vai = new Map(); this.duoi = [new Duoi(0), new Duoi(1), new Duoi(2)];
    this.nhin = { cho: [], khep: 0, lua: -1, nuoc: 0 }; this.m = null; this.vc = null; this.bc = null; this.V = null; this.W = this.H = 0;
    this.t = 0; this.truoc = 0; this.dung = false; this.canh = null; this.toc = 1; this._tua = false; this.luotCuoi = -99;
    this.viec = []; this.dangBay = []; this.choDien = 0; this.hang = Promise.resolve(); this.soLanDien = 0; this.chuaDien = 0;
    this.kin = new Float32Array(16); this.nuoc = 0; this.luaO = -1; this.luaD = 0; this.luaCao = 0; this.hongRung = 0; this.daRung = 0; this.luoi = null; this.song = null;
    this.oGiau = -1; this.dangO = false; this.chi = null; this.phong = 1; this.kyDan = 0; this.sap = null; this.chuCanh = null; this.nguon = null; this.roiTuTay = null; this.laLan1 = false; this.loc = null; this.uidGia = -20; this._xem = null; this._dangXem = false; this.biet = new Set();
    this.ttNen = { nuoc: 0, khep: 0, lua: 0, rung: 0, hongRung: 0, bc: null }; this.rNen = { x: -LE, y: -LE, w: 100, h: 100 };
    const s = this; this.cx = { khongCat: true, tuThe(n, sau, cha, vt) { const v = s.layVai(n), p = v.tuThe(s.t, sau === 0, vt); for (const k of n.kids) { const w = s.vai.get(k.uid); if (w && w.roi > 0) p.cat = true; } return p; }, sauCon: (c, n, px, sau) => { if (sau && n.kids.length && px > 24) s.dauTrong(c, n, px); } };
    this.cxAnh = { ...this.cx, tuThe(n, sau, cha, vt) { const p = s.cx.tuThe(n, sau, cha, vt); if (!sau) { p.dx = p.dy = p.q = 0; p.sx = p.sy = 1; } return p; } };
    this.do = { ve: 0, dem: 0, tb: 0, max: 0 };                // đo thời gian vẽ
    this.heNet = 1; this.lau = 16; this.cham = 0;             // máy yếu thì tự hạ độ nét canvas (tối đa hai nấc) để giữ mượt tay
    this.giamMay = globalThis.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    this.tay = new Tay(this); this.napCanh();
    if (globalThis.ResizeObserver) new ResizeObserver(() => this.doCo()).observe(canvas); else addEventListener('resize', () => this.doCo());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.tay.huy(); this.truoc = 0; }); addEventListener('blur', () => this.tay.huy());
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('20px Lalezar', 'Ợ0×'), document.fonts.load('16px Itim', 'ơ')]).then(() => { xoaKhoChu(); xoaKhoNhan(); }).catch(() => {});
    this.doCo(); this._khung = n => { this.raf = requestAnimationFrame(this._khung); this.khungHinh(n); }; this.raf = requestAnimationFrame(this._khung);
  }
  // Hai cảnh lớn do Đạo diễn viết. Nạp riêng để file ấy hỏng thì vẫn chơi được với bản diễn đơn giản.
  napCanh() { const nap = f => import(f).catch(e => { console.warn('[sân khấu] chưa có ' + f, e.message); return {}; }); this.napO = nap('./tiengo.js'); this.napPhim = nap('./phim.js'); }

  // ---------- cỡ màn ----------
  vung(v) { this.V = v ? { x: v.x, y: v.y, w: v.w, h: v.h } : null; this.doCo(true); }
  doCo(ep) {
    const cv = this.canvas, W = cv.clientWidth || cv.width || 390, H = cv.clientHeight || cv.height || 844, dpr = Math.max(1, Math.min(globalThis.devicePixelRatio || 1, 2) * this.heNet);
    if (!ep && W === this.W && H === this.H && dpr === this.dpr) return; this.W = W; this.H = H; this.dpr = dpr;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    datDoNet(dpr); datDpr(dpr); datDoNetDuoi(dpr); datDoNetNhan(dpr); this.hu.W = W; this.rNen.w = W + 2 * LE; this.rNen.h = H + 2 * LE; this.tay && (this.tay.khung = null); this.xepLai();
  }
  xepLai() {
    if (!this.m) return; const V = this.V || { x: 0, y: 0, w: this.W, h: this.H }, co = this.coDuoi;
    this.bc = chiaVung(V, this.m.cho.length, this.m.luat, co); this.ttNen.bc = this.bc; this.u = kep(this.bc.R / 62, .86, 1.3);
    this.coc = this.choTrongLe(); this.duoi.forEach((d, i) => { const p = this.bc.duoi[i]; d.neo(p.x, p.y, p.dai || 40); }); for (const n of this.nhin.cho) if (n) this.layVai(n).coCho = false;
  }
  choTrongLe() { const V = this.bc.V, h = Math.min(78, this.bc.cao * .52); return { x: V.x + 13, y: V.y + 8 + h / 2, h }; }                  // cọc đo nước dựng sát mép trái dải họng, trên tầm thẻ đuôi: chỗ duy nhất không con nào đứng
  get hong() { return this.bc.hong; }
  get giam() { return this.giamMay.matches || !!this.caidat.giamRung; }
  get nhanhLen() { return this._tua || !!this.caidat.boHet; }
  get nhip() { return this._tua ? .3 : this.giamMay.matches ? .5 : this.caidat.nhanh === 2 ? .55 : this.caidat.nhanh === 1 ? .78 : 1; }
  get dangDien() { return this.choDien > 0; }
  get dangGiu() { return this.tay.ban; }

  // ---------- vào màn, khớp hình ----------
  vaoMan(m, vc) {
    this.tay.huy(); this.m = m; this.vc = vc || { id: m.vc }; this.choDien = 0; this.hang = Promise.resolve(); this.viec.length = this.dangBay.length = 0; this.canh = null; this.toc = 1; this._tua = false;
    if (VE.datBangMau) VE.datBangMau(this.vc.id === 'ban' ? 'am' : 'duong'); if (this.bangCu !== C.than) { this.bangCu = C.than; xoaKhoAnh(); xoaKhoNhan(); xoaKhoChu(); }
    const mau = (VE.MAU_BUNG[this.vc.id] || ['#f1e4c8'])[0], s = parseInt(mau.slice(1), 16); this.nenToi = ((s >> 16) * .3 + (s >> 8 & 255) * .59 + (s & 255) * .11) < 112;
    this.vai.clear(); this.hu.xoa(); this.nhin = { cho: m.cho.map(() => null), khep: 0, lua: m.luat.lua ? m.lua : -1, nuoc: 0 }; this.kin.fill(0); this.nuoc = 0; this.luaO = this.nhin.lua; this.luaD = this.luaCao = 0; this.luoi = this.song = this.nguon = this.roiTuTay = null; this.oGiau = -1; this.dangO = false;
    this.coDuoi = m.duoi.length > 0 || m.luot > 0; for (const d of this.duoi) d.dat(null); this.doCo(true); this.chuaDien = 3;   // vài khung nữa không ai bảo diễn gì thì tự khớp
  }
  dongBo(m) {
    this.m = m; this.chuaDien = 0; if (this.bc && this.bc.cho.length !== m.cho.length) this.xepLai();
    this.dangBay = this.dangBay.filter(b => b.tren); this.nhin.cho = m.cho.map(n => n && chep(n)); this.nhin.khep = m.khep; this.nhin.lua = this.luaO = m.luat.lua ? m.lua : -1; this.nhin.nuoc = m.luat.trieu ? m.nuoc / m.luat.trieu : 0; this.luaD = 0; this.luoi = null; this.roiTuTay = null; this.nguon = null; this.sap = null;
    for (const n of this.nhin.cho) if (n) { const v = this.layVai(n); v.tru = 1; v.moD = v.daiD = v.qD = v.soD = v.phongD = v.mimD = 0; if (v.vuiD < 0) v.vuiD = 0; }
    this.khopDuoi(m.duoi); this.tinhLai(); this.donVai(); this.tay.kiemLai(); this.dangMoi = true;
    const t = m.cho.find(n => n && coTep(n)), l = t ? this.layVai(t).lop : 0; this.am.lopNhac(l >= 4 ? 2 : l >= 2 ? 1 : 0);
  }
  // như dongBo nhưng con nào vừa được nhả ra thì chui ra từ miệng mẹ nó
  khopDong(m) {
    const cu = new Map(); const ghi = (n, me) => { cu.set(n.uid, { me, p: this.viTriUid(n.uid) }); for (const k of n.kids) ghi(k, n.uid); }; for (const n of this.nhin.cho) if (n) ghi(n, 0);
    this.nhin.cho = m.cho.map(n => n && chep(n));
    for (const n of this.nhin.cho) if (n) { const c = cu.get(n.uid), v = this.layVai(n); v.tru = 1; if (!c || !c.me) continue; const g = [...cu.keys()].find(u => u === c.me), M = this.vai.get(g), p = c.p; if (!p) continue; if (M && M.coCho) { const q = VE.MIENG[M.sp] || MIENG0; p.x = M.x + q.x * M.px; p.y = M.y + q.y * M.px; M.mo = 1; M.hich(-9); } v.datCho(p.x, p.y, Math.max(6, p.px)); v.vy = -520; v.vq = 9; v.so = 1; v.hienNhan = 0; v.bs = 0; }
    this.tinhLai();
  }
  donVai() { const co = new Set(); const f = n => { co.add(n.uid); n.kids.forEach(f); }; for (const n of this.nhin.cho) if (n) f(n); for (const b of this.dangBay) f(b.n); if (this.tay.cam) f(this.tay.cam.n); for (const k of this.vai.keys()) if (!co.has(k)) this.vai.delete(k); }
  layVai(n) { let v = this.vai.get(n.uid); if (!v || v.sp !== n.sp) this.vai.set(n.uid, v = new Vai(n)); v.co = n.co; v.chin = n.chin ? 1 : 0; v.vang = n.vang ? 1 : 0; return v; }
  tinhLai() {
    const m = this.m, ghi = (c, v) => { v.nhan = c.nhan; v.khit = c.khit; v.cang = c.cang; for (const k of c.kids) { const w = this.vai.get(k.uid); if (w) ghi(k, w); } };
    for (const n of this.nhin.cho) if (n) { const v = this.layVai(n); (function tao(s, x) { for (const k of x.kids) { s.layVai(k); tao(s, k); } })(this, n); const r = tinhTo(m, n); v.diem = r.diem; v.lop = r.lop; v.tep = coTep(n); v.chua = sucChua(m, n); ghi(r.cay, v); }
  }
  khopDuoi(ds) { // đuôi nào còn thì để yên (hoặc trượt tới chỗ mới), đuôi mới thì thò xuống
    if (!this.coDuoi) return; const kh = d => d ? d.sp + '|' + d.cid + (d.vang ? 'v' : '') : '', cu = this.duoi.slice(), moi = [null, null, null], dung = new Set();
    for (let i = 0; i < 3; i++) if (ds[i] && cu[i].d && cu[i].raDich && kh(cu[i].d) === kh(ds[i])) { moi[i] = cu[i]; dung.add(cu[i]); }
    for (let i = 0; i < 3; i++) if (!moi[i] && ds[i]) { const j = cu.find(d => !dung.has(d) && d.d && d.raDich && kh(d.d) === kh(ds[i])); if (j) { moi[i] = j; dung.add(j); } }
    let tre = 0; for (let i = 0; i < 3; i++) { const giu = !!moi[i], d = moi[i] || (moi[i] = cu.find(x => !dung.has(x))); dung.add(d); const p = this.bc.duoi[i]; d.so = i; if (giu) { d.d = { ...ds[i] }; d.truot(p.x); } else { d.truot(p.x, true); d.dat(ds[i] ? { ...ds[i] } : null, .04 + tre); tre += .09; if (ds[i] && ds[i].vang) this.hen(260, () => { this.am.phat('duoi_vang'); this.hu.hat('sao', p.x, p.y + p.dai * .6, 12, { v: 190 }); }); } }
    this.duoi = moi;
  }
  daGap(sp) { return this.caidat.daGap ? !!this.caidat.daGap(sp) : this.biet.has(sp); }
  theCua(d) { // thẻ trên đuôi. Voi và Chuột chung một kiểu đuôi nên thẻ cũng không được mách: gặp Voi rồi thì ghi "Chuột?"
    if (this.m.luat.toi) return null; const sp = d.sp === 'voi' ? 'chuot' : d.sp; d.la = !this.daGap(d.sp) && !(d.sp === 'voi' && this.daGap('chuot')); if (d.la) return { la: true, vang: d.vang };
    const them = d.sp !== 'voi' && this.m.the && this.m.the[d.cid] ? this.m.the[d.cid].co || 0 : 0, doan = sp === 'chuot' && this.daGap('voi'); return { ten: LOAI[sp].ten + (doan ? '?' : ''), co: LOAI[sp].co + them, vang: d.vang };
  }
  // con sắp bung ra từ đuôi i, dựng tạm để cầm trên tay trước khi luật trả con thật
  conTuDuoi(i) {
    const d = this.duoi[i].d, tao = (sp, cid) => { const L = LOAI[sp], t = cid && this.m.the[cid] || {}; return { uid: this.uidGia--, sp, cid, co: L.co + (t.co || 0), hoi: L.hoi + (t.hoi || 0), chua: L.chua, kids: [], tuoi: 0 }; };
    if (d.sp === 'tl' && !d.dut) return tao('duoitl', 0); const n = tao(d.sp, d.cid); if (d.vang) n.vang = 1; for (let h = d.hang, me = n; h; h = h.trong) { const k = tao(h.sp, 0); me.kids.push(k); me = k; } if (d.sp === 'sau') n.kids.push(tao('soi', 0)); { const v = this.layVai(n), r = tinhTo(this.m, n); v.diem = v.soHien = r.diem; v.nhan = r.cay.nhan; v.khit = r.cay.khit; v.cang = r.cay.cang; v.chua = sucChua(this.m, n); } return n;
  }

  // ---------- diễn ----------
  dien(sk, m) {
    this.m = m; this.soLanDien++; this.chuaDien = 0; this.choDien++;
    const viec = this.hang.then(async () => {
      if (!this.caidat.boHet) for (let i = 0; i < sk.length; i++) { const f = DIEN[sk[i].t]; if (f) try { await f.call(DIEN, this, sk[i], sk, i, m); } catch (e) { console.error('[sân khấu] diễn ' + sk[i].t + ' hỏng:', e); } if (this.caidat.boHet) break; }
      if (--this.choDien <= 0) { this.choDien = 0; this.toc = 1; this._tua = false; this.dongBo(m); }
    });
    this.hang = viec.catch(e => console.error(e)); return this.hang;
  }
  async cheDoO(e) {
    this._tua = false; const { dienO } = await this.napO, chu = this.chuCanh = {};
    if (dienO) try { await dienO(this, e, this.m); this.boCanh(chu); return; } catch (x) { console.error('[sân khấu] cảnh ợ hỏng, diễn bản đơn giản:', x); this.boCanh(chu); }
    await this.oDonGian(e);
  }
  // Cảnh nào dọn cảnh nấy: cảnh cũ xong muộn mà xoá nhầm cảnh mới đang chiếu thì người chờ cảnh mới treo mãi
  boCanh(chu) { const k = this.canh; if (k && k.chu === chu) { this.canh = null; k.r(); } }
  async oDonGian(e) { // bản lùi: tổ phồng lên, số bay lên cổ họng
    const n = this.nhin.cho[e.o], h = this.hong; if (!n) return; const v = this.layVai(n); v.phongD = 1; v.vuiD = 1; this.am.phat('o_nin'); await this.chay(420, k => { v.nen = -.12 * k + Math.sin(k * 40) * .03; });
    const k = Math.min(5, 1 + Math.floor(Math.log10(Math.max(10, e.to.diem)))); this.am.phat('o_' + k); this.hu.rung(4 + k * 4, 500); this.hu.dung(70); this.hu.tia(v.x, v.y, { n: 16, r0: v.px, r1: v.px * 3, day: 9 }); this.hu.chu('Ợ!', v.x, v.y - v.px, { co: 60 + k * 14, mau: C.diep, vien: C.son, song: 1.1 }); this.hu.chu('+' + e.to.diem, h.x, this.bc.V.y + this.bc.cao, { co: 34, mau: C.hoe, song: 1.4 });
    this.phat('vong', { tu: e.tong - e.to.diem, den: e.tong, ms: 600 }); this.nhin.cho[e.o] = null; v.tru = 0; const x0 = v.x, y0 = v.y, p0 = v.px;
    await this.bay({ n, v, d: .6, tren: true, buoc: q => { const u = q * q; v.x = x0 + (h.x - x0) * u; v.y = y0 + (h.y - 20 - y0) * u; v.px = p0 * (1 - .6 * u); v.q = q * 5; } });
  }
  async phim(ten, du = {}) {
    if (this.caidat.boHet) return; this._tua = false; const { dienPhim } = await this.napPhim, chu = this.chuCanh = {};
    if (dienPhim) try { await dienPhim(this, ten, du); } catch (x) { console.error('[sân khấu] phim ' + ten + ' hỏng:', x); } else await this.vong((dt, t) => { VE.veNen(this.c, this.vc ? this.vc.id : 'caco', this.rNen, this.t, this.ttNen); return t > .9 || this.nhanhLen; });
    this.boCanh(chu); if (this.chuCanh === chu) this._tua = false;
  }
  vong(f) { if (this.canh) { const cu = this.canh; this.canh = null; cu.r(); } return new Promise(r => { this.canh = { f, r, t: 0, chu: this.chuCanh }; }); }

  // ---------- đồng hồ của cảnh: tua, tạm dừng, dừng hình đều ăn theo ----------
  cho(ms) { return this.caidat.boHet || ms <= 0 ? Promise.resolve() : new Promise(r => this.viec.push({ t: 0, d: ms / 1000, r, f: null })); }
  chay(ms, f) { if (this.caidat.boHet) { f(1); return Promise.resolve(); } return new Promise(r => this.viec.push({ t: 0, d: ms / 1000, r, f })); }
  hen(ms, f) { this.viec.push({ t: 0, d: ms / 1000, r: f, f: null }); }
  bay(b) { if (this.caidat.boHet) { b.buoc(1); return Promise.resolve(); } b.t = 0; b.buoc(0); return new Promise(r => { b.r = r; this.dangBay.push(b); }); }
  giuc() { this.toc = 3.2; }
  tua() { this._tua = true; this.toc = 3.2; }
  tamDung(b) { this.dung = !!b; this.truoc = 0; if (b) this.tay.huy(); }

  // ---------- hỏi vị trí ----------
  oCho(i) { const o = this.bc.cho[i]; return { x: o.x, y: o.y, r: o.r, san: o.san }; }
  viTriTo(i) { const n = this.nhin.cho[i], o = this.bc.cho[i]; if (!n) return { x: o.x, y: o.y, px: o.r * .6 }; const px = this.pxCua(n, this.layVai(n)); return { x: o.x, y: o.san - chanCua(n.sp) * px, px }; }
  pxCua(n, v) { return v.pxD || this.pxMuon(n, v) * this.phong; }
  // càng lồng nhiều lớp bụng càng tròn ra một chút: dễ nhìn bên trong hơn, mà cỡ thật thì đã có dấu mộc ghi
  pxMuon(n, v) { return banKinh(n.sp, n.co, this.bc.P) * (n.kids.length ? 1 + .035 * Math.min(4, v.lop || 1) * (1 - n.co / 13) : 1); }
  // Cỡ của cả đàn: đổi người (hoặc đổi màn hình) mới tính lại, rồi lò xo đưa từng con tới cỡ mới
  chinhDan() {
    const N = this.nhin.cho, bc = this.bc, sap = this.sap, u = this.u; let ky = bc.P * 64 | 0, k = 0; const con = o => N[o] || (sap && sap.o === o ? sap.n : null);
    for (let o = 0; o < N.length; o++) { const n = con(o); if (n) ky = (ky * 33 + n.uid * 131 + o * 17 + n.co * 7 + n.kids.length + (Math.log10(1 + (this.layVai(n).diem || 0)) | 0) * 3) | 0; }
    if (ky === this.kyDan) return; this.kyDan = ky; const H = this.hopCo || (this.hopCo = Array.from({ length: 16 }, () => ({})));
    for (let o = 0; o < N.length; o++) { const n = con(o); if (!n) continue; const v = this.layVai(n), p = bc.cho[o], h = H[k++]; h.v = v; h.co = n.co; h.x = p.x; h.s = p.san; h.t = dinhCua(n.sp); h.b = chanCua(n.sp); h.w = this.pxMuon(n, v); h.no = n.kids.length > 0; h.nw = Math.min(50, h.no ? 23 + soGon(v.diem || 0).length * 4.8 : 22) * u; h.tren = p.tren; h.trai = p.trai; h.phai = p.phai; }
    this.phong = chinhCo(H, k, bc.P, u, bc.long); for (let i = 0; i < k; i++) H[i].v.pxD = H[i].p;
  }
  // con n sắp rơi vào chỗ o: cả đàn dạt ra ngay lúc nó còn đang bay. Trả bán kính của nó khi chạm đất.
  giuCho(n, o) { this.sap = { n, o }; this.chinhDan(); return this.layVai(n).pxD || this.pxMuon(n, this.layVai(n)); }
  // chỗ nằm dưới ngón tay: tính theo thân con vật đang đứng đó, không phải theo tâm ô
  oTai(x, y, noi = 10) {
    const N = this.nhin.cho; let tot = -1, kc = 1;
    for (let o = 0; o < N.length; o++) { const n = N[o]; if (!n) continue; const v = this.layVai(n), p = this.bc.cho[o], px = this.pxCua(n, v), a = Math.max(26, px * 1.12) + noi, b = Math.max(26, (chanCua(n.sp) - dinhCua(n.sp)) / 2 * px + 6) + noi, d = Math.hypot((x - p.x) / a, (y - p.san + (chanCua(n.sp) - dinhCua(n.sp)) / 2 * px - 6) / b); if (d < kc) { kc = d; tot = o; } }
    if (tot >= 0) return tot; tot = choGan(this.bc, x, y, noi); return tot >= 0 && N[tot] ? -1 : tot;
  }
  giauTo(i, bat) { this.oGiau = bat ? i : -1; }
  choCo() { const r = []; for (let i = 0; i < this.nhin.cho.length; i++) if (this.nhin.cho[i]) r.push(i); return r; }
  timNgoai(uid) { return this.nhin.cho.findIndex(n => n && n.uid === uid); }
  timCon(uid) { for (const n of this.nhin.cho) if (n) { const r = timCay(n, uid); if (r) return r; } return null; }
  timTrong(m, uid) { for (const n of m.cho) if (n) { const r = timCay(n, uid); if (r) return chep(r); } return null; }
  boRa(uid) { const i = this.timNgoai(uid); if (i >= 0) this.nhin.cho[i] = null; }
  viTriUid(uid) {
    const di = (n, x, y, px) => { if (n.uid === uid) return { x, y, px, uid }; for (let i = 0; i < n.kids.length; i++) { const k = n.kids[i], v = viTriCon(n, i), r = di(k, x + v.x * px, y + v.y * px, px * v.s); if (r) return r; } return null; };
    for (const n of this.nhin.cho) if (n) { const v = this.layVai(n), r = di(n, v.x, v.y, v.px); if (r) return r; } return null;
  }
  viTriTep() { for (const n of this.nhin.cho) if (n && coTep(n)) { let r = null; (function f(k) { if (k.sp === 'tep') r = k.uid; else k.kids.forEach(f); })(n); return this.viTriUid(r); } return null; }
  uidTai(x, y) { // con sâu nhất còn đủ to dưới con trỏ
    const di = (n, cx, cy, px) => { for (let i = 0; i < n.kids.length; i++) { const v = viTriCon(n, i), q = px * v.s, a = cx + v.x * px, b = cy + v.y * px; if (q > 9 && Math.hypot(a - x, b - y) < q * 1.05) return di(n.kids[i], a, b, q); } return n.uid; };
    for (const n of this.nhin.cho) if (n) { const v = this.layVai(n); if (Math.hypot(v.x - x, v.y - y) < v.px * 1.2) return di(n, v.x, v.y, v.px); } return 0;
  }
  duoiTai(x, y) { const b = this.bc; if (!b.coDuoi || y > b.V.y + b.cao + 4 || y < b.V.y - 12) return -1; let r = -1, kc = 1e9; this.duoi.forEach((d, i) => { if (!d.d) return; const k = Math.abs((d.x[3] + d.x[6]) / 2 - x); if (k < kc) { kc = k; r = i; } }); return kc < Math.max(36, (b.duoi[1].x - b.duoi[0].x) * .5) ? r : -1; }
choDau(v) { if (!v.px) return null; const r = this.coDau(v); return { x: kep(v.x + v.px * 1.06, r + 3, this.W - r - 3), y: v.y + chanCua(v.sp) * v.px - r * 1.05 }; }   // triện ×n nằm ngoài khung thân, ngang bàn chân phải: ô cửa bụng để trống cho người ta nhìn vào
  coDau(v) { return kep(v.px * .25, 10.5, 17); }

  // ---------- phản ứng dùng chung ----------
  phat(ten, d) { this.bus.phat(ten, d); }
  phatXem(d, tre) { this._xem = { d, luc: this.t + tre }; }
  huyXem() { this._xem = null; if (this._dangXem) { this._dangXem = false; this.phat('boxem'); } }
  nhunHong(luc) { this.hongRung = Math.max(this.hongRung, Math.min(1.5, luc)); }
  rungDa(luc) { this.daRung = Math.max(this.daRung, luc); }
  tuChoi(ly, x, y, d) { this.am.phat('lac'); if (d) { d.hich(14); d.vgian += 3; } this.hu.hat('muc', x, y, 3, { v: 120 }); if (ly) this.phat('lydo', { chu: ly, x, y }); }
  lacDau(o, ly) { const n = this.nhin.cho[o], v = n && this.layVai(n); if (v) { v.lac = .5; v.mimD = 1; this.hen(480, () => { v.mimD = 0; }); } this.am.phat('lac', { cao: n ? 1.35 - n.co * .07 : 1 }); const p = this.bc.cho[o]; if (ly) this.phat('lydo', { chu: ly, x: p.x, y: p.y - p.r, o }); }
  boTay() { this.roiTuTay = null; this.dongBo(this.m); }    // giao diện không nhận ý định: trả mọi thứ về chỗ cũ
  poc(d, n) { // "póc!"
    const co = n.co, x = d.nx, y = d.ny + 10; this.laLan1 = !!d.d.la; this.am.lap('keo_cang', false); this.am.phat('keo_bat', { cao: 1.4 - co * .07 }); this.hu.dung(42 + co * 3); this.hu.rung(3 + co * .7, 190); this.nhunHong(1.3); this.rungDa(.35);
    this.hu.tia(x, y, { n: 9, r0: 20, r1: 62 + co * 5, day: 8, song: .26 }); this.hu.hat('giay', x, y, 8 + co, { goc: Math.PI / 2, toa: 2.6, v: 330 }); this.hu.hat('muc', x, y, 6, { goc: Math.PI / 2, toa: 2.4 }); if (d.d.vang) this.hu.hat('sao', x, y, 18, { v: 330 });
  }
  chiTay(d) { this.chi = d; }

  // ---------- một khung hình ----------
  khungHinh(luc) {
    if (this.dung) { this.truoc = 0; return; }
    if (!this.truoc) this.truoc = luc - 34; let dt = (luc - this.truoc) / 1000; if (dt < .004) return;
    const ranh = !this.canh && !this.choDien && !this.dangBay.length && !this.tay.ban && this.t - this.luotCuoi > 4 && !this.hu.dangCo; if (ranh && dt < .03) return;   // không ai đụng thì vẽ nửa nhịp cho mát máy
    if (!ranh && dt < .2) { this.lau += (dt * 1000 - this.lau) * .04; this.cham = this.lau > 28 ? this.cham + dt : 0; if (this.cham > 3 && this.dpr > 1 && this.heNet > .55) { this.heNet *= .75; this.cham = 0; this.lau = 16; this.doCo(true); } }
    this.truoc = luc; dt = Math.min(dt, .05); const t0 = performance.now(); this.khung(dt); const d = performance.now() - t0, q = this.do; q.ve = d; q.dem++; q.tb += (d - q.tb) * .05; if (d > q.max) q.max = d;
  }
  khung(dt) {
    this.hu.giam = this.giam; const d = this.hu.buoc(dt), c = this.c, k = this.dpr; this.t += d; khungMoi(); this.buocViec(d * this.toc); this.buoc(d);
    c.setTransform(k, 0, 0, k, this.hu.rx * k, this.hu.ry * k); this.hu.daVe = false; const canh = this.canh;
    if (canh) { canh.t += d; let xong = true; try { xong = canh.f(d, canh.t); } catch (e) { console.error('[sân khấu] cảnh hỏng:', e); } c.setTransform(k, 0, 0, k, this.hu.rx * k, this.hu.ry * k); if (!this.hu.daVe) this.hu.ve(c); if (xong) { if (this.canh === canh) this.canh = null; canh.r(); } }
    else if (this.m) { this.veChinh(this.t); this.hu.ve(c); if (this.chi) this.veChi(c); } else { c.fillStyle = C.giay; c.fillRect(-20, -20, this.W + 40, this.H + 40); }
  }
  buocViec(d) {
    for (let i = this.viec.length - 1; i >= 0; i--) { const v = this.viec[i]; v.t += d; if (v.f) v.f(Math.min(1, v.t / v.d)); if (v.t >= v.d) { this.viec.splice(i, 1); v.r(); } }
    for (let i = this.dangBay.length - 1; i >= 0; i--) { const b = this.dangBay[i]; b.t += d; b.buoc(Math.min(1, b.t / b.d)); if (b.t >= b.d) { this.dangBay.splice(i, 1); b.r(); } }
  }
  buoc(dt) {
    if (!this.m || !this.bc) return; this.chinhDan(); const t = this.t, tay = this.tay, g = this.giam, bc = this.bc, lay = n => this.layVai(n), nguoi = t - this.luotCuoi < 2.4, N = this.nhin.cho;
    if (this.chuaDien && !--this.chuaDien && !this.choDien) this.dongBo(this.m);
    if (this._xem && t >= this._xem.luc) { this.phat('xem', this._xem.d); this._xem = null; this._dangXem = true; }
    tay.buoc(); this.dangTreo(t);
    const cam = tay.cam;
    for (let o = 0; o < N.length; o++) {
      const n = N[o], ki = o >= N.length - this.nhin.khep ? 1 : 0, sapKhep = this.m.luat.coBop && !ki && o === N.length - this.nhin.khep - 1 && N.length - this.nhin.khep > 3 && (this.m.daKeo + 1) % this.m.luat.coBop === 0 && !this.choDien ? .13 + Math.sin(t * 5) * .03 : 0;
      this.kin[o] += (Math.max(ki, sapKhep) - this.kin[o]) * Math.min(1, dt * (ki ? 13 : 9)); if (!n) continue; const v = lay(n), p = bc.cho[o];
      if (!cam || cam.v !== v) { const px = this.pxCua(n, v) * (1 + .06 * v.nhac); let x = p.x; if (tay.khe) x += this.neTranh(o, tay.khe); v.toi(dt, x, p.san - chanCua(n.sp) * v.px - v.nhac * 13 * this.u, px); v.hienNhan += (1 - v.hienNhan) * Math.min(1, dt * 13); }
      v.song(dt, t, tay.x, tay.y, nguoi, g); v.soHien += (v.diem - v.soHien) * Math.min(1, dt * 12); if (Math.abs(v.diem - v.soHien) < .6) v.soHien = v.diem; if (n.kids.length) buocTrong(n, lay, dt, t, g);
    }
    for (const b of this.dangBay) { b.v.song(dt, t, 0, 0, false, g); if (b.n.kids.length) buocTrong(b.n, lay, dt, t, g); }
    if (cam) this.buocCam(dt, cam, g, lay);
    for (const d of this.duoi) d.buoc(dt, t, g);
    this.nuoc += (this.nhin.nuoc - this.nuoc) * Math.min(1, dt * 4.5); this.luaCao += ((this.luaD || .5) - this.luaCao) * Math.min(1, dt * 11); this.hongRung *= Math.exp(-dt * 5); this.daRung *= Math.exp(-dt * 6);
  }
  buocCam(dt, cam, g, lay) { // con đang ở trong tay: bám theo tay, đổ người theo đà, bị miệng con kia hút nhẹ
    const tay = this.tay, v = cam.v, n = cam.n; let px = this.pxCua(n, v) * 1.07, x = tay.x, y = tay.y - (tay.cham ? px * .5 + 30 : 0) + (chanCua(n.sp) - 1) * px * .2; const h = tay.hop[tay.nhanDich];
    // đã nhắm trúng cái mồm: co lại một chút, lơ lửng ngay trên miệng để vẫn thấy miệng đang há
    const Y = h && h.xuoi && this.nhin.cho[tay.nhanDich], w = Y && lay(Y); if (w) { const q = VE.MIENG[w.sp] || MIENG0; px *= .76; x += (w.x + q.x * w.px - x) * .8; y += (w.y + (q.y - q.r * .7) * w.px - chanCua(n.sp) * px - y) * .9; }
    v.tru = 0; v.toi(dt, x, y, px, 820, 46); v.nhacD = 1; v.qD = kep(v.vx / 2700, -.38, .38); v.daiD = Math.min(1, Math.hypot(v.vx, v.vy) / 2300); v.hienNhan += ((w ? 0 : 1) - v.hienNhan) * Math.min(1, dt * 16); v.so = h && h.xuoi ? 1 : Math.max(v.so, .35); v.moD = h && h.tu !== undefined && !h.xuoi ? 1 : 0;
    if (cam.tu < 0) { v.song(dt, this.t, 0, 0, false, g); if (n.kids.length) buocTrong(n, lay, dt, this.t, g); } if (this.canvas.style.cursor !== 'grabbing') this.canvas.style.cursor = 'grabbing';
  }
  // đang cầm hoặc chọn một con: ai nuốt được thì há mồm rướn tới, ai không thì mím môi
  dangTreo(t) {
    const tay = this.tay, co = tay.cam && tay.cam.tu >= 0 || tay.chon, N = this.nhin.cho;
    if (!co) { if (this.dangMoi) { this.dangMoi = false; for (const n of N) if (n) { const v = this.layVai(n); v.moD = v.daiD = v.qD = v.mimD = v.soD = v.nhacD = v.vuiD = 0; } this.canvas.style.cursor = tay.re ? 'grab' : 'default'; } this.doaTruoc(t); return; }
    this.dangMoi = true; const o0 = tay.cam ? tay.cam.tu : tay.chon.o, a = N[o0] && this.layVai(N[o0]); if (!a) return; if (!tay.cam) { a.nhacD = 1; a.moD = 0; }
    for (let b = 0; b < N.length; b++) { const n = N[b]; if (!n || b === o0) continue; const v = this.layVai(n), h = tay.hop[b], gan = tay.nhanDich === b, huong = kep((a.x - v.x) / 260, -1, 1); v.mimD = v.soD = v.moD = v.daiD = v.qD = v.vuiD = 0; if (!h) continue; if (h.tu === undefined) { v.mimD = 1; v.qD = -huong * .05; } else if (h.xuoi) { v.moD = gan ? 1 : .7; v.daiD = gan ? 1 : .5 + .3 * Math.sin(t * 9 + b); v.qD = huong * (gan ? .15 : .1); v.vuiD = .7; } else { v.soD = gan ? 1 : .35; v.qD = -huong * .08; if (gan && tay.chon) a.moD = 1; } }
  }
  doaTruoc() { // mối nguy nào cũng báo trước một lượt: ai sắp bị cuốn, sắp bị nướng thì toát mồ hôi
    const m = this.m, N = this.nhin.cho, L = m.luat; if (this.choDien || !(L.trieu || L.lua)) return;
    for (let o = 0; o < N.length; o++) { const n = N[o]; if (!n) continue; const v = this.layVai(n); v.soD = L.trieu ? (m.nuoc === L.trieu - 1 && !n.kids.length && n.sp !== 'tep' && n.sp !== 'tyhuu' ? .55 : 0) : (o === m.lua && !n.chin && n.sp !== 'tep' ? .5 : 0); }
  }
  neTranh(o, khe) { const co = this.choCo(), i = co.indexOf(o), p = this.bc.cho[o]; if (i < 0 || !p) return 0; const xa = Math.hypot(p.x - khe.x, p.y - khe.y); return xa > this.bc.R * 1.7 ? 0 : Math.sign(p.x - khe.x || (i < khe.k ? -1 : 1)) * this.bc.R * .2; }

  // ---------- vẽ ----------
  veChinh(t) {
    const c = this.c, bc = this.bc, N = this.nhin.cho, tt = this.ttNen, tay = this.tay, cam = tay.cam, id = this.vc.id; if (!bc) return;
    tt.nuoc = this.nuoc; tt.khep = this.nhin.khep; tt.lua = this.m.luat.lua ? this.luaCao : 0; tt.rung = this.giam ? 0 : this.daRung; tt.hongRung = this.hongRung; VE.veNen(c, id, this.rNen, t, tt);
    const D_ = dem(bc.R, this.nenToi); for (let i = 0; i < N.length; i++) if (this.kin[i] < .9) dan(c, D_, bc.cho[i].x, bc.cho[i].san + 1);
    if (cam || tay.chon) for (const i of tay.trong) if (!N[i]) vongMoi(c, bc.cho[i].x, bc.cho[i].y, bc.R * .8, t, tay.nhanDich === i, this.nenToi);
    if (tay.khe) this.veKhe(c, tay.khe, t);
    const lo = this.m.luat.lua && bc.cho[this.luaO]; if (lo) lua(c, lo, t, this.luaCao, -1);
    const phao = this.m.phao && bc.cho[0]; if (phao) phaoBoi(c, phao, t, -1);
    const tu = this.thuTu || (this.thuTu = []); tu.length = 0; for (let i = 0; i < N.length; i++) if (N[i] && i !== this.oGiau && !(cam && cam.tu === i)) tu.push(i); tu.sort((a, b) => bc.cho[a].y - bc.cho[b].y || a - b);
    this.khacAnh(tu, t);
    for (const i of tu) this.veConNgoai(c, N[i]); if (phao) phaoBoi(c, phao, t, 1); if (lo) lua(c, lo, t, this.luaCao, 1);
    for (let i = 0; i < N.length; i++) this.veKhep(c, i, t);
    if (this.luoi) luoiEch(c, this.luoi.x0, this.luoi.y0, this.luoi.x, this.luoi.y); if (bc.coDuoi) this.veDuoi(c, t);
    for (const b of this.dangBay) if (!b.tren) this.veConNgoai(c, b.n);
    VE.veNenTruoc(c, id, this.rNen, t, tt);
    for (const i of tu) this.veDau(c, N[i]); if (this.m.luat.trieu) cocNuoc(c, this.coc.x, this.coc.y, this.coc.h, this.m.luat.trieu - Math.round(this.nhin.nuoc * this.m.luat.trieu), this.nuoc, t);
    if (this.song) this.song.x = songQuet(c, bc.V, this.H, this.song.k, t); for (const b of this.dangBay) if (b.tren) this.veConNgoai(c, b.n);
    if (cam) { dan(c, bongKhac(bc.R), cam.v.x + 9 * this.u, cam.v.y + 15 * this.u, cam.v.px / bc.R); this.veConNgoai(c, cam.n); this.veDau(c, cam.n); }
    if (tay.nhan) this.veNhanXem(c, tay);
  }
  // "Ảnh sống": mỗi con nằm ngoài (cùng cả đám trong bụng nó) được khắc ra một ảnh riêng, mỗi khung chỉ khắc lại vài con cần nhất;
  // thở, nghiêng, dẹt, bay thì dán ảnh theo phép biến hình ở đủ 60 hình/giây. Vẽ lại mọi nét của mọi con mỗi khung thì điện thoại không kham nổi.
  khacAnh(tu, t) {
    const ds = this.canKhac || (this.canKhac = []), thua = Math.min(6, 26 / Math.max(1, tu.length)), net = this.dpr * (this.dpr < 1.5 ? 1.3 : 1.03); ds.length = 0; const xet = n => {
      const v = this.layVai(n), p = v.tuThe(t, true), a = v.anh || (v.anh = { cv: document.createElement('canvas'), s: 0, ky: -1, luc: -9 }), ky = kyCay(n), s = this.pxCua(n, v) * net; let gap = 0;
      if (a.ky !== ky || !a.s || Math.abs(a.s / s - 1) > .06) gap = 99; else { gap = (t - a.luc) * thua + Math.abs(p.mo - a.mo) * 9 + (p.nham > .5 !== a.nham > .5 ? 2 : 0) + (Math.abs(p.nx - a.nx) + Math.abs(p.ny - a.ny)) * 1.6 + Math.abs(p.phong - a.phong) * 5 + Math.abs(p.so - a.so) * 3 + Math.abs(p.vui - a.vui) * 2; for (const k of n.kids) { const w = this.vai.get(k.uid); if (w && (w.roi > 0 || Math.abs(w.nen) > .05)) { gap += 3; break; } } }
      v.gap = gap; v.sAnh = s; v.kyAnh = ky; if (gap > .45) ds.push(n);
    };
    for (const i of tu) xet(this.nhin.cho[i]); for (const b of this.dangBay) xet(b.n); if (this.tay.cam) xet(this.tay.cam.n);
    ds.sort((x, y) => this.vai.get(y.uid).gap - this.vai.get(x.uid).gap);
    for (let i = 0; i < ds.length; i++) { const v = this.vai.get(ds[i].uid); if ((i >= 1 && v.gap < 2.5) || (i >= 2 && v.gap < 90)) break; this.khacMot(ds[i], v, t); }
  }
  khacMot(n, v, t) {
    const a = v.anh, k = VE.KHUNG[n.sp], le = n.vang ? .5 : .34, s = v.sAnh, w = Math.ceil((k.r - k.l + 2 * le) * s), h = Math.ceil((k.b - k.t + 2 * le) * s), p = v.tt;
    a.mo = p.mo; a.nham = p.nham; a.nx = p.nx; a.ny = p.ny; a.phong = p.phong; a.so = p.so; a.vui = p.vui; a.luc = t; a.s = s; a.ky = v.kyAnh; a.x = k.l - le; a.y = k.t - le; a.w = w / s; a.h = h / s;
    if (a.cv.width !== w || a.cv.height !== h) { a.cv.width = w; a.cv.height = h; } const c = a.cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(s, 0, 0, s, (le - k.l) * s, (le - k.t) * s); veTo(c, n, s / this.dpr, this.cxAnh);
  }
  veConNgoai(c, n) {
    const v = this.layVai(n), a = v.anh; if (!v.coCho || v.px < 1) return; const p = v.tuThe(this.t, true); if (!a || !a.s) return;
    c.save(); c.translate(v.x, v.y); c.scale(v.px, v.px); if (p.dx || p.dy) c.translate(p.dx, p.dy); if (p.q) c.rotate(p.q); c.scale(p.sx, p.sy); c.drawImage(a.cv, a.x, a.y, a.w, a.h); c.restore();
  }
  // triện ×n nhỏ cho những cái bụng nằm bên trong; đóng bên trái để không nằm dưới triện to của con ngoài cùng
  dauTrong(c, n, px) { const v = this.vai.get(n.uid); if (!v || v.nhan <= 1) return; const b = bungCua(n.sp), a = dauNhan(v.nhan, kep(px * .24, 6.5, 12), v.khit, v.cang), w = a.w / px, h = a.h / px; c.drawImage(a.cv, b.x - b.r * 1.3 - w / 2, b.y + b.r * .62 - h / 2, w, h); }
  veDau(c, n) {
    const v = this.layVai(n), z = v.hienNhan, u = this.u; if (z < .02) return; const chan = chanCua(n.sp) * v.px, r = 12.5 * u;
    if (n.kids.length && v.nhan > 1 && v.dap >= 0) { const p = this.choDau(v), k = v.dap < .1 ? 2.3 - v.dap * 13 : 1 + .2 * Math.exp(-(v.dap - .1) * 13) * Math.cos((v.dap - .1) * 34); dan(c, dauNhan(v.nhan, this.coDau(v), v.khit, v.cang), p.x, p.y, k, -.13); }
    const y = v.y + chan, x = Math.max(r + 2, v.x - Math.max(v.px * 1.04, 20 * u)); dan(c, dauCo(n.co, r), x, y - r * .72, z);
    if (n.sp !== 'soi' || n.kids.length) dan(c, nhanHoi(v.soHien, n.kids.length ? (v.tep ? 2 : 1) : 0, u), v.x, y + NHAN * .56, z); if (n.kids.length) this.veSucChua(c, n, v);
  }
  // mấy lỗ khuyết dưới vành bụng: còn nhét được mấy con nữa thì căng?
  veSucChua(c, n, v) { const s = Math.min(9, v.chua || 0); if (s < 2 || s > 9 || v.px < 24) return; const b = bungCua(n.sp), r = kep(v.px * .062, 2.4, 4.4), R = b.r * v.px * 1.06, g = Math.min(.3, 2.2 / s); for (let i = 0; i < s; i++) { const a = Math.PI / 2 + (i - (s - 1) / 2) * -g, x = v.x + b.x * v.px + Math.cos(a) * R, y = v.y + b.y * v.px + Math.sin(a) * R; c.fillStyle = C.than; c.beginPath(); c.arc(x, y, r + 1.5, 0, 7); c.fill(); c.fillStyle = i < n.kids.length ? '#c4412a' : C.diep; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }
  veDuoi(c, t) {
    const bc = this.bc, u = this.u; c.save(); c.beginPath(); c.rect(-20, bc.hong.y - bc.hong.be * .5, this.W + 40, this.H); c.clip(); for (const d of this.duoi) d.ve(c, t); c.restore();
    for (const d of this.duoi) { if (!d.d || d.the < .05) continue; const g = this.theCua(d.d); if (!g) continue; const p = d.chot, a = anhThe(g, bc.dung ? kep(u, .82, 1.05) : 1.08); let x = p.x, y = p.y + 21 * u; if (bc.theBen) { const q = d.diem(.55); x = q.x + a.w / 2 + 16; y = q.y; } else { c.strokeStyle = C.than; c.lineWidth = 1.6; c.beginPath(); c.moveTo(p.x, p.y - 4); c.lineTo(x, y - 9 * u); c.stroke(); } const du = Math.max(0, (bc.duoi[1].x - bc.duoi[0].x - a.w) / 2 + 3); if (!bc.theBen) x = kep(x, d.nx - du, d.nx + du); dan(c, a, kep(x, a.w / 2, this.W - a.w / 2), y, d.the, kep(Math.atan2(-p.tx, p.ty) * .4, -.16, .16)); }
    if (this.m.bb.includes('den')) for (const d of this.duoi) if (d.d && d.d.hang && d.the > .3) this.veSoi(c, d);
  }
  // Đèn Pin: ô soi trên thân đuôi cho thấy con ấy đã ngậm sẵn những ai
  veSoi(c, d) {
    if (d.nutHang !== d.d.hang) { d.nutHang = d.d.hang; const tao = h => ({ uid: 0, sp: h.sp, co: LOAI[h.sp].co, kids: h.trong ? [tao(h.trong)] : [] }); d.cayHang = tao(d.d.hang); }
    const q = d.diem(.5), r = 19 * this.u * d.the, n = d.cayHang, k = VE.KHUNG[n.sp], px = r * 1.62 / Math.max(k.r - k.l, k.b - k.t); c.fillStyle = '#231a16'; c.beginPath(); c.arc(q.x, q.y, r + 3, 0, 7); c.fill(); c.fillStyle = '#fbf3e0'; c.beginPath(); c.arc(q.x, q.y, r, 0, 7); c.fill();
    c.save(); c.translate(q.x - (k.l + k.r) / 2 * px, q.y - (k.t + k.b) / 2 * px); c.scale(px, px); veTo(c, n, px, CX_TINH); c.restore();
  }
  // chỗ sắp khép mà đang có người thì miệng túi ôm quanh cả con vật
  veKhep(c, i, t) { const k = this.kin[i]; if (k <= .01) return; const o = this.bc.cho[i], n = this.nhin.cho[i], v = n && this.layVai(n); nepKhep(c, v ? v.x : o.x, v ? v.y + (chanCua(n.sp) + dinhCua(n.sp)) / 2 * v.px : o.y, (v ? Math.max(this.bc.rk, v.px * 1.42) : this.bc.rk) / .93, k, t); }
  veKhe(c, k, t) { const R = this.bc.R, a = Math.sin(t * 9) * 3; c.save(); c.translate(k.x, k.y); c.strokeStyle = '#231a16'; c.lineWidth = 9; c.lineCap = 'round'; for (const m of ['#231a16', '#c4412a']) { c.strokeStyle = m; c.lineWidth = m === '#231a16' ? 9 : 4.4; c.beginPath(); c.moveTo(-7, -R * .8 - a); c.lineTo(0, -R * .8 + 9 - a); c.lineTo(7, -R * .8 - a); c.moveTo(0, -R * .55); c.lineTo(0, R * .6); c.moveTo(-7, R * .86 + a); c.lineTo(0, R * .86 - 9 + a); c.lineTo(7, R * .86 + a); c.stroke(); } c.restore(); }
  veNhanXem(c, tay) { const o = this.bc.cho[tay.nhanDich]; if (!o) return; const a = tay.nhan, n = this.nhin.cho[tay.nhanDich], v = n && this.layVai(n), g = tay.cam && tay.hop[tay.nhanDich]?.xuoi ? tay.cam : null, dinh = Math.min(v ? v.y + dinhCua(n.sp) * v.px : o.y - o.r, g ? g.v.y + dinhCua(g.n.sp) * g.v.px : 1e9); dan(c, a, kep(o.x, a.w / 2 + 2, this.W - a.w / 2 - 2), Math.max(this.bc.V.y + a.h / 2, dinh - a.h / 2 - 6 + Math.sin(this.t * 6) * 2)); }
  veChi(c) {
    const d = this.chi, bc = this.bc, t = this.t; if (!bc || this.choDien || this.tay.ban) return; let x, y, bam = 1;
    if (d.duoi !== undefined && bc.coDuoi) { const p = bc.duoi[d.duoi], k = (t % 1.7) / 1.7, u = kep((k - .25) / .4, 0, 1); x = p.x + 8; y = p.y + p.dai * .72 + (1 - (1 - u) ** 2) * 78; bam = k > .18 && k < .7 ? 1 : 0; }
    else if (d.nuot) { const a = bc.cho[d.nuot[0]], b = bc.cho[d.nuot[1]]; if (!a || !b) return; const k = (t % 2.1) / 2.1, u = kep((k - .22) / .5, 0, 1), e = u * u * (3 - 2 * u); x = a.x + (b.x - a.x) * e; y = a.y + (b.y - a.y) * e - Math.sin(e * Math.PI) * 22; bam = k > .14 && k < .78 ? 1 : 0; }
    else if (d.x !== undefined) { x = d.x; y = d.y + Math.sin(t * 6) * 6; bam = Math.sin(t * 6) > .2 ? 1 : 0; } else return;
    banTay(c, x, y, bam, kep(this.u, .9, 1.2));
  }
  soDo() { return { tb: +this.do.tb.toFixed(2), max: +this.do.max.toFixed(1), ...soAnh() }; }
}
