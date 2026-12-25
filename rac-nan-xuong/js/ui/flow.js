// Luồng màn hình: tựa → mở đầu → phòng chờ → phiếu khám → vào ca → phiếu đánh giá → quà → … → màn kết → danh sách → ca trực đêm.
// Mỗi màn là một hàm trong js/ui/man/, trả về { el, vao?(), ra?(), phim?(e) }. (Studio Xanh - giao diện giữ)
import { BENH_NHAN, KET, boss } from '../sim/bosses/index.js';
import * as TOA from '../sim/perks.js';
import { h } from './dom.js';
import { Luu } from './luu.js';
import { CHU, NGUOI_PHU } from '../data/chu.js';
import tua from './man/tua.js';
import modau from './man/modau.js';
import phongcho from './man/phongcho.js';
import phieu from './man/phieu.js';
import ketqua from './man/ketqua.js';
import qua from './man/qua.js';
import thua from './man/thua.js';
import ket from './man/ket.js';
import danhsach from './man/danhsach.js';
import trucdem from './man/trucdem.js';
import tamdung from './man/tamdung.js';
import caidat from './man/caidat.js';

const MAN = { tua, modau, phongcho, phieu, ketqua, qua, thua, ket, danhsach, trucdem, tamdung, caidat };
/** Màn nào mở loại nhạc nền nào. */
const NHAC = { tua: 'tua', modau: 'modau', phongcho: 'phongcho', phieu: 'phongcho', ketqua: 'ketqua', qua: 'ketqua', thua: 'thua', ket: 'ket', danhsach: 'danhsach', trucdem: 'phongcho' };

