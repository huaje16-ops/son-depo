'use strict';
/* ---------- gökyüzü ve arka plan (iki modda ortak) ---------- */
class Backdrop{
  constructor(rg,far=true){
    this.g=new THREE.Group();this.g.userData.own=1;scene.add(this.g);
    const S=new THREE.Mesh(new THREE.SphereGeometry(200,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:col(rg.sky[0])},b:{value:col(rg.sky[1])},c:{value:col(rg.sky[2])}},
      vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform vec3 a,b,c;varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 k=mix(c,b,smoothstep(-.02,.13,h));k=mix(k,a,smoothstep(.1,.5,h));float s=distance(d,normalize(vec3(-.18,.1,-1.)));k+=vec3(1.,.75,.45)*(smoothstep(.055,.045,s)*.9+exp(-s*7.)*.35);gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`}));
    S.renderOrder=-10;S.userData.own=1;this.g.add(S);this.sky=S;this.L=[];
    if(far)rg.mt.forEach((c,i)=>{const P=160,n=80,z=i?-118:-84,r=seeded(rg.seed+i*7),ph=[r()*6,r()*6,r()*6,r()*6],v=[],id=[];
      const city=rg.city||rg.id==4||(rg.amb=='ash'&&!rg.city&&rg.wall=='lab');const H=t=>city?(6+Math.floor((Math.sin(Math.floor(t*40)*12.9+ph[0])*.5+.5)*7)*3)*(i?1.3:.8):Math.max(2,(i?20:11)+Math.sin(t*TAU*2+ph[0])*6+Math.sin(t*TAU*5+ph[1])*4+Math.abs(Math.sin(t*TAU*9+ph[2]))*4);
      for(let k=0;k<=n*3;k++){const x=(k/n-1.5)*P,t=(k%n)/n;v.push(x,-70,0,x,H(t)-6,0);if(k){const b=k*2;id.push(b-2,b,b-1,b-1,b,b+1)}}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(id);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col(c),fog:false}));m.position.z=z;m.renderOrder=-9+(1-i);m.userData.own=1;m.userData.P=P;m.userData.f=i?.92:.8;this.g.add(m);this.L.push(m)});
  }
  update(x,y){this.sky.position.set(x,y-6,0);for(const m of this.L){const P=m.userData.P;m.position.x=x-((x*(1-m.userData.f))%P);m.position.y=y*.85}}
  free(){dropTree(this.g)}
}
function ambient(rg,x,y,w,dt){
  E.amb=(E.amb||0)+dt*(rg.amb=='snow'?26:rg.amb=='rain'?46:rg.amb=='ash'?16:rg.amb=='spore'?9:7);
  while(E.amb>1){E.amb--;if(/0$|none|bub/.test(rg.amb))continue;const px=x+rnd(-w,w),py=y+rnd(-2,9);
    if(rg.amb=='snow')PN.emit({x:px,y:py+4,z:rnd(-6,5),vx:-3,vy:-3,l:2.4,s:rnd(.08,.18),f:0,c:0xffffff,hold:1});
    else if(rg.amb=='rain')PN.emit({x:px,y:py+7,z:rnd(-5,5),vx:-5,vy:-24,l:.55,s:.55,f:11,r:-.2,c:0xcfe4f0,a:.5,hold:1});
    else if(rg.amb=='spore')PA.emit({x:px,y:py-2,z:rnd(-6,5),vx:rnd(-1,1),vy:rnd(.3,1.2),l:3,s:rnd(.08,.2),f:0,c:rg.sp||rg.sky[2]});
    else if(rg.amb=='ember')PA.emit({x:px,y:py,z:rnd(-7,4),vx:rnd(-.6,.6),vy:rnd(-.3,.8),l:2.2,s:rnd(.08,.2),f:pick([0,7]),c:pick([0xffc040,0xff60a0,0x60d0ff])});
    else if(rg.amb=='ash')PA.emit({x:px,y:py-3,z:rnd(-6,5),vx:rnd(-2,1),vy:rnd(1,3),l:2,s:rnd(.06,.14),f:0,c:0xff7030});
    else if(rg.amb=='leaf')PN.emit({x:px,y:py+3,z:rnd(-5,5),vx:rnd(-3,-1),vy:-1.4,vr:rnd(-4,4),l:2.6,s:rnd(.08,.16),f:15,c:pick([0xc8762a,0x9a8a3a,0xb0502a]),hold:1});
    else PN.emit({x:px,y:y+rnd(-1,3),z:rnd(-8,4),vx:-4,l:2,s:1.5,s1:4,f:pick([1,2]),c:0xffe0b0,a:.09})}
}
const rndA=r=>(r()-.5)*.9;
/* ---------- arazi ---------- */
class Terrain{
  constructor(rg){this.rg=rg;const r=seeded(rg.seed);this.w=[];for(let i=0;i<5;i++)this.w.push([.018+.022*i+r()*.01,r()*TAU,[1.9,1.3,.7,.38,.2][i]]);
    this.ramps=[];let x=70;while(x<rg.dist-60){x+=42+r()*52;if(x<rg.dist-55)this.ramps.push([x,6+r()*3,1.5+r()*1.1+rg.amp*.25])}
    this.ch={};this.CL=32;this.mods=[]}
  base(x){const k=smooth((x-14)/60)*smooth((this.rg.dist+4-x)/50);let h=0;for(const[f,p,a]of this.w)h+=Math.sin(x*f+p)*a;const grow=.55+.6*clamp(x/this.rg.dist,0,1);h*=k*this.rg.amp*grow;for(const m of this.mods)if(x>m.x0&&x<m.x1){const s=smooth((x-m.x0)/36)*smooth((m.x1-x)/36);h=m.k>0?lerp(h,h*.4+4.4,s):lerp(h,h*.9-4.6+Math.sin(x*.8)*.16,s)}return h}
  mod(x){for(const m of this.mods)if(x>m.x0+6&&x<m.x1-6)return m.k;return 0}
  th(x){for(const m of this.mods)if(m.th&&x>m.x0+5&&x<m.x1-5)return m.rg;return null}
  rampAt(x){for(const R of this.ramps)if(x>R[0]&&x<R[0]+R[1]+.7)return R;return null}
  h(x){let y=this.base(x);const R=this.rampAt(x);if(R){const t=(x-R[0])/R[1];y+=t<=1?R[2]*t*t*(1.6-.6*t):R[2]*(1-(x-R[0]-R[1])/.7)}return y}
  slope(x){return(this.h(x+.15)-this.h(x-.15))/.3}
  chunk(i){
    const rg=this.rg,CL=this.CL,x0=i*CL,r=seeded(rg.seed*99+i),g=new THREE.Group(),v=[],c=[],id=[],st=.8,n=CL/st;
    const CC=q=>({G:col(q.gr),G2:col(q.gr2),RD:col(q.road),D:q.dirt.map(col)}),C0=CC(rg),C1=new Map(),cc=x=>{const t=this.mods.length?this.th(x):null;if(!t)return C0;let q=C1.get(t);if(!q)C1.set(t,q=CC(t));return q};
    // [z, dy, renk] kesit satırları; ardışık çiftler bir şerit
    const strip=(z0,z1,f0,f1,cf)=>{const b=v.length/3;for(let k=0;k<=n;k++){const x=x0+k*st;v.push(x,f0(x),z0,x,f1(x),z1);const a=cf(x,k);c.push(a.r,a.g,a.b,a.r,a.g,a.b);if(k){const q=b+k*2;id.push(q-2,q,q-1,q-1,q,q+1)}}};
    const H=x=>this.h(x),B=x=>this.base(x),jit=(C,s=.08)=>{const m=1-s+r()*s*2;return new THREE.Color(C.r*m,C.g*m,C.b*m)};
    const roadY=x=>H(x);
    strip(3.4,3.4,x=>H(x)-45,x=>H(x)-5+Math.sin(x*.7)*.5,x=>cc(x).D[2]);
    strip(3.4,3.4,x=>H(x)-5+Math.sin(x*.7)*.5,x=>H(x)-2+Math.sin(x*1.1+1)*.35,x=>jit(cc(x).D[1],.05));
    strip(3.4,3.4,x=>H(x)-2+Math.sin(x*1.1+1)*.35,x=>H(x)-.4,x=>jit(cc(x).D[0],.05));
    strip(3.45,3.4,x=>H(x)-.45,x=>H(x)+.02,x=>jit(cc(x).G,.05));
    strip(3.4,2.3,H,roadY,x=>jit(cc(x).G,.06));
    strip(2.3,-2.3,roadY,roadY,x=>this.rampAt(x)?jit(col(0x8a5a30),.15):jit(cc(x).RD,.05));
    strip(-2.3,-5,roadY,x=>lerp(H(x),B(x),.6),x=>jit(cc(x).G));
    strip(-5,-12,x=>lerp(H(x),B(x),.6),x=>B(x)*.85+Math.sin(x*.21+3)*.4,x=>jit(cc(x).G));
    strip(-12,-28,x=>B(x)*.85+Math.sin(x*.21+3)*.4,x=>B(x)*.6+Math.sin(x*.12)*1.2+.8,x=>jit(cc(x).G2));
    strip(-28,-95,x=>B(x)*.6+Math.sin(x*.12)*1.2+.8,x=>B(x)*.3+3,x=>cc(x).G2);
    // yol çizgileri
    for(let x=x0;x<x0+CL;x+=4){if(this.rampAt(x)||this.rampAt(x+2)||r()<.25)continue;const b=v.length/3;for(let k=0;k<=2;k++){const X=x+k*.9;v.push(X,H(X)+.03,.11,X,H(X)+.03,-.11);c.push(.75,.62,.3,.75,.62,.3);if(k){const q=b+k*2;id.push(q-2,q,q-1,q-1,q,q+1)}}}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));geo.setIndex(id);geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,LAMF);m.receiveShadow=true;m.userData.own=1;g.add(m);
    const K=new Kit(),KG=new Kit(),P=rg.props,tw=P.reduce((a,p)=>a+p[1],0);
    for(let k=0;k<13;k++){let t=r()*tw,p=P[0];for(const q of P){t-=q[1];if(t<=0){p=q;break}}const big=/build|sky|ferris|lighth|rocketp|windmill/.test(p[0]);const z=big?-9-r()*30:(r()<.12?2.9:-3.6-Math.pow(r(),1.4)*24),x=x0+r()*CL;if(z>0&&!/rock_s|stump|fence|log/.test(p[0]))continue;const th=this.mods.length?this.th(x):null;if(th){const u=th.und;if(!u.props||z>(u.pz?-10:-5.5))continue;const Y=lerp(B(x),B(x)*.6+1,clamp((-z-5)/20,0,1));K.model(u.props[r()*u.props.length|0],x,Y-.15,z,lerp(u.ps[0],u.ps[1],r()),u.pz?(r()*4|0)*Math.PI/2:r()*TAU,u.pt);continue}if(z>-8.5&&this.mod(x)<0)continue;
      const y=z>0?H(x):z>-5?lerp(H(x),B(x),.6):z>-12?lerp(lerp(H(x),B(x),.6),B(x)*.85+Math.sin(x*.21+3)*.4,(-z-5)/7):lerp(B(x)*.85+Math.sin(x*.21+3)*.4,B(x)*.6+Math.sin(x*.12)*1.2+.8,(-z-12)/16);
      K.model(p[0],x,y-.12,z,p[2]*(.75+r()*.5)*(z>0?.6:1),/ferris|neon|windmill/.test(p[0])?rndA(r):big?(r()*4|0)*Math.PI/2+.15:/pump|container|umbr/.test(p[0])?rndA(r):r()*TAU,/build|sky/.test(p[0])?[0xffffff,0xe0c0a0,0xb8c4cc,0xd8b090][r()*4|0]:undefined)}
    for(const R of this.ramps)if(R[0]>=x0&&R[0]<x0+CL)for(const s of[2.35,-2.35])for(let k=1;k<=4;k++){const X=R[0]+R[1]*k/4;K.box(X-.15,(H(X)+B(X))/2,s,.18,Math.max(.2,H(X)-B(X)),.18,0x5c3a1e)}
    if(i>=0&&x0<rg.dist)for(let x=x0+6;x<x0+CL;x+=16){if(this.mod(x))continue;const y=B(x)*.9;K.cyl(x,y+2.6,-6.4,.09,5.6,0x4a3a2c,.03);K.box(x,y+5,-6.4,.12,.12,1.6,0x4a3a2c)}
    // üst yol: korkuluk ve bayraklar · alt yol: mağara
    for(let x=x0;x<x0+CL;x+=3.2){const k=this.mod(x);if(k>0)for(const z of[2.65,-2.65]){const y=H(x),s=Math.atan((H(x+3.2)-y)/3.2);K.box(x,y+.45,z,.16,1,.16,0xe8dcc0);K.box(x+1.6,(y+H(x+3.2))/2+.78,z,3.4,.14,.1,0xd8452e,s);if(z<0&&(x|0)%4==0){K.cyl(x,y+1.9,z,.05,2.6,0x8a8f98);K.cone(x+.42,y+2.9,z,.28,.8,0xffc62e,-Math.PI/2)}}
      if(k<0){const th=this.th(x),u=th&&th.und;if(!u)continue;const y=(H(x)+H(x+3.2))/2,a=Math.atan((H(x+3.2)-H(x))/3.2);u.d(K,KG,x,y,a,r);continue}}
    g.add(K.mesh());if(KG.p.length){const m=new THREE.Mesh(KG.geo(),GLOW);m.userData.own=1;g.add(m)}scene.add(g);return g}
  ensure(x,a=2,b=3){const i=Math.floor(x/this.CL);for(let k=i-a;k<=i+b;k++)if(!this.ch[k]){this.ch[k]=this.chunk(k);break}for(const k in this.ch)if(k<i-a-1||k>i+b+1){dropTree(this.ch[k]);delete this.ch[k]}}
  prime(x){for(let i=0;i<9;i++)this.ensure(x)}
  free(){for(const k in this.ch)dropTree(this.ch[k]);this.ch={}}
}
/* ---------- araç görseli: yükseltmeler üstünde görünür ---------- */
function carStats(ci){const c=CARD[ci],u=S.cars[ci]||{},l=k=>u[k]||0,t=c.tr,q=k=>{const v=l(k);return v>18?18+(v-18)*.3:v};return{l,t,pw:c.pw*(1+.06*q('eng')+.085*q('gear')),vm:c.vm*(1+.062*q('eng')+.012*q('gear')),fuel:c.fuel*(1+.2*l('fuel')),hp:c.hp*(1+.2*l('wt'))*(1+.2*l('arm')),grip:1+.09*q('tire'),plow:q('arm')*.62+(t=='grind'?2:0),nit:q('nit')+(t=='rush'?1:0)+(t=='air'?6:0),gun:l('gun')+(t=='duo'?1:0),wt:l('wt')}}
function buildCar(ci){
  const D=CARD[ci],C=CARS[D.m],st=carStats(ci),g=new THREE.Group(),b=new THREE.Group(),k=D.s;g.add(b);
  const inn=new THREE.Group();inn.rotation.y=Math.PI/2;inn.scale.setScalar(k);b.add(inn);
  const body=new THREE.Mesh(C.body,LAM);body.castShadow=true;inn.add(body);
  const wh=C.wheels.map(w=>{const o=new THREE.Group();o.position.copy(w.p);const m=new THREE.Mesh(w.geo,LAM);m.castShadow=true;const big=1+.025*st.l('tire');m.scale.set(1+.035*st.l('tire'),big,big);o.add(m);inn.add(o);return{o,m,y:w.p.y,front:w.p.z>0,r:w.r*k*big}});
  const B=C.box,L=B.max.z*k,H=B.max.y*k,W=B.max.x*k,K=new Kit(),R=B.min.z*k,st0=0x5b5d63,rust=0x8a5236;
  if(st.plow){const n=Math.min(6,Math.ceil(st.plow)),h=.28+.07*n;K.box(L+.12,.42,0,.14,h,W*1.9,n>2?st0:rust);K.box(L+.02,.42,0,.2,.12,W*1.4,0x3a3a3e);for(let i=0;i<2+n;i++){const z=lerp(-W*.85,W*.85,i/(1+n));K.cone(L+.32+.03*n,.42+(i%2)*.1,z,.09+.012*n,.36+.06*n,0xc9ccd2,-Math.PI/2)}if(st.wt>=2){K.box(0,H*.42,W+.05,L*1.3,.22,.06,rust);K.box(0,H*.42,-W-.05,L*1.3,.22,.06,rust)}if(st.wt>=5)for(let i=0;i<5;i++)K.cone(-L*.6+i*L*.3,H*.42,W+.2,.07,.28,0xc9ccd2,0)}
  if(st.nit){for(const s of[-1,1]){K.cyl(R-.05,.55,s*.32,.12+.008*st.nit,.6+.03*st.nit,0xc23a2a,Math.PI/2);K.cyl(R-.42,.55,s*.32,.15+.008*st.nit,.14,0x35353a,Math.PI/2)}}
  if(st.wt&&!st.plow)K.box(0,H*.4,W+.05,L*1.2,.2,.06,rust);if(K.p.length)b.add(K.mesh());let saw=null;if(st.l('arm')>=4){const Q=new Kit();Q.cyl(0,0,0,.36,.06,0xc9ccd2,0,Math.PI/2);for(let i=0;i<9;i++)Q.cone(Math.cos(i*TAU/9)*.4,Math.sin(i*TAU/9)*.4,0,.1,.22,0xeef1f5,i*TAU/9-Math.PI/2);Q.cyl(0,0,.05,.1,.05,rust,0,Math.PI/2);saw=new THREE.Group();for(const z of st.l('arm')>=7?[-.55,.55]:[W*.72]){const m=Q.mesh();m.position.z=z;saw.add(m)}saw.position.set(L+.38,.78,0);b.add(saw)}
  let gun=null;if(st.gun){gun=new THREE.Group();const m=prop(st.gun>=6?'blaster_p':st.gun>=3?'blaster_d':'blaster_h',1.5+.05*st.gun);m.rotation.y=-Math.PI/2;gun.add(m);gun.position.set(ci==0?-.05:ci==1?-.75:-.25,H+(ci==1?-.15:.14),0);b.add(gun);const P=new Kit().cyl(gun.position.x,H-(ci==1?.35:.02),0,.09,ci==1?.5:.25,0x3a3a3e).mesh();b.add(P)}
  return{g,b,wh,gun,saw,L,R,H,W,k,st,D};
}
/* ---------- sürüş modu ---------- */
const Drive={
  start(a){const ch=this.ch=typeof a=='object'?{...a}:null,ri=ch?ch.ri:a;
    this.ri=ri;const rg=this.rg=ch?{...REG[ri],dist:3600,amp:REG[ri].amp*.5}:REG[ri];this.rp=rg.p;this.done=0;clearIn();
    setMood(rg);this.hi=hemi.intensity;this.bd=new Backdrop(rg);this.T=new Terrain(rg);if(ch)this.T.ramps=this.T.ramps.filter((r,i)=>i%3==1).map(r=>[r[0],r[1],r[2]*.55]);this.T.prime(0);
    const c=this.car=buildCar(S.car),st=c.st;scene.add(c.g);
    c.x=0;c.hc=.62;c.y=this.T.h(0)+c.hc+.1;c.a=0;c.vx=0;c.vy=0;c.w=0;c.hp=c.mhp=st.hp;c.fuel=c.mf=st.fuel;c.mn=Math.max(1.4,1+.4*st.nit);c.nit=st.nit?c.mn:0;c.air=0;c.airT=0;c.flip=0;c.up=0;c.gt=0;c.rpm=0;c.inv=0;c.stuck=0;c.out=0;
    const f=c.wh.filter(w=>w.front)[0],r=c.wh.filter(w=>!w.front)[0];c.W=[{lx:f.o.position.z*c.k,r:f.r,c:0,sp:0,set:c.wh.filter(w=>w.front)},{lx:r.o.position.z*c.k,r:r.r,c:0,sp:0,set:c.wh.filter(w=>!w.front)}];
    this.z=[];this.it=[];this.bul=[];this.cash={kill:0,dist:0,air:0,coin:0};this.k=0;this.combo=0;this.ct=0;this.t=0;this.dw=0;this.dt_=0;this.bt=-9;this.endT=0;this.max=0;this.act=0;
    this.plan();c.rage=window.RAGE||0;c.robo=0;c.g.visible=true;this.forkStart();this.evStart();this.hi=hemi.intensity;
    this.rk=[];c.rg0=0;c.bz=0;this.fin=this.gate(rg);if(ch)this.chInit();this.cx=6;this.cy=c.y+2;UI.drive(this);AU.play('start',.8);
  },
  gate(rg){const K=new Kit(),x=rg.dist+13,y=this.T.h(rg.dist);K.model('building_f',x+4,y,-7,7.5,0,0xd8c0a8);K.model('building_a',x+13,y,-9,7,Math.PI/2,0xc0b0a4);
    K.box(rg.dist,y+3.1,2.9,.25,6.2,.25,0x3a3a3e);K.box(rg.dist,y+3.1,-2.9,.25,6.2,.25,0x3a3a3e);K.box(rg.dist,y+6,0,.4,1.3,6.2,0xb8321f);for(let i=0;i<6;i++)K.box(rg.dist-.22,y+6,-2.6+i*1.04,.05,.9,.5,i%2?0xffffff:0x222222);
    for(let i=0;i<5;i++)K.box(x+2+i*1.2,y+.5,2.6,1,.9,.8,0x9a8a66,0,rnd(-.2,.2));const m=K.mesh();scene.add(m);return m},
  plan(){ // koşu boyunca zombi ve nesne dizilimi
    const r=Math.random,rg=this.rg,d=rg.dist;this.q=[];let x=26;const mx=Object.entries(rg.mix).filter(e=>e[0]!='spitter');
    const tot=mx.reduce((a,b)=>a+b[1],0),kind=()=>{let t=r()*tot;for(const[k,w]of mx){t-=w;if(t<=0)return k}return'walker'};
    while(x<d-8){const p=x/d,n=1+(r()*(2+p*4+Math.min(this.rp,8)*.5)|0);for(let i=0;i<n;i++)this.q.push([x+i*rnd(.7,1.5),'z',kind()]);x+=rnd(7,15)-p*3-Math.min(2.4,this.rp*.32)}
    const ob=[['crate',3],['barrel',2.4],['wreck',2],['spike',1.5],['mine',1.7],['rock',1.7],['fire',1.6],['wall',1.7]].slice(0,Math.min(8,3+this.ri)).concat(this.ri>29?[['tesla',2.2],['geyser',1.8]]:[]),ow=ob.reduce((a,b)=>a+b[1],0),gap=Math.max(.45,1-.075*this.rp);
    for(x=45;x<d-20;x+=rnd(22,40)*gap){if(this.T.rampAt(x)||this.T.rampAt(x+3)||this.T.rampAt(x-3))continue;let t=r()*ow,k='crate';for(const[n,w]of ob){t-=w;if(t<=0){k=n;break}}this.q.push([x,k])}
    for(x=30;x<d-10;x+=rnd(14,26)){const n=5;for(let i=0;i<n;i++)this.q.push([x+i*1.1,'coin',Math.sin(i/(n-1)*Math.PI)*1.2+1.1])}
    for(const R of this.T.ramps)for(let i=0;i<6;i++)this.q.push([R[0]+R[1]+2+i*1.6,'coin',R[2]+1.6+Math.sin((i+1)/7*Math.PI)*1.8,1]);
    for(x=d*.3;x<d-30;x+=d*.27)this.q.push([x+rnd(-12,12),'fuel']);
    if(!this.ch)for(const k of d<1500?[.58]:[.38,.74])this.q.push([d*k+rnd(-14,14),'fix']);
    // toplanan nitro: yolda ve bazı rampaların üstünde havada
    {const n=this.ch?18:clamp(Math.round(d/520),2,5),sp=(d-60)/n;for(let i=0;i<n;i++){const X=40+sp*(i+.55),R=i%2&&this.T.ramps.find(r=>Math.abs(r[0]-X)<sp*.4);this.q.push(R?[R[0]+R[1]+6.5,'nitro',R[2]+3.6,1]:[X+rnd(-10,10),'nitro',.9])}}
    this.q.sort((a,b)=>a[0]-b[0]);this.qi=0},
  spawn(e){const[x,t,a,abs]=e,y=this.T.h(x);
    if(t=='z'){if(this.z.length>26)return;const d=ET[a],A=getActor('d'+a,d.r,d.h,d.tint,d.fat);const z={x,y,z:rnd(-1.5,1.5),t:a,d,A,hp:(d.big?70:d.hp*.8)*Math.pow(1.62,Math.min(this.rp,6))*Math.pow(1.25,Math.max(0,this.rp-6))*(this.ri>11?1.25:1)*this.rg.yz,st:0,at:0,ph:rnd(9)};A.root.position.set(x,y,z.z);A.play(d.run,{speed:rnd(.8,1.2)});A.mx.update(rnd(1));z.mh=z.hp;this.z.push(z)}
    else{const o={x,t,y,on:1};
      if(t=='crate'){const K=new Kit(),n=2+(Math.random()*2|0);for(let i=0;i<n;i++)for(let j=0;j<2;j++){K.box(0,.42+i*.82,-.75+j*1.1,.8,.8,.95,i%2^j?0xa8743c:0x8f6032);K.box(-.41,.42+i*.82,-.75+j*1.1,.04,.12,.95,0x5c3a1e)}o.m=K.mesh();o.hp=1;o.w=.6}
      else if(t=='barrel'){const K=new Kit();for(let j=0;j<2;j++){K.cyl(j*.1,.55,-.55+j*1,.38,1.1,0xb8321f);K.cyl(j*.1,.55,-.55+j*1,.395,.2,0xe8c040);K.cyl(j*.1,1.1,-.55+j*1,.3,.06,0x5a1a12)}o.m=K.mesh();o.w=.6}
      else if(t=='wreck'){const K=new Kit();K.model(pick(['taxi','police_car','hatchback_sports','suv']),0,-.12,0,1.15,pick([1.2,1.9,-1.4,.6]),0x8a6a58);o.m=K.mesh();o.w=1.3;o.hp=1}
      else if(t=='spike'){const K=new Kit();K.box(0,.05,0,1.7,.1,3.6,0x4a4d54);for(let i=0;i<4;i++)for(let j=0;j<6;j++)K.cone(-.6+i*.4,.3,-1.5+j*.6,.09,.46,0xc9ccd2);o.m=K.mesh()}
      else if(t=='mine'){const K=new Kit();for(const z of[-.8,.8]){K.cyl(0,.1,z,.42,.2,0x3a3d44);K.cyl(0,.22,z,.3,.08,0xe0b030);K.cyl(0,.3,z,.1,.12,0xff3020)}o.m=K.mesh();o.w=.6}
      else if(t=='rock'){const g=new THREE.IcosahedronGeometry(1,1),K=new Kit();K.add(g,new THREE.Matrix4().makeScale(1,.94,1.05),this.rg.dirt[0]);K.box(.55,.55,.3,.5,.5,.5,this.rg.dirt[1],.6);K.box(-.6,-.4,.4,.5,.5,.5,this.rg.dirt[1],.3);o.m=K.mesh();o.y=y+1;o.w=1}
      else if(t=='fire'){const K=new Kit();K.cyl(0,.03,0,2,.06,0x1a1210);for(let i=0;i<5;i++)K.box(rnd(-1.5,1.5),.12,rnd(-1.4,1.4),rnd(.5,1),.16,.2,0x33241c,0,rnd(3));o.m=K.mesh()}
      else if(t=='wall'){const K=new Kit();for(let j=0;j<3;j++){K.box(0,.55,-1.25+j*1.25,.7,1.1,1.18,0x9a9c9e);K.box(-.36,.75,-1.25+j*1.25,.03,.28,1.1,j%2?0xe0b030:0x2a2a2e);K.box(0,1.35,-1.25+j*1.25,.36,.5,1.1,0x84868a)}o.m=K.mesh();o.w=.8;o.hp=3}
      else if(t=='chest'){o.m=prop('chest',1.5);o.m.rotation.y=-.5;o.w=1.2}
      else if(TRAP[t])TRAP[t](o,this);
      else if(t=='coin'){o.m=prop('coin',.85);o.y=(abs?this.T.base(x):y)+a;o.w=.7;o.m.rotation.y=rnd(3)}
      else if(t=='fuel'){const K=new Kit();K.box(0,.5,0,.62,.8,.36,0xd03020);K.box(0,.5,.19,.36,.4,.02,0xffe0a0);K.box(-.1,.98,0,.3,.1,.12,0x3a3a3e);K.cyl(.22,.98,0,.07,.18,0xe8c040);o.m=K.mesh();o.y=y+.5;o.w=.8}
      else if(t=='fix'){const K=new Kit();K.box(0,.5,0,1,.72,.5,0xf4f6f8);K.box(0,.5,.26,.5,.16,.03,0x2fb84a);K.box(0,.5,.27,.16,.5,.03,0x2fb84a);K.box(0,.95,0,.4,.14,.16,0x3a3d44);K.box(0,.2,0,1.04,.12,.54,0x2fb84a);o.m=K.mesh();o.y=y+.55;o.w=.8}
      else if(t=='nitro'){const K=new Kit();K.cyl(0,0,0,.27,.85,0x2a86f0);K.cyl(0,.12,0,.285,.2,0xffffff);K.cyl(0,.5,0,.17,.16,0x1c5cb0);K.cyl(0,.64,0,.1,.16,0xd8dce2);K.box(.12,.66,0,.24,.08,.1,0xffd24a);o.m=K.mesh();o.m.scale.setScalar(1.3);o.y=(abs?this.T.base(x):y)+a;o.w=.8}
      o.m.position.set(x,o.y,0);if(t!='coin'&&t!='fuel'&&t!='fix'&&t!='nitro'&&t!='chest')o.m.rotation.z=Math.atan(this.T.slope(x));scene.add(o.m);this.it.push(o)}},
  addCash(k,n,x,y,z=1){n=n*.85*(this.em||1)*(k=='air'&&this.ev&&this.ev.k=='moon'?2:1)*this.rg.mul*(this.car.st.t=='loot'?1.3:1);this.cash[k]+=n;if(x!==undefined)float(x,y,'+$'+N(n),'#ffd84a',z)},
  hurt(d,w){const c=this.car;if(c.robo>0)return;let dd=roadDD(this.ri);/* canın yolun neresinde olması gerektiğine göre anında ayar: önde isen sert, gerideysen yumuşak */if(!this.ch&&c.hp>0){const k=c.hp/c.mhp-(1-.55*clamp(c.x/this.rg.dist,0,1));dd*=k>0?1+4*k:Math.max(.45,1+1.6*k)}d*=this.rg.yd*dd;/* art arda gelen darbeler yumuşar: bir anda patlama olmasın */this.dw=(this.dw||0)*Math.exp(-Math.max(0,this.t-(this.dt_||0))/1.6);this.dt_=this.t;{const m=c.mhp;d=Math.min(d,m*.16)/(1+Math.pow(this.dw/(m*.15*dd),2));this.dw+=d}if(window.DMG)DMG[w||'?']=(DMG[w||'?']||0)+d/c.mhp;if(c.hp<=0||this.done)return;c.hp-=d;UI.hit(d/c.mhp);if(c.hp<=0){c.hp=0;FX.boom(c.x,c.y+.5,1.6);slowmo(.35,.7);c.vy+=6;c.w+=rnd(-3,3);this.finish('wreck')}},
  finish(w){if(this.done)return;this.done=w;this.endT=w=='arrive'?2.1:1.7;if(w=='arrive'){AU.play('win',.7);AU.play('skid',.5);UI.toast(T('VARDIN!','ARRIVED!'))}else if(w=='boss'){this.endT=3}else if(w=='escape'){this.endT=2.2;AU.play('lose',.6);UI.toast(T('PATRON KAÇTI!','BOSS ESCAPED!'))}else{AU.play('lose',.6);UI.toast(w=='fuel'?T('YAKIT BİTTİ','OUT OF FUEL'):T('ARAÇ PATLADI','WRECKED'))}},
  kill(z,vx,how){if(z.st==2)return;if(z.ch){if(z.hp<=0)this.chWin(z);return}z.st=2;z.at=0;const g=z.d.goo;this.k++;S.kills++;ev('kill');this.combo++;this.rage(z.d.big?4:1);this.ct=2.4;ev('combo',this.combo,1);{const c=this.car,t=c.st.t;if(t=='rush')c.nit=Math.max(c.nit,Math.min(c.mn,c.nit+.03));if(t=='grind'&&c.hp>0)c.hp=Math.min(c.mhp,c.hp+c.mhp*.0013)}const m=1+Math.min(1.5,this.combo*.04);
    this.addCash('kill',z.d.$*.42*m,z.x,z.y+z.d.h+.3,z.d.big?1.4:.9);AU.play(pick(['splat1','splat2','splat3']),.75);if(Math.random()<.3)AU.play(pick(['z1','z2','z4']),.45);
    FX.goo(z.x,z.y+z.d.h*.55,z.d.big?16:9,g,vx);FX.chunks(z.x,z.y+.8,z.d.big?8:4,g,vx*.6,z.y);
    z.vx=vx*rnd(.55,.95)+rnd(-1,2);z.vy=Math.abs(vx)*.28+rnd(3,7);z.vz=rnd(-3,1.5);z.vr=rnd(-9,-3);z.A.play('Death',{once:true,speed:1.4,fade:.05});
    if(z.t=='boomer'){this.blast(z.x,z.y+.8,3.2,40)}
    if(this.combo%10==0){UI.toast(this.combo+'x KOMBO',1);AU.play('power',.5,1+this.combo*.01)}
    if(this.combo>S.combo)S.combo=this.combo},
  blast(x,y,r,d){FX.boom(x,y,r/3);for(const z of this.z)if(z.st<2&&Math.abs(z.x-x)<r){z.hp-=d*3*(1+this.rp);if(z.hp<=0)this.kill(z,(z.x-x)*4+4)}
    for(const o of this.it)if(o.on&&(o.t=='barrel'||o.t=='mine'||o.t=='crate')&&Math.abs(o.x-x)<r&&o.x!=x)this.brk(o,6);
    const c=this.car,dx=c.x-x;if(Math.abs(dx)<r+1&&c.hp>0&&!(c.robo>0)){c.vy+=4.5;c.w+=clamp(dx,-1,1)*.8;if(c.st.t!='tank'){const q=this.t-(this.bt||-9);this.bt=this.t<(this.bt||0)?-9:this.t;this.hurt((Math.min(c.mhp,8600*Math.pow(1.06,this.ri-29))*.016+2)*(q>0&&q<.5?.35:1)/(1+c.st.plow*.08),'patlama')}}},
  brk(o,v){if(!o.on)return;o.on=0;scene.remove(o.m);dropTree(o.m);ev(o.t=='barrel'||o.t=='mine'?'barrel':'crate');if(o.t=='barrel'||o.t=='mine'){this.addCash('kill',3,o.x,o.y+2);this.blast(o.x,o.y+.7,4,60)}else{AU.play('wood',.9);FX.chunks(o.x,o.y+1,12,pick([0xa8743c,0x8f6032]),v*.6,o.y);FX.dust(o.x,o.y+.6,5)}},
  phys(dt){if(this.car.robo>0)return this.roboPhys(dt);
    const c=this.car,T0=this.T,st=c.st,ca=Math.cos(c.a),sa=Math.sin(c.a),G=this.ev&&this.ev.k=='moon'?10:19;let fx=0,fy=-G,tq=0,on=0;
    const run=!this.done&&c.fuel>0,gas=run&&IN.gas&&!IN.brake?1:0,br=(run&&IN.brake)||this.done=='arrive'||this.done=='boss'||this.done=='escape';const bo=!this.done&&c.hp>0&&IN.boost&&c.nit>0;c.bo=bo;
    const vf=c.vx*ca+c.vy*sa,ext=.13,trv=.34,Ky=105,Kd=9.5;
    for(const w of c.W){const lx=w.lx,ly=w.r-c.hc-ext,px=c.x+lx*ca-ly*sa,py=c.y+lx*sa+ly*ca;const s=T0.slope(px),nl=1/Math.hypot(1,s),nx=-s*nl,ny=nl,tx=ny,ty=-nx;const d=(py-T0.h(px))*ny,pen=w.r-d;
      if(pen>0){on++;const rx=px-nx*w.r-c.x,ry=py-ny*w.r-c.y,vx=c.vx-c.w*ry,vy=c.vy+c.w*rx,vn=vx*nx+vy*ny,vt=vx*tx+vy*ty;
        let F=Ky*pen-Kd*vn;if(pen>trv)F+=420*(pen-trv);F=Math.max(0,Math.min(F,95));
        let D=0;if(gas||bo)D+=(gas?st.pw:0)*.5*Math.max(0,1-Math.max(0,vt)/st.vm)*1.75;if(br)D-=vt>.6?10:vt>-5&&!this.done?5:vt*3;else if(!gas&&!bo)D-=vt*.16+(Math.abs(vt)<.5?vt*2:0);D-=vt*.035;
        const mu=F*1.0*st.grip+1.5;D=clamp(D,-mu,mu);
        fx+=nx*F+tx*D;fy+=ny*F+ty*D;tq+=rx*(ny*F)-ry*(nx*F)+(rx*ty*D-ry*tx*D)*.32;w.c=clamp(pen/Math.max(.4,(-sa*nx+ca*ny)),0,trv);w.sp=vt/w.r;
        if(gas&&vt<4&&Math.random()<.12)FX.dust(px-.3,py-w.r,1,this.rg.gr,-3)}
      else{w.c=Math.max(0,w.c-dt*2);if(gas)w.sp=lerp(w.sp,30,dt*3)}
      w.rot=(w.rot||0)+w.sp*dt}
    if(bo){c.nit-=dt;fx+=ca*15;fy+=sa*15}
    // gövde çarpışması
    for(const[lx,ly]of[[c.L,-.2],[c.R,-.2],[c.L*.55,c.H-c.hc],[c.R*.7,c.H-c.hc],[c.L,.25],[c.R,.25]]){const px=c.x+lx*ca-ly*sa,py=c.y+lx*sa+ly*ca,h=T0.h(px);if(py<h){const s=T0.slope(px),nl=1/Math.hypot(1,s),nx=-s*nl,ny=nl,pen=Math.min(.6,(h-py)*ny),rx=px-c.x,ry=py-c.y,vx=c.vx-c.w*ry,vy=c.vy+c.w*rx,vn=vx*nx+vy*ny,vt=vx*ny-vy*nx;const F=Math.max(0,160*pen-10*vn),f=clamp(-vt*2.5,-F*.4,F*.4);fx+=nx*F+ny*f;fy+=ny*F-nx*f;tq+=rx*(ny*F-nx*f)-ry*(nx*F+ny*f);
        if(vn<-8&&c.inv<=0){c.inv=.4;this.hurt((-vn-7)*1.15*(ly>.2?1.7:1)*(1+this.rp*.25),'yere');AU.play('metal1',.8);FX.spark(px,py,6);shake(.25)}}}
    const tl=this.done||c.hp<=0?0:IN.up-IN.dn;if(!on)tq+=tl*(6.4+.25*st.l('tire'))-c.w*(tl?.9:1.9);else tq+=tl*4.6-c.w*1.6*st.grip;c.tl=tl;
    c.vx+=fx*dt;c.vy+=fy*dt;c.w+=tq/1.55*dt;c.w=clamp(c.w,-6,6);c.vx=clamp(c.vx,-9,44);c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.w*dt;c.on=on;c.vf=vf;c.gas=gas;
    if(c.x<-12){c.x=-12;c.vx=Math.max(0,c.vx)}const md=T0.h(c.x)+.12;if(c.y<md){c.y=md;c.vy=Math.max(0,c.vy)}if(c.y>md+5.2&&this.caveAt(c.x)>.5){c.y=md+5.2;if(c.vy>3){FX.spark(c.x,c.y+1.2,8);AU.play('metal1',.5)}c.vy=Math.min(-1,c.vy)}
  },
  update(dt){
    const c=this.car,st=c.st,rg=this.rg;this.t+=dt;c.inv-=dt;const n=Math.max(1,Math.ceil(dt*150));for(let i=0;i<n;i++)this.phys(dt/n);
    this.T.ensure(c.x);
    if(this.ch)c.fuel=c.mf;if(!this.done){const eco=(st.t=='eco'?.85:1)*rg.yf;if(c.gas)c.fuel-=dt*eco;else c.fuel-=dt*.12;if(st.t=='heal'&&c.hp>0)c.hp=Math.min(c.mhp,c.hp+c.mhp*.011*dt);if(c.fuel<0)c.fuel=0}
    // hava ve takla ödülü
    if(c.robo>0){}else if(!c.on){c.airT+=dt;if(c.airT>.45&&!S.tut.t&&!this.done){S.tut.t=1;UI.toast(T('▲ ▼ ile burnunu ayarla!','Use ▲ ▼ to tilt!'))}c.flip+=c.w*dt}else{if(c.airT>.75&&c.hp>0&&!this.done){const f=Math.round(Math.abs(c.flip)/TAU);ev('air');if(f)ev('flip',f);this.addCash('air',c.airT*4+f*25,c.x,c.y+2.6,1.2);UI.toast(f?(f>1?f+'x ':'')+T('TAKLA!','FLIP!'):T('UÇUŞ!','AIRTIME!'),1);AU.play('metal2',.5);FX.dust(c.x,c.y-.5,7,rg.gr);shake(.2)}c.airT=0;c.flip=0}
    // ters kaldıysa toparla
    const up=Math.cos(c.a);if(up<.1&&Math.abs(c.vx)<3&&c.hp>0){c.up+=dt;if(c.up>1.1){c.up=0;c.y+=1.6;c.a=Math.atan(this.T.slope(c.x));c.w=0;c.vy=1;this.hurt(c.mhp*.12,'ters');FX.dust(c.x,c.y,8,rg.gr)}}else c.up=0;
    while(this.qi<this.q.length&&this.q[this.qi][0]<c.x+34)this.spawn(this.q[this.qi++]);
    this.zombies(dt);this.items(dt);this.turret(dt);this.robo(dt);this.petUpdate(dt);this.forkUpdate(dt);this.undUpdate(dt);this.evUpdate(dt);
    if(this.ct>0){this.ct-=dt;if(this.ct<=0)this.combo=0}
    const nd=Math.max(0,c.x);if(nd>this.max){this.cash.dist+=(nd-this.max)*.26*rg.mul;this.max=nd}
    if(!this.done){if(c.x>=rg.dist)this.finish('arrive');else if(c.fuel<=0&&!c.bo&&!(c.robo>0)){c.out=(c.out||0)+dt;if(Math.abs(c.vx)<.9)c.stuck+=dt;else c.stuck=0;if(c.stuck>.8||c.out>9)this.finish('fuel')}}
    else{this.endT-=dt;if(this.done=='wreck'&&Math.random()<.4)PN.emit({x:c.x,y:c.y+.4,z:.3,vy:2.4,vx:-.5,l:1.2,s:.6,s1:2.2,f:pick([1,2]),c:0x222222,a:.6});if(this.endT<=0&&!this.sent){this.sent=1;Game.driveEnd(this)}}
    this.view(dt);
  },
  zombies(dt){const c=this.car,st=c.st;let act=0;
    for(let i=this.z.length-1;i>=0;i--){const z=this.z[i],A=z.A,dx=c.x-z.x;if(z.ch){this.chAI(z,dt);continue}
      if(dx>20||z.x-c.x>50||z.y<-60){freeActor(A);this.z.splice(i,1);continue}
      if(z.st==2){z.at+=dt;z.vy-=22*dt;z.x+=z.vx*dt;z.y+=z.vy*dt;z.z+=z.vz*dt;const h=this.T.h(z.x);if(z.y<h){z.y=h;if(z.vy<-4)FX.goo(z.x,h+.1,3,z.d.goo);z.vy*=-.25;z.vx*=.4;z.vz*=.4;z.vr*=.2}A.root.rotation.z+=z.vr*dt;if(z.at>1.5){freeActor(A);this.z.splice(i,1);continue}}
      else{const h=this.T.h(z.x),near=Math.abs(dx),d=z.d;z.y=h;
        const reach=(dx<0?c.L:-c.R)+d.w*.5;
        if(near<16&&near>reach&&!(z.frz>0)){z.x+=Math.sign(dx)*d.sp*.55*dt;z.face=Math.sign(dx)}
        const top=c.y+c.H-c.hc,hit=near<reach&&c.y-c.hc-.35<h+d.h&&top>h&&c.hp>0&&!(c.robo>0);if(z.frz>0){z.frz-=dt;A.mat.color.set(0x90d0ff)}else if(z.frz){z.frz=0;A.mat.color.copy(A.base)}
        if(hit){const v=c.vx*Math.sign(-dx||1),sp=Math.hypot(c.vx,c.vy);
          if(sp>4.2){const dmg=sp*(5+st.plow*3)*(1+this.rp*.45);z.hp-=dmg;const heavy=d.big?2.6:1,sl=.42*heavy/(1+st.plow*.32+st.wt*.05);c.vx-=Math.sign(c.vx)*Math.min(Math.abs(c.vx)*.35,sl);
            if(!z.cd||z.cd<0){this.hurt((d.big?4:.6)*(1+this.rp*.42)/(1+st.plow*.25),'ezme');z.cd=.25}AU.play(pick(['hit1','hit2']),.6);shake(d.big?.3:.09);
            if(z.hp<=0){this.kill(z,c.vx+2);if(d.big)slowmo(.4,.18)}else{z.x+=Math.sign(c.vx)*.9;A.flash()}}
          else{act++;z.at-=dt;if(z.at<=0){z.at=rnd(.7,1.1);A.play(d.at,{once:true,force:true,fade:.05});this.hurt(d.dm*.35*(1+this.rp*.45),'yapisan');FX.spark(z.x+Math.sign(dx)*.4,z.y+1,3);AU.play('metal2',.35);if(st.t=='shock'){FX.spark(z.x,z.y+1,8,0x80d0ff);AU.play('zap',.5);z.hp=0;this.kill(z,Math.sign(-dx)*7);continue}if(d.boom){z.hp=0;this.kill(z,2);continue}}if(Math.abs(c.vx)<1.5)c.vx*=.97}}
        else if(A.cur!=d.run)A.play(d.run);
        if(z.cd>0)z.cd-=dt;
        A.root.rotation.y=(z.face||-1)*1.2;blob(z.x,h,z.z,1.1*d.w*2,Math.atan(this.T.slope(z.x)))}
      A.root.position.set(z.x,z.y,z.z);A.update(dt,Math.abs(dx)<28)}
    if(Math.random()<dt*.35&&this.z.length>3)AU.play(pick(['z1','z2','z3','z5']),.25)},
  items(dt){const c=this.car;for(let i=this.it.length-1;i>=0;i--){const o=this.it[i];if(!o.on||c.x-o.x>18){if(o.on)dropTree(o.m);this.it.splice(i,1);continue}
      if(o.t=='chest'){o.m.position.y=o.y+Math.abs(Math.sin(this.t*3))*.12;if(Math.random()<.2)PA.emit({x:o.x+rnd(-.8,.8),y:o.y+rnd(.2,1.6),z:.6,vy:1,l:.5,s:.35,f:7,c:0xffe070});if(Math.abs(c.x-o.x)<2.4&&c.y-o.y<4.5&&c.hp>0){o.on=0;dropTree(o.m);this.chest(o)}continue}
      if(o.t=='coin'){if(o.fall){const g=this.T.h(o.x)+.9;o.y-=o.fall*dt;if(o.y<g){o.y=g;o.fall=0}o.m.position.y=o.y}o.m.rotation.y+=dt*4;const dx=c.x-o.x,dy=c.y+.3-o.y;if(Math.abs(dx)<2.4&&Math.abs(dy)<(c.robo>0?5:1.9)){o.on=0;dropTree(o.m);this.addCash('coin',1.2);ev('coin');AU.play('coin',.45,1.1+Math.random()*.3);PA.emit({x:o.x,y:o.y,z:.5,l:.25,s:.4,s1:1.3,f:7,c:0xffe070})}continue}
      if(o.t=='nitro'){o.m.rotation.y+=dt*3;o.m.rotation.z=.3;o.m.position.y=o.y+Math.sin(this.t*4+o.x)*.14;if(Math.random()<.12)PA.emit({x:o.x+rnd(-.5,.5),y:o.y+rnd(-.5,.6),z:.4,vy:1,l:.5,s:.35,f:7,c:0x60c0ff});if(Math.abs(c.x-o.x)<2.3&&Math.abs(c.y-o.y)<2){o.on=0;dropTree(o.m);c.nit=Math.min(c.mn*1.1,c.nit+Math.max(.8,c.mn*.26));AU.play('power',.55,1.3);ev('nitro');float(o.x,o.y+1.2,'+'+T('NİTRO','NITRO'),'#7cc8ff',1.2);FX.ring(o.x,o.y,0x60c0ff,5)}continue}
      if(o.t=='fix'){o.m.rotation.y=Math.sin(this.t*3)*.5;o.m.position.y=o.y+Math.sin(this.t*4)*.12;if(Math.random()<.1)PA.emit({x:o.x+rnd(-.5,.5),y:o.y+rnd(0,1),z:.5,vy:1,l:.5,s:.35,f:7,c:0x70ff90});if(Math.abs(c.x-o.x)<2.3&&Math.abs(c.y-o.y)<2.2&&c.hp>0){o.on=0;dropTree(o.m);c.hp=Math.min(c.mhp,c.hp+c.mhp*.15);AU.play('heal',.8);float(o.x,o.y+1.4,'+'+T('CAN','HP'),'#7dff8a',1.3);FX.heal(o.x,o.y+.5)}continue}
      if(o.t=='fuel'){o.m.rotation.y=Math.sin(this.t*3)*.5;o.m.position.y=o.y+Math.sin(this.t*4)*.12;if(Math.abs(c.x-o.x)<2.2&&Math.abs(c.y-o.y)<2){o.on=0;dropTree(o.m);c.fuel=Math.min(c.mf,c.fuel+c.mf*.2);AU.play('fuel',.8);ev('fuel');float(o.x,o.y+1.4,'+'+T('YAKIT','FUEL'),'#ff8a5a',1.2);FX.heal(o.x,o.y+.5)}continue}
      if(c.robo>0&&!o.fly)continue;
      if(TRAP[o.t]){this.trap(o,dt);continue}
      if(o.t=='spike'){if(!o.hitc&&Math.abs(c.x-o.x)<c.L+.5&&c.y-c.hc<o.y+.55&&c.hp>0){o.hitc=1;c.vx*=.78;this.hurt(5.5*(1+this.rp*.4)/(1+c.st.l('tire')*.1),'civi');AU.play('metal1',.7);AU.play('skid',.35);FX.spark(o.x,o.y+.3,10);shake(.2);c.w+=.8}continue}
      if(o.t=='fire'){if(Math.random()<.75)PA.emit({x:o.x+rnd(-1.7,1.7),y:o.y+.2,z:rnd(-1.4,1.4),vy:rnd(1.5,3.4),l:rnd(.35,.7),s:rnd(.8,1.5),s1:.2,f:pick([0,3,5]),r:0,c:0xffb040,c1:0xe02808});if(Math.random()<.1)PN.emit({x:o.x,y:o.y+1.6,vy:2.4,l:1.3,s:.7,s1:2.2,f:2,c:0x221d1c,a:.5});o.cd=(o.cd||0)-dt;if(o.cd<=0&&Math.abs(c.x-o.x)<2.2&&c.y-c.hc<o.y+1.2&&c.hp>0){o.cd=.22;this.hurt(2.4*(1+this.rp*.4),'ates')}continue}
      if(o.t=='rock'){if(o.x-c.x<30&&!o.go){o.go=1;o.vx=-rnd(4,6.5)-this.rp*.35;AU.play('slam',.35,.7)}if(o.go){o.x+=o.vx*dt;o.vx-=this.T.slope(o.x)*9*dt;o.vx=clamp(o.vx,-13,-2.5);o.y=this.T.h(o.x)+1;o.m.position.set(o.x,o.y,0);o.m.rotation.z-=o.vx*dt;blob(o.x,o.y-1,0,2.6);if(Math.random()<.2)FX.dust(o.x+.4,o.y-1,1,this.rg.gr);for(const z of this.z)if(z.st<2&&Math.abs(z.x-o.x)<1.1&&z.y<o.y+.8)this.kill(z,o.vx)}
        if(Math.abs(c.x-o.x)<c.L+.7&&c.y-c.hc<o.y+.8&&c.hp>0){this.hurt((7+Math.abs(c.vx)*.3)*(1+this.rp*.4)/(1+c.st.plow*.2),'kaya');c.vx*=.55+.03*c.st.plow;shake(.5);AU.play('boom2',.5);FX.dust(o.x,o.y,9,this.rg.dirt[0]);this.brk(o,c.vx)}continue}
      const dx=o.x-c.x;if(o.t=='mine'&&Math.random()<.12)PA.emit({x:o.x,y:o.y+.4,z:.9,l:.15,s:.5,f:0,c:0xff3020});if(o.cd>0)o.cd-=dt;if(dx<c.L+o.w*.5&&dx>c.R-o.w*.5&&c.y-c.hc-.2<o.y+(o.t=='crate'?1.8:o.t=='wall'?1.6:o.t=='mine'?.6:1.2)&&c.hp>0){
        if(o.t=='barrel'||o.t=='mine')this.brk(o,c.vx);else if(o.t=='wall'){const v=Math.abs(c.vx);if(v>8+this.rp*.3-c.st.plow*.4){c.vx*=.48+.045*c.st.plow;this.hurt((6+v*.35)*(1+this.rp*.4)/(1+c.st.plow*.22),'duvar');shake(.45);AU.play('crash',.7);this.addCash('kill',5,o.x,o.y+2);this.brk(o,v)}else{if(dx>0)c.vx=Math.min(c.vx,-1.5);if(!(o.cd>0)){o.cd=.45;AU.play('metal2',.6);FX.spark(o.x-.4,o.y+.8,6);if(--o.hp<=0)this.brk(o,3)}}}else if(o.t=='crate'){const v=c.vx;if(Math.abs(v)>3){c.vx*=.8+.03*c.st.plow;this.hurt(2.5*(1+this.rp*.4),'kasa');this.addCash('kill',2,o.x,o.y+2);shake(.15);this.brk(o,v)}else{if(dx>0)c.vx=Math.min(c.vx,-1);if(!(o.cd>0)){o.cd=.4;o.nh=(o.nh||0)+1;if(o.nh>1)this.brk(o,3)}}}
        else if(!o.hitc){const v=Math.abs(c.vx);if(v>2){o.hitc=1;c.vx*=.55+.06*c.st.plow;this.hurt((4+v*.5)*(1+this.rp*.4)/(1+c.st.plow*.2),'enkaz');AU.play('crash',.7);shake(.4);FX.spark(o.x-1,o.y+.8,12);o.fly={vx:v*.75+2,vy:6+v*.2,r:rnd(-3,-1)}}else{o.hitc=1;o.fly={vx:3,vy:4,r:-1}}}}
      if(o.fly){const f=o.fly;f.vy-=22*dt;o.x+=f.vx*dt;o.y+=f.vy*dt;o.m.rotation.z+=f.r*dt;const h=this.T.h(o.x);if(o.y<h){o.y=h;f.vy*=-.3;f.vx*=.6;f.r*=.3}o.m.position.set(o.x,o.y,o.m.position.z-=dt*2.4);for(const z of this.z)if(z.st<2&&Math.abs(z.x-o.x)<1.3&&f.vx>3)this.kill(z,f.vx)}}},
  turret(dt){const c=this.car,g=c.gun;for(let i=this.bul.length-1;i>=0;i--){const b=this.bul[i];b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;PA.emit({x:b.x,y:b.y,z:.2,l:.07,s:.75,f:11,c:0xffd070,r:Math.atan2(b.vy,b.vx)-Math.PI/2});let k=b.t>.9;for(const z of this.z)if(z.st<2&&Math.abs(z.x-b.x)<.75&&b.y>z.y-.2&&b.y<z.y+z.d.h+.3){z.hp-=b.d;z.A.flash();FX.goo(b.x,b.y,2,z.d.goo);if(z.hp<=0)this.kill(z,5);k=1;break}if(!k)for(const o of this.it)if(o.on&&(o.t=='barrel'||o.t=='mine')&&Math.abs(o.x-b.x)<.8&&b.y<o.y+1.4&&b.y>o.y-.4){this.brk(o,8);k=1;break}if(k||b.y<this.T.h(b.x))this.bul.splice(i,1)}
    if(!g||c.hp<=0||this.done)return;c.gt-=dt;let best=null,bd=24;for(const z of this.z){const d=z.x-c.x;if(z.st<2&&d>1.5&&d<bd){bd=d;best=z}}
    let gx=c.x+Math.cos(c.a)*g.position.x-Math.sin(c.a)*(g.position.y-c.hc+.25),gy=c.y+Math.sin(c.a)*g.position.x+Math.cos(c.a)*(g.position.y-c.hc+.25);
    let a=0;if(best){a=Math.atan2(best.y+best.d.h*.6-gy,best.x-gx);if(c.gt<=0){c.gt=.62/(1+c.st.gun*.22);if(c.st.t=='duo')this.bul.push({x:gx+Math.cos(a)*.3,y:gy+Math.sin(a)*.3+.22,vx:Math.cos(a)*36+c.vx,vy:Math.sin(a)*36,t:0,d:(9+5*c.st.gun)*Math.pow(1.5,this.rp)});this.bul.push({x:gx+Math.cos(a)*.7,y:gy+Math.sin(a)*.7,vx:Math.cos(a)*36+c.vx,vy:Math.sin(a)*36,t:0,d:(9+5*c.st.gun)*Math.pow(1.5,this.rp)});FX.muzzle(gx+Math.cos(a)*.6,gy+Math.sin(a)*.6,a,.8);AU.play('turret',.35)}}
    g.rotation.z=damp(g.rotation.z,a-(best?c.a:0),14,dt)},
  view(dt){const c=this.car;const ca=Math.cos(c.a),sa=Math.sin(c.a);c.g.position.set(c.x+sa*c.hc,c.y-ca*c.hc,0);c.g.rotation.z=c.a;
    for(const w of c.W)for(const s of w.set){s.o.position.y=s.y+(w.c-.13)/c.k;s.m.rotation.x=w.rot}
    const rb=c.robo>0;if(rb)this.roboView(dt);else blob(c.x,this.T.h(c.x),0,4.6,Math.atan(this.T.slope(c.x)));this.rz=damp(this.rz||0,rb?1:0,4,dt);
    if(c.bo){for(const s of[-1,1]){const lx=c.R-.5,ly=.55-c.hc;PA.emit({x:c.x+lx*ca-ly*sa,y:c.y+lx*sa+ly*ca,z:s*.32,vx:c.vx-ca*9,vy:c.vy-sa*9,l:.22,s:.75,s1:.15,f:0,c:0xffc060,c1:0xff3010})}PA.emit({x:c.x+(c.R-.7)*ca,y:c.y+(c.R-.7)*sa-.05,z:.4,vx:c.vx-ca*6,l:.12,s:1.3,s1:.6,f:5,c:0xffe0a0,r:c.a+Math.PI/2});shake(.06);if(!this.bs){this.bs=1;AU.play('rocket',.6)}}else this.bs=0;
    if(c.gas&&Math.random()<.25)PN.emit({x:c.x+(c.R-.1)*ca,y:c.y+(c.R)*sa-.2,z:.4,vx:c.vx*.6-1,vy:.7,l:.5,s:.2,s1:.8,f:1,c:0x666666,a:.35});
    if(c.hp<c.mhp*.35&&Math.random()<.25)PN.emit({x:c.x+c.L*.6*ca,y:c.y+.4,z:.2,vx:c.vx*.7,vy:2,l:.8,s:.4,s1:1.4,f:2,c:0x2a2a2a,a:.55});
    c.rpm=damp(c.rpm,c.gas?.35+.65*clamp(Math.abs(c.vf)/c.st.vm,0,1):.12+.4*clamp(Math.abs(c.vf)/c.st.vm,0,1),6,dt);AU.engine(c.hp>0&&c.fuel>0?c.rpm:0,c.gas?1:0);if(c.saw)for(const m of c.saw.children)m.rotation.z-=dt*22;
    const sp=clamp(c.vx/22,0,1),P=E.portrait,W=P?9.6:19,alt=clamp(c.y-this.T.h(c.x+2)-1.2,0,16),d=camDist(W+(this.ch?P?4:3:0)+sp*2.6,(P?13:8.8+sp*2.4)+(this.ch&&!P?1.5:0))*(1+alt*.05)*(1+this.rz*.16);this.cd=damp(this.cd||d,d,2.5,dt);
    const lead=(P?2.3+sp*1.5:4.5+sp*3)+(this.ch?(P?1.2:2.5)+clamp(c.vx,0,44)*.17:0);this.cx=damp(this.cx,c.x+lead,5,dt);this.cy=damp(this.cy,c.y-alt*.42+this.rz*1.3,5,dt);
    const hh=this.cd*Math.tan(cam.fov*Math.PI/360);placeCam(this.cx,this.cy+(P?-hh*.06:hh*.22),this.cd,P?.17:.13);
    setSun(c.x+4,c.y,this.rg.sun[2]);this.bd.update(cam.position.x,this.cy);ambient(this.un?this.un.rg:this.rg,this.cx,this.cy,16,dt);UI.driveHud(this)},
  free(){AU.engine(0);show('#cboss',0);this.rk=[];this.ch=null;this.undFree();this.extraFree();this.bd.free();this.T.free();for(const z of this.z)freeActor(z.A);for(const o of this.it)if(o.on)dropTree(o.m);dropTree(this.fin);dropTree(this.car.g);this.z=[];this.it=[];this.bul=[];this.sent=0;this.cd=0;PN.clear();PA.clear();FL.length=0}
};
function placeCam(x,y,d,tilt){const s=E.shake,sx=rnd(-1,1)*s*.5,sy=rnd(-1,1)*s*.5;cam.position.set(x+sx,y+Math.sin(tilt)*d+sy,Math.cos(tilt)*d);cam.lookAt(x+sx,y+sy,0);if(s>.1)cam.rotation.z+=rnd(-1,1)*s*.012}
function setMood(rg,room){
  hemi.color.set(rg.hemi[0]);hemi.groundColor.set(rg.hemi[1]);hemi.intensity=rg.hemi[2]*1.25;sun.color.set(rg.sun[0]);sun.intensity=rg.sun[1]*1.15;
  if(room){hemi.intensity=3.1;hemi.color.lerp(_c.set(0xffffff),.5);hemi.groundColor.lerp(_c.set(0xffffff),.25);sun.intensity=3.3;scene.fog=null;scene.background=col(0x0c0a0c)}else{scene.fog=new THREE.Fog(rg.fog,rg.fogR[0]+20,rg.fogR[1]+30);scene.background=null}
}
