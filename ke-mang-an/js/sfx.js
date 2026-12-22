// ===== ÂM THANH: dựng từng lớp (đầu, thân, đuôi) theo chất liệu đá, thép, vàng, kính, vải =====
const SR=44100,Syn={
 buf:d=>new Float32Array(Math.ceil(d*SR)),
 // các mode ngân: [tần số, độ to, thời gian tắt]
 modes(b,l,at=0,atk=.0008,gl=0){for(const[f,a,d]of l){const s=at*SR|0,n=Math.min(b.length-s,d*5*SR|0),ph=Math.random()*6.28;let p=ph;for(let i=0;i<n;i++){const t=i/SR;p+=6.28318*f*(1+gl*Math.exp(-t*30))/SR;b[s+i]+=Math.sin(p)*a*Math.exp(-t/d)*Math.min(1,t/atk)}}},
 // tiếng ồn qua bộ lọc dải quét f0 tới f1
 band(b,{f0,f1=f0,q=.8,a=1,atk=.002,d=.1,at=0,len,hp}){let lo=0,bd=0,h=0,px=0;const s=at*SR|0,n=Math.min(b.length-s,(len||atk+d*5)*SR|0);for(let i=0;i<n;i++){const t=i/SR,k=Math.min(1,t/(atk+d*2)),f=2*Math.sin(Math.PI*Math.min(.24,f0*Math.pow(f1/f0,k)/SR/2)),x=Math.random()*2-1;for(let j=0;j<2;j++){lo+=f*bd;const hi=x-lo-q*bd;bd+=f*hi;h=hi}const e=t<atk?Math.pow(t/atk,1.6):Math.exp(-(t-atk)/d);b[s+i]+=(hp?h:bd)*a*e}},
 thump(b,f0,f1,a,d,at=0){const s=at*SR|0;let p=0;const n=Math.min(b.length-s,d*5*SR|0);for(let i=0;i<n;i++){const t=i/SR;p+=6.28318*(f1+(f0-f1)*Math.exp(-t/.018))/SR;b[s+i]+=Math.sin(p)*a*Math.exp(-t/d)*Math.min(1,t/.0015)}},
 grains(b,n,t0,t1,fn){for(let i=0;i<n;i++){const k=Math.pow(Math.random(),1.7);fn(t0+(t1-t0)*k,1-k*.8)}},
 norm(b,pk=.9){let m=0;for(const v of b)m=Math.max(m,Math.abs(v));const n=b.length,e=Math.min(n,SR*.012|0);for(let i=0;i<n;i++)b[i]*=pk/(m||1);for(let i=0;i<e;i++)b[n-1-i]*=i/e;return b}};
