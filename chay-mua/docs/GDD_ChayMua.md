# Chạy Mưa
### Tài liệu thiết kế game · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/chay-mua](https://tuannor.github.io/chay-mua/)

![Phơi đồ dưới nắng chiều, rồi giật cả dây khi mưa tới](img/man-choi.jpg)

## 1. Tổng quan

| | |
|---|---|
| **Ý tưởng** | Phơi đồ lên dây trên sân thượng, chờ khô, rồi vuốt một đường giật hết vào trước khi trời mưa |
| **Thể loại** | Arcade phản xạ có tính toán |
| **Nền tảng** | Điện thoại màn dọc, chơi trên trình duyệt; máy tính dùng chuột |
| **Thời lượng** | Khoảng 40 giây một ngày; 20 ngày và chế độ vô tận |
| **Người chơi** | Người có vài phút rảnh, chơi bằng một ngón tay |
| **Cảm giác hướng tới** | Hồi hộp khi trời tối dần, đã tay khi giật sạch cả dây |

Ai từng phơi đồ mùa mưa đều biết cảnh này: đồ sắp khô thì mây kéo tới, lấy vào thì tiếc, để thêm thì liều. Cả game được dựng quanh đúng khoảnh khắc đó.

## 2. Một ngày diễn ra thế nào

1. **Phơi.** Kéo quần áo từ khay lên chín chỗ trên dây.
2. **Chờ.** Mỗi món có một vòng tròn báo độ khô. Món khô hẳn mới được trọn tiền.
3. **Đọc trời.** Mây tiến dần từ phải sang, trời sẫm lại, có sấm báo trước.
4. **Quyết định.** Lấy bớt món đã khô để có chỗ phơi tiếp, hay để dành cho một cú giật lớn?
5. **Giật.** Vuốt ngang dây. Càng nhiều món khô trong một cú vuốt, tiền thưởng càng cao.

Đồ còn trên dây khi mưa đổ sẽ ướt lại. Đủ số tiền của ngày thì được qua ngày sau.

## 3. Ba lớp quyết định

Thao tác chỉ có kéo và vuốt. Chiều sâu nằm ở việc **treo món nào vào chỗ nào**.

**Sức nặng.** Đồ ướt làm dây võng, treo ở giữa thì võng nhiều nhất. Món nào chạm đất sẽ bẩn và mất giá. Vì vậy đồ nặng nên treo sát cột. Khi kéo một món tới gần dây, game hiện sẵn hình mờ cho biết nó có chạm đất hay không.

**Bộ đồ.** Có bốn cặp hợp nhau: tất với quần đùi, áo thun với quần jean, váy với áo dài, khăn tắm với chăn. Treo cạnh nhau, để khô, rồi giật trong cùng một cú vuốt thì được thưởng thêm nửa giá trị cả đôi.

**Vệt nắng.** Từ ngày thứ tư, một vệt nắng trôi dọc theo dây. Đồ nằm trong vệt nắng khô nhanh gần gấp đôi.

Ba điều này thường mâu thuẫn. Áo thun muốn nằm cạnh quần jean, nhưng quần jean ướt lại cần chỗ sát cột, trong khi vệt nắng đang ở giữa. Người chơi giữ một món rồi kéo để dời chỗ khi kế hoạch thay đổi.

## 4. Quần áo

| Món | Nặng khi ướt | Tốc độ khô | Giá trị | Vai trò |
|---|---|---|---|---|
| Đôi tất, quần đùi | Rất nhẹ | Nhanh | Thấp | Lấp chỗ trống ở giữa dây |
| Áo thun, váy hoa | Vừa | Vừa | Vừa | Món chủ lực |
| Khăn tắm, quần jean | Nặng | Chậm | Cao | Cần chỗ sát cột |
| Áo dài | Vừa, nhưng rất dài | Vừa | Cao | Dễ chạm đất nhất |
| Chăn bông | Rất nặng | Rất chậm | Cao nhất | Phơi sớm hoặc đừng phơi |

## 5. Nhịp của 20 ngày

Mỗi ngày đầu chỉ giới thiệu một điều mới; về sau các điều này được ghép lại.

| Ngày | Điều mới |
|---|---|
| 1–3 | Phơi và giật, sức nặng của đồ, bộ đồ, dời chỗ |
| 4 | Gió làm dây đung đưa; vệt nắng xuất hiện |
| 5 | Chim đậu lên dây và làm bẩn đồ nếu không đuổi |
| 7 | Sấm giả: có tiếng sấm nhưng chưa mưa |
| 8 | Chó hàng xóm đớp những món treo thấp |
| 9 | Nắng gắt: khô rất nhanh, nhưng phơi quá lâu thì bạc màu |
| 10–20 | Kết hợp hai tới bốn tình huống |

Tiền còn dư mua được ba thứ, mỗi thứ bốn cấp: dây chắc hơn, đồ vắt khô hơn, và loa phường báo mưa sớm hơn.

## 6. Hình ảnh và âm thanh

Màu nền là đồng hồ của game. Trời đi từ cam ấm sang tím xám khi mây tới, nên người chơi cảm nhận được thời gian mà không cần nhìn con số nào. Mỗi món được giật vào phát ra một nốt cao hơn món trước, để một cú vuốt dài nghe như một câu nhạc đi lên.

## 7. Cân bằng

Một chương trình chơi thử mỗi ngày 12 lần theo hai cách: treo bừa, và treo có tính sức nặng.

| Ngày | Treo bừa (điểm giữa) | Có tính toán (điểm giữa) |
|---|---|---|
| 4 | 258 | 456 |
| 10 | 219 | 560 |
| 20 | 229 | 541 |

Khoảng cách này cho thấy vị trí treo thực sự tạo ra khác biệt. Mức tiền để qua ngày được đặt ở khoảng 55% điểm của cách chơi bừa, vì chương trình thao tác nhanh hơn người. Hai và ba sao dành cho người chơi biết tính.

**Chưa kiểm chứng:** độ khó với người chơi thật, và lúc nào người chơi bắt đầu nhận ra lợi ích của bộ đồ.

## 8. So với các game cùng đề tài

Phơi đồ tránh mưa đã có từ máy cầm tay *Rain Shower* (Nintendo, 1983) tới các game jam gần đây như *No Time To Dry*. Những game đó xoay quanh việc né hạt mưa. *Chạy Mưa* chuyển trọng tâm sang lúc trước cơn mưa: xếp đồ theo sức nặng và chọn thời điểm giật.

## 9. Vai trò

Định hướng game và duyệt: Tuấn (TuanNor). Thiết kế chi tiết, lập trình, hình ảnh và tài liệu làm cùng công cụ AI.
