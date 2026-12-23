# Khoá Kéo

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/khoa-keo](https://tuannor.github.io/khoa-keo/)

![Sáu trong hai mươi bốn cái khoá: màn đêm, cái lều, cá mập, mèo hát, miệng cá sấu, trái táo.](img/khoa-1.jpg)

## 1. Tóm tắt

- **Là gì:** đồ chơi xúc giác có yếu tố khám phá. Hai mươi bốn cái khoá kéo, mỗi cái giấu hai chuyện, kéo kiểu nào thì ra chuyện nấy.
- **Người chơi làm gì:** nắm đầu khoá và kéo. Kéo theo phản xạ thì ra chuyện thứ nhất; nghe câu than của nhân vật bên trong, đổi cách kéo cho tử tế hoặc tinh ý hơn, cùng cái khoá ấy mở ra chuyện thứ hai.
- **Bài toán chính:** cả game chỉ có một động tác mà ai cũng đã làm hàng ngàn lần. Chiều sâu đến từ câu hỏi: cũng cái khoá đó, kéo kiểu khác thì sao?
- **Bản chơi thử:** 24 khoá và 1 khoá ẩn, 48 chuyện, sổ khoá; chạy trên trình duyệt máy tính và điện thoại. Tài liệu có kể trước những thứ nằm bên trong các khoá, gồm cả khoá cuối và khoá ẩn.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Đồ chơi xúc giác, khám phá |
| Góc nhìn | 2D, mỗi khoá một cảnh cắt giấy ba lớp |
| Nền tảng | Trình duyệt trên máy tính và điện thoại; chuột, ngón tay, con lăn hoặc bàn phím |
| Người chơi mục tiêu | Mọi lứa tuổi, kể cả người chưa từng chơi game |
| Thời lượng | Mỗi khoá vài giây tới vài chục giây. Đi hết lượt đầu trong một lần ngồi; tìm đủ 48 chuyện thì lâu hơn nhiều |
| Game tham chiếu | *Little Inferno*, *Unpacking* (cảm giác tay với đồ vật quen), các ứng dụng đồ chơi xúc giác trên điện thoại |

**Nguồn cảm hứng.** Một cái khoá đang đóng luôn gợi trí tò mò của trẻ con, và một cái khoá chạy trơn luôn cho cảm giác đã tay. Game giữ nguyên động tác quen thuộc đó và đặt vào mỗi khoá một câu chuyện nhỏ.

### Cảm giác của người chơi (Player Fantasy)

Không có nhân vật. **Bàn tay trên màn hình là tay bạn.** Cảm giác cần đạt là sự đã tay của một cái khoá chạy trơn, cộng với cái tò mò của trẻ con trước một thứ đang đóng.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Tay hiểu trước đầu** | Luật của mỗi khoá phải cảm được bằng lực kéo | Luật chỉ hiểu được nhờ đọc chữ thì làm lại; dòng gợi ý chỉ xác nhận |
| **Một động tác, nhiều ý nghĩa** | Không thêm thao tác mới | Kéo chậm, dừng tay, hé rồi đóng, gõ nhẹ đều phải là cách người ta vẫn đối xử với một cái khoá thật |
| **Câu đùa là manh mối** | Lời nói lúc khoá mở vừa buồn cười vừa chỉ ra cách kéo thứ hai | Câu thoại chỉ để cười mà không gợi gì thì viết lại |
| **Không phạt** | Làm sai thì khoá phản ứng, rồi kéo tiếp | Tính năng thêm điểm, đồng hồ hay thua thì bỏ |

**Game không có:** điểm số, đồng hồ, màn thua, bảng chọn chen giữa các khoá, thao tác nào khác ngoài kéo.

## 4. Vòng chơi chính

```
 Nhìn khoá ──► Nắm và kéo ──► Khoá vướng, đổi cách kéo ──► Khoá mở, nhân vật nói ──► Kéo kiểu khác hoặc Tiếp
     ▲                                                                                       │
     └────────────────── khoá kế tự mở ra; màn chuyển cũng là một cái khoá ◄─────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nhìn | Thấy một vật quen, một đường răng khoá, một dòng gợi ý ngắn | Tò mò |
| Nắm và kéo | Vài phân đầu tiên cho biết khoá này có nết gì | Đã tay |
| Vướng | Khoá kẹt, trơn, chạy trốn hoặc chống lại; tay phải đổi cách | Bất ngờ |
| Mở | Vật bung ra, lộ thứ bên trong và một hai câu thoại | Bật cười |
| Chọn | "Kéo kiểu khác" để thử lại ngay, hoặc "Tiếp" | Muốn biết chuyện thứ hai |

Không chọn gì thì khoá kế tự mở ra, nên người chơi đi hết bộ mà không gặp bảng chọn nào chen ngang.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Đầu khoá có sức nặng, bám đường răng | Tay hiểu trước đầu | Lực kéo truyền được tính nết của từng khoá |
| Tiếng răng khoá, rung nhẹ | Tay hiểu trước đầu | Nghe và cảm được mình kéo nhanh hay chậm |
| Hai chuyện trong một khoá | Một động tác, nhiều ý nghĩa | Lần đầu học cảm giác tay, lần hai học tính nết thứ bên trong |
| Câu than khi khoá mở | Câu đùa là manh mối | Vừa là phần thưởng vừa là gợi ý cho cách kéo thứ hai |
| Sổ khoá với ô dấu hỏi | Không phạt | Ô trống là chuyện chưa kể, không phải thất bại |
| Gợi ý theo bậc | Không phạt | Không bao giờ kẹt hẳn |
| Khoá ẩn Cái găng tay | Một động tác, nhiều ý nghĩa | Thưởng cho người tò mò bằng chính bàn tay kéo khoá |

## 6. Hệ thống

### 6.1 Hai chuyện trong một cái khoá

Kéo theo phản xạ thì ra chuyện thứ nhất, thường là một người bị làm phiền. Họ than một câu. Nghe kỹ câu đó, đổi cách kéo, cùng cái khoá ấy mở ra chuyện khác.

![Hàng trên là chuyện thứ nhất, hàng dưới là chuyện thứ hai của cùng cái khoá.](img/khoa-2.jpg)

Trái chuối là ví dụ mẫu:

1. Người chơi kéo một mạch. Trong vỏ chuối có người la lên: "Người ta đang thay đồ!"
2. Người chơi thử lại: hé một chút, thấy có người thì kéo lại, chờ rồi mới mở.
3. Lần này người trong vỏ đã mặc vest xong: "Rồi, mời vô."

Hai lớp dùng chung một động tác nên không ai phải đọc thêm luật, còn người thích đào sâu thì có hai mươi bốn câu đố nhỏ để giải.

### 6.2 Các cách kéo thứ hai

| Kiểu kéo | Các khoá dùng tới |
|---|---|
| **Dừng tay đúng chỗ** và chờ | Cái lều, Áo phao, Con sông, Gọt trái táo, Khoá sau lưng |
| **Hé ra rồi đóng lại** | Trái chuối, Vali ngày về quê, Cái hộp trên nóc tủ, Khoá thời gian |
| **Kéo thật êm, thật chậm** | Màn đêm, Cá mập, Mèo hát đêm |
| **Kéo thật nhanh** | Cúp điện, Viên kem chiên |
| **Lực vừa đủ** | Sân băng |
| **Buông tay ra** | Áo mưa giữa đường |
| **Cố tình làm sai** | Miệng cá sấu, Con sên đi trước |
| **Lặp lại nhiều lần** | Cái quần sau Tết, Nhà vệ sinh công viên |
| **Chia đều các túi** | Ba lô nhiều túi |
| **Đụng vào thứ vừa mở ra** | Trong khoá có khoá, Chòm sao ngủ gật, Trái Đất |

Khi người chơi làm đúng kiểu kéo thứ hai giữa chừng, đầu khoá loé sáng kèm một tiếng chuông nhỏ. Với những khoá phải chờ, một vòng tròn đầy dần quanh đầu khoá để người chơi biết mình đang đợi đúng chỗ, không phải game bị đứng.

### 6.3 Cái khoá có sức nặng

Đầu khoá không dính cứng vào con trỏ mà bị con trỏ kéo đi, có sức nặng và độ trễ rất nhỏ.

| Yếu tố | Cách làm | Người chơi cảm thấy |
|---|---|---|
| Bám đường răng | Đầu khoá trượt theo điểm gần tay nhất trên đường cong | Kéo lệch một chút vẫn chạy, không cần rê chính xác |
| Sức nặng | Tốc độ đầu khoá đuổi theo tay một cách mềm dần | Khoá có khối lượng, không giật cục |
| Độ mịn | Đường tay được tính 240 lần mỗi giây, dày hơn số khung hình | Vẽ tay nhanh thì khoá vẫn đi đúng đường tay vừa vẽ |
| Tiếng răng | Mỗi chiếc răng qua đầu khoá là một tiếng "tách", cao dần theo tốc độ | Nghe được mình đang kéo nhanh hay chậm |
| Hồi đáp | Bàn tay khép lại khi nắm; điện thoại rung nhẹ theo răng | Biết chắc mình đang giữ khoá |

### 6.4 Sổ khoá

![Sổ khoá: mỗi khoá hai ô, ô trống là một chuyện chưa kể.](img/khoa-3.jpg)

Sổ khoá mở được bất cứ lúc nào và tự mở ra sau khoá cuối. Mỗi khoá có hai ô ảnh. Ô trống không ghi "thất bại" mà là một dấu hỏi, nên nhìn vào sổ người chơi thấy còn gì để tò mò. Bấm vào khoá nào trong sổ là vào thẳng khoá đó, chơi xong thì quay về sổ. Sổ được lưu trên máy người chơi.

Gợi ý đi theo từng bậc, để người chơi luôn có chuyện làm tiếp:

1. Câu thoại lúc khoá mở ra, dành cho người thích tự đoán.
2. Dòng gợi ý trong sổ, chỉ hiện sau khi đã thấy chuyện thứ nhất.
3. Thước đo trên màn hình ở những khoá cần kéo êm hoặc kéo chậm, chỉ hiện từ lần chơi thứ hai.

### 6.5 Hai cái kết

**Khoá thứ hai mươi bốn, Trái Đất.** Trái Đất mở ra, bên trong là nhân đậu xanh. Đúng lúc đó, một đường khoá khác chạy ngang bầu trời, mở từ phía bên kia. Một con mắt khổng lồ nhìn vào: "Ủa? Trong này có người." Suốt hai mươi ba khoá, người chơi là kẻ tò mò mở đồ của người khác ra xem; khoá cuối đặt họ vào đúng vị trí của những nhân vật bị nhìn thấy. Con mắt chọn làm điều lịch sự nhất: "Thôi, kéo lại. Để nó chơi." Còn ai đã học được rằng khoá nào cũng có cách kéo thứ hai thì sẽ chụp lấy cái khoá trên trời mà kéo ngược lại. Người khổng lồ bỏ cuộc: "Ủa, khoá này kẹt hả ta?"

**Khoá thứ hai mươi lăm, Cái găng tay.** Khoá ẩn mở khi tìm được mười hai chuyện thứ hai, tức một nửa. Nó nằm ngay trên bàn tay vẫn kéo khoá từ đầu game. Bên trong là một con mèo đang ngồi lái: "Nãy giờ tui kéo đó." Mèo xin đổi ca, và từ đó con trỏ của người chơi là một cái chân mèo. Mốc một nửa là chủ ý: phần thưởng lớn nhất dành cho người tò mò, không chỉ cho người quyết tìm cho đủ.

## 7. Tiến trình và độ khó

Các khoá chia thành năm nhóm cảm giác. Thứ tự trong game không theo nhóm: hai khoá liền nhau luôn đòi một kiểu kéo khác.

### Chuyện xảy ra theo tay

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **1. Trái chuối.** Kéo trơn, làm quen | Có người đang thay đồ | Hé rồi đóng lại cho lịch sự: người ta mặc vest ra mời vô |
| **9. Trong khoá có khoá.** Bảy lớp lồng nhau | Con kiến: "Nhìn gì mà nhìn?" | Kiến cũng có khoá trên bụng. Bấm vào: bên trong là con voi lúc đầu |
| **11. Mèo hát đêm.** Kéo tới đâu mèo hát tới đó | Hàng xóm ném dép | Kéo chậm như hát ru: hàng xóm ném cá |
| **12. Khoá thời gian.** Kéo tới lui, năm tháng chạy theo | Sáu mươi năm sau trái táo mới rớt trúng đầu | Đợi táo chín rồi tua ngược: ông hiểu ra từ hồi còn trẻ |
| **14. Ba lô nhiều túi.** Năm khoá ngắn | Chìa khoá luôn ở túi cuối cùng | Mở dở cả năm túi, túi nào cũng là cuối: "Ăn gian…" |
| **19. Chòm sao ngủ gật.** Qua mỗi ngôi sao là một nốt nhạc | Một con mèo làm bằng sao, còn ngủ | Đưa tay vuốt: nó gừ gừ |

### Khoá chống lại bạn

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **2. Màn đêm.** Buông tay là đêm tự kéo lại | Ba giờ sáng mà mặt trời mọc, cả phố la | Kéo chậm: bình minh từ từ, cả phố chào nhau |
| **4. Áo phao.** Khoá cắn vải, phải lùi lại mới nhả | Kín quá, chim cánh cụt hết thấy đường | Dừng ở cổ: "Vừa y!" |
| **7. Nhà vệ sinh công viên.** Có người ghì bên trong | Con ma đang đọc báo | Gõ cửa ba cái: "Ra liền, ra liền!" |
| **8. Con sông.** Đóng dòng sông lại, đồ văng ra | Cá sấu: "Ủa? Sông đâu?" | Chừa lại một khúc: vịt vẫn qua, cá sấu còn cái hồ |
| **13. Vali ngày về quê.** Hai đầu khoá, buông là bung | Quên bỏ bàn chải | Để vali bung lại: bàn chải vô kịp, nhưng rớt vé xe |
| **22. Cái hộp trên nóc tủ.** Rỉ sét, phải lắc | Hộp bánh mà toàn kim chỉ | Đóng lại, mở lần nữa: bánh thiệt |

### Canh đúng lúc

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **5. Cái quần sau Tết.** Hít vào thì kéo, thở ra thì nới | Cái nút văng vỡ bình bông | Kéo lên kéo xuống ba lượt như tập thể dục: quần rộng rinh |
| **15. Miệng cá sấu.** Nó sắp táp thì buông tay | Con chim nha sĩ đang làm việc | Để nó táp trúng ba lần: rớt luôn cái răng sâu |
| **17. Áo mưa giữa đường.** Thuận gió mới kéo được | Mặc xong thì trời nắng | Buông tay chờ: mưa tạnh, khỏi mặc |
| **18. Con sên đi trước.** Không được đụng | Sên về nhất | Đụng nhẹ vài lần: sên leo lên khoá đi ké, cả hai cùng về nhất |

### Kéo vừa đủ

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **3. Cái lều.** Kéo êm kẻo gấu thức | Gấu con đang đánh răng | Dừng tay chờ: đánh răng xong, bé mời kẹo nướng |
| **10. Sân băng.** Hất mạnh rồi buông | Cánh cụt trượt trúng đích | Hất vừa lực, dừng ngay chỗ bóng cá: ngồi câu |
| **16. Viên kem chiên.** Kéo nhanh thì nóng | "Đóng cửa! Lạnh!" | Mở lúc vỏ đang nóng: kem tan, mà uống cũng ngon |
| **21. Khoá sau lưng.** Nhích từng đoạn ngắn | Ba mươi năm cô ma mới có người kéo giùm | Dừng lại chờ: cô tự với tay kéo hết |

### Theo đường khó

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **6. Cá mập.** Tay phải chạy theo con cá | Ba con mèo mặc đồ cá mập đi câu | Kéo êm: câu được một chiếc dép |
| **20. Gọt trái táo.** Đường xoắn ốc dài | Con sâu bị lột mất nhà | Chừa lại một khúc: thành cái cửa sổ |
| **23. Cúp điện.** Chỉ thấy một vòng sáng | Tiệc sinh nhật bất ngờ | Tới sớm quá, chưa ai chuẩn bị xong |
| **24. Trái Đất.** Kéo trọn một vòng | Mục 6.5 | Mục 6.5 |

Vài chi tiết nối các khoá với nhau: chiếc dép hàng xóm ném lũ mèo là chiếc dép cá mập câu được, và khách dự tiệc trong khoá Cúp điện là những nhân vật đã gặp ở các khoá trước.

### Kiểm chứng độ khó

Mỗi khoá được một chương trình tự kéo thử bằng nhiều kiểu:

| Câu hỏi | Kết quả |
|---|---|
| Hai chuyện có tách bạch không? | Cả 24 khoá đều mở được theo hai cách. Kéo theo đúng luật thì 23 khoá ra chuyện thứ nhất; riêng Cúp điện, kéo vội ra chuyện "tới sớm quá", đúng như ý đồ |
| Có khoá nào kéo bừa mà không qua được không? | Ba khoá: Áo phao, Gọt trái táo, Cái hộp trên nóc tủ. Đây là những khoá bắt tay phải đổi kiểu, và không khoá nào nằm liền nhau trong bộ |
| Mọi cách điều khiển có dùng được không? | Con lăn và bàn phím đều mở được cả 24 khoá. Cảm ứng được thử với màn hình điện thoại dọc và ngang |

Tỉ lệ này là chủ ý. Khoá Kéo là đồ chơi trước khi là câu đố: lượt đầu được làm để ai cũng đi hết được, còn chiều sâu nằm ở lượt thứ hai, dành cho người muốn nán lại.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Phong cách rạp cắt giấy: hình khối gọn, có viền sáng và bóng đổ như những lớp giấy chồng lên nhau, nhìn một giây là biết vật gì.
- Mỗi khoá có bối cảnh riêng gồm ba lớp xa, giữa, gần; lớp nền trôi nhẹ theo con trỏ để tạo chiều sâu. Màu nền đổi hẳn giữa hai khoá liền nhau, nên mỗi lần chuyển là một không khí mới.
- Riêng cái khoá luôn được vẽ kỹ như đồ thật: răng kim loại có ánh sáng, vải có đường chỉ may, thẻ kéo màu đỏ. Vật gì cũng có thể là giấy, nhưng cái khoá phải là khoá. Màu đỏ của thẻ kéo giữ nguyên trong cả bộ, để cảnh nào mắt cũng tìm ra chỗ cần nắm.

### 8.2 Âm thanh

- Âm thanh xoay quanh tiếng răng khoá. Mọi tiếng khác (gấu ngáy, gió giật, mèo hát) vừa là hiệu ứng vừa là tín hiệu để canh tay.
- Khi khoá mở hết, hình đứng lại một khoảnh khắc rất ngắn rồi mới bung ra, để cú mở có trọng lượng.
- Nhân vật nói bằng tiếng lắp bắp vui tai, còn nghĩa nằm ở bong bóng thoại.

### 8.3 Độ mượt

Đồ chơi xúc giác mất hết ý nghĩa nếu hình trễ hơn tay, nên độ mượt là một phần của thiết kế:

- Phần đứng yên (bối cảnh, thân vật, đầu khoá, bàn tay) được vẽ sẵn thành tấm rồi dán lại mỗi khung hình; máy chỉ tính lại phần thật sự động.
- Cảnh kế được chuẩn bị trong lúc nhân vật đang nói, để màn chuyển không khựng.
- Ba mức hình ảnh tự điều chỉnh: máy chậm thì bớt bóng đổ và hạt bụi trước, không bao giờ bớt độ nhạy của tay.
- Cả game là một trang web duy nhất, không tải hình hay tiếng từ ngoài.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Khoá đầu tiên | Trơn hoàn toàn và mở ra một chuyện cười, để hứa trước rằng cứ kéo là có thưởng |
| Người chơi chưa động tay | Một đốm sáng chạy dọc đường răng, chỉ hướng kéo mà không cần chữ |
| Mỗi khoá | Một dòng gợi ý viết như lời nhắc của người đứng cạnh: "Kẹt thì lùi lại một chút." |
| Ngay từ khoá đầu | Nút "Kéo kiểu khác" hiện ra; người chơi biết có chuyện thứ hai từ phút đầu, lúc câu đùa còn mới |
| Mọi lúc | Hai chấm nhỏ ở góc màn hình cho biết khoá này đã thấy mấy chuyện |
| Từ đầu game | Khoá nào cũng chọn được từ danh sách, trừ khoá ẩn |

## 10. Điều khiển và giao diện

Game một động tác thì động tác đó phải dễ tới mức không cần để ý.

| Thao tác | Chuột, cảm ứng | Bàn phím, con lăn |
|---|---|---|
| Nắm khoá | Bấm giữ chỗ nào trên màn hình cũng cầm được khoá; trên điện thoại, ngón tay không che mất thứ đang kéo | – |
| Kéo không cần giữ nút | Bấm nhẹ vào đầu khoá rồi rê chuột; bấm lần nữa để buông | – |
| Kéo | Rê chuột hoặc kéo ngón tay | Lăn con lăn, bàn di; hoặc mũi tên, phím cách. Khoá nào cần kéo êm thì con lăn tự chậm lại |
| Toàn màn hình | Nút trên thanh trên; điện thoại tự xoay ngang nếu máy cho phép | – |

Thanh nút gọn trên một hàng ở trên cùng: sổ khoá, toàn màn hình, tiếng.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Khoá | 24 khoá và 1 khoá ẩn |
| Chuyện | 48, hai chuyện mỗi khoá |
| Kiểu kéo thứ hai | 10 kiểu |
| Lưu tiến độ | Sổ khoá lưu trên máy người chơi |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Chuyện thứ nhất | Thứ mở ra khi kéo theo phản xạ |
| Chuyện thứ hai | Thứ mở ra khi đổi cách kéo theo gợi ý trong câu thoại |
| Kiểu kéo thứ hai | Cách kéo khác đi: dừng tay, hé rồi đóng, kéo chậm, buông tay… |
| Đầu khoá | Thẻ kéo màu đỏ người chơi nắm |
| Sổ khoá | Nơi lưu hai ô ảnh của mỗi khoá, ô trống là dấu hỏi |
| Khoá ẩn | Cái găng tay, mở khi tìm được 12 chuyện thứ hai |
