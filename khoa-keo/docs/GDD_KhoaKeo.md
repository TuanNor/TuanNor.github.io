# Khoá Kéo
### Game Design Document · Bản portfolio · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/khoa-keo](https://tuannor.github.io/khoa-keo/). Tài liệu có kể trước những thứ nằm bên trong các khoá, gồm cả khoá cuối và khoá ẩn.

![Sáu trong hai mươi bốn cái khoá: màn đêm, cái lều, cá mập, mèo hát, miệng cá sấu, trái táo](img/khoa-1.jpg)

## 1. Game này là gì

| | |
|---|---|
| **Một câu** | Hai mươi bốn cái khoá kéo, mỗi cái giấu hai chuyện, kéo kiểu nào thì ra chuyện nấy |
| **Thể loại** | Đồ chơi xúc giác có yếu tố khám phá |
| **Nền tảng** | Trình duyệt trên máy tính và điện thoại; chuột, ngón tay, con lăn hoặc bàn phím |
| **Thời lượng** | Mỗi khoá vài giây tới vài chục giây. Đi hết lượt đầu trong một lần ngồi, tìm đủ 48 chuyện thì lâu hơn nhiều |
| **Người chơi** | Mọi lứa tuổi, kể cả người chưa từng chơi game |

**Vai của người chơi.** Không có nhân vật. Bàn tay trên màn hình là tay bạn. Cảm giác cần đạt là sự đã tay của một cái khoá chạy trơn, cộng với cái tò mò của trẻ con trước một thứ đang đóng.

**Điểm lạ.** Cả game chỉ có một động tác mà ai cũng đã làm hàng ngàn lần. Chiều sâu không đến từ việc thêm nút bấm, mà từ câu hỏi: *cũng cái khoá đó, kéo kiểu khác thì sao?*

## 2. Trụ cột thiết kế

| Trụ cột | Dùng để quyết định điều gì |
|---|---|
| **Tay hiểu trước đầu** | Luật của mỗi khoá phải cảm được bằng lực kéo. Dòng chữ gợi ý chỉ xác nhận lại |
| **Một động tác, nhiều ý nghĩa** | Không thêm thao tác mới. Kéo chậm, dừng tay, hé rồi đóng, gõ nhẹ đều là cách người ta vẫn đối xử với một cái khoá thật |
| **Câu đùa là manh mối** | Lời nói lúc khoá mở phải vừa buồn cười vừa chỉ ra cách kéo thứ hai |
| **Không phạt** | Không điểm, không đồng hồ, không thua. Làm sai thì khoá phản ứng, rồi kéo tiếp |

## 3. Hai chuyện trong một cái khoá

Kéo theo phản xạ thì ra chuyện thứ nhất, thường là một người bị làm phiền. Họ than một câu. Nghe kỹ câu đó, đổi cách kéo cho tử tế hoặc tinh ý hơn, cùng cái khoá ấy mở ra một chuyện khác.

![Hàng trên là chuyện thứ nhất, hàng dưới là chuyện thứ hai của cùng cái khoá](img/khoa-2.jpg)

Trái chuối là ví dụ mẫu:

1. Người chơi kéo một mạch. Trong vỏ chuối có người la lên: "Người ta đang thay đồ!"
2. Người chơi thử lại: hé một chút, thấy có người thì kéo lại, chờ rồi mới mở.
3. Lần này người trong vỏ đã mặc vest xong: "Rồi, mời vô."

**Vì sao thiết kế như vậy.** Lần đầu, người chơi học *cảm giác tay* của khoá. Lần hai, họ học *tính nết* của thứ bên trong. Hai lớp dùng chung một động tác nên không ai phải đọc thêm luật, còn người thích đào sâu thì có hai mươi bốn câu đố nhỏ để giải.

### Các cách kéo thứ hai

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

Mỗi khi người chơi làm đúng kiểu kéo thứ hai giữa chừng, đầu khoá loé sáng kèm một tiếng chuông nhỏ. Với những khoá phải chờ, một vòng tròn đầy dần quanh đầu khoá để người chơi biết là mình đang đợi đúng chỗ, chứ không phải game bị đứng.

## 4. Nhịp của một khoá

1. **Nhìn.** Một vật quen, một đường răng khoá, một dòng gợi ý ngắn.
2. **Nắm và kéo.** Vài phân đầu tiên cho biết khoá này có nết gì.
3. **Vướng.** Khoá kẹt, trơn, chạy trốn hoặc chống lại. Tay phải đổi cách kéo.
4. **Mở.** Vật bung ra, lộ thứ bên trong và một hai câu thoại.
5. **Chọn.** "Kéo kiểu khác" để thử lại ngay cái khoá đó, hoặc "Tiếp" để đi tiếp. Không chọn gì thì khoá kế tự mở ra.

Màn chuyển cũng là một cái khoá kéo, nên người chơi đi hết bộ mà không gặp bảng chọn nào chen ngang.

## 5. Thao tác

