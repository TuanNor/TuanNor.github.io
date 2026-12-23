// Chạy: node test.cjs — kiểm mọi màn bằng máy giải.
require('./rules.js');const {MAN,giai,khuc,TAINAN,sinh,NGUOI,IDS,cho,dem,dung}=LUAT;let loi=0;
const f=d=>IDS.filter(i=>d[i]).map(i=>i+(d[i]===3?'':d[i]===1?'‹':'›')).join('+')||'(trống)';
const gap=new Set,dung_=new Set;
MAN.forEach((m,i)=>{const s=giai(m),n=IDS.reduce((a,x)=>a*cho(m,x).length,1);if(!s.length)loi++;[...m.nguoi,...(m.cuoi||[])].forEach(x=>dung_.add(x));s.forEach(d=>[1,2].forEach(z=>TAINAN.forEach(a=>khuc(d,z)[a.id]&&gap.add(a.id))));
 console.log(String(i+1).padStart(2),m.ten.padEnd(28),`${s.length}/${n}`.padEnd(8),f(s[0]))});
console.log('tai nạn trong lời giải:',gap.size,'/ 8 · nhân vật đã dùng:',dung_.size,'/',Object.keys(NGUOI).length);
for(const h of[false,true]){let t=Date.now();for(let i=0;i<150;i++){const m=sinh(i*7919+3,h);if(!m||giai(m).length!==1)loi++}console.log(h?'phố hai khúc':'phố một khúc','150 màn ·',((Date.now()-t)/150).toFixed(1),'ms/màn')}
// mọi câu thoại có nội dung ở mọi trạng thái
for(let b=0;b<128;b++){const t=LUAT.tinh(IDS.filter((_,i)=>b>>i&1));for(const k in NGUOI){const p=NGUOI[k];if(!(p.ok(t)?p.vui:p.buon)(t))loi++}}
console.log('LỖI:',loi);process.exit(loi?1:0);
