'use strict';
/* ---------- seviye, yıldız, görev, başarı, hediye ---------- */
const need=l=>4+3*l;              // bir sonraki seviye için yıldız
const DAYK=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const WEEKK=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return DAYK(d)};
const LVQ=[];
function addStars(n){if(!n)return;S.star+=n;S.xp+=n;while(S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;const c=Math.round(60*S.lv*REG[S.open].mul),p=2+Math.floor(S.lv/2);S.cash+=c;S.parts+=p;LVQ.push([S.lv,c,p])}save()}
// k: olay, [kolay, orta, zor], metin
const MT={
 kill:[[60,150,320],'Arabayla {n} zombi ez','Run over {n} zombies'],
 dist:[[500,1400,3000],'{n} metre yol git','Drive {n} meters'],
 air:[[4,12,24],'{n} kez havalan','Get airborne {n} times'],
 flip:[[1,4,8],'{n} takla at','Do {n} flips'],
 barrel:[[6,15,30],'{n} varil patlat','Blow up {n} barrels'],
 crate:[[6,15,28],'{n} kasa yığını kır','Smash {n} crate stacks'],
 coin:[[40,110,220],'Yolda {n} altın topla','Collect {n} coins on the road'],
 fuel:[[1,3,6],'{n} yakıt bidonu al','Pick up {n} fuel cans'],
 robo:[[1,2,4],'{n} kez robota dönüş','Transform into a robot {n} times'],
 combo:[[18,38,65],'{n}x kombo yap','Reach a {n}x combo',1],
 upg:[[1,3,6],'{n} yükseltme yap','Buy {n} upgrades'],
 rkill:[[25,65,140],'Binada {n} zombi vur','Kill {n} zombies in buildings',0,1],
 room:[[3,7,14],'{n} oda temizle','Clear {n} rooms',0,1],
 nade:[[3,8,15],'{n} bomba at','Throw {n} grenades',0,1],
 dash:[[10,25,50],'{n} kez atıl','Dash {n} times',0,1],
 frag:[[3,7,14],'{n} silah parçası topla','Collect {n} weapon parts',0,1],
 boss:[[1,1,3],'{n} patron yen','Defeat {n} bosses',0,1]
};
const mText=(k,n)=>T(MT[k][1],MT[k][2]).replace('{n}',N(n));
function rollM(tier,wk,no){const ks=Object.keys(MT).filter(k=>!no.includes(k)&&(!MT[k][4]||S.arrived[0])&&!(k=='boss'&&tier<1));const k=pick(ks);let n=MT[k][0][tier];if(wk)n=k=='combo'?Math.round(n*1.4):Math.round(n*4);return{k,n,p:0,c:0}}
const DST=[1,2,3],WST=[3,3,4,5,6];
function rollover(){let ch=0;const dk=DAYK(),wk=WEEKK();
  if(!S.day||S.day.d!==dk){const m=[];for(let i=0;i<3;i++)m.push({...rollM(i,0,m.map(a=>a.k)),s:DST[i]});S.day={d:dk,m,ch:[0,0,0],r:3};ch=1}
  if(!S.week||S.week.d!==wk){const m=[];WST.forEach((s,i)=>m.push({...rollM([0,1,1,2,2][i],1,m.map(a=>a.k)),s}));S.week={d:wk,m,ch:[0,0,0],r:3};ch=1}
  if(ch)save()}
