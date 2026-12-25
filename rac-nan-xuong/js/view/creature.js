// Dựng hình quái từ bộ xương của phần luật: da ống mềm (rung như thạch), cục căng, khớp chín, vòng đếm giờ, dây vàng nối chuỗi, chân bước.
// Ngoại hình riêng từng con nằm ở js/view/creatures/b*.js; xương X-quang nằm ở js/view/xuong.js. (Studio Xanh - kỹ sư giữ)
//
// Họa sĩ đang đọc các tên sau, đừng đổi: view.{grp, fx, b, look, top(n), khoa} · view.j[i].{w, red, gold, mint} · view.skins[k].{g, m, o, mat, P, K, M, R, cap, nodes, update}
// view.limbs.{begin, cap, ball} · view.legs[i].{h, k, f, x, z} · view.{updateKnots, kU, kR, link, kn}
import { THREE, G, XK, MAU, toon, outlineMat, smoothNormals } from './toon.js';
import { ST } from '../sim/spine.js';
import { clamp, sat, smooth, damp, lerp, hyp, TAU } from '../core/math.js';

const MAUSO = new Map(), C = new THREE.Color();              // màu hex -> [r, g, b] đã đổi hệ, khỏi tính lại mỗi khung
const mauSo = c => { let v = MAUSO.get(c); if (!v) MAUSO.set(c, v = C.set(c).toArray()); return v; };
const dong = (geo, mat, n, cha, bong = false) => { const q = new THREE.InstancedMesh(geo, mat, n); q.frustumCulled = false; q.count = 0; q.castShadow = bong; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cha.add(q); return q; };
const themMau = (q, n) => { q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); return q; };
const gui = (a, n) => { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; };     // chỉ gửi phần đang dùng lên GPU
/** Đẩy chiều sâu ra xa (d > 0) hoặc lại gần máy quay (d < 0) mà không xê dịch hình: để viền nằm sau nếp gập, để vòng nằm trước lưng. */
const SAU = d => `{ vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - (${d}), 1.0); gl_Position.z = q.z * gl_Position.w / q.w; }`;

/** Vẽ hàng loạt "xúc xích" nối hai điểm và viên tròn, có viền mực. Mỗi khung: begin(); cap(...); ball(...); end(); */
export class LimbDraw {
  constructor(parent, max = 260, o = {}) {
    const { vien = 0.06, rim = 0x2a2a30 } = o, cy = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true).translate(0, 0.5, 0), sp = new THREE.SphereGeometry(1, 14, 10), mat = toon({ rim }); this.max = max;
    this.c = themMau(dong(cy, mat, max, parent, true), max); this.b = themMau(dong(sp, mat, max, parent, true), max); this.co = dong(cy, outlineMat(vien), max, parent); this.bo = dong(sp, outlineMat(vien), max, parent); this.co.instanceMatrix = this.c.instanceMatrix; this.bo.instanceMatrix = this.b.instanceMatrix;
    this.meshes = [this.c, this.b, this.co, this.bo]; this.nc = this.nb = 0;
  }
  begin() { this.nc = this.nb = 0; }
  ball(x, y, z, r, color, sx = 1, sy = 1, sz = 1, ang = 0) {
    if (this.nb >= this.max) return; const a = this.b.instanceMatrix.array, i = this.nb * 16, c = ang ? Math.cos(ang) : 1, s = ang ? Math.sin(ang) : 0, m = mauSo(color); sx *= r; sz *= r;
    a[i] = c * sx; a[i + 1] = 0; a[i + 2] = s * sx; a[i + 3] = 0; a[i + 4] = 0; a[i + 5] = r * sy; a[i + 6] = 0; a[i + 7] = 0; a[i + 8] = -s * sz; a[i + 9] = 0; a[i + 10] = c * sz; a[i + 11] = 0; a[i + 12] = x; a[i + 13] = y; a[i + 14] = z; a[i + 15] = 1; this.b.instanceColor.array.set(m, this.nb++ * 3);
  }
  /** Ống từ a tới b, bán kính r; balls=true thì bịt tròn hai đầu. */
  cap(ax, ay, az, bx, by, bz, r, color, balls = true) {
    if (this.nc >= this.max) return; const a = this.c.instanceMatrix.array, i = this.nc * 16; let dx = bx - ax, dy = by - ay, dz = bz - az; const L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-3, ux = dx / L, uy = dy / L, uz = dz / L;
    let px = -uz, pz = ux, pl = Math.sqrt(px * px + pz * pz); if (pl < 1e-3) { px = 1; pz = 0; pl = 1; } px /= pl; pz /= pl;                                  // p vuông góc với trục, nằm ngang; q = trục × p
    a[i] = px * r; a[i + 1] = 0; a[i + 2] = pz * r; a[i + 3] = 0; a[i + 4] = dx; a[i + 5] = dy; a[i + 6] = dz; a[i + 7] = 0; a[i + 8] = -uy * pz * r; a[i + 9] = (ux * pz - uz * px) * r; a[i + 10] = uy * px * r; a[i + 11] = 0; a[i + 12] = ax; a[i + 13] = ay; a[i + 14] = az; a[i + 15] = 1; this.c.instanceColor.array.set(mauSo(color), this.nc++ * 3);
    if (balls) { this.ball(ax, ay, az, r, color); this.ball(bx, by, bz, r, color); }
  }
  end() { this.c.count = this.co.count = this.nc; this.b.count = this.bo.count = this.nb; gui(this.c.instanceMatrix, this.nc); gui(this.c.instanceColor, this.nc); gui(this.b.instanceMatrix, this.nb); gui(this.b.instanceColor, this.nb); }
  set visible(v) { for (const q of this.meshes) q.visible = v; }
}

/** Viền của da ống: như outlineMat nhưng lùi chiều sâu một chút, nên chỗ thân gập lại không lòi nét gãy, chỉ còn đường bao ngoài. */
const VIEN = new Map();
function vienOng(day) {
  if (VIEN.has(day)) return VIEN.get(day); const m = new THREE.MeshBasicMaterial({ color: MAU.muc, side: THREE.BackSide }), uT = { value: day };
  m.onBeforeCompile = s => {
    s.uniforms.uT = uT; s.uniforms.uX = G.uX; s.uniforms.uL = G.uL; s.vertexShader = 'uniform float uT; attribute float aR;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalize(normalMatrix * normal) * uT; gl_Position = projectionMatrix * mvPosition; ${SAU('0.2 * aR')}`);
    s.fragmentShader = XK + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.05, 0.3, 0.4), xk());\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => 'vienong'; VIEN.set(day, m); return m;
}

