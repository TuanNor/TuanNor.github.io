// BỘ NÉT "KHẮC GỖ ĐÔNG HỒ": mảng màu phẳng in lệch + nét than dày mỏng như dao khắc.
//
// Ghi nhớ cho người vẽ (Họa sĩ 1, 2, 3 dùng chung):
//  · Luôn đọc màu qua C.x NGAY LÚC VẼ, đừng chép ra hằng ở đầu file: màn 9 đổi cả bảng sang âm bản, say/chín cũng đổi tạm bảng này.
//  · Thân tròn bán kính 1, tâm (0,0). Hình bao cả con nên gọn trong khoảng 2,4 × 2,4 và ô cửa bụng to (r ≈ .68–.74):
//    con bên trong càng to thì lồng sâu 5–6 lớp vẫn đọc được.
//  · Hình đứng yên (cùng toạ độ mỗi khung) được khắc thành "bản khắc" rồi dùng lại, rất nhẹ. Cần cử động thì xê dịch bằng
//    ctx.translate/rotate/scale quanh một hình đứng yên, hơn là cộng sin(t) vào từng toạ độ.
//  · Hoa văn nhiều nét thì gói vào gop(ctx, 'tên riêng', màu, v => {...}): khắc một lần, in một phát.
//  · mat(), mieng() tự đọc tư thế đang vẽ (nhắm, hoảng, phởn, say, chín) nên con nào cũng có đủ cảm xúc.
//
// Quy ước xuất: con_x.js  → export const CON  = { id: { ve(c,tt), truoc(c,tt)?, bung:[x,y,r]|null, mieng:[x,y,r] } }
//               duoi_x.js → export const DUOI = { id(c,tt) }

const DUONG = { than: '#231a16', son: '#c4412a', nau: '#8a2f22', hoe: '#e9b43c', dat: '#cf8a2e', cham: '#2b4c70', go: '#4b8a69', ma: '#93b557', sim: '#7b4a6c', sen: '#e79482', diep: '#fbf3e0', giay: '#f1e4c8', tro: '#b9aa90', kim: '#ffc83a', den: '#fbe7a4' };
// Âm bản: nền than, nét giấy. Màu mảng tối hẳn để nét sáng nổi; riêng son và sen giữ rực để Tép và chấm son vẫn bật lên.
const AM = { than: '#f3e7cd', son: '#cf4a30', nau: '#e08a6c', hoe: '#5f4a1f', dat: '#54361a', cham: '#1f3346', go: '#24443a', ma: '#3c4d25', sim: '#46293f', sen: '#a8443a', diep: '#1f1713', giay: '#2a201a', tro: '#6d5f4e', kim: '#ffc83a', den: '#54410f' };
export const C = { ...DUONG };
let bangGoc = DUONG;
export function datBangMau(ten) { bangGoc = ten === 'am' ? AM : DUONG; Object.assign(C, bangGoc); }
export const dangAm = () => bangGoc === AM;

// ---- Trạng thái đang vẽ: cỡ thật trên màn hình và tư thế của con đang vẽ -------------------------------------------
const K0 = {};
export const K = { px: 100, tt: K0, khacNgay: false };
// px = số điểm ảnh cho một đơn vị (bán kính thân). Con nhỏ thì bỏ hoa văn: vừa nhẹ vừa đỡ rối mắt.
// khacNgay = khắc luôn từ lần đầu (ảnh tĩnh cho giao diện, lúc nạp sẵn), không chờ gặp lại.
export function datCo(ctx) { const m = ctx.getTransform(); K.px = Math.hypot(m.a, m.b); return K.px; }
export function datTuThe(tt) { K.tt = tt || K0; }
export const ro = n => K.px >= n; // "đủ to để thấy chi tiết này không?"

// ---- Ghi lại một đường vẽ để nhận ra "hình này khắc rồi" --------------------------------------------------------------
const SO = new Float64Array(2048), NGUYEN = new Int32Array(SO.buffer);
let n = 0;
const G = {
  moveTo(x, y) { SO[n++] = 1; SO[n++] = x; SO[n++] = y; },
  lineTo(x, y) { SO[n++] = 2; SO[n++] = x; SO[n++] = y; },
  quadraticCurveTo(a, b, x, y) { SO[n++] = 3; SO[n++] = a; SO[n++] = b; SO[n++] = x; SO[n++] = y; },
  bezierCurveTo(a, b, d, e, x, y) { SO[n++] = 4; SO[n++] = a; SO[n++] = b; SO[n++] = d; SO[n++] = e; SO[n++] = x; SO[n++] = y; },
  ellipse(x, y, a, b, q, d, e, ng) { SO[n++] = 5; SO[n++] = x; SO[n++] = y; SO[n++] = a; SO[n++] = b; SO[n++] = q; SO[n++] = d; SO[n++] = e; SO[n++] = ng ? 1 : 0; },
  arc(x, y, r, d, e, ng) { this.ellipse(x, y, r, r, 0, d, e, ng); },
  rect(x, y, w, h) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); },
  closePath() { SO[n++] = 6; },
};
function dau() { // dấu vân tay của đường vừa ghi
  let a = 0x811c9dc5 ^ n, b = 0x1b873593;
  for (let i = 0, m = n * 2; i < m; i++) { const v = NGUYEN[i]; a = Math.imul(a ^ v, 0x01000193); a ^= a >>> 13; b = Math.imul(b + v, 0x5bd1e995); b ^= b >>> 15; }
  return (a >>> 0) * 1048576 + (b >>> 12);
}
const kho = new Map(), thay = new Float64Array(8192);
// Lần đầu thấy một hình: chưa khắc (có thể nó đang cử động). Thấy lại đúng hình đó: khắc và giữ.
function gapLai(key) { if (K.khacNgay) return true; const i = key % 8191; if (thay[i] === key) return true; thay[i] = key; return false; }
function giu(key, v) { if (kho.size > 6000) kho.clear(); kho.set(key, v); return v; }

