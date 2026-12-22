# In Side Darknest
### Game Design Document · Tuấn (TuanNor) · 12/2026

![Phòng của Rosalind trong giấc mơ](img/cover.png)

> **Tài liệu này có lời giải.** Mục 6 và 7 nói rõ hung thủ và thủ đoạn của cả ba vụ án. Nếu muốn tự phá án, hãy chơi trước rồi quay lại đọc.

---

## 1. Tổng quan

| | |
|---|---|
| **Ý tưởng cốt lõi** | Thám tử ngủ để dựng lại hiện trường từ lời khai. Câu nào nói dối thì chỗ đó trong giấc mơ bị sai |
| **Thể loại** | Trinh thám suy luận, 2D pixel nhìn chéo từ trên xuống |
| **Bối cảnh** | Lethford, một thành phố hư cấu thời Victoria. Người chơi là chủ một tiệm cầm đồ |
| **Nền tảng** | PC và trình duyệt web, bàn phím và chuột |
| **Ngôn ngữ** | Tiếng Việt và tiếng Anh, đổi bất cứ lúc nào |
| **Nội dung** | 3 vụ án độc lập, 6 giấc mơ, 27 chỗ sai, 12 địa điểm, 15 nhân vật |
| **Công cụ** | Unity 6 (URP 2D), Blender, REAPER |

**Vì sao làm game này.** Phần lớn game trinh thám bắt mâu thuẫn bằng chữ: đọc lời khai, chọn câu sai. In Side Darknest biến mâu thuẫn thành *nơi chốn*. Người chơi không đọc thấy lời dối, họ bước vào nó: chiếc đồng hồ cứ giật lùi, khung cửa sổ biến thành mảng tối, hai cây gậy đứng chồng lên nhau ở cùng một chỗ.

**Người chơi nhắm tới.** Người thích *Ace Attorney*, *The Case of the Golden Idol*, *The Darkside Detective*: thích tự mình suy ra, chơi từng vụ gọn trong một buổi.

---

## 2. Bốn nguyên tắc thiết kế

| Nguyên tắc | Dùng để quyết định thế nào |
|---|---|
| **Lời dối hiện hình** | Giữa một chỗ sai trong không gian và một dòng chữ mâu thuẫn, luôn chọn chỗ sai trong không gian |
| **Công bằng** | Mọi đáp án phải suy ra được từ thứ người chơi đã thấy. Chỗ sai không phát sáng, không có viền riêng |
| **Ngày và đêm cần nhau** | Thứ gì có ban ngày cũng phải có ích cho ban đêm, và ngược lại |
| **Kỳ bí nhưng dịu** | Ban ngày ấm và có chút hài. Ban đêm rợn bằng sự im lặng, không hù dọa |

---

## 3. Vòng chơi

![Sảnh nhà Stillmere ban ngày](img/day.png)

| Nhịp | Người chơi làm gì | Kết quả |
|---|---|---|
| **Ban ngày** | Đi các địa điểm, soi đồ vật, hỏi chuyện nhân chứng | Lời khai được ghi vào sổ, chia thành từng vế |
| **Buổi tối** | Về tiệm, thắp nến đi ngủ | Chỉ ngủ được khi đã nghe đủ lời khai cần cho giấc mơ |
| **Ban đêm** | Vào hiện trường, tìm chỗ sai, nối nó với vế khai đã sinh ra nó | Nối đúng: giấc mơ lặng lại, nhận một manh mối |
| **Sáng kết luận** | Trả lời 4 câu hỏi, mỗi câu kèm một manh mối làm chứng | Đúng cả 4 thì vạch mặt hung thủ |
| **Cuối vụ** | Chọn cách nói sự thật với người ở lại | Dư âm xuất hiện trên tờ báo ở vụ sau |

Mỗi vụ gồm hai ngày, hai đêm và một buổi sáng kết luận.

**Vì sao phải nghe đủ mới được ngủ.** Giấc mơ dựng từ lời khai. Nếu cho ngủ sớm, người chơi sẽ gặp một chỗ sai mà chưa hề nghe câu nói dối tương ứng, và chỉ còn cách đoán bừa. Khi còn thiếu, trợ lý Inky nhắc tên người cần hỏi thay vì hiện một thông báo khóa.

---

## 4. Hệ thống

### 4.1 Lời khai nhiều vế

Mỗi lời khai có một hoặc hai vế, và mỗi vế có thể thật hoặc dối riêng.

