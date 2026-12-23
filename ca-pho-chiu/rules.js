// LUẬT CHƠI: phần thuần logic, không vẽ gì. Trang web và máy giải dùng chung file này.
(function (root) {
  // 7 món. Mỗi món bẻ đúng một luật của cả con phố.
  const MON = [
    { id: 'NHE',  ten: 'Quạt mo nhẹ bẫng',  nhan: 'Nhẹ',  luat: 'Đồ vật nhẹ hơn không khí.' },
    { id: 'TO',   ten: 'Kính lúp phồng',    nhan: 'To',   luat: 'Con vật và đồ ăn to gấp ba.' },
    { id: 'TRON', ten: 'Xà bông lát đường', nhan: 'Trơn', luat: 'Mặt đường hết ma sát.' },
    { id: 'MUA',  ten: 'Ô gọi mưa',         nhan: 'Mưa',  luat: 'Mở ô ra là trời đổ mưa.' },
    { id: 'HAI',  ten: 'Con dấu nhân đôi',  nhan: 'Hai',  luat: 'Mọi thứ đều có thêm một bản sao.' },
    { id: 'NOI',  ten: 'Loa mượn giọng',    nhan: 'Nói',  luat: 'Đồ vật và con vật biết nói.' },
    { id: 'DEM',  ten: 'Rèm kéo đêm',       nhan: 'Đêm',  luat: 'Kéo rèm xuống là trời tối.' }
  ];
  const IDS = MON.map(m => m.id);
  const TROI = ['MUA', 'DEM']; // chuyện của trời: luôn trùm cả phố, không đặt riêng một khúc được

  // Từ các món đang ở ngoài phố suy ra chuyện gì đang xảy ra.
  // so = tổng số món đang ở ngoài, tính cả hai khúc phố.
  function tinh(ds, so = ds.length) {
    const t = {}; IDS.forEach(i => t[i] = ds.includes(i));
    t.UOT = t.MUA && !t.NHE;            // mưa rơi xuống thật
    t.NGUOC = t.MUA && t.NHE;           // mưa rơi ngược lên trời
    t.SUOI = t.UOT && t.TRON;           // đường thành máng trượt
    t.RAM = t.NHE && t.TO;              // gà khổng lồ bay che nắng
    t.TOI = t.DEM && !t.HAI;            // tối thật
    t.TRANG = t.DEM && t.HAI;           // hai mặt trăng, sáng trưng
    t.CAI = t.NOI && t.HAI;             // đồ vật cãi nhau với bản sao
    t.GAY = t.NOI && t.TO;              // con gà to nói to
    t.ON = t.CAI || t.GAY;
    t.RU = t.DEM && t.NOI && !t.ON;     // đồ vật thì thầm kể chuyện
    t.RAU = t.UOT && t.TO;              // rau muống mọc quá mái nhà
    t.SO = so; t.LOAN = ['NGUOC', 'SUOI', 'RAM', 'TRANG', 'CAI', 'GAY', 'RU', 'RAU'].filter(i => t[i]).length;
    return t;
  }

  // Sổ tai nạn: hai món gặp nhau đẻ ra chuyện thứ ba.
  const TAINAN = [
    { id: 'NGUOC', ten: 'Mưa ngược', cap: ['MUA', 'NHE'], ke: 'Nước mưa cũng là đồ vật. Nhẹ rồi thì nó rơi lên trời, dưới đất khô ráo.' },
    { id: 'SUOI', ten: 'Phố máng trượt', cap: ['MUA', 'TRON'], ke: 'Đường trơn gặp nước thành suối. Ai ra khỏi nhà cũng tới nơi, có điều không chọn được nơi.' },
    { id: 'RAM', ten: 'Gà che trời', cap: ['NHE', 'TO'], ke: 'Con gà to bằng cái nhà, nhẹ bằng cái lông. Nó bay lên và che hết nắng.' },
    { id: 'TRANG', ten: 'Hai mặt trăng', cap: ['DEM', 'HAI'], ke: 'Mặt trăng cũng bị nhân đôi. Nửa đêm mà sáng như ban ngày.' },
    { id: 'CAI', ten: 'Cãi nhau với chính mình', cap: ['NOI', 'HAI'], ke: 'Cái nồi gặp cái nồi giống hệt nó. Không bên nào chịu nhận mình là bản sao.' },
    { id: 'GAY', ten: 'Gà to nói to', cap: ['NOI', 'TO'], ke: 'Con gà to gấp ba thì giọng cũng to gấp ba. Kính cửa sổ rung bần bật.' },
    { id: 'RU', ten: 'Đồ vật kể chuyện', cap: ['DEM', 'NOI'], ke: 'Trời tối thì đồ vật tự hạ giọng, thì thầm kể chuyện đời mình.' },
    { id: 'RAU', ten: 'Rau quá mái nhà', cap: ['MUA', 'TO'], ke: 'Rau cũng là đồ ăn. Tưới một trận là cao hơn cột điện.' }
  ];

  // Người trên phố. ok(t): hôm nay người này có chịu không.
  const NGUOI = {
    batu:   { ten: 'Bà Tư', xin: 'Cái tủ gỗ nặng quá, tui đẩy từ Tết tới giờ chưa vô tới nhà.', ok: t => t.NHE || t.TRON,
      vui: t => t.NHE ? 'Tủ tự bay vô nhà. Nó còn lịch sự gõ cửa.' : 'Đẩy một ngón tay là tủ chạy. Giờ đang rượt theo nó.', buon: () => 'Cái tủ vẫn nằm giữa đường. Nó thắng.' },
    pho:    { ten: 'Anh Phở', xin: 'Khách đông mà nồi phở bé tí. Cho anh thêm phở, cách nào cũng được.', ok: t => t.TO || t.HAI,
      vui: t => t.HAI ? 'Hai nồi! Khách ăn nồi nào cũng khen nồi kia.' : 'Một tô mười người ăn. Có người đang tắm trong đó.', buon: () => 'Hết phở từ sáu giờ sáng. Khách húp nước rửa rau.' },
    na:     { ten: 'Bé Na', xin: 'Cháu muốn ngắm sao, mà ngoại bắt ngủ trước khi có sao.', ok: t => t.TOI && !t.UOT,
      vui: () => 'Cháu đếm được 412 ngôi. Có ngôi nháy mắt lại.', buon: t => t.TRANG ? 'Hai trăng chói quá, sao trốn hết rồi.' : t.DEM ? 'Mây mưa che hết sao của cháu.' : 'Trời sáng thế này thì sao ở đâu ra ạ?' },
    ongbay: { ten: 'Ông Bảy', xin: 'Tôi mất ngủ ba hôm rồi. Xin một chỗ râm mát và yên.', ok: t => (t.TOI || t.RAM) && !t.ON,
      vui: t => t.TOI ? 'Khò khò. (Ông đang ngủ, xin đừng bấm.)' : 'Nằm dưới bóng con gà mát rượi. Mong nó đừng ị.', buon: t => t.ON ? 'Cái ấm nhà tôi đang cãi nhau! Ngủ kiểu gì?' : 'Nắng chiếu thẳng vào mặt đây này.' },
    hoa:    { ten: 'Cô Hoa', xin: 'Luống rau khô nứt cả đất. Rau của cô cần nước.', ok: t => t.UOT,
      vui: t => t.RAU ? 'Rau muống cao hơn cột điện! Hái bằng thang cứu hỏa.' : 'Rau uống no rồi, còn ợ một cái.', buon: t => t.NGUOC ? 'Có mưa mà mưa bay lên trời! Rau nhìn theo tủi thân.' : 'Rau khát tới mức xin nước mắm.' },
    lan:    { ten: 'Chị Lan', xin: 'Em mới phơi ba chậu đồ. Làm ơn đừng để ướt.', ok: t => !t.UOT,
      vui: t => t.NGUOC ? 'Mưa bay ngược mà đồ vẫn khô. Em không hỏi nữa.' : 'Đồ khô cong, đứng được một mình.', buon: () => 'Ba chậu đồ! Giặt lại lần thứ tư!' },
    ship:   { ten: 'Anh Ship', xin: 'Xe hết xăng mà còn mười hai đơn. Có cách nào xe tự chạy không?', ok: t => t.TRON,
      vui: t => t.SUOI ? 'Trôi một vòng là xong mười hai đơn. Đánh giá năm sao, hơi ẩm.' : 'Đẩy một cái đi luôn ba phường. Chưa biết dừng sao.', buon: () => 'Đơn nguội rồi. Khách cũng nguội rồi.' },
    cusau:  { ten: 'Cụ Sáu', xin: 'Chân cụ yếu lắm. Đừng để cụ ngã đau.', ok: t => !t.TRON || t.NHE,
      vui: t => t.TRON ? 'Cụ ngã rồi, mà ngã như chiếc lá. Làm lại phát nữa.' : 'Cụ đi vững, cảm ơn cháu.', buon: () => 'Đường trơn thế này cụ ngã bốn lần rồi!' },
    tapho:  { ten: 'Cô Tạp Hóa', xin: 'Hàng cô bày hết ngoài sạp. Đừng để món nào bay mất.', ok: t => !t.NHE,
      vui: () => 'Đủ hàng, đủ tiền thối. Một ngày đẹp.', buon: () => 'Mì gói bay hết rồi! Chim đang ăn tôm chua cay!' },
    bin:    { ten: 'Cậu Bin', xin: 'Ở phố này không ai chơi với em hết.', ok: t => t.NOI || t.HAI,
      vui: t => t.HAI ? 'Em chơi cờ với em kia. Hòa mãi thôi.' : 'Em chơi trốn tìm với cái ghế. Nó tìm dở lắm.', buon: () => 'Em đá bóng với bức tường. Tường thắng 3–0.' },
    meo:    { ten: 'Mèo Mướp', xin: 'Meo. Meo meo? Meo!', dich: 'Con cá này bé quá. Đem con khác to hơn ra đây.', ok: t => t.TO,
      vui: t => t.NOI ? 'Tạm được. Ngươi có thể lui.' : 'Meo~ (nằm ngửa ra)', buon: t => t.NOI ? 'Con cá này bé quá. Đem con khác to hơn ra đây.' : 'Meo!! (không ai hiểu nó nói gì)' },
    teo:    { ten: 'Anh Tèo', xin: 'Nghề của tui ngại chỗ sáng. Đừng hỏi nghề gì.', ok: t => t.TOI || t.RAM,
      vui: t => t.TOI ? 'Tối rồi, tui đi làm đây. Mai nhà nào mất gì thì thôi nha.' : 'Bóng con gà đậm ghê. Hợp với nghề tui.', buon: t => t.TRANG ? 'Hai mặt trăng? Vậy tui xin nghỉ phép.' : 'Sáng vầy ai cũng thấy mặt tui hết.' },
    cogiao: { ten: 'Cô Giáo', xin: 'Lớp đang thi. Cấm nhắc bài, kể cả cái bàn.', ok: t => !t.NOI,
      vui: () => 'Yên tĩnh. Cả lớp sai đều nhau.', buon: () => 'Cái bàn vừa đọc đáp án câu 7! Mà còn đọc sai!' },
    cuoi:   { ten: 'Chú Rể', xin: 'Đám cưới thiếu nửa số mâm. Với lại đừng mưa ướt nha.', ok: t => t.HAI && !t.UOT,
      vui: () => 'Đủ mâm rồi! Giờ có hai mẹ vợ.', buon: t => t.UOT ? 'Ướt hết rạp cưới rồi!' : 'Hai mươi khách chung một đĩa xôi.' },
    khituong: { ten: 'Anh Dự Báo', xin: 'Tôi lỡ nói trên tivi: hôm nay mưa to nhưng không ai bị ướt.', ok: t => t.NGUOC,
      vui: () => 'Đúng từng chữ! Lần đầu tiên trong đời tôi!', buon: t => t.UOT ? 'Có mưa rồi, nhưng dân ướt nhẹp. Mới đúng một nửa.' : 'Chưa có mưa. Đài gọi tôi lên phòng họp rồi.' },
    anh:    { ten: 'Bác Chụp Ảnh', xin: 'Tôi cần một tấm chụp lúc nửa đêm mà sáng như ban ngày.', ok: t => t.TRANG,
      vui: () => 'Hai mặt trăng trong một khung hình! Để đời!', buon: t => t.DEM ? 'Đêm rồi, mà tối thui. Ảnh ra màu đen.' : 'Đây là ban ngày. Ban ngày thì ai chẳng chụp được.' },
    bano:   { ten: 'Dì Bán Ô', xin: 'Dì ôm bốn chục cái ô mà nắng suốt. Khách đâu ra?', ok: t => t.MUA || t.RAM,
      vui: t => t.MUA ? (t.NGUOC ? 'Mưa từ dưới lên, khách mua ô che chân!' : 'Hết ô rồi, dì bán luôn cái dì đang che.') : 'Khách mua ô để đỡ lông gà rơi.', buon: () => 'Nắng chang chang. Dì ngồi dưới bốn chục cái ô.' },
    ga:     { ten: 'Gà Trống', xin: 'Ò ó o... o... (giọng bé tí, cả phố không ai dậy)', dich: 'Ta muốn CẢ PHỐ phải nghe ta nói!', ok: t => t.GAY,
      vui: () => 'TA! LÀ! GÀ! Sáu giờ rồi, dậy hết đi!', buon: t => t.NOI ? 'Ta nói được rồi mà bé quá, chẳng ai nghe.' : t.TO ? 'Ò Ó O! (to thật, mà chẳng ai hiểu)' : 'Ò ó o... (không ai để ý)' },
    congvien: { ten: 'Ông Giám Đốc', xin: 'Mai khai trương công viên nước mà tôi quên xây máng trượt.', ok: t => t.SUOI,
      vui: () => 'Máng trượt dài ba cây số, vé năm chục một lượt!', buon: t => t.TRON ? 'Trơn rồi, nhưng thiếu nước. Khách trượt bỏng mông.' : t.UOT ? 'Nước có rồi, mà chẳng ai trượt được.' : 'Khách tới rồi, tôi đang cho họ xem ảnh cái hồ.' },
    meru:   { ten: 'Mẹ Cu Tí', xin: 'Cu Tí chỉ ngủ khi trời tối và có ai kể chuyện nho nhỏ.', ok: t => t.RU,
      vui: () => 'Cái chổi kể chuyện hay quá. Tí ngủ rồi, em cũng sắp.', buon: t => t.ON ? 'Ồn quá! Tí dậy rồi, giờ nó kể chuyện lại cho em.' : t.DEM ? 'Tối rồi mà ai kể bây giờ? Em hết chuyện từ tháng trước.' : 'Tí mở mắt thao láo. Nó nhìn em. Em nhìn nó.' },
    totruong: { ten: 'Bác Tổ Trưởng', xin: 'Tổ dân phố chỉ cho phép ba món lạ mỗi ngày. Quá là tôi lập biên bản.', ok: t => t.SO <= 3,
      vui: t => t.SO ? `Mới có ${t.SO} món. Được, tôi ký.` : 'Không món nào? Lần đầu tôi ký mà không thở dài.', buon: t => `${t.SO} món rồi! Tôi viết biên bản hết mực luôn!` },
    mi:     { ten: 'Mi Quay Clip', xin: 'Em cần hai chuyện lạ cùng lúc, chứ một chuyện thì ai xem.', ok: t => t.LOAN >= 2,
      vui: t => `${t.LOAN} chuyện lạ một khung hình! Triệu lượt xem là cái chắc.`, buon: t => t.LOAN ? 'Mới một chuyện lạ. Hôm qua người ta coi rồi.' : 'Phố bình thường quá, em quay cái cột điện đỡ.' },
    ngoai:  { ten: 'Bà Ngoại', xin: 'Ngoại muốn ngồi ngó con phố y như hồi chưa có tiệm.', ok: t => !t.SO,
      vui: () => 'Đó. Phố nhà mình đây. Có thiếu gì đâu con.', buon: () => 'Đẹp thì đẹp, mà ngoại không nhận ra nhà mình.' }
  };

  /* Cách đặt: { id: 0 | 1 | 2 | 3 } — 0 trên kệ, 1 đầu phố, 2 cuối phố, 3 cả phố.
     Phố chưa chia khúc thì món nào cũng là 0 hoặc 3. */
  const nguoiCua = man => [man.nguoi, man.cuoi || []];
  const khuc = (dat, z) => { const n = IDS.filter(i => dat[i]).length; return tinh(IDS.filter(i => dat[i] & z), n); };
  const cho = (man, id) => man.ket?.includes(id) ? [3] : !man.ke.includes(id) ? [0] : man.cuoi && !TROI.includes(id) ? [0, 1, 2] : [0, 3];
  function moiCach(man) { return IDS.reduce((ds, id) => ds.flatMap(d => cho(man, id).map(v => ({ ...d, [id]: v }))), [{}]); }
  const dem = dat => IDS.filter(i => dat[i]).length;
  function dung(man, dat) { const a = khuc(dat, 1), b = khuc(dat, 2), [d, c] = nguoiCua(man); return d.every(n => NGUOI[n].ok(a)) && c.every(n => NGUOI[n].ok(b)); }
  const giai = man => moiCach(man).filter(d => dung(man, d)).sort((a, b) => dem(a) - dem(b));

  // 24 ngày. ke: món có trên kệ · ket: món kẹt ngoài phố, không đòi về được · bat: món đang ở ngoài lúc đầu ngày.
  const MAN = [
    { ten: 'Khai trương', ke: ['NHE', 'TRON'], nguoi: ['batu', 'cusau'], ke_chuyen: 'Ông nội để lại cho bạn cái tiệm và một tờ giấy: “Cho mượn thì được. Nhớ là cả phố cùng chịu.”' },
    { ten: 'Khách thứ hai, rắc rối thứ hai', ke: ['NHE', 'TRON', 'TO'], nguoi: ['batu', 'pho', 'tapho'], ke_chuyen: 'Giúp người này mà đừng hại người kia. Nghe dễ ghê.' },
    { ten: 'Rau với cá', ke: ['NHE', 'TO', 'MUA'], nguoi: ['hoa', 'tapho', 'meo'], ke_chuyen: 'Có một vị khách mới. Vị này chỉ nói đúng một chữ.' },
    { ten: 'Lỡ lời trên tivi', ke: ['NHE', 'TO', 'TRON', 'MUA'], nguoi: ['khituong', 'bano', 'batu', 'cusau'], ke_chuyen: 'Hai món đứng riêng thì hiền. Đứng cạnh nhau thì chưa chắc.' },
    { ten: 'Bóng râm biết bay', ke: ['NHE', 'TO', 'TRON', 'NOI'], nguoi: ['ongbay', 'teo', 'cusau', 'pho'], ke_chuyen: 'Tiệm chưa có rèm kéo đêm. Muốn có bóng tối thì phải nghĩ cách khác.' },
    { ten: 'Công viên nước', ke: ['NHE', 'TO', 'TRON', 'MUA', 'NOI'], nguoi: ['congvien', 'pho', 'hoa', 'cogiao'], ke_chuyen: 'Ông Giám Đốc cần một cái máng trượt trước bữa trưa.' },
    { ten: 'Chuyện kể nho nhỏ', ke: ['TO', 'TRON', 'NOI', 'DEM', 'MUA'], nguoi: ['meru', 'na', 'cusau', 'bin'], ke_chuyen: 'Rèm kéo đêm về tới tiệm rồi. Từ nay bạn quyết định mấy giờ thì tối.' },
    { ten: 'Đám cưới lúc nửa đêm', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'DEM'], nguoi: ['anh', 'cuoi', 'teo'], ke_chuyen: 'Con dấu nhân đôi về tiệm. Nó đóng dấu lên mọi thứ, kể cả thứ ở trên trời.' },
    { ten: 'Ngày của gà', ke: ['NHE', 'TO', 'TRON', 'MUA', 'NOI', 'DEM'], nguoi: ['ga', 'lan', 'ship', 'tapho', 'teo'], ke_chuyen: 'Con gà đứng trước cửa tiệm từ bốn giờ sáng. Nó có chuyện muốn nói.' },
    { ten: 'Cái ô kẹt cứng', ke: ['NHE', 'TO', 'TRON', 'HAI', 'NOI', 'DEM'], ket: ['MUA'], nguoi: ['cuoi', 'ongbay', 'ship', 'meo'], ke_chuyen: 'Hôm qua ai đó mở ô rồi làm gãy chốt. Hôm nay mưa, hết đường đòi về.' },
    { ten: 'Ai cũng có lý', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['ongbay', 'lan', 'ship', 'tapho', 'bin'], ke_chuyen: 'Đủ bảy món trên kệ, năm người trước cửa, và không ai chịu nhường ai.' },
    { ten: 'Năm người, năm kiểu', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['na', 'ship', 'bin', 'meo', 'khituong'], ke_chuyen: 'Cậu Bin muốn có bạn, con mèo muốn có cá, anh Dự Báo muốn giữ việc.' },
    { ten: 'Hết sạch kệ', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['ship', 'khituong', 'anh', 'ga'], ke_chuyen: 'Ông nội từng dặn: đừng bao giờ cho mượn hết cùng một ngày.' },
    // ---- từ đây phố chia hai khúc: nguoi đứng đầu phố, cuoi đứng cuối phố ----
    { ten: 'Vạch kẻ giữa đường', ke: ['NHE', 'TRON'], nguoi: ['batu'], cuoi: ['tapho', 'cusau'], ke_chuyen: 'Phường kẻ một vạch qua đường. Từ nay món nào đặt ở khúc nào thì chỉ khúc đó chịu.' },
    { ten: 'Trời thì chung', ke: ['NHE', 'TO', 'TRON', 'MUA'], nguoi: ['bano', 'tapho'], cuoi: ['lan', 'ship', 'totruong'], ke_chuyen: 'Vạch kẻ được đường chứ không kẻ được trời: mưa và đêm vẫn trùm cả phố.' },
    { ten: 'Biên bản số một', ke: ['NHE', 'TO', 'MUA', 'HAI', 'NOI'], nguoi: ['pho', 'totruong'], cuoi: ['hoa', 'bin', 'cogiao'], ke_chuyen: 'Bác Tổ Trưởng tới thăm tiệm, mang theo một cây bút và rất nhiều giấy.' },
    { ten: 'Cưới đầu phố, sao cuối phố', ke: ['NHE', 'TO', 'TRON', 'HAI', 'DEM'], nguoi: ['cuoi', 'totruong'], cuoi: ['na', 'tapho', 'batu'], ke_chuyen: 'Đầu phố hai mặt trăng, cuối phố không cái nào. Bé Na hỏi: vậy trăng của ai?' },
    { ten: 'Triệu lượt xem', ke: ['NHE', 'TO', 'TRON', 'HAI', 'NOI', 'DEM'], nguoi: ['lan', 'totruong'], cuoi: ['meo', 'tapho', 'mi'], ke_chuyen: 'Mi Quay Clip dựng chân máy ngay giữa đường. Cô không quay chuyện bình thường.' },
    { ten: 'Bạn của Bin', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['bin', 'na'], cuoi: ['batu', 'totruong', 'cusau'], ke_chuyen: 'Hai đứa nhỏ ở đầu phố, ba người lớn khó tính ở cuối phố. Chỉ được ba món.' },
    { ten: 'Bên nước bên khô', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['ongbay', 'congvien', 'meo'], cuoi: ['tapho', 'cogiao', 'teo'], ke_chuyen: 'Ông Giám Đốc mở chi nhánh hai. Lần này ông Bảy nằm ngủ ngay cạnh máng trượt.' },
    { ten: 'Sáu món, sáu chỗ', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['pho', 'ongbay', 'congvien'], cuoi: ['cogiao', 'lan', 'anh'], ke_chuyen: 'Đầu phố đòi tối và ướt. Cuối phố đòi sáng và khô. Mà trời thì có một.' },
    { ten: 'Dự báo cho nửa phố', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['mi', 'teo'], cuoi: ['khituong', 'bin', 'ship'], ke_chuyen: 'Anh Dự Báo rút kinh nghiệm: lần này chỉ dám hứa cho cuối phố.' },
    { ten: 'Hết sạch kệ, lần hai', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], nguoi: ['congvien', 'anh'], cuoi: ['bin', 'khituong', 'meo'], ke_chuyen: 'Cả bảy món, hai khúc phố, một mình bạn. Ông nội chắc đang cười.' },
    { ten: 'Phố hồi chưa có tiệm', ke: ['NHE', 'TO', 'TRON', 'MUA', 'HAI', 'NOI', 'DEM'], bat: { NHE: 1, TO: 1, TRON: 1, MUA: 3, HAI: 2, NOI: 2, DEM: 3 }, nguoi: ['ngoai', 'cusau', 'tapho'], cuoi: ['cogiao', 'lan'], ke_chuyen: 'Sáng nay cả bảy món vẫn ở ngoài phố. Người gõ cửa đầu tiên là Bà Ngoại.' }
  ];

  // Phố ngẫu nhiên: nhóm khách chỉ có đúng một lời giải và không ai thừa. hai = phố chia khúc.
  const bang = {};
  function lapBang(hai) { // tính sẵn ai chịu được ở cách đặt nào, để bốc thăm không phải giải lại từ đầu
    if (bang[hai]) return bang[hai];
    const cach = moiCach({ ke: IDS, nguoi: [], cuoi: hai ? [] : null }), N = Object.keys(NGUOI).filter(n => n !== 'ngoai'), o = {};
    for (const z of hai ? [1, 2] : [1]) { const t = cach.map(d => khuc(d, z)); N.forEach(n => o[n + z] = Uint8Array.from(t, q => NGUOI[n].ok(q) ? 1 : 0)); }
    return bang[hai] = { n: cach.length, N, o };
  }
  function sinh(hat, hai = false) {
    let a = hat >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const { n, N, o } = lapBang(hai), duy = c => { let d = 0; for (let i = 0; i < n; i++) { let k = 0; while (k < c.length && o[c[k]][i]) k++; if (k === c.length && ++d > 1) return false; } return d === 1; };
    for (let i = 0; i < 60000; i++) {
      const k = hai ? 5 + (r() < .5) : 4 + (r() < .6), c = [], co = new Set;
      while (c.length < k) { const q = N[r() * N.length | 0]; if (!co.has(q)) { co.add(q); c.push(q + (hai && c.length >= k >> 1 ? 2 : 1)); } }
      if (!duy(c) || c.some(x => duy(c.filter(y => y !== x)))) continue;
      const lay = z => c.filter(q => q.endsWith(z)).map(q => q.slice(0, -1));
      return { ten: hai ? 'Phố hai khúc hôm nay' : 'Phố hôm nay', ke: IDS, nguoi: lay('1'), ...(hai && { cuoi: lay('2') }), ke_chuyen: 'Khách ngẫu nhiên. Máy giải bảo đảm có đúng một cách.' };
    }
  }
  root.LUAT = { MAN, sinh, TROI, khuc, cho, dem, dung, nguoiCua, MON, IDS, TAINAN, NGUOI, tinh, giai };
})(typeof window === 'undefined' ? globalThis : window);
