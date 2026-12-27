// ===== NGƯỜI CHƠI VÀ LUẬT CHIẾN ĐẤU =====
const cam={x:0,y:0,w:800,h:400};
const P={x:0,y:0,h:48,vx:0,vy:0,f:1,hp:135,no:0,en:70,binh:2,wi:0,atk:0,atkT:0,combo:0,dash:0,dcd:0,dn:1,par:0,pcd:0,inv:0,stun:0,root:0,slow:0,heal:0,drink:0,swT:-9,buff:0,skT:0,refl:0,barrier:0,barAcc:0,vang:0,manh:0,manhT:0,doi:0,doiT:0,tich:0,chan:0,khong:0,khongT:0,duvi:0,hits:[],rew:[],anim:'idle',at:0,aw:0,lastNo:0,air:0,mark:0,clones:0,garden:0,giant:0,trail:[]};
const W=()=>WEAPONS[S.pair[P.wi]]||WEAPONS.kiem,W2=()=>WEAPONS[S.pair[P.wi^1]];
const alive=e=>e.hp>0&&!e.gone&&!e.hidden;
const txt=(x,y,s,c='#efe6d2',b)=>fx.push({k:'txt',x,y,s,c,t:0,d:b?1.1:.75,b});
const addNo=v=>{P.no=cl(P.no+v*(1+.005*S.st.WIL),0,100);if(v>0)P.lastNo=T};
const addE=v=>P.en=cl(P.en+v,0,mxE());
// ---- gây sát thương lên địch. m = bội số một đòn thường ----
function deal(e,m,o={}){if(!alive(e)||e.inv>0)return 0;const w=o.w||W();
 const front=(P.x-e.x)*e.f>0;
 if(e.guard>0&&front&&!o.pierce){txt(e.x,e.y-e.h-8,'CHẶN','#b9ae97');Snd.play('guard',e.x);em('streak',e.x+e.f*e.w*.6,P.y-30,9,{c:['#fff3d0','#ffb75a'],v:260,g:500,d:.35});P.stp=-P.f*90;return 0}
 if(e.throne>0&&!o.skill&&!(shards()>=3)&&w.id!=='giao'){txt(e.x,e.y-e.h-8,'KHIÊN VÀNG','#d8c26a');return 0}
 if(e.id==='tuong'&&e.fake){e.fakeHit&&e.fakeHit();return 0}
 let d=wBase(w)*m*(P.buff>0?1.2:1);const boss=e.kind!=='q';
 if(e.brk>0)d*=e.kind==='b'?1.3:1.5;if(e.open>0)d*=1.3;if(e.ghim>0)d*=1+.05*(1+tier('giao'));
 if(e.inf==='thanh')d*=boss?1.05:1.08;if(e.keep>0)d*=1.08;if(P.giant>0)d*=1.15;if(o.back&&(P.x-e.x)*e.f<0)d*=2;
 if(e.kind==='b'&&o.ult)d=Math.min(d,e.mx*.12);
 // cơ chế lõi
 if(!o.core)d+=coreHit(e,w,o);
 hurtE(e,d,o);
 // hệ
 if(!o.nohe){const same=W2()&&W2().he===W().he;const pt=w.pt*(o.skill||o.ult?2:1)*(1+.003*S.st.POT)*(same?1.3:1);
  if(e.inf&&e.inf!==w.he&&o.skill)react(e,w);
  else if(e.inf!==w.he){const g=e.hx||(e.hx={});g[w.he]=(g[w.he]||0)+pt;if(g[w.he]>=100){g[w.he]=0;infect(e,w.he,same)}e.he=w.he;e.heP=g[w.he]}}
 if(e.st==='sleep'&&!o.noWake){e.st='idle';e.tm=.3}
 the(e,(o.the==null?w.the*Math.max(1,o.skill?1.4:1):o.the)*(e.inf==='loi'?1.2:1)*(e.open>0?1.5:1));
 if(!o.nohit){P.hits.push([w.id,T]);addNo((o.no==null?w.no:o.no)*(boss?.8:1)*(e.inf==='am'?1.2:1));hitstop=Math.max(hitstop,o.skill||o.ult?.07:w.rate<1?.07:.035);shake=Math.max(shake,o.ult?6:o.skill?3:1.5);Snd.play(o.ult||o.skill&&w.rate<1.1?'hitBig':['canve','thue','aurelian'].includes(e.id)?'hitSteel':'hitStone',e.x);if(o.skill)Snd.play('i_'+w.he,e.x,.5);impact(e,o,w);e.fl=.16;if(o.skill)rumble(60,.4)}
 if(P.clones>0&&!o.clone)after(.12,()=>deal(e,m*.5,{...o,clone:1,nohe:1,core:1,nohit:1,the:2}));
 return d}
function hurtE(e,d,o={}){d=Math.max(1,d);
 if(e.phaseAt&&e.phase===1&&e.hp-d<=e.phaseAt){e.hp=e.phaseAt;toPhase2(e);txt(e.x,e.y-e.h-14,Math.round(d));return}
 if(e.seal&&e.hp-d<=e.mx*.4){e.hp=e.mx*.4;sealed(e);return}
 e.hp-=d;e.flash=.09;e.ghost=Math.max(e.ghost||0,.5);txt(e.x+rnd(-10,10),e.y-e.h-10,Math.round(d),o.color||(o.skill?'#f0d48a':'#efe6d2'),o.big);
 if(e.kind==='q'&&!e.fly&&!o.dot&&e.st!=='act'){e.kb=(e.x>P.x?1:-1)*(o.skill?150:70)}
 if(e.hp<=0){e.hp=0;die(e)}}
