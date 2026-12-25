// BÀN TAY NGƯỜI CHƠI: chuột và một ngón như nhau (Pointer Events). Mọi việc có hai cách làm: kéo thả, hoặc chạm con này rồi chạm con kia.
// File này chỉ đọc luật để biết "được không", rồi phát ý định lên bus ('y'); không bao giờ tự sửa trạng thái màn.
import { nuotDuoc, keoDuoc, xemTruoc, choTrong } from '../core/luat.js';
import { kheChen } from './bocuc.js';
import { nhanXem } from './nhan.js';

export class Tay {
  constructor(s) {
    this.s = s; this.id = null; this.kieu = '';                // '' | 'con' | 'duoi' | 'nen'
    this.x = this.y = this.x0 = this.y0 = 0; this.luc = 0; this.keo = false; this.cham = false;
    this.o = -1; this.i = -1; this.dich = -1; this.khe = null;
    this.cam = null;                                          // con đang ở trong tay: {n, v, tu (chỗ cũ, −1 nếu vừa bung từ đuôi), duoi}
    this.chon = null;                                         // con đang được chọn bằng cách chạm: {o, uid}
    this.hop = [];                                            // với con đang cầm/chọn: mỗi chỗ {tu, vao, xuoi} hoặc {lyDo}
    this.trong = [];                                          // những chỗ trống mà con đang cầm/chọn nằm được
    this.nhan = null; this.nhanDich = -2;                      // nhãn xem trước
    this.re = ''; this.henRe = 0; this.luotCuoi = -99;         // đang rê trên thứ gì, bao giờ thì báo 'xem'
    const c = s.canvas, op = { passive: false }; c.style.touchAction = 'none'; c.style.userSelect = c.style.webkitUserSelect = 'none'; c.style.webkitTapHighlightColor = 'transparent';
    c.addEventListener('pointerdown', e => this.xuong(e), op); c.addEventListener('pointermove', e => this.diChuyen(e), op);
    c.addEventListener('pointerup', e => this.len(e), op); c.addEventListener('pointercancel', e => this.len(e, true), op);
    c.addEventListener('lostpointercapture', e => { if (e.pointerId === this.id) this.len(e, true); });
    c.addEventListener('pointerleave', () => { if (this.id === null) this.thoiRe(); }); c.addEventListener('contextmenu', e => e.preventDefault());
  }
  get ban() { return !!this.cam || this.kieu === 'duoi'; }
  toaDo(e) { const r = this.khung || (this.khung = this.s.canvas.getBoundingClientRect()); this.x = e.clientX - r.left; this.y = e.clientY - r.top; }

