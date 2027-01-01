'use strict';
/* ---------- ana ekrana ekle (uygulama gibi kurulum) ---------- */
const APP={url:'https://huaje16-ops.github.io/son-depo/',dp:null,ready:0,
  framed:window.top!==window,
  own:/(^|\.)github\.io$|^localhost$/.test(location.hostname),
  ios:/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1),
  inst:navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia(`(display-mode:${m})`).matches&&!document.fullscreenElement),
  code(){return btoa(JSON.stringify(S)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  // bağlantıyla gelen kayıt: yalnız sayı, basit yazı ve düz nesne kabul edilir
  clean(v,d=0){if(typeof v=='number')return isFinite(v)?v:0;if(typeof v=='boolean'||v===null)return v;if(typeof v=='string')return/^[\w .:-]{0,40}$/.test(v)?v:'';if(d>5||typeof v!='object')return 0;if(Array.isArray(v))return v.slice(0,99).map(x=>this.clean(x,d+1));const o={};for(const k of Object.keys(v).slice(0,199))if(/^[a-zA-Z0-9]\w{0,20}$/.test(k))o[k]=this.clean(v[k],d+1);return o},
  take(){const m=/^#s=([\w-]+)$/.exec(location.hash);if(!m||!this.own)return;
    try{const o=this.clean(JSON.parse(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))),l=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');
      for(const k in o)if(!(k in S)||(S[k]!==null&&(typeof o[k]!=typeof S[k]||Array.isArray(o[k])!=Array.isArray(S[k]))))delete o[k];
      if(o.lang!='tr'&&o.lang!='en')delete o.lang;
      if(!l||(o.runs||0)>(l.runs||0))localStorage.setItem(SAVE_KEY,JSON.stringify(Object.assign({},S,l||{},o)))}catch(e){}
    try{history.replaceState(null,'',location.pathname)}catch(e){}},
  init(){this.take();
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();this.dp=e;this.ready=1});
    addEventListener('appinstalled',()=>{this.dp=null;this.ready=0;S.app=9;save();UI.close();UI.toast(T('Ana ekrana eklendi!','Added to home screen!'))});
    if(this.inst)return;
    if(this.own&&!this.framed){if(this.ios||/Android/.test(navigator.userAgent))this.ready=1}
    else if(this.framed)fetch(this.url+'app.webmanifest',{cache:'no-store'}).then(r=>{if(r.ok)this.ready=1}).catch(()=>{});
    // 2. bölge açılınca bir kez kendiliğinden sor
    setInterval(()=>{if(this.ready&&!S.app&&S.lang&&S.open>=1&&Game.m==Menu&&UI.pg=='home'&&!Game.hold&&!$('#fade').classList.contains('on')){S.app=1;save();this.ask()}},900)},
  ask(){const li=(i,t)=>`<li>${icon(i)}<span>${t}</span></li>`,ios=this.ios&&!this.framed,man=!this.framed&&!this.dp;let b='',st='';
    if(this.framed)b=`<a class="bt" id="ap1" href="${this.url}#s=${this.code()}" target="_blank" rel="noopener">${icon('device-mobile')}${T('Uygulama sayfasını aç','Open the app page')}</a>`;
    else if(this.dp)b=`<button class="bt" id="ap1">${icon('device-mobile')}${T('Ana ekrana ekle','Add to home screen')}</button>`;
    else st=`<ol class="aps">${ios?li('export',T('Tarayıcının <b>Paylaş</b> düğmesine bas','Tap the browser\'s <b>Share</b> button'))+li('plus-square',T('<b>Ana Ekrana Ekle</b>\'yi seç','Choose <b>Add to Home Screen</b>')):li('dots-three-vertical',T('Tarayıcının <b>menüsünü</b> aç','Open the browser <b>menu</b>'))+li('plus-square',T('<b>Ana ekrana ekle</b>\'yi seç','Choose <b>Add to home screen</b>'))}${li('check',T('Sağ üstten <b>Ekle</b>\'ye bas','Confirm with <b>Add</b>'))}</ol>`;
    // iPhone kurulu uygulamaya ayrı kayıt açar: ilerlemeyi adresle taşı
    if(ios)try{history.replaceState(null,'','#s='+this.code())}catch(e){}
    UI.modal(`<div class="apc"><img src="icon-192.png" alt="" width="84" height="84"><h2>${T('Uygulama gibi oyna','Play it like an app')}</h2><p>${this.framed?T('Oyun kendi sayfasında açılır, ilerlemen de gelir. Oradan ana ekrana ekleyebilirsin.','The game opens on its own page with your progress. You can add it to your home screen there.'):T('Ana ekranından tek dokunuşla, tam ekran aç. Sonra internetsiz de çalışır.','Open it full screen with one tap. It then works offline too.')}</p>${st}<div class="bts col">${b}<button class="${b?'bt2':'bt'}" id="ap2">${man?T('Tamam','OK'):T('Şimdi değil','Not now')}</button></div></div>`,'app');
    const end=()=>{if(ios)try{history.replaceState(null,'',location.pathname)}catch(e){}UI.close();UI.page(UI.pg)};
    $('#ap2').onclick=()=>{AU.play('click');end()};
    if(this.framed)$('#ap1').onclick=()=>setTimeout(end,300);
    else if(this.dp)$('#ap1').onclick=async()=>{const d=this.dp;this.dp=null;if(!/Android/.test(navigator.userAgent))this.ready=0;end();try{await d.prompt()}catch(e){}}}
};
if(APP.own&&!APP.framed&&/^http/.test(location.protocol)){
  if(!APP.ios){const l=document.createElement('link');l.rel='manifest';l.href='app.webmanifest';document.head.append(l)}
  if('serviceWorker'in navigator){const sw=navigator.serviceWorker;let had=!!sw.controller,nw=0,at=0;
    // yeni sürüm inince ana menüde kendiliğinden yenilenir; sürüş ve bina yarıda kesilmez
    const look=()=>{const t=Date.now();if(t-at<20000||document.hidden)return;at=t;sw.getRegistration().then(r=>r&&r.update()).catch(()=>{})};
    sw.addEventListener('controllerchange',()=>{if(had)nw=1;had=true});
    addEventListener('load',()=>sw.register('sw.js',{updateViaCache:'none'}).then(()=>{at=0;look()}).catch(()=>{}));
    document.addEventListener('visibilitychange',look);addEventListener('online',look);setInterval(look,300000);
    try{if(sessionStorage.getItem('sd-up')){sessionStorage.removeItem('sd-up');const w=setInterval(()=>{if(window.READY){clearInterval(w);UI.toast(T('Oyun güncellendi!','Game updated!'))}},400)}}catch(e){}
    setInterval(()=>{if(nw&&window.READY&&Game.m==Menu&&!Game.hold&&!$('#fade').classList.contains('on')){nw=0;save();try{sessionStorage.setItem('sd-up','1')}catch(e){}location.reload()}},700)}}
APP.init();
