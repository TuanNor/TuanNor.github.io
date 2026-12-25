// Máy quay lúc đánh: luôn giữ trong khung người chơi, phần thân đang chữa và vùng đỏ sắp nện quanh người. Thuần toán, không dính THREE,
// nên đo được bằng số trong Node (tools/may-quay.mjs). (Studio Xanh - kỹ sư giữ)
//
// Cách nghĩ: mỗi thứ đáng nhìn là một điểm có "độ quan trọng" 0..1. Độ quan trọng đổi TỪ TỪ, và điểm nào mới được để ý thì xuất phát từ chỗ người chơi
// đi ra, nên khung hình không bao giờ nhảy khi trùm quay đầu hay khớp đổi trạng thái. Rồi tìm chỗ đứng gần người chơi nhất mà vẫn chứa đủ các điểm đó.
import { clamp, damp, hyp, lerp, sat, smooth } from '../core/math.js';
import { ST } from '../sim/spine.js';

const CAO_NHIN = 0.6, Q = { x: 0, y: 0, d: 0 }, KM = { x: 0, z: 0, D: 0, can: 0 };             // độ cao điểm nhìn; ô nháp
export const LUI = [0.9, 1.34];                             // được lại gần / lùi ra bao nhiêu so với khoảng cách gốc

export class MayQuay {
  constructor() { this.T = { x: 0, y: CAO_NHIN, z: 2 }; this.vx = this.vz = 0; this.D = this.dist = 25; this.g = []; this.gh = new Map(); this.cam = { k: 1, pitch: 0, z: 0 }; this.leDat = null; this.lx = this.lz = 0; this.khung(1280, 720); }

  /** Đổi cỡ màn hình: ngang thì tính theo chiều cao, dọc thì bảo đảm bề ngang. */
  khung(w, h) {
    this.w = w; this.h = h; const doc = this.doc = w / h < 0.85, nho = Math.min(w, h) < 480; this.fov = doc ? 52 : 38; this.pitch = (doc ? 1.05 : 0.95) + this.cam.pitch;
    this.ty = Math.tan((this.fov * Math.PI) / 360); this.tx = this.ty * w / h; const cao = nho && !doc ? 15.6 : 17, ngang = doc ? 15.6 : 17.5; this.dist = Math.max(cao / (2 * this.ty), ngang / (2 * this.tx)) * this.cam.k;
    // Phần mép màn hình bị giao diện và ngón tay che (0..1)
    this.le = this.leDat || (doc ? { tren: 0.17, duoi: 0.22, trai: 0.03, phai: 0.03 } : nho ? { tren: 0.17, duoi: 0.09, trai: 0.05, phai: 0.05 } : { tren: 0.15, duoi: 0.06, trai: 0.05, phai: 0.05 });
    this.sp = Math.sin(this.pitch); this.cp = Math.cos(this.pitch); this.D = clamp(this.D, this.dist * LUI[0], this.dist * LUI[1]);
  }
  datCam(c) { this.cam = { k: 1, pitch: 0, z: 0, ...c }; this.khung(this.w, this.h); }

  /** Điểm (x,y,z) nằm đâu trên màn hình: toạ độ -1..1 (y dương là lên trên). */
  chieu(x, y, z, o = {}) { const dx = x - this.T.x, dy = y - this.T.y, dz = z - this.T.z, d = this.D - dy * this.sp - dz * this.cp; o.x = dx / (d * this.tx); o.y = (dy * this.cp - dz * this.sp) / (d * this.ty); o.d = d; return o; }

