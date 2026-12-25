// Cục Đau (bốn loại, có nét mặt), đạn súng mát-xa, giọt dầu. Bài thuốc và dấu vết trên lưng nằm ở thuocView.js. (Studio Đỏ - hiệu ứng giữ file này)
import { THREE, G, XK, MAU, toon, outlineMat, smoothNormals, flat, canvasTex } from './toon.js';
import { HINH, TAM } from './fx.js';
import { ThuocView } from './thuocView.js';
import { yCham } from './trung.js';
import { sat, lerp, damp, angDiff, TAU } from '../core/math.js';

const V = new THREE.Vector3(), S = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), M = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0), C = new THREE.Color(), MAX = 26;
const MAU_CUC = { cuc: 0xff4d63, bam: 0xb8357a, phun: 0xff6f3c, no: 0x9e2038 }, NHAT = { cuc: 0xffc4cb, bam: 0xf2b8da, phun: 0xffd3bd, no: 0xf0a9b4 };

// ------------------------------------------------------------------ DÁNG
/** Gộp nhiều khối có màu thành một lưới (màu nằm ở đỉnh). Mỗi phần: [geometry, mã màu]. */
function gopMau(ds) {
  const p = [], n = [], c = []; for (const [g0, mau] of ds) { const g = smoothNormals(g0); C.set(mau); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(C.r, C.g, C.b); }
  const g = new THREE.BufferGeometry(); for (const [k, a] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3)); return g;
}
const cau = (r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, d = 2) => new THREE.IcosahedronGeometry(r, d).scale(sx, sy, sz).translate(x, y, z);
/** Nặn một quả cầu thành cục lồi lõm. f(x,y,z) trả về độ phồng. */
const nan = (g, f) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const L = V.length(); V.multiplyScalar(1 / L); const k = f(V.x, V.y, V.z); p.setXYZ(i, V.x * k * L, V.y * k * L, V.z * k * L); } return g; };
/** Bán kính thân = 1, chân chạm đất ở y = -1, mặt quay về +x. */
const DANG = {
  // cục u gồ ghề, hai chân ngắn ngủn, đội một cục u con
  cuc: () => gopMau([[nan(cau(0.93, 0, 0, 0, 1, 1, 1, 3), (x, y, z) => 1 + 0.13 * Math.pow(Math.abs(Math.sin(x * 4 + 1) * Math.sin(y * 4.4) * Math.sin(z * 4 + 2)), 0.7) + (y < -0.5 ? -0.1 : 0)), MAU_CUC.cuc], [cau(0.36, -0.22, 0.88, 0.1), 0xff7082], [cau(0.18, -0.12, 1.24, 0.16, 1, 1, 1, 1), 0xffb0ba], [cau(0.3, 0.2, -0.86, 0.42, 1.35, 0.6, 1, 1), 0xb92a44], [cau(0.3, 0.2, -0.86, -0.42, 1.35, 0.6, 1, 1), 0xb92a44]]),
  // con đỉa mũ len: dẹt, sáu chân giác hút, trùm mũ lạnh có cục bông
  bam: () => { const ds = [[cau(1, 0, -0.28, 0, 1.12, 0.62, 1.12, 3), MAU_CUC.bam], [new THREE.SphereGeometry(0.86, 14, 6, 0, TAU, 0, Math.PI * 0.5).scale(1, 0.72, 1).translate(-0.12, 0.02, 0), 0x8fd3f2], [new THREE.TorusGeometry(0.84, 0.13, 6, 16).rotateX(Math.PI / 2).translate(-0.12, 0.06, 0), 0xeafaff], [cau(0.24, -0.16, 0.74, 0), 0xffffff]]; for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * TAU; ds.push([cau(0.26, Math.cos(a) * 1.08, -0.78, Math.sin(a) * 1.08, 1, 0.7, 1, 1), 0xf2a3cf]); } return gopMau(ds); },
  // hình trái lê, hai má phính, vòi loa chĩa ra trước
  phun: () => gopMau([[nan(cau(1, 0, 0, 0, 1, 1, 1, 3), (x, y) => (y > 0 ? 0.92 - 0.2 * y : 1.02)), MAU_CUC.phun], [cau(0.46, 0.5, -0.12, 0.62), 0xff9a6b], [cau(0.46, 0.5, -0.12, -0.62), 0xff9a6b], [new THREE.CylinderGeometry(0.44, 0.2, 0.62, 14, 1, true).rotateZ(-Math.PI / 2).translate(1.12, -0.14, 0), 0xc8431f], [new THREE.TorusGeometry(0.44, 0.1, 6, 16).rotateY(Math.PI / 2).translate(1.42, -0.14, 0), 0xffc09a], [new THREE.CircleGeometry(0.42, 14).rotateY(Math.PI / 2).translate(1.3, -0.14, 0), 0x5a1410], [cau(0.26, -0.05, -0.92, 0.45, 1.2, 0.55, 1, 1), 0xb93e18], [cau(0.26, -0.05, -0.92, -0.45, 1.2, 0.55, 1, 1), 0xb93e18], [new THREE.ConeGeometry(0.16, 0.5, 6).rotateZ(0.5).translate(-0.3, 0.98, 0), 0xffc09a]]),
  // quả bom tròn vo: nắp, ngòi, sọc cảnh báo
  no: () => gopMau([[cau(1, 0, 0, 0, 1, 1, 1, 3), MAU_CUC.no], [new THREE.TorusGeometry(0.985, 0.09, 6, 26).rotateX(Math.PI / 2).translate(0, 0.32, 0), 0xffb3bd], [new THREE.CylinderGeometry(0.34, 0.42, 0.3, 12).translate(0, 1.04, 0), 0x3a2430], [new THREE.CylinderGeometry(0.075, 0.075, 0.5, 6).rotateZ(-0.5).translate(0.1, 1.38, 0), 0xe8d6b8], [cau(0.26, 0.15, -0.92, 0.44, 1.35, 0.55, 1, 1), 0x3a2430], [cau(0.26, 0.15, -0.92, -0.44, 1.35, 0.55, 1, 1), 0x3a2430]]),
};

