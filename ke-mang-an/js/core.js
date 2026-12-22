// ===== LÕI: tiện ích, âm thanh, điều khiển, trạng thái =====
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],TAU=Math.PI*2;
const $=s=>document.querySelector(s);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
let T=0,timers=[],hitstop=0,shake=0,slowmo=0;
const after=(t,fn)=>timers.push({t:T+t,fn});
// --- điều khiển ---
const K={},I={l:0,r:0,d:0,atk:0,heal:0,jump:0};
const MAP={a:'l',arrowleft:'l',d:'r',arrowright:'r',s:'d',arrowdown:'d',j:'atk',h:'heal'};
const PRESS={' ':'jump',w:'jump',arrowup:'jump',shift:'dash',l:'dash',k:'parry',q:'A',u:'A',e:'B',i:'B',r:'ult',o:'ult',tab:'swap',c:'binh',f:'use',enter:'use',m:'map',escape:'pause',p:'pause'};
let onPress=()=>{},onRelease=()=>{},uiOpen=false;
// nhớ lệnh bấm sớm: giữ 0,16 giây, tới lúc làm được thì làm ngay
const BF={};const tapAtk=()=>{I.atk=1;BF.atk=.16};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(uiOpen&&!['escape','p','m',' ','enter','f'].includes(k))return;if([' ','tab','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&!uiOpen)e.preventDefault();if(e.repeat)return;Snd.init();if(MAP[k]){I[MAP[k]]=1;if(MAP[k]==='atk')BF.atk=.16}if(PRESS[k]==='jump')I.jump=1;if(PRESS[k]){if(uiOpen&&e.target.tagName==='BUTTON'&&(k===' '||k==='enter'))return;onPress(PRESS[k])}});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(MAP[k])I[MAP[k]]=0;if(PRESS[k]==='jump'){I.jump=0;onRelease('jump')}});
addEventListener('blur',()=>{for(const k in I)I[k]=0});
const padPrev=[];
function pollPad(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x);if(!p)return;const b=i=>p.buttons[i]&&p.buttons[i].pressed,ax=p.axes[0]||0;
 if(p.used||Math.abs(ax)>.3||p.buttons.some(x=>x.pressed))pollPad.on=1;if(!pollPad.on)return;
 I.l=ax<-.3||b(14)?1:0;I.r=ax>.3||b(15)?1:0;I.d=(p.axes[1]||0)>.5||b(13)?1:0;if(b(2)&&!I.atk)BF.atk=.16;I.atk=b(2)?1:0;I.heal=b(3)?1:0;if(I.jump&&!b(0))onRelease('jump');I.jump=b(0)?1:0;pollPad.p=p;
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

const rumble=(d,a)=>{try{const p=pollPad.p;if(pollPad.on&&p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:d,strongMagnitude:a,weakMagnitude:a}).catch(()=>{});else if(typeof TOUCH!=='undefined'&&TOUCH&&navigator.vibrate)navigator.vibrate(d*.4|0)}catch(e){}};
