# Câu Mây

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/cau-may](https://tuannor.github.io/cau-may/)

![Phố Đèn lúc trời vừa tối. Cá Ông phóng lên khỏi biển mây, trên lưng là khu vườn nhỏ có ngọn đèn.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game phiêu lưu nhẹ nhàng 3D, ghép câu cá với thả diều và hát đối đáp. Bạn là một em bé ngồi thuyền thúng giữa biển mây, dùng con diều sáo của ông ngoại làm mồi, câu những con vật sống trên trời.
- **Người chơi làm gì:** nghe con vật hát rồi lượn diều hát lại, giằng dây với nó, và buông dây khi nó sắp nhảy. Giữa những lần câu là các việc nhỏ: hứng sương, dắt cá con, thắp đèn cho xóm, nối sao.
- **Bài toán chính:** lúc nào giữ, lúc nào buông. Cả game chỉ có hai thao tác, và mỗi màn hỏi câu đó theo một cách khác.
- **Bản chơi thử:** 24 màn ở 8 vùng trời, 16 luật chơi, khoảng 20 phút, chạy trên trình duyệt.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Phiêu lưu nhẹ nhàng, câu cá, nhịp điệu |
| Góc nhìn | 3D, máy quay đặt sau thuyền, nhìn ra biển mây |
| Nền tảng | Trình duyệt có WebGL 2, chơi bằng ngón tay, chuột, bàn phím hoặc tay cầm |
| Người chơi mục tiêu | Mọi lứa tuổi, thích game ngắn có câu chuyện và hình đẹp; không cần quen chơi game |
| Thời lượng một màn | 15 giây đến 1 phút rưỡi, tính cả lời dẫn |
| Game tham chiếu | *Journey* (kể chuyện gần như không lời), *Spiritfarer* (chia tay một cách dịu dàng), *Rhythm Heaven* (một thao tác, nhiều trò) |

**Nguồn cảm hứng.** Con diều sáo ở ruộng làng, câu hát đối đáp, chiếc thuyền thúng miền Trung, tục thờ Cá Ông của dân chài, chuyện cá chép vượt Vũ Môn, cây bẹo ở chợ nổi miền Tây, ông Thần Nông trên trời sao, cầu Ô Thước. Game gom những chuyện trẻ con Việt Nam từng được người lớn kể, rồi đặt tất cả lên cùng một bầu trời.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **đứa cháu đi lại con đường ông từng đi**. Tay bạn cầm sợi dây ông từng cầm, và qua mỗi vùng trời bạn hiểu thêm một điều ông dặn. Tới cuối đường, điều khó nhất không phải là giữ cho chắc mà là dám buông.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Hai thao tác, nhiều câu hỏi** | Cả game chỉ có "đưa diều vào chỗ sáng" và "buông dây" | Luật mới cần thêm một nút bấm thì bỏ |
| **Thấy là hiểu** | Mọi thứ cần chú ý đều nằm ngay trên trời: chỗ sáng, loé trắng, dây đỏ | Phải đọc chữ mới chơi được thì vẽ lại tín hiệu |
| **Con vật là bạn đường** | Câu được rồi thì nó đi cùng thuyền, không bị bắt, bị bán hay đem cân | Tính năng biến con vật thành tiền hay chiến lợi phẩm thì bỏ |
| **Luật nào cũng nói về giữ và buông** | Cách chơi và câu chuyện nói cùng một điều | Luật vui nhưng không nói gì về giữ hay buông thì không thuộc về game này |

**Game không có:** giết chóc; tiền, cửa hàng hay nâng cấp; đồng hồ đếm ngược cho cả màn; và màn thua phải chơi lại từ đầu.

## 4. Vòng chơi chính

```
 Tới vùng trời ──► Ông dặn một câu ──► Thẻ luật ──► Chơi màn ──► Lửa bay vào đèn ──► Màn tiếp
       ▲                             (lần đầu gặp)                                       │
       └───────── xong ba màn thì trời đổi màu, con vật vừa quen đi cùng thuyền ◄────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Ông dặn | Đọc một câu ngắn trong cuốn sổ của ông | Có người đi cùng mình |
| Thẻ luật | Xem hình động vài giây, chạm để chơi | Biết ngay phải làm gì |
| Chơi màn | Đưa diều vào chỗ sáng, buông khi loé trắng | Tập trung mà vẫn thong thả |
| Lửa bay vào đèn | Nhận một đến ba ngọn lửa, con vật bơi một vòng quanh thuyền | Được tin tưởng |
| Màn tiếp | Đi tiếp, chơi lại, hoặc mở bản đồ | Muốn biết trời phía trước màu gì |

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Chỗ sáng dùng chung cho mọi màn | Hai thao tác · Thấy là hiểu | Học một lần, luật nào sau đó cũng quen tay |
| Hát theo | Con vật là bạn đường | Muốn làm quen thì phải nghe nó trước |
| Giằng dây | Giữ và buông | Kéo vừa tay thì cá mệt, kéo quá tay thì đứt dây |
| Loé trắng thì buông | Giữ và buông | Biến "buông" thành một thao tác cầm được trong tay |
| Mười sáu luật, mỗi luật một thẻ hình | Hai thao tác | Tay vẫn làm việc cũ, đầu có câu hỏi mới |
| Ngọn đèn thuyền sáng dần | Thấy là hiểu | Tiến độ nằm trong cảnh, không cần thanh đo |
| Bạn đi cùng thuyền | Con vật là bạn đường | Phần thưởng là có thêm bạn, không phải thêm điểm |
| Ba mức trợ giúp | Thấy là hiểu | Người chưa quen game vẫn đi hết câu chuyện |
| Đoạn kết phải tự tay buông dây | Giữ và buông | Câu hỏi của cả game được trả lời bằng tay người chơi |

## 6. Hệ thống

### 6.1 Hai thao tác

**Đưa diều.** Trên điện thoại, đặt một ngón tay ở đâu cũng được rồi rê; diều đi theo hướng tay nên ngón tay không che mất diều. Trên máy tính, diều bay theo con trỏ mà không cần giữ nút.

**Buông dây.** Nhấc ngón tay ra, hoặc bấm chuột, hoặc bấm phím cách.

**Chỗ sáng.** Dù là đốm sáng của câu hát, lưng con cá, ngọn đèn chưa thắp hay ngôi sao sắp nối, nơi cần đưa diều tới luôn được vẽ giống nhau: một vòng sáng, một đốm ở giữa, và hàng chấm nhỏ dẫn từ diều tới đó khi còn ở xa. Khi vào tới gần, diều được hút nhẹ về giữa, nên tay run hay tay chậm vẫn chơi được.

### 6.2 Mười sáu luật

Mỗi luật chỉ là một cách đặt lại câu hỏi "chỗ sáng ở đâu, và giữ hay buông".

![Mười sáu luật chơi trong game.](img/muoi-sau-luat.jpg)

| # | Luật | Người chơi làm gì | Màn | Nói gì về giữ và buông |
|---|---|---|---|---|
| 1 | **Bay theo** | Đưa diều vào đốm sáng và bay theo câu hát của con vật | 1 | Muốn gọi ai thì phải nghe họ trước |
| 2 | **Giằng dây** | Đưa diều vào chỗ sáng sau lưng con cá để nó mệt dần | 2 | Giữ là vừa kéo vừa nhường |
| 3 | **Hứng** | Đưa diều chạm vào giọt sáng trước khi nó rơi xuống mây | 4 | Có thứ chỉ cần đợi là tới tay |
| 4 | **Dắt đàn** | Bay chậm để cả đàn theo kịp | 5 | Đi chậm lại vì có người theo sau |
| 5 | **Buông** | Con vật loé trắng thì buông dây, nó rơi xuống thì giữ lại | 7 | Buông đúng lúc thì dây không đứt |
| 6 | **Buông theo nhịp** | Vòng sáng khép lại đúng phách nhạc thì buông | 8 | Giữ và buông luân phiên thành một điệu nhảy |
| 7 | **Nhớ đường bay** | Xem đốm sáng bay một lần, rồi bay lại khi nó đã tắt | 10 | Người đi rồi, điều họ dạy vẫn ở trong tay mình |
| 8 | **Soi gương** | Bay đối xứng với con hạc | 11 | Hai người múa với nhau thì không ai kéo ai |
| 9 | **Gió giật** | Gió đẩy về đâu thì kéo ngược lại, giữ diều trong chỗ sáng | 13 | Đứng vững không phải là đứng im, mà là biết quay về |
| 10 | **Cột sét** | Bay ra khỏi cột đỏ trước khi sét đánh | 14 | Chỗ nguy hiểm thường báo trước, nếu mình chịu nhìn |
| 11 | **Chia lửa** | Lấy lửa ở đèn thuyền, đem lên thắp đèn, mỗi lần ba ngọn | 16 | Cho đi mà mình không bớt sáng |
| 12 | **Lái thuyền** | Rê sang hai bên để thuyền đi qua các vòng sáng | 17 | Đi theo ánh đèn của người đi trước |
| 13 | **Nối sao** | Bay tới ngôi sao đang nháy, dây diều nối chúng lại | 19 | Những thứ ở xa nhau vẫn nối được |
| 14 | **Nhớ thứ tự** | Bốn sao nháy lần lượt rồi tắt, nối lại đúng thứ tự | 20 | Nhớ đúng thứ tự như ông từng chỉ |
| 15 | **Bắc cầu** | Dắt đàn quạ đi chậm, tới mỗi ngôi sao hai con đậu lại | 21 | Bắc cầu cho người khác gặp nhau |
| 16 | **Lặng yên** | Đưa diều vào vòng sáng rồi đừng rê nữa | 22 | Có lúc không làm gì cũng là làm |

### 6.3 Hát theo

Con vật hát một câu ba đến sáu nốt. Đốm sáng vẽ câu hát thành đường bay: nốt cao bay cao, nốt thấp bay thấp, nên người chơi nhìn thấy được giai điệu.

1. Con vật hát, đốm sáng bay một lượt. Bay sát theo ngay từ lượt này thì khỏi phải hát lại.
2. Chưa theo kịp thì tới lượt mình: đốm sáng quay về đầu câu và đợi.
3. Đốm sáng đi nhanh hay chậm tuỳ diều ở gần hay xa, nên không ai bị bỏ lại phía sau.
4. Bay lạc quá nhiều thì con vật hát lại câu đó một, hai lần, rồi cũng cho qua.

Điểm của một câu gồm 60% là bay sát và 40% là bay liền tay.

**Bài ru của ông.** Bốn câu của bài ru được giấu trong tiếng hát của cá cơm (màn 1), chép râu bạc (màn 3), cá chuồn (màn 7) và cá đuối (màn 9). Tới màn 23, Cá Ông hát liền cả bốn câu, và người chơi nhận ra tay mình đã thuộc bài từ lúc nào.

### 6.4 Giằng dây

![Hai khoảnh khắc của một lần câu.](img/giu-va-buong.jpg)

- Chỗ sáng luôn nằm ở phía ngược với hướng cá bơi. Diều ở trong đó thì cung trắng quanh con cá đầy dần, đầy hết là nó mệt.
- Vòng nét đứt là giới hạn của sợi dây. Ra khỏi vòng thì dây đỏ lên và rung; ở ngoài lâu quá thì đứt một sợi. Dây có ba sợi.
- Đứt cả ba sợi thì con cá bỏ đi một đoạn rồi quay lại, trận giằng dây bắt đầu lại ngay tại chỗ.

| Con vật | Kiểu bơi | Điều người chơi phải để ý |
|---|---|---|
| Cá chép mây | Lượn vòng tròn | Chỗ sáng chạy vòng theo, tay phải lượn cùng |
| Chép râu bạc | Chậm, vòng lớn, thỉnh thoảng lao đi | Trận dài, giữ đều tay |
| Cá lia thia | Cứ khoảng ba giây lại quay đầu | Chỗ sáng đổi bên, đổi tay theo |
| Cá chuồn gió | Bơi thấp, cứ vài giây lại nhảy | Nhìn lúc loé trắng để buông |
| Cá đuối chiều | Nặng, lặn dưới mặt mây | Không thấy cá thì nhìn chỗ sáng |
| Cụ Rùa | Rất chậm, rất khoẻ | Trận dài nhất, không cần vội |
| Rồng | Nhanh, nhảy, kéo theo sét và gió | Dùng lại tất cả những gì đã học |

### 6.5 Buông

Trước mỗi cú nhảy, con vật loé trắng và một vòng sáng khép dần quanh nó. Vòng khép hết là nó nhảy. Buông trong lúc đó thì con vật mệt thêm một chút; giữ chặt thì đứt một sợi.

Ở mức dễ nhất, thời gian chậm lại khi con vật loé trắng, nên người chơi có khoảng hai giây để kịp nhận ra. Ở mức khó nhất, còn 0,95 giây.

Màn **Nhảy dây** đưa thao tác này lên nhạc: 14 cú nhảy rơi đúng phách của bài nhạc 76 nhịp mỗi phút. Game bám theo đồng hồ của chính bài nhạc, nên tiếng trống, vòng sáng và con cá luôn khớp nhau.

### 6.6 Ba ngọn lửa và ngọn đèn

| Ngọn lửa | Điều kiện |
|---|---|
| Thứ nhất | Xong màn |
| Thứ hai | Đạt từ 60% điểm của màn |
| Thứ ba | Đạt từ 82% điểm và không đứt sợi dây nào |

Cả game có 72 ngọn lửa. Lửa bay vào chiếc đèn treo đầu thuyền: càng nhiều lửa, đèn càng sáng và soi càng xa trên mặt mây. Người chơi biết mình đã đi được bao nhiêu chỉ bằng cách nhìn ngọn đèn.

### 6.7 Bạn đi cùng

Con vật nào đã quen thì đi cùng thuyền. Đàn cá cơm luôn ở lại, cùng với bốn con mới quen nhất, để trời lúc nào cũng có bạn mà không rối mắt. Khi vào một màn, chúng tự lùi ra xa nhường chỗ.

### 6.8 Ba mức trợ giúp

| | Thư thả (mặc định) | Vừa sức | Thử thách |
|---|---|---|---|
| Diều được hút về chỗ sáng | Mạnh | Vừa | Rất nhẹ |
| Chỗ sáng khi giằng dây | Rộng gấp rưỡi | Rộng hơn một phần tư | Cỡ gốc |
| Lúc loé trắng | Khoảng 2 giây, thời gian chậm lại | Khoảng 1,4 giây | 0,95 giây |
| Rê vội khi dắt đàn | Diều tự bay chậm lại cho đàn theo kịp | Chậm lại một chút | Bay nhanh bao nhiêu cũng được, đàn sẽ rớt lại |
| Dây | Không bao giờ đứt hết | Có thể đứt hết | Có thể đứt hết |

Đổi mức lúc nào cũng được trong bảng tạm dừng. Ngoài ra, ở hai mức đầu, game tự đỡ thêm một chút sau mỗi lần người chơi vấp và bớt lại khi họ chơi tốt. Không có mức nào bị gọi là "dễ", và mức nào cũng xem được trọn câu chuyện.

## 7. Tiến trình và độ khó

Tám vùng trời, mỗi vùng ba màn: hai màn dạy hai điều mới, màn thứ ba ghép lại. Mỗi lần chỉ học một luật.

![Tám vùng trời.](img/tam-vung-troi.jpg)

| # | Màn | Vùng | Luật mới | Người chơi làm gì | Vai trò | Giây | Lửa, Thư thả | Lửa, Thử thách |
|---|---|---|---|---|---|---|---|---|
| 1 | Cá cơm bạc | Bến Mây | **Bay theo** | Bay theo đốm sáng, ba câu hát ngắn | Dạy | 10 | 3,0 | 2,5 |
| 2 | Cá chép mây | Bến Mây | **Giằng dây** | Hát một câu, rồi giằng dây với con cá hay lượn vòng | Dạy | 10 | 3,0 | 1,0 |
| 3 | Chép râu bạc | Bến Mây | – | Ba câu hát dài hơn, con cá nặng hơn | Ghép | 22 | 3,0 | 2,0 |
| 4 | Sương trên lá | Đầm Sen | **Hứng** | Hứng 14 giọt sương đang rơi | Dạy | 17 | 3,0 | 2,1 |
| 5 | Đàn cá con | Đầm Sen | **Dắt đàn** | Dắt 12 con cá con qua 9 chỗ sáng | Dạy | 12 | 3,0 | 3,0 |
| 6 | Cá lia thia | Đầm Sen | – | Hát hai câu, giằng dây với con cá hay quay đầu | Ghép | 15 | 3,0 | 1,0 |
| 7 | Cá chuồn gió | Ruộng Trời | **Buông** | Giằng dây, cá loé trắng thì buông | Dạy | 11 | 2,8 | 1,3 |
| 8 | Nhảy dây | Ruộng Trời | **Buông theo nhịp** | Buông đúng 14 cú nhảy theo nhịp bài nhạc | Dạy | 35 | 2,1 | 2,1 |
| 9 | Cá đuối chiều | Ruộng Trời | – | Con cá nặng, lặn sâu dưới mây rồi mới nhảy | Ghép | 18 | 2,7 | 1,7 |
| 10 | Tiếng ai trong sương | Vịnh Sương | **Nhớ đường bay** | Ba câu hát, tới lượt mình thì đốm sáng tắt | Dạy | 10 | 3,0 | 1,9 |
| 11 | Múa với hạc | Vịnh Sương | **Soi gương** | Hạc bay bên trái, diều bay đối xứng bên phải | Dạy | 14 | 3,0 | 2,5 |
| 12 | Cụ Rùa | Vịnh Sương | – | Nhớ hai câu hát, rồi giằng dây với cụ Rùa | Ghép | 19 | 3,0 | 2,0 |
| 13 | Neo diều | Cửa Giông | **Gió giật** | Giữ diều trong ba chỗ sáng giữa gió giật | Dạy | 15 | 3,0 | 2,9 |
| 14 | Hứng lửa trời | Cửa Giông | **Cột sét** | Hứng 15 đốm lửa trời, tránh cột sét | Dạy | 22 | 2,8 | 2,0 |
| 15 | Vũ Môn | Cửa Giông | – | Hát, giằng dây, buông, né sét; cá chép hoá rồng giữa trận | Ghép | 20 | 2,3 | 1,0 |
| 16 | Chia lửa | Phố Đèn | **Chia lửa** | Lấy lửa ở đèn thuyền, thắp 8 ngọn đèn | Dạy | 6 | 3,0 | 3,0 |
| 17 | Rước đèn | Phố Đèn | **Lái thuyền** | Lái thuyền qua 13 vòng sáng giữa ghe đậu | Dạy | 27 | 3,0 | 3,0 |
| 18 | Cả phố lên đèn | Phố Đèn | – | Thắp 15 ngọn đèn treo trên ghe đang trôi | Ghép | 9 | 3,0 | 3,0 |
| 19 | Cái Gàu | Sông Ngân | **Nối sao** | Nối 7 ngôi sao thành cái gàu | Dạy | 5 | 3,0 | 3,0 |
| 20 | Thần Nông | Sông Ngân | **Nhớ thứ tự** | Sao nháy bốn ngôi một, nhớ rồi nối đúng thứ tự | Dạy | 14 | 3,0 | 2,8 |
| 21 | Cầu Ô Thước | Sông Ngân | **Bắc cầu** | Dắt 16 con quạ bắc cầu qua chín ngôi sao | Ghép | 8 | 3,0 | 3,0 |
| 22 | Sứa đèn | Đêm Trăng | **Lặng yên** | Đưa diều vào vòng sáng rồi giữ thật yên | Dạy | 10 | 3,0 | 3,0 |
| 23 | Bài ru | Đêm Trăng | – | Hát trọn bốn câu bài ru của ông | Ghép | 16 | 3,0 | 2,0 |
| 24 | Rừng đá | Đêm Trăng | – | Cá Ông kéo thuyền qua rừng đá, rồi lặn xuống | Kết | 27 | 3,0 | 2,1 |

*Số liệu lấy từ chương trình chơi thử (xem phần Kiểm chứng độ khó). Cột Giây là thời gian phần chơi khi nó đóng vai một người tay thường, chưa tính lời dẫn. Hai cột Lửa là số ngọn lửa trung bình khi nó đóng vai một người mới chơi, ở mức dễ nhất và khó nhất.*

### Nhịp của hành trình

Độ khó lên xuống như hơi thở: lên cao nhất ở Vũ Môn (màn 15), rồi hai vùng Phố Đèn và Sông Ngân cho người chơi nghỉ tay, làm những việc ấm áp và ngắm trời, trước khi Đêm Trăng khép lại câu chuyện.

| Vùng | Cường độ (1–10) | Cảm xúc chính |
|---|---|---|
| Bến Mây | 2 → 4 | Tò mò, làm quen |
| Đầm Sen | 2 → 4 | Thong thả |
| Ruộng Trời | 5 → 6 | Phấn khích |
| Vịnh Sương | 3 → 5 | Lặng, hơi bâng khuâng |
| Cửa Giông | 6 → 10 | Căng, rồi vỡ oà khi cá hoá rồng |
| Phố Đèn | 3 → 5 | Ấm, đông vui |
| Sông Ngân | 3 → 5 | Ngẩn ngơ |
| Đêm Trăng | 1 → 9 | Nhớ, rồi nhẹ người |

### Kiểm chứng độ khó

Một chương trình chơi thử toàn bộ 24 màn với bốn kiểu tay khác nhau: phản xạ từ 0,1 đến 0,45 giây, từ rất chính xác tới run tay, hay quên, hay buông trễ. Mỗi màn được thử ở ba mức trợ giúp, trên cả màn hình ngang lẫn dọc, tổng cộng 34.560 lượt. Bảng dưới là tổng số ngọn lửa trung bình khi đi hết game.

| Mức | Tay giỏi | Tay thường | Mới chơi | Rất vụng | Tỉ lệ phải câu lại ở màn khó nhất |
|---|---|---|---|---|---|
| Thư thả | 72 / 72 | 71 / 72 | 70 / 72 | 66 / 72 | 0% |
| Vừa sức | 72 / 72 | 71 / 72 | 68 / 72 | 62 / 72 | 6% |
| Thử thách | 70 / 72 | 65 / 72 | 54 / 72 | 45 / 72 | 23% |

- Không lượt nào bị kẹt giữa chừng, và kiểu tay nào cũng qua được mọi màn.
- Ở mức Thư thả, cả người rất vụng cũng không phải câu lại lần nào.
- Ở mức Thử thách, khoảng cách giữa tay giỏi và tay vụng rộng ra hẳn, nên người thích thử sức vẫn có chỗ để giỏi lên.

Một bot khác chơi liền một mạch từ màn tên tới hết chuyện ngay trong trình duyệt, trên cả khung ngang và khung dọc.

## 8. Câu chuyện

**Tóm một câu.** Ông ngoại là người câu mây cuối cùng của làng. Một đêm trăng ông thả diều rồi đi mãi chưa về. Sáng nay con diều tự trôi về bến, dây vẫn còn ấm, và đứa cháu xuống thuyền đi tìm.

**Câu hỏi của câu chuyện.** Thương một người thì giữ họ lại, hay để họ đi?

**Điều thật sự xảy ra.** Ông đã mất. Dân chài tin Cá Ông cứu người gặp nạn giữa biển; ở đây, nó đưa ông đi nốt chặng cuối. Game không nói thẳng điều đó. Người lớn sẽ hiểu ngay từ câu "đi mãi chưa về"; trẻ con có thể chỉ thấy một chuyến đi tìm ông trên lưng cá voi. Cả hai cách hiểu đều đúng.

### Tám điều ông dặn

| Vùng | Học gì | Một câu của ông |
|---|---|---|
| Bến Mây | Nghe | "Muốn gọi ai, nghe họ hát trước đã." |
| Đầm Sen | Đợi | "Giọt nào rơi cũng tới tay. Con đợi nó." |
| Ruộng Trời | Buông | "Nó nhảy thì con buông. Đừng tiếc." |
| Vịnh Sương | Nhớ | "Sương xuống thì nhắm mắt mà nghe." |
| Cửa Giông | Giữ | "Gió đẩy thì mình đứng cho vững." |
| Phố Đèn | Sẻ chia | "Chia lửa cho người ta, đèn mình có tối đi đâu." |
| Sông Ngân | Nối | "Sao xa nhau lắm. Mình nối lại thì thành hình." |
| Đêm Trăng | Lặng yên | "Trong tối, đứng yên cũng là một cách gọi." |

Lời ông luôn là lời dạy câu cá, không bao giờ là lời dạy đời. Người chơi tự nghe ra nghĩa thứ hai.

### Đoạn kết

Ở màn cuối, Cá Ông ngậm dây và kéo thuyền qua rừng đá, rồi lặn xuống. Dây căng cứng, thuyền chúi mũi, màu trời nhạt dần. Suốt 23 màn, giữ dây là việc phải làm; lúc này câu dặn ở màn 7 hiện lại: "Nó nhảy thì con buông. Đừng tiếc."

Game không tự kết thúc hộ. Người chơi phải nhấc tay ra, giống hệt động tác đã làm hàng chục lần với cá chuồn. Khi dây rời tay, tiếng sáo diều tắt, Cá Ông phóng lên ngang mặt trăng, trên lưng là khu vườn có ngọn đèn và một người ngồi câu. Con diều bay theo về phía ông.

![Trái: phố nổi sáng đèn sau màn 18. Phải: sợi dây ở đoạn kết.](img/pho-den-va-doan-ket.jpg)

## 9. Mỹ thuật và âm thanh

### 9.1 Quy tắc hình ảnh

- **Vàng là chỗ cần tới.** Mọi chỗ sáng dùng chung một màu và một hình.
- **Loé trắng chỉ dành cho lúc con vật sắp nhảy.** Thấy loé trắng là buông, không có ngoại lệ.
- **Đỏ rực là đang quá tay:** dây căng quá, bay nhanh quá, chỗ sét sắp đánh.
- **Con diều đỏ và ngọn đèn vàng** nổi trên mọi nền trời, vì đó là hai thứ người chơi phải luôn tìm thấy.
- **Em bé quay lưng lại** nên người chơi nhìn thứ em đang nhìn, và tự đặt cảm xúc của mình vào.

### 9.2 Ý đồ của từng vùng trời

| Vùng | Màu trời | Cảnh | Ý đồ |
|---|---|---|---|
| **Bến Mây** | Tím và hồng đào lúc hừng đông | Núi đá có chùa, hoa đào | Bắt đầu một chuyến đi: trời còn sớm, mọi thứ còn ở phía trước |
| **Đầm Sen** | Xanh bạc hà, chân trời hồng cánh sen | Lá sen, hoa sen nhô khỏi mặt mây | Chậm lại. Không có gì đuổi theo mình |
| **Ruộng Trời** | Cam và đỏ nắng xế | Ruộng bậc thang mùa nước đổ | Vui nhất, và cũng là nơi ngày sắp hết: lần đầu học buông |
| **Vịnh Sương** | Bạc và lam, chỉ thấy gần | Vách đá mờ trong sương | Mắt không thấy thì phải dùng trí nhớ |
| **Cửa Giông** | Xanh rêu tối, mưa, sét | Cổng đá Vũ Môn | Nơi khó nhất, và là nơi con cá nhỏ hoá rồng |
| **Phố Đèn** | Tím hồng lúc vừa tối | Nhà sàn trên bè, ghe đậu, đèn ông sao treo cây bẹo | Có người đợi mình. Vùng duy nhất có nhà cửa sáng đèn |
| **Sông Ngân** | Đêm không trăng, dải Ngân Hà vắt ngang | Trời sao rộng, đảo lùi thật xa | Nhỏ bé giữa trời, nhưng không cô đơn |
| **Đêm Trăng** | Xanh thẫm, trăng tròn | Biển mây lặng, sứa phát sáng | Trở lại đúng đêm ông đi |

### 9.3 Con vật

![Tám trong số những con vật của game.](img/con-vat.jpg)

Con nào cũng lấy từ một con vật có thật hoặc một chuyện kể có thật, rồi thêm đúng một điều lạ: cá đuối mang trời sao trên lưng, cụ Rùa cõng ngọn tháp nhỏ còn sáng đèn, Cá Ông cõng cả khu vườn của ông.

### 9.4 Hiệu ứng hình ảnh

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Vòng vàng có đốm sáng và hàng chấm dẫn đường | Mọi chỗ cần đưa diều tới | Tín hiệu chung của cả game |
| Vòng trắng khép dần | Con vật sắp nhảy | Đếm ngược mà không cần số |
| Vệt gió thổi ngang | 0,8 giây trước khi gió giật | Báo trước hướng gió để kịp kéo lại |
| Cột đỏ trong mây | 1,4 đến 1,8 giây trước khi sét đánh | Báo chỗ phải tránh |
| Dây diều đổi màu và rung | Dây vừa tay hoặc quá căng | Báo lỗi ngay trên vật người chơi đang nhìn |
| Mây rẽ ra và khép lại | Thuyền, diều, con vật lướt qua | Cho thấy biển mây là thứ có thật, chạm vào được |
| Pháo hoa | Thắp xong phố đèn | Phần thưởng cho cả xóm, không chỉ cho người chơi |

### 9.5 Âm nhạc và âm thanh

- **Nhạc hai lớp.** Mỗi bản có một lớp êm luôn chạy và một lớp dồn dập chỉ vào khi giằng dây, gió giật hay lái thuyền. Tám vùng trời dùng bốn bản, thêm hai bản riêng cho đoạn kết. Nhạc phối đàn tranh, đàn nguyệt, đàn bầu, sáo với dàn dây và đàn hạc.
- **Mỗi loài một nhạc cụ.** Cá cơm là chuông phiến, cá chép là đàn tranh, cá chuồn và lia thia là đàn nguyệt, hạc và cá đuối là clarinet, cụ Rùa là cello, Cá Ông là hợp xướng. Người chơi luôn đáp lại bằng tiếng sáo.
- **Con diều biết hát.** Tiếng sáo diều cao dần theo độ căng của dây, nên nhắm mắt vẫn biết mình đang kéo mạnh hay nhẹ.
- **Thang âm ngũ cung.** Mọi nốt người chơi tạo ra, từ hứng sương tới nối sao, đều nằm trong thang ngũ cung, nên chơi lệch vẫn nghe thuận tai.
- **Khoảng lặng.** Khi người chơi buông dây ở đoạn kết, nhạc và tiếng sáo diều tắt hẳn trong chừng ba giây. Đó là âm thanh lớn nhất của game.
- **Nguồn âm thanh.** Piano là bộ Salamander Grand Piano của Alexander Holm (CC BY 3.0). Các nhạc cụ khác lấy từ VCSL và VSCO 2 CE của Versilian Studios, BBC Symphony Orchestra và LABS của Spitfire Audio. Tiếng gió, mưa, sấm lấy từ BigSoundBank và Kenney.

## 10. Hướng dẫn người chơi

Game dạy bằng việc làm, mỗi lúc một điều, và lời nhắc luôn đúng với thứ người chơi đang cầm: ngón tay, chuột, bàn phím hay tay cầm.

| Lúc nào | Game làm gì |
|---|---|
| Mở đầu | Bốn câu kể chuyện, rồi tự tay thả diều lên và tập đưa diều vào ba chỗ sáng |
| Lần đầu gặp một luật | Thẻ luật hiện giữa màn hình với hình động và một câu. Chạm mới bắt đầu, nên không ai bị cuốn vào khi chưa hiểu |
| Đang chơi | Thẻ thu nhỏ xuống cạnh dưới. Làm đúng vài lần thì thẻ tự cất đi |
| Lơ ngơ vài giây | Một dòng nhắc ngắn hiện ra |
| Quên cách chơi | Trang Cách chơi mở được từ màn tên và bảng tạm dừng, có hình động cho hai thao tác và mọi luật đã gặp |
| Kẹt ở một màn | Nút "Qua màn này" trong bảng tạm dừng |

## 11. Điều khiển và giao diện

| Thao tác | Ngón tay | Chuột | Bàn phím | Tay cầm |
|---|---|---|---|---|
| Đưa diều | Rê ở đâu cũng được | Di chuột, không cần giữ nút | Phím mũi tên hoặc WASD | Cần trái |
| Buông dây | Nhấc tay ra | Bấm chuột | Phím cách | Bấm một nút |
| Lái thuyền | Rê sang hai bên | Đưa chuột sang hai bên | Trái, phải | Cần trái |
| Tạm dừng | Nút ở góc phải | Nút ở góc phải | Esc | – |

![Trên điện thoại: thẻ luật, đang chơi, xong màn, bản đồ.](img/giao-dien.jpg)

- **Lúc chơi,** màn hình chỉ có tên con vật, số sợi dây còn lại và một dòng đếm. Mọi thứ khác nằm trong cảnh.
- **Bản đồ** xếp tám dải trời, mỗi dải ba màn kèm số ngọn lửa đã có. Ai muốn xem trước có thể mở hết các màn.
- **Bảng tạm dừng** có mức trợ giúp, độ nhạy tay, âm thanh, mức hình, chơi lại và qua màn.
- Game tự dừng khi chuyển sang tab khác, tự hạ mức hình khi máy yếu, và lưu tiến độ trong trình duyệt.

## 12. Phạm vi

| | Bản chơi thử |
|---|---|
| Vùng trời | 8 |
| Màn chơi | 24 |
| Luật chơi | 16 |
| Con vật có vai trong màn chơi | 13 |
| Ngọn lửa | 72 |
| Mức trợ giúp | 3 |
| Nhạc | 6 bản |
| Chế độ thêm | Thả diều tự do, đổi trời tuỳ thích, sau khi xem hết chuyện |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 13. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Chỗ sáng | Nơi cần đưa diều tới, luôn vẽ bằng một vòng vàng |
| Loé trắng | Lúc con vật sáng trắng lên, báo sắp nhảy |
| Buông | Thả lỏng dây diều trong chốc lát để dây không đứt |
| Sợi dây | Dây diều bện từ ba sợi, mỗi lần quá tay thì đứt một sợi |
| Ngọn lửa | Điểm của một màn, từ một đến ba; làm đèn thuyền sáng hơn |
| Vùng trời | Một chặng gồm ba màn, có màu trời và điều học riêng |
| Thẻ luật | Tấm thẻ có hình động, hiện khi gặp một luật lần đầu |
| Cá Ông | Tên dân chài gọi cá voi, loài cá họ tin là cứu người đi biển |
| Cây bẹo | Cây sào ở chợ nổi miền Tây, người bán treo hàng lên cho khách ở xa nhìn thấy |
| Vũ Môn | Cổng nước trong truyện xưa, con cá chép nào nhảy qua được thì hoá rồng |
| Cầu Ô Thước | Cầu do đàn quạ và chim khách kết lại cho Ngưu Lang và Chức Nữ gặp nhau mỗi năm một lần |
