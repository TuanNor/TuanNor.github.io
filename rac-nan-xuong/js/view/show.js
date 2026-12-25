// Gom mọi phần hình của một ca chữa: tạo, cập nhật, chuyển sự kiện, dọn sạch. (Studio Xanh - kỹ sư giữ)
import { THREE } from './toon.js';
import { CreatureView } from './creature.js';
import { HazardView } from './hazardView.js';
import { MinionView } from './minionView.js';
import { PlayerView } from './playerView.js';
import { Cinema } from './cinema.js';
import { LOOKS, ARENAS } from './creatures/index.js';
import macdinh from './arenas/macdinh.js';
export class Show {
  constructor(stage, fx, w, { canh = null } = {}) {
    this.st = stage; this.fx = fx; this.w = w; const co = new Set(stage.scene.children), id = w.boss.def.id, A = ARENAS[id] || macdinh; this.ag = new THREE.Group(); stage.scene.add(this.ag); stage.setMood({ sun: {}, hemi: {}, ...A.mood }); this.arena = A.build({ THREE, grp: this.ag, arena: w.arena, stage, boss: w.boss, world: w, fx }) || {};
    this.cv = new CreatureView(stage, w.boss, LOOKS[id], fx); this.hv = new HazardView(stage, fx); this.mv = new MinionView(stage, fx); this.pv = new PlayerView(stage, fx); this.ci = new Cinema(stage, fx, this.cv); this.hv.look = { ...(LOOKS[id]?.don || {}) }; stage.vaoCa(w, canh);
    this.rieng = stage.scene.children.filter(o => !co.has(o));               // mọi thứ ca này đã đặt vào cảnh, để lúc hết ca dọn không sót
  }
  on(e) { const w = this.w; this.cv.on(e, w); this.hv.on(e, w); this.mv.on(e, w); this.pv.on(e, w); this.ci.on(e, w); this.arena.on?.(e, w); }
  update(dt, khoa = -1) { const w = this.w; this.cv.khoa = khoa; this.ci.update(dt, w); this.cv.update(dt); this.hv.update(dt, w); this.mv.update(dt, w); this.pv.update(dt, w); this.arena.update?.(dt, w); this.fx.update(dt); this.st.update(dt, w); }
  dispose() {
    this.st.cine = null; this.st.nen = null; for (const p of [this.ci, this.cv, this.hv, this.mv, this.pv, this.arena]) p?.dispose?.();
    for (const o of this.rieng) { this.st.scene.remove(o); don(o); } this.fx.clear();
  }
}
/** Trả bộ nhớ GPU của một cụm vật thể: hình khối, ảnh, bảng vị trí. Cố ý KHÔNG hủy vật liệu: vật liệu tự được JS thu hồi, còn shader đã biên dịch thì giữ lại
 *  để ca sau vào là chạy ngay, khỏi khựng (cả game chỉ có chừng 50 shader nên không phình). */
function don(goc) {
  goc.traverse(o => {
    o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose();
    for (const m of [].concat(o.material || [])) { for (const k in m) if (m[k]?.isTexture && k !== 'gradientMap') m[k].dispose(); for (const k in m.uniforms) if (m.uniforms[k].value?.isTexture) m.uniforms[k].value.dispose(); }
  });
}
