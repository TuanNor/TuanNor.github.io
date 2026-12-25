// Sân mặc định. Họa sĩ làm js/view/arenas/b*.js theo cùng dạng: export default { mood, build({THREE,grp,arena,stage,boss}) -> {update(dt,w), on(e,w)} }
import { THREE, toon, mesh, roundBox } from '../toon.js';
export default {
  mood: { bg: 0x2b4a56, fog: [45, 95] },
  build({ grp, arena }) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), toon({ color: 0x4f7f86, rim: 0 })); f.receiveShadow = true; grp.add(f); const p = mesh(roundBox(arena.hw * 2 + 1.5, 1, arena.hd * 2 + 1.5, 0.4), { color: 0x7fb3b0, rim: 0 }, 0.1); p.position.y = -0.5; p.receiveShadow = true; grp.add(p); f.position.y = -1; return {};
  },
};
