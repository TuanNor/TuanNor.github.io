# Khoá Kéo
### Game Design Document · Bản portfolio · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/khoa-keo](https://tuannor.github.io/khoa-keo/). Tài liệu có kể trước những thứ nằm bên trong các khoá, gồm cả khoá cuối.

![Sáu trong hai mươi bốn cái khoá: màn đêm, cái lều, cá mập, mèo hát, miệng cá sấu, trái táo](img/khoa-1.jpg)

## 1. Game này là gì

| | |
|---|---|
| **Một câu** | Hai mươi bốn cái khoá kéo, mỗi cái một cảm giác tay, mở ra mới biết bên trong có gì |
| **Thể loại** | Đồ chơi xúc giác |
| **Nền tảng** | Trình duyệt, chơi bằng chuột hoặc ngón tay |
| **Thời lượng** | Mỗi khoá vài giây tới vài chục giây, cả bộ trong một lần ngồi |
| **Người chơi** | Mọi lứa tuổi, kể cả người chưa từng chơi game |

**Vai của người chơi.** Không có nhân vật. Bàn tay trên màn hình là tay bạn. Cảm giác cần đạt là sự đã tay của một cái khoá chạy trơn, cộng với cái tò mò của trẻ con trước một thứ đang đóng.

**Điểm lạ.** Cả game chỉ có một động tác mà ai cũng đã làm hàng ngàn lần. Nội dung không nằm ở động tác, mà ở việc động tác quen ấy bỗng phản ứng khác đi.

## 2. Trụ cột thiết kế

| Trụ cột | Dùng để quyết định điều gì |
|---|---|
| **Tay hiểu trước đầu** | Luật của mỗi khoá phải cảm được bằng lực kéo. Dòng chữ gợi ý chỉ xác nhận lại |
| **Một khoá, một cảm giác** | Khoá nào kéo giống khoá trước thì không có chỗ trong bộ, dù hình có đẹp |
| **Mở ra phải bất ngờ** | Thứ bên trong không được đoán ra từ vỏ ngoài, nhưng nhìn rồi thì thấy hợp lý một cách buồn cười |
| **Không phạt** | Không điểm, không đồng hồ, không thua. Làm sai thì khoá phản ứng, rồi kéo tiếp |

## 3. Nhịp của một khoá

1. **Nhìn.** Một vật quen, một đường răng khoá, một dòng gợi ý ngắn.
2. **Nắm và kéo.** Vài phân đầu tiên cho biết khoá này có nết gì.
3. **Vướng.** Khoá kẹt, trơn, chạy trốn hoặc chống lại. Tay phải đổi cách kéo.
4. **Mở.** Khoá chạy hết đường, vật bung ra, lộ thứ bên trong.
5. **Câu chốt.** Một hai câu thoại, rồi khoá kế tiếp mở ra từ chính màn hình.

Màn chuyển cũng là một cái khoá kéo, nên người chơi đi hết bộ mà không gặp bảng chọn nào chen ngang.

## 4. Cảm giác tay

Đây là phần được chăm nhất của game. Đầu khoá không dính cứng vào con trỏ mà bị con trỏ **kéo đi**, có sức nặng và độ trễ rất nhỏ.

| Yếu tố | Cách làm | Người chơi cảm thấy |
|---|---|---|
| **Bám đường răng** | Đầu khoá trượt theo điểm gần tay nhất trên đường cong | Kéo lệch một chút vẫn chạy, không cần rê chính xác |
| **Sức nặng** | Tốc độ đầu khoá đuổi theo tay một cách mềm dần | Khoá có khối lượng, không giật cục |
| **Độ mịn** | Đường tay được tính 240 lần mỗi giây, dày hơn số khung hình | Vẽ tay nhanh thì khoá vẫn đi đúng đường tay vừa vẽ |
| **Tiếng răng** | Mỗi chiếc răng qua đầu khoá là một tiếng "tách", cao dần theo tốc độ | Nghe được mình đang kéo nhanh hay chậm |
| **Điểm nắm rộng** | Vùng nắm lớn hơn hình vẽ, và rộng thêm khi dùng ngón tay | Không bao giờ bấm hụt |
| **Hồi đáp** | Bàn tay găng khép lại khi nắm; điện thoại rung nhẹ theo răng | Biết chắc mình đang giữ khoá |

## 5. Hai mươi bốn cái khoá

Các khoá chia thành năm nhóm cảm giác. Thứ tự trong game không theo nhóm: hai khoá liền nhau luôn đòi một kiểu kéo khác.

### Kéo và chuyện xảy ra theo tay

| Khoá | Cảm giác tay | Bên trong |
|---|---|---|
| 1. Trái chuối | Kéo trơn, làm quen | Có người đang thay đồ |
| 9. Trong khoá có khoá | Bảy lớp lồng nhau, mở lớp này ra lớp khác | Một con kiến: "Hết rồi. Nhìn gì mà nhìn?" |
| 11. Mèo hát đêm | Kéo tới đâu mèo hát tới đó, kéo lùi thì hát lùi | Có người ném dép |
| 12. Khoá thời gian | Kéo tới kéo lui, thời gian chạy theo | Sáu mươi năm trôi qua dưới gốc cây |
| 14. Ba lô nhiều túi | Năm khoá ngắn, mở theo thứ tự nào cũng được | Chìa khoá luôn ở túi cuối cùng |
| 19. Chòm sao ngủ gật | Qua mỗi ngôi sao là một nốt nhạc | Một con mèo làm bằng sao |

### Khoá chống lại bạn

