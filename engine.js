'use strict';
/* ---------- yardımcılar ---------- */
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)),smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const $=s=>document.querySelector(s);
const col=(h)=>new THREE.Color(h);
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- sahne ---------- */
const E={t:0,shake:0,slow:1,slowT:0,stop:0,portrait:true};
window.createImageBitmap=undefined; // dokular <img> ile yüklensin
const V3=THREE.Vector3,_v=new V3(),_v2=new V3(),_q=new THREE.Quaternion(),_m=new THREE.Matrix4(),_c=new THREE.Color();
const canvas=$('#gl'),ov=$('#ov'),cx=ov.getContext('2d');
let R3,scene,cam,sun,hemi,flash;
function initGL(){
  R3=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
  R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=1.15;
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(34,1,.5,260);
  hemi=new THREE.HemisphereLight(0xffffff,0x554433,1.6);scene.add(hemi);
  sun=new THREE.DirectionalLight(0xffffff,2.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:80});sun.shadow.bias=-.0012;sun.shadow.normalBias=.04;
  scene.add(sun,sun.target);
  flash=new THREE.PointLight(0xffc060,0,14,1.4);scene.add(flash);
  addEventListener('resize',resize);resize();
}
let DPR=1;
function resize(){
  const w=innerWidth,h=innerHeight;DPR=Math.min(devicePixelRatio||1,E.lowq?1:1.75);
  R3.setPixelRatio(DPR);R3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  ov.width=w*Math.min(DPR,1.5);ov.height=h*Math.min(DPR,1.5);E.portrait=h>w;
}
// dünyada en az w genişlik ve h yükseklik görünsün
function camDist(w,h){const f=Math.tan(cam.fov*Math.PI/360)*2;return Math.max(h/f,w/f/cam.aspect)}
function setSun(x,y,off){sun.position.set(x+off[0],y+off[1],off[2]);sun.target.position.set(x,y,0)}
function shake(a){E.shake=Math.min(1.2,Math.max(E.shake,REDUCED?a*.2:a))}
function slowmo(s,t){E.slow=s;E.slowT=t}

