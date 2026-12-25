// Thực đơn khởi đầu: bộ con sẽ rơi xuống ở màn 1. con = [loài, số con]; bb = bảo bối cho sẵn; loi = lối chơi nó đẩy về.
export const THUCDON = {
  dongque: { ten: 'Đồng Quê', loi: 'can',  mo: 'Đủ cỡ từ bé tới vừa, dễ lồng cho vừa khít.', bb: ['khan'],
    con: [['nong', 3], ['caro', 3], ['ech', 3], ['ran', 2], ['lon', 1], ['cua', 1]] },
  hangsau: { ten: 'Hang Sâu', loi: 'sau',  mo: 'Toàn bụng chật: mỗi bụng một con, lồng thật sâu.', bb: ['aobo'],
    con: [['nong', 1], ['dom', 2], ['caro', 1], ['cua', 1], ['oc', 1], ['chuot', 2], ['ran', 2], ['luon', 1], ['cho', 1], ['tran', 1]] },
  okien:   { ten: 'Ổ Kiến',   loi: 'dan',  mo: 'Đông con nhỏ, nhét cả đàn vào một bụng.', bb: ['giapha'],
    con: [['kien', 5], ['caro', 2], ['ech', 3], ['ga', 1], ['lon', 1], ['bn', 1]] },
  aococ:   { ten: 'Ao Cóc',   loi: 'lien', mo: 'Ợ nhỏ, ợ nhiều, phát sau mạnh hơn phát trước.', bb: ['ga'],
    con: [['nong', 2], ['tl', 2], ['caro', 2], ['ech', 2], ['coc', 2], ['ran', 1], ['luon', 2]] },
};
export const THUCDON_DAU = 'dongque';