function the(e,v){if(e.mt&&e.brk<=0&&e.im<=0&&!(e.inv>0)){e.th-=v;e.thT=T;if(e.th<=0){e.th=0;e.brk=e.kind==='b'?3:4;e.st='idle';e.mv=null;e.guard=e.throne=0;zones=zones.filter(z=>z.own!==e);txt(e.x,e.y-e.h-26,'PHÁ THẾ','#e6cf7a',1);Snd.play('break',e.x);shake=7;hitstop=.14;cam.k=.06;fx.push({k:'ring',x:e.x,y:e.y-e.h*.5,r:120,c:'#ffe3a0',t:0,d:.5},{k:'star',x:e.x,y:e.y-e.h*.5,r:90,c:'#ffe3a0',t:0,d:.3,a:.3});em('glass',e.x,e.y-e.h*.6,22,{v:300,g:640,up:120,d:1.1,r:5,b:1})}}}
function stun(e,t){if(e.kind==='q'){e.st='stun';e.tm=t;e.mv=null}else if(e.ccI<=0&&e.brk<=0&&!(e.throne>0)){if(!(e.st==='act'))e.st='stun',e.tm=t*.5,e.mv=null;e.ccI=4+t*.5}}
function infect(e,h,same){e.inf=h;e.infT=8*(1+.006*S.st.POT)+(same?2:0);Snd.play('i_'+h,e.x);txt(e.x,e.y-e.h-24,HE[h].n,HE[h].c);ele(h,e.x,e.y-e.h*.5,16,170);fx.push({k:'ring',x:e.x,y:e.y-e.h*.5,r:46,c:HE[h].c,t:0,d:.35});
 if(h==='huyet')bleed(e);if(h==='hoa')dot(e,.5,5,HE.hoa.c);if(h==='loi'&&e.kind==='q')stun(e,.3)}
const secD=(w,s)=>wBase(w)*w.rate*s;
function dot(e,sec,dur,c,w=W()){const n=Math.round(dur*2),v=secD(w,sec)/n;for(let i=1;i<=n;i++)after(i*.5,()=>alive(e)&&hurtE(e,v,{dot:1,color:c}))}
function bleed(e,w=W()){e.bleed=3;e.bw=w}
function react(e,w){const id=e.inf+'>'+w.he,r=REACT[id];if(!r)return;e.rcd=e.rcd||{};if(e.kind!=='q'&&T-(e.rcd[id]||-99)<8)return;e.rcd[id]=T;e.inf=null;S.react++;UI.learn('react');
 const cap=e.kind==='b'?e.mx*.02:e.kind==='m'?e.mx*.05:1e9,c=HE[w.he].c;let v=Math.min(cap,secD(w,r.sec));
 fx.push({k:'react',x:e.x,y:e.y-e.h*.5,c,c2:HE[id.split('>')[0]].c,h:w.he,t:0,d:.55});ele(id.split('>')[0],e.x,e.y-e.h*.5,14,240);ele(w.he,e.x,e.y-e.h*.5,18,260);cam.k=.045;Snd.play('i_'+w.he,e.x,.9);rumble(140,.7);txt(e.x,e.y-e.h-34,r.n,c,1);Snd.play('react');shake=5;hitstop=.09;
 if(r.dot)dot(e,Math.min(r.sec,v/secD(w,1)),r.dot,c,w);else hurtE(e,v,{color:c,skill:1});
 if(r.aoe||r.chain){let n=r.chain||99;for(const q of en)if(q!==e&&alive(q)&&n>0&&Math.abs(q.x-e.x)<(r.aoe||140)){n--;hurtE(q,v,{color:c});if(r.chain)fx.push({k:'bolt',x:e.x,y:e.y-30,x2:q.x,y2:q.y-30,t:0,d:.25,c})}}
 if(r.the)the(e,r.the);if(r.stun)stun(e,r.stun);if(r.root){e.root=e.kind==='q'?r.root:r.root*.5}if(r.no)addNo(r.no);if(r.buff&&P.buff>0)P.buff+=r.buff;if(r.keep)e.keep=r.keep}
// ---- cơ chế lõi của vũ khí (mở từ cấp 5) ----
function boom(e,m,w,n,c='#f0d48a'){const v=Math.min(wBase(w)*m,e.kind==='b'?e.mx*.03:1e9);fx.push({k:'ring',x:e.x,y:e.y-e.h*.5,r:60,c,t:0,d:.4});txt(e.x,e.y-e.h-30,n,c,1);hurtE(e,v,{skill:1,color:c});shake=4}
function coreHit(e,w,o){let add=0;const b=wBase(w),t=tier(w.id),pot=1+.003*S.st.POT,boss=e.kind!=='q';
 if(e.mark>0&&tier('kiem')&&S.pair.includes('kiem')&&e.lastW&&e.lastW!==w.id&&T-(e.tangT||-9)>(boss?2:1.5)){e.tangT=T;e.tang=(e.tang||0)+1;if(e.tang>=3&&!(e.kImm>T)){e.tang=0;e.mark=0;e.kImm=T+5;after(.05,()=>alive(e)&&boom(e,1.5+.5*tier('kiem'),WEAPONS.kiem,'Thập Tự Giáng'))}}
 e.lastW=w.id;
 if(w.id==='riu'&&t&&!o.skill)P.tich=Math.min(t>=3?150:100,P.tich+8*(P.buff>0?3:1)*(boss?.7:1));
 if(w.id==='roi'&&t){dh(e,o.dh||8)}
 if(w.id==='kim'&&t&&(e.st==='sleep'||e.brk>0||e.st==='stun')){e.mong=Math.min(100,(e.mong||0)+6*pot*(boss?.5:1));o.noWake=1}
 else if(w.id!=='kim'&&e.mong>0&&(e.st==='sleep'||e.brk>0)){add+=Math.min(b*e.mong*.03,boss?e.mx*.03:1e9);txt(e.x,e.y-e.h-30,'Đánh Thức','#8ecbd6');e.mong=0}
 if(w.id==='cung'&&t&&e.mark>0){e.tieng=(e.tieng||0)+1;if(e.tieng>=5&&!(e.cImm>T)){e.tieng=0;e.cImm=T+4;after(.05,()=>{if(alive(e)){boom(e,3.5*(.4+.1*t),w,'Chuông Ngân','#9fb7e8');Snd.play('bell')}})}}
 if(w.id==='phi'&&t&&!o.skill){e.luoi=Math.min(boss?8:12,(e.luoi||0)+1);e.luoiT=8+(has('sugia')?3:0)}
 if(e.luoi>0&&w.id!=='phi'&&e.st==='stun'&&tier('phi')>=4){add+=b*.15*e.luoi;e.luoi=0}
 if(w.id==='luoi'&&t&&P.vay){add+=b*(.1+.05*t);if(P.vay==='B')bleed(e);if(P.vay==='D')e.mark=6;if(P.vay==='S')e.slow=3}
 if(w.id==='dao'&&t&&e.hp<e.mx*.3&&t>=3)add+=b*.25;
 return add}
