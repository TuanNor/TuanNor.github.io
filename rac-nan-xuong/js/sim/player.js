// Người chơi: chạy, lướt, ngắm, bắn, nhảy đạp. (Studio Đỏ - combat giữ file này)
import { clamp, damp, hyp, lerp, sat, angDiff, angDamp, segDist } from '../core/math.js';
import { ST, LUAT, soften, ripen } from './spine.js';

export const NC = { // số gốc của người chơi
  HP: 5, SPEED: 8, ACC: 18, R: 0.45,
  DASH_LEN: 7.2, DASH_T: 0.26, DASH_IF: 0.32, DASH_CD: 0.8,
  GUN_RATE: 9, GUN_DMG: 5, GUN_RANGE: 13, GUN_SPEED: 34, GUN_SPREAD: 0.035,
  NEAR: 1.5, VUA: 6, FAR: 0.68,        // độ mềm mỗi viên: kề súng ×1,5 · viên bay 6 m ×1 · hết tầm ×0,68
  GHI: 0.35, GHI_R: 1.9,               // áp súng vào khớp dưới 1,9 m thì đầu súng rung nhanh thêm tới 35%
  RAC_RANGE: 10, LEAP_T: 0.36, LEAP_SLOW: 0.35, HURT_IF: 1.3,
  XUYEN: 0.9,                          // khớp chín còn nóng trên mức này thì đạn xuyên qua để tới khớp cứng phía sau
  NAY: 0.3,                            // toa Đầu Rung Đôi: viên đã nảy một lần thì còn mềm chừng này phần, không lây sang bên
  CONE: 0.2,                           // ngắm tay: lệch chừng này (tang góc) thì đạn vẫn được bẻ vào khớp
  XOAY: 22, GIU: 0.25, QUAN_TINH: 2,   // tự ngắm: tốc độ xoay súng · giữ mục tiêu ít nhất mấy giây · mục tiêu mới phải hơn hẳn mấy mét mới đổi
};
const BUF = { dash: 0.18, rac: 0.4, remedy: 0.25 };      // bấm sớm chừng này giây vẫn được nhớ
const vat = t => (t ? t.m || t.n || t.t : null);         // mục tiêu {m: Cục Đau} | {n: khớp} | {t: vật khác} -> chính vật đó
/** Đạn bay d mét thì mềm bao nhiêu phần. */
export const doMem = (d, tam = NC.GUN_RANGE) => (d < NC.VUA ? lerp(NC.NEAR, 1, sat((d - 0.6) / (NC.VUA - 0.6))) : lerp(1, NC.FAR, sat((d - NC.VUA) / (tam - NC.VUA))));

export class Player {
  constructor(w) {
    this.w = w; this.x = 0; this.z = 8; this.y = 0; this.vx = 0; this.vz = 0; this.r = NC.R;
    this.hpMax = Math.max(1, NC.HP + w.mods.hpMax); this.hp = this.hpMax;
    this.face = -Math.PI / 2; this.aim = -Math.PI / 2;
    this.dashT = 0; this.dashCd = 0; this.dashA = 0; this.inv = 1; this.slowT = 0;
    this.fireT = 0; this.firing = false; this.target = null; this.leap = null; this.recoil = 0; this.buf = { dash: 0, rac: 0, remedy: 0 };
    this.ghi = 0;                      // 0..1: đang ghì súng sát khớp (hình rung mạnh, tiếng rung cao lên)
    this.luot = { x: 0, z: 0, r: NC.R, t: -9 };                // chỗ đứng lúc bắt đầu cú lướt gần nhất (để biết có né sát không)
    this.dai = w.mods.dai ? { co: false, hoi: 0 } : null;             // toa Đai Lưng: co = đã nạp, sẵn sàng đỡ một đòn. Vào trận còn rỗng, phải lướt né sát một đòn mới nạp
    this.tinhT = 0;                    // > 0: tỉnh táo nhờ Trà Đá, bắn nhanh hơn
    this.giuT = 0; this.choRac = false; this.daQua = new Set(); this.mx = 0; this.mz = 0;
  }
  get busy() { return !!this.leap; }
  /** Nhớ nút bấm trong lúc thế giới đứng hình, để hết đứng là làm ngay. */
  nho(inp) { for (const k in BUF) if (inp[k]) this.buf[k] = BUF[k]; this.mx = inp.mx || 0; this.mz = inp.mz || 0; }

