// Bot chơi thử: đọc world, trả về lệnh như người cầm máy. Dùng để chứng minh ca nào cũng thắng được và để cân số. (Studio Xanh - kỹ sư giữ)
//
// Bot KHÔNG gian lận: chỉ thấy thứ đang vẽ trên màn hình (vùng báo, viên đau, Cục Đau, màu khớp), thấy trễ như phản xạ người thật, có lúc nhìn sót hoặc
// canh lệch nhịp. Trùm có mẹo riêng thì khai trong def: goiYBot(b, w, hoSo) -> {di: {x, z}, ban: {x, z}, dungRac: true} (chỉ dùng điều người chơi nhìn ra được).
import { hyp, clamp, angDiff, segDist } from '../core/math.js';
import { ST } from './spine.js';

/** phan: giây chậm phản xạ · nhip: mấy giây nghĩ lại một lần · sot: tỉ lệ nhìn sót một đòn · lech: canh giờ sai tối đa mấy giây · luot: tỉ lệ nhớ ra là phải lướt
 *  tham: muốn gom mấy khớp mới đạp · cho: thấy chín rồi mấy giây sau mới đạp · xa: thích đứng cách khớp mấy mét · ban: tự chọn khớp để ngắm · thuoc: tỉ lệ dùng bài thuốc đúng lúc · run: đi loạng choạng */
export const HO_SO = {
  moi:  { ten: 'mới tập', phan: 0.40, nhip: 0.30, sot: 0.20, lech: 0.20, luot: 0.45, tham: 2,  cho: 0.9,  xa: 6.2, ban: false, thuoc: 0.25, run: 0.30 },
  vua:  { ten: 'vừa',     phan: 0.24, nhip: 0.17, sot: 0.05, lech: 0.08, luot: 0.90, tham: 4,  cho: 0.3,  xa: 4.6, ban: false, thuoc: 0.70, run: 0.08 },
  gioi: { ten: 'giỏi',    phan: 0.14, nhip: 0.10, sot: 0.00, lech: 0.02, luot: 1.00, tham: 99, cho: 0.1,  xa: 3.2, ban: true,  thuoc: 1.00, run: 0.00 },
};
const NHIN_XA = [13.5, 10];                    // nửa bề ngang, nửa bề dọc vùng nhìn quanh người chơi (mét): ngoài đó thì chưa thấy
const TAM = 1.05, TAM_SONG = 1.9;              // nhìn trước mấy giây; sóng lan chậm thì nhìn xa hơn để kịp chạy tới khe
const DI = 8, LUOT = 7.2, LUOT_T = 0.26, BAT_TU = 0.3;
const HUONG = Array.from({ length: 16 }, (_, i) => [Math.cos(i * Math.PI / 8), Math.sin(i * Math.PI / 8)]), BUOC = []; for (let t = 0.05; t < TAM_SONG; t += t < TAM ? 0.07 : 0.12) BUOC.push(t);
const F = { gaps: [] }, P = { x: 0, z: 0, r: 0.45 };

export class Bot {
  constructor(profile = 'vua', seed = 7) { this.p = HO_SO[profile] || HO_SO.vua; this.s = (seed * 7919) % 2147483647 || 7; this.t = 0; this.inp = khong(); this.nho = new Map(); this.ben = 1; this.benT = 0; this.chinT = 0; this.luotT = 0; this.gio = 0; this.w = null; }
  rnd() { this.s = (this.s * 16807) % 2147483647; return this.s / 2147483647; }

