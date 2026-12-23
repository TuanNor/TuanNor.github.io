# Luật Hoạt Hình

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/luat-hoat-hinh](https://tuannor.github.io/luat-hoat-hinh/)

![Ông bảo vệ đứng giữa không trung trên chỗ cầu gãy, vì ông chưa nhìn xuống.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game phá phách 3D góc nhìn thứ ba kiểu Goat Simulator, nhưng thế giới không chạy theo vật lý mà theo luật phim hoạt hình. Bạn là cậu nhóc nghịch ngợm, ông bảo vệ khu phố đuổi mãi không bắt được.
- **Người chơi làm gì:** vẽ đường hầm, cái hố lên tường và mặt đất, dẫn ông bảo vệ qua bẫy, rồi chỉ tay đúng lúc để ông nhìn xuống và rơi.
- **Bài toán chính:** mọi luật đều suy ra từ một câu, "không biết thì luật không bắt được mình". Người chơi phải tính xem ai đang biết gì, kể cả chính mình.
- **Bản chơi thử:** một khu phố, 8 trò nghịch, khoảng 10–15 phút, chạy trên trình duyệt máy tính.
- **Nền tảng hướng tới:** PC, chơi một người. Làm cho Global Game Jam 2027.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Phá phách tự do, giải đố bằng luật phi vật lý |
| Góc nhìn | 3D, góc nhìn thứ ba; máy quay là cái nhìn của nhân vật |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt) |
| Người chơi mục tiêu | Giám khảo game jam, mỗi game chơi 3–5 phút; người thích game hài có luật lạ |
| Thời lượng | 10–15 phút cho đủ 8 trò |
| Game tham chiếu | *Goat Simulator* (danh sách trò nghịch trong một thế giới mở nhỏ), *Superliminal* và *Viewfinder* (góc nhìn làm đổi thế giới) |

**Nguồn cảm hứng.** Game vật lý có rất nhiều, game "phi vật lý" thì hiếm, vì người chơi không có trực giác sẵn để đoán một thế giới không theo vật lý. Luật phim hoạt hình là ngoại lệ: ai cũng thuộc từ nhỏ. Nhân vật chạy quá mép vực vẫn lơ lửng cho tới lúc nhìn xuống; vẽ đường hầm lên vách đá thì kẻ đuổi theo chạy xuyên qua được, còn người vẽ thì đâm sầm vào. Game gom những cảnh quen đó thành một hệ luật nhất quán.

### Cảm giác của người chơi (Player Fantasy)

Bạn **thắng ông bảo vệ bằng chính luật phim hoạt hình**. Bạn bước ra khỏi mép mái nhà và vẫn đứng, giữ chặt máy quay không cho chúc xuống; vẽ một đường hầm lên tường rồi nhìn ông lao xuyên qua; và đôi khi tự đâm đầu vào chính bức tranh của mình.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Mắt là luật** | Thứ bạn thấy hay không thấy quyết định thế giới | Trò nào cũng phải cần dùng máy quay có chủ đích |
| **Ai biết gì** | Biết hay không biết chia thế giới làm hai phe; bạn và ông bảo vệ dùng cùng một luật | Người chơi giải thích được vì sao ông đi qua được mà mình thì không |
| **Hỏng cũng buồn cười** | Sai không bị phạt, sai là có thêm một cảnh để cười | Một tình huống thua làm người chơi bực mà không cười thì sửa lại |

**Game không có:** vật lý đẩy, ném; máu và cái chết; đồng hồ đếm ngược cả màn; vẽ tự do bằng chuột (chỉ có khuôn vẽ sẵn).

## 4. Vòng chơi chính

```
 Chọn trò ──► Tìm chỗ đặt bẫy ──► Vẽ lúc ông không nhìn ──► Trêu cho ông đuổi ──► Chỉ tay ──► Ông rơi, gạch trò
     ▲                                                                                              │
     └──────────────────────────── chọn trò tiếp theo, theo thứ tự nào cũng được ◄─────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Chọn trò | Xem danh sách 8 trò, nhìn quanh tìm chỗ hợp | Tò mò |
| Vẽ bẫy | Vẽ lúc ông quay lưng, hoặc chọn một chỗ hổng có sẵn | Hồi hộp, sợ bị thấy |
| Trêu | Bấm trêu cho ông đuổi, dẫn ông qua bẫy, giữ máy quay ngang | Căng thẳng, buồn cười |
| Chỉ tay | Chỉ xuống lúc ông đang lơ lửng | Sướng |
| Gạch trò | Ông bẹp mặt rồi bò dậy, trò được gạch | Muốn thử trò tiếp |

Không có màn thua: bị bắt thì ông xách cổ bạn về đầu phố, mất khoảng 8 giây.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Không nhìn xuống thì không rơi | Mắt là luật | Máy quay thành công cụ chơi chứ không chỉ để nhìn |
| Chỉ tay | Mắt là luật | Bắt người khác nhìn xuống, dùng luật lên đối thủ |
| Hình vẽ thật với người không biết | Ai biết gì | Cùng một bức vẽ, hai người dùng ra hai kết quả |
| Quên sau 10 giây | Ai biết gì | Người chơi tự biến mình thành "người không biết" |
| Ông bảo vệ theo đúng luật như bạn | Ai biết gì | Thắng nhờ hiểu ông đang biết gì, không nhờ ông ngốc |
| Không ai chết, không màn thua | Hỏng cũng buồn cười | Rơi, đâm, bị bắt đều chỉ là một cảnh hài |
| Danh sách 8 trò nghịch | Cả ba | Mỗi trò dạy hoặc bẻ một luật, không cần màn hướng dẫn riêng |

## 6. Hệ thống

### 6.1 Luật 1: Không nhìn xuống thì không rơi

Đứng trên khoảng trống mà không thấy khoảng trống thì không rơi. Nhân vật rơi khi dưới chân là khoảng trống **và** điểm cách bàn chân 1 m về phía dưới nằm trong khung hình, không bị vật gì che.

| Thông số | Giá trị |
|---|---|
| Máy quay | Cố định sau lưng 3 m, cao 1,5 m so với bàn chân, góc nhìn dọc 60° |
| Góc cúi | Để ngang hoặc cúi tới khoảng 10° thì chưa thấy điểm dưới chân; cúi tối đa 25° để vẫn cố tình nhìn xuống được |
| Khựng trước khi rơi | 0,5 giây: nhân vật nhìn xuống, mắt to ra, có tiếng "tưng". Ngước máy quay lên kịp thì không rơi |
| Báo trước | Đang đứng trên khoảng trống thì giữa dưới màn hình hiện con mắt đỏ |
| Đi trên không | Tốc độ như trên đất, nhảy được |

Máy quay được khóa vị trí vì đây là luật quan trọng nhất: người chơi phải đoán được chính xác lúc nào mình "thấy" dưới chân. Nửa giây khựng và con mắt đỏ có mặt vì rơi oan do lỡ tay là cách nhanh nhất làm người chơi bực.

### 6.2 Luật 2: Hình vẽ thật với người không biết

| Ai | Bức vẽ với họ là gì |
|---|---|
| **Người biết**: người vẽ, và ai thấy bức vẽ lúc đang được vẽ | Chỉ là sơn: đâm vào đường hầm, đứng trên cái hố như đất thường |
| **Người không biết** | Vật thật: chạy xuyên đường hầm sang mặt bên kia tường; cái hố là khoảng trống thật |

Cái hố vẽ cũng theo luật 1: người không biết đi qua mà không nhìn xuống thì lơ lửng trên hố, bị chỉ tay hoặc tự nhìn xuống mới rơi.

| Thông số | Giá trị |
|---|---|
| Khuôn vẽ | Đường hầm (chỉ trên tường mỏng có khoảng trống phía sau), cái hố (trên đất). Một cánh cửa chỉ dùng cho màn kết |
| Thời gian vẽ | 1,5 giây. Ai thấy ít nhất 1 trong 5 điểm của bức vẽ (4 góc và tâm) vào bất kỳ lúc nào trong 1,5 giây đó thì "biết" |
| Hộp sơn | 3 hộp, mỗi bức tốn 1 hộp, lấy thêm ở tiệm sơn. Tối đa 3 bức cùng lúc; vẽ bức thứ 4 thì bức cũ nhất phai |
| Giới hạn | Không đặt khuôn chồng lên chỗ có người đang đứng |

### 6.3 Luật 3: Quên sau 10 giây

Không nhìn thấy bức vẽ 10 giây liên tục thì quên nó là tranh, trở thành "người không biết". Nhìn lại giữa chừng thì đồng hồ đếm lại từ 0.

| Thông số | Giá trị |
|---|---|
| "Không nhìn thấy" với bạn | Bức vẽ nằm ngoài khung hình, hoặc cả 5 điểm của nó bị vật khác che |
| "Không nhìn thấy" với ông bảo vệ | Bức vẽ ngoài hình nón tầm nhìn 90°, dài 15 m, hoặc bị che hẳn |
| Sau khi quên | Bức vẽ là thật với người đó cho tới khi họ lại thấy nó được vẽ. Đang đứng trên cái hố của mình lúc quên thì hố thành khoảng trống thật, theo luật 1 |
| Hiển thị | Mỗi bức vẽ có biểu tượng ở góc trái màn hình với vòng đếm 10 giây; quên thì biểu tượng chuyển vàng, có tiếng "tách" |

Luật quên vô hình, nên người chơi cần thấy đồng hồ để tự tính.

### 6.4 Luật 4: Không ai chết

| Tình huống | Chuyện xảy ra |
|---|---|
| Rơi | Chạm đất mặt bẹp lép 1,5 giây rồi phủi bụi đứng dậy. Các vực trong phố đều nông, rơi xuống con đường bên dưới |
| Đâm vào tranh | Nảy ngược 1 m, sao bay quanh đầu 1 giây |
| Bị bắt | Ông bảo vệ xách cổ về đầu phố, khoảng 8 giây |

### 6.5 Ông bảo vệ

| Trạng thái | Hành vi |
|---|---|
| Đi tuần | Theo đường cố định, 3 m/s, hình nón tầm nhìn 90° dài 15 m |
| Đuổi | Khi thấy bạn nghịch hoặc bị trêu: 6 m/s. Bạn chạy 6,5 m/s nên luôn có đường thoát |
| Mất dấu | Không thấy bạn 5 giây thì đứng gãi đầu 2 giây rồi đi tuần lại. Thời gian dính bẫy không tính vào 5 giây này |
| Lơ lửng | Theo luật 1, vẫn đuổi tiếp trên không nếu chưa nhìn xuống. Đứng yên 4 giây thì tự nhìn xuống. Gãi đầu xong mà đang lơ lửng thì nhìn xuống rồi mới đi tuần |
| Bắt | Chạm vào bạn thì xách về đầu phố |

| Chỉ tay | Giá trị |
|---|---|
| Điều kiện | Ông trong tầm 12 m và đang nhìn bạn |
| Tác dụng | Ông nhìn theo hướng tay chỉ 2 giây |
| Hồi | 3 giây; bấm được cả khi đang chạy (động tác 0,3 giây) |

### 6.6 Bốn luật gặp nhau

| Tình huống | Kết quả |
|---|---|
| Vẽ đường hầm lúc ông quay lưng, trêu cho ông đuổi | Ông chạy xuyên qua; bạn chạy theo thì đâm vào tường |
| Vẽ đường hầm, đi khuất 10 giây, quay lại | Bạn đã quên, chui qua được |
| Ông lơ lửng trên chỗ cầu gãy, bạn chỉ tay | Ông khựng 0,5 giây rồi rơi xuống kênh |
| Ông thấy bạn vẽ cái hố | Với ông hố chỉ là sơn, ông đi qua bình thường |
| Ông đang đuổi, rơi xuống kênh rồi bò lên | Lần đuổi vẫn tiếp, không tính là mất dấu |

## 7. Tiến trình và độ khó

Khu phố có bốn vùng, mỗi vùng dạy một luật:

| Vùng | Nội dung | Luật |
|---|---|---|
| Đầu phố | Điểm xuất phát, tiệm sơn, bức tường trắng dài (phía sau là hẻm) | Vẽ và quên |
| Phố chợ | Sạp hàng, mái che, đường tuần của ông bảo vệ | Bẫy ông bảo vệ |
| Con kênh | Kênh rộng 8 m, cầu cũ gãy giữa (chỗ gãy 6 m), đường dưới lòng kênh; lối lên bờ cách chỗ rơi không quá 15 m | Đi trên không |
| Mái nhà và tháp nước | Các mái cách nhau 3–6 m, tháp nước cao nhất phố | Đi trên không giữa các mái |

### Tám trò nghịch

| # | Trò | Yêu cầu | Luật | Lời giải dự kiến |
|---|---|---|---|---|
| 1 | Bước trên không | Đi qua con kênh trên cầu gãy | 1 | Giữ máy quay ngang. Lần đầu nhiều người sẽ nhìn xuống và rơi |
| 2 | Nhìn xuống đi ông | Làm ông rơi xuống kênh | 1 + chỉ tay | Dẫn ông qua cầu gãy, đứng bên kia chỉ tay |
| 3 | Đâm đầu | Đâm vào tranh của chính mình | 2 | Tự xong lần đầu bạn chạy vào đường hầm mình vẽ |
| 4 | Hầm của ai | Ông chạy xuyên đường hầm bạn vẽ | 2 | Vẽ lúc ông quay lưng, trêu cho ông đuổi qua |
| 5 | Quên rồi | Tự chui qua đường hầm của mình | 3 | Vẽ, chạy vòng sau dãy nhà 10 giây, quay lại |
| 6 | Cái hố trước chợ | Ông rơi xuống cái hố bạn vẽ | 2 + chỉ tay | Vẽ hố trên đường ông đi; ông lơ lửng trên hố, chỉ tay thì rơi |
| 7 | Đường tắt | Tới tháp nước trong 30 giây | 1 | Đi trên không giữa các mái; tháp cách điểm bắt đầu ít nhất 100 m đường đi |
| 8 | Liên hoàn | Ông dính 3 bẫy trong một lần đuổi | Cả 4 | Đường hầm, rồi cầu gãy và chỉ tay, rồi cái hố và chỉ tay |

Trò được xếp từ dễ tới khó nhưng không khóa; người chơi tự tìm thứ tự thì càng thấy mình giỏi.

### Đường cong 10 phút đầu

| Phút | Nhịp | Cường độ (1–10) |
|---|---|---|
| 0–1 | Bước ra cầu gãy, ngạc nhiên vì đứng được | 6 |
| 1–2 | Nghiêng máy quay nhìn xuống, rơi, bật cười | 8 |
| 2–4 | Lần đầu chỉ tay làm ông rơi | 9 |
| 4–5 | Đâm vào chính bức tranh mình vẽ | 7 |
| 5–7 | Hiểu luật quên, chui qua đường hầm của mình | 9 |
| 7–8 | Vẽ cái hố trước chợ, chỉ tay cho ông rơi | 8 |
| 8–10 | Dẫn ông qua nhiều bẫy liên tiếp | 10 |

### Màn kết

Xong 8 trò, ông bảo vệ ngồi bệt thở dốc rồi phá lên cười. Ông xin hộp sơn, vẽ một cánh cửa lên tường và mời bạn đi qua. Trong 1,5 giây ông vẽ, máy quay tự quay đi chỗ khác và người chơi không xoay lại được, nên bạn không thấy ông vẽ: với bạn đó là cửa thật. Hai người cùng bước qua. Cả game bạn lừa ông bằng luật 2; cuối cùng ông dùng chính luật đó để mở cho bạn một cánh cửa.

### Kết quả kiểm tra trên bản chơi thử

Các luật được chạy kiểm tự động: cúi 9° không rơi, cúi 11° thì rơi; lơ lửng giữa kênh rồi nhìn xuống thì khựng và rơi xuống đường dưới; ông lơ lửng trên cái hố vẽ và rơi khi bị chỉ tay; người vẽ đâm vào tranh còn ông đi xuyên qua; đi khuất 9,3 giây vẫn nhớ, 10,2 giây thì đã quên và chui qua được.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Phố Việt vẽ theo kiểu phim hoạt hình cổ điển: phố chợ, con kênh, mái ngói, đèn lồng, cây xanh, tháp nước.
- Khối đơn giản ít đa giác, tô màu phẳng có viền đen, đổ bóng mềm.
- Nhân vật có tay chân co giãn như cao su; mọi cú rơi, cú đâm đều phóng đại.

### 8.2 Âm thanh

| Sự kiện | Âm thanh |
|---|---|
| Khựng trước khi rơi | Xylophone đi lên |
| Rơi | Tiếng còi trượt xuống |
| Đâm vào tranh | Trống "bụp" |
| Quên một bức vẽ | Tiếng "tách" nhẹ |
| Nhạc nền | Kèn, xylophone, contrabass gảy, nhấn theo động tác như phim hoạt hình xưa; nhanh lên khi bị đuổi |

## 9. Hướng dẫn người chơi

Game không có màn hướng dẫn riêng. Danh sách trò làm việc đó:

| Lúc nào | Game làm gì |
|---|---|
| Vào game | Danh sách 8 trò hiện ở góc phải; trò 1 đặt ngay cạnh cầu gãy |
| Lần đầu đứng trên khoảng trống | Con mắt đỏ hiện lên, kèm một dòng gợi ý giữ máy quay ngang |
| Lần đầu đâm vào tranh của mình | Hiện câu "Bạn biết đó là tranh mà!" và chỉ vào đồng hồ quên |
| Đứng gần chỗ làm được một trò | Một dòng gợi ý ngắn theo ngữ cảnh ở cuối màn hình |
| Giữ chuột phải | Khuôn vẽ hiện mờ ở chỗ sẽ vẽ, để biết trước bức vẽ nằm đâu |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Đi, nhảy | – | WASD, Space |
| Xoay máy quay | Rê chuột | – |
| Vẽ | Giữ chuột phải để hiện khuôn, bấm chuột trái để vẽ | 1/2 đổi khuôn |
| Trêu ông bảo vệ | – | Q |
| Chỉ tay xuống | – | E |

Trên màn hình: danh sách trò (góc phải), biểu tượng các bức vẽ với vòng đếm quên (góc trái), số hộp sơn, con mắt đỏ khi đang đứng trên khoảng trống.

## 11. Phạm vi

| | Bản chơi thử | Bản jam đầy đủ |
|---|---|---|
| Khu phố | 1 khu, 4 vùng | Giữ nguyên |
| Trò nghịch | 8 | 8 |
| Khuôn vẽ | Đường hầm, cái hố; cánh cửa ở màn kết | Thêm cây cầu và cánh cửa cho người chơi |
| Hiệu ứng | Co giãn cơ bản | Hoạt ảnh co giãn đầy đủ cho mọi cú rơi, cú đâm |
| Không làm | Vẽ tự do, nhiều người đuổi, nhiều khu phố, chơi hai người | Như bản chơi thử |
| Nền tảng | Trình duyệt máy tính | PC, làm bằng Unity |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Người biết | Người vẽ, hoặc người đã thấy bức vẽ lúc đang được vẽ; với họ bức vẽ chỉ là sơn |
| Người không biết | Người chưa từng thấy bức vẽ được vẽ, hoặc đã quên; với họ bức vẽ là thật |
| Khoảng trống | Chỗ không có đất dưới chân: chỗ cầu gãy, khe giữa hai mái nhà, cái hố vẽ |
| Lơ lửng | Đứng hoặc đi trên khoảng trống khi chưa nhìn xuống |
| Khựng | Nửa giây giữa lúc thấy khoảng trống và lúc rơi; ngước lên kịp thì không rơi |
| Chỉ tay | Thao tác bắt ông bảo vệ nhìn theo hướng tay bạn trong 2 giây |
| Đồng hồ quên | Vòng đếm 10 giây quanh biểu tượng của mỗi bức vẽ |
| Trò nghịch | Một mục trong danh sách 8 việc cần làm |
