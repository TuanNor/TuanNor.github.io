# The Chosen for your life

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/the-chosen](https://tuannor.github.io/the-chosen/)

![Chiếc nôi trên đồi, hình ảnh mở đầu game: một đời người bắt đầu nhỏ bé giữa một thế giới rộng và đang nổi gió.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game kể chuyện mô phỏng trọn một đời người trong thế giới fantasy kiểu châu Âu. Bạn sinh ra ở nơi mình không chọn, sống qua từng chuyện, già đi, mất, rồi sinh ra lần nữa trong chính thế giới mà kiếp trước để lại.
- **Người chơi làm gì:** đọc một cảnh, chọn cách xử sự, dùng những lượt rảnh để luyện tập, đi xa, thăm người thân, và đánh những trận theo lượt.
- **Bài toán chính:** số phận đánh đúng vào điều bạn nắm chặt nhất. Tới lúc đó, bạn có buông được không, và còn ai ở cạnh?
- **Bản chơi thử:** một đời dài khoảng 40 phút, chơi được nhiều đời nối nhau, chạy trên trình duyệt máy tính và điện thoại.
- **Nền tảng hướng tới:** web và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Mô phỏng cuộc đời, kể chuyện theo lựa chọn, đánh theo lượt |
| Góc nhìn | Tranh sơn dầu toàn màn hình, nhân vật tự kể ở ngôi "tôi" |
| Nền tảng | Trình duyệt trên máy tính và điện thoại, chơi được khi mất mạng sau lần mở đầu |
| Người chơi mục tiêu | Người thích đọc truyện, thích lựa chọn có hậu quả, muốn một câu chuyện trọn vẹn trong một buổi tối |
| Một đời có gì | 18 chuyện lớn, 31 lượt rảnh, khoảng 16 trận đánh, một nhiệm vụ chính, một năm bão lửa, một bí mật |
| Game tham chiếu | *1 in 8 Billion* (sinh ra ngẫu nhiên, mỗi đời một số phận), *Vạn Kiếp Tu Tiên* (bản đồ, luyện tập, nhiều kiếp) |

### Cảm giác của người chơi (Player Fantasy)

Bạn là **người được sống lại nhiều lần mà không nhớ mình là ai**. Lúc nhỏ thì ấm và buồn cười. Lúc lớn thì giật mình, vì việc đã quên từ lâu đang gõ cửa. Lúc cuối thì lặng đi, khi nhìn lại cả sợi chỉ đời mình và thấy rõ nút nào đã kéo theo nút nào.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Thế giới nhớ việc mình làm** | Lựa chọn được trả lại bằng một cảnh, một con người, không bằng một dòng điểm | Tính năng không để lại dấu vết nào về sau thì xếp sau hoặc bỏ |
| **Không có lựa chọn đúng** | Lựa chọn nào cũng cho một thứ và lấy đi một thứ | Có một lối luôn tốt hơn các lối khác thì phải thêm cái giá cho nó |
| **Người bên cạnh quan trọng hơn sức mạnh** | Cái kết đếm người còn ở lại, không đếm số trận thắng | Sức mạnh càng cao thì phải càng khó giữ người |
| **Một đời khép lại, thế giới thì không** | Kiếp sau sống trong thế giới mà kiếp trước để lại | Kiếp sau phải nhìn thấy được điều kiếp trước đã làm |

**Game không có:** thanh đo thiện ác hiện cho người chơi, lời báo "bạn đã chọn sai", cái kết tốt nhất, và lời giảng giải ý nghĩa câu chuyện.

## 4. Vòng chơi chính

![Ba vòng chơi: lượt rảnh nuôi câu chuyện, câu chuyện tạo ra cái kết, cái kết thay đổi thế giới của kiếp sau.](img/sodo.png)

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Sinh ra | Xem số phận bốc cho mình nước, tộc, gia cảnh, lượng mana | Tò mò, đôi khi ngậm ngùi |
| Khoảng rảnh | Chia vài lượt cho luyện tập, làm việc, đi xa, thăm người, khám phá | Phân vân: thêm một buổi luyện kiếm hay một buổi về thăm mẹ |
| Chuyện lớn | Đọc một cảnh, chọn một trong khoảng bốn cách xử sự | Không chắc mình đúng |
| Trận đánh | Nhìn ý định của đối thủ, chọn đỡ hay đánh | Căng, nhưng hiểu vì sao thắng thua |
| Cái kết | Đọc lời kết, xem lại việc nào đã kéo theo việc nào | Lặng đi |
| Kiếp sau | Sinh ra ở nơi khác, gặp mộ của chính mình | Muốn biết chuyện còn dở |

Năm chặng của một đời, nhịp dồn vào giữa rồi thưa dần để cuối đời có chỗ cho im lặng:

| Chặng | Tuổi (tộc Người) | Chuyện | Lượt rảnh | Trận | Điều chính |
|---|---|---|---|---|---|
| Thơ ấu | 0–12 | 3 | 4 | 2 | Mọi thứ to hơn mình |
| Thiếu niên | 13–17 | 4 | 6 | 4 | Lễ thức tỉnh, chọn nghề, yêu lần đầu |
| Trưởng thành | 18–35 | 6 | 10 | 5 | Đi khắp năm nước, nhiệm vụ chính gọi tên |
| Trung niên | 36–55 | 4 | 8 | 4 | Số phận đánh vào điều mình nắm chặt |
| Cuối đời | 56–72 | 1 | 3 | 1 | Nhìn lại, ai còn ở đây |

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Chuyện cũ quay lại (143 cảnh) | Thế giới nhớ | Một việc lúc chín tuổi trả lại lúc mười sáu |
| Sợi chỉ đỏ dưới đáy màn hình | Thế giới nhớ | Nhìn thấy nhân quả thay vì phải nghe giải thích |
| Bốn cách xử sự trong mỗi chuyện | Không có lựa chọn đúng | Tử tế, ác, ngó lơ, nhờ người: lối nào cũng có giá |
| Vận may dành cho người khác | Không có lựa chọn đúng | Biết trước thì có quyền lấy trước không? |
| Hai trục quyết định cái kết | Người bên cạnh | Hỏi "có buông được không" và "còn ai" thay vì "mạnh tới đâu" |
| Sống lâu nhờ sức mạnh | Người bên cạnh | Sống lâu hơn người mình thương là phần thưởng, và cũng là cái giá |
| Mộ, đồ vật, lời đồn của kiếp trước | Thế giới không khép lại | Kiếp sau đi tới đâu cũng có thể gặp chính mình |

## 6. Hệ thống

### 6.1 Lựa chọn và sáu tính cách

Mỗi chuyện thường có bốn cách xử sự. Tên của bốn kiểu này không hiện lên màn hình, để người chơi chọn việc chứ không chọn nhãn.

| Kiểu | Thường dẫn tới | Trong chuyện "Làm vỡ bình quý" |
|---|---|---|
| Làm điều tử tế | Mất trước, được sau | Nhận lỗi |
| Làm điều ác | Được ngay, để lại người nhớ | Đổ cho người khác |
| Ngó lơ | Hôm nay không mất gì | Im lặng chịu đòn, không giải thích |
| Nhờ người giúp | Dễ thoát, nhưng mang ơn | Nhờ người nhà nói đỡ |

![Năm tuổi, chuyện đầu tiên phải chọn: một cái bình vỡ đủ để dạy rằng cách xử sự quan trọng hơn chuyện đã xảy ra.](img/binh.jpg)

Lựa chọn dồn lại thành sáu nét. Cuối tuổi Trưởng thành, nét đậm nhất được giữ lại, và ở Trung niên số phận gửi tới đúng chuyện để thử nét ấy.

| Nét đậm nhất | Chuyện số phận gửi tới |
|---|---|
| Kiêu hãnh | Kẻ mình khinh nhất nắm quyền |
| Chân thành | Người mình tin nhất nói dối |
| Mưu mô | Kế hoạch lớn nhất đời |
| Hùng mạnh | Mối đe dọa không thể một mình chống |
| Lạc quan | Mọi chuyện có vẻ đã ổn |
| Trọng tình thân | Người thân ngã bệnh |

### 6.2 Cái kết

Cái kết tới từ hai câu hỏi. **Nắm chặt hay buông:** mỗi lần khăng khăng theo nét của mình, sợi dây siết thêm; tha thứ, xin lỗi, chịu nhờ người khác thì nới ra. **Còn ai bên cạnh:** còn từ ba kiểu người thân trở lên (cha mẹ, bạn, thầy, người thương, con...) là còn người.

| | Còn người bên cạnh | Ít người bên cạnh |
|---|---|---|
| **Nắm chặt** | Kết **đắng**: giữ được điều mình tin, người ở lại trả giá cùng | Kết **buồn**: thua đúng ở điều mình giữ |
| **Biết buông** | Kết **có hậu**: không thắng số phận, nhưng không ở một mình | Kết **lặng**: đi nhẹ, ít người biết |

> **6 nét × 4 kiểu kết × 2 lời kể (nghiêng về thiện, nghiêng về ác) = 48 cái kết**

Ngó lơ hơn một phần ba số chuyện thì đời cũng trôi về kết lặng. Sau lời kết, phần *Gieo và gặt* nối từng việc lúc trẻ với điều nó trả về lúc già, để người chơi ngạc nhiên nhưng không thấy vô lý.

![Bốn trong 24 tranh kết. Không tranh nào vẽ người: chiếc ghế, thanh kiếm, ngọn đèn kể thay cho người đã sống ở đó.](img/ket4.jpg)

### 6.3 Nhân vật, nghề và chỉ số

Người chơi không chọn mình là ai. Game bốc nơi sinh, tộc (Người, Elf, Người lùn, Thú nhân, Ma tộc, Con lai), gia cảnh (quý tộc, thương nhân, thường dân, dân đen), lượng mana và một trong sáu hệ. Có thể sinh lại ba lần, nhưng nhận ngay đời đầu tiên thì được thưởng một điểm cho kiếp sau.

| Chỉ số | Dùng để |
|---|---|
| Sức mạnh | Sát thương đòn đánh và chiêu aura |
| Thể lực | Máu và lượng aura |
| Trí tuệ | Sát thương phép và lượng mana |
| Ý chí | Đỡ phép và đòn đánh vào tâm trí |
| Khéo léo | Phản đòn khi phòng thủ, dễ rút lui |
| Giao tiếp, Tiền bạc, Địa vị, Uy tín | Ai chịu nghe, ai chịu giúp, cửa nào mở |

Có 12 nghề, mỗi nghề ba bậc, có hội, bạn tập và việc riêng. Nhiệm vụ chính luôn cần đúng nghề của nhân vật: thầy thuốc chữa cho đoàn quân suốt bốn ngày đường, đấu sĩ dạy tân binh cách ngã và đứng dậy. Chọn nghề là chọn cách mình có mặt trong lịch sử.

### 6.4 Lễ thức tỉnh và vũ khí

Đầu tuổi thiếu niên, ai cũng qua một lễ thức tỉnh, mỗi nước một kiểu. Dân đen không được vào lễ nên tự làm lễ dưới mưa, sau bức tường ngôi đền. Lễ cho biết bốn điều: hệ, tư chất, chỉ số sở trường và hai loại vũ khí hợp tay, rồi cho chọn một trong ba vũ khí.

![Màn thức tỉnh: thiên phú hiện ra trước, rồi mới tới lựa chọn vũ khí.](img/le.jpg)

> **11 loại vũ khí × 10 bậc thông thạo × 6 hệ = 660 cách kết hợp chiêu**, dựng từ 165 chiêu có tên riêng

- Đánh trận và luyện đúng chỉ số thì thông thạo tăng. Mỗi bậc mở một chiêu.
- Chiêu ngấm hệ của nhân vật: Lửa đốt, Nước làm đối thủ yếu đi, Gió và Đất đỡ bớt đòn, Ánh sáng hồi máu, Bóng tối hút máu.
- Đổi loại vũ khí là đổi cả bộ chiêu, còn phần đã thạo vẫn giữ nguyên.
- Vũ khí tới từ lễ, từ nghề, từ chợ, từ đối thủ bỏ lại, và từ mộ của kiếp trước. Rèn tới lần thứ ba, người thợ hỏi tên của nó.
- Số **Lực chiến** gộp mọi thứ lại và so với người cùng tuổi, hiện ngay sau mỗi trận và mỗi buổi luyện.

### 6.5 Mười cấp sức mạnh

Nghề nào cũng luyện được theo một trong ba cách: **aura** (mana dẫn vào thân), **vòng phép** (mana xếp quanh tim), hoặc **rèn thân** cho người không cảm được mana.

| Cấp | Tên gọi | Người khác nhìn thấy gì |
|---|---|---|
| 1–6 | Ba bậc của nghề | Lưỡi vũ khí hiện viền sáng mờ; về sau một cái hắt hơi làm nổi gió cả vùng |
| 7 | Huyền thoại | Bước vào quán, chưa nói gì, cả quán đã quỳ xuống |
| 8 | Vô song | Nhát chém không để lại vết trên áo, mà người kia ngồi xuống và khóc |
| 9 | Bán thần | Đứt tay thì chảy ra ánh sáng, và không già đi nữa |
| 10 | Thần | Thấy sợi chỉ của mọi người khắp trời, không sợi nào còn buộc vào mình |

Càng mạnh thì càng già chậm: aura cấp 5 thêm 21% tuổi thọ, cấp 8 thêm 45%. Pháp sư có Phép Giữ Năm, mỗi lần thành công đổi lấy một ký ức. Chợ bán thuốc giả kim, mỗi loại cả đời chỉ có tác dụng một lần. Đổi lại, sẽ có một buổi sáng người thương tìm mãi không thấy sợi tóc bạc nào trên đầu mình.

### 6.6 Vận may và hai con đường thành thần

| Tư chất | Tỉ lệ gặp | Tốc độ lên cấp | Phần vận may cần để thành thần |
|---|---|---|---|
| Bình thường | 30% | −30% | 5 |
| Sáng dạ | 36% | −15% | 4 |
| Hiếm thấy | 21% | 0 | 3 |
| Rất hiếm | 10% | +25% | 2 |
| Trăm năm có một | 3% | +60% | 1 |

Người có thiên phú, chăm chỉ và gặp một chút may mắn thì thành thần ngay trong một đời. Người bình thường mất khoảng năm đời, và thứ họ dựa vào là **ký ức của linh hồn**.

Mười nơi trên thế giới, cứ 28 tới 45 năm lại mở ra một vận may: chuông kinh đô cùng câm, triều rút tới tận chân trời, cái lò bỏ hoang tự nhóm lửa. Luôn có một người khác đã ở đó, và đáng lẽ vận may ấy là của họ.

![Bốn trong mười vận may. Trong tranh nào cũng có sẵn món đồ của người đáng lẽ được nhận.](img/van_may.jpg)

| Cách xử sự | Được gì | Về sau |
|---|---|---|
| Lấy trước | Hai phần vận may | Người chậm một bước tìm tới tận nhà, hỏi vì sao mình biết mà đến đúng lúc |
| Chia nhau | Một phần vận may, một người bạn | Không ai được trọn |
| Nhường | Uy tín, một người bạn | Kiếp sau thấy tên mình khắc trên vách, kèm một phần chừa sẵn |

Linh hồn nhớ nơi nào, năm nào sẽ mở lại, nên kiếp sau có thể đứng ở đó trước cả người đáng lẽ được nhận.

### 6.7 Chiến đấu

Đầu mỗi hiệp, đối thủ cho thấy ý định cùng số sát thương. Trên mỗi nút ghi sẵn mình sẽ gây và nhận bao nhiêu, nên thua thì biết vì sao.

| Đối thủ báo | Nên nghĩ gì |
|---|---|
| Sắp tấn công | Đổi đòn hay giữ sức? |
| Sắp ra đòn nặng | Đỡ được thì hiệp sau đối thủ luôn sơ hở |
| Đang phòng thủ | Đánh vào ít tác dụng, dùng để lấy lại sức |
| Đang sơ hở | Lúc tung chiêu mạnh nhất |
| Sắp dùng phép, sắp đánh vào tâm trí | Giáp không đỡ được, chỉ Ý chí đỡ được |

Người chơi có bốn nút: Tấn công, Phòng thủ, Kỹ năng (mang sáu chiêu), Bỏ chạy. Thua trận trong câu chuyện thì mang một vết thương, đủ ba vết là chết. Thua cũng có lời kể riêng: thua gã say trước quán thì bay qua một cái bàn, nhưng sau đó cả quán đứng dậy.

![Đối thủ báo sắp tấn công: mọi con số cần để quyết định đều nằm sẵn trên màn hình.](img/tran.jpg)

### 6.8 Năm bão lửa

Mỗi đời có một năm mà cả thế giới rung lên, và nhân vật phải chọn liên tiếp tới mười lần: cuộc chiến Ngai Tro, cuộc thảo phạt rồng Vaskorn, hoặc bốn mươi đêm trên Tường Tro. Có thể lên đường, theo trạm cứu thương, hoặc ở lại hậu phương, vì người nhỏ bé cũng có một năm bão lửa của mình. Người lập công có một biệt danh và một bài hát bốn câu, mà khi già đi mình sẽ nghe một người trẻ hát lại bên đống lửa.

![Trên Sườn Đen, giữa cuộc thảo phạt: hàng vạch dưới tên biến cố cho biết đã đi tới đâu.](img/baolua.jpg)

### 6.9 Dấu vết của kiếp trước

Khi một đời khép lại, thế giới trôi thêm 20 tới 50 năm rồi người chơi sinh ra lần nữa.

| Còn lại gì | Kiếp sau gặp thế nào |
|---|---|
| Mộ | Nằm đúng nơi kiếp trước mất. Thắp nến thì nhớ lại một mảnh đời cũ, đào lên thì được di sản |
| Đồ vật | Món bền thì còn, món mỏng manh thì mục theo năm tháng |
| Đốm sáng trong tranh | Dấu vết giấu trong bức tranh của vùng đất, nhìn kỹ mới thấy |
| Câu hỏi bỏ ngỏ | Đời nào cũng khép lại bằng một điều lạ, và kiếp sau mang câu hỏi ấy đi tìm lời đáp |
| Lịch sử | Cây cầu giữ được hay đã mất, bức Tường còn hay nứt, đều ở lại |

![Kiếp thứ hai đứng trước mộ của kiếp thứ nhất.](img/mo.jpg)

## 7. Tiến trình và độ khó

### Một chuỗi mẫu: cái bình vỡ

| Tuổi | Chuyện | Điều xảy ra |
|---|---|---|
| 7 | Làm vỡ bình quý | Isolde nhận lỗi và bị phạt |
| 16 | Cái bình thứ hai | Trong nhà lại vỡ một món đồ quý. Cô bảo không phải mình, và không ai hỏi lại lần thứ hai |
| 25 | Bị vu oan | Có người nói đỡ: từ nhỏ cô đã không biết nói dối. Cô khai thật suốt hai mươi ngày, không đổi một chữ |
| 43 | Vệt nắng bằng bàn tay | Kẻ phạm tội thật nhận hết trước lúc chết. Tờ giấy xin lỗi được cô gấp lại, kê vào chân bàn |

Lời nhận lỗi lúc bảy tuổi được trả bằng lòng tin, rồi lòng tin ấy lại bị thử. Chuỗi chạy suốt 36 năm mà chỉ chiếm bốn cảnh ngắn.

### Đường lên thần qua các đời

Máy chơi thử 800 thế giới, mỗi thế giới 12 đời, đời nào cũng dồn sức luyện:

| Đời thứ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Tỉ lệ thành thần trong đời ấy | 4% | 14% | 18% | 26% | 26% | 32% |

| Tư chất | Thành thần ngay ở đời đầu |
|---|---|
| Trăm năm có một | 41% |
| Rất hiếm | 19% |
| Ba hạng còn lại | Từ 0 tới 1% |

**Cách đọc hai bảng.** Thiên tài có một cửa thật ngay đời đầu. Người thường gần như không, nhưng mỗi kiếp lại biết thêm vài nơi có vận may, nên con đường ngắn dần. Tính chung, lần thành thần đầu tiên tới sau trung bình 4,7 đời.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

Toàn bộ game là **tranh sơn dầu** theo lối phong cảnh thế kỷ 19. Sơn dầu hợp với một câu chuyện được nhớ lại, vì nó giữ cảm giác của ký ức hơn là chi tiết của hiện tại.

- **Mỗi nước một bảng màu.** Vừa mở cảnh là biết đang ở đâu.
- **Chỗ sáng nhất là chỗ kể chuyện.** Mắt đi tới đúng món đồ cần nhìn, như cái bình vỡ hay đôi giày.
- **Nét cọ đi theo hình khối.** Nước đi ngang, tường đi dọc, áo theo nếp; hai nét không cắt chéo nhau.
- **Tranh kết không vẽ người.** Người đã đi rồi, chỉ còn chỗ họ từng ở.
- **Bản đồ vẽ mực trên giấy da.** Nó là đồ vật trong thế giới, không phải cửa sổ nhìn ra thế giới.

### 8.2 Ý đồ của năm nước

| Nước | Màu | Đời sống xoay quanh |
|---|---|---|
| **Elvar** | Vàng lúa chín, mái đỏ gỉ, trời xanh xám | Ruộng, lãnh chúa và lời thề. Chiến tranh luôn cách một cây cầu |
| **Tháp Bạc** | Trắng bạc, xanh băng, tím nhạt | Học viện và kỳ thi. Ai cũng bị xếp hạng, kể cả trẻ con |
| **Solenne** | Đất son, trắng xương, ánh nến | Đức tin vào Mẹ Ánh Sáng, và cuốn sổ ghi ai đã xưng tội gì |
| **Varo** | Đỏ gạch, đồng xanh, đen bồ hóng | Món nợ. Giấy nợ truyền từ cha sang con |
| **Đất Tro** | Đen than, xám tro, đỏ tàn lửa | Những cái tên đã mất và người giữ chúng |

![Sáu vùng: Cảng Muối, Thành Tháp, Thánh Thành, Phố Giao Kèo, Đồng Tro, Hố Một Vạn. Nhìn màu là biết mình đang ở nước nào.](img/vung5.jpg)

### 8.3 Quái là nỗi đau của một vùng

| Quái | Nước | Câu chuyện |
|---|---|---|
| Bù nhìn đi ngoài ruộng | Elvar | Khâu bằng áo của những người lính không về, vẫn gặt dù ruộng đã trơ gốc rạ |
| Người học trò nuốt đèn | Tháp Bạc | Trượt kỳ thi nên nuốt luôn ngọn đèn của trường |
| Chiếc chuông biết bò | Solenne | Bị bỏ lại khi đền đóng cửa, đang tự bò về |
| Quỷ giao kèo | Varo | Làm bằng giấy nợ, cúi chào lịch sự, chỉ vào chỗ trống đợi chữ ký |
| Con quạ đọc tên | Đất Tro | Đọc tên từng người trên đống bia, rồi nghiêng đầu nhìn mình |

![Bốn trong 22 loài quái: bù nhìn, hươu sừng gương, chuông đền bị bỏ lại, quỷ làm bằng giấy nợ.](img/quai.jpg)

### 8.4 Âm nhạc

| Lúc | Nhạc cụ | Cảm giác |
|---|---|---|
| Màn đầu, đời thường | Piano, đàn hạc, cello, violin | Một đời đang được kể lại |
| Sơ sinh | Sáo, clarinet, đàn hạc, chuông phím | Nhỏ, tò mò |
| Lên đường, trưởng thành | Violin, oboe, đàn dây gảy | Đường dài phía trước |
| Chuyện tối | Clavecin, đàn ống, sáo trầm, clarinet trầm | Có gì đó không ổn |
| Đánh nhau | Dây gảy, trống định âm, kèn co | Căng, dứt khoát |
| Lần cuối | Piano, cello, chuông phím | Khép lại, không bi lụy |

## 9. Hướng dẫn người chơi

Kiếp đầu tiên chính là bài học, không có màn hướng dẫn riêng:

| Lúc nào | Game làm gì |
|---|---|
| Sơ sinh | Ba cảnh ngắn dạy cách chọn khi chưa có gì để mất |
| Năm tuổi | Chuyện cái bình vỡ dạy rằng cách xử sự có hậu quả |
| Lượt rảnh lúc nhỏ | Việc gọi theo tuổi: chạy chơi, phụ việc nhà, tập tành, theo người lớn đi xa |
| Trận đầu | Một con vật trong xóm, lời nhắc chỉ hiện đúng một lần, đúng lúc cần |
| Thiếu niên | Lễ thức tỉnh mở ra vũ khí, cấp sức mạnh, nghề và hội, mỗi thứ khi tới tuổi |
| Kiếp thứ hai | Lời nhắc "Nhớ từ kiếp trước" chỉ ra vận may gần nhất và tuổi của mình khi nó mở |

## 10. Điều khiển và giao diện

| Thao tác | Máy tính | Điện thoại |
|---|---|---|
| Chọn cách xử sự | Bấm chuột, hoặc phím 1–5 | Chạm |
| Đánh, đỡ, dùng chiêu | Bấm nút, hoặc phím 1–5 | Bốn nút sát ngón cái |
| Đột phá | Bấm khi vòng sáng trùng vòng mờ | Chạm |
| Xem nhân vật | Bảng mở cạnh câu chuyện, thu gọn được | Nút Nhân vật ở đầu màn hình |

Câu chuyện nằm bên trái trên nền tối dần, tranh mở ra bên phải, sợi chỉ chạy dưới đáy. Đời chơi được tự lưu sau mỗi bước.

![Một khoảng rảnh: nhiệm vụ nằm trên cùng, việc thường ngày nằm dưới, số lượt còn lại luôn hiện rõ.](img/ranh.jpg)

![Trên điện thoại: một chuyện, một trận đánh và lúc chuông gọi năm bão lửa.](img/dt.jpg)

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
|---|---|
| Câu chuyện | 153 chuyện, 654 lựa chọn, 143 cảnh chuyện cũ quay lại, 48 cái kết |
| Nhiệm vụ | 5 nhiệm vụ chính, 39 việc phụ, 14 bí mật, 3 năm bão lửa |
| Thế giới | 5 nước, 21 vùng, 19 hội, 10 vận may |
| Nhân vật | 6 tộc, 12 nghề, 11 loại vũ khí, 10 cấp sức mạnh |
| Trận đánh | 61 trận trong câu chuyện, 22 loài quái |
| Tranh và nhạc | 385 tranh, 6 bài nhạc |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Đời, kiếp | Một lần sống từ sơ sinh tới lúc mất |
| Lượt rảnh | Khoảng trống giữa hai chuyện lớn, mỗi lượt làm một việc |
| Sợi chỉ | Đường đỏ dưới đáy màn hình, mỗi nút là một chuyện |
| Nắm chặt, buông | Trục đầu tiên quyết định cái kết |
| Năm bão lửa | Năm mà cả thế giới rung lên, phải chọn liên tiếp nhiều lần |
| Tư chất | Mức thiên phú, lộ ra ở lễ thức tỉnh |
| Vận may | Dịp lớn mở theo chu kỳ ở mười nơi, thường dành cho người khác |
| Lực chiến | Một con số gộp sức đánh, máu, giáp và chiêu, để so với người cùng tuổi |
| Huyết mạch | Dòng máu riêng của các tộc không phải Người, thức dậy theo cách sống |
