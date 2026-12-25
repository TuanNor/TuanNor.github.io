// Khởi động, vòng lặp, chuyển ca. (Studio Xanh - kỹ sư giữ). Luồng màn hình (menu, phòng khám, kết quả) nằm ở js/ui/flow.js.
//
// Những gì giao diện dùng: app.start / choiLai / end / pause / nen / preload / caiDat / onEvent / bgRender (chi tiết ở docs/xanh-kysu.md).
import { World } from './sim/world.js';
import { Bot } from './sim/bot.js';
import { ST } from './sim/spine.js';
import { BENH_NHAN, KET, boss } from './sim/bosses/index.js';
import { Stage } from './view/stage.js';
import { Fx } from './view/fx.js';
import { Show } from './view/show.js';
import { napHinh } from './view/creatures/index.js';
import { Input } from './core/input.js';
import { AudioEngine } from './core/audio.js';
import { moCaiDat } from './core/caidat.js';
import { RungTay } from './core/rung.js';
import { Hud } from './ui/hud.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test');
export class App {
  constructor() {
    this.canvas = document.getElementById('cv'); this.stage = new Stage(this.canvas, { test: TEST }); this.fx = new Fx(this.stage); this.input = new Input(this.canvas, this.stage); this.audio = new AudioEngine(); this.rung = new RungTay(); this.hud = new Hud(this);
    this.w = null; this.show = null; this.bot = null; this.canh = null; this.bgRender = false; this.onEvent = null; this._dung = false; this.o = null; this.id = null; this.daNap = {};
    this.caiDat = moCaiDat(() => this.apCaiDat()); this.apCaiDat();
    addEventListener('resize', () => { this.stage.resize(); this.veLai = true; }); addEventListener('pointerdown', () => this.audio.unlock(), { capture: true }); addEventListener('keydown', () => this.audio.unlock(), { capture: true });
  }
  /** Đưa cài đặt vào các bộ phận. Chạy lúc mở game và mỗi khi giao diện gán app.caiDat.xxx = ... */
  apCaiDat() {
    const c = this.caiDat; this.input.autoFire = c.tuBan; this.input.taiTrai = c.taiTrai; this.rung.bat = c.rung; window.__rung = c.rungHinh; this.audio.volume?.({ nhac: c.nhac, tieng: c.tieng }); this.stage.datNet?.(c.net);
  }
  /** Bắt đầu một ca. o: {phase, seed, diff, perks, remedy, deaths}. Thiếu diff thì lấy độ khó trong cài đặt. */
  start(id, o = {}) {
    this.end(); const def = boss(id); this.id = id; this.o = o; this._dung = false;
    this.w = new World({ def, diff: this.caiDat.doKho, remedy: 'giachoi', perks: [], ...o, seed: o.seed ?? (Math.random() * 1e9) | 0, phase: o.phase || def.startPhase || 1 });
    this.show = new Show(this.stage, this.fx, this.w); this.hud.start(this.w); this.audio.start(this.w); return this.w;
  }
  /** Thua thì chơi lại đúng pha đang chơi, đầy tim. Thời gian, tim đã mất… của lần trước được cộng dồn để chấm sao cho đúng. */
  choiLai() { const w = this.w; return this.start(this.id, { ...this.o, seed: undefined, phase: w?.boss.phase, deaths: (w?.stats.deaths || 0) + 1, truoc: w?.stats }); }
  end() { if (this.show) { this.show.dispose(); this.show = null; if (!this.canh) { this.hud.stop(); this.audio.stop(); } } this.w = this.canh = null; }
  get paused() { return this._dung; }
  set paused(v) { v = !!v; if (v === this._dung) return; this._dung = v; this.veLai = true; this.input.buong(); this.audio.pause?.(v); }
  pause(v = true) { this.paused = v; }
  /** Cảnh nền cho menu, không giao diện, không tiếng. o: {kieu: 'tho' quái đứng thở | 'danh' bot tự chơi, khoi: đã khỏi hết, gan, lechX, lechY, goc} */
  nen(id, o = {}) {
    this.end(); const def = boss(id), tho = o.kieu !== 'danh', w = this.w = new World({ def, diff: 'vua', remedy: 'giachoi', perks: [], seed: o.seed ?? 5, phase: o.phase || def.startPhase || 1 }); this.id = id; this.canh = { kieu: 'tho', ...o }; this._dung = false;
    if (tho) w.scene.dur = Infinity; else { w.player.hpMax = w.player.hp = 99; this.bot2 = new Bot('gioi'); } if (o.khoi) { for (const n of w.boss.sk.treat) { n.st = ST.CURED; n.armor = 0; } w.boss.mood = 'hien'; }
    this.show = new Show(this.stage, this.fx, w, { canh: this.canh }); return w;
  }
  /** Tải trước hình, sân, tiếng của một ca. onTienDo(0..1, đã phải thử lại mấy lần). Gọi lại lần nữa thì xong ngay. Mạng rớt quá ba lần thì văng lỗi, và lần gọi sau thử lại từ đầu. */
  preload(id, onTienDo = () => {}) {
    const viec = this.daNap[id] ||= { k: [0, 0], rot: 0, nghe: new Set(), xong: null }; viec.nghe.add(onTienDo); const bao = (i, k) => { viec.k[i] = k; for (const f of viec.nghe) f((viec.k[0] + viec.k[1]) / 2, viec.rot); };
    viec.xong ||= Promise.all([napHinh([id], n => { viec.rot = n; bao(0, 0); }).then(() => bao(0, 1)), Promise.resolve(this.audio.preload?.(id, k => bao(1, k))).catch(() => {}).then(() => bao(1, 1))]).then(() => { viec.nghe.clear(); }, e => { delete this.daNap[id]; viec.nghe.clear(); throw e; });
    return viec.xong.then(() => onTienDo(1, 0));
  }
  /** Một khung: luật -> sự kiện -> hình. */
  tick(dt, inp) {
    if (!this.input.on) this.input.menuTayCam(); const w = this.w; if (!w) return;
    if (!this._dung) {
      if (this.canh) return this.tickNen(dt, w);
      w.step(dt, inp || (this.bot ? this.bot.think(w, dt) : this.input.read(w.player, dt))); const ev = w.events; w.events = [];
      for (const e of ev) { this.show.on(e); this.hud.on(e, w); this.audio.on(e, w); this.rung.on(e, this.input.pad); this.onEvent?.(e, w); if (this.w !== w) return; }
      this.show.update(dt, this.input.khoa); this.audio.update(dt, w);
    }
    this.hud.update(dt, w);
  }
  tickNen(dt, w) {
    w.step(dt, this.canh.kieu === 'danh' ? this.bot2.think(w, dt) : DUNG_YEN); const ev = w.events; w.events = []; for (const e of ev) this.show.on(e); this.show.update(dt);
    if (w.mode === 'win' && (this.canh.t = (this.canh.t || 0) + dt) > 4) this.nen(this.id, { ...this.canh, t: 0, seed: (w.o.seed + 1) % 99 });
  }
  loop() {
    let last = performance.now();
    const f = now => {
      requestAnimationFrame(f); const ms = now - last; last = now; if (document.hidden || ms <= 0) return;
      this.tick(Math.min(ms, 100) / 1000); if ((this.w && (!this._dung || this.veLai)) || this.bgRender) { this.veLai = false; this.stage.render(); } if (!this._dung) this.stage.autoQuality(ms);
    }; requestAnimationFrame(f);
  }
}
const DUNG_YEN = { mx: 0, mz: 0, ax: 0, az: -1, auto: true, fire: false, rac: false, dash: false, remedy: false };

