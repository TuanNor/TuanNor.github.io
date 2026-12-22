// PROTOTYPE - NOT FOR PRODUCTION
// Question: vuốt "bẻ lái" câu hỏi sang đúng người thích chuyện đó có vui tay, đủ căng và buồn cười qua 15 màn của 5 dịp không?
// Date: 2026-12-22 (bản 3: 5 dịp, 15 màn; bản 2 là lối chơi bẻ lái; bản 1 là kéo né + chọn câu đáp)
// Mọi con số chỉnh được nằm ở đây. Game đọc qua tune.<tên>.
(function (root) {
  root.CONFIG = {
    seed: 1,
    volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

    // --- Bẻ lái ---
    aim_assist: { value: 0.85, min: 0.1, max: 1.4, step: 0.05 },  // radian: hướng vuốt lệch trong khoảng này so với hướng tới người (hoặc hướng trái/lên/phải của chỗ ngồi) vẫn tính là chỉ vào người đó
    fling_speed: { value: 1700, min: 600, max: 4000, step: 50 },  // px/s của câu hỏi sau khi bị hất
    swipe_min: { value: 26, min: 5, max: 120, step: 1 },          // nhấc tay khi mới kéo ngắn hơn thế này thì không hất
    fling_dist: { value: 56, min: 20, max: 200, step: 2 },        // kéo câu hỏi xa bấy nhiêu thì hất ngay, hướng tính từ chỗ bắt đầu kéo (đường dài nên hướng ổn định)
    swipe_pad: { value: 16, min: 0, max: 60, step: 1 },           // nới vùng chạm quanh câu hỏi cho dễ trúng
    near_r: { value: 285, min: 120, max: 500, step: 5 },          // hất khi câu hỏi đã vào trong vòng này = "sát nút"
    near_mult: { value: 2, min: 1, max: 5, step: 0.5 },           // sát nút: nhân điểm rôm rả
    gain: { value: 10, min: 1, max: 50, step: 1 },                // điểm rôm rả cho một lần bẻ lái đúng
    combo_step: { value: 0.1, min: 0, max: 0.5, step: 0.01 },     // mỗi lần đúng liên tiếp cộng thêm 10%
    combo_cap: { value: 10, min: 0, max: 30, step: 1 },           // tối đa 10 lần (gấp đôi)
    lixi_bonus: { value: 30, min: 0, max: 200, step: 5 },         // nhận lì xì khi trà đã đầy
    lixi_slow: { value: 1.25, min: 1, max: 3, step: 0.05 },       // lì xì bay chậm hơn câu hỏi
    chat_time: { value: 2.2, min: 0, max: 8, step: 0.1 },         // bẻ lái đúng: người hỏi và người nhận mải nói chuyện, không hỏi trong bấy nhiêu giây
    wrong_delay: { value: 0.6, min: 0, max: 3, step: 0.05 },      // hất nhầm người: người đó hỏi thêm sau bấy nhiêu giây
    wrong_cost: { value: 12, min: 0, max: 60, step: 1 },          // hất nhầm người: rôm rả tụt bấy nhiêu (không xuống dưới 0)

    // --- Đứa cháu ---
    hp: { value: 3, min: 1, max: 6, step: 1 },                    // số chén trà (bình tĩnh)
    kid_r: { value: 64, min: 30, max: 120, step: 2 },             // câu hỏi vào trong bán kính này là "dính"
    miss_pause: { value: 1.1, min: 0, max: 4, step: 0.1 },        // dính một câu: các câu khác tan, nghỉ bấy nhiêu giây
    min_arrive_gap: { value: 0.42, min: 0, max: 2, step: 0.05 },   // hai câu không bao giờ tới nơi cách nhau ít hơn thế

    // --- Số riêng của từng màn (mốc rôm rả, nhịp hỏi, số câu cùng lúc, mốc đổi chỗ) nằm trong bảng CHAPTERS ở core.js: màn chơi là dữ liệu ---
    swap_time: { value: 1.5, min: 0.3, max: 4, step: 0.1 },       // giây đổi chỗ (không ai hỏi trong lúc này)

    lesson_hold_r: { value: 360, min: 150, max: 600, step: 10 },  // 3 câu tập đầu tiên dừng lại ở khoảng cách này và chờ
    flip_at: { value: 0.36, min: 0.1, max: 0.8, step: 0.02 },      // câu hỏi "à mà…" đổi chủ đề khi đã bay được bấy nhiêu phần đường
    final_travel: { value: 6, min: 2, max: 12, step: 0.5 },       // câu hỏi cuối của bà bay rất chậm
    intro_time: { value: 3.2, min: 0.5, max: 8, step: 0.1 },      // giây hiện bảng giới thiệu món (chạm để bỏ qua)
  };
  if (typeof module !== 'undefined') module.exports = root.CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
