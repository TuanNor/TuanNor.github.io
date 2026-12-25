// BỐ CỤC: vùng chơi → miệng cổ họng, ba chỗ treo đuôi, các chỗ nằm. Chỉ tính, không vẽ.
// Vì sao tự dò thay vì viết tay từng kiểu: số chỗ chạy từ 5 tới 10 (vật chủ + Ruột Thừa + Phao Bơi), màn hình từ 360×640
// tới 1920×1080. Máy thử mọi cách chia hàng rồi giữ cách cho con vật to nhất mà không ai đè ai.
//
// Một chỗ nằm = {x, y, r, san, ngan, hang, tren, trai, phai}: tâm, bán kính ô, mặt sàn (chân con vật chạm đây), số ngăn (bụng bò), số hàng, ba bờ không được vượt.
// Cỡ con vật thì không cố định theo ô: chinhCo() phóng cả đàn đang có mặt to hết mức mà không ai đè ai. Bụng ít con hoặc toàn con nhỏ thì ai cũng được to ra.

export const NHAN = 21;                    // dải ghi tổng hơi ngay dưới sàn
const kep = (x, a, b) => x < a ? a : x > b ? b : x, xa = Math.hypot;

// ---------- AI ĐÈ AI ----------
// Một con đang đứng, quy về hai hình tròn (thân, đầu) + dải nhãn dưới sàn + dấu ở hai bên chân. Lúc chia chỗ và lúc chơi dùng chung một phép thử.
//   {x, s mặt sàn, p bán kính thân px, t đỉnh đầu, b bàn chân (đơn vị thân), nw nửa bề ngang nhãn, no có triện ×n, tren, trai, phai}
const quaBo = (a, u) => a.s + (a.t - a.b) * a.p < a.tren - .5 || a.x - a.p * 1.04 - 9 * u < a.trai || a.x + a.p * 1.06 + (a.no ? 11 * u : 0) > a.phai;
function deNhau(a, b, u, long) { // long < 1: cho phép vai chạm nhau một chút
  if (a.s > b.s) { const c = a; a = b; b = c; }
  const dx = Math.abs(a.x - b.x);
  if (b.s - a.s < 12) { const L = a.x < b.x ? a : b, R = L === a ? b : a; return dx < L.p * 1.05 + (L.no ? 13 * u : 3) + R.p * 1.04 + 11 * u; }      // cùng hàng: chừa chỗ cho triện con trái và dấu cỡ con phải
  const ya = a.s - a.b * a.p, yb = b.s - b.b * b.p, rd = b.p * .5, yd = b.s + (b.t - b.b) * b.p + rd;                                                     // thân trên, thân dưới, đầu con dưới
  if (xa(dx, yb - ya) < (a.p + b.p) * long || xa(dx, yd - ya) < (a.p + rd) * long) return true;
  const hx = Math.max(0, dx - a.nw), day = a.s + NHAN;
  if (xa(hx, Math.max(0, yd - day, a.s - yd)) < rd * long - 1 || xa(hx, Math.max(0, yb - day, a.s - yb)) < b.p * long - 3) return true;                  // con dưới thọc vào nhãn hơi con trên
  if (b.x >= a.x && !a.no) return false;
  const bx = (b.x < a.x ? a.x - a.p * 1.04 : a.x + a.p * 1.06) - b.x, by = a.s - 9 * u;                                                                  // …hoặc vào dấu cỡ, triện
  return xa(bx, yd - by) < rd * long + 5 * u || xa(bx, yb - by) < b.p * long - 4 * u;   // chạm vai một chút thì được, chạm đầu thì không: dấu cỡ con trên dễ bị đọc nhầm thành của con dưới
}
/** Phóng n con đầu của ds to hết mức. ds[i].w = bán kính mong muốn, ds[i].co = cỡ; ghi bán kính thật vào ds[i].p. Trả hệ số phóng chung. */
export function chinhCo(ds, n, P, u, long = 1) {
  const TRAN = 1.3, NHIN = 48, vua = (i, m) => { if (quaBo(ds[i], u)) return false; for (let j = 0; j < m; j++) if (j !== i && deNhau(ds[i], ds[j], u, long)) return false; return true; };
  const dat = z => { for (let i = 0; i < n; i++) ds[i].p = Math.min(ds[i].w * z, P * 1.08); }, on = z => { dat(z); for (let i = 0; i < n; i++) if (!vua(i, i)) return false; return true; };
  let a = .45, b = TRAN; if (on(b)) a = b; else for (let k = 0; k < 9; k++) { const g = (a + b) / 2; if (on(g)) a = g; else b = g; }
  dat(a);
  // từ cỡ 3 trở lên còn phải nhìn được vào trong bụng: con nào bé quá thì cho riêng nó to thêm, miễn là còn chỗ
  for (let i = 0; i < n; i++) { const c = ds[i], cu = c.p; if (c.co < 3 || cu >= NHIN) continue; let tot = cu, tren = NHIN; for (let k = 0; k < 6; k++) { c.p = k ? (tot + tren) / 2 : NHIN; if (vua(i, n)) { tot = c.p; if (!k) break; } else tren = c.p; } c.p = tot; }
  return a;
}

