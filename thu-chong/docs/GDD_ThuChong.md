# Thu Chồng
### Game Design Document · Tuấn (TuanNor) · 12/2026

![Thu Chồng: bốn nhạc công vây quanh boss Kẻ Xóa Băng trên một cuộn băng khổng lồ](img/bia.jpg)

> **Đánh một mình, thành cả ban nhạc.** Cứ 8 giây, bản thu của chính người chơi ở lại đánh boss cùng họ. Trận đấu kết thúc cũng là lúc bài nhạc hoàn thành.

---

## 1. Tổng quan

| | |
|---|---|
| **Ý tưởng chính** | Đánh boss theo nhịp bằng cách thu chồng nhiều lớp chính mình lên một vòng nhạc |
| **Thể loại** | Hành động theo nhịp, đấu boss |
| **Nền tảng** | Trình duyệt web, điện thoại và máy tính |
| **Điều khiển** | Di chuyển và một nút đánh. Cảm ứng hai ngón cái hoặc bàn phím |
| **Thời lượng** | Một trận khoảng 1 đến 1,5 phút |
| **Ngôn ngữ** | Tiếng Việt, tiếng Anh |
| **Người chơi hướng tới** | Người thích game hành động ngắn, thích nhạc nhưng chưa quen game nhịp điệu |

**Điểm khác biệt.** Phần lớn game nhịp điệu đưa sẵn một bài nhạc và chấm xem người chơi theo kịp đến đâu. Trong Thu Chồng, bài nhạc chưa tồn tại khi trận đấu bắt đầu. Mỗi nhát đánh trúng nhịp mở tiếng cho một phách, mỗi vòng thêm một nhạc cụ. Chơi hay thì bài nhạc đầy đặn, chơi hụt thì bài nhạc có lỗ hổng, và cả hai đều do người chơi tạo ra.

---

## 2. Trải nghiệm hướng tới và trụ cột

**Lời hứa với người chơi:** *"Cả ban nhạc này là mình."*

| Trụ cột | Ý nghĩa | Dùng để quyết định thế nào |
|---|---|---|
| **Một nút, một nhịp** | Mỗi tiếng mõ là một lần đánh | Không thêm nút hay chuỗi phím. Bốn nhạc cụ dùng chung một thao tác, chỉ khác tác dụng |
| **Quá khứ là đồng đội** | Người chơi phối hợp với chính mình ở các vòng trước | Mọi thứ đã thu được lặp lại đúng như cũ, kể cả chỗ đứng và lỗi |
| **Đánh ra nhạc** | Trận đấu và bài nhạc là một | Sát thương và âm thanh luôn đi cùng nhau. Mất một bản thu thì mất cả sức đánh lẫn một lớp nhạc |

---

## 3. Vòng lặp chính

| Nhịp | Thời lượng | Người chơi làm gì |
|---|---|---|
| Một phách | 0,5 giây | Đánh đúng lúc, giữ vị trí hoặc né đạn |
| Một vòng nhạc | 8 giây (16 phách) | Thu một nhạc cụ, đọc đòn của boss, chọn dải băng cho vòng sau |
| Một trận | 1 đến 1,5 phút | Dựng đủ ban nhạc, giữ các bản thu, hạ boss rồi nghe lại bài của mình |

![Bốn vòng đầu: từ một mình với trống đến đủ bốn nhạc cụ](img/vong-1-4.jpg)

Bốn vòng đầu có thứ tự cố định: trống, bass, guitar, sáo. Mỗi vòng dạy đúng một vai mới trong khi các vai đã học tiếp tục chạy quanh người chơi.

**Khoảnh khắc quan trọng nhất nằm ở giây thứ 8.** Người chơi vừa cầm bass lên thì thấy một bóng người lặp lại từng bước chân và từng nhát trống của mình. Luật cốt lõi của game được giải thích trọn vẹn bằng hình ảnh đó, không cần một màn hướng dẫn riêng. Vòng nhạc được giữ ngắn, 8 giây, để khoảnh khắc này đến thật sớm.

---

