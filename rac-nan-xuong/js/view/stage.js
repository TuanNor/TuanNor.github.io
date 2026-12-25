// Sân khấu: renderer, ánh sáng, máy quay (đi theo, rung, giật, quay phim, cảnh nền menu), tự chỉnh độ nét theo máy. (Studio Xanh - kỹ sư giữ)
import { THREE, G } from './toon.js';
import { MayQuay } from './mayquay.js';
import { clamp, damp, sat } from '../core/math.js';
import { doc, ghi } from '../core/caidat.js';

// Các nấc chất lượng: phần độ nét so với tối đa của máy, cỡ bản đồ bóng, mấy khung mới vẽ lại bóng một lần. Đổi nấc không phải biên dịch lại shader nên không khựng.
const NAC = [[1, 1024, 2], [0.84, 1024, 2], [0.7, 1024, 2], [0.58, 512, 2], [0.48, 512, 3]];
const XA_GOC = 24.68;                                        // khoảng cách máy quay lúc họa sĩ chỉnh sương mù (màn ngang)

export class Stage {
  constructor(canvas, { test = false } = {}) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test });
    this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.shadowMap.autoUpdate = false; this.r.debug.checkShaderErrors = test;          // bản chơi thật khỏi hỏi lại GPU sau mỗi lần biên dịch shader (câu hỏi đó làm khựng khung hình)
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, 1, 170);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x8a7f9a, 1.5); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff1dc, 2.3); this.sun.castShadow = true; this.sun.shadow.mapSize.set(1024, 1024);
    const s = this.sun.shadow.camera; s.left = -24; s.right = 24; s.top = 20; s.bottom = -20; s.near = 1; s.far = 70; this.sun.shadow.bias = -0.0015; this.sun.shadow.normalBias = 0.06;
    this.scene.add(this.sun, this.sun.target);
    this.bg = new THREE.Color(0x20303a); this.scene.background = this.bg.clone(); this.suong = [40, 90]; this.scene.fog = new THREE.Fog(this.bg.getHex(), 40, 90);
    this.mq = new MayQuay(); this.T = new THREE.Vector3(0, 0, 2); this.trauma = 0; this.zoom = 1; this.zv = 0; this.cine = null; this.canh = null; this.time = 0; this.khungSo = 0;
    this.pos = new THREE.Vector3(); this.lookP = new THREE.Vector3(); this.q = { px: 1 }; this.net = 'tu'; this.nac = test ? 0 : clamp(doc('nac', 0) | 0, 0, NAC.length - 1); this.do = { tb: 16.7, t: 0, n: 0, nghi: 3, truoc: 0, thu: 0 };
    this.mat = false; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.mat = true; }); canvas.addEventListener('webglcontextrestored', () => { this.mat = false; this.veBong = true; this.onHoiPhuc?.(); });
    this.setMood({}); this.resize();
  }
  /** Màu và ánh sáng của sân: {bg, fog:[gần,xa], sun:{color,k,pos}, hemi:{sky,ground,k}, cam:{k,pitch,z}} */
  setMood(m) {
    if (m.bg != null) { this.bg.set(m.bg); this.scene.fog.color.set(m.bg); }
    if (m.fog) this.suong = [m.fog[0], m.fog[1]];
    const s = m.sun || {}; if (s.color != null) this.sun.color.set(s.color); if (s.k != null) this.sun.intensity = s.k; const p = s.pos || [9, 20, 9]; this.sun.position.set(...p);
    const h = m.hemi || {}; if (h.sky != null) this.hemi.color.set(h.sky); if (h.ground != null) this.hemi.groundColor.set(h.ground); if (h.k != null) this.hemi.intensity = h.k;
    this.mq.datCam(m.cam); if (this.w) this.resize(this.w, this.h);
  }
  /** Phần mép màn hình bị giao diện che: {tren, duoi, trai, phai} 0..1. null = tự đoán theo cỡ màn hình. */
  set le(v) { this.mq.leDat = v; this.mq.khung(this.w, this.h); }
  get le() { return this.mq.le; }
  resize(w = window.innerWidth, h = window.innerHeight) {
    this.w = w; this.h = h; const [k, bong] = NAC[this.nac], cham = matchMedia('(pointer: coarse)').matches, toiDa = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((cham ? 2.6e6 : 5.5e6) / (w * h)));
    this.q.px = Math.max(Math.min(0.6, toiDa), toiDa * k); this.r.setPixelRatio(this.q.px); this.r.setSize(w, h, false); if (this.sun.shadow.mapSize.x !== bong) { this.sun.shadow.mapSize.set(bong, bong); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; } this.veBong = true;
    const q = this.mq; q.khung(w, h); this.portrait = q.doc; this.cam.aspect = w / h; this.cam.fov = this.canh ? 34 : q.fov; this.dist = q.dist; this.pitch = q.pitch;
    const c = this.canh; if (c && (c.lechX || c.lechY)) this.cam.setViewOffset(w, h, -(c.lechX || 0) * w, (c.lechY || 0) * h, w, h); else this.cam.clearViewOffset(); this.cam.updateProjectionMatrix();
  }
  shake(v) { this.trauma = Math.min(1.4, Math.max(this.trauma, v)); }
  /** Giật khung hình: v > 0 là phóng to nhanh rồi thả về. */
  punch(v) { this.zv -= v * 9; }
  /** Bắt đầu một ca (canh = null) hoặc cảnh nền cho menu: máy quay đứng sẵn đúng chỗ. */
  vaoCa(w, canh = null) { this.canh = canh; this.cine = null; this.trauma = 0; this.zoom = 1; this.zv = 0; this.do.nghi = 2.5; this.resize(this.w, this.h); if (!canh) this.mq.nhay(w); this.update(0, w); }
  update(dt, w) {
    this.time += dt; G.uTime.value = this.time; const h = Math.min(dt, 1 / 30);
    this.zv += ((1 - this.zoom) * 160 - this.zv * 18) * h; this.zoom += this.zv * h; this.trauma = Math.max(0, this.trauma - dt * 1.9);
    if (this.canh) this.quayCanh(w); else {
      const q = this.mq, T = this.T; if (dt > 0) q.update(dt, w); T.set(q.T.x, q.T.y, q.T.z); const D = q.D * this.zoom; this.pos.set(T.x, T.y + q.sp * D, T.z + q.cp * D); this.lookP.copy(T); this.xa = q.D;
    }
    // máy quay phim (cú RẮC) hòa vào máy quay thường theo k 0..1
    if (this.cine) { const c = this.cine; this.pos.lerp(c.pos, c.k); this.lookP.lerp(c.look, c.k); }
    const s = this.trauma * this.trauma * (window.__rung ?? 1), t = this.time * 31;
    this.cam.position.copy(this.pos); this.cam.position.x += Math.sin(t * 1.3) * s * 0.9; this.cam.position.y += Math.sin(t * 1.7 + 2) * s * 0.7;
    this.cam.up.set(Math.sin(t * 1.1) * s * 0.05, 1, 0); this.cam.lookAt(this.lookP); this.cam.updateMatrixWorld();
    this.sun.target.position.set(this.T.x * 0.5, 0, this.T.z * 0.5); const f = this.scene.fog, l = Math.max(0, this.xa - XA_GOC); f.near = this.suong[0] + l; f.far = this.suong[1] + l;
    this.scene.background.copy(this.bg).lerp(XBG, G.uX.value * (G.uL.value.z > 1e5 ? 1 : 0));
  }
  /** Cảnh nền menu: lượn chậm quanh con quái, đủ gần để thấy mặt. */
  quayCanh(w) {
    const c = this.canh, a = (c.goc ?? 0.3) + Math.sin(this.time * 0.13) * (c.quay ?? 0.28), cao = c.cao ?? 0.5, ty = Math.tan((this.cam.fov * Math.PI) / 360), tx = ty * this.cam.aspect, rx = Math.cos(a), rz = -Math.sin(a), fx = Math.sin(a) * Math.cos(cao), fz = Math.cos(a) * Math.cos(cao), fy = Math.sin(cao), ux = -Math.sin(a) * fy, uz = -Math.cos(a) * fy, uy = Math.cos(cao);
    let r0 = 1e9, r1 = -1e9, u0 = 1e9, u1 = -1e9, f0 = 1e9, f1 = -1e9; for (const n of w.boss.sk.nodes) { const r = n.x * rx + n.z * rz, u = n.x * ux + n.y * uy + n.z * uz, f = n.x * fx + n.y * fy + n.z * fz; r0 = Math.min(r0, r - n.r); r1 = Math.max(r1, r + n.r); u0 = Math.min(u0, u - n.r); u1 = Math.max(u1, u + n.r); f0 = Math.min(f0, f); f1 = Math.max(f1, f); }
    const r = (r0 + r1) / 2, u = (u0 + u1) / 2, f = (f0 + f1) / 2, D = Math.max((r1 - r0) / 2 / tx, (u1 - u0) / 2 / ty) * 1.12 * (c.gan ?? 1) + (f1 - f0) * 0.3; this.T.set(r * rx + u * ux + f * fx, u * uy + f * fy, r * rz + u * uz + f * fz);
    this.pos.set(this.T.x + fx * D, this.T.y + fy * D, this.T.z + fz * D); this.lookP.copy(this.T); this.xa = D;
  }
  /** Bóng đổ chỉ vẽ lại cách khung. three.js nhớ "vật này đã gửi dữ liệu ở khung số mấy", mà số khung lại tăng giữa lượt duyệt cảnh và lượt vẽ bóng: khung nào có vẽ bóng thì khung kế tiếp
   *  tưởng xương và lưới đã mới rồi, bỏ qua, và vẽ thân ở chỗ cũ. Nên khung không vẽ bóng phải tự tăng số khung trước khi vẽ. (Phiếu X01) */
  render() {
    if (this.mat) return; const bong = this.r.shadowMap; bong.needsUpdate = this.veBong || this.khungSo % NAC[this.nac][2] === 0; this.khungSo++; this.veBong = false;
    if (!bong.needsUpdate) this.r.info.render.frame++; this.r.render(this.scene, this.cam);
  }

  // ------------------------------------------------------------ TỰ CHỈNH ĐỘ NÉT
  /** net: 'tu' tự chỉnh theo máy · 'dep' luôn nét nhất · 'nhe' luôn nhẹ nhất. */
  datNet(net) { if (net === this.net) return; this.net = net; this.datNac(net === 'dep' ? 0 : net === 'nhe' ? 3 : clamp(doc('nac', 0) | 0, 0, NAC.length - 1)); }
  datNac(n) { n = clamp(n, 0, NAC.length - 1); if (n === this.nac) return; this.nac = n; this.resize(this.w, this.h); this.do.nghi = 2.2; this.do.t = this.do.n = 0; }
  /** Gọi mỗi khung với thời gian khung thật. Chậm đều thì hạ một nấc; hạ rồi mà không nhanh hơn (nghẽn ở chỗ khác) thì trả lại nấc cũ; rảnh lâu thì thử nâng, hỏng là thôi luôn. */
  autoQuality(ms) {
    const d = this.do; if (this.net !== 'tu' || ms > 120) return; if (d.nghi > 0) { d.nghi -= ms / 1000; return; } d.t += ms; d.n++; if (d.t < 1600) return;
    const tb = d.t / d.n, luc = d.truoc; d.t = d.n = 0; d.tb = tb;
    if (luc && d.vuaHa) { d.vuaHa = false; if (tb > luc * 0.94 && tb > 20.5) { d.ket = true; d.truoc = 0; return this.datNac(this.nac - 1); } }
    if (tb > 20.5 && !d.ket && this.nac < NAC.length - 1) { d.truoc = tb; d.vuaHa = true; d.ranh = 0; if (d.vuaNang) d.dungNang = true; d.vuaNang = false; this.datNac(this.nac + (tb > 30 && this.nac < 3 ? 2 : 1)); ghi('nac', this.nac); return; }
    d.vuaNang = false; if (tb < 17.4 && this.nac > 0 && !d.dungNang) { d.ranh = (d.ranh || 0) + 1; if (d.ranh >= 12) { d.ranh = 0; d.vuaNang = true; this.datNac(this.nac - 1); ghi('nac', this.nac); } } else d.ranh = 0;
  }

  /** Điểm trong thế giới -> pixel màn hình (k: 1 mét dài bao nhiêu pixel ở chỗ đó). */
  toScreen(x, y, z, o = {}) { const v = V.set(x, y, z).applyMatrix4(this.cam.matrixWorldInverse), d = -v.z; v.applyMatrix4(this.cam.projectionMatrix); o.x = (v.x * 0.5 + 0.5) * this.w; o.y = (-v.y * 0.5 + 0.5) * this.h; o.on = d > 0; o.k = this.h / (2 * Math.tan((this.cam.fov * Math.PI) / 360) * Math.max(0.1, d)); return o; }
  /** Pixel trên màn hình -> điểm trên mặt phẳng ngang cao y (tia từ máy quay). */
  toGround(sx, sy, y = 1, o = {}) { const c = this.cam.matrixWorld.elements, v = V.set((sx / this.w) * 2 - 1, 1 - (sy / this.h) * 2, 0.5).unproject(this.cam), dx = v.x - c[12], dy = v.y - c[13], dz = v.z - c[14], t = dy < -1e-4 ? (y - c[13]) / dy : 60; o.x = c[12] + dx * t; o.y = y; o.z = c[14] + dz * t; return o; }
}
const XBG = new THREE.Color(0x03131b), V = new THREE.Vector3();
