// Người chơi. Ca 1-6: ông thầy nắn xương, người thật 7,3 đầu, áo blouse dài vạt, băng đô đỏ, súng mát-xa quá khổ. Màn kết (b7): Anh Tám tí hon cầm lại khẩu súng đó. (Studio Đỏ - họa sĩ giữ)
// Máy quay nhìn từ trên xuống và người chơi hầu như quay lưng về phía ta, nên thứ phải đọc được là: vai, vạt áo, hai đuôi băng đô, và hướng súng.
import { THREE, toon, MAU } from './toon.js';
import { Roi, DayMem, truc, cau, nhong, hop, non, tru, vanh, ong, tam } from './roi.js';
import { HINH, TAM } from './fx.js';
import { damp, angDiff, angDamp, sat, lerp, smooth, clamp, TAU } from '../core/math.js';

const V = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), U = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4(), TX = new THREE.Vector3(), TZ = new THREE.Vector3();
const DAO = 0xe9ae84, TOC = 0x2a1c1e, TRANG = 0xffffff, DO = 0xe0322f, QUAN = 0x35506b, XANH = 0x4fc3ff, XAM = 0x2b3140;

// ------------------------------------------------------------ HÌNH KHỐI
/** Vạt áo: ống loe hở trước, hai mặt, mềm dần từ eo xuống gấu. */
function vatAo(R, r1, r2, h, mau, ho = 0.7) {
  const g = new THREE.CylinderGeometry(r1, r2, h, 14, 3, true, Math.PI / 2 + ho / 2, TAU - ho).translate(0, -h / 2, 0), P = g.attributes.position, n = P.count, p = [], N = [], I = [];
  for (const [k, d] of [[1, 0], [0.9, 1]]) for (let i = 0; i < n; i++) { p.push(P.getX(i) * k, P.getY(i), P.getZ(i) * k); const s = d ? -1 : 1; N.push(g.attributes.normal.getX(i) * s, 0, g.attributes.normal.getZ(i) * s); }
  for (let i = 0; i < g.index.count; i += 3) { const [a, b, c] = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)]; I.push(a, b, c, n + a, n + c, n + b); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setIndex(I); R.them('hong', o, mau, { noi: 'vat', f: (x, y) => smooth(sat(-y / h)) });
}
/** Súng mát-xa: thân dọc trục x, tay cầm ở gốc, năm kiểu đầu theo bài thuốc. */
function sung(R) {
  R.khop('sung'); R.them('sung', tru(0.155, 0.17, 0.62, 12).rotateZ(-Math.PI / 2), XANH, { x: 0.24, y: 0.08 }).them('sung', tru(0.178, 0.178, 0.13, 12).rotateZ(-Math.PI / 2), TRANG, { x: 0.12, y: 0.08 }).them('sung', cau(0.15, 0.165, 0.165, 10, 7), XAM, { x: -0.1, y: 0.08 }).them('sung', nhong(0.062, 0.3, 10).rotateZ(Math.PI / 2), XAM, { x: 0, y: -0.17, rz: 0.16 }).them('sung', tru(0.1, 0.13, 0.12, 14).rotateZ(-Math.PI / 2), TRANG, { x: 0.6, y: 0.08 }).them('sung', nhong(0.045, 0.16, 8).rotateZ(Math.PI / 2), XAM, { x: 0.42, y: -0.13 });
  R.khop('piston', 'sung', 0.62, 0.08, 0); R.them('piston', tru(0.05, 0.05, 0.3, 10).rotateZ(-Math.PI / 2), 0xb9c4d6, { x: 0.12 });
  const d = (t, x = 0.36) => R.khop('dau_' + t, 'piston', x, 0, 0); d('bong'); R.them('dau_bong', cau(0.2, 0.2, 0.2, 12, 8), 0xf4f1ea);
  d('giachoi', 0.24); R.them('dau_giachoi', new THREE.LatheGeometry([[0.02, 0], [0.16, 0.02], [0.23, 0.13], [0.22, 0.27], [0.25, 0.33], [0.2, 0.33], [0.17, 0.26], [0.001, 0.12]].map(p => new THREE.Vector2(...p)), 12).rotateZ(-Math.PI / 2), 0x9fe0ff, { sang: 0.12 });
  d('caodan', 0.28); R.them('dau_caodan', hop(0.12, 0.36, 0.42, 0.05, 1), 0xf0dcb8).them('dau_caodan', hop(0.05, 0.2, 0.24, 0.02, 1), 0xc99a62, { x: 0.07, vien: false }); d('kimcham', 0.2); R.them('dau_kimcham', tru(0.1, 0.13, 0.14, 12).rotateZ(-Math.PI / 2), 0xb9c4d6).them('dau_kimcham', non(0.055, 0.85, 8).rotateZ(-Math.PI / 2), 0xe8eef8, { x: 0.05 });
  d('daugio', 0.26); R.them('dau_daugio', tru(0.07, 0.15, 0.2, 12).rotateZ(-Math.PI / 2), 0xe8eef8).them('dau_daugio', tru(0.1, 0.1, 0.34, 12), 0x1f7a48, { x: -0.62, y: 0.33 }).them('dau_daugio', tru(0.05, 0.05, 0.1, 10), 0xe8eef8, { x: -0.62, y: 0.55 }); d('danong', 0.32); R.them('dau_danong', cau(0.21, 0.17, 0.21, 9, 6), 0x4a4552).them('dau_danong', vanh(0.2, 0.022, 20, 6).rotateX(Math.PI / 2), 0xff8a3c, { vien: false, sang: 0.6 });
}
const DANG = {
  // Mốc theo chiều cao 1,75 m: háng 0,93 · gối 0,49 · vai 1,44 · cằm 1,52; đầu cao 0,24 (7,3 đầu)
  thay: { hang: 0.92, dui: 0.44, ong: 0.42, vaiY: 0.5, vaiZ: 0.185, hongZ: 0.092, bap: 0.31, cang: 0.28, coY: 0.58, vat: 0.44, buoc: 1, co: 1, sungY: 0.33,
    dung(R) {
      R.khop('hong'); R.khop('vat', 'hong', 0, -0.44, 0); R.khop('than'); R.khop('dau');
      R.them('hong', cau(0.13, 0.12, 0.15), TRANG, { y: 0.02 }); vatAo(R, 0.155, 0.29, 0.46, TRANG);
      R.them('than', cau(0.135, 0.22, 0.165, 10, 7), TRANG, { y: 0.14 }).them('than', cau(0.15, 0.2, 0.215, 12, 8), TRANG, { y: 0.37 }).them('than', cau(0.07, 0.12, 0.07, 7, 6), 0x9cc3ec, { x: 0.105, y: 0.42, vien: false }).them('than', tru(0.055, 0.062, 0.12, 10), DAO, { y: 0.54 });
      for (const b of [-1, 1]) R.them('than', cau(0.085, 0.085, 0.085, 9, 6), TRANG, { y: 0.5, z: b * 0.17 }).them('than', tam([[-0.09, 0.03], [0.05, 0.03], [0.09, 0.1], [-0.07, 0.11]], 0.02, 0.008).rotateX(b * Math.PI / 2), TRANG, { y: 0.56, z: 0, x: 0.01 });
      R.them('than', nhong(0.026, 0.15, 8).rotateY(Math.PI / 2), XANH, { x: -0.146, y: 0.36, vien: false }); for (const [y, z] of [[0.385, 0.085], [0.335, 0.085], [0.385, -0.085], [0.335, -0.085]]) R.them('than', cau(0.02, 0.03, 0.03, 6, 4), XANH, { x: -0.143, y, z, vien: false });     // khúc xương thêu sau lưng
      R.them('dau', cau(0.094, 0.122, 0.084, 10, 8), DAO, { y: 0.115, x: 0.005 }).them('dau', cau(0.108, 0.1, 0.1, 10, 7), TOC, { x: -0.018, y: 0.168 }).them('dau', cau(0.06, 0.055, 0.06, 7, 6), TOC, { x: -0.06, y: 0.28 }).them('dau', vanh(0.1, 0.024, 16, 5).rotateX(Math.PI / 2), DO, { y: 0.155, sx: 1.08, rz: 0.08 }).them('dau', cau(0.036, 0.034, 0.042, 6, 5), DO, { x: -0.122, y: 0.15 });
      R.them('dau', non(0.035, 0.075, 6).rotateZ(Math.PI), TOC, { x: 0.075, y: 0.025, vien: false }); for (const b of [-1, 1]) R.them('dau', cau(0.012, 0.018, 0.013, 6, 4), TOC, { x: 0.092, y: 0.112, z: b * 0.036, vien: false }).them('dau', cau(0.018, 0.03, 0.014, 6, 4), DAO, { x: 0, y: 0.11, z: b * 0.088 });
      for (const t of ['T', 'P']) {
        R.khop('bap' + t); R.them('bap' + t, nhong(0.062, 0.24, 9), TRANG, { x: 0.14 }); R.khop('cang' + t); R.them('cang' + t, tru(0.068, 0.062, 0.1, 10).rotateZ(-Math.PI / 2), 0xe6ebf7, { x: 0.045 }).them('cang' + t, nhong(0.042, 0.18, 8), DAO, { x: 0.15 }).them('cang' + t, cau(0.062, 0.042, 0.05, 7, 5), DAO, { x: 0.3 });
        R.khop('dui' + t); R.them('dui' + t, nhong(0.085, 0.34, 9), QUAN, { x: 0.21 }); R.khop('ong' + t); R.them('ong' + t, nhong(0.064, 0.32, 9), QUAN, { x: 0.19 }); R.khop('chan' + t); R.them('chan' + t, cau(0.14, 0.055, 0.06, 9, 6), TRANG, { x: 0.05, y: 0.02 }).them('chan' + t, hop(0.27, 0.035, 0.12, 0.015, 1), 0x8fa2bd, { x: 0.05, y: -0.03, vien: false });
      }
      for (let i = 0; i < 6; i++) { R.khop('bd' + i); R.them('bd' + i, hop(0.17, 0.014, 0.07, 0.006, 1), DO, { x: 0.085 }); } return { day: [[0, 1, 2], [3, 4, 5]], dai: 0.17, neo: [-0.13, 0.15, 0.03] };
    } },
  // Anh Tám tí hon: đầu to, chân ngắn, sơ mi, cà vạt, đuôi kéo sau
  tam: { hang: 0.5, dui: 0.24, ong: 0.23, vaiY: 0.4, vaiZ: 0.2, hongZ: 0.13, bap: 0.24, cang: 0.24, coY: 0.52, vat: 0.2, buoc: 0.62, co: 1, sungY: 0.24,
    dung(R) {
      const DA = 0x96cc42, AO = 0xf6f7ff, KEM = 0xeef3bd, KAKI = 0xb08a5e, CV = 0x2f62e8, G = 0x2a2233; R.khop('hong'); R.khop('vat', 'hong', 0, -0.2, 0); R.khop('than'); R.khop('dau'); R.them('hong', cau(0.19, 0.15, 0.21), KAKI).them('than', cau(0.21, 0.27, 0.235, 12, 8), AO, { y: 0.2 }).them('than', vanh(0.13, 0.035, 18, 7).rotateX(Math.PI / 2), AO, { y: 0.44 }).them('than', tam([[0, 0.02], [0.05, -0.02], [0.07, -0.27], [0, -0.35], [-0.07, -0.27], [-0.05, -0.02]], 0.025, 0.01).rotateY(Math.PI / 2), CV, { x: 0.21, y: 0.42, rz: 0.1 });
      const mD = (x, y, z, c) => c.set(y < 0.1 ? KEM : DA); R.them('dau', cau(0.3, 0.27, 0.33, 13, 9), DA, { y: 0.24, x: -0.02 }).them('dau', cau(0.25, 0.17, 0.29, 12, 8), mD, { y: 0.17, x: 0.14 }); for (const b of [-1, 1]) { R.them('dau', cau(0.14, 0.14, 0.14, 10, 7), TRANG, { x: 0.12, y: 0.4, z: b * 0.16, sang: 0.35 }).them('dau', cau(0.03, 0.07, 0.06, 6, 4), G, { x: 0.25, y: 0.43, z: b * 0.17, vien: false }).them('dau', vanh(0.155, 0.026, 20, 6).rotateY(Math.PI / 2), G, { x: 0.2, y: 0.42, z: b * 0.17, rz: 0.3, vien: false }).them('dau', cau(0.145, 0.1, 0.15, 9, 6), DA, { x: 0.09, y: 0.49, z: b * 0.16 }); } for (const [x, z, h] of [[-0.06, 0, 0.24], [-0.18, 0.06, 0.2], [-0.16, -0.08, 0.18]]) R.them('dau', non(0.07, h, 6), 0x4d7a24, { x, z, y: 0.46, rz: 0.4 });
      for (const t of ['T', 'P']) { R.khop('bap' + t); R.them('bap' + t, nhong(0.075, 0.16, 9), AO, { x: 0.1 }); R.khop('cang' + t); R.them('cang' + t, nhong(0.052, 0.16, 8), DA, { x: 0.12 }).them('cang' + t, cau(0.085, 0.055, 0.08, 7, 5), DA, { x: 0.26 }); R.khop('dui' + t); R.them('dui' + t, nhong(0.1, 0.14, 9), KAKI, { x: 0.1 }); R.khop('ong' + t); R.them('ong' + t, nhong(0.085, 0.14, 9), KAKI, { x: 0.1 }); R.khop('chan' + t); R.them('chan' + t, cau(0.16, 0.075, 0.09, 9, 6), 0x5a3a2c, { x: 0.05, y: 0.02 }); }
      for (let i = 0; i < 6; i++) { R.khop('bd' + i); const r = 0.15 - i * 0.023; R.them('bd' + i, nhong(r, 0.16, 9), DA, { x: 0.08 }); } return { day: [[0, 1, 2, 3, 4, 5]], dai: 0.19, neo: null };
    } },
};

