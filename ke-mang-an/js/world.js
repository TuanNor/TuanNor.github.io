// ===== BẢN ĐỒ KHU 1: phòng nối nhau theo sơ đồ khối KMA_13a =====
// y=0 là mép trên phòng; fl = mặt sàn. plat: sàn một chiều; solid: khối đặc; door: cửa sang phòng khác
const ROOMS={
dai:{n:'Đài Sám Hối',w:1300,h:460,th:'dai',map:[0,4,2,1],plat:[[930,300,140],[1080,210,150]],
 door:[{x:1270,to:'cong',tx:70,lb:'Xuống đồi'}],bell:[300],
 npc:[{id:'agathe',x:400,n:'Sơ Agathe'},{id:'ysael',x:560,n:'Ysael'},{id:'marta',x:700,n:'Thợ Rèn Marta'},{id:'aldric',x:860,n:'Aldric'}],
 item:[{id:'cung',x:1150,y:210,k:'wpn',w:'cung',lb:'Cung Dài Thánh Đường'}],bia:[1010]},
cong:{n:'Cổng Khu',w:1100,h:440,th:'ngoai',map:[2,4,2,1],plat:[[330,300,130],[500,210,170]],
 door:[{x:20,to:'dai',tx:1220,lb:'Lên Đài Sám Hối'},{x:1010,to:'san',tx:80,lb:'Cửa Ngách'},{x:590,y:210,to:'hanh',tx:90,ty:900,lb:'Cầu nối',need:'dk2'}],bell:[160],
 npc:[{id:'bertram',x:760,n:'Bertram'}],gate:870},
san:{n:'Sân Duyệt Binh',w:1700,h:640,th:'san',map:[4,4,3,1],
 plat:[[60,485,140],[220,400,150],[60,325,120],[0,250,1270],[700,485,150]],
 door:[{x:30,to:'cong',tx:960,lb:'Cửa Ngách'},{x:20,y:250,to:'hanh',tx:520,ty:900,lb:'Hành Lang Tấu Trình'},{x:1660,to:'kho',tx:80,lb:'Cổng Trong',need:'canve'},{x:900,y:580,to:'tuong',tx:120,ty:150,lb:'Hầm dưới sàn',need:'dk3'},{x:1190,y:250,to:'xuong',tx:790,lb:'Lối tắt Xưởng Họa',need:'dk6'}],
 en:[['linh',520],['linh',600],['cungthu',760,330],['linh',1010],['linh',1090],['cungthu',1150,330]],
 boss:{id:'canve',x:1500,l:1240,r:1660},trap:[{k:'ten',x:640,y:548,dir:1,len:330}],
 dk:[{id:'dk1',x:1150,y:250,n:'Rèm chắn',w:['kiem','phi','song','dao','riu'],g:120},{id:'dk3',x:900,n:'Sàn yếu',w:['khien','truong','riu'],open:'tuong'}],
 wall:[{id:'e1',x:1240,y:172,h:78,w:['khien','truong','riu'],g:180}]},
kho:{n:'Kho Thuế',w:1400,h:760,th:'kho',map:[7,4,3,2],
 plat:[[560,600,130],[720,520,130],[880,440,130],[180,360,1220],[60,610,110],[60,520,110],[60,440,110],[1230,270,150]],
 door:[{x:20,to:'san',tx:1600,lb:'Cổng Trong'},{x:1370,y:360,to:'yen',tx:70,lb:'Hành Lang Yến'},{x:230,y:360,to:'tien',tx:70,lb:'Cầu Thang Ngai',need:'thue'},{x:1360,to:'san',tx:1420,lb:'Cửa một chiều'}],
 en:[['linh',520],['linh',980],['linh',1060],['cungthu',700,470]],boss:{id:'thue',x:360,y:360,l:200,r:900},
 trap:[{k:'nhin',x:840,y:0,oy:372,range:420}],col:[640,840,1020],
 item:[{id:'so',x:1240,k:'key',lb:'Sổ hộ tịch'},{id:'khung',x:1300,k:'key',lb:'Góc Khung Vàng',t:'Một góc khung bị tịch thu vì Họa Sư nộp tranh chưa trọn.'},{id:'be1',x:260,k:'be',n:1,lb:'Bệ vũ khí'}],
 dk:[{id:'dk4',x:100,y:440,n:'Bám tường',w:['giao','kim'],g:200}]},
hanh:{n:'Hành Lang Tấu Trình',w:640,h:960,th:'hanh',map:[4,1,1,3],
 plat:[[0,900,640],[90,800,140],[260,710,150],[420,620,150],[0,540,360],[400,450,130],[240,370,130],[60,290,150],[0,200,640]],noFloor:0,
 door:[{x:600,y:900,to:'san',tx:80,ty:250,lb:'Sân Duyệt Binh'},{x:30,y:540,to:'xuong',tx:70,lb:'Bức Chân Dung Thiếu Góc',need:'khungFix'},{x:610,y:200,to:'lau',tx:70,lb:'Lầu Ca Vũ'},{x:30,y:900,to:'cong',tx:590,ty:210,lb:'Cầu nối',need:'dk2'}],
 bell:[250],bellY:540,npc:[{id:'linus',x:330,y:900,n:'Linus'}],trap:[{k:'lac',x:480,y:900}],en:[['cungthu',330,300],['linh',300,540]],
 dk:[{id:'dk2',x:130,y:900,n:'Công tắc xa',w:['giao','phi','cung','moc'],g:80}],pic:{x:70,y:540}},
lau:{n:'Lầu Ca Vũ',w:1300,h:460,th:'lau',map:[5,1,2,1],plat:[[330,310,160],[600,240,190],[920,310,150]],
 door:[{x:20,to:'hanh',tx:570,ty:200,lb:'Hành Lang'},{x:1280,to:'xuong',tx:450,lb:'Khe nứt',need:'never'}],bell:[140],
 boss:{id:'canu',x:900,l:330,r:1270},trap:[{k:'day',x:1130}],
 item:[{id:'mau',x:1210,k:'key',lb:'Hũ màu vàng'},{id:'be2',x:710,y:240,k:'be',n:2,lb:'Bệ vũ khí'}],
 dk:[{id:'dk5',x:1000,y:310,n:'Chắn bẫy tên',w:['khien','song'],g:220}]},
xuong:{n:'Xưởng Họa Cung Đình',w:900,h:440,th:'xuong',map:[3,2,1,1],plat:[[330,290,160]],
 door:[{x:20,to:'hanh',tx:70,ty:540,lb:'Bức Chân Dung'},{x:860,to:'san',tx:1190,ty:250,lb:'Lối tắt xuống Sân',need:'dk6'}],
 boss:{id:'hoasu',x:560,l:120,r:700},trap:[{k:'gai',x:735,w:54}],dk:[{id:'dk6',x:830,n:'Sàn yếu',w:['khien','truong','riu'],open:'x'}]},
tuong:{n:'Xưởng Tượng',w:1100,h:520,th:'tuong',map:[5,5,2,1],plat:[[40,150,170],[250,255,110],[400,360,110]],
 door:[{x:60,y:150,to:'san',tx:900,lb:'Lên Sân'}],boss:{id:'tuong',x:800,l:560,r:1070},
 trap:[{k:'sap',x:250,y:255,w:110},{k:'gai',x:300,w:80},{k:'nhin',x:540,y:0,range:300}],chest:[{id:'r1',x:1060,g:200}]},
yen:{n:'Hành Lang Yến',w:900,h:420,th:'yen',map:[10,3,1,1],plat:[[380,280,140]],door:[{x:20,to:'kho',tx:1320,ty:360,lb:'Kho Thuế'},{x:870,to:'tiec',tx:70,lb:'Sảnh Tiệc Đông Cứng'}],bell:[200],trap:[{k:'lac',x:620}],en:[['linh',480],['linh',720]]},
tiec:{n:'Sảnh Tiệc Đông Cứng',w:1100,h:460,th:'tiec',map:[11,3,2,1],plat:[],door:[{x:20,to:'yen',tx:810,lb:'Hành Lang Yến'}],boss:{id:'tiep',x:760,l:160,r:1060},dk:[{id:'dk7',x:1060,n:'Công tắc áp lực',w:['truong','bay'],g:260}]},
tien:{n:'Tiền Sảnh',w:800,h:440,th:'tien',map:[7,3,1,1],plat:[],door:[{x:20,to:'kho',tx:290,ty:360,lb:'Cầu Thang Ngai'},{x:740,to:'ngai',tx:80,lb:'Phòng Boss',boss:1}],bell:[260],nen:560},
ngai:{n:'Sảnh Ngai Vàng',w:1150,h:500,th:'ngai',map:[7,2,2,1],plat:[],door:[{x:20,to:'tien',tx:660,lb:'Tiền Sảnh'}],boss:{id:'aurelian',x:860,l:40,r:1110},col:[330,820],throne:575}};
let R=null,rid='',en=[],shots=[],zones=[],fx=[],parts=[],coins=[],traps=[],solids=[],allies=[],safe=[],lock=false,mtraps=[],walls=[];
const flY=()=>R.h-60;
const isOpen=d=>!d.need||S.f[d.need]||(d.need==='khungFix'&&S.f.khungFix);
function enter(id,x,y){R=ROOMS[id];rid=id;S.seen[id]=1;en=[];shots=[];zones=[];fx=[];parts=[];coins=[];allies=[];mtraps=[];lock=false;timers=[];safe=[];
 P.x=x;P.y=y==null?flY():y;P.vx=P.vy=0;P.dash=0;P.climb=0;
 solids=[];walls=(R.wall||[]).filter(w=>!S.f[w.id]).map(w=>({...w}));
 for(const e of R.en||[]){if(S.f['dead_'+rid])break;en.push(spawn(e[0],e[1],e[2]))}
 traps=(R.trap||[]).map(t=>({...t,y:t.k!=='nhin'&&t.y?t.y:flY(),t:rnd(0,1)}));
 const b=R.boss;
 if(b&&!S.f[b.id]){if(b.id==='tiep'&&S.f.tiepTha){if(S.f.tiepAway)en.push(spawn('hoaquai',b.x))}else en.push(spawn(b.id,b.x,b.y))}
 if(b&&b.id==='canve'&&!S.f.canve)solids.push({x:1640,y:0,w:60,h:R.h,gate:1});
 if(id==='kho'&&!S.f.thue)solids.push({x:160,y:200,w:26,h:160,gate:1});
 // Sứ Giả Khinh Miệt đi tuần qua 3 vùng
 if(!S.f.sugia&&['hanh','lau','san'].includes(id)&&sgRoom()===id){const q={hanh:[420,200],lau:[1000,null],san:[600,250]}[id];en.push(spawn('sugia',q[0],q[1]))}
 for(const s of S.shades)if(s.r===id)en.push(spawn('bongan',s.x,s.y,s));
 if(id==='dai'&&S.f.tiepTha)S.f.tiepAway=1;
 if(id==='dai'){S.an=0;P.hp=Math.min(P.hp,mxHP())}
 cam.x=P.x;cam.y=P.y;cam.gy=null;cam.k=0;decals=[];RIGS_reset();buildRoomArt();Snd.amb();$('#tip').style.display='none';UI.room();save()}
