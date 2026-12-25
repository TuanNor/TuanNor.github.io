// NỐI TRANH: mỗi sự kiện, mỗi việc hiện đúng một tranh trong thư mục anh/. Hàm trả về mã tranh (tên file, không đuôi).
var NoiTranh = (function () {
  const NUOC = { 'Elvar': 'elvar', 'Tháp Bạc': 'thapbac', 'Solenne': 'solenne', 'Varo': 'varo', 'Đất Tro': 'dattro' };
  const TANG = { QT: 'quytoc', TN: 'thuongnhan', TD: 'thuongdan', DD: 'danden' };
  const VUNG = { 'Thành Tháp': 'thanh_thap', 'Khu Dưới Tháp': 'khu_duoi_thap', 'Làng Hơi Thở': 'lang_hoi_tho', 'Mỏ Bạc Phương Bắc': 'mo_bac', 'Thánh Thành': 'thanh_thanh', 'Phố Thấp': 'pho_thap', 'Đồng Hành Hương': 'dong_hanh_huong', 'Thung Lũng Đền Hoang': 'thung_lung', 'Bến Lò Chung': 'ben_lo_chung', 'Phố Giao Kèo': 'pho_giao_keo', 'Trại Răng': 'trai_rang', 'Xưởng Ấn Đảo Nợ': 'xuong_an', 'Chân Tường': 'chan_tuong', 'Đồng Tro': 'dong_tro', 'Ngai Tro': 'ngai_tro', 'Hố Một Vạn': 'ho_mot_van' };
  const nuoc = L => NUOC[DL.NHAN[L.vung].nuoc], tang = L => TANG[L.cls] || 'thuongdan', lon = L => L.st <= 1 ? 'nho' : 'lon';
  const vung = L => 'vung_' + (VUNG[L.vung] || L.vung), phong = L => L.co.hoc_vien_tro && L.st === 2 ? 'tro_phongngu' : L.co.nha_hoi_tho && L.st === 2 ? 'hoitho_phongngu' : L.co.den_nuoi && L.st <= 2 ? 'den_phongngu_tre' : `phong_${tang(L)}_${lon(L)}`, ban = L => `ban_${tang(L)}_${L.nguoi.length >= 3 ? 'du' : 'vang'}`, cho = L => 'cho_' + nuoc(L), nha = L => ({ mo_da: 'vung_mo_da', rung_bien: 'vung_rung_bien' })[L.vungSinh] || `nha_${NUOC[L.nuocSinh]}_${/QT|TN/.test(L.cls) ? 'giau' : 'ngheo'}`;
  const den = (L, w) => w.state === 'lat_than' ? 'den_tat' : 'den_sang';
  const bang = s => { const o = {}; s.trim().split('\n').forEach(d => { const [m, ids] = d.split(':'); ids.trim().split(' ').forEach(i => o[i] = m.trim()); }); return o; };
  const SK = bang(`@sinh: 111 304
cua_nha_ngay: 201 406 402 330 H2 C10
cua_nha_dem: 306 403 404 504 B6
cua_nha_mua: 326
@phong: 407 408 411 H6 501 N1
lang_trang_mau: B11 S6
@ban: 505 207 410
@khach: C4 H7 C8
giuong_benh: F_than 405 B4
ban_viet_thu: 329 401 C3 K5 F_chan
phong_hoc_nha: 107
san_kiem_giatoc: 208
gac_do_cu: B3
@cho: 101 108 S12 B3b S9 T06 321 211
bo_song: C1 C2 C6
gieng: 109 S1 B4b
ngo_nho: 106 E1 E4 C9
lang_ten_xua: T01
xom_dich: 103
lang_bi_vay: 105 F_manh
san_lang_linh: 203 318
lang_chay: 319 502
quan_tro_dong: 209 212 T09
quan_tro_vang: 331
dong_lua_ke_chuyen: T07 215 E6
hem_dem: 205 313 315
goc_pho_sang: 320
nha_den: W4
le_hoi_gat: 327
dong_co_he: 214
nha_sap: 312
nha_cai_cua: T04
duong_cai: T08 B1
mep_vuc: 328
den_co_rung: 316
den_hoang_trong: H1
mat_nuoc_long_bac: S8
mo_garrak: S7
ham_duoi_lang: V5
tiem_ren: 202 311
cua_hang: 206 310
phong_mo: 210
phong_giay_lanhchua: 213 317
cong_kho_luong: 308
kho_sach_cam: 309
dautruong_buong: 204
dautruong_san: 314
hai_hang_quan: C5
ben_hang_lau: 302
phong_giandiep: K6
san_thu_mana: B5
hoitho_cong: H4 K2
hoitho_lop: K1
hoitho_giangduong: B10
hoitho_phongngu: H3
hoitho_san: B8
tro_cong_dem: H5
tro_vong_ten: K3
day_ho: V4
@den: T05 B7 W1 W2
den_phongngu_tre: 110
ham_so_duc_tin: B9 V6
quang_truong_xu: 307
quang_truong_solenne: S10
phong_xu_an: 409
nha_tu: 305
phong_ngai: F_kieu
ban_ke_hoach: F_muu
tiec_lat_than: W3
tuong_no: V1 E3 S5
ban_chu_no: B2
cau_hai_mai_hoi: E5 S13
duoi_cau_hai_mai: V2
nha_saelis: S2 S3 V3
ham_mo_tuong: S4
chan_tuong_lu: B1b
loi_qua_tuong: S9b
ban_thuongdan_vang: 303
ban_danden_du: 104
ban_thuongdan_du: S11
nga_ba_chien_tranh: 301
ghe_quay_ra_cua: B12
so_de_trang_solenne: W5
o_kinh_bua_com_solenne: E2
binh_vo: 102
to_luat_tren_cua_solenne: T02
doi_giay_ngoai_cua: C7
ben_do_kiep_truoc: 503
cho_trong_tren_tuong_quytoc: T03
@nha: F_lac`);
  const RR_ = bang(`duong_cai: r01 r02 r05 r24 n02 n09 r09
quan_tro_dong: r03
gieng: r04
le_hoi_gat: r06
ngo_nho: r08
vung_rung_bien: n04 r10
den_co_rung: n08
hang_quai: r11
ben_hang_lau: r13
dautruong_san: r19
tiem_ren: n07
phong_mo: r21
@cho: r16 r22 n01
cau_gay: r23 n10
chan_tuong_lu: r17 n06
tro_vong_ten: r18
nha_sap: n03
lo_ren_nguoi: r20
ham_mo_tuong: r07`);
  const LAM = { hiep_si: 'san_tap_kysi', linh: 'trai_quan', linh_danh_thue: 'trai_quan', dau_si: 'dautruong_san', tho_ren: 'tiem_ren', dao_tac: 'hem_dem', thay_thuoc: 'phong_mo', phap_su: 'phong_vong_phep', quan: 'phong_giay_lanhchua', thuong_gia: 'cua_hang', gian_diep: 'phong_giandiep', tham_hiem: 'mep_vuc' };
  const sinh = L => L.nha === 'bo_roi' ? (L.gioi === 'nữ' ? 'sinh_bo_truoc_cua' : 'sinh_giua_duong') : L.co.den_nuoi ? 'sinh_trong_den' : 'sinh_trong_nha';
  function mo(x, L, w) { const f = { '@sinh': () => L.st <= 1 ? 'sinh_bo_truoc_cua' : 'sinh_trong_nha', '@phong': phong, '@ban': ban, '@khach': l => 'khach_' + tang(l), '@cho': cho, '@den': den, '@nha': nha, '@nha_ngheo': l => `nha_${nuoc(l)}_ngheo` }[x]; return f ? f(L, w) : x; }
  // khoảnh khắc: khung hình nhìn bằng mắt nhân vật, hiện lúc chuyện đang xảy ra. Chọn xong thì tranh lùi ra thành nơi chuyện diễn ra
  const TRUYEN = ['109', '203', 'B2', '304', '319', '307', '308', '328', 'C1', '501', '504', '505', 'C8', 'C9', 'C10'], khoanh = (id, L) => TRUYEN.includes(String(id)) && !(id === 'C9' && L && L.songNu) ? 'truyen_' + id : null; // C9 vẽ một người đàn ông
  const ren = L => L.co.hoc_vien_tro && L.st === 2 ? 'tro_lop' : L.duong === 'vong' ? 'phong_vong_phep' : 'san_tap_kysi';
  return { theoMa: (m, L, w) => m === '@bep' ? 'bep_' + (/QT|TN/.test(L.cls) ? 'lon' : 'ngheo') : m === '@nha' ? nha(L) : mo(m, L, w), TRUYEN, khoanh, sinh, ren, vung, phong, nha, den, suKien: (id, L, w) => mo(SK[id] || vung(L), L, w), raiRac: (id, L, w) => mo(RR_[id] || vung(L), L, w), lam: L => LAM[L.prof] || cho(L), khach: L => L.st <= 1 ? 'bep_' + (/QT|TN/.test(L.cls) ? 'lon' : 'ngheo') : 'khach_' + tang(L), oNha: L => L.vung === L.vungSinh && L.st <= 2 ? nha(L) : vung(L), SK, RR_ };
})();
if (typeof module !== 'undefined') module.exports = NoiTranh;
