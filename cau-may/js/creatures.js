// Sinh vật trời: vật liệu thân (đặc) và vây (trong suốt), uốn thân bằng shader.
import * as T from '../lib/three.module.min.js';
import { LIT_GLSL, M, material } from './models.js';
import { U } from './env.js';
export const FX_GLSL = LIT_GLSL + /* glsl */`
uniform sampler2D tSceneDepth, tCloudDep, tCloudCol; uniform mat4 uInvPV; uniform vec2 uRes;
float fxVis(vec3 P, float soft){ vec2 uv = gl_FragCoord.xy / uRes; float z = textureLod(tSceneDepth, uv, 0.0).r, d = length(P - uCamP), v = 1.0;
  if (z < 0.99999){ vec4 w = uInvPV * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v = clamp((length(w.xyz / w.w - uCamP) - d) / soft, 0.0, 1.0); }
  float cd = textureLod(tCloudDep, uv, 0.0).r, T = textureLod(tCloudCol, uv, 0.0).a; return v * mix(1.0, T, smoothstep(-1.5, 3.5, d - cd)); }
`;
const P = 'precision highp float; precision highp int;\n';
const VERT = P + /* glsl */`
in vec3 position; in vec3 normal; in vec4 acol, aaux; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform float uPhase, uAmp, uWaveK, uBend, uPitch, uFin, uTime; out vec3 vP, vN, vO; out vec4 vC, vX; out vec2 vUv;
#ifdef INST
in mat4 instanceMatrix; in vec4 iX;
#endif
void main(){
  vec3 p = position, n = normal; float s = aaux.x, ph = uPhase, am = uAmp; mat4 Mm = modelMatrix;
#ifdef INST
  Mm = modelMatrix * instanceMatrix; ph = uTime * (15.0 + iX.y * 5.0) + iX.x * 6.283;
#endif
#ifdef MANTA
  float a = abs(p.x); float fl = sin(ph - a * 1.9); p.y += fl * pow(a, 1.55) * 0.46 * am; p.z -= abs(fl) * a * a * 0.04; n = normalize(n + vec3(-sign(p.x) * fl * pow(a, 0.55) * 0.75 * am, 0.0, 0.0));
  if (p.z < -0.42) { float q = -0.42 - p.z; p.x += sin(ph * 0.8 - q * 5.0) * q * 0.10 + uBend * q * q; p.y += cos(ph * 0.7 - q * 4.0) * q * 0.07; }
#elif defined(WHALE)
  float e = s * s; float w = sin(ph - s * uWaveK) * am * e; p.y += w; n = normalize(n + vec3(0.0, 0.0, cos(ph - s * uWaveK) * am * e * 2.2)); p.x += uBend * (s - 0.3) * abs(s - 0.3);
  float ar = max(abs(position.x) - 0.09, 0.0) * step(aaux.x, 0.3) * step(0.2, aaux.z) * step(aaux.z, 0.5); p.y += sin(ph * 0.5 + 0.7) * ar * 0.55; p.z += cos(ph * 0.5 + 0.7) * ar * 0.25;
#elif defined(JELLY)
  float pu = sin(ph); float o = aaux.w; if (aaux.x < 0.01 && aaux.y > 0.5) { p.xz *= 1.0 + pu * 0.10 * o * o; p.y += -pu * 0.05 * o; } else if (aaux.y > 0.5) { float q = aaux.x; p.xz *= 1.0 + pu * 0.08 * (1.0 - q); p.x += sin(ph * 0.6 - q * 4.5 + position.z * 5.0) * 0.16 * q; p.z += cos(ph * 0.5 - q * 4.0 + position.x * 5.0) * 0.16 * q; p.y *= 1.0 + pu * 0.06; }
#elif defined(BIRD)
  float a = aaux.y > 0.5 ? aaux.x : 0.0, fl = sin(ph), lg = sin(ph - 0.9); p.y += (fl * a * 0.20 + lg * a * a * 0.34) * am - fl * 0.022 * am; p.x *= 1.0 - abs(lg) * a * 0.10; p.z -= max(0.0, -fl) * a * 0.05; n = normalize(n + vec3(-sign(p.x) * (fl * 0.3 + lg * 0.6) * a * am, 0.0, 0.0)); p.y += uPitch * max(0.0, position.z - 0.12) * 0.5;
#elif defined(TURT)
  float w = aaux.y > 0.5 ? aaux.w : 0.0, k = aaux.z > 0.5 ? 0.45 : 1.0, r = ph + (aaux.z > 0.5 ? 2.0 : 0.0); p.y += sin(r - w * 0.8) * w * 0.26 * k * am; p.z += cos(r) * w * 0.13 * k * am; float hd = smoothstep(0.50, 0.66, position.z); p.y += sin(ph * 0.5) * 0.018 * hd; p.x += uBend * 0.10 * hd;
#else
  float e = mix(0.06, 1.0, s * s); float th = ph - s * uWaveK; float dx = sin(th) * am * e; float q = s - 0.28; dx += uBend * q * abs(q); float sl = cos(th) * am * e * uWaveK + uBend * 2.0 * abs(q);
  if (aaux.y > 0.5) { float o = aaux.w; vec3 f = vec3(sin(ph * 0.9 - o * 3.4 + aaux.z * 5.0), cos(ph * 0.7 - o * 2.6 + aaux.z * 4.0) * 0.7, 0.0) * o * o * uFin; p += f; }
  p.x += dx; p.y += uPitch * q * abs(q); n = normalize(vec3(n.x, n.y, n.z + n.x * sl));
#endif
  vec4 w4 = Mm * vec4(p, 1.0); vP = w4.xyz; vN = normalize(mat3(Mm) * n + vec3(1e-5)); vO = position; vC = acol; vX = aaux; vUv = uv; gl_Position = projectionMatrix * viewMatrix * w4; }`;