/** Thịt rung như thạch: một dải sóng chạy dọc thân. Mỗi viên trúng thả một gợn "giữa lõm, hai bên phồng" (thể tích không đổi), gợn chạy sang hai bên rồi tắt trong chừng nửa giây.
 *  Khớp càng mềm thì sóng càng chậm và rộng. Ba thứ cùng rung: phồng/lõm (phần bán kính) và lệch ngang x, z (mét). Không có gì đang rung thì ngủ, không tốn máy. */
const SONG = { C: [15, 9], W: [20, 11], B: [9, 6], RONG: 1.6, H: 1 / 120, PHONG: 0.32, LECH: 0.46 };
const tran = (v, m) => v / Math.sqrt(1 + (v * v) / (m * m));                 // trần mềm: nhỏ thì giữ nguyên, lớn thì không vượt quá m
class Thach {
  constructor(R, a0, a1, iv) { this.R = R; this.a0 = a0; this.a1 = a1; this.iv = iv; const F = () => new Float64Array(R); this.u = F(); this.x = F(); this.z = F(); this.vu = F(); this.vx = F(); this.vz = F(); this.c = F(); this.k = F(); this.b = F(); this.thuc = 0; this.mau = [[this.u, this.vu], [this.x, this.vx], [this.z, this.vz]]; }
  /** Thả một gợn tại vòng g: vận tốc phồng u, lệch ngang x, z. */
  day(g, u, x, z) { this.thuc = 1; for (let i = -6; i <= 6; i++) { const j = g + i; if (j < this.a0 || j > this.a1) continue; const q = i / SONG.RONG, w = (1 - q * q) * Math.exp(-q * q / 2); this.vu[j] += u * w; this.vx[j] += x * w; this.vz[j] += z * w; } }
  buoc(dt) {
    if (this.thuc <= 0) return; this.thuc -= dt; const { a0, a1, c, k, b } = this; if (this.thuc <= 0) { for (const [p, v] of this.mau) { p.fill(0); v.fill(0); } return; }
    const n = Math.min(4, Math.max(1, Math.ceil(dt / SONG.H - 0.01))), h = Math.min(dt / n, SONG.H); for (let l = 0; l < n; l++) for (const [p, v] of this.mau) { for (let j = a0; j <= a1; j++) v[j] += (c[j] * (p[j > a0 ? j - 1 : j] - 2 * p[j] + p[j < a1 ? j + 1 : j]) - k[j] * p[j] - b[j] * v[j]) * h; for (let j = a0; j <= a1; j++) p[j] += v[j] * h; }
  }
}

