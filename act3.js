'use strict';
/* ================= 3. perde: patron kaçışı, bazuka, evcil gelişimi, yeni güçler ================= */
/* ---------- yeniden boyanan modeller (yeni dosya indirmeden) ---------- */
{const cp=customProps,paint=(g,to,keep=.25)=>{const q=g.clone(),c=q.attributes.color=g.attributes.color.clone(),t=col(to);for(let i=0;i<c.count;i++){const r=c.getX(i),a=c.getY(i),b=c.getZ(i),L=(r+a+b)/3;if(L<.045)continue;const k=Math.min(1.5,.35+L*1.9);c.setXYZ(i,lerp(t.r*k,r,keep),lerp(t.g*k,a,keep),lerp(t.b*k,b,keep))}q.boundingBox=g.boundingBox?g.boundingBox.clone():null;if(!q.boundingBox)q.computeBoundingBox();return q};
customProps=function(){cp();
  for(const k of'cmiago')GEO['x_'+k]=paint(GEO['blaster_'+k],0xffb020,.3);
  for(const[n,b,c]of[['x_suv','suv_luxury',0xc8401c],['x_race','race_car_future',0x8a3cf0],['x_tank','tank_heavy',0x18a8b8]]){const C=CARS[b];CARS[n]={...C,body:paint(C.body,c,.25)};GEO[n]=paint(GEO[b],c,.25)}}}
const mutVial=(s=1)=>{const K=new Kit();K.cyl(0,0,0,.17,.42,0x58e838);K.cyl(0,-.16,0,.175,.1,0x2c8c20);K.cyl(0,.27,0,.1,.16,0xe8fff0);K.cyl(0,.38,0,.13,.08,0x3a3d44);K.box(0,0,.16,.14,.2,.04,0xf4ffe8);const m=K.mesh();m.scale.setScalar(s);return m};
/* ---------- patron kaçışı: bina tarafı ---------- */
const isCh=i=>(i+1)%5==0;
{const sp=Room.spawnBoss,hi=Room.hitE,ai=Room.bossAI;
Room.spawnBoss=function(){sp.call(this);this.boss.esc=isCh(this.ri);if(this.boss.esc)setTimeout(()=>{if(Game.m==this&&!this.dead)UI.toast(T('Canı azalınca kaçacak!','It will flee when hurt!'),1)},2200)};
Room.hitE=function(e,d,o={}){if(e.st=='flee')return;const p=this.p;const W=!o.nc||o.wp;if(W&&p.pierce&&NP(p.w))d*=1+.15*p.pierce;if(p.first&&W&&e.hp>=e.mhp*.999)d*=1+p.first;if(p.frenzy&&this.fz)d*=1+.03*p.frenzy*Math.min(20,this.fz);
  const r=hi.call(this,e,e.esc?Math.max(0,Math.min(d,(e.hp-e.mhp*.3)*1.01)):d,o);if(e.esc&&e.st!='dead'&&e.hp<=e.mhp*.302)this.flee(e);return r};
Room.flee=function(e){if(e.st=='drop')return;e.st='flee';e.T=.9;e.esc=0;e.vx=0;e.burn=0;e.slow=0;if(e.bm){dropTree(e.bm);e.bm=null}for(const q of this.rn_||[])dropTree(q.m);this.rn_=[];for(const b of this.eb)b.m&&dropTree(b.m);this.eb=[];for(const q of this.e)if(q!=e&&q.st!='dead'){q.hp=0;this.die(q,0)}
  this.p.inv=99;e.A.mat.emissive.setHex(0);AU.play('roar',1,.8);shake(.6);slowmo(.4,.5);UI.toast(T('PATRON KAÇIYOR!','THE BOSS IS FLEEING!'));e.A.play('Run',{speed:1.5})};
Room.bossAI=function(e,dt){if(e.st!='flee')return ai.call(this,e,dt);e.T-=dt;e.f=1;if(e.T>0){e.vx=0;return}e.vx=15;if(Math.random()<.5)FX.dust(e.x-1,0,1);
  if(e.x>=this.W-e.w-.15){const x=this.W;FX.boom(x-.5,1.8,1.7);FX.chunks(x-.5,2,26,0x8a8078,-4,0);FX.dust(x-1,.5,16);shake(1.2);AU.play('boomlow',1);AU.play('crash',1);this.door.visible=false;this.chz=1;UI.boss(null);this.boss=null;e.st='dead';e.T=0;this.open();UI.toast(T('ARABAYA KOŞ!','RUN TO THE CAR!'));this.hole_=1}}}
