// CẢNH PHỐ. Mỗi luật chỉ vẽ một lần rồi chồng lên nhau, nên mọi cách đặt món đều tự ra một cảnh riêng.
// Tối ưu: nền phố (ngày và đêm) và từng nhân vật được vẽ sẵn thành ảnh; mỗi khung hình chỉ việc dán ảnh.
{
const H = 440, NEN = 338, MUC = '#2b1a14', DA = '#edb98f', DA2 = '#d3966b';
const coi = matchMedia('(prefers-reduced-motion:reduce)'), LK = ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM', 'SUOI', 'RAU', 'RAM', 'GAY'];
let W = 900, sc = 1, k = 1, cv, c, ngay, dem, T = 0, last = 0, hai = false, can = 1, chaydc = true, nhip = null;
const moiP = () => Object.fromEntries(LK.map(i => [i, 0]));
let P = [moiP(), moiP()], KH = [{ t: LUAT.tinh([]), dan: [], ok: {}, troi: 0 }, { t: LUAT.tinh([]), dan: [], ok: {}, troi: 0 }], bui = [], sang = -1, sangT = 0;

/* ---- hình cơ bản ---- */
const f = (x, m) => { x.fillStyle = m; x.fill(); };
function hinh(x, m, pts) { x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); f(x, m); }
function hop(x, m, a, b, w, h, r = 0) { x.beginPath(); x.roundRect(a, b, w, h, r); f(x, m); }
function tron(x, m, a, b, r, r2 = r) { x.beginPath(); x.ellipse(a, b, r, r2, 0, 0, 7); f(x, m); }
function net(x, m, w, pts) { x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.strokeStyle = m; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(); }