  think(w, dt) {
    if (w !== this.w) { this.w = w; this.nho.clear(); this.chinT = this.gio = 0; }
    this.gio += dt; this.t -= dt; this.luotT -= dt; const i = this.inp; i.rac = i.dash = i.remedy = false; this.chinT = w.boss.ripe ? this.chinT + dt : 0; if (this.t > 0) return i;
    const H = this.p; this.t = H.nhip * (0.7 + this.rnd() * 0.6); const p = w.player, b = w.boss, o = this.inp = khong(), goiY = b.def.goiYBot?.(b, w, H) || null;
    const ds = this.nhin(w), g = this.chonKhop(w), dich = goiY?.di || null;
    if ((this.benT -= H.nhip) < 0) { this.benT = 1.2 + this.rnd() * 2.5; this.ben = this.rnd() < 0.5 ? -1 : 1; }

    // Chấm điểm: 16 hướng chạy, đứng yên, 16 hướng lướt. Điểm = nguy hiểm sắp dính + chỗ đứng có tiện bắn không. Nhỏ nhất thắng.
    const duocLuot = p.dashCd <= 0.02 && p.dashT <= 0 && this.luotT <= 0; let best = null, bs = 1e9, diBo = 1e9, dau = 0;
    for (let k = -1; k < 16; k++) { const [mx, mz] = k < 0 ? KHONG : HUONG[k], d = this.nguy(w, ds, mx, mz, false), s = d * 100 + this.cho(w, mx, mz, false, g, dich) + this.rnd() * H.run * 16; if (d < diBo) diBo = d; if (s < bs) { bs = s; best = { mx, mz }; dau = d; } }
    if (diBo > 0.12 && duocLuot) {                                         // chạy bộ kiểu gì cũng dính: nhớ ra là có thể lướt
      if (this.nhoLuot(ds)) { let lb = null, ls = bs - 6; for (const [mx, mz] of HUONG) { const d = this.nguy(w, ds, mx, mz, true), s = d * 100 + this.cho(w, mx, mz, true, g, dich) + this.rnd() * H.run * 10; if (s < ls) { ls = s; lb = { mx, mz }; dau = d; } } if (lb) { best = lb; o.dash = true; this.luotT = 0.5; } }
    }
    o.mx = best.mx; o.mz = best.mz;

    // Ngắm: bot giỏi tự chọn khớp như người dùng chuột; hai bot kia để súng tự ngắm như điện thoại
    const nen = H.ban ? w.targets.find(t => t.can && !t.off && hyp(t.x - p.x, t.z - p.z) < 9) : null;      // đèn giao thông, bong bóng lo: trùm khai can = đáng bắn
    const nham = goiY?.ban || nen || (H.ban && g && hyp(g.x - p.x, g.z - p.z) - g.r < 12 && !this.vuong(w, g) ? g : null); if (nham) { o.auto = false; o.ax = nham.x - p.x; o.az = nham.z - p.z; }
    if (!goiY?.dungRac && this.nenDap(w, dau)) o.rac = true;
    if (this.nenThuoc(w, g)) { o.remedy = true; if (g && H.ban) { o.auto = false; o.ax = g.x - p.x; o.az = g.z - p.z; } }
    return o;
  }

