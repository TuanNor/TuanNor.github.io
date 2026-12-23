// Thuyền thúng, em bé (tay gập bằng IK hai đốt), đèn lồng, diều sáo, dải lụa và dây diều.
import * as T from '../lib/three.module.min.js';
import { material, LIT_GLSL, M } from './models.js';
import { U } from './env.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), DOWN = V(0, -1, 0), UP = V(0, 1, 0);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

// ---- nhóm dải lụa: mỗi dải là chuỗi nút verlet ----
export class Ribbons {
  constructor(defs, mat) { // defs: [{n, len, w, c0, c1, alphaEnd}]
    this.defs = defs; let nv = 0, ni = 0; for (const d of defs) { d.o = nv; nv += d.n * 2; ni += (d.n - 1) * 6; d.p = Array.from({ length: d.n }, () => V()); d.q = d.p.map(() => V()); d.init = false; }
    const g = this.g = new T.BufferGeometry(); this.pos = new Float32Array(nv * 3); this.nor = new Float32Array(nv * 4); const col = new Uint8Array(nv * 4), aux = new Uint8Array(nv * 4), uv = new Float32Array(nv * 2), idx = new Uint16Array(ni); let k = 0;
    for (const d of defs) for (let i = 0; i < d.n; i++) { const t = i / (d.n - 1); for (let s = 0; s < 2; s++) { const v = d.o + i * 2 + s; for (let c = 0; c < 3; c++) col[v * 4 + c] = Math.round((d.c0[c] * (1 - t) + d.c1[c] * t) * 255); col[v * 4 + 3] = 255; aux[v * 4 + 3] = 230; aux[v * 4 + 1] = (d.glow || 0) * 255 * t; uv[v * 2] = t; uv[v * 2 + 1] = s; } if (i < d.n - 1) { const a = d.o + i * 2; idx.set([a, a + 1, a + 3, a, a + 3, a + 2], k); k += 6; } }
    g.setAttribute('position', this.ap = new T.BufferAttribute(this.pos, 3)); g.setAttribute('normal', this.an = new T.BufferAttribute(this.nor, 4)); g.setAttribute('acol', new T.BufferAttribute(col, 4, true)); g.setAttribute('aaux', new T.BufferAttribute(aux, 4, true)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(new T.BufferAttribute(idx, 1)); this.ap.usage = this.an.usage = T.DynamicDrawUsage;
    this.mesh = new T.Mesh(g, mat); this.mesh.frustumCulled = false; this.t = 0;
  }
  step(dt, heads, wind, cam, grav = -3.2) {
    this.t += dt; const h = Math.min(dt, 1 / 30), a = V(), T1 = V(), S = V(), vd = V(), N = V(), old = V();
    this.defs.forEach((d, r) => {
      const seg = d.len / (d.n - 1), H = heads[r]; if (!d.init) { d.p.forEach((p, i) => { p.copy(H).addScaledVector(DOWN, i * seg); d.q[i].copy(p); }); d.init = true; }
      const mv = old.copy(H).sub(d.p[0]).length(); if (mv > 12) { const dx = V().copy(H).sub(d.p[0]); d.p.forEach((p, i) => { p.add(dx); d.q[i].add(dx); }); }
      d.p[0].copy(H); d.q[0].copy(H);
      for (let i = 1; i < d.n; i++) { const p = d.p[i], q = d.q[i], f = i / d.n; a.copy(p).sub(q).multiplyScalar(0.965); q.copy(p); const w = Math.sin(this.t * 3.1 + i * 0.55 + r * 2.1) * 2.6 + Math.sin(this.t * 5.3 + i * 0.9 + r) * 1.4; p.add(a); p.x += (wind.x + w * 0.9 * (0.3 + f)) * h * h * 1.9; p.y += (grav + wind.y + Math.sin(this.t * 2.2 + i * 0.4 + r * 1.3) * 1.3) * h * h * 1.9; p.z += (wind.z + w * 0.5) * h * h * 1.9; }
      for (let it = 0; it < 5; it++) for (let i = 1; i < d.n; i++) { const p = d.p[i], o = d.p[i - 1]; a.copy(p).sub(o); const l = a.length() || 1e-5, k = (l - seg) / l; if (i === 1) p.addScaledVector(a, -k); else { p.addScaledVector(a, -k * 0.5); o.addScaledVector(a, k * 0.5); } }
      for (let i = 0; i < d.n; i++) { T1.copy(d.p[Math.min(i + 1, d.n - 1)]).sub(d.p[Math.max(i - 1, 0)]).normalize(); vd.copy(cam).sub(d.p[i]).normalize(); S.crossVectors(T1, vd).normalize(); const tw = Math.sin(this.t * 1.7 + i * 0.35 + r * 1.9) * 0.55; S.applyAxisAngle(T1, tw); N.crossVectors(S, T1); const t = i / (d.n - 1), w = d.w * (d.taper ? 1 - t * d.taper : 1) * Math.min(1, 0.35 + i * 0.4);
        for (let s = 0; s < 2; s++) { const v = (d.o + i * 2 + s), k = (s - 0.5) * w; this.pos[v * 3] = d.p[i].x + S.x * k; this.pos[v * 3 + 1] = d.p[i].y + S.y * k; this.pos[v * 3 + 2] = d.p[i].z + S.z * k; this.nor[v * 4] = N.x; this.nor[v * 4 + 1] = N.y; this.nor[v * 4 + 2] = N.z; } }
    }); this.ap.needsUpdate = this.an.needsUpdate = true;
  }
}
// ---- dây: dải mảnh luôn quay về camera, dày tối thiểu theo điểm ảnh ----
export class Cord {
  constructor(n = 40, px = 1.4, wm = 0.012) {
    this.n = n; const g = new T.BufferGeometry(), t = new Float32Array(n * 2 * 3), idx = []; for (let i = 0; i < n; i++) { t.set([i / (n - 1), 0, 0, i / (n - 1), 1, 0], i * 6); if (i < n - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); }
    g.setAttribute('position', new T.BufferAttribute(t, 3)); g.setIndex(idx); const v = x => ({ value: x });
    this.u = { ...U, uCamP: M.uCamP, uA: v(V()), uB: v(V()), uSag: v(1), uCol: v(V(0.9, 0.85, 0.75)), uGlow: v(0), uVib: v(0), uRes: v(new T.Vector2(1, 1)), uPx: v(px), uWm: v(wm), uCurve: v(V()) };
    const m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, uniforms: this.u, vertexShader: `precision highp float; in vec3 position; uniform vec3 uA, uB, uCurve, uCamP; uniform float uSag, uTime, uVib, uPx, uWm; uniform vec2 uRes; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP; out float vT, vS;
vec3 at(float t){ vec3 p = mix(uA, uB, t); float k = 4.0 * t * (1.0 - t); p.y -= uSag * k; p += uCurve * k; p.xy += vec2(sin(uTime * 74.0 + t * 38.0), cos(uTime * 61.0 + t * 31.0)) * uVib * k; return p; }
void main(){ float t = position.x; vec3 p = at(t), q = at(t + 0.01); vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.0), b = projectionMatrix * viewMatrix * vec4(q, 1.0); vec2 d = normalize((b.xy / max(b.w, 0.01) - a.xy / max(a.w, 0.01)) * uRes + 1e-6); float w = max(uPx, uWm * projectionMatrix[1][1] * uRes.y * 0.5 / max(a.w, 0.1)); a.xy += vec2(-d.y, d.x) * (position.y - 0.5) * w * 2.0 / uRes * a.w; vP = p; vT = t; vS = position.y * 2.0 - 1.0; gl_Position = a; }`,
      fragmentShader: `precision highp float; precision highp int;\n${LIT_GLSL}\nin vec3 vP; in float vT, vS; out vec4 o; uniform vec3 uCol; uniform float uGlow; void main(){ vec3 c = uCol * (uAmbTop + uSunCol * 0.45) * (0.75 + 0.25 * (1.0 - vS * vS)); c = fogged(c, vP); c += uCol * uGlow * (0.8 + 0.4 * sin(vT * 60.0 - uTime * 14.0)); o = vec4(c, 1.0); }` });
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false;
  }
  set(a, b, sag) { this.u.uA.value.copy(a); this.u.uB.value.copy(b); this.u.uSag.value = sag; }
}
const sailMat = () => new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, uniforms: { ...U, uCamP: M.uCamP, tKite: M.tKite, uFlap: { value: 0 }, uHot: { value: 0 } },
  vertexShader: `precision highp float; in vec3 position; in vec3 normal; in vec4 acol; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uTime, uFlap; out vec3 vP, vN; out vec2 vUv; out float vA;
void main(){ vec3 p = position; float e = pow(abs(p.x) / 1.6, 1.6); float f = sin(uTime * 9.0 + p.x * 4.0) * 0.035 + sin(uTime * 17.0 + p.x * 9.0 + p.y * 6.0) * 0.012; p.z += f * (0.35 + e) * (0.5 + uFlap); vec4 w = modelMatrix * vec4(p, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normalize(normal + vec3(cos(uTime * 9.0 + p.x * 4.0) * 0.10, 0.0, 0.0))); vUv = vec2(uv.x, 1.0 - uv.y); vA = acol.a; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `precision highp float; precision highp int;\n${LIT_GLSL}\nin vec3 vP, vN; in vec2 vUv; in float vA; out vec4 o; uniform sampler2D tKite; uniform float uHot;
void main(){ vec3 a = toLin(texture(tKite, vUv).rgb), N = normalize(vN), V = normalize(uCamP - vP); if (dot(N, V) < 0.0) N = -N; float r = 0.0; for (int i = 0; i < 5; i++){ float x = i == 0 ? 0.5 : i == 1 ? 0.34 : i == 2 ? 0.66 : i == 3 ? 0.2 : 0.8; r = max(r, smoothstep(0.0075, 0.0035, abs(vUv.x - x))); } r = max(r, smoothstep(0.035, 0.018, abs(vUv.y - 0.44)));
  vec3 c = lit(a, N, V, vP, 1.0, 0.05, 1.25) + a * uAmbTop * 0.35; c *= 1.0 - r * 0.45; float back = max(dot(-N, uSunDir), 0.0); c += a * a * uSunCol * back * 0.55 * (1.0 - r * 0.7); c += a * uHot; o = vec4(fogged(c, vP), 1.0); }` });

export class Crew { // thuyền + em bé + diều
  constructor(pk, pipe) {
    const std = o => material('std', o); this.root = new T.Group(); this.root.scale.setScalar(1.42); pipe.scene.add(this.root); this.pipe = pipe;
    const mb = std({ weave: '44.0, 11.0', gloss: 0.10 }), ms = std({ sway: 0.045 }), mp = std({ gloss: 0.05 }), add = (p, n, m, y = 0) => { const o = new T.Mesh(pk[n], m); o.position.y = y; p.add(o); return o; };
    this.boat = new T.Group(); this.root.add(this.boat); add(this.boat, 'boat', mb);
    this.lamp = new T.Group(); this.lamp.position.set(0.76, 1.70, -1.52); this.boat.add(this.lamp); add(this.lamp, 'lamp', std({ sway: 0.05 })); this.lampV = [0, 0, 0, 0];
    const c = this.kid = new T.Group(); c.position.set(0, -0.44, 0.08); this.boat.add(c); add(c, 'legs', mp); const H = 1.28;
    this.tor = new T.Group(); this.tor.position.y = 0.50 * H; c.add(this.tor); add(this.tor, 'torso', ms, -0.50 * H); this.head = new T.Group(); this.head.position.y = (0.845 - 0.50) * H; this.tor.add(this.head); add(this.head, 'head', ms);
    this.arm = [-1, 1].map(s => { const u = new T.Group(), f = new T.Group(); this.tor.add(u); u.position.set(s * 0.135, (0.80 - 0.50) * H, 0); add(u, 'uarm', mp); f.position.y = -0.235; u.add(f); add(f, 'farm', mp); return { u, f, s }; });
    this.reel = add(this.tor, 'reel', mp);
    this.kite = new T.Group(); pipe.scene.add(this.kite); this.kite.scale.setScalar(1.12); this.sail = sailMat(); add(this.kite, 'sail', this.sail); add(this.kite, 'kframe', std({ gloss: 0.25 }));
    const RED = [0.80, 0.20, 0.15], GOLD = [0.96, 0.70, 0.30], IV = [0.98, 0.90, 0.74]; this.tails = new Ribbons([{ n: 24, len: 5.4, w: 0.19, c0: RED, c1: GOLD, taper: 0.5 }, { n: 24, len: 4.6, w: 0.17, c0: IV, c1: RED, taper: 0.5 }, { n: 12, len: 1.7, w: 0.10, c0: RED, c1: RED, taper: 0.6 }, { n: 12, len: 1.7, w: 0.10, c0: RED, c1: RED, taper: 0.6 }], std({})); pipe.scene.add(this.tails.mesh);
    this.scarf = new Ribbons([{ n: 14, len: 0.92, w: 0.115, c0: [1, 1, 1], c1: [1, 1, 1], taper: 0 }, { n: 12, len: 0.66, w: 0.105, c0: [1, 1, 1], c1: [1, 1, 1], taper: 0 }], std({ check: 1 })); pipe.scene.add(this.scarf.mesh);
    this.line = new Cord(56, 1.25, 0.011); pipe.scene.add(this.line.mesh);
    this.kp = V(0, 12, -14); this.kv = V(); this.kl = V().copy(this.kp); this.yaw = 0; this.lean = 0; this.t = 0; this.pull = V(0, 0, 0); this.hand = V(); this.lampW = V(); this.brid = V(); this.tilt = V();
  }
  // o: {kite: Vector3, tension 0..1, slack 0..1, speed, cam, rough}
  update(dt, o) {
    this.t += dt; const t = this.t, R = this.root, b = this.boat, k = o.rough ?? 1;
    R.position.set(o.x ?? 0, 0.55 + Math.sin(t * 0.83) * 0.10 * k + Math.sin(t * 1.37 + 1) * 0.06 * k + (o.dy ?? 0), 0);
    const px = Math.sin(t * 0.71) * 0.030 * k + (o.pitch ?? 0) - o.tension * 0.045, rz = Math.sin(t * 0.93 + 2) * 0.036 * k + (o.roll ?? 0); b.rotation.set(px, (o.yaw ?? 0) + Math.sin(t * 0.21) * 0.05, rz); R.updateMatrixWorld(true);
    // diều
    const K = this.kite, kp = o.kite; const v = V().copy(kp).sub(this.kl).multiplyScalar(1 / Math.max(dt, 1e-3)); this.kl.copy(kp); if (v.length() > 80) v.set(0, 0, 0); this.kv.lerp(v, 1 - Math.exp(-7 * dt)); K.position.copy(kp);
    const from = V(R.position.x, 1.6, 0), dir = V().copy(from).sub(kp).normalize(); const q = new T.Quaternion(), m = new T.Matrix4(); const z = V().copy(dir).lerp(V(0, 0.10, 1), 0.45).normalize(), x = V().crossVectors(UP, z).normalize(), y = V().crossVectors(z, x); m.makeBasis(x, y, z); q.setFromRotationMatrix(m);
    const roll = clamp(-this.kv.x * 0.075, -0.95, 0.95) + Math.sin(t * 1.9) * 0.045, pit = clamp(this.kv.y * 0.035, -0.5, 0.5) - 0.18 + Math.sin(t * 2.3) * 0.03; K.quaternion.slerp(q.multiply(new T.Quaternion().setFromEuler(new T.Euler(pit, 0, roll + (o.kroll || 0)))), 1 - Math.exp(-12 * dt)); K.updateMatrixWorld(true); this.sail.uniforms.uFlap.value = 0.4 + o.slack * 1.2 + Math.min(1, this.kv.length() * 0.04); this.sail.uniforms.uHot.value = o.hot || 0;
    // em bé: xoay người, ngả lưng, tay giữ ống dây
    const az = Math.atan2(kp.x - R.position.x, -(kp.z - R.position.z)), el = Math.atan2(kp.y - 1.6, Math.hypot(kp.x, kp.z)); this.yaw = damp(this.yaw, clamp(az, -1, 1), 5, dt); this.lean = damp(this.lean, o.tension, 6, dt);
    this.kid.rotation.y = -this.yaw * 0.75 - (o.yaw ?? 0); this.tor.rotation.set(0.06 + this.lean * 0.30 - Math.sin(t * 1.6) * 0.015, 0, Math.sin(t * 0.9) * 0.02 - this.yaw * 0.10); this.head.rotation.set(clamp(el * 0.62, -0.1, 0.62) - this.lean * 0.18, -this.yaw * 0.30, 0); this.kid.updateMatrixWorld(true);
    const L = V().copy(kp); this.tor.worldToLocal(L); const ch = V(0, 0.27 * 1.28, -0.10), d = L.sub(ch).normalize(); d.z = Math.min(d.z, -0.25); d.normalize(); const reach = 0.30 - this.lean * 0.05 + Math.sin(t * 7) * 0.006 * this.lean, rp = ch.addScaledVector(d, reach); rp.y = clamp(rp.y, 0.14, 0.66); this.reel.position.lerp(rp, 1 - Math.exp(-14 * dt)); this.reel.rotation.set(0, 0, (o.reel || 0)); 
    for (const a of this.arm) { const S = a.u.position, tg = V().copy(this.reel.position).add(V(a.s * 0.095, 0, 0.01)), D = V().copy(tg).sub(S); let l = Math.min(D.length(), 0.475); D.normalize(); const A = 0.235, B = 0.245, ca = clamp((A * A + l * l - B * B) / (2 * A * l), -1, 1), sa = Math.sqrt(1 - ca * ca); const pole = V(a.s * 0.75, -0.62, 0.25).normalize(); pole.addScaledVector(D, -pole.dot(D)).normalize(); const e = V().copy(D).multiplyScalar(ca * A).addScaledVector(pole, sa * A), f = V().copy(D).multiplyScalar(l).sub(e).normalize(); a.u.quaternion.setFromUnitVectors(DOWN, e.normalize()); const iq = a.u.quaternion.clone().invert(); a.f.quaternion.setFromUnitVectors(DOWN, f.applyQuaternion(iq)); }
    this.kid.updateMatrixWorld(true); this.reel.getWorldPosition(this.hand); this.brid.set(0, -0.02, 0.12).applyMatrix4(K.matrixWorld);
    // đèn đung đưa
    const lv = this.lampV; for (let i = 0; i < 2; i++) { const f = (i ? -px * 2 : rz * 2) + Math.sin(t * 1.3 + i) * 0.05 * k; lv[i + 2] += (-(lv[i]) * 16 - lv[i + 2] * 1.1 + f * 14) * dt; lv[i] = clamp(lv[i] + lv[i + 2] * dt, -0.7, 0.7); } this.lamp.rotation.set(lv[1], 0, lv[0]); this.lamp.updateMatrixWorld(true); this.lampW.set(0, -0.26, 0).applyMatrix4(this.lamp.matrixWorld);
    // dải lụa, khăn, dây
    const h = [V(-0.12, -0.44, -0.02), V(0.12, -0.44, -0.02), V(-1.6, 0.33, -0.1), V(1.6, 0.33, -0.1)].map(p => p.applyMatrix4(K.matrixWorld)); const wz = -(3.2 + (o.speed ?? 4) * 0.35), w = V(0.7 + Math.sin(t * 0.4) * 0.8, 1.0, wz); this.tails.step(dt, h, w, o.cam);
    const nk = [V(0.05, 0.34 * 1.28, 0.10), V(0.10, 0.335 * 1.28, 0.08)].map(p => p.applyMatrix4(this.tor.matrixWorld)); this.scarf.step(dt, nk, V(4.2 + Math.sin(t * 2.2) * 3.2, 1.0 + Math.sin(t * 2.9) * 1.6, 2.2 + Math.sin(t * 1.7) * 1.6), o.cam, -3.4);
    const dist = this.hand.distanceTo(this.brid), sag = dist * (0.085 * (1 - o.tension) + 0.012 + o.slack * 0.14); this.line.set(this.hand, this.brid, sag); this.line.u.uVib.value = o.vib || 0; this.line.u.uCurve.value.set(Math.sin(t * 0.8) * 0.3 * (1 - o.tension), 0, -dist * 0.05 * (1 - o.tension)); this.line.u.uRes.value.set(this.pipe.w, this.pipe.h); this.line.u.uPx.value = 1.15 * this.pipe.w / this.pipe.cw * (1 + (o.hotLine || 0) * 0.8);
  }
}
M.tKite = { value: null };
