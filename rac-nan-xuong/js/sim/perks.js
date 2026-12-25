// Toa thuốc (nâng cấp, chọn 1 trong 3 sau mỗi ca). Mỗi toa bẻ đúng một luật. (Studio Đỏ - combat giữ file này)
// mods là bảng số mà mọi luật đọc; toa chỉ được sửa mods. Chỗ dùng từng số ghi ở cuối dòng.

export const MODS = () => ({
  hpMax: 0, speed: 1, dashCd: 1, dashLen: 1, racInv: 0,                                       // người (player.js)
  gunDmg: 1, fireRate: 1, range: 0, extraShot: 0, bounce: 0,                                  // súng (player.js)
  soften: 1, armorDmg: 1, reheat: 1, ripeTime: 1, relapse: 1, holdHeat: 0, warmRow: false, warmSoft: 1, hotWarm: 1,    // khớp mềm, chín, nguội, sưởi khớp bên (spine.js)
  chainJump: 0, finaleSkip: 0, gang: false, after: 0, racRange: 1, racHeal: 0, racWave: 1,    // cú RẮC (world.js, spine.js)
  popSoften: 0, oilGain: 1, oilWarm: 0, oilSoft: 0,                                                       // Cục Đau, giọt dầu (minions.js, world.js)
  dashSoften: 0, grazeFire: 0, dai: false, daiDoi: 0,                                                           // lướt, né sát, đỡ đòn (player.js, world.js)
  remedyCd: 1, remedyPow: 1, remedyCharge: 0, oilOnly: false,                                 // bài thuốc (remedies.js)
});

