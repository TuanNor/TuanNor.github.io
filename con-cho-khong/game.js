'use strict';
// ===== LUẬT: 4 cột (2 ghế | lối đi | 2 ghế) x 4 hàng. Kề nhau = cạnh nhau cùng dãy, hoặc trước/sau =====
const W4=4,RN=4,SZ=16;
const ADJ=[...Array(SZ).keys()].map(i=>{const r=i/4|0,c=i%4,o=[c^1].map(x=>r*4+x);if(r>0)o.push(i-4);if(r<3)o.push(i+4);return o});
const ROW=i=>[0,1,2,3].map(c=>(i/4|0)*4+c).filter(x=>x!==i),WIN=i=>i%4===0||i%4===3;
const nb=(g,i)=>ADJ[i].filter(j=>g[j]).map(j=>g[j]),empt=(g,i)=>ADJ[i].filter(j=>!g[j]).length;
// me: tự cộng · au: ảnh hưởng người kề · rw: ảnh hưởng cả hàng · off: lúc xuống xe
const PA={
 sv:{n:'Sinh viên',f:2,s:3,r:1,d:'+2 cho mỗi sinh viên ngồi kề.',me:(g,i)=>2*nb(g,i).filter(q=>q.k==='sv').length,o:{skin:'#f3c49b',style:'short',hair:'#33283b',shirt:'#4b8ee8',acc:'glass'}},
 ga:{n:'Bà bán gà',f:6,s:3,r:1,d:'Trả nhiều, nhưng người kề bị -1.',au:()=>-1,o:{skin:'#e2a97c',style:'nonla',hair:'#555',shirt:'#8a5fb0',acc:'wrinkle'}},
 say:{n:'Anh say xe',f:4,s:2,r:1,d:'Không được ngồi cửa sổ thì người kề bị -3.',au:(g,i)=>WIN(i)?0:-3,o:{skin:'#c9d8a0',style:'short',hair:'#46402f',shirt:'#8fb35a',mood:'sick'}},
 kara:{n:'Cô karaoke',f:2,s:3,r:1,d:'Cả hàng ghế được +1.',rw:()=>1,o:{skin:'#ffd9b8',style:'curly',hair:'#d2472f',shirt:'#ff77b0',mood:'laugh'}},
 ngu:{n:'Chú ngủ gật',f:3,s:4,r:1,d:'Có người kề xuống xe là giật mình, trả tiền thêm lần nữa.',o:{skin:'#e6b087',style:'bald',hair:'#3a3140',shirt:'#6d8b9c',mood:'sleep'}},
 be:{n:'Em bé',f:1,s:3,r:1,d:'Kề mẹ bỉm hoặc bà cụ: +5. Không thì khóc, người kề -1.',me:(g,i)=>nb(g,i).some(q=>q.k==='me'||q.k==='cu')?5:0,au:(g,i)=>nb(g,i).some(q=>q.k==='me'||q.k==='cu')?0:-1,o:{skin:'#ffdcc0',style:'baby',hair:'#5a3a24',shirt:'#8fdcf2'}},
 me:{n:'Mẹ bỉm',f:3,s:3,r:1,d:'+2 cho mỗi em bé ngồi kề.',me:(g,i)=>2*nb(g,i).filter(q=>q.k==='be').length,o:{skin:'#f6cda6',style:'bun',hair:'#6b3526',shirt:'#ffb59a'}},
 vp:{n:'Dân văn phòng',f:6,s:1,r:1,d:'Đi đúng một trạm, trả tiền gọn.',o:{skin:'#eab88f',style:'short',hair:'#1f1c2c',shirt:'#ffffff'}},
 yeu:{n:'Người đang yêu',f:2,s:3,r:1,d:'Kề đúng một người đang yêu: +5. Lẻ loi: -1.',me:(g,i)=>{const n=nb(g,i).filter(q=>q.k==='yeu').length;return n===1?5:n?0:-1},o:{skin:'#ffd2b0',style:'bob',hair:'#8e3b55',shirt:'#ff5d73',acc:'bow'}},
 ship:{n:'Anh giao hàng',f:3,s:1,r:1,d:'Lúc xuống xe: +4 cho mỗi ghế kề còn trống.',off:(g,i)=>({v:4*empt(g,i)}),o:{skin:'#d9955f',style:'helmet',hair:'#25a55a',shirt:'#25a55a'}},
 cu:{n:'Bà cụ cho kẹo',f:1,s:2,r:2,d:'Lúc xuống xe: người kề được +2 mãi mãi.',off:(g,i)=>({v:0,fx:'candy'}),o:{skin:'#eec39d',style:'bun',hair:'#e9e6ef',shirt:'#7fa36b',acc:'glass wrinkle'}},
 ke:{n:'Ông kể chuyện',f:1,s:5,r:2,d:'Mỗi trạm đi qua, tiền vé tăng thêm 2.',grow:2,o:{skin:'#e2ad84',style:'bald',hair:'#e8e8ee',shirt:'#b5683c',acc:'beard wrinkle',beard:'#f5f1ea'}},
 boi:{n:'Thầy bói',f:2,s:2,r:2,d:'Lúc xuống xe: mọi người kề trả tiền thêm lần nữa.',off:()=>({v:0,fx:'again'}),o:{skin:'#d8a078',style:'short',hair:'#111',shirt:'#5b3f8f',acc:'shade beard',beard:'#2b1d2e'}},
 so:{n:'Cô bán vé số',f:1,s:4,r:2,d:'Mỗi lần có người xuống xe: +2.',o:{skin:'#e8b48a',style:'nonla',hair:'#333',shirt:'#f08a2c'}},
 ca:{n:'Chú cảnh sát',f:1,s:3,r:2,d:'Người kề không bị trừ tiền nữa.',o:{skin:'#e0a77a',style:'police',hair:'#c9a24a',shirt:'#c9a24a'}},
 tron:{n:'Người trốn vé',f:0,s:3,r:2,d:'Không trả đồng nào, trừ khi kề chú cảnh sát: +12.',me:(g,i)=>nb(g,i).some(q=>q.k==='ca')?12:0,o:{skin:'#edbd95',style:'cap',hair:'#3a3f5c',shirt:'#59617f',mood:'smug'}},
 giau:{n:'Đại gia',f:2,s:2,r:2,d:'Các ghế kề trống hết: +13.',me:(g,i)=>nb(g,i).length?0:13,o:{skin:'#efb98e',style:'short',hair:'#2a2430',shirt:'#23213a',acc:'shade',mood:'smug'}},
 xoi:{n:'Cô bán xôi',f:1,s:3,r:2,d:'+2 cho mỗi người ngồi kề.',me:(g,i)=>2*nb(g,i).length,o:{skin:'#ecb98f',style:'tail',hair:'#40261e',shirt:'#f2c14e'}},
 ao:{n:'Ảo thuật gia',f:2,s:2,r:3,d:'Lúc xuống xe: người kề đi thêm 2 trạm.',off:()=>({v:0,fx:'stay'}),o:{skin:'#f1c6a0',style:'spiky',hair:'#5b2a86',shirt:'#2b1d2e',acc:'mus'}},
 sao:{n:'Ca sĩ hội chợ',f:4,s:3,r:3,d:'Trả gấp đôi nếu cùng hàng có cô karaoke. Cả hàng +1.',rw:()=>1,mul:(g,i)=>ROW(i).some(j=>g[j]&&g[j].k==='kara')?2:1,o:{skin:'#ffe0c4',style:'long',hair:'#e0a01c',shirt:'#d63aa3',mood:'laugh'}},
 cho:{n:'Chú xe ôm',f:3,s:2,r:3,d:'Lúc xuống xe: +3 cho mỗi người xuống trước chú ở trạm này.',off:(g,i,k)=>({v:3*k}),o:{skin:'#c98a5a',style:'helmet',hair:'#e8361f',shirt:'#3f8f83',acc:'mus',beard:'#2b1d2e'}}};