> *"Tôi rời nhà lúc chín giờ* (thật)*, lúc ấy ông chủ vẫn ngồi làm, đèn bàn còn sáng* (dối)*."*

Người nói dối giỏi luôn trộn sự thật vào. Tách vế buộc người chơi hỏi "câu này sai ở chỗ nào?" thay vì "người này có đáng tin không?".

### 4.2 Sáu kiểu sai trong giấc mơ

| Kiểu | Cách nó hiện ra | Ví dụ | Xuất hiện từ |
|---|---|---|---|
| **Thời gian** | Một vật cứ quay về một khoảnh khắc | Kim đồng hồ giật lùi về 8 giờ 45 | Vụ 1 |
| **Trạng thái** | Vật không ở trạng thái người ta kể | Đèn "còn sáng" nhưng bấc đã nguội | Vụ 1 |
| **Hiện diện** | Có thứ người ta bảo là không có | Dấu giày bùn ở cửa sau | Vụ 1 |
| **Âm thanh** | Tiếng không khớp với vật phát ra nó | Hộp nhạc gãy răng mà vẫn kêu trọn bài | Vụ 1 |
| **Khoảng trống** | Thứ bị giấu chỉ còn mảng tối đúng hình của nó | Khung cửa sổ mà nhân chứng né không nhắc | Vụ 2 |
| **Chồng hình** | Hai lời kể về một vật nằm chồng lên nhau | Hai lá thư, cùng một nét chữ | Vụ 3 |

Vụ 1 dạy bốn kiểu nền ngay trong đêm đầu. Từ đó, mỗi vụ thêm **đúng một kiểu mới**, và kiểu mới luôn nói lên chủ đề của vụ: vụ về sự im lặng thêm Khoảng trống, vụ về lời nói dối của nhiều người thêm Chồng hình.

### 4.3 Nối chỗ sai với lời khai

![Giấc mơ thứ hai của vụ 2](img/dream.png)

- Mỗi chỗ sai thuộc về đúng một vế dối. Không có hai đáp án cùng đúng.
- Nối sai thì giấc mơ rung lên và câu đã thử được đánh dấu. Không mất mạng, không phải chơi lại.
- Trong phòng luôn có ít nhất bấy nhiêu **đồ vật bình thường** như chỗ sai, để soi hết mọi thứ không thay được việc quan sát.
- Mỗi đêm có ít nhất một lời khai **hoàn toàn thật**. Người nói thật cũng có thể trông đáng ngờ.

**Dấu hiệu soi được.** Mọi vật soi được, dù sai hay không, đều có bốn ngôi sao nhỏ lấp lánh khi người chơi tới gần. Dấu hiệu chỉ nói "chỗ này xem được", không bao giờ nói "chỗ này sai". Màu đỏ chỉ hiện *sau khi* người chơi đã soi trúng.

### 4.4 Bảng kết luận

Bốn câu hỏi: **ai, làm gì, bằng cách nào, vì sao.** Mỗi câu cần cả câu trả lời lẫn manh mối chứng minh. Khi hai manh mối cùng chứng minh được một điều thì cả hai đều được chấp nhận.

Nếu sai, Inky chỉ cho biết sai một chỗ hay nhiều chỗ, không nói chỗ nào. Người chơi có đủ thông tin để tự sửa mà không thể dò từng ô.

### 4.5 Sổ của Inky

| Trang | Nội dung |
|---|---|
| Lời khai | Từng vế, kèm dấu "đã vạch" hoặc "đã khai lại" |
| Manh mối | Những gì giấc mơ và nhân chứng đã cho |
| Ghi chú | Thói quen của nhân chứng mà Inky để ý thấy |
| Lịch sử sửa | Những dòng đã bị gạch. Đây là nơi câu chuyện về chính Inky lộ dần |

---

## 5. Nhân vật và thế giới

![Các nhân vật](img/cast.png)

**Lucian Veil**, chủ tiệm cầm đồ kiêm thám tử. Anh vào được giấc mơ của mọi hiện trường, trừ giấc mơ của chính mình.

**Inky** (Ada Blott), trợ lý ghi chép. Nhanh miệng, chu đáo, chép lại mọi điều Veil thấy. Gần như mọi điều.

**Thanh tra Plumb** chỉ tin thứ đo được. **Ned Wick**, người thắp đèn đường, có mặt ở nhiều vụ và luôn nhớ giờ rất chắc.

### Quy tắc đặt tên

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

### Câu hỏi xuyên suốt

