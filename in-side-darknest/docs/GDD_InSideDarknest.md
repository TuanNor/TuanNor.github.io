# In Side Darknest

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/in-side-darknest](https://tuannor.github.io/in-side-darknest/)

![Phòng của Rosalind trong giấc mơ.](img/cover.png)

## 1. Tóm tắt

- **Là gì:** game trinh thám suy luận 2D pixel. Thám tử ngủ để dựng lại hiện trường từ lời khai; câu nào nói dối thì chỗ đó trong giấc mơ bị sai.
- **Người chơi làm gì:** ban ngày đi hỏi chuyện nhân chứng và soi đồ vật, ban đêm bước vào giấc mơ tìm chỗ sai và nối nó với vế khai đã sinh ra nó, sáng ra trả lời bốn câu hỏi để vạch mặt hung thủ.
- **Bài toán chính:** người nói dối giỏi luôn trộn sự thật vào. Người chơi phải hỏi "câu này sai ở chỗ nào?" chứ không phải "người này có đáng tin không?".
- **Bản chơi thử:** 3 vụ án độc lập, 6 giấc mơ, 27 chỗ sai, 12 địa điểm, 15 nhân vật; tiếng Việt và tiếng Anh. Tài liệu có lời giải: mục 6.7 và mục 7 nói rõ hung thủ và thủ đoạn của cả ba vụ.
- **Nền tảng hướng tới:** PC và trình duyệt web, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Trinh thám suy luận |
| Góc nhìn | 2D pixel nhìn chéo từ trên xuống; nhân vật 32 × 48 pixel |
| Nền tảng | PC và trình duyệt web, bàn phím và chuột |
| Người chơi mục tiêu | Người thích *Ace Attorney*, *The Case of the Golden Idol*, *The Darkside Detective*: thích tự mình suy ra, chơi từng vụ gọn trong một buổi |
| Thời lượng một vụ | Hai ngày, hai đêm và một buổi sáng kết luận |
| Game tham chiếu | *The Darkside Detective* (vụ án độc lập, bạn đồng hành hài hước), *The Case of the Golden Idol* (tự điền kết luận), *Ace Attorney* (vạch mâu thuẫn trong lời khai) |

**Nguồn cảm hứng.** Phần lớn game trinh thám bắt mâu thuẫn bằng chữ: đọc lời khai, chọn câu sai. In Side Darknest biến mâu thuẫn thành nơi chốn. Người chơi không đọc thấy lời dối, họ bước vào nó: chiếc đồng hồ cứ giật lùi, khung cửa sổ biến thành mảng tối, hai cây gậy đứng chồng lên nhau ở cùng một chỗ. Bối cảnh là Lethford, một thành phố hư cấu thời Victoria; người chơi là chủ một tiệm cầm đồ.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **thám tử nhìn thấy được lời nói dối**. Không ai biết bạn đã đi qua hiện trường trong giấc mơ; sáng ra bạn chỉ cần đặt đúng manh mối lên bàn.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Lời dối hiện hình** | Mâu thuẫn là một chỗ sai trong không gian | Giữa một chỗ sai trong không gian và một dòng chữ mâu thuẫn, luôn chọn chỗ sai trong không gian |
| **Công bằng** | Mọi đáp án suy ra được từ thứ người chơi đã thấy | Chỗ sai không phát sáng, không có viền riêng |
| **Ngày và đêm cần nhau** | Thứ gì có ban ngày cũng phải có ích cho ban đêm, và ngược lại | Một chi tiết chỉ dùng ở một nửa thì bỏ hoặc nối sang nửa kia |
| **Kỳ bí nhưng dịu** | Ban ngày ấm và có chút hài; ban đêm rợn bằng sự im lặng | Tính năng hù doạ bất ngờ thì bỏ |

**Game không có:** chiến đấu, mất mạng, chơi lại vì nối sai, chỗ sai phát sáng, lựa chọn rẽ nhánh cốt truyện.

## 4. Vòng chơi chính

```
 Ban ngày: hỏi chuyện, soi đồ ──► Tối: thắp nến đi ngủ ──► Đêm: tìm chỗ sai, nối với vế khai ──► Sáng: trả lời 4 câu hỏi
          ▲                                                                                                │
          └──────────────────────── ngày thứ hai, rồi vụ sau; lựa chọn cuối vụ hiện lên báo ◄───────────────┘
```

![Sảnh nhà Stillmere ban ngày.](img/day.png)

| Nhịp | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Ban ngày | Đi các địa điểm, soi đồ vật, hỏi chuyện nhân chứng; lời khai được ghi vào sổ theo từng vế | Tò mò |
| Buổi tối | Về tiệm, thắp nến đi ngủ | Hồi hộp |
| Ban đêm | Vào hiện trường, tìm chỗ sai, nối nó với vế khai đã sinh ra nó; nối đúng thì giấc mơ lặng lại và cho một manh mối | Rợn, tập trung |
| Sáng kết luận | Trả lời 4 câu hỏi, mỗi câu kèm một manh mối làm chứng | Căng thẳng |
| Cuối vụ | Chọn cách nói sự thật với người ở lại | Day dứt |

Chỉ ngủ được khi đã nghe đủ lời khai cần cho giấc mơ. Giấc mơ dựng từ lời khai; cho ngủ sớm thì người chơi sẽ gặp một chỗ sai mà chưa hề nghe câu nói dối tương ứng, và chỉ còn cách đoán bừa.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Giấc mơ dựng từ lời khai | Lời dối hiện hình | Mâu thuẫn thành một nơi để bước vào |
| Lời khai nhiều vế | Công bằng | Người chơi tìm đúng chỗ sai, không đoán người |
| Sáu kiểu sai | Lời dối hiện hình | Mỗi kiểu là một cách lời dối hiện ra trong không gian |
| Đồ vật bình thường đặt lẫn | Công bằng | Soi hết mọi thứ không thay được việc quan sát |
| Bảng kết luận bốn câu | Công bằng | Đáp án phải có manh mối làm chứng |
| Phải nghe đủ mới được ngủ | Ngày và đêm cần nhau | Ban ngày chuẩn bị cho ban đêm |
| Sổ của Inky | Kỳ bí nhưng dịu | Chỗ ấm áp, hài hước, và nơi câu chuyện về Inky lộ dần |
| Lựa chọn cuối vụ | Kỳ bí nhưng dịu | Dư âm nhỏ, không có đáp án đúng |

## 6. Hệ thống

### 6.1 Lời khai nhiều vế

Mỗi lời khai có một hoặc hai vế, và mỗi vế có thể thật hoặc dối riêng.

> "Tôi rời nhà lúc chín giờ (thật), lúc ấy ông chủ vẫn ngồi làm, đèn bàn còn sáng (dối)."

### 6.2 Sáu kiểu sai trong giấc mơ

| Kiểu | Cách nó hiện ra | Ví dụ | Xuất hiện từ |
|---|---|---|---|
| **Thời gian** | Một vật cứ quay về một khoảnh khắc | Kim đồng hồ giật lùi về 8 giờ 45 | Vụ 1 |
| **Trạng thái** | Vật không ở trạng thái người ta kể | Đèn "còn sáng" nhưng bấc đã nguội | Vụ 1 |
| **Hiện diện** | Có thứ người ta bảo là không có | Dấu giày bùn ở cửa sau | Vụ 1 |
| **Âm thanh** | Tiếng không khớp với vật phát ra nó | Hộp nhạc gãy răng mà vẫn kêu trọn bài | Vụ 1 |
| **Khoảng trống** | Thứ bị giấu chỉ còn mảng tối đúng hình của nó | Khung cửa sổ mà nhân chứng né không nhắc | Vụ 2 |
| **Chồng hình** | Hai lời kể về một vật nằm chồng lên nhau | Hai lá thư, cùng một nét chữ | Vụ 3 |

### 6.3 Nối chỗ sai với lời khai

![Giấc mơ thứ hai của vụ 2.](img/dream.png)

- Mỗi chỗ sai thuộc về đúng một vế dối. Không có hai đáp án cùng đúng.
- Nối sai thì giấc mơ rung lên và câu đã thử được đánh dấu. Không mất mạng, không phải chơi lại.
- Trong phòng luôn có ít nhất bấy nhiêu đồ vật bình thường như chỗ sai.
- Mỗi đêm có ít nhất một lời khai hoàn toàn thật. Người nói thật cũng có thể trông đáng ngờ.

**Dấu hiệu soi được.** Mọi vật soi được, dù sai hay không, đều có bốn ngôi sao nhỏ lấp lánh khi người chơi tới gần. Dấu hiệu chỉ nói "chỗ này xem được", không bao giờ nói "chỗ này sai". Màu đỏ chỉ hiện sau khi người chơi đã soi trúng.

### 6.4 Bảng kết luận

Bốn câu hỏi: **ai, làm gì, bằng cách nào, vì sao.** Mỗi câu cần cả câu trả lời lẫn manh mối chứng minh. Khi hai manh mối cùng chứng minh được một điều thì cả hai đều được chấp nhận.

Nếu sai, Inky chỉ cho biết sai một chỗ hay nhiều chỗ, không nói chỗ nào. Người chơi có đủ thông tin để tự sửa mà không thể dò từng ô.

### 6.5 Sổ của Inky

| Trang | Nội dung |
|---|---|
| Lời khai | Từng vế, kèm dấu "đã vạch" hoặc "đã khai lại" |
| Manh mối | Những gì giấc mơ và nhân chứng đã cho |
| Ghi chú | Thói quen của nhân chứng mà Inky để ý thấy |
| Lịch sử sửa | Những dòng đã bị gạch. Đây là nơi câu chuyện về chính Inky lộ dần |

### 6.6 Nhân vật và thế giới

![Các nhân vật.](img/cast.png)

- **Lucian Veil**, chủ tiệm cầm đồ kiêm thám tử. Anh vào được giấc mơ của mọi hiện trường, trừ giấc mơ của chính mình.
- **Inky** (Ada Blott), trợ lý ghi chép. Nhanh miệng, chu đáo, chép lại mọi điều Veil thấy. Gần như mọi điều.
- **Thanh tra Plumb** chỉ tin thứ đo được. **Ned Wick**, người thắp đèn đường, có mặt ở nhiều vụ và luôn nhớ giờ rất chắc.

Mỗi cái tên phải nghe như tên người thật, và chỉ lộ nghĩa sau khi phá xong vụ án. Không tên nào thay được bằng chứng.

| Tên | Nghĩa ẩn |
|---|---|
| Lucian **Veil** | Tấm màn che |
| Ada **Blott** | Vết mực, và "blot out" là xóa đi |
| **Lira** Hartwell | Đảo chữ thành "liar"; Hartwell gần với "heart" |
| Nell **Whist** | Tiếng cổ của "suỵt" |
| Jasper **Coyle** | Gần âm với "coil", cuộn mình như rắn |
| **Cecil** Fenn | Từ gốc Latin nghĩa là "mù" |
| Amos **Pitt** | Thiếu một chữ y là thành "pity", thương hại |

**Câu hỏi xuyên suốt:** giấu một sự thật để bảo vệ người mình thương có phải là nói dối không? Mỗi vụ soi câu hỏi này từ một lý do giấu khác nhau.

### 6.7 Ba vụ án

| | Vụ 1: Hộp nhạc lúc mười giờ | Vụ 2: Tiếng huýt trong tường | Vụ 3: Lá thư từ Valparaíso |
|---|---|---|---|
| **Lý do giấu** | Vì thương | Vì sợ | Vì thương hại |
| **Câu hỏi** | Thương ai có cho ta quyền làm sai thay họ? | Im lặng vì sợ có khác gì đồng lõa? | Giấu để người khác khỏi đau là tử tế hay coi thường? |
| **Bí ẩn** | Người chết từ trước chín giờ, vì sao mười giờ còn tiếng nhạc? | Cô gái chết trong phòng cài then, không một vết thương | Ai làm chết người của hãng tàu ở một ngôi làng toàn người tử tế? |
| **Sự thật** | Quản gia Lira xô ngã ông chủ để che cho con trai, rồi hẹn giờ một hộp nhạc khác | Quản gia Coyle khóa rồi mở lại van khí dưới hầm để giấu việc tiêu hết quỹ | Bác sĩ Pitt giằng chiếc cặp đựng giấy báo tử, làm ông Toller ngã |
| **Cú lật** | Cậu học việc bị nghi chính là con trai hung thủ | Cô hầu gái đã thấy kẻ ấy làm thử từ tuần trước mà không dám nói | Người cha mù đã biết con mình chết ngay từ đầu |
| **Lựa chọn cuối** | Nói gì với người con? | Trả lời cô hầu gái thế nào? | Có nói rằng ông ấy đã biết? |

Vụ 2 và vụ 3 lấy cảm hứng từ hai truyện Sherlock Holmes của Conan Doyle, *The Speckled Band* và *The Boscombe Valley Mystery*. Hung thủ, động cơ hoặc thủ đoạn đều được đổi, nên người đã đọc truyện gốc vẫn phải tự phá án.

Lựa chọn cuối vụ không có đáp án đúng và không rẽ nhánh cốt truyện. Hậu quả hiện ra nhỏ và gián tiếp: một mẩu báo ở vụ sau mà người chơi có thể bỏ qua.

## 7. Tiến trình và độ khó

Vụ 1 dạy bốn kiểu sai nền ngay trong đêm đầu. Từ đó, mỗi vụ thêm đúng một kiểu mới, và kiểu mới luôn nói lên chủ đề của vụ: vụ về sự im lặng thêm Khoảng trống, vụ về lời nói dối của nhiều người thêm Chồng hình.

### Một vụ án nhìn từ bên trong: vụ 2

![Phòng Rosalind ban ngày và trong mơ.](img/compare.png)

| Lời khai (vế dối) | Chỗ sai trong mơ | Kiểu | Người chơi suy ra |
|---|---|---|---|
| Coyle: "đèn khí trong nhà cháy đều suốt đêm" | Đèn tắt nhưng núm vặn vẫn mở | Trạng thái | Khí vẫn ra mà không cháy |
| Nell: "Em không đụng vào thứ gì trong phòng" | Cửa sổ chỉ còn một mảng tối | Khoảng trống | Có người đã mở cửa sổ rồi giấu đi |
| Nell: "trong phòng chẳng có mùi gì lạ" | Con hoàng yến nằm dưới đáy lồng | Hiện diện | Thứ giết người nằm trong không khí |
| Bác sĩ Thorne: "đêm đó tôi ngủ một mạch" | Tiếng chân dừng lâu trước cửa | Âm thanh | Ông ở ngoài hành lang, nhưng không vào |

Đêm thứ hai chuyển xuống hầm, nơi đặt van khí. Bốn chi tiết đã được cài từ ban ngày để đáp án công bằng:

| Chi tiết | Lần gặp đầu | Lần dùng lại |
|---|---|---|
| Coyle hắng giọng hai tiếng | Lời chào ở sảnh, Inky ghi lại | Tiếng hắng giọng trước tiếng huýt |
| Sáp niêm xanh chỉ Coyle dùng | Bàn làm việc của ông | Dính trên chiếc chìa hầm thứ hai |
| Đèn chớp trước, tiếng huýt sau | Imogen kể chuyện tuần trước | Ned giải thích vì sao ống khí huýt |
| Rosalind sợ bóng tối | Imogen nhắc tới ngọn đèn đêm | Lý do phòng cô có lửa để tắt |

### Thiết kế màn

- **Mỗi địa điểm là một căn nhà thật**, chia phòng theo công năng. Khung hình dừng lại ở từng phòng.
- **Ban ngày đi khắp nhà, ban đêm chỉ còn một phòng.** Người chơi đã quen căn phòng dưới ánh sáng thì mới nhận ra nó sai trong bóng tối.
- **Phòng quan trọng mở muộn.** Hầm nhà Stillmere và nhà thuyền khóa ở ngày đầu. Ổ khóa mới tra dầu hoặc còn ướt đã là một câu hỏi.
- **Ngôi nhà cũng kể chuyện.** Ở Stillmere, chuông bọc vải, bản lề quấn giẻ, then cửa nằm phía ngoài, nội quy người làm chỉ có một điều: "Không nói khi chưa được hỏi." Người chơi hiểu ngôi nhà dạy người ta im lặng trước khi có ai nói ra điều đó. Khi vụ án khép lại, tiếng then sắt rơi xuống sàn là âm thanh lớn đầu tiên trong nhà.
- **Mỗi nơi có một ý ngầm.** Làng Fallow chăm chút mọi thứ cho một người không bao giờ về: chăn thay mỗi sáng, ủng đánh xi, dây chuông mới.

![Bờ sông ở đập Fallow.](img/weir.png)

### Kiểm chứng vụ án

Game suy luận hỏng ngay khi có một đáp án không suy ra được. Dữ liệu mỗi vụ được kiểm bằng hai lớp tự động:

| Lớp | Kiểm điều gì |
|---|---|
| Kiểm dữ liệu | Mỗi vế dối có ít nhất một chỗ sai; không vế thật nào sinh chỗ sai; đủ đồ vật bình thường; mọi manh mối của đáp án đều lấy được trước khi kết luận; mọi vật đều đi tới được |
| Chạy thử toàn bộ | Một chương trình tự chơi cả ba vụ từ cảnh mở đầu tới thẻ kết: 295 lượt soi và hỏi chuyện, nối đủ 27 chỗ sai |

Hai lớp này bảo đảm vụ án giải được. Vụ án có hay hay không vẫn do người chơi trả lời.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

| | Ban ngày | Trong mơ |
|---|---|---|
| Màu | Nâu gỗ, vàng giấy cũ, ánh đèn khí | Xanh lạnh và tím, một quầng nến duy nhất |
| Màu đỏ | Không dùng | Chỉ hiện khi đã soi trúng một chỗ sai |
| Sổ | Mực xanh, chữ Inky ngay ngắn | Nét bút chì của Veil |

Nhân vật theo tỉ lệ người thật, riêng đầu lớn hơn một chút để thấy rõ mắt và miệng ở cỡ 32 × 48 pixel. Mỗi người có một hình bóng riêng: mũ, gậy, túi, dáng đứng.

### 8.2 Âm thanh

- Nhạc ban ngày là thính phòng Victoria (dây, piano); trong mơ là nền trầm, với mô-típ hộp nhạc chạy xuyên suốt.
- Tiếng động là manh mối: tiếng hắng giọng, tiếng chân, tiếng ống khí huýt phát ra từ đúng vị trí trong phòng và to dần khi tới gần.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Đêm đầu vụ 1 | Dạy đủ bốn kiểu sai nền trong một căn phòng |
| Lần đầu tới gần vật soi được | Bốn ngôi sao nhỏ lấp lánh, chỉ nói "chỗ này xem được" |
| Muốn đi ngủ khi chưa đủ lời khai | Inky nhắc tên người cần hỏi thay vì hiện một thông báo khóa |
| Nối sai | Giấc mơ rung lên, câu đã thử được đánh dấu |
| Kết luận sai | Inky cho biết sai một chỗ hay nhiều chỗ, không nói chỗ nào |
| Đầu vụ 2 và vụ 3 | Kiểu sai mới xuất hiện ở đêm đầu của vụ |

## 10. Điều khiển và giao diện

| Thao tác | Bàn phím | Chuột |
|---|---|---|
| Đi lại | W A S D hoặc mũi tên; giữ Shift để đi nhanh | – |
| Soi, nói chuyện, mở cửa | E | Chuột trái |
| Đọc tiếp | Space | – |
| Mở sổ | Tab | – |
| Đổi ngôn ngữ | F2 | – |

![Giao diện hội thoại.](img/ui.png)

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Vụ án | 3, độc lập |
| Giấc mơ | 6 |
| Chỗ sai | 27 |
| Địa điểm | 12 |
| Nhân vật | 15 |
| Ngôn ngữ | Tiếng Việt và tiếng Anh, đổi bất cứ lúc nào |
| Nền tảng | PC (Unity 6) và trình duyệt web |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Vế khai | Một phần của lời khai; mỗi vế thật hoặc dối riêng |
| Chỗ sai | Chỗ trong giấc mơ không khớp với hiện trường thật, sinh ra từ một vế dối |
| Đồ vật bình thường | Vật soi được nhưng không sai, đặt lẫn để người chơi phải quan sát |
| Nối | Gắn một chỗ sai với vế khai đã sinh ra nó |
| Bảng kết luận | Bốn câu hỏi ai, làm gì, bằng cách nào, vì sao, mỗi câu kèm manh mối |
| Sổ của Inky | Sổ ghi lời khai, manh mối, ghi chú và lịch sử sửa |
| Lethford | Thành phố hư cấu thời Victoria nơi game diễn ra |
