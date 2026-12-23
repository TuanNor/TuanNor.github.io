// Bộ khung dùng chung: khung hình, chạm, âm thanh tổng hợp, hạt, chữ bay, vẽ nhân vật.
const K=(()=>{
const K={W:390,H:760,t:0,parts:[],pops:[],shakeV:0,muted:false,reduce:matchMedia('(prefers-reduced-motion:reduce)').matches};
const $=K.$=(s)=>document.querySelector(s);
K.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));K.lerp=(a,b,t)=>a+(b-a)*t;K.rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
K.pick=a=>a[Math.random()*a.length|0];K.shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
K.save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
K.load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
// ---- âm thanh
let ac,master;
const au=()=>{if(!ac){try{ac=new (window.AudioContext||webkitAudioContext)();master=ac.createGain();master.gain.value=K.muted?0:.9;const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination)}catch(e){}}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});return ac};
K.unlock=au;K.ac=()=>ac;K.out=()=>master;
K.tone=(f,d=.12,type='sine',v=.2,to=0,delay=0)=>{if(!ac||K.muted)return;const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.012,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(K.bus||master);o.start(t);o.stop(t+d+.03);return o};
let nb;K.noise=(d=.2,v=.2,f=1200,type='bandpass',delay=0,to=0,q=.8)=>{if(!ac||K.muted)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const t=ac.currentTime+delay,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(K.bus||master);s.start(t,Math.random());s.stop(t+d+.03)};
const scale=[0,2,4,7,9];K.up=(n,v=.16)=>{const s=scale[n%5]+12*Math.min(3,n/5|0);K.tone(392*2**(s/12),.16,'triangle',v);K.tone(784*2**(s/12),.1,'sine',v*.4)};
K.good=()=>[0,4,7,12].forEach((s,i)=>K.tone(523*2**(s/12),.22,'triangle',.16,0,i*.08));
K.bad=()=>[0,-2,-5].forEach((s,i)=>K.tone(330*2**(s/12),.24,'triangle',.15,0,i*.13));
K.click=()=>K.tone(520,.05,'triangle',.12,760);
K.buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
// ---- hiệu ứng
K.shake=v=>{if(!K.reduce)K.shakeV=Math.max(K.shakeV,v)};
K.burst=(x,y,n,cols,o={})=>{for(let i=0;i<n;i++){const a=K.rnd(6.28),s=K.rnd(40,o.sp||220);K.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(o.up||60),g:o.g??500,r:K.rnd(2,o.r||6),l:K.rnd(.35,o.l||.8),t:0,c:K.pick(cols),sq:o.sq})}if(K.parts.length>400)K.parts.splice(0,K.parts.length-400)};
K.pop=(x,y,s,c='#fff',size=24,o={})=>K.pops.push({x,y,s,c,size,t:0,l:o.l||.95,vy:o.vy??-46});
K.fx=(c,dt)=>{K.parts=K.parts.filter(p=>(p.t+=dt)<p.l);for(const p of K.parts){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=1-p.t/p.l;c.fillStyle=p.c;if(p.sq){c.save();c.translate(p.x,p.y);c.rotate(p.t*9+p.r);c.fillRect(-p.r,-p.r/2,p.r*2,p.r);c.restore()}else{c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}}c.globalAlpha=1;
 K.pops=K.pops.filter(p=>(p.t+=dt)<p.l);for(const p of K.pops){p.y+=p.vy*dt;const k=Math.min(1,p.t*9),s=k<1?k*1.25:1+Math.max(0,.25-(p.t-.11)*2);c.save();c.translate(p.x,p.y);c.scale(s,s);c.globalAlpha=Math.min(1,(p.l-p.t)*4);K.text(c,p.s,0,0,p.size,p.c,{o:5});c.restore()}c.globalAlpha=1};
