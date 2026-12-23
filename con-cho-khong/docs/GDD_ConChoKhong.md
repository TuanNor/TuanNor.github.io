# Còn Chỗ Không?
### Tài liệu thiết kế game · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/con-cho-khong](https://tuannor.github.io/con-cho-khong/)

![Sắp chỗ cho khách, rồi tiền nổ dây chuyền khi xe chạy](img/man-choi.jpg)

## 1. Tổng quan

| | |
|---|---|
| **Ý tưởng** | Làm lơ xe dịp Tết, xếp khách ngồi cạnh nhau sao cho họ sinh ra nhiều tiền nhất |
| **Thể loại** | Chiến thuật xếp chỗ, mỗi chuyến một khác (roguelike) |
| **Nền tảng** | Điện thoại màn dọc, chơi trên trình duyệt; máy tính dùng chuột |
| **Thời lượng** | Khoảng 10 phút một chuyến (ước lượng); tự lưu, nghỉ giữa chừng được |
| **Người chơi** | Người thích tính toán và tìm cách kết hợp |
| **Cảm giác hướng tới** | Thỏa mãn khi một người xuống xe kéo theo cả dãy ghế trả tiền |

## 2. Một trạm diễn ra thế nào

1. **Mời khách.** Năm người đang đợi, mỗi trạm mời được ba.
2. **Xếp chỗ.** Kéo từng người vào một trong 16 ghế. Con số vàng trên mỗi ghế cho biết người đó sẽ trả bao nhiêu, và đổi ngay khi người bên cạnh thay đổi.
3. **Chạy.** Mọi người trả tiền. Ai tới nơi thì xuống, theo thứ tự từ đầu xe tới cuối xe.
4. **Chọn trạm kế tiếp.** Hai lựa chọn, mỗi nơi đông một loại khách: cổng trường nhiều sinh viên, chùa làng nhiều người già.

Ba trạm là một chặng. Hết chặng phải đủ tiền nộp chủ xe, rồi được chọn một món trang trí. Vượt năm chặng là về tới quê.

## 3. Vì sao chỗ ngồi quan trọng

Xe có hai dãy, cách nhau một lối đi. Hai người chỉ ảnh hưởng nhau khi ngồi cạnh trong cùng dãy, hoặc ngồi trước sau. Mỗi loại khách có đúng một quy tắc, nói được trong một câu:

| Khách | Quy tắc | Tạo ra câu hỏi gì |
|---|---|---|
| Anh say xe | Không ngồi cửa sổ thì người kề bị trừ 3 | Cửa sổ dành cho ai? |
| Người đang yêu | Kề đúng một người đang yêu thì thêm 5 | Tách ba người thế nào? |
| Đại gia | Các ghế kề trống hết thì thêm 13 | Có đáng bỏ trống ba ghế? |
| Người trốn vé | Không trả tiền, trừ khi kề chú cảnh sát: thêm 12 | Có đợi được cảnh sát không? |
| Em bé | Kề mẹ bỉm hoặc bà cụ thì ngoan, không thì khóc | Mời em bé trước hay sau? |

## 4. Phản ứng dây chuyền

Phần sâu nhất của game nằm ở lúc khách **xuống xe**.

- **Chú ngủ gật** giật mình và trả tiền thêm lần nữa mỗi khi có người kề xuống.
- **Thầy bói** khi xuống khiến mọi người kề trả thêm lần nữa.
- **Cô bán vé số** nhận tiền mỗi lần có bất kỳ ai xuống xe.
- **Chú xe ôm** nhận thêm tiền cho mỗi người xuống trước chú.
- **Ảo thuật gia** khi xuống giữ những người kề ở lại thêm hai trạm.

Vì vậy số trạm còn lại của mỗi người, hiện bằng các chấm trắng, quan trọng không kém tiền vé. Sắp cho nhiều người cùng xuống ở một trạm, đúng thứ tự, sẽ cho ra những chuyến lớn nhất. Tiền hiện lên lần lượt với âm thanh cao dần để người chơi thấy rõ điều gì kéo theo điều gì.

## 5. Mỗi chuyến một khác

| Thành phần | Số lượng | Vai trò |
|---|---|---|
| Loại khách | 21 | Thông thường, ít gặp, hiếm; càng đi xa càng dễ gặp khách hiếm |
| Món trang trí xe | 14 | Đổi luật cả chuyến, ví dụ *Phanh gấp*: người đầu tiên xuống khiến người kề trả thêm |
| Loại trạm | 6 | Cho người chơi chủ động tìm khách mình cần |
| Loại xe | 3 | Hai xe sau mở khi đi được xa, mỗi xe có một điểm mạnh và một điểm yếu |

| Chặng | Cần nộp | Khó khăn |
|---|---|---|
| 1. Rời bến | 50 | Không có |
| 2. Nắng gắt | 105 | Ghế cửa sổ bị trừ 1 |
| 3. Đường xóc | 135 | Hàng ghế cuối bị trừ 2 |
| 4. Trạm thu phí | 150 | Mỗi ghế trống bị phạt 1 |
| 5. Về quê ăn Tết | 215 | Khách đông, được mời thêm một người |

Sau chặng 5, người chơi có thể chạy tiếp với mức nộp tăng dần.

## 6. Dễ hiểu trước, sâu sau

- Chạm vào ai cũng thấy quy tắc của người đó.
- Khi kéo một người tới ghế, các ghế bị ảnh hưởng sáng màu xanh và mọi con số cập nhật trước khi thả tay.
- Thả lệch ghế thì game tự chọn ghế trống gần nhất. Khách vừa mời có thể kéo trả lại.
- Tổng tiền dự kiến của trạm luôn hiện sẵn, chưa tính phần dây chuyền, để người chơi còn điều bất ngờ.

## 7. Hình ảnh và âm thanh

Xe nhìn từ trên xuống, đỏ và vàng của ngày Tết. Hai mươi mốt loại khách phân biệt bằng dáng đầu và màu áo, để nhận ra ngay cả khi thu nhỏ trong ghế.

## 8. Cân bằng

Chương trình chạy 400 chuyến cho mỗi cách chơi. Bảng dưới là tỉ lệ vượt được từng chặng.

| Cách chơi | Chặng 1 | Chặng 2 | Chặng 3 | Chặng 4 | Về tới quê |
|---|---|---|---|---|---|
| Xếp bừa | 59% | 3% | 0% | 0% | 0% |
| Chỉ tính tiền trạm này | 100% | 80% | 51% | 29% | 21% |
| Tính cả các trạm sau | 99% | 91% | 74% | 55% | 40% |

Người mới gần như luôn qua chặng đầu nếu có để ý con số trên ghế, và việc nhìn xa hơn một trạm gần như tăng gấp đôi khả năng về đích. Chương trình chọn trạm và món trang trí một cách ngẫu nhiên, nên người chơi biết chọn có thể làm tốt hơn.

**Chưa kiểm chứng:** lượng chữ phải đọc trong chuyến đầu tiên có quá nhiều không.

## 9. So với các game cùng loại

*Is This Seat Taken?* (2025) cũng xếp chỗ cho những vị khách khó tính, nhưng là câu đố có lời giải định sẵn. *Còn Chỗ Không?* không có đáp án đúng: mỗi chuyến người chơi tự xây một cách kiếm tiền, gần với tinh thần của *Luck be a Landlord* và *Balatro*.

## 10. Vai trò

Định hướng game và duyệt: Tuấn (TuanNor). Thiết kế chi tiết, lập trình, hình ảnh và tài liệu làm cùng công cụ AI.
