// Điều khiển: ngón tay trên điện thoại, chuột + bàn phím hoặc tay cầm trên PC. Tất cả đổ về một "ý định" chung cho phần luật. (Studio Xanh - kỹ sư giữ)
//
// Điện thoại: nửa trái là cần chạy (chạm đâu cần mọc ở đó), nửa phải kéo để tự ngắm; chạm nhanh vào một khớp thì súng dồn vào đúng khớp đó.
// Không kẹt: mỗi lần chạm hay nhấc, đối chiếu lại với danh sách ngón đang thật sự nằm trên mặt kính; mất tiêu điểm (cuộc gọi, chuyển app) thì buông hết.
import { hyp, clamp } from './math.js';
import { ST } from '../sim/spine.js';

const PHIM = {
  Space: 'dash', ShiftLeft: 'dash', ShiftRight: 'dash', KeyZ: 'dash', KeyL: 'dash',
  KeyF: 'rac', KeyE: 'rac', Enter: 'rac', KeyX: 'rac', KeyK: 'rac',
  KeyQ: 'remedy', KeyR: 'remedy', KeyC: 'remedy', KeyJ: 'remedy',
};
const CHAY = { KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1] };
const CHET = 0.13, DAY = 0.7, XICH = 1.2;       // cần ảo, tính theo bán kính: vùng chết, chỗ đạt tốc độ tối đa, quá chừng này thì gốc mới bị kéo theo
const CHO_RAC = 0.35;                           // bấm RẮC sớm một chút thì vẫn nhớ chừng này giây