/* ---- người: cao 7–7,5 đầu, trẻ em 5 đầu ---- */
const AI = {
  batu: { ao: '#8a4fa0', quan: '#2f2436', toc: '#b9b4ae', bui: 1 }, pho: { ao: '#f7f2e6', quan: '#3b5a78', toc: '#241a18', tapde: '#c9402f', nam: 1 },
  na: { ao: '#f08aa0', quan: '#4b6fa8', toc: '#2a1b18', be: 1, sam: 1 }, ongbay: { ao: '#dfe6df', quan: '#57606b', toc: '#d8d4cd', nam: 1, rau: '#d8d4cd' },
  hoa: { ao: '#4f9a55', quan: '#3a2d2a', toc: '#2a1b18', non: 1 }, lan: { ao: '#e8683f', quan: '#33507a', toc: '#3a221b', dai: 1 },
  ship: { ao: '#2f9c8e', quan: '#2d3440', toc: '#241a18', nam: 1, mu: '#2f9c8e' }, cusau: { ao: '#6d4c3d', quan: '#2d2422', toc: '#efece6', bui: 1, gay: 1, thap: .9 },
  tapho: { ao: '#e0a526', quan: '#6b2f3c', toc: '#2a1b18', bui: 1 }, bin: { ao: '#3f7fc4', quan: '#c58a3a', toc: '#241a18', be: 1, nam: 1 },
  teo: { ao: '#2d2d35', quan: '#24242b', toc: '#241a18', nam: 1, mu: '#2d2d35', matna: 1 }, cogiao: { ao: '#f4eef0', quan: '#f4eef0', toc: '#241a18', dai: 1, kinh: 1, aodai: 1 },
  cuoi: { ao: '#23283a', quan: '#23283a', toc: '#241a18', nam: 1, no: '#d8342b' }, khituong: { ao: '#3b6ea5', quan: '#39404d', toc: '#4b3428', nam: 1, no: '#e0a526' },
  anh: { ao: '#7a6a4a', quan: '#4a4236', toc: '#6d655c', nam: 1, mu: '#7a6a4a', may: 1 }, bano: { ao: '#c23a6a', quan: '#32303a', toc: '#4b342c', non: 1 },
  congvien: { ao: '#f0f3f5', quan: '#8c5a2e', toc: '#5b534c', nam: 1, no: '#2b7fb8', rau: '#5b534c' }, meru: { ao: '#77aeb8', quan: '#5b4a63', toc: '#2a1b18', bui: 1, em: 1 },
  totruong: { ao: '#4d6b8a', quan: '#3a3d46', toc: '#6d655c', nam: 1, kinh: 1, bang: '#d8342b', so: 1 }, mi: { ao: '#f2c230', quan: '#2f5f9e', toc: '#b5476a', dai: 1, dt: 1 },
  ngoai: { ao: '#9a7b52', quan: '#2d2422', toc: '#f2efe9', bui: 1, thap: .9 }
};
// đầu, dùng chung cho người trên phố và ảnh chân dung. r = nửa chiều cao đầu
function dau(x, a, r, vui) {
  if (a.dai) hop(x, a.toc, -r * .92, -r * .6, r * 1.84, r * 2.5, r * .6);
  if (a.bui) tron(x, a.toc, r * .5, -r * 1.05, r * .42);
  if (a.sam) { tron(x, a.toc, -r * .98, r * .1, r * .3, r * .5); tron(x, a.toc, r * .98, r * .1, r * .3, r * .5); }
  tron(x, DA2, -r * .8, r * .1, r * .16, r * .24); tron(x, DA2, r * .8, r * .1, r * .16, r * .24);
  tron(x, DA, 0, 0, r * .8, r);
  x.save(); x.beginPath(); x.ellipse(0, 0, r * .82, r * 1.02, 0, 0, 7); x.clip();
  hinh(x, a.toc, [[-r, -r * 1.2], [r, -r * 1.2], [r, -r * .1], [r * .62, -r * .42], [r * .1, -r * .56], [-r * .55, -r * .4], [-r, -r * .05]]);
  if (a.rau) tron(x, a.rau, 0, r * .98, r * .5, r * .34);
  if (a.matna) hop(x, '#17171c', -r, r * .22, r * 2, r);
  x.restore();
  const e = r * .3;
  if (vui) { x.strokeStyle = MUC; x.lineWidth = r * .11; x.lineCap = 'round'; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * e, r * .06, r * .15, Math.PI, 0); x.stroke(); } }
  else for (const s of [-1, 1]) { tron(x, MUC, s * e, 0, r * .09, r * .12); net(x, MUC, r * .09, [[s * e - s * r * .16, -r * .26], [s * e + s * r * .16, -r * .17]]); }
  if (a.kinh) { x.strokeStyle = '#5a3a2a'; x.lineWidth = r * .08; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * e, 0, r * .24, 0, 7); x.stroke(); } }
  if (!a.matna) { x.strokeStyle = '#8d2f24'; x.lineWidth = r * .12; x.beginPath(); vui ? x.arc(0, r * .38, r * .27, .25, Math.PI - .25) : x.arc(0, r * .76, r * .24, Math.PI + .4, -.4); x.stroke(); }
  if (a.mu) { x.beginPath(); x.arc(0, -r * .36, r * .88, Math.PI, 0); x.closePath(); f(x, a.mu); hop(x, a.mu, -r * .1, -r * .46, r * 1.3, r * .17, r * .08); }
  if (a.non) { hinh(x, '#efd79a', [[0, -r * 1.75], [r * 1.5, -r * .4], [-r * 1.5, -r * .4]]); hinh(x, '#d9b96c', [[0, -r * 1.75], [r * 1.5, -r * .4], [r * .35, -r * .4]]); }
}
function nguoi(x, id, vui, tt) {
  const a = AI[id], h = (a.be ? 78 : 112) * (a.thap || 1), r = a.be ? h / 9.4 : h / 14.6, vai = -h * (a.be ? .72 : .8), hong = -h * .47, w = h * (a.nam ? .118 : .1);
  const nh = vui ? Math.sin(tt * 5) * 2 : 0;
  tron(x, 'rgba(43,26,20,.22)', 0, 1, w * 1.9, 4);
  x.save(); x.translate(0, -Math.abs(nh));
  net(x, a.quan, h * .085, [[-w * .5, hong], [-w * .62, -4]]); net(x, a.quan, h * .085, [[w * .5, hong], [w * .62, -4]]);
  hop(x, MUC, -w * .62 - 6, -5, 11, 5, 2); hop(x, MUC, w * .62 - 4, -5, 11, 5, 2);
  const tay = vui ? [[w * 1.35, vai + h * .02], [w * 2, vai - h * .12], [w * 1.75, vai - h * .27 + nh]] : [[w * 1.1, vai + h * .04], [w * 1.42, vai + h * .2], [w * 1.25, vai + h * .37]];
  if (a.gay) net(x, '#7a4a26', 3, [[w * 1.5, vui ? vai - h * .27 : vai + h * .36], [w * 1.9, vui ? vai - h * .75 : 0]]);
  net(x, a.ao, h * .055, [[-w, vai + h * .03], ...tay.map(q => [-q[0], q[1]]).slice(1)]);
  hinh(x, a.ao, [[-w * 1.08, vai], [w * 1.08, vai], [w * .86, hong + 5], [-w * .86, hong + 5]]);
  hinh(x, 'rgba(43,26,20,.13)', [[w * .35, vai], [w * 1.08, vai], [w * .86, hong + 5], [w * .3, hong + 5]]);
  if (a.aodai) { hinh(x, a.ao, [[-w * .86, hong], [w * .86, hong], [w * 1.05, -h * .13], [-w * 1.05, -h * .13]]); net(x, '#d9c5cd', 1.5, [[w * .3, hong], [w * .4, -h * .13]]); }
  if (a.tapde) hop(x, a.tapde, -w * .72, vai + h * .12, w * 1.44, h * .3, 3);
  net(x, a.ao, h * .055, [[w, vai + h * .03], ...tay.slice(1)]);
  for (const s of [-1, 1]) tron(x, DA, s * tay[2][0], tay[2][1], h * .026);
  if (a.no) hinh(x, a.no, [[-4, vai + 2], [4, vai + 2], [2, vai + h * .16], [0, vai + h * .19], [-2, vai + h * .16]]);
  if (a.bang) hop(x, a.bang, -w * 1.5, vai + h * .06, h * .075, h * .05, 1);
  if (a.so) hop(x, '#f3e6c4', -9, vai + h * .15, 18, 22, 1), hop(x, '#b5623a', -9, vai + h * .15, 18, 4, 1);
  if (a.dt) hop(x, '#23232a', -5, vai + h * .12, 10, 18, 2), hop(x, '#8fd3e8', -3.5, vai + h * .135, 7, 14, 1);
  if (a.may) hop(x, '#23232a', -9, vai + h * .13, 18, 12, 2), tron(x, '#7fb8c9', 0, vai + h * .13 + 6, 4);
  if (a.em) { hop(x, '#fbe9b8', -w * 1.1, vai + h * .1, w * 2, h * .11, 7); tron(x, DA, -w * .9, vai + h * .14, 6); }
  hop(x, DA2, -h * .022, vai - h * .045, h * .044, h * .06);
  x.translate(0, vai - h * .035 - r); dau(x, a, r, vui); x.restore();
}
/* ---- đồ vật và con vật. Gốc toạ độ ở chân ---- */
const VE = {
  ga(x, vui) {
    net(x, '#d98a1f', 2.5, [[-3, -9], [-4, 0], [-8, 0]]); net(x, '#d98a1f', 2.5, [[4, -9], [4, 0], [9, 0]]);
    hinh(x, '#1f5a4e', [[-10, -20], [-30, -42], [-24, -24], [-31, -28], [-14, -11]]);
    tron(x, '#b8432b', 0, -18, 15, 11); hinh(x, '#e0a526', [[2, -22], [9, -40], [18, -38], [15, -14]]); tron(x, '#7d2a1c', -3, -18, 9, 6);
    tron(x, '#e0a526', 14, -39, 6.5); hinh(x, '#d8342b', [[9, -44], [10, -51], [13, -46], [16, -52], [18, -45], [21, -48], [20, -42]]);
    hinh(x, '#f2c14a', [[20, -41], [28, -38], [20, -36]]); tron(x, '#d8342b', 19, -33, 2.4, 4); tron(x, MUC, 16, -40, 1.5);
  },
  meo(x) {
    x.beginPath(); x.moveTo(-14, -8); x.quadraticCurveTo(-34, -10, -26, -32); x.strokeStyle = '#8d8478'; x.lineWidth = 5; x.lineCap = 'round'; x.stroke();
    tron(x, '#a59b8d', 0, -13, 16, 13); for (const i of [-7, -1, 5]) net(x, '#6f665b', 2.5, [[i - 3, -25], [i - 4, -17]]);
    hinh(x, '#a59b8d', [[4, -32], [6, -45], [13, -36]]); hinh(x, '#a59b8d', [[24, -32], [23, -45], [15, -36]]);
    tron(x, '#a59b8d', 14, -30, 11, 9.5); tron(x, '#f3ede2', 15, -26, 5, 3.6);
    for (const s of [10, 19]) { tron(x, '#e6d64a', s, -31, 2.6, 3); tron(x, MUC, s, -31, .9, 2.6); }
    hinh(x, '#d17a78', [[13.4, -28], [16.6, -28], [15, -26]]); hop(x, '#f3ede2', -8, -4, 8, 4, 2); hop(x, '#f3ede2', 6, -4, 8, 4, 2);
  },
  pho(x) {
    hop(x, '#6b4630', -26, -9, 52, 9, 2); hinh(x, '#e8683f', [[-11, -9], [-5, -19], [0, -11], [6, -20], [11, -9]]);
    x.beginPath(); x.roundRect(-22, -48, 44, 33, 5); const g = x.createLinearGradient(-22, 0, 22, 0); g.addColorStop(0, '#e6eaec'); g.addColorStop(1, '#8b969d'); f(x, g);
    hop(x, '#6f7a81', -25, -50, 50, 5, 2); tron(x, '#c98a3a', 0, -50, 20, 4); for (const i of [-10, 0, 9]) tron(x, '#5f9a4a', i, -51, 3, 1.4);
    net(x, 'rgba(255,255,255,.75)', 3, [[-7, -57], [-4, -63], [-8, -70]]); net(x, 'rgba(255,255,255,.75)', 3, [[7, -57], [10, -64], [6, -72]]);
  },
  tu(x) {
    hop(x, '#4b2617', -28, -5, 8, 5); hop(x, '#4b2617', 20, -5, 8, 5); hop(x, '#8a4a28', -31, -88, 62, 84, 3); hop(x, '#6d381d', 14, -88, 17, 84, 3);
    hop(x, '#a55e36', -25, -81, 24, 70, 2); hop(x, '#a55e36', 2, -81, 23, 70, 2); hop(x, '#c4dbe0', -21, -77, 16, 30, 1); hop(x, '#c4dbe0', 6, -77, 15, 30, 1);
    tron(x, '#e6c04a', -4, -40, 2); tron(x, '#e6c04a', 5, -40, 2);
  },
  xe(x) {
    for (const s of [-27, 28]) { tron(x, '#26262c', s, -11, 11); tron(x, '#b9bfc4', s, -11, 5); }
    x.beginPath(); x.moveTo(-34, -21); x.quadraticCurveTo(-14, -33, -6, -21); x.lineTo(8, -14); x.lineTo(15, -42); x.lineTo(23, -42); x.lineTo(27, -17); x.lineTo(14, -9); x.lineTo(-16, -9); x.closePath(); f(x, '#c8302a');
    hop(x, '#2a2024', -31, -35, 29, 7, 3); hop(x, '#2f9c8e', -36, -61, 27, 26, 3); hop(x, '#f7f2e6', -31, -53, 17, 7, 1);
    net(x, '#33333a', 3.5, [[19, -42], [16, -51], [9, -52]]); tron(x, '#fff3b0', 23, -39, 4);
  },
  ghe(x) { for (const s of [-1, 1]) hinh(x, '#1f6fb5', [[s * 9, -25], [s * 14, -25], [s * 17, 0], [s * 12, 0]]); hop(x, '#2b86d1', -15, -30, 30, 7, 2); hop(x, '#1f6fb5', -13, -14, 26, 4); },
  rau(x) { for (let i = -3; i < 4; i++) { net(x, '#3f8a3c', 2.5, [[i * 4, -12], [i * 7, -30 - (i & 1) * 5]]); tron(x, i & 1 ? '#5cad4f' : '#4a9a45', i * 7, -31 - (i & 1) * 5, 5, 3); } hinh(x, '#b5623a', [[-19, -15], [19, -15], [14, 0], [-14, 0]]); hop(x, '#c97a4e', -21, -18, 42, 5, 2); }
};
const LOI = {
  tu: ['Tui chứa ba đời quần áo cũ.', 'Có người trốn trong tui từ 1998.', 'Đẩy nhẹ thôi, già rồi.'], ghe: ['Nói thiệt: ai cũng nặng.', 'Bốn chân mà chưa đi đâu.', 'Đừng dựa ngửa.'],
  pho: ['Hầm mười hai tiếng, giờ mới được nói!', 'Đừng bỏ thêm tương.', 'Nóng! Nóng! Nóng!'], ga: ['Trứng có trước. Tôi hỏi rồi.', 'Đừng nhìn nồi phở kế bên.', 'Mấy giờ rồi? Tôi gáy lộn giờ à?'],
  meo: ['Ta cho phép ngươi nhìn.', 'Phố này của ta.', 'Cá đâu?'], xe: ['Thay nhớt đi anh ơi.', 'Tui thấy anh vượt đèn đỏ rồi nha.', 'Nón bảo hiểm đâu?'], rau: ['Đừng xào tỏi tui.', 'Uống nước chung không?', 'Tui đang quang hợp.']
};
const LOI2 = {
  CAI: ['Tôi mới là bản chính!', 'Không, TÔI bản chính!', 'Bản sao gì mà xấu vậy?', 'Soi gương đi!'], GAY: ['CẢ PHỐ NGHE ĐÂY!', 'TÔI CÓ NÓI TO ĐÂU!', 'HẢ? CÁI GÌ?'], RU: ['Ngày xưa có cái chổi…', '…rồi nó ngủ thiếp đi.', 'Suỵt, khẽ thôi.'],
  NHE: ['Ủa, đất đâu rồi?', 'Ai cột tôi lại với!'], TRON: ['Tránh raaa!', 'Phanh đâu? Phanh đâu?'], UOT: ['Ai cất đồ đi kìa!', 'Ướt hết rồi!'], NGUOC: ['Mưa nhột bụng quá!']
};