/** {id, ten, mota (một câu, ≤ 70 chữ), nhom, icon (từ khóa để vẽ), hop: [toa ăn ý], de: dễ hiểu ngay từ lần chọn đầu, add(mods)} */
export const TOA = [
  { id: 'caoho', ten: 'Cao Con Hổ', nhom: 'giữ ấm', icon: 'hu-cao', de: true, hop: ['ruouthuoc', 'duchan'],
    mota: 'Khớp vừa chín giữ nóng nguyên 8 giây, sưởi khớp bên mềm mau hơn.', add: m => { m.holdHeat += 8; m.hotWarm = 1.5; } },
  { id: 'chanam', ten: 'Chăn Ấm', nhom: 'giữ ấm', icon: 'chan-bong', hop: ['daunong', 'ruouthuoc'],
    mota: 'Ba khớp chín liền nhau thì ngừng nguội, sưởi khớp bên mềm mau hơn.', add: m => { m.warmRow = true; m.warmSoft *= 1.3; } },

  { id: 'machlac', ten: 'Mạch Lạc', nhom: 'chuỗi', icon: 'cau-noi', hop: ['rungdoi', 'duchan'],
    mota: 'Khớp cứng kẹp giữa hai khớp chín thì sóng RẮC nhảy qua, chữa luôn.', add: m => { m.chainJump += 1; m.finaleSkip += 1; } },
  { id: 'gangsat', ten: 'Găng Sắt', nhom: 'chuỗi', icon: 'gang-tay', de: true, hop: ['duchan', 'machlac'],
    mota: 'Cú đạp ép chín luôn một khớp cứng sát mép chuỗi.', add: m => { m.gang = true; m.finaleSkip += 1; } },
  { id: 'duchan', ten: 'Dư Chấn', nhom: 'chuỗi', icon: 'song-rung', hop: ['gangsat', 'caoho'],
    mota: 'RẮC xong, mọi khớp cứng còn lại mềm theo. Chuỗi càng dài càng mềm.', add: m => { m.after += 18; } },
  { id: 'ruouthuoc', ten: 'Rượu Thuốc', nhom: 'chuỗi', icon: 'binh-ruou', de: true, hop: ['caoho', 'chanam'],
    mota: 'Chuỗi từ 2 khớp cho thêm 1 tim. Đầy tim vẫn cộng, dư tối đa 2.', add: m => { m.racHeal += 1; } },

  { id: 'ngaicuu', ten: 'Ngải Cứu', nhom: 'Cục Đau', icon: 'la-ngai', de: true, hop: ['daunong', 'thuocdang'],
    mota: 'Cục Đau vỡ gần khớp cứng nào thì khớp đó mềm đi.', add: m => { m.popSoften += 7; } },
  { id: 'daunong', ten: 'Dầu Nóng', nhom: 'Cục Đau', icon: 'giot-dau', hop: ['ngaicuu', 'chanam'],
    mota: 'Nhặt giọt dầu thì khớp chín nóng lại, khớp cứng mềm thêm một chút.', add: m => { m.oilWarm += 0.2; m.oilSoft += 1.7; } },

  { id: 'rungdoi', ten: 'Đầu Rung Đôi', nhom: 'tay chân', icon: 'dan-nay', de: true, hop: ['machlac', 'trada'],
    mota: 'Đạn trúng khớp thì nảy tiếp sang khớp cứng kế bên, nhẹ tay hơn.', add: m => { m.bounce += 1; } },
  { id: 'deptoong', ten: 'Dép Tổ Ong', nhom: 'tay chân', icon: 'chiec-dep', hop: ['trada', 'dailung'],
    mota: 'Lướt mau hồi hơn. Lướt xuyên khớp nào thì khớp đó mềm hẳn đi.', add: m => { m.dashSoften += 48; m.dashCd *= 1.35; } },
  { id: 'trada', ten: 'Trà Đá', nhom: 'tay chân', icon: 'ly-tra', hop: ['dailung', 'deptoong'],
    mota: 'Tay nhanh hơn. Lướt né sát một đòn thì bắn gấp rưỡi 4 giây.', add: m => { m.fireRate *= 1.07; m.grazeFire = 4; } },
  { id: 'dailung', ten: 'Đai Lưng', nhom: 'tay chân', icon: 'dai-lung', hop: ['trada', 'deptoong'],
    mota: 'Lướt né sát thì đai đỡ giùm đòn kế, dội vào trùm. Nghỉ 12 giây.', add: m => { m.dai = true; m.daiDoi = 45; } },

  { id: 'haithang', ten: 'Hai Thang', nhom: 'bài thuốc', icon: 'hai-goi', de: true, hop: ['thuocdang', 'daunong'],
    mota: 'Bài thuốc tung được hai lần liền, chờ cũng nhanh hơn.', add: m => { m.remedyCharge += 1; m.remedyCd *= 0.88; } },
  { id: 'thuocdang', ten: 'Thuốc Đắng', nhom: 'bài thuốc', icon: 'chen-thuoc', hop: ['ngaicuu', 'haithang'],
    mota: 'Bài thuốc mạnh gấp đôi, nhưng chỉ giọt dầu mới hồi được.', add: m => { m.remedyPow *= 2; m.oilOnly = true; m.oilGain *= 3.4; } },
];

/** ids: mã toa, hoặc object có hàm add (người phụ, luật vui của Ca trực đêm). */
export function applyPerks(ids) {
  const m = MODS();
  for (const t of ids || []) (typeof t === 'object' ? t : TOA.find(q => q.id === t))?.add(m);
  return m;
}

/** Bốc n toa chưa có để người chơi chọn. Khác nhóm nhau nếu còn đủ. Lần đầu chắc chắn có một toa dễ hiểu,
 *  về sau chắc chắn có một toa ăn ý với thứ đang cầm (nếu còn), để ai cũng xây được một lối chơi. */
export function boc(rng, daCo = [], n = 3) {
  const co = new Set(daCo), con = rng.shuffle(TOA.filter(t => !co.has(t.id))), out = [];
  const lay = ok => { const i = con.findIndex(ok); if (i >= 0) out.push(con.splice(i, 1)[0]); return i >= 0; };
  if (n > 0) lay(co.size ? t => t.hop.some(id => co.has(id)) : t => t.de);
  while (out.length < n && con.length) if (!lay(t => !out.some(o => o.nhom === t.nhom))) lay(() => true);
  return rng.shuffle(out);
}
