# Cả Phố Chịu

**Tài liệu thiết kế game** · Tháng 12/2026

Tác giả: Tuấn (TuanNor), Game Designer

Bản chơi thử: [tuannor.github.io/ca-pho-chiu](https://tuannor.github.io/ca-pho-chiu/)

![Đầu phố ngập thành máng trượt, cuối phố có con gà khổng lồ bay che nắng.](img/bia.jpg)

## 1. Tóm tắt

- **Là gì:** game giải đố logic, hài. Bạn giữ tiệm cho mượn bảo bối; mỗi món bẻ một luật vật lý, và một người mượn thì cả phố cùng chịu.
- **Người chơi làm gì:** nghe hai tới sáu người nói điều họ cần, rồi đặt bảo bối lên phố sao cho ai cũng chịu được.
- **Bài toán chính:** món đồ không tác động lên một người mà lên luật của cả con phố. Giải xong việc cho người này là đẻ ra việc cho người kia, và hai luật gặp nhau đẻ ra chuyện thứ ba.
- **Bản chơi thử:** 24 ngày, 23 nhân vật, 7 món, 8 "tai nạn", thêm hai chế độ phố ngẫu nhiên; chạy trên trình duyệt. Mục 7 có lời giải của vài ngày.
- **Nền tảng hướng tới:** trình duyệt trên máy tính và điện thoại, chơi một người.

## 2. Giới thiệu

| Mục | Nội dung |
|---|---|
| Thể loại | Giải đố logic, hài |
| Góc nhìn | 2D, một con phố nhà ống nhìn ngang |
| Nền tảng | Trình duyệt, chơi bằng chuột, bàn phím hoặc ngón tay |
| Người chơi mục tiêu | Người thích câu đố nhẹ nhàng, chơi từng ngày ngắn |
| Thời lượng | Mỗi ngày vài phút; 24 ngày và hai chế độ phố ngẫu nhiên |
| Game tham chiếu | Truyện *Doraemon* (bảo bối có tác dụng phụ), *Baba Is You* (đổi luật của cả màn chơi) |

**Nguồn cảm hứng.** Truyện về bảo bối thường kể người đi mượn. Ở đây bạn là người cho mượn, nên phải nghĩ tới cả những người không mượn gì.

### Cảm giác của người chơi (Player Fantasy)

Bạn là **người giữ tiệm phép lạ của cả con phố**. Mỗi lần đặt một món, cả phố đổi theo trước mắt, và cái giỏi của bạn là thấy trước chuyện gì sẽ đụng chuyện gì.

## 3. Trụ cột thiết kế

| Trụ cột | Ý nghĩa | Phép thử khi thêm một tính năng |
|---|---|---|
| **Một món, một luật** | Mỗi món nói được trong một chữ: Nhẹ, To, Trơn, Mưa, Hai, Nói, Đêm | Món cần hai câu để giải thích thì bỏ |
| **Luật tự va nhau** | Chiều sâu đến từ hai luật gặp nhau, không đến từ việc thêm món mới | Ưu tiên một cách dùng mới cho món cũ hơn một món mới |
| **Nhìn là thấy** | Bấm một món là phố đổi ngay | Hậu quả nào chỉ nằm trong chữ thì vẽ thành hình hoặc bỏ |
| **Sai cũng vui** | Không thua, không đồng hồ | Người chưa chịu thì than một câu đáng đọc |

**Game không có:** thua, đồng hồ, hình phạt khi đặt sai, giới hạn số lần lùi lại.

## 4. Vòng chơi chính

```
 Nghe người trong phố ──► Đoán món nào giúp mà không hại ──► Đặt món, cả phố đổi ──► Hai món gặp nhau ──► Đóng cửa tiệm
          ▲                                                                                          │
          └──────────────────────────── ngày mới, người mới, luật va nhau kiểu mới ◄──────────────────┘
```

| Bước | Người chơi làm gì | Người chơi cảm thấy gì |
|---|---|---|
| Nghe | Hai tới sáu người nói điều họ cần, bằng lời của họ chứ không nói tên món | Tò mò |
| Đoán | Tìm món giúp được người này mà không hại người kia | Tính toán |
| Đặt | Một lần bấm; cả phố đổi theo, mặt từng người đổi theo | Thấy ngay kết quả |
| Vỡ lẽ | Hai món gặp nhau đẻ ra chuyện thứ ba, thường đó mới là chìa khoá | "À, ra thế!" |
| Đóng cửa | Đóng tiệm khi mọi người đều chịu được | Hài lòng |

## 5. Tính năng và trụ cột

| Tính năng | Trụ cột phục vụ | Vì sao |
|---|---|---|
| Bảy bảo bối, mỗi món một chữ | Một món, một luật | Học một lần, nhớ mãi |
| Tám tai nạn khi hai món gặp nhau | Luật tự va nhau | Chiều sâu từ tổ hợp, không từ số lượng |
| Sổ tai nạn | Luật tự va nhau | Người chơi tự tìm ra tám chuyện này |
| Phố đổi ngay khi đặt món | Nhìn là thấy | Không cần đọc để biết chuyện gì xảy ra |
| Phố chia hai khúc | Luật tự va nhau | Thêm một tầng suy nghĩ mà không thêm món mới |
| Lời than của người chưa chịu | Sai cũng vui | Đặt sai vẫn có một câu đáng đọc |
| Lùi lại không giới hạn | Sai cũng vui | Thử sai không tốn gì |

## 6. Hệ thống

### 6.1 Bảy món và tám tai nạn

Bảy bảo bối: **Nhẹ, To, Trơn, Mưa, Hai, Nói, Đêm.** Hai món cùng có mặt thì sinh ra một tai nạn:

| Hai món gặp nhau | Tai nạn | Dùng để làm gì |
|---|---|---|
| Mưa + Nhẹ | Mưa rơi ngược lên trời, đất khô | Có mưa mà không ai ướt |
| Mưa + Trơn | Đường thành máng trượt | Mở công viên nước |
| Nhẹ + To | Gà khổng lồ bay che nắng | Có bóng râm giữa ban ngày |
| Đêm + Hai | Hai mặt trăng, sáng trưng | Chụp ảnh nửa đêm, nhưng mất sao |
| Nói + Hai | Đồ vật cãi nhau với bản sao | Hại người cần yên |
| Nói + To | Gà to nói to | Đúng ý con gà, chỉ mình nó |
| Đêm + Nói | Đồ vật thì thầm kể chuyện | Ru em bé ngủ |
| Mưa + To | Rau mọc quá mái nhà | Vui là chính, và lên hình đẹp |

Người chơi tự tìm ra tám chuyện này. Tìm được chuyện nào thì chuyện đó được ghi vào Sổ tai nạn.

### 6.2 Phố chia hai khúc

Mười ba ngày đầu, món nào cũng trùm cả phố. Với bảy món, một ngày chỉ có 128 cách đặt, nên người kiên nhẫn có thể bấm mò. Từ ngày 14, một vạch sang đường chia phố làm hai:

- Năm món dưới đất đặt ở khúc nào thì chỉ khúc đó chịu, và mỗi món chỉ có một cái.
- Mưa và Đêm là chuyện của trời, luôn trùm cả hai khúc.
- Hai món chỉ sinh tai nạn khi ở cùng một khúc.

![Ngày 17: đầu phố có hai mặt trăng, cuối phố tối và đầy sao.](img/hai-khuc.jpg)

Số cách đặt tăng từ 128 lên 972 mà không phải học món nào mới. Quan trọng hơn, câu hỏi đổi từ "dùng món nào" sang "trời chung thì hai bên sống sao". Hai nhân vật mới siết thêm: Bác Tổ Trưởng chỉ cho phép ba món trên toàn phố, Mi Quay Clip đòi hai tai nạn cùng lúc.

### 6.3 Chấm sao

Ba sao là lời mời, không phải cửa ải: xong ngày, dùng ít món nhất, bấm ít lần.

## 7. Tiến trình và độ khó

| Ngày | Dạy hoặc thử điều gì | Ví dụ |
|---|---|---|
| 1–3 | Một món giúp người này, hại người kia | Bà Tư muốn tủ nhẹ hoặc đường trơn, cụ Sáu sợ ngã |
| 4–6 | Hai món đẻ ra chuyện thứ ba | Ngày 4: hứa trên tivi "mưa to mà không ai ướt" |
| 7–10 | Thêm Đêm, Hai; có món kẹt không đòi về được | Ngày 8: đêm mà phải sáng, và phải có bóng râm |
| 11–13 | Đủ bảy món, chỉ có một lời giải | Ngày 13: phải cho mượn hết sạch kệ |
| 14–19 | Phố hai khúc, lời giải ngắn mà hóc | Ngày 15: mưa trùm cả phố nhưng chỉ một bên được khô |
| 20–23 | Hai khúc đòi hai thế giới trái ngược | Ngày 21: một bên tối và ướt, một bên sáng và khô |
| 24 | Kết | Bà Ngoại chỉ muốn nhìn con phố như hồi chưa có tiệm |

**Ngày cuối.** Mở đầu với cả bảy món đang ở ngoài, và lời giải là cất hết. Sau 23 ngày thêm phép lạ để chiều từng người, điều cuối cùng được xin là một con phố bình thường. Tiện lợi của mình luôn có người khác gánh; đó là điều game muốn nói, và ngày cuối nói bằng chính động tác người chơi đã làm từ đầu.

### Kiểm chứng độ khó

Một chương trình giải thử hết mọi cách đặt của từng ngày:

| Kiểm tra | Kết quả |
|---|---|
| Ngày nào cũng giải được | 24/24 |
| Ngày chỉ có đúng một lời giải | 18/24 |
| Đủ tám tai nạn xuất hiện trong các lời giải | 8/8 |
| Phố ngẫu nhiên có đúng một lời giải | 300/300 màn thử, một nửa là phố hai khúc |

## 8. Mỹ thuật và âm thanh

### 8.1 Quy tắc hình ảnh

- Phố nhà ống với mái hiên sọc, dây điện, đèn lồng, cây phượng, để người chơi thấy một nơi quen trước khi nó hỏng luật.
- Mỗi luật chỉ được vẽ một lần rồi chồng lên nhau, nên mọi cách đặt đều tự ra một cảnh riêng mà không phải vẽ tay từng cảnh.
- Mặt từng người đổi theo ngay khi phố đổi: chịu, chưa chịu, hay thích thú.

### 8.2 Độ mượt

Phố và nhân vật được vẽ sẵn thành ảnh, mỗi khung hình chỉ dán lại. Game không dùng thư viện ngoài, phông chữ nằm trong gói.

## 9. Hướng dẫn người chơi

| Lúc nào | Game làm gì |
|---|---|
| Ngày 1–3 | Chỉ vài món, vài người; mỗi ngày dạy đúng một điều: một món giúp người này thì hại người kia |
| Ngày 4 | Lời hứa trên tivi buộc người chơi lần đầu ghép hai món, để tự thấy tai nạn đầu tiên |
| Đặt sai | Người chưa chịu than một câu, vừa vui vừa chỉ ra họ đang thiếu gì |
| Bấm H | Gợi ý cho ngày đang chơi |

## 10. Điều khiển và giao diện

| Thao tác | Chuột, ngón tay | Bàn phím |
|---|---|---|
| Đặt món | Bấm vào món trên kệ | 1–7 |
| Đặt ở cuối phố (từ ngày 14) | Bấm vào hàng dưới của kệ | Giữ Shift khi bấm 1–7 |
| Lùi lại | Nút lùi | Z |
| Gợi ý | Nút gợi ý | H |

Một lần bấm là xong việc. Ở phố hai khúc, kệ có hai hàng: hàng trên là đầu phố, hàng dưới là cuối phố, nên không phải chọn món rồi chọn chỗ. Kệ luôn nằm ở đáy màn hình, đúng tầm ngón cái, và món nào cũng giữ nguyên vị trí qua các ngày. Lùi lại bao nhiêu bước cũng được.

## 11. Phạm vi

| | Bản chơi thử |
|---|---|
| Ngày | 24 |
| Nhân vật | 23 |
| Bảo bối | 7 |
| Tai nạn | 8 |
| Chế độ thêm | Hai chế độ phố ngẫu nhiên (một khúc và hai khúc) |
| Nền tảng | Trình duyệt trên máy tính và điện thoại |

## 12. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Bảo bối | Món đồ trong tiệm; mỗi món bẻ một luật vật lý của cả phố |
| Tai nạn | Chuyện thứ ba sinh ra khi hai bảo bối cùng có mặt |
| Sổ tai nạn | Nơi ghi những tai nạn người chơi đã tìm ra |
| Chịu | Một người trong phố chấp nhận được con phố như hiện tại |
| Phố hai khúc | Từ ngày 14, phố bị chia đôi; món dưới đất chỉ tác động lên khúc của nó |
| Chuyện của trời | Mưa và Đêm, luôn trùm cả hai khúc |