/* ---------- modeller ---------- */
const GEO={},CARS={},RIG={};
const LAM=new THREE.MeshLambertMaterial({vertexColors:true});
const LAMF=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
function texData(map){
  if(map.userData.px)return map.userData.px;
  const i=map.image,c=document.createElement('canvas');c.width=i.width;c.height=i.height;
  const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);
  return map.userData.px={w:c.width,h:c.height,d:x.getImageData(0,0,c.width,c.height).data};
}
// dokuyu ve malzeme rengini köşe rengine çevir: her model tek çizim çağrısı olur
function bakeGeo(mesh,skinned,matrix){
  const g=mesh.geometry,m=mesh.material,n=g.attributes.position.count,o=new THREE.BufferGeometry();
  const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv;
  const tx=m.map&&m.map.image?texData(m.map):null,nm=matrix?new THREE.Matrix3().getNormalMatrix(matrix):null;
  for(let i=0;i<n;i++){
    _v.fromBufferAttribute(p,i);if(matrix)_v.applyMatrix4(matrix);_v.toArray(P,i*3);
    if(q){_v.fromBufferAttribute(q,i);if(nm)_v.applyMatrix3(nm);_v.normalize().toArray(N,i*3)}
    if(tx&&u){let a=u.getX(i),b=u.getY(i);if(m.map.matrixAutoUpdate)m.map.updateMatrix();const w=new THREE.Vector2(a,b).applyMatrix3(m.map.matrix);a=w.x-Math.floor(w.x);b=w.y-Math.floor(w.y);
      const k=(Math.min(tx.h-1,b*tx.h|0)*tx.w+Math.min(tx.w-1,a*tx.w|0))*4;
      _c.setRGB(tx.d[k]/255,tx.d[k+1]/255,tx.d[k+2]/255,THREE.SRGBColorSpace).multiply(m.color)}
    else _c.copy(m.color);
    if(g.attributes.color&&m.vertexColors){const cc=g.attributes.color;_c.r*=cc.getX(i);_c.g*=cc.getY(i);_c.b*=cc.getZ(i)}
    _c.toArray(C,i*3);
  }
  o.setAttribute('position',new THREE.BufferAttribute(P,3));o.setAttribute('normal',new THREE.BufferAttribute(N,3));o.setAttribute('color',new THREE.BufferAttribute(C,3));
  if(skinned){for(const k of['skinIndex','skinWeight']){const s=g.attributes[k],a=k=='skinIndex'?new Uint16Array(n*4):new Float32Array(n*4);
      for(let i=0;i<n;i++){a[i*4]=s.getX(i);a[i*4+1]=s.getY(i);a[i*4+2]=s.getZ(i);a[i*4+3]=s.getW(i)}o.setAttribute(k,new THREE.BufferAttribute(a,4))}}
  o.setIndex(g.index?Array.from(g.index.array):[...Array(n).keys()]);
  return o;
}
const RIGH={adventurer:1.8,hooded_adventurer:1.75};
async function loadModels(prog){
  const L=new THREE.GLTFLoader(),names=Object.keys(MODELS);let k=0;
  for(const n of names){
    const b=Uint8Array.from(atob(MODELS[n]),c=>c.charCodeAt(0)).buffer;MODELS[n]=null;
    const g=await L.parseAsync(b,''),s=g.scene;s.updateMatrixWorld(true);
    let sk=false;s.traverse(o=>{if(o.isSkinnedMesh)sk=true});
    if(sk)bakeRig(n,g);else bakeStatic(n,s);
    prog(++k/names.length);if(k%4==0)await new Promise(r=>setTimeout(r));
  }
  customProps();
}
function bakeStatic(n,s){
  const wheels=[],rest=[];
  s.traverse(o=>{if(!o.isMesh)return;let w=null;for(let q=o;q;q=q.parent)if(/^wheel-(front|back)-/.test(q.name)){w=q;break}
    if(w){_v.setFromMatrixPosition(w.matrixWorld);const c=_v.clone(),geo=bakeGeo(o,false,o.matrixWorld);geo.computeBoundingBox();const bb=geo.boundingBox;c.copy(bb.getCenter(new V3()));geo.translate(-c.x,-c.y,-c.z);wheels.push({p:c,geo,r:(bb.max.y-bb.min.y)/2})}
    else rest.push(bakeGeo(o,false,o.matrixWorld))});
  const body=rest.length>1?THREE.mergeGeometries(rest):rest[0];body.computeBoundingBox();
  if(wheels.length)CARS[n]={body,wheels,box:body.boundingBox};
  GEO[n]=wheels.length?THREE.mergeGeometries([body,...wheels.map(w=>w.geo.clone().translate(w.p.x,w.p.y,w.p.z))]):body;
  GEO[n].computeBoundingBox();
}
function bakeRig(n,g){
  const s=g.scene,bySk=new Map();
  s.traverse(o=>{if(o.isSkinnedMesh){const k=o.parent.uuid+o.skeleton.uuid;if(!bySk.has(k))bySk.set(k,[]);bySk.get(k).push(o)}});
  for(const list of bySk.values()){const a=list[0],geo=THREE.mergeGeometries(list.map(m=>bakeGeo(m,true)));a.geometry=geo;a.material=LAM;a.frustumCulled=false;for(const m of list.slice(1))m.parent.remove(m)}
  s.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh){const geo=bakeGeo(o,false);o.geometry=geo;o.material=LAM}});
  const clips={};for(const a of g.animations)clips[a.name]=a;
  const mx=new THREE.AnimationMixer(s),id=clips.Idle_Neutral||clips.Idle||clips.Flying_Idle;if(id){mx.clipAction(id).play();mx.update(.01)}
  s.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(s,true);mx.stopAllAction();mx.uncacheRoot(s);
  RIG[n]={s,clips,h:bb.max.y-bb.min.y,y0:bb.min.y};
}
class Actor{
  constructor(n,h,tint,fat=1){
    const r=RIG[n];this.n=n;this.root=new THREE.Group();this.in=THREE.skClone(r.s);const k=h/r.h;
    this.in.scale.multiplyScalar(k);this.in.scale.x*=fat;this.in.scale.z*=fat;this.in.position.y=-r.y0*k;this.root.add(this.in);
    this.mat=new THREE.MeshLambertMaterial({vertexColors:true,color:tint||0xffffff});this.bones={};
    this.in.traverse(o=>{if(o.isMesh)o.material=this.mat;if(o.isBone)this.bones[o.name]=o});
    this.mx=new THREE.AnimationMixer(this.in);this.ac={};for(const c in r.clips)this.ac[c]=this.mx.clipAction(r.clips[c]);
    this.cur='';this.fl=0;this.base=col(tint||0xffffff);
  }
  has(n){return !!this.ac[n]}
  play(n,{once=false,fade=.12,speed=1,force=false}={}){
    const a=this.ac[n];if(!a)return;a.timeScale=speed;if(this.cur===n&&!force)return;
    const p=this.ac[this.cur];a.reset();a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,Infinity);a.clampWhenFinished=once;a.enabled=true;a.setEffectiveWeight(1);a.play();
    if(p&&p!==a){fade>0?p.crossFadeTo(a,fade,false):p.stop()}this.cur=n;
  }
  reset(){this.mx.stopAllAction();this.cur='';this.root.rotation.set(0,0,0);this.root.scale.setScalar(1);this.fl=0;this.mat.emissive.setHex(0);this.mat.color.copy(this.base);this.root.visible=true}
  flash(){this.fl=1}
  shadow(v){this.in.traverse(o=>{if(o.isMesh)o.castShadow=v})}
  update(dt,anim=true){if(anim)this.mx.update(dt);if(this.fl>0){this.fl=Math.max(0,this.fl-dt*8);this.mat.emissive.setScalar(this.fl*.9)}}
}
const POOL={};
function getActor(key,n,h,tint,fat){const p=POOL[key]||(POOL[key]=[]);const a=p.pop()||new Actor(n,h,tint,fat);a.key=key;a.reset();scene.add(a.root);return a}
function freeActor(a){scene.remove(a.root);a.root.parent&&a.root.parent.remove(a.root);(POOL[a.key]||(POOL[a.key]=[])).push(a)}
function prop(n,s=1,mat=LAM){const m=new THREE.Mesh(GEO[n],mat);m.scale.setScalar(s);m.castShadow=true;return m}