/* ---------- patron kovalamaca: yol tarafı ---------- */
Object.assign(Drive,{
  chInit(){const ch=this.ch,D=BOSS[this.rg.boss],x=13,A=getActor('chb'+this.ri,D.r,D.h*.8,D.tint,1.1);A.shadow(true);const M={Run:['Run','Fast_Flying','Walk','Idle'],Punch:['Punch','Attack','Headbutt','Shoot','Weapon']};for(const k in M)if(!A.ac[k]){const f=M[k].find(q=>A.ac[q]);if(f)A.ac[k]=A.ac[f]}
    const d={...ET.brute,h:D.h*.8,w:1.3,goo:D.goo,big:1,run:'Run',at:'Punch',$:40},mh=2100*Math.pow(1.5,this.rp);const z=this.cb={x,y:this.T.h(x),z:0,t:'brute',d,A,hp:mh,mh,st:0,at:0,ph:0,ch:1,v:9};this.z.push(z);
    Object.assign(ch,{t:0,last:mh,bud:0,ph:'run',pt:5,th:1.6,push:0,rc:0,lim:70});this.thr=[];this.car.rg0=-140;this.car.hp=this.car.mhp;AU.play('roar',1);A.play('Run',{speed:1.5});
    UI.chase(D);setTimeout(()=>{if(Game.m==Drive&&this.ch==ch){UI.toast(T('YAKALA ONU!','CATCH IT!'));if(!S.tut.chz){S.tut.chz=1;setTimeout(()=>{if(Game.m==Drive&&this.ch==ch)UI.toast(T('Yorulunca arkadan çarp!','Ram it when it tires!'),1)},2600)}}},500)},
  chCap(z){const ch=this.ch,l=ch.last-z.hp;if(l>0){const a=Math.min(l,ch.bud);ch.bud-=a;z.hp=ch.last-a}ch.last=z.hp},
  chHit(z,f,t){if(z.st==2||this.done)return;this.chCap(z);z.hp-=z.mh*f;this.ch.last=z.hp;z.A.flash();float(z.x,z.y+z.d.h+.4,'-%'+Math.round(f*100),'#ffb03c',1.5);if(t)UI.toast(t,1);FX.goo(z.x,z.y+z.d.h*.5,12,z.d.goo,6);if(z.hp<=0)this.chWin(z)},
  chWin(z){const ch=this.ch;if(z.st==2||this.done)return;this.chCap(z);if(z.hp>0)return;z.st=2;z.vx=this.car.vx*.7;z.vy=9;this.k++;S.kills++;ev('kill');ev('boss');z.A.play('Death',{once:true,speed:1});slowmo(.25,1);shake(1.2);for(let i=0;i<6;i++)setTimeout(()=>{if(Game.m==Drive&&this.ch==ch)FX.boom(z.x+rnd(-1.5,1.5),z.y+rnd(.5,3),1.1)},i*230);this.addCash('kill',160,z.x,z.y+3,1.6);FX.chunks(z.x,z.y+1.5,26,z.d.goo,6,z.y);AU.play('win',1);this.finish('boss');UI.toast(T('YAKALADIN!','GOT IT!'));UI.chase(null)},
  chAI(z,dt){const c=this.car,A=z.A,T0=this.T,ch=this.ch;
    if(z.st==2){z.vy-=22*dt;z.x+=z.vx*dt;z.y+=z.vy*dt;const h=T0.h(z.x);if(z.y<h){z.y=h;z.vy=0;z.vx*=.9}A.root.position.set(z.x,z.y,0);A.update(dt);return}
    ch.t+=dt;const robo=c.robo>0,rate=(robo?.026:.011)*z.mh;ch.bud=Math.min(rate*1.2,ch.bud+rate*dt);this.chCap(z);if(z.hp<=0){this.chWin(z);return}
    const gap=z.x-c.x,en=z.hp<z.mh*.4,live=!this.done&&c.hp>0;ch.pt-=dt;ch.rc-=dt;ch.push=Math.max(0,ch.push-dt*9);z.frz=Math.max(0,(z.frz||0)-dt);
    if(ch.ph=='run'&&ch.pt<=0){ch.ph='tired';ch.pt=3.6;AU.play('z4',.7,.6);float(z.x,z.y+z.d.h+.6,T('YORULDU!','TIRED!'),'#8dff7a',1.5)}else if(ch.ph=='tired'&&ch.pt<=0){ch.ph='run';ch.pt=en?4:5}
    const G=ch.ph=='tired'?-3:E.portrait?7.5:11;let v=c.vx+(G-gap)*(gap<G?2.2:1.1);if(ch.ph=='tired')v=Math.min(v,Math.max(4.5,c.vx*.62));v=clamp(v,ch.t<2?11:5.5,62);if(z.frz>0)v*=.8;z.v=damp(z.v,live?v:20,4,dt);z.x+=(z.v+ch.push)*dt;if(live&&z.x<c.x+c.L*.4&&!robo)z.x=c.x+c.L*.4;
    z.y=damp(z.y,T0.h(z.x),14,dt);A.root.position.set(z.x,z.y,0);A.root.rotation.y=damp(A.root.rotation.y,ch.look>0?-1.1:1.25,10,dt);ch.look=(ch.look||0)-dt;A.root.rotation.z=0;if(!(z.pa>0))A.play('Run',{speed:clamp(z.v/11,.7,2)});z.pa=(z.pa||0)-dt;A.update(dt);blob(z.x,T0.h(z.x),0,4);if(Math.random()<.4)FX.dust(z.x-.6,z.y,1,this.rg.gr);if(ch.ph=='tired'&&Math.random()<.3)PA.emit({x:z.x+rnd(-.5,.5),y:z.y+z.d.h+.2,z:.4,vy:1,l:.5,s:.4,f:7,c:0x80ff70});
    if(!live)return;
    // çarpma
    if(ch.rc<=0&&gap<c.L+1.35&&gap>-1.5&&c.y-c.hc<z.y+z.d.h){const sp=Math.max(4,c.vx),f=(ch.ph=='tired'?.064:.035)+Math.min(.03,sp*.0011)+(c.bo?.03:0);ch.rc=1;ch.push=robo?13:10;AU.play('crash',1);shake(.7);FX.spark(z.x-.6,z.y+1.2,16);if(!robo){this.hurt(c.mhp*(ch.ph=='tired'?.012:.045)/Math.max(.5,this.rg.yd),'patron');c.vx*=.74}ch.ph='run';ch.pt=en?4:5;this.chHit(z,f,c.bo?T('NİTROLU ÇARPMA!','NITRO RAM!'):T('ÇARPTIN!','RAMMED!'));if(this.done)return}
    // arkaya eşya fırlatma
    ch.th-=dt;if(ch.ph=='run'&&ch.th<=0&&gap>4){ch.th=en?rnd(1,1.5):rnd(1.5,2.2);ch.look=.6;z.pa=.5;A.play('Punch',{once:true,force:true,speed:1.6});AU.play('dash',.6,.7);const k=pick(['barrel','barrel','wreck','rock','wall']),t=.85,x1=z.x+z.v*t*.9-rnd(1,4),y0=z.y+z.d.h*.8,y1=T0.h(x1)+.4;let m;if(k=='wreck')m=prop(pick(['taxi','hatchback_sports']),1);else if(k=='rock'){const K=new Kit();K.add(new THREE.IcosahedronGeometry(1,1),new THREE.Matrix4().makeScale(1,.94,1.05),this.rg.dirt[0]);m=K.mesh()}else if(k=='wall'){const K=new Kit();K.box(0,0,0,.8,1.1,2.4,0x9a9c9e);m=K.mesh()}else{const K=new Kit();K.cyl(0,0,0,.45,1.1,0xb8321f);K.cyl(0,0,0,.465,.22,0xe8c040);m=K.mesh()}scene.add(m);this.thr.push({k,m,x0:z.x,y0,x1,y1,t:0,L:t})}
    if(ch.t>6&&gap>48||ch.t>ch.lim)this.finish('escape')},
  chThr(dt){for(let i=this.thr.length-1;i>=0;i--){const o=this.thr[i],c=this.car;o.t+=dt/o.L;const k=Math.min(1,o.t),x=lerp(o.x0,o.x1,k),y=lerp(o.y0,o.y1,k)+Math.sin(k*Math.PI)*2.6;o.m.position.set(x,y,0);o.m.rotation.z+=dt*7;PA.emit({x:o.x1,y:o.y1-.2,z:1,l:.06,s:2.6-k,f:14,c:0xff4020,a:.7});
      if(k>=1){dropTree(o.m);this.thr.splice(i,1);if(this.done)continue;if(Math.abs(c.x-o.x1)<2.3&&c.y<o.y1+3){FX.boom(o.x1,o.y1,.8);if(!(c.robo>0)){this.hurt((6+this.ri*.02)*(1+this.rp*.4)/(1+c.st.plow*.16),'patron');c.vx*=.8}}else{FX.dust(o.x1,o.y1,7,this.rg.gr);shake(.15);AU.play('slam',.4);this.spawn([o.x1,o.k])}}}}
});
/* ---------- bazuka ---------- */
Object.assign(Drive,{
  bzFire(m=0){const c=this.car,ro=c.robo>0;if(c.bz>(m?.5:0)||this.done||c.hp<=0||ro&&c.rt<.45)return;let g=null,b=-1;for(const z of this.z){const d=z.x-c.x;if(z.st>1||d<(ro?4.5:6)||d>27)continue;let s=(z.ch?50:z.d.big?9:1)-d*.05;if(!z.ch)for(const w of this.z)if(w!=z&&w.st<2&&Math.abs(w.x-z.x)<3)s+=1;if(s>b){b=s;g=z}}
    if(!g)for(const o of this.it){const d=o.x-c.x;if(o.on&&OBS[o.t]&&!o.fly&&d>6&&d<20&&(!g||d<g.x-c.x))g=o}
    if(!g&&!m)return;const x=c.x+(ro?1.5:c.L*.5),y=c.y-c.hc+(ro?3.3:c.H+.3),gx=g?g.x:c.x+20,gy=g?g.y+(g.d?g.d.h*.5:.6):this.T.h(c.x+20)+.6,a=Math.atan2(gy-y,gx-x);c.bz=ro?1.05:2.7;c.bk=1;this.rk.push({x,y,a,g,gx,gy,t:0,ro});FX.muzzle(x+.5,y,a,2.4);AU.play('rocket',.8,.8);shake(.18);for(let i=0;i<5;i++)PN.emit({x:x-1.6,y,z:.4,vx:-rnd(3,7)+c.vx,vy:rnd(-.6,1),l:.5,s:.5,s1:1.6,f:1,c:0xd8d4cc,a:.5})},
  rkUpd(dt){const c=this.car;c.bz-=dt;c.bk=Math.max(0,(c.bk||0)-dt*4);if(c.st.t=='bazu'&&!(c.robo>0))this.bzFire();
    for(let i=this.rk.length-1;i>=0;i--){const r=this.rk[i];r.t+=dt;if(r.g&&(r.g.st===undefined?r.g.on:r.g.st<2)){r.gx=r.g.x;r.gy=r.g.y+(r.g.d?r.g.d.h*.5:.6)}const w=Math.atan2(r.gy-r.y,r.gx-r.x);r.a=damp(r.a,w,12,dt);const v=34+Math.max(0,c.vx)*.6;r.x+=Math.cos(r.a)*v*dt;r.y+=Math.sin(r.a)*v*dt;
      PA.emit({x:r.x-Math.cos(r.a)*.5,y:r.y-Math.sin(r.a)*.5,z:.3,l:.14,s:1.5,s1:.3,f:0,c:0xffb040,c1:0xff3010});PN.emit({x:r.x,y:r.y,z:.35,l:.04,s:.55,f:0,c:0x35382c,hold:1});PN.emit({x:r.x-Math.cos(r.a),y:r.y-Math.sin(r.a),z:.1,l:.6,s:.35,s1:1.2,f:1,c:0xa8a098,a:.45});
      if(Math.hypot(r.gx-r.x,r.gy-r.y)<1.3||r.y<this.T.h(r.x)+.1||r.t>1.7){this.rk.splice(i,1);FX.boom(r.x,r.y,1.35);FX.ring(r.x,r.y,0xffd080,9);const P=(150+40*c.st.l('gun'))*Math.pow(1.5,this.rp);for(const z of[...this.z]){if(z.st>1||Math.abs(z.x-r.x)>4.1)continue;if(z.ch){this.chHit(z,r.ro?.03:.017);continue}z.hp-=r.ro?(z.d.big?z.mh*.95:1e12):P;z.A.flash();if(z.hp<=0)this.kill(z,(z.x-r.x)*4+8)}for(const o of[...this.it])if(o.on&&OBS[o.t]&&!o.fly&&Math.abs(o.x-r.x)<3.2)this.brk(o,9)}}},
});
{const up=Drive.update,fr=Drive.free;
Drive.update=function(dt){up.call(this,dt);if(Game.m!=this||!this.car)return;this.rkUpd(dt);if(this.ch){this.chThr(dt);UI.chHud(this)}const c=this.car;if(c.rb&&c.robo>0){const b=c.rb.p.bz;if(b){b.position.x=.35-c.bk*.45}}
  if(c.st.t=='volt'&&!this.done&&c.hp>0&&dt>0){c.vt=(c.vt||2)-dt;if(c.vt<=0){const L=this.z.filter(z=>z.st<2&&z.x-c.x>-4&&z.x-c.x<11).slice(0,7);if(L.length){c.vt=2;AU.play('zap',.6,.8);FX.ring(c.x,c.y+.5,0x80e0ff,9);for(const z of L){Room.bolt(c.x,c.y+1,z.x,z.y+z.d.h*.5);z.hp-=(130+34*c.st.l('gun'))*Math.pow(1.5,this.rp);z.A.flash();if(z.hp<=0)this.kill(z,7)}}}}};
Drive.free=function(){for(const o of this.thr||[])dropTree(o.m);this.thr=[];this.cb=null;fr.call(this)}}
/* ---------- evcil gelişimi: mutajen ---------- */
// seviye, [güç, hız, ustalık] beceri kademeleri; hepsi binalardan ve Evcil Adası'ndan gelen mutajenle artar
const PMAX=30,PREG=10,SKMAX=10,petOk=()=>S.open>=PREG,petCap=()=>clamp(3+Math.floor((S.open-PREG)*.55),1,PMAX);
const petL=()=>petOk()&&S.pet!==null&&S.pets[S.pet]?S.pets[S.pet].l:0;
const mutL=l=>Math.round(5*Math.pow(1.17,l-1)),mutS=v=>Math.round(6*Math.pow(1.32,v)),skCap=l=>Math.min(SKMAX,1+Math.floor(l/2));
const petXp=()=>0,petSt=()=>{const p=S.pets[S.pet],s=p.s||[0,0,0];return{l:p.l,pw:1+.1*s[0],cd:1/(1+.07*s[1]),sp:s[2]}};
const SPD=[['Isırık yakındakilere de vurur','Bites also hit nearby foes'],['Aynı anda daha çok mermi','More shots at once'],['Her iyileştirme daha güçlü','Every heal is stronger'],['Buz alanı ve süresi büyür','Bigger, longer freeze'],['Şimşek daha çok zombiye sıçrar','Lightning chains further'],['Patlama alanı büyür','Bigger explosions']];
function hatch(){if(S.eggs<1||!petOk())return null;S.eggs--;let t=Math.random()*100,i=0;for(;i<5;i++){t-=PW8[i];if(t<=0)break}let nw=0,sc=0;if(!S.pets[i]){S.pets[i]={l:1,s:[0,0,0]};nw=1;if(S.pet===null)S.pet=i}else{sc=[4,7,12][PET[i].q];S.mut+=sc}ev('egg');save();return{i,nw,sc}}
const addMut=(R,n)=>{S.mut+=n;R.mu=(R.mu||0)+n;save()};
Drive.petUpdate=function(dt){const c=this.car,i=S.pet;if(!petL())return;let q=this.pt;if(!q){q=this.pt={A:petActor(i),cd:.6,P:PET[i],...petSt(),hop:0,n:0}}
  const P=q.P,ro=c.robo>0,lx=ro?-.3:c.R*.62,ly=ro?5.5:c.H-c.hc+(c.gun?.1:.02),ca=Math.cos(ro?0:c.a),sa=Math.sin(ro?0:c.a),fl=P.fly?.55+Math.sin(this.t*5)*.12:0;q.hop=Math.max(0,q.hop-dt*3);const x=c.x+lx*ca-(ly+fl)*sa,y=(ro?c.y-c.hc:c.y)+lx*sa+(ly+fl)*ca+Math.sin(q.hop*Math.PI)*.5;q.A.root.position.set(x,y,ro?.5:.05);q.A.root.rotation.set(0,1.15,0);q.A.root.visible=c.hp>0;petAnim(q.A,P,0);q.A.update(dt);
  if(this.done||c.hp<=0)return;q.t=(q.t===undefined?.6:q.t)-dt*(c.st.t=='pack'?2:1);if(q.t>0)return;const l=q.l,D=(26+7*l)*q.pw*Math.pow(1.5,this.rp);const near=(a,b)=>{let t=null,bd=b;for(const z of this.z){const d=z.x-c.x;if(z.st<2&&d>a&&d<bd){bd=d;t=z}}return t},hit=(z,d)=>{q.n++;z.hp-=d;z.A.flash();FX.goo(z.x,z.y+z.d.h*.6,3,z.d.goo);if(z.hp<=0)this.kill(z,6)};
  if(P.k=='mush'){if(c.hp<c.mhp){q.t=3.6*q.cd;const h=c.mhp*(.024+.002*l)*q.pw*(1+.08*q.sp);c.hp=Math.min(c.mhp,c.hp+h);q.n++;float(x,y+1,'+'+N(h),'#7dff8a',1.1);FX.heal(x,y+.3);q.hop=1;petAnim(q.A,P,1);AU.play('heal',.3,1.3)}return}
  const z=near(-.5,P.k=='dog'?9:20);if(!z)return;q.hop=1;petAnim(q.A,P,1);
  if(P.k=='dog'){q.t=.78*q.cd;FX.dust(z.x,z.y+.6,3);petTrail(x,y+.4,z.x,z.y+.7,0xb8ff90);for(const w of[...this.z])if(w==z||q.sp&&w.st<2&&Math.abs(w.x-z.x)<.8+q.sp*.22)hit(w,D*1.4);AU.play('hit2',.4,1.5)}
  if(P.k=='skull'){q.t=.62*q.cd;const n=1+Math.floor(q.sp/3);for(let k=0;k<n;k++){const b={x:x+.4,y:y+.5,t:0,d:D*.85,pet:1},a=Math.atan2(z.y+z.d.h*.6-b.y,z.x-b.x)+(k%2?1:-1)*Math.ceil(k/2)*.07;b.vx=Math.cos(a)*32+c.vx;b.vy=Math.sin(a)*32;this.bul.push(b)}q.n++;AU.play('laser',.2,1.5)}
  if(P.k=='yeti'){q.t=1.6*q.cd;petTrail(x,y+.5,z.x,z.y+.7,0x90e8ff);const R=3+q.sp*.25;FX.ring(z.x,z.y+.7,0x90e0ff,R*2);AU.play('gem',.35,1.6);for(const w of[...this.z])if(w.st<2&&Math.abs(w.x-z.x)<R){w.frz=2.5+q.sp*.2;hit(w,D*1)}}
  if(P.k=='alien'){q.t=1.25*q.cd;AU.play('zap',.4,1.4);let n=3+Math.floor(q.sp/2),sx=x,sy=y+.5;for(const w of[...this.z].sort((a,b)=>Math.abs(a.x-z.x)-Math.abs(b.x-z.x))){if(w.st>1||Math.abs(w.x-z.x)>8)continue;if(n--<=0)break;Room.bolt(sx,sy,w.x,w.y+w.d.h*.5);sx=w.x;sy=w.y+w.d.h*.5;hit(w,D*1.05)}}
  if(P.k=='demon'){q.t=1.8*q.cd;petTrail(x,y+.5,z.x,z.y+.6,0xff8030);const R=3.2+q.sp*.25;FX.boom(z.x,z.y+.6,.8);for(const w of[...this.z])if(w.st<2&&Math.abs(w.x-z.x)<R)hit(w,D*2.2)}};
