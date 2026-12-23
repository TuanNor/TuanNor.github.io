'use strict';
const {Engine,Bodies,Body,Composite,Constraint}=Matter;
// ===== NHÂN VẬT =====
const WHO={
 ba:{n:'Bà nội',w:44,h:84,ai:'stand',o:{style:'nonla',skin:'#eab88f',shirt:'#a56cc1',acc:'wrinkle',hair:'#ddd'}},
 ong:{n:'Ông ngoại',w:44,h:92,ai:'sleep',o:{style:'bald',skin:'#e9b48c',hair:'#eee',shirt:'#7aa874',acc:'mus wrinkle',beard:'#f4f4f4'}},
 tu:{n:'Chú Tư',w:62,h:94,ai:'wander',o:{style:'short',skin:'#dc9a6a',hair:'#2a2430',shirt:'#f6bd3b',acc:'mus'}},
 di:{n:'Dì Ba',w:46,h:92,ai:'wander',o:{style:'curly',skin:'#f3c49b',hair:'#7b2d42',shirt:'#ff7aa2'}},
 ex:{n:'Người yêu cũ',w:46,h:98,ai:'follow',to:'di',o:{style:'spiky',skin:'#e8ad7f',hair:'#444a66',shirt:'#30a5a0',acc:'shade'}},
 lan:{n:'Chị Lan',w:42,h:94,ai:'pose',o:{style:'long',skin:'#ffd9b8',hair:'#4b2a20',shirt:'#fff',acc:'bow'}},
 hai:{n:'Anh Hai',w:46,h:100,ai:'jump',o:{style:'spiky',skin:'#f0b98d',hair:'#23213a',shirt:'#3f7cf4'}},
 bo:{n:'Bé Bo',w:38,h:56,ai:'crawl',k:.78,o:{style:'baby',skin:'#ffd9bd',hair:'#4a2f20',shirt:'#8fdcf2'}},
 muc:{n:'Chó Mực',w:62,h:42,ai:'run',dog:1,o:{}},
 dau:{n:'Cô dâu',w:52,h:94,ai:'stand',o:{style:'bun',skin:'#ffdcc0',hair:'#3b2230',shirt:'#ffffff',acc:'bow'}},
 re:{n:'Chú rể',w:46,h:100,ai:'nervous',o:{style:'short',skin:'#eab58a',hair:'#1f1c2c',shirt:'#23213a',acc:'glass'}},
 ship:{n:'Anh giao hàng',w:46,h:98,ai:'run',o:{style:'helmet',skin:'#d9955f',hair:'#25a55a',shirt:'#25a55a'}},
 co:{n:'Cô giáo',w:44,h:96,ai:'stand',o:{style:'bob',skin:'#f3c49b',hair:'#2d2430',shirt:'#e45b5b',acc:'glass'}}};
// ===== YÊU CẦU: mỗi hàm nhận {x,y,a,w,h} của từng người, khung F, mặt đất g =====
const low=p=>p.y+Math.abs(Math.cos(p.a))*p.h/2+Math.abs(Math.sin(p.a))*p.w/2,high=p=>p.y-Math.abs(Math.cos(p.a))*p.h/2-Math.abs(Math.sin(p.a))*p.w/2;
const REQ={
 all:(s,F)=>Object.values(s).every(p=>p.x>F.x+8&&p.x<F.x+F.w-8&&p.y>F.y+6&&p.y<F.y+F.h),
 near:(s,F,g,a,b)=>Math.abs(s[a].x-s[b].x)<(s[a].w+s[b].w)/2+30&&Math.abs(s[a].y-s[b].y)<75,
 far:(s,F,g,a,b)=>Math.abs(s[a].x-s[b].x)>125,
 up:(s,F,g,a)=>Math.cos(s[a].a)>.9,lie:(s,F,g,a)=>Math.abs(Math.cos(s[a].a))<.5,flip:(s,F,g,a)=>Math.cos(s[a].a)<-.5,
 air:(s,F,g,a)=>g-low(s[a])>46,top:(s,F,g,a)=>Object.keys(s).every(k=>k===a||high(s[k])>high(s[a])),
 mid:(s,F,g,a)=>Math.abs(s[a].x-(F.x+F.w/2))<34,left:(s,F,g,a)=>Object.keys(s).every(k=>k===a||s[k].x>s[a].x),right:(s,F,g,a)=>Object.keys(s).every(k=>k===a||s[k].x<s[a].x),
 on:(s,F,g,a,b)=>Math.abs(s[a].x-s[b].x)<48&&s[a].y<s[b].y-36,
 between:(s,F,g,a,b,c)=>(s[a].x-s[b].x)*(s[a].x-s[c].x)<0,
 out:()=>true};