/* ---------- renkli kutu birleştirici ---------- */
class Kit{
  constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
  add(geo,mat4,tint){const b=this.p.length/3,P=geo.attributes.position,N=geo.attributes.normal,C=geo.attributes.color,nm=new THREE.Matrix3().getNormalMatrix(mat4);const t=tint!==undefined?col(tint):null;
    for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i).applyMatrix4(mat4);this.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(_v.x,_v.y,_v.z);
      if(C){const r=t||{r:1,g:1,b:1};this.c.push(C.getX(i)*r.r,C.getY(i)*r.g,C.getZ(i)*r.b)}else this.c.push(t.r,t.g,t.b)}
    const I=geo.index;if(I)for(let i=0;i<I.count;i++)this.i.push(b+I.getX(i));else for(let i=0;i<P.count;i++)this.i.push(b+i);return this}
  box(x,y,z,w,h,d,c,rz=0,ry=0){_m.compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,rz)),new V3(w,h,d));return this.add(Kit.B,_m.clone(),c)}
  cyl(x,y,z,r,h,c,rz=0,rx=0){_m.compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz)),new V3(r,h,r));return this.add(Kit.C,_m.clone(),c)}
  cone(x,y,z,r,h,c,rz=0){_m.compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,rz)),new V3(r,h,r));return this.add(Kit.K,_m.clone(),c)}
  model(n,x,y,z,s,ry=0,tint){_m.compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),new V3(s,s,s));return this.add(GEO[n],_m.clone(),tint)}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}
  mesh(sh=true){const m=new THREE.Mesh(this.geo(),LAM);m.castShadow=sh;m.receiveShadow=true;m.userData.own=true;return m}
}
Kit.B=new THREE.BoxGeometry(1,1,1);Kit.C=new THREE.CylinderGeometry(1,1,1,10);Kit.K=new THREE.ConeGeometry(1,1,6);
function dropTree(o){if(!o)return;o.parent&&o.parent.remove(o);o.traverse(m=>{if(m.userData.own){m.geometry&&m.geometry.dispose();if(m.material&&m.material!==LAM&&m.material!==LAMF){m.material.map&&m.material.map.dispose();m.material.dispose()}}})}

