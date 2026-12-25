# Ợ! Cá lớn nuốt cá bé

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/o-ca-lon-nuot-ca-be](https://tuannor.github.io/o-ca-lon-nuot-ca-be/)

![Rồng ngậm Voi, Voi ngậm Lợn, cứ thế lồng vào trong. Trong cùng là Tép Riu.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố xây combo. Bạn là Tép Riu, con tép bé nhất sông, kẹt trong bụng một con cá. Muốn ra ngoài thì phải làm cho con cá ấy ợ.
- **Người chơi làm gì:** giật những cái đuôi thò xuống từ cổ họng để con vật rơi vào bụng, cho con to nuốt con nhỏ thành một tổ lồng nhau, rồi bấm Ợ.
- **Bài toán chính:** mỗi lớp bụng nhân đôi mọi thứ bên trong, lồng vừa cỡ thì nhân nhiều hơn. Lượt kéo và chỗ nằm đều có hạn, nên lúc nào cũng phải chọn giữa nuốt ngay và chờ con vừa cỡ.
- **Bản chơi thử:** 9 vật chủ, 34 loài để giật, 25 bảo bối, 40 thế câu đố và một chế độ đi mãi.
- **Nền tảng:** trình duyệt máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố, xây combo; mỗi chuyến đi một khác, thua thì đi lại từ đầu |
| Góc nhìn | 2D, nhìn thẳng vào trong bụng vật chủ |
| Người chơi mục tiêu | Người thích tự tìm ra combo của mình trong những ván ngắn; người chơi phổ thông thích hình ngộ nghĩnh |
| Thời lượng một chuyến | Nhắm tới 12–20 phút, nghỉ lúc nào cũng được, mở lại là chơi tiếp |
| Game tham chiếu | *Balatro* (tự xây combo để đuổi theo mục tiêu tăng dần), *Patrick's Parabox* (vật này nằm trong vật kia) |

**Nguồn cảm hứng.** Câu "cá lớn nuốt cá bé" ai cũng biết, và nó thường được kể từ phía con cá lớn. Game kể lại từ phía con bé nhất. Hình ảnh lấy từ tranh khắc gỗ dân gian Đông Hồ: mảng màu phẳng, nét than dày, giấy điệp.

**Điểm khác.** Combo ở đây không phải một hàng bài mà là một hình nhìn thấy được: bụng trong bụng trong bụng. Nhìn vào con ngoài cùng là đọc được cả phép tính.

### Cảm giác của người chơi (Player Fantasy)

**Bạn là kẻ bé nhất, và chính vì bé nhất, nằm sâu nhất, bạn được nhân lên nhiều nhất.** Tự tay lồng một tổ thật khéo, bấm nút, rồi nghe nó ợ một phát rung cả màn hình.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Lồng nhau là sức mạnh** | Điểm sinh ra từ hình cái bụng nằm trong cái bụng | Tính năng không khiến người chơi nghĩ lại cách lồng thì bỏ |
| **Giật đuôi mới biết con gì** | Vui kiểu mở quà, nhưng mỗi loài có một cái đuôi riêng nên càng chơi càng đoán trúng | Phần thưởng ngẫu nhiên mà người chơi không học được gì từ nó thì bỏ |
| **Buồn cười trước, tính toán sau** | Người chưa hiểu điểm số vẫn thấy vui | Người ngoài xem mười giây mà không cười thì làm lại |

**Game không có:** mua bán bằng tiền thật, đồng hồ đếm ngược, phần thưởng ép quay lại mỗi ngày; máu me hay cảnh tiêu hoá, vì con nào nằm trong bụng nhau cũng vẫn sống khoẻ và ngáp dài.

## 4. Vòng chơi chính

```
 Giật một cái đuôi ──► Con vật rơi xuống ──► Cho con to nuốt con nhỏ ──► Ợ! ──► Đủ sức: được ợ ra ngoài
      ▲                                              │                  │
      └────────── còn lượt kéo, chờ con vừa cỡ ◄─────┴── chưa đủ sức ◄──┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Giật đuôi | Chọn một trong ba cái đuôi, tốn một lượt kéo | Hồi hộp, đoán già đoán non |
| Lồng | Thả con nhỏ vào con to, không tốn lượt, nhả ra được | Tính toán, tham thêm một lớp nữa |
| Ợ | Bấm nút, xem từng lớp bụng nhân lên | Nín thở, rồi đắc ý |
| Thoát | Bay ra khỏi mồm vật chủ, hô "TỰ DO!" | Nhẹ người được đúng một giây |
| Bị nuốt tiếp | Con cá ấy hoá ra đang nằm trong bụng một con to hơn | Bật cười, muốn thử tiếp |

Hết lượt kéo mà không lồng thêm được và vẫn chưa đủ sức, Tép ra bằng **lối dưới**. Hết chuyến.

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Vừa khít và căng bụng | Lồng nhau là sức mạnh | Cùng mấy con vật, lồng khác nhau ra điểm khác hẳn |
| Mỗi vật chủ một luật riêng | Lồng nhau là sức mạnh | Buộc bỏ thói quen lồng cũ, tìm cách lồng mới |
| Sổ Đuôi | Giật đuôi mới biết con gì | Biến may rủi thành hiểu biết giữ mãi qua các chuyến |
| Cóc Nhả Của | Giật đuôi mới biết con gì | Mở quà mà được quyền dừng, tỉ lệ mất ghi sẵn trên nút |
| Cảnh ợ nhìn từ trong ra ngoài | Buồn cười trước, tính toán sau | Vừa là phần thưởng, vừa là lời giải thích điểm |
| Lối dưới | Buồn cười trước, tính toán sau | Thua cũng là một câu đùa |

## 6. Hệ thống

### 6.1 Giật đuôi

- Ba cái đuôi thò xuống từ cổ họng. Giật một cái là một con rơi vào bụng và mất một lượt kéo.
- Loài chưa gặp bao giờ thì thẻ trên đuôi ghi dấu hỏi. Gặp rồi thì thẻ ghi tên và cỡ.
- **Đuôi vàng:** khách quý, chỉ ở lại một màn. Mỗi cái đuôi có 5% là đuôi vàng, tính từ vật chủ thứ hai, và chơi đủ lâu trong một màn thì chắc chắn gặp.
- **Ăn no rồi mới rơi:** có con rơi xuống đã ngậm sẵn con khác trong bụng. Dấu hiệu là cái đuôi run run.
- **Cù họng:** mỗi màn hai lần, đổi cả ba đuôi. Đuôi vàng thì ở lại.
- **Đầu voi đuôi chuột:** đuôi Voi giống hệt đuôi Chuột. Ai thuộc đuôi rồi vẫn có lúc giật mình.

### 6.2 Nuốt và nhả

- Con to nuốt được con nhỏ hơn nó, miễn là bụng còn chỗ. Mỗi con có một **sức chứa** riêng.
- Nuốt không tốn lượt, và nhả ra được cho tới lần giật đuôi hoặc lần ợ kế tiếp. Người chơi được thử thoải mái trước khi quyết.
- Bụng vật chủ có số **chỗ nằm** cố định. Hết chỗ thì con mới không có chỗ rơi, nên nuốt cũng là cách dọn chỗ.

### 6.3 Sức ợ

Tính từ trong ra ngoài, mỗi cái bụng một lần:

> **Sức ợ của một bụng = (hơi của nó + sức ợ của những con bên trong) × số nhân**

| Điều kiện của cái bụng | Số nhân |
|---|---|
| Có con nằm trong | ×2 |
| **Vừa khít:** to hơn con bên trong đúng 1 cỡ | cộng thêm 1 |
| **Căng bụng:** đã đủ sức chứa | cộng thêm 1 |
| Tài lẻ và bảo bối | cộng thêm tuỳ món, vài món nhân đôi cả phát ợ |

**Ví dụ.** Cùng bốn con: Tép (2 hơi), Nòng Nọc (cỡ 1, 2 hơi), Cá Rô (cỡ 2, 3 hơi), Ếch (cỡ 3, 4 hơi).

| Cách lồng | Phép tính | Sức ợ |
|---|---|---|
| Nhét cả ba vào bụng Ếch | (4 + 2 + 2 + 3) × 4 | **44** |
| Tép vào Nòng Nọc, vào Cá Rô, vào Ếch | (2 + 2) × 4 = 16; (3 + 16) × 3 = 57; (4 + 57) × 3 | **183** |

Chỉ tổ có Tép bên trong mới ợ được. Ợ mà chưa đủ sức thì điểm vẫn giữ, cả tổ bay ra ngoài, Tép rơi lại xuống bụng và làm tổ mới bằng số lượt còn lại.

### 6.4 Tiếng ợ

Đây là khoảnh khắc cả game dồn về. Bấm Ợ, máy quay chui thẳng vào trong cùng, nơi Tép ngồi với vẻ mặt chán đời, rồi lùi dần ra từng lớp bụng. Mỗi lớp, hơi cộng vào, con dấu số nhân đóng "cộp", tiếng cao dần. Tới lớp ngoài cùng thì im một nhịp, rồi **Ợ**. Người chơi vừa xem phần thưởng, vừa thấy tận mắt điểm từ đâu ra. Cảnh này chạm để tua nhanh, và chỉnh được tốc độ trong phần cài đặt.

![Bấm Ợ: máy quay bắt đầu từ Tép ở trong cùng rồi lùi ra từng lớp bụng, tới lớp cuối thì ợ.](img/tieng-o.jpg)

### 6.5 Các con vật

Mỗi con có cỡ, hơi, sức chứa và một tài lẻ ngắn đủ nhớ sau một lần đọc. 22 loài có sẵn từ đầu, số còn lại mở dần.

#### Thường

| Con vật | Cỡ | Hơi | Chứa | Tài lẻ |
|---|---|---|---|---|
| Nòng Nọc | 1 | 2 | 1 | Không có, chỉ để lồng |
| Kiến | 1 | 1 | 1 | +3 hơi cho mỗi con Kiến khác nằm cùng bụng. |
| Cá Rô | 2 | 3 | 2 | Không có, chỉ để lồng |
| Thằn Lằn | 2 | 3 | 1 | Kéo lần đầu chỉ đứt cái đuôi, không mất lượt. |
| Ếch | 3 | 4 | 3 | Không có, chỉ để lồng |
| Chuột | 3 | 4 | 2 | Nằm một mình một bụng thì +8 hơi. |
| Rắn | 4 | 4 | 1 | Nuốt được cả con bằng cỡ, hoặc to hơn nó 1 cỡ. |
| Gà Mái | 4 | 5 | 3 | Cứ 3 lượt kéo lại đẻ 1 Trứng vào bụng mình, nếu còn chỗ. |
| Lợn | 5 | 6 | 3 | Trong bụng có ai thì mỗi lượt kéo lại +2 hơi. |

#### Ít gặp

| Con vật | Cỡ | Hơi | Chứa | Tài lẻ |
|---|---|---|---|---|
| Đom Đóm | 1 | 1 | 1 | +1 hơi cho mỗi lớp bụng bọc bên ngoài. |
| Muỗi | 1 | 1 | 1 | Vào bụng ai là hút hết hơi của con đó về mình. |
| Cua | 2 | 2 | 1 | Kẹp: mỗi con Cua làm bụng chứa nó nhân thêm 1. |
| Ốc Sên | 2 | 2 | 1 | Cõng nhà: cái vỏ nhân đôi thêm một lần. |
| Cá Nóc | 2 | 3 | 1 | Phồng: nằm bụng nào thì bụng đó coi như căng. |
| Cá Chép | 3 | 3 | 2 | Ợ ra từ trong 5 lớp bụng trở lên thì hoá Rồng. |
| Mèo | 4 | 4 | 2 | Mèo là chất lỏng: vào bụng nào, chứa con nào cũng vừa khít. |
| Lươn | 4 | 3 | 1 | Trơn tuột: ợ xong lại trượt xuống bụng, mỗi lần nhỏ đi 1 cỡ. |
| Cáo | 4 | 4 | 2 | Mượn oai: bị con to hơn mình từ 3 cỡ nuốt thì nhân thêm 3. |
| Chó Cứu Hộ | 5 | 5 | 2 | Ngậm thẳng Tép trong bụng thì nhân thêm 4. |
| Bồ Nông | 6 | 7 | 6 | Túi rộng sáu chỗ: cứ 2 con trong túi thì nhân thêm 1. |
| Trăn | 6 | 7 | 1 | Siết: tính từ nó vào trong, cứ 2 lớp bụng thì nhân thêm 1. |
| Cá Sấu | 7 | 10 | 4 | Rơi xuống đã có sẵn 1 hòn Sỏi trong bụng. |

#### Hiếm

| Con vật | Cỡ | Hơi | Chứa | Tài lẻ |
|---|---|---|---|---|
| Ễnh Ương | 3 | 4 | 2 | Nuốt con nào cũng phình thêm 1 cỡ và nhân thêm 1. |
| Cóc Tía | 3 | 3 | 2 | Được ợ ra thì cho thêm 3 lượt kéo, mỗi màn một lần. |
| Nhồng | 4 | 3 | 1 | Nhại: con nhiều điểm nhất nằm cùng bụng được tính thêm lần nữa. |
| Khỉ | 5 | 5 | 2 | Bắt chước: cộng thêm số nhân lớn nhất của con nó đang nuốt. |
| Bò | 6 | 9 | 3 | Nhai lại: mọi thứ trong bụng được tính hai lần. |
| Hổ | 7 | 12 | 2 | Chúa rừng: ngoài tổ không còn ai thì nhân thêm 3. |
| Voi | 8 | 16 | 4 | Đầu voi đuôi chuột: nhìn đuôi cứ tưởng Chuột. |
| Cá Voi | 8 | 14 | 6 | Rơi xuống là hút hết con cỡ 1, 2 nằm ngoài, mỗi con nhân thêm 1. |

#### Huyền thoại

| Con vật | Cỡ | Hơi | Chứa | Tài lẻ |
|---|---|---|---|---|
| Rồng | 9 | 25 | 3 | Nhân thêm 1 cho mỗi loài khác nhau trong bụng. |
| Tỳ Hưu | 9 | 5 | không đáy | Chỉ ăn không nhả: hơi con nó ăn cộng cho Tép suốt chuyến. |
| Rắn Nuốt Đuôi | 9 | 9 | 1 | Nuốt cả chính mình: số nhân nhân với chính nó, ×3 thành ×9. |
| Thao Thiết | 9 | 12 | 9 | Rơi xuống là nuốt sạch con nằm ngoài, tự lồng từ bé tới to. |

### 6.6 Thực đơn và các lối lồng

**Thực đơn** là danh sách những con sẽ rơi xuống trong cả chuyến. Người chơi chọn một thực đơn lúc đầu, rồi thêm bớt ở chợ. Đồng Quê có sẵn, ba thực đơn kia mở dần.

| Thực đơn | Lối chơi gợi ý | Bảo bối cho sẵn |
|---|---|---|
| Đồng Quê | Đủ cỡ từ bé tới vừa, dễ lồng cho vừa khít. | Khăn Ăn |
| Hang Sâu | Toàn bụng chật: mỗi bụng một con, lồng thật sâu. | Áo Bó |
| Ổ Kiến | Đông con nhỏ, nhét cả đàn vào một bụng. | Gia Phả |
| Ao Cóc | Ợ nhỏ, ợ nhiều, phát sau mạnh hơn phát trước. | Nước Có Ga |

Có sáu lối lồng, mỗi lối dựa vào một nhóm con và bảo bối khác nhau:

| Lối | Cách thắng | Con và bảo bối hợp |
|---|---|---|
| Lồng sâu | Nhiều lớp, mỗi bụng một con | Rắn, Lươn, Trăn, Đom Đóm; Thước Dây, Áo Bó, Cái Thang |
| Cả đàn | Ít lớp, mỗi bụng thật đông | Kiến, Bồ Nông, Cá Voi; Quần Thun, Mâm Cỗ, Kiến Chúa |
| Ủ men | Lồng sớm rồi để đấy cho hơi lớn dần | Lợn, Gà Mái; Men Rượu, Đồng Hồ Cát |
| Ợ liên tiếp | Ợ nhỏ nhiều lần, lần sau mạnh hơn lần trước | Cóc Tía, Lươn; Nước Có Ga, Khăn Ăn, Kẹo Bạc Hà |
| Nhại lại | Một con mạnh được tính nhiều lần | Nhồng, Khỉ, Bò, Rắn Nuốt Đuôi |
| Nuôi Tép | Dồn hết hơi cho kẻ nằm trong cùng | Chó Cứu Hộ, Muỗi, Tỳ Hưu; Cơm Nắm, Vảy Vàng, Gương Soi |

### 6.7 Ba giây tự do

Giữa hai cái bụng, Tép được ở ngoài đúng "ba giây". Cái mồm kế tiếp há sẵn đứng chờ rất lịch sự, không đếm giờ. Ở đó có một phiên chợ, tiêu bằng **vảy**.

| Quầy | Bán gì |
|---|---|
| Bạn đường | Ba con để rủ vào thực đơn |
| Bảo bối | Hai món, tác dụng suốt chuyến, túi đựng tối đa 5 món |
| Việc bếp | Hai việc, sửa hẳn một con trong thực đơn |
| Ăn ớt | Lấy vảy ngay, đổi lại màn sau khó hơn |
| Cóc Nhả Của | Trả 3 vảy để chọc bụng cóc. Lấy món nó ợ ra, hoặc nhét lại chọc tiếp để có món quý hơn |

Vảy kiếm được khi thoát: 4 vảy mỗi vật chủ, thêm 2 nếu là trùm; mỗi lượt kéo còn thừa được 1 vảy, tối đa 5; ợ vượt xa mục tiêu được thêm tối đa 5. Chơi gọn và chơi mạnh đều có thưởng.

**Cóc Nhả Của** có bốn bậc quà. Chọc tiếp thì cóc có thể nuốt mất món đang cầm, tỉ lệ ghi ngay trên nút: 20%, 35%, rồi 50%.

| Việc bếp | Giá | Tác dụng |
|---|---|---|
| Tẩm Bổ | 3 | Một con được +4 hơi. |
| Cho Nghỉ | 3 | Bỏ một con khỏi thực đơn. |
| Nhân Đôi | 5 | Thêm một con y hệt vào thực đơn. |
| Nhịn Ăn | 3 | Một con nhỏ đi 1 cỡ (bé nhất là cỡ 1). |
| Vỗ Béo | 4 | Một con to thêm 1 cỡ (to nhất là cỡ 9). |
| Nong Bụng | 4 | Bụng một con chứa thêm được 1 con. |
| Khâu Bụng | 3 | Bụng một con chứa bớt đi 1 con, cho dễ căng. |

| Ớt | Được ngay | Đổi lại |
|---|---|---|
| Ớt Chỉ Thiên | 5 vảy | Màn sau bớt 2 lượt kéo. |
| Ớt Hiểm | 5 vảy | Màn sau cần sức ợ cao gấp rưỡi. |
| Ớt Chuông | 4 vảy | Màn sau bớt 1 chỗ nằm. |
| Ớt Xiêm | 3 vảy | Màn sau không cù họng được. |
| Ớt Bột | 3 vảy | Màn sau cay mờ mắt: đuôi không đề tên. |

![Ba giây tự do: phiên chợ trước mồm vật chủ kế tiếp, và Cóc Nhả Của.](img/cho.jpg)

### 6.8 Bảo bối

| Bảo bối | Giá | Tác dụng |
|---|---|---|
| Cơm Nắm | 3 | Tép +6 hơi. |
| Lông Gà | 3 | Mỗi màn được cù họng thêm 2 lần. |
| Quần Thun | 4 | Bụng nào chứa được từ 2 con trở lên thì chứa thêm 1 con. |
| Khăn Ăn | 4 | Ợ xong được thêm 1 lượt kéo (mỗi màn tối đa 4). |
| Phao Bơi | 4 | Tép có chỗ riêng trên phao, khỏi chiếm chỗ ai. |
| Ống Bơ | 4 | Mỗi lượt kéo còn thừa đổi được thêm 1 vảy. |
| Ruột Thừa | 5 | Dạ dày rộng thêm 1 chỗ nằm. |
| Găng Tay | 5 | Cứ 4 lượt kéo thì có 1 lượt không tính. |
| Kẹo Bạc Hà | 6 | Lần ợ đầu tiên của mỗi màn mạnh gấp đôi. |
| Gia Phả | 4 | Trong tổ, con nào có họ hàng cùng loài thì +3 hơi. |
| Vảy Vàng | 4 | Cứ mỗi 4 vảy còn giữ trong túi, Tép +2 hơi. |
| Đói Meo | 4 | Con nào bị nuốt mà bụng rỗng thì +3 hơi. |
| Đèn Pin | 5 | Soi được đuôi nào ngậm gì. Con ăn no sẵn cũng hay gặp hơn. |
| Gương Soi | 5 | Bụng nào ngậm thẳng Tép thì số nhân gấp đôi. |
| Kiến Chúa | 5 | Đầu màn có sẵn 1 con Kiến; cứ 4 lượt kéo lại thêm 1 con. |
| Thước Dây | 6 | Vừa khít nhân thêm 2 thay vì 1. |
| Áo Bó | 6 | Bụng chỉ có đúng 1 con thì nhân thêm 1. |
| Mâm Cỗ | 6 | Căng bụng: trong bụng có mấy con thì nhân thêm bấy nhiêu. |
| Men Rượu | 6 | Mỗi lượt kéo, con nào đang bị nuốt thì +1 hơi. |
| Nước Có Ga | 6 | Trong một màn, phát ợ thứ hai gấp đôi, thứ ba gấp ba… |
| Mâm Ngũ Quả | 6 | Cả tổ không trùng loài nào thì ợ mạnh gấp đôi. |
| Răng Khểnh | 6 | Trong tổ có con từ cỡ 7 trở lên thì ợ mạnh gấp đôi. |
| Lưỡi Câu Vàng | 7 | Đầu màn luôn có sẵn 1 cái đuôi vàng. |
| Đồng Hồ Cát | 7 | Tép nằm trong tổ càng lâu, ợ càng mạnh: +20% mỗi lượt kéo. |
| Cái Thang | 8 | Từ Tép ra, 4 lớp liền nhau đều vừa khít thì ợ mạnh gấp đôi. |

### 6.9 Sổ Đuôi

Sổ ghi lại mọi cái đuôi đã giật, bảo bối đã dùng, vật chủ đã thoát và kỷ lục. Sổ không mất khi thua. 25 con vật, bảo bối và thực đơn mới mở ra bằng những việc cụ thể như "ợ một tổ sâu 5 lớp" hay "thoát một màn mà còn thừa 5 lượt kéo". Mỗi mốc là một gợi ý: thử lồng kiểu này xem.

## 7. Tiến trình và độ khó

### 7.1 Chín vật chủ

Vật chủ đầu tiên không có trò gì; từ vật chủ thứ hai, mỗi cái bụng có một luật riêng. Cả chuyến có 114 lượt kéo.

| # | Vật chủ | Chỗ nằm | Lượt kéo | Sức ợ cần | Luật riêng | Điều người chơi học được |
|---|---|---|---|---|---|---|
| 1 | Cá Cờ | 5 | 8 | 60 | Bụng hiền, không có trò gì. Tha hồ mà lồng. | Lồng nhau thì nhân, vừa khít thì nhân thêm |
| 2 | Ếch | 6 | 10 | 250 | Lưỡi dính: cứ 3 lượt kéo lại đớp thêm 1 con nhỏ rơi xuống. | Chỗ nằm là của hiếm; con rơi thêm là quà hay là rác tuỳ mình |
| 3 | Rắn | 6 | 10 | 500 | Bụng ống: chỉ nuốt được con sát bên. Con mới chen vào đâu cũng được. | Thứ tự rơi xuống cũng là một câu đố |
| 4 | Cú Mèo | 6 | 11 | 3.600 | Tối om: đuôi không đề tên. Con nào cũng hay ăn vụng trước khi rơi. | Mình đã thuộc mặt từng cái đuôi chưa |
| 5 | Bò Vàng (trùm) | 8 | 15 | 20.000 | Cứ 2 lượt kéo khép 1 chỗ nằm, chật quá có đứa bị văng. Ợ là mở hết. | Có lúc phải chịu ợ sớm |
| 6 | Cá Sấu | 6 | 12 | 26.000 | Nuốt sỏi: cứ 2 lượt kéo lại rơi 1 hòn Sỏi không có hơi. | Thứ vô dụng vẫn có ích: Sỏi làm căng bụng |
| 7 | Cá Voi | 8 | 16 | 48.000 | Thuỷ triều: cứ 3 lượt kéo, con nào bụng rỗng nằm ngoài là trôi. | Phải cho ai cũng ngậm một con |
| 8 | Rồng (trùm) | 8 | 15 | 140.000 | Lửa ruột: nằm đúng chỗ lửa là chín, hơi gấp ba, hết nuốt được ai. | Mối nguy thành công cụ: đẩy con nhỏ vào lửa, kéo con to ra |
| 9 | Bạn (trùm) | 7 | 17 | 200.000 | Lộn ruột: con NHỎ mới nuốt được con TO, kể cả Tép. | Mọi thói quen lồng to dần giờ phải làm ngược |

Chín cái bụng nối thành một chuỗi: cá cờ bị ếch đớp, ếch nhảy vào mồm rắn, cú gắp rắn đi, cú ngủ trong đống rơm thì bò ăn rơm, bò xuống sông uống nước thì gặp cá sấu, sông chảy ra biển có cá voi, cá voi nhảy lên khoe bụng thì rồng bay ngang. Rồi rồng bay qua màn hình.

![Chín cái bụng, mỗi bụng một bảng màu và một hình khối riêng.](img/chin-bung.jpg)

### 7.2 Ba trùm

| Trùm | Ép người chơi điều gì | Cách gỡ |
|---|---|---|
| Bò Vàng | Bụng khép dần, chỗ nằm mỗi lúc một ít | Chịu ợ một phát chưa đủ sức để bụng mở lại |
| Rồng | Lửa liếm lần lượt từng chỗ, con bị chín không nuốt được ai nữa | Đẩy con nhỏ vào lửa lấy hơi gấp ba, kéo con to ra chỗ khác |
| Bạn | Mọi thứ lộn ngược, con nhỏ nuốt con to | Con to nhất nằm trong cùng, Tép nuốt sau chót |

**Cái bụng cuối cùng là của người đang chơi.** Khung màn hình hoá thành cái miệng. Tép Riu, kẻ suốt cả game ai cũng nuốt được, giờ nuốt được tất cả.

### 7.3 Độ cay

Dành cho người đã thạo: thắng ở mức đang có thì mở mức kế tiếp.

| Độ cay | Thay đổi, cộng dồn với các mức dưới |
|---|---|
| Không cay | Chuyến đi bình thường. |
| Cay 1 | Vật chủ nào cũng cần sức ợ cao gấp rưỡi. |
| Cay 2 | Thoát mỗi màn được ít đi 1 vảy. |
| Cay 3 | Không được cù họng nữa. |
| Cay 4 | Ba vật chủ trùm bớt 3 lượt kéo. |
| Cay 5 | Sức ợ cần đạt cao gấp ba chuyến bình thường. |

### 7.4 Hai chế độ khác

- **Thế Bụng:** 40 câu đố bày sẵn các con vật, chỉ được ợ một lần. Lồng càng khéo càng nhiều sao, ba sao là cách lồng tốt nhất. Mỗi thế dạy một mẹo dùng lại được trong chuyến chính.
- **Không Đáy:** mở sau lần thắng đầu tiên. Vật chủ ngẫu nhiên, mục tiêu tăng mãi, đi được bao xa thì đi.

### 7.5 Kết quả thử trên máy

Ba người chơi giả lập chơi trọn chuyến ở độ khó thường, với những con vật và bảo bối mở sẵn từ đầu.

| Cách chơi | Số chuyến | Thắng | Nhận xét |
|---|---|---|---|
| Vội: thấy nuốt được là nuốt | 40 | 0% | Không chuyến nào qua được Bò Vàng |
| Thường: biết chờ con vừa khít | 40 | 25% | Hay dừng ở nửa sau chuyến |
| Khéo: thử nhiều cách lồng rồi mới chọn | 24 | 88% | Trung bình 1,15 lần ợ mỗi vật chủ |

Cùng luật và cùng mức may rủi, cách lồng quyết định thắng thua. Cả 40 thế câu đố đều được máy giải để chắc chắn có lời giải và để đặt mốc sao.

## 8. Mỹ thuật và âm thanh

### 8.1 Phong cách

Tranh khắc gỗ Đông Hồ biết ợ: mảng màu phẳng in lệch nét, viền than dày, đổ bóng bằng nét khắc chứ không chuyển màu.

- **Con nào cũng là một cái bụng tròn** có ô cửa nhìn thấu bên trong. Người chơi đọc cả tổ bằng mắt, không cần mở bảng.
- **Mỗi loài một cái đuôi riêng**, tô đen vẫn nhận ra. Trừ Voi và Chuột, cố ý vẽ giống nhau.
- **Hai màu có nghĩa cố định:** vàng kim là đuôi vàng, đỏ con dấu là số nhân và nút Ợ.
- **Con ở trong bụng vẫn sống:** nhìn quanh, ngáp, vẫy tay. Riêng Tép lúc nào cũng mặt chán đời.

### 8.2 Ý đồ của chín cái bụng

| Bụng | Cảm xúc | Màu | Hình khối |
|---|---|---|---|
| Cá Cờ | Tò mò, ấm | Hồng sen, vàng nhạt | Vòng cung nhỏ, bong bóng |
| Ếch | Ngộ nghĩnh | Lá mạ, xanh gỉ đồng | Lá sen, lưỡi cuộn |
| Rắn | Chật chội | Vàng hoè, đỏ son | Ruột uốn khúc, vảy |
| Cú Mèo | Bí ẩn | Chàm đậm, trắng trăng | Lông vũ, mắt sáng, sao |
| Bò Vàng | Bề thế, bị ép dần | Nâu đất, kem, màu rơm | Các ngăn dạ dày, cọng rơm |
| Cá Sấu | Đầm lầy, được nghỉ | Xanh rêu, cam đất | Sỏi, rễ cây, răng |
| Cá Voi | Mênh mông | Lam biển, trắng điệp | Sóng lớn, xương sườn khổng lồ |
| Rồng | Rực và căng | Đỏ son, vàng, than | Mây lửa, vảy rồng |
| Bạn | Lộn ngược, rợn mà buồn cười | Âm bản: nền than, nét trắng | Bản khắc đảo màu, viền màn hình thành môi và răng |

Tám cái bụng đầu đầy màu sắc, tới cái bụng cuối thì cả màn hình đột ngột hoá âm bản. Thông điệp nằm trong chính hình ảnh ấy: ai cũng đang nằm trong bụng một thứ to hơn mình, kể cả người đang cầm máy.

### 8.3 Nhạc

Nhạc hề chèo pha funk, như có anh hề đang nhảy trong ruột: mõ, sênh tiền, trống đế, trống cơm, sáo trúc, đàn nhị, đàn nguyệt, đàn tranh, thêm bass bấm ngón và vỗ tay cho ra chất funk. Trong bụng, mỗi bản có ba lớp phát cùng lúc: **tổ của Tép càng nhiều lớp, nhạc càng thêm bè**. Ợ xong thì nhạc rút về lớp nền.

| Dùng ở | Tính cách | Nhịp mỗi phút |
|---|---|---|
| Màn mở đầu và chợ | Đủ bè, thong thả | 100 |
| Cá Cờ, Ếch | Nhảy nhót, mời gọi | 116 |
| Rắn, Cú Mèo | Rón rén | 92 |
| Cá Sấu, Cá Voi | Rộng, có sóng | 58 |
| Bò Vàng | Ục ịch, bị ép | 80 |
| Rồng | Hai đoạn, đoạn sau đổi hẳn | 132 |
| Bạn | Mọi chất liệu đảo ngược, đoạn hai sang nhịp 7/8 | 126 |
| Cái kết | Ấm, bình minh trên sông | 76 |

### 8.4 Tiếng động

| Lúc | Tiếng |
|---|---|
| Giằng đuôi | Cao su kéo giãn, căng dần, rồi "póc" khi đuôi bung |
| Nuốt | "Ực", con to thì trầm hơn |
| Vừa khít | "Póc" kèm chuông mõ sáng |
| Cộng hơi, đóng dấu | "Tạch" cao dần, rồi trống và mõ |
| Ợ | Năm cỡ, từ ợ con con tới ợ động đất, theo sức ợ |

## 9. Hướng dẫn người chơi

Không có trang luật dài. Vật chủ đầu tiên dạy từng việc một, bằng lời của chính Tép:

1. **Giật thử một cái đuôi.** "Có cái đuôi thò xuống kìa, kéo thử một phát đi!"
2. **Chui vào bụng Cá Rô rồi ợ.** Người chơi ợ được phát đầu tiên gần như ngay lập tức, tuy chưa đủ sức.
3. **Chờ con vừa cỡ.** Tép tự cản: "Khoan chui vội, chờ con hơn tôi đúng một cỡ!"
4. **Chen thêm một con vào giữa.** Đây là lúc hiểu ra trò chơi: thêm một lớp ở giữa thì mọi lớp ngoài đều lớn theo.

Ở mỗi vật chủ mới, Tép nói một câu về luật và một câu mẹo. Chuyến đầu tiên mà thua ngay vật chủ đầu thì được làm lại tại chỗ. Phiên chợ đầu tiên chỉ bày hai quầy cho dễ nhìn. Người chơi bỏ qua hoặc học lại phần hướng dẫn lúc nào cũng được.

## 10. Điều khiển và giao diện

| Việc | Máy tính | Điện thoại |
|---|---|---|
| Giật đuôi | Bấm hoặc kéo đuôi, phím 1, 2, 3 | Chạm hoặc kéo đuôi |
| Cho nuốt | Kéo con nhỏ thả vào con to | Kéo thả, hoặc chạm con nhỏ rồi chạm con to |
| Ợ | Nút Ợ, phím cách | Nút Ợ |
| Nhả ra | Phím Z | Nút Nhả ra |
| Cù họng | Phím Q | Nút Cù họng |
| Tạm dừng | Esc | Nút góc trên |

- Nút Ợ luôn hiện sức ợ của tổ hiện tại và còn thiếu bao nhiêu, nên không ai phải tự nhẩm.
- Trên máy tính, cột bên phải viết ra từng dòng phép tính của tổ đang chọn.
- Cài đặt có nhạc và tiếng động chỉnh riêng, tốc độ cảnh ợ, giảm rung và chữ to.

![Trên điện thoại: màn mở đầu, trong bụng Rắn, phiên chợ, Sổ Đuôi.](img/dien-thoai.jpg)

## 11. Phạm vi

| Hạng mục | Trong bản chơi thử |
|---|---|
| Vật chủ | 9, trong đó 3 trùm |
| Con vật để giật | 34 loài |
| Bảo bối | 25 món |
| Chợ | Bạn đường, bảo bối, 7 việc bếp, 5 loại ớt, Cóc Nhả Của |
| Chế độ | Đi một chuyến, Thế Bụng (40 câu đố), Không Đáy |
| Độ khó | Thường và 5 mức cay |
| Nhạc | 8 bản |
| Lưu | Tự lưu trên máy sau mỗi thao tác |

### Cái kết

Con rồng cuối cùng nằm gọn trong bụng Tép. Tép ợ một tiếng bé xíu, rồi cả màn hình rung, Tép văng ra dính lên mặt kính, nhìn người chơi, vẫy tay: "Cảm ơn nhé."

## 12. Thuật ngữ

| Từ | Nghĩa |
|---|---|
| Vật chủ | Con đang chứa Tép và cả đám trong bụng nó, mỗi vật chủ là một màn |
| Tổ | Một con vật cùng tất cả những gì lồng bên trong nó |
| Cỡ | Độ lớn, từ 0 (Tép) tới 9 |
| Hơi | Điểm gốc của một con vật |
| Sức chứa | Số con nằm vừa trong một cái bụng |
| Vừa khít | Bụng to hơn con bên trong đúng 1 cỡ |
| Căng bụng | Bụng đã đủ sức chứa |
| Lượt kéo | Số lần được giật đuôi trong một màn |
| Cù họng | Đổi cả ba cái đuôi |
| Vảy | Tiền tiêu ở chợ |
| Bảo bối | Món đồ có tác dụng suốt chuyến |