const check=(L,s,F,g)=>[{t:'Đủ mặt trong khung',ok:REQ.all(s,F)},...L.r.map(([k,t,...a])=>({t,ok:REQ[k](s,F,g,...a)}))];
// ===== 24 TẤM ẢNH =====
const LV=[
 {n:'Ảnh đầu tiên',bg:0,c:['ba','di'],t:26,r:[['near','Bà nội: "Đứng sát vô bà nè"','ba','di']],say:'Nắm người, kéo vào khung. Bấm nút đỏ là đếm 3-2-1.'},
 {n:'Ông buồn ngủ',bg:0,c:['ba','ong','di'],t:28,r:[['up','Bà nội: "Dựng ông dậy cho tui!"','ong'],['near','Bà nội: "Cho ông đứng cạnh tui"','ba','ong']],say:'Chạm nhẹ vào ai thì người đó đứng im 4 giây.'},
 {n:'Chú Tư giành giữa',bg:0,c:['tu','lan','ba'],t:28,r:[['mid','Chú Tư: "Tui phải ở chính giữa"','tu'],['right','Chị Lan: "Em ở mép phải, góc đẹp"','lan']]},
 {n:'Người yêu cũ',bg:1,c:['di','ex','tu'],t:30,r:[['far','Dì Ba: "Đứng xa ổng ra!"','di','ex'],['between','Chú Tư: "Để tui đứng giữa cản"','tu','di','ex']],say:'Ai mời người yêu cũ của dì vậy?'},
 {n:'Siêu nhân',bg:0,c:['hai','bo','ba'],t:30,r:[['air','Anh Hai: "Chụp lúc em đang bay!"','hai'],['near','Bà nội: "Bé Bo ở cạnh bà"','bo','ba']],say:'Quăng lên đúng lúc bấm máy. Hoặc cứ nắm giữ trên không.'},
 {n:'Cháu cưỡi chú',bg:2,c:['bo','tu','di'],t:30,r:[['on','Bé Bo: "Con ngồi trên đầu chú Tư!"','bo','tu'],['up','Chú Tư: "Tui vẫn phải đứng thẳng"','tu']]},
 {n:'Chó Mực vào hình',bg:2,c:['muc','ba','lan'],t:28,r:[['left','Chị Lan: "Mực đứng bìa trái"','muc'],['far','Chị Lan: "Đừng cho nó liếm váy em"','lan','muc']]},
 {n:'Trồng chuối',bg:2,c:['hai','lan','tu'],t:30,r:[['flip','Anh Hai: "Em trồng chuối nha!"','hai'],['mid','Anh Hai: "Mà phải ở giữa"','hai']],say:'Nắm chân nhấc lên thì đầu chúc xuống.'},
 {n:'Đám cưới',bg:1,c:['dau','re','ba','ong'],t:32,r:[['near','Cô dâu: "Anh đứng sát em"','dau','re'],['up','Chú rể run quá, giữ cho đứng vững','re'],['up','Bà nội: "Đánh thức ông!"','ong']]},
 {n:'Vị khách không mời',bg:1,c:['dau','re','ex'],t:32,r:[['mid','Cô dâu: "Em ở chính giữa"','dau'],['far','Chú rể: "Thằng kia tránh xa vợ tui"','dau','ex'],['near','Chú rể: "Tui kế bên vợ"','re','dau']]},
 {n:'Cô dâu bay',bg:1,c:['dau','re','tu','di'],t:32,r:[['air','Cô dâu: "Tung em lên!"','dau'],['top','Cô dâu: "Em phải cao nhất"','dau'],['up','Chú rể: "Tui đứng nghiêm"','re']]},
 {n:'Nằm mới đẹp',bg:2,c:['lan','hai','bo'],t:30,r:[['lie','Chị Lan: "Em nằm tạo dáng"','lan'],['up','Anh Hai: "Em đứng ngầu"','hai'],['left','Chị Lan: "Bé Bo bìa trái"','bo']]},
 {n:'Ảnh kỷ yếu',bg:3,c:['co','hai','lan','ex'],t:32,r:[['mid','Cô giáo: "Cô ngồi giữa"','co'],['up','Cô giáo: "Lan đứng nghiêm"','lan'],['far','Lan: "Cho em xa ông đeo kính đen"','lan','ex']],say:'Ông đeo kính đen học lớp này hồi nào?'},
 {n:'Lớp trưởng leo trèo',bg:3,c:['co','hai','bo'],t:32,r:[['on','Anh Hai: "Em đứng trên đầu cô!"','hai','co'],['up','Cô giáo: "Tôi vẫn bình tĩnh"','co']]},
 {n:'Giao hàng đúng lúc',bg:3,c:['ship','co','lan'],t:30,r:[['near','Anh giao hàng: "Chị Lan ký nhận!"','ship','lan'],['up','Anh giao hàng: "Đứng cho đàng hoàng"','ship'],['left','Cô giáo: "Tôi bìa trái"','co']]},
 {n:'Tết đủ mặt',bg:4,c:['ba','ong','tu','di','bo'],t:36,r:[['near','Bà nội: "Ông với tui một cặp"','ba','ong'],['near','Dì Ba: "Bo đứng với dì"','bo','di'],['right','Chú Tư: "Tui bìa phải cho thon"','tu']]},
 {n:'Tháp người',bg:4,c:['tu','hai','bo'],t:36,r:[['on','Anh Hai trên chú Tư','hai','tu'],['top','Bé Bo: "Con cao nhất nhà!"','bo'],['air','Bé Bo: "Con không chạm đất!"','bo']]},
 {n:'Mực đòi bế',bg:4,c:['muc','di','ex','ba'],t:32,r:[['on','Mực trên đầu người yêu cũ','muc','ex'],['far','Dì Ba: "Vẫn phải xa ổng"','di','ex']]},
 {n:'Cả nhà ngủ',bg:0,c:['tu','hai','ong'],t:32,r:[['lie','Chú Tư: "Nằm đi, Tết mà"','tu'],['lie','Ông ngoại: "Khò..."','ong'],['up','Anh Hai: "Em canh cho"','hai']]},
 {n:'Biển gọi',bg:2,c:['lan','re','dau','muc'],t:34,r:[['air','Chị Lan: "Nhảy lên, một hai ba!"','lan'],['near','Cô dâu: "Chồng em đâu"','dau','re'],['right','Mực bìa phải','muc']]},
 {n:'Hòa giải',bg:4,c:['di','ex','ba','bo'],t:34,r:[['near','Bà nội: "Hai đứa làm hòa coi"','di','ex'],['mid','Bà nội: "Bà ở giữa nhìn hai đứa"','ba'],['far','Bé Bo sợ chú kính đen','bo','ex']]},
 {n:'Lộn cả đôi',bg:3,c:['hai','ship','co'],t:36,r:[['flip','Anh Hai: "Trồng chuối!"','hai'],['lie','Anh giao hàng trượt vỏ chuối','ship'],['up','Cô giáo: "Tôi nghỉ dạy"','co']]},
 {n:'Hai họ gặp nhau',bg:1,c:['dau','re','ba','ong','ex'],t:38,r:[['near','Cô dâu cạnh chú rể','dau','re'],['far','Chú rể: "Vẫn là thằng đó"','dau','ex'],['near','Ông bà đứng cạnh nhau','ba','ong'],['left','Người yêu cũ ra bìa trái','ex']]},
 {n:'Tấm ảnh để đời',bg:4,c:['ba','ong','tu','hai','bo','muc'],t:42,r:[['mid','Bà nội ở chính giữa','ba'],['near','Ông cạnh bà','ong','ba'],['air','Anh Hai: "Lần này bay thiệt!"','hai'],['left','Mực bìa trái','muc'],['right','Chú Tư bìa phải','tu']],say:'Đủ cả nhà rồi. Một tấm thôi nha.'}];