// ---- Khắc: đổi đường cong thành điểm, rồi làm nét dày mỏng --------------------------------------------------------------
function thanhDiem() { // → [{d:[x,y,...], kin}]
  const kq = []; let s = null, x = 0, y = 0, i = 0;
  const mo = (a, b) => { s = { d: [a, b], kin: false }; kq.push(s); x = a; y = b; };
  while (i < n) {
    const op = SO[i++];
    if (op === 1) { mo(SO[i], SO[i + 1]); i += 2; }
    else if (op === 2) { if (s) s.d.push(x = SO[i], y = SO[i + 1]); else mo(SO[i], SO[i + 1]); i += 2; } // như canvas: chưa có điểm đầu thì đây là điểm đầu
    else if (op === 3 || op === 4) {
      let a = SO[i], b = SO[i + 1], d, e, u, v; if (!s) mo(a, b);
      if (op === 4) { d = SO[i + 2]; e = SO[i + 3]; u = SO[i + 4]; v = SO[i + 5]; i += 6; }
      else { u = SO[i + 2]; v = SO[i + 3]; i += 4; d = u + (a - u) * 2 / 3; e = v + (b - v) * 2 / 3; a = x + (a - x) * 2 / 3; b = y + (b - y) * 2 / 3; }
      const dai = Math.hypot(a - x, b - y) + Math.hypot(d - a, e - b) + Math.hypot(u - d, v - e), m = Math.max(3, Math.min(36, Math.ceil(dai / .055)));
      for (let k = 1; k <= m; k++) { const t = k / m, w = 1 - t; s.d.push(w * w * w * x + 3 * w * w * t * a + 3 * w * t * t * d + t * t * t * u, w * w * w * y + 3 * w * w * t * b + 3 * w * t * t * e + t * t * t * v); }
      x = u; y = v;
    } else if (op === 5) {
      const X = SO[i], Y = SO[i + 1], a = SO[i + 2], b = SO[i + 3], q = SO[i + 4], d = SO[i + 5]; let e = SO[i + 6]; const ng = SO[i + 7]; i += 8;
      if (!ng) { if (e - d >= 6.2832) e = d + 6.2832; else while (e < d) e += 6.2832; } else { if (d - e >= 6.2832) e = d - 6.2832; else while (e > d) e -= 6.2832; }
      const m = Math.max(6, Math.min(110, Math.ceil(Math.abs(e - d) * Math.max(4, Math.max(a, b) / .055)))), cq = Math.cos(q), sq = Math.sin(q);
      for (let k = 0; k <= m; k++) {
        const g = d + (e - d) * k / m, px = a * Math.cos(g), py = b * Math.sin(g), u = X + px * cq - py * sq, v = Y + px * sq + py * cq;
        if (k === 0 && (!s || s.d.length > 2)) { if (s && !s.kin) s.d.push(u, v); else mo(u, v); } else if (k === 0) { s.d[0] = u; s.d[1] = v; } else s.d.push(u, v);
        x = u; y = v;
      }
    } else if (op === 6 && s) { s.kin = true; x = s.d[0]; y = s.d[1]; const c = s; s = null; if (i < n && SO[i] !== 1) mo(c.d[0], c.d[1]); }
  }
  for (const c of kq) { const d = c.d, m = d.length; if (m > 5 && Math.hypot(d[0] - d[m - 2], d[1] - d[m - 1]) < .004) { c.kin = true; d.length = m - 2; } }
  return kq.filter(c => c.d.length >= 4);
}
// nhiễu mượt một chiều: tay người khắc không đều nhưng cũng không run
const ngau = (k, h) => { const s = Math.sin(k * 127.1 + h * 311.7) * 43758.5453; return s - Math.floor(s); };
// vong: chu kỳ lặp, để nét kín khép lại không bị khấc
const nhieu = (x, h, vong = 1e9) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return ngau(i % vong, h) * (1 - u) + ngau((i + 1) % vong, h) * u; };
// Nét kín: thân nét do stroke lo (góc nào cũng sạch), phần "khắc dày thêm" ở phía khuất sáng là mảng lưỡi liềm phía trong.
function khacNet(w) {
  const dam = new Path2D(), thanh = new Path2D(); let coThanh = false, coKin = false;
  for (const c of thanhDiem()) {
    const d = c.d, m = d.length / 2; let dt = 0, dai = 0; const L = [0];
    for (let i = 0; i < m; i++) { const j = (i + 1) % m; dt += d[2 * i] * d[2 * j + 1] - d[2 * j] * d[2 * i + 1]; if (i < m - 1 || c.kin) dai += Math.hypot(d[2 * j] - d[2 * i], d[2 * j + 1] - d[2 * i + 1]); L.push(dai); }
    const huong = dt > 0 ? 1 : -1, h = d[0] * 7.3 + d[1] * 3.1 + m;
    const phap = i => { // pháp tuyến hướng ra ngoài
      const a = c.kin ? (i + m - 1) % m : Math.max(0, i - 1), b = c.kin ? (i + 1) % m : Math.min(m - 1, i + 1), x = d[2 * b] - d[2 * a], y = d[2 * b + 1] - d[2 * a + 1], l = Math.hypot(x, y) || 1; return [y / l * huong, -x / l * huong];
    };
    if (c.kin) {
      coKin = true; if (Math.abs(dt) < .012) continue; // hạt nhỏ: nét đều là đủ
      const A = [], vong = Math.max(3, Math.round(dai / .34)), buoc = dai / vong;
      for (let i = 0; i <= m; i++) {
        const k = i % m, [nx, ny] = phap(k), s = L[i], goc = nx * .55 + ny * .835; // 1 = phía dưới phải (khuất sáng)
        let t = .10 + .30 * Math.max(0, goc) + .34 * (nhieu(s / buoc, h, vong) - .42); if (t < 0) t = 0;
        A.push(d[2 * k] - nx * w * (.36 + t * 1.12), d[2 * k + 1] - ny * w * (.36 + t * 1.12));
      }
      dam.moveTo(d[0], d[1]); for (let i = 1; i <= m; i++) dam.lineTo(d[2 * (i % m)], d[2 * (i % m) + 1]);
      for (let i = m; i >= 0; i--) dam.lineTo(A[2 * i], A[2 * i + 1]); dam.closePath();
    } else { // nét hở: một nhát dao, hai đầu thon lại
      coThanh = true; const T = [], B = [];
      for (let i = 0; i < m; i++) {
        const [nx, ny] = phap(i), s = L[i] / (dai || 1), v = Math.min(1, Math.min(s, 1 - s) * dai / (w * 2.1)), hh = w * .5 * (.34 + .66 * Math.sqrt(v)) * (.92 + .3 * (nhieu(L[i] / .3, h) - .3));
        T.push(d[2 * i] + nx * hh, d[2 * i + 1] + ny * hh); B.push(d[2 * i] - nx * hh, d[2 * i + 1] - ny * hh);
      }
      thanh.moveTo(T[0], T[1]); for (let i = 1; i < m; i++) thanh.lineTo(T[2 * i], T[2 * i + 1]); for (let i = m - 1; i >= 0; i--) thanh.lineTo(B[2 * i], B[2 * i + 1]); thanh.closePath();
    }
  }
  return { dam, coKin, thanh: coThanh ? thanh : null };
}
function chepDuong(p, chiKin) { // chép đường đã ghi vào Path2D; chiKin: chỉ lấy các vòng kín (nét hở đã có nhát dao riêng)
  if (chiKin) { for (const c of thanhDiem()) if (c.kin) { p.moveTo(c.d[0], c.d[1]); for (let i = 2; i < c.d.length; i += 2) p.lineTo(c.d[i], c.d[i + 1]); p.closePath(); } return p; }
  let i = 0; while (i < n) { const op = SO[i++]; if (op === 1) { p.moveTo(SO[i], SO[i + 1]); i += 2; } else if (op === 2) { p.lineTo(SO[i], SO[i + 1]); i += 2;
    } else if (op === 3) { p.quadraticCurveTo(SO[i], SO[i + 1], SO[i + 2], SO[i + 3]); i += 4; } else if (op === 4) { p.bezierCurveTo(SO[i], SO[i + 1], SO[i + 2], SO[i + 3], SO[i + 4], SO[i + 5]); i += 6;
    } else if (op === 5) { p.ellipse(SO[i], SO[i + 1], SO[i + 2], SO[i + 3], SO[i + 4], SO[i + 5], SO[i + 6], !!SO[i + 7]); i += 8; } else p.closePath(); }
  return p;
}
// đường quá dài (hơn 2.000 số) thì khỏi khắc, vẽ thẳng
function banMang(f) { n = 0; f(G); if (n > 2040) return null; const k = dau(); return kho.get(k) || (gapLai(k) ? giu(k, chepDuong(new Path2D())) : null); }
function banNet(f, w) {
  n = 0; f(G); if (n > 2040) return null; SO[n++] = 7; SO[n++] = w; const k = dau(); n -= 2;
  const e = kho.get(k); if (e) return e; if (!gapLai(k)) return null;
  const b = khacNet(w); b.vien = chepDuong(new Path2D(), true); return giu(k, b);
}

