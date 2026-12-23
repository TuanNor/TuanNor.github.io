# Thu Chồng

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/thu-chong](https://tuannor.github.io/thu-chong/)

![Bốn nhạc công vây quanh boss Kẻ Xóa Băng trên một cuộn băng khổng lồ.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game hành động theo nhịp, đấu boss. Cứ 8 giây, bản thu của chính người chơi ở lại đánh boss cùng họ. Đánh một mình, thành cả ban nhạc.
- **Người chơi làm gì:** di chuyển và bấm một nút đánh đúng phách. Mỗi vòng nhạc cầm một nhạc cụ; hết vòng, mọi bước đi và nhát đánh vừa làm thành một bản thu lặp lại mãi.
- **Bài toán chính:** chỗ đứng hôm nay là đội hình của các vòng sau. Người chơi vừa né đòn trước mắt, vừa sắp đặt cho bản thu của mình, và phải bảo vệ bản thu khỏi đòn nam châm của boss.
- **Bản chơi thử:** 1 boss, 4 nhạc cụ, một trận 1–1,5 phút, chạy trên trình duyệt điện thoại và máy tính, tiếng Việt và tiếng Anh.
- **Nền tảng hướng tới:** điện thoại và máy tính, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Hành động theo nhịp, đấu boss |
| Góc nhìn | 2D nhìn từ trên xuống, sân đấu tròn là một cuộn băng |
| Nền tảng | Trình duyệt web trên điện thoại và máy tính |
| Người chơi mục tiêu | Người thích game hành động ngắn, thích nhạc nhưng chưa quen game nhịp điệu |
| Thời lượng một trận | 1–1,5 phút |
| Game tham chiếu | *Crypt of the NecroDancer* (hành động theo phách), *Cursor\*10* (phối hợp với các bản ghi của chính mình), máy loop pedal của nhạc công đường phố |

**Nguồn cảm hứng.** Phần lớn game nhịp điệu đưa sẵn một bài nhạc và chấm xem người chơi theo kịp đến đâu. Trong Thu Chồng, bài nhạc chưa tồn tại khi trận đấu bắt đầu. Mỗi nhát đánh trúng nhịp mở tiếng cho một phách, mỗi vòng thêm một nhạc cụ. Chơi hay thì bài nhạc đầy đặn, chơi hụt thì bài nhạc có lỗ hổng, và cả hai đều do người chơi tạo ra.

### Cảm giác của người chơi (Player Fantasy)

**"Cả ban nhạc này là mình."** Hạ boss xong, mọi bản thu lấy lại đủ màu và chơi lại trọn bài nhạc mà chính bạn vừa dựng lên trong trận.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Một nút, một nhịp** | Mỗi tiếng mõ là một lần đánh | Không thêm nút hay chuỗi phím. Bốn nhạc cụ dùng chung một thao tác, chỉ khác tác dụng |
| **Quá khứ là đồng đội** | Người chơi phối hợp với chính mình ở các vòng trước | Mọi thứ đã thu phải lặp lại đúng như cũ, kể cả chỗ đứng và lỗi |
| **Đánh ra nhạc** | Trận đấu và bài nhạc là một | Sát thương và âm thanh luôn đi cùng nhau. Mất một bản thu là mất cả sức đánh lẫn một lớp nhạc |

**Game không có:** chuỗi phím hay combo; bài nhạc soạn sẵn để đánh theo; ngẫu nhiên trong đòn đánh của boss; hình phạt nặng cho người lệch nhịp (đánh lệch vẫn có lực, chỉ mất tiếng).

## 4. Vòng chơi chính

```
 Vòng 8 giây: cầm một nhạc cụ ──► Đánh đúng phách, né đòn ──► Hết vòng: thành bản thu ──► Vòng mới, thêm nhạc cụ
          ▲                                                                                        │
          └──────────── từ vòng 5: chọn dải băng để thu đè, bảo vệ bản thu khỏi nam châm ◄──────────┘
```

| Nhịp | Thời lượng | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|---|
| Một phách | 0,5 giây | Đánh đúng lúc, giữ vị trí hoặc né đạn | Tập trung |
| Một vòng nhạc | 8 giây (16 phách) | Thu một nhạc cụ, đọc đòn của boss, chọn dải băng cho vòng sau | Tính toán |
| Một trận | 1–1,5 phút | Dựng đủ ban nhạc, giữ các bản thu, hạ boss rồi nghe lại bài của mình | Tự hào |

![Bốn vòng đầu: từ một mình với trống đến đủ bốn nhạc cụ.](img/vong-1-4.jpg)

Bốn vòng đầu có thứ tự cố định: trống, bass, guitar, sáo. Mỗi vòng dạy đúng một vai mới trong khi các vai đã học tiếp tục chạy quanh người chơi.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Khoảng bấm rộng, đánh lệch vẫn có lực | Một nút, một nhịp | Người chưa quen nhịp vẫn chơi được; cái giá nằm ở bài nhạc |
| Vạch đích và vòng khép quanh nhân vật | Một nút, một nhịp | Canh nhịp ngay chỗ mắt đang nhìn để né đạn |
| Bản thu lặp lại nguyên vẹn | Quá khứ là đồng đội | Chỗ đứng hôm nay là đội hình ngày mai |
| Bốn nhạc cụ, bốn vai trò | Cả ba | Cùng một thao tác, bốn cách đóng góp vào trận và vào bài |
| Hòa âm | Đánh ra nhạc | Thưởng cho việc đánh cùng phách với bản thu của mình |
| Thu đè | Quá khứ là đồng đội | Cách sửa lỗi và thay bản thu đã mất |
| Nam châm phá bản thu | Đánh ra nhạc | Boss tấn công đúng thứ quý nhất: những gì người chơi đã thu |
| Boss ra đòn đúng phách, lộ trình lặp lại | Một nút, một nhịp | Học boss như học một bài hát |
| Nghe lại cả bài khi thắng | Đánh ra nhạc | Phần thưởng là chính bài nhạc người chơi tạo ra |

## 6. Hệ thống

### 6.1 Đánh theo nhịp

Nhạc chạy ở 120 nhịp mỗi phút, mỗi phách cách nhau 0,5 giây.

| Kết quả | Độ lệch so với phách | Tác dụng |
|---|---|---|
| **Chuẩn** | Trong 65 mili giây | Sát thương ×1,25, phách đó có tiếng |
| **Hơi sớm, Hơi trễ** | Trong 150 mili giây | Sát thương ×1, phách đó có tiếng |
| **Lệch** | Ngoài 150 mili giây | Sát thương ×0,35, phách đó câm |

Khoảng bấm trúng rộng 0,3 giây trên mỗi phách 0,5 giây. Đánh lệch vẫn gây sát thương; cái giá thật sự nằm ở bài nhạc: phách bị lệch trở thành một khoảng lặng, và khoảng lặng đó quay lại ở mọi vòng sau.

### 6.2 Bản thu

Hết mỗi vòng nhạc, toàn bộ những gì người chơi vừa làm trở thành một bản thu:

- **Lặp lại nguyên vẹn** đường đi, chỗ đứng và các nhát đánh, vòng nào cũng vậy.
- **Đánh thật:** bản thu gây sát thương, dựng khiên và hồi máu như người chơi.
- **Không bị đạn thường làm hại.** Chỉ đòn nam châm của boss phá được nó (mục 6.7).

Vì bản thu không biết thích nghi, mỗi bước đi vừa để né đòn trước mắt, vừa để sắp đặt cho tương lai.

### 6.3 Bốn nhạc cụ

| Nhạc cụ | Vai trò | Sát thương | Tầm | Tác dụng riêng |
|---|---|---|---|---|
| **Trống** | Đánh gần | 10 | 84 | Mạnh nhất, nhưng phải đứng trong vùng nguy hiểm |
| **Bass** | Che chắn | 3 | 92 | Dựng khiên bán kính 50 trong 0,42 giây, chặn đạn cho mọi người đứng trong đó |
| **Guitar** | Bắn xa | 5 | Cả sân | An toàn, luôn trúng dù boss ở đâu |
| **Sáo** | Hồi phục | 2 | Cả sân | Hồi 2 máu cho người chơi mỗi phách trúng |

*Đơn vị khoảng cách: sân đấu là hình tròn bán kính 168, boss có bán kính 32.*

Bốn vai bù cho nhau. Trống cần bass che; guitar và sáo giữ nhịp độ khi trống phải lùi ra. Khiên và hồi máu chỉ có khi đánh trúng nhịp, nên một bản bass thu cẩu thả sẽ để hở đúng những phách bị lệch.

### 6.4 Hòa âm

Khi nhiều nhạc cụ đánh trúng boss trong **cùng một phách**, mỗi nhạc cụ từ cái thứ hai trở đi cộng thêm 4 sát thương.

> **Ví dụ.** Cả bốn nhạc cụ cùng trúng một phách, đều ở mức thường: 10 + 3 + 5 + 2 = 20, cộng hòa âm 3 × 4 = 12, tổng cộng **32**. Đánh rời từng phách thì chỉ được 20.

Muốn có hòa âm, người chơi phải đánh trúng những phách mà các bản thu cũng đánh trúng, và các bản thu đó phải đứng đủ gần boss. Từ ba nhạc cụ trở lên, sân đấu bừng lên các tia màu tỏa ra từ boss.

### 6.5 Thu đè

Từ vòng thứ năm, bốn dải băng đã đầy. Muốn thu tiếp thì phải thu đè lên một dải cũ, chọn bằng cách chạm vào dải đó.

- Trong vòng thu đè, bản cũ của nhạc cụ đó biến mất; người chơi đánh thay chỗ của nó.
- Không chọn thì game ưu tiên dải băng đã bị phá, sau đó đến nhạc cụ đang cầm.

Mỗi lần thu đè tốn trọn một vòng nhạc, nên câu hỏi luôn là: dải nào đang kéo cả ban nhạc xuống?

### 6.6 Boss: Kẻ Xóa Băng

Kẻ Xóa Băng là một thùng loa đội nam châm. Trong đời thật, nam châm xóa được băng từ, nên boss tấn công đúng thứ quý nhất của người chơi: những gì họ đã thu. Mọi đòn đều gắn với một phách cố định trong vòng nhạc; nghe vài vòng là đoán được đòn kế tiếp.

![Lịch ra đòn của boss trong một vòng nhạc 16 phách.](img/phach-boss.png)

| Đòn | Báo trước | Tác dụng | Xuất hiện từ | Cách xử lý |
|---|---|---|---|---|
| **Đạn tỏa** | Màng loa phồng lên | 10 máu mỗi viên. 5 viên ở vòng đầu, mỗi vòng thêm 1, tối đa 12 | Nửa sau vòng 1 | Lách qua khe, dùng khiên |
| **Đạn nhắm** | Mắt loa nhìn theo người chơi | 10 máu mỗi viên. 1 viên, thành 3 viên xòe quạt từ vòng 3 | Vòng 1 | Di chuyển ngang |
| **Cú dậm** | Vùng đỏ lan dần trong 1 giây | 18 máu trong bán kính 92 | Vòng 2 | Rời khỏi vùng đỏ |
| **Nam châm** | Đường sức từ nối boss với mục tiêu trong 2 giây | Phá một bản thu | Vòng 5 | Mục 6.7 |

Tầm cú dậm (92) lớn hơn tầm trống (84): người cầm trống luôn phải rời vị trí mạnh nhất ở cuối vòng, nên một bản trống tốt là bản biết lúc nào nên lùi.

![Ba đòn chính: đạn tỏa, cú dậm và nam châm.](img/don-boss.jpg)

| | Pha 1 | Pha 2 (máu boss dưới 55%) |
|---|---|---|
| Vị trí | Đứng yên giữa sân | Đổi chỗ mỗi ô nhịp, theo cùng một lộ trình ở mọi vòng |
| Nam châm | Cách một vòng một lần | Mỗi vòng một lần |
| Bài toán | Dựng ban nhạc | Các bản trống và bass cũ bắt đầu đánh hụt, phải thu lại theo lộ trình mới |

Lộ trình pha 2 lặp lại y hệt để giữ trụ cột "Quá khứ là đồng đội": học được đường đi của boss thì bản thu mới sẽ trúng ở mọi vòng sau.

### 6.7 Nam châm: đòn đánh vào ký ức

Nam châm bay chậm về phía một bản thu. Người chơi có ba lựa chọn:

| Lựa chọn | Kết quả |
|---|---|
| Để khiên bass che bản thu | Đỡ được, không mất gì. Khiên của bản bass đã thu cũng tính |
| Lấy thân mình chắn | Đỡ được, mất 15 máu |
| Bỏ mặc | Bản thu vỡ; nhạc mất một lớp cho tới khi thu lại |

Đây là đòn duy nhất không nhắm vào người chơi, và cũng là đòn khiến họ phải lao vào chỗ nguy hiểm.

## 7. Tiến trình và độ khó

| Thời điểm | Chuyện xảy ra | Cảm xúc |
|---|---|---|
| Trước trận, 4 giây | Tập bấm theo tiếng mõ, chưa có nguy hiểm | Làm quen |
| 0–8 giây | Một mình với trống | Tò mò |
| 8–16 giây | Bản thu đầu tiên xuất hiện | Bất ngờ |
| 16–32 giây | Đủ bốn nhạc cụ, hòa âm đầu tiên | Phấn khích |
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
- **Hòa âm tạo khác biệt lớn.** Cùng tay nghề trung bình, bỏ phần thưởng hòa âm thì trận đấu kéo dài từ 66 lên 90 giây.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

Tranh poster phẳng: mảng màu lớn, ít chi tiết, nền xanh két, mỗi nhạc cụ một màu riêng. Màu đó đi theo nhạc cụ ở mọi nơi: áo, khăn, vệt đòn đánh, dải băng và nút Đánh.

| Hình ảnh | Ý nghĩa | Nhiệm vụ trong lối chơi |
|---|---|---|
| Sân đấu là một cuộn băng | Cả trận diễn ra trên bản thu | Kim quay hết một vòng sân là hết một vòng nhạc |
| Boss đội nam châm | Thứ xóa được băng từ | Người chơi đoán được boss sẽ nhắm vào bản thu |
| Miệng boss là màng loa | Boss cũng sống bằng âm thanh | Màng phồng lên là sắp nhả đạn |
| Khăn quàng bằng dải băng | Nhạc công mang theo ký ức của mình | Khăn bay theo hướng chạy, giúp đọc chuyển động |
| Bản thu một sắc màu, nhạt hơn người thật | Ký ức mờ hơn hiện tại | Phân biệt ngay đâu là người chơi |
| Bản thu lấy lại đủ màu khi thắng | Quá khứ và hiện tại cùng một ban nhạc | Phần thưởng cuối trận |

### 8.2 Hiệu ứng hình ảnh (VFX)

Trống là vệt chém, bass là vòng sóng, guitar là sợi dây rung nối tới boss, sáo là nốt nhạc bay lên. Nhìn hình dạng là biết nhạc cụ nào vừa đánh, kể cả khi cả bốn cùng ra đòn.

### 8.3 Nhạc

| | |
|---|---|
| Nhịp độ | 120 nhịp mỗi phút, nhịp 4/4 |
| Độ dài | Vòng lặp 4 ô nhịp, 8 giây |
| Hòa thanh | Am, F, C, G, mỗi hợp âm một ô nhịp |
| Lớp nhạc | Trống, bass, guitar, sáo, trên một nền đệm rất nhẹ |

Mỗi nhạc cụ được chia thành 16 phách; đánh trúng phách nào thì phách đó cất tiếng. Phần nhạc của từng phách đã soạn sẵn, nên người chơi chỉ quyết định có tiếng hay không, không phải chọn nốt. Nhờ vậy, dù thiếu hay đủ phách, bốn nhạc cụ ghép với nhau vẫn luôn thuận tai.

- Trống giữ nhịp, dồn mạnh ở ô nhịp cuối để báo vòng mới.
- Bass làm nền, tiết tấu đổi theo từng ô nhịp.
- Guitar rải hợp âm.
- Sáo hát giai điệu ở quãng cao nhất.

### 8.4 Âm thanh (SFX)

- Boss là thùng gỗ nên đòn trúng nghe khô và trầm. Bản thu là băng từ: xuất hiện có tiếng tua, vỡ có tiếng băng đứt. Các tiếng có cao độ được chọn hợp giọng với bài nhạc.
- Bản thu vỡ thì bài nhạc hụt ngay một lớp. Thua thì cả bản nhạc chùng xuống như máy cát-xét bị ngắt điện. Thắng thì boss biến mất, chỉ còn bài nhạc của người chơi vang lên.

## 9. Hướng dẫn người chơi

Game không có màn hướng dẫn riêng; luật được dạy bằng chính trận đấu:

| Lúc nào | Game làm gì |
|---|---|
| 4 giây trước trận | Tập bấm theo tiếng mõ, chưa có nguy hiểm; game đo độ trễ của loa, tai nghe để tự bù |
| Vòng 1 | Một mình với trống, boss chỉ bắn đạn nhắm |
| Giây thứ 8 | Người chơi vừa cầm bass thì thấy một bóng người lặp lại từng bước chân và nhát trống của mình. Luật cốt lõi được giải thích trọn vẹn bằng hình ảnh đó. Vòng nhạc giữ ngắn 8 giây để khoảnh khắc này đến thật sớm |
| Vòng 2–4 | Mỗi vòng thêm đúng một nhạc cụ, theo thứ tự cố định |
| Vòng 5 | Nam châm xuất hiện cùng lúc dải băng đầy, mở luật thu đè |

## 10. Điều khiển và giao diện

| Thao tác | Cảm ứng | Bàn phím |
|---|---|---|
| Di chuyển | Kéo ở bất cứ đâu bên trái màn hình | WASD hoặc phím mũi tên |
| Đánh | Chạm ở bất cứ đâu bên phải màn hình | Phím cách hoặc J |
| Chọn dải thu đè | Chạm vào dải băng | Phím 1–4 |

![Màn hình chơi trên điện thoại.](img/man-hinh.jpg)

**Báo lúc đánh.** Để canh đúng một thời điểm, người chơi cần một vật đang chuyển động, một cái đích đứng yên và một tín hiệu báo đã tới. Vòng màu khép lại là vật chuyển động, vạch trắng quanh nhân vật là đích, vạch sáng lên cùng nút Đánh là tín hiệu. Tất cả nằm quanh nhân vật, vì mắt người chơi đang ở đó để né đạn.

**Nghe cũng chơi được.** Tiếng mõ gõ từng phách, phách đầu mỗi ô nhịp cao hơn.

**Bù độ trễ.** Loa và tai nghe không dây làm tiếng đến tai chậm hơn hình. Game đo độ lệch trong 4 giây tập bấm rồi tự bù; người chơi chỉnh tay được trong màn hình tạm dừng.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Boss | 1 (Kẻ Xóa Băng), 2 pha |
| Nhạc cụ | 4: trống, bass, guitar, sáo |
| Bài nhạc | 1 vòng 8 giây, 120 nhịp mỗi phút |
| Ngôn ngữ | Tiếng Việt, tiếng Anh |
| Nền tảng | Trình duyệt trên điện thoại và máy tính |

Mỗi boss mới là một bài nhạc mới: nhịp độ, hòa thanh và bộ đòn đánh đều theo bài đó, còn luật bản thu, hòa âm và thu đè giữ nguyên.

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Phách | Một nhịp gõ, cách nhau 0,5 giây |
| Ô nhịp | 4 phách, 2 giây |
| Vòng nhạc | 16 phách, 8 giây; hết mỗi vòng là một bản thu mới |
| Bản thu | Bóng người lặp lại nguyên vẹn mọi việc người chơi làm trong một vòng |
| Dải băng | Chỗ chứa bản thu của một nhạc cụ; có 4 dải |
| Hòa âm | Thưởng sát thương khi nhiều nhạc cụ trúng boss trong cùng một phách |
| Thu đè | Thu bản mới lên một dải băng cũ |
| Nam châm | Đòn của boss nhắm vào bản thu |