## 4. Luật chơi

### 4.1 Đánh theo nhịp

Nhạc chạy ở 120 nhịp mỗi phút, mỗi phách cách nhau 0,5 giây.

| Kết quả | Độ lệch so với phách | Tác dụng |
|---|---|---|
| **Chuẩn** | Trong 65 mili giây | Sát thương ×1,25, phách đó có tiếng |
| **Hơi sớm, Hơi trễ** | Trong 150 mili giây | Sát thương ×1, phách đó có tiếng |
| **Lệch** | Ngoài 150 mili giây | Sát thương ×0,35, phách đó câm |

Khoảng bấm trúng rộng 0,3 giây trên mỗi phách 0,5 giây. Game dành cho cả người chưa quen nhịp, nên đánh lệch vẫn gây sát thương. Cái giá thật sự nằm ở bài nhạc: phách bị lệch trở thành một khoảng lặng, và khoảng lặng đó quay lại ở mọi vòng sau.

### 4.2 Bản thu

Hết mỗi vòng nhạc, toàn bộ những gì người chơi vừa làm trở thành một bản thu. Bản thu có ba tính chất:

- **Lặp lại nguyên vẹn** đường đi, chỗ đứng và các nhát đánh, vòng nào cũng vậy.
- **Đánh thật.** Bản thu gây sát thương, dựng khiên và hồi máu như người chơi.
- **Không bị đạn thường làm hại.** Chỉ đòn nam châm của boss phá được nó (mục 5.2).

Vì bản thu không biết thích nghi, chỗ đứng của người chơi lúc này chính là đội hình của các vòng sau. Mỗi bước đi vừa để né đòn trước mắt, vừa để sắp đặt cho tương lai.

### 4.3 Bốn nhạc cụ

| Nhạc cụ | Vai trò | Sát thương | Tầm | Tác dụng riêng |
|---|---|---|---|---|
| **Trống** | Đánh gần | 10 | 84 | Mạnh nhất, nhưng phải đứng trong vùng nguy hiểm |
| **Bass** | Che chắn | 3 | 92 | Dựng khiên bán kính 50 trong 0,42 giây, chặn đạn cho mọi người đứng trong đó |
| **Guitar** | Bắn xa | 5 | Cả sân | An toàn, luôn trúng dù boss ở đâu |
| **Sáo** | Hồi phục | 2 | Cả sân | Hồi 2 máu cho người chơi mỗi phách trúng |

*Đơn vị khoảng cách: sân đấu là hình tròn bán kính 168, boss có bán kính 32.*

Bốn vai được chọn để bù cho nhau. Trống cần được bass che, guitar và sáo giữ nhịp độ khi trống phải lùi ra. Khiên và hồi máu chỉ có tác dụng khi đánh trúng nhịp, nên một bản bass thu cẩu thả sẽ để hở đúng những phách bị lệch.

### 4.4 Hòa âm

Khi nhiều nhạc cụ đánh trúng boss trong **cùng một phách**, mỗi nhạc cụ từ cái thứ hai trở đi cộng thêm 4 sát thương.

> **Ví dụ.** Cả bốn nhạc cụ cùng trúng một phách, đều ở mức thường: 10 + 3 + 5 + 2 = 20, cộng hòa âm 3 × 4 = 12, tổng cộng **32**. Đánh rời từng phách thì chỉ được 20.

Hòa âm nối hai lớp của game lại với nhau. Muốn có nó, người chơi phải đánh trúng những phách mà các bản thu cũng đánh trúng, và các bản thu đó phải đang đứng đủ gần boss. Từ ba nhạc cụ trở lên, sân đấu bừng lên các tia màu tỏa ra từ boss.

### 4.5 Thu đè

Từ vòng thứ năm, bốn dải băng đã đầy. Muốn thu tiếp thì phải thu đè lên một dải cũ, và người chơi chọn dải nào bằng cách chạm vào nó.

- Trong vòng thu đè, bản cũ của nhạc cụ đó biến mất. Người chơi đánh thay chỗ của nó.
- Nếu không chọn, game ưu tiên dải băng đã bị phá, sau đó đến nhạc cụ đang cầm.

