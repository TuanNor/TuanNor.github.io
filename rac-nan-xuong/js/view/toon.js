// Vật liệu hoạt hình dùng chung: 3 nấc sáng, viền sáng mép, viền mực đen, và chế độ X-quang (G.uX).
import * as THREE from '../../vendor/three.module.min.js';
export { THREE };

/** Uniform chung cho mọi vật liệu. uX: 0 = bình thường, 1 = X-quang.
 *  uAm: 1 = khung hình âm bản (phim trắng, xương đen) ở tiếng RẮC cuối.
 *  uL: ô kính X-quang trên màn hình (tâm x, tâm y, bán kính, độ mềm mép; tính bằng điểm ảnh thật). Bán kính rất lớn = phủ cả màn hình. */
export const G = { uX: { value: 0 }, uAm: { value: 0 }, uTime: { value: 0 }, uL: { value: new THREE.Vector4(0, 0, 1e6, 1) } };
const V4 = n => ({ value: Array.from({ length: n }, () => new THREE.Vector4()) });
/** Sóng lõm trên da khi trúng đạn. Chỉ vật liệu nào bật userData.rung mới gợn (trung.js bật cho thân quái).
 *  uLo[i] = chỗ chạm (x, y, z) và tuổi giây · uLm[i] = độ mạnh, độ vàng 0..1, lan xa mấy mét, 1 = đang ghì súng (gợn liên tục) · uNo = tâm và bán kính vết nóng, uNk = độ vàng, độ rõ, hạt giống, bán kính cục u (viền sẫm quanh cục cho nó không chìm vào vết nóng). */
export const LOM = { uLo: V4(6), uLm: V4(6), uNo: V4(3), uNk: V4(3) };
const LOM_VS = 'uniform float uRu; uniform vec4 uLo[6]; uniform vec4 uLm[6]; varying vec3 vRw;\n';
const LOM_DINH = `vec4 rw = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  rw = instanceMatrix * rw;
  #endif
  vRw = (modelMatrix * rw).xyz;
  #include <project_vertex>
  if (uRu > 0.5) { float lo = 0.0; for (int i = 0; i < 6; i++) { if (uLm[i].x < 0.001) continue; float r = distance(vRw, uLo[i].xyz) / 0.62, t = uLo[i].w; lo += uLm[i].x * exp(-r * r) * (uLm[i].w > 0.5 ? 0.75 + 0.25 * sin(t * 42.0) : exp(-t * 9.0) * cos(t * 26.0)); } mvPosition.xyz -= normalize(transformedNormal) * clamp(lo, -0.2, 1.4) * 0.17; gl_Position = projectionMatrix * mvPosition; }`;
const LOM_FS = 'uniform float uRu; uniform vec4 uLo[6]; uniform vec4 uLm[6]; uniform vec4 uNo[3]; uniform vec4 uNk[3]; varying vec3 vRw; float lomS = 0.0, lomV = 0.0, lomT = 0.0, lomC = 0.0;\n';
const LOM_DA = `#include <normal_fragment_maps>
  if (uRu > 0.5) {
    for (int i = 0; i < 3; i++) { if (uNk[i].y < 0.01) continue; vec3 q = vRw - uNo[i].xyz; float d = length(q) / uNo[i].w, s = 0.06 * sin(atan(q.z, q.x) * 5.0 + uNk[i].z * 6.0) + 0.04 * sin(atan(q.z, q.x) * 9.0 - uNk[i].z * 9.0);
      float a = (0.5 * smoothstep(1.0, 0.94, d + s) + 0.5 * smoothstep(0.76, 0.70, d + s)) * uNk[i].y, v = uNk[i].x, co = uNk[i].w, h = length(q.xz); if (co > 0.0 && q.y > -0.1) lomC = max(lomC, uNk[i].y * (0.45 * smoothstep(co * 1.62, co * 1.54, h) + 0.55 * smoothstep(co * 1.3, co * 1.22, h))); vec3 c = mix(vec3(1.0, 0.035, 0.06), vec3(1.0, 0.48, 0.012), v); diffuseColor.rgb = mix(diffuseColor.rgb, c, a * (0.42 + 0.30 * v)); lomS += smoothstep(0.045, 0.01, abs(d + s - 0.955)) * uNk[i].y * (0.10 + 0.22 * v); lomV = max(lomV, v * a); }
    vec3 g = vec3(0.0);
    for (int i = 0; i < 6; i++) { float m = uLm[i].x; if (m < 0.001) continue; vec3 q = vRw - uLo[i].xyz; float r = length(q) + 1e-4, t = uLo[i].w, dh, n;
      if (uLm[i].w > 0.5) { float e = exp(-r / uLm[i].z) * m, f = 6.28318 * (r / 0.52 - t * 5.7); dh = cos(f) * e * 1.15; n = smoothstep(0.45, 0.75, sin(f)) * e; lomT += smoothstep(0.25, 0.6, -sin(f)) * e; }
      else { float R = 0.18 + uLm[i].z * (1.0 - exp(-t * 6.5)), u = (r - R) / 0.21, w = m * exp(-t * 4.2), e = exp(-u * u) * w; dh = -u * e * 1.9; n = smoothstep(0.13, 0.08, abs(r - R)) * w; lomT += smoothstep(0.13, 0.08, abs(r - R + 0.24)) * w; }
      g += (viewMatrix * vec4(q / r, 0.0)).xyz * dh; lomS += n * 0.62; lomV = max(lomV, uLm[i].y * min(1.0, n * 2.0)); }
    normal = normalize(normal - (g - normal * dot(g, normal)));
  }`;
