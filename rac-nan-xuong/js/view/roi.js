// Đồ nghề của họa sĩ: rối khớp, khuôn mặt, dây mềm, giấy bay. (Studio Đỏ - họa sĩ giữ; ai cần cứ dùng)
// Ý chính: mọi mảnh của một nhân vật gom vào MỘT lưới, mỗi mảnh dính một khớp, nên cả cái đầu đầy đồ đạc chỉ tốn 2 lệnh vẽ (khối + viền mực).
// Quy ước hướng: +x là phía trước mặt, +y lên, +z là bên phải của con vật.
import { THREE, G, XK, MAU, toon, flat, roundBox, canvasTex } from './toon.js';
import { sat, lerp, damp, clamp, TAU } from '../core/math.js';

// ------------------------------------------------------------ KHỐI CƠ BẢN
const E = new THREE.Euler(), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), V = new THREE.Vector3(), W = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1), X1 = new THREE.Vector3(1, 0, 0);
/** Đặt khối: o = {x,y,z, rx,ry,rz, s, sx,sy,sz}. */
export function dat(g, o = {}) {
  const s = o.s ?? 1; g = g.clone(); g.applyMatrix4(M.compose(V.set(o.x || 0, o.y || 0, o.z || 0), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0)), W.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)))); return g;
}
export const cau = (rx, ry = rx, rz = rx, n = 14, m = 9) => new THREE.SphereGeometry(1, n, m).scale(rx, ry, rz);
/** Viên nhộng nằm dọc trục x, dài l (chưa tính hai đầu). */
export const nhong = (r, l, n = 10) => new THREE.CapsuleGeometry(r, l, 3, n).rotateZ(-Math.PI / 2);
export const hop = roundBox;
export const non = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n).translate(0, h / 2, 0);
export const tru = (r1, r2, h, n = 16) => new THREE.CylinderGeometry(r1, r2, h, n);
export const vanh = (R, r, n = 28, m = 8, arc = TAU) => new THREE.TorusGeometry(R, r, m, n, arc);
/** Ống uốn qua các điểm [[x,y,z],...], bán kính r (đầu) tới r2 (cuối), bịt tròn hai đầu. */
export function ong(pts, r, r2 = r, n = 20, m = 8, kin = false) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), kin), g = new THREE.TubeGeometry(c, n, 1, m, kin), P = g.attributes.position, C = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { const u = i / n; c.getPointAt(u, C); let R = lerp(r, r2, u); if (!kin) { const e = Math.min(u, 1 - u) * c.getLength(), k = u < 0.5 ? r : r2; if (e < k) R *= Math.sqrt(Math.max(0.02, 1 - (1 - e / k) ** 2)); } for (let j = 0; j <= m; j++) { const k = i * (m + 1) + j; V.fromBufferAttribute(P, k).sub(C).multiplyScalar(R).add(C); P.setXYZ(k, V.x, V.y, V.z); } }
  g.computeVertexNormals(); return g;
}
/** Tấm phẳng có bề dày, vẽ bằng các điểm [[x,y],...] trên mặt xy, đùn theo z. */
export function tam(pts, day = 0.1, bo = 0.04, cong = false) {
  const s = new THREE.Shape(); if (cong) s.setFromPoints(new THREE.SplineCurve(pts.concat([pts[0]]).map(p => new THREE.Vector2(...p))).getPoints(pts.length * 5)); else s.setFromPoints(pts.map(p => new THREE.Vector2(...p)));
  return new THREE.ExtrudeGeometry(s, { depth: day, bevelEnabled: bo > 0, bevelThickness: bo, bevelSize: bo, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -day / 2);
}
/** Nửa quả cầu rỗng úp xuống (mí mắt). */
export const chom = (r, n = 16, m = 6) => new THREE.SphereGeometry(r, n, m, 0, TAU, 0, Math.PI / 2);

/** Hàn các đỉnh trùng chỗ, cộng pháp tuyến: viền mực không hở ở cạnh cứng. */
function han(g) {
  const P = g.attributes.position, N = g.attributes.normal, I = g.index, map = new Map(), p = [], n = [], idx = [], tro = new Array(P.count);
  for (let i = 0; i < P.count; i++) { const k = Math.round(P.getX(i) * 400) + ',' + Math.round(P.getY(i) * 400) + ',' + Math.round(P.getZ(i) * 400); let q = map.get(k); if (q === undefined) { q = p.length / 3; map.set(k, q); p.push(P.getX(i), P.getY(i), P.getZ(i)); n.push(0, 0, 0); } tro[i] = q; n[q * 3] += N.getX(i); n[q * 3 + 1] += N.getY(i); n[q * 3 + 2] += N.getZ(i); }
  const L = I ? I.count : P.count; for (let i = 0; i < L; i += 3) { const a = tro[I ? I.getX(i) : i], b = tro[I ? I.getX(i + 1) : i + 1], c = tro[I ? I.getX(i + 2) : i + 2]; if (a !== b && b !== c && a !== c) idx.push(a, b, c); }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } return { p, n, idx };
}

