// Hạt, tấm hình (vòng sóng, chớp, vệt loang, vết nứt…) và chữ tượng thanh. (Studio Đỏ - hiệu ứng giữ file này)
// Tất cả hạt = 1 lệnh vẽ, tấm nằm đất = 1, tấm quay mặt về máy quay = 1, mỗi chữ = 1. Dữ liệu nằm trong mảng số có sẵn, vòng lặp khung hình không tạo vật thể mới.
import { THREE, G, XK, canvasTex } from './toon.js';
import { TAU, clamp, ease, sat } from '../core/math.js';

const N = 1400, NT = 90, NCHU = 14; // tổng số hạt, số tấm mỗi lớp, số chữ cùng lúc
export const HINH = { tron: 0, dom: 1, tia: 2, vong: 3, cao: 4, giot: 5, khoi: 6, sao: 7, xuong: 8, manh: 9, giay: 10, tim: 11, soi: 12, lanh: 13, tiaV: 14 };   // tiaV: tia có viền sẫm, luôn nổi trên thân trùm
/** Hình của tấm lớn: tam({hinh: TAM.bung, ...}) */
export const TAM = { vong: 0, bung: 1, loe: 2, tia: 3, quang: 4, toe: 5, nut: 6, bong: 7, nham: 8, hut: 9, giochem: 10, no: 11 };                    // no: sao nổ truyện tranh (lõi trắng, thân màu, viền sẫm), nền sáng hay tối đều đọc được; dùng với sang: false

// ------------------------------------------------------------------ HẠT
const VS = `attribute vec4 aA; attribute vec4 aC; attribute vec3 aV; varying vec4 vC; varying vec3 vA; uniform float uS, uTi;
void main(){ vC = aC; vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = max(1.0, -mv.z); mv.xyz *= 1.0 - (aA.z > 13.5 ? 4.0 : 0.7) / d; gl_Position = projectionMatrix * mv; gl_PointSize = min(aA.x * uS / d, 900.0); float r = aA.w;
  if ((aA.z > 1.5 && aA.z < 2.5) || (aA.z > 11.5 && aA.z < 12.5) || aA.z > 13.5) { vec4 q = projectionMatrix * modelViewMatrix * vec4(position + aV * 0.03, 1.0); vec2 k = (q.xy / q.w - gl_Position.xy / gl_Position.w) * vec2(uTi, 1.0); r = atan(k.y, k.x + 1e-6); }
  vA = vec3(aA.y, aA.z, r); }`;