function dh(e,v){const w=WEAPONS.roi,t=tier('roi');if(!t||e.dImm>T)return;e.dh=(e.dh||0)+v*(1+.003*S.st.POT)*(e.kind!=='q'?.7:1);e.dhT=T;if(e.dh>=100){e.dh=t>=5?30:0;e.dImm=T+(e.kind!=='q'?4:0);if(t<2)bleed(e,w);else after(.05,()=>{if(!alive(e))return;boom(e,[0,0,1.5,2,2.5,3,4][t],w,'Hoa Nở','#d0607a');if(t>=3)for(const q of en)if(q!==e&&alive(q)&&Math.abs(q.x-e.x)<100)hurtE(q,wBase(w)*1,{color:'#d0607a'})})}}
// ---- vùng đánh ----
function area(r,m,o={}){const n=[];const y0=P.y-(o.h||70),y1=P.y+(o.dn||14);for(const e of en){if(!alive(e))continue;const dx=(e.x-P.x)*P.f,hw=e.w/2;if((o.all?Math.abs(e.x-P.x)<r+hw:dx>-hw-10&&dx<r+hw)&&e.y>y0&&e.y-e.h<y1){if(deal(e,m,o)||1)n.push(e)}}
 for(const w of walls)if(Math.abs(w.x-P.x)<r+20&&Math.abs(w.y+w.h-P.y)<50){if(w.w.includes(W().id)){S.f[w.id]=1;walls=walls.filter(q=>q!==w);gold(w.x,w.y+w.h,w.g);burst(w.x,w.y+40,'#a89a80',24,240);Snd.play('break');buildRoomArt()}}
 for(const s of shots)if(!s.pl&&Math.abs(s.x-P.x-P.f*r/2)<r/2&&Math.abs(s.y-P.y+26)<30&&s.k==='P'){s.dead=1;burst(s.x,s.y,'#fff3cf',5)}
 return n}
function pshot(o){shots.push({pl:1,x:P.x+P.f*16,y:P.y-30,vx:P.f*640,vy:0,t:0,d:1.2,m:1,w:W(),hit:[],...o})}
function setAnim(a,d){P.anim=a;P.at=0;P.aw=d}
function attack(){const w=W();if(P.atk>0||P.stun>0||P.heal||P.drink||P.skT>0||P.dash>0)return;const spd=1+.008*S.st.DEX;P.atk=1/(w.rate*spd);BF.atk=0;if(T-(P.la||0)>P.atk+.55)P.combo=2;P.la=T;P.combo=(P.combo+1)%3;
 const down=I.d&&P.air;if(I.l!==I.r)P.f=I.r?1:-1;const an=down?'plunge':w.shape==='spear'||w.shape==='bow'||w.shape==='dagger'?'thrust':w.shape==='whip'||w.shape==='chain'?['whip','whip2','whip'][P.combo]:['slash','slash2','over'][P.combo];setAnim(an,Math.min(.34,P.atk*.85));Snd.play(SWS[w.shape]||'swing');const tk=P.tk=(P.tk||0)+1;if(!P.air){if(!en.some(e=>alive(e)&&(e.x-P.x)*P.f>0&&(e.x-P.x)*P.f<e.w/2+30&&Math.abs(e.y-P.y)<60))P.stp=P.f*(P.combo===2?190:130)}else if(!down&&P.vy>0)P.vy*=.3;if(!down&&w.id!=='cung'&&w.id!=='phi')after(.035,()=>{if(P.tk===tk)fx.push({k:'arc',x:P.x+P.f*6,y:P.y-29,f:P.f,r:w.r*.96,c:HE[w.he].c,t:0,d:.2,a:P.air?.15:0,m:an})});
 if(P.buff>0&&P.swNew){P.swNew=0;enterHit()}
 after(Math.min(.085,P.atk*.2),()=>{if(P.tk!==tk)return;
  if(w.id==='cung'){pshot({m:1});Snd.play('arrow');return}
  if(w.id==='phi'){pshot({m:1,kn:1,vx:P.f*720});return}
  const last=P.combo===2?1.15:1,h=down?area(50,1.2,{all:1,dn:60,h:20}):area(w.r,last,{h:P.air?90:70});
  if(down){if(h.length){P.vy=-330;cam.k=.02}for(const e of h)if(e.fly)ground(e)}
  else if(P.air)for(const e of h)if(e.fly&&Math.random()<.35)ground(e);
  if(w.id==='kim'&&P.combo===2)for(const e of h)if(e.kind==='q'&&Math.random()<.35){e.st='sleep';e.tm=1.2}})}
function ground(e){e.fall=1.5;e.st='stun';e.tm=1.5}
function enterHit(){const w=W(),c=en.filter(alive).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(!c||Math.abs(c.x-P.x)>220)return;
 if(w.id==='kiem')c.mark=6;if(w.id==='roi')for(const e of en)if(alive(e)&&Math.abs(e.x-P.x)<130)bleed(e);if(w.id==='moc')c.kind!=='b'&&(c.x=lerp(c.x,P.x+P.f*40,.7));if(w.id==='dao'&&c.bleed>0)deal(c,.5,{nohit:1});if(w.id==='bay')placeTrap(c.x)}
// ---- skill của 14 vũ khí ----
function skill(i){const w=W();if(P.skT>0||P.stun>0||P.heal||P.drink)return;if(i&&!S.nodes.skB&&!S.trial){UI.tip('Mở Skill B bằng Ấn Sám Hối ở Chuông Nhỏ.');return}
 if(P.en<30){txt(P.x,P.y-60,'Thiếu Năng lượng','#7fb7a0');return}
 P.en-=30;P.skT=.45;P.atk=Math.max(P.atk,.3);if(has('tuong')&&P.fsk){P.fsk=0;addE(10)}
 if(w.id!=='song'&&tier('song')&&S.pair.includes('song')){P.manh=Math.min(tier('song')>=6?4:3,P.manh+1);P.manhT=8}
 UI.learn('skill');SKILL[w.id][i](w,tier(w.id))}
