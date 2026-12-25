// DIỄN SỰ KIỆN: mỗi loại sự kiện của core/luat.js có một màn diễn ngắn ở đây.
// Nguyên tắc: hàm nào cũng sửa "bản đang nhìn thấy" (s.nhin) đúng một bước, rồi chờ đủ lâu để mắt kịp hiểu nhân quả
// trước khi sang bước sau. Phần dư âm (nảy, hạt, chữ) chạy tiếp phía sau, không giữ chân người chơi.
import { MIENG, C } from './ve/index.js';
import { LOAI } from '../data/loai.js';
import { chanCua, dinhCua } from './to.js';
import { NGUONG_KEO } from './duoi.js';

const kep = (x, a, b) => x < a ? a : x > b ? b : x;
const lan = (a, b, k) => a + (b - a) * k;
const ra = k => 1 - (1 - k) ** 3;
const cham = async (s, n, v, o, manh = 1) => { // chạm sàn: con to thì bẹp hơn, rung cả phòng, hàng xóm nảy theo
  const co = n.co; s.am.phat(n.sp === 'soi' ? 'soi' : 'roi', { cao: 1.55 - co * .1, to: .55 + co * .05 });
  v.hich((5.6 + co * .42) * manh); v.hienNhan = 0; v.so = .4; v.soD = 0;
  s.hu.hat('bui', o.x - v.px * .8, o.san, 2 + (co >> 1), { goc: Math.PI, toa: .9, v: 90 + co * 12 }); s.hu.hat('bui', o.x + v.px * .8, o.san, 2 + (co >> 1), { goc: 0, toa: .9, v: 90 + co * 12 });
  if (co >= 5) { s.hu.rung(co - 1, 200); s.hu.dung(28); }
  for (const x of s.nhin.cho) if (x && x !== n) s.vai.get(x.uid)?.hich(.35 * co * manh);
};
const mieng = v => { const m = MIENG[v.sp] || { x: 0, y: -.7, r: .25 }; return { x: v.x + m.x * v.px, y: v.y + m.y * v.px, r: m.r * v.px }; };

// Con n bay vào mồm con Y rồi rơi vào bụng nó. Trả sau khi đã lọt bụng.
async function chui(s, X, vX, Y, vY, giay) {
  const x0 = vX.x, y0 = vX.y, p0 = vX.px, q0 = vX.q, m0 = mieng(vY), xa = Math.hypot(m0.x - x0, m0.y - y0), xoay = (m0.x > x0 ? 1 : -1) * (.5 + Math.random() * .5);
  vY.moD = vY.mo = 1; vY.daiD = 1; vY.vuiD = .6; vY.qD = kep((x0 - vY.x) / 700, -.16, .16); vX.so = 1; vX.tru = 0; vX.hienNhan = 0;
  await s.bay({ n: X, v: vX, d: giay, buoc(k) {
    const m = mieng(vY), u = k * k * (1.5 - .5 * k), w = 1 - u, cx = (x0 + m.x) / 2, cy = Math.min(y0, m.y) - 16 - xa * .16;       // vòng lên trên rồi chúi đầu xuống mồm
    vX.x = w * w * x0 + 2 * w * u * cx + u * u * m.x; vX.y = w * w * y0 + 2 * w * u * cy + u * u * m.y; vX.px = lan(p0, Math.max(5, m.r * .95), u * u); vX.q = q0 + xoay * u; vX.nen = -.3 * Math.sin(Math.PI * Math.min(1, k * 1.15));
  } });
  Y.kids.push(X); vX.nen = 0; vX.q = 0; vX.tru = 1; vX.soD = 0; vX.vaoBung(Y, Math.max(.12, vX.px / vY.px)); vY.moD = 0; vY.mo = .25; vY.daiD = 0; vY.qD = 0; vY.phong = 1; vY.phongD = 0;
}
// bố cục đường rơi: x đi đều, y nhanh dần như rơi thật
const roiXuong = (v, x0, y0, x1, y1, p0, p1, q0, vong = 0, nhun = 0) => k => { v.coCho = true; v.x = lan(x0, x1, 1 - (1 - k) ** 1.7); v.y = y0 + (y1 - y0) * k * k - vong * 4 * k * (1 - k); v.px = lan(p0, p1, Math.min(1, k * 2.4)); v.q = q0 * (1 - ra(k)) + (nhun ? Math.sin(k * 9) * nhun * (1 - k) : 0); v.nen = -.2 * Math.sin(Math.PI * k); };

