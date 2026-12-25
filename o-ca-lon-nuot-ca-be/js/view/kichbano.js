// KỊCH BẢN GIỜ CỦA TIẾNG Ợ: đổi cây điểm (su.to.cay) thành danh sách việc có mốc giờ (giây).
// Thuần số, không vẽ gì, nên bot kiểm được hàng nghìn tổ: mỗi lớp cộng đủ, số cuối đúng bằng su.to.diem, không cảnh nào quá trần.

// Nhịp theo số lớp bụng phải lùi qua (1..9). Tổ nhỏ ợ liên tục nên phải gọn; tổ sâu mới được diễn dài.
const NHIP = {
  vao: [.16, .18, .22, .26, .30, .33, .35, .36, .36],     // lao vào trong cùng
  loi: [.10, .12, .20, .26, .30, .33, .35, .36, .36],     // nhìn mặt Tép trong bóng tối
  lop: [.26, .28, .34, .37, .39, .40, .40, .40, .40],     // lớp đầu tiên; các lớp sau ngắn dần
  nin: [.15, .17, .26, .34, .42, .46, .48, .50, .50],     // phồng má rồi im
};
const TANG_TOC = .945, TRAN = 5;
const NO = [0, .44, .52, .78, 1.15, 1.75];                   // cảnh nổ dài bằng phần chính của tiếng ợ từng bậc (đo từ o_1..o_5), để chữ không tắt khi tiếng còn đang ợ
const LON_CHO = .5;                                          // màn lộn ruột: khoảng ngớ ra giữa tiếng ợ tí hon của Tép và lúc cả màn hình rung

const sau = c => c.kids.length ? 1 + Math.max(...c.kids.map(sau)) : 0;
// Đường lùi máy quay, phần tử 0 là con ngoài cùng, phần tử cuối là nơi bắt đầu.
// Thường là tới Tép. Bụng lộn ngược thì Tép ở ngoài và còn ngậm người khác: đi tiếp tới đáy sâu nhất.
export function timDuong(cay, con) {
  const d = [];
  const tim = (c, n, i) => { d.push({ c, n, i }); if (c.sp === 'tep') return true; for (let j = 0; j < c.kids.length; j++) if (tim(c.kids[j], n.kids[j], j)) return true; d.pop(); return false; };
  if (!tim(cay, con, -1)) d.push({ c: cay, n: con, i: -1 });
  for (let x = d[d.length - 1]; x.c.kids.length;) {
    let j = 0; x.c.kids.forEach((k, i) => { const b = x.c.kids[j]; if (sau(k) - sau(b) || k.v - b.v) if (sau(k) > sau(b) || (sau(k) === sau(b) && k.v > b.v)) j = i; });
    d.push(x = { c: x.c.kids[j], n: x.n.kids[j], i: j });
  }
  return d;
}

// Độ hoành tráng 1..5: nửa vì điểm so với mục tiêu, nửa vì lồng sâu. Đủ mục tiêu thì ít nhất phải là 3.
export function bacO(su) {
  const ti = su.to.diem / Math.max(1, su.dich), l = su.to.lop;
  const a = ti < .1 ? 0 : ti < .35 ? 1 : ti < .8 ? 2 : ti < 1.8 ? 3 : 4, b = l <= 1 ? 0 : l <= 3 ? 1 : l <= 5 ? 2 : l <= 7 ? 3 : 4;
  const k = 1 + Math.round(.62 * Math.max(a, b) + .38 * Math.min(a, b));
  return Math.min(5, su.tong >= su.dich ? Math.max(3, k) : k);
}

const HOA = { 'Vừa khít': 'VỪA KHÍT', 'Căng bụng': 'CĂNG BỤNG' };   // hai lý do người chơi phải học thuộc thì viết hoa
function lyDoNhan(ct) { return ct.filter(([ly]) => ly !== 'Một lớp bụng').map(([ly, x]) => ly === 'Gương Soi' ? 'Gương Soi ×2' : ly === 'Nuốt chính mình' ? 'Nuốt chính mình!' : (HOA[ly] || ly) + (HOA[ly] && x === 1 ? '' : ' +' + x)); }
function gomLyDo(ds) { // cùng một lý do ở nhiều con thì gộp làm một dải giấy: năm con Kiến chỉ hiện "Đi đàn +40"
  const g = new Map(); for (const [i, hc] of ds) for (const [ly, x] of hc || []) { const o = g.get(ly); if (o) o.so += x; else g.set(ly, { ly, so: x, i }); }
  const cho = {}; return [...g.values()].map(o => ({ i: o.i, chong: cho[o.i] = (cho[o.i] ?? -1) + 1, chu: `${o.ly} +${o.so}` }));   // chong: dải thứ mấy trên đầu cùng một con
}