const FS = `precision mediump float; ${XK} uniform float uAm; varying vec4 vC; varying vec3 vA;
float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y; float c = cos(vA.z), s = sin(vA.z); p = mat2(c, -s, s, c) * p; float k = vA.y, a = 0.0, d = length(p); vec3 m = vC.rgb;
  if (k < 0.5) a = pow(max(0.0, 1.0 - d), 1.6);
  else if (k < 1.5) { a = smoothstep(0.98, 0.86, d); m += 0.35 * smoothstep(0.42, 0.2, length(p - vec2(-0.28, 0.3))); }
  else if (k < 2.5) { float w = 0.17 * (0.25 + 0.75 * smoothstep(-1.0, 0.7, p.x)); a = smoothstep(w, w * 0.35, abs(p.y)) * smoothstep(-1.0, -0.2, p.x) * smoothstep(1.0, 0.86, p.x); m = mix(m, vec3(1.0), smoothstep(0.1, 0.9, p.x) * 0.6); }
  else if (k < 3.5) a = smoothstep(0.14, 0.05, abs(d - 0.8));
  else if (k < 4.5) { float b = box(p, vec2(0.92, 0.42), 0.2); a = smoothstep(0.03, -0.03, b); m *= 0.86 + 0.14 * step(box(p, vec2(0.34, 0.3), 0.06), 0.0); }
  else if (k < 5.5) { vec2 q = p; q.y += 0.25; float r = length(q), dr = min(r - 0.62, max(abs(q.x) * 1.5 + q.y * 0.75 - 0.86, -q.y)); a = smoothstep(0.04, -0.04, dr); m += 0.5 * smoothstep(0.2, 0.0, length(q - vec2(-0.2, 0.14))); }
  else if (k < 6.5) { float g = atan(p.y, p.x), r = 0.80 + 0.055 * sin(g * 4.0 + vA.z * 3.0) + 0.045 * sin(g * 7.0 - vA.z * 5.0); a = smoothstep(r + 0.05, r - 0.04, d); m *= 0.78 + 0.22 * smoothstep(r + 0.02, r - 0.30, d - p.y * 0.25); }
  else if (k < 7.5) { float q = abs(p.x) * abs(p.y); a = smoothstep(0.045, 0.012, q) * smoothstep(1.0, 0.4, d); m = mix(m, vec3(1.0), smoothstep(0.4, 0.0, d)); }
  else if (k < 8.5) { float b = min(box(p, vec2(0.6, 0.17), 0.1), min(min(length(p - vec2(0.62, 0.2)), length(p - vec2(0.62, -0.2))), min(length(p - vec2(-0.62, 0.2)), length(p - vec2(-0.62, -0.2)))) - 0.25); a = smoothstep(0.04, -0.04, b); m *= mix(0.72, 1.0, smoothstep(-0.02, -0.12, b)); }
  else if (k < 9.5) { float b = max(max(-p.y - 0.62, p.x * 0.88 + p.y * 0.45 - 0.42), -p.x * 0.7 + p.y * 0.6 - 0.5); a = smoothstep(0.04, -0.03, b); m *= 0.72 + 0.5 * step(0.0, p.x * 0.6 + p.y); }
  else if (k < 10.5) { float lat = cos(vA.z * 2.3), b = box(p, vec2(0.66, max(0.06, 0.42 * abs(lat))), 0.02); a = smoothstep(0.05, -0.03, b); m *= lat > 0.0 ? 1.0 : 0.72; }
  else if (k > 11.5 && k < 12.5) a = smoothstep(0.055, 0.015, abs(p.y)) * smoothstep(-1.0, 0.2, p.x) * smoothstep(1.0, 0.8, p.x);
  else if (k > 13.5) { float t = (p.x + 1.0) * 0.5, w = 0.20 * (t < 0.62 ? pow(t / 0.62, 0.8) : pow(max(0.0, (1.0 - t) / 0.38), 0.7)), w2 = max(0.0, w - 0.055), y = abs(p.y); a = smoothstep(w + 0.012, w - 0.012, y) * step(0.004, w); m = mix(m, vec3(1.0, 0.99, 0.94), smoothstep(w2 * 0.6, w2 * 0.3, y) * step(0.01, w2)); m = mix(m, vec3(0.17, 0.06, 0.08), smoothstep(w2 - 0.012, w2 + 0.012, y)); }
  else if (k > 12.5) { float g = atan(p.y, p.x), w = abs(fract(g / 1.0472 + 0.5) - 0.5) * 1.0472 * d; a = smoothstep(0.10, 0.05, w) * step(d, 0.92); float n = abs(w - (d - 0.52) * 0.8); a = max(a, smoothstep(0.09, 0.04, n) * step(0.52, d) * step(d, 0.78)); }
  else { vec2 q = vec2(abs(p.x), p.y + 0.1); float b = length(q - vec2(0.34, 0.24)) - 0.4; b = min(b, max(q.x * 0.82 + -q.y * 0.62 - 0.44, q.y - 0.3)); a = smoothstep(0.04, -0.03, b); }
  a *= vA.x; if (a < 0.012) discard; m = mix(m, vec3(0.62, 0.96, 1.0) * (0.25 + dot(m, vec3(0.3, 0.45, 0.25))), xk() * 0.75); m = mix(m, vec3(0.03, 0.07, 0.10), uAm * (1.0 - vC.a)); gl_FragColor = vec4(m * a, a * (1.0 - vC.a)); }`;
