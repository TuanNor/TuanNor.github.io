# Ma Thuê Nhà

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/ma-thue-nha](https://tuannor.github.io/ma-thue-nha/)

![Mẹ của khách thuê nhìn thấy con ma qua cuộc gọi hình và tưởng là con dâu.](img/ma-1.jpg)

## 1. Tóm tắt

- **Là gì:** game hài kinh dị đảo vai. Bạn là con ma phòng trọ muốn đuổi khách thuê, mà không khách nào sợ ma.
- **Người chơi làm gì:** bấm vào đồ trong phòng để ma quậy, đọc phản ứng của khách để tìm ra họ thật sự sợ gì, rồi quậy đúng trò vào lúc có người khác nhìn vào phòng.
- **Bài toán chính:** nỗi sợ đời thường (tiền điện, mất wifi, người thân) mạnh hơn ma, và đúng lúc quan trọng hơn đúng trò.
- **Bản chơi thử:** 6 khách thuê, 12 trò quậy, 57 thảm hoạ để tìm, mỗi đêm tối đa gần 3 phút, chạy trên trình duyệt. Tài liệu có nói trước cái kết ở mục 6.6.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Hài kinh dị đảo vai, dò luật và canh thời điểm |
| Góc nhìn | 2D, một căn phòng trọ nhìn thẳng |
| Nền tảng | Trình duyệt, chơi bằng chuột hoặc cảm ứng |
| Người chơi mục tiêu | Người Việt từng ở trọ, thích game ngắn và hài tình huống |
| Thời lượng | 6 khách thuê, mỗi đêm tối đa 175 giây |
| Game tham chiếu | *Ghost Master* (con ma doạ người sống), *Papers, Please* (mỗi ngày một người mới với luật riêng) |

**Nguồn cảm hứng.** Game kinh dị thường hỏi "làm sao để sống sót qua đêm". Game này đứng ở phía bên kia và hỏi một câu khác: người đang sống trước mặt bạn thật sự sợ điều gì?

### Cảm giác của người chơi (Player Fantasy)

Bạn không phải con ma đáng sợ. Bạn là **một con ma ba mươi năm tuổi nghề, làm đúng mọi bài bản mà vẫn bị bỏ qua.** Cảm giác cần đạt là khoảnh khắc vỡ lẽ: "À, thì ra nó sợ cái này!"

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Nỗi sợ đời thường mạnh hơn ma** | Trò đụng tới tiền điện, sóng wifi, người thân có tác dụng hơn trò rùng rợn | Trò mới chỉ đáng sợ kiểu phim ma mà không đụng tới đời sống thật thì xếp sau |
| **Đúng lúc quan trọng hơn đúng trò** | Cùng một trò, lúc khách một mình và lúc có người nhìn vào cho kết quả khác hẳn | Tính năng thưởng cho bấm nhanh, bấm nhiều thì bỏ |
| **Đoán sai cũng phải buồn cười** | Mỗi trò với mỗi khách có lời thoại riêng | Một trò thử sai mà không có câu đùa và manh mối thì viết thêm thoại |
| **Mỗi khách lật lại bài học cũ** | Cách đuổi được người trước thường làm người sau thích ở hơn | Khách mới chỉ cần lặp lại cách cũ thì đổi luật riêng |

**Game không có:** máu me, hù doạ bất ngờ nhắm vào người chơi, điểm theo tốc độ, màn hướng dẫn riêng.

## 4. Vòng chơi chính

```
 Chủ trọ dẫn khách tới ──► Quậy đồ trong phòng ──► Đọc phản ứng ──► Chờ người khác nhìn vào ──► Thảm hoạ
           ▲                                                                                        │
           └───────── thanh "Muốn dọn đi" đầy: khách dọn đi, khách mới tới; trời sáng trước: chơi lại ◄┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Khách tới | Nghe ba câu thoại giới thiệu tính nết, có gài manh mối đầu tiên | Tò mò |
| Quậy | Bấm vào đồ trong phòng; mỗi trò tốn một ngọn lửa ma | Thử nghiệm |
| Đọc phản ứng | Xem lời thoại, nét mặt và thanh "Muốn dọn đi" | "À" hoặc bật cười |
| Chờ thời cơ | Tạo ra hoặc đợi lúc có người khác nhìn vào phòng | Hồi hộp |
| Thảm hoạ | Quậy đúng trò đúng lúc: một cảnh hài ngắn, thanh nhảy vọt | Sướng |

Thanh đầy trước khi trời sáng thì khách dọn đi. Trời sáng trước thì khách vui vẻ ký tiếp hợp đồng.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Hai nhóm trò: kiểu ma và đời thường | Nỗi sợ đời thường mạnh hơn ma | Người chơi phải đổi hướng khỏi cách doạ quen thuộc |
| Lửa ma và thời gian nghỉ của đồ vật | Đúng lúc quan trọng hơn đúng trò | Không bấm bừa cả phòng được |
| Thảm hoạ khi có người nhìn vào | Đúng lúc quan trọng hơn đúng trò | Một trò đúng lúc bằng mấy trò lúc khách một mình |
| Lời thoại riêng cho từng trò với từng khách | Đoán sai cũng phải buồn cười | Thử sai vẫn có câu đùa và manh mối |
| Luật riêng của từng khách | Mỗi khách lật lại bài học cũ | Không có một cách thắng dùng cho mọi người |
| Sổ tay ma | Đoán sai cũng phải buồn cười | Thưởng cho việc xem hết chuyện, không cho tốc độ |

## 6. Hệ thống

### 6.1 Mười hai trò quậy

| Nhóm | Các trò |
|---|---|
| **Kiểu ma** (5) | Mở cửa kẽo kẹt, hiện trong gương, cho tường chảy máu, khóc ngoài cửa sổ, thò tay dưới gầm giường |
| **Đời thường** (7) | Lật lịch tới mùng một, quay công tơ điện, vặn vòi nhỏ giọt, ăn vụng tủ lạnh, rút wifi, gọi vào điện thoại, gõ tường ầm ầm |

Đồ vật nào bấm được đều có tên trò hiện ra khi rê chuột tới, nên người chơi không phải đoán chỗ bấm. Thứ cần đoán là phản ứng của khách.

### 6.2 Lửa ma

Ma giữ tối đa 3 ngọn lửa, mỗi ngọn cháy lại sau 2,7 giây. Cùng một món đồ phải nghỉ 3,5 giây mới quậy tiếp được.

Ba ngọn vừa đủ cho một chuỗi ngắn, ví dụ gọi điện, chờ người bên kia nhìn, rồi hiện trong gương. Lửa hồi nhanh để người chơi luôn có việc làm, nhưng không đủ nhanh để bấm bừa cả phòng.

### 6.3 Doạ một mình và doạ trước mặt người khác

| Lúc quậy | Tác dụng |
|---|---|
| Khách ở một mình, trò trúng nỗi sợ | Thanh tăng vài phần trăm, cao nhất khoảng 6% |
| Khách ở một mình, trò trật | Thanh tụt |
| Lặp lại cùng một trò | Lần sau chỉ còn 60% tác dụng của lần trước |
| **Có người khác nhìn vào**, trò đúng | Thảm hoạ: ống kính kéo lại gần, bảng tên đóng xuống, một đoạn hội thoại ngắn, thanh nhảy một lần 15–23% |

Mỗi thảm hoạ chỉ tính đủ một lần, nên người chơi phải đi tìm cái tiếp theo và nội dung hài được nhìn thấy nhiều hơn.

| Người nhìn vào | Trò của ma | Thảm hoạ |
|---|---|---|
| Mẹ gọi hình | Hiện trong gương | **Ra mắt nàng dâu**: "Ma cũng được, miễn nó chịu lấy con!" |
| Sếp gọi | Tường chảy máu | **Tám mươi trang màu đỏ**: sếp thấy nền đẹp, bắt đổi hết slide |
| Cô chủ trọ tới | Quay công tơ | **Giá điện mới**: từ nay bảy ngàn một ký |
| Đang livestream | Gọi điện thoại | **Cả họ đang coi**: mẹ nhắc mặc quần dài vô |

### 6.4 Sổ tay ma

Cả game có 57 thảm hoạ. Sổ tay ghi lại những cái đã tìm được của từng khách. Số sao cuối màn dựa vào sổ tay chứ không dựa vào tốc độ: từ 60% là 2 sao, từ 80% là 3 sao. Người chơi được khuyến khích chơi lại để xem thêm chuyện, không phải để bấm nhanh hơn.

### 6.5 Sáu khách thuê

| Khách | Sợ gì | Luật riêng |
|---|---|---|
| **Anh Tí**, sinh viên năm bảy | Tiền điện, mất wifi, mất đồ ăn | Doạ kiểu ma hai lần liền thì anh bật livestream kiếm tiền từ con ma |
| **Cô Hạnh**, kế toán | Số lẻ, sai sổ | Ghi sổ mọi khoản thiệt hại; đủ ba khoản khác nhau thì mời chủ trọ tới tính tiền |
| **Thầy Bảy**, thầy trừ tà dỏm | Sợ ma thật | Nhưng khách của thầy mà thấy ma thì thầy nổi tiếng |
| **Khoa và My**, vợ chồng son | Cãi nhau | Doạ ma là họ ôm nhau chặt hơn; phải gây chuyện để họ đổ thừa cho nhau |
| **Long**, thợ săn ma | Mất người xem | Máy quay bật thì ma là vàng, máy tắt thì anh chỉ là đứa nhát gan |
| **Cụ Bền**, tám mươi tư tuổi | Phải đi viện dưỡng lão | Đảo ngược hoàn toàn: giữ cụ ở lại bằng việc tốt |

### 6.6 Câu chuyện

Năm khách đầu kể một chuyện cười lặp lại: ma đuổi được người, rồi nhận hoá đơn tiền phòng của chính mình. Cô chủ trọ không sợ ma, chỉ thấy thêm một người phải đóng tiền.

Khách thứ sáu cho câu chuyện một ý nghĩa khác. Cụ Bền nghe phòng có ma thì mừng: "Có người ở chung là mừng rồi." Con trai cụ muốn đón cụ đi. Mọi trò quậy đổi tên và đổi nghĩa: tường chảy máu thành vẽ hoa, tiếng khóc thành hát ru, ăn vụng tủ lạnh thành dọn cơm.

![Màn cuối: ma vẽ hoa lên tường cho cụ Bền.](img/ma-2.jpg)

Giữ được cụ ở lại, con ma nghe câu hỏi mà ba mươi năm không ai hỏi: "Cháu ăn cơm chưa?" Game mở đầu bằng "Phòng này của TÔI" và khép lại bằng việc chia phòng cho một người.

## 7. Tiến trình và độ khó

Thứ tự sáu khách là một chuỗi bài học, mỗi người lật lại bài học trước:

| Khách | Dạy điều gì |
|---|---|
| Anh Tí | Luật gốc: ma không ăn thua, tiền điện mới đáng sợ |
| Cô Hạnh | Gọi cô chủ trọ tới một cách có chủ đích |
| Thầy Bảy | Đảo luật gốc: có người sợ ma thật |
| Khoa và My | Người chơi phải tự tạo ra lúc có người nhìn |
| Long | Trộn cả hai bằng một máy quay lúc bật lúc tắt |
| Cụ Bền | Dùng lại đúng những thao tác cũ cho mục đích ngược lại |

### Cân bằng độ khó

Độ khó được đo bằng máy chơi thử tự động, mỗi kiểu chơi 40 đêm với từng khách. Mục tiêu: hiểu luật thì thắng chắc, còn bám vào một cách duy nhất thì không thể thắng.

| Khách | Bấm bừa | Chỉ dùng trò kiểu ma | Chỉ dùng trò đời thường | Hiểu luật |
|---|---|---|---|---|
| Anh Tí | 23% | 0% | 0% | 100%, khoảng 81 giây |
| Cô Hạnh | 15% | 0% | 0% | 100%, khoảng 82 giây |
| Thầy Bảy | 28% | 0% | 0% | 100%, khoảng 70 giây |
| Khoa và My | 38% | 0% | 0% | 100%, khoảng 78 giây |
| Long | 28% | 0% | 0% | 100%, khoảng 68 giây |
| Cụ Bền | 30% | 0% | 0% | 100%, khoảng 60 giây |

Hai cột 0% cho thấy muốn thắng phải kết hợp cả hai nhóm trò với đúng thời điểm. Một đêm dài 175 giây, hơn gấp đôi thời gian cần khi đã hiểu, nên người mới có đủ chỗ để thử sai.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Rạp cắt giấy: nhân vật là những lớp giấy có viền sáng và bóng đổ.
- Phòng trọ có gạch bông, tường bong lộ gạch, vạch đếm ngày của con ma khắc trên tường.
- Ma nổi bật bằng ánh sáng, không bằng máu me: quầng xanh ngọc chỉ dành cho ma và đồ vật ma chạm được.

### 8.2 Ý đồ của từng khách

Mỗi khách đổi màu tường và đồ đạc, nhìn là biết đang ở màn nào. Riêng màn cụ Bền, quầng sáng trên đồ vật chuyển từ xanh ngọc sang vàng ấm: cùng những món đồ ấy, nhưng ma đã chạm vào chúng với một ý khác.

### 8.3 Âm thanh

Âm thanh đứng về phía đời thường: công tơ quay, vòi nhỏ giọt, máy tính tiền của cô chủ. Nhân vật nói bằng giọng bập bẹ theo đúng vần và dấu của câu thoại, mỗi người một cao độ.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Khách đầu tiên | Không có màn hướng dẫn riêng; anh Tí dửng dưng với trò kiểu ma, đủ để người chơi đổi hướng |
| Lần đầu đoán trúng hoặc trật | Con ma tự nói thành lời: "Ơ… nó không sợ mình?" |
| Lần đầu có người nhìn vào | Ma nhắc một lần rằng đây là lúc đáng quậy nhất |
| Khi thua | Game xem người chơi chưa thử điều gì rồi nói đúng điều đó, ví dụ chưa gọi điện thoại lần nào |
| Mọi lúc | Rê chuột lên đồ vật là hiện tên trò |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Cảm ứng |
|---|---|---|
| Xem tên trò | Rê chuột lên đồ vật | – |
| Quậy | Bấm vào đồ vật | Chạm vào đồ vật |

Trên màn hình: ba ngọn lửa ma, thanh "Muốn dọn đi", đồng hồ tới sáng, lời thoại và nét mặt của khách. Sổ tay ma xem được ở màn chọn khách và cuối mỗi đêm, và được lưu lại giữa các lần chơi.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Khách thuê | 6 |
| Trò quậy | 12 (5 kiểu ma, 7 đời thường) |
| Thảm hoạ | 57 |
| Người nhìn vào | Mẹ gọi hình, sếp gọi, cô chủ trọ, livestream, và các tình huống riêng của từng khách |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Trò quậy | Việc ma làm với một đồ vật trong phòng |
| Lửa ma | Thứ ma tiêu để quậy; tối đa 3 ngọn |
| Thanh "Muốn dọn đi" | Đầy trước khi trời sáng thì khách dọn đi |
| Người nhìn vào | Người ngoài phòng đang thấy cảnh trong phòng: qua cuộc gọi, livestream, hay gõ cửa |
| Thảm hoạ | Cảnh hài xảy ra khi quậy đúng trò lúc có người nhìn vào |
| Sổ tay ma | Nơi ghi các thảm hoạ đã tìm được; quyết định số sao |