// ---- Nét và mảng ----------------------------------------------------------------------------------------------------------
export function P(ctx, f) { ctx.beginPath(); f(ctx); }
// tô mảng: lệch bản in một chút so với nét
export function to(ctx, col, f, dx = .03, dy = .022) {
  const p = banMang(f); ctx.fillStyle = col;
  if (dx || dy) ctx.translate(dx, dy);
  if (p) ctx.fill(p); else { P(ctx, f); ctx.fill(); }
  if (dx || dy) ctx.translate(-dx, -dy);
}
// nét than: dày mỏng như dao khắc, dày hơn ở phía khuất sáng (dưới phải)
export function net(ctx, f, w = .07, col = C.than) {
  const e = banNet(f, w); ctx.lineJoin = ctx.lineCap = 'round';
  if (e) {
    ctx.fillStyle = ctx.strokeStyle = col; const nho = K.px * w < 2.4; // nét mảnh hơn ~2 điểm ảnh thì khắc dày mỏng cũng không ai thấy
    if (e.coKin) { ctx.lineWidth = w * (nho ? 1.12 : .8); ctx.stroke(e.vien); if (!nho) ctx.fill(e.dam); } if (e.thanh) ctx.fill(e.thanh); return;
  }
  ctx.strokeStyle = col; P(ctx, f); ctx.lineWidth = w; ctx.stroke(); ctx.translate(-w * .1, -w * .13); ctx.lineWidth = w * .7; ctx.stroke(); ctx.translate(w * .1, w * .13);
}
// mảng + nét. Lót giấy trước rồi in màu lệch xuống phải: mép trên trái hở một vệt giấy, vừa là "in lệch" vừa là ánh sáng.
// trong() = hoa văn in sau màu, trước nét than: mép hoa văn chui gọn dưới nét viền như tranh khắc thật.
export function hinh(ctx, col, f, w = .07, trong) {
  if (w >= .05 && K.px * w > 2.2) to(ctx, C.diep, f, 0, 0);
  to(ctx, col, f, w * .62, w * .5); if (trong) trong(); net(ctx, f, w);
}
// nét thon (đậm giữa, nhọn hai đầu) theo đường cong bậc hai
function duongThon(p, x0, y0, cx, cy, x1, y1, w) {
  const m = 9; let i, t, u, dx, dy, l, h;
  for (i = 0; i <= m; i++) { t = i / m; u = 1 - t; dx = u * (cx - x0) + t * (x1 - cx); dy = u * (cy - y0) + t * (y1 - cy); l = Math.sqrt(dx * dx + dy * dy) || 1;
    h = w * .5 * Math.sqrt(Math.sin(Math.PI * Math.min(1, t * .92 + .08))); const x = u * u * x0 + 2 * u * t * cx + t * t * x1 - dy / l * h, y = u * u * y0 + 2 * u * t * cy + t * t * y1 + dx / l * h; i ? p.lineTo(x, y) : p.moveTo(x, y); }
  for (i = m; i >= 0; i--) { t = i / m; u = 1 - t; dx = u * (cx - x0) + t * (x1 - cx); dy = u * (cy - y0) + t * (y1 - cy); l = Math.sqrt(dx * dx + dy * dy) || 1;
    h = w * .5 * Math.sqrt(Math.sin(Math.PI * Math.min(1, t * .92 + .08))); p.lineTo(u * u * x0 + 2 * u * t * cx + t * t * x1 + dy / l * h, u * u * y0 + 2 * u * t * cy + t * t * y1 - dx / l * h); }
  p.closePath();
}
export function thon(ctx, x0, y0, cx, cy, x1, y1, w = .06, col = C.than) {
  n = 0; SO[n++] = 8; SO[n++] = x0; SO[n++] = y0; SO[n++] = cx; SO[n++] = cy; SO[n++] = x1; SO[n++] = y1; SO[n++] = w;
  const k = dau(); let p = kho.get(k); ctx.fillStyle = col;
  if (!p && gapLai(k)) { p = new Path2D(); duongThon(p, x0, y0, cx, cy, x1, y1, w); giu(k, p); }
  if (p) ctx.fill(p); else { ctx.beginPath(); duongThon(ctx, x0, y0, cx, cy, x1, y1, w); ctx.fill(); }
}
export const tron = (x, y, r) => c => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); };
export const bau = (x, y, a, b, q = 0) => c => { c.moveTo(x + a * Math.cos(q), y + a * Math.sin(q)); c.ellipse(x, y, a, b, q, 0, 7); };