/* ---- vẽ sẵn: hình nào cũng được tô khối và viền một lần, rồi dán lại mỗi khung ---- */
let kho = {};
function anh(khoa, w, h, ox, oy, z, ham, tron_ = 0) { // w,h: cỡ khung; ox,oy: gốc toạ độ trong khung; z: độ phóng
  const key = khoa + z.toFixed(2); if (kho[key]) return kho[key];
  const v = 2.2, q = k * z, a = document.createElement('canvas'); a.width = Math.ceil((w + v * 2) * q); a.height = Math.ceil((h + v * 2) * q);
  let x = a.getContext('2d'); x.scale(q, q); x.translate(ox + v, oy + v); ham(x);
  if (tron_) return kho[key] = { b: a, w: w + v * 2, h: h + v * 2, ox: ox + v, oy: oy + v }; // hình trơn, không cần khối và viền
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; // khối sáng tối: nắng từ trên bên phải
  let g = x.createLinearGradient(a.width * .85, 0, a.width * .2, a.height); g.addColorStop(0, 'rgba(255,246,205,.34)'); g.addColorStop(.42, 'rgba(255,246,205,0)'); g.addColorStop(1, 'rgba(58,22,64,.34)'); x.fillStyle = g; x.fillRect(0, 0, a.width, a.height);
  const b = document.createElement('canvas'); b.width = a.width; b.height = a.height; x = b.getContext('2d'); const r = 1.25 * k * Math.min(z, 1.4);
  for (let i = 0; i < 12; i++) x.drawImage(a, Math.cos(i * .5236) * r, Math.sin(i * .5236) * r);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#3b1f24'; x.fillRect(0, 0, b.width, b.height); x.globalCompositeOperation = 'source-over'; x.drawImage(a, 0, 0);
  return kho[key] = { b, w: w + v * 2, h: h + v * 2, ox: ox + v, oy: oy + v };
}
const KHUNG = { ga: [64, 60, 34, 56], meo: [66, 54, 36, 50], pho: [60, 80, 30, 78], tu: [66, 92, 33, 90], xe: [84, 68, 42, 66], ghe: [40, 34, 20, 32], rau: [62, 46, 31, 44] };
const dan1 = (x, s, a, b, z = 1) => x.drawImage(s.b, a - s.ox * z, b - s.oy * z, s.w * z, s.h * z);

/* ---- đồ vật: x = vị trí trong khúc phố (0–1) ---- */
const DO1 = [{ id: 'tu', x: .1, to: 1, bay: 92 }, { id: 'ghe', x: .235, to: 1, bay: 150 }, { id: 'pho', x: .37, to: 2.4, bay: 70 }, { id: 'ga', x: .52, to: 3.3, bay: 118 }, { id: 'meo', x: .665, to: 2.6, bay: 60 }, { id: 'xe', x: .81, to: 1, bay: 104 }, { id: 'rau', x: .935, to: 1.5, bay: 130 }];
const DO2 = [[{ id: 'tu', x: .11, to: 1, bay: 88 }, { id: 'pho', x: .34, to: 2, bay: 64 }, { id: 'ga', x: .58, to: 2.7, bay: 112 }, { id: 'meo', x: .84, to: 2, bay: 58 }], [{ id: 'meo', x: .16, to: 2, bay: 58 }, { id: 'ga', x: .41, to: 2.7, bay: 112 }, { id: 'pho', x: .64, to: 2, bay: 64 }, { id: 'xe', x: .87, to: 1, bay: 96 }]];