/** Da ống nối một chuỗi khớp. look: {pal:{da,da2,bung}, body:{w,h,bung}, paint(u,th,color,up)} */
class TubeSkin {
  constructor(cv, nodes, look, gap = []) {
    this.cv = cv; this.nodes = nodes; this.look = look; const n = nodes.length, K = this.K = 22, M = this.M = n > 14 ? 5 : 7, cap = this.cap = 4, R = this.R = (n - 1) * M + 1 + cap * 2, V1 = K + 1;
    const g = this.g = new THREE.BufferGeometry(), nv = R * V1; this.P = new Float32Array(nv * 3); this.Nn = new Float32Array(nv * 3); this.St = new Float32Array(nv * 3); const col = new Float32Array(nv * 3), aR = new Float32Array(nv), idx = [];
    for (let r = 0; r < R - 1; r++) for (let k = 0; k < K; k++) { const a = r * V1 + k, b = a + V1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const pal = look.pal, da = new THREE.Color(pal.da), da2 = new THREE.Color(pal.da2 ?? pal.da), bung = new THREE.Color(pal.bung ?? pal.da), c = new THREE.Color();
    for (let r = 0; r < R; r++) for (let k = 0; k <= K; k++) { const u = r / (R - 1), th = (k / K) * TAU, up = Math.sin(th); c.copy(da).lerp(bung, smooth(sat((-up + 0.05) * 1.6))); if (up > 0.55) c.lerp(da2, smooth(sat((up - 0.55) * 3)) * 0.85); look.paint?.(u, th, c, up); c.toArray(col, (r * V1 + k) * 3); }
    // Mọi thứ không đổi theo thời gian thì tính sẵn: vị trí vòng trên chuỗi, trọng số đường cong qua 4 khớp, sin/cos quanh thân
    this.cs = new Float64Array(V1); this.sn = new Float64Array(V1); for (let k = 0; k <= K; k++) { this.cs[k] = Math.cos((k / K) * TAU); this.sn[k] = Math.sin((k / K) * TAU); }
    this.I = new Uint8Array(R * 4); this.W = new Float64Array(R * 4); this.F = new Float64Array(R * 3); this.Q = new Float64Array(R * 12); this.nh = new Float64Array(R * 4);
    for (let j = 0; j < R; j++) {
      const s = clamp((j - cap) / M, 0, n - 1), i = Math.min(n - 2, Math.floor(s)), t = s - i, t2 = t * t, t3 = t2 * t; this.I.set([Math.max(0, i - 1), i, i + 1, Math.min(n - 1, i + 2)], j * 4); this.W.set([0.5 * (-t + 2 * t2 - t3), 0.5 * (2 - 5 * t2 + 3 * t3), 0.5 * (t + 4 * t2 - 3 * t3), 0.5 * (-t2 + t3)], j * 4);
      this.F.set([smooth(t), smooth(sat(1 - t * 1.35)), smooth(sat(1 - (1 - t) * 1.35))], j * 3); const r = lerp(nodes[i].r, nodes[i + 1].r, smooth(t)); for (let k = 0; k <= K; k++) aR[j * V1 + k] = Math.min(1, r);
    }
    const iv = new Float64Array(R); for (let j = 0; j < R; j++) iv[j] = 1 / Math.max(0.16, (gap[clamp(Math.floor((j - cap) / M), 0, n - 2)] ?? 1.5) / M) ** 2; this.song = new Thach(R, cap, R - 1 - cap, iv);
    const dyn = (t, a, s) => g.setAttribute(t, new THREE.BufferAttribute(a, s).setUsage(THREE.DynamicDrawUsage)); dyn('position', this.P, 3); dyn('normal', this.Nn, 3); dyn('aSt', this.St, 3); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aR', new THREE.BufferAttribute(aR, 1)); g.setIndex(idx);
    const extra = s => {
      s.uniforms.uTime = G.uTime;
      s.vertexShader = 'attribute vec3 aSt; varying vec3 vSt; varying float vTop;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSt = aSt; vTop = normal.y;');
      s.fragmentShader = 'varying vec3 vSt; varying float vTop; uniform float uTime;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float tp = smoothstep(-0.1, 0.85, vTop); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.13, 0.2), clamp(vSt.x, 0.0, 1.0) * tp * 0.62);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0, 0.62, 0.05) * vSt.y * tp * (0.42 + 0.22 * sin(uTime * 9.0)); totalEmissiveRadiance += vec3(0.35, 1.0, 0.75) * vSt.z * 0.9;`);
    }; extra.key = 'ong';
    this.mat = toon({ vertexColors: true, rim: look.rim ?? 0x3a3540, extra }); this.m = new THREE.Mesh(g, this.mat); this.m.frustumCulled = false; this.m.castShadow = true; this.m.receiveShadow = false;
    this.o = new THREE.Mesh(g, vienOng(look.vien ?? 0.09)); this.o.frustumCulled = false; cv.grp.add(this.m, this.o);
  }
  update(dt = 1 / 60) {
    const S = this.song, { u: su, x: lx, z: lz } = S;
    if (S.thuc > 0) { for (let j = S.a0; j <= S.a1; j++) { const i = j * 4, m0 = this.cv.j[this.nodes[this.I[i + 1]].i].mem, m1 = this.cv.j[this.nodes[this.I[i + 2]].i].mem, m = m0 + (m1 - m0) * this.F[j * 3], c = SONG.C[0] + (SONG.C[1] - SONG.C[0]) * m, w = SONG.W[0] + (SONG.W[1] - SONG.W[0]) * m; S.c[j] = c * c * S.iv[j]; S.k[j] = w * w; S.b[j] = SONG.B[0] + (SONG.B[1] - SONG.B[0]) * m; } S.buoc(dt); }
    const { nodes: L, K, R, cap, P, Nn, St, cv, I, W, F, Q, nh, cs, sn } = this, B = this.look.body || {}, bw = B.w ?? 1, bh = B.h ?? 0.92, bb = B.bung ?? 0.72, a0 = cap, a1 = R - 1 - cap, V1 = K + 1;
    // 1. đường xương: cong qua các khớp rồi làm êm ba lượt để không còn khúc nào gắt hơn bề dày thân
    for (let j = 0; j < R; j++) { const i = j * 4, a = L[I[i]], b = L[I[i + 1]], c = L[I[i + 2]], d = L[I[i + 3]], w0 = W[i], w1 = W[i + 1], w2 = W[i + 2], w3 = W[i + 3]; nh[i] = a.x * w0 + b.x * w1 + c.x * w2 + d.x * w3; nh[i + 1] = a.y * w0 + b.y * w1 + c.y * w2 + d.y * w3; nh[i + 2] = a.z * w0 + b.z * w1 + c.z * w2 + d.z * w3; nh[i + 3] = b.r + (c.r - b.r) * F[j * 3]; }
    for (let q = 0; q < 3; q++) for (let c = 0; c < 3; c++) { let truoc = nh[a0 * 4 + c]; for (let i = (a0 + 1) * 4 + c, e = a1 * 4 + c; i < e; i += 4) { const x = nh[i]; nh[i] = (truoc + 2 * x + nh[i + 4]) * 0.25; truoc = x; } }
    // 2. mỗi vòng: hướng dọc t (về phía đầu), ngang s, trên u, độ cong. s lấy theo mặt đất; khúc thân dựng đứng thì nối tiếp s của vòng trước để khỏi xoắn
    let sx = 0, sy = 0, sz = 1;
    for (let j = a0; j <= a1; j++) {
      const p = Math.max(a0, j - 1) * 4, q = Math.min(a1, j + 1) * 4; let tx = nh[p] - nh[q], ty = nh[p + 1] - nh[q + 1], tz = nh[p + 2] - nh[q + 2]; const tl = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      const ng = Math.sqrt(tx * tx + tz * tz), k = j === a0 ? 1 : sat((ng - 0.15) / 0.3); let hx = -tz / (ng || 1), hz = tx / (ng || 1); if (j > a0) { if (hx * sx + hz * sz < 0) { hx = -hx; hz = -hz; } hx = sx + (hx - sx) * k; hz = sz + (hz - sz) * k; }
      const hy = j > a0 ? sy * (1 - k) : 0, dt = hx * tx + hy * ty + hz * tz; sx = hx - tx * dt; sy = hy - ty * dt; sz = hz - tz * dt; const sl = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1; sx /= sl; sy /= sl; sz /= sl;
      const o = j * 12; Q[o] = tx; Q[o + 1] = ty; Q[o + 2] = tz; Q[o + 3] = sx; Q[o + 4] = sy; Q[o + 5] = sz; Q[o + 6] = sy * tz - sz * ty; Q[o + 7] = sz * tx - sx * tz; Q[o + 8] = sx * ty - sy * tx;
    }
    for (let j = a0; j <= a1; j++) { const o = j * 12, p = Math.max(a0, j - 1), q = Math.min(a1, j + 1), dx = nh[p * 4] - nh[q * 4], dy = nh[p * 4 + 1] - nh[q * 4 + 1], dz = nh[p * 4 + 2] - nh[q * 4 + 2], ds = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; for (let c = 0; c < 3; c++) Q[o + 9 + c] = (Q[p * 12 + c] - Q[q * 12 + c]) / ds; }
    // 3. dựng từng vòng
    for (let j = 0; j < R; j++) {
      const i = j * 4, ph = j < a0 ? a0 : j > a1 ? a1 : j, o = ph * 12, tx = Q[o], ty = Q[o + 1], tz = Q[o + 2], ax = Q[o + 3], ay = Q[o + 4], az = Q[o + 5], ux = Q[o + 6], uy = Q[o + 7], uz = Q[o + 8];
      let px = nh[ph * 4], py = nh[ph * 4 + 1], pz = nh[ph * 4 + 2], r = nh[ph * 4 + 3], dau = 0; if (ph !== j) { const f = (Math.abs(j - ph) / cap) * (Math.PI / 2), d = r * Math.sin(f) * (j < a0 ? 0.9 : -0.9); px += tx * d; py += ty * d; pz += tz * d; r *= Math.max(0.02, Math.cos(f)); dau = (Math.abs(j - ph) / cap) * (j < a0 ? 2 : -2); }
      const J0 = cv.j[L[I[i + 1]].i], J1 = cv.j[L[I[i + 2]].i], f3 = j * 3, k0 = F[f3 + 1], k1 = F[f3 + 2], rung = S.thuc > 0, wb = J0.lx * (1 - F[f3]) + J1.lx * F[f3] + (rung ? tran(su[ph], SONG.PHONG) : 0), st = J0.red * k0 + J1.red * k1, rp = J0.gold * k0 + J1.gold * k1, cu = J0.mint * k0 + J1.mint * k1;
      let sl = 0, lsx = 0, lsz = 0; if (rung) { const e = SONG.LECH * r; px += tran(lx[ph], e); pz += tran(lz[ph], e); if (ph === j && j > a0 && j < a1) { const q = 0.5 * Math.sqrt(S.iv[j]); sl = (su[j + 1] - su[j - 1]) * q; lsx = (lx[j + 1] - lx[j - 1]) * q; lsz = (lz[j + 1] - lz[j - 1]) * q; } }
      const sw = 1 + 0.09 * st + 0.07 * rp, rw = r * bw * (sw + wb), rh = r * bh * (sw - wb * 0.7), iw = 1 / rw, ih = 1 / rh, ih2 = 1 / (rh * bb), rb = rh * bb; const kx = ph === j ? Q[o + 9] : 0, ky = ph === j ? Q[o + 10] : 0, kz = ph === j ? Q[o + 11] : 0, k2 = kx * kx + ky * ky + kz * kz, gap = k2 * r * r > 0.2;
      const doc = ph === j && j > a0 && j < a1 ? (nh[i + 7] - nh[i - 1]) / (2 * Math.max(0.05, hyp(nh[i + 4] - nh[i], nh[i + 6] - nh[i + 2]) + Math.abs(nh[i + 5] - nh[i + 1]))) * iw + sl * 0.8 : dau * iw;      // pháp tuyến ngả theo độ phình của thân
      for (let k = 0, v = j * V1 * 3; k <= K; k++, v += 3) {
        const c = cs[k], e = sn[k], a = c * rw, b = e < 0 ? e * rb : e * rh; let ox = ax * a + ux * b, oy = ay * a + uy * b, oz = az * a + uz * b;
        if (gap) { const q = ox * kx + oy * ky + oz * kz; if (q > 0.45) { const bot = (q - 0.45 - (q - 0.45) / (1 + 2.4 * (q - 0.45))) / k2; ox -= kx * bot; oy -= ky * bot; oz -= kz * bot; } }       // phía trong khúc cong: ép lại để da không chồng lên nhau
        P[v] = px + ox; const y = py + oy; P[v + 1] = y > 0.04 ? y : 0.04; P[v + 2] = pz + oz; const na = c * iw, nb = e < 0 ? e * ih2 : e * ih; let nx = ax * na + ux * nb, ny = ay * na + uy * nb, nz = az * na + uz * nb; const g = doc + lsx * nx + lsz * nz; nx += tx * g; ny += ty * g; nz += tz * g; const nl = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        Nn[v] = nx * nl; Nn[v + 1] = ny * nl; Nn[v + 2] = nz * nl; St[v] = st; St[v + 1] = rp; St[v + 2] = cu;
      }
    }
    const A = this.g.attributes; A.position.needsUpdate = A.normal.needsUpdate = A.aSt.needsUpdate = true;
  }
}