/** Gập hai đoạn từ gốc h tới đích f, khớp giữa lệch theo hướng (px,py,pz). Trả về điểm giữa trong k; f bị kéo lại nếu quá tầm. */
function gap2(h, f, l1, l2, px, py, pz, k) {
  let dx = f.x - h.x, dy = f.y - h.y, dz = f.z - h.z, d = Math.hypot(dx, dy, dz) || 1e-3; const m = (l1 + l2) * 0.998; if (d > m) { const s = m / d; dx *= s; dy *= s; dz *= s; d = m; f.x = h.x + dx; f.y = h.y + dy; f.z = h.z + dz; } dx /= d; dy /= d; dz /= d;
  const a = clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), -l1, l1), e = Math.sqrt(Math.max(0, l1 * l1 - a * a)), q = px * dx + py * dy + pz * dz; px -= dx * q; py -= dy * q; pz -= dz * q; const l = Math.hypot(px, py, pz) || 1; k.x = h.x + dx * a + px / l * e; k.y = h.y + dy * a + py / l * e; k.z = h.z + dz * a + pz / l * e;
}
const v3 = () => ({ x: 0, y: 0, z: 0 });
const LUOI = { drag: 3, shape: HINH.tiaV, fade: 0.5 }, KHI = { drag: 5, shape: HINH.vong, al: 0.6, fade: 0.2, sang: true };

