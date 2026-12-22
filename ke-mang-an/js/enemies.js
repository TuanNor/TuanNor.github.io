// ===== KẺ ĐỊCH: bộ chiêu theo tài liệu Thiết kế kẻ địch =====
// bước đòn: w báo trước, k loại (P parry, N né, Q vùng, B bắt), m hệ số, r tầm, a tư thế, lo = đòn thấp nhảy qua được
const st=(w,k,m,r,a,o={})=>({w,k,m,r,a,...o});
const eshot=(e,o)=>shots.push({x:e.x+e.f*20,y:e.y-e.h*.55,vx:e.f*330,vy:0,t:0,d:2.6,m:.7,k:'P',own:e,...o});
const zone=(o)=>{zones.push({t:0,d:1,k:'Q',m:1,...o})};
const say=(e,s,c)=>txt(e.x,e.y-e.h-34,s,c||'#d8cdb4',1);
const E={
linh:{n:'Lính Tán Dương',kind:'q',hp:60,dmg:10,g:25,w:24,h:50,sp:78,look:'linh',mv:[{n:'Đâm Giáo Hô Vang',r:86,s:[st(.7,'P',1,88,'thrust')],rec:.75},{n:'Xông Khiên',r:190,min:70,s:[st(.6,'N',.8,46,'charge',{dx:360,t:.4})],rec:.8}]},
cungthu:{n:'Cung Thủ Hào Quang',kind:'q',hp:60,dmg:10,g:35,w:26,h:40,sp:70,fly:1,look:'cungthu',mv:[{n:'Bắn Ba Mũi',r:420,s:[st(.8,'P',.7,0,'aim',{fn:e=>{for(const a of[-.18,0,.18]){const b=Math.atan2(P.y-30-e.y+20,P.x-e.x)+a;eshot(e,{x:e.x,y:e.y-20,vx:Math.cos(b)*300,vy:Math.sin(b)*300,look:'arrow'})}Snd.play('arrow',e.x)}})],rec:2.5},{n:'Mũi Sáng Chói',r:420,s:[st(1,'N',.4,0,'aim',{fn:e=>{const b=Math.atan2(P.y-30-e.y+20,P.x-e.x);eshot(e,{x:e.x,y:e.y-20,vx:Math.cos(b)*420,vy:Math.sin(b)*420,k:'N',m:.4,look:'glare',lo:1});Snd.play('arrow',e.x)}})],rec:2.7}]},
bongan:{n:'Bóng Án',kind:'q',hp:90,dmg:10,g:0,w:22,h:48,sp:70,look:'bongan',mv:[{n:'Vồ',r:44,s:[st(.6,'P',1,50,'slash')],rec:1}]},
canve:{n:'Cận Vệ Bất Khả Sai',kind:'m',hp:530,dmg:20,g:204,w:38,h:66,sp:72,look:'canve',relic:'canve',shard:1,mv:[
 {n:'Đâm Khiên Thẳng',r:88,s:[st(.65,'P',.8,96,'thrust',{dx:140})],rec:.9},{n:'Quét Giáo Hai Tầng',r:110,s:[st(.75,'P',1,122,'sweep',{lo:1}),st(.6,'P',1,122,'over',{last:1})],rec:1},
 {n:'Phủ Nhận Chỉ Trích',sp:1,r:300,s:[st(1.2,'N',0,0,'guard',{fn:e=>{e.guard=4;say(e,'Ta không sai.')}})],rec:.1},{n:'Tước Quyền',sp:1,r:300,s:[st(1.3,'Q',0,0,'cast',{fn:e=>zone({x:P.x,y:e.y,r:105,d:.5,m:.6,own:e,stay:3,slow:1,c:'#7fa3d8'})})],rec:1.2,open:1.2}]},
thue:{n:'Quan Thu Thuế Hoàng Gia',kind:'m',hp:530,dmg:20,g:204,w:52,h:64,sp:62,look:'thue',relic:'thue',mv:[
 {n:'Húc Thuế',r:240,s:[st(.65,'N',.8,58,'charge',{dx:470,t:.45,lift:1})],rec:1.1},{n:'Đập Khiên Hai Nhịp',r:86,s:[st(.75,'P',1,92,'over'),st(.5,'P',1,92,'over',{last:1})],rec:1},
 {n:'Đóng Dấu Phạt',sp:1,r:320,s:[st(1.2,'Q',.6,0,'over',{fn:e=>{for(const d of[-1,0,1])zone({x:P.x+d*92,y:e.y,r:38,d:.55+Math.abs(d)*.2,m:.6,own:e,mark:1})}})],rec:1.2,open:1.4},{n:'Dựng Khố',sp:1,r:300,s:[st(1.3,'N',0,0,'guard',{fn:e=>{e.guard=3.5;e.reflect=3.5;say(e,'Kho đã đóng.')}})],rec:.2}]},
sugia:{n:'Sứ Giả Khinh Miệt',kind:'m',hp:450,dmg:20,g:204,w:26,h:58,sp:120,look:'sugia',relic:'sugia',shard:1,wpn:'phi',mv:[
 {n:'Ném Ba Phi Đao',r:340,min:90,s:[st(.5,'P',.6,0,'throw',{fn:e=>{for(const a of[-60,0,60])eshot(e,{vx:e.f*380,vy:a,look:'knife',m:.6});Snd.play('arrow',e.x)}})],rec:.9},{n:'Lướt Chém',r:170,s:[st(.6,'P',1,62,'slash',{dx:330}),st(.4,'P',1,62,'slash2',{dx:120,last:1,after:e=>{e.hop=-260}})],rec:1},
 {n:'Thư Khinh Miệt',sp:1,r:360,s:[st(1,'P',.7,0,'throw',{fn:e=>eshot(e,{vx:e.f*460,look:'letter',m:.7,stun:.8})})],rec:1.1,open:1},{n:'Mưa Đao',sp:1,r:360,s:[st(1.1,'Q',0,0,'cast',{fn:e=>{e.hop=-300;for(let i=0;i<5;i++)zone({x:P.x+(i-2)*66,y:floorAt(P.x,P.y-4),r:24,d:.5+i*.14,m:.7,own:e,fall:'knife'})}})],rec:1.2,open:1.2}]},
canu:{n:'Ca Nữ Kiêu Hãnh',kind:'m',hp:450,dmg:20,g:204,w:28,h:58,sp:105,look:'canu',relic:'canu',mv:[
 {n:'Quất Roi Ba Nhịp',r:130,s:[st(.5,'P',.6,140,'whip'),st(.45,'P',.6,140,'whip2'),st(.7,'P',.8,150,'over',{last:1})],rec:.9},{n:'Lướt Vòng',r:220,s:[st(.6,'P',1,90,'spin',{dx:520,cross:1})],rec:.9},
 {n:'Quấn Cổ Chân',sp:1,r:300,s:[st(1,'B',.4,0,'whip',{fn:e=>zone({x:P.x,y:e.y,r:34,d:.45,k:'B',m:.4,own:e,root:2})})],rec:.6},{n:'Khúc Hát Kiêu Hãnh',sp:1,r:320,s:[st(1.1,'Q',0,0,'cast',{fn:e=>{e.haste=5;zone({x:e.x,y:e.y,r:150,d:.6,m:.7,own:e});Snd.tone(660,.9,.1,'sine',880)}})],rec:1.1,open:1.4}]},
hoasu:{n:'Họa Sư Hoàn Mỹ',kind:'m',hp:585,dmg:20,g:306,w:26,h:58,sp:115,look:'hoasu',relic:'hoasu',shard:1,mv:[
 {n:'Lướt Chém Chéo',r:190,s:[st(.6,'P',.8,64,'slash',{dx:340}),st(.45,'P',.8,64,'slash2',{dx:220,last:1})],rec:.9},{n:'Chuỗi Năm Nhát',r:80,s:[st(.7,'P',.5,74,'slash',{dx:60}),st(.32,'P',.5,74,'slash2',{dx:60}),st(.32,'P',.5,74,'slash',{dx:60}),st(.32,'P',.5,74,'slash2',{dx:60}),st(.6,'P',1,80,'over',{dx:80,last:1})],rec:1.2,open:.8},
 {n:'Khung Tranh',sp:1,r:300,s:[st(1.2,'N',0,0,'cast',{fn:e=>{e.inv=3;e.frame=3;say(e,'Chưa trọn. Vẽ lại.')}})],rec:.2},{n:'Bản Sao Hoàn Mỹ',sp:1,r:320,s:[st(1.2,'P',0,0,'cast',{fn:e=>clone(e,2,.8)})],rec:1,open:1}]},
tuong:{n:'Thợ Khắc Tượng',kind:'m',hp:585,dmg:20,g:306,w:32,h:60,sp:90,look:'tuong',relic:'tuong',mv:[
 {n:'Đâm Hai Nhát',r:74,s:[st(.6,'P',.8,80,'thrust'),st(.35,'P',.8,80,'thrust',{last:1})],rec:.8},{n:'Lướt Đục',r:210,s:[st(.7,'P',1,62,'slash',{dx:420,bleed:1})],rec:.9},
 {n:'Tượng Giả',sp:1,r:400,s:[st(1.2,'N',0,0,'cast',{fn:e=>{const xs=[600,700,800,900,1000].sort(()=>Math.random()-.5);e.x=xs[0];e.statue=6;e.st='statue';e.tm=6;for(let i=1;i<5;i++){const f=spawn('tuong',xs[i]);Object.assign(f,{fake:1,statue:6,st:'statue',tm:6,kind:'q',mt:0,hp:9,aggro:1});f.fakeHit=()=>{f.gone=1;burst(f.x,f.y-30,'#cfc6b2',18,200);Snd.play('break');zone({x:f.x,y:f.y,r:50,d:.5,m:.6,own:e})};en.push(f)}}})],rec:.1},{n:'Tạc Lại',sp:1,r:260,s:[st(1.2,'Q',1.5,0,'over',{fn:e=>{e.x=cl(P.x,R.boss.l,R.boss.r);zone({x:P.x,y:e.y,r:62,d:.45,m:1.5,own:e,bleed:1,slam:1})}})],rec:1.2,open:1.5}]},
tiep:{n:'Quan Tiếp Tân Đói',kind:'m',hp:475,dmg:20,g:204,w:34,h:62,sp:80,look:'tiep',relic:'tiep',seal:1,mv:[
 {n:'Quay Xích Ba Nhịp',r:112,s:[st(.7,'P',.6,118,'spin'),st(.5,'P',.6,118,'spin'),st(.5,'P',.8,118,'spin',{last:1})],rec:.9},{n:'Nện Chén',r:80,s:[st(.8,'P',1,86,'over',{stun:.6})],rec:.9},
 {n:'Chúc Rượu',sp:1,r:150,s:[st(1.3,'N',1.2,96,'over',{lift:1})],rec:1.2,open:1.3},{n:'Xiềng Bữa Tiệc',sp:1,r:300,s:[st(1.3,'N',0,0,'guard',{fn:e=>{e.slow=4;say(e,'Mời ngài… chờ một chút.')}})],rec:.3,open:2.4}]},
hoaquai:{n:'Cái Bụng Không Khách',kind:'m',hp:715,dmg:20,g:204,w:56,h:78,sp:84,look:'hoaquai',mt:360,two:1,big:1,mv:[
 {n:'Quay Xích Ba Nhịp',r:122,s:[st(.65,'P',.6,130,'spin'),st(.45,'P',.6,130,'spin'),st(.45,'P',.8,130,'spin',{last:1})],rec:.8},{n:'Nện Chén',r:90,s:[st(.75,'P',1,98,'over',{stun:.6})],rec:.8},{n:'Chúc Rượu',sp:1,r:150,s:[st(1.2,'N',1.2,104,'over',{lift:1})],rec:1.1,open:1.2},
 {n:'Mời Khách',sp:1,p2:1,r:420,s:[st(1.3,'B',0,0,'cast',{fn:e=>{e.suck=1.6;e.st='act';e.tm=1.6}})],rec:1,open:1.2}]},
aurelian:{n:'Aurelian, Hoàng Đế Ngai Vàng',kind:'b',hp:2200,dmg:22,g:1530,w:48,h:98,sp:58,look:'aurelian',mt:600,two:1,big:1,mv:[
 {n:'Ba Nhát Vương Trượng',r:118,s:[st(.6,'P',.7,126,'slash',{dx:70}),st(.5,'P',.7,126,'slash2',{dx:70}),st(.8,'P',1.2,134,'over',{dx:60,last:1,after:e=>{if(e.phase===2&&Math.random()<.6)e.nextMv='Phán Quyết Thẳng'}})],rec:.9},
 {n:'Bước Chân Uy Nghi',r:260,s:[st(.9,'Q',0,0,'over',{walk:1,fn:e=>{zone({x:e.x+e.f*56,y:e.y,r:92,d:.12,m:1.3,own:e,slam:1})}})],rec:.9},
 {n:'Phán Quyết Thẳng',r:900,min:90,s:[st(.8,'N',1.2,0,'point',{beam:1,fn:beamA})],rec:.6,open:.6},
 {n:'Quỳ Xuống',sp:1,r:260,s:[st(1.2,'Q',0,0,'cast',{fn:e=>{say(e,'Quỳ xuống.');zone({x:e.x,y:e.y,r:190,d:.55,m:.5,own:e,slowP:4,ring:1})}})],rec:.2,open:3},
 {n:'Hào Quang Hư Vinh',sp:1,r:900,s:[st(1,'P',0,0,'cast',{fn:e=>clone(e,en.some(q=>q.id==='dang'&&alive(q))?3:2,.7,'aurelian')})],rec:.6,open:3},
 {n:'Ngai Vàng Tuyệt Đối',sp:1,p2:1,r:900,s:[st(1,'N',0,0,'cast',{fn:e=>{e.x=R.throne;e.throne=5;e.st='throne';e.tm=5;e.bt=1.1;say(e,'Ngai này không có chỗ cho ngươi.')}})],rec:.4,open:3},
 {n:'Thanh Trừng Khiếm Khuyết',sp:1,p2:1,r:900,s:[st(.7,'Q',0,0,'over',{fn:e=>{const s=rnd(0,5)|0,w=(R.boss.r-R.boss.l)/5;for(let i=0;i<5;i++)zone({x:R.boss.l+w*(i+.5),y:e.y,r:w/2-2,d:1.5,m:2,own:e,tile:1,gold:i===s,slam:i!==s})}})],rec:1.6,open:3}]},
dang:{n:'Họa Sư (Dâng Đức)',kind:'q',hp:175,dmg:0,g:92,w:26,h:40,sp:0,look:'dang',mv:[]}};
function beamA(e){const y=e.y-46,x2=e.f>0?R.boss.r+40:R.boss.l-40;let hit=(P.x-e.x)*e.f>0&&P.y>e.y-52,cx=null;for(const c of R.col||[])if((c-e.x)*e.f>0&&(P.x-c)*e.f>0){hit=0;if(cx==null||Math.abs(c-e.x)<Math.abs(cx-e.x))cx=c}
 fx.push({k:'beamh',x:e.x+e.f*30,y,x2:cx==null?x2:cx,t:0,d:.36,c:'#ff6a55'});Snd.play('beam',e.x);shake=5;em('ember',e.x+e.f*34,y,10,{c:['#ff9a6a','#ffd0a0'],v:200,dr:3,d:.5});if(hit)hurtP(e.dmg*1.2,{src:e,k:'N',big:1})}