// ống có viền: chân, râu, cổ, đuôi. w = bề rộng ruột ống, day = nét than mỗi bên
export function ong(ctx, col, f, w = .2, day = .055, dau = 'round') {
  const p = banMang(f); ctx.lineCap = dau; ctx.lineJoin = 'round'; if (!p) P(ctx, f);
  ctx.strokeStyle = C.than; ctx.lineWidth = w + day * 2; p ? ctx.stroke(p) : ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; p ? ctx.stroke(p) : ctx.stroke();
}

// Thân dài uốn lượn (đuôi, vòi, mình rắn): đặt sống lưng bằng lung(...), rồi dùng vienLung làm đường vẽ. Hình đổi mỗi khung nên
// chỉ dùng cho vài con một lúc. uon(s), rong(s): góc bẻ và nửa bề rộng tại s = 0..1 dọc sống lưng.
export const LUNG = { x: new Float64Array(33), y: new Float64Array(33), g: new Float64Array(33), r: new Float64Array(33) };
export function lung(x, y, goc, dai, uon, rong) { const L = LUNG; for (let i = 0; i < 33; i++) { const s = i / 32; L.g[i] = goc + uon(s);
  if (i) { x += Math.cos(L.g[i]) * dai / 32; y += Math.sin(L.g[i]) * dai / 32; } L.x[i] = x; L.y[i] = y; L.r[i] = rong(s); } }
export function vienLung(c) { const L = LUNG; for (let i = 0; i < 33; i++) { const x = L.x[i] - Math.sin(L.g[i]) * L.r[i], y = L.y[i] + Math.cos(L.g[i]) * L.r[i]; i ? c.lineTo(x, y) : c.moveTo(x, y);
  } c.arc(L.x[32], L.y[32], L.r[32], L.g[32] + 1.57, L.g[32] - 1.57, true); for (let i = 32; i >= 0; i--) c.lineTo(L.x[i] + Math.sin(L.g[i]) * L.r[i], L.y[i] - Math.cos(L.g[i]) * L.r[i]); }
