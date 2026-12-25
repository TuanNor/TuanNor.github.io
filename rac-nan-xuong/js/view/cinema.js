// Đạo diễn cú RẮC: nhảy đạp, tấm phim X-quang, máy quay lướt dọc xương, chữ, chớp, rung. (Studio Đỏ - hiệu ứng giữ file này)
// Bậc thang (GDD §8): bậc 1 = 1-2 khớp, ô kính nhỏ chớp nhanh · bậc 2 = 3-5 khớp, ô kính nở thêm theo từng tiếng kêu, máy quay lướt theo
//                     bậc 3 = 6+ khớp, phim phủ kín màn hình, lặng một nhịp rồi nổ · bậc 4 = RẮC toàn thân, sóng trắng chạy hết người.
import { THREE, G, XK, MAU, canvasTex } from './toon.js';
import { HINH, TAM } from './fx.js';
import { XuongX } from './xuong.js';
import { Trung } from './trung.js';
import { sat, damp, ease, lerp, clamp, smooth, TAU } from '../core/math.js';

const CHU = ['RẮC', 'RỐP', 'CỤP', 'RẮC', 'CRẮC', 'RỘP', 'RỤP'], XSANG = 0xc9f6ff, FPS = 30;
const VET = { drag: 2, shape: HINH.soi, sang: true, al: 0.8, floor: -9 };
const RUNG = [0, 0.35, 0.6, 0.9, 1.2];                        // rung ở tiếng cuối, theo bậc
const NAN = 0.14;                                              // RẮC 1-2 khớp: thế giới chạy tiếp rồi mà ô kính còn nán lại chừng này giây, cho kịp thấy đốt xương đã thẳng
/** Người chơi xin bớt rung thì bỏ luôn chớp trắng, hình âm bản và xoay máy quay. */
export const giamRung = () => !!window.__giamRung || (window.__rung ?? 1) < 0.5;
let truoc = null;                                              // cinema của ca trước, tự dọn khi sang ca mới

// ------------------------------------------------------------------ TẤM PHIM
const VPHU = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }';
const FPHIM = `precision highp float; ${XK} uniform float uTime, uDpr, uKhung, uNgoai, uBat, uLan, uAm; uniform vec2 uRes; uniform sampler2D uNhan;
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main(){ vec2 px = gl_FragCoord.xy, g = px - uRes * 0.5; float nho = min(uRes.x, uRes.y), u = max(uDpr, nho / 720.0), k = xk(); vec2 e = px / uRes - 0.5;
  // nền phim: sáng nhẹ ở giữa như đang gắn trên hộp đèn, tối hẳn ở góc; có mây mờ của mô mềm
  float toi = smoothstep(0.04, 0.46, dot(e, e) * 1.25), may = vn(g / nho * 3.2 + 7.0) * 0.6 + vn(g / nho * 7.5 + 3.0) * 0.4;
  vec3 c = mix(vec3(0.030, 0.128, 0.160), vec3(0.003, 0.014, 0.020), toi) * (0.55 + 0.75 * may);
  c += (h(floor(px / (1.5 * u)) + floor(uTime * 15.0) * 19.0) - 0.5) * (0.030 + 0.035 * may);                    // hạt phim
  float cot = floor(px.x / (1.5 * u)); c += step(0.988, h(vec2(cot, 5.0))) * 0.030 * (0.5 + 0.5 * vn(vec2(cot, px.y / (90.0 * u))));  // vệt con lăn
  c *= 0.955 + 0.045 * sin(px.y / (1.4 * u) * 3.14159);
  c += vec3(0.10, 0.32, 0.36) * exp(-pow((px.y / uRes.y - uLan) * 9.0, 2.0)) * step(0.0, uLan) * 0.7;               // vạch quét chạy qua
  // khung phim: bo góc, vạch đo, dấu cộng, chữ R / L, nhãn bệnh nhân
  float le = 13.0 * u, bo = 16.0 * u; vec2 q = abs(g) - (uRes * 0.5 - le) + bo; float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - bo, K = uKhung;
  c = mix(c, vec3(0.0, 0.006, 0.009), smoothstep(-0.5 * u, 0.8 * u, sd) * K); c += vec3(0.24, 0.46, 0.52) * smoothstep(1.3 * u, 0.3 * u, abs(sd)) * K * 0.85;
  float vy = (px.y - uRes.y * 0.5) / (11.0 * u), iy = floor(vy + 0.5), ty = step(abs(fract(vy + 0.5) - 0.5) * 11.0, 0.62) * step(abs(iy), 15.0), dai = mod(iy, 5.0) == 0.0 ? 13.0 : 7.0, xt = uRes.x - le - px.x;
  c += vec3(0.45, 0.80, 0.86) * ty * step(5.0 * u, xt) * step(xt, (5.0 + dai) * u) * K * 0.55;
  vec2 gc = abs(g) - uRes * vec2(0.30, 0.31); float cong = max(step(abs(gc.x), 0.7 * u) * step(abs(gc.y), 6.0 * u), step(abs(gc.y), 0.7 * u) * step(abs(gc.x), 6.0 * u)); c += vec3(0.30, 0.60, 0.66) * cong * K * 0.6;
  vec2 nh = (px - vec2(le + 15.0 * u, le + 11.0 * u)) / (vec2(250.0, 78.0) * u); if (nh.x > 0.0 && nh.x < 1.0 && nh.y > 0.0 && nh.y < 1.0) c += vec3(0.62, 0.92, 0.96) * texture2D(uNhan, vec2(nh.x * 0.8, nh.y)).a * K * 0.75;
  vec2 cr = (px - vec2(le + 34.0 * u, uRes.y * 0.60)) / (17.0 * u) * 0.5 + 0.5, cl = (px - vec2(uRes.x - le - 40.0 * u, uRes.y * 0.60)) / (17.0 * u) * 0.5 + 0.5;
  if (cr.x > 0.0 && cr.x < 1.0 && cr.y > 0.0 && cr.y < 1.0) c += vec3(0.8, 1.0, 1.0) * texture2D(uNhan, vec2(0.8 + cr.x * 0.1, 0.375 + cr.y * 0.625)).a * K * 0.8; if (cl.x > 0.0 && cl.x < 1.0 && cl.y > 0.0 && cl.y < 1.0) c += vec3(0.8, 1.0, 1.0) * texture2D(uNhan, vec2(0.9 + cl.x * 0.1, 0.375 + cl.y * 0.625)).a * K * 0.8;
  c *= uBat; c = mix(c, vec3(0.90, 0.985, 1.0) * (1.0 - 0.16 * toi) - c * 0.9, uAm);                                  // âm bản: phim trắng, nét đen
  // viền ô kính: một nét sáng mảnh, quầng ở trong, vài vạch khắc
  float dL = distance(px, uL.xy), v = uX * step(uL.z, 9e4), net = (1.0 - smoothstep(1.1 * u, 2.6 * u, abs(dL - uL.z + 2.0 * u))) * v, hao = exp(-abs(dL - uL.z) / (13.0 * u)) * v; float go = atan(px.y - uL.y, px.x - uL.x) / 6.28318 * 48.0, kh = step(abs(fract(go) - 0.5), 0.07) * step(uL.z - 11.0 * u, dL) * step(dL, uL.z - 3.0 * u) * v;
  c += vec3(0.30, 0.74, 0.84) * (hao * 0.55 + kh * 0.5); float a = mix(uNgoai * uX, 0.93, k); c = mix(c, vec3(0.90, 1.0, 1.0), net); a = max(a, max(net, hao * 0.42 * (1.0 - k))); gl_FragColor = vec4(c, a); }`;
