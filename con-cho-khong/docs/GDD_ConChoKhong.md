# Còn Chỗ Không?

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/con-cho-khong](https://tuannor.github.io/con-cho-khong/)

![Sắp chỗ cho khách, rồi tiền nổ dây chuyền khi xe chạy.](img/man-choi.jpg)

## 1. Tóm tắt

- **Là gì:** game chiến thuật xếp chỗ, mỗi chuyến một khác. Bạn làm lơ xe dịp Tết, xếp khách ngồi cạnh nhau sao cho họ sinh ra nhiều tiền nhất.
- **Người chơi làm gì:** mời khách ở mỗi trạm, kéo từng người vào một trong 16 ghế, cho xe chạy, rồi chọn trạm kế tiếp.
- **Bài toán chính:** mỗi loại khách có đúng một quy tắc về người ngồi cạnh, và phần sâu nhất nằm ở lúc khách xuống xe: một người xuống có thể kéo theo cả dãy ghế trả tiền.
- **Bản chơi thử:** 5 chặng và chế độ chạy tiếp, 21 loại khách, 14 món trang trí, 6 loại trạm, 3 loại xe; tự lưu; chạy trên trình duyệt.
- **Nền tảng hướng tới:** điện thoại màn dọc, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Chiến thuật xếp chỗ, roguelike (mỗi chuyến một khác) |
| Góc nhìn | 2D, chiếc xe khách nhìn từ trên xuống |
| Nền tảng | Điện thoại màn dọc, chơi trên trình duyệt; máy tính dùng chuột |
| Người chơi mục tiêu | Người thích tính toán và tìm cách kết hợp |
| Thời lượng | Khoảng 10 phút một chuyến; tự lưu, nghỉ giữa chừng được |
| Game tham chiếu | *Is This Seat Taken?* (xếp chỗ cho khách khó tính), *Luck be a Landlord* và *Balatro* (tự xây một cách kiếm điểm trong mỗi lượt chơi) |

**Nguồn cảm hứng.** Chuyến xe khách về quê ăn Tết, đông nghẹt, ai cũng có tính riêng. *Is This Seat Taken?* là câu đố có lời giải định sẵn; Còn Chỗ Không? không có đáp án đúng: mỗi chuyến người chơi tự xây một cách kiếm tiền.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **lơ xe khéo xếp nhất bến**. Thỏa mãn nhất là khi một người xuống xe kéo theo cả dãy ghế trả tiền, đúng như bạn đã tính.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Một khách, một quy tắc** | Mỗi loại khách nói được trong một câu | Khách cần hai câu để giải thích thì bỏ |
| **Chỗ ngồi là chiến thuật** | Hai người chỉ ảnh hưởng nhau khi ngồi kề | Luật mới phải tính theo chỗ ngồi |
| **Dễ hiểu trước, sâu sau** | Mọi con số hiện ngay khi kéo, phần dây chuyền để dành làm bất ngờ | Thông tin nào phải tự nhẩm thì hiện lên màn hình |

**Game không có:** lời giải định sẵn; khách có quy tắc ẩn; thua ngay khi xếp sai một trạm.

## 4. Vòng chơi chính

```
 Mời 3 trong 5 khách ──► Kéo vào 16 ghế ──► Xe chạy: trả tiền, xuống xe ──► Chọn trạm kế ──► Hết chặng: nộp tiền chủ xe
          ▲                                                                                           │
          └────────────────────────── chọn một món trang trí, sang chặng sau ◄────────────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Mời khách | Năm người đang đợi, mỗi trạm mời được ba | Cân nhắc |
| Xếp chỗ | Kéo từng người vào ghế; con số vàng trên ghế đổi ngay khi người bên cạnh thay đổi | Tính toán |
| Chạy | Mọi người trả tiền; ai tới nơi thì xuống, từ đầu xe tới cuối xe | Hồi hộp |
| Dây chuyền | Tiền hiện lên lần lượt với âm thanh cao dần | Thỏa mãn |
| Chọn trạm | Hai lựa chọn, mỗi nơi đông một loại khách | Lên kế hoạch |

Ba trạm là một chặng. Hết chặng phải đủ tiền nộp chủ xe, rồi được chọn một món trang trí. Vượt năm chặng là về tới quê.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| 21 loại khách, mỗi loại một quy tắc | Một khách, một quy tắc | Học từng người một, ghép lại thành chiến thuật |
| Hai dãy ghế, lối đi ở giữa | Chỗ ngồi là chiến thuật | Kề nhau mới ảnh hưởng nhau |
| Phản ứng dây chuyền khi xuống xe | Chỗ ngồi là chiến thuật | Thứ tự xuống xe thành một lớp tính toán |
| Chấm trắng số trạm còn lại | Chỗ ngồi là chiến thuật | Biết ai sẽ xuống cùng lúc với ai |
| Con số vàng trên ghế, ghế sáng xanh khi kéo | Dễ hiểu trước, sâu sau | Thấy kết quả trước khi thả tay |
| Món trang trí và loại xe | Chỗ ngồi là chiến thuật | Mỗi chuyến một luật mới |
| Chọn trạm kế tiếp | Dễ hiểu trước, sâu sau | Chủ động tìm khách mình cần |

## 6. Hệ thống

### 6.1 Vì sao chỗ ngồi quan trọng

Xe có hai dãy, cách nhau một lối đi. Hai người chỉ ảnh hưởng nhau khi ngồi cạnh trong cùng dãy, hoặc ngồi trước sau.

| Khách | Quy tắc | Tạo ra câu hỏi gì |
|---|---|---|
| Anh say xe | Không ngồi cửa sổ thì người kề bị trừ 3 | Cửa sổ dành cho ai? |
| Người đang yêu | Kề đúng một người đang yêu thì thêm 5 | Tách ba người thế nào? |
| Đại gia | Các ghế kề trống hết thì thêm 13 | Có đáng bỏ trống ba ghế? |
| Người trốn vé | Không trả tiền, trừ khi kề chú cảnh sát: thêm 12 | Có đợi được cảnh sát không? |
| Em bé | Kề mẹ bỉm hoặc bà cụ thì ngoan, không thì khóc | Mời em bé trước hay sau? |

### 6.2 Phản ứng dây chuyền

- **Chú ngủ gật** giật mình và trả tiền thêm lần nữa mỗi khi có người kề xuống.
- **Thầy bói** khi xuống khiến mọi người kề trả thêm lần nữa.
- **Cô bán vé số** nhận tiền mỗi lần có bất kỳ ai xuống xe.
- **Chú xe ôm** nhận thêm tiền cho mỗi người xuống trước chú.
- **Ảo thuật gia** khi xuống giữ những người kề ở lại thêm hai trạm.

Số trạm còn lại của mỗi người, hiện bằng các chấm trắng, quan trọng không kém tiền vé. Sắp cho nhiều người cùng xuống ở một trạm, đúng thứ tự, sẽ cho ra những chuyến lớn nhất.

### 6.3 Mỗi chuyến một khác

| Thành phần | Số lượng | Vai trò |
|---|---|---|
| Loại khách | 21 | Thông thường, ít gặp, hiếm; càng đi xa càng dễ gặp khách hiếm |
| Món trang trí xe | 14 | Đổi luật cả chuyến, ví dụ *Phanh gấp*: người đầu tiên xuống khiến người kề trả thêm |
| Loại trạm | 6 | Cho người chơi chủ động tìm khách mình cần, ví dụ cổng trường nhiều sinh viên, chùa làng nhiều người già |
| Loại xe | 3 | Hai xe sau mở khi đi được xa, mỗi xe có một điểm mạnh và một điểm yếu |

## 7. Tiến trình và độ khó

| Chặng | Cần nộp | Khó khăn |
|---|---|---|
| 1. Rời bến | 50 | Không có |
| 2. Nắng gắt | 105 | Ghế cửa sổ bị trừ 1 |
| 3. Đường xóc | 135 | Hàng ghế cuối bị trừ 2 |
| 4. Trạm thu phí | 150 | Mỗi ghế trống bị phạt 1 |
| 5. Về quê ăn Tết | 215 | Khách đông, được mời thêm một người |

Sau chặng 5, người chơi có thể chạy tiếp với mức nộp tăng dần.

### Cân bằng

Chương trình chạy 400 chuyến cho mỗi cách chơi. Bảng dưới là tỉ lệ vượt được từng chặng.

| Cách chơi | Chặng 1 | Chặng 2 | Chặng 3 | Chặng 4 | Về tới quê |
|---|---|---|---|---|---|
| Xếp bừa | 59% | 3% | 0% | 0% | 0% |
| Chỉ tính tiền trạm này | 100% | 80% | 51% | 29% | 21% |
| Tính cả các trạm sau | 99% | 91% | 74% | 55% | 40% |

Người mới gần như luôn qua chặng đầu nếu có để ý con số trên ghế, và việc nhìn xa hơn một trạm gần như tăng gấp đôi khả năng về đích. Chương trình chọn trạm và món trang trí một cách ngẫu nhiên, nên người chơi biết chọn có thể làm tốt hơn.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Xe nhìn từ trên xuống, đỏ và vàng của ngày Tết.
- Hai mươi mốt loại khách phân biệt bằng dáng đầu và màu áo, để nhận ra ngay cả khi thu nhỏ trong ghế.
- Con số vàng trên mỗi ghế; chấm trắng cho số trạm còn lại.

### 8.2 Âm thanh

Khi xe chạy, tiền hiện lên lần lượt với âm thanh cao dần, để người chơi nghe được chuỗi dây chuyền dài tới đâu.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Mọi lúc | Chạm vào ai cũng thấy quy tắc của người đó |
| Khi kéo một người tới ghế | Các ghế bị ảnh hưởng sáng màu xanh, mọi con số cập nhật trước khi thả tay |
| Trước khi cho xe chạy | Tổng tiền dự kiến của trạm luôn hiện sẵn, chưa tính phần dây chuyền, để người chơi còn điều bất ngờ |
| Chặng 1 | Không có khó khăn riêng, mức nộp thấp |

## 10. Điều khiển và giao diện

| Thao tác | Ngón tay, chuột |
|---|---|
| Xem quy tắc | Chạm vào khách |
| Mời và xếp chỗ | Kéo khách vào ghế; thả lệch thì game tự chọn ghế trống gần nhất |
| Đổi ý | Kéo khách vừa mời trả lại hàng đợi |
| Chọn trạm, món trang trí | Chạm vào lựa chọn |

Trên màn hình: 16 ghế hai dãy, hàng khách đang đợi, tiền đã có và mức cần nộp của chặng, tổng tiền dự kiến của trạm.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Chặng | 5 và chế độ chạy tiếp |
| Khách | 21 loại |
| Món trang trí | 14 |
| Trạm | 6 loại |
| Xe | 3 loại |
| Nền tảng | Trình duyệt, điện thoại màn dọc và máy tính |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Lơ xe | Vai của người chơi: người xếp chỗ cho khách |
| Kề | Ngồi cạnh trong cùng dãy, hoặc ngồi trước sau |
| Chặng | Ba trạm; hết chặng phải nộp tiền cho chủ xe |
| Dây chuyền | Tiền phát sinh thêm khi một khách xuống xe |
| Chấm trắng | Số trạm còn lại của một khách |
| Món trang trí | Thứ chọn sau mỗi chặng, đổi luật cả chuyến |
