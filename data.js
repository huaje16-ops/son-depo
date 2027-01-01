'use strict';
/* ---------- dil ve kayıt ---------- */
const SAVE_KEY='son-depo-1';
const S={lang:null,cash:0,parts:0,reg:0,open:0,arrived:[0],best:[0],won:[0],car:0,cars:{0:{}},wpn:0,wpns:{0:1},hero:{hp:0,dmg:0,arm:0,luck:0},snd:1,mus:1,runs:0,kills:0,combo:0,tut:{},star:0,xp:0,lv:1,st:{},rb:[0],day:null,week:null,ach:{},gift:{d:'',n:0},frag:{},pets:{},pet:null,eggs:1,seen:0};
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function load(d){try{const j=d||JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(j)Object.assign(S,j)}catch(e){}}
const T=(a,b)=>S.lang==='en'?b:a;
const N=n=>{n=Math.round(n);return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':''+n};

/* ---------- bölgeler ---------- */
// 13-30. bölgeler: kısa tablodan üretilir
const mixc=(a,b,t)=>{const f=(h,s)=>h>>s&255,m=s=>Math.round(f(a,s)+(f(b,s)-f(a,s))*t);return m(16)<<16|m(8)<<8|m(0)};
function MOREREG(){
 // ad, bina, gök[üst,orta,alt], zemin, yol, toprak, dekor, hava, [duvar,vurgu,eşya,lamba], ada binası, patron, amp
 const L=[
 [['Kayıp Plaj','Lost Beach'],['Sahil Oteli','Beach Hotel'],[0x2468a8,0x6cc4dc,0xffe6b0],0xe8cc8c,0x8a7a68,0xc09a5c,[['tree_palm',5,5],['umbrella',2,2.2],['rock_small',2,.8],['bush_large',2,.9]],'dust',[0x5a9aa8,0xff9a5a,'hospital',0xfff0c8],'building_d','crab',1.8],
 [['Mantar Ormanı','Mushroom Forest'],['Spor Mağarası','Spore Cave'],[0x2c1f4c,0x7a5aa0,0xf0b0c8],0x5a7a58,0x5c5060,0x5a4060,[['mushroom_red',5,3.4],['mushroom_red',3,1.3],['tree_fat',2,4],['log',1,1]],'spore',[0x6c5a88,0xff7ab0,'factory',0xf8d8ff],'building_c','shroom',2.4],
 [['Antik Harabeler','Ancient Ruins'],['Güneş Tapınağı','Sun Temple'],[0x3a5c8c,0xe8b070,0xfff0b8],0xd8b878,0x9a8468,0xa87c48,[['column',3,3.4],['column_broken',4,2.2],['obelisk',1.6,4.6],['tree_palm',1.6,4.4],['rock_large',1,1]],'dust',[0xa88858,0x3aa8b0,'mine',0xffecb0],'obelisk','pharaoh',2.0],
 [['Donmuş Göl','Frozen Lake'],['Buz Üssü','Ice Base'],[0x1c3c6c,0x78b8dc,0xf0faff],0xd4ecf8,0x7c94a8,0x5c94b8,[['tree_pine',3,4.6],['crystal',4,1.9],['satellite_dish',.6,2.6],['rock_small',2,.9]],'snow',[0x6888a8,0x7ae0ff,'station',0xe8f8ff],'hangar','frost',2.2],
 [['Lanetli Lunapark','Cursed Funfair'],['Korku Tüneli','Tunnel of Terror'],[0x1c1238,0x8a3a70,0xffb070],0x5c5468,0x4c4454,0x4c3450,[['ferris',1.1,11],['tent',2.4,2.4],['lamp',3,3.4],['donut',1.4,1.3],['container',1.2,2.8]],'ember',[0x8a4a78,0xffc83a,'market',0xffe0b0],'building_e','flamingo',2.0],
 [['Petrol Tarlası','Oil Field'],['Eski Rafineri','Old Refinery'],[0x2c3440,0xa8805c,0xffd090],0xa08458,0x4c4844,0x3a2c24,[['pump',3,3.6],['silo',2,5],['barrels',2.4,1.3],['generator',1.6,1.6]],'ash',[0x7c6450,0xffa030,'factory',0xffe0b0],'building_h','oiler',2.3],
 [['Şeker Vadisi','Candy Valley'],['Şeker Fabrikası','Candy Factory'],[0x7a70d8,0xf0a0d0,0xffeec8],0xf4b8d4,0xb06a8c,0xd87aa8,[['cupcake',3,2.6],['ice_cream',3,3.4],['donut',2,1.2],['cake',1.4,2.2]],'leaf',[0xc87aa0,0x70e0d0,'market',0xfff0f8],'cake','candy',2.1],
 [['Kasırga Ovası','Tornado Plains'],['Çiftlik Ambarı','Farm Barn'],[0x2a3830,0x84907c,0xe8dca0],0xa8a050,0x6c6450,0x74582c,[['windmill',1.4,7],['tree_oak',2.4,4.2],['fence',4,1],['tractor',.9,2.1],['bush_large',2,.8]],'rain',[0x945c44,0xe8c050,'factory',0xfff0c0],'building_c','farmer',2.6],
 [['Neon Şehir','Neon City'],['Karanlık Gökdelen','Dark Skyscraper'],[0x0c0a24,0x4a2080,0xff50a0],0x3c3a58,0x2c2a40,0x28204c,[['neon',3,4],['skyscraper_a',1.4,13],['skyscraper_b',1.2,18],['building_f',1.4,9],['lamp',2.4,3.6]],'rain',[0x4c4888,0x40f0ff,'lab',0xe0e0ff],'skyscraper_b','ninja',1.9],
 [['Çöplük Dağı','Junk Mountain'],['Hurda Presi','Scrap Press'],[0x38402c,0x9a9060,0xf0e0a0],0x8c7c58,0x5c5448,0x64482c,[['container',2,3],['taxi',1.6,1.5],['suv',1.6,1.5],['barrels',3,1.4],['tractor',.7,2]],'dust',[0x7c7058,0xd86a30,'market',0xfff0c8],'garbage_truck','junk',2.8],
 [['Kumtaşı Kanyonu','Sandstone Canyon'],['Haydut İni','Bandit Den'],[0x2c4c80,0xe88a50,0xffd090],0xd88850,0x8c5c44,0xb8582c,[['rock_tall',5,6],['cactus',3,2.4],['rock_large',2,1.4],['tent',.8,2]],'dust',[0xa86444,0xffd050,'mine',0xffe0b0],'building_e','bandit',3.0],
 [['Hayalet Orman','Phantom Forest'],['Terk Edilmiş Okul','Abandoned School'],[0x0c1c24,0x2c6068,0x90d8b8],0x3c5450,0x3c4446,0x2c3c40,[['deadtree',5,3.6],['tree_dark',2.4,4.6],['grave',1.4,1.3],['stump',1,.7]],'spore',[0x4c7470,0x80ffc8,'hospital',0xd8fff0],'building_g','phantom',2.4],
 [['Meteor Krateri','Meteor Crater'],['Gözlemevi','Observatory'],[0x100c28,0x503c78,0xf09070],0x7c6470,0x544858,0x583c50,[['meteor',4,2.2],['rock_tall',2,4],['satellite_dish',1.4,3],['crystal',1.6,1.6]],'ember',[0x64507c,0xff8050,'lab',0xffe0d8],'satellite_dish','alien',3.0],
 [['Askerî Bölge','Military Zone'],['Cephanelik','Armory'],[0x2c3c40,0x8c9870,0xe8e0a8],0x7c8050,0x545448,0x585030,[['turret',2.4,2.2],['tent',2,2.2],['hangar',.6,4.6],['container',1.6,2.8],['lamp',1.4,3.4],['tree_fat',1.6,4]],'ash',[0x64704c,0xe0b030,'station',0xfff4d0],'hangar','general',2.3],
 [['Fırtına Burnu','Storm Cape'],['Deniz Feneri','Lighthouse'],[0x101c30,0x3c5c80,0xa8c0d0],0x647478,0x48525c,0x3c4854,[['lighthouse',.8,10],['rock_large',3,1.6],['rock_tall',2.4,3.6],['lamp',1.4,3.4],['container',1,2.8]],'rain',[0x4c6884,0xffe060,'station',0xe8f4ff],'lighthouse','kraken',2.7],
 [['Uzay Üssü','Space Base'],['Fırlatma Rampası','Launch Pad'],[0x04040c,0x141c3c,0x6878b0],0xa8a8b4,0x5c5e6c,0x6c6c7c,[['rocketp',1.4,9],['satellite_dish',2,3.4],['hangar',.8,4.4],['generator_large',2,1.6],['meteor',1.4,1.4]],'spore',[0x707890,0x50c8ff,'lab',0xf0f8ff],'satellite_dish','cosmos',2.6],
 [['Cehennem Kapısı','Hell Gate'],['Kemik Kalesi','Bone Keep'],[0x100406,0x7c1010,0xffa030],0x442c2c,0x34242a,0xb83010,[['lavarock',4,2.2],['obelisk',2.4,5],['deadtree',2,3],['column_broken',2,2.6],['rock_tall',2,4.6]],'ash',[0x6c3430,0xff5010,'factory',0xffc090],'obelisk','bone',3.1],
 [['Son Depo','The Last Depot'],['Ana Depo','Main Depot'],[0x0c1424,0x50406c,0xffc070],0x6c6460,0x3c3a40,0x443c40,[['silo',3,5.4],['container',2.4,3],['turret',1.6,2.4],['pump',1.2,3.6],['lamp',2.4,3.6],['barrels',2,1.4],['neon',.8,4]],'ember',[0x6c6878,0xffc62e,'station',0xfff0d0],'silo','final',2.9]];
 const M=[{walker:2,runner:3,dog:3,boomer:2,spitter:2},{walker:3,spitter:4,crawler:3,boomer:3,flyer:1},{skel:4,runner:3,armor:3,brute:1},{dog:3,armor:2,brute:1,spitter:2,runner:3},{runner:4,boomer:4,flyer:3,crawler:2},{armor:4,boomer:4,brute:2,runner:2}];
 L.forEach((q,k)=>{const i=12+k,[n,b,sky,gr,road,di,pr,amb,th,bl,boss,amp]=q,key='g'+i,nt=sky[0]<0x181818||(sky[0]>>16)<0x18;
  REG.push({n,b,dist:Math.round((1480+k*66)/10)*10,seed:200+k*17,amp,mul:Math.round(56*Math.pow(1.17,k+1)),sky,fog:mixc(sky[1],sky[2],.45),fogR:[24,105],gr,gr2:mixc(gr,0,.2),road,dirt:[di,mixc(di,0,.28),mixc(di,0,.55)],sun:[mixc(sky[2],0xffffff,.4),2.7,[-9,13,9]],hemi:[mixc(sky[2],0xffffff,.6),mixc(gr,0,.35),nt?1.85:1.7],mt:[mixc(sky[1],0,.35),mixc(sky[1],sky[2],.18)],city:/Neon|Askerî/.test(n[0])?1:0,props:pr.map(p=>p.slice()),hp_:1,amb,wall:key,bl,boss,bhp:Math.round(62000*Math.pow(1.17,k+1)),mix:M[k%6]});
  TH0[key]=th})}
const TH0={};
const FW=i=>6+Math.min(5,Math.floor(i/5)); // bölge -> binasından parçası çıkan silah
const REG=[
 {n:['Kızıl Çöl','Red Desert'],b:['Terk Edilmiş Market','Abandoned Market'],dist:460,seed:11,amp:1.0,mul:1,sky:[0x3d5a86,0xe59a5c,0xffdca0],fog:0xe8a870,fogR:[45,150],gr:0xd19a5b,gr2:0xb87b45,road:0x6d5f58,dirt:[0x9c6238,0x7c4a2c,0x57331f],sun:[0xffe0b0,2.9,[-9,14,9]],hemi:[0xffe6c8,0x9a6a44,1.7],mt:[0xc07a4e,0xd99a68],
  props:[['cactus',3,2.2],['rock_large',2,2.6],['rock_small',3,3],['rock_tall',1.4,4],['stump',.7,3],['building_e',.35,4.5],['fence',.6,3]],amb:'dust',wall:'market',boss:'butcher',mix:{walker:4,runner:3}},
 {n:['Hayalet Kasaba','Ghost Town'],b:['Eski Hastane','Old Hospital'],dist:620,seed:23,amp:1.35,mul:1.9,sky:[0x22405a,0x5f8f8c,0xd8d29a],fog:0x86a89a,fogR:[35,130],gr:0x7f8a52,gr2:0x66734a,road:0x54565a,dirt:[0x6b5a3c,0x54452f,0x3b3022],sun:[0xfff0c8,2.5,[-8,14,9]],hemi:[0xd8ecdf,0x5c5c40,1.7],mt:[0x55776f,0x739489],
  props:[['building_a',1.6,5],['building_b',1.4,5],['building_d',1.3,5],['building_g',1.2,5],['tree_dark',2.4,3],['fence',1,3],['barrels',.5,2.4],['rock_small',1,2.4]],amb:'leaf',wall:'hospital',boss:'surgeon',mix:{walker:4,runner:3,spitter:2,boomer:1}},
 {n:['Güz Ormanı','Autumn Woods'],b:['Kereste Fabrikası','Lumber Factory'],dist:780,seed:37,amp:1.8,mul:3.4,sky:[0x31456b,0xc98058,0xf6cf8c],fog:0xcf9468,fogR:[32,120],gr:0xa8783a,gr2:0x8a5c2c,road:0x5d5048,dirt:[0x6a4426,0x50331d,0x372314],sun:[0xffd9a0,2.7,[-9,12,9]],hemi:[0xffe0c0,0x6a4828,1.65],mt:[0x8a5038,0xa96e4c],
  props:[['tree_autumn',5,3.4],['tree_pine',2,4],['log',1,2.4],['stump',1.2,3],['tent',.3,3],['campfire',.3,3],['rock_large',.8,2.4]],amb:'leaf',wall:'factory',boss:'lumber',mix:{walker:3,runner:3,spitter:2,boomer:2,brute:1}},
 {n:['Beyaz Geçit','White Pass'],b:['Dağ Karakolu','Mountain Station'],dist:940,seed:51,amp:2.2,mul:6,sky:[0x27406e,0x7fa3c8,0xe6eff8],fog:0xb4cbe0,fogR:[28,110],gr:0xe9f1f8,gr2:0xc9d9e8,road:0x77828f,dirt:[0x8296ab,0x64788e,0x475868],sun:[0xf6fbff,2.5,[-9,14,9]],hemi:[0xe8f3ff,0x7888a0,1.7],mt:[0x8ba6c4,0xaec4da],
  props:[['tree_pine',5,4],['rock_tall',1,3.5],['rock_small',2,3],['satellite_dish',.4,4],['hangar',.25,3.4],['generator_large',.4,2.4]],amb:'snow',wall:'station',boss:'yeti',mix:{walker:3,runner:3,spitter:2,boomer:2,brute:2}},
 {n:['Yanan Şehir','Burning City'],b:['Karanlık Laboratuvar','Dark Laboratory'],dist:1100,seed:77,amp:1.9,mul:10,sky:[0x1a1024,0x7a2430,0xff8a3c],fog:0x6e2c30,fogR:[28,115],gr:0x4c3f42,gr2:0x3a3034,road:0x37343a,dirt:[0x4a3434,0x362628,0x23191c],sun:[0xffb080,2.6,[-9,13,9]],hemi:[0xffc0a0,0x4a3038,1.7],mt:[0x4a1e2c,0x702a30],
  props:[['skyscraper_a',1.6,4.6],['skyscraper_b',1.4,4.6],['building_f',2,5],['building_h',1.6,5],['barrels',1,2.4],['rock_small',1.4,2.6],['generator',.5,3]],amb:'ash',wall:'lab',boss:'prime',mix:{walker:2,runner:4,spitter:2,boomer:2,brute:2}},
 {n:['Zehirli Bataklık','Toxic Swamp'],b:['Batık Fabrika','Sunken Factory'],dist:1150,seed:91,amp:2.0,mul:13,sky:[0x1f3a34,0x5f7f4a,0xc6cf7a],fog:0x7f9560,fogR:[22,95],gr:0x5d7038,gr2:0x4a5c30,road:0x4e4a40,dirt:[0x4c4a2a,0x3a3a22,0x28291a],sun:[0xf2ffc0,2.3,[-8,14,9]],hemi:[0xd8efc0,0x4c5838,1.7],mt:[0x3f5a44,0x5c7650],
  props:[['deadtree',3.4,2.6],['tree_dark',2,3.2],['log',1.4,2.4],['stump',1.4,3],['rock_small',1,2.4],['silo',.4,1.4]],amb:'rain',wall:'swamp',bl:'building_c',boss:'swamp',mix:{walker:3,runner:3,crawler:3,boomer:2,spitter:2,armor:1}},
 {n:['Paslı Liman','Rusty Harbor'],b:['Konteyner Deposu','Container Depot'],dist:1200,seed:103,amp:1.7,mul:17,sky:[0x1c3350,0x4f86a0,0xf0c49a],fog:0x8aa6b0,fogR:[26,110],gr:0x8a8272,gr2:0x6e6a60,road:0x4c5058,dirt:[0x5c5a56,0x46464a,0x303238],sun:[0xffe0b8,2.6,[-9,12,9]],hemi:[0xdcecff,0x5c5850,1.7],mt:[0x3f6278,0x628a9c],
  props:[['container',4,1.5],['hangar',.4,3.4],['barrels',1.6,2.4],['generator',1,3],['silo',1,1.6],['lamp',1.2,1.5]],amb:'rain',wall:'harbor',bl:'hangar',boss:'captain',mix:{walker:2,runner:4,armor:3,boomer:2,spitter:2,brute:1}},
 {n:['Mezarlık Vadisi','Graveyard Valley'],b:['Lanetli Köşk','Cursed Manor'],dist:1250,seed:117,amp:2.3,mul:22,sky:[0x120f2a,0x4a3570,0xc08ab0],fog:0x5a4478,fogR:[22,95],gr:0x4f5148,gr2:0x3e3f42,road:0x45404c,dirt:[0x443a4c,0x32293a,0x221b2a],sun:[0xd8c8ff,2.5,[-8,14,9]],hemi:[0xcfc0ff,0x4a4458,1.8],mt:[0x352a56,0x54427a],
  props:[['grave',5,1.5],['deadtree',2.4,2.8],['pumpkin',1.2,3.4],['fence',1.6,3],['rock_tall',.6,3]],amb:'spore',wall:'manor',bl:'building_g',boss:'reaper',mix:{walker:3,crawler:4,flyer:2,armor:2,boomer:2,brute:1}},
 {n:['Kristal Maden','Crystal Mine'],b:['Derin Ocak','Deep Shaft'],dist:1300,seed:131,amp:2.6,mul:28,sky:[0x16283e,0x3f6f8e,0xe8a878],fog:0x74707e,fogR:[24,100],gr:0x9a6a4c,gr2:0x7a5340,road:0x54443e,dirt:[0x7a4c38,0x59362a,0x3a231d],sun:[0xffd8b8,2.6,[-9,13,9]],hemi:[0xe0e8ff,0x6a4c40,1.7],mt:[0x6a4a4c,0x8c6458],
  props:[['crystal',3.4,1.7],['rock_tall',3,4],['rock_large',1.6,3],['rock_small',2,3],['generator_large',.6,2.6],['lamp',.7,1.5]],amb:'spore',wall:'mine',bl:'generator_large',boss:'golem',mix:{walker:2,runner:3,armor:3,crawler:2,boomer:2,brute:2}},
 {n:['Radyasyon Bölgesi','Radiation Zone'],b:['Nükleer Santral','Nuclear Plant'],dist:1350,seed:149,amp:2.1,mul:35,sky:[0x14251c,0x4f7a30,0xe0f07a],fog:0x86a050,fogR:[22,92],gr:0x6a6a3c,gr2:0x55562f,road:0x45463e,dirt:[0x4e4c30,0x3a3a26,0x28281c],sun:[0xf0ffb0,2.4,[-8,14,9]],hemi:[0xe4ffb8,0x50543a,1.75],mt:[0x3a5a30,0x587a3c],city:1,
  props:[['silo',2.2,2],['barrels',3,2.6],['deadtree',2,2.4],['container',1.2,1.4],['building_h',1,5],['satellite_dish',.7,3.4]],amb:'spore',wall:'plant',bl:'building_h',boss:'mutant',mix:{walker:2,runner:3,spitter:3,boomer:4,armor:2,brute:2,flyer:1}},
 {n:['Lav Geçidi','Lava Pass'],b:['Kor Kalesi','Ember Keep'],dist:1420,seed:163,amp:2.8,mul:44,sky:[0x160a10,0x6a1c1c,0xff7a30],fog:0x5c2420,fogR:[22,95],gr:0x3c3032,gr2:0x2c2426,road:0x4a3c3a,dirt:[0x5a2a1e,0x8a2f14,0xd8541a],sun:[0xffa870,2.8,[-9,12,9]],hemi:[0xffb898,0x5a2c28,1.8],mt:[0x3a141a,0x5e2222],
  props:[['rock_tall',4,4.4],['rock_large',2,3],['lavarock',3,1.7],['deadtree',1.4,2.4],['rock_small',2,3]],amb:'ash',wall:'keep',bl:'building_f',boss:'inferno',mix:{runner:4,crawler:3,boomer:3,armor:2,flyer:2,brute:2}},
 {n:['Kıyamet Üssü','Doomsday Base'],b:['Son Sığınak','The Last Bunker'],dist:1550,seed:181,amp:2.4,mul:56,sky:[0x0c1018,0x343c50,0xd8604a],fog:0x4a4450,fogR:[24,105],gr:0x565a60,gr2:0x44474e,road:0x36383e,dirt:[0x44444c,0x32323a,0x212128],sun:[0xffc8b0,2.7,[-9,13,9]],hemi:[0xd8dcf0,0x484850,1.75],mt:[0x262a3a,0x3e3f52],city:1,
  props:[['container',2,1.6],['hangar',.5,3.6],['turret',1.6,3],['silo',1.2,2],['satellite_dish',1,3.6],['lamp',2,1.6],['generator_large',1,3]],amb:'ash',wall:'bunker',bl:'satellite_dish',boss:'titan',mix:{walker:1,runner:3,crawler:2,armor:4,boomer:2,spitter:2,flyer:2,brute:3}}
];
// bölge gücü: ilk 5 bölge dik, sonrası daha yumuşak artar
MOREREG();
REG.forEach((r,i)=>r.p=i<5?i:i<12?4+(i-4)*.5:7.5+(i-11)*.28);
// zorluk çarpanları, bot denemeleriyle bölge bölge ayarlandı
// yd yol hasarı, yf yakıt tüketimi, yz yol zombisi canı · bd bina hasarı, bh düşman canı, bb patron canı, bn kalabalık · be bina parası (yolun gerisinde kalmasın)
{const YD=[1.08,1.08,1,1,1,1.15,1.3,1.3,1.15,.9,1.25,1.35,1.3,1.3,1.75,1.65,1.2,1,1.45,1.12,1.6,1.4,1.6,1.6,1.6,1.6,1.6,1.5,1.6,1.6],
 BD=[1.3,1.5,1.55,1.55,1.4,1.6,1.45,1.4,1.4,1.4,1.3,1.2,1.65,1.65,1.22,1.25,1.65,1.55,1.5,1.5,1.2,1,1.6,1.3,1.4,1.4,1.4,1.5,1.4,1.5],EZ={11:1.2,14:1.2,15:1.2,21:1,23:1.2};
REG.forEach((r,i)=>{const e=clamp(i/5,0,1);Object.assign(r,{be:1+.8*clamp((i-3)/4,0,1),yd:YD[i],yf:i<5?1.02:1.12,yz:1.05+.2*e,bd:BD[i],bh:EZ[i]||1.2+.15*e,bb:1.4+.3*e,bn:i==21?1.05:1.12+.1*e});
// ucuzlayan yükseltmelerin karşılığı: 6. bölgeden sonra düşmanlar biraz daha güçlü
if(i>4){const y=i==10||i==17?1.1:1.25,b=i==6||i==26||i==11?1.08:1.2;r.yd*=y;r.yz*=1.15;r.bh*=b+.08;r.bb*=1.3;r.bd*=b}
// robot, nitro ve evcil gücünün karşılığı
r.yd*=i?1.42+.38*clamp((i-3)/6,0,1):1.15;r.yz*=1.1;if(i){const e=i>=10;r.bh*=e?1.16:1.06;r.bb*=e?1.2:1.08;r.bd*=e?1.08:1.03}})}
/* ---------- yenilikler: en yeni en üstte, v = sürüm x10 ---------- */
const D1=['1 Ocak','January 1'],D31=['31 Aralık','December 31'];
const NEWS=[
 {v:19,d:D1,i:'gauge',t:['Zırhlı gösterge','Armored dashboard'],l:[['Gaz ve fren gerçek metal pedal oldu','Gas and brake are real metal pedals now'],['Can, yakıt ve nitro ışıklı zırh panelinde','Health, fuel and nitro on a lit armor panel'],['Canın azalınca panel kırmızı yanıp sönüyor','The panel flashes red when health runs low'],['Nitro düğmesi gazın üstüne geçti','The nitro button moved above the gas']]},
 {v:18,d:D1,i:'sparkle',t:['Ana ekran yenilendi','Fresh home screen'],l:[['Ana ekran sadeleşti, düğmeler tek sırada toplandı','Cleaner home screen with all buttons in one row'],['Günlük, haftalık ve başarılar tek "Görevler" düğmesinde','Daily, weekly and awards now share one Missions button'],['Tüm güncellemeleri buradan okuyabilirsin','Read about every update right here']]},
 {v:17,d:D1,i:'paw-print',t:['Evcil dengesi','Pet balance'],l:[['Evciller 10. bölgenin patronunu yenince açılıyor','Pets unlock after the region 10 boss'],['Besleme fiyatı silah yükseltmeleriyle eşitlendi','Feeding now costs about as much as weapon upgrades'],['Seviye sınırı yeni bölge açtıkça artıyor','The level cap rises as you open regions']]},
 {v:16,d:D1,i:'robot',t:['Robot, yol ayrımı ve evciller','Robot, forks and pets'],l:[['Araban 8 saniyeliğine dev robota dönüşüyor','Your car turns into a giant robot for 8 seconds'],['Yol ayrımında üst ya da alt yolu sen seçiyorsun','Pick the high road or the low road'],['5 rastgele olay: kum fırtınası, gece baskını, meteor, düşük yerçekimi, altın yağmuru','5 random events: sandstorm, night raid, meteors, low gravity, gold rain'],['Yumurtadan çıkan 6 zombi evcil','6 zombie pets that hatch from eggs']]},
 {v:15,d:D1,i:'rocket-launch',t:['Nitro ve ucuz fiyatlar','Nitro and lower prices'],l:[['Yolda toplanan nitro tüpleri','Nitro bottles to grab on the road'],['Market ve yükseltmeler ucuzladı','Cheaper market and upgrades'],['Yeni sürüm kendiliğinden geliyor','New versions install themselves']]},
 {v:14,d:D31,i:'coins',t:['Ekonomi düzeldi','Economy fix'],l:[['Yüksek kademe yükseltmeler ucuzladı','High level upgrades cost less'],['Yeni araba ve silahta yetişme indirimi: yarı fiyat','Catch-up discount: half price on new cars and weapons']]},
 {v:13,d:D31,i:'skull',t:['Daha zor bölümler','Tougher regions'],l:[['Zombiler, binalar ve patronlar güçlendi','Stronger zombies, buildings and bosses']]},
 {v:12,d:D31,i:'device-mobile',t:['Uygulama gibi oyna','Play it like an app'],l:[['Ana ekrana ekleme ve internetsiz oynama','Add to home screen and play offline']]},
 {v:10,d:['30 Aralık','December 30'],i:'flag-checkered',t:['Son Depo yayında','Last Depot is out'],l:[['30 bölge, 8 araba, 12 silah','30 regions, 8 cars, 12 weapons']]}];
/* ---------- araçlar ---------- */
const CARD=[
 {m:'sedan',n:['Emektar','Old Faithful'],s:1.35,pw:9.6,vm:15.5,fuel:10.5,hp:80,lv:1,c:0,t:1,tr:'eco',i:'gas-pump',d:['Az yakar: depo %15 geç biter','Fuel lasts 15% longer']},
 {m:'truck',n:['Kamyonet','Pickup'],s:1.35,pw:10.8,vm:15.8,fuel:12,hp:115,lv:2,c:700,t:1.15,tr:'loot',i:'coins',d:['Kasası dolar: +%30 para','+30% cash on the road']},
 {m:'van',n:['Demir Minibüs','Iron Van'],s:1.4,pw:11,vm:16,fuel:13,hp:190,lv:5,c:6500,t:1.45,tr:'shock',i:'lightning',d:['Elektrikli: yapışan zombiyi çarpar','Shocks zombies that grab on']},
 {m:'garbage_truck',n:['Öğütücü','The Grinder'],s:1.35,pw:12.6,vm:16.4,fuel:14,hp:260,lv:10,c:110000,t:1.9,tr:'grind',i:'gear',d:['Ezdikçe tamir olur, az yavaşlar','Repairs as it crushes, barely slows']},
 {m:'firetruck',n:['Kızıl Dev','Red Giant'],s:1.35,pw:13.6,vm:17.4,fuel:16,hp:320,lv:13,c:380000,t:2.2,tr:'tank',i:'fire',d:['Patlamalardan hasar almaz','Immune to explosions']},
 {m:'hatchback_sports',n:['Rüzgâr','Gale'],s:1.3,pw:12.8,vm:20,fuel:11,hp:85,lv:4,c:2800,t:1.3,tr:'rush',i:'rocket-launch',d:['Çok hızlı, her ezişte nitro dolar','Very fast, kills refill nitro']},
 {m:'police_car',n:['Devriye','Patrol'],s:1.35,pw:12,vm:18.4,fuel:13,hp:150,lv:7,c:19000,t:1.6,tr:'duo',i:'crosshair',d:['Hazır taret, çift mermi atar','Built-in turret, double shots']},
 {m:'ambulance',n:['Siren','Siren'],s:1.35,pw:12,vm:16.8,fuel:15,hp:200,lv:8,c:42000,t:1.75,tr:'heal',i:'first-aid-kit',d:['Yolda kendini tamir eder','Repairs itself on the move']}
];
// yeni araç hazır parçalarla gelir, yeni silah en iyi silahının 3 kademe gerisinden başlar
const CST=[0,0,2,5,8,1,3,4];
const newCar=i=>Object.fromEntries(CUP.map(u=>[u.k,CST[i]]).filter(a=>a[1]));
const newWpn=()=>Math.max(1,Math.max(...Object.values(S.wpns))-3);
const CORD=[0,1,5,2,6,7,3,4]; // marketteki sıra
const UMAX=18,WMAX=30,HMAX=25;
const CUP=[
 {k:'eng',i:'engine',n:['Motor','Engine'],d:['Son hız','Top speed'],c:60},
 {k:'gear',i:'gear-six',n:['Şanzıman','Gearbox'],d:['Hızlanma ve yokuş','Acceleration, hills'],c:55},
 {k:'tire',i:'tire',n:['Lastik','Tires'],d:['Tutunma, denge','Grip, balance'],c:40},
 {k:'gun',i:'crosshair',n:['Taret','Turret'],d:['Kendi ateş eder','Fires by itself'],c:85},
 {k:'nit',i:'rocket-launch',n:['Nitro','Nitro'],d:['Ani güç','Burst of power'],c:70},
 {k:'wt',i:'barbell',n:['Ağırlık','Weight'],d:['Dayanıklılık','Toughness'],c:55},
 {k:'arm',i:'shield-chevron',n:['Testere','Saw blade'],d:['Ezme gücü, zırh','Crush power, armor'],c:60},
 {k:'fuel',i:'gas-pump',n:['Depo','Fuel tank'],d:['Daha uzak yol','Longer range'],c:50}
];
// yetişme indirimi: başka araçta ya da silahta zaten çıktığın kademeye kadar yarı fiyat
const carOld=(u,l)=>Object.values(S.cars).some(c=>(c[CUP[u].k]||0)>l),wpnOld=l=>Object.values(S.wpns).some(x=>x>l);
const grow=(a,b,k,l)=>Math.pow(a,Math.min(l,k))*Math.pow(b,Math.max(0,l-k));
const upCost=(car,u,l)=>Math.round(CUP[u].c*.9*grow(1.78,1.69,8,l)*CARD[car].t*(carOld(u,l)?.5:1)/5)*5;
/* ---------- silahlar ---------- */
const WPN=[
 {m:'blaster_b',n:['Tabanca','Pistol'],s:'pistol',dmg:11,rate:3.2,sp:.04,v:30,star:0,lv:1,sc:.95},
 {m:'blaster_h',n:['Pompalı','Shotgun'],s:'shotgun',dmg:8,rate:1.35,sp:.2,n_:6,v:27,rng:9,kb:7,star:9,lv:2,sc:1},
 {m:'blaster_d',n:['Taramalı','Rifle'],s:'rifle',dmg:8,rate:7.5,sp:.09,v:34,star:19,lv:4,sc:1},
 {m:'blaster_e',n:['Keskin Nişancı','Sniper'],s:'sniper',dmg:62,rate:1.15,sp:0,v:60,pierce:3,star:32,lv:6,sc:.95},
 {m:'blaster_q',n:['Roketatar','Rocket launcher'],s:'rocket',dmg:58,rate:1.25,sp:.01,v:25,boom:2.7,star:47,lv:9,sc:1.15},
 {m:'blaster_p',n:['Plazma','Plasma'],s:'laser',dmg:19,rate:6.5,sp:.05,v:38,pierce:1,plasma:1,star:65,lv:12,sc:1.05},
 // yalnızca binalardan çıkan parçalarla yapılır
 {m:'blaster_c',n:['Testere Atar','Saw Launcher'],s:'metal2',dmg:21,rate:2.1,sp:.03,v:21,pierce:99,bounce:5,frag:14,sc:1.1,i:'gear',d:['Seken testere, herkesi biçer','Bouncing saw that cuts through all']},
 {m:'blaster_m',n:['Alev Makinesi','Flamethrower'],s:'rocket',dmg:6.5,rate:13,sp:.16,v:14,rng:6.5,pierce:9,flame:1,frag:18,sc:1.05,i:'fire',d:['Yakın mesafede herkesi yakar','Burns everything up close']},
 {m:'blaster_i',n:['Şimşek Tüfeği','Arc Rifle'],s:'zap',dmg:21,rate:3.8,sp:.03,v:44,arc:3,frag:22,sc:1.15,i:'lightning',d:['Vurduğu yerden 3 düşmana sıçrar','Jumps to 3 more enemies']},
 {m:'blaster_a',n:['Buz Topu','Frost Cannon'],s:'laser',dmg:44,rate:2.3,sp:.02,v:26,ice:1,frag:27,sc:1,i:'snowflake',d:['Çevresini dondurup yavaşlatır','Freezes and slows an area']},
 {m:'blaster_g',n:['Arı Kovanı','Hornet Nest'],s:'rocket',dmg:26,rate:1.5,sp:.55,v:15,n_:4,rng:16,boom:1.5,home:1,frag:32,sc:1.05,i:'rocket-launch',d:['4 güdümlü füze birden','4 homing rockets at once']},
 {m:'blaster_o',n:['Kara Delik','Black Hole'],s:'laser',dmg:46,rate:1,sp:0,v:15,hole:1,frag:40,sc:1.2,i:'circle-notch',d:['Düşmanları içine çekip ezer','Pulls enemies in and crushes them']}
];
const WB=[125,255,500,950,1650,2600,500,900,1500,2200,2900,3800];
const wpnUp=(w,l)=>{const k=wpnOld(l)?.5:1;return{c:Math.round(WB[w]*.75*grow(1.35,1.3,14,l-1)*k/5)*5,p:Math.max(1,Math.round((2.4+Math.min(w,6)*1.2)*grow(1.15,1.075,12,l-1)*k))}};
const HUP=[
 {k:'hp',i:'heart',n:['Can','Health'],d:l=>T(`+${l*15} can`,`+${l*15} health`),c:80},
 {k:'dmg',i:'sword',n:['Güç','Power'],d:l=>T(`+%${l*8} hasar`,`+${l*8}% damage`),c:110},
 {k:'arm',i:'shield',n:['Zırh','Armor'],d:l=>T(`-%${Math.round(100-100*Math.pow(.95,l))} alınan hasar`,`-${Math.round(100-100*Math.pow(.95,l))}% damage taken`),c:95},
 {k:'luck',i:'star',n:['Şans','Luck'],d:l=>T(`+%${l*3} kritik, nadir güçler`,`+${l*3}% crit, rarer powers`),c:120}
];
const heroUp=(h,l)=>Math.round(HUP[h].c*grow(1.49,1.42,15,l)/5)*5;
/* ---------- güçler (her binada sıfırlanır) ---------- */
const PW=[
 {k:'dmg',i:'sword',r:0,x:5,n:['Ağır Mermi','Heavy Rounds'],d:['+%20 hasar','+20% damage'],f:p=>p.dmg*=1.2},
 {k:'rate',i:'lightning',r:0,x:5,n:['Hızlı Tetik','Quick Trigger'],d:['+%18 atış hızı','+18% fire rate'],f:p=>p.rate*=1.18},
 {k:'crit',i:'target',r:0,x:4,n:['Keskin Göz','Sharp Eye'],d:['+%12 kritik şansı','+12% crit chance'],f:p=>p.crit+=.12},
 {k:'hp',i:'heart',r:0,x:4,n:['Sağlam Bünye','Tough Body'],d:['+25 can ve iyileşme','+25 health and heal'],f:p=>{p.mhp+=25;p.heal(35)}},
 {k:'arm',i:'shield',r:0,x:4,n:['Hurda Zırh','Scrap Armor'],d:['Alınan hasar -%13','Take 13% less damage'],f:p=>p.arm*=.87},
 {k:'spd',i:'person-simple-run',r:0,x:3,n:['Çevik Ayak','Light Feet'],d:['+%12 koşu hızı','+12% move speed'],f:p=>p.spd*=1.12},
 {k:'gold',i:'coins',r:0,x:3,n:['Hurdacı','Scavenger'],d:['+%30 para','+30% cash'],f:p=>p.gold+=.3},
 {k:'kb',i:'wind',r:0,x:2,n:['Tokat','Knockback'],d:['Mermiler düşmanı iter','Bullets push enemies'],f:p=>p.kb+=4},
 {k:'nade',i:'bomb',r:0,x:3,n:['Bombacı','Bomber'],d:['El bombası daha güçlü ve sık','Stronger, faster grenades'],f:p=>{p.nd*=1.5;p.ncd*=.75}},
 {k:'multi',i:'arrows-split',r:1,x:3,n:['Çatal Atış','Split Shot'],d:['+1 mermi','+1 bullet'],f:p=>p.multi++},
 {k:'pierce',i:'arrow-line-right',r:1,x:3,n:['Delici','Piercing'],d:['Mermi +1 düşmanı deler','Bullets pierce +1 enemy'],f:p=>p.pierce++},
 {k:'fire',i:'fire',r:1,x:3,n:['Yakıcı Mermi','Fire Rounds'],d:['Düşmanları yakar','Sets enemies on fire'],f:p=>p.fire++},
 {k:'ice',i:'snowflake',r:1,x:2,n:['Dondurucu','Frostbite'],d:['Düşmanları yavaşlatır','Slows enemies'],f:p=>p.ice++},
 {k:'zap',i:'graph',r:1,x:3,n:['Zincir Şimşek','Chain Lightning'],d:['Vuruşlar yakına sıçrar','Hits jump to nearby enemies'],f:p=>p.zap++},
 {k:'vamp',i:'drop',r:1,x:3,n:['Kan Emici','Lifesteal'],d:['Her öldürme can verir','Kills restore health'],f:p=>p.vamp+=1.5},
 {k:'jump',i:'arrow-fat-up',r:1,x:1,n:['Üçlü Zıplama','Triple Jump'],d:['+1 havada zıplama','+1 air jump'],f:p=>p.jumps++},
 {k:'dash',i:'sneaker-move',r:1,x:2,n:['Alev Atılımı','Fire Dash'],d:['Atılım içinden geçtiğini yakar','Dash burns what it passes'],f:p=>{p.dashD+=22;p.dcd*=.85}},
 {k:'saw',i:'circle-notch',r:1,x:3,n:['Dönen Testere','Orbiting Saw'],d:['Etrafında dönen testere','A saw circles around you'],f:p=>p.saws++},
 {k:'exec',i:'skull',r:1,x:1,n:['Son Darbe','Execute'],d:['Canı %18 altındakini bitirir','Finishes enemies under 18% health'],f:p=>p.exec=.18},
 {k:'heavy',i:'medal',r:1,x:2,n:['Dev Avcısı','Giant Slayer'],d:['Devlere ve patrona +%35','+35% to brutes and bosses'],f:p=>p.big+=.35},
 {k:'boom',i:'sparkle',r:2,x:2,n:['Patlayan Mermi','Explosive Rounds'],d:['Mermiler küçük patlama yapar','Bullets cause small blasts'],f:p=>p.boom+=1},
 {k:'drone',i:'robot',r:2,x:2,n:['Yoldaş Dron','Drone Buddy'],d:['Seninle ateş eden dron','A drone that fires with you'],f:p=>p.drones++},
 {k:'rage',i:'heartbeat',r:2,x:1,n:['Öfke','Rage'],d:['Canın yarının altındayken +%60 hasar','+60% damage below half health'],f:p=>p.rage=.6},
 {k:'life',i:'plus-circle',r:2,x:1,n:['İkinci Şans','Second Chance'],d:['Ölünce bir kez dirilirsin','Revive once'],f:p=>p.lives++},
 {k:'time',i:'hourglass',r:2,x:1,n:['Soğukkanlı','Cold Blood'],d:['Atılımdan sonra zaman yavaşlar','Time slows after a dash'],f:p=>p.slow=1},
 {k:'corpse',i:'fire',r:2,x:1,n:['Zincirleme','Chain Reaction'],d:['Ölen düşmanlar patlar','Slain enemies explode'],f:p=>p.corpse=1}
];
const RAR=[['Sıradan','Common','#d9c7a5'],['Nadir','Rare','#5cc8ff'],['Destansı','Epic','#ff7ad9']];
/* ---------- düşmanlar ---------- */
const ET={
 walker:{r:'zombie',h:1.6,hp:36,sp:2.3,dm:16,w:.5,run:'Walk',at:'Punch',goo:0x7bc043,$:3},
 runner:{r:'zombie',h:1.4,hp:25,sp:5.5,dm:14,w:.45,tint:0xffa890,run:'Run_Arms',at:'Punch',goo:0xd0703a,$:4},
 boomer:{r:'zombie',h:1.75,hp:42,sp:3,dm:24,w:.6,tint:0xffd040,fat:1.45,run:'Run',at:'Idle_Attack',goo:0xffb020,boom:1,$:5},
 spitter:{r:'demon_blue',h:1.65,hp:34,sp:1.8,dm:16,w:.55,tint:0xc8ffb0,run:'Walk',at:'Punch',goo:0x9be04a,spit:1,$:5},
 brute:{r:'orc_brute',h:2.5,hp:155,sp:2.1,dm:32,w:.95,run:'Walk',at:'Weapon',goo:0x7bc043,big:1,$:14},
 crawler:{r:'zombie',h:1.45,hp:24,sp:6.4,dm:15,w:.6,tint:0xd0a0ff,run:'Crawl',at:'Punch',goo:0xa060d8,$:6},
 armor:{r:'zombie_grunt',h:1.8,hp:82,sp:2.3,dm:22,w:.6,run:'Walk',at:'Attack',goo:0x7bc043,hv:1,$:9},
 dog:{r:'wolf_cartoon',h:1.15,hp:30,sp:6.6,dm:14,w:.65,run:'Run',at:'Headbutt',goo:0xb03a3a,$:7},
 skel:{r:'skeleton',h:1.75,hp:44,sp:3.2,dm:20,w:.45,run:'Idle',at:'Attack',goo:0xe8e0c8,$:7},
 flyer:{r:'ghost_skull',h:1.35,hp:26,sp:3.8,dm:14,w:.5,run:'Fast_Flying',at:'Headbutt',goo:0x8a5ad0,fly:1,$:5}
};
const BOSS={
 butcher:{r:'orc_brute',h:3.9,hp:1250,n:['Kasap','The Butcher'],tint:0xffd8d0,goo:0x7bc043,mv:['charge','slam','barrels']},
 surgeon:{r:'demon_blue',h:3.7,hp:2400,n:['Başhekim','Head Surgeon'],tint:0xd8ffe8,goo:0x9be04a,mv:['spray','leap','summon']},
 lumber:{r:'orc_brute',h:4.3,hp:3700,n:['Oduncu','The Lumberjack'],tint:0xffb070,goo:0xd0703a,mv:['charge','barrels','slam','summon']},
 yeti:{r:'yeti',h:4.1,hp:6200,n:['Buz Canavarı','Frost Beast'],goo:0x90d8ff,mv:['leap','spray','charge','slam']},
 prime:{r:'demon',h:4.3,hp:10000,n:['Sıfırıncı Hasta','Patient Zero'],goo:0xff4030,mv:['spray','leap','summon','charge','barrels']},
 swamp:{r:'orc_brute',h:4.4,hp:13500,n:['Bataklık Ağası','Swamp Lord'],tint:0x90c070,goo:0x7bc043,mv:['spray','slam','summon','charge']},
 captain:{r:'zombie_grunt',h:4.2,hp:17500,n:['Paslı Kaptan','Rusty Captain'],tint:0xffffff,goo:0x70b0c8,mv:['barrels','charge','slam','spray']},
 reaper:{r:'ghost_skull',h:4,hp:22000,n:['Mezar Bekçisi','Grave Keeper'],tint:0xffffff,goo:0x8a5ad0,mv:['summon','leap','spray','leap']},
 golem:{r:'yeti',h:4.6,hp:28500,n:['Kristal Golem','Crystal Golem'],tint:0x70c8ff,goo:0x60d8ff,mv:['slam','charge','leap','barrels']},
 mutant:{r:'demon_blue',h:4.5,hp:36500,n:['Reaktör Mutantı','Reactor Mutant'],tint:0xb8ff70,goo:0xb0ff40,mv:['spray','spray','leap','summon']},
 inferno:{r:'demon',h:4.7,hp:47000,n:['Kor Efendisi','Ember King'],tint:0xffc080,goo:0xff8020,mv:['charge','spray','slam','leap','summon']},
 titan:{r:'mech',h:3.7,hp:62000,n:['Titan X','Titan X'],tint:0xffffff,goo:0xffb040,mv:['barrels','spray','charge','slam','summon','leap']},
 crab:{r:'alien_big',h:4.2,n:['Sahil Canavarı','Beach Beast'],tint:0xffc0a0,goo:0xff8060,mv:['leap','spray','slam']},
 shroom:{r:'mushroom_king',h:4.4,n:['Mantar Kral','Mushroom King'],goo:0x60b0e0,mv:['summon','slam','spray','leap']},
 pharaoh:{r:'skeleton',h:4.6,n:['Firavun','The Pharaoh'],tint:0xffe090,goo:0xe8d080,mv:['summon','spray','charge']},
 frost:{r:'yeti',h:4.7,n:['Buzul Dev','Glacier Giant'],tint:0xc0e8ff,goo:0x90e0ff,mv:['slam','barrels','leap','charge']},
 flamingo:{r:'mech_heavy',h:3.9,n:['Robo Flamingo','Robo Flamingo'],goo:0xff70c0,mv:['charge','leap','barrels','spray']},
 oiler:{r:'orc_brute',h:4.6,n:['Petrol Ağası','Oil Baron'],tint:0x707078,goo:0x303038,mv:['barrels','barrels','charge','slam']},
 candy:{r:'mushroom_king',h:4.5,n:['Şeker Kraliçe','Candy Queen'],tint:0xffa0d8,goo:0xff90d0,mv:['spray','summon','leap','spray']},
 farmer:{r:'orc_brute',h:4.7,n:['Deli Çiftçi','Mad Farmer'],tint:0xe0c080,goo:0xc09040,mv:['charge','summon','barrels','slam']},
 ninja:{r:'ninja_brute',h:4.2,n:['Neon Ninja','Neon Ninja'],tint:0xb0a0ff,goo:0x40f0ff,mv:['leap','charge','spray','leap']},
 junk:{r:'mech',h:3.9,n:['Hurda Kral','Scrap King'],tint:0xd8a070,goo:0xc08040,mv:['barrels','slam','charge','summon']},
 bandit:{r:'ninja_brute',h:4.4,n:['Haydut Reisi','Bandit Chief'],tint:0xffb070,goo:0xe08040,mv:['charge','barrels','leap','summon']},
 phantom:{r:'ghost_skull',h:4.4,n:['Müdür Hayalet','Phantom Principal'],tint:0x90ffd0,goo:0x80ffc8,mv:['spray','summon','leap','charge']},
 alien:{r:'alien_big',h:4.7,n:['Yıldız Avcısı','Star Hunter'],goo:0xb060ff,mv:['leap','spray','summon','slam']},
 general:{r:'mech',h:4,n:['General Demir','General Iron'],tint:0xa0c080,goo:0xe0b030,mv:['spray','barrels','charge','spray','slam']},
 kraken:{r:'demon_blue',h:4.8,n:['Fırtına Devi','Storm Giant'],tint:0x90c0ff,goo:0x60a0ff,mv:['slam','spray','leap','summon']},
 cosmos:{r:'alien_big',h:4.9,n:['Kozmik İmparator','Cosmic Emperor'],tint:0x90d0ff,goo:0x50c8ff,mv:['spray','leap','barrels','summon','charge']},
 bone:{r:'skeleton',h:5,n:['Kemik Lord','Bone Lord'],tint:0xffa080,goo:0xff6030,mv:['charge','summon','spray','slam','leap']},
 final:{r:'demon',h:5,n:['Zombi İmparatoru','Zombie Emperor'],tint:0xffd060,goo:0xffc62e,mv:['leap','spray','charge','barrels','summon','slam']}
};
const icon=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[n]||''}"/></svg>`;