*Giấu một sự thật để bảo vệ người mình thương có phải là nói dối không?* Mỗi vụ soi câu hỏi này từ một lý do giấu khác nhau.

---

## 6. Ba vụ án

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

---

## 7. Một vụ án nhìn từ bên trong: vụ 2

Phần này cho thấy một lời dối đi từ câu nói tới đáp án như thế nào.

![Phòng Rosalind ban ngày và trong mơ](img/compare.png)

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

**Ngôi nhà cũng kể chuyện.** Ở Stillmere, chuông bọc vải, bản lề quấn giẻ, then cửa nằm phía ngoài, nội quy người làm chỉ có một điều: "Không nói khi chưa được hỏi." Người chơi hiểu ngôi nhà dạy người ta im lặng trước khi có ai nói ra điều đó. Khi vụ án khép lại, tiếng then sắt rơi xuống sàn là âm thanh lớn đầu tiên trong nhà.

---

## 8. Thiết kế màn

- **Mỗi địa điểm là một căn nhà thật**, chia phòng theo công năng. Khung hình dừng lại ở từng phòng.
- **Ban ngày đi khắp nhà, ban đêm chỉ còn một phòng.** Người chơi đã quen căn phòng dưới ánh sáng thì mới nhận ra nó sai trong bóng tối.
- **Phòng quan trọng mở muộn.** Hầm nhà Stillmere và nhà thuyền khóa ở ngày đầu. Ổ khóa mới tra dầu hoặc còn ướt đã là một câu hỏi.
- **Mỗi nơi có một ý ngầm.** Làng Fallow chăm chút mọi thứ cho một người không bao giờ về: chăn thay mỗi sáng, ủng đánh xi, dây chuông mới.

![Bờ sông ở đập Fallow](img/weir.png)

---

## 9. Hình ảnh và âm thanh

| | Ban ngày | Trong mơ |
|---|---|---|
| **Màu** | Nâu gỗ, vàng giấy cũ, ánh đèn khí | Xanh lạnh và tím, một quầng nến duy nhất |
| **Màu đỏ** | Không dùng | Chỉ hiện khi đã soi trúng một chỗ sai |
| **Sổ** | Mực xanh, chữ Inky ngay ngắn | Nét bút chì của Veil |
| **Nhạc** | Thính phòng Victoria: dây, piano | Nền trầm, mô-típ hộp nhạc chạy xuyên suốt |

**Nhân vật** theo tỉ lệ người thật, riêng đầu lớn hơn một chút để thấy rõ mắt và miệng ở cỡ 32 × 48 pixel. Mỗi người có một hình bóng riêng: mũ, gậy, túi, dáng đứng.

**Tiếng động là manh mối.** Tiếng hắng giọng, tiếng chân, tiếng ống khí huýt phát ra từ đúng vị trí trong phòng và to dần khi tới gần.

---

## 10. Điều khiển và giao diện

| Phím | Tác dụng |
|---|---|
| W A S D hoặc mũi tên | Đi lại, giữ Shift để đi nhanh |
| E hoặc chuột trái | Soi, nói chuyện, mở cửa |
| Space | Đọc tiếp |
| Tab | Mở sổ |
| F2 | Đổi ngôn ngữ |

![Giao diện hội thoại](img/ui.png)

---

## 11. Tính đúng đắn của vụ án

Game suy luận hỏng ngay khi có một đáp án không suy ra được. Dữ liệu của mỗi vụ được kiểm bằng hai lớp tự động:

| Lớp | Kiểm điều gì |
|---|---|
| **Kiểm dữ liệu** | Mỗi vế dối có ít nhất một chỗ sai; không vế thật nào sinh chỗ sai; đủ đồ vật bình thường; mọi manh mối của đáp án đều lấy được trước khi kết luận; mọi vật đều đi tới được |
| **Chạy thử toàn bộ** | Một chương trình tự chơi cả ba vụ trong Unity, từ cảnh mở đầu tới thẻ kết: 295 lượt soi và hỏi chuyện, nối đủ 27 chỗ sai |

Hai lớp này bảo đảm vụ án *giải được*. Vụ án có *hay* hay không vẫn do người chơi trả lời.

---

## 12. Thực hiện

**Tuấn (TuanNor):** ý tưởng, thiết kế game, định hướng cốt truyện và mỹ thuật.
Lập trình, hình ảnh, lời thoại và nhạc làm cùng công cụ AI dưới sự chỉ đạo của tác giả. Phông chữ Lora theo giấy phép SIL Open Font License.
