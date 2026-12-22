# Kẻ Mang Án: Tháp Vương Miện

*Tài liệu thiết kế game · Tuấn (TuanNor) · 12/2026*

![Kẻ Mang Án đỡ trượng của hoàng đế Aurelian trong Sảnh Ngai Vàng](img/bia.jpg)

**Chơi trên trình duyệt:** [tuannor.github.io/ke-mang-an](https://tuannor.github.io/ke-mang-an/)

Tài liệu trình bày thiết kế của toàn game và đi sâu vào khu đầu tiên, Tháp Vương Miện, cũng là khu có trong bản chơi trên web. Các bước ngoặt lớn của cốt truyện được giữ kín để người đọc vẫn có thể chơi trọn vẹn.

## 1. Game trong một trang

| Mục | Nội dung |
|---|---|
| **Ý tưởng** | Một người bị cả thế giới xóa tên đi qua lãnh địa của bảy Đại Tội để tìm lại tên mình. Sau mỗi trận trùm, hắn phải chọn Tha hay Giết |
| **Thể loại** | Hành động nhập vai 2D nhìn ngang, mỗi khu là một bản đồ liền mạch |
| **Người chơi mục tiêu** | Người thích trận trùm khó nhưng công bằng, thích thử nhiều cách ghép vũ khí |
| **Điều khiển** | Bàn phím và chuột, tay cầm, cảm ứng |
| **Quy mô thiết kế** | 7 khu và một khu cuối, 14 vũ khí chia 7 hệ, 49 mini boss, 8 cái kết |
| **Vai trò** | Ý tưởng, game design, tài liệu thiết kế: Tuấn. Lập trình, hình ảnh và âm thanh làm cùng công cụ AI |

**Cảm giác muốn người chơi có.** Bạn là kẻ đột nhập vào cung điện của một vị vua sa ngã. Bạn thắng vì đọc được đối thủ, không phải vì chỉ số cao hơn. Đến khi thắng, bạn lại không chắc mình có quyền phán xét kẻ đang quỳ trước mặt.

**Điểm khác biệt.** Đổi vũ khí là trung tâm của trận đánh. Vũ khí thứ nhất gây hệ lên kẻ địch, vũ khí thứ hai kích nổ hệ đó. Vì vậy câu hỏi khi lập nhân vật là "hai món nào đi với nhau", không phải "món nào mạnh nhất".

## 2. Ba trụ cột

Mọi tính năng phải phục vụ ít nhất một trụ cột và qua được phép thử của trụ cột đó.

| Trụ cột | Ý nghĩa | Phép thử |
|---|---|---|
| **Làm chủ trận đánh** | Thắng nhờ hiểu đối thủ và ra đòn đúng lúc | Trùm nào cũng thắng được bằng đọc đòn, đỡ và né. Chỉ số chỉ làm trận dễ thở hơn |
| **Tự tạo lối đánh** | Mỗi người có một cách ghép vũ khí riêng | Vũ khí nào cũng có ít nhất 4 bạn ghép tạo được phản ứng. Không ô kỹ năng nào chỉ cộng sát thương |
| **Chọn và gánh hậu quả** | Phần thưởng lớn luôn có giá | Cái giá phải nhìn thấy được trước khi chọn |

| Tính năng | Trụ cột | Vì sao có mặt |
|---|---|---|
| Bốn tín hiệu báo đòn | Làm chủ trận đánh | Biến mỗi đòn của địch thành một câu hỏi có lời giải |
| Thanh Thế | Làm chủ trận đánh | Thưởng cho người dám đứng lại đỡ đòn |
| Bảy hệ, mười phản ứng | Tự tạo lối đánh | Cho người chơi lý do đổi vũ khí giữa trận |
| Nộ dùng chung cho hồi máu và Ult | Tự tạo lối đánh, Chọn và gánh | Mỗi lần đầy Nộ là một lần phải chọn |
| Bóng Án | Chọn và gánh hậu quả | Ngã xuống để lại thứ phải quay về đối mặt |
| Tha hoặc Giết | Chọn và gánh hậu quả | Người chơi trả lời câu hỏi của câu chuyện bằng tay mình |
| Cận thần bị bỏ qua sẽ quay lại | Chọn và gánh hậu quả | Đi tắt được, nhưng phòng trùm sẽ đông hơn |

## 3. Vòng chơi

![Vòng chơi của một nhịp giao tranh](img/vong-choi.png)

| Nhịp | Thời lượng | Người chơi làm gì |
|---|---|---|
| Giao tranh | 10 đến 30 giây | Đọc đòn, trả lời, phản công, tiêu Nộ |
| Vùng | 10 đến 20 phút | Tìm đường, hạ mini boss, nhặt Di Vật, đánh thức Chuông Nhỏ |
| Khu | Vài giờ | Quyết định săn hết cận thần hay vào thẳng phòng trùm, rồi chọn Tha hoặc Giết |
| Toàn game | Bảy khu theo thứ tự cố định | Gom mảnh sự thật về cái tên đã mất, đi tới một trong 8 cái kết |

Thứ tự khu cố định vì cốt truyện gieo manh mối theo trình tự. Tự do nằm bên trong từng khu: người chơi chọn đi đường nào, bỏ qua ai và quay lại lúc nào.

## 4. Chiến đấu

### 4.1 Đọc đòn

Mọi đòn của địch thuộc một trong bốn loại. Mỗi loại có **màu, hình và âm thanh riêng**, nên người chơi vẫn phân biệt được khi không nhìn rõ màu hoặc khi tắt tiếng.

![Bốn tín hiệu báo đòn, từ trái sang: đỡ được, phải né, rời vùng, đòn bắt](img/bon-tin-hieu.jpg)

| Tín hiệu | Ý nghĩa | Cách trả lời |
|---|---|---|
| Hình thoi vàng trắng | Đòn đỡ được | Đỡ đúng lúc: địch mất nhiều Thế, người chơi nhận 12 Nộ |
| Dấu chấm than đỏ | Đòn không đỡ được | Lướt hoặc nhảy qua |
| Khung xanh dương | Đòn đánh vào một vùng sàn | Rời khỏi vùng sáng |
| Vòng xanh lục | Đòn bắt | Lướt để thoát |

Vòng tròn quanh tín hiệu đầy dần theo thời gian báo trước, cho biết khi nào đòn ra. Bốn màu này được dành riêng: cảnh nền và trang phục chỉ dùng phiên bản trầm hơn, để tín hiệu luôn nổi nhất trên màn hình.

### 4.2 Cảm giác điều khiển

Game khó vì đối thủ, không khó vì nút bấm. Các con số dưới đây đều nghiêng về phía tha thứ cho người chơi.

| Thao tác | Giá trị | Mục đích |
|---|---|---|
| Nhớ lệnh bấm sớm | 0,16 giây | Bấm sớm một nhịp vẫn ra đòn, không bị nuốt lệnh |
| Nhảy trễ sau khi rời mép | 0,1 giây | Không rơi oan khi chạy sát mép bục |
| Độ cao nhảy | 44 px khi chạm nhẹ, 110 px khi giữ | Điều chỉnh được từng cú nhảy |
| Lướt | 0,18 giây, miễn sát thương suốt cú lướt | Cắt ngang được đòn đánh để thoát thân |
| Đỡ | Cửa sổ 0,25 giây, hồi 0,6 giây | Đủ rộng để học, đủ hẹp để không bấm liên tục |
| Từ bấm tới trúng | Khoảng 0,12 giây với kiếm | Đòn của người chơi luôn nhanh hơn đòn báo trước của địch |

### 4.3 Thanh Thế

Mini boss và trùm có thêm thanh Thế bên dưới thanh máu. Đòn đánh làm mòn Thế, và một lần đỡ thành công mòn 60 điểm. Khi cạn Thế, địch choáng và nhận thêm sát thương trong vài giây.

| | Mini boss khu 1 | Aurelian |
|---|---|---|
| Thế tối đa | 240 | 600, sang giai đoạn hai là 720 |
| Số lần đỡ để phá, nếu chỉ đỡ | 4 | 10 |
| Choáng khi cạn Thế | 4 giây, nhận sát thương ×1,5 | 3 giây, nhận sát thương ×1,3 |
| Không thể phá Thế lại trong | 10 giây | 15 giây |

Thanh Thế làm cho phòng thủ giỏi cũng là một cách tấn công. Người né nhiều vẫn thắng, người dám đỡ thì thắng nhanh hơn.

### 4.4 Nộ: một nguồn, hai cách tiêu

Nộ tăng khi đánh trúng, đỡ và né sát đòn. Nó dùng được cho hai việc:

- **Sám Hối:** tốn 30 Nộ, giữ nút 0,8 giây, hồi 25% máu. Bị đánh trúng giữa chừng thì mất cả Nộ lẫn lượt hồi.
- **Ult:** tốn 100 Nộ, là đòn mạnh nhất của vũ khí đang cầm.

Người chơi luôn phải cân nhắc giữa an toàn lúc này và lợi thế lớn hơn về sau. Bình Thánh Thủy có 2 lượt, đầy lại khi nghỉ, là đường lui cho người chưa kịp tích Nộ.

## 5. Vũ khí và hệ

### 5.1 Mang hai món, đổi ngay trong trận

Người chơi mang một cặp vũ khí và đổi qua lại bất cứ lúc nào. Mỗi món có hai chiêu, một Ult và một cơ chế riêng mở ở cấp 5. Đổi vũ khí sau khi đã đánh trúng ít nhất 3 đòn sẽ được thưởng Nộ, Năng lượng và một hiệu ứng ngắn. Nhờ điều kiện này, đổi liên tục mà không đánh thì không được gì.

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

### 5.2 Vũ khí đầu gây hệ, vũ khí sau kích nổ

![Kích Lửa Thanh Tẩy lên Cận Vệ Bất Khả Sai](img/phan-ung.jpg)

1. Mỗi đòn trúng làm đầy dần biểu tượng hệ cạnh thanh máu của địch, mất khoảng 8 giây đánh liên tục.
2. Khi đầy, địch nhiễm hệ trong 6 giây và chịu tác dụng riêng, ví dụ hệ Băng làm chậm.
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

### 5.3 Giữ cân bằng

- Một phản ứng gây tối đa 2% máu trùm hoặc 5% máu mini boss, và chỉ lặp lại lên cùng mục tiêu sau 8 giây.
- Toàn bộ phần hệ chiếm trung bình khoảng 10% tổng sát thương, cao nhất dưới 17%. Vũ khí và người cầm nó vẫn là phần chính.
- Không kẻ địch nào kháng riêng một hệ, để không cặp vũ khí nào bị loại ngay từ ngoài trận.

## 6. Tiến trình nhân vật

| Hệ thống | Cho người chơi | Nguyên tắc |
|---|---|---|
| Bảy chỉ số | Sức mạnh nền, mua bằng vàng | Không có tỉ lệ chí mạng. Phần thưởng đến từ tình huống: phá Thế, đánh dấu, đâm lưng |
| Cấp vũ khí | Mở dần từng phần của cơ chế riêng | Lên cấp làm vũ khí thú vị hơn chứ không chỉ mạnh hơn |
| Cây kỹ năng | Lướt kép, nhảy đôi, hồi máu nhanh | Chỉ có sinh tồn và di chuyển, không cộng sát thương |
| Di Vật | Lợi ích nhỏ kèm một mảnh truyện | Giới hạn số lượng mang theo, buộc phải chọn |
| Dấu Khắc | Mở lối phụ bằng vũ khí đang sở hữu | Không cần trang bị lại, nên khám phá không làm gián đoạn lối đánh |

Mỗi chỉ số gắn với một khu và được khu đó thử thách. Ví dụ, khu của Kiêu ngạo thử khả năng chịu đòn, còn khu của Đố kỵ phản lại những trạng thái người chơi gây ra.

## 7. Cái chết và lựa chọn

### 7.1 Ngã xuống

Khi ngã, người chơi tỉnh lại ở Chuông Nhỏ gần nhất. Tại chỗ ngã còn lại một **Bóng Án** giữ toàn bộ vàng đang mang. Mỗi lần ngã cũng thêm một bậc Án Khu, giảm 4% máu tối đa và cộng dồn tới 5 bậc. Hạ Bóng Án thì lấy lại vàng và bớt một bậc.

Hình phạt đủ nặng để người chơi thận trọng, nhưng luôn có đường gỡ. Vàng gửi ở Chuông Nhỏ không bao giờ mất. Bóng Án của người ngã trong phòng trùm đứng ở cửa, nên không ai phải đánh nó giữa trận.

### 7.2 Tha hoặc Giết

| | Tha | Giết |
|---|---|---|
| Nhận được | Phước: thiên về phòng thủ và hỗ trợ | Chiếm Đoạt: mạnh hơn khoảng 15% |
| Cái giá | Yếu hơn; có người được tha sẽ quay lại trong hình hài khác | Cộng 2 vào Án tổng, đẩy câu chuyện về những cái kết tối |

Ngoài bảy trùm, mỗi khu còn có một mini boss tự phong ấn chính mình giữa trận. Ở đó, câu hỏi là Tha hay Hủy. Tổng cộng 14 lựa chọn, cùng quyết định ở trận cuối, dẫn tới 8 cái kết.

Không có lựa chọn nào sạch hoàn toàn. Người muốn thiêu hết tội và người muốn chiếm lấy tội đều khuyên bạn Giết, vì hai lý do trái ngược nhau.

## 8. Thế giới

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

## 9. Khu 1: Tháp Vương Miện

Đêm ba cõi nhập làm một, hoàng đế Aurelian ra lệnh khóa cổng và chỉ giữ lại những người "xứng đáng". Bảy năm sau, cả triều đình vẫn đứng im trong tư thế hoàn hảo. Bên ngoài cổng, tiếng gõ cửa chưa bao giờ dừng.

### 9.1 Bản đồ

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

### 9.2 Người bị bỏ qua sẽ quay lại

Ba cận thần giữ ba mảnh của Vương Miện Gãy, thần khí khắc chế Aurelian. Trước cửa phòng trùm có ba ngọn nến, mỗi ngọn còn cháy là một mảnh chưa về tay người chơi.

- Bỏ qua **Sứ Giả Khinh Miệt**: hắn vào giúp Aurelian ở giai đoạn hai.
- Bỏ qua **Họa Sư Hoàn Mỹ**: ông quỳ ở rìa sân và truyền sức cho Aurelian, khiến trùm tạo ra ba phân thân thay vì hai. Đánh ngã ông thì sợi dây đứt.
- Gom đủ cả ba mảnh: đòn thường xuyên được lá chắn của Aurelian, và mỗi lần hắn sơ hở kéo dài thêm 1,5 giây.

Nhờ vậy độ khó của trận trùm do chính người chơi quyết định qua cách khám phá, và ba ngọn nến báo trước điều đó trước khi bước vào.

### 9.3 Bẫy là một phần của cung điện

Khu 1 có gai sàn, tường bắn tên, lưỡi con lắc, sàn sập, dây chuông báo động và tượng có tia nhìn. Bẫy nào cũng báo trước ít nhất nửa giây hoặc nhìn thấy sẵn. Bẫy tác động lên cả quái, nên người chơi có thể đẩy địch vào chính cái bẫy dành cho mình.

## 10. Trận trùm: Aurelian, Hoàng Đế Ngai Vàng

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

## 11. Hình ảnh và âm thanh

![Đài Sám Hối dưới chân Chuông Gọi Tên](img/dai.jpg)

**Hình ảnh.** Thế giới phải đẹp đến mức đáng tiếc, vì mọi thứ xấu xí ở đây từng là một đức tính.

- **Thứ tự ưu tiên:** đọc được đòn, rồi dẫn đường, rồi cảm xúc, rồi mới tới kể chuyện.
- **Mọi cửa kính vẽ cùng một ông vua.** Người chơi hiểu cả tháp chỉ thờ một người mà không cần câu thoại nào.
- **Kẻ địch là người hóa đá.** Bị thương thì họ nứt ra ánh vàng, ngã xuống thì vỡ thành cẩm thạch, vàng lá và kính màu, đúng những chất liệu dựng nên cung điện.
- **Mỗi hệ có một hình riêng:** lửa bay lên, băng rơi, máu nhỏ giọt, chất độc sủi bọt. Nhìn hình cũng nhận ra hệ, không cần dựa vào màu.

![Sảnh Tiệc Đông Cứng, nơi bữa tiệc dừng lại từ bảy năm trước](img/tiec.jpg)

**Âm thanh.** Mỗi tiếng động dựng theo chất liệu của vật: đá khô và ngắn, thép sáng và ngân, kính vỡ thành nhiều hạt nhỏ. Đỡ đòn thành công có tiếng ngân trong nhất game, vì đó là khoảnh khắc đáng thưởng nhất. Bốn tín hiệu báo đòn là bốn âm khác hẳn nhau. Độ vang thay đổi theo phòng: ngoài sân thoáng, trong sảnh sâu.

## 12. Kiểm chứng cân bằng

Độ khó được kiểm bằng người chơi giả lập chạy trên đúng luật của game. Mỗi người chơi giả lập có một xác suất trả lời đúng khi địch ra đòn. Bảng dưới là kết quả với cùng chỉ số và cùng cặp Kiếm và Giáo, mỗi dòng 40 trận.

| Tỉ lệ trả lời đúng đòn | Thắng Aurelian | Thời gian trung bình của trận thắng | Máu còn lại khi thắng |
|---|---|---|---|
| 20% | 15% | 191 giây | 35% |
| 40% | 53% | 173 giây | 48% |
| 60% | 93% | 165 giây | 54% |
| 80% | 98% | 154 giây | 61% |

- **Kỹ năng quyết định kết quả.** Chỉ số không đổi, riêng khả năng đọc đòn đưa tỉ lệ thắng từ 15% lên 98%. Đây là phép thử của trụ cột thứ nhất.
- **Mini boss là bài luyện, không phải bức tường.** Người chơi giả lập ở mức 40% thắng từ 88% đến 100% số trận mini boss, mỗi trận khoảng 26 đến 45 giây.
- **Vũ khí nào cũng đi hết được khu.** Cả 14 vũ khí đều hạ được Aurelian trong mô phỏng.

Người chơi giả lập đo được độ khó tương đối, không đo được cảm giác hồi hộp hay sự nản lòng của người thật.

## 13. Bản chơi trên web

| Hạng mục | Thiết kế toàn game | Bản web |
|---|---|---|
| Bản đồ | 7 khu và khu cuối | Khu 1 trọn vẹn cùng Đài Sám Hối, 12 phòng |
| Vũ khí | 14 | 14. Có thể mượn tất cả ngay từ đầu |
| Hệ và phản ứng | 7 hệ, 10 phản ứng | Đầy đủ |
| Mini boss và trùm | 49 mini boss, 8 trùm | 7 mini boss, Aurelian, và một trận bí mật |
| Cây kỹ năng | 53 ô | 9 ô tiêu biểu |
| Cái kết | 8 | Hai kết của khu 1: Tha hoặc Giết |
| Âm thanh | Tiếng động và nhạc riêng từng khu, từng trùm | Tiếng động |

## Bảng thuật ngữ

| Từ | Nghĩa |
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
