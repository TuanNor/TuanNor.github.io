# Bi-a Ngày Tết

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/bi-a-ngay-tet](https://tuannor.github.io/bi-a-ngay-tet/)

![Bữa cơm mùng 2: bốn người đang bận cãi nhau, chữ "Rôm rả!" hiện giữa mâm.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game hành động dội bi 2D, nhìn từ trên xuống mâm cơm Tết. Câu hỏi của họ hàng bay về phía bạn như những quả bi.
- **Người chơi làm gì:** không né, không trả lời. Bạn xoay khay mứt dội câu hỏi sang người khác, để họ hàng quay sang nói chuyện với nhau. Khi cả mâm đang rôm rả, bạn lẻn dần ra cửa.
- **Bài toán chính:** mỗi người nhột một chuyện và hay cãi với một người. Dội đúng người thì hai ba người cãi nối nhau thành chuỗi; muốn cả mâm cùng bận thì phải tính góc và thời điểm.
- **Bản chơi thử:** 3 bữa cơm, 6 họ hàng, bà nội và em họ, khoảng 7 phút một lượt, chạy trên trình duyệt máy tính.
- **Nền tảng hướng tới:** PC, chơi một người. Làm cho Global Game Jam 2027, diễn ra cuối tháng 1, sát Tết.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Hành động vật lý (dội bi), hài tình huống gia đình |
| Góc nhìn | 2D nhìn thẳng từ trên xuống mâm cơm |
| Nền tảng | PC (bản chơi thử chạy trên trình duyệt, chỉ cần chuột) |
| Người chơi mục tiêu | Giám khảo game jam Việt Nam và người Việt nói chung: ai cũng từng bị hỏi trong bữa cơm Tết |
| Thời lượng | 3 bữa: 1,5–2, 2–3 và 3 phút, tổng 6,5–8 phút chưa tính chơi lại |
| Game tham chiếu | Bi-a (góc phản xạ, chuỗi va chạm); *Heart-to-Heart* (né câu hỏi của mẹ kiểu bắn đạn); *Epic Showdown: New Year Reunion* (đối phó câu hỏi họ hàng ngày Tết) |

**Nguồn cảm hứng.** Các game cùng đề tài cho người chơi trả lời hoặc bắn trả từng câu hỏi. Ở đây câu hỏi là quả bi và mâm cơm là bàn bi-a: bạn không đối đáp với ai, chỉ dội để họ hàng tự nói chuyện với nhau, và thắng bằng cách lẻn đi. Bối cảnh là ba ngày Tết: mùng 1 nhà nội, mùng 2 nhà ngoại, mùng 3 tiệc cả họ.

### Cảm giác của người chơi (Player Fantasy)

**Bạn né được cả họ mà không phải trả lời câu nào.** Câu "Lương bao nhiêu?" lao tới, bạn nghiêng khay, nó bay sang chú Tư đang khoe xe, chú quay sang cãi với bác Hai; bên kia mâm, cô Ba với thím Năm cũng đang giành công nồi canh. Cả mâm rôm rả, còn bạn đã tới cửa.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Không trả lời, chỉ chuyển hướng** | Người chơi không bao giờ chọn câu trả lời; mọi việc là dội câu hỏi | Tính năng thêm menu hội thoại hay lựa chọn lời nói thì bỏ |
| **Ai nhột chuyện gì** | Biết họ hàng nhột chủ đề gì là chìa khóa, quan trọng hơn tay nhanh | Tính năng chỉ thưởng cho phản xạ mà không cần hiểu nhân vật thì xếp sau |
| **Rôm rả là thắng** | Thắng khi người khác bận nói chuyện với nhau, không phải khi ai đó bị hạ | Tính năng làm một họ hàng bị thua, bị bẽ mặt thì bỏ |

**Game không có:** chọn câu trả lời; thanh máu của họ hàng; ném đồ ăn vào người; câu hỏi về chuyện đau thật. Chủ đề chỉ là chuyện nhẹ: lương, xe, người yêu, điểm thi, món ăn, cờ tướng.

## 4. Vòng chơi chính

```
 Họ hàng sắp hỏi ──► Xoay khay nhắm người nhột ──► Dội (đập mạnh nếu đúng lúc) ──► Chuỗi lan ra ──► Ghế lùi ra cửa
        ▲                                                                                                │
        └──────────────────────── câu hỏi mới, chuỗi tự tắt dần, dội tiếp ◄──────────────────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nhìn | Thấy họ hàng giơ đũa, hắng giọng, biểu tượng chủ đề hiện trên đầu | Giật mình |
| Nhắm | Xoay khay về phía người nhột đúng chủ đề đó | Tính toán nhanh |
| Dội | Câu hỏi nảy khỏi khay; bấm đúng lúc thì đập mạnh | Sướng khi trúng |
| Chuỗi | Người bị trúng quay sang cãi với người khác, số người bận tăng | Cười, hỗn loạn |
| Lẻn | Ghế trượt dần ra cửa khi đủ người bận | Hồi hộp |

Bị hỏi trúng quá nhiều thì thanh ngượng đầy: bạn bị kéo về ghế, chơi lại bữa đó. Ra tới cửa thì thắng bữa, và một tấm ảnh hiện ra: cả mâm đang rôm rả, ghế của bạn trống.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Khay mứt dội câu hỏi | Không trả lời, chỉ chuyển hướng | Là thao tác duy nhất của người chơi |
| Đập mạnh đúng lúc | Không trả lời, chỉ chuyển hướng | Thưởng cho thời điểm, mở đường dội khó qua người chắn |
| Chỗ nhột ẩn của từng người | Ai nhột chuyện gì | Người chơi tự khám phá, nhớ được tính cách nhân vật |
| Chuỗi rôm rả | Rôm rả là thắng | Một cú dội đúng làm nhiều người cùng bận |
| Thanh lẻn | Rôm rả là thắng | Thắng bằng cách biến mất, không bằng cách hạ ai |
| Bà nội gắp đồ ăn | Rôm rả là thắng | Một nhịp thở ấm áp giữa lúc dồn dập |
| Ảnh kết và cái kết | Rôm rả là thắng | Khép game bằng thông điệp họ hỏi vì quan tâm |

## 6. Hệ thống

### 6.1 Khay mứt

| Thông số | Giá trị | Lý do |
|---|---|---|
| Vị trí | Trước mặt nhân vật, xoay quanh nhân vật theo chuột, bán kính 0,6 m | Chỉ cần nhắm hướng, không cần di chuyển |
| Độ dài khay | 1,0 m | Đủ đỡ, không che hết |
| Dội thường | Phản xạ theo mặt khay, giữ 90% tốc độ | Dễ đoán như bi-a |
| Đập mạnh | Bấm chuột trái trong 0,15 giây trước lúc chạm: tốc độ ×1,6, xuyên qua 1 người không nhột | Thưởng cho thời điểm và đường dội khó |
| Đường dự đoán | Hiện mờ một đoạn nảy kế tiếp | Nương tay cho người mới |

### 6.2 Câu hỏi

| Chủ đề | Biểu tượng | Ví dụ câu |
|---|---|---|
| Tiền | Đồng xu | "Lương năm nay bao nhiêu?" |
| Xe | Chiếc xe | "Bao giờ mua xe?" |
| Người yêu | Trái tim | "Có người yêu chưa?" |
| Học hành | Quyển sách | "Thi được mấy điểm?" |
| Nấu ăn | Cái nồi | "Món này ai nấu đó?" |
| Cờ tướng | Quân cờ | "Hôm qua ai thắng ván cờ?" |

- Trước khi hỏi, họ hàng giơ đũa và hắng giọng 0,8 giây, biểu tượng chủ đề hiện trên đầu.
- Tốc độ bay: 4 m/s ở bữa 1, 5 m/s bữa 2, 6 m/s bữa 3. Câu hỏi trúng người không nhột thì người đó hỏi lại bạn, nhanh hơn 1 m/s.
- Nhịp hỏi: bữa 1 cứ 4 giây một câu, bữa 3 cứ 1,2 giây. Mỗi họ hàng nghỉ ít nhất 4 giây giữa hai câu, và luật nghỉ này được ưu tiên hơn nhịp hỏi.
- Câu hỏi sống tối đa 3 lần nảy, bay ra ngoài mâm thì tan thành tiếng cười.

### 6.3 Chỗ nhột và chuỗi rôm rả

| Bước | Chuyện xảy ra |
|---|---|
| Trúng chỗ nhột | Người đó đỏ mặt, bận 6 giây, bắn một câu đáp (quả bi đỏ) sang người họ hay cãi |
| Câu đáp trúng ai | Người đó bận 6 giây và lại bắn tiếp |
| Người đang bận bị trúng nữa | Bận thêm 3 giây, không bắn câu đáp mới |
| Người hay cãi không ngồi ở mâm | Không có câu đáp |

Luật "bận thêm chứ không cãi thêm" làm chuỗi luôn tự tắt, nên người chơi phải dội tiếp. Câu đáp không bao giờ bay về phía bạn: nó đi xuyên qua khay và người bạn, không tính gì, vì họ cãi nhau chứ không cãi bạn.

Chuỗi được tính bằng số họ hàng đang bận cùng lúc. Từ 3 người, chữ "Rôm rả!" hiện to. Từ 5 người, chữ "Cả mâm rôm rả!" hiện lên và mọi người ngừng hỏi 3 giây.

### 6.4 Thanh ngượng và thanh lẻn

| Thanh | Luật |
|---|---|
| Ngượng (0–100) | Bị câu hỏi trúng +20; không bị trúng thì giảm 7 mỗi giây; đầy thì thua bữa |
| Lẻn (0–100) | Tăng 1,5 mỗi giây khi ít nhất một nửa họ hàng đang bận (làm tròn lên), 3 mỗi giây khi tất cả đang bận. Chỉ đếm họ hàng biết hỏi đang ngồi ở mâm, không đếm bà nội và em họ. Bị trúng trong lúc lẻn thì đứng yên 1 giây, không giảm. Không ai bận thì đứng yên. Đầy là ra tới cửa, thắng bữa |

Thanh lẻn không bao giờ tụt, để người chơi luôn thấy mình đang tiến. Khay vẫn dùng được trong lúc lẻn.

Ví dụ ở bữa 2 có 4 họ hàng biết hỏi: 2 người bận thì thanh lẻn tăng 1,5 mỗi giây, cần khoảng 67 giây để đầy; cả 4 người bận thì tăng 3 mỗi giây, chỉ cần khoảng 33 giây.

### 6.5 Nhân vật đặc biệt

- **Bà nội** không hỏi ai. Câu hỏi nào trúng bà thì bà gắp đồ ăn cho cả mâm: mọi người dừng lại ăn 3 giây, không hỏi nhưng cũng không bận. Trong 3 giây đó mọi đồng hồ đứng yên: thời gian bận của từng người, thanh lẻn và thanh ngượng. Từ bữa 2, thỉnh thoảng bà thả một bao lì xì lăn về phía bạn, chạm vào thì thanh ngượng −30.
- **Em họ** (bữa 2 và 3) chạy vòng quanh mâm, chặn đường câu hỏi. Câu hỏi trúng em thì dội ra như chạm thành mâm (tính một lần nảy), em cười khanh khách và chạy nhanh hơn.

### 6.6 Họ hàng

| Người | Tính cách | Hay hỏi | Nhột | Khi nhột thì quay sang |
|---|---|---|---|---|
| Bác Hai | Trưởng họ, nghiêm nhưng hiền, mê cờ tướng | Tiền | Cờ tướng (vừa thua chú Tư) | Chú Tư: "Ván hôm qua chú ăn gian!" |
| Chú Tư | Vui tính, mê xe, hay khoe | Xe | Xe (được hỏi là khoe ngay) | Bác Hai: "Xe em mới thay pô đó anh!" |
| Cô Ba | Thương con, nấu ăn giỏi | Người yêu | Học hành (con cô vừa đậu) | Thím Năm, khoe điểm thi của con |
| Thím Năm | Đảm đang, hay so sánh | Học hành | Nấu ăn (giành công nồi canh) | Cô Ba: "Canh này em nấu mà!" |
| Dượng Sáu | Ít nói, mê cây kiểng, hay ngủ gật | Cờ tướng | Tiền (vừa trúng số nhỏ, giấu cả nhà) | Chú Tư, hỏi mượn tiền sửa xe |
| Chị Út | Vừa đi làm, cũng sợ bị hỏi như bạn | Nấu ăn | Người yêu | Cô Ba: "Còn cô thì sao, hồi đó…" |

Mỗi chủ đề có đúng một người hay hỏi, nên chỗ nhột nào cũng trúng được bằng câu hỏi. Bảng này tạo ra hai vòng chuỗi: Bác Hai với Chú Tư, Cô Ba với Thím Năm. Dượng Sáu và Chị Út là lối vào: trúng họ thì chuỗi chạy vào một trong hai vòng. Một cú dội làm bận tối đa 3 người; muốn từ 5 người trở lên cùng bận ở bữa 3 thì phải dội trúng cả hai vòng trong vài giây.

Lần đầu gặp, chỗ nhột bị ẩn. Trúng một lần thì biểu tượng hiện mờ trên ghế người đó.

## 7. Tiến trình và độ khó

| Bữa | Người ngồi | Điều mới | Bố cục | Thời gian |
|---|---|---|---|---|
| Mùng 1 · Nhà nội | Bác Hai, Chú Tư, bà nội | Khay dội, chỗ nhột, chuỗi 2 người, thanh lẻn | 1 mâm tròn, cửa ngay sau lưng | 1,5–2 phút |
| Mùng 2 · Nhà ngoại | Cô Ba, Thím Năm, Dượng Sáu, Chị Út, bà nội, em họ | Chuỗi 3 người, đập mạnh để xuyên qua người, em họ chặn đường, lì xì | 1 mâm dài, cửa cuối phòng | 2–3 phút |
| Mùng 3 · Tiệc cả họ | Cả 6 người, bà nội, em họ | Hai mâm: dội từ mâm này sang mâm kia; chuỗi từ 5 người | 2 mâm cạnh nhau, cửa xa nhất, đường lẻn đi ngang mâm kia | 3 phút |

| Bữa | 0–30 giây | 30–90 giây | Cuối bữa |
|---|---|---|---|
| Mùng 1 | Chỉ Bác Hai hỏi, chậm | Chú Tư bắt đầu hỏi; câu "Xe" đầu tiên được tung sẵn về góc dễ dội trúng chính chú | Câu hỏi đầu tiên trúng bà nội mở luật bà nội |
| Mùng 2 | Bốn người hỏi lần lượt | Em họ chạy vào, câu hỏi dày dần | Cô Ba và Thím Năm cãi to, nhạc đầy |
| Mùng 3 | Hai mâm hỏi xen kẽ | Câu hỏi bay chéo giữa hai mâm | 15 giây cuối ai cũng hỏi cùng lúc: nguy hiểm nhất, nhưng cũng là cơ hội chuỗi lớn nhất |

Khi câu hỏi bay tới gần, thời gian chậm lại một chút để người mới kịp nhắm. Mỗi bữa có ba mục tiêu sao cho ai muốn chơi lại.

### Kết quả kiểm tra trên bản chơi thử

Chuỗi Chú Tư sang Bác Hai ở bữa 1 chạy đúng: dội câu "Xe" trúng Chú Tư, chú quay sang khoe xe, Bác Hai cãi lại. Cả ba bữa chạy hết không lỗi.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Nhìn thẳng từ trên xuống, mâm cơm tròn, nhân vật đầu to kiểu tranh Tết, màu đỏ vàng ấm.
- Bày biện: bánh chưng, mai vàng, chén đũa, pháo giấy.
- Mỗi họ hàng có 4 trạng thái: thường (ăn, gắp), sắp hỏi (giơ đũa, nhìn bạn), bận (quay sang người khác, chỉ trỏ, đỏ mặt), bị hỏi lại (nhíu mày, quay về phía bạn).
- Biểu tượng chủ đề phải hiểu được không cần chữ, để cả giám khảo nước ngoài cũng chơi được.

### 8.2 Ý đồ của từng bữa

| Bữa | Không khí | Ý đồ |
|---|---|---|
| Nhà nội | Gọn, ấm, ít người | Bữa cơm thân quen, chỗ học luật an toàn |
| Nhà ngoại | Đông hơn, ồn hơn | Bắt đầu thấy mình bị vây |
| Tiệc cả họ | Hai mâm, cửa ở xa | Cảm giác "cả họ" thật sự; lối ra phải đi ngang mâm bên kia |

### 8.3 Âm thanh

| Lớp | Nội dung |
|---|---|
| Nhạc nền | Nhạc xuân viết mới, nhiều lớp: mỗi người đang bận thêm một lớp nhạc cụ, chuỗi càng dài nhạc càng đầy |
| Câu hỏi | Giọng ầm ừ có ngữ điệu hỏi |
| Khay | Tiếng "cốp"; đập mạnh có vệt sáng |
| Mâm cơm | Chén đũa, pháo xa, tiếng lao xao tăng theo số người bận |

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Đầu bữa 1 | Chỉ Bác Hai hỏi, chậm, kèm dòng chữ "Xoay khay để dội" |
| Câu "Xe" đầu tiên của Chú Tư | Được tung về góc dễ dội trúng chính chú, để người chơi gần như chắc chắn thấy chuỗi đầu tiên |
| Lần đầu trúng chỗ nhột của ai | Biểu tượng chủ đề hiện mờ trên ghế người đó |
| Lần đầu câu hỏi trúng bà nội | Bà gắp đồ ăn cho cả mâm, mở luật bà nội |
| Mọi lúc | Một đoạn đường nảy kế tiếp hiện mờ trước khay |

## 10. Điều khiển và giao diện

| Thao tác | Chuột | Bàn phím |
|---|---|---|
| Xoay khay | Rê chuột | – |
| Đập mạnh | Bấm chuột trái ngay trước lúc câu hỏi chạm khay | – |
| Tạm dừng | – | P |

Trên màn hình: thanh ngượng và thanh lẻn, biểu tượng chỗ nhột đã khám phá trên ghế từng người, chữ "Rôm rả!" khi chuỗi đủ dài. Số sao của từng bữa được lưu lại giữa các lần chơi.

## 11. Phạm vi

| | Bản chơi thử | Bản jam đầy đủ |
|---|---|---|
| Bữa cơm | 3 | 3 |
| Nhân vật | 6 họ hàng, bà nội, em họ | Như bản chơi thử |
| Ảnh kết | Một tấm sau mỗi bữa | Thêm chú thích theo chuỗi dài nhất, ví dụ "Bác Hai và Chú Tư cãi về ván cờ suốt 3 phút" |
| Ngôn ngữ | Tiếng Việt | Thêm phụ đề tiếng Anh |
| Không làm | Chọn câu trả lời, nhiều người chơi, tùy chỉnh nhân vật | Như bản chơi thử |
| Nền tảng | Trình duyệt máy tính | PC, làm bằng Unity, kèm bản web |

### Cái kết

Hết bữa 3, bạn ra tới cổng thì bà nội gọi: "Cháu đi đâu đó, vô ăn cơm!". Cả nhà quay ra cười, chừa sẵn chỗ cho bạn. Ảnh cuối là cả nhà, lần này có bạn ở giữa. Cả game người chơi tìm cách trốn, và cái kết nói điều ngược lại: họ hỏi vì nhớ và quan tâm, không phải để làm khó.

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Khay mứt | Thứ người chơi cầm để dội câu hỏi |
| Đập mạnh | Bấm đúng lúc câu hỏi chạm khay: bay nhanh hơn, xuyên qua một người |
| Chỗ nhột | Chủ đề làm một họ hàng đỏ mặt và quay sang cãi người khác |
| Câu đáp | Quả bi đỏ một người đang bận bắn sang người họ hay cãi |
| Bận | Trạng thái đang cãi nhau, không hỏi bạn |
| Chuỗi rôm rả | Số họ hàng đang bận cùng lúc |
| Thanh ngượng | Đầy thì thua bữa |
| Thanh lẻn | Đầy thì ra tới cửa, thắng bữa |