// khoang ngang thân tại nút i (0..32)
export function khoang(ctx, i, w, mau) { const L = LUNG, h = L.r[i] * .97, a = -Math.sin(L.g[i]) * h, b = Math.cos(L.g[i]) * h, k = L.r[i] * .3;
  thon(ctx, L.x[i] + a, L.y[i] + b, L.x[i] + Math.cos(L.g[i]) * k, L.y[i] + Math.sin(L.g[i]) * k, L.x[i] - a, L.y[i] - b, w, mau); }

// ---- Hoa văn dùng chung: khắc một lần theo tên, in một phát -----------------------------------------------------------------
// v có: v.thon(...8 số) · v.cham(x,y,a,b,q) · v.duong(f) · v.vayCa(x,y,r0,r1,a0,a1,hang) · v.vayLuoi(x,y,R,d,lx,ly,lr,bo) · v.luoc(x,y,r,a0,a1,sl,dai,nghieng,w)
//       v.luocThang(x0,y0,x1,y1,sl,dx,dy,w) · v.song(x0,y0,x1,y1,sl,cao,w) · v.khoay(x,y,r,chieu) · v.chamVanh(x,y,r,a0,a1,sl,a,b)
const khoGop = new Map();
class Khac {
  constructor() { this.p = new Path2D(); }
  thon(x0, y0, cx, cy, x1, y1, w = .05) { duongThon(this.p, x0, y0, cx, cy, x1, y1, w); }
  cham(x, y, a, b = a, q = 0) { this.p.moveTo(x + a * Math.cos(q), y + a * Math.sin(q)); this.p.ellipse(x, y, a, b, q, 0, 6.2832); }
  duong(f) { f(this.p); }
  // vảy cá: các hàng cung lưỡi liềm so le trên vành quanh bụng, mở về phía ngoài
  vayCa(x, y, r0, r1, a0, a1, hang = 2, w = .032) {
    const h = (r1 - r0) / hang;
    for (let j = 0; j < hang; j++) { const r = r0 + h * (j + .15), sl = Math.max(2, Math.round((a1 - a0) * r / (h * 1.15))), g = (a1 - a0) / sl;
      for (let i = 0; i < sl; i++) { const a = a0 + g * (i + (j % 2 ? .5 : 0)), b = a + g, c = a + g / 2, R = r + h * 1.65; if (b > a1 + .01) continue;
        this.thon(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(c) * R, y + Math.sin(c) * R, x + Math.cos(b) * r, y + Math.sin(b) * r, w); } }
  }
  // lưới vảy so le phủ kín hình tròn (x,y,R), chừa lỗ (lx,ly,lr) của ô cửa bụng và những chỗ bo(px,py) trả về true
  vayLuoi(x, y, R, d, lx, ly, lr, bo, w = .036, huong = 1) {
    let h = 0; for (let py = y - R; py < y + R; py += d * .82, h++) for (let px = x - R + (h % 2 ? d * .5 : 0); px < x + R; px += d) {
      const r = d * .56; if (Math.hypot(px + huong * r * .5 - x, py - y) > R - r || Math.hypot(px - lx, py - ly) < lr + r * .4 || (bo && bo(px, py))) continue;
      this.thon(px + huong * Math.cos(1.35) * r, py - Math.sin(1.35) * r, px + huong * r * 1.75, py, px + huong * Math.cos(1.35) * r, py + Math.sin(1.35) * r, w);
    }
  }
  // lông răng lược quanh một vành tròn
  luoc(x, y, r, a0, a1, sl, dai, nghieng = .25, w = .045) { for (let i = 0; i < sl; i++) { const a = a0 + (a1 - a0) * (sl > 1 ? i / (sl - 1) : .5), d = dai * (.82 + .3 * nhieu(i * 1.7, r));
    this.thon(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a + nghieng * .3) * (r + d * .55), y + Math.sin(a + nghieng * .3) * (r + d * .55), x + Math.cos(a + nghieng) * (r + d), y + Math.sin(a + nghieng) * (r + d), w); } }
  luocThang(x0, y0, x1, y1, sl, dx, dy, w = .045) { for (let i = 0; i < sl; i++) { const t = sl > 1 ? i / (sl - 1) : .5, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, k = .85 + .3 * nhieu(i * 1.3, x0 + 5);
    this.thon(x, y, x + dx * .5 * k - dy * .12, y + dy * .5 * k + dx * .12, x + dx * k, y + dy * k, w); } }
  // sóng nước vảy rồng
  song(x0, y0, x1, y1, sl, cao, w = .04) { const dx = (x1 - x0) / sl, dy = (y1 - y0) / sl;
    for (let i = 0; i < sl; i++) { const x = x0 + dx * i, y = y0 + dy * i; this.thon(x, y, x + dx * .5 + dy * cao * 4, y + dy * .5 - cao * 2, x + dx, y + dy, w); } }
  // khoáy lợn Đông Hồ: vòng xoắn âm dương, hai dấu phẩy ôm nhau
  khoay(x, y, r, ch = 1) {
    for (let k = 0; k < 2; k++) { const T = [], B = []; for (let i = 0; i <= 16; i++) { const s = i / 16, a = k * Math.PI + .4 + ch * s * 4.1, R = r * (.06 + .94 * s ** .85), w = r * (.05 + .15 * Math.sin(Math.PI * s ** .8)) * (s > .97 ? .5 : 1), g = a + ch * (.35 + .9 * s); T.push(x + Math.cos(a) * R - Math.sin(g) * w, y + Math.sin(a) * R + Math.cos(g) * w); B.push(x + Math.cos(a) * R + Math.sin(g) * w, y + Math.sin(a) * R - Math.cos(g) * w); }
      this.p.moveTo(T[0], T[1]); for (let i = 1; i < 17; i++) this.p.lineTo(T[2 * i], T[2 * i + 1]); for (let i = 16; i >= 0; i--) this.p.lineTo(B[2 * i], B[2 * i + 1]); this.p.closePath(); }
  }
  chamVanh(x, y, r, a0, a1, sl, a = .05, b = a) { for (let i = 0; i < sl; i++) { const g = a0 + (a1 - a0) * (sl > 1 ? i / (sl - 1) : .5); this.cham(x + Math.cos(g) * r, y + Math.sin(g) * r, a, b, g); } }
}
export function gop(ctx, ten, mau, f) { let p = khoGop.get(ten); if (!p) { const v = new Khac(); f(v); khoGop.set(ten, p = v.p); } ctx.fillStyle = mau; ctx.fill(p); }
export function khoay(ctx, x, y, r, mau = C.than, chieu = 1) { ctx.translate(x, y); ctx.scale(r, r); gop(ctx, 'khoay' + chieu, mau, v => v.khoay(0, 0, 1, chieu)); ctx.scale(1 / r, 1 / r); ctx.translate(-x, -y); }
// má hồng kiểu em bé tranh Tết
export function maHong(ctx, x, y, r, mau = C.son) { if (!ro(26)) return; ctx.translate(x, y); ctx.scale(r, r);
  gop(ctx, 'mahong', mau, v => { for (let i = 0; i < 3; i++) v.thon(-.75 + i * .62, .75, -.45 + i * .62, .1, -.05 + i * .62, -.75, .34); }); ctx.scale(1 / r, 1 / r); ctx.translate(-x, -y); }
