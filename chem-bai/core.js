// Chém Bài bản 3 - luật chơi thuần (không vẽ, không âm thanh). Chạy được trong trình duyệt và Node.
// Thứ tự chấm một nhát chém:
//   1. gom lá theo thứ tự chạm, tách lá Bịp, ghép lá trong tay áo vào đầu
//   2. xếp tay bài -> lấy Điểm và Nhân gốc theo cấp của tay bài
//   3. từng lá ghi điểm (tay áo trước, rồi theo thứ tự chạm): điểm lá -> lá đặc biệt -> bùa tính theo lá (theo thứ tự xếp bùa)
//   4. bùa tính theo tay bài, từ trái sang phải (cộng trước hay nhân trước là do người chơi xếp)
//   5. luật của chủ sòng có thể xóa điểm cả tay -> Tổng = Điểm × Nhân
(function (root) {
  'use strict';

  const SUITS = ['bich', 'co', 'ro', 'chuon'];
  const SUIT_NAME = { bich: 'Bích', co: 'Cơ', ro: 'Rô', chuon: 'Chuồn' };
  const RANK_LABEL = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
  const rankLabel = r => RANK_LABEL[r] || String(r);
  const rankChips = r => (r <= 10 ? r : r === 14 ? 11 : 10);

  // lc, lm: mỗi cấp luyện thêm bấy nhiêu Điểm và Nhân
  const HANDS = {
    mau:   { name: 'Mậu Thầu',        how: 'lá lẻ cao nhất',          chips: 5,   mult: 1, lc: 10, lm: 1, tier: 0 },
    doi:   { name: 'Đôi',             how: '2 lá cùng số',            chips: 10,  mult: 2, lc: 15, lm: 1, tier: 1 },
    thu:   { name: 'Thú',             how: '2 đôi',                   chips: 20,  mult: 2, lc: 20, lm: 1, tier: 2 },
    sam:   { name: 'Sám Cô',          how: '3 lá cùng số',            chips: 30,  mult: 3, lc: 20, lm: 2, tier: 3 },
    sanh:  { name: 'Sảnh',            how: '5 lá liền số',            chips: 30,  mult: 4, lc: 30, lm: 3, tier: 4 },
    thung: { name: 'Thùng',           how: '5 lá cùng chất',          chips: 35,  mult: 4, lc: 15, lm: 2, tier: 5 },
    culu:  { name: 'Cù Lũ',           how: '3 lá cùng số + 1 đôi',    chips: 40,  mult: 4, lc: 25, lm: 2, tier: 6 },
    tuquy: { name: 'Tứ Quý',          how: '4 lá cùng số',            chips: 60,  mult: 7, lc: 30, lm: 3, tier: 7 },
    tps:   { name: 'Thùng Phá Sảnh',  how: '5 lá liền số, cùng chất', chips: 100, mult: 8, lc: 40, lm: 4, tier: 8 },
  };
  const HAND_ORDER = ['mau', 'doi', 'thu', 'sam', 'sanh', 'thung', 'culu', 'tuquy', 'tps'];
  const handNow = (id, levels) => { const h = HANDS[id], lv = (levels && levels[id]) || 0; return { chips: h.chips + lv * h.lc, mult: h.mult + lv * h.lm, lv }; };

  // rar: 1 thường, 2 hiếm, 3 quý. kind: nhóm để tô màu chữ (diem, nhan, xnhan, luat, xu).
  const CHARMS = {
    lato:    { name: 'Lá To',         rar: 1, kind: 'diem',  text: N => 'Mỗi lá J Q K A ghi điểm: +' + N.lato + ' Điểm' },
    lanho:   { name: 'Lá Nhỏ',        rar: 1, kind: 'diem',  text: N => 'Mỗi lá 2 đến 6 ghi điểm: +' + N.lanho + ' Điểm' },
    songhy:  { name: 'Song Hỷ',       rar: 1, kind: 'nhan',  text: N => 'Đôi và Thú: +' + N.songhy + ' Nhân' },
    tamda:   { name: 'Tam Đa',        rar: 1, kind: 'nhan',  text: N => 'Sám Cô, Cù Lũ, Tứ Quý: +' + N.tamda + ' Nhân' },
    thuanbuom:{ name: 'Thuận Buồm',   rar: 1, kind: 'nhan',  text: N => 'Sảnh, Thùng, Thùng Phá Sảnh: +' + N.thuanbuom + ' Nhân' },
    sitinh:  { name: 'Si Tình',       rar: 1, kind: 'nhan',  text: N => 'Mỗi lá Cơ ghi điểm: +' + N.sitinh + ' Nhân' },
    luoimac: { name: 'Lưỡi Mác',      rar: 1, kind: 'nhan',  text: N => 'Mỗi lá Bích ghi điểm: +' + N.luoimac + ' Nhân' },
    gontay:  { name: 'Gọn Tay',       rar: 1, kind: 'nhan',  text: N => 'Nhát chém từ 3 lá trở xuống: +' + N.gontay + ' Nhân' },
    batbip:  { name: 'Bắt Bịp',       rar: 2, kind: 'nhan',  text: N => 'Chém lá Bịp không hỏng tay. Mỗi lá Bịp chém trúng: +' + N.batbip + ' Nhân', needsBip: true },
    maidao:  { name: 'Mài Dao',       rar: 2, kind: 'nhan',  text: (N, n) => 'Mỗi nhát chém đủ 5 lá: bùa này +' + N.maidao + ' Nhân mãi mãi' + (n ? ' (đang +' + n + ')' : '') },
    quentay: { name: 'Quen Tay',      rar: 2, kind: 'nhan',  text: (N, n) => 'Đánh lại đúng loại tay bài vừa đánh: +' + N.quentay + ' Nhân, cộng dồn. Đổi loại thì về 0' + (n ? ' (đang +' + n + ')' : '') },
    ongheo:  { name: 'Ống Heo',       rar: 2, kind: 'nhan',  text: N => 'Cứ ' + N.ongheo_per + ' xu đang có: +1 Nhân' },
    tayao:   { name: 'Tay Áo Rộng',   rar: 2, kind: 'luat',  text: N => 'Lá trong tay áo ghi điểm ' + N.tayao_reps + ' lần' },
    capbai:  { name: 'Cặp Bài Trùng', rar: 3, kind: 'xnhan', text: N => 'Đôi, Thú, Cù Lũ: ×' + N.capbai + ' Nhân' },
    dubo:    { name: 'Đủ Bộ',         rar: 3, kind: 'xnhan', text: N => 'Tay bài ghi điểm đủ 5 lá: ×' + N.dubo + ' Nhân' },
    canhbac: { name: 'Canh Bạc Cuối', rar: 3, kind: 'xnhan', text: N => 'Lượt tung cuối cùng của bàn: ×' + N.canhbac + ' Nhân' },
    thobac:  { name: 'Thợ Bạc',       rar: 3, kind: 'xnhan', text: N => 'Mỗi lá đặc biệt ghi điểm: ×' + N.thobac + ' Nhân', needsEnh: true },
    bonla:   { name: 'Bốn Lá',        rar: 2, kind: 'luat',  text: () => 'Sảnh và Thùng chỉ cần 4 lá' },
    vetban:  { name: 'Vét Bàn',       rar: 2, kind: 'luat',  text: () => 'Lá nào chém trúng cũng ghi điểm, kể cả lá không thuộc tay bài' },
    themluot:{ name: 'Thêm Lượt',     rar: 2, kind: 'luat',  text: () => 'Mỗi bàn thêm 1 lượt tung' },
    kenbai:  { name: 'Kén Bài',       rar: 1, kind: 'luat',  text: () => 'Mỗi bàn thêm 1 lần bỏ lượt' },
    tinhtam: { name: 'Tĩnh Tâm',      rar: 1, kind: 'luat',  text: () => 'Giữ tay làm chậm lâu hơn 50%' },
    locla:   { name: 'Lộc Lá',        rar: 1, kind: 'xu',    text: N => 'Qua mỗi bàn: +' + N.locla + ' xu' },
    laikep:  { name: 'Lãi Kép',       rar: 2, kind: 'xu',    text: () => 'Lãi tối đa tăng gấp đôi' },
  };
  const CHARM_IDS = Object.keys(CHARMS);
  const STARTERS = ['songhy', 'lato', 'lanho', 'gontay', 'sitinh', 'luoimac', 'tamda']; // tiệm đầu tiên luôn có một bùa dễ hiểu
  const RAR_NAME = ['', 'thường', 'hiếm', 'quý'];
  const RAR_WEIGHT = [0, 6, 3, 1.3];

  const ENH = {
    ngoc:  { name: 'Lá Ngọc',    text: N => '+' + N.ngoc + ' Điểm khi ghi điểm' },
    son:   { name: 'Lá Son',     text: N => '+' + N.son + ' Nhân khi ghi điểm' },
    vang:  { name: 'Lá Vàng',    text: N => '+' + N.vang + ' xu khi ghi điểm' },
    phale: { name: 'Lá Pha Lê',  text: N => '×' + N.phale + ' Nhân khi ghi điểm' },
  };
  const ENH_IDS = Object.keys(ENH), ENH_WEIGHT = { ngoc: 3, son: 3, vang: 2, phale: 1.2 };

  // Chủ sòng: mỗi người một luật phá. mild: đủ nhẹ để gặp ở sòng đầu tiên.
  const BOSSES = {
    laogio:  { name: 'Lão Gió',  mild: true, text: () => 'Bài bay nhanh hơn, thời gian làm chậm còn một nửa' },
    baup:    { name: 'Bà Úp',    mild: true, text: N => 'Mỗi lượt ' + N.baup_n + ' lá bay lên úp mặt, lên tới đỉnh mới lật' },
    mubip:   { name: 'Mụ Bịp',   mild: true, text: N => 'Mỗi lượt có ' + N.mubip_total + ' lá Bịp' },
    thayky:  { name: 'Thầy Kỵ',  text: (N, b) => 'Lá ' + SUIT_NAME[b.suit] + ' không ghi điểm' },
    laokho:  { name: 'Lão Khó',  text: () => 'Mỗi loại tay bài chỉ ăn điểm một lần trong bàn này' },
    muhoi:   { name: 'Mụ Hối',   text: () => 'Không được bỏ lượt: để bài rơi là mất lượt' },
    laotham: { name: 'Lão Tham', text: () => 'Nhát chém dưới 4 lá không ghi điểm' },
    thomay:  { name: 'Thợ May',  text: () => 'Tay áo bị khâu lại: không dùng được lá trong tay áo' },
  };
  const BOSS_IDS = Object.keys(BOSSES);
  const BLIND_NAME = ['Bàn nhỏ', 'Bàn lớn', 'Chủ sòng'];

  function numbers(CONFIG) { const N = {}; Object.keys(CONFIG).forEach(k => { N[k] = (CONFIG[k] && typeof CONFIG[k] === 'object') ? CONFIG[k].value : CONFIG[k]; }); return N; }

  function makeRng(seed) { // mulberry32, có get/set để lưu ván
    let s = seed | 0;
    const f = function () {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), s | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.get = () => s; f.set = v => { s = v | 0; };
    return f;
  }
  function shuffle(a, rng) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function weighted(items, weights, rng) {
    let sum = 0; weights.forEach(w => { sum += w; }); let r = rng() * sum;
    for (let i = 0; i < items.length; i++) { r -= weights[i]; if (r < 0) return items[i]; }
    return items[items.length - 1];
  }
  const copy = c => ({ id: c.id, rank: c.rank, suit: c.suit, enh: c.enh || null });

  // Tìm dãy liền số dài `need` trong các lá ixs. Át tính là 14 hoặc 1. Trả về chỉ số lá (mỗi số một lá).
  function findRun(cards, ixs, need) {
    if (ixs.length < need) return null;
    const m = {};
    ixs.forEach(i => { const r = cards[i].rank; if (!(r in m)) m[r] = i; if (r === 14 && !(1 in m)) m[1] = i; });
    for (let hi = 14; hi >= need; hi--) {
      const out = []; let ok = true;
      for (let r = hi; r > hi - need; r--) { if (!(r in m)) { ok = false; break; } out.push(m[r]); }
      if (ok) return out;
    }
    return null;
  }

  // Xếp tay bài tốt nhất từ các lá thường (không có lá Bịp). opts: { flushN, straightN }
  function evaluate(cards, opts) {
    if (!cards.length) return null;
    const fN = (opts && opts.flushN) || 5, sN = (opts && opts.straightN) || 5;
    const byRank = {}, bySuit = {};
    cards.forEach((c, i) => { (byRank[c.rank] = byRank[c.rank] || []).push(i); (bySuit[c.suit] = bySuit[c.suit] || []).push(i); });
    const groups = Object.keys(byRank).map(r => ({ r: +r, ix: byRank[r] }))
      .sort((a, b) => b.ix.length - a.ix.length || b.r - a.r);
    const all = cards.map((_, i) => i);

    const sfNeed = Math.max(fN, sN);
    for (const s of SUITS) {
      if (bySuit[s] && bySuit[s].length >= sfNeed) { const run = findRun(cards, bySuit[s], sfNeed); if (run) return { id: 'tps', scoring: run }; }
    }
    if (groups[0].ix.length >= 4) return { id: 'tuquy', scoring: groups[0].ix.slice(0, 4) };
    if (groups[0].ix.length >= 3 && groups[1] && groups[1].ix.length >= 2)
      return { id: 'culu', scoring: groups[0].ix.slice(0, 3).concat(groups[1].ix.slice(0, 2)) };
    for (const s of SUITS) if (bySuit[s] && bySuit[s].length >= fN) return { id: 'thung', scoring: bySuit[s].slice() };
    const run = findRun(cards, all, sN);
    if (run) return { id: 'sanh', scoring: run };
    if (groups[0].ix.length >= 3) return { id: 'sam', scoring: groups[0].ix.slice(0, 3) };
    if (groups[0].ix.length >= 2 && groups[1] && groups[1].ix.length >= 2)
      return { id: 'thu', scoring: groups[0].ix.slice(0, 2).concat(groups[1].ix.slice(0, 2)) };
    if (groups[0].ix.length >= 2) return { id: 'doi', scoring: groups[0].ix.slice(0, 2) };
    let hi = 0; cards.forEach((c, i) => { if (c.rank > cards[hi].rank) hi = i; });
    return { id: 'mau', scoring: [hi] };
  }

  // Chấm một nhát chém. picked: các lá theo thứ tự chạm ({id,rank,suit,enh} hoặc {bip:true}).
  // ctx: { N, charms:[{id,n}], levels, sleeve, money, boss:{id,suit}, used:{loại tay đã ăn điểm trong bàn}, last: loại tay bài vừa đánh, lastWave }
  // Hàm này không đổi gì bên ngoài: bùa lớn dần trả về trong res.grow, xu trả về trong res.xu. commit() mới ghi lại.
  // res.steps: từng nấc đếm { k:'hand'|'card'|'enh'|'charm', pi: vị trí lá trong picked (-1 = lá tay áo), j: vị trí bùa, dc, dm, xm, dx, chips, mult (sau nấc này) }
  function scoreHand(picked, ctx) {
    ctx = ctx || {};
    const N = ctx.N || {}, charms = ctx.charms || [], boss = ctx.boss || null;
    const has = id => charms.some(c => c.id === id);
    const cut = picked.filter(c => !c.bip), bips = picked.length - cut.length;
    const sleeve = boss && boss.id === 'thomay' ? null : (ctx.sleeve || null);
    const normal = sleeve && cut.length ? [sleeve].concat(cut) : cut;
    const res = { id: null, name: '', chips: 0, mult: 0, total: 0, voided: false, bips, scoring: [], steps: [], sleeveUsed: false, xu: 0, grow: null, zero: '', cut: cut.length };
    if (bips > 0 && !has('batbip')) { res.voided = true; res.name = 'Dính Bịp'; return res; }
    if (!normal.length) { res.name = 'Chỉ có Bịp'; return res; } // chỉ chém trúng lá Bịp khi có bùa Bắt Bịp: không có tay bài
    const four = has('bonla') ? 4 : 5, ev = evaluate(normal, { flushN: four, straightN: four });
    const base = handNow(ev.id, ctx.levels);
    let chips = base.chips, mult = base.mult, xu = 0, grow = null;
    const push = o => { o.chips = chips; o.mult = mult; res.steps.push(o); };
    push({ k: 'hand', id: ev.id, lv: base.lv });

    const scoring = (has('vetban') ? normal.map((_, i) => i) : ev.scoring.slice()).sort((a, b) => a - b); // tay áo (vị trí 0) trước, rồi theo thứ tự chạm. Vét Bàn: mọi lá đều ghi điểm
    scoring.forEach(i => {
      const card = normal[i], pi = card === sleeve ? -1 : picked.indexOf(card);
      if (boss && boss.id === 'thayky' && card.suit === boss.suit) { push({ k: 'card', pi, dead: true }); return; }
      const reps = card === sleeve && has('tayao') ? (N.tayao_reps || 2) : 1;
      for (let rep = 0; rep < reps; rep++) {
        const v = rankChips(card.rank); chips += v; push({ k: 'card', pi, dc: v, again: rep > 0 });
        if (card.enh === 'ngoc') { chips += N.ngoc; push({ k: 'enh', pi, dc: N.ngoc }); }
        else if (card.enh === 'son') { mult += N.son; push({ k: 'enh', pi, dm: N.son }); }
        else if (card.enh === 'vang') { xu += N.vang; push({ k: 'enh', pi, dx: N.vang }); }
        else if (card.enh === 'phale') { mult *= N.phale; push({ k: 'enh', pi, xm: N.phale }); }
        charms.forEach((c, j) => {
          if (c.id === 'lato' && card.rank >= 11) { chips += N.lato; push({ k: 'charm', j, pi, dc: N.lato }); }
          else if (c.id === 'lanho' && card.rank <= 6) { chips += N.lanho; push({ k: 'charm', j, pi, dc: N.lanho }); }
          else if (c.id === 'sitinh' && card.suit === 'co') { mult += N.sitinh; push({ k: 'charm', j, pi, dm: N.sitinh }); }
          else if (c.id === 'luoimac' && card.suit === 'bich') { mult += N.luoimac; push({ k: 'charm', j, pi, dm: N.luoimac }); }
          else if (c.id === 'thobac' && card.enh) { mult *= N.thobac; push({ k: 'charm', j, pi, xm: N.thobac }); }
        });
      }
    });

    const id = ev.id, pairish = id === 'doi' || id === 'thu';
    charms.forEach((c, j) => {
      let dm = 0, xm = 0, up = false;
      switch (c.id) {
        case 'songhy': if (pairish) dm = N.songhy; break;
        case 'tamda': if (id === 'sam' || id === 'culu' || id === 'tuquy') dm = N.tamda; break;
        case 'thuanbuom': if (id === 'sanh' || id === 'thung' || id === 'tps') dm = N.thuanbuom; break;
        case 'gontay': if (cut.length <= 3) dm = N.gontay; break;
        case 'batbip': if (bips > 0) dm = N.batbip * bips; break;
        case 'maidao': { let n = c.n || 0; if (cut.length >= 5) { n += N.maidao; up = true; (grow = grow || {})[j] = n; } dm = n; break; }
        case 'quentay': { const n = ctx.last === id ? (c.n || 0) + N.quentay : 0; if (n !== (c.n || 0)) (grow = grow || {})[j] = n; up = n > 0; dm = n; break; }
        case 'ongheo': dm = Math.floor((ctx.money || 0) / N.ongheo_per); break;
        case 'capbai': if (pairish || id === 'culu') xm = N.capbai; break;
        case 'dubo': if (scoring.length >= 5) xm = N.dubo; break;
        case 'canhbac': if (ctx.lastWave) xm = N.canhbac; break;
      }
      if (dm > 0) { mult += dm; push({ k: 'charm', j, dm, up }); }
      if (xm > 0) { mult *= xm; push({ k: 'charm', j, xm }); }
    });

    if (boss && boss.id === 'laokho' && ctx.used && ctx.used[id]) res.zero = 'Lão Khó: tay bài này đã ăn điểm rồi';
    if (boss && boss.id === 'laotham' && cut.length < 4) res.zero = 'Lão Tham: nhát chém dưới 4 lá';
    res.id = id; res.name = HANDS[id].name; res.chips = chips; res.mult = mult; res.grow = grow;
    res.xu = res.zero ? 0 : xu;
    res.total = res.zero ? 0 : Math.floor(chips * mult + 1e-6);
    res.scoring = scoring.map(i => (normal[i] === sleeve ? -1 : picked.indexOf(normal[i])));
    res.sleeveUsed = res.scoring.indexOf(-1) >= 0;
    return res;
  }

  // Lá nằm trong tay áo sau một nhát: lá thường cuối cùng vừa chém. Không chém trúng lá nào thì giữ nguyên; chỉ chém trúng lá Bịp thì tay áo trống.
  // Gặp Thợ May thì tay áo bị khâu: không lấy ra được mà cũng không nhét thêm vào được.
  function sleeveAfter(picked, sleeve, boss) {
    if (boss && boss.id === 'thomay') return sleeve || null;
    if (!picked.length) return sleeve || null;
    for (let i = picked.length - 1; i >= 0; i--) if (!picked[i].bip) return copy(picked[i]);
    return null;
  }

  function buildDeck() {
    const d = []; let id = 0;
    for (const s of SUITS) for (let r = 2; r <= 14; r++) d.push({ id: id++, rank: r, suit: s, enh: null });
    return d;
  }

  // ---------- Ván ----------
  function pickBosses(rng, n) {
    const first = shuffle(BOSS_IDS.filter(id => BOSSES[id].mild), rng)[0];
    const rest = shuffle(BOSS_IDS.filter(id => id !== first), rng);
    return [first].concat(rest).slice(0, n).map(id => makeBoss(id, rng));
  }
  function makeBoss(id, rng) { return { id, suit: id === 'thayky' ? SUITS[Math.floor(rng() * 4)] : null }; }
  function newRun(seed, N) {
    const rng = makeRng(seed);
    const run = { seed, ante: 0, blind: 0, money: N.start_money, charms: [], levels: {}, deck: buildDeck(), bosses: pickBosses(rng, N.antes),
      sleeve: null, played: {}, last: null, rerolls: 0, shop: null, endless: false, cleared: 0,
      stats: { hands: 0, best: null, earned: 0, bought: 0 } };
    return { run, rng };
  }
  function ensureBoss(run, rng) { // sòng vô tận: chủ sòng ngẫu nhiên, không trùng người vừa gặp
    while (run.bosses.length <= run.ante) {
      const prev = run.bosses[run.bosses.length - 1], pool = BOSS_IDS.filter(id => !prev || id !== prev.id);
      run.bosses.push(makeBoss(pool[Math.floor(rng() * pool.length)], rng));
    }
  }
  const count = (run, id) => run.charms.filter(c => c.id === id).length;
  function baseTarget(ante, N) {
    if (ante < 5) return N['base_' + (ante + 1)];
    return N.base_5 * Math.pow(N.endless_growth, ante - 4);
  }
  function niceRound(x) { const p = Math.pow(10, Math.max(1, Math.floor(Math.log10(x)) - 1)); return Math.round(x / p) * p; }
  // Mọi con số của bàn hiện tại (sòng run.ante, bàn run.blind)
  function blindInfo(run, N) {
    const a = run.ante, b = run.blind, boss = b === 2 ? (run.bosses[a] || null) : null, is = id => !!boss && boss.id === id;
    return {
      ante: a, blind: b, kind: BLIND_NAME[b], boss,
      target: niceRound(baseTarget(a, N) * [1, N.mult_lon, N.mult_chu][b]),
      waves: N.waves + count(run, 'themluot'),
      skips: is('muhoi') ? 0 : N.skips + count(run, 'kenbai'),
      size: N.wave_size,
      bips: is('mubip') ? N.mubip_total : (a === 0 && b === 0 ? 0 : N['bip_' + Math.min(a + 1, 5)]),
      down: is('baup') ? N.baup_n : 0,
      speed: (1 + N.speed_step * a) * (is('laogio') ? N.gio_speed : 1),
      focus: N.focus_time * (count(run, 'tinhtam') ? N.focus_charm : 1) * (is('laogio') ? N.gio_focus : 1),
      maxCards: N.max_cards,
      reward: [N.reward_nho, N.reward_lon, N.reward_chu][b],
      final: !run.endless && a === N.antes - 1 && b === 2,
    };
  }

  // Ba bài tập đầu ván đầu tiên được dàn sẵn: Đôi, Thùng bằng một đường cong, rồi Đôi ghép với lá trong tay áo.
  // Bài tập không tốn lượt và không tính điểm; làm chưa đúng tay bài `want` thì tung lại (dạy an toàn, không thể thua).
  const LESSON_WANT = ['doi', 'thung', 'doi'];
  const SCRIPTED = [
    [{ rank: 8, suit: 'bich' }, { rank: 8, suit: 'co' }],
    [{ rank: 3, suit: 'co' }, { rank: 6, suit: 'co' }, { rank: 9, suit: 'co' }, { rank: 11, suit: 'co' }, { rank: 13, suit: 'co' }],
  ];

  // Trạng thái của một bàn: chồng bài rút từ bộ bài của người chơi. deal() rút một lượt; hết bài thì xào lại phần đã ra.
  function makeTable(run, info, rng, opts) {
    let pile = shuffle(run.deck.map(copy), rng), used = [];
    const lessons = opts && opts.lessons ? LESSON_WANT.length : 0;
    const take = (rank, suit) => { // lấy hẳn lá thật ra khỏi chồng bài, để bài tập không tạo ra hai lá giống hệt nhau
      const j = pile.findIndex(c => c.rank === rank && c.suit === suit);
      const c = j >= 0 ? pile.splice(j, 1)[0] : { id: -1000 - rank * 4 - SUITS.indexOf(suit), rank, suit, enh: null };
      c.scripted = true; return c;
    };
    const scripted = lessons ? SCRIPTED.map(w => w.map(c => take(c.rank, c.suit))) : null;
    let l3 = null, l3rank = 0;
    const lessonCopy = c => { const o = copy(c); o.scripted = true; return o; };
    return {
      info, lessons, score: 0, used: {}, wavesLeft: info.waves, skipsLeft: info.skips,
      lesson(i, sleeve) {
        if (i < SCRIPTED.length) return scripted[i].map(lessonCopy);
        // bài tập "tay áo": đúng một lá cùng số với lá trong tay áo, hai lá còn lại khác số nhau, nên chỉ ghép với tay áo mới ra Đôi
        const r = sleeve ? sleeve.rank : 9;
        if (!l3 || l3rank !== r) {
          const su = sleeve && sleeve.suit === 'bich' ? 'co' : 'bich', fill = [4, 7, 10, 5].filter(x => x !== r).slice(0, 2);
          l3 = [take(fill[0], su), take(r, su), take(fill[1], su)]; l3rank = r;
        }
        return l3.map(lessonCopy);
      },
      // avoid: lá đang nằm trong tay áo, không bao giờ được chia ra lần nữa
      deal(avoid) {
        const out = [], aid = avoid ? avoid.id : null;
        const reshuffle = () => { // hết bài: xào lại các lá đã ra, trừ những lá đang nằm trong lượt này và lá trong tay áo
          const cur = {}; out.forEach(o => { cur[o.id] = 1; }); if (aid !== null) cur[aid] = 1;
          pile = shuffle(used.filter(u => !cur[u.id]), rng); used = used.filter(u => cur[u.id]);
        };
        for (let i = 0; i < info.size; i++) {
          if (!pile.length) reshuffle();
          if (!pile.length) break;
          let c = pile.pop();
          if (c.id === aid) { used.push(c); if (!pile.length) reshuffle(); if (!pile.length) break; c = pile.pop(); }
          used.push(c); out.push(copy(c));
        }
        // Luôn có nước đi: nếu cả lượt không có hai lá nào cùng số, đổi lá cuối lấy một lá cùng số với lá khác.
        const ranks = {}; let pair = false; out.forEach(c => { if (ranks[c.rank]) pair = true; ranks[c.rank] = 1; });
        if (!pair && out.length >= 2) {
          const last = out[out.length - 1], others = {}; out.slice(0, -1).forEach(c => { others[c.rank] = 1; });
          const cur = {}; out.forEach(o => { cur[o.id] = 1; });
          let src = pile, j = pile.findIndex(c => others[c.rank] && c.id !== aid);
          if (j < 0) { src = used; j = used.findIndex(c => others[c.rank] && !cur[c.id] && c.id !== aid); }
          if (j >= 0) {
            const inc = src.splice(j, 1)[0], k = used.findIndex(u => u.id === last.id);
            if (k >= 0) pile.unshift(used.splice(k, 1)[0]);
            used.push(inc); out[out.length - 1] = copy(inc);
          }
        }
        if (info.down) shuffle(out.map((_, i) => i), rng).slice(0, info.down).forEach(i => { out[i].down = true; });
        for (let i = 0; i < info.bips; i++) out.push({ bip: true });
        return shuffle(out, rng);
      },
    };
  }

  function ctxOf(run, tb, N, lastWave) {
    return { N, charms: run.charms, levels: run.levels, sleeve: run.sleeve, money: run.money, boss: tb ? tb.info.boss : null, used: tb ? tb.used : null, last: run.last, lastWave: !!lastWave };
  }
  // Ghi kết quả một nhát chém vào ván: bùa lớn dần, xu từ Lá Vàng, loại tay bài vừa đánh, lá vào tay áo, điểm của bàn.
  function commit(run, tb, picked, res) {
    if (res.grow) Object.keys(res.grow).forEach(j => { run.charms[j].n = res.grow[j]; });
    if (res.id && !res.voided) {
      run.played[res.id] = (run.played[res.id] || 0) + 1; run.last = res.id; run.stats.hands++;
      if (!res.zero) { tb.used[res.id] = 1; run.money += res.xu; run.stats.earned += res.xu; }
      if (!run.stats.best || res.total > run.stats.best.total) run.stats.best = { name: res.name, total: res.total };
    } else if (picked.length) run.last = null;
    run.sleeve = sleeveAfter(picked, run.sleeve, tb.info.boss);
    tb.score += res.total;
    return res.total;
  }
  // Thưởng khi qua bàn: xu của bàn + xu cho lượt dư + lãi (tính trên số xu đang có trước khi nhận thưởng) + bùa Lộc Lá
  function payout(run, info, wavesLeft, N) {
    const cap = N.interest_cap * (count(run, 'laikep') ? 2 : 1);
    const p = { base: info.reward, waves: wavesLeft * N.reward_wave, interest: Math.min(cap, Math.floor(run.money / N.interest_per)), locla: count(run, 'locla') * N.locla };
    p.total = p.base + p.waves + p.interest + p.locla;
    run.money += p.total; run.stats.earned += p.total; run.cleared++;
    return p;
  }
  function advance(run) { run.blind++; if (run.blind > 2) { run.blind = 0; run.ante++; } run.rerolls = 0; run.shop = null; }

  // ---------- Chợ đêm ----------
  // Mỗi lần mở chợ: 2 bùa, 1 sách luyện, 1 phép lá. Mở sau khi qua bàn (run.ante, run.blind).
  function rollShop(run, rng, N) {
    const items = [], owned = run.charms.map(c => c.id), metBip = !(run.ante === 0 && run.blind === 0), hasEnh = run.deck.filter(c => c.enh).length >= 4;
    const pickCharm = (excl, from) => {
      const pool = (from || CHARM_IDS).filter(id => owned.indexOf(id) < 0 && excl.indexOf(id) < 0 && (!CHARMS[id].needsBip || metBip) && (!CHARMS[id].needsEnh || hasEnh)); // Bắt Bịp chỉ bán sau khi đã gặp lá Bịp, Thợ Bạc chỉ bán khi bộ bài đã có lá đặc biệt
      return pool.length ? weighted(pool, pool.map(id => RAR_WEIGHT[CHARMS[id].rar]), rng) : null;
    };
    const first = pickCharm([], metBip ? null : STARTERS), second = pickCharm(first ? [first] : []);
    [first, second].forEach(id => { if (id) items.push({ kind: 'charm', id, price: N['price_' + CHARMS[id].rar], sold: false }); });

    const playedIds = HAND_ORDER.filter(id => run.played[id]);
    const hand = playedIds.length && rng() < 0.7 ? playedIds[Math.floor(rng() * playedIds.length)] : HAND_ORDER[1 + Math.floor(rng() * (HAND_ORDER.length - 1))];
    items.push({ kind: 'book', hand, price: N.price_book, sold: false });

    const suitsIn = SUITS.filter(s => run.deck.some(c => c.suit === s)), r = rng();
    let tool = null;
    if (r >= 0.5 && r < 0.75 && run.deck.length > 30) {
      const ranks = []; for (let k = 2; k <= 9; k++) if (run.deck.some(c => c.rank === k)) ranks.push(k);
      if (ranks.length) tool = { kind: 'loc', rank: ranks[Math.floor(rng() * ranks.length)], price: N.price_loc, sold: false };
    } else if (r >= 0.75 && suitsIn.length >= 2) {
      const from = suitsIn[Math.floor(rng() * suitsIn.length)], tos = suitsIn.filter(s => s !== from);
      tool = { kind: 'nhuom', from, to: tos[Math.floor(rng() * tos.length)], price: N.price_nhuom, sold: false };
    }
    if (!tool) {
      const ranks = []; for (let k = 2; k <= 14; k++) if (run.deck.some(c => c.rank === k && !c.enh)) ranks.push(k);
      if (ranks.length) tool = { kind: 'kham', enh: weighted(ENH_IDS, ENH_IDS.map(e => ENH_WEIGHT[e]), rng), rank: ranks[Math.floor(rng() * ranks.length)], price: N.price_kham, sold: false };
    }
    if (tool) items.push(tool);
    return items;
  }
  function itemName(it) {
    if (it.kind === 'charm') return CHARMS[it.id].name;
    if (it.kind === 'book') return 'Luyện ' + HANDS[it.hand].name;
    if (it.kind === 'kham') return 'Khảm ' + ENH[it.enh].name.replace('Lá ', '');
    if (it.kind === 'loc') return 'Lọc Bài';
    return 'Nhuộm Bài';
  }
  function itemText(it, N, run) {
    if (it.kind === 'charm') return CHARMS[it.id].text(N, 0);
    if (it.kind === 'book') { const h = HANDS[it.hand], now = handNow(it.hand, run && run.levels); return 'Lên cấp ' + (now.lv + 2) + ': +' + h.lc + ' Điểm, +' + h.lm + ' Nhân (đang ' + now.chips + ' × ' + now.mult + ')'; }
    if (it.kind === 'kham') return 'Mọi lá ' + rankLabel(it.rank) + ' trong bộ bài thành ' + ENH[it.enh].name + ': ' + ENH[it.enh].text(N);
    if (it.kind === 'loc') return 'Bỏ hết lá ' + rankLabel(it.rank) + ' khỏi bộ bài. Bài ít đi thì dễ ra lá trùng số';
    return 'Mọi lá ' + SUIT_NAME[it.from] + ' thành lá ' + SUIT_NAME[it.to] + '. Dễ ra Thùng hơn';
  }
  function canBuy(run, it, N) {
    if (it.sold) return 'Đã mua';
    if (run.money < it.price) return 'Thiếu xu';
    if (it.kind === 'charm' && run.charms.length >= N.slots) return 'Hết chỗ, bán bớt bùa';
    return '';
  }
  function buy(run, it, N) {
    const why = canBuy(run, it, N); if (why) return { ok: false, why };
    run.money -= it.price; it.sold = true; run.stats.bought++;
    const sl = run.sleeve;
    if (it.kind === 'charm') run.charms.push({ id: it.id, n: 0, paid: it.price });
    else if (it.kind === 'book') run.levels[it.hand] = (run.levels[it.hand] || 0) + 1;
    else if (it.kind === 'kham') { run.deck.forEach(c => { if (c.rank === it.rank) c.enh = it.enh; }); if (sl && sl.rank === it.rank) sl.enh = it.enh; }
    else if (it.kind === 'loc') { run.deck = run.deck.filter(c => c.rank !== it.rank); if (sl && sl.rank === it.rank) run.sleeve = null; }
    else if (it.kind === 'nhuom') { run.deck.forEach(c => { if (c.suit === it.from) c.suit = it.to; }); if (sl && sl.suit === it.from) sl.suit = it.to; }
    return { ok: true };
  }
  const sellPrice = c => Math.max(1, Math.floor((c.paid || 4) / 2));
  function sell(run, j) { const c = run.charms[j]; if (!c) return 0; const v = sellPrice(c); run.money += v; run.charms.splice(j, 1); return v; }
  function move(run, j, dir) { const k = j + dir; if (k < 0 || k >= run.charms.length) return j; const t = run.charms[j]; run.charms[j] = run.charms[k]; run.charms[k] = t; return k; }
  const rerollCost = (run, N) => N.reroll + N.reroll_step * run.rerolls;
  function reroll(run, rng, N) { const c = rerollCost(run, N); if (run.money < c) return false; run.money -= c; run.rerolls++; run.shop = rollShop(run, rng, N); return true; }

  // Tất cả cách chọn 1..max lá từ một lượt (để bot và test duyệt).
  function subsets(n, max) {
    const out = [];
    (function rec(start, cur) {
      if (cur.length) out.push(cur.slice());
      if (cur.length === max) return;
      for (let i = start; i < n; i++) { cur.push(i); rec(i + 1, cur); cur.pop(); }
    })(0, []);
    return out;
  }
  function bestPick(wave, ctx, max) {
    let best = null;
    subsets(wave.length, max || 5).forEach(ix => {
      const r = scoreHand(ix.map(i => wave[i]), ctx);
      if (!best || r.total > best.res.total || (r.total === best.res.total && ix.length < best.ix.length)) best = { ix, res: r };
    });
    return best;
  }

  const Core = { SUITS, SUIT_NAME, HANDS, HAND_ORDER, CHARMS, CHARM_IDS, STARTERS, RAR_NAME, ENH, ENH_IDS, BOSSES, BOSS_IDS, BLIND_NAME, SCRIPTED, LESSON_WANT,
    rankLabel, rankChips, handNow, numbers, makeRng, shuffle, evaluate, scoreHand, sleeveAfter, buildDeck, newRun, ensureBoss, baseTarget, blindInfo, makeTable, ctxOf, commit, payout, advance,
    rollShop, itemName, itemText, canBuy, buy, sell, sellPrice, move, rerollCost, reroll, subsets, bestPick, copy };
  root.ChemBaiCore = Core;
  if (typeof module !== 'undefined') module.exports = Core;
})(typeof window !== 'undefined' ? window : globalThis);