function clone(e,n,m,look){for(let i=0;i<n;i++){const c=spawn(e.id,cl(e.x+(i%2?1:-1)*(90+40*i),R.boss.l+20,R.boss.r-20));Object.assign(c,{copy:1,kind:'q',hp:1,mx:1,mt:0,g:0,aggro:1,phaseAt:0,seal:0,life:7,dmg:e.dmg*m,mvs:[e.mvs[0]],cd:.4*(i+1),sp:120});en.push(c)}}
const HPK=1.5; // chỉnh sau khi bot đo: máu gốc trong GDD cho trận ngắn bằng nửa mục tiêu 60 và 150 giây
function spawn(id,x,y,sh){const d={...E[id]},yy=y==null?flY():y;if(d.kind!=='q')d.hp=Math.round(d.hp*(id==='aurelian'?2.2:HPK)/5)*5;const e={id,...d,x,y:yy,y0:yy,x0:x,mx:d.hp,f:x>P.x?-1:1,mvs:d.mv,mv:null,st:'idle',tm:rnd(.2,.8),cd:0,combo:0,mt:d.mt||(d.kind==='m'?240:0),brk:0,im:0,ccI:0,phase:1,inv:0,open:0,guard:0,throne:0,slow:0,root:0,ghim:0,mark:0,bleed:0,walk:0,at:0,flash:0,rec:0};
 e.th=e.mt;e.thT=T;if(d.two)e.phaseAt=Math.round(e.hp/2/5)*5;if(sh){e.g=sh.g;e.shade=sh;e.dmg=10*(1+.1*sh.an)}if(e.fly)e.y=y||flY()-170;if(e.fly)e.y0=e.y;return e}
