// Bảng của bộ máy âm thanh: tiếng nào đi đường nào, dày cỡ nào, và mỗi động tác, mỗi đòn của trùm kêu tiếng gì. (Studio Xanh - tiếng động giữ)
// Tên tiếng ở đây là tên NHÓM trong audio/manifest.json (sung1..sung6 thuộc nhóm "sung"). Nhóm chưa có tiếng thì máy im lặng bỏ qua.

/** nhóm: [đường, cách nhau tối thiểu (s), số tiếng cùng lúc, lệch cao độ (± bán cung), lệch to (± dB), ưu tiên 0..9, phần gửi vang] */
export const LUAT = {
  sung: ['sung', .06, 3, .55, 1.4, 0, 0], bup: ['cham', .05, 3, .35, 1.4, 1, 0], nongl: ['cham', .07, 2, .5, 1.5, 1, 0], coc: ['cham', .07, 2, .6, 1.5, 1, 0], gachda: ['cham', .06, 3, .7, 1.5, 1, 0],
  rac: ['rac', 0, 4, .25, .5, 9, .10], cuoi: ['rac', 0, 2, 0, 0, 9, .16], moc: ['rac', 0, 12, 0, .4, 8, .22], hut: ['rac', 0, 1, 0, 0, 8, .1], dap: ['rac', .1, 1, .3, .5, 8, .05], apve: ['rac', .3, 1, 0, 0, 8, .1],
  chin: ['thuong', .03, 4, 0, .5, 6, .24], nguoi: ['thuong', .1, 2, .6, 1, 3, .08], vogiap: ['don', .06, 3, .7, .8, 6, .12],
  keu: ['cham', .06, 3, 1.4, 1.5, 1, 0], boc: ['thuong', 0, 6, .2, .8, 4, .10], nho: ['thuong', .07, 3, 1.5, 1.5, 1, .04], bam: ['thuong', .08, 2, .8, 1, 3, 0], phong: ['thuong', .1, 2, .4, .5, 5, 0], no: ['don', .06, 2, .5, .5, 6, .10], phun: ['don', .06, 2, .8, 1, 2, 0],
  tung: ['thuong', 0, 6, 0, .6, 2, .12], hoixong: ['thuong', .3, 1, 0, 0, 5, .15], khong: ['ui', .25, 1, .2, .5, 3, 0], luot: ['thuong', .1, 2, .8, .8, 5, 0], ne: ['thuong', .3, 1, .5, .5, 4, .18], nhay: ['thuong', .1, 1, .3, .5, 6, .05],
  trung: ['don', .15, 1, .4, .3, 8, .06], tim: ['thuong', .05, 3, 0, 0, 6, .22], timdap: ['nhip', .12, 2, .1, .5, 4, 0],
  shield: ['thuong', .1, 1, .2, .3, 6, .1],
  bao: ['bao', .045, 4, .3, .6, 6, .04], nennhe: ['don', .04, 4, .8, 1.2, 5, .05], nennang: ['don', .05, 3, .6, .8, 7, .12], song: ['don', .1, 2, .3, .5, 6, .10], vut: ['don', .07, 3, .7, .8, 5, .03], vet: ['don', .06, 3, .7, .8, 5, .05], roi: ['bao', .06, 3, .6, .8, 4, .05], dan: ['don', .05, 3, .9, 1.2, 3, .03], vung: ['don', .08, 2, .7, 1, 3, .04],
  giac: ['thuoc', .025, 7, .4, .8, 6, .08], cao: ['thuoc', .03, 5, .5, .8, 6, .04], kim: ['thuoc', .02, 5, .3, .6, 6, .12], set: ['thuoc', .025, 6, .5, .8, 6, .10], dau: ['thuoc', .03, 5, .4, .8, 6, .08], da: ['thuoc', .04, 4, .5, .8, 6, .08], truot: ['thuoc', .12, 2, 1, 1, 3, 0], tan: ['thuoc', .1, 2, 1, 1, 2, .05],
  ui: ['ui', .03, 4, .15, .4, 7, .04], chuyenpha: ['thuong', .5, 1, 0, 0, 8, .2], vao: ['thuong', .5, 1, 0, 0, 7, .15], chinhet: ['thuong', .5, 1, 0, 0, 8, .25], thang: ['thuong', 1, 1, 0, 0, 8, .2], thua: ['thuong', 1, 1, 0, 0, 8, .1], toa: ['thuong', .25, 2, .2, .5, 4, .15], chuoivo: ['thuong', .3, 1, 0, 0, 5, .2],
  buoc: ['don', .09, 3, .8, 1.5, 2, .03], giong: ['giong', .12, 2, .5, .8, 7, .07], tiet: ['giong', 0, 5, 0, .8, 5, .04], thay: ['giong', .2, 1, .4, .5, 7, .05], vat: ['don', .05, 5, .5, .8, 5, .07],
};
/** Nốt gốc (MIDI) của các tiếng có cao độ, để máy phát chuyển đúng giọng của bản nhạc. */
export const NOTGOC = { chin: 79, boc: 72, tung: 84, ui_sao: 84, moc60: 60, moc66: 66, moc72: 72, moc78: 78, moc84: 84, moc90: 90 };
/** Khi chưa có nhạc: ngũ cung Đô thứ, nghe êm với mọi thứ. */
export const NOTMACDINH = [60, 63, 65, 67, 70, 72, 75, 77, 79, 82, 84, 87];
/** Chữ hiện trên màn hình lúc RẮC (js/view/cinema.js) và tiếng tương ứng: đọc chữ nào nghe chữ đó. */
export const CHU = ['rac', 'rop', 'cup', 'rac', 'crac', 'rob'];

