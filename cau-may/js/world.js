// Cảnh vật trôi qua: đảo đá, chùa, ruộng bậc thang, đàn cò, đàn cá cơm.
import * as T from '../lib/three.module.min.js';
import { material, M } from './models.js';
import { creatureMats } from './creatures.js';
import { U } from './env.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const mul = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PALETTE = { // tỉ lệ xuất hiện từng loại đảo theo vùng trời
  dawn: [['i5', 4], ['i1', 3], ['i3', 2.2], ['i2', 1.6]], dusk: [['i4', 3.4], ['i5', 3], ['i2', 1.6], ['i1', 2]], storm: [['i1', 5], ['i7', 4], ['i5', 2]], night: [['i5', 3], ['i1', 2], ['i3', 1.2]], sen: [['i5', 3], ['i3', 1.6], ['i7', 1.4], ['i1', 1]], suong: [['i7', 4], ['i1', 3], ['i5', 1.5]], hoi: [['i8', 5], ['i5', 1.6], ['i2', 1]], sao: [['i5', 2], ['i1', 1.6]], after: [['i5', 3], ['i4', 2], ['i3', 1.6], ['i2', 1]],
};
export class Islands {
  constructor(pk, pipe, n = 11) { this.pk = pk; this.pipe = pipe; this.rock = material('rock'); this.leaf = material('leaf'); this.items = []; this.r = mul(77); this.span = 620; this.n = n; this.minX = 22; this.kind = 'dawn'; this.group = new T.Group(); pipe.scene.add(this.group); for (let i = 0; i < n; i++) this.items.push(this._mk()); }
  _mk() { const g = new T.Group(), a = new T.Mesh(this.pk.i5, this.rock), b = new T.Mesh(this.pk.i5_l, this.leaf); g.add(a, b); this.group.add(g); return { g, a, b, z: 0, on: true }; }
  _set(o, name) { o.a.geometry = this.pk[name]; o.b.geometry = this.pk[name + '_l']; o.name = name; }
  _pick() { const p = PALETTE[this.kind]; let s = p.reduce((a, b) => a + b[1], 0) * this.r(); for (const [k, w] of p) if ((s -= w) <= 0) return k; return p[0][0]; }
  layout(kind, travel, hero = []) { // rải đảo từ gần tới xa; hero: đảo đặt tay [loại, x, z, cỡ, xoay]
    this.kind = kind; const st = this.span / this.n; this.items.forEach((o, i) => { const h = hero[i]; if (h) { this._set(o, h[0]); this._pose(o, h[1], h[2] - travel, h[3] ?? 1, h[4] ?? 0); } else this._rand(o, -(60 + i * st) - travel); });
  }
  _rand(o, z0) { const n = this._pick(); this._set(o, n); const far = this.r() < 0.38, s = this.r() < 0.5 ? -1 : 1, big = n === 'i4' || n === 'i3' || n === 'i2' || n === 'i8'; const x = s * (far ? 70 + this.r() * 110 : this.minX + (big ? 16 : 4) + this.r() * 26); this._pose(o, x, z0 + (this.r() - 0.5) * 18, (far ? 1.15 : 0.8) + this.r() * 0.45, this.r() * 6.28); }
  _pose(o, x, z, s, ry) { o.x = x; o.z = z; o.g.scale.setScalar(s); o.g.rotation.y = ry; o.y = o.name === 'i8' ? 0.5 : -1.2 - this.r() * 2; o.g.visible = true; }
  update(travel) { for (const o of this.items) { let z = o.z + travel; if (z > 46) { this._rand(o, o.z - this.span); z = o.z + travel; } o.g.position.set(o.x, o.y, z); } }
  show(v) { this.group.visible = v; }
}
const birdMat = (tint, glow) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, uniforms: { ...U, uCamP: M.uCamP, uTint: { value: tint }, uGlowB: { value: glow } }, vertexShader: `precision highp float; in vec3 position; in vec3 normal; in vec4 acol, aaux; in mat4 instanceMatrix; uniform mat4 viewMatrix, projectionMatrix; uniform float uTime; out vec3 vP, vN; out vec4 vC; void main(){ vec3 p = position; float id = float(gl_InstanceID) * 0.37; float f = sin(uTime * (6.2 + fract(id * 3.1) * 1.6) + fract(id) * 6.28); if (aaux.y > 0.5) { float a = aaux.x; p.y += f * a * a * 0.62 + f * a * 0.10; p.x *= 1.0 - abs(f) * a * 0.12; } p.y -= f * 0.03; vec4 w = instanceMatrix * vec4(p, 1.0); vP = w.xyz; vN = normalize(mat3(instanceMatrix) * normal); vC = vec4(acol.rgb, acol.a); gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: material('std').fragmentShader.replace('in vec3 vP, vN, vO; in vec4 vC, vX; in vec2 vUv;', 'in vec3 vP, vN; in vec4 vC; uniform vec3 uTint, uGlowB; const vec4 vX = vec4(0.0, 0.0, 0.0, 0.8); const vec2 vUv = vec2(0.0);').replace('uniform float uLampK, uGloss;', 'const float uLampK = 0.0, uGloss = 0.0;').replace('vec3 alb = toLin(vC.rgb);', 'vec3 alb = toLin(vC.rgb) * uTint;').replace('o = vec4(fogged(c, vP), 1.0);', 'c += uGlowB * (0.35 + 0.9 * pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 1.5)); o = vec4(fogged(c, vP), 1.0);') });
export class Birds { // cò bay chữ V
  constructor(pk, pipe, n = 15) {
    this.n = n; this.m = new T.InstancedMesh(pk.co, birdMat(V(1, 1, 1), V()), n); this.m.frustumCulled = false; pipe.scene.add(this.m); this.t = 0; this.a = V(-120, 22, -150); this.d = V(1, 0.03, 0.12).normalize(); this.sp = 9; this.on = true;
  }
  launch(a, d, sp = 9) { this.a.copy(a); this.d.copy(d).normalize(); this.t = 0; this.sp = sp; this.m.visible = true; }
  update(dt) { if (!this.m.visible) return; this.t += dt; const o = new T.Object3D(), r = V().crossVectors(this.d, V(0, 1, 0)).normalize(); for (let i = 0; i < this.n; i++) { const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1; o.position.copy(this.a).addScaledVector(this.d, this.t * this.sp - k * 2.4).addScaledVector(r, s * k * 1.9 + Math.sin(this.t * 0.7 + i) * 0.5); o.position.y += Math.sin(this.t * 0.9 + i * 1.3) * 0.5; o.lookAt(V().copy(o.position).add(this.d)); o.scale.setScalar(1.9); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true; if (this.t * this.sp > 420) this.m.visible = false; }
}
export class Flock { // đàn nhỏ từng con một: cá con theo diều, quạ bắc cầu
  constructor(kind, pk, pipe, n, size) {
    this.n = n; this.size = size; let g, m; if (kind === 'ca') { g = pk.com.clone(); const ix = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) ix[i] = Math.random(); g.setAttribute('iX', new T.InstancedBufferAttribute(ix, 4)); const c = creatureMats('com', pipe, { inst: true }); this.u = c.u; m = c.body; } else { g = pk.co; m = birdMat(V(0.10, 0.13, 0.26), V(0.10, 0.22, 0.46)); }
    this.m = new T.InstancedMesh(g, m, n); this.m.frustumCulled = false; this.m.visible = false; pipe.scene.add(this.m); this.p = Array.from({ length: n }, () => V()); this.d = this.p.map(() => V(0, 0, -1)); this.o = new T.Object3D();
  }
  reset(f) { this.p.forEach((p, i) => p.copy(f(i))); this.m.visible = true; }
  update(dt, tg) { // tg(i, đích) trả về độ bám và hướng nhìn riêng (nếu đang đậu)
    const a = V(), b = V(); for (let i = 0; i < this.n; i++) { const p = this.p[i], r = tg(i, a) || {}; b.copy(a).sub(p); p.lerp(a, 1 - Math.exp(-(r.k ?? 5) * dt)); if (r.dir) b.copy(r.dir); else { b.multiplyScalar(0.8); b.z -= 0.9; } this.d[i].lerp(b.normalize(), 1 - Math.exp(-6 * dt)).normalize(); const o = this.o; o.position.copy(p); o.lookAt(b.copy(p).add(this.d[i])); o.scale.setScalar(this.size * (r.s ?? 1)); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true;
  }
}
export class Sown { // đầm sen: lá và hoa nhô khỏi mặt mây, trôi về sau theo đường thuyền đi
  constructor(pk, pipe) { const std = material('std', { inst: true, sway: 0.0001 }); this.L = [['la1', 34, 1.5, 3.0], ['la2', 40, 1.2, 2.8], ['sen1', 20, 1.3, 2.2], ['sen2', 14, 1.2, 1.9]].map(([n, k, a, b], q) => { const m = new T.InstancedMesh(pk[n], std, k), r = mul(31 + q * 17); m.frustumCulled = false; m.visible = false; pipe.scene.add(m); return { m, n, it: Array.from({ length: k }, () => ({ x: (r() < 0.5 ? -1 : 1) * (6.2 + Math.pow(r(), 1.4) * 44), z: r() * 150, s: a + r() * (b - a), ry: r() * 6.28, h: r(), t: (r() - 0.5) * 0.3 })) }; }); this.k = 0; this.on = false; this.o = new T.Object3D(); }
  update(dt, travel, time) {
    this.k += ((this.on ? 1 : 0) - this.k) * (1 - Math.exp(-(this.on ? 0.9 : 2.2) * dt)); const vis = this.k > 0.01, o = this.o; for (const { m, it, n } of this.L) { m.visible = vis; if (!vis) continue; const pad = n === 'la2'; it.forEach((q, i) => { const z = ((q.z + travel) % 150 + 150) % 150 - 136, near = Math.abs(q.x) < 12 ? 1 : 0; o.position.set(q.x, (pad ? -0.55 + q.h * 0.5 : 0.35 + q.h * (n === 'la1' ? 1.5 : 2.0) + (near ? 0 : 0.5)) - 7 * (1 - this.k) + Math.sin(time * 0.7 + q.ry) * 0.06, z); o.rotation.set(q.t + Math.sin(time * 0.9 + q.ry * 2) * 0.05, q.ry, q.t * 0.6 + Math.sin(time * 0.7 + q.ry) * 0.05); o.scale.setScalar(q.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }
  }
}
export class Lanterns { // đèn ông sao treo trên cây bẹo của ghe
  constructor(pk, pipe, n = 15) { this.it = Array.from({ length: n }, (_, i) => { const g = new T.Group(), mt = material('std', { gloss: 0.05 }), k = mt.uniforms.uLampK = { value: 0 }, pole = new T.Mesh(pk.neu, material('std')), star = new T.Mesh(pk.ongsao, mt), boat = new T.Mesh(pk[i % 2 ? 'ghe1' : 'ghe2'], material('std', { gloss: 0.05 })); g.add(pole, star, boat); g.visible = false; for (const o of [pole, star, boat]) o.frustumCulled = false; pipe.scene.add(g); return { g, pole, star, boat, k, lit: 0, sw: i * 1.7 }; }); }
  hide() { for (const o of this.it) { o.g.visible = false; o.lit = 0; o.k.value = 0; } }
  set(i, w, on, dt, t, cam) { const o = this.it[i]; if (!o) return; o.g.visible = true; o.lit += ((on ? 1 : 0) - o.lit) * (1 - Math.exp(-3 * dt)); o.k.value = 0.015 + o.lit * (0.34 + 0.05 * Math.sin(t * 7 + o.sw)); const s = 0.86, h = w.y + 1.3 + 1.7, sw = Math.sin(t * 1.1 + o.sw) * 0.10; o.star.position.set(w.x + sw * 0.8, w.y, w.z + 0.3); o.star.rotation.set(0, Math.sin(t * 0.5 + o.sw) * 0.35, sw * 0.5); o.star.scale.setScalar(s); o.pole.position.set(w.x - 0.24 * h * 0.21, -1.7, w.z); o.pole.scale.set(h * 0.21, h, h * 0.21); o.boat.position.set(w.x - 0.24 * h * 0.21, 0.42 + Math.sin(t * 0.8 + o.sw) * 0.10, w.z + 0.2); o.boat.rotation.set(Math.sin(t * 0.7 + o.sw) * 0.04, 1.1 + o.sw * 0.8, 0); o.boat.scale.setScalar(0.92); }
}
export class School { // đàn cá cơm: nối theo vệt của một điểm dẫn
  constructor(pk, pipe, n = 130) {
    this.mt = creatureMats('com', pipe, { inst: true }); const g = pk.com.clone(); this.n = n; const ix = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) ix[i] = Math.random(); g.setAttribute('iX', new T.InstancedBufferAttribute(ix, 4)); this.m = new T.InstancedMesh(g, this.mt.body, n); this.m.frustumCulled = false; pipe.scene.add(this.m); this.u = this.mt.u; this.ix = ix; this.tr = []; this.t = 0; this.pos = V(0, -30, -60); this.wide = 1; this.len = 9; this.p = Array.from({ length: n }, () => V(0, -30, -60)); this.size = 0.62;
  }
  update(dt, lead, drift = 0) {
    this.t += dt; this.pos.copy(lead); if (drift) for (const q of this.tr) q.z += drift * dt; this.tr.unshift(lead.clone()); if (this.tr.length > 260) this.tr.pop(); const o = new T.Object3D(), a = V(), b = V(), f = 1 / Math.max(dt, 1 / 120);
    for (let i = 0; i < this.n; i++) { const x = this.ix[i * 4], y = this.ix[i * 4 + 1], z = this.ix[i * 4 + 2], w = this.ix[i * 4 + 3], lag = Math.min(this.tr.length - 1, Math.floor((0.05 + x * 1.0) * this.len * 0.11 * f)); a.copy(this.tr[lag]); const an = y * 6.283 + this.t * (0.7 + w * 0.9) * (z > 0.5 ? 1 : -1), r = (0.35 + z * 1.25) * this.wide * (0.6 + x * 0.8); a.x += Math.cos(an) * r; a.y += Math.sin(an) * r * 0.8 + Math.sin(this.t * 2 + w * 9) * 0.12; a.z += Math.sin(an * 0.7 + w * 6) * r * 0.9; const p = this.p[i]; b.copy(a).sub(p); p.lerp(a, 1 - Math.exp(-(4 + w * 3) * dt)); const l = b.length(); if (l > 30) p.copy(a); b.z -= 0.35 + 0.02 * l; o.position.copy(p); o.lookAt(b.add(p)); const s = this.size * (0.75 + w * 0.5); o.scale.setScalar(s); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true;
  }
}
