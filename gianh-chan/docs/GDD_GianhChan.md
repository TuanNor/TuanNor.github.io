# Giành Chăn

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/gianh-chan](https://tuannor.github.io/gianh-chan/)

![Chơi với máy và hai người chung một máy.](img/man-choi.jpg)

## 1. Tóm tắt

- **Là gì:** game đối kháng hai người trên một máy, có chế độ chơi một mình. Hai người ngủ chung một cái chăn; kéo chăn về phía mình mà không làm người kia tỉnh.
- **Người chơi làm gì:** vuốt chăn về phía mình, canh lúc xe tải chạy qua để giật, buông tay đúng lúc để đối thủ giật hụt, và dùng một mẹo đã chọn trước trận.
- **Bài toán chính:** kéo nhanh là cách dễ thua nhất. Sức mạnh luôn đi kèm tiếng ồn, và người thắng là người kiềm chế tốt hơn.
- **Bản chơi thử:** chế độ hai người chung máy và 10 đối thủ khi chơi một mình; 40 giây một hiệp, thắng hai hiệp là thắng trận; chạy trên trình duyệt.
- **Nền tảng hướng tới:** điện thoại màn dọc, một hoặc hai người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Đối kháng hai người trên một máy; có chế độ chơi một mình |
| Góc nhìn | 2D nhìn từ trên xuống chiếc giường |
| Nền tảng | Điện thoại màn dọc, chơi trên trình duyệt |
| Người chơi mục tiêu | Bạn bè, anh chị em, các cặp đôi ngồi cạnh nhau |
| Thời lượng | 40 giây một hiệp, thắng hai hiệp là thắng trận |
| Game tham chiếu | Các game kéo co hai người trên điện thoại (đo tốc độ bấm), *BED?HOGG* (game jam, tranh giường bằng cách đánh gối) |

**Nguồn cảm hứng.** Kéo co là trò ai cũng biết, và trên điện thoại nó thường thành cuộc thi xem ai bấm nhanh hơn. Giành Chăn đảo lại: kéo nhanh là cách dễ thua nhất.

### Cảm giác của người chơi (Player Fantasy)

**Lén lút, rồi phá lên cười khi bị bắt quả tang.** Hai người ngồi cạnh nhau, mắt dán vào mép chăn, ai cũng chờ người kia sơ hở.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Kiềm chế là sức mạnh** | Kéo mạnh luôn gây ồn | Tính năng nào thưởng cho bấm nhanh mà không có rủi ro thì bỏ |
| **Đọc nhau, đọc phòng** | Thời cơ đến từ xe tải, từ lúc chăn căng, từ đối thủ | Tình huống mới phải là một tín hiệu đọc được, không phải ngẫu nhiên |
| **Hai người, một màn hình** | Cả hai cùng đọc được thông tin của mình | Thông tin nào không đọc xuôi được từ cả hai đầu máy thì xoay lại |

**Game không có:** thi bấm nhanh; thông tin ẩn với một bên; mẹo khác nhau giữa hai người trong chế độ hai người.

## 4. Vòng chơi chính

```
 Vuốt chậm kéo chăn ──► Đèn pha báo xe tải ──► Cả hai cùng giật ──► Chăn căng: buông hay giữ ──► Ai lạnh cóng trước thì thua
          ▲                                                                                              │
          └─────────────────────────── hiệp mới; thắng hai hiệp là thắng trận ◄───────────────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Kéo chậm | Vuốt chăn về phía mình từng chút, gần như không có tiếng | Lén lút |
| Canh xe tải | Đèn pha quét qua phòng báo trước gần một giây | Hồi hộp |
| Giật | Tiếng xe che mọi tiếng động; cả hai cùng giật | Dồn dập |
| Giằng co | Chăn căng; buông đúng lúc làm đối thủ giật hụt | Đấu trí |
| Bị bắt | Thanh ồn đầy: mất gần hết chăn, đứng yên gần hai giây | Phá lên cười |

Ai hở nhiều thì lạnh dần. Ai lạnh cóng trước là thua; nếu trời sáng trước thì người ấm hơn thắng.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Thanh ồn | Kiềm chế là sức mạnh | Mỗi cú giật đều có giá |
| Vòng màu quanh ngón tay | Kiềm chế là sức mạnh | Biết mình đang kéo êm hay ồn ngay chỗ đang nhìn |
| Xe tải chạy qua | Đọc nhau, đọc phòng | Một thời cơ chung, ai cũng thấy trước |
| Giằng co và buông | Đọc nhau, đọc phòng | Thả tay trở thành một đòn tấn công |
| Bốn mẹo | Đọc nhau, đọc phòng | Mỗi người một kiểu chơi |
| Mười đối thủ | Đọc nhau, đọc phòng | Mỗi đối thủ đổi đúng một điều |
| Thông tin xoay ngược cho người đối diện | Hai người, một màn hình | Ai cũng đọc xuôi |

## 6. Hệ thống

### 6.1 Kéo và tiếng ồn

Điện thoại đặt nằm giữa hai người, mỗi người một đầu máy. Vuốt chăn về phía mình.

| Hành động | Được gì | Mất gì |
|---|---|---|
| Vuốt chậm | Chăn nhích từng chút, gần như không có tiếng | Tốn thời gian |
| Giật mạnh | Chăn về rất nhanh | Thanh ồn tăng vọt |
| Thanh ồn đầy | | Bị bắt quả tang, mất gần hết chăn và đứng yên gần hai giây |

Một vòng màu quanh ngón tay cho biết đang kéo ở mức nào: xanh là êm, vàng là hơi ồn, đỏ là ồn.

### 6.2 Xe tải chạy qua

Vài giây một lần có xe tải đi ngang, và tiếng xe che mọi tiếng động. Đèn pha quét qua phòng báo trước gần một giây. Đây là lúc cả hai cùng giật, nên biết khi nào dừng quan trọng không kém biết khi nào kéo.

### 6.3 Giằng co và buông

Hai người cùng kéo thì chăn căng. Ai buông trước lúc chăn căng sẽ khiến người đang kéo mạnh bị giật hụt và gây ồn. Người kéo nhẹ không bị ảnh hưởng, nên luôn có cách phòng thủ.

### 6.4 Mẹo

Trước trận chọn một trong bốn, dùng xong phải đợi hồi.

| Mẹo | Tác dụng | Hợp với |
|---|---|---|
| Giả ngáy | 1,5 giây kéo gần như không gây ồn | Người thích tấn công |
| Kẹp chân | 1,8 giây không ai kéo được chăn khỏi mình | Người thích giữ |
| Cù lét | Người kia buông tay một giây và bị cộng tiếng ồn | Người thích phá |
| Đạp một cái | Giành ngay một khúc chăn, tự gây ồn | Người thích liều |

Ở chế độ hai người, cả hai dùng cùng một mẹo để công bằng.

### 6.5 Mười đối thủ khi chơi một mình

| Đối thủ | Khác ở đâu | Người chơi học được |
|---|---|---|
| Bạn cùng phòng | Ngủ rất say | Cách kéo cơ bản |
| Em gái | Kéo nhỏ nhưng liên tục | Không được nghỉ lâu |
| Ông nội | Tiếng ngáy thay cho xe tải, tới dày hơn | Canh nhịp |
| Mèo mập | Đè nặng chăn, giật mạnh thì bị cào | Kéo vừa sức |
| Chị hai | Tai thính | Kéo thật nhẹ |
| Chú say | Khó tỉnh, nhưng hay giật bất ngờ | Tranh thủ tấn công |
| Em bé | Đạp tung chăn | Sửa kế hoạch giữa chừng |
| Anh gym | Kéo tay đôi luôn thắng | Phải biết buông |
| Người mộng du | Lúc nhường, lúc đòi lại | Không chủ quan |
| Con ma gầm giường | Có bàn tay thứ ba kéo chăn | Đọc tín hiệu đèn chớp |

## 7. Tiến trình và độ khó

Mỗi đối thủ đổi đúng một điều, buộc người chơi bỏ thói quen của trận trước. Thứ tự trong bảng 6.5 là thứ tự gặp khi chơi một mình.

### Cân bằng

Chương trình chơi thử 60 hiệp cho mỗi cặp cách chơi và đối thủ. Bảng dưới là tỉ lệ thắng một hiệp.

| Cách chơi | Trận 1 | Trận 3 | Trận 5 | Trận 8 | Trận 10 |
|---|---|---|---|---|---|
| Giật mạnh liên tục | 0% | 0% | 0% | 0% | 0% |
| Chỉ kéo chậm | 100% | 65% | 57% | 0% | 0% |
| Canh xe tải, biết buông | 100% | 55% | 32% | 48% | 58% |
| Như trên, có dùng mẹo Giả ngáy | 98% | 80% | 48% | 70% | 63% |

Giật bừa không bao giờ thắng. Kéo chậm đủ dùng lúc đầu nhưng không đi được tới cuối, nên người chơi có lý do học cách đọc tình huống.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Góc nhìn từ trên xuống biến chiếc giường thành sân đấu, và mép chăn là con số duy nhất cần theo dõi.
- Chăn may từ vải vụn màu nóng, nổi bật trên nền phòng tối. Người lạnh thì tái xanh và run.
- Ở chế độ hai người, thông tin của người ngồi đối diện được xoay ngược để ai cũng đọc xuôi.

### 8.2 Âm thanh

Mỗi mẹo có tiếng và câu thoại riêng: Giả ngáy kêu "khò khò", Kẹp chân hô "kẹp nè!", Đạp một cái làm màn hình rung. Xe tải chạy qua là khoảng ồn che được mọi tiếng kéo chăn.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Trận đầu khi chơi một mình | Bạn cùng phòng ngủ rất say, đủ để học cách kéo cơ bản |
| Mọi lúc | Vòng màu quanh ngón tay báo mức ồn: xanh, vàng, đỏ |
| Trước mỗi lần xe tải chạy qua | Đèn pha quét qua phòng gần một giây |
| Mỗi đối thủ mới | Đổi đúng một điều so với trận trước |

## 10. Điều khiển và giao diện

| Thao tác | Cách làm |
|---|---|
| Kéo chăn | Vuốt từ phía mình về sát mép máy; vuốt chậm thì êm, vuốt nhanh thì ồn |
| Buông | Nhấc ngón tay |
| Dùng mẹo | Chạm nút mẹo ở phía mình |

Điện thoại đặt nằm giữa hai người, mỗi người một đầu máy. Trên màn hình: mép chăn, thanh ồn và mức lạnh của từng người, nút mẹo ở hai đầu.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Chế độ | Hai người chung máy; một mình với 10 đối thủ |
| Mẹo | 4 |
| Một trận | Thắng hai hiệp, mỗi hiệp 40 giây |
| Nền tảng | Trình duyệt, điện thoại màn dọc |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Thanh ồn | Tăng khi giật mạnh; đầy thì bị bắt quả tang |
| Bị bắt quả tang | Mất gần hết chăn và đứng yên gần hai giây |
| Lạnh | Mức tăng dần khi hở chăn; lạnh cóng trước là thua hiệp |
| Xe tải | Khoảnh khắc tiếng ồn bị che, báo trước bằng đèn pha |
| Giằng co | Hai người cùng kéo, chăn căng |
| Mẹo | Kỹ năng chọn trước trận, dùng xong phải đợi hồi |