const PLACE=['Phòng khách','Tiệc cưới','Bãi biển','Lớp học','Sân nhà ngày Tết'];
// ===== ĐIỂM THƯỞNG: ảnh càng có khoảnh khắc càng nhiều điểm; ngay ngắn và quậy phá kéo ngược nhau =====
const BON=[['Có người bay',15,(s,g)=>Object.values(s).filter(p=>g-low(p)>60).length],['Chồng lên nhau',20,(s,g)=>{const v=Object.values(s);return v.filter(a=>v.some(b=>a!==b&&Math.abs(a.x-b.x)<48&&a.y<b.y-36)).length}],['Lộn ngược',20,s=>Object.values(s).filter(p=>Math.cos(p.a)<-.5).length],['Đứng ngay ngắn hết',25,(s,g)=>Object.values(s).every(p=>Math.cos(p.a)>.94&&g-low(p)<14)?1:0],['Đứng khít như cá hộp',15,s=>{const v=Object.values(s).sort((a,b)=>a.x-b.x);return v.length>2&&v.every((p,i)=>!i||p.x-v[i-1].x<(p.w+v[i-1].w)/2+14)?1:0}]];
const bonus=(s,g)=>BON.map(([n,v,f])=>({n,v:v*Math.min(2,f(s,g))})).filter(b=>b.v);
// Tìm thử một cách xếp hợp lý; dùng để bảo đảm màn ngẫu nhiên nào cũng chụp được
function solve(L,F,g,max=60000){for(let n=1;n<=max;n++){const s={},ks=K.shuffle(L.c.slice());for(const k of ks){const w=WHO[k],m=K.pick(['up','up','up','lie','air','flip','on']);let a=0,y=g-w.h/2,x=K.rnd(F.x+12,F.x+F.w-12);if(m==='lie'){a=1.57;y=g-w.w/2}if(m==='air')y=g-w.h/2-K.rnd(50,140);if(m==='flip'){a=3.14;y=g-w.h/2-K.rnd(50,90)}const ds=Object.keys(s);if(m==='on'&&ds.length){const q=s[K.pick(ds)];x=q.x+K.rnd(-15,15);y=high(q)-w.h/2}s[k]={x,y,a,w:w.w,h:w.h}}
  const v=Object.values(s),wa=t=>Math.abs(Math.cos(t.a))*t.w+Math.abs(Math.sin(t.a))*t.h,ha=t=>Math.abs(Math.cos(t.a))*t.h+Math.abs(Math.sin(t.a))*t.w;let hit=0;for(let p=0;p<v.length&&!hit;p++)for(let q=p+1;q<v.length;q++)if(Math.abs(v[p].x-v[q].x)<(wa(v[p])+wa(v[q]))/2-7&&Math.abs(v[p].y-v[q].y)<(ha(v[p])+ha(v[q]))/2-4)hit=1;if(hit)continue;
  if(v.filter(t=>g-low(t)>10&&!v.some(q=>q!==t&&Math.abs(q.x-t.x)<30&&Math.abs(low(t)-high(q))<6)).length<=1&&check(L,s,F,g).every(r=>r.ok))return n}return 0}
const ASK={near:(a,b)=>`${a} đứng sát ${b}`,far:(a,b)=>`${a} tránh xa ${b}`,up:a=>`${a} đứng thẳng`,lie:a=>`${a} nằm tạo dáng`,flip:a=>`${a} lộn ngược`,air:a=>`${a} bay trên không`,top:a=>`${a} cao nhất`,mid:a=>`${a} ở chính giữa`,left:a=>`${a} bìa trái`,right:a=>`${a} bìa phải`,on:(a,b)=>`${a} trên đầu ${b}`};
function randLevel(k){const F=FR(),g=G0(),nc=Math.min(5,3+(k>3)+(k>8)),nr=Math.min(4,2+(k>2)+(k>7)),keys=Object.keys(ASK),low1=t=>t[0].toLowerCase()+t.slice(1);for(let t=0;t<60;t++){const c=K.shuffle(Object.keys(WHO)).slice(0,nc),r=[],used=new Set();while(r.length<nr){const q=K.pick(keys);if(used.has(q))continue;used.add(q);const[a,b]=K.shuffle(c.slice());r.push([q,ASK[q].length>1?ASK[q](WHO[a].n,low1(WHO[b].n)):ASK[q](WHO[a].n),a,b])}const L={n:'Khách thứ '+k,bg:K.rnd(5)|0,c,t:Math.max(18,31-k*.6),r,say:'Khách vãng lai, chụp lẹ kẻo người ta đi.'};if(solve(L,F,g,2500))return L}return LV[2]}
// ===== TRẠNG THÁI =====
let S=null,P=K.load('cuoilen',{won:0,stars:[],img:{}}),mode='home',eng=null;
const G0=()=>K.H-168,FR=()=>({x:36,y:G0()-318,w:318,h:330});
function world(cast,g){eng=Engine.create({gravity:{x:0,y:1.15},enableSleeping:false,positionIterations:8});const st={isStatic:true,friction:.9};Composite.add(eng.world,[Bodies.rectangle(195,g+40,900,80,st),Bodies.rectangle(-46,g-300,60,1200,st),Bodies.rectangle(436,g-300,60,1200,st),Bodies.rectangle(195,g-640,900,60,st)]);
 const xs=K.shuffle(cast.map((_,i)=>-2+394*(i+.5)/cast.length));return cast.map((id,i)=>{const w=WHO[id],b=Bodies.rectangle(K.clamp(xs[i],20,370),g-w.h/2-2,w.w,w.h,{chamfer:{radius:Math.min(w.w,w.h)*.42},friction:.75,frictionAir:.012,restitution:.12,density:.0016});Composite.add(eng.world,b);return{id,w,b,k0:0,ko:0,t:K.rnd(1,3),dir:K.pick([-1,1]),mood:'smile',mt:0,ph:K.rnd(6),still:0,sc:0}})}
