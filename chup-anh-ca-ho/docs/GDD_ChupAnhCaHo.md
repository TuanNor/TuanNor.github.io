# Chụp Ảnh Cả Họ

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/chup-anh-ca-ho](https://tuannor.github.io/chup-anh-ca-ho/)

![Dịp Tết ở sân nhà: gọi "Ông ơi, cháu đích tôn về!" rồi "Ai ăn kẹo nè!" để cả nhà cùng nhìn vào máy.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố theo thời gian thực, 2D, nhìn qua ống ngắm máy ảnh. Bạn là người chụp ảnh trong buổi họp mặt cả họ, chỉ cần một kiểu mà ai cũng có mặt trong khung, mở mắt và nhìn vào ống kính.
- **Người chơi làm gì:** chọn câu gọi ("Nhìn đây cả nhà!", "Ai ăn kẹo nè!"…) để kéo từng nhóm người quay lại, rồi bấm máy đúng khoảnh khắc mọi thứ khớp nhau.
- **Bài toán chính:** mỗi câu gọi kéo người này quay lại thì lại làm người khác quay đi. Máy ảnh cũ bấm xong 1 giây mới chụp, và cuộn phim chỉ có 5 kiểu.
- **Bản chơi thử:** 3 dịp chụp, 6 rồi 11 người và con chó, rồi 20 người; mỗi dịp tối đa 90 giây, chạy trên trình duyệt máy tính.
- **Nền tảng hướng tới:** PC, chơi một người. Làm cho Global Game Jam 2027.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố theo thời gian thực, điều khiển đám đông |
| Góc nhìn | 2D nhìn thẳng như qua ống ngắm, có khung ngắm và vạch chia |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt) |
| Người chơi mục tiêu | Giám khảo game jam; ai cũng từng chụp hoặc đứng trong một tấm ảnh cả họ |
| Thời lượng | 3 dịp, mỗi dịp tối đa 90 giây; tổng 2–10 phút tùy số lần chơi lại |
| Game tham chiếu | *SUPER CAMERA MAN* (GMTK Jam 2023, đóng vai người cầm máy); các game chụp ảnh như *Pokémon Snap* (canh khoảnh khắc bấm máy) |

**Nguồn cảm hứng.** Những dịp cả họ tụ họp ở Việt Nam, Tết, đám cưới, mừng thọ, luôn có một màn chụp ảnh chung kéo dài mười phút: người này chớp mắt, người kia ngó điện thoại, lũ trẻ chạy mất. Game điều khiển đám đông thường cho kéo thả từng người; ở đây chỉ có lời gọi chung, nên mỗi lựa chọn đều có lợi có hại.

### Cảm giác của người chơi (Player Fantasy)

**Hai mươi con người, và bạn bắt được đúng một giây tất cả cùng nhìn vào ống kính.** Bạn gọi "Ai ăn kẹo nè!" để lũ trẻ chạy về, chờ cô Ba chỉnh tóc xong, rồi hét "Ông ơi, cháu đích tôn về!" và bấm máy đúng lúc ông mở mắt.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Lời nói là công cụ** | Người chơi chỉ tác động lên đám đông bằng câu gọi | Tính năng cho kéo thả, di chuyển người bằng chuột thì bỏ |
| **Mỗi người một nhịp** | Thắng nhờ hiểu nhịp và tính cách từng người, không nhờ tay nhanh | Tính năng thêm yếu tố ngẫu nhiên vào nhịp thì bỏ |
| **Ảnh hỏng cũng quý** | Thất bại tạo ra một tấm ảnh buồn cười đáng giữ | Một lần chụp hỏng không để lại gì đáng xem thì thêm chú thích hoặc chi tiết hài |

**Game không có:** kéo thả sắp xếp chỗ đứng; zoom, lấy nét; yếu tố ngẫu nhiên trong nhịp của nhân vật; hình phạt khi chụp hỏng ngoài việc tốn phim.

## 4. Vòng chơi chính

```
 Cả họ vào vị trí ──► Đọc nhịp từng người ──► Chọn câu gọi ──► Bấm máy (trễ 1 giây) ──► Xem ảnh, người hỏng khoanh đỏ
                             ▲                                                                       │
                             └──────────────── còn phim: học từ ảnh hỏng, gọi lại ◄───────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Đọc nhịp | Nhìn ai đang quay đi, ai sắp chớp mắt, ai sắp chạy ra khỏi khung | Tập trung |
| Gọi | Chọn câu gọi; người hợp câu quay lại sau 0,5 giây, người bị làm phiền quay đi | Tính toán |
| Bấm máy | Đoán thời điểm mọi người khớp, bấm trước 1 giây | Căng thẳng |
| Xem ảnh | Ảnh hiện 2 giây, ai hỏng được khoanh đỏ kèm lý do | "À" hoặc bật cười |
| Gọi lại | Đổi thứ tự câu gọi | Gần tới rồi |

Ảnh có 100% người đạt thì xong dịp ngay. Hết phim hoặc hết kiên nhẫn thì ảnh tốt nhất được giữ lại và chấm sao; còn từ 4 người hỏng trở lên thì chơi lại dịp đó. Ảnh hỏng nào cũng được cất vào album.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| 6 câu gọi, mỗi câu có tác dụng phụ | Lời nói là công cụ | Mỗi lựa chọn có lợi có hại |
| Nhịp cố định của từng người | Mỗi người một nhịp | Người chơi đoán được nếu để ý |
| Máy trễ 1 giây | Mỗi người một nhịp | Bắt người chơi đoán trước, không phản xạ |
| Cuộn phim 5 kiểu | Mỗi người một nhịp | Mỗi lần bấm đều đáng cân nhắc |
| Khoanh đỏ kèm lý do hỏng | Ảnh hỏng cũng quý | Thất bại dạy người chơi đúng điều cần sửa |
| Album cuối game | Ảnh hỏng cũng quý | Ảnh hỏng thành kỷ niệm để lật xem |

## 6. Hệ thống

### 6.1 Sáu câu gọi

| Câu gọi | Ai quay lại (bao lâu) | Tác dụng phụ |
|---|---|---|
| "Nhìn đây cả nhà!" | Mọi người lớn (2 giây) | Trẻ con không nghe; dùng liên tục thì hiệu quả giảm một nửa |
| "Ai ăn kẹo nè!" | Trẻ con chạy về đứng trước (4 giây) | Các bà mẹ quay sang dặn con "đứng yên!" (quay đi 2 giây) |
| "Cười lên nào!" | Người lớn cười, nhìn máy (2,5 giây) | Ông nội cười tít mắt, tính là nhắm mắt |
| "Ông ơi, cháu đích tôn về!" | Ông nội tỉnh, mở to mắt (5 giây) | Bà nội quay ra cổng tìm cháu (quay đi 3 giây) |
| "Cô Ba đẹp quá!" | Cô Ba nhìn máy, tạo dáng (3 giây) | Sau đó cô chỉnh tóc 3 giây; từ dịp 2, thím Năm quay sang lườm cô Ba |
| "Con chó kìa!" | Con chó chạy vào giữa, ngồi nhìn máy | Mọi người nhìn con chó 1,5 giây rồi về thói quen cũ (không tính là nhìn máy) |

- Mỗi câu gọi mờ riêng 3 giây sau khi dùng, để không gọi dồn một câu; câu khác vẫn bấm được ngay.
- Mỗi dịp luôn có đúng 6 câu gọi. Dịp 2 và 3 có một câu riêng thay vào chỗ "Cười lên nào!".
- Người hợp câu gọi mất 0,5 giây để quay về nhìn máy, tính trong thời gian của câu gọi. Ví dụ "Nhìn đây cả nhà!" gọi ở giây 3 thì người lớn nhìn máy từ giây 3,5 tới giây 5.
- Một người chịu hai câu gọi trái nhau thì câu mới nhất được tính.

### 6.2 Nhịp của từng người

| Thông số | Giá trị | Lý do |
|---|---|---|
| Chớp mắt | Mỗi người một chu kỳ cố định 2,5–4 giây, nhắm 0,3 giây, có lim dim báo trước 0,3 giây | Đoán được nếu để ý |
| Đang nghe câu gọi hợp mình | Không chớp mắt, không làm thói quen, cho tới hết thời gian câu gọi | Thắng nhờ thứ tự gọi chứ không nhờ may |
| Thói quen riêng | Mỗi người lớn có một thói quen theo chu kỳ: ngó điện thoại, phẩy quạt, bế em bé | Tạo nhịp riêng dễ nhớ |
| Trẻ con | Tự chạy ra khỏi khung sau 5 giây không được gọi | Áp lực phải gọi kẹo đúng lúc |
| Hết thời gian câu gọi | Quay về thói quen cũ trong 0,5 giây | Cửa sổ khớp nhau ngắn nhưng thấy được |

### 6.3 Máy ảnh và chấm điểm

| Thông số | Giá trị |
|---|---|
| Trễ khi bấm | 1,0 giây, có đếm "3-2-1" trên màn hình |
| Lúc xem ảnh | Trong 2 giây ảnh hiện ra, mọi đồng hồ dừng: kiên nhẫn, nhịp từng người, thời gian câu gọi |
| Cuộn phim | 5 kiểu mỗi dịp |
| Kiên nhẫn | 90 giây. Còn 15 giây thì mọi người than "Lâu quá!" và chu kỳ thói quen ngắn lại 30% |
| Người đạt | Trong khung, nhìn máy, mắt mở. Ra ngoài viền khung một chút (tới 10% thân người) vẫn tính là trong khung; người đứng sau chỉ cần thấy mặt |
| Sao theo số người hỏng | 0 người: 3 sao · 1 người: 2 sao · 2–3 người: 1 sao · từ 4 người: chơi lại dịp |

### 6.4 Ảnh hỏng và chú thích

- Mỗi ảnh hỏng sinh một chú thích từ lý do hỏng nổi nhất: "Ông nội lần thứ 3 cười tít mắt", "Cả nhà nhìn con chó", "Cô Ba chỉnh tóc".
- Album giữ ảnh tốt nhất và ảnh hỏng buồn cười nhất (nhiều lý do hỏng nhất) của mỗi dịp.
- Dịp nào chụp được ảnh 100% ngay kiểu đầu thì trang album dùng một tấm "hậu trường" vẽ sẵn.

## 7. Tiến trình và độ khó

| Dịp | Số người | Điều mới |
|---|---|---|
| 1 · Tết ở sân nhà | 6 | Câu gọi, chớp mắt, tác dụng phụ |
| 2 · Đám cưới anh Hai | 11 người và con chó Mực | Con chó, cô dâu chú rể, ông mai che mặt người đứng sau |
| 3 · Mừng thọ cụ 100 tuổi | 20, bốn thế hệ | Cụ ngủ gật, em bé khóc, thứ tự đúng dài 5–6 câu gọi |

### Dịp 1 · Tết ở sân nhà

| Người | Thói quen | Hợp câu gọi | Bị làm phiền bởi |
|---|---|---|---|
| Ông nội | Lim dim ngủ, mỗi 6 giây gật gù | "Cháu đích tôn về!" | "Cười lên!" (cười tít mắt) |
| Bà nội | Nhai trầu, chớp mắt mỗi 4 giây | "Nhìn đây cả nhà!" | "Cháu đích tôn về!" (quay ra cổng) |
| Ba | Ngó điện thoại mỗi 5 giây | "Nhìn đây cả nhà!" | – |
| Mẹ | Chỉnh áo cho em, chớp mắt mỗi 3 giây | "Cười lên!" | "Ai ăn kẹo!" (quay sang dặn em) |
| Em trai | Chạy ra khỏi khung sau 5 giây | "Ai ăn kẹo!" | – |
| Cô Ba | Chỉnh tóc mỗi 7 giây | "Cô Ba đẹp quá!" | – |

**Lời giải mẫu:** giây 0 gọi "Cháu đích tôn về!" (ông mở mắt tới giây 5, bà quay ra cổng tới giây 3) → giây 1 gọi "Ai ăn kẹo!" (em đứng trước tới giây 5, mẹ quay sang dặn em tới giây 3) → giây 3 gọi "Nhìn đây cả nhà!" và bấm máy ngay → ảnh chụp ở giây 4: mọi người đã quay về nhìn máy và đều đang nghe câu gọi hợp mình nên không ai chớp mắt, đủ 6 người.

Lần đầu người chơi thường gọi chung trước rồi mới gọi ông, nên bà nội luôn quay đi đúng lúc chụp. Nhìn ảnh hỏng, họ nhận ra phải gọi ông trước. Đây là khoảnh khắc "à" của dịp 1.

### Dịp 2 · Đám cưới anh Hai

- Dùng lại 6 người của dịp 1 trong trang phục cưới, thêm cô dâu, chú rể, ông mai, thím Năm, chị họ Út và con chó Mực.
- Câu gọi mới thay "Cười lên nào!": **"Cô dâu chú rể nhìn nhau đi!"**. Cô dâu chú rể nhìn nhau rồi quay lại máy cười 3 giây, nhưng trong lúc họ nhìn nhau thì cả họ quay sang trêu (quay đi 2 giây).
- Con chó Mực đi lang thang trong khung; "Con chó kìa!" làm nó ngồi giữa nhìn máy.
- Ông mai nâng ly mời rượu mỗi 6 giây; lúc nâng ly, ly che mặt người đứng sau.

### Dịp 3 · Mừng thọ cụ 100 tuổi

- Bốn thế hệ: cụ, ông bà, ba mẹ và cô chú, các cháu. Dùng lại người của dịp 1–2, thêm cụ, hai em bé, ba cháu nhỏ và ba họ hàng ở xa về (chú Tư, cô Sáu, bác Bảy).
- Câu gọi mới thay "Cười lên nào!": **"Chúc cụ sống lâu trăm tuổi!"**. Cả họ đồng thanh hô, cụ cười móm mém mở mắt 4 giây, nhưng hai em bé giật mình khóc (quay đi 2 giây).
- Em bé khóc theo chu kỳ 8 giây. "Ai ăn kẹo!" không có tác dụng với em bé; chỉ ba mẹ dỗ được, và ba mẹ phải quay đi dỗ 2 giây.
- Thứ tự đúng dài 5–6 câu gọi. Đây là dịp cho thấy chiều sâu của một bộ luật đơn giản.

### Kết quả kiểm tra trên bản chơi thử

Lời giải mẫu dịp 1 cho ảnh đủ 6/6 người, 3 sao. Số người từng dịp đúng 6, 11 và con chó, 20; mỗi dịp đúng 6 câu gọi. Cùng một thứ tự gọi và bấm luôn ra cùng một tấm ảnh.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Khung ngắm có vạch chia; người đang nhìn máy có viền xanh mờ, người quay đi có viền xám.
- Ảnh chụp ra có màu phim cũ, viền trắng, như ảnh rửa ở tiệm.
- Mỗi người có 3 trạng thái (nhìn máy, quay đi, nhắm mắt) và một hành động riêng. Áo và kiểu tóc khác nhau để 20 người vẫn nhận ra được.
- Bấm máy có đèn flash trắng lóa.

### 8.2 Ý đồ của từng dịp

| Dịp | Phông | Ý đồ |
|---|---|---|
| Tết ở sân nhà | Sân nhà, mai, đào | Một gia đình nhỏ, quen thuộc, chỗ học luật |
| Đám cưới anh Hai | Rạp cưới, chữ hỷ | Hai họ chưa quen nhau, đông và ồn hơn |
| Mừng thọ cụ 100 tuổi | Phòng khách, chữ thọ | Bốn thế hệ trong một khung hình; tấm ảnh này sẽ được treo lên tường |

### 8.3 Âm thanh

| Lớp | Nội dung |
|---|---|
| Câu gọi | Giọng gọi ngắn |
| Máy ảnh | Tiếng màn trập máy phim cũ, tiếng lên phim sau mỗi kiểu |
| Nền | Tiếng xôn xao, trẻ con cười, chó sủa |
| Nhạc | Nhạc mộc (guitar, đàn tranh), dồn nhịp khi kiên nhẫn còn ít |

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Dịp 1 | Chỉ 6 người, nhịp chậm, đủ để đọc từng người |
| Sau mỗi kiểu ảnh | Ai hỏng được khoanh đỏ kèm lý do ("nhắm mắt", "nhìn con chó") |
| Rê chuột lên câu gọi | Người sẽ phản ứng sáng lên mờ, sau khi người chơi đã thấy phản ứng đó một lần |
| Bấm phím G | Bật gợi ý: vòng xanh trên đầu mỗi người là thời gian họ còn nhìn máy |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Chọn câu gọi | Bấm vào nút câu gọi | 1–6 |
| Bấm máy | Chuột phải | Phím cách |
| Bật, tắt gợi ý | – | G |

| Vùng màn hình | Nội dung |
|---|---|
| Giữa | Khung ngắm với cả họ |
| Dưới | 6 câu gọi dạng nút có biểu tượng (kẹo, chó, tim…) |
| Góc trái | Cuộn phim: còn mấy kiểu |
| Góc phải | Thanh kiên nhẫn 90 giây |

Huy hiệu đạt được được lưu lại giữa các lần chơi.

## 11. Phạm vi

| | Bản chơi thử | Bản jam đầy đủ |
|---|---|---|
| Dịp chụp | 3 | 3 |
| Câu gọi | 6 mỗi dịp, 8 câu khác nhau | Như bản chơi thử, mỗi câu 2 giọng (nam, nữ) chọn ở đầu game |
| Album | Ảnh tốt nhất và ảnh hỏng của mỗi dịp | Lật từng trang; trang cuối là ảnh mừng thọ lồng khung treo tường; đạt 3 sao cả ba dịp thì mở thêm tấm bạn bấm hẹn giờ chạy vào đứng chung |
| Không làm | Kéo thả chỗ đứng, zoom, lấy nét, nhiều người chơi | Như bản chơi thử |
| Nền tảng | Trình duyệt máy tính | PC, làm bằng Unity, kèm bản web |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Câu gọi | Câu người chụp hét lên để kéo một nhóm người nhìn vào máy |
| Tác dụng phụ | Việc một câu gọi làm người khác quay đi |
| Nhịp | Chu kỳ cố định của mỗi người: chớp mắt, thói quen riêng |
| Người đạt | Người trong khung, nhìn máy, mắt mở lúc ảnh được chụp |
| Kiên nhẫn | Đồng hồ 90 giây của cả họ; hết thì mọi người giải tán |
| Kiểu | Một lần bấm máy; mỗi dịp có 5 kiểu |
| Album | Nơi giữ ảnh tốt nhất và ảnh hỏng buồn cười nhất của mỗi dịp |