Thu đè là cách sửa lỗi, đổi đội hình và thay thế bản thu đã mất. Mỗi lần thu đè tốn trọn một vòng nhạc, nên câu hỏi luôn là: *dải nào đang kéo cả ban nhạc xuống?*

---

## 5. Boss: Kẻ Xóa Băng

Kẻ Xóa Băng là một thùng loa đội nam châm. Trong đời thật, nam châm xóa được băng từ. Boss vì thế tấn công đúng thứ quý nhất của người chơi: những gì họ đã thu.

### 5.1 Đòn đánh rơi đúng phách

Mọi đòn đều gắn với một phách cố định trong vòng nhạc. Người chơi học boss giống như học một bài hát: nghe vài vòng là đoán được đòn kế tiếp.

![Lịch ra đòn của boss trong một vòng nhạc 16 phách](img/phach-boss.png)

| Đòn | Báo trước | Tác dụng | Xuất hiện từ | Cách xử lý |
|---|---|---|---|---|
| **Đạn tỏa** | Màng loa phồng lên | 10 máu mỗi viên. 5 viên ở vòng đầu, mỗi vòng thêm 1, tối đa 12 | Nửa sau vòng 1 | Lách qua khe, dùng khiên |
| **Đạn nhắm** | Mắt loa nhìn theo người chơi | 10 máu mỗi viên. 1 viên, tăng lên 3 viên xòe quạt từ vòng 3 | Vòng 1 | Di chuyển ngang |
| **Cú dậm** | Vùng đỏ lan dần trong 1 giây | 18 máu trong bán kính 92 | Vòng 2 | Rời khỏi vùng đỏ |
| **Nam châm** | Đường sức từ nối boss với mục tiêu trong 2 giây | Phá một bản thu | Vòng 5 | Mục 5.2 |

Tầm của cú dậm (92) lớn hơn tầm của trống (84). Người cầm trống luôn phải rời vị trí mạnh nhất ở cuối vòng, nên một bản trống tốt là bản biết lúc nào nên lùi.

![Ba đòn chính: đạn tỏa, cú dậm và nam châm](img/don-boss.jpg)

### 5.2 Nam châm: đòn đánh vào ký ức

Nam châm bay chậm về phía một bản thu. Người chơi có ba lựa chọn:

| Lựa chọn | Kết quả |
|---|---|
| Để khiên bass che bản thu | Đỡ được, không mất gì. Khiên của bản bass đã thu cũng tính |
| Lấy thân mình chắn | Đỡ được, mất 15 máu |
| Bỏ mặc | Bản thu vỡ. Nhạc mất một lớp cho tới khi thu lại |

Đây là đòn duy nhất không nhắm vào người chơi, và cũng là đòn khiến họ phải lao vào chỗ nguy hiểm. Bản thu có giá trị vì người chơi đã bỏ công làm ra nó.

### 5.3 Hai pha

| | Pha 1 | Pha 2 (khi máu boss dưới 55%) |
|---|---|---|
| **Vị trí** | Đứng yên giữa sân | Đổi chỗ mỗi ô nhịp, theo cùng một lộ trình ở mọi vòng |
| **Nam châm** | Cách một vòng một lần | Mỗi vòng một lần |
| **Bài toán cho người chơi** | Dựng ban nhạc | Các bản trống và bass cũ bắt đầu đánh hụt, phải thu lại theo lộ trình mới |

Lộ trình ở pha 2 lặp lại y hệt để giữ đúng trụ cột "Quá khứ là đồng đội": một khi người chơi đã học được đường đi của boss, bản thu mới sẽ trúng ở mọi vòng sau.

---

## 6. Diễn biến và độ khó