const TRUONG = ['x', 'y', 'z', 'vx', 'vy', 'vz', 't', 'life', 's0', 's1', 'al', 'fade', 'grav', 'drag', 'rot', 'vr', 'shape', 'floor', 'add', 'r', 'g', 'b'];
class Hat {
  constructor() {
    this.n = 0; for (const k of TRUONG) this[k] = new Float32Array(N); this.ds = TRUONG.map(k => this[k]); const g = this.geo = new THREE.BufferGeometry(), at = (k, s) => { const a = new THREE.BufferAttribute(new Float32Array(N * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.P = at('position', 3); this.A = at('aA', 4); this.C = at('aC', 4); this.V = at('aV', 3); this.at = [this.P, this.A, this.C, this.V]; this.uS = { value: 800 }; this.uTi = { value: 1 };
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uS: this.uS, uTi: this.uTi, uX: G.uX, uL: G.uL, uAm: G.uAm }, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); this.m.frustumCulled = false; this.m.renderOrder = 11;
  }
  /** Lấy một chỗ trống. Hết chỗ thì đè lên hạt sắp tắt nhất trong vài hạt bốc ngẫu nhiên. */
  cho() { if (this.n < N) return this.n++; let b = 0, bu = -1; for (let q = 0; q < 8; q++) { const i = (Math.random() * N) | 0, u = this.t[i] / this.life[i]; if (u > bu) { bu = u; b = i; } } return b; }
  update(dt) {
    const { x, y, z, vx, vy, vz, t, life, s0, s1, al, fade, grav, drag, rot, vr, shape, floor, add, r, g, b, ds } = this, P = this.P.array, A = this.A.array, C = this.C.array, W = this.V.array; let k = 0;
    for (let i = 0; i < this.n; i++) {
      t[i] += dt; if (t[i] >= life[i]) { const e = --this.n; if (i < e) for (const d of ds) d[i] = d[e]; i--; continue; } if (t[i] < 0) continue;
      const dr = Math.exp(-drag[i] * dt); vx[i] *= dr; vz[i] *= dr; vy[i] = vy[i] * dr - grav[i] * dt; x[i] += vx[i] * dt; y[i] += vy[i] * dt; z[i] += vz[i] * dt; rot[i] += vr[i] * dt;
      if (y[i] < floor[i]) { y[i] = floor[i]; vy[i] *= -0.4; vx[i] *= 0.6; vz[i] *= 0.6; vr[i] *= 0.5; }
      const u = t[i] / life[i], a = k * 4, p = k * 3; P[p] = x[i]; P[p + 1] = y[i]; P[p + 2] = z[i]; W[p] = vx[i]; W[p + 1] = vy[i]; W[p + 2] = vz[i];
      A[a] = s0[i] + (s1[i] - s0[i]) * u; A[a + 1] = al[i] * (u < fade[i] ? 1 : 1 - (u - fade[i]) / (1 - fade[i])); A[a + 2] = shape[i]; A[a + 3] = rot[i]; C[a] = r[i]; C[a + 1] = g[i]; C[a + 2] = b[i]; C[a + 3] = add[i]; k++;
    }
    this.geo.setDrawRange(0, k); this.m.visible = k > 0; for (const q of this.at) { q.clearUpdateRanges(); q.addUpdateRange(0, k * q.itemSize); q.needsUpdate = true; }
  }
}

// ------------------------------------------------------------------ TẤM HÌNH
const VT = `attribute vec4 iP, iB, iC; attribute vec3 iD; varying vec2 vU; varying vec4 vB, vC; varying vec2 vD; uniform float uDat;
void main(){ vU = position.xy; vB = iB; vC = iC; vD = iD.yz; float c = cos(iB.w), s = sin(iB.w); vec2 q = mat2(c, s, -s, c) * position.xy * iP.w; vec4 mv;
  if (uDat > 0.5) { mv = modelViewMatrix * vec4(iP.xyz + vec3(q.x, 0.0, q.y), 1.0); mv.xyz *= 1.0 - 0.14 / max(1.0, -mv.z); } else { mv = modelViewMatrix * vec4(iP.xyz, 1.0); float f = 1.0 - iD.x / max(1.0, -mv.z); mv.xyz *= f; mv.xy += q * f; } gl_Position = projectionMatrix * mv; }`;
const FT = `precision highp float; ${XK} uniform float uAm; varying vec2 vU; varying vec4 vB, vC; varying vec2 vD;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
float vn(float x){ float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
void main(){ vec2 u = vU; float d = length(u), h = vB.x, k = vB.y, w = vD.x, sd = vD.y, a = 0.0, th = atan(u.y, u.x) / 6.28318 + 0.5; vec3 m = vC.rgb; if (d > 1.0 && h != 2.0) discard;
  if (h < 0.5) { a = smoothstep(1.0, 0.985, d) * smoothstep(1.0 - w, 1.0 - w * 0.25, d); m = mix(m, vec3(1.0), smoothstep(1.0 - w * 0.35, 1.0, d) * 0.55); }
  else if (h < 1.5) { float n = 9.0 + floor(sd * 5.0), q = th * n + sd * 7.0, id = floor(q), nh = abs(fract(q) - 0.5) * 2.0, r = mix(0.98 * (0.68 + 0.32 * h1(id + sd * 31.0)), 0.36, pow(nh, 0.62)), lo = mix(w, 1.04, k * k) * r; a = smoothstep(r, r - 0.03, d) * smoothstep(lo - 0.10, lo + 0.03, d); m = mix(vec3(1.0), m, smoothstep(0.25, 0.7, d / r + k * 0.35)); }
  else if (h < 2.5) { float x = max(0.0, 1.0 - abs(u.x)), y = max(0.0, 1.0 - abs(u.y)); a = x * x * exp(-abs(u.y) * 26.0) + y * y * exp(-abs(u.x) * 26.0) + exp(-d * 9.0) * 0.55; a = min(a, 1.0); m = mix(m, vec3(1.0), smoothstep(0.35, 0.9, a)); }
  else if (h < 3.5) { float n = 22.0, q = th * n, id = floor(q), e = abs(fract(q) - 0.5) * 2.0, hh = h1(id + sd * 17.0); a = step(0.38, hh) * smoothstep(0.35 + 0.65 * hh, 0.1, e) * smoothstep(1.0, 0.25, d) * smoothstep(0.02, 0.14, d) * (0.4 + 0.6 * hh); }
  else if (h < 4.5) a = exp(-d * d * 4.5) * (1.0 - d);
  else if (h < 5.5) { float b = d - 0.42; for (int i = 0; i < 8; i++) { float f = float(i), g = (f + h1(f + sd * 13.0) * 0.8) * 0.7854, r = 0.42 + 0.4 * h1(f * 3.1 + sd * 29.0); vec2 c = vec2(cos(g), sin(g)) * r; float rr = 0.09 + 0.13 * h1(f * 7.7 + sd * 5.0); b = min(b, length(u - c) - rr); vec2 t = u - c * clamp(dot(u, c) / dot(c, c), 0.0, 1.0); b = min(b, length(t) - 0.06); } a = smoothstep(0.02, -0.02, b); m = mix(m * 1.25, m, smoothstep(-0.02, -0.12, b)); }
  else if (h < 6.5) { float n = 8.0, q = th * n + sd, id = floor(q), of = fract(q) - 0.5 + (vn(d * 7.0 + id * 9.0 + sd * 50.0) - 0.5) * 0.7, L = 0.55 + 0.45 * h1(id + sd * 77.0), be = 0.055 * (1.0 - d / L) + 0.004; a = smoothstep(be, be * 0.4, abs(of) * d * 0.785) * step(d, L); a = max(a, smoothstep(0.16, 0.1, d)); }
  else if (h < 7.5) a = smoothstep(1.0, 0.5, d);
  else if (h < 8.5) { float v = smoothstep(0.045, 0.02, abs(d - 0.8)) * step(0.24, fract(th * 8.0 + k * 0.7)); vec2 q = abs(u); float g = abs(fract(th * 4.0 + 0.5) - 0.5) / 4.0 * 6.28318 * d, r = d - 0.36; float t = step(0.0, r) * step(r, 0.26) * smoothstep(0.02, 0.0, g - r * 0.42); a = max(v, t); }
  else if (h < 9.5) { float n = 72.0, q = th * n, id = floor(q), e = abs(fract(q) - 0.5) * 2.0, hh = h1(id + sd * 9.0), r = 1.12 - fract(hh + k * 1.7) * 1.0, L = 0.16 + 0.2 * h1(id * 1.7); a = step(0.35, h1(id * 2.3 + sd)) * smoothstep(0.75, 0.2, e) * smoothstep(r, r + 0.03, d) * smoothstep(r + L, r + L * 0.4, d) * smoothstep(0.2, 0.42, d); }
  else if (h > 10.5) { float n = 8.0 + floor(sd * 4.0), q = th * n + sd * 7.0, id = floor(q), nh = abs(fract(q) - 0.5) * 2.0, T = 0.98 * (0.64 + 0.36 * h1(id + sd * 31.0)), r = mix(T, 0.42, pow(nh, 0.62)), r2 = mix(T - 0.115, 0.355, pow(min(1.0, nh + 0.10), 0.62)), lo = 1.04 * k * k * k * r;
    a = smoothstep(r, r - 0.03, d) * smoothstep(lo - 0.05, lo + 0.03, d); m = mix(vec3(1.0, 1.0, 0.97), m, smoothstep(0.50, 0.66, d / r2)); m = mix(m, vec3(0.17, 0.06, 0.08), smoothstep(r2 - 0.02, r2 + 0.02, d) * smoothstep(0.92, 0.70, k)); }
  else { float g = th * 6.28318; a = smoothstep(1.0, 0.94, d) * smoothstep(1.0 - w, 1.0 - w * 0.3, d) * smoothstep(0.0, 0.2, fract(th + sd)) * smoothstep(0.62, 0.3, fract(th + sd)); }
  a *= vB.z; if (a < 0.01) discard; m = mix(m, vec3(0.62, 0.96, 1.0) * (0.3 + dot(m, vec3(0.3, 0.45, 0.25))), xk() * 0.7); m = mix(m, vec3(0.03, 0.07, 0.10), uAm * (1.0 - vC.a)); gl_FragColor = vec4(m * a, a * (1.0 - vC.a)); }`;
const MACDINH_TAM = { hinh: 0, x: 0, y: 0.08, z: 0, s0: 0.3, s1: 2, dur: 0.4, color: 0xffffff, al: 1, w: 0, rot: 0, vr: 0, nam: false, sang: true, delay: 0, gan: 0.8, vao: 0, giu: 0, nhanh: 0, theo: null };
class LopTam {
  constructor(nam, thu) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex(nam ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]); const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(NT * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.P = at('iP', 4); this.B = at('iB', 4); this.C = at('iC', 4); this.D = at('iD', 3); this.ds = Array.from({ length: NT }, () => ({ song: false, ...MACDINH_TAM, r: 1, g: 1, b: 1, sd: 0, t: 0 }));
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VT, fragmentShader: FT, side: THREE.DoubleSide, uniforms: { uX: G.uX, uL: G.uL, uAm: G.uAm, uDat: { value: nam ? 1 : 0 } }, transparent: true, depthWrite: false, polygonOffset: nam, polygonOffsetFactor: -1, polygonOffsetUnits: -2, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); this.m.frustumCulled = false; this.m.renderOrder = thu;
  }
  them(o, mau) { let q = null, bu = -1; for (const d of this.ds) { if (!d.song) { q = d; break; } const u = d.t / d.dur; if (u > bu) { bu = u; q = d; } } for (const k in MACDINH_TAM) q[k] = o[k] ?? MACDINH_TAM[k]; q.song = true; q.t = -q.delay; q.r = mau.r; q.g = mau.g; q.b = mau.b; q.sd = Math.random(); return q; }
  update(dt) {
    let k = 0; for (const q of this.ds) {
      if (!q.song) continue; q.t += dt; if (q.t < 0) continue; const u = q.t / q.dur; if (u >= 1) { q.song = false; q.theo = null; continue; } if (q.theo) { q.x = q.theo.x; q.z = q.theo.z; }
      const e = q.nhanh ? ease.outExpo(u) : ease.outCubic(u), s = q.s0 + (q.s1 - q.s0) * e, a = q.al * (q.vao > 0 ? sat(q.t / q.vao) : 1) * (u < q.giu ? 1 : 1 - Math.pow((u - q.giu) / (1 - q.giu), 1.6));
      this.P.setXYZW(k, q.x, q.y, q.z, s); this.B.setXYZW(k, q.hinh, u, a, q.rot + q.vr * q.t); this.C.setXYZW(k, q.r, q.g, q.b, q.sang ? 1 : 0); this.D.setXYZ(k, q.gan, q.hinh === 0 || q.hinh === 10 ? Math.min(1, q.w / s * (1 - u * 0.5) * 2) : q.w, q.sd); k++;
    }
    this.g.instanceCount = k; this.m.visible = k > 0; if (k) for (const a of [this.P, this.B, this.C, this.D]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * a.itemSize); a.needsUpdate = true; }
  }
}

