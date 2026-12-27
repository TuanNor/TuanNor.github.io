// ===== DỮ LIỆU: số liệu lấy từ GDD Kẻ Mang Án v1.2 =====
const HE={thanh:{n:'Thánh',c:'#e9dcae'},hoa:{n:'Hỏa',c:'#d9703a'},loi:{n:'Lôi',c:'#9fb7e8'},am:{n:'Ám',c:'#9a78b8'},doc:{n:'Độc',c:'#8fa84e'},huyet:{n:'Huyết',c:'#b8434f'},bang:{n:'Băng',c:'#8ecbd6'}};
// phản ứng: sec = sát thương tính bằng số giây đánh thường của vũ khí kích nổ
const REACT={
 'bang>hoa':{n:'Tan Băng',sec:2},'hoa>bang':{n:'Sốc Nhiệt',sec:.5,stun:1},'doc>hoa':{n:'Nổ Khí Độc',sec:1.5,aoe:80},
 'huyet>doc':{n:'Nhiễm Trùng',sec:2,dot:5},'huyet>bang':{n:'Máu Đông',sec:.5,root:1},'thanh>loi':{n:'Sấm Phán Xét',sec:1,the:60},
 'bang>loi':{n:'Dẫn Điện',sec:.8,chain:2},'am>thanh':{n:'Soi Tội',sec:1.2,no:10},'huyet>am':{n:'Khát Máu',sec:1,buff:2},'thanh>hoa':{n:'Lửa Thanh Tẩy',sec:1.5,keep:3}};