/* ---- nền phố ---- */
const BIEN = ['PHỞ', 'TẠP HÓA', 'CẮT TÓC', 'SỬA XE', 'TRÀ ĐÁ', 'MAY ĐO', 'BÁNH MÌ', 'IN ẢNH'];
const MAUNHA = [['#f4b93a', '#c98a18', '#12726c'], ['#ea8d6c', '#b95c43', '#f7ead0'], ['#93cbb9', '#5f9c8a', '#8a4a28'], ['#f7e5b8', '#cfb27a', '#2f6f8f'], ['#f19ba9', '#c56a7b', '#5b3b4a'], ['#86b9da', '#5287ad', '#f7ead0']];
function chau(x, a, b, s, hoa) { hop(x, '#b5623a', a - 5 * s, b - 7 * s, 10 * s, 7 * s, 2); for (let i = -2; i < 3; i++) tron(x, i & 1 ? '#4a9a45' : '#5fae52', a + i * 3 * s, b - (9 + (i & 1) * 3) * s, 3.6 * s, 4 * s); if (hoa) for (let i = -1; i < 2; i++) tron(x, hoa, a + i * 4 * s, b - 13 * s, 1.8 * s); }
function cay(x, a, h, r) { // cây phượng
  net(x, '#6b432c', 9, [[a, NEN], [a + 3, NEN - h * .5], [a - 2, NEN - h]]); net(x, '#6b432c', 5, [[a + 2, NEN - h * .55], [a + r * .5, NEN - h * .95]]); net(x, '#6b432c', 5, [[a + 1, NEN - h * .62], [a - r * .55, NEN - h * .98]]);
  const d = [[-.75, 0, .5], [-.3, -.35, .6], [.3, -.3, .62], [.78, .02, .5], [0, .08, .62]];
  for (const [m, dx, dy] of [['#2f7a4a', 0, 5], ['#46985a', 0, 0]]) for (const q of d) tron(x, m, a + q[0] * r + dx, NEN - h + q[1] * r + dy, q[2] * r, q[2] * r * .72);
  for (let i = 0; i < 34; i++) { const u = i * 2.4, v = Math.sqrt(i / 34); tron(x, i % 4 ? '#e8452f' : '#ff8a4a', a + Math.cos(u) * r * 1.12 * v, NEN - h - r * .12 + Math.sin(u) * r * .55 * v, 3.4 + i % 3); }
  hop(x, '#a8604a', a - 17, NEN - 4, 34, 7, 2);
}
function veNen() {
  const tao = () => { const o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height; const x = o.getContext('2d'); x.scale(k, k); return [o, x]; };
  const [A, x] = tao(), cua = [], den = [];
  for (const [mau, cao, buoc, lui] of [['#bfe0e2', 118, 47, 96], ['#a3ccd2', 74, 61, 84]]) for (let i = 0, a = -20; a < W; i++) { const w = 40 + i * buoc % 46, h = cao + i * 53 % 70; hop(x, mau, a, NEN - h - lui, w, h + lui); if (i % 3 === 1) hop(x, mau, a + w * .4, NEN - h - lui - 16, 3, 18); a += w + 3; }
  const n = Math.max(6, Math.round(W / 128)) & ~1, w = W / n, G = NEN - 18;
  for (let i = 0; i < n; i++) {
    const a = i * w, [m, d, s] = MAUNHA[i % 6], h = [196, 160, 228, 178, 208, 152, 218][i % 7], y = G - h, tiem = i === (n >> 1) - (hai ? 1 : 0);
    let g = x.createLinearGradient(a, y, a, G); g.addColorStop(0, m); g.addColorStop(1, d); x.fillStyle = g; x.fillRect(a, y, w + .5, h);
    g = x.createLinearGradient(a, 0, a + w, 0); g.addColorStop(0, 'rgba(60,24,50,.3)'); g.addColorStop(.16, 'rgba(60,24,50,0)'); g.addColorStop(.9, 'rgba(255,248,214,.2)'); g.addColorStop(1, 'rgba(255,248,214,.05)'); x.fillStyle = g; x.fillRect(a, y, w, h);
    for (let b = 0; b < 7; b++) { x.globalAlpha = .1; hop(x, '#4a2030', a + (b * 37 + i * 19) % (w - 16) + 4, y + 14 + b * 41 % (h - 40), 9 + b % 3 * 6, 3, 1); } x.globalAlpha = 1;
    hop(x, d, a - 1, y - 7, w + 2, 10, 1); hop(x, 'rgba(255,250,225,.5)', a - 1, y - 7, w + 2, 2.5); hop(x, 'rgba(60,24,50,.24)', a, y + 3, w, 6);
    if (i % 3 === 0) { hop(x, '#9fb0b8', a + 16, y - 33, 36, 20, 9); hop(x, '#c9d6db', a + 19, y - 31, 30, 5, 3); net(x, '#5f6b72', 3, [[a + 23, y - 7], [a + 23, y - 14]]); net(x, '#5f6b72', 3, [[a + 45, y - 7], [a + 45, y - 14]]); }
    else if (i % 3 === 1) { for (let b = 0; b < 3; b++) chau(x, a + 18 + b * 22, y - 7, 1.1, ['#f08aa0', '#f6cf58', null][b]); }
    else { net(x, '#5f6b72', 2, [[a + w * .7, y - 7], [a + w * .7, y - 38]]); for (let b = 0; b < 4; b++) net(x, '#5f6b72', 1.6, [[a + w * .7 - 11 + b, y - 36 + b * 5], [a + w * .7 + 11 - b, y - 36 + b * 5]]); }
    const tang = Math.floor((h - 98) / 56);
    for (let t = 0; t < tang; t++) {
      const yy = y + 17 + t * 56, bc = (i + t) % 3;
      for (const q of [.12, .53]) { const u = a + w * q, ww = w * .29; hop(x, 'rgba(60,24,50,.28)', u - 1, yy + 2, ww + 4, 35, 1); hop(x, s, u, yy, ww, 34, 1); hop(x, '#42303c', u + 4, yy + 4, ww - 8, 26); hinh(x, 'rgba(190,226,238,.45)', [[u + 6, yy + 28], [u + ww * .5, yy + 5], [u + ww * .72, yy + 5], [u + ww * .34, yy + 28]]); cua.push([u + 4, yy + 4, ww - 8, 26, (i * 3 + t * 5 + (q > .3)) % 4]); net(x, s, 2, [[u + ww / 2, yy], [u + ww / 2, yy + 34]]); }
      hop(x, 'rgba(60,24,50,.25)', a + 4, yy + 43, w - 12, 6); hop(x, d, a + 3, yy + 38, w - 10, 6); hop(x, 'rgba(255,250,225,.45)', a + 3, yy + 38, w - 10, 1.8);
      for (let b = a + 7; b < a + w - 8; b += 7) hop(x, '#3f3a46', b, yy + 25, 1.5, 14); hop(x, '#3f3a46', a + 4, yy + 24, w - 12, 2.2);
      if (bc === 0) for (let b = 0; b < 3; b++) chau(x, a + 20 + b * (w * .3), yy + 38, .95, ['#f08aa0', null, '#f6cf58'][b]);
      if (bc === 1) { net(x, '#5a4a52', 1.2, [[a + 10, yy + 9], [a + w - 14, yy + 11]]); ['#e8683f', '#fff6e2', '#3f7fc4', '#f2c230'].forEach((mm, b) => { const u = a + 18 + b * (w - 44) / 3.4; hinh(x, mm, [[u - 5, yy + 10], [u + 7, yy + 10], [u + 9, yy + 15], [u + 6, yy + 16], [u + 6, yy + 25], [u - 4, yy + 25], [u - 4, yy + 16], [u - 7, yy + 15]]); }); }
      if (bc === 2) { hop(x, '#e9ecea', a + w * .43, yy + 14, w * .1 + 6, 16, 2); tron(x, '#8b969d', a + w * .43 + 8, yy + 22, 5); }
    }
    if (tiem) {
      hop(x, '#3b1d18', a + 9, G - 64, w - 20, 64); g = x.createLinearGradient(0, G - 64, 0, G); g.addColorStop(0, '#ffcf6b'); g.addColorStop(1, '#a5532c'); x.fillStyle = g; x.fillRect(a + 13, G - 60, w - 28, 60);
      for (const b of [G - 42, G - 22]) hop(x, '#5b2c1a', a + 13, b, w - 28, 3); const mon = ['#d9a45b', '#bfe8ef', '#f08aa0', '#4a86d8', '#c8302a', '#a9b6bd', '#3a3f8f']; mon.forEach((mm, b) => { const u = a + 20 + b % 4 * (w - 44) / 3.3, v = b < 4 ? G - 42 : G - 22; b & 1 ? tron(x, mm, u, v - 6, 5.5) : hop(x, mm, u - 5, v - 11, 10, 11, 2); });
      hop(x, 'rgba(60,24,50,.3)', a + 1, G - 66, w - 4, 6); hop(x, '#a11f1b', a, G - 92, w - 2, 27, 3); hop(x, '#ffd84f', a + 3, G - 89, w - 8, 21, 2); x.fillStyle = '#a11f1b'; x.font = '800 16px "Baloo 2",sans-serif'; x.textAlign = 'center'; x.fillText('CHO MƯỢN', a + w / 2 - 1, G - 72.500, w - 16); den.push([a + w / 2, G - 40, 95]);
    } else {
      hop(x, s, a + 11, G - 56, w - 24, 56, 2); for (let b = 1; b < 7; b++) { hop(x, 'rgba(43,26,20,.2)', a + 11, G - 56 + b * 8, w - 24, 1.4); hop(x, 'rgba(255,255,255,.18)', a + 11, G - 56 + b * 8 + 1.4, w - 24, 1.2); }
      const kk = 6, ww = (w - 4) / kk, mm = ['#d8483a', '#12726c', '#d9971f'][i % 3]; hop(x, 'rgba(60,24,50,.32)', a + 4, G - 58, w - 10, 9);
      for (let b = 0; b < kk; b++) hop(x, b & 1 ? '#fff6e2' : mm, a + b * ww, G - 77, ww + .4, 19, [0, 0, 8, 8]); hop(x, 'rgba(255,250,225,.4)', a, G - 77, w - 4, 3);
      hop(x, mm, a + 8, G - 97, w - 20, 18, 3); x.fillStyle = '#fff6e2'; x.font = '800 13px "Baloo 2",sans-serif'; x.textAlign = 'center'; x.fillText(BIEN[i % 8], a + w / 2 - 2, G - 83.500, w - 28);
    }
  }
  // cây, dây điện, đèn lồng, cột đèn
  for (const q of W > 760 ? [.17, .86] : [.93]) cay(x, W * q, 118, 40);
  for (const q of [0, 8, 15]) { x.beginPath(); x.moveTo(0, 84 + q * .7); x.quadraticCurveTo(W * .25, 118 + q, W * .5, 90 + q * .6); x.quadraticCurveTo(W * .75, 120 + q, W, 88 + q * .7); x.strokeStyle = 'rgba(43,26,40,.6)'; x.lineWidth = 1.4; x.stroke(); }
  x.beginPath(); x.moveTo(0, 196); for (let i = 0; i < n; i += 2) x.quadraticCurveTo((i + 1) * w, 226, (i + 2) * w, 196); x.strokeStyle = 'rgba(43,26,40,.55)'; x.stroke();
  for (let i = 0; i < n * 2; i++) { const u = (i + .5) * w / 2, r = (u % (2 * w)) / (2 * w), v = 196 + 60 * r * (1 - r) + 9; hop(x, '#8f1f1c', u - 3, v - 9, 6, 3); tron(x, i % 3 ? '#e0372c' : '#f2a62e', u, v, 7.5, 8.5); tron(x, 'rgba(255,240,190,.45)', u + 2.5, v - 2, 2.2, 4.5); net(x, '#f2c14a', 1.5, [[u, v + 8], [u, v + 14]]); den.push([u, v, 26]); }
  for (const q of hai ? [.5] : [.3, .72]) { const u = W * q; hop(x, '#4b4e5c', u - 3, 128, 6, NEN - 134, 2); hop(x, '#363945', u - 7, NEN - 16, 14, 14, 2); if (!hai) { net(x, '#4b4e5c', 4, [[u, 131], [u + 22, 124]]); hop(x, '#363945', u + 14, 121, 20, 6, 3); den.push([u + 24, 130, 120]); } }
  // vỉa hè, lòng đường
  let g = x.createLinearGradient(0, G, 0, NEN + 18); g.addColorStop(0, '#b06a55'); g.addColorStop(.3, '#d08d72'); g.addColorStop(1, '#dc9c80'); x.fillStyle = g; x.fillRect(0, G, W, 36);
  for (let b = -W; b < W * 2; b += 26) net(x, 'rgba(120,56,48,.34)', 1.3, [[W / 2 + (b - W / 2) * .93, G], [b, NEN + 18]]); for (const v of [G + 9, G + 20]) hop(x, 'rgba(120,56,48,.34)', 0, v, W, 1.4);
  hop(x, '#f0e6d4', 0, NEN + 18, W, 4); hop(x, '#c3b59f', 0, NEN + 22, W, 5);
  g = x.createLinearGradient(0, NEN + 27, 0, H); g.addColorStop(0, '#514e5e'); g.addColorStop(1, '#716c7b'); x.fillStyle = g; x.fillRect(0, NEN + 27, W, H); hop(x, 'rgba(30,16,40,.25)', 0, NEN + 27, W, 5);
  for (let i = 0; i < W / 5; i++) hop(x, i & 1 ? 'rgba(255,255,255,.07)' : 'rgba(20,10,30,.13)', i * 97.3 % W, NEN + 34 + i * 41 % 66, 3 + i % 3, 1.6);
  for (let b = 20; b < W; b += 90) if (!hai || Math.abs(b + 23 - W / 2) > 62) hinh(x, '#efcf62', [[b, NEN + 72], [b + 46, NEN + 72], [b + 48, NEN + 77], [b - 1, NEN + 77]]);
  if (hai) { // vạch sang đường chia phố làm hai khúc, có biển chỉ hai bên
    for (let i = 0; i < 6; i++) hop(x, '#f7f2e6', W / 2 - 34 - i * 2, NEN + 31 + i * 13, 68 + i * 4, 7, 1);
    for (const [d, s] of [[-1, 'ĐẦU PHỐ'], [1, 'CUỐI PHỐ']]) { const u = W / 2 + d * 38; hinh(x, '#1d5fa8', d < 0 ? [[u + 36, 132], [u - 28, 132], [u - 40, 143], [u - 28, 154], [u + 36, 154]] : [[u - 36, 132], [u + 28, 132], [u + 40, 143], [u + 28, 154], [u - 36, 154]]); x.fillStyle = '#fff'; x.font = '800 13px "Baloo 2",sans-serif'; x.textAlign = 'center'; x.fillText(s, u + d * -1, 147.500); }
  }
  g = x.createLinearGradient(W, 60, W * .55, H); g.addColorStop(0, 'rgba(255,236,170,.26)'); g.addColorStop(1, 'rgba(255,236,170,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, W, H);
  // bản ban đêm: nhuộm xanh tím, rồi thắp đèn
  const [B, y] = tao(); y.setTransform(1, 0, 0, 1, 0, 0); y.drawImage(A, 0, 0); y.globalCompositeOperation = 'source-atop'; y.globalAlpha = .62; y.fillStyle = '#241f5e'; y.fillRect(0, 0, B.width, B.height); y.globalAlpha = 1; y.scale(k, k);
  cua.forEach(q => { if (q[4]) { hop(y, q[4] === 1 ? '#ffb95a' : '#ffdb7d', q[0], q[1], q[2], q[3]); hop(y, 'rgba(120,60,30,.35)', q[0] + q[2] / 2 - 1, q[1], 2, q[3]); } });
  y.globalCompositeOperation = 'lighter'; cua.filter(q => q[4]).map(q => [q[0] + q[2] / 2, q[1] + 13, 30]).concat(den).forEach(([a, b, r]) => { const l = y.createRadialGradient(a, b, 0, a, b, r); l.addColorStop(0, r > 90 ? 'rgba(255,190,90,.55)' : 'rgba(255,150,60,.38)'); l.addColorStop(1, 'rgba(255,150,60,0)'); y.fillStyle = l; y.fillRect(a - r, b - r, r * 2, r * 2); });
  if (!hai) for (const q of [.3, .72]) { const u = W * q + 24; const l = y.createLinearGradient(0, 128, 0, NEN + 30); l.addColorStop(0, 'rgba(255,214,130,.4)'); l.addColorStop(1, 'rgba(255,214,130,.04)'); y.fillStyle = l; y.beginPath(); y.moveTo(u - 8, 127); y.lineTo(u + 8, 127); y.lineTo(u + 74, NEN + 26); y.lineTo(u - 74, NEN + 26); y.fill(); }
  ngay = A; dem = B; ghep = document.createElement('canvas'); ghep.width = cv.width; ghep.height = cv.height; gx = ghep.getContext('2d', { alpha: false }); dauGhep = '';
}

function mat(x, a, b, vui, r) { const key = 'mat' + vui, s = anh(key, 30, 30, 15, 15, r / 11, x => { const R = 11; tron(x, '#fff', 0, 0, R + 2.5); tron(x, vui ? '#239a55' : '#dd3328', 0, 0, R); x.strokeStyle = '#fff'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); vui ? x.arc(0, .3, 5.5, .3, Math.PI - .3) : x.arc(0, 8.2, 5.5, Math.PI + .5, -.5); x.stroke(); tron(x, '#fff', -3.8, -3, 1.6); tron(x, '#fff', 3.8, -3, 1.6); }); dan1(x, s, a, b, r / 11); }
function bong(x, s, a, b, to) {
  const z = (to ? 18 : 14) / Math.max(sc, .5); x.font = `700 ${z}px "Be Vietnam Pro",sans-serif`; x.textAlign = 'center';
  const w = Math.min(x.measureText(s).width + z * 1.2, W - 12), h = z * 1.9; a = Math.max(w / 2 + 5, Math.min(W - w / 2 - 5, a)); b = Math.max(h + 5, b);
  hinh(x, '#3b1f24', [[a - 8, b - 3], [a + 11, b - 3], [a - 3, b + 12]]); hop(x, '#3b1f24', a - w / 2 - 1.5, b - h - 1.5, w + 3, h + 3, h * .45); hinh(x, '#fffdf5', [[a - 6, b - 5], [a + 8, b - 5], [a - 2, b + 9]]); hop(x, '#fffdf5', a - w / 2, b - h, w, h, h * .42); x.fillStyle = MUC; x.fillText(s, a, b - h * .33, w - 8);
}
const tr = (a, b, q) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * q)) + ')', mix = (a, b, q) => a.map((v, i) => v + (b[i] - v) * q);