// Trạm kế tiếp do người chơi chọn: nơi nào thì đông loại khách đó
const RT={cho:{n:'Chợ sớm',d:'Đông bà bán gà, cô bán xôi, vé số.',k:['ga','xoi','so','me']},truong:{n:'Cổng trường',d:'Đông sinh viên, em bé, người đang yêu.',k:['sv','be','me','yeu']},chua:{n:'Chùa làng',d:'Đông bà cụ, ông kể chuyện, thầy bói.',k:['cu','ke','boi']},pho:{n:'Khu văn phòng',d:'Đông dân văn phòng, đại gia, cảnh sát, người trốn vé.',k:['vp','giau','ca','tron']},hoi:{n:'Hội chợ đêm',d:'Đông người hát, ảo thuật gia.',k:['kara','sao','ao','yeu']},ben:{n:'Bến xe lớn',d:'Đông người say xe, ngủ gật, xe ôm, giao hàng.',k:['say','ngu','cho','ship']}};
const BUS={cu:{n:'Xe 16 chỗ cũ',d:'Không có gì đặc biệt. Bền.',c:'#e8361f',need:0},giuong:{n:'Xe giường nằm',d:'Khách đi thêm 1 trạm, đổi lại mỗi vé bị -1.',c:'#3b6fd6',need:3},du:{n:'Xe dù',d:'Mời thêm 1 khách mỗi trạm, nhưng ghế cửa sổ bị -2.',c:'#7a4fb5',need:5}};
const RE={
 quat:{n:'Quạt con cóc',d:'Khách ngồi cửa sổ +1.'},tui:{n:'Túi ni lông',d:'Anh say xe không làm phiền ai, và trả thêm 3.'},xup:{n:'Ghế xúp',d:'Mỗi trạm được mời thêm 1 khách.'},nem:{n:'Nệm mới',d:'Khách mới lên đi thêm 1 trạm.'},
 the:{n:'Thẻ sinh viên',d:'Sinh viên +2.'},bua:{n:'Bùa bình an',d:'Người kề chỉ bị trừ nhiều nhất 1.'},den:{n:'Đèn nháy',d:'Mỗi người xuống xe +2.'},guong:{n:'Gương chiếu hậu',d:'Hàng ghế cuối +2.'},hoa:{n:'Vòng hoa trước xe',d:'Hàng ghế đầu +2.'},
 long:{n:'Lồng gà',d:'Bà bán gà không làm phiền ai, và trả thêm 2.'},tv:{n:'Tivi trên xe',d:'Từ 13 khách trở lên: +12 mỗi trạm.'},phanh:{n:'Phanh gấp',d:'Người đầu tiên xuống xe làm mọi người kề trả thêm lần nữa.'},loa:{n:'Loa kẹo kéo',d:'Ai hát thì cả hàng được thêm +1 nữa.'},banh:{n:'Bánh mì phát tay',d:'Khách nào đã đi từ 2 trạm: +2.'}};