// rate đòn/giây, the mòn Thế, no Nộ mỗi đòn, r tầm; sát thương gốc ở DMG, theo KMA_05 mục 6.15
const WEAPONS={
 kiem:{n:'Kiếm Hành Hương',he:'thanh',rate:1.6,the:10,no:2,r:66,pt:8,m:'STR',s:'DEX',shape:'sword',core:'Hợp Xướng Thánh',d:'Mục tiêu có Dấu ấn bị vũ khí khác đánh trúng thì cộng tầng; đủ 3 tầng nổ Thập Tự Giáng.',A:'Chữ Thập',B:'Hạ Kiếm Thánh',U:'Thập Tự Thánh'},
 giao:{n:'Giáo Lữ Khách',he:'hoa',rate:1.4,the:11,no:2.5,r:96,pt:9,m:'DEX',s:'STR',shape:'spear',core:'Vết Ghim',d:'Ném Giáo ghim mục tiêu: chịu thêm sát thương từ mọi nguồn.',A:'Đâm Thẳng',B:'Ném Giáo',U:'Mưa Giáo'},
 khien:{n:'Khiên Thập Tự',he:'thanh',rate:1.5,the:12,no:1,r:54,pt:8,m:'VIT',s:'DEF',shape:'shield',core:'Phản Chấn',d:'Parry tích 25 điểm; Phản Đòn xả hết thành sát thương.',A:'Húc Khiên',B:'Phản Đòn',U:'Thành Trì Thánh'},
 truong:{n:'Vương Trượng Ngai Vàng',he:'loi',rate:.7,the:26,no:5,r:82,pt:18,m:'STR',s:'DEF',shape:'mace',core:'Số Tội',d:'Phán Quyết mạnh hơn theo số trạng thái trên mục tiêu.',A:'Trượng Uy Nghi',B:'Phán Quyết',U:'Phán Quyết Ngai Vàng'},
 riu:{n:'Rìu Kho Vô Tận',he:'hoa',rate:1,the:18,no:3.5,r:72,pt:12,m:'STR',s:'LUK',shape:'axe',core:'Điểm Tích Lũy',d:'Mỗi đòn trúng tích 8 điểm; Thôn Tính xả hết.',A:'Rải Vàng',B:'Thôn Tính',U:'Kho Vô Tận Mở'},
 roi:{n:'Kiếm Roi Hoa Hồng',he:'huyet',rate:1.8,the:8,no:1.5,r:104,pt:7,m:'DEX',s:'POT',shape:'whip',core:'Điểm Huyết',d:'Tích đủ 100 Điểm Huyết thì Hoa Nở.',A:'Quất Gai',B:'Quấn Kiếm',U:'Vườn Gai Nở'},
 song:{n:'Song Đoản Kiếm Gương Vỡ',he:'bang',rate:2.4,the:6,no:1.2,r:50,pt:5,m:'POT',s:'DEX',shape:'dual',core:'Mảnh Gương',d:'Skill của vũ khí khác cho 1 mảnh; skill kế tiếp của Song Đoản tiêu mảnh.',A:'Lướt Gương',B:'Phản Chiếu',U:'Gương Vạn Mảnh'},
 moc:{n:'Móc Xích Đầu Bụng',he:'doc',rate:1.3,the:12,no:2.5,r:92,pt:10,m:'STR',s:'VIT',shape:'chain',core:'Đói',d:'Móc Kéo tích Đói; Quật Xích xả hết.',A:'Quật Xích',B:'Móc Kéo',U:'Vực Bụng'},
 dao:{n:'Đao Hành Quyết',he:'huyet',rate:1.4,the:13,no:2.2,r:72,pt:9,m:'STR',s:'POT',shape:'sabre',core:'Nhịp Không Tha Thứ',d:'Cứ 2 giây không bị trúng thì thêm tầng; Hành Quyết xả hết.',A:'Xoáy Máu',B:'Hành Quyết',U:'Đao Cuối'},
 kim:{n:'Kim Găm Ru Ngủ',he:'bang',rate:3,the:4,no:1,r:42,pt:4,m:'DEX',s:'POT',shape:'dagger',core:'Mộng Điểm',d:'Đánh mục tiêu ngủ hoặc choáng để tích; Đâm Lưng hoặc vũ khí khác xả ra.',A:'Ru Ngủ',B:'Đâm Lưng',U:'Giấc Ngủ Sâu'},
 luoi:{n:'Lưỡi Hư Vô',he:'am',rate:1.6,the:11,no:1.5,r:70,pt:8,m:'WIL',s:'STR',shape:'void',core:'Hệ Mượn',d:'Mượn trạng thái của vũ khí vừa dùng và mạnh hơn khi đang mượn.',A:'Hình Thái',B:'Xóa Ranh',U:'Hợp Nhất Bảy Tội'},
 cung:{n:'Cung Dài Thánh Đường',he:'loi',rate:1.4,the:6,no:1,r:0,pt:9,m:'DEX',s:'POT',shape:'bow',phu:1,reg:1,core:'Chuông Ngân',d:'Tên trúng mục tiêu có Dấu ấn cộng Tiếng; đủ 5 thì ngân.',A:'Tên Chuông',B:'Mũi Gió',U:'Chuông Mưa Tên'},
 phi:{n:'Phi Đao Khinh Miệt',he:'am',rate:2,the:4,no:.8,r:0,pt:6,m:'DEX',s:'POT',shape:'knife',phu:1,reg:.8,core:'Lưỡi Cắm',d:'Lưỡi trúng cắm lại; Đao Ghim giật nổ tất cả.',A:'Ném Ba Lưỡi',B:'Đao Ghim',U:'Thư Trăm Lưỡi'},
 bay:{n:'Bẫy Kẹp Bàn Tiệc',he:'doc',rate:1,the:10,no:2,r:48,pt:12,m:'WIL',s:'LUK',shape:'trap',phu:1,reg:.5,core:'Dư Vị',d:'Mỗi bẫy bắt trúng làm bẫy sau mạnh hơn.',A:'Đặt Bẫy',B:'Nhử Mồi',U:'Bàn Tiệc Cuối'}};
const DMG={kiem:9,giao:11.5,khien:11,truong:24,riu:16.5,roi:7.5,song:7,moc:13,dao:9,kim:6.5,luoi:9.5,cung:8.5,phi:6.5,bay:8.5};
for(const k in WEAPONS){const w=WEAPONS[k];w.id=k;w.dmg=DMG[k]}
const STATS={STR:'Sát thương vũ khí dùng STR',DEX:'Tốc độ đánh, chạy, hồi lướt',VIT:'+3 HP mỗi điểm',DEF:'Giảm sát thương nhận',POT:'Tích hệ và cơ chế nhanh hơn',WIL:'Năng lượng và tích Nộ',LUK:'+0,8% vàng mỗi điểm'};
const NODES={ // cây kỹ năng rút gọn cho khu 1; mỗi ô 1 Ấn Sám Hối
 skB:['Skill B','Mở skill thứ hai của mọi vũ khí'],ult:['Ult','Mở ult của mọi vũ khí'],nhay:['Nhảy Đôi','Nhảy thêm một lần trên không'],dash:['Lướt Kép','+1 lượt lướt'],
 sam:['Lời Thú Nhận Ngắn','Sám Hối nhanh hơn 25%'],binh:['Nước Chuông Đầy','Bình Thánh Thủy hồi thêm 10%'],env:['Bước Cẩn Trọng','Giảm 20% sát thương bẫy'],ne:['Né Hoàn Hảo','Lướt sát đòn làm chậm thời gian'],phan:['Phản Đòn Mở Rộng','Cửa sổ parry dài hơn 0,08 giây (sau 1 boss)']};
