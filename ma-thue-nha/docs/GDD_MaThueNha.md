# Ma Thuê Nhà
### Game Design Document · Bản portfolio · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/ma-thue-nha](https://tuannor.github.io/ma-thue-nha/). Tài liệu có nói trước cái kết ở mục 6.

![Mẹ của khách thuê nhìn thấy con ma qua cuộc gọi hình và tưởng là con dâu](img/ma-1.jpg)

## 1. Game này là gì

| | |
|---|---|
| **Một câu** | Bạn là con ma phòng trọ muốn đuổi khách thuê, mà không khách nào sợ ma |
| **Thể loại** | Hài kinh dị đảo vai, dò luật và canh thời điểm |
| **Nền tảng** | Trình duyệt, chơi bằng chuột hoặc cảm ứng |
| **Thời lượng** | 6 khách thuê, mỗi đêm tối đa gần 3 phút |
| **Người chơi** | Người Việt từng ở trọ, thích game ngắn và hài tình huống |

**Vai của người chơi.** Bạn không phải con ma đáng sợ. Bạn là một con ma ba mươi năm tuổi nghề, làm đúng mọi bài bản mà vẫn bị bỏ qua. Cảm giác cần đạt là khoảnh khắc vỡ lẽ: *"À, thì ra nó sợ cái này!"*

**Điểm lạ.** Game kinh dị thường hỏi "làm sao để sống sót qua đêm". Game này đứng ở phía bên kia và hỏi một câu khác: người đang sống trước mặt bạn thật sự sợ điều gì?

## 2. Trụ cột thiết kế

| Trụ cột | Dùng để quyết định điều gì |
|---|---|
| **Nỗi sợ đời thường mạnh hơn ma** | Giữa một trò doạ rùng rợn và một trò đụng tới tiền điện, sóng wifi, người thân, trò thứ hai mới có tác dụng |
| **Đúng lúc quan trọng hơn đúng trò** | Cùng một trò, làm lúc khách ở một mình và làm lúc có người khác nhìn vào cho hai kết quả khác hẳn nhau |
| **Đoán sai cũng phải buồn cười** | Mỗi trò với mỗi khách có lời thoại riêng, nên thử sai vẫn được một câu đùa và một manh mối |
| **Mỗi khách lật lại bài học cũ** | Cách đuổi được người trước thường làm người sau thích ở hơn |

## 3. Một đêm diễn ra thế nào

1. Cô chủ trọ dẫn khách tới. Ba câu thoại giới thiệu tính nết và gài manh mối đầu tiên.
2. Người chơi bấm vào đồ trong phòng để ma quậy. Mỗi trò tốn một ngọn lửa ma.
3. Khách phản ứng bằng lời thoại, nét mặt và thanh "Muốn dọn đi".
4. Người chơi tạo ra lúc có người khác nhìn vào phòng, rồi quậy đúng trò để gây ra **thảm hoạ**.
5. Thanh đầy trước khi trời sáng thì khách dọn đi. Trời sáng trước thì khách vui vẻ ký tiếp hợp đồng.

## 4. Luật chơi

### 4.1 Mười hai trò quậy

| Nhóm | Các trò |
|---|---|
| **Kiểu ma** (5) | Mở cửa kẽo kẹt, hiện trong gương, cho tường chảy máu, khóc ngoài cửa sổ, thò tay dưới gầm giường |
| **Đời thường** (7) | Lật lịch tới mùng một, quay công tơ điện, vặn vòi nhỏ giọt, ăn vụng tủ lạnh, rút wifi, gọi vào điện thoại, gõ tường ầm ầm |

Đồ vật nào bấm được đều có tên trò hiện ra khi rê chuột tới, nên người chơi không phải đoán chỗ bấm. Thứ cần đoán là phản ứng của khách.

### 4.2 Lửa ma

Ma giữ tối đa 3 ngọn lửa, mỗi ngọn cháy lại sau 2,7 giây. Cùng một món đồ phải nghỉ 3,5 giây mới quậy tiếp được.

Ba ngọn vừa đủ cho một chuỗi ngắn, ví dụ gọi điện, chờ người bên kia nhìn, rồi hiện trong gương. Lửa hồi nhanh để người chơi luôn có việc làm, nhưng không đủ nhanh để bấm bừa cả phòng.

### 4.3 Doạ một mình và doạ trước mặt người khác

Khi khách ở một mình, trò trúng nỗi sợ chỉ làm thanh tăng vài phần trăm, cao nhất khoảng 6%. Trò trật thì thanh tụt. Lặp lại cùng một trò thì lần sau chỉ còn 60% tác dụng của lần trước.

Khi **có người khác nhìn vào** (mẹ gọi hình, sếp gọi, cô chủ trọ gõ cửa, đang livestream), trò đúng gây ra thảm hoạ: ống kính kéo lại gần, bảng tên đóng xuống, một đoạn hội thoại ngắn diễn ra và thanh nhảy một lần 15 đến 23%.

Mỗi thảm hoạ chỉ tính đủ một lần. Nhờ vậy người chơi phải đi tìm cái tiếp theo, và nội dung hài được nhìn thấy nhiều hơn.

