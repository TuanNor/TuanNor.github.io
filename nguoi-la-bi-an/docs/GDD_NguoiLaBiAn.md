# Người Lạ Bí Ẩn

**Tài liệu thiết kế game** · Phiên bản 0.3 · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/nguoi-la-bi-an](https://tuannor.github.io/nguoi-la-bi-an/)

![Một đám tang dưới mưa ở nghĩa trang làng. Vị khách lạ cầm ô đen và bông hồng đỏ đứng tách khỏi đám họ hàng.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game quản lý hài đen. Bạn điều hành một dịch vụ cho thuê "người lạ bí ẩn": khách đặt hàng khi còn sống, và trong đám tang của họ, một vị khách lạ xuất hiện, khóc lặng lẽ rồi rời đi, để cả họ hàng thắc mắc cả đời.
- **Người chơi làm gì:** đọc hồ sơ khách, dùng ngân sách của khách để thuê diễn viên và chọn đạo cụ, rồi theo dõi đám tang diễn ra, xử lý sự cố và bấm **F** vào đúng khoảnh khắc thiêng.
- **Bài toán chính:** ba tiêu chí chấm điểm (Hoành tráng, Trang trọng, Bí ẩn) kéo nhau theo các hướng khác nhau, và mỗi đồng tiết kiệm được là lợi nhuận của bạn.
- **Bản chơi thử:** 3 địa điểm, 9 đám tang, khoảng 25–30 phút, chạy trên trình duyệt máy tính.
- **Nền tảng hướng tới:** PC, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Quản lý, lên kế hoạch sự kiện, hài đen |
| Góc nhìn | 2D pixel art, camera nhìn chéo từ trên xuống (góc 3/4, khoảng 75°) |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt) |
| Người chơi mục tiêu | 18–35 tuổi, chơi casual đến mid-core, thích game "công việc" có câu chuyện như *Papers, Please* |
| Thời lượng một đơn | 3–4 phút: 1–2 phút lên kế hoạch, 72 giây đám tang, 30 giây chấm điểm |
| Game tham chiếu | *Papers, Please* (mỗi ngày một bài toán có ngân sách), *Two Point Hospital* (quản lý hài hước), *Hitman* (giữ bí mật giữa đám đông) |

**Nguồn cảm hứng.** Ở Mỹ có một dịch vụ tên Dark Secret: với khoảng 500 USD, họ cử một người lạ đến dự đám tang, diễn như thể từng có một mối quan hệ đặc biệt với người đã khuất, rồi biến mất không lời giải thích. Game đặt ý tưởng đó vào đám tang Việt: khăn tang trắng, bát hương, cúc vàng, ban kèn và một đám họ hàng rất hay bàn tán.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **người dàn dựng câu chuyện cuối cùng** mà người đã khuất muốn để lại. Không ai biết bạn tồn tại, nhưng nhiều năm sau, ở mọi đám giỗ, họ hàng vẫn hỏi nhau về vị khách lạ của bạn.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Mỗi đồng đều là một lựa chọn** | Ngân sách của khách là áp lực nằm sau mọi quyết định | Tính năng không tạo ra đánh đổi về tiền thì xếp sau hoặc bỏ |
| **Bí ẩn là sản phẩm** | Khách không mua một đám tang, khách mua một câu hỏi không ai trả lời được | Phải chọn giữa giải thích rõ và để ngỏ thì chọn để ngỏ |
| **Hài đen nhưng tôn trọng người đã khuất** | Cái hài đến từ người sống (họ hàng tò mò, diễn viên quên vai, phóng viên), không đến từ cái chết | Một câu đùa chế giễu người đã khuất thì bỏ; một sự cố hài do người sống gây ra thì giữ |

**Game không có:** chiến đấu, máu me hay yếu tố siêu nhiên (sự bí ẩn đến từ con người); quản lý nhiều chi nhánh (mỗi đơn phải là một bài toán cụ thể); và lời giải cho bí mật của khách.

## 4. Vòng chơi chính

```
 Sổ đơn hàng ──► Hồ sơ khách ──► Lên kế hoạch ──► Đám tang (72 giây) ──► F trước mộ ──► Chấm điểm
      ▲                                                                                     │
      └─────────────────────── mở đơn mới, chơi lại để lấy kết quả tốt hơn ◄─────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Hồ sơ khách | Đọc tuổi, nghề, mong muốn và lời dặn về gia đình; xem ngân sách và ba ngưỡng | Tò mò về con người này |
| Lên kế hoạch | Thuê một diễn viên, chọn đạo cụ; ba thanh dự báo cập nhật ngay | Phân vân: tiết kiệm hay chắc ăn |
| Đám tang | Xem kế hoạch chạy, xử lý sự cố, bấm F đúng lúc | Căng thẳng nhẹ, trang nghiêm |
| F trước mộ | Bấm F lần cuối, cả họ cúi đầu | Khép lại một câu chuyện |
| Chấm điểm | Xem ba thanh, sao, tiền công, câu bàn tán của họ hàng | Hài lòng hoặc muốn làm lại |

Bản chơi thử được dựng để trả lời một câu hỏi: người chơi có thấy vui khi phải đánh đổi giữa ba tiêu chí với ngân sách giới hạn, rồi tận mắt xem kế hoạch của mình chạy (hoặc đổ vỡ) không.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Ngân sách và lợi nhuận | Mỗi đồng là một lựa chọn | Tiền thừa là điểm thưởng thật của người chơi |
| Ba thanh điểm và ngưỡng | Mỗi đồng là một lựa chọn | Mỗi món đồ cộng thanh này, trừ thanh kia |
| Luật riêng của từng khách | Bí ẩn là sản phẩm | Đọc kỹ hồ sơ mới biết khách muốn gì |
| Diễn viên có tính cách | Hài đen, tôn trọng | Rẻ thì hay quên vai, đắt thì gần như không sai |
| Sự cố trong đám tang | Hài đen, tôn trọng | Người sống gây chuyện, người chơi dập chuyện |
| Nút F và khoảnh khắc thiêng | Hài đen, tôn trọng | Một nghi thức nghiêm túc, đặt trong một câu đùa của internet |
| Câu bàn tán sau đám tang | Bí ẩn là sản phẩm | Cho người chơi thấy "sản phẩm" của mình đã thành công tới đâu |
| Ba địa điểm | Bí ẩn là sản phẩm | Mỗi nơi giữ bí mật theo một cách khác |

## 6. Hệ thống

### 6.1 Đơn hàng, ngân sách và tiền công

Mỗi đơn có: ngân sách, ba ngưỡng tối thiểu, số sự cố dự kiến và 1–3 luật riêng ghi trong hồ sơ.

Chi phí của kế hoạch là tổng giá diễn viên và đạo cụ, không được vượt ngân sách. Sau đám tang, khách trả tiền theo số ngưỡng đạt được:

> **Tiền công = Ngân sách × (40% + 20% × số ngưỡng đạt)** · **Lợi nhuận = Tiền công − Chi phí**

Đạt cả ba ngưỡng thì nhận đủ ngân sách. Mỗi ngưỡng trượt mất 20%, nên trượt không thành thua hẳn, nhưng một kế hoạch quá tiết kiệm có thể lỗ.

**Ví dụ (đơn ông Tư, ngân sách 400 $):** thuê Cô Mai (50 $), chọn Mưa nhân tạo (80 $), Thư tay (25 $), Ô đen (20 $), Đèn lồng (40 $). Chi phí 215 $.
Đạt cả ba ngưỡng: lợi nhuận 400 − 215 = **185 $**. Trượt một ngưỡng: 400 × 80% − 215 = **105 $**.

Mỗi đơn hiện từ 1 đến 3 sao, mỗi ngưỡng đạt được một sao. Sổ đơn hàng lưu kết quả tốt nhất của từng đơn; người chơi có thể làm lại bất cứ đơn nào đã mở.

### 6.2 Ba thanh điểm

| Thanh | Đo điều gì | Thường tăng nhờ | Thường giảm vì |
|---|---|---|---|
| **Hoành tráng** | Đám tang có đủ "hoành tráng" không | Limousine, vòng hoa, ban kèn | Kế hoạch quá đơn sơ |
| **Trang trọng** | Không khí có nghiêm trang không | Diễn viên khóc thật, đèn lồng, bấm F đúng lúc | Kèn trống, kính râm, diễn viên cười nhầm, bấm F sai lúc |
| **Bí ẩn** | Họ hàng có thắc mắc được không | Thư không tên, khói sương, ô đen, diễn viên lạnh lùng | Vòng hoa ghi tên, bị hỏi chuyện, bị chụp ảnh |

> **Điểm mỗi thanh = Nền của địa điểm + Diễn viên + Đạo cụ + Luật riêng của khách + Diễn biến trong đám tang**, giới hạn trong khoảng 0–100.

Ví dụ trên (đơn ông Tư ở nghĩa trang làng): Hoành tráng 25, Trang trọng 65, Bí ẩn 70, so với ngưỡng 25 / 40 / 40, đạt cả ba. Phần Bí ẩn gồm: nền 5, Cô Mai 10, mưa 15, thư 20, ô 10, và luật riêng "lá thư không tên" của ông Tư thêm 10.

Lúc lên kế hoạch và lúc đám tang diễn ra, thanh chỉ hiện độ dài và vạch ngưỡng màu trắng, không hiện số, để người chơi cảm nhận bằng mắt thay vì tính như bảng tính. Màn chấm điểm mới hiện số.

Nền của từng địa điểm:

| Địa điểm | Hoành tráng | Trang trọng | Bí ẩn |
|---|---|---|---|
| Nghĩa trang làng | 5 | 25 | 5 |
| Nghĩa trang thành phố | 10 | 20 | 10 |
| Đồi thông | 5 | 30 | 15 |

### 6.3 Diễn viên

Mỗi đám tang thuê đúng một diễn viên đóng vai vị khách lạ.

| Diễn viên | Tính cách | Giá | Hoành tráng | Trang trọng | Bí ẩn | Tỉ lệ quên vai | Tự đuổi họ hàng tò mò | Mở từ |
|---|---|---|---|---|---|---|---|---|
| Cô Mai | Tân binh | 50 $ | 0 | +10 | +10 | 55% | – | Tuần 1 |
| Anh Khải | Lạnh như băng | 100 $ | +5 | +5 | +25 | 25% | 50% | Tuần 1 |
| Bà Lan | Nước mắt thật | 120 $ | 0 | +20 | +10 | 10% | – | Tuần 1 |
| Ông Quý | Bóng ma già | 170 $ | +10 | +15 | +30 | 5% | 40% | Tuần 2 |

Giá diễn viên là cách game "bán" sự an toàn: diễn viên rẻ tiết kiệm được tiền nhưng sinh thêm việc trong đám tang.

### 6.4 Đạo cụ

| Đạo cụ | Giá | Hoành tráng | Trang trọng | Bí ẩn | Trong cảnh |
|---|---|---|---|---|---|
| Limousine đen | 150 $ | +25 | +5 | +15 | Xe chạy vào, khách lạ bước xuống, cuối buổi xe đi |
| Ô đen bóng | 20 $ | 0 | +5 | +10 | Khách lạ che ô suốt buổi |
| Mưa nhân tạo | 80 $ | +10 | +10 | +15 | Mưa rơi khắp cảnh, có tiếng mưa |
| Hoa hồng đỏ thẫm | 30 $ | +5 | +5 | +10 | Khách lạ cầm theo, đặt lên mộ khi rời đi |
| Kính râm đen | 15 $ | 0 | −3 | +8 | Không ai thấy mắt khách lạ |
| Thư tay niêm phong | 25 $ | 0 | +5 | +20 | Lá thư không tên xuất hiện trên mộ sau khi khách lạ đi |
| Đèn lồng giấy | 40 $ | +10 | +10 | 0 | Hai ngọn đèn hai bên mộ |
| Khói sương | 60 $ | +5 | 0 | +15 | Sương dày trôi qua cảnh |
| Vòng hoa khổng lồ | 70 $ | +25 | +5 | −10 | Vòng hoa có ruy băng ghi tên người gửi |
| Ban kèn trống | 90 $ | +30 | −5 | −5 | Ba người thổi kèn, ai cũng quay lại nhìn |

Vòng hoa và ban kèn là hai món "bẫy": rất mạnh về Hoành tráng nhưng làm giảm thanh khác, và một số khách có luật riêng phạt nặng hai món này.

### 6.5 Đám tang trực tiếp

Mỗi đám tang dài 72 giây, chạy theo một dòng thời gian cố định để người chơi học được nhịp và đoán trước được khoảnh khắc thiêng.

| Giây | Nhịp | Điều xảy ra trong cảnh |
|---|---|---|
| 0 | Tụ tập | Họ hàng đứng quanh mộ |
| 10 | Khách lạ xuất hiện | Có limousine: xe chạy vào, khách lạ bước xuống và đi tới chỗ đứng (tới giây 20). Không có: khách lạ đi bộ vào từ mép phải |
| 26 | Hạ huyệt | Quan tài hạ xuống trong 7 giây. **Khoảnh khắc thiêng 1** (27–30,5 giây) |
| 38 | Khóc | Khách lạ đứng lặng, nước mắt rơi |
| 54 | Rời đi | Khách lạ quay lưng bước đi, đặt hoa hồng lên mộ nếu có. **Khoảnh khắc thiêng 2** (55–58,5 giây). Lá thư xuất hiện ở giây 58, limousine chạy đi ở giây 62 |
| 66 | Nhìn theo | Cả họ nhìn theo |
| 72 | F trước mộ | Chờ người chơi bấm F để kết thúc buổi lễ |

#### Sự cố

Sự cố rơi vào các khoảng 13–23 giây, 31–35 giây và 39–52 giây, không bao giờ trùng khoảnh khắc thiêng, để người chơi không phải chọn giữa dập sự cố và bấm F. Mỗi sự cố cho **4,5 giây** để xử lý, hiện bằng một biểu tượng vàng trên đầu nhân vật, có vòng thời gian khép dần (chuyển đỏ khi còn dưới 30%).

| Sự cố | Tín hiệu trong cảnh | Cách xử lý | Xử lý kịp | Để lỡ |
|---|---|---|---|---|
| **Họ hàng tò mò** | Dấu ! trên đầu một người họ hàng đang đi về phía khách lạ | Bấm vào người đó, hoặc phím E | Bí ẩn +2 | Bí ẩn −15 |
| **Diễn viên quên vai** | Dấu ? trên đầu khách lạ, khách lạ nhìn quanh lúng túng | Bấm vào diễn viên, hoặc phím E | Trang trọng +2 | Trang trọng −10, Bí ẩn −8 |
| **Phóng viên săn ảnh** (từ tuần 2) | Dấu ! trên đầu người cầm máy ảnh đi vào từ mép phải | Bấm vào phóng viên, hoặc phím E | Bí ẩn +2 | Bí ẩn −15, màn hình chớp đèn flash |

Mỗi sự cố được chọn như sau: trước hết tung theo tỉ lệ quên vai của diễn viên; nếu không phải quên vai thì từ tuần 2 có 45% là phóng viên, còn lại là họ hàng tò mò. Với họ hàng tò mò, Anh Khải (50%) và Ông Quý (40%) có thể tự khiến người đó ngại quay về chỗ, được Bí ẩn +3 mà người chơi không cần làm gì.

Họ hàng tò mò đứng bên trái mộ sẽ đi vòng phía dưới huyệt, không băng qua huyệt. Phím E luôn xử lý sự cố sắp hết giờ nhất.

### 6.6 Nút F và khoảnh khắc thiêng

"Press F to pay respects" vốn là một câu đùa nổi tiếng của game thủ. Ở đây nó thành một nghi thức nghiêm túc, gồm hai phần:

| Phần | Quy tắc |
|---|---|
| **Bấm F đúng lúc** | Bấm trong khoảnh khắc thiêng: Trang trọng +8, mỗi khoảnh khắc tính một lần. Bấm ngoài khoảnh khắc hoặc bấm lại lần nữa: Trang trọng −4, kèm một phản ứng của họ hàng ("Ủa, đã tới lúc đâu?") |
| **F trước mộ** | Sau giây 72, buổi lễ chỉ kết thúc khi người chơi bấm F: chuông vang, cả họ cúi đầu, cảnh tối dần, một vệt sáng rọi xuống mộ |

Khoảnh khắc thiêng được báo bằng **ba tín hiệu ngay trong cảnh**: chuông vang một lần kèm vòng sóng lan ra từ mộ, cả họ cùng cúi đầu, cảnh tối dịu lại trừ khu mộ. Game không dùng nút nhắc hay thanh đếm ngược, để F mang cảm giác một nghi thức chứ không phải một thao tác bấm nút theo nhắc.

![Khoảnh khắc thiêng lúc hạ huyệt: chuông vang, cả họ cúi đầu, cảnh tối lại quanh mộ.](img/khoanh-khac-thieng.png)

### 6.7 Kết quả và câu bàn tán

Màn chấm điểm cho biết: ba thanh kèm số và ngưỡng, số sao, sổ sách (tiền công, chi phí, lợi nhuận), số lần bấm F, và toàn bộ diễn biến (luật riêng nào đã cộng trừ, sự cố nào xử lý kịp).

Kết quả của thanh Bí ẩn được kể lại bằng một câu bàn tán của họ hàng, vì đó chính là "sản phẩm" khách đã mua:

| Bí ẩn | Họ hàng nói gì |
|---|---|
| Từ 85 | Một năm sau, đám giỗ vẫn chỉ bàn một chuyện: "Rốt cuộc vị khách lạ đó là ai?" |
| 60–84 | Họ hàng bàn tán suốt bữa cơm, rồi chia làm hai phe giả thuyết |
| 35–59 | Có người thắc mắc được vài hôm, rồi quên |
| Dưới 35 | Cô cháu họ nhận ra vị khách lạ từng đóng quảng cáo dầu gội. Bí mật không giữ nổi qua bữa trưa |

## 7. Tiến trình và độ khó

Chín đơn chia làm ba tuần, mỗi tuần ở một địa điểm. Trong một tuần, đơn sau mở khi đã chơi đơn trước. Tuần sau mở khi đã chơi hết tuần trước. Hết mỗi tuần có bảng tổng kết và danh hiệu theo tổng số sao của tuần: từ 8 sao là "Đạo diễn của những câu hỏi", 5–7 sao là "Người lạ chuyên nghiệp", dưới 5 sao là "Vẫn còn bị nhận ra".

| # | Khách | Địa điểm | Ngân sách | Ngưỡng H / T / B | Sự cố | Luật riêng | Số kế hoạch đạt 3 sao |
|---|---|---|---|---|---|---|---|
| 1 | Ông Tư, sửa xe đạp | Làng | 400 $ | 25 / 40 / 40 | 2 | Thư tay: Bí ẩn +10 | 1.204 / 1.757 |
| 2 | Bà Hạnh, giáo viên văn | Làng | 550 $ | 35 / 60 / 50 | 3 | Kèn trống: Trang trọng −30 · Hoa hồng: Trang trọng +10 | 908 / 2.861 |
| 3 | Ông Bảy, đại gia | Làng | 650 $ | 70 / 55 / 80 | 4 | Vòng hoa: Bí ẩn −20 · Limousine: Hoành tráng +10 | 156 / 3.058 |
| 4 | Cô Vy, ca sĩ phòng trà | Thành phố | 600 $ | 60 / 60 / 70 | 3 | Mưa: Trang trọng +10 · Kèn trống: Hoành tráng +10, Trang trọng +15 | 1.254 / 3.918 |
| 5 | Ông Khang, kế toán | Thành phố | 500 $ | 30 / 60 / 75 | 4 | Limousine: Trang trọng −10 · Thư tay: Bí ẩn +10 | 788 / 3.248 |
| 6 | Bà Diệu, chủ tiệm vàng | Thành phố | 900 $ | 80 / 60 / 85 | 5 | Vòng hoa: Bí ẩn −25 · Kính râm: Bí ẩn +5 | 203 / 4.096 |
| 7 | Thầy Minh, nghệ nhân đàn bầu | Đồi thông | 550 $ | 35 / 80 / 65 | 4 | Kèn trống: Trang trọng −30 · Khói sương: Trang trọng +10 | 868 / 3.660 |
| 8 | Anh Phong, phi công | Đồi thông | 700 $ | 60 / 50 / 90 | 5 | Limousine: Hoành tráng +5 · Thư tay: Bí ẩn +10 | 917 / 4.086 |
| 9 | Cụ Nguyệt, 96 tuổi | Đồi thông | 1.000 $ | 80 / 75 / 95 | 6 | Hoa hồng: Bí ẩn +10 · Vòng hoa: Bí ẩn −25 · Kèn trống: Trang trọng −20 | 28 / 4.096 |

*H / T / B: Hoành tráng / Trang trọng / Bí ẩn.*

**Cách đọc cột cuối.** Một chương trình thử toàn bộ tổ hợp diễn viên và đạo cụ nằm trong ngân sách của từng đơn (số sau dấu gạch chéo), rồi đếm số tổ hợp đạt cả ba ngưỡng khi người chơi bấm F đúng hai lần và không để lỡ sự cố nào. Cột này cho thấy đơn nào cũng thắng được, và độ khó tăng theo đúng ý đồ:

- Mỗi tuần kết bằng một đơn "chặn cửa" có rất ít lời giải (đơn 3: 156, đơn 6: 203, đơn 9: chỉ 28).
- Các đơn giữa tuần dễ thở hơn để người chơi thử đạo cụ và diễn viên mới.
- Số sự cố tăng dần từ 2 lên 6. Kế hoạch lời nhiều nhất thường vừa khít ngưỡng, nên chỉ một sự cố bị lỡ là tụt sao: người chơi tự chọn giữa lời nhiều và chắc ăn.

Một bot chơi tự động cũng đã đi hết 9 đơn bằng kế hoạch an toàn và đạt đủ 27/27 sao.

### Từng tuần dạy một điều mới

| Tuần | Điều mới | Cách dạy |
|---|---|---|
| 1 · Làng | Ba thanh, ngân sách, sự cố họ hàng tò mò và quên vai, nút F | Đơn 1 là màn hướng dẫn (mục 9) |
| 2 · Thành phố | Phóng viên săn ảnh, diễn viên Ông Quý, khách có luật "ngược" (Cô Vy thích kèn trống) | Sự cố đầu tiên của đơn 4 luôn là phóng viên, kèm một lần dừng giải thích |
| 3 · Đồi thông | Ngưỡng Trang trọng và Bí ẩn rất cao, nhiều sự cố cùng lúc | Không dạy thêm; đây là bài thi cuối |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- **Pixel art 320×180**, phóng to giữ cạnh sắc. Camera góc 3/4 để thấy được mặt và dáng người (khóc, cúi đầu, quay sang nhìn), vì sự bí ẩn trong game đến từ con người.
- **Đám đông màu xám ấm**, người thân quấn khăn tang trắng.
- **Đồ người chơi dàn dựng mới có điểm nhấn màu:** đỏ thẫm của hoa hồng và ruy băng, cam của đèn lồng, đen bóng của ô và limousine. Phép thử: người chơi phải nhận ra đồ của mình trong một giây.
- **Vàng hổ phách chỉ dành cho dấu sự cố**, không dùng để trang trí. Dấu sự cố luôn kèm hình dạng (! hoặc ?) và vòng thời gian, không dựa riêng vào màu.
- Mộ chính có ảnh thờ, bát hương với khói bay lên, hai chậu cúc vàng.

### 8.2 Ý đồ của từng địa điểm

Mỗi địa điểm vừa là một không khí khác vừa nói một điều về cách bí mật sống sót.

| Địa điểm | Ánh sáng và màu | Thời tiết, âm thanh nền | Ý đồ |
|---|---|---|---|
| **Nghĩa trang làng** | Nắng chiều tà ấm từ góc trái trên, xanh lá ngả vàng, cây đa, ruộng lúa | Gió nhẹ, lá rơi, tiếng dế | Một đời bình thường khép lại. Ông Tư "chưa từng có bí mật nào", nên bí mật đầu tiên của game là một món quà nhỏ |
| **Nghĩa trang thành phố** | Xanh xám lạnh, hàng bia đá giống hệt nhau, quầng sáng đèn đường trên mặt nhựa ướt | Mưa phùn thường trực | Người chết dễ thành vô danh giữa thành phố. Mối đe dọa mới là ống kính: ở đây, bí mật bị chụp lại |
| **Đồi thông** | Xanh rêu, nắng sớm rọi xiên qua tán thông | Sương trôi thường trực, gió qua rừng thông | Nơi không ai nhìn rõ ai. Bí mật sâu nhất (bảy mươi năm của cụ Nguyệt) được giữ ở chỗ mờ nhất |

![Nghĩa trang thành phố: mưa, đèn đường, một người họ hàng tò mò đang đi về phía vị khách lạ.](img/dam-tang-thanh-pho.png)

![Đồi thông: sương sớm và nắng xiên qua tán thông.](img/dam-tang-doi-thong.png)

### 8.3 Hiệu ứng hình ảnh (VFX)

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Vòng sóng lan từ mộ | Chuông vang ở khoảnh khắc thiêng và lúc F trước mộ | Tín hiệu nhìn thấy được của khoảnh khắc thiêng |
| Đốm sáng vàng bay lên | Bấm F đúng lúc | Thưởng cho một thao tác đúng |
| Viền đỏ quanh màn hình | Bấm F sai lúc, để lỡ sự cố | Báo lỗi mà không cần chữ |
| Chớp đèn flash | Phóng viên chụp được ảnh | Cho người chơi "thấy" bí mật bị lộ |
| Làn khói tan | Xử lý xong một sự cố | Xác nhận thao tác đã có tác dụng |
| Nước mắt, cánh hoa hồng rơi | Khách lạ khóc, lúc rời đi | Kể chuyện không cần chữ |
| Mưa có nước bắn, sương trôi, khói hương, lá rơi | Theo địa điểm và đạo cụ | Không khí riêng cho từng nơi |
| Vệt sáng rọi xuống mộ | F trước mộ | Khung hình đẹp nhất của mỗi đám tang |

### 8.4 Âm thanh (SFX)

Mọi âm thanh được tổng hợp bằng code ngay trong trình duyệt, không cần tải file.

| Nhóm | Âm thanh |
|---|---|
| Nghi thức | Chuông chùa ngân dài: âm thanh mạnh nhất của game, dành riêng cho khoảnh khắc thiêng và F trước mộ |
| Nhân vật và đạo cụ | Bước chân, máy limousine, đóng cửa xe, tiếng giấy thư, kèn, cửa trập máy ảnh |
| Phản hồi | Hai nốt nhẹ khi làm đúng, tiếng trầm khi làm sai, tiếng chuông nhỏ khi có sự cố, tiếng xu khi nhận tiền, tiếng sao khi chấm điểm |
| Tiếng nền | Mưa, gió, tiếng xì xào của đám đông (lặng đi khi buổi lễ kết thúc), tiếng dế ở làng, sấm khi thuê mưa ở thành phố |

Game không dùng nhạc nền: khoảng lặng giữa tiếng mưa và tiếng xì xào làm tiếng chuông nổi bật, nên người chơi nghe ra khoảnh khắc thiêng ngay cả khi không nhìn màn hình.

## 9. Hướng dẫn người chơi

Game dạy bằng việc làm, mỗi lúc một điều, và chỉ dừng lại khi người chơi gặp điều đó lần đầu:

| Lúc nào | Game làm gì |
|---|---|
| Lần đầu mở game | Một màn giới thiệu ngắn: dịch vụ là gì, bốn bước chơi |
| Đơn 1 | Hai sự cố được chọn sẵn (một họ hàng tò mò, một lần quên vai) để người chơi gặp đủ hai loại |
| Lần đầu gặp khoảnh khắc thiêng, họ hàng tò mò, quên vai, F cuối buổi | Game dừng, hiện 1–2 dòng giải thích dưới cảnh; bấm Enter để chơi tiếp |
| Khoảnh khắc thiêng ở đơn 1 | Một chữ F nhỏ hiện mờ trên mộ. Từ đơn 2 không còn chữ F, người chơi tự đọc tín hiệu trong cảnh |
| Lần đầu gặp phóng viên (đơn 4) | Game dừng và giải thích |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Chọn diễn viên, đạo cụ | Bấm vào thẻ | – |
| Xử lý sự cố | Bấm vào nhân vật có dấu ! hoặc ? (rê chuột lên sẽ hiện khung chọn) | E (sự cố sắp hết giờ nhất) |
| Bày tỏ lòng thành kính | Nút F bên phải | F |
| Tạm dừng | – | Esc (game tự dừng khi chuyển sang tab khác) |
| Bật, tắt tiếng | Nút trên đầu trang | M |

Màn đám tang chia hai phần: bên trái là cảnh, bên phải là câu dẫn của nhịp hiện tại, ba thanh, thẻ sự cố (nhắc lại bằng chữ), nút F và nhật ký diễn biến. Tiến độ được lưu trong trình duyệt.

![Màn đám tang: cảnh bên trái, ba thanh, thẻ sự cố và nút F bên phải.](img/dam-tang-thanh-pho-ui.png)

![Màn lên kế hoạch: chọn diễn viên và đạo cụ, ba thanh dự báo cập nhật ngay.](img/len-ke-hoach.png)

## 11. Phạm vi

| | Bản chơi thử (0.3) | Tầm nhìn bản đầy đủ |
|---|---|---|
| Đám tang | 9 | Khoảng 30 |
| Địa điểm | 3 | 3–4, thêm nhà thờ họ |
| Diễn viên, đạo cụ | 4 diễn viên, 10 đạo cụ | Khoảng 10 diễn viên, 40 đạo cụ |
| Loại sự cố | 3 | Thêm đồ đến muộn, khách lạ thứ hai, họ hàng cãi nhau |
| Kinh tế | Lợi nhuận từng đơn, sổ đơn hàng | Lương diễn viên, nâng cấp công ty, khách VIP |
| Hậu quả | Câu bàn tán sau mỗi đám tang | Gia đình từng phục vụ bắt đầu điều tra ngược công ty |
| Nền tảng | Trình duyệt máy tính | PC, làm bằng Unity |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Vị khách lạ | Nhân vật do diễn viên của công ty đóng, xuất hiện trong đám tang |
| Ba thanh | Hoành tráng, Trang trọng, Bí ẩn |
| Ngưỡng | Điểm tối thiểu khách yêu cầu cho mỗi thanh; trên màn hình là vạch trắng |
| Luật riêng | Điều khách dặn trong hồ sơ, cộng hoặc trừ điểm khi người chơi dùng đúng đạo cụ đó |
| Khoảnh khắc thiêng | Hai đoạn ngắn (lúc hạ huyệt và lúc khách lạ rời đi) bấm F được cộng điểm |
| F trước mộ | Lần bấm F bắt buộc để khép lại mỗi đám tang |
| Sự cố | Việc bất ngờ trong đám tang, phải xử lý trong 4,5 giây |
| Sổ đơn hàng | Màn chọn đơn, lưu số sao và lợi nhuận tốt nhất của từng đơn |
