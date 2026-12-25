// Đồ nghề chung cho bốn trận của Studio Xanh: bốc đòn, nói thưa, dải đòn chạy dần, khe sóng, Cục Đau.
// (Studio Xanh - bot trùm giữ file này)
import { hyp, TAU } from '../../core/math.js';
import { ST, soften } from '../spine.js';

/** Bốc đòn như bốc bài: ra hết một lượt mới xáo lại, không ra hai lần liền, nhớ qua cả lúc não bị ngắt.
 *  Lượt đầu ra đúng thứ tự trong ds (để dạy từng đòn một). */
export function rut(b, ten, ds) {
  const q = ((b.d.tui ||= {})[ten] ||= { bai: null, cuoi: null });
  if (!q.bai) q.bai = ds.slice();
  q.bai = q.bai.filter(x => ds.includes(x));
  if (!q.bai.length) { q.bai = b.w.rng.shuffle(ds); if (ds.length > 1 && q.bai[0] === q.cuoi) q.bai.push(q.bai.shift()); }
  return (q.cuoi = q.bai.shift());
}

/** Đổi giây đồng hồ sang giây của não (não chạy nhanh hơn khi trùm quẫy), dùng khi phải khớp với đòn đang báo. */
export const giay = (b, s) => s * b.tempo;

/** Nói một câu trong nhóm def.loi[key]. Mỗi câu một lần, hai câu cách nhau ít nhất `cach` giây. */
export function noi(b, w, key, cach = 6) {
  const L = b.def.loi?.[key], S = (b.d.noi ||= { t: -99, i: {} }), i = S.i[key] || 0;
  if (!L || i >= L.length || w.stats.time - S.t < cach) return false;
  S.i[key] = i + 1; S.t = w.stats.time; b.say(L[i], 1.7 + L[i].length * 0.035);
  return true;
}

/** Khoảng hở lớn: trùm tự buông lỏng s giây thật, khớp cứng mềm nhanh gấp đôi như lúc lịm (luật LIMP trong spine.js). */
export function* ho(b, ten, s) { b.act(ten, s); b.hoT = s; yield giay(b, s); }
/** Gọi đầu hàm update của mỗi trùm. */
export function demHo(b, dt) { b.hoT = Math.max(0, (b.hoT || 0) - dt); }

/** Mẹo cho ba kiểu Cục Đau, ca nào cũng gặp. */
export const MEO_CUC = {
  'Cục Đau nhào': 'Cục Đau nhảy bổ vào người. Bắn một con, mấy con đứng sát vỡ theo.',
  'Cục Đau phun': 'Con phồng má là sắp phun. Bước ngang một bước, rồi áp sát mà bắn.',
  'Cục Đau nổ': 'Con đang phồng to là sắp nổ. Chạy ra xa, để nó nổ cạnh khớp đỏ càng lợi.',
};

/** Dải đòn chạy dần từ (x,z) theo góc ang: chia khúc, khúc nào tới lượt thì khúc đó mới đau. speed = tốc độ chạy (m/s). */
export function dai(w, o) {
  const n = Math.max(1, Math.round(o.L / (o.doan || 4))), l = o.L / n, out = [];
  for (let i = 0; i < n; i++) {
    out.push(w.hz.line({
      x: o.x + Math.cos(o.ang) * l * i, z: o.z + Math.sin(o.ang) * l * i, ang: o.ang, len: l, w: o.w,
      tele: o.tele + (i * l / o.speed) / w.D.tele, life: l / o.speed + 0.05, style: o.style, ten: o.ten, khuc: i, keep: o.keep,
    }));
  }
  return out;
}

/** n khe hở đều nhau quanh vòng sóng, xoay lệch a0. */
export const khe = (n, half, a0) => Array.from({ length: n }, (_, i) => ({ a: a0 + (i / n) * TAU, half }));

/** Cục Đau bò ra từ khớp đang cứng (R5). loai: danh sách loại để bốc. */
export function cucDau(b, w, n, loai = ['cuc', 'bam']) {
  const J = b.active.filter(j => j.st === ST.STIFF);
  for (let i = 0; i < n && J.length; i++) w.minions.spawn(w.rng.pick(loai), 0, 0, w.rng.pick(J));
}

/** Khoảng cách từ (x,z) theo góc a tới thành sân (đã chừa le). */
export function toiThanh(w, x, z, a, le = 0) {
  const c = Math.cos(a), s = Math.sin(a), B = w.arena, tx = c > 1e-4 ? (B.hw - le - x) / c : c < -1e-4 ? (-B.hw + le - x) / c : 1e9, tz = s > 1e-4 ? (B.hd - le - z) / s : s < -1e-4 ? (-B.hd + le - z) / s : 1e9;
  return Math.max(0, Math.min(tx, tz));
}

/** Làm mềm hộ người chơi (bệnh nhân cũ tới giúp). */
export function giupMem(w, n, amt, src = 'giup') { if (n.st === ST.STIFF) { if (n.armor > 0) n.armor = Math.min(n.armor, 0.01); soften(w, n, amt, src); } }

/** Khớp gần điểm (x,z) nhất thỏa điều kiện. */
export function ganNhat(ds, x, z, ok = () => true) { let r = null, bd = 1e9; for (const n of ds) if (ok(n)) { const d = hyp(n.x - x, n.z - z); if (d < bd) { bd = d; r = n; } } return r; }
