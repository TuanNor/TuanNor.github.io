# Kịch Truyền Thanh

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/kich-truyen-thanh](https://tuannor.github.io/kich-truyen-thanh/)

![Bấm nhầm tiếng gà gáy: một con gà khổng lồ đứng giữa đám cưới làm chứng.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố bằng tiếng động, 2D. Bạn là người làm tiếng động trong phòng thu của đài phát thanh tỉnh, vở kịch đang phát trực tiếp. Màn hình không chiếu sân khấu mà chiếu trí tưởng tượng của ông Bảy, một ông cụ đang nghe radio ở hiên nhà: ông nghe thấy gì thì trong đầu ông hiện ra cái đó.
- **Người chơi làm gì:** diễn viên liên tục quên lời và ứng biến lung tung. Bạn chèn tiếng động vào đúng khoảng lặng để kéo câu chuyện về đúng cái kết trong kịch bản.
- **Bài toán chính:** cùng một tiếng động cho kết quả khác nhau tùy câu thoại và những thứ đang có trong cảnh. Người chơi phải đọc ngữ cảnh rồi mới chọn tiếng.
- **Bản chơi thử:** 3 cảnh, 12 món đồ, khoảng 5–6 phút một lượt, chạy trên trình duyệt máy tính.
- **Nền tảng hướng tới:** PC, chơi một người. Làm cho Global Game Jam 2027.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố theo thời gian thực, kịch rẽ nhánh |
| Góc nhìn | 2D: nửa trên là trí tưởng tượng, nửa dưới là bàn tiếng động |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt) |
| Người chơi mục tiêu | Giám khảo game jam, chấm nhiều game liền; người thích câu đố ngắn có tiếng cười |
| Thời lượng | Một lượt 5–6 phút; chơi lại để tìm kết khác thì 8–12 phút |
| Game tham chiếu | *Foley Boy*, *Foley Hands* (đóng vai người làm tiếng động); *Hear Say* trong Jackbox Party Pack 11 (ghép tiếng vào clip cho vui) |

**Nguồn cảm hứng.** Các game về người làm tiếng động đều bắt người chơi ghép tiếng cho khớp với hình có sẵn. Game này đảo chiều: hình chưa có, tiếng đi trước, hình chạy theo. Bối cảnh là Việt Nam đầu những năm 1990, 8 giờ tối, giờ kịch truyền thanh trên đài tỉnh, trong một phòng thu chật với bàn đầy đồ lặt vặt.

### Cảm giác của người chơi (Player Fantasy)

**Chỉ bằng một cái chuông xe đạp, bạn làm cả câu chuyện rẽ sang hướng khác.** Bạn hồi hộp chờ khoảng lặng, bấm tiếng "ùm" và thấy chàng trai rơi xuống sông; bấm nhầm tiếng gà gáy thì một con gà khổng lồ đứng giữa đám cưới, và ông Bảy vỗ đùi cười.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Tiếng có trước, hình theo sau** | Mọi thay đổi trong câu chuyện đều do một tiếng động gây ra | Tính năng thêm nút bấm khác ngoài 12 món đồ thì bỏ |
| **Một tiếng, nhiều nghĩa** | Cùng một tiếng ra kết quả khác nhau tùy câu thoại và đồ vật trong cảnh | Tiếng mới chỉ có đúng một nghĩa ở mọi chỗ thì không thêm |
| **Sai cũng vui** | Bấm nhầm ra cảnh ngớ ngẩn chứ không bị phạt nặng | Một kết sai không đáng xem thì viết lại cho buồn cười |

**Game không có:** thanh máu; đồng hồ đếm ngược cả cảnh; bấm theo phách nhạc; người chơi tự thu tiếng bằng micro; lồng tiếng đầy đủ.

## 4. Vòng chơi chính

```
 Đọc tờ kịch bản gốc ──► Chờ khoảng lặng ──► Bấm một món đồ ──► Cảnh mới hiện ra ──► Hết khoảng lặng thì chấm sao
                               ▲                                        │
                               └──────── còn khoảng lặng ◄──────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Tờ kịch bản gốc | Đọc 3 điều cảnh cuối phải có, ví dụ "Hai người đứng trên bờ", "Có trăng", "Khăn được trả lại" | Biết mình cần gì |
| Khoảng lặng | Nghe diễn viên đọc, nhìn ô vàng sắp hiện | Hồi hộp |
| Bấm | Chọn một món đồ trong lúc ô vàng còn mở | Căng, phải quyết nhanh |
| Xem kết quả | Nét bút chì vẽ ra cảnh mới, ông Bảy đổi nét mặt, diễn viên nhập vai theo hướng mới | "À" hoặc bật cười |
| Chấm sao | Cảnh cuối được so với tờ kịch bản gốc, mỗi điều đúng một sao | Muốn chơi lại để xem kết khác |

Hết cảnh 3, sáng hôm sau ông Bảy kể lại vở kịch cho đứa cháu. Game phát lại cả ba cảnh thành một đoạn phim tua nhanh 30–45 giây, chỉ giữ các lần bấm và kết quả. Đó là thứ người chơi muốn khoe, nhất là khi họ cố tình làm hỏng hết.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| 12 món đồ làm tiếng động | Tiếng có trước | Là thao tác duy nhất của người chơi |
| Luật tiếng theo ngữ cảnh | Một tiếng, nhiều nghĩa | Bắt người chơi đọc câu thoại trước khi bấm |
| Thứ đã tưởng tượng thì ở lại | Một tiếng, nhiều nghĩa | Tiếng bấm trước đổi nghĩa của tiếng bấm sau, tạo lời giải nối tiếp |
| Diễn viên ứng biến | Sai cũng vui | Câu chuyện đi lạc vẫn chạy tiếp, không kẹt |
| Ông Bảy và thanh tỉnh ngủ | Sai cũng vui | Thưởng cho việc bấm, kể cả bấm cho vui |
| Sổ tay cảnh kết | Sai cũng vui | Kết sai có tên, thành thứ để sưu tầm |
| Phim kể lại cuối game | Tiếng có trước | Cho người chơi xem lại câu chuyện chính tay mình tạo ra |

## 6. Hệ thống

### 6.1 Khoảng lặng

| Bước | Chuyện xảy ra |
|---|---|
| 1 | Diễn viên đọc tới chỗ chờ thì hắng giọng, báo trước 1 giây |
| 2 | Ô vàng hiện trên dải lời thoại, mở trong 2,5 giây |
| 3 | Người chơi bấm một món: tiếng vang to, món đồ trên bàn rung, ô vàng đóng ngay |
| 4 | Trí tưởng tượng thêm hoặc đổi đồ vật trong cảnh, nét bút chì vẽ dần 0,5 giây |
| 5 | Câu thoại tiếp theo phụ thuộc vào kết quả vừa có |

- Trong một ô vàng chỉ món bấm đầu tiên có tác dụng.
- Bấm ngoài ô vàng chỉ nghe thử trong tai nghe, cảnh không đổi.
- Ô vàng hết mà không bấm: diễn viên tự ứng biến, thường theo hướng tệ, và ông Bảy ngáp.

### 6.2 Mười hai món đồ

| Món đồ | Tiếng | Nghĩa gốc trong trí tưởng tượng |
|---|---|---|
| Thau nước | "Ùm" | Thứ gì đó rơi xuống nước |
| Bao cát | "Bịch" | Thứ gì đó rơi xuống chỗ cứng |
| Lò xo | "Boing" | Thứ gì đó nảy lên rất cao |
| Giấy bóng kính vò | Mưa rào | Trời mưa, đường trơn, có vũng nước |
| Tấm tôn rung | Sấm | Mọi người giật mình, núp; trời tối lại |
| Quạt nan | Gió | Đồ nhẹ bay đi, mây tan |
| Còi gà | Gà gáy | Đêm thành ngày |
| Diễn viên phụ sủa | Chó sủa | Một con chó chạy vào cảnh, đuổi người lạ |
| Hai gáo dừa | Ngựa phi | Một con ngựa xuất hiện, ai đang chạy thì cưỡi lên |
| Chuông xe đạp | Leng keng | Một chiếc xe đạp xuất hiện |
| Bản lề rỉ | Cửa kẽo kẹt | Một cánh cửa mở ra, kể cả ở chỗ không có tường |
| Cả phòng thu | Vỗ tay | Đám đông xuất hiện, người đang buồn vui lên |

### 6.3 Tiếng theo ngữ cảnh

Mỗi khoảng lặng có một ngữ cảnh: động từ trong câu thoại (rơi, chạy, mở, chờ…) và danh sách đồ vật đang có trong cảnh. Game tra theo thứ tự: kết quả riêng của khoảng lặng đó, rồi kết quả chung của tiếng với đồ vật, cuối cùng là nghĩa gốc. Nhờ vậy không có tiếng nào bấm vào mà không có chuyện gì xảy ra.

| Tiếng | Ngữ cảnh | Kết quả |
|---|---|---|
| "Ùm" | Đang nói "nhảy xuống", có sông | Nhân vật rơi xuống sông |
| "Ùm" | Có giếng, không có sông | Rơi xuống giếng |
| "Ùm" | Không có nước nào | Một cái ao hiện ra ngay dưới chân |
| "Ùm" | Có vũng nước do mưa lúc nãy | Té trượt vào vũng, ướt sũng |
| "Boing" | Đang rơi | Nảy lên lại, bay qua đầu mọi người |
| Gà gáy | Đang là đêm, có kẻ trộm | Trời sáng, kẻ trộm đứng sững vì bị nhìn thấy |
| Gà gáy | Đang là ngày | Một con gà khổng lồ đứng giữa cảnh: vô dụng, nhưng buồn cười |
| Ngựa phi | Nhân vật đang đi bộ | Nhân vật cưỡi ngựa, tới trước người khác |

### 6.4 Thứ đã tưởng tượng thì ở lại

- Mọi thứ được tưởng tượng ra ở lại tới hết cảnh, tối đa 6 đồ vật; quá 6 thì thứ cũ nhất mờ đi. Đồ có sẵn của cảnh (sông, trăng, giếng, khăn, giỏ) không tính và không bao giờ mờ.
- Đây là chìa khóa của lời giải nối tiếp: gọi mưa trước để có vũng nước, để lát nữa tiếng "ùm" làm kẻ trộm té.
- Đồ vô dụng như con gà khổng lồ vẫn ở lại và có thể chen vào câu sau theo cách buồn cười.

### 6.5 Diễn viên ứng biến

- Các lần đọc sai được xếp sẵn cho từng cảnh, không ngẫu nhiên, để mỗi cảnh có lời giải thiết kế được.
- Câu thoại sau một khoảng lặng có 2–4 phiên bản tùy kết quả, cộng một câu chữa cháy chung kiểu "Ơ… thì… cứ thế đi!".
- Khi một kết buồn cười làm hỏng điều kiện của câu sau (nhân vật bay đi, đồ rơi mất), vở kịch vẫn chạy tiếp bằng câu chữa cháy, và điều liên quan trên tờ kịch bản mất sao. Chỉ khi nhân vật chính biến mất hẳn thì cảnh kết luôn.
- Giọng nói là tiếng ầm ừ kiểu nhân vật hoạt hình, mỗi người một cao độ, kèm phụ đề.

### 6.6 Ông Bảy và chấm điểm

| Thông số | Giá trị | Lý do |
|---|---|---|
| Thanh tỉnh ngủ | 100, đặt lại đầu mỗi cảnh. Bỏ trống một khoảng lặng −35; cảnh hài +10; đúng kịch bản +5 | Khuyến khích bấm, kể cả bấm cho vui |
| Ông ngủ gật | Khi thanh chạm 0 ở một lần bỏ trống, và lần ngay trước đó cũng bỏ trống | Người đang cố gắng không bao giờ thua; không bấm gì cả thì ông ngủ ở khoảng lặng thứ 3 |
| Thua cảnh | Ông ngủ, radio tắt, chơi lại cảnh từ đầu | Thua nhẹ, chơi lại nhanh (mỗi cảnh dưới 2 phút) |
| Khoảng lặng "không bấm" | Vài chỗ lời giải đúng là im lặng; im đúng chỗ tính +5, ông không ngáp | Dạy người chơi rằng im lặng cũng là một tiếng |
| Sao | Mỗi điều đúng trong 3 điều của tờ kịch bản là 1 sao | Nhìn là biết thiếu gì |
| Sổ tay cảnh kết | Mỗi cảnh có 4–6 kết đặt tên sẵn, ví dụ "Đám cưới của con gà" | Lý do chơi lại |

## 7. Tiến trình và độ khó

Mỗi cảnh dạy thêm một điều:

| Cảnh | Điều mới | Món đồ | Độ dài |
|---|---|---|---|
| 1 · Hẹn ở bến sông | Một tiếng, nhiều nghĩa | 6 món | 60–90 giây |
| 2 · Rượt kẻ trộm ở chợ đêm | Thứ đã tưởng tượng thì ở lại | 10 món | 90–120 giây |
| 3 · Đám cưới | Khoảng lặng dồn dập, cách nhau 6–8 giây | Đủ 12 món | 120 giây |

### Cảnh 1 · Hẹn ở bến sông

Tờ kịch bản gốc: Hai người đứng trên bờ · Có trăng · Khăn được trả lại.

| Khoảng lặng | Diễn viên đọc | Lời giải đúng | Kết buồn cười |
|---|---|---|---|
| 1 | Anh Tư: "Tối nay anh tới bến sông bằng…" (quên lời) | Chuông xe đạp hoặc ngựa phi | "Ùm": anh bơi tới, ướt như chuột; "boing": anh nảy từ trên trời xuống |
| 2 | Chị Lan: "Ôi, chiếc khăn rơi khỏi tay em!" | Chó sủa: con chó lao ra ngậm khăn | "Ùm": khăn rơi xuống sông |
| 3 | Anh Tư: "Để anh nhảy xuống…" | Khăn dưới sông thì "ùm", anh lặn lấy khăn; khăn ở con chó thì "boing", anh nhảy lên bờ cao chụp con chó | "Bịch": anh rơi lên bờ đá, u đầu; "boing" khi khăn dưới sông: anh bay lên tận mặt trăng |
| 4 | Chị Lan: "Đêm nay trời đẹp quá…" | Không bấm: trăng lộ ra | Cảnh 1 không mở gà gáy để không làm hỏng điều "có trăng" |

Khoảng lặng 3 là khoảnh khắc "à" được thiết kế sẵn: cùng câu "nhảy xuống", "ùm", "bịch" và "boing" ra ba cảnh khác hẳn nhau.

### Cảnh 2 · Rượt kẻ trộm ở chợ đêm

Tờ kịch bản gốc: Kẻ trộm bị bắt · Giỏ được trả cho bà Năm · Không ai bị thương. Thêm mưa rào, gà gáy, cửa kẽo kẹt, sấm.

| Khoảng lặng | Diễn viên đọc | Lời giải đúng | Kết buồn cười |
|---|---|---|---|
| 1 | Bà Năm: "Trời ơi, nó giật cái giỏ của tôi!" | Mưa rào: đường trơn, có vũng nước | Sấm: cả chợ núp dưới sạp, không ai đuổi |
| 2 | Kẻ trộm: "Ha, không ai đuổi kịp tao!" | Chó sủa hoặc ngựa phi: có người đuổi theo. Gà gáy: trời sáng, kẻ trộm đứng sững | Leng keng: kẻ trộm nhảy lên xe đạp nhưng xe tuột xích |
| 3 | Kẻ trộm chạy qua vũng nước | "Ùm": té vào vũng nước nhờ trận mưa ở khoảng lặng 1 | Cửa kẽo kẹt: một cánh cửa giữa đường, kẻ trộm chui qua biến mất (cảnh kết luôn) |
| 4 | Kẻ trộm: "Tao trốn vào nhà này!" | Cửa kẽo kẹt đóng lại, kẻ trộm kẹt bên ngoài | Sấm: kẻ trộm núp chung với bà Năm |
| 5 | Bà Năm: "Giỏ của tôi đâu rồi?" | Chó sủa: con chó ngậm giỏ mang về | "Boing": cái giỏ bay lên trời |

Khoảng lặng 3 chỉ có lời giải đẹp nếu người chơi đã gọi mưa ở khoảng lặng 1. Lần đầu nhiều người trượt, lần hai họ nhận ra.

### Cảnh 3 · Đám cưới

Tờ kịch bản gốc: Cô dâu chú rể trao nhẫn · Khách vỗ tay · Trời không mưa. Ông mai say rượu đọc lung tung.

| Khoảng lặng | Diễn viên đọc | Lời giải đúng | Kết buồn cười |
|---|---|---|---|
| 1 | Ông mai: "Hôm nay trời… trời…" (nấc cụt) | Không bấm, hoặc gió: trời quang | Mưa rào hoặc sấm: khách chạy tán loạn |
| 2 | Chú rể: "Nhẫn đâu rồi?" | Leng keng: thằng bé đạp xe mang nhẫn tới | Ngựa phi: chú rể cưỡi ngựa đi tìm, bỏ cô dâu lại |
| 3 | Thằng bé làm rơi nhẫn gần giếng | "Boing": nhẫn nảy lên rơi vào tay cô dâu | "Ùm": nhẫn rơi xuống giếng; "bịch": rơi trúng đầu ông mai |
| 4 | Ông mai: "Mời hai họ…" (ngủ gật) | Vỗ tay: khách vỗ tay, ông mai tỉnh dậy | Gà gáy: con gà khổng lồ đứng giữa đám cưới làm chứng |
| 5 | Cô dâu: "Em đồng ý!" | Vỗ tay lần nữa, hoặc không bấm | Cửa kẽo kẹt: cô dâu bước qua cánh cửa giữa sân và biến mất |

### Kết quả kiểm tra trên bản chơi thử

Cảnh 1 bấm đúng lời giải ra 3 sao. Không bấm gì cả thì ông Bảy ngủ đúng ở khoảng lặng thứ 3. Phim kể lại cuối game giữ đúng các lần bấm.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Nửa trên (khoảng 60% màn hình): bong bóng tưởng tượng của ông Bảy, vẽ bằng nét bút chì màu trên giấy, hiện dần từng nét mỗi lần có tiếng động.
- Nửa dưới: bàn tiếng động vẽ chi tiết hơn, màu ấm của bóng đèn sợi đốt, chiếc radio gỗ có loa rung theo tiếng.
- Tiếng động thêm một món vào cảnh (con gà, cơn mưa, cái ao) chứ không vẽ lại cả cảnh; chỉ các kết then chốt có hình riêng.

### 8.2 Âm thanh

| Lớp | Nội dung |
|---|---|
| Tiếng động | Nghe như đồ thật trên bàn: thau nước, gáo dừa, giữ âm sắc tự nhiên |
| Giọng | Tiếng ầm ừ kiểu nhân vật hoạt hình, mỗi nhân vật một cao độ |
| Nhạc | Nhạc hiệu giờ kịch truyền thanh kiểu đài tỉnh; đệm đàn tranh, đàn bầu, guitar phím lõm nhẹ ở nền; nhỏ lại khi có khoảng lặng |
| Nền | Quạt trần trong phòng thu, tiếng rè của radio nhà ông Bảy |

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Cảnh 1 | Chỉ mở 6 món đồ có hình dễ đoán, để người mới không bị ngợp |
| Mọi lúc | Rê chuột lên món đồ để nghe thử nhỏ trong tai nghe; khán giả không nghe, cảnh không đổi |
| Trước mỗi khoảng lặng | Diễn viên hắng giọng 1 giây, ô vàng hiện rõ trên dải lời thoại |
| Cảnh 1, khoảng lặng 3 | Cùng một câu cho ba tiếng ra ba cảnh khác nhau, để người chơi tự nhận ra luật ngữ cảnh |
| Cảnh 2 | Lời giải đẹp ở khoảng lặng 3 phụ thuộc vào tiếng bấm ở khoảng lặng 1, dạy luật "ở lại" bằng chính thất bại đầu tiên |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Làm tiếng động | Bấm vào món đồ | Q W E R T Y / A S D F G H (in ở góc từng món) |
| Nghe thử | Rê chuột lên món đồ | – |
| Chọn cảnh | Bấm ở màn tiêu đề | – |

| Vùng màn hình | Nội dung |
|---|---|
| Trên | Bong bóng tưởng tượng của ông Bảy |
| Giữa | Dải lời thoại chạy như phụ đề, ô vàng ở chỗ chờ tiếng |
| Dưới | Bàn 12 món đồ |
| Góc phải | Ông Bảy ngồi ghế mây; nét mặt cho biết ông thích, ngơ ngác hay buồn ngủ |
| Góc trái | Tờ kịch bản gốc với 3 điều cần có |

Màn tiêu đề cho chọn cảnh, để giám khảo nhảy thẳng tới cảnh mình muốn. Sổ tay cảnh kết được lưu lại giữa các lần chơi.

## 11. Phạm vi

| | Bản chơi thử | Bản jam đầy đủ |
|---|---|---|
| Cảnh | 3 | 3 |
| Món đồ | 12 | 12, mỗi tiếng 2–3 biến thể thu thật |
| Kết có hình riêng | Khoảng 10 mỗi cảnh | Như bản chơi thử |
| Phần kết | Phim kể lại tua nhanh | Thêm lời ông Bảy kể bằng phụ đề cho từng đoạn |
| Không làm | Tự thu tiếng bằng micro, lồng tiếng đầy đủ, cảnh thứ 4 | Như bản chơi thử |
| Nền tảng | Trình duyệt máy tính | PC, làm bằng Unity, kèm bản web |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Khoảng lặng | Chỗ diễn viên dừng chờ tiếng động; trên màn hình là ô vàng mở 2,5 giây |
| Tờ kịch bản gốc | 3 điều cảnh cuối phải có; mỗi điều đúng là 1 sao |
| Nghĩa gốc | Kết quả mặc định của một tiếng khi ngữ cảnh không có gì đặc biệt |
| Đồ vật ở lại | Thứ đã được tưởng tượng ra, còn trong cảnh tới hết cảnh |
| Câu chữa cháy | Câu thoại chung diễn viên đọc khi câu chuyện đã đi lạc |
| Thanh tỉnh ngủ | Mức tỉnh của ông Bảy; về 0 thì ông ngủ, radio tắt |
| Sổ tay cảnh kết | Nơi ghi tên các kết người chơi đã thấy |