export class Input {
  constructor(el, stage) {
    this.el = el; this.st = stage; this.touch = matchMedia('(pointer: coarse)').matches; this.autoFire = true; this.taiTrai = false;
    this._on = true; this.pad = null; this.padCu = 0; this.khoa = -1; this.khoaT = 0; this.onPause = null; this.onKieu = null;
    this.o = { mx: 0, mz: 0, ax: 0, az: -1, auto: false, fire: false, rac: false, dash: false, remedy: false };
    this.mouse = { x: innerWidth / 2, y: innerHeight / 2, down: false, seen: false, t: 0 }; this.buong();
    this.nghePhim(); this.ngheChuot(el); this.ngheNgon(el); this.chanTrang();
    addEventListener('blur', () => this.buong()); addEventListener('pagehide', () => this.buong());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.buong(); });
    addEventListener('gamepaddisconnected', () => { this.pad = null; });
  }
  /** Bật khi đang chơi, tắt khi mở bảng: tắt thì không ăn phím, không chặn phím; bật lại thì quên sạch những gì bấm trước đó. */
  get on() { return this._on; }
  set on(v) { if (v === this._on) return; this._on = v; this.buong(); if (v) document.activeElement?.blur?.(); }
  /** Buông hết mọi thứ đang giữ. */
  buong() { this.key = {}; this.edge = {}; this.L = this.R = null; this.mouse.down = false; this.cho = 0; }
  /** Nút trên màn hình gọi vào đây: 'rac' | 'dash' | 'remedy'. */
  press(k) { if (!this._on) return; this.edge[k] = true; if (k === 'rac') this.cho = CHO_RAC; }
  doiKieu(cham) { if (cham === this.touch) return; this.touch = cham; this.khoa = -1; this.onKieu?.(this.kieu); }
  get kieu() { return this.touch ? 'cham' : this.pad ? 'taycam' : 'chuot'; }

  // ------------------------------------------------------------ BÀN PHÍM
  nghePhim() {
    addEventListener('keydown', e => {
      if (!this._on || e.ctrlKey || e.metaKey || e.altKey) return;
      const ma = maPhim(e), viec = PHIM[ma]; if (!viec && !CHAY[ma]) return;
      e.preventDefault(); if (e.repeat) return; this.key[ma] = true; this.pad = null; this.doiKieu(false); if (viec) this.press(viec);
    });
    addEventListener('keyup', e => { this.key[e.code] = false; });
  }
  // ------------------------------------------------------------ CHUỘT
  ngheChuot(el) {
    const m = this.mouse, la = e => e.pointerType !== 'touch', ghi = e => { m.x = e.clientX; m.y = e.clientY; m.seen = true; m.t = performance.now(); };
    el.addEventListener('pointerdown', e => {
      if (!this._on || !la(e)) return; ghi(e); this.pad = null; this.doiKieu(false); try { el.setPointerCapture(e.pointerId); } catch { /* chuột đã nhả */ }
      if (e.button === 2) this.press('rac'); else if (e.button === 1) this.press('remedy'); else m.down = true; e.preventDefault();
    });
    addEventListener('pointermove', e => { if (!la(e)) return; ghi(e); if (!(e.buttons & 1)) m.down = false; if (this._on && (e.movementX || e.movementY)) { this.pad = null; this.doiKieu(false); } });
    addEventListener('pointerup', e => { if (la(e) && e.button === 0) m.down = false; }); addEventListener('pointercancel', e => { if (la(e)) m.down = false; });
    el.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });            // chuột giữa: đừng bật chế độ cuộn trang
  }
  // ------------------------------------------------------------ NGÓN TAY
  get rCan() { return clamp(Math.min(innerWidth, innerHeight) * 0.15, 46, 68); }
  ngheNgon(el) {
    const kd = { passive: false };
    if ('ontouchstart' in window) {
      // Touch Event cho biết CHÍNH XÁC ngón nào còn trên mặt kính, nên không bao giờ có "ngón ma" giữ cần.
      el.addEventListener('touchstart', e => { if (!this._on) return; e.preventDefault(); this.pad = null; this.doiKieu(true); this.soat(e.touches); for (const t of e.changedTouches) this.cham(t.identifier, t.clientX, t.clientY); }, kd);
      el.addEventListener('touchmove', e => { if (!this._on) return; if (e.cancelable) e.preventDefault(); for (const t of e.changedTouches) this.keo(t.identifier, t.clientX, t.clientY); }, kd);
      const nhac = e => { for (const t of e.changedTouches) this.nhac(t.identifier, e.type === 'touchcancel'); this.soat(e.touches); };
      addEventListener('touchend', nhac); addEventListener('touchcancel', nhac);
    } else {
      const la = e => e.pointerType === 'touch', nhac = e => { if (la(e)) this.nhac(e.pointerId, e.type === 'pointercancel'); };
      el.addEventListener('pointerdown', e => { if (!this._on || !la(e)) return; this.doiKieu(true); try { el.setPointerCapture(e.pointerId); } catch { /* ngón đã nhấc */ } this.cham(e.pointerId, e.clientX, e.clientY); e.preventDefault(); });
      addEventListener('pointermove', e => { if (la(e)) this.keo(e.pointerId, e.clientX, e.clientY); }); addEventListener('pointerup', nhac); addEventListener('pointercancel', nhac);
    }
  }
  /** Bỏ ngón nào không còn trong danh sách thật. */
  soat(ds) { for (const b of ['L', 'R']) { const f = this[b]; if (!f) continue; let con = false; for (const t of ds) if (t.identifier === f.id) con = true; if (!con) this[b] = null; } }
  cham(id, x, y) { const ben = (x < innerWidth / 2) !== this.taiTrai ? 'L' : 'R'; this[ben] = { id, x0: x, y0: y, x, y, t: performance.now(), xa: 0 }; }   // chạm sau cùng thì thắng
  keo(id, x, y) {
    const f = this.L?.id === id ? this.L : this.R?.id === id ? this.R : null; if (!f) return; f.x = x; f.y = y;
    const dx = x - f.x0, dy = y - f.y0, d = hyp(dx, dy), max = this.rCan * XICH; f.xa = Math.max(f.xa, d);
    if (d > max) { const k = (d - max) / d; f.x0 += dx * k; f.y0 += dy * k; }                      // gốc đứng yên, chỉ bị kéo theo khi ngón đi quá xa
  }
  nhac(id, huy) {
    for (const b of ['L', 'R']) { const f = this[b]; if (f?.id !== id) continue; this[b] = null; if (!huy && f.xa < 12 && performance.now() - f.t < 260) this.chon(f.x, f.y, b === 'L' ? 40 : 64); }
  }
  /** Chạm nhanh vào một khớp: súng dồn vào khớp đó tới khi nó chín. Chạm ra chỗ trống thì thôi. */
  chon(x, y, gan) { const w = this.w; if (!w || w.mode !== 'play') return; const n = this.khopTai(x, y, w, gan); this.khoa = n ? n.i : -1; this.khoaT = 6; this.khoaSt = n?.st; }
  /** Khớp đang nhìn thấy ngay dưới điểm (x, y) trên màn hình, được phép trượt ra ngoài mép `them` pixel. Hai khớp đè lên nhau thì lấy cái trúng tâm hơn. */
  khopTai(x, y, w, them) {
    let best = null, bd = 1;
    for (const n of w.boss.sk.treat) {
      if (n.st !== ST.STIFF && n.st !== ST.RIPE) continue; const s = this.st.toScreen(n.x, n.y + n.r * 0.6, n.z, S), d = hyp(s.x - x, s.y - y) / (n.r * 0.8 * s.k + them);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }
  /** Trạng thái cần ảo cho giao diện vẽ (pixel màn hình): null hoặc {x0, y0: gốc, x, y: đầu cần, r: bán kính}. stick('R') là cần ngắm. */
  stick(ben = 'L') {
    const f = this[ben]; if (!f || !this._on || (ben === 'R' && f.xa < 12)) return null; const r = this.rCan, q = ben === 'L' ? GOC_L : GOC_R, dx = f.x - f.x0, dy = f.y - f.y0, d = hyp(dx, dy), k = d > r ? r / d : 1;
    q.x0 = f.x0; q.y0 = f.y0; q.x = f.x0 + dx * k; q.y = f.y0 + dy * k; q.r = r; return q;
  }
  /** Không phóng to, không kéo trang, không bôi đen, không hiện bảng chuột phải khi đang chơi. Vùng cần cuộn thì gắn thuộc tính data-cuon. */
  chanTrang() {
    const kd = { passive: false }, chan = e => { if (e.cancelable) e.preventDefault(); }, khiChoi = e => { if (this._on) chan(e); }; let cu = 0;
    for (const t of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(t, chan, kd);
    for (const t of ['contextmenu', 'selectstart', 'dragstart']) document.addEventListener(t, e => { if (!e.target.closest?.('input,textarea')) chan(e); });
    document.addEventListener('touchmove', e => { if (e.touches.length > 1 || !e.target.closest?.('[data-cuon]')) chan(e); }, kd);
    document.addEventListener('touchend', e => { const t = e.timeStamp; if (t - cu < 320) khiChoi(e); cu = t; }, kd);               // chạm đúp không phóng to
    addEventListener('wheel', e => { if (e.ctrlKey) chan(e); }, kd);
  }

  // ------------------------------------------------------------ ĐỌC MỖI KHUNG
  read(p, dt = 1 / 60) {
    const o = this.o, w = this.w = p.w; o.mx = o.mz = 0; o.auto = true; o.fire = true;
    this.docTayCam(); for (const ma in CHAY) if (this.key[ma]) { o.mx += CHAY[ma][0]; o.mz += CHAY[ma][1]; }
    if (this.touch) this.docNgon(o, p, w, dt); else if (this.pad) this.ngamTayCam(o, p); else this.ngamChuot(o, p, w);
    for (const k of ['rac', 'dash', 'remedy']) o[k] = !!this.edge[k];
    if (this.cho > 0) { this.cho -= dt; if (!o.rac && w.mode === 'play' && p.racTarget()) o.rac = true; if (o.rac && p.racTarget()) this.cho = 0; }   // bấm sớm: chờ khớp chín rồi đạp ngay
    this.edge = {}; return o;
  }
  docNgon(o, p, w, dt) {
    const L = this.L, R = this.R, r = this.rCan;
    if (L) {
      // Đặt ngón sát mép kính thì không đủ chỗ đẩy ra phía đó: phần đường còn lại vẫn đạt được tốc độ tối đa.
      const day = r * DAY, co = (d, cho) => (Math.abs(d) > 1e-3 ? d * Math.max(1, day / Math.max(18, cho)) : 0);
      const dx = L.x - L.x0, dy = L.y - L.y0, x = co(dx, dx < 0 ? L.x0 - 6 : innerWidth - L.x0 - 6), y = co(dy, dy < 0 ? L.y0 - 6 : innerHeight - L.y0 - 6), d = hyp(x, y), chet = r * CHET;
      if (d > chet) { const m = (0.3 + 0.7 * Math.min(1, (d - chet) / (day - chet))) / d; o.mx = x * m; o.mz = y * m; }
    }
    if (R && R.xa > 12) { const dx = R.x - R.x0, dy = R.y - R.y0; if (hyp(dx, dy) > 9) { this.ax = dx; this.az = dy; } if (this.ax != null) { o.auto = false; o.ax = this.ax; o.az = this.az; } this.khoa = -1; return; } this.ax = null;
    if (this.khoa < 0) return; const n = w.boss.sk.nodes[this.khoa]; this.khoaT -= dt;
    if (this.khoaT <= 0 || n.st !== this.khoaSt || w.mode !== 'play') { this.khoa = -1; return; }
    if (w.minions.list.some(m => m.type !== 'con' && m.on == null && hyp(m.x - p.x, m.z - p.z) < 3)) return;                          // Cục Đau tới sát chân thì lo nó trước
    o.auto = false; o.ax = n.x - p.x; o.az = n.z - p.z; o.fire = hyp(o.ax, o.az) - n.r < 14 + w.mods.range;
  }
  ngamChuot(o, p, w) {
    const m = this.mouse; if (!m.seen) return;
    if (!m.down && !p.target && this.autoFire && performance.now() - m.t > 2500) return;               // chỉ chơi bàn phím, chuột bỏ không: tự ngắm
    // Trỏ trúng khớp nào trên màn hình thì ngắm đúng khớp đó (khớp ở trên cao nhìn lệch xa so với mặt đất), không thì lấy điểm trên mặt phẳng ngang nòng súng.
    const n = this.khopTai(m.x, m.y, w, 0), q = n || this.st.toGround(m.x, m.y, 1, S), dx = q.x - p.x, dz = q.z - p.z;
    if (hyp(dx, dz) > 0.35) { o.ax = dx; o.az = dz; } o.auto = false; o.fire = m.down || (this.autoFire && !!p.target);
  }
  // ------------------------------------------------------------ TAY CẦM (cần trái chạy, cần phải ngắm, A/LB/LT lướt, X/RT RẮC, B/Y/RB thuốc)
  timTayCam() { const ds = navigator.getGamepads?.(); if (ds) for (const q of ds) if (q?.connected && q.mapping === 'standard') return q; return null; }
  /** Những nút vừa được bấm xuống ở khung này (mỗi nút một bit). */
  nutMoi(g) { let bit = 0; for (let i = 0; i < 16; i++) if (g.buttons[i]?.pressed || g.buttons[i]?.value > 0.4) bit |= 1 << i; const moi = bit & ~this.padCu; this.padCu = bit; return moi; }
  /** Đang dừng hoặc đang ở các màn ngoài trận: A bấm nút đang chọn, B hay Start là quay lại (đang dừng thì chơi tiếp), phím chữ thập chuyển nút.
   *  Chỉ đi vòng trong tấm nằm trên cùng, không bao giờ rơi ra nút bị tấm đó che (phiếu X22). */
  menuTayCam() {
    const g = this.timTayCam(), moi = g ? this.nutMoi(g) : 0; if (!moi) return; this.doiKieu(false); this.pad = g; const tam = [...document.querySelectorAll('#man > .man:not(.ra)')].at(-1) || document.body, nut = [...tam.querySelectorAll('button, a[href], input, [tabindex="0"]')].filter(b => b.offsetParent && !b.disabled && !b.closest('[inert]')), dang = document.activeElement, i = nut.indexOf(dang);
    if (moi & (1 << 1 | 1 << 9)) (dang || document.body).dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape', bubbles: true, cancelable: true }));
    else if (moi & 1) { if (i >= 0) dang.click(); else { const c = nut.find(b => b.matches('[data-chinh]')); if (c) c.click(); else nut[0]?.focus(); } } else if (moi & (1 << 13 | 1 << 15)) nut[(i + 1) % nut.length]?.focus(); else if (moi & (1 << 12 | 1 << 14)) nut.at(i <= 0 ? -1 : i - 1)?.focus();
  }
  docTayCam() {
    const g = this.timTayCam(); if (!g) return; const moi = this.nutMoi(g);
    const [x = 0, y = 0, u = 0, v = 0] = g.axes; if (moi || hyp(x, y) > 0.3 || hyp(u, v) > 0.4) { this.doiKieu(false); this.pad = g; } if (this.pad) this.pad = g; if (!this.pad || !this._on) return;
    const d = hyp(x, y); if (d > 0.18) { const k = Math.min(1, (d - 0.18) / 0.62) / d; this.o.mx += x * k; this.o.mz += y * k; }
    if (moi & (1 << 9)) this.onPause?.(); if (moi & 0b0001010001) this.press('dash'); if (moi & 0b0010000100) this.press('rac'); if (moi & 0b0000101010) this.press('remedy');
  }
  ngamTayCam(o) { const [, , u = 0, v = 0] = this.pad.axes; if (hyp(u, v) > 0.35) { o.auto = false; o.ax = u; o.az = v; } }
}
const S = { x: 0, y: 0, z: 0, k: 1, on: true }, GOC_L = { x0: 0, y0: 0, x: 0, y: 0, r: 0 }, GOC_R = { ...GOC_L };

/** Mã phím thật. Bộ gõ tiếng Việt (Unikey kiểu Telex) đang bật thì nuốt phím W, D, S... rồi gửi chữ "ư", "đ", "á" thay vào: đoán ngược lại phím vừa bấm. */
export function maPhim(e) {
  if (e.code && e.code !== 'Unidentified') return e.code; const c = (e.key || '').toLowerCase(); if (c.length !== 1) return ''; if (c === 'đ') return 'KeyD';
  const g = c.normalize('NFD'); for (const [dau, ma] of DAU) if (g.includes(dau)) return ma || 'Key' + g[0].toUpperCase(); return /[a-z]/.test(c) ? 'Key' + c.toUpperCase() : c === ' ' ? 'Space' : '';
}
const DAU = [['\u0301', 'KeyS'], ['\u0300', 'KeyF'], ['\u0309', 'KeyR'], ['\u0303', 'KeyX'], ['\u0323', 'KeyJ'], ['\u0306', 'KeyW'], ['\u031b', 'KeyW'], ['\u0302', '']];
