// Xương trong phim X-quang: đốt sống, sườn, xương chi, sọ biết há hàm, bóng da mờ, tia sóng chạy dọc sống lưng,
// và bộ xương tí hon của thầy. Chỉ cinema.js bật lên lúc RẮC. (Studio Đỏ - hiệu ứng giữ file này)
import { THREE, G, XK } from './toon.js';
import { ST } from '../sim/spine.js';
import { TAU, sat, lerp } from '../core/math.js';

const V = new THREE.Vector3(), W = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), M = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0), S = new THREE.Vector3(), Q = new THREE.Quaternion();

// ------------------------------------------------------------------ KHỐI XƯƠNG
/** Gộp nhiều khối thành một lưới. Mỗi phần: [geometry, độ sáng 0..1, đỏ 0..1] (độ sáng thấp = hốc tối). */
function gop(ds) {
  const p = [], n = [], c = [];
  for (const [g0, sang = 1, dau = 0] of ds) { const g = g0.index ? g0.toNonIndexed() : g0; if (!g.attributes.normal) g.computeVertexNormals(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(sang, sang * (1 - 0.72 * dau), sang * (1 - 0.62 * dau)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(c, 3)); return g;
}
const cau = (r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, a = 9, b = 7) => new THREE.SphereGeometry(r, a, b).scale(sx, sy, sz).translate(x, y, z);
/** Ống nối hai điểm, to nhỏ hai đầu. */
function que(a, b, r1, r2 = r1, n = 7, h = 1) {
  V.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = V.length(); Q.setFromUnitVectors(UP, V.multiplyScalar(1 / L));
  return new THREE.CylinderGeometry(r2, r1, L, n, h, true).translate(0, L / 2, 0).applyQuaternion(Q).translate(a[0], a[1], a[2]);
}
/** Đốt sống hoạt hình: thân ống chỉ, hai mỏm ngang, gai lưng, hai cuống tròn (nhìn từ trên xuống hao hao mặt cú như phim thật). Trục xương = x. */
function dotSong() {
  const than = new THREE.LatheGeometry([[0.001, -0.36], [0.4, -0.36], [0.48, -0.29], [0.37, -0.12], [0.35, 0], [0.37, 0.12], [0.48, 0.29], [0.4, 0.36], [0.001, 0.36]].map(p => new THREE.Vector2(...p)), 12).rotateZ(Math.PI / 2), ds = [[than, 0.86]];
  for (const q of [-1, 1]) ds.push([que([0, 0.1, q * 0.28], [-0.14, 0.2, q * 0.98], 0.16, 0.105)], [cau(0.17, -0.15, 0.21, q * 1.02, 1.15, 0.9, 1)], [new THREE.TorusGeometry(0.13, 0.042, 5, 12).rotateX(Math.PI / 2).translate(0.06, 0.41, q * 0.2)]);
  ds.push([que([0.02, 0.32, 0], [-0.3, 0.92, 0], 0.17, 0.11).scale(1, 1, 0.75)], [cau(0.155, -0.31, 0.95, 0, 1.25, 1, 0.8)]); return gop(ds);
}
/** Đôi sườn cong ôm xuống. */
function suon() { const a = new THREE.TorusGeometry(0.88, 0.062, 5, 15, Math.PI * 0.84).rotateY(Math.PI / 2).rotateX(Math.PI / 2 + 0.24), b = a.clone().scale(1, 1, -1); return gop([[a], [b]]); }
/** Đầu xương ống: hai cục tròn cạnh nhau. */
const cucXuong = () => gop([[cau(0.62, 0, 0, 0.42)], [cau(0.62, 0, 0, -0.42)]]);
/** Sọ từng con: [dài, cao, rộng, mõm, cỡ mắt, kiểu răng]. +x là phía trước. */
const KIEU_SO = { b1: [0.74, 0.5, 0.64, 0.95, 0.25, 'nho'], b2: [0.66, 0.5, 0.74, 0.25, 0.24, 'kim'], b3: [0.6, 0.42, 0.86, 0.3, 0.2, 'kim'], b4: [0.8, 0.66, 0.86, 0.3, 0.24, 'vuong'], b5: [0.86, 0.4, 0.72, 0.72, 0.22, 'nanh'], b6: [0.86, 0.56, 0.7, 0.52, 0.24, 'mo'], b7: [0.66, 0.74, 0.58, 0.16, 0.2, 'vuong'] };
function so(id) {
  const [d, c, r, m, mat, rang] = KIEU_SO[id] || KIEU_SO.b1, dau = [[cau(1, 0, 0.06, 0, d, c, r, 16, 12), 0.92]], ham = [], xm = d * 0.55 + m;
  if (m > 0.2) dau.push([cau(1, d * 0.5 + m * 0.42, -c * 0.12, 0, m * 0.72, c * 0.56, r * 0.7, 13, 9), 0.92]);
  for (const q of [-1, 1]) dau.push([cau(mat * 1.3, d * 0.3, c * 0.6, q * r * 0.5, 1, 1, 1, 14, 10)], [cau(mat * 1.16, d * 0.3 + mat * 0.27, c * 0.6 + mat * 0.36, q * (r * 0.5 + mat * 0.12), 1, 1, 1, 16, 12), 0.04], [cau(0.055, xm * 0.94, c * 0.2, q * r * 0.17), 0.05], [que([d * 0.1, -0.02, q * r * 0.93], [d * 0.72 + m * 0.3, -c * 0.3, q * r * 0.66], 0.07)]);
  // hàm dưới: gốc xoay ở (0,0,0) = khớp hàm
  const hx = d * 0.5 + m * 0.95; for (const q of [-1, 1]) ham.push([que([0, 0, q * r * 0.72], [hx * 0.72, -0.05, q * r * 0.56], 0.11, 0.1)], [que([hx * 0.72, -0.05, q * r * 0.56], [hx, 0, 0], 0.1, 0.1)], [cau(0.12, hx * 0.72, -0.05, q * r * 0.56)]); ham.push([cau(0.13, hx, 0, 0)]);
  const nr = rang === 'nanh' ? 1 : rang === 'mo' ? 0 : 4;
  for (const q of [-1, 1]) for (let i = 0; i < nr; i++) {
    const u = nr === 1 ? 0.8 : 0.25 + i * 0.2, x = lerp(d * 0.45, xm * 0.92, u), z = q * r * lerp(0.62, 0.34, u), h = rang === 'nanh' ? 0.42 : rang === 'vuong' ? 0.15 : 0.13, k = rang === 'vuong' ? new THREE.BoxGeometry(0.13, h, 0.11) : new THREE.ConeGeometry(rang === 'nanh' ? 0.08 : 0.055, h, 5).rotateX(Math.PI);
    dau.push([k.translate(x, -c * 0.45 - h * 0.3, z)]);
  }
  if (rang === 'mo') dau.push([new THREE.ConeGeometry(0.16, 0.34, 7).rotateZ(-Math.PI * 0.72).translate(xm, -c * 0.22, 0)]);
  if (rang === 'kim') for (const q of [-1, 1]) ham.push([que([hx, 0, q * 0.16], [hx + 0.42, 0.04, q * 0.32], 0.09, 0.07)], [que([hx + 0.42, 0.04, q * 0.32], [hx + 0.62, 0.02, q * 0.08], 0.07, 0.02)]);
  return { dau: gop(dau), ham: gop(ham), gx: -d * 0.1, gy: -c * 0.42 };
}
/** Bộ xương tí hon của thầy, 1,75 m, vừa nện xuống xong: gối chùng, hai tay dang. Cột sống của chính thầy cũng vẹo:
 *  ca thứ mấy thì ngần ấy đốt đỏ (dọn đường cho màn kết "Còn bạn? Ngồi thẳng lưng lên nào"). */
function xuongThay(ca) {
  const ds = [], ong = (a, b, r = 0.034) => { ds.push([que(a, b, r, r * 0.9, 6)], [cau(r * 1.7, ...a, 1, 1, 1, 7, 5)], [cau(r * 1.7, ...b, 1, 1, 1, 7, 5)]); }, ho = 0.74, n = 9;
  for (let i = 0; i < n; i++) { const u = i / (n - 1), y = ho + 0.06 + u * 0.56, x = 0.02 + u * 0.16, z = Math.sin(u * 5.2 + 0.4) * 0.062, dau = i >= 1 && i <= Math.min(7, ca) ? 1 : 0; ds.push([cau(0.052, x, y, z, 1.05, 0.62, 1.3, 8, 6), 1, dau], [cau(0.024, x - 0.06, y, z, 1.6, 0.8, 0.8, 6, 5), 1, dau]); }
  for (const q of [-1, 1]) {
    ds.push([cau(0.085, 0, ho, q * 0.075, 0.7, 0.9, 1, 8, 6)]); ong([0.02, ho - 0.03, q * 0.1], [0.27, 0.42, q * 0.2]); ong([0.27, 0.42, q * 0.2], [0.02 + q * 0.06, 0.07, q * 0.26], 0.028); ds.push([cau(0.05, 0.08 + q * 0.06, 0.035, q * 0.27, 1.9, 0.55, 0.9, 7, 5)]);
    ong([0.17, ho + 0.58, q * 0.18], [0.06, ho + 0.42, q * 0.46], 0.026); ong([0.06, ho + 0.42, q * 0.46], [0.16, ho + 0.62, q * 0.68], 0.022); ds.push([cau(0.045, 0.18, ho + 0.67, q * 0.7, 0.8, 1.3, 0.6, 7, 5)]);
    for (let i = 0; i < 4; i++) ds.push([new THREE.TorusGeometry(0.128 + (i === 1 || i === 2 ? 0.014 : 0), 0.013, 4, 9, Math.PI * 0.86).rotateX(Math.PI / 2).rotateY(q > 0 ? -0.2 : Math.PI + 0.2).translate(0.13 - i * 0.022, ho + 0.51 - i * 0.075, q * 0.012)]);
  }
  ds.push([cau(0.118, 0.24, ho + 0.79, 0, 1.08, 1.12, 0.92, 12, 9)], [cau(0.07, 0.3, ho + 0.7, 0, 1.05, 0.7, 0.9, 8, 6)]); for (const q of [-1, 1]) ds.push([cau(0.034, 0.335, ho + 0.815, q * 0.044, 0.8, 1, 1, 8, 6), 0.05]);
  ds.push([que([-0.12, ho - 0.02, -0.16], [-0.04, ho + 0.42, 0.14], 0.055, 0.055, 8, 2), 1.1], [cau(0.095, -0.13, ho - 0.06, -0.18, 1, 1, 1, 8, 6), 1.1]); // khẩu súng đeo chéo lưng: kim loại nên trắng tinh
  return gop(ds);
}

// ------------------------------------------------------------------ VẬT LIỆU
/** Xương: lòng mờ, mép sáng như xương thật trên phim (chỗ tia đi xiên qua vỏ xương thì trắng hơn). */
const matXuong = () => new THREE.ShaderMaterial({ transparent: true, uniforms: { uX: G.uX, uL: G.uL, uAm: G.uAm },
  vertexShader: `attribute vec3 aS; varying vec3 vN; varying vec3 vC; varying vec3 vP; void main(){ vec4 p = vec4(position, 1.0); vec3 n = normal; vC = aS;
    #ifdef USE_INSTANCING
    p = instanceMatrix * p; mat3 im = mat3(instanceMatrix); n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
    #endif
    #ifdef USE_INSTANCING_COLOR
    vC *= instanceColor;
    #endif
    vec4 mv = modelViewMatrix * p; vP = mv.xyz; vN = normalMatrix * n; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: XK + `uniform float uAm; varying vec3 vN; varying vec3 vC; varying vec3 vP; void main(){ float k = xk(); if (k < 0.01) discard;
    vec3 n = normalize(vN); float f = clamp(dot(n, normalize(-vP)), 0.0, 1.0), mep = pow(1.0 - f, 1.5), tren = 0.5 + 0.5 * n.y;
    vec3 c = vC * vec3(0.80, 0.97, 1.0) * (0.34 + 0.24 * tren + 0.95 * mep); c = mix(c, vec3(1.0), clamp(vC.b - 1.0, 0.0, 1.0)); c = mix(c, vec3(0.03, 0.07, 0.10) * (1.0 + 2.5 * tren * mep), uAm); gl_FragColor = vec4(c, k * (0.84 + 0.16 * mep)); }` });
/** Da thịt: chỉ còn viền sáng mờ. Chạy được với lưới thường, lưới nhiều bản và lưới có xương. */
export const bongDa = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uX: G.uX, uL: G.uL },
  vertexShader: `#include <common>
    #include <skinning_pars_vertex>
    varying vec3 vN; varying vec3 vP; void main(){ vec3 transformed = position; vec3 objectNormal = normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vec4 p = vec4(transformed, 1.0); vec3 n = objectNormal;
    #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
    #endif
    vec4 mv = modelViewMatrix * p; vP = mv.xyz; vN = normalMatrix * n; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: XK + `varying vec3 vN; varying vec3 vP; void main(){ float k = xk(); if (k < 0.01) discard; float f = 1.0 - abs(dot(normalize(vN), normalize(vP)));
    gl_FragColor = vec4(vec3(0.10, 0.52, 0.68) * (pow(f, 3.0) * 0.85 + pow(f, 1.2) * 0.10 + 0.015), k); }` });

// ------------------------------------------------------------------ BỘ XƯƠNG
export class XuongX {
  /** cv: CreatureView (đọc cv.b, cv.skins[].g, cv.limbs.{c,b}, cv.legs[].{h,k,f}, cv.look, cv.grp). Không sửa gì của nó. */
  constructor(stage, cv) {
    this.st = stage; this.cv = cv; const b = this.b = cv.b, N = b.sk.nodes, id = b.def.id; this.grp = new THREE.Group(); this.grp.visible = false; stage.scene.add(this.grp);
    this.no_ = new Float32Array(N.length); this.sang = new Float32Array(N.length); this.han = new Float32Array(N.length).fill(-1); this.tK = new Float32Array(N.length).fill(-1); this.g0 = new Float32Array(N.length); this.t = 0; this.mat = matXuong();
    let nd = 0; for (const c of b.chains) nd += c.idx.length * 2; for (const l of b.limbs) nd += l.idx.length;
    const mk = (g, m, n, o, mau) => { const q = new THREE.InstancedMesh(g, m, Math.max(1, n)); q.frustumCulled = false; q.renderOrder = o; q.count = 0; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (mau) q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage); this.grp.add(q); return q; };
    this.dot = mk(dotSong(), this.mat, nd, 5, true);
    const nguong = cv.look.suon ?? { b2: 9, b5: 0.8, b6: 9, b7: 1.2 }[id] ?? 1.3; this.sN = b.chains.flatMap(c => c.idx).filter(i => N[i].treat && N[i].r > nguong); this.sK = this.sN.length > 8 ? 1 : 3; this.suon = mk(suon(), this.mat, this.sN.length * this.sK, 5, true);
    this.ong = mk(gop([[new THREE.CylinderGeometry(0.5, 0.5, 1, 8, 1, true).translate(0, 0.5, 0)]]), this.mat, 90, 5, true); this.dau = mk(cucXuong(), this.mat, 180, 5, true);
    const s = so(id); this.so = new THREE.Group(); this.soD = new THREE.Mesh(s.dau, this.mat); this.soH = new THREE.Mesh(s.ham, this.mat); this.soH.position.set(s.gx, s.gy, 0); this.so.add(this.soD, this.soH); this.soD.renderOrder = this.soH.renderOrder = 5; this.soD.frustumCulled = this.soH.frustumCulled = false; this.grp.add(this.so); this.ha = 0; this.so.visible = cv.look.soX !== false;   // soX: false = họa sĩ tự vẽ sọ
    this.thay = new THREE.Mesh(xuongThay(b.def.so || 1), this.mat); this.thay.renderOrder = 7.5; this.thay.frustumCulled = false; this.grp.add(this.thay);
    this.dungQuang(N.length); this.dungTia(); this.dungBong();
  }
  /** Quầng sáng quanh từng khớp (thay cho hiệu ứng lóa đắt tiền). */
  dungQuang(n) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.qP = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.qC = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', this.qP); g.setAttribute('iC', this.qC);
    this.quang = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uX: G.uX, uL: G.uL }, vertexShader: 'attribute vec4 iP; attribute vec3 iC; varying vec2 vU; varying vec3 vC; void main(){ vU = position.xy; vC = iC; vec4 mv = modelViewMatrix * vec4(iP.xyz, 1.0); mv.xy += position.xy * iP.w; gl_Position = projectionMatrix * mv; }', fragmentShader: XK + 'varying vec2 vU; varying vec3 vC; void main(){ float d = dot(vU, vU); if (d > 1.0) discard; float a = exp(-d * 4.2) * (1.0 - d); gl_FragColor = vec4(vC * a, xk()); }' })); this.quang.frustumCulled = false; this.quang.renderOrder = 4.8; this.grp.add(this.quang);
  }
  /** Tia sóng: dải sáng chạy từ khớp này sang khớp kia đúng giờ kêu. */
  dungTia() {
    const n = 48, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.tA = at('iA', 3); this.tB = at('iB', 3); this.tT = at('iT', 3); g.instanceCount = 0; this.tG = g; this.canh = [];
    this.uT = { value: -9 }; this.tia = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uX: G.uX, uL: G.uL, uT: this.uT },
      vertexShader: 'attribute vec3 iA; attribute vec3 iB; attribute vec3 iT; varying float vT; varying float vV; void main(){ vec3 a = (modelViewMatrix * vec4(iA, 1.0)).xyz, b = (modelViewMatrix * vec4(iB, 1.0)).xyz, p = mix(a, b, position.x); vec2 d = normalize(b.xy - a.xy + vec2(1e-5)); p.xy += vec2(-d.y, d.x) * position.y * iT.z; vT = mix(iT.x, iT.y, position.x); vV = position.y; gl_Position = projectionMatrix * vec4(p, 1.0); }',
      fragmentShader: XK + 'varying float vT; varying float vV; uniform float uT; void main(){ float q = uT - vT, loi = exp(-abs(vV) * 9.0), hao = exp(-vV * vV * 5.0) * (1.0 - abs(vV)); float s = q < 0.0 ? smoothstep(-0.07, 0.0, q) : 0.16 + 0.95 * exp(-q * 6.0); gl_FragColor = vec4(mix(vec3(0.25, 0.80, 1.0), vec3(1.0), loi) * (loi * 0.9 + hao * 0.5) * s, xk()); }' })); this.tia.frustumCulled = false; this.tia.renderOrder = 8; this.grp.add(this.tia);
  }
  /** Bóng da: mượn lưới của da ống, tay chân và mọi mảnh toon() mà họa sĩ dựng. */
  dungBong() {
    const them = q => { q.frustumCulled = false; q.renderOrder = 6; this.grp.add(q); return q; }; for (const s of this.cv.skins) them(new THREE.Mesh(s.g, bongDa));
    this.chi = []; for (const k of ['c', 'b']) { const s = this.cv.limbs?.[k]; if (!s) continue; const q = them(new THREE.InstancedMesh(s.geometry, bongDa, s.instanceMatrix.count)); q.instanceMatrix = s.instanceMatrix; this.chi.push([q, s]); }
    this.theo = []; this.cv.grp.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.material?.isMeshToonMaterial || o.material.side === THREE.BackSide || !o.geometry.attributes.normal || this.cv.skins.some(s => s.m === o) || this.theo.length >= 16) return; let q; if (o.isSkinnedMesh) { q = new THREE.SkinnedMesh(o.geometry, bongDa); q.bind(o.skeleton, o.bindMatrix); q.bindMode = o.bindMode; } else q = new THREE.Mesh(o.geometry, bongDa); q.matrixAutoUpdate = q.matrixWorldAutoUpdate = false; them(q); this.theo.push([q, o]); });
  }
  bat(v) { this.grp.visible = v; if (v) return; this.uT.value = -9; }
  /** Chuẩn bị một cú RẮC: tính giờ sóng tới từng khớp để vẽ tia, kể cả khớp đã khỏi mà sóng chỉ đi ngang qua. */
  chuanBi(tu, hits) {
    const sk = this.b.sk, N = sk.nodes, gio = new Map(hits.map(h => [h.i, h.t])), cha = new Map([[tu, -1]]), q = [tu]; this.canh.length = 0; this.sang.fill(0); this.no_.fill(0); this.han.fill(-1); this.tK.fill(-1);
    const T = new Map([[tu, gio.get(tu) ?? hits[0].t]]); while (q.length) { const i = q.shift(); for (const k of sk.adj[i]) { if (cha.has(k) || N[k].st === ST.LOCK || (N[k].st === ST.STIFF && !gio.has(k))) continue; cha.set(k, i); T.set(k, gio.get(k) ?? T.get(i) + 0.07); q.push(k); if (this.canh.length < 48) this.canh.push([i, k, T.get(i), T.get(k)]); } }
  }
  /** Khớp i vừa kêu: từ góc đang vẹo bật về thẳng trong 0,04 giây, lố qua một phần ba rồi nằm yên (xem goc). */
  no(i, k = 1) { const n = this.b.sk.nodes[i]; if (this.tK[i] < 0) { this.tK[i] = 0; this.g0[i] = -n.side * 0.62 * Math.max(0.5, Math.abs(n.kink)); } this.no_[i] = Math.max(this.no_[i], k); this.sang[i] = 1; this.ha = Math.max(this.ha, k > 1.2 ? 1.25 : 0.55); }
  goc(n) { const t = this.tK[n.i]; return t < 0 ? -n.kink * n.side * 0.62 : this.g0[n.i] * Math.cos(39 * t) * Math.exp(-14 * t); }
  /** Hẹn khớp i lóe lên sau t giây (sóng trắng chạy hết thân ở cú cuối). */
  hen(i, t) { this.han[i] = t; }
  _dat(q, k, x, y, z, dx, dy, dz, veo, lan, sx, sy, sz) { X.set(dx, dy, dz).normalize(); Z.crossVectors(X, UP); if (Z.lengthSq() < 1e-6) Z.set(0, 0, 1); Z.normalize(); Y.crossVectors(Z, X); const c = Math.cos(veo), s = Math.sin(veo); V.copy(X).multiplyScalar(c).addScaledVector(Z, s); W.copy(Z).multiplyScalar(c).addScaledVector(X, -s); X.copy(V); if (lan) { const a = Math.cos(lan), b = Math.sin(lan); V.copy(Y).multiplyScalar(a).addScaledVector(W, b); W.multiplyScalar(a).addScaledVector(Y, -b); Y.copy(V); } Z.copy(W); M.makeBasis(X, Y, Z).scale(S.set(sx, sy, sz)); M.setPosition(x, y, z); q.setMatrixAt(k, M); }
  _mau(q, k, r, g, b) { q.instanceColor.setXYZ(k, r, g, b); }
  /** Xương ống từ a tới b, bề ngang w. */
  _ong(ax, ay, az, bx, by, bz, w, r = 0.8, g = 0.8, b = 0.8) {
    const k = this.kO; if (k >= 90) return; V.set(bx - ax, by - ay, bz - az); const L = V.length() || 0.01; Q.setFromUnitVectors(UP, V.multiplyScalar(1 / L)); M.compose(V.set(ax, ay, az), Q, S.set(w, L, w)); this.ong.setMatrixAt(k, M); this._mau(this.ong, k, r, g, b);
    for (let e = 0; e < 2; e++) { M.compose(V.set(e ? bx : ax, e ? by : ay, e ? bz : az), Q, S.setScalar(w * 0.95)); this.dau.setMatrixAt(k * 2 + e, M); this._mau(this.dau, k * 2 + e, r, g, b); } this.kO++;
  }
  update(dt, w, tc) {
    this.t += dt; this.uT.value = tc; const N = this.b.sk.nodes, nn = this.no_, tat = Math.exp(-7.5 * dt), run = Math.sin(this.t * 70); for (let i = 0; i < nn.length; i++) { if (this.han[i] >= 0 && (this.han[i] -= dt) < 0) nn[i] = 1.1; nn[i] *= tat; if (this.tK[i] >= 0) this.tK[i] += dt; }
    // màu theo trạng thái: đỏ = còn cứng, vàng = chín sắp kêu, trắng = đã kêu
    const mau = n => { const f = nn[n.i], s = this.sang[n.i]; if (s > 0) { const k = 1 + f * 1.1; C[0] = C[1] = C[2] = k; } else if (n.treat && n.st === ST.STIFF) { C[0] = 1.3; C[1] = 0.3; C[2] = 0.42; } else if (n.st === ST.RIPE) { C[0] = 1.45; C[1] = 1.05; C[2] = 0.3; } else if (n.st === ST.LOCK) { C[0] = 0.5; C[1] = 0.36; C[2] = 0.42; } else C[0] = C[1] = C[2] = 0.72 + f; return C; };
    let k = 0; this.kO = 0; const dat1 = (n, dx, dy, dz) => { const f = nn[n.i], c = mau(n), s = n.r * 0.7 * (1 + f * 0.42); this._dat(this.dot, k, n.x, n.y + n.r * 0.1 + f * n.r * 0.35, n.z, dx, dy, dz, this.goc(n) + (n.st === ST.RIPE && !this.sang[n.i] ? run * 0.05 : 0), f * 0.4 * n.side, s, s, s); this._mau(this.dot, k++, c[0], c[1], c[2]); };
    for (const c of this.b.chains) for (let i = 0; i < c.idx.length; i++) {
      const n = N[c.idx[i]], a = N[c.idx[Math.max(0, i - 1)]], b = N[c.idx[Math.min(c.idx.length - 1, i + 1)]]; if (i > 0 || !this.so.visible) dat1(n, a.x - b.x || 1e-3, a.y - b.y, a.z - b.z);
      if (i < c.idx.length - 1 && !(i === 0 && n.r > 1.05)) { const m = b, f = Math.max(nn[n.i], nn[m.i]), v = this.sang[n.i] && this.sang[m.i] ? 0.95 + f : 0.6, s = (n.r + m.r) * 0.225 * (1 + f * 0.25); this._dat(this.dot, k, (n.x + m.x) / 2, (n.y + m.y) / 2 + (n.r + m.r) * 0.05, (n.z + m.z) / 2, n.x - m.x || 1e-3, n.y - m.y, n.z - m.z, 0, 0, s, s, s); this._mau(this.dot, k++, v, v, v); }
    }
    for (const l of this.b.limbs) { if (!l.root) continue; const v = 0.62, dx = l.end.x - l.root.x, dz = l.end.z - l.root.z, r0 = N[l.idx[l.idx.length - 1]].r * 0.42; this._ong(l.root.x, l.root.y, l.root.z, l.mid.x, l.mid.y, l.mid.z, r0, v, v, v); this._ong(l.mid.x, l.mid.y, l.mid.z, l.end.x, l.end.y, l.end.z, r0 * 0.86, v, v, v); for (const i of l.idx) if (N[i].treat) dat1(N[i], dx || 1e-3, 0, dz); }
    for (const g of this.cv.legs || []) if (g.k) { const v = 0.5; this._ong(g.h.x, g.h.y, g.h.z, g.k.x, g.k.y, g.k.z, g.r * 0.62, v, v, v); this._ong(g.k.x, g.k.y, g.k.z, g.f.x, g.f.y, g.f.z, g.r * 0.5, v, v, v); }
    this.dot.count = k; this.ong.count = this.kO; this.dau.count = this.kO * 2;
    let r = 0; for (const i of this.sN) { const n = N[i], f = nn[i], v = this.sang[i] ? 0.8 + f * 0.7 : 0.42; for (let q = 0; q < this.sK; q++) { const o = this.sK === 1 ? 0 : (q - 1) * n.r * 0.44, s = n.r * 0.95, xo = 1 + 0.42 * f; this._dat(this.suon, r, n.x + Math.cos(n.ang) * o, n.y + n.r * 0.06, n.z + Math.sin(n.ang) * o, Math.cos(n.ang), 0, Math.sin(n.ang), 0, 0, s, s * (1 - 0.2 * f), s * xo); this._mau(this.suon, r++, v, v, v); } } this.suon.count = r;
    for (const q of [this.dot, this.suon, this.ong, this.dau]) { q.instanceMatrix.needsUpdate = true; q.instanceColor.needsUpdate = true; }
    const h = N[this.b.chains[0]?.idx[0] ?? 0]; this.ha += (0.06 - this.ha) * Math.min(1, dt * 7); this.so.position.set(h.x, h.y + h.r * 0.1 + this.ha * h.r * 0.16, h.z); this.so.rotation.set(0, -h.ang, this.ha * 0.18); this.so.scale.setScalar(h.r * 0.98); this.soH.rotation.z = -this.ha * 0.8;
    // quầng sáng + tia
    let q = 0; for (const n of N) { if (!n.treat) continue; const f = nn[n.i]; if (this.sang[n.i]) this.qC.setXYZ(q, 0.12 + f * 0.36, 0.30 + f * 0.44, 0.38 + f * 0.46); else if (n.st === ST.RIPE) this.qC.setXYZ(q, 0.50, 0.32, 0.05); else if (n.st === ST.STIFF) this.qC.setXYZ(q, 0.42, 0.05, 0.09); else this.qC.setXYZ(q, 0.03, 0.08, 0.1); this.qP.setXYZW(q++, n.x, n.y + n.r * 0.2, n.z, n.r * (1.75 + f * 1.3)); } this.quang.geometry.instanceCount = q; this.qP.needsUpdate = this.qC.needsUpdate = true;
    const E = this.canh; for (let i = 0; i < E.length; i++) { const a = N[E[i][0]], b = N[E[i][1]]; this.tA.setXYZ(i, a.x, a.y + a.r * 0.25, a.z); this.tB.setXYZ(i, b.x, b.y + b.r * 0.25, b.z); this.tT.setXYZ(i, E[i][2], E[i][3], 0.95); } this.tG.instanceCount = E.length; this.tA.needsUpdate = this.tB.needsUpdate = this.tT.needsUpdate = true;
    for (const [q2, s] of this.chi) q2.count = s.count; for (const [q2, s] of this.theo) { q2.visible = s.visible; q2.matrixWorld.copy(s.matrixWorld); }
    const p = w.player; this.thay.position.set(p.x, p.y, p.z); this.thay.rotation.y = -p.aim; const g = 1.12, nay = 1 + 0.09 * Math.sin(this.t * 60) * Math.min(1, this.ha); this.thay.scale.set(g, g * nay, g);
  }
  dispose() { this.st.scene.remove(this.grp); for (const q of [this.dot, this.suon, this.ong, this.dau, this.soD, this.soH, this.thay, this.quang, this.tia]) q.geometry.dispose(); this.mat.dispose(); }
}
const C = [0, 0, 0];
/** Cho công cụ soi hình (tmp/do-hieuung/so.js). */
export const xemThu = { so, dot: dotSong, thay: xuongThay, mat: matXuong };