const FCHOP = 'precision mediump float; uniform float uTrang, uToi, uBk; uniform vec2 uDiem; void main(){ float d = distance(gl_FragCoord.xy, uDiem) / uBk, t = uToi * smoothstep(0.55, 1.7, d), w = uTrang * exp(-d * 1.15); gl_FragColor = vec4(mix(vec3(0.0, 0.008, 0.012), vec3(0.93, 1.0, 1.0), w / max(1e-4, w + t)), clamp(w + t, 0.0, 1.0)); }';

export class Cinema {
  constructor(stage, fx, cv) {
    truoc?.dispose(); truoc = this; this.st = stage; this.fx = fx; this.cv = cv; this.c = null; this.nhay = null; this.k = 0; this.trang = 0; this.am = 0; this.toi = 0; this.sp = {};
    this.pos = new THREE.Vector3(); this.look = new THREE.Vector3(); this.dP = new THREE.Vector3(); this.dL = new THREE.Vector3(); this.xg = new XuongX(stage, cv); this.tr = new Trung(stage, fx, cv); this.dungPhim();
    if (cv.kR) cv.kR.renderOrder = 4; if (cv.link) cv.link.renderOrder = 3; G.uX.value = 0;   // vòng đếm giờ và dây nối nằm dưới phim (phim ở 4.5)
  }
  dungPhim() {
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const u = this.u = { uX: G.uX, uL: G.uL, uAm: G.uAm, uTime: { value: 0 }, uDpr: { value: 1 }, uKhung: { value: 0 }, uNgoai: { value: 0 }, uBat: { value: 1 }, uLan: { value: -1 }, uRes: { value: new THREE.Vector2(1, 1) }, uNhan: { value: this.veNhan() } }, v = this.v = { uTrang: { value: 0 }, uToi: { value: 0 }, uBk: { value: 200 }, uDiem: { value: new THREE.Vector2() } };
    const mk = (f, uniforms, thu, o = {}) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VPHU, fragmentShader: f, uniforms, transparent: true, depthTest: false, depthWrite: false, ...o })); m.frustumCulled = false; m.renderOrder = thu; m.visible = false; this.st.scene.add(m); return m; };
    this.phim = mk(FPHIM, u, 4.5); this.phim.onBeforeRender = r => { r.state.buffers.depth.setMask(true); r.clearDepth(); };   // quên chiều sâu của cảnh vật để xương nằm trong thịt vẫn hiện đủ
    this.chop = mk(FCHOP, v, 20);
  }
  /** Nhãn dán trên phim: tên phòng khám, bệnh nhân, bệnh; và hai chữ chì R / L. */
  veNhan() {
    const d = this.cv.b.def, F = '"Baloo 2", system-ui, sans-serif'; return canvasTex(640, 160, g => {
      g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.font = `700 25px ${F}`; g.fillText('PHÒNG KHÁM RẮC!', 0, 28); g.font = `700 47px ${F}`; g.fillText(`BN${d.so || ''}  ${d.ten || ''}`, 0, 82, 505); g.font = `500 28px ${F}`; g.fillText(d.benh || '', 0, 122, 505); g.fillRect(0, 141, 505, 3);
      g.textAlign = 'center'; g.font = `700 52px ${F}`; g.lineWidth = 5; g.strokeStyle = '#fff'; for (const [s, x] of [['R', 544], ['L', 608]]) { g.fillText(s, x, 68); g.strokeRect(x - 27, 22, 54, 58); }
    });
  }

  on(e, w) {
    this.tr.on(e, w); const n = e.node != null ? w.boss.sk.nodes[e.node] : null;
    switch (e.type) {
      case 'leap': this.nhayLen(e, w, n); break;
      case 'crackStart': this.batDau(e, w, n); break;
      case 'crackHit': this.keu(e, w, n); break;
      case 'crackEnd': this.xong(e, w); break;
      case 'win': this.an = 2.4; break;
    }
  }

  // ---------------------------------------------------------------- NHẢY ĐẠP
  nhayLen(e, w, n) {
    const f = this.fx, N = w.boss.sk.wave(n.i, w.mods.chainJump).length, y = this.cv.top(n); this.nhay = { t: 0, n, N, vet: 0 }; f.tatChu();
    f.burst(e.x, 0.2, e.z, { n: 9, color: [0xffffff, 0xe6ddd2], speed: 6, up: 1.6, s0: 0.95, s1: 0.25, al: 0.85, shape: HINH.khoi, life: 0.42, drag: 4 }); f.ring(e.x, e.z, { r0: 0.4, r1: 2.4, dur: 0.28, color: 0xffffff, w: 0.3 });
    this.nham = [f.tam({ hinh: TAM.nham, nam: true, x: n.x, y: y + 0.12, z: n.z, s0: n.r * 3.2, s1: n.r * 1.25, dur: 0.42, color: MAU.chin, vr: 5, giu: 0.95, sang: false, theo: n }), f.tam({ hinh: TAM.bong, nam: true, x: n.x, y: y + 0.08, z: n.z, s0: n.r * 0.35, s1: n.r * 1.05, dur: 0.42, color: 0x140a18, al: 0.6, sang: false, giu: 0.98, vao: 0.28, theo: n })];
  }
  /** Trong lúc bay: vệt gió theo người, máy quay lao xuống gần để người vọt lên sát ống kính. Chuỗi càng dài càng gần. */
  dangBay(dt, w) {
    const q = this.nhay, p = w.player, st = this.st, f = this.fx, n = q.n; q.t += dt; if (!p.leap && q.t > 0.05) { this.nhay = null; return 0; } const u = sat(q.t / 0.36), roi = u > 0.62;
    for (q.vet += dt * (roi ? 110 : 60); q.vet > 1; q.vet--) f._hat(VET, p.x + (Math.random() - 0.5) * 1.5, p.y + 0.9 + (roi ? 1.2 : -0.5) + Math.random() * 1.4, p.z + (Math.random() - 0.5) * 1.1, 0, roi ? -20 : 13, 0, 0.13, roi ? 2.8 : 1.8, 0.5, 0, 0, 0xffffff);
    const m = q.N >= 6 || w.boss.finale ? 0.44 : q.N >= 3 ? 0.34 : 0.1, D = st.dist * (1 - m), pi = st.pitch + 0.03; this.dL.set(lerp(p.x, n.x, 0.6), 1.3 + p.y * 0.18, lerp(p.z, n.z, 0.6)); this.dP.set(this.dL.x, this.dL.y + Math.sin(pi) * D, this.dL.z + Math.cos(pi) * D); return (q.N >= 3 ? 0.9 : 0.5) * (giamRung() ? 0.4 : 1);
  }

  // ---------------------------------------------------------------- MỞ ĐẦU: vừa nện xuống
  batDau(e, w, n) {
    const f = this.fx, st = this.st, H = e.hits, bac = e.full ? 4 : e.n >= 6 ? 3 : e.n >= 3 ? 2 : 1, y = this.cv.top(n); this.nhay = null; for (const q of this.nham || []) q.song = false; this.nham = null;
    this.c = { t: 0, n: e.n, bac, full: e.full, H, k: 0, tu: n, cur: n, tC: H[H.length - 1].t, dur: e.dur + (bac === 1 ? NAN : 0), R: 0, V: 0, Rd: 3.1 + 0.7 * Math.min(2, e.n), x: n.x, y: n.y, z: n.z };
    f.tatChu(true); f.le.tren = bac >= 2 ? 0.035 : 0.13; this.xg.chuanBi(e.node, H); this.xg.bat(true); this.xg.ha = 0.9; if (bac >= 2) this.tinhDuong(w);
    const J = this.cv.j; if (J?.[n.i]) { J[n.i].w.v += 8 + bac * 1.5; for (const k of w.boss.sk.adj[n.i]) J[k].w.v -= 4; }                     // thịt lõm bẹt ra rồi nảy lại
    if (bac > 1) f.tam({ hinh: TAM.bung, x: n.x, y: y + 0.2, z: n.z, s0: n.r * 1.2, s1: n.r * (2 + bac * 0.35), dur: 0.2, color: 0xffd95e, gan: 1.6 });      // đạp lẻ thì không lóe lúc nện: cả cú chỉ 0,3 giây, để dành cho đốt xương
    f.ring(n.x, n.z, { r0: n.r * 0.7, r1: n.r * (2.4 + bac * 0.6), dur: 0.36, color: 0xffffff, w: 0.6, y: 0.12 });
    f.burst(n.x, 0.25, n.z, { n: 8 + bac * 3, color: [0xffffff, 0xd8e6ea], speed: 7 + bac * 1.5, up: 2.2, r: n.r * 0.7, s0: 0.9, s1: 0.25, al: 0.75, shape: HINH.khoi, life: 0.5, drag: 4 }); st.shake(0.28 + bac * 0.09); st.punch(0.05 + bac * 0.025);
  }
  /** Biết trước giờ kêu của từng đốt nên máy quay lia sẵn tới, không phải đuổi theo: đường đi được làm mượt hai chiều. */
  tinhDuong(w) {
    const c = this.c, st = this.st, N = w.boss.sk.nodes, P = c.H.map(h => ({ t: h.t, n: N[h.i] })), doc = st.portrait, lon = c.bac >= 3, tC = c.tC, tT = P.length > 1 ? P[P.length - 2].t : 0, M = Math.ceil(c.dur * FPS) + 2;
    let mx = 0, mz = 0, xx = 0, zz = 0, xz = 0; for (const p of P) { mx += p.n.x / P.length; mz += p.n.z / P.length; } for (const p of P) { const a = p.n.x - mx, b = p.n.z - mz; xx += a * a; zz += b * b; xz += a * b; }
    // xoay nhẹ cho chuỗi xương nằm dọc cạnh dài màn hình, tối đa ~26 độ; lệch quá nhiều thì thôi. Góc tăng từ từ suốt chuỗi và về 0 trong đoạn kết, để không chóng mặt
    const phi = 0.5 * Math.atan2(2 * xz, xx - zz); let az = doc ? -phi - Math.PI / 2 : -phi; az -= Math.round(az / Math.PI) * Math.PI; const max = giamRung() ? 0 : lon ? 0.46 : 0.26; az = clamp(az, -max, max) * (1 - smooth(sat((Math.abs(az) - 0.95) / 0.5)));
    const pi = doc ? 1.08 : lerp(1.05, lon ? 0.80 : 0.9, Math.abs(Math.cos(phi + az))), tv = Math.tan(st.cam.fov * Math.PI / 360), ty = tv * (doc ? 0.70 : 0.72), tx = tv * st.cam.aspect * 0.84, G1 = { sa: 0, ca: 1, sp: 0, cp: 0 };
    const goc = (a, p) => { G1.sa = Math.sin(a); G1.ca = Math.cos(a); G1.sp = Math.sin(p); G1.cp = Math.cos(p); }, can = (lx, lz, n, le = 1) => { const { sa, ca, sp, cp } = G1, x = n.x - lx, y = n.y - 1.3, z = n.z - lz, X = Math.abs(x * ca - z * sa), Y = Math.abs(-x * sa * sp + y * cp - z * ca * sp), F = -(x * sa * cp + y * sp + z * ca * cp), m = n.r * 1.25 * le; return Math.max((X + m) / tx, (Y + m) / ty) - F; };
    const mang = () => new Float32Array(M), A = { x: mang(), z: mang(), d: mang(), a: mang(), p: mang() }, gan = st.dist * (lon ? (doc ? 0.6 : 0.5) : doc ? 0.74 : 0.64), kq = Math.max(0.2, c.dur - tC - 0.12);
    for (let j = 0; j < M; j++) { const t = j / FPS, k = smooth(sat(t / Math.max(0.55, tC * 0.95))) * (1 - smooth(sat((t - tC) / kq))); A.a[j] = az * k; A.p[j] = lerp(st.pitch, pi, k); }
    for (let j = 0; j < M; j++) { const t = Math.min(j / FPS, tC); let s = 0, x = 0, z = 0; for (const p of P) { const q = (p.t - t) / 0.17, g = Math.exp(-q * q) + 1e-7; s += g; x += p.n.x * g; z += p.n.z * g; } x /= s; z /= s; let d = gan; goc(A.a[j], A.p[j]); for (const p of P) if (p.t > t - 0.15 && p.t < t + 0.24) d = Math.max(d, can(x, z, p.n)); A.x[j] = x; A.z[j] = z; A.d[j] = d; }
    const muot = (a, sg) => { const o = mang(), r = Math.ceil(sg * 2.6); for (let j = 0; j < M; j++) { let s = 0, v = 0; for (let q = -r; q <= r; q++) { const g = Math.exp(-(q * q) / (2 * sg * sg)); s += g; v += g * a[clamp(j + q, 0, M - 1)]; } o[j] = v / s; } return o; }; A.x = muot(A.x, 3.4); A.z = muot(A.z, 3.4); A.d = muot(A.d, 3.8);
    for (const p of P) { const j = Math.round(p.t * FPS); goc(A.a[j], A.p[j]); const d = can(A.x[j], A.z[j], p.n) - A.d[j]; if (d > 0) for (let q = -8; q <= 8; q++) if (A.d[j + q] !== undefined) A.d[j + q] += d * Math.exp(-q * q / 22); }     // chắc chắn thấy đốt đang kêu
    // sau tiếng cuối: bật ra xa cho thấy cả bộ xương thẳng thớm. Thân ngang thì chữ ở trên, thân dọc thì chữ đứng một bên
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const all = lon ? N : P.map(p => p.n); for (const n of all) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); z0 = Math.min(z0, n.z); z1 = Math.max(z1, n.z); } const lx = (x0 + x1) / 2, lz = (z0 + z1) / 2, sp = Math.sin(st.pitch); let dA = 0; goc(0, st.pitch); for (const n of all) dA = Math.max(dA, can(lx, lz, n, 0.8));
    const ben = c.ben = lon && !doc && (z1 - z0) * sp > (x1 - x0) * 0.75; dA = clamp(dA * (lon && !ben ? 1.12 : 1.03), gan, st.dist * (lon ? doc ? 1.75 : 1.2 : 1.05)); const ox = ben ? 0.26 * dA * tv * st.cam.aspect : 0, oz = lon && !ben ? -(doc ? 0.14 : 0.27) * dA * tv / Math.max(0.5, sp) : 0;
    for (let j = 0; j < M; j++) { const t = j / FPS; if (t > tT && t <= tC) A.d[j] *= 1 - 0.13 * smooth(sat((t - tT) / Math.max(0.05, tC - tT))); else if (t > tC) { const u = ease.outCubic(sat((t - tC) / (lon ? 0.6 : 0.45))); A.d[j] = lerp(A.d[j] * 0.88, dA, u); A.x[j] = lerp(A.x[j], lx + ox, u); A.z[j] = lerp(A.z[j], lz + oz, u); } } c.duong = A; c.M = M;
  }

  // ---------------------------------------------------------------- TỪNG ĐỐT KÊU
  keu(e, w, n) {
    const c = this.c, f = this.fx, st = this.st, giam = giamRung(); if (!c) return; const u = e.n > 1 ? (e.k - 1) / (e.n - 1) : 1, cuoi = e.last, y = n.y + n.r * 0.35, bac = c.bac, r = n.r, h = c.H[e.k - 1], sau = c.H[e.k], nhip = sau ? sau.t - h.t : 1; c.k = e.k; c.cur = n; this.xg.no(e.node, bac === 1 ? 0.8 : cuoi ? 1.5 : 1);
    const m = st.cam.matrixWorld.elements, a = Math.cos(n.ang), b = Math.sin(n.ang), tx = a * m[0] + b * m[2], ty = a * m[4] + b * m[6], L = Math.hypot(tx, ty) || 1, ben = e.k % 2 ? 1 : -1; let px = -ty / L * ben, py = tx / L * ben; if (Math.abs(py) < 0.25) py = 0.25;   // hướng vuông góc với sống lưng, tính trên màn hình
    const huong = (sx, sy, k) => [(m[0] * sx + m[4] * sy) * k, (m[1] * sx + m[5] * sy) * k, (m[2] * sx + m[6] * sy) * k];
    // chớp: một ngôi sao nhọn, một lóe chữ thập, một vòng; tia bắn ra hai bên xương; mảnh văng
    const tre = bac === 1 ? 0.085 : 0, to = cuoi ? [0, 1.5, 2.3, 3.3, 3.8][bac] : nhip < 0.05 ? 1.2 : 1.5 + u * 0.4; f.tam({ hinh: TAM.bung, x: n.x, y, z: n.z, s0: r * (bac === 1 ? 1.15 : 1), s1: r * to, w: bac === 1 ? 0.8 : 0.5, al: bac === 1 ? 0.7 : 0.85, delay: tre, dur: cuoi ? 0.09 + bac * 0.045 : 0.12, color: cuoi ? 0xffe9a8 : 0x7fe4ff, gan: 1.6, nhanh: 1 }); f.tam({ hinh: TAM.loe, x: n.x, y, z: n.z, s0: r * 1.6, s1: r * (cuoi ? 2.6 + bac * 1.4 : 3.2 + u), dur: cuoi ? 0.18 + bac * 0.03 : 0.15, color: XSANG, al: bac === 1 ? 0.45 : 0.8, delay: tre, gan: 1.8, rot: Math.atan2(ty, tx), nhanh: 1 }); f.tam({ hinh: TAM.vong, x: n.x, y, z: n.z, s0: r * 0.9, s1: r * (cuoi ? 1.6 + bac * 1.25 : 1.9 + u * 0.7), dur: cuoi ? 0.22 + bac * 0.07 : 0.22, color: XSANG, w: cuoi ? 0.1 + bac * 0.11 : 0.14, al: cuoi ? 0.85 : 0.5, delay: tre * 0.5, gan: 1.2, nhanh: 1 });
    const so = cuoi ? 3 + bac : 3; for (let i = 0; i < so * 2; i++) { const s = i % 2 ? 1 : -1, g = (Math.random() - 0.5) * 1.1, q = huong(-ty / L * s * Math.cos(g) - tx / L * Math.sin(g), tx / L * s * Math.cos(g) - ty / L * Math.sin(g), (cuoi ? 14 + bac * 4 : 17) * (0.6 + Math.random() * 0.6)), o = r * 0.055; f.hat({ x: n.x + q[0] * o, y: y + q[1] * o, z: n.z + q[2] * o, vx: q[0], vy: q[1], vz: q[2], life: 0.17 + Math.random() * 0.14, s0: cuoi ? 1.6 + bac * 0.4 : 1.8, s1: 0.4, drag: 5, color: XSANG, shape: HINH.tia, sang: true, floor: -9 }); }
    f.burst(n.x, y, n.z, { n: cuoi ? 6 + bac * 7 : bac >= 2 ? 6 : 4, color: [0xffffff, XSANG, 0xa8dce8], speed: cuoi ? 6 + bac * 1.8 : 7, up: cuoi ? 7 + bac * 1.2 : 7, grav: 20, s0: 0.42, s1: 0.2, r: r * (bac === 1 ? 1.1 : 0.4), shape: HINH.xuong, life: 0.75, vr: 16 }); f.burst(n.x, y, n.z, { n: cuoi ? 4 + bac * 3 : 4, color: [0xffffff, 0xbfeffa], speed: cuoi ? 10 : 6, up: 6, grav: 18, s0: 0.3, s1: 0.1, r: r * (bac === 1 ? 1.1 : 0.3), shape: HINH.manh, life: 0.55, vr: 20 });
    if (cuoi) { st.shake(RUNG[bac]); st.punch(giam ? 0.03 : [0, 0.05, 0.08, 0.14, 0.18][bac]); } else { st.shake(0.16 + 0.17 * u + bac * 0.03); if (!giam) st.punch(0.018 + 0.014 * u); } if (c.bac === 2) { st.toScreen(c.x, c.y, c.z, this.sp); const { x, y: v, k } = this.sp; st.toScreen(n.x, n.y, n.z, this.sp); c.Rd = Math.max(c.Rd, Math.hypot(this.sp.x - x, this.sp.y - v) / k + 2.7 + 0.35 * e.k); c.V += 9; } else if (bac === 1) c.V += 5;
    // chữ: nhảy qua lại hai bên sống lưng, to dần (cỡ tính theo màn hình nên máy quay lùi xa vẫn đọc được); kêu quá dày thì bớt chữ
    st.toScreen(n.x, y, n.z, this.sp); const mpx = 1 / Math.max(4, this.sp.k), co = Math.max(Math.min(st.w, st.h), st.h * 0.6) * mpx;
    if (!cuoi) { if (c.t - (c.tChu ?? -1) > 0.085) { c.tChu = c.t; const cao = co * ((bac === 1 ? 0.095 : 0.085) + u * (bac >= 3 ? 0.125 : 0.075)), q = huong(px, py, r * 0.9 + cao * 0.85); f.text(CHU[(e.k - 1) % CHU.length], n.x + q[0], y + q[1], n.z + q[2], { size: cao, color: '#c9f6ff', dur: 0.42 + (bac >= 3 ? 0.08 : 0), vy: py * 0.9, vx: px * 0.5, tilt: -px * 0.16 + (Math.random() - 0.5) * 0.12 }); } }
    else if (bac <= 2) { const cao = co * (e.n === 1 ? 0.115 : 0.13 + e.n * 0.017), q = huong(0, 1, r * 1.1 + cao * 0.62); f.text(e.n > 1 ? `RẮC x${e.n}!` : 'RẮC!', n.x + q[0], y + q[1], n.z + q[2], { size: cao, dur: e.n === 1 ? 0.5 : 0.8, vy: cao * 0.2, tilt: (Math.random() - 0.5) * 0.18, kieu: 'nen', delay: e.n === 1 ? 0.12 : 0.09 }); }   // đốt bật thẳng trước, chữ ập vào sau
    else {                                                                                  // tiếng cuối của chuỗi lớn: hình âm bản, chớp trắng, chữ đầy màn hình, sóng trắng chạy hết thân
      this.am = giam ? 0 : bac === 4 ? 0.09 : 0.06; this.trang = giam ? 0.25 : bac === 4 ? 1 : 0.85; this.dT = { x: n.x, y, z: n.z }; const s = st.portrait ? 0.62 : c.ben ? 0.92 : 1, cx = c.ben ? 0.46 : 0, cy = st.portrait ? 0.5 : c.ben ? 0.2 : 0.52; f.text(bac === 4 ? 'RẮẮẮC!' : 'RẮẮC!', cx, cy, 0, { man: true, kieu: 'nen', size: (bac === 4 ? 0.40 : 0.31) * s, dur: bac === 4 ? 1.12 : 0.72, delay: bac === 4 ? 0.17 : 0.13, tilt: -0.055, vy: 0 }); f.text(e.n + ' khớp một phát!', cx, cy - (bac === 4 ? 0.36 : 0.28) * s, 0, { man: true, manh: true, font: 'Baloo 2', size: 0.105 * s, color: '#ffffff', dur: bac === 4 ? 0.98 : 0.6, delay: bac === 4 ? 0.31 : 0.25, tilt: -0.055, vy: 0 });
      const N = w.boss.sk.nodes, dm = Math.max(...N.map(q => Math.hypot(q.x - n.x, q.z - n.z))) || 1; for (const q of N) this.xg.hen(q.i, 0.05 + 0.42 * Math.hypot(q.x - n.x, q.z - n.z) / dm); let sx = 0, sz = 0; for (const q of N) { sx += q.x / N.length; sz += q.z / N.length; } if (!giam) f.tam({ hinh: TAM.tia, x: sx, y: 0.6, z: sz, s0: 5, s1: bac === 4 ? 17 : 12, dur: bac === 4 ? 1.1 : 0.7, color: 0x5fd0e6, al: 0.4, vr: 0.35, gan: 0, delay: 0.05 });
    }
  }

  // ---------------------------------------------------------------- KẾT: màu ùa về, vết đau tan ra thành dầu
  xong(e, w) {
    const c = this.c, f = this.fx, st = this.st, N = w.boss.sk.nodes; if (c && c.bac === 1) c.du = NAN; else this.c = null; f.le.tren = 0.13; const bac = c ? c.bac : 1; f.ring(e.x, e.z, { r0: 1, r1: e.R, dur: 0.5, color: MAU.khoi, w: 0.7, y: 0.1, sang: false, al: 0.9 }); if (bac >= 2) f.ring(e.x, e.z, { r0: 0.5, r1: e.R * 0.8, dur: 0.6, color: 0xbff7e2, w: 0.5, y: 0.12, delay: 0.07 });
    for (const h of c?.H || []) { const n = N[h.i], y = this.cv.top(n); f.burst(n.x, y, n.z, { n: bac >= 3 ? 5 : 4, color: [MAU.khoi, 0xbff7e2, 0xffffff], speed: 4, up: 6, s0: 0.34, r: n.r * 0.5, shape: HINH.dom, life: 0.7, grav: 7 }); f.tam({ hinh: TAM.vong, nam: true, x: n.x, y: y + 0.1, z: n.z, s0: n.r * 0.3, s1: n.r * 1.7, dur: 0.4, color: MAU.khoi, w: 0.3, delay: h.k * 0.012 }); }
    for (const [x, z] of e.tan || []) f.burst(x, 1, z, { n: 5, color: [0xff8a9c, MAU.khoi, 0xffffff], speed: 3.5, up: 4, s0: 0.36, shape: HINH.dom, life: 0.4, grav: 6 });
    if (bac >= 3) { st.shake(bac === 4 ? 0.95 : 0.55); this.trang = Math.max(this.trang, giamRung() ? 0.1 : 0.42); }
  }

  // ---------------------------------------------------------------- MỖI KHUNG
  update(dt, w) {
    const c = this.c, st = this.st, px = st.q.px, W = st.w * px, H = st.h * px, cheo = Math.hypot(W, H), u = this.u, giam = giamRung(); this.fx.motChu = w.mode === 'play'; this.fx.tg = w.mode === 'crack' ? 1 : w.hitstop > 0 ? 0.06 : w.slowmo.t > 0 ? 0.25 + 0.75 * w.slowmo.f : 1; this.tr.update(dt, w); let kT = 0;
    if (c) {
      if (c.du > 0 && (c.du -= dt) <= 0) { this.c = null; return this.update(0, w); } c.t = w.crack ? w.crack.t : c.t + dt; const t = c.t, con = c.dur - t, p = c.bac >= 3 && t > c.tC ? w.player : c; this.xg.update(dt, w, t); G.uX.value = 1; st.toScreen(p.x, p === c ? c.y : 1.2, p.z, this.sp); const mx = this.sp.x * px, my = (st.h - this.sp.y) * px, k = this.sp.k * px; let R;
      if (c.bac >= 3) { const v = ease.outCubic(sat(t / 0.17)), d = smooth(sat(1 - con / 0.17)); R = d > 0 ? cheo * 1.05 * (1 - d) * (1 - d) : v < 1 ? cheo * 1.1 * v : 1e6; }                                     // phủ kín, lúc hết thì khép lại quanh người chơi
      else { const dong = c.bac === 2 ? 0.16 : 0.12, d = sat(1 - con / dong), mo = c.Rd * (c.bac === 1 ? 1 : 1); c.V += ((mo - c.R) * 900 - c.V * 38) * Math.min(dt, 1 / 60); c.R = Math.max(0, c.R + c.V * Math.min(dt, 1 / 60)); if (c.bac === 2) { c.x = damp(c.x, lerp(c.tu.x, c.cur.x, 0.5), 9, dt); c.y = damp(c.y, lerp(c.tu.y, c.cur.y, 0.5), 9, dt); c.z = damp(c.z, lerp(c.tu.z, c.cur.z, 0.5), 9, dt); } R = c.R * k * (1 - d * d * d); }
      G.uL.value.set(mx, my, Math.max(0.01, R), 2.5 * px); const lang = c.bac >= 3 && c.H.length > 1 ? sat((t - c.H[c.H.length - 2].t - 0.05) / 0.1) * (t < c.tC ? 1 : 0) : 0; this.toi = lang * (c.bac === 4 ? 0.94 : 0.82);
      if (lang > 0) { const n = w.boss.sk.nodes[c.H[c.H.length - 1].i]; st.toScreen(n.x, n.y, n.z, this.sp); this.v.uDiem.value.set(this.sp.x * px, (st.h - this.sp.y) * px); this.v.uBk.value = n.r * 1.9 * this.sp.k * px; if (!c.hut) { c.hut = true; this.fx.tatChu(); this.fx.tam({ hinh: TAM.hut, x: n.x, y: n.y + 0.4, z: n.z, s0: n.r * 5.5, s1: n.r * 4.2, dur: c.tC - t + 0.02, color: XSANG, al: 0.8, gan: 1.6, giu: 0.95, vao: 0.05 }); } }   // lặng: cả phim tối lại, chỉ còn đốt cuối
      u.uTime.value += lang > 0.5 ? 0 : dt; u.uKhung.value = c.bac >= 3 ? sat((t - 0.08) / 0.12) : 0; u.uNgoai.value = c.bac === 2 ? 0.34 : 0.12; u.uBat.value = c.bac >= 3 && t < 0.22 && !giam ? 0.55 + 0.75 * Math.abs(Math.sin(t * 38)) : 1; u.uLan.value = c.bac >= 3 && t < 0.42 ? 1.15 - t / 0.42 * 1.4 : -1; u.uDpr.value = px; u.uRes.value.set(W, H); this.phim.visible = true; if (this.cv.kn) this.cv.kn.visible = R < 9e5;
      if (c.bac >= 2 && c.duong) { const A = c.duong, j = clamp((t + 0.045) * FPS, 0, c.M - 1.001), i = j | 0, g = j - i, d = lerp(A.d[i], A.d[i + 1], g), x = lerp(A.x[i], A.x[i + 1], g), z = lerp(A.z[i], A.z[i + 1], g), a = lerp(A.a[i], A.a[i + 1], g), p1 = lerp(A.p[i], A.p[i + 1], g), cp = Math.cos(p1) * d; this.dL.set(x, 1.3, z); this.dP.set(x + Math.sin(a) * cp, 1.3 + Math.sin(p1) * d, z + Math.cos(a) * cp); kT = (c.bac >= 3 ? 1 : 0.85) * (giam ? 0.55 : 1) * (1 - 0.75 * smooth(sat(1 - con / 0.26))); }
    } else if (this.phim.visible) { this.phim.visible = false; if (this.cv.kn) this.cv.kn.visible = true; this.xg.bat(false); G.uX.value = 0; G.uL.value.z = 1e6; this.toi = 0; }
    if (this.nhay && !c) kT = this.dangBay(dt, w); const bay = !!this.nhay; if (this.cv.kR) this.cv.kR.visible = this.cv.link.visible = !bay;      // đang bay thì giấu vòng đếm giờ, khỏi che người
    // hòa máy quay phim vào máy quay thường
    if (kT > 0) { if (this.k < 0.01) { this.pos.copy(st.pos); this.look.copy(st.lookP); } const v = 1 - Math.exp(-16 * dt); this.pos.lerp(this.dP, v); this.look.lerp(this.dL, v); } this.k = damp(this.k, kT, kT > this.k ? 13 : 8.5, dt); if (this.k > 0.01) { (this.cine ||= { pos: this.pos, look: this.look, k: 0 }).k = this.k; st.cine = this.cine; } else { this.k = 0; st.cine = null; }
    // các lớp phủ trên cùng: âm bản, chớp trắng, tối quanh đốt cuối
    this.am = Math.max(0, this.am - dt); G.uAm.value = this.am > 0 ? 1 : 0; this.trang = this.trang < 0.01 || this.am > 0 ? this.trang * (this.am > 0 ? 1 : 0) : damp(this.trang, 0, 11, dt); this.v.uTrang.value = this.am > 0 ? 0 : this.trang; this.v.uToi.value = this.toi; if (this.toi <= 0 && this.dT) { st.toScreen(this.dT.x, this.dT.y, this.dT.z, this.sp); this.v.uDiem.value.set(this.sp.x * px, (st.h - this.sp.y) * px); this.v.uBk.value = cheo * 0.32; } this.chop.visible = this.v.uTrang.value > 0.01 || this.toi > 0.01;
    if (this.an > 0) { this.an -= dt; this.anMung(dt, w); }
  }
  /** Khỏi hẳn: giấy màu rơi, đốm xanh bay lên từ dọc sống lưng. */
  anMung(dt, w) {
    this.nhipAn = (this.nhipAn || 0) + dt * 60; const f = this.fx, N = w.boss.sk.treat; while (this.nhipAn > 1) { this.nhipAn -= 1; const n = N[(Math.random() * N.length) | 0], M4 = [0xffc21a, 0x2fe0a5, 0xffffff, 0x7fe4ff, 0xffd98a]; f.hat({ x: n.x + (Math.random() - 0.5) * 9, y: 9 + Math.random() * 3, z: n.z + (Math.random() - 0.5) * 7, vx: (Math.random() - 0.5) * 3, vy: -1, vz: (Math.random() - 0.5) * 3, grav: 3, drag: 1.4, life: 2.2, s0: 0.5, s1: 0.45, fade: 0.8, vr: 5 + Math.random() * 6, color: M4[(Math.random() * 5) | 0], shape: HINH.giay }); if (Math.random() < 0.4) f.hat({ x: n.x + (Math.random() - 0.5) * n.r, y: n.y + n.r, z: n.z + (Math.random() - 0.5) * n.r, vy: 2.5 + Math.random() * 2, drag: 0.6, life: 1.1, s0: 0.3, s1: 0, color: MAU.khoi, shape: HINH.dom, sang: true }); }
  }
  dispose() { this.st.cine = null; G.uX.value = G.uAm.value = 0; G.uL.value.z = 1e6; this.xg.dispose(); for (const m of [this.phim, this.chop]) { this.st.scene.remove(m); m.material.dispose(); } this.geo.dispose(); this.u.uNhan.value.dispose(); if (truoc === this) truoc = null; }
}