const sgRoom=()=>['hanh','lau','san'][Math.floor(S.time/45)%3];
function clearFight(){lock=false}
const plats=()=>{const a=(R.plat||[]).filter((p,i)=>!traps.some(t=>t.k==='sap'&&t.x===p[0]&&t.fall));return a};
function floorAt(x,y,drop){let g=flY();for(const p of plats())if(x>p[0]-8&&x<p[0]+p[2]+8&&p[1]>=y-1&&p[1]<g&&!(drop&&Math.abs(p[1]-y)<6))g=p[1];return g}
function moveX(o,dx,hw=11){let nx=cl(o.x+dx,hw+4,R.w-hw-4);const top=o.y-(o.h||48);
 for(const s of [...solids,...walls.map(w=>({x:w.x,y:w.y,w:22,h:w.h}))])if(o.y>s.y+2&&top<s.y+s.h&&nx+hw>s.x&&nx-hw<s.x+s.w){nx=o.x<s.x+s.w/2?s.x-hw:s.x+s.w+hw}
 if(lock&&R.boss){nx=cl(nx,R.boss.l,R.boss.r)}
 const moved=nx!==o.x;o.x=nx;return moved}
function near(ax,x,y,r=38){return Math.abs(P.x-x)<r&&Math.abs(P.y-(y==null?flY():y))<50}
// vật tương tác gần người chơi
function nearest(){if(lock)return null;
 for(const n of R.npc||[])if(near(0,n.x,n.y))return{k:'npc',o:n,lb:'Nói chuyện với '+n.n};
 for(const b of R.bell||[])if(near(0,b,R.bellY))return{k:'bell',x:b,lb:S.bells[rid]?'Nghỉ ở Chuông Nhỏ':'Đánh thức Chuông Nhỏ'};
 for(const i of R.item||[])if(!S.f['it_'+i.id]&&near(0,i.x,i.y)){if(i.k==='be'&&!beWpn(i.n))continue;return{k:'item',o:i,lb:'Lấy '+(i.k==='be'?WEAPONS[beWpn(i.n)].n:i.lb)}}
 for(const c of R.chest||[])if(!S.f['ch_'+c.id]&&near(0,c.x,c.y))return{k:'chest',o:c,lb:'Mở rương'};
 for(const d of R.dk||[])if(!S.f[d.id]&&near(0,d.x,d.y)){const ok=d.w.some(w=>S.own[w]);return{k:'dk',o:d,ok,lb:ok?'Dấu Khắc: '+d.n:'Dấu Khắc: cần '+d.w.map(w=>WEAPONS[w].n).slice(0,3).join(', ')}}
 for(const d of R.door)if(d.need!=='never'&&near(0,d.x,d.y,34)){if(d.need==='khungFix'&&!S.f.khungFix)return{k:'khung',lb:S.f.it_khung?'Lắp Góc Khung Vàng':'Khung tranh thiếu một góc'};if(!isOpen(d)){if(d.need.startsWith('dk'))continue;return{k:'no',lb:d.lb+' (đang bị chặn)'}}return{k:'door',o:d,lb:d.lb}}
 return null}
const beWpn=n=>{const r=['kiem','giao','khien'].filter(w=>!S.own[w]);if(n===1)return S.f.it_be2?r[0]:r[0];return S.f.it_be1?r[0]:r[1]};
