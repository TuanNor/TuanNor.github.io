// Phản hồi khi bắn trúng và các việc nhỏ quanh khớp: tia chạm, "ting" bằng hình lúc chín, nguội lại, vỡ đá, né sát, hồi tim. (Studio Đỏ - hiệu ứng giữ file này)
// Nguyên tắc: khớp càng mềm thì tia càng vàng và càng tròn trịa; càng cứng thì càng trắng và nhọn. Nhìn tia là biết sắp chín chưa.
import { MAU, LOM } from './toon.js';
import { HINH, TAM } from './fx.js';
import { ST } from '../sim/spine.js';
import { clamp, damp, sat, lerp, TAU } from '../core/math.js';

const DA = [0xb8a68f, 0x8d7d6a, 0xd9cbb4];
/** Sân sáng (nen) và thân sáng (than): trắng chìm mất, nên sao và tia đi từ cam đậm sang vàng thay vì từ trắng sang vàng. */
const SANG = { b4: { nen: 1, than: 1 }, b5: { nen: 0, than: 1 }, b6: { nen: 1, than: 1 }, b7: { nen: 1, than: 1 } };
/** Viên đạn chạm khớp ở độ cao nào (luật chỉ tính trên mặt đất). Đường đạn trong minionView cũng bay tới đúng độ cao này. */
export const yCham = n => clamp(1.15, n.y - n.r * 0.35, n.y + n.r * 0.7);
/** Chữ cao bằng mấy phần màn hình -> bao nhiêu mét tại chỗ đó. */
const coChu = (st, x, y, z, phan) => { const o = st.toScreen(x, y, z, coChu.o ||= {}); return phan * Math.max(Math.min(st.w, st.h), st.h * 0.6) / Math.max(4, o.k); };

/** Vài sự kiện riêng của từng ca mà họa sĩ chưa làm: chỉ tóe nhẹ, không lấn phần diễn. */
const RIENG = {
  dennap: (f, e) => { f.hat({ x: e.x, y: 1.6 + e.k * 2.4, z: e.z, life: 0.16, s0: 1, s1: 0.3, color: 0xfff3c4, shape: HINH.sao, sang: true }); f.burst(e.x, 1.6 + e.k * 2.4, e.z, { n: 2, color: [0xfff3c4, 0xffffff], speed: 5, up: 3, grav: 14, s0: 0.26, life: 0.3, shape: HINH.tia, sang: true }); },
  loVo: (f, e) => { const y = e.y ?? 3; f.tam({ hinh: TAM.vong, x: e.x, y, z: e.z, s0: 0.6, s1: 1.7, dur: 0.24, color: 0xffffff, w: 0.12 }); f.burst(e.x, y, e.z, { n: 7, color: [0xffffff, 0xd8f0ff, MAU.khoi], speed: 4, up: 3, s0: 0.34, shape: HINH.dom, life: 0.5, grav: 5 }); },
  cucRa: (f, e) => { f.burst(e.x, 1, e.z, { n: 12, color: [0x8c2a6b, 0xc45a9e, 0xffffff], speed: 7, up: 6, grav: 16, s0: 0.5, shape: HINH.giot, life: 0.6 }); f.ring(e.x, e.z, { r1: 3, dur: 0.35, color: 0xffffff, w: 0.4 }); },
  cucTrung: (f, e) => { f.tam({ hinh: TAM.bung, x: e.x, y: 1, z: e.z, s0: 0.3, s1: 1, dur: 0.12, w: 0.1, color: 0xf0a6d4 }); f.burst(e.x, 1, e.z, { n: 3, color: [0x8c2a6b, 0xf0a6d4], speed: 5, up: 4, grav: 16, s0: 0.3, shape: HINH.dom, life: 0.35 }); },
  cucVo: (f, e, st) => { f.burst(e.x, 1, e.z, { n: 26, color: [0x8c2a6b, 0xc45a9e, 0xffffff, MAU.khoi], speed: 10, up: 9, grav: 16, s0: 0.55, shape: HINH.dom, life: 0.9 }); f.tam({ hinh: TAM.toe, nam: true, sang: false, x: e.x, y: 0.05, z: e.z, s0: 0.8, s1: 3, dur: 1.4, giu: 0.5, color: 0x8c2a6b, al: 0.7, nhanh: 1 }); f.tam({ hinh: TAM.bung, x: e.x, y: 1, z: e.z, s0: 1, s1: 4, dur: 0.3, color: 0xffffff, w: 0.3 }); st.shake(0.7); },
  conNgu: (f, e) => { for (let i = 0; i < 3; i++) f.hat({ x: e.x + (Math.random() - 0.5) * 0.6, y: 1 + i * 0.3, z: e.z, vy: 1.6, vx: 0.4, life: 1.1, s0: 0.34, s1: 0.2, delay: i * 0.16, color: 0xffb4c8, shape: HINH.tim, rot: 0 }); },
  darung: (f, e) => f.burst(e.x, 2, e.z, { n: 8, color: DA, speed: 5, up: 5, grav: 20, s0: 0.45, s1: 0.3, shape: HINH.manh, life: 0.7, vr: 12 }),
};