const STG=[{n:'Rời bến',q:50,d:'Khởi động nhẹ nhàng.'},{n:'Nắng gắt',q:105,d:'Ghế cửa sổ bị -1.',win:-1},{n:'Đường xóc',q:135,d:'Hàng ghế cuối bị -2.',last:-2},{n:'Trạm thu phí',q:150,d:'Mỗi ghế trống bị phạt 1.',emp:-1},{n:'Về quê ăn Tết',q:215,d:'Cao điểm: được mời thêm 1 khách.',more:1}];
const has=(s,k)=>s.rel.includes(k);
function pay(s,g,i){const p=g[i],P0=PA[p.k],T=STG[Math.min(s.st,4)];let v=P0.f+p.b+(P0.me?P0.me(g,i):0),neg=0;
 for(const j of ADJ[i]){const q=g[j];if(!q||!PA[q.k].au)continue;if((q.k==='say'&&has(s,'tui'))||(q.k==='ga'&&has(s,'long')))continue;neg+=PA[q.k].au(g,j)}
 for(const j of ROW(i)){const q=g[j];if(q&&PA[q.k].rw)v+=PA[q.k].rw(g,j)+(has(s,'loa')?1:0)}
 if(nb(g,i).some(q=>q.k==='ca'))neg=0;if(has(s,'bua'))neg=Math.max(-1,neg);v+=neg;
 if(WIN(i))v+=(has(s,'quat')?1:0)+(T.win||0);if(i>=12)v+=(has(s,'guong')?2:0)+(T.last||0);if(i<4&&has(s,'hoa'))v+=2;
 if(p.k==='sv'&&has(s,'the'))v+=2;if(p.k==='say'&&has(s,'tui'))v+=3;if(p.k==='ga'&&has(s,'long'))v+=2;if(p.a>=2&&has(s,'banh'))v+=2;
 if(s.bus==='giuong')v-=1;if(s.bus==='du'&&WIN(i))v-=2;if(P0.mul)v*=P0.mul(g,i);return Math.max(0,v)}
const flat=(s,g)=>{const n=g.filter(Boolean).length;return(has(s,'tv')&&n>=13?12:0)+(STG[Math.min(s.st,4)].emp||0)*(SZ-n)};
const expect=(s,g)=>g.reduce((a,p,i)=>a+(p?pay(s,g,i):0),0)+flat(s,g);
// Chạy một trạm: trả về danh sách việc xảy ra theo thứ tự để vừa tính tiền vừa diễn
function leg(s){const g=s.g,ev=[];let sum=0;const add=(t,i,v,x)=>{sum+=v;ev.push({t,i,v,...x})};const again=i=>{if(g[i])add('again',i,pay(s,g,i))};
 g.forEach((p,i)=>{if(p)add('pay',i,pay(s,g,i))});const fl=flat(s,g);if(fl)add('flat',-1,fl);
 g.forEach(p=>{if(p){p.s--;p.a++;if(PA[p.k].grow)p.b+=PA[p.k].grow}});let k=0;
 for(let i=0;i<SZ;i++){const p=g[i];if(!p||p.s>0)continue;const o=PA[p.k].off?PA[p.k].off(g,i,k):{v:0};g[i]=null;add('off',i,o.v+(has(s,'den')?2:0),{k:p.k});
  if(o.fx==='candy')for(const j of ADJ[i])if(g[j]){g[j].b+=2;add('fx',j,0,{m:'+2 mãi'})}if(o.fx==='stay')for(const j of ADJ[i])if(g[j]){g[j].s+=2;add('fx',j,0,{m:'+2 trạm'})}
  if(o.fx==='again'||(k===0&&has(s,'phanh')))for(const j of ADJ[i])again(j);
  for(const j of ADJ[i])if(g[j]&&g[j].k==='ngu')again(j);
  g.forEach((q,j)=>{if(q&&q.k==='so')add('lot',j,2)});k++}
 s.sum=sum;return ev}