K.text=(c,s,x,y,size=18,col='#222',o={})=>{c.font=`${o.w||800} ${size}px ${K.font}`;c.textAlign=o.a||'center';c.textBaseline='middle';if(o.max){const w=c.measureText(s).width;if(w>o.max)c.font=`${o.w||800} ${size*o.max/w}px ${K.font}`}if(o.o){c.lineJoin='round';c.lineWidth=o.o;c.strokeStyle=o.oc||K.ink;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
K.wrap=(c,s,x,y,w,size,col,lh=1.25,o={})=>{c.font=`${o.w||700} ${size}px ${K.font}`;const out=[];let l='';for(const a of s.split(' ')){const n=l?l+' '+a:a;if(c.measureText(n).width>w&&l){out.push(l);l=a}else l=n}out.push(l);const y0=o.top?y:y-(out.length-1)*size*lh/2;out.forEach((t,i)=>K.text(c,t,x,y0+i*size*lh,size,col,o));return out.length};
K.rr=(c,x,y,w,h,r,f,s,lw=3)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.lineWidth=lw;c.strokeStyle=s;c.stroke()}};
// ---- giao diện
K.ui=html=>{const u=$('#ui');u.innerHTML=html;return u};
K.on=(sel,f)=>document.querySelectorAll('#ui '+sel).forEach(b=>b.addEventListener('click',e=>{K.unlock();K.click();f(b.dataset.v,b)}));
const ic={on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/></svg>',off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>',home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5L12 4l8 7.5M6.5 10v9.5h11V10"/></svg>'};
K.start=g=>{K.g=g;K.font=g.font;K.ink=g.ink||'#2b2233';const st=$('#stage'),cv=$('#cv'),c=cv.getContext('2d');let sc=1,first=true;
 const fit=()=>{const vw=innerWidth,vh=innerHeight;K.H=Math.round(K.clamp(K.W*vh/vw,660,844));sc=Math.min(vw/K.W,vh/K.H);st.style.height=K.H+'px';st.style.transform=`scale(${sc}) translate(-50%,-50%)`;const d=Math.min(2,(devicePixelRatio||1)*sc);cv.width=K.W*d;cv.height=K.H*d;c.setTransform(d,0,0,d,0,0);K.d=d;LY.clear();SP.clear();g.resize&&g.resize()};
 fit();addEventListener('resize',fit);
 K.muted=K.load('kit-mute',false);const m=$('#mute'),sm=()=>{m.innerHTML=K.muted?ic.off:ic.on;m.setAttribute('aria-label',K.muted?'Bật tiếng':'Tắt tiếng')};sm();m.onclick=()=>{K.muted=!K.muted;K.save('kit-mute',K.muted);K.unlock();if(master)master.gain.value=K.muted?0:.9;sm()};
 const hb=$('#home');hb.innerHTML=ic.home;hb.onclick=()=>{K.click();g.home()};
 const P=e=>{const r=st.getBoundingClientRect();return{x:(e.clientX-r.left)/sc,y:(e.clientY-r.top)/sc,id:e.pointerId}};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();K.unlock();try{cv.setPointerCapture(e.pointerId)}catch(_){}g.down&&g.down(P(e))});
 cv.addEventListener('pointermove',e=>{g.move&&g.move(P(e))});
 const up=e=>{g.up&&g.up(P(e))};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 K.step=dt=>{K.t+=dt;g.update(dt);if(K.nodraw){K.pops=[];K.parts=[];return}c.setTransform(K.d,0,0,K.d,0,0);c.save();if(K.shakeV>.2){c.translate(K.rnd(-1,1)*K.shakeV,K.rnd(-1,1)*K.shakeV);K.shakeV*=Math.pow(.002,dt)}g.draw(c,dt);K.fx(c,dt);c.restore()};
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume().catch(()=>{});if(document.hidden&&g.hide)g.hide()});document.fonts&&document.fonts.ready.then(()=>{LY.clear()});
 let last=performance.now();const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(!K.manual)K.step(dt);requestAnimationFrame(loop)};
 g.home();requestAnimationFrame(loop)};