const SKIN = /* glsl */`
uniform vec3 uC1, uC2, uC3; uniform float uLum, uCalm, uHurt, uSeed; uniform sampler2D tNn;
vec3 scaleTex(vec2 uv, vec2 n){ vec2 q = uv * n; float r = floor(q.x); q.y += mod(r, 2.0) * 0.5; vec2 f = vec2(fract(q.x), fract(q.y) - 0.5); float d = length(vec2(f.x * 0.95, f.y * 1.25)); float e = smoothstep(0.62, 0.78, d); return vec3(e, 1.0 - f.x * 0.55, fract(sin(r * 12.9 + floor(q.y) * 78.2) * 437.5)); }
float starSpot(vec2 q, float th){ vec2 i = floor(q), f = fract(q) - 0.5; float r = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5); vec2 o = vec2(fract(r * 17.3), fract(r * 91.1)) * 0.6 - 0.3; return r > th ? smoothstep(0.16 * fract(r * 7.7) + 0.05, 0.0, length(f - o)) : 0.0; }
`;
const BODY = P + LIT_GLSL + SKIN + /* glsl */`
in vec3 vP, vN, vO; in vec4 vC, vX; in vec2 vUv; out vec4 o;
void main(){ vec3 N = normalize(vN), V = normalize(uCamP - vP); vec3 alb = vC.rgb, em = vec3(0.0); float gl = 0.35, tr = 0.3, bel = 0.5 - 0.5 * cos(vUv.y * 6.2832); // bel: 0 lưng, 1 bụng
  if (!gl_FrontFacing) N = -N;
#if KIND == 1
  if (vX.z < 0.5 && vX.y < 0.5){ vec3 s = scaleTex(vec2(vUv.x, vUv.y), vec2(30.0, 26.0)); float hd = smoothstep(0.21, 0.17, vUv.x); float n = texture(tN2, vec2(vUv.x * 0.62 + uSeed, abs(vUv.y - 0.5) * 0.55 + uSeed)).r; float k = smoothstep(0.44, 0.52, n + (0.5 - bel) * 0.22);
    alb = mix(uC2, uC1, k); alb = mix(alb, uC2, smoothstep(0.55, 0.95, bel) * 0.85); alb *= mix(mix(0.72 + 0.34 * s.y, 0.55, s.x * 0.8), 0.98, hd); em = uC3 * (s.x * 0.34 * (1.0 - hd) * (1.0 - bel * 0.6) + 0.10 * pow(s.z, 6.0)); gl = 0.55; } else alb = toLin(alb);
#elif KIND == 2
  if (vX.z < 0.5){ float up = vC.r; vec2 q = vO.xz; float n = texture(tN2, q * 0.5 + 0.2).r; vec3 top = mix(uC1, uC1 * 1.9, smoothstep(0.4, 0.8, n)); float rim = smoothstep(0.55, 1.0, abs(vO.x)); top = mix(top, uC3 * 0.55, rim * 0.35); alb = mix(uC2, top, up);
    float sp = starSpot(q * 9.0, 0.62) + starSpot(q * 21.0 + 3.0, 0.70) * 0.6; float w = 0.5 + 0.5 * sin(uTime * 1.6 - length(q) * 7.0); em = uC3 * sp * up * (1.0 + 2.2 * w); float ln = smoothstep(0.012, 0.0, abs(fract(length(q * vec2(0.8, 1.0)) * 5.0 - uTime * 0.10) - 0.5) * 0.12) * up; em += uC3 * ln * 0.05; } else alb = toLin(vC.rgb) * mix(vec3(1.0), uC1 * 2.0, step(0.8, vC.r)); gl = 0.4;
#elif KIND == 3
  if (vX.z < 0.5){ float n = texture(tN2, vUv * vec2(1.6, 0.8)).r, n2 = texture(tN2, vUv * vec2(6.0, 3.0)).r; alb = mix(uC1, uC1 * 0.55, smoothstep(0.35, 0.75, n)); float bl = smoothstep(0.52, 0.80, bel + (n - 0.5) * 0.35) * smoothstep(0.70, 0.45, vUv.x); alb = mix(alb, uC2, bl); alb *= 0.82 + 0.36 * n2; float pl = bl * smoothstep(0.02, 0.05, vUv.x) * smoothstep(0.54, 0.44, vUv.x); alb *= 1.0 - 0.42 * pl * smoothstep(0.25, 0.95, 0.5 - 0.5 * cos((vUv.y) * 6.2832 * 46.0));
    vec2 q = vUv * vec2(26.0, 15.0); float st = starSpot(q, 0.66) + 0.7 * starSpot(q * 2.3 + 5.0, 0.72); float tw = 0.65 + 0.35 * sin(uTime * 1.3 + vUv.x * 19.0 + floor(q.y) * 2.0); float wv = pow(0.5 + 0.5 * sin(uTime * 0.9 - vUv.x * 9.0), 4.0); em = uC3 * (1.0 - bl) * (st * tw * 1.7 + smoothstep(0.60, 0.66, n) * smoothstep(0.72, 0.66, n) * (0.10 + 0.55 * wv)); } else alb = toLin(vC.rgb); gl = 0.30; tr = 0.12;
#elif KIND == 4
  if (vX.z < 0.5){ vec3 s = scaleTex(vUv, vec2(150.0, 16.0)); float bl = smoothstep(0.62, 0.86, bel); vec3 top = mix(uC1, uC1 * 0.45, smoothstep(0.45, 0.75, texture(tN2, vUv * vec2(5.0, 0.5)).r)); top = mix(top, uC3, smoothstep(0.18, 0.0, bel) * 0.55); float pl = smoothstep(0.30, 0.95, abs(fract(vUv.x * 95.0) - 0.5) * 2.0); alb = mix(top * (0.62 + 0.5 * s.y) * (1.0 - s.x * 0.45), uC2 * (1.0 - pl * 0.45), bl); em = uC3 * s.x * 0.5 * (1.0 - bl) * (0.5 + 0.5 * sin(uTime * 3.0 - vUv.x * 26.0)); } else { alb = toLin(vC.rgb); em = vec3(1.0, 0.72, 0.25) * vX.y * 2.6; } gl = 0.7;
#elif KIND == 7
  { alb = toLin(vC.rgb); em = vec3(1.0, 0.60, 0.24) * vX.y * step(vX.w, 0.003) * 1.9 + uC3 * vX.x * step(vX.y, 0.5) * 0.55; gl = 0.22; tr = 0.35; }
#else
  { float bl = smoothstep(0.45, 0.8, bel); alb = mix(uC1, uC2, bl); if (vX.z > 0.5) alb = toLin(vC.rgb); else { vec3 s = scaleTex(vUv, vec2(26.0, 20.0)); alb *= 1.0 - s.x * 0.3; em = uC3 * smoothstep(0.10, 0.0, abs(bel - 0.42)) * 0.55; } gl = 0.9; }
#endif
  vec3 c = lit(alb, N, V, vP, vC.a, gl, tr); float f = pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 2.4); 
#if KIND == 2
  c += em * (0.45 + 1.6 * uLum) + uC3 * f * (0.04 + 0.12 * uLum) + alb * uLum * 0.5;
#else
  c += em * (0.35 + 1.3 * uLum) + uC3 * f * (0.10 + 0.85 * uLum) + alb * uLum * 0.35;
#endif
  c = mix(c, vec3(1.0, 0.95, 0.85) * 2.4, uHurt * (0.25 + 0.75 * f));
  o = vec4(fogged(c, vP), 1.0); }`;