/** Động tác của trùm -> tiếng. Mỗi mục: tên | [tên, chờ (s), dB]. "g:" là giọng của chính con đó (g:gat = <ca>_gat). */
export const DONGTAC = {
  b1: {
    gophim: ['b1_go'], dapphim: ['g:hit'], dapphim_ra: ['b1_phim'], lactay: ['g:phu'], phunmail: ['g:uc'], phunmail_ra: ['b1_ting'], vungduoi: ['b1_thun'], vungduoi_ra: ['vut', ['b1_ly', .16, -2]], runlung: ['b1_giay'], runlung_ra: ['b1_xap'],
    lao: ['b1_tictac', ['g:ren', .1, -3]], lao_ra: ['vut', ['b1_cao', .05]], thohonhen: ['g:hoc'], tatmay: ['b1_tat', ['g:tho', 1.1]], thodai: ['g:hit'], thodai_ra: ['g:tho'], gucdau: ['g:ngap'], gucdau_ra: ['b1_de'], dochong: ['b1_ket'], dochong_ra: ['b1_rao'], ngugat: ['g:ngay'],
  },
  b2: { ruga: ['b2_ruga', ['b2_coi', .28]], phong: ['b2_phong'], nemhang: ['b2_nem', ['g:gat', .3]], cuon: ['b2_chan'], siet: ['g:hit', ['b2_siet', .1]], nhipchan: [], thang: ['b2_phanh'], dungden: ['g:phi'], trahang: ['b2_rung', ['g:gat', .5]], thodai: ['g:hit', ['g:tho', .75]], nghi: ['g:tho'], chongmat: ['truot', ['g:hum', .25]] },
  b3: {
    suyt: ['g:suyt'], chich: ['b3_cung'], chich_ra: ['b3_phap'], khau: ['b3_may'], khau_ra: ['b3_mui'], kepT: ['b3_cach'], kepP: ['b3_cach'], kepT_ra: ['vut', ['b3_bop', .1]], kepP_ra: ['vut', ['b3_bop', .1]], phidep: ['b3_depvo'], phidep_ra: ['b3_depbay'], gatdochoi: ['b3_dochoi'], gatdochoi_ra: ['b3_lan', ['b3_vit', .18]],
    quat: ['g:hit'], quat_ra: ['g:quat'], thacon: ['b3_liu'], demcon: ['g:dem'], tatden: ['b3_tat'], ru: ['g:ru'], ru_ra: [], dapchan: ['b3_vai'], dapchan_ra: ['b3_phich'], gatgu: ['g:thode'], mackim: ['b3_cach', ['b3_cach', .3], ['g:gat', .45], ['b3_cach', .75], ['b3_phap', 1.15, -4]],
  },
  b4: { damdat: [['g:gat', .45]], nemda: ['b4_go', ['g:gat', .55]], conglai: ['b4_rung'], lan: ['b4_lan'], damtuong: ['b4_tuong', ['g:ren', .7]], mora: ['g:hum'], dangtay: ['g:hit'], ngoiphich: [['g:gat', .3]], runggach: ['b4_gach'], dathanha: ['b4_dat', ['g:tho', 1.6]], runtay: ['g:run'], thodai: ['g:hit', ['g:tho', .8]], ngoinghi: ['g:tho'] },
  b5: {
    noi: ['g:hum'], noi_ra: ['g:thi'], cuoi: ['g:khay'], cuoi_ra: ['g:thi'], tuyanh: ['g:hit'], tuyanh_ra: ['g:hat'], nguyt: ['b5_rit'], nguyt_ra: ['b5_xoet'], danchen_ra: ['b5_chen'], danchen: ['b5_truon'], quay: ['b5_truon'], siet: ['b5_cang'], siet_ra: ['b5_phap'], bodi: ['b5_ghe'], bodi_ra: ['vut', ['b5_cua', .5]],
    nghen: ['g:uc'], ho: ['g:ho'], nuotlai: ['g:uc'], noithat: ['g:hit'], noithat_ra: ['g:that'], khoc: ['g:nac'], khoc_ra: ['b5_tom'], cuontron: ['g:run'], cuontron_ra: ['g:tho'], lang: [], u: [], u_ra: [],
  },
  b6: { nutdat: ['b6_nghien'], gotroi: ['b6_phong'], dapchan: ['b6_nhac'], dapdau: ['g:ren'], vanminh: ['b6_nghien', ['g:hum', .4]], dongdat: ['b6_tru'], nuoctran: ['b6_nuoc'], nhiptim: [], thodai: ['g:hit', ['g:tho', 1.1]] },
  b7: { tho: ['g:thode'], nhot: ['g:nhot'], cuoi: ['g:cuoi'], ngay: ['g:ngay'] },
};
/** Kiểu đòn -> [tiếng báo, tiếng ra đòn]. undefined = theo loại hình của đòn; null = cố ý im. */
export const DON = {
  lao: [], duoi: [], cang: [], nuocbot: [], vua: [], bui: [], cucno: [null, null],                          // mảng rỗng = dùng tiếng chung theo hình đòn; cucno đã có tiếng ở sự kiện boom
  phim: [undefined, 'nennhe'], email: [null, null], caphe: [undefined, 'b1_ly'], hoso: ['roi', 'b1_bep'], chudai: [null, 'b1_de'], thodai: ['baovong', 'song'],
  lan: ['baotia', 'nennang'], dauxe: [null, null], hang: ['roi', 'b2_thung'], chan: [null, 'b2_not'], siet: ['baonang', 'nennang'],
  chich: ['baotia', 'nennhe'], khau: [null, 'b3_mui'], dep: [null, null], dochoi: [null, null], quat: ['baovong', 'song'], ru: ['baovong', null], 'b3:chan': ['baonang', null],
  dam: ['baovong', 'b4_dam'], da: ['roi', 'b4_da'], thanda: [null, null], votay: ['baonang', 'b4_vo'], ngoi: ['baonang', 'b4_dam'], gach: ['roi', 'b4_vien'], runtay: ['baonang', 'b4_dam'],
  loinoi: [null, null], loithat: [null, null], tuyanh: ['baovong', 'song'], u: [null, 'b5_u'], nguyt: ['baotia', null], chen: ['roi', 'b5_vochen'], bodi: ['baotia', null], nuocmat: ['roi', 'b5_tom'],
  nut: ['baotia', 'b6_nut'], go: ['baonhe', 'b6_go'], banchan: ['baonang', 'b6_dam'], cam: ['baonang', 'b6_dam'], dongdat: ['baovong', 'b6_dam'], nuoc: ['baotia', 'b6_song'], nhiptim: [null, 'b6_tim'],
};
/** Sự kiện riêng của từng ca -> tiếng (nốt = leo dần theo thang âm nếu có k). */
export const RIENG = {
  coi: 'b2_coi', roihang: e => 'b2_mon_' + (e.mon || 'hop'), damtuong: 'b4_tuong', darung: 'b4_vien', davo: 'b4_da', dathanha: 'b4_dat', conXuong: 'b3_con', conAm: 'b3_am', conDuoi: 'b3_cuoi', conNgu: 'b3_ngu', cucQua: 'b5_oc', cucDay: 'b5_day', cucRa: 'b5_ra', cucTrung: 'b5_nay', cucVo: 'b5_vo', cucNuot: 'b5_nuot', loVo: 'b7_lo', viecVo: 'b1_rao', conDoi: 'b3_doi', conVe: 'b3_con', thugui: 'b6_thu',
};
/** Cách lẩm bẩm của từng con: giây mỗi tiếng, cao độ gốc (tỉ lệ), độ lên xuống theo dấu thanh. */
export const NOI = { b1: [.155, 1, 1], b2: [.105, 1, 1.25], b3: [.165, 1, 1], b4: [.25, 1, .8], b5: [.19, 1, .6], b6: [.33, 1, .7], b7: [.17, 1, 1] };
