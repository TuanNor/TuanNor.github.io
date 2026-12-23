// Đường ống dựng hình: vật đặc → mây thể tích → ghép → vật trong suốt → bloom, tia nắng → chỉnh màu.
import * as T from '../lib/three.module.min.js';
import { ENV_GLSL, FSQ_VERT, CLOUD_GLSL } from './glsl.js';
import { U, grade } from './env.js';

const HEAD = 'precision highp float; precision highp int; precision highp sampler3D;\n';
const tri = new T.BufferGeometry();
tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const cam0 = new T.Camera();
function pass(frag, uniforms, defines = {}, extra = {}) {
  const m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'precision highp float;\n' + FSQ_VERT, fragmentShader: HEAD + frag, uniforms, defines, depthTest: false, depthWrite: false, ...extra });
  const mesh = new T.Mesh(tri, m); mesh.frustumCulled = false; const s = new T.Scene(); s.add(mesh); s.matrixAutoUpdate = false;
  return { m, s, u: uniforms };
}
const rtOpt = { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false, wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping };

const CLOUD_FRAG = ENV_GLSL + CLOUD_GLSL + /* glsl */`
in vec2 vUv; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oDep;
uniform sampler2D tDepth, tBlue; uniform mat4 uInvPV; uniform vec3 uCam; uniform vec2 uRes; uniform float uFrame, uFlash;
float hg(float c, float g){ float g2 = g*g; return (1.0-g2) / pow(1.0+g2-2.0*g*c, 1.5) * 0.25; }
float dens(vec3 p, float top, float lod, out float s){
  s = top - p.y;
  float e = cloudDetail(p, lod);
  return clamp((s - (0.86 - e) * uCloud.z * 1.35) * 3.0, 0.0, 1.0) * uCloud.w;
}
void main(){
  float z = textureLod(tDepth, vUv, 0.0).r;
  vec4 h = uInvPV * vec4(vUv*2.0-1.0, 1.0, 1.0);
  vec3 rd = normalize(h.xyz/h.w - uCam);
  vec4 wp = uInvPV * vec4(vUv*2.0-1.0, z*2.0-1.0, 1.0);
  float sceneT = z >= 0.99999 ? 5000.0 : length(wp.xyz/wp.w - uCam);
  float tMax = min(sceneT, 900.0);
  float lim = uCloud.x + uCloud.y * 1.7 + 1.0;
  float mu = dot(rd, uSunDir);
  float ph0 = mix(hg(mu, 0.78), hg(mu, -0.18), 0.45), ph1 = mix(hg(mu, 0.42), hg(mu, -0.09), 0.45), ph2 = hg(mu, 0.12);
  float jit = fract(texture(tBlue, gl_FragCoord.xy / 64.0).r + uFrame * 0.61803399);
  float t = 0.35, Tr = 1.0, ws = 0.0, ds = 0.0; vec3 S = vec3(0.0);
  vec3 fogC = fogColor(rd);
  bool inside = false;
  for (int i = 0; i < STEPS; i++){
    vec3 p = uCam + rd * t;
    float hiLim = max(lim, length(p.xz) * 0.42 - 20.0 < 0.0 ? lim : uCloud2.x + lim);
    if (rd.y > 0.0 && p.y > max(lim, uCloud2.x + 6.0)) break;
    float top = cloudTop(p);
    float hgt = p.y - top;
    float dt = max(BASE, t * STEPK);
    if (hgt > 0.9){ inside = false; t += max(dt, hgt * 0.75 / (0.45 + abs(rd.y))); if (t > tMax) break; continue; }
    if (!inside) { inside = true; t = max(0.35, t - dt * jit); p = uCam + rd * t; top = cloudTop(p); }
    float lod = clamp(log2(t / 26.0), 0.0, 4.0), s;
    float d = dens(p, top, lod, s);
    if (d > 0.004){
      float od = 0.0, st = 0.75; vec3 lp = p;
      for (int k = 0; k < LTAPS; k++){
        lp += uSunDir * st; float s2 = cloudTop(lp) - lp.y;
        float er = k == 0 ? (0.86 - cloudDetail(lp, lod + 0.6)) : 0.40;
        od += clamp((s2 - er * uCloud.z * 1.35) * 1.7, 0.0, 1.0) * st * uCloud.w; st *= 2.3;
      }
      od *= 0.95;
      float ms = ph0 * exp(-od) + 0.50 * ph1 * exp(-od * 0.46) + 0.22 * ph2 * exp(-od * 0.20);
      float open = exp(-max(s - 0.6, 0.0) * 0.42);
      vec3 L = uSunCol * (ms / (1.0 + ms * 0.55)) * 1.75 * uCloud2.y;
      L += mix(uAmbBot * 0.62, uAmbTop, open) * (0.34 + 0.66 * open);
      for (int g = 0; g < 3; g++){
        vec3 q = uGlowP[g].xyz - p; float r = uGlowP[g].w, d2 = dot(q, q);
        float a = max(0.0, 1.0 - d2 / (r * r)); L += uGlowC[g] * a * a / (1.0 + d2 * 0.12) * 0.55;
      }
      L += vec3(0.62, 0.74, 0.92) * uFlash * open * 0.55;
      L = mix(L, fogC, fogAmount(t));
      float al = 1.0 - exp(-d * dt * 1.05);
      S += Tr * al * L; ws += Tr * al; ds += Tr * al * t; Tr *= 1.0 - al;
      if (Tr < 0.015) { Tr = 0.0; break; }
    }
    t += dt; if (t > tMax) break;
  }
  oCol = vec4(S, Tr);
  oDep = vec4(ws > 0.001 ? ds / ws : 5000.0, min(sceneT, 5000.0), 0.0, 1.0);
}`;

