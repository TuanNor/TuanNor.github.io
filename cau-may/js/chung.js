// Vài thứ dùng chung: véc tơ, hệ toạ độ mặt trời, bảng màu ánh sáng.
import * as T from '../lib/three.module.min.js';
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), A = 0.42, EL0 = 0.05, LEN = 17;
export const C = { vang: V(1, 0.66, 0.26), nga: V(1, 0.93, 0.78), son: V(1, 0.25, 0.14), xanh: V(0.55, 0.85, 1), hong: V(1, 0.55, 0.62) };
export const LUA = ['', 'Một ngọn lửa', 'Hai ngọn lửa', 'Ba ngọn lửa'], R = Math.random, rs = () => Math.random() - 0.5;