  step(dt, inp) {
    const w = this.w, m = w.mods;
    this.inv = Math.max(0, this.inv - dt); this.dashCd = Math.max(0, this.dashCd - dt * m.dashCd); this.tinhT = Math.max(0, this.tinhT - dt);
    this.slowT = Math.max(0, this.slowT - dt); this.recoil = damp(this.recoil, 0, 14, dt);
    for (const k in BUF) this.buf[k] = inp[k] ? BUF[k] : Math.max(0, this.buf[k] - dt);
    if (this.leap) return this.stepLeap(dt);

    // --- đạp: luôn nhận lệnh. Khớp chín còn hơi xa hoặc sắp chín thì chờ hết thời gian nhớ rồi mới báo hụt ---
    if (this.buf.rac > 0) { const t = this.racTarget(); if (t) { this.buf.rac = 0; this.choRac = false; return this.startLeap(t); } this.choRac = true; }
    else if (this.choRac) { this.choRac = false; w.emit('racFail', this.lyHut()); }
    // --- lướt ---
    let mx = inp.mx || 0, mz = inp.mz || 0; const ml = hyp(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; } this.mx = mx; this.mz = mz;
    if (this.buf.dash > 0 && this.dashCd <= 0 && this.dashT <= 0) {
      this.buf.dash = 0; this.dashT = NC.DASH_T; this.dashCd = NC.DASH_CD; this.inv = Math.max(this.inv, NC.DASH_IF); this.daQua.clear(); this.luot = { x: this.x, z: this.z, r: this.r, t: w.t };
      this.dashA = ml > 0.15 ? Math.atan2(mz, mx) : this.aim + Math.PI;
      w.emit('dash', { x: this.x, z: this.z, a: this.dashA });
    }
    if (this.dashT > 0) {
      const k = this.dashT / NC.DASH_T, sp = (NC.DASH_LEN / NC.DASH_T) * (0.45 + 1.1 * k) * m.dashLen;
      this.vx = Math.cos(this.dashA) * sp; this.vz = Math.sin(this.dashA) * sp; this.dashT -= dt;
    } else {
      const sp = NC.SPEED * m.speed * (this.slowT > 0 ? 0.5 : 1);
      this.vx = damp(this.vx, mx * sp, NC.ACC, dt); this.vz = damp(this.vz, mz * sp, NC.ACC, dt);
    }
    this.x += this.vx * dt; this.z += this.vz * dt;
    if (this.dashT <= 0) this.pushOut(); else if (m.dashSoften) this.luotQua(m.dashSoften);
    w.clampArena(this, this.r);
    if (ml > 0.1) this.face = Math.atan2(mz, mx);
    // --- ngắm và bắn ---
    this.stepAim(dt, inp);
    this.stepGun(dt, inp);
    if (this.buf.remedy > 0 && w.remedy) { if (w.remedy.ready()) { this.buf.remedy = 0; w.remedy.use(); } else if (inp.remedy) w.emit('remedyFail', { id: w.remedy.id }); }
  }

  /** Không cho đứng xuyên qua thân trùm (lướt thì xuyên được). */
  pushOut() {
    const b = this.w.boss; if (!b || b.ghost) return;
    for (const n of b.sk.nodes) {
      if (n.y - n.r > 1.4) continue;                       // phần thân ở trên cao thì chui qua được
      const dx = this.x - n.x, dz = this.z - n.z, d = hyp(dx, dz), m = n.r * 0.82 + this.r;
      if (d < m && d > 1e-4) { this.x += (dx / d) * (m - d); this.z += (dz / d) * (m - d); }
    }
  }
  /** Toa Dép Tổ Ong: lướt xuyên khớp nào thì khớp đó mềm đi (mỗi cú lướt, mỗi khớp một lần). */
  luotQua(amt) {
    const w = this.w;
    for (const n of w.boss.sk.treat) if ((n.st === ST.STIFF || n.st === ST.RIPE) && !this.daQua.has(n.i) && hyp(n.x - this.x, n.z - this.z) < n.r + this.r) { this.daQua.add(n.i); soften(w, n, amt, 'dep'); w.perk('deptoong', n); }
  }

