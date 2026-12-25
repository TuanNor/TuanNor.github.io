// Đồ nghề thêm của họa sĩ Studio Xanh, dựng trên roi.js: chân hai đoạn, bảng hiệu gộp, màn mưa, biểu cảm chung. (Studio Xanh - họa sĩ giữ)
import { THREE, G, XK, MAU, flat, canvasTex } from './toon.js';
import { truc } from './roi.js';
import { damp, sat, clamp } from '../core/math.js';

const V = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export const CAM = Math.PI / 2;                                        // hướng nhìn về máy quay trên mặt sàn (+z)

/** Đặt hai xương (đùi, cẳng) nối hông H tới bàn chân F, gối gập về phía (ox, oy, oz). Trả về điểm gối. */
export function chanHaiDoan(dui, cang, H, F, l1, l2, ox, oy, oz, K = V.clone()) {
  let dx = F.x - H.x, dy = F.y - H.y, dz = F.z - H.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-3; const m = (l1 + l2) * 0.995, e = Math.min(d, m); dx /= d; dy /= d; dz /= d;
  const a = clamp((l1 * l1 - l2 * l2 + e * e) / (2 * e), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), q = ox * dx + oy * dy + oz * dz; ox -= dx * q; oy -= dy * q; oz -= dz * q; const l = Math.sqrt(ox * ox + oy * oy + oz * oz) || 1;
  K.set(H.x + dx * a + ox / l * h, H.y + dy * a + oy / l * h, H.z + dz * a + oz / l * h);
  dui.position.copy(H); truc(dui, V.copy(K).sub(H), UP); cang.position.copy(K); truc(cang, V.copy(F).sub(K), UP); cang.scale.x = Math.max(1, V.length() / l2); return K;
}

/** Tiến dần mọi trường của P về T (T thiếu trường nào thì về mốc P0). */
export function theo(P, P0, T, k, dt) { for (const x in P0) P[x] = damp(P[x], T[x] ?? P0[x], k, dt); return P; }

/** Nhiều bảng hiệu chung một texture và một lệnh vẽ. ds: [{chu, w, h, x, y, z, ry, rx, nen, mau, vien, font, doc, ve(g, W, H)}] (mét). */
export function bangHieu(cha, ds, { rong = 1024, cao = 1024, ppm = 90 } = {}) {
  let x = 4, y = 4, hang = 0; const o = [];
  for (const b of ds) { const W = Math.min(rong - 8, Math.round(b.w * ppm)), H = Math.round(b.h * ppm); if (x + W + 4 > rong) { x = 4; y += hang + 6; hang = 0; } o.push([x, y, W, H]); x += W + 6; hang = Math.max(hang, H); }
  const ve = g => ds.forEach((b, i) => {
    const [X, Y, W, H] = o[i]; g.save(); g.translate(X, Y); g.beginPath(); g.rect(-2, -2, W + 4, H + 4); g.clip(); if (b.nen) { g.fillStyle = b.nen; g.fillRect(-2, -2, W + 4, H + 4); } if (b.vien) { g.strokeStyle = b.vien; g.lineWidth = H * 0.05 + 3; g.strokeRect(g.lineWidth, g.lineWidth, W - g.lineWidth * 2, H - g.lineWidth * 2); }
    if (b.ve) b.ve(g, W, H); if (b.chu) {
      g.fillStyle = b.mau || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const dong = b.doc ? [...b.chu] : b.chu.split('|'), n = dong.length; let s = (H / n) * (b.doc ? 0.86 : 0.7); const F = k => `700 ${k}px "${b.font || 'Baloo 2'}", sans-serif`; g.font = F(s); const L = Math.max(...dong.map(t => g.measureText(t).width)); if (L > W * 0.88) s *= W * 0.88 / L; g.font = F(s); dong.forEach((t, k) => g.fillText(t, W / 2, H * (k + 0.5) / n + s * 0.06));
    } g.restore();
  });
  const tex = canvasTex(rong, cao, ve); document.fonts.load('700 40px "Baloo 2"', 'Ạ').then(() => { const g = tex.image.getContext('2d'); g.clearRect(0, 0, rong, cao); ve(g); tex.needsUpdate = true; }).catch(() => {});
  const P = [], U = [], I = [], M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1);
  ds.forEach((b, i) => { const [X, Y, W, H] = o[i], n = P.length / 3; M.compose(new THREE.Vector3(b.x, b.y, b.z), Q.setFromEuler(E.set(b.rx || 0, b.ry || 0, b.rz || 0, 'YXZ')), S); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { V.set((u - 0.5) * b.w, (v - 0.5) * b.h, 0).applyMatrix4(M); P.push(V.x, V.y, V.z); U.push((X + u * W) / rong, 1 - (Y + (1 - v) * H) / cao); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new THREE.Mesh(g, flat({ map: tex, alphaTest: 0.4 })); cha.add(m); return m;
}

/** Màn mưa quanh máy quay: n vệt, một lệnh vẽ. Đặt .k (0..1) để mưa tạnh dần. */
export function manMua(cha, n = 420, mau = 0xbfc8ff) {
  const g = new THREE.InstancedBufferGeometry(), r = Math.random; g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n * 4 }, r)), 4)); g.instanceCount = n;
  const u = { uX: G.uX, uL: G.uL, uTime: G.uTime, uK: { value: 1 }, uC: { value: new THREE.Color(mau) }, uP: { value: new THREE.Vector3() } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `attribute vec4 a; uniform float uTime, uK; uniform vec3 uP; varying float vA; void main(){ float y = mod(a.y * 17.0 - uTime * (19.0 + a.w * 8.0), 17.0), L = 0.75 + a.w * 0.6; vec3 p = vec3((a.x - 0.5) * 46.0 + uP.x, y, (a.z - 0.5) * 42.0 + uP.z); p.x += y * 0.16;
      vec4 mv = viewMatrix * vec4(p + vec3(0.16, 1.0, 0.0) * position.y * L, 1.0); mv.x += position.x * 0.017; vA = step(a.w, uK) * (0.12 + 0.3 * position.y) * smoothstep(0.0, 1.0, y); gl_Position = projectionMatrix * mv; }`, fragmentShader: XK + 'varying float vA; uniform vec3 uC; void main(){ gl_FragColor = vec4(uC, vA * (1.0 - xk())); }' }));
  m.frustumCulled = false; m.renderOrder = 3; cha.add(m); return { m, u, set k(v) { u.uK.value = sat(v); }, dat(x, z) { u.uP.value.set(x, 0, z); } };
}

