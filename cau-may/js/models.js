// Đọc gói lưới (json + base64) và các vật liệu: đá, lá, vật dụng.
import * as T from '../lib/three.module.min.js';
import { ENV_GLSL } from './glsl.js';
import { U } from './env.js';
export async function loadPack(url) {
  const j = await (await fetch(url)).json(), s = atob(j.b), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  const out = {}; for (const k in j.h) {
    const e = j.h[k], g = new T.BufferGeometry(), q = new Uint16Array(b.buffer, e.p, e.n * 4), p = new Float32Array(e.n * 3);
    for (let i = 0; i < e.n; i++) for (let a = 0; a < 3; a++) p[i * 3 + a] = e.lo[a] + q[i * 4 + a] / 65535 * e.d[a];
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b.buffer, e.nr, e.n * 4), 4, true));
    g.setAttribute('acol', new T.BufferAttribute(new Uint8Array(b.buffer, e.c, e.n * 4), 4, true)); g.setAttribute('aaux', new T.BufferAttribute(new Uint8Array(b.buffer, e.x, e.n * 4), 4, true));
    if (e.uv !== undefined) g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(b.buffer, e.uv, e.n * 2), 2, true));
    g.setIndex(new T.BufferAttribute(e.w === 2 ? new Uint16Array(b.buffer, e.f, e.fi) : new Uint32Array(b.buffer, e.f, e.fi), 1));
    g.computeBoundingSphere(); g.userData = e.m || {}; out[k] = g;
  } return out;
}
const P = 'precision highp float; precision highp int;\n';
export const LIT_GLSL = ENV_GLSL + /* glsl */`
uniform sampler2D tN2; uniform vec3 uCamP; uniform float uFlash;
vec3 toLin(vec3 c){ return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
vec3 lit(vec3 alb, vec3 N, vec3 V, vec3 P, float ao, float gloss, float trans){
  float nl = dot(N, uSunDir), w = clamp((nl + 0.30) / 1.30, 0.0, 1.0); w = w * w * (3.0 - 2.0 * w);
  vec3 c = uSunCol * w * (0.35 + 0.65 * ao) * 0.62;
  c += uSunCol * trans * pow(clamp(dot(-V, uSunDir) * 0.5 + 0.5, 0.0, 1.0), 3.0) * clamp(0.6 - nl * 0.6, 0.0, 1.0) * 0.75;
  vec3 amb = mix(uAmbBot, uAmbTop, N.y * 0.5 + 0.5); c += amb * ao * 1.15;
  c += (uSunCol * 0.13 + uAmbBot * 0.5) * clamp(0.5 - N.y * 0.5, 0.0, 1.0) * exp(-max(P.y, 0.0) * 0.045) * ao;           // mây hắt sáng từ dưới
  c += glowLight(P, N); c += vec3(0.55, 0.7, 0.9) * uFlash * (0.3 + 0.7 * max(N.y, 0.0));
  c *= alb; float f = pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 3.5);
  c += skyBase(reflect(-V, N)) * f * (0.16 + 0.5 * gloss) * ao;
  if (gloss > 0.01) { vec3 H = normalize(uSunDir + V); c += uSunCol * pow(max(dot(N, H), 0.0), mix(12.0, 90.0, gloss)) * gloss * 0.8; }
  return c;
}
vec3 fogged(vec3 c, vec3 P){ vec3 d = P - uCamP; float t = length(d); return mix(c, fogColor(d / t), fogAmount(t)); }
`;
const VERT = P + /* glsl */`
in vec3 position; in vec3 normal; in vec4 acol, aaux; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uTime;
#ifdef INST
in mat4 instanceMatrix;
#endif
out vec3 vP, vN, vO; out vec4 vC, vX; out vec2 vUv;
void main(){
  mat4 M = modelMatrix;
#ifdef INST
  M = modelMatrix * instanceMatrix;
#endif
  vec3 p = position;
#ifdef SWAY
  float k = aaux.x; p += vec3(sin(uTime * 2.3 + p.x * 3.0 + p.z * 2.0), sin(uTime * 3.1 + p.z * 4.0) * 0.4, cos(uTime * 1.9 + p.x * 2.5)) * k * k * SWAY;
#endif
  vec4 w = M * vec4(p, 1.0); vP = w.xyz; vN = normalize(mat3(M) * normal + vec3(1e-5)); vO = p; vC = acol; vX = aaux; vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }`;