function startFight(e){lock=true;e.aggro=1;e.t0=T;stat={hit:0};UI.boss(e);Snd.play('bellOff')}
function toPhase2(e){e.phase=2;e.inv=3;e.st='phase';e.tm=3;e.mv=null;e.guard=0;zones=zones.filter(z=>z.own!==e);e.mt=Math.round(e.mt*1.2);e.th=e.mt;e.brk=0;e.inf=null;e.heP=0;e.combo=0;for(const q of en)if(q.copy)q.gone=1;Snd.play('break');Snd.play('ult');shake=12;hitstop=.2;cam.k=.1;slam(e.x,e.y,'#ffe3a0',150);em('leaf',e.x,e.y-60,46,{c:['#e9c768','#fff0b8'],v:300,g:130,up:120,d:2.2,r:3.4});em('glass',e.x,e.y-70,24,{v:340,g:620,up:140,d:1.2,r:6,b:1});fx.push({k:'ring',x:e.x,y:e.y-50,r:260,c:'#e6cf7a',t:0,d:.9});UI.flash('#f0dfa0');
 if(e.id==='aurelian'){say(e,'Vương miện… không được nứt.');buildRoomArt();if(!S.f.sugia)after(3.1,()=>{const g=spawn('sugia',R.boss.l+60);Object.assign(g,{hogia:1,hp:340,mx:340,mt:120,th:120,g:102,aggro:1,kind:'m'});en.push(g);UI.tip('Sứ Giả Khinh Miệt đến Hộ Giá: người bạn bỏ qua đã quay về.');Snd.play('bell')})}}