const sl=(r,c)=>{const m=P.anim==='cast'||P.anim==='guard'?'slash':P.anim,a=Math.abs(r);fx.push({k:'arc',x:P.x,y:P.y-30,f:P.f,r:r*1.06,c:c||HE[W().he].c,t:0,d:.28,a:m==='thrust'?0:rnd(-.12,.12),m});for(let i=0;i<4;i++){const q=rnd(-1,.9);ele(W().he,P.x+P.f*Math.sign(r)*Math.cos(q)*a*.86,P.y-30+Math.sin(q)*a*.7,2,90)}if(m==='over'&&!P.air)slam(P.x+P.f*a*.72,P.y,c||HE[W().he].c,a*.62),Snd.play('slam',P.x,.7);Snd.play(SWS[W().shape]||'swing')};
const each=(l,f)=>l.forEach(f);
function placeTrap(x){if(mtraps.length>4)mtraps.shift();mtraps.push({x,y:floorAt(x,P.y-4),t:0,arm:.25})}
const SKILL={
kiem:[()=>{setAnim('slash',.3);for(const t of[0,.16])after(t,()=>{sl(78);Snd.play('swing');each(area(78,.95,{skill:1}),e=>{e.mark=6;P.vay='D'})})},()=>{P.vy=-400;P.lunge=P.f*330;P.inv=.3;setAnim('over',.45);after(.36,()=>{sl(96);shake=4;each(area(96,2.4,{skill:1,the:22,h:90}),e=>{if(e.mark>0)deal(e,1,{skill:1,nohit:1,the:0})})})}],
giao:[()=>{setAnim('thrust',.3);after(.08,()=>{sl(120);each(area(tier('giao')>=2?128:118,1.9,{skill:1}),e=>{if(e.fall>0||e.lift>0||e.brk>0)deal(e,1.2,{skill:1,nohit:1,the:0})})})},()=>{setAnim('thrust',.3);pshot({m:1.5,vx:P.f*820,sp:1,skill:1,on:e=>{if(tier('giao'))e.ghim=2+.5*tier('giao');stun(e,.7)}})}],
khien:[()=>{P.lunge=P.f*420;P.lungeT=.18;P.inv=.15;setAnim('thrust',.28);after(.1,()=>{sl(66);area(72,1.2,{skill:1,the:52})})},(w,t)=>{setAnim('over',.35);after(.08,()=>{const m=1.2+(t?P.chan*(.015+.006*t):0);P.chan=0;sl(80);fx.push({k:'ring',x:P.x,y:P.y-26,r:80,c:'#e9dcae',t:0,d:.35});each(area(82,m,{skill:1,all:1}),e=>stun(e,.8))})}],
truong:[()=>{setAnim('over',.4);after(.14,()=>{sl(100);shake=6;each(area(104,1,{skill:1,the:44}),e=>{if(e.kind==='q'){e.lift=1;e.vy=-420}e.slow=3;P.vay='S'})})},(w,t)=>{setAnim('cast',.5);const c=en.filter(e=>alive(e)&&Math.abs(e.x-P.x)<300&&(e.x-P.x)*P.f>-30).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,3);for(let i=0;i<(t>=4?5:3);i++)after(.12+i*.13,()=>{const e=c[i%Math.max(1,c.length)];const x=e?e.x+rnd(-8,8):P.x+P.f*(60+i*40);fx.push({k:'beam',x,y:e?e.y:P.y,t:0,d:.3,c:'#f0dfa0'});if(e&&alive(e)){const sin=(e.mark>0)+(e.bleed>0)+(e.slow>0)+(e.ghim>0)+(e.st==='stun')+(!!e.inf);deal(e,.55*(1+(t?(.05+.05*t):0)*sin)*(has('vuong')&&sin>1?1.1:1),{skill:1});if(t>=3)e.mark=6}})}],
riu:[()=>{setAnim('slash',.3);after(.08,()=>{sl(90,'#e6c25a');each(area(110,1.2,{skill:1}),e=>{e.mark=6});burst(P.x+P.f*50,P.y-30,'#e6c25a',14,220)})},(w,t)=>{setAnim('over',.4);after(.16,()=>{sl(96,'#e6c25a');shake=6;const m=1+(t?P.tich*.032:0);P.tich=t>=4?P.tich*.3:0;area(92,m,{skill:1,the:34})})}],
roi:[(w,t)=>{setAnim('whip',.35);for(let i=0;i<(t>=2?2:1);i++)after(.08+i*.18,()=>{sl(120);Snd.play('swing');each(area(120,t>=2?.75:1.2,{skill:1,dh:30}),e=>{bleed(e);P.vay='B'})})},(w,t)=>{setAnim('whip',.35);after(.1,()=>{sl(130);each(area(132,.9,{skill:1,the:48,dh:t>=3?33:8}),e=>{if(e.kind!=='b')e.x=lerp(e.x,P.x+P.f*46,.6);if(t>=4)stun(e,1)})})}],
song:[(w,t)=>{const m=1.4*(1+.25*P.manh);P.manh=0;P.lunge=P.f*640;P.lungeT=.2;P.inv=.24;setAnim('slash',.25);after(.06,()=>{sl(80);area(130,m,{skill:1})});if(t>=2)after(.2,()=>area(70,m*.5,{skill:1,all:1}))},()=>{P.refl=.5;P.inv=.05;setAnim('guard',.5);fx.push({k:'ring',x:P.x,y:P.y-26,r:34,c:'#8ecbd6',t:0,d:.5})}],
moc:[(w,t)=>{setAnim('whip',.35);after(.1,()=>{sl(116);const m=1.3*(1+(t?(.05+.05*t)*P.doi:0));P.doi=0;area(120,m,{skill:1,the:20})})},()=>{setAnim('whip',.35);after(.1,()=>{fx.push({k:'line',x:P.x,y:P.y-28,x2:P.x+P.f*230,y2:P.y-28,t:0,d:.2,c:'#8d8a80'});let n=tier('moc')>=2?2:1;each(en.filter(e=>alive(e)&&(e.x-P.x)*P.f>0&&Math.abs(e.x-P.x)<240&&Math.abs(e.y-P.y)<130).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,n),e=>{deal(e,.7,{skill:1});if(e.kind!=='b')e.x=P.x+P.f*44;if(e.fly)ground(e);P.doi=Math.min(5,P.doi+1);P.doiT=10;addNo(4)})})}],
dao:[(w,t)=>{setAnim('spin',.4);after(.1,()=>{sl(84);sl(-84);each(area(t>=2?96:84,1.2,{skill:1,all:1}),e=>{bleed(e);P.vay='B'})})},(w,t)=>{setAnim('over',.4);after(.16,()=>{sl(100);shake=6;const k=[0,.2,.2,.3,.35,.4,.5][t]*P.khong;P.khong=0;each(area(90,2*(1+k),{skill:1,the:26}),e=>{if(e.bleed>0||e.st==='stun'||e.brk>0)deal(e,.7,{skill:1,nohit:1,the:0});if(e.dh>=50){e.dh=0;boom(e,1.5,WEAPONS.roi,'Hoa Nở sớm','#d0607a')}})})}],
kim:[()=>{setAnim('thrust',.25);after(.06,()=>{sl(60);each(area(74,.9,{skill:1,the:6}),e=>{e.slow=3;P.vay='S';if(e.kind==='q'){e.st='sleep';e.tm=2}else stun(e,.6)})})},(w,t)=>{const e=en.filter(e=>alive(e)&&Math.abs(e.x-P.x)<150&&Math.abs(e.y-P.y)<60)[0];P.inv=.3;if(e){P.x=cl(e.x-e.f*(e.w/2+16),20,R.w-20);P.f=e.f}setAnim('thrust',.25);after(.1,()=>{sl(56);each(area(60,2.2,{skill:1,back:1}),q=>{if(q.mong>0){const v=q.mong*(.02+.007*t);q.mong=0;deal(q,v,{nohit:1,skill:1,the:0})}})})}],
luoi:[(w,t)=>{const i=P.form=((P.form||0)+1)%3;txt(P.x,P.y-64,['Hình kiếm','Hình giáo','Hình búa'][i],'#b79ad0');setAnim(['slash','thrust','over'][i],.3);after(.1,()=>{sl([80,126,90][i]);area([80,130,92][i],[1.5,1.6,1.9][i],{skill:1,the:[14,14,36][i]})})},()=>{setAnim('cast',.35);after(.12,()=>{fx.push({k:'ring',x:P.x,y:P.y-26,r:110,c:'#7a5a96',t:0,d:.45});shots=shots.filter(s=>s.pl);each(area(110,1.3,{skill:1,all:1,the:52}),e=>{e.guard=0})})}],
cung:[(w,t)=>{setAnim('thrust',.3);for(let i=0;i<(t>=2?2:1);i++)after(.05+i*.1,()=>{pshot({m:t>=2?.9:1.5,skill:1,on:e=>{e.mark=6},vy:-i*20});Snd.play('arrow')})},()=>{setAnim('thrust',.35);pshot({m:2,skill:1,pierce:1,vx:P.f*900,big:1,on:e=>{if(e.fly)ground(e)}});Snd.play('arrow')}],
phi:[(w,t)=>{setAnim('slash',.25);const n=t>=2?5:3;for(let i=0;i<n;i++)pshot({m:t>=2?.6:.8,kn:1,skill:i===0,vx:P.f*700,vy:(i-(n-1)/2)*70})},(w,t)=>{setAnim('slash2',.25);pshot({m:.8,kn:1,skill:1,vx:P.f*820,on:e=>{stun(e,.6);if(e.luoi>0){const v=e.luoi*(.15+.04*t);e.luoi=0;deal(e,v,{w,nohit:1,the:0});txt(e.x,e.y-e.h-28,'Giật Lưỡi','#9a78b8')}}})}],
bay:[(w,t)=>{setAnim('plunge',.3);placeTrap(P.x+P.f*42);if(t>=2)placeTrap(P.x+P.f*92)},()=>{setAnim('cast',.3);const m=mtraps[mtraps.length-1]||{x:P.x+P.f*60};fx.push({k:'ring',x:m.x,y:P.y-10,r:200,c:'#8fa84e',t:0,d:.4});each(en.filter(e=>alive(e)&&Math.abs(e.x-m.x)<230&&Math.abs(e.y-P.y)<120),e=>{deal(e,.6,{skill:1});if(e.kind!=='b')e.x=lerp(e.x,m.x,.85);if(e.fly)ground(e)})}]};
function ult(){const w=W();if(!S.nodes.ult&&!S.trial){UI.tip('Mở Ult bằng Ấn Sám Hối ở Chuông Nhỏ.');return}if(P.no<100||P.stun>0)return;P.no=0;P.skT=.8;P.inv=1;setAnim('cast',.8);Snd.play('ult');shake=8;hitstop=.16;cam.k=.09;rumble(400,1);fx.push({k:'sigil',x:P.x,y:P.y-34,c:HE[w.he].c,h:w.he,t:0,d:1.15});txt(P.x,P.y-96,w.U,'#fff1cc',1);after(.2,()=>{fx.push({k:'ultx',w:w.id,x:P.x,y:P.y-26,c:HE[w.he].c,t:0,d:.95});ele(w.he,P.x,P.y-30,34,380);if(!P.air)slam(P.x,P.y,HE[w.he].c,130);shake=9;cam.k=.05;Snd.play('i_'+w.he,P.x,1)});
 const all=(r,m,o)=>area(r,m,{ult:1,skill:1,all:1,the:80,h:300,dn:200,...o});
 after(.25,()=>{switch(w.id){case'kiem':each(all(190,5),e=>{if(e.mark>0){e.mark=0;deal(e,4,{ult:1,nohit:1,the:0})}});break;
 case'giao':each(all(330,5),e=>{e.ghim=5;stun(e,1.2)});break;case'khien':P.barrier=6;P.barAcc=0;all(100,2);break;
 case'truong':each(all(240,3.2),e=>{e.slow=5;if(e.kind==='q'){e.lift=1;e.vy=-460}});for(let i=-2;i<3;i++)fx.push({k:'beam',x:P.x+i*70,y:P.y,t:0,d:.5,c:'#f0dfa0'});break;
 case'riu':all(170,4+P.tich*.04);P.tich=0;break;case'roi':P.garden=6;all(150,1.5);break;case'song':P.clones=8;all(120,2);break;
 case'moc':for(const e of en)if(alive(e)&&e.kind!=='b'&&Math.abs(e.x-P.x)<340)e.x=lerp(e.x,P.x,.8);after(.25,()=>all(170,4.5));break;
 case'dao':each(en.filter(e=>alive(e)&&Math.abs(e.x-P.x)<170),e=>deal(e,3+5*(1-e.hp/e.mx),{ult:1,skill:1,the:80}));break;
 case'kim':each(all(200,2),e=>{if(e.kind==='q'){e.st='sleep';e.tm=4}else stun(e,1.4);e.mong=100});break;
 case'luoi':all(220,2.5);after(.3,()=>W2()&&area(260,3,{w:W2(),all:1,skill:1,the:20,h:300}));break;
 case'cung':for(let i=0;i<14;i++)after(i*.06,()=>{const e=en.filter(alive)[i%Math.max(1,en.filter(alive).length)];if(e){fx.push({k:'fallarrow',x:e.x+rnd(-14,14),y:e.y,t:0,d:.2});deal(e,.55,{the:7,ult:1});e.mark=6}});break;
 case'phi':for(let i=0;i<18;i++)after(i*.035,()=>pshot({m:.5,kn:1,vx:P.f*760,vy:rnd(-140,60),y:P.y-rnd(10,60)}));break;
 case'bay':for(let i=-3;i<4;i++)placeTrap(cl(P.x+i*60,20,R.w-20));after(.5,()=>all(250,4));break}})}
