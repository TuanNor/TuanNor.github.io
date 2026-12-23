'use strict';
// ===== LUẬT (không dính hình vẽ) =====
const CLOTH={
 sock:{n:'Đôi tất',w:1,len:46,val:3,rate:.13},short:{n:'Quần đùi',w:1.5,len:62,val:5,rate:.105},
 tee:{n:'Áo thun',w:2.2,len:84,val:8,rate:.082},dress:{n:'Váy hoa',w:2.6,len:116,val:11,rate:.074},
 towel:{n:'Khăn tắm',w:3.6,len:98,val:12,rate:.06},jean:{n:'Quần jean',w:4.4,len:128,val:16,rate:.05},
 aodai:{n:'Áo dài',w:2.4,len:158,val:18,rate:.07},quilt:{n:'Chăn bông',w:7,len:112,val:34,rate:.036}};
const COLS={sock:['#ff7a59','#58b7a8','#f7d154'],short:['#5b8def','#ff8fab','#7cc46a'],tee:['#ff6b6b','#4dabf7','#fff','#ffd43b'],dress:['#ff8fab','#b197fc','#ffa94d'],towel:['#74c0fc','#f8f0df','#8ce0c1'],jean:['#3b5b92','#2f4777'],aodai:['#fff','#f783ac','#b5e8ff'],quilt:['#f25f5c','#7a5cc9']};
const DAYS=[ // t: giây có nắng; q: rổ đồ; goal tính theo bot; ev: tình huống
 {t:26,q:['sock','short','tee'],say:'Chạm một chỗ trống trên dây để phơi. Trời tối sầm thì vuốt ngang cả dây để giật đồ vào!'},
 {t:30,q:['tee','short','sock','jean'],say:'Đồ nặng làm dây võng: treo sát cột. Tất đi với quần đùi, áo thun đi với jean: treo cạnh nhau có thưởng!'},
 {t:32,q:['tee','jean','sock','dress'],say:'Khô rồi thì chạm để lấy riêng. Muốn dời chỗ thì giữ món đồ rồi kéo.'},
 {t:34,q:['tee','jean','dress','towel'],ev:['wind'],say:'Hôm nay có gió: đồ mau khô nhưng dây đung đưa, dễ quẹt đất.'},
 {t:34,q:['tee','aodai','sock','short'],ev:['bird'],say:'Chim sà xuống dây thì chạm để đuổi, không là nó để lại quà.'},
 {t:36,q:['tee','jean','quilt','sock'],say:'Có chăn bông! Lâu khô nhất, nhưng đáng tiền nhất.'},
 {t:34,q:['dress','towel','jean','short'],ev:['fake'],say:'Vệt nắng di chuyển trên dây: treo đúng chỗ nắng rọi là khô gấp đôi. Mà trời cũng hay hù. Sấm không phải lúc nào cũng là mưa.'},
 {t:36,q:['tee','aodai','jean','sock'],ev:['dog'],say:'Chó nhà hàng xóm sang chơi. Đồ nào treo thấp là nó đớp.'},
 {t:30,q:['sock','short','tee','dress'],ev:['hot'],say:'Nắng gắt: khô rất nhanh, nhưng phơi quá là bạc màu.'},
 {t:38,q:['quilt','towel','jean','tee'],ev:['wind','bird'],say:'Tổng vệ sinh nhà trọ. Vừa gió vừa chim.'},
 {t:34,q:['aodai','aodai','dress','tee'],ev:['dog'],say:'Mai có đám cưới. Áo dài đừng để chó thấy.'},
 {t:36,q:['jean','jean','towel','sock'],ev:['fake','wind'],say:'Cả dãy trọ giặt quần jean cùng một ngày.'},
 {t:34,q:['tee','short','dress','quilt'],ev:['hot','bird'],say:'Nắng như đổ lửa, chim cũng bực.'},
 {t:36,q:['quilt','quilt','sock','short'],say:'Hai cái chăn. Một sợi dây. Chúc may mắn.'},
 {t:36,q:['aodai','jean','towel','tee'],ev:['fake','dog'],say:'Chó sủa theo sấm. Không biết con nào nói thật.'},
 {t:34,q:['tee','dress','jean','sock'],ev:['hot','wind'],say:'Gió Lào. Khô trong chớp mắt.'},
 {t:38,q:['quilt','aodai','towel','short'],ev:['bird','dog'],say:'Cả sở thú kéo tới.'},
 {t:36,q:['jean','towel','quilt','dress'],ev:['fake','bird'],say:'Dự báo thời tiết: hên xui.'},
 {t:36,q:['aodai','quilt','jean','tee'],ev:['wind','dog','fake'],say:'Chủ trọ bảo hôm nay chắc chắn không mưa. Bạn biết phải làm gì rồi đó.'},
 {t:40,q:['quilt','aodai','jean','towel','tee'],ev:['wind','bird','dog','fake'],say:'Chiều ba mươi Tết. Giặt hết cả năm trong một buổi.'}];