const FINS = P + FX_GLSL + SKIN + /* glsl */`
in vec3 vP, vN, vO; in vec4 vC, vX; in vec2 vUv; out vec4 o; uniform float uAlpha;
void main(){ vec3 N = normalize(vN), V = normalize(uCamP - vP); float u = vX.w, v = vX.z; vec3 c; float a;
#if KIND == 5
  float rb = 0.5 + 0.5 * cos(v * 6.2832 * 16.0); float cap = step(vX.x, 0.01); float f = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 1.6); c = mix(uC1, uC2, cap * u); a = cap * (0.34 + 0.40 * f + 0.10 * rb) + (1.0 - cap) * (0.62 - 0.55 * vX.x); c *= 0.55 + 0.55 * rb * cap + 0.6 * (1.0 - cap); c = c * (uAmbTop + uSunCol * 0.25) + c * (0.35 + 1.15 * uLum) * (0.55 + 0.6 * (1.0 - u * cap)) + uC3 * f * 0.5;
#else
  float ry = pow(0.5 + 0.5 * cos(v * 3.1416 * RAYS), 3.0); float ed = smoothstep(1.0, 0.80, u) ; float back = pow(max(dot(-V, uSunDir), 0.0), 3.0); vec3 al = mix(uC1, uC2, smoothstep(0.05, 0.95, u)); a = (0.86 - 0.52 * u + 0.16 * ry) * (0.35 + 0.65 * ed); c = al * (uAmbTop * 1.1 + uAmbBot * 0.4 + uSunCol * (0.26 + 0.75 * back)) * (0.80 + 0.35 * ry); c += glowLight(vP, N) * al; c += uC3 * (0.12 + 0.9 * uLum) * (0.25 + 0.75 * smoothstep(0.45, 1.0, u)) * (0.5 + 0.5 * ry);
#endif
  a *= uAlpha; float vis = fxVis(vP, 0.25); c = fogged(c, vP); o = vec4(c * a * vis, a * vis); }`;