// ------------------------------------------------------------ GOM KHỐI
const C = new THREE.Color();
/** Gom danh sách mảnh {geo, mau, sang, vien, i, j, f} thành hai lưới: khối và viền. i, j = số khớp; f(x,y,z) = phần dính vào khớp j. */
function gom(ds, skin) {
  const A = { p: [], n: [], c: [], s: [], idx: [], si: [], sw: [] }, B = { p: [], n: [], idx: [], si: [], sw: [] };
  const da = (T, x, y, z, d) => { if (!skin) return; const f = d.f ? sat(d.f(x, y, z)) : 0; T.si.push(d.i, d.j ?? d.i, 0, 0); T.sw.push(1 - f, f, 0, 0); };
  for (const d of ds) {
    if (d.cuoi && A.moc === undefined) { A.moc = A.idx.length; B.moc = B.idx.length; }
    const P = d.geo.attributes.position, N = d.geo.attributes.normal, o = A.p.length / 3, fn = typeof d.mau === 'function'; if (!fn) C.set(d.mau);
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (fn) d.mau(d.x0 ? x - d.x0 : x, d.y0 ? y - d.y0 : y, d.z0 ? z - d.z0 : z, C); A.p.push(x, y, z); A.n.push(N.getX(i), N.getY(i), N.getZ(i)); A.c.push(C.r, C.g, C.b); A.s.push(d.sang || 0); da(A, x, y, z, d); }
    const I = d.geo.index; if (I) for (let i = 0; i < I.count; i++) A.idx.push(o + I.getX(i)); else for (let i = 0; i < P.count; i++) A.idx.push(o + i);
    if (d.vien !== false) { const h = han(d.geo), q = B.p.length / 3; for (let i = 0; i < h.p.length; i += 3) { B.p.push(h.p[i], h.p[i + 1], h.p[i + 2]); B.n.push(h.n[i], h.n[i + 1], h.n[i + 2]); da(B, h.p[i], h.p[i + 1], h.p[i + 2], d); } for (const k of h.idx) B.idx.push(q + k); }
  }
  const ra = T => { const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); F('position', T.p, 3); F('normal', T.n, 3); if (T.c) { F('color', T.c, 3); F('aSang', T.s, 1); } if (skin) { g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(T.si, 4)); F('skinWeight', T.sw, 4); } g.setIndex(T.idx); g.userData.moc = T.moc ?? T.idx.length; return g; };
  return [ra(A), ra(B)];
}
/** Mảnh có aSang > 0 thì tự sáng thêm (tròng mắt, màn hình, đèn). */
const tuSang = s => {
  s.vertexShader = 'attribute float aSang; varying float vSang;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSang = aSang;');
  s.fragmentShader = 'varying float vSang;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vSang;');
}; tuSang.key = 'tusang';
const VIEN = new Map();
/** Viền mực chạy được với lưới có khớp. */
function vienRoi(day) {
  if (VIEN.has(day)) return VIEN.get(day); const m = new THREE.MeshBasicMaterial({ color: MAU.muc, side: THREE.BackSide }), uT = { value: day };
  m.onBeforeCompile = s => {
    s.uniforms.uT = uT; s.uniforms.uX = G.uX; s.uniforms.uL = G.uL;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <project_vertex>', `
      #ifdef USE_SKINNING
        vec3 nn = objectNormal; float day = uT * smoothstep(0.02, 0.35, length(skinMatrix[0].xyz));   // khớp thu nhỏ để giấu thì viền cũng biến mất
      #else
        vec3 nn = normal; float day = uT;
      #endif
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalize(normalMatrix * nn) * day; gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.05, 0.3, 0.4), xk());\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => 'vienroi'; VIEN.set(day, m); return m;
}
/** Mảng phẳng chỉ hiện ở chỗ bị vật khác che (cách ít nhất 0,8 m, để nền đất và chính người không tính là vật che). */
const matXuyen = (mau, day, a) => new THREE.ShaderMaterial({ depthFunc: THREE.GreaterDepth, depthWrite: false, blending: THREE.CustomBlending, uniforms: { uC: { value: new THREE.Color(mau) }, uT: { value: day }, uA: { value: a } }, vertexShader: `#include <common>
  #include <skinning_pars_vertex>
  uniform float uT;
  void main(){
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vec4 mv = modelViewMatrix * vec4(transformed, 1.0); mv.xyz += normalize(normalMatrix * objectNormal) * uT * smoothstep(0.02, 0.35, length(skinMatrix[0].xyz)); gl_Position = projectionMatrix * mv;
    vec4 g = projectionMatrix * (mv + vec4(0.0, 0.0, 0.8, 0.0)); gl_Position.z = g.z / g.w * gl_Position.w;
  }`, fragmentShader: 'uniform vec3 uC; uniform float uA; void main(){ gl_FragColor = vec4(uC, uA);\n#include <colorspace_fragment>\n }' });