function swap(){if(S.pair.length<2)return;after(.02,()=>ele(W().he,P.x+P.f*14,P.y-30,9,120));const old=W().id;P.wi^=1;P.atk=Math.min(P.atk,.08);Snd.play('swap');P.swNew=1;P.fsk=1;UI.learn('swap');
 fx.push({k:'ring',x:P.x,y:P.y-26,r:30,c:HE[W().he].c,t:0,d:.25});
 const n=P.hits.filter(h=>h[0]===old&&T-h[1]<4).length;
 const wc=P.wcd||(P.wcd={}),nw=W().id;if(T-P.swT>=1.5&&n>=3&&!(wc[nw]>T)){P.swT=T;wc[nw]=T+7;P.rew=P.rew.filter(r=>T-r[0]<10);const u=P.rew.reduce((a,r)=>a+r[1],0);P.buff=3+(has('hoasu')?1:0)+(has('sugia')?.5:0);{addE(15);if(u<20){const v=Math.min(4,20-u);addNo(v);P.rew.push([T,v])}txt(P.x,P.y-62,'Nhập Trận','#f0d48a')}}
 if(W().id==='song'){P.inv=Math.max(P.inv,.25);P.lunge=P.f*420;P.lungeT=.14}}
function parry(){if(P.pcd>0||P.stun>0||P.dash>0||P.heal)return;BF.parry=0;P.tk=(P.tk||0)+1;P.atk=Math.min(P.atk,.12);Snd.play('swLight',null,.5,.8);const ext=(W().id==='khien'&&P.buff>0?.08:0)+(S.nodes.phan?.08:0);P.par=.25+ext;P.pcd=.6;setAnim('guard',.3)}
function dash(){if(P.stun>0||P.dn<=0||P.drink)return;BF.dash=0;P.tk=(P.tk||0)+1;P.atk=Math.min(P.atk,.06);P.anim='idle';P.dn--;em('dust',P.x,P.y-3,5,{c:'#a89c8a',a:I.l||!I.r&&P.f<0?0:Math.PI,s:.4,v:130,dr:3,d:.6,r:9});P.dash=.18;P.dcd=.6*(1-Math.min(.35,.006*S.st.DEX));P.inv=Math.max(P.inv,.18);P.root=0;P.heal=0;P.vy=0;P.df=I.l?-1:I.r?1:P.f;P.f=P.df;P.dashT=T;Snd.play('dash')}
function jump(){if(P.stun>0||P.heal||P.root>0)return;BF.jump=0;if(!P.air||P.coy>0){if(I.d&&P.y<flY()-2){P.drop=.2;P.y+=3;P.air=1;return}P.vy=-640;P.air=1;P.dj=1;P.coy=0;P.jh=1;Snd.play('jump');em('dust',P.x,P.y-2,4,{c:'#a89c8a',a:-Math.PI/2,s:1.4,v:70,dr:3,d:.5,r:8})}else if(P.dj&&S.nodes.nhay){P.dj=0;P.vy=-560;P.jh=1;Snd.play('jump');fx.push({k:'ring',x:P.x,y:P.y,r:30,c:'#ffe9ae',t:0,d:.3,flat:1});em('leaf',P.x,P.y,8,{c:'#e9c768',v:110,g:160,d:.8})}}
function binh(){if(P.binh<=0||P.drink||P.heal||P.hp>=mxHP())return;P.binh--;P.drink=1.2}
// ---- người chơi nhận đòn. k: P parry được, N/Q/B phải né ----
const shards=()=>(S.f.canve?1:0)+(S.f.sugia?1:0)+(S.f.hoasu?1:0);
function hurtP(d,o={}){if(P.dead||P.won)return 0;const src=o.src;
 if(o.k==='P'&&P.par>0&&(!src||(src.x-P.x)*P.f>-20||o.shot)){P.par=0;P.pcd=.1;S.parry++;UI.learn('parry');Snd.play('parry');hitstop=.11;shake=4;P.inv=Math.max(P.inv,.25);addNo(12+(has('huyhieu')?5:0));addE(8);txt(P.x,P.y-64,'PARRY','#fff3cf',1);parryFx(P.x+P.f*20,P.y-32,P.f);P.stp=-P.f*110;rumble(110,.8);
  if(tier('khien')&&S.pair.includes('khien')){P.chan=Math.min(100,P.chan+25*(src&&src.kind==='b'?1.5:1));if(W().id==='khien')addNo(6)}
  if(src&&!o.shot){if(src.kind==='q'){src.st='stun';src.tm=1.2;src.mv=null}else the(src,60*(o.last?1.5:1))}if(P.dh20!==0)P.dh20=1;return 2}
 if(P.refl>0&&o.k!=='Q'){P.refl=0;P.inv=.3;if(src)deal(src,3,{skill:1});txt(P.x,P.y-64,'PHẢN CHIẾU','#8ecbd6',1);if(tier('song')>=4){P.manh=Math.min(3,P.manh+1);P.manhT=8}addNo(4);Snd.play('parry');return 2}
 if(P.inv>0&&!o.trap){if(P.dash>0&&T-P.dashT<.16&&!P.neT){P.neT=.5;addNo(6);addE(8);txt(P.x,P.y-60,'NÉ','#cfe0d6');if(S.nodes.ne)slowmo=.35}return 0}
 if(o.trap)d*=1-(S.nodes.env?.2:0)-(S.f.aurelian?.1:0);else d*=1-defR();
 if(P.mark>0&&!o.trap){d*=2;P.mark=0}if(P.barrier>0){P.barAcc+=d*.5;d*=.5;if(src)hurtE(src,d,{color:'#e9dcae'})}if(P.giap>0)d*=.6;
 P.hp-=d;P.inv=o.trap?.6:.4;P.flash=.12;P.khong=Math.max(0,P.khong-(tier('dao')>=5?1:2));P.khongT=0;if(P.heal){P.heal=0;txt(P.x,P.y-70,'Lời thú nhận đứt đoạn','#b9ae97')}P.drink=0;
 if(!o.noKb&&!(P.arm>0)){P.kb=(src?Math.sign(P.x-src.x)||1:-P.f)*140;setAnim('hurt',.25);P.atk=Math.max(P.atk,.15)}
 shake=Math.max(shake,o.big?9:5);hitstop=Math.max(hitstop,.05);Snd.play('hurt');cam.k=Math.max(cam.k||0,.03);rumble(o.big?220:120,.9);em('drop',P.x,P.y-28,12,{c:['#a32a3a','#6d1825'],v:190,g:620,up:80,d:.7,r:2.4,b:1});em('streak',P.x,P.y-28,7,{c:'#ff8a7a',v:300,dr:5,d:.24});txt(P.x,P.y-54,'-'+Math.round(d),'#d9707a');if(rid)stat.hit=(stat.hit||0)+1;
 if(o.bleed){for(let i=1;i<4;i++)after(i,()=>{if(!P.dead)P.hp=Math.max(1,P.hp-3)})}
 if(o.stun)P.stun=Math.max(P.stun,o.stun*(1-.012*S.st.WIL));if(o.root)P.root=o.root;if(o.slow)P.slow=o.slow;if(o.mark)P.mark=6;if(o.lift){P.vy=-430;P.air=1}
 if(P.hp<=0)death();return 1}
