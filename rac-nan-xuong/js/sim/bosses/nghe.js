// Đồ nghề viết chiêu cho trùm Studio Đỏ (b1, b3, b5). Thuần luật, không DOM. (Studio Đỏ - bot trùm giữ file này)
import { angDiff, hyp } from '../../core/math.js';
import { ST } from '../spine.js';

/** Đổi giây thật sang giây kịch bản: trùm càng dữ kịch bản chạy càng nhanh, còn lúc báo đòn thì phải giữ nguyên. */
export const giay = (b, s) => s * b.tempo;

/** Gắn động tác vào một đòn có vùng báo: `ten` lấy đà tới đúng lúc có hại, rồi `ten_ra`. Trả lại chính đòn đó. */
export function dien(b, ten, h, sau = 0.35) {
  b.act(ten, Math.max(0.05, h.tele - h.t)); const cu = h.onLive;
  h.onLive = q => { b.act(ten + '_ra', sau); cu?.(q); };
  return h;
}
/** Lấy đà cho đòn không có vùng báo (đạn): đúng s giây, co giãn theo độ khó, rồi `ten_ra`. */
export function* lay(b, ten, s, sau = 0.35) { const T = s * b.w.D.tele; b.act(ten, T); yield giay(b, T); b.act(ten + '_ra', sau); }
/** Chờ hết đòn h rồi hở thêm s giây (hở tính theo nhịp trùm: trùm càng dữ hở càng ngắn). */
export function* het(b, h, s = 0) { yield giay(b, Math.max(0, h.tele - h.t) + 0.05); if (s > 0) yield s; }
/** Nghỉ giữa hai đòn. Nương tay ngầm: người chơi còn ít tim hoặc vừa trúng đòn thì trùm thở lâu hơn, đòn thì giữ nguyên. */
export const nghi = (b, s) => { const p = b.w.player; return s * (p.hp <= 2 ? 1.7 : 1) + (p.inv > 0.4 && !p.leap ? 0.4 : 0); };
/** Khoảng hở có động tác: đứng thở, đếm con… `b.hoT` > 0 là lúc trùm buông lỏng cả người (khớp mềm nhanh như lúc lịm). */
export function* ho(b, ten, s) { if (b.w.player.hp <= 2) s *= 1.25; b.idle(); b.act(ten, s); if (s >= 1.4) b.hoT = s; yield giay(b, s); }
/** Quay mặt về phía người chơi, tối đa `s` giây, rồi mới ra đòn phía trước. */
export function* quayVe(b, s = 0.6, turn = 3, gan = 0.5) { b.facePlayer(turn, 0.4); for (let t = 0; t < s && lech(b) > gan; t += 1 / 30) yield 1 / 30; }

/** Góc người chơi lệch khỏi hướng trùm đang nhìn (0 = ngay trước mặt, PI = sau lưng). */
export const lech = b => Math.abs(angDiff(b.ang, b.toPlayer()));
export const xa = (w, o) => hyp(w.player.x - o.x, w.player.z - o.z);
export const toi = (o, q) => Math.atan2(q.z - o.z, q.x - o.x);
/** Chỗ người chơi sẽ tới sau s giây nếu cứ chạy như đang chạy (kẹp trong sân). */
export function don(w, s, le = 1) { const p = w.player, q = { x: p.x + p.vx * s, z: p.z + p.vz * s }; w.clampArena(q, le); return q; }

/** Nói câu kế tiếp của nhóm nếu đã im đủ lâu (ít nhất 6 giây). Mỗi câu chỉ nói một lần trong một trận. cach < 0: câu của khoảnh khắc lớn, nói ngay. */
export function loi(b, nhom, cach = 7) {
  const L = b.def.thoai?.[nhom], d = b.d; if (!L) return false;
  d.loiI ??= {}; const i = d.loiI[nhom] ?? 0;
  if (i >= L.length || (cach >= 0 && b.w.t - (d.loiT ?? -99) < Math.max(6, cach))) return false;
  d.loiI[nhom] = i + 1; d.loiT = b.w.t; b.say(L[i], 1.6 + L[i].length * 0.035); return true;
}
/** Bốc chiêu: lượt đầu ra đúng thứ tự trong danh sách (để dạy), các lượt sau xáo như bộ bài, không ra hai lần liền.
 *  Chiêu có `con` trả về false thì bỏ qua (R6: khớp khỏi thì đòn chỗ đó tắt). Nhớ chỗ đang dở qua mỗi lần bị ngắt. */
export function boc(b, ds, khoa) {
  const T = (b.d.bo ??= {}), q = (T[khoa] ??= { bai: ds.map((_, i) => i), cuoi: -1 });
  for (let lan = 0; lan < 2; lan++) {
    while (q.bai.length) { const i = q.bai.shift(), c = ds[i]; if (!c.con || c.con(b)) { q.cuoi = i; return c.lam; } }
    q.bai = b.w.rng.shuffle(ds.map((_, i) => i)); if (q.bai.length > 1 && q.bai[0] === q.cuoi) q.bai.push(q.bai.shift());
  }
  return null;
}
/** Ra chiêu kế tiếp; mọi chiêu đều đã tắt thì đứng thở một chút. */
export function* danh(b, w, ds, khoa) { const c = boc(b, ds, khoa); if (c) yield* c(b, w); else yield 0.8; }
/** Quạt đạn xếp hàng sẵn: mỗi viên nằm cách gốc `ra` mét đúng hướng nó sắp bay, chờ `tele` rồi mới bay. */
export function chumDan(w, { n, spread, ra = 1.5, ang, x, z, ...o }) {
  for (let i = 0; i < n; i++) { const a = ang + (n > 1 ? (i / (n - 1) - 0.5) * spread : 0); w.hz.bolt({ ...o, ang: a, x: x + Math.cos(a) * ra, z: z + Math.sin(a) * ra }); }
}
/** Khớp chín này đang được giữ ấm (cao dán, Cao Con Hổ, Chăn Ấm): đã hứa "khỏi nguội" thì con hơ hay cục tức đi qua cũng không làm nguội. */
export function giuAm(w, n) {
  const sk = w.boss.sk; if (n.plaster > 0 || n.hold > 0) return true;
  return !!w.mods.warmRow && !n.cling && (sk.ripeBeside(n) >= 2 || sk.adj[n.i].some(k => sk.nodes[k].st === ST.RIPE && sk.ripeBeside(sk.nodes[k]) >= 2));
}
/** Nhắc mẹo riêng của trận đúng lúc chuyện đó xảy ra lần đầu; mỗi mẹo một lần. Mẹo trước chưa đọc xong thì để dịp sau. */
export function nhac(b, ma, text, dur = 4.5) { const N = (b.d.daNhac ??= {}), t = b.w.t; if (N[ma] || t < (b.d.nhacT || 0)) return; N[ma] = 1; b.d.nhacT = t + dur + 0.6; b.w.emit('goiy', { text, dur }); }
