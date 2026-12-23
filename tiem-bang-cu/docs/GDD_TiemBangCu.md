# Tiệm Băng Cũ

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/tiem-bang-cu](https://tuannor.github.io/tiem-bang-cu/)

![Nối các đoạn băng, và một vị khách mang băng tới.](img/man-choi.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố âm thanh có kể chuyện. Bạn trông một tiệm sửa băng; mỗi vị khách mang tới một cuốn băng cassette bị cắt rời, kèm một điều họ đang hiểu lầm về người thân.
- **Người chơi làm gì:** nghe từng đoạn băng, sắp lại thứ tự, loại đoạn lạ, dán băng, rồi trả lời khách điều thật sự đã xảy ra.
- **Bài toán chính:** lời nói thì sắp được theo nhiều kiểu, còn tiếng nền phía sau (đồng hồ, mưa, ấm nước, đoàn tàu) chỉ có một thứ tự đúng.
- **Bản chơi thử:** 12 cuốn băng và chế độ vô tận, mỗi cuốn 2–4 phút; có chế độ hiện chữ tả âm thanh; chạy trên trình duyệt. Nên đeo tai nghe. Mục 6.4 tiết lộ kết truyện.
- **Nền tảng hướng tới:** điện thoại màn dọc, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố âm thanh, kể chuyện |
| Góc nhìn | 2D, quầy của một tiệm băng cũ |
| Nền tảng | Điện thoại màn dọc, chơi trên trình duyệt |
| Người chơi mục tiêu | Người thích truyện ngắn và trinh thám nhẹ nhàng, chơi buổi tối |
| Thời lượng | 2–4 phút một cuốn; 12 cuốn và chế độ vô tận |
| Game tham chiếu | *SPLICE* (game trình duyệt, cắt băng để bóp méo lời nhân chứng), *Her Story* (ghép sự thật từ những đoạn ghi rời) |

**Nguồn cảm hứng.** *SPLICE* cho người chơi cắt băng ghi âm để bóp méo lời một nhân chứng. Tiệm Băng Cũ đi hướng ngược lại: băng đã bị cắt sẵn, và người chơi tìm lại sự thật bằng cách nghe cái ở phía sau lời nói.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **người nghe kỹ nhất trong phố**. Tò mò khi nghe khách kể, rồi bất ngờ khi câu chuyện đổi nghĩa chỉ vì vài tiếng chuông đồng hồ.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Nghe cái ở phía sau** | Manh mối nằm ở tiếng nền, không nằm ở lời nói | Đoạn băng nào sắp được chỉ nhờ lời thoại thì viết lại |
| **Mỗi cuốn gỡ một hiểu lầm** | Sắp xong âm thanh là hiểu lại một con người | Cuốn băng không đổi nghĩa câu chuyện khi sắp đúng thì bỏ |
| **Ai cũng chơi được** | Người không nghe được vẫn chơi trọn vẹn | Manh mối nào chỉ có ở âm thanh thì phải có chữ tả đi kèm |

**Game không có:** lồng tiếng; mất mạng khi dán sai (game chỉ cho biết bao nhiêu đoạn đã đúng chỗ); hai đoạn trùng tiếng nền trong một cuốn.

## 4. Vòng chơi chính

```
 Nghe khách kể ──► Nghe từng đoạn ──► Sắp xếp, loại đoạn lạ ──► Dán băng ──► Trả lời khách điều thật sự đã xảy ra
       ▲                                                                                    │
       └───────────────────────────── khách tiếp theo, cuốn băng mới ◄──────────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nghe khách | Vị khách kể điều họ đang tin | Tò mò |
| Nghe từng đoạn | Chạm vào một dòng, hoặc xoay ngón tay trên cuốn băng để tua như dùng bút chì | Tập trung |
| Sắp xếp | Kéo các dòng lên xuống; nút "Nghe 2 đoạn" phát liền hai đoạn cạnh nhau để kiểm tra chỗ nối | Suy luận |
| Dán băng | Nếu sai, game chỉ cho biết bao nhiêu đoạn đã đúng chỗ | Hồi hộp |
| Trả lời khách | Nghe lại cả cuốn rồi chọn một trong ba câu trả lời | Vỡ lẽ |

Bước cuối giúp người chơi hiểu câu chuyện chứ không chỉ sắp âm thanh. Dán đúng ngay lần đầu và trả lời đúng thì được ba sao.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Tiếng nền có thứ tự | Nghe cái ở phía sau | Manh mối duy nhất đáng tin |
| Nút "Nghe 2 đoạn" | Nghe cái ở phía sau | Kiểm tra từng chỗ nối |
| Đoạn lạ lẫn vào | Nghe cái ở phía sau | Tiếng nền không hợp thì loại |
| Câu hỏi cuối mỗi cuốn | Mỗi cuốn gỡ một hiểu lầm | Người chơi phải hiểu câu chuyện, không chỉ sắp âm thanh |
| Các cuốn băng liên hệ nhau | Mỗi cuốn gỡ một hiểu lầm | Nhân vật cuốn này hiện lại ở cuốn khác |
| Hiện chữ tả âm thanh | Ai cũng chơi được | Chuyển từ nghe sang đọc mà vẫn trọn vẹn |

## 6. Hệ thống

### 6.1 Ý tưởng trung tâm

Lời nói thì sắp được theo nhiều kiểu. Tiếng nền chỉ có một thứ tự đúng.

Ví dụ ở cuốn đầu tiên, cô Sáu tin rằng chồng đuổi mình đi để dắt người khác về. Bốn đoạn băng bị xáo nghe đúng như vậy:

| Đoạn | Lời nói | Tiếng nền |
|---|---|---|
| A | "Tụi bây vô lẹ đi, cổ đi rồi!" | Đồng hồ đánh 7 tiếng |
| B | "Chúc mừng sinh nhật cô Sáu!" | Đồng hồ đánh 9 tiếng |
| C | "Suỵt, nghe tiếng xe kìa. Tắt đèn!" | Đồng hồ đánh 8 tiếng |
| D | "Em ra ngoài mua chai nước mắm giùm anh nha." | Đồng hồ đánh 6 tiếng |

Đếm tiếng chuông thì ra thứ tự D, A, C, B, và câu chuyện trở thành một bữa tiệc bất ngờ.

### 6.2 Các manh mối âm thanh

| Âm thanh | Vì sao có thứ tự |
|---|---|
| Đồng hồ, gà gáy | Đếm được số tiếng |
| Mưa | Ve kêu, lác đác, nặng hạt, trút nước, rồi nhỏ giọt |
| Ấm nước | Bật bếp, sôi, hú, rót ra |
| Đoàn tàu | Tới thì to dần và còi cao, đi thì nhỏ dần và còi trầm |
| Tập đàn | Các nốt đi từ thấp lên cao |
| Bước chân | Xa, gần, dừng, gõ cửa |
| Hộp nhạc | Máy thu hết pin nên chậm và trầm dần |

### 6.3 Hiện chữ tả âm thanh

Màn hình đầu có lựa chọn **Hiện chữ tả âm thanh**. Khi bật, mỗi đoạn ghi thêm mô tả như *[đồng hồ đánh 7 tiếng]* hay *[tàu đi xa, còi trầm, nhỏ dần]*. Cách chơi vẫn trọn vẹn, chỉ chuyển từ nghe sang đọc và suy luận. Lựa chọn này cũng tiện khi chơi ở nơi ồn.

### 6.4 Câu chuyện (tiết lộ kết)

Mỗi cuốn là một hiểu lầm nhỏ được gỡ: ông chồng im lặng bốn mươi năm thật ra đã nói, chỉ là lúc đó ấm nước đang hú; người ba bán cây đàn thật ra chỉ mượn nó cho con tập một buổi.

Các cuốn băng có liên hệ với nhau. Đôi bạn trẻ lỡ tàu ở cuốn 4 xuất hiện lại ở cuốn 11, trong lời kể của chủ quán mì nơi họ ăn đêm hôm đó.

Cuốn cuối cùng không có khách. Đó là lời của ông Bảy, chủ tiệm cũ: chính ông đã cắt mười một cuốn băng kia, và các vị khách đều đồng ý cho mượn. Đó là bài học ông để lại cho người kế nghiệp: "Nghe lời người ta nói thì dễ. Nghe cái ở phía sau mới khó." Câu này cũng là luật chơi mà người chơi đã dùng từ đầu.

## 7. Tiến trình và độ khó

| Cuốn | Điều mới |
|---|---|
| 1–5 | Một loại âm thanh |
| 6–7 | Thêm một đoạn lạ cần loại bỏ |
| 8–12 | Hai loại âm thanh nối tiếp nhau: có đoạn chỉ nghe tiếng mưa, có đoạn chỉ nghe bước chân, và đoạn có cả hai làm cầu nối. Riêng cuốn cuối nối chuông khuya với tiếng gà sáng. Cuốn 9 và 12 lẫn thêm đoạn lạ |

### Kiểm chứng

| Kiểm tra | Kết quả |
|---|---|
| Không có hai đoạn nào trong một cuốn trùng tiếng nền | 12/12 cuốn |
| Thứ tự ban đầu luôn bị xáo | 12/12 cuốn |
| Màn ngẫu nhiên xếp được và không tự đúng sẵn | 399/399 màn thử |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Tiệm cũ màu xanh rêu, kệ gỗ đầy băng, một ngọn đèn đỏ.
- Cuốn băng luôn nằm trên cùng và quay theo tiếng đang phát.

### 8.2 Âm thanh

Toàn bộ âm thanh được tạo trực tiếp bằng mã lệnh, để mỗi mức mưa, mỗi tiếng còi tàu được điều chỉnh chính xác theo thứ tự cần nghe ra. Lời thoại hiện bằng chữ kèm tiếng rì rầm cao thấp theo từng nhân vật.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Màn hình đầu | Khuyên đeo tai nghe; cho bật Hiện chữ tả âm thanh |
| Cuốn 1 | Chỉ một loại âm thanh dễ đếm nhất: tiếng chuông đồng hồ |
| Khi dán sai | Cho biết bao nhiêu đoạn đã đúng chỗ, không nói đoạn nào |
| Cuốn 6 | Lần đầu có đoạn lạ, chỉ một đoạn |
| Cuốn 8 | Lần đầu nối hai loại âm thanh, có đoạn chứa cả hai làm cầu nối |

## 10. Điều khiển và giao diện

| Thao tác | Ngón tay |
|---|---|
| Nghe một đoạn | Chạm vào dòng của đoạn đó |
| Tua | Xoay ngón tay trên cuốn băng, như dùng bút chì |
| Sắp xếp | Kéo các dòng lên xuống |
| Kiểm tra chỗ nối | Nút "Nghe 2 đoạn" |
| Dán băng | Nút dán |
| Trả lời khách | Chạm một trong ba câu trả lời |

Trên màn hình: cuốn băng quay ở trên cùng, danh sách các đoạn bên dưới, vị khách và lời kể của họ.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Cuốn băng | 12 và chế độ vô tận |
| Loại âm thanh | 7 nhóm manh mối |
| Hỗ trợ | Hiện chữ tả âm thanh |
| Lời thoại | Chữ, kèm tiếng rì rầm theo nhân vật |
| Nền tảng | Trình duyệt, điện thoại màn dọc |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Đoạn | Một mẩu băng bị cắt rời, có lời nói và tiếng nền |
| Tiếng nền | Âm thanh phía sau lời nói; là manh mối để sắp thứ tự |
| Đoạn lạ | Đoạn của một cuốn băng khác lẫn vào |
| Cầu nối | Đoạn chứa cả hai loại tiếng nền, nối hai phần của cuốn băng |
| Dán băng | Xác nhận thứ tự đã sắp |
| Ông Bảy | Chủ tiệm cũ, người để lại mười một cuốn băng |