function sealed(e){e.inv=99;e.st='seal';e.tm=99;e.mv=null;lock=false;zones=[];UI.boss(null);UI.talk(TALK.tiep40,()=>UI.choice('Quan Tiếp Tân Đói đã tự phong ấn.',[['Tha','Gọi tên ông, mong ông ngủ yên. Phần thưởng đến muộn.',()=>{S.tha++;S.f.tiepTha=1;e.gone=1;drop(e);UI.talk(TALK.tiepTha)}],['Hủy','Phá phong ấn, lấy thứ ông giữ ngay. Án tổng +2.',()=>{S.huy++;S.sins++;S.f.tiep=1;S.relic.tiep=1;e.gone=1;burst(e.x,e.y-30,'#a32a35',40,300);drop(e);UI.talk(TALK.tiepHuy)}]]))}
function drop(e){gold(e.x,e.y,e.g*rank(e));S.seal++;S.shards=1;UI.toast('Ấn Sám Hối +1');save()}
function rank(e){if(!e.t0)return 1;const t=T-e.t0,std=e.kind==='b'?150:e.id==='hoaquai'?90:60,h=stat.hit||0;const r=t<=std&&h<=3?'S':t<=1.5*std&&h<=8?'A':'B';UI.rank(r,t,h,e.n);return{S:1.2,A:1,B:.85}[r]}
function die(e){if(e.copy||e.fake){e.gone=1;em('glass',e.x,e.y-e.h/2,16,{v:240,g:560,up:80,d:.9,r:5,b:1});em('mote',e.x,e.y-e.h/2,12,{c:'#ffe3a0',v:160,dr:3,d:.7});addNo(4);Snd.play('i_bang',e.x,1.3);return}
 e.gone=1;e.dieT=0;Snd.play(e.kind==='q'?'kill':'killBig',e.x);shatter(e);if(e.kind!=='q'){cam.k=.09;shake=10;rumble(400,1);fx.push({k:'ring',x:e.x,y:e.y-e.h*.5,r:200,c:'#ffe3a0',t:0,d:.8});crack(e.x,e.y,90,'#ffd98a')}zones=zones.filter(z=>z.own!==e);
 if(has('tiep')&&e.kind==='q')addE(4);addE(tier('moc')&&W().id==='moc'?10:0);
 if(e.shade){S.gold+=e.shade.g;S.shades=S.shades.filter(s=>s!==e.shade);S.an=Math.max(0,S.an-1);UI.toast('Lấy lại '+e.shade.g+' vàng, Án Khu còn '+S.an);save();return}
 if(e.id==='dang'){S.f.hoasu=1;S.relic.hoasu=1;S.seal++;gold(e.x,e.y,e.g);UI.toast('Buff Dâng Đức đã tắt. Mảnh thần khí '+shards()+'/3');save();return}
 if(e.kind==='q'){gold(e.x,e.y,e.g);if(!en.some(q=>q.kind==='q'&&!q.gone&&q.id!=='bongan'))S.f['dead_'+rid]=1;return}
 slowmo=.9;
 if(e.id==='aurelian'){lock=false;UI.boss(null);for(const q of en)q.gone=1;gold(e.x,e.y,e.g*rank(e));S.seal++;S.f.aurelian=1;after(1.6,()=>UI.choice('Aurelian quỳ một gối. Vương miện nứt rơi xuống trước chân bạn.',[['Tha','Phước Quỳ Gối Hộ Thể: đổi tốc độ lấy giáp.',()=>{S.tha++;S.f.auTha=1;auEnd(TALK.auS)}],['Giết','Chiếm Đoạt Ngai Vàng Mượn: mạnh hơn, nhưng Án tổng +2.',()=>{S.huy++;S.sins++;S.f.auGiet=1;auEnd(TALK.auK)}]]));return}
 lock=en.some(q=>q!==e&&q.kind==='b'&&!q.gone);if(!lock)UI.boss(null);
 if(e.id==='hoaquai'){S.f.tiep=1;S.f.chenme=1;drop(e);UI.talk(TALK.quaiEnd);return}
 S.f[e.id]=1;if(e.relic)S.relic[e.relic]=1;if(e.wpn){S.own[e.wpn]=1;S.lv[e.wpn]=S.lv[e.wpn]||1;UI.toast('Nhận vũ khí '+WEAPONS[e.wpn].n)}drop(e);if(e.shard)UI.toast('Mảnh thần khí Vương Miện Gãy '+shards()+'/3');if(e.relic)UI.toast('Di Vật: '+RELICS[e.relic][0]);
 solids=solids.filter(s=>!s.gate);if(['canve','thue'].includes(e.id))Snd.play('open');buildRoomArt()}
