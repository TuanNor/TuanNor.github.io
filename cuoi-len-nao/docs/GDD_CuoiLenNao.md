# Cười Lên Nào!

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/cuoi-len-nao](https://tuannor.github.io/cuoi-len-nao/)

![Xếp tháp người cho kịp đếm ngược, và tấm ảnh nhận được.](img/man-choi.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố hài dùng vật lý. Bạn là thợ ảnh, phải nắm, kéo, quăng cả họ vào khung hình rồi bấm máy đúng một lần.
- **Người chơi làm gì:** đọc hai tới sáu yêu cầu của từng người, sắp xếp mọi người bằng tay, giữ trật tự trong lúc ai cũng muốn đi lung tung, rồi bấm máy.
- **Bài toán chính:** yêu cầu thường trái ngược nhau, không ai chịu đứng yên lâu, và điểm cho sự ngay ngắn không thể đạt cùng điểm cho sự quậy phá.
- **Bản chơi thử:** 24 tấm ảnh, 13 nhân vật, 5 bối cảnh và chế độ vô tận Khách vãng lai; khoảng 30 giây một tấm; chạy trên trình duyệt.
- **Nền tảng hướng tới:** điện thoại màn dọc, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố hài, dùng vật lý |
| Góc nhìn | 2D nhìn ngang, như qua ống kính máy ảnh |
| Nền tảng | Điện thoại màn dọc, chơi trên trình duyệt; máy tính dùng chuột |
| Người chơi mục tiêu | Người thích game hài, thích khoe khoảnh khắc với bạn bè |
| Thời lượng | Khoảng 30 giây một tấm; 24 tấm và chế độ vô tận |
| Game tham chiếu | *Party Freezer* (game jam, chỉnh dáng một nhóm trẻ để chụp ảnh), *Human: Fall Flat* (nhân vật vật lý buồn cười) |

**Nguồn cảm hứng.** Chụp ảnh gia đình ai cũng từng trải qua: người này đòi đứng giữa, người kia không muốn đứng gần ai đó, em bé thì bò mất. Game giữ nguyên tình huống ấy, chỉ cho phép người thợ ảnh nhấc bổng từng người lên.

### Cảm giác của người chơi (Player Fantasy)

**Buồn cười vì mọi thứ đổ bể đúng lúc máy chớp**, và tự hào khi lần sau giữ được cả họ đứng yên đủ một giây.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Kiểm được bằng mắt** | Mọi yêu cầu nhìn là biết đạt hay chưa | Yêu cầu nào phải đọc số mới biết thì bỏ |
| **Không ai chịu đứng yên** | Mỗi nhân vật một thói quen phá trật tự | Nhân vật mới phải có một thói quen nhận ra ngay |
| **Một lần bấm máy** | Tấm ảnh là kết quả duy nhất | Tính năng cho chụp lại giữa chừng thì bỏ |
| **Ngay ngắn hay quậy phá** | Hai cách ghi điểm cao khác nhau | Điểm thưởng mới phải nghiêng hẳn về một phía |

**Game không có:** chụp nhiều kiểu trong một tấm; yêu cầu không có cách đạt (mỗi tấm đều có ít nhất một cách xếp hợp lệ).

## 4. Vòng chơi chính

```
 Nghe yêu cầu ──► Nắm, kéo, quăng ──► Giữ trật tự ──► Bấm máy: đếm 3, 2, 1 ──► Ảnh in ra, cất vào album
       ▲                                                                              │
       └──────────────────────────── tấm tiếp theo, bối cảnh và người mới ◄────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nghe yêu cầu | Góc trên liệt kê hai tới sáu điều, ví dụ: Dì Ba: "Đứng xa ổng ra!" | Tò mò |
| Sắp xếp | Nắm một người rồi kéo hoặc quăng; chạm nhẹ thì người đó đứng yên bốn giây | Bận rộn |
| Giữ trật tự | Ông ngoại ngủ gật rồi đổ, bé Bo bò ra ngoài, chó Mực chạy ngang xô mọi người | Hỗn loạn, buồn cười |
| Bấm máy | Ba, hai, một; trong lúc đếm vẫn còn sửa được | Hồi hộp |
| Nhận ảnh | Tấm ảnh in ra kèm một câu chú thích | Bật cười |

Mỗi yêu cầu có dấu tích sáng lên ngay khi đạt, nên người chơi luôn biết còn thiếu điều gì.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| 11 loại yêu cầu, dấu tích sáng ngay khi đạt | Kiểm được bằng mắt | Luôn biết còn thiếu điều gì |
| Nắm, kéo, quăng bằng vật lý | Không ai chịu đứng yên | Mọi thứ đổ bể theo cách tự nhiên |
| Chạm nhẹ để giữ đứng yên bốn giây | Không ai chịu đứng yên | Một công cụ để giữ trật tự, có giới hạn |
| Thói quen riêng của 13 nhân vật | Không ai chịu đứng yên | Mỗi người phá theo một kiểu |
| Đếm ngược ba giây | Một lần bấm máy | Còn kịp sửa, nhưng phải nhanh |
| Điểm thưởng ngay ngắn và quậy phá | Ngay ngắn hay quậy phá | Có lý do chụp lại cùng một tấm |
| Album ảnh kèm chú thích | Một lần bấm máy | Phần thưởng là tấm ảnh để khoe |

## 6. Hệ thống

### 6.1 Yêu cầu

Có 11 loại yêu cầu, đều kiểm được bằng mắt.

| Nhóm | Ví dụ | Khó ở đâu |
|---|---|---|
| Khoảng cách | Đứng sát, đứng xa | Người đi lại liên tục |
| Vị trí | Ở giữa, bìa trái, bìa phải | Đụng nhau khi đông người |
| Tư thế | Đứng thẳng, nằm, lộn ngược | Phải nắm đúng chỗ: nhấc chân thì đầu chúc xuống |
| Độ cao | Bay, cao nhất, đứng trên đầu người khác | Phải canh thời điểm |

Yêu cầu thú vị nhất là khi hai người muốn hai điều ngược nhau. Người yêu cũ của dì Ba luôn đi theo dì, trong khi dì đòi đứng xa. Người chơi phải dùng một người thứ ba để ngăn.

### 6.2 Điểm thưởng: ngay ngắn hay quậy phá

| Khoảnh khắc (mỗi loại tính tối đa hai người) | Điểm |
|---|---|
| Có người bay | 15 mỗi người |
| Chồng lên nhau | 20 mỗi người |
| Lộn ngược | 20 mỗi người |
| Đứng khít như cá hộp | 15 |
| Mọi người ngay ngắn | 25 |
| Đủ yêu cầu trong nửa thời gian đầu | 20 |

Điểm cho sự ngay ngắn và điểm cho sự hỗn loạn không thể cùng đạt. Cùng một màn, người chơi cẩn thận và người chơi quậy có hai cách ghi điểm cao khác nhau.

### 6.3 Nhân vật và bối cảnh

Mười ba nhân vật, mỗi người một thói quen dễ nhận ra. Năm bối cảnh: phòng khách, tiệc cưới, bãi biển, lớp học, sân nhà ngày Tết. Người yêu cũ của dì Ba xuất hiện ở những nơi anh không được mời, từ đám cưới tới ảnh kỷ yếu, và tới tấm 21 thì hai người được yêu cầu đứng sát nhau.

### 6.4 Chế độ Khách vãng lai

Sau tấm đầu tiên, người chơi mở chế độ vô tận: người và yêu cầu được chọn ngẫu nhiên, khó dần, hỏng ba tấm là hết. Trước khi đưa ra, game tự tìm một cách xếp đạt đủ mọi yêu cầu; tổ hợp nào không tìm được thì bỏ.

## 7. Tiến trình và độ khó

Hai mươi bốn tấm đi qua năm bối cảnh; số người trong khung và số yêu cầu tăng dần, từ hai yêu cầu ở những tấm đầu tới sáu yêu cầu ở những tấm đông người như tấm 17 và tấm 24. Câu chuyện nhỏ của dì Ba và người yêu cũ chạy xuyên suốt và khép lại ở tấm 21.

### Kiểm chứng

| Kiểm tra | Kết quả |
|---|---|
| Màn có ít nhất một cách xếp hợp lý về hình học | 24/24 |
| Không làm gì mà vẫn đạt đủ (24 màn, mỗi màn 6 lần) | 1/144 lần, ở màn đầu |
| Thời gian lâu nhất để tạo một màn ngẫu nhiên | Dưới 0,1 giây |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Nhân vật đầu to, tay chân ngắn, để biểu cảm đọc được cả khi đang bay.
- Màu nền tươi và phẳng cho nhân vật nổi lên.
- Tấm ảnh in ra là phần thưởng chính, nên được đặt lớn giữa màn hình trước khi hiện sao.

### 8.2 Ý đồ của từng bối cảnh

| Bối cảnh | Không khí |
|---|---|
| Phòng khách | Ảnh gia đình quen thuộc, chỗ học luật |
| Tiệc cưới | Đông người, yêu cầu trái ngược |
| Bãi biển | Rộng, nhiều chỗ để bay |
| Lớp học | Ảnh kỷ yếu, hàng lối ngay ngắn |
| Sân nhà ngày Tết | Cả họ cùng một khung hình |

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Tấm đầu | Ít người, ít yêu cầu, để học nắm, kéo và chạm giữ |
| Mọi lúc | Dấu tích sáng lên ngay khi một yêu cầu đạt |
| Khi bấm máy | Đếm ba giây, trong lúc đếm vẫn còn sửa được |
| Sau mỗi tấm | Ảnh kèm chú thích cho thấy điều gì đã đạt và điều gì đổ bể |

## 10. Điều khiển và giao diện

| Thao tác | Ngón tay, chuột |
|---|---|
| Nắm và kéo | Giữ một người rồi kéo; nắm chỗ nào thì nhấc chỗ đó |
| Quăng | Kéo nhanh rồi thả |
| Giữ đứng yên | Chạm nhẹ: người đó đứng yên bốn giây |
| Bấm máy | Nút CHỤP; hết giờ thì máy tự đếm ba, hai, một rồi chụp |

Trên màn hình: danh sách yêu cầu ở góc trên với dấu tích, đồng hồ của tấm, nút CHỤP.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Tấm ảnh | 24 |
| Nhân vật | 13 |
| Bối cảnh | 5 |
| Yêu cầu | 11 loại |
| Chế độ thêm | Khách vãng lai (vô tận) |
| Nền tảng | Trình duyệt, điện thoại màn dọc và máy tính; vật lý dùng thư viện mã nguồn mở Matter.js |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Yêu cầu | Điều một người trong ảnh muốn: đứng xa ai, đứng giữa, lộn ngược… |
| Chạm giữ | Chạm nhẹ để một người đứng yên bốn giây |
| Quăng | Kéo nhanh rồi thả để ném một người đi |
| Điểm thưởng | Điểm cho khoảnh khắc bất ngờ ngoài yêu cầu |
| Khách vãng lai | Chế độ vô tận, người và yêu cầu ngẫu nhiên |
| Album | Nơi cất các tấm ảnh đã chụp kèm chú thích |