// ---- lớp nền: vẽ một lần rồi dán lại, chỉ vẽ lại khi khóa đổi
const LY=new Map(),SP=new Map();
K.layer=(c,id,key,draw,o={})=>{const{x=0,y=0,w=K.W,h=K.H}=o,q=Math.min(2,Math.max(1,K.d));let L=LY.get(id);if(!L){L={cv:document.createElement('canvas')};L.cv.width=w*q;L.cv.height=h*q;LY.set(id,L)}if(L.key!==key){L.key=key;const b=L.cv.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,L.cv.width,L.cv.height);b.setTransform(q,0,0,q,-x*q,-y*q);draw(b)}c.drawImage(L.cv,x,y,w,h)};
K.vig=(c,col='20,10,30',a=.3)=>K.layer(c,'vig',col+a,b=>{const g=b.createRadialGradient(195,K.H*.46,K.H*.3,195,K.H*.5,K.H*.72);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${a})`);b.fillStyle=g;b.fillRect(0,0,390,K.H)});
K.hand=(c,x,y,press=0)=>{c.save();c.translate(x,y);c.rotate(-.35);c.scale(1-press*.1,1-press*.1);c.lineWidth=3;c.lineJoin='round';c.strokeStyle=K.ink;c.fillStyle='#fff';c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(0,-7,6,2);c.lineTo(7,24);c.quadraticCurveTo(26,24,26,38);c.lineTo(23,60);c.lineTo(-6,60);c.quadraticCurveTo(-20,46,-19,36);c.quadraticCurveTo(-14,32,-7,40);c.closePath();c.fill();c.stroke();if(press){c.globalAlpha=press;c.beginPath();c.arc(0,-2,16,0,7);c.stroke()}c.restore()};
// ---- vẽ nhân vật (chân dung nửa người). s=1 thì đầu rộng khoảng 44
const person0=(c,o)=>{const ink=K.ink,{x=0,y=0,s=1,skin='#f3c49b',hair='#2d2430',style='short',shirt='#4a90d9',acc='',mood='smile',look=0,body=true,flip=1}=o;
 const lw=2.6;c.save();c.translate(x,y);c.scale(s*flip,s);c.lineWidth=lw;c.strokeStyle=ink;c.lineJoin=c.lineCap='round';
 const F=(f,st=1)=>{c.fillStyle=f;c.fill();if(st)c.stroke()},B=()=>c.beginPath();
 if(style==='long'||style==='bob'){B();const L=style==='long'?34:19;c.moveTo(-24,-6);c.quadraticCurveTo(-28,L-6,-22,L);c.lineTo(22,L);c.quadraticCurveTo(28,L-6,24,-6);F(hair)}
 if(style==='bun'){B();c.arc(0,-28,10,0,7);F(hair)}
 if(style==='tail'){B();c.ellipse(24,-6,8,17,-.5,0,7);F(hair)}
 if(body){B();c.moveTo(-24,48);c.quadraticCurveTo(-25,24,-9,21);c.lineTo(9,21);c.quadraticCurveTo(25,24,24,48);c.closePath();F(shirt);c.save();c.clip();c.fillStyle='rgba(30,16,46,.16)';c.beginPath();c.ellipse(19,42,17,26,.2,0,7);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(-15,33,5,11,.35,0,7);c.fill();c.fillStyle='rgba(30,16,46,.18)';c.fillRect(-26,18,52,7);c.restore();B();c.moveTo(-7,19);c.quadraticCurveTo(0,30,7,19);F(skin)}
 B();c.ellipse(-22,2,5,6,0,0,7);F(skin);B();c.ellipse(22,2,5,6,0,0,7);F(skin);
 B();c.moveTo(-21,-4);c.bezierCurveTo(-23,-32,23,-32,21,-4);c.bezierCurveTo(22,14,12,23,0,23);c.bezierCurveTo(-12,23,-22,14,-21,-4);F(skin);c.save();c.clip();c.fillStyle='rgba(120,40,60,.15)';c.beginPath();c.moveTo(30,-30);c.quadraticCurveTo(8,4,10,30);c.lineTo(30,30);c.fill();c.fillStyle='rgba(120,40,60,.12)';c.beginPath();c.ellipse(0,-14,24,8,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(-12,13,6,5,.4,0,7);c.fill();c.restore();
 c.globalAlpha=.32;B();c.ellipse(-13,8,5,3,0,0,7);c.ellipse(13,8,5,3,0,0,7);F(mood==='sick'?'#4fae5a':'#f0655a',0);c.globalAlpha=1;
 // tóc
 const cap=f=>{B();c.moveTo(-22,-3);c.bezierCurveTo(-27,-36,27,-36,22,-3);f();c.closePath();F(hair);shine()};const shine=()=>{c.save();c.clip();c.strokeStyle='rgba(255,255,255,.26)';c.lineWidth=4;c.beginPath();c.arc(-1,-7,17,3.7,4.7);c.stroke();c.fillStyle='rgba(20,8,30,.2)';c.beginPath();c.ellipse(20,-12,9,20,.2,0,7);c.fill();c.restore();c.strokeStyle=ink;c.lineWidth=lw};
 if(style==='short')cap(()=>{c.quadraticCurveTo(18,-14,8,-14);c.quadraticCurveTo(-4,-10,-14,-15);c.quadraticCurveTo(-20,-12,-22,-3)});
 if(style==='spiky'){B();c.moveTo(-22,-4);for(const[a,b]of[[-27,-20],[-17,-19],[-15,-34],[-5,-25],[3,-38],[9,-25],[20,-31],[19,-18],[27,-17],[22,-4]])c.lineTo(a,b);c.quadraticCurveTo(12,-16,0,-13);c.quadraticCurveTo(-14,-16,-22,-4);F(hair);shine()}
 if(style==='bob'||style==='long'||style==='bun'||style==='tail')cap(()=>{c.quadraticCurveTo(16,-8,4,-17);c.quadraticCurveTo(-10,-8,-22,-3)});
 if(style==='curly'){B();for(const[a,b,r]of[[-19,-10,8],[-15,-21,9],[-4,-27,10],[8,-26,10],[18,-18,9],[20,-8,7]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.stroke();F(hair,0)}
 if(style==='bald'){B();c.moveTo(-6,-24);c.quadraticCurveTo(0,-33,7,-27);c.stroke();B();c.moveTo(-21,0);c.quadraticCurveTo(-26,-10,-19,-13);c.quadraticCurveTo(-17,-5,-21,0);c.moveTo(21,0);c.quadraticCurveTo(26,-10,19,-13);c.quadraticCurveTo(17,-5,21,0);F(hair)}
 if(style==='baby'){B();c.moveTo(0,-25);c.bezierCurveTo(-8,-40,10,-40,5,-30);c.stroke()}
 if(style==='nonla'){B();c.moveTo(-36,-10);c.lineTo(0,-40);c.lineTo(36,-10);c.quadraticCurveTo(0,-1,-36,-10);F('#f2dc9b');c.save();c.clip();c.fillStyle='rgba(160,100,30,.25)';c.beginPath();c.moveTo(0,-42);c.lineTo(40,-6);c.lineTo(10,-2);c.fill();c.restore();c.lineWidth=1.3;B();c.moveTo(-23,-20);c.quadraticCurveTo(0,-14,23,-20);c.moveTo(-12,-30);c.quadraticCurveTo(0,-26,12,-30);c.stroke();c.lineWidth=lw}
 if(style==='cap'){B();c.moveTo(-22,-9);c.bezierCurveTo(-23,-36,23,-36,22,-9);c.closePath();F(hair);B();c.moveTo(-6,-10);c.quadraticCurveTo(20,-18,35,-8);c.quadraticCurveTo(18,-5,-6,-7);c.closePath();F(hair);c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-11,-24,5,8,.7,0,7);c.fill()}
 if(style==='helmet'){B();c.moveTo(-25,-6);c.bezierCurveTo(-28,-40,28,-40,25,-6);c.quadraticCurveTo(0,-14,-25,-6);F(hair);c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-11,-24,5,8,.7,0,7);c.fill();B();c.moveTo(-3,-32);c.lineTo(-3,-12);c.moveTo(5,-32);c.lineTo(5,-11);c.strokeStyle='#fff';c.stroke();c.strokeStyle=ink}
 if(style==='police'){B();c.moveTo(-27,-22);c.quadraticCurveTo(0,-42,27,-22);c.lineTo(21,-10);c.lineTo(-21,-10);c.closePath();F(hair);B();c.moveTo(-21,-10);c.quadraticCurveTo(0,0,21,-10);c.closePath();F(ink);B();c.arc(0,-21,4.5,0,7);F('#ffd23f')}
 // mặt
 const L=look*3,ey=0;const dot=(a,r=3)=>{B();c.ellipse(a+L,ey,r,r*1.25,0,0,7);c.fillStyle=ink;c.fill();B();c.arc(a+L+1,ey-1.4,1,0,7);c.fillStyle='#fff';c.fill()};
 const arc=(a,b,r,s0,s1)=>{B();c.arc(a,b,r,s0,s1);c.stroke()};const big=a=>{B();c.arc(a,ey,6,0,7);F('#fff');B();c.arc(a+L*.6,ey,2.3,0,7);F(ink,0)};
 switch(mood){
 case'sleep':arc(-9,-1,4.5,.3,2.84);arc(9,-1,4.5,.3,2.84);B();c.ellipse(1,12,3.5,3+Math.sin(K.t*3),0,0,7);F('#8a3340');break;
 case'laugh':arc(-9,2,4.5,3.4,6);arc(9,2,4.5,3.4,6);B();c.moveTo(-9,8);c.quadraticCurveTo(0,24,9,8);c.closePath();F('#8a3340');break;
 case'sad':dot(-9);dot(9);arc(0,17,5.5,3.6,5.8);break;
 case'cry':arc(-9,-1,4.5,.3,2.84);arc(9,-1,4.5,.3,2.84);B();c.ellipse(0,13,8,5,0,0,7);F('#8a3340');B();c.moveTo(-10,5);c.lineTo(-13,16);c.moveTo(10,5);c.lineTo(13,16);c.strokeStyle='#4ab0e8';c.lineWidth=4;c.stroke();c.strokeStyle=ink;c.lineWidth=lw;break;
 case'angry':dot(-9);dot(9);B();c.moveTo(-15,-9);c.lineTo(-5,-5);c.moveTo(15,-9);c.lineTo(5,-5);c.stroke();arc(0,17,5.5,3.6,5.8);break;
 case'shock':big(-9);big(9);B();c.ellipse(0,14,4,5.5,0,0,7);F('#8a3340');break;
 case'sick':B();for(const a of[-9,9]){c.moveTo(a-4,-3);c.lineTo(a+4,3);c.moveTo(a+4,-3);c.lineTo(a-4,3)}c.stroke();B();c.moveTo(-7,13);c.quadraticCurveTo(-3,9,0,13);c.quadraticCurveTo(4,17,7,12);c.stroke();break;
 case'smug':B();c.moveTo(-14,-2);c.lineTo(-5,-2);c.moveTo(5,-2);c.lineTo(14,-2);c.stroke();dot(-8,2);dot(10,2);B();c.moveTo(-4,12);c.quadraticCurveTo(5,16,9,9);c.stroke();break;
 case'flat':dot(-9);dot(9);B();c.moveTo(-5,13);c.lineTo(5,13);c.stroke();break;
 default:dot(-9);dot(9);arc(0,8,6.5,.35,2.8)}
 if(/glass/.test(acc)){B();c.arc(-9,0,7.5,0,7);c.moveTo(16.5,0);c.arc(9,0,7.5,0,7);c.moveTo(-1.5,0);c.lineTo(1.5,0);c.stroke()}
 if(/shade/.test(acc)){B();c.roundRect(-18,-6,16,11,4);c.roundRect(2,-6,16,11,4);F(ink);B();c.moveTo(-3,-3);c.lineTo(3,-3);c.stroke()}
 if(/mus/.test(acc)){B();c.moveTo(0,7);c.quadraticCurveTo(-8,5,-12,11);c.quadraticCurveTo(-5,12,0,9);c.quadraticCurveTo(5,12,12,11);c.quadraticCurveTo(8,5,0,7);F(o.beard||hair)}
 if(/beard/.test(acc)){B();c.moveTo(-13,14);c.quadraticCurveTo(0,20,13,14);c.quadraticCurveTo(9,40,0,42);c.quadraticCurveTo(-9,40,-13,14);F(o.beard||'#eee')}
 if(/bow/.test(acc)){B();c.moveTo(13,-24);c.lineTo(3,-31);c.lineTo(4,-18);c.closePath();c.moveTo(13,-24);c.lineTo(24,-30);c.lineTo(23,-17);c.closePath();F('#ff5d7d')}
 if(/phone/.test(acc)){B();c.arc(0,-6,25,3.3,6.1);c.lineWidth=5;c.stroke();c.lineWidth=lw;B();c.roundRect(-30,-6,10,16,4);c.roundRect(20,-6,10,16,4);F('#ff5d5d')}
 if(/wrinkle/.test(acc)){c.lineWidth=1.4;B();c.moveTo(-8,-13);c.quadraticCurveTo(0,-15,8,-13);c.moveTo(-17,3);c.lineTo(-20,6);c.moveTo(17,3);c.lineTo(20,6);c.stroke()}
 c.restore()};
// mỗi kiểu mặt, tóc, áo chỉ vẽ thật một lần rồi giữ thành ảnh
K.person=(c,o)=>{const m=o.mood||'smile',ph=m==='sleep'?Math.round((Math.sin(K.t*3)+1)*2):0,lk=Math.round((o.look||0)*4)/4,s=(o.s||1),q=Math.min(2.4,Math.ceil(s*K.d*4)/4),k=[o.skin,o.hair,o.style,o.shirt,o.acc,o.beard,m,ph,lk,o.body===false?0:1,q].join('|');let im=SP.get(k);
 if(!im){if(SP.size>420)SP.clear();im=document.createElement('canvas');im.width=104*q;im.height=112*q;const b=im.getContext('2d');b.setTransform(q,0,0,q,52*q,54*q);const t=K.t;if(m==='sleep')K.t=Math.asin(K.clamp(ph/2-1,-1,1))/3;person0(b,{...o,x:0,y:0,s:1,flip:1,look:lk});K.t=t;SP.set(k,im)}
 c.drawImage(im,(o.x||0)-52*s,(o.y||0)-54*s,104*s,112*s)};
return K})();