function startLevel(i,run){const L=run?randLevel(run.k):LV[i],g=G0();S={i,L,run,t:0,cd:-1,ps:world(L.c,g),grab:{},flash:0,said:null,sayT:0};mode='play';K.ui(`<button id="shot" style="position:absolute;right:16px;bottom:22px;width:92px;height:92px;border-radius:50%;font-size:17px;padding:0">CHỤP</button>`);K.on('#shot',()=>{if(mode==='play'&&S.cd<0)S.cd=2.7})}
const snap=()=>Object.fromEntries(S.ps.map(p=>[p.id,{x:p.b.position.x,y:p.b.position.y,a:p.b.angle,w:p.w.w,h:p.w.h}]));
function mind(p,dt){const b=p.b,w=p.w,g=G0(),held=Object.values(S.grab).some(q=>q.p===p);p.mt=Math.max(0,p.mt-dt);p.held=held;p.sc=Math.max(0,p.sc-dt);
 const a=Math.atan2(Math.sin(b.angle),Math.cos(b.angle)),onG=g-low({x:b.position.x,y:b.position.y,a:b.angle,w:w.w,h:w.h})<14,sup=onG||Math.abs(b.velocity.y)<.6;
 if(held){p.ko=.35;p.mood='shock';return}
 if(Math.abs(b.angularVelocity)>.16||Math.hypot(b.velocity.x,b.velocity.y)>9)p.ko=Math.max(p.ko,1.1);
 if(p.ko>0){p.ko-=dt;p.mood=Math.abs(a)>.8?'sick':'shock';return}
 if(p.nap>0){p.nap-=dt;p.mood='sleep';return}
 // tự đứng dậy như con lật đật
 if(sup){Body.setAngularVelocity(b,b.angularVelocity*.86-a*.055)}
 p.mood=p.mt>0?p.mm:S.cd>=0?'laugh':'smile';p.t-=dt;if(p.still<=0&&(!sup||Math.abs(a)>.5))return;
 if(p.still>0){p.still-=dt;if(sup){Body.setAngularVelocity(b,b.angularVelocity*.8-a*.09);Body.setVelocity(b,{x:b.velocity.x*.8,y:b.velocity.y})}p.vx=0;p.mood=S.cd>=0?'laugh':'smile';return}
 const go=(v)=>Body.setVelocity(b,{x:K.lerp(b.velocity.x,v,.12),y:b.velocity.y});p.vx=0;
 const slow=S.cd>=0?.45:1;
 switch(w.ai){
 case'sleep':if(p.t<0){p.nap=K.rnd(2.4,3.6);p.t=K.rnd(3.4,5);Body.setAngularVelocity(b,K.pick([-1,1])*.09);S.ps.includes(p)&&K.pop(b.position.x,b.position.y-60,'khò...','#fff',18)}break;
 case'wander':if(p.t<0){p.dir=K.pick([-1,0,0,1]);p.t=K.rnd(1.2,2.6)}p.vx=p.dir*.75*slow;go(p.vx);break;
 case'crawl':if(p.t<0){p.dir=b.position.x<195?-1:1;if(Math.random()<.25)p.dir*=-1;p.t=K.rnd(1.5,3)}p.vx=p.dir*.95*slow;go(p.vx);break;
 case'run':if(b.position.x<24)p.dir=1;if(b.position.x>366)p.dir=-1;if(p.t<0){p.wait=!p.wait;p.t=p.wait?K.rnd(1.6,3):K.rnd(.7,1.5)}p.vx=p.wait?0:p.dir*2.4*slow;go(p.vx);break;
 case'jump':if(p.t<0){p.t=K.rnd(1.8,3.2);Body.setVelocity(b,{x:K.rnd(-1.5,1.5),y:-8});K.tone(420,.12,'triangle',.06,700)}break;
 case'follow':{const q=S.ps.find(q=>q.id===w.to)||S.ps.find(q=>q!==p);const d=q.b.position.x-b.position.x;p.vx=Math.abs(d)>70?Math.sign(d)*.8*slow:0;go(p.vx);break}
 case'nervous':if(p.t<0){p.t=K.rnd(1.6,3);Body.setAngularVelocity(b,K.pick([-1,1])*.11);p.mm='sad';p.mt=1}break;
 case'pose':if(p.t<0){p.t=K.rnd(2,3.4);p.mm=K.pick(['smug','laugh']);p.mt=1.4}break}}