function hazard(p){hurtP(mxHP()*p,{trap:1,noKb:1});if(!P.dead){const s=safe[safe.length-1]||{x:80,y:flY()};P.x=s.x;P.y=s.y;P.vx=P.vy=P.kb=0;P.inv=1;UI.flash()}}
let stat={};
function gold(x,y,g){g=Math.round(g*(1+.008*S.st.LUK)*(has('thue')?1.25:1));const n=cl(g/6|0,3,16);for(let i=0;i<n;i++)coins.push({x,y:y-20,vx:rnd(-150,150),vy:rnd(-320,-160),v:g/n,t:0})}
function death(){P.dead=1;P.hp=0;setAnim('die',9);S.deaths++;S.an=Math.min(5,S.an+1);const g=Math.round(S.gold);
 if(g>0){const bossRoom=lock&&R.boss,x=bossRoom?(R.door[0].x+40):P.x,y=bossRoom?flY():floorAt(P.x,P.y-4);S.shades.push({r:rid,x,y,g,an:S.an});while(S.shades.length>2)S.shades.shift();S.gold=0}
 Snd.play('bellOff');Snd.play('killBig',P.x,.5);slowmo=.5;em('leaf',P.x,P.y-26,26,{c:['#ff9a3c','#8a2432','#e9c768'],v:150,g:120,up:80,d:2,r:3});UI.dead(g);after(2.6,respawn)}