/** Khối tĩnh gom sẵn cho sân: ds = [{geo, mau, vien, sang, x, y, z, rx, ry, rz}]. */
export function khoiTinh(cha, ds, { vien = 0.1, rim = 0x26242e, bong = true } = {}) {
  const [a, b] = gom(ds.map(d => ({ ...d, geo: dat(d.geo, d) })), false), m = new THREE.Mesh(a, toon({ vertexColors: true, rim, extra: tuSang })), e = new THREE.Mesh(b, vienRoi(vien)); m.castShadow = bong; m.receiveShadow = true; e.visible = b.index.count > 0; m.add(e); cha.add(m); return m;
}

export class Roi {
  constructor(cha) { this.cha = cha; this.goc = new THREE.Group(); cha.add(this.goc); this.b = []; this.k = {}; this.ds = []; }
  /** Thêm khớp; x, y, z so với khớp cha. */
  khop(ten, cha, x = 0, y = 0, z = 0) { const b = new THREE.Bone(); b.name = ten; b.position.set(x, y, z); b.userData = { i: this.b.length, x, y, z }; (cha ? this.k[cha] : this.goc).add(b); this.b.push(b); return (this.k[ten] = b); }
  /** Gắn mảnh vào khớp `ten` (tọa độ theo khớp). mau: mã màu hoặc hàm (x,y,z,c). o: vị trí như dat(), vien:false, bong:false (không đổ bóng), sang:0..1, noi:'khớp khác', f:(x,y,z)=>phần dính sang khớp kia. */
  them(ten, geo, mau, o = {}) { this.ds.push({ ten, geo: dat(geo, o), mau, vien: o.vien, bong: o.bong, sang: o.sang, noi: o.noi, f: o.f }); return this; }
  /** cuoi: mẫu tên các khớp chỉ dùng ở pha sau; đặt this.gon = true thì chưa vẽ chúng (đỡ tam giác). */
  xong({ vien = 0.08, rim = 0x33323a, bong = true, cuoi = null } = {}) {
    this.goc.updateMatrixWorld(true); const nguoc = this.b.map(b => b.matrixWorld.clone().invert()), I = t => this.k[t].userData.i;
    for (const d of this.ds) {                                       // tô màu và tính trọng số theo tọa độ của khớp, rồi mới đưa về tư thế nghỉ
      const P = d.geo.attributes.position, n = P.count; if (typeof d.mau === 'function') { const f = d.mau, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { f(P.getX(i), P.getY(i), P.getZ(i), C); C.toArray(a, i * 3); } let q = 0; d.mau = (x, y, z, c) => { c.fromArray(a, q); q += 3; }; }
      d.i = I(d.ten); if (d.noi) { const nv = nguoc[d.i], f = d.f, v = new THREE.Vector3(); d.j = I(d.noi); d.f = (x, y, z) => { v.set(x, y, z).applyMatrix4(nv); return f(v.x, v.y, v.z); }; } d.geo.applyMatrix4(this.k[d.ten].matrixWorld);
    }
    // mảnh to đứng trước trong lưới để lúc vẽ bóng chỉ vẽ tới đó: chi tiết li ti không cần bóng
    if (cuoi) for (const d of this.ds) d.cuoi = cuoi.test(d.ten); const nho = d => (d.cuoi ? 2 : d.vien === false || d.bong === false ? 1 : 0); this.ds.sort((x, y) => nho(x) - nho(y)); const soBong = this.ds.reduce((n, d) => n + (nho(d) ? 0 : (d.geo.index || d.geo.attributes.position).count), 0);
    const [a, b] = gom(this.ds, true), sk = new THREE.Skeleton(this.b, nguoc); this.mat = toon({ vertexColors: true, rim, extra: tuSang }); this.m = new THREE.SkinnedMesh(a, this.mat); this.o = new THREE.SkinnedMesh(b, vienRoi(vien));
    for (const m of [this.m, this.o]) { m.frustumCulled = false; this.cha.add(m); m.updateMatrixWorld(true); m.bind(sk); } this.m.castShadow = bong; this.m.onBeforeShadow = () => a.setDrawRange(0, soBong); this.m.onAfterShadow = () => a.setDrawRange(0, this._gon ? a.userData.moc : Infinity); this.ds = null; return this;
  }
  /** Gọi sau xong(): bị quái hay đồ vật che thì hiện thành bóng sẫm viền trắng xuyên qua vật đó. */
  xuyen(mau = 0x24335a, day = 0.1) {
    const mk = (g, m, thu) => { const q = new THREE.SkinnedMesh(g, m); q.frustumCulled = false; q.renderOrder = thu; this.cha.add(q); q.updateMatrixWorld(true); q.bind(this.m.skeleton, this.m.bindMatrix); return q; };
    this.bx = [mk(this.o.geometry, matXuyen(0xffffff, day, 0.96), 1), mk(this.m.geometry, matXuyen(mau, 0, 0.82), 1.5)]; this.m.renderOrder = this.o.renderOrder = 2; return this;                 // vẽ sau mọi khối đặc khác, trước chính người đó
  }
  set gon(v) { if (v === this._gon) return; this._gon = v; for (const g of [this.m.geometry, this.o.geometry]) g.setDrawRange(0, v ? g.userData.moc : Infinity); }
  /** Bật tắt bóng xuyên vật che (chỉ bật khi có thể đang bị che, vì tốn thêm hai lượt vẽ). */
  set biChe(v) { for (const q of this.bx || []) q.visible = v && this.m.visible; }
  set hien(v) { this.m.visible = this.o.visible = v; }
  dispose() { this.m.geometry.dispose(); this.o.geometry.dispose(); this.m.skeleton.dispose(); this.mat.dispose(); for (const q of this.bx || []) q.material.dispose(); }
}