const TAA_FRAG = /* glsl */`
in vec2 vUv; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oDep;
uniform sampler2D tC, tD, tH, tHD; uniform mat4 uInvPV, uPrevPV; uniform vec3 uCam; uniform vec2 uPx; uniform float uDz, uMix;
vec4 catmull(sampler2D t, vec2 uv, vec2 px){ vec2 p = uv / px, c = floor(p - 0.5) + 0.5, f = p - c; vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2; vec2 a = (c - 1.0) * px, b = (c + w2 / w12) * px, d = (c + 2.0) * px;
  vec4 r = textureLod(t, vec2(b.x, a.y), 0.0) * w12.x * w0.y + textureLod(t, vec2(a.x, b.y), 0.0) * w0.x * w12.y + textureLod(t, b, 0.0) * w12.x * w12.y + textureLod(t, vec2(d.x, b.y), 0.0) * w3.x * w12.y + textureLod(t, vec2(b.x, d.y), 0.0) * w12.x * w3.y; float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y; return max(r / w, vec4(0.0)); }
void main(){
  vec4 c = textureLod(tC, vUv, 0.0), m = c, v = c * c; vec2 d = textureLod(tD, vUv, 0.0).rg;
  for (int i = 0; i < 9; i++) if (i != 4) { vec4 s = textureLod(tC, vUv + (vec2(i % 3, i / 3) - 1.0) * uPx, 0.0); m += s; v += s * s; }
  m /= 9.0; v = sqrt(max(v / 9.0 - m * m, vec4(0.0))) * 1.6 + 0.004;
  vec4 h = uInvPV * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 rd = normalize(h.xyz / h.w - uCam);
  vec4 q = uPrevPV * vec4(uCam + rd * min(min(d.r, d.g), 900.0) - vec3(0.0, 0.0, uDz), 1.0); vec2 uv = q.xy / q.w * 0.5 + 0.5; float a = uMix, dep = d.r;
  if (q.w <= 0.0 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) a = 1.0;
  else { vec2 e = textureLod(tHD, uv, 0.0).rg; if (abs(e.g - d.g) > 0.10 * min(e.g, d.g) + 0.6) a = 1.0; else if (e.r < 900.0 && d.r < 900.0) dep = mix(e.r, d.r, max(a, 0.2)); }
  vec4 o = a >= 1.0 ? c : mix(clamp(catmull(tH, uv, uPx), m - v, m + v), c, a);
  if (!(o.r >= 0.0 && o.g >= 0.0 && o.b >= 0.0 && o.a >= 0.0)) o = c;
  oCol = o; oDep = vec4(dep, d.g, 0.0, 1.0);
}`;

