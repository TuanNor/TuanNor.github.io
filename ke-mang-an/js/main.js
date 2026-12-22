// ===== VÒNG LẶP CHÍNH =====
let TOUCH=false,running=false,last=0,acc=0,titleT=0;cv=$('#c');g=cv.getContext('2d');
function size(){DPR=Math.min(OPT.q>=1?2:OPT.q>0?1.4:1,devicePixelRatio||1);const b=$('#stage').getBoundingClientRect(),w=Math.max(200,b.width),h=Math.max(150,b.height),q=Math.min(DPR,(OPT.q>=1?1600:1280)/w);cv.width=w*q|0;cv.height=h*q|0;const a=w/h;cam.h=a<1.1?400:a>2?320:350;cam.w=cam.h*a;if(cam.w>860){cam.w=860;cam.h=860/a}if(R)buildRoomArt()}
addEventListener('resize',size);
// máy quay: nhìn trước theo hướng chạy, chỉ theo trục dọc khi đã đứng lên bục mới
function camera(dt){const k=r=>1-Math.exp(-r*dt);cam.la=lerp(cam.la||0,P.f*40+cl(P.vx*.13,-46,46),k(3.4));if(!P.air||cam.gy==null||P.y>cam.gy)cam.gy=P.y;else if(P.y<cam.gy-104)cam.gy=P.y+104;let tx=P.x+cam.la,ty=cam.gy-cam.h*.2;if(lock&&R.boss){const e=en.find(e=>!e.gone&&e.aggro&&e.kind!=='q');if(e)tx=lerp(P.x,e.x,.35)+cam.la*.3}
 tx=R.w<=cam.w?R.w/2:cl(tx,cam.w/2,R.w-cam.w/2);ty=R.h<=cam.h?R.h-cam.h/2:cl(ty,cam.h/2,R.h-cam.h/2);cam.x=lerp(cam.x,tx,k(8));cam.y=lerp(cam.y,ty,k(6));if(R.w<=cam.w)cam.x=R.w/2;cam.k=Math.max(0,(cam.k||0)*Math.exp(-7*dt)-.002*dt)}
// nối mượt giữa hai bước vật lý, để màn 60, 90, 120 hay 144 Hz đều trơn
const movers=()=>[P,cam,...en,...shots];
function keepPrev(){for(const o of movers()){o._x=o.x;o._y=o.y}}
function between(a,fn){const l=[];for(const o of movers())if(o._x!=null&&Math.abs(o.x-o._x)<46&&Math.abs(o.y-o._y)<46){l.push([o,o.x,o.y]);o.x=lerp(o._x,o.x,a);o.y=lerp(o._y,o.y,a)}fn();for(const[o,x,y]of l){o.x=x;o.y=y}}
function step(dt0){let dt=dt0;keepPrev();if(hitstop>0){hitstop-=dt0;if(shake>0)shake=Math.max(0,shake-dt0*10);return}if(slowmo>0){slowmo-=dt0;dt*=.35}
 T+=dt;S.time+=dt;for(let i=0;i<timers.length;i++)if(timers[i].t<=T){const f=timers.splice(i--,1)[0].fn;f()}
 updP(dt);for(const e of en)upE(e,dt);en=en.filter(e=>!e.gone);upWorld(dt);
 upVfx(dt);upParts(dt);for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);shake=Math.max(0,shake-dt0*24);camera(dt0)}
onPress=k=>{if(!running){if(k==='jump'&&!$('#menu').classList.contains('show'))$('#bcont').hidden?$('#bnew').click():$('#bcont').click();return}
 if(UI.tl){if(['use','jump','pause'].includes(k))UI.next();return}if(uiOpen){if((k==='pause'||k==='map')&&!UI.force)UI.close();return}if(k==='pause'||k==='map'){UI.pause();return}if(P.dead||lockCtl)return;
 if(CAN[k])press(k);else if(k==='binh')binh();else if(k==='use')use()};
