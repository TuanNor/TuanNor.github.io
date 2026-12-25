// Sân BN2 — ngã tư đêm mưa. Hai cột đèn đổi màu thật theo boss.d.den; bóng đèn khác nhau cả hình lẫn vị trí. (Studio Xanh - họa sĩ giữ)
import { THREE, G, XK, toon, flat } from '../toon.js';
import { Roi, khoiTinh, dat, cau, nhong, hop, tru, vanh, ong, tam, chom, dung } from '../roi.js';
import { bangHieu, manMua, doiTroi, vienTan } from '../xanhkit.js';
import { HINH } from '../fx.js';
import { damp, sat, smooth, TAU } from '../../core/math.js';

const MAUDEN = { xanh: 0x35e08a, vang: 0xffc21a, do: 0xff3355, chop: 0xffc21a };
// Mặt đường vẽ bằng công thức: sắc nét ở mọi cỡ màn hình. Đường ngang |z|<5, đường dọc |x|<7,8.
const NEN = `
  vec2 p = vW; vec2 a = abs(p); float dx = 7.8, dz = 5.0; float via = step(dx, a.x) * step(dz, a.y); float px = fwidth(p.x) + fwidth(p.y);
  #define B(v, lo, hi) (smoothstep((lo) - px, (lo) + px, v) * (1.0 - smoothstep((hi) - px, (hi) + px, v)))
  vec3 duong = vec3(0.034, 0.038, 0.142), c = duong; float n1 = nhieu(p * 0.55), n2 = nhieu(p * 2.1 + 7.0); c *= 0.94 + 0.12 * step(0.5, n2 * 0.6 + n1 * 0.4);
  float son = 0.0;
  son = max(son, B(a.x, 8.7, 11.5) * step(a.y, 4.5) * B(fract(p.y / 1.5 + 0.5), 0.2, 0.8));                 // vạch đi bộ hai bên
  son = max(son, B(a.y, 5.9, 8.5) * step(a.x, 7.1) * B(fract(p.x / 1.6 + 0.5), 0.2, 0.8));                  // vạch đi bộ trên dưới
  float dung1 = max(B(a.x, 12.3, 12.85) * step(a.y, 4.6), B(a.y, 9.2, 9.75) * step(a.x, 7.3));               // vạch dừng
  float tim = max(B(a.y, -0.1, 0.11) * step(13.4, a.x) * B(fract(p.x / 3.2), 0.0, 0.58), B(a.x, -0.1, 0.11) * step(10.3, a.y) * B(fract(p.y / 3.2), 0.0, 0.58));
  c = mix(c, vec3(0.36, 0.38, 0.72), son * (0.78 + 0.22 * step(0.36, n2))); c = mix(c, vec3(0.62, 0.65, 0.98) + uDo * 0.35, dung1); c = mix(c, vec3(0.42, 0.44, 0.78), tim);
  vec2 g = fract(p / 1.9); float ke = max(step(g.x, 0.035), step(g.y, 0.035)); vec3 vh = mix(vec3(0.078, 0.076, 0.215), vec3(0.052, 0.05, 0.155), ke); vh *= 0.95 + 0.1 * step(0.5, fract(sin(dot(floor(p / 1.9), vec2(12.98, 78.2))) * 43758.5)); c = mix(c, vh, via);
  float mep = max(B(a.x, dx - 0.02, dx + 0.42) * step(dz, a.y), B(a.y, dz - 0.02, dz + 0.42) * step(dx, a.x)); float so = step(0.5, fract((a.x + a.y) / 2.2)); c = mix(c, mix(vec3(0.30, 0.31, 0.66), vec3(0.62, 0.64, 0.95), so), mep);   // bó vỉa sọc sáng
  c *= 1.0 - 0.55 * (1.0 - via) * max(B(a.x, dx - 0.5, dx) * step(dz, a.y), B(a.y, dz - 0.5, dz) * step(dx, a.x));
  // vũng nước: soi đèn hiệu, có vòng mưa
  float vv = nhieu(p * vec2(0.30, 0.42) + vec2(3.7, 1.3)) * 0.82 + n1 * 0.18, vung = smoothstep(0.665, 0.68, vv) * (1.0 - via), vmep = smoothstep(0.65, 0.66, vv) * (1.0 - via) - vung;
  float soi = nhieu(vec2(p.x * 0.55 + sin(p.y * 1.7 + uTime * 1.4) * 0.10, 2.0)); vec3 neon = mix(vec3(0.03, 0.17, 0.42), vec3(0.17, 0.08, 0.42), smoothstep(0.35, 0.65, soi)); float vach = smoothstep(0.35, 0.8, nhieu(vec2(p.x * 1.6 + sin(p.y * 2.3 + uTime * 2.0) * 0.15, p.y * 0.18)));
  vec3 nuoc = mix(vec3(0.045, 0.06, 0.20), neon, 0.30 + 0.45 * vach); c = mix(c, nuoc, vung * 0.88); c = mix(c, vec3(0.30, 0.40, 0.80), vmep * 0.55);
  float mua = 0.0; for (int i = 0; i < 2; i++) { vec2 q = p * (0.62 + float(i) * 0.23) + float(i) * 5.3, o = floor(q); float h1 = fract(sin(dot(o, vec2(41.3, 289.1))) * 43758.5), h2 = fract(h1 * 91.7), t = fract(uTime * (0.8 + h2 * 0.5) + h1); vec2 f = fract(q) - 0.5 - (vec2(h1, h2) - 0.5) * 0.5; float r = length(f); mua += (1.0 - smoothstep(0.02, 0.05, abs(r - t * 0.3))) * (1.0 - t) * step(0.35, h2); }
  c += vec3(0.30, 0.36, 0.62) * mua * uMua * (0.28 + 0.55 * vung) * (1.0 - 0.4 * via);
  // quầng sáng dưới hai cột đèn: màu của bóng đang bật
  for (int i = 0; i < 2; i++) { float d = distance(p, uDen[i]); float q = pow(max(0.0, 1.0 - d / 4.6), 2.0); c += uMau * (q * 0.42 + vung * 0.55 * smoothstep(11.0, 0.0, d) * vach) * uSang; }
  c *= 1.0 - 0.45 * smoothstep(0.0, 1.0, max(a.x - 19.2, a.y - 13.2)) * step(0.0, max(a.x - 19.2, a.y - 13.2)); diffuseColor.rgb = c;`;
