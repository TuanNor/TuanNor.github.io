# Hàng Dễ Vỡ

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/hang-de-vo](https://tuannor.github.io/hang-de-vo/)

![Tách Mẻ đang phóng trên tấm xốp nổ ở Băng Chuyền](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game đua xe arcade. Nửa đêm trong kho hàng, tách sứ, trứng, bóng đèn, heo đất gắn bánh xe rồi lén đua nhau trên tấm xốp nổ.
- **Người chơi làm gì:** xe tự chạy, bạn chỉ lái và trượt. Cán nổ bong bóng thì có hơi để chạy nhanh; trượt ngang để nổ nhiều hơn, nhả ra để phóng.
- **Bài toán chính:** mỗi bong bóng chỉ nổ một lần. Đường đua cạn dần sau từng vòng, nên vòng nào bạn cũng phải tìm lại lối đi.
- **Bản chơi thử:** 30 màn, 6 thế giới, 6 trùm, 8 món đồ, 12 tem, thêm hai chế độ chơi tự do.
- **Nền tảng:** trình duyệt trên điện thoại và máy tính, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
| --- | --- |
| Thể loại | Đua xe arcade, thiên về cảm giác đã tay |
| Góc nhìn | 3D, máy quay đuổi sau xe; điện thoại cầm dọc thì nhìn cao hơn để thấy lối phía trước |
| Người chơi mục tiêu | Người chơi casual trên điện thoại, muốn vui ngay trong phút đầu; người thích đua xe và muốn tối ưu đường chạy |
| Thời lượng một màn | Khoảng 1 đến 1,5 phút |
| Game tham chiếu | *Mario Kart* (trượt để dồn cú phóng), *Burnout* (húc đối thủ là phần thưởng), *Trailblazers* (mặt đường thay đổi theo người chạy) |

**Nguồn cảm hứng.** Ai cũng từng bóp xốp nổ và khó dừng lại giữa chừng. Trong *Trailblazers*, tay đua sơn thêm lối tăng tốc lên đường. *Hàng Dễ Vỡ* đi hướng ngược lại: lối tăng tốc có sẵn khắp nơi, và mỗi lượt xe chạy qua lại lấy bớt đi.

### Cảm giác của người chơi (Player Fantasy)

**Bạn là món đồ ai cũng bảo phải nhẹ tay, và bạn đang phóng hết ga.** Bong bóng nổ rào rào dưới bánh, trà trong tách sóng sánh, một cú húc làm con heo đất vỡ tung. Lỡ vỡ thì các mảnh bay về, được hàn bằng vàng, rồi bạn chạy tiếp.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
| --- | --- | --- |
| **Đường đua là thứ bị tiêu hao** | Bong bóng vừa là nhiên liệu vừa là mặt đường, ai chạy trước thì lấy trước | Tính năng không làm thay đổi việc chọn lối thì xếp sau |
| **Đã tay trong từng giây** | Lúc nào cũng có thứ đang nổ, trượt, phóng hoặc vỡ | Tính năng bắt người chơi dừng lại để đọc hay tính toán giữa cuộc đua thì bỏ |
| **Vỡ rồi vẫn đi tiếp** | Thua một nhịp nhưng không thua cả cuộc | Hình phạt làm người chơi muốn bỏ ván thì đổi thành cơ hội gỡ |

**Game không có:** súng hay vật phẩm tấn công, nâng cấp xe bằng tiền, thanh máu bằng số. Sức mạnh đến từ đường chạy và cú phóng.

## 4. Vòng chơi chính

Trong một cuộc đua, người chơi lặp lại chuỗi này vài giây một lần:

```
 Tìm lối ──► Cán nổ ──► Trượt ──► Phóng
    ▲      (lấy hơi)  (dồn hơi)     │
    └── đường trơ dần, tìm lối khác ┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
| --- | --- | --- |
| Tìm lối | Nhìn xem phía trước chỗ nào còn dày bong bóng | Tính toán nhanh |
| Cán nổ | Lái lên bong bóng, hơi đầy lên, xe nhanh dần | Đã tai, đã tay |
| Trượt | Quăng ngang thân xe qua chỗ dày để nổ rộng và dồn hơi | Liều một chút |
| Phóng | Nhả tay, xe vọt đi, húc ai người đó vỡ | Bùng nổ |

### Ba vòng đua, ba cảm giác

| Vòng | Mặt đường | Người chơi phải làm gì |
| --- | --- | --- |
| Vòng đầu | Bong bóng còn nguyên khắp nơi | Làm quen đường, nổ thoả thích |
| Vòng giữa | Lối ngon đã trơ, bong bóng chỉ còn từng mạch | Đọc đường, chọn giữa lối trong ngắn mà trơ và lối ngoài dài mà đầy |
| Vòng cuối | Một cuộn xốp khổng lồ rơi xuống, lăn trước xe dẫn đầu và trải lại cả đường. Nhạc và xe cùng nhanh thêm 6% | Bung hết sức |

![Vòng giữa ở Kho Đêm: đường đã trơ bìa, bong bóng chỉ còn vài mạch](img/vong-giua.jpg)

Về đích, toàn bộ bong bóng còn sót nổ thành một đợt sóng chạy quanh đường đua.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
| --- | --- | --- |
| Bong bóng nổ một lần | Đường đua bị tiêu hao | Cùng một khúc cua, mỗi vòng là một bài toán khác |
| Mạch bong bóng phát sáng | Đường đua bị tiêu hao | Cho người mới thấy lối ngon, cho người giỏi thứ để bám |
| Trượt và phóng | Đã tay | Một thao tác tạo ra cả rủi ro lẫn phần thưởng |
| Húc vỡ đối thủ | Đã tay | Đổi cú phóng thành khoảnh khắc đáng nhớ |
| Hàn vàng | Vỡ rồi vẫn đi tiếp | Vết nứt trở thành lợi thế và thành vẻ đẹp |
| Cuộn xốp vòng cuối | Đường đua bị tiêu hao, đã tay | Kết cuộc đua bằng cao trào |
| Tem vận chuyển | Đường đua bị tiêu hao | Mỗi tem đổi cách người chơi đọc cùng một mặt đường |

## 6. Hệ thống

### 6.1 Bong bóng và hơi

Hơi là nhiên liệu duy nhất. Hết hơi xe chạy 21,5 m/s, đầy hơi chạy 31 m/s. Chạy trên chỗ đã nổ thì hơi xì dần.

| Loại bong bóng | Nhận ra bằng | Tác dụng |
| --- | --- | --- |
| Thường | Trong suốt | Cho hơi |
| Vàng | Màu vàng có hình sao | Gom đủ 10 thì hàn được một vết nứt |
| Dây pháo | Đỏ khoanh trắng | Chạm một đầu là nổ dây chuyền; chạy theo sóng nổ thì đầy hơi |
| Đóng băng | Đá sáu cạnh | Chỉ nổ khi xe đủ đà; cho hơi gấp 1,7 lần |
| Xốp vòng cuối | Óng ánh cầu vồng | Cho hơi gấp 1,3 lần |

**Mạch bong bóng.** Khi đường đã thưa, quãng còn dày sáng lên màu ngọc (Kho Lạnh dùng màu tím cho nổi trên nền trắng). Bám mạch 1,2 giây thì xe nhanh thêm 2,8 m/s.

### 6.2 Trượt và phóng

Trượt làm thân xe quay ngang, vệt nổ rộng và dài hơn. Cú phóng mạnh hay yếu tính theo **số bong bóng nổ được**, không theo thời gian giữ. Trượt qua chỗ trơ thì không dồn được gì.

| Cấp | Bong bóng cần nổ khi trượt qua chỗ dày | Cộng thêm tốc độ | Thời gian phóng |
| --- | --- | --- | --- |
| 1 | Khoảng 100 | 9 m/s | 0,5 giây |
| 2 | Khoảng 240 | 11,5 m/s | 1 giây |
| 3 | Khoảng 400 | 14 m/s | 1,8 giây |

- Phóng cấp 2 và 3 làm nổ luôn một vòng bong bóng quanh xe.
- Trượt nối trượt thì lần sau được dồn sẵn một phần.
- Nhả đúng phách nhạc thì cú phóng dài gấp 1,2 lần.

![Tách Mẻ đang phóng ở Băng Chuyền](img/phong.jpg)

### 6.3 Va chạm, vỡ và hàn vàng

| Tình huống | Kết quả |
| --- | --- |
| Đang phóng mà húc đuôi đối thủ | Đối thủ vỡ, mình được thêm một cú phóng |
| Nhanh hơn hẳn mà húc đuôi | Đối thủ vỡ; riêng màn Đập Hàng phải đang phóng mới tính |
| Chạm nhẹ | Hai xe xô nhau, xe nặng ít bị đẩy hơn |
| Bị húc mạnh, đâm tường mạnh, rơi mạnh xuống chỗ trơ | Nứt một vết |
| Nứt đủ số vết | Vỡ tan, mất 1,35 giây để hàn lại |

Mỗi lần hàn để lại một mạch vàng trên thân. Mỗi mạch vàng cho nhanh thêm 2,5%, tối đa ba mạch, giữ tới hết cuộc đua.

**Để không ai vỡ oan.** Kẻ húc từ phía sau phải được báo trước ít nhất 0,8 giây bằng mũi tên đỏ ở đúng bên nó lao tới. Chưa kịp báo thì cú húc chỉ làm xô và nứt. Vừa bị húc vỡ, người chơi được miễn bị húc vỡ trong 7 giây.

### 6.4 Bay và đáp

Đang bay thì không nổ được bong bóng. Đáp xuống chỗ còn dày: nổ cả mảng và được đẩy tới. Đáp xuống chỗ trơ: khựng lại, rơi mạnh thì nứt. Người chơi phải nhìn chỗ đáp trước khi nhảy.

### 6.5 Bám sát đối thủ

| Việc làm | Phần thưởng |
| --- | --- |
| Núp gió sau xe trước (trong 16 m) | Hơi đầy dần và chạy nhanh hơn |
| Vượt sát mà không chạm | Được ngay 20% hơi |
| Né một cú húc đã báo | Đầy gió để đuổi ngược lại |

Người chạy sau có ít bong bóng hơn, nên ba phần thưởng này giúp họ còn đường lật lại cuộc đua.

### 6.6 Vật trên đường

| Vật | Tác dụng |
| --- | --- |
| Thùng giấy | Húc nát, mất một chút tốc độ |
| Thùng cứng | Vật cản thật, phải né |
| Dốc bìa, gối khí | Hất xe lên không |
| Băng chuyền | Cộng hoặc trừ tốc độ theo chiều chạy |
| Máy đóng dấu | Dập theo nhịp nhạc, có bóng báo trước |
| Băng dính | Làm chậm, không trượt được |
| Băng trơn | Bám kém, trôi dài |
| Quạt gió, thùng xe nghiêng | Đẩy ngang |
| Cổng giờ | Cộng thời gian ở màn Giao Gấp |

Quy ước chung: vật có lợi thì tròn, sáng, có mũi tên hướng tới; vật có hại thì vuông, đỏ hoặc sọc vàng đen.

### 6.7 Tám món đồ

Mỗi món hơn ở một kiểu chạy. Món mới mở theo tổng số sao.

| Món | Mở ở | Số vết nứt thì vỡ | Điểm riêng |
| --- | --- | --- | --- |
| Tách Mẻ | 0 sao | 3 | Cân bằng, mẻ một miếng nên bị trả về kho ba lần |
| Trứng Gà | 2 sao | 2 | Lên ga nhanh nhất, ôm cua gắt, mỏng manh |
| Heo Đất | 5 sao | 4 | Nặng và lì đòn, bẻ lái ì |
| Bóng Đèn | 9 sao | 2 | Tốc độ cao nhất, lên ga chậm |
| Ấm Trà | 14 sao | 3 | Cú phóng dài hơn 22% |
| Bình Hoa | 19 sao | 3 | Thân dài, trượt ngang quét rất rộng |
| Mèo Thần Tài | 25 sao | 3 | Bong bóng vàng ở gần tự nổ |
| Cầu Tuyết | 32 sao | 3 | Dồn hơi khi trượt nhanh nhất |

### 6.8 Mười hai tem

Trước mỗi cuộc đua, người chơi dán hai tem vận chuyển lên thân xe.

| Tem | Mở ở | Được | Đổi lại |
| --- | --- | --- | --- |
| HÀNG NHẸ | 1 sao | Lên ga nhanh hẳn | Bị húc là văng xa |
| GIAO GẤP | 3 sao | Xuất phát đã đầy hơi | Hơi xì nhanh hơn |
| BỌC HAI LỚP | 4 sao | Đỡ hộ vết nứt đầu tiên | Chậm hơn một chút |
| HƠI DƯ | 6 sao | Hơi xì chậm | Cú phóng ngắn hơn |
| HÀN NHANH | 8 sao | Vỡ xong hàn nhanh gấp đôi | – |
| HÀNG NẶNG | 10 sao | Chạm nhẹ người ta cũng nứt | Lên ga ì |
| BÁNH RỘNG | 12 sao | Vệt nổ rộng hơn | Bẻ lái nặng tay |
| TRÁNH NGHIÊNG | 15 sao | Nghiêng, gió, băng trơn nhẹ đi quá nửa | – |
| HÚT VÀNG | 18 sao | Hút bong bóng vàng quanh xe | – |
| THẢ RƠI | 22 sao | Đáp xuống nổ mảng to gấp rưỡi | – |
| DÂY PHÁO | 26 sao | Phóng là nổ một vòng to | – |
| CHIỀU NÀY HƯỚNG LÊN | 30 sao | Bay lâu, đáp luôn êm | – |

Tem không có cái giá thì chỉ mạnh ở đúng loại màn của nó.

![Gara: chọn món đồ và dán tem](img/gara.jpg)

## 7. Tiến trình và độ khó

### 7.1 Sáu kiểu màn

| Kiểu | Số màn | Mục tiêu |
| --- | --- | --- |
| Đua | 12 | Về đích trước năm đối thủ |
| Giao Gấp | 3 | Chạy một mình, qua cổng để cộng giờ |
| Nổ Sạch | 3 | Nổ đủ phần trăm bong bóng trước khi hết giờ |
| Đập Hàng | 3 | Húc vỡ đủ số đối thủ |
| Đừng Đổ Trà | 3 | Về kịp giờ mà trà trong chén còn nhiều |
| Trùm | 6 | Về đích trước trùm |

Mỗi màn có ba điều kiện sao. Ngoài hành trình còn **Xả Stress** (không đối thủ, không giờ, cứ nổ cho đã) và **Đơn Hôm Nay** (một đường đua mới mỗi ngày, lưu kỷ lục).

### 7.2 Hành trình một kiện hàng

Mỗi thế giới có năm màn, đi theo nhịp dễ, khó, nghỉ, khó, trùm. Luật mới luôn xuất hiện một mình ở chỗ an toàn, sau đó mới trộn với luật cũ.

| Thế giới | Mở ở | Luật mới | Năm màn |
| --- | --- | --- | --- |
| 1. Kho Đêm | 0 sao | Thùng giấy, dốc bìa, gối khí | Rời Kệ · Nổ Cho Bằng Hết · Đường Lên Kệ · Húc Nhau Đi · Heo Đất Trùm |
| 2. Băng Chuyền | 4 sao | Băng chuyền, máy đóng dấu | Lên Băng · Đơn Hỏa Tốc · Cộp! Cộp! Cộp! · Đừng Đổ Trà · Máy Băng Keo |
| 3. Thùng Xe Tải | 9 sao | Cả thùng xe nghiêng | Vào Đèo · Xóc Là Húc · Ba Khúc Tay Áo · Trà Trên Đèo · Loa Kéo |
| 4. Kho Lạnh | 14 sao | Băng trơn, bong bóng đóng băng | Quạt Ba Cánh · Máng Trượt · Bông Tuyết · Phá Đá · Tôm Hùm Đông Lạnh |
| 5. Khoang Máy Bay | 18 sao | Nhẹ bẫng, gió ngang | Vòng Số Tám · Đường Băng · Lò Xo Lên Mây · Nhảy Cóc Qua Mây · Máy Hút Bụi |
| 6. Đêm Mở Quà | 23 sao | Dây pháo, trộn mọi luật cũ | Cây Thông · Chuông Pháo · Ông Sao · Tiệc Trà Khuya · Quả Bowling |

Mỗi đường đua có một hình dáng dễ nhớ và đặt ra một câu hỏi. *Cây Thông* là đường hình cây thông, hỏi: châm đầu dây pháo nào để còn chạy theo kịp? *Đường Lên Kệ* leo qua khúc tay áo, hỏi: bay qua khoảng trống hay chạy vòng?

### 7.3 Sáu trùm

Mỗi trùm tấn công vào chính mặt đường. Đòn rơi đúng phách nhạc và báo trước hai phách. Vòng một và hai dồn dần, vòng ba đổi cách đánh.

| Trùm | Đòn | Vòng ba | Cách đối phó |
| --- | --- | --- | --- |
| Heo Đất Trùm | Quét ngang, ăn sạch một dải đường | Quét qua rồi quét lại | Chạy trước mũi heo |
| Máy Băng Keo | Nhả băng dính sau lưng | Hai làn, chừa một khe | Lách khe, để dành cú phóng |
| Loa Kéo | Dộng sóng âm dọc đường | Dộng hai nhịp liền | Đứng trên bong bóng hoặc đang bay |
| Tôm Hùm Đông Lạnh | Đóng băng một khúc sau lưng | Đóng băng cả phía trước | Giữ đà để phá băng, hoặc vượt lên |
| Máy Hút Bụi | Hút hơi của xe gần, nuốt bong bóng | Đầy bụng thì hắt xì, phun trả bong bóng mới lẫn vàng | Phóng để thoát, rồi nhặt phần nó phun ra |
| Quả Bowling | Ngắm rồi lao thẳng, chạm là vỡ | Lăn zích zắc | Nhìn mũi tên đỏ, dạt sang bên kia |

Năm trùm đầu có thể bị húc choáng khi người chơi đang phóng, và rơi vàng. Quả Bowling thì không: trùm cuối là thứ duy nhất trong game không biết vỡ.

### 7.4 Kết quả kiểm tra trên bản chơi thử

Các con số dưới đây do máy lái đo, 24 lượt mỗi màn; đây là số mô phỏng, không phải người chơi thật. Tay lái “mới” phản xạ chậm và run tay, tay lái “giỏi” nhìn xa và biết dồn phóng, tay “nhắm mắt” chỉ lạng đều hai bên mà không nhìn đường.

| Điều cần chứng minh | Kết quả |
| --- | --- |
| Người mới vào cuộc dễ dàng | Có ít nhất một sao ở 93% số lượt trong thế giới 1 và 2 |
| Càng về sau càng khó | Con số đó còn 76% ở thế giới 5 và 6 |
| Nhìn đường phải đáng công | Tổng sao trên 90: nhắm mắt 34, giỏi 63 |
| Trùm cuối khó mà công bằng | Mới thắng 46%, giỏi thắng 92% |
| Màn nào cũng lấy đủ ba sao được | Tay lái giỏi từng đạt ba sao ở cả 30 màn |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- **Người chơi chỉ to bằng cái chén.** Thùng hàng, con mèo, cây thông đều khổng lồ.
- **Mặt đường là nhân vật chính.** Bong bóng còn căng thì trong và bắt sáng, nổ rồi thì nhăn và sẫm, nhìn từ xa vẫn phân biệt được.
- **Khác nhau cả màu lẫn hình.** Loại bong bóng và vật trên đường không bao giờ chỉ khác nhau ở màu.
- **Đồ sứ phải ra đồ sứ.** Tách Mẻ mang men hoa lam kiểu gốm Việt. Vết nứt hiện dần trên men, hàn xong thành mạch vàng sáng.
- **Bóng hình nhận ra ngay.** Mỗi món có một chi tiết động: trà sóng sánh, bóng đèn sáng dần theo tốc độ, mèo vẫy tay nhanh dần.

### 8.2 Ý đồ của từng thế giới

Người chơi thấy các ý này trong cảnh, game không giải thích bằng chữ.

| Thế giới | Màu | Người chơi nhìn thấy | Ý đồ |
| --- | --- | --- | --- |
| Kho Đêm | Xanh két, đèn vàng | Hàng bọc kín đeo thẻ “nhập kho 10 năm”, đồng hồ đứng kim | Nằm yên trong lớp bọc thì an toàn, nhưng chẳng đi đâu |
| Băng Chuyền | Cam, than chì | Thùng nào cũng đóng dấu LOẠI 2, mỗi thùng trượt về một thành phố | Con dấu không quyết định bạn đi đâu |
| Thùng Xe Tải | Tím hoàng hôn | Thùng chằng dây dựa nhau thì đứng, thùng đứng riêng thì đổ | Đường xóc ai cũng nghiêng, đừng đổ một mình |
| Kho Lạnh | Trắng, lam băng | Đồ vật kẹt trong đá, một khối đã nứt toác và trống không | Lớp bọc để lâu sẽ đóng băng, phải đủ đà mới phá được |
| Khoang Máy Bay | Hồng bình minh | La bàn quay tít, thẻ hành lý không ghi nơi đến | Lúc nhẹ nhất cũng là lúc dễ lạc nhất |
| Đêm Mở Quà | Đỏ, vàng, xanh thông | Quà nguyên nơ xếp ngoài rìa, đèn rọi vào chiếc chén hàn vàng | Món được chọn không phải món nguyên vẹn nhất |

Một con mèo đi cùng cả sáu thế giới: ngủ quên trong thùng, bị đóng dấu, ngồi trên vali, run vì lạnh, trôi lơ lửng, rồi về nằm cạnh lò sưởi. Trong mỗi thế giới, năm màn diễn ra ở năm thời điểm khác nhau nên có ánh sáng riêng.

![Kho Lạnh, màn Bông Tuyết](img/kho-lanh.jpg)

![Đêm Mở Quà, màn Cây Thông](img/dem-mo-qua.jpg)

### 8.3 Hiệu ứng hình ảnh (VFX)

| Hiệu ứng | Khi nào | Để làm gì |
| --- | --- | --- |
| Mảnh nhựa bắn, vòng hơi nhỏ | Cán nổ bong bóng | Phản hồi liên tục cho hành động chính |
| Hơi dồn đổi màu và hình theo ba cấp | Đang trượt | Biết lúc nào nên nhả |
| Luồng hơi phụt, vòng xung kích | Phóng | Thấy được sức mạnh |
| Mảnh vỡ theo chất liệu, kèm trà, xu hoặc cánh hoa | Vỡ tan | Mỗi món vỡ một kiểu |
| Mảnh bay về, mạch vàng loé sáng | Hàn lại | Biến thất bại thành khoảnh khắc đẹp |
| Sóng nổ quanh vòng, pháo giấy theo phách | Về đích | Phần thưởng cuối cuộc đua |

### 8.4 Nhạc

Chín bài, mỗi bài một thể loại chọn theo nơi chốn. Tất cả cùng giấu một câu nhạc sáu nốt của Tách Mẻ. Câu nhạc khuyết một nhịp như miệng tách mẻ một miếng, và tiếng bát sứ lấp vào đúng chỗ khuyết. Chỉ ở điệp khúc và bài trùm vòng cuối, câu nhạc mới khép lại trọn vẹn.

| Bài | Nhịp/phút | Thể loại |
| --- | --- | --- |
| Màn hình chính | 92 | Jazz thong thả, chén trà gõ nhịp |
| Kho Đêm | 124 | Nu-disco, marimba dẫn |
| Băng Chuyền | 120 | Trống gãy nhịp, kèn ska |
| Thùng Xe Tải | 140 | Nhạc xe khách Việt: sáo, đàn nguyệt, đàn tranh, đàn bầu, còi xe |
| Kho Lạnh | 172 | Drum and bass trong vắt, celesta, ly thuỷ tinh |
| Khoang Máy Bay | 126 | Bossa pha disco, sáo và huýt sáo |
| Đêm Mở Quà | 156 | Eurobeat, dàn dây, chuông |
| Trùm, trước vòng cuối | 150 | Tango, phong cầm và violin đuổi nhau |
| Trùm, vòng cuối | 150 | Hội samba gõ bằng thùng, chai, chén |

Nhạc là một phần của luật chơi: máy đóng dấu, đòn của trùm và phần thưởng nhả đúng phách đều chạy theo nhịp bài.

### 8.5 Tiếng động (SFX)

| Nhóm | Âm thanh |
| --- | --- |
| Bong bóng | Tiếng nổ giòn, dày lên theo số bong bóng; chuỗi dài thì thêm nốt nhạc leo dần theo giọng của bài |
| Mặt đường | Lăn trên xốp thì rào rào, trên bìa trơ thì khô và thưa: tai cũng biết mình đang đi sai lối |
| Vỡ và hàn | Mỗi chất liệu một tiếng vỡ; hàn vàng nghe ấm |
| Giao diện | Xé phiếu, dán tem, đóng mộc |

## 9. Hướng dẫn người chơi

Game dạy bằng việc làm, mỗi lúc một điều. Chạm một lần ở màn tiêu đề là vào thẳng màn đầu.

| Lúc nào | Game làm gì |
| --- | --- |
| Màn đầu | Ba bước: lái, cán bong bóng để lấy hơi, trượt rồi nhả để phóng. Làm được mới sang bước kế, bỏ qua lúc nào cũng được |
| Cả màn đầu | Không ai húc vỡ được người chơi |
| Lần đầu gặp mạch bong bóng | Một câu nhắc chỉ thẳng vào vệt sáng |
| Vào thế giới mới | Một thẻ hình ngắn giới thiệu luật mới, cuộc đua đứng yên chờ |
| Lần đầu gặp trùm | Một thẻ giới thiệu đòn của trùm |
| Húc hụt ở màn Đập Hàng | Nhắc ngay: phải đang phóng mới vỡ |
| Thua một màn | Phiếu kết quả gợi ý đúng một điều nên thử |

Hướng dẫn tự đổi theo thiết bị: ngón tay, phím hoặc tay cầm. Trợ lái giúp xe tự ôm phần lớn khúc cua, và tắt được khi đã quen.

## 10. Điều khiển và giao diện

| Thao tác | Điện thoại | Bàn phím | Tay cầm |
| --- | --- | --- | --- |
| Lái | Kéo ngón tay sang hai bên | ← → hoặc A D | Cần trái |
| Trượt | Kéo hết cỡ rồi giữ, hoặc đặt thêm ngón thứ hai | Giữ phím cách hoặc Shift | Giữ A |
| Phóng | Nhấc tay | Thả phím | Thả A |
| Tạm dừng | Nút góc trên | Esc hoặc P | Start |

**Giao diện là một tờ vận đơn.** Bản đồ là hành trình gửi hàng, phiếu màn có mã vạch và đường xé, kết quả được đóng mộc: thắng thì “Đã giao”, thua thì “Trả về kho”.

![Bản đồ vận đơn và phiếu của một màn](img/van-don.jpg)

**Trong cuộc đua**, thông tin nằm ở mép trên để chừa chỗ cho ngón tay: hạng, vòng, bản đồ nhỏ, mục tiêu của màn. Hơi là một dải bong bóng căng dần.

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
| --- | --- |
| Hành trình | 30 màn, 6 thế giới, 6 trùm, có cảnh kết |
| Chơi tự do | Xả Stress, Đơn Hôm Nay |
| Món đồ và tem | 8 món, 12 tem |
| Âm nhạc | 9 bài |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt điện thoại (dọc, ngang) và máy tính, chơi được khi không có mạng |
| Không làm | Chơi nhiều người, mua bán trong game, quảng cáo |

### Cái kết

Thắng Quả Bowling, chiếc tách lăn về dưới gốc cây thông, mang theo những mạch vàng của trận cuối. Đèn trên cây sáng dần. Tấm phiếu cuối cùng ghi: *“Mẻ một miếng, vỡ mấy lần, vẫn là món đẹp nhất dưới gốc cây.”* Người về đích mà chưa vỡ lần nào sẽ đọc được một câu khác.

Cả game, người chơi tự tay làm nổ lớp bọc bảo vệ mình để đi nhanh hơn, vỡ, rồi được hàn lại. Cái kết trả lời câu hỏi đặt ra từ kệ hàng đầu tiên: món từng bị trả về vẫn có nơi để về.

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
| --- | --- |
| Hơi | Nhiên liệu có được khi nổ bong bóng, quyết định tốc độ |
| Mạch | Quãng đường còn dày bong bóng khi xung quanh đã trơ |
| Phóng | Cú tăng tốc khi nhả trượt |
| Hàn vàng | Ghép lại sau khi vỡ, để lại mạch vàng trên thân xe |
| Tem | Nhãn dán đổi cách chạy, mỗi cuộc đua chọn hai |
