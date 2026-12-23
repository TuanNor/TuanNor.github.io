# Cả Phố Chịu
### Game Design Document · Bản portfolio · Tuấn (TuanNor) · 12/2026

> Chơi ngay trên trình duyệt: [tuannor.github.io/ca-pho-chiu](https://tuannor.github.io/ca-pho-chiu/). Mục 6 có lời giải của vài ngày.

![Đầu phố ngập thành máng trượt, cuối phố có con gà khổng lồ bay che nắng](img/bia.jpg)

## 1. Game này là gì

| | |
|---|---|
| **Một câu** | Bạn giữ tiệm cho mượn bảo bối; mỗi món bẻ một luật vật lý, và một người mượn thì cả phố cùng chịu |
| **Thể loại** | Giải đố logic, hài |
| **Nền tảng** | Trình duyệt, chơi bằng chuột, bàn phím hoặc ngón tay |
| **Nội dung** | 24 ngày, 23 nhân vật, 7 món, 8 "tai nạn", thêm hai chế độ phố ngẫu nhiên |
| **Người chơi** | Người thích câu đố nhẹ nhàng, chơi từng ngày ngắn |

**Vai của người chơi.** Truyện về bảo bối thường kể người đi mượn. Ở đây bạn là người *cho mượn*, nên phải nghĩ tới cả những người không mượn gì.

**Điểm lạ.** Món đồ không tác động lên một người mà lên luật của cả con phố. Giải xong việc cho người này là đẻ ra việc cho người kia.

## 2. Trụ cột thiết kế

| Trụ cột | Dùng để quyết định điều gì |
|---|---|
| **Một món, một luật** | Mỗi món nói được trong một chữ: Nhẹ, To, Trơn, Mưa, Hai, Nói, Đêm. Cần hai câu để giải thích thì bỏ |
| **Luật tự va nhau** | Chiều sâu đến từ hai luật gặp nhau, không đến từ việc thêm món mới |
| **Nhìn là thấy** | Bấm một món là phố đổi ngay. Không có hậu quả nào chỉ nằm trong chữ |
| **Sai cũng vui** | Không thua, không đồng hồ. Người chưa chịu thì than một câu đáng đọc |

## 3. Vòng chơi một ngày

1. **Nghe.** Hai tới sáu người nói điều họ cần, bằng lời của họ chứ không nói tên món.
2. **Đoán.** Món nào giúp được người này mà không hại người kia?
3. **Đặt.** Một lần bấm. Cả phố đổi theo, mặt từng người đổi theo.
4. **Vỡ lẽ.** Hai món gặp nhau đẻ ra chuyện thứ ba, thường đó mới là chìa khóa.
5. **Đóng cửa tiệm** khi mọi người đều chịu được.

## 4. Bảy món và tám tai nạn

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

Người chơi tự tìm ra tám chuyện này. Tìm được chuyện nào thì chuyện đó được ghi vào **Sổ tai nạn**.

## 5. Phố chia hai khúc

Mười ba ngày đầu, món nào cũng trùm cả phố. Với bảy món, một ngày chỉ có 128 cách đặt, nên người kiên nhẫn có thể bấm mò. Từ ngày 14, một vạch sang đường chia phố làm hai:

- **Năm món dưới đất** đặt ở khúc nào thì chỉ khúc đó chịu, và mỗi món chỉ có một cái.
- **Mưa và Đêm là chuyện của trời**, luôn trùm cả hai khúc.
- **Hai món chỉ sinh tai nạn khi ở cùng một khúc.**

![Ngày 17: đầu phố có hai mặt trăng, cuối phố tối và đầy sao](img/hai-khuc.jpg)

Số cách đặt tăng từ 128 lên 972 mà không phải học món nào mới. Quan trọng hơn, câu hỏi đổi từ "dùng món nào" sang "trời chung thì hai bên sống sao". Hai nhân vật mới siết thêm: **Bác Tổ Trưởng** chỉ cho phép ba món trên toàn phố, **Mi Quay Clip** đòi hai tai nạn cùng lúc.

## 6. Nhịp của 24 ngày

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

## 7. Thao tác

- **Một lần bấm là xong việc.** Ở phố hai khúc, kệ có hai hàng: hàng trên là đầu phố, hàng dưới là cuối phố. Không phải chọn món rồi chọn chỗ.
- **Kệ luôn nằm ở đáy màn hình**, đúng tầm ngón cái, món nào cũng giữ nguyên vị trí qua các ngày.
- **Lùi lại bao nhiêu bước cũng được.** Bàn phím: 1–7 đặt món, giữ Shift để đặt cuối phố, Z lùi, H gợi ý.
- **Ba sao là lời mời, không phải cửa ải:** xong ngày, dùng ít món nhất, bấm ít lần.

## 8. Hình ảnh

Phố nhà ống với mái hiên sọc, dây điện, đèn lồng, cây phượng, để người chơi thấy một nơi quen trước khi nó hỏng luật. Mỗi luật chỉ được vẽ một lần rồi chồng lên nhau, nên mọi cách đặt đều tự ra một cảnh riêng mà không phải vẽ tay từng cảnh.

Phố và nhân vật được vẽ sẵn thành ảnh, mỗi khung hình chỉ dán lại. Game không dùng thư viện ngoài, phông chữ nằm trong gói.

## 9. Kiểm tra bằng máy

Một chương trình giải thử hết mọi cách đặt của từng ngày.

| Kiểm tra | Kết quả |
|---|---|
| Ngày nào cũng giải được | 24/24 |
| Ngày chỉ có đúng một lời giải | 18/24 |
| Đủ tám tai nạn xuất hiện trong các lời giải | 8/8 |
| Phố ngẫu nhiên có đúng một lời giải | 300/300 màn thử, một nửa là phố hai khúc |

Chưa kiểm: độ khó và tiếng cười với người chơi thật. Câu hỏi cần trả lời ở buổi chơi thử đầu tiên là người chơi *nghĩ ra* hay *bấm trúng*.

## 10. Vai trò

Hướng game, định hướng và duyệt: Tuấn (TuanNor). Thiết kế chi tiết, lập trình, hình ảnh và tài liệu làm cùng công cụ AI.
