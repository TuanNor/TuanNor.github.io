// 40 THẾ BỤNG (câu đố). Mỗi thế: các con nằm sẵn, đúng một lần ợ, tìm cách lồng được nhiều nhất.
//  con  các con theo thứ tự chỗ nằm (thứ tự chỉ quan trọng khi "kề nhau"). 'lon*' = con đã chín: hơi gấp ba, hết nuốt được ai
//  luat cờ luật của vật chủ · vc vật chủ dùng làm nền
//  moc  [1 sao, 2 sao, 3 sao]. 3 sao = đúng điểm tối ưu. giai = lời giải tối ưu: [chỗ bị nuốt, chỗ đi nuốt] theo thứ tự
//       Hai mục này do máy giải ghi (node tests/thebung_capnhat.mjs). Đổi số của loài thì chạy lại, đừng sửa tay.
//  goi  gợi ý, chỉ hiện khi người chơi hỏi · ngo điều phải ngộ ra, hiện sau khi đủ 3 sao
const KE = { keNhau: 1 }, LON = { lon: 1 };
export const THE = [
  // 1–5: DẠY
  { ten: 'Xếp hàng dọc', con: ['tep', 'caro', 'ga', 'lon', 'voi'], vc: 'caco', moc: [110, 180, 248], giai: [[0, 1], [1, 2], [2, 3], [3, 4]],
    goi: 'Con bé vào trước, con to vào sau.', ngo: 'Mỗi lớp bụng nhân đôi mọi thứ bên trong: xếp dọc hơn xếp ngang.' },
  { ten: 'Đi giày đúng cỡ', con: ['ga', 'tep', 'caro', 'nong', 'ech'], vc: 'caco', moc: [250, 300, 564], giai: [[1, 3], [3, 2], [2, 4], [4, 0]],
    goi: 'Cỡ 1, cỡ 2, cỡ 3, cỡ 4… nghe quen không?', ngo: 'To hơn đúng một cỡ thì nhân thêm: đừng nhảy cóc nấc nào.' },
  { ten: 'Chật mà ấm', con: ['nong', 'ech', 'tep', 'nong', 'caro'], vc: 'caco', moc: [110, 180, 264], giai: [[0, 4], [2, 3], [3, 4], [4, 1]],
    goi: 'Bụng Cá Rô có hai chỗ, đừng để trống chỗ nào.', ngo: 'Bụng đầy thì nhân thêm: nhét cho căng từ cái bụng trong cùng.' },
  { ten: 'Nhường ghế cho Trứng', con: ['ech', 'trung', 'tep', 'ga', 'tl'], vc: 'caco', moc: [120, 220, 285], giai: [[1, 4], [2, 0], [4, 0], [0, 3]],
    goi: 'Trứng có 3 hơi, Tép chỉ có 2.', ngo: 'Chỗ sâu nhất dành cho con nhiều hơi nhất. Tép chỉ cần có mặt trong tổ.' },
  { ten: 'Nhà có hai bếp', con: ['ga', 'ech', 'sau', 'tep', 'ech', 'ga'], vc: 'caco', moc: [79, 140, 176], giai: [[1, 0], [0, 2], [3, 4], [4, 5], [5, 2]],
    goi: 'Hai con Gà, hai con Ếch. Chia sao cho đều?', ngo: 'Con nhét thêm cũng nên có bụng đầy: dựng một tổ phụ rồi nuốt cả tổ.' },

  // 6–10: ĐỒ LÓT BỤNG (Ốc Sên, Sỏi, Kiến, Đom Đóm)
  { ten: 'Cõng nhà đi chơi', con: ['caro', 'nong', 'oc', 'ga', 'tep', 'nong'], vc: 'ech', moc: [200, 310, 462], giai: [[0, 3], [1, 3], [4, 5], [5, 2], [2, 3]],
    goi: 'Vỏ Ốc nhân đôi tất cả những gì nằm trong nó.', ngo: 'Cho Ốc ôm Tép, còn Cá Rô đừng ăn gì cả: để nó lót cho Gà căng bụng.' },
  { ten: 'Hòn đá cuối cùng', con: ['ech', 'lon', 'soi', 'tep', 'oc', 'ech'], vc: 'ech', moc: [120, 180, 282], giai: [[0, 1], [2, 1], [3, 4], [4, 5], [5, 1]],
    goi: 'Bụng nào chỉ còn thiếu một con nữa là căng?', ngo: 'Sỏi chỉ đáng giá ở cái bụng còn thiếu đúng một chỗ: để dành cho Lợn.' },
  { ten: 'Họp mặt họ Kiến', con: ['nong', 'kien', 'tep', 'kien', 'ga', 'soi', 'kien'], vc: 'ech', moc: [74, 96, 165], giai: [[1, 4], [2, 3], [3, 4], [6, 4]],
    goi: 'Kiến đông thì khoẻ. Kẻ khác đông chỉ tổ chật.', ngo: 'Bụng Gà có ba chỗ: đủ mặt ba con Kiến hơn hẳn Nòng Nọc với Sỏi, dù một con Kiến trông yếu xìu.' },
  { ten: 'Hai ngọn đèn', con: ['caro', 'dom', 'lon', 'kien', 'tep', 'dom', 'caro'], vc: 'ech', moc: [150, 230, 342], giai: [[0, 2], [1, 6], [3, 2], [4, 5], [5, 6], [6, 2]],
    goi: 'Đèn để ngoài cửa thì phí.', ngo: 'Đom Đóm càng sâu càng sáng: cả hai vào chỗ trong cùng, Kiến ra ngoài giữ chỗ cho Lợn.' },
  { ten: 'Đủ bốn mới thành mâm', con: ['kien', 'sau', 'oc', 'sau', 'tep', 'voi', 'dom', 'kien'], vc: 'ech', moc: [840, 1300, 1880], giai: [[0, 5], [1, 5], [4, 6], [6, 2], [2, 3], [3, 5], [7, 5]],
    goi: 'Bụng nào gom đủ người ngồi kín chỗ?', ngo: 'Bụng Cá Sấu trống bốn chỗ, thêm hai con Kiến cũng chẳng căng. Cho ra ngoài ngồi chung mâm với Voi thì vừa đủ bốn.' },

  // 11–15: BỐN CON KHÓ TÍNH (Cua, Mèo, Chuột, Cá Nóc)
  { ten: 'Ba con Cua, hai cái rọ', con: ['cua', 'lon', 'cua', 'tep', 'ech', 'cua'], vc: 'bo', moc: [160, 280, 370], giai: [[0, 1], [2, 1], [3, 5], [5, 4], [4, 1]],
    goi: '4 × 5 hay 7 × 2?', ngo: 'Đừng dồn cả ba con Cua vào một bụng: chia ra hai bụng thì tích to hơn.' },
  { ten: 'Mèo nằm ké', con: ['lon', 'tep', 'voi', 'ech', 'meo', 'ga'], vc: 'bo', moc: [250, 380, 573], giai: [[1, 3], [3, 5], [4, 2], [5, 0], [0, 2]],
    goi: 'Bụng nào đang hở nhất?', ngo: 'Mèo không cần ngậm ai: nằm cạnh con Lợn là bụng Voi thành vừa khít.' },
  { ten: 'Phòng đơn cho Chuột', con: ['ech', 'soi', 'bn', 'chuot', 'tep', 'ga'], vc: 'bo', moc: [180, 320, 582], giai: [[0, 2], [1, 3], [4, 3], [3, 5], [5, 2]],
    goi: 'Chuột ghét ở ghép.', ngo: 'Chuột nằm một mình được thêm 8 hơi: bụng Gà còn chỗ cũng kệ, mời Ếch ra ngoài.' },
  { ten: 'Béo giả vờ', con: ['caro', 'ga', 'soi', 'tep', 'voi', 'noc', 'ga'], vc: 'bo', moc: [110, 170, 252], giai: [[0, 4], [1, 4], [2, 4], [3, 5], [5, 6], [6, 4]],
    goi: 'Gà ba chỗ, mà có Cá Nóc rồi thì cần nhét thêm ai nữa?', ngo: 'Có Cá Nóc là bụng Gà căng rồi, đừng nhét thêm. Ba con còn lại để dành lấp cho đầy bụng Voi.' },
  { ten: 'Mèo vờn Chuột, Chuột vờn Cua', con: ['noc', 'cua', 'meo', 'tep', 'sau', 'oc', 'lon', 'chuot'], vc: 'bo', moc: [2300, 3800, 5331], giai: [[0, 4], [1, 7], [3, 5], [5, 7], [7, 2], [2, 6], [6, 4]],
    goi: 'Ai cũng có một chỗ mình thích. Hỏi Chuột trước đi.', ngo: 'Chuột nằm một mình trong bụng Mèo, Cua với Ốc chung bụng Chuột, Cá Nóc ra tận bụng Cá Sấu.' },

  // 16–20: BỤNG RẮN VÀ CON RẮN
  { ten: 'Tay ngắn không với tới', con: ['tep', 'nong', 'nong', 'lon', 'nong', 'sau'], luat: KE, vc: 'ran', moc: [79, 110, 176], giai: [[0, 1], [2, 3], [1, 3], [4, 3], [3, 5]],
    goi: 'Nuốt con đứng cạnh rồi thì con kế tiếp lại thành đứng cạnh.', ngo: 'Ruột rắn xếp một hàng, ai cũng chỉ với tới con sát bên. Để Lợn ăn cả hai phía cho đủ ba con rồi Cá Sấu hãy nuốt.' },
  { ten: 'Hai Cua một phe', con: ['bn', 'nong', 'tep', 'cua', 'cua', 'lon'], luat: KE, vc: 'ran', moc: [430, 520, 981], giai: [[2, 1], [1, 3], [4, 5], [3, 5], [5, 0]],
    goi: 'Bồ Nông háu ăn quá. Bảo nó chờ Lợn.', ngo: 'Để Lợn gom đủ hai con Cua đã, rồi Bồ Nông ở đầu hàng kia mới nuốt Lợn.' },
  { ten: 'Xe buýt giờ tan tầm', con: ['lon', 'ga', 'caro', 'caro', 'tep', 'caro', 'bn'], luat: KE, vc: 'ran', moc: [280, 410, 642], giai: [[2, 1], [3, 1], [4, 5], [5, 1], [1, 0], [0, 6]],
    goi: 'Bồ Nông đứng cuối hàng, cứ để nó đợi.', ngo: 'Đợi cả hàng co lại thành một con rồi Bồ Nông mới nuốt: ai vội thì hỏng.' },
  { ten: 'Rắn làm thang', con: ['lon', 'caro', 'tep', 'ran', 'lon', 'ga'], vc: 'caco', moc: [270, 560, 1026], giai: [[2, 1], [1, 5], [5, 0], [0, 3], [3, 4]],
    goi: 'Rắn nuốt được cả con to hơn nó một cỡ.', ngo: 'Hai con Lợn bằng cỡ không nuốt được nhau, nhưng có Rắn đứng giữa thì được.' },
  { ten: 'Rắn đứng chót hàng', con: ['ga', 'oc', 'tep', 'nong', 'lon', 'noc', 'ran'], luat: KE, vc: 'ran', moc: [820, 1900, 3696], giai: [[2, 3], [3, 1], [1, 0], [0, 4], [5, 4], [4, 6]],
    goi: 'Rắn cỡ 4 mà đòi nằm ngoài cùng?', ngo: 'Rắn nuốt được Lợn nên để nó làm lớp ngoài cùng; Cá Nóc nhường cho Lợn.' },

  // 21–25: HỘI BIẾT NHỜ VẢ (Muỗi, Nhồng, Cáo, Chó Cứu Hộ)
  { ten: 'Muỗi chích Voi', con: ['ga', 'muoi', 'nong', 'voi', 'tep', 'ga'], vc: 'sau', moc: [110, 170, 264], giai: [[0, 3], [2, 3], [4, 1], [1, 3], [5, 3]],
    goi: 'Con nào nhiều hơi nhất thì đáng chích nhất.', ngo: 'Muỗi ôm Tép mà chích thẳng Voi: 16 hơi của Voi chui vào trong, được nhân thêm một lớp.' },
  { ten: 'Nhồng học nói', con: ['kien', 'lon', 'nhong', 'tep', 'bn', 'kien'], vc: 'sau', moc: [330, 480, 753], giai: [[0, 1], [2, 1], [3, 5], [5, 1], [1, 4]],
    goi: 'Muốn nhại thì mồm phải rảnh.', ngo: 'Nhồng đừng ngậm ai: đứng cạnh con nhiều điểm nhất mà nhại là bằng có hai con.' },
  { ten: 'Cáo mượn oai Voi', con: ['caro', 'cao', 'tep', 'soi', 'voi', 'ech'], vc: 'sau', moc: [300, 540, 676], giai: [[2, 0], [0, 5], [3, 1], [5, 1], [1, 4]],
    goi: 'Chủ phải to hơn hẳn, từ 3 cỡ trở lên, thì Cáo mới vênh.', ngo: 'Cáo chui thẳng vào bụng Voi (hơn nó 4 cỡ) thì nhân thêm 3. Hòn Sỏi lót cho bụng Cáo, đừng cho Ếch.' },
  { ten: 'Chó cứu hộ đến đây', con: ['voi', 'soi', 'cho', 'tep', 'ech', 'bn'], vc: 'sau', moc: [290, 470, 872], giai: [[1, 4], [3, 2], [4, 2], [2, 5], [5, 0]],
    goi: 'Chó phải ngậm thẳng Tép cơ.', ngo: 'Tép nằm cạnh Ếch trong bụng Chó, không nằm trong Ếch. Ếch ngậm tạm hòn Sỏi cho có nhân.' },
  { ten: 'Ba ghế trong bụng Cá Sấu', con: ['meo', 'soi', 'cao', 'sau', 'tep', 'nhong', 'ech', 'cho'], vc: 'sau', moc: [1200, 1600, 2691], giai: [[0, 3], [1, 6], [4, 7], [5, 3], [6, 2], [2, 7], [7, 3]],
    goi: 'Ba ghế, ba việc: tổ chính, làm khít, nhại lại.', ngo: 'Chó ngậm Tép với Cáo là tổ chính; Mèo làm bụng Cá Sấu vừa khít; Nhồng đứng cạnh nhại cả con Chó.' },

  // 26–30: BỤNG LỘN NGƯỢC
  { ten: 'Bé mà nuốt lớn', con: ['sau', 'tep', 'caro', 'voi', 'lon', 'sau'], luat: LON, vc: 'ban', moc: [490, 740, 1090], giai: [[0, 2], [3, 5], [5, 4], [4, 2], [2, 1]],
    goi: 'Mọi thứ lộn ngược: bắt đầu từ con to nhất.', ngo: 'Con to chui vào con bé. Cá Sấu thứ hai đừng ăn gì: để dành cho Cá Rô căng bụng.' },
  { ten: 'Ba anh em Kiến', con: ['lon', 'kien', 'bn', 'kien', 'tep', 'lon', 'bn', 'kien'], luat: LON, vc: 'ban', moc: [510, 910, 1140], giai: [[1, 4], [2, 0], [0, 3], [3, 4], [6, 5], [5, 7], [7, 4]],
    goi: 'Bụng Tép ba chỗ, mà Kiến thì có ba con.', ngo: 'Ba con Kiến ngồi đủ ba chỗ trong bụng Tép: hai con ôm hai tổ giống hệt, con thứ ba ngồi không cho đông.' },
  { ten: 'Ba chỗ, một con Nóc', con: ['sau', 'noc', 'lon', 'tep', 'ech', 'sau', 'lon'], luat: LON, vc: 'ban', moc: [860, 1400, 1914], giai: [[0, 2], [2, 4], [5, 4], [6, 4], [4, 1], [1, 3]],
    goi: 'Bụng Tép ba chỗ. Có nhất thiết phải đủ ba con?', ngo: 'Cho Cá Nóc ngậm cả tổ rồi chui vào bụng Tép: một mình nó cũng làm Tép căng bụng.' },
  { ten: 'Gà quay chắn lối', con: ['bn', 'soi', 'tep', 'kien', 'ga*', 'voi', 'lon'], luat: LON, vc: 'ban', moc: [600, 1000, 1952], giai: [[1, 2], [4, 2], [5, 0], [0, 6], [6, 3], [3, 2]],
    goi: 'Con chín rồi thì hết nuốt được ai.', ngo: 'Gà chín mà xen vào giữa hàng là cụt đường. Thả thẳng Gà với Sỏi vào bụng Tép, để cả hàng đi tiếp.' },
  { ten: 'Rắn lộn trái', con: ['chuot', 'lon', 'ran', 'ech', 'bn', 'ga', 'cua', 'tep'], luat: { ...KE, ...LON }, vc: 'ran', moc: [2100, 7400, 13566], giai: [[1, 0], [4, 5], [5, 3], [3, 2], [2, 0], [0, 6], [6, 7]],
    goi: 'Bụng lộn ngược thì Rắn nuốt được con bé hơn một cỡ. Gỡ từ giữa ra.', ngo: 'Gom từ giữa ra: Gà, Ếch rồi Rắn. Chuột ở đầu hàng nuốt cả Lợn lẫn Rắn, thế là Cua với tới nó.' },

  // 31–35: THỢ BẮT CHƯỚC (Trăn, Bò, Khỉ, Ễnh Ương)
  { ten: 'Trăn quấn bốn vòng', con: ['noc', 'sau', 'ga', 'tep', 'tran', 'noc', 'nong'], vc: 'cavoi', moc: [2200, 3700, 5052], giai: [[0, 1], [3, 6], [6, 5], [5, 2], [2, 4], [4, 1]],
    goi: 'Bên trong Trăn phải có đủ bốn lớp.', ngo: 'Trăn ôm đủ bốn lớp mới siết mạnh. Con Nóc thứ hai để dành làm căng Cá Sấu.' },
  { ten: 'Nhai lại cho kỹ', con: ['soi', 'bn', 'ech', 'tep', 'bo', 'cua', 'noc'], vc: 'cavoi', moc: [290, 420, 660], giai: [[0, 4], [3, 6], [5, 4], [6, 2], [2, 4]],
    goi: 'Bồ Nông rộng bụng, Bò thì ăn một tính hai.', ngo: 'Bò nhai lại hơn hẳn Bồ Nông rộng bụng. Cua với Sỏi vào thẳng bụng Bò cho căng, đừng nhét vào Ếch.' },
  { ten: 'Khỉ chép bài', con: ['ech', 'cua', 'khi', 'tep', 'noc', 'ech', 'ga'], vc: 'cavoi', moc: [1500, 2000, 3520], giai: [[0, 6], [1, 6], [3, 4], [4, 5], [5, 6], [6, 2]],
    goi: 'Khỉ chỉ chép bài của đứa ngồi ngay trong bụng nó.', ngo: 'Dồn Cua vào bụng Gà chứ đừng để trong Ếch: Gà nhân bao nhiêu, Khỉ chép thêm bấy nhiêu.' },
  { ten: 'Ếch muốn to bằng Bò', con: ['cua', 'bo', 'nong', 'enh', 'tep', 'ech', 'cua'], vc: 'cavoi', moc: [3200, 4500, 13047], giai: [[0, 3], [4, 2], [2, 6], [6, 5], [5, 3], [3, 1]],
    goi: 'Ễnh Ương ăn gì trước thì to lên trước.', ngo: 'Cho Ễnh Ương ăn con Cua lẻ trước: phình lên cỡ 4 mới nuốt nổi Ếch, thành cỡ 5 là khít bụng Bò.' },
  { ten: 'Mèo no, Khỉ chép, Bò nhai', con: ['enh', 'meo', 'khi', 'tep', 'bo', 'voi', 'meo', 'nong'], vc: 'cavoi', moc: [5000, 7000, 12867], giai: [[0, 1], [3, 7], [6, 5], [7, 1], [1, 2], [2, 4], [4, 5]],
    goi: 'Hai con Mèo: một con để ăn, một con để nằm ké.', ngo: 'Mèo no bụng cho Khỉ chép, rồi Bò nhai lại cả hai. Con Mèo kia ra tận bụng Voi nằm cho vừa khít.' },

  // 36–40: KHÁCH QUÝ (Hổ, Rắn Nuốt Đuôi, Tỳ Hưu, Rồng)
  { ten: 'Cáo mượn oai Hùm', con: ['ech', 'ho', 'tep', 'soi', 'cao', 'caro'], vc: 'rong', moc: [770, 1300, 1728], giai: [[2, 5], [3, 1], [5, 0], [0, 4], [4, 1]],
    goi: 'Hổ ghét có ai lảng vảng bên ngoài.', ngo: 'Cáo nằm thẳng trong bụng Hổ là vênh nhất. Hòn Sỏi cũng phải vào: sót ai ở ngoài là Hổ hết làm chúa.' },
  { ten: 'Tự cắn đuôi mình', con: ['noc', 'oro', 'ech', 'tep', 'meo', 'noc', 'nong'], vc: 'rong', moc: [9400, 15000, 21072], giai: [[0, 4], [3, 6], [6, 5], [5, 2], [2, 4], [4, 1]],
    goi: 'Nó chỉ ngậm được một con. Con nào cỡ nào cũng khít?', ngo: 'Mèo cỡ 4 chui vào con cỡ 9 vẫn khít: 4 × 4 = 16. Cá Nóc thứ hai để Mèo giữ.' },
  { ten: 'Một rừng hai Hổ', con: ['ho', 'cao', 'tyhuu', 'tep', 'ran', 'ho', 'cho', 'lon'], vc: 'rong', moc: [2100, 4700, 8610], giai: [[0, 2], [1, 6], [3, 6], [6, 4], [4, 7], [7, 5]],
    goi: 'Tỳ Hưu đang đói, mà rừng thì thừa một chúa.', ngo: 'Cúng một con Hổ cho Tỳ Hưu: Tép thêm 12 hơi, con Hổ còn lại thành chúa rừng.' },
  { ten: 'Rồng ăn cỗ', con: ['caro', 'chuot', 'rong', 'tl', 'tep', 'ech', 'cua', 'lon'], vc: 'rong', moc: [1700, 2500, 3825], giai: [[0, 1], [4, 3], [3, 1], [1, 7], [5, 7], [6, 7], [7, 2]],
    goi: 'Rồng đếm món, không đếm miếng.', ngo: 'Mỗi loài có mặt là Rồng nhân thêm 1: xếp sao cho cả bảy loài đều chui lọt.' },
  { ten: 'Không cúng ai cả', con: ['tran', 'cho', 'tyhuu', 'tep', 'voi', 'ran', 'oro', 'khi'], vc: 'rong', moc: [32000, 91000, 166736], giai: [[3, 1], [1, 5], [5, 7], [7, 0], [0, 4], [4, 6]],
    goi: 'Tỳ Hưu nhìn hau háu. Kệ nó.', ngo: 'Con nào cũng đáng một lớp bụng. Tép bé nhất, nằm sâu nhất, được nhân lên nhiều nhất.' },
];