/** Ma trận cho một cục bị nén k (0..0,5; âm là nảy phồng ngược lại) theo hướng a: dẹp theo hướng đạn, phình ngang ra, lùi về phía sau một chút. gx: góc xoay riêng của cục. */
function nen(M, q, x, y, z, s, sy, gx, a, k) {
  const i = q * 16, ca = Math.cos(a), sa = Math.sin(a), p = s * (1 - k), f = s * (1 + 0.55 * k), c = Math.cos(gx), d = Math.sin(gx), e1 = (c * ca + d * sa) * p, f1 = (d * ca - c * sa) * f, e3 = (c * sa - d * ca) * p, f3 = (d * sa + c * ca) * f, day = s > 1e-3;
  M[i] = ca * e1 - sa * f1; M[i + 1] = 0; M[i + 2] = sa * e1 + ca * f1; M[i + 3] = 0; M[i + 4] = 0; M[i + 5] = Math.max(1e-4, sy); M[i + 6] = 0; M[i + 7] = 0; M[i + 8] = ca * e3 - sa * f3; M[i + 9] = 0; M[i + 10] = sa * e3 + ca * f3; M[i + 11] = 0; M[i + 12] = x + ca * k * s * 0.45; M[i + 13] = day ? y : -99; M[i + 14] = z + sa * k * s * 0.45; M[i + 15] = 1;
}
/** Cục căng: tảng cứng có góc cạnh, mấu lồi như nắm tay siết chặt, mặt phẳng từng mảnh. Kẽ tối, đỉnh sáng. */
function hinhCuc() {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, V = new THREE.Vector3(), D = [[0, 1, 0]], mau = new Float32Array(p.count * 3); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.4; D.push([Math.cos(a) * 0.86, 0.38, Math.sin(a) * 0.86]); } for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU; D.push([Math.cos(a) * 0.93, -0.36, Math.sin(a) * 0.93]); }
  for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i).normalize(); let m = 0; D.forEach(([x, y, z], q) => { m = Math.max(m, sat((V.x * x + V.y * y + V.z * z - 0.8) / 0.17) * (q ? 0.85 + 0.15 * (q % 3) : 1)); }); const k = 0.8 + 0.34 * m; p.setXYZ(i, V.x * k, V.y * k, V.z * k); const s = 0.5 + 0.62 * m; mau.set([s, s, s], i * 3); }
  const f = g.clone(); f.computeVertexNormals(); f.setAttribute('color', new THREE.BufferAttribute(mau, 3)); return [f, smoothNormals(g)];
}
/** Khớp chín: đệm tròn căng mọng như bánh bao, láng bóng. */
function hinhDem() { const g = new THREE.SphereGeometry(1, 20, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = hyp(x, z); p.setY(i, p.getY(i) * (1 - 0.16 * Math.exp(-d * d * 14))); } g.computeVertexNormals(); return g; }