export const DIEN = {
  // ---------- kéo đuôi ----------
  async keo(s, e) {
    if (s.roiTuTay) return;                                  // người chơi tự tay giật: cú "póc!" đã diễn rồi
    const d = s.duoi[e.duoi]; if (!d || !d.d) { s.nguon = null; return; }
    const cx = d.chot.x, cy = d.chot.y; d.namLay(cx, cy);
    await s.chay(130, k => { const c = d.keoToi(cx + Math.sin(k * 20) * 2, cy + k * k * NGUONG_KEO * 1.3); s.am.lap('keo_cang', true, { cao: .9 + c * .8, to: .5 }); s.nhunHong(c * .5, d.nx); });
    s.am.lap('keo_cang', false); const n = s.conTuDuoi(e.duoi); s.poc(d, n); s.nguon = { x: d.nx, y: d.ny + 8, q: (Math.random() < .5 ? -1 : 1) * 1.3 }; d.mat(); await s.cho(20);
  },
  async dut() { /* thằn lằn chỉ mất cái đuôi: phần rơi xuống là chính cái đuôi, thân vẫn treo trên kia */ },
  async roi(s, e) {
    const n = e.con, tay = s.roiTuTay, v = s.layVai(n), o = s.bc.cho[e.o]; if (!o) return; s.roiTuTay = null;
    const p1 = s.giuCho(n, e.o), y1 = o.san - chanCua(n.sp) * p1; v.tru = 0; v.hienNhan = 0; v.so = 1; s.boRa(n.uid);
    if (e.chen && e.hang) { const cu = new Map(); for (const x of s.nhin.cho) if (x) cu.set(x.uid, x); s.nhin.cho = e.hang.map(u => u === n.uid ? null : cu.get(u) || null); }     // cả hàng nhích ra nhường chỗ
    const h = s.hong; let x0 = h.x, y0 = h.y + 6, p0 = p1 * .45, q0 = 0;
    if (e.nguon === 'keo') { if (tay) { const t = tay.v; x0 = t.x; y0 = t.y; p0 = t.px; q0 = t.q; v.nen = t.nen; } else if (s.nguon) { x0 = s.nguon.x; y0 = s.nguon.y; q0 = s.nguon.q; } }
    const xa = Math.hypot(o.x - x0, y1 - y0); let d = kep(.17 + xa / 2300, .16, .4), f = roiXuong(v, x0, y0, o.x, y1, p0, p1, q0, tay ? 10 : 0);
    if (e.nguon === 'tep') { d = .44; f = roiXuong(v, h.x, y0, o.x, y1, p1 * .6, p1, 7.2, 24); s.am.phat('tep_noi', { to: .8 }); }
    else if (e.nguon === 'soi') { d = .3; s.am.phat('roi', { cao: .7, to: .3 }); }
    else if (e.nguon === 'kienchua') { d = .62; f = roiXuong(v, h.x + s.bc.R, y0, o.x, y1, p1 * .6, p1, 0, 0, .5); }
    else if (e.nguon === 'luon') { d = .52; const g = roiXuong(v, h.x, y0, o.x, y1, p1 * .5, p1, 0); f = k => { g(k); v.x += Math.sin(k * 15) * 24 * (1 - k); v.q = Math.cos(k * 15) * .5 * (1 - k); }; s.am.phat('truot'); }
    else if (e.nguon === 'luoi') { await this.luoi(s, n, v, o, y1, p1); s.nhin.cho[e.o] = n; s.sap = null; v.datCho(o.x, y1, p1); v.tru = 1; await cham(s, n, v, o); s.tinhLai(); return; }
    await s.bay({ n, v, d, buoc: f });
    s.nhin.cho[e.o] = n; s.sap = null; v.datCho(o.x, y1, p1); v.tru = 1; v.q *= .3; await cham(s, n, v, o); s.tinhLai();
    if (e.nguon === 'keo') this.chao(s, n, v, o);
    if (n.kids.length && e.nguon === 'keo') { s.am.phat('co_hang', { tre: .06 }); v.dap = 0; s.hu.chu('NO SẴN!', o.x, o.y - v.px - 6, { co: 24 * s.u, mau: C.hoe, bay: 22, tre: .08 }); s.hu.vong(o.x, o.y, { r0: v.px, r1: v.px * 1.7, rang: 9, day: 6, song: .4 }); await s.cho(160); }
    await s.cho(30);
  },
  // con mới gặp lần đầu thì xưng tên: người chơi thuộc đuôi nhờ khoảnh khắc này
  chao(s, n, v, o) { if (!s.laLan1) return; s.laLan1 = false; s.hu.chu(LOAI[n.sp].ten, o.x, o.y - v.px * .2 - 14, { co: 25 * s.u, mau: C.than, vien: '', nen: C.diep, song: 1.25, bay: 26, tre: .05 }); },
  async luoi(s, n, v, o, y1, p1) { // lưỡi ếch dính con nhỏ, thò xuống tận chỗ rồi giật về
    const h = s.hong, L = s.luoi = { x0: h.x, y0: h.y, x: h.x, y: h.y }; s.am.phat('luoi'); v.px = p1;
    await s.bay({ n, v, d: .24, buoc(k) { const u = ra(k); v.coCho = true; L.x = lan(h.x, o.x, u); L.y = lan(h.y + 20, y1, u); v.x = L.x; v.y = L.y + 4; v.px = p1; v.q = Math.sin(k * 12) * .3; v.nen = -.15; } });
    s.hen(30, () => { s.chay(150, k => { L.x = lan(o.x, h.x, k * k); L.y = lan(y1, h.y, k * k); }).then(() => { s.luoi = null; s.nhunHong(.9); }); });
  },
  async mienluot(s, e) { s.hu.chu(e.ly + ': không mất lượt!', s.hong.x, s.bc.V.y + s.bc.cao * .72, { co: 20 * s.u, font: 'thuong', mau: C.diep, song: 1.3 }); s.am.phat('sao', { to: .6 }); },
  async themluot(s, e) { const y = s.bc.V.y + s.bc.cao * .74; s.hu.chu('+' + e.n + ' lượt kéo', s.hong.x, y, { co: 30 * s.u, mau: C.hoe, song: 1.4 }); s.hu.chu(e.ly, s.hong.x, y - 26 * s.u, { co: 17 * s.u, font: 'thuong', song: 1.4 }); s.am.phat('sao'); for (const d of s.duoi) d.hich(9); await s.cho(260); },

  // ---------- nuốt ----------
  async nuot(s, e, sk, i) {
    const a = s.timNgoai(e.uid), b = s.timNgoai(e.an), X = s.nhin.cho[a], Y = s.nhin.cho[b]; if (!X || !Y || X === Y) return;
    const vX = s.layVai(X), vY = s.layVai(Y), xa = Math.hypot(vX.x - vY.x, vX.y - vY.y), tuDong = !!e.tu_dong; s.nhin.cho[a] = null;
    vY.moD = 1; if (!tuDong && xa > s.bc.R * 1.3) { vX.hich(6); vY.daiD = 1; s.am.phat('ha_mom', { cao: 1.25 - Y.co * .06 }); await s.cho(60); }     // lấy đà: hai bên nhìn nhau một nhịp
    await chui(s, X, vX, Y, vY, tuDong ? .12 : kep(.1 + xa / 1900, .13, .24));
    const lop = e.lop || 1, m = mieng(vY); vY.hich(9 + Math.min(4, X.co * .5)); s.tinhLai();
    s.am.phat('uc', { cao: kep(1.5 - Y.co * .085 - X.co * .02, .6, 1.6) }); s.hu.dung(e.khit ? 52 : 34); s.hu.hat('giay', m.x, m.y, 5 + lop, { goc: -Math.PI / 2, toa: 2.4, v: 210 }); s.hu.hat('muc', m.x, m.y, 4, { goc: -Math.PI / 2, toa: 2.8, v: 190 });
    const con = tuDong && sk.slice(i + 1).some(x => x.t === 'nuot' && x.tu_dong); if (!con) { this.dongDau(s, Y, vY, e); await s.cho(85); } else await s.cho(16);     // hút một lèo thì chỉ con cuối mới đóng dấu
  },
  // con dấu ×n đập xuống vành bụng sau khi bụng vừa phồng: "cộp"
  dongDau(s, Y, vY, e) {
    const lop = e.lop || 1; vY.dap = -.05; s.hen(120, () => {
      const p = s.choDau(vY); if (!p) return; const x = p.x, y = p.y, d = vY.x, dy = vY.y + dinhCua(vY.sp) * vY.px - 6 * s.u;
      s.hu.tia(x, y, { n: e.khit ? 14 : 9, r0: 15, r1: e.khit ? 46 + lop * 3 : 32, day: 4, song: .3 }); s.hu.rung(1.5 + Math.min(7, lop * .8) + (e.khit ? 1.5 : 0), 160); vY.hich(3);
      if (e.khit) { s.am.phat('khit', { cao: 1 + Math.min(8, lop) * .07 }); s.hu.hat('giay', x, y, 9 + lop * 2, { v: 270 }); }
      if (e.cang) { s.am.phat('cang', { cao: 1.25 - Y.co * .05, tre: e.khit ? .1 : 0 }); s.hu.vong(vY.x, vY.y, { r0: vY.px * .7, r1: vY.px * 1.45, day: 5, song: .36 }); }
      if (!e.khit && !e.cang) s.am.phat('o_nhan', { bac: lop - 1, manh: e.nhan, to: .6 });
      const co = (e.khit && e.cang ? 23 : 25) * s.u; if (e.khit) s.hu.chu('VỪA KHÍT!', d, dy - (e.cang ? co * .95 : 0), { co, mau: C.diep, q: -.05, bay: 20 }); if (e.cang) s.hu.chu('CĂNG BỤNG!', d, dy, { co, mau: C.hoe, q: .04, bay: 20, tre: e.khit ? .1 : 0 });
    });
  },
  async hut(s, e) { const a = s.viTriUid(e.tu), b = s.viTriUid(e.uid); if (!a || !b) return; s.am.phat('hut'); s.hu.hat('nuoc', a.x, a.y, 5, { goc: Math.atan2(b.y - a.y, b.x - a.x), toa: .8, v: 160, nang: 0, mau: C.son }); s.hu.chu('Muỗi hút +' + e.hoi, b.x, b.y - 18, { co: 18 * s.u, mau: C.sen }); s.tinhLai(); await s.cho(120); },
  async phinh(s, e) { const n = s.timCon(e.uid); if (!n) return; n.co = e.co; const v = s.layVai(n), p = s.viTriUid(e.uid); v.hich(11); v.phong = 1; s.am.phat('phinh'); if (p) { s.hu.vong(p.x, p.y, { r0: p.px * .8, r1: p.px * 1.5, day: 5 }); s.hu.chu('PHÌNH! cỡ ' + e.co, p.x, p.y - p.px - 8, { co: 21 * s.u, mau: C.ma }); } s.tinhLai(); await s.cho(140); },
  async tyhuu(s, e) {
    const a = s.timNgoai(e.uid), b = s.timNgoai(e.an), X = s.nhin.cho[a], Y = s.nhin.cho[b]; if (!Y) return; const vY = s.layVai(Y);
    if (X) { const vX = s.layVai(X); s.nhin.cho[a] = null; await chui(s, X, vX, Y, vY, .2); Y.kids.pop(); }
    vY.hich(12); s.am.phat('uc', { cao: .7 }); s.hu.dung(50); const t = s.viTriTep(), m = mieng(vY); if (!t) return;
    s.hu.hat('sao', m.x, m.y, 12, { v: 260 }); for (let i = 0; i < 9; i++) s.hen(i * 26, () => { const k = i / 8, x = lan(m.x, t.x, k), y = lan(m.y, t.y, k) - Math.sin(k * Math.PI) * 60; s.hu.hat('vay', x, y, 2, { v: 50, nang: 60, song: .5 }); });
    await s.cho(230); s.vai.get(t.uid)?.hich(9); s.hu.chu('Tép +' + e.cong + ' hơi!', t.x, t.y - t.px - 12, { co: 27 * s.u, mau: C.hoe, song: 1.2 }); s.am.phat('o_cong', { cao: 1.4 }); s.tinhLai(); await s.cho(170);
  },
  async chuyen(s, e) { const n = s.nhin.cho[e.tu]; if (!n || n.uid !== e.uid || s.nhin.cho[e.den]) return; s.nhin.cho[e.den] = n; s.nhin.cho[e.tu] = null; const v = s.layVai(n); v.hich(e.ep ? 7 : 4); if (e.ep) { v.so = 1; s.am.phat('khep', { to: .6 }); } s.am.phat('roi', { cao: 1.4 - n.co * .07, to: .45, tre: .1 }); await s.cho(e.ep ? 170 : 70); },
  async lui(s, e, sk, i, m) { s.am.phat('nha'); s.khopDong(m); await s.cho(110); },
  // Thao Thiết: đám nằm ngoài tự nuốt nhau từ bé tới to, tọt tọt tọt, rồi nó làm một ngụm hết sạch
  async thao(s, e) {
    const Y = s.nhin.cho[e.o]; if (!Y || Y.uid !== e.uid) return; const vY = s.layVai(Y); vY.moD = 1; vY.daiD = 1; s.am.phat('o_vao'); let nac = 0;
    const long = async n => { for (const k of n.kids) { await long(k); const a = s.timNgoai(k.uid), b = s.timNgoai(n.uid); if (a < 0 || b < 0 || a === b) continue; const X = s.nhin.cho[a], Z = s.nhin.cho[b], vZ = s.layVai(Z); s.nhin.cho[a] = null; await chui(s, X, s.layVai(X), Z, vZ, .11); vZ.hich(7); s.tinhLai(); s.am.phat('uc', { cao: 1.5 - .1 * nac++ }); } };
    for (const k of e.con.kids) await long(k);
    await Promise.all(e.con.kids.map(async (k, i) => { await s.cho(i * 60); const j = s.timNgoai(k.uid); if (j < 0) return; const X = s.nhin.cho[j]; s.nhin.cho[j] = null; await chui(s, X, s.layVai(X), Y, vY, .2); vY.hich(6); vY.moD = 1; }));
    vY.moD = 0; s.nhin.cho[e.o] = e.con; s.tinhLai(); vY.hich(14); vY.dap = 0; s.am.phat('uc', { cao: .55 }); s.hu.rung(12, 380); s.hu.dung(80); s.hu.vong(vY.x, vY.y, { r0: vY.px, r1: vY.px * 2.2, day: 9, rang: 12 }); s.hu.chu('NUỐT SẠCH!', vY.x, vY.y + dinhCua('thao') * vY.px - 10, { co: 32 * s.u, mau: C.hoe, song: 1.3 }); await s.cho(300);
  },
  async lon(s, e) { let k = 0; for (const [uid, x] of e.ds) { const p = s.viTriUid(uid); if (!p || p.px < 5 || k > 7) continue; s.vai.get(uid)?.hich(3); s.hu.chu('+' + x, p.x + p.px * .3, p.y - p.px * .5, { co: kep(p.px * .5, 14, 22) * s.u, mau: C.hoe, bay: 24, song: .8, tre: k * .05 }); k++; } s.am.phat('o_cong', { cao: 1.2, to: .5 }); s.tinhLai(); await s.cho(90); },
  async de(s, e, sk, i, m) {
    const n = s.timCon(e.uid); if (!n) return; if (!n.kids.some(k => k.uid === e.trung)) n.kids.push(s.timTrong(m, e.trung) || { uid: e.trung, sp: 'trung', cid: 0, co: 1, hoi: 3, chua: 0, kids: [], tuoi: 0 });
    const v = s.layVai(n), p = s.viTriUid(e.uid), t = s.layVai(n.kids[n.kids.length - 1]); t.vaoBung(n, .1); v.hich(-7); v.moD = 1; s.hen(200, () => { v.moD = 0; }); s.am.phat('de'); if (p) s.hu.chu('Cục tác!', p.x, p.y - p.px - 6, { co: 20 * s.u, mau: C.diep }); s.tinhLai(); await s.cho(150);
  },

  // ---------- luật vật chủ ----------
  async nuoc(s, e) { s.nhin.nuoc = e.muc / (s.m.luat.trieu || 3); s.am.phat('nuoc_dang'); for (const n of s.nhin.cho) if (n) s.vai.get(n.uid)?.hich(1.5); const V = s.bc.V; s.hu.hat('bot', V.x + V.w / 2, V.y + V.h - 20, 9, { rong: V.w * .45, v: 40 }); await s.cho(150); },
  async trieu(s, e) {
    const V = s.bc.V; s.am.phat('nuoc_cuon'); s.nhin.nuoc = 1; s.hu.rung(6, 700); const di = [];
    for (const [o, uid] of e.di) { const n = s.nhin.cho[o]; if (n && n.uid === uid) { s.nhin.cho[o] = null; di.push([n, s.layVai(n)]); } }
    const W = s.song = { k: 0, x: 0 }; s.hen(420, () => { s.nhin.nuoc = 0; });
    for (const [n, v] of di) { v.tru = 0; v.hienNhan = 0; v.soD = 1; v.x0 = v.x; v.y0 = v.y; v.lechSong = Math.random() * 60 - 30; s.bay({ n, v, d: .95, tren: true, buoc() { const k = kep((W.x - v.x0 + s.bc.R * .6) / (V.w * .5), 0, 1.6); if (W.x > v.x0 - s.bc.R * .6) { v.x = Math.max(v.x, W.x - 20 + v.lechSong); v.y = v.y0 - Math.sin(Math.min(1, k * 1.4) * 1.6) * 46 + Math.sin(k * 11) * 9; v.q = Math.sin(k * 9) * .5; } } }); }
    await s.chay(860, k => { W.k = k; if (Math.random() < .5) s.hu.hat('nuoc', W.x || 0, V.y + V.h * (.4 + Math.random() * .4), 2, { goc: -1, toa: 1.4, v: 300 }); }); s.song = null;
    for (const n of s.nhin.cho) if (n) s.vai.get(n.uid)?.hich(7);
    if (di.length) s.hu.chu(di.length > 1 ? 'Trôi mất ' + di.length + ' con!' : 'Trôi mất ' + LOAI[di[0][0].sp].ten + '!', s.hong.x, V.y + s.bc.cao + 16, { co: 21 * s.u, mau: C.than, vien: '', nen: C.diep, song: 1.5, bay: 12 }); s.tinhLai(); await s.cho(120);
  },
  async khep(s, e) { s.nhin.khep = e.khep; const o = s.bc.cho[s.nhin.cho.length - e.khep]; s.am.phat('khep'); s.hu.rung(6, 260); s.rungDa(1); if (o) s.hen(190, () => { s.hu.dung(30); s.hu.hat('bui', o.x, o.y, 9, { v: 130 }); }); for (const n of s.nhin.cho) if (n) s.vai.get(n.uid)?.hich(3); await s.cho(240); },
  async mochu(s) { const cu = s.nhin.khep; s.nhin.khep = 0; s.am.phat('khep', { cao: 1.5 }); s.rungDa(1); for (let i = 0; i < cu; i++) { const o = s.bc.cho[s.nhin.cho.length - 1 - i]; if (o) s.hu.vong(o.x, o.y, { r0: o.r * .5, r1: o.r * 1.4, day: 5 }); } if (cu) s.hu.chu('Dạ dày giãn ra!', s.hong.x, s.bc.V.y + s.bc.V.h * .72, { co: 22 * s.u, song: 1.1 }); await s.cho(200); },
  async nuong(s, e) {
    const o = s.bc.cho[e.o], n = s.nhin.cho[e.o]; s.am.phat('lua_liem'); s.luaD = 1.7; s.luaO = e.o; s.hu.rung(4, 300); await s.cho(210); if (!n || !o) { s.luaD = 0; return; }
    const v = s.layVai(n); n.chin = 1; n.hoi = e.hoi; v.chin = 1; v.hich(10); v.so = 1; v.soD = 0; s.am.phat('nuong'); s.hu.hat('lua', o.x, o.san - 8, 10, { goc: -Math.PI / 2, toa: 1.1, rong: o.r * .5, v: 190 }); s.hu.hat('bui', o.x, o.y - v.px, 6, { goc: -Math.PI / 2, toa: 1, v: 70 });
    s.hu.chu('CHÍN! hơi ×3', o.x, o.y - v.px - 8, { co: 25 * s.u, mau: C.hoe, song: 1.15 }); s.tinhLai(); s.luaD = 0; await s.cho(170);
  },
  async lualiem(s, e) { const o = s.bc.cho[e.o], n = s.nhin.cho[e.o]; s.luaO = e.o; s.luaD = n ? 1.1 : .9; s.am.phat('lua_liem', { to: .6 }); if (o) s.hu.hat('lua', o.x, o.san - 6, 4, { goc: -Math.PI / 2, toa: .9, rong: o.r * .5 }); await s.cho(150); if (n) { const v = s.layVai(n); v.so = 1; v.soD = 0; v.hich(-7); if (n.sp === 'tep') s.hu.chu('Tép không sợ nóng', o.x, o.y - v.px - 10, { co: 17 * s.u, font: 'thuong' }); } s.luaD = 0; await s.cho(90); },
  async luatoi(s, e) { const a = s.bc.cho[s.luaO], b = s.bc.cho[e.o]; s.nhin.lua = s.luaO = e.o; s.luaCao = -.3; if (a && b) for (let i = 0; i < 5; i++) s.hu.hat('lua', lan(a.x, b.x, i / 4), lan(a.san, b.san, i / 4) - 8, 1, { v: 30, co: 6 }); await s.cho(60); },
  async gai(s, e) { // một con bị tống ngược ra ngoài: 'ket' = Tép tự gãi họng cho đỡ chật, 'bop' = bụng bò co lại bóp văng lên
    const o = s.timNgoai(e.uid), n = s.nhin.cho[o], bop = e.ly === 'bop', y = s.bc.V.y + s.bc.cao * .8, ten = LOAI[e.con.sp].ten; s.rungDa(1); s.am.phat(bop ? 'khep' : 'gai'); if (bop) s.hu.rung(6, 260); else s.nhunHong(1.2);
    if (n) { const v = s.layVai(n); v.so = 1; v.hich(bop ? 13 : 5); } await s.cho(bop ? 150 : 260);
    if (e.mat) s.hu.chu('−1 lượt', s.hong.x, y + 30 * s.u, { co: 20 * s.u, mau: C.sen, song: 1.3 }); s.hu.chu(bop ? 'Chật quá, ' + ten + ' văng mất!' : 'Tép gãi họng, ' + ten + ' bật ra!', s.hong.x, y, { co: 19 * s.u, mau: C.than, vien: '', nen: C.diep, font: 'thuong', song: 1.7, bay: 14 });
    if (!n) return; s.nhin.cho[o] = null; const v = s.layVai(n), x0 = v.x, y0 = v.y, p0 = v.px, h = s.hong; v.tru = 0; v.hienNhan = 0;
    await s.bay({ n, v, d: .36, tren: true, buoc(k) { const u = k * k; v.x = lan(x0, h.x, u); v.y = lan(y0, h.y - 10, u); v.px = p0 * (1 - .6 * u); v.q = k * 8; v.nen = -.25; } }); s.nhunHong(1.5); s.hu.tia(h.x, h.y + 8, { n: 9, r0: 16, r1: 58, day: 7, song: .26 }); s.hu.hat('giay', h.x, h.y, 10, { goc: Math.PI / 2, toa: 2 }); s.tinhLai(); await s.cho(80);
  },
  async cu(s) { s.am.phat('cu_hong'); s.rungDa(1); for (let i = 0; i < 3; i++) { s.nhunHong(1.2); const d = s.duoi[i]; d.hich((i % 2 ? -1 : 1) * 26); } await s.cho(170); for (const d of s.duoi) if (d.d && !d.d.vang) d.rut(); s.hu.hat('giay', s.hong.x, s.hong.y + 14, 12, { goc: Math.PI / 2, toa: 2.4, rong: s.hong.rong * .3 }); await s.cho(190); },
  async duoi(s, e) { s.khopDuoi(e.ds); await s.cho(40); },

  // ---------- ợ ----------
  async o(s, e) { s.dangO = true; s.tay.boChon(); try { await s.cheDoO(e); } finally { s.dangO = false; s.boRa(e.con.uid); s.oGiau = -1; s.tinhLai(); } },
  async hoarong(s) { // cá chép vượt đủ năm lớp bụng
    const V = s.bc.V, n = { uid: -9, sp: 'chep', cid: 0, co: 3, hoi: 0, chua: 0, kids: [] }, v = s.layVai(n), R = s.bc.R, x = V.x + V.w / 2, y0 = V.y + V.h * .86, y1 = V.y + V.h * .5; v.tru = 0; v.vuiD = 1; s.am.phat('hoa_rong');
    await s.bay({ n, v, d: .5, tren: true, buoc(k) { v.coCho = true; v.x = x + Math.sin(k * 7) * 26 * (1 - k); v.y = lan(y0, y1, ra(k)); v.px = R * lan(.35, .6, k); v.q = Math.sin(k * 14) * .25; } });
    s.hu.dung(90); s.hu.rung(12, 420); s.hu.tia(x, y1, { n: 18, r0: R * .5, r1: R * 2.6, day: 9, song: .5, mau: C.son }); s.hu.vong(x, y1, { r0: R * .4, r1: R * 2.2, day: 9, rang: 14, song: .5 }); s.hu.hat('giay', x, y1, 26, { v: 420 }); s.hu.chu('CÁ CHÉP HOÁ RỒNG!', x, y1 - R * 1.7, { co: 31 * s.u, mau: C.hoe, song: 1.6, bay: 14 });
    const r = { uid: -10, sp: 'rong', cid: 0, co: 9, hoi: 0, chua: 0, kids: [] }, w = s.layVai(r); w.tru = 0; w.vuiD = 1; w.hich(12);
    await s.bay({ n: r, v: w, d: .95, tren: true, buoc(k) { const u = kep((k - .45) / .55, 0, 1); w.coCho = true; w.x = lan(x, s.hong.x, u) + Math.sin(k * 9) * 12; w.y = lan(y1, s.hong.y - R, u * u); w.px = R * lan(.95, .4, u * u); w.q = Math.sin(k * 8) * .12; } }); s.vai.delete(-9); s.vai.delete(-10);
  },
  async thoat(s) { s.nhunHong(1.6); await s.cho(120); },
  async thua(s) { const t = s.viTriTep(); if (t) { const v = s.vai.get(t.uid); if (v) { v.vuiD = -1; v.hich(4); } } s.am.phat('tep_noi', { cao: .7 }); await s.cho(420); },
};