Room.pet=function(dt){if(!petL())return;const p=this.p;let q=this.pt;if(!q)q=this.pt={A:petActor(S.pet),P:PET[S.pet],...petSt(),x:p.x-1.2,y:p.y,t:.8,f:1,n:0};
  const P=q.P,A=q.A,w=p.w,pw=q.pw*(1+(p.petp||0)),D=w.dmg*(w.n_||1)*w.rate*p.rate*p.dmg*(.11+.014*q.l)*pw;q.t-=dt;let tx=p.x-(p.face||1)*1.35,sp=9;const ok=!this.dead&&!this.gone;
  const tg=ok&&P.k!='mush'?this.target(q.x,q.y+.5,P.k=='dog'?9:14):null,H=(e,d,o)=>{q.n++;this.hitE(e,d,{nc:1,...o})};
  if(P.k=='dog'&&tg&&q.t<=0){tx=tg.x;sp=16;if(Math.abs(tg.x-q.x)<tg.w+.7){q.y=Math.max(q.y,Math.min(tg.y,q.y+6));q.t=.8*q.cd;petAnim(A,P,1);for(const e of[...this.e])if(e==tg||q.sp&&e.st!='dead'&&e.st!='in'&&Math.hypot(e.x-tg.x,e.y-tg.y)<.8+q.sp*.22)H(e,D*1.5,{vx:(tg.x-q.x)*6,c:'#b8ff90'});AU.play('hit2',.35,1.5)}}
  const dx=tx-q.x,mv=Math.abs(dx)>.35;if(mv){const v=Math.min(Math.abs(dx)*5,sp)*Math.sign(dx);q.x+=v*dt}if(tg)q.f=Math.sign(tg.x-q.x)||1;else if(mv)q.f=Math.sign(dx);else q.f=p.face||1;if(Math.abs(p.x-q.x)>15){q.x=tx;q.y=p.y}
  const gy=P.fly?p.y+1.9+Math.sin(this.t*3)*.15:P.k=='dog'&&tg&&q.t<=0&&Math.abs(dx)<2.5?tg.y:this.floorAt(q.x,Math.max(p.y,q.y)+.3);q.y=damp(q.y,gy,P.fly?5:11,dt);q.x=clamp(q.x,.5,this.clear?this.W+2:this.W-.5);
  A.root.position.set(q.x,q.y,-.25);A.root.rotation.y=damp(A.root.rotation.y,q.f*1.2,12,dt);if(mv&&!(A.at>0)&&A.ac.Run)A.play('Run',{speed:1.2});else petAnim(A,P,0);A.update(dt);if(!P.fly)blob(q.x,this.floorAt(q.x,q.y+.1),-.25,.9);
  if(!ok||q.t>0)return;const px=q.x+q.f*.3,py=q.y+.6;
  if(P.k=='mush'){if(p.hp<p.mhp&&!this.clear){q.t=3.2*q.cd;q.n++;p.heal(p.mhp*(.022+.0018*q.l)*pw*(1+.08*q.sp));petAnim(A,P,1)}return}
  if(!tg||P.k=='dog')return;petAnim(A,P,1);const ty=tg.y+tg.h*.5;
  if(P.k=='skull'){q.t=.58*q.cd;q.n++;const a=Math.atan2(ty-py,tg.x-px),n=1+Math.floor(q.sp/3);for(let k=0;k<n;k++){const b=a+(k%2?1:-1)*Math.ceil(k/2)*.1;this.b.push({x:px,y:py,vx:Math.cos(b)*28,vy:Math.sin(b)*28,d:D*.8,t:0,L:.7,p:0,h:[],w:WPN[0]})}FX.muzzle(px,py,a,.5);AU.play('laser',.18,1.6)}
  if(P.k=='yeti'){q.t=1.6*q.cd;petTrail(px,py,tg.x,ty,0x90e8ff);const R=2.8+q.sp*.22;FX.ring(tg.x,ty,0x90e0ff,R*2);AU.play('gem',.3,1.6);for(const e of[...this.e])if(e.st!='dead'&&e.st!='in'&&Math.hypot(e.x-tg.x,e.y-tg.y)<R){e.slow=2.2+q.sp*.2;H(e,D*1.2,{c:'#9ae8ff'})}}
  if(P.k=='alien'){q.t=1.25*q.cd;this.bolt(px,py,tg.x,ty);AU.play('zap',.35,1.4);H(tg,D,{c:'#a8c8ff'});this.arc(tg,2+Math.floor(q.sp/2),D*.75)}
  if(P.k=='demon'){q.t=1.75*q.cd;q.n++;petTrail(px,py,tg.x,ty,0xff8030);this.blast(tg.x,ty,2.3+q.sp*.2,0,D*2)}};
