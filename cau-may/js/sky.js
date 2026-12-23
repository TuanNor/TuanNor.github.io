// Vòm trời: chuyển sắc, mặt trời / trăng, sao, dải Ngân Hà, mây ti, núi xa.
import * as T from '../lib/three.module.min.js';
import { ENV_GLSL } from './glsl.js';
import { U } from './env.js';
export function makeSky() {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, depthWrite: false, depthTest: true, depthFunc: T.LessEqualDepth, uniforms: { ...U, uInv: { value: new T.Matrix4() } },
    vertexShader: `precision highp float; in vec3 position; out vec3 vD; uniform mat4 uInv; void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w; }`,
    fragmentShader: `precision highp float; precision highp sampler3D;\n${ENV_GLSL}
in vec3 vD; out vec4 o; uniform vec2 uDisc; uniform vec3 uDiscCol, uCirrusCol; uniform float uStars, uMilky, uCirrus, uFlash; uniform sampler2D tN2;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 stars(vec3 d){
  vec3 c = vec3(0.0); vec2 uv = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1.0, 1.0)));
  for (int k = 0; k < 3; k++){
    float s = k == 0 ? 26.0 : k == 1 ? 52.0 : 96.0; vec2 g = uv * s; g.x *= max(0.25, cos(uv.y)); vec2 id = floor(g), f = fract(g) - 0.5;
    float r = h21(id + float(k) * 17.0); vec2 off = (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.7; float q = length(f - off) / s;
    float b = pow(fract(r * 91.7), 7.0) * 1.3 + 0.045; float tw = 0.75 + 0.25 * sin(uTime * (1.0 + r * 3.0) + r * 60.0);
    if (r > (k == 0 ? 0.72 : k == 1 ? 0.62 : 0.55)) c += mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.86, 0.7), fract(r * 13.0)) * b * tw * smoothstep(k == 0 ? 0.0030 : 0.0019, 0.0002, q) * (k == 0 ? 3.0 : 1.9);
  }
  return c; }
void main(){
  vec3 d = normalize(vD); vec3 c = skyBase(d); float up = max(d.y, 0.0);
  if (uStars > 0.01){
    vec3 ax = normalize(vec3(0.60, 1.0, 0.40)), t1 = normalize(cross(ax, vec3(0.0, 0.0, 1.0))), t2 = cross(ax, t1); float b = dot(d, ax), th = atan(dot(d, t1), dot(d, t2)); vec2 mv = vec2(th * 0.63662, b * 1.35); // dọc theo dải, ngang dải
    float w = texture(tN2, mv + 0.11).r - 0.5; mv += vec2(w * 0.10, (texture(tN2, mv * 2.0 + 0.6).g - 0.5) * 0.14); float bb = b + w * 0.17;
    float n = texture(tN2, mv).r, n2 = texture(tN2, mv * 2.0 + 0.3).g, n3 = texture(tN2, mv * 5.0).r; float band = exp(-bb * bb * 13.0), core = exp(-bb * bb * 62.0);
    float dust = smoothstep(0.44, 0.74, n2 * 0.55 + n * 0.5) * exp(-pow(bb + 0.02, 2.0) * 85.0);
    vec3 mw = (vec3(0.13, 0.20, 0.52) * band * (0.35 + 0.9 * n) + mix(vec3(0.46, 0.50, 0.86), vec3(0.95, 0.66, 0.62), n) * core * (0.22 + 1.7 * n * n3)) * (1.0 - 0.84 * dust);
    c += mw * uMilky * smoothstep(-0.02, 0.30, d.y) * 0.50;
    c += stars(d) * uStars * smoothstep(0.02, 0.28, d.y) * (0.7 + 1.3 * band);
  }
  float mu = dot(d, uSunDir); vec3 disc = vec3(0.0);
  if (uDisc.y > 1.5){                                                    // trăng
    vec3 r = normalize(cross(uSunDir, vec3(0.0, 1.0, 0.0))), u = cross(r, uSunDir); vec2 p = vec2(dot(d, r), dot(d, u)) / sqrt(1.0 - uDisc.x * uDisc.x);
    float rr = length(p); float e = smoothstep(1.0, 0.965, rr);
    float cr = texture(tN2, p * 0.16 + 0.31).r * 0.65 + texture(tN2, p * 0.42 + 0.1).b * 0.35;
    float lim = sqrt(max(0.0, 1.0 - rr * rr)); disc = uDiscCol * e * mix(0.46, 1.0, smoothstep(0.30, 0.68, cr)) * (0.62 + 0.38 * lim);
    c = mix(c, disc, e * step(0.0, mu));
    c += uDiscCol * 0.055 * exp(-max(rr - 1.0, 0.0) * 1.7) * step(0.0, mu) * (1.0 - e);
  } else if (uDisc.y > 0.5) { disc = uDiscCol * smoothstep(uDisc.x, uDisc.x + 0.00022, mu); c += disc; }
  if (d.y > 0.004){                                                      // mây ti
    vec2 q = d.xz / (d.y + 0.11); q.y -= uTravel * 0.0006; q += vec2(uTime * 0.0012, 0.0);
    float a = texture(tN2, q * vec2(0.055, 0.12)).r, b = texture(tN2, q * vec2(0.16, 0.30) + a * 0.12).g, e = texture(tN2, q * vec2(0.50, 0.9) + 0.4).r;
    float k = smoothstep(0.52, 0.98, a * 0.72 + b * 0.34 + e * 0.13); k *= smoothstep(0.0, 0.16, d.y) * uCirrus;
    float lit = 0.55 + 1.0 * pow(max(mu, 0.0), 5.0); c = mix(c, uCirrusCol * lit + c * 0.25, k * 0.72);
  }
  float az = atan(d.x, -d.z);                                            // ba lớp núi xa
  for (int i = 0; i < 3; i++){
    float fi = float(i); float s = 1.7 + fi * 1.1; float n = texture(tN2, vec2(az * s * 0.19 + fi * 0.37 + uTravel * 0.000004 * (fi + 1.0), 0.21 + fi * 0.2)).g;
    float n2 = texture(tN2, vec2(az * s * 0.9 + fi * 0.7, 0.6)).r; float hh = 0.012 + (n * n * 0.115 + n2 * 0.016) * (1.0 - fi * 0.24);
    float e = smoothstep(hh, hh - 0.0022, d.y); vec3 mc = mix(fogColor(d), uAmbTop * 0.30 + uSkyTop * 0.16, 0.20 + fi * 0.15);
    c = mix(c, mix(fogColor(d), mc, smoothstep(-0.02, 0.09, d.y)), e * 0.86);
  }
  c += vec3(0.55, 0.68, 0.9) * uFlash * (0.25 + 0.35 * texture(tN2, d.xz * 0.6).r);
  o = vec4(c, 1.0);
}` });
  const s = new T.Mesh(g, m); s.frustumCulled = false; s.renderOrder = 1e6;
  s.onBeforeRender = (r, sc, cam) => { m.uniforms.uInv.value.copy(cam.projectionMatrix).multiply(new T.Matrix4().copy(cam.matrixWorldInverse).setPosition(0, 0, 0)).invert(); };
  return s;
}