Game một động tác thì động tác đó phải dễ tới mức không cần để ý.

| Cách chơi | Hoạt động thế nào |
|---|---|
| **Nắm ở đâu cũng được** | Bấm giữ chỗ nào trên màn hình cũng cầm được khoá. Trên điện thoại, ngón tay không che mất thứ đang kéo |
| **Bấm một lần là dính** | Bấm nhẹ vào đầu khoá rồi rê chuột, không phải giữ nút. Bấm lần nữa để buông |
| **Con lăn, bàn di** | Lăn để kéo. Khoá nào cần kéo êm thì con lăn tự chậm lại |
| **Bàn phím** | Mũi tên hoặc phím cách |
| **Toàn màn hình** | Một nút trên thanh trên; điện thoại tự xoay ngang nếu máy cho phép |

### Cái khoá có sức nặng

Đầu khoá không dính cứng vào con trỏ mà bị con trỏ **kéo đi**, có sức nặng và độ trễ rất nhỏ.

| Yếu tố | Cách làm | Người chơi cảm thấy |
|---|---|---|
| **Bám đường răng** | Đầu khoá trượt theo điểm gần tay nhất trên đường cong | Kéo lệch một chút vẫn chạy, không cần rê chính xác |
| **Sức nặng** | Tốc độ đầu khoá đuổi theo tay một cách mềm dần | Khoá có khối lượng, không giật cục |
| **Độ mịn** | Đường tay được tính 240 lần mỗi giây, dày hơn số khung hình | Vẽ tay nhanh thì khoá vẫn đi đúng đường tay vừa vẽ |
| **Tiếng răng** | Mỗi chiếc răng qua đầu khoá là một tiếng "tách", cao dần theo tốc độ | Nghe được mình đang kéo nhanh hay chậm |
| **Hồi đáp** | Bàn tay khép lại khi nắm; điện thoại rung nhẹ theo răng | Biết chắc mình đang giữ khoá |

## 6. Hai mươi bốn cái khoá

Các khoá chia thành năm nhóm cảm giác. Thứ tự trong game không theo nhóm: hai khoá liền nhau luôn đòi một kiểu kéo khác.

### Chuyện xảy ra theo tay

| Khoá và cảm giác tay | Chuyện thứ nhất | Chuyện thứ hai |
|---|---|---|
| **1. Trái chuối.** Kéo trơn, làm quen | Có người đang thay đồ | Hé rồi đóng lại cho lịch sự: người ta mặc vest ra mời vô |
| **9. Trong khoá có khoá.** Bảy lớp lồng nhau, tay đưa qua đưa lại không ngừng | Con kiến: "Nhìn gì mà nhìn?" | Kiến cũng có khoá trên bụng. Bấm vào: bên trong là con voi lúc đầu |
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
| **24. Trái Đất.** Kéo trọn một vòng | Xem mục 8 | Xem mục 8 |

Vài chi tiết nối các khoá lại với nhau: chiếc dép hàng xóm ném lũ mèo là chiếc dép cá mập câu được, và khách dự tiệc trong khoá Cúp điện là những nhân vật đã gặp ở các khoá trước.

## 7. Sổ khoá

![Sổ khoá: mỗi khoá hai ô, ô trống là một chuyện chưa kể](img/khoa-3.jpg)

Sổ khoá mở được bất cứ lúc nào và tự mở ra sau khoá cuối. Mỗi khoá có hai ô ảnh. Ô trống không ghi "thất bại" mà là một dấu hỏi, nên nhìn vào sổ người chơi thấy *còn gì để tò mò*.

**Gợi ý đi theo từng bậc.** Người chơi luôn có chuyện để làm tiếp, và không bao giờ kẹt hẳn:

1. Câu thoại lúc khoá mở ra, dành cho người thích tự đoán.
2. Dòng gợi ý trong sổ, chỉ hiện sau khi đã thấy chuyện thứ nhất.
3. Thước đo trên màn hình ở những khoá cần kéo êm hoặc kéo chậm, cũng chỉ hiện từ lần chơi thứ hai.

Sổ được lưu trên máy người chơi. Bấm vào khoá nào trong sổ là vào thẳng khoá đó, chơi xong thì quay về sổ.

## 8. Hai cái kết

**Khoá thứ hai mươi bốn, Trái Đất.** Trái Đất mở ra, bên trong là nhân đậu xanh. Đúng lúc đó, một đường khoá khác chạy ngang bầu trời, mở từ phía bên kia. Một con mắt khổng lồ nhìn vào: "Ủa? Trong này có người."

Suốt hai mươi ba khoá, người chơi là kẻ tò mò mở đồ của người khác ra xem. Khoá cuối đặt họ vào đúng vị trí của những nhân vật bị nhìn thấy. Con mắt chọn làm điều lịch sự nhất: "Thôi, kéo lại. Để nó chơi." Còn ai đã học được rằng khoá nào cũng có cách kéo thứ hai thì sẽ chụp lấy cái khoá trên trời mà kéo ngược lại. Người khổng lồ bỏ cuộc: "Ủa, khoá này kẹt hả ta?"