/* Trời và phố: ghép sẵn thành một ảnh, chỉ ghép lại khi trời đang đổi hoặc mỗi 1/4 giây (cho mây trôi, sao nháy). */
let ghep, gx, dauGhep = '';
function veGhep(Z) {
  const A = P[0], dm = A.DEM, am = A.MUA * .8, dau = Z.map(z => z.p.HAI.toFixed(3)).join() + dm.toFixed(3) + am.toFixed(3) + (coi.matches ? 0 : Math.floor(T * 4)) + hai; if (dau === dauGhep) return; dauGhep = dau;
  const x = gx; x.setTransform(k, 0, 0, k, 0, 0);
  // trời
  for (const z of Z) { const s = dm * (1 - .45 * z.p.HAI), g = x.createLinearGradient(0, 0, 0, NEN - 60); g.addColorStop(0, tr(mix([52, 160, 208], [112, 134, 152], am), [18, 18, 66], s)); g.addColorStop(.6, tr(mix([150, 216, 226], [168, 186, 194], am), [58, 46, 118], s)); g.addColorStop(1, tr(mix([255, 232, 188], [198, 206, 206], am), [138, 84, 140], s)); x.fillStyle = g; x.fillRect(z.x0, 0, z.w + 1, NEN); }
  if (dm > .02) for (let i = 0; i < 80; i++) { const a = i * 137.5 % W, z = hai && a > W / 2 ? P[1] : A; x.globalAlpha = dm * (1 - z.HAI * .85) * (1 - A.MUA * .6) * (.55 + .45 * Math.sin(T * 2 + i * 7)); x.fillStyle = '#fff6cf'; const r = 1.4 + i % 3; x.fillRect(a, i * 61.7 % 150, r, r); } x.globalAlpha = 1;
  const thien = (a, q) => { if (q < .02) return; x.globalAlpha = q; const yy = 50 + dm * 210, ym = 50 + (1 - dm) * 210; if (dm < .98) { tron(x, 'rgba(255,244,190,.25)', a, yy, 52); tron(x, 'rgba(255,240,170,.4)', a, yy, 38); tron(x, '#ffe680', a, yy, 26); } if (dm > .02) { tron(x, 'rgba(255,248,214,.13)', a, ym, 58); tron(x, 'rgba(255,248,214,.2)', a, ym, 42); tron(x, '#fff4cb', a, ym, 28); tron(x, '#e6d6a2', a - 9, ym - 6, 6); tron(x, '#e6d6a2', a + 9, ym + 8, 4); tron(x, '#e6d6a2', a + 6, ym - 13, 3); } x.globalAlpha = 1; };
  const goc = hai ? W / 2 : W * .8; thien(goc, 1); Z.forEach(z => thien(hai ? goc + (z.i ? 1 : -1) * 150 * z.p.HAI : goc - 175 * z.p.HAI, z.p.HAI));
  if (A.MUA < .98) { x.globalAlpha = (1 - A.MUA) * (1 - dm * .7) * .9; for (let i = 0; i < 3; i++) { const a = (i * W / 2.6 + T * 5) % (W + 160) - 80, b = 34 + i * 23; tron(x, '#fff', a, b, 26, 9); tron(x, '#fff', a - 14, b - 5, 13, 9); tron(x, '#fff', a + 8, b - 8, 16, 12); } x.globalAlpha = 1; }
  if (dm < 1 || Z.some(z => z.p.HAI)) x.drawImage(ngay, 0, 0, W, H);
  if (dm > .01) for (const z of Z) { x.globalAlpha = dm * (1 - .5 * z.p.HAI); const u = z.x0 * k, v = z.w * k; x.drawImage(dem, u, 0, v, dem.height, z.x0, 0, z.w, H); } x.globalAlpha = 1;
}
function ve() {
  const x = c, A = P[0]; x.setTransform(k, 0, 0, k, 0, 0); if (nhip) x.translate(...nhip);
  const khu = hai ? [[0, W / 2], [W / 2, W]] : [[0, W]], Z = khu.map((q, i) => ({ x0: q[0], x1: q[1], w: q[1] - q[0], p: P[i], kh: KH[i], i })), dm = A.DEM;
  const trongKhuc = (z, ham) => { if (!hai) return ham(); x.save(); x.beginPath(); x.rect(z.x0, 0, z.w, H); x.clip(); ham(); x.restore(); };
  veGhep(Z); x.drawImage(ghep, 0, 0, W, H);
  if (sangT > 0 && hai) { x.globalAlpha = sangT * .28; x.fillStyle = '#fff3b0'; x.fillRect(sang ? W / 2 : 0, 0, W / 2, H); x.globalAlpha = 1; }
  // chuyện dưới đất, theo từng khúc
  for (const z of Z) { const p = z.p; if (p.RAU + p.TRON + p.SUOI + p.RAM > .01 || p.MUA > .01) trongKhuc(z, () => {
    if (p.RAU > .01) for (let i = 0; i < (hai ? 5 : 8); i++) { const a = z.x0 + z.w * .74 + i * 19, h = (205 + i * 47 % 95) * p.RAU, l = Math.sin(T + i) * 7; x.beginPath(); x.moveTo(a, NEN); x.quadraticCurveTo(a + 8, NEN - h / 2, a + l, NEN - h); x.strokeStyle = '#2f6e36'; x.lineWidth = 9; x.lineCap = 'round'; x.stroke(); x.strokeStyle = '#58a84c'; x.lineWidth = 5; x.stroke(); for (let j = 1; j < 7; j++) { const d = j & 1 ? -1 : 1; x.save(); x.translate(a + l * j / 7, NEN - h * j / 7); x.rotate(d * .7); tron(x, '#2f6e36', d * 16, 1, 20, 8.5); tron(x, j & 1 ? '#6cc25a' : '#55a94d', d * 16, 0, 18, 7); net(x, '#3f8a3c', 1, [[d * 3, 0], [d * 30, 0]]); x.restore(); } }
    if (p.UOTM > .01) { x.globalAlpha = p.UOTM * .5; for (let i = 0; i < z.w / 90; i++) tron(x, dm > .5 ? '#7d8fd0' : '#c4e2ea', z.x0 + 40 + i * 97 % z.w, NEN + 50 + i * 37 % 40, 34 + i % 3 * 9, 5); x.globalAlpha = 1; }
    if (p.TRON > .01) { x.globalAlpha = p.TRON * .72; const g = x.createLinearGradient(0, NEN - 18, 0, NEN + 60); g.addColorStop(0, '#d8f4f6'); g.addColorStop(.5, '#9fd4e2'); g.addColorStop(1, 'rgba(159,212,226,0)'); x.fillStyle = g; x.fillRect(z.x0, NEN - 18, z.w, 78); x.globalAlpha = p.TRON; x.beginPath(); for (let i = 0; i < z.w / 52; i++) { const a = z.x0 + (i * 61 + T * 14) % (z.w + 30) - 15, b = i % 3 * 17; x.moveTo(a, NEN + 10 + b); x.lineTo(a + 13, NEN - 9 + b); } x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); for (let i = 0; i < 9; i++) { const q = (T * .25 + i * .37) % 1; x.globalAlpha = p.TRON * (1 - q); const a = z.x0 + i * 113 % z.w, b = NEN + 8 - q * 70, r = 4 + i % 4; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); tron(x, 'rgba(255,255,255,.8)', a - r * .3, b - r * .3, r * .25); } x.globalAlpha = 1; }
    if (p.SUOI > .01) { x.globalAlpha = .88 * p.SUOI; const song = (d, m, u) => { x.beginPath(); x.moveTo(z.x0, H); for (let a = z.x0; a <= z.x1; a += 12) x.lineTo(a, NEN + d - 14 * p.SUOI + Math.sin(a / 34 - T * u + d) * 4); x.lineTo(z.x1, H); f(x, m); }; song(6, '#8fdcec', 5); song(12, '#3fa2cb', 5); song(52, '#2f86b5', 4); x.globalAlpha = .85 * p.SUOI; x.beginPath(); for (let i = 0; i < z.w / 55; i++) { const a = z.x0 + (i * 83 + T * 170) % (z.w + 60) - 30, b = NEN + 18 + i * 29 % 78; x.moveTo(a, b); x.quadraticCurveTo(a + 12, b - 4, a + 26, b); } x.strokeStyle = '#e3f8fb'; x.lineWidth = 3; x.stroke(); x.globalAlpha = 1; }
    if (p.RAM > .01) { x.globalAlpha = .46 * p.RAM; tron(x, '#1b1034', z.x0 + z.w * .5, NEN + 6, z.w * .44, 62); x.globalAlpha = 1; }
  }); }
  // người
  const dau_ = [];
  for (const z of Z) { const p = z.p, ng = z.kh.dan.filter(d => AI[d]), cach = z.w / (ng.length + (hai ? .35 : 1)); ng.forEach((d, i) => {
    const vui = z.kh.ok[d], be = AI[d].be ? 78 : 112 * (AI[d].thap || 1), a = z.x0 + cach * (i + (hai ? .67 : 1)) + p.TRON * Math.sin(T * 1.1 + i * 2) * 14, s = anh('ng' + d + (vui ? 1 : 0), 78, 156, 39, 150, 1, x => nguoi(x, d, vui, 0)), nh = vui ? Math.abs(Math.sin(T * 5 + i)) * 4 : 0;
    x.save(); x.translate(a, NEN + 14); x.globalAlpha = .26; tron(x, '#2a1030', -5, 1, 19, 5); x.globalAlpha = 1; x.rotate(p.TRON * (1 - p.NHE) * Math.sin(T * 3 + i) * .1); x.translate(0, -nh); dan1(x, s, 0, 0); x.restore(); dau_.push([a, NEN - be - 14 - nh, vui, AI[d].non || AI[d].mu ? 8 : 0]); }); }
  // đồ vật
  const noi = [];
  for (const z of Z) { const p = z.p, ds = hai ? DO2[z.i] : DO1, nho = W < 720 ? .84 : 1; ds.forEach((d, i) => {
    const che = d.id === 'ga' ? p.RAM : 0, s = (1 + (d.to - 1) * p.TO) * nho, day = NEN + 46 + i % 2 * 18; let a = z.x0 + z.w * d.x + p.TRON * (1 - p.SUOI) * (1 - p.NHE * .7) * Math.sin(T * .9 + i * 1.7) * (hai ? 34 : 58);
    if (p.SUOI > .05) { const r = z.w + 140; a = z.x0 + ((a - z.x0 + z.kh.troi) % r + r) % r - 70; }
    a += (z.x0 + z.w * .5 - p.HAI * z.w * .13 - a) * che; let b = day - p.NHE * (d.bay + Math.sin(T * 1.3 + i) * 9) - p.SUOI * 8; b += (236 + Math.sin(T * 1.3) * 8 - b) * che;
    const [w, h, ox, oy] = KHUNG[d.id], zz = d.to > 1 && p.TO > .15 ? d.to * nho : 1, sp = anh(d.id, w, h, ox, oy, zz, VE[d.id]);
    const mot = (dx, q) => { const u = a + dx; if (u < z.x0 - 90 || u > z.x1 + 90) return; x.save(); x.globalAlpha = q * .28 * (1 - p.NHE * .5); tron(x, '#2a1030', u - 4, day + 1, 21 * s * (1 - p.NHE * .3), 5 * Math.min(s, 1.6)); x.globalAlpha = q; x.translate(u, b); x.rotate(p.NHE * Math.sin(T * .8 + i * 2) * .2 + p.SUOI * Math.sin(T * 4 + i) * .08); dan1(x, sp, 0, 0, s); x.restore(); };
    const ve2 = () => { if (p.HAI > .02) mot((che > .5 ? z.w * .27 : 50 * Math.min(s, 1.6)) * p.HAI, p.HAI); mot(0, 1); }; p.SUOI > .05 || p.TO > .1 ? trongKhuc(z, ve2) : ve2();
    noi.push([a, b - h * .86 * s, d.id, z]); if (d.id in z.kh.ok) dau_.push([a, b - h * .86 * s - 10, z.kh.ok[d.id], 0]); }); }
  // mưa: mỗi giọt là một ảnh nhỏ vẽ sẵn
  if (A.MUA > .01) { x.globalAlpha = A.MUA; for (let i = 0; i < 7; i++) { const a = (i * W / 6 + T * 6) % (W + 200) - 100, m = dm > .5 ? ['#6b6f9c', '#565a88'] : ['#eef2f3', '#cdd6da']; for (const [u, v, r] of [[-36, 8, 22], [0, -3, 33], [38, 7, 25]]) { tron(x, m[1], a + u, 14 + v, r); tron(x, m[0], a + u + 3, 9 + v, r * .86); } }
    for (const z of Z) { const up = z.p.NHE > .5 ? -1 : 1, giot = anh('giot' + up, 8, 18, 4, 2, 1, x => net(x, '#e6f8ff', 1.8, [[1.5 * up, 0], [-1.5 * up, 14]]), 1); x.globalAlpha = A.MUA * .8; for (let i = 0; i < z.w / 9; i++) { const q = (i * 91.7 + T * 540 * up) % 420, b = (q + 420) % 420; if (up < 0 || b > 28) dan1(x, giot, z.x0 + i * 53.3 % z.w, b); }
      if (up > 0) { x.beginPath(); for (let i = 0; i < z.w / 34; i++) { const q = (T * 2.4 + i * .37) % 1, a = z.x0 + (i * 71 + Math.floor(T * 2.4 + i * .37) * 37) % z.w, b = NEN + 16 + i * 31 % 80; x.moveTo(a + 2 + q * 8, b); x.ellipse(a, b, 2 + q * 8, 1 + q * 2.6, 0, 0, 6.28); } x.globalAlpha = A.MUA * .55; x.strokeStyle = '#e6f8ff'; x.lineWidth = 1.2; x.stroke(); } } x.globalAlpha = 1; }
  if (dm > .01) for (const z of Z) { x.globalAlpha = dm * .3 * (1 - .75 * z.p.HAI); x.fillStyle = '#1e1a5a'; x.fillRect(z.x0, NEN - 130, z.w, H); } x.globalAlpha = 1;
  for (const b of bui) { x.globalAlpha = Math.max(0, 1 - b.t / b.d) * .9; tron(x, b.m, b.x, b.y, b.r * (.5 + b.t / b.d)); } x.globalAlpha = 1;
  const r = 10 / Math.max(sc, .68); dau_.forEach(q => mat(x, q[0], Math.max(24, q[1] - q[3]) + Math.sin(T * 3) * 2, q[2], r));
  // đồ vật nói
  const nn = Z.filter(z => z.kh.t.NOI && z.p.NOI > .5); if (nn.length) { let yb = 0; const vong = Math.floor(T / 2.6), z = nn[vong % nn.length], t = z.kh.t, cua = noi.filter(q => q[3] === z), sao = t.CAI || t.GAY ? 2 : 1, ho = ['CAI', 'GAY', 'RU'].filter(i => t[i]).concat(['NHE', 'TRON', 'UOT', 'NGUOC'].filter(i => t[i]));
    for (let j = 0; j < sao; j++) { const q = cua[(vong * 3 + j * 2) % cua.length], l = ho.length && (vong + j) % 3 ? LOI2[ho[(vong + j) % ho.length]] : LOI[q[2]]; bong(x, l[(vong + j) % l.length], q[0], yb = Math.max(40 / Math.max(sc, .7), Math.min(q[1] - 8, 230) * (j ? 0 : 1) + (j ? yb + 40 / Math.max(sc, .6) : 0)), t.GAY); } }
}