  // ---------- chạm xuống ----------
  xuong(e) {
    if (this.id !== null || (e.pointerType === 'mouse' && e.button)) return;
    const s = this.s; e.preventDefault(); this.khung = null; this.toaDo(e); this.cham = e.pointerType !== 'mouse'; s.luotCuoi = s.t;
    if (s.canh || s.dangO) { s.tua(); return; }                // đang diễn cảnh: chạm để tua
    if (!s.m || !s.bc || s.dung) return;
    this.id = e.pointerId; try { s.canvas.setPointerCapture(e.pointerId); } catch { /* con trỏ giả lập */ }
    this.x0 = this.x; this.y0 = this.y; this.luc = performance.now(); this.keo = false; this.kieu = 'nen'; this.dich = -1;
    if (s.dangDien) s.giuc();                                  // người chơi đi trước hoạt cảnh: hoạt cảnh chạy nhanh lên, không bắt chờ
    this.thu();
  }
  // thử nắm thứ dưới tay; hình chưa kịp khớp luật thì để vòng sau thử lại
  thu() {
    const s = this.s, m = s.m; this.choNam = false;
    const i = s.duoiTai(this.x0, this.y0);
    if (i >= 0) { if (!s.duoi[i].coDo || s.dangDien) { this.choNam = true; return; } this.kieu = 'duoi'; this.i = i; s.duoi[i].namLay(this.x, this.y); s.am.phat('keo_cang', { to: .001 }); s.phatXem({ duoi: i, x: this.x, y: this.y }, .32); return; }
    const o = s.oTai(this.x0, this.y0); if (o < 0 || !m.cho[o]) return;
    if (!s.nhin.cho[o] || s.nhin.cho[o].uid !== m.cho[o].uid) { this.choNam = true; return; }
    this.kieu = 'con'; this.o = o; const v = s.vai.get(m.cho[o].uid); v.hich(3.2); s.phatXem({ uid: s.uidTai(this.x, this.y) || m.cho[o].uid, x: this.x, y: this.y }, .34);
  }
  // ---------- di chuyển ----------
  diChuyen(e) {
    this.s.luotCuoi = this.s.t; if (this.id === null) { this.toaDo(e); if (e.pointerType === 'mouse') this.reQua(); return; }
    if (e.pointerId !== this.id) return; e.preventDefault(); this.toaDo(e);
    const xa = Math.hypot(this.x - this.x0, this.y - this.y0);
    if (!this.keo && xa > (this.cham ? 9 : 5)) { this.keo = true; this.s.huyXem(); if (this.kieu === 'con') this.nhacLen(this.o); }
  }
  // gọi mỗi khung từ sân khấu
  buoc() {
    const s = this.s; if (this.choNam && this.id !== null && !s.dangDien) this.thu();
    if (this.kieu === 'duoi' && !this.cam) this.keoDuoi();
    if (this.cam || this.chon) this.nhamDich();
  }
  keoDuoi() {
    const s = this.s, d = s.duoi[this.i]; if (!d.d) { this.kieu = 'nen'; return; }
    const duoc = keoDuoc(s.m).ok, cg = d.keoToi(this.x, this.y);
    if (cg > .04) s.am.lap('keo_cang', true, { cao: .8 + cg * .75, to: .35 + cg * .5 }); else s.am.lap('keo_cang', false);
    s.nhunHong(cg * .5, d.nx);
    if (cg < 1) return;
    if (duoc) this.bungRa(); else { d.tha(); s.am.lap('keo_cang', false); this.kieu = 'nen'; s.tuChoi(keoDuoc(s.m).lyDo, d.nx, d.ny + 70, d); }
  }
  // "póc!": con vật bật khỏi cổ họng và nằm trong tay, đuôi hết. Từ đây chắc chắn mất lượt nên có thả vào đâu cũng tính là đã kéo.
  bungRa() {
    const s = this.s, d = s.duoi[this.i], n = s.conTuDuoi(this.i), v = s.layVai(n);
    s.poc(d, n); v.datCho(d.nx, d.ny + 6, s.pxCua(n, v) * .45); v.vy = 900; v.vx = (this.x - d.nx) * 5; v.q = (Math.random() < .5 ? -1 : 1) * 1.1; v.so = 1; v.nen = -.3;
    this.cam = { n, v, tu: -1, duoi: this.i }; d.mat(); this.nhanDich = -2; this.hop = []; this.trong = s.m.luat.keNhau ? [] : choTrong(s.m, n);
  }
  nhacLen(o) {
    const s = this.s, n = s.nhin.cho[o]; if (!n) return; const v = s.vai.get(n.uid);
    this.boChon(); this.cam = { n, v, tu: o, duoi: -1 }; v.hich(-4); this.tinhHop(o); this.nhanDich = -2; s.am.phat('ha_mom', { cao: 1.25 - n.co * .05, to: .7 }); s.phat('boxem');
  }
  // ai nuốt được con này, và nó nuốt được ai? Kéo con to lên con nhỏ cũng hiểu là "to nuốt nhỏ": đỡ một lần làm sai.
  tinhHop(o) {
    const m = this.s.m, a = m.cho[o]; this.trong = m.luat.keNhau ? [] : choTrong(m, a);
    this.hop = m.cho.map((n, b) => {
      if (!n || b === o) return null;
      const x = nuotDuoc(m, o, b); if (x.ok) return { tu: o, vao: b, xuoi: true };
      const y = nuotDuoc(m, b, o); if (y.ok) return { tu: b, vao: o, xuoi: false };
      return { lyDo: ((m.luat.lon ? a.co < n.co : a.co > n.co) ? y.lyDo : x.lyDo) || x.lyDo };
    });
  }
  // điểm "nóng": trên điện thoại con vật nằm phía trên ngón tay, nên đích tính theo chỗ giữa hai thứ
  diemNong() { const lech = this.cham && this.cam ? -(this.cam.v.px * .5 + 30) * .6 : 0; return [this.x, this.y + lech]; }
  nhamDich() {
    const s = this.s, m = s.m; let o = -1; this.khe = null;
    if (this.cam) {
      const [x, y] = this.diemNong(); o = s.oTai(x, y, 6);
      if (this.cam.duoi >= 0) {
        if (m.luat.keNhau) { this.khe = y > s.bc.V.y + s.bc.cao * .8 ? kheChen(s.bc, s.choCo(), x, y) : kheChen(s.bc, s.choCo(), 1e5, 1e5); o = -1; }
        else if (!this.trong.includes(o)) o = -1;
      } else if (o === this.cam.tu) o = -1;
      else if (o >= 0 && !m.cho[o] && !this.trong.includes(o)) o = -1;
    } else { o = this.re.startsWith('c') ? +this.re.slice(1) : -1; if (o === this.chon.o || (o >= 0 && !m.cho[o])) o = -1; }
    if (o === this.nhanDich) return;
    this.nhanDich = this.dich = o; this.nhan = null; const h = this.hop[o];
    if (o >= 0 && h && h.tu !== undefined) {
      const r = xemTruoc(m, h.tu, h.vao); if (!r.ok) return; const u = s.u;
      this.nhan = r.tyhuu ? nhanXem({ nhan: 0, chu: 'TÉP ĂN HẾT HƠI', tu: null, den: r.tepCong }, u) : nhanXem({ nhan: r.nhan, chu: r.khit && r.cang ? 'KHÍT + CĂNG' : r.khit ? 'VỪA KHÍT' : r.cang ? 'CĂNG BỤNG' : '', tu: r.truoc, den: r.sau }, u);
      if (this.cam) { s.am.phat('ha_mom', { cao: 1.3 - m.cho[h.vao].co * .07, to: .55 }); s.vai.get(m.cho[h.vao].uid)?.hich(-2.5); }
    }
  }
  // ---------- nhấc tay ----------
  len(e, huy = false) {
    if (e.pointerId !== this.id) return; const s = this.s, kieu = this.kieu, nhanh = !this.keo && performance.now() - this.luc < 420, cho = this.choNam;
    if (!huy) this.toaDo(e); this.id = null; this.kieu = ''; this.choNam = false; s.am.lap('keo_cang', false); s.huyXem();
    if (this.cam) { this.tha(huy); return; }
    if (kieu === 'duoi') { const d = s.duoi[this.i]; d.tha(); s.nhunHong(0); if (!huy && nhanh) this.chamDuoi(this.i); else if (!nhanh) s.am.phat('nha', { to: .4, cao: 1.3 }); return; }
    if (huy || !s.m) return;
    if (kieu === 'con' && !this.keo) this.chamCon(this.o);
    else if (kieu === 'nen' && !this.keo && !cho) this.chamNen();
  }
  tha(huy) {
    const s = this.s, m = s.m, { n, v, tu, duoi } = this.cam, o = this.nhanDich, h = this.hop[o], khe = this.khe;
    if (!huy && this.nhanDich === -2) this.nhamDich(); this.cam = null; this.nhan = null; this.nhanDich = -2; this.khe = null; this.dich = -1; v.tru = 1;
    if (duoi >= 0) { s.roiTuTay = { n, v }; this.yDinh({ t: 'keo', duoi, o: m.luat.keNhau ? (khe ? khe.k : -1) : o }) || s.boTay(); return; }
    if (huy || o < 0) { s.am.phat('roi', { cao: 1.5, to: .3 }); return; }
    if (!m.cho[o]) { this.yDinh({ t: 'chuyen', tu, den: o }); return; }
    if (h && h.tu !== undefined) { this.yDinh({ t: 'nuot', tu: h.tu, vao: h.vao }); return; }
    s.lacDau(o, h && h.lyDo);
  }
  // phát ý định; trả true nếu giao diện đã nhận và cho diễn
  yDinh(y) { const s = this.s; if (s.loc && !s.loc(y)) { s.am.phat('lac', { to: .6 }); return false; } const truoc = s.soLanDien; s.phat('y', y); return s.soLanDien !== truoc; }

