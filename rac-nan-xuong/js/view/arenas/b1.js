// Sân của Anh Tám: mặt bàn làm việc khổng lồ lúc 2 giờ sáng. Người chơi đứng trên tấm lót chuột. (Studio Đỏ - họa sĩ giữ)
// Ý: cả một thế giới to đùng, sáng xanh lạnh, chỉ để làm việc; thứ ấm duy nhất là tin nhắn chưa đọc của mẹ trên điện thoại.
import { THREE, toon, flat, canvasTex } from '../toon.js';
import { khoiTinh, danNhan, hoaTroi, hop, cau, nhong, tru, vanh, ong, dung } from '../roi.js';
import { damp, lerp, TAU } from '../../core/math.js';

const DEM = { bg: 0x17152e, fog: [44, 92], sun: { color: 0xe4e9ff, k: 2.15, pos: [-7, 20, 10] }, hemi: { sky: 0xc3caff, ground: 0x5d4f86, k: 1.6 } };
const TAT = { bg: 0x100f22, fog: [38, 84], sun: { color: 0xc9c4ff, k: 1.55, pos: [-7, 20, 10] }, hemi: { sky: 0x9a9ce0, ground: 0x4a3f70, k: 1.35 } };
const SANG = { bg: 0xf0b9a0, fog: [48, 110], sun: { color: 0xffe6c8, k: 2.6, pos: [12, 14, 8] }, hemi: { sky: 0xffe9de, ground: 0xa58bb0, k: 1.7 } };
const chuNhat = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const giay = (mau, dong, co = 34) => (g, w, h) => { g.fillStyle = mau; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(40,20,60,.13)'; g.fillRect(0, 0, w, h * 0.16); g.fillStyle = '#3a2f55'; g.font = `500 ${co}px "Mali", sans-serif`; g.textAlign = 'center'; dong.forEach((d, i) => g.fillText(d, w / 2, h * 0.3 + (i + 0.55) * co * 1.12)); };

const THAM = () => canvasTex(1024, 740, (g, W, H) => {
  const n = g.createLinearGradient(0, 0, 0, H); n.addColorStop(0, '#454894'); n.addColorStop(0.55, '#373a7c'); n.addColorStop(1, '#2d2f66'); g.fillStyle = n; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(160,170,255,.5)'; g.lineWidth = 3; g.setLineDash([16, 11]); g.strokeRect(16, 16, W - 32, H - 32); g.setLineDash([]);
  for (const [x, y, r] of [[845, 170, 46], [872, 196, 45], [150, 590, 44]]) { g.strokeStyle = 'rgba(38,26,60,.30)'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, r, 0.4, TAU + 0.05); g.stroke(); }
  g.fillStyle = 'rgba(205,212,255,.2)'; g.font = '700 30px "Baloo 2", sans-serif'; g.textAlign = 'right'; g.fillText('TĂNG CA LÀ NIỀM VUI', W - 44, H - 44);
});
const VUNG = () => canvasTex(512, 370, (g, W, H) => { // vùng sáng do màn hình hắt xuống
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'blur(18px)'; const n = g.createLinearGradient(0, 0, 0, H * 0.8); n.addColorStop(0, '#7387d8'); n.addColorStop(1, '#000'); g.fillStyle = n; g.beginPath(); g.moveTo(W * 0.2, -30); g.lineTo(W * 0.8, -30); g.lineTo(W * 0.94, H * 0.78); g.lineTo(W * 0.06, H * 0.78); g.fill();
});
const MAN = () => canvasTex(1024, 512, (g, W, H) => {
  g.fillStyle = '#dfe9ff'; g.fillRect(0, 0, W, H); g.fillStyle = '#5b7bdc'; g.fillRect(0, 0, W, 54); g.fillStyle = '#fff'; g.font = '700 32px "Baloo 2", sans-serif'; g.fillText('bao_cao_final_v7_THAT_LAN_CUOI.xlsx', 24, 38); g.strokeStyle = '#b4c4ee'; g.lineWidth = 3; for (let x = 0; x < W; x += 128) { g.beginPath(); g.moveTo(x, 54); g.lineTo(x, H); g.stroke(); } for (let y = 54; y < H; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.fillStyle = '#8ba3e6'; for (let i = 0; i < 46; i++) g.fillRect(12 + (i * 5 % 8) * 128, 70 + ((i * 3) % 9) * 46, 40 + (i * 37) % 62, 14); g.fillStyle = '#2b2350'; chuNhat(g, W / 2 - 250, 170, 500, 190, 22); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 74px "Baloo 2", sans-serif'; g.fillText('CÒN 5 TIẾNG', W / 2, 268); g.font = '500 36px "Baloo 2", sans-serif'; g.fillText('hạn nộp 07:00 sáng nay', W / 2, 322);
});

export default {
  mood: DEM,
  build({ grp, stage, boss, fx }) {
    dung.fx = fx;
    const go = new THREE.Mesh(new THREE.PlaneGeometry(170, 130).rotateX(-Math.PI / 2), toon({ color: 0x3a2a40, rim: 0 })); go.position.y = -0.75; go.receiveShadow = true; grp.add(go);
    const tham = new THREE.Mesh(new THREE.PlaneGeometry(35.4, 25.4).rotateX(-Math.PI / 2), toon({ map: THAM(), rim: 0 })); tham.receiveShadow = true; tham.position.y = 0.005; grp.add(tham);
    const vung = new THREE.Mesh(new THREE.PlaneGeometry(35.4, 25.4).rotateX(-Math.PI / 2), flat({ map: VUNG(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); vung.position.y = 0.02; vung.renderOrder = 1; grp.add(vung);
    const K = [{ geo: hop(36, 0.72, 26, 0.3, 2), mau: 0x2a2c66, y: -0.37 }], NH = [];                         // khối tĩnh, nhãn
    // bàn phím như bậc thềm, dựa mép trên
    const them = (o) => K.push(o), HANG = [[['Ctrl', 1.35], ['Fn', 1], ['Alt', 1.25], ['', 4.7], ['Alt', 1.25], ['◄', 1], ['▼', 1], ['►', 1]], [['Shift', 1.75], ...'DEADLINE'.split('').map(c => [c, 1]), ['Enter', 2.3]], [['Caps', 1.5], ...'TĂNGCANỮA'.split('').map(c => [c, 1]), ['Xóa', 1.6]]];
    them({ geo: hop(35.5, 1.1, 9.4, 0.4, 2), mau: 0x4a467a, x: 0, y: -0.35, z: -18.2 }); HANG.forEach((h, r) => { const tong = h.reduce((a, q) => a + q[1], 0) * 2.65; let x = -tong / 2; for (const [c, w] of h) { const cx = x + w * 1.325, y = 0.5 + r * 0.8, z = -14.95 - r * 2.8, dac = c.length > 1 || !c; them({ geo: hop(w * 2.65 - 0.24, 1.3, 2.45, 0.24, 1), mau: c === 'Enter' ? 0x5f9dff : dac ? 0x9d9ad8 : 0xdcd9f2, x: cx, y, z }); if (c) NH.push({ pw: dac ? 150 : 76, ph: 76, kt: [dac ? 2.6 : 1.5, 1.4], x: cx, y: y + 0.67, z: z - 0.1, ve: (g, W, H) => { g.fillStyle = c === 'Enter' ? '#fff' : '#3a3568'; g.font = `700 ${dac ? 46 : 66}px "Baloo 2", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, W / 2, H / 2 + 4); } }); x += w * 2.65; } });
    // màn hình: chân đế, khung; ảnh màn hình là lưới riêng để tắt được
    them({ geo: hop(9, 0.5, 5, 0.2, 1), mau: 0x2e2a4d, y: -0.5, z: -25.5 }); them({ geo: hop(2.4, 6, 1, 0.2, 1), mau: 0x3b3663, y: 2.4, z: -27 }); them({ geo: hop(32, 17, 1, 0.5, 2), mau: 0x211d3a, y: 12.5, z: -26.6 });
    const man = new THREE.Mesh(new THREE.PlaneGeometry(30.4, 15.2), flat({ map: MAN() })); man.position.set(0, 12.6, -26.05); grp.add(man);
    // ly cà phê khói bên phải
    const lx = 21.6, lz = -5; them({ geo: tru(2.55, 2.2, 4.8, 26), mau: 0xf1efff, x: lx, y: 1.65, z: lz }); them({ geo: vanh(1.35, 0.34, 22, 8), mau: 0xf1efff, x: lx + 2.9, y: 1.9, z: lz }); them({ geo: tru(2.3, 2.3, 0.1, 26), mau: 0x4a2a1c, x: lx, y: 4.02, z: lz, vien: false }); them({ geo: vanh(2.42, 0.16, 30, 6).rotateX(Math.PI / 2), mau: 0xffffff, x: lx, y: 4.06, z: lz, vien: false });
    NH.push({ pw: 330, ph: 150, geo: new THREE.CylinderGeometry(2.5, 2.36, 2.1, 18, 1, true, -0.95, 1.9), x: lx, y: 1.75, z: lz, ve: (g, W) => { g.fillStyle = '#4b57b8'; g.textAlign = 'center'; g.font = '700 50px "Baloo 2", sans-serif'; g.fillText('NHÂN VIÊN', W / 2, 62); g.fillText('CỦA ĐÊM', W / 2, 118); } });
    // điện thoại đang sạc, tin nhắn của mẹ; dây sạc chạy dọc mép trái
    them({ geo: hop(4.3, 0.5, 8, 0.24, 2), mau: 0x2b2748, x: -21.4, y: -0.4, z: 3.4, ry: 0.12 }); them({ geo: ong([[-21.9, -0.3, 7.6], [-22.4, -0.3, 11], [-25.5, -0.3, 12], [-26, -0.3, 4], [-23.8, -0.3, -4], [-27, -0.3, -12], [-24, -0.3, -20]], 0.2, 0.2, 60, 6), mau: 0xe6e3f7 }); them({ geo: hop(0.8, 0.44, 1.2, 0.1, 1), mau: 0xffffff, x: -21.85, y: -0.3, z: 7.7, ry: 0.12 });
    const dt = danNhan(grp, [{ pw: 256, ph: 480, kt: [3.8, 7.2], x: -21.4, y: -0.13, z: 3.4, ry: 0.12, ve: (g, W, H) => { const n = g.createLinearGradient(0, 0, 0, H); n.addColorStop(0, '#ffb27d'); n.addColorStop(1, '#d977b8'); g.fillStyle = n; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 74px "Baloo 2", sans-serif'; g.fillText('02:13', W / 2, 108); g.font = '500 22px "Baloo 2", sans-serif'; g.fillText('pin 3%', W / 2, 140); g.fillStyle = 'rgba(255,255,255,.95)'; chuNhat(g, 16, 190, W - 32, 128, 22); g.fill(); g.fillStyle = '#5a2b52'; g.textAlign = 'left'; g.font = '700 32px "Baloo 2", sans-serif'; g.fillText('Mẹ', 36, 234); g.font = '500 28px "Baloo 2", sans-serif'; g.fillText('Ăn cơm chưa con?', 36, 274); g.fillStyle = '#a06a96'; g.font = '500 21px "Baloo 2", sans-serif'; g.fillText('18:40 · chưa đọc', 36, 303); } }], { co: 256, sang: true });
    // chồng hồ sơ, bút, giấy vò, xương rồng
    for (let i = 0; i < 9; i++) them({ geo: hop(6 - (i % 3) * 0.4, 0.62, 4.6 - (i % 2) * 0.4, 0.08, 1), mau: [0x7d6bd6, 0xf0ecff, 0x4f9be0, 0xf0ecff, 0xc48fc9][i % 5], x: -23 + Math.sin(i * 4) * 0.3, y: -0.4 + i * 0.62, z: -9.5 + Math.cos(i * 3) * 0.25, ry: Math.sin(i * 2.3) * 0.16 });
    them({ geo: nhong(0.42, 8.4, 12), mau: 0x3f6fe8, x: 5, y: -0.25, z: 14.8, ry: 0.06 }); them({ geo: nhong(0.3, 1.1, 10), mau: 0xe6e3f7, x: 9.9, y: -0.25, z: 14.5, ry: 0.06 }); them({ geo: hop(2.4, 0.12, 0.3, 0.05, 1), mau: 0xe6e3f7, x: 1.8, y: 0.2, z: 14.95, ry: 0.06 });
    for (const [x, z, r] of [[-9.6, 14.6, 1.05], [-7.2, 15.8, 0.8], [15.2, 15.2, 0.9]]) { const g = new THREE.IcosahedronGeometry(r, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), k = 1 + 0.16 * Math.sin(a * 5.1 + b * 7.3 + c * 3.7); P.setXYZ(i, a * k, b * k * 0.85, c * k); } g.computeVertexNormals(); them({ geo: g, mau: 0xf3f0ff, x, y: r * 0.5 - 0.5, z }); }
    them({ geo: tru(1.7, 1.3, 2.2, 18), mau: 0xc98a6a, x: 21.8, y: 0.3, z: 8 }); them({ geo: cau(1.35, 1.7, 1.35, 16, 12), mau: 0x5d9a6b, x: 21.8, y: 2.5, z: 8 }); them({ geo: cau(0.55, 0.75, 0.55, 12, 9), mau: 0x5d9a6b, x: 23.1, y: 3, z: 8.2, rz: -0.6 }); them({ geo: cau(0.42, 0.3, 0.42, 10, 7), mau: 0xff9fd0, x: 21.8, y: 4.2, z: 8 });
    // giấy ghi chú dán ở góc tấm lót
    for (const [x, z, a, mau, d] of [[-14.9, -10.3, 0.1, '#ffc7e6', ['gọi lại', 'cho khách']], [-12.1, -10.7, -0.08, '#b9dcff', ['sửa', 'lần 12']], [15.1, -10.2, -0.12, '#b9dcff', ['họp lúc', '7 giờ sáng']], [-15.1, 10.2, -0.1, '#ffc7e6', ['nhớ', 'ăn tối (!)']]]) NH.push({ pw: 160, ph: 160, kt: [2.5, 2.5], x, y: 0.03, z, ry: a, ve: giay(mau, d) });
    khoiTinh(grp, K, { vien: 0.12, rim: 0x232038 }); danNhan(grp, NH);
    // khói cà phê: vài cụm tròn mờ bay lên
    const khoi = new THREE.InstancedMesh(cau(1, 1, 1, 10, 7), flat({ color: 0xdfe3ff, transparent: true, opacity: 0.3, depthWrite: false }), 9), M = new THREE.Matrix4(); khoi.frustumCulled = false; grp.add(khoi);
    let t = 0, tat = 0, sang = 0;
    return {
      update(h, w) {
        t += h; tat = damp(tat, boss.d.tat || boss.phase >= 3 ? 1 : 0, 1.6, h); sang = damp(sang, w.mode === 'win' ? 1 : 0, 0.9, h); if (tat > 0.005 || sang > 0.005) hoaTroi(stage, sang > 0.005 ? { ...TAT } : DEM, sang > 0.005 ? SANG : TAT, sang > 0.005 ? sang : tat);
        const nhay = (0.9 + 0.05 * Math.sin(t * 1.7) + (Math.sin(t * 7.3) > 0.985 ? -0.25 : 0)) * (1 - tat); vung.material.color.setScalar(nhay * 0.5); man.material.color.setScalar(lerp(0.05, 1, nhay)); dt.material.color.setScalar(1);
        for (let i = 0; i < 9; i++) { const u = (t * 0.16 + i / 9) % 1, s = 0.35 + u * 1.5; M.makeScale(s, s * 0.8, s).setPosition(lx + Math.sin(t * 0.8 + i * 2.1) * (0.3 + u * 1.2), 4.3 + u * 6, lz + Math.cos(t * 0.6 + i) * 0.5 * u); if (u > 0.9) M.scale(new THREE.Vector3(1, 1, 1).multiplyScalar((1 - u) * 10)); khoi.setMatrixAt(i, M); } khoi.instanceMatrix.needsUpdate = true;
      },
    };
  },
};