function shoot(){const s=snap(),F=FR(),res=check(S.L,s,F,G0()),miss=res.filter(r=>!r.ok).length,st=miss===0?3:miss===1?2:miss===2&&res.length>3?1:0;mode='photo';S.flash=1;K.noise(.12,.5,3000,'highpass');K.tone(1400,.05,'square',.12);K.buzz(60);K.ui('');K.parts=[];K.pops=[];
 const cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d'),z=300/F.w;c.setTransform(z,0,0,z,-F.x*z,-(F.y+8)*z);scene(c,true);const img=cv.toDataURL('image/jpeg',.72);
 const upside=S.ps.filter(p=>Math.cos(p.b.angle)<-.4),lying=S.ps.filter(p=>Math.abs(Math.cos(p.b.angle))<.5),fly=S.ps.filter(p=>G0()-low(s[p.id])>60),gone=S.ps.filter(p=>s[p.id].x<F.x||s[p.id].x>F.x+F.w);
 const bo=bonus(s,G0()),pts=res.filter(r=>r.ok).length*30+bo.reduce((a,b)=>a+b.v,0)+(miss===0&&S.t<S.L.t*.5?20:0);if(miss===0&&S.t<S.L.t*.5)bo.push({n:'Chụp lẹ',v:20});S.pts=pts;
 const n=p=>p.w.n,cap=gone.length?`${n(gone[0])} chỉ góp mặt bằng tinh thần`:upside.length>1?'Trọng lực hôm đó xin nghỉ phép':upside.length?`${n(upside[0])} thấy đời đảo lộn`:fly.length?`${n(fly[0])} đang trên đường về trời`:lying.length>1?'Tiệc vui quá, gục hết':lying.length?`${n(lying[0])} nằm cho khỏe`:st===3?'Hiếm khi cả nhà ngoan vậy':'Thôi kệ, có hình là được';
 if(S.run){S.run.sc+=st?pts:0;if(!st)S.run.life--;P.rbest=Math.max(P.rbest||0,S.run.sc);K.save('cuoilen',P)}else{P.pts=P.pts||[];const rec=pts>(P.pts[S.i]||0);S.rec=rec;P.pts[S.i]=Math.max(P.pts[S.i]||0,pts);if(st>=(P.stars[S.i]||0)||!P.img[S.i]){P.img[S.i]={i:img,c:cap}}P.stars[S.i]=Math.max(P.stars[S.i]||0,st);if(st&&S.i>=P.won)P.won=S.i+1;K.save('cuoilen',P)}S.res=res;
 setTimeout(()=>{if(mode!=='photo')return;st?K.good():K.bad();K.ui(`<div class="panel mid"><div class="pol"><img alt="Tấm ảnh vừa chụp" src="${img}"><b>${cap}</b></div><div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><ul class="req">${res.map(r=>`<li class="${r.ok?'ok':''}">${r.t}</li>`).join('')}</ul><div class="bon"><b>${pts} điểm${S.rec?' · kỷ lục mới':''}</b>${bo.map(b=>`<span>${b.n} +${b.v}</span>`).join('')}</div>${S.run?`<div class="bon"><b>Tổng ${S.run.sc}</b><span>Còn ${S.run.life} lượt hỏng</span></div>`:''}<div class="row">${S.run?`<button id="rn">${S.run.life>0?'Khách tiếp':'Làm lại từ đầu'}</button>`:''}${S.run?'':'<button class="alt" id="re">Chụp lại</button>'}${S.run?'':st&&S.i<LV.length-1?'<button id="nx">Tấm tiếp</button>':st?'<button id="al">Xem album</button>':''}</div></div>`);K.on('#re',()=>startLevel(S.i));K.on('#rn',()=>{const r=S.run;r.life>0?(r.k++,startLevel(-1,r)):startLevel(-1,{k:1,sc:0,life:3})});K.on('#nx',()=>startLevel(S.i+1));K.on('#al',album)},S.fast?0:700)}
function home(){mode='home';S={i:-1,L:{c:[]},t:0,cd:-1,grab:{},flash:0,ps:world(['di','muc','tu','ba','hai'],G0()),demo:1};K.ui(`<div class="panel title"><div><h1>Cười<br>Lên<br>Nào!</h1></div><div class="col"><button id="go">${P.won?P.won>=LV.length?'Chọn ảnh':'Chụp tấm số '+(P.won+1):'Vào chụp luôn'}</button>${P.won?`<div class="row"><button class="alt" id="ls">Chọn tấm</button><button class="alt" id="al">Album</button></div><button class="alt" id="rd">Khách vãng lai${P.rbest?' · kỷ lục '+P.rbest:''}</button>`:''}</div></div>`);K.on('#go',()=>P.won>=LV.length?list():startLevel(P.won));K.on('#ls',list);K.on('#rd',()=>startLevel(-1,{k:1,sc:0,life:3}));K.on('#al',album)}
function list(){mode='menu';K.ui(`<div class="panel mid"><div class="card"><h2>Chọn tấm ảnh</h2><div class="grid">${LV.map((l,i)=>`<button class="${i===P.won?'':'alt'}" data-v="${i}" aria-label="${l.n}" ${i>P.won?'disabled':''}>${i+1}<small>${'★'.repeat(P.stars[i]||0)}</small></button>`).join('')}</div></div></div>`);K.on('.grid button',v=>startLevel(+v))}
function album(){mode='menu';const ks=Object.keys(P.img);K.ui(`<div class="panel mid" style="justify-content:flex-start;padding-top:66px"><h2 style="color:#fff">Album gia đình</h2><div class="alb">${ks.map(k=>`<div><img alt="${LV[k].n}" src="${P.img[k].i}">${LV[k].n}<br>${P.img[k].c}</div>`).join('')}</div></div>`)}
// ===== CẬP NHẬT =====
function update(dt){if(!S||mode==='menu')return;S.flash=Math.max(0,S.flash-dt*2.2);if(mode==='photo')return;S.t+=dt;
 for(const p of S.ps)mind(p,dt);
 for(const k in S.grab){const q=S.grab[k];q.c.pointA.x=K.lerp(q.c.pointA.x,q.x,.55);q.c.pointA.y=K.lerp(q.c.pointA.y,q.y,.55)}
 const n=Math.max(1,Math.round(dt*60));for(let i=0;i<Math.min(3,n);i++)Engine.update(eng,1000/60);
 for(const p of S.ps){const v=p.b.velocity,m=Math.hypot(v.x,v.y);if(p.pv>7&&m<p.pv*.5&&K.t-(p.lb||0)>.25){p.lb=K.t;K.noise(.1,Math.min(.3,p.pv*.02),260,'lowpass');K.tone(170,.1,'sine',.16,80);K.shake(Math.min(7,p.pv*.4));K.burst(p.b.position.x,p.b.position.y+p.w.h/2,6,['#fff','#ffe14d'],{sp:120,r:4});if(p.pv>10)K.pop(p.b.position.x,p.b.position.y-50,K.pick(['Ối!','Á!','Ui da!','Bịch!']),'#fff',24)}p.pv=m}
 if(S.demo)return;const L=S.L;S.res=check(L,snap(),FR(),G0());
 if(S.cd<0&&S.t>L.t)S.cd=2.7;if(S.cd>=0){const a=Math.ceil(S.cd/.9);S.cd-=dt;const b=Math.ceil(S.cd/.9);if(a!==b&&b>0)K.tone(660,.1,'square',.09);if(!S.b0){S.b0=1;K.tone(660,.1,'square',.09)}if(S.cd<=0)shoot()}}