/** Đoạn GLSL cho mọi shader có X-quang: xk() trả về 0..1, chỉ khác 0 ở trong ô kính. Nhớ thêm uniforms uX: G.uX, uL: G.uL. */
export const XK = `uniform float uX; uniform vec4 uL;
float xk(){ return uX < 0.002 ? 0.0 : uX * (1.0 - smoothstep(uL.z - uL.w, uL.z, distance(gl_FragCoord.xy, uL.xy))); }
`;
// Cảnh vật dưới phim X-quang: gần như đen, chỉ còn khối mờ; nét viền sáng hơn để thành bản vẽ nét mảnh.
const XTOI = 'vec3(0.004, 0.016, 0.022) + vec3(0.02, 0.09, 0.12) * xl';
export const MAU = { dau: 0xff3355, chin: 0xffc21a, khoi: 0x2fe0a5, xsang: 0xc9f6ff, xnen: 0x04141c, muc: 0x1a1420 };

const ramp = new THREE.DataTexture(new Uint8Array([96, 168, 236, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;

const XFRAG = `
  outgoingLight *= mix(vec3(1.0), mix(vec3(0.62, 0.26, 0.30), vec3(0.88, 0.50, 0.14), lomV), min(lomT, 1.0) * 0.72);
  outgoingLight *= mix(vec3(1.0), vec3(0.42, 0.20, 0.24), lomC);
  outgoingLight += mix(vec3(1.0, 0.93, 0.90), vec3(1.0, 0.62, 0.08), lomV) * min(lomS, 1.1) * 0.55;
  float rimK = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
  outgoingLight += uRim * rimK;
  float xl = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
  outgoingLight = mix(outgoingLight, ${XTOI}, xk());
  #include <opaque_fragment>`;

/** Vật liệu hoạt hình. o: {color, map, vertexColors, rim (hex), side, emissive, transparent, opacity} */
export function toon(o = {}) {
  const { rim = 0x33323a, extra, ...rest } = o;
  const m = new THREE.MeshToonMaterial({ gradientMap: ramp, ...rest });
  const uRim = { value: new THREE.Color(rim) }, uRu = { value: 0 };
  m.onBeforeCompile = s => {
    s.uniforms.uX = G.uX; s.uniforms.uL = G.uL; s.uniforms.uRim = uRim; s.uniforms.uRu = uRu; Object.assign(s.uniforms, LOM);
    s.vertexShader = LOM_VS + s.vertexShader.replace('#include <project_vertex>', LOM_DINH);
    s.fragmentShader = XK + LOM_FS + 'uniform vec3 uRim;\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', LOM_DA).replace('#include <opaque_fragment>', XFRAG);
    extra?.(s);
  };
  m.customProgramCacheKey = () => 'toon' + (extra ? extra.key || extra.toString() : '');
  m.userData.rim = uRim; m.userData.rung = uRu;
  return m;
}
/** Kéo vật lại gần máy quay mấy mét: chỗ trên màn hình giữ nguyên, chỉ đổi cái nào che cái nào. */
const KEO = k => (k ? `mvPosition.xyz *= 1.0 - ${k.toFixed(2)} / max(1.0, -mvPosition.z); gl_Position = projectionMatrix * mvPosition;` : '');
/** Màu phẳng không ăn ánh sáng, vẫn chuyển được sang X-quang. keo: xem KEO. */
export function flat(o = {}) {
  const { keo = 0, ...rest } = o, m = new THREE.MeshBasicMaterial(rest);
  m.onBeforeCompile = s => {
    if (keo) s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + KEO(keo));
    s.uniforms.uX = G.uX; s.uniforms.uL = G.uL;
    s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', `float xl = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
      outgoingLight = mix(outgoingLight, ${XTOI}, xk());\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'flat' + keo;
  return m;
}
/** Viền mực: vẽ mặt sau, đẩy ra theo pháp tuyến trong không gian camera nên dày đều dù vật bị co giãn. */
const OUT = new Map();
export function outlineMat(thick = 0.07, color = MAU.muc, keo = 0) {
  const key = thick + '_' + color + '_' + keo; if (OUT.has(key)) return OUT.get(key);
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide }); const uT = { value: thick };
  m.onBeforeCompile = s => {
    s.uniforms.uT = uT; s.uniforms.uX = G.uX; s.uniforms.uL = G.uL;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vec3 nn = normal; vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition; mat3 im = mat3(instanceMatrix);
        nn = im * (nn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
      #endif
      mvPosition = modelViewMatrix * mvPosition; mvPosition.xyz += normalize(normalMatrix * nn) * uT; gl_Position = projectionMatrix * mvPosition; ${KEO(keo)}`);
    s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.05, 0.3, 0.4), xk());\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'vien' + keo;
  OUT.set(key, m); return m;
}
/** Pháp tuyến mượt (gộp đỉnh trùng) để viền không hở ở cạnh cứng. */
export function smoothNormals(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone(); const p = g.attributes.position; g.computeVertexNormals(); const n = g.attributes.normal, map = new Map();
  const key = i => Math.round(p.getX(i) * 500) + ',' + Math.round(p.getY(i) * 500) + ',' + Math.round(p.getZ(i) * 500);
  for (let i = 0; i < p.count; i++) { const k = key(i), v = map.get(k) || map.set(k, new THREE.Vector3()).get(k); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); }
  for (let i = 0; i < p.count; i++) { const v = map.get(key(i)); const L = v.length() || 1; n.setXYZ(i, v.x / L, v.y / L, v.z / L); }
  return g;
}
/** Tạo khối hoạt hình có viền: mesh(geo, {color...}, viền). Trả về Mesh, viền là con của nó. */
export function mesh(geo, o = {}, thick = 0.07) {
  const m = new THREE.Mesh(geo, o.isMaterial ? o : toon(o));
  if (thick > 0) { const e = new THREE.Mesh(smoothNormals(geo), outlineMat(thick)); e.userData.vien = true; m.add(e); }
  return m;
}
/** Hộp bo góc nhẹ (dùng nhiều cho đồ vật). */
export function roundBox(w, h, d, r = 0.12, seg = 2) {
  const g = new THREE.BoxGeometry(w, h, d, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1), p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3(); r = Math.min(r, w / 2, h / 2, d / 2);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); c.set(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z)));
    v.sub(c); const L = v.length(); if (L > 1e-6) v.multiplyScalar(r / L); p.setXYZ(i, c.x + v.x, c.y + v.y, c.z + v.z);
  }
  g.computeVertexNormals(); return g;
}
/** Texture vẽ bằng canvas: canvasTex(w,h,(ctx,w,h)=>...) */
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** Vật lạ trong bụng: bình thường vô hình, chỉ sáng rực trong phim X-quang (như đồ kim loại trên phim chụp thật).
 *  o: {mau, k (độ đậm 0..1), map (canvasTex, chỗ trong suốt thì bỏ)}. Đặt mesh.renderOrder = 7. Dùng được với InstancedMesh. */
export function xVat(o = {}) {
  const { mau = 0xf4fdff, k = 1, map = null } = o;
  return new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, defines: map ? { COANH: 1 } : {}, uniforms: { uX: G.uX, uL: G.uL, uAm: G.uAm, uC: { value: new THREE.Color().setHex(mau, THREE.LinearSRGBColorSpace) }, uK: { value: k }, uM: { value: map } },
    vertexShader: `varying vec3 vN; varying vec3 vP; varying vec2 vU; uniform float uX; void main(){ vec4 p = vec4(position, 1.0); vec3 n = normal; vU = uv;
      #ifdef USE_INSTANCING
      p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
      #endif
      vec4 mv = modelViewMatrix * p; vP = mv.xyz; vN = normalize(normalMatrix * n); gl_Position = uX < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; }`,
    fragmentShader: XK + `varying vec3 vN; varying vec3 vP; varying vec2 vU; uniform vec3 uC; uniform float uK, uAm; uniform sampler2D uM; void main(){
      float f = 1.0 - abs(dot(normalize(vN), normalize(vP))); vec3 c = uC * (0.72 + 0.4 * f); float a = xk() * uK;
      #ifdef COANH
      vec4 m = texture2D(uM, vU); c = uC; a *= m.a;
      #endif
      if (a < 0.01) discard; gl_FragColor = vec4(mix(c, vec3(0.02, 0.05, 0.07), uAm), a); }` });
}
