// Bài thuốc (vũ khí phụ, có hồi chiêu). (Studio Đỏ - combat giữ file này)
// Bài nào cũng có hai nhịp NẠP rồi XẢ, và một chỗ dùng khôn:
//   Giác Hơi   chén dính, hút Cục Đau lại      -> bật bốp bốp bốp      khôn: ném vào chỗ đông để gom cả đám rồi nổ
//   Cao Dán    ngấm âm ỉ, khớp chín khỏi nguội -> xé XOẸT              khôn: dán lên chuỗi đang giữ để đi đánh chỗ khác
//   Kim Châm   kim thứ nhất nằm chờ            -> kim thứ hai nối sét  khôn: cắm hai đầu xa nhau, sét càng dài càng mạnh
//   Dầu Gió    phun mát lạnh, đạn tan          -> cả mảng bừng nóng    khôn: đi xuyên màn đạn áp vào sát lưng
//   Đá Nóng    nảy, mỗi cú một nóng hơn        -> cú cuối xèo          khôn: thả vào đầu dãy khớp cứng đứng sát nhau
import { hyp, sat, lerp, angDiff, segDist } from '../core/math.js';
import { ST, soften } from './spine.js';

const GIOT = 0.4;                                             // một giọt dầu trừ mấy giây hồi (Cục Đau ra cả nhúm nên nhẹ hơn bản đầu 0,6)
const song = n => n.st === ST.STIFF || n.st === ST.RIPE;      // khớp còn chữa được
const dinh = n => n.y + n.r * 0.8;                            // mặt trên của khớp
/** Nhịp xả: khớp chín nóng lại đầy, khớp cứng thì mềm amt. */
const xa = (w, n, amt, src) => { if (n.st === ST.RIPE) { n.heat = 1; w.emit('heat', { node: n.i, amt, src }); } else soften(w, n, amt, src); };
const voQuanh = (w, x, z, r, amt) => { for (const m of w.minions.list) if (m.type !== 'con' && !m.dead && hyp(m.x - x, m.z - z) < r + m.r) w.minions.hurt(m, amt, Math.atan2(m.z - z, m.x - x)); };
const gotCuc = (w, i) => { for (const m of w.minions.list) if (m.on === i && !m.dead) w.minions.pop(m); };   // bóc mọi Cục Đau đang bám khớp i