// ------------------------------------------------------------ KHUÔN MẶT
/** Gắn một con mắt lồi: tròng trắng, con ngươi, hai mí, lông mày. o: {x,y,z,r, xoay (ra ngoài), ngua, ben: -1|1, da, tron, con, may, bong...} */
export function gapMat(R, ten, cha, o) {
  const { r, ben = 1, da, da2 = da, trang = 0xffffff, iris = null, quang = null, con = 0x1d1622, lash = 0x1d1622, may = 0x1d1622, mayDai = 1.05, mayDay = 0.13, mayX = 0.62, mayY = 1.22, xoay = 0.35, ngua = 0.3, conTo = 0.5 } = o;
  const g = R.khop(ten, cha, o.x, o.y, o.z); g.rotation.set(0, -xoay * ben, 0); g.rotateZ(ngua); g.userData.rot = g.quaternion.clone();
  R.khop(ten + '_con', ten); R.khop(ten + '_tren', ten); R.khop(ten + '_duoi', ten); R.khop(ten + '_may', cha, o.x, o.y, o.z); R.k[ten + '_may'].quaternion.copy(g.quaternion);
  R.them(ten, cau(r, r, r, 18, 12), trang, { sang: 0.42 });
  if (iris != null) R.them(ten + '_con', cau(r * 0.12, r * conTo * 1.32, r * conTo * 1.22, 14, 8), iris, { x: r * 0.95, vien: false, sang: 0.25 });
  R.them(ten + '_con', cau(r * 0.14, r * conTo, r * conTo * 0.9, 14, 8), con, { x: r * 0.94, vien: false }).them(ten + '_con', cau(r * 0.06, r * 0.17, r * 0.15, 8, 6), 0xffffff, { x: r * 1.1, y: r * 0.2, z: -r * 0.14, vien: false, sang: 0.6 }).them(ten + '_con', cau(r * 0.05, r * 0.08, r * 0.07, 6, 4), 0xffffff, { x: r * 1.09, y: -r * 0.17, z: r * 0.17, vien: false, sang: 0.6 });
  R.them(ten + '_tren', chom(r * 1.09), da).them(ten + '_tren', vanh(r * 1.09, r * 0.065, 16, 5, Math.PI * 1.1).rotateX(Math.PI / 2).rotateY(Math.PI * 0.55), lash, { vien: false });
  R.them(ten + '_duoi', chom(r * 1.07).rotateX(Math.PI), da2).them(ten + '_duoi', vanh(r * 1.07, r * 0.045, 16, 5, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI / 2), lash, { vien: false });
  if (quang != null) R.them(ten, vanh(r * 1.06, r * 0.2, 14, 6, 2.3).rotateZ(-Math.PI / 2 - 1.15).rotateY(Math.PI / 2), quang, { x: r * 0.3, sx: 1.2, vien: false });
  if (mayDay > 0) R.them(ten + '_may', nhong(r * mayDay, r * mayDai, 8).rotateY(Math.PI / 2), may, { x: r * mayX, y: r * mayY, vien: false }); return { ten, ben, r, bu: xoay * 0.75 };
}
/** Thông số biểu cảm. mo: mở mắt · kin: cười híp mắt · xeo: mí xếch (+ giận, - buồn) · may: lông mày (+ giận, - khổ) · mom: há · cong: cười/mếu · rang: nhe răng · run: run môi · luoi: lè lưỡi · ma: phồng má */
export const MAT_NGHI = { mo: 0.85, kin: 0, xeo: 0, may: 0, mayY: 0, nx: 0, ny: 0, con: 1, mom: 0, cong: 0, rong: 1, rang: 0, run: 0, lech: 0, luoi: 0, ma: 0, moT: 0, moP: 0 };
export class KhuonMat {
  constructor(R, mat, mieng) { this.R = R; this.mat = mat; this.mieng = mieng; this.p = { ...MAT_NGHI }; this.chop = 1; this.hen = 2; this.t = 0; }
  /** Tiến dần về biểu cảm đích rồi áp lên khớp. nhay: có tự chớp mắt không. */
  update(dt, dich, k = 12, nhay = true) {
    const p = this.p, R = this.R.k; this.t += dt; for (const x in p) p[x] = damp(p[x], dich[x] ?? MAT_NGHI[x], x === 'nx' || x === 'ny' ? k * 0.7 : k, dt);
    this.hen -= dt; if (this.hen < 0) this.hen = 1.6 + Math.random() * 3; this.chop = nhay && this.hen < 0.13 ? 0 : 1;
    for (const m of this.mat) {
      const mo = sat((p.mo + (m.ben < 0 ? p.moT : p.moP)) * this.chop) , T = R[m.ten + '_tren'], D = R[m.ten + '_duoi'], N = R[m.ten + '_con'], Y = R[m.ten + '_may'];
      const g = lerp(-0.42, 0.62, sat(p.kin)); T.rotation.set((m.bu - p.xeo * 0.5) * m.ben, 0, lerp(g, 1.12, mo)); D.rotation.set(p.xeo * 0.15 * m.ben, 0, lerp(g + 0.04, -0.9, mo));      // g: chỗ hai mí gặp nhau
      N.rotation.set(0, -p.nx * 0.55, p.ny * 0.5); const co = Math.max(0.001, p.con * sat(mo * 6)); N.scale.set(1, co, co); const q = m.r;
      Y.position.set(Y.userData.x, Y.userData.y + p.mayY * q * 0.3, Y.userData.z); Y.quaternion.copy(R[m.ten].userData.rot); Y.rotateX(-p.may * 0.55 * m.ben);
    }
    this.mieng?.update(this.t, p);
  }
}
/** Miệng vẽ bằng lưới động: khép thì là một nét mực, mở thì có răng, lưỡi. be(y, z) trả về x của mặt mõm tại chỗ đó. */
export class Mieng {
  constructor(khop, { be, y = 0, rong = 0.8, cao = 0.7, muc = 0.05, moi = null, trong = 0x5b1c33, luoi = 0xff8fa8, rang = 0xffffff }) {
    Object.assign(this, { be, y, rong, cao, muc, moi }); const N = this.N = 30, B = 5, nv = (N + 1) * 2 * B, col = new Float32Array(nv * 3), idx = [], mau = [moi ?? MAU.muc, rang, trong, luoi, moi ?? MAU.muc];
    for (let b = 0; b < B; b++) { C.set(mau[b]); for (let i = 0; i <= N; i++) for (let h = 0; h < 2; h++) C.toArray(col, (b * (N + 1) * 2 + i * 2 + h) * 3); for (let i = 0; i < N; i++) { const a = b * (N + 1) * 2 + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); this.P = new Float32Array(nv * 3); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
    this.m = new THREE.Mesh(g, flat({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.m.frustumCulled = false; khop.add(this.m);
  }
  update(t, p) {
    const { N, P, muc, be } = this, W = this.rong * p.rong, H = this.cao, n2 = (N + 1) * 2, mo = Math.max(0, p.mom); let k = 0; const put = (b, i, h, y, z) => { k = (b * n2 + i * 2 + h) * 3; P[k] = be(y, z); P[k + 1] = y; P[k + 2] = z; };
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 - 1, uu = u * u, z = u * W, q = Math.pow(Math.max(0, 1 - uu), 0.55), c = this.y + p.cong * (uu - 0.42) * 0.5 * W + p.lech * u * 0.22 * W + p.run * Math.sin(u * 10 + t * 34) * 0.05 * W * (1 - uu * 0.6), tr = c + mo * 0.3 * q * H, du = c - mo * 0.7 * q * H, h = tr - du;
      const w = muc * (0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - uu * uu))) * (this.moi ? 1 - 0.35 * mo : 1), ra = Math.min(h, p.rang * (mo * H * 0.98)), lu = Math.max(tr - ra - (h - ra), du) + Math.max(0, h - ra) * 0.45 * q * (1 - uu) * (1 - p.rang);
      const zz = z * (1 + muc * 0.6 / W); put(0, i, 0, tr + w, zz); put(0, i, 1, tr, z); put(1, i, 0, tr, z); put(1, i, 1, tr - ra, z); put(2, i, 0, tr - ra, z); put(2, i, 1, Math.min(tr - ra, lu), z); put(3, i, 0, Math.min(tr - ra, lu), z); put(3, i, 1, du, z); put(4, i, 0, du, z); put(4, i, 1, du - w, zz);
    }
    this.m.geometry.attributes.position.needsUpdate = true;
  }
}

// ------------------------------------------------------------ DÂY MỀM (cà vạt, đuôi băng đô, tóc)
/** Chuỗi khớp thả theo quán tính trong hệ thế giới. khops: khớp đặt ngay dưới gốc của Roi; dai: độ dài mỗi đốt. */
export class DayMem {
  constructor(khops, dai, { nang = 14, can = 3, day = 0.12 } = {}) { this.b = khops; this.L = dai; this.nang = nang; this.can = can; this.day = day; this.p = khops.map(() => new THREE.Vector3()); this.p.push(new THREE.Vector3()); this.o = this.p.map(v => v.clone()); this.up = new THREE.Vector3(0, 1, 0); this.moi = true; }
  /** neo: điểm gốc; gio(i, v): thêm lực đẩy; tranh: danh sách {x,y,z,r} không cho lún vào. */
  update(dt, neo, gio, tranh, up) {
    const { p, o, L } = this, n = p.length, h = Math.min(dt, 1 / 30); if (this.moi || p[0].distanceTo(neo) > 6) { for (let i = 0; i < n; i++) { p[i].copy(neo); p[i].y -= i * L * 0.5; p[i].x += i * L * 0.6; o[i].copy(p[i]); } this.moi = false; } p[0].copy(neo); const c = Math.exp(-this.can * h);
    for (let i = 1; i < n; i++) { V.copy(p[i]).sub(o[i]).multiplyScalar(c); o[i].copy(p[i]); p[i].add(V); W.set(0, -this.nang, 0); gio?.(i, W); p[i].addScaledVector(W, h * h); }
    for (let r = 0; r < 4; r++) for (let i = 1; i < n; i++) { V.copy(p[i]).sub(p[i - 1]); const d = V.length() || 1e-4, k = (d - L) / d; if (i === 1) p[i].addScaledVector(V, -k); else { p[i].addScaledVector(V, -k * 0.5); p[i - 1].addScaledVector(V, k * 0.5); } if (p[i].y < this.day) p[i].y = this.day; for (const s of tranh || []) { V.set(p[i].x - s.x, p[i].y - s.y, p[i].z - s.z); const e = V.length() || 1e-4; if (e < s.r) p[i].addScaledVector(V, (s.r - e) / e); } }
    for (let i = 0; i < n - 1; i++) { const B = this.b[i]; B.position.copy(p[i]); truc(B, V.copy(p[i + 1]).sub(p[i]), up || this.up); }
  }
}
const T1 = new THREE.Vector3(), T2 = new THREE.Vector3(), T3 = new THREE.Vector3();
/** Xoay vật sao cho trục x của nó chỉ theo hướng d, trục y gần với up nhất. */
export function truc(b, d, up) { T1.copy(d).normalize(); T3.crossVectors(T1, up); if (T3.lengthSq() < 1e-6) T3.set(0, 0, 1); T3.normalize(); T2.crossVectors(T3, T1); b.quaternion.setFromRotationMatrix(M.makeBasis(T1, T2, T3)); }

// ------------------------------------------------------------ GIẤY BAY
const gm = new THREE.Vector3();
/** Tờ giấy (hay cánh hoa, chăn vụn) chao liệng rồi nằm lại một lúc. */
export class ToBay {
  constructor(cha, geo, mat, max = 60) { this.m = new THREE.InstancedMesh(geo, mat, max); this.m.frustumCulled = false; this.m.count = 0; this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cha.add(this.m); this.max = max; this.l = []; }
  tung(x, y, z, vx = 0, vy = 4, vz = 0, o = {}) { if (this.l.length >= this.max) this.l.shift(); this.l.push({ x, y, z, vx, vy, vz, a: Math.random() * TAU, b: Math.random() * TAU, c: Math.random() * TAU, w: 2 + Math.random() * 4, t: 0, nam: 0, s: 0.8 + Math.random() * 0.5, song: 2.2, ...o }); }
  update(dt) {
    let n = 0; this.l = this.l.filter(q => q.nam < q.song);
    for (const q of this.l) {
      q.t += dt; if (q.y > 0.09) { const d = Math.exp(-2.2 * dt); q.vx = q.vx * d + Math.sin(q.t * 3.1 + q.c) * 5 * dt; q.vz = q.vz * d + Math.cos(q.t * 2.6 + q.a) * 5 * dt; q.vy = Math.max(q.vy * Math.exp(-1.6 * dt) - 9 * dt, -2.6); q.x += q.vx * dt; q.y = Math.max(0.09, q.y + q.vy * dt); q.z += q.vz * dt; q.a += q.w * dt; q.b = Math.sin(q.t * 4 + q.c) * 0.9; } else { q.nam += dt; q.b = damp(q.b, 0, 8, dt); }
      const s = q.s * sat((q.song - q.nam) * 4); M.compose(gm.set(q.x, q.y, q.z), Q.setFromEuler(E.set(q.b, q.a, q.b * 0.7)), W.set(s, s, s)); this.m.setMatrixAt(n++, M);
    }
    this.m.count = n; this.m.instanceMatrix.needsUpdate = true;
  }
}

// ------------------------------------------------------------ DA ỐNG: cắm thêm hoa văn và nắn dáng
/** tex: hoa văn (u dọc thân 0..1 theo khớp, v quanh thân, 0.25 là sống lưng). phong(s, o, boss, view): chỉnh o.w (ngang), o.h (cao), o.y (nâng) tại vị trí s tính theo chỉ số khớp. */
export function nanDa(view, { tex, phong }) {
  const s = view.skins[0], n = s.nodes.length, K = s.K, V1 = K + 1, vt = Array.from({ length: s.R }, (_, j) => clamp((j - s.cap) / s.M, 0, n - 1));
  if (tex) { const uv = new Float32Array(s.R * V1 * 2); for (let j = 0; j < s.R; j++) for (let k = 0; k <= K; k++) { uv[(j * V1 + k) * 2] = vt[j] / (n - 1); uv[(j * V1 + k) * 2 + 1] = k / K; } s.g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); s.mat.map = tex; s.mat.needsUpdate = true; }
  if (!phong) return; const goc = s.update.bind(s), o = {}, h2 = K / 2;
  s.update = () => {
    goc(); const P = s.P;
    for (let j = 0; j < s.R; j++) {
      o.w = o.h = 1; o.y = 0; phong(vt[j], o, view.b, view); if (o.w === 1 && o.h === 1 && !o.y) continue; const a = j * V1 * 3, b = (j * V1 + h2) * 3, cx = (P[a] + P[b]) / 2, cy = (P[a + 1] + P[b + 1]) / 2, cz = (P[a + 2] + P[b + 2]) / 2; let sx = P[a] - cx, sz = P[a + 2] - cz; const l = Math.hypot(sx, sz) || 1; sx /= l; sz /= l;
      for (let k = 0; k <= K; k++) { const i = a + k * 3, dx = P[i] - cx, dy = P[i + 1] - cy, dz = P[i + 2] - cz, e = dx * sx + dz * sz; P[i] = cx + sx * e * o.w + (dx - sx * e) * o.h; P[i + 1] = Math.max(0.04, cy + o.y + dy * o.h); P[i + 2] = cz + sz * e * o.w + (dz - sz * e) * o.h; }
    }
  };
}
// ------------------------------------------------------------ CHO SÂN
/** Gom nhiều nhãn (chữ, giấy ghi chú, màn hình) vào một tấm canvas và một lưới: 1 lệnh vẽ.
 *  ds: [{pw, ph (điểm ảnh), ve(g, w, h), kt: [rộng, sâu] nằm ngửa trên mặt đất | geo có uv 0..1, x, y, z, rx, ry, rz}]. sang: tự sáng, không ăn đèn. */