const CBLUR_FRAG = /* glsl */`
in vec2 vUv; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oDep;
uniform sampler2D tC, tD; uniform vec2 uPx; uniform float uSharp;
void main(){
  vec2 d0 = textureLod(tD, vUv, 0.0).rg; vec4 c = vec4(0.0); float w = 0.0, dm = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec2 o = vec2(x, y) * uPx; vec2 d = textureLod(tD, vUv + o, 0.0).rg;
    float k = (x == 0 ? uSharp : 1.0) * (y == 0 ? uSharp : 1.0) / (0.02 + abs(d.g - d0.g) / max(d0.g, 1.0));
    c += textureLod(tC, vUv + o, 0.0) * k; dm += min(d.r, 900.0) * k; w += k;
  }
  oCol = c / w; oDep = vec4(dm / w, d0.g, 0.0, 1.0);
}`;

const COMP_FRAG = ENV_GLSL + /* glsl */`
in vec2 vUv; out vec4 o;
uniform sampler2D tScene, tDepth, tC, tD; uniform mat4 uInvPV; uniform vec3 uCam; uniform vec2 uLow;
void main(){
  vec3 col = textureLod(tScene, vUv, 0.0).rgb; if (!(col.r >= 0.0 && col.g >= 0.0 && col.b >= 0.0)) col = fogColor(vec3(0.0, 0.1, -1.0)); col = min(col, vec3(48.0)); float z = textureLod(tDepth, vUv, 0.0).r;
  vec4 wp = uInvPV * vec4(vUv*2.0-1.0, z*2.0-1.0, 1.0);
  float dist = z >= 0.99999 ? 5000.0 : length(wp.xyz/wp.w - uCam);
  vec2 g = vUv * uLow - 0.5; vec2 b = floor(g), f = g - b; vec4 c = vec4(0.0); float w = 0.0;
  for (int i = 0; i < 4; i++){
    vec2 k = vec2(i & 1, i >> 1); vec2 uv = (b + k + 0.5) / uLow;
    float d = textureLod(tD, uv, 0.0).g;
    float bw = mix(1.0 - f.x, f.x, k.x) * mix(1.0 - f.y, f.y, k.y);
    float q = (bw + 0.001) / (0.012 + abs(d - dist) / dist); c += textureLod(tC, uv, 0.0) * q; w += q;
  }
  c /= w; o = vec4(col * c.a + c.rgb, z >= 0.99999 ? c.a : 0.0);
}`;

const DOWN_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D t0; uniform vec2 uPx; uniform float uFirst;
vec3 s(vec2 d){ vec3 c = textureLod(t0, vUv + d * uPx, 0.0).rgb; return min(c, vec3(60.0)); }
float kr(vec3 c){ return uFirst > 0.5 ? 1.0 / (1.0 + dot(c, vec3(0.3, 0.6, 0.1)) * 0.35) : 1.0; }
void main(){
  vec3 a = s(vec2(-1,-1)), b = s(vec2(1,-1)), c = s(vec2(-1,1)), d = s(vec2(1,1)), e = s(vec2(0));
  vec3 f = s(vec2(-2,0)), g = s(vec2(2,0)), h = s(vec2(0,-2)), i = s(vec2(0,2));
  vec3 A = (a+b+c+d)*0.25, B = (f+g+h+i)*0.25; float wa = kr(A)*0.55, wb = kr(B)*0.25, we = kr(e)*0.20;
  vec3 r = (A*wa + B*wb + e*we) / (wa+wb+we);
  if (uFirst > 0.5) { float l = max(r.r, max(r.g, r.b)); r *= smoothstep(0.55, 1.8, l); }
  o = vec4(r, 1.0);
}`;
const UP_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D t0; uniform vec2 uPx; uniform float uK;
void main(){ vec3 c = vec3(0.0);
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) c += textureLod(t0, vUv + vec2(x,y)*uPx, 0.0).rgb * float((2-abs(x))*(2-abs(y)));
  o = vec4(c / 16.0 * uK, 1.0); }`;