/** Mỗi bài: use(w, R) tung ra và trả về số món; step(w, R, dt) chạy mỗi bước. R.items là vật đang sống, phần hình vẽ theo kind. */
export const BAI = {
  giachoi: {
    id: 'giachoi', ten: 'Giác Hơi', cd: 9, icon: 'chen-giac', mau: '#9fe8ff',
    mota: 'Bảy chén giác hút Cục Đau lại rồi bật bốp bốp, mềm luôn cả khớp.',
    MEM: 20, LAN: 6, CUC: 22, HUT: 3.2,
    use(w, R) {
      const p = w.player;
      for (let k = 0; k < 7; k++) R.them('chen', { x: p.x, y: 1, z: p.z, a: p.aim + (k / 6 - 0.5) * 0.9, st: 'bay', d: 0, max: 8 + (k % 2) * 2.5, node: null, m: null, k, fuse: 1.35 + k * 0.09, hut: 0 });
      return 7;
    },
    step(w, R, dt) {
      const sk = w.boss.sk, ds = w.minions.list;
      for (const c of R.items) {
        c.fuse -= dt;
        if (c.st === 'bay') {
          c.x += Math.cos(c.a) * 24 * dt; c.z += Math.sin(c.a) * 24 * dt; c.d += 24 * dt; w.clampArena(c);
          const n = sk.treat.find(n => song(n) && hyp(n.x - c.x, n.z - c.z) < n.r * 0.85 + 0.2), m = n ? null : ds.find(m => m.type !== 'con' && !m.trap && m.on == null && hyp(m.x - c.x, m.z - c.z) < m.r + 0.35);
          if (n) { c.st = 'dinh'; c.node = n.i; c.ox = c.x - n.x; c.oz = c.z - n.z; } else if (m) { c.st = 'up'; c.con = m; c.m = m.id; m.trap = true; } else if (c.d > c.max) c.st = 'dat';
          if (c.st !== 'bay') w.emit('stick', { kind: 'chen', node: c.node, m: c.m, x: c.x, y: c.y, z: c.z, a: c.a });
          continue;
        }
        if (c.st === 'dinh') { const n = sk.nodes[c.node]; c.x = n.x + c.ox; c.z = n.z + c.oz; c.y = dinh(n); }
        else if (c.st === 'up') { if (c.con.dead) { c.st = 'dat'; c.m = null; } else { c.x = c.con.x; c.z = c.con.z; c.y = 0.3; } } else c.y = 0.15;
        c.hut = Math.min(1, c.hut + dt * 4);
        for (const m of ds) { if (m.type === 'con' || m.trap || m.on != null) continue; const dx = c.x - m.x, dz = c.z - m.z, d = hyp(dx, dz); if (d < this.HUT && d > 0.3) { m.x += dx / d * 5.5 * c.hut * dt; m.z += dz / d * 5.5 * c.hut * dt; } }
        if (c.fuse > 0) continue;
        c.dead = true; if (c.con) c.con.trap = false; const truoc = w.stats.pop;
        for (const n of sk.treat) if (n.i === c.node) soften(w, n, this.MEM * R.pow, 'giac'); else if (song(n) && hyp(n.x - c.x, n.z - c.z) < n.r + 1) soften(w, n, this.LAN * R.pow, 'giac');
        if (c.node != null) gotCuc(w, c.node); voQuanh(w, c.x, c.z, 1.9, this.CUC * R.pow);
        w.emit('cupPop', { x: c.x, y: c.y, z: c.z, node: c.node, k: c.k + 1, n: 7, pop: w.stats.pop - truoc });
      }
    },
  },

  caodan: {
    id: 'caodan', ten: 'Cao Dán', cd: 10, icon: 'mieng-cao', mau: '#f2e6c8',
    mota: 'Năm miếng cao tự tìm khớp: cứng thì mềm dần, chín thì khỏi nguội.',
    MOI_GIAY: 4.6, XE: 12, DAI: 5,
    use(w, R) {
      const p = w.player, sk = w.boss.sk, fin = w.boss.finale;
      // Thứ tự dán: khớp chín sắp nguội, khớp cứng gần người và gần chuỗi, rồi mới tới khớp chín còn nóng.
      const diem = n => (n.st === ST.RIPE ? (fin ? 99 : n.heat < 0.45 ? -20 + n.heat : 20 + n.heat) : hyp(n.x - p.x, n.z - p.z) - n.r - 2 * sk.ripeBeside(n)) + (n.plaster > 0 ? 30 : 0);
      const T = sk.treat.filter(song).sort((a, b) => diem(a) - diem(b));
      for (let k = 0; k < 5 && T.length; k++) R.them('cao', { x: p.x, y: 1.2, z: p.z, x0: p.x, z0: p.z, st: 'bay', to: T[k % T.length].i, node: null, bay: 0, dur: 0.38 + k * 0.07, le: (k - 2) * 1.1, life: this.DAI, lifeMax: this.DAI, nhip: 0 });
      return T.length ? 5 : 0;
    },
    step(w, R, dt) {
      const sk = w.boss.sk;
      for (const c of R.items) {
        const n = sk.nodes[c.to];
        if (c.st === 'bay') {
          c.bay += dt / c.dur; const k = Math.min(1, c.bay), v = Math.sin(k * Math.PI), a = Math.atan2(n.z - c.z0, n.x - c.x0); c.a += 14 * dt;
          c.x = lerp(c.x0, n.x, k) - Math.sin(a) * c.le * v; c.z = lerp(c.z0, n.z, k) + Math.cos(a) * c.le * v; c.y = lerp(1.2, dinh(n), k) + v * 2.2;
          if (k >= 1) { c.st = 'dan'; c.node = n.i; w.emit('stick', { kind: 'cao', node: n.i, m: null, x: c.x, y: c.y, z: c.z, a: c.a }); }
          continue;
        }
        c.x = n.x; c.z = n.z; c.y = dinh(n); c.life -= dt; n.plaster = Math.max(n.plaster, c.life);
        if (n.st === ST.STIFF && (c.nhip -= dt) <= 0) { c.nhip += 0.2; soften(w, n, this.MOI_GIAY * 0.2 * R.pow, 'cao'); }
        if (c.life > 0 && n.st !== ST.CURED) continue;
        c.dead = true; const chin = n.st === ST.RIPE; gotCuc(w, n.i); if (song(n)) xa(w, n, this.XE * R.pow, 'cao');
        w.emit('patchPeel', { node: n.i, x: c.x, y: c.y, z: c.z, ripe: chin });
      }
    },
  },

  kimcham: {
    id: 'kimcham', ten: 'Kim Châm', cd: 4.5, icon: 'cay-kim', mau: '#dfe8ff',
    mota: 'Kim xuyên mọi khớp trên đường bay. Cắm đủ hai kim thì sét nối nhau.',
    XUYEN: 18, SET: n => 15 + 6.5 * n, TAM: 17, DAI: 11,      // sét: mỗi khớp mềm 15 + 6,5 × số khớp trên đường sét
    use(w, R) {
      const p = w.player, cu = R.items.find(i => i.kind === 'kim' && i.st === 'cam');
      R.them('kim', { x: p.x, y: 1.1, z: p.z, a: this.nham(w, p, cu), st: 'bay', d: 0, qua: new Set(), k: 0, node: null, life: this.DAI, lifeMax: this.DAI, pair: null, nap: 0 }); return 1;
    },
    /** Các khớp nằm trên đường bay, gần trước xa sau. */
    duong(w, x, z, a, qua) {
      const c = Math.cos(a), s = Math.sin(a), out = [];
      for (const n of w.boss.sk.treat) { if (!song(n) || qua?.has(n.i)) continue; const dx = n.x - x, dz = n.z - z, doc = dx * c + dz * s; if (doc > 0 && doc < this.TAM && Math.abs(dz * c - dx * s) < n.r * 0.8 + 0.2) out.push({ doc, n }); }
      return out.sort((a, b) => a.doc - b.doc);
    },
    /** Chỉnh nhẹ hướng ném quanh tay người chơi (điện thoại: cả vòng) để xuyên được nhiều khớp nhất và nối với kim kia được dài nhất. */
    nham(w, p, cu) {
      const sk = w.boss.sk, hep = p.auto ? Math.PI : 0.12; let best = p.aim, bs = -1e9;
      const thu = a => {
        const lech = Math.abs(angDiff(p.aim, a)); if (lech > hep) return; const L = this.duong(w, p.x, p.z, a); if (!L.length) return;
        const cuoi = L[L.length - 1].n.i, s = L.length + (cu && cuoi !== cu.node ? 1.2 * sk.path(cu.node, cuoi).filter(i => song(sk.nodes[i])).length : 0) - lech * 0.5; if (s > bs) { bs = s; best = a; }
      };
      thu(p.aim); for (const n of sk.treat) if (song(n)) thu(Math.atan2(n.z - p.z, n.x - p.x)); return best;
    },
    step(w, R, dt) {
      const sk = w.boss.sk, cam = [];
      for (const c of R.items) {
        if (c.kind === 'set') { this.giat(w, R, c, dt); continue; }
        if (c.st === 'bay') this.bay(w, R, c, dt);
        else { const n = sk.nodes[c.node]; c.x = n.x; c.z = n.z; c.y = dinh(n); c.life -= dt; if (c.life <= 0 && !c.pair) { c.dead = true; w.emit('needleDrop', { x: c.x, y: c.y, z: c.z }); } else cam.push(c); }
      }
      if (cam.length < 2 || R.items.some(i => i.kind === 'set')) return;
      const [A, B] = cam; A.pair = B.id; B.pair = A.id; A.nap = B.nap = Math.min(1, B.nap + dt / 0.3); if (B.nap < 1) return;
      const path = sk.path(A.node, B.node), n = path.filter(i => song(sk.nodes[i])).length, dur = Math.min(1.2, 0.18 + 0.1 * path.length);
      R.them('set', { path, seg: 0, dur, n, k: 0, qua: -1, x: A.x, y: A.y, z: A.z }); w.emit('zapStart', { path, n, dur });
    },
    bay(w, R, c, dt) {
      const ox = c.x, oz = c.z; c.x += Math.cos(c.a) * 60 * dt; c.z += Math.sin(c.a) * 60 * dt; c.d += 60 * dt;
      for (const m of w.minions.list) if (m.type !== 'con' && !m.dead && segDist(m.x, m.z, ox, oz, c.x, c.z).d < m.r + 0.3) w.minions.hurt(m, 20 * R.pow, c.a);
      for (const n of w.boss.sk.treat) {
        if (!song(n) || c.qua.has(n.i) || segDist(n.x, n.z, ox, oz, c.x, c.z).d > n.r * 0.8 + 0.2) continue;
        c.qua.add(n.i); c.k++; soften(w, n, this.XUYEN * R.pow, 'kim'); w.emit('needlePierce', { node: n.i, x: n.x, y: dinh(n), z: n.z, a: c.a, k: c.k });
        if (this.duong(w, c.x, c.z, c.a, c.qua).length) continue;                                                      // phía trước còn khớp thì bay tiếp
        c.st = 'cam'; c.node = n.i; c.x = n.x; c.z = n.z; c.y = dinh(n); const cu = R.items.find(i => i !== c && i.kind === 'kim' && i.st === 'cam' && i.node === n.i); if (cu) { cu.dead = true; w.emit('needleDrop', { x: cu.x, y: cu.y, z: cu.z }); }
        w.emit('stick', { kind: 'kim', node: n.i, m: null, x: c.x, y: c.y, z: c.z, a: c.a }); return;
      }
      if (c.d > this.TAM) { c.dead = true; if (!c.k) R.hoi(this.cd * 0.6); w.emit('needleMiss', { x: c.x, y: 1, z: c.z }); }   // trượt hoàn toàn thì được bù hơn nửa thời gian hồi
    },
    giat(w, R, c, dt) {
      const sk = w.boss.sk, L = c.path.length - 1; c.seg = Math.min(L, c.seg + L * dt / c.dur); const i = Math.floor(c.seg), A = sk.nodes[c.path[i]], B = sk.nodes[c.path[Math.min(L, i + 1)]], f = c.seg - i;
      c.x = lerp(A.x, B.x, f); c.z = lerp(A.z, B.z, f); c.y = lerp(dinh(A), dinh(B), f);
      while (c.qua < i) { const n = sk.nodes[c.path[++c.qua]]; if (!song(n)) continue; c.k++; gotCuc(w, n.i); xa(w, n, this.SET(c.n) * R.pow, 'set'); voQuanh(w, n.x, n.z, n.r + 1.2, 16 * R.pow); w.emit('zapHit', { node: n.i, k: c.k, n: c.n }); }
      if (c.seg >= L) { c.dead = true; for (const q of R.items) if (q.kind === 'kim' && q.pair) q.dead = true; w.emit('zapEnd', { n: c.n, x: c.x, z: c.z }); }
    },
  },

  daugio: {
    id: 'daugio', ten: 'Dầu Gió Xanh', cd: 10, icon: 'chai-dau', mau: '#7fd6c2',
    mota: 'Phun 3 giây ở tầm gần, đạn đau tan hết, rồi cả mảng lưng bừng nóng.',
    MOI_GIAY: 9, BUNG: 24, NGAM: 1.7,                        // NGAM: phun liên tục mấy giây thì khớp ngấm đầy
    use(w, R) { const p = w.player; R.them('phun', { x: p.x, y: 1.1, z: p.z, a: p.aim, r: 6.5, half: 0.52, dur: 3, nhip: 0 }); w.emit('sprayStart', { dur: 3 }); return 1; },
    step(w, R, dt) {
      const p = w.player, sk = w.boss.sk;
      for (const c of R.items) {
        c.a = p.aim; c.x = p.x + Math.cos(c.a) * 0.8; c.z = p.z + Math.sin(c.a) * 0.8; const trong = (q, r) => { const dx = q.x - p.x, dz = q.z - p.z, d = hyp(dx, dz); return d < c.r + r * 0.6 && Math.abs(angDiff(c.a, Math.atan2(dz, dx))) < c.half + Math.asin(Math.min(1, r / Math.max(d, 0.1))); };
        for (const h of w.hz.list) if (h.type === 'bolt' && !h.dead && trong(h, h.r)) { h.dead = true; w.emit('dissolve', { x: h.x, z: h.z }); }
        for (const m of w.minions.list) if (m.type !== 'con' && m.on == null && trong(m, m.r)) { if (!(m.oilT > 0)) w.emit('slip', { id: m.id, x: m.x, z: m.z }); m.oilT = 2; m.vx += Math.cos(c.a) * 40 * dt; m.vz += Math.sin(c.a) * 40 * dt; }
        if ((c.nhip -= dt) <= 0) { c.nhip += 0.1; for (const n of sk.treat) if (song(n) && trong(n, n.r)) { soften(w, n, this.MOI_GIAY * 0.1 * R.pow, 'dau'); n.ngam = Math.min(1, n.ngam + 0.1 / this.NGAM); } }
        if (c.t < c.dur) continue;
        c.dead = true; const T = sk.treat.filter(n => n.ngam > 0); w.emit('sprayEnd', { n: T.length });
        T.forEach((n, k) => R.sau(0.12 + k * 0.05, () => { const g = n.ngam; n.ngam = 0; if (!song(n)) return; gotCuc(w, n.i); xa(w, n, this.BUNG * g * R.pow, 'dau'); w.emit('soakBurst', { node: n.i, ngam: g, k: k + 1, n: T.length }); }));
      }
    },
  },

  danong: {
    id: 'danong', ten: 'Đá Nóng', cd: 9, icon: 'hon-da', mau: '#ff8a3c',
    mota: 'Ba viên đá nảy từ khớp này sang khớp kia, càng nảy càng nóng.',
    MEM: n => 4 + 2.1 * n, NAY: 7, NHAY: 2.6,                 // cú nảy thứ n làm mềm bao nhiêu · tối đa mấy cú · nhảy được khe hở mấy mét
    use(w, R) {
      const p = w.player, dau = w.boss.sk.treat.filter(song).map(n => ({ n, s: hyp(n.x - p.x, n.z - p.z) - n.r + 5 * Math.abs(angDiff(p.aim, Math.atan2(n.z - p.z, n.x - p.x))) + (n.st === ST.RIPE ? 6 : 0) })).sort((a, b) => a.s - b.s);
      for (let k = 0; k < 3; k++) { const c = R.them('da', { x: p.x, y: 1.2, z: p.z, n: 0, hot: 0, k: 0, node: null, m: null, da: new Set() }); this.nem(c, dau.length ? dau[k % dau.length].n : null, null, 0.3 + k * 0.08); if (!dau.length && !this.ke(w, R, c)) c.dead = true; }
      return 3;
    },
    nem(c, n, m, dur) { c.x0 = c.x; c.y0 = c.y; c.z0 = c.z; c.den = n || m; c.node = n ? n.i : null; c.m = m ? m.id : null; c.k = 0; c.dur = dur; },
    /** Chọn chỗ nảy kế: khớp chưa chạm, gần nhất, ưu tiên khớp cứng và khớp chưa có viên nào nhắm; hết khớp thì nhảy lên đầu Cục Đau. */
    ke(w, R, c) {
      let best = null, bs = 1e9, laCuc = false; const nham = i => R.items.some(q => q !== c && q.kind === 'da' && q.node === i);
      for (const n of w.boss.sk.treat) { if (!song(n) || c.da.has(n)) continue; const g = hyp(n.x - c.x, n.z - c.z) - n.r - (c.node != null ? c.den.r : 0); if (g > this.NHAY) continue; const s = g + (n.st === ST.RIPE ? 2 : 0) + (nham(n.i) ? 0.8 : 0) + w.rng.next() * 0.5; if (s < bs) { bs = s; best = n; } }
      if (!best) for (const m of w.minions.list) { if (m.type === 'con' || m.dead || m.on != null || c.da.has(m)) continue; const d = hyp(m.x - c.x, m.z - c.z); if (d < 4.5 && d < bs) { bs = d; best = m; laCuc = true; } }
      if (!best) return false; this.nem(c, laCuc ? null : best, laCuc ? best : null, 0.2 + Math.min(0.16, hyp(best.x - c.x, best.z - c.z) * 0.035)); return true;
    },
    step(w, R, dt) {
      for (const c of R.items) {
        if (c.dead) continue; const q = c.den, la = c.node != null; c.k = Math.min(1, c.k + dt / c.dur); c.a += 9 * dt;
        c.x = lerp(c.x0, q.x, c.k); c.z = lerp(c.z0, q.z, c.k); c.y = lerp(c.y0, la ? dinh(q) + 0.2 : 0.8, c.k) + Math.sin(c.k * Math.PI) * 1.5;
        if (c.k < 1) continue;
        c.n++; c.hot = sat(c.n / this.NAY); c.da.add(q); w.emit('stoneHit', { node: c.node, m: c.m, x: c.x, y: c.y, z: c.z, n: c.n, hot: c.hot });
        if (la) { gotCuc(w, q.i); if (song(q)) soften(w, q, this.MEM(c.n) * R.pow, 'da'); } else if (!q.dead) w.minions.hurt(q, 20 * R.pow, c.a);
        if (c.n < this.NAY && this.ke(w, R, c)) continue;
        c.dead = true; const r = 1.6 + c.hot; voQuanh(w, c.x, c.z, r, 14 * R.pow); for (const n of w.boss.sk.treat) if (n !== q && song(n) && hyp(n.x - c.x, n.z - c.z) < n.r + r * 0.6) soften(w, n, this.MEM(c.n) * 0.5 * R.pow, 'da');
        w.emit('stoneEnd', { x: c.x, y: c.y, z: c.z, n: c.n, hot: c.hot, r });
      }
    },
  },
};