const picks=s=>3+(s.bus==='du'?1:0)+(has(s,'xup')?1:0)+(STG[Math.min(s.st,4)].more||0);
const newP=(s,k)=>({k,s:PA[k].s+(has(s,'nem')?1:0)+(s.bus==='giuong'?1:0),b:0,a:0});
function offer(s){const pool=[];for(const k in PA){const r=PA[k].r,w=r===1?6:r===2?[2,3.5,4.5,5,5][Math.min(4,s.st)]:[.4,1.4,2.4,3,3.4][Math.min(4,s.st)];pool.push([k,w*(s.at&&RT[s.at].k.includes(k)?3.6:1)])}const out=[];while(out.length<5){let t=Math.random()*pool.reduce((a,b)=>a+b[1],0);for(const[k,w]of pool)if((t-=w)<=0){if(out.filter(x=>x===k).length<2)out.push(k);break}}return out.map(k=>newP(s,k))}
const quota=st=>st<5?STG[st].q:Math.round(215*1.2**(st-4));
const newRun=(bus)=>{const s={g:Array(SZ).fill(null),rel:[],st:0,leg:0,earn:0,total:0,used:0,off:[],re:1,at:null,bus:bus||'cu'};s.off=offer(s);return s};
// ===== TRẠNG THÁI MÀN HÌNH =====
let S=null,P=K.load('concho',{best:0,runs:0,wins:0,seen:[]}),mode='home',sel=null,drag=null,road=0,dg=null,ev=null,et=0,shown=0,combo=0,msg='',tut=0,parked=0;
const LG=()=>{const ch=Math.min(80,(K.H-352)/4);return{ch,cw:74,y0:104,x:c=>28+c*78+(c>1?22:0)}};
const seat=i=>{const L=LG(),r=i/4|0,c=i%4;return{x:L.x(c)+L.cw/2,y:L.y0+r*L.ch+L.ch/2}};
const cardY=()=>K.H-178;const cardX=i=>8+i*75.5;
function save(){P.run=S&&(mode==='play'||mode==='route')?{...S}:null;K.save('concho',P)}
function begin(run){S=run||newRun(P.bus);sel=null;drag=null;dg=null;ev=null;shown=S.earn;mode='play';tut=P.runs===0?1:0;msg=tut?'Kéo khách xuống dưới lên ghế trống':'';ctrl();save()}
function ctrl(){K.ui(`<div class="row" style="position:absolute;left:10px;right:10px;bottom:10px;width:auto"><button class="alt" id="re" ${S.re?'':'disabled'}>Đổi khách (${S.re})</button><button id="go">Chạy!</button></div>`);K.on('#re',()=>{if(S.re&&!ev){S.re--;const keep=S.off.map(p=>p);S.off=offer(S).map((p,i)=>keep[i]?p:null);sel=null;ctrl();save()}});K.on('#go',run)}
function run(){if(mode!=='play'||ev)return;if(!S.g.some(Boolean)){msg='Xe trống thì chạy làm gì!';K.bad();return}dg=S.g.map(p=>p?{...p}:null);ev=leg(S);et=.45;combo=0;sel=null;K.ui('');parked=1;K.noise(1.2,.25,110,'lowpass',0,260);K.tone(330,.16,'square',.07);K.tone(415,.3,'square',.07,0,.18)}
function endLeg(){ev=null;dg=null;parked=0;S.leg++;S.used=0;S.total+=S.sum;P.best=Math.max(P.best,S.total);P.far=Math.max(P.far||0,S.st+(S.leg>=3&&S.earn>=quota(S.st)?1:0));
 if(S.leg>=3){const q=quota(S.st);if(S.earn>=q)return stageWin(q);return over()}
 route()}
// chọn trạm kế tiếp
function route(){mode='route';const c=K.shuffle(Object.keys(RT).filter(k=>k!==S.at)).slice(0,2);K.ui(`<div style="position:absolute;left:0;right:0;bottom:0;height:238px;padding:12px 12px 14px;display:flex;flex-direction:column;gap:9px;background:var(--ink)"><p style="color:#ffc21a;font-weight:800;margin:0;text-align:center;font-size:17px">Ghé trạm nào tiếp?</p><div class="rl" style="flex:1">${c.map(k=>`<button class="alt" data-v="${k}">${RT[k].n}<small>${RT[k].d}</small></button>`).join('')}</div></div>`);K.on('.rl button',k=>{S.at=k;S.off=offer(S);msg='';mode='play';ctrl();save()})}
function stageWin(q){mode='shop';K.good();K.burst(195,240,50,['#ffc21a','#e8361f','#fff8e4','#3aa655'],{sp:340,sq:1,l:1.3});const extra=S.earn>=q*1.5;if(S.st===4){P.wins++}const c=K.shuffle(Object.keys(RE).filter(k=>!has(S,k))).slice(0,extra?4:3);
 K.ui(`<div class="panel mid"><div class="card"><h2>${S.st===4?'Về tới quê rồi!':'Đủ tiền chủ xe'}</h2><p>Kiếm <b>${S.earn}</b>, chủ xe đòi <b>${q}</b>. ${S.st===4?'Bà con xuống xe chúc Tết bạn. Muốn thì cứ chạy tiếp, chủ xe đòi ngày càng nhiều.':extra?'Dư nhiều quá, được chọn trong 4 món!':'Chọn một món trang trí xe:'}</p></div>${c.length?`<div class="rl">${c.map(k=>`<button class="alt" data-v="${k}">${RE[k].n}<small>${RE[k].d}</small></button>`).join('')}</div>`:'<button id="sk">Chạy tiếp</button>'}</div>`);
 const nx=()=>{S.st++;S.leg=0;S.earn=0;shown=0;S.re=Math.min(3,S.re+1);S.at=null;S.off=offer(S);mode='play';const T=STG[Math.min(4,S.st)];msg=S.st<5?`${T.n}: ${T.d}`:'Chuyến vét: chủ xe tham hơn nữa';ctrl();save()};K.on('.rl button',k=>{S.rel.push(k);nx()});K.on('#sk',nx)}