const RAYM_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D t0; uniform vec2 uPx;
void main(){ vec4 c = vec4(0.0); for (int i=0;i<4;i++) { vec4 s = textureLod(t0, vUv + (vec2(i&1,i>>1)-0.5)*uPx, 0.0); c += vec4(min(s.rgb, vec3(9.0)) * s.a, s.a); }
  o = c * 0.25; }`;
const RAY_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D t0, tBlue; uniform vec2 uSun; uniform float uLen, uAsp;
void main(){ vec2 d = (uSun - vUv) * uLen / 12.0; float j = texture(tBlue, gl_FragCoord.xy/64.0).r; vec2 p = vUv + d * j; vec3 c = vec3(0.0); float w = 0.0, k = 1.0;
  for (int i=0;i<12;i++){ c += textureLod(t0, p, 0.0).rgb * k; w += k; k *= 0.93; p += d; }
  o = vec4(c / w, 1.0); }`;

const FINAL_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D tC, tB, tR, tBlue, tN2; uniform vec2 uRes, uSun; uniform vec3 uLift, uTint; uniform vec4 uG, uG2; uniform float uTime, uAsp, uFade, uDesat, uPunch;
vec3 aces(vec3 v){ // ACES rút gọn (Hill)
  v = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777) * v;
  vec3 a = v * (v + 0.0245786) - 0.000090537, b = v * (0.983729 * v + 0.4329510) + 0.238081; v = a / b;
  return clamp(mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602) * v, 0.0, 1.0); }
