// ===== LÕI: tiện ích, âm thanh, điều khiển, trạng thái =====
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],TAU=Math.PI*2;
const $=s=>document.querySelector(s);
let T=0,timers=[],hitstop=0,shake=0,slowmo=0;
const after=(t,fn)=>timers.push({t:T+t,fn});
// --- âm thanh tổng hợp: giữ tiếng gọn, không ồm ---
const Snd={ctx:null,on:true,
 init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A();this.out=this.ctx.createGain();this.out.gain.value=.5;const c=this.ctx.createDynamicsCompressor();this.out.connect(c);c.connect(this.ctx.destination);
  const n=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=n},
 tone(f,d,v=.2,type='sine',f2,at=0){if(!this.ctx||!this.on)return;const c=this.ctx,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(this.out);o.start(t);o.stop(t+d+.02)},
 noise(d,v,f,q=1,f2,type='bandpass'){if(!this.ctx||!this.on)return;const c=this.ctx,t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(this.out);s.start(t,Math.random()*.5);s.stop(t+d)},
 play(k){switch(k){
  case'swing':this.noise(.13,.16,1400,1.2,3200);break;case'heavy':this.noise(.22,.22,700,1,1800);break;
  case'hit':this.noise(.08,.32,2200,.8,700);this.tone(210,.09,.16,'triangle',110);break;case'kill':this.noise(.25,.26,1500,.7,300);this.tone(330,.25,.12,'triangle',120);break;
  case'parry':this.tone(1760,.5,.18,'sine');this.tone(2637,.4,.12,'sine');this.noise(.05,.3,5200,1);break;
  case'break':for(let i=0;i<4;i++)this.tone(900+i*430,.35,.09,'triangle',400,i*.03);this.tone(140,.5,.3,'sine',70);break;
  case'hurt':this.tone(240,.18,.22,'triangle',90);this.noise(.12,.2,800,1,300);break;case'dash':this.noise(.16,.14,900,.8,2600);break;case'jump':this.tone(300,.09,.05,'sine',460);break;
  case'swap':this.tone(620,.12,.1,'triangle',930);this.noise(.07,.12,4200,2);break;
  case'bell':for(const[h,v]of[[1,.2],[2.01,.12],[2.76,.09],[5.4,.04]])this.tone(392*h,2.6,v,'sine');break;case'bellOff':for(const[h,v]of[[.94,.18],[1.95,.1]])this.tone(392*h,2,v,'sine',360*h);break;
  case'react':this.tone(523,.18,.14,'triangle',784);this.tone(1046,.35,.12,'sine',700,.08);this.noise(.3,.2,1800,.8,500);break;case'inf':this.tone(700,.14,.08,'sine',1050);break;
  case'ult':this.noise(.6,.34,500,.6,2600);this.tone(196,.7,.24,'triangle',392);break;case'heal':this.tone(440,.5,.1,'sine',660);this.tone(660,.5,.08,'sine',880,.12);break;
  case'gold':this.tone(1318,.09,.06,'triangle');this.tone(1760,.1,.05,'triangle',0,.05);break;case'warnP':this.tone(1244,.12,.09,'sine');break;case'warnN':this.tone(330,.16,.13,'square',300);break;case'warnQ':this.tone(494,.25,.1,'sine',620);break;case'warnB':this.tone(587,.2,.1,'triangle',440);break;
  case'open':this.tone(261,.4,.13,'triangle');this.tone(392,.5,.12,'triangle',0,.12);this.tone(523,.7,.12,'triangle',0,.24);break;case'arrow':this.noise(.12,.13,3000,2,1500);break;case'ui':this.tone(880,.05,.05,'sine');break}}};
// --- điều khiển ---
const K={},I={l:0,r:0,d:0,atk:0,heal:0};
const MAP={a:'l',arrowleft:'l',d:'r',arrowright:'r',s:'d',arrowdown:'d',j:'atk',h:'heal'};
const PRESS={' ':'jump',w:'jump',arrowup:'jump',shift:'dash',l:'dash',k:'parry',q:'A',u:'A',e:'B',i:'B',r:'ult',o:'ult',tab:'swap',c:'binh',f:'use',enter:'use',m:'map',escape:'pause',p:'pause'};
let onPress=()=>{},uiOpen=false;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(uiOpen&&!['escape','p','m',' ','enter','f'].includes(k))return;if([' ','tab','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&!uiOpen)e.preventDefault();if(e.repeat)return;Snd.init();if(MAP[k])I[MAP[k]]=1;if(PRESS[k]){if(uiOpen&&e.target.tagName==='BUTTON'&&(k===' '||k==='enter'))return;onPress(PRESS[k])}});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(MAP[k])I[MAP[k]]=0});
addEventListener('blur',()=>{for(const k in I)I[k]=0});
const padPrev=[];
function pollPad(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x);if(!p)return;const b=i=>p.buttons[i]&&p.buttons[i].pressed,ax=p.axes[0]||0;
 if(p.used||Math.abs(ax)>.3||p.buttons.some(x=>x.pressed))pollPad.on=1;if(!pollPad.on)return;
 I.l=ax<-.3||b(14)?1:0;I.r=ax>.3||b(15)?1:0;I.d=(p.axes[1]||0)>.5||b(13)?1:0;I.atk=b(2)?1:0;I.heal=b(3)?1:0;
 const m={0:'jump',1:'dash',4:'parry',5:'A',7:'B',6:'swap',11:'binh',12:'use',9:'pause',8:'map'};
 for(const i in m){const v=b(i);if(v&&!padPrev[i]){if((i==5&&b(7))||(i==7&&b(5)))onPress('ult');else onPress(m[i])}padPrev[i]=v}}
// --- trạng thái lưu ---
const NEW=()=>({v:1,gold:0,bank:0,an:0,seal:0,st:{STR:5,DEX:5,VIT:5,DEF:5,POT:5,WIL:5,LUK:5},own:{},lv:{},pair:[],nodes:{},relic:{},eq:[],f:{},bells:{},cp:{r:'dai',x:300},deaths:0,sins:0,tha:0,huy:0,shades:[],seen:{},time:0,parry:0,react:0,trial:0});
let S=NEW();const SK='kma-web-1';
function save(){try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SK));if(s&&s.v===1)return Object.assign(NEW(),s)}catch(e){}return null}
const Sc=v=>(Math.min(v,20)*3+cl(v-20,0,20)*1.5+Math.max(0,v-40)*.75)/100;
const has=r=>S.eq.includes(r),lvOf=w=>S.lv[w]||1,tier=w=>Math.min(6,lvOf(w)/5|0),capLv=()=>S.f.aurelian?10:5,notMax=()=>3+(S.f.aurelian?1:0);
const mxHP=()=>Math.round((100+12*S.st.VIT)*(1-.04*S.an)),mxE=()=>50+4*S.st.WIL,defR=()=>Math.min(.6,S.st.DEF/(S.st.DEF+80));
const wBase=w=>w.dmg*(1+.01*(lvOf(w.id)-1))*(1+.7*Sc(S.st[w.m])+.3*Sc(S.st[w.s]));
const statCost=k=>Math.round(40*Math.pow(1.07,S.st[k]-5)),lvCost=n=>Math.round(100*Math.pow(1.12,n-1));
const anTong=()=>S.deaths+2*S.sins;