  // ------------------------------------------------------------------ NGẮM
  stepAim(dt, inp) {
    const xa = NC.GUN_RANGE + this.w.mods.range; this.auto = !!inp.auto;
    if (inp.auto) {                                         // điện thoại không kéo ngón phải
      this.target = this.tuNgam(dt, inp, xa); const q = vat(this.target);
      if (q) this.aim = angDamp(this.aim, Math.atan2(q.z - this.z, q.x - this.x), NC.XOAY, dt);
      else if (hyp(this.mx, this.mz) > 0.1) this.aim = angDamp(this.aim, this.face, 14, dt);
    } else { this.aim = Math.atan2(inp.az, inp.ax); this.target = this.nhamTay(this.aim, xa); }
    const q = vat(this.target); this.ghi = damp(this.ghi, q && this.firing ? sat((NC.GHI_R - (hyp(q.x - this.x, q.z - this.z) - q.r - this.r)) / 1.2) : 0, 10, dt);
  }
  /** Tự ngắm. Chấm điểm bằng "mét": gần là tốt, cộng trừ theo ý định của người chơi; số nhỏ nhất thắng.
   *  Có quán tính: đang bắn cái nào thì giữ cái đó, chỉ đổi khi cái mới hơn hẳn hoặc có Cục Đau nhào tới sát người. */
  tuNgam(dt, inp, xa) {
    const w = this.w, sk = w.boss.sk, fin = w.boss.finale, cu = vat(this.target), mv = hyp(this.mx, this.mz) > 0.3 ? Math.atan2(this.mz, this.mx) : null;
    let best = null, kieu = '', bs = 1e9, cs = 1e9, gap = false; this.giuT -= dt;
    const thu = (q, k, bias, khan = false) => {
      const d = hyp(q.x - this.x, q.z - this.z) - q.r; if (d > xa) return;
      let s = Math.max(0, d) + bias; if (mv !== null) s -= 1.2 * Math.cos(angDiff(mv, Math.atan2(q.z - this.z, q.x - this.x)));   // chạy về phía nào là muốn bắn phía đó
      if (q === cu) cs = s;
      if (s < bs) { bs = s; best = q; kieu = k; gap = khan; }
    };
    for (const m of w.minions.list) {
      if (m.type === 'con' || m.trap || m.born > 0.2) continue; const ap = m.type !== 'bam' && hyp(m.x - this.x, m.z - this.z) < 3.2;     // ap = đã áp sát người
      thu(m, 'm', ap ? -6 : m.on != null ? -3 : m.type === 'phun' || m.type === 'bam' ? 1.5 : 3.5 - (m.dong || 1) * 1.1, ap);       // đám càng đông càng đáng bắn: một viên vỡ cả chùm
    }
    const chin = sk.count(ST.RIPE);
    for (const n of sk.treat) {
      if (n.st === ST.STIFF) thu(n, 'n', this.noiChuoi(n) - 6 * (1 - n.hp / n.max) + (n.plaster > 0 ? 1 : 0));   // nối dài chuỗi, làm nốt khớp đang dở
      else if (n.st === ST.RIPE && !fin) thu(n, 'n', n.plaster > 0 ? 9 : n.heat < (n === cu ? 0.85 : 0.42) ? (chin > 1 ? -5 : -2.5) : 8);                            // khớp sắp nguội thì cứu, còn nóng thì thôi
    }
    for (const t of w.targets) if (!t.off) thu(t, 't', t.bias ?? 4);
    if (best === cu) return this.target;
    if (cs < 1e9 && !gap && (this.giuT > 0 || bs > cs - NC.QUAN_TINH)) return this.target;
    this.giuT = NC.GIU; return best ? { [kieu]: best } : null;
  }
  /** Khớp cứng này giúp nối dài chuỗi tới đâu (số âm = nên bắn). Có toa Mạch Lạc thì khớp kẹp giữa cứ để đó, bắn khớp cách một. */
  noiChuoi(n) {
    const sk = this.w.boss.sk, k = sk.ripeBeside(n); if (!this.w.mods.chainJump) return -2.4 * Math.min(2, k);
    return k >= 2 ? 3 : sk.adj[n.i].some(j => sk.nodes[j].st === ST.STIFF && sk.nodes[j].armor <= 0 && sk.ripeBeside(sk.nodes[j]) > 0) ? -3 : -1.5 * k;
  }
  /** Ngắm tay (chuột, kéo ngón phải): thứ đầu tiên nằm đúng trên đường ngắm; không có thì thứ lệch ít nhất trong góc hẹp. */
  nhamTay(dir, xa) {
    const w = this.w, c = Math.cos(dir), s = Math.sin(dir); let best = null, kieu = '', bs = 1e9;
    const thu = (q, k) => {
      const dx = q.x - this.x, dz = q.z - this.z, doc = dx * c + dz * s, lech = Math.max(0, Math.abs(dz * c - dx * s) - q.r * 0.85); if (doc < 0 || hyp(dx, dz) - q.r > xa || lech > doc * NC.CONE) return;
      const d = lech > 0 ? 100 + lech / doc : doc - q.r; if (d < bs) { bs = d; best = q; kieu = k; }
    };
    for (const m of w.minions.list) if (m.type !== 'con') thu(m, 'm');
    for (const n of w.boss.sk.treat) if (n.st === ST.STIFF || n.st === ST.RIPE) thu(n, 'n');
    for (const t of w.targets) if (!t.off) thu(t, 't');
    this.lechTam = bs >= 100; return best ? { [kieu]: best } : null;
  }

