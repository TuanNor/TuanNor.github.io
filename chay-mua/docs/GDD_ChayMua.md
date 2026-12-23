# Chạy Mưa

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/chay-mua](https://tuannor.github.io/chay-mua/)

![Phơi đồ dưới nắng chiều, rồi giật cả dây khi mưa tới.](img/man-choi.jpg)

## 1. Tóm tắt

- **Là gì:** game arcade phản xạ có tính toán. Phơi đồ lên dây trên sân thượng, chờ khô, rồi vuốt một đường giật hết vào trước khi trời mưa.
- **Người chơi làm gì:** kéo quần áo lên chín chỗ trên dây, đọc trời, rồi vuốt ngang dây để giật các món đã khô.
- **Bài toán chính:** đồ sắp khô thì mây kéo tới; lấy vào thì tiếc, để thêm thì liều. Chiều sâu nằm ở việc treo món nào vào chỗ nào: sức nặng, bộ đồ và vệt nắng thường mâu thuẫn nhau.
- **Bản chơi thử:** 20 ngày và chế độ vô tận, khoảng 40 giây một ngày; chạy trên trình duyệt.
- **Nền tảng hướng tới:** điện thoại màn dọc, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Arcade phản xạ có tính toán |
| Góc nhìn | 2D, một sợi dây phơi trên sân thượng dưới bầu trời đổi màu |
| Nền tảng | Điện thoại màn dọc, chơi trên trình duyệt; máy tính dùng chuột |
| Người chơi mục tiêu | Người có vài phút rảnh, chơi bằng một ngón tay |
| Thời lượng | Khoảng 40 giây một ngày; 20 ngày và chế độ vô tận |
| Game tham chiếu | *Rain Shower* (Nintendo, 1983), *No Time To Dry* (game jam): cùng đề tài phơi đồ tránh mưa |

**Nguồn cảm hứng.** Ai từng phơi đồ mùa mưa đều biết cảnh này: đồ sắp khô thì mây kéo tới. Các game cùng đề tài xoay quanh việc né hạt mưa; Chạy Mưa chuyển trọng tâm sang lúc trước cơn mưa: xếp đồ theo sức nặng và chọn thời điểm giật.

### Cảm giác của người chơi (Player Fantasy)

**Hồi hộp khi trời tối dần, đã tay khi giật sạch cả dây** đúng một nhịp trước khi mưa đổ.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Một ngón tay** | Thao tác chỉ có kéo và vuốt | Tính năng cần nút bấm mới thì bỏ |
| **Chỗ treo là quyết định** | Chiều sâu nằm ở treo món nào vào chỗ nào | Tình huống mới phải đổi cách xếp đồ, không chỉ đòi tay nhanh hơn |
| **Đọc trời bằng mắt** | Thời gian hiện bằng màu trời, mây và sấm | Thông tin nào chỉ có ở con số thì vẽ thành hình |

**Game không có:** né từng hạt mưa; đồng hồ số đếm ngược; nút bấm nào khác ngoài kéo và vuốt.

## 4. Vòng chơi chính

```
 Phơi đồ lên dây ──► Chờ khô ──► Đọc trời ──► Lấy bớt hay để dành ──► Vuốt giật cả dây ──► Đủ tiền: qua ngày
        ▲                                                                                        │
        └──────────────────────── mua nâng cấp, ngày mới thêm một tình huống ◄───────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Phơi | Kéo quần áo từ khay lên chín chỗ trên dây | Tính toán |
| Chờ | Theo dõi vòng tròn độ khô của từng món; món khô hẳn mới được trọn tiền | Sốt ruột |
| Đọc trời | Mây tiến dần từ phải sang, trời sẫm lại, có sấm báo trước | Hồi hộp |
| Quyết định | Lấy bớt món đã khô để có chỗ phơi tiếp, hay để dành cho một cú giật lớn | Liều hay không |
| Giật | Vuốt ngang dây; càng nhiều món khô trong một cú vuốt, tiền thưởng càng cao | Đã tay |

Đồ còn trên dây khi mưa đổ sẽ ướt lại. Đủ số tiền của ngày thì được qua ngày sau.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Kéo để phơi, vuốt để giật | Một ngón tay | Hai thao tác ai cũng làm được |
| Thưởng theo số món trong một cú vuốt | Chỗ treo là quyết định | Khuyến khích dồn đồ khô cho một cú giật lớn |
| Sức nặng và dây võng | Chỗ treo là quyết định | Đồ nặng phải treo sát cột |
| Bộ đồ hợp nhau | Chỗ treo là quyết định | Kéo hai món lại gần nhau |
| Vệt nắng trôi | Chỗ treo là quyết định | Chỗ tốt nhất thay đổi theo thời gian |
| Màu trời là đồng hồ | Đọc trời bằng mắt | Cảm được thời gian mà không cần con số |
| Sấm giả | Đọc trời bằng mắt | Dạy người chơi nhìn mây chứ không chỉ nghe sấm |

## 6. Hệ thống

### 6.1 Sức nặng

Đồ ướt làm dây võng, treo ở giữa thì võng nhiều nhất. Món nào chạm đất sẽ bẩn và mất giá, nên đồ nặng nên treo sát cột. Khi kéo một món tới gần dây, game hiện sẵn hình mờ cho biết nó có chạm đất hay không.

### 6.2 Bộ đồ

Có bốn cặp hợp nhau: tất với quần đùi, áo thun với quần jean, váy với áo dài, khăn tắm với chăn. Treo cạnh nhau, để khô, rồi giật trong cùng một cú vuốt thì được thưởng thêm nửa giá trị cả đôi.

### 6.3 Vệt nắng

Từ ngày thứ tư, một vệt nắng trôi dọc theo dây. Đồ nằm trong vệt nắng khô nhanh gần gấp đôi.

Ba điều trên thường mâu thuẫn. Áo thun muốn nằm cạnh quần jean, nhưng quần jean ướt lại cần chỗ sát cột, trong khi vệt nắng đang ở giữa. Người chơi giữ một món rồi kéo để dời chỗ khi kế hoạch thay đổi.

### 6.4 Quần áo

| Món | Nặng khi ướt | Tốc độ khô | Giá trị | Vai trò |
|---|---|---|---|---|
| Đôi tất, quần đùi | Rất nhẹ | Nhanh | Thấp | Lấp chỗ trống ở giữa dây |
| Áo thun, váy hoa | Vừa | Vừa | Vừa | Món chủ lực |
| Khăn tắm, quần jean | Nặng | Chậm | Cao | Cần chỗ sát cột |
| Áo dài | Vừa, nhưng rất dài | Vừa | Cao | Dễ chạm đất nhất |
| Chăn bông | Rất nặng | Rất chậm | Cao nhất | Phơi sớm hoặc đừng phơi |

### 6.5 Nâng cấp

Tiền còn dư mua được ba thứ, mỗi thứ bốn cấp: dây chắc hơn, đồ vắt khô hơn, và loa phường báo mưa sớm hơn.

## 7. Tiến trình và độ khó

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

### Cân bằng

Một chương trình chơi thử mỗi ngày 12 lần theo hai cách: treo bừa, và treo có tính sức nặng.

| Ngày | Treo bừa (điểm giữa) | Có tính toán (điểm giữa) |
|---|---|---|
| 4 | 258 | 456 |
| 10 | 219 | 560 |
| 20 | 229 | 541 |

Khoảng cách này cho thấy vị trí treo thực sự tạo ra khác biệt. Mức tiền để qua ngày được đặt ở khoảng 55% điểm của cách chơi bừa, vì chương trình thao tác nhanh hơn người. Hai và ba sao dành cho người chơi biết tính.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Màu nền là đồng hồ của game: trời đi từ cam ấm sang tím xám khi mây tới, nên người chơi cảm nhận được thời gian mà không cần nhìn con số nào.
- Mỗi món có vòng tròn độ khô; dây võng thấy rõ theo sức nặng.

### 8.2 Âm thanh

Mỗi món được giật vào phát ra một nốt cao hơn món trước, để một cú vuốt dài nghe như một câu nhạc đi lên. Sấm báo trước cơn mưa; từ ngày 7 có sấm giả.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Ngày 1–3 | Mỗi ngày chỉ một điều mới: phơi và giật, rồi sức nặng, rồi bộ đồ và dời chỗ |
| Khi kéo một món tới gần dây | Hình mờ cho biết món đó có chạm đất hay không |
| Từ ngày 4 | Mỗi tình huống mới xuất hiện một mình trước khi được ghép với tình huống khác |

## 10. Điều khiển và giao diện

| Thao tác | Ngón tay | Chuột |
|---|---|---|
| Phơi | Kéo món từ khay lên dây | Kéo thả |
| Dời chỗ | Giữ một món trên dây rồi kéo | Giữ chuột rồi kéo |
| Giật | Vuốt ngang dây | Kéo ngang dây |

Trên màn hình: chín chỗ trên dây, khay đồ, vòng tròn độ khô của từng món, số tiền của ngày và mức cần đạt.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Ngày | 20 và chế độ vô tận |
| Quần áo | 8 loại |
| Tình huống | Gió, vệt nắng, chim, sấm giả, chó hàng xóm, nắng gắt |
| Nâng cấp | 3 loại, mỗi loại 4 cấp |
| Nền tảng | Trình duyệt, điện thoại màn dọc và máy tính |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Giật | Vuốt ngang dây để lấy đồ vào |
| Độ khô | Vòng tròn trên mỗi món; khô hẳn mới được trọn tiền |
| Võng | Dây trĩu xuống vì đồ ướt nặng; chạm đất thì đồ bẩn |
| Bộ đồ | Hai món hợp nhau, treo cạnh và giật cùng lúc thì được thưởng |
| Vệt nắng | Dải nắng trôi dọc dây, làm đồ khô nhanh gần gấp đôi |
| Sấm giả | Tiếng sấm không kèm mưa, từ ngày 7 |