export class PlayerView {
  constructor(stage, fx) {
    this.st = stage; this.fx = fx; this.grp = new THREE.Group(); stage.scene.add(this.grp); this.R = null; this.t = 0; this.pha = 0; this.huong = -Math.PI / 2; this.lx = this.lz = 0; this.ngoi = 0; this.dau = 0; this.nhun = { x: 0, v: 0 }; this.chanDat = [v3(), v3()]; this.vx = this.vz = this.vy = 0; this.y0 = 0; this.K = { h: v3(), k: v3(), f: v3() };
    const mk = (g, m, o) => { const q = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, ...m })); q.renderOrder = 1; stage.scene.add(q); return q; };
    this.sh = mk(new THREE.CircleGeometry(0.5, 20).rotateX(-Math.PI / 2), { color: 0x0a0812, opacity: 0.34 });
    const vg = new THREE.Shape(); vg.absarc(0, 0, 0.74, 0.16, TAU - 0.16); vg.lineTo(0.98, 0); const lo = new THREE.Path(); lo.absarc(0, 0, 0.64, 0, TAU, true); vg.holes.push(lo);        // vòng chân có mũi nhọn chỉ hướng ngắm
    this.vong = mk(new THREE.ShapeGeometry(vg, 26).rotateX(Math.PI / 2).scale(1, 1, 1), { color: 0xffffff, opacity: 0.55, side: THREE.DoubleSide });
  }
  dung(w) {
    this.D = DANG[w.boss.def.id === 'b7' ? 'tam' : 'thay']; const R = this.R = new Roi(this.grp), d = this.D.dung(R); sung(R); R.xong({ vien: 0.036, rim: 0x3c4658 }).xuyen(); this.day = d.day.map(a => new DayMem(a.map(i => R.k['bd' + i]), d.dai, { nang: d.neo ? 7 : 10, can: d.neo ? 4 : 3, day: 0.06 })); this.neo = d.neo;
  }
  /** Đặt khớp tại (x,y,z), trục y theo U, mặt quay về hướng góc a. */
  dat(b, x, y, z, a) { b.position.set(x, y, z); TX.set(Math.cos(a), 0, Math.sin(a)); TZ.crossVectors(TX, U).normalize(); TX.crossVectors(U, TZ); b.quaternion.setFromRotationMatrix(M.makeBasis(TX, U, TZ)); }
  update(dt, w) {
    if (!this.R) this.dung(w); this.grp.scale.setScalar(1); this.grp.position.set(0, 0, 0); this.grp.updateMatrixWorld(true); const p = w.player, st = this.st, K = this.R.k, D = this.D, t = (this.t += dt), nen = st.nen ? st.nen(p.x, p.z) : 0, che = w.mode, crack = che === 'crack', nhay = !!p.leap, luot = p.dashT > 0 && !crack, win = che === 'win', lose = che === 'lose', X = p.x, Z = p.z, Y = p.y + nen;
    const vx = crack || lose ? 0 : p.vx, vz = crack || lose ? 0 : p.vz, sp = Math.hypot(vx, vz), ma = Math.atan2(vz, vx); let a = win ? angDamp(this.aim ?? p.aim, Math.PI / 2 + Math.sin(t * 2) * 0.2, 6, dt) : p.aim; this.aim = a; this.dau = Math.max(0, this.dau - dt);
    // chân quay theo hướng chạy; chạy lùi thì giữ mặt về phía ngắm và đạp ngược
    const lui = sp > 0.8 && Math.cos(ma - a) < -0.25, dich = sp > 0.8 ? (lui ? ma + Math.PI : ma) : Math.abs(angDiff(this.huong, a)) > 0.6 || win ? a : this.huong; this.huong = angDamp(this.huong, dich, luot ? 30 : 14, dt); const amp = luot ? 0 : sat(sp / 6.5); this.pha += (lui ? -1 : 1) * sp * dt * 2.05 / D.buoc;
    // dáng đích
    const L = p.leap, k = L ? sat(L.t / 0.36) : 0, co = nhay ? (k < 0.6 ? smooth(sat(k / 0.35)) : 1 - smooth(sat((k - 0.6) / 0.2))) : 0, duoi = nhay && k >= 0.6 ? smooth(sat((k - 0.6) / 0.25)) : 0;
    const N = this.nhun; N.v += (-N.x * 420 - N.v * 24) * Math.min(dt, 1 / 40); N.x = clamp(N.x + N.v * Math.min(dt, 1 / 40), -0.5, 0.3); const ngoiD = crack ? 0.5 : luot ? 0.42 : lose ? 0.34 : win ? 0.05 + 0.1 * Math.max(0, -Math.sin(t * 9)) : this.dau > 0 ? 0.16 : 0.06 + 0.05 * amp; this.ngoi = damp(this.ngoi, ngoiD, crack ? 40 : 18, dt);
    const nay = win ? Math.max(0, Math.sin(t * 9)) * 0.28 : 0, bob = Math.abs(Math.sin(this.pha)) * 0.07 * amp + Math.sin(t * 2.6) * 0.008, cy = Y + D.hang * (1 - this.ngoi) + bob + nay + N.x * 0.5 - co * 0.05;
    let nx = 0, nz = 0; const c = Math.cos(a), s = Math.sin(a); if (luot) { nx = Math.cos(ma) * 0.95; nz = Math.sin(ma) * 0.95; } else if (nhay) { const q = lerp(-0.25, 0.35, k); nx = c * q; nz = s * q; } else if (crack) { nx = c * 0.35; nz = s * 0.35; } else if (lose) { nx = c * 1.05; nz = s * 1.05; } else { nx = (vx / 8) * 0.3 + c * 0.05; nz = (vz / 8) * 0.3 + s * 0.05; if (p.firing) { nx -= c * 0.08 * p.recoil; nz -= s * 0.08 * p.recoil; } }
    if (this.dau > 0) { const q = this.dau * 2.2; nx -= this.hx * q; nz -= this.hz * q; } this.lx = damp(this.lx, nx, luot || nhay ? 26 : 13, dt); this.lz = damp(this.lz, nz, luot || nhay ? 26 : 13, dt);
    U.set(this.lx, 1, this.lz).normalize(); const thanA = a + angDiff(a, this.huong) * 0.25, hz = Math.cos(this.huong), hs = Math.sin(this.huong), px = X - this.lx * D.hang * 0.32, pz = Z - this.lz * D.hang * 0.32;
    // thân, đầu
    this.dat(K.than, px, cy, pz, thanA); const Ux = U.x, Uy = U.y, Uz = U.z, Rx = TZ.x, Ry = TZ.y, Rz = TZ.z; const hx = px + Ux * D.coY, hy = cy + Uy * D.coY, hzz = pz + Uz * D.coY; U.set(Ux * 0.35, 1, Uz * 0.35).normalize(); this.dat(K.dau, hx, hy, hzz, a); if (lose) K.dau.rotateZ(-0.5); else if (win) K.dau.rotateZ(0.25); U.set(Ux * 0.3, 1, Uz * 0.3).normalize(); this.dat(K.hong, px, cy, pz, this.huong);
    // vạt áo trễ theo vận tốc, bung lên khi rơi
    const vy = (Y - this.y0) / Math.max(dt, 1e-3); this.y0 = Y; this.vy = damp(this.vy, clamp(vy, -30, 30), 14, dt); this.vx = damp(this.vx, vx, 9, dt); this.vz = damp(this.vz, vz, 9, dt); const lf = this.vx * hz + this.vz * hs, ls = -this.vx * hs + this.vz * hz, bay = clamp(-this.vy * 0.012, -0.1, 0.34); K.vat.position.set(-clamp(lf * 0.026, -0.18, 0.27) + 0.03 * Math.sin(this.pha * 2) * amp, -D.vat + Math.abs(lf) * 0.012 + bay, -clamp(ls * 0.026, -0.2, 0.2)); const xoe = 1 + Math.max(0, bay) * 1.6 + sat(sp / 20) * 0.25; K.vat.scale.set(xoe, 1, xoe);
    // chân
    for (let i = 0; i < 2; i++) {
      const b = i ? 1 : -1, T = i ? 'P' : 'T', q = this.K, H = q.h, F = q.f; H.x = px - hs * b * D.hongZ; H.y = cy - 0.02; H.z = pz + hz * b * D.hongZ; const ph = (((this.pha + (i ? Math.PI : 0)) % TAU) + TAU) % TAU, bu = D.buoc; let f = 0, y = 0.06, side = b * (D.hongZ + 0.02), mui = 0;
      if (nhay) { f = lerp(0.12, 0.05, k) + 0.3 * co * D.buoc; y = lerp(0.06, 0, duoi); const cao = cy - Y - D.hang; F.y = cy - (D.dui + D.ong) * lerp(lerp(0.95, 0.42, co), 1, duoi) + 0; side = b * (D.hongZ + 0.05 + 0.04 * co); F.x = X + hz * f - hs * side; F.z = Z + hs * f + hz * side; mui = duoi > 0.5 ? 0.15 : -0.5 * co; }
      else {
        if (luot) { f = (b > 0 ? 0.62 : -0.5) * bu; y = b > 0 ? 0.08 : 0.2; mui = b > 0 ? 0.3 : -0.9; }
        else if (crack) { side = b * (D.hongZ + 0.2); f = b * 0.08; } else if (lose) { side = b * (D.hongZ + 0.05); f = -0.05; } else if (win) { side = b * (D.hongZ + 0.09); y = 0.06 + nay * 1.1; }
        else if (amp > 0.05) { if (ph < Math.PI) { const u = ph / Math.PI; f = lerp(-0.42, 0.46, smooth(u)) * amp * bu; y = 0.06 + Math.sin(u * Math.PI) * lerp(0.36, 0.2, u) * amp * bu; mui = lerp(-1.1, 0.4, u) * amp; } else { const u = ph / Math.PI - 1; f = lerp(0.46, -0.42, u) * amp * bu; mui = u > 0.75 ? -(u - 0.75) * 3 * amp : 0; } } else { side = b * (D.hongZ + 0.07); f = b * 0.07; }
        F.x = X + hz * f - hs * side; F.y = Y + y; F.z = Z + hs * f + hz * side;
      }
      gap2(H, F, D.dui, D.ong, hz, 0.25, hs, q.k); K['dui' + T].position.set(H.x, H.y, H.z); truc(K['dui' + T], V.set(q.k.x - H.x, q.k.y - H.y, q.k.z - H.z), UP); K['ong' + T].position.set(q.k.x, q.k.y, q.k.z); truc(K['ong' + T], V.set(F.x - q.k.x, F.y - q.k.y, F.z - q.k.z), UP); const C = K['chan' + T]; C.position.set(F.x, F.y, F.z); C.rotation.set(0, -this.huong - b * 0.12, mui, 'YZX');
    }
    // súng: hướng theo ngắm; lúc nhảy đạp thì giơ cao quá đầu, ăn mừng thì vác vai
    const g = K.sung, giat = nhay || crack ? 0 : p.recoil * 0.2, ngang = win ? 0.28 : 0.1; let gf = 0.34, gy = D.sungY, gn = 0.03 + (p.firing ? 0.03 * Math.sin(t * 60) : 0); if (nhay) { gf = lerp(0.2, 0.12, k); gy = lerp(0.5, 0.78, k); gn = lerp(0.6, 1.3, k); } else if (crack) { gf = 0.3; gy = 0.52; gn = 0.75; } else if (luot) { gf = 0.3; gn = -0.1; } else if (win) { gf = 0.02; gy = 0.62; gn = 2.3; } else if (lose) { gf = 0.35; gy = 0.02; gn = -0.9; } else if (!p.firing && sp < 0.5) gn = -0.12;
    this.gf = damp(this.gf ?? gf, gf, 24, dt); this.gy = damp(this.gy ?? gy, gy, 20, dt); this.gn = damp(this.gn ?? gn, gn, 18, dt); g.position.set(px + Ux * this.gy + c * (this.gf - giat) - s * ngang, cy + Uy * this.gy, pz + Uz * this.gy + s * (this.gf - giat) + c * ngang); g.rotation.set(0, -a, this.gn + giat * 0.5, 'YZX'); K.piston.position.x = 0.62 + (p.firing ? 0.07 * Math.sin(t * 95) : 0);
    const thuoc = w.remedy?.id, san = w.remedy && w.remedy.cd <= 0, dau = san && K['dau_' + thuoc] ? thuoc : 'bong'; for (const n of ['bong', 'giachoi', 'caodan', 'kimcham', 'daugio', 'danong']) { const b = K['dau_' + n], v = damp(b.scale.x, n === dau ? 1 : 0.001, 16, dt); b.scale.setScalar(v); }
    g.updateMatrixWorld(true);
    for (let i = 0; i < 2; i++) { // tay phải giữ cán, tay trái đỡ thân súng; ăn mừng thì tay trái đấm lên trời, thua thì ôm lưng
      const b = i ? 1 : -1, T = i ? 'P' : 'T', q = this.K, H = q.h, F = q.f; H.x = px + Ux * D.vaiY + Rx * b * D.vaiZ; H.y = cy + Uy * D.vaiY + Ry * b * D.vaiZ; H.z = pz + Uz * D.vaiY + Rz * b * D.vaiZ; V.set(i ? 0.0 : 0.42, i ? -0.14 : -0.12, 0).applyMatrix4(g.matrixWorld); F.x = V.x; F.y = V.y; F.z = V.z;
      if (!i && win) { const u = 0.5 + 0.5 * Math.sin(t * 9); F.x = H.x - s * -0.12; F.z = H.z + c * -0.12; F.y = H.y + 0.28 + 0.28 * u; } if (!i && lose) { F.x = px - c * 0.16; F.y = cy + 0.1; F.z = pz - s * 0.16; } if (!i && luot) { F.x = H.x - Math.cos(ma) * 0.4; F.y = H.y - 0.1; F.z = H.z - Math.sin(ma) * 0.4; }
      gap2(H, F, D.bap, D.cang, Rx * b - c * 0.3, -0.9, Rz * b - s * 0.3, q.k); K['bap' + T].position.set(H.x, H.y, H.z); truc(K['bap' + T], V.set(q.k.x - H.x, q.k.y - H.y, q.k.z - H.z), UP); K['cang' + T].position.set(q.k.x, q.k.y, q.k.z); truc(K['cang' + T], V.set(F.x - q.k.x, F.y - q.k.y, F.z - q.k.z), UP);
    }
    // đuôi băng đô (hoặc đuôi thằn lằn)
    K.dau.updateMatrixWorld(true); K.hong.updateMatrixWorld(true); this.day.forEach((d, i) => { if (this.neo) V.set(this.neo[0], this.neo[1], (i ? 1 : -1) * this.neo[2]).applyMatrix4(K.dau.matrixWorld); else V.set(-0.14, 0.02, 0).applyMatrix4(K.hong.matrixWorld); d.update(dt, V, (j, f) => { f.x += -c * 6 + Math.sin(t * 7 + i * 2 + j) * 5 - this.vx * 1.2; f.z += -s * 6 + Math.cos(t * 6 + i + j) * 5 - this.vz * 1.2; }, null, UP); });
    const to = 1 + 0.45 * sat(p.y / 7); this.grp.scale.setScalar(to); this.grp.position.set(X * (1 - to), Y * (1 - to), Z * (1 - to));                 // bay càng cao càng to, vì máy quay ở xa
    if (p.inv <= 0 || che !== 'play') this.vuaDau = false; const vis = !(this.vuaDau && p.inv > 0 && p.inv < 5 && !luot && !nhay && che === 'play' && Math.floor(t * 16) % 2 === 0); this.R.hien = vis; this.R.biChe = !crack && w.boss.sk.nodes.some(n => { const z = n.z + n.r - Z; return z > -0.5 && z < 9.5 && Math.abs(n.x - X) < n.r + 3.4; });                 // đứng phía sau thân trùm (nhìn từ máy quay)
    this.sh.position.set(X, nen + 0.06, Z); this.sh.scale.setScalar(1 / (1 + p.y * 0.12)); this.sh.material.opacity = crack ? 0 : 0.34; this.vong.position.set(X, nen + 0.075, Z); this.vong.rotation.y = -a; this.vong.material.opacity = damp(this.vong.material.opacity, che === 'play' && !nhay ? 0.6 : 0, 14, dt); this.vong.material.color.set(p.dai?.co ? 0xffc21a : p.dashCd > 0 ? 0x8f9aa6 : 0xffffff);                 // vòng vàng: đai lưng đã nạp
    if (luot) this.fx.hat({ x: X, y: 0.7 + nen, z: Z, life: 0.25, s0: 0.9, s1: 0.2, al: 0.35, color: 0xffffff, shape: HINH.tron });
  }
  on(e, w) {
    const f = this.fx, c = Math.cos(e.a || 0), s = Math.sin(e.a || 0);
    if (e.type === 'shoot') { V.set(0.5, 0, 0); if (this.R) V.applyMatrix4(this.R.k.piston.matrixWorld); else V.set(e.x + c * 1.3, 1.25, e.z + s * 1.3); this.lua(f, e, V); }
    else if (e.type === 'dash') f.burst(e.x, 0.2, e.z, { n: 6, color: 0xffffff, speed: 3, up: 1.5, s0: 0.5, al: 0.6, shape: HINH.khoi, life: 0.4 });
    else if (e.type === 'hurt') { this.dau = 0.42; this.vuaDau = true; const p = w.player, dx = p.x - (e.srcX ?? p.x - Math.cos(p.aim) * -1), dz = p.z - (e.srcZ ?? p.z - Math.sin(p.aim) * -1), l = Math.hypot(dx, dz) || 1; this.hx = dx / l; this.hz = dz / l; f.burst(e.x, 1, e.z, { n: 10, color: [0xff3355, 0xffffff], speed: 7, up: 4, s0: 0.4, shape: HINH.sao, life: 0.45 }); }
    else if (e.type === 'crackStart') this.nhun.v = -7; else if (e.type === 'crackHit') this.nhun.v = e.last ? 6 : 2.4;
  }
  /** Lửa đầu nòng: viên lẻ nổ thành sao, viên chẵn phụt ba lưỡi về phía trước, kèm một vòng khí nhỏ. Ghì sát thì đầu súng ngập trong thịt nên thu lại, nhường chỗ cho vết trúng. */
  lua(f, e, m) {
    const q = e.ghi || 0, g = 1 - 0.45 * q; if ((this.phat = !this.phat)) f.tam({ hinh: TAM.no, x: m.x, y: m.y, z: m.z, s0: 0.32 * g, s1: 0.66 * g, dur: 0.07, giu: 0.5, color: 0xffc94a, sang: false, gan: 3, rot: Math.random() * TAU });
    else for (let i = -1; i <= 1; i++) { const a = e.a + i * 0.45, v = i ? 7 : 11; f._hat(LUOI, m.x + Math.cos(a) * 0.3, m.y, m.z + Math.sin(a) * 0.3, Math.cos(a) * v, 0, Math.sin(a) * v, 0.075, (i ? 1.15 : 1.7) * g, 0.7, 0, 0, i ? 0xffb63a : 0xffd97a); }
    if (this.phat && q < 0.6) f._hat(KHI, m.x, m.y, m.z, Math.cos(e.a) * 7, 0, Math.sin(e.a) * 7, 0.12, 0.3, 1.15, 0, 0, 0xfff3d6);
  }
  dispose() { this.st.scene.remove(this.grp, this.sh, this.vong); this.R?.dispose(); }
}