const r1=(v,k=.06)=>v*(1+(Math.random()*2-1)*k);
const steel=(b,a,d,at=0,f=1450)=>{f=r1(f);Syn.modes(b,[[f,a,d],[f*1.83,a*.8,d*.8],[f*2.71,a*.7,d*.6],[f*3.86,a*.55,d*.45],[f*5.3,a*.4,d*.3]],at)};
const stone=(b,a,at=0,f=1)=>{Syn.band(b,{f0:3600*f,f1:1500*f,a:a*1.2,d:.012,at,q:.7});Syn.modes(b,[[r1(410*f,.1),a*.5,.028],[r1(730*f,.1),a*.42,.022],[r1(1240*f,.1),a*.3,.016],[r1(2350*f,.1),a*.2,.01]],at)};
const chips=(b,n,t0,t1,a)=>Syn.grains(b,n,t0,t1,(t,k)=>Syn.modes(b,[[rnd(1900,4600),a*k*rnd(.3,1),rnd(.006,.02)],[rnd(900,1700),a*k*.4,.012]],t));
const tinkle=(b,n,t0,t1,a)=>Syn.grains(b,n,t0,t1,(t,k)=>{const f=rnd(2300,6400);Syn.modes(b,[[f,a*k*rnd(.3,1),rnd(.02,.09)],[f*1.51,a*k*.35,.03]],t)});
const REC={ // tên: [số bản, dài, hàm dựng, độ to]
 step:[4,.16,b=>{stone(b,.8,0,.9);Syn.thump(b,150,95,.5,.02);Syn.band(b,{f0:5200,a:.14,d:.03,at:.015})},.17],
 stepRug:[4,.16,b=>{Syn.thump(b,140,88,.8,.025);Syn.band(b,{f0:900,f1:500,a:.5,d:.03})},.15],
 stepBig:[3,.5,b=>{Syn.thump(b,150,84,.6,.06);stone(b,.6,0,.6);steel(b,.05,.09,.012,980);Syn.band(b,{f0:2600,a:.1,d:.05,at:.02})},.42],
 land:[3,.3,b=>{Syn.thump(b,150,72,.9,.045);stone(b,.6);Syn.band(b,{f0:1500,f1:700,a:.3,d:.06,at:.01})},.3],
 jump:[3,.24,b=>{Syn.band(b,{f0:900,f1:2600,a:.8,atk:.05,d:.035,q:.8});Syn.thump(b,170,110,.25,.02)},.13],
 dash:[3,.42,b=>{Syn.band(b,{f0:800,f1:4200,a:1,atk:.05,d:.06,q:.6});Syn.band(b,{f0:3800,f1:1700,a:.35,atk:.09,d:.07,q:.5});Syn.grains(b,9,.03,.2,(t,k)=>Syn.band(b,{f0:2400,a:.25*k,d:.008,at:t}))},.34],
 swing:[4,.3,b=>{Syn.band(b,{f0:1500,f1:6200,a:1,atk:.055,d:.035,q:.55});Syn.modes(b,[[r1(3900),.03,.06],[r1(5700),.025,.05]],.05)},.28],
 swSpear:[3,.28,b=>{Syn.band(b,{f0:2600,f1:7200,a:1,atk:.04,d:.028,q:.45})},.26],
 heavy:[3,.5,b=>{Syn.band(b,{f0:420,f1:2100,a:1,atk:.1,d:.06,q:.7});Syn.band(b,{f0:2200,f1:4300,a:.3,atk:.11,d:.04})},.42],
 swWhip:[3,.4,b=>{Syn.band(b,{f0:900,f1:3400,a:.4,atk:.09,d:.03,q:.6});Syn.band(b,{f0:5200,f1:2600,a:1.4,atk:.0006,d:.011,at:.115,q:.5});Syn.band(b,{f0:2600,a:.24,d:.05,at:.12})},.4],
 swChain:[3,.42,b=>{Syn.band(b,{f0:1100,f1:3400,a:.35,atk:.08,d:.05});Syn.grains(b,12,.01,.26,(t,k)=>steel(b,.16*k,.018,t,rnd(1700,3100)))},.34],
 swLight:[4,.2,b=>Syn.band(b,{f0:3000,f1:8200,a:1,atk:.03,d:.022,q:.45}),.22],
 swVoid:[3,.5,b=>{Syn.band(b,{f0:2600,f1:600,a:.8,atk:.05,d:.07,q:.35});Syn.modes(b,[[r1(233),.22,.1],[r1(349),.16,.09]],.02,.03,.3)},.32],
 arrow:[3,.4,b=>{Syn.modes(b,[[r1(196),.6,.05],[r1(392),.4,.035],[r1(780),.2,.02]],0,.001,.25);Syn.band(b,{f0:6200,f1:2600,a:.6,atk:.02,d:.06,at:.012,q:.4})},.34],
 hitStone:[5,.4,b=>{stone(b,1);Syn.thump(b,190,118,.5,.035);chips(b,6,.02,.2,.22);Syn.band(b,{f0:5200,f1:2600,a:.5,d:.016})},.48],
 hitSteel:[4,.5,b=>{steel(b,.3,.085);Syn.band(b,{f0:6800,a:.8,d:.012});Syn.thump(b,180,100,.5,.04);stone(b,.35)},.44],
 hitBig:[3,.7,b=>{stone(b,1,0,.75);Syn.thump(b,170,88,.6,.06);steel(b,.12,.1,.004,1100);chips(b,14,.03,.4,.24)},.6],
 guard:[3,.6,b=>{steel(b,.36,.13,0,1180);Syn.thump(b,190,110,.5,.05);Syn.band(b,{f0:4200,a:.4,d:.014})},.4],
 parry:[2,1.5,b=>{const f=1480;Syn.modes(b,[[f,.34,.34],[f*1.004,.3,.3],[f*2.02,.24,.26],[f*2.97,.2,.2],[f*4.21,.13,.12],[f*5.62,.09,.08],[f/2,.12,.2]]);Syn.band(b,{f0:7600,f1:4200,a:1,atk:.0006,d:.018});tinkle(b,16,.03,.5,.14);Syn.thump(b,200,120,.4,.03)},.52],
 kill:[3,1.1,b=>{stone(b,1,0,.8);Syn.thump(b,170,96,.5,.055);chips(b,34,.03,.75,.34);tinkle(b,9,.05,.5,.12);Syn.band(b,{f0:3000,f1:900,a:.4,atk:.01,d:.13})},.5],
 killBig:[1,2.6,b=>{Syn.thump(b,150,66,.7,.18);stone(b,1,0,.6);stone(b,.8,.12,.7);stone(b,.7,.31,.6);chips(b,120,.05,2,.36);tinkle(b,40,.1,1.8,.14);Syn.band(b,{f0:2200,f1:500,a:.55,atk:.03,d:.4});steel(b,.14,.5,.02,520)},.72],
 brk:[2,1.6,b=>{const f=330;Syn.modes(b,[[f,.3,.4],[f*2.09,.26,.34],[f*3.4,.2,.24],[f*5.1,.14,.16],[f*7.3,.1,.1]]);stone(b,.9);tinkle(b,30,.02,.8,.22);Syn.thump(b,170,70,.7,.1)},.58],
 hurt:[3,.45,b=>{Syn.thump(b,180,104,.65,.045);Syn.band(b,{f0:1500,f1:600,a:.6,d:.04});steel(b,.06,.05,.005,2100);Syn.band(b,{f0:3400,a:.2,d:.03,at:.02})},.52],
 slam:[3,1.2,b=>{Syn.thump(b,160,70,.7,.11);stone(b,.9,0,.55);chips(b,26,.03,.8,.24);Syn.band(b,{f0:900,f1:300,a:.45,atk:.01,d:.18})},.66],
 bell:[1,4.6,b=>{const f=392;Syn.modes(b,[[f*.5,.16,1.3],[f,.3,1.15],[f*1.19,.12,.8],[f*1.5,.12,.7],[f*2,.2,.7],[f*2.52,.09,.45],[f*3.01,.08,.35],[f*4.2,.05,.2]],0,.002);Syn.band(b,{f0:3000,a:.14,d:.02})},.42],
 bellOff:[1,4,b=>{const f=349;Syn.modes(b,[[f*.5,.2,1.2],[f,.26,.95],[f*1.06,.22,.9],[f*1.41,.14,.6],[f*2.13,.14,.5],[f*3.3,.06,.25]],0,.003)},.4],
 heal:[1,1.6,b=>{for(const[f,t]of[[523,0],[659,.09],[784,.18],[1046,.28]])Syn.modes(b,[[f,.2,.3],[f*2,.06,.16],[f*3,.02,.1]],t,.03);Syn.band(b,{f0:5200,f1:7400,a:.05,atk:.2,d:.16})},.3],
 drink:[1,.9,b=>{for(let i=0;i<3;i++)Syn.modes(b,[[r1(520+i*90),.4,.035]],i*.13,.006,.6);tinkle(b,8,.35,.8,.1)},.3],
 swap:[2,.42,b=>{Syn.band(b,{f0:2600,f1:6800,a:.5,atk:.05,d:.03,q:.4});steel(b,.2,.075,.045,2300);Syn.modes(b,[[1175,.08,.09],[1760,.06,.08]],.05,.004)},.32],
 gold:[4,.36,b=>{const f=rnd(4100,5200);Syn.modes(b,[[f,.3,.045],[f*1.47,.26,.04],[f*2.1,.14,.025]]);Syn.modes(b,[[f*1.12,.2,.05],[f*1.7,.14,.03]],.035)},.1],
 open:[1,1.9,b=>{Syn.band(b,{f0:420,f1:260,a:.7,atk:.12,d:.24,q:.5});Syn.grains(b,22,0,.9,(t,k)=>stone(b,.12*k,t,.6));Syn.thump(b,130,64,.8,.09,.95);for(const[f,t]of[[392,.2],[523,.34],[784,.5]])Syn.modes(b,[[f,.12,.36],[f*2,.04,.2]],t,.01)},.44],
 ui:[2,.09,b=>{Syn.modes(b,[[1320,.4,.012],[2100,.2,.008]]);Syn.band(b,{f0:3400,a:.2,d:.005})},.12],
 i_thanh:[2,1,b=>Syn.modes(b,[[880,.24,.2],[1320,.2,.18],[1760,.14,.14],[2640,.07,.1]],0,.012),.26],
 i_hoa:[3,.8,b=>{Syn.band(b,{f0:500,f1:1500,a:.9,atk:.06,d:.12,q:.5});Syn.grains(b,16,.03,.5,(t,k)=>Syn.band(b,{f0:rnd(2000,4600),a:.7*k,d:.005,at:t}))},.34],
 i_bang:[3,.8,b=>{tinkle(b,24,0,.36,.34);Syn.band(b,{f0:6200,f1:3200,a:.3,atk:.004,d:.05})},.28],
 i_loi:[3,.5,b=>{Syn.grains(b,26,0,.26,(t,k)=>Syn.band(b,{f0:rnd(2400,7600),a:1*k,atk:.0004,d:.004,at:t}));Syn.band(b,{f0:4600,f1:1500,a:.8,atk:.001,d:.03})},.34],
 i_doc:[3,.7,b=>{for(let i=0;i<7;i++)Syn.modes(b,[[rnd(330,720),.4,.03]],rnd(0,.36),.006,.9);Syn.band(b,{f0:3600,f1:5200,a:.2,atk:.09,d:.09,q:.5})},.3],
 i_huyet:[3,.5,b=>{Syn.band(b,{f0:1100,f1:420,a:.9,d:.04,q:.5});Syn.thump(b,170,90,.6,.05);for(let i=0;i<4;i++)Syn.modes(b,[[rnd(700,1300),.16,.014]],rnd(.06,.26),.002,.6)},.36],
 i_am:[2,1.1,b=>{Syn.band(b,{f0:2400,f1:380,a:.6,atk:.16,d:.12,q:.35});Syn.modes(b,[[220,.2,.2],[311,.16,.18],[466,.08,.12]],0,.09)},.32],
 react:[2,1.3,b=>{Syn.thump(b,190,66,.9,.1);Syn.band(b,{f0:3600,f1:700,a:.9,atk:.002,d:.08});tinkle(b,20,.02,.6,.16);Syn.modes(b,[[587,.18,.26],[880,.15,.22],[1174,.09,.16]],.02,.004)},.52],
 ult:[1,2.4,b=>{Syn.band(b,{f0:300,f1:4800,a:.6,atk:.24,d:.05,q:.5});Syn.thump(b,165,74,.65,.15,.25);Syn.band(b,{f0:4200,f1:600,a:.8,atk:.001,d:.16,at:.25});for(const f of[196,294,392,587,784])Syn.modes(b,[[f,.12,.5],[f*2.01,.05,.3]],.25,.01);tinkle(b,26,.3,1.6,.12)},.66],
 beam:[2,.9,b=>{Syn.band(b,{f0:6000,f1:1200,a:.9,atk:.002,d:.1,q:.4});Syn.modes(b,[[740,.24,.14],[1110,.2,.11],[1486,.14,.09]],0,.002,.2);Syn.thump(b,160,70,.6,.09)},.5],
 trap:[2,.6,b=>{steel(b,.3,.09,0,1650);steel(b,.26,.06,.03,2300);Syn.thump(b,170,100,.6,.04);stone(b,.5)},.46],
 // tín hiệu gồng: bốn âm khác hẳn nhau, nghe là biết phải làm gì
 warnP:[1,.42,b=>Syn.modes(b,[[1568,.3,.085],[2352,.14,.06],[3136,.07,.04]],0,.003),.2],
 warnN:[1,.5,b=>{for(const t of[0,.1])Syn.modes(b,[[233,.34,.06],[247,.3,.06],[466,.18,.04],[699,.1,.03]],t,.004)},.36],
 warnQ:[1,.7,b=>Syn.modes(b,[[494,.3,.15],[740,.18,.12],[988,.08,.08]],0,.07),.28],
 warnB:[1,.5,b=>Syn.grains(b,8,0,.26,(t,k)=>steel(b,.2,.03,t,rnd(1300,1900))),.3],
 torch:[4,.3,b=>Syn.grains(b,5,0,.2,(t,k)=>Syn.band(b,{f0:rnd(1200,3400),a:.8*k,d:.006,at:t})),.03],
 drip:[3,.6,b=>Syn.modes(b,[[rnd(900,1500),.4,.03],[rnd(2100,2600),.12,.02]],0,.002,.5),.06]};
