'use strict';
/* ================= 2. perde: yeni modeller, araç özellikleri, tuzaklar, silahlar ================= */
function moreModels(){
  // eksik hareketleri en yakınıyla eşle
  const M={Idle:['Flying_Idle','Fast_Flying','Walk'],Flying_Idle:['Fast_Flying'],Run:['Walk','Fast_Flying'],Walk:['Run','Fast_Flying'],Punch:['Attack','Bite_Front','Headbutt','Shoot'],Attack:['Bite_Front','Punch'],Headbutt:['Attack','Bite_Front','Punch'],Shoot:['Attack']};
  for(const n of['dragon','trex','triceratops','raptor','imp','robot_large','robot_gunner','slime_spiky','slime_horned','crab','armored_bee']){const c=RIG[n]&&RIG[n].clips;if(!c)continue;for(const k in M)if(!c[k]){const f=M[k].find(q=>c[q]);if(f)c[k]=c[f]}}
  // Ejder: beyaz kasa kızıla boyanır
  for(const g of[CARS.truck_flat.body,GEO.truck_flat]){const c=g.attributes.color;for(let i=0;i<c.count;i++){const r=c.getX(i),q=c.getY(i),b=c.getZ(i);if(Math.min(r,q,b)>.55&&Math.max(r,q,b)-Math.min(r,q,b)<.18)c.setXYZ(i,r*.85,q*.16,b*.07)}}
  // tanklar: iskeletli modelden sabit gövde, gizli tekerlekler
  for(const n of['tank','tank_heavy']){const R=RIG[n];if(!R)continue;const P=[],C=[],I=[],s=R.s;s.updateMatrixWorld(true);const v=new V3();
    s.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,a=g.attributes,b=P.length/3;if(o.isSkinnedMesh)o.skeleton.update();for(let i=0;i<a.position.count;i++){o.getVertexPosition(i,v);v.applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z);C.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i))}for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i))});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeBoundingBox();let B=g.boundingBox;
    const k=(n=='tank'?3.5:3.9)/(B.max.z-B.min.z);g.translate(-(B.max.x+B.min.x)/2,-B.min.y,-(B.max.z+B.min.z)/2);g.scale(k,k,k);g.computeVertexNormals();g.computeBoundingBox();B=g.boundingBox;{const ys=[];for(let i=0;i<g.attributes.position.count;i++)ys.push(g.attributes.position.getY(i));ys.sort((x,y)=>x-y);B=B.clone();B.max.y=Math.min(B.max.y,ys[ys.length*.985|0]+.04)}
    const r=.36,wg=new THREE.CylinderGeometry(r,r,.2,10);wg.rotateZ(Math.PI/2);{const q=wg.attributes.position.count,c=new Float32Array(q*3).fill(.07);wg.setAttribute('color',new THREE.BufferAttribute(c,3));wg.deleteAttribute('uv')}
    const W=B.max.x*.6,Z=B.max.z*.62;CARS[n]={body:g,box:B,wheels:[[W,Z],[-W,Z],[W,-Z],[-W,-Z]].map(([x,z])=>({p:new V3(x,r,z),geo:wg,r}))};GEO[n]=g}
}
{const cp=customProps;customProps=function(){moreModels();cp()}}
/* ---------- yol tuzakları ---------- */
const TRAP={
  tesla(o){const K=new Kit();for(const z of[-2,2]){K.cyl(0,.15,z,.42,.3,0x35383f);K.cyl(0,1.1,z,.14,1.9,0x6a6f78);for(let i=0;i<4;i++)K.cyl(0,.6+i*.38,z,.26,.1,0xd08a30);K.cyl(0,2.2,z,.24,.3,0x9adfff)}K.box(0,.04,0,.5,.08,3.6,0x2a2c32);o.m=K.mesh();o.ph=rnd(3);o.w=.5},
  geyser(o){const K=new Kit();K.cyl(0,.05,0,1.1,.12,0x3a2f2c);for(let i=0;i<8;i++){const a=i*TAU/8;K.box(Math.cos(a)*1.05,.18,Math.sin(a)*1.05,.5,.34,.5,0x6a5a50,0,a)}K.cyl(0,.13,0,.6,.06,0x9fe8f0);o.m=K.mesh();o.ph=rnd(3);o.w=1}
};
OBS.tesla=OBS.geyser=1;
Drive.trap=function(o,dt){const c=this.car,T0=(this.t+o.ph)%2.8,near=Math.abs(c.x-o.x),low=c.y-c.hc<o.y+2.1&&c.hp>0&&!this.done;
  if(o.t=='tesla'){const on=T0<1.5;if(on){for(let i=0;i<3;i++)PA.emit({x:o.x+rnd(-.25,.25),y:o.y+rnd(.6,2.3),z:rnd(-1.9,1.9),l:.1,s:rnd(.4,.9),s1:.1,f:pick([0,7]),c:0x80d8ff})}else if(T0>2.3&&Math.random()<.4)FX.spark(o.x,o.y+2.2,1,0x9adfff);
    if(on&&low&&near<c.L*.8&&!o.hitc){o.hitc=1;this.hurt(8*(1+this.rp*.4),'elektrik');c.nit*=.5;c.vx*=.82;AU.play('zap',.8);FX.spark(c.x,c.y+.6,14,0x80d8ff);shake(.25)}}
  else{const on=T0<.9;if(on){for(let i=0;i<2;i++)PN.emit({x:o.x+rnd(-.5,.5),y:o.y+.3,z:rnd(-.4,.6),vy:rnd(9,15),vx:rnd(-.6,.6),g:12,l:.8,s:.5,s1:1.7,f:pick([1,2]),c:0xe8fbff,a:.6})}else if(T0>2.2&&Math.random()<.5)FX.dust(o.x,o.y,1,0xe8fbff);
    if(on&&low&&near<1.5&&!o.hitc){o.hitc=1;c.vy=Math.max(c.vy,0)+13;c.w+=rnd(-.5,.9);this.hurt(2*(1+this.rp*.4),'gayzer');AU.play('rocket',.7,.7);FX.ring(o.x,o.y+.6,0xc0f4ff,8);shake(.2)}}};
