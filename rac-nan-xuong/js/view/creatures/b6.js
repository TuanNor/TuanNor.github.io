// Ngoại hình BN6 — Cụ Rùa cõng thị trấn: dãy gò giữa phố là cột sống, đầu cụ ngoái lại ở mép trên, bốn chân chèo ở góc. (Studio Xanh - họa sĩ giữ)
import { THREE, G, XK, MAU, xVat } from '../toon.js';
import { Roi, gapMat, KhuonMat, Mieng, nanDa, truc, dung, dat, cau, nhong, hop, tru, vanh, ong, tam, chom, non } from '../roi.js';
import { theo, netMat, doDau, conNguoi, vienTan, anCham, VETNUT } from '../xanhkit.js';
import { gomMini } from '../mini.js';
import { HINH } from '../fx.js';
import { clamp, damp, lerp, sat, smooth, hyp, TAU } from '../../core/math.js';

const DA = 0x9a8fc4, DA2 = 0x7d72ab, NHAT = 0xd3cbea, CN = new THREE.Color(0xd3cbea), KHAN = 0x34397f, V = new THREE.Vector3(), W = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const CHAN = [['TT', -1, -1], ['TP', 1, -1], ['ST', -1, 1], ['SP', 1, 1]];

/** Đầu cụ, cổ nhiều ngấn, bốn chân chèo. +x là phía mặt nhìn tới. */
function veCu(R) {
  for (let i = 0; i < 6; i++) { R.khop('co' + i); R.them('co' + i, cau(1.05, 2.5 - i * 0.07, 2.7 - i * 0.08, 12, 8), i % 2 ? DA : 0x8c81b8); }
  R.khop('dau'); R.k.dau.rotation.order = 'YZX'; const son = (x, y, z, c) => c.set(DA).lerp(CN, smooth(sat((-y - 0.55) * 1.6)));
  R.them('dau', cau(3.1, 2.7, 3.35, 20, 13), son, { y: 0.2 }).them('dau', cau(2.2, 1.7, 2.75, 18, 11), son, { x: 1.75, y: -0.5 }).them('dau', cau(1.0, 0.7, 1.35, 11, 7), DA, { x: 3.2, y: 0.05 });
  for (const s of [-1, 1]) { R.them('dau', cau(0.13, 0.16, 0.2, 8, 6), 0x3a3160, { x: 4.12, y: 0.22, z: s * 0.42, vien: false }).them('dau', ong([[2.55, 0.35, s * 2.5], [2.0, 0.1, s * 2.95], [1.2, 0.2, s * 3.2]], 0.07, 0.05, 10, 5), 0x5c5290, { vien: false }).them('dau', ong([[2.75, 0.05, s * 2.35], [2.2, -0.25, s * 2.85], [1.5, -0.2, s * 3.1]], 0.07, 0.05, 10, 5), 0x5c5290, { vien: false }); R.khop('ma' + s, 'dau', 2.75, -0.75, s * 1.95); R.them('ma' + s, cau(0.25, 0.42, 0.55, 12, 8), 0xffa6bd, { ry: -s * 0.75, vien: false, sang: 0.1 }); }
  const mat = [-1, 1].map(s => gapMat(R, 'm' + s, 'dau', { x: 1.55, y: 1.65, z: s * 1.45, r: 1.2, ben: s, da: DA2, iris: 0x4a6fc0, conTo: 0.44, xoay: 0.22, ngua: 0.34, may: 0xffffff, mayDay: 0.24, mayDai: 1.15, mayX: 0.7, mayY: 1.2 }));
  // khăn xếp của ông cụ: mấy vòng vải quấn, chừa đỉnh đầu
  for (let i = 0; i < 3; i++) R.them('dau', vanh(2.35 - i * 0.2, 0.42, 20, 6).rotateX(Math.PI / 2), i % 2 ? 0x2a2f6e : KHAN, { x: -0.95, y: 2.0 + i * 0.42, rz: 0.2 }); R.them('dau', cau(1.7, 0.7, 1.7, 12, 5), 0x2a2f6e, { x: -1.2, y: 2.75, rz: 0.2 });
  // râu bạc: năm lọn tròn mềm mọc dưới cằm, chảy ra trước
  for (let i = 0; i < 5; i++) { const k = Math.abs(i - 2); R.khop('rau' + i, 'dau', 2.75 - k * 0.3, -1.95, (i - 2) * 0.66); R.them('rau' + i, ong([[-0.3, 0, 0], [0.9, -0.12, (i - 2) * 0.05], [2.0 - k * 0.45, 0.02, (i - 2) * 0.12], [2.7 - k * 0.7, 0.3, (i - 2) * 0.3]], 0.62, 0.26, 9, 7), i % 2 ? 0xe9e6f6 : 0xffffff); }
  for (const [x, y, z, r] of [[1.5, 2.15, 0.1, 0.34], [-0.6, 0.9, 3.0, 0.42], [-1.2, 0.5, -3.0, 0.5], [0.4, 0.2, 3.25, 0.28]]) R.them('dau', cau(r, r * 0.8, r, 8, 5), DA2, { x, y, z, sx: 0.6, vien: false });
  R.khop('luoi', 'dau', 3.55, -0.95, 0.5); R.them('luoi', nhong(0.42, 0.9, 10), 0xff8fa8, { x: 0.4, y: -0.1, rz: -0.8, sy: 0.55 });
  return mat;
}
function veChan(R) {
  for (const [t] of CHAN) { R.khop('v' + t); R.them('v' + t, cau(0.62, 1.75, 1.9, 11, 7), DA, { x: 0.5 }); R.khop('b' + t); R.k['b' + t].rotation.order = 'YZX'; const g = (x, y, z, c) => c.set(DA).lerp(CN, smooth(sat(-y * 1.8))); R.them('b' + t, cau(3.7, 0.95, 2.5, 16, 8), g, { x: 1.6 }); for (const [x, z, r] of [[0.6, 0.6, 0.62], [2.2, -0.7, 0.5], [-0.6, -0.5, 0.45], [2.9, 0.8, 0.36]]) R.them('b' + t, cau(r, 0.16, r * 0.85, 8, 4), DA2, { x: x + 0.4, y: 0.86 - (x - 0.4) ** 2 * 0.045, z, rz: -(x - 0.4) * 0.09, vien: false }); for (let i = -1; i <= 1; i++) R.them('b' + t, cau(0.62, 0.42, 0.42, 9, 6), 0xf3eee0, { x: 5.0 - Math.abs(i) * 0.5, y: 0.05, z: i * 1.2 }); }
}
/** Nhà ngói nhỏ (cao chừng ngang gối người chơi). */
export function nhaNgoi(them, ten, i, o = {}) {
  const t = [0xfff1d8, 0xf6dcc4, 0xe3ecf6, 0xfbe4ea][i % 4], n = [0xb06a4a, 0x8a5f94, 0xa65f48, 0x4f74a8, 0xb87550][(i * 7) % 5], w = o.w ?? 1.5, h = o.h ?? 0.62, d = o.d ?? 1.15, sang = { vien: false, sang: 0.35 };
  them(ten, hop(w, h, d, 0.05, 0), t, { ...o, y: h / 2 }); const c1 = new THREE.Color(n), c2 = new THREE.Color(n).multiplyScalar(0.62), nx = o.x || 0, nz = o.z || 0, ca = Math.cos(o.ry || 0), sa = Math.sin(o.ry || 0); them(ten, tam([[-d * 0.68, 0], [d * 0.68, 0], [0, h * 0.95]], w * 1.16, 0).rotateY(Math.PI / 2), n, { ...o, y: h * 0.96 });
  for (const k of [-0.38, -0.13, 0.13, 0.38]) them(ten, dat(hop(0.07, 0.05, d * 0.86, 0.01, 0), { x: w * k, y: h * 1.44, z: d * 0.33, rx: Math.atan2(h * 0.95, d * 0.68) }), c1.clone().multiplyScalar(1.35), { ...o, vien: false }); them(ten, dat(hop(w * 1.18, 0.05, d * 0.84, 0.01, 0), { y: h * 1.44, z: -d * 0.345, rx: -Math.atan2(h * 0.95, d * 0.68) }), c2, { ...o, vien: false }); them(ten, hop(w * 1.2, 0.1, 0.12, 0.02, 0), 0x5e4038, { ...o, y: h * 1.92, vien: false });
  const X = (g2, m, p) => them(ten, dat(g2, p), m, { ...o, ...sang }); X(hop(0.3, 0.42, 0.04, 0.01, 0), 0x6e4a3a, { x: -w * 0.2, y: 0.22, z: d / 2 + 0.01 }); X(hop(0.3, 0.26, 0.04, 0.01, 0), 0xfff6d0, { x: w * 0.22, y: 0.34, z: d / 2 + 0.01 });
}