function over(){mode='over';K.bad();P.runs++;P.run=null;K.save('concho',P);const q=quota(S.st);K.ui(`<div class="panel mid"><div class="card"><h2>Chủ xe đuổi việc</h2><p>Chặng ${S.st+1} kiếm <b>${S.earn}</b>, cần <b>${q}</b>.</p><p>${q-S.earn<=q*.12?'Thiếu có chút xíu!':'Mai xin làm lơ xe hãng khác vậy.'}</p><p>Cả chuyến: <b>${S.total}</b> · Kỷ lục: <b>${P.best}</b></p></div><button id="n">Chạy chuyến mới</button></div>`);K.on('#n',()=>begin())}
function home(){if(S&&(mode==='play'||mode==='route')&&!ev)save();mode='home';S=null;ev=null;K.ui(`<div class="panel title"><div><h1>Còn Chỗ<br>Không?</h1></div><div class="col"><button id="go">${P.run?'Chạy tiếp chặng '+(P.run.st+1):'Lên xe!'}</button><div class="row">${P.run?'<button class="alt" id="nw">Chuyến mới</button>':''}<button class="alt" id="bus">Chọn xe</button><button class="alt" id="bk">Sổ khách</button></div></div></div>`);K.on('#go',()=>begin(P.run));K.on('#nw',()=>begin());K.on('#bus',buses);K.on('#bk',book)}
function buses(){K.ui(`<div class="panel mid"><div class="card"><h2>Chọn xe</h2><p>Chuyến mới sẽ chạy bằng xe này.</p></div><div class="rl">${Object.entries(BUS).map(([k,b])=>{const ok=(P.far||0)>=b.need;return`<button class="${(P.bus||'cu')===k?'':'alt'}" data-v="${k}" ${ok?'':'disabled'}>${b.n}<small>${ok?b.d:'Vượt qua chặng '+b.need+' để mở'}</small></button>`}).join('')}</div></div>`);K.on('.rl button',k=>{P.bus=k;P.run=null;save();begin()})}
function book(){K.ui(`<div class="panel mid" style="justify-content:flex-start;padding-top:64px"><div class="bk">${Object.values(PA).map(p=>`<div><canvas width="108" height="108"></canvas><span><b>${p.n}</b> · vé ${p.f} · ${p.s} trạm<br>${p.d}</span></div>`).join('')}</div></div>`);document.querySelectorAll('.bk canvas').forEach((cv,i)=>{const c=cv.getContext('2d');c.scale(2,2);K.person(c,{...Object.values(PA)[i].o,x:27,y:25,s:.72})})}
// ===== CẬP NHẬT =====
let fast=1;
function update(dt){const spd=ev?520:mode==='home'?260:0;road+=((update.v=K.lerp(update.v||0,spd,1-Math.pow(.08,dt))))*dt;if(!S)return;shown=K.lerp(shown,S.earn,1-Math.pow(.0005,dt));if(ev&&mode==='play'){et-=dt*fast;while(et<=0&&ev){if(!ev.length){fast=1;endLeg();break}const e=ev.shift();fire(e);et+=ev.length?({pay:.13,flat:.4,off:.3,again:.2,fx:.12,lot:.12})[e.t]*Math.max(.45,1-combo*.012):.9}}}
function fire(e){const p=e.i>=0?seat(e.i):{x:195,y:86};S.earn+=e.v;combo++;
 if(e.t==='fx'){K.pop(p.x,p.y-20,e.m,'#b8f2c0',18);K.tone(900,.1,'sine',.1,1400);if(dg[e.i])dg[e.i].hop=1;return}
 if(e.t==='off'){dg[e.i]=null;K.burst(p.x,p.y,8,['#fff','#ffc21a'],{sp:150,r:4});K.noise(.1,.2,700,'bandpass',0,1900);K.pop(p.x,p.y-24,e.v?`Xuống! +${e.v}`:'Xuống xe',e.v?'#ffc21a':'#fff',e.v?22:15);if(e.v)K.up(combo)}
 else{if(dg[e.i])dg[e.i].hop=1;K.pop(p.x,p.y-24,(e.v>=0?'+':'')+e.v,e.v<0?'#ff9a9a':e.t==='pay'?'#fff':'#ffc21a',Math.min(42,(e.t==='pay'?19:25)+e.v*.8));if(e.v>0){K.up(combo);if(e.v>=8){K.shake(Math.min(9,e.v*.45));K.burst(p.x,p.y,Math.min(24,e.v),['#ffc21a','#fff2b0'],{sp:200,r:5});K.buzz(15)}}else K.tone(200,.08,'triangle',.08,150)}
 const q=quota(S.st);if(S.earn>=q&&S.earn-e.v<q){K.pop(195,K.H*.42,'ĐỦ TIỀN!','#ffc21a',46,{l:1.5});K.good();K.shake(8)}}