// Ba bầu trời: đang mưa, khuya hẳn (pha 3, chỉ còn đèn chớp vàng), tạnh mưa gần sáng (khi khỏi).
const TROI = { mua: { bg: 0x1c1f4d, nang: 0xd9dcff, kn: 2.35, troi: 0xb0b2ff, dat: 0x5a4a92, kt: 2.0 }, khuya: { bg: 0x0d1030, nang: 0xb9c6ff, kn: 1.7, troi: 0x8794e6, dat: 0x3a3270, kt: 1.75 }, sang: { bg: 0x5a4c98, nang: 0xffe3ea, kn: 2.7, troi: 0xd9c8ff, dat: 0x8a6aa8, kt: 2.1 } };
const NHIEU = 'float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float nhieu(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }\n';

/** Nhà ống mặt phố: thân, cửa sổ, ban công, mái tôn, chậu cây. */
function nhaOng(ds, x, w, h, mau, z0, lech) {
  const d = 7, z = z0 - d / 2, them = (geo, m, o = {}, e = {}) => ds.push({ geo: dat(geo, o), mau: m, ...e }); them(hop(w, h, d, 0.12, 1), mau, { x, y: h / 2, z }); them(hop(w + 0.5, 0.35, d + 0.4, 0.1, 0), 0x2a2358, { x, y: h + 0.1, z });
  const tang = Math.floor((h - 3.2) / 2.7); for (let t = 0; t < tang; t++) for (const s of w > 5 ? [-1, 1] : [0]) { const sang = (t * 3 + lech + s) % 4 !== 0, X = x + s * w * 0.24, Y = 4.7 + t * 2.7; them(hop(1.5, 1.7, 0.2, 0.05, 0), 0x231c4e, { x: X, y: Y, z: z0 + 0.03 }, { vien: false }); them(hop(1.25, 1.45, 0.22, 0.04, 0), sang ? ((t + lech) % 3 ? 0xffe9c9 : 0xcfe6ff) : 0x3d3a7a, { x: X, y: Y, z: z0 + 0.06 }, { vien: false, sang: sang ? 0.55 : 0 }); them(hop(0.08, 1.5, 0.26, 0.02, 0), 0x231c4e, { x: X, y: Y, z: z0 + 0.07 }, { vien: false }); if ((t + lech) % 2) { them(hop(2.0, 0.16, 0.95, 0.04, 0), 0x3a3172, { x: X, y: Y - 1.0, z: z0 + 0.5 }); them(hop(2.0, 0.09, 0.09, 0.02, 0), 0x8f88d8, { x: X, y: Y - 0.35, z: z0 + 0.92 }, { vien: false }); them(cau(0.3, 0.28, 0.28, 8, 6), 0x4f7f6a, { x: X + 0.6, y: Y - 0.68, z: z0 + 0.6 }, { vien: false }); } }
  them(hop(w * 0.82, 2.5, 0.2, 0.05, 0), (lech % 3) ? 0xffe2bd : 0x4a45a0, { x, y: 1.4, z: z0 + 0.04 }, { vien: false, sang: lech % 3 ? 0.4 : 0 }); if (lech % 3) for (const s of [-0.28, 0.02, 0.3]) them(hop(0.09, 2.5, 0.24, 0.02, 0), 0x4a3b86, { x: x + s * w, y: 1.4, z: z0 + 0.05 }, { vien: false });
  const st = 6; for (let i = 0; i < st; i++) them(hop(w * 0.92 / st, 0.12, 1.7, 0.03, 0), i % 2 ? 0xe8e6ff : [0x5a6be0, 0x9a5fd6, 0x3b9fd6][lech % 3], { x: x - w * 0.46 + (i + 0.5) * w * 0.92 / st, y: 2.95, z: z0 + 0.75, rx: 0.3 });
  if (lech % 2) { them(tru(0.62, 0.62, 1.3, 12), 0x9aa8e8, { x: x + w * 0.2, y: h + 1.2, z: z + 1.5 }); them(chom(0.62, 12, 4), 0x7f8ad8, { x: x + w * 0.2, y: h + 1.85, z: z + 1.5, sy: 0.5 }); } else them(hop(w * 0.5, 0.9, 1.4, 0.1, 0), 0x564aa0, { x: x - w * 0.12, y: h + 0.6, z: z + 1.2 });
}
function xeMay(ds, x, z, a, mau) { const c = Math.cos(a), s = Math.sin(a), T = (geo, m, o, e = {}) => { const g = dat(geo, o); ds.push({ geo: dat(g, { ry: -a, x, z }), mau: m, ...e }); }; for (const k of [-0.62, 0.66]) T(vanh(0.3, 0.12, 9, 5), 0x1f1a38, { x: k, y: 0.36 }); T(cau(0.62, 0.3, 0.26, 8, 6), mau, { x: -0.3, y: 0.78 }); T(hop(0.82, 0.16, 0.36, 0.07, 0), 0x2a2140, { x: -0.36, y: 1.06 }); T(hop(0.5, 0.12, 0.34, 0.05, 0), mau, { x: 0.26, y: 0.5 }); T(hop(0.16, 0.85, 0.34, 0.07, 0), mau, { x: 0.6, y: 0.86, rz: 0.22 }); T(tru(0.045, 0.045, 0.7, 5).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), 0x2a2140, { x: 0.48, y: 1.32 }); T(cau(0.13, 0.13, 0.13, 6, 4), 0xf2f0ff, { x: 0.72, y: 1.16 }, { sang: 0.4 }); }