// ===== CHẠM =====
function down(p){if(!S||(mode!=='play'&&mode!=='home'))return;let best=null,bd=1e9;for(const q of S.ps){const dx=p.x-q.b.position.x,dy=p.y-q.b.position.y,c=Math.cos(-q.b.angle),s=Math.sin(-q.b.angle),x=dx*c-dy*s,y=dx*s+dy*c;const ox=Math.max(0,Math.abs(x)-q.w.w/2-8),oy=Math.max(0,Math.abs(y)-q.w.h/2-12),d=Math.hypot(ox,oy)*10+Math.hypot(dx,dy)*.1;if(ox<26&&oy<26&&d<bd){bd=d;best={q,x:K.clamp(x,-q.w.w/2,q.w.w/2),y:K.clamp(y,-q.w.h/2,q.w.h/2)}}}
 if(!best)return;const b=best.q.b,ca=Math.cos(b.angle),sa=Math.sin(b.angle);const c=Constraint.create({pointA:{x:p.x,y:p.y},bodyB:b,pointB:{x:best.x*ca-best.y*sa,y:best.x*sa+best.y*ca},length:0,stiffness:.12,damping:.12});Composite.add(eng.world,c);S.grab[p.id]={p:best.q,c,x:p.x,y:p.y,x0:p.x,y0:p.y,t:K.t};best.q.nap=0;K.tone(300,.08,'triangle',.12,560);K.buzz(10)}
