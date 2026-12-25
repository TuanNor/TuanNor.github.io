// Bảng ngoại hình và sân, tải theo từng ca. File xuất null thì ca đó dùng hình mặc định. (Studio Xanh - kỹ sư giữ)
//
// Mạng rớt giữa chừng: thử lại ba lần (cách 1, 2, 4 giây; có mạng lại thì thử ngay), vẫn hỏng thì báo lỗi ra ngoài chứ không cho vào trận với cục xám.
// Trình duyệt nhớ mãi lần import() hỏng, kể cả của file phụ nằm bên trong, nên phải tải thử cho đủ mọi file cần dùng rồi mới import(); lỡ hỏng thì lần sau thêm ?v= để nó coi là file khác.
export const LOOKS = {}, ARENAS = {};
const MOT_FILE = typeof __MOT_FILE__ !== 'undefined';              // bản gộp một file: mọi thứ nằm sẵn bên trong, không có gì để rớt
const CHO = [1000, 2000, 4000], hong = new Set(), con = new Map(); let so = 0;
const coSan = new Set(performance.getEntriesByType('resource').map(e => e.name));              // file trang đã tải xong cùng main.js: chắc chắn có rồi, khỏi tải thử

const nghi = ms => new Promise(r => { const xong = () => { clearTimeout(t); removeEventListener('online', xong); r(); }, t = setTimeout(xong, ms); addEventListener('online', xong); });
/** Tải một file, trả về địa chỉ những file nó gọi tới. Nhớ kết quả; hỏng thì quên để lần sau tải lại. */
function doc(u) {
  let p = con.get(u); if (p) return p; con.set(u, p = fetch(u).then(async r => { if (!r.ok) throw new Error(`${r.status} ${u}`); return [...(await r.text()).matchAll(/\b(?:from|import)\s*\(?\s*['"](\.{1,2}\/[^'"]+\.js)['"]/g)].map(m => new URL(m[1], u).href); })); p.catch(() => con.delete(u)); return p;
}
/** Tải thử một file cùng mọi file nó cần (lần import() ngay sau đó lấy lại từ bộ nhớ đệm của trình duyệt). */
async function taiThu(u, qua = new Set()) { if (qua.has(u) || coSan.has(u)) return; qua.add(u); await Promise.all((await doc(u)).map(c => taiThu(c, qua))); }
async function nap(bang, id, duong, lay, khiRot) {
  const u = new URL(duong, import.meta.url).href;
  for (let lan = 0; !bang[id]; lan++) {
    let du = MOT_FILE; try { if (!du) { await taiThu(u); du = true; } const m = MOT_FILE || !hong.has(u) ? await lay() : await import(`${u}?v=${++so}`); if (m.default) bang[id] = m.default; return; } catch (e) {
      if (du && !(e instanceof TypeError && /module|import/i.test(e.message))) { console.error('Hình của', id, 'có lỗi, tạm dùng hình mặc định:', e); return; }        // file về đủ mà vẫn lỗi: lỗi trong mã, tải lại cũng vậy
      if (du) hong.add(u); if (lan >= CHO.length) throw new Error('Mạng rớt, chưa tải được hình của ' + id); khiRot?.(lan + 1); await nghi(CHO[lan]);
    }
  }
}
/** khiRot(lần) được gọi mỗi khi phải thử lại. Hỏng hẳn thì văng lỗi; gọi lại lần nữa là thử từ đầu. */
export async function napHinh(ids, khiRot) {
  const R = await Promise.allSettled(ids.flatMap(id => [nap(LOOKS, id, `./${id}.js`, () => import(`./${id}.js`), khiRot), nap(ARENAS, id, `../arenas/${id}.js`, () => import(`../arenas/${id}.js`), khiRot)])); const loi = R.find(r => r.status === 'rejected'); if (loi) throw loi.reason;
}