// ===== CHẠM =====
const seatAt=p=>{const L=LG();for(let i=0;i<SZ;i++){const s=seat(i);if(Math.abs(p.x-s.x)<L.cw/2+2&&Math.abs(p.y-s.y)<L.ch/2)return i}return-1};
const nearSeat=(p,d)=>{const e=seatAt(p);if(e>=0&&(!S.g[e]||(d.t==='g'&&d.i===e)))return e;let b=-1,m=62;for(let i=0;i<SZ;i++)if(!S.g[i]){const s=seat(i),q=Math.hypot(p.x-s.x,p.y-s.y);if(q<m){m=q;b=i}}return b};
function put(from,i){const p=from.t==='off'?S.off[from.i]:S.g[from.i];if(!p||S.g[i])return false;if(from.t==='off'){if(S.used>=picks(S)){msg=`Trạm này chỉ mời được ${picks(S)} khách`;K.bad();return false}S.off[from.i]=null;S.used++;p.nw=1;p.h=from.i}else S.g[from.i]=null;S.g[i]=p;p.hop=1;K.tone(260,.1,'triangle',.2,190);K.noise(.07,.12,600);K.buzz(8);msg=tut&&S.used===1?'Số vàng là tiền sẽ trả ở trạm này':tut&&S.used>=picks(S)?'Hết lượt mời rồi, bấm Chạy!':'';if(S.used>=3)tut=0;save();return true}
function down(p){if(ev){fast=2.6;return}if(mode!=='play')return;if(p.y>cardY()-6&&p.y<cardY()+106){const i=Math.floor((p.x-8)/75.5);if(S.off[i]){drag={t:'off',i,x:p.x,y:p.y,x0:p.x,y0:p.y};if(!(sel&&sel.t==='off'&&sel.i===i))K.click();sel={t:'off',i}}return}
 const i=seatAt(p);if(i<0){sel=null;return}if(S.g[i]){sel={t:'g',i};K.click();if(S.g[i].nw)drag={t:'g',i,x:p.x,y:p.y,x0:p.x,y0:p.y}}else if(sel&&(sel.t==='off'||S.g[sel.i]?.nw)){if(put(sel,i))sel={t:'g',i}}}
function move(p){if(drag){drag.x=p.x;drag.y=p.y;if(Math.hypot(p.x-drag.x0,p.y-drag.y0)>10)drag.on=true}}
function up(p){const d=drag;drag=null;fast=ev?1.4:1;if(!d||!d.on||mode!=='play')return;const i=nearSeat({x:p.x,y:p.y-26},d);if(i>=0&&!S.g[i]){if(put(d,i))sel={t:'g',i}}else if(d.t==='g'&&p.y>cardY()-30){const q=S.g[d.i];S.off[q.h]=q;q.nw=0;S.g[d.i]=null;S.used--;sel=null;K.click();save()}}
// ===== HÌNH =====
function roadArt(c){const H=K.H,g=c.createLinearGradient(0,0,390,0);g.addColorStop(0,'#4a4e5e');g.addColorStop(.5,'#6d7183');g.addColorStop(1,'#4a4e5e');c.fillStyle='#74bd55';c.fillRect(0,0,390,H);c.fillStyle='#e9d8a4';c.fillRect(4,0,382,H);c.fillStyle=g;c.fillRect(8,0,374,H);c.fillStyle='rgba(20,16,34,.12)';for(let i=0;i<160;i++)c.fillRect(8+(i*89)%370,(i*53)%H,2+(i%3),2)}
function field(c){const H=K.H;K.layer(c,'road',H,roadArt);c.fillStyle='#ffe9a3';for(let y=-80+road%80;y<H;y+=80){c.fillRect(12,y,5,46);c.fillRect(373,y,5,46)}if(update.v>40){c.fillStyle='rgba(255,255,255,'+Math.min(.22,update.v/2400)+')';for(let i=0;i<9;i++)c.fillRect(20+(i*137)%350,(road*1.7+i*211)%(H+120)-120,2.5,90)}}
function busArt(c,L,col){const y=L.y0-34,h=L.ch*4+46;c.fillStyle='rgba(20,12,30,.38)';c.beginPath();c.roundRect(20,y+12,366,h,30);c.fill();for(const a of[y+44,y+h-86])for(const x of[4,372])K.rr(c,x,a,14,48,5,'#2b1d2e');const g=c.createLinearGradient(11,0,379,0);g.addColorStop(0,mx(col,'#1a0c20',.35));g.addColorStop(.08,mx(col,'#ffffff',.22));g.addColorStop(.5,col);g.addColorStop(.92,mx(col,'#ffffff',.1));g.addColorStop(1,mx(col,'#1a0c20',.45));K.rr(c,11,y,368,h,[34,34,18,18],g,K.ink,3.5);c.fillStyle='#ffc21a';c.fillRect(14,y+h-13,362,5);
 const f=c.createLinearGradient(0,y+30,0,y+h);f.addColorStop(0,'#ffe6b8');f.addColorStop(1,'#dfb077');K.rr(c,19,y+30,352,h-38,12,f,K.ink,2.6);c.save();c.beginPath();c.roundRect(20,y+31,350,h-40,11);c.clip();c.fillStyle='rgba(150,90,40,.2)';for(let i=1;i<14;i++)c.fillRect(20,y+30+i*L.ch/3,350,2);const e=c.createLinearGradient(182,0,206,0);e.addColorStop(0,'#a8663c');e.addColorStop(.5,'#cf8f58');e.addColorStop(1,'#a8663c');c.fillStyle=e;c.fillRect(182,y+30,24,h);c.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<9;i++)c.fillRect(186,y+42+i*40,16,3);c.fillStyle='rgba(40,16,40,.24)';c.fillRect(20,y+31,350,9);c.restore();
 K.rr(c,46,y+5,298,19,9,'#9ee4f5',K.ink,2.4);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(70,y+7);c.lineTo(100,y+7);c.lineTo(88,y+22);c.lineTo(58,y+22);c.fill();for(const x of[26,352])K.rr(c,x,y+7,13,13,6,'#fff3a8',K.ink,2.2);K.text(c,'XE TẾT · CÒN CHỖ',195,y+15,12.5,K.ink,{w:800})}