function auEnd(t){S.own.truong=1;S.lv.truong=S.lv.truong||1;S.relic.vuong=1;save();UI.talk(t,()=>UI.end())}
// ---- trí tuệ và nhịp đòn ----
function stepHit(e,s){const dx=(P.x-e.x)*e.f,r=s.r;if(P.y<e.y-(s.lo?34:e.h+34)||P.y>e.y+40)return 0;if(s.cross?Math.abs(dx)>r:(dx<-e.w/2-8||dx>r))return 0;
 const res=hurtP(e.dmg*s.m*(e.haste>0?1.1:1),{src:e,k:s.k,last:s.last,lift:s.lift,stun:s.stun,bleed:s.bleed,big:e.big});return res}
function doAct(e){const s=e.mv.s[e.si];e.hitDone=0;if(s.fn)s.fn(e,s);else if(!s.dx){if(stepHit(e,s))e.hitDone=1;Snd.play(e.big||e.id==='thue'?'heavy':['canu','tiep','hoaquai'].includes(e.id)?(e.id==='canu'?'swWhip':'swChain'):s.a==='thrust'?'swSpear':'swing',e.x)}else{Snd.play('dash',e.x);em('dust',e.x,e.y-3,5,{c:'#a89c8a',a:e.f>0?Math.PI:0,s:.5,v:140,dr:3,d:.7,r:10})}if(s.a==='over'&&s.r&&!e.fly){slam(e.x+e.f*s.r*.7,e.y,'#ffd98a',e.big?70:40);Snd.play('slam',e.x,e.big?1:.6)}if(s.after)s.after(e);if(!s.fn&&s.r)fx.push({k:'arc',x:e.x,y:e.y-e.h*.55,f:e.f,r:s.r,c:s.k==='P'?'#ffdf9a':'#ff6a58',t:0,d:s.dx?.3:.24,a:0,m:s.a==='whip2'?'slash2':s.a==='whip'?'slash':s.a})}
const spdK=e=>(e.phase===2?.88:1)*(e.haste>0?.8:1);
function upE(e,dt0){if(e.gone)return;if(e.life&&(e.life-=dt0)<=0){e.gone=1;return}
 const sl=(e.slow>0||e.inf==='bang')?(e.kind==='q'?.7:.85):1,dt=dt0*sl;
 for(const k of['slow','root','ghim','mark','bleed','open','guard','reflect','keep','im','ccI','flash','fl','haste','frame','infT','luoiT','fall','ghost'])if(e[k]>0)e[k]=Math.max(0,e[k]-dt0);
 if(e.inv>0&&e.st!=='seal')e.inv-=dt0;if(e.inf&&e.infT<=0)e.inf=null;if(e.luoiT<=0)e.luoi=0;if(e.dh&&T-e.dhT>8)e.dh=0;
 if(e.bleed>0){e.bt2=(e.bt2||0)+dt0;if(e.bt2>=1){e.bt2=0;hurtE(e,wBase(e.bw||W())*.15*(e.inf==='huyet'?1.25:1),{dot:1,color:'#c4505c'});if(W().id==='roi'||has('hoakho'))addNo(.7);if(!alive(e))return}}
 if(e.hpS==null)e.hpS=e.hp;e.hpS=e.ghost>.15?e.hpS:lerp(e.hpS,e.hp,.12);
 if(e.kb){moveE(e,e.kb*dt0);e.kb*=Math.pow(.002,dt0);if(Math.abs(e.kb)<6)e.kb=0}
 if(e.lift||e.fall>0&&e.y<flY()){e.vy=(e.vy||0)+1700*dt0;e.y+=e.vy*dt0;const g=floorAt(e.x,e.y-6);if(e.y>=g&&e.vy>0){e.y=g;e.lift=0;e.vy=0;burst(e.x,g,'#b8ab90',5,70)}else{e.fallS=1}if(e.lift)return}
 else if(e.fly&&!(e.fall>0)){const lo=e.st==='rec'?Math.max(e.y0,floorAt(e.x,Math.min(P.y,flY())-4)-66):e.y0;if(e.y<lo)e.y=Math.min(lo,e.y+270*dt0);else if(e.y>lo)e.y=Math.max(lo,e.y-160*dt0)} // bắn xong thì hạ xuống gần đất, mở nhịp phản công cho vũ khí cận chiến
 if(e.brk>0){e.brk-=dt0;if(e.brk<=0){e.im=e.kind==='b'?15:10;e.th=e.mt;e.st='idle';e.tm=.5}return}
 if(e.mt&&T-e.thT>4&&e.im<=0)e.th=Math.min(e.mt,e.th+e.mt*.1*dt0);
 e.tm-=dt;e.at+=dt;const dx=P.x-e.x,ad=Math.abs(dx),dy=Math.abs(P.y-e.y);
 if(e.st==='stun'||e.st==='sleep'){if(e.tm<=0){e.st='idle';e.tm=.2}return}
 if(e.st==='seal')return;if(e.st==='statue'){if(e.tm<=0){if(e.fake)e.gone=1;else{e.st='idle';e.tm=.2;e.statue=0}}return}
 if(e.st==='phase'){if(e.tm<=0){e.st='idle';e.tm=.2;if(e.id==='aurelian')e.nextMv='Ngai Vàng Tuyệt Đối'}return}
 if(e.st==='throne'){e.bt-=dt;e.f=dx>0?1:-1;e.beamW=e.bt<.7?1-e.bt/.7:0;if(e.bt<=0){e.bt=2;e.beamW=0;beamA(e)}if(e.tm<=0||e.throne<=0){e.st='rec';e.tm=.4;e.throne=0;e.beamW=0;e.open=3+(shards()*.5)}else e.throne=e.tm;return}
 if(P.dead)return;
 if(!e.aggro){if(e.kind==='q'){if(ad<340&&dy<(e.fly?260:80))e.aggro=1;else{e.walk+=dt*20;moveE(e,Math.sin(T*.5+e.x0)*18*dt);e.f=Math.sin(T*.5+e.x0)>0?1:-1;return}}
  else if(e.id==='sugia'){if(ad<300&&dy<120){e.aggro=1;UI.boss(e);UI.toast('Sứ Giả Khinh Miệt đã thấy bạn')}else{moveE(e,Math.sin(T*.35)*70*dt);e.walk+=dt*60;e.f=Math.cos(T*.35)>0?1:-1;return}}
  else{if(R.boss&&P.x>R.boss.l+30&&P.x<R.boss.r-10&&dy<120&&!lockCtl){const go=()=>startFight(e);if(e.id==='aurelian'&&!S.f.auTalk){lockCtl=1;S.f.auTalk=1;UI.talk([...(S.tha>S.huy?TALK.auTha:S.tha<S.huy?TALK.auGiet:TALK.auCan),...TALK.auGoc],()=>{lockCtl=0;go()})}else if(e.id==='hoaquai'&&!e.said){e.said=1;lockCtl=1;UI.talk(TALK.quai,()=>{lockCtl=0;go()})}else go()}return}}
 if(e.id==='sugia'&&!e.hogia&&(ad>680||dy>260)){e.aggro=0;e.hp=e.mx;UI.boss(null);return}
 if(e.id==='dang')return;
 if(e.suck>0){e.suck-=dt0;if(ad<380&&P.dash<=0)moveX(P,-Math.sign(dx)*210*dt0);burst(e.x+rnd(-1,1)*200,e.y-rnd(10,70),'#a32a35',1,10,0);
  const c=(e.chairs||(e.chairs=[260,340,420,560,900,980])).findIndex(x=>Math.abs(x-e.x)<60&&ad>90);if(c>=0&&e.suck<.6){e.chairs.splice(c,1);e.suck=0;e.st='rec';e.tm=3;e.open=3;say(e,'(nghẹn)');Snd.play('break')}
  else if(ad<52){e.suck=0;hurtP(e.dmg*1.5,{src:e,k:'B',big:1});e.st='rec';e.tm=1}else if(e.suck<=0){e.st='rec';e.tm=1.2;e.open=1.2}return}
 if(e.hop){moveE(e,e.f*e.hop*dt*1.4);e.hop*=Math.pow(.02,dt);if(Math.abs(e.hop)<20)e.hop=0}
 if(e.st==='idle'){e.f=dx>0?1:-1;e.cd-=dt;
  if(e.fly){const tx=P.x-e.f*190,ty=e.y0+Math.sin(T*1.7+e.x0)*14;e.x+=cl(tx-e.x,-1,1)*e.sp*dt;e.x=cl(e.x,30,R.w-30);if(Math.abs(e.y-ty)<30)e.y=lerp(e.y,ty,.05);e.walk+=dt*50}
  else if(e.root<=0){const want=e.kind==='q'&&!e.copy?72:60;let v=0;if(ad>want)v=e.f*e.sp;else if(e.look==='sugia'&&ad<90)v=-e.f*e.sp*.8;if(v){moveE(e,v*dt);e.walk+=Math.abs(v)*dt}
   if(dy>70&&!e.big&&e.kind!=='q'&&e.tm<-2.5&&!(R.boss&&R.boss.id===e.id&&lock)){e.y=floorAt(P.x,P.y-4);e.x=cl(P.x-e.f*120,20,R.w-20);e.tm=.6;burst(e.x,e.y-30,'#e8e2d4',16,150);return}}
  if(e.tm<=0&&e.cd<=0&&(dy<110||e.fly)&&!lockCtl){const busy=en.filter(q=>q!==e&&!q.gone&&(q.st==='wind'||q.st==='act')).length;if(e.kind==='q'&&!e.copy&&busy>=2)return;
   let l=e.mvs.filter(m=>ad<=m.r+20&&ad>=(m.min||0)&&(!m.p2||e.phase===2));if(e.nextMv){const q=e.mvs.find(m=>m.n===e.nextMv);e.nextMv=null;if(q)l=[q]}else{const sp=l.filter(m=>m.sp&&m.n!==e.lastSp),co=l.filter(m=>!m.sp);if(e.combo>=2&&sp.length&&(co.length===0||Math.random()<.75))l=sp;else l=co}
   if(l.length){const m=pick(l);if(m.sp){e.combo=0;e.lastSp=m.n}else e.combo++;e.mv=m;e.si=0;wind(e)}}return}
 if(e.st==='wind'){const s=e.mv.s[e.si];if(s.walk)moveE(e,e.f*90*dt),e.walk+=90*dt;if(e.at<.12&&e.si===0)e.f=dx>0?1:-1;if(e.tm<=0){e.st='act';e.tm=s.t||(s.dx?.2:.14);e.at=0;doAct(e)}return}
 if(e.st==='act'){const s=e.mv&&e.mv.s[e.si];if(!s){e.st='idle';return}if(s.dx){moveE(e,e.f*s.dx*dt);e.walk+=s.dx*dt;if(!e.hitDone&&stepHit(e,s))e.hitDone=1}
  if(e.st==='act'&&e.tm<=0){if(e.si<e.mv.s.length-1){e.si++;if(!e.mv.s[e.si].keep)e.f=dx>0?1:-1;wind(e)}else{e.st='rec';e.tm=e.mv.rec*spdK(e)*(e.kind==='q'?1:.72);if(e.mv.open){e.open=e.mv.open+(e.kind==='b'&&e.mv.open>=3?shards()*.5:0);e.tm=Math.max(e.tm,e.mv.open)}e.mv=null}}return}
 if(e.st==='rec'&&e.tm<=0){e.st='idle';e.tm=rnd(.08,.32)*(e.phase===2?.6:1)}}