function chay(ms) {
  requestAnimationFrame(chay); if (!chaydc || !cv.width) return;
  const d = Math.min(.05, (ms - last) / 1000 || 0); if (d < .0145) return; last = ms; let doi = 0; // không vẽ quá 60 khung mỗi giây trên màn 120 Hz
  for (let z = 0; z < (hai ? 2 : 1); z++) { const p = P[z], t = KH[z].t; for (const i in p) { const m = (i === 'UOTM' ? t.UOT : t[i]) ? 1 : 0, v = coi.matches ? m : p[i] + (m - p[i]) * Math.min(1, d * 6), u = Math.abs(v - m) < .004 ? m : v; if (u !== p[i]) doi = 1; p[i] = u; } if (!coi.matches) KH[z].troi += d * 110 * p.SUOI; }
  if (!coi.matches) { T += d; if (sangT > 0) sangT -= d * 2; bui = bui.filter(b => (b.t += d) < b.d); for (const b of bui) { b.x += b.vx * d; b.y += b.vy * d; b.vy += 60 * d; } const g = Math.max(P[0].GAY, hai ? P[1].GAY : 0); nhip = g > .5 && T % 2.6 < .5 ? [Math.sin(T * 70) * 1.6, Math.cos(T * 61) * 1.2] : null; }
  if (!coi.matches || doi || can) { can = 0; ve(); }
}
function co() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); W = Math.max(560, r.width / r.height * H); sc = r.width / W; k = cv.width / W; kho = {}; c.imageSmoothingQuality = 'low'; veNen(); can = 1; }
for (const p of P) p.UOTM = 0;
let choco;
window.CANH = {
  mo(el) { cv = el; c = cv.getContext('2d', { alpha: false }); co(); let w = cv.clientWidth, h = cv.clientHeight; new ResizeObserver(() => { if (cv.clientWidth === w && cv.clientHeight === h) return; w = cv.clientWidth; h = cv.clientHeight; clearTimeout(choco); choco = setTimeout(co, 80); }).observe(cv); document.fonts?.load('800 16px "Baloo 2"', 'ƯỢ').then(co, () => {});
    let thay = true, mo_ = !document.hidden; const x = () => chaydc = thay && mo_; new IntersectionObserver(e => { thay = e[0].isIntersecting; x(); }).observe(cv); document.addEventListener('visibilitychange', () => { mo_ = !document.hidden; x(); }); requestAnimationFrame(chay); },
  chia(v) { if (hai !== v) { hai = v; if (cv) veNen(); } },
  dat(ds) { ds.forEach((q, i) => Object.assign(KH[i], q)); can = 1; },
  xong() { P.forEach((p, z) => { for (const i in p) p[i] = (i === 'UOTM' ? KH[z].t.UOT : KH[z].t[i]) ? 1 : 0; }); can = 1; },
  no(z, mau) { if (coi.matches) return; const khu = !hai || z === 3 ? [0, W] : z === 1 ? [0, W / 2] : [W / 2, W]; if (hai && z < 3) { sang = z - 1; sangT = 1; } for (let i = 0; i < 26; i++) bui.push({ x: khu[0] + (khu[1] - khu[0]) * (i + .5) / 26, y: NEN - 20 - Math.random() * 70, vx: (Math.random() - .5) * 70, vy: -30 - Math.random() * 60, r: 5 + Math.random() * 7, m: i % 3 ? '#fffbe8' : mau, t: 0, d: .5 + Math.random() * .4 }); },
  do(n = 200) { const t = performance.now(); for (let i = 0; i < n; i++) { T += .016; ve(); } c.getImageData(0, 0, 1, 1); return (performance.now() - t) / n; },
  chandung(el, id, vui) { const d = 2, s = 60; el.width = el.height = s * d; const x = el.getContext('2d'); x.scale(d, d); const g = x.createLinearGradient(0, 0, 0, s); g.addColorStop(0, vui ? '#d5f0cf' : '#ffdcb8'); g.addColorStop(1, vui ? '#8ccb9c' : '#eda27c'); x.fillStyle = g; x.fillRect(0, 0, s, s); x.save(); if (!AI[id]) { x.translate(id === 'ga' ? 12 : 9, 88); x.scale(1.55, 1.55); VE[id](x); } else { const a = AI[id]; x.translate(30, 0); hop(x, a.ao, -21, 48, 42, 30, 11); hop(x, 'rgba(43,16,40,.16)', 6, 48, 15, 30, [0, 11, 0, 0]); if (a.tapde) hop(x, a.tapde, -11, 51, 22, 20); hop(x, DA2, -5, 42, 10, 10); if (a.no) hinh(x, a.no, [[-4, 51], [4, 51], [2, 62], [-2, 62]]); x.translate(0, a.non ? 33 : 29); dau(x, a, a.non ? 16 : 18, vui); } x.restore(); }
};
}
