import b1 from './b1.js';
import b2 from './b2.js';
import b3 from './b3.js';
import b4 from './b4.js';
import b5 from './b5.js';
import b6 from './b6.js';
import b7 from './b7.js';
export const BENH_NHAN = [b1, b2, b3, b4, b5, b6];      // sáu ca chính
export const KET = b7;                                 // màn kết, không tính vào sáu ca
export const boss = id => (id === 'b7' ? b7 : BENH_NHAN.find(b => b.id === id));