export default {
  ten: 'Cụ Rùa', da: DA, bung: NHAT, pal: { da: 0xc99a66, da2: 0xddb685, bung: 0x9c7048, chan: DA }, body: { w: 1.08, h: 0.82, bung: 0.7 }, rim: 0x4a3a2a, vien: 0.085, so: false, suon: 9,
  build({ view, grp, boss, stage }) {
    anCham(view);
    const N = boss.sk.nodes, T = boss.sk.treat, n0 = N.length, fx = () => view.fx || dung.fx, xanh = new Float32Array(n0), xep = new Float32Array(n0), s0 = view.skins[0];
    // --- dãy gò: ống da nắn thành từng ụ; khỏi thì xẹp phẳng và mọc cỏ
    nanDa(view, { phong(s, o) { const i = Math.min(n0 - 2, Math.floor(s)), f = s - i, u = 0.5 + 0.5 * Math.cos(f * TAU), fl = lerp(xep[i], xep[i + 1], smooth(f)), mep = sat(Math.min(s, n0 - 1 - s) - 0.15); o.h = lerp(0.62 + 0.38 * u, 0.2 + 0.08 * u, fl) * (0.3 + 0.7 * mep); o.w = (0.8 + 0.2 * u) * (1 + 0.16 * fl) * (0.5 + 0.5 * mep); o.y = 0.7 * (o.h - 1); } });
    const V1 = s0.K + 1, aG = new Float32Array(s0.R * V1); s0.g.setAttribute('aCo', new THREE.BufferAttribute(aG, 1).setUsage(THREE.DynamicDrawUsage)); const cu = s0.mat.onBeforeCompile; s0.mat.customProgramCacheKey = () => 'toongo6';
    s0.mat.onBeforeCompile = s => { cu(s); s.vertexShader = 'attribute float aCo; varying float vCo; varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCo = aCo; vWp = position;'); s.fragmentShader = 'varying float vCo; varying vec3 vWp;\n' + VETNUT + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { float k = smoothstep(0.35, 0.65, vCo + (nhieu(vWp.xz * 1.7) - 0.5) * 0.5); float nu = nut(vWp.xz * 0.95); diffuseColor.rgb *= 1.0 - 0.42 * (1.0 - smoothstep(0.03, 0.075, nu)) * (1.0 - k); vec3 co = mix(vec3(0.24, 0.52, 0.13), vec3(0.36, 0.66, 0.18), step(0.5, nhieu(vWp.xz * 2.3))); vec2 q = vWp.xz * 1.15; vec2 o = floor(q); float h = hs(o); co = mix(co, h > 0.6 ? vec3(1.0, 0.93, 0.98) : vec3(0.72, 0.6, 1.0), step(0.55, h) * (1.0 - smoothstep(0.12, 0.17, length(fract(q) - 0.5 - (vec2(hs(o + 3.1), hs(o + 9.7)) - 0.5) * 0.5)))); diffuseColor.rgb = mix(diffuseColor.rgb, co, k); }`); };
    const vm = new THREE.MeshBasicMaterial({ color: MAU.muc, side: THREE.BackSide }); vm.onBeforeCompile = s => { s.uniforms.uX = G.uX; s.uniforms.uL = G.uL; s.vertexShader = 'attribute float aCo;\n' + s.vertexShader.replace('#include <project_vertex>', 'vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalize(normalMatrix * normal) * 0.085 * (1.0 - smoothstep(0.1, 0.8, aCo)); gl_Position = projectionMatrix * mvPosition;'); s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.05, 0.3, 0.4), xk());\n#include <opaque_fragment>'); }; vm.customProgramCacheKey = () => 'viengo6'; s0.o.material = vm; s0.m.castShadow = false;
    // --- nhà, cây, cột đèn hai bên phố: trượt theo gò, thấy chân người chơi tới thì lún xuống né
    const P = new Roi(grp), nha = []; T.forEach((n, i) => { const t = 'h' + i, s = i % 2 ? 1 : -1, xa = 2.35 + (i % 3) * 0.28; P.khop(t); P.k[t].rotation.order = 'YZX'; nhaNgoi((a, b, c, d) => P.them(a, b, c, d), t, i, { w: 1.35 + (i % 3) * 0.18 }); nha.push({ t, n, s, xa, lech: (i % 4 - 1.5) * 0.2, k: 1, v: 0, x: 0, z: 0 }); const c = 'c' + i; P.khop(c); if (i % 3 === 0) { P.them(c, tru(0.05, 0.07, 0.9, 6), 0x5b4a8a, { y: 0.45 }).them(c, cau(0.17, 0.2, 0.17, 9, 6), 0xfff4d6, { y: 0.98, sang: 0.5 }).them(c, non(0.24, 0.16, 7), 0x5b4a8a, { y: 1.1 }); } else { P.them(c, tru(0.08, 0.12, 0.5, 6), 0x8a5f3c, { y: 0.25 }).them(c, cau(0.46, 0.44, 0.46, 7, 5), i % 3 === 1 ? 0x6fa84a : 0x86b84f, { y: 0.78 }).them(c, cau(0.3, 0.28, 0.3, 6, 4), i % 3 === 1 ? 0x82bb57 : 0x9ccb62, { x: 0.12, y: 1.12 }); } nha.push({ t: c, n, s: -s, xa: xa - 0.35, lech: 0.35, k: 1, v: 0, x: 0, z: 0, cay: true }); }); vienTan(P.xong({ vien: 0.055, rim: 0x3a3040 }), 0.055);
    // --- cụ
    const R = new Roi(grp), mat = veCu(R); vienTan(R.xong({ vien: 0.13, rim: 0x5a5080, bong: false }), 0.13); const RC = new Roi(grp); veChan(RC); vienTan(RC.xong({ vien: 0.13, rim: 0x5a5080 }), 0.13); const mieng = new Mieng(R.k.dau, { be: (y, z) => 1.75 + 2.22 * Math.sqrt(Math.max(0.04, 1 - ((y + 0.5) / 1.75) ** 2 - (z / 2.8) ** 2)), y: -0.95, rong: 1.35, cao: 1.15, muc: 0.12 }), mt = new KhuonMat(R, mat, mieng);
    const mini = gomMini(grp, ['b1', 'b2', 'b3', 'b4', 'b5'], { con: 5 }), xx = new THREE.InstancedMesh(nguoiMua(), xVat({ k: 0.95 }), 14); xx.frustumCulled = false; xx.renderOrder = 7; grp.add(xx); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(1, 1, 1);
    const P0 = { x: 0, y: 1.15, z: -13.9, ngua: 0.5, xoay: 0, nghieng: 0 }, D = { ...P0 }, chi = CHAN.map(([ten, sx, sz]) => ({ ten, sx, sz, x: sx * 24, y: -3, z: sz * 11, ng: 0 })); let t = 0, uKhoi = 0, ben = 1;
    return {
      update(dt, b) {
        t += dt; const X = R.k, A = b.anim, q = A.dur ? sat(A.t / A.dur) : 0, lim = b.stunT > 0 || b.mood === 'lim', phe = b.mood === 'phe', w = b.w, p = w.player, dd = doDau(b), d3 = b.phase >= 3, C = {}, d = b.d; uKhoi = damp(uKhoi, phe ? 1 : 0, 1.2, dt);
        // gò và nhà
        for (const n of N) { const khoi = n.treat ? (n.st === 3 ? 1 : 0) : dd > 0.99 ? 1 : 0; xanh[n.i] = damp(xanh[n.i], khoi, 2.6, dt); xep[n.i] = damp(xep[n.i], khoi, 7, dt); }
        for (let j = 0; j < s0.R; j++) { const s = clamp((j - s0.cap) / s0.M, 0, n0 - 1), i = Math.min(n0 - 2, Math.floor(s)), g = lerp(xanh[i], xanh[i + 1], s - i); for (let k = 0; k < V1; k++) aG[j * V1 + k] = g; } s0.g.attributes.aCo.needsUpdate = true;
        const rung = A.name === 'dongdat' ? q : A.name === 'vanminh' ? 0.6 : A.name === 'nutdat' ? 0.4 : 0;
        for (const h of nha) { const n = h.n, B = P.k[h.t], c = Math.cos(n.ang), s = Math.sin(n.ang), wb = view.j[n.i].w; h.x = n.x + c * h.lech - s * h.s * h.xa; h.z = n.z + s * h.lech + c * h.s * h.xa; const gan = hyp(p.x - h.x, p.z - h.z), kx = p.y < 1 && gan < 1.25 ? 0.12 : 1; h.v += ((kx - h.k) * 230 - h.v * 13) * Math.min(dt, 1 / 30); h.v -= wb.v * 0.06; h.k = clamp(h.k + h.v * Math.min(dt, 1 / 30), 0.08, 1.45); const m = h.cay ? lerp(0.72, 1.12, xanh[n.i]) : 1; B.position.set(h.x, 0.02 + Math.abs(Math.sin(t * 31 + n.i)) * 0.16 * rung, h.z); B.scale.set(m * (1.25 - h.k * 0.25), m * h.k, m * (1.25 - h.k * 0.25)); B.rotation.set(n.kink * n.side * 0.17 * (h.cay ? 0.5 : 1) + Math.sin(t * 27 + n.i) * 0.05 * rung, h.cay ? n.i : -Math.PI / 2 * Math.sign(h.s) * 0 + Math.sin(n.i * 9) * 0.16, n.kink * n.side * 0.1); }
        // đầu cụ: tựa cằm lên mép mai, ngoái nhìn theo người chơi
        if (p.x * ben > 6) ben = -ben; C.x = clamp(p.x * 0.55 + ben * 7.2, -9.5, 12) + Math.sin(t * 0.5) * 0.4; C.xoay = clamp((D.x - p.x) * 0.035, -0.5, 0.5); C.y = P0.y + Math.sin(t * 1.2) * 0.14; if (p.z < -7.5 && Math.abs(p.x - D.x) < 5.5) { C.z = -17; C.y = 1.6; }        // người chơi lại gần thì cụ rụt đầu ra sau nhường chỗ
        const dau = d.chi?.[4]; let k = 11;
        if (dau && (dau.gio > 0.01 || dau.dap < 0.55)) { const nen = dau.dap < 0.55; C.x = dau.x; C.xoay = 0; C.z = lerp(P0.z, dau.z - 2.6, nen ? 1 : smooth(dau.gio)); C.y = nen ? 1.7 : 1.5 + dau.gio * 4.4; C.ngua = nen ? 0.5 : 0.1; k = nen ? 40 : 11; }
        else if (lim) { C.y = 0.4; C.ngua = 0.85; C.nghieng = Math.sin(t * 2.2) * 0.22; } else if (phe) { C.y = 1.9 + Math.sin(t * 3) * 0.3; C.nghieng = Math.sin(t * 2) * 0.14; C.ngua = 0.62; }
        else if (A.name === 'dongdat') { C.z = lerp(P0.z, -19.5, smooth(sat(q * 1.6))); C.y = lerp(1.5, -0.6, q); } else if (A.name === 'nhiptim') { C.ngua = 0.62; C.y = 0.8 + Math.exp(-((q * 3) % 1.5) * 4) * 0.4; } else if (A.name === 'thodai') { C.y = lerp(2.2, 0.2, smooth(sat((q - 0.4) / 0.6))); C.ngua = lerp(0.8, 0.2, q); } else if (A.name === 'nuoctran') C.nghieng = 0.25 * Math.sin(q * Math.PI);
        const kx = D.x; theo(D, P0, C, k, dt); if (k < 20) D.x = damp(kx, C.x, 2.2, dt); X.dau.position.set(D.x, D.y, D.z); X.dau.rotation.set(D.nghieng, -Math.PI / 2 + D.xoay, D.ngua); const th = 1 + Math.sin(t * 1.2) * 0.012; X.dau.scale.set(th, 1 / th, th);
        for (let i = 0; i < 6; i++) { const u = i / 5, B = X['co' + i]; W.set(-7.5, -4.4, -14.2).multiplyScalar((1 - u) ** 2); V.set(-5.5, -1.5, -25.5).multiplyScalar(2 * u * (1 - u)); W.add(V); W.x += (D.x - 0.2) * u * u; W.y += (D.y - 0.9) * u * u; W.z += (D.z - 2.4) * u * u; B.position.copy(W); truc(B, V.set(5.5 + D.x * u, 3.5, lerp(-16, 9, u)), UP); }
        const net = netMat(b, 0, dd), nn = { ...net }; if (!lim && !phe) { nn.mo = d3 ? 0.42 : 0.6 + 0.12 * dd; nn.run = 0.3; nn.rang = 0; nn.mom *= 0.75; if (A.name === 'dapdau') { nn.moT = -1; nn.mo = 0.75; } if (A.name === 'nhiptim') { nn.mo = 0.02; nn.rang = 0; nn.mom = 0; nn.cong = 0.35; } if (d3) { nn.rang = 0; nn.mom *= 0.4; } } nn.nx = clamp((p.x - D.x) * 0.09, -1, 1); mt.update(dt, nn, lim ? 4 : 9, !lim); conNguoi(mt); const m = mt.p; X.luoi.scale.setScalar(Math.max(0.001, m.luoi)); for (const e of [-1, 1]) X['ma' + e].scale.setScalar(Math.max(0.001, m.ma)); for (let i = 0; i < 5; i++) X['rau' + i].rotation.set(0, 0, Math.sin(t * 1.8 + i * 0.7) * 0.1 - D.ngua * 0.4);
        // bốn chân chèo: bình thường chèo mây; tới lượt thì thò lên khỏi mép, giơ cao rồi đập
        for (let i = 0; i < 4; i++) {
          const g = chi[i], c = d.chi?.find(e => e.ten === g.ten), ph = t * 1.1 + (g.sx > 0 ? Math.PI : 0) + (g.sz > 0 ? 1.2 : 0), giu = c && (c.gio > 0.01 || c.dap < 0.6), nen = c && c.dap < 0.6; let gx = g.sx * (23.4 + Math.cos(ph) * 1.2), gy = -3.6 + Math.sin(ph) * 1.1, gz = g.sz * 9.5 + (g.sz < 0 ? -1 : 2) + Math.sin(ph) * 2.6, ng = Math.cos(ph) * 0.3, kk = 5;
          if (giu) { gx = c.x + g.sx * 2.6; gz = c.z + g.sz * 0.8; gy = nen ? 0.75 : 0.8 + c.gio * 6.2; ng = nen ? 0 : 0.55 * c.gio; kk = nen ? 45 : 9; } else if (lim) { gy = -2 + Math.sin(t * 15 + i) * 0.4; ng = 0.6; }
          g.x = damp(g.x, gx, kk, dt); g.y = damp(g.y, gy, kk, dt); g.z = damp(g.z, gz, kk, dt); g.ng = damp(g.ng, ng, 10, dt); const B = RC.k['b' + g.ten], O = RC.k['v' + g.ten]; V.set(g.sx * 17.5, -4.2, g.sz * 10 + 1); O.position.copy(V); W.set(g.x, g.y, g.z).sub(V); truc(O, W, UP); O.scale.x = Math.max(1, W.length() / 0.85); B.position.set(g.x, g.y, g.z); const ha = giu ? Math.PI + (g.sx < 0 ? 0 : Math.PI) * 1 : g.sx > 0 ? 0 : Math.PI; B.rotation.set(0, giu ? (g.sx > 0 ? Math.PI : 0) : (g.sx > 0 ? 0 : Math.PI) - g.sx * (0.45 * g.sz) + Math.sin(ph) * 0.2 * g.sx, g.ng); B.scale.set(1, nen ? 0.7 : 1, nen ? 1.15 : 1);
        }
        veGiup(b, dt); const f = fx();
        if (f && !lim && !phe && G.uX.value < 0.01) { if (A.name === 'nutdat' && Math.random() < dt * 30) { const n = T[(Math.random() * T.length) | 0]; if (n.st === 1) f.burst(n.x, 1.1, n.z, { n: 2, color: [0xd9b88f, 0xb98f66], speed: 3, up: 4, s0: 0.7, al: 0.8, shape: HINH.khoi, life: 0.6 }); } if (Math.random() < dt * 0.9) f.hat({ x: D.x + 3, y: D.y + 3.4, z: D.z + 1.5, vx: 2, vy: 3, grav: 10, life: 0.8, s0: 0.8, s1: 0.4, color: 0xa9ddff, shape: HINH.giot, rot: 0 }); }
        if (lim && f && Math.random() < dt * 7) { const a = t * 4; f.hat({ x: D.x + Math.cos(a) * 3.6, y: D.y + 4.2, z: D.z + 1 + Math.sin(a) * 2, life: 0.6, s0: 1, s1: 0.2, color: 0xffffff, shape: HINH.sao, sang: true }); }
        // dân phố nhảy múa trong bụng cụ (chỉ thấy khi chụp X-quang)
        xx.visible = G.uX.value > 0.01; if (xx.visible) { for (let i = 0; i < 14; i++) { const n = T[Math.floor(i / 14 * T.length)], nh = Math.abs(Math.sin(t * 7 + i * 0.9)); M4.compose(V.set(n.x + Math.cos(i * 2.4) * 1.9, 0.6 + nh * 0.55, n.z + Math.sin(i * 2.4) * 1.9), Q.setFromEuler(E.set(0, Math.sin(t * 3.5 + i) * 0.9, Math.sin(t * 7 + i) * 0.35)), S); xx.setMatrixAt(i, M4); } xx.instanceMatrix.needsUpdate = true; }
      },
      on(e) {
        const f = fx(); if (!f) return;
        if (e.type === 'thugui') { const T0 = 0.32; f.hat({ x: e.x0, y: 1.8, z: e.z0, vx: (e.x - e.x0) / T0, vz: (e.z - e.z0) / T0, vy: 1, drag: 0, grav: 3, life: T0, s0: 0.95, s1: 0.8, fade: 0.95, color: 0xffffff, shape: HINH.cao, vr: 9 }); }
        else if (e.type === 'hettoang') { for (let i = 0; i < 3; i++) f.ring(e.x, e.z, { r0: 1, r1: 14 + i * 8, dur: 0.7 + i * 0.25, color: 0xdfe8ff, w: 0.7, y: 0.4 }); } else if (e.type === 'dochan') { f.ring(e.x, e.z, { r1: 9, dur: 0.6, color: 0xffffff, w: 0.7 }); stage.shake?.(0.4); }
        else if (e.type === 'crackHit') { const n = N[e.node]; f.burst(n.x, 1.3, n.z, { n: 8, color: [0x8fd35f, 0xffeef8, 0xc9b3ff], speed: 5, up: 6, grav: 9, s0: 0.42, shape: HINH.dom, life: 0.9 }); }
      },
      dispose() { R.dispose(); RC.dispose(); P.dispose(); mini.dispose(); },
    };
    /** Bệnh nhân cũ: người đang tới giúp, những người ở lại (pha 3), đàn con đấm lưng, miếng cao. */
    function veGiup(b, dt) {
      const d = b.d, g = d.giup, X = {}; for (const q of d.quanh || []) X[q.ai] = { x: q.x, z: q.z, viec: 'dam', k: 1 };
      if (g) { const vao = smooth(sat(g.t / 0.6)), ra = b.finale ? 0 : smooth(sat((g.t - g.dur + 0.5) / 0.5)); X[g.ai] = { x: g.x, z: g.z, viec: g.ai === 'b1' ? 'ban' : g.ai === 'b2' ? 'chay' : g.ai === 'b5' && g.t > 1.2 && g.t < 3 ? 'het' : g.ai === 'b4' ? 'nang' : 'dam', k: vao * (1 - ra), y: (1 - vao) * 9 + ra * 9 }; }
      for (const ai of ['b1', 'b2', 'b3', 'b4', 'b5']) { const q = X[ai]; mini.dat(ai, q ? { x: q.x, z: q.z, y: q.y || 0, ang: Math.atan2(-q.z, -q.x), viec: q.viec, k: q.k, s: 1.25 } : null); }
      (d.dam || []).slice(0, 5).forEach((i, j) => mini.con(j, N[i].x, view.top(N[i]) + 0.3, N[i].z)); for (let j = (d.dam || []).length; j < 5; j++) mini.con(j, null); mini.update(dt);
    }
  },
};
/** Người tí hon giơ hai tay nhảy múa. */
const nguoiMua = () => { const g = [new THREE.CapsuleGeometry(0.17, 0.34, 3, 8).translate(0, 0.42, 0), new THREE.SphereGeometry(0.17, 10, 7).translate(0, 0.92, 0), new THREE.ConeGeometry(0.3, 0.2, 10).translate(0, 1.12, 0)]; for (const s of [-1, 1]) g.push(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 6).rotateX(s * 0.7).translate(0, 0.82, s * 0.27), new THREE.CylinderGeometry(0.06, 0.06, 0.3, 6).rotateX(-s * 0.3).translate(0, 0.14, s * 0.13)); const p = [], n = [], u = []; for (const q of g) { const h = q.toNonIndexed(); p.push(...h.attributes.position.array); n.push(...h.attributes.normal.array); u.push(...h.attributes.uv.array); } const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); r.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); r.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); return r; };
