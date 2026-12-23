# Cái Bẫy Của Tôi

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/cai-bay-cua-toi](https://tuannor.github.io/cai-bay-cua-toi/)

![Màn chơi là buổi livestream trên laptop: ProGamer ở góc dưới, khung chat bên phải.](img/livestream.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố đặt bẫy kết hợp đi cảnh 2D. Bạn đặt bẫy troll một streamer biết rút kinh nghiệm; khi hắn hết mạng, hai bên đổi vai và bạn phải chạy qua bẫy của hắn.
- **Người chơi làm gì:** nửa đầu mỗi màn, đặt bẫy cho từng khung hình rồi xem ProGamer chạy; nửa sau, tự chạy qua 5 khung do hắn bày.
- **Bài toán chính:** ProGamer né mọi thứ hắn biết và học mọi loại bẫy từng giết hắn. Câu hỏi của người chơi luôn là: lúc này hắn đang tin điều gì?
- **Bản chơi thử:** 15 màn, mỗi màn 5 khung hình; 18 loại bẫy; 12 chiêu của đối thủ; 15 bản nhạc; chạy trên trình duyệt.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố đặt bẫy, đi cảnh 2D |
| Góc nhìn | 2D nhìn ngang, cả màn chơi nằm trong màn hình laptop đang livestream |
| Nền tảng | Trình duyệt web, chuột và bàn phím; có thao tác chạm cho điện thoại |
| Người chơi mục tiêu | Người thích xem streamer bị troll, thích tự nghĩ ra bẫy |
| Thời lượng | 15 màn, mỗi màn 5 khung cho mỗi nửa |
| Game tham chiếu | *Level Devil*, *Trap Adventure* (bẫy troll khó đoán), *NowLoading Forever* (cảm giác bị troll mà vẫn cười) |

**Nguồn cảm hứng.** Trong phần lớn game troll, người chơi là nạn nhân và cái bẫy nằm yên một chỗ. Ở đây người chơi là kẻ giăng bẫy, còn nạn nhân biết quan sát, biết nhớ và biết trả đũa.

### Cảm giác của người chơi (Player Fantasy)

Nửa đầu, bạn **khoái chí vì lừa được một kẻ tự tin thái quá**. Nửa sau, bạn phì cười vì chính mình sập bẫy. Hai cảm xúc này cần nhau: càng ác tay ở nửa đầu, bạn càng thấm ở nửa sau.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Lừa một cái đầu biết nghĩ** | Đối thủ thật sự tính đường và thật sự học | Bẫy nào thắng chỉ vì hắn ngốc thì sửa hắn, không thêm bẫy |
| **Bẫy nào cũng đoán được từ hình** | Mỗi bẫy có một luật nói được trong một câu | Bẫy cần giải thích dài thì bỏ; chiều sâu phải đến từ cách ghép |
| **Ác nhưng công bằng** | Khi người chơi phải chạy, khung nào cũng có đường qua một khi đã biết hết bẫy | Người chơi được phép tức vì bị lừa, không được phép tức vì bất khả thi |
| **Câu chuyện là bản đồ** | Mỗi cảnh trong truyện sinh ra đúng một chướng ngại | Chướng ngại không gắn với tình tiết truyện thì bỏ |

**Game không có:** sửa bẫy sau khi đã cho ProGamer chạy; khung bất khả thi ở ván trả thù; điểm thưởng cho việc dùng lại mãi một trò.

## 4. Vòng chơi chính

```
 Đặt bẫy cho khung ──► Khóa khung, xem hắn chạy ──► Hắn chết, học bẫy, chạy lại ──► Hết máu: đổi vai ──► Chạy qua bẫy của hắn
          ▲                                                                                               │
          └──────────────────────────── lên cấp: mở bẫy mới, chọn thẻ nâng cấp, sang màn sau ◄─────────────┘
```

| Bước | Bạn là | Diễn biến | Người chơi cảm thấy gì |
|---|---|---|---|
| Đặt bẫy | Người làm màn | Đặt bẫy cho khung đang tới lượt rồi cho ProGamer chạy. Từ lúc đó khung bị khóa | Tính toán, háo hức |
| Xem hắn chạy | Khán giả | Dính bẫy thì hắn mất 1 máu, học loại bẫy đó và chạy lại đúng khung cũ. Qua được thì bạn đặt bẫy cho khung kế | Khoái chí hoặc tức |
| Đổi vai | Nạn nhân | ProGamer hết máu là hai bên đổi vai. Bạn có 5 máu để chạy qua 5 khung do hắn bày | Bất ngờ, phì cười |
| Lên cấp | Người làm màn | Mở thêm một loại bẫy, chọn 1 trong 3 thẻ nâng cấp. ProGamer cũng nhận thêm chiêu hoặc máu | Muốn thử đồ mới |

Hai cách thua. ProGamer qua hết 5 khung thì bạn đặt bẫy lại từ đầu màn. Bạn hết máu ở nửa sau thì chỉ chạy lại nửa sau.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| ProGamer tính đường và học bẫy | Lừa một cái đầu biết nghĩ | Mỗi bẫy là một ván cược về điều hắn đang tin |
| Khóa khung sau khi chạy | Lừa một cái đầu biết nghĩ | Không thử bừa được, phải tính trước |
| Trí nhớ qua các màn | Lừa một cái đầu biết nghĩ | Buộc xoay vòng cả kho bẫy |
| Chiêu có chỗ hở | Lừa một cái đầu biết nghĩ | Mỗi chiêu mới là một câu đố mới |
| 18 bẫy, luật một câu | Bẫy nào cũng đoán được từ hình | Chiều sâu từ cách ghép |
| Chuỗi bẫy trả thù khoanh đỏ | Ác nhưng công bằng | Mỗi lần chết đổi lấy một thông tin dùng được |
| Đập bẫy khi đường bị bít | Ác nhưng công bằng | Người chơi đặt được mọi thứ, nhưng bít đường thành nước đi phí |
| Mỗi màn mượn một câu chuyện | Câu chuyện là bản đồ | Nhận ra câu chuyện là đoán được luật |
| Khung livestream và chat | Bẫy nào cũng đoán được từ hình | Gợi ý nằm trong thế giới game |

## 6. Hệ thống

### 6.1 Khóa khung và số bẫy

**Vì sao khóa khung sau khi chạy.** Nếu được sửa bẫy sau mỗi lần hắn chết, cách chơi tốt nhất sẽ là thử bừa. Khóa khung biến mỗi lần đặt thành một ván cược: bạn phải tính trước hắn sẽ học gì ở lần chết thứ nhất, và đi đường nào ở lần thứ hai.

**Vì sao số bẫy bằng số máu.** Mỗi khung được đặt số bẫy đúng bằng số máu của ProGamer ở màn đó, từ 3 tới 6. Đối thủ trâu hơn thì bạn có nhiều đồ chơi hơn, nên màn sau rộng ra chứ không chỉ khó lên.

### 6.2 ProGamer: cách hắn nghĩ

ProGamer tính trọn đường từ chỗ đứng tới lá cờ, chọn giữa đi bộ và nhiều kiểu nhảy, rồi né mọi thứ hắn biết. Thứ hắn không biết mới giết được hắn.

| Tình huống | Cách xử lý của ProGamer |
|---|---|
| Bẫy nhìn thấy được | Tính vào đường đi và né |
| Bẫy ẩn, hoặc bẫy trông vô hại | Không đề phòng, trừ khi có chiêu dò đúng loại đó |
| Loại bẫy từng làm hắn chết | Nhớ suốt màn, nhận ra ở mọi chỗ và tự tìm cách né riêng cho loại đó |
| Nhiều bẫy góp phần vào một cái chết | Học tất cả bẫy đã góp phần trong 2,5 giây cuối, không chỉ bẫy kết liễu |
| Đường bị bít kín | Đập vỡ đúng một bẫy để mở đường, rồi chạy tiếp |

Có thể cấm người chơi bít kín đường, nhưng lệnh cấm sẽ cắt ngang lúc họ đang bày trò. Cho hắn đập bẫy thì người chơi vẫn đặt được mọi thứ mình muốn, còn việc bít đường trở thành một nước đi phí bẫy thay vì một cách thắng chắc.

### 6.3 Trí nhớ qua các màn

Từ màn 5, ProGamer mang theo ký ức về những loại bẫy vừa giết hắn gần đây nhất. Đầu màn, game ghi rõ hắn đang nhớ những bẫy nào.

| Màn | 1–4 | 5–6 | 7–8 | 9–11 | 12–13 | 14–15 |
|---|---|---|---|---|---|---|
| Số loại bẫy nhớ sẵn | 0 | 1 | 2 | 3 | 4 | 5 |

Luật này chặn thói quen dùng mãi một bộ bẫy mạnh. Người chơi phải xoay vòng cả kho bẫy, và một loại bẫy lâu không dùng sẽ lợi hại trở lại.

### 6.4 Chiêu và chỗ hở

Chiêu nào cũng mạnh ở một chỗ và hở ở một chỗ. Khung chat nhắc người chơi về chỗ hở.

| Chiêu (màn xuất hiện) | Tác dụng | Chỗ hở để khai thác |
|---|---|---|
| Lướt (1) | Mỗi mạng một lần, lướt 4 ô sát mặt đất khi hết đường | Bẫy ẩn đặt ở chỗ hắn lướt tới |
| Mắt Diều Hâu (2) | Thấy bẫy ẩn dưới đất trong 2 ô trước mặt | Đang nhảy thì không thấy, không nhìn lên trần |
| Bất Tử 1 Lần (3) | Lần dính bẫy đầu tiên trong màn không mất máu | Dùng một bẫy rẻ để phá |
| Cẩn Thận (4) | Dừng lại dò 6 ô trước mỗi cú nhảy | Chính lúc đứng dò: cát lún, đá rơi |
| Ném Dép (5) | Ném dép vào chỗ sắp đáp để thử bẫy | Sàn hai lớp chỉ nứt khi dính dép |
| Nhảy Đôi (6) | Nhảy cao và xa hơn khi chỗ đáp không an toàn | Bay cao dễ dính bẫy trên trần |
| Hồi Sinh Phượng Hoàng (7) | Nâng cấp của Bất Tử: sống lại ngay tại chỗ | Mỗi màn một lần |
| Lượn (8) | Bay chậm, xa tới 6 ô | Ở trên không lâu: đá rơi, trần sập |
| Thiên Nhãn (9) | Nâng cấp của Mắt Diều Hâu: thấy 3 ô, kể cả khi đang bay | Vẫn không nhìn lên trần |
| Phân Thân (10) | Nâng cấp của Ném Dép: 3 phân thân chạy trước dò đường mỗi mạng | Làm hắn tốn phân thân vào chỗ vô hại |
| Tua Thời Gian (11) | Chết thì tua lại 2 giây và học luôn bẫy đó | Mỗi màn một lần |
| Dịch Chuyển Tức Thời (12) | Nâng cấp của Lướt: hiện ra cách 4 ô, xuyên cả bẫy cao | Khoảng cách luôn là 4 ô, đoán được chỗ hiện ra |

### 6.5 Mười tám loại bẫy

Bẫy chia thành 5 nhóm. Mỗi nhóm khai thác một kiểu tin tưởng của đối thủ, có màu và dấu riêng trên bảng chọn.

| Nhóm | Khai thác điều gì | Các bẫy |
|---|---|---|
| Chặn đường | Hắn thấy và chắc chắn né, nên dùng để ép hắn nhảy đúng chỗ bạn muốn | Gai, Gai đuổi |
| Ẩn dưới đất | Hắn tin mặt đất trống là an toàn | Sàn sập, Sàn hai lớp, Cát lún, Đảo trọng lực |
| Trên đầu | Hắn không bao giờ nhìn lên | Búa, Đá rơi, Khối vô hình, Trần sập, Đầu rồng |
| Đội lốt | Hắn tin vào những thứ trông có ích | Cờ đích giả, Lò xo phản chủ, Băng trơn, Cổng dịch chuyển |
| Mồi nhử | Ít khi tự giết, nhưng đưa hắn tới chỗ bẫy khác | Hố ảo ảnh, Bóng ma kỷ lục, Dây leo trói chân |

Mỗi bẫy chỉ có một luật ngắn, nhưng nối luật của bẫy này vào luật của bẫy kia thì thành một cái bẫy mới:

| Cách ghép | Vì sao ăn |
|---|---|
| Lò xo phản chủ + Cát lún ngay phía sau | Lò xo hất ngược đúng 2 ô, cát lún rộng 2 ô nằm đúng chỗ rơi |
| Hố ảo ảnh + Sàn sập cách 2 ô | Hắn nhảy qua cái hố không có thật và đáp trúng sàn sập |
| Dây leo trói chân + Đá rơi | Bị giữ chân 0,6 giây ngay dưới tảng đá |
| Bóng ma kỷ lục + bẫy ẩn cách 2 ô | Mải nhảy theo kỷ lục nên quên dò bẫy |
| Trần sập treo trên hố | Trần thấp chặn cú nhảy, hắn cụng đầu rơi xuống hố |

Người chơi có thể bật đường ProGamer định đi trước khi khóa khung. Thông tin này để công khai vì câu đố nằm ở chỗ bẻ cong đường đi đó, không nằm ở việc đoán mò.

### 6.6 Đổi vai: ván trả thù

![Ván trả thù: bẫy đã dính được khoanh bút đỏ và đánh số để lần sau người chơi né.](img/tra-thu.jpg)

ProGamer không rải bẫy ngẫu nhiên. Với mỗi khung, hắn đoán trước người chơi sẽ đi đường nào và bày một chuỗi bẫy ẩn: 2 bẫy ở màn 1–3, 3 bẫy từ màn 4.

1. Bẫy thứ nhất nằm trên đường bạn đi khi chưa biết gì.
2. Bẫy thứ hai nằm trên đường bạn chọn sau khi đã biết bẫy thứ nhất.
3. Bẫy cuối là chiêu tủ của hắn, nằm trên đường bạn chọn khi đã biết các bẫy trước: Đảo phím (trái phải đổi chỗ 3 giây) hoặc Cúp điện (màn hình tối 1,5 giây).

Các bẫy trước ưu tiên lấy đúng những loại bẫy ẩn bạn đã dùng trong màn, nên bạn bị trả lại món mình đã gửi. Cách bày này tạo nhịp hài quen thuộc của game troll: vừa đắc ý vì né được cái đầu thì dính ngay cái sau.

Bẫy đã dính được khoanh đỏ suốt ván trả thù, và bẫy đứng yên một chỗ giữa các lần chạy lại. Khi đã biết cả chuỗi, khung luôn còn ít nhất một đường qua.

### 6.7 Tiến triển và phần thưởng

| Hệ thống | Vai trò |
|---|---|
| Mở bẫy theo màn | Mỗi màn từ 2 tới 14 mở một loại bẫy. Lịch cố định bảo đảm người chơi luôn có đủ đồ để thắng màn kế |
| Thẻ nâng cấp | Sau mỗi màn chọn 1 trong 3 thẻ: thêm ô bẫy, thêm búa, mở sớm bẫy, thêm máu hoặc thêm kỹ năng cho nửa sau |
| Điểm troll | Điểm của vai đặt bẫy: 40 điểm khi hạ bằng bẫy mới, chỉ 10 điểm khi dùng lại trò cũ. Điểm số khen sự sáng tạo |
| Điểm kỹ năng | Kiếm bằng cách né bẫy ở nửa sau, dùng để mua Chân Nhẹ, Da Dày, Lướt, Soi Bẫy |

## 7. Tiến trình và độ khó

### Nguyên tắc thiết kế màn

- Mỗi màn là một câu chuyện, 5 khung là 5 cảnh nối tiếp nhau.
- Trừ cảnh mở đầu của màn 1, mỗi cảnh có một bẫy tự nhiên lấy từ tình tiết truyện. ProGamer biết luật của gần hết số bẫy này nên né được; chúng ở đó để ép đường đi của hắn, còn người chơi ghép bẫy của mình vào chỗ bị ép.
- Khung 5 là khung trùm, gom lại những ý đã dạy trong màn.
- Mỗi màn mang một câu ẩn ý, hiện ra khi vào màn và khi qua màn.

![Bốn cảnh: Nước dâng, Ngựa sắt phun lửa, Hỏa Diệm Sơn, Hang đại bàng.](img/bon-canh.jpg)

### Ví dụ: màn 1, Jack và cây đậu thần

Màn 1 chọn truyện ai cũng biết để người chơi chỉ phải học luật, không phải học bối cảnh.

| Khung | Bẫy tự nhiên | Điều người chơi học được |
|---|---|---|
| 1. Vườn nhà Jack | Không có | Đặt bẫy, thấy hắn né bẫy lộ, nhận ra chỗ hắn đáp sau hố |
| 2. Mầm đậu vươn lên | Mầm đậu nhọn chiếm chỗ đáp quen thuộc | Đổi chỗ đáp là đổi chỗ đặt bẫy |
| 3. Trên mây | Tia sét bật tắt theo nhịp | Chỗ hắn đứng chờ cũng là chỗ đặt bẫy |
| 4. Bàn ăn khổng lồ | Ngón tay khổng lồ quét qua lại | Canh nhịp rồi đặt bẫy ngay phía sau |
| 5. Chạy trốn, chặt cây đậu | Hạt đậu khổng lồ lăn ngược | Khung trùm: hố rộng, vật lăn và mọi thứ đã học |

### Mười lăm màn

| Màn | Câu chuyện | Máu | Bẫy mới | Ẩn ý |
|---|---|---|---|---|
| 1 | Jack và cây đậu thần | 3 | 5 bẫy cơ bản | Leo lên bằng của người khác thì sớm muộn cũng phải chạy xuống |
| 2 | Thạch Sanh | 3 | Khối vô hình | Kẻ khéo miệng cướp công người hiền: thứ trông linh thiêng cũng có thể là bẫy |
| 3 | Sơn Tinh Thủy Tinh | 3 | Lò xo phản chủ | Thắng không nhờ mạnh nhất mà nhờ đến đúng lúc |
| 4 | Sự tích cây khế | 4 | Gai đuổi | Chỗ nhiều vàng nhất là chỗ nguy hiểm nhất |
| 5 | Ba chú heo con | 4 | Băng trơn | Nhà dựng vội thì đổ vội |
| 6 | Cô bé quàng khăn đỏ | 4 | Trần sập | Đường tắt và lời ngọt là bẫy của sói |
| 7 | Tấm Cám | 4 | Cát lún | Thứ đẹp đẽ nhất thường được đem ra làm mồi |
| 8 | Alibaba và bốn mươi tên cướp | 5 | Sàn hai lớp | Biết câu thần chú mở cửa chưa chắc đã biết đường ra |
| 9 | Thánh Gióng | 5 | Đầu rồng | Sức mạnh thật lớn lên từ cơm của cả làng |
| 10 | Mị Châu Trọng Thủy | 5 | Dây leo trói chân | Tin nhầm người là mất cả thành |
| 11 | Alice ở xứ sở thần tiên | 5 | Hố ảo ảnh | Trông như hố có khi là đất: đừng tin mắt mình |
| 12 | Lâu đài ma | 6 | Bóng ma kỷ lục | Ngôi nhà nhớ hết những người từng thua trong nó |
| 13 | Tây Du Ký | 6 | Cổng dịch chuyển | Càng nhiều phép biến hóa càng cần tỉnh táo |
| 14 | Giấc mơ ngược | 6 | Đảo trọng lực | Ngủ quên trong chiến thắng thì tỉnh dậy trong ác mộng |
| 15 | Tháp Rồng | 6 | Đã đủ bộ | Mọi bẫy bạn từng đặt đều quay lại thử chính bạn |

Năm bẫy cơ bản của màn 1 là Gai, Sàn sập, Búa, Đá rơi và Cờ đích giả. Mười hai màn dựa trên truyện có sẵn; Lâu đài ma, Giấc mơ ngược và Tháp Rồng là truyện tự sáng tác.

### Bẫy tự nhiên của 75 cảnh

| Màn | Khung 1 | Khung 2 | Khung 3 | Khung 4 | Khung 5 |
|---|---|---|---|---|---|
| 1 | Không có | Mầm đậu nhọn | Tia sét trên mây | Ngón tay khổng lồ gõ bàn | Hạt đậu khổng lồ lăn |
| 2 | Rễ đa trói chân | Cửa miếu giả | Lửa chằn tinh phun ngang | Thạch nhũ hang đại bàng | Sóng thủy cung |
| 3 | Trống đồng | Voi chín ngà húc đá | Gà chín cựa quặp chân | Nước dâng | Núi bật lên |
| 4 | Khế chín rụng | Gió cánh chim thần | Cột nước biển phun | Vàng bạc châu báu | Túi ba gang rách |
| 5 | Sàn nhà rơm | Mái gỗ mục | Hơi thổi của sói | Viên gạch lơ lửng | Lửa dưới nồi nước sôi |
| 6 | Biển chỉ đường giả | Bụi gai mọc | Bông hoa đẹp | Cửa giả nhà bà | Cái đuôi sói quét |
| 7 | Bùn ao | Dòng nước giếng | Chiếc hài thêu | Chim vàng anh bay ngang | Quả thị rơi |
| 8 | Cát lún sa mạc | Cửa đá Vừng ơi | Đồng tiền vàng | Kiếm bốn mươi tên cướp | Thảm bay chở hàng |
| 9 | Chày giã gạo | Nong cơm treo | Lửa ngựa sắt | Tre ngà quật | Gió cuốn lên trời |
| 10 | Cổng thành Cổ Loa | Mũi tên nỏ thần | Lông ngỗng dẫn đường | Cầu tre đường chạy trốn | Sóng biển rùa vàng |
| 11 | Hang thỏ giả | Chai thuốc lơ lửng | Ấm trà đung đưa | Nụ cười mèo Cheshire | Quả cầu cờ vua lăn |
| 12 | Song sắt rơi | Bóng ma trong tranh | Hồn ma bay ngang | Ánh nến ma | Quả chuông tháp |
| 13 | Cành đào đàn hồi | Hỏa Diệm Sơn | Tơ nhện Bàn Tơ | Mây cân đẩu | Băng nhọn sông Thông Thiên |
| 14 | Con lắc đồng hồ | Cánh cửa dịch chuyển | Đường phố lộn ngược | Đồng hồ tan chảy | Chuông báo thức reo |
| 15 | Cổng phép | Vòng phép trọng lực | Bóng ma người chơi cũ | Ván cầu treo mục | Hơi thở rồng |

### Kiểm chứng thiết kế

Một game troll chỉ vui khi công bằng, nên các lời hứa về công bằng được kiểm bằng bot chạy trên chính luật của game.

| Lời hứa | Cách kiểm | Kết quả |
|---|---|---|
| Còn đường thì ProGamer không chết oan | Đặt ngẫu nhiên những bẫy hắn đã biết | 2.569 khung còn đường: né được cả 2.569 |
| Bít kín đường cũng không làm hắn kẹt | Các khung bị bít kín hoàn toàn | 374 khung: đập bẫy rồi qua cả 374 |
| Chuỗi bẫy trả thù đoán đúng đường | So từng bẫy với đường đi dự đoán của người chơi | 375 khung, 1.050 bẫy: tất cả nằm đúng đường |
| Ván trả thù luôn qua được | Rải bẫy trả thù ngẫu nhiên | 4.500 khung: khung nào cũng còn đường |
| Màn nào cũng thắng được | Bot đóng vai người đặt bẫy, chỉ dùng bẫy đã mở | Thắng được cả 15 màn |

Bot cũng cho thấy độ khó tăng đúng ý đồ: hai màn đầu chỉ cần một khung là hạ được ProGamer, còn từ màn 12 bot chỉ vừa đủ số lần hạ cần thiết.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Cả game là nét mực đen mảnh trên giấy, như hình vẽ nguệch ngoạc ở lề vở. Nhân vật là người que, bẫy có viền đen lòng trắng, màu chỉ là một lớp màu nước nhạt theo từng truyện.
- Màu đỏ được để dành cho bút khoanh cảnh báo, nên thấy đỏ trên giấy là biết có nguy hiểm.
- Toàn bộ màn chơi nằm trong màn hình laptop đang phát sóng, có webcam của ProGamer và khung chat. Khung này biến mỗi cái chết thành một trò cười có khán giả.

### 8.2 Âm nhạc

Mỗi màn có một bản nhạc riêng theo xứ sở của câu chuyện: dân ca Anh cho Jack, chất liệu nhạc Việt cho Thạch Sanh và Tấm Cám, thang âm Trung Đông cho Alibaba, rock giao hưởng cho Tháp Rồng.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Lần đầu gặp điều mới | Ghi chú vẽ tay hiện đúng lúc: đặt bẫy, bẫy theo nhịp, đổi vai. Xem lại được bằng nút Hướng dẫn |
| Trước khi bẫy theo nhịp bật | 0,45 giây trước: vòng bút đỏ khoanh vùng nguy hiểm, dấu chấm than, vòng đếm ngược và tiếng báo. Đang bật: khung đỏ nét đứt |
| Suốt màn | Khung chat bình luận theo diễn biến; riêng MOD luôn nói thật và mách chỗ hở của đối thủ, nên gợi ý nằm trong thế giới game thay vì trong hộp thoại |
| Khi chọn bẫy | Mỗi bẫy có một câu tác dụng và một câu mẹo, xếp theo 5 nhóm |
| Đầu màn từ màn 5 | Game ghi rõ ProGamer đang nhớ những bẫy nào |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Chọn và đặt bẫy | Chuột trái | – |
| Xóa bẫy | Chuột phải | – |
| Thả búa | – | Phím cách |
| Chạy (ván trả thù) | – | Mũi tên hoặc A, D |
| Nhảy | – | Phím cách, W hoặc mũi tên lên |
| Lướt | – | Shift |
| Soi bẫy | – | E |

Điện thoại có thao tác chạm cho cả hai nửa. Tiến trình tự lưu sau mỗi màn, có màn hình chọn màn để chơi lại.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Màn | 15, mỗi màn 5 khung cho mỗi nửa |
| Bẫy | 18 loại, 5 nhóm |
| Chiêu của ProGamer | 12 |
| Nhạc | 15 bản, mỗi màn một bản |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| ProGamer | Streamer đối thủ, biết tính đường và học bẫy |
| Khung | Một màn hình trong màn; mỗi màn có 5 khung |
| Khóa khung | Sau khi cho ProGamer chạy, bẫy trong khung không sửa được nữa |
| Bẫy tự nhiên | Chướng ngại lấy từ tình tiết truyện, có sẵn trong khung |
| Đổi vai | Nửa sau của màn, người chơi chạy qua bẫy của ProGamer |
| Ván trả thù | Tên gọi khác của nửa sau |
| Chỗ hở | Điểm yếu đi kèm mỗi chiêu của ProGamer |
| Điểm troll | Điểm của vai đặt bẫy, khen bẫy mới hơn trò cũ |
