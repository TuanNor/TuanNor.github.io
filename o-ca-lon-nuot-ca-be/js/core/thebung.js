// CHẾ ĐỘ THẾ BỤNG: mỗi thế là một màn không đuôi, không lượt kéo, đúng một lần ợ.
// Dữ liệu các thế nằm ở data/thebung.js; mốc sao và lời giải trong đó do máy giải tìm (tests/thebung_may.mjs).
import { THE } from '../data/thebung.js';
import { taoMan, taoCon, o } from './luat.js';

export const soThe = () => THE.length;
export const tinThe = i => THE[i];                                   // {ten, con, luat, vc, moc, giai, goi, ngo}

// 'ech' = một con · 'lon*' = con đã chín · ['ech','kien','kien'] = con đã ngậm sẵn những con đứng sau
function dungCon(ghi, m) {
  const [ten, ...trong] = Array.isArray(ghi) ? ghi : [ghi];
  const chin = ten.endsWith('*'), n = taoCon(chin ? ten.slice(0, -1) : ten, null, m);
  if (chin) { n.chin = 1; n.hoi *= 3; }
  n.kids = trong.map(k => dungCon(k, m));
  return n;
}

export function moThe(i) {
  const t = THE[i];
  const { m } = taoMan({ lop: 0, the: {}, bb: t.bb || [], mo: [], seed: i + 1, kichBan: [], dich: t.moc[0],
    vc: { id: t.vc || 'caco', cho: t.con.length, luot: 0, luat: t.luat || {} } });
  m.cu = 0; m.soThe = i; m.moc = t.moc.slice();                      // giao diện đọc m.moc để kẻ ba vạch sao trên thanh sức ợ
  m.cho = t.con.map(g => dungCon(g, m));
  const sk = m.cho.map((con, cho) => ({ t: 'roi', nguon: 'tep', o: cho, con: JSON.parse(JSON.stringify(con)) }));
  sk.push({ t: 'duoi', ds: [] });
  return { m, sk };
}

export function chamThe(i, diem) {
  const [a, b, c] = THE[i].moc;
  return diem >= c ? 3 : diem >= b ? 2 : diem >= a ? 1 : 0;
}

// Ợ trong Thế Bụng: ợ xong là hết thế, Tép không rơi lại để ợ thêm phát nữa.
export function oThe(m) {
  const r = o(m); if (!r.ok) return r;
  if (m.xong !== 'thoat') { m.xong = 'thua'; r.sk = r.sk.filter(s => s.t !== 'roi' && s.t !== 'thua'); r.sk.push({ t: 'thua' }); }
  return { ...r, sao: chamThe(m.soThe, m.diem) };
}
