'use strict';
/* ---------- iç mekân temaları ---------- */
const TH={
 garage:{w:[0x8f6650,0x6a4636],tr:0x4a6a86,fl:0x7a675a,sl:0x4a3730,win:0xffdca0,lamp:0xffe6b8,acc:[0xb8321f,0x4a6a86,0xe8b23c,0x5b5d63],nog:1},
 swamp:{w:[0x6a7448,0x4c5634],tr:0x9ac040,fl:0x6c6a4c,sl:0x34382a,win:0xd8f08a,lamp:0xeaffb0,acc:[0x7a8a3c,0x5c6a34,0xb0a040,0x5b5d53],dk:'factory'},
 harbor:{w:[0x55788a,0x3c5868],tr:0xd8782a,fl:0x7c858c,sl:0x2e3c46,win:0xffd8a8,lamp:0xffeccc,acc:[0xb8472f,0x2f6f98,0xd09a34,0x9fb2c6],dk:'market'},
 manor:{w:[0x6c5080,0x4c3860],tr:0xb070e0,fl:0x6a5a6e,sl:0x2c2238,win:0xe0b0ff,lamp:0xf0d8ff,acc:[0x8a4a6a,0x5a4a8a,0xc09a50,0x4a3a5a],dk:'market'},
 mine:{w:[0x8c6650,0x664838],tr:0x5fd8ff,fl:0x7e6656,sl:0x3c2a24,win:0xa8ecff,lamp:0xd8f6ff,acc:[0x5fd8ff,0x8f6032,0x5b5d63,0xe0a030],dk:'factory'},
 plant:{w:[0x77805c,0x565e42],tr:0xc8f040,fl:0x7a7c6a,sl:0x34382c,win:0xe8ff90,lamp:0xf4ffc8,acc:[0xc8f040,0x5b5d63,0xe0b030,0x8a8c80],dk:'lab'},
 keep:{w:[0x7a4a40,0x54302c],tr:0xff7a20,fl:0x66504c,sl:0x2a1a1c,win:0xff9a40,lamp:0xffd0a0,acc:[0xff7a20,0x5a3a38,0x8a4a30,0x3a2a2c],dk:'factory'},
 bunker:{w:[0x68707c,0x4a505c],tr:0xe03a2a,fl:0x737880,sl:0x2a2d36,win:0xff8a70,lamp:0xffe8e0,acc:[0xe03a2a,0x5b636f,0x9fb2c6,0x35383f],dk:'station'},
 market:{w:[0x8a6f52,0x6e563f],tr:0xc8452e,fl:0x9a8468,sl:0x5a4636,win:0xffc880,lamp:0xffe0a8,acc:[0xc8452e,0xe8b23c,0x4f8a5a,0x3f78a8]},
 hospital:{w:[0x7f9a92,0x5e7a74],tr:0x3f8f86,fl:0x93a39c,sl:0x44544f,win:0xd8f0c8,lamp:0xe4fff0,acc:[0xe6efe9,0x3f8f86,0xc84a4a,0xb8c8c0]},
 factory:{w:[0x86603f,0x66472e],tr:0xe0a030,fl:0x7a6350,sl:0x443226,win:0xffbe78,lamp:0xffd898,acc:[0xa8743c,0x8f6032,0xe0a030,0x5b5d63]},
 station:{w:[0x6b7f98,0x4f6078],tr:0x4aa0d8,fl:0x8795a6,sl:0x37424f,win:0xe0f2ff,lamp:0xe0f0ff,acc:[0x4a6a8a,0x9fb2c6,0xd87a3a,0x54606e]},
 lab:{w:[0x7a6478,0x5a4858],tr:0xff5a3c,fl:0x665864,sl:0x3a2c38,win:0xff8a50,lamp:0xffc8b0,acc:[0x5b5d63,0x8a7a88,0x48e08a,0xff5a3c]}
};
function themeOf(w){if(TH[w])return TH[w];const[c,a,dk,lamp]=TH0[w];return TH[w]={w:[c,mixc(c,0,.28)],tr:a,fl:mixc(c,0xb0a090,.35),sl:mixc(c,0x101018,.62),win:mixc(a,0xffffff,.45),lamp,acc:[a,mixc(c,0xffffff,.25),mixc(a,c,.5),0x5b5d63],dk}}
function wallTex(th,seed){
  const r=seeded(seed),c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),h=v=>'#'+v.toString(16).padStart(6,'0');
  const g=x.createLinearGradient(0,0,0,1024);g.addColorStop(0,h(th.w[1]));g.addColorStop(.6,h(th.w[0]));g.addColorStop(1,h(th.w[1]));x.fillStyle=g;x.fillRect(0,0,1024,1024);
  // tuğla/karo
  for(let j=0;j<32;j++)for(let i=0;i<17;i++){if(r()<.55)continue;x.fillStyle=r()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';x.fillRect(i*64-(j%2?32:0)+2,j*32+2,60,28)}
  x.strokeStyle='rgba(0,0,0,.13)';x.lineWidth=2;for(let j=0;j<=32;j++){x.beginPath();x.moveTo(0,j*32);x.lineTo(1024,j*32);x.stroke()}
  // boya şeridi
  x.fillStyle=h(th.tr);x.globalAlpha=.75;x.fillRect(0,790,1024,34);x.globalAlpha=.3;x.fillRect(0,832,1024,192);x.globalAlpha=1;
  // pencereler
  for(const wx of[150,662]){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(wx-14,250,240,250);const wg=x.createLinearGradient(0,264,0,486);wg.addColorStop(0,h(th.win));wg.addColorStop(1,'#'+col(th.win).multiplyScalar(.55).getHexString());x.fillStyle=wg;x.fillRect(wx,264,212,222);
    x.fillStyle='rgba(30,18,14,.55)';for(let k=0;k<7;k++){const bh=30+r()*110;x.fillRect(wx+k*31,486-bh,24+r()*8,bh)}
    x.fillStyle='#2b2320';x.fillRect(wx+101,264,10,222);x.fillRect(wx,370,212,9);
    if(r()<.7){x.save();x.translate(wx+106,375);for(let k=0;k<2+r()*2;k++){x.rotate(rndS(r,-.35,.35));x.fillStyle=k%2?'#6e4a2c':'#7d5735';x.fillRect(-130,-90+k*62,260,30);x.fillStyle='#2a1a10';x.fillRect(-122,-80+k*62,6,6);x.fillRect(114,-80+k*62,6,6)}x.restore()}}
  // çatlak, leke, el izi
  for(let k=0;k<9;k++){const a=r()*1024,b=r()*900,s=40+r()*120,q=x.createRadialGradient(a,b,4,a,b,s);q.addColorStop(0,'rgba(20,10,6,.28)');q.addColorStop(1,'rgba(20,10,6,0)');x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2)}
  x.strokeStyle='rgba(20,12,8,.5)';for(let k=0;k<6;k++){let a=r()*1024,b=r()*700;x.lineWidth=1+r()*3;x.beginPath();x.moveTo(a,b);for(let i=0;i<7;i++){a+=rndS(r,-40,40);b+=r()*38;x.lineTo(a,b)}x.stroke()}
  if(!th.nog){x.font='64px "Russo One",sans-serif';x.fillStyle='rgba(200,60,40,.55)';x.save();x.translate(440,600);x.rotate(-.12);x.fillText(pick(T(['KAÇ!','YEMEK YOK','GERİ DÖN','ONLAR BURADA'],['RUN!','NO FOOD','GO BACK','THEY ARE HERE'])),0,0);x.restore()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
const rndS=(r,a,b)=>a+r()*(b-a);
const LAY=[ // [x oranı, genişlik, yükseklik]
 [[.22,6,2.7],[.55,7,2.7],[.38,5,5.3],[.82,5,4.4]],
 [[.2,5,2.6],[.5,8,4.9],[.8,5,2.6]],
 [[.3,8,2.7],[.7,8,2.7],[.5,6,5.4]],
 [[.18,4.5,2.6],[.36,4.5,5],[.62,7,3],[.85,4.5,5.2]],
 [[.5,11,2.8],[.25,4.5,5.4],[.75,4.5,5.4]],
 [[.24,5.5,2.6],[.46,4.5,5.1],[.68,5.5,2.6],[.88,4,5.1]]
];
const PLAN=['c','c','r','c','e','s','c','c','r','b']; // c savaş, e zorlu, r dinlenme, s dükkân, b patron
const Room={
  start(ri){this.ri=ri;this.rg=REG[ri];this.rp=this.rg.p;this.i=0;this.fw=FW(ri);this.fr=0;this.vx=[];this.cash=0;this.parts=0;this.k=0;this.pw={};this.dead=0;this.res=null;this.t=0;this.price=1;setMood(this.rg,1);this.bd=new Backdrop(this.rg,false);this.bd.g.visible=false;
    const l=S.hero,w=S.wpns[S.wpn]||1;const p=this.p={x:3,y:0,vx:0,vy:0,f:1,on:1,j:0,co:0,mhp:100+l.hp*15,dmg:(1+l.dmg*.08)*Math.pow(1.17,w-1),rate:1,crit:.05+l.luck*.03,arm:armK(l.arm),spd:1,gold:1,kb:0,nd:1,ncd:1,multi:0,pierce:0,fire:0,ice:0,zap:0,vamp:0,jumps:1,dashD:0,dcd:1,saws:0,exec:0,big:0,boom:0,drones:0,rage:0,lives:0,slow:0,corpse:0,inv:0,dt:0,dc:0,nc:0,sh:0,aim:0,hurtT:0,stp:0,
      heal:v=>{const q=this.p,h=Math.min(q.mhp,q.hp+v);if(h>q.hp+.5){float(q.x,q.y+2.2,'+'+Math.round(h-q.hp),'#7dff8a');FX.heal(q.x,q.y+1)}q.hp=h}};
    p.hp=p.mhp;p.w=WPN[S.wpn];p.A=getActor('hero','adventurer',1.8);p.A.shadow(true);p.A.play('Idle_Gun_Pointing');
    p.g=prop(p.w.m,p.w.sc*1.15);scene.add(p.g);
    this.drM=[];this.build()},
  build(){
    this.wipe();const i=this.i,type=this.type=PLAN[i],th=this.th=themeOf(this.rg.wall),r=seeded(Math.random()*1e9|0),p=this.p;
    const W=this.W=type=='c'?26+(r()*3|0)*2:type=='e'?26:type=='b'?26:17;this.H=8.6;this.g=new THREE.Group();scene.add(this.g);this.e=[];this.b=[];this.eb=[];this.nd=[];this.lo=[];this.hz=[];this.br=[];this.clear=0;this.wave=0;this.dT=0;this.seen=0;this.ct=0;
    this.pf=[];if(type=='c'||type=='e')for(const[a,w,y]of LAY[r()*LAY.length|0])this.pf.push({x0:clamp(a*W-w/2,1.4,W-w-1.4),x1:clamp(a*W+w/2,w+1.4,W-1.4),y});
    if(type=='b')this.pf.push({x0:2.5,x1:7.5,y:2.8},{x0:W-7.5,x1:W-2.5,y:2.8});
    const K=new Kit(),B=-3.1,sl=th.sl;
    // döşeme, tavan, yan duvarlar, üst-alt katların kesiti
    K.box(W/2,-.35,-.6,W+2,.7,5.2,th.fl);K.box(W/2,-.12,2.02,W+2,.24,.06,th.tr);
    K.box(W/2,this.H+.35,-.6,W+2,.7,5.2,sl);K.box(-.5,this.H/2,-.6,1,this.H,5.2,sl);K.box(W+.5,5.9,-.6,1,this.H-3,5.2,sl);K.box(W+.5,1.6,-2.4,1,3.4,1.6,sl);
    const F=(y0,n,dir)=>{for(let k=0;k<n;k++){const y=y0+dir*k*4.4;K.box(W/2,y,1.6,W+60,4.4,.8,k%2?col(sl).multiplyScalar(.8).getHex():col(sl).multiplyScalar(.68).getHex());K.box(W/2,y+dir*2.1,1.98,W+60,.3,.3,col(sl).multiplyScalar(1.25).getHex());for(let q=-6;q<W/3.2+6;q++){const lit=r()<.16;K.box(q*3.2+1.6,y,2.02,1.3,1.7,.06,lit?col(th.win).multiplyScalar(.75).getHex():0x1c1618);K.box(q*3.2+1.6,y-.95,2.08,1.6,.14,.2,col(sl).multiplyScalar(1.25).getHex())}}};
    F(this.H+2.9,5,1);F(-2.9,7,-1);K.box(-16,this.H/2,1.6,30,this.H+1.4,.8,col(sl).multiplyScalar(.6).getHex());K.box(W+16,this.H/2,1.6,30,this.H+1.4,.8,col(sl).multiplyScalar(.6).getHex());
    for(const q of this.pf){const w=q.x1-q.x0,m=(q.x0+q.x1)/2;K.box(m,q.y-.16,-.5,w,.32,2.8,0x6e5a48);K.box(m,q.y-.16,.92,w,.34,.08,th.tr);for(let k=0;k<w/1.1;k++)K.box(q.x0+.55+k*1.1,q.y+.005,-.5,.9,.03,2.7,k%2?0x86705a:0x7a644f);for(const s of[q.x0+.25,q.x1-.25])K.box(s,q.y+(this.H-q.y)/2,-1.6,.07,this.H-q.y,.07,0x35302e)}
    this.deco(K,r,B);
    const wall=new THREE.Mesh(new THREE.PlaneGeometry(W,this.H),new THREE.MeshLambertMaterial({map:wallTex(th,r()*1e6|0)}));wall.material.map.repeat.set(W/this.H,1);wall.position.set(W/2,this.H/2,B);wall.receiveShadow=true;wall.userData.own=1;this.g.add(wall);
    // lambalar
    for(let x=4;x<W-2;x+=6.5){K.cyl(x,this.H-.45,-.8,.03,.9,0x222222);K.cone(x,this.H-1,-.8,.42,.36,0x2e2a28);const L=new THREE.Mesh(new THREE.ConeGeometry(2.6,6.4,16,1,true),new THREE.MeshBasicMaterial({color:th.lamp,transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));L.position.set(x,this.H-4.3,-.8);L.userData.own=1;this.g.add(L);K.box(x,this.H-1.2,-.8,.4,.06,.4,0xfff6d8)}
    this.g.add(K.mesh());
    // çıkış kapısı
    const D=new Kit();D.box(0,1.6,0,.4,3.2,3.2,0x5b5d63);D.box(-.22,1.6,0,.06,2.9,.3,0xe8b23c);D.box(-.22,1.6,.9,.05,.3,.6,0x2a2a2e);this.door=D.mesh();this.door.position.set(W+.1,0,.1);this.g.add(this.door);
    this.dl=new THREE.Mesh(new THREE.PlaneGeometry(3,3.2),new THREE.MeshBasicMaterial({color:0xff4030}));this.dl.userData.own=1;this.dl.scale.set(.1,.08,1);this.dl.position.set(W-.02,3.5,1.4);this.g.add(this.dl);
    // silah parçası sandığı
    this.cs=[];if(type=='c'||type=='e'){const n=type=='e'?1:r()<.6?1:0;for(let k=0;k<n;k++){const q=this.pf.length&&r()<.75?this.pf[r()*this.pf.length|0]:null,x=q?q.x0+.9+r()*(q.x1-q.x0-1.8):rndS(r,W*.4,W-3),y=q?q.y:0;const m=prop('crate',1.15);m.position.set(x,y,-.35);m.rotation.y=.3;this.g.add(m);this.cs.push({x,y,m,on:1})}}
    // varil ve tuzaklar
    if(type=='c'||type=='e'){for(let k=0;k<1+r()*2;k++)this.barrel(rndS(r,W*.35,W-4),0);if(this.pf.length&&r()<.5){const q=this.pf[r()*this.pf.length|0];this.barrel((q.x0+q.x1)/2+1,q.y)}
      const hn=this.ri<1?(i>0&&r()<.45?1:0):Math.min(4,1+(r()*(.6+this.rp*.42)|0)),kinds=['zap'].concat(this.ri>1?['fire']:[],this.ri>3?['saw']:[]),used=[];
      for(let q=0,g=0;q<hn&&g<30;g++){const x=rndS(r,W*.24,W*.86);if(used.some(u=>Math.abs(u-x)<5))continue;used.push(x);q++;const k=kinds[r()*kinds.length|0],m=new Kit();
        if(k=='saw'){m.cyl(0,0,0,.62,.08,0xc9ccd2,0,Math.PI/2);for(let n=0;n<12;n++)m.cone(Math.cos(n*TAU/12)*.68,Math.sin(n*TAU/12)*.68,0,.13,.3,0xe8ecf2,n*TAU/12-Math.PI/2);m.cyl(0,0,.05,.16,.06,0xc8452e,0,Math.PI/2);const rl=new Kit();rl.box(x,.03,0,5.6,.06,.24,0x25252a);this.g.add(rl.mesh())}
        else if(k=='fire'){m.box(0,.03,0,2.2,.06,1.5,0x3a2a24);for(let n=0;n<5;n++)m.box(-.8+n*.4,.07,0,.12,.05,1.3,0x8a3a1a)}
        else{m.box(0,.03,0,3,.06,1.6,0x35353a);for(let n=0;n<4;n++)m.box(-1.1+n*.75,.07,0,.14,.05,1.5,0xe8c040)}
        const o=m.mesh(),hw=k=='fire'?1.1:1.5;o.position.x=x;this.g.add(o);this.hz.push({k,x,x0:x-hw,x1:x+hw,t:r()*3,o})}}
    if(type=='r'){this.chest(W*.55);const K2=new Kit();K2.box(0,.9,0,.9,.7,.4,0xf2f0ea);K2.box(0,.9,.22,.5,.16,.04,0xd03030);K2.box(0,.9,.22,.16,.5,.04,0xd03030);const m=K2.mesh();m.position.set(W*.3,0,-.4);this.g.add(m);this.med={x:W*.3,m,on:1}}else this.med=null;
    if(type=='s'){const a=this.sh=getActor('seller','hooded_adventurer',1.75);a.root.position.set(W*.58,0,-.9);a.root.rotation.y=-.6;a.play('Idle_Neutral');this.shop=null;const K2=new Kit();K2.box(0,.5,0,3.4,1,.9,0x7a4e2c);K2.box(0,1.05,0,3.7,.12,1.1,0xa8743c);K2.box(0,3,-.7,3.8,.1,1.4,0xc8452e);K2.box(-1.8,1.6,-.9,.1,3,.1,0x4a3020);K2.box(1.8,1.6,-.9,.1,3,.1,0x4a3020);K2.model('blaster_h',-.9,1.25,.1,.9,.7);K2.model('grenade',.2,1.1,.1,1.3);K2.model('chest',1.1,1.1,0,.5,0);const m=K2.mesh();m.position.set(W*.58,0,.2);this.g.add(m)}
    if(type=='c'||type=='e')this.waves=this.makeWaves(type);else this.waves=[];
    if(type=='b'){this.waves=[];this.bossT=1.6}
    if(type=='r'||type=='s')this.open(1);
    p.x=1.6;p.y=0;p.vx=p.vy=0;p.A.root.visible=true;this.cxx=p.x+3;UI.room(this);if(!S.tut.r){S.tut.r=1;UI.toast(T('Ateş otomatik. Koş, zıpla, kaç!','Shooting is automatic. Run, jump, dodge!'))}
  },
  deco(K,r,B){const W=this.W,a=this.th.acc,w=this.th.dk||this.rg.wall;let x=2.6;const C=()=>a[r()*a.length|0];
    while(x<W-2.4){const t=r()*6|0,z=B+.55;
      if(w=='market'&&t<4){K.box(x,1.25,z,2.4,2.5,.08,0x4a3c30);for(let j=0;j<4;j++){K.box(x,.12+j*.72,z+.3,2.4,.07,.65,0x8a7a68);for(let i=0;i<7;i++)if(r()<.62)K.box(x-1+i*.33,.38+j*.72,z+.3,.24,.3+r()*.2,.3,C())}x+=3}
      else if(w=='hospital'&&t<4){if(t<2){K.box(x,.6,z+.4,2.1,.16,.9,0xe6efe9);K.box(x-1,.9,z+.4,.08,.9,.9,0x9fb2ac);K.box(x-.7,.75,z+.4,.5,.16,.7,0xffffff);for(const s of[-.9,.9])K.box(x+s,.28,z+.4,.07,.56,.7,0x7f928c);K.cyl(x+1.3,1,z+.2,.03,2,0x9fb2ac);K.box(x+1.3,1.9,z+.2,.24,.36,.1,0xc84a4a)}else{K.box(x,1.1,z,1.6,2.2,.6,0xdfe9e4);K.box(x,1.1,z+.31,.05,2.1,.03,0x7f928c);K.box(x-.3,1.2,z+.33,.06,.3,.04,0x3f8f86)}x+=3.1}
      else if(w=='factory'&&t<4){if(t<2){for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)K.cyl(x-.8+i*.8+j*.4,.4+j*.68,z+.3,.38,1.5,[0xa8743c,0x8f6032][i%2],0,Math.PI/2)}else{K.box(x,.8,z+.3,1.9,1.6,1,0x5b5d63);K.cyl(x,1.75,z+.3,.75,.08,0xc9ccd2,0,Math.PI/2);K.box(x-.7,1.1,z+.82,.3,.3,.05,0xe0a030)}x+=2.9}
      else if(w=='station'&&t<4){if(t<2){for(let i=0;i<3;i++){K.box(x-.75+i*.75,1.1,z,.7,2.2,.6,0x4a6a8a);K.box(x-.75+i*.75,1.75,z+.31,.4,.05,.03,0x22303e);K.box(x-.75+i*.75,1.6,z+.31,.4,.05,.03,0x22303e)}}else{K.box(x,.75,z+.4,2,.1,.9,0x9fb2c6);for(const s of[-.9,.9])K.box(x+s,.37,z+.4,.08,.75,.8,0x54606e);K.box(x,1.15,z+.3,.8,.55,.08,0x22262c);K.box(x,1.15,z+.35,.7,.45,.02,0x4aa0d8)}x+=2.9}
      else if(w=='lab'&&t<4){if(t<2){K.cyl(x,.25,z+.4,.8,.5,0x35303a);K.cyl(x,1.6,z+.4,.62,2.3,0x48e08a);K.cyl(x,2.9,z+.4,.8,.35,0x35303a);K.box(x,1.5,z+.4,.3,1.1,.3,0x2a8a58)}else{K.box(x,1.2,z,2,2.4,.5,0x3a323e);for(let i=0;i<14;i++)K.box(x-.75+(i%5)*.36,.5+(i/5|0)*.7,z+.27,.16,.1,.03,r()<.4?0xff5a3c:r()<.6?0x48e08a:0x6a5a70)}x+=2.9}
      else if(t==4){K.model('barrels',x,0,z+.4,1.7,r()*3);x+=2.2}
      else{for(let j=0;j<2;j++)K.box(x+rndS(r,-.1,.1),.42+j*.82,z+.4,.82,.82,.82,j?0x8f6032:0xa8743c,0,r());if(r()<.5)K.box(x+.9,.36,z+.5,.7,.7,.7,0x7a5228,0,r());x+=2.3}
    }
    for(let k=0;k<7;k++){const q=r()*W;K.box(q,.04,rndS(r,.6,1.7),rndS(r,.2,.5),.08,rndS(r,.15,.4),col(this.th.sl).multiplyScalar(1.5).getHex(),0,r()*3)}
    K.cyl(W/2,this.H-.35,B+.3,.13,W,0x5b4a40,Math.PI/2);K.cyl(W/2,this.H-.75,B+.25,.07,W,0x8a4a34,Math.PI/2)},
  barrel(x,y){const K=new Kit();K.cyl(0,.55,0,.4,1.1,0xb8321f);K.cyl(0,.55,0,.415,.22,0xe8c040);K.cyl(0,1.1,0,.32,.06,0x5a1a12);const m=K.mesh();m.position.set(x,y,.1);this.g.add(m);this.br.push({x,y,m,hp:14,on:1})},
  chest(x){const m=prop('chest',1.05);m.position.set(x,0,-.1);m.rotation.y=.25;this.g.add(m);this.ch={x,m,on:1}},
  makeWaves(type){const p=this.i,ri=this.ri,mix={...this.rg.mix};if(p>2&&!mix.flyer)mix.flyer=2;if(ri==0&&p>3)mix.boomer=1;if(ri==0&&p>4)mix.spitter=1.5;
    const tot=Object.values(mix).reduce((a,b)=>a+b,0),K=()=>{let t=rnd(tot);for(const k in mix){t-=mix[k];if(t<=0)return k}return'walker'};
    const n=Math.round((6+p*.85+Math.min(this.rp,8)*.45)*this.rg.bn),w=[];const c=type=='e'?2:p<2?1:2;for(let k=0;k<c;k++){const a=[];for(let i=0;i<n*(c>1?.72:1);i++)a.push(K());if(type=='e'&&k==1)a.push('brute');w.push(a)}return w},
  mulHp(){return Math.pow(1.78,this.rp)*(1+this.i*.1)*this.rg.bh},
  spawn(t,x,y,min){const d=ET[t],A=getActor('r'+t,d.r,d.h,d.tint,d.fat),hp=d.hp*this.mulHp();if(x===undefined){let k=0;do{const q=this.pf.length&&Math.random()<.45?pick(this.pf):null;x=q?rnd(q.x0+.6,q.x1-.6):rnd(2,this.W-1.5);y=q?q.y:0}while(Math.abs(x-this.p.x)<6&&k++<20)}
    if(d.fly)y=rnd(3,6);const e={t,d,A,x,y,vx:0,vy:0,hp,mhp:hp,f:-1,st:'in',T:.55,cd:rnd(.4,1.4),jt:rnd(1,2),ph:rnd(9),on:1,w:d.w,h:d.h,burn:0,slow:0,sc:1};if(min){e.sc=.75;e.hp=e.mhp=hp*.5}A.play(d.fly?'Flying_Idle':'Idle');A.root.scale.setScalar(.01);this.e.push(e);
    FX.dust(x,y+.3,3,0x5a4a40);PA.emit({x,y:y+.8,z:.3,l:.5,s:.4,s1:2.6,f:14,c:0xff5030});return e},
  spawnBoss(){const D=BOSS[this.rg.boss],A=getActor('boss'+this.ri,D.r,D.h,D.tint,1.1),hp=(this.rg.bhp||D.hp)*this.rg.bb;this.boss={t:'boss',d:{...ET.brute,h:D.h,goo:D.goo,big:1,boss:1,dm:19,run:'Walk',$:60},D,A,x:this.W-4,y:7,vx:0,vy:0,hp,mhp:hp,f:-1,st:'drop',T:1.2,cd:1.4,w:1.4,h:D.h,burn:0,slow:0,sc:1,mi:0,ph:0,on:1};A.shadow(true);A.play(D.r=='ghost_skull'?'Flying_Idle':'Jump_Idle');this.e.push(this.boss);AU.play('roar',1);UI.toast(T(D.n[0],D.n[1])+'!');UI.boss(D)},
  floorAt(x,y,w=.2){let f=0;for(const q of this.pf)if(x>q.x0-w&&x<q.x1+w&&q.y<=y+.05&&q.y>f)f=q.y;return f},
  /* ---- hasar ---- */
  hitE(e,dmg,o={}){if(e.st=='dead'||e.st=='in')return;const p=this.p;const W=!o.nc||o.wp;let c=W?Math.random()<p.crit:0;if(c)dmg*=2;if(e.d.big)dmg*=1+p.big;if(p.rage&&p.hp<p.mhp/2)dmg*=1.6;e.hp-=dmg;e.A.flash();
    if(!o.q)float(e.x,e.y+e.h+.2,N(dmg),c?'#ff9a3c':o.c||'#fff',c?1.35:.85);
    if(W){if(p.fire){const v=(3+p.fire*3)*this.U();e.bd=e.burn>0?Math.max(e.bd||0,v):v;e.burn=2.5}if(p.ice)e.slow=1.6;if(p.kb&&!e.d.big&&!e.d.hv)e.vx+=Math.sign(o.vx||1)*p.kb;
      if(p.zap&&Math.random()<.4&&(!o.wp||!(this.zt>this.t))){this.zt=this.t+.2;let n=p.zap,L=e;for(const q of this.e)if(n>0&&q!=e&&q.st!='dead'&&q.st!='in'&&Math.hypot(q.x-e.x,q.y-e.y)<6){n--;this.bolt(L.x,L.y+L.h/2,q.x,q.y+q.h/2);this.hitE(q,dmg*.55,{nc:1,c:'#9ad8ff'});L=q}if(L!=e)AU.play('zap',.35,1.6)}}
    if(p.exec&&!e.d.boss&&e.hp<e.mhp*p.exec)e.hp=0;if(e.hp<=0)this.die(e,o.vx||0)},
  // U: silahın gücüne göre ek hasar çarpanı, böylece güçler ileri silahlarda da işe yarar
  U(){const p=this.p,w=p.w;return p.dmg*Math.max(1,w.dmg*(w.n_||1)*w.rate/35)},
  bolt(x0,y0,x1,y1){const n=7;for(let i=0;i<=n;i++){const t=i/n;PA.emit({x:lerp(x0,x1,t)+rnd(-.2,.2),y:lerp(y0,y1,t)+rnd(-.2,.2),z:.6,l:.18,s:.5,s1:.1,f:0,c:0x80d0ff})}PA.emit({x:x1,y:y1,z:.7,l:.15,s:.8,s1:1.4,f:7,c:0xc0ecff})},
  die(e,vx){e.st='dead';e.T=e.d.boss?2.6:1.1;e.on=0;this.k++;S.kills++;ev('rkill');if(e.d.boss)ev('boss');e.A.play('Death',{once:true,fade:.05,speed:1.3});FX.goo(e.x,e.y+e.h*.5,e.d.big?20:11,e.d.goo,vx*.3);FX.chunks(e.x,e.y+e.h*.5,e.d.big?10:5,e.d.goo,vx*.15,this.floorAt(e.x,e.y));AU.play(pick(['splat1','splat2','splat3']),.6);if(Math.random()<.4)AU.play(pick(['z1','z2','z4']),.35);
    e.vx=clamp(vx*.12,-3,3);E.stop=e.d.big?.09:.025;const p=this.p;if(p.vamp){p.hp=Math.min(p.mhp,p.hp+p.vamp*Math.max(1,p.mhp/120))}
    const v=e.d.$*this.rg.be*this.rg.mul*(1+this.i*.05)*1.1;for(let i=0;i<(e.d.boss?22:e.d.big?6:2);i++)this.loot('$',e.x,e.y+e.h*.5,v/(e.d.boss?5:e.d.big?6:2));{const nf=e.d.boss?5:e.d.big?1:Math.random()<.035?1:0;for(let i=0;i<nf;i++)this.loot('f',e.x,e.y+1,1)}if(e.d.big||Math.random()<.13)for(let i=0;i<(e.d.boss?8:1);i++)this.loot('p',e.x,e.y+1,1);if(!e.d.boss&&Math.random()<.06)this.loot('h',e.x,e.y+1,12);
    if(e.d.split&&!e.mini)for(const s of[-1,1]){const q=this.spawn(e.t,clamp(e.x+s*.8,1,this.W-1),e.y,1);q.mini=1;q.sc=.6;q.T=.25}
    if(e.d.boom)this.blast(e.x,e.y+.7,2.6,e.d.dm*(1+this.rp*.3),40*this.mulHp());else if(p.corpse)this.blast(e.x,e.y+.7,2.2,0,Math.max(16*p.dmg,14*this.U()));
    if(e.d.boss){slowmo(.25,1.1);shake(1);for(let i=0;i<5;i++)setTimeout(()=>{if(Game.m==this)FX.boom(e.x+rnd(-1.5,1.5),e.y+rnd(.5,3.5),1)},i*260);for(const q of this.e)if(q!=e&&q.st!='dead'){q.hp=0;this.die(q,0)}UI.boss(null)}},
  loot(t,x,y,v){let m;if(t=='$')m=prop('coin',.62);else if(t=='f'){const K=new Kit();K.box(0,0,0,.4,.3,.16,0x9a5cff);K.box(.24,.02,0,.16,.14,.12,0xd8c0ff);K.box(-.08,.2,0,.16,.14,.12,0xd8c0ff);K.box(0,0,.09,.2,.12,.02,0xffffff);m=K.mesh()}else if(t=='m')m=mutVial(1.1);else if(t=='p'){const K=new Kit();K.cyl(0,0,0,.2,.12,0x9fb2c6,0,Math.PI/2);for(let i=0;i<6;i++)K.box(Math.cos(i*TAU/6)*.24,Math.sin(i*TAU/6)*.24,0,.1,.1,.1,0x9fb2c6,i*TAU/6);K.cyl(0,0,.05,.08,.06,0x35353a,0,Math.PI/2);m=K.mesh()}else{const K=new Kit();K.box(0,0,0,.42,.34,.2,0xf2f0ea);K.box(0,0,.11,.24,.08,.02,0xd03030);K.box(0,0,.11,.08,.24,.02,0xd03030);m=K.mesh()}
    m.position.set(x,y,.3);this.g.add(m);this.lo.push({t,x,y,vx:rnd(-3.5,3.5),vy:rnd(4,8),v,m,T:0})},
  blast(x,y,r,dp,de,wp){FX.boom(x,y,r/2.6);const p=this.p;if(dp&&Math.hypot(p.x-x,p.y+.9-y)<r)this.hurt(dp,Math.sign(p.x-x));if(de)for(const e of this.e)if(e.st!='dead'&&e.st!='in'&&Math.hypot(e.x-x,e.y+e.h/2-y)<r+e.w)this.hitE(e,de,{nc:1,wp,vx:(e.x-x)*8,c:'#ffb060'});for(const b of this.br)if(b.on&&Math.hypot(b.x-x,b.y+.5-y)<r+.4)b.hp=Math.min(b.hp,.1),b.f=.12},
  hurt(d,dir=0){const p=this.p;if(p.inv>0||this.dead||this.gone)return;d*=p.arm*this.rg.bd*(S.db||1);p.hp-=d;p.inv=.75;p.A.flash();p.hurtT=.25;p.vx+=dir*5;float(p.x,p.y+2.2,'-'+Math.round(d),'#ff5a4a',1.1);AU.play('hurt',.8);shake(.28);E.stop=.05;UI.hit(d/p.mhp*1.6);
    if(p.hp<=0){if(p.lives>0){p.lives--;p.hp=p.mhp*.5;p.inv=2.2;FX.ring(p.x,p.y+1,0xffe080,10);FX.heal(p.x,p.y+1);AU.play('power',.9);UI.toast(T('İKİNCİ ŞANS!','SECOND CHANCE!'));for(const e of this.e)if(e.st!='dead'&&!e.d.boss)e.vx=(e.x>p.x?1:-1)*12;return}
      p.hp=0;this.dead=1;this.dT=2;p.A.play('Death',{once:true});slowmo(.3,.9);AU.play('lose',.7)}},
  /* ---- oyuncu ---- */
  fire(p,x,y,a,k=1){const w=p.w;if(w.beam)return this.beam(p,x,y,a,k);if(w.met)return this.callMet(p,x,y,k);const n=(w.n_||1)+p.multi*(w.n_?2:1);for(let i=0;i<n;i++){const s=w.n_?rnd(-w.sp,w.sp):(i-(n-1)/2)*.11+rnd(-w.sp,w.sp),v=w.v*(w.n_?rnd(.85,1.1):1);this.b.push({x,y,vx:Math.cos(a+s)*v,vy:Math.sin(a+s)*v,d:w.dmg*p.dmg*k,t:0,L:(w.rng||24)/v,p:(w.pierce||0)+p.pierce,h:[],w})}},
  target(x,y,R){let b=null,bd=R;for(const e of this.e){if(e.st=='dead'||e.st=='in'||e.st=='drop'||e.st=='flee')continue;const d=Math.hypot(e.x-x,(e.y+e.h/2-y)*1.15);if(d<bd){bd=d;b=e}}return b},
  player(dt){const p=this.p,A=p.A;p.inv-=dt;p.dc-=dt;p.nc-=dt;p.sh-=dt;p.hurtT-=dt;if(IN.pj>0)IN.pj-=dt;if(IN.pd>0)IN.pd-=dt;if(IN.pn>0)IN.pn-=dt;
    const mv=this.dead||this.gone?(this.gone?1:0):IN.r-IN.l,sp=6.6*p.spd;
    if(p.dt>0){p.dt-=dt;p.vx=p.df*19;p.vy=0;PN.emit({x:p.x-p.df*.3,y:p.y+.8,z:-.1,l:.3,s:1.3,s1:.6,f:1,c:p.dashD?0xff8030:0xd8d0c0,a:.4});if(p.dashD){PA.emit({x:p.x,y:p.y+.5,z:.2,vy:2,l:.35,s:.9,f:3,c:0xffa040,c1:0xff2000});for(const e of this.e)if(!p.dh.includes(e)&&Math.abs(e.x-p.x)<e.w+.6&&Math.abs(e.y-p.y)<1.8){p.dh.push(e);this.hitE(e,p.dashD*this.U(),{vx:p.df*10})}}if(p.dt<=0){p.vx=p.df*sp;if(p.slow)slowmo(.45,.9)}}
    else{p.vx=damp(p.vx,mv*sp,p.on?16:9,dt);if(mv)p.f=mv;p.vy-=(p.vy>0&&IN.jump?27:44)*dt;
      if(!this.dead&&IN.pj>0){if(p.on||p.co>0){p.vy=13.4;p.j=0;p.on=0;p.co=0;IN.pj=0;AU.play('jump',.35);FX.dust(p.x,p.y,3)}else if(p.j<p.jumps){p.j++;p.vy=12.4;IN.pj=0;AU.play('jump',.4,1.25);A.play('Roll',{once:true,force:true,speed:1.9,fade:.05});p.roll=.42;FX.dust(p.x,p.y,4,0xffffff)}}
      if(!this.dead&&IN.pd>0&&p.dc<=0){IN.pd=0;p.dt=.17;ev('dash');p.dc=1.15*p.dcd;p.df=mv||p.f;p.inv=Math.max(p.inv,.3);p.dh=[];A.play('Roll',{once:true,force:true,speed:2.4,fade:.03});p.roll=.36;AU.play('dash',.5)}}
    p.vy=Math.max(p.vy,-24);const oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;const mx=this.clear?this.W+3:this.W-.5;p.x=clamp(p.x,.5,mx);if(p.y>this.H-1.8){p.y=this.H-1.8;p.vy=Math.min(0,p.vy)}
    const wo=p.on;p.on=0;p.co-=dt;let f=0;for(const q of this.pf)if(p.x>q.x0-.25&&p.x<q.x1+.25&&oy>=q.y-.02&&q.y>f)f=q.y;if(p.y<=f&&p.vy<=0){if(!wo&&p.vy<-9){FX.dust(p.x,f,3);AU.play('step1',.4)}p.y=f;p.vy=0;p.on=1;p.co=.09;p.j=0}else if(wo&&p.vy<=0)p.co=.09;
    // nişan ve ateş
    const gx=p.x,gy=p.y+1.15,tg=this.dead||this.gone?null:this.target(gx,gy,(p.w.rng||15)+1);let face=p.f;
    if(tg){const a=Math.atan2(tg.y+tg.h*.55-gy,tg.x-gx);p.aim=a;face=Math.cos(a)>=0?1:-1;if(p.sh<=0&&p.dt<=0){p.sh=1/(p.w.rate*p.rate);const x=gx+Math.cos(a)*.95,y=gy+Math.sin(a)*.95;this.fire(p,x,y,a);if(!p.w.flame)FX.muzzle(x,y,a,p.w.n_||p.w.boom?1.3:.85);AU.play(p.w.s,p.w.flame?.1:p.w.rate>5?.28:.45,p.w.flame?rnd(.6,.8):undefined);p.rec=1;shake(p.w.n_||p.w.dmg>30?.09:.025);if(!p.w.plasma&&!p.w.frag)PN.emit({x:gx,y:gy,z:.4,vx:-face*rnd(1,3),vy:rnd(3,5),g:20,l:.5,s:.1,f:15,c:0xe8c040,vr:12,hold:1,fl:p.y});if(p.w.n_&&!p.on)p.vx-=Math.cos(a)*3}}else p.aim=face>0?0:Math.PI;
    p.face=face;p.rec=damp(p.rec||0,0,12,dt);p.roll-=dt;
    if(!this.dead){const m=Math.abs(p.vx)>1;if(!(p.roll>0)){if(!p.on)A.play('Run_Shoot',{speed:.35});else if(m)A.play(face*p.vx<0?'Run_Back':'Run_Shoot',{speed:1.15*p.spd});else A.play('Idle_Gun_Pointing')}if(p.on&&m){p.stp-=dt*Math.abs(p.vx);if(p.stp<0){p.stp=2.5;AU.play(pick(['step1','step2']),.22)}}}
    const ty=face*1.15;A.root.rotation.y=damp(A.root.rotation.y,ty,18,dt);A.root.position.set(p.x,p.y,0);A.root.visible=!(p.inv>0&&!this.dead&&p.hurtT<=0&&p.dt<=0&&Math.sin(this.t*40)>.4);A.update(dt);blob(p.x,this.floorAt(p.x,p.y),0,1.3);
    const g=p.g,rc=p.rec*.16;g.visible=!this.dead&&!(p.roll>0)&&A.root.visible;g.position.set(p.x+Math.cos(p.aim)*(.5-rc),p.y+1.12+Math.sin(p.aim)*(.5-rc),.32);const fl=Math.cos(p.aim)<0;g.rotation.set(0,fl?Math.PI/2:-Math.PI/2,0);g.rotation.order='ZYX';g.rotation.z=fl?p.aim-Math.PI:p.aim;
    // bomba
    if(!this.dead&&IN.pn>0&&p.nc<=0){IN.pn=0;p.nc=6*p.ncd;ev('nade');const m=prop('grenade',1.6);this.g.add(m);this.nd.push({x:p.x,y:p.y+1.4,vx:face*9+p.vx*.4,vy:7,t:0,m});AU.play('thunk',.6)}
    // testereler ve dronlar
    for(let i=0;i<p.saws;i++){const a=this.t*3.6+i*TAU/p.saws,x=p.x+Math.cos(a)*2,y=p.y+1+Math.sin(a)*1.6;const s=this.sawM[i]||(this.sawM[i]=this.mkSaw());s.position.set(x,y,.3);s.rotation.z-=dt*18;s.visible=true;for(const e of this.e)if(e.st!='dead'&&e.st!='in'&&Math.abs(e.x-x)<e.w+.45&&y>e.y-.3&&y<e.y+e.h+.3&&!(e.sw>this.t)){e.sw=this.t+.35;this.hitE(e,Math.max(13*p.dmg,10*this.U()),{nc:1});FX.spark(x,y,3)}}
    for(let i=0;i<p.drones;i++){let d=this.drM[i];if(!d){const K=new Kit();K.box(0,0,0,.5,.26,.3,0x5b5d63);K.box(.22,0,.05,.14,.14,.26,0x48c8ff);K.box(0,.2,0,1,.04,.12,0x2a2a2e);K.box(.1,-.2,0,.5,.1,.1,0x35353a);d=this.drM[i]={m:K.mesh(),x:p.x,y:p.y+3,cd:0};scene.add(d.m)}d.x=damp(d.x,p.x-face*(1.1+i*.7),5,dt);d.y=damp(d.y,p.y+2.5+i*.5+Math.sin(this.t*3+i)*.2,5,dt);const q=this.target(d.x,d.y,12);d.cd-=dt;let a=face>0?0:Math.PI;if(q&&!this.dead){a=Math.atan2(q.y+q.h/2-d.y,q.x-d.x);if(d.cd<=0){d.cd=.55;this.b.push({x:d.x,y:d.y,vx:Math.cos(a)*30,vy:Math.sin(a)*30,d:Math.max(9*p.dmg,6.5*this.U()),t:0,L:.6,p:0,h:[],w:WPN[0]});FX.muzzle(d.x+Math.cos(a)*.3,d.y+Math.sin(a)*.3,a,.5);AU.play('laser',.2,1.4)}}d.m.position.set(d.x,d.y,.2);d.m.rotation.y=Math.cos(a)<0?Math.PI:0;d.m.rotation.z=Math.cos(a)<0?Math.PI-a:a}
  },
  mkSaw(){const K=new Kit();K.cyl(0,0,0,.42,.07,0xc9ccd2,0,Math.PI/2);for(let i=0;i<10;i++)K.cone(Math.cos(i*TAU/10)*.45,Math.sin(i*TAU/10)*.45,0,.1,.22,0xe8ecf2,i*TAU/10-Math.PI/2);K.cyl(0,0,.04,.12,.05,0xc8452e,0,Math.PI/2);const m=K.mesh();scene.add(m);return m},
  sawM:[],
  /* ---- mermiler ---- */
  shots(dt){const p=this.p;
    for(let i=this.b.length-1;i>=0;i--){const b=this.b[i];b.t+=dt;const w=b.w;if(w.boomer&&!this.rang(b,dt)){this.b.splice(i,1);continue}if(w.home){const g=this.target(b.x,b.y,11);if(g){const a=Math.atan2(g.y+g.h*.5-b.y,g.x-b.x),v=Math.min(24,Math.hypot(b.vx,b.vy)+dt*16);b.vx=damp(b.vx,Math.cos(a)*v,6,dt);b.vy=damp(b.vy,Math.sin(a)*v,6,dt)}}const st=2;let k=b.t>b.L;for(let s=0;s<st&&!k;s++){b.x+=b.vx*dt/st;b.y+=b.vy*dt/st;
        for(const e of this.e){if(e.st=='dead'||e.st=='in'||b.h.includes(e))continue;if(Math.abs(b.x-e.x)<e.w+.15&&b.y>e.y-.1&&b.y<e.y+e.h+.15){b.h.push(e);if(b.w.boom&&!w.hole&&!w.flame)this.blast(b.x,b.y,b.w.boom+p.boom*.35,0,b.d*(.9+.15*p.boom),1);else{if(p.boom&&!w.hole&&!w.flame)this.blast(b.x,b.y,1.1+p.boom*.3,0,b.d*(.25+.15*p.boom));this.hitE(e,b.d,{vx:b.vx});if(!w.flame){FX.goo(b.x,b.y,3,e.d.goo,b.vx*.1);AU.play('hit1',.25,1.4)}if(w.flame&&e.st!='dead'){e.burn=2.5;e.bd=Math.max(e.bd||0,b.d*1.1)}if(w.arc)this.arc(e,w.arc,b.d*.6);if(w.ice){FX.ring(b.x,b.y,0x90e0ff,5);for(let k=0;k<8;k++)PA.emit({x:b.x,y:b.y,z:.4,vx:rnd(-5,5),vy:rnd(-3,5),l:.4,s:.35,f:7,c:0xa0ecff});for(const q of this.e)if(q.st!='dead'&&Math.hypot(q.x-b.x,q.y+q.h/2-b.y)<2.6+q.w){q.slow=2.6;if(q!=e)this.hitE(q,b.d*.45,{nc:1,c:'#9ae8ff'})}}if(w.hole)this.hole(b);this.extra(b,e)}if(b.p--<=0){k=1;break}}}
        if(!k)for(const o of this.br)if(o.on&&Math.abs(b.x-o.x)<.5&&b.y>o.y&&b.y<o.y+1.2&&b.y<p.y+2){o.hp-=b.d;k=1;FX.spark(b.x,b.y,3);if(o.hp<=0)o.f=.01}
        if(!k&&w.bounce&&(b.y<.3||b.x<.3||b.x>this.W-.3||b.y>this.H-.3)){b.n=(b.n||0)+1;if(b.n<=w.bounce){if(b.y<.3||b.y>this.H-.3)b.vy*=-1;else b.vx*=-1;b.x=clamp(b.x,.31,this.W-.31);b.y=clamp(b.y,.31,this.H-.31);b.h.length=0;b.t=0;FX.spark(b.x,b.y,3);AU.play('metal2',.15,1.8);if(Math.abs(b.vy)<4)b.vy+=b.y<2?6:-6}else k=1}
        if(!k&&(b.y<0||b.x<0||b.x>this.W||b.y>this.H)){if(w.boomer){b.back=1;b.x=clamp(b.x,.1,this.W-.1);b.y=clamp(b.y,.1,this.H-.1);continue}k=1;this.extra(b);if(w.hole)this.hole(b);if(b.w.boom)this.blast(b.x,clamp(b.y,.2,this.H),b.w.boom+p.boom*.35,0,b.d*(.9+.15*p.boom),1);else FX.spark(b.x,clamp(b.y,.05,this.H),2)}}
      if(k){if(w.hole&&b.t>b.L)this.hole(b);if(b.t>b.L)this.extra(b);if(b.m)dropTree(b.m);this.b.splice(i,1);continue}
      if(w.flame){PA.emit({x:b.x,y:b.y,z:rnd(-.1,.3),vx:b.vx*.3,vy:b.vy*.3+1,l:.2,s:.35+b.t*2.4,s1:.7+b.t*3,f:pick([0,3,1]),c:0xffb040,c1:0xe02808,a:.8});continue}
      if(w.boomer||w.acid||w.stick||w.star_||w.shard){this.look(b,dt);continue}
      if(w.bounce){if(!b.m){b.m=this.mkSaw();b.m.scale.setScalar(.85)}b.m.position.set(b.x,b.y,.2);b.m.rotation.z-=dt*24;PA.emit({x:b.x,y:b.y,z:.1,l:.12,s:.7,f:0,c:0xffc080,a:.35});continue}
      if(w.hole){PA.emit({x:b.x,y:b.y,z:.2,l:.16,s:1.1,f:8,c:0xa060ff});PN.emit({x:b.x,y:b.y,z:.3,l:.06,s:.7,f:0,c:0x100018,hold:1});continue}
      if(w.arc||w.ice){PA.emit({x:b.x,y:b.y,z:.2,l:.09,s:w.ice?1:.8,f:w.ice?7:0,c:w.ice?0xa0ecff:0x80b0ff});if(w.arc&&Math.random()<.5)PA.emit({x:b.x+rnd(-.3,.3),y:b.y+rnd(-.3,.3),z:.3,l:.1,s:.5,f:7,c:0xd0e0ff});continue}
      const c=b.w.plasma?0x60ffb0:p.fire?0xff8a30:p.ice?0x90e0ff:0xffe08a;if(b.w.boom){PA.emit({x:b.x,y:b.y,z:.2,l:.1,s:.9,f:0,c:0xffa040});if(Math.random()<.6)PN.emit({x:b.x,y:b.y,z:0,l:.5,s:.3,s1:1,f:1,c:0x888078,a:.4})}else if(b.w.plasma)PA.emit({x:b.x,y:b.y,z:.2,l:.09,s:.62,f:0,c});else PA.emit({x:b.x,y:b.y,z:.2,l:.05,s:b.w.n_?.6:1,f:11,c,r:Math.atan2(b.vy,b.vx)-Math.PI/2})}
    for(let i=this.eb.length-1;i>=0;i--){const b=this.eb[i];b.t+=dt;if(b.g)b.vy-=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;let k=b.t>5||b.x<0||b.x>this.W;if(Math.hypot(b.x-p.x,b.y-p.y-.9)<b.r+.42&&p.inv<=0&&!this.dead){if(b.bm)this.blast(b.x,b.y,1.8,b.d);else this.hurt(b.d,Math.sign(b.vx));k=1}if(b.y<.05){k=1;if(b.bm)this.blast(b.x,.4,1.8,b.d)}
      if(b.m){b.m.position.set(b.x,b.y,.1);b.m.rotation.z-=dt*6*Math.sign(b.vx||1)}else{PA.emit({x:b.x,y:b.y,z:.2,l:.13,s:b.r*3.1,s1:b.r,f:0,c:b.c||0x90ff40});PN.emit({x:b.x,y:b.y,z:.25,l:.05,s:b.r*1.5,f:0,c:0xffffff,hold:1})}
      if(k){if(b.m)dropTree(b.m);else FX.goo(b.x,Math.max(.1,b.y),4,b.c||0x90ff40);this.eb.splice(i,1)}}
    for(let i=this.nd.length-1;i>=0;i--){const n=this.nd[i];n.t+=dt;n.vy-=24*dt;n.x=clamp(n.x+n.vx*dt,.4,this.W-.4);const oy=n.y;n.y+=n.vy*dt;const f=this.floorAt(n.x,Math.max(oy,n.y));if(n.y<f+.15&&n.vy<0){n.y=f+.15;n.vy*=-.45;n.vx*=.6}n.m.position.set(n.x,n.y,.3);n.m.rotation.z-=n.vx*dt*2;let hit=n.t>1.15;for(const e of this.e)if(e.st!='dead'&&e.st!='in'&&Math.hypot(e.x-n.x,e.y+e.h/2-n.y)<e.w+.5)hit=1;if(hit){this.blast(n.x,n.y+.3,3.1,0,58*p.nd*Math.max(p.dmg,this.U()*.5));dropTree(n.m);this.nd.splice(i,1)}}
    for(const o of this.br)if(o.on&&o.f>0){o.f-=dt;if(o.f<=0){o.on=0;ev('barrel');dropTree(o.m);this.blast(o.x,o.y+.6,3.2,14*(1+this.rp*.25),62*this.mulHp())}}},
  arc(e,n,d){let L=e;for(const q of this.e){if(n<=0)break;if(q==e||q.st=='dead'||q.st=='in')continue;if(Math.hypot(q.x-e.x,q.y-e.y)<6.5){n--;this.bolt(L.x,L.y+L.h/2,q.x,q.y+q.h/2);this.hitE(q,d,{nc:1,c:'#a8c8ff'});L=q}}},
  hole(b){if(b.hd)return;b.hd=1;this.vx.push({x:clamp(b.x,1,this.W-1),y:clamp(b.y,1,this.H-1.5),t:0,k:0,d:b.d});AU.play('boomlow',.6);shake(.2)},
  holes(dt){for(let i=this.vx.length-1;i>=0;i--){const v=this.vx[i];v.t+=dt;v.k-=dt;const R=5;for(let k=0;k<3;k++){const a=rnd(TAU),q=rnd(1.2,3.4);PA.emit({x:v.x+Math.cos(a)*q,y:v.y+Math.sin(a)*q,z:.3,vx:-Math.cos(a)*q*3-Math.sin(a)*4,vy:-Math.sin(a)*q*3+Math.cos(a)*4,l:.3,s:.5,s1:.1,f:0,c:0xa060ff})}PN.emit({x:v.x,y:v.y,z:.5,l:.05,s:2.2,f:0,c:0x0c0014,hold:1});PA.emit({x:v.x,y:v.y,z:.4,l:.08,s:3.2,f:14,c:0x9040ff,a:.6});
      for(const e of this.e){if(e.st=='dead'||e.st=='in'||e.st=='drop')continue;const dx=v.x-e.x,D=Math.hypot(dx,v.y-e.y-e.h/2);if(D<R+e.w){if(!e.d.boss)e.vx+=Math.sign(dx)*Math.min(1,Math.abs(dx))*(e.d.big?22:52)*dt;if(v.k<=0)this.hitE(e,v.d*.3,{nc:1,wp:1,c:'#c8a0ff'})}}
      if(v.k<=0)v.k=.22;if(v.t>1.7){this.blast(v.x,v.y,3+this.p.boom*.35,0,v.d*1.4,1);this.vx.splice(i,1)}}},
  /* ---- düşmanlar ---- */
  shoot(x,y,tx,ty,v,o){const a=Math.atan2(ty-y,tx-x);this.eb.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:.24,t:0,...o})},
  lob(x,y,tx,ty,T0,o){const g=16;this.eb.push({x,y,vx:(tx-x)/T0,vy:(ty-y)/T0+g*T0/2,g,r:.26,t:0,...o})},
  enemies(dt){const p=this.p,R=1+this.rp*.32;
    for(let i=this.e.length-1;i>=0;i--){const e=this.e[i],A=e.A,d=e.d;if(e.slow>0)e.slow-=dt;const sl=e.slow>0?.5:1,k=dt*sl;A.mat.color.copy(A.base);if(e.slow>0)A.mat.color.lerp(_c.set(0x80c8ff),.6);
      if(e.burn>0&&e.st!='dead'){e.burn-=dt;e.bt=(e.bt||0)-dt;if(Math.random()<.35)PA.emit({x:e.x+rnd(-e.w,e.w),y:e.y+rnd(.2,e.h),z:.4,vy:2,l:.35,s:.6,s1:.2,f:3,c:0xffa030,c1:0xff2000});if(e.bt<=0){e.bt=.5;this.hitE(e,e.bd*.5,{nc:1,c:'#ff8a3c'})}}
      if(d.boss)this.bossAI(e,k);else this.ai(e,k,R);
      if(e.st=='dead'){e.T-=dt;e.vx*=.94;if(e.T<=0&&!(d.boss&&E.slowT>0)){freeActor(A);this.e.splice(i,1);continue}if(e.T<.35)A.root.scale.setScalar(Math.max(.01,e.T/.35)*e.sc)}
      const f=d.boss?0:this.floorAt(e.x,e.y+.3);if(!d.fly||e.st=='dead'){const oy=e.y;e.vy-=34*k;e.y+=e.vy*k;const F=e.thr>0||d.boss?0:this.floorAt(e.x,oy);if(e.thr>0)e.thr-=dt;if(e.y<=F){e.y=F;e.vy=0;e.on=1}else e.on=0}
      e.x=clamp(e.x+e.vx*k,e.w,this.W-e.w);
      if(e.st!='dead'&&!d.fly&&e.st!='charge')for(const q of this.e)if(q!=e&&q.st!='dead'&&Math.abs(q.y-e.y)<.6){const dx=e.x-q.x;if(Math.abs(dx)<(e.w+q.w)*.62&&!d.big)e.x+=(dx>=0?1:-1)*dt*1.6}
      A.root.position.set(e.x,e.y,0);const ty=e.f*1.2;A.root.rotation.y=damp(A.root.rotation.y,ty,10,dt);A.update(k);blob(e.x,f,0,e.w*2.8);
      if(e.st!='dead'&&!d.boss&&e.hp<e.mhp)bar(e.x,e.y+e.h+.32,d.big?1.7:1.05,e.hp/e.mhp,d.big?'#ff9a3c':'#ff5a4a');
      if(e.st!='dead'&&e.st!='in'&&e.st!='drop'&&!d.boss&&!d.spit&&Math.abs(e.x-p.x)<e.w*.55+.3&&Math.abs(e.y+e.h/2-p.y-.9)<e.h/2+.4&&p.dt<=0&&d.fly)this.hurt(d.dm*R*.8,Math.sign(p.x-e.x))}
  },
  ai(e,dt,R){const p=this.p,d=e.d,A=e.A,dx=p.x-e.x,ax=Math.abs(dx),dy=p.y-e.y;
    if(e.st=='dead')return;if(e.st=='in'){e.T-=dt;A.root.scale.setScalar(smooth(1-e.T/.55)*e.sc+.01);if(e.T<=0){e.st='go';A.root.scale.setScalar(e.sc)}return}
    if(this.dead){e.vx=damp(e.vx,0,6,dt);A.play(d.fly?'Flying_Idle':'Idle');return}
    e.cd-=dt;e.jt-=dt;
    if(e.st=='wind'){e.vx=damp(e.vx,0,10,dt);e.T-=dt;if(d.boom){A.mat.emissive.setRGB(1,.4,0).multiplyScalar(Math.sin(this.t*40)*.4+.4)}
      if(e.T<=0){if(d.boom){e.hp=0;this.die(e,0);return}
        if(d.gun){for(const s of[0,.12]){const a=Math.atan2(p.y+.9-e.y-1.1,dx)+(s?rnd(-.12,.12):0);this.eb.push({x:e.x+e.f*.7,y:e.y+1.1+s,vx:Math.cos(a)*11,vy:Math.sin(a)*11,r:.2,t:0,d:d.dm*R*.7,c:0xff5040})}AU.play('laser',.3,1.2)}
        else if(d.spit){this.lob(e.x+e.f*.5,e.y+1.2,p.x+p.vx*.35,p.y+.6,clamp(ax/11,.55,1.1),{d:d.dm*R,c:0x90ff40});AU.play('splat3',.35)}
        else{if(ax<e.w+(d.big?2:1.15)&&Math.abs(dy)<(d.big?2.2:1.4))this.hurt(d.dm*R,Math.sign(dx));PA.emit({x:e.x+e.f*(e.w+.5),y:e.y+e.h*.5,z:.5,l:.14,s:d.big?2.6:1.5,f:13,c:0xffe0c0,r:e.f>0?0:Math.PI});if(d.big){shake(.3);AU.play('slam',.6);FX.dust(e.x+e.f*1.4,e.y,6)}}
        e.st='rec';e.T=d.big?.7:.4}return}
    if(e.st=='rec'){e.vx=damp(e.vx,0,8,dt);e.T-=dt;if(e.T<=0)e.st='go';return}
    if(e.st=='charge'){e.T-=dt;e.vx=e.f*10;if(Math.random()<.4)FX.dust(e.x-e.f*.6,e.y,1);if(ax<e.w+.4&&Math.abs(dy)<2)this.hurt(d.dm*R,e.f);if(e.T<=0||e.x<=e.w+.05||e.x>=this.W-e.w-.05){e.st='rec';e.T=.9;shake(.2)}return}
    e.f=dx>=0?1:-1;
    if(d.fly){const ty=p.y+1.6+Math.sin(this.t*2+e.ph)*1.1;if(e.st=='dive'){e.T-=dt;if(e.T<=0)e.st='go'}else{e.vx=damp(e.vx,clamp(dx,-1,1)*(ax>4.5?d.sp:ax<3?-d.sp*.7:0),3,dt);e.y=damp(e.y,ty+1,1.6,dt);if(e.cd<=0&&ax<6){e.cd=rnd(2.2,3.6);e.st='dive';e.T=.75;e.vx=e.f*9;A.play('Headbutt',{once:true,force:true});AU.play('z3',.3,1.5);return}A.play('Flying_Idle')}if(e.st=='dive')e.y=damp(e.y,p.y+.5,3.4,dt);return}
    const reach=e.w+(d.big?1.4:.75);
    if(d.boom&&ax<1.5&&Math.abs(dy)<1.6){e.st='wind';e.T=.6;A.play(d.at,{once:true,force:true});AU.play('z4',.5,1.4);return}
    if(d.spit){if(e.cd<=0&&ax<11){e.cd=rnd(2,3.2);e.st='wind';e.T=.5;A.play(d.at,{once:true,force:true});return}const w=ax>8?1:ax<4?-1:0;e.vx=damp(e.vx,w*e.f*d.sp,6,dt);A.play(w?d.run:'Idle');return}
    if(!d.boom&&ax<reach&&Math.abs(dy)<1.5&&e.cd<=0){e.cd=rnd(.7,1.2);e.st='wind';e.T=d.big?.5:.27;A.play(d.at,{once:true,force:true,speed:d.big?1:1.3});return}
    if(d.big&&ax>5&&ax<13&&Math.abs(dy)<1&&e.cd<=0){e.cd=rnd(4,6);e.st='charge';e.T=1;A.play('Run',{speed:1.7});AU.play('roar',.4,1.4);return}
    if(Math.abs(dy)>1.3&&e.on){if(dy>0){if(e.jt<=0){e.jt=rnd(.9,2);e.vy=d.big?14.5:rnd(13.6,15);e.vx=e.f*d.sp*1.6}}else if(e.jt<=0&&e.y>.5&&ax<5){e.jt=rnd(.8,1.6);e.thr=.35}}
    const go=ax>reach*.75?1:0;e.vx=damp(e.vx,go*e.f*d.sp*(1+this.rp*.05),e.on?7:2,dt);A.play(go?d.run:'Idle',{speed:1.15})},
  bossAI(e,dt){const p=this.p,A=e.A;if(!A.al){A.al=1;const m={Walk:['Walk','Fast_Flying','Idle'],Idle:['Idle','Flying_Idle'],Run:['Run','Fast_Flying','Idle'],Punch:['Punch','Attack','Headbutt','Shoot_Big'],Weapon:['Weapon','Attack','Headbutt','Kick','Punch'],Jump_Idle:['Jump_Idle','Jump','Flying_Idle','Idle']};for(const k in m)if(!A.ac[k]){const f=m[k].find(q=>A.ac[q]);if(f)A.ac[k]=A.ac[f]}}const dx=p.x-e.x,ax=Math.abs(dx),R=1.25+this.rp*.28,D=e.D;if(e.st=='dead')return;const en=e.hp<e.mhp*.5?1:0;if(en&&!e.en){e.en=1;UI.toast(T('ÖFKELENDİ!','ENRAGED!'),1);AU.play('roar',1,.8);FX.ring(e.x,e.y+2,0xff4030,12);shake(.6)}
    if(e.st=='drop'){if(e.on&&e.y<=0){shake(.8);AU.play('slam',1);FX.dust(e.x,0,14);A.play('Jump_Land',{once:true});A.play('Idle');e.st='go'}return}
    if(this.dead){e.vx=0;A.play('Idle');return}
    e.cd-=dt;e.T-=dt;if(ax<e.w+.3&&p.y<e.h&&p.dt<=0)this.hurt(17*R,Math.sign(dx)||1);
    if(e.st=='go'){e.f=dx>=0?1:-1;e.vx=damp(e.vx,ax>2.6?e.f*(2+en*.9):0,5,dt);A.play(ax>2.6?'Walk':'Idle',{speed:1.2});if(e.cd<=0){const m=D.mv[e.mi++%D.mv.length];e.mv=m;e.st='tele';e.T=en?.5:.75;e.vx=0;e.n=0;A.play('Weapon' in A.ac?'Weapon':'Punch',{once:true,force:true,speed:.8});PA.emit({x:e.x,y:e.y+e.h+.5,z:1,l:e.T,s:.6,s1:2.2,f:7,c:0xff3020,hold:1})}return}
    if(e.st=='tele'){e.vx=0;A.mat.emissive.setRGB(.5,.08,.02).multiplyScalar(.5+.5*Math.sin(this.t*30));if(e.T<=0){A.mat.emissive.setHex(0);const m=e.mv;e.st=m;
        if(m=='charge'){e.f=dx>=0?1:-1;e.T=1.5;A.play('Run',{speed:1.6});AU.play('roar',.6,1.2)}
        if(m=='slam'){e.vy=15;e.on=0;e.T=3;e.vx=clamp(dx*1.2,-7,7);A.play('Jump_Idle')}
        if(m=='leap'){e.vy=19;e.on=0;e.T=3;e.vx=clamp(dx*.95,-13,13);A.play('Jump_Idle')}
        if(m=='barrels'){e.T=.1;e.n=3+en*2}
        if(m=='spray'){e.T=.1;e.n=3+en}
        if(m=='summon'){for(let i=0;i<3+en;i++)this.spawn(pick(['walker','runner','runner','flyer']),undefined,0,1);AU.play('z5',.8);AU.play('z4',.8);e.T=.8}}return}
    const end=()=>{e.st='go';e.cd=en?rnd(.7,1.2):rnd(1.2,2)};
    if(e.st=='charge'){e.vx=e.f*(10+en*3);if(Math.random()<.5)FX.dust(e.x-e.f,0,1);shake(.07);if(e.x<=e.w+.1||e.x>=this.W-e.w-.1){shake(.7);AU.play('slam',.9);FX.dust(e.x,1,8);e.vx=0;end();e.cd+=.7;return}if(e.T<=0)end()}
    else if(e.st=='slam'||e.st=='leap'){if(e.on&&e.vy<=0&&e.T<2.8){e.vx=0;shake(.8);AU.play('slam',1);FX.dust(e.x,0,12);for(const s of[-1,1])this.eb.push({x:e.x+s*1.2,y:.45,vx:s*(9+en*2),vy:0,r:.4,t:3.2,d:16*R,c:0xffa040});if(p.on&&p.y<.1&&ax<3.4)this.hurt(20*R,Math.sign(dx));end()}}
    else if(e.st=='barrels'){if(e.T<=0){if(e.n--<=0){end();return}e.T=.42;const K=new Kit();K.cyl(0,0,0,.4,1,0xb8321f);K.cyl(0,0,0,.415,.2,0xe8c040);const m=K.mesh();this.g.add(m);this.lob(e.x+e.f*1,e.y+e.h*.8,p.x+rnd(-1.5,1.5)+p.vx*.5,.2,clamp(ax/9,.8,1.25),{d:16*R,m,bm:1,r:.35});A.play('Punch',{once:true,force:true,speed:1.6});AU.play('dash',.5,.8)}}
    else if(e.st=='spray'){if(e.T<=0){if(e.n--<=0){end();return}e.T=.55;const a=Math.atan2(p.y+.9-e.y-e.h*.6,dx),n=4+en;for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*.24,v=8.5;this.eb.push({x:e.x+e.f,y:e.y+e.h*.6,vx:Math.cos(q)*v,vy:Math.sin(q)*v,r:.26,t:0,d:11*R,c:D.goo})}A.play('Punch',{once:true,force:true,speed:1.5});AU.play('laser',.6,.6)}}
    else if(e.st=='summon'&&e.T<=0)end()},
  things(dt){const p=this.p;
    for(let i=this.lo.length-1;i>=0;i--){const o=this.lo[i];o.T+=dt;const dx=p.x-o.x,dy=p.y+.9-o.y,d=Math.hypot(dx,dy);if(o.T>.45&&(d<2.6||this.clear)&&!this.dead){const v=clamp(o.T*14,8,26);o.x+=dx/d*v*dt;o.y+=dy/d*v*dt}else{o.vy-=24*dt;o.x=clamp(o.x+o.vx*dt,.3,this.W-.3);const oy=o.y;o.y+=o.vy*dt;const f=this.floorAt(o.x,oy)+.3;if(o.y<f&&o.vy<0){o.y=f;o.vy*=-.35;o.vx*=.6}}
      o.m.position.set(o.x,o.y,.3);o.m.rotation.y+=dt*4;if(d<.8&&o.T>.3){dropTree(o.m);this.lo.splice(i,1);if(o.t=='$'){this.cash+=o.v*p.gold;AU.play('coin',.35,1.2)}else if(o.t=='f')this.getFrag(1);else if(o.t=='m'){addMut(this,1);float(p.x,p.y+2.3,'+1 '+T('MUTAJEN','MUTAGEN'),'#90ff60',1.1);AU.play('gem',.6,1.4)}else if(o.t=='p'){this.parts++;float(p.x,p.y+2.3,'+1 '+T('HURDA','SCRAP'),'#a8d0ff');AU.play('wood',.5,1.8)}else{p.heal(o.v+p.mhp*.06);AU.play('heal',.5)}}}
    for(const h of this.hz){h.t+=dt;if(h.k=='saw'){const x=h.x+Math.sin(h.t*1.5)*2.5;h.o.position.set(x,.35,0);h.o.rotation.z-=dt*16;if(Math.random()<.15)FX.spark(x,.1,1);if(Math.abs(p.x-x)<.75&&p.y<.85)this.hurt(15*(1+this.rp*.25),Math.sign(p.x-x));continue}const c=h.t%3.6,on=c>2.5,w=c>1.7&&!on;if(w&&Math.random()<.3)FX.spark(rnd(h.x0,h.x1),.15,1,0x80d0ff);if(on&&h.k=='fire'){for(let k=0;k<2;k++)PA.emit({x:rnd(h.x0,h.x1),y:.1,z:rnd(-.4,.5),vy:rnd(4,8),l:rnd(.25,.42),s:rnd(.7,1.2),s1:.3,f:pick([0,3,5]),r:0,c:0xffb040,c1:0xe02808})}else if(on){for(let k=0;k<2;k++)PA.emit({x:rnd(h.x0,h.x1),y:rnd(.1,1.7),z:rnd(-.4,.5),l:.1,s:rnd(.4,1.2),f:pick([0,7,9]),c:0x70c8ff})}if(on){if(!h.s){h.s=1;AU.play(h.k=='fire'?'rocket':'zap',.3)}if(p.x>h.x0-.2&&p.x<h.x1+.2&&p.y<(h.k=='fire'?2:1.2))this.hurt(12*(1+this.rp*.25));for(const e of this.e)if(!e.d.fly&&e.x>h.x0&&e.x<h.x1&&e.y<1&&!(e.hzT>this.t)&&e.st!='dead'){e.hzT=this.t+.5;this.hitE(e,18*this.mulHp(),{nc:1,c:'#9ad8ff'})}}else h.s=0}
    for(const o of this.lo)if((o.t=='f'||o.t=='m')&&Math.random()<.2)PA.emit({x:o.x+rnd(-.2,.2),y:o.y+rnd(-.2,.3),z:.5,vy:1,l:.4,s:.35,f:7,c:o.t=='m'?0x90ff50:0xb080ff});
    for(const q of this.cs)if(q.on){if(Math.random()<.08)PA.emit({x:q.x+rnd(-.5,.5),y:q.y+rnd(.2,.8),z:.3,vy:1.2,l:.7,s:.3,f:7,c:0xb080ff});if(Math.abs(p.x-q.x)<.95&&Math.abs(p.y-q.y)<1.2&&!this.dead){q.on=0;q.m.visible=false;AU.play('door',.6);AU.play('power',.5,1.2);FX.ring(q.x,q.y+.5,0xb080ff,5);FX.chunks(q.x,q.y+.4,7,0x9a5cff,0,q.y);const n=this.type=='e'?3:Math.random()<.45?2:1;for(let i=0;i<n;i++)this.loot('f',q.x,q.y+.8,1);this.loot('$',q.x,q.y+.8,4*this.rg.be*this.rg.mul)}}
    if(this.med&&this.med.on&&Math.abs(p.x-this.med.x)<.9){this.med.on=0;dropTree(this.med.m);p.heal(p.mhp*.4);AU.play('heal',.8)}
    if(this.ch&&this.ch.on&&Math.abs(p.x-this.ch.x)<1.2&&p.on){this.ch.on=0;AU.play('door',.6);AU.play('power',.6);FX.ring(this.ch.x,.8,0xffe080,6);for(let i=0;i<8;i++)this.loot('$',this.ch.x,1,6*this.rg.be*this.rg.mul);for(let i=0;i<2+(this.ri>1);i++)this.loot('p',this.ch.x,1,1);for(let i=0;i<2;i++)this.loot('f',this.ch.x,1.2,1);if(petOk())for(let i=0;i<1+(this.ri>30);i++)this.loot('m',this.ch.x,1.2,1);const c=this.ch;setTimeout(()=>{if(Game.m==this&&!this.dead){c.m.visible=false;UI.pick(this,1)}},650)}
    if(this.type=='s'&&Math.abs(p.x-this.W*.58)<1.6&&p.on&&!this.seen){this.seen=1;UI.shop(this)}
    if(this.type=='s'&&Math.abs(p.x-this.W*.58)>3.2)this.seen=0;if(this.sh)this.sh.update(dt)},
  getFrag(n){const p=this.p,w=this.fw;if(S.wpns[w]){this.parts+=2*n;float(p.x,p.y+2.3,'+'+2*n+' '+T('HURDA','SCRAP'),'#a8d0ff');AU.play('wood',.5,1.8);return}
    const nd=WPN[w].frag,o=S.frag[w]||0;S.frag[w]=o+n;this.fr+=n;ev('frag',n);float(p.x,p.y+2.4,'+'+n+' '+T('SİLAH PARÇASI','WEAPON PART'),'#d0a8ff',1.1);AU.play('gem',.6);AU.play('thunk',.5,1.3);if(o<nd&&o+n>=nd)UI.toast(T(WPN[w].n[0]+' HAZIR!',WPN[w].n[1]+' READY!'));save()},
  rollPw(n,luck){const p=this.p,out=[];for(let g=0;out.length<n&&g<200;g++){const q=Math.random()+(luck?.28:0)+S.hero.luck*.012,r=q>.93?2:q>.62?1:0;const c=PW.filter(a=>a.r==r&&(!a.ok||a.ok())&&(this.pw[a.k]||0)<a.x&&!out.includes(a));if(c.length)out.push(pick(c))}return out},
  give(a){this.pw[a.k]=(this.pw[a.k]||0)+1;a.f(this.p);AU.play('power',.8);FX.ring(this.p.x,this.p.y+1,RAR[a.r][2],6);UI.room(this)},
  open(q){this.clear=1;this.dl.material.color.set(0x50ff70);this.do=1;if(!q)AU.play('door',.8)},
  update(dt){
    this.t+=dt;const p=this.p;this.player(dt);this.pet(dt);this.shots(dt);this.holes(dt);this.enemies(dt);this.things(dt);
    if(this.bossT>0){this.bossT-=dt;if(this.bossT<=0)this.spawnBoss()}
    if((this.type=='c'||this.type=='e')&&!this.clear&&!this.dead){const al=this.e.filter(e=>e.st!='dead').length;if(al<=(this.wave?1:0)&&this.wave<this.waves.length){this.ct+=dt;if(this.ct>.5){this.ct=0;for(const k of this.waves[this.wave])this.spawn(k);this.wave++;if(this.wave>1)UI.toast(T('Yeni dalga!','New wave!'),1)}}else if(!al&&this.wave>=this.waves.length)this.done()}
    if(this.type=='b'&&this.boss&&this.boss.st=='dead'&&!this.clear&&!this.e.includes(this.boss)){this.boss=null;this.open();UI.toast(T('BİNA TEMİZLENDİ!','BUILDING CLEARED!'));AU.play('win',.8);this.won=1}
    if(this.do&&this.door.position.y<3.4)this.door.position.y=Math.min(3.4,this.door.position.y+dt*6);
    if(this.clear&&p.x>this.W-1&&p.y<1&&!this.gone&&!this.dead){this.gone=1;UI.fade(()=>{this.gone=0;if(this.chz)Game.chase(this);else if(this.won)Game.roomEnd(this,1);else{this.i++;p.heal(p.mhp*.04);this.build()}})}
    if(this.dead){this.dT-=dt;if(this.dT<=0&&!this.res){this.res=1;Game.roomEnd(this,0)}}
    if(this.boss&&this.boss.st!='dead')UI.bossHp(this.boss.hp/this.boss.mhp);
    const P=E.portrait,w=P?9.4:16,d=camDist(w,P?12.5:9.4);const hh=d*Math.tan(cam.fov*Math.PI/360),hw=hh*cam.aspect;let tx=p.x+p.f*1.1;tx=hw*2>this.W+2?this.W/2:clamp(tx,hw-1,this.W+1-hw);this.cxx=damp(this.cxx,tx,5,dt);const cy=P?4.1-hh*.2:clamp(p.y*.35+3.5,3.5,4.6);this.cyy=damp(this.cyy===undefined?cy:this.cyy,cy,4,dt);placeCam(this.cxx,this.cyy,d,.1);
    setSun(this.cxx,3,[-6,13,12]);UI.roomHud(this)},
  done(){this.ct+=0;if(this.dn)return;this.dn=1;ev('room');E.stop=0;slowmo(.35,.45);UI.toast(T('TEMİZ!','CLEAR!'));AU.play('win',.45,1.2);setTimeout(()=>{if(Game.m!=this||this.dead)return;this.open();UI.pick(this,this.type=='e')},900)},
  wipe(){this.dn=0;this.do=0;this.boss=null;this.ch=null;if(this.sh){freeActor(this.sh);this.sh=null}for(const e of this.e||[])freeActor(e.A);for(const b of this.eb||[])b.m&&dropTree(b.m);for(const b of this.b||[])b.m&&dropTree(b.m);this.vx=[];dropTree(this.g);this.g=null;this.e=[];PN.clear();PA.clear();FL.length=0;UI.boss&&UI.boss(null)},
  free(){this.wipe();if(this.pt){freeActor(this.pt.A);this.pt=null}this.won=0;this.gone=0;for(const s of this.sawM)dropTree(s);this.sawM=[];for(const d of this.drM)dropTree(d.m);this.drM=[];freeActor(this.p.A);scene.remove(this.p.g);this.bd.free();this.cyy=undefined;scene.background=null}
};