const VBANG = `attribute vec4 aK; varying vec2 vU; varying vec4 vK; void main(){ vU = uv * 2.0 - 1.0; vK = aK; vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); mvPosition.xy += position.xy * length(instanceMatrix[0].xyz); gl_Position = projectionMatrix * mvPosition; ${SAU('-1.2')} }`;
// aK: x phần còn nóng 0..1 · y 1 = đồng hồ khớp chín, 2 = khung ngắm · z độ đậm
const FVONG = `varying vec2 vU; varying vec4 vK; uniform float uTime; void main(){ float d = length(vU); if (d > 1.0) discard; float a = atan(vU.x, vU.y) / 6.28318 + 0.5; a = fract(a + 0.5);
  if (vK.y > 1.5) { float q = fract(a * 4.0 + 0.125 + uTime * 0.12), b = smoothstep(0.80, 0.84, d) * smoothstep(1.0, 0.96, d) * step(q, 0.5), i = smoothstep(0.75, 0.80, d) * step(q, 0.54); gl_FragColor = vec4(mix(vec3(0.1, 0.07, 0.12), vec3(1.0), b), max(b, i * 0.8) * vK.z); }
  else { float con = step(a, vK.x), dai = smoothstep(0.74, 0.77, d) * smoothstep(0.965, 0.935, d), muc = smoothstep(0.67, 0.71, d), gap = step(vK.x, 0.32) * step(0.5, fract(uTime * 4.5)); vec3 c = mix(vec3(1.0, 0.80, 0.16), vec3(1.0, 0.28, 0.2), gap); c = mix(c, vec3(1.0, 0.97, 0.8), smoothstep(0.045, 0.0, abs(a - vK.x)) * con); gl_FragColor = vec4(mix(vec3(0.1, 0.07, 0.12), c, dai * con), muc * vK.z * mix(0.62, 1.0, dai * con)); } }`;
// Dây vàng: dải dày có vỏ mực hai bên (nổi trên mọi màu da), lõi sáng, hạt sáng chạy dọc dây về phía khớp sẽ bị đạp. aB: đầu kia (tương đối) · aK: x bề rộng, y độ sáng, z lệch pha, w chiều chạy
const VDAY = `attribute vec3 aA; attribute vec3 aB; attribute vec4 aK; varying vec2 vU; varying vec4 vK; varying float vL; uniform float uTime;
  vec3 diem(float t){ vec3 p = mix(aA, aB, t); float v = 4.0 * t * (1.0 - t), L = length(aB - aA); p.y += 0.22 * v + 0.05 * v * sin(uTime * 38.0 + aK.z + t * 9.0); return p; }
  void main(){ float t = position.x; vec4 a = modelViewMatrix * vec4(diem(t), 1.0), b = modelViewMatrix * vec4(diem(t + 0.04), 1.0); vec2 d = b.xy - a.xy; d = length(d) > 1e-4 ? normalize(d) : vec2(1.0, 0.0); vU = vec2(t, position.y); vK = aK; vL = length(aB - aA);
  vec4 mvPosition = a; mvPosition.xy += vec2(-d.y, d.x) * position.y * aK.x; gl_Position = projectionMatrix * mvPosition; ${SAU('-1.0')} }`;
const FDAY = `varying vec2 vU; varying vec4 vK; varying float vL; uniform float uTime; void main(){ float y = abs(vU.y), than = smoothstep(0.66, 0.58, y); float s = fract(vU.x * vL * 0.9 * vK.w - uTime * 2.4 + vK.z), hat = smoothstep(0.30, 0.0, abs(s - 0.5)) * smoothstep(0.62, 0.2, y);
  vec3 c = mix(vec3(0.95, 0.52, 0.03), vec3(1.0, 0.80, 0.14), smoothstep(0.62, 0.15, y)); c = mix(c, vec3(1.0, 0.99, 0.88), hat * (0.35 + 0.65 * vK.y)); gl_FragColor = vec4(mix(vec3(0.1, 0.06, 0.08), c, than), mix(0.62, 1.0, vK.y)); }`;
const TOI_DA = 44;