/* ---------- binadaki yeni güçler ---------- */
// delme ek fayda vermeyen silahlar: Delici onlarda hasar verir
const NP=w=>w.beam||w.met||w.hole||w.flame||w.stick||w.boomer||(w.pierce||0)>=3;
const MEGA={...WPN[4],dmg:1,boom:3.6};
{const up=Room.update,hu=Room.hurt,di=Room.die,fi=Room.fire,bu=Room.build,st=Room.start;
Room.start=function(i){this.mu=0;this.fz=0;this.sT=1;this.mg=1.5;this.bx=.5;this.clo=null;this.chz=0;this.sy=null;st.call(this,i)};
const U=()=>Room.U(),live=e=>e.st!='dead'&&e.st!='in'&&e.st!='drop'&&e.st!='flee';
Room.build=function(){bu.call(this);this.fz=0;this.sy=null;this.chz=0;this.door.visible=true;const p=this.p;p.inv=Math.min(p.inv,1);if(p.sentry&&'ceb'.includes(this.type)){const m=new THREE.Group(),h=prop('turret',1/Math.max(.1,GEO.turret.boundingBox?GEO.turret.boundingBox.max.y:1)*1.3);m.add(h);h.rotation.y=Math.PI/2;const x=this.type=='b'?this.W*.42:this.W*.3;m.position.set(x,0,-.6);this.g.add(m);this.sy={x,m,t:.5}}};
Room.hurt=function(d,dir=0){const p=this.p;if(p.shield&&!(p.sT>0)&&!(p.inv>0)&&!this.dead&&!this.gone){p.sT=12/p.shield;p.inv=.7;FX.ring(p.x,p.y+1,0x70e0ff,7);FX.spark(p.x,p.y+1,14,0x90e8ff);AU.play('gem',.8,.8);float(p.x,p.y+2.3,T('ENGELLENDİ','BLOCKED'),'#8fe8ff',1.1);return}
  const h=p.hp;hu.call(this,d,dir);if(p.hp<h){this.fz=0;if(p.thorn&&!this.dead)this.blast(p.x,p.y+.8,2.6+p.thorn*.6,0,30*p.thorn*U())}};
Room.die=function(e,vx){const was=e.st=='dead';di.call(this,e,vx);if(was)return;this.fz=(this.fz||0)+1;if(petOk()){const k=1+(this.p.mutm||0),n=e.d.boss?5+Math.floor(this.ri/12):Math.random()<(e.d.big?.24:.012)*k?1:0;for(let i=0;i<n;i++)this.loot('m',e.x,e.y+1,1)}};
Room.update=function(dt){const p=this.p,was=p.on,vy=p.vy;up.call(this,dt);if(Game.m!=this||!this.g||dt<=0)return;
  if(p.regen&&!this.dead&&!this.clear)p.hp=Math.min(p.mhp,p.hp+p.mhp*p.regen*dt);if(p.sT>0)p.sT-=dt;if(p.shield&&!(p.sT>0)&&Math.random()<.35&&!this.dead){const a=rnd(TAU);PA.emit({x:p.x+Math.cos(a)*.85,y:p.y+1+Math.sin(a)*1.1,z:.4,l:.3,s:.3,f:0,c:0x70e0ff})}
  if(p.stomp&&!was&&p.on&&vy<-9&&!this.dead){let h=0;for(const e of[...this.e])if(live(e)&&Math.abs(e.x-p.x)<2.4+p.stomp*.8+e.w&&Math.abs(e.y-p.y)<1.3){h=1;this.hitE(e,16*p.stomp*U(),{nc:1,vx:(e.x-p.x)*8,c:'#ffd080'})}FX.ring(p.x,p.y+.2,0xffd080,6+p.stomp*1.5);FX.dust(p.x,p.y,6);if(h)AU.play('slam',.35,1.4)}
  const on=!this.dead&&!this.gone&&!this.clear;
  // fırtına: başının üstünde bulut gezer, yere kalın şimşek iner
  if(p.storm&&on){const cx=this.clx=damp(this.clx||p.x,p.x,3,dt),cy=this.H-1.1;for(let i=0;i<2;i++)PN.emit({x:cx+rnd(-1.7,1.7),y:cy+rnd(-.25,.35),z:-.3,l:.35,s:1.1,s1:1.5,f:1,c:0x5a6480,a:.55});
    this.sT-=dt;if(this.sT<=0){const L=this.e.filter(live);this.sT=L.length?1.5/p.storm:.2;if(L.length){const e=pick(L),x1=e.x,y1=e.y+.2;let x=clamp(cx+rnd(-1,1),0,this.W),y=cy;const n=6;for(let i=1;i<=n;i++){const t=i/n,X=i==n?x1:lerp(cx,x1,t)+rnd(-.7,.7),Y=lerp(cy,y1,t),q=Math.ceil(Math.hypot(X-x,Y-y)/.16);for(let k=0;k<q;k++){const u=k/q;PA.emit({x:lerp(x,X,u),y:lerp(y,Y,u),z:.6,l:.24,s:.75,s1:.2,f:0,c:0x50a8ff});PA.emit({x:lerp(x,X,u),y:lerp(y,Y,u),z:.65,l:.16,s:.34,f:0,c:0xffffff})}x=X;y=Y}
      AU.play('zap',.8,.7);AU.play('boomlow',.3,1.6);shake(.22);FX.ring(x1,y1+.3,0xa0e0ff,8);FX.spark(x1,y1+.4,10,0xc0ecff);this.hitE(e,48*U(),{nc:1,c:'#a0e0ff'});for(const q of[...this.e])if(q!=e&&live(q)&&Math.hypot(q.x-x1,q.y-y1)<1.9+q.w)this.hitE(q,24*U(),{nc:1,c:'#a0e0ff'})}}}
  // bazuka mermisi: 3 saniyede bir dev roket
  if(p.mega&&on){this.mg-=dt;if(this.mg<=0){const g=this.target(p.x,p.y+1.15,22);this.mg=g?3:.2;if(g){const x=p.x,y=p.y+1.5,a=Math.atan2(g.y+g.h*.5-y,g.x-x);this.b.push({x,y,vx:Math.cos(a)*24,vy:Math.sin(a)*24,d:62*U(),t:0,L:1.4,p:0,h:[],w:MEGA,mg:1});AU.play('rocket',.9,.8);FX.muzzle(x+Math.cos(a),y+Math.sin(a),a,2.6);shake(.22)}}for(const b of this.b)if(b.mg){const a=Math.atan2(b.vy,b.vx);for(let i=-3;i<4;i++)PN.emit({x:b.x+Math.cos(a)*i*.13,y:b.y+Math.sin(a)*i*.13,z:.35,l:.03,s:.5,f:0,c:i>1?0xc8301c:0x4a5038,hold:1});PA.emit({x:b.x-Math.cos(a)*.6,y:b.y-Math.sin(a)*.6,z:.3,l:.16,s:1.7,s1:.4,f:0,c:0xffb040,c1:0xff3010});PN.emit({x:b.x-Math.cos(a)*.9,y:b.y-Math.sin(a)*.9,z:.1,l:.6,s:.5,s1:1.5,f:1,c:0xb0a8a0,a:.5})}}
  // patlayan mermi, mermi atmayan silahlarda da patlatır
  if(p.boom&&on&&(p.w.beam||p.w.met||p.w.hole||p.w.flame||p.w.stick)){this.bx-=dt;if(this.bx<=0){const g=this.target(p.x,p.y+1.15,p.w.rng||15);this.bx=g?.6:.15;if(g)this.blast(g.x,g.y+g.h*.5,1.3+p.boom*.3,0,35*U()*.6*(.12+.13*p.boom))}}
  const s=this.sy;if(s&&!this.dead&&!this.clear){s.t-=dt;const g=this.target(s.x,1,15);if(g){const a=Math.atan2(g.y+g.h*.5-1.1,g.x-s.x);s.m.rotation.y=damp(s.m.rotation.y,Math.cos(a)<0?Math.PI:0,10,dt);if(s.t<=0){s.t=.42/p.sentry;this.b.push({x:s.x+Math.cos(a)*.7,y:1.1+Math.sin(a)*.7,vx:Math.cos(a)*30,vy:Math.sin(a)*30,d:7*U(),t:0,L:.6,p:0,h:[],w:WPN[0]});FX.muzzle(s.x+Math.cos(a)*.7,1.1+Math.sin(a)*.7,a,.6);AU.play('turret',.16,1.3)}}}}}