const col = (h, k = 1) => { const f = v => ((v / 255) ** 2.2) * k; return new T.Vector3(f(h >> 16 & 255), f(h >> 8 & 255), f(h & 255)); };
export const PAL = {
  carp: { kind: 1, c: [col(0xe8461c), col(0xfff0d6), col(0xffb545)], amp: 0.055, wk: 5.2, fin: 0.060, rays: 34 },
  chuon: { kind: 6, c: [col(0x2c5f9a), col(0xe9f2f6), col(0x8fe0ff)], amp: 0.040, wk: 6.0, fin: 0.030, rays: 26 },
  com: { kind: 6, c: [col(0x7f9cc0), col(0xf4f8ff), col(0xcfe8ff)], amp: 0.055, wk: 6.0, fin: 0.02, rays: 12 },
  duoi: { kind: 2, c: [col(0x1c2350), col(0xe9dcc6), col(0xffc25a)], amp: 1, wk: 5, fin: 0, rays: 12 },
  ong: { kind: 3, c: [col(0x2b4674), col(0xc3cfdc), col(0x8fd4ff)], amp: 0.035, wk: 3.4, fin: 0, rays: 12 },
  sua: { kind: 5, c: [col(0xffa25a), col(0xffe2ac), col(0xffc98a)], amp: 1, wk: 1, fin: 0, rays: 16 },
  thia: { kind: 6, c: [col(0xb8163a), col(0x2a3fb4), col(0x58d6ff)], amp: 0.045, wk: 5.6, fin: 0.105, rays: 26 },
  hac: { kind: 7, c: [col(0xffffff), col(0xffffff), col(0xdfe8ff, 0.10)], amp: 1, wk: 0, fin: 0, rays: 26, def: { BIRD: 1 }, mouth: [0, 0.05, 0.55] },
  rua: { kind: 7, c: [col(0xffffff), col(0xffffff), col(0xa8e8c8)], amp: 1, wk: 0, fin: 0, rays: 26, def: { TURT: 1 }, mouth: [0, 0.03, 0.80] },
  rong: { kind: 4, c: [col(0x1f7f6e), col(0xf3e0b0), col(0xffc04a)], amp: 0, wk: 0, fin: 0.05, rays: 6 },
};
export function creatureMats(kind, pipe, opt = {}) {
  const p = PAL[kind], v = x => ({ value: x }), def = { KIND: p.kind, RAYS: p.rays.toFixed(1), ...(kind === 'duoi' ? { MANTA: 1 } : kind === 'ong' ? { WHALE: 1 } : kind === 'sua' ? { JELLY: 1 } : {}), ...(p.def || {}), ...(opt.inst ? { INST: 1 } : {}), ...(opt.def || {}) };
  const un = { ...U, ...pipe.fxU, uCamP: M.uCamP, uC1: v(p.c[0].clone()), uC2: v(p.c[1].clone()), uC3: v(p.c[2].clone()), uPhase: v(0), uAmp: v(p.amp), uWaveK: v(p.wk), uBend: v(0), uPitch: v(0), uFin: v(p.fin), uLum: v(0.15), uCalm: v(0), uHurt: v(0), uSeed: v(opt.seed ?? 0.31), uAlpha: v(1), ...(opt.u || {}) };
  const body = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: opt.vert || VERT, fragmentShader: BODY, uniforms: un, defines: def, side: T.DoubleSide });
  const fins = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: opt.vert || VERT, fragmentShader: FINS, uniforms: un, defines: def, side: T.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation });
  return { body, fins, u: un };
}
export class Creature { // cá, đuối, sứa, Cá Ông: một thân + một lớp vây
  constructor(kind, pk, pipe, len, opt = {}) {
    this.kind = kind; this.pipe = pipe; this.len = len; this.m = creatureMats(kind, pipe, opt); this.u = this.m.u; this.g = new T.Group(); this.fg = new T.Group(); pipe.scene.add(this.g); pipe.fx.add(this.fg);
    const b = new T.Mesh(pk[kind], this.m.body); b.frustumCulled = false; this.g.add(b); if (pk[kind + '_f']) { const f = new T.Mesh(pk[kind + '_f'], this.m.fins); f.frustumCulled = false; this.fg.add(f); }
    this.g.scale.setScalar(len); this.fg.scale.setScalar(len); this.pos = new T.Vector3(); this.vel = new T.Vector3(0, 0, -1); this.dir = new T.Vector3(0, 0, -1); this.roll = 0; this.speed = 1; this.ph = Math.random() * 6; this.bend = 0; this.up = new T.Vector3(0, 1, 0);
  }
  place(p, dir, dt, { roll = 0, swim = 6, turn = 6, face = true } = {}) { // đặt vị trí, quay đầu dần theo hướng
    this.pos.copy(p); const d = this._d || (this._d = new T.Vector3()); if (dir && dir.lengthSq() > 1e-6) { d.copy(dir).normalize(); const cr = this.dir.x * d.z - this.dir.z * d.x; this.bend += (Math.max(-1.2, Math.min(1.2, cr * 2.2)) - this.bend) * (1 - Math.exp(-5 * dt)); this.dir.lerp(d, 1 - Math.exp(-turn * dt)).normalize(); }
    this.ph += dt * swim; this.u.uPhase.value = this.ph; this.u.uBend.value = this.bend * (this.kind === 'ong' ? 0.25 : 0.9);
    const z = this.dir, x = this._x || (this._x = new T.Vector3()), y = this._y || (this._y = new T.Vector3()), m = this._m || (this._m = new T.Matrix4()), q = this._q || (this._q = new T.Quaternion()); x.crossVectors(this.up, z).normalize(); y.crossVectors(z, x); m.makeBasis(x, y, z); this.g.quaternion.setFromRotationMatrix(m); this.roll += (roll - this.roll) * (1 - Math.exp(-4 * dt)); if (this.roll) this.g.quaternion.multiply(q.setFromAxisAngle(this._zz || (this._zz = new T.Vector3(0, 0, 1)), this.roll));
    this.g.position.copy(p); this.sync(); return this;
  }
  sync() { this.fg.position.copy(this.g.position); this.fg.quaternion.copy(this.g.quaternion); this.fg.scale.copy(this.g.scale); this.fg.visible = this.g.visible; }
  show(v) { this.g.visible = this.fg.visible = v; }
  local(x, y, z, out = new T.Vector3()) { this.g.updateMatrixWorld(); return out.set(x, y, z).applyMatrix4(this.g.matrixWorld); }
  mouth(out) { const p = PAL[this.kind], q = -0.28; if (p.mouth) return this.local(...p.mouth, out); return this.local(Math.sin(this.ph) * p.amp * 0.06 + this.u.uBend.value * q * Math.abs(q), 0, 0.43, out); }
}
// ---- rồng: thân uốn theo vệt bay của đầu ----
const NSP = 22;
const DVERT = P + /* glsl */`
in vec3 position; in vec3 normal; in vec4 acol, aaux; in vec2 uv; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uSp[${NSP}]; uniform float uScale, uTime, uPhase, uFin; out vec3 vP, vN, vO; out vec4 vC, vX; out vec2 vUv;
vec3 cr(float t){ float f = clamp(t, 0.0, 1.0) * ${(NSP - 1).toFixed(1)}; int i = int(min(floor(f), ${(NSP - 2).toFixed(1)})); float k = f - float(i); vec3 a = uSp[max(i - 1, 0)], b = uSp[i], c = uSp[i + 1], d = uSp[min(i + 2, ${NSP - 1})]; return 0.5 * ((2.0 * b) + (c - a) * k + (2.0 * a - 5.0 * b + 4.0 * c - d) * k * k + (3.0 * b - a - 3.0 * c + d) * k * k * k); }
void main(){ float s = uv.x; vec3 c = cr(s), t = normalize(cr(s + 0.006) - cr(s - 0.006)); vec3 F = -t; vec3 up = normalize(vec3(0.0, 1.0, 0.0) + F * 0.001 + cross(F, vec3(0.0, 1.0, 0.0)) * sin(s * 9.0 + uTime * 1.3) * 0.25); vec3 x = normalize(cross(up, F)); vec3 y = cross(F, x);
  vec3 q = position * uScale; if (aaux.y > 0.5) { float o = aaux.w; q.x += sin(uTime * 7.0 - s * 60.0 + o * 2.0) * 0.10 * o * uScale; if (s > 0.995) { q.x += sin(uTime * 5.0 - o * 4.0) * 0.16 * o * uScale; } }
  vec3 w = c + x * q.x + y * q.y + F * q.z; vP = w; vN = normalize(x * normal.x + y * normal.y + F * normal.z); vO = position; vC = acol; vX = aaux; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`;