/* ---------- kendi çizdiğimiz ek dekorlar ---------- */
function customProps(){const D=(n,f)=>{const k=new Kit();f(k);GEO[n]=k.geo();GEO[n].computeBoundingBox()};
  D('container',k=>{const c=[0xb8472f,0x2f6f98,0xd09a34];for(let j=0;j<2;j++){const x=j*.5-.2;k.box(x,.62+j*1.24,0,3.4,1.2,1.4,c[j]);for(let i=0;i<9;i++)k.box(x-1.5+i*.375,.62+j*1.24,.71,.12,1.05,.04,col(c[j]).multiplyScalar(.75).getHex());k.box(x,.06+j*1.24,0,3.5,.1,1.5,0x35353a)}});
  D('silo',k=>{k.cyl(0,1.6,0,.8,3.2,0xa9adb3);k.cyl(0,.5,0,.83,.16,0x6a6e76);k.cyl(0,2.2,0,.83,.4,0xe0b030);k.cone(0,3.5,0,.85,.7,0x7c8088);k.box(.85,1.6,0,.08,3.1,.3,0x4a4d54)});
  D('grave',k=>{k.box(0,.42,0,.62,.84,.18,0x8d8f98,.07);k.cyl(0,.84,0,.31,.18,0x8d8f98,0,Math.PI/2);k.box(0,.6,.1,.06,.36,.03,0x55565e);k.box(0,.66,.1,.24,.06,.03,0x55565e);k.box(0,.05,.5,.8,.12,1,0x4a3c34)});
  D('deadtree',k=>{k.cyl(0,.7,0,.12,1.4,0x4a3a34,.06);k.box(.28,1.35,0,.09,.8,.09,0x4a3a34,-.7);k.box(-.3,1.55,0,.08,.9,.08,0x4a3a34,.65);k.box(.05,1.75,.05,.07,.8,.07,0x4a3a34,-.1);k.box(.62,1.72,0,.05,.4,.05,0x4a3a34,.2);k.box(-.68,1.95,0,.05,.4,.05,0x4a3a34,-.3)});
  D('crystal',k=>{const c=[0x5fd8ff,0x3fa8f0,0x9af0ff];[[0,1.1,.32,0],[.4,.75,.22,-.4],[-.4,.8,.24,.38],[.1,.5,.18,.1]].forEach(([x,h,r,a],i)=>{k.cone(x,h*.6,i==3?.35:0,r,h*1.3,c[i%3],a)});k.box(0,.08,0,1.1,.18,.8,0x5a4440)});
  D('lavarock',k=>{k.cone(0,.55,0,.8,1.1,0x3a2a2c);k.cone(.55,.35,.1,.5,.7,0x2e2224);k.box(.08,.5,.5,.09,.8,.1,0xff7a20,.25);k.box(-.2,.3,.6,.07,.5,.1,0xffb040,-.4);k.box(.55,.25,.42,.06,.4,.1,0xff7a20)});
  D('umbrella',k=>{k.cyl(0,.9,0,.04,1.8,0xf2f0ea,.08);for(let i=0;i<8;i++){const a=i*TAU/8;k.box(Math.cos(a)*.45-.07,1.78,Math.sin(a)*.45,.62,.06,.5,i%2?0xffffff:0xe8503a,-.32*Math.cos(a),-a)}k.box(.9,.12,.2,1.3,.1,.5,0x3aa8d8,.05)});
  D('ferris',k=>{for(let i=0;i<12;i++){const a=i*TAU/12,x=Math.cos(a)*2.6,y=3.3+Math.sin(a)*2.6;k.box(Math.cos(a+TAU/24)*2.6,3.3+Math.sin(a+TAU/24)*2.6,0,1.38,.12,.16,0xe8e0d0,a+TAU/24+Math.PI/2);k.box(x/2,3.3+(y-3.3)/2,0,2.6,.07,.07,0xb0a8c0,a);k.box(x,y-.35,.1,.55,.5,.5,[0xe8503a,0xffc83a,0x40b8e0,0x9060d0][i%4])}k.cyl(0,3.3,0,.35,.5,0xffc83a,0,Math.PI/2);k.box(-.8,1.6,.3,.16,3.6,.16,0x6a6080,-.42);k.box(.8,1.6,.3,.16,3.6,.16,0x6a6080,.42)});
  D('pump',k=>{k.box(0,.12,0,2.6,.24,1,0x4a4d54);k.box(.1,1,0,.16,1.9,.16,0x35353a,.22);k.box(-.3,1,0,.16,1.9,.16,0x35353a,-.22);k.box(-.1,2,0,2.9,.22,.24,0xc8452e,.14);k.box(-1.5,1.72,0,.34,.75,.3,0xe0b030,.14);k.cyl(-1.5,.8,0,.03,1.6,0x222222);k.cyl(1.1,.75,0,.5,.3,0x35353a,0,Math.PI/2)});
  D('windmill',k=>{k.cone(0,1.7,0,.75,3.4,0x8a5a3a);k.cyl(0,3.4,.1,.16,.5,0x4a3a30,0,Math.PI/2);for(let i=0;i<8;i++){const a=i*TAU/8+.2;k.box(Math.cos(a)*.75,3.4+Math.sin(a)*.75,.36,1.3,.3,.04,0xf0e8d8,a)}});
  D('neon',k=>{k.box(0,1.4,0,.18,2.8,.18,0x2a2a38);k.box(0,3,0,2.2,1.3,.2,0x1c1a30);k.box(0,3.62,.12,2.2,.08,.06,0x40f0ff);k.box(0,2.38,.12,2.2,.08,.06,0xff50a0);k.box(-1.06,3,.12,.08,1.3,.06,0x40f0ff);k.box(1.06,3,.12,.08,1.3,.06,0xff50a0);k.box(-.45,3,.12,.6,.6,.05,0xffe040,.78);k.box(.45,3.1,.12,.8,.12,.05,0x60ff90);k.box(.45,2.85,.12,.8,.12,.05,0x60ff90)});
  D('lighthouse',k=>{for(let i=0;i<5;i++)k.cyl(0,.6+i*1.1,0,.95-i*.1,1.1,i%2?0xf2f0ea:0xd03a2a);k.cyl(0,5.75,0,.75,.14,0x35353a);k.cyl(0,6.2,0,.4,.8,0xffe880);k.cone(0,6.9,0,.65,.7,0xd03a2a)});
  D('rocketp',k=>{k.cyl(0,3,0,.7,4,0xf0f2f6);k.cone(0,5.7,0,.7,1.5,0xe03a2a);k.cyl(0,2.2,0,.72,.4,0xe03a2a);k.cyl(0,3.9,.5,.24,.5,0x50c8ff,0,Math.PI/2);for(let i=0;i<4;i++){const a=i*TAU/4+.4;k.box(Math.cos(a)*.85,1.2,Math.sin(a)*.85,.7,1.3,.12,0xe03a2a,0,-a)}k.cone(0,.6,0,.5,.9,0x4a4d54);k.box(-1.6,2.6,0,.35,5.2,.35,0xc8803a);k.box(-1,3.8,0,1,.14,.2,0xc8803a)});
  D('lamp',k=>{k.cyl(0,1.4,0,.06,2.8,0x3a3d44);k.box(.35,2.8,0,.8,.08,.1,0x3a3d44);k.box(.68,2.7,0,.36,.12,.22,0xffe9a8)});
  for(const r of REG)if(r.hp_){for(const p of r.props){const b=GEO[p[0]].boundingBox;p[2]=p[2]/(b.max.y-b.min.y)}r.hp_=0}
}
/* ---------- parçacıklar ---------- */
let atlas;
class Parts{
  constructor(max,add){this.max=max;this.a=[];const g=new THREE.InstancedBufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);
    this.A=new THREE.InstancedBufferAttribute(new Float32Array(max*4),4);this.B=new THREE.InstancedBufferAttribute(new Float32Array(max*4),4);this.C=new THREE.InstancedBufferAttribute(new Float32Array(max*2),2);
    for(const q of[this.A,this.B,this.C])q.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('ps',this.A);g.setAttribute('cl',this.B);g.setAttribute('rf',this.C);
    const m=new THREE.ShaderMaterial({uniforms:{map:{value:atlas}},transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
      vertexShader:`attribute vec4 ps;attribute vec4 cl;attribute vec2 rf;varying vec2 u;varying vec4 c;void main(){float s=sin(rf.x),k=cos(rf.x);vec2 p=position.xy*ps.w;p=vec2(p.x*k-p.y*s,p.x*s+p.y*k);vec4 v=modelViewMatrix*vec4(ps.xyz,1.);v.xy+=p;gl_Position=projectionMatrix*v;float f=rf.y;u=(vec2(mod(f,4.),3.-floor(f/4.))+position.xy+.5)/4.;c=cl;}`,
      fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;void main(){vec4 t=texture2D(map,u);gl_FragColor=vec4(c.rgb,c.a*t.a);\n#include <colorspace_fragment>\n}`});
    this.m=new THREE.Mesh(g,m);this.m.frustumCulled=false;this.m.renderOrder=add?6:5;this.g=g}
  emit(o){if(this.a.length>=this.max)this.a.shift();o.t=0;o.z=o.z||0;o.vx=o.vx||0;o.vy=o.vy||0;o.vz=o.vz||0;o.r=o.r===undefined?rnd(TAU):o.r;o.vr=o.vr||0;o.a=o.a===undefined?1:o.a;o.s1=o.s1===undefined?o.s:o.s1;o.c=col(o.c===undefined?0xffffff:o.c);if(o.c1!==undefined)o.c1=col(o.c1);this.a.push(o)}
  update(dt){const L=this.a;let k=0;for(let i=0;i<L.length;i++){const p=L[i];p.t+=dt;if(p.t<p.l)L[k++]=p}L.length=k;
    for(let i=0;i<k;i++){const p=L[i],t=p.t/p.l;if(p.g)p.vy-=p.g*dt;if(p.d){const f=Math.exp(-p.d*dt);p.vx*=f;p.vy*=f;p.vz*=f}
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.vr*dt;if(p.fl!==undefined&&p.y<p.fl){p.y=p.fl;p.vy*=-.3;p.vx*=.6;p.vr*=.5}
      const s=lerp(p.s,p.s1,1-(1-t)*(1-t)),c=p.c,e=p.c1;this.A.setXYZW(i,p.x,p.y,p.z,s);
      const al=p.a*(p.hold?Math.min(1,(1-t)*4):1-t);if(e)this.B.setXYZW(i,lerp(c.r,e.r,t),lerp(c.g,e.g,t),lerp(c.b,e.b,t),al);else this.B.setXYZW(i,c.r,c.g,c.b,al);this.C.setXY(i,p.r,p.f)}
    this.g.instanceCount=k;for(const q of[this.A,this.B,this.C]){q.needsUpdate=true}}
  clear(){this.a.length=0}
}
let PN,PA,SH;
function initFX(){
  atlas=new THREE.TextureLoader().load(ATLAS);atlas.colorSpace=THREE.NoColorSpace;
  PN=new Parts(420,false);PA=new Parts(420,true);scene.add(PN.m,PA.m);
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  const q=new THREE.PlaneGeometry(1,1);q.rotateX(-Math.PI/2);SH=new THREE.InstancedMesh(q,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),90);SH.frustumCulled=false;SH.renderOrder=2;SH.k=0;scene.add(SH);
}
function blob(x,y,z,s,slope=0){if(SH.k>=90)return;_q.setFromEuler(new THREE.Euler(0,0,slope));_m.compose(_v.set(x,y+.03,z),_q,_v2.set(s,1,s*.6));SH.setMatrixAt(SH.k++,_m)}
const FX={
  goo(x,y,n=8,c=0x7bc043,vx=0){for(let i=0;i<n;i++)PN.emit({x,y,z:rnd(-.3,.5),vx:vx*.5+rnd(-5,5),vy:rnd(1,8),vz:rnd(-2,3),g:20,l:rnd(.35,.8),s:rnd(.12,.34),s1:.05,f:0,c,hold:1});PN.emit({x,y,z:.4,l:.3,s:.5,s1:1.7,f:3,c,a:.85})},
  chunks(x,y,n,c,vx=0,fl){for(let i=0;i<n;i++)PN.emit({x,y,z:rnd(-.6,.8),vx:vx+rnd(-6,6),vy:rnd(3,11),vz:rnd(-2,3),g:24,l:rnd(.6,1.3),s:rnd(.1,.3),f:15,c,vr:rnd(-12,12),hold:1,fl})},
  spark(x,y,n=6,c=0xffd070){for(let i=0;i<n;i++)PA.emit({x,y,z:.5,vx:rnd(-8,8),vy:rnd(-2,8),g:18,l:rnd(.15,.4),s:rnd(.1,.22),s1:.02,f:0,c});PA.emit({x,y,z:.6,l:.12,s:.5,s1:1.1,f:7,c})},
  dust(x,y,n=3,c=0xcbb08a,vx=0){for(let i=0;i<n;i++)PN.emit({x:x+rnd(-.2,.2),y:y+.1,z:rnd(-.6,.9),vx:vx+rnd(-1,1),vy:rnd(.4,1.6),d:1.5,l:rnd(.4,.9),s:rnd(.3,.5),s1:rnd(1,1.7),f:pick([1,2]),c,a:.38,vr:rnd(-1,1)})},
  boom(x,y,s=1){AU.play(pick(['boom1','boom2']),.8);if(s>1.2)AU.play('boomlow',.7);shake(.35*s);flash.position.set(x,y+1,3);flash.intensity=90*s;flash.color.setHex(0xffa040);
    PA.emit({x,y,z:.8,l:.16,s:2*s,s1:5*s,f:9,c:0xffffff});PA.emit({x,y,z:.6,l:.35,s:1*s,s1:6*s,f:14,c:0xffb060,a:.7});
    for(let i=0;i<9;i++){const a=rnd(TAU),v=rnd(1,6)*s;PA.emit({x,y,z:rnd(-.5,.8),vx:Math.cos(a)*v,vy:Math.sin(a)*v+1,d:3,l:rnd(.25,.55),s:rnd(.9,1.6)*s,s1:rnd(1.8,2.8)*s,f:pick([1,2,3]),c:0xffc050,c1:0xd02000,vr:rnd(-2,2)})}
    for(let i=0;i<7;i++){const a=rnd(TAU),v=rnd(.5,3)*s;PN.emit({x,y,z:rnd(-.8,.4),vx:Math.cos(a)*v,vy:Math.sin(a)*v+1.6,d:1.4,l:rnd(.7,1.4),s:rnd(.8,1.4)*s,s1:rnd(2.2,3.4)*s,f:pick([1,2]),c:0x3a332e,a:.6,vr:rnd(-1,1)})}
    FX.spark(x,y,8)},
  muzzle(x,y,a,s=1){PA.emit({x:x+Math.cos(a)*.35*s,y:y+Math.sin(a)*.35*s,z:.3,l:.06,s:1.1*s,s1:1.3*s,f:5,c:0xffd890,r:a-Math.PI/2});flash.position.set(x,y,2);flash.intensity=16*s;flash.color.setHex(0xffd080);
    PN.emit({x,y,z:.2,vy:.8,l:.4,s:.2,s1:.7,f:1,c:0xbbbbbb,a:.3})},
  heal(x,y){for(let i=0;i<14;i++)PA.emit({x:x+rnd(-.6,.6),y:y+rnd(-.6,.8),z:.5,vy:rnd(1,3),l:rnd(.5,1),s:rnd(.12,.3),f:7,c:0x60ff80})},
  ring(x,y,c,s=4){PA.emit({x,y,z:.4,l:.4,s:.4,s1:s,f:14,c})}
};

/* ---------- 2B üst katman: sayılar, can barları ---------- */
const FL=[];
function float(x,y,s,c='#fff',z=1){if(FL.length>40)FL.shift();FL.push({x:x+rnd(-.25,.25),y,s,c,z,t:0,vx:rnd(-.6,.6)})}
function scr(x,y,z=0){_v.set(x,y,z).project(cam);return[(_v.x*.5+.5)*ov.width,(-_v.y*.5+.5)*ov.height]}
let BARS=[];
function bar(x,y,w,f,c,boss){BARS.push([x,y,w,clamp(f,0,1),c])}
function drawOv(dt){
  cx.clearRect(0,0,ov.width,ov.height);const k=ov.width/innerWidth;
  for(const[x,y,w,f,c]of BARS){const[a,b]=scr(x-w/2,y),[a2]=scr(x+w/2,y),h=5*k;cx.fillStyle='rgba(12,8,6,.75)';cx.fillRect(a-1.5*k,b-1.5*k,a2-a+3*k,h+3*k);cx.fillStyle=c;cx.fillRect(a,b,(a2-a)*f,h)}
  BARS.length=0;cx.textAlign='center';cx.lineJoin='round';
  for(let i=FL.length-1;i>=0;i--){const p=FL[i];p.t+=dt;if(p.t>.85){FL.splice(i,1);continue}p.x+=p.vx*dt;const[a,b]=scr(p.x,p.y+smooth(p.t/.85)*1.3,.8),e=p.t<.1?1.5-p.t*5:1;
    cx.globalAlpha=clamp((.85-p.t)*4,0,1);cx.font=`${Math.round(19*k*p.z*e)}px "Russo One",sans-serif`;cx.lineWidth=4*k;cx.strokeStyle='rgba(20,10,5,.85)';cx.strokeText(p.s,a,b);cx.fillStyle=p.c;cx.fillText(p.s,a,b)}
  cx.globalAlpha=1;
}

/* ---------- ses ---------- */
const AU={ctx:null,buf:{},on:true,mus:true,last:{},
  init(){if(this.ctx)return;try{const A=window.AudioContext||window.webkitAudioContext;this.ctx=new A();const c=this.ctx;this.out=c.createDynamicsCompressor();this.out.connect(c.destination);this.sfx=c.createGain();this.sfx.connect(this.out);this.mg=c.createGain();this.lp=c.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=20000;this.mg.connect(this.lp);this.lp.connect(this.out);this.vol();
      const dec=s=>new Promise((r,j)=>{const q=c.decodeAudioData(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer,r,j);q&&q.catch&&q.catch(j)});
      for(const k in SOUNDS)dec(SOUNDS[k]).then(b=>this.buf[k]=b).catch(()=>{});
      dec(MUSIC).then(b=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(this.mg);s.start();this.ms=s}).catch(()=>{});
      const o1=c.createOscillator(),o2=c.createOscillator();o1.type='sawtooth';o2.type='square';this.eg=c.createGain();this.eg.gain.value=0;this.ef=c.createBiquadFilter();this.ef.type='lowpass';this.ef.frequency.value=300;o1.connect(this.ef);o2.connect(this.ef);this.ef.connect(this.eg);this.eg.connect(this.sfx);o1.start();o2.start();this.o1=o1;this.o2=o2;
    }catch(e){this.ctx=null}},
  vol(){if(this.ctx){this.sfx.gain.value=this.on?.8:0;this.mg.gain.value=this.mus?.2:0}},
  play(n,v=1,rate){if(!this.ctx||!this.on||!this.buf[n])return;const t=this.ctx.currentTime;if(t-(this.last[n]||-1)<.045)return;this.last[n]=t;const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=this.buf[n];s.playbackRate.value=rate||rnd(.92,1.08);g.gain.value=v;s.connect(g);g.connect(this.sfx);s.start()},
  engine(rpm,th){if(!this.ctx)return;const t=this.ctx.currentTime;if(rpm<=0){this.eg.gain.setTargetAtTime(0,t,.08);return}const f=38+rpm*78;this.o1.frequency.setTargetAtTime(f,t,.05);this.o2.frequency.setTargetAtTime(f*.503,t,.05);this.ef.frequency.setTargetAtTime(220+rpm*700+th*350,t,.06);this.eg.gain.setTargetAtTime(.05+th*.055,t,.06)},
  muffle(m){if(this.ctx)this.lp.frequency.setTargetAtTime(m?700:20000,this.ctx.currentTime,.15)}
};