  stepGun(dt, inp) {
    const w = this.w; this.fireT -= dt;
    this.firing = !!inp.fire && (!inp.auto || !!this.target);
    if (!this.firing) { this.fireT = Math.max(this.fireT, 0); return; }
    while (this.fireT <= 0) {
      this.fireT += 1 / (NC.GUN_RATE * w.mods.fireRate * (1 + NC.GHI * this.ghi) * (this.tinhT > 0 ? 1.5 : 1));
      let a = this.aim; const q = vat(this.target);
      if (q) {                                                                                   // đón đầu vật đang chạy rồi bẻ đạn vào nó
        const t = Math.min(0.3, hyp(q.x - this.x, q.z - this.z) / NC.GUN_SPEED) * 0.8, ta = Math.atan2(q.z + clamp((q.vz || 0) * t, -1.2, 1.2) - this.z, q.x + clamp((q.vx || 0) * t, -1.2, 1.2) - this.x);
        a += angDiff(a, ta) * (inp.auto ? 1 : this.lechTam ? 0.8 : 0.25);
      }
      a += (w.rng.next() - 0.5) * 2 * NC.GUN_SPREAD;
      const n = 1 + w.mods.extraShot;
      for (let i = 0; i < n; i++) w.shots.fire(this.x + Math.cos(a) * 0.9, this.z + Math.sin(a) * 0.9, a + (i - (n - 1) / 2) * 0.13);
      this.recoil = 1;
      w.emit('shoot', { x: this.x, z: this.z, a, ghi: this.ghi });
    }
  }