const GOAL=[60,95,110,130,90,145,125,135,80,120,150,125,85,150,145,95,130,140,165,130];
const N=9,L=330,X0=30,K0=36;
const px=i=>X0+L*(i+.5)/N;
const weight=o=>{const c=CLOTH[o.k];return c.w*(1-.62*Math.min(1,o.dry))};
// Dây căng mang tải trọng rời: độ võng tại i do tải j là G(i,j), tải ở giữa võng nhiều nhất
const sagAt=(u,pegs,k,extra=0,eu=.5)=>{const G=(a,b)=>a<b?a*(1-b):b*(1-a);let s=0;pegs.forEach((o,j)=>{if(o)s+=weight(o)*G(u,(j+.5)/N)});if(extra)s+=extra*G(u,eu);return s*k};
const worth=o=>{const c=CLOTH[o.k],d=o.dry;let f=d>=1?1:d<.5?.15:.15+(d-.5)*1.3;if(o.hot&&d>1.45)f*=.55;return Math.max(1,Math.round(c.val*f*(1-.7*o.dirt)))};
// Hai món hợp nhau treo sát cạnh, giật trong cùng một cú vuốt thì được thưởng nửa giá trị cả đôi
const PAIR={sock:['short','Bộ ở nhà'],short:['sock','Bộ ở nhà'],tee:['jean','Bộ đi làm'],jean:['tee','Bộ đi làm'],dress:['aodai','Bộ dự tiệc'],aodai:['dress','Bộ dự tiệc'],towel:['quilt','Bộ phòng ngủ'],quilt:['towel','Bộ phòng ngủ']};
const isPair=(a,b)=>!!a&&!!b&&PAIR[a.k][0]===b.k;
const beamX=(s)=>s.i<3?-999:195+140*Math.sin(s.t*.24+s.bp);
const UP=[{k:'rope',n:'Dây dù',d:'Dây võng ít hơn',c:[40,90,170,280]},{k:'spin',n:'Vắt kiệt',d:'Đồ treo lên đã khô sẵn một phần',c:[50,110,190,300]},{k:'radio',n:'Loa phường',d:'Báo mưa sớm hơn, ít báo nhầm',c:[35,80,150,240]}];
// ===== TRẠNG THÁI =====
let S=null,P=K.load('chaymua',{day:0,best:0,coin:0,stars:[],up:{rope:0,spin:0,radio:0}}),mode='home';
const ropeY=()=>K.H-478,groundY=()=>K.H-196;
const newCloth=q=>{const k=K.pick(q);return{k,c:K.pick(COLS[k]),dry:0,dirt:0,sw:0,sv:0,born:0}};
function startDay(i){const endless=i>=DAYS.length,d=endless?{t:K.rnd(28,40),q:K.shuffle(Object.keys(CLOTH)).slice(0,5),ev:K.shuffle(['wind','bird','dog','fake','hot']).slice(0,2),say:'Ngày vô tận. Thời tiết tự biên tự diễn.'}:DAYS[i];
 const T=d.t+K.rnd(-3,4),ev=d.ev||[];
 S={i,endless,d,ev,t:0,T,pegs:Array(N).fill(null),tray:[0,0,0].map(()=>newCloth(d.q)),sel:0,score:0,fly:[],rain:0,over:0,lost:0,shown:0,
  thunder:[T-K.rnd(5,7)-P.up.radio*.9,...(ev.includes('fake')&&Math.random()>P.up.radio*.2?[T*K.rnd(.3,.62)]:[])].sort((a,b)=>a-b),flash:0,bird:null,nextBird:ev.includes('bird')?K.rnd(6,9):1e9,dog:ev.includes('dog')?{x:-40,dir:1,bite:0,wait:6}:null,swipe:null,best:0,goal:endless?110+Math.min(130,(i-20)*10):GOAL[i],wind:0,ropeV:0,ropeO:0,perfect:0,tip:i<3,bp:K.rnd(6),hold:null,drag:null,sets:0,last:null};
 mode='play';K.ui('')}
const ropeK=()=>K0*(1-.11*P.up.rope);
const yAt=(x,pg)=>{const u=(x-X0)/L;return ropeY()+sagAt(K.clamp(u,0,1),pg||S.pegs,ropeK(),S.bird&&S.bird.on?3:0,S.bird?(S.bird.x-X0)/L:.5)+S.ropeO*4*u*(1-u)+(S.wind?Math.sin(S.t*2.3+u*3)*9*S.wind:0)};
function hang(i){if(S.pegs[i]||S.over)return;const o=S.tray[S.sel];o.dry=.12*P.up.spin;o.hot=S.ev.includes('hot');o.sv=3;S.pegs[i]=o;S.tray[S.sel]=newCloth(S.d.q);S.ropeV+=60+CLOTH[o.k].w*28;K.tone(240-CLOTH[o.k].w*14,.12,'sine',.25,120);K.noise(.08,.12,900);K.buzz(8);S.tip=false}
function collect(i,n){const o=S.pegs[i];if(!o)return 0;S.pegs[i]=null;const m=n?1+.12*(n-1):1,v=Math.round(worth(o)*m),dryOK=o.dry>=1&&o.dirt<.3;S.score+=v;S.ropeV-=110;const y=yAt(px(i))+40;S.fly.push({o,x:px(i),y:y-34,t:0,r:K.rnd(-2,2)});
 K.pop(px(i),y,'+'+v,dryOK?'#fff':'#ffd0a8',dryOK?26+Math.min(14,n*2):20);if(dryOK){K.burst(px(i),y,7,['#fff3b0','#ffd23f','#fff'],{sp:160,r:4});if(n)S.perfect++}else K.burst(px(i),y,5,['#7cc7f2'],{sp:110,r:4});
 if(n){const l=S.last;if(l&&Math.abs(l.i-i)===1&&dryOK&&l.ok&&isPair(l.o,o)){const b=Math.round((worth(o)+worth(l.o))*.5);S.score+=b;S.sets++;K.pop(px(i),y-54,`${PAIR[o.k][1]} +${b}`,'#ffe14d',24,{l:1.2});K.burst(px(i),y-20,14,['#ffe14d','#ff8fab','#fff'],{sp:220});K.tone(1046,.25,'triangle',.16,1568);S.last=null}else S.last={i,o,ok:dryOK}}K.up(n||0);K.buzz(10);return dryOK?1:0}