**Khoá thứ hai mươi lăm, Cái găng tay.** Khoá ẩn này mở khi tìm được mười hai chuyện thứ hai, tức một nửa. Nó nằm ngay trên bàn tay vẫn kéo khoá từ đầu game. Bên trong là một con mèo đang ngồi lái: "Nãy giờ tui kéo đó." Mèo xin đổi ca, và từ đó con trỏ của người chơi là một cái chân mèo.

Mốc một nửa là chủ ý: phần thưởng lớn nhất dành cho người tò mò, không chỉ cho người quyết tìm cho đủ.

## 9. Người chơi học bằng cách nào

- **Khoá đầu tiên trơn hoàn toàn** và mở ra một chuyện cười, để hứa trước rằng cứ kéo là có thưởng.
- **Một đốm sáng chạy dọc đường răng** khi người chơi chưa động tay, chỉ hướng kéo mà không cần chữ.
- **Mỗi khoá có một dòng gợi ý**, viết như lời nhắc của người đứng cạnh: "Kẹt thì lùi lại một chút."
- **Nút "Kéo kiểu khác"** hiện ngay ở khoá đầu tiên. Người chơi biết có chuyện thứ hai từ phút đầu, lúc câu đùa còn mới trong đầu.
- **Hai chấm nhỏ ở góc màn hình** cho biết khoá này đã thấy mấy chuyện.
- **Khoá nào cũng chọn được từ danh sách** ngay từ đầu, trừ khoá ẩn.

## 10. Hình ảnh và âm thanh

**Hình ảnh.** Phong cách rạp cắt giấy: hình khối gọn, có viền sáng và bóng đổ như những lớp giấy chồng lên nhau, nhìn một giây là biết vật gì. Mỗi khoá có bối cảnh riêng gồm ba lớp xa, giữa, gần; lớp nền trôi nhẹ theo con trỏ để tạo chiều sâu. Màu nền đổi hẳn giữa hai khoá liền nhau, nên mỗi lần chuyển là một không khí mới.

Riêng cái khoá luôn được vẽ kỹ như đồ thật: răng kim loại có ánh sáng, vải có đường chỉ may, thẻ kéo màu đỏ. Vật gì cũng có thể là giấy, nhưng cái khoá phải là khoá. Màu đỏ của thẻ kéo được giữ nguyên trong cả bộ, để dù cảnh nào mắt cũng tìm ra chỗ cần nắm.

**Âm thanh** xoay quanh tiếng răng khoá. Mọi tiếng khác (gấu ngáy, gió giật, mèo hát) vừa là hiệu ứng vừa là tín hiệu để canh tay. Khi khoá mở hết, hình đứng lại một khoảnh khắc rất ngắn rồi mới bung ra, để cú mở có trọng lượng. Nhân vật nói bằng tiếng lắp bắp vui tai, còn nghĩa nằm ở bong bóng thoại.

## 11. Chạy nhẹ trên máy yếu

Đồ chơi xúc giác mất hết ý nghĩa nếu hình trễ hơn tay, nên độ mượt được coi là một phần của thiết kế.

- **Phần đứng yên chỉ vẽ một lần.** Bối cảnh, thân vật, đầu khoá và bàn tay được vẽ sẵn thành tấm rồi dán lại mỗi khung hình. Máy chỉ tính lại phần thật sự động.
- **Cảnh kế được chuẩn bị trong lúc nhân vật đang nói**, để màn chuyển không khựng.
- **Ba mức hình ảnh tự điều chỉnh.** Máy chậm thì game bớt bóng đổ và hạt bụi trước, không bao giờ bớt độ nhạy của tay.
- **Cả game là một trang web duy nhất**, không tải hình hay tiếng từ ngoài.

## 12. Kiểm chứng thiết kế

Mỗi khoá được một chương trình tự kéo thử bằng nhiều kiểu, để trả lời ba câu hỏi.

| Câu hỏi | Kết quả |
|---|---|
| Hai chuyện có tách bạch không? | Cả 24 khoá đều mở được theo hai cách. Kéo theo đúng luật thì 23 khoá ra chuyện thứ nhất; riêng Cúp điện, kéo vội ra chuyện "tới sớm quá", đúng như ý đồ |
| Có khoá nào kéo bừa mà không qua được không? | Ba khoá: Áo phao, Gọt trái táo, Cái hộp trên nóc tủ. Đây là những khoá bắt tay phải đổi kiểu, không khoá nào nằm liền nhau trong bộ |
| Mọi cách điều khiển có dùng được không? | Con lăn và bàn phím đều mở được cả 24 khoá. Cảm ứng được thử với màn hình điện thoại dọc và ngang |

Tỉ lệ này là chủ ý. Khoá Kéo là đồ chơi trước khi là câu đố: lượt đầu được làm để ai cũng đi hết được, còn chiều sâu nằm ở lượt thứ hai, dành cho người muốn nán lại.