// vân in: vài chỗ mực không bám, để lộ giấy
export function vanIn(ctx, ten, r0 = .76, r1 = .92, sl = 12) { if (!ro(60)) return; gop(ctx, 'vanin' + ten, C.diep, v => { for (let i = 0; i < sl; i++) { const a = nhieu(i * 3.7 + .5, ten.length + 2) * 6.283, r = r0 + (r1 - r0) * nhieu(i * 5.1 + .5, ten.length + 9), q = nhieu(i * 2.3 + .5, 4) * 3, d = .02 + .03 * nhieu(i * 4.9 + .5, 7), x = Math.cos(a) * r, y = Math.sin(a) * r; v.thon(x, y, x + Math.cos(q) * d * .5, y + Math.sin(q) * d * .5, x + Math.cos(q) * d, y + Math.sin(q) * d, .014); } }); }

// ---- Mắt: đờ (thường) · sụp mí · hoảng · phởn · buồn ngủ · say · chín ---------------------------------------------------------
// o.sup 0..1 mí trên sụp sẵn · o.mi màu mí · o.lac độ lác (âm/dương) · o.long màu lòng trắng · o.trong màu tròng · o.khe con ngươi dọc (mèo, rắn, thằn lằn). Cảm xúc lấy từ tư thế đang vẽ.
const O0 = {};
export function mat(ctx, x, y, r, nx = 0, ny = 0, nham = 0, o = O0) {
  const tt = o.tt || K.tt, so = tt.so || 0, vui = tt.vui || 0, xanh = tt.xanh || 0, day = Math.max(r * .3, 1.1 / K.px);
  if (tt.chin) { to(ctx, C.diep, tron(x, y, r), 0, 0); const d = r * .62; thon(ctx, x - d, y - d, x, y, x + d, y + d, r * .5); thon(ctx, x + d, y - d, x, y, x - d, y + d, r * .5); net(ctx, tron(x, y, r), day); return; }
  if (nham >= .9 && !(vui > .7)) { to(ctx, o.mi || C.sen, tron(x, y, r), 0, 0); net(ctx, tron(x, y, r), day * .8);
    net(ctx, c => { c.moveTo(x - r * .72, y + r * .05); c.quadraticCurveTo(x, y + r * .85, x + r * .72, y + r * .05); }, day * 1.3); return; }
  if (vui > .7 && so < .3) { to(ctx, o.long || C.diep, tron(x, y, r), 0, 0); net(ctx, tron(x, y, r), day * .8);
    net(ctx, c => { c.moveTo(x - r * .68, y + r * .34); c.quadraticCurveTo(x, y - r * 1.15, x + r * .68, y + r * .34); }, day * 1.5); return; }
  const R = r * (1 + .2 * so), xoay = xanh > .55 && so < .3, sup = xoay ? 0 : Math.max(o.sup || 0, nham, xanh * .45) * (1 - .8 * so);
  to(ctx, o.long || C.diep, tron(x, y, R), 0, 0);
  if (xoay) { // say: mắt xoáy trôn ốc, hai bên ngược chiều
    ctx.save(); ctx.translate(x, y); ctx.scale(x > 0 ? -R : R, R); ctx.rotate((tt.t || 0) * 2.4);
    gop(ctx, 'xoayoc', C.than, v => { const T = [], B = []; for (let i = 0; i <= 30; i++) { const s = i / 30, a = s * 11, q = .06 + .72 * s, w = .085; T.push(Math.cos(a) * (q + w), Math.sin(a) * (q + w));
      B.push(Math.cos(a) * (q - w), Math.sin(a) * (q - w)); } v.duong(p => { p.moveTo(T[0], T[1]); for (let i = 1; i < 31; i++) p.lineTo(T[2 * i], T[2 * i + 1]);
      for (let i = 30; i >= 0; i--) p.lineTo(B[2 * i], B[2 * i + 1]); p.closePath(); }); });
    ctx.restore(); }
  else { const p = r * (.47 - .2 * so), k = (R - p) * .72, px = x + (nx + (o.lac || 0) * (x > 0 ? 1 : -1)) * k, py = y + (ny * (1 - sup * .5) + sup * .55) * k;
    if (o.trong) { ctx.fillStyle = o.trong; P(ctx, tron(px, py, Math.min(R * .8, p * 1.6))); ctx.fill(); }
    ctx.fillStyle = C.than; P(ctx, o.khe ? bau(px, py, p * (.42 + .4 * so), p * 1.35) : tron(px, py, p)); ctx.fill(); if (K.px * r > 3) { ctx.fillStyle = C.diep; P(ctx, tron(px - p * .32, py - p * .36, p * .32)); ctx.fill(); } }
  if (sup > .06) { // mí sụp: một miếng tròn khuyết che phần trên con mắt
    const h = -R + 2 * R * Math.min(.8, sup), a = Math.asin(h / R); ctx.beginPath(); ctx.arc(x, y, R, Math.PI - a, a); ctx.closePath(); ctx.fillStyle = o.mi || C.sen; ctx.fill();
    const w = Math.cos(a) * R; thon(ctx, x - w * 1.12, y + h * 1.02, x, y + h + r * .1, x + w * 1.12, y + h * 1.02, day * 1.5);
  }
  if (vui > .25) { ctx.beginPath(); ctx.arc(x, y, R, .5, Math.PI - .5); ctx.closePath(); ctx.fillStyle = o.mi || C.sen; ctx.fill(); }
  net(ctx, tron(x, y, R), day);
}
// cả hai mắt một lượt, đối xứng quanh x; o.may = 1 thì có lông mày (hoảng thì xếch ngược, thường thì cụp)
export function doiMat(ctx, x, y, cach, r, tt = K.tt, o = O0) {
  mat(ctx, x - cach, y, r, tt.nx, tt.ny, tt.nham, o); mat(ctx, x + cach, y, r, tt.nx, tt.ny, tt.nham, o);
  if (o.may && ro(20)) for (const s of [-1, 1]) { const q = (o.may === true ? 1 : o.may) * (tt.so ? -1 : 1), yy = y - r * (1.45 + .35 * (tt.so || 0));
    thon(ctx, x + s * (cach - r * .8), yy - q * r * .22, x + s * cach, yy - r * .25, x + s * (cach + r * .85), yy + q * r * .28, r * .34); }
}