function respawn(){P.dead=0;P.no=0;P.hp=mxHP();P.en=mxE();P.binh=2;resetP();enter(S.cp.r,S.cp.x,S.cp.y);if(S.deaths===1){UI.tip('Tiếng chuông lệch nhịp, nghe như một giọng người gọi. Bóng Án giữ vàng của bạn ở chỗ ngã.')}Snd.play(S.deaths===1?'bellOff':'bell');UI.black(0)}
function resetP(){Object.assign(P,{atk:0,dash:0,dn:1+(S.nodes.dash?1:0),stun:0,root:0,slow:0,heal:0,drink:0,buff:0,barrier:0,clones:0,garden:0,refl:0,mark:0,inv:.6,skT:0,kb:0,stp:0,mx:0,lunge:0,anim:'idle',giap:0,manh:0,doi:0,tich:0,chan:0,khong:0});stat={}}
function rest(){P.hp=mxHP();P.en=mxE();P.binh=2;S.cp={r:rid,x:P.x,y:P.y};S.bells[rid]=1;S.bank=S.bank||0;Snd.play('bell');for(const k in S.f)if(k.startsWith('dead_'))delete S.f[k];
 en=en.filter(e=>e.kind!=='q'||e.id==='bongan');for(const e of R.en||[])en.push(spawn(e[0],e[1],e[2]));for(const t of traps)t.fall=t.off=0;save()}
