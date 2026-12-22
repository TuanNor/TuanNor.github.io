// ===== KHUNG XƯƠNG 2D: tư thế nối mượt, áo choàng vải, viền sáng theo ánh phòng =====
let RDT=1/60,RZ=2; // thời gian một khung hình và độ phóng khi vẽ
const RIGS={},bufA=mk(8,8),bufB=mk(8,8),bufC=mk(8,8);
const eo=t=>1-Math.pow(1-t,4),damp=(a,b,k)=>lerp(a,b,1-Math.exp(-k*RDT));
function taper(c,x1,y1,x2,y2,w1,w2,col){const a=Math.atan2(y2-y1,x2-x1),s=Math.sin(a),k=Math.cos(a),p=w1/2,q=w2/2;c.fillStyle=col;c.beginPath();c.arc(x1,y1,p,a+Math.PI/2,a-Math.PI/2);c.lineTo(x2+s*q,y2-k*q);c.arc(x2,y2,q,a-Math.PI/2,a+Math.PI/2);c.closePath();c.fill()}
// hai đốt tới đích; b = chiều gập. trả về khớp giữa và đầu mút
function ik(x,y,tx,ty,l,b){const dx=tx-x,dy=ty-y,d=Math.min(Math.hypot(dx,dy),l*1.985)||1,a=Math.atan2(dy,dx),k=Math.acos(cl(d/(2*l),-1,1))*b;return[x+Math.cos(a+k)*l,y+Math.sin(a+k)*l,x+Math.cos(a)*d,y+Math.sin(a)*d]}
const WL={sword:45,spear:62,shield:18,mace:54,axe:42,whip:46,dual:22,chain:46,sabre:48,dagger:20,void:48,bow:14,knife:14,chisel:26,brush:40,cup:14,quill:16};
const TWOH={spear:1,mace:1,axe:1,sabre:1};
// góc vũ khí: [gồng, kết thúc, tầm vươn, nghiêng thân, bước chân]
const POSE={slash:[-2.35,.85,.95,.2,1],slash2:[1.35,-1.35,.95,.14,.8],over:[-2.75,1.05,1,.32,1.3],thrust:[.05,0,1.3,.3,1.5],plunge:[1.15,1.5,1,.1,0],spin:[-3.2,3.2,1,.08,.6],whip:[-2.4,.3,1,.18,.9],whip2:[1.4,-.6,1,.12,.7],cast:[-1.25,-1.5,.95,-.12,.3],guard:[-1.3,-1.2,.62,-.1,.6],charge:[0,0,.7,.46,1.2],sweep:[2.1,.2,1.05,.24,1.1],throw:[-2.5,-.05,1.15,.18,1],aim:[0,0,.9,-.05,.6],point:[-.02,0,1.3,.06,.7],hurt:[.9,1.15,.5,-.38,-.5],die:[1.4,1.6,.6,.3,0]};
const SWING={slash:1,slash2:1,over:1,spin:1,sweep:1,whip:1,whip2:1,thrust:1,plunge:1};
function swingEase(pr,wd){if(wd)return 0;return pr<.14?-.1*Math.sin(pr/.14*Math.PI):eo(cl((pr-.14)/.42,0,1))}
// ---- áo choàng: dây hạt trong không gian thế giới ----
function capeSim(rg,x,y,f,h,vx,floor){const N=7,L=h*.098;let q=rg.cape;if(!q||Math.hypot(q[0].x-x,q[0].y-y)>h*2.2){q=rg.cape=[];for(let i=0;i<N;i++)q.push({x:x-f*i*L*.25,y:y+i*L,px:x-f*i*L*.25,py:y+i*L})}
 const n=Math.min(3,Math.max(1,Math.round(RDT*60)));if(RDT>0)for(let s=0;s<n;s++){for(let i=1;i<N;i++){const p=q[i],vx2=(p.x-p.px)*.93,vy2=(p.y-p.py)*.93;p.px=p.x;p.py=p.y;p.x+=vx2-f*(.055+.05*Math.sin(T*2.3+i*.8+(rg.sd||0)))*h/48;p.y+=vy2+.42*h/48}
  q[0].x=x;q[0].y=y;for(let k=0;k<4;k++)for(let i=1;i<N;i++){const a=q[i-1],b=q[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=(d-L)/d;if(i>1){a.x+=dx*m*.5;a.y+=dy*m*.5;b.x-=dx*m*.5;b.y-=dy*m*.5}else{b.x-=dx*m;b.y-=dy*m}if(b.y>floor-1)b.y=floor-1;const back=(b.x-x)*f+h*.03;if(back>0)b.x-=f*back*.6}}
 return q}
function drawCape(c,q,x,y,u,col,rag,fs){const pts=q.map(p=>[(p.x-x),(p.y-y)]),n=pts.length,A=[],B=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,w=u*(.62+i*.2);A.push([pts[i][0]+nx*w,pts[i][1]+ny*w]);B.push([pts[i][0]-nx*w,pts[i][1]-ny*w])}
 const path=()=>{c.beginPath();c.moveTo(A[0][0],A[0][1]);for(let i=1;i<n;i++){const m=[(A[i-1][0]+A[i][0])/2,(A[i-1][1]+A[i][1])/2];c.quadraticCurveTo(A[i-1][0],A[i-1][1],m[0],m[1])}c.lineTo(A[n-1][0],A[n-1][1]);const e=pts[n-1],k=pts[n-2],dx=e[0]-k[0],dy=e[1]-k[1];for(let i=1;i<6;i++){const t=i/6,z=(i%2?(rag?.75:.18):(rag?-.45:0));c.lineTo(lerp(A[n-1][0],B[n-1][0],t)+dx*z,lerp(A[n-1][1],B[n-1][1],t)+dy*z)}c.lineTo(B[n-1][0],B[n-1][1]);for(let i=n-1;i>0;i--){const m=[(B[i-1][0]+B[i][0])/2,(B[i-1][1]+B[i][1])/2];c.quadraticCurveTo(B[i][0],B[i][1],m[0],m[1])}c.lineTo(B[0][0],B[0][1]);c.closePath()};
 path();c.fillStyle=col;c.fill();c.save();path();c.clip();for(const[s,w,a]of[[-.5,.34,.34],[.12,.26,.26],[.62,.2,.3]]){c.strokeStyle=`rgba(12,4,10,${a})`;c.lineWidth=u*w*1.6;c.lineCap='round';c.beginPath();for(let i=0;i<n;i++){const t=(s+1)/2,px=lerp(A[i][0],B[i][0],t),py=lerp(A[i][1],B[i][1],t);i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}c.strokeStyle='rgba(255,214,170,.16)';c.lineWidth=u*.22;c.beginPath();for(let i=0;i<n;i++){const px=lerp(A[i][0],B[i][0],.36),py=lerp(A[i][1],B[i][1],.36);i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.restore()}
// ---- nhân vật ----
// o: h cao, f hướng, wk quãng đi, mv, air, vy, pose, pr, wd gồng, c màu [thân, tay chân, sáng, tối], phụ kiện
function human(c,x,y,o){const h=o.h,u=h/7.2,C=o.c,rg=o.rg||(RIGS[o.sd+'|'+h]=RIGS[o.sd+'|'+h]||{});rg.sd=o.sd||0;
 const P0=POSE[o.pose]||null,pr=P0?cl(o.pr,0,1):0;let wa=o.idleA==null?.75:o.idleA,rc=.62,lean=o.lean||0,crouch=o.crouch||0,step=0,rk=15;
 const run=o.mv&&!o.air;
 if(P0){step=P0[4];if(o.wd){const q=eo(Math.min(1,pr*1.8)),tr=pr>.7?.05*Math.sin(T*46):0;wa=lerp(wa,P0[0]-.22*pr+tr,q);rc=lerp(.62,o.pose==='thrust'||o.pose==='charge'?.12:.78,q);lean=lerp(0,-P0[3]*.85,q);crouch+=.035*q;step*=.5;rk=18}
  else{const q=swingEase(pr);wa=lerp(P0[0],P0[1],q);rc=P0[2]*(o.pose==='thrust'?lerp(.12,1,q):1);lean=lerp(-P0[3]*.5,P0[3],Math.min(1,q*1.1))*(pr>.75?lerp(1,.6,(pr-.75)*4):1);crouch+=.05*Math.min(1,q+.2)*(o.pose==='hurt'?.6:1);rk=SWING[o.pose]?70:26;if(o.pose==='spin')rk=200}}
 else if(run){lean+=.2;wa+=.12*Math.sin((o.wk||0)/(h*.53)*Math.PI);rk=16}else if(o.air){lean+=(o.vy||0)<0?.1:-.04;wa+=(o.vy||0)<0?.35:-.75;rk=12}
 if(rg.air&&!o.air&&(rg.vy||0)>200)rg.land=.16;rg.air=o.air;rg.vy=o.vy||0;if(rg.land>0){rg.land-=RDT;crouch+=.11*Math.sin(cl(rg.land/.16,0,1)*Math.PI)}
 if(rg.wa==null||rg.pose!==o.pose&&!o.wd&&SWING[o.pose]&&Math.abs(wa-rg.wa)>3.4){rg.wa=wa;if(rg.rc==null)Object.assign(rg,{rc,lean,cr:crouch,st:step,fs:o.f,hx:0})}rg.pose=o.pose;
 rg.wa=damp(rg.wa,wa,rk);rg.rc=damp(rg.rc,rc,Math.max(18,rk*.7));rg.lean=damp(rg.lean,lean,SWING[o.pose]&&!o.wd?30:14);rg.cr=damp(rg.cr,crouch,20);rg.st=damp(rg.st,step,20);rg.fs=damp(rg.fs,o.f,28);if(Math.abs(rg.fs)<.12)rg.fs=.12*(o.f);
 wa=rg.wa;rc=rg.rc;lean=rg.lean;crouch=rg.cr;const fs=Math.abs(rg.fs)>.96?Math.sign(rg.fs):rg.fs;
 // khung vẽ riêng
 const bw=2*cl(((WL[o.wp]||16)+((o.wp==='whip'||o.wp==='chain')&&o.pose?(o.wx||62):0))*(o.ws||1)+h*.55,h*(o.cape?1.15:.85),h*(o.wp==='whip'?2.6:1.85)),top=h*(o.pose||o.air?2.3:1.5),bh=top+h*(o.pose||o.air?.5:.3),Z=RZ,pw=Math.ceil(bw*Z),ph=Math.ceil(bh*Z);if(bufA.width<pw||bufA.height<ph)for(const b of[bufA,bufB,bufC]){b.width=Math.max(b.width,pw);b.height=Math.max(b.height,ph)}
 const a=bufA.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,pw,ph);a.setTransform(Z,0,0,Z,bw/2*Z,top*Z);a.lineJoin='round';
 const phs=(o.wk||0)/(h*.53)*Math.PI,bob=run?Math.abs(Math.sin(phs))*u*.32:Math.sin(T*2.1+rg.sd)*u*.07,sx=Math.sin(lean)*h*.34,hipX=rg.st*u*.22,hipY=-h*.485+crouch*h-(run?bob:0),shY=-h*.82+bob*(run?-.7:1)+crouch*h+Math.abs(Math.sin(lean))*h*.03,cx=hipX*.6+sx;
 if(o.cape){const q=capeSim(rg,x+o.f*(cx-u*.35),y+shY+u*.05,o.f,h,o.vx||0,o.fl==null?y:o.fl);a.save();if(o.rot)a.rotate(o.rot*o.f);drawCape(a,q,x,y,u*(o.capeW||1),o.cape,o.rag);a.restore()}
 a.scale(fs,1);if(o.rot)a.rotate(o.rot);
 // chân: pha chạm đất bàn chân lùi, pha nhấc bàn chân đưa tới
 const foot=s=>{if(o.air){const up=(o.vy||0)<0;return s>0?[u*(up?1.35:.9),-u*(up?2.1:.9),up?.3:.5]:[-u*(up?.9:1.2),-u*(up?.25:1.1),.9]}if(run){const k=phs+(s>0?0:Math.PI),cs=Math.cos(k),sn=Math.sin(k);return[hipX+cs*u*1.9,-Math.max(0,-sn)*u*1.55,sn<0?cl(-cs*.9,-.3,.9):0]}return s>0?[u*(.7+Math.max(0,rg.st)*.85),0,0]:[-u*(.75+Math.abs(rg.st)*.75),0,rg.st>.9?.35:0]};
 const lw=o.lw||u*.95,leg=s=>{const p=foot(s),far=s<0,cA=far?C[3]:C[1],k=ik(hipX+s*u*.2,hipY,p[0],p[1]-u*.28,h*.242,-1);taper(a,hipX+s*u*.2,hipY,k[0],k[1],lw*1.08,lw*.78,cA);taper(a,k[0],k[1],k[2],k[3],lw*.8,lw*.56,far?C[3]:o.boot||cA);if(!far){a.fillStyle=C[2];a.beginPath();a.ellipse(k[0]+u*.08,k[1],u*.36,u*.4,0,0,TAU);a.fill();taper(a,lerp(k[0],k[2],.25)+u*.12,lerp(k[1],k[3],.25),k[2]+u*.1,k[3]-u*.2,u*.3,u*.2,C[2])}a.save();a.translate(k[2],k[3]);a.rotate(p[2]);a.fillStyle=C[3];a.beginPath();a.moveTo(-u*.38,-u*.25);a.lineTo(u*.3,-u*.25);a.quadraticCurveTo(u*.95,u*.02,u*.95,u*.28);a.lineTo(-u*.42,u*.28);a.closePath();a.fill();a.restore()};
 // vũ khí và tay
 const ax=cx+u*.42,ay=shY+u*.42,rl=h*.33*rc,tx=ax+Math.cos(wa)*rl+u*.22,ty=ay+Math.sin(wa)*rl*.92+u*.12,arm=ik(ax,ay,tx,ty,h*.17,o.pose==='guard'?1:-1),hx=arm[2],hy=arm[3];
 const straight=['thrust','charge','aim','point'].includes(o.pose),ang=straight?wa*.12:wa-(o.pose?0:(o.wOff==null?.35:o.wOff)),two=TWOH[o.wp]&&!o.offItem;let ext=0;if((o.wp==='whip'||o.wp==='chain')&&o.pose&&!o.wd)ext=Math.sin(cl(pr*1.5,0,1)*Math.PI)*(o.wx||62);
 let ox=cx-u*.35,oy=shY+u*.45,otx=hipX+u*.15+(run?-Math.cos(phs)*u*1.5:u*.1),oty=hipY-u*(run?.7:.1);if(two){otx=hx-Math.cos(ang)*u*1.5;oty=hy-Math.sin(ang)*u*1.5}else if(o.offItem){otx=cx+u*(o.offX||1.3);oty=shY+u*1.9}else if(P0&&!o.wd){otx=cx-u*1.5;oty=shY+u*1.7}
 const off=ik(ox,oy,otx,oty,h*.166,1);
 leg(-1);const armD=(q,x0,y0,far)=>{taper(a,x0,y0,q[0],q[1],u*.76,u*.6,far?C[3]:C[1]);taper(a,q[0],q[1],q[2],q[3],u*.62,u*.42,far?C[3]:o.gaunt||C[1]);if(!far){taper(a,lerp(q[0],q[2],.3),lerp(q[1],q[3],.3),lerp(q[0],q[2],.8),lerp(q[1],q[3],.8),u*.66,u*.52,C[2])}a.fillStyle=o.glove||o.skin||'#c9b49a';a.beginPath();a.arc(q[2],q[3],u*.29,0,TAU);a.fill()};
 if(!two)armD(off,ox,oy,1);if(o.offItem&&!o.offFront)weapon(a,off[2],off[3],o.offA||0,o.offItem,o.ws*(o.offS||1),0,ext*.7);
 if(!o.gown)leg(1);
 // thân
 const tw=o.tw||1,be=o.belly||0,g1=a.createLinearGradient(cx-u*1.2*tw,0,cx+u*1.25*tw,0);g1.addColorStop(0,C[3]);g1.addColorStop(.5,C[0]);g1.addColorStop(1,C[2]);
 const sk=u*(o.skirt||.55),sw=run?Math.cos(phs)*u*.5:0,fl=(rg.vf=damp(rg.vf||0,cl((o.vx||0)*.02,-1.4,1.4),8));
 a.fillStyle=g1;if(o.gown){a.beginPath();a.moveTo(hipX-u*.7*tw,hipY);a.quadraticCurveTo(hipX-u*1.3*tw,-u*1.4,-u*(1.9+fl*.5)*tw,0);for(let i=1;i<7;i++)a.lineTo(lerp(-u*1.9*tw-fl*u*.5,u*1.8*tw-fl*u*.4,i/7),(i%2?-u*.16:0));a.lineTo(u*1.8*tw-fl*u*.4,0);a.quadraticCurveTo(hipX+u*1.3*tw,-u*1.5,hipX+u*.72*tw,hipY);a.fill();a.strokeStyle='rgba(10,4,8,.28)';a.lineWidth=u*.16;for(const q of[-.9,-.2,.5,1.1]){a.beginPath();a.moveTo(hipX+q*u*.4,hipY+u*.2);a.quadraticCurveTo(q*u*.8,-u*1.6,q*u*1.4-fl*u*.4,-u*.1);a.stroke()}}
 else{a.beginPath();a.moveTo(hipX-u*.78*tw,hipY-u*.25);a.lineTo(hipX+(.78*tw+be*.8)*u,hipY-u*.25);a.lineTo(hipX+(.95*tw+be*.6)*u+sw*.7-fl*u*.3,hipY+sk+u*.1);a.lineTo(hipX+u*.35-fl*u*.5+sw*.3,hipY+sk*1.22+u*.12);a.lineTo(hipX-u*.3-fl*u*.6-sw*.3,hipY+sk*.94+u*.1);a.lineTo(hipX-u*1.02*tw-fl*u*.7-sw*.6,hipY+sk*1.12+u*.1);a.closePath();a.fillStyle=o.trimCloth||C[0];a.fill();a.fillStyle='rgba(8,4,8,.25)';a.beginPath();a.moveTo(hipX-u*.3,hipY);a.lineTo(hipX+u*.12,hipY);a.lineTo(hipX-u*.05-fl*u*.5,hipY+sk*1.1);a.lineTo(hipX-u*.6-fl*u*.6,hipY+sk);a.fill()}
 a.fillStyle=g1;a.beginPath();a.moveTo(cx-u*.98*tw,shY+u*.1);a.quadraticCurveTo(cx-u*.5,shY-u*.36,cx,shY-u*.34);a.quadraticCurveTo(cx+u*.6,shY-u*.32,cx+u*.98*tw,shY+u*.12);a.quadraticCurveTo(lerp(cx,hipX,.5)+u*(1.12*tw+be*1.1),lerp(shY,hipY,.55),hipX+u*(.74*tw+be*.8),hipY);a.lineTo(hipX-u*.74*tw,hipY);a.quadraticCurveTo(lerp(cx,hipX,.5)-u*.98*tw,lerp(shY,hipY,.5),cx-u*.98*tw,shY+u*.1);a.fill();
 a.fillStyle='rgba(255,238,205,.13)';a.beginPath();a.ellipse(cx+u*.36,lerp(shY,hipY,.34),u*.48*tw,u*.86,.12,0,TAU);a.fill();a.strokeStyle='rgba(8,4,8,.34)';a.lineWidth=u*.13;a.beginPath();a.moveTo(cx-u*.6*tw,lerp(shY,hipY,.62));a.quadraticCurveTo(cx+u*.1,lerp(shY,hipY,.76),cx+u*(.84*tw+be*.6),lerp(shY,hipY,.58));a.stroke();
 if(o.trim){a.strokeStyle=o.trim;a.lineWidth=Math.max(.8,u*.17);a.beginPath();a.moveTo(cx+u*.05,shY-u*.15);a.lineTo(hipX+u*.12,hipY-u*.2);a.stroke();a.lineWidth=Math.max(1,u*.26);a.beginPath();a.moveTo(hipX-u*.74*tw,hipY-u*.1);a.lineTo(hipX+u*(.74*tw+be*.85),hipY-u*.1);a.stroke();a.fillStyle='#e9cf8a';a.fillRect(hipX-u*.05,hipY-u*.3,u*.4,u*.4)}
 // vai giáp sau, đầu
 const hdx=cx*1.02+Math.sin(lean)*u*.75+u*.1,hdy=shY-u*.78+Math.abs(Math.sin(lean))*u*.18;a.fillStyle=C[3];a.beginPath();a.moveTo(cx-u*.4,shY+u*.05);a.lineTo(hdx-u*.2,hdy+u*.2);a.lineTo(hdx+u*.3,hdy+u*.25);a.lineTo(cx+u*.42,shY+u*.05);a.fill();
 a.fillStyle=o.skin||'#c9b49a';a.beginPath();a.ellipse(hdx,hdy,u*.47,u*.6,0,0,TAU);a.fill();a.beginPath();a.moveTo(hdx+u*.4,hdy-u*.12);a.lineTo(hdx+u*.6,hdy+u*.12);a.lineTo(hdx+u*.36,hdy+u*.2);a.fill();a.fillStyle='rgba(20,8,10,.75)';a.fillRect(hdx+u*.14,hdy-u*.1,u*.2,u*.1);
 if(o.head)o.head(a,hdx,hdy,u);
 if(two)armD(off,ox,oy,1);
 const wx=hx,wy=hy;if(o.wp&&!o.behind)weapon(a,wx,wy,ang,o.wp,o.ws,o.glow,ext,o.tint);armD(arm,ax,ay,0);
 if(o.paul){for(const s of[-1,1]){const px=cx+s*u*.92*tw,py=shY+u*.2;a.fillStyle=s<0?C[1]:o.paul;a.beginPath();a.ellipse(px,py,u*.66,u*.52,s*.25,0,TAU);a.fill();a.strokeStyle='rgba(20,10,8,.5)';a.lineWidth=u*.12;a.beginPath();a.ellipse(px,py+u*.12,u*.6,u*.36,s*.25,.15,Math.PI-.15);a.stroke();a.fillStyle='rgba(255,246,214,.5)';a.beginPath();a.ellipse(px+u*.12,py-u*.2,u*.3,u*.12,s*.2,0,TAU);a.fill()}}
 if(o.offItem&&o.offFront)weapon(a,off[2]+u*.3,off[3]-u*.6,0,o.offItem,o.ws*(o.offS||1),o.offGlow);
 if(o.over)o.over(a,u,cx,shY,hipY);
 // vết nứt vàng: người đá trong triều vỡ dần theo máu
 a.setTransform(Z,0,0,Z,bw/2*Z,top*Z);a.globalCompositeOperation='source-atop';
 if(o.crk>.12){const n=Math.ceil(o.crk*9);a.lineCap='round';for(const[w,co]of[[u*.34,'rgba(190,110,30,.5)'],[u*.13,'#ffe3a0']]){a.strokeStyle=co;a.lineWidth=w;for(let i=0;i<n;i++){let px=Math.sin(i*7.3+rg.sd)*u*1.1,py=-h*(.18+.66*((i*.37+.11)%1));a.beginPath();a.moveTo(px,py);for(let k=0;k<3;k++){px+=Math.sin(i*3.1+k*2.7)*u*.65;py+=Math.cos(i*5.7+k*1.9)*u*.6;a.lineTo(px,py)}a.stroke()}}}
 const s1=a.createLinearGradient(0,-h,0,u);s1.addColorStop(0,'rgba(255,240,205,.10)');s1.addColorStop(.45,'rgba(0,0,0,0)');s1.addColorStop(1,'rgba(10,4,14,.42)');a.fillStyle=s1;a.fillRect(-bw/2,-top,bw,bh);
 if(o.wash){a.fillStyle=o.wash;a.fillRect(-bw/2,-top,bw,bh)}
 if(o.flash>0){a.fillStyle=`rgba(255,250,236,${Math.min(o.h>80?.34:.6,o.flash*(o.h>80?6:9))})`;a.fillRect(-bw/2,-top,bw,bh)}
 // ghép: viền tối, thân, viền sáng
 const X=x-bw/2,Y=y-top;if(OPT.q>0){const b=bufB.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='copy';b.drawImage(bufA,0,0,pw,ph,0,0,pw,ph);b.globalCompositeOperation='source-in';b.fillStyle=o.line||'#120a11';b.fillRect(0,0,pw,ph);const d=.85;for(const[i,j]of[[-d,0],[d,0],[0,-d],[0,d]])c.drawImage(bufB,0,0,pw,ph,X+i,Y+j,bw,bh);
  c.drawImage(bufA,0,0,pw,ph,X,Y,bw,bh);b.fillStyle=o.rim||RIM;b.fillRect(0,0,pw,ph);b.globalCompositeOperation='destination-out';b.drawImage(bufA,0,0,pw,ph,-1.15*Z,1.25*Z,pw,ph);const go=c.globalCompositeOperation,ga=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=ga*(o.rimA||.5);c.drawImage(bufB,0,0,pw,ph,X,Y,bw,bh);c.globalCompositeOperation=go;c.globalAlpha=ga}
 else c.drawImage(bufA,0,0,pw,ph,X,Y,bw,bh);
 // vệt theo mũi vũ khí
 if(o.trail&&SWING[o.pose]&&!o.wd&&pr<.7&&pr>.1){const L=((WL[o.wp]||30)+ext)*o.ws,q=rg.tr||(rg.tr=[]),n={a:ang,x:x+fs*hx,y:y+hy,f:o.f,L,t:0,thr:o.pose==='thrust'},l=q[q.length-1];if(l&&l.f===n.f&&l.t<.05&&!n.thr)for(let i=1;i<5;i++){const k=i/5;q.push({a:lerp(l.a,n.a,k),x:lerp(l.x,n.x,k),y:lerp(l.y,n.y,k),f:n.f,L:lerp(l.L,L,k),t:l.t*(1-k)})}else if(l&&l.t>=.05)q.length=0;q.push(n)}
 rg.hand=[x+fs*hx,y+hy,ang];rg.box=[pw,ph,X,Y,bw,bh];return rg}
function drawTrail(c,rg,col,life=.17){const q=rg&&rg.tr;if(!q||!q.length)return;for(const p of q)p.t+=RDT;while(q.length&&q[0].t>life)q.shift();if(q.length<3||q[0].thr)return;c.save();c.globalCompositeOperation='lighter';const pt=(p,k)=>[p.x+p.f*Math.cos(p.a)*p.L*k,p.y+Math.sin(p.a)*p.L*k];
 for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],k=i/q.length*(1-b.t/life);for(const[in_,al,co]of[[.35,.36,col],[.84,.6,'#fff0cf']]){const p1=pt(a,1.04),p2=pt(b,1.04),p3=pt(b,lerp(1,in_,k)),p4=pt(a,lerp(1,in_,k*.96));c.globalAlpha=al*k;c.fillStyle=co;c.beginPath();c.moveTo(...p1);c.lineTo(...p2);c.lineTo(...p3);c.lineTo(...p4);c.fill()}}c.restore()}
let RIM='#e6c38a';
function RIGS_reset(){for(const k in RIGS)delete RIGS[k];if(P.rig){P.rig.cape=null;P.rig.tr=[]}ghosts.length=0}
const ghosts=[];