  // ------------------------------------------------------------ NHÌN
  /** Những đòn đang thấy: đã hiện đủ lâu để kịp phản xạ, nằm trong màn hình, không bị nhìn sót. */
  nhin(w) {
    const H = this.p, p = w.player, out = [];
    for (const h of w.hz.list) {
      if (h.dmg <= 0 && h.kind !== 'cham') continue; let q = this.nho.get(h.id); if (!q) this.nho.set(h.id, q = { t0: this.gio, sot: this.rnd() < H.sot, lech: (this.rnd() * 2 - 1) * H.lech, luot: this.rnd() < H.luot, x: h.x, z: h.z, vx: 0, vz: 0 });
      const dt = this.gio - (q.t ?? this.gio - 1); if (dt > 0.02 && dt < 0.6) { q.vx = (h.x - q.x) / dt; q.vz = (h.z - q.z) / dt; } q.x = h.x; q.z = h.z; q.t = this.gio;
      if (q.sot || this.gio - q.t0 < H.phan) continue; const dx = h.x - p.x, dz = h.z - p.z, d = hyp(dx, dz);
      if (h.type === 'bolt' && (Math.abs(dx) > NHIN_XA[0] || Math.abs(dz) > NHIN_XA[1])) continue; if (h.type === 'ring' ? h.phase === 'live' && h.rad > d + 1.5 : h.type !== 'line' && h.type !== 'bolt' && d > (h.r || 2) + 11) continue;
      out.push({ h, q });
    }
    if (this.nho.size > 260) for (const [id, q] of this.nho) if (this.gio - (q.t ?? 0) > 3) this.nho.delete(id); return out;
  }
  /** Đoán đòn q sẽ ở đâu sau tau giây. Trả về true nếu lúc đó nó đang gây hại. */
  doan({ h, q }, tau) {
    const con = h.phase === 'tele' ? h.tele - h.t + q.lech : 0, song = tau - con; F.type = h.type; F.r = h.r; F.w = h.w; F.len = h.len; F.half = h.half; F.inner = h.inner; F.ang = h.ang; F.gaps = h.gaps || RONG; F.kind = h.kind; F.x = h.x; F.z = h.z; if (song < 0) return false;
    if (h.type === 'bolt') { F.x += Math.cos(h.ang) * h.speed * song; F.z += Math.sin(h.ang) * h.speed * song; return true; }
    if (h.type === 'ring') { F.rad = (h.phase === 'live' ? h.rad : h.r0) + h.speed * song; return F.rad < h.r1; }
    if (h.phase === 'live') { F.x += q.vx * tau; F.z += q.vz * tau; } return song < (h.phase === 'live' ? h.life - h.t : h.life) + 0.05;
  }
  /** Đi theo hướng (mx, mz), hoặc lướt rồi đi tiếp, thì dính đau nặng cỡ nào: 0 an toàn, gần 1 là dính ngay. */
  nguy(w, ds, mx, mz, luot) {
    const p = w.player, B = w.arena, hz = w.hz, L = LUOT * w.mods.dashLen, v = DI * w.mods.speed * (p.slowT > 0 ? 0.5 : 1); let s = 0, tre = 0; P.r = p.r;
    for (const t of BUOC) {
      const xa = t > TAM, k = luot ? (t < LUOT_T ? L * t / LUOT_T : L + (t - LUOT_T) * v * 0.6) : v * t; P.x = clamp(p.x + mx * k, -B.hw + 0.45, B.hw - 0.45); P.z = clamp(p.z + mz * k, -B.hd + 0.45, B.hd - 0.45);
      if ((luot && t < BAT_TU) || t < p.inv) continue; const nang = 1.05 - 0.75 * Math.min(1, t / TAM_SONG);
      for (const q of ds) {
        const h = q.h; if (xa && h.type !== 'ring') continue; if (!this.doan(q, t)) continue; if (h.type === 'puddle' && h.kind === 'cham') { if (hz.touch(F, P)) tre = Math.max(tre, 0.05); continue; }
        if (hz.touch(F, P, 0.12)) return s + tre + nang; if (hz.touch(F, P, 0.5)) s = Math.max(s, 0.1 * nang);          // sượt qua cũng ngại
      }
      if (xa) continue;
      for (const m of w.minions.list) {
        if (m.type === 'con' || m.type === 'bam' || m.on != null || m.born > 0 || m.trap || m.oilT > 0) continue; const d = hyp(m.x + m.vx * t - P.x, m.z + m.vz * t - P.z);
        if (m.type === 'no' ? m.st === 'phong' && t > m.fuse - 0.08 && t < m.fuse + 0.12 && d < 3.1 : m.type === 'cuc' && t < 0.7 && d < 1.05) return s + tre + nang * 0.85;
      }
    }
    return s + tre;
  }
  nhoLuot(ds) { return !ds.length || ds.some(({ q }) => q.luot) || this.rnd() < 0.15; }

