// PROTOTYPE - NOT FOR PRODUCTION
// Question: vuốt chém ghép tay poker + xây bộ bùa kiểu Balatro có giữ người chơi qua 15 bàn không?
// Date: 2026-12-22
// Mọi con số chỉnh được nằm ở đây. Game đọc qua tune.<tên>, luật đọc qua Core.numbers(CONFIG).
(function (root) {
  const v = (value, min, max, step) => ({ value, min, max, step });
  root.CONFIG = {
    seed: 1,
    volume: v(0.5, 0, 1, 0.05),

    // --- Bài bay ---
    gravity: v(760, 300, 2000, 20),       // px/s^2
    apex_min: v(370, 200, 700, 10),       // đỉnh cao nhất (y nhỏ = cao)
    apex_max: v(660, 300, 900, 10),       // đỉnh thấp nhất
    toss_stagger: v(0.07, 0, 0.5, 0.01),  // giây giữa hai lá tung liên tiếp
    card_w: v(108, 70, 160, 2),
    card_h: v(150, 100, 220, 2),
    hit_inset: v(7, 0, 30, 1),            // vùng chém nhỏ hơn hình vẽ, cho dễ lách

    // --- Nhát chém ---
    max_cards: v(5, 3, 7, 1),             // một nhát gom tối đa (bùa Dao Dài +1)
    slow: v(0.18, 0.05, 1, 0.01),         // tốc độ thời gian khi giữ tay
    focus_time: v(2.4, 0.5, 6, 0.1),      // giây (thật) được làm chậm mỗi lượt
    focus_charm: v(1.5, 1, 3, 0.1),       // bùa Tĩnh Tâm nhân thời gian chậm
    hitstop: v(0.09, 0, 0.3, 0.01),

    // --- Một ván: số sòng, mỗi sòng 3 bàn (nhỏ, lớn, chủ sòng) ---
    antes: v(5, 1, 8, 1),
    waves: v(4, 2, 8, 1),                 // lượt tung mỗi bàn
    skips: v(2, 0, 5, 1),                 // số lần được để bài rơi mà không mất lượt
    wave_size: v(7, 4, 8, 1),             // số lá thường mỗi lượt
    base_1: v(120, 50, 2000, 10),         // mốc điểm bàn nhỏ của từng sòng
    base_2: v(450, 100, 5000, 10),
    base_3: v(1300, 200, 20000, 50),
    base_4: v(3000, 500, 60000, 50),
    base_5: v(6500, 1000, 200000, 100),
    mult_lon: v(1.5, 1, 3, 0.1),          // bàn lớn = bàn nhỏ × số này
    mult_chu: v(2, 1, 4, 0.1),            // bàn chủ sòng = bàn nhỏ × số này
    endless_growth: v(2.3, 1.2, 4, 0.1),  // sau sòng cuối, mỗi sòng vô tận nhân mốc lên
    bip_1: v(1, 0, 3, 1),                 // số lá Bịp mỗi lượt theo sòng (bàn đầu tiên của ván luôn là 0)
    bip_2: v(1, 0, 3, 1),
    bip_3: v(1, 0, 3, 1),
    bip_4: v(2, 0, 3, 1),
    bip_5: v(2, 0, 3, 1),
    speed_step: v(0.03, 0, 0.15, 0.01),   // mỗi sòng bài bay nhanh thêm

    // --- Xu ---
    start_money: v(4, 0, 20, 1),
    reward_nho: v(3, 0, 10, 1),
    reward_lon: v(4, 0, 10, 1),
    reward_chu: v(5, 0, 12, 1),
    reward_wave: v(1, 0, 3, 1),           // xu cho mỗi lượt còn dư
    interest_per: v(5, 2, 10, 1),         // cứ bấy nhiêu xu thì lãi 1
    interest_cap: v(3, 0, 10, 1),
    slots: v(5, 2, 8, 1),                 // số bùa giữ tối đa
    price_1: v(4, 1, 12, 1),              // bùa thường
    price_2: v(6, 1, 15, 1),              // bùa hiếm
    price_3: v(8, 1, 20, 1),              // bùa quý
    price_book: v(3, 1, 10, 1),
    price_kham: v(3, 1, 10, 1),
    price_loc: v(3, 1, 10, 1),
    price_nhuom: v(5, 1, 12, 1),
    reroll: v(2, 0, 8, 1),
    reroll_step: v(1, 0, 4, 1),

    // --- Bùa ---
    lato: v(20, 5, 60, 5),
    lanho: v(20, 5, 60, 5),
    songhy: v(4, 1, 12, 1),
    tamda: v(8, 1, 20, 1),
    sitinh: v(3, 1, 8, 1),
    luoimac: v(3, 1, 8, 1),
    gontay: v(5, 2, 20, 1),
    batbip: v(3, 1, 10, 1),
    maidao: v(1, 1, 4, 1),
    quentay: v(1, 1, 6, 1),
    thuanbuom: v(10, 2, 24, 1),
    tayao_reps: v(3, 2, 4, 1),            // Tay Áo Rộng: lá tay áo ghi điểm mấy lần
    ongheo_per: v(4, 2, 10, 1),
    capbai: v(2, 1.2, 4, 0.1),
    dubo: v(2, 1.2, 4, 0.1),
    canhbac: v(3, 1.5, 5, 0.5),
    thobac: v(1.5, 1.1, 3, 0.1),
    locla: v(3, 1, 8, 1),

    // --- Lá đặc biệt ---
    ngoc: v(30, 10, 80, 5),               // + Điểm
    son: v(4, 1, 10, 1),                  // + Nhân
    vang: v(1, 1, 4, 1),                  // + xu
    phale: v(1.5, 1.1, 3, 0.1),           // × Nhân

    // --- Chủ sòng ---
    gio_speed: v(1.22, 1, 1.6, 0.02),
    gio_focus: v(0.5, 0.2, 1, 0.05),
    mubip_total: v(3, 1, 4, 1),            // Mụ Bịp: số lá Bịp mỗi lượt
    baup_n: v(3, 1, 6, 1),

    // --- Nhịp ---
    intro_time: v(2.6, 0.5, 6, 0.1),      // giây hiện bảng giới thiệu bàn (chạm để bỏ qua)
    lesson_speed: v(0.72, 0.3, 1, 0.02),  // bài tập bay chậm hơn
    count_step: v(0.17, 0.05, 0.5, 0.01), // giây cho mỗi nấc đếm điểm
    count_min: v(0.07, 0.03, 0.3, 0.01),  // nấc nhanh nhất khi tay bài có nhiều nấc
  };
  if (typeof module !== 'undefined') module.exports = root.CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