function endDay(){mode='end';const s=S.score,g=S.goal,st=s>=g*2.1?3:s>=g*1.5?2:s>=g?1:0;P.coin+=Math.round(s/4);P.best=Math.max(P.best,s);
 if(!S.endless)P.stars[S.i]=Math.max(P.stars[S.i]||0,st);if(st&&S.i>=P.day)P.day=S.i+1;K.save('chaymua',P);st?K.good():K.bad();
 const say=st===3?'Thơm phức mùi nắng. Cả dãy trọ sang xin bí quyết.':st===2?'Đồ khô, người khô. Chủ trọ gật gù.':st===1?'Vừa đủ đồ mặc tới cuối tuần.':S.lost>2?'Đồ còn trên dây đang được giặt lại miễn phí.':'Mai mặc đồ ẩm đi làm vậy.';
 const draw=()=>{K.ui(`<div class="panel mid"><div class="card"><div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><h2>${st?'Kịp rồi!':'Chưa đủ đồ khô'}</h2><p>${say}</p><p><b>${s}</b> điểm · cần <b>${g}</b> · có <b>${P.coin}</b> xu</p>
 ${UP.map(u=>{const l=P.up[u.k],c=u.c[l];return`<div class="up"><div><b>${u.n} ${'●'.repeat(l)}${'○'.repeat(4-l)}</b>${u.d}</div><button class="alt" data-v="${u.k}" ${!c||P.coin<c?'disabled':''}>${c?c+' xu':'Hết cỡ'}</button></div>`}).join('')}</div>
 <div class="row"><button class="alt" id="again">Làm lại</button>${st?'<button id="next">Ngày tiếp</button>':''}</div></div>`);
 K.on('.up button',k=>{const u=UP.find(a=>a.k===k);P.coin-=u.c[P.up[k]];P.up[k]++;K.save('chaymua',P);K.good();draw()});K.on('#again',()=>startDay(S.i));K.on('#next',()=>startDay(S.i+1))};draw()}
function home(){mode='home';S=null;K.ui(`<div class="panel title"><div><h1>Chạy<br>Mưa</h1></div><div class="col"><button id="go">${P.day?P.day>=20?'Chơi vô tận':'Phơi tiếp ngày '+(P.day+1):'Bắt đầu phơi'}</button>${P.day?'<button class="alt" id="pick">Chọn ngày</button>':''}</div></div>`);K.on('#go',()=>startDay(P.day));K.on('#pick',days)}
function days(){K.ui(`<div class="panel mid"><div class="card"><h2>Chọn ngày</h2><div class="grid">${DAYS.map((d,i)=>`<button class="${i===P.day?'':'alt'}" data-v="${i}" ${i>P.day?'disabled':''}>${i+1}<small>${'★'.repeat(P.stars[i]||0)}</small></button>`).join('')}</div></div>${P.day>=20?'<button id="inf">Vô tận</button>':''}</div>`);K.on('.grid button',v=>startDay(+v));K.on('#inf',()=>startDay(20+(P.inf=(P.inf||0)+1)))}
// ===== CẬP NHẬT =====
function update(dt){if(!S)return;if(mode!=='play'){S.t+=dt*.3;return}
 S.t+=dt;const s=S;s.shown=K.lerp(s.shown,s.score,1-Math.pow(.001,dt));s.flash=Math.max(0,s.flash-dt*3);
 s.ropeV+=(-s.ropeO*120-s.ropeV*5)*dt;s.ropeO+=s.ropeV*dt;s.wind=s.ev.includes('wind')?.5+.5*Math.sin(s.t*.7):0;
 while(s.thunder.length&&s.t>s.thunder[0]){s.thunder.shift();s.flash=1;K.shake(5);K.noise(1.3,.5,160,'lowpass',.1,50);K.buzz([30,40,60])}
 if(s.t>s.T&&!s.rain){s.rain=.01;K.pop(195,ropeY()-70,'MƯA!',"#fff",52,{l:1.4});K.noise(5.5,.16,2600,'highpass');s.flash=1}
 if(s.rain)s.rain=Math.min(1,s.rain+dt*.8);
 const sun=(s.ev.includes('hot')?1.7:1)*(1+.7*s.wind)*(s.rain?0:s.t>s.T-4?.6:1);
 if(s.hold&&(s.hold.t+=dt)>.2&&s.swipe&&!s.swipe.on){const h=s.hold;s.hold=null;if(s.pegs[h.i]){s.drag={peg:h.i,o:s.pegs[h.i],x:h.x,y:h.y,on:true};s.pegs[h.i]=null;s.swipe=null;K.tone(340,.09,'triangle',.14,520);K.buzz(20)}}
 const bx=beamX(s);s.pegs.forEach((o,i)=>{if(!o)return;const c=CLOTH[o.k],was=o.dry;o.born+=dt;o.dry=s.rain?Math.max(0,o.dry-.3*s.rain*dt):Math.min(1.8,o.dry+c.rate*sun*(Math.abs(px(i)-bx)<54?1.9:1)*dt);if(was<1&&o.dry>=1){K.tone(1200,.14,'sine',.1,1700);K.burst(px(i),yAt(px(i))+30,6,['#fff','#ffe98a'],{sp:90,g:0,r:4})}
  o.sv+=(-o.sw*60-o.sv*3+s.wind*Math.sin(s.t*3+i)*26)*dt;o.sw+=o.sv*dt;
  const b=yAt(px(i))+c.len;if(b>groundY()){if(o.dirt===0)K.pop(px(i),groundY()-20,'Quẹt đất!','#ffd0a8',19);o.dirt=Math.min(1,o.dirt+dt*.42);if(Math.random()<dt*8)K.burst(px(i),groundY(),1,['#9b6b43'],{sp:70,r:4})}});
 // chim
 if(s.t>s.nextBird&&!s.bird&&!s.rain){const i=K.pick([2,3,4,5,6]);s.bird={x:px(i)+18,i,y:ropeY()-150,on:0,t:0};s.nextBird=s.t+K.rnd(7,11)}
 if(s.bird){const b=s.bird;b.t+=dt;if(b.gone){b.y-=260*dt;b.x+=120*dt;if(b.y<-40)s.bird=null}else if(!b.on){b.y+=190*dt;if(b.y>=yAt(b.x)-14){b.on=1;b.t=0;s.ropeV+=80;K.tone(1500,.08,'square',.05,2100)}}else if(b.t>3.2){const o=s.pegs[b.i]||s.pegs[b.i+1];if(o){o.dirt=Math.min(1,o.dirt+.6);o.poop=1;K.pop(b.x,b.y+50,'Bẹp!','#fff',26);K.tone(300,.12,'square',.1,120)}b.gone=1}}
 // chó
 if(s.dog){const g=s.dog;if(g.wait>0)g.wait-=dt;else if(g.bite>0)g.bite-=dt;else{g.x+=g.dir*62*dt;if(g.x>430||g.x<-45){g.dir*=-1;g.wait=K.rnd(2,5)}
  s.pegs.forEach((o,i)=>{if(!o||g.bite>0)return;if(Math.abs(px(i)-g.x)<14&&yAt(px(i))+CLOTH[o.k].len>groundY()-40){o.dirt=Math.min(1,o.dirt+.5);g.bite=1.2;s.ropeV+=190;o.sv+=6;K.pop(g.x,groundY()-64,'Gâu!','#fff',26);K.tone(260,.1,'sawtooth',.14,150);K.tone(240,.1,'sawtooth',.14,140,.14)}})}}
 for(const f of s.fly){f.t+=dt*2.2}s.fly=s.fly.filter(f=>f.t<1);
 if(!s.over&&(s.rain&&(s.t>s.T+4.2||!s.pegs.some(Boolean)))){s.over=.01;s.lost=s.pegs.filter(Boolean).length}
 if(s.over){s.over+=dt;if(s.over>1)endDay()}}