function move(p){const g=S&&S.grab[p.id];if(g){g.x=p.x;g.y=p.y}}
function up(p){const g=S&&S.grab[p.id];if(!g)return;if(Math.hypot(p.x-g.x0,p.y-g.y0)<12&&K.t-g.t<.35&&!S.demo){const q=g.p;Composite.remove(eng.world,g.c);delete S.grab[p.id];q.ko=0;q.nap=0;if(q.sc<=0){q.still=4;q.sc=6;K.pop(q.b.position.x,q.b.position.y-q.w.h/2-16,q.w.dog?'Gâu!':K.pick(['Dạ!','Đứng im nè','Ok!']),'#fff',20);K.tone(660,.1,'triangle',.14,880);Body.setVelocity(q.b,{x:0,y:-2})}else K.pop(q.b.position.x,q.b.position.y-q.w.h/2-16,'Mỏi rồi...','#ffd0d6',17);return}Composite.remove(eng.world,g.c);delete S.grab[p.id];const v=g.p.b.velocity,m=Math.hypot(v.x,v.y);if(m>17)Body.setVelocity(g.p.b,{x:v.x*17/m,y:v.y*17/m});if(m>6)K.noise(.18,.12,900,'bandpass',0,2200)}
// ===== HÌNH =====
function figure(c,p){const b=p.b,w=p.w,o=w.o,ink=K.ink;c.save();c.translate(b.position.x,b.position.y);c.rotate(b.angle);c.lineWidth=2.8;c.strokeStyle=ink;c.lineCap=c.lineJoin='round';
 const run=Math.abs(p.vx||0)>.2,sw=p.held||p.ko>0?Math.sin(K.t*22+p.ph)*.9:run?Math.sin(K.t*11+p.ph)*.55:Math.sin(K.t*2+p.ph)*.08;
 if(w.dog){c.scale(p.dir||1,1);c.fillStyle='#3b3550';for(const[a,q]of[[-20,1],[-12,-1],[12,-1],[20,1]]){c.save();c.translate(a,6);c.rotate(sw*q);c.beginPath();c.roundRect(-4,0,8,16,4);c.fill();c.stroke();c.restore()}c.beginPath();c.ellipse(-2,0,27,13,0,0,7);c.fill();c.stroke();c.save();c.translate(-26,-6);c.rotate(-.7+Math.sin(K.t*16)*.4);c.beginPath();c.roundRect(-4,-17,7,20,4);c.fill();c.stroke();c.restore();c.beginPath();c.arc(22,-11,13,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(13,-12,5,10,.3,0,7);c.fillStyle='#231f36';c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(25,-14,3.6,0,7);c.fill();c.fillStyle=ink;c.beginPath();c.arc(26,-14,1.8,0,7);c.arc(35,-9,2.8,0,7);c.fill();c.fillStyle='#ff5d73';c.beginPath();c.ellipse(29,-1,3,5+Math.sin(K.t*9),0,0,7);c.fill();c.stroke();c.restore();return}
 const k=w.k||1,top=-w.h/2,W=w.w;
 // chân, tay, thân
 const leg=w.h*.26,hy=w.h/2-leg;for(const s of[-1,1]){c.save();c.translate(s*W*.2,hy-3);c.rotate(sw*s);c.fillStyle=p.id==='dau'?'#fff':p.id==='bo'?'#8fdcf2':'#3d3f63';c.beginPath();c.roundRect(-6*k,0,12*k,leg+2,5);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(2,leg,8*k,4.5*k,0,0,7);c.fill();c.stroke();c.restore()}
 const by=top+40*k,arm=p.held||p.ko>0?2.4+Math.sin(K.t*20+p.ph)*.6:S.cd>=0&&!S.demo?2.5:.35+Math.abs(sw)*.6;
 for(const s of[-1,1]){c.save();c.translate(s*W*.34,by+6);c.rotate(-s*arm);c.fillStyle=o.shirt;c.beginPath();c.roundRect(-5*k,0,10*k,26*k,5);c.fill();c.stroke();c.fillStyle=o.skin;c.beginPath();c.arc(0,27*k,5*k,0,7);c.fill();c.stroke();c.restore()}
 c.fillStyle=o.shirt;c.beginPath();if(p.id==='dau'){c.moveTo(-W*.22,by-2);c.lineTo(W*.22,by-2);c.lineTo(W*.56,w.h/2-4);c.lineTo(-W*.56,w.h/2-4);c.closePath()}else c.roundRect(-W*.38,by-4,W*.76,hy-by+8,W*.24);c.fill();c.save();c.clip();c.fillStyle='rgba(30,14,46,.17)';c.beginPath();c.ellipse(W*.32,by+20,W*.3,40,.1,0,7);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(-W*.22,by+12,W*.08,12,.2,0,7);c.fill();c.restore();c.beginPath();if(p.id==='dau'){c.moveTo(-W*.22,by-2);c.lineTo(W*.22,by-2);c.lineTo(W*.56,w.h/2-4);c.lineTo(-W*.56,w.h/2-4);c.closePath()}else c.roundRect(-W*.38,by-4,W*.76,hy-by+8,W*.24);c.stroke();
 if(p.id==='re'){c.fillStyle='#fff';c.beginPath();c.moveTo(-7,by-3);c.lineTo(7,by-3);c.lineTo(0,by+18);c.closePath();c.fill();c.fillStyle='#ff5d73';c.beginPath();c.arc(0,by+3,3.5,0,7);c.fill()}
 if(p.id==='tu'){c.beginPath();c.arc(0,by+22,2,0,7);c.stroke()}
 if(p.id==='ship'){c.fillStyle='#fff';c.fillRect(-W*.3,by+10,W*.6,5)}
 K.person(c,{...o,x:0,y:top+23*k,s:.92*k,body:false,mood:p.mood,look:p.dir||0});if(p.still>0&&!S.demo){c.strokeStyle='#17c3b2';c.lineWidth=5;c.beginPath();c.arc(0,top-20,9,-1.57,-1.57+6.283*p.still/4);c.stroke()}c.restore()}
function back(c,bg){const H=K.H,g=G0(),R=(x,y,w,h,r,f,s=1)=>K.rr(c,x,y,w,h,r,f,s?K.ink:0,2.6);const fill=(a,b)=>{c.fillStyle=a;c.fillRect(0,0,390,g);c.fillStyle=b;c.fillRect(0,g,390,H-g);c.fillStyle=K.ink;c.fillRect(0,g-1,390,3)};
 if(bg===0){fill('#ffd9a0','#c97b4a');c.fillStyle='#ffcb85';for(let i=0;i<8;i++)c.fillRect(i*52,0,26,g);R(38,g-262,82,60,4,'#fff');c.fillStyle='#6fc3df';c.fillRect(44,g-256,70,48);c.fillStyle='#4a9c5d';c.beginPath();c.moveTo(44,g-208);c.lineTo(74,g-240);c.lineTo(114,g-208);c.fill();R(262,g-280,92,120,6,'#8fd6e8');c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(308,g-276);c.lineTo(308,g-164);c.moveTo(266,g-220);c.lineTo(350,g-220);c.stroke();R(92,g-104,210,72,24,'#e4576b');R(74,g-70,246,56,18,'#f27a89');R(60,g-80,34,74,15,'#e4576b');R(300,g-80,34,74,15,'#e4576b')}
 if(bg===1){fill('#ffc2d1','#a94f6d');for(let i=0;i<5;i++){c.fillStyle=i%2?'#ff9db5':'#fff';c.strokeStyle=K.ink;c.lineWidth=2.6;c.beginPath();c.moveTo(i*78,0);c.quadraticCurveTo(i*78+39,120,i*78+78,0);c.fill();c.stroke()}c.strokeStyle='#fff';c.lineWidth=20;c.beginPath();c.arc(195,g-120,134,Math.PI,0);c.lineTo(329,g);c.moveTo(61,g-120);c.lineTo(61,g);c.stroke();for(let i=0;i<=16;i++){const a=Math.PI+Math.PI*i/16;c.fillStyle=['#ff5d73','#ffe14d','#fff'][i%3];c.beginPath();c.arc(195+134*Math.cos(a),g-120+134*Math.sin(a),13,0,7);c.fill();c.lineWidth=2.2;c.strokeStyle=K.ink;c.stroke()}K.text(c,'HỈ',195,g-150,60,'#ff5d73')}
 if(bg===2){fill('#7fdcea','#f5d491');c.fillStyle='#fff3a8';c.beginPath();c.arc(300,g-250,36,0,7);c.fill();c.fillStyle='#159fb5';c.fillRect(0,g-108,390,107);c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=i*66+j*30-20+Math.sin(K.t+j)*7,y=g-88+j*28;c.moveTo(x,y);c.quadraticCurveTo(x+14,y-9,x+28,y)}c.stroke();c.strokeStyle='#8a5a36';c.lineWidth=15;c.beginPath();c.moveTo(34,g);c.quadraticCurveTo(26,g-130,68,g-226);c.stroke();c.fillStyle='#2f9e5c';c.strokeStyle=K.ink;c.lineWidth=2.6;for(const a of[-2.9,-2.2,-1.4,-.6,.1]){c.save();c.translate(68,g-228);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(44,-24,84,14);c.quadraticCurveTo(38,4,0,0);c.fill();c.stroke();c.restore()}}
 if(bg===3){fill('#e9f3d8','#b98a5e');R(52,g-270,286,136,6,'#2c6e5a');c.lineWidth=8;c.strokeStyle='#c98f55';c.strokeRect(52,g-270,286,136);K.text(c,'Lớp 12A5',195,g-232,29,'#fff');K.text(c,'Cấm chạy nhảy',195,g-194,18,'#ffe9a3');K.text(c,'Sĩ số: ?? / 45',195,g-164,16,'#dff5ea');for(const x of[34,232]){R(x,g-66,124,14,3,'#e8b06f');R(x+10,g-52,9,50,2,'#8a94a8');R(x+104,g-52,9,50,2,'#8a94a8')}}
 if(bg===4){fill('#ffe9a3','#c9574b');R(230,g-250,150,250,0,'#f6a23c');R(258,g-160,66,160,4,'#9c3f36');c.fillStyle='#b5362e';c.strokeStyle=K.ink;c.lineWidth=2.6;c.beginPath();c.moveTo(206,g-246);c.lineTo(250,g-306);c.lineTo(390,g-306);c.lineTo(390,g-246);c.closePath();c.fill();c.stroke();c.strokeStyle='#7a4a2e';c.lineWidth=9;c.beginPath();c.moveTo(74,g);c.quadraticCurveTo(68,g-90,90,g-150);c.moveTo(74,g-70);c.quadraticCurveTo(46,g-116,36,g-168);c.moveTo(82,g-110);c.quadraticCurveTo(128,g-140,138,g-196);c.stroke();for(let i=0;i<34;i++){const a=i*2.39996,r=13*Math.sqrt(i+1);c.fillStyle=i%4?'#ffd21f':'#fff';c.beginPath();c.arc(84+Math.cos(a)*r,g-176+Math.sin(a)*r*.72,7.5,0,7);c.fill();c.lineWidth=1.6;c.strokeStyle='#c98a12';c.stroke()}c.strokeStyle=K.ink;c.lineWidth=2;for(const x of[186,216]){c.beginPath();c.moveTo(x,0);c.lineTo(x,g-292);c.stroke();R(x-13,g-292,26,34,12,'#ff4b4b')}}}