/* ---------- girdi ---------- */
const IN={up:0,dn:0,l:0,r:0,gas:0,brake:0,jump:0,dash:0,nade:0,boost:0,pj:0,pd:0,pn:0};
const KEY={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'jump',KeyW:'jump',Space:'jump',ShiftLeft:'dash',KeyK:'dash',KeyE:'nade',KeyL:'nade'};
const TILT={ArrowUp:'up',KeyW:'up',ArrowDown:'dn',KeyS:'dn'};
addEventListener('keydown',e=>{if(TILT[e.code])IN[TILT[e.code]]=1;if(e.code=='Space')IN.boost=1;const k=KEY[e.code];if(!k||e.repeat)return;if(e.code=='Space')e.preventDefault();press(k,1)});
addEventListener('keyup',e=>{if(TILT[e.code])IN[TILT[e.code]]=0;if(e.code=='Space')IN.boost=0;const k=KEY[e.code];if(k)press(k,0)});
function press(k,v){IN[k]=v;if(v){if(k=='jump')IN.pj=.13;if(k=='dash')IN.pd=.13;if(k=='nade')IN.pn=.1}if(k=='r')IN.gas=v;if(k=='l')IN.brake=v;if(k=='dash')IN.boost=v}
function clearIn(){for(const k in IN)IN[k]=0;document.querySelectorAll('.down').forEach(b=>b.classList.remove('down'))}
addEventListener('blur',clearIn);
