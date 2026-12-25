// Tiến độ của người chơi. Máy không cho lưu thì chỉ nhớ trong lần mở này. (Studio Xanh - giao diện giữ)
import { doc, ghi } from '../core/caidat.js';
import { BENH_NHAN, KET } from '../sim/bosses/index.js';
import { TOA } from '../sim/perks.js';
import { BAI } from '../sim/remedies.js';

const MOI = () => ({
  ca: 0,               // đã chữa xong mấy ca chính (0..6)
  ket: false,          // đã xem màn kết: mở Ca trực đêm
  sao: {}, diem: {},   // {b1: 4, ...} thành tích cao nhất từng ca
  toa: [],             // toa thuốc đang mang (id)
  bai: ['giachoi'],    // bài thuốc đã được tặng
  dung: 'giachoi',     // bài đang mang theo
  hoc: {},             // những việc đã biết làm (để thôi gợi ý)
  xemMo: false,        // đã xem 20 giây mở đầu
});
/** Quà của từng ca: chữa xong ca thứ k thì được tặng bài này. */
export const BAI_TANG = ['caodan', 'kimcham', 'daugio', 'danong', null, null];

// Đọc lại từ máy: từng trường một, trường nào hỏng thì lấy giá trị lúc mới, không để một chỗ hỏng làm kẹt cả game.
const vat = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}), so = (v, a, b) => (Number.isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : null);
const bang = (v, a, b) => Object.fromEntries([...BENH_NHAN, KET].map(q => [q.id, so(vat(v)[q.id], a, b)]).filter(q => q[1] !== null && q[1] >= a && vat(v)[q[0]] >= a)), ds = (v, co) => [...new Set(Array.isArray(v) ? v : [])].filter(co);
const DOC = {
  ca: v => so(v, 0, BENH_NHAN.length) ?? 0, ket: v => v === true, xemMo: v => v === true, sao: v => bang(v, 1, 5), diem: v => bang(v, 0, 100), hoc: v => Object.fromEntries(Object.keys(vat(v)).filter(k => v[k]).map(k => [k, 1])),
  toa: v => ds(v, id => TOA.some(t => t.id === id)), bai: v => [...new Set(['giachoi', ...ds(v, id => BAI[id])])], dung: v => v,
};

export class Luu {
  constructor() { const c = vat(doc('tiendo', null)), d = this.d = MOI(); for (const k in d) if (k in c) d[k] = DOC[k](c[k]); if (!d.bai.includes(d.dung)) d.dung = 'giachoi'; }
  ghi() { ghi('tiendo', this.d); }
  xoa() { Object.assign(this.d, MOI()); this.ghi(); }
  get daChoi() { return this.d.ca > 0 || this.d.xemMo; }
  /** Quà khách tặng mà chưa nhận xong (tải lại trang, đóng máy giữa chừng thì vẫn còn đó): {bai: bài thuốc nào | null, toa: còn mấy lượt chọn toa}. Hết nợ thì null. */
  get no() { const d = this.d, bai = BAI_TANG.slice(0, d.ca).find(b => b && !d.bai.includes(b)) || null, toa = Math.max(0, Math.min(d.ca, TOA.length) - d.toa.length); return bai || toa ? { bai, toa } : null; }
  /** Đã biết làm việc này chưa. */
  biet(viec) { if (this.d.hoc[viec]) return; this.d.hoc[viec] = 1; this.ghi(); }
}
