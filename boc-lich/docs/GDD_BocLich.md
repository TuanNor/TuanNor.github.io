# Bóc Lịch

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/boc-lich](https://tuannor.github.io/boc-lich/)

![Con gà cai ngục nhìn qua chỗ tờ lịch vừa bị xé. Cả game dựng bằng tranh giấy xé dán.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** roguelike xếp bộ trên những cuốn lịch bloc. Bạn ngồi tù vì xé một tờ lịch của nhà hàng xóm, và muốn mãn hạn thì phải xé tiếp.
- **Người chơi làm gì:** kéo từng tờ lịch xuống để gom cùng một thứ hoặc nối các ngày liền nhau, rồi giật dây **BÓC** cả bức tường để trừ án.
- **Bài toán chính:** mỗi vụ chỉ có 8 sức để xé và 4 lượt bóc. Xé thêm một tờ cho bộ to hơn, hay bóc ngay kẻo hết sức?
- **Bản chơi thử:** 7 kỳ, 21 vụ, 46 bạn tù, 11 quan toà, 2 cái kết. Một ván ước tính khoảng nửa tiếng.
- **Nền tảng:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Roguelike xếp bộ, tính điểm nhân |
| Góc nhìn | 2D, nhìn thẳng vào bức tường phòng giam. Tranh giấy xé dán |
| Nền tảng | Trình duyệt máy tính và điện thoại (cầm dọc hay ngang đều được) |
| Người chơi mục tiêu | Người thích *Balatro* và các game "thêm một ván nữa thôi"; người chưa chơi thể loại này bao giờ nhưng biết xem lịch |
| Thời lượng | Vụ đầu tiên dưới một phút, trọn ván ước tính khoảng 30 phút, nghỉ giữa chừng lúc nào cũng được |
| Game tham chiếu | *Balatro* (ghép bộ rồi nhân điểm, lá bài phụ đổi cách chơi), *Slotbound* (máy kéo số có thể chỉnh bằng tay) |

**Nguồn cảm hứng.** Nhà nào ở Việt Nam cũng từng có một cuốn lịch bloc, mỗi sáng xé một tờ. Mà "bóc lịch" lại là tiếng lóng của chuyện ngồi tù. Hai nghĩa ấy gặp nhau thành luật chơi: mỗi cuốn lịch là một guồng số của máy kéo, nhưng quay bằng tay, và **thứ tự trên guồng thì ai cũng thuộc**: sau thứ Năm là thứ Sáu. Máy kéo số bình thường bắt người ta cầu may. Ở đây người ta tính được.

### Cảm giác của người chơi (Player Fantasy)

Bạn là người tù duy nhất **làm cho thời gian chạy nhanh hơn**. Mỗi cú giật dây, cả bức tường lịch rách toạc, con số rơi xuống nặng trịch, và ngoài song sắt, mùa màng, phố xá rồi cả những kỷ băng hà trôi vèo qua.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Ai cũng thuộc guồng** | Người chơi luôn đoán được tờ kế tiếp là thứ mấy, nên mỗi lần xé là một phép tính chứ không phải một lần cầu may | Phải học thuộc thứ gì mới, ngoài cuốn lịch, thì đơn giản lại hoặc bỏ |
| **Xé là phải đã** | Tay kéo tới đâu giấy rách tới đó. Điểm càng to thì phòng giam càng tung | Tính năng không làm cú xé hay cú bóc sướng hơn thì xếp sau |
| **Con số là thời gian** | Điểm không nằm trong bảng điểm mà trôi ngoài cửa sổ | Một con số người chơi không nhìn thấy hậu quả thì không đưa vào |

**Game không có:** quay thưởng trả tiền, điểm danh mỗi ngày, chuỗi ngày bị phạt khi bỏ lỡ, hay cảnh "suýt trúng" dàn dựng. Cuốn lịch cuối chỉ quay chậm lại khi nó thật sự có thể hoàn thành một bộ.

## 4. Vòng chơi chính

```
 Nghe bản án ──► Lịch tự lật ──► Xé từng tờ ──► Giật dây BÓC ──► Đủ án? ──► Thăm nuôi ──► Vụ kế tiếp
                     ▲                                             │
                     └────────── còn lượt thì bóc tiếp ◄───────────┘      hết lượt mà thiếu: CHUNG THÂN
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nghe bản án | Xem phải bóc bao nhiêu, vụ Tối thì đọc thêm lệ của quan toà | Dè chừng |
| Xé từng tờ | Kéo xuống trên từng cuốn, nhãn báo trước sẽ rơi vào thứ mấy | Tính toán, tham |
| Giật dây | Nhìn từng cuốn, từng bạn tù góp phần vào con số | Hồi hộp rồi vỡ oà |
| Ngoài cửa sổ | Thời gian trôi đúng bằng số vừa bóc | Ngỡ ngàng |
| Thăm nuôi | Dùng mì gói mua bạn tù, đồ nghề, sổ tay | Mơ về cú bóc sau |

![Vụ mở đầu của một ván: hai tờ thứ Năm và một tờ thứ Tư. Không cần đọc luật, người chơi tự khắc muốn xé một tờ.](img/choi.jpg)

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Kéo để xé, nhãn báo trước thứ sẽ tới | Ai cũng thuộc guồng | Kết quả của mỗi tờ được biết trước khi trả sức |
| Sức có hạn | Ai cũng thuộc guồng | Biết đường tới đích rồi thì câu hỏi còn lại là có đáng không |
| Bạn tù | Xé là phải đã | Mỗi con nhảy lên góp phần ngay trước mắt, đổi hẳn thứ mình đi tìm |
| Đồ nghề, mực lạ, lịch lạ | Ai cũng thuộc guồng | Người chơi sửa chính cái guồng mình đã thuộc |
| Quan toà vụ Tối | Ai cũng thuộc guồng | Một lệ oái oăm bắt nghĩ lại lối quen |
| Bão giấy theo độ lớn của cú bóc | Xé là phải đã | Cú to phải khác hẳn cú vừa đủ |
| Đơn vị thời gian lớn dần | Con số là thời gian | Con số nào cũng gọn, mà ý nghĩa thì lớn lên khủng khiếp |
| Cửa sổ phòng giam | Con số là thời gian | Phần thưởng của điểm cao là được thấy thế giới đổi thay |

## 6. Hệ thống

### 6.1 Cuốn lịch, sức và lượt bóc

- Tờ trên cùng của mỗi cuốn có **thứ** và **số** (1 tới 31). Đầu mỗi lượt, mọi cuốn tự lật ào ào rồi dừng lần lượt.
- **Xé lẻ:** kéo xuống để xé một hay nhiều tờ. Mỗi tờ tốn 1 sức, thứ và số nhích đi một ngày đúng như lịch thật. Bản thân mỗi tờ xé cũng trừ được 1 vào án, và mặt sau thỉnh thoảng có quà.
- **BÓC:** giật dây, tờ trên cùng của mọi cuốn được tính điểm một lượt, rồi tường lịch lật lại.
- Mỗi vụ có **8 sức** dùng chung cho cả **4 lượt bóc**. Bóc đủ án thì mãn hạn, lượt còn thừa đổi ra mì. Hết lượt mà thiếu thì chung thân, ván kết thúc.

### 6.2 Tính điểm

> **Điểm một cú bóc = (tổng các số trên tờ + phần cộng của bộ) × (1 + phần nhân của bộ)**

Có hai cách ghép, được bao nhiêu bộ thì cộng bấy nhiêu:

| Cùng một thứ | Cộng | Nhân | Ngày liền nhau | Cộng | Nhân |
|---|---|---|---|---|---|
| Đôi | +10 | +2 | Ba ngày liền | +15 | +4 |
| Bộ ba | +25 | +9 | Bốn ngày liền | +30 | +10 |
| Bộ bốn | +50 | +28 | Năm ngày liền | +50 | +20 |
| Bộ năm | +90 | +75 | Sáu ngày liền | +75 | +40 |
| Bộ sáu | +150 | +200 | Trọn tuần | +120 | +120 |
| Bộ bảy | +250 | +500 | | | |

**Ví dụ,** lấy đúng bức tường trong hình ở mục 4: thứ Năm 7, thứ Tư 7, thứ Năm 16, án 420 ngày.

- Bóc ngay thì được một đôi: (7 + 7 + 16 + 10) × (1 + 2) = **120**. Còn xa mới đủ án.
- Xé một tờ ở cuốn giữa, thứ Tư 7 thành thứ Năm 8, ra bộ ba: (7 + 8 + 16 + 25) × (1 + 9) = **560**. Mãn hạn ngay trong một cú.

Một tờ giấy là khoảng cách giữa hai kết quả ấy. Đó là lý do người ta luôn muốn xé thêm một tờ nữa.

### 6.3 Bạn tù

Phòng giam có 5 chỗ. Mỗi bạn tù góp phần vào cú bóc, tính từ trái sang phải, nên chỗ ngồi cũng là một quyết định. Có 46 con: 19 thường, 13 ít gặp, 11 hiếm và 3 con có một không hai. Vài con tiêu biểu cho các lối chơi:

| Bạn tù | Tội danh | Tác dụng | Kéo người chơi về lối |
|---|---|---|---|
| Khỉ | Trèo qua thứ Hai | Mỗi tờ thứ Hai +50 ngày | Gom một thứ |
| Tre Trăm Đốt | Lớn nhanh không xin phép | Có ngày liền: cộng thêm, rồi mọc dài thêm mãi mãi | Nối ngày liền |
| Voi | Nhớ quá lâu | Mỗi tờ đã xé từ đầu ván: +2 ngày | Xé như điên |
| Con Lười | Trễ hạn | Mỗi sức còn lại lúc bóc: cộng nhân | Xé thật ít |
| Gấu Ngủ Đông | Ngủ quên bốn tháng | Trong vụ đã xé đủ 4 tờ thì lượt nào không xé: ×3 | Ăn no rồi mới ngủ |
| Mối | Ăn lịch cũ khi chưa được mời | Hết mỗi vụ ăn mất một tờ của cuốn lịch, đổi lại lớn thêm mãi mãi | Hy sinh |
| Ông Thứ Tám | Không có thật | Gặp ngày không có thật thì nhân gấp mấy lần | Săn ngày lạ |

### 6.4 Sửa cuốn lịch

Mỗi cuốn là một vòng bảy tờ, và người chơi sửa được cái vòng ấy tới hết ván. Biến một tờ thứ Tư thành Chủ nhật thì cứ mỗi tuần cuốn đó lại có hai Chủ nhật.

| Thứ | Số lượng | Dùng để |
|---|---|---|
| Đồ nghề | 20 món, dùng một lần | Cắt bớt tờ, dán thêm tờ, đổi thứ, chép tờ này đè lên tờ kia, đóng đinh cho cuốn lịch thôi lật |
| Mực lạ | 6 loại | Nhũ vàng thì nhân thêm, giấy dai thì xé không tốn sức, giấy cháy xém thì nhân lớn rồi mất luôn |
| Lịch lạ | 11 cuốn | Lịch Công Nhân không có Chủ nhật, Lịch Toàn Thứ Hai có bảy ngày đều là thứ Hai, Lịch Tận Thế mỗi lượt rụng một tờ |
| Sổ tay | Đôi, Bộ, Liền và từng thứ | Tăng điểm lâu dài cho một kiểu ghép hoặc một thứ |
| Đặc ân | 10 món | Thêm chỗ ngủ, thêm sức, thêm lượt bóc tới hết ván |

Có cả **ngày không có thật**: Thứ Tám, ngày 32, và 30 tháng 2. Cuốn lịch nào tình cờ lật ra 30 tháng 2 thì điểm được nhân 4.

### 6.5 Thăm nuôi

Sau mỗi vụ, bác ngỗng hàng xóm xách giỏ tới. Tiền trong tù là **mì gói**: mỗi vụ được 3, 4 hoặc 6 gói, cộng 1 gói cho mỗi lượt bóc còn thừa. Mì để dành thì **nở**: cứ 5 gói nở thêm 1, nhiều nhất 5. Người chơi luôn phải cân giữa mua bây giờ và để dành cho mì nở.

Giỏ của bác có bảy món: bốn món lẻ, hai gói bí mật và một đặc ân. Không ưng thì trả vài gói mì để lục giỏ. Từ kỳ thứ tư, mỗi lần thăm bác **khâu áo** cho một bạn tù; bạn có áo góp xong thì điểm nhân thêm 1,5. Áo càng khâu nhiều càng đắt, và bạn ngồi càng về cuối thì áo càng đáng tiền.

![Phiếu thăm nuôi: bảy món trong giỏ, bác ngỗng, và hàng bạn tù của mình ở dưới.](img/tham-nuoi.jpg)

### 6.6 Quan toà

Vụ thứ ba của mỗi kỳ diễn ra buổi tối và có một quan toà. Mỗi vị đặt một lệ, nhắm vào đúng một thói quen của người chơi.

| Quan toà | Lệ | Thói quen bị hỏi tới |
|---|---|---|
| Thư Ký Gõ Kiến | Thứ Hai không được tính | Chỉ gom một thứ |
| Kền Kền | Chủ nhật không được tính | Chỉ gom một thứ |
| Ốc Mượn Hồn | Sức còn một nửa | Xé thật nhiều |
| Quả Lắc | Bớt 2 lượt bóc, án còn 85% | Trông vào lượt sau |
| Chuông Báo Thức | Cứ xé 3 tờ thì cuốn vừa xé bị lật lại | Xé liền tay |
| Cú Vọ | Mọi cuốn úp mặt, xé hoặc bóc mới thấy | Tính trước mọi thứ |
| Thước Kẻ | Kiểu đã dùng trong vụ thì thôi cộng nhân | Lặp một kiểu |
| Đồng Hồ Cát | Sau mỗi lượt bóc, án dài thêm 10% | Chậm mà chắc |
| Mọt Giấy | Mỗi lượt nhai mất một cuốn lịch | Trông vào nhiều cuốn |
| Gương | Mỗi lượt nhốt riêng một bạn tù | Trông vào một bạn tù |
| **Vô Cực** (toà cuối) | Sau mỗi lượt bóc, khoá thêm một thứ | Mọi lối quen |

![Bản án của Quả Lắc: tội danh, lệ của toà và số phải bóc.](img/ban-an.jpg)

### 6.7 Chơi lại

- **Sáu hồ sơ** đổi điểm xuất phát, ví dụ Ngái Ngủ chỉ có 3 sức nhưng tới 6 lượt bóc. **Năm mức án** tăng dần độ khó.
- **Sổ Tù** ghi lại mọi bạn tù, món đồ và quan toà đã gặp. Có 37 thứ mở dần theo việc người chơi làm.
- **Tờ Hôm Nay:** mỗi ngày thật có một ván giống nhau cho tất cả mọi người. Chơi xong được xé tờ lịch của đúng ngày hôm đó dán vào sổ. Ngày nào không chơi, sổ chỉ ghi: *"Hôm đó bạn bận sống. Tốt."*
- **Tuần Sau:** chơi tiếp mãi sau khi thắng.

## 7. Tiến trình và độ khó

Một ván là một tuần: bảy kỳ mang tên bảy thứ, mỗi kỳ ba vụ Sáng, Trưa, Tối. Qua mỗi kỳ, **một điểm lại đáng giá nhiều thời gian hơn**, nên con số trên màn hình luôn gọn trong khi điều nó kể thì lớn dần.

| Kỳ | Mỗi điểm là | Số cuốn lịch | Án Sáng · Trưa · Tối | Điều mới | Ván dừng ở kỳ này |
|---|---|---|---|---|---|
| 1 · Thứ Hai | 1 ngày | 3 | 420 · 563 · 714 | Ghép bộ, bạn tù, quan toà | 0% |
| 2 · Thứ Ba | 1 tuần | 4 | 6.000 · 8.040 · 10.200 | Cuốn thứ tư, gói Lịch Biếu | 2% |
| 3 · Thứ Tư | 1 tháng | 4 | 18.000 · 24.120 · 30.600 | Các quan toà khó | 14% |
| 4 · Thứ Năm | 1 năm | 5 | 50.000 · 67.000 · 85.000 | Cuốn thứ năm, khâu áo | 18% |
| 5 · Thứ Sáu | 1 thế kỷ | 5 | 118.000 · 158.120 · 200.600 | Gói bí mật được lấy hai món | 22% |
| 6 · Thứ Bảy | 1 vạn năm | 6 | 420.000 · 562.800 · 714.000 | Cuốn thứ sáu | 15% |
| 7 · Chủ Nhật | 1 tỉ năm | 6 | 1.250.000 · 1.675.000 · 2.125.000 | Toà cuối Vô Cực | 12% |

*Án vụ Tối còn nhân thêm 0,72 tới 1,15 tuỳ lệ của quan toà nặng hay nhẹ.*

**Cách đọc cột cuối.** Một chương trình chơi đúng luật thật của game, với tay nghề của người chơi trung bình (biết gom bộ, mua theo cảm giác hợp, thỉnh thoảng tính sai), chơi 800 ván. Nó thắng **18%**. Những ván còn lại dừng nhiều nhất ở giữa chặng, sau khi người chơi đã kịp dựng được một cỗ máy của riêng mình và biết mình thiếu gì.

| Tay nghề của máy | Cách chơi | Số ván | Thắng |
|---|---|---|---|
| Người mới | Xé theo cảm tính, mua bừa | 600 | 0%. Có 89% qua được kỳ đầu, phần lớn dừng ở kỳ 2 và kỳ 3 |
| Trung bình | Biết gom bộ, mua theo cảm giác hợp | 800 | 18% |
| Giỏi | Tính mọi cách xé, để dành sức, mua theo cỗ máy đang có | 240 | 61% |

Cùng một luật chơi, người biết tính thắng gấp hơn ba lần người chơi theo cảm giác. Đó là bằng chứng cho lời hứa "máy kéo số mà tính được".

Có một phép thử nữa cho trụ cột thứ nhất. Lấy một ván đang mạnh ở cuối kỳ hai, rồi giao cho một cái máy chỉ biết giật dây, không xé, không mua. Tính trung bình, cái máy ấy phải thua trong vòng ba vụ. Nếu nó đi xa hơn, nghĩa là có một bạn tù đang chơi hộ người chơi, và bạn tù đó phải sửa. Gấu Ngủ Đông phải "ăn no mới ngủ" là vì phép thử này.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- **Mọi thứ đều là giấy xé dán.** Cạnh nào cũng có mép trắng xơ, lớp nào cũng có bóng đổ, để tờ lịch người chơi xé và thế giới ngoài kia cùng một chất liệu.
- **Mỗi thứ một màu,** từ xám của thứ Hai tới đỏ của Chủ nhật. Gáy cuốn lịch lộ ra dải màu của các tờ sắp tới. Tên thứ luôn viết bằng chữ, không dựa riêng vào màu.
- **Phòng giam xám, ngoài cửa sổ rực rỡ.** Tới hồi kết, màu mới tràn vào phòng.
- **Đồi núi, mây trời ngoài cửa sổ dán bằng chính những tờ lịch cũ.** Nhìn kỹ sẽ thấy chữ và số ngày in chìm: thế giới ngoài kia làm từ những ngày người chơi đã xé.
- Cai ngục là một con gà trống, vì gà là kẻ giữ giờ. Bạn tù nào cũng phạm tội với thời gian: Hũ Dưa Muối để lâu hoá chua, Phù Du thì "án một ngày, tức là chung thân".

### 8.2 Ý đồ của từng kỳ

Bảy kỳ nhìn ra cùng một ô cửa. Căn nhà ngói đỏ của bác hàng xóm có mặt ở cả bảy cảnh, đứng yên trong khi mọi thứ quanh nó đổi thay.

| Kỳ | Ngoài cửa sổ | Ý đồ |
|---|---|---|
| Ngày | Ngõ nhỏ, đèn bật rồi tắt, dây phơi đồ | Cuốn lịch nhà hàng xóm treo ngay đó, thiếu một tờ |
| Tuần | Chợ cuối tuần bung ra rồi dọn vào, giàn hoa giấy leo dần | Cuộc sống có nhịp, và nhịp ấy không đợi mình |
| Tháng | Bốn mùa của cây bàng, trăng tròn rồi khuyết | Quả trứng dưới gốc cây nở ra một chú ngỗng con |
| Năm | Nhà ống mọc thành phố lớn, chú ngỗng con thả diều đỏ cho tới khi thành ông cụ rồi trao dây cho cháu | Mình vừa bóc qua cả một đời người |
| Thế kỷ | Xe bay kẹt đường trên mây, rồi rêu phủ, rồi loài mèo lập quốc | Cái gì tưởng là mãi mãi cũng chỉ là một thời |
| Vạn năm | Băng hà, biển dâng cho cá bơi qua song sắt, sa mạc | Không còn ai để so với mình |
| Tỉ năm | Mặt trời phồng đỏ, sao tắt từng ngôi | Chỉ còn ô cửa nhà bác hàng xóm sáng đèn |

![Bảy kỳ, cùng một ô cửa sổ: ngày, tuần, tháng, năm, thế kỷ, vạn năm, tỉ năm.](img/bay-ky.jpg)

### 8.3 Hiệu ứng hình ảnh (VFX)

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Giấy cong theo ngón tay, rách từ góc theo đường răng cưa | Mỗi lần xé | Cú xé là hành động làm nhiều nhất, nên phải sướng nhất |
| Số bật ngay trên cuốn lịch hoặc bạn tù | Khi từng phần được cộng | Biết ai góp bao nhiêu mà không cần đọc bảng |
| Cả phòng khựng lại một phần ba giây | Ngay trước khi con số tổng rơi xuống | Cho người chơi nín thở |
| Bão giấy | Cú bóc gấp 5 lần án trở lên, to hơn nữa từ 20 lần | Ba mức nhìn là phân biệt được |
| Thời gian trôi ngoài cửa sổ | Sau mỗi cú bóc, dài ngắn theo con số | Điểm số có hình dạng |
| Giấy chất đống dưới sàn, hết vụ thì gió cuốn đi | Suốt vụ | Thấy được mình đã xé bao nhiêu |

![Ba cú bóc: vừa đủ án, gấp 8 lần và gấp 40 lần án.](img/bao-giay.jpg)

### 8.4 Nhạc

Mười hai bản nhạc mọc ra từ **một câu huýt sáo**, đặt theo dấu của câu "Xé thêm một tờ nữa thôi". Câu nhạc ấy có một nốt lơ lửng như đang chờ, rồi hai tiếng "cốc cốc" thay cho hai nốt cuối, nên suốt game nó không bao giờ hát hết. Tiếng tích tắc giữ nhịp thay cho trống.

| Bản nhạc | Thể loại | Nhạc cụ chính |
|---|---|---|
| Ngày · ngõ nhỏ | Bolero, cha-cha uể oải | Guitar, contrabass, huýt sáo |
| Tuần · phiên chợ | Baião đảo phách | Phong cầm và harmonica mặc cả với nhau, xoong nồi gõ nhịp |
| Tháng · bốn mùa | Ngũ cung | Đàn tranh, sáo, đàn nhị thay nhau theo mùa |
| Năm · phố lớn | City pop pha funk | Piano điện, saxophone |
| Thế kỷ · xe bay | Đối âm kiểu thế kỷ 18 | Đàn điện tử đời đầu, giọng máy chỉ biết hai chữ "tích", "tắc" |
| Vạn năm · băng và biển | Nhạc nền chậm | Đàn đá, ly thuỷ tinh, hợp xướng ở xa |
| Tỉ năm · sao tắt | Gần như im lặng | Celesta, dàn dây mỏng; tiếng tích tắc chậm dần rồi đứng hẳn |
| Ra toà | Tango nghiêm mà buồn cười | Organ, búa toà gõ phách một |
| Toà cuối · Vô Cực | Dàn nhạc, nhịp 7/8 | Câu huýt sáo bị lật ngược như soi gương |
| Thăm nuôi | Valse | Piano cũ, cello, tiếng thìa khuấy cốc trà |

Tới hồi kết, tiếng đồng hồ tắt. Câu huýt sáo lần đầu đi tới cùng: hai tiếng "cốc cốc" ngày trước giờ là hai nốt nhạc, hát đúng hai chữ "hôm nay", và nhạc cụ của cả bảy kỳ lần lượt bước ra hát chung.

### 8.5 Tiếng động (SFX)

Tiếng xé là tiếng giấy thật. Túm thêm mỗi tờ, tiếng "tạch" lại cao hơn một chút, nên tai đếm được số tờ trong tay. Lúc tính điểm, từng tiếng cộng leo theo đúng giọng của bản nhạc đang chơi. Bạn tù nào cũng có tiếng riêng khi góp phần, và cú bóc to có thêm tiếng cả xấp giấy ào lên rồi rơi lả tả.

## 9. Hướng dẫn người chơi

Phần hướng dẫn cũng chính là mở đầu câu chuyện, dài chưa tới nửa phút:

| Lúc nào | Game làm gì | Người chơi học được gì |
|---|---|---|
| Màn mở đầu | Tên game in trên một tờ lịch treo ở nhà hàng xóm, có con gà cai ngục rình ngoài cửa. Muốn chơi thì xé nó | Biết xé, và vừa phạm tội mà chưa hay |
| "Xé nhầm một tờ lịch nhà hàng xóm. Án: 3 ngày." | Phòng giam chỉ có một cuốn lịch. Xé ba tờ là hết án, cửa mở | Mỗi tờ là một ngày |
| "Khoan. Vừa rồi anh xé lịch à?" | Bị bắt lại vì tội xé lịch trong tù, tường có thêm hai cuốn | Luật thật của game, kể bằng một câu đùa |
| Vụ thật đầu tiên | Tường lịch luôn ghép được bộ ba chỉ bằng một tờ. Một dòng nhắc: "Kéo 1 tờ là thành thứ Năm" | Ghép bộ, bằng chính cú to đầu tiên của mình |
| Từ đó trở đi | Mỗi điều mới chỉ có một dòng nhắc, hiện đúng lúc cần và chỉ một lần | Bạn tù, đồ nghề, sức, ra toà |

## 10. Điều khiển và giao diện

| Thao tác | Cảm ứng | Chuột | Bàn phím |
|---|---|---|---|
| Xé một tờ | Chạm hoặc vuốt nhanh | Bấm, hoặc lăn một nấc | Phím số của cuốn lịch |
| Xé nhiều tờ | Kéo chậm xuống | Kéo chậm xuống | Bấm nhiều lần |
| Bóc cả tường | Kéo dây hoặc chạm biển BÓC | Như cảm ứng | Phím cách |
| Xem, đổi chỗ bạn tù | Chạm để xem, kéo để đổi chỗ | Như cảm ứng | |
| Lướt qua lúc tính điểm | Chạm | Bấm | Phím cách |
| Tạm nghỉ | Nút góc phải | Nút góc phải | Esc |

Mọi thứ cần để quyết định nằm trên một màn hình: án còn thiếu, tường lịch, số sức, bộ đang có và hàng bạn tù. Bộ đang có đổi ngay khi tay còn đang kéo. Tốc độ có ba nấc; có lựa chọn chữ to, giảm chớp, giảm chuyển động và thuận tay trái. Ván chơi tự lưu trong trình duyệt.

![Trên điện thoại: màn mở đầu, lúc đang chơi và ngày thăm nuôi.](img/dien-thoai.jpg)

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
|---|---|
| Một ván | 7 kỳ, 21 vụ |
| Nội dung | 46 bạn tù, 20 đồ nghề, 6 loại mực, 11 lịch lạ, 11 quan toà, 10 đặc ân |
| Chơi lại | 6 hồ sơ, 5 mức án, 37 thứ để mở, ván mỗi ngày, chơi mãi |
| Âm nhạc | 12 bản |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt máy tính và điện thoại |

### Câu chuyện và hai cái kết

Tờ lịch bị xé là của bác ngỗng, và mặt sau nó có một công thức nấu chè. Suốt ván, tờ đầu tiên người chơi xé trong một vụ có thể mang theo một mẩu thư của bác. Mười hai mẩu, rải từ ngày tới tỉ năm.

> *"Tôi chỉ nhớ tới đoạn 'bỏ đường vào và tuyệt đối không được'. Không được gì nhỉ?"*
>
> *"Thằng bé hỏi chú nhà bên đâu. Tôi bảo chú đi vắng mấy hôm. Nó ngồi đếm."*
>
> *"Nhớ ra đoạn cuối rồi: tuyệt đối không được ăn một mình. Cửa không khoá đâu."*

Thắng toà cuối, quan toà tuyên án vô cực. Trên tường chỉ còn đúng một tờ: **HÔM NAY**.

- **Xé nó** thì cửa sổ tắt. *"Bạn đã mãn hạn. Không còn ngày nào để đi đâu."*
- **Để yên**, không làm gì cả, thì cửa mở. *"Cửa có khoá bao giờ đâu. Tại thấy anh bận xé."* Rồi tiếng bác ngỗng: *"Sang ăn chè đi. Còn nóng đấy."*

Suốt hai mươi mốt vụ, game dạy người chơi rằng muốn đi tiếp thì phải xé. Thao tác cuối cùng cần học lại là dừng tay. Mong cho mau hết ngày cũng chính là xé đời mình, và điều đó không được nói ra ở đâu trong game cả.

![Để yên tờ Hôm Nay: bức tường phòng giam mở ra như một tờ giấy bị xé đôi, bên ngoài là khu phố của cả bảy kỳ.](img/ket.jpg)

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Án | Số phải bóc đủ trong một vụ |
| Vụ, kỳ | Một vụ là một màn chơi; ba vụ Sáng, Trưa, Tối thành một kỳ; bảy kỳ thành một ván |
| Sức | Số tờ được xé lẻ trong một vụ |
| Lượt bóc | Số lần được giật dây trong một vụ |
| Bộ | Các tờ cùng một thứ, hoặc các ngày liền nhau |
| Bạn tù | Nhân vật ở cùng phòng, góp phần vào mỗi cú bóc |
| Lệ | Luật riêng của quan toà trong vụ Tối |
| Mì gói | Tiền. Để dành thì nở |
| Thăm nuôi | Lúc mua sắm sau mỗi vụ |
| Tờ Hôm Nay | Ván chung cho mọi người trong một ngày; cũng là tờ lịch cuối cùng của câu chuyện |