const RELICS={ // Di Vật rơi trong khu 1, tốn Nốt
 canve:['Ấn Cận Vệ',1,'Sau khi đổi vũ khí, 0,5 giây không bị ngắt đòn','Chính Aurelian ra lệnh khóa cổng đêm Đại Hợp Giới.'],
 sugia:['Thư Chưa Gửi',1,'Lưỡi cắm giữ thêm 3 giây; đổi vũ khí được thêm 0,5 giây buff','Lá thư gửi “Người Gác Thứ Tám” chưa bao giờ được giao.'],
 hoasu:['Bức Tranh Chưa Xong',1,'Buff Nhập Trận dài thêm 1 giây','Bảy Người Gác và một chiếc ghế trống.'],
 thue:['Biên Lai Thuế Tháng Cuối',1,'Nhặt vàng thêm 25%','Hoàng đế thu “thuế tội” để chuẩn bị Lễ Gánh Tội.'],
 canu:['Khăn Che Mặt Ca Nữ',1,'Chạy nhanh hơn 10% trong 2 giây sau khi đổi vũ khí','Bài hát ru cuối cùng cô hát cho Người Gác Thứ Tám.'],
 tuong:['Đục Khắc Gương Mặt Thứ Tám',1,'Skill đầu tiên sau khi đổi vũ khí hồi 10 Năng lượng','Ông khắc bảy tượng và bỏ trống tượng thứ tám.'],
 tiep:['Chén Cuối Cùng',1,'Hạ quái thường hồi 4 Năng lượng','Ông rót rượu cho chữ ký Sắc Lệnh nên tự phong ấn.'],
 huyhieu:['Huy Hiệu Thập Tự',2,'Parry cộng thêm 5 Nộ','Huy hiệu tám nhánh, một nhánh bị mài mòn.'],
 vuong:['Sắc Lệnh Thanh Tẩy',2,'Mục tiêu có từ 2 trạng thái: Phán Quyết +10%','Lệnh trục xuất mọi tội khỏi ba cõi, bảy Người Gác cùng ký.']};