// cham: >1 là diễn chậm hơn (lần ợ đầu đời của người chơi)
export function dungKich(su, { cham = 1 } = {}) {
  const { cay, he, diem } = su.to, duong = timDuong(cay, su.con), D = duong.length - 1, o = Math.min(8, Math.max(0, D - 1));
  const bac = bacO(su), lon = duong[0].c.sp === 'tep' && D > 0;   // lộn ruột: chính Tép là con ngoài cùng
  const so = [], dau = [], bay = [], giay = [], tieng = [], may = [];
  let t = 0, nac = 0;
  const vao = NHIP.vao[o], loi = NHIP.loi[o], loiC = duong[D].c;
  tieng.push([0, 'o_vao', {}]);
  // ---- đáy: số hơi gốc của Tép, rồi những thứ cộng riêng cho Tép
  let v = loiC.hoi - loiC.hoiCong.reduce((a, x) => a + x[1], 0);
  so.push({ t: vao + loi * .3, v, d: .01, manh: .5 }); if (loiC.sp === 'tep') tieng.push([vao + loi * .1, 'tep_noi', {}]);
  loiC.hoiCong.forEach(([ly, x], i) => {
    const luc = vao + loi * (.55 + .4 * i / loiC.hoiCong.length); v += x;
    so.push({ t: luc, v, d: .04, manh: .35 }); giay.push({ t0: luc - .03, k: D, i: -1, chu: `${ly} +${x}` }); tieng.push([luc, 'o_cong', { bac: nac++ }]);
  });
  if (loiC.v !== v) { v = loiC.v; so.push({ t: vao + loi, v, d: .04, manh: .4 }); }   // Ốc Sên rỗng bụng vẫn có vỏ ×2
  t = vao + loi;
  // ---- lùi ra từng lớp
  const lop = [];
  for (let k = D - 1, j = 0; k >= 0; k--, j++) {
    const p = duong[k].c, trong = duong[k + 1].c, viec = [];
    p.kids.forEach((a, i) => { if (a !== trong) viec.push({ i, so: a.v, chum: a.kids.length > 0 }); });
    viec.push({ i: -1, so: p.hoi });
    for (const [ly, uid, x] of p.lap) viec.push({ i: uid ? p.kids.findIndex(a => a.uid === uid) : -1, so: x, ly });
    const n = viec.length, d = NHIP.lop[o] * TANG_TOC ** j + .026 * Math.min(n - 1, 6) + .05 * p.lap.length, t0 = t, h = t0 + d;
    may.push({ t0, t1: h, k });
    viec.forEach((x, i) => {
      const luc = t0 + d * (.38 + .42 * (n > 1 ? i / (n - 1) : .5)), tb = Math.min(.15, d * .4); v += x.so;
      so.push({ t: luc, v, d: .035, manh: x.ly ? .5 : .28 }); bay.push({ t0: luc - tb, t1: luc, k, i: x.i, chu: '+' + Math.round(x.so), so: x.so, lon: !!x.ly || x.chum, bung: !!x.ly });
      if (x.ly) giay.push({ t0: luc - tb, t1: h + .16, k, i: x.i, chong: 1, chu: `${x.ly} +${Math.round(x.so)}` });
      if (x.so) tieng.push([luc, 'o_cong', { bac: nac++ }]);
    });
    gomLyDo([...p.kids.map((a, i) => [i, a === trong ? null : a.hoiCong]), [-1, p.hoiCong]]).forEach((g, i) => giay.push({ t0: t0 + d * .34 + i * .04, t1: h + .16, k, i: g.i, chong: g.chong, chu: g.chu }));
    v = p.tong * p.nhan; so.push({ t: h, v, d: .09, manh: 1 });
    dau.push({ t: h, chu: '×' + p.nhan, nhan: p.nhan, k, ly: lyDoNhan(p.nhanCT), khit: p.khit, cang: p.cang }); tieng.push([h, 'o_nhan', { bac: j, manh: p.nhan }]);
    t = h;
    if (p.vo > 1) { t = h + .12; v = p.v; so.push({ t, v, d: .08, manh: 1 }); dau.push({ t, chu: '×' + p.vo, nhan: p.vo, k, ly: ['Cõng nhà'] }); tieng.push([t, 'o_nhan', { bac: j + 1, manh: p.vo }]); }
    v = p.v; lop.push({ k, t0, h, t1: t });
  }
  // ---- hệ số nhân cả lần ợ: con dấu tròn
  t += D > 2 ? .14 : .08;
  he.forEach(([ly, x], i) => {
    t += D > 2 ? .21 : .18; let y = 1; for (let q = 0; q <= i; q++) y *= he[q][1];
    v = i === he.length - 1 ? diem : Math.round(cay.v * y); so.push({ t, v, d: .09, manh: 1 });
    dau.push({ t, chu: '×' + String(Math.round(x * 100) / 100).replace('.', ','), nhan: x + 1.5, k: 0, ly: [ly], tronTria: true }); tieng.push([t, 'o_nhan', { bac: D + i + 1, manh: 3 }]);
  });
  if (he.length) t += .1;
  // ---- nín, im, ợ
  const nin = { t0: t, im: t + NHIP.nin[o] * .52, t1: t + NHIP.nin[o] }; tieng.push([nin.t0, 'o_nin', { dai: nin.im - nin.t0 }]);
  const no = { t0: nin.t1, t1: nin.t1 + NO[bac] + (lon ? LON_CHO : 0), to: nin.t1 + (lon ? LON_CHO : 0) };   // to = lúc tiếng ợ thật nổ ra
  const K = { duong, D, bac, lon, lop, so, dau, bay, giay, tieng, may, vao: [0, vao], loi: [vao, vao + loi], nin, no, het: no.t1, diem };
  epGio(K, TRAN + (lon ? .3 : 0) + (bac === 5 ? .4 : 0));   // bậc 5 hiếm: thà dài thêm chút còn hơn đếm nhanh tới mức không kịp nhìn
  if (cham !== 1) nhanGio(K, x => x * cham);
  if (lon) K.tieng.push([K.no.t0, 'o_1', { cao: 1.7, to: .8 }]);
  K.tieng.push([K.no.to, 'o_' + bac, {}]); K.tieng.sort((a, b) => a[0] - b[0]); K.so.sort((a, b) => a.t - b.t);
  return K;
}
// Tổ quá sâu: dồn nhanh phần đếm, giữ nguyên lúc nín và lúc ợ vì đó là chỗ sướng nhất.
function epGio(K, tran) { if (K.het <= tran) return; const moc = K.nin.t0, bot = K.het - tran, z = (moc - bot) / moc; nhanGio(K, x => x <= moc ? x * z : x - bot); }
function nhanGio(K, f) {
  for (const ds of [K.so, K.dau]) for (const x of ds) x.t = f(x.t);
  for (const ds of [K.bay, K.giay, K.may]) for (const x of ds) { x.t0 = f(x.t0); if (x.t1 !== undefined) x.t1 = f(x.t1); }
  for (const x of K.lop) { x.t0 = f(x.t0); x.h = f(x.h); x.t1 = f(x.t1); } for (const x of K.tieng) x[0] = f(x[0]);
  K.vao = K.vao.map(f); K.loi = K.loi.map(f); for (const x of [K.nin, K.no]) for (const m in x) x[m] = f(x[m]); K.het = f(K.het);
}
// Con số đang hiện ở giây T
export function soTai(K, T) {
  let i = -1; while (i + 1 < K.so.length && K.so[i + 1].t <= T) i++;
  if (i < 0) return 0; const x = K.so[i], truoc = i ? K.so[i - 1].v : 0, u = Math.min(1, (T - x.t) / x.d);
  return u >= 1 ? x.v : Math.round(truoc + (x.v - truoc) * (1 - (1 - u) ** 2));
}
