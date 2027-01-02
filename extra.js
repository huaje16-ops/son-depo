'use strict';
/* ================= rastgele olaylar ================= */
const EVT=[
 {k:'sand',i:'wind',n:['Kum Fırtınası','Sandstorm'],d:['Görüş az, rüzgâr ters · +%35 para','Low visibility, headwind · +35% cash'],m:1.35},
 {k:'night',i:'moon-stars',n:['Gece Baskını','Night Raid'],d:['Karanlık, daha çok zombi · +%30 para','Dark, more zombies · +30% cash'],m:1.3},
 {k:'meteor',i:'meteor',n:['Meteor Yağmuru','Meteor Shower'],d:['Kırmızı halkadan kaç · +%35 para','Dodge the red rings · +35% cash'],m:1.35},
 {k:'moon',i:'planet',n:['Düşük Yerçekimi','Low Gravity'],d:['Uzun uçuş, 2 kat uçuş parası','Long jumps, double air cash'],m:1.1},
 {k:'gold',i:'coins',n:['Altın Yağmuru','Gold Rain'],d:['Gökten altın yağıyor!','Coins fall from the sky!'],m:1}];
Object.assign(Drive,{
  evStart(){this.ev=null;this.em=1;this.evT=1.5;this.mt=[];
    if(this.ch){this.lastEv=null;return}const f=window.FEV;if(f!==undefined)this.ev=EVT[f]||null;else if(S.runs>=3&&Math.random()<.5)this.ev=pick(EVT.filter(e=>e.k!=this.lastEv));
    this.lastEv=this.ev&&this.ev.k;const e=this.ev,U=this.bd.sky.material.uniforms,tint=(c,a)=>{for(const k of['a','b','c'])U[k].value.lerp(col(c),a);for(const m of this.bd.L)m.material.color.lerp(col(c),a);scene.fog.color.lerp(col(c),a)};
    if(!e)return;this.em=e.m;
    if(e.k=='sand')tint(0xd9a25e,.78);
    if(e.k=='night'){tint(0x070b1e,.86);const g0=col(rgL(this.rg)),dk=(g0.r+g0.g+g0.b)/3<.13;hemi.intensity*=dk?.72:.36;hemi.color.lerp(col(0x8fb0ff),.6);sun.intensity*=dk?.62:.3;sun.color.set(0xa8c0ff);
      const L=new THREE.Mesh(new THREE.ConeGeometry(2.3,9,20,1,true),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.17,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));L.rotation.z=Math.PI/2;L.position.set(this.car.L+4.5,.62,0);L.userData.own=1;this.car.g.add(L);
      const q=[];for(const a of this.q){q.push(a);if(a[1]=='z'&&Math.random()<.45)q.push([a[0]+rnd(.6,2),'z',a[2]])}this.q=q.sort((a,b)=>a[0]-b[0])}
    if(e.k=='meteor')tint(0x5a1c2c,.45);if(e.k=='moon')tint(0x6a70d8,.35)},
  evUpdate(dt){const c=this.car,e=this.ev,cv=this.caveAt(c.x);hemi.intensity=this.hi*(this.un?1:1-.3*cv);if(!e)return;const live=!this.done&&c.hp>0;
    const un=!!this.un;if(e.k=='sand'&&!un){const D=this.cd||20;scene.fog.near=D*.72;scene.fog.far=D+17;if(live&&c.on&&!(c.robo>0))c.vx-=1.1*dt;
      if(Math.random()<dt*26)PN.emit({x:this.cx+rnd(4,16),y:this.cy+rnd(-4,7),z:rnd(-2,4),vx:rnd(-26,-17),vy:rnd(-1,1),l:rnd(.7,1.2),s:rnd(2.4,4),s1:rnd(5,7),f:pick([1,2]),c:0xe8b878,a:.2,hold:1});
      if(Math.random()<dt*40)PN.emit({x:this.cx+15,y:this.cy+rnd(-5,7),z:rnd(-3,4),vx:-28,l:1,s:rnd(.06,.13),f:0,c:0xf4d8a0,hold:1})}
    if(e.k=='moon'&&Math.random()<dt*8)PA.emit({x:c.x+rnd(-10,16),y:this.T.h(c.x)+rnd(0,2),z:rnd(-4,3),vy:rnd(.6,1.6),l:2,s:rnd(.08,.2),f:7,c:0xb0b8ff});
    this.evT-=dt;
    if(e.k=='meteor'){if(live&&!un&&this.evT<=0&&c.x<this.rg.dist-20){this.evT=rnd(.9,1.7);const x=c.x+c.vx*1.15+rnd(-4,10);this.mt.push({x,t:0})}
      for(let i=this.mt.length-1;i>=0;i--){const m=this.mt[i],L=1.15,p=m.t/L,h=this.T.h(m.x);m.t+=dt;PA.emit({x:m.x,y:h+.5,z:1.2,l:.07,s:5.2-p*1.8,f:14,c:0xff3020,a:.8});
        const x=m.x+(1-p)*15,y=h+(1-p)*25;for(let k=0;k<2;k++)PA.emit({x:x+rnd(-.3,.3),y:y+rnd(-.3,.3),z:.2,vx:5,vy:8,l:.35,s:2,s1:.5,f:pick([0,3]),c:0xffb040,c1:0xff2000});PN.emit({x,y,z:.3,l:.05,s:1.3,f:0,c:0x3a1c14,hold:1});
        if(m.t>=L){this.mt.splice(i,1);this.blast(m.x,h+.5,3.1,70);FX.chunks(m.x,h+.4,9,this.rg.dirt[0],0,h);if(Math.abs(c.x-m.x)<2.4)this.hurt(c.mhp*.035,'meteor')}}}
    if(e.k=='gold'&&live&&this.evT<=0&&this.it.length<60){this.evT=rnd(.14,.3);const x=c.x+c.vx*.9+rnd(-2,18),o={x,t:'coin',on:1,w:.7,y:this.cy+9,fall:rnd(7,10),m:prop('coin',.85)};o.m.position.set(x,o.y,0);scene.add(o.m);this.it.push(o)}},
/* ================= yol ayrımı ================= */
  forkStart(){const d=this.rg.dist;this.forks=[];this.sg=[];this.px=0;this.eg=0;const L=d<800?170:d<1000?220:280;const P=d<600||this.ch?[]:[.42];for(const p of P)this.forks.push({x0:d*p,x1:d*p+L,st:0,T:0})},
  forkUpdate(dt){const c=this.car;for(const f of this.forks){if(f.st==0&&c.x>f.x0-94){if(this.done||c.hp<=0||c.x>f.x0-76){f.st=3;continue}f.st=1;f.T=0;UI.fork(this);AU.play('power',.5,.8)}
      if(f.st==1){f.T+=dt;slowmo(.28,.06);$('#dfork i').style.transform=`scaleX(${clamp(1-f.T/.95,0,1)})`;if(f.T>.95||this.done)this.pickFork(1)}}},
  pickFork(k){const f=this.forks.find(f=>f.st==1);if(!f)return;f.st=2;f.k=k;UI.fork(null);const{x0,x1}=f,T0=this.T;const M={x0,x1,k};if(k<0){f.th=undPick();f.rg=this.undRg(f.th);M.th=f.th;M.rg=f.rg}T0.mods.push(M);if(k>0)T0.ramps=T0.ramps.filter(R=>R[0]+R[1]<x0-4||R[0]>x1+2);else T0.ramps=T0.ramps.filter(R=>R[0]+R[1]<x0-4||R[0]>x0+36&&R[0]+R[1]<x1-36||R[0]>x1+2);
    for(const i in T0.ch)if(+i>=Math.floor((x0-2)/T0.CL)){dropTree(T0.ch[i]);delete T0.ch[i]}
    const q=this.q.slice(this.qi).filter(a=>a[0]<x0-6||a[0]>x1+6),A=(x,...r)=>q.push([x,...r]);let x;
    const coins=(x,y=1.1)=>{for(let i=0;i<6;i++)A(x+i*1.1,'coin',y+Math.sin(i/5*Math.PI)*1.2)},mid=(x0+x1)/2;
    if(k>0){for(x=x0+16;x<x1;x+=rnd(17,26))for(let i=0;i<1+(Math.random()<.4);i++)A(x+i*1.3,'z',Math.random()<.7?'walker':'runner');for(x=x0+24;x<x1-10;x+=rnd(28,36))coins(x);A(mid+rnd(-10,10),'fuel')}
    else{const mx=Object.entries(this.rg.mix).filter(e=>e[0]!='spitter'),tot=mx.reduce((a,b)=>a+b[1],0),kind=()=>{let t=Math.random()*tot;for(const[k,w]of mx){t-=w;if(t<=0)return k}return'walker'};
      for(x=x0+14;x<x1;x+=rnd(6,10)){const n=2+(Math.random()*3|0);for(let i=0;i<n;i++)A(x+i*rnd(.8,1.5),'z',kind())}if(this.ri>1)A(mid,'z','brute');
      const ob=['barrel','mine','crate','spike','fire'].slice(0,this.ri>2?5:3);for(x=x0+30;x<x1-8;x+=rnd(20,30))if(!T0.rampAt(x)&&!T0.rampAt(x+3))A(x,pick(ob));
      for(x=x0+22;x<x1-10;x+=rnd(13,20))coins(x);for(const p of this.rg.dist<1000?[.3,.56,.82]:[.2,.36,.52,.68,.84])A(lerp(x0,x1,p),'chest');A(mid+18,'nitro',.9);A(lerp(x0,x1,.7),'fuel')}
    this.q=q.sort((a,b)=>a[0]-b[0]);this.qi=0;ev('fork');
    // yol ağzındaki tabela
    {const K=new Kit(),X=x0-10,y=T0.h(X);K.cyl(X,y+1.9,-3,.13,3.8,0x5c3a1e);K.box(X+.3,y+3.3,-2.9,3.2,.9,.14,k>0?0x3f8f3a:0xb8321f,k>0?.18:-.18);K.box(X+.3,y+3.3,-2.8,2.7,.16,.06,0xfff0c8,k>0?.18:-.18);K.cone(X+1.95,y+3.3+(k>0?.3:-.3),-2.8,.3,.6,0xfff0c8,-Math.PI/2+(k>0?.18:-.18));const m=K.mesh();scene.add(m);this.sg.push(m)}
    UI.toast(k>0?T('ÜST YOL','HIGH ROAD'):T('ALT YOL','LOW ROAD'),1);AU.play('skid',.3)},
  caveAt(x){let s=0;for(const m of this.T.mods)if(m.k<0)s=Math.max(s,smooth((x-m.x0-4)/16)*smooth((m.x1-4-x)/16));return s},
  chest(o){const c=this.car;this.addCash('coin',16,o.x,o.y+2.2,1.5);const n=2+Math.floor(this.ri/4);this.px+=n;float(o.x+.6,o.y+3.1,`+${n} ${T('HURDA','SCRAP')}`,'#a8d0ff');AU.play('door',.6);AU.play('cash',.6);FX.ring(o.x,o.y+.6,0xffe080,7);for(let i=0;i<10;i++)PA.emit({x:o.x,y:o.y+.6,z:.6,vx:rnd(-4,6)+c.vx*.5,vy:rnd(3,9),g:16,l:.7,s:.35,f:7,c:0xffd84a});
    if(petOk()&&Math.random()<.06){this.eg++;S.eggs++;UI.toast(T('ZOMBİ YUMURTASI!','ZOMBIE EGG!'));AU.play('gem',.8)}},
/* ================= robot ================= */
  rage(n){const c=this.car;if(c.robo>0||this.done||c.rage>=1)return;const F=this.ch?520:this.rg.dist*.48;c.rage=Math.max(c.rage,Math.min(1,c.rage+n*[.02,.015,.012,.0105,.0095][Math.min(4,this.ri)]*(this.ch?3:1),Math.max(0,c.x-c.rg0)/(c.st.t=='titan'?F*.6:F)));if(c.rage>=1){AU.play('power',.8,.7);if(!S.tut.rb){S.tut.rb=1;UI.toast(T('Robot düğmesine bas!','Tap the robot button!'))}}},
  toRobo(){const c=this.car;if(c.robo>0){this.bzFire(1);return}if(c.rage<1||c.robo>0||this.done||c.hp<=0)return;c.rage=0;c.robo=c.rbM=8;c.rt=0;this.rn=(this.rn||0)+1;c.pc=0;c.ph=0;c.rj=0;c.pu=0;if(!c.rb){c.rb=buildRobo(c);scene.add(c.rb.g)}c.rb.g.visible=true;c.a=((c.a+Math.PI)%TAU+TAU)%TAU-Math.PI;
    c.y=Math.max(c.y,this.T.h(c.x)+c.hc);c.vy=7;c.w=0;c.stuck=c.out=c.up=0;ev('robo');slowmo(.3,.55);shake(.6);AU.play('roar',.5,.7);AU.play('metal1',.9,.7);AU.play('win',.4,1.4);FX.ring(c.x,c.y+1.6,0xffe080,13);flash.position.set(c.x,c.y+2,3);flash.intensity=120;flash.color.setHex(0xffe0a0);FX.spark(c.x,c.y+1,16);UI.toast(T('DÖNÜŞÜM!','TRANSFORM!'));this.stomp(5)},
  stomp(r){const c=this.car,y=this.T.h(c.x);shake(.55);AU.play('slam',.9);FX.dust(c.x,y,12,this.rg.gr);FX.ring(c.x,y+.5,0xffc060,r*2.3);for(const z of this.z)if(z.st<2&&Math.abs(z.x-c.x)<r){z.hp-=z.d.big?z.mh*.85:1e12;if(z.hp<=0)this.kill(z,Math.sign(z.x-c.x||1)*9+c.vx*.5)}for(const o of this.it)if(o.on&&OBS[o.t]&&Math.abs(o.x-c.x)<r)this.brk(o,8)},
  roboPhys(dt){const c=this.car,g=this.T.h(c.x)+c.hc,run=!this.done;const v=run?(IN.brake?5:15+c.st.vm*.22):0;c.vx=damp(c.vx,v,2.6,dt);c.vy-=30*dt;
    if(run&&IN.boost&&c.on&&c.rt>.5){c.vy=14;c.rj=1;c.on=0;AU.play('jump',.6,.6)}
    c.x+=c.vx*dt;c.y+=c.vy*dt;const h=this.T.h(c.x)+c.hc;if(this.caveAt(c.x)>.5&&c.y>h+3){c.y=h+3;c.vy=Math.min(0,c.vy)}if(c.y<=h){c.y=h;const hard=c.vy<-7;c.vy=0;c.on=2;if(c.rj&&hard){c.rj=0;this.stomp(6.5)}}else if(c.y-h<.5&&!c.rj&&c.vy<=0&&c.rt>.6){c.y=h;c.vy=0;c.on=2}else c.on=0;
    c.a=damp(c.a,0,9,dt);c.w=0;c.vf=c.vx;c.gas=0;c.bo=false;c.tl=0;for(const w of c.W)w.c=.13},
  robo(dt){const c=this.car;if(!(c.robo>0))return;c.robo-=dt;c.rt+=dt;c.airT=0;c.flip=0;c.stuck=0;c.pc-=dt;c.pu=Math.max(0,c.pu-dt*5);
    let hit=0;if(c.pc<=0&&c.rt>.35){for(const z of this.z){const d=z.x-c.x;if(z.st<2&&d>-1.6&&d<4.2&&z.y<c.y+4){z.hp-=z.d.big?z.mh*.75:1e12;hit=1;z.A.flash();FX.spark(z.x,z.y+1,5);if(z.hp<=0)this.kill(z,c.vx+rnd(6,12));else z.x+=1.4}}
      for(const o of this.it){const d=o.x-c.x;if(o.on&&OBS[o.t]&&!o.fly&&d>-1.5&&d<3.9&&o.y<c.y+3){hit=1;if(o.t=='wreck'){o.hitc=1;o.fly={vx:c.vx+9,vy:9,r:-5};this.addCash('kill',4,o.x,o.y+2);AU.play('crash',.7)}else{this.addCash('kill',2);this.brk(o,c.vx)}}}
      if(hit){c.pc=.16;c.pu=1;c.ps=!c.ps;shake(.2);AU.play(pick(['hit1','hit2']),.7,.7);E.stop=Math.max(E.stop,.018)}}
    this.bzFire();if(c.robo<=0){c.robo=0;c.rg0=c.x;c.rb.g.visible=false;c.g.visible=true;c.g.scale.setScalar(1);c.y+=.9;c.vy=5;c.a=Math.atan(this.T.slope(c.x));FX.boom(c.x,c.y,.6);FX.ring(c.x,c.y+1,0x80d0ff,8);AU.play('metal2',.9,.7)}},
  roboView(dt){const c=this.car,R=c.rb,t=smooth(c.rt/.42),q=smooth(c.robo/.3),k=Math.min(t,q),gy=c.y-c.hc;c.g.visible=k<.55;if(c.g.visible){c.g.scale.setScalar(1-k*.8);c.g.rotation.z=c.a+k*1.5;c.g.position.y=gy+k*2}
    R.g.visible=k>.2;R.g.position.set(c.x,gy,0);{const u=(.25+.75*k+Math.sin(k*Math.PI)*.18)*1.22;R.g.scale.set(u*1.12,u,u*1.3)}const o=c.ph;c.ph+=c.vx*dt*.62;const s=Math.sin(c.ph),air=!c.on&&c.y-c.hc>this.T.h(c.x)+.5;if(!air&&Math.sign(Math.sin(o))!=Math.sign(s)&&k>.9){AU.play('slam',.22,1.3);shake(.13);FX.dust(c.x+(s>0?.8:-.4),gy,3,this.rg.gr)}
    const L=R.p;for(const[j,g]of[[0,1],[1,-1]]){const w=s*g,cs=Math.cos(c.ph)*g;L.hip[j].rotation.z=air?.9-j*.5:w*.78+.12;L.kne[j].rotation.z=air?-1.3:-(.22+.85*Math.max(0,cs));const pu=c.pu>0&&(c.ps?1:0)==j;L.sh[j].rotation.z=pu?1.55*Math.min(1,c.pu*1.6)+.1:-w*.75+.1;L.el[j].rotation.z=pu?.15:.95}
    R.b.position.y=2.1+Math.abs(Math.cos(c.ph))*.12-(air?.1:0);R.b.rotation.z=-.16;R.g.rotation.y=-.42;if(R.saw)R.saw.rotation.z-=dt*24;if(c.robo<1.6&&Math.sin(this.t*26)>0)R.eye.material.color.set(0xff4030);else R.eye.material.color.set(0x70f4ff);
    blob(c.x,this.T.h(c.x),0,5.4,Math.atan(this.T.slope(c.x)));if(Math.random()<.5)PA.emit({x:c.x-1.1,y:gy+3.1,z:.2,vx:c.vx*.3-3,vy:-1,l:.25,s:.7,s1:.2,f:3,c:0xffb040,c1:0xff3010})},
  extraFree(){for(const m of this.sg||[])dropTree(m);this.sg=[];this.mt=[];if(this.car.rb)dropTree(this.car.rb.g);if(this.pt){freeActor(this.pt.A);this.pt=null}UI.fork(null)}
});
const rgL=r=>r.gr;
const OBS={crate:1,barrel:1,wreck:1,spike:1,mine:1,rock:1,fire:1,wall:1};
/* robot gövdesi arabanın kendi parçalarından kurulur */
function mainCol(geo){const c=geo.attributes.color,m={};let b=null;for(let i=0;i<c.count;i+=3){const r=c.getX(i),g=c.getY(i),l=c.getZ(i),x=Math.max(r,g,l),n=Math.min(r,g,l);if(x<.12||(x-n)/x<.35)continue;const k=(r*6|0)+'_'+(g*6|0)+'_'+(l*6|0),q=m[k]||(m[k]={n:0,r,g,l});q.n++;if(!b||q.n>b.n)b=q}return b?new THREE.Color(b.r,b.g,b.l).getHex():0xc8d0da}
function buildRobo(c){const C=CARS[c.D.m],M=mainCol(C.body),st=0x8a8f99,dk=0x34363d,lt=0xd4d8de,g=new THREE.Group(),b=new THREE.Group(),p={hip:[],kne:[],sh:[],el:[]},wg=C.wheels[0].geo,W=(P,x,y,z,s)=>{const m=new THREE.Mesh(wg,LAM);m.scale.setScalar(s);m.rotation.y=Math.PI/2;m.position.set(x,y,z);m.castShadow=true;P.add(m)};
  const part=(P,x,y,z,f)=>{const q=new THREE.Group();q.position.set(x,y,z);const K=new Kit();f(K);q.add(K.mesh());P.add(q);return q};
  [.58,-.58].forEach((z,j)=>{const s=Math.sign(z),h=part(g,0,2.1,z,K=>{K.cyl(0,0,0,.3,.5,dk,0,Math.PI/2);K.box(0,-.5,0,.5,.95,.46,st);K.box(.08,-.5,s*.06,.46,.6,.46,M)});const k=part(h,0,-1,0,K=>{K.cyl(0,0,0,.27,.54,dk,0,Math.PI/2);K.box(0,-.48,0,.6,.86,.56,M);K.box(.1,-.34,0,.5,.3,.6,lt);K.box(.22,-.96,0,1.2,.28,.66,dk);K.box(.66,-.9,0,.36,.34,.62,M)});W(k,-.1,-.5,s*.42,1.05);p.hip.push(h);p.kne.push(k)});
  b.position.y=2.1;g.add(b);{const K=new Kit();K.box(0,.1,0,.72,.42,1.1,dk);K.box(.1,.5,0,.6,.5,.8,st);K.box(0,1.95,0,.9,.4,1.5,dk);for(const z of[-.3,.3]){K.cyl(-.62,1.5,z,.18,1,0xc23a2a);K.cone(-.62,.86,z,.24,.34,dk)}b.add(K.mesh())}
  {const q=new THREE.Group();q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V3(0,0,1),new V3(1,0,0),new V3(0,1,0)));const L=C.box.max.z-C.box.min.z,k=1.95/L;q.scale.set(1.3/1.5,k*1.25,k);q.position.set(-.5,1.2,0);const m=new THREE.Mesh(C.body,LAM);m.castShadow=true;q.add(m);b.add(q)}
  [.98,-.98].forEach((z,j)=>{const s=Math.sign(z),h=part(b,0,1.9,z,K=>{K.cyl(0,0,0,.3,.6,dk,0,Math.PI/2);K.box(0,.12,s*.06,.74,.5,.56,M);K.box(0,-.5,0,.38,.8,.38,st)});W(h,0,.1,s*.42,1.15);const e=part(h,0,-.95,0,K=>{K.cyl(0,0,0,.24,.46,dk,0,Math.PI/2);K.box(0,-.5,0,.56,.85,.54,M);K.box(0,-.34,0,.6,.2,.58,lt);K.box(0,-1.12,0,.56,.5,.56,dk);for(let i=0;i<3;i++)K.box(.3,-1.12,-.18+i*.18,.12,.4,.13,lt)});p.sh.push(h);p.el.push(e)});
  let saw=null;if(c.saw){const Q=new Kit();Q.cyl(0,0,0,.62,.08,0xc9ccd2,0,Math.PI/2);for(let i=0;i<11;i++)Q.cone(Math.cos(i*TAU/11)*.68,Math.sin(i*TAU/11)*.68,0,.15,.34,0xeef1f5,i*TAU/11-Math.PI/2);saw=Q.mesh();saw.position.set(0,-1.35,.36);p.el[0].add(saw)}
  {const B=new Kit();B.cyl(0,0,0,.25,2.3,0x59613f);B.cyl(0,1.2,0,.33,.3,0x2a2c26);B.cyl(0,-1.2,0,.31,.26,0x2a2c26);B.cyl(0,.35,0,.27,.16,0xe0a030);B.box(.3,.1,0,.16,.5,.2,0x2a2c26);B.cyl(0,1.37,0,.2,.06,0xb8321f);const m=B.mesh(),q=new THREE.Group();q.add(m);m.rotation.z=-Math.PI/2;q.position.set(.35,2.62,.86);b.add(q);p.bz=q}
  if(c.gun){const m=prop(c.st.gun>=6?'blaster_p':c.st.gun>=3?'blaster_d':'blaster_h',1.7);m.rotation.y=-Math.PI/2;m.position.set(.1,2.45,-.72);b.add(m)}
  const hd=part(b,.05,2.42,0,K=>{K.box(0,0,0,.56,.52,.56,M);K.box(.06,-.12,0,.56,.24,.44,lt);K.box(0,.3,0,.3,.14,.2,0xffc62e);for(const z of[-.36,.36])K.cone(-.05,.34,z,.1,.6,lt,.12)});const eye=new THREE.Mesh(new THREE.BoxGeometry(.06,.13,.46),new THREE.MeshBasicMaterial({color:0x70f4ff}));eye.position.set(.31,.08,0);eye.userData.own=1;hd.add(eye);
  return{g,b,p,saw,eye}}