REC.break=REC.brk;REC.hit=REC.hitStone;
const Snd={ctx:null,on:true,vol:1,bank:{},last:{},
 init(){if(this.ctx){if(this.ctx.state!=='running'&&this.ctx.resume)this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.ctx=new A();this.out=c.createGain();this.out.gain.value=.85*this.vol;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.002;k.release.value=.16;this.out.connect(k);k.connect(c.destination);
  // tiếng vang phòng đá: dội sớm rồi đuôi tối dần
  const n=SR*2.1|0,ir=c.createBuffer(2,n,SR);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;for(let i=0;i<n;i++){const t=i/SR,a=Math.exp(-t*3.1)*(t<.012?0:1);lp+=(Math.random()*2-1-lp)*(.55*Math.exp(-t*1.7)+.05);d[i]=lp*a}for(const[t,g]of[[.017,.5],[.029,.4],[.043,.34],[.061,.25]])d[(t+ch*.004)*SR|0]+=g}
  this.rv=c.createConvolver();this.rv.buffer=ir;this.wet=c.createGain();this.wet.gain.value=.2;this.rv.connect(this.wet);this.wet.connect(this.out);
  const names=Object.keys(REC).filter(x=>x!=='break'&&x!=='hit');const work=()=>{const t=performance.now();while(names.length&&performance.now()-t<9)this.get(names.shift());if(names.length)setTimeout(work,30);else this.amb()};setTimeout(work,60)},
 make(k){const[n,d,f,v]=REC[k],l=[];for(let i=0;i<n;i++){const b=Syn.buf(d);f(b);Syn.norm(b);const a=this.ctx.createBuffer(1,b.length,SR);a.copyToChannel(b,0);l.push(a)}return this.bank[k]=l},
 get(k){return this.bank[k]||this.make(k)},
 play(k,x,v=1,rate){if(!this.ctx||!this.on||!REC[k])return;const t=this.ctx.currentTime;if(t-(this.last[k]||-9)<.028)return;this.last[k]=t;const l=this.get(k),s=this.ctx.createBufferSource(),g=this.ctx.createGain();let i=Math.random()*l.length|0;if(l.length>1&&l.p===i)i=(i+1)%l.length;l.p=i;s.buffer=l[i];s.playbackRate.value=(rate||1)*(l.length>1?rnd(.95,1.05):1);let vol=REC[k][3]*v,o=g;if(x!=null&&R){const dx=(x-cam.x)/(cam.w*.5);vol*=cl(1.35-Math.abs(dx)*.45,.12,1);if(this.ctx.createStereoPanner){o=this.ctx.createStereoPanner();o.pan.value=cl(dx*.6,-.75,.75);g.connect(o)}}g.gain.value=vol;s.connect(g);o.connect(this.out);o.connect(this.rv);s.start()},
 tone(f,d,v=.2,type='sine',f2){if(!this.ctx||!this.on)return;const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(this.out);g.connect(this.rv);o.start(t);o.stop(t+d+.02)},
 setVol(v){this.vol=v;this.on=v>0;if(this.out)this.out.gain.value=.85*v},
 // nền gió theo phòng: ngoài trời sáng và mạnh, trong nhà trầm và khẽ
 amb(){if(!this.ctx||!R||!this.rv)return;const c=this.ctx,out=['dai','ngoai','san'].includes(R.th);this.wet.gain.setTargetAtTime(out?.1:R.th==='kho'||R.th==='xuong'?.19:.28,c.currentTime,.3);if(!this.wind){const n=SR*14|0,b=c.createBuffer(2,n,SR);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let l1=0,l2=0;for(let i=0;i<n;i++){const t=i/n*TAU,g=.55+.25*Math.sin(t*2+ch)+.2*Math.sin(t*5+ch*2);l1+=(Math.random()*2-1-l1)*.06;l2+=(l1-l2)*.012;d[i]=(l1-l2)*g*Math.min(1,i/4000,(n-i)/4000)}}const s=c.createBufferSource();s.buffer=b;s.loop=true;this.wf=c.createBiquadFilter();this.wf.type='lowpass';this.wind=c.createGain();this.wind.gain.value=0;s.connect(this.wf);this.wf.connect(this.wind);this.wind.connect(this.out);s.start()}
  this.wf.frequency.setTargetAtTime(out?1500:620,c.currentTime,.4);this.wind.gain.setTargetAtTime(out?.2:.1,c.currentTime,.8)}};
// tiếng vung theo hình vũ khí
const SWS={sword:'swing',spear:'swSpear',shield:'heavy',mace:'heavy',axe:'heavy',whip:'swWhip',dual:'swLight',chain:'swChain',sabre:'swing',dagger:'swLight',void:'swVoid',bow:'arrow',knife:'swLight',trap:'swLight'};
