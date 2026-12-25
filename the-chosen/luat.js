// LUẬT CHƠI. Không đụng tới giao diện, nên máy chạy thử được (kiem_web.js).
// Chuyển từ bot/kiem_v6.py. Mọi trạng thái là dữ liệu thường, lưu được vào máy người chơi.
var Luat = (function (DL, TM, BE, LV, DV) {
  const BS = typeof BAN_SONG !== 'undefined' ? BAN_SONG : (globalThis.DL = DL, require('./ban_song.js')); // người bạn bên sông: thêm chuyện vào DL.EV trước khi chia chặng
  if (typeof module !== 'undefined') { require('./loi_rieng.js'); require('./diem.js'); } // chỉ số mở lựa chọn, và lối đi riêng
  // lời văn viết lại, và phần được/mất của từng lựa chọn
  DL.EV.forEach(e => { const v = LV[e.id]; if (v) e.ke = v.ke; e.ch.forEach((c, i) => { if (v && !c.rieng) { c.ra = v.ra[i]; if (v.gl && !c.gl) c.gl = v.gl[i]; } if (!c.gl) throw Error('chưa gán điểm ' + e.id + ':' + i); }); });
  const HA = typeof HOI_AM !== 'undefined' ? HOI_AM : require('./hoi_am.js'); // chuyện cũ quay lại
  const BM = typeof BI_MAT_2 !== 'undefined' ? BI_MAT_2 : require('./bi_mat2.js'); // điều bí mật của một đời, và chuyện tiếp sức
  const NV = typeof NHIEM_VU !== 'undefined' ? NHIEM_VU : require('./nhiem_vu.js'); // nhiệm vụ chính và phụ
  const NN = typeof NGUOI_NHA !== 'undefined' ? NGUOI_NHA : require('./nguoi_nha.js'); // lời kể đúng người đang có trong đời này
  const VM = typeof VAN_MAY !== 'undefined' ? VAN_MAY : require('./van_may.js'); // vận may theo chu kỳ, linh hồn nhớ qua các kiếp
  const TT = typeof TUOI_THO !== 'undefined' ? TUOI_THO : require('./tuoi_tho.js'); // sống lâu hơn nhờ sức mạnh, phép, thuốc
  const VK = typeof VU_KHI !== 'undefined' ? VU_KHI : require('./vu_khi.js'); // lễ thức tỉnh, chiêu vũ khí, thông thạo
  const NGH = typeof NGHE !== 'undefined' ? NGHE : require('./nghe.js'), TRC = typeof TRAN_CHUNG !== 'undefined' ? TRAN_CHUNG : require('./tran_chung.js'); // con đường của nghề, trận đánh bắt buộc
  const VN = typeof NGHE_VIEC !== 'undefined' ? NGHE_VIEC : require('./nghe_viec.js'); // chiêu thêm, hội, khu tập, bạn tập, nhiệm vụ của từng nghề
  Object.assign(TM.HOI, VN.HOI_MOI); if (!NV.PHU.some(p => p.nghe)) NV.PHU.push(...VN.PHU);
  const SO_TRAN = [0, 2, 4, 5, 4, 1], MUC = [0, 30, 44, 56, 64, 56], TANG = .7; // số trận mỗi chặng (đủ 15 trước Cuối đời), sức đối thủ của chặng, và phần đối thủ mạnh theo tôi (có tiếng thì người giỏi hơn tìm tới)
  const SI = { TL: 0, TT: 1, YC: 2, KL: 3, GT: 4, SM: 5 };
  const CHI = ['Thể lực', 'Trí tuệ', 'Ý chí', 'Khéo léo', 'Giao tiếp', 'Sức mạnh'];
  // hai bảng: chiến đấu (đột phá được qua 100) và xã hội (Giao tiếp, Tiền bạc, Địa vị, Uy tín: 100 là hết)
  const HIEN = [5, 0, 1, 2, 3, 4], tranChi = (L, i) => i === 4 ? 100 : 100 + 10 * L.cap + 20 * ((L.bac || 1) - 1);
  const CHANG = ['Thơ ấu', 'Thiếu niên', 'Trưởng thành', 'Trung niên', 'Cuối đời'];
  const NUOC = { 'Elvar': 30, 'Tháp Bạc': 15, 'Solenne': 25, 'Varo': 15, 'Đất Tro': 15 };
  const TOC = ['Người', 'Elf', 'Lùn', 'Thú nhân', 'Ma tộc', 'Con lai'];
  const TEN_TOC = { 'Lùn': 'Người lùn' };
  const NTOC = { 'Elvar': [82, 4, 6, 5, 0, 3], 'Tháp Bạc': [70, 18, 3, 2, 1, 6], 'Solenne': [88, 3, 2, 4, 0, 3], 'Varo': [60, 5, 12, 12, 3, 8], 'Đất Tro': [40, 1, 2, 7, 40, 10] };
  const GOC = { 'Người': [30, 30, 30, 30, 30, 30], 'Elf': [20, 40, 30, 40, 25, 20], 'Lùn': [40, 30, 45, 40, 15, 40], 'Thú nhân': [50, 15, 30, 40, 20, 50], 'Ma tộc': [35, 35, 20, 30, 30, 35] };
  const HS = { 'Người': [1, 1, 1, 1, 1, 1], 'Elf': [.6, 1.4, 1, 1.3, .8, .6], 'Lùn': [1.2, .9, 1.4, 1.3, .6, 1.2], 'Thú nhân': [1.5, .6, 1, 1.3, .8, 1.5], 'Ma tộc': [1.1, 1.3, .6, 1, 1.1, 1.1] };
  const TUOI = { 'Người': [0, 13, 18, 36, 56, 72], 'Elf': [0, 41, 61, 201, 321, 400], 'Lùn': [0, 21, 31, 101, 161, 200], 'Thú nhân': [0, 9, 13, 29, 43, 60], 'Ma tộc': [0, 13, 20, 71, 121, 150] };
  const NHU = { 'Hội đồng': 'QT', '3–5 vòng': 'TN', '1–2 vòng': 'TD', 'Không vòng': 'DD', 'Chức sắc cao': 'QT', 'Phục vụ đền': 'TN', 'Tín đồ thường': 'TD', 'Trẻ đền nuôi': 'TD', 'Dị giáo': 'DD', 'Nhà buôn lớn': 'QT', 'Thương nhân, thợ': 'TN', 'Thủy thủ, lính thuê': 'TD', 'Nô lệ trả nợ': 'DD', 'Gia tộc cầm quyền': 'QT', 'Chiến binh tro': 'TD', 'Dân tro': 'DD', 'Kẻ lai': 'DD' };
  const TEN_CLS = { QT: 'quý tộc', TN: 'thương nhân', TD: 'thường dân', DD: 'dân đen' };
  const TIEN = { QT: 80, TN: 60, TD: 30, DD: 10 }, DIA = { QT: 80, TN: 55, TD: 30, DD: 10 };
  const MANA = { 'Người': [15, 35, 35, 12, 3], 'Elf': [5, 25, 40, 22, 8], 'Lùn': [15, 40, 35, 8, 2], 'Thú nhân': [10, 35, 40, 13, 2], 'Ma tộc': [5, 30, 40, 18, 7] };
  const TEN_MANA = ['không cảm nhận được', 'yếu', 'thường', 'mạnh', 'hiếm'], HS_MANA = [0, .6, 1, 1.5, 2];
  const THUOC = [['Lửa', 22], ['Nước', 22], ['Gió', 20], ['Đất', 22], ['Ánh sáng', 9], ['Bóng tối', 5]];
  const TEN_GIFT = { khong: null, suc_voc: 'khỏe hơn người', kheo_tay: 'khéo tay', tri_nho: 'nhớ giỏi', an_noi: 'có duyên ăn nói', giong_hat: 'giọng hát hay', phep: 'mắt nhìn mana', may_man: 'may mắn kỳ lạ' };
  const GIFT_CHI = { suc_voc: 5, tri_nho: 1, kheo_tay: 3, an_noi: 4 };
  const LUOT = [4, 6, 10, 8, 3];
  const GAN = ['cha_me', 'anh_em', 'con', 'nguoi_yeu', 'ban', 'dong_doi', 'thay'];
  const P = ['kieu', 'chan', 'muu', 'manh', 'lac', 'than'];
  const H_T = 13, D_T = 5, NOI_W = 2.5, GRIP_T = 4, BOND_T = 3;
  const TEN = {
    'Elvar': ['Maren', 'Tobin', 'Alys', 'Edric', 'Rowan', 'Isolde', 'Hugh', 'Wenna', 'Osric', 'Mabel'], 'Tháp Bạc': ['Ilya', 'Saren', 'Corin', 'Neva', 'Lirien', 'Orsel', 'Tamis', 'Vael'],
    'Solenne': ['Odette', 'Luc', 'Mirelle', 'Benoit', 'Colette', 'Remy', 'Agnes', 'Pascal'], 'Varo': ['Dario', 'Nella', 'Bruno', 'Tessa', 'Matteo', 'Gisla', 'Orso', 'Livia'],
    'Đất Tro': ['Vesk', 'Rhea', 'Kaelen', 'Sorne', 'Ashka', 'Dren', 'Mirra', 'Tolv'] };
  // tên con gái, để gọi cho đúng cậu hay cô
  const TEN_NU = 'Maren Alys Isolde Wenna Mabel Saren Neva Lirien Tamis Odette Mirelle Colette Agnes Nella Tessa Gisla Livia Rhea Ashka Mirra Sorne'.split(' ');
  // đổi câu nhắc người không có, và số năm tính tới bây giờ
  const dungDoi = (s, L) => L ? NN.suaNam(NN.sua(s, L), namNay(L)) : s;
  const laNu = ten => TEN_NU.includes(ten);
  // người gặp trong chuyện này là nữ hay nam: bạn bên sông thì theo đúng người ấy, còn lại cố định theo từng đời và từng chuyện
  const VOI_SONG = /^(C2|C3|C5|C6|C7|C8|C9|C10|B8|B5|106|H2|H6|207|306)$/;
  function nuTrong(L, id) { if (id === '111') return true; if (VOI_SONG.test(id) && L.songNu != null) return !!L.songNu; let h = 7; for (const x of L.ten + id) h = (h * 33 + x.charCodeAt(0)) >>> 0; return (h >>> 3) % 2 === 1; }
  const tenSong = L => L.songTen || (L.nguoi.find(x => x.song) || {}).ten || 'người ấy';
  function xung(s, L, id) { s = dungDoi(s, L); if (!s || s.indexOf('{') < 0) return s; if (s.indexOf('{song}') >= 0) { const t = tenSong(L); s = s.replace(/\{song\}/g, t); s = s.charAt(0).toUpperCase() + s.slice(1); } const nu = nuTrong(L, id), ay = nu ? 'cô ấy' : 'cậu ấy', be = nu ? 'cô bé' : 'cậu bé', H = x => x.charAt(0).toUpperCase() + x.slice(1); return s.replace(/\{ay\}/g, ay).replace(/\{Ay\}/g, H(ay)).replace(/\{be\}/g, be).replace(/\{Be\}/g, H(be)); }
  // bậc: [chỉ số chính, Khéo léo, Ý chí]
  // điều kiện lên cấp: chỉ số chính, chỉ số đỡ, Khéo léo, chỉ số phụ. Kỵ sĩ: Sức mạnh, Thể lực, Khéo léo, Ý chí. Pháp sư: Trí tuệ, Ý chí, Khéo léo, Thể lực
  const BAC = [null, [20, 0, 0, 0], [30, 20, 20, 0], [40, 30, 30, 20], [55, 40, 40, 30], [70, 50, 50, 40], [85, 60, 60, 50], [88, 70, 70, 60], [92, 80, 80, 70], [95, 95, 90, 90], [95, 95, 95, 95]], CAP_MAX = 10, NAM_CAP = { aura: 1, vong: 5, than: 1 }, CAN_CAP = { aura: [5, 0, 3, 2], vong: [1, 2, 3, 0], than: [5, 0, 3, 2] };
  const THEO = [1, 2, 3, 4, 5].map(s => DL.EV.filter(e => e.st === s && !e.req.dominant));
  const TIM = {}; DL.EV.forEach(e => TIM[e.id] = e);
  // sự kiện biết tới nhiệm vụ chính của đời này: câu nhắc, và lời thay ở chỗ dễ kể ngược (bảng SK trong nhiem_vu.js)
  { const thay = (goc, ds, o) => ds.map(([k, a, b]) => { if (!goc.includes(a)) throw Error('không thấy câu gốc ở ' + o); return [k, goc.replace(a, b)]; });
    for (const id in NV.SK) { const e = TIM[id], x = NV.SK[id]; e.nhac = (x.nhac || []).concat(e.nhac || [], x.sau || []); if (x.ke) e.ke_neu = thay(e.ke, x.ke, id).concat(e.ke_neu || []); for (const i in x.ra || {}) e.ch[i].ra_neu = thay(e.ch[i].ra, x.ra[i], id + ':' + i).concat(e.ch[i].ra_neu || []); } }

  let R = Math.random;
  const datNgauNhien = f => { R = f; };
  const hat = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const chon = a => a[Math.floor(R() * a.length)];
  const nguyen = (a, b) => a + Math.floor(R() * (b - a + 1));
  function can(a, w) { let t = w.reduce((x, y) => x + y, 0), r = R() * t; for (let i = 0; i < a.length; i++) { r -= w[i]; if (r < 0) return a[i]; } return a[a.length - 1]; }
  const canO = o => can(Object.keys(o), Object.values(o));

  const taoTheGioi = () => ({ v: 1, kiep: 0, nam: 300, trace: [], uoc: [], mm: [], ma: false, H: 0, D: 0, state: null, hell: false, doi: [], mo: [], diem: 0, gap: [], daSong: [] });

  // ---------- sinh ra ----------
  function sinh(w, nguyen_) {
    let nuoc = canO(NUOC); if (w.hell && R() < (w.state === 'lat_than' ? .85 : .6)) nuoc = 'Đất Tro';
    if (nguyen_ && nguyen_.nuoc) nuoc = nguyen_.nuoc;
    let toc = can(TOC, NTOC[nuoc]); if (nguyen_ && nguyen_.toc) toc = nguyen_.toc;
    const L = { co: {}, nguon: {}, nguoi: [], daCo: {}, mat: {}, p: { kieu: 0, chan: 0, muu: 0, manh: 0, lac: 0, than: 0 }, tang: [], them: [0, 0, 0, 0, 0, 0], ta: 0, grip: 0, ngolo: 0, soChon: 0, no: 0, prof: null, khoa: null, nhat: [], xong: {}, tran: 0, thuong: 0, duong: null, cap: 0, thanh: 0, chet: null, st: 0, buoc: 0, honChin: w.honChin ? 1 : 0, hon: w.hon || 0, van: 0, vanDa: [] };
    let hiem = NUOC[nuoc] / 100 * NTOC[nuoc][TOC.indexOf(toc)] / 100;
    let vung, vitri, cls;
    if (nuoc === 'Elvar') { const k = Object.keys(DL.ELVAR); vung = can(k, k.map(x => DL.ELVAR[x][0])); const c = ['QT', 'TN', 'TD', 'DD'], pr = DL.ELVAR[vung][1]; cls = can(c, pr); vitri = cls; hiem *= DL.ELVAR[vung][0] / 100 * pr[c.indexOf(cls)] / 100; }
    else { const v = can(DL.VUNG[nuoc], DL.VUNG[nuoc].map(x => x[1])); vung = v[0]; vitri = canO(v[2]); cls = NHU[vitri]; if (vitri === 'Trẻ đền nuôi') L.co.den_nuoi = 1; hiem *= v[1] / 100 * v[2][vitri] / 100; }
    const nua = toc === 'Con lai' ? chon(['Elf', 'Lùn', 'Thú nhân', 'Ma tộc']) : toc;
    let goc = GOC[nua].slice(); if (toc === 'Con lai') goc = goc.map((x, i) => (x + 30) / 2);
    const gift = can(DL.GIFTS.map(x => x[0]), DL.GIFTS.map(x => x[1])); if (gift in GIFT_CHI) goc[GIFT_CHI[gift]] += 20;
    const nha = vitri === 'Trẻ đền nuôi' ? (R() < .7 ? 'mo_coi' : 'bo_roi') : can(DL.NHA.map(x => x[0]), DL.NHA.map(x => x[1])); hiem *= DL.NHA.find(x => x[0] === nha)[1] / 100;
    const gioi = R() < .5 ? 'nữ' : 'nam', mana = can([0, 1, 2, 3, 4], MANA[nua]);
    Object.assign(L, { ten: chon(TEN[nuoc].filter(x => laNu(x) === (gioi === 'nữ'))), gioi, nuocSinh: nuoc, vungSinh: vung, vung, toc, nua, vitri, cls, goc, gift, nha, mana, thuoc: can(THUOC.map(x => x[0]), THUOC.map(x => x[1])), hiem, tien: TIEN[cls], dia: Math.max(0, DIA[cls] - (toc === 'Con lai' ? 15 : 0)), uy: 30, mo: {} });
    if (nha === 'du' || nha === 'mot') them(L, 'cha_me');
    else if (nha === 'mo_coi') { L.co.mo_coi = 1; if (R() < .5) L.co.den_nuoi = 1; } else L.co.bo_roi = 1;
    if (nha !== 'bo_roi' && R() < .7) them(L, 'anh_em');
    if (toc === 'Thú nhân' && R() < .25) L.co.rang_bac = 1;
    const goc2 = Object.keys(TM.THE).filter(k => TM.THE[k].toc === nua); if (goc2.length && R() < (toc === 'Con lai' ? .05 : .1)) { L.the = chon(goc2); const c = TM.THE[L.the].chi; if (c) L.goc[c[0]] += c[1]; if (L.the === 'mat_hoang') L.uy -= 15; hiem *= .05; L.hiem = hiem; }
    L.tui = []; L.mac = {}; L.hoi = []; L.bac = 1; L.nhanh = null; L.namSinh = w.nam; L.gan = ganNha(vung);
    return L;
  }
  function ganNha(v) { const a = DL.NHAN[v]; return Object.keys(DL.NHAN).filter(k => k !== v && DL.NHAN[k].nuoc === a.nuoc).sort((x, y) => cach(v, x) - cach(v, y)).slice(0, 2); }
  const cach = (a, b) => Math.hypot(DL.NHAN[a].x - DL.NHAN[b].x, DL.NHAN[a].y - DL.NHAN[b].y);

  // ---------- con người trong đời ----------
  const con = (L, b) => L.nguoi.some(n => n.loai === b);
  const soGan = L => GAN.filter(b => L.nguoi.some(n => n.loai === b && !n.bo)).length; // n.bo: người tôi cưới rồi bỏ mặc
  function them(L, b, song, nu) {
    const ds = TEN[L.nuocSinh || 'Elvar'], dung = L.nguoi.map(n => n.ten).concat(L.nv ? L.nv.ten : [], L.banTap ? L.banTap.ten : [], L.ten), hop = o => chon(o.filter(x => !dung.includes(x) && (nu == null || laNu(x) === nu)));
    const ten = b === 'cha_me' ? L.nha === 'mot' ? 'Cha' : 'Cha mẹ' : b === 'anh_em' ? 'Anh chị em' : hop(ds) || hop(Object.values(TEN).flat()) || chon(ds); // tên trong nước đã hết thì là người nước khác
    const n = { loai: b, ten, sau: 0 }; if (song) { n.song = 1; L.songNu = laNu(ten) ? 1 : 0; L.songTen = ten; } L.nguoi.push(n); L.daCo[b] = 1; return n;
  }
  const tenNguoi = n => n.ten;
  const giua = n => /^(Cha|Cha mẹ|Anh chị em)$/.test(n.ten) ? n.ten.toLowerCase() : n.ten;
  function mat(L, b, ai) { // ai: đúng người ấy, không để máy chọn
    // người của nhiệm vụ chính không bị chuyện khác lấy mất, trừ khi là người yêu (chia tay thì n.xa, lời Cuối đời đổi theo)
    let ds = L.nguoi.filter(n => n.loai === b && !n.nv); if (!ds.length && b === 'nguoi_yeu') ds = L.nguoi.filter(n => n.loai === b); if (!ds.length) return null; if (ds[0].nv && L.nv) L.nv.xa = 1;
    ds.sort((x, y) => (x.song || 0) - (y.song || 0) || x.sau - y.sau); const n = ai || ds[0];
    L.nguoi.splice(L.nguoi.indexOf(n), 1); L.mat[b] = 1; if (L.nhanh === 'Hổ' && R() < .4) { L.co.con_thu = 1; L.nguon.con_thu = L.nhat.length; } if (L.nhanh === 'Sói') L.them[2] -= 10; return n;
  }
  // chuyện làm mất một người mà quanh tôi chỉ còn người của nhiệm vụ chính thì chưa tới lúc kể
  const chiConNv = (L, b) => b !== 'nguoi_yeu' && con(L, b) && !L.nguoi.some(n => n.loai === b && !n.nv);
  const matDuoc = (L, e) => !e.ch.some(c => (c.lose || []).some(b => chiConNv(L, b)));
  // ---------- chỉ số ----------
  const dangMac = L => Object.values(L.mac || {}).filter(Boolean), moiDo = L => (L.tui || []).concat(dangMac(L));
  // đồ có ô mặc (V.o) thì phải mặc lên người mới có tác dụng; đồ dùng thường thì chỉ cần nằm trong túi
  const coDo = (L, k) => moiDo(L).includes(k), trongHoi = (L, k) => (L.hoi || []).find(h => h.id === k);
  const congDo = (L, i) => dangMac(L).reduce((t, k) => { const c = TM.VAT[k].chi; return c && c[0] === i ? t + c[1] : t; }, 0);
  const doiUy = (L, x) => { if (x > 0 && (L.the === 'bong_day' || L.nhanh === 'Bóng xám')) x = Math.ceil(x / 2); if (x < 0 && L.prof === 'gian_diep') x = Math.round(x * (1 - .25 * NGH.bac(L))); L.uy = Math.max(0, Math.min(100, L.uy + x)); return x; };
  const giap = L => dangMac(L).reduce((t, k) => t + (TM.VAT[k].giap || 0), 0) + (L.prof === 'tho_ren' ? NGH.bac(L) : 0), GIAP_DAY = 7;
  const chiuDung = L => (L.the === 'xuong_da' || L.nhanh === 'Núi' ? 4 : 3) + (giap(L) >= GIAP_DAY ? 1 : 0);
  const M = [.6, .85, 1, 1, 1], AD = [0, 0, 0, 8, 12];
  const chiSo = (L, i) => { const s = Math.max(0, L.st - 1); return Math.max(0, Math.min(tranChi(L, i), Math.round(L.goc[i] * M[s] + AD[s] + L.them[i] + congDo(L, i) + (L.nhieu ? L.nhieu[i] : 0) - (i === 0 ? L.thuong * 5 : 0)))); };
  const heSo = (L, i) => {
    let h = L.toc === 'Con lai' ? (HS[L.nua][i] + 1) / 2 : HS[L.nua][i];
    if (L.the === 'tay_lo' && i === 3) h *= 1.5; if (L.the === 'xuong_nhe' && i === 0) h *= .7;
    if (L.nhanh) { if (L.nhanh === 'Ưng' && i === 0) h *= .7; else if (TM.NHANH[L.nhanh].can.flat().includes(i)) h *= 2; } return h;
  };
  const troi = L => { const m = Math.max(...P.map(k => L.p[k])), top = P.filter(k => L.p[k] === m); for (let i = L.tang.length - 1; i >= 0; i--) if (top.includes(L.tang[i])) return L.tang[i]; return top[0]; };

  // ---------- điều kiện ----------
  function ok(r, L, w) {
    const nuoc = DL.NHAN[L.vung].nuoc;
    if ('kiep_min' in r && w.kiep < r.kiep_min) return false;
    if ('kiep_max' in r && w.kiep > r.kiep_max) return false;
    if ('state' in r && w.state !== r.state) return false;
    if (r.uoc && !w.uoc.includes(r.uoc)) return false;
    if (r.ma_gop && !w.ma) return false;
    if (r.coprof && !L.prof) return false;
    if (r.cls && !r.cls.includes(L.cls)) return false;
    if (r.region && !r.region.includes(L.vung)) return false;
    if (r.vung && !r.vung.includes(L.vung)) return false;
    if (r.nuoc && !r.nuoc.includes(nuoc)) return false;
    if (r.toc && !r.toc.includes(L.toc)) return false;
    if (r.nhanh && !r.nhanh.includes(L.nhanh)) return false;
    if (r.gift && !r.gift.includes(L.gift)) return false;
    if (r.flags && !r.flags.every(f => L.co[f])) return false;
    if (r.noflags && r.noflags.some(f => L.co[f])) return false;
    if (r.anyflags && r.anyflags.length && !r.anyflags.some(f => L.co[f])) return false;
    if (r.bonds && !r.bonds.some(b => con(L, b))) return false;
    if ('bonds_min' in r && soGan(L) < r.bonds_min) return false;
    if (r.prof && !r.prof.includes(L.prof)) return false;
    if ('ta_min' in r && L.ta < r.ta_min) return false;
    if (r.song && !L.nguoi.some(x => x.song)) return false;
    if (r.noprof && L.prof) return false;
    if (r.trace && !w.trace.includes(r.trace)) return false;
    if (r.pmin && !Object.keys(r.pmin).every(k => L.p[k] >= r.pmin[k])) return false;
    if (r.dominant && r.dominant !== L.khoa) return false;
    if (r.any && !r.any.some(x => ok(x, L, w))) return false;
    if (r.hoac && !r.hoac.some(x => ok(x, L, w))) return false;
    return true;
  }
  function dung(d, L, w) {
    if (d.includes('&')) return d.split('&').every(x => dung(x, L, w));
    if (d[0] === '!') return !dung(d.slice(1), L, w);
    if (!d.includes(':')) return !!L.co[d];
    const [a, b] = d.split(':'); if (a === 'nv') { const n = L.nv, [id, kq] = b.split('.'); return !!n && n.bao >= 2 && (id === '*' || id === n.id) && (!kq || kq === (n.kq || 'cho')); }
    return a === 'con' ? con(L, b) : a === 'mat' ? !!L.mat[b] : a === 'nghe' ? L.prof === b : a === 'uoc' ? w.uoc.includes(b) : w.mm.includes(b);
  }
  const coNv = (t, L) => t && L.nv && t.includes('{ten}') ? nvChu(t, L) : t; // câu có tên người của nhiệm vụ
  // câu nhắc: câu đầu tiên đúng điều kiện; tu = vị trí sự kiện đã gieo ra nó trong nhật ký
  function nhac(e, L, w) { const n = e.nhac.find(x => dung(x[0], L, w)); if (!n) return null; const f = n[0].split('&').find(x => x[0] !== '!' && !x.includes(':')); return { cau: coNv(n[1], L), tu: f && f in L.nguon ? L.nguon[f] : null, kiepTruoc: /^(uoc|mm):/.test(n[0]) }; }
  // lời thay theo hoàn cảnh: dòng đầu tiên đúng điều kiện
  const loiKe = (e, L, w) => coNv((((e.ke_neu || []).find(x => dung(x[0], L, w))) || [0, e.ke])[1], L), loiRa = (c, L, w) => coNv((((c.ra_neu || []).find(x => dung(x[0], L, w))) || [0, c.ra || ''])[1], L), ketSong = (L, w) => { if (!L.co.ban_tu_nho) return ''; const x = BS.KET_SONG.find(x => dung(x[0], L, w)); return x ? xung(x[1], L, 'C10') : ''; };
  function noi(e, L, w) {
    const r = e.req; if (r.flags || r.trace || r.prof || r.dominant || r.uoc || r.pmin || r.state || (r.anyflags && r.anyflags.length)) return true;
    return Object.keys(e.wmod).some(f => L.co[f] || w.mm.includes(f)) || e.nhac.some(x => !x[0].startsWith('nv:*') && dung(x[0], L, w));
  }
  function nang(e, L, w) {
    const nuoc = DL.NHAN[L.vung].nuoc, co = k => k === nuoc || k === L.toc || k === L.vung || k === L.vitri || k === L.cls || k === L.gift || k === L.prof || L.co[k] || w.mm.includes(k);
    let x = e.w; for (const k in e.wmod) if (co(k)) x *= e.wmod[k]; return noi(e, L, w) ? x * NOI_W : x;
  }
  const NHOM = { cha_me: 'cha mẹ', anh_em: 'anh chị em', con: 'con', nguoi_yeu: 'người thương', ban: 'bạn', dong_doi: 'đồng đội', thay: 'thầy' };
  // null = mở; chuỗi = lý do khóa
  const XH = { tien: 'Tiền bạc', dia: 'Địa vị', uy: 'Uy tín' }, giaTri = (L, k) => k in XH ? L[k] : chiSo(L, SI[k]), tenSo = k => XH[k] || CHI[SI[k]];
  function khoa(c, L, w) {
    if (c.req && !ok(c.req, L, w)) return liDo(c.req);
    if (c.loai === 'nho' && !c.ai.some(b => con(L, b))) return 'cần còn ' + (new Set(c.ai).size >= 6 ? 'một người thân hoặc bạn' : [...new Set(c.ai)].map(b => NHOM[b]).join(' hoặc '));
    if (c.nguong) { const [k, m] = c.nguong, x = giaTri(L, k); return x >= m ? null : `cần ${tenSo(k)} ${m}, đang có ${x}`; }
    return null;
  }
  function liDo(r) {
    if (r.hoac) return 'chỉ ai ở Đất Tro, hoặc đã từng dính tới bóng tối';
    const f = (r.flags || []).concat(r.anyflags || []); if (f.length) return 'chỉ khi ' + f.map(x => DL.CO[x]).join(' hoặc ');
    if (r.bonds) return 'cần còn ' + [...new Set(r.bonds)].map(b => NHOM[b]).join(' hoặc ');
    if (r.prof) return 'chỉ ai làm nghề ' + r.prof.map(x => DL.NG[x]).join(' hoặc '); if (r.gift) return 'chỉ ai có mắt nhìn mana'; return 'chưa đủ điều kiện';
  }

  // ---------- nhịp một chặng: sự kiện (S) xen với lượt đi (L) ----------
  function vaoChang(L, w) {
    L.st++; if (L.thuong && L.st > 1) L.thuong--; L.xong = {}; L.oSK = 0; L.oLuot = 0; const k = DL.K[L.st - 1], n = LUOT[L.st - 1]; L.nhip = [];
    for (let i = 0; i < k; i++) { L.nhip.push('S'); const x = Math.floor(n * (i + 1) / k) - Math.floor(n * i / k); for (let j = 0; j < x; j++) L.nhip.push('L'); }
    if (L.st === 5) L.nhip = L.the === 'than_ben' ? ['L', 'L', 'S'] : ['L', 'L', 'L', 'S']; if (L.st === 5) { L.thoLuot = thoLuot(L); L.nhip.splice(L.nhip.length - 1, 0, ...Array(L.thoLuot).fill('L')); }
    L.buoc = 0; { const m = HA.MAY[L.st] || 0, d = L.nhip.length; L.am = Array.from({ length: m }, (_, i) => Math.max(1, Math.round(d * (i + 1) / (m + 1)))); }
    if (L.st === 3 && !L.prof) { if (L.co.nha_hoi_tho) L.prof = 'phap_su'; else if (L.co.hoc_vien_tro) L.prof = 'linh'; if (L.prof && !coDo(L, TM.DO_NGHE[L.prof])) nhanDo(L, TM.DO_NGHE[L.prof], `Nghề ${DL.NG[L.prof]} trao cho`); }
    if (L.st === 4) L.khoa = troi(L);
    // bí mật của đời này: chưa gỡ cái nào thì gặp cái ấy trước. Tới gần cuối chặng, để câu hỏi treo sang chặng sau
    if (L.st === 1 && !L.bm) { // bí mật riêng của tộc mình chưa gỡ thì gặp trước; rồi tới bí mật chung
      const g = w.giai || [], hop = (b, t) => b.toc === t && (!b.nha || b.nha.includes(L.nha)), moi = b => !g.includes(b.id) && b.id !== w.bmCuoi, rieng = BM.DS.filter(b => hop(b, L.toc) && moi(b)), chung = BM.DS.filter(b => !b.toc && moi(b)), ds = rieng.length ? rieng : chung.length ? chung : BM.DS.filter(b => (!b.toc || hop(b, L.toc)) && b.id !== w.bmCuoi); L.bm = { id: chon(ds).id, ch: {}, xong: 0 }; w.bmCuoi = L.bm.id; }
    nvChang(L, w); if (!L.bl && L.st <= 2) blMo(L, w);
    { const d = L.nhip.length, m = SO_TRAN[L.st]; L.tranB = Array.from({ length: m }, (_, i) => Math.max(1, Math.round(d * (i + .6) / m))); }
    L.bmB = L.st === 5 ? 1 : Math.max(1, Math.round(L.nhip.length * (L.st === 4 ? .6 : .8)));
  }
  // thời thơ ấu đi từ 5 tuổi (năm năm đầu nằm ở be.js). tuoiNguoi: tuổi quy ra tuổi người, để chuyện nào hợp tuổi nấy
  const quaTho = L => L.st === 1 ? Math.min(1, Math.max(0, L.buoc - 1) / L.nhip.length) : 1, tuoiNguoi = L => 5 + 8 * quaTho(L);
  const tuoi = L => { if (!L.st) return [0, 1, 2, 5, 5][L.be || 0]; if (L.st === 1) { const t = TUOI[L.toc === 'Con lai' ? 'Người' : L.toc][1], c = L.toc === 'Con lai' ? (t + TUOI[L.nua][1]) / 2 : t; return Math.round(5 + (c - 1 - 5) * quaTho(L)); } const t = TUOI[L.toc === 'Con lai' ? 'Người' : L.toc], a = t[L.st - 1], b = t[L.st]; const x = L.toc === 'Con lai' ? TUOI[L.nua] : t, a2 = (a + x[L.st - 1]) / 2, b2 = (b + x[L.st]) / 2; if (L.st === 5) { const n = L.neo || { b: 0, t: a2 }, end = Math.max(n.t, b2 + themNam(L)); return Math.round(n.t + (end - n.t) * Math.min(1, Math.max(0, (L.buoc + .5 - n.b) / (L.nhip.length + 1 - n.b)))); } return Math.max(0, Math.round(a2 + (b2 - a2) * Math.min(1, (L.buoc + .5) / (L.nhip.length + 1)))); };
  // ---------- tuổi thọ: tính bằng phần trăm trên tuổi thọ của tộc ----------
  const thoGoc = L => { const t = x => TUOI[x][5]; return L.toc === 'Con lai' ? Math.round((t('Người') + t(L.nua)) / 2) : t(L.toc); };
  const thoNguon = L => { const c = Math.max(L.capTho || 0, L.cap || 0), d = L.duong || 'aura', a = c >= 9 ? 100 : TT.CAP[c] * TT.DUONG[d], ra = []; if (a) ra.push([TT.TEN[d], a]); if (L.phepTho) ra.push([TT.PHEP.ten, L.phepTho * TT.PHEP.them]); const u = (L.uong || []).reduce((t, k) => t + TT.THUOC[k].tho, 0); if (u) ra.push(['Thuốc', u]); return ra; };
  const dauY = y => (y > 0 ? "+" : "−") + Math.abs(y);
  const themPhan = L => thoNguon(L).reduce((t, x) => t + x[1], 0) * (L.chiaTho ? .5 : 1), themNam = L => Math.round(thoGoc(L) * themPhan(L) / 100);
  const thoLuot = L => Math.min(3, Math.floor(themPhan(L) / 14)); // sống thêm thì có thêm lượt ở Cuối đời
  function doiTho(L, f) { // f làm thay đổi tuổi thọ. Neo tuổi lại trước, để tuổi không nhảy lùi hay vọt tới
    const t = tuoi(L), a = themNam(L); f(); if (L.st === 5) { L.neo = { b: L.buoc + .5, t }; const S_ = L.nhip.lastIndexOf('S'); while (L.buoc <= S_ && (L.thoLuot || 0) < thoLuot(L)) { L.nhip.splice(L.nhip.lastIndexOf('S'), 0, 'L'); L.thoLuot = (L.thoLuot || 0) + 1; } while ((L.thoLuot || 0) > thoLuot(L)) { const i = L.nhip.lastIndexOf('L'); L.thoLuot--; if (i >= L.buoc) L.nhip.splice(i, 1); } } return themNam(L) - a;
  }
  const phepTho = L => { if (L.duong !== 'vong' || L.cap < TT.PHEP.cap || L.st < TT.PHEP.st || L.cap >= 9) return null; return { xong: L.phepSt === L.st, tiLe: Math.min(90, Math.round(30 + chiSo(L, 1) * .4 + L.cap * 3)), nam: Math.round(thoGoc(L) * TT.PHEP.them / 100) }; };
  function lamPhepTho(L) {
    const p = phepTho(L); if (!p || p.xong) return null; L.phepSt = L.st;
    if (R() * 100 >= p.tiLe) { L.grip++; const y = cong(L, 0, -6); return `${TT.PHEP.hong} Thể lực ${dauY(y)}.`; }
    const n = doiTho(L, () => { L.phepTho = (L.phepTho || 0) + 1; }), c = L.nhat.filter(x => x.ten && x.st < L.st), y = cong(L, 2, -3); return `${TT.PHEP.duoc} Tôi sống thêm khoảng ${n} năm.${c.length ? ` Chỉ có điều, tôi không còn nhớ rõ chuyện “${chon(c).ten}” nữa.` : ''} Ý chí ${dauY(y)}.`;
  }
  // chuyện chỉ gặp khi sống lâu hơn người bên cạnh
  const thoNguoi = L => { const ds = L.nguoi.filter(n => n.loai !== 'cha_me' && !n.nv); return ds.sort((a, b) => (b.song || 0) - (a.song || 0) || (a.loai === 'anh_em') - (b.loai === 'anh_em') || b.sau - a.sau)[0]; };
  function thoChuyen(L) { if (L.st !== 5 || L.buoc < 1) return null; const da = L.thoDa || [], i = TT.CHUYEN.findIndex((c, i) => !da.includes(i) && themPhan(L) >= c.can && L.buoc >= 1 + 2 * i && (i || thoNguoi(L))); if (i < 0) return null; const n = i ? null : thoNguoi(L); return { kieu: 'tho', i, ten: n ? n.ten : '' }; }
  const thoChu = (s, b) => { const t = b.ten ? giua({ ten: b.ten }) : ''; return s.replace(/\{Ten\}/g, t.charAt(0).toUpperCase() + t.slice(1)).replace(/\{ten\}/g, t); };
  function thoChon(L, b, i) {
    const C = TT.CHUYEN[b.i], c = C.ch[i], ra = []; L.thoDa = (L.thoDa || []).concat(b.i); const n = L.nguoi.find(x => x.ten === b.ten && !x.nv); apDung(L, c[2].split(' '), ra);
    if (c[3] === 'chia') { const x = doiTho(L, () => { L.chiaTho = 1; }); if (n) n.sau = (n.sau || 0) + 2; ra.push(`Tôi cho đi khoảng ${-x} năm.`); }
    if (c[3] === 'mat' && n) { mat(L, n.loai, n); ra.push(`${n.ten} không còn bên tôi.`); }
    return { ten: C.ten, chon: thoChu(c[0], b), ke: thoChu(c[1], b), ra };
  }
  // ---------- vận may: mười nơi, mỗi nơi vài chục năm mở một lần ----------
  const namNay_ = L => L.namSinh + tuoi(L), vmSo = w => { const v = w.vm = w.vm || { off: {}, biet: [], de: {} }; VM.DS.forEach(d => { if (v.off[d.id] == null) v.off[d.id] = Math.floor(R() * d.chu); }); return v; };
  const vmMod = (w, d, y) => (((y - vmSo(w).off[d.id]) % d.chu) + d.chu) % d.chu, vmKe = (w, d, y) => { const m = vmMod(w, d, y); return m < VM.MO ? y : y + d.chu - m; };
  const vmBuoc = L => { const t = TUOI[L.toc === 'Con lai' ? L.nua : L.toc]; return Math.min(8, Math.max(1, Math.round((t[L.st] - t[L.st - 1]) / L.nhip.length))); }; // tộc sống lâu thì mỗi lượt trôi nhiều năm hơn
  function vmNho(L, w) { // những nơi linh hồn còn nhớ, sắp theo năm mở gần nhất
    if (!L.st || (L.vanDa || []).length >= 3) return []; const y = namNay_(L), het = L.namSinh + thoGoc(L) + themNam(L); return vmSo(w).biet.filter(id => !(L.vanDa || []).includes(id)).map(id => { const d = VM.DS.find(x => x.id === id), n = vmKe(w, d, y); return { d, nam: n, tuoi: n - L.namSinh, mo: n === y, kip: n <= het }; }).filter(x => x.kip).sort((a, b) => a.nam - b.nam);
  }
  const vmChu = (s, b) => s.replace(/\{Ai\}/g, b.ai).replace(/\{ai\}/g, b.ai).replace(/\{noi\}/g, DL.NHAN[VM.DS.find(d => d.id === b.id).vung].ten);
  function vmToi(L, w) {
    if (L.st < 2 || !L.tp || L.cap >= 10) return null; L.vanDa = L.vanDa || []; const o = L.vanNo; if (o && (L.st > o.st || L.oLuot >= o.o + 4)) return { kieu: 'van2', id: o.id, ai: o.ai, biet: o.biet };
    const d = VM.DS.find(x => x.vung === L.vung && !L.vanDa.includes(x.id)); if (!d || L.nhip[L.buoc] !== 'L' || L.vanDa.length >= 3) return null; const y = namNay_(L), n = vmBuoc(L); let mo = false; for (let i = 0; i < n; i++) if (vmMod(w, d, y - i) < VM.MO) mo = true; if (!mo) return null;
    const dung_ = L.nguoi.map(n => n.ten).concat(L.ten); return { kieu: 'van', id: d.id, ai: chon(VM.TEN.filter(x => !dung_.includes(x))), biet: vmSo(w).biet.includes(d.id), khac: w.vm.de[d.id] === 'nhuong' };
  }
  function vmChon(L, w, b, i) { // 0 lấy trước, 1 chia nhau, 2 nhường
    const d = VM.DS.find(x => x.id === b.id), v = vmSo(w), ra = [], them1 = (x, a, c) => { L.van = (L.van || 0) + x; if (L.duong && L.thanh < 100) { const t = Math.min(100 - L.thanh, a); L.thanh += t; ra.push(`${NGH.CACH[L.duong].ten} +${t}.`); } apDung(L, [`${d.chi[0]}+${c}`, `${d.chi[1]}+${c}`], ra); };
    L.vanDa = (L.vanDa || []).concat(d.id); if (!v.biet.includes(d.id)) v.biet.push(d.id); if (b.khac) { L.van = (L.van || 0) + 1; delete v.de[d.id]; }
    const ban = () => { L.nguoi.push({ loai: 'ban', ten: b.ai, sau: 1 }); L.daCo.ban = 1; ra.push(`Tôi có thêm một người bạn: ${b.ai}.`); };
    if (i === 0) { them1(2, 60, 6); apDung(L, ['g+1', 'uy-3'], ra); v.de[d.id] = 'lay'; L.vanNo = { id: d.id, ai: b.ai, biet: b.biet, st: L.st, o: L.oLuot }; } else if (i === 1) { them1(1, 30, 3); apDung(L, ['tien-4'], ra); ban(); v.de[d.id] = 'chia'; } else { apDung(L, ['uy+6', 'g-1'], ra); ban(); v.de[d.id] = 'nhuong'; }
    if (i < 2 || b.khac) ra.push(`Vận may trong đời này: ${L.van} phần.`); return { ten: d.ten, chon: vmChu([d.lay, 'Cùng {ai} chia nhau', 'Nhường cho {ai}'][i], b), ke: vmChu(i === 0 ? d.keLay : chon(i === 1 ? VM.CHIA : VM.NHUONG), b), ra };
  }
  const vmSauCh = b => VM.SAU.ch.map((c, i) => i === 1 && !b.biet ? VM.SAU.tinhCo : c);
  function vmSau(L, b, i) { const c = vmSauCh(b)[i], ra = []; L.vanNo = null; if (c[3]) { L.van = Math.max(0, (L.van || 0) - 1); L.nguoi.push({ loai: 'ban', ten: b.ai, sau: 1 }); L.daCo.ban = 1; ra.push(`Tôi có thêm một người bạn: ${b.ai}.`, `Vận may trong đời này: ${L.van} phần.`); apDung(L, ['g-1'], ra); } else apDung(L, c[2].split(' '), ra); return { ten: VM.SAU.ten, chon: vmChu(c[0], b), ke: vmChu(c[1], b), ra }; }
  const vmThu = (L, w, b) => b.kieu === 'van' ? vmChon(L, w, b, Math.floor(R() * 3)) : vmSau(L, b, Math.floor(R() * 3)); // máy kiểm
  function vmHoc(L, w) { // cuối mỗi đời, linh hồn mang theo thêm một lời đồn
    if (L.st < 2) return []; const v = vmSo(w), con_ = VM.DS.filter(d => !v.biet.includes(d.id)), ra = []; while (ra.length < 1 && con_.length) { const d = con_.splice(Math.floor(R() * con_.length), 1)[0]; v.biet.push(d.id); ra.push(d); } return ra;
  }
  // trả về {kieu:'su_kien', id} | {kieu:'luot'} | {kieu:'het'}
  // trận của nghề tới trước nếu có, rồi tới trận chung chưa gặp ở đời này; ưu tiên trận mà các kiếp gần đây chưa gặp
  function chonTran(L, w) {
    L.gapTran = L.gapTran || []; w.tranDa = w.tranDa || []; const noiNay = DL.NHAN[L.vung].loai, hop = TRC.filter(t => t.st[0] === L.st && !L.gapTran.includes(t.id) && (!t.o || t.o.includes(noiNay))), rieng = L.gapTran.some(x => x === `n_${L.prof}_${L.st}`) ? null : hop.find(t => t.nghe && t.nghe === L.prof), chung = hop.filter(t => !t.nghe), moi = chung.filter(t => !w.tranDa.includes(t.id));
    const t = rieng && L.tranB.length < 3 ? rieng : chon(moi.length ? moi : chung.length ? chung : TRC.filter(t => t.st[0] === L.st && !t.nghe)); L.gapTran.push(t.id); w.tranDa.push(t.id); if (w.tranDa.length > 24) w.tranDa.shift(); return t.id;
  }
  // ---------- năm bão lửa: biến cố lớn của thế giới (bien_co.js) ----------
  const BL = typeof BIEN_CO !== 'undefined' ? BIEN_CO : require('./bien_co.js'), blE = o => BL.DS.find(e => e.id === o.id), blBac = o => o.vd >= 11 ? 3 : o.vd >= 8 ? 2 : o.vd >= 2 ? 1 : 0;
  function blMo(L, w) { // mỗi đời một biến cố; Elf và Người lùn sống lâu nên gặp hai. Biến cố vừa xảy ra ở kiếp trước thì để dành
    const da = (w.su || []).map(s => s.id), xep = BL.DS.map(e => e.id).sort((a, b) => da.lastIndexOf(a) - da.lastIndexOf(b) || R() - .5), n = L.toc === 'Elf' || L.toc === 'Lùn' ? 2 : 1;
    L.bl = xep.slice(0, n).map((id, i) => ({ id, s: 3 + i, b: -1, tt: 0, vd: 0, da: {}, tuong: BL.TUONG[((w.su || []).length + i) % BL.TUONG.length] }));
  }
  const blDs = o => { const e = blE(o); return !o.duong ? [] : o.duong === 'nha' ? e.nha : o.kq === 'thua' ? e.di.slice(0, -1).concat(e.thuaCanh) : e.di; };
  const blChu = (s, L, o) => { const ay = o && o.nu ? 'cô ấy' : 'anh ấy', e = o && blE(o), m = { b: o && o.ban, ay, Ay: ay.charAt(0).toUpperCase() + ay.slice(1), tuong: o && o.tuong, hieu: o && blHieu(o), bc: e && e.ten.charAt(0).toLowerCase() + e.ten.slice(1), coMat: o && (o.duong === 'nha' ? 'Hôm ấy tôi ở nhà, và ngay cả tôi cũng biết là sai.' : 'Hôm ấy tôi có mặt ở đó.') }; return s.replace(/\{(\w+)\}/g, (x, k) => m[k] || x); };
  const blHieu = o => { const k = blBac(o); return k ? blE(o).hieu[k - 1] : ''; };
  const blKhoa = (L, c) => c[3] && chiSo(L, SI[c[3][0]]) < c[3][1] ? `cần ${CHI[SI[c[3][0]]]} ${c[3][1]}` : '';
  function blBan(L, o) { // người đi cùng: một người bạn đang có, trừ người bạn bên sông và người của nhiệm vụ chính; không có thì là người lớn lên cùng xóm
    if (o.ban) return; const n = L.nguoi.find(x => x.loai === 'ban' && !x.song && !x.nv && !(L.nv && x.ten === L.nv.ten)); if (n) { o.ban = n.ten; o.nu = laNu(n.ten) ? 1 : 0; o.quen = 1; return; }
    const dung = L.nguoi.map(x => x.ten).concat(L.nv ? L.nv.ten : [], L.banTap ? L.banTap.ten : [], L.ten); o.ban = chon(TEN[L.nuocSinh].filter(x => !dung.includes(x))) || chon(Object.values(TEN).flat().filter(x => !dung.includes(x))); o.nu = laNu(o.ban) ? 1 : 0;
  }
  // cục diện: một người thường chỉ góp được một phần, từ cấp 4 thì sức nặng tăng dần
  const blCuc = (L, o) => { if (!o.kq) o.kq = o.duong === 'nha' ? R() < .5 ? 'thang' : 'thua' : o.tt * (1 + .25 * Math.max(0, L.cap - 3)) + R() * 6 >= 7.5 ? 'thang' : 'thua'; };
  function blToi(L, w) { // tới lúc phải hiện một màn của biến cố chưa
    if (!L.bl || !L.st) return null; const n = L.nhip.length;
    for (const [i, o] of L.bl.entries()) {
      const the = loai => ({ kieu: 'bl', i, loai });
      if (!i && L.st === 1 && !o.da.don1 && L.buoc >= 3) { o.da.don1 = 1; return the('don1'); }
      if (L.st === o.s - 1 && !o.da.don2 && L.buoc >= (i ? n - 1 : 4)) { o.da.don2 = 1; return the('don2'); }
      if (L.st === o.s && !o.xong && (o.b >= 0 || L.buoc >= Math.floor(n * .45))) {
        blBan(L, o); if (o.b < 0) return the('mo');
        if (o.tr != null) { if (L.tran > o.tr) { o.tt += 2; o.vd++; } o.tr = null; }
        let ds = blDs(o); if (o.b >= ds.length - 1) { blCuc(L, o); ds = blDs(o); }
        if (o.b >= ds.length) { blXong(L, w, o); return the('bao'); }
        if (ds[o.b].tran) { o.tr = L.tran; o.b++; return { kieu: 'tran', id: ds[o.b - 1].tran }; }
        return the('canh');
      }
      if (o.xong && L.st === o.s + 1 && !o.da.sau && L.buoc >= (L.st === 5 ? 1 : 2)) { o.da.sau = 1; return the('sau'); }
      if (o.xong && L.st === 5 && !o.da.hat && o.da.sau && L.buoc >= 2 && i === L.bl.length - 1) { o.da.hat = 1; return the('hat'); }
    }
    return null;
  }
  function blXong(L, w, o) {
    o.xong = 1; o.nam = L.namSinh + tuoi(L); if (!o.cuu && !o.bo) o[R() < (o.kq === 'thang' ? .65 : .45) ? 'cuu' : 'bo'] = 1;
    if (o.bo) L.nguoi = L.nguoi.filter(n => n.ten !== o.ban); else if (o.quen) { const n = L.nguoi.find(n => n.ten === o.ban); if (n) n.sau += 2; } else { const m = them(L, 'ban', false, !!o.nu); m.ten = o.ban; m.sau = 2; }
    const k = blBac(o); if (k) doiUy(L, 4 * k); if (k > 1) L.dia = Math.min(100, L.dia + 5 * (k - 1)); if (o.duong !== 'nha') L.co.ra_tran = 1;
    (w.su = w.su || []).push({ id: o.id, kq: o.kq, nam: o.nam, ten: L.ten, bac: k, hieu: blHieu(o), duong: o.duong, ban: o.ban, bo: o.bo ? 1 : 0, kiep: w.kiep });
  }
  const blSau = o => { const k = blBac(o); return BL.SAU.find(s => s.can === (k > 1 ? k : 0)); };
  // màn đang hiện: { t, m, k, c } với c là các lựa chọn, rỗng nghĩa là chỉ đọc
  function blCanh(L, b) {
    const o = L.bl[b.i], e = blE(o); if (b.loai === 'mo') { const d = e.mo; return { t: d.t, m: d.m, k: d.k, c: [[d.di[0], d.di[1], 'YC+3 TL-1 kieu vd+1'], [d.cuu[0], d.cuu[1], 'GT+3 TL-1 than ta+3 vd+1'], [d.nha[0], d.nha[1], 'TL+2 GT-1 lac']] }; }
    if (b.loai === 'canh') { const s = blDs(o)[o.b]; return { ...s, k: o.duong === 'cuu' && s.kc || s.k }; } if (b.loai === 'sau') { const s = blSau(o); return { ...s, m: 'Nhiều năm sau' }; }
    return { t: b.loai === 'don1' ? e.don1[0] : b.loai === 'don2' ? e.don2[0] : b.loai === 'hat' ? 'dong_lua_ke_chuyen' : o.kq === 'thang' ? 'quang_truong_solenne' : 'duong_cai' };
  }
  function blChon(L, w, b, i) {
    const o = L.bl[b.i], c = blCanh(L, b).c[i], ra = [], x = c[2].split(' ').filter(Boolean), g = +(c[2].match(/(?:^| )g([+-]\d+)/) || [])[1] || 0, p = {};
    x.forEach(t => { const m = t.match(/^(tt|vd)([+-]\d+)$/); if (m) o[m[1]] += +m[2]; else if (t === 'cuu' || t === 'bo') o[t] = 1; else if (P.includes(t)) p[t] = 1; });
    apDung(L, x.filter(t => !/^(tt|vd|g)[+-]|^(cuu|bo)$/.test(t) && !P.includes(t)).map(t => t.replace(/^TL-(\d+)$/, (m, v) => 'TL-' + Math.ceil(v * .4))), ra); L.grip += g * .35; for (const k in p) L.p[k] += .2; // chuỗi dài và dồn dập, nên mỗi cảnh chỉ nặng bằng một phần của một chuyện
    const s = blCanh(L, b); (L.nvNhat = L.nvNhat || []).push({ ten: blE(o).ten + (s.m ? ', ' + s.m.charAt(0).toLowerCase() + s.m.slice(1) : ''), chon: blChu(c[0], L, o), tuoi: tuoi(L), st: L.st, g, p, vt: L.nhat.length });
    if (b.loai === 'mo') { o.duong = ['di', 'cuu', 'nha'][i]; o.b = 0; } else if (b.loai === 'canh') o.b++;
    return { ke: blChu(c[1], L, o), ra };
  }
  function blThu(L, w, b) { const c = blCanh(L, b).c; if (!c) return; const mo = c.map((x, i) => i).filter(i => !blKhoa(L, c[i])); blChon(L, w, b, chon(mo)); } // máy kiểm chọn bừa
  // tin nghe được trong lúc rảnh, đổi theo từng lượt
  function blDon(L) {
    const k = (L.namSinh * 7 + L.st * 31 + L.oLuot * 13 + (L.buoc || 0)) >>> 0, o = (L.bl || []).filter(o => o.xong || o.da.don1 || o.da.don2).pop(), d = o && BL.DON[o.id][o.xong ? 'sau' : 'truoc']; return d && k % 5 < 2 ? d[k % d.length] : BL.DON.chung[k % BL.DON.chung.length];
  }
  function tiep(L, w) {
    if (L.chet) return { kieu: 'het' };
    if (L.bl && L.bl.some(o => o.b >= 0 && !o.xong)) { const b = blToi(L, w); if (b) return b; } // đang trong năm bão lửa thì mọi chuyện khác phải đợi
    if (L.nv && L.nv.tu && L.nv.nhan) { L.vung = L.nv.tu; delete L.nv.tu; }
    if (L.st >= 2 && (!L.tp || !L.tp.xong) && (L.st > 2 || L.buoc >= 1)) return { kieu: 'le' };
    while (true) {
      if (L.tranB && L.tranB.length && L.buoc >= L.tranB[0]) { L.tranB.shift(); return { kieu: 'tran', id: chonTran(L, w) }; }
      if (!L.st || L.buoc >= L.nhip.length) {
        if (L.st >= 5) return { kieu: 'het' };
        if (L.st === 4 && L.toc === 'Thú nhân' && R() < .41 * Math.max(0, 1 - themPhan(L) / 25)) { L.chet = 'tuổi thọ ngắn của Thú nhân'; return { kieu: 'het' }; }
        if (L.st === 3 && L.nv && L.nv.bao === 3 && !L.nv.kq) return nvKetQua(L, w);
        vaoChang(L, w); return { kieu: 'chang' };
      }
      if (L.bm && L.bm.xong === L.st - 1 && L.buoc >= L.bmB) return { kieu: 'bi_mat', id: L.bm.id, st: L.st };
      { const t = { v: L.thuong, n: L.nguoi.length }, c = L.tsCu || t; L.tsCu = t; if ((t.v > c.v || t.n < c.n) && L.st > 1 && (L.ts || 0) < 2 && R() < (t.n < c.n ? .6 : .2)) { L.ts = (L.ts || 0) + 1; w.tsDa = (w.tsDa || []).length >= BM.TIEP.length ? [] : w.tsDa || []; const i = chon(BM.TIEP.map((_, i) => i).filter(i => !w.tsDa.includes(i))); w.tsDa.push(i); return { kieu: 'tiep_suc', i }; } }
      if (L.st === 2 && L.buoc >= 2 && w.treo && w.treo.kiep < w.kiep && !L.kt) { L.kt = w.treo; w.treo = null; return { kieu: 'kiep_truoc' }; }
      { const n = nvBao(L, w); if (n) return n; }
      { const n = blToi(L, w); if (n) return n; }
      { const n = thoChuyen(L); if (n) return n; }
      { const n = vmToi(L, w); if (n) return n; }
      if (nbCho(L)) return { kieu: 'nghe_nv', st: L.st };
      if (L.am && L.am.length && L.buoc >= L.am[0]) { L.am.shift(); const a = chonAm(L); if (a) return a; }
      const b = L.nhip[L.buoc++];
      if (b === 'L') { L.oLuot++; if (L.tru > 0) { L.tru--; continue; } L.yen = (L.yen || 0) + 1; if (L.the === 'tai_gio' && L.yen % 4 === 0) L.them[2] -= 3; viecNghe(L); return { kieu: 'luot' }; }
      if (L.no > 0 && L.st >= 4 && !L.daDoiNo) { L.daDoiNo = 1; L.buoc--; return { kieu: 'doi_no' }; }
      const e = lay(L, w); L.oSK++; if (e) return { kieu: 'su_kien', id: e.id };
    }
  }
  // ---------- chuyện cũ quay lại: chọn một lựa chọn cũ đã có hồi âm mà chưa về ----------
  function chonAm(L) {
    const da = (L.gat || []).map(x => x.ma), ds = L.nhat.map((n, i) => [n, i]).filter(([n]) => { const h = HA.DS[n.ma]; return h && !da.includes(n.ma) && n.st < L.st && h.st <= L.st && (!HA.CAN[n.ma] || con(L, HA.CAN[n.ma])) && !(h.x.includes('matban') && chiConNv(L, 'ban')) && !(h.x.includes('matthay') && chiConNv(L, 'thay')); });
    if (!ds.length) return null; const [n, i] = can(ds, ds.map(([n]) => (1 + (L.st - n.st) * .5) * (HA.DS[n.ma].rieng ? 6 : 1))); return { kieu: 'hoi_am', ma: n.ma, tu: i };
  }
  function nhanAm(L, b) {
    const h = HA.DS[b.ma], ra = []; L.gat = L.gat || []; if (L.gat.some(x => x.ma === b.ma)) return ra; L.gat.push({ ma: b.ma, tu: b.tu, tuoi: tuoi(L) }); if (HA.XONG[b.ma]) delete L.co[HA.XONG[b.ma]];
    return apDung(L, h.x, ra);
  }
  // được mất viết gọn: TL+3 tien-5 g-1 ban matban thuong lanh
  function apDung(L, xs, ra = []) {
    const di = k => { const x = mat(L, k); if (x) ra.push(`${x.ten} không còn bên tôi.`); };
    xs.forEach(t => { const m = t.match(/^([A-Za-z]+)([+-]\d+)?$/), v = +m[2] || 0, k = m[1]; if (k in SI) cong(L, SI[k], v); else if (k === 'tien') L.tien = Math.max(0, Math.min(100, L.tien + v)); else if (k === 'uy') doiUy(L, v); else if (k === 'dia') L.dia = Math.max(0, Math.min(100, L.dia + v)); else if (k === 'g') L.grip += v; else if (k === 'ta') L.ta = Math.max(-100, Math.min(100, L.ta + v)); else if (P.includes(k)) { L.p[k] += v; L.tang.push(k); } else if (k === 'ban' || k === 'banam') ra.push(`Thêm bạn: ${them(L, 'ban', false, k === 'banam' ? false : null).ten}.`); else if (k === 'matban') di('ban'); else if (k === 'matthay') di('thay'); else if (k === 'lanh') { if (L.thuong) { L.thuong--; ra.push('Một vết thương đã lành.'); } } else if (k === 'thuong') { if (L.thuong < chiuDung(L) - 1) L.thuong++; } });
    return ra;
  }
  const bmNhip = (L, st) => { const b = BM.DS.find(b => b.id === L.bm.id); return b && b.n[st - 1]; };
  // lời kể tùy điều đã chọn; ngã rẽ bên kia thì lấy đúng một lần chọn thật của đời này
  function bmKe(L, st) {
    const n = bmNhip(L, st); let k = n.ke; if (typeof k === 'object') k = k[L.bm.ch[k.theo] || 0] + k.cuoi; k = dungDoi(k, L); if (!n.kia) return k;
    if (!L.bm.kia) { const c = L.nhat.filter(x => x.ma && TIM[x.id]).map(x => { const j = +x.ma.split(':')[1], ch = TIM[x.id].ch, o = ch.map((c, i) => [c, i]).filter(([c, i]) => i !== j && c.loai !== ch[j].loai && /thien|ac/.test(c.loai)); return o.length && [x, o[0][0]]; }).filter(Boolean), x = c.length && chon(c); const t = x && xung(x[1].t, L, x[0].id); L.bm.kia = x && !/\{/.test(t + x[0].chon) ? `“Năm ${x[0].tuoi} tuổi, ở chuyện ‘${x[0].ten}’, ngươi đã chọn: ${x[0].chon.charAt(0).toLowerCase() + x[0].chon.slice(1)}. Ta là người đã chọn: ${t.charAt(0).toLowerCase() + t.slice(1)}.` : '“Lần nào cũng vậy.'; }
    return k.replace('{kia}', L.bm.kia);
  }
  function chonBiMat(L, w, i) {
    const st = L.st, n = bmNhip(L, st), c = n.ch && n.ch[i]; L.bm.xong = st; if (c) L.bm.ch[st] = i; if (st === 4) { w.giai = w.giai || []; if (!w.giai.includes(L.bm.id)) w.giai.push(L.bm.id); }
    return apDung(L, (c ? c[2] : n.x).split(' '));
  }
  // lựa chọn trong nhiệm vụ cũng nặn nên con người: ghi lại để cuối đời kể đúng vì sao
  function ghiNv(L, ten, c) { const g = +(c[2].match(/(?:^| )g([+-]\d+)/) || [])[1] || 0, p = {}; P.forEach(k => { const m = c[2].match(new RegExp('(?:^| )' + k + '\\+(\\d+)')); if (m) p[k] = +m[1]; }); if (g || Object.keys(p).length) (L.nvNhat = L.nvNhat || []).push({ ten, chon: nvChu(c[0], L), tuoi: tuoi(L), st: L.st, g, p, vt: L.nhat.length }); }
  // người trong bí mật chen vào phần cuối của nhiệm vụ chính ở chặng Trưởng thành; đi cùng họ thì chặng sau họ nhắc lại
  const reCua = L => L.bm && L.bm.xong >= 2 && BM.RE[L.bm.id], reChu = (L, i) => { const r = reCua(L); return r ? r[i].replace(/\{noi\}/g, nvC(L).noi) : ''; };
  const bmNho = (L, st) => st === 4 && L.bm.re ? reChu(L, 5) : '';
  // điều hé ra lúc khép đời, kiếp sau mới có lời đáp
  function treoKiep(L, w) { const trong = !L.chet || /tuổi thọ/.test(L.chet), da = w.treoDa || [], h = BM.HE.filter(x => trong || !x.phong), c = h.filter(x => !da.includes(x.id)), x = chon(c.length ? c : h); w.treoDa = (c.length ? da : []).concat(x.id); w.treo = { id: x.id, cu: L.ten, vung: L.vung, kiep: w.kiep }; L.treo = x.id; }
  const heCua = L => BM.HE.find(x => x.id === L.kt.id), heDap = (L, noi) => heCua(L).dap.replace(/\{cu\}/g, L.kt.cu).replace(/\{noicu\}/g, noi), nhanHe = L => apDung(L, heCua(L).x.split(' '));
  const nhanTiep = (L, i) => { const r = apDung(L, BM.TIEP[i][3].split(' ')); L.tsCu = { v: L.thuong, n: L.nguoi.length }; return r; };
  // ---------- nhiệm vụ ----------
  // L.nv: { id, ten, nu, g2, g3 (số phần đã làm), c2, c3 (đã chọn gì ở q2 và phần đầu q3), hoi (hội đã giúp), kq 'duoc'|'lo', q4, bao: chặng đã báo tin }. L.phuNv: hai nhiệm vụ phụ của chặng này
  const nvC = L => L.nv && NV.hop(NV.CHINH.find(c => c.id === L.nv.id), L);
  function nvChang(L, w) {
    if (L.st === 2 && !L.nv) { const c = can(NV.CHINH, NV.CHINH.map(c => (c.nuoc === L.nuocSinh ? 4 : 1) * (w.nv && w.nv[c.id] ? .25 : 1) * (c.id === w.nvCuoi ? .05 : 1))); w.nvCuoi = c.id;
      const nu = c.loai === 'nguoi_yeu' ? L.gioi !== 'nữ' : c.loai === 'thay' ? false : R() < .5, dung = L.nguoi.map(n => n.ten).concat(L.banTap ? L.banTap.ten : []); L.nv = { id: c.id, ten: chon(TEN[c.nuoc].filter(x => laNu(x) === nu && !dung.includes(x) && x !== L.ten)) || chon(TEN[c.nuoc].filter(x => !dung.includes(x) && x !== L.ten)), nu: nu ? 1 : 0, g2: 0, g3: 0, q4: 0, bao: 1 }; }
    if (L.st === 4 && L.nv && !L.nv.kq) L.nv.kq = L.nv.g3 >= 2 ? 'duoc' : 'lo';
    // nhiệm vụ phụ: việc của người đang ở bên thì ưu tiên hơn
    L.pvDa = L.pvDa || []; const ds = NV.PHU.filter(p => p.o.includes(L.st) && !p.nghe && !L.pvDa.includes(p.id) && (!p.can || con(L, p.can))); L.phuNv = [];
    while (ds.length && L.phuNv.length < 2) { const p = can(ds, ds.map(p => p.can ? 2 : 1)); ds.splice(ds.indexOf(p), 1); const n = p.can && L.nguoi.find(x => x.loai === p.can); L.phuNv.push({ id: p.id, ai: n ? n.ten : null }); }
  }
  // việc của nghề: mỗi lúc có nhiều nhất một việc chờ, đổi nghề thì việc của nghề cũ thôi
  function viecNghe(L) {
    if (!L.phuNv) return; L.phuNv = L.phuNv.filter(o => { const p = NV.PHU.find(x => x.id === o.id); return !p.nghe || p.nghe === L.prof; });
    if (!L.prof || L.phuNv.some(o => /^ng_/.test(o.id))) return; const p = VN.PHU.find(x => x.nghe === L.prof && x.o.includes(L.st) && !(L.pvDa || []).includes(x.id)); if (p) L.phuNv.push({ id: p.id, ai: null });
  }
  // phần việc bắt buộc của nghề, nối vào nhiệm vụ chính: Trưởng thành ngay sau lời gọi, Trung niên ngay sau tin kết quả. n.nb3, n.nb4: 1 làm tới nơi (hoặc truyền lại), 2 làm cho có (hoặc giữ cho mình)
  const nbCho = L => { const n = L.nv; return !!(n && L.prof && n.bao >= L.st && (L.st === 3 ? !n.nb3 && !n.g3 && !n.kq : L.st === 4 && L.buoc > 0 && n.kq && !n.nb4)); };
  const nbViec = L => VN.viec(L, L.st);
  function nbLam(L, i) {
    const n = L.nv, q = nbViec(L), c = q.ch[i], ra = []; if (L.st === 3) { n.nb3 = i ? 2 : 1; L.nbNghe = L.prof; } else { n.nb4 = i ? 2 : 1; n.ng4 = L.nbNghe || L.prof; }
    ghiNv(L, q.ten, c); apDung(L, c[2].split(' '), ra); if (L.st === 3 && !i) { n.g3 = 1; ra.push('Phần đầu của nhiệm vụ chính đã xong nhờ nghề của tôi. Còn một phần nữa.'); } else if (L.st === 3) ra.push('Nhiệm vụ chính vẫn còn nguyên hai phần, nếu tôi đổi ý.');
    return { ra, ten: q.ten, chon: c[0], ke: c[1], tranh: q.tranh };
  }
  // khu luyện tập của nghề ở nước đang đứng, và người bạn tập
  const sanTap = L => { if (!L.prof || L.st < 2) return null; const s = VN.SAN[L.prof], v = s.vung[DL.NHAN[L.vung].nuoc]; return { ...s, o: v, day: v === L.vung }; };
  function banTap(L) {
    if (L.banTap && L.banTap.nghe === L.prof) return L.banTap; const dung = L.nguoi.map(n => n.ten).concat(L.ten, L.nv ? L.nv.ten : []), nu = R() < .5, o = TEN[DL.NHAN[L.vung].nuoc].filter(x => !dung.includes(x)), ds = o.length ? o : Object.values(TEN).flat().filter(x => !dung.includes(x)); // tên trong nước đã hết thì bạn tập là người nước khác
    return L.banTap = { nghe: L.prof, ten: chon(ds.filter(x => laNu(x) === nu)) || chon(ds), nu: nu ? 1 : 0, lan: 0 };
  }
  // luyện chỉ số nào cũng đẩy tiến độ của aura, vòng phép hay rèn thân: đúng chỉ số mà cách luyện ấy cần thì đẩy trọn, chỉ số khác thì đẩy một phần
  const dayThanh = (L, i) => !L.duong || L.st === 1 || i === 4 || L.thanh >= 100 ? 0 : Math.min(100 - L.thanh, Math.round(luongLuyen(L) * (CAN_CAP[L.duong].includes(i) ? 1 : .5)));
  const themThanh = (L, x) => { L.thanh = Math.min(100, L.thanh + x); return x ? ` Tiến độ ${NGH.CACH[L.duong].ten} +${x}${L.thanh >= 100 ? ', đã đầy' : ''}.` : ''; };
  function tapSan(L) { const s = sanTap(L), e = dayThanh(L, s.chi[0]), a = cong(L, s.chi[0], 5 * heSo(L, s.chi[0])), b = cong(L, s.chi[1], 4 * heSo(L, s.chi[1])); return [`${s.ten}. ${s.ke}`, `${CHI[s.chi[0]]} +${a}, ${CHI[s.chi[1]]} +${b}.${themThanh(L, e)}`]; }
  function dauTap(L) {
    const s = sanTap(L), moi = !L.banTap || L.banTap.nghe !== L.prof, b = banTap(L), B = VN.BAN[L.prof], ra = [], t = x => x.replace(/\{ban\}/g, b.ten);
    if (b.lan >= 3 && !L.nguoi.some(x => x.ten === b.ten)) ra.push(`Chỗ của ${b.ten} ở sân tập còn trống. Tôi tập một mình, và vẫn chừa ra đúng chỗ ấy.`);
    else { if (moi) ra.push(t(B.gap)); ra.push(t(b.lan < 3 ? B.loi[b.lan] : B.het)); b.lan++; if (b.lan === 3) { const m = them(L, 'ban', false, !!b.nu); m.ten = b.ten; ra.push(`Thêm bạn: ${b.ten}.`); } else if (b.lan > 3) { const n = L.nguoi.find(x => x.ten === b.ten); n.sau++; } }
    const x = cong(L, s.chi[0], 3 * heSo(L, s.chi[0])); const e = dayThanh(L, s.chi[0]);
    ra.push(`${CHI[s.chi[0]]} +${x}.${themThanh(L, e)}`); return ra;
  }
  const ngayMat = L => { let h = 7; for (const c of L.nv.ten + L.ten) h = (h * 31 + c.charCodeAt(0)) >>> 0; return `${1 + h % 28} tháng ${NV.THANG[(h >>> 5) % 12]}, năm Tro ${L.nv.nam || L.namSinh + tuoi(L)}`; };
  // thay chữ trong lời nhiệm vụ
  function nvChu(s, L, ai) {
    const n = L.nv, t = n && nvC(L).loai === 'thay', ay = t ? 'thầy' : n && n.nu ? 'cô ấy' : 'anh ấy', o = { ten: n && n.ten, ay, Ay: ay.charAt(0).toUpperCase() + ay.slice(1), hon: n && n.nu ? 'hôn thê' : 'hôn phu', toi: L.ten, xung: L.gioi === 'nữ' ? 'cô' : 'anh', ban: ai && (/^(Cha|Cha mẹ|Anh chị em)$/.test(ai) ? ai.toLowerCase() : ai) };
    return dungDoi(s, L).replace(/\{ngay\}/g, () => ngayMat(L)).replace(/\{(\w+)\}/g, (m, k) => o[k] || m).replace(/(^|[.!?…:] |“)(cha(?= )|anh chị em)/g, (m, a, b) => a + b.charAt(0).toUpperCase() + b.slice(1));
  }
  // tin tới: Thiếu niên gặp người, Trưởng thành có lời gọi, Trung niên biết kết quả, Cuối đời nhìn lại
  // Kết quả tới ngay trong Trưởng thành: thành thì sau phần hai, lỡ thì lúc chặng khép lại.
  function nvKetQua(L, w) { const n = L.nv; if (!n.kq) n.kq = n.g3 >= 2 ? 'duoc' : 'lo'; n.bao = 4; n.nam = L.namSinh + tuoi(L); w.nv = w.nv || {}; w.nv[n.id] = n.kq; return { kieu: 'nv', loai: n.kq, st: L.st }; }
  function nvBao(L, w) {
    const n = L.nv; if (!n) return null; if (L.st === 3 && n.bao === 3 && n.g3 >= 2) return nvKetQua(L, w);
    if (n.bao >= L.st || L.buoc < 1) return null; if (L.st === 4) return nvKetQua(L, w); // bản lưu cũ: kết quả còn đợi ở Trung niên
    n.bao = L.st; if (L.st === 2 && DL.NHAN[L.vung].nuoc !== nvC(L).nuoc) n.sang = 1;
    return { kieu: 'nv', loai: [, , 'moi', 'goi', '', 'cuoi'][L.st], st: L.st };
  }
  // người ta nhớ gì về tôi: lúc có kết quả thì nhớ việc bắt buộc và hội đã giúp, lúc Cuối đời thì nhớ việc nghề ở Trung niên
  function nvNhac(L, loai) {
    const n = L.nv; if (loai === 'cuoi') return n.nb4 && VN.CUOI[n.ng4 || L.nbNghe || L.prof] ? [VN.CUOI[n.ng4 || L.nbNghe || L.prof][n.nb4 - 1]] : [];
    return loai === 'duoc' || loai === 'lo' ? [NV.nhac(n), loai === 'duoc' && n.hoi ? VN.SU[n.hoi].nho : '', loai === 'duoc' && n.noi ? NV.NOI[n.id].nho : ''].filter(Boolean) : [];
  }
  function nvNhanBao(L, w) { // phần được mất của tin báo
    const n = L.nv, c = nvC(L), ra = []; if (!n.kq || n.bao !== 4 || n.nhan) return ra; n.nhan = 1; apDung(L, c[n.kq].x.split(' '), ra);
    if (n.kq === 'duoc') { const b = c.loai === 'nguoi_yeu' && con(L, 'nguoi_yeu') ? 'ban' : c.loai, m = them(L, b, false, !!n.nu); m.ten = n.ten; m.nv = 1; ra.push(`Thêm ${NHOM[b]}: ${n.ten}.`); } return ra;
  }
  // việc chính đang chờ, hoặc null
  function nvViec(L) {
    const n = L.nv, c = nvC(L); if (!n || n.bao < L.st) return null;
    if (L.st === 2) return n.g2 ? null : { q: c.q2, khoa: 'q2', phan: 0, tong: 1 };
    if (L.st === 3) {
      if (n.g3 >= 2 || n.kq) return null; const p = c.q3.p[n.g3], ch = p.ch.slice(), them = {};
      if (n.g3 === 1 && reCua(L)) { them.re = ch.length; them.ke2 = reChu(L, 0); ch.push([reChu(L, 1), reChu(L, 2), reCua(L)[3] + ' ta+4']); }
      const h = n.g3 === 1 && L.hoi.find(x => VN.SU[x.id] && VN.SU[x.id].q === n.id); if (h) { them.hoi = ch.length; them.hoiMa = h.id; ch.push(VN.SU[h.id].ch); } // người trong hội có thêm một lối
      const o = NV.NOI[n.id]; if (n.g3 === 1 && o.co.some(f => L.co[f]) && !L.co[o.khong]) { them.noi = ch.length; ch.push(o.ch.map((t, i) => i < 2 ? t.replace(/\{song\}/g, L.songTen || 'người bạn cũ') : t)); } // chuyện đã gặp trong đời mở thêm một lối
      return { q: { ten: c.q3.ten, gon: c.q3.gon, ...p, tenChinh: c.q3.ten, tenPhan: p.ten, ...them, ch }, khoa: 'q3', phan: n.g3, tong: 2 };
    }
    if (L.st === 4) return n.q4 ? null : { q: n.kq === 'duoc' ? c.q4 : c.q4b, khoa: 'q4', phan: 0, tong: 1 }; return null;
  }
  const luotChang = L => L.nhip.slice(L.buoc).filter(b => b === 'L').length + 1 - Math.min(L.tru || 0, L.nhip.slice(L.buoc).filter(b => b === 'L').length); // kể cả lượt đang có
  const nvKhoa = (L, c) => c[3] && giaTri(L, c[3][0]) < c[3][1] ? `cần ${tenSo(c[3][0])} ${c[3][1]}, đang có ${giaTri(L, c[3][0])}` : null;
  function nvLam(L, v, i) { // v: 'chinh' hoặc mã nhiệm vụ phụ
    const ra = []; let q, ai = null;
    if (v === 'chinh') { const m = nvViec(L); q = m.q; const n = L.nv; if (m.khoa === 'q2') { n.g2 = 1; n.c2 = i; } else if (m.khoa === 'q3') { if (!n.g3) n.c3 = i; n.g3++; if (q.re === i) L.bm.re = 1; if (q.hoi === i) n.hoi = q.hoiMa; if (q.noi === i) n.noi = 1; if (q.ch[i][4] === 'ac') n.ac = 1; if (n.g3 === 2) { if (L.vung !== nvC(L).vung) n.tu = L.vung; L.vung = nvC(L).vung; if (n.id === 'vien_chinh') L.co.ra_tran = 1; } } else n.q4 = 1; doiUy(L, 1); }
    else { q = NV.PHU.find(p => p.id === v); const o = L.phuNv.find(x => x.id === v); ai = o.ai; L.phuNv.splice(L.phuNv.indexOf(o), 1); L.pvDa.push(v); viecNghe(L); L.pvXong = (L.pvXong || 0) + 1; }
    const c = q.ch[i]; if (v === 'chinh') ghiNv(L, q.ten, c); apDung(L, c[2].split(' ').filter(x => x !== 'than'), ra);
    if (/(^| )than( |$)/.test(c[2])) { const n = L.nguoi.find(x => x.ten === ai); if (n) { n.sau++; ra.push(`Thân hơn với ${giua(n)}.`); } }
    return { ra, ten: q.ten, chon: c[0], ke: c[1], ai, tranh: q.tranh };
  }
  // xong nhiệm vụ chính ở xa thì được chọn về hay ở lại. n.tu: nơi tôi ở trước khi đi; chưa trả lời mà đã sống tiếp thì coi như về
  function nvVe(L, i) {
    const n = L.nv, tu = n.tu, day = DL.NHAN[L.vung].ten, ra = [], yeu = nvC(L).loai === 'nguoi_yeu' && L.nguoi.some(x => x.nv && x.loai === 'nguoi_yeu'); delete n.tu; n.o = i ? 1 : 0; L.yen = 0;
    if (!i) { L.vung = tu; apDung(L, ['GT+3', 'uy-2'], ra); return { ra, ten: 'Đường về', chon: `Về ${DL.NHAN[tu].ten}`, ke: `Đường về ngắn hơn lúc đi, hoặc là tôi đi nhanh hơn. Mọi thứ vẫn ở đúng chỗ cũ, chỉ nhỏ lại một chút. Có người chạy ra, nhìn tôi từ đầu tới chân như đếm lại cho đủ, rồi mới chịu hỏi chuyện. ${yeu ? `${n.ten} đứng sau lưng tôi, trông còn hồi hộp hơn hôm giữ cầu.` : 'Chuyện tôi làm ở bên ấy, về tới đây chỉ còn là một câu hỏi thăm. Tôi thấy như thế cũng được.'}` }; }
    const nha = L.nguoi.some(x => /^(cha_me|anh_em|con)$/.test(x.loai) || x.loai === 'nguoi_yeu' && !x.nv), song = L.nguoi.find(x => x.song); apDung(L, ['uy+3', 'tien-4'], ra);
    const ai = [nha && 'người nhà tôi', song && song.ten].filter(Boolean).join(' và ');
    return { ra, ten: 'Đường về', chon: `Ở lại ${day}`, ke: `Tôi thuê một căn nhà có cửa sổ trông ra đường, rồi viết thư về ${DL.NHAN[tu].ten}. ${ai ? `Thư trả lời tới nhanh hơn tôi tưởng, kèm theo cả người viết. Mùa xuân ấy, ${ai} gói ghém sang ở ngay gần tôi. Ai cũng bảo chỉ ở tạm.` : 'Mấy người quen cũ viết lại, hỏi bên này bánh có ngon không. Tới mùa xuân thì họ sang tận nơi để tự nếm.'}` };
  }
  // màn cuối đời: những lựa chọn nặng nhất đã dẫn tới cái kết
  function viSao(L, p) {
    const c = L.nhat.map((n, i) => { const [id, j] = n.ma.split(':'), x = TIM[id] && TIM[id].ch[j]; return { i, n, p: x && x.p && x.p[p] || 0, g: x && x.g || 0 }; }).concat((L.nvNhat || []).map(n => ({ i: n.vt - .5, n, p: n.st <= 3 && n.p[p] || 0, g: n.g }))).sort((a, b) => a.i - b.i);
    return { net: c.filter(x => x.p > 0).sort((a, b) => b.p - a.p || b.i - a.i).slice(0, 3).sort((a, b) => a.i - b.i).map(x => x.n), siet: c.filter(x => x.g > 0).slice(-3).map(x => x.n), buong: c.filter(x => x.g < 0).slice(-3).map(x => x.n) };
  }
  const NANG_HOI = 4; // 1 = như chưa nới
  function lay(L, w) {
    if (L.st === 4 && L.oSK === 0) { const f = DL.EV.find(e => e.req.dominant === L.khoa); L.xong[f.id] = 1; return f; }
    let pool = THEO[L.st - 1].filter(e => !L.xong[e.id] && ok(e.req, L, w) && NN.hop(e.id, L) && matDuoc(L, e));
    if (L.st === 1) { const t = tuoiNguoi(L), hop = pool.filter(e => { const g = BE.TUOI_SK[e.id] || [5]; return t >= g[0] && t <= (g[1] || 99); }); if (hop.length) pool = hop; }
    if (L.st === 2 && L.prof) pool = pool.filter(e => !e.ch.some(c => c.prof));
    if (L.st === 2 && L.oSK === 0 && !L.prof) { const jp = pool.filter(e => e.ch.some(c => c.prof)); if (jp.length) pool = jp; }
    // lời hứa bên sông: có bạn rồi thì gần như chắc chắn sẽ hứa; tuổi thơ chưa kịp thì sang thiếu niên
    const cuoi = !L.nhip.slice(L.buoc).includes('S'), c2 = L.st <= 2 && L.co.ban_tu_nho && !L.nhat.some(x => x.id === 'C2') && TIM.C2;
    if (c2 && (L.st === 1 ? cuoi : L.oSK === 1) && R() < .9) { L.xong.C2 = 1; return c2; }
    // người bạn bên sông: chặng nào cũng có một lần gặp lại
    const S_ = L.co.ban_tu_nho && BS.CHANG[L.st]; if (S_ && !S_.some(x => L.xong[x]) && cuoi) { const f = pool.filter(e => S_.includes(e.id)); if (f.length && R() < BS.HEN[L.st]) pool = f; }
    if (!pool.length) return null;
    // nhiệm vụ chính có trước nghề, nên lúc chọn nghề thì chuyện dẫn tới nghề của hội dính vào nhiệm vụ ấy dễ tới hơn
    const hopHoi = x => L.st === 2 && !L.prof && L.nv && x.ch.some(c => c.prof && (VN.SU[VN.HOI[c.prof]] || {}).q === L.nv.id) ? NANG_HOI : 1;
    const e = can(pool, pool.map(x => nang(x, L, w) * hopHoi(x) * (L.st === 1 && BE.NANG[x.id] || 1))); L.xong[e.id] = 1; return e;
  }

  // ---------- chọn ----------
  // Lựa chọn nào cũng được một thứ và mất một thứ, gán tay từng cái ở diem.js theo đúng việc xảy ra
  const duocMat = (e, i) => e.ch[i].gl;
  function tinhGL(L, gl) { gl.forEach((g, k) => { if (!g) return; const x = k ? -g[1] : g[1]; if (g[0] === 't') L.tien = Math.max(0, Math.min(100, L.tien + x)); else if (g[0] === 'u') doiUy(L, x); else if (g[0] === 'd') L.dia = Math.max(0, Math.min(100, L.dia + x)); else cong(L, g[0], x); }); }
  function chonLua(e, i, L, w) {
    const c = e.ch[i], ra = [], n = nhac(e, L, w), stt = L.nhat.length;
    const setNeu = (c.set_neu || []).filter(x => dung(x[0], L, w)).map(x => x[1]);
    L.soChon++; for (const k in c.p || {}) { L.p[k] += c.p[k]; if (c.p[k] > 0) L.tang.push(k); }
    L.ta = Math.max(-100, Math.min(100, L.ta + (c.ta || 0))); L.grip += c.g || 0;
    if (c.loai === 'ngo_lo') L.ngolo++; if (c.loai === 'nho') L.no++;
    if (L.st >= 2) doiUy(L, c.loai === 'thien' ? 3 : c.loai === 'ac' ? -3 : 0);
    (c.add || []).forEach(b => { if (b === 'nguoi_yeu' && L.co.ban_tu_nho && setNeu.includes('ban_song_yeu')) { const s = L.nguoi.find(x => x.song); if (s) { s.loai = 'nguoi_yeu'; L.daCo.nguoi_yeu = 1; ra.push(`${s.ten}, người bạn bên sông, giờ là người thương của tôi.`); return; } } const x = them(L, b, e.id === 'C1' && b === 'ban', L.st === 1 ? nuTrong(L, e.id) : /^(201|202|203|210|310|328)$/.test(e.id) ? false : /^(209|212|326)$/.test(e.id) ? true : null); ra.push(`Thêm ${/cha_me|anh_em/.test(b) ? NHOM[b] : NHOM[b] + ': ' + x.ten}.`); });
    const mt = (b) => { const x = mat(L, b); if (x) ra.push(b === 'cha_me' ? `${x.ten} không còn nữa.` : `${x.ten} không còn bên tôi.`); return x; };
    (c.lose || []).forEach(b => { if (e.id === 'C5') { const s = L.nguoi.find(x => x.song); if (s) { L.nguoi.splice(L.nguoi.indexOf(s), 1); L.mat[b] = 1; ra.push(`${s.ten} không còn bên tôi.`); return; } } if (e.id === '405' && setNeu.includes('ban_song_mat')) { const s = L.nguoi.find(x => x.song); if (s) { L.nguoi.splice(L.nguoi.indexOf(s), 1); L.mat[b] = 1; ra.push(`${s.ten}, người bạn bên sông, không còn nữa.`); return; } } mt(b); });
    for (const b of c.lose_any || []) if (mt(b)) break;
    if ((c.bond || 0) < 0) for (const b of GAN) if (mt(b)) break;
    if ((c.bond || 0) > 0) ra.push(`Thêm bạn: ${them(L, 'ban').ten}.`);
    (c.set || []).concat(setNeu).forEach(f => { L.co[f] = 1; L.nguon[f] = stt; }); (c.unset || []).forEach(f => { delete L.co[f]; });
    if (e.id === '303' && c.loai === 'ac') { const y = L.nguoi.find(x => x.loai === 'nguoi_yeu'); if (y) y.bo = 1; }
    if (c.prof) { if (L.prof && L.prof !== c.prof) L.doiNghe = L.prof; L.prof = c.prof; ra.push(`Nghề của tôi: ${DL.NG[c.prof]}.`); const vk = TM.DO_NGHE[c.prof]; if (vk && !coDo(L, vk)) ra.push(nhanDo(L, vk, `Nghề ${DL.NG[c.prof]} trao cho`)); }
    if (c.mm && !w.mm.includes(c.mm)) { w.mm.push(c.mm); ra.push(`Thế giới sẽ nhớ: ${DL.MM[c.mm]}.`); }
    if (c.gui && !w.trace.includes(c.gui)) { w.trace.push(c.gui); ra.push('Một kiếp sau sẽ có người nhận được.'); }
    for (const k in c.wd || {}) { w[k] += c.wd[k]; if (k === 'H' && L.toc === 'Ma tộc' && !w.state) w.ma = true; }
    if (c.trace && !w.uoc.includes(c.trace)) { w.uoc.push(c.trace); L.uoc = (L.uoc || []).concat(c.trace); ra.push(`Một ước mơ cũ vừa được trả: ${DL.UOC[c.trace]}.`); }
    if ((c.set || []).includes('giai_thoat_ma')) { const d = w.doi.filter(x => x.p === 'than' && x.q === 'buon' && !x.sieu).pop(); if (d) { d.sieu = 1; ra.push(`${d.ten}, kiếp trước của tôi, đã được siêu thoát.`); } }
    if (c.loai === 'nho') ra.push('Tôi nợ một ân tình.'); tinhGL(L, duocMat(e, i));
    L.nhat.push({ id: e.id, ten: dungDoi(e.ten, L), st: L.st, tuoi: tuoi(L), chon: xung(c.t, L, e.id), loai: c.loai, ban: (c.add || c.bond > 0) && L.nguoi.length ? L.nguoi[L.nguoi.length - 1].ten : null, ma: e.id + ':' + i, tu: n ? n.tu : null, kt: n && n.kiepTruoc ? 1 : 0 });
    return ra;
  }

  // ---------- lượt đi ----------
  function gia(L, v) { // số lượt, hoặc chuỗi lý do chưa đi được
    const a = DL.NHAN[L.vung], b = DL.NHAN[v];
    if (L.st === 1 && v !== L.vungSinh && !L.gan.includes(v)) return 'Còn nhỏ, chưa đi xa được';
    if (L.st === 2 && b.nuoc !== DL.NHAN[L.vungSinh].nuoc) return 'Lớn thêm chút nữa mới sang nước khác được';
    if (L.st === 5 && b.nuoc !== a.nuoc) return 'Già rồi, không đi xa được nữa';
    if (b.nuoc === 'Đất Tro' && a.nuoc !== 'Đất Tro' && L.nuocSinh !== 'Đất Tro' && !['buon_lau', 'hoc_vien_tro', 'gian_diep_tro'].some(f => L.co[f]) && !coDo(L, 'giay_qua') && !trongHoi(L, 'hanh_huong')) return 'Cần giấy qua Tường, đoàn hành hương hoặc đoàn buôn lậu dẫn qua Tường Tro';
    if (a.nuoc === b.nuoc) return 1; let n = (a.nuoc === 'Đất Tro') !== (b.nuoc === 'Đất Tro') ? 3 : 2; if (L.the === 'xuong_da') n++; if (coDo(L, 'la_ban')) n--; if (L.the === 'xuong_nhe') n--; if (trongHoi(L, 'hanh_huong')) n--; if (L.prof === 'tham_hiem' && NGH.bac(L)) n--; return Math.max(1, n);
  }
  const conLuot = L => { let n = 0; for (let i = L.buoc; i < L.nhip.length && L.nhip[i] === 'L'; i++) n++; return n + 1; };
  const tieu = (L, n) => { L.tru = (L.tru || 0) + n - 1; }; // đường xa ăn vào các lượt sau
  function boQua(L) { while (L.nhip[L.buoc] === 'L') { L.buoc++; L.oLuot++; } }
  // chạm giới hạn thì phần dư không được để dành
  const cong = (L, i, x) => { const a = chiSo(L, i); if (x > 0) x = Math.min(x, Math.max(0, tranChi(L, i) - a)); L.them[i] += x; return chiSo(L, i) - a; };
  const NGHE_CHI = { hiep_si: 5, linh: 5, linh_danh_thue: 5, dau_si: 5, tho_ren: 3, dao_tac: 3, thay_thuoc: 1, phap_su: 1, quan: 1, thuong_gia: 4, gian_diep: 4, tham_hiem: 0 };
  function lamViec(L) { const t = L.st === 1 ? 2 : nguyen(4, 9), i = L.prof ? NGHE_CHI[L.prof] : 0; L.tien = Math.min(100, L.tien + t); const x = cong(L, i, 2 * heSo(L, i)); if (L.prof === 'quan' && NGH.bac(L)) { doiUy(L, NGH.bac(L)); if (NGH.bac(L) > 1) delete L.co.bi_truy_na; } return `Tiền bạc +${t}` + (x ? `, ${CHI[i]} +${x}` : '') + '.'; }
  function ren(L, i) { const x = cong(L, i, (6 + 2 * Math.max(0, L.cap - 2)) * heSo(L, i) * (L.tp && L.tp.so === i ? 1.2 : 1)); return `${CHI[i]} +${x}.${themThanh(L, dayThanh(L, i))}${tapVK(L, i)}`; }
  function nghi(L) { if (L.thuong) { if (L.nhanh === 'Gai' && DL.NHAN[L.vung].loai !== 'rung') return 'Ở đây không có rừng, da tôi vẫn nứt. Vết thương chưa lành.'; L.thuong = Math.max(0, L.thuong - (L.prof === 'thay_thuoc' && NGH.bac(L) ? 9 : L.the === 'than_ben' ? 2 : 1)); return L.thuong ? 'Vết thương dịu đi.' : 'Vết thương đã lành.'; } const x = cong(L, 2, 2); return `Tôi ngủ được một giấc dài. Ý chí +${x}.`; }
  function tham(L, k) { const n = L.nguoi[k]; n.sau++; if (n.bo) { delete n.bo; return `Tôi về sớm. ${n.ten} nhìn đồng hồ, nhìn tôi, rồi dọn thêm một cái đĩa.`; } if (coDo(L, 'khan_len') && L.thuong) L.thuong--; if (L.no > 0) { L.no--; return `Tôi trả được một ân tình nhờ ${giua(n)}.`; } if (n.sau === 2 && !L.daTham) { L.daTham = 1; L.grip--; return `Tôi và ${giua(n)} giờ hiểu nhau không cần nói. Tôi bớt nắm chặt một chút.`; } return `Tôi ngồi với ${giua(n)} tới khuya.`; }
  function di(L, v) { const g = gia(L, v); L.vung = v; L.yen = 0; tieu(L, g); return `Tôi tới ${DL.NHAN[v].ten}.` + (g > 1 ? ` Đường xa mất ${g} lượt.` : ''); }
  // mỗi buổi luyện chỉ số đẩy tiến độ chừng này. Từ cấp 6 sân tập gần như hết cái để dạy, chỉ còn trận mạc: nhờ vậy cấp 7 trở lên vẫn hiếm
  // tư chất: người có thiên phú lên nhanh. Linh hồn: mỗi kiếp từng lên cao để lại một chút quen đường
  const heTuChat = L => L.tp ? VM.TU_CHAT[L.tp.hang - 1] : 1, heHon = L => 1 + Math.min(1, .1 * (L.hon || 0)), HON = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 0];
  const luongLuyen = L => Math.round(40 * (L.cap >= 4 ? 3.4 : L.cap >= 2 ? 2 : 1) * (con(L, 'thay') ? 1.3 : 1) * (L.duong === 'than' ? .9 : HS_MANA[L.mana]) * (L.prof === 'phap_su' ? 1 + .15 * NGH.bac(L) : 1) * (L.st === 5 ? .6 : 1) / Math.pow(Math.max(1, Math.min(3, L.cap)), .85) * (coDo(L, 'sach_phep') ? 1.25 : 1) * (L.the === 'hoi_dai' && L.duong === 'vong' ? 1.3 : 1) * heTuChat(L) * heHon(L));
  // chọn aura, vòng phép hay rèn thân: một lần cho cả đời, không tốn lượt
  const chonDuong = (L, d) => { if (!L.duong && L.st > 1 && (L.mana || d === 'than')) L.duong = d; };
  // người càng có thiên phú thì càng cần ít vận may để thành thần. Linh hồn từng là bán thần thì bớt được hai phần
  const vmCan = L => Math.max(1, VM.CAN[L.tp ? L.tp.hang - 1 : 2] - (L.honChin ? 2 : 0));
  function doiPha(L) { // điều kiện của lần lên cấp kế tiếp
    const n = L.cap + 1; if (n > CAP_MAX) return null; const can = CAN_CAP[L.duong || 'aura'].map((c, k) => [c, BAC[n][k] && BAC[n][k] + (L.duong === 'than' ? 8 : 0), chiSo(L, c)]).filter(x => x[1]); if (n === 10) { const c = NAM_CAP[L.duong || 'aura']; can.push([c, 80, chiSo(L, c)]); } const th = can.filter(x => x[2] < x[1]).map(x => `${CHI[x[0]]} ${x[1]}`);
    const cung = []; if (n === 4 && L.tran < 3) cung.push(`thắng 3 trận (${L.tran}/3)`); if (n >= 5 && L.tran < 6) cung.push(`thắng 6 trận (${L.tran}/6)`); 
    // cấp 7 trở lên: người tự đi thì chỉ còn ba thứ dẫn đường là trận mạc, ngôi đền cổ và ký ức của kiếp trước
    if (n >= 5 && n < 8 && !con(L, 'thay') && L.tran < 10) cung.push(`còn thầy, hoặc thắng 10 trận (${L.tran}/10)`);
    if (n === 7 && L.tran < 9) cung.push(`thắng 9 trận (${L.tran}/9)`); if (n >= 8 && L.tran < 12) cung.push(`thắng 12 trận (${L.tran}/12)`); if (n >= 8 && L.st < 4) cung.push('qua tuổi Trưởng thành');
    if (n === 9 && !L.van && !L.co.den_co && !L.co.ky_uc_mo && !L.honChin && DL.NHAN[L.vung].loai !== 'denhoang' && !(L.bl || []).some(o => o.xong && o.kq === 'thang')) cung.push('một dịp hiếm: vào đền cổ, đứng ở Thung Lũng Đền Hoang, nhớ lại một kiếp trước, gặp một vận may, hoặc thắng trong một năm bão lửa'); if (n === 10 && (L.van || 0) < vmCan(L)) cung.push(`thêm ${vmCan(L) - (L.van || 0)} phần vận may trong đời này (đang có ${L.van || 0}/${vmCan(L)})`);
    return { cap: n, can, thieu: th, cung, tiLe: Math.max(0, 90 - 30 * th.length) };
  }
  function dotPha(L, w, them_ = 0) { // them_: phần trăm được thêm nhờ giữ đúng nhịp lúc đột phá
    const d = doiPha(L); if (them_ > 0 && d.tiLe > 0) d.tiLe = Math.max(d.tiLe, Math.min(97, d.tiLe + them_)); let duoc = R() * 100 < d.tiLe; if (!duoc && !d.thieu.length && L.toc === 'Người') duoc = R() * 100 < d.tiLe;
    if (duoc) { const nam = doiTho(L, () => { L.cap++; L.capTho = Math.max(L.capTho || 0, L.cap); }); L.thanh = 0; L.dia = Math.min(100, L.dia + 5); const dd = L.prof === 'linh' && (L.cap === 3 || L.cap === 5) && L.capDD !== L.cap ? (L.capDD = L.cap, ` Có người xin theo tôi: ${them(L, 'dong_doi').ten}.`) : ''; if (w && L.cap === 9) w.honChin = 1; if (L.cap === 10) { if (w) { w.honChin = 0; w.hon = Math.floor((w.hon || 0) / 2); (w.thanh = w.thanh || []).push({ ten: L.ten, vung: L.vung, nam: L.namSinh + tuoi(L) }); } L.thuong = 0; } return `Đột phá thành công. Tôi là ${tenCap(L)}. ${NGH.dau(L)}${dd}${L.cap === 9 ? ' Từ hôm nay tôi không già đi nữa.' : nam > 0 && L.cap < 9 ? ` ${TT.LOI[L.duong || 'aura']}: sống thêm khoảng ${nam} năm.` : ''}`; }
    L.grip++; if (!d.thieu.length) { L.thanh = 50; return 'Chưa qua được. Tôi càng nắm chặt hơn.'; }
    if (R() < .5) { L.cap = Math.max(0, L.cap - 2); L.thanh = 0; L.them[0] -= 20; return `${NGH.CACH[L.duong || 'aura'].vo}. Tôi tụt hai cấp, Thể lực −20.`; }
    L.thanh = 50; return 'Ép lên không được. Tôi may mắn không vỡ gì.';
  }
  const tenCap = L => L.cap ? `${NGH.ten(L)}, ${NGH.CACH[L.duong || 'aura'].cap(L.cap)}` : 'người thường';
  // sức đánh từ đồ đang mặc; cầm đúng vũ khí của nghề thì thêm 4
  const vuKhi = L => TM.VAT[(L.mac || {}).vu_khi], quenTay = (L, k) => !!L.prof && TM.VAT[k].nghe === L.prof;
  const loaiVK = k => k && TM.VAT[k] && TM.VAT[k].hinh in VK.LOAI ? TM.VAT[k].hinh : null, loaiCam = L => loaiVK((L.mac || {}).vu_khi), danhDo = (L, k) => { const V = TM.VAT[k], l = loaiVK(k); return (V.danh || 0) + (quenTay(L, k) ? 4 : 0) + (l ? 2 * ((L.nang || {})[k] || 0) + (V.le ? bacVK(L, l) : 0) : 0); };
  const sucDo = L => dangMac(L).reduce((t, k) => t + danhDo(L, k), 0) + Math.max(0, bacVK(L, loaiCam(L)) - 1) + (L.prof === 'tho_ren' ? 2 * NGH.bac(L) : 0);
  const sucDanh = L => chiSo(L, L.duong === 'vong' ? 1 : 5) + (L.duong === 'than' ? 7 : 10) * L.cap + sucDo(L) + (trongHoi(L, 'khien') ? 4 : 0) + (trongHoi(L, 'rang') ? 3 : 0) + (L.bac - 1 || 0) * 5;

  // ---------- lễ thức tỉnh, thông thạo vũ khí và chiêu ----------
  const heVK = L => L.thuoc in { 'Lửa': 1, 'Nước': 1, 'Gió': 1, 'Đất': 1, 'Ánh sáng': 1, 'Bóng tối': 1 } ? L.thuoc : 'Đất';
  const ghiTu = (L, k, tu) => { L.tu = L.tu || {}; L.tu[k] = `${tu || 'Nhận được trên đường đời'}, năm tôi ${tuoi(L)} tuổi`; };
  const tranVK = L => Math.min(10, 5 + L.cap); // cấp càng cao thì tay càng đi được xa
  function bacVK(L, l) { if (!l) return 0; const d = (L.tt || {})[l] || 0; let b = 1; while (b < 10 && d >= VK.DIEM[b]) b++; return Math.min(b, tranVK(L)); }
  const hopVK = (L, l) => !L.tp ? 1 : l === L.tp.hop[0] ? 1.5 : l === L.tp.hop[1] ? 1.2 : .8;
  const thaoVK = (L, l) => { const b = bacVK(L, l), d = (L.tt || {})[l] || 0, a = VK.DIEM[b - 1], z = VK.DIEM[b]; return { bac: b, diem: d, dau: a, dich: z, chan: b < 10 && b >= tranVK(L), pt: b >= 10 ? 100 : Math.min(100, Math.round((d - a) / (z - a) * 100)) }; };
  const chieuVK = (L, l) => l ? Array.from({ length: 10 }, (_, i) => { const k = VK.chieu(l, i + 1, heVK(L)); k.co = bacVK(L, l) > i; return k; }) : [];
  const bacDung = (L, id) => { const n = (L.dc || {})[id] || 0; return n >= VK.DUNG[3] ? 3 : n >= VK.DUNG[2] ? 2 : n >= VK.DUNG[1] ? 1 : 0; };
  const thaoChieu = (L, k) => { const b = bacDung(L, k.id); return b ? { ...k, he: k.he * (1 + .07 * b), gia: Math.max(4, Math.round(k.gia * (1 - .06 * b))) } : k; };
  function congVK(L, l, x) { // trả về lời báo nếu lên bậc
    L.tt = L.tt || {}; const a = bacVK(L, l), t = L.tt[l] || 0; if (a >= tranVK(L) && a < 10 && t >= VK.DIEM[a]) return ''; const y = Math.max(1, Math.round(x * hopVK(L, l) * (L.tp ? .9 + .1 * L.tp.hang : 1))); L.tt[l] = Math.min(VK.DIEM[Math.min(9, tranVK(L))], t + y);
    const b = bacVK(L, l), T = VK.LOAI[l].ten; return b > a ? `Thông thạo ${T} lên bậc ${b}, ${VK.TEN_BAC[b - 1].toLowerCase()}. Chiêu mới: ${VK.chieu(l, b, heVK(L)).ten}.` : L.tt[l] > t ? `Thông thạo ${T} +${L.tt[l] - t}.` : '';
  }
  function sauTran(L, T, kq) { // dùng gì thì thạo nấy
    const ra = [], D = T.dung || {}, l = loaiCam(L); L.dc = L.dc || {}; let diem = 0;
    for (const v in D) { if (v === 'danh' || v.startsWith('w_')) diem += (v === 'danh' ? 2 : 3) * D[v]; if (/^(danh|giu|chay)$/.test(v)) continue; const a = bacDung(L, v); L.dc[v] = (L.dc[v] || 0) + D[v]; const b = bacDung(L, v); if (b > a) { const k = kyNang(L).mo.find(x => x.id === v); if (k) ra.push(`Chiêu ${k.ten}: ${VK.TEN_DUNG[b].toLowerCase()}. Mạnh hơn và đỡ tốn sức hơn.`); } }
    if (l) { const t = congVK(L, l, Math.min(18, diem) + (kq === 'thang' ? 10 : 4)); if (t) ra.push(t); } return ra;
  }
  function tapVK(L, i) { const l = loaiCam(L); if (!l || L.st < 2 || !(VK.LOAI[l].chi[i] > 0)) return ''; const t = congVK(L, l, 7); return t && ' ' + t; }
  // bộ chiêu mang vào trận: tối đa sáu. Người chơi ghim chiêu nào thì giữ chiêu ấy, còn lại tự chọn chiêu cao nhất mà đủ sức dùng
  const BO = 6;
  function boChieu(L) {
    const mo = kyNang(L).mo, mp = mpMax(L), ghim = (L.bo || []).map(id => mo.find(k => k.id === id)).filter(Boolean).slice(0, BO), con = mo.filter(k => !ghim.includes(k)), du = k => k.gia <= mp * .85, lay = (f, n) => con.filter(k => f(k) && du(k) && !ghim.includes(k)).sort((a, b) => b.gia - a.gia).slice(0, n), ra = ghim.slice(), them_ = ds => ds.forEach(k => { if (ra.length < BO && !ra.includes(k)) ra.push(k); });
    const vk = k => !!k.vk, dg = k => /^[avc]\d/.test(k.id), kh = k => !vk(k) && !dg(k); them_(lay(vk, 3)); them_(lay(dg, 2)); them_(lay(kh, 1)); them_(lay(() => true, BO)); them_(con.slice().sort((a, b) => a.gia - b.gia)); return ra;
  }
  function ghimChieu(L, id) { L.bo = (L.bo || []).filter(x => kyNang(L).mo.some(k => k.id === x)); if (L.bo.includes(id)) L.bo = L.bo.filter(x => x !== id); else if (L.bo.length < BO) L.bo.push(id); else return false; return true; }
  // rèn vũ khí: làm ở chợ, thợ rèn thì làm được ở mọi nơi và rẻ một nửa
  const tenDo = (L, k) => (L.dat || {})[k] ? `${L.dat[k]}, ${thuong(TM.VAT[k].ten)}` : TM.VAT[k].ten;
  function renGia(L, k) { const n = (L.nang || {})[k] || 0, l = loaiVK(k); if (!l || n >= 5) return null; const gia = Math.ceil(VK.GIA_REN[n] * (L.prof === 'tho_ren' ? .5 : 1)), can = n + 1, bac = bacVK(L, l); return { n, gia, can, thieu: !coCho(L) && L.prof !== 'tho_ren' ? 'phải tới nơi có chợ' : bac < can ? `cần thông thạo ${VK.LOAI[l].ten} bậc ${can}` : L.tien < gia ? 'chưa đủ Tiền bạc' : '' }; }
  function renDo(L, k) {
    const g = renGia(L, k); if (!g || g.thieu || !coDo(L, k)) return null; L.tien -= g.gia; L.nang = L.nang || {}; L.nang[k] = g.n + 1; let t = `Lửa lò, rồi nước lạnh. ${TM.VAT[k].ten} được rèn tới bậc ${g.n + 1}, Tấn công +2.`;
    if (g.n + 1 === 3) { L.dat = L.dat || {}; L.dat[k] = chon(VK.TEN_RIENG[heVK(L)].filter(x => !Object.values(L.dat).includes(x)).concat([])) || VK.TEN_RIENG[heVK(L)][0]; t += ` Người thợ hỏi tên nó là gì. Tôi nói mà không cần nghĩ: ${L.dat[k]}.`; } return t;
  }
  // lễ thức tỉnh: b = 0 bước vào, b = 1 biết thiên phú và chọn vũ khí
  const leNoi = L => L.cls === 'DD' ? 'dan_den' : L.nuocSinh, leMo = L => VK.LE[leNoi(L)] || VK.LE.Elvar;
  function leVao(L, w, i) {
    const c = VK.CACH_VAO[i], ra = []; apDung(L, c[2].split(' '), ra); const top = troi(L), ds = Object.keys(VK.LOAI), diem = l => { const V = VK.LOAI[l]; let s = 1 + (V.toc.includes(L.nua) ? 6 : 0); if (c[3] !== 'may') s += V.chi.reduce((t, x, j) => t + x * chiSo(L, j), 0) * (c[3] === 'chi' ? .5 : .2); if (V.tinh.includes(top)) s += c[3] === 'tinh' ? 26 : c[3] === 'chi' ? 6 : 0; return Math.pow(s, 1.6); };
    const a = can(ds, ds.map(diem)), con_ = ds.filter(x => x !== a), b = can(con_, con_.map(diem)), nho = w && w.tayNho && w.tayNho.loai, x = nho && nho !== a && nho !== b ? nho : chon(ds.filter(y => y !== a && y !== b));
    const he = VK.TI_HANG.slice(); if (c[3] === 'may') { he[0] += 8; he[3] += 5; he[4] += 3; } const so = [5, 0, 1, 2, 3].map(j => [j, HS[L.nua][j] * 20 + chiSo(L, j) + R() * 25]).sort((p, q) => q[1] - p[1])[0][0];
    L.tp = { hop: [a, b], moi: [a, b, x], hang: 1 + VK.TI_HANG.indexOf(can(VK.TI_HANG, he)), so, he: heVK(L), xong: 0 }; if (nho) { L.tt = L.tt || {}; L.tt[nho] = (L.tt[nho] || 0) + w.tayNho.diem; L.tp.nho = nho; }
    return { ke: c[1], ra };
  }
  function leNhan(L, i) {
    const l = L.tp.moi[i], k = 'le_' + l; L.tp.xong = 1; L.tp.chon = l; ghiTu(L, k, `Được trao ở ${leMo(L).ten}`); L.tui = L.tui.filter(x => x !== k); const cu = L.mac.vu_khi === k ? null : L.mac.vu_khi; /* có thể đã nhặt đúng món này ở mộ kiếp trước */ if (L.tui.length >= TOI_DA) L.tui.shift(); L.mac.vu_khi = k; if (cu) L.tui.push(cu); const cat = cu ? ` Tôi cất ${thuong(TM.VAT[cu].ten)} vào túi.` : ''; L.tt = L.tt || {}; L.tt[l] = L.tt[l] || 0;
    const ra = [`Tôi có thêm: ${TM.VAT[k].ten}. Chiêu đầu tiên: ${VK.chieu(l, 1, heVK(L)).ten}, hệ ${heVK(L)}.${cat}`]; if (L.cls !== 'DD') { const u = doiUy(L, L.tp.hang > 2 ? 5 : 2); ra.push(`Uy tín +${u}.`); } else { const y = cong(L, 2, 3); if (y) ra.push(`Ý chí +${y}.`); }
    return { ke: leMo(L).trao + (L.tp.nho === l ? ' ' + VK.NHO : ''), ra };
  }
  const leThu = (L, w) => { if (!L.tp) leVao(L, w, Math.floor(R() * 3)); leNhan(L, R() < .7 ? 0 : 1 + Math.floor(R() * 2)); }; // máy kiểm
  // lực chiến: một con số gộp để thấy mình mạnh lên, so với người thường cùng chặng đời
  const lucChien = L => Math.round((sucDanh(L) * 2 + hpMax(L) * .6 + mpMax(L) * .4 + giap(L) * 4 + khang(L) * .4 + kyNang(L).mo.length * 2) * vuotTran(L));
  const soLuc = L => { const t = lucChien(L) / [0, 105, 160, 215, 270, 295][L.st || 1]; return t < .75 ? 'yếu hơn phần lớn người cùng tuổi' : t < 1 ? 'gần bằng người thường cùng tuổi' : t < 1.25 ? 'nhỉnh hơn người cùng tuổi' : t < 1.6 ? 'thuộc loại mạnh trong vùng' : t < 2.3 ? 'cả vùng nghe tên' : t < 3.5 ? 'cả nước nghe tên' : 'cả năm nước không có mấy người như vậy'; };

  // điểm lạ quanh vùng: mộ kiếp trước chưa ghé, rồi 2-3 chuyện rải rác. Điểm giữ nguyên cho tới khi ghé hoặc rời vùng
  function diemLa(L, w, RR) {
    if (!L.diem || L.diem.vung !== L.vung || !L.diem.ds.length) {
      const loai = DL.NHAN[L.vung].loai, hop = r => (!r.nuoc || r.nuoc === DL.NHAN[L.vung].nuoc) && (!r.o || r.o.includes(loai)) && (r.st || [1, 5])[0] <= L.st && (r.st || [1, 5])[1] >= L.st, n = L.the === 'tai_gio' || L.the === 'mui_san' ? 3 : 2; L.rr = L.rr || {};
      let ds = RR.filter(r => !L.rr[r.id] && hop(r)); if (ds.length < n) { L.rr = {}; ds = RR.filter(hop); } const lay = [];
      while (lay.length < n && ds.length) { const r = can(ds, ds.map(x => (x.o ? 3 : 1) * (/^q/.test(x.id) ? .4 : 1))); ds = ds.filter(x => x !== r); lay.push(r.id); } L.diem = { vung: L.vung, ds: lay };
    }
    return L.diem.ds.map(id => ({ rr: id }));
  }
  function vaoDiem(L, d) { L.rr[d.rr] = 1; L.diem.ds = L.diem.ds.filter(x => x !== d.rr); return d; }
  const TOI_DA = 12;
  // mặc vào ô của món đồ; đồ đeo có hai ô. Trả về món vừa bị thay ra (đã về túi)
  const oCho = (L, k) => { const o = TM.VAT[k].o; return o === 'deo' && L.mac.deo && !L.mac.deo2 ? 'deo2' : o; };
  const macDuoc = (L, k) => !!TM.VAT[k].o && (TM.VAT[k].o === 'deo' || L.st >= 2);
  function mac(L, k, o) { if (!L.tui.includes(k) || !macDuoc(L, k)) return null; o = o || oCho(L, k); if (o.replace('2', '') !== TM.VAT[k].o) return null; const cu = L.mac[o]; L.tui = L.tui.filter(x => x !== k); L.mac[o] = k; if (cu) L.tui.push(cu); return `Tôi ${TM.VAT[k].o === 'vu_khi' ? 'cầm' : TM.VAT[k].o === 'deo' ? 'đeo' : 'mặc'} ${thuong(TM.VAT[k].ten)}.`; }
  function coi(L, o) { const k = L.mac[o]; if (!k) return null; if (L.tui.length >= TOI_DA) return 'Túi đã đầy, không còn chỗ để cất.'; delete L.mac[o]; L.tui.push(k); return `Tôi cất ${thuong(TM.VAT[k].ten)} vào túi.`; }
  const thuong = s => s.charAt(0).toLowerCase() + s.slice(1);
  // ô đang trống thì mặc luôn cho đỡ phải mở túi
  const tuMac = (L, k) => macDuoc(L, k) && !L.mac[oCho(L, k)] ? !!mac(L, k) : false;
  // chợ: mỗi vùng mỗi chặng đời bày sẵn sáu món, xem không tốn lượt. Bán lại được nửa giá
  const COCHO = ['thanh', 'cang', 'thap', 'den', 'trai'], coCho = L => COCHO.includes(DL.NHAN[L.vung].loai);
  const giaBan = (k, L) => Math.max(2, Math.floor((TM.VAT[k].gia || (TM.VAT[k].hiem ? 40 : 8)) / 2 * (L && L.prof === 'thuong_gia' ? 1 + .2 * NGH.bac(L) : 1))), giaMua = (L, k) => Math.max(2, Math.round(TM.VAT[k].gia * (L.prof === 'thuong_gia' ? .8 - .1 * NGH.bac(L) : 1)));
  function hangCho(L) { if (!coCho(L)) return []; const m = L.vung + L.st; L.cho = L.cho || {}; if (!L.cho[m]) { const n = DL.NHAN[L.vung].nuoc, f = Object.keys(TM.VAT).filter(k => TM.VAT[k].gia && !TM.VAT[k].tho && k !== 'co_bac' && (!TM.VAT[k].nuoc || TM.VAT[k].nuoc.includes(n)) && (L.st > 1 || TM.VAT[k].o !== 'vu_khi') && L.st >= (TM.VAT[k].st || 1)), ra = ['co_bac'], cua = TM.DO_NGHE[L.prof], hon = 'tot_' + loaiCam(L); if (cua && f.includes(cua) && !coDo(L, cua)) ra.push(cua); if (f.includes(hon) && !coDo(L, hon)) ra.push(hon); const th = Object.keys(TT.THUOC).filter(k => L.st > 2 && !(L.uong || []).includes(k) && !coDo(L, k)); if (th.length) ra.push(can(th, th.map(k => 60 / TM.VAT[k].tho))); while (ra.length < 6) { const k = chon(f.filter(x => !ra.includes(x))); ra.push(k); } L.cho[m] = ra; } return L.cho[m]; }
  function mua(L, k) { const g = giaMua(L, k); if (!hangCho(L).includes(k) || L.tien < g || coDo(L, k) || L.tui.length >= TOI_DA) return null; L.tien -= g; L.cho[L.vung + L.st] = L.cho[L.vung + L.st].filter(x => x !== k); ghiTu(L, k, `Mua ở chợ ${DL.NHAN[L.vung].ten}`); L.tui.push(k); return `Tôi mua ${thuong(TM.VAT[k].ten)}${tuMac(L, k) ? ', và dùng luôn' : ''}.`; }
  function ban(L, k) { if (!coCho(L) || !L.tui.includes(k)) return null; L.tui = L.tui.filter(x => x !== k); L.tien = Math.min(100, L.tien + giaBan(k, L)); return `Tôi bán ${thuong(TM.VAT[k].ten)}.`; }
  function nhanDo(L, k, tu) {
    if (k !== '*' && !coDo(L, k)) ghiTu(L, k, tu);
    if (k === '*') { const c = Object.keys(TM.VAT).filter(x => !coDo(L, x) && !TM.VAT[x].hiem && !(TM.VAT[x].tho && (L.st < 3 || (L.uong || []).includes(x)))); k = chon(c); ghiTu(L, k, tu); }
    if (coDo(L, k)) { L.tien = Math.min(100, L.tien + 5); return 'Tôi đã có món này rồi, nên bán lại. Tiền bạc +5.'; }
    if (L.tui.length >= TOI_DA) { const bo = L.tui.shift(); L.tui.push(k); return `Tôi có thêm: ${TM.VAT[k].ten}. Túi đầy, tôi bỏ lại ${TM.VAT[bo].ten.toLowerCase()}.`; }
    L.tui.push(k); return `Tôi có thêm: ${TM.VAT[k].ten}. ${TM.VAT[k].duoc}.${tuMac(L, k) ? ' Tôi dùng luôn.' : ''}`;
  }
  function dungDo(L, k) {
    if (!coDo(L, k) || !TM.VAT[k].dung) return null; if (k === 'co_bac' && !L.thuong) return 'Tôi không có vết thương nào. Giữ lại đã.'; if (TM.VAT[k].tho && (L.uong || []).includes(k)) return 'Thứ này cả đời chỉ có tác dụng một lần, và tôi đã uống rồi.'; if (TM.VAT[k].tho && L.cap >= 9) return 'Tôi đã không già đi nữa. Thứ này để dành cho người khác.';
    L.tui = L.tui.filter(x => x !== k); if (k === 'co_bac') { L.thuong--; return 'Tôi đắp cỏ lên vết thương. Sáng ra nó đã khép miệng.'; }
    if (TM.VAT[k].tho) { const T = TT.THUOC[k], m = T.hai.match(/([A-Z]+)-(\d+)/), nam = doiTho(L, () => { L.uong = (L.uong || []).concat(k); }), y = cong(L, SI[m[1]], -Math.ceil(m[2] * (L.prof === 'thay_thuoc' ? .5 : 1))); return `${T.uong} Tôi sống thêm khoảng ${nam} năm. ${CHI[SI[m[1]]]} ${dauY(y)}.`; }
    L.grip--; L.co.ky_uc_mo = 1; return 'Thư viết: “Đừng giữ chặt quá. Lần nào cũng vậy.” Tôi bớt nắm chặt một chút.';
  }
  function boDo(L, k) { L.tui = L.tui.filter(x => x !== k); for (const o in L.mac) if (L.mac[o] === k) delete L.mac[o]; }
  const benCua = k => TM.VAT[k].ben || DV.BEN[k] || 0; // 1 không bao giờ hỏng, 100 còn được trăm năm, 0 mục theo người

  // hiệu ứng nhỏ dùng chung cho chuyện rải rác, việc của hội, quà của hội
  function hieuUng(c, L, w) {
    const ra = []; if (c.p) { L.p[c.p]++; L.tang.push(c.p); } if (c.ta) L.ta = Math.max(-100, Math.min(100, L.ta + c.ta)); if (c.g) L.grip += c.g;
    if (c.chi) { const x = cong(L, c.chi[0], c.chi[1]); if (x) ra.push(`${CHI[c.chi[0]]} ${x > 0 ? '+' : '−'}${Math.abs(x)}.`); }
    if (c.tien) { const t = L.tien; L.tien = Math.max(0, Math.min(100, L.tien + c.tien)); if (L.tien !== t) ra.push(`Tiền bạc ${c.tien > 0 ? '+' : '−'}${Math.abs(L.tien - t)}.`); }
    if (c.uy) { const x = doiUy(L, c.uy); if (!c.ra) ra.push(`Uy tín ${x > 0 ? '+' : '−'}${Math.abs(x)}.`); }
    if (c.add) ra.push(`Thêm ${NHOM[c.add]}: ${them(L, c.add).ten}.`); if (c.them) ra.push(`Thêm ${NHOM[c.them]}: ${them(L, c.them).ten}.`);
    if (c.set) c.set.forEach(f => { if (!L.co[f]) L.nguon[f] = L.nhat.length ? L.nhat.length - 1 : 0; L.co[f] = 1; }); if (c.do) ra.push(nhanDo(L, c.do)); if (c.xoa) ['toi_ac', 'bi_truy_na', 'toi_tho_au'].forEach(f => { delete L.co[f]; });
    if (c.ra) ra.push(c.ra); return ra;
  }
  const chonRR = (c, L, w) => hieuUng(c, L, w);

  // ---------- trận đánh theo HP. Đầu hiệp đối thủ báo ý định và sát thương; không có may rủi trong đòn ----------
  // ý định: lao (đánh thường), nang (đòn nặng, hiệp sau chắc chắn sơ hở), thu (phòng thủ), ho (sơ hở)
  const QD = typeof QUAI_DANH !== 'undefined' ? QUAI_DANH : require('./quai.js').QUAI_DANH; // chiêu riêng của từng đối thủ
  const HOP = { 'danh-phep': 'Tôi đánh trúng, và phép cũng trúng tôi.', 'danh-tam': 'Tôi đánh trúng, giữa lúc đầu óc bị lục lọi.', 'giu-phep': 'Tôi che người. Phép vẫn lọt qua một phần.', 'giu-tam': 'Tôi nhắm mắt, giữ chặt lấy mình.', 'danh-lao': 'Hai bên cùng ra đòn.', 'danh-nang': 'Tôi đánh trúng, và lãnh trọn đòn nặng.', 'danh-thu': 'Đòn của tôi trúng vào tay che.', 'danh-ho': 'Đúng lúc. Trúng ngay chỗ hở.', 'giu-lao': 'Tôi đỡ đòn rồi trả lại một nhát.', 'giu-nang': 'Tôi đỡ được đòn nặng, và đối thủ mất đà.', 'giu-thu': 'Hai bên nhìn nhau. Tôi lấy lại hơi.', 'giu-ho': 'Tôi thủ kỹ quá, để lỡ mất một nhịp.', 'chieu-lao': 'Chiêu trúng, nhưng tôi cũng dính đòn.', 'chieu-nang': 'Chiêu trúng, và tôi lãnh trọn đòn nặng.', 'chieu-thu': 'Thế thủ vỡ tung.', 'chieu-ho': 'Chiêu trúng ngay chỗ hở.' };
  const BU_DO = 7; // ai cũng có đồ mặc, nên đối thủ cũng cứng hơn chừng đó
  const hpMax = L => 70 + (L.duong === 'than' ? 9 * L.cap : 0) + Math.round((chiSo(L, 0) + L.thuong * 5) * .6), hp = L => Math.max(1, Math.round(hpMax(L) * (chiuDung(L) - L.thuong) / chiuDung(L)));
  // mỗi chỉ số một, hai vai. Sức mạnh: sát thương. Thể lực: HP và Aura. Trí tuệ: sát thương phép và Mana. Ý chí: kháng phép và kháng tâm trí. Khéo léo: phản đòn và bỏ chạy
  const tenMp = L => L.duong === 'vong' && L.cap ? 'Mana' : L.duong === 'aura' && L.cap ? 'Aura' : 'Hơi sức', mpMax = L => 24 + Math.round(chiSo(L, L.duong === 'vong' && L.cap ? 1 : 0) * .4) + 8 * L.cap, khang = L => Math.round(100 * chiSo(L, 2) / (chiSo(L, 2) + 60));
  // kỹ năng. he: hệ số sát thương · xuyen: không bị phòng thủ cản · chan: phần đòn địch bị chặn · dot, yeu, choang, hoi, hut, manh: tác dụng thêm
  const HE_PHEP = {
    'Lửa': ['Cầu lửa', 'Khiên lửa', 'Mưa lửa', 'Vòng lửa trói', 'Mặt trời rơi', { dot: 6 }], 'Nước': ['Roi nước', 'Màn nước', 'Sóng dữ', 'Trói băng', 'Biển dựng', { yeu: 2 }], 'Gió': ['Lưỡi gió', 'Vách gió', 'Bão xoáy', 'Lồng gió', 'Trời lặng', { xuyen: 1, chan: .3 }],
    'Đất': ['Gai đá', 'Tường đá', 'Đất sụt', 'Chân đá', 'Núi đổ', { chan: .5 }], 'Ánh sáng': ['Tia sáng', 'Khiên sáng', 'Mưa sao', 'Lóa mắt', 'Bình minh', { hoi: .1 }], 'Bóng tối': ['Vuốt bóng', 'Áo bóng', 'Đêm tràn', 'Níu bóng', 'Nguyệt thực', { hut: .35 }] };
  const KN_AURA = [{ id: 'a1', cap: 1, ten: 'Chém ra aura', gia: 14, he: 1.45, xuyen: 1 }, { id: 'a2', cap: 2, ten: 'Áo giáp aura', gia: 14, he: 0, chan: .8, manh: 1 }, { id: 'a3', cap: 3, ten: 'Bước chớp', gia: 28, he: 1.1, chan: 1 }, { id: 'a4', cap: 4, ten: 'Chém đôi', gia: 28, he: 2.3 }, { id: 'a5', cap: 5, ten: 'Uy áp', gia: 24, he: .7, choang: 1 }, { id: 'a6', cap: 6, ten: 'Nhát chém cuối', gia: 45, he: 3.3, xuyen: 1 }, { id: 'a7', cap: 7, ten: 'Vùng aura', gia: 28, he: 0, chan: .9, yeu: 2, manh: 1 }, { id: 'a8', cap: 8, ten: 'Chém tới hồn', gia: 46, he: 3.4, xuyen: 1, hut: .3 }, { id: 'a9', cap: 9, ten: 'Thân hóa aura', gia: 40, he: 0, chan: 1, hoi: .4 }, { id: 'a10', cap: 10, ten: 'Cắt một sợi chỉ', gia: 60, he: 4.8, xuyen: 1, choang: 1 }];
  const knPhep = t => { const H = HE_PHEP[t], x = H[5]; return [{ id: 'v1', cap: 1, ten: H[0], gia: 14, he: 1.35, ...x }, { id: 'v2', cap: 2, ten: H[1], gia: 14, he: 0, chan: .8, manh: 1 }, { id: 'v3', cap: 3, ten: H[2], gia: 26, he: 1.95, ...x }, { id: 'v4', cap: 4, ten: 'Mana chữa lành', gia: 22, he: 0, hoi: .32 }, { id: 'v5', cap: 5, ten: H[3], gia: 24, he: .7, choang: 1 }, { id: 'v6', cap: 6, ten: H[4], gia: 45, he: 3, ...x }, { id: 'v7', cap: 7, ten: 'Đổi thế đất', gia: 32, he: 1.6, choang: 1, yeu: 2 }, { id: 'v8', cap: 8, ten: 'Giữ lại một khắc', gia: 36, he: 0, chan: 1, doc: 1, manh: 1 }, { id: 'v9', cap: 9, ten: 'Nói ra thành luật', gia: 50, he: 3.8, xuyen: 1, yeu: 2 }, { id: 'v10', cap: 10, ten: 'Cắt một sợi chỉ', gia: 60, he: 4.8, xuyen: 1, choang: 1 }]; };
  const KN_TOC = { 'Thú nhân': ['Vồ', { he: 1.45 }], 'Elf': ['Lách vào điểm mù', { he: 1.2, xuyen: 1 }], 'Lùn': ['Húc bằng vai', { he: 1.1, chan: .5 }], 'Ma tộc': ['Hất tro vào mắt', { he: .8, yeu: 2 }], 'Người': ['Liều một đòn', { he: 1.45 }] };
  function kyNang(L) { // mọi kỹ năng đã mở, và kỹ năng kế tiếp còn khóa
    const rg = NGH.chieu(L); if (rg && rg.he_phep) Object.assign(rg, HE_PHEP[L.thuoc] ? HE_PHEP[L.thuoc][5] : {}); const t = KN_TOC[L.nua] || KN_TOC['Người'], ds = [{ id: 't', cap: 0, ten: t[0], gia: 16, ...t[1] }]; if (L.nhanh) ds.push({ id: 'h', cap: 0,  ten: TM.NHANH[L.nhanh].chieu, gia: 18, he: 1.5 + .2 * (L.bac - 1), xuyen: 1 });
    const cay = L.duong === 'aura' ? KN_AURA.slice() : L.duong === 'vong' ? knPhep(L.thuoc) : L.duong === 'than' ? NGH.THAN.slice() : []; if (rg) cay.push(rg, ...VN.CHIEU[L.prof].map(k => ({ ...k }))); cay.sort((a, b) => a.cap - b.cap); return { mo: chieuVK(L, loaiCam(L)).filter(k => k.co).reverse().concat(cay.filter(k => k.cap <= L.cap), ds.reverse()).map(k => thaoChieu(L, k)), khoa: cay.find(k => k.cap > L.cap) || null };
  }
  const moTaKN = (L, k) => [k.xuyen && 'xuyên phòng thủ', k.chan && (k.chan >= 1 ? 'né hết đòn' : `chặn ${Math.round(k.chan * 100)}%`), k.dot && 'đốt 3 hiệp', k.yeu && 'địch yếu đi 2 hiệp', k.choang && 'hiệp sau địch sơ hở', k.hoi && `hồi ${Math.round(hpMax(L) * k.hoi)} HP`, k.hut && 'hút máu', k.manh && 'đòn sau mạnh hơn', k.dau && 'HP càng thấp đánh càng mạnh', k.doc && 'hiệp sau chỉ nhận một nửa', k.ket === 'tien' && 'dừng trận, mất 6 Tiền bạc', k.ket === 'loi' && 'chắc chắn rút được'].filter(Boolean).join(', ');
  function yDinh(T) { // đối thủ có chiêu riêng thì bớt đánh thường
    const c = T.dang, q = QD[T.id] || {}, d = T.choang || c === 'nang' ? 'ho' : can(['lao', 'nang', 'thu', 'ho', 'phep', 'tam'], [q.phep || q.tam ? 24 : 42, 16, c === 'thu' ? 0 : 18, c === 'ho' ? 0 : 20, q.phep ? 22 : 0, q.tam && c !== 'tam' ? 18 : 0]), trc = TRC.find(t => t.id === T.id), ds = (trc && trc.dang || TM.THE_DUNG)[d].filter(x => x !== T.cau); T.choang = 0; T.dang = d; T.cau = chon(ds);
  }
  // từ cấp 7 trở lên, và ở dạng Nguyên thủy, đối thủ không còn mạnh lên theo mình nữa: gây nhiều hơn, nhận ít hơn
  const vuotTran = L => 1 + .35 * Math.max(0, L.cap - 6) + (L.bac === 5 ? .8 : 0);
  function vaoTran(L, c, id) { const trc = TRC.find(t => t.id === id), E = trc ? Math.round(trc.k * (MUC[trc.bl ? L.st : trc.st[0]] + TANG * Math.max(0, sucDanh(L) - MUC[trc.bl ? L.st : trc.st[0]]))) : c.danh + BU_DO, T = { id, so: 0, me: 0, ai: c.ai || 'Đối thủ', danh: E, mauMax: Math.round(E * (1.3 + .04 * Math.max(0, bacVK(L, loaiCam(L)) - 1))), hpMax: hpMax(L), hp: hp(L), mpMax: mpMax(L), mp: mpMax(L), hiep: 1, dot: 0, yeu: 0, manh: 0, ke: [] }; T.mau = T.mauMax; yDinh(T); if (T.dang === 'thu' || trc && T.dang === 'nang') T.dang = 'lao', T.cau = chon((trc && trc.dang || TM.THE_DUNG).lao); if (trc) T.tran = Math.round(T.hpMax * .4); return T; }
  // tỉ lệ thoát: Khéo léo so với sức địch. Địch sơ hở thì dễ, địch dồn đòn nặng thì khó
  const tiLeChay = (L, T) => coDo(L, 'dong_xu') || L.the === 'bong_day' || L.nhanh === 'Gió' || L.nhanh === 'Bóng xám' ? 100 : Math.round(Math.max(10, Math.min(95, 15 + 55 * chiSo(L, 3) / T.danh + { lao: 0, nang: -15, thu: 10, ho: 25, phep: 0, tam: -10 }[T.dang])));
  // một việc trong hiệp này gây ra bao nhiêu, nhận vào bao nhiêu. viec: danh | giu | chay | mã kỹ năng
  function tinhDon(L, T, viec) {
    const tl = sucDanh(L) / T.danh, V = vuKhi(L), K = V && TM.KIEU[V.kieu], d = T.dang, k = kyNang(L).mo.find(x => x.id === viec), thuc = !/thu|ho/.test(d);
    let gay = viec === 'chay' ? 0 : viec === 'giu' ? 21 * chiSo(L, 3) / T.danh * ({ lao: .7, nang: .9 }[d] || 0) : 21 * tl * (k ? k.he * (d === 'ho' ? 1.3 : d === 'thu' && !k.xuyen ? .45 : 1) : { thu: .35, ho: 1.5 }[d] || 1);
    if (k && k.dau) gay *= 1 + 1.2 * (1 - T.hp / T.hpMax); if (gay && T.manh) gay *= 1.3; if (gay && T.so) gay *= .6; if (k && gay && K && !K[1]) gay += K[2]; if (viec === 'danh' && K && (K[1] === d || K[1] === 'lao' && d === 'nang')) gay += K[2];
    // đòn thường thì giáp đỡ; đòn phép và tâm trí thì chỉ Ý chí đỡ được
    const kh = khang(L) / 100, goc = !thuc ? 0 : d === 'phep' || d === 'tam' ? 31 / tl * (d === 'phep' ? 1.8 : 1) * (T.yeu ? .7 : 1) * (1 - kh) : Math.max(3, 31 / tl * (d === 'nang' ? 1.9 : 1) * (T.yeu ? .7 : 1) - giap(L)), chan = viec === 'giu' ? d === 'phep' ? .4 : .6 : k && k.chan || 0;
    const vt = vuotTran(L); return { gay: Math.round(gay * vt), nhan: Math.round(Math.min(goc, T.tran || 1e9) / vt * (1 - chan) * (T.doc ? .5 : 1)), gia: k ? k.gia : 0, k, trung: d === 'tam' && chan < 1 ? Math.max(5, Math.round(100 - khang(L) - (viec === 'giu' || k && k.manh ? 25 : 0))) : 0 };
  }
  // đánh nhanh: tự chọn nút lợi nhất mỗi hiệp, cùng luật và cùng may rủi như tự bấm
  function donHay(L, T) {
    const ds = ['danh', 'giu'].concat(boChieu(L).filter(k => k.gia <= T.mp && !T.me && !k.ket).map(k => k.id)); let m = -99, r = 'danh';
    ds.forEach(v => { const d = tinhDon(L, T, v), k = d.k || {}, x = d.gay / T.mauMax - 1.05 * d.nhan / T.hpMax - d.gia * .003 + (d.gay >= T.mau ? 9 : 0) + (k.choang ? .2 : 0) + (k.hoi ? Math.min(k.hoi, 1 - T.hp / T.hpMax) : 0) + (k.dot ? .08 : 0) + (k.yeu ? .08 : 0); if (x > m) m = x, r = v; }); return r;
  }
  function raDon(L, T, viec) { // trả về null nếu còn đánh tiếp, hoặc 'thang' | 'thua' | 'chay'
    if (viec === 'chay' && R() * 100 < tiLeChay(L, T)) return 'chay';
    const { gay, nhan, gia, k, trung } = tinhDon(L, T, viec); if (k && (T.mp < gia || T.me)) return null; if (k && k.ket) { if (k.ket === 'tien' && L.tien < 6) return null; if (k.ket === 'tien') L.tien -= 6; return 'chay'; } T.dung = T.dung || {}; T.dung[viec] = (T.dung[viec] || 0) + 1; T.doc = 0; if (k && k.doc) T.doc = 1; if (k && L.nhanh === 'Tro' && k.id === 'h') L.ta = Math.max(-100, L.ta - 5);
    if (gay && T.manh) T.manh = 0; if (gay) T.so = 0; T.me = 0; const chay = Math.min(T.mau - gay, T.dot > 0 ? 6 : 0); T.mau = Math.max(0, T.mau - gay - Math.max(0, chay)); if (T.dot > 0) T.dot--; if (T.yeu > 0) T.yeu--;
    let hoi = 0; if (k) { T.mp -= gia; if (k.dot) T.dot = 3; if (k.yeu) T.yeu = k.yeu; if (k.choang) T.choang = 1; if (k.manh) T.manh = 1; hoi = Math.round((k.hoi ? T.hpMax * k.hoi : 0) + (k.hut ? gay * k.hut : 0)); }
    const ha = T.mau <= 0, dau = ha ? 0 : nhan; hoi = Math.min(hoi, T.hpMax - T.hp); T.hp = Math.max(0, T.hp + hoi - dau); T.mp = Math.min(T.mpMax, T.mp + (viec === 'giu' ? 12 : 4));
    let tac = ''; if (T.dang === 'tam' && !ha && T.hp > 0) { const e = QD[T.id].tam[1]; if (R() * 100 < trung) { if (e === 'so') T.so = 1; else if (e === 'me') T.me = 1; else T.mp = Math.max(0, T.mp - 18); tac = { so: 'Tôi hoảng sợ, đòn sau yếu đi.', me: 'Tôi rối trí, hiệp này không dùng được kỹ năng.', rut: `Tôi bị rút mất 18 ${tenMp(L)}.` }[e]; } else tac = 'Ý chí tôi đứng vững.'; }
    T.ke.push({ viec, dang: T.dang, tac, gay, nhan: dau, hoi, chay: Math.max(0, chay), cau: k ? `Tôi dùng ${k.ten}.` : viec === 'chay' ? 'Tôi quay lưng chạy, nhưng bị chặn lại.' : HOP[viec + '-' + T.dang] });
    if (ha) return 'thang'; if (T.hp <= 0) return 'thua'; T.hiep++; if (T.hiep > 25) return 'chay'; yDinh(T); return null;
  }
  function xongTran(L, w, c, T, kq) {
    const ra = sauTran(L, T, kq); const hoc = x => { x = Math.max(1, Math.round(x * heTuChat(L) * heHon(L))); if (L.duong && L.thanh < 100) { const t = Math.min(100 - L.thanh, x); L.thanh += t; ra.push(`${NGH.CACH[L.duong].ten} +${t} nhờ trận đánh.`); } }; if (kq === 'chay') return ['Tôi thoát được, không mất gì ngoài hơi thở.'].concat(ra);
    if (kq === 'thang') { L.tran++; ra.push(`Tôi hạ được đối thủ sau ${T.ke.length} hiệp.`); const h = hieuUng({ p: c.p, ta: c.ta, tien: c.thuong, set: c.set, do: c.do }, L, w), b = NGH.bac(L); hoc(L.cap < 3 ? 8 : c.nhe ? 45 : 60); if (b) { if (L.prof === 'hiep_si') doiUy(L, b); if (L.prof === 'linh_danh_thue') L.tien = Math.min(100, L.tien + 3 * b); if (L.prof === 'dau_si' && L.thuong) { L.thuong--; ra.push('Tiếng reo làm tôi quên đau. Một vết thương đã lành.'); } if (L.prof === 'dao_tac' && R() < .25 * b) ra.push(nhanDo(L, '*', 'Lấy được sau một trận đánh')); } if (L.st > 1 && !c.do && R() < .14) { const v = chon(Object.keys(TM.VAT).filter(x => loaiVK(x) && TM.VAT[x].gia && L.st >= (TM.VAT[x].st || 1) && !coDo(L, x))); if (v && L.tui.length < TOI_DA) ra.push('Đối thủ bỏ lại vũ khí. ' + nhanDo(L, v, `Đối thủ bỏ lại sau trận đánh`)); } return ra.concat(h); }
    ra.push(kq === 'chay_dau' ? 'Tôi quay lưng chạy, và lưng tôi lãnh một đòn.' : 'Tôi hết HP và gục xuống. Lúc tỉnh lại thì không còn ai.'); if (kq === 'thua') hieuUng({ p: c.p }, L, w); if (L.the === 'tay_lo' || L.nhanh === 'Lò') L.grip++;
    hoc(4); if (c.nhe && (L.st === 1 || L.thuong + 1 >= chiuDung(L))) { ra.push('Người tôi ê ẩm, nhưng không có gì gãy.'); return ra; }
    if (L.mac.ao === 'giap_cu') { boDo(L, 'giap_cu'); ra.push('Áo giáp cũ đỡ thay tôi rồi vỡ làm đôi.'); return ra; }
    L.thuong++; if (L.thuong < chiuDung(L)) { ra.push(`Tôi mang một vết thương. HP tối đa lúc này còn ${hp(L)}/${hpMax(L)}.`); return ra; }
    if (L.gift === 'may_man' && !L.dungMay) { L.dungMay = 1; L.thuong = 1; ra.push('May mắn kỳ lạ: tôi thoát chết đúng một lần trong đời.'); } else { L.chet = c.chet || 'một trận đánh'; ra.push('Vết thương lần này quá nặng.'); } return ra;
  }

  // ---------- huyết mạch: bốn bậc trên bậc thường, đo bằng chỉ số chạm 100 ----------
  // bậc 5, Nguyên thủy: mỗi tộc một dạng, thử thách ở nơi tộc ra đời. hoa: vùng đất người ấy nằm xuống sẽ thành gì
  const GOC_TOC = {
    'Thú nhân': { ten: 'Thú Nguyên Sơ', noi: ['Mỏ Bạc Phương Bắc'], hoa: 'đồng cỏ hoang', tranh: 'canh_thapbac_3', thach: 'Trên nền đá có một vết chân, to bằng cái ao. Tôi đặt chân mình vào. Vừa khít.' },
    'Elf': { ten: 'Elf Đầu Tiên', noi: ['rung_bien'], hoa: 'rừng', tranh: 'den_co_rung', thach: 'Cả Rừng Biên nín thở cùng một lúc. Nó đang đợi tôi thở trước.' },
    'Lùn': { ten: 'Người Núi Đầu Tiên', noi: ['mo_da'], hoa: 'núi', tranh: 'ham_mo_tuong', thach: 'Dưới đáy Mỏ Đá Xám có một bệ đá trống, giữa hai hàng tượng. Tên tôi đã khắc sẵn ở đó, bằng nét chữ của chính tôi.' },
    'Ma tộc': { ten: 'Bóng Đầu Tiên', noi: ['Hố Một Vạn'], hoa: 'vùng hoàng hôn', tranh: 'tro_vong_ten', thach: 'Một vạn giọng dưới Hố cùng im. Rồi họ hỏi tôi có muốn mang tên của tất cả không.' } };
  const TEN_TO = Object.values(TM.NHANH).map(n => n.ten[2]).concat(Object.values(GOC_TOC).map(g => g.ten));
  const noiTo = L => TM.NHANH[L.nhanh].noi || ['Làng Hơi Thở']; // di tích Tổ cổ: mỗi nhánh một nơi, chỉ hiện ra với người đủ sức hoặc người trong Đoàn thám hiểm
  const coDiTich = L => L.bac === 4 && !L.co.di_tich_to && noiTo(L).includes(L.vung) && (L.cap >= 5 || (trongHoi(L, 'tham_hiem') || {}).bac >= 3);
  function timDiTich(L) { L.co.di_tich_to = 1; return [`Dấu tích của ${TM.NHANH[L.nhanh].ten[2]} đầu tiên nằm ngay dưới chỗ ai cũng đi qua. Tôi phủi lớp đất, và thấy hơi ấm còn ở đó, như chỗ ngồi vừa có người đứng dậy.`, `Giờ tôi biết phải đi đâu: ${GOC_TOC[L.nua].noi.map(v => DL.NHAN[v].ten).join(' hoặc ')}, nơi cả tộc tôi bắt đầu.`]; }
  function goiGoc(L) { // lần gọi thứ năm
    const G = GOC_TOC[L.nua], N = TM.NHANH[L.nhanh], can_ = N.can.flat(), nam = [5, 0, 1, 2, 3].find(i => !can_.includes(i)), chung = []; if (!G) return null;
    if (L.ngu >= 3) chung.push('huyết mạch đã ngủ yên tới hết đời'); if (L.thuSt === L.st) chung.push('đợi tới chặng đời sau'); if (!L.co.di_tich_to) chung.push(`chạm vào di tích của một Tổ cùng tộc: mộ của chính mình ở kiếp trước, hoặc di tích cổ ở ${noiTo(L).slice(0, 2).map(v => DL.NHAN[v].ten).join(' hay ')}, chỉ hiện ra với người từ cấp 5 hoặc người dẫn đường của Đoàn thám hiểm`);
    if (L.toc === 'Con lai' && !L.co.ky_uc_mo && !L.co.den_co) chung.push('một dịp hiếm, vì máu không thuần');
    return { goc: G, nhanh: L.nhanh, N: { ...N, thach: G.thach, tranh: G.tranh, noi: G.noi }, bac: 5, can: can_.map(i => [i, chiSo(L, i)]), nam: [nam, chiSo(L, nam)], thieu: can_.filter(i => chiSo(L, i) < 100).concat(chiSo(L, nam) < 80 ? nam : []), chung, dungNoi: G.noi.includes(L.vung), noi: G.noi.map(v => DL.NHAN[v].ten), soNuoc: 0, tiLe: Math.max(5, Math.min(95, 60 - 10 * Math.max(0, L.grip) + (L.the === 'mat_hoang' ? 20 : 0))) };
  }
  function nghieng(L) { // nhánh mà cách sống lúc này đang kéo tới
    if (L.nhanh) return L.nhanh; if (L.nua === 'Người') return null; if (L.nua === 'Ma tộc') return L.ta >= 30 ? 'Hoàng hôn' : L.ta <= -30 ? 'Tro' : 'Bóng xám';
    const t = troi(L); return Object.keys(TM.NHANH).find(k => TM.NHANH[k].toc === L.nua && TM.NHANH[k].khi.includes(t));
  }
  function huyet(L) {
    const k = nghieng(L); if (!k || L.bac >= 5) return null; if (L.bac === 4) return goiGoc(L); const N = TM.NHANH[k], can_ = N.can.slice(0, L.bac).flat(), lo = N.thu === 'ta' ? Math.abs(L.ta) : chiSo(L, N.thu), chung = [];
    if (L.st < 3) chung.push('tới tuổi Trưởng thành'); if (L.ngu >= 3) chung.push('huyết mạch đã ngủ yên tới hết đời'); if (L.thuSt === L.st) chung.push('đợi tới chặng đời sau');
    if (L.bac === 3 && L.uy < 60) chung.push('Uy tín 60'); if (L.bac === 3 && !L.co.nhan_tro && !con(L, 'con')) chung.push('có con hoặc học trò');
    const nuocDi = new Set((L.vet || [L.vungSinh]).map(v => DL.NHAN[v].nuoc)); const dungNoi = N.noi ? N.noi.includes(L.vung) : nuocDi.size >= 5;
    return { nhanh: k, N, bac: L.bac + 1, can: can_.map(i => [i, chiSo(L, i)]), thieu: can_.filter(i => chiSo(L, i) < 100), chung, dungNoi, noi: N.noi ? N.noi.map(v => DL.NHAN[v].ten) : null, soNuoc: nuocDi.size, tiLe: Math.min(95, Math.round([10, 15, 40][L.bac - 1] + lo / 2 + (L.the === 'mat_hoang' ? 20 : 0))) };
  }
  const duHuyet = h => h && !h.thieu.length && !h.chung.length && h.dungNoi;
  function thuHuyet(L, w) {
    const h = huyet(L); if (!duHuyet(h)) return ['Chưa phải lúc.']; L.thuSt = L.st;
    if (L.toc === 'Con lai' && L.bac === 1 && R() < .5) { L.thuSt = L.st; return ['Tôi gọi, và máu không trả lời. Một nửa trong tôi là người khác.']; }
    if (h.goc) {
      if (R() * 100 < h.tiLe) { L.bac = 5; w.dang = w.dang || []; if (!w.dang.includes(h.goc.ten)) w.dang.push(h.goc.ten); L.nguoi = []; L.phuNv = (L.phuNv || []).filter(o => !o.ai); L.thuong = 0; return [`<b>Tôi đã đổi khác: ${h.goc.ten}.</b>`, 'Thân thể của cả tộc dồn vào một mình tôi. Tôi về nhà, và không ai nhận ra. Họ lùi lại, cúi đầu, đúng cách người ta vẫn làm trước một ngọn núi.', 'Mọi người thân đều đã rời xa tôi.']; }
      const i = h.can[Math.floor(R() * h.can.length)][0]; L.them[i] -= chiSo(L, i) - 80; L.grip++; L.ngu = 3; return [`Tôi không vượt qua được. ${CHI[i]} tụt về 80, và tôi càng nắm chặt hơn.`, 'Tiếng gọi này mỗi đời chỉ có một lần. Từ nay huyết mạch ngủ yên.'];
    }
    if (R() * 100 < h.tiLe) { L.nhanh = h.nhanh; L.bac++; const t = h.N.ten[L.bac - 2]; w.dang = w.dang || []; if (!w.dang.includes(t)) w.dang.push(t); if (h.nhanh === 'Ấn') L.them[0] -= 5; if (h.nhanh === 'Hoàng hôn' && L.bac === 2) L.uy = Math.max(0, L.uy - 10); if (L.bac === 4) doiUy(L, 10); return [`<b>Tôi đã đổi khác: ${t}.</b>`, L.bac === 2 ? h.N.gia : 'Máu tôi chảy chậm lại, và nặng hơn.']; }
    const i = h.can[Math.floor(R() * h.can.length)][0]; L.them[i] -= chiSo(L, i) - 80; L.grip++; L.ngu = (L.ngu || 0) + 1; return [`Tôi không vượt qua được. ${CHI[i]} tụt về 80, và tôi càng nắm chặt hơn.`, L.ngu >= 3 ? 'Từ nay huyết mạch ngủ yên.' : 'Sang chặng đời sau, máu sẽ gọi lần nữa.'];
  }
  const tenThan = L => L.bac === 5 ? GOC_TOC[L.nua].ten : L.nhanh ? TM.NHANH[L.nhanh].ten[L.bac - 2] : null;

  // ---------- hội ----------
  function duHoi(c, L) {
    if (c.hoac && duHoi(c.hoac, L) && Object.keys(c.hoac).length) return true; if (c.nuoc && L.nuocSinh !== c.nuoc) return false; if (c.nuocSinh && L.nuocSinh !== c.nuocSinh) return false; if (c.cls && !c.cls.includes(L.cls)) return false; if (c.duong && L.duong !== c.duong) return false;
    if ('ta' in c && L.ta < c.ta) return false; if (c.prof && !c.prof.includes(L.prof)) return false; if (c.gift && !c.gift.includes(L.gift)) return false; if (c.chi && chiSo(L, c.chi[0]) < c.chi[1]) return false; if (c.danh && sucDanh(L) < c.danh) return false; if (c.tran && L.tran < c.tran) return false; return true;
  }
  const hoiODay = (L) => Object.keys(TM.HOI).filter(k => TM.HOI[k].vung.includes(L.vung) && !trongHoi(L, k)).sort((a, b) => (b === VN.HOI[L.prof]) - (a === VN.HOI[L.prof])); // hội của nghề đứng đầu
  function xetHoi(L, k) { // null = vào được, chuỗi = lý do
    if (L.st < 2) return 'lớn thêm chút nữa'; if ((L.duoi || []).includes(k)) return 'hội đã đuổi'; const cuaNghe = VN.HOI[L.prof] === k; if (!cuaNghe && L.hoi.filter(h => h.id !== VN.HOI[L.prof]).length >= 2) return 'đã ở trong hai hội'; if (!cuaNghe && !duHoi(TM.HOI[k].can, L)) return 'cần: ' + TM.HOI[k].canChu; return null;
  }
  function vaoHoi(L, w, k) { const H = TM.HOI[k], ra = [], d = H.doi && trongHoi(L, H.doi); if (d) { L.hoi = L.hoi.filter(x => x !== d); ra.push(`Vào đây là bỏ ${TM.HOI[H.doi].ten}. Họ sẽ không quên.`); L.uy = Math.max(0, L.uy - 5); } L.hoi.push({ id: k, cong: 0, ghi: 0, bac: 1, lan: 0 }); w.hoi = w.hoi || []; if (!w.hoi.includes(k)) w.hoi.push(k); ra.unshift(`<b>Tôi vào ${H.ten}.</b> Luật của hội: ${H.luat.charAt(0).toLowerCase() + H.luat.slice(1)}.`); if (VN.SU[k]) ra.push(VN.SU[k].vao); return ra.concat(hieuUng(H.qua, L, w)); }
  const lamDuocHoi = L => L.hoi.filter(h => TM.HOI[h.id].khap || TM.HOI[h.id].vung.includes(L.vung));
  const viecHoi = (L, k) => { const h = trongHoi(L, k); return h.lan++ % 2; };
  function xongViec(L, w, k, v, i) {
    const H = TM.HOI[k], h = trongHoi(L, k), c = H.viec[v][1][i][1], ra = hieuUng(c, L, w), su = VN.SU[k];
    if (su && su.viec[0] === v && !h.su) { h.su = 1; ra.unshift(su.viec[1]); }
    if (c.ghi) { h.ghi++; if (h.ghi >= 3) { L.hoi = L.hoi.filter(x => x !== h); L.duoi = (L.duoi || []).concat(k); L.uy = Math.max(0, L.uy - 10); ra.push(`Hội ghi sổ lần thứ ba. Tôi bị đuổi khỏi ${H.ten}. Uy tín −10.`); } else ra.push(`Hội ghi sổ tôi một lần (${h.ghi}/3).`); }
    if (c.cong) { h.cong++; const b = Math.min(4, 1 + Math.floor(h.cong / 2)); if (b > h.bac) { h.bac = b; ra.push(`<b>Tôi lên bậc: ${H.bac[b - 1]}.</b>`); if (b === 3) { if (su && !(L.nv && L.nv.hoi === k)) ra.push(su.bac3); ra.push(...hieuUng(H.qua3, L, w)); } } else if (h.bac < 4) ra.push('Hội ghi công tôi. Thêm một việc nữa là lên bậc.'); }
    return ra;
  }
  function roiHoi(L, k) { L.hoi = L.hoi.filter(x => x.id !== k); return `Tôi rời ${TM.HOI[k].ten}.`; }

  // ---------- dạo ngắm cảnh ----------
  function daoCanh(L, w) {
    const ds = TM.CANH[DL.NHAN[L.vung].nuoc]; w.canh = w.canh || []; L.canh = L.canh || []; const con_ = ds.filter(c => !L.canh.includes(c[0])), moi = con_.filter(c => !w.canh.includes(c[0])), c = chon(moi.length ? moi : con_.length ? con_ : ds), lanDau = !w.canh.includes(c[0]); if (lanDau) w.canh.push(c[0]);
    if (!L.canh.includes(c[0])) L.canh.push(c[0]); const ra = []; if (L.canh.length === 3) { L.grip--; ra.push('Đây là cảnh thứ ba tôi dừng lại ngắm trong đời. Tôi bớt nắm chặt một chút.'); } else { const x = cong(L, 2, 3); if (x) ra.push(`Ý chí +${x}.`); } return { ma: c[0], ten: c[1], loi: c[2], moi: lanDau, ra };
  }
  // viec: 'dao' | 'nen' | 'giai' (mộ người chết khi còn nắm chặt thì có hồn ma, không đào được, chỉ giải thoát được)
  const coMa = m => m.q === 'buon' && !m.yen;
  function voiMo(L, w, i, viec) {
    const m = w.mo[i], d = w.doi[i]; if (viec !== 'giai' && d && TEN_TO.includes(m.than) && (d.nua || d.toc) === L.nua) L.co.di_tich_to = 1; // di tích Tổ của chính linh hồn mình
    if (viec === 'giai') { m.yen = 1; if (d) d.sieu = 1; const n = them(L, 'ban'); n.ten = m.ten; return [`${m.ten} được siêu thoát. Cái kết của kiếp ấy đã đổi.`, `Từ nay, mỗi khi gió lặng, tôi thấy có ai đi cạnh mình.`]; }
    if (viec === 'dao') { L.ta = Math.max(-100, L.ta - 8); const x = cong(L, m.chi, 6); L.tien = Math.min(100, L.tien + 10); L.co.dao_mo = 1; const ra = [`Tôi lấy di sản của ${m.ten}. ${CHI[m.chi]} +${x}, Tiền bạc +10.`]; if (m.q === 'hau' || m.q === 'dang') { L.uy = Math.max(0, L.uy - 10); ra.push('Con cháu người ấy biết chuyện. Uy tín −10.'); } return ra; }
    L.grip--; L.co.ky_uc_mo = 1; m.nen = (m.nen || 0) + 1; return [`Ngọn nến cháy rất thẳng. Tôi thấy lại một mảnh đời của ${m.ten}, quen như của chính mình.`, 'Tôi bớt nắm chặt một chút.'];
  }
  // ---------- dấu vết kiếp trước, giấu trong tranh ----------
  const namNay = L => L.namSinh + tuoi(L);
  // món đồ còn nằm lại chỗ kiếp trước chết. Bản lưu cũ chỉ có một món trong hộp gỗ (m.do)
  const doConLai = (L, m) => (m.ds || (m.do ? [m.do] : [])).filter(k => benCua(k) === 1 || namNay(L) - m.nam <= benCua(k));
  function nhatDo(L, w, i, k) { const m = w.mo[i]; if (!doConLai(L, m).includes(k) || coDo(L, k) || L.tui.length >= TOI_DA) return null; m.ds = (m.ds || [m.do]).filter(x => x !== k); m.do = null; ghiTu(L, k, `Nằm lại bên mộ ${m.ten}, một kiếp trước của tôi`); L.tui.push(k); tuMac(L, k); return `${TM.VAT[k].ten} nằm gọn trong tay tôi. ${TM.VAT[k].duoc}.`; }
  const dien = (t, o) => t.replace(/\{ten\}/g, o.ten).replace(/\{ban\}/g, o.ban || 'ai đó');
  // canh: mã tranh đang hiện. Trả về dấu vết nằm trong tranh ấy, hoặc null
  function vetO(L, w, canh) {
    if (!DV.DIEM[canh]) return null; L.vet2 = L.vet2 || {};
    if (/^(vung|nha)_/.test(canh)) for (let i = w.mo.length - 1; i >= 0; i--) if (w.mo[i].vung === L.vung && !L.mo[i]) return { mo: i, canh, ma: coMa(w.mo[i]) ? 1 : 0 };
    if (Object.keys(L.vet2).length >= 3) return null; // hiếm thì mới đáng nhớ: mỗi đời tối đa ba kỷ niệm
    for (let i = w.doi.length - 1; i >= 0; i--) { const j = (w.doi[i].dv || []).findIndex((d, j) => d.s === canh && !L.vet2[i + '.' + j]); if (j >= 0) return { i, j, canh, t: w.doi[i].dv[j].t }; }
    if (w.doi.length && L.st >= 3 && (!L.thayVet || L.thayVet === canh)) { const i = w.doi.length - 1, o = w.doi[i]; if (!L.vet2[i + '.c']) return { i, j: 'c', canh, t: dien(DV.CHUNG[o.p], o) }; }
    return null;
  }
  function chamVet(L, w, v) { L.daCham = 1; if ('mo' in v) { L.mo[v.mo] = 1; return; } L.vet2[v.i + '.' + v.j] = 1; w.vetSo = w.vetSo || []; if (!w.vetSo.includes(v.t)) w.vetSo.push(v.t); }
  function traNo(L, tra) {
    if (tra) { L.no--; if (L.tien >= 20) { L.tien -= 20; return ['Tiền bạc −20. Ân tình đã trả.']; } const x = cong(L, 0, -5); return [`Không có tiền, tôi trả bằng sức. Thể lực ${x ? '−' + -x : 'không đổi'}. Ân tình đã trả.`]; }
    const b = ['ban', 'dong_doi', 'thay', 'nguoi_yeu', 'anh_em'].find(x => con(L, x)); const n = b && mat(L, b); L.no = 0; L.grip++; return [n ? `${tenNguoi(n)} quay đi, và không trở lại nữa.` : 'Người ấy quay đi. Chuyện này sẽ đi theo tôi.'];
  }

  // ---------- kết ----------
  // người đi tới cuối con đường sức mạnh: vẫn có một trong 48 cái kết, thêm một đoạn kể họ rời đi thế nào
  const ketCao = L => (L.cap === 10 ? [(L.chet ? 'Người ta tìm mãi mà không thấy xác tôi, chỉ thấy bộ quần áo gấp gọn.' : 'Không ai phải chôn tôi. Sáng ấy cái giường trống, ga trải phẳng phiu, và cửa sổ mở.') + ' Từ đó, khi một người sắp buông tay giữa đêm, đôi lúc họ thấy có ai kéo sợi chỉ của mình lại một chút.'] : L.cap === 9 ? ['Mặt tôi trong gương vẫn là mặt của năm lên bán thần. Tôi không già đi, chỉ mệt, và tới một ngày thì tôi tự chọn nằm xuống. Có một nửa cánh cửa vẫn để mở cho kiếp sau.'] : []).concat(L.bac === 5 ? [`Chỗ tôi nằm xuống không còn là ${DL.NHAN[L.vung].ten} như trước. Đất ở đó đã thành ${GOC_TOC[L.nua].hoa}, và mọi kiếp sau đều sẽ thấy.`] : []);
  // Người tử tế cũng có thể nắm quá chặt: sống mãi theo đúng một nét, bỏ xa mọi nét khác, thì nét ấy thành thứ không buông được.
  // Những lần biết buông (g âm) vẫn kéo lại, nên ai chịu buông thì vẫn tới được cái kết có hậu.
  const BAM_TU = 4, BAM_HE = 3;
  const bam = L => { const p = L.khoa || troi(L), nhi = Math.max(...P.filter(k => k !== p).map(k => L.p[k])); return Math.max(0, L.p[p] - nhi - BAM_TU) * BAM_HE; }, nam = L => L.grip + bam(L), viMotNet = L => L.grip < GRIP_T && nam(L) >= GRIP_T;
  function ketDoi(L, w) {
    const p = L.khoa || troi(L), g = soGan(L); let q = nam(L) >= GRIP_T ? (g >= BOND_T ? 'dang' : 'buon') : (g >= BOND_T ? 'hau' : 'lang'); if (L.soChon && L.ngolo / L.soChon > 1 / 3) q = 'lang';
    const h = L.ta >= 0 ? 'thien' : 'ac', ma = `${p}_${q}_${h}`, moi = !w.gap.includes(ma), t = L.st ? tuoi(L) : 0; let diem = 1; const vi = ['Sống trọn một đời: +1'];
    const cd = (n, s) => { diem += n; vi.push(`${s}: +${n}`); };
    if (moi) { w.gap.push(ma); cd(2, 'Cái kết chưa từng gặp'); } (L.uoc || []).forEach(u => cd(3, `Trả ước mơ “${DL.UOC[u]}”`));
    ['n:' + L.nuocSinh, 't:' + L.toc].forEach(k => { if (!w.daSong.includes(k)) { w.daSong.push(k); cd(1, k[0] === 'n' ? `Lần đầu sống ở ${L.nuocSinh}` : `Lần đầu làm ${TEN_TOC[L.toc] || L.toc}`); } }); if (L.nhanNgay) cd(1, 'Nhận đời đầu tiên được trao');
    w.diem += diem; const tr = DL.KET[`${p}_${q}`]; tr.forEach(x => { if (!w.trace.includes(x)) w.trace.push(x); });
    if (L.co.toi_ac && R() < .15) w.hell = true;
    const o = { ten: L.ten, toc: L.toc, nuoc: L.nuocSinh, vung: L.vung, namSinh: L.namSinh, tuoi: t, p, q, h, trace: tr, prof: L.prof, uoc: L.uoc || [], cuoi: L.nhat.length ? L.nhat[L.nhat.length - 1].chon : '' };
    o.dv = L.nhat.filter(x => x.canh && DV.CHU[x.ma] && DV.DIEM[x.canh]).map(x => ({ s: x.canh, t: dien(DV.CHU[x.ma], { ten: L.ten, ban: x.ban }) }));
    w.doi.push(o); w.mo.push({ vung: L.vung, ten: L.ten, tuoi: t, nam: L.namSinh + t, p, q, h, chi: [0, 1, 2, 3, 4, 5].sort((a, b) => chiSo(L, b) - chiSo(L, a))[0], cuoi: o.cuoi, ds: moiDo(L).filter(benCua), muc: moiDo(L).find(k => !benCua(k)) || null, than: L.cap === 10 ? 'Thần' : tenThan(L) }); o.than = tenThan(L); o.nua = L.nua; o.cap = L.cap; if (L.bac === 5) { w.dat = w.dat || {}; w.dat[L.vung] = { ten: L.ten, goc: tenThan(L), hoa: GOC_TOC[L.nua].hoa }; } o.hoi = L.hoi.filter(h => h.bac >= 3).map(h => h.id);
    w.H++; const truoc = w.state; if (!w.state) { if (w.H >= H_T) w.state = 'lat_than'; else if (w.D >= D_T) w.state = 'doi_hinh'; }
    { const t = Object.entries(L.tt || {}).sort((a, b) => b[1] - a[1])[0]; if (t && t[1] >= 20) w.tayNho = { loai: t[0], diem: Math.min(70, Math.round(t[1] * .2)), ten: L.ten }; }
    w.hon = Math.min(10, (w.hon || 0) + HON[Math.max(L.capTho || 0, L.cap)]); const nho = vmHoc(L, w).map(d => ({ ten: d.ten, vung: d.vung, chu: d.chu, tin: d.tin }));
    treoKiep(L, w); w.nam = L.namSinh + t + nguyen(20, 50); return { nho, ma, p, q, h, moi, diem, vi, trace: tr, re: w.state !== truoc ? w.state : null, tuoi: t };
  }
  // bản lưu cũ: kiếp sau từng ra đời khi kiếp trước còn sống. Đẩy năm của các kiếp ra sau cho đúng thứ tự, giữ nguyên tuổi và mọi chuyện đã xảy ra
  function suaNamCu(w, L) {
    if (!w) return; let mat = null; const day = (nam, i) => mat != null && nam < mat ? mat + 20 + (i * 17 + mat) % 31 : nam, cuoi = L && w.doi.length && w.doi[w.doi.length - 1].namSinh === L.namSinh && w.kiep === w.doi.length;
    w.doi.forEach((o, i) => { const n = day(o.namSinh, i), d = n - o.namSinh; o.namSinh = n; if (w.mo[i]) w.mo[i].nam += d; mat = n + o.tuoi; });
    if (cuoi) { L.namSinh = w.doi[w.doi.length - 1].namSinh; w.nam = Math.max(w.nam, day(w.nam, w.doi.length)); return; }
    const n = day(w.nam, w.doi.length), d = n - w.nam; w.nam = n; if (L && d) { L.namSinh += d; if (L.nv && L.nv.nam) L.nv.nam += d; }
  }
  return { VM, vmSauCh, vmCan, vmNho, vmChu, vmChon, vmSau, vmThu, vmMod, vmKe, vmSo, heTuChat, heHon, TT, thoGoc, thoNguon, themPhan, themNam, thoLuot, phepTho, lamPhepTho, thoChon, thoChu, VK, loaiVK, loaiCam, danhDo, bacVK, tranVK, chieuVK, boChieu, ghimChieu, thaoVK, renGia, renDo, tenDo, leMo, leVao, leNhan, leThu, lucChien, soLuc, bacDung, donHay, BL, blE, blBac, blHieu, blChu, blKhoa, blCanh, blChon, blThu, blDon, NGH, VN, nbCho, nbViec, nbLam, sanTap, tapSan, dauTap, viecNghe, TRC, SO_TRAN, MUC, dungDoi, suaNamCu, reChu, bmNho, treoKiep, heDap, heCua, nhanHe, nvC, nvChu, nvViec, nvLam, nvVe, viMotNet, nvNhac, nvKhoa, nvNhanBao, luotChang, tenSo, khang, QD, BAC, CAN_CAP, HIEN, tranChi, hp, hpMax, tinhDon, nhanAm, bmNhip, bmKe, chonBiMat, nhanTiep, viSao, loiKe, loiRa, ketSong, duocMat, xung, laNu, nuTrong, tuoiNguoi, SI, CHI, CHANG, NUOC, TOC, TEN_TOC, TEN_CLS, TEN_MANA, TEN_GIFT, NHOM, P, TIM, GAN, HS_MANA, datNgauNhien, hat, taoTheGioi, sinh, con, soGan, chiSo, ok, dung, nhac, khoa, tiep, chonLua, gia, conLuot, boQua, lamViec, ren, nghi, tham, di, chonDuong, dayThanh, luongLuyen, TUOI, giua, coMa, doiPha, dotPha, tenCap, sucDanh, diemLa, vaoDiem, nhanDo, dungDo, boDo, benCua, doConLai, nhatDo, vetO, chamVet, chonRR, vaoTran, raDon, xongTran, kyNang, moTaKN, tiLeChay, tenMp, mpMax, chiuDung, giap, GIAP_DAY, sucDo, vuKhi, quenTay, moiDo, dangMac, congDo, mac, coi, oCho, macDuoc, coCho, hangCho, mua, ban, giaBan, giaMua, TOI_DA, huyet, duHuyet, thuHuyet, coDiTich, timDiTich, ketCao, GOC_TOC, CAP_MAX, NAM_CAP, tenThan, hoiODay, xetHoi, vaoHoi, lamDuocHoi, viecHoi, xongViec, roiHoi, trongHoi, daoCanh, coDo, voiMo, traNo, ketDoi, tuoi, troi };
})(typeof DL !== 'undefined' ? DL : require('./du_lieu.js'), typeof TM !== 'undefined' ? TM : require('./them.js'), typeof BE !== 'undefined' ? BE : require('./be.js'), typeof LV !== 'undefined' ? LV : [2, 3, 4, 5].reduce((o, n) => { const v = require('./loi_van' + n + '.js'); for (const k in v) o[k] = { ke: v[k][0], ra: v[k][1] }; return o; }, require('./loi_van.js')), typeof DV !== 'undefined' ? DV : require('./dau_vet.js'));
if (typeof module !== 'undefined') module.exports = Luat;