function wind(e){const s=e.mv.s[e.si];e.st='wind';e.wt=s.w*spdK(e);e.tm=e.wt;e.at=0;e.pose=s.a;e.tk=s.k;if(e.kind!=='q'||e.si===0)Snd.play('warn'+s.k,e.x)}
function moveE(e,d){const o={x:e.x,y:e.y,h:e.h};const lk=lock;lock=lock&&e.kind!=='q'||lock&&R.boss;moveX(o,d,e.w/2);lock=lk;if(!e.fly&&!e.big){const g=floorAt(o.x,e.y-2);if(g>e.y+8)return}e.x=o.x}
// ---- đạn, vùng, bẫy ----
function upWorld(dt){
 for(const s of shots){s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.grav)s.vy+=s.grav*dt;if(s.t>s.d||s.x<0||s.x>R.w||s.y>flY()+4){s.dead=1;continue}
  for(const q of solids)if(s.x>q.x&&s.x<q.x+q.w&&s.y>q.y&&s.y<q.y+q.h)s.dead=1;
  if(s.pl){for(const e of en)if(alive(e)&&!s.hit.includes(e)&&Math.abs(s.x-e.x)<e.w/2+10&&s.y>e.y-e.h-8&&s.y<e.y+6){s.hit.push(e);if(e.reflect>0&&(s.x-e.x)*e.f>0){s.pl=0;s.vx*=-1;s.k='P';s.own=e;s.m=.6;s.t=0;txt(e.x,e.y-e.h-10,'PHẢN','#b9ae97');Snd.play('guard',e.x);break}deal(e,s.m,{skill:s.skill,w:s.w,pierce:s.big||s.w.id==='giao'});if(s.on&&alive(e))s.on(e);if(!s.pierce){s.dead=1;break}}}
  else if(!P.dead&&Math.abs(s.x-P.x)<16&&s.y>P.y-50&&s.y<P.y){const r=hurtP((s.own?s.own.dmg:10)*s.m*(s.trapP?0:1)+(s.trapP?mxHP()*s.trapP:0),{src:s.own,k:s.k,shot:1,stun:s.stun,trap:s.trapP&&P.par<=0});if(r===2&&!s.trapP){s.pl=1;s.vx*=-1.3;s.vy=0;s.hit=[];s.w=W();s.m=1;s.t=0}else if(r||s.trapP&&P.par>0){if(s.trapP&&P.par>0){Snd.play('parry');P.par=0}s.dead=1}}
  if(s.trapP)for(const e of en)if(e.kind==='q'&&alive(e)&&Math.abs(s.x-e.x)<14&&s.y>e.y-e.h&&s.y<e.y){hurtE(e,e.mx*.15,{color:'#cfc6b2'});s.dead=1}}
 shots=shots.filter(s=>!s.dead);
 for(const z of zones){z.t+=dt;const inZ=Math.abs(P.x-z.x)<z.r&&P.y>z.y-(z.tile||z.slam?22:70)&&P.y<z.y+20;
  if(z.own&&(z.own.gone&&!z.done)){z.dead=1;continue}
  if(!z.done&&z.t>=z.d){z.done=1;if(z.gold){z.dead=1;continue}if(z.slam){shake=Math.max(shake,7);Snd.play('slam',z.x);slam(z.x,z.y,z.tile?'#ff9a70':'#e6cf7a',Math.min(120,z.r))}else if(!z.fall&&!z.gold){em('mote',z.x,z.y-10,14,{c:z.k==='B'?'#9fe8ac':'#a9ccff',v:60,up:160,dr:1.5,d:.7,w:z.r*.8});Snd.play('i_thanh',z.x,.8)}if(z.fall)Snd.play('arrow');
   if(inZ)hurtP(z.own.dmg*z.m,{src:z.own,k:z.k,root:z.root,mark:z.mark,bleed:z.bleed,slow:z.slowP,big:z.tile});if(!z.stay)z.end=z.t+.22;else z.end=z.t+z.stay}
  else if(z.done){if(z.slow&&inZ)P.slow=.2;if(z.t>z.end)z.dead=1}}
 zones=zones.filter(z=>!z.dead);
 for(const m of mtraps){m.t+=dt;if(m.t>m.arm)for(const e of en)if(alive(e)&&Math.abs(e.x-m.x)<e.w/2+12&&Math.abs(e.y-m.y)<24&&!(e.tpI>T)){e.tpI=T+(e.kind==='q'?.5:3);const t=tier('bay');deal(e,2.2*(1+(t?(.08+.02*t)*P.duvi:0)),{w:WEAPONS.bay,the:40,no:8});if(t)P.duvi=Math.min(t>=4?5:3,P.duvi+1);stun(e,1);addE(6);m.dead=1;Snd.play('trap',m.x);slam(m.x,m.y,'#c0cf78',46);break}}
 mtraps=mtraps.filter(m=>!m.dead&&m.t<25);
 for(const c of coins){c.t+=dt;c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;const g=floorAt(c.x,c.y-6)-3;if(c.y>g){c.y=g;c.vy*=-.35;c.vx*=.6}if(c.t>.45){const d=Math.hypot(P.x-c.x,P.y-24-c.y);if(d<110||c.t>2.5){c.x=lerp(c.x,P.x,.22);c.y=lerp(c.y,P.y-24,.22);if(d<20){c.dead=1;S.gold+=c.v;Snd.play('gold')}}}}
 coins=coins.filter(c=>!c.dead);for(const t of traps)upTrap(t,dt)}
