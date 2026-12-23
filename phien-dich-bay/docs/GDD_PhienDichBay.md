# Phiên Dịch Bậy

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/phien-dich-bay](https://tuannor.github.io/phien-dich-bay/)

![Lễ dạm ngõ: vua biển chê nhà, người chơi chọn câu để dịch lại cho cô Sáu.](img/dich-1.jpg)

## 1. Tóm tắt

- **Là gì:** game hài thoại và trí nhớ. Bạn phiên dịch cho hai nhà thông gia, nhà cô Sáu bán cá và nhà vua biển: dịch thật thì họ lật bàn, dịch bậy thì phải nhớ mình đã bịa gì.
- **Người chơi làm gì:** mỗi câu thoại chọn một trong ba câu dịch trước khi hết giờ, rồi trả lời đúng khi bị hỏi lại về những điều đã bịa.
- **Bài toán chính:** mỗi câu bịa là một món nợ. Họ sẽ hỏi lại, thường đúng vào lúc bạn vừa kịp quên, và vài lời nói dối còn biến thành sự thật trước mắt.
- **Bản chơi thử:** 5 buổi kể nối tiếp nhau, mỗi buổi 3–4 phút, mỗi buổi một luật dịch mới; chạy trên trình duyệt. Tài liệu có nói trước các cái kết ở mục 6.6.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Hài thoại, trí nhớ |
| Góc nhìn | 2D, hai nhà đứng hai bên, người phiên dịch ở giữa |
| Nền tảng | Trình duyệt, chơi bằng chuột, bàn phím hoặc cảm ứng |
| Người chơi mục tiêu | Người thích chuyện cười gia đình, chơi được ngay không cần quen game |
| Thời lượng | 5 buổi, mỗi buổi 3–4 phút |
| Game tham chiếu | *Papers, Please* (nhớ và đối chiếu dưới áp lực), *Ace Attorney* (bị hỏi dồn về lời khai), *Heaven's Vault* (dịch như một luật chơi) |

**Nguồn cảm hứng.** Trong phần lớn game có thoại, chọn xong một câu là xong. Ở đây mỗi câu bịa còn sống tiếp: nó quay lại thành câu hỏi, hoặc thành chuyện xảy ra trước mắt.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **người duy nhất hiểu cả hai bên**. Quyền lực đó cũng là gánh nặng: mọi lời nói dối đều do bạn nói, và chỉ bạn biết. Cảm giác cần đạt là vừa buồn cười vừa toát mồ hôi.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Nói dối là một món nợ** | Câu bịa nào quan trọng cũng phải quay lại | Câu bịa không bao giờ bị hỏi lại hay gây chuyện thì bỏ hoặc viết lại |
| **Người chơi biết nhiều hơn nhân vật** | Lời gốc luôn hiện rõ | Tính năng che lời gốc khỏi người chơi thì bỏ |
| **Câu nào cũng đáng chọn** | Cả câu thật lẫn câu bịa đều có phản ứng riêng | Một thẻ câu chỉ để cho đủ ba thì viết lại |
| **Mỗi buổi một luật dịch mới** | Thao tác luôn là chọn một trong ba câu; thứ thay đổi là lý do để chọn | Luật mới đòi thao tác mới thì đổi thành một điều kiện trên thẻ câu |

**Game không có:** gõ chữ tự do; câu trả lời suy luận được khi bị hỏi lại (chỉ có thể nhớ); hình phạt chơi lại cả game vì một lần lỡ tay.

## 4. Vòng chơi chính

```
 Một bên nói ──► Ba thẻ câu dịch ──► Chọn trước khi hết giờ ──► Bên nghe phản ứng ──► Vài câu sau bị hỏi lại
      ▲                                                                                          │
      └──────────────────── hết buổi: đoạn hỏi dồn mọi điều đã bịa, rồi sang buổi sau ◄───────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nghe | Đọc lời gốc; câu của vua biển là tiếng cá, chỉ người chơi đọc được nghĩa | Thấy trước rắc rối |
| Chọn | Ba thẻ câu: thường là một câu dịch thật và hai câu bịa, thứ tự xáo trộn | Phân vân, gấp |
| Phản ứng | Giận thì thanh "Muốn lật bàn" tăng, vui thì giảm | Thở phào hoặc toát mồ hôi |
| Bị hỏi lại | "Hồi nãy cậu nói ảnh làm nghề gì ta?" | Cố nhớ |
| Hỏi dồn | Mọi điều đã bịa bị hỏi lại liên tiếp với thời gian ngắn hơn | Căng thẳng, buồn cười |

Hết giờ chọn thì nhân vật lỡ miệng nói thật.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Ghi nhớ điều đã bịa, hỏi lại | Nói dối là một món nợ | Câu bịa còn sống tiếp tới hết buổi |
| Lời nói dối thành sự thật | Nói dối là một món nợ | Người chơi tự viết ra rắc rối của mình |
| Lời gốc hiện rõ | Người chơi biết nhiều hơn nhân vật | Thấy khoảng cách giữa điều được nói và điều mình dịch |
| Phản ứng riêng cho mọi thẻ câu | Câu nào cũng đáng chọn | Chọn câu thật hay câu bịa đều có chuyện để xem |
| Năm luật dịch | Mỗi buổi một luật dịch mới | Một thao tác đi được năm buổi |
| Thanh "Muốn lật bàn" | Nói dối là một món nợ | Cái giá của thật thà và của quên |

## 6. Hệ thống

### 6.1 Muốn lật bàn

Mỗi nhân vật có một thanh riêng từ 0 đến 100. Thanh nào đầy thì người đó lật bàn và buổi lễ tan.

| Lỗi | Mức tăng ở buổi 1 | Vì sao |
|---|---|---|
| Dịch thật một câu xúc phạm | 36 | Phạm ba lần là thua, đủ để người chơi hiểu rằng thật thà không cứu được |
| Trả lời sai điều mình đã bịa | 42 | Nặng nhất, vì trí nhớ là trọng tâm của game |
| Vướng chữ bị nghe được | 34 | Nhẹ hơn một chút, vì đây là luật mới của từng buổi |

Mỗi buổi sau tăng thêm 7% so với buổi 1. Người chơi được phép sai khoảng hai lần ở mỗi bên, đủ để căng mà không phải chơi lại vì một lần lỡ tay.

### 6.2 Trí nhớ

Điều đã bịa được ghi lại và dùng cho tới hết buổi. Khi bị hỏi lại, câu trả lời đúng nằm cạnh sự thật hoặc một câu bịa khác về cùng chuyện đó, câu nào nghe cũng hợp lý. Người chơi không suy luận ra được, chỉ có thể nhớ.

Những điều bịa được viết để dễ nhớ bằng hình ảnh: cây chổi là "quyền trượng nữ hoàng", là "ông ngoại cô dâu", hay "thứ quét sạch đại dương".

### 6.3 Lời nói dối thành sự thật

Vài câu bịa có hậu quả nhìn thấy được. Cô Sáu xin hai mươi cây vàng, bạn dịch thành hai mươi con mèo vàng, và lát sau mèo rơi xuống sân thật. Lúc đó bạn phải bịa tiếp để giải thích. Đây là nguồn hài chính của game.

### 6.4 Năm luật dịch

| Buổi | Luật mới | Người chơi phải nghĩ khác đi thế nào |
|---|---|---|
| **1. Lễ dạm ngõ** | Bé Na nghe lóm được vài chữ tiếng cá; câu dịch phải có đủ những chữ đó | Bịa phải khớp với một phần sự thật |
| **2. Đặt tiệc cưới** | Vua biển biết vài chữ tiếng Việt; câu dịch không được chứa chữ cấm | Đọc kỹ từng chữ, kể cả chữ nằm lẫn trong từ khác như "đúng mực" |
| **3. Đám cưới** | Loa phát cho cả hai họ; ghép bài phát biểu từ ba mảnh | Một câu phải vừa lòng hai bên cùng lúc |
| **4. Về thăm đáy biển** | Mỗi chữ tốn hơi; câu dài êm tai hơn nhưng tốn hơi hơn; bấm bong bóng để hít | Cân giữa lịch sự và sống sót |
| **5. Phòng sinh** | Ba người nghe ba phiên bản khác nhau | Nhớ thêm ai đã được nghe điều gì |

Người chơi chỉ học cách chơi một lần. Mỗi buổi đặt lên cùng ba thẻ câu một câu hỏi mới: câu này có đủ chữ không, có lọt chữ cấm không, có làm mất lòng bên kia không, có đủ hơi không, và mình đang nói với ai.

![Buổi 4: số bong bóng trên thẻ cho biết câu đó tốn bao nhiêu hơi.](img/dich-2.jpg)

**Buổi 4** bỏ đồng hồ đếm giờ và thay bằng thanh hơi. Câu dịch tốn từ 3 đến 24 hơi tuỳ độ dài, mỗi bong bóng bấm trúng trả lại 7. Lần đầu tiên người chơi có việc làm trong lúc nghe.

![Buổi 5: bác sĩ, cô Sáu và vua biển, mỗi người nghe một phiên bản.](img/dich-3.jpg)

### 6.5 Chấm điểm

Số sao dựa vào số lần làm người khác nổi giận: 0 hoặc 1 lần được 3 sao, 2 hoặc 3 lần được 2 sao. Màn kết ghi số câu đã nói dối và số lần nhớ đúng, như một bản thú tội.

### 6.6 Câu chuyện

Năm buổi là một mạch: hai nhà gặp nhau, đặt tiệc, cưới, thăm sui gia, rồi có cháu. Mỗi cái kết trả lời một phần câu hỏi vì sao người ta không nói thẳng với nhau.

- **Buổi 1.** Cô Sáu bỗng nói tiếng cá. Cô bán cá ngoài chợ ba mươi năm và hiểu hết từ đầu. Vua biển cũng biết tiếng Việt. Họ để bạn dịch bậy, vì nói thẳng thì đã cãi nhau từ câu đầu.
- **Buổi 3.** Người phiên dịch được mời nói một câu của chính mình, và nhận ra mình chưa từng nói câu nào như vậy.
- **Buổi 4.** Hoàng hậu thú nhận đã tập cười trước gương cả tuần vì sợ gặp bà sui. Lần đầu tiên bạn dịch thẳng, và câu dịch thẳng ấy lại là câu êm nhất.
- **Buổi 5.** Bốn mươi đứa cháu nói được cả hai thứ tiếng. Hai nhà không cần phiên dịch nữa, nên bạn được mời ngồi xuống ăn cơm.

Game bắt đầu bằng việc nói dối để giữ hoà khí và kết thúc ở chỗ không ai cần nói dối.

## 7. Tiến trình và độ khó

Mỗi buổi thêm một luật dịch (mục 6.4) và mức giận tăng thêm 7% so với buổi trước. Buổi 3 cố ý dễ thở hơn hai bên vì trọng tâm chuyển sang ghép bài phát biểu, làm chỗ nghỉ trước hai buổi cuối. Buổi 5 khó nhất, vì người chơi phải nhớ cả điều đã bịa lẫn người đã nghe.

### Cân bằng độ khó

Độ khó được đo bằng máy chơi thử tự động, mỗi kiểu chơi 60 lượt với từng buổi. Mục tiêu: thật thà không thắng được, nhớ kỹ thì thắng chắc, nhớ được phần lớn thì vẫn có cơ hội tốt.

| Buổi | Chọn bừa | Luôn dịch thật | Nói dối rồi quên | Nhớ được 60% | Nhớ được 85% | Nhớ hết |
|---|---|---|---|---|---|---|
| 1. Lễ dạm ngõ | 0% | 0% | 27% | 72% | 100% | 100% |
| 2. Đặt tiệc cưới | 2% | 0% | 47% | 73% | 100% | 100% |
| 3. Đám cưới | 7% | 0% | 48% | 87% | 100% | 100% |
| 4. Về thăm đáy biển | 0% | 0% | 8% | 72% | 97% | 100% |
| 5. Phòng sinh | 3% | 0% | 3% | 60% | 92% | 100% |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Rạp cắt giấy: hai nhà đứng hai bên, người phiên dịch luôn kẹt ở giữa.
- Mặt nhân vật là bảng thông tin: người chơi nhìn mắt và râu để biết mình vừa cứu được hay vừa làm hỏng, trước khi đọc tới thanh giận.

### 8.2 Ý đồ của từng buổi

| Buổi | Màu chủ đạo |
|---|---|
| Lễ dạm ngõ | Nắng chiều quê |
| Đặt tiệc cưới | Xanh nhà hàng |
| Đám cưới | Tím đêm tiệc |
| Về thăm đáy biển | Lam đáy biển |
| Phòng sinh | Trắng bệnh viện |

### 8.3 Âm thanh

Giọng bập bẹ theo vần và dấu của câu thoại. Vua biển nói bằng tiếng ục trầm; khi lộ ra ông biết tiếng Việt, giọng ông đổi sang giọng người.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Câu đầu tiên | Câu dạy luật: vua biển chê nhà nhỏ hơn cái vỏ ốc. Dịch thật thì cô Sáu nổi giận ngay, dịch bậy thì cô mời ngồi |
| Câu bịa đầu tiên | Hậu quả tới trước câu hỏi: bịa rằng vua biển làm bác sĩ thì cô Sáu nhờ coi lưng ngay. Người chơi hiểu câu bịa còn sống tiếp, rồi mới bị hỏi lại lần đầu |
| Đầu mỗi buổi | Luật mới được nói bằng thoại: bé Na khoe mới học tiếng cá, còn người phiên dịch chỉ kịp nói "Chết rồi." |
| Khi thua | Màn thua nhắc lại đúng câu đã làm hỏng chuyện |

## 10. Điều khiển và giao diện

| Thao tác | Chuột, cảm ứng | Bàn phím |
|---|---|---|
| Chọn câu dịch | Bấm vào thẻ câu | 1, 2, 3 |
| Hít hơi (buổi 4) | Bấm vào bong bóng | – |

Trên màn hình: lời gốc ở trên, ba thẻ câu ở dưới, đồng hồ chọn câu (thanh hơi ở buổi 4), thanh "Muốn lật bàn" của từng nhân vật.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Buổi | 5, kể nối tiếp |
| Luật dịch | 5, mỗi buổi một luật |
| Nhân vật | Nhà cô Sáu, nhà vua biển, bé Na, bác sĩ |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Thẻ câu | Một trong ba câu dịch người chơi chọn |
| Câu bịa | Câu dịch khác với lời gốc; được ghi nhớ tới hết buổi |
| Hỏi lại | Nhân vật hỏi về một điều đã bịa; chỉ trả lời đúng được nếu nhớ |
| Hỏi dồn | Đoạn cuối buổi, mọi điều đã bịa bị hỏi liên tiếp |
| Thanh "Muốn lật bàn" | Mức giận của mỗi nhân vật; đầy thì buổi lễ tan |
| Chữ cấm | Chữ vua biển hiểu được; câu dịch không được chứa (buổi 2) |
| Hơi | Thứ tiêu khi nói ở đáy biển (buổi 4) |
