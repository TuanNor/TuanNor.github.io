// MÁY PHÁT TIẾNG VÀ NHẠC (Web Audio thuần). Hợp đồng §5: mo, phat, lap, nhac, lopNhac, chum, amLuong.
// Cách dùng: import { am } from './audio/amthanh.js'
// Luật chung: tiếng chỉ là gia vị. Thiếu file, sai tên, trình duyệt cổ… thì im lặng, không bao giờ ném lỗi ra ngoài.
import { GOI, MOC, TIENG, BAO } from './tieng.js';

const GOC = new URL('../../', import.meta.url);          // thư mục game/: đường dẫn đúng dù trang gọi nằm ở đâu
const TOI_DA = 26;                                       // số tiếng kêu cùng lúc; nhiều hơn thì điện thoại rè và tai cũng không tách nổi
const TRON = 0.02;                                       // giây vuốt đầu/cuối khi phải cắt ngang, để không nghe tiếng tách
const RE_THU = [0, 3, 5, 7, 10];                         // Rê thứ ngũ cung (Rê Fa Sol La Đô), tính bằng nửa cung từ Rê

const kep = (x, a, b) => x < a ? a : x > b ? b : x;
const duongDan = u => new URL(/^[a-z]+:|^\//i.test(u) ? u : u.replace(/^(\.{1,2}\/)+/, ''), GOC).href;
const TRAN_NAC = 12;                                     // hơn hai quãng tám thì chói: tổ quá đông thì láy ba nốt trên cùng
const nac = k => { if (k > TRAN_NAC) k = TRAN_NAC - 2 + (k - TRAN_NAC - 1) % 3; return 2 ** (Math.floor(k / 5) + RE_THU[((k % 5) + 5) % 5] / 12); };
// Đưa một cao độ bất kỳ về nấc gần nhất của thang: tiếng đếm điểm nối nhau thành câu nhạc, không thành còi hú.
function nacGan(cao) {
  let k = Math.floor(5 * Math.log2(cao)) - 2;
  while (Math.abs(Math.log2(nac(k + 1) / cao)) <= Math.abs(Math.log2(nac(k) / cao)) && k < TRAN_NAC) k++;
  return k;
}
// Safari cũ chỉ có kiểu gọi lại, trình duyệt mới trả Promise: nhận cả hai.
const giaiMa = (cx, nen) => new Promise((ok, hong) => { const p = cx.decodeAudioData(nen, ok, hong); if (p && p.then) p.then(ok, hong); });
const taiNen = u => fetch(duongDan(u)).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });

export class AmThanh {
  constructor() {
    this.cx = null;                                      // AudioContext: chỉ tạo trong cú chạm đầu, nếu không trình duyệt khoá
    this.goi = {};                                       // gói tiếng đã giải mã: {buf, bu} (bu = độ lệch của bộ giải mã MP3)
    this.keu = [];                                       // các tiếng đang kêu
    this.lapDang = {};                                   // các tiếng kéo dài đang kêu
    this.lanCuoi = {};                                   // tên → {luc, lat}: chống trùng và chống lặp y nguyên một biến thể
    this.muc = { nhac: .75, tieng: .9 };
    this.muon = null;                                    // bản nhạc đang được yêu cầu {ten, doan}
    this.ban = null;                                     // bản nhạc đang phát
    this.lop = 0;
    this.kho = new Map();                                // đường dẫn nhạc → {nen, buf, hen}
    this.napGoi();
  }

