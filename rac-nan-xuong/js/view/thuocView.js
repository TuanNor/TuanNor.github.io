// Năm bài thuốc (chén giác, cao dán, kim và sét, dầu gió, đá nóng) và dấu vết ở lại trên lưng quái tới hết trận. (Studio Đỏ - hiệu ứng giữ file này)
// Dữ liệu đọc từ w.remedy.items, xem docs/02-ky-thuat.md mục 7. Bài nào không có trên sân thì không tốn lệnh vẽ nào.
import { THREE, G, XK, MAU, toon, flat, outlineMat, smoothNormals, xVat, roundBox } from './toon.js';
import { HINH, TAM } from './fx.js';
import { LOOKS } from './creatures/index.js';
import { ST } from '../sim/spine.js';
import { sat, lerp, clamp, TAU } from '../core/math.js';

const V = new THREE.Vector3(), W = new THREE.Vector3(), S = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), M = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), C = new THREE.Color(), C2 = new THREE.Color();
const LOAI = { giac: 0, cao: 1, da: 2, dau: 3, chan: 4 }, TOI_DA = { vet: 40, kim: 30 };       // dấu vết: 0 vết giác, 1 miếng cao, 2 vết đá ấm, 3 bóng dầu, 4 quầng chân kim

const gopMau = ds => { const p = [], n = [], c = []; for (const [g0, mau] of ds) { const g = smoothNormals(g0); C.set(mau); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(C.r, C.g, C.b); } const g = new THREE.BufferGeometry(); for (const [k, a] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3)); return g; };
/** Cây kim châm: mũi ở gốc (y = 0), cán quấn đồng ở trên. */
const cayKim = (dai, day) => gopMau([[new THREE.ConeGeometry(day, dai * 0.2, 7).rotateX(Math.PI).translate(0, dai * 0.1, 0), 0xf4f8ff], [new THREE.CylinderGeometry(day, day, dai * 0.45, 7).translate(0, dai * 0.42, 0), 0xdfe8f4], [new THREE.CylinderGeometry(day * 2.1, day * 1.7, dai * 0.34, 9, 4).translate(0, dai * 0.8, 0), 0xe0914a], [new THREE.SphereGeometry(day * 2.7, 9, 7).translate(0, dai, 0), 0xffd27a]]);

const VDAU = 'attribute vec4 iA; varying vec2 vU; varying vec4 vA; void main(){ vU = position.xz; vA = iA; vec3 p = position; p.y -= dot(p.xz, p.xz) * iA.z; vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0); mv.xyz *= 1.0 - 0.09 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }';
const FDAU = `precision mediump float; ${XK} varying vec2 vU; varying vec4 vA; uniform float uTime;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float hop(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){ vec2 u = vU; float d = length(u), k = vA.x, a = 0.0; vec3 c = vec3(1.0);
  if (k < 0.5) { float v = smoothstep(0.96, 0.90, d); c = mix(vec3(0.77, 0.36, 0.49), vec3(0.55, 0.15, 0.33), smoothstep(0.55, 0.88, d)); c = mix(c, vec3(0.50, 0.12, 0.30), step(0.74, h(floor(u * 5.0 + vA.w * 9.0))) * 0.55 * step(d, 0.75)); a = v * 0.82; }
  else if (k < 1.5) { float b = hop(u, vec2(0.95, 0.64), 0.2); a = smoothstep(0.03, -0.01, b); vec2 g = fract(u * vec2(4.0, 3.5) + 0.5) - 0.5; c = mix(vec3(0.97, 0.91, 0.76), vec3(0.80, 0.66, 0.45), smoothstep(0.17, 0.11, length(g)) * step(b, -0.16)); c = mix(c, vec3(0.10, 0.08, 0.13), smoothstep(-0.085, -0.055, b)); c *= 1.0 + 0.07 * u.y; }
  else if (k < 2.5) { a = smoothstep(1.0, 0.35, d) * 0.5; c = vec3(1.0, 0.60, 0.42); }
  else if (k < 3.5) { float q = 0.92 + 0.07 * sin(atan(u.y, u.x) * 5.0 + vA.w * 9.0); a = smoothstep(q, q - 0.07, d) * 0.42; float s = smoothstep(0.10, 0.0, abs(u.x * 0.7 + u.y - 0.9 + mod(uTime * 0.9 + vA.w * 3.0, 2.4) - 0.7)); c = mix(vec3(0.36, 0.86, 0.70), vec3(1.0), s * 0.9); a += s * 0.4 * step(d, q - 0.05); }
  else { a = smoothstep(1.0, 0.5, d) * 0.5; c = vec3(0.86, 0.42, 0.50); }
  a *= vA.y * (1.0 - xk()); if (a < 0.02) discard; gl_FragColor = vec4(c, a); }`;