// ---------- CHIA CHỖ ----------
// Chia sao cho một đàn TOÀN con to nhất vẫn vừa; p = bán kính thân của con to nhất ấy. Con vật mẫu cao 2,59 lần bán kính thân.
const CAO = 2.59, uTheo = p => kep(p / 50, .86, 1.3);
const mau = (x, s, p, u, W, tren = 0) => ({ x, s, p, t: -1.42, b: 1.17, nw: 36 * u, no: true, tren, trai: -4, phai: W + 4 });
function cachChia(n, k) { // n chỗ chia vào k hàng, các hàng hơn kém nhau tối đa một
  const c = Math.floor(n / k), kq = []; if (c < 1) return kq;
  (function them(a, con) {
    if (a.length === k) { if (!con) kq.push(a); return; }
    if (con) them([...a, c + 1], con - 1);
    if (k - a.length > con) them([...a, c], con);
  })([], n % k);
  return kq;
}
function datHang(hang, W, H, p, long, le = 0) { // đặt các hàng vào khung W×H; không vừa thì trả null. le = 1: hàng chẵn hàng lẻ đứng so le
  const k = hang.length, u = uTheo(p), buoc = Math.min(W / (Math.max(...hang) + le / 2), p * 3 + 34 * u), s0 = CAO * p + 1, s1 = H - NHAN, ds = []; if (s1 < s0) return null;
  hang.forEach((c, i) => { for (let j = 0; j < c; j++) ds.push({ ...mau(W / 2 + (j - (c - 1) / 2 + le * (i % 2 ? .25 : -.25)) * buoc, k > 1 ? s0 + (s1 - s0) * i / (k - 1) : (s0 + s1) / 2, p, u, W), h: i }); });
  for (let i = 0; i < ds.length; i++) { if (quaBo(ds[i], u)) return null; for (let j = 0; j < i; j++) if (deNhau(ds[i], ds[j], u, long)) return null; }
  return ds;
}
const doP = (f, tran) => { let a = 9, b = tran; if (!f(a)) return 0; for (let i = 0; i < 12; i++) { const g = (a + b) / 2; if (f(g)) a = g; else b = g; } return a; };
function doHang(n, W, H, tran, long = 1) {
  let tot = null;
  for (let k = 1; k <= Math.min(n, 5); k++) for (const hang of cachChia(n, k)) for (let le = 0; le <= (k > 1 && hang.every(c => c === hang[0]) ? 1 : 0); le++) {
    const p = doP(g => datHang(hang, W, H, g, long, le), tran), diem = p * (!le && hang.every((c, i) => c === hang[k - 1 - i]) ? 1.04 : 1);  // đối xứng thì dễ nhìn hơn, đáng hi sinh 4%
    if (p && (!tot || diem > tot.diem)) tot = { p, diem, ds: datHang(hang, W, H, p, long, le) };
  }
  return tot || { p: 12, ds: Array.from({ length: n }, (_, i) => ({ x: W * (i + .5) / n, s: H / 2, h: 0 })) };
}
// ruột rắn: chữ S, hết hàng thì quành xuống, nên hai chỗ liền nhau luôn sát nhau trên màn hình
function xepRuot(n, W, H, tran) {
  const VACH = H < 300 ? 8 : 14; let tot = null;
  for (let c = 1; c <= n; c++) {
    const k = Math.ceil(n / c), p = doP(g => { const u = uTheo(g); return CAO * g + NHAN + 7 <= H / k - VACH && g * 2.09 + 24 * u <= W / c && W / c / 2 + 4 >= g * 1.06 + 11 * u; }, tran);
    if (!tot || p > tot.p + .5) tot = { p, c, k };
  }
  const { p, c, k } = tot, buoc = Math.min(W / c, p * 3 + 34 * uTheo(p)), be = Math.min(H / k - VACH, CAO * p * 1.14 + NHAN + 12), y0 = (H - (be + VACH) * k) / 2 + VACH / 2, ds = [];
  for (let i = 0; i < n; i++) { const h = Math.floor(i / c), j = i % c, x = h % 2 ? c - 1 - j : j, dinh = y0 + (be + VACH) * h; ds.push({ x: W / 2 + (x - (c - 1) / 2) * buoc, s: dinh + be - NHAN - 5, h, tren: dinh + 2, giua: dinh + be / 2 }); }
  return { p, ds, be };
}
// bụng bò: bốn ngăn, các chỗ chia đều; ngăn cuối khép trước. Hai chỗ trong một ngăn đứng chéo nhau, vai được phép chạm nhẹ: to hơn đứng cạnh tới 40%.
const LONG_BO = .86;
function dungCheo(W, H, p, lat) {
  const u = uTheo(p), x0 = p * 1.04 + 9 * u - 6, x1 = W - (p * 1.06 + 11 * u - 6), a = mau(lat ? x1 : x0, CAO * p + 1, p, u, W), b = mau(lat ? x0 : x1, H - NHAN, p, u, W);
  return x1 < x0 || b.s < a.s || deNhau(a, b, u, LONG_BO) ? null : [{ ...a, h: 0 }, { ...b, h: 1 }];
}
function xepNgan(n, W, H, tran) {
  let tot = null;
  for (const [c, k] of [[2, 2], [4, 1]]) {
    const w = W / c - 10, h = H / k - 8, trong = [0, 1, 2, 3].map(i => {
      const so = Math.floor(n / 4) + (i < n % 4 ? 1 : 0), th = doHang(so, w, h - 5, tran, LONG_BO); if (so !== 2) return th;
      const p = doP(g => dungCheo(w, h - 5, g, i % 2), tran); return p > th.p * 1.04 ? { p, ds: dungCheo(w, h - 5, p, i % 2) } : th;
    }), p = Math.min(...trong.map(t => t.p));
    if (!tot || p > tot.p) tot = { p, c, k, w, h, trong };
  }
  const ds = [], ngan = [];
  tot.trong.forEach((t, i) => {
    const x = (i % tot.c) * W / tot.c + 5, y = Math.floor(i / tot.c) * H / tot.k + 4; ngan.push({ x, y, w: tot.w, h: tot.h });
    for (const d of t.ds) ds.push({ x: x + d.x, s: y + 2 + d.s, h: Math.floor(i / tot.c) * 2 + d.h, ngan: i, tren: y - 1, trai: x - 7, phai: x + tot.w + 7 });
  });
  return { p: tot.p, ds, ngan, long: LONG_BO };
}