export class Remedy {
  constructor(w, id) {
    this.w = w; this.def = BAI[id] || BAI.giachoi; this.id = this.def.id; this.items = []; this.hen = []; this.uid = 1;
    this.chargeMax = 1 + w.mods.remedyCharge; this.charge = this.chargeMax; this.cd = 0;      // cd: còn mấy giây nữa thì có thêm một lần dùng
  }
  ready() { return this.charge > 0; }
  get cdMax() { return this.def.cd * this.w.mods.remedyCd; }
  get pow() { return this.w.mods.remedyPow; }
  them(kind, o) { const i = { kind, id: this.uid++, t: 0, a: 0, ...o }; this.items.push(i); return i; }
  sau(t, lam) { this.hen.push({ t, lam }); }
  use() {
    if (!this.ready()) return; const p = this.w.player; this.charge--; if (this.cd <= 0) this.cd = this.cdMax;
    const n = this.def.use(this.w, this); this.w.stats.remedy = (this.w.stats.remedy || 0) + 1; this.w.emit('remedy', { id: this.id, x: p.x, z: p.z, a: p.aim, n });
  }
  oil(n = 1) { this.hoi(GIOT * n * this.w.mods.oilGain); }
  hoi(s) {
    if (this.charge >= this.chargeMax) return; this.cd -= s; if (this.cd > 0) return;
    this.charge++; this.cd = this.charge < this.chargeMax ? this.cdMax : 0; this.w.emit('remedyReady', { id: this.id });
  }
  step(dt) {
    if (!this.w.mods.oilOnly || this.w.boss.finale) this.hoi(dt);                             // toa Thuốc Đắng: chỉ hồi nhờ giọt dầu; riêng pha 3 ít Cục Đau nên vẫn tự hồi
    for (const i of this.items) i.t += dt; this.def.step(this.w, this, dt); this.items = this.items.filter(i => !i.dead);
    for (const h of this.hen) if ((h.t -= dt) <= 0) h.lam(); this.hen = this.hen.filter(h => h.t > 0);
  }
  /** Đổi pha: dọn mọi thứ đang bay, đang dính. */
  clear() { for (const m of this.w.minions.list) m.trap = false; this.items = []; this.hen = []; }
}