const ROCK = P + LIT_GLSL + /* glsl */`
in vec3 vP, vN, vO; in vec4 vC, vX; in vec2 vUv; out vec4 o; uniform vec3 uLeaf2;
float tri(vec3 p, vec3 w, float s, float v){ return texture(tN2, p.zy * vec2(s, s * v)).g * w.x + texture(tN2, p.xz * s).r * w.y + texture(tN2, p.xy * vec2(s, s * v)).g * w.z; }
void main(){
  vec3 N = normalize(vN), w = pow(abs(N), vec3(3.0)); w /= w.x + w.y + w.z; float a = tri(vO, w, 0.055, 0.32), b = tri(vO + 3.1, w, 0.21, 0.45);
  float h = a * 1.3 + b * 0.45; vec3 dx = dFdx(vP), dy = dFdy(vP); float hx = dFdx(h), hy = dFdy(h); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  float g = vX.x; float near = 1.0 - smoothstep(60.0, 190.0, length(vP - uCamP)); vec3 gr = sign(det) * (hx * r1 + hy * r2); vec3 N2 = abs(det) * N - gr * near * (1.0 - g * 0.6) * 0.62; if (dot(N2, N2) > 1e-20) N = normalize(N2);
  vec3 alb = toLin(vC.rgb); alb = mix(alb, alb * uLeaf2 * 4.2, g * 0.42 * (1.0 - vX.z)); alb *= mix(0.62 + 0.62 * (a * 0.6 + b * 0.55), 0.80 + 0.38 * b, g);
  vec3 V = normalize(uCamP - vP); vec3 c = lit(alb, N, V, vP, vC.a, 0.0, g * 0.25);
  if (vX.z > 0.4){ vec3 R = reflect(-V, normalize(vec3((b - 0.5) * 0.05, 1.0, (a - 0.5) * 0.05))); R.y = abs(R.y); float f = 0.35 + 0.65 * pow(clamp(1.0 - V.y, 0.0, 1.0), 3.0); c = mix(c, skyBase(R) + uSunCol * pow(max(dot(R, uSunDir), 0.0), 220.0) * 2.0, f * 0.72 * smoothstep(0.4, 0.8, vX.z)); } // ruộng mùa nước đổ
  c += vec3(1.0, 0.62, 0.26) * vX.y * uLampK * 2.6;
  o = vec4(fogged(c, vP), 1.0); }`;
const STD = P + LIT_GLSL + /* glsl */`
in vec3 vP, vN, vO; in vec4 vC, vX; in vec2 vUv; out vec4 o; uniform float uLampK, uGloss;
void main(){ vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(uCamP - vP); vec3 alb = toLin(vC.rgb);
#ifdef WEAVE
  if (vX.z > 0.5){ vec2 q = vUv * vec2(WEAVE); vec2 f = fract(q); float k = mod(floor(q.x) + floor(q.y), 2.0); float s = k > 0.5 ? f.x : f.y, l = k > 0.5 ? f.y : f.x; float br = sin(s * 3.1416) * smoothstep(0.0, 0.14, l) * smoothstep(1.0, 0.86, l); alb *= 0.45 + 0.75 * br; N = normalize(N + (k > 0.5 ? dFdx(vP) : dFdy(vP)) * (s - 0.5) * 6.0); }
#endif
#ifdef CHECK
  { vec2 k = step(0.5, fract(vUv * vec2(9.0, 2.5))); float q = (k.x + k.y) * 0.5; alb = mix(vec3(0.62, 0.60, 0.54), vec3(0.055, 0.075, 0.16), q); alb *= 0.9 + 0.1 * sin(vUv.x * 300.0); }  // khăn rằn
#endif
  vec3 c = lit(alb, N, V, vP, vC.a, uGloss, vX.w); c += alb * vX.y * uLampK * 7.0; o = vec4(fogged(c, vP), 1.0); }`;
const LVERT = P + /* glsl */`
in vec3 position; in vec3 normal; in vec4 acol, aaux; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uTime;
out vec3 vP, vN; out vec4 vC; out vec2 vUv; out float vB;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); float s = length(modelMatrix[0].xyz), t = floor(aaux.y * 3.0 + 0.5), ph = aaux.w * 6.283, a = ph + sin(uTime * (0.7 + aaux.w) + w.x * 0.2 + ph) * 0.10; vec2 c = uv - 0.5; c = vec2(c.x * cos(a) - c.y * sin(a), c.x * sin(a) + c.y * cos(a));
  vec4 mv = viewMatrix * w; mv.xy += c * aaux.x * 8.0 * s; vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal + vec3(1e-5)); vC = acol; vB = aaux.z; vUv = (uv + vec2(mod(t, 2.0), floor(t * 0.5))) * 0.5; gl_Position = projectionMatrix * mv; }`;
const LFRAG = P + LIT_GLSL + /* glsl */`
in vec3 vP, vN; in vec4 vC; in vec2 vUv; in float vB; out vec4 o; uniform sampler2D tLeaf; uniform vec3 uLeaf, uLeaf2;
void main(){ vec4 t = texture(tLeaf, vUv); if (t.a < 0.36) discard; vec3 alb = mix(uLeaf2, uLeaf, vB) * vC.r * 1.25 * (0.55 + 0.55 * t.r); vec3 N = normalize(vN), V = normalize(uCamP - vP);
  vec3 c = lit(alb, N, V, vP, vC.a, 0.0, 0.85 * vC.a); o = vec4(fogged(c, vP), 1.0); }`;
export const M = { uLampK: { value: 0.4 }, uCamP: null, tLeaf: { value: null } };
export function material(kind, opt = {}) {
  const un = { ...U, uCamP: M.uCamP, uLampK: M.uLampK, tLeaf: M.tLeaf, uGloss: { value: opt.gloss ?? 0 } }, d = {}; if (opt.sway) d.SWAY = opt.sway.toFixed(3); if (opt.weave) d.WEAVE = opt.weave; if (opt.inst) d.INST = 1; if (opt.check) d.CHECK = 1;
  const f = kind === 'rock' ? ROCK.replace('uniform vec3 uLeaf2;', 'uniform vec3 uLeaf2; uniform float uLampK;') : kind === 'leaf' ? LFRAG : STD;
  return new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: kind === 'leaf' ? LVERT : VERT, fragmentShader: f, uniforms: un, defines: d, side: kind === 'rock' ? T.FrontSide : T.DoubleSide });
}