/** Sáu nét mặt gốc cho KhuonMat, từng con tự thêm bớt. met = pha 3: thôi gồng, mệt và buồn. */
export const NET = {
  dau: { ny: 0.8, mo: 0.82, xeo: -0.55, may: -0.75, mayY: 0.35, con: 0.82, mom: 0.32, cong: -0.55, rang: 1, run: 0.8 },
  gian: { ny: 0.75, mo: 0.72, xeo: 0.85, may: 0.95, mayY: -0.35, con: 0.72, mom: 0.42, cong: -0.35, rang: 1, run: 0.35 },
  lim: { mo: 0.16, moP: 0.3, xeo: -0.95, may: -0.5, mayY: 0.8, ny: 1.5, con: 0.85, mom: 0.75, cong: 0.55, luoi: 1, ma: 1 },
  phe: { ny: -0.9, mo: 0.03, kin: 1, may: -0.2, mayY: 0.7, mom: 0.65, cong: 0.95, ma: 1 },
  met: { ny: 0.45, mo: 0.5, xeo: -0.85, may: -0.8, mayY: 0.1, con: 1.05, cong: -0.32, run: 0.2 },
  hien: { ny: 0.8, mo: 0.74, xeo: -0.12, may: -0.25, mayY: 0.3, con: 1.12, cong: 0.6, ma: 0.35 },
};
// Nét nào cũng phải đủ trường: thiếu một trường mà đem nhân chia là ra NaN, mất luôn cái miệng.
for (const k in NET) NET[k] = { kin: 0, xeo: 0, may: 0, mayY: 0, nx: 0, ny: 0, con: 1, mom: 0, cong: 0, rang: 0, run: 0, lech: 0, luoi: 0, ma: 0, moT: 0, moP: 0, ...NET[k] };
/** Nét mặt theo trạng thái trùm. gian: đang ra đòn nặng; do: 0..1 đã đỡ đau bao nhiêu. */
export function netMat(b, gian, dd = 0) {
  if (b.stunT > 0 || b.mood === 'lim') return NET.lim; if (b.mood === 'phe') return NET.phe; if (gian || b.mood === 'gian') return NET.gian; if (b.finale) return NET.met;
  if (b.mood === 'hien') return NET.hien; const o = { ...NET.dau }; for (const k of ['mo', 'xeo', 'may', 'mayY', 'con', 'mom', 'cong', 'rang', 'run']) o[k] = NET.dau[k] + ((NET.hien[k] ?? 0) - NET.dau[k]) * dd * 0.75; return o;
}
/** Phần cột sống đã khỏi, 0..1 (pha 3 tính theo khớp chín). */
export const doDau = b => { let n = 0; for (const q of b.sk.treat) if (q.st === 3 || (b.finale && q.st === 2)) n++; return n / b.sk.treat.length; };

/** Co con ngươi theo bề ngang thôi (co cả chiều sâu thì nó chìm vào tròng trắng). Gọi ngay sau KhuonMat.update. */
export function conNguoi(mt) { const c = mt.p.con; for (const m of mt.mat) mt.R.k[m.ten + '_con'].scale.set(1, c, c); }