  // ---------- chạm rồi chạm ----------
  chamDuoi(i) { const s = this.s, d = s.duoi[i], r = keoDuoc(s.m); this.boChon(); if (!r.ok) { s.tuChoi(r.lyDo, d.nx, d.ny + 70, d); return; } this.yDinh({ t: 'keo', duoi: i, o: -1 }); }
  chamCon(o) {
    const s = this.s, n = s.m.cho[o]; if (!n) return; const v = s.vai.get(n.uid);
    if (this.chon && this.chon.o !== o && s.m.cho[this.chon.o]?.uid === this.chon.uid) {
      const h = this.hop[o]; if (h && h.tu !== undefined) { this.boChon(); this.yDinh({ t: 'nuot', tu: h.tu, vao: h.vao }); return; }
      const ly = h && h.lyDo; s.lacDau(o, ly); this.boChon(); return;
    }
    if (this.chon) { this.boChon(); return; }
    this.chon = { o, uid: n.uid }; this.tinhHop(o); this.nhanDich = -2; v.hich(-5); s.am.phat(n.sp === 'tep' ? 'tep_noi' : 'ha_mom', { cao: 1.3 - n.co * .06 }); s.phat('chon', { uid: n.uid, o }); s.phatXem({ uid: n.uid, x: v.x, y: v.y }, 0);
  }
  chamNen() {
    const s = this.s, m = s.m, o = s.oTai(this.x, this.y);
    if (this.chon && o >= 0 && !m.cho[o] && o < m.cho.length - m.khep) { const tu = this.chon.o; this.boChon(); this.yDinh({ t: 'chuyen', tu, den: o }); return; }
    this.boChon();
  }
  boChon() { if (!this.chon) return; const v = this.s.vai.get(this.chon.uid); if (v) v.nhacD = 0; this.chon = null; this.hop = []; this.nhan = null; this.nhanDich = -2; this.s.phat('chon', null); this.s.phat('boxem'); }
  // luật vừa đổi dưới tay: thứ đang cầm hoặc chọn còn đó không?
  kiemLai() {
    const m = this.s.m, con = (o, uid) => m.cho[o] && m.cho[o].uid === uid;
    if (this.chon) { if (con(this.chon.o, this.chon.uid)) this.tinhHop(this.chon.o); else this.boChon(); }
    if (this.cam && this.cam.tu >= 0) { if (con(this.cam.tu, this.cam.n.uid)) { this.cam.n = this.s.nhin.cho[this.cam.tu]; this.tinhHop(this.cam.tu); } else { this.cam = null; this.kieu = 'nen'; } }
    this.nhanDich = -2;
  }
  huy() { this.s.am.lap('keo_cang', false); if (this.id !== null) this.len({ pointerId: this.id }, true); this.boChon(); this.thoiRe(); }