cv.addEventListener('mousedown',e=>{Snd.init();cv.focus();if(UI.tl||uiOpen)return;if(e.button===0)tapAtk();if(e.button===2)onPress('parry')});addEventListener('mouseup',e=>{if(e.button===0)I.atk=0});addEventListener('contextmenu',e=>e.preventDefault());$('#talk').onclick=()=>UI.next();$('#mbtn').onclick=()=>UI.pause();
// nút cảm ứng: vị trí tính từ mép phải/trái và đáy
const PAD=[['Đánh','atk',{r:14,b:26,big:1},1],['Nhảy','jump',{r:104,b:18}],['Lướt','dash',{r:98,b:88}],['Đỡ','parry',{r:20,b:116}],['Chiêu A','A',{r:166,b:34}],['Chiêu B','B',{r:162,b:104}],['Đổi','swap',{r:86,b:156}],['Ult','ult',{r:20,b:184}],['Hồi','heal',{l:8,b:172},1],['Bình','binh',{l:78,b:172}],['Dùng','use',{l:150,b:172}]];
function touchOn(){if(TOUCH)return;TOUCH=true;document.body.classList.add('touch');const p=$('#pad');for(const[n,k,o,h]of PAD){const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-label',{l:'Sang trái',r:'Sang phải',d:'Xuống'}[k]||n);if(o.big)b.className='big';for(const s of['l','r'])if(o[s]!=null)b.style[s==='l'?'left':'right']=`calc(${o[s]}px + env(safe-area-inset-${s==='l'?'left':'right'}))`;b.style.bottom=o.b+'px';if(k==='use')b.id='puse';
  const dn=e=>{e.preventDefault();Snd.init();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(x){}if(k==='atk')tapAtk();else if(h)I[k]=1;else{if(k==='jump')I.jump=1;onPress(k)}},up=()=>{b.classList.remove('on');if(h)I[k]=0;if(k==='jump'){I.jump=0;onRelease('jump')}};b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);p.append(b)}
 const st=document.createElement('div');st.id='stick';st.innerHTML='<i></i>';st.setAttribute('aria-label','Cần di chuyển');p.append(st);const kn=st.firstChild;let id=null;
 const mv=e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;I.l=x<-.2?1:0;I.r=x>.2?1:0;I.d=y>.55&&Math.abs(x)<.75?1:0;const m=Math.max(1,Math.hypot(x,y)/.62);kn.style.transform=`translate(${x/m*50}px,${y/m*50}px)`},end=()=>{id=null;I.l=I.r=I.d=0;kn.style.transform=''};
 st.addEventListener('pointerdown',e=>{e.preventDefault();Snd.init();id=e.pointerId;try{st.setPointerCapture(id)}catch(x){}mv(e)});st.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);size()}
if(matchMedia('(pointer:coarse)').matches)touchOn();addEventListener('touchstart',touchOn,{once:true,passive:true});
function start(){running=true;$('#title').classList.remove('show');$('#hud').hidden=false;Snd.init();resetP();P.hp=mxHP();P.en=mxE();enter(S.cp.r,S.cp.x,S.cp.y);P.hp=mxHP();cv.focus()}
function newGame(){S=NEW();P.no=0;P.wi=0;P.binh=2;UI.boss(null);start();UI.talk(TALK.mo,()=>UI.pickStart())}
$('#bnew').onclick=()=>newGame();$('#bcont').onclick=()=>{S=loadSave()||S;if(!S.pair.length){newGame();return}start()};$('#bhelp').onclick=()=>UI.pause();
let slow=0,fast=0;
function frame(ms){const raw=(ms-last)/1000||0,dt=Math.min(.05,raw);last=ms;pollPad();RDT=uiOpen&&running?0:dt;
 if(raw>.024&&raw<.2)slow++;else slow=Math.max(0,slow-.5);if(slow>70&&OPT.q>0&&OPT.auto){OPT.q=OPT.q>=1?.5:0;slow=0;size()} // máy yếu thì tự bỏ lớp loé sáng và viền
 if(running){if(!uiOpen){acc+=dt;while(acc>=1/60){step(1/60);acc-=1/60}}if(hitstop>0)RDT=0;else if(slowmo>0)RDT*=.35;UI.hud();between(acc*60,render)}
 else{T+=dt;titleT+=dt;cam.x=cam.w<500?575:lerp(cam.x,640+Math.sin(titleT*.12)*120,.02);camera0();upParts(dt);if(Math.random()<.12)em('leaf',cam.x+rnd(-.5,.5)*cam.w,cam.y-cam.h*.4,1,{c:['#e9c768','#b98f3c'],v:14,g:40,d:5,r:2.6});render()}
 if(!window.__hold)requestAnimationFrame(frame)}
function camera0(){cam.y=R.h-cam.h/2;cam.x=cl(cam.x,cam.w/2,R.w-cam.w/2)}
// màn chờ: phòng ngai vàng phía sau tiêu đề
function boot(d){const s=(d&&d.S)||loadSave();if(s&&s.pair&&s.pair.length){S=s;$('#bcont').hidden=false}const keep=S;S=NEW();S.pair=['kiem'];S.own.kiem=1;S.f.auTalk=0;size();const sv=save;R=ROOMS.ngai;rid='ngai';P.x=1000;P.y=flY();P.f=-1;P.anim='idle';en=[spawn('aurelian',740)];en[0].f=1;UI.bossE=null;buildRoomArt();S=Object.assign(NEW(),{pair:['kiem']});window.__keep=keep;last=performance.now();
 if(d&&d.S&&d.run&&d.S.pair.length){S=d.S;start()}else{const o=$('#bcont').onclick;S.pair=['kiem']}requestAnimationFrame(frame)}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({S:running?S:null,run:running}));if(hot&&hot.ready)hot.ready(boot);else boot((hot&&hot.data)||null);
document.fonts&&document.fonts.ready.then(()=>{});