/* ================= evcil hayvanlar ================= */
const PET=[
 {k:'dog',r:'wolf_cartoon',h:.95,q:0,tint:0xb4f09a,n:['Zombi Köpek','Zombie Dog'],d:['Yakındaki zombiyi atlayıp ısırır','Leaps at nearby zombies']},
 {k:'skull',r:'ghost_skull',h:.85,q:0,fly:1,n:['Uçan Kafa','Flying Skull'],d:['Uzaktan hızlı hızlı ateş eder','Shoots quickly from afar']},
 {k:'mush',r:'mushroom_king',h:1,q:0,n:['Mantarcık','Shroomling'],d:['Seni ve arabanı iyileştirir','Heals you and your car']},
 {k:'yeti',r:'yeti',h:1.1,q:1,n:['Minik Yeti','Baby Yeti'],d:['Zombileri dondurur','Freezes groups of zombies']},
 {k:'alien',r:'alien_big',h:1.1,q:1,n:['Uzaylı Yavru','Alien Pup'],d:['Şimşeği 3 zombiye sıçrar','Lightning jumps to 3 zombies']},
 {k:'demon',r:'demon',h:1.1,q:2,n:['Ateş Yavrusu','Fire Imp'],d:['Patlayan ateş topu atar','Throws exploding fireballs']}];