// ---- Miệng: mím · há · cười · méo -------------------------------------------------------------------------------------------------
// (x,y) giữa miệng, w nửa bề rộng. o.cong: độ cong lúc bình thường (âm = mếu) · o.luoi=0 bỏ lưỡi · o.rang: số răng cửa · o.no: há thì rộng thêm bao nhiêu lần (mặc định .55) · o.cao: há cao cỡ nào so với bề rộng
export function mieng(ctx, x, y, w, tt = K.tt, o = O0) {
  const mo = Math.max(tt.mo || 0, tt.chin ? .35 : 0), vui = tt.vui || 0, so = tt.so || 0, day = o.day || .052;
  if (mo > .05) {
    const W = w * (1 + (o.no === undefined ? .55 : o.no) * mo), h = W * (o.cao || 1.15) * mo, f = c => { c.moveTo(x - W, y); c.bezierCurveTo(x - W * .8, y - h * .55, x + W * .8, y - h * .55, x + W, y);
      c.bezierCurveTo(x + W * 1.0, y + h * 1.3, x - W * 1.0, y + h * 1.3, x - W, y); };
    to(ctx, C.nau, f, 0, 0);
    if (o.luoi !== 0 && ro(24)) { ctx.fillStyle = C.sen; P(ctx, bau(x, y + h * .64, W * .5, h * .26)); ctx.fill(); }
    if (o.rang && ro(20)) { ctx.fillStyle = C.diep; ctx.beginPath(); for (let i = 0; i < o.rang; i++) { const a = x + (i - (o.rang - 1) / 2) * W * .36; ctx.rect(a - W * .15, y - h * .3, W * .3, h * .34 + w * .1); } ctx.fill(); }
    net(ctx, f, day); return;
  }
  if (tt.phong > .3) { net(ctx, bau(x, y, w * .26, w * .22), day); return; } // chúm lại, nín hơi
  if (so > .3 || tt.xanh > .4) { net(ctx, c => { c.moveTo(x - w * .8, y + w * .08); c.quadraticCurveTo(x - w * .45, y - w * .4, x - w * .1, y + w * .04);
    c.quadraticCurveTo(x + w * .25, y + w * .42, x + w * .8, y - w * .1); }, day); return; } // méo
  const k = (o.cong === undefined ? .35 : o.cong) + vui * .55;
  if (vui > .7) { const f = c => { c.moveTo(x - w * .85, y - w * .1); c.quadraticCurveTo(x, y + w * .08, x + w * .85, y - w * .1); c.quadraticCurveTo(x, y + w * 1.15, x - w * .85, y - w * .1); };
    to(ctx, C.nau, f, 0, 0); net(ctx, f, day); return; }
  net(ctx, c => { c.moveTo(x - w, y - w * k * .35); c.quadraticCurveTo(x, y + w * k, x + w, y - w * k * .35); }, day);
}
// giọt mồ hôi / nước mắt hoảng
export function giot(ctx, x, y, r, mau = C.diep) { hinh(ctx, mau, c => { c.moveTo(x, y - r * 1.5); c.bezierCurveTo(x + r * .3, y - r * .7, x + r, y - r * .2, x + r, y + r * .3);
  c.bezierCurveTo(x + r, y + r * 1.25, x - r, y + r * 1.25, x - r, y + r * .3); c.bezierCurveTo(x - r, y - r * .2, x - r * .3, y - r * .7, x, y - r * 1.5); }, r * .42); }