| Khoá | Cảm giác tay | Bên trong |
|---|---|---|
| 2. Màn đêm | Buông tay là đêm tự kéo lại | Mặt trời đội mũ ngủ, cả phố bị đánh thức |
| 4. Áo phao | Khoá cắn vải, phải lùi lại mới nhả | Kéo kín quá, chim cánh cụt mất luôn tầm nhìn |
| 7. Nhà vệ sinh công viên | Có người ghì bên trong, phải kéo thật mạnh | Một con ma đang đọc báo |
| 8. Con sông | Đóng dòng sông lại, đồ vướng văng ra | Cá sấu ngơ ngác: "Ủa? Sông đâu?" |
| 13. Vali ngày về quê | Hai đầu khoá, bên nào buông là bung ra | Quên bỏ bàn chải vô |
| 22. Cái hộp trên nóc tủ | Rỉ sét, phải lắc tới lắc lui | Hộp bánh, mà bên trong là kim chỉ |

### Canh đúng lúc

| Khoá | Cảm giác tay | Bên trong |
|---|---|---|
| 5. Cái quần sau Tết | Hít vào thì kéo, thở ra thì nới | Cái nút văng vỡ bình bông |
| 15. Miệng cá sấu | Nó sắp táp thì phải buông tay | Con chim nha sĩ đang làm việc |
| 17. Áo mưa giữa đường | Gió giật, thuận gió mới kéo được | Kéo xong thì trời nắng |
| 18. Con sên đi trước | Không được đụng con sên phía trước | Sên về nhất |

### Kéo vừa đủ

| Khoá | Cảm giác tay | Bên trong |
|---|---|---|
| 3. Cái lều | Kéo êm kẻo gấu thức, gấu ngáy thì kéo nhanh được | Gấu con đang đánh răng |
| 10. Sân băng | Chỉ nắm được đoạn đầu, hất mạnh rồi buông | Chim cánh cụt trượt trúng đích |
| 16. Viên kem chiên | Kéo nhanh thì nóng, phải chờ nguội | Viên kem đang lạnh: "Đóng cửa!" |
| 21. Khoá sau lưng | Với không tới, nhích từng đoạn ngắn | Cô ma ba mươi năm không ai kéo khoá giùm |

### Theo đường khó

| Khoá | Cảm giác tay | Bên trong |
|---|---|---|
| 6. Cá mập | Cả con cá đang bơi, tay phải chạy theo | Ba con mèo mặc đồ cá mập đi câu |
| 20. Gọt trái táo | Đường xoắn ốc dài, xoay tay liên tục | Con sâu bị lột mất nhà |
| 23. Cúp điện | Chỉ thấy một vòng sáng quanh đầu khoá | Tiệc sinh nhật bất ngờ |
| 24. Trái Đất | Kéo trọn một vòng | Xem mục 6 |

## 6. Khoá cuối cùng

Trái Đất mở ra, bên trong là nhân đậu xanh. Đúng lúc đó, một đường khoá khác chạy ngang bầu trời, mở từ phía bên kia. Một con mắt khổng lồ nhìn vào: "Ủa? Trong này có người."

Suốt hai mươi ba khoá, người chơi là kẻ tò mò mở đồ của người khác ra xem. Khoá cuối đặt người chơi vào đúng vị trí của những nhân vật bị nhìn thấy. Con mắt chọn làm điều lịch sự nhất: "Thôi, kéo lại. Để nó chơi."

Cái kết không cần thêm luật hay lời giải thích nào, vì nó dùng lại đúng thứ người chơi đã làm từ đầu.

## 7. Người chơi học bằng cách nào

- **Khoá đầu tiên trơn hoàn toàn** và mở ra một chuyện cười, để hứa trước rằng cứ kéo là có thưởng.
- **Một đốm sáng chạy dọc đường răng** khi người chơi chưa động tay, chỉ hướng kéo mà không cần chữ.
- **Mỗi khoá có một dòng gợi ý**, viết như lời nhắc của người đứng cạnh: "Kẹt thì lùi lại một chút."
- **Khoá nào cũng chọn được từ danh sách** ngay từ đầu, để quay lại khoá mình thích hoặc mở thẳng một khoá cho người khác xem.

## 8. Hình ảnh và âm thanh

**Hình ảnh.** Mỗi khoá một màu nền riêng, hình khối đơn giản, nhìn một giây là biết vật gì. Riêng cái khoá luôn được vẽ kỹ như đồ thật: răng kim loại có ánh sáng, vải có đường chỉ may, thẻ kéo màu đỏ. Vật gì cũng có thể là giấy, nhưng cái khoá phải là khoá.

**Âm thanh** xoay quanh tiếng răng khoá. Mọi tiếng khác (gấu ngáy, gió giật, mèo hát) vừa là hiệu ứng vừa là tín hiệu để canh tay, nên có thể chơi bằng tai. Khi khoá mở hết, hình đứng lại một khoảnh khắc rất ngắn rồi mới bung ra, để cú mở có trọng lượng.

## 9. Kiểm tra từng khoá

Mỗi khoá được máy kéo thử theo hai cách: kéo bừa hết sức và kéo theo đúng luật của khoá.

| Kết quả | Các khoá |
|---|---|
| Kéo bừa **không qua được**, làm đúng luật thì qua | Áo phao, Cái quần sau Tết, Gọt trái táo, Cái hộp trên nóc tủ, Cúp điện |
| Kéo bừa **chậm hơn hẳn** hoặc bị khoá phản ứng | Cá mập, Con sên đi trước, Miệng cá sấu, Viên kem chiên |
| Kéo kiểu nào cũng qua, khác nhau ở cảm giác | Mười lăm khoá còn lại |

Tỉ lệ này là chủ ý. Khoá Kéo là đồ chơi trước khi là câu đố: phần lớn khoá chỉ cần đã tay, và những khoá có luật chặt được rải ra để giữ sự chú ý.