/* ---------- kovalamaca sonu ---------- */
Game.chase=function(r){if(r.p){const h=clamp(r.p.hp/r.p.mhp,0,1);S.db=clamp((S.db||1)*(1+(h-.45)*.45),.75,3)}const k={ri:r.ri,rg:r.rg,cash:r.cash||0,parts:r.parts||0,k:r.k||0,fr:r.fr||0,fw:FW(r.ri),mu:r.mu||0,i:PLAN.length-1,ch:1};S.chz[r.ri]=1;save();this.go(Drive,{ri:r.ri,rm:k})};
Game.chaseEnd=function(d){const r=d.ch.rm,win=d.done=='boss',R=REG[d.ri],tot=Object.values(d.cash).reduce((a,b)=>a+b,0);S.runs++;r.cash+=tot;r.k+=d.k;r.parts+=d.px;if(d.pt)r.pn=[S.pet,d.pt.n];
  if(win){r.cash+=430*R.be*R.mul;r.parts+=8;if(petOk())addMut(r,6+Math.floor(d.ri/10));const n=6;if(S.wpns[r.fw])r.parts+=n;else{S.frag[r.fw]=(S.frag[r.fw]||0)+n;r.fr+=n}delete S.chz[d.ri];return this.roomEnd(r,1)}
  S.cash+=Math.round(r.cash);S.parts+=r.parts;S.rb[d.ri]=PLAN.length-1;save();
  UI.result({win:0,t:T('Patron kaçtı!','The boss got away!'),sub:T('İzini kaybetmedin, binaya girmeden tekrar kovalayabilirsin','You still have its trail: chase again without clearing the building'),prog:1-Math.max(0,d.cb?d.cb.hp/d.cb.mh:1),rows:[[T('Ganimet','Loot'),'$'+N(r.cash)],[T('Hurda','Scrap'),r.parts],...(r.mu?[[T('Mutajen','Mutagen'),'+'+r.mu]]:[])],b:[[icon('car-profile')+T('Tekrar kovala','Chase again'),()=>Game.chase({ri:d.ri,rg:R})],[icon('wrench')+T('Garaj','Garage'),()=>{Game.go(Menu);UI.page('garage')}]]})};
Object.assign(UI,{chase(D){show('#cboss',!!D);$('#dhud').classList.toggle('chs',!!(Drive.ch));if(D)H('#cbn',icon('skull')+T(...D.n))},
  chHud(d){const z=d.cb,ch=d.ch;if(!z)return;$('#cbh').style.transform=`scaleX(${clamp(z.hp/z.mh,0,1)})`;const s=Math.max(0,Math.ceil(ch.lim-ch.t));H('#cbt',s+T(' sn',' s'));$('#cbt').classList.toggle('lo',s<15)}});