  // ------------------------------------------------------------------ ĐẠP
  /** Khớp chín đáng đạp nhất trong tầm: chuỗi dài nhất trước, bằng nhau thì gần nhất. */
  racTarget() {
    const w = this.w, b = w.boss, sk = b.sk; if (b.noRac || w.mode !== 'play') return null;
    if (b.finale && sk.count(ST.STIFF) > w.mods.finaleSkip) return null;
    let best = null, bs = -1e9;
    for (const n of sk.treat) {
      if (n.st !== ST.RIPE) continue;
      const d = hyp(n.x - this.x, n.z - this.z) - n.r;
      if (!b.finale && d > NC.RAC_RANGE * w.mods.racRange) continue;
      const s = sk.wave(n.i, w.mods.chainJump).length * 100 - d + (b.finale && n.id === b.def.tam ? 50 : 0);      // def.tam: khớp đẹp nhất để đạp ở RẮC toàn thân
      if (s > bs) { bs = s; best = n; }
    }
    return best;
  }
  /** Vì sao chưa đạp được: 'thieu' (pha 3 còn n khớp cứng) · 'xa' (có khớp chín nhưng ngoài tầm) · 'chuachin'. */
  lyHut() { const b = this.w.boss; return b.finale ? { ly: 'thieu', n: b.sk.count(ST.STIFF) } : { ly: b.ripe ? 'xa' : 'chuachin', n: 0 }; }
  startLeap(n) {
    const w = this.w;
    this.leap = { t: 0, x0: this.x, z0: this.z, n: n.i }; this.inv = 9; this.dashT = 0;
    n.heat = Math.max(n.heat, 0.2);
    w.slow(NC.LEAP_SLOW, NC.LEAP_T);
    w.emit('leap', { node: n.i, x: this.x, z: this.z });
  }
  stepLeap(dt) {
    const w = this.w, L = this.leap, n = w.boss.sk.nodes[L.n];
    // nhảy tính theo thời gian thật để cú đạp không bị ì khi thế giới chậm lại
    L.t += dt / (w.slowmo.t > 0 ? w.slowmo.f : 1);
    const k = clamp(L.t / NC.LEAP_T, 0, 1), top = n.y + n.r + 4.2;
    const u = k < 0.62 ? k / 0.62 * 0.8 : 0.8 + (k - 0.62) / 0.38 * 0.2;
    this.x = lerp(L.x0, n.x, u); this.z = lerp(L.z0, n.z, u);
    this.y = k < 0.62 ? top * (1 - Math.pow(1 - k / 0.62, 2)) : lerp(top, n.y + n.r * 0.7, Math.pow((k - 0.62) / 0.38, 2));
    this.aim = Math.atan2(n.z - L.z0, n.x - L.x0);
    if (k >= 1) { this.leap = null; this.landed = n.i; if (n.st === ST.STIFF) ripen(w, n, 'dap'); w.startCrack(n); }   // đang bay mà khớp kịp cứng lại thì vẫn tính là chín
  }
  /** Sau RẮC: bật xuống đất ở chỗ trống gần khớp vừa đạp, ưu tiên phía người chơi đang đẩy cần. Chuỗi N càng dài, bất tử càng lâu. */
  hopOff(n, N = 1) {
    const w = this.w, day = hyp(this.mx, this.mz) > 0.3; let best = null, bd = 1e9;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, R = n.r + 2.4, x = clamp(n.x + Math.cos(a) * R, -w.arena.hw + 1, w.arena.hw - 1), z = clamp(n.z + Math.sin(a) * R, -w.arena.hd + 1, w.arena.hd - 1);
      let pen = 0; for (const m of w.boss.sk.nodes) { const d = hyp(x - m.x, z - m.z) - m.r - this.r; if (d < 0.4) pen += 5 - d; }
      const s = pen - (day ? Math.cos(a) * this.mx + Math.sin(a) * this.mz : Math.sin(a) * 0.3);
      if (s < bd) { bd = s; best = { x, z }; }
    }
    this.x = best.x; this.z = best.z; this.y = 0; this.vx = this.vz = 0; this.inv = Math.min(1.5, 0.5 + 0.14 * N) + w.mods.racInv;
  }
}

