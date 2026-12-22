# Phiên Dịch Bậy
### Game Design Document · Bản portfolio · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/phien-dich-bay](https://tuannor.github.io/phien-dich-bay/). Tài liệu có nói trước các cái kết ở mục 6.

![Lễ dạm ngõ: vua biển chê nhà, người chơi chọn câu để dịch lại cho cô Sáu](img/dich-1.jpg)

## 1. Game này là gì

| | |
|---|---|
| **Một câu** | Bạn phiên dịch cho hai nhà thông gia; dịch thật thì họ lật bàn, dịch bậy thì phải nhớ mình đã bịa gì |
| **Thể loại** | Hài thoại và trí nhớ |
| **Nền tảng** | Trình duyệt, chơi bằng chuột, bàn phím hoặc cảm ứng |
| **Thời lượng** | 5 buổi kể nối tiếp nhau, mỗi buổi 3 đến 4 phút |
| **Người chơi** | Người thích chuyện cười gia đình, chơi được ngay không cần quen game |

**Vai của người chơi.** Bạn là người duy nhất hiểu cả hai bên. Quyền lực đó cũng là gánh nặng: mọi lời nói dối đều do bạn nói, và chỉ bạn biết. Cảm giác cần đạt là vừa buồn cười vừa toát mồ hôi.

**Điểm lạ.** Trong phần lớn game có thoại, chọn xong một câu là xong. Ở đây mỗi câu bịa là một món nợ. Họ sẽ hỏi lại, thường đúng vào lúc bạn vừa kịp quên.

## 2. Trụ cột thiết kế

| Trụ cột | Dùng để quyết định điều gì |
|---|---|
| **Nói dối là một món nợ** | Câu bịa nào quan trọng cũng phải quay lại, hoặc thành câu hỏi, hoặc thành chuyện xảy ra trước mắt |
| **Người chơi biết nhiều hơn nhân vật** | Lời gốc luôn hiện rõ, để người chơi thấy khoảng cách giữa điều được nói và điều mình dịch |
| **Câu nào cũng đáng chọn** | Cả câu thật lẫn câu bịa đều có phản ứng riêng, không có lựa chọn nào chỉ để cho đủ ba |
| **Mỗi buổi một luật dịch mới** | Thao tác luôn là chọn một trong ba câu; thứ thay đổi là lý do để chọn |

## 3. Một lượt dịch

1. Một bên nói. Câu của vua biển là tiếng cá, chỉ người chơi đọc được nghĩa.
2. Ba thẻ câu dịch hiện ra: thường là một câu dịch thật và hai câu bịa, thứ tự xáo trộn.
3. Người chơi chọn trước khi hết giờ. **Hết giờ thì nhân vật lỡ miệng nói thật.**
4. Bên nghe phản ứng. Giận thì thanh "Muốn lật bàn" tăng, vui thì giảm.
5. Vài câu sau, họ hỏi lại: "Hồi nãy cậu nói ảnh làm nghề gì ta?"

Cuối buổi là đoạn **hỏi dồn**: mọi điều đã bịa bị hỏi lại liên tiếp với thời gian ngắn hơn.

## 4. Luật chơi

### 4.1 Muốn lật bàn

Mỗi nhân vật có một thanh riêng từ 0 đến 100. Thanh nào đầy thì người đó lật bàn và buổi lễ tan.

| Lỗi | Mức tăng ở buổi 1 | Vì sao |
|---|---|---|
| Dịch thật một câu xúc phạm | 36 | Phạm ba lần là thua, đủ để người chơi hiểu rằng thật thà không cứu được |
| Trả lời sai điều mình đã bịa | 42 | Nặng nhất, vì trí nhớ là trọng tâm của game |
| Vướng chữ bị nghe được | 34 | Nhẹ hơn một chút, vì đây là luật mới của từng buổi |

Mỗi buổi sau tăng thêm 7% so với buổi 1. Người chơi được phép sai khoảng hai lần ở mỗi bên, đủ để căng mà không phải chơi lại vì một lần lỡ tay.

### 4.2 Trí nhớ

Điều đã bịa được ghi lại và dùng cho tới hết buổi. Khi bị hỏi lại, câu trả lời đúng nằm cạnh **sự thật hoặc một câu bịa khác về cùng chuyện đó**, câu nào nghe cũng hợp lý. Người chơi không suy luận ra được, chỉ có thể nhớ.

Những điều bịa được viết để dễ nhớ bằng hình ảnh: cây chổi là "quyền trượng nữ hoàng", là "ông ngoại cô dâu", hay "thứ quét sạch đại dương".

### 4.3 Lời nói dối thành sự thật

Vài câu bịa có hậu quả nhìn thấy được. Cô Sáu xin hai mươi cây vàng, bạn dịch thành hai mươi con mèo vàng, và lát sau mèo rơi xuống sân thật. Lúc đó bạn phải bịa tiếp để giải thích.

Đây là nguồn hài chính của game: người chơi tự viết ra rắc rối của mình.

### 4.4 Chấm điểm

Số sao dựa vào số lần làm người khác nổi giận: 0 hoặc 1 lần được 3 sao, 2 hoặc 3 lần được 2 sao. Màn kết ghi số câu đã nói dối và số lần nhớ đúng, như một bản thú tội.

## 5. Năm buổi, năm luật