export function danNhan(cha, ds, { co = 1024, sang = false } = {}) {
  let x = 0, y = 0, cao = 0; for (const d of ds) { if (x + d.pw > co) { x = 0; y += cao; cao = 0; } d.u = x; d.v = y; x += d.pw + 4; cao = Math.max(cao, d.ph + 4); } const H = THREE.MathUtils.ceilPowerOfTwo(y + cao);
  const ve = g => { g.clearRect(0, 0, co, H); for (const d of ds) { g.save(); g.translate(d.u, d.v); g.beginPath(); g.rect(0, 0, d.pw, d.ph); g.clip(); d.ve(g, d.pw, d.ph); g.restore(); } }, tex = canvasTex(co, H, ve); napChu().then(() => { ve(tex.image.getContext('2d')); tex.needsUpdate = true; });
  const p = [], n = [], u = []; for (const d of ds) { let g = dat(d.geo || new THREE.PlaneGeometry(...d.kt).rotateX(-Math.PI / 2), d); g = g.index ? g.toNonIndexed() : g; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); const q = g.attributes.uv; for (let i = 0; i < q.count; i++) u.push((d.u + q.getX(i) * d.pw) / co, 1 - (d.v + (1 - q.getY(i)) * d.ph) / H); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  const o = { map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }, m = new THREE.Mesh(g, sang ? flat(o) : toon({ ...o, rim: 0 })); m.receiveShadow = !sang; cha.add(m); return m;
}
let chu = null;
/** Phông vẽ trên canvas phải nạp xong mới dùng được: vẽ lại một lần khi nạp xong. */
export const napChu = () => (chu ||= Promise.all(['700 40px "Baloo 2"', '500 40px "Mali"', '400 40px "Dela Gothic One"'].map(f => document.fonts.load(f, 'Ắế Đơ').catch(() => {}))));
const CA = new THREE.Color(), CB = new THREE.Color(), hoa = (a, b, k) => CA.set(a).lerp(CB.set(b), k).getHex();
/** Hòa hai bầu không khí (dạng mood của sân) theo k 0..1. */
export function hoaTroi(stage, a, b, k) { stage.setMood({ bg: hoa(a.bg, b.bg, k), fog: [lerp(a.fog[0], b.fog[0], k), lerp(a.fog[1], b.fog[1], k)], sun: { color: hoa(a.sun.color, b.sun.color, k), k: lerp(a.sun.k, b.sun.k, k), pos: a.sun.pos.map((v, i) => lerp(v, b.sun.pos[i], k)) }, hemi: { sky: hoa(a.hemi.sky, b.hemi.sky, k), ground: hoa(a.hemi.ground, b.hemi.ground, k), k: lerp(a.hemi.k, b.hemi.k, k) } }); }

/** Chỗ để sân đưa bộ hiệu ứng sang cho quái (CreatureView chưa truyền fx). */
export const dung = { fx: null };