export function chiaVung(V, n, luat = {}, coDuoi = true) {
  const dung = V.h > V.w * 1.05, thap = V.h < 330;
  const cao = coDuoi ? kep(V.h * (dung ? .285 : .3), thap ? 86 : V.h < 420 ? 104 : 118, 206) : 16;      // dải trên cùng dành cho cổ họng và đuôi
  const le = dung ? 4 : 18, vien = { x: V.x + le, y: V.y + cao - 4, w: V.w - 2 * le, h: V.h - cao }, tran = 96;
  const xep = luat.keNhau ? xepRuot(n, vien.w, vien.h, tran) : luat.coBop ? xepNgan(n, vien.w, vien.h, tran) : doHang(n, vien.w, vien.h, tran);
  const P = xep.p, R = P * 1.25, cx = V.x + V.w / 2;
  // chật bề cao (điện thoại xoay ngang) thì thẻ đuôi treo bên cạnh thay vì dưới chót đuôi
  const theBen = thap, dai = coDuoi ? kep(cao - 20 - (theBen ? 6 : 42), 44, 132) : 0, gian = Math.min(V.w * .315, theBen ? 210 : 178);
  const rong = coDuoi ? Math.min(V.w - 24, gian * 2 + (dung ? 96 : 150)) : Math.min(V.w * .5, 220), hy = V.y + (thap ? 8 : 13);
  const cho = xep.ds.map(d => ({ x: vien.x + d.x, y: vien.y + d.s - R * .97, r: R, san: vien.y + d.s, ngan: d.ngan ?? -1, hang: d.h, tren: vien.y + (d.tren ?? 0), trai: vien.x + (d.trai ?? -4), phai: vien.x + (d.phai ?? vien.w + 4) }));
  let rk = R * .93; for (const a of cho) for (const b of cho) if (a !== b) rk = Math.min(rk, xa(a.x - b.x, a.y - b.y) / 2 - 2);
  return {
    V, dung, coDuoi, cao, theBen, P, R, rk, long: xep.long || 1,       // P = bán kính thân con to nhất, R = bán kính ô nằm, rk = bán kính nếp khép (không chạm nhau)
    hong: { x: cx, y: hy, rong, be: kep(rong * .062, 13, 24) },        // miệng cổ họng: bầu dục nửa rộng rong/2, nửa cao be
    duoi: [0, 1, 2].map(i => ({ x: cx + (i - 1) * gian, y: hy, dai })), cho,
    ngan: xep.ngan ? xep.ngan.map(g => ({ x: vien.x + g.x, y: vien.y + g.y, w: g.w, h: g.h })) : null,
    ruot: xep.be ? { be: xep.be, diem: xep.ds.map(d => [vien.x + d.x, vien.y + d.giua]) } : null,
    vien,
  };
}
// chỗ nằm gần một điểm nhất; ngoài tầm thì −1. Vùng chạm tối thiểu 44 px dù con vật bé tí.
export function choGan(bc, x, y, noi = 12) {
  let tot = -1, kc = 1e9;
  for (let i = 0; i < bc.cho.length; i++) { const o = bc.cho[i], d = Math.hypot(o.x - x, o.y - y); if (d < kc) { kc = d; tot = i; } }
  return tot >= 0 && kc <= Math.max(26, bc.cho[tot].r * 1.12 + noi) ? tot : -1;
}
// ruột rắn: thả vào đây thì chen vào vị trí nào trong hàng? co[] = các chỗ đang có con, theo thứ tự.
// Trả {k, x, y}: k = vị trí chen, (x,y) = chỗ vẽ khe.
export function kheChen(bc, co, x, y) {
  let tot = { k: co.length, x: 0, y: 0 }, kc = 1e9;
  for (let k = 0; k <= co.length; k++) {
    const a = k > 0 ? bc.cho[co[k - 1]] : null, b = k < co.length ? bc.cho[co[k]] : null;
    let gx, gy;
    if (a && b) { gx = (a.x + b.x) / 2; gy = (a.y + b.y) / 2; }
    else if (a) { const s = bc.cho[Math.min(bc.cho.length - 1, co[k - 1] + 1)]; gx = s === a ? a.x + a.r : s.x; gy = s === a ? a.y : s.y; }
    else if (b) { gx = b.x - (bc.cho[1] && bc.cho[1].x < b.x ? -1 : 1) * b.r * 1.02; gy = b.y; }
    else { gx = bc.cho[0].x; gy = bc.cho[0].y; }
    const d = Math.hypot(gx - x, gy - y); if (d < kc) { kc = d; tot = { k, x: gx, y: gy }; }
  }
  return tot;
}
