// BỘ TRANH: mọi tranh trong game, chia nhóm. Tranh mở khi người chơi thấy nó lần đầu, và giữ qua mọi kiếp.
// Mỗi nhóm: [mã, tên, lời gợi ý cho tranh chưa mở, danh sách "mã|tên"]. Thêm tranh mới vào game thì thêm một dòng ở đây.
var BO_TRANH = (() => {
  const d = s => s.trim().split('\n').map(x => x.split('|'));
  return [
    ['dat', 'Vùng đất', 'Tranh của một vùng mở ra khi tôi đặt chân tới đó.', d(`mo_dau|Chiếc nôi trên đồi
vung_dong_bang|Đồng bằng Lúa Vàng
vung_mo_da|Mỏ Đá Xám
vung_kinh_do|Kinh đô Elvar
vung_cang_muoi|Cảng Muối
vung_rung_bien|Rừng Biên
vung_thanh_thap|Thành Tháp
vung_khu_duoi_thap|Khu Dưới Tháp
vung_lang_hoi_tho|Làng Hơi Thở
vung_mo_bac|Mỏ Bạc Phương Bắc
vung_thanh_thanh|Thánh Thành
vung_pho_thap|Phố Thấp
vung_dong_hanh_huong|Đồng Hành Hương
vung_thung_lung|Thung Lũng Đền Hoang
vung_ben_lo_chung|Bến Lò Chung
vung_pho_giao_keo|Phố Giao Kèo
vung_trai_rang|Trại Răng
vung_xuong_an|Xưởng Ấn Đảo Nợ
vung_chan_tuong|Chân Tường
vung_dong_tro|Đồng Tro
vung_ngai_tro|Ngai Tro
vung_ho_mot_van|Hố Một Vạn
cho_elvar|Chợ Elvar
cho_thapbac|Chợ Tháp Bạc
cho_solenne|Chợ Solenne
cho_varo|Chợ Varo
cho_dattro|Chợ đêm Đất Tro`)],
    ['canh', 'Cảnh đẹp', 'Dạo ngắm cảnh ở một lượt rảnh thì gặp. Mỗi nước có bốn cảnh.', Object.values(TM.CANH).flat().map(c => [c[0], c[1], c[2]])],
    ['quai', 'Quái và kẻ địch', 'Gặp ở mục Khám phá. Mỗi nước có những con riêng.', d(`quai_bu_nhin|Bù nhìn đi ngoài ruộng
quai_cho_muoi|Chó muối
quai_ke_dao_ham|Kẻ đào hầm
quai_soi_gia|Con sói già giữ đường
quai_tuong_bang|Pho tượng biết đi
quai_nuot_den|Người học trò nuốt đèn
quai_huou_guong|Con hươu sừng gương
quai_cu_thap|Con cú lông sách
quai_tin_do_sap|Tín đồ sáp
quai_mat_trang|Cái bóng mắt trắng
quai_chuong_bo|Chiếc chuông biết bò
quai_thien_su_ri|Thiên sứ gỉ
quai_quy_giao_keo|Quỷ giao kèo
quai_chuot_lo|Chuột lò
quai_tho_an_da|Thợ ấn đá
quai_vat_kenh|Vật dưới kênh
quai_ky_binh_tro|Kỵ binh không đầu
quai_khong_ten|Kẻ không tên
quai_qua_doc_ten|Con quạ đọc tên
quai_nhen_xuong|Nhện xương
quai_thu_trong_hang|Con quái trong hang
quai_me_reu|Mẹ rêu
quai_than_doi|Vị thần đói
quai_khong_lo_cau|Người khổng lồ canh cầu
quai_rong_ngu|Con rồng ngủ
quai_cuop_duong|Toán cướp đường
quai_dau_si|Đấu sĩ sàn rơm
quai_nhat_ao|Kẻ mặc áo người chết
quai_ten_cai|Tên cai xưởng`)],
    ['doi_thu', 'Đối thủ một đời', 'Đời nào cũng có những trận không tránh được. Gặp ai thì tranh của người ấy mở ra.', d(`quai_con_ngong|Con ngỗng giữ cổng
quai_cau_tho_xay|Cậu bé con ông thợ xay
quai_cho_gay|Con chó sau lò bánh
quai_tuong_be|Tướng phe bên kia
quai_cau_be_lon|Kẻ giật giày
quai_ga_trong|Con gà trống của bà hàng xóm
quai_chuot_dau_dan|Con chuột đầu đàn
quai_ban_cu|Đứa bạn cũ
quai_trom_ngua|Kẻ trộm ngựa
quai_nguoi_tap|Người tập giỏi nhất
quai_lon_rung|Con lợn rừng
quai_nguoi_xuc_pham|Người bị xúc phạm
quai_dan_dau|Kẻ dẫn đầu đám đông
quai_ke_bat_nguoi|Kẻ bắt người ngoài bến
quai_thach_dau_tre|Kẻ thách đấu trẻ
quai_ke_thua_tran|Kẻ từng thua tôi
quai_thu_duoi_gieng|Thứ dưới giếng cạn
quai_trom_tre|Kẻ trộm trẻ
quai_ong_ban_gia|Ông bạn già
quai_cho_du|Con chó dữ đứt dây
quai_toi_hai_muoi|Tôi năm hai mươi tuổi
quai_ke_cam_kiem|Kẻ cầm thanh kiếm tôi rèn
quai_ky_binh_vharr|Kỵ binh Tro
quai_vaskorn|Vaskorn
quai_ky_si_khong_huy_hieu|Kỵ sĩ không huy hiệu
quai_ky_si_ben_kia|Kỵ sĩ bên kia cầu
quai_thay_doi_co|Người thầy đổi cờ
quai_doi_truy_kich|Đội truy kích
quai_ban_nhau|Bạn nhậu bên kia chiến tuyến
quai_dau_si_tre_nhat|Đấu sĩ trẻ nhất
quai_nguoi_gac_dem|Người gác đêm
quai_nguoi_benh|Người bệnh nổi cơn
quai_ke_dot_so|Kẻ đốt sổ
quai_nguoi_mang_lenh|Người mang tờ lệnh
quai_nguoi_lam_cu|Người làm cũ
quai_truong_doan|Trưởng đoàn bên kia`)],
    ['nha', 'Mái nhà', 'Sinh ra ở nước khác, địa vị khác thì thấy một mái nhà khác.', d(`sinh_trong_nha|Sinh ra trong nhà
sinh_trong_den|Sinh ra trong đền
sinh_bo_truoc_cua|Chiếc giỏ trước cửa
sinh_giua_duong|Sinh ra giữa đường
nha_elvar_giau|Dinh thự ở Elvar
nha_elvar_ngheo|Nhà tranh ở Elvar
nha_thapbac_giau|Nhà tháp mái xanh
nha_thapbac_ngheo|Lều gỗ dưới chân tháp
nha_solenne_giau|Nhà có sân ô liu
nha_solenne_ngheo|Căn nhà trong ngõ bậc thang
nha_varo_giau|Nhà buôn bên kênh
nha_varo_ngheo|Khu trọ cạnh lò
nha_dattro_giau|Pháo đài không tên
nha_dattro_ngheo|Lều gỗ vớt trên tro
phong_quytoc_nho|Phòng trẻ nhà quý tộc
phong_quytoc_lon|Phòng riêng nhà quý tộc
phong_thuongnhan_nho|Gác xép nhà buôn
phong_thuongnhan_lon|Phòng ngủ đầy sổ sách
phong_thuongdan_nho|Hai chiếc giường nhỏ
phong_thuongdan_lon|Phòng ngủ một chiếc gối
phong_danden_nho|Tấm nệm rơm
phong_danden_lon|Căn gác thuê
ban_quytoc_du|Bàn tiệc đủ người
ban_quytoc_vang|Bàn dài một chỗ ngồi
ban_thuongnhan_du|Bữa tối nhà buôn
ban_thuongnhan_vang|Lá thư cạnh đĩa nguội
ban_thuongdan_du|Bữa súp đông người
ban_thuongdan_vang|Chiếc bát úp
ban_danden_du|Nồi cháo chung
ban_danden_vang|Chiếc cốc mẻ
khach_quytoc|Đại sảnh
khach_thuongnhan|Phòng khách nhà buôn
khach_thuongdan|Gian nhà có ghế bập bênh
khach_danden|Căn phòng treo đủ mọi thứ
bep_lon|Bếp lớn
bep_ngheo|Bếp ba củ hành
cua_nha_ngay|Cửa nhà ban ngày
cua_nha_dem|Có người gõ cửa
cua_nha_mua|Cửa nhà ngày mưa
giuong_benh|Giường bệnh
ban_viet_thu|Bàn viết thư
gac_do_cu|Gác đồ cũ`)],
    ['chuyen', 'Nơi chuyện xảy ra', 'Mỗi chuyện trong đời có tranh của nó. Chọn khác đi thì chuyện tới cũng khác.', d(`duong_cai|Đường cái
bo_song|Bờ sông hai đôi giày
gieng|Giếng cũ
ngo_nho|Ngõ nhỏ
goc_pho_sang|Góc phố buổi sáng
hem_dem|Hẻm đêm
dong_co_he|Đồng cỏ mùa hè
le_hoi_gat|Lễ hội gặt
dong_lua_ke_chuyen|Đống lửa kể chuyện
quan_tro_dong|Quán trọ đông khách
quan_tro_vang|Quán trọ vắng
lang_ten_xua|Ngôi làng có tên xưa
lang_trang_mau|Đêm trăng máu
lang_bi_vay|Làng bị vây
lang_chay|Ngôi làng cháy
san_lang_linh|Lính về làng
xom_dich|Xóm có dịch
nha_sap|Căn nhà sập
nha_den|Nhà Đèn
nha_cai_cua|Căn nhà cài cửa từ bên trong
nha_saelis|Nhà bà Saelis
nha_tu|Nhà tù
mep_vuc|Mép vực
cau_gay|Cây cầu gãy
cau_hai_mai_hoi|Lễ hội trên cầu Hai Mái
duoi_cau_hai_mai|Dưới cầu Hai Mái
den_sang|Đền sáng
den_tat|Đền tắt nến
den_phongngu_tre|Phòng ngủ trẻ trong đền
den_co_rung|Đền cổ trong rừng
den_hoang_trong|Trong đền hoang
ham_so_duc_tin|Hầm sổ đức tin
quang_truong_solenne|Quảng trường Solenne
quang_truong_xu|Quảng trường xử án
phong_xu_an|Phòng xử án
tiec_lat_than|Bữa tiệc Lật Thần
mat_nuoc_long_bac|Bộ lông bạc dưới mặt nước
mo_garrak|Mộ Garrak
ham_duoi_lang|Căn hầm dưới ngôi làng
ham_mo_tuong|Hầm mỏ dưới tường
chan_tuong_lu|Chân tường sau lũ
loi_qua_tuong|Lối qua Tường
tuong_no|Bức tường khắc nợ
ban_chu_no|Bàn chủ nợ
day_ho|Đáy hố
nga_ba_chien_tranh|Ngã ba ngày trống trận
ghe_quay_ra_cua|Những chiếc ghế trước cửa
so_de_trang_solenne|Cuốn sổ để trắng
o_kinh_bua_com_solenne|Ô kính thứ sáu
binh_vo|Chiếc bình quý
to_luat_tren_cua_solenne|Tờ luật trên cửa nhà thờ
doi_giay_ngoai_cua|Đôi giày ngoài cửa
ben_do_kiep_truoc|Bến đò trong mơ
cho_trong_tren_tuong_quytoc|Chỗ trống trên tường
nv_cau_chay|Cầu Sông Xám đang cháy
nv_vet_nut_hoitho|Vết nứt trong tháp
nv_thap_cut_thapbac|Tháp cụt và quả chuông
nv_sap_den_solenne|Sạp đèn ở chợ`)],
    ['le', 'Lễ thức tỉnh', 'Mỗi nước làm lễ một kiểu. Tranh mở ra ở nơi tôi được trao vũ khí đầu tiên.', d(`le_elvar|Lễ Treo Gươm
le_thapbac|Lễ Soi Cầu
le_solenne|Lễ Thắp Nến
le_varo|Lễ Lên Cân
le_dattro|Lễ Bới Tro
le_dan_den|Lễ sau bức tường`)],
    ['van', 'Vận may', 'Cứ vài chục năm, một nơi nào đó lại mở ra cho người đứng đúng chỗ. Tranh mở khi tôi có mặt ở đó.', d(`vm_chuong|Giờ chuông câm
vm_mach_da|Mạch đá thở
vm_cay_no|Cây nở một đêm
vm_tang_an|Tầng không có cửa
vm_suoi_bac|Suối bạc tan băng
vm_nen_tu|Ngọn nến không ai thắp
vm_trieu_rut|Triều rút cạn
vm_lo_chay|Lò tự cháy
vm_san_dau|Đêm sân đấu trống
vm_sao_roi|Sao rơi xuống tro
vm_nguoi_cham|Người đến chậm một bước
vm_toc_bac|Sợi tóc bạc`)],
    ['baolua', 'Những năm bão lửa', 'Có những năm cả thế giới cùng rung lên. Tranh mở ra khi tôi sống qua năm ấy.', d(`bl_lua_trai|Lửa trại bốn vạn người
bl_cau_chay|Cây cầu ngày thứ bốn mươi mốt
bl_bac_them|Bậc thềm Ngai Tro
bl_ngai_trong|Chiếc ngai lúc vắng
bl_trai_tuyet|Dưới Sườn Đen
bl_mat_rong|Con mắt trong hang
bl_rong_nam|Buổi sáng trên Sườn Đen
bl_vet_nut|Vết nứt trên Tường Tro
bl_hang_duoc|Bốn dặm đuốc
bl_vien_gach|Trước viên gạch cuối
bl_lua_doi|Lửa trên đồi`)],
    ['nghe', 'Nghề và trường', 'Theo nghề nào, học ở đâu thì thấy nơi đó.', d(`phong_hoc_nha|Phòng học ở nhà
san_kiem_giatoc|Sân kiếm gia tộc
san_tap_kysi|Sân tập kỵ sĩ
trai_quan|Trại quân
hai_hang_quan|Giữa hai hàng quân
dautruong_buong|Buồng chờ đấu trường
dautruong_san|Sàn đấu
tiem_ren|Tiệm rèn
lo_ren_nguoi|Lò rèn nguội
cua_hang|Cửa hàng
phong_mo|Phòng chữa bệnh
phong_giay_lanhchua|Phòng giấy lãnh chúa
cong_kho_luong|Cổng kho lương
ben_hang_lau|Bến hàng lậu
phong_giandiep|Phòng gián điệp
hang_quai|Miệng hang
phong_vong_phep|Phòng vòng phép
kho_sach_cam|Kho sách cấm
ban_ke_hoach|Bàn kế hoạch
phong_ngai|Phòng ngai
hoitho_cong|Cổng học viện Hơi Thở
hoitho_lop|Lớp học Hơi Thở
hoitho_giangduong|Giảng đường
hoitho_phongngu|Phòng ngủ học viện
hoitho_san|Sân học viện
san_thu_mana|Sân thử mana
tro_cong_dem|Cổng học viện Tro
tro_lop|Lớp học Tro
tro_phongngu|Phòng ngủ học viện Tro
tro_vong_ten|Vòng tên`)],
    ['truyen', 'Khoảnh khắc', 'Khung hình nhìn bằng mắt tôi, đúng lúc phải chọn.', d(`truyen_109|Bàn tay thò xuống giếng
truyen_C1|Người bám vào rễ cây
truyen_203|Tiếng gõ cửa giờ cơm
truyen_B2|Cái tên viết thêm
truyen_304|Sợi chỉ chưa có màu
truyen_307|Thầy điểm danh
truyen_308|Chìa khóa kho lương
truyen_319|Ba ô cửa còn sáng
truyen_328|Bàn tay năm xưa
truyen_501|Tuyết ngoài cửa kính
truyen_504|Bóng người ở cổng
truyen_505|Mọi người quay lại nhìn
truyen_C8|Giỏ trứng và lớp muối
truyen_C9|Nửa con ngõ
truyen_C10|Hai viên sỏi`)],
    ['than', 'Người bên cạnh', 'Tới thăm ai thì tranh người ấy mở ra. Đi cùng nhau tới già sẽ thấy cả ba tuổi.', d(`nguoi_me_nguoi|Mẹ, người
nguoi_cha_nguoi|Cha, người
nguoi_me_elf|Mẹ, elf
nguoi_cha_elf|Cha, elf
nguoi_me_lun|Mẹ, người lùn
nguoi_cha_lun|Cha, người lùn
nguoi_me_thu|Mẹ, thú nhân
nguoi_cha_thu|Cha, thú nhân
nguoi_me_ma|Mẹ, ma tộc
nguoi_cha_ma|Cha, ma tộc
nguoi_be_elvar_nam|Cậu bạn nhỏ ở Elvar
nguoi_lon_elvar_nam|Chàng trai ở Elvar
nguoi_gia_elvar_nam|Ông bạn già ở Elvar
nguoi_be_elvar_nu|Cô bạn nhỏ ở Elvar
nguoi_lon_elvar_nu|Cô gái ở Elvar
nguoi_gia_elvar_nu|Bà bạn già ở Elvar
nguoi_be_thapbac_nam|Cậu bạn nhỏ ở Tháp Bạc
nguoi_lon_thapbac_nam|Chàng trai ở Tháp Bạc
nguoi_gia_thapbac_nam|Ông bạn già ở Tháp Bạc
nguoi_be_thapbac_nu|Cô bạn nhỏ ở Tháp Bạc
nguoi_lon_thapbac_nu|Cô gái ở Tháp Bạc
nguoi_gia_thapbac_nu|Bà bạn già ở Tháp Bạc
nguoi_be_solenne_nam|Cậu bạn nhỏ ở Solenne
nguoi_lon_solenne_nam|Chàng trai ở Solenne
nguoi_gia_solenne_nam|Ông bạn già ở Solenne
nguoi_be_solenne_nu|Cô bạn nhỏ ở Solenne
nguoi_lon_solenne_nu|Cô gái ở Solenne
nguoi_gia_solenne_nu|Bà bạn già ở Solenne
nguoi_be_varo_nam|Cậu bạn nhỏ ở Varo
nguoi_lon_varo_nam|Chàng trai ở Varo
nguoi_gia_varo_nam|Ông bạn già ở Varo
nguoi_be_varo_nu|Cô bạn nhỏ ở Varo
nguoi_lon_varo_nu|Cô gái ở Varo
nguoi_gia_varo_nu|Bà bạn già ở Varo
nguoi_be_dattro_nam|Cậu bạn nhỏ ở Đất Tro
nguoi_lon_dattro_nam|Chàng trai ở Đất Tro
nguoi_gia_dattro_nam|Ông bạn già ở Đất Tro
nguoi_be_dattro_nu|Cô bạn nhỏ ở Đất Tro
nguoi_lon_dattro_nu|Cô gái ở Đất Tro
nguoi_gia_dattro_nu|Bà bạn già ở Đất Tro`)],
    ['gap', 'Người dọc đường', 'Mỗi người đứng trong một chuyện. Gặp chuyện ấy thì thấy mặt.', d(`nguoi_gia_su|Gia sư
nguoi_phap_su|Pháp sư tìm học trò
nguoi_tho_ren|Thợ rèn già
nguoi_quan_linh|Người đọc giấy bắt lính
nguoi_dau_trom|Người đứng đầu băng trộm
nguoi_tham_hiem|Người vẽ bản đồ
nguoi_thay_thuoc|Thầy thuốc già
nguoi_quy_ong|Quý ông không ghi nghề
nguoi_doi_truong|Đội trưởng có sẹo
nguoi_thu_ky|Thư ký mắt đỏ
nguoi_ke_chuyen|Người kể chuyện rong
nguoi_lai_thuyen|Người lái thuyền không chào
nguoi_thay_gia|Người thầy cũ
nguoi_chu_pha_san|Ông chủ bên kia đường
nguoi_chu_dau_truong|Chủ đấu trường
nguoi_an_may|Con trai nhà giàu cuối phố
nguoi_tru_mua|Người trú mưa
nguoi_gia_huy|Người của gia tộc
nguoi_chu_tro|Bà chủ trọ
nguoi_ke_thu|Kẻ thù tìm đến
nguoi_dong_doi_gia|Đồng đội cũ
nguoi_hoc_tro|Người đi mười chín ngày
nguoi_quan_toa|Quan tòa trẻ
nguoi_ke_thu_gia|Người cuối cùng còn hận tôi
nguoi_ba_co|Bà cụ giữ lá cờ
nguoi_ba_ban_do|Bà cụ và tấm bản đồ
nguoi_chu_no|Chủ nợ
nguoi_ba_giang|Người đứng trên bục
nguoi_long_bac|Người già lông bạc
nguoi_ao_tro|Người áo tro
nguoi_ban_sach|Người bán sách rong
nguoi_ba_muoi|Người bán muối
nguoi_be_lac|Cô bé lạc`)],
    ['ket', 'Những cái kết', 'Mỗi tranh là một kiểu đời. Sống khác đi thì gặp cái kết khác.', ['kieu', 'chan', 'muu', 'manh', 'lac', 'than'].flatMap(p => ['buon', 'dang', 'hau', 'lang'].map(q => [`ket_${p}_${q}`, KET[`${p}_${q}`][0]])).concat([['the_gioi_lat_than', 'Thế giới Lật Thần'], ['the_gioi_doi_hinh', 'Đức tin đổi hình']])]
  ];
})();