const mx=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
function bus(c){const L=LG(),col=BUS[(S?S.bus:P.bus)||'cu'].c;K.layer(c,'bus',col+L.ch,b=>busArt(b,L,col))}
function seatDraw(c,x,y,L,hi,win){const col=hi||'#3f86a8';c.save();c.translate(x-L.cw/2,y-L.ch/2);K.layer(c,'st'+col,L.ch,b=>{const g=b.createLinearGradient(0,0,0,L.ch);g.addColorStop(0,mx(col,'#ffffff',.25));g.addColorStop(.3,col);g.addColorStop(1,mx(col,'#1a0c30',.32));b.fillStyle='rgba(60,24,20,.3)';b.beginPath();b.roundRect(3,7,L.cw-4,L.ch-7,13);b.fill();K.rr(b,2,3,L.cw-4,L.ch-7,13,g,K.ink,2.6);K.rr(b,8,7,L.cw-16,13,6,'rgba(255,255,255,.3)');b.strokeStyle='rgba(20,10,40,.22)';b.lineWidth=2;b.beginPath();b.moveTo(L.cw/2,26);b.lineTo(L.cw/2,L.ch-12);b.stroke()},{x:0,y:0,w:L.cw+4,h:L.ch+4});c.restore();if(win)K.rr(c,x<195?11:372,y-15,7,30,2,'#9ee4f5',K.ink,2)}
function guest(c,p,x,y,s,L,v){const hop=p.hop||0;c.save();c.beginPath();c.rect(x-60,y-90,120,90+L.ch/2-5);c.clip();K.person(c,{...PA[p.k].o,x,y:y-3-Math.sin(Math.min(1,hop)*3.14)*13+(ev?Math.sin(K.t*22+x)*1.1:0),s:s*(1+Math.sin(Math.min(1,hop)*3.14)*.12),mood:hop>0&&p.k!=='say'?'laugh':PA[p.k].o.mood||'smile'});c.restore();
 if(v!==undefined){K.rr(c,x-L.cw/2+1,y-L.ch/2+1,27,20,9,v>0?'#ffc21a':'#d9d2dc',K.ink,2.2);K.text(c,''+v,x-L.cw/2+14.5,y-L.ch/2+12,13.5,K.ink)}for(let i=0;i<p.s;i++){c.fillStyle='#fff8e4';c.strokeStyle=K.ink;c.lineWidth=1.8;c.beginPath();c.arc(x+L.cw/2-9,y-L.ch/2+11+i*9,3.6,0,7);c.fill();c.stroke()}}