export class Dragon {
  constructor(pk, pipe, len = 30, scale = 2.5) {
    this.len = len; this.sc = scale; const sp = Array.from({ length: NSP }, (_, i) => new T.Vector3(0, -200, i)); const bu = { uSp: { value: sp }, uScale: { value: scale } }; this.sp = sp;
    this.b = creatureMats('rong', pipe, { vert: DVERT, u: bu }); this.h = creatureMats('rong', pipe); this.u = this.b.u; this.g = new T.Group(); this.fg = new T.Group(); pipe.scene.add(this.g); pipe.fx.add(this.fg);
    const add = (p, n, m) => { const o = new T.Mesh(pk[n], m); o.frustumCulled = false; p.add(o); return o; }; add(this.g, 'dbody', this.b.body); add(this.fg, 'dbody_f', this.b.fins);
    this.hg = new T.Group(); this.hf = new T.Group(); this.hg.scale.setScalar(scale * 1.25); this.hf.scale.copy(this.hg.scale); this.g.add(this.hg); this.fg.add(this.hf); add(this.hg, 'dhead', this.h.body); add(this.hf, 'dhead_f', this.h.fins);
    this.legs = [[0.20, 1], [0.20, -1], [0.52, 1], [0.52, -1]].map(([s, k]) => { const o = add(this.g, 'dleg', this.h.body); o.userData = { s, k }; return o; });
    this.trail = []; this.pos = new T.Vector3(); this.dir = new T.Vector3(0, 0, -1); this.ph = 0; this.grow = 1;
  }
  show(v) { this.g.visible = this.fg.visible = v; }
  reset(p, d) { this.trail.length = 0; const n = 160; for (let i = 0; i < n; i++) this.trail.push(new T.Vector3().copy(p).addScaledVector(d, -i * this.len / n * 1.1)); this.pos.copy(p); this.dir.copy(d); }
  update(p, dt, drift = 0) { // p: vị trí đầu; drift: cả thế giới trôi về sau (m/s)
    const tr = this.trail; if (!tr.length) this.reset(p, new T.Vector3(0, 0, -1)); if (drift) for (const q of tr) q.z += drift * dt; if (tr[0].distanceTo(p) > 0.14) tr.unshift(new T.Vector3().copy(p)); while (tr.length > 700) tr.pop(); this.pos.copy(p); this.ph += dt;
    const L = this.len * this.grow, step = L / (NSP - 1); let k = 0, acc = 0, prev = p; const a = new T.Vector3(); this.sp[0].copy(p); let want = step, idx = 1; while (idx < NSP) { if (k >= tr.length) { a.copy(this.sp[idx - 1]).sub(this.sp[Math.max(0, idx - 2)]); if (a.lengthSq() < 1e-6) a.set(0, 0, 1); this.sp[idx].copy(this.sp[idx - 1]).addScaledVector(a.normalize(), step); idx++; continue; } const q = tr[k], l = q.distanceTo(prev); if (acc + l >= want) { const f = (want - acc) / Math.max(l, 1e-5); this.sp[idx].copy(prev).lerp(q, f); idx++; want += step; } else { acc += l; prev = q; k++; } }
    const d = new T.Vector3().copy(p).sub(this.sp[1]).normalize(); this.dir.lerp(d, 1 - Math.exp(-9 * dt)).normalize(); const F = this.dir, x = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), F).normalize(), y = new T.Vector3().crossVectors(F, x), m = new T.Matrix4().makeBasis(x, y, F); this.hg.quaternion.setFromRotationMatrix(m); this.hg.position.copy(p).addScaledVector(F, -0.06 * this.sc); this.hf.quaternion.copy(this.hg.quaternion); this.hf.position.copy(this.hg.position);
    this.h.u.uPhase.value = U.uTime.value * 5; this.h.u.uAmp.value = 0;
    for (const o of this.legs) { const { s, k } = o.userData, f = s * (NSP - 1), i = Math.floor(f), P0 = this.sp[i], P1 = this.sp[Math.min(i + 1, NSP - 1)]; const c = new T.Vector3().copy(P0).lerp(P1, f - i), fw = new T.Vector3().copy(P0).sub(P1).normalize(), xx = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), fw).normalize(), yy = new T.Vector3().crossVectors(fw, xx); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xx, yy, fw)); o.position.copy(c).addScaledVector(xx, k * 0.16 * this.sc).addScaledVector(yy, -0.08 * this.sc); o.scale.set(k * this.sc * 0.95, this.sc * 0.95, this.sc * 0.95); o.rotateX(0.5 + Math.sin(this.ph * 2.4 + s * 9 + k) * 0.35); }
    for (const n of ['uLum', 'uHurt']) this.h.u[n].value = this.u[n].value;
  }
  mouth(out = new T.Vector3()) { this.hg.updateMatrixWorld(true); return out.set(0, -0.02, 0.95).applyMatrix4(this.hg.matrixWorld); }
}