// max=1: en yüksek değer görevleri (kombo)
function ev(k,n=1,max){if(n<=0)return;const s=S.st;s[k]=max?Math.max(s[k]||0,n):(s[k]||0)+n;for(const L of[S.day,S.week])if(L)for(const m of L.m)if(m.k==k&&m.p<m.n){m.p=Math.min(m.n,max?Math.max(m.p,n):m.p+n);if(m.p>=m.n&&Game.m!=Menu)UI.note(mText(k,m.n),m.s)}}
const CHR=[[2,4,6],[6,13,21]];
const chestR=(w,i)=>w?{c:[250,500,900][i],p:[6,10,18][i]}:{c:[60,110,180][i],p:[2,3,6][i]};
const gotS=L=>L.m.reduce((a,m)=>a+(m.c?m.s:0),0);
const ACH=[
 {k:'kill',i:'car-profile',n:['Yol canavarı','Road beast'],t:[50,250,1000,3000,10000,30000]},
 {k:'dist',i:'steering-wheel',n:['Uzun yol','Long haul'],t:[500,3000,10000,30000,100000,300000]},
 {k:'flip',i:'arrow-counter-clockwise',n:['Taklacı','Flipper'],t:[1,10,50,200]},
 {k:'combo',i:'fire',n:['Kombo ustası','Combo master'],t:[15,40,80,150]},
 {k:'barrel',i:'bomb',n:['Patlayıcı uzmanı','Demolition'],t:[5,50,200,800]},
 {k:'coin',i:'coins',n:['Altın avcısı','Coin hunter'],t:[50,500,2000,8000]},
 {k:'upg',i:'wrench',n:['Usta tamirci','Mechanic'],t:[3,20,60,150]},
 {k:'rkill',i:'crosshair',n:['Nişancı','Sharpshooter'],t:[20,150,600,2500,8000]},
 {k:'room',i:'buildings',n:['Temizlikçi','Cleaner'],t:[5,30,100,300,800]},
 {k:'boss',i:'skull',n:['Dev avcısı','Boss slayer'],t:[1,5,15,40,100]},
 {k:'frag',i:'puzzle-piece',n:['Parça avcısı','Part hunter'],t:[5,30,80,200,500]},
 {k:'_reg',i:'flag-checkered',n:['Gezgin','Explorer'],t:[1,5,10,20,30,45,60,75,90],x:['Ulaşılan bölge','Regions reached']},
 {k:'_car',i:'car-profile',n:['Koleksiyoncu','Collector'],t:[2,4,6,8,11,15,18],x:['Sahip olunan araç','Cars owned']},
 {k:'_wpn',i:'sword',n:['Silah ustası','Arms dealer'],t:[2,4,6,9,12,15,18,21,24],x:['Sahip olunan silah','Weapons owned']}
];
const AST=[1,2,3,5,8,12,15,18,22];
const aVal=k=>k=='_reg'?S.arrived.reduce((a,b)=>a+b,0):k=='_car'?Object.keys(S.cars).length:k=='_wpn'?Object.keys(S.wpns).length:S.st[k]||0;
const aText=(a,n)=>a.x?T(...a.x):mText(a.k,n);
const GIFT=[['c',80],['s',1],['p',5],['s',2],['c',220],['p',12],['s',5]];
const giftReady=()=>S.gift.d!==DAYK();
const cnt={day:()=>S.day.m.filter(m=>m.p>=m.n&&!m.c).length+CHR[0].filter((n,i)=>gotS(S.day)>=n&&!S.day.ch[i]).length,week:()=>S.week.m.filter(m=>m.p>=m.n&&!m.c).length+CHR[1].filter((n,i)=>gotS(S.week)>=n&&!S.week.ch[i]).length,ach:()=>ACH.filter(a=>{const l=S.ach[a.k]||0;return l<a.t.length&&aVal(a.k)>=a.t[l]}).length};
function migrate(){S.frag=S.frag||{};S.pets=S.pets||{};if(S.pet===undefined)S.pet=null;S.eggs=S.eggs||0;S.mut=S.mut||0;S.isl=S.isl||{t:0,n:3};S.chz=S.chz||{};for(const k in S.pets){const q=S.pets[k];if(q.x!==undefined){delete q.x;S.mut+=8}q.s=q.s||[0,0,0]}if(!S.seen)S.seen=S.runs?NEWS[1].v:NEWS[0].v;for(const k of['arrived','best','won','rb'])while(S[k].length<REG.length)S[k].push(0);S.won.forEach((w,i)=>{if(w)S.open=Math.max(S.open,Math.min(REG.length-1,i+1))});S.st=S.st||{};S.ach=S.ach||{};if(!S.st.kill&&S.kills)S.st.kill=S.kills;if(!S.st.boss){const w=S.won.filter(Boolean).length;if(w){S.st.boss=w;S.st.room=w*6}}if(!S.st.dist){const d=S.best.reduce((a,b)=>a+b,0);if(d)S.st.dist=Math.round(d)}if(!S.st.combo&&S.combo)S.st.combo=S.combo;S.won.forEach((w,i)=>{if(w)S.rb[i]=10});if(!S.cars[S.car])S.car=0;rollover();save()}

// biten her görevi, başarıyı ve sandığı tek seferde toplar
function claimAll(){let st=0,c=0,p=0;for(const[L,w]of[[S.day,0],[S.week,1]]){for(const m of L.m)if(!m.c&&m.p>=m.n){m.c=1;st+=m.s;p+=m.s}CHR[w].forEach((n,i)=>{if(!L.ch[i]&&gotS(L)>=n){L.ch[i]=1;const R=chestR(w,i);c+=Math.round(R.c*REG[S.open].mul);p+=R.p}})}
  for(const a of ACH){let l;while((l=S.ach[a.k]||0)<a.t.length&&aVal(a.k)>=a.t[l]){S.ach[a.k]=l+1;st+=AST[l]}}S.cash+=c;S.parts+=p;addStars(st);save();return{st,c,p}}