/* ---------- araç özellikleri ---------- */
{const GW={civi:1,patlama:1,kaya:1,duvar:1,enkaz:1,ates:1,kasa:1,elektrik:1,meteor:1},hu=Drive.hurt,ki=Drive.kill,ac=Drive.addCash,up=Drive.update,ra=Drive.rage,tr=Drive.toRobo;
Drive.hurt=function(d,w){return hu.call(this,this.car.st.t=='guard'&&GW[w]?d*.5:d,w)};
Drive.kill=function(z,vx,how){const was=z.st==2;ki.call(this,z,vx,how);const c=this.car;if(!was&&c.st.t=='reap'&&!this.done&&c.hp>0){c.fuel=Math.min(c.mf,c.fuel+c.mf*(z.d.big?.014:.0045));if(Math.random()<.3)PA.emit({x:c.x,y:c.y+.6,z:.8,vy:2,l:.4,s:.4,f:7,c:0xff9a40})}};
Drive.addCash=function(k,n,x,y,z){return ac.call(this,k,k=='air'&&this.car.st.t=='air'?n*3:n,x,y,z)};
Drive.rage=function(n){return ra.call(this,this.car.st.t=='titan'?n*2:n)};
Drive.toRobo=function(){const b=this.car.robo>0;tr.call(this);const c=this.car;if(!b&&c.robo>0&&c.st.t=='titan')c.robo=c.rbM=12};
Drive.update=function(dt){up.call(this,dt);const c=this.car,t=c.st.t;if(this.done||c.hp<=0||c.robo>0||dt<=0)return;
  if(t=='regen'&&!c.bo)c.nit=Math.min(c.mn,c.nit+c.mn*.05*dt);
  const P=Math.pow(1.5,this.rp),ca=Math.cos(c.a),sa=Math.sin(c.a),at=(lx,ly)=>[c.x+lx*ca-ly*sa,c.y+lx*sa+ly*ca];
  if(t=='flame'){c.fl=(c.fl||0)-dt;let on=0;for(const z of this.z){const d=z.x-c.x;if(z.st<2&&d>c.L-.3&&d<c.L+6.5&&Math.abs(z.y-c.y)<3){on=1;if(c.fl<=0){z.hp-=(16+7*c.st.l('gun'))*P;z.A.flash();if(z.hp<=0)this.kill(z,c.vx*.6+4)}}}
    if(c.fl<=0)c.fl=.16;if(on){const[x,y]=at(c.L+.1,-.15);for(let i=0;i<2;i++)PA.emit({x,y,z:rnd(-.3,.5),vx:c.vx+ca*rnd(11,17),vy:c.vy+sa*14+rnd(-1.5,2),l:rnd(.25,.42),s:.6,s1:2.3,f:pick([0,3,1]),c:0xffb040,c1:0xe02808,a:.85});c.fs=(c.fs||0)-dt;if(c.fs<=0){c.fs=.3;AU.play('rocket',.18,.7)}}}
  if(t=='cannon'){c.cn=(c.cn||1)-dt;if(c.cn<=0){let g=null,bd=27;for(const z of this.z){const d=z.x-c.x;if(z.st<2&&d>5&&d<bd&&(z.d.big||bd==27)){g=z;bd=z.d.big?d:26.9}}for(const o of this.it){const d=o.x-c.x;if(o.on&&OBS[o.t]&&!o.fly&&d>6&&d<16&&!g){g=o;bd=d}}
      if(g){c.cn=2.3;const[x,y]=at(c.L*.9,c.H-c.hc-.25);FX.muzzle(x,y,c.a,2);AU.play('boom2',.6,1.3);shake(.2);c.vx-=.6;this.sh.push({x0:x,y0:y,x,y,g,t:0})}}
    for(let i=this.sh.length-1;i>=0;i--){const s=this.sh[i];s.t+=dt*2.6;const gx=s.g.x,gy=s.g.y+.8,k=Math.min(1,s.t);s.x=lerp(s.x0,gx,k);s.y=lerp(s.y0,gy,k)+Math.sin(k*Math.PI)*1.2;PA.emit({x:s.x,y:s.y,z:.3,l:.16,s:1,f:0,c:0xffb050});PN.emit({x:s.x,y:s.y,z:.2,l:.5,s:.3,s1:1,f:1,c:0x888078,a:.4});
      if(k>=1){this.sh.splice(i,1);FX.boom(gx,gy,1.2);for(const z of this.z)if(z.st<2&&Math.abs(z.x-gx)<4.2){z.hp-=(110+30*c.st.l('gun'))*P;z.A.flash();if(z.hp<=0)this.kill(z,(z.x-gx)*4+6)}for(const o of this.it)if(o.on&&OBS[o.t]&&!o.fly&&Math.abs(o.x-gx)<3)this.brk(o,9)}}}};
const st=Drive.start;Drive.start=function(r){this.sh=[];st.call(this,r)}}
/* ---------- yeni silahlar ---------- */
const SHARD={n:['',''],s:'laser',dmg:1,rate:1,sp:0,v:22,rng:5,shard:1};
{const wi=Room.wipe,th=Room.things;
Room.wipe=function(...a){this.ac=[];this.sk=[];this.ml=[];return wi.apply(this,a)};
Object.assign(Room,{
  beam(p,x,y,a,k){const w=p.w,L=15,ca=Math.cos(a),sa=Math.sin(a),n=1+p.multi;let len=L;if(sa<-.05)len=Math.min(len,(y-.05)/-sa);if(ca>0)len=Math.min(len,(this.W-x)/ca);else if(ca<0)len=Math.min(len,x/-ca);
    for(let j=0;j<n;j++){const o=(j-(n-1)/2)*.5,ox=-sa*o,oy=ca*o;for(const e of[...this.e]){if(e.st=='dead'||e.st=='in')continue;const dx=e.x-x-ox,dy=e.y+e.h*.5-y-oy,t=dx*ca+dy*sa,d=Math.abs(dy*ca-dx*sa);if(t>-.3&&t<len+.5&&d<e.w*.75+.35){this.hitE(e,w.dmg*p.dmg*k,{vx:ca*6});if(Math.random()<.4)FX.spark(e.x,e.y+e.h*.5,1,0xffe060)}}
      for(let s=.3;s<len;s+=.55)PA.emit({x:x+ox+ca*s,y:y+oy+sa*s,z:.25,l:.1,s:.75+Math.sin(this.t*40+s)*.15,f:0,c:0xffd040});for(let s=.5;s<len;s+=1.1)PA.emit({x:x+ox+ca*s,y:y+oy+sa*s,z:.3,l:.08,s:.4,f:0,c:0xffffff})}
    for(const b of this.br)if(b.on){const dx=b.x-x,dy=b.y+.5-y,t=dx*ca+dy*sa;if(t>0&&t<len&&Math.abs(dy*ca-dx*sa)<.6)b.hp-=w.dmg*p.dmg}
    PA.emit({x:x+ca*len,y:y+sa*len,z:.4,l:.12,s:1.2,f:7,c:0xffe880})},
  callMet(p,x,y,k){const g=this.target(x,y,24);const n=1+p.multi;for(let i=0;i<n;i++)this.ml.push({x:clamp((g?g.x+(g.vx||0)*.35:x+4*(p.f||1))+(i?rnd(-2.6,2.6):0),.6,this.W-.6),y:g?Math.max(0,this.floorAt(g.x,g.y+.3)):0,t:-i*.12,d:p.w.dmg*p.dmg*k})},
  rang(b,dt){const p=this.p;if(b.back===undefined&&b.t>b.L*.62)b.back=1;if(b.back){if(!b.re){b.re=1;b.h.length=0}const dx=p.x-b.x,dy=p.y+1-b.y,d=Math.hypot(dx,dy)||1,v=26;b.vx=damp(b.vx,dx/d*v,7,dt);b.vy=damp(b.vy,dy/d*v,7,dt);b.L=99;if(d<.9||b.t>3){if(b.m)dropTree(b.m);return false}}return true},
  extra(b,e){const w=b.w;if(b.xd)return;if(w.acid){b.xd=1;const y=this.floorAt(b.x,b.y+.3);this.ac.push({x:b.x,y,t:0,k:0,d:b.d});if(this.ac.length>6)this.ac.shift();AU.play('splat3',.3,1.2);FX.goo(b.x,y+.2,6,0xa0ff40)}
    if(w.stick){b.xd=1;b.p=0;this.sk.push({e,x:b.x,y:clamp(b.y,.2,this.H-.2),ox:e?b.x-e.x:0,oy:e?b.y-e.y:0,t:0,d:b.d});AU.play('thunk',.3,1.5)}
    if(w.star_){b.xd=1;for(let i=0;i<8;i++){const a=i*TAU/8+.2;this.b.push({x:b.x,y:clamp(b.y,.2,this.H-.2),vx:Math.cos(a)*SHARD.v,vy:Math.sin(a)*SHARD.v,d:b.d*.38,t:0,L:SHARD.rng/SHARD.v,p:0,h:e?[e]:[],w:SHARD})}FX.ring(b.x,b.y,0xffe060,5);AU.play('gem',.25,1.5)}},
  look(b,dt){const w=b.w;if(w.boomer){if(!b.m){const K=new Kit();K.box(.28,.1,0,.8,.2,.1,0xe8c040,.5);K.box(-.28,.1,0,.8,.2,.1,0xe8c040,-.5);K.box(.56,-.05,.02,.22,.2,.1,0xc8452e,.5);K.box(-.56,-.05,.02,.22,.2,.1,0xc8452e,-.5);b.m=K.mesh();scene.add(b.m)}b.m.position.set(b.x,b.y,.25);b.m.rotation.z-=dt*22;PA.emit({x:b.x,y:b.y,z:.1,l:.14,s:.8,f:0,c:0xffd060,a:.35})}
    else if(w.acid){PA.emit({x:b.x,y:b.y,z:.2,l:.1,s:1,f:0,c:0xa0ff40});if(Math.random()<.4)PN.emit({x:b.x,y:b.y,z:.2,g:14,l:.4,s:.16,f:0,c:0x90f030,hold:1})}
    else if(w.stick){PN.emit({x:b.x,y:b.y,z:.2,l:.05,s:.45,f:0,c:0x35383f,hold:1});PA.emit({x:b.x,y:b.y,z:.3,l:.06,s:.5,f:0,c:0xff4030})}
    else PA.emit({x:b.x,y:b.y,z:.2,l:.1,s:w.shard?.6:1.2,f:7,c:w.shard?0xffc040:0xffe880,r:this.t*9})},
  things(dt){th.call(this,dt);
    for(let i=this.ac.length-1;i>=0;i--){const q=this.ac[i];q.t+=dt;q.k-=dt;if(Math.random()<.7)PA.emit({x:q.x+rnd(-1.7,1.7),y:q.y+.1,z:rnd(-.5,.7),vy:rnd(.6,2),l:.45,s:rnd(.3,.6),s1:.1,f:0,c:0x90ff30,a:.8});if(Math.random()<.25)PN.emit({x:q.x+rnd(-1.3,1.3),y:q.y+.1,z:.1,l:.5,s:.9,s1:1.3,f:0,c:0x509018,a:.5});if(q.k<=0){q.k=.35;for(const e of[...this.e])if(e.st!='dead'&&e.st!='in'&&Math.abs(e.x-q.x)<1.9+e.w*.5&&e.y<q.y+2.2&&e.y>q.y-.6)this.hitE(e,q.d*.3,{nc:1,c:'#b0ff60'})}if(q.t>3.2)this.ac.splice(i,1)}
    for(let i=this.sk.length-1;i>=0;i--){const q=this.sk[i];q.t+=dt;if(q.e&&q.e.st!='dead'){q.x=q.e.x+q.ox;q.y=q.e.y+q.oy}PN.emit({x:q.x,y:q.y,z:.6,l:.04,s:.4,f:0,c:0x25282e,hold:1});if(Math.sin(q.t*q.t*60)>0)PA.emit({x:q.x,y:q.y,z:.7,l:.05,s:.8,f:7,c:0xff3020});if(q.t>.6){this.sk.splice(i,1);this.blast(q.x,q.y,3,0,q.d*(1+this.p.boom*.2))}}
    for(let i=this.ml.length-1;i>=0;i--){const q=this.ml[i];q.t+=dt;if(q.t<0)continue;const k=q.t/.42,y=lerp(this.H+1,q.y+.4,k*k),x=q.x-(1-k)*2.5;PA.emit({x:q.x,y:q.y+.1,z:.5,l:.06,s:1.4+k,f:14,c:0xff6030,a:.5});for(let j=0;j<2;j++)PA.emit({x:x+rnd(-.2,.2),y:y+rnd(0,.5),z:.3,vy:3,l:.25,s:1.3,s1:.3,f:pick([0,3]),c:0xffb040,c1:0xe02808});PN.emit({x,y,z:.4,l:.05,s:1,f:0,c:0x4a2a20,hold:1});if(k>=1){this.ml.splice(i,1);this.blast(q.x,q.y+.5,2.7+this.p.boom*.25,0,q.d);FX.chunks(q.x,q.y+.4,6,0x6a4a3c,0,q.y)}}}
})}
/* ---------- yıldız takası ---------- */
const SWAP=[{s:8,i:'nut',k:'p'},{s:12,i:'coins',k:'c'},{s:16,i:'puzzle-piece',k:'f'},{s:25,i:'egg',k:'e'}];
const swN=k=>k=='p'?Math.round(40+S.open*9):k=='c'?Math.round(1400*REG[S.open].mul):k=='f'?6:1,swF=()=>{let w=FW(S.open);if(S.wpns[w]){const r=WPN.findIndex((q,i)=>q.frag&&!S.wpns[i]&&i<=w);w=r}return w};
UI.swap=function(){const w=swF(),L=SWAP.filter(a=>(a.k!='f'||w>=0)&&(a.k!='e'||petOk()));this.modal(`<div class="panel"><div class="wt"><h2>${T('Yıldız takası','Star exchange')}</h2><button id="mx" aria-label="${T('Kapat','Close')}">×</button></div><div class="wb"><p class="lf">${T('Yıldızın: ','Your stars: ')}${S.star}</p>${L.map((a,i)=>{const n=swN(a.k);return`<div class="q">${icon(a.i)}<div><b>${a.k=='p'?n+T(' hurda',' scrap'):a.k=='c'?'$'+N(n):a.k=='f'?n+T(' parça: ',' parts: ')+T(...WPN[w].n):T('1 zombi yumurtası','1 zombie egg')}</b></div>${star(a.s)}<button class="bt" data-s="${i}" ${S.star<a.s?'disabled':''}>${T('Al','Get')}</button></div>`}).join('')}</div></div>`,'qm');
  $('#mx').onclick=()=>{AU.play('click');this.close();this.page('market')};document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const a=L[+b.dataset.s],n=swN(a.k);if(S.star<a.s)return;S.star-=a.s;if(a.k=='p')S.parts+=n;else if(a.k=='c')S.cash+=n;else if(a.k=='f')S.frag[w]=(S.frag[w]||0)+n;else S.eggs+=n;AU.play('cash',.8);save();this.top();this.swap()})};
