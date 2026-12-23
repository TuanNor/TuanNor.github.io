// Các đoạn GLSL dùng chung: trời, sương xa, nhiễu, ánh sáng.
export const ENV_GLSL = /* glsl */`
uniform vec3 uSunDir, uSunCol, uSunGlow, uSkyTop, uSkyMid, uSkyHor, uSkyLow, uAmbTop, uAmbBot;
uniform vec4 uFog;        // x: mật độ xa, y: mũ, z: sương sát mây, w: độ sáng sương
uniform vec4 uGlowP[3];   // xyz vị trí, w bán kính (đèn, sét, sinh vật)
uniform vec3 uGlowC[3];
uniform float uTime, uTravel;
vec3 skyBase(vec3 d){
  float h = d.y;
  vec3 c = mix(uSkyHor, uSkyMid, smoothstep(0.0, 0.26, h));
  c = mix(c, uSkyTop, smoothstep(0.14, 0.86, h));
  c = mix(c, uSkyLow, smoothstep(0.01, -0.22, h));
  float s = max(dot(d, uSunDir), 0.0);
  float hug = exp(-abs(h) * 5.0);
  c += uSunGlow * (0.42 * pow(s, 2.5) * hug + 0.30 * pow(s, 9.0) + 0.45 * pow(s, 60.0));
  return c;
}
vec3 fogColor(vec3 d){ return skyBase(normalize(vec3(d.x, max(d.y, 0.0) * 0.6 + 0.015, d.z))) * uFog.w; }
float fogAmount(float dist){ return 1.0 - exp(-pow(dist * uFog.x, uFog.y)); }
vec3 glowLight(vec3 p, vec3 n){
  vec3 c = vec3(0.0);
  for (int i = 0; i < 3; i++){
    vec3 l = uGlowP[i].xyz - p; float d2 = dot(l, l); float r = uGlowP[i].w;
    float a = max(0.0, 1.0 - d2 / (r * r)); a *= a;
    c += uGlowC[i] * a / (1.0 + d2 * 0.35) * (0.35 + 0.65 * max(dot(normalize(l), n), 0.0));
  }
  return c;
}
`;

export const FSQ_VERT = /* glsl */`
in vec3 position; out vec2 vUv;
void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// Mật độ biển mây: mặt trên là gò mây lớn, gặm bằng nhiễu Worley 3D cho ra khối bông.
export const CLOUD_GLSL = /* glsl */`
uniform sampler3D tN3; uniform sampler2D tN2; uniform sampler2D tWake;
uniform vec4 uCloud;   // x: độ cao nền, y: biên gò lớn, z: độ gặm, w: mật độ
uniform vec4 uCloud2;  // x: núi mây xa, y: độ sáng, z: tốc độ cuộn, w: dẹt
const vec4 WAKE = vec4(-48.0, -80.0, 96.0, 96.0); // vùng tương tác: x0,z0,w,h
float cloudTop(vec3 p){
  vec2 q = vec2(p.x, p.z - uTravel);
  float a = texture(tN2, q / 384.0 + 0.13).r;
  vec4 m = texture(tN2, q / 96.0 + vec2(uTime * 0.0006, 0.0));
  float b = texture(tN2, q / 48.0 + 0.37).b;
  float top = uCloud.x + ((a - 0.5) * 1.5 + (m.r - 0.5) * 0.9 + (m.b - 0.45) * 0.55 + (b - 0.45) * 0.28) * uCloud.y;
  float far = length(p.xz);
  float tower = texture(tN2, q / 768.0 + vec2(0.61, 0.27)).r;
  tower = smoothstep(0.50, 0.92, tower);
  top += tower * tower * smoothstep(120.0, 300.0, far) * uCloud2.x;
  float nb = smoothstep(26.0, 7.0, length((p.xz - vec2(0.0, 2.0)) * vec2(1.0, 0.8))); top = mix(top, uCloud.x - 0.55 + (top - uCloud.x) * 0.22, nb);  // hạ mây quanh thuyền cho thoáng tầm nhìn
  vec2 w = (p.xz - WAKE.xy) / WAKE.zw;
  if (w.x > 0.0 && w.x < 1.0 && w.y > 0.0 && w.y < 1.0){
    vec4 k = texture(tWake, w); top += (k.g - k.r) * 5.0;
  }
  return top;
}
float cloudDetail(vec3 p, float lod){
  vec3 q = vec3(p.x, p.y * uCloud2.w, p.z - uTravel);
  float t = uTime * uCloud2.z;
  float a = textureLod(tN3, q / 48.0 + vec3(0.0, -t * 0.012, t * 0.004), lod).r;
  float b = textureLod(tN3, q / 24.0 + vec3(t * 0.006, -t * 0.03, 0.0), lod).g;
  float c = textureLod(tN3, q / 8.0 + vec3(0.0, -t * 0.09, t * 0.02), lod).g;
#ifdef FINE
  float f = lod < 1.5 ? mix(textureLod(tN3, q / 3.1 + vec3(t * 0.05, -t * 0.12, 0.0), lod + 0.5).g, 0.5, lod / 1.5) : 0.5;
  return a * 0.40 + b * 0.36 + c * 0.16 + f * 0.09 - 0.005;
#else
  return a * 0.41 + b * 0.38 + c * 0.17 + 0.02;
#endif
}
`;