  // ------------------------------------------------------------ CHỌN
  /** Khớp muốn làm mềm: gần, đang dở, và nối dài được chuỗi đang chín. Chuỗi sắp nguội thì quay lại hâm. */
  chonKhop(w) {
    const p = w.player, sk = w.boss.sk, H = this.p; let g = null, gs = 1e9;
    for (const n of sk.treat) {
      const d = hyp(n.x - p.x, n.z - p.z) - n.r; let s; if (n.st === ST.STIFF) s = d - (H.ban ? 6 : 3) * Math.min(2, sk.ripeBeside(n)) + (n.hp / n.max) * 3 + (n.armor > 0 ? 2 : 0); else if (n.st === ST.RIPE && !w.boss.finale && n.heat < 0.36 && !(n.plaster > 0) && H.tham > 2) s = d - 5 - 2 * sk.ripeBeside(n); else continue;
      if (n === this.g) s -= 1.5; if (s < gs) { gs = s; g = n; }
    }
    return this.g = g;
  }
  /** Có khớp khóa đứng chắn giữa súng và khớp n không. */
  vuong(w, n) { const p = w.player; for (const q of w.boss.sk.treat) if (q.st === ST.LOCK && segDist(q.x, q.z, p.x, p.z, n.x, n.z).d < q.r * 0.75) return true; return false; }
  /** Chỗ đứng sau khi đi: vừa tầm khớp muốn bắn, lượn quanh chứ không đứng yên, tránh góc sân, không húc vào thân. */
  cho(w, mx, mz, luot, g, dich) {
    const p = w.player, B = w.arena, H = this.p, k = luot ? LUOT : DI * 0.34, x = clamp(p.x + mx * k, -B.hw + 0.5, B.hw - 0.5), z = clamp(p.z + mz * k, -B.hd + 0.5, B.hd - 0.5); let s = (Math.abs(x) / B.hw) ** 6 * 7 + (Math.abs(z) / B.hd) ** 6 * 7;
    if (dich) s += hyp(dich.x - x, dich.z - z) * 2;
    else if (g) { const d = hyp(g.x - x, g.z - z) - g.r; s += Math.abs(d - H.xa) * (d < H.xa ? 0.9 : 1.5); s -= angDiff(Math.atan2(p.z - g.z, p.x - g.x), Math.atan2(z - g.z, x - g.x)) * this.ben * 1.6; }
    if (!luot) for (const n of w.boss.sk.nodes) if (n.y - n.r < 1.4) { const d = hyp(n.x - x, n.z - z) - n.r * 0.82 - p.r; if (d < 0.5) s += (0.5 - d) * 5; }
    for (const m of w.minions.list) { if (m.type === 'con' || m.born > 0) continue; const d = hyp(m.x - x, m.z - z); if (m.type === 'bam') { if (H.tham > 3 && d < 3 && m.on == null) s -= (3 - d) * 0.8; } else if (m.on == null && d < 2.6) s += (2.6 - d) * 4; }
    if (H.ban) for (const q of w.oils) { const d = hyp(q.x - x, q.z - z); if (d < 3) s -= (3 - d) * 0.3; } return s;
  }
  /** Đạp chưa? Mới tập thấy chín là đạp; vừa thì gom cho được bốn; giỏi thì gom hết, chỉ đạp sớm khi chuỗi sắp nguội, sắp chết hoặc sắp dính đòn không né được. */
  nenDap(w, dau) {
    const p = w.player, b = w.boss, H = this.p, t = p.racTarget(); if (!t || (this.chinT < H.cho && !b.finale)) return false; if (b.finale) return true;
    const chuoi = b.sk.wave(t.i, w.mods.chainJump), N = chuoi.length, con = b.active.length; let nguoi = 1; for (const c of chuoi) { const n = b.sk.nodes[c.i]; if (n.st === ST.RIPE && !(n.plaster > 0)) nguoi = Math.min(nguoi, n.heat); }
    if (N >= Math.min(H.tham, con)) return true; const banNo = p.target?.n && chuoi.some(c => c.i === p.target.n.i);
    if (nguoi < (H.ban ? (banNo ? 0.1 : 0.2) : 0.24)) return true; if (p.hp <= 2 && N >= 2) return true; return H.tham > 2 && dau > 0.7 && N >= 3;
  }
  nenThuoc(w, g) {
    const R = w.remedy, p = w.player; if (!R || !R.ready() || !g || w.mode !== 'play') return false; const d = hyp(g.x - p.x, g.z - p.z) - g.r; if (d > 10.5) return false;
    let nen = false; const quat = (r, half) => { let c = 0; for (const n of w.boss.sk.treat) if ((n.st === ST.STIFF || n.st === ST.RIPE) && hyp(n.x - p.x, n.z - p.z) < r + n.r && Math.abs(angDiff(p.aim, Math.atan2(n.z - p.z, n.x - p.x))) < half) c++; return c; }, cuc = w.minions.list.filter(m => m.type !== 'con' && hyp(m.x - p.x, m.z - p.z) < 8).length;
    if (R.id === 'giachoi') nen = quat(9, 0.5) + cuc * 0.6 >= 2; else if (R.id === 'caodan') nen = w.boss.ripe >= 2 || quat(12, 3.2) >= 3; else if (R.id === 'daugio') nen = d < 4.5 && quat(6, 0.6) >= 2; else if (R.id === 'danong') nen = g.st === ST.STIFF && d < 9;
    else if (R.id === 'kimcham') { const k = R.items.find(i => i.kind === 'kim' && i.st === 'cam'); nen = !k || (k.node != null && w.boss.sk.path(k.node, g.i).length >= 4); } else nen = d < 8;
    return nen && this.rnd() < this.p.thuoc * 0.6 + (this.p.thuoc === 1 ? 0.4 : 0);
  }
}
const KHONG = [0, 0], RONG = [];
const khong = () => ({ mx: 0, mz: 0, ax: 0, az: -1, auto: true, fire: true, rac: false, dash: false, remedy: false });
