# RẮC! Phòng khám cột sống quái vật

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/rac-nan-xuong](https://tuannor.github.io/rac-nan-xuong/)

![Thầy nắn xương tí hon bắn súng mát-xa vào lưng Chị Im Lặng, con rắn sứ đang nuốt một cục tức.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game bắn súng đánh trùm, nhưng không giết ai. Quái vật tràn vào thành phố vì chúng đau lưng, và bạn là thầy nắn xương.
- **Người chơi làm gì:** bắn súng mát-xa cho từng khớp trên lưng trùm mềm ra, rồi nhảy lên đạp một cú để cả chuỗi khớp kêu RẮC.
- **Bài toán chính:** đạp ngay cho chắc, hay nhịn thêm một khớp nữa cho đã? Khớp đã mềm để lâu sẽ nguội và cứng lại.
- **Bản chơi thử:** 6 bệnh nhân, mỗi người 3 pha, một màn kết và chế độ chơi lại Ca trực đêm.
- **Nền tảng:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Bắn súng, chỉ đánh trùm |
| Góc nhìn | 3D hoạt hình, máy quay nhìn chéo từ trên xuống |
| Người chơi mục tiêu | Người thích hành động nhanh, muốn thấy đã tay ngay phút đầu; chơi được trong giờ nghỉ |
| Thời lượng một ca | Khoảng 2–3 phút |
| Game tham chiếu | *Shadow of the Colossus* (con trùm là cả màn chơi), *Furi* (chỉ có trùm, không có quái lẻ), các video nắn xương trên mạng (chờ đợi rồi nhẹ người) |

**Nguồn cảm hứng.** Ai từng xem video nắn xương đều biết cảm giác đó: im lặng, chờ, rồi một tiếng "rắc" làm người xem cũng nhẹ cả lưng. Game bắn súng thường thưởng cho người chơi bằng một vụ nổ. RẮC! thay vụ nổ bằng tiếng xương vào khớp.

### Cảm giác của người chơi (Player Fantasy)

**Bạn nhỏ xíu, đứng trước một con quái khổng lồ đang gào, và bạn là người duy nhất hiểu nó đang đau ở đâu.** Bạn ấn đúng chỗ, chờ đúng lúc, đạp một cú, rồi con quái thở ra.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Nén rồi xả** | Mọi việc trong trận đều dồn về một cú RẮC | Tính năng không làm cú RẮC tới sớm hơn, dài hơn hoặc khó hơn thì bỏ |
| **Nhìn màu là hiểu** | Đỏ là đau, vàng là đạp được, xanh là khỏi | Phải đọc chữ mới biết làm gì thì làm lại phần hình |
| **Thương chứ không giết** | Càng chữa, quái càng hiền | Câu đùa làm người bệnh trông đáng ghét thì bỏ |

**Game không có:** máu me, chữ "giết", cày cuốc, quảng cáo hay mua bán.

## 4. Vòng chơi chính

```
 Bắn khớp đỏ ──► Khớp chín vàng ──► Nhịn hay đạp? ──► RẮC cả chuỗi ──► Trùm lịm đi
      ▲                                   │                                  │
      │                      để lâu thì nguội, cứng lại                      │
      └──────────────────── tranh thủ lúc trùm lịm mà bắn tiếp ◄─────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Bắn | Áp sát, giữ súng vào khớp đỏ, né đòn | Tay bận, mắt quét |
| Chín | Khớp hóa vàng, có vòng đếm giờ nguội | Có của để dành |
| Nhịn | Bắn thêm khớp bên cạnh trong khi khớp cũ nguội dần | Tham và hồi hộp |
| RẮC | Nhảy lên đạp, từng khớp kêu nối nhau | Xả |
| Trùm lịm | Bắn thoải mái trong vài giây | Nhẹ người, làm lại từ đầu |

### Ba pha của mỗi ca

| Pha | Người chơi làm gì | Nhịp |
|---|---|---|
| 1 | Chữa nửa cột sống, học mẹo riêng của bệnh nhân | Vui, tò mò |
| 2 | Chữa nửa còn lại, đòn dày hơn | Căng |
| 3 | Cơn đau gốc trở lại, mọi khớp cùng đỏ. Khớp chín không nguội nữa; bắn chín hết rồi đạp đúng một cú cho cả bộ xương | Chậm lại, thật lòng |

Pha 3 là lúc bệnh nhân thôi gồng và nói ra điều mình đang gánh. Thua thì chơi lại từ đầu pha đang chơi, đầy tim.

![Một cú RẮC 7 khớp: các khớp vàng hiện trên phim X-quang, từng khớp kêu nối nhau, lặng một nhịp rồi nổ tiếng cuối.](img/rac.jpg)

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Thanh máu là bộ xương thật của trùm | Nhìn màu là hiểu | Nhìn thẳng vào con quái là biết còn bao nhiêu việc |
| Khớp chín nguội dần | Nén rồi xả | Nhịn phải có giá thì mới hồi hộp |
| RẮC lan theo chuỗi | Nén rồi xả | Tham thêm một khớp thì phần thưởng lớn hơn hẳn |
| Khớp khỏi thì mất đòn đánh ở chỗ đó | Thương chứ không giết | Đau đâu đánh đó; hết đau thì thôi |
| Mỗi bệnh nhân một mẹo riêng | Nén rồi xả | Cùng một luật, sáu cách bị làm khó |
| Bệnh nhân cũ quay lại giúp | Thương chứ không giết | Người từng được chữa giờ đi chữa người khác |
| Toa thuốc | Nén rồi xả | Mỗi toa đổi một luật của chuỗi khớp |

## 6. Hệ thống

### 6.1 Khớp

| Trạng thái | Nhận ra bằng | Bắn vào | Đạp vào |
|---|---|---|---|
| Cứng | Cục u đỏ, gồ ghề | Mềm dần | Chưa đạp được |
| Chín | Đệm tròn màu vàng, có vòng đếm giờ | Nóng lại | RẮC |
| Khỏi | Phẳng, màu xanh | Đạn bay qua | Cú RẮC chạy qua được |
| Chưa tới lượt | Xám, thuộc về pha sau | Đạn nảy ra | Chặn cú RẮC |

- Một khớp chín đứng một mình nguội hết trong khoảng 16 giây. Nguội hẳn thì cứng lại một nửa.
- Hai khớp chín cạnh nhau giữ ấm cho nhau, nên gom một chuỗi liền nhau lợi hơn bắn rải rác.
- Khớp cứng nằm cạnh khớp chín cũng được sưởi, mềm nhanh hơn 60%.
- Càng nhiều khớp đang chín, trùm càng quẫy dữ.

### 6.2 Cú RẮC

Đạp vào một khớp chín, tiếng RẮC chạy sang mọi khớp chín nối liền với nó. Khớp cứng chặn đường; khớp đã khỏi cho đi qua.

> **Thời gian trùm lịm = 0,8 + 0,7 × số khớp trong chuỗi** (giây, tối đa 5,5)

| Chuỗi | Trùm | Hồi tim |
|---|---|---|
| 1 khớp | Không hề hấn, đòn đang ra vẫn ra | 0 |
| 2–4 khớp | Đứt đòn, lịm 2,2–3,6 giây | 1 |
| 5 khớp trở lên | Đứt đòn, lịm 4,3–5,5 giây | 2 |

**Ví dụ.** Người chơi có ba khớp chín, khớp thứ tư còn một chút nữa là mềm. Đạp ngay: trùm lịm 2,9 giây, hồi một tim. Cố bắn khớp thứ tư, rồi thứ năm: lịm 4,3 giây, hồi hai tim. Nếu khớp đầu tiên nguội mất giữa chừng, chuỗi đứt và phải bắn lại nửa khớp.

Lúc trùm lịm, khớp cứng mềm nhanh gấp 1,8 lần. Một cú RẮC dài mở đường cho cú RẮC kế tiếp, và đạp lẻ từng khớp thì không bao giờ có được khoảng thở này.

### 6.3 Người chơi

| Mục | Giá trị |
|---|---|
| Tim | 5 |
| Chạy | 8 m/s |
| Lướt | 7,2 m, không mất tim khi đang lướt, hồi sau 0,8 giây |
| Súng mát-xa | 9 viên mỗi giây; áp sát mạnh gấp rưỡi, đứng xa hết tầm còn khoảng hai phần ba |
| Đạp | Nhảy tới khớp chín trong vòng 10 m; đang bay thì không mất tim |

Súng mạnh nhất khi áp sát, đúng chỗ nguy hiểm nhất. Người chơi luôn được kéo lại gần con trùm.

### 6.4 Cục Đau

Khớp cứng mềm tới một mức thì nặn ra một nhúm Cục Đau. Chúng tụm lại thành đám, và bắn vỡ một con thì cả đám vỡ theo.

| Loại | Làm gì | Đối phó |
|---|---|---|
| Cục Đau thường | Đuổi theo người chơi | Dụ tụm lại rồi bắn |
| Loại bám | Bám khớp chín làm nguội nhanh | Bắn, hoặc chạy đè lên |
| Loại phun | Đứng xa phun viên đau | Áp sát, dồn vào góc |
| Loại nổ | Phình lên rồi nổ | Dụ cho nổ cạnh lưng trùm để khớp mềm thêm |

Cục Đau vỡ rơi ra giọt dầu. Mỗi giọt giúp bài thuốc hồi nhanh hơn 0,4 giây.

### 6.5 Bài thuốc

Người chơi mang một bài vào mỗi ca. Có sẵn Giác Hơi; bốn bệnh nhân đầu mỗi người biếu thêm một bài.

| Bài thuốc | Tác dụng | Dùng lúc nào |
|---|---|---|
| Giác Hơi | Bảy chén giác hút Cục Đau rồi bật "bốp bốp bốp", mềm luôn khớp | Bị bao vây |
| Cao Dán | Năm miếng cao tự tìm khớp: cứng thì mềm dần, chín thì không nguội | Muốn giữ chuỗi dài |
| Kim Châm | Kim xuyên mọi khớp trên đường bay; cắm đủ hai kim thì có sét nối nhau | Thân trùm nằm thẳng |
| Dầu Gió Xanh | Phun ba giây ở tầm gần, làm tan đạn và nóng cả mảng lưng | Cần áp sát giữa màn đạn |
| Đá Nóng | Ba viên đá nảy từ khớp này sang khớp kia, càng nảy càng nóng | Khớp nằm sát nhau |

### 6.6 Toa thuốc

Sau mỗi ca, người chơi chọn một trong ba toa. Tới ca cuối có năm toa.

| Toa | Đổi luật gì |
|---|---|
| Cao Con Hổ | Khớp vừa chín giữ nóng nguyên 8 giây |
| Chăn Ấm | Ba khớp chín liền nhau thì ngừng nguội |
| Mạch Lạc | Cú RẮC nhảy qua một khớp cứng kẹp giữa và chữa luôn |
| Găng Sắt | Cú đạp ép chín luôn một khớp cứng sát mép chuỗi |
| Dư Chấn | RẮC xong, mọi khớp cứng còn lại mềm theo |
| Rượu Thuốc | Chuỗi từ 2 khớp cho thêm 1 tim, được dư tối đa 2 |
| Ngải Cứu | Cục Đau vỡ gần khớp cứng thì khớp đó mềm đi |
| Dầu Nóng | Nhặt giọt dầu thì khớp chín nóng lại |
| Đầu Rung Đôi | Đạn nảy tiếp sang khớp cứng kế bên |
| Dép Tổ Ong | Lướt xuyên khớp nào, khớp đó mềm hẳn |
| Trà Đá | Né sát một đòn thì bắn gấp rưỡi trong 4 giây |
| Đai Lưng | Né sát thì đai đỡ giùm đòn kế, rồi nghỉ 12 giây |
| Hai Thang | Bài thuốc tung được hai lần liền |
| Thuốc Đắng | Bài thuốc mạnh gấp đôi, nhưng chỉ giọt dầu mới hồi được |

Các toa ăn ý theo cặp. Ví dụ Ngải Cứu đi với Dầu Nóng: bắn vỡ Cục Đau vừa mềm khớp cứng vừa giữ nóng khớp chín, nên đám phiền phức nhất trận thành thứ người chơi đi tìm.

### 6.7 Chấm điểm

Bệnh nhân viết nhận xét từ 1 đến 5 sao. Điểm thưởng cho tay nghề: chuỗi dài, nhanh, ít mất tim, bắn vỡ được nhiều Cục Đau. Chọn độ khó thấp không bị trừ điểm. Muốn 5 sao thì phải chữa một mạch, không ngã.

## 7. Tiến trình và độ khó

### 7.1 Sáu bệnh nhân

Luật không đổi từ đầu tới cuối. Mỗi bệnh nhân làm khó cùng một câu hỏi "nhịn hay đạp" theo một cách.

| # | Bệnh nhân | Số khớp | Mẹo riêng | Đang gánh |
|---|---|---|---|---|
| 1 | **Anh Tám Deadline**, thằn lằn văn phòng | 7 | Pha 2, việc mới rơi xuống khớp vừa khỏi; bắn rách kịp thì thôi | Việc của cả phòng, vì ai nhờ cũng gật |
| 2 | **Cô Trăm Chân**, rết giao hàng | 14 | Chạy không ngừng, nhưng gặp đèn đỏ là đứng lại đàng hoàng. Bắn vào cột đèn để đổi đèn | Hàng của cả thành phố |
| 3 | **Mẹ Bống**, bọ cạp cõng con | 9 | Đàn con xúm vào hơ tay làm khớp nguội. Chạy ngang qua chúng để dụ về nôi | Mười hai đứa con |
| 4 | **Bác Đá Tảng**, người đá khuân vác | 10 | Khớp bọc đá. Dụ bác lăn vào tường thì đá rụng | Căn nhà xây dở của người khác |
| 5 | **Chị Im Lặng**, rắn sứ | 16 | Một cục tức chạy trong bụng, tới đâu khớp cứng tới đó. RẮC sát sau lưng nó để tống nó ra miệng | Những câu chưa bao giờ nói |
| 6 | **Cụ Rùa** | 18 | Đánh ngay trên mai, giữa phố; mặt đất tự dời. Năm bệnh nhân cũ lần lượt tới giúp | Cả một thị trấn |

![Sáu bệnh nhân, từ trái sang phải, từ trên xuống: Anh Tám, Cô Trăm Chân, Mẹ Bống, Bác Đá Tảng, Chị Im Lặng, Cụ Rùa.](img/sau-benh-nhan.jpg)

### 7.2 Đòn đánh kể chuyện

Đòn của mỗi bệnh nhân lấy từ chính cuộc sống của họ, nên người chơi vừa né vừa hiểu.

| Bệnh nhân | Vài đòn tiêu biểu | Cách né |
|---|---|---|
| Anh Tám | Đập phím Enter, mưa email, đổ hồ sơ | Đứng vào khe giữa các phong bì |
| Cô Trăm Chân | Ném hàng, vượt đèn vàng, siết vòng | Bước ngang khỏi làn, hoặc lướt xuyên thân |
| Mẹ Bống | Phi dép (bay đi rồi quay về), khâu vá, "Trật tự!" | Tránh đường dép về |
| Bác Đá Tảng | Dậm đất, quăng đá, lăn | Nấp cạnh tường cho bác đâm vào |
| Chị Im Lặng | "Em ổn.", "Tùy anh.", và chữ "Ừ." làm mọi âm thanh tắt hẳn | Chọn khe trái hay phải |
| Cụ Rùa | Đất nứt, vặn mình, nhịp tim | Đi theo khe hở của nhịp tim |

Đòn nào cũng báo trước bằng dáng người, vùng đỏ trên sàn và tiếng động. Khớp ở đâu khỏi thì đòn ở đó mất: chữa đuôi Anh Tám thì anh hết quất đuôi. Sau đòn nặng luôn có một khoảng trùm tự buông lỏng để người chơi bắn.

### 7.3 Màn kết

Chữa xong Cụ Rùa thì tới lượt lưng của chính người chơi. Ông thầy nằm sấp trên giường khám, to như một con trùm. Người chơi điều khiển Anh Tám, cầm khẩu súng mát-xa cũ, năm bệnh nhân còn lại đứng quanh cùng bắn phụ. Màn này không có đòn nào để né, chỉ có 12 khớp và những nỗi lo kiểu "nốt ca này rồi nghỉ".

### 7.4 Độ khó và chế độ chơi lại

| Mức | Tim | Trùm ra đòn | Thời gian báo trước | Khớp |
|---|---|---|---|---|
| Nhẹ tay | 7 | Chậm hơn 15% | Dài hơn 30% | Mềm hơn 15% |
| Vừa tay | 5 | Chuẩn | Chuẩn | Chuẩn |
| Nặng tay | 4 | Nhanh hơn 18% | Ngắn hơn 15% | Cứng hơn 15% |

Thua hai lần liền, game mời thêm một người phụ (thêm 2 tim). **Ca trực đêm** mở sau màn kết: chọn lại bất kỳ bệnh nhân nào, kèm một luật vui rút ngẫu nhiên như Súng ba nòng, Khớp vội hay Chân dài.

### 7.5 Kết quả kiểm tra trên bản chơi thử

Các con số dưới đây do máy chơi, 60 lượt đi trọn sáu ca ở mức Vừa tay; đây là số mô phỏng, không phải người chơi thật. Máy "mới tập" phản xạ chậm và né muộn, máy "quen tay" chơi ở mức khá.

| Ca | Mới tập qua ngay lần đầu | Quen tay qua ngay lần đầu | Thời gian giữa, mới tập và quen tay |
|---|---|---|---|
| 1. Anh Tám | 97% | 100% | 117 · 95 giây |
| 2. Cô Trăm Chân | 98% | 100% | 128 · 107 giây |
| 3. Mẹ Bống | 88% | 100% | 126 · 107 giây |
| 4. Bác Đá Tảng | 82% | 100% | 141 · 113 giây |
| 5. Chị Im Lặng | 90% | 98% | 141 · 113 giây |
| 6. Cụ Rùa | 62% | 98% | 153 · 122 giây |

Hai điều bảng này cho thấy: ca đầu gần như ai cũng qua, ca cuối là bài thi thật; và cả 60 lượt mới tập đều đi được tới hết game, vì thua chỉ mất pha đang chơi.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

| Màu | Nghĩa duy nhất |
|---|---|
| Đỏ | Khớp đau và vùng nguy hiểm |
| Vàng | Đạp được |
| Xanh ngọc | Đã khỏi, hồi tim |
| Trắng xanh trên nền đen | Phim X-quang, chỉ có lúc RẮC |

- Bốn màu này không bao giờ dùng để trang trí.
- Trạng thái khớp khác nhau cả ở **hình**: gồ ghề, tròn phập phồng, phẳng lì. Người khó phân biệt màu vẫn chơi được.
- Quái có nét viền dày và một dáng nhận ra ngay khi thu nhỏ: chồng hồ sơ, mũ bảo hiểm, đàn con, căn nhà, cục tức, thị trấn.
- Giao diện là đồ của phòng khám: phiếu khám viết tay, phim X-quang làm thanh máu, nút bấm là miếng cao dán.

### 8.2 Ý đồ của từng nơi

Mỗi sân đấu là nơi gánh nặng ấy sinh ra. Game không giải thích bằng chữ.

| Nơi | Người chơi nhìn thấy | Ý đồ |
|---|---|---|
| Mặt bàn làm việc lúc 2 giờ sáng | Bàn phím to như tường, giấy nhắn "sửa lần 12" | Anh Tám sống trong công việc, nên công việc là cả thế giới |
| Ngã tư đêm mưa | Làn đường, đèn giao thông, vũng nước | Thứ duy nhất cho cô được dừng lại là một cái đèn đỏ |
| Phòng trẻ con ban đêm | Khối chữ, cái nôi, đèn ngủ | Mẹ to nhất phòng mà không có chỗ nào cho mẹ |
| Công trường giữa trưa | Cát nóng, biển "Dự kiến xong: sắp" | Bác xây nhà cả đời, căn trên lưng không phải của bác |
| Bàn ăn tối | Khăn trải thẳng thớm, chén đĩa còn nguyên | Bữa cơm nguội dần trong lúc không ai nói gì |
| Thị trấn trên mai rùa | Mái ngói, ao, dân đội nón lá | Cả phố sống yên vì có người ở dưới không than |
| Phòng khám buổi sáng | Ga giường xanh nhạt, nắng sớm | Người chữa cho người khác cũng có cái lưng |

Trong lúc RẮC, phim X-quang còn hé ra một món đồ giấu trong bụng mỗi người, như tổ chim có chim non của Bác Đá Tảng hay hai chữ "EM MỆT" của Chị Im Lặng.

### 8.3 Hiệu ứng hình ảnh (VFX)

Độ mạnh đi theo bậc thang. Chỉ cú RẮC mới được dùng những thứ mạnh nhất.

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Da lõm, gợn sóng, nóng dần từ đỏ sang vàng | Đạn trúng khớp | Thấy khớp mềm tới đâu mà không cần con số |
| Vòng sáng vàng | Khớp chín | Báo "đạp được rồi" |
| Phim X-quang phủ dần theo chuỗi | RẮC | Mỗi khớp là một lần được thưởng |
| Tối đen một nhịp trước tiếng cuối | RẮC từ 4 khớp | Khoảng lặng làm tiếng nổ to hơn |
| Đảo màu phim, chữ RẮC kéo dài theo số khớp | Tiếng cuối của chuỗi dài | Khoảnh khắc đáng khoe |

### 8.4 Nhạc

Mười bốn bản, mỗi trùm hai bản. Pha 3 thường lấy lại giai điệu cũ, chậm và dịu đi: vẫn người bệnh ấy, chỉ là đã thôi gồng.

| Nơi | Pha 1–2 | Pha 3 |
|---|---|---|
| Anh Tám | Funk-rock văn phòng, tiếng gõ phím làm trống | Piano điện mệt rã lúc 5 giờ sáng |
| Cô Trăm Chân | Surf-rock gặp ska, có đàn tranh | Jazz chổi quét sau mưa |
| Mẹ Bống | Vũ khúc nhịp 7/8 dựng từ câu ru "À ơi" | Bài ru hát trọn: đàn bầu và hộp nhạc |
| Bác Đá Tảng | Rock nặng có đàn đá và tiếng hò | Sáo một mình, chim non đáp lại |
| Chị Im Lặng | Tango pha flamenco, câu nào cũng bị cắt ngang | Đàn bầu nói câu "Em ổn mà" theo đúng dấu thanh |
| Cụ Rùa | Rock dàn nhạc, nhịp 5/4 lạch bạch | Hợp xướng phồng xẹp như hơi thở |
| Phòng khám, màn kết | Bossa lém lỉnh với mộc cầm và đàn bầu | Cùng câu nhạc ấy vào buổi sáng, sáu bệnh nhân lần lượt đáp lời |

### 8.5 Tiếng động (SFX)

| Nhóm | Âm thanh |
|---|---|
| RẮC | Mỗi khớp là một tiếng gỗ rỗng kèm một nốt mộc cầm, đi lên theo đúng giọng của bản nhạc đang phát. Nghe là biết chuỗi dài tới đâu |
| Khoảng lặng | Từ 3 khớp, nhạc chìm xuống rồi tắt trước tiếng cuối, sau đó ập về đúng đầu ô nhịp |
| Báo đòn | Hồi mõ dồn dần, hết đúng lúc đòn nện xuống |
| Giọng quái | Tiếng ú ớ lên xuống theo dấu thanh của câu đang nói |

## 9. Hướng dẫn người chơi

Game dạy bằng việc làm, mỗi lúc một điều. Người chơi làm được thì lời nhắc tự tắt.

| Lúc nào | Game làm gì |
|---|---|
| Vào ca 1 | Chỉ hai khớp đuôi đau và đã mềm sẵn một nửa. Anh Tám quay lưng gõ phím, chưa đánh ai |
| Khớp đầu tiên chín | "Chín rồi, đạp!" |
| Sau cú RẮC đầu tiên | Anh Tám mới quay lại. Đòn vào từng cái một, báo lâu hơn |
| Người chơi gom được chuỗi 2 | Trận chạy đúng nhịp |
| Lần đầu gặp mẹo riêng của mỗi bệnh nhân | Một câu nhắc đúng lúc chuyện đó xảy ra |
| Bắn mãi vào chỗ chưa tới lượt | Một câu chỉ sang chỗ khác |
| Thua | Cho biết đòn nào dính nhiều nhất và cách né |

## 10. Điều khiển và giao diện

| Thao tác | Máy tính | Điện thoại |
|---|---|---|
| Chạy | WASD hoặc phím mũi tên | Kéo ngón trái |
| Bắn | Ngắm bằng chuột, giữ chuột trái | Tự ngắm, tự bắn |
| RẮC | Chuột phải, F hoặc E | Nút to bên phải |
| Lướt | Space hoặc Shift | Nút nhỏ |
| Bài thuốc | Q hoặc R | Nút nhỏ |

Game nhận cả tay cầm. Trên điện thoại chơi được cả dọc lẫn ngang, và máy quay luôn chừa chỗ để ngón tay không che nhân vật.

![Trên điện thoại: phòng chờ, phiếu khám, trong trận và phiếu nhận xét của bệnh nhân.](img/dien-thoai.jpg)

Thanh máu của trùm là tấm phim ở mép trên: nhìn vào thấy khớp nào đỏ, khớp nào vàng, khớp nào đang nguội. Mỗi lúc chỉ một câu được hiện, và câu nào cũng né khớp đang ngắm.

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
|---|---|
| Trận đánh | 6 bệnh nhân × 3 pha, một màn kết |
| Xây bộ đồ | 5 bài thuốc, 14 toa thuốc |
| Chơi lại | Ca trực đêm với 9 luật vui, 3 mức độ khó |
| Âm nhạc | 14 bản |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt máy tính và điện thoại |

### Cái kết

Mười hai khớp lưng của thầy cùng kêu một lượt. Cả phòng khám im lặng, màn hình tối dần, và một cột sống gù hiện lên, từ từ thẳng lại. Rồi game hỏi người đang cầm máy: *"Còn bạn? Ngồi thẳng lưng lên nào."*

Suốt sáu ca, người chơi học được rằng ai gắt gỏng cũng đang gánh một thứ gì đó, thường là gánh thay người khác. Câu hỏi cuối cùng chuyển bài học ấy sang chính họ.

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Khớp chín | Khớp đã được bắn mềm, màu vàng, đạp được |
| Chuỗi | Các khớp chín nối liền nhau, cùng khỏi trong một cú đạp |
| RẮC | Cú đạp chữa khỏi cả chuỗi |
| Lịm | Lúc trùm nằm yên sau cú RẮC từ hai khớp |
| Cục Đau | Cơn đau bị nặn ra khỏi khớp, thành quái nhỏ |
| Giọt dầu | Rơi ra khi Cục Đau vỡ, giúp bài thuốc hồi nhanh |
| Bài thuốc | Vũ khí phụ, mỗi ca mang một bài |
| Toa thuốc | Nâng cấp chọn sau mỗi ca |
| Né sát | Lướt khỏi chỗ đứng ngay trước khi đòn quét tới |
