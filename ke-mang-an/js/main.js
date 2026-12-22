// ===== VÒNG LẶP CHÍNH =====
let TOUCH=false,running=false,last=0,acc=0,titleT=0;cv=$('#c');g=cv.getContext('2d');
function size(){DPR=Math.min(2,devicePixelRatio||1);const b=$('#stage').getBoundingClientRect(),w=Math.max(200,b.width),h=Math.max(150,b.height),q=Math.min(DPR,1600/w);cv.width=w*q|0;cv.height=h*q|0;const a=w/h;cam.h=a<1.1?430:a>2?345:390;cam.w=cam.h*a;if(cam.w>960){cam.w=960;cam.h=960/a}if(R)buildRoomArt()}
addEventListener('resize',size);
function camera(dt){let tx=P.x+P.f*34,ty=P.y-cam.h*.2;if(lock&&R.boss){const e=en.find(e=>!e.gone&&e.aggro&&e.kind!=='q');if(e)tx=lerp(P.x,e.x,.35)}
 tx=R.w<=cam.w?R.w/2:cl(tx,cam.w/2,R.w-cam.w/2);ty=R.h<=cam.h?R.h-cam.h/2:cl(ty,cam.h/2,R.h-cam.h/2);const k=1-Math.pow(.002,dt);cam.x=lerp(cam.x,tx,k);cam.y=lerp(cam.y,ty,k);if(R.w<=cam.w)cam.x=R.w/2}
function step(dt0){let dt=dt0;if(hitstop>0){hitstop-=dt0;return}if(slowmo>0){slowmo-=dt0;dt*=.35}
 T+=dt;S.time+=dt;for(let i=0;i<timers.length;i++)if(timers[i].t<=T){const f=timers.splice(i--,1)[0].fn;f()}
 updP(dt);for(const e of en)upE(e,dt);en=en.filter(e=>!e.gone);upWorld(dt);
 for(const p of parts){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}parts=parts.filter(p=>p.t<p.d);if(parts.length>260)parts.splice(0,parts.length-260);for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);shake=Math.max(0,shake-dt0*24);camera(dt0)}
onPress=k=>{if(!running){if(k==='jump'&&!$('#menu').classList.contains('show'))$('#bcont').hidden?$('#bnew').click():$('#bcont').click();return}
 if(UI.tl){if(['use','jump','pause'].includes(k))UI.next();return}if(uiOpen){if((k==='pause'||k==='map')&&!UI.force)UI.close();return}if(k==='pause'||k==='map'){UI.pause();return}if(P.dead||lockCtl)return;
 ({jump,dash,parry,swap,ult,binh,use,A:()=>skill(0),B:()=>skill(1)}[k]||(()=>{}))()};
cv.addEventListener('mousedown',e=>{Snd.init();cv.focus();if(UI.tl||uiOpen)return;if(e.button===0)I.atk=1;if(e.button===2)onPress('parry')});addEventListener('mouseup',e=>{if(e.button===0)I.atk=0});addEventListener('contextmenu',e=>e.preventDefault());$('#talk').onclick=()=>UI.next();$('#mbtn').onclick=()=>UI.pause();
// nút cảm ứng: vị trí tính từ mép phải/trái và đáy
const PAD=[['◀','l',{l:8,b:34},1],['▶','r',{l:72,b:34},1],['▼','d',{l:40,b:102},1],['Đánh','atk',{r:14,b:26,big:1},1],['Nhảy','jump',{r:104,b:18}],['Lướt','dash',{r:98,b:88}],['Đỡ','parry',{r:20,b:116}],['Chiêu A','A',{r:166,b:34}],['Chiêu B','B',{r:162,b:104}],['Đổi','swap',{r:86,b:156}],['Ult','ult',{r:20,b:184}],['Hồi','heal',{l:8,b:172},1],['Bình','binh',{l:78,b:172}],['Dùng','use',{l:150,b:172}]];
function touchOn(){if(TOUCH)return;TOUCH=true;document.body.classList.add('touch');const p=$('#pad');for(const[n,k,o,h]of PAD){const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-label',{l:'Sang trái',r:'Sang phải',d:'Xuống'}[k]||n);if(o.big)b.className='big';for(const s of['l','r'])if(o[s]!=null)b.style[s==='l'?'left':'right']=`calc(${o[s]}px + env(safe-area-inset-${s==='l'?'left':'right'}))`;b.style.bottom=o.b+'px';
  const dn=e=>{e.preventDefault();Snd.init();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(x){}if(h)I[k]=1;else onPress(k)},up=()=>{b.classList.remove('on');if(h)I[k]=0};b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);p.append(b)}size()}
if(matchMedia('(pointer:coarse)').matches)touchOn();addEventListener('touchstart',touchOn,{once:true,passive:true});
function start(){running=true;$('#title').classList.remove('show');$('#hud').hidden=false;Snd.init();resetP();P.hp=mxHP();P.en=mxE();enter(S.cp.r,S.cp.x,S.cp.y);P.hp=mxHP();cv.focus()}
function newGame(){S=NEW();P.no=0;P.wi=0;P.binh=2;UI.boss(null);start();UI.talk(TALK.mo,()=>UI.pickStart())}
$('#bnew').onclick=()=>newGame();$('#bcont').onclick=()=>{S=loadSave()||S;if(!S.pair.length){newGame();return}start()};$('#bhelp').onclick=()=>UI.pause();
function frame(ms){const dt=Math.min(.05,(ms-last)/1000||0);last=ms;pollPad();
 if(running){if(!uiOpen){acc+=dt;while(acc>=1/60){step(1/60);acc-=1/60}}else{T+=0}UI.hud();render()}
 else{T+=dt;titleT+=dt;cam.x=lerp(cam.x,640+Math.sin(titleT*.12)*120,.02);camera0();render()}
 if(!window.__hold)requestAnimationFrame(frame)}
function camera0(){cam.y=R.h-cam.h/2;cam.x=cl(cam.x,cam.w/2,R.w-cam.w/2)}
// màn chờ: phòng ngai vàng phía sau tiêu đề
function boot(d){const s=(d&&d.S)||loadSave();if(s&&s.pair&&s.pair.length){S=s;$('#bcont').hidden=false}const keep=S;S=NEW();S.pair=['kiem'];S.own.kiem=1;S.f.auTalk=0;size();const sv=save;R=ROOMS.ngai;rid='ngai';P.x=1000;P.y=flY();P.f=-1;P.anim='idle';en=[spawn('aurelian',740)];en[0].f=1;UI.bossE=null;buildRoomArt();S=Object.assign(NEW(),{pair:['kiem']});window.__keep=keep;last=performance.now();
 if(d&&d.S&&d.run&&d.S.pair.length){S=d.S;start()}else{const o=$('#bcont').onclick;S.pair=['kiem']}requestAnimationFrame(frame)}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({S:running?S:null,run:running}));if(hot&&hot.ready)hot.ready(boot);else boot((hot&&hot.data)||null);
document.fonts&&document.fonts.ready.then(()=>{});