// ---- cập nhật mỗi khung ----
function updP(dt){for(const k in BF)if(BF[k]>0){BF[k]-=dt;if(CAN[k]&&!P.dead&&!lockCtl&&CAN[k]()){BF[k]=0;ACT[k]()}}
 for(const k of['coy','atk','par','pcd','inv','stun','root','slow','buff','skT','refl','barrier','clones','garden','flash','drop','neT','mark','giap','giant','lungeT','arm'])if(P[k]>0)P[k]=Math.max(0,P[k]-dt);
 P.at+=dt;if(P.at>P.aw&&P.anim!=='die')P.anim='idle';
 if(P.dcd>0){P.dcd-=dt;if(P.dcd<=0&&!P.air)P.dn=1+(S.nodes.dash?1:0)}else if(!P.air)P.dn=1+(S.nodes.dash?1:0);
 if(P.dead)return;const w=W();
 addE(4*(1+.006*S.st.WIL)*dt);if(w.reg&&en.some(e=>alive(e)&&e.aggro))addNo(w.reg*dt);if(T-P.lastNo>8&&P.no>0&&!lock)P.no=Math.max(0,P.no-3*dt);
 if(P.manh&&(P.manhT-=dt)<=0)P.manh=0;if(P.doi&&(P.doiT-=dt)<=0)P.doi=0;
 if(tier('dao')&&S.pair.includes('dao')&&P.khong<5&&(P.khongT+=dt)>2){P.khongT=0;P.khong++}
 if(P.garden>0){P.gT=(P.gT||0)+dt;if(P.gT>.5){P.gT=0;for(const e of en)if(alive(e)&&Math.abs(e.x-P.x)<140&&Math.abs(e.y-P.y)<90){deal(e,.35,{w:WEAPONS.roi,nohit:1,the:3,dh:8,core:0});e.bleed=2;e.bw=WEAPONS.roi}}}
 // hồi máu
 if(I.heal&&!P.heal&&!P.drink&&P.no>=30&&P.hp<mxHP()&&P.stun<=0&&P.atk<=0&&!P.air){if(lock&&(P.samN||0)>=3){if(!(P.samT>T)){P.samT=T+2;txt(P.x,P.y-62,'Hết lượt Sám Hối','#b9ae97')}}else{P.no-=30;P.heal=.001}}
 if(P.heal){if(!I.heal)P.heal=0;else if((P.heal+=dt)>=(S.nodes.sam?.6:.8)){P.hp=Math.min(mxHP(),P.hp+mxHP()*.25);P.heal=0;if(lock)P.samN=(P.samN||0)+1;Snd.play('heal');em('mote',P.x,P.y-24,26,{c:['#d6f3c9','#8fce86'],v:130,dr:2.4,g:-60,d:1,r:2.6});fx.push({k:'ring',x:P.x,y:P.y-26,r:54,c:'#a9d0a0',t:0,d:.5});txt(P.x,P.y-62,'Sám Hối','#a9d0a0');UI.learn('heal')}}
 if(P.drink>0&&(P.drink-=dt)<=0){P.drink=0;P.hp=Math.min(mxHP(),P.hp+mxHP()*(.4+(S.nodes.binh?.1:0)));Snd.play('heal');em('mote',P.x,P.y-24,22,{c:['#d4ecfa','#8fbfe0'],v:120,dr:2.4,g:-60,d:1,r:2.6});fx.push({k:'ring',x:P.x,y:P.y-26,r:54,c:'#a7cbe0',t:0,d:.5})}
 // di chuyển
 let sp=240*(1+.004*S.st.DEX)*(P.slow>0?.7:1)*(has('canu')&&T-P.swT<2?1.1:1);if(P.heal||P.drink)sp=90;if(P.atk>0&&!P.air&&P.anim!=='idle')sp*=.35;if(P.stun>0||P.root>0||lockCtl)sp=0;
 const dir=I.r-I.l,tg=dir*sp,ac=P.air?(dir?2300:1000):dir?(P.mx*dir<0?5600:3200):3800;P.mx=P.mx||0;if(!sp&&(P.stun>0||P.root>0||lockCtl))P.mx=0;else P.mx=P.mx<tg?Math.min(tg,P.mx+ac*dt):Math.max(tg,P.mx-ac*dt);let vx=P.mx;if(P.stp&&P.dash<=0){vx+=P.stp;P.stp*=Math.pow(.0006,dt);if(Math.abs(P.stp)<8)P.stp=0}
 if(P.dash>0){const q=P.dash/.18;P.dash-=dt;vx=P.df*(430+380*q);P.mx=P.df*(dir===P.df?sp:90)}else if(P.lungeT>0||P.lunge&&P.air)vx=P.lunge;else P.lunge=0;
 if(P.dash<=0&&I.r-I.l&&P.atk<=.1&&P.stun<=0&&P.skT<=0)P.f=I.r?1:-1;
 if(P.kb){vx+=P.kb;P.kb*=Math.pow(.001,dt);if(Math.abs(P.kb)<8)P.kb=0}
 P.vx=vx;moveX(P,vx*dt);P.walk=(P.walk||0)+Math.abs(vx)*dt;
 if(P.dash<=0)P.vy=Math.min(940,P.vy+1800*dt*(I.jump&&Math.abs(P.vy)<85?.55:P.vy>0?1.16:1));
 if(P.air&&P.vy>0&&!(P.drop>0)&&P.vy<520){const l=floorAt(P.x,P.y-9);if(l<P.y&&P.y-l<9)P.y=l} // chạm mép bục trong gang tấc thì cho đứng lên
 const g=floorAt(P.x,P.y,P.drop>0);P.y+=P.vy*dt;
 if(P.y>=g&&P.vy>=0){if(P.air&&P.vy>220){Snd.play(P.vy>520?'land':'step',null,P.vy>520?1:1.6);em('dust',P.x,g-2,P.vy>520?8:4,{c:'#a89c8a',a:-Math.PI/2,s:1.5,v:P.vy*.18,dr:3,d:.6,r:9,w:8})}P.jh=0;P.y=g;P.vy=0;if(P.air){P.air=0;P.lunge=P.lungeT>0?P.lunge:0;P.dn=1+(S.nodes.dash?1:0)}}else if(P.y<g-2){if(!P.air&&P.vy>=0&&!(P.drop>0))P.coy=.1;P.air=1}
 if(I.atk||BF.atk>0)attack();
 if(!P.air&&P.y>0){P.gt=(P.gt||0)+dt;const bad=traps.some(t=>['gai','sap'].includes(t.k)&&P.x>t.x-26&&P.x<t.x+(t.w||60)+26);if(P.gt>.5&&!bad){P.gt=0;safe.push({x:P.x,y:P.y});if(safe.length>3)safe.shift()}}else P.gt=0;
}
let lockCtl=0;
// lúc nào thì làm được ngay, chưa được thì lệnh nằm chờ trong BF
const skOK=()=>P.skT<=0&&P.stun<=0&&!P.heal&&!P.drink,ACT={dash,parry,jump,swap,ult,A:()=>skill(0),B:()=>skill(1)},CAN={dash:()=>P.stun<=0&&P.dn>0&&!P.drink&&P.dash<=.03,parry:()=>P.pcd<=0&&P.stun<=0&&P.dash<=0&&!P.heal,jump:()=>P.stun<=0&&!P.heal&&P.root<=0&&(!P.air||P.coy>0||P.dj&&S.nodes.nhay),A:skOK,B:skOK,ult:()=>P.stun<=0,swap:()=>P.dash<=0};
const press=k=>{if(CAN[k]())ACT[k]();else BF[k]=.17};
onRelease=k=>{if(k==='jump'&&P.jh&&P.vy<-240){P.vy*=.45;P.jh=0}};