/* ---------- küçük resimler: modellerden bir kez çizilir ---------- */
const TB={};
function partGeo(k){const K=new Kit(),st=0x9aa0aa,dk=0x3d3f46,Y=0xe8b23c,R=0xb8321f,H2=Math.PI/2;
  if(k=='eng'){K.box(0,0,0,1.5,.8,1,st);K.box(0,-.55,0,1.2,.4,.8,dk);for(let i=0;i<4;i++)K.cyl(-.55+i*.37,.62,.2,.14,.5,dk);K.box(0,.5,-.2,1.4,.24,.4,R);K.cyl(.88,0,.1,.34,.12,Y,H2);K.cyl(.88,-.45,.1,.2,.12,dk,H2);K.cyl(-.3,.95,-.2,.3,.22,0xd8dbe0)}
  if(k=='gear'){K.cyl(0,0,0,.13,2.4,st,H2);[[-.7,.62],[-.2,.45],[.3,.7],[.8,.38]].forEach(([x,r],j)=>{K.cyl(x,0,0,r,.26,j%2?Y:st,H2);for(let i=0;i<12;i++){const a=i*TAU/12;K.box(x,Math.cos(a)*r,Math.sin(a)*r,.26,.14,.14,j%2?Y:st)}})}
  if(k=='nit'){for(const x of[-.42,.42]){K.cyl(x,0,0,.36,1.3,0x2f7fd0);K.cone(x,.85,0,.36,.42,0x2f7fd0);K.cyl(x,1.1,0,.1,.24,Y);K.cyl(x,.1,0,.37,.3,0xf2f0ea)}K.box(0,-.2,0,1.6,.14,.8,dk)}
  if(k=='wt'){K.cyl(0,0,0,1,.34,dk,0,H2);K.cyl(0,0,.05,.74,.34,0x55585f,0,H2);K.cyl(0,0,.1,.3,.36,st,0,H2);K.cyl(0,0,.14,.12,.36,0x18191c,0,H2)}
  if(k=='arm'){K.cyl(0,0,0,.8,.14,0xb9bec8,0,H2);for(let i=0;i<11;i++){const a=i*TAU/11;K.cone(Math.cos(a)*.86,Math.sin(a)*.86,0,.2,.44,0xe4e8ee,a-H2+.5)}K.cyl(0,0,.06,.3,.14,R,0,H2);K.cyl(0,0,.1,.1,.14,dk,0,H2)}
  if(k=='fuel'){K.box(0,0,0,1.3,1.5,.6,R);K.box(0,0,.31,.8,.12,.04,0xf0a090,.7);K.box(0,0,.31,.8,.12,.04,0xf0a090,-.7);K.box(-.2,.95,0,.6,.14,.2,dk);K.cyl(.45,.92,0,.15,.34,Y)}
  return K.geo()}
function makeThumbs(){
  const W=220,H=150;let r;try{r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){return}
  r.setSize(W,H);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.2;const s=new THREE.Scene(),c=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);s.add(new THREE.HemisphereLight(0xffffff,0x887766,2.6));const l=new THREE.DirectionalLight(0xffffff,3);l.position.set(-2,4,5);s.add(l);
  const shot=(k,g,ry,rx=.2)=>{const m=new THREE.Mesh(g,LAM);m.rotation.set(0,ry,0);s.add(m);m.updateMatrixWorld();const b=new THREE.Box3().setFromObject(m),o=b.getCenter(new V3()),z=b.getSize(new V3());const h=Math.max(z.y*.56+z.z*.12,z.x*.53/(W/H));c.left=-h*W/H;c.right=h*W/H;c.top=h;c.bottom=-h;c.updateProjectionMatrix();c.position.copy(o).add(new V3(0,Math.sin(rx)*20,Math.cos(rx)*20));c.lookAt(o);r.render(s,c);TB[k]=r.domElement.toDataURL('image/png');s.remove(m)};
  CARD.forEach((d,i)=>shot('car'+i,GEO[d.m],1.05));WPN.forEach((w,i)=>shot('wpn'+i,GEO[w.m],-Math.PI/2+.25,.1));
  for(const k of['eng','gear','nit','wt','arm','fuel'])shot(k,partGeo(k),k=='wt'||k=='arm'?-.35:-.5);
  shot('tire',CARS.truck.wheels[0].geo,1.15);shot('gun',GEO.blaster_d,-Math.PI/2+.25,.1);shot('chest',GEO.chest,-.5);{const K=new Kit(),sp=new THREE.SphereGeometry(1,18,14),E1=(x,y,z,a,b,d,k)=>K.add(sp,new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion(),new V3(a,b,d)),k);E1(0,0,0,.78,1,.78,0x9ad86a);E1(0,.16,0,.66,.95,.66,0x9ad86a);for(const[x,y,z,q]of[[.4,.45,.55,.2],[-.45,.1,.6,.24],[.1,-.5,.62,.19],[.62,-.15,.4,.15],[-.2,.75,.5,.14]])E1(x,y,z,q,q*1.1,q*.6,0x7a3fb8);shot('egg',K.geo(),.1,.1)}
  PET.forEach((P,i)=>{const A=new Actor(P.r,1,P.tint);A.play(P.fly?'Flying_Idle':'Idle');A.mx.update(.2);A.root.rotation.y=.55;s.add(A.root);A.root.updateMatrixWorld(true);const h=.62;c.left=-h*W/H;c.right=h*W/H;c.top=h;c.bottom=-h;c.updateProjectionMatrix();c.position.set(0,.5+4,20);c.lookAt(0,.5,0);r.render(s,c);TB['pet'+i]=r.domElement.toDataURL('image/png');s.remove(A.root)});shot('crate',GEO.crate,-.5);
  r.dispose();r.forceContextLoss&&r.forceContextLoss()}
const img=(k,c='')=>TB[k]?`<img class="${c}" src="${TB[k]}" alt="" draggable="false">`:'';