// ------------------------------------------------------------------ MẶT (tấm hình 4 x 3 ô, mỗi ô 128 điểm ảnh)
const MAT = { buc: 0, nhao: 1, them: 2, phe: 3, lodo: 4, phong: 5, lo: 6, sapno: 7, trung: 8, choang: 9, bep: 10, hoang: 11 };
function hinhMat() {
  return canvasTex(512, 384, g => {
    g.lineCap = g.lineJoin = 'round'; const MUC = '#1a1420';
    const mat = (x, y, rx, ry, px = 0, py = 0, pr = 0.42) => { g.fillStyle = '#fff'; g.strokeStyle = MUC; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.stroke(); if (pr) { g.fillStyle = MUC; g.beginPath(); g.ellipse(x + px, y + py, rx * pr, ry * pr * 1.1, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + px - rx * 0.14, y + py - ry * 0.2, rx * 0.15, 0, TAU); g.fill(); } };
    const net = (w, ...P) => { g.strokeStyle = MUC; g.lineWidth = w; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, cung = (x, y, r, a, b, w = 7) => { g.strokeStyle = MUC; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
    const mieng = (x, y, rx, ry, trong = '#7a1026') => { g.fillStyle = trong; g.strokeStyle = MUC; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.stroke(); }, rang = (x, y, w, h, n) => { g.fillStyle = '#fff'; g.strokeStyle = MUC; g.lineWidth = 4; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 6); g.fill(); g.stroke(); for (let i = 1; i < n; i++) net(3, [x - w / 2 + w * i / n, y - h / 2], [x - w / 2 + w * i / n, y + h / 2]); };
    const giot = (x, y, r, mau = '#9fe0ff') => { g.fillStyle = mau; g.strokeStyle = MUC; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - r * 1.7); g.quadraticCurveTo(x + r * 1.3, y, x, y + r); g.quadraticCurveTo(x - r * 1.3, y, x, y - r * 1.7); g.fill(); g.stroke(); }, ma = (y = 82, mau = 'rgba(255,255,255,.35)') => { g.fillStyle = mau; for (const x of [22, 106]) { g.beginPath(); g.ellipse(x, y, 12, 8, 0, 0, TAU); g.fill(); } };
    const VE = [
      () => { mat(40, 54, 19, 21, 4, 4); mat(88, 54, 19, 21, -4, 4); net(9, [18, 24], [56, 42]); net(9, [110, 24], [72, 42]); rang(64, 97, 44, 17, 4); },                                  // bực
      () => { mat(38, 48, 20, 23, 5, 3, 0.36); mat(90, 48, 20, 23, -5, 3, 0.36); net(10, [12, 16], [56, 36]); net(10, [116, 16], [72, 36]); mieng(64, 97, 31, 20); g.fillStyle = '#fff'; for (const x of [46, 82]) { g.beginPath(); g.moveTo(x - 7, 82); g.lineTo(x + 7, 82); g.lineTo(x, 98); g.fill(); } },    // nhào tới
      () => { mat(38, 52, 22, 25, 0, -2, 0.6); mat(90, 52, 22, 25, 0, -2, 0.6); cung(64, 82, 17, 0.2, Math.PI - 0.2); g.fillStyle = '#ff8fb0'; g.strokeStyle = MUC; g.lineWidth = 4; g.beginPath(); g.ellipse(74, 102, 9, 12, -0.2, 0, TAU); g.fill(); g.stroke(); },                               // thèm
      () => { cung(38, 62, 17, Math.PI + 0.25, TAU - 0.25, 8); cung(90, 62, 17, Math.PI + 0.25, TAU - 0.25, 8); cung(64, 80, 15, 0.1, Math.PI - 0.1); ma(84, 'rgba(255,150,190,.8)'); giot(84, 104, 6); },             // phê (đang bám hút hơi ấm)
      () => { mat(38, 50, 20, 20, 3, 5); mat(90, 50, 20, 20, -3, 5); g.fillStyle = '#d9572c'; for (const x of [38, 90]) { g.beginPath(); g.ellipse(x, 40, 22, 13, 0, Math.PI, TAU); g.fill(); } net(6, [16, 41], [60, 41]); net(6, [68, 41], [112, 41]); },                   // lờ đờ
      () => { net(9, [22, 36], [52, 52], [22, 66]); net(9, [106, 36], [76, 52], [106, 66]); ma(90, 'rgba(255,240,220,.85)'); },                                                              // phồng má
      () => { mat(38, 54, 19, 22, 2, 2, 0.34); mat(90, 54, 19, 22, -2, 2, 0.34); net(8, [16, 34], [52, 22]); net(8, [112, 34], [76, 22]); g.strokeStyle = MUC; g.lineWidth = 6; g.beginPath(); g.moveTo(44, 98); g.quadraticCurveTo(54, 86, 64, 98); g.quadraticCurveTo(74, 110, 84, 98); g.stroke(); giot(112, 56, 7); },           // lo
      () => { mat(38, 50, 24, 27, 0, 0, 0.2); mat(90, 50, 24, 27, 0, 0, 0.2); rang(64, 98, 54, 22, 5); giot(12, 84, 7); giot(116, 84, 7); },                                                     // sắp nổ
      () => { net(10, [20, 34], [52, 50], [20, 66]); net(10, [108, 34], [76, 50], [108, 66]); mieng(64, 94, 14, 16); },                                                                       // trúng đạn
      () => { for (const x of [38, 90]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 52, 24, 0, TAU); g.fill(); g.strokeStyle = MUC; g.lineWidth = 4.5; g.stroke(); g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * 0.27, r = i * 0.46; i ? g.lineTo(x + Math.cos(a) * r, 52 + Math.sin(a) * r) : g.moveTo(x, 52); } g.stroke(); } g.strokeStyle = MUC; g.lineWidth = 6; g.beginPath(); g.moveTo(42, 98); for (let i = 1; i < 6; i++) g.lineTo(42 + i * 9, i % 2 ? 90 : 102); g.stroke(); },   // choáng
      () => { mat(36, 58, 24, 13, 6, 2, 0.5); mat(92, 58, 24, 13, -6, 2, 0.5); mieng(64, 90, 26, 9, '#ff9fb4'); },                                                                              // bẹp dí trong chén
      () => { mat(38, 52, 25, 29, 0, 0, 0.16); mat(90, 52, 25, 29, 0, 0, 0.16); mieng(64, 104, 11, 14); },                                                                                       // hoảng
    ]; VE.forEach((f, i) => { g.save(); g.translate((i % 4) * 128, ((i / 4) | 0) * 128); g.beginPath(); g.rect(0, 0, 128, 128); g.clip(); f(); g.restore(); });
  });
}