const LITE=['rgba(255,240,200,.3)','rgba(255,255,255,.28)','rgba(255,250,200,.25)','rgba(255,255,235,.3)','rgba(255,244,190,.28)'];
function deep(c,bg){back(c,bg);const g=G0(),H=K.H;const l=c.createRadialGradient(195,g-250,20,195,g-190,330);l.addColorStop(0,LITE[bg]);l.addColorStop(.5,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(40,20,60,.3)');c.fillStyle=l;c.fillRect(0,0,390,g);const f=c.createLinearGradient(0,g,0,H);f.addColorStop(0,'rgba(255,255,255,.22)');f.addColorStop(.25,'rgba(255,255,255,0)');f.addColorStop(1,'rgba(30,14,46,.4)');c.fillStyle=f;c.fillRect(0,g+2,390,H-g);if(bg!==2){c.strokeStyle='rgba(30,14,46,.16)';c.lineWidth=2;c.beginPath();for(let i=1;i<5;i++){c.moveTo(0,g+i*i*9);c.lineTo(390,g+i*i*9)}for(let i=-5;i<14;i++){c.moveTo(195+(i-4)*54,g+2);c.lineTo(195+(i-4)*120,H)}c.stroke()}else{c.fillStyle='rgba(160,110,50,.3)';for(let i=0;i<40;i++){c.beginPath();c.arc((i*73)%390,g+10+(i*37)%140,1.8,0,7);c.fill()}}}
function scene(c,photo){const bg=S.demo?4:S.L.bg;photo?deep(c,bg):K.layer(c,'bg',bg+'|'+K.H,b=>deep(b,bg));{const g=G0();c.fillStyle='rgba(30,14,46,.28)';for(const p of S.ps){const b=p.b.position,h=K.clamp(1-(g-b.y-p.w.h/2)/220,.25,1);c.beginPath();c.ellipse(b.x,g+3,p.w.w*.55*h,6*h,0,0,7);c.fill()}}const ps=[...S.ps].sort((a,b)=>a.w.h<b.w.h?1:-1);ps.forEach(p=>figure(c,p))}
function draw(c){const H=K.H;if(!S)return;if(K.g.H!==H&&eng){K.g.H=H}scene(c);const g=G0(),F=FR();
 for(const k in S.grab){const q=S.grab[k];c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,26+Math.sin(K.t*14)*3,0,7);c.stroke()}
 if(S.demo){return}
 // vùng ngoài khung tối đi, góc khung ảnh
 c.fillStyle='rgba(35,33,58,.42)';c.beginPath();c.rect(0,0,390,g+2);c.rect(F.x+F.w,F.y,-F.w,Math.min(F.h,g+2-F.y));c.fill('evenodd');c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.beginPath();const e=26;for(const[x,y,a,b]of[[F.x,F.y,1,1],[F.x+F.w,F.y,-1,1],[F.x,F.y+F.h,1,-1],[F.x+F.w,F.y+F.h,-1,-1]]){c.moveTo(x+a*e,y);c.lineTo(x,y);c.lineTo(x,y+b*e)}c.stroke();
 if(S.i===0&&S.cd<0&&S.t<7&&!Object.keys(S.grab).length){const w=S.ps[0].b.position,q=(K.t*.6)%1,e=K.clamp((q-.15)/.6,0,1);K.hand(c,K.lerp(w.x,195,e),w.y-20-Math.sin(e*3.14)*60,q<.85?1:0)}
 // bảng yêu cầu
 const R=S.res||[],rh=25,y0=14;K.rr(c,12,y0,264,R.length*rh+14,16,'#fffdf5',K.ink);R.forEach((r,i)=>{const y=y0+20+i*rh;c.fillStyle=r.ok?'#17b26a':'#fff';c.strokeStyle=K.ink;c.lineWidth=2.4;c.beginPath();c.arc(29,y,8,0,7);c.fill();c.stroke();if(r.ok){c.strokeStyle='#fff';c.lineWidth=2.6;c.beginPath();c.moveTo(25,y);c.lineTo(28,y+3.5);c.lineTo(33.5,y-3.5);c.stroke()}K.text(c,r.t,43,y+.5,14,K.ink,{a:'left',w:600,max:226})});
 // đất dưới: đồng hồ + tên ảnh
 K.text(c,S.L.n,20,H-118,21,'#fff',{a:'left',o:5,max:250});const q=S.cd>=0?0:K.clamp(1-S.t/S.L.t,0,1);K.rr(c,20,H-96,236,20,10,'#fffdf5',K.ink);if(q>0){c.save();c.beginPath();c.roundRect(20,H-96,236,20,10);c.clip();c.fillStyle=q<.25?'#ff5d73':'#17c3b2';c.fillRect(20,H-96,236*q,20);c.restore();K.rr(c,20,H-96,236,20,10,0,K.ink)}
 K.wrap(c,S.L.say||PLACE[S.L.bg],20,H-58,240,15,'#fff',1.25,{a:'left',w:600,o:4,top:0});
 if(S.cd>=0&&mode==='play'){const n=Math.max(1,Math.ceil(S.cd/.9)),k=1+((S.cd/.9)%1)*.5;c.save();c.translate(195,F.y+70);c.scale(k,k);K.text(c,''+n,0,0,82,'#ffe14d',{o:11});c.restore()}
 if(S.flash>0){c.fillStyle=`rgba(255,255,255,${S.flash})`;c.fillRect(0,0,390,H)}}
K.start({font:'"Lexend","Fira Sans",sans-serif',ink:'#23213a',home,update,draw,down,move,up,resize(){if(S&&eng&&mode==='home')home()}});
window.G={solve,randLevel,bonus,get S(){return S},get mode(){return mode},startLevel,LV,WHO,REQ,check,FR,G0,down,move,up,home,shoot,low};