const PW8=[23,23,23,12,12,7];
const petActor=i=>{const P=PET[i],A=getActor('pet'+i,P.r,P.h,P.tint);A.shadow(true);petAnim(A,P,0);return A};
function petAnim(A,P,at){if(at){const n=P.k=='dog'||P.k=='skull'?'Headbutt':'Punch';A.play(n,{once:true,force:true,speed:1.6});A.at=.45;return}if(A.at>0){A.at-=.016;return}A.play(P.fly?'Flying_Idle':'Idle')}
function petTrail(x0,y0,x1,y1,c){for(let i=0;i<9;i++)PA.emit({x:lerp(x0,x1,i/8),y:lerp(y0,y1,i/8)+Math.sin(i/8*Math.PI)*.5,z:.5,l:.16+i*.02,s:.6,s1:.15,f:0,c})}
/* ================= arayüz ================= */
Object.assign(UI,{
  fork(d){let f=$('#dfork');if(!f)return;show('#dfork',!!d);if(!d)return;
    f.innerHTML=`<p>${icon('signpost')}${T('Yol ayrımı!','Fork ahead!')}</p><div><button data-k="1" class="hi">${icon('arrow-fat-up')}<b>${T('Üst yol','High road')}</b><span>${T('Güvenli, para az','Safe, less cash')}</span></button><button data-k="-1" class="lo">${icon('arrow-fat-down')}<b>${T('Alt yol','Low road')}</b><span>${T('Sürpriz mekân, çok sandık','Surprise place, many chests')}</span></button></div><s><i></i></s>`;
    f.querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();AU.play('click');Drive.pickFork(+b.dataset.k)}))},
  evChip(d){const e=d.ev;H('#dev',e?icon(e.i)+`<span>${T(...e.n)}</span>`:'');$('#dev').style.display=e?'':'none';if(e)setTimeout(()=>{if(Game.m==Drive&&Drive.ev==e&&!Drive.done){UI.toast(T(...e.n).toLocaleUpperCase(S.lang=='en'?'en':'tr')+'!');H('#dev',icon(e.i)+`<span>${T(...e.n)}<small>${T(...e.d)}</small></span>`);AU.play(e.k=='gold'?'win':'roar',.5);setTimeout(()=>{if(Drive.ev==e)H('#dev',icon(e.i)+`<span>${T(...e.n)}</span>`)},5200)}},500)},
  egg(){if(S.eggs<1)return;this.modal(`<div class="eg">${img('egg')}<h2>${T('Çatlıyor…','Hatching…')}</h2></div>`,'egm');AU.play('thunk',.7);setTimeout(()=>AU.play('wood',.7),450);setTimeout(()=>{const r=hatch();if(!r)return this.close();const P=PET[r.i];AU.play('splat1',.7);AU.play('win',.7);
      this.modal(`<div class="eg dn">${img('pet'+r.i)}<em style="color:${RAR[P.q][2]}">${T(RAR[P.q][0],RAR[P.q][1])}</em><h2 class="win">${T(...P.n)}</h2><p>${r.nw?T('Yeni arkadaşın! ','Your new friend! ')+T(...P.d):r.sc?T('Zaten vardı: +','Already yours: +')+r.sc+T(' mutajen',' mutagen'):''}</p></div><div class="bts"><button class="bt" id="mx">${T('Harika','Great')}</button></div>`,'egm');
      $('#mx').onclick=()=>{AU.play('click');this.close();this.mp=r.i;this.page('pets');Menu.petHop()}},1050)}
});