| Buổi | Luật mới | Người chơi phải nghĩ khác đi thế nào |
|---|---|---|
| **1. Lễ dạm ngõ** | Bé Na nghe lóm được vài chữ tiếng cá; câu dịch phải có đủ những chữ đó | Bịa phải khớp với một phần sự thật |
| **2. Đặt tiệc cưới** | Vua biển biết vài chữ tiếng Việt; câu dịch không được chứa chữ cấm | Đọc kỹ từng chữ, kể cả chữ nằm lẫn trong từ khác như "đúng mực" |
| **3. Đám cưới** | Loa phát cho cả hai họ; ghép bài phát biểu từ ba mảnh | Một câu phải vừa lòng hai bên cùng lúc |
| **4. Về thăm đáy biển** | Mỗi chữ tốn hơi; câu dài êm tai hơn nhưng tốn hơi hơn; bấm bong bóng để hít | Cân giữa lịch sự và sống sót |
| **5. Phòng sinh** | Ba người nghe ba phiên bản khác nhau | Nhớ thêm ai đã được nghe điều gì |

**Vì sao một thao tác mà đi được năm buổi.** Người chơi chỉ học cách chơi một lần. Mỗi buổi đặt lên cùng ba thẻ câu một câu hỏi mới: câu này có đủ chữ không, có lọt chữ cấm không, có làm mất lòng bên kia không, có đủ hơi không, và mình đang nói với ai.

![Buổi 4: số bong bóng trên thẻ cho biết câu đó tốn bao nhiêu hơi](img/dich-2.jpg)

**Buổi 4** bỏ đồng hồ đếm giờ và thay bằng thanh hơi. Câu dịch tốn từ 3 đến 24 hơi tuỳ độ dài, mỗi bong bóng bấm trúng trả lại 7. Lần đầu tiên người chơi có việc làm trong lúc nghe.

![Buổi 5: bác sĩ, cô Sáu và vua biển, mỗi người nghe một phiên bản](img/dich-3.jpg)

## 6. Câu chuyện

Năm buổi là một mạch: hai nhà gặp nhau, đặt tiệc, cưới, thăm sui gia, rồi có cháu. Mỗi cái kết trả lời một phần câu hỏi *vì sao người ta không nói thẳng với nhau*.

- **Buổi 1.** Cô Sáu bỗng nói tiếng cá. Cô bán cá ngoài chợ ba mươi năm và hiểu hết từ đầu. Vua biển cũng biết tiếng Việt. Họ để bạn dịch bậy, vì nói thẳng thì đã cãi nhau từ câu đầu.
- **Buổi 3.** Người phiên dịch được mời nói một câu của chính mình, và nhận ra mình chưa từng nói câu nào như vậy.
- **Buổi 4.** Hoàng hậu thú nhận đã tập cười trước gương cả tuần vì sợ gặp bà sui. Lần đầu tiên bạn dịch thẳng, và câu dịch thẳng ấy lại là câu êm nhất.
- **Buổi 5.** Bốn mươi đứa cháu nói được cả hai thứ tiếng. Hai nhà không cần phiên dịch nữa, nên bạn được mời ngồi xuống ăn cơm.

Game bắt đầu bằng việc nói dối để giữ hoà khí và kết thúc ở chỗ không ai cần nói dối.

## 7. Người chơi học bằng cách nào

- **Câu đầu tiên là câu dạy luật.** Vua biển chê nhà nhỏ hơn cái vỏ ốc. Dịch thật thì cô Sáu nổi giận ngay, dịch bậy thì cô mời ngồi.
- **Hậu quả tới trước câu hỏi.** Bịa rằng vua biển làm bác sĩ thì cô Sáu nhờ coi lưng ngay. Người chơi hiểu câu bịa còn sống tiếp, rồi mới bị hỏi lại lần đầu.
- **Luật mới được nói bằng thoại.** Bé Na khoe mới học tiếng cá, còn người phiên dịch chỉ kịp nói: "Chết rồi."
- **Thua thì biết vì sao.** Màn thua nhắc lại đúng câu đã làm hỏng chuyện.

## 8. Hình ảnh và âm thanh

**Hình ảnh** theo hướng rạp cắt giấy: hai nhà đứng hai bên, người phiên dịch luôn kẹt ở giữa. Mỗi buổi một màu chủ đạo: nắng chiều quê, xanh nhà hàng, tím đêm tiệc, lam đáy biển, trắng bệnh viện.

**Mặt nhân vật là bảng thông tin.** Người chơi nhìn mắt và râu để biết mình vừa cứu được hay vừa làm hỏng, trước khi đọc tới thanh giận.

**Âm thanh** dùng giọng bập bẹ theo vần và dấu của câu thoại. Vua biển nói bằng tiếng ục trầm. Khi lộ ra ông biết tiếng Việt, giọng ông đổi sang giọng người.

## 9. Cân bằng độ khó

Độ khó được đo bằng máy chơi thử tự động, mỗi kiểu chơi 60 lượt với từng buổi. Mục tiêu: thật thà không thắng được, nhớ kỹ thì thắng chắc, nhớ được phần lớn thì vẫn có cơ hội tốt.

| Buổi | Chọn bừa | Luôn dịch thật | Nói dối rồi quên | Nhớ được 60% | Nhớ được 85% | Nhớ hết |
|---|---|---|---|---|---|---|
| 1. Lễ dạm ngõ | 0% | 0% | 27% | 72% | 100% | 100% |
| 2. Đặt tiệc cưới | 2% | 0% | 47% | 73% | 100% | 100% |
| 3. Đám cưới | 7% | 0% | 48% | 87% | 100% | 100% |
| 4. Về thăm đáy biển | 0% | 0% | 8% | 72% | 97% | 100% |
| 5. Phòng sinh | 3% | 0% | 3% | 60% | 92% | 100% |

Buổi 3 dễ thở hơn hai bên vì trọng tâm chuyển sang ghép bài phát biểu, làm chỗ nghỉ trước hai buổi cuối. Buổi 5 khó nhất, vì người chơi phải nhớ cả điều đã bịa lẫn người đã nghe.