function upTrap(t,dt){if(t.off)return;const on=Math.abs(P.y-t.y)<60;t.t+=dt;const eIn=(a,b)=>en.filter(e=>e.kind==='q'&&alive(e)&&!e.fly&&e.x>a&&e.x<b&&Math.abs(e.y-t.y)<20);
 if(t.k==='ten'){if(t.t>2.5){t.t=0;shots.push({x:t.x,y:t.y,vx:t.dir*380,vy:0,t:0,d:t.len/380+.35,m:0,k:'P',look:'arrow',trapP:.08});Snd.play('arrow')}}
 if(t.k==='gai'){if(!P.air&&on&&P.x>t.x&&P.x<t.x+t.w&&P.inv<=0)hazard(.15);for(const e of eIn(t.x,t.x+t.w))if(e.kb||e.lift||e.fall>0||e.st==='stun'){e.hp=0;die(e)}}
 if(t.k==='sap'){const s=!P.air&&Math.abs(P.y-t.y)<4&&P.x>t.x-6&&P.x<t.x+t.w+6;if(s&&!t.fall){t.s=(t.s||0)+dt;if(t.s>.8){t.fall=1;t.s=0;P.air=1;Snd.play('break');burst(t.x+t.w/2,t.y,'#a89a80',24,160);buildRoomArt()}}else if(!t.fall)t.s=Math.max(0,(t.s||0)-dt)}
 if(t.k==='lac'){const s=on&&!P.air&&Math.abs(P.x-t.x)<16||eIn(t.x-16,t.x+16).length;if(!t.sw&&s&&t.t>2){t.sw=.001;t.t=0;Snd.play('warnN')}if(t.sw){t.sw+=dt;if(t.sw>.5&&!t.hit){t.hit=1;Snd.play('trap',t.x);em('streak',t.x,t.y-30,12,{c:'#fff0cf',v:260,d:.3});if(Math.abs(P.x-t.x)<54&&on)hurtP(mxHP()*.12,{trap:1,lift:1});for(const e of eIn(t.x-54,t.x+54)){hurtE(e,e.mx*.35);e.lift=1;e.vy=-380}}if(t.sw>1.3){t.sw=0;t.hit=0;t.t=0}}}
 if(t.k==='day'){if(!t.cut&&Math.abs(P.x-t.x)<10&&!P.air&&on&&P.dash<=0){t.cut=1;P.root=1;Snd.play('bell');UI.tip('Dây Chuông Báo! Quái kéo tới. Lần sau hãy chém dây trước.');if(!S.f.canu){for(const e of en)e.aggro=e.kind==='q'?1:e.aggro}for(let i=0;i<2;i++)en.push(Object.assign(spawn('linh',cl(t.x-200-i*50,40,R.w-40)),{aggro:1}))}else if(!t.cut&&P.atk>0&&Math.abs(P.x+P.f*30-t.x)<40&&on){t.cut=1;Snd.play('swing')}}
 if(t.k==='nhin'){t.a=Math.sin(T*.7)*.75;const oy=t.oy||0,bx=t.x+Math.tan(t.a)*(P.y-26-oy),hid=(R.col||[]).some(c=>Math.abs(P.x-c)<22);const see=Math.abs(P.x-bx)<34&&!hid&&P.y>oy+60&&Math.abs(P.x-t.x)<t.range;t.bx=bx;if(see){t.s=(t.s||0)+dt;if(t.s>1){t.s=0;if(P.refl>0){t.off=1;Snd.play('break');UI.toast('Tượng vỡ!')}else hurtP(mxHP()*.1,{trap:1,stun:1})}}else t.s=Math.max(0,(t.s||0)-dt*2);
  for(const e of en)if(e.kind==='q'&&alive(e)&&!e.fly&&Math.abs(e.x-bx)<26&&e.st==='idle'&&!(e.nh>T)){e.nh=T+4;stun(e,1);hurtE(e,e.mx*.1)}}}