export class CreatureView {
  /** look: xem docs/02-ky-thuat.md mục 4. Thiếu thì dùng hình xám mặc định. */
  constructor(stage, boss, look, fx = null) {
    this.st = stage; this.b = boss; this.fx = fx; this.look = look = { pal: { da: 0x8fa3ad, da2: 0x6f8490, bung: 0xd8dfe2 }, ...look }; this.grp = new THREE.Group(); stage.scene.add(this.grp); this.t = 0; this.khoa = -1;
    // w: độ bẹp/phồng của thịt ở khớp (họa sĩ đọc w.x, ai muốn đẩy thì cộng vào w.v) · lx: phần lò xo riêng của khớp · mem 0..1 độ mềm · ox, oz: thịt đang lệch bao nhiêu mét
    // nx, nv, na: cục u bị nén theo hướng na · loe: lóe khi trúng đạn trực tiếp
    this.j = boss.sk.nodes.map(() => ({ w: { x: 0, v: 0 }, lx: 0, mem: 0, ox: 0, oz: 0, nx: 0, nv: 0, na: 0, loe: 0, red: 0, gold: 0, mint: 0 }));
    this.skins = look.noSkin ? [] : boss.chains.map(c => new TubeSkin(this, c.idx.map(i => boss.sk.nodes[i]), look, c.gap)); this.cho = boss.sk.nodes.map(() => null); if (this.skins.length) boss.chains.forEach((c, q) => c.idx.forEach((i, k) => { this.cho[i] ||= { s: this.skins[q].song, g: this.skins[q].cap + k * this.skins[q].M }; })); this.ghiT = 0; this.ghiD = this.ben = 1;
    this.limbs = new LimbDraw(this.grp, look.maxLimb ?? 260, { rim: look.rim ?? 0x2a2a30, vien: look.vien ?? 0.08 }); this.legs = []; for (const l of look.legs || []) this.legs.push({ stride: 1.5, r: 0.28, l1: 1.3, l2: 1.4, dur: 0.16, lift: 0.7, ...l, x: null, st: 0, h: { x: 0, y: 0, z: 0 }, k: { x: 0, y: 0, z: 0 }, f: { x: 0, y: 0, z: 0 } });
    this.buildKnots(); this.parts = look.build?.({ THREE, view: this, grp: this.grp, boss, stage, toon }) || null;
  }
  // ---------------------------------------------------- CỤC CĂNG, KHỚP CHÍN, VÒNG ĐẾM GIỜ, DÂY NỐI
  buildKnots() {
    const T = this.b.sk.treat, n = Math.max(1, T.length), kn = this.kn = new THREE.Group(), [cuc, cucTron] = hinhCuc(), dem = hinhDem(); this.grp.add(kn);
    this.kU = themMau(dong(cuc, toon({ vertexColors: true, rim: 0x8a2a3a }), n, kn), n); this.kO = dong(cucTron, outlineMat(0.075), n, kn); this.kO.instanceMatrix = this.kU.instanceMatrix;
    const bong = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      vec3 h1 = normalize(vec3(-0.42, 0.72, 0.56)); totalEmissiveRadiance += vec3(1.0, 0.97, 0.85) * (smoothstep(0.945, 0.965, dot(normal, h1)) + 0.55 * smoothstep(0.985, 0.992, dot(normal, normalize(vec3(-0.05, 0.86, 0.5)))));`); }; bong.key = 'demvang';
    this.kC = themMau(dong(dem, toon({ rim: 0xff9a2a, emissive: 0x5a3000, extra: bong }), n, kn), n); this.kV = dong(dem, outlineMat(0.065), n, kn); this.kV.instanceMatrix = this.kC.instanceMatrix;
    const bang = new THREE.PlaneGeometry(2, 2); this.aK = new THREE.InstancedBufferAttribute(new Float32Array((n + 1) * 4), 4).setUsage(THREE.DynamicDrawUsage); bang.setAttribute('aK', this.aK); const vat = (vertexShader, fragmentShader) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: G.uTime }, vertexShader, fragmentShader });
    this.kR = dong(bang, vat(VBANG, FVONG), n + 1, kn); this.kR.renderOrder = 4;
    const dai = new THREE.PlaneGeometry(1, 2, 7, 1).translate(0.5, 0, 0), at = (t, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(TOI_DA * s), s).setUsage(THREE.DynamicDrawUsage); dai.setAttribute(t, a); return a; }; this.dA = at('aA', 3); this.dB = at('aB', 3); this.dK = at('aK', 4); this.link = dong(dai, vat(VDAY, FDAY), TOI_DA, kn); this.link.material.side = THREE.DoubleSide; this.link.renderOrder = 3;
    // vòng đếm giờ không được to hơn khoảng cách tới khớp bên cạnh, kẻo chúng đè lên nhau
    const kc = new Map(); for (const c of this.b.chains) for (let k = 1; k < c.idx.length; k++) for (const i of [c.idx[k - 1], c.idx[k]]) kc.set(i, Math.min(kc.get(i) ?? 9, c.gap[k - 1])); this.vongR = T.map(q => Math.min(q.r * 0.62 + 0.34, (kc.get(q.i) ?? 9) * 0.54)); this.tamV = {}; T.forEach((q, i) => { this.tamV[q.i] = this.vongR[i] * 0.8; }); this.canh = []; this.dau = ''; this.mucT = 0; this.muc = new Set();
  }
  top(n, k = 0.9) { const h = this.look.body?.h ?? 0.92; return n.y + n.r * h * k; }
  /** Những đoạn xương nằm trên một chuỗi: đi qua khớp chín và cả khớp đã khỏi (sóng RẮC chạy xuyên được), cắt bỏ khúc cụt không dẫn tới khớp chín nào. */
  timCanh() {
    const N = this.b.sk.nodes, adj = this.b.sk.adj, nhay = this.b.w?.mods.chainJump > 0, di = N.map(n => n.st === ST.RIPE || n.st === ST.CURED || (nhay && n.st === ST.STIFF && !(n.armor > 0) && adj[n.i].filter(k => N[k].st === ST.RIPE).length >= 2)), bac = N.map((n, i) => (di[i] ? adj[i].filter(k => di[k]).length : 0));
    for (let doi = true; doi;) { doi = false; for (const n of N) if (di[n.i] && n.st !== ST.RIPE && bac[n.i] <= 1) { di[n.i] = false; bac[n.i] = 0; for (const k of adj[n.i]) if (di[k]) bac[k]--; doi = true; } }
    this.canh.length = 0; for (const n of N) if (di[n.i]) for (const k of adj[n.i]) if (k > n.i && di[k] && this.canh.length < TOI_DA) this.canh.push([n.i, k]);
  }
  updateKnots() {
    const T = this.b.sk.treat, N = this.b.sk.nodes, U = this.kU.instanceMatrix.array, D = this.kC.instanceMatrix.array, cU = this.kU.instanceColor.array, cD = this.kC.instanceColor.array, V = this.kR.instanceMatrix.array, K = this.aK.array, fin = this.b.finale, t = this.t; let nv = 0, nd = 0, dau = '';
    const dat = (a, q, x, y, z, sx, sy, g) => { const i = q * 16, c = Math.cos(g) * sx, s = Math.sin(g) * sx; a[i] = c; a[i + 1] = 0; a[i + 2] = s; a[i + 3] = 0; a[i + 4] = 0; a[i + 5] = sy; a[i + 6] = 0; a[i + 7] = 0; a[i + 8] = -s; a[i + 9] = 0; a[i + 10] = c; a[i + 11] = 0; a[i + 12] = x; a[i + 13] = sx > 1e-3 ? y : -99; a[i + 14] = z; a[i + 15] = 1; };     // khớp không có cục thì cất xuống dưới đất, khỏi sót chấm viền
    for (let q = 0; q < T.length; q++) {
      const n = T[q], J = this.j[n.i], y = this.top(n), giap = n.armor > 0 && this.look.giap; dau += n.st; let su = 0, sd = 0;
      const nx0 = n.x + J.ox, nz0 = n.z + J.oz;                                        // cục u cưỡi trên lớp thịt đang rung
      if (n.st === ST.STIFF || n.st === ST.LOCK) {                                 // cứng: tảng góc cạnh, càng mềm càng nhỏ, bẹp, ngả cam; sắp chín thì run lên; khóa: nhỏ, xỉn, im lìm
        const cung = n.st === ST.STIFF, k = cung && n.max ? n.hp / n.max : 1, v = 1 - k, run = cung ? sat((v - 0.62) / 0.3) : 0, m = q * 3, l = J.loe * 0.09; if (!giap) su = n.r * (cung ? 0.35 + 0.21 * k : 0.27) * (1 + run * 0.06 * Math.sin(t * 57 + q)); const sy = su * ((cung ? 0.7 + 0.34 * k : 0.7) + J.nx * 0.42 - J.w.x * 0.8);
        const a = v < 0.55 ? v / 0.55 : 1, d = v < 0.55 ? 0 : (v - 0.55) / 0.45; let R = 1, G = 0.03 + 0.15 * a + 0.24 * d, B = 0.085 - 0.065 * a; if (!cung) { R = 0.2; G = 0.085; B = 0.13; } cU[m] = R + (1.1 - R) * l; cU[m + 1] = G + (1 - G) * l; cU[m + 2] = B + (1 - B) * l;       // chỉ khớp trúng đạn trực tiếp mới lóe. 0,09 trong hệ màu tuyến tính là chừng 20% trắng với mắt người, nên luôn đọc được màu độ mềm
        nen(U, q, nx0 + Math.sin(t * 71 + q * 2) * 0.05 * run * n.r, y + su * 0.1 - J.w.x * n.r * 0.5, nz0 + Math.cos(t * 63 + q) * 0.05 * run * n.r, su, sy, n.i * 1.3, J.na, J.nx * (cung ? 1 : 0.4));
      } else dat(U, q, n.x, 0, n.z, 0, 0, 0);
      if (n.st === ST.RIPE) {                                                      // chín: đệm vàng phập phồng, sắp nguội thì thở gấp và ngả đỏ
        const h = fin ? 1 : n.heat, gap = h < 0.32, nhip = Math.sin(t * (gap ? 22 : 8) + q * 0.7); sd = Math.min(n.r * 0.5, this.vongR[q] * 0.68) * (1 + (gap ? 0.09 : 0.06) * nhip) * (1 + J.w.x * 0.8); const m = nd * 3, d = gap ? 0.5 + 0.5 * nhip : 0; cD[m] = 1; cD[m + 1] = 0.54 - 0.38 * d; cD[m + 2] = 0.012; nen(D, nd++, nx0, y + sd * 0.14 - J.w.x * n.r * 0.4, nz0, sd, sd * (0.78 * (1 - J.w.x) + J.nx * 0.3), 0, J.na, J.nx * 0.7);
        const r = this.vongR[q] * (gap ? 1 + 0.05 * nhip : 1); dat(V, nv, nx0, y + sd * 0.3, nz0, r, r, 0); K[nv * 4] = h; K[nv * 4 + 1] = 1; K[nv * 4 + 2] = 1; nv++;
      }
    }
    const kh = this.khoa >= 0 ? N[this.khoa] : null; if (kh) { const r = kh.r * 0.8 + 0.25; dat(V, nv, kh.x, this.top(kh) + 0.1, kh.z, r, r, 0); K[nv * 4] = 1; K[nv * 4 + 1] = 2; K[nv * 4 + 2] = 1; nv++; }        // khớp vừa được chạm để dồn súng
    if (dau !== this.dau) { this.dau = dau; this.timCanh(); this.mucT = 0; } if ((this.mucT -= 1 / 60) <= 0 && this.b.w) { this.mucT = 0.12; this.muc.clear(); const g = this.b.w.player.racTarget?.(); if (g) for (const o of this.b.sk.wave(g.i, this.b.w.mods.chainJump)) this.muc.add(o.i); this.goc = g ? g.i : -1; }
    const A = this.dA.array, B = this.dB.array, W = this.dK.array; let u = 0;
    for (const [a, b] of this.canh) {                                              // dây đi từ mép vòng này tới mép vòng kia, không đè lên mặt khớp chín
      const p = N[a], q = N[b], ya = this.top(p) + 0.2, yb = this.top(q) + 0.2, dx = q.x - p.x, dy = yb - ya, dz = q.z - p.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, cp = p.st === ST.RIPE, cq = q.st === ST.RIPE; let k0 = cp ? this.tamV[a] / L : 0, k1 = cq ? this.tamV[b] / L : 0; if (k0 + k1 > 0.7) { const c = 0.7 / (k0 + k1); k0 *= c; k1 *= c; } k1 = 1 - k1;
      const sang = this.muc.has(a) || this.muc.has(b) ? 1 : 0.35, i = u * 3, j = u * 4; A[i] = p.x + dx * k0; A[i + 1] = ya + dy * k0; A[i + 2] = p.z + dz * k0; B[i] = p.x + dx * k1; B[i + 1] = ya + dy * k1; B[i + 2] = p.z + dz * k1; W[j] = (cp && cq ? 0.27 : 0.19) * (sang > 0.5 ? 1 + 0.12 * Math.sin(t * 14) : 0.8); W[j + 1] = sang; W[j + 2] = u * 1.7; W[j + 3] = this.goc >= 0 && this.goc <= a ? -1 : 1; u++;
    }
    this.kU.count = this.kO.count = T.length; this.kC.count = this.kV.count = nd; this.kR.count = nv; this.link.count = u; for (const a of [this.kU.instanceMatrix, this.kC.instanceMatrix, this.kU.instanceColor, this.kC.instanceColor]) a.needsUpdate = true; gui(this.kR.instanceMatrix, nv); gui(this.aK, nv); for (const a of [this.dA, this.dB, this.dK]) gui(a, u);
  }
  // ---------------------------------------------------- CHÂN BƯỚC (chỉ là hình)
  updateLegs(dt) {
    const N = this.b.sk, D = this.limbs;
    for (const g of this.legs) {
      const n = N.id[g.node], c = Math.cos(n.ang), s = Math.sin(n.ang), o = g.side, hx = n.x - s * o * n.r * (g.at ?? 0.7), hz = n.z + c * o * n.r * (g.at ?? 0.7), hy = n.y * (g.hy ?? 0.8), fw = g.fwd ?? 0.3, ou = g.out ?? 1.8, rx = n.x + c * fw - s * o * ou, rz = n.z + s * fw + c * o * ou;
      if (g.x == null || hyp(rx - g.x, rz - g.z) > 6) { g.x = rx; g.z = rz; g.st = 0; } let fy = 0;
      if (g.st > 0) { g.st -= dt / g.dur; const k = 1 - sat(g.st); g.x = lerp(g.ax, rx + (n.vx || 0) * 0.1, k); g.z = lerp(g.az, rz + (n.vz || 0) * 0.1, k); fy = Math.sin(k * Math.PI) * g.lift; } else if (hyp(rx - g.x, rz - g.z) > g.stride * (0.85 + 0.3 * ((g.pha ?? 0) % 1))) { g.st = 1; g.ax = g.x; g.az = g.z; }
      const dx = g.x - hx, dz = g.z - hz, dy = fy + g.r * 0.7 - hy, d = Math.min(Math.sqrt(dx * dx + dy * dy + dz * dz), (g.l1 + g.l2) * 0.99) || 0.01, a = clamp((g.l1 * g.l1 - g.l2 * g.l2 + d * d) / (2 * d), 0, g.l1), h = Math.sqrt(Math.max(0, g.l1 * g.l1 - a * a)), kx = hx + dx / d * a - s * o * h * 0.35, kz = hz + dz / d * a + c * o * h * 0.35, ky = hy + dy / d * a + h * 0.9;
      const col = g.color ?? this.look.pal.chan ?? this.look.pal.da; g.h.x = hx; g.h.y = hy; g.h.z = hz; g.k.x = kx; g.k.y = ky; g.k.z = kz; g.f.x = g.x; g.f.y = fy + g.r * 0.6; g.f.z = g.z;
      D.cap(hx, hy, hz, kx, ky, kz, g.r, col); D.cap(kx, ky, kz, g.x, fy + g.r * 0.6, g.z, g.r * 0.8, col); D.ball(g.x, fy + g.r * 0.45, g.z, g.r * 1.25, g.foot ?? col, 1.25, 0.6, 1, n.ang); this.look.foot?.(D, g, n, fy);
    }
  }
  // ---------------------------------------------------- MỖI KHUNG
  on(e) {
    const J = this.j[e.node];
    if (e.type === 'impact') { if (J) this.trung(e.node, e.a, 0.7 + 0.5 * (e.gan || 0), true); }                                       // đạn trúng trực tiếp: có hướng, có lóe
    else if ((e.type === 'soft' || e.type === 'heat') && J) { if (e.src !== 'sung' && e.src !== 'lan') this.trung(e.node, this.t * 7 + e.node, Math.min(1, 0.25 + (e.amt || 0) * 0.05), false); }
    else if (e.type === 'ripe') { J.w.v += 6; J.gold = 1.6; this.gon(e.node, 9, 0, 0); } else if (e.type === 'crackHit') { J.w.v += 8; J.mint = 1.5; for (const k of this.b.sk.adj[e.node]) this.j[k].w.v -= 3; this.gon(e.node, 10, 0, 0); }
    else if (e.type === 'cupPop' && J) { J.w.v += 5; this.gon(e.node, 9, 0, 0); } this.parts?.on?.(e);
  }
  /** Thả một gợn vào thân tại khớp i (khớp ở tay chân không có da ống thì chỉ rung tại chỗ). */
  gon(i, u, x, z) { const c = this.cho[i]; if (c) c.s.day(c.g, u, x, z); else this.j[i].w.v += u * 0.7; }
  /** Một cú trúng khớp i theo hướng a, mạnh k: thịt lõm và dạt theo hướng đạn, cục u bẹp lại rồi nảy quá đà. Mỗi viên mạnh yếu khác nhau và dạt lệch qua lại hai bên, nên bắn đều tay mà thịt không bao giờ đứng hình. */
  trung(i, a, k, loe) {
    const n = this.b.sk.nodes[i], J = this.j[i], cung = n.st === ST.LOCK ? 0.35 : n.armor > 0 ? 0.55 : 1, q = k * cung * (0.6 + 0.8 * Math.random()), m = 1 + 0.6 * J.mem, g = a + (this.ben = -this.ben) * (0.25 + 0.75 * Math.random()); if (loe) J.loe = 1;
    this.gon(i, -9.5 * q * m, Math.cos(g) * 14 * q * m * n.r, Math.sin(g) * 14 * q * m * n.r); if (this.cho[i]) J.w.v -= 1.2 * q; J.na = a + (g - a) * 0.4; J.nv += 15 * q * m;
  }
  update(dt) {
    this.t += dt; const h = Math.min(dt, 1 / 30);
    for (const n of this.b.sk.nodes) { const J = this.j[n.i], c = this.cho[n.i], mem = n.st === ST.STIFF ? 0.1 + 0.85 * (1 - n.hp / (n.max || 1)) : n.st === ST.RIPE ? 1 : n.st === ST.LOCK ? 0 : 0.5; J.mem = damp(J.mem, mem, 8, dt);
      const w1 = 42 - 18 * J.mem, w2 = 50 - 20 * J.mem, song = c && c.s.thuc > 0; for (let l = 0; l < 2; l++) { const g = h * 0.5; J.w.v += (-J.lx * w1 * w1 - J.w.v * (13 - 5 * J.mem)) * g; J.lx = clamp(J.lx + J.w.v * g, -0.3, 0.3); J.nv += (-J.nx * w2 * w2 - J.nv * (17 - 6 * J.mem)) * g; J.nx = clamp(J.nx + J.nv * g, -0.34, 0.5); }
      J.w.x = song ? clamp(J.lx + tran(c.s.u[c.g], SONG.PHONG), -0.34, 0.34) : J.lx; J.ox = song ? tran(c.s.x[c.g], SONG.LECH * n.r) : 0; J.oz = song ? tran(c.s.z[c.g], SONG.LECH * n.r) : 0; J.loe = damp(J.loe, 0, 16, dt); J.red = damp(J.red, n.st === ST.STIFF ? 0.55 + 0.45 * (n.hp / (n.max || 1)) : n.st === ST.LOCK ? 0.22 : 0, 9, dt); J.gold = damp(J.gold, n.st === ST.RIPE ? 0.5 + 0.5 * n.heat : 0, 8, dt); J.mint = damp(J.mint, 0, 2.4, dt); }
    const p = this.b.w?.player; if (p?.ghi > 0.12 && p.firing && p.target?.n && (this.ghiT -= dt * (9 + 9 * p.ghi)) <= 0) { this.ghiT = 1; this.ghiD = -this.ghiD; this.trung(p.target.n.i, p.aim + this.ghiD * 1.5, 0.5 * p.ghi, false); }      // ghì súng sát khớp: rung dày, lắc hai bên không ngớt
    for (const s of this.skins) s.update(dt); this.limbs.begin(); this.updateLegs(dt); const mac = this.look.limb;
    for (const l of this.b.limbs) if (l.root) {
      if (mac) { mac(this.limbs, l, this.b, this); continue; } const N = this.b.sk.nodes, c = this.look.pal.chan ?? this.look.pal.da, r = N[l.idx[l.rootNode ? 1 : 0]].r;
      this.limbs.cap(l.root.x, l.root.y, l.root.z, l.mid.x, l.mid.y, l.mid.z, r * 0.75, c); this.limbs.cap(l.mid.x, l.mid.y, l.mid.z, l.end.x, l.end.y, l.end.z, r * 0.68, c); this.limbs.ball(l.end.x, l.end.y, l.end.z, N[l.idx[l.idx.length - 1]].r * 0.95, c);
    }
    this.parts?.update?.(dt, this.b, this); this.limbs.end(); this.updateKnots();
  }
  dispose() { this.parts?.dispose?.(); }
}