export class Luong {
  constructor(app) {
    this.app = app; this.luu = new Luu(); this.goc = h('div#man'); document.body.append(this.goc); this.man = null; this.ten = ''; this.lop = []; this.ca = null; this.thuaLien = 0; this.luot = 0; this.imT = 0; this.xuong = new Set();
    app.onEvent = (e, w) => this.nghe(e, w); app.input.onPause = () => this.dungCa(); app.hud.khiDung = () => this.dungCa(); app.hud.nho = this.luu.d.hoc; app.hud.khiBiet = () => this.luu.ghi();
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.dungCa(); }); addEventListener('blur', () => { if (!app.input.touch) this.dungCa(); });
    this.goc.addEventListener('click', e => this.locTayCam(e), true); addEventListener('keydown', e => this.locPhim(e), true); addEventListener('keyup', e => { if (BAM[e.code] && !this.dangChoi && !this.xuong.delete(e.code)) e.preventDefault(); }, true);
    addEventListener('keydown', e => { if (e.repeat) return; const m = this.lop.at(-1) || this.man; if (e.code === 'Escape' || (e.code === 'KeyP' && this.ten === 'choi')) { if (this.lop.length) this.dongLop(); else if (this.ten === 'choi') this.dungCa(); else m?.lui?.(); e.preventDefault(); } else if (!m?.phim?.(e) && MUI[e.code] && m) this.dichNut(m.el, MUI[e.code], e); });
  }
  /** Vừa đổi màn mà tay còn đập Space, Enter của trận đánh thì chưa nhận: im nửa giây, còn đập nữa thì im tiếp; phím giữ lì thì bỏ qua. */
  locPhim(e) {
    if (!BAM[e.code] || this.dangChoi) return; const n = performance.now(); if (!e.repeat && n >= this.imT) return void this.xuong.add(e.code);
    if (!e.repeat) this.imT = Math.max(this.imT, n + 300); this.xuong.delete(e.code); e.preventDefault(); e.stopImmediatePropagation();
  }
  /** Tay cầm bấm nút bằng click() chứ không qua phím, nên phải chặn riêng, cùng một luật với locPhim. */
  locTayCam(e) { const n = performance.now(); if (e.isTrusted || !this.app.input.pad || n >= this.imT) return; this.imT = Math.max(this.imT, n + 300); e.preventDefault(); e.stopImmediatePropagation(); }
  /** Phím mũi tên đi qua lại giữa các nút trong màn. */
  dichNut(el, d, e) { const o = document.activeElement; if (o?.type === 'range') return; const ds = [...el.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input')].filter(b => b.offsetParent), i = ds.indexOf(o); if (!ds.length) return; ds[i < 0 ? 0 : (i + d + ds.length) % ds.length].focus(); e.preventDefault(); }
  get tenCa() { return this.ca?.id; }
  get dangChoi() { return this.ten === 'choi' && !this.lop.length; }
  tieng(ten, k) { this.app.audio.ui?.(ten, k); }

  // ------------------------------------------------------------ ĐỔI MÀN
  /** Sang màn khác. 'choi' là trận đấu: không có tấm nào che. */
  toi(ten, du = {}) {
    this.luot++; this.imT = performance.now() + 500; this.goc.classList.remove('dangnap'); for (const l of this.lop.splice(0)) l.el.remove(); const cu = this.man; if (cu) { cu.ra?.(); cu.el.classList.add('ra'); cu.el.inert = true; setTimeout(() => cu.el.remove(), 260); }
    this.man = null; this.ten = ten; this.app.input.on = ten === 'choi'; this.app.audio.scene?.(NHAC[ten] ?? null); this.khoaDuoi(); if (ten === 'choi') return null;
    const m = this.man = MAN[ten](this, du); m.el.classList.add('man', 'vao'); this.goc.append(m.el); this.khoaDuoi(); m.vao?.(); this.nhin(m.el); return m;
  }
  /** Chỉ lớp trên cùng nhận phím, tay cầm, ngón tay. Màn nằm dưới và giao diện trong trận thì khóa hẳn (inert): Tab, chữ thập, Enter không lọt xuống nút phía sau. */
  khoaDuoi() { const tren = this.lop.at(-1) || this.man; for (const m of [this.man, ...this.lop]) if (m) m.el.inert = m !== tren; this.app.hud.el.inert = !!tren; }
  /** Mở thêm một lớp (tạm dừng, cài đặt) đè lên màn đang có. */
  mo(ten, du = {}) { if (this.ten === 'choi') this.imT = performance.now() + 500; const m = MAN[ten](this, du); m.el.classList.add('man', 'lop', 'vao'); this.lop.push(m); this.goc.append(m.el); this.app.input.on = false; this.khoaDuoi(); m.vao?.(); this.nhin(m.el); return m; }
  dongLop() { const m = this.lop.pop(); if (!m) return; this.tieng('dong'); m.ra?.(); m.el.classList.add('ra'); m.el.inert = true; setTimeout(() => m.el.remove(), 200); this.khoaDuoi(); if (this.dangChoi) { this.app.paused = false; this.app.input.on = true; } else this.nhin((this.lop.at(-1) || this.man)?.el); }
  /** Đưa con trỏ bàn phím vào nút chính để Enter là đi tiếp. */
  nhin(el) { if (!this.app.input.touch) el?.querySelector('[data-chinh]')?.focus({ preventScroll: true }); }

  // ------------------------------------------------------------ VÀO CA
  /** Mở một ca. o: {diff, truc: đang ở ca trực đêm, them: toa của luật vui, nut: nút vừa bấm (mạng chậm thì hiện tiến độ ngay trên nút)}.
   *  Đang chờ tải mà người chơi đổi ý sang màn khác thì thôi. */
  async vaoCa(id, o = {}) {
    const luot = this.luot, n = o.nut, chu = n?.textContent, cho = setTimeout(() => { if (this.luot !== luot) return; if (!n) return this.goc.classList.add('dangnap'); n.classList.add('nap'); n.textContent = CHU.napCa; }, 160);
    const duoc = await this.app.preload(id, k => n?.style.setProperty('--k', Math.round(k * 100) + '%')).then(() => true, () => false); clearTimeout(cho); if (this.luot !== luot) return;
    this.goc.classList.remove('dangnap'); if (n) { n.classList.remove('nap'); n.textContent = duoc ? chu : CHU.rotMang; } if (!duoc) return;          // mạng rớt: ở lại màn cũ, bấm lại là tải lại
    this.ca = { id, truc: !!o.truc, them: o.them || [], diff: o.diff || this.app.caiDat.doKho, phu: false }; this.thuaLien = 0; this.toi('choi'); this.app.start(id, { diff: this.ca.diff, remedy: id === 'b7' ? null : this.luu.d.dung, perks: this.toaDangDung() });
  }
  toaDangDung() { const c = this.ca; return c?.id === 'b7' ? [] : [...this.luu.d.toa, ...(c?.them || []), ...(c?.phu ? [NGUOI_PHU] : [])]; }
  /** Chơi lại ngay đúng pha đang chơi, theo độ khó đang chọn. nga: vừa thua thật (tính một lần ngã); tự bấm làm lại thì không tính. */
  choiLai({ phu = false, nga = true } = {}) {
    const a = this.app, c = this.ca, s = a.w?.stats, p = a.w?.boss.phase; if (phu) c.phu = true; this.toi('choi');
    a.start(c.id, { ...a.o, seed: undefined, diff: c.diff, phase: p, deaths: (s?.deaths || 0) + (nga ? 1 : 0), truoc: s, perks: this.toaDangDung() }); if (nga || p > 1) a.w.skipScene?.();
  }
  lamLaiPha() { this.app.paused = false; this.choiLai({ nga: false }); }
  /** Đổi độ khó: ăn ngay từ lần chơi lại kế tiếp. Ca trực đêm có độ khó riêng nên chỉ đổi của đêm đó, trừ khi đổi trong Cài đặt (chung = true). */
  doiKho(v, chung = !this.ca?.truc) { if (chung) this.app.caiDat.doKho = v; if (this.ca) this.ca.diff = v; if (this.demCu) this.demCu.diff = v; }
  veCho() { this.app.paused = false; this.app.end(); this.ca = null; if (this.luu.d.ket && this.trucDem) this.toi('trucdem'); else this.vePhongCho(); }
  /** Về phòng chờ. Còn quà khách tặng chưa nhận (lỡ tải lại trang) thì ghé quầy thuốc trước. */
  vePhongCho() { this.toi(this.luu.no ? 'qua' : 'phongcho'); }
  dungCa() { const w = this.app.w; if (!this.dangChoi || !w || w.mode === 'win' || w.mode === 'lose') return; this.app.paused = true; this.mo('tamdung'); }

  // ------------------------------------------------------------ KẾT QUẢ
  nghe(e, w) {
    if (e.type === 'lose') { this.thuaLien++; this.app.hud.hen(1.15, () => this.toi('thua', { w, lien: this.thuaLien })); }
    else if (e.type === 'win') { const id = this.ca?.id || w.boss.def.id; this.app.hud.hen(id === 'b7' ? 3.6 : 4.5, () => (id === 'b7' ? this.toi('ket') : this.xongCa(id, w))); }
  }
  xongCa(id, w) {
    const L = this.luu.d, i = BENH_NHAN.findIndex(b => b.id === id), kq = this.cham?.(w) || TAM_CHAM(w), diem = kq.tong ?? kq.da, kiLuc = diem > (L.diem[id] || 0) && !!L.diem[id], moi = !this.ca?.truc && i === L.ca;
    L.sao[id] = Math.max(L.sao[id] || 0, kq.sao); L.diem[id] = Math.max(L.diem[id] || 0, diem); if (moi) L.ca = i + 1; this.luu.ghi(); this.toi('ketqua', { id, w, kq, kiLuc });
  }
  /** Ba toa để chọn (chưa có trong túi). */
  bocToa(n = 3) { const co = this.luu.d.toa, ds = TOA.TOA.filter(t => !co.includes(t.id)); if (TOA.boc) return TOA.boc({ next: Math.random, int: (a, b) => a + ((Math.random() * (b - a + 1)) | 0), pick: a => a[(Math.random() * a.length) | 0], chance: p => Math.random() < p, range: (a, b) => a + Math.random() * (b - a), shuffle: tron }, co, n); return tron(ds).slice(0, n); }
}
/** Phím bấm nút, và phím mũi tên đi tới lui giữa các nút. */
const BAM = { Space: 1, Enter: 1, NumpadEnter: 1 }, MUI = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Chấm điểm tạm khi chưa có js/sim/score.js. */
const TAM_CHAM = w => { const s = w.stats, sao = Math.max(1, Math.min(5, 5 - Math.floor(s.hurt / 3))); return { sao, tong: sao * 20, da: w.da, xepHang: 'Được', dong: [{ ten: 'Chuỗi dài nhất', giaTri: s.best + ' khớp', diem: s.best * 50 }, { ten: 'Thời gian', giaTri: Math.round(s.time) + ' giây', diem: 0 }, { ten: 'Mất tim', giaTri: String(s.hurt), diem: 0 }] }; };

/** main.js gọi vào đây khi đã tải xong. ?man=ten để mở thẳng một màn (dùng lúc kiểm tra). */
export async function batDau(app) {
  const f = new Luong(app); window.RAC.flow = f; f.cham = (await import('../sim/score.js').catch(() => null))?.ketQua; window.NAP?.xong();
  const q = new URLSearchParams(location.search).get('man'); f.toi(MAN[q] && !['ketqua', 'thua', 'qua', 'tamdung', 'phieu'].includes(q) ? q : 'tua'); return f;
}
export { BENH_NHAN, KET, boss };