| Người nhìn vào | Trò của ma | Thảm hoạ |
|---|---|---|
| Mẹ gọi hình | Hiện trong gương | **Ra mắt nàng dâu**: "Ma cũng được, miễn nó chịu lấy con!" |
| Sếp gọi | Tường chảy máu | **Tám mươi trang màu đỏ**: sếp thấy nền đẹp, bắt đổi hết slide |
| Cô chủ trọ tới | Quay công tơ | **Giá điện mới**: từ nay bảy ngàn một ký |
| Đang livestream | Gọi điện thoại | **Cả họ đang coi**: mẹ nhắc mặc quần dài vô |

### 4.4 Sổ tay ma

Cả game có 57 thảm hoạ. Sổ tay ghi lại những cái đã tìm được của từng khách. Số sao cuối màn dựa vào sổ tay chứ không dựa vào tốc độ: từ 60% là 2 sao, từ 80% là 3 sao. Người chơi được khuyến khích chơi lại để xem thêm chuyện, không phải để bấm nhanh hơn.

## 5. Sáu khách thuê

| Khách | Sợ gì | Luật riêng |
|---|---|---|
| **Anh Tí**, sinh viên năm bảy | Tiền điện, mất wifi, mất đồ ăn | Doạ kiểu ma hai lần liền thì anh bật livestream kiếm tiền từ con ma |
| **Cô Hạnh**, kế toán | Số lẻ, sai sổ | Ghi sổ mọi khoản thiệt hại; đủ ba khoản khác nhau thì mời chủ trọ tới tính tiền |
| **Thầy Bảy**, thầy trừ tà dỏm | Sợ ma thật | Nhưng khách của thầy mà thấy ma thì thầy nổi tiếng |
| **Khoa và My**, vợ chồng son | Cãi nhau | Doạ ma là họ ôm nhau chặt hơn; phải gây chuyện để họ đổ thừa cho nhau |
| **Long**, thợ săn ma | Mất người xem | Máy quay bật thì ma là vàng, máy tắt thì anh chỉ là đứa nhát gan |
| **Cụ Bền**, tám mươi tư tuổi | Phải đi viện dưỡng lão | Đảo ngược hoàn toàn: giữ cụ ở lại bằng việc tốt |

**Vì sao xếp theo thứ tự này.** Anh Tí dạy luật gốc: ma không ăn thua, tiền điện mới đáng sợ. Cô Hạnh dạy cách gọi cô chủ trọ một cách có chủ đích. Thầy Bảy đảo luật gốc vì có người sợ ma thật. Khoa và My bắt người chơi tự tạo ra lúc có người nhìn. Long trộn cả hai bằng một máy quay lúc bật lúc tắt. Cụ Bền dùng lại đúng những thao tác cũ cho mục đích ngược lại.

![Màn cuối: ma vẽ hoa lên tường cho cụ Bền](img/ma-2.jpg)

## 6. Câu chuyện

Năm khách đầu kể một chuyện cười lặp lại: ma đuổi được người, rồi nhận hoá đơn tiền phòng của chính mình. Cô chủ trọ không sợ ma, chỉ thấy thêm một người phải đóng tiền.

Khách thứ sáu cho câu chuyện một ý nghĩa khác. Cụ Bền nghe phòng có ma thì mừng: "Có người ở chung là mừng rồi." Con trai cụ muốn đón cụ đi. Mọi trò quậy đổi tên và đổi nghĩa: tường chảy máu thành vẽ hoa, tiếng khóc thành hát ru, ăn vụng tủ lạnh thành dọn cơm.

Giữ được cụ ở lại, con ma nghe câu hỏi mà ba mươi năm không ai hỏi: "Cháu ăn cơm chưa?" Game mở đầu bằng "Phòng này của TÔI" và khép lại bằng việc chia phòng cho một người.

## 7. Người chơi học bằng cách nào

- **Không có màn hướng dẫn riêng.** Khách đầu tiên phản ứng với trò kiểu ma bằng sự dửng dưng, đủ để người chơi đổi hướng.
- **Con ma là người gợi ý.** Khi đoán trúng hoặc trật lần đầu, nó tự nói thành lời: "Ơ… nó không sợ mình?"
- **Khi có người nhìn vào, ma nhắc một lần** rằng đây là lúc đáng quậy nhất.
- **Thua có gợi ý đúng chỗ thiếu.** Game xem người chơi chưa thử điều gì rồi nói đúng điều đó, ví dụ chưa gọi điện thoại lần nào.

## 8. Hình ảnh và âm thanh

**Hình ảnh** theo hướng rạp cắt giấy: nhân vật là những lớp giấy có viền sáng và bóng đổ. Phòng trọ có gạch bông, tường bong lộ gạch, vạch đếm ngày của con ma khắc trên tường. Mỗi khách đổi màu tường và đồ đạc, nhìn là biết đang ở màn nào.

**Ma nổi bật bằng ánh sáng, không bằng máu me.** Quầng xanh ngọc chỉ dành cho ma và đồ vật ma chạm được. Riêng màn cụ Bền, quầng sáng trên đồ vật chuyển sang vàng ấm.

**Âm thanh** đứng về phía đời thường: công tơ quay, vòi nhỏ giọt, máy tính tiền của cô chủ. Nhân vật nói bằng giọng bập bẹ theo đúng vần và dấu của câu thoại, mỗi người một cao độ.

## 9. Cân bằng độ khó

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