/** Đạn súng mát-xa. */
export class Shots {
  constructor(w) { this.w = w; this.list = []; this.uid = 1; this.nay = 0; this.nhacT = -99; this.nhacN = 0; }      // nay = số viên liên tiếp nảy ra vì bắn vào khớp chưa tới lượt
  fire(x, z, a, o = {}) {
    this.list.push({ id: this.uid++, x, z, a, vx: Math.cos(a) * NC.GUN_SPEED, vz: Math.sin(a) * NC.GUN_SPEED, d: 0, dmg: NC.GUN_DMG * this.w.mods.gunDmg, r: 0.3, bounce: this.w.mods.bounce, bo: -1, ...o });
  }
  /** Trên đường bay còn lại của viên đạn có khớp nào đang chữa không. */
  sauCoKhop(s, range) {
    const c = Math.cos(s.a), n = Math.sin(s.a);
    return this.w.boss.sk.treat.some(q => { if (q.st !== ST.STIFF && q.st !== ST.RIPE) return false; const dx = q.x - s.x, dz = q.z - s.z, doc = dx * c + dz * n; return doc > 0 && doc < range - s.d + q.r && Math.abs(dz * c - dx * n) < q.r * 0.9 + s.r; });
  }
  /** Nảy liền 6 viên thì nhắc người chơi, mỗi ca nhiều nhất 3 lần. */
  demNay(nay) {
    this.nay = nay ? this.nay + 1 : 0; const w = this.w; if (this.nay < 6 || this.nhacN >= 3 || w.t - this.nhacT < 9) return;
    this.nay = 0; this.nhacN++; this.nhacT = w.t; w.emit('goiy', { text: 'Chỗ này chưa tới lượt, tìm khớp đỏ mà bắn!', dur: 3 });
  }
  step(dt) {
    const w = this.w, sk = w.boss.sk, range = NC.GUN_RANGE + w.mods.range;
    for (const s of this.list) {
      const ox = s.x, oz = s.z; s.x += s.vx * dt; s.z += s.vz * dt; s.d += NC.GUN_SPEED * dt;
      if (s.d > range || Math.abs(s.x) > w.arena.hw + 1.5 || Math.abs(s.z) > w.arena.hd + 1.5) { s.dead = true; continue; }
      let hm = null, hn = null, ht = null, bt = 2;
      for (const m of w.minions.list) {
        if (m.type === 'con' || m.dead) continue;
        const q = segDist(m.x, m.z, ox, oz, s.x, s.z); if (q.d < m.r + s.r && q.t < bt) { bt = q.t; hm = m; }
      }
      for (const n of sk.treat) {
        if (n.st === ST.CURED || n.i === s.bo || (n.st === ST.RIPE && (w.boss.finale || n.heat > NC.XUYEN))) continue;      // khớp chín đang nóng đầy (hoặc pha 3, không nguội nữa) thì đạn xuyên qua, không phí viên nào
        const q = segDist(n.x, n.z, ox, oz, s.x, s.z); if (q.d < n.r * 0.82 + s.r && q.t < bt) { bt = q.t; hn = n; hm = null; }
      }
      for (const t of w.targets) {
        if (t.off) continue;
        const q = segDist(t.x, t.z, ox, oz, s.x, s.z); if (q.d < t.r + s.r && q.t < bt) { bt = q.t; ht = t; hm = hn = null; }
      }
      if (!hm && !hn && !ht) continue;
      if (hn?.st === ST.LOCK && (s.xuyen ||= this.sauCoKhop(s, range))) continue;                 // khớp khóa không chắn đường: phía sau còn khớp đang chữa thì đạn bay qua
      this.demNay(hn?.st === ST.LOCK);
      const amt = s.dmg * (s.bo >= 0 ? NC.NAY : doMem(s.d, range)), hx = lerp(ox, s.x, bt), hz = lerp(oz, s.z, bt);
      if (hm) w.minions.hurt(hm, amt, s.a);
      else if (ht) ht.onHit?.(ht, w, amt);
      else if (soften(w, hn, amt) === 'soft' && s.bo < 0) for (const j of sk.adj[hn.i]) { const m = sk.nodes[j]; if (m.treat && m.st === ST.STIFF && !m.armor) soften(w, m, amt * LUAT.SPLASH, 'lan'); }
      w.emit('impact', { x: hx, z: hz, a: s.a, node: hn?.i, m: hm?.id, gan: sat((NC.VUA - s.d) / (NC.VUA - 0.6)) });
      if (s.bounce > 0 && hn) {                            // toa nảy đạn: viên đạn đi tiếp sang khớp cứng kế bên
        const o = sk.adj[hn.i].map(j => sk.nodes[j]).filter(m => m.st === ST.STIFF).sort((a, b) => a.hp - b.hp)[0];
        if (o) { s.bounce--; s.bo = hn.i; s.x = hx; s.z = hz; s.a = Math.atan2(o.z - hz, o.x - hx); s.vx = Math.cos(s.a) * NC.GUN_SPEED; s.vz = Math.sin(s.a) * NC.GUN_SPEED; s.d = range * 0.6; continue; }
      }
      s.dead = true;
    }
    this.list = this.list.filter(s => !s.dead);
  }
}