/** Máy tắt hoặc không có WebGL thì three.js văng lỗi ngay lúc dựng: nói thật với người chơi (màn chờ ở index.html lo câu chữ) thay vì đứng chờ mãi. */
function moApp() { try { return new App(); } catch (e) { console.warn('Không mở được hình 3D:', e.message); window.NAP?.hong?.('khong3d'); return null; } }
const app = moApp(); if (app) window.RAC = { app, World, Bot, BENH_NHAN,
  /** Cho máy kiểm tra: chạy s giây với bot (hoặc hàm input), không vẽ. */
  run(s, who = 'vua') { const b = typeof who === 'string' ? (app._b ||= new Bot(who)) : null; for (let t = 0; t < s; t += 1 / 60) app.tick(1 / 60, b ? b.think(app.w, 1 / 60) : who ? who(app.w, t) : DUNG_YEN); return app.w && { mode: app.w.mode, phase: app.w.boss.phase, hp: app.w.player.hp, ripe: app.w.boss.ripe }; },
  /** Chạy tới khi điều kiện đúng (tối đa max giây). */
  until(f, max = 60, who = 'vua') { let t = 0; while (t < max && !f(app.w)) { this.run(1 / 60, who); t += 1 / 60; } return t; },
  frame() { app.stage.render(); } };

// Vào thẳng một ca (?b=b1) thì tải đủ ca đó rồi mới chạy. Vào bình thường thì chỉ chờ hình và chữ để hiện màn tựa ngay; nhạc và tiếng tải ngầm trong lúc người chơi xem màn tựa
// (lúc bấm vào ca, giao diện chờ app.preload lần nữa nên không bao giờ vào ca mà thiếu). ?test: không tự chạy vòng lặp, máy kiểm tra tự gọi từng khung.
async function khoiDong() {
  const vaoCa = Q.get('b'), chu = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]); await Promise.all([TEST ? napHinh([...BENH_NHAN, KET].map(b => b.id)) : vaoCa ? app.preload(vaoCa) : new Promise(r => napHinh(['b1'], r).then(r, r)), chu]);          // màn tựa không cần hình ca 1: mạng rớt thì cứ hiện, tải lại sau
  if (Q.has('bot')) app.bot = new Bot(Q.get('bot') || 'vua');
  if (vaoCa) app.start(vaoCa, { phase: +(Q.get('p') || 0), seed: +(Q.get('seed') || 1) }); if (!TEST) app.loop();
  if (!vaoCa && (!TEST || Q.has('man'))) { const f = await (await import('./ui/flow.js')).batDau(app); if (!TEST) taiNgam(f?.luu?.d); } window.RAC.ready = true;
}
/** Tải ngầm ca mà người chơi sắp vào: ca đầu tiên chưa chữa xong. */
function taiNgam(L) { const ke = BENH_NHAN[L?.ca || 0] || BENH_NHAN[0]; setTimeout(() => app.preload(ke.id).catch(() => {}), 300); }
if (app) await khoiDong().catch(e => { console.warn(e.message); window.NAP?.hong?.(); });