export class MinionView {
  constructor(stage, fx) {
    this.st = stage; this.fx = fx; this.grp = new THREE.Group(); stage.scene.add(this.grp); this.t = 0; this.dem = 0; this.nho = new Map();
    const mk = (g, m, n, mau) => { const q = new THREE.InstancedMesh(g, m, n); q.frustumCulled = false; q.count = 0; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (mau) q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage); this.grp.add(q); return q; }; this.mk = mk;
    this.than = {}; for (const k in DANG) { const g = DANG[k](), b = mk(g, toon({ vertexColors: true, rim: 0x8a3a48 }), MAX, true), o = mk(g, outlineMat(0.055), MAX); b.castShadow = true; o.instanceMatrix = b.instanceMatrix; this.than[k] = { b, o, n: 0 }; }
    this.dungMat(); this.dungVet(); this.bong = mk(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0c0610, transparent: true, opacity: 0.26, depthWrite: false }), MAX); this.bong.renderOrder = 1;
    const vien = gopMau([[new THREE.CapsuleGeometry(0.15, 0.34, 4, 10).rotateZ(Math.PI / 2), 0xffffff], [new THREE.TorusGeometry(0.19, 0.055, 6, 12).rotateY(Math.PI / 2).translate(-0.1, 0, 0), 0xffd98a]]); this.dan = mk(vien, flat({ vertexColors: true, keo: 3, transparent: true }), 80, true); const vO = outlineMat(0.045, MAU.muc, 3); vO.transparent = true; this.danO = mk(vien, vO, 80); this.dan.renderOrder = this.danO.renderOrder = 3.4;      // vẽ sau bóng người xuyên thân, kẻo viên đạn vừa ra nòng làm đầu súng hóa bóng
    this.danO.instanceMatrix = this.dan.instanceMatrix;
    const giot = smoothNormals(new THREE.LatheGeometry([[0.001, -0.2], [0.13, -0.17], [0.2, -0.06], [0.19, 0.05], [0.1, 0.2], [0.001, 0.4]].map(p => new THREE.Vector2(...p)), 10)); this.dau = mk(giot, toon({ color: MAU.khoi, rim: 0xeafff6, emissive: 0x0a5a40 }), 90); this.dauO = mk(giot, outlineMat(0.045), 90); this.dauO.instanceMatrix = this.dau.instanceMatrix;
    this.thuoc = new ThuocView(stage, fx, this.grp);
  }
  /** Mặt: các ô vuông áp trước bụng, xoay một nửa về hướng đi, một nửa về máy quay để lúc nào cũng thấy nét mặt. */
  dungMat() {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.mP = at('iP', 4); this.mN = at('iN', 4); g.instanceCount = 0;
    this.mat = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uX: G.uX, uL: G.uL, uM: { value: hinhMat() } }, vertexShader: `attribute vec4 iP, iN; varying vec2 vU; void main(){ vec3 n = normalize(iN.xyz), r = normalize(cross(vec3(0.0, 1.0, 0.0), n)), u = cross(n, r); float f = iN.w; vU = vec2((mod(f, 4.0) + position.x * 0.5 + 0.5) / 4.0, 1.0 - (floor(f / 4.0) + 0.5 - position.y * 0.5) / 3.0);
      vec4 mv = modelViewMatrix * vec4(iP.xyz + (r * position.x + u * position.y) * iP.w - n * dot(position.xy, position.xy) * iP.w * 0.18, 1.0); mv.xyz *= 1.0 - 0.45 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`, fragmentShader: `precision mediump float; ${XK} varying vec2 vU; uniform sampler2D uM; void main(){ vec4 c = texture2D(uM, vU); if (c.a < 0.45) discard; vec3 m = pow(c.rgb / max(c.a, 0.01), vec3(0.4545)); gl_FragColor = vec4(mix(m, vec3(0.05, 0.22, 0.28) * m.g, xk()), 1.0); }` })); this.mat.frustumCulled = false; this.grp.add(this.mat);
  }
  /** Vệt sáng kéo sau đạn và giọt dầu: một dải quay mặt về máy quay. */
  dungVet() {
    const n = 170, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.vA = at('iA', 4); this.vB = at('iB', 3); this.vC = at('iC', 4); g.instanceCount = 0;
    this.vet = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide, uniforms: { uMo: { value: 1 } }, vertexShader: 'attribute vec4 iA, iC; attribute vec3 iB; varying vec2 vU; varying vec4 vC; void main(){ vec3 a = (modelViewMatrix * vec4(iA.xyz, 1.0)).xyz, b = (modelViewMatrix * vec4(iB, 1.0)).xyz, p = mix(a, b, position.x); vec2 d = normalize(b.xy - a.xy + vec2(1e-5)); p.xy += vec2(-d.y, d.x) * position.y * iA.w * (1.0 - position.x * 0.62); p *= 1.0 - 3.0 / max(1.0, -p.z); vU = position.xy; vC = iC; gl_Position = projectionMatrix * vec4(p, 1.0); }', fragmentShader: 'precision mediump float; varying vec2 vU; varying vec4 vC; uniform float uMo; void main(){ float r = 1.0 - vU.x, v = abs(vU.y), a = min(1.0, r * (0.35 + 0.65 * r) * smoothstep(1.0, 0.25, v) * vC.a) * uMo; vec3 m = mix(vC.rgb, vec3(1.0, 0.98, 0.88), smoothstep(0.4, 0.05, v) * smoothstep(0.2, 0.9, r) * 0.7); gl_FragColor = vec4(m * a, a * 0.82); }' })); this.vet.frustumCulled = false; this.vet.renderOrder = 10; this.nV = 0;
    this.vetX = new THREE.Mesh(g, this.vet.material.clone()); this.vetX.material.depthFunc = THREE.GreaterDepth; this.vetX.material.uniforms.uMo.value = 0.42; this.vetX.frustumCulled = false; this.vetX.renderOrder = 10; this.grp.add(this.vet, this.vetX);      // đạn bay khuất sau đầu, sau lưng trùm: vẫn thấy luồng sáng mờ xuyên qua
    this.duoi = Array.from({ length: 10 }, () => ({ t: 9, x: 0, y: 1.24, z: 0, a: 0, L: 0, D: 1 })); this.iD = 0; this.mauD = new THREE.Color(); this.dich = { x: 0, y: 1.24, z: 0, t: 9 };
  }
  keVet(ax, ay, az, bx, by, bz, w, c, al) { const k = this.nV; if (k >= 170) return; this.nV++; this.vA.setXYZW(k, ax, ay, az, w); this.vB.setXYZ(k, bx, by, bz); this.vC.setXYZW(k, c.r, c.g, c.b, al); }

  update(dt, w) {
    this.t += dt; const st = this.st, nen = st.nen, t = this.t; this.nV = 0; for (const k in this.than) this.than[k].n = 0; let nb = 0, nm = 0; const cx = 0, cy = Math.sin(st.pitch), cz = Math.cos(st.pitch), dung = w.mode === 'crack';
    for (const m of w.minions.list) {
      if (m.type === 'con' || nm >= MAX) continue; const T = this.than[m.type] || this.than.cuc, B = this.nhoCua(m), ha = nen ? nen(m.x, m.z) : 0; if (!dung) B.t += dt; let r = m.r, dai = 1, ngua = 0, lac = 0, sang = 1, mat = MAT.buc, a = m.a;
      const pha = m.t * 7, nhun = m.on == null && m.born <= 0 && !m.trap && m.type !== 'phun';
      if (nhun) { const s = Math.sin(pha), c = Math.cos(pha); dai = s > 0 ? 1 + 0.2 * c * (c > 0 ? 1 : 0.4) + 0.05 : 1 - 0.2 * Math.abs(s); ngua = -0.22 * Math.max(0, s); }
      if (m.type === 'cuc') mat = Math.hypot(w.player.x - m.x, w.player.z - m.z) < 3.4 ? MAT.nhao : MAT.buc;
      else if (m.type === 'bam') { mat = m.on != null ? MAT.phe : MAT.them; if (m.on != null) { const h = Math.sin(t * 7 + m.id); dai = 0.86 + 0.1 * h; r *= 1.06 - 0.05 * h; if (!dung && (B.hat -= dt) < 0) { B.hat = 0.22 + Math.random() * 0.16; this.fx.hat({ x: m.x + (Math.random() - 0.5) * 0.9, y: m.y + r + ha, z: m.z + (Math.random() - 0.5) * 0.7, vy: 1.3, vx: (Math.random() - 0.5) * 0.8, drag: 0.8, life: 0.8, s0: 0.42, s1: 0.2, vr: 1.5, color: 0xd6f3ff, shape: HINH.lanh }); } } }
      else if (m.type === 'phun') { const lay = m.st === 'lay', k = lay ? 1 - sat(m.cd / 0.7) : 0; mat = lay ? MAT.phong : MAT.lodo; dai = lay ? 1 + 0.16 * k + 0.04 * Math.sin(t * 50) * k : 1 + 0.05 * Math.sin(t * 5 + m.id) - B.giat * 0.3; r *= 1 + 0.2 * k; ngua = lay ? 0.3 * k : -0.25 * B.giat; if (B.st === 'lay' && !lay) B.giat = 1; B.giat = damp(B.giat, 0, 9, dt); }
      else if (m.type === 'no') { mat = MAT.lo; if (m.st === 'phong') { const k = 1 - sat(m.fuse / 0.9); mat = MAT.sapno; r *= 1 + 0.5 * k; dai = 1 + 0.07 * Math.sin(t * 60) * k; lac = Math.sin(t * 47) * 0.12 * k; sang = Math.sin(m.fuse * m.fuse * 46) > 0 ? 2.6 : 1; if (!dung && Math.random() < dt * 40) this.fx.hat({ x: m.x + 0.2 * r, y: m.y + r * 2.6 + ha, z: m.z, vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 3, vz: (Math.random() - 0.5) * 5, grav: 12, life: 0.25, s0: 0.34, s1: 0.05, color: 0xffe08a, shape: HINH.sao, sang: true }); } }
      if (m.born > 0) { const u = 1 - m.born / 0.55; dai = 1 + 0.5 * (1 - u); r *= u < 0.35 ? lerp(0.35, 1.12, u / 0.35) : 1; mat = MAT.trung; ngua = 0.5 * (1 - u); a = Math.atan2(m.vz, m.vx); }
      if (m.oilT > 0) { mat = MAT.choang; lac = Math.sin(t * 13 + m.id) * 0.35; if (!dung && Math.random() < dt * 14) this.fx.hat({ x: m.x, y: 0.3 + ha, z: m.z, life: 0.4, s0: 0.4, s1: 0.1, vy: 1, color: 0x9ff0d8, shape: HINH.dom }); } if (m.trap) { mat = MAT.bep; dai = 0.62; r *= 0.92; } if (m.voT > 0) { mat = MAT.hoang; r *= 1.12; dai = 1.12; } if (m.hitT > 0) { sang = 2.4; dai *= 1 - 0.28 * (m.hitT / 0.12); mat = MAT.trung; }
      const ng = 1 / Math.sqrt(dai), y = m.y + r * dai * (m.type === 'bam' ? 0.8 : 0.98) + ha; Q.setFromEuler(E.set(lac, -a, ngua, 'YZX')); M.compose(V.set(m.x, y, m.z), Q, S.set(r * ng, r * dai, r * ng)); const i = T.n++; T.b.setMatrixAt(i, M); T.b.instanceColor.setXYZ(i, sang, sang, sang);
      const px = Math.cos(a) * 0.6 + cx, py = 0.12 + cy * 0.62, pz = Math.sin(a) * 0.6 + cz * 0.75, L = Math.hypot(px, py, pz), z0 = m.type === 'phun' ? 0.2 : m.type === 'bam' ? -0.3 : 0.02, dx = px / L, dy = py / L, dz = pz / L; this.mP.setXYZW(nm, m.x + dx * r * ng * 0.94, y + (dy * 0.9 + z0) * r * dai, m.z + dz * r * ng * 0.94, r * (m.type === 'phun' ? 0.66 : m.type === 'bam' ? 0.9 : 0.78)); this.mN.setXYZW(nm++, dx, dy, dz, mat);
      if (m.on == null) { M.makeScale(r * 1.05 / (1 + m.y), 1, r * 1.05 / (1 + m.y)).setPosition(m.x, 0.04 + ha, m.z); this.bong.setMatrixAt(nb++, M); } B.st = m.st; B.thay = this.dem;
    }
    if (++this.dem % 240 === 0) for (const [id, b] of this.nho) if (b.thay < this.dem - 200) this.nho.delete(id);
    for (const k in this.than) { const T = this.than[k]; T.b.count = T.o.count = T.n; if (T.n) { T.b.instanceMatrix.needsUpdate = true; T.b.instanceColor.needsUpdate = true; } } this.bong.count = nb; this.bong.instanceMatrix.needsUpdate = true; this.mat.geometry.instanceCount = nm; this.mP.needsUpdate = this.mN.needsUpdate = true;
    // đạn súng mát-xa: viên thuốc có vòng rung, kéo vệt sáng dài; viên vừa chạm đích thì vệt còn nán lại một nhịp, nên nhìn thoáng qua là một luồng nối súng với lưng trùm. Càng gần càng dày và vàng.
    let k = 0; const P = w.player, dich = P.target?.n || P.target?.m || P.target?.t, xa = dich ? Math.hypot(dich.x - P.x, dich.z - P.z) - dich.r - P.r : 9, gan = sat((6 - xa) / 5.4), sg = this.fx.sangNen, vang = this.mauD.copy(this.fx.color(sg ? 0xff7d14 : 0xffd684)).lerp(this.fx.color(sg ? 0xff6200 : MAU.chin), 0.15 + 0.85 * gan), xanh = this.fx.color(MAU.khoi), to = 1.4 + 0.25 * gan, be = 0.29 + 0.13 * gan;
    const n0 = (nen ? nen(P.x, P.z) : 0) + 1.24, len = P.target?.n ? yCham(P.target.n) - n0 : 0, D = Math.max(1, xa + P.r - 0.9), cao = d => n0 + len * sat(d / D);      // khớp nằm cao thì viên đạn bay dốc lên đúng chỗ sao nổ
    for (const s of w.shots.list) { if (k >= 80) break; const ca = Math.cos(s.a), sa = Math.sin(s.a), d = s.d ?? 9, nay = s.bo >= 0, y = nay ? yCham(w.boss.sk.nodes[s.bo]) : cao(d), p = 1 + 0.16 * Math.sin(t * 60 + s.id), le = 0.12 * Math.max(0, 1 - d / 3), sx = s.x - sa * le, sz = s.z + ca * le; Q.setFromAxisAngle(UP, -s.a); M.compose(V.set(sx, y, sz), Q, S.set(1.05 / p, p, p).multiplyScalar(to)); this.dan.setMatrixAt(k, M); this.dan.instanceColor.setXYZ(k++, 1, nay ? 0.82 : 1 - 0.1 * gan, nay ? 0.45 : 1 - 0.4 * gan); const L = Math.min(3.6, d); this.keVet(sx, y, sz, sx - ca * L, nay ? y : cao(d - L), sz - sa * L, be, vang, sg ? 2 : 1.4); }
    for (const q of this.duoi) { if (q.t > 0.1) continue; const u = q.t / 0.1, L = q.L * (1 - u); this.keVet(q.x, q.y, q.z, q.x - Math.cos(q.a) * L, lerp(q.y, n0, sat(L / q.D)), q.z - Math.sin(q.a) * L, be * (1 - 0.4 * u), vang, (sg ? 1.8 : 1.2) * (1 - u)); q.t += dt * this.fx.tg; }
    const H = this.dich; H.t += dt * this.fx.tg; if (P.firing && H.t < 0.24 && w.mode === 'play') { const c = Math.cos(P.aim), s = Math.sin(P.aim), g = P.ghi, be2 = 0.15 + 0.08 * gan + 0.16 * g, al = ((sg ? 0.45 : 0.24) + 0.5 * P.recoil) * (0.75 + 0.5 * gan) + 0.4 * g, x0 = P.x + c * 1.2 - s * 0.1, z0 = P.z + s * 1.2 + c * 0.1; this.keVet(H.x, H.y, H.z, x0, n0, z0, be2, vang, al); this.keVet(x0, n0, z0, H.x, H.y, H.z, be2, vang, al); }      // luồng nền: sáng lên theo từng phát, ghì sát thì liền một dải dày
    this.dan.count = this.danO.count = k; this.dan.instanceMatrix.needsUpdate = this.dan.instanceColor.needsUpdate = true;
    // giọt dầu: nảy ra, rồi hút về người chơi
    let l = 0; for (const o of w.oils) { if (l >= 90) break; const y = o.y + (nen ? nen(o.x, o.z) : 0), hut = o.t > 0.35; if (hut) { const dx = P.x - o.x, dz = P.z - o.z, d = Math.hypot(dx, dz) || 1, L = Math.min(2.2, 0.3 + (o.t - 0.35) * 5); E.set(0, -Math.atan2(dz, dx), Math.PI / 2); M.compose(V.set(o.x, y, o.z), Q.setFromEuler(E), S.set(0.95, 1.25, 0.95)); this.keVet(o.x, y, o.z, o.x - dx / d * L, y, o.z - dz / d * L, 0.2, xanh, 0.75); } else M.compose(V.set(o.x, y, o.z), Q.identity(), S.setScalar(1 + 0.25 * Math.sin(o.t * 22))); this.dau.setMatrixAt(l++, M); }
    this.dau.count = this.dauO.count = l; this.dau.instanceMatrix.needsUpdate = true;
    this.vet.geometry.instanceCount = this.nV; this.vet.visible = this.vetX.visible = this.nV > 0; for (const a of [this.vA, this.vB, this.vC]) a.needsUpdate = true; this.thuoc.update(dt, w);
  }
  nhoCua(m) { let b = this.nho.get(m.id); if (!b) this.nho.set(m.id, b = { t: 0, hat: Math.random() * 0.3, giat: 0, st: '', thay: 0 }); return b; }

  on(e, w) {
    const f = this.fx, st = this.st; this.thuoc.on(e, w);
    switch (e.type) {
      case 'pop': this.vo(e); break;
      case 'impact': { const q = this.duoi[this.iD = (this.iD + 1) % 10], p = w.player, n = e.node != null ? w.boss.sk.nodes[e.node] : null, H = this.dich; q.t = 0; q.x = e.x; q.y = n ? yCham(n) : 1.24; q.z = e.z; q.a = e.a; q.D = Math.max(0.4, Math.hypot(e.x - p.x, e.z - p.z) - 1.2); q.L = Math.min(3.6, q.D); if (Math.abs(angDiff(e.a, Math.atan2(e.z - p.z, e.x - p.x))) < 0.2) { H.x = q.x; H.y = q.y; H.z = q.z; H.t = 0; } break; }
      case 'comboEnd': { const y = 2.7; f.text(e.n + ' cục liền tay!', e.x, y, e.z, { size: this.co(e.x, y, e.z, 0.075), color: '#bff7e2', font: 'Baloo 2', manh: true, dur: 1, vy: 0.8, tilt: 0 }); break; }
      case 'spawn': if (e.node != null) { const n = w.boss.sk.nodes[e.node], y = n.y + n.r * 0.8; f.burst(n.x, y, n.z, { n: 3, color: [0xff8a98, 0xffd0d6], speed: 4, up: 6, grav: 18, s0: 0.3, shape: HINH.giot, life: 0.4 }); f.hat({ x: n.x, y: y + 0.3, z: n.z, life: 0.16, s0: 0.5, s1: 1.9, al: 0.7, color: 0xffd0d6, shape: HINH.vong, sang: true }); } break;
      case 'cling': f.burst(e.x, w.boss.sk.nodes[e.node].y + 1, e.z, { n: 5, color: [0xd6f3ff, 0xffffff], speed: 3, up: 2.5, s0: 0.42, vr: 4, shape: HINH.lanh, life: 0.6 }); break;
      case 'fuse': f.text('!', e.x, 2.6, e.z, { size: this.co(e.x, 2, e.z, 0.1), color: '#ffffff', dur: 0.7, vy: 0.4, tilt: 0 }); break;
      case 'phongma': f.burst(e.x, 1, e.z, { n: 3, color: 0xffffff, speed: 2, up: 1, s0: 0.36, s1: 0.1, al: 0.6, shape: HINH.khoi, life: 0.3 }); break;
      case 'boom': f.tam({ hinh: TAM.bung, x: e.x, y: 1, z: e.z, s0: 0.8, s1: e.r * 1.25, dur: 0.22, w: 0.25, color: 0xffb13d, gan: 1.4 }); f.burst(e.x, 0.6, e.z, { n: 9, color: [0xffe3c4, 0xd9b8a8, 0xffffff], speed: 7, up: 3.5, s0: 1.2, s1: 0.5, al: 0.9, drag: 4, shape: HINH.khoi, life: 0.6 }); st.shake(0.34); break;
      case 'slip': f.burst(e.x, 0.4, e.z, { n: 4, color: [0x9ff0d8, 0xffffff], speed: 3, up: 3, grav: 12, s0: 0.3, shape: HINH.dom, life: 0.35 }); break;
    }
  }
  /** Vỡ như bong bóng nước: da rách bay ra, nước tóe thành vành, rồi loang xuống sàn. Vỡ liên tiếp thì số đếm to dần. */
  vo(e) {
    const f = this.fx, r = e.r || 0.55, y = (e.y || 0) + r, dam = MAU_CUC[e.loai] || MAU_CUC.cuc, nhat = NHAT[e.loai] || NHAT.cuc, lon = e.loai === 'no' ? 1.4 : 1;
    f.tam({ hinh: TAM.bung, x: e.x, y, z: e.z, s0: r * 0.9, s1: r * 2.5 * lon, dur: 0.13, w: 0.15, color: nhat, gan: 1 }); f.tam({ hinh: TAM.vong, x: e.x, y, z: e.z, s0: r, s1: r * 2.9 * lon, dur: 0.2, w: 0.14, color: 0xffffff, al: 0.8, gan: 1 });
    f.burst(e.x, y, e.z, { n: 5, color: dam, speed: 7, up: 6, grav: 20, r: r * 0.6, s0: 0.42, s1: 0.3, shape: HINH.manh, life: 0.5, vr: 18 }); f.burst(e.x, y * 0.7, e.z, { n: 8, color: [nhat, 0xffffff], speed: 6, up: 7.5, grav: 22, r: r * 0.7, s0: 0.36, s1: 0.18, shape: HINH.giot, life: 0.55, vr: 0 });
    f.tam({ hinh: TAM.toe, nam: true, sang: false, x: e.x, y: 0.05, z: e.z, s0: r * 0.7, s1: r * 2.1 * lon, dur: 0.7, giu: 0.25, color: nhat, al: 0.5, nhanh: 1, rot: Math.random() * TAU }); this.st.shake(0.05 + Math.min(0.14, e.combo * 0.015));
    if (e.combo && e.combo % 5 === 0) f.text(e.combo + ' CỤC!', e.x, y + r + 0.4, e.z, { size: this.co(e.x, y, e.z, 0.07 + Math.min(15, e.combo) * 0.003), color: '#2fe0a5', dur: 0.55, vy: 1.2, kieu: 'nen' });      // 'xN' để dành cho chuỗi khớp chín; vỡ cục thì chỉ reo ở mốc 5, 10, 15
  }
  /** Chữ cao bằng mấy phần màn hình -> mét. */
  co(x, y, z, phan) { const s = this.st, o = s.toScreen(x, y, z, this.diem ||= {}); return phan * Math.max(Math.min(s.w, s.h), s.h * 0.6) / Math.max(4, o.k); }
  dispose() { this.thuoc.dispose(); this.st.scene.remove(this.grp); this.mat.material.uniforms.uM.value.dispose(); this.grp.traverse(o => o.geometry?.dispose()); }
}