  /** Gom những thứ đáng nhìn vào hộp bao, tính theo mặt phẳng màn hình, gốc ở người chơi. */
  gop(x, y, z, r, k) {
    if (k <= 0.001) return; const c = this.D / Math.max(4, this.D - (y - this.T.y) * this.sp - (z - this.T.z) * this.cp), u = ((x - this.T.x) * c - this.up) * k, v = (((z - this.T.z) * this.sp - (y - this.T.y) * this.cp) * c - this.vp) * k; r *= c * Math.min(1, k * 1.5);
    if (u - r < this.L) this.L = u - r; if (u + r > this.R) this.R = u + r; if (v - r < this.U) this.U = v - r; if (v + r > this.B) this.B = v + r;
    this.su += u * k; this.sv += v * k; this.sk += k;
  }
  update(dt, w, ngay = false) {
    const p = w.player, b = w.boss, N = b.sk.nodes, py = p.y + 0.9, T = this.T, { sp, cp, tx, ty, le } = this, mau = ngay ? 1e6 : 1;
    const cPl = this.D / Math.max(4, this.D - (py - T.y) * sp - (p.z - T.z) * cp); this.up = (p.x - T.x) * cPl; this.vp = ((p.z - T.z) * sp - (py - T.y) * cp) * cPl;
    this.L = this.U = -1.5; this.R = this.B = 1.5; this.su = this.sv = 0; this.sk = 1e-6;
    // --- khớp đang chữa: càng gần càng đáng nhìn; khớp chín thì đứng xa vẫn phải thấy (còn canh giờ nguội)
    for (const n of N) {
      const d = hyp(n.x - p.x, n.z - p.z), chin = n.st === ST.RIPE, mo = n.treat && (chin || n.st === ST.STIFF), k = mo ? 1 - sat((d - (chin ? 13 : 10.5)) / 6) : 0;
      const g = this.g[n.i] = damp(this.g[n.i] || 0, k, (k > (this.g[n.i] || 0) ? 3.2 : 1.8) * mau, dt); this.gop(n.x, n.y + n.r * 0.6, n.z, n.r * 0.9, g);
    }
    // --- vùng sắp nện quanh người chơi: chỉ cần thấy phần trong vòng 6,5 m
    const H = this.gh, dem = this.dem = (this.dem || 0) + 1;
    for (const h of w.hz.list) {
      if (h.type === 'bolt') continue; let q = H.get(h.id); if (!q) H.set(h.id, q = { k: 0, x: 0, z: 0, r: 0, dem }); q.dem = dem; q.x = h.x; q.z = h.z;
      if (h.type === 'line') { const c = Math.cos(h.ang), s = Math.sin(h.ang), t = clamp((p.x - h.x) * c + (p.z - h.z) * s, 0, h.len); q.x += c * t; q.z += s * t; }
      const d = hyp(q.x - p.x, q.z - p.z), r = h.type === 'line' ? h.w / 2 : h.type === 'ring' ? 1 : h.r || 1; q.r = Math.min(r, 3.2); q.k = damp(q.k, h.type === 'ring' && h.phase === 'live' ? 0 : 1 - sat((d - r - 3) / 3.5), 5 * mau, dt);
    }
    for (const [id, q] of H) { if (q.dem !== dem) { q.k = damp(q.k, 0, 5, dt); if (q.k < 0.02) { H.delete(id); continue; } } this.gop(q.x, 0, q.z, q.r, q.k); }
    for (const t of w.targets) if (!t.off) { const d = hyp(t.x - p.x, t.z - p.z); this.gop(t.x, 1.5, t.z, t.r, 0.7 * (1 - sat((d - 7) / 4))); }

    this.giuMat(dt, b, mau);

    // --- lùi bao xa: vừa đủ chứa cả hộp, lùi ra nhanh, tiến vào chậm
    const fx = 1 - le.trai - le.phai, fy = 1 - le.tren - le.duoi, can = Math.max((this.R - this.L) / (2 * tx * fx), (this.B - this.U) / (2 * ty * fy)) * 1.03, xa = this.dist * LUI[1], kd = this.chanDung(w), mat = kd > 0 ? this.khungMat(b) : null, D1 = kd > 0 ? lerp(clamp(can, this.dist * LUI[0], this.dist * LUI[1]), mat.D, kd) : clamp(can, this.dist * LUI[0], xa);
    if (!ngay && (kd > 0 || w.mode === 'scene')) this.D = damp(this.D, D1, 11, dt); else if (ngay) this.D = D1; else if (Math.abs(D1 - this.D) > this.dist * 0.012) this.D = damp(this.D, D1, D1 > this.D ? 2.6 : this.D > xa ? 2.4 : 0.8, dt);
    // --- đứng ở đâu: gần người chơi, ngả về phía thứ đáng nhìn, nhưng phải chứa đủ hộp
    const D = this.D, Hx = D * tx, Hy = D * ty, trai = Hx * (1 - 2 * le.trai), phai = Hx * (1 - 2 * le.phai), tren = Hy * (1 - 2 * le.tren), duoi = Hy * (1 - 2 * le.duoi);
    const khit = (lo, hi, a, b2) => { const s = Math.min(1, (a + b2) / Math.max(0.1, hi - lo)); lo *= s; hi *= s; return [hi - b2, lo + a]; };        // hộp to hơn khung: cắt bớt phía xa người chơi
    const [u0, u1] = khit(this.L, this.R, trai, phai), [v0, v1] = khit(this.U, this.B, tren, duoi);
    this.lx = damp(this.lx, Math.cos(p.aim) * 1.1 + p.vx * 0.09, 3.5 * mau, dt); this.lz = damp(this.lz, Math.sin(p.aim) * 1.1 + p.vz * 0.09, 3.5 * mau, dt);
    let cu = (this.su / this.sk) * 0.42 + this.lx, cv = (this.sv / this.sk) * 0.42 + this.lz * sp + Hy * (le.duoi - le.tren) + this.cam.z; cu = clamp(cu, u0, u1); cv = clamp(cv, v0, v1);
    let x1 = T.x + this.up + cu, z1 = T.z + (this.vp + cv) / sp;
    // đừng nhìn quá xa ra ngoài sân
    const mx = Math.max(0, w.arena.hw + 3.5 - Hx), z0 = -w.arena.hd - 3 + (tren / sp) * 0.86, z2 = w.arena.hd + 4 - (duoi / sp) * 0.9; x1 = clamp(x1, -mx, mx); if (z0 < z2) z1 = clamp(z1, z0, z2); else z1 = (z0 + z2) / 2 * 0.35 + z1 * 0.65; if (kd > 0) { x1 = lerp(x1, mat.x, kd); z1 = lerp(z1, mat.z, kd); }
    if (ngay) { T.x = x1; T.z = z1; this.vx = this.vz = 0; } else { const cung = kd > 0 || w.mode === 'scene' ? 13 : 7.2; this.lo(dt, 'x', 'vx', x1, cung); this.lo(dt, 'z', 'vz', z1, cung); }
    if (kd > 0) return;
    // chặn cứng: lướt nhanh tới đâu người chơi cũng không vọt ra khỏi màn hình
    const q = this.chieu(p.x, py, p.z, Q), a = 1 - 2 * le.phai - 0.05, a2 = 1 - 2 * le.trai - 0.05, c = 1 - 2 * le.tren - 0.06, c2 = 1 - 2 * le.duoi - 0.04; if (q.x > a) T.x += (q.x - a) * q.d * tx; else if (q.x < -a2) T.x += (q.x + a2) * q.d * tx; if (q.y > c) T.z -= (q.y - c) * q.d * ty / sp; else if (q.y < -c2) T.z -= (q.y + c2) * q.d * ty / sp;
  }
  /** Cảnh ra mắt và đổi pha: 1 = quay chân dung trùm, rồi hạ dần về 0 để tới lúc vào trận thì máy đã đứng đúng chỗ đánh. (Người chơi đang bất tử, chưa có đòn nào.) */
  chanDung(w) { const s = w.mode === 'scene' ? w.scene : null; if (!s || !(s.dur < 90)) return 0; const lui = Math.min(1.05, s.dur * 0.62); return smooth(sat((s.dur - 0.26 - s.t) / lui)); }
  /** Chỗ đứng để thấy mặt trùm và khúc thân gần đầu, né bảng tên (màn dọc: trên cao, màn ngang: góc trái). Thân dài quá thì bớt đốt cho tới khi vừa. */
  khungMat(b) {
    const dau = b.sk.id[b.def.matNode ?? 'dau'] || b.sk.nodes[b.chains[0]?.idx[0] ?? 0], day = b.chains[0]?.idx.filter(i => i !== dau.i) || [], le = this.doc ? { tren: 0.41, duoi: 0.17, trai: 0.05, phai: 0.05 } : { tren: 0.17, duoi: 0.1, trai: 0.33, phai: 0.05 }, { sp, cp, tx, ty } = this, K = KM, max = this.dist * 1.3;
    for (let m = Math.min(5, day.length); m >= 0; m--) {
      let x = dau.x, z = dau.z, D = this.dist; for (let l = 0; l < 6; l++) {
        let L = 1e9, R = -1e9, U = 1e9, B = -1e9; for (let k = 0; k <= m; k++) { const n = k ? b.sk.nodes[day[k - 1]] : dau, y = n.y + n.r * 0.35, c = D / Math.max(4, D - (y - CAO_NHIN) * sp - (n.z - z) * cp), u = (n.x - x) * c, v = ((n.z - z) * sp - (y - CAO_NHIN) * cp) * c, r = n.r * (k ? 0.8 : 1.85) * c; L = Math.min(L, u - r); R = Math.max(R, u + r); U = Math.min(U, v - r); B = Math.max(B, v + r); }
        K.can = Math.max((R - L) / (2 * tx * (1 - le.trai - le.phai)), (B - U) / (2 * ty * (1 - le.tren - le.duoi))); D = clamp(K.can, this.dist * 0.62, max); x += (L + R) / 2 - D * tx * (le.trai - le.phai); z += ((U + B) / 2 - D * ty * (le.tren - le.duoi)) / sp;
      }
      K.x = x; K.z = z; K.D = D; if (K.can <= max * 1.02) break;
    } return K;
  }
  /** Khuôn mặt trùm: xếp sau người chơi, vùng đỏ và khớp đang chữa. Còn chỗ thì nghiêng khung cho thấy cả mặt, hết chỗ thì thôi hẳn (không kéo lưng chừng).
   *  Đầu trùm hay lắc nên lấy vị trí đã làm êm, và có khoảng trễ giữa "giữ" với "bỏ" để khung không chao qua chao lại. */
  giuMat(dt, b, mau) {
    const h = b.sk.id[b.def.matNode ?? 'dau'] || b.sk.nodes[b.chains[0]?.idx[0] ?? 0], M = this.mat || (this.mat = { x: h.x, y: h.y, z: h.z, k: 0, giu: false }); M.x = damp(M.x, h.x, 2.4 * mau, dt); M.y = damp(M.y, h.y + h.r * 0.5, 2.4 * mau, dt); M.z = damp(M.z, h.z, 2.4 * mau, dt);
    const lui = this.dist * (this.doc ? 1.22 : 1.2), W = 2 * lui * this.tx * (1 - this.le.trai - this.le.phai), H = 2 * lui * this.ty * (1 - this.le.tren - this.le.duoi), c = this.D / Math.max(4, this.D - (M.y - this.T.y) * this.sp - (M.z - this.T.z) * this.cp), r = h.r * 1.15 * c;
    const u = (M.x - this.T.x) * c - this.up, v = ((M.z - this.T.z) * this.sp - (M.y - this.T.y) * this.cp) * c - this.vp, day = Math.max((Math.max(this.R, u + r) - Math.min(this.L, u - r)) / W, (Math.max(this.B, v + r) - Math.min(this.U, v - r)) / H);
    if (day < 0.97) M.giu = true; else if (day > 1.12) M.giu = false; M.k = damp(M.k, M.giu ? 1 : 0, (M.giu ? 1.9 : 1.5) * mau, dt);
    this.gop(M.x, M.y, M.z, h.r * 1.15, M.k);
  }
  /** Lò xo tới hạn (đuổi kịp êm, không vọt quá), có giới hạn tốc độ. */
  lo(dt, a, v, dich, w = 7.2) { const x = this.T[a] - dich, e = Math.exp(-w * dt), t = (this[v] + w * x) * dt; this[v] = clamp((this[v] - w * t) * e, -40, 40); this.T[a] = dich + (x + t) * e; }
  /** Vào ca: đứng sẵn đúng chỗ, khỏi trôi từ đâu tới. */
  nhay(w) { this.mat = null; for (let i = 0; i < 14; i++) this.update(1 / 30, w, true); }
}