  // ---------- rê chuột ----------
  reQua() {
    const s = this.s; if (!s.m || !s.bc || s.canh) return; let k = ''; const i = s.duoiTai(this.x, this.y);
    if (i >= 0 && s.duoi[i].coDo) k = 'd' + i; else { const o = s.oTai(this.x, this.y, 0); if (o >= 0 && s.m.cho[o]) k = 'c' + o; }
    const uid = k[0] === 'c' ? s.uidTai(this.x, this.y) : 0;
    if (k === this.re && uid === this.reUid) return;
    if (k[0] === 'd' && k !== this.re) s.duoi[i].hich(5);      // rê qua đuôi thì đuôi giật mình
    if (k[0] === 'c' && k !== this.re) s.vai.get(s.m.cho[+k.slice(1)].uid)?.hich(1.6);
    this.re = k; this.reUid = uid; s.canvas.style.cursor = k ? 'grab' : 'default'; this.nhanDich = this.chon ? -2 : this.nhanDich;
    if (!k) s.huyXem(true); else s.phatXem(k[0] === 'd' ? { duoi: i, x: this.x, y: this.y } : { uid: uid || s.m.cho[+k.slice(1)].uid, x: this.x, y: this.y }, .16);
  }
  thoiRe() { if (this.re) { this.re = ''; this.s.huyXem(true); this.s.canvas.style.cursor = 'default'; } }
}