void main(){
  vec2 q = vUv - 0.5; float r2 = dot(q * vec2(min(uAsp, 1.3), 1.0), q * vec2(min(uAsp, 1.3), 1.0));
  vec2 ca = q * r2 * (0.004 + uPunch * 0.02);
  vec3 c = vec3(textureLod(tC, vUv - ca, 0.0).r, textureLod(tC, vUv, 0.0).g, textureLod(tC, vUv + ca, 0.0).b);
  vec3 bl = textureLod(tB, vUv, 0.0).rgb;
  c = mix(c, c + bl, uG2.x);
  vec3 ray = textureLod(tR, vUv, 0.0).rgb; c += ray * uG2.y;
  c *= uG.x * uTint; c = c + uLift * (1.0 - smoothstep(0.0, 0.6, dot(c, vec3(0.333))));
  c = aces(c * 1.18);
  c = pow(c, vec3(1.0/2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uG.y * (1.0 - uDesat)); c = (c - 0.5) * uG.z + 0.5;
  c *= 1.0 - uG.w * smoothstep(0.10, 0.62, r2) * 1.15;
  vec2 px = gl_FragCoord.xy; float silk = sin(px.x * 1.5708) * sin(px.y * 1.5708);       // vân lụa rất nhẹ
  float fib = texture(tN2, px / vec2(700.0, 90.0)).g + texture(tN2, px.yx / vec2(700.0, 90.0)).g - 1.0;
  c += (silk * 0.0016 + fib * 0.0045) * (0.35 + l);
  c += (texture(tBlue, px / 64.0 + fract(uTime * 7.13)).r - 0.5) / 128.0;
  o = vec4(c * uFade, 1.0);
}`;

const WAKE_FRAG = /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D t0; uniform vec2 uShift, uPx; uniform float uDecay; uniform vec4 uS[8]; uniform vec2 uA[8];
void main(){ vec2 uv = vUv - uShift; vec2 c = vec2(0.0);
  if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0){
    c = textureLod(t0, uv, 0.0).rg * 0.6 + (textureLod(t0, uv + vec2(uPx.x,0.), 0.0).rg + textureLod(t0, uv - vec2(uPx.x,0.), 0.0).rg + textureLod(t0, uv + vec2(0.,uPx.y), 0.0).rg + textureLod(t0, uv - vec2(0.,uPx.y), 0.0).rg) * 0.1;
    c *= uDecay; }
  for (int i=0;i<8;i++){ vec2 d = (vUv - uS[i].xy) * 96.0; float r = uS[i].z; float g = exp(-dot(d,d)/(r*r)); c = max(c, uA[i] * g); }
  o = vec4(c * smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x) * smoothstep(0.0, 0.08, vUv.y), 0.0, 1.0); }`;

export class Pipeline {
  constructor(canvas, opt) {
    this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false });
    this.r.outputColorSpace = T.LinearSRGBColorSpace; this.r.toneMapping = T.NoToneMapping; this.r.autoClear = false; this.r.info.autoReset = false;
    this.q = { scale: 1, cloud: 0.34, steps: 46, ltaps: 3, msaa: 4, rays: true, ...opt };
    this.scene = new T.Scene(); this.fx = new T.Scene(); this.scene.matrixWorldAutoUpdate = true;
    this.invPV = new T.Matrix4(); this.PV = new T.Matrix4(); this.fade = 1; this.desat = 0; this.punch = 0; this.sunScr = new T.Vector2(0.5, 0.5); this.stamps = [];
    const v = x => ({ value: x });
    this.uDepth = v(null); this.uInv = v(this.invPV); this.uCam = v(new T.Vector3()); this.uBlue = v(null);
    this.fxU = { tSceneDepth: this.uDepth, tCloudDep: v(null), tCloudCol: v(null), uInvPV: this.uInv, uCamP: this.uCam, uRes: v(new T.Vector2()) };
    this.cloud = pass(CLOUD_FRAG, { ...U, tDepth: this.uDepth, tBlue: this.uBlue, uInvPV: this.uInv, uCam: this.uCam, uRes: v(new T.Vector2()), uFrame: v(0) }, this._def());
    this.taa = pass(TAA_FRAG, { tC: v(null), tD: v(null), tH: v(null), tHD: v(null), uInvPV: this.uInv, uPrevPV: v(new T.Matrix4()), uCam: this.uCam, uPx: v(new T.Vector2()), uDz: v(0), uMix: v(1) }); this.stale = true; this._trv = 0;
    this.cblur = pass(CBLUR_FRAG, { tC: v(null), tD: v(null), uPx: v(new T.Vector2()), uSharp: v(8) });
    this.comp = pass(COMP_FRAG, { ...U, tScene: v(null), tDepth: this.uDepth, tC: v(null), tD: v(null), uInvPV: this.uInv, uCam: this.uCam, uLow: v(new T.Vector2()) });
    this.down = pass(DOWN_FRAG, { t0: v(null), uPx: v(new T.Vector2()), uFirst: v(0) });
    this.up = pass(UP_FRAG, { t0: v(null), uPx: v(new T.Vector2()), uK: v(1) }, {}, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, transparent: true });
    this.raym = pass(RAYM_FRAG, { t0: v(null), uPx: v(new T.Vector2()) });
    this.ray = pass(RAY_FRAG, { t0: v(null), tBlue: this.uBlue, uSun: v(this.sunScr), uLen: v(0.6), uAsp: v(1) });
    this.final = pass(FINAL_FRAG, { tC: v(null), tB: v(null), tR: v(null), tBlue: this.uBlue, tN2: U.tN2, uRes: v(new T.Vector2()), uSun: v(this.sunScr), uLift: v(grade.lift), uTint: v(grade.tint), uG: v(new T.Vector4()), uG2: v(new T.Vector4()), uTime: U.uTime, uAsp: v(1), uFade: v(1), uDesat: v(0), uPunch: v(0) });
    this.wake = pass(WAKE_FRAG, { t0: v(null), uShift: v(new T.Vector2()), uPx: v(new T.Vector2(1 / 128, 1 / 128)), uDecay: v(0.98), uS: v(Array.from({ length: 8 }, () => new T.Vector4(-9, -9, 1, 0))), uA: v(Array.from({ length: 8 }, () => new T.Vector2())) });
    this.wk = [0, 1].map(() => new T.WebGLRenderTarget(128, 128, rtOpt)); this._travel = 0;
    U.tWake.value = this.wk[0].texture;
  }
  _def() { return { ...(this.q.steps > 40 ? { FINE: 1 } : {}), STEPS: this.q.steps, LTAPS: this.q.ltaps, BASE: (this.q.steps > 40 ? '0.42' : '0.55'), STEPK: (this.q.steps > 40 ? '0.040' : '0.055') }; }
  setQuality(q) {
    Object.assign(this.q, q); this.cloud.m.defines = this._def(); this.cloud.m.needsUpdate = true;
    if (this.w) this.resize(this.cw, this.ch, this.dpr);
  }
  resize(cw, ch, dpr) {
    this.cw = cw; this.ch = ch; this.dpr = dpr;
    const k = dpr * this.q.scale, w = this.w = Math.max(2, Math.round(cw * k)), h = this.h = Math.max(2, Math.round(ch * k));
    this.r.setPixelRatio(1); this.r.setSize(w, h, false);
    for (const t of this.rts || []) t.dispose(); this.rts = [];
    const mk = (a, b, o = {}) => { const t = new T.WebGLRenderTarget(Math.max(1, a | 0), Math.max(1, b | 0), { ...rtOpt, ...o }); this.rts.push(t); return t; };
    const dt = new T.DepthTexture(w, h, T.UnsignedIntType); dt.minFilter = dt.magFilter = T.NearestFilter;
    this.rScene = mk(w, h, { samples: this.q.msaa, depthBuffer: true, depthTexture: dt }); this.uDepth.value = dt;
    // mây tính theo số điểm ảnh CSS để máy nào cũng cùng độ mịn
    const cs = this.q.cloud * Math.min(1, 1500 / Math.max(w, h)) , lw = Math.max(64, Math.round(w * cs)), lh = Math.max(64, Math.round(h * cs));
    const near = { minFilter: T.NearestFilter, magFilter: T.NearestFilter };
    this.rCloud = mk(lw, lh, { count: 2, ...near }); this.rCloudB = mk(lw, lh, { count: 2, ...near }); this.rHist = [0, 1].map(() => { const t = mk(lw, lh, { count: 2, ...near }); t.textures[0].minFilter = t.textures[0].magFilter = T.LinearFilter; return t; }); this.stale = true;
    this.rComp = mk(w, h);
    this.rB = []; let bw = w >> 1, bh = h >> 1; for (let i = 0; i < 6 && Math.min(bw, bh) > 6; i++) { this.rB.push(mk(bw, bh)); bw >>= 1; bh >>= 1; }
    this.rR = [mk(w >> 2, h >> 2), mk(w >> 2, h >> 2), mk(w >> 2, h >> 2)];
    this.fxU.uRes.value.set(w, h);
  }
  blit(p, target) { this.r.setRenderTarget(target); this.r.render(p.s, cam0); }
  stamp(x, z, r, down, up) { if (this.stamps.length < 8) this.stamps.push([x, z, r, down, up]); }
  updateWake(dt) {
    const u = this.wake.u, tr = U.uTravel.value, dz = tr - this._travel; this._travel = tr;
    u.t0.value = this.wk[0].texture; u.uShift.value.set(0, Math.abs(dz) < 40 ? dz / 96 : 9); u.uDecay.value = Math.exp(-dt * 0.42);
    for (let i = 0; i < 8; i++) { const s = this.stamps[i]; if (s) { u.uS.value[i].set((s[0] + 48) / 96, (s[1] + 80) / 96, s[2], 0); u.uA.value[i].set(s[3], s[4]); } else { u.uS.value[i].set(-9, -9, 1, 0); u.uA.value[i].set(0, 0); } }
    this.stamps.length = 0; this.blit(this.wake, this.wk[1]); this.wk.reverse(); U.tWake.value = this.wk[0].texture;
  }
  render(cam) {
    const r = this.r; r.info.reset(); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    this.PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.invPV.copy(this.PV).invert(); this.uCam.value.setFromMatrixPosition(cam.matrixWorld);
    const s = this._v || (this._v = new T.Vector4()); s.set(...U.uSunDir.value.toArray(), 0).applyMatrix4(this.PV); this.sunVis = s.w > 0 ? 1 : 0; if (s.w > 0) this.sunScr.set(s.x / s.w * 0.5 + 0.5, s.y / s.w * 0.5 + 0.5);
    r.setRenderTarget(this.rScene); r.clear(true, true, false); r.render(this.scene, cam);
    const c = this.cloud.u; c.uRes.value.set(this.rCloud.width, this.rCloud.height); c.uFrame.value = (c.uFrame.value + 1) % 987;
    this.blit(this.cloud, this.rCloud);
    const a0 = this.taa.u, [hn, ho] = this.rHist, dz = U.uTravel.value - this._trv; this._trv = U.uTravel.value; a0.tC.value = this.rCloud.textures[0]; a0.tD.value = this.rCloud.textures[1]; a0.tH.value = ho.textures[0]; a0.tHD.value = ho.textures[1]; a0.uPx.value.set(1 / hn.width, 1 / hn.height); a0.uDz.value = dz; a0.uMix.value = this.stale || Math.abs(dz) > 3 ? 1 : 0.11; this.stale = false; this.blit(this.taa, hn); a0.uPrevPV.value.copy(this.PV); this.rHist.reverse();
    const b = this.cblur.u; b.tC.value = hn.textures[0]; b.tD.value = hn.textures[1]; b.uPx.value.set(1 / this.rCloud.width, 1 / this.rCloud.height); this.blit(this.cblur, this.rCloudB);
    const m = this.comp.u; m.tScene.value = this.rScene.texture; m.tC.value = this.rCloudB.textures[0]; m.tD.value = this.rCloudB.textures[1]; m.uLow.value.set(this.rCloudB.width, this.rCloudB.height); this.blit(this.comp, this.rComp);
    this.fxU.tCloudCol.value = this.rCloudB.textures[0]; this.fxU.tCloudDep.value = this.rCloudB.textures[1];
    r.setRenderTarget(this.rComp); r.render(this.fx, cam);
    const d = this.down.u; let src = this.rComp;
    this.rB.forEach((t, i) => { d.t0.value = src.texture; d.uPx.value.set(1 / src.width, 1 / src.height); d.uFirst.value = i ? 0 : 1; this.blit(this.down, t); src = t; });
    const u = this.up.u; for (let i = this.rB.length - 1; i > 0; i--) { const a = this.rB[i]; u.t0.value = a.texture; u.uPx.value.set(1 / a.width, 1 / a.height); u.uK.value = 0.95; this.blit(this.up, this.rB[i - 1]); }
    let rayK = 0; const sx = this.sunScr.x, sy = this.sunScr.y;
    if (this.q.rays && this.sunVis) { const o = Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5)); rayK = Math.max(0, 1 - Math.max(0, o - 0.5) / 0.55); }
    if (rayK > 0.01) {
      const a = this.raym.u; a.t0.value = this.rComp.texture; a.uPx.value.set(2 / this.w, 2 / this.h); this.blit(this.raym, this.rR[0]);
      const y = this.ray.u; y.t0.value = this.rR[0].texture; y.uLen.value = 0.86; this.blit(this.ray, this.rR[1]);
      y.t0.value = this.rR[1].texture; y.uLen.value = 0.20; this.blit(this.ray, this.rR[2]);
    }
    const f = this.final.u; f.tC.value = this.rComp.texture; f.tB.value = this.rB[0].texture; f.tR.value = this.rR[2].texture; f.uRes.value.set(this.w, this.h); f.uAsp.value = this.w / this.h;
    f.uG.value.set(grade.exp, grade.sat, grade.con, grade.vig); f.uG2.value.set(grade.bloom * 0.30, grade.ray * rayK * 0.42, 0, 0); f.uFade.value = this.fade; f.uDesat.value = this.desat; f.uPunch.value = this.punch;
    this.blit(this.final, null);
  }
}
