// Bảng màu từng vùng trời (kịch bản màu) và bộ uniform chung cho mọi vật liệu.
import * as T from '../lib/three.module.min.js';
export const lin = (hex, k = 1) => {
  const f = v => { v /= 255; return (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * k; };
  return new T.Vector3(f(hex >> 16 & 255), f(hex >> 8 & 255), f(hex & 255));
};
const sun = (az, el) => { // az: độ, 0 = thẳng mũi thuyền, dương = phải
  const a = az * Math.PI / 180, e = el * Math.PI / 180;
  return new T.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
};
export const PRESETS = {
  dawn: {
    sunDir: sun(-24, 8), sunCol: lin(0xffb487, 2.3), sunGlow: lin(0xff9360, 0.62),
    skyTop: lin(0x2f60b4, 0.58), skyMid: lin(0x8f93d2, 0.55), skyHor: lin(0xffb897, 0.62), skyLow: lin(0xb488b4, 0.42),
    ambTop: lin(0x6c8cf2, 0.60), ambBot: lin(0xa07cd0, 0.30),
    fog: [0.0036, 1.35, 0.0, 1.0], cloud: [-0.6, 5.6, 3.3, 1.35], cloud2: [34, 1.0, 1.0, 1.25],
    disc: [0.9994, 1], discCol: lin(0xfff0d8, 14), stars: 0, milky: 0, cirrus: 0.9, cirrusCol: lin(0xffae9c, 0.78),
    grade: { exp: 1.02, sat: 1.12, con: 1.06, lift: lin(0x2b2450, 0.05), tint: [1.0, 1.0, 1.0], vig: 0.24, ray: 0.24, bloom: 0.34 },
    leaf: lin(0xf59ab0, 1.0), leaf2: lin(0x7fa85a, 1.0),
  },
  dusk: {
    sunDir: sun(20, 9), sunCol: lin(0xff8c3a, 2.8), sunGlow: lin(0xff6c22, 0.78),
    skyTop: lin(0x23508a, 0.55), skyMid: lin(0xc97f68, 0.55), skyHor: lin(0xffac52, 0.80), skyLow: lin(0x8c4650, 0.42),
    ambTop: lin(0x6a80e8, 0.55), ambBot: lin(0xa85080, 0.32),
    fog: [0.0036, 1.35, 0.0, 1.0], cloud: [-0.6, 6.0, 3.4, 1.35], cloud2: [40, 1.0, 1.0, 1.2],
    disc: [0.9990, 1], discCol: lin(0xffe2a6, 16), stars: 0, milky: 0, cirrus: 1.0, cirrusCol: lin(0xff7c48, 0.85),
    grade: { exp: 1.0, sat: 1.12, con: 1.07, lift: lin(0x401a40, 0.05), tint: [1.0, 1.0, 0.99], vig: 0.28, ray: 0.30, bloom: 0.38 },
    leaf: lin(0xd98a2b, 1.0), leaf2: lin(0xb9a13c, 1.0),
  },
  storm: {
    sunDir: sun(-38, 26), sunCol: lin(0x9cc4bc, 1.15), sunGlow: lin(0x6fa79c, 0.42),
    skyTop: lin(0x101c2c, 0.75), skyMid: lin(0x2a4550, 0.8), skyHor: lin(0x7fa398, 0.75), skyLow: lin(0x1b2a34, 0.6),
    ambTop: lin(0x56737e, 0.55), ambBot: lin(0x1c2c36, 0.5),
    fog: [0.0056, 1.25, 0.0, 0.92], cloud: [-0.3, 7.6, 3.6, 1.5], cloud2: [56, 0.8, 2.6, 1.1],
    disc: [1.1, 0], discCol: lin(0xffffff, 0), stars: 0, milky: 0, cirrus: 1.0, cirrusCol: lin(0x4d6a72, 0.8),
    grade: { exp: 1.10, sat: 0.96, con: 1.12, lift: lin(0x0a2230, 0.05), tint: [0.97, 1.01, 1.0], vig: 0.42, ray: 0.2, bloom: 0.6 },
    leaf: lin(0x3f6a58, 0.9), leaf2: lin(0x34584a, 0.9),
  },
  night: {
    sunDir: sun(13, 21), sunCol: lin(0x9dbcff, 0.62), sunGlow: lin(0x6f98f0, 0.26),
    skyTop: lin(0x060b20, 0.8), skyMid: lin(0x132660, 0.5), skyHor: lin(0x4468b0, 0.36), skyLow: lin(0x101a44, 0.4),
    ambTop: lin(0x3f5cb4, 0.26), ambBot: lin(0x232c66, 0.22),
    fog: [0.0036, 1.35, 0.0, 0.95], cloud: [-0.9, 5.0, 3.2, 1.35], cloud2: [30, 1.0, 0.8, 1.25],
    disc: [0.99865, 2], discCol: lin(0xf6eed8, 1.5), stars: 1, milky: 1, cirrus: 0.3, cirrusCol: lin(0x5d78b8, 0.28),
    grade: { exp: 1.30, sat: 1.08, con: 1.06, lift: lin(0x101a4a, 0.05), tint: [0.98, 1.0, 1.03], vig: 0.34, ray: 0.4, bloom: 0.7 },
    leaf: lin(0x3e5c86, 0.9), leaf2: lin(0x2f4a78, 0.9),
  },
  sen: { // đầm sen: sớm mai xanh bạc hà, chân trời hồng cánh sen
    sunDir: sun(-19, 16), sunCol: lin(0xffcfa8, 1.65), sunGlow: lin(0xffa88e, 0.34),
    skyTop: lin(0x2583b8, 0.66), skyMid: lin(0x7fd6c8, 0.60), skyHor: lin(0xffbcc4, 0.74), skyLow: lin(0x8fcbb6, 0.45),
    ambTop: lin(0x74c0ea, 0.66), ambBot: lin(0xe67fae, 0.36),
    fog: [0.0036, 1.35, 0.0, 1.0], cloud: [-1.1, 3.0, 3.0, 1.35], cloud2: [20, 1.0, 0.7, 1.25],
    disc: [0.99955, 1], discCol: lin(0xfff6e4, 7), stars: 0, milky: 0, cirrus: 0.75, cirrusCol: lin(0xffb4c0, 0.74),
    grade: { exp: 0.97, sat: 1.20, con: 1.08, lift: lin(0x1a3a50, 0.03), tint: [0.99, 1.0, 1.0], vig: 0.22, ray: 0.18, bloom: 0.28 },
    leaf: lin(0xf592b2, 1.0), leaf2: lin(0x62ac6a, 1.0),
  },
  suong: { // vịnh sương: bạc và lam, chỉ thấy gần
    sunDir: sun(9, 17), sunCol: lin(0xcfe2f0, 1.15), sunGlow: lin(0xa9c6de, 0.55),
    skyTop: lin(0x4f7194, 0.60), skyMid: lin(0x88a6ba, 0.62), skyHor: lin(0xbdd0d8, 0.66), skyLow: lin(0x7890a2, 0.50),
    ambTop: lin(0x93b0c8, 0.60), ambBot: lin(0x6c86a0, 0.36),
    fog: [0.0135, 1.20, 0.0, 1.0], cloud: [-0.5, 4.6, 3.3, 1.25], cloud2: [26, 1.0, 0.8, 1.2],
    disc: [0.9991, 1], discCol: lin(0xeef6ff, 1.1), stars: 0, milky: 0, cirrus: 0.5, cirrusCol: lin(0xb8ccd8, 0.6),
    grade: { exp: 1.02, sat: 0.98, con: 1.10, lift: lin(0x16283c, 0.05), tint: [0.98, 1.0, 1.02], vig: 0.30, ray: 0.30, bloom: 0.45 },
    leaf: lin(0x6f8f86, 0.9), leaf2: lin(0x587c78, 0.9),
  },
  hoi: { // phố đèn: giờ xanh tím, chân trời còn chút hồng
    sunDir: sun(-32, 5), sunCol: lin(0xff9070, 0.85), sunGlow: lin(0xff6f62, 0.55),
    skyTop: lin(0x141c58, 0.72), skyMid: lin(0x574a9c, 0.52), skyHor: lin(0xee8f86, 0.46), skyLow: lin(0x352c66, 0.44),
    ambTop: lin(0x5c6cd2, 0.40), ambBot: lin(0x9a5688, 0.28),
    fog: [0.0040, 1.35, 0.0, 1.0], cloud: [-1.0, 3.8, 3.2, 1.35], cloud2: [28, 1.0, 0.8, 1.25],
    disc: [0.9992, 1], discCol: lin(0xffb898, 5), stars: 0.55, milky: 0.15, cirrus: 0.9, cirrusCol: lin(0xea7f98, 0.46),
    grade: { exp: 1.16, sat: 1.14, con: 1.07, lift: lin(0x241550, 0.05), tint: [1.0, 0.99, 1.02], vig: 0.34, ray: 0.20, bloom: 0.62 },
    leaf: lin(0x7a6fa8, 0.9), leaf2: lin(0x5f6a9a, 0.9),
  },
  sao: { // sông Ngân: không trăng, dải Ngân Hà sáng rõ
    sunDir: sun(-70, 44), sunCol: lin(0x8fb0ff, 0.30), sunGlow: lin(0x3c5cb4, 0.08),
    skyTop: lin(0x030716, 0.9), skyMid: lin(0x0d1b4e, 0.52), skyHor: lin(0x2c5c9a, 0.36), skyLow: lin(0x0b1336, 0.42),
    ambTop: lin(0x3c5cc0, 0.32), ambBot: lin(0x1e2c68, 0.26),
    fog: [0.0036, 1.35, 0.0, 0.95], cloud: [-1.4, 3.4, 3.0, 1.35], cloud2: [14, 1.0, 0.7, 1.25],
    disc: [1.1, 0], discCol: lin(0xffffff, 0), stars: 1.3, milky: 1.9, cirrus: 0.15, cirrusCol: lin(0x4a66b0, 0.22),
    grade: { exp: 1.34, sat: 1.12, con: 1.06, lift: lin(0x0c1648, 0.05), tint: [0.98, 1.0, 1.04], vig: 0.34, ray: 0.0, bloom: 0.74 },
    leaf: lin(0x36507c, 0.9), leaf2: lin(0x2a4270, 0.9),
  },
  after: {
    sunDir: sun(8, 7), sunCol: lin(0xffce94, 2.4), sunGlow: lin(0xffb270, 0.62),
    skyTop: lin(0x4a86c4, 0.68), skyMid: lin(0xa6ccdc, 0.68), skyHor: lin(0xffe2b0, 0.80), skyLow: lin(0xc4bcb4, 0.5),
    ambTop: lin(0x9cc0ea, 0.60), ambBot: lin(0xe8c090, 0.32),
    fog: [0.0034, 1.35, 0.0, 1.0], cloud: [-0.8, 4.8, 3.2, 1.3], cloud2: [32, 1.0, 1.0, 1.25],
    disc: [0.9993, 1], discCol: lin(0xfff4dc, 14), stars: 0, milky: 0, cirrus: 0.8, cirrusCol: lin(0xffd8b4, 0.8),
    grade: { exp: 1.0, sat: 1.08, con: 1.05, lift: lin(0x2b3050, 0.04), tint: [1.0, 1.0, 1.0], vig: 0.2, ray: 0.34, bloom: 0.36 },
    leaf: lin(0xf0a6b6, 1.0), leaf2: lin(0x8fb563, 1.0),
  },
};
const V3 = () => ({ value: new T.Vector3() }), V4 = () => ({ value: new T.Vector4() }), F = (v = 0) => ({ value: v });
export const U = { // uniform dùng chung (cùng tham chiếu cho mọi vật liệu)
  uSunDir: V3(), uSunCol: V3(), uSunGlow: V3(), uSkyTop: V3(), uSkyMid: V3(), uSkyHor: V3(), uSkyLow: V3(), uAmbTop: V3(), uAmbBot: V3(),
  uFog: V4(), uGlowP: { value: [0, 1, 2].map(() => new T.Vector4(0, -999, 0, 1)) }, uGlowC: { value: [0, 1, 2].map(() => new T.Vector3()) },
  uTime: F(), uTravel: F(), uCloud: V4(), uCloud2: V4(),
  tN2: { value: null }, tN3: { value: null }, tWake: { value: null },
  uDisc: { value: new T.Vector2() }, uDiscCol: V3(), uStars: F(), uMilky: F(), uCirrus: F(), uCirrusCol: V3(), uLeaf: V3(), uLeaf2: V3(),
  uFlash: F(0),
};
export const grade = { exp: 1, sat: 1, con: 1, lift: new T.Vector3(), tint: new T.Vector3(1, 1, 1), vig: 0.3, ray: 0.5, bloom: 0.6 };
const vec = { sunDir: 'uSunDir', sunCol: 'uSunCol', sunGlow: 'uSunGlow', skyTop: 'uSkyTop', skyMid: 'uSkyMid', skyHor: 'uSkyHor', skyLow: 'uSkyLow', ambTop: 'uAmbTop', ambBot: 'uAmbBot', discCol: 'uDiscCol', cirrusCol: 'uCirrusCol', leaf: 'uLeaf', leaf2: 'uLeaf2' };
const arr = { fog: 'uFog', cloud: 'uCloud', cloud2: 'uCloud2', disc: 'uDisc' };
const num = { stars: 'uStars', milky: 'uMilky', cirrus: 'uCirrus' };
const mix = (a, b, t) => a + (b - a) * t;
export function applyEnv(aName, bName = aName, t = 0) { // trộn hai bảng màu, dùng khi trời chuyển chương
  const a = PRESETS[aName], b = PRESETS[bName];
  for (const k in vec) U[vec[k]].value.lerpVectors(a[k], b[k], t);
  U.uSunDir.value.normalize();
  for (const k in arr) U[arr[k]].value.fromArray(a[k].map((v, i) => mix(v, b[k][i], t)));
  if (a.disc[1] !== b.disc[1]) { const s = t < 0.5 ? a : b; U.uDisc.value.set(...s.disc); U.uDiscCol.value.copy(s.discCol).multiplyScalar(Math.abs(t * 2 - 1)); }
  for (const k in num) U[num[k]].value = mix(a[k], b[k], t);
  const g = a.grade, h = b.grade;
  for (const k of ['exp', 'sat', 'con', 'vig', 'ray', 'bloom']) grade[k] = mix(g[k], h[k], t);
  grade.lift.lerpVectors(g.lift, h.lift, t); grade.tint.fromArray(g.tint.map((v, i) => mix(v, h.tint[i], t)));
}