// ------------------------------------------------------------------ CỬA CHUNG
export class Fx {
  constructor(stage) {
    this.st = stage; this.hatL = new Hat(); this.dat = new LopTam(true, 1.5); this.troi = new LopTam(false, 13); this.grp = new THREE.Group(); this.grp.add(this.hatL.m, this.dat.m, this.troi.m); stage.scene.add(this.grp); if (!stage.cam.parent) stage.scene.add(stage.cam); // máy quay nằm trong cảnh để chữ lớn dính theo màn hình
    this.sangNen = 0; this.texts = []; this.motChu = false; this.cache = new Map(); this.colors = new Map(); this.tg = 1; this.le = { tren: 0.13, duoi: 0.05, ben: 0.03 }; // le: mép màn hình chữ không được lấn (0..1), cinema chỉnh lúc RẮC
    // tg: nhịp thời gian của hiệu ứng (chậm theo thế giới) · sangNen: 1 = sân màu sáng (cát, da), luồng đạn và tia phải đổi sang cam đậm mới thấy
    for (const f of ['400 60px Bangers', '400 60px "Dela Gothic One"', '700 60px "Baloo 2"']) document.fonts?.load(f, 'RẮC ỐỤẸ').catch(() => {});
  }
  /** Màu hiển thị (0..1 đúng như mã màu), nhớ sẵn để khỏi tính lại. */
  color(c) { let q = this.colors.get(c); if (!q) { q = new THREE.Color().set(c); q.convertLinearToSRGB(); this.colors.set(c, q); } return q; }
  /** Một hạt. sang: true = cộng sáng. Xem các trường ở dòng dưới. */
  hat(o) { this._hat(o, o.x, o.y, o.z, o.vx || 0, o.vy || 0, o.vz || 0, o.life ?? 0.5, o.s0 ?? 0.3, o.s1 ?? 0, o.rot ?? Math.random() * TAU, o.vr || 0, o.color ?? 0xffffff); }
  _hat(o, x, y, z, vx, vy, vz, life, s0, s1, rot, vr, mau) {
    const H = this.hatL, i = H.cho(), c = this.color(mau); H.x[i] = x; H.y[i] = y; H.z[i] = z; H.vx[i] = vx; H.vy[i] = vy; H.vz[i] = vz; H.t[i] = -(o.delay || 0); H.life[i] = life; H.s0[i] = s0; H.s1[i] = s1; H.al[i] = o.al ?? 1; H.fade[i] = o.fade ?? 0.5; H.grav[i] = o.grav ?? 0; H.drag[i] = o.drag ?? 1.5; H.rot[i] = rot; H.vr[i] = vr; H.shape[i] = o.shape ?? 1; H.floor[i] = o.floor ?? 0.05; H.add[i] = o.sang ? 1 : 0; H.r[i] = c.r; H.g[i] = c.g; H.b[i] = c.b;
  }
  /** Chùm hạt tỏa ra. {n, speed, up, dir, cone, r, ...hạt} */
  burst(x, y, z, o = {}) {
    const n = o.n ?? 10; for (let i = 0; i < n; i++) {
      const a = o.dir != null ? o.dir + (Math.random() - 0.5) * (o.cone ?? 1.2) : Math.random() * TAU, ca = Math.cos(a), sa = Math.sin(a), sp = (o.speed ?? 5) * (0.35 + Math.random() * 0.9), k = 0.7 + Math.random() * 0.6, r = o.r ?? 0.1;
      this._hat(o, x + ca * r, y, z + sa * r, ca * sp, (o.up ?? 4) * (0.3 + Math.random()), sa * sp, (o.life ?? 0.5) * k, (o.s0 ?? 0.35) * k, o.s1 ?? 0, Math.random() * TAU, (Math.random() - 0.5) * (o.vr ?? 8), Array.isArray(o.color) ? o.color[(Math.random() * o.color.length) | 0] : o.color ?? 0xffffff);
    }
  }
  /** Tấm hình lớn: {hinh: TAM.x, x,y,z, s0,s1 (bán kính đầu/cuối), dur, color, al, w (bề dày vòng, mét), nam (nằm trên đất), sang (cộng sáng), delay, gan (đẩy về phía máy quay), giu 0..1 (giữ rõ tới lúc nào), theo:{x,z}} */
  tam(o) { return (o.nam ? this.dat : this.troi).them(o, this.color(o.color ?? 0xffffff)); }
  /** Vòng sóng nằm trên mặt đất (hoặc cao y). */
  ring(x, z, { r0 = 0.3, r1 = 5, dur = 0.45, color = 0xffffff, w = 0.35, y = 0.08, al = 1, delay = 0, sang = true } = {}) { this.dat.them({ hinh: 0, x, y, z, s0: r0, s1: r1, dur, color, al, w, delay, sang }, this.color(color)); }
  /** Lấy (hoặc vẽ) hình của một dòng chữ. mảnh = true: viền mỏng, dùng cho dòng nhỏ. */
  chu(str, color = '#ffc21a', font = 'Bangers', manh = false) {
    const key = str + color + font + manh; let c = this.cache.get(key); if (c) return c;
    const F = `${font === 'Bangers' ? 400 : 700} 84px "${font}", "Dela Gothic One", Impact, sans-serif`, t = LAY_CTX(); t.font = F; const W = Math.ceil(t.measureText(str).width) + 48, H = 160, Y = 126;   // Y chừa chỗ cho dấu chồng (Ắ, Ộ)
    c = { a: W / H, tex: canvasTex(W, H, g => { g.font = F; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.lineWidth = manh ? 15 : 21; g.strokeStyle = '#1a1420'; g.strokeText(str, W / 2, Y); if (!manh) { g.lineWidth = 7; g.strokeStyle = '#fff'; g.strokeText(str, W / 2, Y); } g.fillStyle = color; g.fillText(str, W / 2, Y); }) };
    this.cache.set(key, c); if (this.cache.size > 60) for (const [k, q] of this.cache) if (!this.texts.some(s => s.c === q && s.m.visible)) { q.tex.dispose(); this.cache.delete(k); break; } return c;
  }
  /** Chữ nổi: text('RẮC!', x,y,z, {size, color, dur, vy, vx, tilt, delay, kieu: 'bay'|'nen', man: true = x,y tính theo màn hình -1..1, size theo phần chiều cao màn hình}) */
  text(str, x, y, z, o = {}) {
    const { size = 1.6, color = '#ffc21a', dur = 0.7, vy = 2.2, vx = 0, tilt = (Math.random() - 0.5) * 0.35, font = 'Bangers', delay = 0, kieu = 'bay', man = false, manh = false } = o, c = this.chu(str, color, font, manh); let q = null, bu = -1;
    for (const r of this.texts) { if (!r.m.visible) { q = r; break; } } if (!q && this.texts.length < NCHU) { q = { m: new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false })) }; q.m.frustumCulled = false; this.texts.push(q); } if (!q) for (const r of this.texts) { const u = r.t / r.dur - (r.man ? 9 : 0); if (u > bu || !q) { bu = u; q = r; } }
    if (q.m.material.map !== c.tex) { q.m.material.map = c.tex; q.m.material.needsUpdate = true; } q.c = c; q.t = -delay; q.dur = dur; q.size = size; q.a = c.a; q.vy = vy; q.vx = vx; q.x = x; q.y = y; q.z = z; q.kieu = kieu; q.man = man; if (man) { q.size = Math.min(q.size, 0.9 * this.st.cam.aspect / q.a); } q.nghieng = tilt; q.m.visible = true; q.m.renderOrder = man ? 32 : 30; q.m.material.opacity = 0; (man ? this.st.cam : this.grp).add(q.m); q.m.position.set(x, y, z);
    if (this.motChu && !man) for (const r of this.texts) if (r !== q && r.m.visible && !r.man && r.t >= 0 && Math.hypot(r.x - x, r.y - y, r.z - z) < 1.5 + r.size + size) r.t = Math.max(r.t, r.dur * 0.86);      // lúc đang đánh: quanh một chỗ chỉ một chữ, chữ mới tới thì chữ cũ tắt
    return q;
  }
  update(dt) {
    const s = this.st; dt *= this.tg; this.hatL.uS.value = s.h * s.q.px / (2 * Math.tan(s.cam.fov * Math.PI / 360)); this.hatL.uTi.value = s.cam.aspect; this.hatL.update(dt); this.dat.update(dt); this.troi.update(dt); const cao = 20 * Math.tan(s.cam.fov * Math.PI / 360);
    for (const q of this.texts) {
      if (!q.m.visible) continue; q.t += dt; if (q.t < 0) { q.m.material.opacity = 0; continue; } const u = q.t / q.dur; if (u >= 1) { q.m.visible = false; continue; }
      let e, lac = 0; if (q.kieu === 'nen') { e = q.t < 0.075 ? 2.1 - 1.1 * ease.inQuad(q.t / 0.075) : 1 + 0.10 * Math.exp(-(q.t - 0.075) * 13) * Math.cos((q.t - 0.075) * 46); lac = Math.exp(-Math.max(0, q.t - 0.075) * 9) * Math.sin(q.t * 75) * 0.05 * (window.__rung ?? 1); } else e = q.t < 0.11 ? ease.outBack(q.t / 0.11) : 1 + 0.05 * Math.sin(u * 5);
      const ra = sat((u - 0.72) / 0.28), h = q.size * Math.max(0.01, e) * (1 - 0.35 * ra * ra); q.m.material.rotation = q.nghieng + lac; q.m.material.opacity = 1 - ra * ra;
      if (q.man) { const v = q.size * 1.06; q.m.scale.set(h * cao * q.a, h * cao, 1); q.m.position.set(clamp(q.x, -1 + v * q.a / s.cam.aspect, 1 - v * q.a / s.cam.aspect) * cao * 0.5 * s.cam.aspect, clamp(q.y, -1 + v + this.le.duoi * 2, 1 - v - this.le.tren * 2) * cao * 0.5, -10); continue; }
      const o = ease.outQuad(u); q.m.scale.set(h * q.a, h, 1); q.m.position.set(q.x + q.vx * o, q.y + q.vy * o, q.z); this.ghim(q, Math.max(q.size * 1.04, h));
    }
  }
  /** Giữ trọn dòng chữ (kể cả dấu mũ, dấu sắc) trong màn hình: tính chỗ nó hiện ra rồi đẩy vào theo hướng ngang/dọc của máy quay. */
  ghim(q, cao) {
    const s = this.st, P = q.m.position; s.toScreen(P.x, P.y, P.z, this.diem ||= {}); const { x, y, k } = this.diem, hh = cao * 0.5 * k, hw = hh * q.a, L = this.le; let dx = 0, dy = 0;
    if (hw * 2 < s.w * (1 - 2 * L.ben)) dx = clamp(x, s.w * L.ben + hw, s.w * (1 - L.ben) - hw) - x; else dx = s.w / 2 - x; dy = clamp(y, s.h * L.tren + hh, s.h * (1 - L.duoi) - hh) - y; if (!dx && !dy) return;
    const m = s.cam.matrixWorld.elements; dx /= k; dy /= -k; P.x += m[0] * dx + m[4] * dy; P.y += m[1] * dx + m[5] * dy; P.z += m[2] * dx + m[6] * dy;
  }
  /** Dọn chữ đang bay (nhường chỗ cho nhịp lặng). */
  tatChu(ngay = false) { for (const q of this.texts) if (q.m.visible && !q.man) { if (ngay) q.m.visible = false; else q.t = Math.max(q.t, q.dur * 0.86); } }
  clear() { this.hatL.n = 0; for (const L of [this.dat, this.troi]) for (const q of L.ds) { q.song = false; q.theo = null; } for (const q of this.texts) q.m.visible = false; this.tg = 1; }
}
let ctx = null; const LAY_CTX = () => (ctx ||= document.createElement('canvas').getContext('2d'));