export default {
  mood: { bg: 0x1c1f4d, fog: [50, 104], sun: { color: 0xd9dcff, k: 2.35, pos: [-7, 21, 11] }, hemi: { sky: 0xb0b2ff, ground: 0x5a4a92, k: 2.0 } },
  build({ grp, arena, stage, boss, world, fx }) {
    dung.fx = fx; const u = { uTime: G.uTime, uMau: { value: new THREE.Color() }, uSang: { value: 1 }, uMua: { value: 1 }, uDo: { value: 0 }, uDen: { value: [new THREE.Vector2(-9, -6), new THREE.Vector2(9, 6)] } };
    const nen = new THREE.Mesh(new THREE.PlaneGeometry(150, 130).rotateX(-Math.PI / 2), toon({ color: 0xffffff, rim: 0, extra: Object.assign(s => { Object.assign(s.uniforms, u); s.vertexShader = 'varying vec2 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position.xz;'); s.fragmentShader = 'varying vec2 vW; uniform float uTime, uSang, uMua, uDo; uniform vec3 uMau; uniform vec2 uDen[2];\n' + NHIEU + s.fragmentShader.replace('#include <color_fragment>', NEN); }, { key: 'nenb2' }) })); nen.receiveShadow = true; nen.position.z = -10; grp.add(nen); nen.geometry.translate(0, 0, 10); nen.position.z = 0;
    // phố bên kia đường, phía xa nên không che ai
    const ds = [], T = (geo, mau, o = {}, e = {}) => ds.push({ geo: dat(geo, o), mau, ...e }); let k = 0; for (const [x, w, h, m] of [[-27, 6.4, 12, 0x4b3f96], [-20.4, 5.6, 9.4, 0x5c49a8], [-14.4, 5.4, 13, 0x3f4aa6], [14.6, 5.8, 10.6, 0x4a3f9c], [20.8, 5.4, 13.6, 0x5b46a6], [27.2, 6.2, 9.8, 0x3d489e]]) nhaOng(ds, x, w, h, m, -15.4, ++k);
    for (const [x, w, h, m] of [[-6, 7.5, 11, 0x43398a], [2.2, 7, 14, 0x4b46a2], [9.4, 6.4, 10, 0x3c3f92]]) nhaOng(ds, x, w, h, m, -31, ++k);
    for (const s of [-1, 1]) { T(tru(0.16, 0.2, 8.4, 9), 0x6a63b8, { x: s * 11.4, y: 4.2, z: -14.4 }); T(hop(2.4, 0.16, 0.16, 0.04, 1), 0x6a63b8, { x: s * 11.4, y: 7.7, z: -14.4 }); for (let i = 0; i < 5; i++) T(ong([[s * 11.4 + (i - 2) * 0.5, 7.8, -14.4], [s * (17 + i), 6.1 + (i % 3) * 0.5, -14.6], [s * 26, 7.6 + i * 0.12, -14.4]], 0.035, 0.035, 8, 3), 0x120f2a, {}, { vien: false }); T(ong(Array.from({ length: 14 }, (_, i) => [s * 11.4 + Math.cos(i * 1.9) * 0.5, 7.0 + Math.sin(i * 1.3) * 0.35, -14.2 + Math.sin(i * 1.9) * 0.3]), 0.045, 0.045, 26, 3), 0x120f2a, {}, { vien: false }); }
    for (let i = 0; i < 9; i++) T(ong([[-11.4, 7.7 + i * 0.05, -14.4], [-3 + i, 5.7 + (i % 4) * 0.35, -14.6], [11.4, 7.7 + i * 0.05, -14.4]], 0.03, 0.03, 9, 3), 0x120f2a, {}, { vien: false });
    // mép sân: cọc tiêu nối dây, xe máy dựng, thùng rác, chậu cây (đều thấp)
    const coc = []; for (let x = -18; x <= 18; x += 4) if (Math.abs(x) < 7.5) coc.push([x, -13.9], [x, 13.9]); for (let z = -4; z <= 4; z += 2.7) coc.push([-19.8, z], [19.8, z]); for (const [x, z] of coc) { T(hop(0.62, 0.1, 0.62, 0.04, 0), 0x3a4bc8, { x, y: 0.06, z }); T(tru(0.09, 0.24, 0.92, 9), 0x5b7bff, { x, y: 0.55, z }); T(tru(0.135, 0.175, 0.22, 9), 0xf4f3ff, { x, y: 0.62, z }, { vien: false }); }
    const MX = [0x6fb7ff, 0xc77be8, 0xe9ddff, 0x5a6be0]; [[-18.2, -14.3, 1.5], [-16.7, -14.3, 1.6], [-15.3, -14.4, 1.45], [16.2, -14.3, 1.6], [17.7, -14.3, 1.5], [-20.4, 7.2, 0.1], [-20.4, 8.8, 0.05], [20.6, -7.6, 3.1], [20.6, -9.2, 3.2], [-11, 14.6, -1.5], [-12.5, 14.6, -1.6], [14.2, 14.7, -1.5]].forEach(([x, z, a], i) => xeMay(ds, x, z, a, MX[i % 4]));
    for (const [x, z] of [[-9.2, -14.4], [9.4, -14.5], [20.6, 9.6], [-20.6, -9.8], [10.6, 14.6]]) { T(tru(0.42, 0.34, 0.6, 10), 0x7a68c8, { x, y: 0.3, z }); for (let i = 0; i < 4; i++) T(cau(0.42, 0.5, 0.42, 8, 6), i % 2 ? 0x3f7f78 : 0x336a72, { x: x + Math.cos(i * 1.6) * 0.3, y: 0.95 + (i % 2) * 0.25, z: z + Math.sin(i * 1.6) * 0.3 }); }
    const pho = khoiTinh(grp, ds, { vien: 0.085, rim: 0x3a3578, bong: false }); pho.receiveShadow = false;
    const nang = tr => ({ font: 'Dela Gothic One', ...tr }); bangHieu(grp, [
      { chu: 'PHỞ KHUYA', w: 4.8, h: 1.05, x: -20.4, y: 3.7, z: -14.55, nen: '#1b1746', vien: '#6fe0ff', mau: '#c9f4ff' }, { chu: 'TẠP HOÁ CÔ BA', w: 5, h: 1, x: -14.4, y: 3.7, z: -14.55, nen: '#f4eaff', vien: '#8f62d9', mau: '#5b3596' }, { chu: 'SỬA XE · VÁ XE', w: 5.2, h: 1, x: 14.6, y: 3.7, z: -14.55, nen: '#1b1746', vien: '#d79bff', mau: '#f0dcff' }, { chu: 'CƠM TẤM ĐÊM', w: 4.9, h: 1.05, x: 20.8, y: 3.7, z: -14.55, nen: '#e9f2ff', vien: '#3f86e8', mau: '#274a9e' }, { chu: 'GIẶT ỦI LẤY LIỀN', w: 5.6, h: 1, x: -27, y: 3.7, z: -14.55, nen: '#1b1746', vien: '#8fa4ff', mau: '#dfe6ff' },
      { chu: 'KARAOKE', doc: true, w: 0.95, h: 5.4, x: -17.4, y: 8.2, z: -14.3, nen: '#2a1c60', vien: '#e08bff', mau: '#ffd9ff' }, { chu: 'NHÀ NGHỈ', doc: true, w: 0.95, h: 5.2, x: 17.7, y: 8.4, z: -14.3, nen: '#14245c', vien: '#5ad1ff', mau: '#d9f6ff' }, { chu: 'KHÁCH SẠN|HAI SAO RƯỠI', w: 6.2, h: 1.7, x: 2.2, y: 12, z: -30.2, nen: '#1b1746', vien: '#6fe0ff', mau: '#c9f4ff' }, { chu: 'HỚT TÓC', w: 4.2, h: 1, x: 27.2, y: 3.7, z: -14.55, nen: '#f4eaff', vien: '#5a6be0', mau: '#3a3f9c' }], { cao: 1024 });
    // hai cột đèn
    const R = new Roi(grp), C = world.targets.filter(t => t.kind === 'den'); if (!C.length) C.push({ x: -9, z: -6 }, { x: 9, z: 6 });
    C.forEach((t, i) => {
      u.uDen.value[i]?.set(t.x, t.z); R.khop('cot' + i, null, t.x, 0, t.z); R.them('cot' + i, tru(0.62, 0.78, 0.34, 14), 0x6f69c9, { y: 0.17 }).them('cot' + i, tru(0.15, 0.17, 1.5, 9), 0x8f8ae0, { y: 0.95 });
      R.khop('hop' + i, 'cot' + i, 0, 1.55, 0); R.k['hop' + i].rotation.set(-0.42, 0, 0); R.them('hop' + i, hop(1.3, 3.05, 0.62, 0.2, 2), 0x2d2766, { y: 1.5 }).them('hop' + i, hop(1.46, 3.2, 0.4, 0.2, 2), 0xf1efff, { y: 1.5, z: -0.16 });
      [['do', 2.46], ['vang', 1.5], ['xanh', 0.54]].forEach(([m, y]) => { R.them('hop' + i, tru(0.44, 0.44, 0.1, 18).rotateX(Math.PI / 2), { do: 0x5a2140, vang: 0x57461f, xanh: 0x1d4a44 }[m], { y, z: 0.3, vien: false }).them('hop' + i, vanh(0.45, 0.06, 18, 5, Math.PI), 0x14102e, { y, z: 0.4, sz: 3, vien: false }); R.khop(m + i, 'hop' + i, 0, y, 0.36); R.them(m + i, cau(0.45, 0.45, 0.13, 18, 9), MAUDEN[m], { sang: 0.9, vien: false }); const X = (g, o = {}) => R.them(m + i, g, 0xffffff, { z: 0.15, vien: false, sang: 1, ...o }); if (m === 'do') X(hop(0.56, 0.16, 0.05, 0.02, 1)); else if (m === 'vang') { X(hop(0.13, 0.34, 0.05, 0.02, 1), { y: 0.08 }); X(cau(0.08, 0.08, 0.04, 8, 6), { y: -0.21 }); } else X(tam([[-0.2, -0.24], [0.28, 0], [-0.2, 0.24]], 0.04, 0.01)); });
    }); vienTan(R.xong({ vien: 0.08, rim: 0x4a4590 }), 0.08);
    const vong = C.map(t => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uK: { value: 0 }, uA: { value: 0 }, uTime: G.uTime, uX: G.uX, uL: G.uL }, vertexShader: 'varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: XK + 'varying vec2 v; uniform float uK, uA, uTime; void main(){ float d = length(v), a = atan(v.x, -v.y) / 6.28318 + 0.5, r = smoothstep(1.28, 1.33, d) * (1.0 - smoothstep(1.62, 1.67, d)), day = step(a, uK); float q = r * (day * 0.95 + 0.16) + (smoothstep(1.24, 1.28, d) * (1.0 - smoothstep(1.67, 1.71, d)) - r) * 0.5 + (1.0 - smoothstep(0.02, 0.06, abs(d - 1.85 - 0.12 * sin(uTime * 4.0)))) * 0.5 * (1.0 - step(0.01, uK)); if (q * uA < 0.01) discard; gl_FragColor = vec4(mix(vec3(0.10, 0.08, 0.25), vec3(1.0), max(r * day, step(1.72, d))), q * uA * (1.0 - xk())); }' })); m.position.set(t.x, 0.07, t.z); m.renderOrder = 2; grp.add(m); return m; });
    const mua = manMua(grp); let kM = 1, lac = [0, 0], nap0 = 0, t = 0; const cu = {};
    return {
      update(dt, w) {
        t += dt; doiTroi(stage, w.mode === 'win' ? TROI.sang : boss.phase >= 3 ? TROI.khuya : TROI.mua, dt); const den = boss.d.den || { mau: 'xanh', nap: 0 }, m = den.mau, chop = m === 'chop' ? (Math.sin(t * 5) > 0 ? 1 : 0.06) : 1, X = R.k; kM = damp(kM, w.mode === 'win' ? 0 : boss.phase >= 3 ? 1.35 : 0.85, 1.2, dt); mua.k = kM; mua.dat(w.player.x * 0.4, w.player.z * 0.3 - 3); u.uMua.value = Math.min(1.2, kM);
        u.uMau.value.set(MAUDEN[m] ?? MAUDEN.xanh); u.uSang.value = damp(u.uSang.value, chop, 18, dt); u.uDo.value = damp(u.uDo.value, m === 'do' ? 0.6 + 0.4 * Math.sin(t * 6) : 0, 9, dt); if ((den.nap || 0) > nap0 + 1e-4) lac = [1, 1]; nap0 = den.nap || 0;
        C.forEach((c, i) => {
          for (const k of ['do', 'vang', 'xanh']) { const bat = k === m || (k === 'vang' && m === 'chop' && chop > 0.5), q = `${k}${i}`; cu[q] = damp(cu[q] ?? 0, bat ? 1 : 0, bat ? 26 : 16, dt); const s = Math.max(0.0001, cu[q] * (1 + (bat ? 0.05 * Math.sin(t * 7) : 0))); X[q].scale.set(s, s, s); }
          lac[i] = damp(lac[i], 0, 7, dt); X['hop' + i].rotation.set(-0.42 + Math.sin(t * 43) * 0.05 * lac[i], Math.sin(t * 37 + i) * 0.14 * lac[i], 0); const g = 1 + 0.05 * lac[i]; X['hop' + i].scale.set(g, 1 + (m === 'do' || m === 'vang' ? Math.exp(-(den.t || 0) * 5) * 0.16 : 0), g); const U = vong[i].material.uniforms; U.uK.value = den.nap || 0; U.uA.value = damp(U.uA.value, c.off === false ? 1 : 0, 8, dt);
        });
      },
      on(e) { if (e.type === 'den' && e.x != null) { fx.ring(e.x, e.z, { r1: 5, dur: 0.5, color: MAUDEN[e.mau] ?? 0xffffff, w: 0.5 }); fx.burst(e.x, 3.2, e.z, { n: 12, color: [MAUDEN[e.mau] ?? 0xffffff, 0xffffff], speed: 6, up: 4, s0: 0.45, shape: HINH.sao, life: 0.5, sang: true }); } },
      dispose() { R.dispose(); dung.fx = null; },
    };
  },
};
