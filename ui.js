'use strict';
const H=(s,h)=>{const e=typeof s=='string'?$(s):s;if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
const show=(id,v)=>$(id).classList.toggle('on',!!v);
const money=n=>`<span class="cash">$${N(n)}</span>`,part=n=>`<span class="part">${icon('nut')}${N(n)}</span>`;
const UI={
  hud(m){document.body.dataset.m=m;show('#dhud',m=='drive');show('#rhud',m=='room');show('#menu',m=='menu');show('#bpause',m!='menu')},
  toast(s,small){const t=$('#toast');t.className=small?'sm':'';void t.offsetWidth;t.textContent=s;t.classList.add('go')},
  hit(f){const v=$('#vig');v.style.opacity=clamp(.25+f*2,0,.9);clearTimeout(this.vt);this.vt=setTimeout(()=>v.style.opacity=0,90)},
  fade(cb){const f=$('#fade');f.classList.add('on');setTimeout(()=>{cb();setTimeout(()=>f.classList.remove('on'),90)},260)},
  /* sürüş */
  drive(d){this.hud('drive');const st=d.car.st;$('#dbest').style.left=clamp(S.best[d.ri]/d.rg.dist*100,0,100)+'%';$('#dbest').style.display=S.best[d.ri]>5?'':'none';
    this.fork(null);this.evChip(d);H('#brobo',`<i>${icon('robot')}</i>`);H('#dflag',icon('flag-checkered'));H('#bup',icon('arrow-fat-up')+'<b>'+T('Burun','Nose')+'</b>');H('#bdn',icon('arrow-fat-down')+'<b>'+T('Burun','Nose')+'</b>');H('#bgas','<b>'+T('GAZ','GAS')+'</b>');H('#bbrake','<b>'+T('FREN','BRAKE')+'</b>');H('#bboost',icon('rocket-launch')+'<b>'+T('NİTRO','NITRO')+'</b>');
    if(!S.tut.d){S.tut.d=1;setTimeout(()=>this.toast(T('GAZ\'a bas, zombileri ez!','Hold GAS, smash zombies!')),500)}},
  driveHud(d){const c=d.car,w=(id,v)=>$(id).style.transform=`scaleX(${clamp(v,0,1).toFixed(3)})`;w('#dhp',c.hp/c.mhp);w('#dfu',c.fuel/c.mf);w('#dni',c.nit/c.mn);$('#bboost').classList.toggle('emp',c.nit<=0&&!(c.robo>0));{const b=$('#brobo'),f=Math.round((c.robo>0?c.robo/c.rbM:c.rage)*100);if(b._f!==f){b._f=f;b.style.setProperty('--f',f)}b.classList.toggle('rd',c.rage>=1&&!d.done);b.classList.toggle('ac',c.robo>0)}$('#dpos').style.left=clamp(c.x/d.rg.dist*100,0,100)+'%';
    const t=Object.values(d.cash).reduce((a,b)=>a+b,0);H('#dcash','$'+N(t));H('#dspd',`${Math.round(Math.abs(c.vx)*5.2)}<i>${T('km/sa','km/h')}</i>`);H('#ddist',Math.round(Math.max(0,d.rg.dist-c.x))+' m');
    H('#dcombo',d.combo>2?`<b>${d.combo}x</b>`:'');$('#dfu').parentNode.classList.toggle('low',c.fuel<c.mf*.22)},
  /* bina */
  room(r){this.hud('room');H('#rprog',PLAN.map((t,i)=>`<i class="${i<r.i?'ok':i==r.i?'now':''} ${t}">${t=='b'?icon('skull'):t=='r'?icon('first-aid-kit'):t=='s'?icon('storefront'):t=='e'?icon('fire'):''}</i>`).join(''));
    H('#rpw',Object.entries(r.pw).map(([k,n])=>{const p=PW.find(a=>a.k==k);return`<span class="r${p.r}">${icon(p.i)}${n>1?`<u>${n}</u>`:''}</span>`}).join(''));
    H('#bjump',icon('arrow-fat-up'));H('#bdash',icon('sneaker-move')+'<s></s>');H('#bnade',icon('bomb')+'<s></s>');H('#bl',icon('caret-left'));H('#br',icon('caret-right'))},
  roomHud(r){const p=r.p;$('#rhp').style.transform=`scaleX(${clamp(p.hp/p.mhp,0,1).toFixed(3)})`;H('#rhpt',Math.ceil(p.hp)+' / '+Math.round(p.mhp));H('#rcash','$'+N(r.cash));H('#rpart',icon('nut')+r.parts+(S.wpns[r.fw]?'':`<br><i class="fr">${icon('puzzle-piece')}${S.frag[r.fw]||0}/${WPN[r.fw].frag}</i>`));
    const d=$('#bdash s'),n=$('#bnade s');if(d)d.style.transform=`scaleY(${clamp(p.dc/(1.15*p.dcd),0,1)})`;if(n)n.style.transform=`scaleY(${clamp(p.nc/(6*p.ncd),0,1)})`;show('#rgo',r.clear&&!r.gone)},
  boss(D){show('#rboss',!!D);if(D)H('#rbn',T(D.n[0],D.n[1]))},
  bossHp(f){$('#rbh').style.transform=`scaleX(${clamp(f,0,1)})`},
  modal(h,cls=''){const m=$('#modal');m.className='on '+cls;m.innerHTML=h;clearIn();Game.hold=1;AU.muffle(1);m.scrollTop=0},
  close(){$('#modal').className='';Game.hold=0;AU.muffle(Game.m==Menu)},
  pick(r,luck){const L=r.rollPw(3,luck);if(!L.length)return;let rr=1;const draw=L=>{this.modal(`<h2>${T('Bir güç seç','Choose a power')}</h2><div class="cards">${L.map((a,i)=>`<button class="pc r${a.r}" data-i="${i}" style="animation-delay:${i*.07}s"><em>${T(RAR[a.r][0],RAR[a.r][1])}</em>${icon(a.i)}<b>${T(...a.n)}</b><span>${T(...a.d)}</span>${r.pw[a.k]?`<small>${T('Seviye','Level')} ${r.pw[a.k]+1}</small>`:''}</button>`).join('')}</div>${rr?`<button class="bt2" id="reroll">${icon('arrow-counter-clockwise')}${T('Değiştir','Reroll')} (1)</button>`:''}`,'pick');
      const t0=performance.now();document.querySelectorAll('.pc').forEach(b=>b.onclick=()=>{if(performance.now()-t0<350)return;r.give(L[+b.dataset.i]);this.close()});const q=$('#reroll');if(q)q.onclick=()=>{rr=0;AU.play('click');draw(r.rollPw(3,luck))}};draw(L);AU.play('power',.4,1.3)},
  shop(r){if(!r.shop){const c=Math.round(45*r.rg.mul);const P=r.rollPw(2,1);r.shop=[{i:'first-aid-kit',n:T('İlk yardım','First aid'),d:T('Canının yarısını doldurur','Restores half your health'),c,f:()=>r.p.heal(r.p.mhp*.5)},...P.map(a=>({i:a.i,n:T(...a.n),d:T(...a.d),c:Math.round(c*(1.3+a.r*.7)),f:()=>r.give(a)})),{i:'nut',n:T('3 hurda','3 scrap'),d:T('Silah yükseltmek için','For weapon upgrades'),c:Math.round(c*.9),f:()=>r.parts+=3}]}
    const draw=()=>{this.modal(`<h2>${T('Tüccar','Trader')}</h2><p class="mc">${money(r.cash)}</p><div class="list">${r.shop.map((s,i)=>`<button class="row" data-i="${i}" ${s.s||r.cash<s.c?'disabled':''}>${icon(s.i)}<span><b>${s.n}</b><small>${s.d}</small></span><strong>${s.s?icon('check'):'$'+N(s.c)}</strong></button>`).join('')}</div><button class="bt" id="mx">${T('Devam et','Continue')}</button>`);
      document.querySelectorAll('.row').forEach(b=>b.onclick=()=>{const s=r.shop[+b.dataset.i];if(s.s||r.cash<s.c)return;r.cash-=s.c;s.s=1;s.f();AU.play('cash',.6);draw()});$('#mx').onclick=()=>{AU.play('click');this.close()}};draw()},
  result(o){this.modal(`<h2 class="${o.win?'win':''}">${o.t}</h2>${o.sub?`<p>${o.sub}</p>`:''}${o.prog!==undefined?`<div class="rp"><i style="width:${o.prog*100}%"></i></div>`:''}<ul class="res">${o.rows.map(r=>`<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul>${o.extra||''}<div class="bts">${o.b.map((b,i)=>`<button class="${i?'bt2':'bt'}" data-i="${i}">${b[0]}</button>`).join('')}</div>`,'result');
    document.querySelectorAll('.bts button').forEach(b=>b.onclick=()=>{AU.play('click');const f=o.b[+b.dataset.i][1];this.fade(()=>{this.close();f()})})},
  pause(){if(Game.hold||Game.m==Menu)return;this.modal(`<h2>${T('Durakladı','Paused')}</h2><div class="bts col"><button class="bt" id="p1">${icon('play')}${T('Devam','Resume')}</button>${this.sndBtns()}<button class="bt2" id="p3">${icon('house')}${T('Bitir ve garaja dön','End run, go to garage')}</button></div>`);
    $('#p1').onclick=()=>{AU.play('click');this.close()};this.bindSnd();$('#p3').onclick=()=>{this.close();if(Game.m==Drive)Game.driveEnd(Drive);else Game.roomEnd(Room,0)}},
  sndBtns(){return`<div class="two"><button class="bt2" id="s1">${icon(S.snd?'speaker-high':'speaker-slash')}${T('Ses','Sound')}</button><button class="bt2 ${S.mus?'':'off'}" id="s2">${icon('music-note')}${T('Müzik','Music')}</button></div>`},
  bindSnd(){$('#s1').onclick=()=>{S.snd=S.snd?0:1;AU.on=!!S.snd;AU.vol();save();H('#s1',icon(S.snd?'speaker-high':'speaker-slash')+T('Ses','Sound'))};$('#s2').onclick=()=>{S.mus=S.mus?0:1;AU.mus=!!S.mus;AU.vol();save();$('#s2').classList.toggle('off',!S.mus)}},
  settings(){this.modal(`<h2>${T('Ayarlar','Settings')}</h2><div class="bts col">${this.sndBtns()}<button class="bt2" id="s3">${icon('globe-simple')}${S.lang=='en'?'Türkçe':'English'}</button>${APP.ready?`<button class="bt2" id="s4">${icon('device-mobile')}${T('Ana ekrana ekle','Add to home screen')}</button>`:''}<button class="bt" id="mx">${T('Tamam','Done')}</button></div><p class="cr">${T('Görsel ve sesler CC0: Quaternius, Kenney, cynicmusic ve OpenGameArt/Freesound katkıcıları. İkonlar: Phosphor (MIT).','Art and audio CC0: Quaternius, Kenney, cynicmusic and OpenGameArt/Freesound contributors. Icons: Phosphor (MIT).')}</p>`);
    this.bindSnd();if($('#s4'))$('#s4').onclick=()=>{AU.play('click');APP.ask()};$('#s3').onclick=()=>{S.lang=S.lang=='en'?'tr':'en';save();document.documentElement.lang=S.lang;this.settings();UI.page(UI.pg)};$('#mx').onclick=()=>{AU.play('click');this.close()}},
  lang(cb){this.modal(`<h2>Dil seç / Language</h2><div class="bts col"><button class="bt" data-l="tr">Türkçe</button><button class="bt2" data-l="en">English</button></div>`,'lang');document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.l;document.documentElement.lang=S.lang;save();this.close();cb()})}
};
/* ---------- oyun akışı ---------- */
const Game={m:null,hold:0,
  go(m,a){if(this.m){this.m.free()}this.m=m;clearIn();$('#toast').className='';E.slow=1;E.slowT=0;AU.muffle(m==Menu);m.start(a)},
  driveEnd(d){const c=d.cash;ev('dist',Math.round(d.max));const tot=Object.values(c).reduce((a,b)=>a+b,0),r=d.ri,ar=d.done=='arrive',first=ar&&!S.arrived[r],bonus=ar?(first?180:60)*d.rg.mul:0;S.cash+=Math.round(tot+bonus);S.parts+=d.px;const pu=petXp(Math.ceil(d.k/3));S.runs++;const old=S.best[r];S.best[r]=Math.min(d.rg.dist,Math.max(old,d.max));if(ar)S.arrived[r]=1;save();
    const rows=[[T('Mesafe','Distance')+' '+Math.round(d.max)+' m','$'+N(c.dist)],[T('Ezilen zombi','Zombies')+' '+d.k,'$'+N(c.kill)]];if(c.air)rows.push([T('Uçuş ve takla','Air and flips'),'$'+N(c.air)]);if(c.coin)rows.push([T('Toplanan','Collected'),'$'+N(c.coin)]);if(bonus)rows.push([T('Varış ödülü','Arrival bonus'),'$'+N(bonus)]);if(d.ev&&d.em>1)rows.push([T(...d.ev.n),T('+%','+')+Math.round((d.em-1)*100)+T(' para','% cash')]);if(d.px)rows.push([T('Hurda','Scrap'),'+'+d.px]);if(d.eg)rows.push([T('Zombi yumurtası','Zombie egg'),'+'+d.eg]);if(pu)rows.push([T(...PET[S.pet].n),T('seviye ','level ')+petL()]);rows.push([T('Toplam','Total'),'$'+N(tot+bonus)]);
    UI.result({win:ar,t:ar?T('Vardın!','You made it!'):d.done=='fuel'?T('Yakıt bitti','Out of fuel'):d.done=='wreck'?T('Araç patladı','Car wrecked'):T('Sürüş bitti','Run over'),sub:ar?T('Kapı açık: ','The door is open: ')+T(...d.rg.b):d.max>old+1&&old>0?T('Yeni rekor!','New record!'):'',prog:d.max/d.rg.dist,rows,b:ar?[[icon('buildings')+T('Binaya gir','Enter building'),()=>Game.go(Room,r)],[icon('wrench')+T('Garaj','Garage'),()=>{Game.go(Menu);UI.page('garage')}]]:[[icon('wrench')+T('Garaj','Garage'),()=>{Game.go(Menu);UI.page('garage')}],[icon('arrow-counter-clockwise')+T('Tekrar','Again'),()=>Game.go(Drive,r)]]})},
  roomEnd(r,win){const i=r.ri,first=win&&!S.won[i],bc=win?(first?320:140)*r.rg.be*r.rg.mul:0,bp=win?(first?12+i:6+Math.round(i/2)):0;S.cash+=Math.round(r.cash+bc);S.parts+=r.parts+bp;const eg=win&&(first||Math.random()<.4)?1:0,pu=petXp(r.k);S.eggs+=eg;let ex='';
    S.rb[i]=Math.max(S.rb[i]||0,win?PLAN.length:r.i);const bs=win?(first?6:1):0;if(win){S.won[i]=1;if(i<REG.length-1){S.open=Math.max(S.open,i+1);if(first){S.reg=i+1;ex=`<div class="newc">${icon('flag-checkered')}<span>${T('Yeni bölge açıldı','New region unlocked')}<b>${T(...REG[i+1].n)}</b></span></div>`}}else if(first)ex=`<div class="newc">${icon('trophy')}<span>${T('Son depo senin!','The last depot is yours!')}<b>${T('Oyunu bitirdin','You finished the game')}</b></span></div>`;addStars(bs)}save();
    UI.result({win,t:win?T('Bina temizlendi!','Building cleared!'):T('Öldün','You died'),sub:win?'':T('Oda ','Room ')+(r.i+1)+' / '+PLAN.length,prog:win?1:r.i/PLAN.length,extra:ex,rows:[[T('Öldürülen','Kills'),r.k],[T('Ganimet','Loot'),'$'+N(r.cash)],...(bc?[[T('Patron ödülü','Boss reward'),'$'+N(bc)]]:[]),[T('Hurda','Scrap'),r.parts+bp],...(r.fr?[[T('Silah parçası','Weapon parts')+' · '+T(...WPN[r.fw].n),'+'+r.fr]]:[]),...(bs?[[T('Yıldız','Stars'),'+'+bs]]:[]),...(eg?[[T('Zombi yumurtası','Zombie egg'),'+1']]:[]),...(pu?[[T(...PET[S.pet].n),T('seviye ','level ')+petL()]]:[])],b:win?[[icon('house')+T('Devam','Continue'),()=>Game.go(Menu)]]:[[icon('person-simple-run')+T('Güçlen','Upgrade'),()=>{Game.go(Menu);UI.page('hero')}],[icon('arrow-counter-clockwise')+T('Tekrar','Again'),()=>Game.go(Room,i)]]})}
};
let last=0,fpsA=0,fpsN=0;
function frame(t){requestAnimationFrame(frame);let dt=Math.min(.05,(t-last)/1000||.016);last=t;tick(dt);
  // yavaş telefonda çözünürlüğü düşür
  if(Game.m!=Menu&&!Game.hold){fpsA+=dt;if(++fpsN==150){if(fpsA/150>.027&&!E.lowq){E.lowq=1;sun.shadow.mapSize.set(512,512);sun.shadow.map&&sun.shadow.map.dispose();sun.shadow.map=null;resize()}fpsA=fpsN=0}}}
function tick(dt,norender){
  if(!Game.m)return;let d=dt;if(E.slowT>0){E.slowT-=dt;d*=E.slow}if(E.stop>0){E.stop-=dt;d*=.05}if(Game.hold)d=0;
  SH.k=0;E.shake=Math.max(0,E.shake-dt*2.6);flash.intensity*=Math.exp(-14*dt);
  if(!Game.hold||Game.m==Menu){Game.m.update(Game.m==Menu?dt:d);PN.update(d||(Game.m==Menu?dt:0));PA.update(d||(Game.m==Menu?dt:0));SH.count=SH.k;SH.instanceMatrix.needsUpdate=true}
  else if(Game.hold)AU.engine(0);
  if(!norender){R3.render(scene,cam);if(!Game.hold)drawOv(dt)}
}
function bindBtn(id,k){const b=$(id);const on=e=>{e.preventDefault();b.classList.add('down');press(k,1)},off=e=>{b.classList.remove('down');press(k,0)};b.addEventListener('pointerdown',e=>{on(e);try{b.setPointerCapture(e.pointerId)}catch(_){}});for(const v of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,off)}
async function boot(state){
  load(state&&state.S);AU.on=!!S.snd;AU.mus=!!S.mus;if(S.lang)document.documentElement.lang=S.lang;H('#bpause',icon('pause'));
  try{initGL()}catch(e){H('#ldt','Bu cihaz 3D (WebGL) desteklemiyor. / WebGL is not available.');return}
  initFX();await loadModels(p=>$('#ldb').style.transform=`scaleX(${p})`);makeThumbs();migrate();
  for(const[a,b]of[['#bgas','gas'],['#bbrake','brake'],['#bboost','boost'],['#bup','up'],['#bdn','dn'],['#bjump','jump'],['#bdash','dash'],['#bnade','nade']])bindBtn(a,b);$('#brobo').addEventListener('pointerdown',e=>{e.preventDefault();Drive.toRobo()});addEventListener('keydown',e=>{if(Game.m!=Drive||e.repeat)return;if(e.code=='KeyR'||e.code=='KeyE')Drive.toRobo();if(e.code=='Digit1')Drive.pickFork(1);if(e.code=='Digit2')Drive.pickFork(-1)});
  // yön pedi: parmağı kaldırmadan sağ-sol
  const pad=$('#pad'),ps=e=>{const r=pad.getBoundingClientRect(),L=e.clientX<r.left+r.width/2;press('l',L?1:0);press('r',L?0:1);$('#bl').classList.toggle('down',L);$('#br').classList.toggle('down',!L)},pe=()=>{press('l',0);press('r',0);$('#bl').classList.remove('down');$('#br').classList.remove('down')};
  let pid=null;pad.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;try{pad.setPointerCapture(pid)}catch(_){}ps(e)});pad.addEventListener('pointermove',e=>{if(e.pointerId===pid)ps(e)});for(const v of['pointerup','pointercancel'])pad.addEventListener(v,e=>{if(e.pointerId===pid){pid=null;pe()}});
  window.addEventListener('pagehide',save);$('#bpause').onclick=()=>UI.pause();addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP')UI.pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){UI.pause();AU.ctx&&AU.ctx.suspend()}else AU.ctx&&AU.ctx.resume()});
  const wake=()=>{AU.init();AU.ctx&&AU.ctx.state=='suspended'&&AU.ctx.resume()};addEventListener('pointerup',wake);addEventListener('keydown',wake);
  addEventListener('contextmenu',e=>e.preventDefault());
  $('#load').classList.add('off');Game.go(Menu);if(!S.lang)UI.lang(()=>{Game.go(Menu)});requestAnimationFrame(frame);window.READY=1;
}