  // ---------- mở máy ----------
  mo() {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return;
    if (this.cx) { this.danhThuc(); return; }
    this.cx = new AC({ latencyHint: 'interactive' });
    this.noiDay(this.cx);
    this.danhThuc();
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.ngu(); else this.danhThuc(); });
    // Với ngón tay, trình duyệt chỉ cho phát tiếng từ lúc NHẤC tay (pointerup/touchend), không phải lúc đặt xuống, nên nghe cả hai.
    // iOS còn tự ngắt tiếng khi có cuộc gọi hay khoá máy: cú chạm kế tiếp cũng đánh thức lại qua đây.
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => this.danhThuc(), { capture: true, passive: true });
    if (this.muon) this.batNhac();
  }
  danhThuc() {
    const cx = this.cx; if (!cx || cx.state === 'running' || document.hidden) return;
    this.lucMo = performance.now();
    const rong = cx.createBufferSource();                // iOS cũ chỉ mở khoá khi có thứ thật sự phát ngay trong cú chạm: phát một mẫu rỗng
    rong.buffer = cx.createBuffer(1, 1, 22050); rong.connect(cx.destination); rong.start(0);
    const p = cx.resume(); if (p && p.catch) p.catch(() => {});
  }
  ngu() { const p = this.cx.suspend(); if (p && p.catch) p.catch(() => {}); }

  // tiếng ─┐                                    ┌ lọc "trong bụng" ┐
  // nhạc → tự hạ ┴──────────────────────────────┤                  ├→ tổng → chặn đỉnh → loa
  // tiếng ợ (không lọc, không hạ) ──────────────────────────────────┘
  noiDay(cx) {
    const nut = (toi, muc = 1) => { const g = cx.createGain(); g.gain.value = muc; g.connect(toi); return g; };
    // Chặn đỉnh: nhiều tiếng chồng lên nhau không được vỡ. Bộ nén của trình duyệt tự nâng tiếng lên nên phải hạ bù.
    const bu = nut(cx.destination, .82), ham = cx.createDynamicsCompressor();
    ham.threshold.value = -4; ham.knee.value = 3; ham.ratio.value = 20; ham.attack.value = .001; ham.release.value = .12; ham.connect(bu);
    const tong = nut(ham), thap = cx.createBiquadFilter(), cao = cx.createBiquadFilter();
    thap.type = 'lowpass'; thap.frequency.value = 20000; thap.Q.value = .3; thap.connect(tong);
    cao.type = 'highpass'; cao.frequency.value = 10; cao.Q.value = .3; cao.connect(thap);
    this.locThap = thap; this.locCao = cao;
    this.nutTieng = nut(cao); this.nutO = nut(tong);
    this.nutNhac = nut(cao); this.nutHa = nut(this.nutNhac);
    this.amLuong({});
  }

  /** Hai thanh trượt 0..1. Tai nghe theo cấp nhân nên bình phương cho thanh trượt đều tay. */
  amLuong({ nhac, tieng } = {}) {
    if (nhac !== undefined) this.muc.nhac = kep(+nhac || 0, 0, 1);
    if (tieng !== undefined) this.muc.tieng = kep(+tieng || 0, 0, 1);
    if (!this.cx) return;
    const t = this.cx.currentTime, dat = (g, v) => g.gain.setTargetAtTime(v * v, t, .03);
    dat(this.nutNhac, this.muc.nhac); dat(this.nutTieng, this.muc.tieng); dat(this.nutO, this.muc.tieng);
  }

  // ---------- tiếng động ----------
  napGoi() {
    const OC = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
    if (!OC) return;
    // Giải mã bằng máy "ngoại tuyến" nên xong được trước cả cú chạm đầu tiên.
    const may = new OC(1, 1, 44100);
    for (const [ten, u] of Object.entries(GOI))
      taiNen(u).then(n => giaiMa(may, n)).then(buf => { this.goi[ten] = { buf, bu: timMoc(buf) - MOC }; }).catch(() => {});
  }
  /** Phát một tiếng, trả độ dài (giây), 0 nếu im.
   *  cao = nhân cao độ · to = nhân độ to · tre = chờ mấy giây · bac = nấc 0,1,2… của thang ngũ cung (thay cho cao)
   *  dai = phải vừa trong bấy nhiêu giây (tiếng dồn về cuối như hít hơi thì bỏ bớt phần đầu, tiếng khác thì tắt sớm) · manh = số nhân của con dấu: to dần theo sức nhân */
  phat(ten, { cao = 1, to = 1, tre = 0, bac, dai: vua, manh } = {}) {
    const T = TIENG[ten], G = T && this.goi[T.goi], cx = this.cx;
    if (!G || !T.lat || !cx) return 0;
    if (cx.state !== 'running' && performance.now() - this.lucMo > 1200) return 0;   // đang ngủ: đừng để dồn rồi vỡ oà lúc thức
    const luc = cx.currentTime + Math.max(0, tre), truoc = this.lanCuoi[ten];
    if (truoc && Math.abs(luc - truoc.luc) < .022) return 0;                          // hai cú trùng khít chỉ làm rè
    let i = Math.floor(Math.random() * T.lat.length);
    if (truoc && T.lat.length > 1 && i === truoc.lat) i = (i + 1) % T.lat.length;     // không lặp y nguyên hai lần liền
    let r = cao, k = bac;
    if (T.thang) {
      if (k === undefined) {                             // gọi nối nhau bằng cao tăng dần thì nốt cũng phải leo dần, không giẫm lại nốt cũ
        k = nacGan(cao); if (truoc && luc - truoc.luc < .7 && cao > truoc.cao && k <= truoc.k) k = truoc.k + 1;
      }
      r = nac(Math.round(k));
    } else { if (k !== undefined) r = nac(Math.round(k)); r *= 2 ** ((Math.random() * 2 - 1) * (T.lech ?? 50) / 1200); }
    this.lanCuoi[ten] = { luc, lat: i, k, cao };
    r = kep(r, .25, 5.5); to *= manh ? kep(.8 + manh * .07, .85, 1.3) : 1;
    this.nhuongCho(ten, T, luc);
    let [bd, dai] = T.lat[i]; const src = cx.createBufferSource(), g = cx.createGain(), v = (T.to ?? 1) * to * (T.thang ? 1 : .92 + Math.random() * .16);
    src.buffer = G.buf; src.playbackRate.value = r; g.gain.value = v;
    if (vua && vua * r < dai) {
      if (T.don) { bd += dai - vua * r; g.gain.setValueAtTime(0, luc); g.gain.linearRampToValueAtTime(v, luc + Math.min(.03, vua / 3)); }
      else { g.gain.setValueAtTime(v, luc + vua * .7); g.gain.linearRampToValueAtTime(0, luc + vua); }
      dai = vua * r;
    }
    src.connect(g); g.connect(T.rieng ? this.nutO : this.nutTieng);
    src.start(luc, Math.max(0, bd + G.bu), dai);
    if (T.kem) this.phat(T.kem, { to, tre });             // phần va đập giữ nguyên cao độ để dấu nào cũng nặng tay
    const v0 = { ten, src, g, luc, het: luc + dai / r, quy: !!T.quy };
    this.keu.push(v0); src.onended = () => { this.keu = this.keu.filter(x => x !== v0); g.disconnect(); };
    if (T.ha) this.haNhac(T.ha, luc);
    return dai / r;
  }
  // Đông quá thì tiếng cũ nhất nhường chỗ; tiếng quý (ợ, thoát…) không bao giờ bị cắt. Chỉ đếm những tiếng thật sự còn kêu vào lúc luc.
  nhuongCho(ten, T, luc) {
    const dang = this.keu.filter(k => k.luc <= luc && k.het > luc), cung = dang.filter(k => k.ten === ten);
    const cat = k => { k.g.gain.setTargetAtTime(0, luc, TRON / 3); k.het = luc; try { k.src.stop(luc + TRON * 2); } catch { /* đã dừng */ } };
    if (cung.length >= (T.toiDa || 4)) cat(cung[0]);
    else if (dang.length >= TOI_DA) { const k = dang.find(x => !x.quy); if (k) cat(k); }
  }
  /** Tiếng kéo dài (đang giằng đuôi): gọi lại liên tục với cao mới, tiếng trượt theo chứ không phát lại từ đầu. */
  lap(ten, bat, { cao = 1, to = 1 } = {}) {
    const T = TIENG[ten], G = T && this.goi[T.goi], cx = this.cx, dang = this.lapDang[ten];
    if (!cx) return;
    const t = cx.currentTime;
    if (!bat) {
      if (!dang) return;
      dang.g.gain.cancelScheduledValues(t); dang.g.gain.setTargetAtTime(0, t, .035); dang.src.stop(t + .25);
      delete this.lapDang[ten]; return;
    }
    const r = kep(cao, .25, 4), muc = (T?.to ?? 1) * to;
    if (dang) { dang.src.playbackRate.setTargetAtTime(r, t, .04); dang.g.gain.setTargetAtTime(muc, t, .05); return; }
    if (!G || !T.vong || cx.state !== 'running') return;
    const src = cx.createBufferSource(), g = cx.createGain(), [bd, kt] = T.vong;
    src.buffer = G.buf; src.loop = true; src.loopStart = bd + G.bu; src.loopEnd = kt + G.bu; src.playbackRate.value = r;
    g.gain.value = 0; g.gain.setTargetAtTime(muc, t, .03);
    src.connect(g); g.connect(this.nutTieng); src.onended = () => g.disconnect();
    src.start(t, bd + G.bu + Math.random() * (kt - bd));                              // mỗi lần giằng bắt đầu ở một chỗ khác cho đỡ quen tai
    this.lapDang[ten] = { src, g };
  }
  /** Độ dài danh nghĩa (giây) của một tiếng, để cảnh vẽ khớp với tiếng. */
  dai(ten) { const T = TIENG[ten]; return T && T.lat ? Math.max(...T.lat.map(x => x[1])) : 0; }
  /** Độ to 0..1 của tiếng ten tại giây t kể từ lúc phát (biến thể vừa phát): dùng rung hình theo đúng tiếng ợ. */
  mucTai(ten, t) {
    const B = BAO[ten]; if (!B || t < 0) return 0;
    const b = B.muc[this.lanCuoi[ten]?.lat ?? 0] || B.muc[0], x = t * B.nhip, i = Math.floor(x);
    return i + 1 >= b.length ? 0 : (b[i] + (b[i + 1] - b[i]) * (x - i)) / 100;
  }

  // ---------- hiệu ứng chung ----------
  haNhac({ muc, giu, ve }, luc) {
    const g = this.nutHa.gain;
    g.cancelScheduledValues(luc); g.setTargetAtTime(muc, luc, .035); g.setTargetAtTime(1, luc + giu, ve);
  }
  /** Nghe từ trong bụng: bớt sáng một chút, tự hết sau 0,9 giây. Cắt cả phần trầm để không bao giờ ồm. */
  chum(bat) {
    if (!this.cx) return;
    const t = this.cx.currentTime, f = this.locThap.frequency, c = this.locCao.frequency;
    f.cancelScheduledValues(t); c.cancelScheduledValues(t);
    if (bat) { f.setTargetAtTime(2400, t, .05); c.setTargetAtTime(150, t, .05); }
    const het = bat ? t + .9 : t;
    f.setTargetAtTime(20000, het, .12); c.setTargetAtTime(10, het, .08);
  }

  // ---------- nhạc nhiều lớp ----------
  /** Đổi bản nhạc (tên trong nhac.js; rỗng = tắt). doan: 2 = nửa sau của trùm có hai đoạn. Đổi đúng vào phách, chồng mờ một phách. */
  nhac(ten, { doan = 1 } = {}) {
    if (!ten) { this.muon = null; this.tatBan(this.ban, .25); this.ban = null; return; }
    if (this.muon && this.muon.ten === ten && this.muon.doan === doan) return;
    this.muon = { ten, doan };
    if (this.cx) this.batNhac();
  }
  /** Số bè đang mở: 0 nền · 1 thêm bè gảy · 2 thêm giai điệu. */
  lopNhac(n) {
    this.lop = kep(Math.round(+n || 0), 0, 2);
    if (!this.ban) return;
    const t = this.cx.currentTime;
    this.ban.lop.forEach((l, i) => l && l.g.gain.setTargetAtTime(i <= this.lop ? 1 : 0, t, .13));   // ~0,4 giây là tới nơi
  }
  async batNhac() {
    const xin = this.muon, conXin = () => this.muon === xin;
    let kho; try { kho = (await import('./nhac.js')).NHAC; } catch { return; }        // Nhạc sĩ chưa giao thì im
    const D0 = kho && kho[xin.ten]; if (!D0 || !conXin()) return;
    const hai = xin.doan === 2 && D0.doan2, cu = this.ban;
    if (!hai && cu && cu.ten === xin.ten && cu.doan === 1) return;                   // xin đoạn 2 mà bản này chỉ có một đoạn: cứ chơi tiếp, đừng phát lại từ đầu
    const D = hai ? { ...D0, ...hai } : D0, u = D.lop || [];
    // đoạn 2 dùng chung file với đoạn 1 thì nhảy thẳng vào điểm lặp của nó; file riêng thì chơi từ đầu
    const ban = { ten: xin.ten, doan: hai ? 2 : 1, D, vao: hai && !hai.lop ? D.dau || 0 : 0, lop: [], g: null };
    for (let i = 0; i < u.length; i++) {                 // lần lượt: lớp nền có mặt sớm nhất, máy yếu không phải giải mã ba file một lúc
      const buf = await this.napNhac(u[i]); if (!conXin()) return;
      if (buf) this.themLop(ban, i, buf);
    }
    this.donKho(u);
  }
  async napNhac(u) {
    let k = this.kho.get(u); if (!k) this.kho.set(u, k = {});
    if (k.buf) return k.buf;
    k.hen = k.hen || (async () => {
      try { k.nen = k.nen || await taiNen(u); return k.buf = await giaiMa(this.cx, k.nen.slice(0)); }
      catch { return null; } finally { k.hen = null; }
    })();
    return k.hen;
  }
  // Nhạc đã giải mã rất nặng (cả trăm MB): chỉ giữ bản đang phát, bản khác giữ dạng nén.
  donKho(giu) { for (const [u, k] of this.kho) if (!giu.includes(u)) k.buf = null; }
  // Lớp nào tải xong trước thì vào trước; lớp sau nhập vào đúng vị trí đang chạy, lệch chưa tới một mẫu.
  themLop(ban, i, buf) {
    const cx = this.cx, sr = cx.sampleRate, D = ban.D;
    if (!ban.g) this.moBan(ban, sr);
    const src = cx.createBufferSource(), g = cx.createGain();
    src.buffer = buf; src.loop = true; src.loopStart = D.dau || 0; src.loopEnd = Math.min(D.cuoi || buf.duration, buf.duration);
    ban.dau = src.loopStart; ban.cuoi = src.loopEnd;
    g.gain.value = i <= this.lop ? 1 : 0; src.connect(g); g.connect(ban.g);
    const luc = Math.max(ban.t0, Math.ceil((cx.currentTime + .03) * sr) / sr);
    src.start(luc, this.viTri(ban, luc)); ban.lop[i] = { src, g };
  }
  moBan(ban, sr) {
    const cx = this.cx, cu = this.ban; let t = cx.currentTime + .06, nhip = .25;
    if (cu && cu.g) {                                    // đổi bản thì đợi tới phách kế; chuyển đoạn trong cùng một bản thì đợi hết ô nhịp cho liền câu
      nhip = 60 / (cu.D.bpm || 110); const o = cu.ten === ban.ten ? nhip * (cu.D.phach || 4) : nhip;
      t = cu.t0 + Math.ceil((t - cu.t0) / o) * o;
    }
    ban.t0 = Math.ceil(t * sr) / sr; ban.g = cx.createGain(); ban.g.connect(this.nutHa);
    ban.g.gain.value = 0; ban.g.gain.setTargetAtTime(ban.D.to ?? 1, ban.t0, cu ? .02 : .08);
    if (cu) this.tatBan(cu, nhip / 3, ban.t0);
    this.ban = ban;
  }
  // vị trí trong file (giây) tại thời điểm t, đã tính các vòng lặp
  viTri(ban, t) {
    const p = ban.vao + Math.max(0, t - ban.t0);
    return p < ban.cuoi ? p : ban.dau + (p - ban.dau) % (ban.cuoi - ban.dau);
  }
  tatBan(ban, tau, t) {
    if (!ban || !ban.g) return;
    t = t ?? this.cx.currentTime;
    ban.g.gain.setTargetAtTime(0, t, tau);
    for (const l of ban.lop) if (l) l.src.stop(t + tau * 6);
  }
  /** Cho trang thử và bot kiểm: máy đang làm gì. */
  xem() {
    const b = this.ban, t = this.cx ? this.cx.currentTime : 0;
    return { trangThai: this.cx ? this.cx.state : 'chưa mở', goi: Object.keys(this.goi), dangKeu: this.keu.map(k => k.ten), dangLap: Object.keys(this.lapDang), lop: this.lop, nhac: b && { ten: b.ten, doan: b.doan, viTri: this.viTri(b, t), lop: b.lop.map(l => l && +l.g.gain.value.toFixed(3)) } };
  }
}

// Mỗi trình duyệt chèn vào đầu MP3 một khoảng trống khác nhau. Đầu mỗi gói có một tiếng gõ mốc ở đúng giây MOC: tìm nó để biết lệch bao nhiêu.
function timMoc(buf) {
  const d = buf.getChannelData(0), n = Math.min(d.length, Math.floor(buf.sampleRate * .2));
  let i0 = 0; for (let i = 1; i < n; i++) if (Math.abs(d[i]) > Math.abs(d[i0])) i0 = i;
  return i0 / buf.sampleRate;
}

// Bọc mọi hàm công khai: hỏng phần tiếng thì game vẫn chạy.
function boc(may) {
  const am = {};
  for (const ten of ['mo', 'phat', 'lap', 'nhac', 'lopNhac', 'chum', 'amLuong', 'dai', 'mucTai', 'xem'])
    am[ten] = (...a) => { try { const r = may[ten](...a); return r; } catch { return 0; } };
  return am;
}
export const am = boc(new AmThanh());