const T_AG='Sơ Agathe',T_BE='Bertram',T_LI='Linus',T_MA='Thợ Rèn Marta',T_YS='Ysael',T_AL='Aldric',T_AU='Aurelian';
const TALK={
 mo:[['','Tiếng chuông. Một giọng nữ đọc tên người chết, từng cái một. Đến một khoảng lặng, chuông ngân mà không có tên nào được đọc.'],[T_AG,'Chuông đọc tên mọi người chết trên đồi này. Chỉ không đọc được tên anh.'],[T_AG,'Thợ rèn Marta giữ mấy món người hành hương bỏ lại. Anh chọn một món rồi xuống đồi. Tháp Vương Miện ở phía đông.']],
 agathe:[[T_AG,'Những Dấu Khắc trên tường chỉ trả lời Người Gác. Vậy mà chúng sáng lên khi anh tới gần.'],[T_AG,'Lễ Gánh Tội à? … Trời sắp tối rồi. Anh nên đi sớm.']],
 ysael:[[T_YS,'(Cô đứng xa, tay đặt trên chuôi kiếm. Cô không hỏi tên bạn.)']],
 aldric:[[T_AL,'Đường ở Tháp ấy à? Nghe nói Họa Sư nộp một bức tranh chưa trọn, bị tịch thu mất một góc khung. Tin này miễn phí. Lần này thôi.']],
 be1:[[T_BE,'Đứng lại. … Không. Anh không phải lính. Lính không đi ra từ phía đồi.'],[T_BE,'Đêm Hợp Giới, con gái tôi xuống đồi đưa sổ thuế, chưa kịp về thì cổng khóa. Nó ở ngoài. Bảy năm nay, tối nào tôi cũng ra đây gọi tên nó. (tay ông nắm chặt chiếc chìa đeo ở cổ)'],[T_BE,'Đêm qua tôi mở miệng ra gọi, mà không còn chữ nào ra cả. Kho Thuế có sổ hộ tịch. Anh tìm giúp tôi, rồi đọc to lên.']],
 be2:[[T_BE,'Kho Thuế. Sổ hộ tịch. Tôi vẫn nhớ chữ “kho”. Chưa biết được bao lâu nữa.']],
 be3:[['','Bạn mở sổ hộ tịch. Một dòng mực còn đọc được: “Elsa, con gái Bertram, thư ký Kho Thuế.”'],[T_BE,'Elsa. Elsa. … Phải rồi. Và tôi là Bertram. Tôi là cha của Elsa.'],[T_BE,'(ông tháo chiếc chìa ở cổ) Đêm đó tôi nghe nó gọi “Cha” ở bên kia cổng. Lệnh vua là khóa. Tôi đã vặn chìa.'],[T_BE,'Bảy năm tôi gọi tên nó, vì tôi là người đã không mở cửa. Anh mang tên nó lên đồi giùm tôi nhé.'],['','Tên Được Ghi: Elsa.']],
 be4:[[T_BE,'Elsa. (ông gõ ba nhịp lên cổng, như mọi tối) Nó sẽ nghe thấy.']],
 li1:[[T_LI,'Suỵt! Sứ giả sắp đi qua đây. Mỗi lần hắn đi qua, tôi phải nín thở đếm tới bảy mươi.'],[T_LI,'Thầy tôi vẽ bảy người ngồi quanh một cái bàn, và một chiếc ghế trống. Tôi hết màu vàng rồi. Ca nữ ở Lầu Ca Vũ có một hũ. Anh lấy giúp tôi được không?'],[T_LI,'Xưởng của thầy nằm sau bức chân dung thiếu góc, tầng trên kia.']],
 li2:[[T_LI,'Màu vàng. Lầu Ca Vũ. Và nhớ đừng để sứ giả thấy anh đi ra từ chỗ tôi.']],
 li3:[[T_LI,'Đúng màu này. (cậu vẽ rất nhanh, không nhìn mẫu) Lạ thật. Tay tôi tự biết gương mặt này.'],['','Trên chiếc ghế trống hiện ra một người không có mặt, chỉ có đường viền vàng. Linus nhìn bạn, rồi nhìn bức tranh.'],[T_LI,'Anh cầm cái này đi. Có lẽ anh dùng được.'],['','Nhận skin Kỷ Niệm: Vệt Vàng Của Linus.']],
 li4:[[T_LI,'Một ngày nào đó sẽ có người hỏi người ngồi ghế thứ tám là ai.']],
 tiep40:[['Quan Tiếp Tân Đói','Khách nào… chưa được dùng bữa? Tôi rót cho cả sảnh, mà ngoài cổng thì không.']],
 tiepTha:[['Quan Tiếp Tân Đói','Vậy là ngài đã ngồi xuống. Cảm ơn ngài. Tôi nghỉ một lát.'],['','Phong ấn đã mục. Hãy rời khu về Đài rồi quay lại sảnh này.']],
 tiepHuy:[['Quan Tiếp Tân Đói','Chén đây. Đừng rót cho ai nữa.'],['','Nhận Di Vật Chén Cuối Cùng. Án tổng +2.']],
 quai:[['Quan Tiếp Tân Đói','Còn khách… còn khách ngoài cổng…']],
 quaiEnd:[['Quan Tiếp Tân Đói','Khách… đã dùng bữa chưa?'],['','Ông tan đi. Trên sàn còn lại Chén Mẻ.']],
 auTha:[[T_AU,'Ngươi tha cho kẻ hầu của ta. Lòng thương hại là thứ của kẻ ở dưới.']],auCan:[[T_AU,'Một kẻ từ ngoài cổng, tay còn sạch. Để xem ngươi giữ được bao lâu.']],auGiet:[[T_AU,'Ngươi phá phong ấn của người ta để lấy đồ. Ít ra ngươi hiểu thế nào là quyền.']],
 auGoc:[[T_AU,'Ngươi không quỳ. Vậy ngươi không thuộc về vương quốc của ta.']],
 auS:[['','Aurelian gỡ vương miện, cúi đầu lần đầu tiên, rồi tự mở Cổng Khóa và bước ra đứng với dân của mình.'],['','Nhận Phước Quỳ Gối Hộ Thể, Di Sản Bước Vương Giả và Vương Trượng Ngai Vàng.']],
 auK:[['','Bạn nhặt vương miện còn nóng và thấy chính mình phản chiếu trong đó.'],['','Nhận Chiếm Đoạt Ngai Vàng Mượn, Di Sản Bước Vương Giả và Vương Trượng Ngai Vàng. Án tổng +2.']]};
