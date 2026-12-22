// Mọi con số cân bằng nằm ở đây. Sửa file này để chỉnh độ khó, không cần đụng luật chơi.
const CFG = {
  bpm: 120,
  beatsPerLoop: 16,        // 4 ô nhịp 4/4 = 8 giây một vòng
  countInBeats: 4,
  warmupBeats: 8,          // trận đầu: 8 phách tập bấm trước khi boss đánh
  window: { perfect: 0.065, good: 0.15 },  // giây, tính về hai phía của phách
  weakLock: 0.2,           // đánh lệch thì khựng lại bấy lâu
  weakFactor: 0.35,        // đòn lệch còn 35% lực
  perfectFactor: 1.25,

  arenaR: 168,             // sân là hình tròn, tâm (180,180)
  player: { speed: 156, accel: 16, brake: 22, r: 9, hp: 100, invul: 0.6 },

  tracks: [
    { id: 'trong',  name: 'Trống',     role: 'chém gần',         color: '#ff7350', dmg: 10, range: 84 },
    { id: 'bass',   name: 'Bass',      role: 'khiên chặn đạn',   color: '#f7c948', dmg: 3,  range: 92, shieldR: 50, shieldTime: 0.42 },
    { id: 'guitar', name: 'Guitar',    role: 'bắn từ xa',        color: '#7fd0f0', dmg: 5,  range: 999 },
    { id: 'sao',    name: 'Sáo',       role: 'hồi máu',          color: '#f7a3c8', dmg: 2,  range: 999, heal: 2 },
  ],
  chordBonus: 4,           // mỗi nhạc cụ đánh thêm vào cùng một phách cộng bấy nhiêu

  boss: {
    r: 32, hp: 2900, phase2At: 0.55,
    // Vị trí đầu mỗi ô nhịp ở pha 2. Vòng nào cũng y hệt để bản thu còn khớp.
    path: [[180, 170], [118, 130], [242, 130], [180, 235]],
    bulletSpeed: 92, bulletDmg: 10, bulletR: 5,
    slamBeat: 14, slamWarn: 2, slamR: 92, slamDmg: 18,
    bigFromLoop: 4, bigWarnBeat: 4, bigFireBeat: 8, bigSpeed: 105, bigDmg: 15, bigR: 11,
  },
};
if (typeof module !== 'undefined') module.exports = CFG;