| Thời điểm | Chuyện xảy ra | Cảm xúc |
|---|---|---|
| Trước trận, 4 giây | Tập bấm theo tiếng mõ, chưa có nguy hiểm | Làm quen |
| 0 đến 8 giây | Một mình với trống | Tò mò |
| 8 đến 16 giây | Bản thu đầu tiên xuất hiện | Bất ngờ |
| 16 đến 32 giây | Đủ bốn nhạc cụ, hòa âm đầu tiên | Phấn khích |
| Từ 32 giây | Nam châm nhắm vào bản thu | Lo lắng, muốn bảo vệ |
| Pha 2 | Boss di chuyển, đội hình cũ lệch dần | Căng thẳng, tính toán |
| Hạ boss | Boss nổ tung, ban nhạc chơi lại trọn bài | Tự hào |

Người chơi có 100 máu, boss có 2.900 máu. Độ khó được đối chiếu bằng người chơi giả lập ở bốn mức tay nghề, mỗi mức 60 trận:

| Mức tay nghề | Độ lệch khi bấm | Tỷ lệ thắng | Thời gian hạ boss | Máu mất | Bản thu bị phá |
|---|---|---|---|---|---|
| Giỏi | ±25 ms, bỏ lỡ 2% số phách | 60/60 | 57 giây | 10 | 0,1 |
| Trung bình | ±60 ms, bỏ lỡ 12% | 60/60 | 66 giây | 28 | 0,3 |
| Mới chơi | ±100 ms, bỏ lỡ 25% | 60/60 | 88 giây | 80 | 1,2 |
| Mới chơi và không né đạn | ±100 ms, bỏ lỡ 25% | 21/60 | 86 giây | 205 | 1,3 |

*Thời gian và máu mất là giá trị ở giữa; máu mất tính cả phần đã được sáo hồi lại. Bản thu bị phá là trung bình mỗi trận.*

- **Người mới vẫn thắng được**, nhưng lâu hơn khoảng một nửa và chật vật hơn nhiều. Boss đầu tiên cần cho người chơi thấy bài nhạc hoàn chỉnh.
- **Né đạn quyết định thắng thua.** Bấm nhịp như nhau mà không né thì chỉ thắng khoảng một phần ba số trận.
- **Hòa âm tạo khác biệt lớn.** Với cùng tay nghề trung bình, bỏ phần thưởng hòa âm thì trận đấu kéo dài từ 66 lên 90 giây.

---

## 7. Điều khiển và phản hồi

![Màn hình chơi trên điện thoại](img/man-hinh.jpg)

| | Cảm ứng | Bàn phím |
|---|---|---|
| Di chuyển | Kéo ở bất cứ đâu bên trái màn hình | WASD hoặc phím mũi tên |
| Đánh | Chạm ở bất cứ đâu bên phải màn hình | Phím cách hoặc J |
| Chọn dải thu đè | Chạm vào dải băng | Phím 1 đến 4 |

**Báo lúc đánh.** Để canh đúng một thời điểm, người chơi cần ba thứ: một vật đang chuyển động, một cái đích đứng yên và một tín hiệu báo đã tới. Vòng màu khép lại là vật chuyển động, vạch trắng quanh nhân vật là đích, còn vạch sáng lên cùng nút Đánh là tín hiệu. Tất cả nằm quanh nhân vật, vì mắt người chơi đang ở đó để né đạn.

**Nghe cũng chơi được.** Tiếng mõ gõ từng phách, phách đầu mỗi ô nhịp cao hơn.

**Bù độ trễ.** Loa và tai nghe không dây làm tiếng đến tai chậm hơn hình. Game đo độ lệch của người chơi trong 4 giây tập bấm rồi tự bù. Người chơi cũng chỉnh tay được trong màn hình tạm dừng.

---

## 8. Hình ảnh

Phong cách là tranh poster phẳng: mảng màu lớn, ít chi tiết, nền xanh két, với một màu riêng cho mỗi nhạc cụ. Màu đó đi theo nhạc cụ ở mọi nơi: áo, khăn, vệt đòn đánh, dải băng và nút Đánh.