export class Trung {
  constructor(stage, fx, cv) { this.st = stage; this.fx = fx; this.cv = cv; const n = cv.b.sk.nodes.length; this.mem = new Float32Array(n).fill(1); this.tN = 0; this.t = 0;
    this.nong = new Float32Array(n); this.giu = new Float32Array(n); this.vang = new Float32Array(n); this.hoi = new Float32Array(n); this.con = 0; this.dem = 0; this.ghi = 0; this.bat = 0; this.S = SANG[cv.b.def.id] || { nen: 0, than: 0 }; fx.sangNen = this.S.nen; this.cao = { b3: 0.75, b4: 0.5 }[cv.b.def.id] || 0; this.da = cv.b.def.id === 'b4'; this.xoaLom(); }
  /** Chỉ da và tay chân mới gợn, nóng lên. Đồ đạc đeo trên người, con nhỏ, cục u thì không: cục u có màu riêng để đọc độ mềm. Ca nào họa sĩ dựng thân riêng (không có da ống) thì bật cho cả thân. */
  batRung() {
    const cv = this.cv, bat = m => { const r = m?.userData?.rung; if (r) r.value = 1; }; if (cv.skins.length) { for (const s of cv.skins) bat(s.mat); bat(cv.limbs?.c?.material); bat(cv.limbs?.b?.material); } else cv.grp.traverse(o => { if (o !== cv.kU && o !== cv.kC) bat(o.material); });
  }
  xoaLom() { for (const q of LOM.uLm.value) q.x = 0; for (const q of LOM.uNk.value) q.y = 0; }
  on(e, w) {
    const f = this.fx, st = this.st, n = e.node != null ? w.boss.sk.nodes[e.node] : null;
    switch (e.type) {
      case 'soft': if (n) { this.mem[e.node] = e.k; if (e.src !== 'lan') this.giu[e.node] = 0.45; } break;
      case 'heat': if (n) this.giu[e.node] = 0.3; break;
      case 'crackStart': this.xoaLom(); this.nong.fill(0); break;
      case 'impact': this.cham(e, w, n); break;
      case 'deflect': if (n && e.src === 'sung') this.nay = n.i; break;                    // khớp còn khóa: viên đạn dội ra, xem cham()
      case 'armorHit': if (n) f.burst(n.x, this.cv.top(n, 0.6), n.z, { n: 2, color: DA, speed: 6, up: 5, grav: 20, s0: 0.24, s1: 0.18, shape: HINH.manh, life: 0.4, vr: 14 }); break;
      case 'armorBreak': { const y = this.cv.top(n); f.burst(n.x, y, n.z, { n: 16, color: DA, speed: 8, up: 9, grav: 22, r: n.r * 0.5, s0: 0.62, s1: 0.45, shape: HINH.manh, life: 0.85, vr: 14 }); f.tam({ hinh: TAM.bung, x: n.x, y, z: n.z, s0: n.r * 0.8, s1: n.r * 2.1, dur: 0.18, w: 0.3, color: 0xffe9c8, gan: 1.2 }); f.burst(n.x, y, n.z, { n: 6, color: 0xe8dcc8, speed: 4, up: 3, s0: 0.9, s1: 0.3, al: 0.75, shape: HINH.khoi, life: 0.55, drag: 4 }); st.shake(0.32); break; }
      case 'ripe': this.chin(e, w, n); break;
      case 'relapse': this.nguoi(n); break;
      case 'waveHit': if (n) { const y = this.cv.top(n), m = Math.min(1, 0.45 + (e.n || 1) * 0.09); f.tam({ hinh: TAM.bung, x: n.x, y, z: n.z, s0: n.r * 0.6 * m, s1: n.r * 1.6 * m, dur: 0.12 + 0.04 * m, w: 0.45, color: 0xffd9df, gan: 1.2 }); f.burst(n.x, y, n.z, { n: 5, color: [0xffffff, 0xffc9d2], speed: 6, up: 4, grav: 14, s0: 0.34, shape: HINH.dom, life: 0.4 }); } break;
      case 'graze': for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; f.hat({ x: e.x + Math.cos(a) * 0.7, y: 1, z: e.z + Math.sin(a) * 0.7, vx: Math.cos(a) * 9, vz: Math.sin(a) * 9, vy: 1, life: 0.2, s0: 1.1, s1: 0.3, drag: 5, color: 0xffffff, shape: HINH.tia, sang: true }); } f.text('Hú hồn!', e.x, 2.5, e.z, { size: coChu(st, e.x, 2.5, e.z, 0.062), color: '#ffffff', font: 'Baloo 2', manh: true, dur: 0.6, vy: 1, tilt: 0 }); break;
      case 'heal': { const p = w.player; for (let i = 0; i < Math.min(9, e.n * 3); i++) f.hat({ x: p.x + (Math.random() - 0.5) * 1.3, y: p.y + 0.8 + Math.random() * 0.8, z: p.z + (Math.random() - 0.5) * 0.6, vy: 2.6 + Math.random() * 1.8, vx: (Math.random() - 0.5), drag: 1, life: 0.9, s0: 0.55, s1: 0.3, fade: 0.6, delay: i * 0.05, rot: (Math.random() - 0.5) * 0.5, color: MAU.khoi, shape: HINH.tim }); break; }
      case 'oil': f.hat({ x: e.x, y: 1.2, z: e.z, life: 0.16, s0: 0.9, s1: 0.4, al: 0.7, color: MAU.khoi, shape: HINH.vong, sang: true }); break;
      case 'shield': f.ring(e.x, e.z, { r0: 2.4, r1: 0.9, dur: 0.3, color: MAU.chin, w: 0.4 }); f.tam({ hinh: TAM.loe, x: e.x, y: 1.2, z: e.z, s0: 1, s1: 3, dur: 0.25, color: MAU.chin }); break;
      case 'hurt': st.shake(0.6); { const a = Math.atan2(w.player.z - (e.srcZ ?? e.z), w.player.x - (e.srcX ?? e.x)); f.burst(e.x, 1.1, e.z, { n: 6, dir: a, cone: 1.4, color: [0xffffff, 0xffc2cc], speed: 13, up: 3, s0: 1.3, s1: 0.4, drag: 5, shape: HINH.tia, life: 0.26, sang: true }); f.tam({ hinh: TAM.bung, x: e.x, y: 1.1, z: e.z, s0: 0.5, s1: 1.6, dur: 0.15, w: 0.2, color: MAU.dau }); } break;
      default: RIENG[e.type]?.(f, e, st, w);
    }
  }
  /** Một viên chạm đích. Da lõm xuống rồi một vòng gợn lan ra (shader), sao và tia dội ngược, giọt văng. Cứ ba viên có một viên nhấn mạnh hơn, nghe và nhìn thành nhịp.
   *  e.gan = đứng gần cỡ nào. Khớp càng mềm thì vòng càng rộng, giọt càng to và càng vàng. */
  cham(e, w, n) {
    const f = this.fx, gan = e.gan || 0, nay = n && this.nay === n.i && n.st === ST.LOCK; this.nay = -1; const chin = n && n.st === ST.RIPE, k = !n ? 1 : chin ? 0 : this.mem[n.i], vang = n && !nay ? 1 - k : 0, x = e.x, z = e.z, y = n ? yCham(n) : 0.9, lui = e.a + Math.PI, che = n ? this.khuat(x, y, z, w, n) : 0, nhan = ++this.dem % 3 === 0, manh = (nhan ? 1.4 : 1) * (che ? 1.2 : 1), keo = Math.max(4.5, che), S = this.S.than;      // che > 0: chỗ trúng khuất sau đầu hay thân trùm, kéo sao và vòng nổ ra trước chỗ che cho mắt thấy là có trúng
    const mau = nay ? 0xc9c2cc : k > 0.72 ? (S ? 0xff7a24 : this.ghi > 0.5 ? 0xffefc4 : 0xffffff) : k > 0.4 ? (S ? 0xff9a1c : 0xffe08a) : MAU.chin;
    if (n) { const i = this.con = (this.con + 1) % 5, L = LOM.uLo.value[i], M = LOM.uLm.value[i]; L.set(lerp(x, n.x, 0.22), n.y + n.r * 0.5, lerp(z, n.z, 0.22), 0); M.set((nay ? 0.3 : 0.55 + 0.25 * gan + 0.35 * vang) * manh, vang, n.r * (nay ? 0.7 : 1.05 + 0.45 * vang + 0.25 * gan), 0); }
    f.tam({ hinh: TAM.no, sang: false, x, y, z, s0: 0.3 + 0.14 * gan, s1: (nay ? 0.42 : Math.max(0.66 + 0.26 * vang + 0.26 * gan, coChu(this.st, x, y, z, 0.055))) * manh * (1 - 0.38 * this.ghi), dur: 0.11, giu: 0.85, color: mau, gan: keo, rot: Math.random() * TAU });
    if (!nay) f.tam({ hinh: TAM.vong, x, y, z, s0: 0.2, s1: (0.65 + 0.45 * vang + 0.25 * gan) * manh * (1 - 0.3 * this.ghi), w: che || S ? 0.13 : 0.08, dur: 0.17, color: mau, sang: !S, al: che || S ? 0.95 : 0.55, gan: keo });
    const so = nay ? 1 : 2 + (gan > 0.4 ? 1 : 0); for (let i = 0; i < so; i++) { const a = lui + (Math.random() - 0.5) * 2, v = 6 + 8 * gan + Math.random() * 4; f._hat(TIA, x, y, z, Math.cos(a) * v, 2 + Math.random() * 4, Math.sin(a) * v, 0.14 + Math.random() * 0.1, (0.9 + 0.45 * gan) * (1 - 0.4 * this.ghi), 0.2, 0, 0, mau); }
    if (che && !nay) { for (let i = 0; i < (nhan ? 3 : 1); i++) { const g = (Math.random() - 0.5) * 1.5, v = 15 + Math.random() * 6; f._hat(VOT, x + g * 0.7, y + 1, z, Math.sin(g) * v, Math.cos(g) * v, -2, 0.2 + Math.random() * 0.08, 1.35 * manh, 0.5, 0, 0, mau); } for (let i = 0; i < 2; i++) f._hat(ROI, x, y + 1.2, z, (Math.random() - 0.5) * 6, 11 + Math.random() * 3, -1 - Math.random() * 2, 0.6, 0.38, 0.14, 0, 0, i ? 0xffffff : mau); }      // tia và giọt vọt lên khỏi chỗ che
    if (nay) { const a = lui + (Math.random() - 0.5) * 1.6; f._hat(ROI, x, y, z, Math.cos(a) * 5, 5, Math.sin(a) * 5, 0.5, 0.2, 0.16, 0, 9, 0xe9dfd0); return; }             // chưa tới lượt: viên đạn dội ra rồi rơi
    if (!n) return; if (this.da) { for (let i = 0; i < (nhan ? 4 : 1); i++) { const a = lui + (Math.random() - 0.5) * 2.6, v = 4 + Math.random() * 5; f._hat(VUN, x, y + 0.3, z, Math.cos(a) * v, 6 + Math.random() * 5, Math.sin(a) * v, 0.55 + Math.random() * 0.2, 0.34 + Math.random() * 0.22, 0.26, Math.random() * TAU, (Math.random() - 0.5) * 22, DAXAM[(Math.random() * 3) | 0]); } if (nhan) for (let i = 0; i < 3; i++) { const a = lui + (i - 1) * 1.1; f._hat(BUI, x, y + 0.2, z, Math.cos(a) * 3.4, 1.6, Math.sin(a) * 3.4, 0.45, 0.5, 1.5, Math.random() * TAU, 0.6, 0xa9825a); } }      // trùm đá: mỗi viên làm bong vụn, viên nhấn tung bụi
    const G = (S ? GIOTS : GIOT)[k > 0.66 ? 0 : k > 0.33 ? 1 : 2], sg = nhan ? 4 : 2; for (let i = 0; i < sg; i++) { const a = lui + (Math.random() - 0.5) * 3, v = 2.6 + 3 * gan + Math.random() * 2.6; f._hat(ROI, x, y + 0.25, z, Math.cos(a) * v, 5 + Math.random() * 3.5, Math.sin(a) * v, 0.42 + Math.random() * 0.16, 0.24 + 0.2 * vang + 0.06 * gan, 0.08, 0, 0, G[(Math.random() * G.length) | 0]); }
  }
  /** Điểm (x,y,z) có bị khớp nào của trùm chắn khỏi máy quay không. Trả về số mét phải kéo hình lại gần máy quay để ra khỏi chỗ chắn, 0 = thấy rõ. Đầu thường to hơn khớp nên tính rộng ra; cao = đàn con ngồi lưng (b3), vỏ đá (b4) nhô thêm mấy mét. */
  khuat(x, y, z, w, n) {
    const C = this.st.pos, dx = C.x - x, dy = C.y - y, dz = C.z - z, L = Math.hypot(dx, dy, dz) || 1; let k = 0;
    for (const m of w.boss.sk.nodes) { const a = m.x - x, b = m.y - y, c = m.z - z, s = (a * dx + b * dy + c * dz) / L, R = m.r * (m.treat ? 0.84 : 1.22) + (m === n ? 0 : this.cao), h = R * R - (a * a + b * b + c * c - s * s); if (s > 0.35 && h > 0) k = Math.max(k, s + Math.sqrt(h) + 1); } return k;
  }
  /** Khớp chín: TING. Hai vòng ngân như tiếng chuông, một ngôi sao chữ thập, và tia vàng chạy sang mọi khớp chín bên cạnh (chuỗi vừa dài thêm). */
  chin(e, w, n) {
    const f = this.fx, st = this.st, y = this.cv.top(n), r = n.r, N = w.boss.sk.nodes; this.mem[n.i] = 1;
    f.tam({ hinh: TAM.loe, x: n.x, y: y + 0.3, z: n.z, s0: r * 1.4, s1: r * 3.7, dur: 0.26, color: MAU.chin, gan: 1.6, rot: 0.78, nhanh: 1 }); f.tam({ hinh: TAM.loe, x: n.x, y: y + 0.3, z: n.z, s0: r * 0.8, s1: r * 2.3, dur: 0.3, delay: 0.05, color: 0xfff3c4, gan: 1.6 });
    f.tam({ hinh: TAM.vong, x: n.x, y: y + 0.2, z: n.z, s0: r * 0.8, s1: r * 2.0, w: 0.16, dur: 0.3, color: MAU.chin, gan: 1.4, nhanh: 1 }); f.tam({ hinh: TAM.vong, x: n.x, y: y + 0.2, z: n.z, s0: r * 0.8, s1: r * 2.8, w: 0.1, dur: 0.38, delay: 0.08, color: MAU.chin, al: 0.6, gan: 1.4, nhanh: 1 });
    f.burst(n.x, y, n.z, { n: 8, color: [MAU.chin, 0xfff0a0, 0xffffff], speed: 6, up: 6, grav: 9, r: r * 0.6, s0: 0.42, shape: HINH.sao, life: 0.5, sang: true }); st.shake(0.12); st.punch(0.014);
    for (const j of w.boss.sk.adj[n.i]) { const m = N[j]; if (m.st !== ST.RIPE || !m.treat) continue; const dx = n.x - m.x, dy = this.cv.top(n) - this.cv.top(m), dz = n.z - m.z; for (let i = 0; i < 7; i++) f._hat(NOI, m.x + dx * 0.08 * i, this.cv.top(m) + 0.5 + dy * 0.08 * i, m.z + dz * 0.08 * i, dx * 4.2, dy * 4.2, dz * 4.2, 0.18 + i * 0.01, 1.5, 0.6, 0, 0, MAU.chin); f.tam({ hinh: TAM.loe, x: m.x, y: this.cv.top(m) + 0.3, z: m.z, s0: m.r * 0.8, s1: m.r * 1.9, dur: 0.2, color: MAU.chin, al: 0.8, gan: 1.4 }); }
    const c = coChu(st, n.x, y, n.z, e.size > 1 ? 0.07 + Math.min(9, e.size) * 0.0085 : 0.06), [X, Y, Z] = this.choChu(n, y, c * (e.size > 1 ? 0.62 : 1.2), c * 0.62, w); f.text(e.size > 1 ? 'x' + e.size : 'TING!', X, Y, Z, { size: c, dur: 0.75, vy: c * 0.3, kieu: e.size > 1 ? 'nen' : 'bay' });
  }
  /** Chỗ đặt chữ cạnh khớp vừa chín: ngoài mép khớp, ưu tiên phía xa người chơi, tránh đè lên khớp đang bắn và khớp sắp đạp. rong, cao: nửa bề ngang, nửa bề cao của chữ (mét). */
  choChu(n, y, rong, cao, w) {
    const m = this.st.cam.matrixWorld.elements, p = w.player, ngang = (a, b, c) => a * m[0] + b * m[1] + c * m[2], dung = (a, b, c) => a * m[4] + b * m[5] + c * m[6], dx = n.x - p.x, dz = n.z - p.z, g0 = Math.atan2(dung(dx, 0, dz), ngang(dx, 0, dz)); let tot = 1e9, X = 0, Y = 0;
    for (const lech of [0, 0.8, -0.8, 1.6, -1.6]) { const c = Math.cos(g0 + lech), s = Math.sin(g0 + lech), k = n.r * 1.2 + Math.abs(c) * rong + Math.abs(s) * cao, u = c * k, v = s * k; let phat = Math.abs(lech) * 0.35;
      for (const q of w.boss.sk.treat) { if (q === n || q.st === ST.CURED || q.st === ST.LOCK) continue; const a = q.x - n.x, b = q.y + q.r * 0.4 - y, d = q.z - n.z; if (Math.hypot(Math.max(0, Math.abs(ngang(a, b, d) - u) - rong), Math.max(0, Math.abs(dung(a, b, d) - v) - cao)) < q.r) phat += q.st === ST.RIPE || q === p.target?.n ? 1.5 : 0.5; } if (phat < tot) { tot = phat; X = u; Y = v; } }
    return [n.x + m[0] * X + m[4] * Y, y + m[1] * X + m[5] * Y, n.z + m[2] * X + m[6] * Y];
  }
  /** Để nguội mất: xìu xuống, phả khói xám, có một câu ngắn để người mới hiểu chuyện gì vừa xảy ra. */
  nguoi(n) {
    const f = this.fx, st = this.st, y = this.cv.top(n); this.mem[n.i] = 0.5; f.burst(n.x, y, n.z, { n: 7, color: [0x9fb0bd, 0x7d8b99], speed: 2.4, up: 3.4, r: n.r * 0.4, s0: 0.85, s1: 0.4, al: 0.75, shape: HINH.khoi, life: 0.75, drag: 2.5 }); f.tam({ hinh: TAM.vong, x: n.x, y: y + 0.2, z: n.z, s0: n.r * 1.5, s1: n.r * 0.5, w: 0.2, dur: 0.3, color: 0x9fb0bd, sang: false, al: 0.8, gan: 1.2 });
    if (st.time - this.tN > 1.2) { this.tN = st.time; f.text('Nguội mất rồi!', n.x, y + 1.1, n.z, { size: coChu(st, n.x, y, n.z, 0.06), color: '#c3d2de', font: 'Baloo 2', manh: true, dur: 1, vy: 0.8, tilt: 0 }); }
  }
  /** Mỗi khung: tuổi các vòng gợn, súng đang ghì, vết nóng loang trên lưng, khói bốc khi sắp chín. */
  update(dt, w) {
    const st = this.st, f = this.fx, p = w.player, N = w.boss.sk.nodes, L = LOM.uLo.value, M = LOM.uLm.value, tg = dt * f.tg; this.t += dt; if (this.bat < 3 && this.t > [0, 0.4, 2][this.bat]) { this.bat++; this.batRung(); }
    for (let i = 0; i < 5; i++) if (M[i].x > 0 && (L[i].w += tg) > 0.85) M[i].x = 0;
    // ghì súng: chỗ lõm dính theo đầu súng, vòng gợn tỏa liên tục, máy quay run li ti
    const q = p.target?.n, ghi = w.mode === 'play' && p.firing && q && (q.st === ST.STIFF || q.st === ST.RIPE) ? p.ghi || 0 : 0; this.ghi = damp(this.ghi, ghi, 13, dt);
    if (this.ghi > 0.04 && q) { const dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz) || 1, v = q.st === ST.RIPE ? 1 : 1 - this.mem[q.i]; L[5].set(q.x + dx / d * q.r * 0.62, q.y + q.r * 0.5, q.z + dz / d * q.r * 0.62, this.t); M[5].set(this.ghi * (0.6 + 0.5 * v), v, 0.75 + 0.55 * v, 1); st.shake(0.2 * this.ghi); } else M[5].x = 0;
    // vết nóng: ba khớp đang được nắn, loang rộng và ngả vàng theo độ mềm
    const a = this.nong; let i0 = -1, i1 = -1, i2 = -1; for (let i = 0; i < a.length; i++) { const n = N[i], dang = (this.giu[i] -= tg) > 0 && n.st !== ST.CURED; a[i] = damp(a[i], dang ? 1 : 0, dang ? 9 : 1.6, tg); this.vang[i] = damp(this.vang[i], n.st === ST.RIPE ? 1 : 1 - this.mem[i], 8, tg); if (n.st === ST.CURED) a[i] = 0; if (a[i] < 0.02) continue;
      if (i0 < 0 || a[i] > a[i0]) { i2 = i1; i1 = i0; i0 = i; } else if (i1 < 0 || a[i] > a[i1]) { i2 = i1; i1 = i; } else if (i2 < 0 || a[i] > a[i2]) i2 = i;
      const v = this.vang[i]; if (dang && v > 0.42 && n.st === ST.STIFF) for (this.hoi[i] += tg * (5 + 22 * (v - 0.42)); this.hoi[i] > 1; this.hoi[i]--) { const g = Math.random() * TAU, r = n.r * 0.6 * Math.random(); f._hat(KHOI, n.x + Math.cos(g) * r, this.cv.top(n) + 0.25, n.z - n.r * 0.55 + Math.sin(g) * r * 0.3, (Math.random() - 0.5) * 0.9, 2.2 + Math.random() * 1.6, (Math.random() - 0.5) * 0.6, 0.6 + Math.random() * 0.3, 0.3 + 0.25 * v, 0.85 + 0.35 * v, Math.random() * TAU, 0.8, v > 0.75 ? 0xffe9b8 : 0xffffff); } }
    for (let j = 0; j < 3; j++) { const i = j === 0 ? i0 : j === 1 ? i1 : i2, A = LOM.uNo.value[j], B = LOM.uNk.value[j]; if (i < 0) { B.y = 0; continue; } const n = N[i], v = this.vang[i]; A.set(n.x, n.y + n.r * 0.55, n.z, n.r * (0.66 + 0.72 * v)); B.set(Math.pow(v, 1.15), a[i], this.t + i, n.st === ST.STIFF ? n.r * (0.35 + 0.21 * n.hp / (n.max || 1)) : n.st === ST.RIPE ? n.r * 0.44 : 0); }
  }
}
const TIA = { drag: 6, shape: HINH.tiaV, fade: 0.55 }, VOT = { drag: 3, shape: HINH.tiaV, fade: 0.6 }, ROI = { drag: 0.5, grav: 20, shape: HINH.dom }, KHOI = { drag: 0.8, shape: HINH.khoi, al: 0.34, fade: 0.2 }, GIOT = [[0xffffff, 0xffc9d2], [0xffe9b0, 0xffc9a8], [MAU.chin, 0xfff0a0]], GIOTS = [[0xff8a3d, 0xffffff], [0xff8f1f, 0xffc46b], [MAU.chin, 0xff9a1a]], NOI = { drag: 1, shape: HINH.tia, sang: true, fade: 0.3 }, VUN = { drag: 0.6, grav: 24, shape: HINH.manh, fade: 0.8 }, BUI = { drag: 4, shape: HINH.khoi, al: 0.55, fade: 0.15 }, DAXAM = [0x5d6878, 0x7f8a9a, 0x4a4452];