function draw(c,dt){const H=K.H;field(c);const L=LG();if(!S){c.save();c.translate(0,Math.max(70,H*.2)+Math.sin(K.t*17)*.8);bus(c);['kara','sv','ga','say',null,'ngu','be','me','giau',null,'boi','yeu','ship','xoi','ca','tron'].forEach((k,i)=>{const s=seat(i);seatDraw(c,s.x,s.y,L,0,WIN(i));if(k)guest(c,{k,s:0,hop:Math.max(0,Math.sin(K.t*2.4+i*1.7))**8},s.x,s.y,.8,L)});c.restore();const g=c.createLinearGradient(0,H-190,0,H);g.addColorStop(0,'rgba(43,29,46,0)');g.addColorStop(.5,'rgba(43,29,46,.75)');c.fillStyle=g;c.fillRect(0,H-190,390,190);return}
 const jig=ev?Math.sin(K.t*34)*.9:0;c.save();c.translate(0,jig);bus(c);const g=dg||S.g;g.forEach(p=>{if(p&&p.hop>0)p.hop=Math.max(0,p.hop-dt*3.6)});
 const dp=drag&&drag.on?(drag.t==='off'?S.off[drag.i]:S.g[drag.i]):null,ov=dp?nearSeat({x:drag.x,y:drag.y-26},drag):-1;let sim=S.g;if(dp&&!ev){sim=S.g.slice();if(drag.t==='g')sim[drag.i]=null;if(ov>=0&&!sim[ov])sim[ov]=dp}
 const foc=ov>=0?ov:sel&&sel.t==='g'?sel.i:-1,can=!ev&&((sel&&sel.t==='off')||dp);
 for(let i=0;i<SZ;i++){const s=seat(i);seatDraw(c,s.x,s.y,L,i===foc?'#ffc21a':foc>=0&&!ev&&ADJ[foc].includes(i)?'#6cc4a1':can&&!g[i]?'#6db1cf':0,WIN(i))}
 for(let i=0;i<SZ;i++){const s=seat(i),p=ev?g[i]:sim[i];if(!p)continue;c.globalAlpha=dp&&p===dp?.65:1;guest(c,p,s.x,s.y,L.ch/98,L,ev?undefined:pay(S,sim,i));c.globalAlpha=1}c.restore();
 // thanh trên
 const q=quota(S.st);K.rr(c,10,10,212,46,16,'#fff8e4',K.ink);c.save();c.beginPath();c.roundRect(12,12,208,42,14);c.clip();c.fillStyle=S.earn>=q?'#8bd672':'#ffe08a';c.fillRect(12,12,208*K.clamp(shown/q,0,1),42);c.restore();K.text(c,`${Math.round(shown)} / ${q}`,116,27,21,K.ink);K.text(c,`Chặng ${S.st+1} · trạm ${Math.min(3,S.leg+1)}/3`,116,46,12.5,K.ink,{w:700});
 K.text(c,`Mời ${S.used}/${picks(S)}`,256,34,14.5,'#fff',{o:4,max:66});
 // món trang trí đang có
 const iy=cardY()-60;K.vig(c,'20,10,34',.28);K.rr(c,-6,iy-8,402,H-iy+20,0,'#2b1d2e');c.fillStyle='#ffc21a';c.fillRect(0,iy-8,390,3);if(mode==='route')return;
 if(ev){K.text(c,'Chạm giữ để tua nhanh',195,iy+22,15,'#ffe9b8',{w:700})}
 else{let t='',d='';const p=dp||(sel?(sel.t==='off'?S.off[sel.i]:S.g[sel.i]):null);if(p){const a=PA[p.k];t=`${a.n} · vé ${a.f+p.b} · còn ${p.s} trạm`;d=a.d}else if(msg){t=msg}else{t=`Trạm này sẽ thu ${expect(S,S.g)}`;d=S.rel.length?'Xe có: '+S.rel.map(k=>RE[k].n).join(', '):STG[Math.min(4,S.st)].n+': '+STG[Math.min(4,S.st)].d}
  if(d){K.text(c,t,195,iy+6,16,'#ffc21a',{max:374});K.wrap(c,d,195,iy+34,372,14,'#fff8e4',1.22,{w:600})}else K.wrap(c,t,195,iy+20,360,17,'#ffc21a',1.2)}
 // khách đợi
 const Lc={ch:100,cw:71};S.off.forEach((p,i)=>{const x=cardX(i),y=cardY(),on=sel&&sel.t==='off'&&sel.i===i;if(!p||(drag&&drag.on&&drag.t==='off'&&drag.i===i)){K.rr(c,x,y,71,102,14,'rgba(255,255,255,.09)');return}const lock=S.used>=picks(S)||ev;c.globalAlpha=lock?.45:1;K.rr(c,x,y-(on?6:0),71,102,14,on?'#ffc21a':'#fff8e4',K.ink,2.6);c.save();c.beginPath();c.rect(x,y-12,71,79);c.clip();K.person(c,{...PA[p.k].o,x:x+35.5,y:y+37-(on?6:0),s:.74});c.restore();K.wrap(c,PA[p.k].n,x+35.5,y+83-(on?6:0),66,12.5,K.ink,1.05,{w:800});K.rr(c,x+3,y+3-(on?6:0),22,19,8,'#ffc21a',K.ink,2);K.text(c,''+PA[p.k].f,x+14,y+13-(on?6:0),13,K.ink);c.globalAlpha=1});
 if(tut&&!dp&&!ev&&S.used===0){const q=(K.t*.5)%1,e=K.clamp((q-.15)/.6,0,1),z=seat(1);K.hand(c,K.lerp(44,z.x,e),K.lerp(cardY()+50,z.y+16,e),q<.85?1:0)}
 if(dp){K.person(c,{...PA[dp.k].o,x:drag.x,y:drag.y-36,s:.95,mood:'shock'})}}
K.start({font:'"Be Vietnam Pro","Fira Sans",sans-serif',ink:'#2b1d2e',home,update,draw,down,move,up});
window.G={RT,BUS,nearSeat,get S(){return S},set S(v){S=v},get mode(){return mode},get ev(){return ev},PA,RE,STG,newRun,leg,offer,picks,pay,expect,quota,has,ADJ,begin,home,book,seat,cardX,cardY};
