# Kẻ Mang Án: Tháp Vương Miện

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/ke-mang-an](https://tuannor.github.io/ke-mang-an/)

Bảng tính sát thương và cân bằng: [Bang_Tinh_Ke_Mang_An.xlsx](https://tuannor.github.io/ke-mang-an/docs/Bang_Tinh_Ke_Mang_An.xlsx)

![Kẻ Mang Án đỡ trượng của hoàng đế Aurelian trong Sảnh Ngai Vàng.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game hành động nhập vai 2D nhìn ngang. Một người bị cả thế giới xóa tên đi qua lãnh địa của bảy Đại Tội để tìm lại tên mình; sau mỗi trận trùm, hắn phải chọn Tha hay Giết.
- **Người chơi làm gì:** đọc bốn loại tín hiệu báo đòn để đỡ, né, rời vùng hoặc thoát; mang một cặp vũ khí và đổi qua lại giữa trận; khám phá từng khu liền mạch để quyết định săn cận thần hay vào thẳng phòng trùm.
- **Bài toán chính:** vũ khí thứ nhất gây hệ lên kẻ địch, vũ khí thứ hai kích nổ hệ đó. Câu hỏi khi lập nhân vật là "hai món nào đi với nhau", không phải "món nào mạnh nhất".
- **Bản chơi thử:** khu 1 Tháp Vương Miện trọn vẹn cùng Đài Sám Hối, 14 vũ khí, 7 mini boss, trùm Aurelian và một trận bí mật; chạy trên trình duyệt. Các bước ngoặt lớn của cốt truyện được giữ kín.
- **Nền tảng hướng tới:** PC, bàn phím và chuột, tay cầm; chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Hành động nhập vai 2D nhìn ngang, mỗi khu là một bản đồ liền mạch |
| Góc nhìn | 2D nhìn ngang |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt; bàn phím và chuột, tay cầm, cảm ứng) |
| Người chơi mục tiêu | Người thích trận trùm khó nhưng công bằng, thích thử nhiều cách ghép vũ khí |
| Quy mô thiết kế | 7 khu và một khu cuối, 14 vũ khí chia 7 hệ, 49 mini boss, 8 cái kết |
| Game tham chiếu | *Hollow Knight* (khu liền mạch), *Blasphemous* (thế giới tôn giáo u tối, tội lỗi), *Phantom Blade Zero* và *Dead Cells* (đổi vũ khí giữa trận) |

**Nguồn cảm hứng.** Đổi vũ khí là trung tâm của trận đánh, và lựa chọn sau trận trùm là trung tâm của câu chuyện. Hai thứ đó cùng trả lời một câu hỏi: người chơi muốn trở thành loại người nào khi đã có trong tay sức mạnh để phán xét.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **kẻ đột nhập vào cung điện của một vị vua sa ngã**. Bạn thắng vì đọc được đối thủ, không phải vì chỉ số cao hơn. Đến khi thắng, bạn lại không chắc mình có quyền phán xét kẻ đang quỳ trước mặt.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Làm chủ trận đánh** | Thắng nhờ hiểu đối thủ và ra đòn đúng lúc | Trùm nào cũng thắng được bằng đọc đòn, đỡ và né. Chỉ số chỉ làm trận dễ thở hơn |
| **Tự tạo lối đánh** | Mỗi người có một cách ghép vũ khí riêng | Vũ khí nào cũng có ít nhất 4 bạn ghép tạo được phản ứng. Không ô kỹ năng nào chỉ cộng sát thương |
| **Chọn và gánh hậu quả** | Phần thưởng lớn luôn có giá | Cái giá phải nhìn thấy được trước khi chọn |

**Game không có:** tỉ lệ chí mạng; ô kỹ năng chỉ cộng sát thương; kẻ địch kháng riêng một hệ; lựa chọn đạo đức hoàn toàn sạch.

## 4. Vòng chơi chính

```
 Giao tranh: đọc đòn ──► Vùng: mini boss, Di Vật ──► Khu: săn cận thần hay vào thẳng trùm ──► Tha hoặc Giết
        ▲                                                                                          │
        └─────────────── khu tiếp theo, thêm một mảnh sự thật về cái tên đã mất ◄─────────────────┘
```

![Vòng chơi của một nhịp giao tranh](img/vong-choi.png)

| Nhịp | Thời lượng | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|---|
| Giao tranh | 10 đến 30 giây | Đọc đòn, trả lời, phản công, tiêu Nộ | Tập trung, sướng khi đỡ trúng |
| Vùng | 10 đến 20 phút | Tìm đường, hạ mini boss, nhặt Di Vật, đánh thức Chuông Nhỏ | Tò mò |
| Khu | Vài giờ | Quyết định săn hết cận thần hay vào thẳng phòng trùm, rồi chọn Tha hoặc Giết | Cân nhắc, day dứt |
| Toàn game | Bảy khu theo thứ tự cố định | Gom mảnh sự thật về cái tên đã mất, đi tới một trong 8 cái kết | Muốn biết mình là ai |

Thứ tự khu cố định vì cốt truyện gieo manh mối theo trình tự. Tự do nằm bên trong từng khu: người chơi chọn đi đường nào, bỏ qua ai và quay lại lúc nào.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Bốn tín hiệu báo đòn | Làm chủ trận đánh | Biến mỗi đòn của địch thành một câu hỏi có lời giải |
| Thanh Thế | Làm chủ trận đánh | Thưởng cho người dám đứng lại đỡ đòn |
| Bảy hệ, mười phản ứng | Tự tạo lối đánh | Cho người chơi lý do đổi vũ khí giữa trận |
| Nộ dùng chung cho hồi máu và Ult | Tự tạo lối đánh, Chọn và gánh | Mỗi lần đầy Nộ là một lần phải chọn |
| Bóng Án | Chọn và gánh hậu quả | Ngã xuống để lại thứ phải quay về đối mặt |
| Tha hoặc Giết | Chọn và gánh hậu quả | Người chơi trả lời câu hỏi của câu chuyện bằng tay mình |
| Cận thần bị bỏ qua sẽ quay lại | Chọn và gánh hậu quả | Đi tắt được, nhưng phòng trùm sẽ đông hơn |

## 6. Hệ thống

### 6.1 Đọc đòn

Mọi đòn của địch thuộc một trong bốn loại. Mỗi loại có **màu, hình và âm thanh riêng**, nên người chơi vẫn phân biệt được khi không nhìn rõ màu hoặc khi tắt tiếng.

![Bốn tín hiệu báo đòn, từ trái sang: đỡ được, phải né, rời vùng, đòn bắt](img/bon-tin-hieu.jpg)

| Tín hiệu | Ý nghĩa | Cách trả lời |
|---|---|---|
| Hình thoi vàng trắng | Đòn đỡ được | Đỡ đúng lúc: địch mất nhiều Thế, người chơi nhận 12 Nộ |
| Dấu chấm than đỏ | Đòn không đỡ được | Lướt hoặc nhảy qua |
| Khung xanh dương | Đòn đánh vào một vùng sàn | Rời khỏi vùng sáng |
| Vòng xanh lục | Đòn bắt | Lướt để thoát |

Vòng tròn quanh tín hiệu đầy dần theo thời gian báo trước, cho biết khi nào đòn ra. Bốn màu này được dành riêng: cảnh nền và trang phục chỉ dùng phiên bản trầm hơn, để tín hiệu luôn nổi nhất trên màn hình.

### 6.2 Cảm giác điều khiển

Game khó vì đối thủ, không khó vì nút bấm. Các con số dưới đây đều nghiêng về phía tha thứ cho người chơi.

| Thao tác | Giá trị | Mục đích |
|---|---|---|
| Nhớ lệnh bấm sớm | 0,16 giây | Bấm sớm một nhịp vẫn ra đòn, không bị nuốt lệnh |
| Nhảy trễ sau khi rời mép | 0,1 giây | Không rơi oan khi chạy sát mép bục |
| Độ cao nhảy | 44 px khi chạm nhẹ, 110 px khi giữ | Điều chỉnh được từng cú nhảy |
| Lướt | 0,18 giây, miễn sát thương suốt cú lướt | Cắt ngang được đòn đánh để thoát thân |
| Đỡ | Cửa sổ 0,25 giây, hồi 0,6 giây | Đủ rộng để học, đủ hẹp để không bấm liên tục |
| Từ bấm tới trúng | Khoảng 0,12 giây với kiếm | Đòn của người chơi luôn nhanh hơn đòn báo trước của địch |

### 6.3 Thanh Thế

Mini boss và trùm có thêm thanh Thế bên dưới thanh máu. Đòn đánh làm mòn Thế, và một lần đỡ thành công mòn 60 điểm. Khi cạn Thế, địch choáng và nhận thêm sát thương trong vài giây.

| | Mini boss khu 1 | Aurelian |
|---|---|---|
| Thế tối đa | 240 | 600, sang giai đoạn hai là 720 |
| Số lần đỡ để phá, nếu chỉ đỡ | 4 | 10 |
| Choáng khi cạn Thế | 4 giây, nhận sát thương ×1,5 | 3 giây, nhận sát thương ×1,3 |
| Không thể phá Thế lại trong | 10 giây | 15 giây |

Thanh Thế làm cho phòng thủ giỏi cũng là một cách tấn công. Người né nhiều vẫn thắng, người dám đỡ thì thắng nhanh hơn.

### 6.4 Nộ: một nguồn, hai cách tiêu

Nộ tăng khi đánh trúng, đỡ và né sát đòn. Nó dùng được cho hai việc:

- **Sám Hối:** tốn 30 Nộ, giữ nút 0,8 giây, hồi 25% máu. Bị đánh trúng giữa chừng thì mất Nộ đã tốn. Trong một trận mini boss hoặc trùm chỉ Sám Hối được 3 lần.
- **Ult:** tốn 100 Nộ, là đòn mạnh nhất của vũ khí đang cầm.

Người chơi luôn phải cân nhắc giữa an toàn lúc này và lợi thế lớn hơn về sau. Bình Thánh Thủy có 2 lượt, đầy lại khi nghỉ, là đường lui cho người chưa kịp tích Nộ. Giới hạn 3 lần giữ cho trận trùm luôn có thể thua: hồi máu mua thêm thời gian để học đòn, không thay được việc né đòn.

### 6.5 Mang hai món, đổi ngay trong trận

Người chơi mang một cặp vũ khí và đổi qua lại bất cứ lúc nào. Mỗi món có hai chiêu, một Ult và một cơ chế riêng mở ở cấp 5. Đổi vũ khí sau khi đã đánh trúng ít nhất 3 đòn sẽ được 4 Nộ, 15 Năng lượng và 3 giây gây thêm 20% sát thương, kèm một hiệu ứng riêng của vũ khí vừa cầm lên. Mỗi vũ khí chờ 7 giây mới thưởng lại, nên đổi liên tục mà không đánh thì không được gì.

| Hệ | Vũ khí | Cơ chế riêng |
|---|---|---|
| Thánh | Kiếm Hành Hương | Đánh dấu mục tiêu; vũ khí khác đánh trúng 3 lần thì nổ |
| Thánh | Khiên Thập Tự | Đỡ đòn để tích lực, rồi trả lại bằng một cú phản đòn |
| Hỏa | Giáo Lữ Khách | Ném giáo ghim mục tiêu, khiến nó chịu thêm sát thương |
| Hỏa | Rìu Kho Vô Tận | Tích điểm từng đòn, xả hết trong một nhát |
| Lôi | Vương Trượng Ngai Vàng | Mạnh hơn theo số trạng thái đang có trên mục tiêu |
| Lôi | Cung Dài Thánh Đường | Tên trúng mục tiêu đã đánh dấu 5 lần thì chuông ngân |
| Ám | Phi Đao Khinh Miệt | Dao cắm lại trên người địch, giật nổ cùng lúc |
| Ám | Lưỡi Hư Vô | Mượn trạng thái của vũ khí vừa dùng trước đó |
| Độc | Móc Xích Đầu Bụng | Kéo địch để tích Đói, quật xích để xả |
| Độc | Bẫy Kẹp Bàn Tiệc | Mỗi bẫy bắt trúng làm bẫy sau mạnh hơn |
| Huyết | Kiếm Roi Hoa Hồng | Tích đủ 100 điểm chảy máu thì hoa nở |
| Huyết | Đao Hành Quyết | Càng lâu không trúng đòn thì nhát kết càng nặng |
| Băng | Song Đoản Kiếm Gương Vỡ | Chiêu của vũ khí kia tạo mảnh gương để dùng tiếp |
| Băng | Kim Găm Ru Ngủ | Ru ngủ rồi đâm lưng, hoặc nhường vũ khí khác đánh thức |

### 6.6 Vũ khí đầu gây hệ, vũ khí sau kích nổ

![Kích Lửa Thanh Tẩy lên Cận Vệ Bất Khả Sai](img/phan-ung.jpg)

1. Mỗi đòn trúng làm đầy dần biểu tượng hệ cạnh thanh máu của địch, mất khoảng 8 giây đánh liên tục. Mỗi vũ khí có vòng riêng, nên đổi vũ khí không làm mất phần đã tích.
2. Khi đầy, địch nhiễm hệ trong 8 giây và chịu tác dụng riêng, ví dụ hệ Băng làm chậm.
3. Trong lúc đó, **chiêu** của một vũ khí khác hệ trúng địch sẽ kích phản ứng, nếu hai hệ hợp nhau.

Đòn thường không kích phản ứng, nên người chơi luôn chủ động chọn lúc nổ. Khi vũ khí còn lại đang sẵn sàng kích nổ, biểu tượng hệ nhấp nháy để báo.

![Mười phản ứng hệ, mũi tên đi từ hệ gây trước tới hệ kích sau](img/phan-ung-he.png)

| Phản ứng | Kết quả | Dùng khi |
|---|---|---|
| Tan Băng | Sát thương dồn lớn nhất lên một mục tiêu | Trùm đang choáng |
| Sốc Nhiệt | Sát thương nhỏ, gây choáng | Cần ngắt đòn |
| Nổ Khí Độc | Nổ lan ra xung quanh | Bị vây |
| Nhiễm Trùng | Sát thương rải trong 5 giây | Vừa né vừa gây sát thương |
| Máu Đông | Trói chân mục tiêu | Giữ khoảng cách |
| Sấm Phán Xét | Mòn thêm 60 Thế | Sắp phá Thế |
| Dẫn Điện | Lan sang 2 địch gần nhất | Quái đi theo nhóm |
| Soi Tội | Cộng 10 Nộ | Cần hồi máu hoặc Ult |
| Khát Máu | Kéo dài hiệu ứng đổi vũ khí | Đang trong đà tấn công |
| Lửa Thanh Tẩy | Mục tiêu tiếp tục nhận thêm sát thương | Mở đầu một đợt dồn đòn |

Thứ tự có ý nghĩa: Băng trước Hỏa sau gây sát thương lớn, còn Hỏa trước Băng sau gây choáng. Hai vũ khí cùng hệ không có phản ứng, bù lại tích hệ nhanh hơn 30%.

### 6.7 Sát thương được tính thế nào

> **Sát thương một đòn = Sát thương gốc × Chỉ số × Cấp vũ khí × Tình huống × Buff**

| Thành phần | Cách tính | Ví dụ |
|---|---|---|
| Sát thương gốc | Riêng từng vũ khí, bảng dưới | Kiếm Hành Hương: 9 |
| Chỉ số | 70% theo chỉ số chính, 30% theo chỉ số phụ; càng nhiều điểm thì mỗi điểm thêm càng ít | Chính 11, phụ 9: ×1,31 |
| Cấp vũ khí | +1% mỗi cấp | Cấp 5: ×1,04 |
| Tình huống | Phá Thế ×1,3 lên trùm và ×1,5 lên mini boss, đánh lúc trùm sơ hở ×1,3, chiêu gặp đúng trạng thái | Hạ Kiếm Thánh lên mục tiêu đã đánh dấu: 340% thay vì 240% |
| Buff | Vừa đổi vũ khí: ×1,2 trong 3 giây | |

Không có số ngẫu nhiên và không có chí mạng, nên người chơi luôn đoán trước được đòn của mình.

| Vũ khí | Sát thương gốc | Đòn/giây | Sát thương/giây | Tầm | Vì sao đặt như vậy |
|---|---|---|---|---|---|
| Kiếm Hành Hương | 9 | 1,6 | 14,4 | 2 m | Cơ chế riêng mạnh nên đòn thường nhẹ hơn |
| Giáo Lữ Khách | 11,5 | 1,4 | 16,1 | 3 m | Mốc chuẩn, đánh từ xa hơn kiếm |
| Khiên Thập Tự | 11 | 1,5 | 16,5 | 1,6 m | Chậm mà chắc, sát thương lớn đến sau khi đỡ |
| Vương Trượng Ngai Vàng | 24 | 0,7 | 16,8 | 2,4 m | Đòn nặng nhất, mòn Thế nhanh nhất |
| Rìu Kho Vô Tận | 16,5 | 1,0 | 16,5 | 2,2 m | Đòn thường tích điểm để xả một nhát |
| Kiếm Roi Hoa Hồng | 7,5 | 1,8 | 13,5 | 3,2 m | Tầm dài và nở hoa liên tục nên đòn nhẹ |
| Song Đoản Kiếm Gương Vỡ | 7 | 2,4 | 16,8 | 1,5 m | Đánh sát, nhanh |
| Móc Xích Đầu Bụng | 13 | 1,3 | 16,9 | 3,5 m | Tầm dài nhất nhóm cận chiến |
| Đao Hành Quyết | 9 | 1,4 | 12,6 | 2,2 m | Nhát kết rất nặng nên đòn thường nhẹ nhất |
| Kim Găm Ru Ngủ | 6,5 | 3,0 | 19,5 | 1,2 m | Phải đứng sát nên được bù cao nhất |
| Lưỡi Hư Vô | 9,5 | 1,6 | 15,2 | 2,2 m | Mạnh dần theo vũ khí đi cùng |
| Cung Dài Thánh Đường | 8,5 | 1,4 | 11,9 | 16 m | Đánh từ xa, an toàn |
| Phi Đao Khinh Miệt | 6,5 | 2,0 | 13,0 | 10 m | Đánh từ xa, cắm dao rồi giật nổ |
| Bẫy Kẹp Bàn Tiệc | 8,5 | 1,0 | 8,5 | 1,4 m | Đòn thường yếu, thêm bẫy 11 sát thương |

Mốc chung là 16 sát thương mỗi giây. Vũ khí lệch khỏi mốc để bù cho cơ chế riêng và độ nguy hiểm khi dùng. Thước đo cân bằng là **cả cặp vũ khí trong một trận trùm**, không phải riêng đòn thường.

### 6.8 Giữ cân bằng

- Một phản ứng gây tối đa 2% máu trùm hoặc 5% máu mini boss, và chỉ lặp lại lên cùng mục tiêu sau 8 giây.
- Cặp vũ khí có phản ứng nhận trung bình 4,6% tổng sát thương từ hệ, cao nhất 10,1%. Vũ khí và người cầm nó vẫn là phần chính.
- Vụ nổ của cơ chế riêng gây tối đa 3% máu trùm mỗi lần.
- Không kẻ địch nào kháng riêng một hệ, để không cặp vũ khí nào bị loại ngay từ ngoài trận.

### 6.9 Tiến trình nhân vật

| Hệ thống | Cho người chơi | Nguyên tắc |
|---|---|---|
| Bảy chỉ số | Sức mạnh nền, mua bằng vàng | Không có tỉ lệ chí mạng. Phần thưởng đến từ tình huống: phá Thế, đánh dấu, đâm lưng |
| Cấp vũ khí | Mở dần từng phần của cơ chế riêng | Lên cấp làm vũ khí thú vị hơn chứ không chỉ mạnh hơn |
| Cây kỹ năng | Lướt kép, nhảy đôi, hồi máu nhanh | Chỉ có sinh tồn và di chuyển, không cộng sát thương |
| Di Vật | Lợi ích nhỏ kèm một mảnh truyện | Giới hạn số lượng mang theo, buộc phải chọn |
| Dấu Khắc | Mở lối phụ bằng vũ khí đang sở hữu | Không cần trang bị lại, nên khám phá không làm gián đoạn lối đánh |

Mỗi chỉ số gắn với một khu và được khu đó thử thách. Ví dụ, khu của Kiêu ngạo thử khả năng chịu đòn, còn khu của Đố kỵ phản lại những trạng thái người chơi gây ra.

### 6.10 Ngã xuống

Khi ngã, người chơi tỉnh lại ở Chuông Nhỏ gần nhất. Tại chỗ ngã còn lại một **Bóng Án** giữ toàn bộ vàng đang mang. Mỗi lần ngã cũng thêm một bậc Án Khu, giảm 4% máu tối đa và cộng dồn tới 5 bậc. Hạ Bóng Án thì lấy lại vàng và bớt một bậc.

Hình phạt đủ nặng để người chơi thận trọng, nhưng luôn có đường gỡ. Vàng gửi ở Chuông Nhỏ không bao giờ mất. Bóng Án của người ngã trong phòng trùm đứng ở cửa, nên không ai phải đánh nó giữa trận.

### 6.11 Tha hoặc Giết

| | Tha | Giết |
|---|---|---|
| Nhận được | Phước: thiên về phòng thủ và hỗ trợ | Chiếm Đoạt: mạnh hơn khoảng 15% |
| Cái giá | Yếu hơn; có người được tha sẽ quay lại trong hình hài khác | Cộng 2 vào Án tổng, đẩy câu chuyện về những cái kết tối |

Ngoài bảy trùm, mỗi khu còn có một mini boss tự phong ấn chính mình giữa trận. Ở đó, câu hỏi là Tha hay Hủy. Tổng cộng 14 lựa chọn, cùng quyết định ở trận cuối, dẫn tới 8 cái kết.

Không có lựa chọn nào sạch hoàn toàn. Người muốn thiêu hết tội và người muốn chiếm lấy tội đều khuyên bạn Giết, vì hai lý do trái ngược nhau.

## 7. Tiến trình và độ khó

### Thế giới và tám khu

Ba cõi của thiên thần, ác quỷ và con người đã sụp vào làm một. Một thứ dịch đang xóa tên mọi sinh linh: ai mất tên sẽ mất mặt, rồi mất luôn chính mình. Ở Đài Sám Hối, tiếng chuông đọc tên người chết mỗi giờ để giữ dịch không lên được đồi. Chuông đọc được tên tất cả mọi người, trừ một người vừa tỉnh dậy dưới chân nó.

Bảy Đại Tội từng là bảy người gác giữ bảy đức tính. Mỗi khu cho thấy một đức tính đã hỏng như thế nào.

![Màu chủ đạo của điểm nghỉ trung tâm và tám khu](img/dai-mau.png)

| Khu | Tội và trùm | Điều khu này muốn nói |
|---|---|---|
| 1. Tháp Vương Miện | Kiêu ngạo, Aurelian | Hoàn hảo là khi không ai được phép cử động |
| 2. Hầm Khế Ước | Tham lam, Mammon | Khi mọi thứ có giá, người ta bán cả tên mình |
| 3. Vườn Cấm | Dục vọng, Seraphine | Giữ người mình thương lại cũng là một cách giết họ |
| 4. Thành Phố Gương | Đố kỵ, Invidia | Nhìn đời người khác lâu quá thì quên mặt mình |
| 5. Lò Mổ Yến Tiệc | Phàm ăn, Gulaar | Nuốt để giữ không phải là giữ |
| 6. Chiến Trường Huyết Hận | Phẫn nộ, Kharon | Không ai còn nhớ vì sao mình đang đánh |
| 7. Nghĩa Địa Ngủ Quên | Lười biếng, Somnus | Ngủ cũng là một cách trốn |
| 8. Lõi Hư Vô | Hỗn Độn | Thứ anh săn đuổi là phần anh bỏ lại |

Màu sắc đi từ sáng lạnh ở khu 1, xuống tối nóng ở khu 5, rồi rút dần tới gần như không còn màu ở khu cuối.

### Khu 1: Tháp Vương Miện

Đêm ba cõi nhập làm một, hoàng đế Aurelian ra lệnh khóa cổng và chỉ giữ lại những người "xứng đáng". Bảy năm sau, cả triều đình vẫn đứng im trong tư thế hoàn hảo. Bên ngoài cổng, tiếng gõ cửa chưa bao giờ dừng.

#### Bản đồ

![Sơ đồ Khu 1](img/ban-do-khu-1.png)

**Đường chính** ngắn, rõ và không đòi hỏi vũ khí đặc biệt nào. Người chơi mới luôn tới được phòng trùm. Mọi nhánh rẽ là tự nguyện và trả công bằng vũ khí, Di Vật, hoặc một phòng trùm dễ thở hơn.

| Cách đặt mini boss | Ở khu 1 | Tạo ra cảm giác gì |
|---|---|---|
| Chặn đường | Cận Vệ Bất Khả Sai, Quan Thu Thuế | Bài kiểm tra bắt buộc: đỡ đòn, rồi né đòn |
| Đi tuần | Sứ Giả Khinh Miệt, Ca Nữ Kiêu Hãnh | Bị săn đuổi. Đánh hay tránh là quyền của người chơi |
| Phòng ẩn | Họa Sư Hoàn Mỹ, Thợ Khắc Tượng | Phần thưởng cho người để ý chi tiết |
| Tự phong ấn | Quan Tiếp Tân Đói | Trận đánh dừng lại giữa chừng để hỏi một câu |

![Xưởng Họa Cung Đình, phòng ẩn sau bức chân dung thiếu góc](img/hoa-su.jpg)

**Ví dụ về một phòng ẩn.** Trong hành lang có bức chân dung hoàng đế, khung vàng thiếu một góc. Hai triều thần hóa đá gần đó đều quay mặt về phía bức tranh. Góc khung nằm trong kho đồ tịch thu, với dòng mô tả: "bị tịch thu vì họa sư nộp tranh chưa trọn". Lắp góc khung vào, bức tranh xoay ra thành cửa dẫn tới xưởng của chính họa sư ấy. Câu đố, manh mối và nhân vật cùng kể một chuyện: người không chịu nổi sự dở dang đã tự nhốt mình sau một bức tranh dở dang.

#### Người bị bỏ qua sẽ quay lại

Ba cận thần giữ ba mảnh của Vương Miện Gãy, thần khí khắc chế Aurelian. Trước cửa phòng trùm có ba ngọn nến, mỗi ngọn còn cháy là một mảnh chưa về tay người chơi.

- Bỏ qua **Sứ Giả Khinh Miệt**: hắn vào giúp Aurelian ở giai đoạn hai.
- Bỏ qua **Họa Sư Hoàn Mỹ**: ông quỳ ở rìa sân và truyền sức cho Aurelian, khiến trùm tạo ra ba phân thân thay vì hai. Đánh ngã ông thì sợi dây đứt.
- Gom đủ cả ba mảnh: đòn thường xuyên được lá chắn của Aurelian, và mỗi lần hắn sơ hở kéo dài thêm 1,5 giây.

Nhờ vậy độ khó của trận trùm do chính người chơi quyết định qua cách khám phá, và ba ngọn nến báo trước điều đó trước khi bước vào.

#### Bẫy là một phần của cung điện

Khu 1 có gai sàn, tường bắn tên, lưỡi con lắc, sàn sập, dây chuông báo động và tượng có tia nhìn. Bẫy nào cũng báo trước ít nhất nửa giây hoặc nhìn thấy sẵn. Bẫy tác động lên cả quái, nên người chơi có thể đẩy địch vào chính cái bẫy dành cho mình.

### Trận trùm: Aurelian, Hoàng Đế Ngai Vàng

![Aurelian ngồi lên ngai ở giai đoạn hai, vương miện và bức tường sau lưng đã nứt](img/phase2.jpg)

**Ý tưởng.** Aurelian không cho phép ai đứng ngang mình. Sau mỗi chiêu lớn, hắn dừng lại 3 giây để phô trương. Sự kiêu ngạo là vũ khí của hắn, và cũng là chỗ hở. Người nóng vội lao vào sẽ thua, người biết chờ sẽ thắng.

| Chiêu | Báo hiệu | Lời giải |
|---|---|---|
| Ba Nhát Vương Trượng | Vàng trắng | Đỡ cả ba nhịp; nhát cuối chậm hơn để thử tính kiên nhẫn |
| Bước Chân Uy Nghi | Xanh dương | Lùi khỏi vùng sóng chấn |
| Phán Quyết Thẳng | Đỏ | Nhảy qua tia, hoặc nấp sau cột |
| Quỳ Xuống | Xanh dương | Rời vòng sáng trước khi bị ép chậm |
| Hào Quang Hư Vinh | Vàng trắng | Bản thật sáng và đậm hơn các phân thân |
| Ngai Vàng Tuyệt Đối *(giai đoạn hai)* | Đỏ | Lá chắn chặn đòn thường; dùng chiêu để đánh xuyên |
| Thanh Trừng Khiếm Khuyết *(giai đoạn hai)* | Xanh dương | Cả sàn bị quét, chỉ ô sáng vàng là an toàn |

**Giai đoạn hai** bắt đầu khi còn nửa máu. Vương miện nứt, vòng hào quang sau đầu gãy, vết nứt lan khắp bức tường. Hắn đánh nhanh hơn và dùng thêm hai chiêu mới. Càng mất kiểm soát, hắn càng bám chặt lấy chiếc ngai. Đòn mạnh tới đâu cũng dừng đúng ở mốc nửa máu, nên không ai lỡ mất nửa sau của trận đấu.

**Sau trận,** hắn quỳ xuống. Nếu được tha, hắn gỡ vương miện, tự tay mở cánh cổng đã khóa bảy năm, và người chơi thấy cổng mở thật trên bản đồ. Nếu bị giết, người chơi nhặt vương miện lên và thấy mình phản chiếu trong đó. Ngoài cổng, tiếng gõ vẫn chưa dừng.

### Kiểm chứng cân bằng

Cân bằng được kiểm bằng hai phép thử với người chơi giả lập. Mỗi người chơi giả lập có một xác suất trả lời đúng khi địch ra đòn. Toàn bộ số liệu nằm trong [bảng tính Excel](https://tuannor.github.io/ke-mang-an/docs/Bang_Tinh_Ke_Mang_An.xlsx).

#### Phép thử 1: khu 1 trên bản chơi thử

Đánh Aurelian ngay trong bản chơi thử, cùng chỉ số và cùng cặp Kiếm và Giáo, mỗi dòng 40 trận.

| Tỉ lệ trả lời đúng đòn | Thắng Aurelian | Thời gian trung bình của trận thắng | Máu còn lại khi thắng |
|---|---|---|---|
| 20% | 0% | Không có | Không có |
| 40% | 5% | 84 giây | 21% |
| 50% | 15% | 86 giây | 33% |
| 60% | 47% | 88 giây | 51% |
| 80% | 97% | 95 giây | 63% |

- **Kỹ năng quyết định kết quả.** Chỉ số không đổi, riêng khả năng đọc đòn đưa tỉ lệ thắng từ 0% lên 97%. Đây là phép thử của trụ cột thứ nhất.
- **Mini boss là bài luyện, không phải bức tường.** Ở mức 40%, người chơi giả lập thắng từ 90% đến 100% số trận mini boss, mỗi trận khoảng 18 đến 27 giây.
- **Vũ khí nào cũng đi hết được khu.** Cả 14 vũ khí đều hạ được Aurelian.

#### Phép thử 2: 88 cặp vũ khí với mọi trùm

Một mô hình rút gọn của trận đánh, dùng đúng công thức và bộ chiêu của tài liệu thiết kế, cho cả 88 cặp vũ khí hợp lệ đánh từng trùm hàng trăm trận.

| Trùm | Máu | Sát thương mỗi đòn | Thời gian hạ (người chơi khá) | Người mới thắng | Người chơi khá thắng |
|---|---|---|---|---|---|
| Aurelian | 2.200 | 22 | 102 giây | 47% | 100% |
| Mammon | 2.600 | 24 | 110 giây | 33% | 100% |
| Seraphine | 2.800 | 28 | 97 giây | 73% | 100% |
| Invidia | 3.200 | 33 | 100 giây | 66% | 100% |
| Gulaar | 4.000 | 42 | 105 giây | 80% | 100% |
| Kharon | 3.800 | 38 | 89 giây | 68% | 100% |
| Somnus | 4.400 | 50 | 103 giây | 95% | 100% |
| Hỗn Độn | 6.000 | 40 | 143 giây | 34% | 100% |

"Người mới" né được 68% số đòn, "người chơi khá" né được 82%. Somnus dễ né nhất vì đánh chậm nhất game; bù lại mỗi đòn của hắn đau nhất.

![Độ khó từng trùm theo tỉ lệ né đòn](img/do-kho-trum.png)

![Mỗi cặp vũ khí hạ trùm nhanh hay chậm hơn cặp giữa bảng](img/can-bang-88-cap.png)

- **86 trong 88 cặp nằm trong khoảng 15%** so với cặp giữa bảng. Cặp nhanh nhất hơn 18%, cặp chậm nhất kém 14%, và không cặp nào không thắng nổi.
- **Đổi vũ khí có lợi thật.** Dùng cả hai vũ khí gây nhiều hơn 12% đến 20% sát thương so với cầm mãi cây mạnh hơn, và người càng giỏi càng hưởng nhiều.
- **Không nguồn sát thương nào lấn át.** Đòn thường 31%, chiêu 39%, Ult 15%, cơ chế riêng 13%, phần còn lại là hệ.

Người chơi giả lập đo được độ khó tương đối, không đo được cảm giác hồi hộp hay sự nản lòng của người thật.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

![Đài Sám Hối dưới chân Chuông Gọi Tên](img/dai.jpg)

Thế giới phải đẹp đến mức đáng tiếc, vì mọi thứ xấu xí ở đây từng là một đức tính.

- **Thứ tự ưu tiên:** đọc được đòn, rồi dẫn đường, rồi cảm xúc, rồi mới tới kể chuyện.
- **Mọi cửa kính vẽ cùng một ông vua.** Người chơi hiểu cả tháp chỉ thờ một người mà không cần câu thoại nào.
- **Kẻ địch là người hóa đá.** Bị thương thì họ nứt ra ánh vàng, ngã xuống thì vỡ thành cẩm thạch, vàng lá và kính màu, đúng những chất liệu dựng nên cung điện.
- **Mỗi hệ có một hình riêng:** lửa bay lên, băng rơi, máu nhỏ giọt, chất độc sủi bọt. Nhìn hình cũng nhận ra hệ, không cần dựa vào màu.

![Sảnh Tiệc Đông Cứng, nơi bữa tiệc dừng lại từ bảy năm trước](img/tiec.jpg)

### 8.2 Âm thanh

Mỗi tiếng động dựng theo chất liệu của vật: đá khô và ngắn, thép sáng và ngân, kính vỡ thành nhiều hạt nhỏ. Đỡ đòn thành công có tiếng ngân trong nhất game, vì đó là khoảnh khắc đáng thưởng nhất. Bốn tín hiệu báo đòn là bốn âm khác hẳn nhau. Độ vang thay đổi theo phòng: ngoài sân thoáng, trong sảnh sâu.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Mọi đòn của địch | Một trong bốn tín hiệu, mỗi loại có màu, hình và âm thanh riêng; vòng tròn quanh tín hiệu đầy dần tới lúc đòn ra |
| Mini boss chặn đường đầu tiên | Cận Vệ Bất Khả Sai dạy đỡ đòn, Quan Thu Thuế dạy né đòn |
| Khi vũ khí còn lại sẵn sàng kích nổ | Biểu tượng hệ trên kẻ địch nhấp nháy |
| Trước cửa phòng trùm | Ba ngọn nến báo còn bao nhiêu mảnh Vương Miện Gãy chưa lấy, tức trận trùm sẽ khó tới đâu |
| Đường chính | Ngắn, rõ, không cần vũ khí đặc biệt; người chơi mới luôn tới được phòng trùm |

## 10. Điều khiển và giao diện

Game khó vì đối thủ, không khó vì nút bấm. Người chơi điều khiển bằng bàn phím và chuột, tay cầm, hoặc cảm ứng trên bản web; các thông số cảm giác tay ở mục 6.2.

Trên màn hình: thanh máu, thanh Nộ, hai ô vũ khí đang mang, số lượt Bình Thánh Thủy, số lần Sám Hối còn lại khi vào trận lớn; trên kẻ địch mạnh có thêm thanh Thế và hai biểu tượng hệ đang tích.

## 11. Phạm vi

| | Bản chơi thử | Thiết kế toàn game |
|---|---|---|
| Bản đồ | Khu 1 trọn vẹn cùng Đài Sám Hối, 12 phòng | 7 khu và khu cuối |
| Vũ khí | 14. Có thể mượn tất cả ngay từ đầu | 14 |
| Hệ và phản ứng | Đầy đủ | 7 hệ, 10 phản ứng |
| Mini boss và trùm | 7 mini boss, Aurelian, và một trận bí mật | 49 mini boss, 8 trùm |
| Cây kỹ năng | 9 ô tiêu biểu | 53 ô |
| Cái kết | Hai kết của khu 1: Tha hoặc Giết | 8 |
| Âm thanh | Tiếng động | Tiếng động và nhạc riêng từng khu, từng trùm |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| **Thế** | Sức đứng vững của mini boss và trùm. Cạn thì choáng |
| **Nộ** | Năng lượng tích khi giao tranh, dùng để hồi máu hoặc tung Ult |
| **Hệ** | Thuộc tính của vũ khí: Thánh, Hỏa, Lôi, Ám, Độc, Huyết, Băng |
| **Phản ứng** | Hiệu ứng nổ ra khi hai hệ hợp nhau gặp nhau trên một mục tiêu |
| **Ult** | Đòn mạnh nhất của mỗi vũ khí |
| **Án Khu, Án tổng** | Gánh nặng cộng thêm khi ngã xuống, và tổng gánh nặng ảnh hưởng tới cái kết |
| **Bóng Án** | Cái bóng ở lại chỗ người chơi ngã, giữ số vàng đang mang |
| **Chuông Nhỏ** | Điểm nghỉ, hồi máu, gửi vàng và nâng cấp |
| **Dấu Khắc** | Dấu trên tường, mở lối bằng vũ khí người chơi đang sở hữu |
| **Di Vật** | Món đồ của mini boss, cho lợi ích nhỏ và kể một mảnh truyện |