| Hình ảnh | Ý nghĩa | Nhiệm vụ trong lối chơi |
|---|---|---|
| Sân đấu là một cuộn băng | Cả trận đấu diễn ra trên bản thu | Kim quay hết một vòng sân là hết một vòng nhạc |
| Boss đội nam châm | Thứ xóa được băng từ | Người chơi đoán được boss sẽ nhắm vào bản thu |
| Miệng boss là màng loa | Boss cũng sống bằng âm thanh | Màng phồng lên là sắp nhả đạn |
| Khăn quàng bằng dải băng | Nhạc công mang theo ký ức của mình | Khăn bay theo hướng chạy, giúp đọc chuyển động |
| Bản thu mang một sắc màu, nhạt hơn người thật | Ký ức mờ hơn hiện tại | Phân biệt ngay đâu là người chơi |
| Bản thu lấy lại đủ màu khi thắng | Quá khứ và hiện tại cùng một ban nhạc | Phần thưởng cuối trận |

**Hiệu ứng theo nhạc cụ:** trống là vệt chém, bass là vòng sóng, guitar là sợi dây rung nối tới boss, sáo là nốt nhạc bay lên. Nhìn hình dạng là biết nhạc cụ nào vừa đánh, kể cả khi cả bốn cùng ra đòn.

---

## 9. Âm thanh

**Cấu trúc bài nhạc**

| | |
|---|---|
| Nhịp độ | 120 nhịp mỗi phút, nhịp 4/4 |
| Độ dài | Vòng lặp 4 ô nhịp, 8 giây |
| Hòa thanh | Am, F, C, G, mỗi hợp âm một ô nhịp |
| Lớp nhạc | Trống, bass, guitar, sáo, trên một nền đệm rất nhẹ |

**Mỗi nhạc cụ được chia thành 16 phách.** Đánh trúng phách nào thì phách đó cất tiếng. Phần nhạc của từng phách đã được soạn sẵn, nên người chơi chỉ quyết định *có tiếng hay không*, không phải lo chọn nốt. Nhờ vậy, dù thiếu hay đủ phách, bốn nhạc cụ ghép với nhau vẫn luôn thuận tai.

**Phân vai trong bài:**

- Trống giữ nhịp, dồn mạnh ở ô nhịp cuối để báo vòng mới.
- Bass làm nền, tiết tấu đổi theo từng ô nhịp.
- Guitar rải hợp âm.
- Sáo hát giai điệu ở quãng cao nhất.

**Tiếng động theo chất liệu.** Boss là thùng gỗ nên đòn trúng nghe khô và trầm. Bản thu là băng từ nên khi xuất hiện có tiếng tua, khi vỡ có tiếng băng đứt. Các tiếng có cao độ được chọn để hợp với giọng của bài nhạc.

**Âm thanh kể kết quả trận đấu.** Bản thu vỡ thì bài nhạc hụt ngay một lớp. Khi thua, cả bản nhạc chùng xuống như máy cát-xét bị ngắt điện. Khi thắng, boss biến mất và chỉ còn bài nhạc của người chơi vang lên.

---

## 10. Tính năng và trụ cột

| Tính năng | Một nút, một nhịp | Quá khứ là đồng đội | Đánh ra nhạc |
|---|:---:|:---:|:---:|
| Khoảng bấm rộng, đánh lệch vẫn có lực | ● | | |
| Vạch đích và vòng khép quanh nhân vật | ● | | |
| Bản thu lặp lại nguyên vẹn | | ● | ● |
| Bốn nhạc cụ, bốn vai trò | ● | ● | ● |
| Hòa âm | | ● | ● |
| Thu đè | | ● | ● |
| Nam châm phá bản thu | | ● | ● |
| Boss ra đòn đúng phách, lộ trình lặp lại | ● | ● | |
| Nghe lại cả bài khi thắng | | ● | ● |

---

**Ý tưởng, thiết kế game và tài liệu:** Tuấn (TuanNor). Lập trình, hình ảnh và âm thanh thực hiện cùng công cụ AI.

**Chơi game:** [tuannor.github.io/thu-chong](https://tuannor.github.io/thu-chong/) · **Liên hệ:** [tosytuan8904@gmail.com](mailto:tosytuan8904@gmail.com)
