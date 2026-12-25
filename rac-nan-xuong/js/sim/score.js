// Chấm điểm một ca chữa: trả về số sao và từng dòng cho phiếu kết quả. (Studio Đỏ - combat giữ file này)
// Nguyên tắc: chấm TAY NGHỀ, không chấm máy. Chuỗi dài so với chuỗi dài nhất mà bộ xương đó cho phép; thời gian so với giờ chuẩn của ca đó.
// Độ khó không trừ điểm. Thua rồi chơi lại vẫn lên được 4 sao; 5 sao phải chữa một mạch.
import { clamp, sat, inv } from '../core/math.js';

/** Giờ chuẩn (giây chơi thật, không tính lúc RẮC và chuyển pha) của một người chơi khá. */
export const GIO = { b1: 130, b2: 175, b3: 185, b4: 200, b5: 215, b6: 250, b7: 90 };
export const HANG = ['Tạm', 'Được', 'Đã', 'Quá đã', 'Phê'];
const MOC = [0, 32, 52, 73, 91];                               // tổng điểm từ ngần này trở lên thì được 1, 2, 3, 4, 5 sao

/** @returns {{sao:1|2|3|4|5, tong:number, da:number, xepHang:string, dong:{ten:string, giaTri:string, diem:number, max:number}[]}} */
export function ketQua(w) {
  const s = w.stats, gio = GIO[w.boss.def.id] || 180, can = Math.max(2, s.can), free = s.chains.slice(0, w.mode === 'win' ? -1 : undefined);
  const tb = free.length ? free.reduce((a, b) => a + b, 0) / free.length : 0, ket = w.boss.def.id === 'b7';
  const dong = [
    { ten: 'Chuỗi RẮC dài nhất', giaTri: `${s.free || s.best} khớp`, max: 30, k: ket ? 1 : inv(1, Math.min(can, 8), s.free) },
    { ten: 'Trung bình một cú RẮC', giaTri: `${tb.toFixed(1).replace('.', ',')} khớp`, max: 15, k: ket ? 1 : inv(1, Math.min(can, 8) * 0.6, tb) },
    { ten: 'Thời gian', giaTri: `${Math.floor(s.time / 60)}:${String(Math.floor(s.time % 60)).padStart(2, '0')}`, max: 20, k: 1 - inv(gio * 0.8, gio * 1.9, s.time) },
    { ten: 'Tim đã mất', giaTri: s.hurt ? `${s.hurt}` : 'không mất tim nào', max: 25, k: sat(1 - s.hurt / 7) },
    { ten: 'Cục Đau đã vỡ', giaTri: `${s.pop} con${s.combo >= 3 ? `, một lèo ${s.combo}` : ''}`, max: 10, k: s.spawn ? sat(0.6 * s.pop / (s.spawn * 0.85) + 0.4 * inv(1, 6, s.combo)) : 1 },
  ].map(({ k, ...d }) => ({ ...d, diem: Math.round(d.max * k) }));
  dong.push(s.deaths ? { ten: 'Chữa lại', giaTri: `${s.deaths} lần`, diem: -Math.min(20, 8 * s.deaths), max: 0 } : { ten: 'Chữa một mạch', giaTri: 'không ngã lần nào', diem: 5, max: 5 });
  const tong = clamp(dong.reduce((a, d) => a + d.diem, 0), 0, 100); let sao = MOC.filter(m => tong >= m).length; if (s.deaths) sao = Math.min(4, sao);
  return { sao, tong, da: Math.round(w.da), xepHang: HANG[sao - 1], dong };
}