// ===== CHẠM =====
const trayX=i=>85+i*110,trayY=()=>K.H-72;
function down(p){if(mode!=='play'||S.over)return;if(p.y>K.H-140){const i=K.clamp(Math.round((p.x-85)/110),0,2);S.sel=i;K.click();S.drag={i,x:p.x,y:p.y,x0:p.x,y0:p.y,on:false,o:S.tray[i]};return}
 if(S.bird&&!S.bird.gone&&Math.hypot(p.x-S.bird.x,p.y-S.bird.y)<46){S.bird.gone=1;K.tone(1800,.1,'square',.06,900);K.burst(S.bird.x,S.bird.y,8,['#fff','#d9c7ff'],{sp:130});return}
 if(p.y>ropeY()-60)S.swipe={x0:p.x,x:p.x,n:0,on:false,y:p.y,ok:0,trail:[[p.x,p.y]]};if(S.swipe){const i=K.clamp(Math.floor((p.x-X0)/L*N),0,N-1),o=S.pegs[i];S.last=null;if(o&&p.y<yAt(px(i))+CLOTH[o.k].len+14)S.hold={i,t:0,x:p.x,y:p.y}}}
const dropPeg=d=>d.y<groundY()+10&&d.y>ropeY()-110?K.clamp(Math.floor((d.x-X0)/L*N),0,N-1):-1;
function move(p){const d=S&&S.drag;if(d&&mode==='play'){d.x=p.x;d.y=p.y;if(!d.on&&Math.hypot(p.x-d.x0,p.y-d.y0)>12)d.on=true;return}if(S&&S.hold)S.hold.x=p.x,S.hold.y=p.y;const w=S&&S.swipe;if(!w||mode!=='play')return;w.trail.push([p.x,p.y]);if(w.trail.length>14)w.trail.shift();
 if(!w.on&&Math.abs(p.x-w.x0)>34){w.on=true;S.hold=null;w.x=w.x0;K.noise(.22,.14,700,'bandpass',0,2400)}
 if(w.on){const a=Math.min(w.x,p.x)-4,b=Math.max(w.x,p.x)+4;const ids=[...Array(N).keys()].filter(i=>px(i)>=a&&px(i)<=b&&S.pegs[i]);if(p.x<w.x)ids.reverse();for(const i of ids){w.n++;w.ok+=collect(i,w.n)}w.x=p.x}}
function up(p){const d=S&&S.drag;if(d){S.drag=null;if(mode!=='play')return;if(d.on){const i=dropPeg(d);if(d.peg===undefined){if(i>=0){S.sel=d.i;if(S.pegs[i]){const j=[...Array(N).keys()].filter(j=>!S.pegs[j]).sort((a,b)=>Math.abs(a-i)-Math.abs(b-i))[0];if(j!==undefined&&Math.abs(j-i)<2)hang(j)}else hang(i)}}else{const to=i<0?d.peg:i;if(S.pegs[to])S.pegs[d.peg]=S.pegs[to];S.pegs[to]=d.o;d.o.sv=3;S.ropeV+=70;K.tone(240,.1,'sine',.2,140)}}return}if(S)S.hold=null;const w=S&&S.swipe;if(!w)return;S.swipe=null;if(mode!=='play')return;
 if(w.on){if(w.ok>=3){const b=w.ok*w.ok;S.score+=b;const s=w.ok>=8?'SẠCH DÂY!':w.ok>=5?'QUÁ ĐÃ!':'GỌN!';K.pop(195,ropeY()-46,`${s} +${b}`,'#ffe14d',w.ok>=5?44:34,{l:1.3});K.shake(4+w.ok);K.good();K.burst(195,ropeY()+60,10+w.ok*5,['#ffd23f','#ff7a59','#fff','#58b7a8'],{sp:330,sq:1,l:1.1});K.buzz(40)}return}
 const i=K.clamp(Math.floor((w.x0-X0)/L*N),0,N-1);if(S.pegs[i])collect(i,0);else hang(i)}
