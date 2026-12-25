# Mì Dây Điện

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/mi-day-dien](https://tuannor.github.io/mi-day-dien/)

![Hai giờ sáng, đôi đũa của ông khổng lồ thò xuống phố, cuốn búi dây điện như cuốn mì.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game vật lý vui, chơi bằng một ngón tay. Hai giờ sáng, một ông khổng lồ đói meo nhìn xuống phố, tưởng búi dây điện là tô mì.
- **Người chơi làm gì:** cầm đôi đũa của ông. **Giữ để cuốn, buông để húp.** Dây buộc vào đâu thì thứ ở đó bay theo: biển hiệu, bồn nước, cả căn nhà ống.
- **Bài toán chính:** cuốn thêm chút nữa cho được miếng to, hay buông ngay trước khi quá sức mà tuột đũa?
- **Bản chơi thử:** 24 màn qua 4 khu phố, một cảnh kết và chế độ chơi mãi Phố Không Ngủ.
- **Nền tảng:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Vật lý, giải đố nhẹ, hài |
| Góc nhìn | 2D nhìn ngang, cả con phố nằm gọn trong màn hình |
| Người chơi mục tiêu | Người muốn thấy đã tay ngay miếng đầu, chơi vài phút lúc rảnh; người chơi kỹ có ba sao và chế độ chơi mãi |
| Thời lượng một màn | Khoảng 10 giây ở màn đầu, tới hơn một phút ở các màn cuối |
| Game tham chiếu | *Katamari Damacy* (gom từ món nhỏ tới món khổng lồ), *Cut the Rope* (sợi dây là câu đố), *Donut County* (nuốt cả khu phố mà vẫn dễ thương) |

**Nguồn cảm hứng.** Búi dây điện trên cột là hình ảnh ai sống ở phố Việt Nam cũng quen, và nhìn lâu thì nó giống một vắt mì thật. Từ đó có một luật duy nhất cho cả game: **cái gì dài cũng là mì.** Dây điện, dây phơi, dây đèn hội chợ, dây diều đều ăn được theo cùng một cách.

### Cảm giác của người chơi (Player Fantasy)

**Bạn to lớn, đói bụng và vụng về, đang cố ăn khuya sao cho cả phố không ai thức giấc.** Bạn cuốn một vòng, dây căng lên, đũa run bần bật, rồi buông tay: nguyên một căn nhà bay vào miệng.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Căng rồi húp** | Mọi việc đều nằm giữa lúc giữ tay và lúc buông tay | Tính năng cần thêm nút bấm thứ hai thì bỏ |
| **Dây nào cũng dẫn tới món gì đó** | Người chơi nhìn đường dây để tính trước miếng ăn | Món không nối vào dây thì chỉ là cảnh trang trí |
| **Tối đi mới thấy sao** | Ăn tới đâu đèn tắt tới đó, và bầu trời hiện ra | Phá phách mà không làm bầu trời đẹp hơn thì xếp sau |

**Game không có:** điểm nhân cộng dồn, quay thưởng, quà đăng nhập, quảng cáo hay mua bán; không có tên thương hiệu thật; không ai bị thương (người trong nhà bị nhổ chỉ ngơ ngác, rồi bung ô đáp xuống đất).

## 4. Vòng chơi chính

```
 Dò dây ──► Giữ để cuốn ──► Dây căng, đũa run ──► Buông hay cố? ──► Húp ──► Đũa khoẻ hơn
    ▲                                                  │                        │
    │                              cố quá thì tuột đũa, mất một giấc ngủ        │
    └──────────────────── tìm món to hơn, cho tới món chính ◄───────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Dò | Chạm nhẹ một sợi dây để biết nó nối tới món nào | Tò mò, tính toán |
| Cuốn | Giữ tay, dây trôi vào đầu đũa thành cuộn | Đã tay |
| Căng | Dây chuyển từ vàng sang đỏ, từng chốt trên cột bật "tưng" | Hồi hộp, tham |
| Húp | Buông tay, cả chùm vọt lên trời | Xả |
| Khoẻ lên | Sức đũa tăng, món to hơn giờ đã nhổ được | Muốn ăn tiếp |

Ăn được **món chính** là thắng màn. Món chính nằm trước mắt ngay từ đầu, nhưng đũa chưa đủ khoẻ để nhổ. Người chơi phải tự chọn ăn gì trước để lớn lên.

![Một miếng lớn: đũa kéo lên, hai căn nhà bật khỏi móng và dính vào cuộn mì.](img/nho-nha.jpg)

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Chỉ có giữ và buông | Căng rồi húp | Hiểu trong vài giây, chơi được bằng một ngón |
| Sức đũa và tuột đũa | Căng rồi húp | Có giới hạn thì lúc cố thêm mới hồi hộp |
| Húp sát nút | Căng rồi húp | Thưởng cho người dám giữ tới giây cuối |
| Dò dây | Dây dẫn tới món | Người chơi kỹ tính được cả miếng trước khi cắn |
| Dây ăn rồi là mất | Dây dẫn tới món | Ăn bừa thì tự cắt đường tới món chính |
| Đèn tắt theo miếng ăn | Tối đi mới thấy sao | Thấy ngay mình vừa làm đổi con phố |
| Bản đồ sao | Tối đi mới thấy sao | Mỗi màn thắng thêm sao vào một chòm sao |
| Hoá đơn và sổ nếm | Căng rồi húp | Kể lại bữa ăn bằng một câu đùa, để người chơi tò mò món kế tiếp |

## 6. Hệ thống

### 6.1 Cuốn và húp

- Đầu đũa có một **vòng đũa**. Mọi sợi dây nằm trong vòng đều bị cuốn cùng lúc.
- Dây chùng thì trôi vào rất nhanh. Dây căng thì kéo ngược lại và lôi thứ ở đầu kia.
- Rê tay ra xa một món thì món đó căng trước và bật trước. Đây là cách chọn thứ muốn nhổ khi một sợi dây nối hai món.
- Buông tay thì mọi thứ đã bứt ra bay vào miệng. Phần dây đã cuốn mất hẳn.

### 6.2 Sức đũa và tuột đũa

Mỗi màn bắt đầu với sức đũa **16**. Mỗi món chưa bứt ra kéo ngược lại một lực. Tổng lực vượt sức đũa quá **0,55 giây** thì tuột: cuộn mì bung ra, mọi thứ bật về chỗ cũ và phố mất một giấc ngủ.

> **Sức đũa cần có = Độ chắc của món ÷ 1,1** · **Ăn một món: sức đũa + độ bổ** · **Húp sát nút: sức đũa + độ bổ × 1,5**

*Húp sát nút* là buông tay khi đũa đã quá sức gần hết 0,55 giây đó. Người mới không cần biết tới nó; người giỏi dùng nó để ăn ít miếng hơn.

**Ví dụ (màn Karaoke Lúc Hai Giờ).** Quán karaoke có độ chắc 28, cần sức đũa khoảng 25,5. Ăn một nhà 3 tầng (bổ 4) và một nhà 4 tầng (bổ 5), đũa lên 16 + 4 + 5 = **25**, còn thiếu một chút. Nếu miếng nhà 3 tầng là miếng sát nút thì được 16 + 6 + 5 = **27**, và quán karaoke nằm trong tầm.

| Món | Độ chắc | Độ bổ | Ghi chú |
|---|---|---|---|
| Biển hiệu | 2,2 | 0,8 | Món khởi đầu, có mặt khắp nơi |
| Cục nóng máy lạnh | 3,2 | 1,1 | |
| Bồn nước | 6 | 2 | Nặng, đung đưa, quăng trúng gì là bật thứ đó |
| Nhà ống 2–5 tầng | 7–13,5 | 3–6,5 | Miếng lớn nhất trước món chính |
| Trạm điện | 8 | 2,5 | Ăn vào thì cả khúc phố hết điện giật |
| Món chính | 5–120 | thắng màn | Nhiều dây cùng nối vào |

### 6.3 Ba giấc ngủ và mặt trăng

| Giới hạn | Hiện trên màn hình | Mất khi nào |
|---|---|---|
| **Ba giấc ngủ** | Ba chữ Z góc trái | Tuột đũa, hoặc bứt nhầm một thứ cấm |
| **Đêm có hạn** | Mặt trăng đi ngang trời | Trăng lặn là sáng, bữa ăn kết thúc |

**Thứ cấm** là những thứ nhìn đã thấy thương: đèn học của bé Na, võng của cụ Tám, quầy tìm trẻ lạc, con trâu đang ngủ. Chúng treo chung dây với món ngon, nên người chơi phải dò trước khi cắn.

Thua thì đèn các nhà bật sáng, đôi đũa đứng im giả làm cột điện.

### 6.4 Chú Tư nối dây

Ăn bừa có thể làm món chính không còn sợi dây nào. Khi đó chú Tư thợ điện leo lên nối dây mới. Người chơi mất thời gian chờ nhưng không bao giờ bị kẹt.

### 6.5 Mỗi khu một loại mì

Cách điều khiển không đổi từ đầu tới cuối. Mỗi khu thêm một luật làm người chơi phải nghĩ khác đi về sợi dây.

| Khu | Loại mì | Luật mới | Người chơi phải đổi cách nghĩ |
|---|---|---|---|
| **Phố Dây Điện** | Dây điện | Xung điện chạy theo nhịp; cắn trúng lúc xung tới thì tê tay, sức còn một nửa trong chốc lát | Từ "cắn ở đâu" sang "cắn lúc nào" |
| **Khu Tập Thể** | Dây phơi | Quần áo trượt theo dốc và gió; ban công xếp chồng, rút cái dưới thì cái trên lung lay; mưa làm đồ nặng gấp rưỡi | Từ kéo mạnh sang chọn đúng thứ tự |
| **Hội Chợ Đêm** | Dây đèn | Bóng bay kéo lên giúp; kéo một cabin thì cả đu quay xoay | Từ dùng sức mình sang mượn sức |
| **Đồng Quê** | Dây diều | Dây dựng đứng, đầu trên là diều, đầu dưới là cọc hoặc con trâu ngủ; màn cuối có ông hàng xóm giành ăn | Nhìn theo chiều dọc và theo hướng gió |

### 6.6 Ba sao

| Sao | Điều kiện |
|---|---|
| 1 | Ăn được món chính |
| 2 | Không tuột đũa lần nào |
| 3 | Thử thách riêng của màn (bảng ở mục 7) |

Thắng màn thì máy quay ngước lên, sao hiện ra và nối thành hình. Một tờ hoá đơn chạy ra, kê từng món đã ăn với giá trên trời, cuối tờ ghi: **"Khách trả bằng: bầu trời sao."**

![Màn thắng: phố đã tắt đèn, chòm sao Tô Mì hiện ra, hoá đơn đóng ba con dấu.](img/hoa-don.jpg)

### 6.7 Phố Không Ngủ

Chế độ chơi mãi. Con phố dài vô tận sang phải, còn bình minh là một mép nắng đuổi theo từ bên trái. Mỗi món chính ăn được đẩy bình minh lùi lại, lúc đầu hơn 40 giây, về sau còn 24 giây. Kết quả tính bằng số cân đã ăn.

Xong mỗi khúc phố, người chơi chọn một trong ba **gia vị**. Gia vị nào cũng có mặt trái:

| Gia vị | Được | Mất |
|---|---|---|
| Nước mắm | Chốt trên cột dễ bật hơn 40% | Đũa trơn, yếu đi 7% |
| Ớt hiểm | Cuốn nhanh hơn 50% | Dây căng nhanh hơn 45% |
| Đũa inox | Khoẻ hơn 35% | Dây căng nhanh hơn 25%, điện giật thì tê gấp đôi |
| Đũa nhựa | Không bị điện giật | Yếu đi 10% |
| Vắt chanh | Thêm một giấc ngủ | Đêm ngắn đi 15% |
| Rau thơm | Luôn thấy dây nào dẫn tới món chính | Đêm ngắn đi 7% |
| Trứng lòng đào | Được tha một lần tuột ở mỗi khúc phố | Chốt khó bật hơn 25% |
| Hành phi | Vòng đũa rộng hơn 60% | Dây căng nhanh hơn 20% |

![Chọn gia vị sau mỗi khúc phố: được một thứ, mất một thứ.](img/gia-vi.jpg)

### 6.8 Sổ nếm

Ăn món nào lần đầu thì sổ ghi lại một dòng cảm nhận của ông khổng lồ. Có **117 món**. Sổ không cho điểm hay phần thưởng; người chơi sưu tầm vì muốn đọc câu tiếp theo.

- *Tô phở neon:* "Nhìn thì bốc khói, cắn vào thì nguội. Bị lừa mà vẫn vui."
- *Biển HỦ TIẾU:* "Có chữ, không có tô. Càng đói."

## 7. Tiến trình và độ khó

Bốn khu, mỗi khu 6 màn. Màn đầu mỗi khu dạy luật mới trong lúc dễ thở, màn cuối gom mọi luật của khu lại.

| Màn | Tên | Món chính (độ chắc) | Đêm (giây) | Thử thách sao 3 | Tỉ lệ thắng mới · quen · giỏi |
|---|---|---|---|---|---|
| 1-1 | Tô Phở Neon | Tô phở neon (5) | 120 | Một miếng gom 4 món | 100 · 100 · 100 |
| 1-2 | Búi Dây Trước Rạp | Rạp hát (18) | 90 | Xong trong 3 miếng | 100 · 100 · 100 |
| 1-3 | Nhà Bán Gấp | Nhà bán gấp (23) | 90 | Một miếng bốc 2 căn nhà | 100 · 100 · 100 |
| 1-4 | Karaoke Lúc Hai Giờ | Karaoke năm tầng (28) | 60 | Đèn học của bé Na vẫn sáng | 83 · 100 · 100 |
| 1-5 | Món Này Hơi Tê | Tháp phát sóng (38) | 54 | Không bị điện giật | 67 · 92 · 100 |
| 1-6 | Khách Sạn Cháy Chữ | Khách sạn (50) | 74 | Bé Na và trạm điện còn sáng | 50 · 96 · 100 |
| 2-1 | Quên Rút Đồ | Chăn con công (19) | 80 | Một miếng gom 5 món đồ phơi | 100 · 100 · 100 |
| 2-2 | Chuồng Cọp Chồng Chuồng Cọp | Bể nước (72) | 80 | Xong trong 6 miếng | 33 · 92 · 100 |
| 2-3 | Gió Lùa Mái Tôn | Mái tôn (33) | 60 | Không dính quần bò ướt | 50 · 83 · 100 |
| 2-4 | Cụ Tám Đang Ngủ | Loa phường (30) | 57 | Cụ Tám ngủ tới sáng | 42 · 96 · 100 |
| 2-5 | Mưa Nửa Đêm | Cầu thang ngoài trời (38) | 57 | Không nuốt món đồ ướt nào | 50 · 92 · 100 |
| 2-6 | Nguyên Một Đơn Nguyên | Đơn nguyên (120) | 86 | Cụ Tám vẫn ngủ | 33 · 92 · 100 |
| 3-1 | Ngựa Gỗ Biết Bay | Vòng ngựa quay (34) | 68 | Nhấc bằng cả 3 chùm bóng | 75 · 100 · 100 |
| 3-2 | Gấu Đi Đu Quay | Gấu bông (35) | 52 | Một miếng có cả gấu lẫn cabin | 54 · 92 · 100 |
| 3-3 | Hẹn Gặp Lại | Cổng chào (36) | 48 | Có 2 chùm bóng giúp sức | 42 · 96 · 100 |
| 3-4 | Quầy Tìm Trẻ Lạc | Nhà phao (35) | 56 | Đèn quầy trẻ lạc vẫn sáng | 33 · 100 · 100 |
| 3-5 | Sân Khấu Lô Tô | Sân khấu lô tô (40) | 64 | Không bị tê tay | 33 · 96 · 100 |
| 3-6 | Vòng Cuối Cùng | Đu quay (52) | 86 | Đèn quầy trẻ lạc còn sáng | 25 · 79 · 100 |
| 4-1 | Thả Diều Khuya | Diều rồng (30) | 66 | Diều rồng và 3 diều nhỏ, một miếng | 100 · 100 · 100 |
| 4-2 | Con Mực Đang Ngủ | Cổng làng (36) | 64 | Con trâu Mực ngủ ngon | 38 · 92 · 100 |
| 4-3 | Cối Xay Hết Gạo | Cối xay gió (44) | 71 | Nhổ cùng 2 con diều | 42 · 83 · 100 |
| 4-4 | Đồng Đom Đóm | Chòi canh dưa (24) | 150 | Gom 14 chùm đom đóm | 96 · 100 · 100 |
| 4-5 | Đèn Sân Bóng | Đèn sân bóng (50) | 90 | Không bị tê tay | 29 · 96 · 100 |
| 4-6 | Ông Hàng Xóm | Nhà văn hoá thôn (37) | 68 | Xong trong 35 giây | 33 · 75 · 100 |

**Cách đọc cột cuối.** Đây là kết quả của ba người chơi giả lập, mỗi màn 24 ván, tính theo phần trăm: *mới* là cắn đại món gần nhất, *quen* là biết dò và biết buông, *giỏi* là tính trước đường dây. Một ô có thể lệch khoảng 10 điểm phần trăm. Ba điều cột này cho thấy:

- Màn nào cũng thắng được, kể cả với người chơi mới.
- Ba màn đầu không ai thua. Màn mở đầu mỗi khu (2-1, 3-1, 4-1) và màn 4-4 là chỗ nghỉ.
- Khoảng cách giữa *mới* và *quen* là phần người chơi học được. Bể nước ở 2-2 có độ chắc 72, nhưng ai nhận ra phải rút chuồng cọp ở dưới trước thì chỉ còn 22.

Ở Phố Không Ngủ, ba người chơi giả lập đi được trung bình **6,4 · 10,4 · 21,8** khúc phố.

### Màn làm mẫu: Cụ Tám Đang Ngủ

Dây võng của cụ Tám nối chung với loa phường. Mọi màn trước dạy rằng rê ra xa món nào thì món đó bật ra. Ở đây người chơi phải làm ngược lại: rê **về phía** cụ Tám cho dây võng chùng xuống, để chỉ cái loa bị nhổ. Cái đói của mình vẫn được giải quyết, miễn là chịu nghĩ tới người đang ngủ ở đầu dây bên kia.

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- **Ánh sáng chính là đèn của con phố.** Bứt một món thì đèn của món đó tắt ngay, và trời phía trên hiện thêm sao.
- **Dây ăn được luôn sáng nhất cảnh.** Màu dây báo độ căng: vàng là chùng, đỏ là sắp bật.
- **Đôi đũa màu đỏ,** không thứ gì khác trong cảnh trùng màu và dáng, nên luôn thấy ngay.
- **Trên cảm ứng, đầu đũa nằm cao hơn ngón tay** để tay không che cuộn mì.
- **Chữ trên biển hiệu là chuyện cười của phố:** NHÀ BÁN GẤP, CHÍNH CHỦ, khách sạn cháy mất chữ.

### 8.2 Ý đồ của từng khu

Cả hành trình đi từ nơi sáng nhất tới nơi tối nhất. Càng đi, sao càng nhiều.

| Khu | Ánh sáng và màu | Ý đồ |
|---|---|---|
| **Phố Dây Điện** | Tím than, neon hồng, cửa sổ vàng, mặt đường ướt | Sáng tới mức không ai nhớ trên đầu có trời |
| **Khu Tập Thể** | Xanh rêu cũ, cửa sổ vàng ấm, quần áo sặc sỡ | Nhà sát nhà, kéo một sợi dây là động tới hàng xóm |
| **Hội Chợ Đêm** | Hồng, cam, đèn dây nhấp nháy | Niềm vui sáng rực rồi cũng tới giờ tắt đèn |
| **Đồng Quê** | Lam đậm, lúa bạc, đom đóm | Tối nhất và nhiều sao nhất |

![Khu Tập Thể: dây phơi, ban công xếp chồng và những ô cửa còn thức.](img/tap-the.jpg)

![Hội Chợ Đêm: đu quay treo giữa những sợi dây đèn.](img/hoi-cho.jpg)

![Đồng Quê: dây diều dựng đứng, cối xay gió và đom đóm.](img/dong-que.jpg)

### 8.3 Hiệu ứng hình ảnh (VFX)

| Hiệu ứng | Khi nào | Để làm gì |
|---|---|---|
| Dây đổi từ vàng sang đỏ, đũa run | Dây căng dần | Báo sắp quá sức mà không cần chữ |
| Tia lửa, chữ "TƯNG" | Một chốt bật khỏi cột | Từng bước nhỏ cũng có phần thưởng |
| Nhà rùng mình, trồi lên, đất rơi | Sắp nhổ được móng | Kéo dài lúc chờ trước miếng lớn |
| Tối viền màn hình | Sắp tuột | Nhắc rằng phải buông |
| Cuộn mì bung ra | Tuột đũa | Thua một nhịp mà vẫn buồn cười |
| Cả dãy đèn tắt, sao hiện | Ăn trạm điện hoặc món chính | Khoảnh khắc đẹp nhất của mỗi màn |

### 8.4 Nhạc

Nhân vật đi suốt game là **anh Gõ và xe hủ tiếu gõ**. Tiếng "cốc, cốc cốc" của anh vọng lên tận mây làm ông khổng lồ thức giấc vì đói. Cả tám bản nhạc đều lớn lên từ tiếng gõ đó, mỗi nơi chơi theo một điệu khác:

| Bản nhạc | Điệu | Nhạc cụ chính |
|---|---|---|
| Màn mở đầu | Bolero Sài Gòn | Đàn bầu, đàn tranh, sáo trúc |
| Phố Dây Điện | Swing vỉa hè | Đàn tranh, guitar, bát và đũa |
| Khu Tập Thể | Valse | Phong cầm, piano cũ, giọt dột rơi vào thau |
| Hội Chợ Đêm | Cha-cha-cha lô tô | Kèn trumpet, đàn điện tử, trống |
| Đồng Quê | Nhạc đồng quê Bắc Bộ | Sáo trúc, đàn bầu, sáo diều |
| Ông Hàng Xóm | Nhịp lẻ 7/8, trống tuồng | Đàn tranh đấu với đàn nguyệt |
| Phố Không Ngủ | Nhạc kích động Sài Gòn thập niên 60 | Guitar, kèn, trống |
| Cảnh kết | Khúc ru | Nhạc cụ của cả bốn khu ngồi lại với nhau |

Nhạc đi theo tay người chơi: kéo căng thì dày lên, sắp tuột thì rút gần hết chỉ còn tiếng tim đập, đèn tắt dần thì thưa đi.

### 8.5 Tiếng động (SFX)

| Lúc | Tiếng |
|---|---|
| Cắm đũa | "Cộp" của gỗ |
| Cuốn | Rào rào, cao dần |
| Chốt bật | "Tưng" như gảy đàn tranh, nốt sau cao hơn nốt trước và đúng hợp âm của nhạc nền |
| Nhổ nhà | Ầm trầm, gạch lạo xạo |
| Húp | "Xì... xụp", nhai, thỉnh thoảng ợ |
| Tuột đũa | Cả chùm dây "bưng" một tiếng, chó sủa |

## 9. Hướng dẫn người chơi

Mở game là chơi ngay: tên game là một biển neon treo trên búi dây. Người chơi giữ vào búi dây, **ăn luôn cái tên game**, và thế là vào màn 1.

| Lúc nào | Game làm gì |
|---|---|
| Màn mở đầu | Một bàn tay chỉ vào búi dây, kèm dòng chữ "Giữ vào búi dây" |
| 1-1 | Giữ rồi buông, không thể thua |
| 1-2 | "Búi dày kéo nặng. Tìm chỗ thưa." |
| 1-3 | "Rê về nhà BÁN GẤP, nhà kia bật trước." |
| 1-4 | Thứ cấm đầu tiên, kèm câu "Chạm nhẹ để dò dây nào của ai." |
| 1-5 | "Đợi tia điện chạy qua rồi hãy cắn." |
| Màn đầu mỗi khu | Một câu ngắn cho luật mới, bàn tay mẫu ở những chỗ cần làm thử |

Mỗi lần chỉ có một câu, tối đa hai vế ngắn, hiện dưới cảnh và không dừng game.

![Chạm nhẹ để dò: các món ở đầu dây hiện tên và cho biết đã đủ sức nhổ chưa.](img/do-day.jpg)

## 10. Điều khiển và giao diện

| Thao tác | Điện thoại | Máy tính |
|---|---|---|
| Dò dây | Chạm nhẹ rồi nhấc | Đưa chuột lên dây |
| Cuốn | Giữ ngón tay | Giữ chuột trái hoặc phím cách |
| Dồn lực | Vẫn giữ và rê | Vẫn giữ và rê |
| Húp | Nhấc tay | Nhả chuột hoặc phím cách |
| Nhìn sang bên | Kéo ở chỗ trống | Kéo ở chỗ trống, hoặc phím mũi tên |
| Tạm dừng | Nút góc phải | Esc |
| Chơi lại | Nút trong bảng tạm dừng | R |

Khi chơi, màn hình gần như không có khung bảng: trăng là đồng hồ, ba chữ Z là số lần còn được sai, thanh dưới cùng là sức đũa và phần còn thiếu để nhổ món chính. Danh sách màn là một **bản đồ sao**: mỗi khu ghép thành một chòm sao (Tô Mì, Chuồng Cọp, Đu Quay, Con Trâu). Tiến độ được lưu trong trình duyệt.

![Bản đồ sao: mỗi màn đã thắng thắp thêm sao cho chòm sao của khu đó.](img/ban-do-sao.jpg)

## 11. Phạm vi

| Hạng mục | Bản chơi thử |
|---|---|
| Màn chơi | 24 màn trong 4 khu, một cảnh kết |
| Chơi lại | 72 sao, sổ nếm 117 món |
| Chơi mãi | Phố Không Ngủ với 8 gia vị |
| Âm nhạc | 8 bản |
| Ngôn ngữ | Tiếng Việt |
| Nền tảng | Trình duyệt máy tính và điện thoại |

### Cái kết

Sau cánh đồng tối nhất, đôi đũa vươn lên dải Ngân Hà, sợi dài nhất từ đầu tới giờ. Người chơi giữ tay như mọi lần. Đũa dừng lại.

*"Cái này dài thật. Nhưng để ngắm."*

Luật "cái gì dài cũng là mì" do chính ông khổng lồ phá. Rồi từ dưới đồng vang lên "cốc, cốc cốc", và dân phố bưng ra cho ông một nồi mì thật, có cả hành. Hôm sau dây điện lại mắc lên như cũ, chỉ khác là từ đó tối nào cũng có người với tay tắt bớt một ngọn đèn.

![Cảnh kết: nồi mì thật bốc khói dưới dải Ngân Hà.](img/ket.jpg)

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Miếng | Một lần giữ rồi buông |
| Món chính | Thứ phải ăn để thắng màn |
| Sức đũa | Lực kéo tối đa đôi đũa chịu được |
| Tuột đũa | Kéo quá sức 0,55 giây, mọi thứ bật về chỗ cũ |
| Húp sát nút | Buông ngay trước khi tuột, độ bổ tăng gấp rưỡi |
| Chốt | Chỗ dây buộc vào cột, căng quá thì bật ra |
| Giấc ngủ | Số lần được sai, hiện bằng ba chữ Z |
| Thứ cấm | Thứ treo chung dây mà bứt ra thì mất một giấc ngủ |
| Khúc phố | Một đoạn của Phố Không Ngủ, kết thúc bằng một món chính |