export class ThuocView {
  constructor(stage, fx, grp) {
    this.st = stage; this.fx = fx; this.grp = new THREE.Group(); grp.add(this.grp); this.t = 0; this.vet = []; this.kimNho = []; this.gieo = 1; this.b = null;
    const mk = (g, m, n, o = 0, mau) => { const q = new THREE.InstancedMesh(g, m, n); q.frustumCulled = false; q.count = 0; q.renderOrder = o; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (mau) q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage); this.grp.add(q); return q; };
    const doi = (g, m, n, vien, mau) => { const a = mk(g, m, n, 0, mau), b = mk(g, outlineMat(vien), n); b.instanceMatrix = a.instanceMatrix; a.castShadow = true; return [a, b]; };
    // chén giác: chuông thủy tinh hở đáy, có núm; bên trong là cục thịt bị hút phồng lên
    const chuong = new THREE.LatheGeometry([[0.43, 0], [0.46, 0.04], [0.45, 0.2], [0.38, 0.42], [0.22, 0.55], [0.08, 0.6], [0.1, 0.68], [0.001, 0.74]].map(p => new THREE.Vector2(...p)), 16); this.chen = mk(chuong, toon({ color: 0xbfefff, rim: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }), 8, 3); this.chenO = mk(smoothNormals(chuong), outlineMat(0.05), 8); this.chenO.instanceMatrix = this.chen.instanceMatrix; this.thit = mk(new THREE.SphereGeometry(0.36, 12, 8), toon({ color: 0xe07a92, rim: 0xffc2d0 }), 8);
    [this.cao, this.caoO] = doi(roundBox(1.0, 0.07, 0.68, 0.03), toon({ color: 0xf6e7c4 }), 5, 0.045); [this.kim, this.kimO] = doi(cayKim(1.75, 0.05), toon({ vertexColors: true, rim: 0x99a8c0 }), 3, 0.04); const kn = cayKim(0.72, 0.028); [this.kn, this.knO] = doi(kn, toon({ vertexColors: true, rim: 0x99a8c0 }), TOI_DA.kim, 0.028); this.knX = mk(kn, xVat({ mau: 0xffffff }), TOI_DA.kim, 7); this.knX.instanceMatrix = this.kn.instanceMatrix;   // kim loại nên trắng tinh trong phim X-quang
    [this.da, this.daO] = doi(smoothNormals(new THREE.IcosahedronGeometry(0.44, 2).scale(1.15, 0.62, 0.95)), flat({ color: 0xffffff }), 3, 0.055, true);
    const g = new THREE.PlaneGeometry(2, 2, 4, 4).rotateX(-Math.PI / 2); this.iA = new THREE.InstancedBufferAttribute(new Float32Array(64 * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.iA); this.dau = mk(g, new THREE.ShaderMaterial({ vertexShader: VDAU, fragmentShader: FDAU, uniforms: { uX: G.uX, uL: G.uL, uTime: G.uTime }, transparent: true, depthWrite: false }), 64, 2.5);
    this.dungSet(); this.dungQuat();
  }
  /** Sét: các đoạn gấp khúc, đổi hình 25 lần mỗi giây. */
  dungSet() {
    const n = 72, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.sA = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.sB = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.sA); g.setAttribute('iB', this.sB); g.instanceCount = 0;
    this.set = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'attribute vec4 iA, iB; varying float vV; varying float vK; void main(){ vec3 a = (modelViewMatrix * vec4(iA.xyz, 1.0)).xyz, b = (modelViewMatrix * vec4(iB.xyz, 1.0)).xyz, p = mix(a, b, position.x); vec2 d = normalize(b.xy - a.xy + vec2(1e-5)); p.xy += vec2(-d.y, d.x) * position.y * iA.w; vV = position.y; vK = iB.w; gl_Position = projectionMatrix * vec4(p, 1.0); }', fragmentShader: 'precision mediump float; varying float vV; varying float vK; void main(){ float d = abs(vV), l = smoothstep(0.26, 0.12, d), h = exp(-d * 3.6) * (1.0 - d); gl_FragColor = vec4((mix(vec3(0.42, 0.46, 1.0), vec3(1.0), l) * (l + h * 0.75)) * vK, 1.0); }' })); this.set.frustumCulled = false; this.set.renderOrder = 10; this.grp.add(this.set);
  }
  doan(ax, ay, az, bx, by, bz, day, k) { const i = this.nS; if (i >= 72) return; this.nS++; this.sA.setXYZW(i, ax, ay, az, day); this.sB.setXYZW(i, bx, by, bz, k); }
  tiaSet(ax, ay, az, bx, by, bz, day, k, rung) { let x = ax, y = ay, z = az; for (let i = 1; i <= 3; i++) { const u = i / 3, e = i < 3 ? rung : 0, nx = lerp(ax, bx, u) + (Math.random() - 0.5) * e, ny = lerp(ay, by, u) + Math.random() * e, nz = lerp(az, bz, u) + (Math.random() - 0.5) * e; this.doan(x, y, z, nx, ny, nz, day, k); x = nx; y = ny; z = nz; } }
  /** Quạt dầu gió dưới đất: cho biết tầm phun tới đâu. */
  dungQuat() {
    const u = this.uQ = { uTime: G.uTime, uH: { value: 0.5 }, uA: { value: 0 } }; this.quat = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 vU; void main(){ vU = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'precision mediump float; varying vec2 vU; uniform float uTime, uH, uA; void main(){ float d = length(vU), g = abs(atan(vU.y, vU.x)); if (d > 1.0 || g > uH) discard; float s = smoothstep(0.35, 0.9, sin(g * 26.0) * 0.5 + 0.5) * smoothstep(0.2, 0.9, fract(d * 2.2 - uTime * 3.2)); float m = smoothstep(uH - 0.05, uH - 0.015, g) + smoothstep(0.955, 0.985, d); gl_FragColor = vec4(mix(vec3(0.42, 0.86, 0.74), vec3(0.92, 1.0, 0.97), s * 0.7 + m), uA * (0.20 + 0.22 * s + 0.45 * min(m, 1.0)) * smoothstep(0.0, 0.14, d)); }' })); this.quat.renderOrder = 2.2; this.quat.visible = false; this.grp.add(this.quat);
  }

  // ---------------------------------------------------------------- DẤU VẾT: bám theo khớp (u dọc thân, th góc từ sống lưng)
  _ngau() { this.gieo = (this.gieo * 16807) % 2147483647; return this.gieo / 2147483647; }
  /** Góc nằm bên sườn (chừa giữa lưng cho cục u và vòng đếm giờ). */
  suon() { return (this._ngau() < 0.5 ? -1 : 1) * (0.5 + this._ngau() * 0.5); }
  themVet(n, loai, co, u, th, al = 1) { const v = { i: n.i, loai, co, u, th, xoay: loai === LOAI.cao ? (this._ngau() - 0.5) * 1.6 : 0, g: this._ngau(), al, t: 0 }; this.vet.push(v); if (this.vet.length > TOI_DA.vet) this.vet.shift(); return v; }
  /** Đổi chỗ trong thế giới thành chỗ trên lưng khớp n. */
  cho(n, x, z) { const c = Math.cos(n.ang), s = Math.sin(n.ang), dx = (x - n.x) / n.r, dz = (z - n.z) / n.r; return [clamp(dx * c + dz * s, -0.7, 0.7), Math.asin(clamp(-dx * s + dz * c, -0.86, 0.86))]; }
  /** Đặt ma trận M lên mặt da: trục y = pháp tuyến. Trả về bán kính cong. */
  apDa(n, u, th, xoay, sx, sy, sz, nho = 0) { const B = this.than, c = Math.cos(n.ang), s = Math.sin(n.ang), a = Math.sin(th), b = Math.cos(th); V.set(n.x + c * u * n.r - s * a * n.r * B.w, n.y + b * n.r * B.h + nho, n.z + s * u * n.r + c * a * n.r * B.w); Y.set(-s * a / B.w, b / B.h, c * a / B.w).normalize(); X.set(c, 0, s); X.addScaledVector(Y, -X.dot(Y)).normalize(); Z.crossVectors(X, Y); if (xoay) { const p = Math.cos(xoay), q = Math.sin(xoay); W.copy(X).multiplyScalar(p).addScaledVector(Z, q); Z.multiplyScalar(p).addScaledVector(X, -q); X.copy(W); } M.makeBasis(X, Y, Z).scale(S.set(sx, sy, sz)).setPosition(V); }

  update(dt, w) {
    this.t += dt; const b = w.boss, N = b.sk.nodes, t = this.t, dung = w.mode === 'crack'; if (this.b !== b) { this.b = b; this.than = { w: 1, h: 0.92, ...(LOOKS[b.def.id]?.body || {}) }; } this.nS = 0; let nc = 0, nt = 0, np = 0, nk = 0, nd = 0, phun = null;
    // --- dấu vết trên lưng
    let q = 0; for (const v of this.vet) { const n = N[v.i], e = v.t < 0.16 ? 1.5 - 0.5 * (v.t / 0.16) : 1, s = v.co * e; v.t += dt; this.apDa(n, v.u, v.th, v.xoay, s, s, s, 0.02); this.dau.setMatrixAt(q, M); this.iA.setXYZW(q++, v.loai, v.al, s / n.r * 0.55, v.g); }
    for (const n of b.sk.treat) if (n.ngam > 0.02 && q < 64) { this.apDa(n, 0, 0, n.i, n.r * 0.95, n.r * 0.95, n.r * 0.95, 0.04); this.dau.setMatrixAt(q, M); this.iA.setXYZW(q++, LOAI.dau, sat(n.ngam * 1.3), 0.5, (n.i * 0.37) % 1); }
    let kk = 0; for (const v of this.kimNho) { v.t += dt; this.apDa(N[v.i], v.u, v.th, 0, 1, 1, 1, -0.12); Q.setFromAxisAngle(Z.set(0, 0, 1), v.ng + Math.sin(v.t * 55) * 0.35 * Math.exp(-v.t * 6)); M.multiply(W2.makeRotationFromQuaternion(Q)); this.kn.setMatrixAt(kk++, M); }
    // --- món đang sống
    for (const c of w.remedy?.items || []) {
      if (c.kind === 'chen' && nc < 8) {
        if (c.st === 'bay') { Q.setFromUnitVectors(UP, V.set(-Math.cos(c.a), 0.25, -Math.sin(c.a)).normalize()); if (!dung) this.fx._hat(LUA, c.x, c.y, c.z, 0, 0.6, 0, 0.12, 0.5, 0.1, 0, 0, 0xffb347); } else if (c.st === 'dinh') { const n = N[c.node]; Q.setFromUnitVectors(UP, V.set(c.x - n.x, n.r * 0.95, c.z - n.z).normalize()); } else Q.identity();
        const gan = c.st !== 'bay' && c.fuse < 0.25 ? 1 - c.fuse / 0.25 : 0, s = (c.st === 'up' ? 1.75 : 1.12) * (1 + 0.36 * gan + 0.05 * Math.sin(t * 22 + c.k) * (c.hut || 0)), tu = Math.max(0.01, (c.hut || 0) * (0.82 + 0.5 * gan)), y = c.y - 0.06; M.compose(V.set(c.x, y, c.z), Q, S.set(s * (1 + 0.12 * gan * Math.sin(t * 80)), s, s)); this.chen.setMatrixAt(nc++, M); if (c.st === 'dinh') { M.compose(V.set(c.x, y, c.z), Q, S.set(s * 0.98, s * tu, s * 0.98)); this.thit.setMatrixAt(nt++, M); }
        if (c.st !== 'bay' && !dung && (c._gio = (c._gio ?? c.k * 0.06) - dt) < 0) { c._gio = 0.42; this.fx.tam({ hinh: TAM.giochem, nam: true, x: c.x, y: 0.12, z: c.z, s0: 3, s1: 0.5, dur: 0.38, w: 0.5, vr: 9, color: 0xdff6ff, al: 0.4 }); }
      } else if (c.kind === 'cao') {
        if (c.st === 'bay') { if (np < 5) { Q.setFromAxisAngle(UP, -c.a).multiply(Q2.setFromAxisAngle(X.set(1, 0, 0), c.a * 1.3)); M.compose(V.set(c.x, c.y, c.z), Q, S.setScalar(1)); this.cao.setMatrixAt(np++, M); } }
        else if (q < 64) { const n = N[c.node], k = sat(c.life / 1), h = c.id * 0.618 % 1, g = c.id * 0.382 % 1, s = Math.min(0.72, n.r * 0.52) * (1 + 0.04 * Math.sin(t * 9 + c.id)); this.apDa(n, (h - 0.5) * 0.8, (g - 0.5) * 1.1, h * 1.4 - 0.7 + (k < 1 ? Math.sin(t * 30) * 0.06 * (1 - k) : 0), s, s, s, 0.06 + 0.1 * (1 - k)); this.dau.setMatrixAt(q, M); this.iA.setXYZW(q++, LOAI.cao, 1, lerp(-0.55, s / n.r * 0.55, k), h); }
      } else if (c.kind === 'kim' && nk < 3) {
        if (c.st === 'bay') { Q.setFromUnitVectors(UP, V.set(-Math.cos(c.a), 0, -Math.sin(c.a))); M.compose(V.set(c.x, c.y, c.z), Q, S.setScalar(1.15)); this.doan(c.x, c.y, c.z, c.x - Math.cos(c.a) * 3.4, c.y, c.z - Math.sin(c.a) * 3.4, 0.28, 0.7); } else { const r = Math.sin(c.t * 58) * 0.4 * Math.exp(-(c._cam = (c._cam || 0) + dt) * 6) + (c.nap || 0) * Math.sin(t * 70) * 0.09, d = c.life < 1.4 && !c.pair ? 0.5 * (1 - c.life / 1.4) : 0; Q.setFromEuler(EU.set(0.12 + r, 0, 0.14 + d)); M.compose(V.set(c.x, c.y - 0.25, c.z), Q, S.setScalar(1.05)); if (c.nap > 0 || c.pair) for (let i = 0; i < 2; i++) { const a = Math.random() * TAU; this.tiaSet(c.x, c.y + 1.5, c.z, c.x + Math.cos(a) * 1.2, c.y + 0.6 + Math.random() * 1.6, c.z + Math.sin(a) * 1.2, 0.13, 0.3 + 0.7 * (c.nap || 1), 0.4); } }
        this.kim.setMatrixAt(nk++, M);
      } else if (c.kind === 'set') {
        const P = c.path; for (let i = 0; i < P.length - 1 && i <= c.seg; i++) { const A = N[P[i]], B = N[P[i + 1]], f = sat(c.seg - i), ya = A.y + A.r * 0.95, yb = B.y + B.r * 0.95, k = Math.max(0.35, 1 - (c.seg - i) * 0.09); this.tiaSet(A.x, ya, A.z, lerp(A.x, B.x, f), lerp(ya, yb, f), lerp(A.z, B.z, f), 0.42 * (0.75 + 0.5 * Math.random()), k, 0.75); }
        this.fx._hat(TROI, c.x, c.y + 0.4, c.z, 0, 0, 0, 0.06, 2.6, 1.6, 0, 0, 0x8f96ff);
      } else if (c.kind === 'phun') { phun = c; if (!dung) for (this.nP = (this.nP || 0) + dt * 85; this.nP > 1; this.nP--) { const a = c.a + (Math.random() - 0.5) * 2 * c.half * 0.92, v = 11 + Math.random() * 6; this.fx._hat(Math.random() < 0.3 ? GIOT : SUONG, c.x, 1.05 + Math.random() * 0.2, c.z, Math.cos(a) * v, 5 + Math.random() * 6, Math.sin(a) * v, 0.46 + Math.random() * 0.16, Math.random() < 0.3 ? 0.24 : 0.45, 1.25, Math.random() * TAU, 1, Math.random() < 0.5 ? 0xd6fff2 : 0x8fe3cd); }
      } else if (c.kind === 'da' && nd < 3) {
        const h = c.hot; Q.setFromAxisAngle(X.set(0.3, 0.9, 0.2).normalize(), c.a); const s = 1.1 + 0.25 * h; M.compose(V.set(c.x, c.y, c.z), Q, S.setScalar(s)); this.da.setMatrixAt(nd, M); C.set(0x565066); if (h < 0.55) C.lerp(C2.set(0xff7a2a), h / 0.55); else C.set(0xff7a2a).lerp(C2.set(0xfff2c4), (h - 0.55) / 0.45); this.da.instanceColor.setXYZ(nd++, C.r, C.g, C.b);
        if (!dung) { this.fx._hat(TROI, c.x, c.y, c.z, 0, 0, 0, 0.05, 1.1 + 1.5 * h, 0.8 + h, 0, 0, 0xff7a2a); if ((c._hoi = (c._hoi || 0) - dt) < 0) { c._hoi = 0.045; this.fx._hat(HOI, c.x, c.y + 0.2, c.z, 0, 1.6, 0, 0.38, 0.3 + 0.25 * h, 0.75, Math.random() * TAU, 1, 0xffffff); } }
      }
    }
    if ((this.uQ.uA.value = phun ? sat(phun.t / 0.12) * sat((phun.dur - phun.t) / 0.2) : 0) > 0) { this.quat.visible = true; this.uQ.uH.value = phun.half; this.quat.position.set(w.player.x, 0.1, w.player.z); this.quat.rotation.y = -phun.a; this.quat.scale.set(phun.r, 1, phun.r); } else this.quat.visible = false;
    const dat = (n, ...L) => { for (const m of L) m.count = n; if (n) L[0].instanceMatrix.needsUpdate = true; }; dat(nc, this.chen, this.chenO); dat(nt, this.thit); dat(np, this.cao, this.caoO); dat(nk, this.kim, this.kimO); dat(kk, this.kn, this.knO, this.knX); dat(nd, this.da, this.daO); dat(q, this.dau); if (nd) this.da.instanceColor.needsUpdate = true; if (q) this.iA.needsUpdate = true; this.set.geometry.instanceCount = this.nS; this.set.visible = this.nS > 0; if (this.nS) this.sA.needsUpdate = this.sB.needsUpdate = true;
  }

  on(e, w) {
    const f = this.fx, st = this.st, n = e.node != null ? w.boss.sk.nodes[e.node] : null, y = e.y ?? (n ? n.y + n.r : 1);
    switch (e.type) {
      case 'remedy': f.burst(e.x + Math.cos(e.a), 1.1, e.z + Math.sin(e.a), { n: 6, dir: e.a, cone: 1.1, color: [0xffffff, 0xe8f6ff], speed: 7, up: 1.5, s0: 0.6, s1: 0.2, al: 0.8, drag: 4, shape: HINH.khoi, life: 0.32 }); f.ring(e.x, e.z, { r1: 1.9, dur: 0.24, color: 0xffffff, w: 0.22 }); break;
      case 'remedyReady': { const p = w.player; for (let i = 0; i < 2; i++) f.tam({ hinh: TAM.loe, x: p.x + (i ? 0.5 : -0.4), y: 1.9 + i * 0.3, z: p.z, s0: 0.3, s1: 1.1, dur: 0.3, delay: i * 0.09, color: MAU.khoi }); break; }
      case 'stick': f.tam({ hinh: TAM.vong, x: e.x, y: y + 0.1, z: e.z, s0: 0.3, s1: 1.1, dur: 0.18, w: 0.12, color: 0xffffff, al: 0.8 });
        if (e.kind === 'cao' && n) { this.themVet(n, LOAI.cao, Math.min(0.42, n.r * 0.32), (this._ngau() - 0.5) * 1.1, this.suon()); f.burst(e.x, y, e.z, { n: 3, color: 0xffffff, speed: 3, up: 1, s0: 0.45, s1: 0.15, al: 0.7, shape: HINH.khoi, life: 0.26 }); } else if (e.kind === 'kim') f.tam({ hinh: TAM.loe, x: e.x, y: y + 0.2, z: e.z, s0: 0.5, s1: 1.9, dur: 0.18, color: 0xdfe8ff }); break;
      case 'cupPop': { f.tam({ hinh: TAM.bung, x: e.x, y: y + 0.25, z: e.z, s0: 0.5, s1: 1.75, dur: 0.13, w: 0.2, color: 0x9fe8ff, gan: 1.2 }); f.tam({ hinh: TAM.vong, x: e.x, y: y + 0.25, z: e.z, s0: 0.5, s1: 2.1, dur: 0.22, w: 0.16, color: 0xdff6ff, gan: 1 }); f.burst(e.x, y + 0.3, e.z, { n: 6, color: [0xbfefff, 0xffffff], speed: 6, up: 6, grav: 18, s0: 0.3, shape: HINH.manh, life: 0.42, vr: 16 }); if (e.k === e.n) f.text('BỐP!', e.x, y + 1.1, e.z, { size: this.co(e.x, y, e.z, 0.095), color: '#9fe8ff', dur: 0.42, vy: 0.9 }); st.shake(0.08 + e.k * 0.012); if (n) { const [u, th] = this.cho(n, e.x, e.z); this.themVet(n, LOAI.giac, 0.46, u, th); } break; }
      case 'patchPeel': f.text('XOẸT!', e.x, y + 0.9, e.z, { size: this.co(e.x, y, e.z, 0.075), color: '#fff3d6', dur: 0.5, vy: 1 }); f._hat(MIENG, e.x, y + 0.3, e.z, (Math.random() - 0.5) * 7, 10, (Math.random() - 0.5) * 5, 0.75, 0.95, 0.8, 0, 16, 0xf3e3c0); f.tam({ hinh: TAM.bung, x: e.x, y: y + 0.2, z: e.z, s0: 0.5, s1: 1.7, dur: 0.14, w: 0.25, color: e.ripe ? MAU.chin : 0xffffff, gan: 1.2 }); st.shake(0.12); break;
      case 'needlePierce': { f.tam({ hinh: TAM.loe, x: e.x, y: y + 0.1, z: e.z, s0: 0.6, s1: 2.3, dur: 0.17, color: 0xdfe8ff, gan: 1.4, rot: -e.a }); f.burst(e.x, y, e.z, { n: 4, dir: e.a, cone: 0.7, color: 0xffffff, speed: 14, up: 2, s0: 1, s1: 0.2, drag: 5, shape: HINH.tia, sang: true, life: 0.2 }); st.shake(0.1 + 0.02 * e.k); if (n) { const u = (this._ngau() - 0.5) * 1.1, th = this.suon() * 0.9; this.kimNho.push({ i: n.i, u, th, ng: (this._ngau() - 0.5) * 0.7, t: 0 }); if (this.kimNho.length > TOI_DA.kim) this.kimNho.shift(); this.themVet(n, LOAI.chan, 0.22, u, th, 0.8); } break; }
      case 'needleMiss': case 'needleDrop': f._hat(RUNG, e.x, y + 0.6, e.z, (Math.random() - 0.5) * 3, 4, 1, 0.55, 1.1, 1, 0.6, 9, 0xdfe8f4); break;
      case 'zapStart': st.shake(0.3); break;
      case 'zapHit': { const y2 = n.y + n.r; f.tam({ hinh: TAM.bung, x: n.x, y: y2, z: n.z, s0: n.r * 0.6, s1: n.r * 1.7, dur: 0.14, w: 0.3, color: 0xa9b0ff, gan: 1.4 }); f.burst(n.x, y2, n.z, { n: 6, color: [0xffffff, 0xb9c0ff], speed: 9, up: 6, s0: 0.9, s1: 0.2, drag: 4, shape: HINH.tia, sang: true, life: 0.24 }); st.shake(0.14 + 0.02 * e.k); if (e.k === e.n && e.n > 2) f.text('XẸT x' + e.n + '!', n.x, y2 + 1, n.z, { size: this.co(n.x, y2, n.z, 0.07 + e.n * 0.005), color: '#cfd4ff', dur: 0.7, kieu: 'nen' }); break; }
      case 'zapEnd': f.tam({ hinh: TAM.loe, x: e.x, y: 2.4, z: e.z, s0: 1, s1: 4.5, dur: 0.24, color: 0xc4caff, gan: 1.6 }); for (let i = 0; i < 2; i++) f._hat(RUNG, e.x, 2.6, e.z, (i - 0.5) * 9, 9, 2, 0.8, 1.7, 1.5, 0.6, 12, 0xdfe8f4); break;
      case 'soakBurst': { const y2 = n.y + n.r, r = n.r * (0.9 + 0.7 * e.ngam); f.tam({ hinh: TAM.bung, x: n.x, y: y2, z: n.z, s0: r * 0.7, s1: r * 1.25, dur: 0.15, w: 0.55, al: 0.75, color: 0xffb65c, gan: 1.2 }); f.burst(n.x, y2, n.z, { n: 6, color: [0xffffff, 0xffe3c0, 0xc9fff0], speed: 4, up: 6, s0: 0.75, s1: 1.2, al: 0.6, drag: 2, shape: HINH.khoi, life: 0.6 }); st.shake(0.1); break; }
      case 'dissolve': f.burst(e.x, 1, e.z, { n: 5, color: [0x9ff0d8, 0xffffff], speed: 3.5, up: 3, grav: 10, s0: 0.3, shape: HINH.dom, life: 0.35 }); break;
      case 'stoneHit': f.tam({ hinh: TAM.bung, x: e.x, y, z: e.z, s0: 0.5, s1: 1.0 + e.hot * 0.9, dur: 0.13, w: 0.3, color: 0xff9a3c, gan: 1.3 }); f.burst(e.x, y, e.z, { n: 4, color: [0xffffff, 0xffe8d2], speed: 3, up: 4.5, s0: 0.5, s1: 1.1, al: 0.6, drag: 2, shape: HINH.khoi, life: 0.5 }); if (e.n >= 3) f.text('XÈO', e.x, y + 0.9, e.z, { size: this.co(e.x, y, e.z, 0.045 + e.n * 0.006), color: '#ffcf8a', dur: 0.4, vy: 0.9 }); st.shake(0.08 + 0.1 * e.hot); if (n) { const [u, th] = this.cho(n, e.x + (this._ngau() - 0.5) * n.r, e.z + (this._ngau() - 0.5) * n.r); this.themVet(n, LOAI.da, 0.5, u, th, 0.9); } break;
      case 'stoneEnd': f.tam({ hinh: TAM.bung, x: e.x, y, z: e.z, s0: 0.8, s1: e.r * 1.5, dur: 0.22, w: 0.25, color: 0xffd08a, gan: 1.5 }); f.burst(e.x, y, e.z, { n: 9, color: [0x565066, 0xff7a2a, 0xfff2c4], speed: 8, up: 7, grav: 20, s0: 0.42, s1: 0.25, shape: HINH.manh, life: 0.6, vr: 14 }); st.shake(0.28); break;
    }
  }
  /** Chữ cao bằng mấy phần màn hình -> mét. */
  co(x, y, z, phan) { const s = this.st, o = s.toScreen(x, y, z, this.diem ||= {}); return phan * Math.max(Math.min(s.w, s.h), s.h * 0.6) / Math.max(4, o.k); }
  dispose() { this.grp.traverse(o => o.geometry?.dispose()); this.vet.length = this.kimNho.length = 0; }
}
const W2 = new THREE.Matrix4(), EU = new THREE.Euler();
const LUA = { shape: HINH.giot, sang: true, drag: 0 }, TROI = { shape: HINH.tron, sang: true, al: 0.8 }, GIOT = { shape: HINH.dom, drag: 3.2, al: 0.8, grav: 3 }, SUONG = { shape: HINH.khoi, drag: 3, al: 0.5, fade: 0.25 }, HOI = { shape: HINH.khoi, drag: 1, al: 0.4, fade: 0.2 }, MIENG = { shape: HINH.cao, grav: 20, drag: 0.4 }, RUNG = { shape: HINH.soi, grav: 18, drag: 0.4 };
