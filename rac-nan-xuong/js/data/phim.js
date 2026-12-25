// Sơ đồ bộ xương trên tấm phim X-quang, xếp sẵn cho từng ca. (Studio Xanh - giao diện giữ)
// Khung vẽ rộng 100, cao 24. Đầu ở bên trái. k[id] = [x, y, r]. Chỗ nào không khai thì suy ra từ chuỗi.
//   chi : xương phụ chỉ để ra dáng con vật (không bắn được): [từ khớp, [x,y], [x,y]...], số cuối là độ to
//   bong: bóng mô mềm vẽ mờ phía sau (ngoài thân): [x, y, rx, ry]
//   so  : kiểu hộp sọ

/** Rải đều n điểm dọc một đường cong cho trước (theo độ dài thật, để khớp nào cũng cách nhau bằng nhau). */
function rai(f, n) {
  const P = []; let L = 0, o = f(0); const M = 400, D = [0]; P.push(o);
  for (let i = 1; i <= M; i++) { const p = f(i / M); L += Math.hypot(p[0] - o[0], p[1] - o[1]); D.push(L); P.push(p); o = p; }
  const out = []; let j = 0;
  for (let k = 0; k < n; k++) { const t = (k / (n - 1)) * L; while (j < M && D[j + 1] < t) j++; const u = D[j + 1] > D[j] ? (t - D[j]) / (D[j + 1] - D[j]) : 0, a = P[j], b = P[Math.min(M, j + 1)]; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
  return out;
}
const day = (ids, f, r) => Object.fromEntries(rai(f, ids.length).map((p, i) => [ids[i], [p[0], p[1], typeof r === 'function' ? r(i, ids.length) : r]]));
const so = (c, n) => Array.from({ length: n }, (_, i) => c + (i + 1));

const B2 = ['dau', ...so('d', 14), 'duoi'], B5 = ['dau', ...so('t', 16), 'chot'], B6 = ['dau', ...so('g', 18), 'duoi'], B7 = ['dau', ...so('l', 12), 'hong'];
const k2 = day(B2, t => [5 + t * 90, 12 + Math.sin(t * 8.4 + 0.4) * 3.4], (i, n) => (i === 0 ? 4.1 : i === n - 1 ? 2 : 3.1));

export const SO_DO = {
  b1: {
    so: 'thanlan',
    k: { dau: [8.5, 10.6, 5.6], co1: [18.6, 9.4, 3.5], co2: [27, 10.4, 3.9], vai: [36.8, 12, 4.7], lung: [47.8, 12.6, 5], hong: [58.8, 11.9, 4.7], duoi1: [68.8, 10.9, 3.8], duoi2: [77.4, 11.8, 3.2], duoi3: [84.8, 13.8, 2.2], duoi4: [91.6, 16.4, 1.5] },
    chi: [['vai', [33, 4.6], [25.4, 2.2], 0.9], ['vai', [33.6, 19.4], [26, 21.8], 0.9], ['hong', [63, 4.4], [70.6, 2.2], 1], ['hong', [63.4, 19.2], [71, 21.8], 1]],
  },
  b2: { so: 'ret', k: k2, chi: B2.slice(1, -1).flatMap((id, i) => { const [x, y] = k2[id]; return [[id, [x - 0.9, y - 5.4], [x - 2.2, y - 7.6], 0.45], [id, [x + 0.9, y + 5.4], [x - 0.5, y + 7.6], 0.45]]; }) },
  b3: {
    so: 'bocap',
    k: { dau: [27, 12, 4], nguc: [36.4, 12, 5.1], lung1: [47, 12, 5.2], lung2: [57, 12, 4.8], hong: [66.2, 11.6, 4.2], duoi1: [74.6, 13.4, 3.6], duoi2: [82.2, 16, 3.3], duoi3: [89.4, 13.6, 3.1], kim: [91.6, 6.6, 2.4], khuyuT: [22.6, 4.6, 3.3], cangT: [10.4, 4.6, 4.6], khuyuP: [22.6, 19.4, 3.3], cangP: [10.4, 19.4, 4.6] },
    chi: [['lung1', [44, 4.6], [40.4, 1.8], 0.6], ['lung1', [50.6, 4.4], [49, 1.4], 0.6], ['lung2', [57.6, 4.6], [58, 1.4], 0.6], ['lung1', [44, 19.4], [40.4, 22.2], 0.6], ['lung1', [50.6, 19.6], [49, 22.6], 0.6], ['lung2', [57.6, 19.4], [58, 22.6], 0.6]],
  },
  b4: {
    so: 'da',
    k: { dau: [22, 12, 4.2], co: [32, 12, 3.7], nguc: [43, 12, 5.3], that: [54.6, 12, 4.6], hong: [66, 12, 4.7], vaiT: [36.4, 4.9, 3.5], khuyuT: [25, 3.6, 3.3], banT: [12.6, 3.8, 3.8], vaiP: [36.4, 19.1, 3.5], khuyuP: [25, 20.4, 3.3], banP: [12.6, 20.2, 3.8], goiT: [77.6, 5.6, 3.4], chanT: [90, 4, 3.4], goiP: [77.6, 18.4, 3.4], chanP: [90, 20, 3.4] },
  },
  b5: { so: 'ran', k: day(B5, t => [7 + t * 87, 12 - Math.sin(t * 15.7) * (6.4 - t * 0.6)], (i, n) => (i === 0 ? 4.4 : i === n - 1 ? 1.6 : 3.5 - Math.abs(i - 6) * 0.06)), suon: 0.95 },
  b6: { so: 'rua', k: day(B6, t => [5 + t * 90, 12 + Math.sin(t * 9.42 - 0.2) * 5.6 * Math.min(1, Math.min(t, 1 - t) * 7)], (i, n) => (i === 0 ? 4 : i === n - 1 ? 1.7 : 2.85)), bong: [[50, 12, 43, 11.4]], chi: [['g3', [16.6, 2.4], [11, 0.6], 1.3], ['g3', [16.6, 21.6], [11, 23.4], 1.3], ['g16', [84, 2.6], [90, 0.8], 1.3], ['g16', [84, 21.4], [90, 23.2], 1.3]] },
  b7: {
    so: 'nguoi',
    k: day(B7, t => [6.4 + t * 81, 12 + Math.sin(t * 3.4) * 0.8], (i, n) => (i === 0 ? 5 : i === n - 1 ? 5 : 3 + 0.5 * Math.sin((i / n) * 3.1))),
    chi: [['l2', [20, 3.4], [33, 1.9], [45, 3.2], 1], ['l2', [20, 20.6], [33, 22.1], [45, 20.8], 1], ['hong', [92.6, 7.2], [101, 6.6], 1.4], ['hong', [92.6, 16.8], [101, 17.4], 1.4]], suonTu: ['l2', 'l8'],
  },
};

/** Sơ đồ của một ca. Ca chưa khai (hoặc trùm đổi tên khớp) thì xếp tạm thành một hàng ngang để phim không bao giờ trống. */
export function soDo(def) {
  const S = SO_DO[def.id], ids = def.nodes.map(n => n.id);
  if (S && ids.every(id => S.k[id])) return S;
  const du = day(ids, t => [6 + t * 88, 12 + Math.sin(t * 9) * 3], Math.min(4, 40 / ids.length));
  return { ...(S || { so: 'thanlan' }), k: { ...du, ...(S ? Object.fromEntries(Object.entries(S.k).filter(([id]) => ids.includes(id))) : {}) } };
}
