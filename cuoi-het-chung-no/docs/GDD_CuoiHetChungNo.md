# Cưới Hết Chúng Nó

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/cuoi-het-chung-no](https://tuannor.github.io/cuoi-het-chung-no/)

![Mối, học trò Ông Tơ, kéo sợi chỉ đỏ xỏ qua cả đoàn quái ế dưới đêm rằm.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game nhập vai hành động, trong đó cây kim và cuộn chỉ đỏ của Ông Tơ là vũ khí. Quái là những kẻ ế; đánh bại chúng nghĩa là gả chúng cho nhau.
- **Người chơi làm gì:** rê một đường qua bầy quái để xỏ chỉ, rồi thả tay. Mọi thứ trên chỉ bị giật về một chỗ, đập vào nhau và thành đôi.
- **Bài toán chính:** xỏ ai trước, ai sau, và thả tay ở đâu? Hai kẻ đứng liền nhau trên chỉ là một cặp, và mỗi kiểu cặp cho một kết quả khác.
- **Bản chơi thử:** 12 màn trong 3 chương, 3 trùm, một màn vô tận, đủ phần lên cấp và sắm đồ.
- **Nền tảng:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Nhập vai hành động (Action RPG) |
| Góc nhìn | 2D, nhìn chéo từ trên xuống |
| Người chơi mục tiêu | Người thích đánh quái đông, muốn thấy đã tay ngay phút đầu; chơi được từng màn ngắn trên điện thoại |
| Thời lượng một màn | Khoảng 2–3 phút |
| Game tham chiếu | *Fruit Ninja* (một đường rê tay đã đủ sướng), *Hades* (đánh xong thì về nhà, và trùm cũng có chuyện riêng) |

**Nguồn cảm hứng.** Ông Tơ, Bà Nguyệt và sợi chỉ đỏ là câu chuyện người Việt nào cũng biết. Người lớn trong nhà vẫn xem tuổi hợp hay khắc trước khi cưới. Game lấy đúng hai điều ấy làm luật đánh nhau: chỉ đỏ là vũ khí, ngũ hành là cách ghép đôi, đám cưới quê là không khí.

### Cảm giác của người chơi (Player Fantasy)

**Bạn là người làm mối giỏi nhất trần đời, và cách làm mối của bạn là kéo cả làng đập vào nhau.** Bạn rê một đường, sợi chỉ căng lên, thả tay, RẦM, dấu Hỷ đóng xuống, phong bì bay tứ tung.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Kéo rồi thả, thế thôi** | Một động tác làm được mọi việc, từ đánh quái thường tới đánh trùm | Tính năng cần thêm một động tác mới mới dùng được thì bỏ |
| **Thứ tự xỏ là chiến thuật** | Cùng một bầy quái, đường rê khác nhau cho kết quả khác nhau | Người chơi không cần nghĩ thêm về đường rê thì tính năng chưa đủ hay |
| **Cái gì cũng cưới được** | Quái, cối đá, đạn địch, cả trùm đều xỏ được | Vật nào đặt trên sân mà không dính tới sợi chỉ thì bỏ |
| **Cười trước, thương sau** | Trò đùa nào cũng có một nỗi buồn thật đằng sau | Câu đùa chế giễu ngoại hình, nghề nghiệp hay giới tính thì bỏ |

**Game không có:** máu me, cái chết, quảng cáo, mua bán bằng tiền thật, hay bảng ngũ hành phải học thuộc mới chơi được.

## 4. Vòng chơi chính

```
 Nhìn bầy quái ──► Rê kim xỏ từng đứa ──► Chọn chỗ thả tay ──► RẦM, thành đôi
      ▲                  │                                          │
      │         thời gian chậm lại, chỉ cạn dần                     │
      └──── né đòn trong lúc chỉ đầy lại ◄── máu, chỉ, phong bì ◄───┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nhìn | Tìm hàng quái đông, tìm vật nặng gần đó | Ngứa tay |
| Rê | Kéo kim qua từng đứa; đoạn chỉ đổi màu theo kiểu cặp | Tính toán, tham thêm một đứa |
| Thả | Chọn đất trống, cối đá, giếng, bụi gai hay người trùm | Nín thở một nhịp |
| RẦM | Xem cả bọn bay về, nổ, thành đôi | Xả |
| Né | Lướt tránh đòn trong lúc chỉ đầy lại | Căng, rồi lại ngứa tay |

![Ba khung đầu: kim đang xỏ, số cạnh mũi kim đếm những thứ đã dính chỉ. Khung cuối: thả tay, cả bọn đập vào nhau.](img/keo-chi.jpg)

### Vòng ngoài trận

Đánh xong một màn, người chơi xé phong bì mừng cưới lấy xu và đồ, về Xóm Ế sắm sửa, học tài lẻ, nghe chuyện hàng xóm, rồi đi màn kế.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Thời gian chậm lại khi đang rê | Kéo rồi thả | Tay chậm vẫn kịp chọn đường, nhất là trên màn hình nhỏ |
| Đoạn chỉ đổi màu ngay khi xỏ | Thứ tự xỏ là chiến thuật | Thấy trước kết quả thì mới gọi là lựa chọn |
| Năm chỗ thả tay | Thứ tự xỏ là chiến thuật | Mỗi cú kéo có hai câu hỏi: xỏ ai, thả đâu |
| Xỏ được đạn của quái | Cái gì cũng cưới được | Đòn của địch thành của mình |
| Sổ Hôn Thú | Cười trước, thương sau | Mỗi cặp mới là một câu chuyện cười, nên người chơi tự thử ghép lạ |
| Phong bì mừng cưới | Kéo rồi thả | Nhận thưởng cũng bằng một đường rê tay |
| Xóm Ế sáng đèn dần | Cười trước, thương sau | Nhìn cái xóm là biết mình đã giúp được bao nhiêu người |

## 6. Hệ thống

### 6.1 Kéo chỉ

- **Rê:** kim bay đúng theo đường tay, xỏ mọi thứ nó chạm theo thứ tự chạm. Trong lúc rê, thời gian chỉ còn chạy ba phần mười.
- **Thả:** mọi thứ trên chỉ bị giật về đúng chỗ thả tay.
- **Chạm nhanh:** không rê mà chỉ chạm một điểm thì kim bay thẳng tới đó.
- **Cuộn chỉ có hạn.** Rê càng dài càng tốn, hết chỉ thì kim dừng. Không rê thì chỉ tự đầy lại.

| Thả tay ở | Kết quả |
|---|---|
| Đất trống | Cả bọn đập vào nhau, đứa đứng gần cũng văng |
| Vật nặng (cối đá, Phỗng Đá, Nồi Đồng) | Cú đập đau gấp rưỡi |
| Bụi tre gai | Cú đập đau gấp đôi |
| Miệng giếng | Quái nhẹ rơi tõm xuống |
| Người trùm | Cả chuỗi thành cái búa nện vào trùm |

> **Sát thương cú đập = Sức đập × (1 + 0,2 × (số thứ trên chỉ − 1)) × hệ số chỗ thả**

Vật ở chỗ thả tay cũng được tính là một thứ trên chỉ, trừ giếng và bụi gai.

### 6.2 Ba kiểu cặp

Mỗi quái và mỗi đồ vật mang một trong năm mệnh: Kim, Mộc, Thủy, Hỏa, Thổ. Hai thứ đứng liền nhau trên chỉ thành một cặp.

| Kiểu cặp | Các cặp | Màu chỉ | Kết quả |
|---|---|---|---|
| **Hợp mệnh** | Mộc–Hỏa, Hỏa–Thổ, Thổ–Kim, Kim–Thủy, Thủy–Mộc | Vàng, có tim | Hồi 5 máu; từ cặp hợp thứ hai trong cùng cú kéo hồi 3 |
| **Khắc mệnh** | Mộc–Thổ, Thổ–Thủy, Thủy–Hỏa, Hỏa–Kim, Kim–Mộc | Đỏ rực, có tia | Nổ lan bằng 125% Sức đập |
| **Cùng mệnh** | Giống nhau | Trắng | Trả lại 16% cuộn chỉ |

Người mới chỉ cần nhớ: **vàng là được lợi, đỏ là nổ**. Không thuộc ngũ hành vẫn chơi được; thuộc rồi thì mỗi đường rê thành một câu có tính toán.

**Ví dụ.** Người chơi cấp 1, Sức đập 20, đứng trước một Ma Da (Thủy, 84 máu), bốn Ma Trơi (Hỏa, 46 máu) và một cối đá (Thổ).

| Cách đánh | Cú đập | Cặp đôi | Kết quả |
|---|---|---|---|
| Xỏ bốn Ma Trơi, thả xuống đất | 20 × 1,6 = 32 | 3 cặp cùng mệnh | Chưa đứa nào gục, được trả 48% chỉ |
| Xỏ Ma Da, bốn Ma Trơi, thả lên cối đá | 20 × 2 × 1,5 = 60 | 1 khắc, 3 cùng, 1 hợp | Cú đập hạ cả bốn Ma Trơi; vụ nổ 25 kết liễu Ma Da; hồi 5 máu, trả 48% chỉ |

Vẫn một động tác, chỉ khác thêm một đứa đầu chuỗi và chỗ thả tay.

### 6.3 Mối, nhân vật người chơi

| Mục | Giá trị |
|---|---|
| Máu | 100 ở cấp 1, thêm 9 mỗi cấp |
| Sức đập | 20 ở cấp 1, thêm 2,4 mỗi cấp |
| Lướt | Kéo dài 0,2 giây, không dính đòn trong 0,3 giây, chờ 0,9 giây |
| Tự né | Khi không bấm đi, Mối tự tránh quái. Bật sẵn trên điện thoại để chơi một tay |
| Trần sát thương | Ngoài trận trùm, ở mức Vừa, không đòn nào lấy quá 26% máu |

Trần sát thương để trận đông vẫn công bằng: dính một đòn là lời nhắc, dính bốn đòn mới là thua.

### 6.4 Cưới Tập Thể

Chiêu lớn, dùng khi thanh nạp đầy 100. Kim tự bay xỏ hết quái trên màn hình rồi giật một phát, mạnh gấp 2,6 lần cú đập thường.

| Việc làm | Nạp thêm |
|---|---|
| Một quái thành đôi | 5 |
| Một cặp hợp mệnh | 7 |
| Một cặp khắc mệnh | 4 |

Cặp hợp nạp nhiều nhất, nên người chơi luôn phải chọn giữa vụ nổ ngay bây giờ và chiêu lớn sắp tới.

### 6.5 Sáu phép

Mang được hai phép một lúc, đổi ở nhà Thầy Bói Mù.

| Phép | Mở sau màn | Tác dụng | Giúp gì cho cú kéo |
|---|---|---|---|
| Pháo Cưới | 1-2 | Dây pháo nổ về phía đông quái, gặp rơm là cháy | Dọn đường |
| Mâm Cỗ | 1-4 | Quái bu lại ăn trong khoảng 3 giây | Gom bầy để rê một đường |
| Trống Rước | 2-2 | Ba hồi trống đẩy lùi và làm choáng | Có thời gian chọn đường |
| Rượu Giao Bôi | 2-4 | Hồi 28% máu, quái gần đó say 3,5 giây | Đứng vững giữa đám đông |
| Đổi Mệnh | 3-1 | Biến quái quanh mình thành một chuỗi khắc nhau | Rê một vòng là nổ dây chuyền |
| Kiệu Hoa | 3-2 | Kiệu chạy ngang sân húc văng mọi thứ | Phá vòng vây |

### 6.6 Mười loài quái ế

Người mất chỉ đỏ thì nỗi cô đơn phồng lên thành quái. Mỗi loài đặt ra một câu hỏi cho đường rê.

| Quái | Mệnh | Câu hỏi đặt ra cho người chơi |
|---|---|---|
| **Ma Trơi** | Hỏa | Đi thành bầy: một đường rê được mấy đứa? |
| **Đèn Lồng Say** | Hỏa | Đứng xa phun lửa: xỏ luôn đốm lửa trả lại nó không? |
| **Ma Da** | Thủy | Thò tay kéo mình lại: né hay xỏ trước? |
| **Cóc Kiện** | Thủy | Đang bay thì kim xỏ trượt: canh lúc nó chạm đất |
| **Ma Cây Chuối** | Mộc | Mọc rễ, kéo không đi: đập đứa khác vào nó |
| **Bù Nhìn Rơm** | Mộc | Giả làm đồ vật rồi lao thẳng: có nhận ra không? |
| **Lính Kéo** | Kim | Há kéo là cắt đứt chỉ: vòng ra sau lưng nó |
| **Nồi Đồng** | Kim | Da dày nhưng nặng: biến nó thành búa |
| **Phỗng Đá** | Thổ | Chậm mà đau: cái búa tốt nhất sân |
| **Heo Đất** | Thổ | Ôm tiền bỏ chạy: có đáng đuổi theo không? |

![Mười loài quái ế, mỗi mệnh hai loài.](img/quai.jpg)

Từ chương 3 có thêm ba kiểu quái mạnh, mỗi kiểu là một cách thương sai: **Khó Tính** có giáp nên phải hỏi hai lần, **Đa Tình** thành đôi xong lại tách làm hai, **Cuồng Yêu** vồ vập nhanh gấp rưỡi.

### 6.7 Đồ vật trên sân

| Đồ vật | Mệnh | Tác dụng |
|---|---|---|
| Cối đá | Thổ | Cái búa có sẵn |
| Chum nước | Thủy | Vỡ ra làm chậm cả vùng |
| Bánh pháo | Hỏa | Nổ to |
| Chuông đồng | Kim | Kêu một tiếng, cả vùng choáng |
| Đống rơm | Mộc | Gặp lửa thì cháy lan |
| Giếng làng | Không | Nuốt quái nhẹ |
| Bụi tre gai | Không | Chỗ thả tay đau gấp đôi |

### 6.8 Lên cấp và tài lẻ

Có 20 cấp. Mỗi cấp cho một điểm duyên để học tài lẻ.

> **Kinh nghiệm cần để lên cấp kế = 40 × cấp^1,45** (cấp 1: 40 · cấp 5: 413 · cấp 10: 1.127)

Đánh hết một màn lần đầu là vừa đủ cấp cho màn kế, nên không phải cày lại màn cũ.

| Nhánh | Nghiêng về | Ô cuối đổi luật gì |
|---|---|---|
| **Kim** | Đập đau, mũi kim to | Đập xong, cả bọn nảy ra rồi bị kéo về đập thêm phát nữa |
| **Chỉ** | Rê dài, chỉ đầy nhanh, đi nhanh | Đứa nào đứng sát đường chỉ cũng bị giật theo |
| **Duyên** | Cặp đôi mạnh hơn, chiêu lớn nhanh hơn | Cặp khắc nổ xong lại nổ lây sang con gần đó |

Mỗi nhánh có 5 ô: bốn ô đầu cộng chỉ số, mỗi ô ba bậc; ô cuối chỉ một bậc. Học lại lần đầu không mất tiền.

### 6.9 Đồ đạc

Có 32 món chia đều bốn chỗ đeo: Kim, Chỉ, Áo, Bùa. Mỗi món rèn được 5 bậc, mỗi bậc thêm 8% chỉ số.

| Bậc đồ | Giá mua | Vai trò |
|---|---|---|
| Thường | 45–55 xu | Thấy mình mạnh lên ngay sau màn đầu |
| Bạc | 180–200 xu | Nghiêng dần về một lối đánh |
| Vàng | 600–640 xu | Bắt đầu có tác dụng riêng |
| Trời Se | 1.800–1.900 xu | Đổi luật của cú kéo |

| Món Trời Se | Đổi luật gì | Lối đánh nó mở ra |
|---|---|---|
| Kim Có Đôi | Thêm một cây kim bay song song | Rê một đường, xỏ hai hàng |
| Kim Một Lòng | Chỉ xỏ đúng một con thì đau gấp ba | Đi ngược cả game: chọn đúng một người |
| Chỉ Xe Ngòi Pháo | Pháo nổ dọc đường chỉ vừa vẽ | Vẽ đường dài xuyên bầy |
| Chỉ Lửa Gần Rơm | Đường chỉ cháy thêm 2 giây | Vẽ hàng rào lửa |
| Áo Thêu Uyên Ương | Mỗi cặp hợp cho một lớp khiên | Ghép hợp để đứng vững |
| Áo Ăn Cưới Chui | Đang rê mà lướt xuyên quái thì xỏ luôn | Đánh áp sát |
| Bùa Thiên Lôi | Cặp cùng mệnh phóng sét | Gom một loài thật đông |
| Thư Tình Chưa Gửi | Dưới 30% máu thì mạnh hẳn lên | Chơi liều |

### 6.10 Phong bì và Sổ Hôn Thú

**Phong bì.** Tiền và đồ nằm trong phong bì mừng cưới. Cuối màn, người chơi rê tay xé từng cái, mỗi cái có tên khách và một lời chúc. Nhóm bạn thân viết: *"Thế là nhóm mình còn đúng một đứa ế."*

**Sổ Hôn Thú.** Mười loài ghép được 55 đôi, tính cả đôi cùng loài. Đôi nào cưới lần đầu thì sổ thêm một mẩu báo hỷ, và Mối được thêm 1 máu mãi mãi.

| Số đôi | Thưởng |
|---|---|
| 10 | Chỉ dài thêm 5%, 80 xu |
| 20 | Sức đập thêm 4%, 1 điểm duyên |
| 30 | Cưới Tập Thể nạp nhanh thêm 10%, một món từ bậc Vàng trở lên |
| 40 | Máu thêm 6%, 1 điểm duyên |
| 55 | Cú đập mạnh thêm 8%, một món Trời Se |

Vài đám trong sổ: Bù Nhìn cưới Bù Nhìn là *Im Lặng Là Đồng Ý*; Đèn Lồng cưới Bù Nhìn là *Lửa Gần Rơm*; Ma Trơi cưới Ma Da là *Nước Sôi Lửa Bỏng*.

### 6.11 Xóm Ế

Nơi nghỉ giữa các màn. Càng nhiều đôi thành, xóm càng sáng đèn và treo thêm hoa.

| Người trong xóm | Giúp gì | Tính nết |
|---|---|---|
| Cô Hàng Nước | Bán đồ | Nghễnh ngãng, nghe câu nọ xọ câu kia |
| Bác Kim Hoàn | Rèn đồ | Chê đồ người khác làm |
| Thầy Bói Mù | Tài lẻ, phép, chỉ cách xem hợp khắc | Nói gì cũng đúng một nửa |
| Ông Tơ | Giao việc, kể chuyện | Việc gì cũng "để mai" |

Trùm được giải thoát cũng dọn về xóm ở. Có 18 việc vặt để nhận, phần lớn là cớ để người chơi thử một kiểu kéo mới.

![Xóm Ế lúc mới tới và khi đã có người dọn về; bảng tài lẻ; Sổ Hôn Thú.](img/xom.jpg)

## 7. Tiến trình và độ khó

### 7.1 Mười hai màn

Mỗi màn thường có năm đoạn theo cùng một nhịp: **dạy, thử, thêm một chỗ xoắn, đỉnh điểm, rồi thở**. Mỗi màn cũng là một bức tranh nói một điều về chuyện thương nhau.

| Màn | Tên | Thứ mới | Điều màn chơi muốn nói |
|---|---|---|---|
| 1-1 | Con Đường Về Xóm | Kéo, thả, cối đá | Chung một đường mà chẳng ai ngó ai |
| 1-2 | Bãi Chuối Sau Đình | Cặp hợp, giếng | Đứng đợi mãi thì mọc rễ |
| 1-3 | Bến Đò Không Khách | Quái bay, đạn, chum nước | Phải có người chịu sang sông trước |
| 1-4 | **Người Lái Đò** | Trùm | Thương tiếng hát chưa phải là thương người |
| 2-1 | Dốc Khèn | Quái giả đồ vật, bụi gai | Giận mà làm thinh thì hóa bù nhìn |
| 2-2 | Chợ Phiên Người Yêu Cũ | Quái cắt chỉ, bánh pháo | Gặp người cũ, đi vòng mới nối lại được |
| 2-3 | Ruộng Bậc Thang Ngập | Nước dâng, chuông | Đợi cơn giận rút rồi hẵng nói |
| 2-4 | **Hai Ông Rể Hụt** | Trùm đôi | Cãi nhau lâu quá, quên mất vì sao cãi |
| 3-1 | Thang Dây Lên Trời | Ba kiểu quái mạnh | Khó tính, đa tình, cuồng yêu: ba kiểu thương hỏng |
| 3-2 | Kho Chỉ Cắt Dở | Cuộn chỉ nhặt được, bẫy kéo | Mình đi tiếp được nhờ phần người khác để lại |
| 3-3 | Phòng Cưới Bỏ Trống | Đủ mọi loài | Đủ khách, chỉ thiếu hai người |
| 3-4 | **Bà Nguyệt** | Trùm cuối | Người lo duyên cho thiên hạ, chẳng ai lo cho |

Xong truyện thì mở **Đám Cưới Xuyên Đêm**, màn vô tận quái đông và mạnh dần.

Mỗi màn có ba sao: cưới xong cả màn; một cú kéo từ 5 thứ trở lên (với trùm là làm choáng từ 2 lần); trúng không quá 5 đòn (với trùm là 8).

### 7.2 Ba trùm

Trùm quá nặng để kéo. Người chơi xỏ lính, đồ vật và cả đạn của trùm rồi thả tay lên người nó. Đủ đòn thì trùm choáng, lúc đó mới xỏ được chính trùm mà quật.

| Trùm | Pha 1 | Pha 2 | Pha 3 |
|---|---|---|---|
| **Người Lái Đò**, từ truyện Trương Chi: hát hay mà bị chê xấu | Quạt mái chèo, hát ra nốt nhạc bay chậm, xỏ được | Nước dâng, sóng quét, đò lao ngang sân | Đò chìm, chỉ còn chén ngọc. Sân tối, xỏ hai nốt cùng màu làm câu hát đáp |
| **Hai Ông Rể Hụt**, Sơn Tinh và Thủy Tinh: đánh nhau bốn nghìn năm | Thay phiên, một ông ném đá, một ông dâng nước | Cùng lên. Quật đòn ông này vào ông kia | Bị chỉ đỏ trói lưng vào nhau, vừa lăn vừa cãi |
| **Bà Nguyệt**, người se duyên mà cổ tay không có sợi chỉ nào | Kéo khổng lồ cắt chỉ của người chơi | Cắt cả mặt sân thành từng dải | Bà buông kéo. Cuộn chỉ không đầy lại nữa |

![Ba trùm: Người Lái Đò, Hai Ông Rể Hụt, Bà Nguyệt.](img/ba-trum.jpg)

Hai pha đầu tăng dần cùng một câu hỏi. Pha 3 đổi hẳn cách chơi và đổi luôn bài nhạc, vì đó là lúc trùm thôi đánh và nói thật.

### 7.3 Độ khó

| Mức | Máu quái thường | Máu trùm | Đòn quái gây ra |
|---|---|---|---|
| Dễ | 85% | 80% | 60% |
| Vừa | 100% | 100% | 100% |
| Khó | 120% | 120% | 135% |

Theo cấp màn, mỗi cấp quái thường thêm 27% máu và 30% sát thương so với gốc. Thua hai lần liền ở một màn thì game mời chuyển sang mức Dễ, không trừ thưởng.

### 7.4 Kết quả kiểm tra trên bản chơi thử

Các con số dưới đây do máy chơi, mức Vừa, tay nghề trung bình, mặc đồ thường đúng cấp; đây là số mô phỏng, không phải người chơi thật. Mất máu là tổng cả màn, có tính phần đã hồi lại rồi mất tiếp, nên vượt được 100%.

| Màn | Thắng | Thời gian | Tổng máu mất | Lúc máu thấp nhất |
|---|---|---|---|---|
| 1-1 | 8/8 | 98 giây | 13% | 91% |
| 1-2 | 8/8 | 115 giây | 35% | 76% |
| 1-3 | 8/8 | 121 giây | 69% | 53% |
| 2-1 | 8/8 | 129 giây | 16% | 84% |
| 2-2 | 8/8 | 119 giây | 54% | 63% |
| 2-3 | 8/8 | 138 giây | 112% | 49% |
| 3-1 | 8/8 | 148 giây | 142% | 52% |
| 3-2 | 8/8 | 146 giây | 121% | 44% |
| 3-3 | 8/8 | 150 giây | 88% | 60% |
| Người Lái Đò | 14/14 | 133 giây | 38% | Không đo |
| Hai Ông Rể Hụt | 16/16 | 147 giây | 16% | Không đo |
| Bà Nguyệt | 16/16 | 153 giây | 21% | Không đo |

Hai điều bảng này cho thấy: màn đầu mỗi chương nhẹ rồi căng dần, riêng chương 3 giữ sức ép từ đầu; và trùm hiện nhẹ hơn màn thường với máy, vì máy né đều tay hơn người.

## 8. Mỹ thuật và âm thanh

### 8.1 Phong cách

Tranh in mộc bản dân gian: nét than đen to và hơi run, mảng màu phẳng, màu in lệch nét một chút, vân gỗ trên giấy điệp. Cả thế giới là một cuộn tranh, Mối đi tới đâu giấy mở ra tới đó.

| Màu | Nghĩa duy nhất |
|---|---|
| Đỏ tươi | Sợi chỉ của người chơi và dấu Hỷ |
| Chàm gạch chéo viền đen | Vùng sắp có đòn |
| Vàng | Được lợi: cặp hợp, phong bì, món đồ tốt |

- Màu đỏ thuộc về người chơi, nên vùng nguy hiểm dùng màu chàm, khác với thói quen của nhiều game.
- Kiểu cặp khác nhau cả ở **hình**: tim, tia nổ, vòng tròn. Người khó phân biệt màu vẫn chơi được.
- Mỗi loài quái có một dáng nhận ra ngay khi đổ đen và thu nhỏ bằng cỡ trên điện thoại.
- Nhân vật người đầu to, thân gọn, khoảng 3 đến 4 đầu, chung một bộ xương để tay chân luôn đọc rõ.

### 8.2 Ba chương, ba bảng màu

| Chương | Không gian | Màu chính | Ý đồ |
|---|---|---|---|
| Bến Ế | Bến sông hoàng hôn | Chàm, cam | Đẹp mà vắng: đò có, ghế có, khách không |
| Chợ Tình Cũ | Chợ núi sương sớm | Xanh lá, vàng, thổ cẩm | Đông vui, nhưng nhà nào cũng quay lưng vào nhau |
| Cung Trăng | Sân trăng | Đen than, trắng điệp | Gần như hết màu, để sợi chỉ đỏ là thứ duy nhất còn ấm |

### 8.3 Hiệu ứng (VFX)

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Chỉ căng, rung | Ngay trước cú giật | Nín thở một nhịp cho cú đập nặng hơn |
| Dừng hình, rung màn | Lúc đập, mạnh dần theo số thứ trên chỉ | Xỏ thêm một đứa là cảm thấy ngay ở tay |
| Dấu Hỷ đóng xuống sân | Mỗi quái thành đôi | Sân đầy dấu đỏ là bảng điểm không cần số |
| Đôi nhỏ xíu nắm tay bay đi | Quái thành đôi | Nhắc rằng không ai chết cả |

Người chơi tắt bớt rung màn được trong Cài đặt.

### 8.4 Nhạc

Mười một bản. Một câu nhạc ngắn tên *Tơ Hồng* đi suốt cả game và mỗi nơi hát một kiểu.

| Nơi | Pha 1–2 hoặc cả màn | Pha 3 |
|---|---|---|
| Xóm Ế | Ban nhạc cưới quê buổi chiều, còn ngái ngủ | Không chia pha |
| Bến Ế | Trip-hop gặp hò chèo đò, sáo trúc và đàn bầu | Không chia pha |
| Chợ Tình Cũ | Funk rock dân dã với khèn và sáo Mông | Không chia pha |
| Cung Trăng | Đàn tranh, violin, phách ca trù | Không chia pha |
| Người Lái Đò | Rock gặp hò sông nước | Chỉ còn tiếng hát trong chén nước |
| Hai Ông Rể Hụt | Rock giao hưởng gặp cồng chiêng: núi giậm đúng phách, nước chạy lệch | Kèn đám cưới quê chạy trối chết |
| Bà Nguyệt | Van-xơ tối gặp rock điện tử, tiếng kéo giữ nhịp; câu Tơ Hồng lần nào cũng bị cắt trước nốt cuối | Đàn tranh giữ nửa đầu câu, đàn nhị giữ nửa sau, tới cuối mới nối trọn |
| Kết | Câu Tơ Hồng trả về nguyên vẹn | Không chia pha |

### 8.5 Tiếng động (SFX)

| Nhóm | Âm thanh |
|---|---|
| Xỏ | Mỗi thứ dính thêm là một nốt cao hơn trên thang ngũ cung, nên rê một đường là chơi một câu nhạc |
| Thả | Dây rung rồi một tiếng trống cái |
| Nổ khắc mệnh | Nhiều cặp nổ nối nhau thì cao dần lên |
| Chuông, nồi, giếng | Tiếng đúng chất liệu, nghe là biết thả tay vào đâu |

## 9. Hướng dẫn người chơi

Game dạy bằng một bàn tay làm mẫu ngay trên sân. Mỗi lúc chỉ dạy một điều, đúng lúc điều đó xảy ra, và làm được thì lời nhắc tự tắt, không hiện lại.

| Lúc nào | Game làm gì |
|---|---|
| Bầy quái đầu tiên | Bàn tay rê mẫu qua cả hàng: "Rồi thả tay!" |
| Cặp đầu tiên của mỗi kiểu | "Chỉ vàng: hồi máu", "Chỉ đỏ rực: nổ to", "Chỉ trắng: trả lại chỉ" |
| Lần đầu sắp dính đòn | Thời gian chậm hẳn, chỉ vào nút Lướt |
| Lần đầu gặp cối đá, giếng, bụi gai | Chỉ chỗ thả tay |
| Lần đầu Lính Kéo há kéo | "Kéo đang há: vòng ra sau lưng" |
| Lần đầu trùm choáng | "Choáng rồi! Xỏ luôn trùm!" |

Trong trận, **Loa Phường** bay theo Mối, vừa làm MC đám cưới vừa nhắc bài bằng những câu thật ngắn.

## 10. Điều khiển và giao diện

| Thao tác | Máy tính | Điện thoại |
|---|---|---|
| Đi | WASD hoặc phím mũi tên | Kéo ngón trái |
| Kéo chỉ | Giữ chuột trái và rê, thả để giật | Rê ngón phải qua quái, thả để giật |
| Lướt | Space hoặc chuột phải | Nút Lướt |
| Hai phép | Q, E | Hai nút nhỏ |
| Cưới Tập Thể | R | Nút tròn, sáng khi đầy |
| Tạm dừng | Esc | Nút ở góc |

Trên điện thoại chơi được cả màn dọc lẫn màn ngang. Thanh chỉ là một cuộn chỉ thật ở góc màn hình, rê tới đâu vơi tới đó. Cửa hàng luôn so món đang xem với món đang đeo bằng số xanh, số đỏ. Muốn đổi máy thì chép mã lưu sang máy kia chơi tiếp.

![Trên điện thoại: màn mở đầu, trong trận, xé phong bì, hàng nước, chọn màn.](img/dien-thoai.jpg)

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
|---|---|
| Màn chơi | 12 màn trong 3 chương, một màn vô tận |
| Trùm | 3 trùm, mỗi trùm 3 pha |
| Quái và đồ vật | 10 loài, 3 kiểu quái mạnh, 7 đồ vật |
| Xây nhân vật | 20 cấp, 15 tài lẻ, 6 phép, 32 món đồ |
| Nội dung phụ | 18 việc vặt, 55 đôi trong Sổ Hôn Thú |
| Âm nhạc | 11 bản |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt máy tính và điện thoại |

### Cái kết

Cuộn chỉ Mối dùng suốt game chính là phần duyên của Mối. Tới pha cuối của Bà Nguyệt, cuộn chỉ không đầy lại nữa, và cú kéo cuối cùng nối Ông Tơ với Bà Nguyệt.

Đoạn chỉ hiện hai chữ **khắc mệnh**. Cả game đã dạy người chơi rằng khắc là nổ, nên họ thả tay và chờ một vụ nổ. Không có gì nổ cả. Hai người đứng cạnh nhau. Hợp hay khắc hóa ra là do người ta chịu nhau.

Cuộn chỉ của Mối chỉ còn một đoạn ngắn buộc ở ngón tay, đầu kia chạy ra ngoài mép tranh: *"Đầu kia nằm trong tay người đã kéo nó từ đầu tới giờ. Chào bạn."*

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Xỏ | Kim đi qua một thứ và nó dính vào chỉ |
| Cú kéo | Một lần rê rồi thả |
| Cặp | Hai thứ đứng liền nhau trên chỉ |
| Mệnh | Một trong năm hành: Kim, Mộc, Thủy, Hỏa, Thổ |
| Hợp mệnh, khắc mệnh | Hai mệnh nuôi nhau, hai mệnh chống nhau |
| Sức đập | Chỉ số gốc của mọi sát thương |
| Cưới Tập Thể | Chiêu lớn xỏ hết quái trên màn hình |
| Trời Se | Bậc đồ cao nhất, món nào cũng đổi luật chơi |
| Điểm duyên | Điểm dùng để học tài lẻ |
| Choáng | Lúc trùm gục, xỏ được chính nó |