// ===== HÌNH =====
function cloth(c,o,x,y,s=1,rot=0){const d=CLOTH[o.k],h=d.len*s,ink=K.ink;c.save();c.translate(x,y);c.rotate(rot);c.lineWidth=2.6;c.strokeStyle=ink;c.lineJoin='round';const f=()=>{c.fillStyle=o.c;c.fill();c.stroke()},z=s;
 c.beginPath();switch(o.k){
 case'sock':for(const a of[-9,7]){c.moveTo((a-5)*z,0);c.lineTo((a+5)*z,0);c.lineTo((a+5)*z,h*.62);c.quadraticCurveTo((a+15)*z,h*.75,(a+11)*z,h);c.lineTo((a-1)*z,h);c.quadraticCurveTo((a-6)*z,h*.9,(a-5)*z,h*.6);c.closePath()}break;
 case'short':c.moveTo(-15*z,0);c.lineTo(15*z,0);c.lineTo(19*z,h);c.lineTo(3*z,h);c.lineTo(0,h*.5);c.lineTo(-3*z,h);c.lineTo(-19*z,h);c.closePath();break;
 case'tee':c.moveTo(-8*z,0);c.quadraticCurveTo(0,10*z,8*z,0);c.lineTo(21*z,12*z);c.lineTo(16*z,30*z);c.lineTo(12*z,26*z);c.lineTo(13*z,h);c.lineTo(-13*z,h);c.lineTo(-12*z,26*z);c.lineTo(-16*z,30*z);c.lineTo(-21*z,12*z);c.closePath();break;
 case'dress':c.moveTo(-9*z,0);c.quadraticCurveTo(0,12*z,9*z,0);c.lineTo(9*z,h*.35);c.lineTo(20*z,h);c.quadraticCurveTo(10*z,h-7*z,0,h);c.quadraticCurveTo(-10*z,h-7*z,-20*z,h);c.lineTo(-9*z,h*.35);c.closePath();break;
 case'towel':c.rect(-17*z,0,34*z,h);break;case'quilt':c.roundRect(-20*z,0,40*z,h,5*z);break;
 case'jean':c.moveTo(-15*z,0);c.lineTo(15*z,0);c.lineTo(17*z,h);c.lineTo(4*z,h);c.lineTo(0,h*.32);c.lineTo(-4*z,h);c.lineTo(-17*z,h);c.closePath();break;
 case'aodai':c.moveTo(-7*z,0);c.lineTo(7*z,0);c.lineTo(20*z,h*.42);c.lineTo(14*z,h*.44);c.lineTo(9*z,h*.2);c.lineTo(9*z,h*.42);c.lineTo(15*z,h);c.lineTo(-15*z,h);c.lineTo(-9*z,h*.42);c.lineTo(-9*z,h*.2);c.lineTo(-14*z,h*.44);c.lineTo(-20*z,h*.42);c.closePath()}
 f();c.save();c.clip();
 if(o.k==='towel'){c.fillStyle='rgba(255,255,255,.7)';c.fillRect(-20*z,h*.72,40*z,7*z);c.fillRect(-20*z,h*.85,40*z,4*z)}
 if(o.k==='quilt'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();for(let a=-60;a<h+40;a+=18*z){c.moveTo(-20*z,a);c.lineTo(20*z,a+30*z);c.moveTo(20*z,a);c.lineTo(-20*z,a+30*z)}c.stroke()}
 if(o.k==='dress'||o.k==='aodai'){c.fillStyle=o.c==='#fff'?'#f783ac':'rgba(255,255,255,.85)';for(const[a,b]of[[-4,.5],[6,.62],[-8,.76],[3,.88]]){c.beginPath();c.arc(a*z,h*b,2.6*z,0,7);c.fill()}}
 if(o.k==='jean'){c.strokeStyle='#e8b04a';c.lineWidth=1.6;c.beginPath();c.moveTo(-15*z,9*z);c.lineTo(15*z,9*z);c.stroke()}
 if(o.k==='tee'){c.fillStyle='rgba(58,34,51,.16)';c.fillRect(-13*z,h*.5,26*z,5*z);c.fillRect(-13*z,h*.62,26*z,5*z)}
 const wet=1-Math.min(1,o.dry);if(wet>0){c.fillStyle=`rgba(30,62,110,${wet*.42})`;const l=h*(1-wet)*.9;c.fillRect(-30*z,l,60*z,h)}
 if(o.hot&&o.dry>1.45){c.fillStyle='rgba(255,255,240,.6)';c.fillRect(-30*z,0,60*z,h)}
 if(o.dirt){c.fillStyle='rgba(120,78,44,.85)';for(let i=0;i<5;i++){c.beginPath();c.arc((-14+i*7)*z,h-4*z,(3+o.dirt*7)*z,0,7);c.fill()}}
 if(o.poop){c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=1.5;c.beginPath();c.arc(0,16*z,6*z,0,7);c.fill();c.stroke()}
 c.restore();c.restore()}
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>v+(B[i]-v)*k|0)})`};
function sceneBack(c,dk){const H=K.H,g=groundY(),R=(...a)=>K.rr(c,...a);
 const sky=c.createLinearGradient(0,0,0,g);sky.addColorStop(0,mix('#f5764e','#333f5e',dk));sky.addColorStop(.45,mix('#ffab5e','#5a6785',dk));sky.addColorStop(1,mix('#ffe9b0','#97a3b6',dk));c.fillStyle=sky;c.fillRect(0,0,390,H);
 const sx=92,sy=H*.21+dk*26,sg=c.createRadialGradient(sx,sy,20,sx,sy,190);sg.addColorStop(0,`rgba(255,244,196,${.85*(1-dk)})`);sg.addColorStop(1,'rgba(255,226,150,0)');c.fillStyle=sg;c.fillRect(0,0,390,g);c.fillStyle=mix('#fff6cc','#b9bfca',dk);c.globalAlpha=1-dk*.8;c.beginPath();c.arc(sx,sy,42,0,7);c.fill();c.globalAlpha=1;
 c.fillStyle=`rgba(255,255,255,${.35*(1-dk)})`;for(const[x,y,w]of[[20,H*.33,120],[210,H*.29,90],[250,H*.36,130]]){c.beginPath();c.roundRect(x,y,w,9,5);c.roundRect(x+24,y-8,w*.5,9,5);c.fill()}
 const row=(col,base,arr)=>{for(const[x,h,w]of arr){c.fillStyle=col;c.fillRect(x,base-h,w,h+90);c.fillStyle='rgba(58,20,50,.1)';c.fillRect(x+w*.7,base-h,w*.3,h+90)}};
 row(mix('#f2a163','#6d7896',dk),g-60,[[0,150,40],[44,110,58],[106,176,38],[150,130,66],[222,190,44],[270,120,52],[326,160,64]]);
 row(mix('#d9764a','#525c7b',dk),g-30,[[-8,88,74],[60,136,56],[120,82,66],[180,152,50],[232,104,72],[298,142,54],[346,98,60]]);
 for(let i=0;i<46;i++){const x=(i*47)%384,y=g-44-(i*31)%104;c.fillStyle=(i*7)%5<2?mix('#ffe08c','#ffe9a8',dk):mix('#b85f3d','#465070',dk);if(i%4)c.fillRect(x,y,6,8)}
 c.strokeStyle=mix('#8e3f35','#333a58',dk);c.lineWidth=3;c.beginPath();c.moveTo(204,g-182);c.lineTo(204,g-222);c.moveTo(190,g-216);c.lineTo(218,g-216);c.moveTo(194,g-207);c.lineTo(214,g-207);c.stroke();c.lineWidth=1.6;c.beginPath();c.moveTo(0,g-196);c.quadraticCurveTo(110,g-158,204,g-204);c.quadraticCurveTo(300,g-164,390,g-206);c.stroke();
 // lan can, chậu cây
 c.fillStyle=mix('#a84c39','#4c3a4c',dk);c.fillRect(0,g-30,390,30);c.fillStyle=mix('#c96a4a','#5e4a5c',dk);c.fillRect(0,g-36,390,9);c.fillStyle='rgba(58,20,50,.18)';for(let i=0;i<13;i++)c.fillRect(i*32+8,g-24,15,22);
 c.lineWidth=2.6;c.strokeStyle=K.ink;R(300,g-104,66,48,20,mix('#e4e9ee','#8b95a8',dk),K.ink,2.6);c.fillStyle='rgba(40,40,80,.16)';c.beginPath();c.roundRect(338,g-102,26,44,[0,18,18,0]);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.fillRect(309,g-96,5,32);c.beginPath();c.moveTo(312,g-56);c.lineTo(308,g);c.moveTo(354,g-56);c.lineTo(358,g);c.moveTo(310,g-28);c.lineTo(356,g-28);c.moveTo(322,g-102);c.lineTo(322,g-58);c.moveTo(346,g-102);c.lineTo(346,g-58);c.stroke();
 // sàn
 const fl=c.createLinearGradient(0,g,0,H);fl.addColorStop(0,mix('#dd7a4e','#755264',dk));fl.addColorStop(1,mix('#b04f36','#533a4d',dk));c.fillStyle=fl;c.fillRect(0,g,390,H-g);c.strokeStyle='rgba(58,20,50,.24)';c.lineWidth=2;c.beginPath();for(let i=0;i<7;i++){const y=g+i*i*5+12*i;c.moveTo(0,y);c.lineTo(390,y)}for(let i=-6;i<14;i++){c.moveTo(195+(i-4)*48,g);c.lineTo(195+(i-4)*110,H)}c.stroke();c.fillStyle=K.ink;c.fillRect(0,g-2,390,3);
 for(const[x,k]of[[40,1],[250,.8]]){c.save();c.translate(x,g+8);c.scale(k,k);c.lineWidth=2.6;for(const[a,l]of[[-.9,30],[-.4,40],[.1,44],[.6,36],[1.05,27]]){c.save();c.translate(0,-22);c.rotate(a);c.fillStyle=mix('#58a85c','#3f6b5c',dk);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-9,-l*.5,0,-l);c.quadraticCurveTo(9,-l*.5,0,0);c.fill();c.stroke();c.restore()}c.beginPath();c.moveTo(-17,-24);c.lineTo(17,-24);c.lineTo(12,4);c.lineTo(-12,4);c.closePath();c.fillStyle=mix('#f0a14a','#8d6a5c',dk);c.fill();c.stroke();c.restore()}}
function cloudArt(c,dk){const P0=[[-150,8,58],[-84,-18,76],[0,-6,84],[88,-18,76],[158,6,60],[44,30,60],[-50,30,58],[118,32,50],[-112,34,44]];for(const[o,col]of[[0,mix('#6f5877','#2c344d',dk)],[-10,mix('#93769a','#414b69',dk)],[-26,mix('#b294ae','#56618a',dk)]]){c.fillStyle=col;for(const[a,b,q]of P0){c.beginPath();c.arc(260+a*1.2+o*.5,60+b+o,q+o*.55,0,7);c.fill()}}}
function bg(c){const t=S?K.clamp((S.t-S.T+16)/16,0,1):0,r=S?S.rain:0,dk=Math.round(Math.max(t*.75,r)*12)/12;K.layer(c,'back',dk+'|'+K.H,b=>sceneBack(b,dk));
 const cx=S?K.lerp(560,195,K.clamp(S.t/S.T,0,1)**1.3):500;c.save();c.translate(cx-260,Math.sin(K.t*.6)*3);K.layer(c,'cloud',''+Math.round(dk*4),b=>cloudArt(b,Math.round(dk*4)/4),{x:0,y:-60,w:520,h:240});c.restore();}
function draw(c,dt){bg(c);const H=K.H;
 if(!S){const demo=[['tee','#ff6b6b'],['jean','#3b5b92'],['sock','#f7d154'],['dress','#b197fc'],['towel','#74c0fc'],['aodai','#fff']];rope(c,x=>{const u=(x-X0)/L;return ropeY()+10+70*4*u*(1-u)/1.4+Math.sin(K.t*1.4+u*3)*6});demo.forEach(([k,co],i)=>{const x=62+i*53,u=(x-X0)/L;cloth(c,{k,c:co,dry:.3+i*.14,dirt:0},x,ropeY()+10+200*u*(1-u)+Math.sin(K.t*1.4+u*3)*6,1,Math.sin(K.t*1.6+i)*.09)});return}
 const s=S,bx=beamX(s);if(bx>0&&!s.rain&&s.t<s.T-2){const g=c.createLinearGradient(0,60,0,groundY());g.addColorStop(0,'rgba(255,246,190,.62)');g.addColorStop(1,'rgba(255,246,190,.1)');c.fillStyle=g;c.beginPath();c.moveTo(92+(bx-92)*.2-16,H*.24);c.lineTo(92+(bx-92)*.2+20,H*.24);c.lineTo(bx+62,groundY());c.lineTo(bx-62,groundY());c.closePath();c.fill()}
 const dg=s.drag&&s.drag.on?s.drag:null,dp=dg?dropPeg(dg):-1;rope(c,yAt);
 for(let i=0;i<N-1;i++)if(isPair(s.pegs[i],s.pegs[i+1])){const x=(px(i)+px(i+1))/2,y=yAt(x),ok=s.pegs[i].dry>=1&&s.pegs[i+1].dry>=1;c.strokeStyle=ok?'#ffe14d':'#fff';c.lineWidth=ok?5:3;c.beginPath();c.moveTo(px(i)+8,yAt(px(i))-3);c.quadraticCurveTo(x,y-14-(ok?Math.sin(K.t*8)*3:0),px(i+1)-8,yAt(px(i+1))-3);c.stroke();K.text(c,'♥',x,y-13,ok?21:15,ok?'#ff5d7d':'#fff',{o:4})}
 if(dp>=0){const t=s.pegs.slice();t[dp]=t[dp]||dg.o;if(!s.pegs[dp]){const x=px(dp),y=yAt(x,t),bad=y+CLOTH[dg.o.k].len>groundY();c.globalAlpha=.55;cloth(c,dg.o,x,y,1,0);c.globalAlpha=1;K.text(c,bad?'Chạm đất!':'Vừa đẹp',x,Math.min(groundY()+16,y+CLOTH[dg.o.k].len+16),16,bad?'#ff8a7a':'#fff',{o:4})}}
 s.pegs.forEach((o,i)=>{const x=px(i),y=yAt(x);if(o){cloth(c,o,x,y,1,o.sw*.09);c.fillStyle='#ffd23f';c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.roundRect(x-4,y-8,8,16,2);c.fill();c.stroke();
   if(!s.rain){const r=Math.min(1,o.dry);c.lineWidth=5;c.strokeStyle='rgba(58,34,51,.35)';c.beginPath();c.arc(x,y-22,8,0,7);c.stroke();c.strokeStyle=r>=1?'#fff':'#ffd23f';c.beginPath();c.arc(x,y-22,8,-1.57,-1.57+6.283*r);c.stroke();if(o.hot&&o.dry>1.2&&o.dry<1.45&&Math.sin(K.t*16)>0)K.text(c,'!',x,y-42,24,'#fff',{o:5})}}
  else if(!s.rain&&s.t<s.T-3){const tp=s.pegs.slice();tp[i]=s.tray[s.sel];const w=yAt(x,tp)+CLOTH[s.tray[s.sel].k].len>groundY();c.globalAlpha=.6+.25*Math.sin(K.t*4+i);c.fillStyle=w?'#ff5d5d':'#fff';c.beginPath();c.arc(x,y,6.5,0,7);c.fill();c.globalAlpha=1}});
 if(s.bird){const b=s.bird;c.save();c.translate(b.x,b.y);c.lineWidth=2.4;c.strokeStyle=K.ink;c.fillStyle='#8f7bd6';c.beginPath();c.ellipse(0,0,15,11,-.2,0,7);c.fill();c.stroke();c.beginPath();c.arc(-11,-9,8,0,7);c.fill();c.stroke();c.fillStyle='#ffb22e';c.beginPath();c.moveTo(-18,-10);c.lineTo(-27,-6);c.lineTo(-18,-5);c.closePath();c.fill();c.stroke();c.fillStyle=K.ink;c.beginPath();c.arc(-13,-11,1.8,0,7);c.fill();const f=b.on&&!b.gone?0:Math.sin(K.t*26)*12;c.fillStyle='#b5a5ee';c.beginPath();c.moveTo(-3,-3);c.quadraticCurveTo(8,-14-f,17,-3-f);c.quadraticCurveTo(8,6,-3,-3);c.fill();c.stroke();c.restore();if(b.on&&!b.gone)K.text(c,'Chạm!',b.x,b.y-38,18,'#fff',{o:4})}
 if(s.dog){const g=s.dog,y=groundY()+6,jump=g.bite>0?-26*Math.sin(Math.min(1,g.bite)*3.14):0;c.save();c.translate(g.x,y+jump);c.scale(g.dir,1);c.lineWidth=2.6;c.strokeStyle=K.ink;c.fillStyle='#e9b872';const lg=g.wait>0||g.bite>0?0:Math.sin(K.t*14)*5;c.beginPath();for(const[a,q]of[[-14,lg],[-7,-lg],[9,-lg],[15,lg]]){c.moveTo(a,-8);c.lineTo(a+q,6)}c.lineWidth=5;c.stroke();c.lineWidth=2.6;c.beginPath();c.ellipse(0,-14,21,10,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-20,-18);c.quadraticCurveTo(-32,-28,-27+Math.sin(K.t*18)*3,-36);c.stroke();c.beginPath();c.arc(20,-25,11,0,7);c.fill();c.stroke();c.fillStyle='#a8713a';c.beginPath();c.ellipse(13,-28,4.5,9,.3,0,7);c.fill();c.stroke();c.fillStyle=K.ink;c.beginPath();c.arc(23,-27,2,0,7);c.arc(31,-23,2.6,0,7);c.fill();c.restore()}
 for(const f of s.fly){const e=f.t*f.t;cloth(c,f.o,K.lerp(f.x,195,e),K.lerp(f.y,H-150,e)-Math.sin(f.t*3.14)*50,1-.6*e,f.r*f.t)}
 if(s.swipe&&s.swipe.on){c.lineCap='round';s.swipe.trail.forEach(([x,y],i,a)=>{if(!i)return;c.strokeStyle='rgba(255,255,255,'+i/a.length*.8+')';c.lineWidth=i*1.2;c.beginPath();c.moveTo(...a[i-1]);c.lineTo(x,y);c.stroke()})}
 if(s.rain){c.strokeStyle='rgba(210,232,255,.75)';c.lineWidth=2;c.beginPath();for(let i=0;i<90*s.rain;i++){const x=(i*71+K.t*90)%430-20,y=(i*137+K.t*1100)%H;c.moveTo(x,y);c.lineTo(x-5,y+20)}c.stroke()}
 if(s.flash>0){c.fillStyle=`rgba(255,255,255,${s.flash*(K.reduce?.2:.6)})`;c.fillRect(0,0,390,H)}
 // thanh trên
 K.rr(c,12,12,150,42,21,'#fff6e3',K.ink);const f=K.clamp(s.shown/s.goal,0,1);c.save();c.beginPath();c.roundRect(15,15,144,36,18);c.clip();c.fillStyle=f>=1?'#8ad672':'#ffc93c';c.fillRect(15,15,144*f,36);c.restore();K.text(c,`${Math.round(s.shown)} / ${s.goal}`,87,34,20,K.ink);
 K.text(c,s.endless?'Vô tận':'Ngày '+(s.i+1),194,34,17,'#fff',{o:4});
 if(s.t<5.2){c.globalAlpha=Math.min(1,(5.2-s.t)*2);K.rr(c,24,68,342,76,18,'#fff6e3',K.ink);K.wrap(c,s.d.say,195,107,316,16.5,K.ink,1.2);c.globalAlpha=1}
 // bàn tay chỉ cách chơi ở ngày đầu
 if(s.i===0&&mode==='play'){const n=s.pegs.filter(Boolean).length,q=(K.t*.55)%1;if(!n&&s.t>.6){const e=K.clamp((q-.15)/.55,0,1);K.hand(c,K.lerp(85,px(1),e),K.lerp(H-80,ropeY()+36,e),q<.8?1:0)}else if(n>=2&&s.pegs.filter(o=>o&&o.dry>=1).length>=2&&!s.swipe){const e=K.clamp((q-.1)/.6,0,1);K.text(c,'Khô rồi! Vuốt ngang để giật',195,groundY()-24,20,'#fff',{o:5});K.hand(c,K.lerp(50,340,e),ropeY()+90,1)}}
 // khay đồ
 K.rr(c,-10,H-136,410,160,0,'#7a3b45',K.ink);s.tray.forEach((o,i)=>{const x=trayX(i),a=i===s.sel;if(dg&&dg.i===i){K.rr(c,x-48,H-126,96,114,18,'rgba(255,255,255,.12)');return}K.rr(c,x-48,H-126-(a?6:0),96,114,18,a?'#ffc93c':'#fff6e3',K.ink,a?4:3);const z=Math.min(.95,64/CLOTH[o.k].len);cloth(c,o,x,H-118-(a?6:0),z);K.text(c,CLOTH[o.k].n,x,H-34-(a?6:0),14.5,K.ink);const w=CLOTH[o.k].w;c.fillStyle=K.ink;for(let j=0;j<Math.ceil(w/1.5);j++){c.beginPath();c.arc(x-(Math.ceil(w/1.5)-1)*4.5+j*9,H-20-(a?6:0),3,0,7);c.fill()}})
 if(dg){const h=CLOTH[dg.o.k];cloth(c,dg.o,dg.x,dg.y-46,1.04,Math.sin(K.t*9)*.06)}K.vig(c,'58,20,50',.22)}
function rope(c,f){const g=groundY();for(const x of[22,368]){K.rr(c,x-6,ropeY()-22,12,g-ropeY()+26,4,'#9c6b45',K.ink);K.rr(c,x-16,ropeY()-14,32,9,4,'#9c6b45',K.ink)}c.beginPath();for(let x=22;x<=368;x+=8)x===22?c.moveTo(x,f(X0)):c.lineTo(x,f(x));c.strokeStyle=K.ink;c.lineWidth=5;c.stroke();c.strokeStyle='#f4f0e6';c.lineWidth=2;c.stroke()}
K.start({font:'"Baloo 2","Fira Sans",sans-serif',ink:'#3a2233',home,update,draw,down,move,up});
window.G={isPair,PAIR,beamX,get S(){return S},get P(){return P},get mode(){return mode},startDay,hang,collect,down,move,up,px,CLOTH,GOAL,worth,sagAt,ropeK,N,ropeY,groundY,yAt};