// ---- Ô cửa bụng: lòng giấy, vành gỗ khắc ----------------------------------------------------------------------------------------
export function bung(ctx, x, y, r, mau = C.diep) {
  to(ctx, mau, tron(x, y, r * 1.02), 0, 0);
  if (ro(34)) { ctx.translate(x, y); ctx.scale(r, r); // lòng lõm: vân xoáy mờ + vài nhát khắc bóng ở mép trên trái
    gop(ctx, 'longbung', dangAm() ? 'rgba(243,231,205,.13)' : 'rgba(35,26,22,.13)', v => { for (let i = 0; i < 3; i++) { const q = i * 2.09;
      v.thon(Math.cos(q) * .16, Math.sin(q) * .16, Math.cos(q + 1) * .62, Math.sin(q + 1) * .62, Math.cos(q + 2.1) * .84, Math.sin(q + 2.1) * .84, .035);
      } for (let i = 0; i < 3; i++) { const R = .93 - i * .075, a = 3.5 + i * .16, b = 5.05 - i * .16, m = (a + b) / 2, k = 1 / Math.cos((b - a) / 2);
      v.thon(Math.cos(a) * R, Math.sin(a) * R, Math.cos(m) * R * k, Math.sin(m) * R * k, Math.cos(b) * R, Math.sin(b) * R, .05 - i * .01); } });
    ctx.scale(1 / r, 1 / r); ctx.translate(-x, -y); }
  vanhBung(ctx, x, y, r, C.giay, false);
}
// vành gỗ: lớp dưới vẽ sơ (răng = false), lớp đè khắc đủ răng và che mép con bên trong
export function vanhBung(ctx, x, y, r, mau = C.giay, rang = true) {
  ctx.translate(x, y); ctx.scale(r, r);
  if (ro(24)) {
    ctx.strokeStyle = mau; ctx.lineWidth = .12; ctx.beginPath(); ctx.arc(0, 0, 1.06, 0, 6.2832); ctx.stroke();
    if (rang) gop(ctx, 'vanhgo', C.than, v => { for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832 + .06 * nhieu(i * 1.9, 3), d = .1 + .035 * nhieu(i * 2.7, 8);
      v.thon(Math.cos(a) * 1.01, Math.sin(a) * 1.01, Math.cos(a + .015) * (1.01 + d * .5), Math.sin(a + .015) * (1.01 + d * .5), Math.cos(a) * (1.01 + d), Math.sin(a) * (1.01 + d), .045); } });
    ctx.strokeStyle = C.than; ctx.lineWidth = .038; ctx.beginPath(); ctx.arc(0, 0, 1.125, 0, 6.2832); ctx.stroke();
  }
  net(ctx, tron(0, 0, 1), .07); ctx.scale(1 / r, 1 / r); ctx.translate(-x, -y);
}
// lớp đè trước: vành + hai vệt sáng khắc trên "mặt kính" bụng
export function bungTruoc(ctx, x, y, r) {
  vanhBung(ctx, x, y, r); if (!ro(30)) return;
  ctx.translate(x, y); ctx.scale(r, r); gop(ctx, 'vetsang', dangAm() ? 'rgba(243,231,205,.5)' : C.diep, v => { v.thon(-.86, -.2, -.8, -.62, -.42, -.8, .085); v.thon(-.3, -.86, -.2, -.89, -.08, -.9, .06); });
    ctx.scale(1 / r, 1 / r); ctx.translate(-x, -y);
}

// ---- Đổi bảng màu tạm cho một con: say (tái xanh) và chín (vàng rộm) ----------------------------------------------------------------
const pha = (a, b, k) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const bangTam = new Map();
export function mauTam(tt) { // gọi trước khi vẽ một con; trả true nếu đã đổi và phải gọi traMau() sau đó
  const x = Math.round((tt.xanh || 0) * 4), ch = tt.chin ? 1 : 0; if (!x && !ch) return false;
  const k = x + ch * 8 + (dangAm() ? 32 : 0); let b = bangTam.get(k);
  if (!b) { b = {}; for (const m in bangGoc) { let v = bangGoc[m]; if (m !== 'than' && m !== 'kim' && m !== 'diep' && m !== 'nau') { if (x) v = pha(v, m === 'giay' ? '#dfe6b8' : '#a9bf6a', x * .15);
    if (ch) v = pha(v, '#d48a2c', .62); } b[m] = v; } bangTam.set(k, b); }
  Object.assign(C, b); return true;
}
// đuôi vàng: cả cái đuôi ngả vàng kim, hình bóng giữ nguyên nên vẫn đoán được loài
export function mauVang() { const k = dangAm() ? 101 : 100; let b = bangTam.get(k); if (!b) { b = {};
  for (const m in bangGoc) b[m] = m === 'than' || m === 'kim' || m === 'diep' ? bangGoc[m] : pha(bangGoc[m], DUONG.kim, .82); bangTam.set(k, b); } Object.assign(C, b); }
export function traMau() { Object.assign(C, bangGoc); }