/** Đổi trời từ từ: dich = {bg, nang (màu nắng), kn (độ nắng), troi, dat (màu hắt trên, dưới), kt (độ hắt), pos (chỗ mặt trời, tùy chọn)}. Gọi mỗi khung. */
export function doiTroi(stage, dich, dt, k = 1.6) {
  const e = 1 - Math.exp(-k * dt), L = (a, h) => a.lerp(CT.set(h), e), D = (a, b) => a + (b - a) * e;
  L(stage.bg, dich.bg); stage.scene.fog.color.copy(stage.bg); L(stage.sun.color, dich.nang); L(stage.hemi.color, dich.troi); L(stage.hemi.groundColor, dich.dat); stage.sun.intensity = D(stage.sun.intensity, dich.kn); stage.hemi.intensity = D(stage.hemi.intensity, dich.kt); if (dich.pos) stage.sun.position.lerp(V.set(...dich.pos), e);
}
const CT = new THREE.Color();

/** GLSL: nhiễu mượt và vết nứt đất (nut() nhỏ = nằm ngay trên đường nứt). */
export const VETNUT = `float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float nhieu(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }
float nut(vec2 p){ vec2 o = floor(p), f = fract(p); float a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), r = g + vec2(hs(o + g), hs(o + g + 17.3)) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
`;

/** Cho con rối ăn màu khớp như da ống (đỏ đau, vàng chín, xanh khỏi, trắng khi trúng). Trả về mảng: 4 số cho mỗi xương; dat(ten, J, k) ghi vào. Gọi ngay sau R.xong(). */
export function mauKhop(R) {
  const n = R.b.length, a = new Float32Array(n * 4), u = { value: a }, cu = R.mat.onBeforeCompile; R.mat.customProgramCacheKey = () => 'roimau' + n;
  R.mat.onBeforeCompile = s => {
    cu(s); s.uniforms.uTT = u; s.uniforms.uTime = G.uTime; s.vertexShader = `uniform vec4 uTT[${n}]; varying vec4 vTT; varying float vTren;\n` + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvTT = uTT[int(skinIndex.x + 0.5)]; vTren = normalize(objectNormal).y;');
    s.fragmentShader = 'varying vec4 vTT; varying float vTren; uniform float uTime;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat tpK = smoothstep(-0.35, 0.8, vTren); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.13, 0.2), clamp(vTT.x, 0.0, 1.0) * tpK * 0.6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), clamp(vTT.w, 0.0, 1.0));').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.62, 0.05) * vTT.y * tpK * (0.42 + 0.22 * sin(uTime * 9.0)) + vec3(0.35, 1.0, 0.75) * vTT.z * 0.9;');
  };
  return { a, dat(ten, J, k = 1) { const i = R.k[ten].userData.i * 4; a[i] = J.red * k; a[i + 1] = J.gold * k; a[i + 2] = J.mint * k; } };
}

const VT = new Map();
/** Viền mực mỏng dần theo cỡ mảnh: mảnh nào thu về 0 thì viền cũng mất, không để lại chấm đen. Gọi ngay sau R.xong(). */
export function vienTan(R, day) {
  if (!VT.has(day)) {
    const m = new THREE.MeshBasicMaterial({ color: MAU.muc, side: THREE.BackSide }), uT = { value: day }; VT.set(day, m); m.customProgramCacheKey = () => 'vientan';
    m.onBeforeCompile = s => { s.uniforms.uT = uT; s.uniforms.uX = G.uX; s.uniforms.uL = G.uL; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <project_vertex>', 'float dN = length(objectNormal); vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalMatrix * (objectNormal / max(dN, 1e-6)) * uT * smoothstep(0.02, 0.3, dN); gl_Position = projectionMatrix * mvPosition;'); s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.05, 0.3, 0.4), xk());\n#include <opaque_fragment>'); };
  }
  R.o.material = VT.get(day); return R;
}

/** Khớp đã khỏi (hay đang bị giáp che) thì cục u thu về 0 nhưng viền của nó còn sót một chấm đen: dời hẳn xuống dưới sàn. Gọi một lần trong build(). */
export function anCham(view) {
  const cu = view.updateKnots, n = view.b.sk.treat.length; view.updateKnots = function () { cu.call(this); const a = this.kU.instanceMatrix.array; for (let q = 0; q < n; q++) if (a[q * 16] ** 2 + a[q * 16 + 2] ** 2 < 1e-6) a[q * 16 + 13] = -99; };
}

/** Khung máy quay riêng cho màn ngang và màn dọc (cùng dạng mood.cam). Trả về hàm gọi mỗi khung; chỉ đặt lại khi xoay máy. */
export function khungHinh(stage, ngang, doc) { let cu = null; return () => { const d = stage.w / stage.h < 0.85; if (d === cu) return; cu = d; stage.mq?.datCam(d ? doc : ngang); stage.resize(stage.w, stage.h); }; }

/** Nhờ máy quay tự gom khung nhìn chừa chỗ cho một vật nữa. noi() trả về {x, y, z, r, k 0..1} hoặc null. Trả về hàm gỡ ra, gọi trong dispose(). */
export function giuTrongKhung(stage, noi) { const mq = stage.mq; if (!mq?.giuMat || !mq.gop) return () => {}; const goc = mq.giuMat; mq.giuMat = function (...a) { goc.apply(this, a); const q = noi(); if (q) this.gop(q.x, q.y, q.z, q.r, q.k); }; return () => { delete mq.giuMat; }; }
