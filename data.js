'use strict';
/* ---------- dil ve kayıt ---------- */
const SAVE_KEY='son-depo-1';
const S={lang:null,cash:0,parts:0,reg:0,open:0,arrived:[0],best:[0],won:[0],car:0,cars:{0:{}},wpn:0,wpns:{0:1},hero:{hp:0,dmg:0,arm:0,luck:0},snd:1,mus:1,runs:0,kills:0,combo:0,tut:{},star:0,xp:0,lv:1,st:{},rb:[0],day:null,week:null,ach:{},gift:{d:'',n:0},frag:{},pets:{},pet:null,eggs:1,seen:0,mut:0,isl:{t:0,n:3},chz:{}};
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function load(d){try{const j=d||JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(j)Object.assign(S,j)}catch(e){}}
const T=(a,b)=>S.lang==='en'?b:a;
const N=n=>{n=Math.round(n);return n>=1e9?(n/1e9).toFixed(1)+'B':n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':''+n};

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
 [['Son Depo','The Last Depot'],['Ana Depo','Main Depot'],[0x0c1424,0x50406c,0xffc070],0x6c6460,0x3c3a40,0x443c40,[['silo',3,5.4],['container',2.4,3],['turret',1.6,2.4],['pump',1.2,3.6],['lamp',2.4,3.6],['barrels',2,1.4],['neon',.8,4]],'ember',[0x6c6878,0xffc62e,'station',0xfff0d0],'silo','final',2.9],
 // 2. perde: 31-60
 [['Duvarın Ötesi','Beyond the Wall'],['Sınır Kapısı','Border Gate'],[0x24405c,0x8ab0b8,0xffe8b8],0x9aa468,0x6c6860,0x6e5a3c,[['fence',4,1],['turret',1.6,2.4],['tree_oak',2.4,4.2],['rock_large',2,1.4],['lamp',1.4,3.4]],'dust',[0x7c8a78,0xffb030,'station',0xfff0d0],'hangar','gatekeeper',2.2],
 [['Dinozor Vadisi','Dino Valley'],['Fosil Müzesi','Fossil Museum'],[0x1c4a5c,0x70b078,0xfff0a8],0x6c9a4c,0x7c6848,0x7c5430,[['tree_palm',4,5.2],['tree_fat',3,4.4],['bush_large',3,1.2],['rock_tall',2,4.6],['mushroom_red',1,1.4]],'leaf',[0x8a7448,0x60c868,'mine',0xfff0c0],'building_g','rex',2.5],
 [['Robot Çölü','Robot Desert'],['Robot Fabrikası','Robot Factory'],[0x303c58,0xc8a080,0xffe8c0],0xc8a878,0x6c6460,0x8c6c4c,[['turret_double',2,2.4],['generator_large',1.6,1.8],['satellite_dish',1,3.2],['container',1.6,2.8],['rock_small',2,.9]],'dust',[0x6c7480,0xff6a30,'lab',0xe8f0ff],'generator_large','mecha',2.3],
 [['Sarmaşık Şehir','Overgrown City'],['Çöken Otel','Collapsed Hotel'],[0x1c3c44,0x5c9880,0xe0f0b0],0x5c8450,0x56605a,0x4c5038,[['skyscraper_c',1.3,13],['building_f',1.6,9],['tree_oak',4,4.6],['bush_large',3,1.3],['lamp',1.4,3.4]],'leaf',[0x5c7c68,0xc8f060,'hospital',0xf0ffe0],'skyscraper_c','vine',2.0],
 [['Buzdağı Limanı','Iceberg Port'],['Donmuş Tersane','Frozen Shipyard'],[0x14305c,0x70a8d0,0xf0f8ff],0xdceaf4,0x6c8498,0x5484a8,[['crystal',4,2.4],['container',2.4,2.8],['tree_pine',2,4.6],['silo',1,4.6],['rock_tall',1.6,4]],'snow',[0x5c84a8,0xffa050,'station',0xe8f8ff],'hangar','walrus',2.6],
 [['Hamburger Kenti','Burger Town'],['Dev Mutfak','Giant Kitchen'],[0x5c3c8c,0xf0907c,0xffe8a8],0xe8b868,0x8c5c4c,0xb06c3c,[['burger',3,2.6],['pizza',2,.3],['ice_cream',2,3.2],['donut',2,1.4],['neon',1.4,4]],'ember',[0xc8604c,0xffe060,'market',0xfff4d8],'building_e','chef',2.2],
 [['Ejder Dağı','Dragon Mountain'],['Ejder Yuvası','Dragon Nest'],[0x200c1c,0x8c3440,0xffb868],0x6c5450,0x544448,0x5c302c,[['rock_tall',5,6.5],['lavarock',2.4,2],['deadtree',2,3.4],['column_broken',1.6,2.6]],'ash',[0x7c4440,0xffa030,'factory',0xffd8a0],'obelisk','dragon',3.1],
 [['Batık Şehir','Sunken City'],['Su Altı Metrosu','Flooded Metro'],[0x082438,0x2c7c90,0xa0f0e0],0x4c8080,0x3c5c64,0x2c4c54,[['building_h',1.8,8],['column_broken',3,2.6],['crystal',2,1.8],['rock_large',2,1.5],['container',1.2,2.8]],'rain',[0x3c6c80,0x60ffe0,'station',0xd8fffc],'building_h','squid',2.4],
 [['Kızıl Ay','Crimson Moon'],['Ay Tapınağı','Moon Temple'],[0x14040c,0x6c1830,0xff8070],0x7c4c50,0x503840,0x5c2c38,[['obelisk',2.4,5.4],['column',2.4,3.6],['meteor',2.4,2],['rock_tall',2.4,4.6]],'ember',[0x803848,0xffd080,'mine',0xffd0c8],'obelisk','lunar',2.9],
 [['Gemi Mezarlığı','Ship Graveyard'],['Paslı Tanker','Rusty Tanker'],[0x202c38,0x74888c,0xf0d8a8],0xb89c74,0x5c5854,0x6c4c34,[['container',4,3.2],['barrels',3,1.5],['silo',1.4,5],['generator',1.4,1.6],['hangar',.6,4.4]],'rain',[0x8c5c40,0x50b8d0,'factory',0xfff0d0],'hangar','anchor',2.5],
 [['Gül Bahçesi','Rose Garden'],['Kraliçe Sarayı','Queen Palace'],[0x503078,0xe08cb0,0xffe8d0],0x70a860,0x8c6c78,0x704c4c,[['cupcake',1,2],['tree_fat',4,4.4],['column',2.4,3.6],['bush_large',4,1.3],['mushroom_red',2,1.6]],'leaf',[0xb06080,0xffe0a0,'hospital',0xfff0f4],'building_d','queen',2.3],
 [['Elektrik Ovası','Electric Plains'],['Trafo Merkezi','Power Station'],[0x10183c,0x4860a8,0xf0e878],0x6c7458,0x484c58,0x484434,[['generator_large',2.4,2.2],['lamp',4,4],['turret_double',1.4,2.4],['silo',1.4,4.6],['fence',3,1]],'rain',[0x50608c,0xfff040,'lab',0xf8ffd8],'generator_large','volt',2.6],
 [['Arı Vadisi','Bee Valley'],['Dev Kovan','Giant Hive'],[0x3c68a8,0xf0c868,0xfff4c0],0xc8a840,0x7c6440,0x8c5c24,[['tree_autumn',4,5],['stump',2,1],['mushroom_red',2,2.4],['bush_large',3,1.2],['pumpkin',2,1]],'leaf',[0xc08c30,0xff7030,'factory',0xfff4b8],'building_c','bee',2.4],
 [['Kırık Arena','Broken Arena'],['Eski Stadyum','Old Stadium'],[0x2c2c40,0xa87860,0xffe0a0],0xa88c68,0x6c5c54,0x6c4834,[['column',3,4],['column_broken',3,2.8],['tent',2,2.4],['lamp',2.4,4.2],['turret',1.2,2.4]],'dust',[0x8c6c58,0xf04838,'market',0xfff0c8],'building_b','gladiator',2.7],
 [['Tuz Gölü','Salt Lake'],['Tuz Madeni','Salt Mine'],[0x3c70a0,0xb8d8e0,0xfffaf0],0xf0ece0,0x9c948c,0xc8b8a8,[['crystal_rock',5,1.8],['rock_small',3,1],['cactus',1.6,2.4],['pump',1.2,3.4],['generator',1,1.6]],'dust',[0xa8a0a0,0x40b8e0,'mine',0xffffff],'generator_large','crabking',1.9],
 [['Kara Orman','Black Forest'],['Cadı Kulübesi','Witch Hut'],[0x080c18,0x283850,0x88a0b0],0x2c4038,0x34383c,0x24282c,[['tree_dark',5,5.6],['deadtree',3,4],['pumpkin',2,1.2],['mushroom_red',2,2],['grave',1.4,1.3]],'spore',[0x40485c,0xa070ff,'hospital',0xd8d0ff],'building_g','witch',2.8],
 [['Hava Üssü','Air Base'],['Kontrol Kulesi','Control Tower'],[0x284870,0x8cb8d8,0xfff0d0],0x8c9470,0x50545c,0x605840,[['hangar',1.4,5],['turret_double',2,2.4],['satellite_dish',1.6,3.6],['silo',1.6,5],['lamp',2.4,3.6]],'dust',[0x64788c,0xff5040,'station',0xf0f8ff],'satellite_dish','pilot',2.0],
 [['Altın Şehir','Golden City'],['Kraliyet Hazinesi','Royal Treasury'],[0x3c2860,0xe89850,0xfff0a0],0xe0b050,0x9c7440,0xa86c28,[['obelisk',2,5.6],['column',3,4],['building_d',1.2,7],['tree_palm',2.4,5],['skyscraper_b',.8,14]],'ember',[0xb88838,0x40d8c8,'market',0xfff4c0],'skyscraper_b','midas',2.4],
 [['Volkan Adası','Volcano Island'],['Magma Laboratuvarı','Magma Laboratory'],[0x140810,0x90281c,0xffb040],0x50383c,0x40302f,0xc84818,[['lavarock',5,2.6],['rock_tall',3,6],['tree_palm',1.4,4.6],['generator_large',1,2]],'ash',[0x783028,0xffc040,'lab',0xffd0a0],'building_f','magma',3.2],
 [['Zaman Çatlağı','Time Rift'],['Saat Kulesi','Clock Tower'],[0x1c0c38,0x7c48b0,0x90f0ff],0x6c60a0,0x484468,0x403468,[['crystal',4,2.8],['column_broken',3,3],['ferris',.8,9],['obelisk',1.4,5],['neon',1.4,4]],'spore',[0x6450a0,0x70ffe8,'lab',0xe8e0ff],'building_b','chronos',2.6],
 [['Uzaylı Bozkırı','Alien Steppe'],['Uzaylı Kovanı','Alien Hive'],[0x0c2030,0x30887c,0xd0ff90],0x608850,0x40504c,0x3c5844,[['mushroom_red',4,4.6],['crystal',3,2.4],['meteor',2,2.2],['satellite_dish',1,3.4]],'spore',[0x487c68,0xd060ff,'mine',0xe0ffd0],'satellite_dish','brood',2.7],
 [['Tank Mezarlığı','Tank Graveyard'],['Zırh Atölyesi','Armor Works'],[0x28302c,0x7c8468,0xf0e0b0],0x7c7454,0x4c4c44,0x50442c,[['tank',1.6,2.4],['tank_heavy',1.2,2.8],['turret',1.6,2.4],['barrels',2,1.4],['container',1.4,2.8]],'ash',[0x60684c,0xff8830,'factory',0xfff0c8],'hangar','warlord',2.5],
 [['Kutup Işıkları','Northern Lights'],['Aurora Üssü','Aurora Base'],[0x041828,0x187868,0x90ffc0],0xc8e0ec,0x607c8c,0x48788c,[['tree_pine',5,5.2],['crystal',2.4,2.4],['rock_tall',2,4.4],['satellite_dish',1,3.4]],'snow',[0x3c7890,0x70ffb0,'station',0xe0fff4],'hangar','aurora',2.6],
 [['Gölge Şehir','Shadow City'],['Gölge Kulesi','Shadow Tower'],[0x040408,0x28203c,0xa070b0],0x34303c,0x28262e,0x201c28,[['skyscraper_c',1.8,18],['skyscraper_a',1.6,14],['building_h',1.4,9],['lamp',3,3.6],['deadtree',1.4,3.2]],'rain',[0x403850,0xff4070,'lab',0xe0d0ff],'skyscraper_c','shadow',2.0],
 [['Mercan Koyu','Coral Cove'],['Mercan Mağarası','Coral Cave'],[0x1c5088,0x60c8c8,0xffd0b8],0xf0c8a0,0x94807c,0xd07c64,[['crystal_rock',3,2.2],['tree_palm',4,5],['umbrella',2,2.2],['rock_large',2,1.6],['mushroom_red',2,2]],'ember',[0xc86c68,0x50e0e0,'hospital',0xfff0e8],'building_d','coral',2.2],
 [['Mars Kolonisi','Mars Colony'],['Kırmızı Kubbe','Red Dome'],[0x180c10,0x984830,0xffc890],0xc06840,0x705048,0x8c3c24,[['rocketp',1,9],['rover',2.4,1.4],['silo',2,4.8],['satellite_dish',1.6,3.2],['rock_large',3,1.8]],'dust',[0x905040,0x60d0ff,'station',0xffe8d8],'silo','martian',2.9],
 [['Kristal Ova','Crystal Plains'],['Kristal Saray','Crystal Palace'],[0x1c2068,0x6c90e8,0xffd8f8],0x9ca8e0,0x686c98,0x5c60a8,[['crystal',6,3.4],['crystal_rock',3,2],['column',1.6,4],['obelisk',1.4,5]],'spore',[0x5c68b8,0xff90f0,'mine',0xf0f0ff],'obelisk','prism',2.5],
 [['Kemik Çölü','Bone Desert'],['Titan İskeleti','Titan Skeleton'],[0x2c2028,0xa07860,0xfff0c8],0xd8c8a0,0x80746c,0x94785c,[['column_broken',4,3],['grave',3,1.6],['deadtree',3,3.8],['rock_tall',2.4,6],['cactus',1.6,2.4]],'dust',[0x90806c,0xff6048,'factory',0xfff4d8],'building_f','triceratank',3.0],
 [['Kıyametin Kalbi','Heart of Doom'],['Zombi Yuvası','Zombie Nest'],[0x0c0408,0x6c0c24,0xa0ff50],0x3c3030,0x30282c,0x4c1420,[['lavarock',3,2.6],['deadtree',4,4.4],['obelisk',2,6],['mushroom_red',2,3.4],['grave',2,1.5]],'ash',[0x582830,0x90ff40,'hospital',0xe0ffc0],'building_g','nest',3.2],
 [['Yeni Dünya','New World'],['Son Kale','The Last Citadel'],[0x183058,0xe0906c,0xfff0a8],0x84a868,0x5c5c64,0x5c5040,[['skyscraper_b',1.4,18],['skyscraper_c',1.4,16],['turret_double',2,2.6],['tree_oak',3,4.8],['rocketp',.6,9],['neon',1,4]],'ember',[0x6c7088,0xffd040,'lab',0xfff8e0],'skyscraper_b','emperor',3.0],
 // 3. perde
 [["Mutant Sahili","Mutant Shore"],["Karantina İskelesi","Quarantine Pier"],[0x123a4c,0x3c9c8c,0xe8ffb0],0x9cb468,0x5c6058,0x5c6c3c,[['tree_palm',4,5],['barrels',2,1.5],['container',1.4,2.8],['rock_small',2,.9]],'spore',[0x4a7a70,0xb0ff50,'hospital',0xe8ffd0],'hangar','mutcrab',2.4],
 [["Çürük Orman","Rotten Woods"],["Zehir Serası","Poison Greenhouse"],[0x1c2c18,0x5c7434,0xe0e088],0x586434,0x4c4a3c,0x40381c,[['deadtree',5,4.4],['mushroom_red',3,2.4],['log',2,1],['stump',2,.9]],'spore',[0x5c6c40,0xd0ff40,'lab',0xf0ffc0],'building_c','sporelord',2.8],
 [["Kızıl Kum","Scarlet Sands"],["Kum Solucanı İni","Sandworm Den"],[0x3c1828,0xc8583c,0xffd090],0xcc7044,0x705048,0x94401c,[['rock_tall',4,6],['cactus',3,2.4],['column_broken',2,2.4],['rock_large',2,1.8]],'dust',[0x905038,0xffb040,'mine',0xffe0b0],'obelisk','sandwyrm',3.0],
 [["Donmuş Otoban","Frozen Highway"],["Buzlu Garaj","Icy Garage"],[0x1c3054,0x6898c8,0xf0faff],0xd0e4f4,0x68788c,0x506c90,[['taxi',2,1.4],['tree_pine',3,4.8],['lamp',3,3.4],['suv',1.4,1.5]],'snow',[0x58789c,0x70d8ff,'station',0xe8f6ff],'hangar','froststeel',2.6],
 [["Uğultu Vadisi","Howling Valley"],["Rüzgâr Santrali","Wind Plant"],[0x243c5c,0x7ca0b0,0xfff0c0],0x94a458,0x646058,0x6c5834,[['windmill',2,8],['rock_tall',2,5],['tree_oak',3,4.6],['fence',2,1.2]],'leaf',[0x6c7c7c,0xffe060,'factory',0xfff4d0],'generator_large','howler',3.2],
 [["Mor Bataklık","Violet Marsh"],["Batık Mahzen","Sunken Vault"],[0x1c1030,0x6c4488,0xf0a0d0],0x5c4c68,0x4c4454,0x3c2c48,[['deadtree',4,4.2],['mushroom_red',4,3.2],['crystal',2,2],['log',1,1]],'rain',[0x5c4870,0xe080ff,'mine',0xf0d8ff],'building_g','marshqueen',2.2],
 [["Çelik Kıyı","Steel Coast"],["Savaş Gemisi","Battleship"],[0x1c2c3c,0x587890,0xe8d0b0],0x707c84,0x50565e,0x40484f,[['container',4,2.8],['turret_double',2,2.6],['silo',2,4.6],['lamp',2,3.4]],'rain',[0x586878,0xff9040,'station',0xe8f0ff],'hangar','admiral',2.0],
 [["Kül Ovası","Ashen Plains"],["Yanık Kilise","Burnt Chapel"],[0x181414,0x504448,0xff9858],0x4c4848,0x3c3a3c,0x2c2424,[['deadtree',4,4.4],['grave',4,1.6],['lavarock',2,2.2],['column_broken',2,2.4]],'ash',[0x584848,0xff7030,'market',0xffd8b0],'building_f','ashpriest',2.8],
 [["Devler Sofrası","Giants' Table"],["Dev Mutfak 2","Mega Diner"],[0x3c5c9c,0xffa0b0,0xfff0c0],0xf0c890,0x907068,0xb07850,[['burger',3,3],['pizza',2,2.6],['cake',2,3],['donut',3,2.4]],'ember',[0xc07868,0xffe060,'market',0xfff0d8],'building_e','sugarbeast',2.6],
 [["Radyo Tepesi","Radio Hill"],["Yayın Kulesi","Broadcast Tower"],[0x101c3c,0x485ca0,0xffb0a0],0x687858,0x50505c,0x4c4038,[['satellite_dish',4,4],['lamp',2,3.4],['rock_tall',2,4.6],['tree_pine',3,4.6]],'spore',[0x485080,0xff5070,'lab',0xe0e0ff],'satellite_dish','djdoom',3.4],
 [["Paslı Orman","Rustwood"],["Makine Kalbi","Machine Heart"],[0x3c2c20,0xa8704c,0xffe0a0],0x8c6844,0x5c4c40,0x6c4024,[['silo',2,5],['generator_large',2,2.6],['tree_autumn',3,4.4],['tractor',1.4,1.8]],'leaf',[0x80583c,0xffb050,'factory',0xffe8c0],'generator_large','rustgiant',2.6],
 [["Ayna Gölü","Mirror Lake"],["Cam Saray","Glass Palace"],[0x24408c,0x80b0f0,0xffe8ff],0xa8d0c8,0x707c90,0x688ca0,[['crystal',4,3],['column',3,4],['tree_oak',2,4.8],['crystal_rock',2,1.8]],'snow',[0x7090c0,0xffb0f0,'lab',0xf8f0ff],'obelisk','mirror',2.2],
 [["Fırtına Çölü","Storm Desert"],["Paratoner Kulesi","Lightning Spire"],[0x181c38,0x685c80,0xffc870],0xb89058,0x645850,0x7c5830,[['obelisk',2,5.4],['cactus',3,2.6],['rock_large',3,1.8],['lamp',2,3.4]],'dust',[0x685c78,0xfff050,'factory',0xfff4c0],'obelisk','stormlord',3.0],
 [["Zombi Metrosu","Zombie Metro"],["Son İstasyon","Terminal Station"],[0x10141c,0x38485c,0xc0e080],0x4c5458,0x3c4048,0x2c3034,[['building_h',3,6],['lamp',3,3.4],['barrels',3,1.5],['skyscraper_a',1.4,15]],'ash',[0x485860,0xa0ff60,'station',0xe8ffd8],'skyscraper_a','conductor',1.6],
 [["Kanlı Panayır","Blood Carnival"],["Aynalı Çadır","Hall of Mirrors"],[0x240c20,0x90304c,0xffc060],0x684850,0x4c3c44,0x50282c,[['ferris',1.1,11],['tent',3,2.6],['umbrella',2,2.4],['ice_cream',2,2.6]],'ember',[0x883c50,0xffe040,'market',0xffe0c0],'building_e','ringmaster',2.4],
 [["Fosil Denizi","Fossil Sea"],["Kemik Müzesi","Bone Museum"],[0x2c4858,0x90b0a0,0xfff8d0],0xd0c498,0x80786c,0x907c54,[['column_broken',3,2.6],['rock_tall',2,6],['grave',3,1.6],['tree_palm',2,5]],'dust',[0x908868,0x60d8c0,'mine',0xfff8e0],'building_f','fossilrex',2.8],
 [["Zehirli Neon","Toxic Neon"],["Gece Kulübü","Night Club"],[0x140828,0x4c1c70,0x60ffc0],0x3c3450,0x343040,0x2c203c,[['neon',4,4],['skyscraper_c',2,15],['building_b',2,7],['lamp',2,3.4]],'rain',[0x503880,0x60ffb0,'lab',0xf0c0ff],'skyscraper_b','neonqueen',1.8],
 [["Gök Adaları","Sky Isles"],["Bulut Kalesi","Cloud Keep"],[0x3c78d0,0x90d0ff,0xfff8e0],0x8cc868,0x8c8478,0x9c7c54,[['tree_fat',4,4.4],['column',2,3.6],['crystal',2,2.2],['tree_oak',2,4.8]],'leaf',[0x80a8d8,0xffd850,'hospital',0xffffff],'building_d','skyking',3.6],
 [["Kor Madeni","Ember Mine"],["Ergitme Ocağı","The Smelter"],[0x140808,0x702010,0xffa040],0x403030,0x383030,0x702410,[['lavarock',5,2.6],['generator',2,1.6],['rock_tall',3,5],['barrels',2,1.5]],'ash',[0x583028,0xffa030,'factory',0xffd0a0],'generator_large','smelter',3.0],
 [["Terk Edilmiş Ay","Abandoned Moon"],["Krater Üssü","Crater Base"],[0x4060c,0x20283c,0x90a0c8],0x989cac,0x585c68,0x60646f,[['rover',3,1.6],['rocketp',1,9],['satellite_dish',2,3.6],['meteor',3,1.8]],'spore',[0x606880,0x70c0ff,'station',0xe8f0ff],'silo','moonwatch',3.2],
 [["Kabus Ormanı","Nightmare Forest"],["Fısıltı Evi","Whisper House"],[0xc0c18,0x342c4c,0xa08cc0],0x343c38,0x34303c,0x241c2c,[['tree_dark',5,5],['deadtree',3,4.4],['pumpkin',3,1.3],['grave',2,1.6]],'spore',[0x40385c,0xff6090,'hospital',0xe0d0ff],'building_g','nightmare',2.8],
 [["Titan Kapısı","Titan Gate"],["Dev Hangar","Titan Hangar"],[0x20242c,0x607080,0xffd0a0],0x70746c,0x4c5058,0x484440,[['hangar',2,4],['tank_heavy',2,2],['turret_double',3,2.8],['container',2,2.8]],'ash',[0x60686c,0xffc030,'factory',0xf8f0e0],'hangar','titanx2',2.2],
 [["Buz ve Ateş","Ice and Fire"],["Çatlak Tapınak","The Rift Temple"],[0x1c2c60,0xa04c50,0xffe0a0],0x98a8c0,0x605c68,0x903820,[['crystal',4,3],['lavarock',4,2.4],['obelisk',2,5],['rock_tall',2,5]],'snow',[0x705870,0x70e0ff,'mine',0xffe0d0],'obelisk','twinflame',3.2],
 [["Uzay Çöplüğü","Space Junkyard"],["Kara Kutu","The Black Box"],[0x80818,0x38305c,0xff9c80],0x706870,0x504c58,0x484048,[['meteor',3,2],['rocketp',1.4,8],['container',2,2.8],['rover',2,1.6]],'ember',[0x504c70,0x60ffe0,'lab',0xe8e0ff],'silo','scrapgod',2.8],
 [["Altın Çöl","Golden Dunes"],["Firavun Mezarı","Pharaoh's Tomb"],[0x2c4880,0xf0b050,0xfff8c0],0xf0c050,0xa08458,0xc08830,[['obelisk',3,6],['column',3,4],['tree_palm',3,5],['cactus',1.6,2.4]],'dust',[0xb89040,0x40c8d0,'mine',0xfff0b0],'obelisk','goldpharaoh',2.6],
 [["Derin Karanlık","Deep Dark"],["Uçurum Üssü","Abyss Station"],[0x20610,0xc2c48,0x40a0b0],0x2c4850,0x2c3840,0x182c38,[['crystal',4,2.8],['mushroom_red',3,2.6],['rock_large',3,2],['lamp',2,3.4]],'spore',[0x204c64,0x50ffe0,'station',0xc0fff8],'building_h','abyss',2.6],
 [["Ejder Mezarlığı","Dragon Graveyard"],["Kanat Kalesi","Wing Fortress"],[0x281018,0x983c38,0xffe0b0],0x807068,0x584c4c,0x60382c,[['column_broken',3,2.8],['lavarock',3,2.6],['deadtree',2,4.4],['obelisk',2,5.4]],'ember',[0x784440,0xffc060,'market',0xffe8d0],'building_f','bonedragon',3.4],
 [["Robot Başkenti","Robot Capital"],["Ana İşlemci","The Mainframe"],[0x81820,0x206078,0xa0f0ff],0x506068,0x3c464e,0x2c3840,[['skyscraper_b',2,17],['neon',3,4],['turret_double',2,2.6],['generator',3,1.6]],'rain',[0x386878,0x50f0ff,'lab',0xd8ffff],'skyscraper_b','overmind',1.8],
 [["Mutasyon Merkezi","Mutation Core"],["Sıfır Noktası","Ground Zero"],[0xc1408,0x386010,0xd0ff40],0x3c4428,0x34382c,0x344c14,[['barrels',4,1.6],['silo',3,5],['deadtree',3,4.4],['mushroom_red',3,3.2]],'ash',[0x406028,0xc0ff30,'hospital',0xf0ffb0],'building_g','patientx',3.0],
 [["Sonsuz Depo","The Endless Depot"],["Her Şeyin Sonu","The End of Everything"],[0x100818,0xa0305c,0xffe080],0x504858,0x3c3844,0x482038,[['skyscraper_c',1.6,17],['obelisk',2,6],['lavarock',2,2.6],['neon',2,4],['tank_heavy',1,2]],'ember',[0x683858,0xffd040,'lab',0xfff0d0],'skyscraper_b','endking',3.2]];
 const M2=[{raptor:3,runner:3,armor:2,boomer:2,spitter:2},{raptor:4,dog:2,imp:2,brute:2,skel:2},{gunner:4,armor:3,slime:2,boomer:2,runner:2},{slime:3,spitter:3,crawler:3,raptor:2,brute:1},{dog:3,gunner:2,imp:2,armor:2,brute:2},{imp:3,skel:3,boomer:3,slime:2,raptor:2}];
 const M3=[{raptor:4,armor:3,imp:3,boomer:2,brute:1},{gunner:4,slime:3,crawler:3,brute:2},{imp:4,raptor:3,skel:3,boomer:2},{armor:4,gunner:3,dog:3,brute:2},{slime:4,imp:3,spitter:3,raptor:2},{brute:3,gunner:3,raptor:3,crawler:3,boomer:2}];
 const M=[{walker:2,runner:3,dog:3,boomer:2,spitter:2},{walker:3,spitter:4,crawler:3,boomer:3,flyer:1},{skel:4,runner:3,armor:3,brute:1},{dog:3,armor:2,brute:1,spitter:2,runner:3},{runner:4,boomer:4,flyer:3,crawler:2},{armor:4,boomer:4,brute:2,runner:2}];
 L.forEach((q,k)=>{const i=12+k,[n,b,sky,gr,road,di,pr,amb,th,bl,boss,amp]=q,key='g'+i,nt=sky[0]<0x181818||(sky[0]>>16)<0x18;
  REG.push({n,b,dist:Math.round((k<18?1480+k*66:k<48?2560+(k-18)*22:3200+(k-48)*9)/10)*10,seed:200+k*17,amp,mul:Math.round(56*Math.pow(1.17,k+1)),sky,fog:mixc(sky[1],sky[2],.45),fogR:[24,105],gr,gr2:mixc(gr,0,.2),road,dirt:[di,mixc(di,0,.28),mixc(di,0,.55)],sun:[mixc(sky[2],0xffffff,.4),2.7,[-9,13,9]],hemi:[mixc(sky[2],0xffffff,.6),mixc(gr,0,.35),nt?1.85:1.7],mt:[mixc(sky[1],0,.35),mixc(sky[1],sky[2],.18)],city:/Neon|Askerî|Şehir|Hava Üs|Yeni Dünya/.test(n[0])?1:0,props:pr.map(p=>p.slice()),hp_:1,amb,wall:key,bl,boss,bhp:Math.round(62000*Math.pow(1.17,Math.min(k,17)+1)*Math.pow(1.1,Math.max(0,k-17))),mix:k<18?M[k%6]:k<48?M2[k%6]:M3[k%6]});
  TH0[key]=th})}
const TH0={};
const FW=i=>i<30?6+Math.floor(i/5):i<60?12+Math.floor((i-30)/5):18+Math.floor((i-60)/5); // bölge -> binasından parçası çıkan silah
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
const ACT2=/*A2*/[[0.9,1.2],[1.0,0.88],[0.76,0.9],[0.81,0.99],[0.9,0.84],[0.6,1.2],[0.52,1.0],[0.95,0.52],[0.45,0.9],[0.9,0.84],[0.82,0.7],[0.34,1.2],[0.37,1.09],[0.9,0.92],[0.52,1.09],[1.1,0.99],[0.92,0.84],[0.58,1.2],[0.5,1.2],[1.0,0.77],[0.5,1.09],[1.0,0.99],[1.01,0.76],[0.44,1.2],[0.51,1.2],[1.34,0.82],[0.6,1.2],[1.31,1.09],[1.46,0.82],[0.56,1.2]]/*A2*/;
// bölge gücü: ilk 5 bölge dik, sonrası daha yumuşak artar
const ACT3=/*A3*/[[0.65,1.53],[1.13,1.26],[0.54,1.53],[1.38,1.53],[1.26,1.53],[0.65,1.53],[0.66,1.53],[1.13,1.53],[0.65,1.53],[1.26,1.53],[1.26,1.53],[0.76,1.53],[0.65,1.53],[1.38,1.53],[0.64,1.53],[1.26,1.53],[1.38,1.53],[0.54,1.53],[0.66,1.53],[1.38,1.53],[0.7,1.53],[1.38,1.53],[1.5,1.53],[0.76,1.53],[0.76,1.53],[1.5,1.53],[0.6,1.53],[1.63,1.53],[1.63,1.53],[0.65,1.53]]/*A3*/;
MOREREG();
REG.forEach((r,i)=>r.p=i<5?i:i<12?4+(i-4)*.5:i<30?7.5+(i-11)*.28:12.82+(i-29)*.17);
// zorluk çarpanları, bot denemeleriyle bölge bölge ayarlandı
// yd yol hasarı, yf yakıt tüketimi, yz yol zombisi canı · bd bina hasarı, bh düşman canı, bb patron canı, bn kalabalık · be bina parası (yolun gerisinde kalmasın)
{const YD=[1.08,1.08,1,1,1,1.15,1.3,1.3,1.15,.9,1.25,1.35,1.3,1.3,1.75,1.65,1.2,1,1.45,1.12,1.6,1.4,1.6,1.6,1.6,1.6,1.6,1.5,1.6,1.6],
 BD=[1.3,1.5,1.55,1.55,1.4,1.6,1.45,1.4,1.4,1.4,1.3,1.2,1.65,1.65,1.22,1.25,1.65,1.55,1.5,1.5,1.2,1,1.6,1.3,1.4,1.4,1.4,1.5,1.4,1.5],EZ={11:1.2,14:1.2,15:1.2,21:1,23:1.2};
REG.forEach((r,i)=>{const e=clamp(i/5,0,1);Object.assign(r,{be:1+.8*clamp((i-3)/4,0,1),yd:YD[i]||1.6,yf:i<5?1.02:1.12,yz:1.05+.2*e,bd:BD[i]||1.45,bh:EZ[i]||1.2+.15*e,bb:1.4+.3*e,bn:i==21?1.05:1.12+.1*e});
// ucuzlayan yükseltmelerin karşılığı: 6. bölgeden sonra düşmanlar biraz daha güçlü
if(i>4){const y=i==10||i==17?1.1:1.25,b=i==6||i==26||i==11?1.08:1.2;r.yd*=y;r.yz*=1.15;r.bh*=b+.08;r.bb*=1.3;r.bd*=b}
// 2. perde: bot denemeleriyle bölge bölge ayar [yol hasarı, bina]
if(i>29){const q=i<60?ACT2[i-30]:ACT3[i-60];r.yd*=q[0];r.bh*=q[1];r.bb*=q[1];r.bd*=Math.sqrt(q[1])}
// robot, nitro ve evcil gücünün karşılığı
r.yd*=(i<9?.58:i<30?.58+.32*clamp((i-9)/7,0,1):.92)*(i?1.42+.38*clamp((i-3)/6,0,1):1.15)*(i>9&&i<60?.94:1);r.yz*=1.1;if(i){const e=i>=10;r.bh*=e?1.16:1.06;r.bb*=e?1.2:1.08;r.bd*=e?1.08:1.03}})}
/* ---------- yenilikler: en yeni en üstte, v = sürüm x10 ---------- */
const D1=['1 Ocak','January 1'],D31=['31 Aralık','December 31'];
const D2=['2 Ocak','January 2'];
const NEWS=[
 {v:28,d:D2,i:'heartbeat',t:['Tehlike geri geldi','Danger is back'],l:[['Yoldaki hasar artık yol sırasında da ayarlanıyor: canın hep doluysa darbeler sertleşir, azaldıysa yumuşar','Road damage now adapts during the run: hits get harder while you are at full health and softer when you are low'],['Binadaki düşmanların hasarı da sana göre ayarlanıyor','Enemy damage in buildings adapts to you too']]},
 {v:27,d:D2,i:'rocket-launch',t:['Bina güçleri onarıldı','Building power-ups fixed'],l:[['Bazuka Mermisi hiç ateş etmiyordu, artık 3 saniyede bir dev roket atıyor','Bazooka Round never fired, it now launches a giant rocket every 3 s'],['Fırtına Bulutu artık görünüyor, kalın şimşek iniyor ve çevreye de vuruyor','Storm Cloud is now visible, with thick bolts that also hit nearby foes'],['Testere, dron, yakma, patlama ve delme güçleri özel silahlarla da işe yarıyor','Saw, drone, fire, blast and pierce now work with special weapons too']]},
 {v:26,d:D2,i:'trend-up',t:['Sana göre zorluk','Difficulty that fits you'],l:[['Yoldaki hasar artık sana göre ayarlanıyor: canın çok kalırsa sonraki yol sertleşir, patlarsan yumuşar','Road damage now adapts: finish with lots of health and the next road hits harder, wreck and it eases off'],['Tamir çantası azaldı, canın %15 dolar','Fewer repair kits, each restores 15%']]},
 {v:25,d:D2,i:'wrench',t:['Arabalar daha dayanıklı','Tougher cars'],l:[['Yoldaki hasar belirgin azaldı, araba bir anda patlamıyor','Road damage is much lower and cars no longer blow up in an instant'],['Yola tamir çantası geldi: alınca canın %20 dolar','Repair kits on the road: each restores 20% health'],['Havadan sert düşünce araba daha az hasar alıyor','Hard landings hurt the car less']]},
 {v:24,d:D2,i:'signpost',t:['Alt yolda 12 gizli yer','12 secret places below'],l:[['Alt yolu seçince bambaşka bir yere giriyorsun: kristal mağara, lav tüneli, metro, su altı, uzaylı gezegeni ve dahası','The low road now leads somewhere else: crystal cave, lava tunnel, metro, undersea, alien planet and more'],['Yer her seferinde rastgele, hepsini görmeden aynısı gelmez','Places are random, with no repeats until you have seen them all'],['Yol ayrımı artık haritada bir kere çıkıyor, daha uzun ve daha çok sandıklı','One fork per map, now longer and with more chests']]},
 {v:23,d:D2,i:'car-profile',t:['Burun tuşları yan yana','Nose buttons side by side'],l:[['Yukarı ve aşağı tuşları artık yan yana, parmağın daha rahat ulaşır','Up and down are now next to each other and easier to reach']]},
 {v:22,d:D2,i:'rocket-launch',t:['3. Perde: Büyük Kaçış','Act 3: The Great Escape'],l:[['Her 5 bölümde bir patron binadan kaçıyor: arabana atla, yolda yakala!','Every 5th boss flees the building: jump in your car and hunt it down!'],['Robot artık omzundan bazuka atıyor','The robot now fires a bazooka from its shoulder'],['Nitrolar azaldı, robot haritanın uzunluğuna göre doluyor','Fewer nitros, and the robot charges by map length'],['Binalarda yeni malzeme: mutajen. Evcilini bununla geliştir','New building loot: mutagen, used to upgrade your pet'],['Evcil Adası: 4 mini oyunla mutajen topla, 4 saatte bir açılır','Pet Island: 4 mini games for mutagen, opens every 4 hours'],['Binalara 11 yeni güç geldi','11 new power-ups in buildings'],['30 yeni bölge (toplam 90), 30 patron, 3 araba, 6 silah','30 new regions (90 total), 30 bosses, 3 cars, 6 weapons']]},
 {v:21,d:D2,i:'skull',t:['Patronlar güçlendi','Tougher bosses'],l:[['Bütün patronların canı arttı, artık bir anda erimiyorlar','All bosses have more health and no longer melt in seconds'],['4 yeni saldırı: ateş yağmuru, deprem dalgası, mermi halkası ve lazer','4 new attacks: fire rain, quake waves, bullet ring and laser'],['Canı azalınca "Son Hamle" evresi başlıyor, çok hızlanıyor','At low health a boss makes its Last Stand and speeds up'],['Patron ödülü de büyüdü','Bigger boss rewards']]},
 {v:20,d:D2,i:'flag-checkered',t:['2. Perde: Duvarın Ötesi','Act 2: Beyond the Wall'],l:[['30 yeni bölge, toplam 60 oldu. Her birinde yeni patron var','30 new regions for 60 in total, each with a new boss'],['7 yeni araba: ikisi tank!','7 new cars, two of them tanks!'],['Parçayla yapılan 6 yeni silah','6 new weapons built from parts'],['Yeni düşmanlar: raptor, iblis, robot ve bölünen balçık','New enemies: raptor, imp, robot and splitting slime'],['Yolda elektrik kapısı ve gayzer','Electric gates and geysers on the road'],['Araba 30, silah 50, yetenek 40, evcil 30. seviyeye çıkıyor','Level caps: cars 30, weapons 50, skills 40, pets 30'],['Markette yıldız takası: yıldızı hurdaya, paraya ya da parçaya çevir','Star trade in the market: swap stars for scrap, cash or parts']]},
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
 {m:'ambulance',n:['Siren','Siren'],s:1.35,pw:12,vm:16.8,fuel:15,hp:200,lv:8,c:42000,t:1.75,tr:'heal',i:'first-aid-kit',d:['Yolda kendini tamir eder','Repairs itself on the move']},
 // 2. perde araçları
 {m:'suv_luxury',n:['Boz Ayı','Grizzly'],s:1.38,pw:14,vm:18.2,fuel:16.5,hp:380,lv:14,c:2.5e7,t:2.5,tr:'guard',i:'shield-chevron',d:['Diken, mayın ve kayadan yarı hasar','Half damage from traps and rocks']},
 {m:'race_car',n:['Şimşek','Lightning'],s:1.4,pw:15,vm:22.5,fuel:15,hp:300,lv:15,c:5.5e7,t:2.8,tr:'air',i:'wind',d:['Nitrosu uzun, uçuş parası 3 kat','Longer nitro, 3x airtime cash']},
 {m:'tractor',n:['Biçerdöver','Harvester'],s:1.45,pw:16.5,vm:17.6,fuel:17,hp:520,lv:16,c:1.1e8,t:3.1,tr:'reap',i:'gas-pump',d:['Ezdiği her zombi yakıt verir','Every zombie crushed gives fuel']},
 {m:'truck_flat',n:['Ejder','Dragon'],s:1.38,pw:16.5,vm:19,fuel:18.5,hp:560,lv:17,c:2.2e8,t:3.4,tr:'flame',i:'fire',d:['Önündeki zombilere alev püskürtür','Breathes fire at zombies ahead']},
 {m:'race_car_future',n:['Nova','Nova'],s:1.42,pw:17,vm:24,fuel:18,hp:520,lv:18,c:4.2e8,t:3.7,tr:'regen',i:'rocket-launch',d:['Nitrosu kendi kendine dolar','Its nitro refills by itself']},
 {m:'tank',n:['Demir Yumruk','Iron Fist'],s:1,pw:19,vm:18.6,fuel:20,hp:900,lv:19,c:8e8,t:4,tr:'cannon',i:'crosshair',d:['Topuyla önünü havaya uçurur','Its cannon blows up whatever is ahead']},
 {m:'tank_heavy',n:['Mahşer','Doomsday'],s:1,pw:20.5,vm:19.6,fuel:22,hp:1050,lv:20,c:1.6e9,t:4.3,tr:'titan',i:'robot',d:['Robotu 2 kat hızlı dolar, 12 sn sürer','Robot charges 2x faster, lasts 12 s']},
 // 3. perde araçları
 {m:'x_suv',n:['Bazukacı','Bazooker'],s:1.42,pw:21.5,vm:20.4,fuel:23,hp:1150,lv:21,c:7e9,t:4.7,tr:'bazu',i:'rocket-launch',d:['Robota dönmeden de bazuka atar','Fires the bazooka even as a car']},
 {m:'x_race',n:['Sürü Lideri','Pack Leader'],s:1.45,pw:23,vm:24.5,fuel:23.5,hp:1100,lv:23,c:2.8e10,t:5.1,tr:'pack',i:'paw-print',d:['Evcilin yolda 2 kat hızlı saldırır','Your pet attacks twice as fast on the road']},
 {m:'x_tank',n:['Kıyamet Tankı','Ragnarok'],s:1.04,pw:25,vm:21.5,fuel:26,hp:1700,lv:25,c:1.1e11,t:5.6,tr:'volt',i:'lightning',d:['2 saniyede bir çevresine şimşek saçar','Zaps everything around it every 2 s']}
];
// yeni araç hazır parçalarla gelir, yeni silah en iyi silahının 3 kademe gerisinden başlar
const CST=[0,0,2,5,8,1,3,4,11,13,15,17,19,21,23,26,29,32];
const newCar=i=>Object.fromEntries(CUP.map(u=>[u.k,CST[i]]).filter(a=>a[1]));
const newWpn=()=>Math.max(1,Math.max(...Object.values(S.wpns))-3);
const CORD=[0,1,5,2,6,7,3,4,8,9,10,11,12,13,14,15,16,17]; // marketteki sıra
const UMAX=44,WMAX=76,HMAX=58;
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
const upCost=(car,u,l)=>Math.round(CUP[u].c*.9*grow(1.78,1.69,8,Math.min(l,18))*Math.pow(1.46,Math.max(0,l-18))*CARD[car].t*(carOld(u,l)?.5:1)/5)*5;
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
 {m:'blaster_o',n:['Kara Delik','Black Hole'],s:'laser',dmg:46,rate:1,sp:0,v:15,hole:1,frag:40,sc:1.2,i:'circle-notch',d:['Düşmanları içine çekip ezer','Pulls enemies in and crushes them']},
 // 2. perde: bina parçalarıyla
 {m:'blaster_l',n:['Bumerang','Boomerang'],s:'metal2',dmg:36,rate:2.3,sp:.03,v:24,rng:11,pierce:99,boomer:1,frag:44,sc:1.15,i:'arrow-counter-clockwise',d:['Gider, döner, iki kez keser','Flies out and back, cutting twice']},
 {m:'blaster_k',n:['Asit Tabancası','Acid Gun'],s:'splat3',dmg:34,rate:2.2,sp:.04,v:20,acid:1,frag:48,sc:1.15,i:'drop',d:['Yere yakan asit gölü bırakır','Leaves burning acid pools']},
 {m:'blaster_n',n:['Yapışkan Bomba','Sticky Bomb'],s:'thunk',dmg:74,rate:1.5,sp:.03,v:22,stick:1,frag:52,sc:1.15,i:'bomb',d:['Yapışır, sonra büyük patlar','Sticks, then blows up big']},
 {m:'blaster_j',n:['Güneş Işını','Sun Beam'],s:'laser',dmg:11,rate:12,sp:0,v:1,beam:1,frag:56,sc:1.1,i:'sparkle',d:['Durmadan yakan, herkesi delen ışın','Nonstop beam through everyone']},
 {m:'blaster_r',n:['Yıldız Patlatan','Starburst'],s:'sniper',dmg:52,rate:1.9,sp:.02,v:26,star_:1,frag:60,sc:1.15,i:'star',d:['Vurunca 8 parçaya dağılır','Bursts into 8 shards on hit']},
 {m:'blaster_f',n:['Meteor Çağıran','Meteor Caller'],s:'rocket',dmg:88,rate:1.25,sp:0,v:1,met:1,frag:66,sc:1.2,i:'meteor',d:['Düşmanın tepesine meteor indirir','Drops meteors on enemies']},
 // 3. perde: altın kaplama ustalık silahları
 {m:'x_c',n:['Üçlü Testere','Triple Saw'],s:'metal2',dmg:42,rate:2.1,sp:.28,v:22,n_:3,pierce:99,bounce:6,frag:72,sc:1.15,i:'gear',d:['Aynı anda 3 seken testere','Three bouncing saws at once']},
 {m:'x_m',n:['Cehennem Nefesi','Hell Breath'],s:'rocket',dmg:21,rate:13,sp:.13,v:17,rng:9.5,pierce:12,flame:1,frag:77,sc:1.1,i:'fire',d:['Alevi çok uzağa ulaşır','Flames that reach much further']},
 {m:'x_i',n:['Gök Gürültüsü','Thunderstorm'],s:'zap',dmg:58,rate:3.9,sp:.03,v:46,arc:7,frag:82,sc:1.2,i:'cloud-lightning',d:['Şimşek 7 düşmana sıçrar','Lightning jumps to 7 enemies']},
 {m:'x_a',n:['Buzul Çağı','Ice Age'],s:'laser',dmg:72,rate:2.1,sp:.2,v:27,n_:3,rng:20,ice:1,frag:87,sc:1.05,i:'snowflake',d:['3 buz topu, bütün odayı dondurur','Three frost shells freeze the room']},
 {m:'x_g',n:['Füze Sürüsü','Missile Swarm'],s:'rocket',dmg:58,rate:1.7,sp:.7,v:16,n_:7,rng:18,boom:1.7,home:1,frag:92,sc:1.1,i:'rocket-launch',d:['7 güdümlü füze birden','7 homing missiles at once']},
 {m:'x_o',n:['Tekillik','Singularity'],s:'laser',dmg:150,rate:1.25,sp:0,v:16,hole:1,frag:98,sc:1.25,i:'circle-notch',d:['En güçlü kara delik, her şeyi yutar','The strongest black hole of all']}
];
const WB=[125,255,500,950,1650,2600,500,900,1500,2200,2900,3800,4300,4700,5100,5500,5900,6300,6700,7100,7500,7900,8300,8700];
const wpnUp=(w,l)=>{const k=wpnOld(l)?.5:1;return{c:Math.round(WB[w]*.75*grow(1.35,1.3,14,Math.min(l,30)-1)*Math.pow(1.25,Math.max(0,l-30))*k/5)*5,p:Math.max(1,Math.round((2.4+Math.min(w,6)*1.2)*grow(1.15,1.075,12,Math.min(l,30)-1)*Math.pow(1.045,Math.max(0,l-30))*k))}};
const armK=l=>Math.pow(.95,Math.min(l,25))*Math.pow(.975,Math.max(0,l-25));
const HUP=[
 {k:'hp',i:'heart',n:['Can','Health'],d:l=>T(`+${l*15} can`,`+${l*15} health`),c:80},
 {k:'dmg',i:'sword',n:['Güç','Power'],d:l=>T(`+%${l*8} hasar`,`+${l*8}% damage`),c:110},
 {k:'arm',i:'shield',n:['Zırh','Armor'],d:l=>T(`-%${Math.round(100-100*armK(l))} alınan hasar`,`-${Math.round(100-100*armK(l))}% damage taken`),c:95},
 {k:'luck',i:'star',n:['Şans','Luck'],d:l=>T(`+%${l*3} kritik, nadir güçler`,`+${l*3}% crit, rarer powers`),c:120}
];
const heroUp=(h,l)=>Math.round(HUP[h].c*grow(1.49,1.42,15,Math.min(l,25))*Math.pow(1.33,Math.max(0,l-25))/5)*5;
/* ---------- güçler (her binada sıfırlanır) ---------- */
const PW=[
 {k:'dmg',i:'sword',r:0,x:5,n:['Ağır Mermi','Heavy Rounds'],d:['+%20 hasar','+20% damage'],f:p=>p.dmg*=1.2},
 {k:'rate',i:'lightning',r:0,x:5,n:['Hızlı Tetik','Quick Trigger'],d:['+%18 atış hızı','+18% fire rate'],f:p=>p.rate*=1.18},
 {k:'crit',i:'target',r:0,x:4,n:['Keskin Göz','Sharp Eye'],d:['+%12 kritik şansı','+12% crit chance'],f:p=>p.crit+=.12},
 {k:'hp',i:'heart',r:0,x:4,n:['Sağlam Bünye','Tough Body'],d:['+%15 can ve iyileşme','+15% health and heal'],f:p=>{const h=Math.max(25,Math.round(p.mhp*.15));p.mhp+=h;p.heal(h*1.5)}},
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
 {k:'corpse',i:'fire',r:2,x:1,n:['Zincirleme','Chain Reaction'],d:['Ölen düşmanlar patlar','Slain enemies explode'],f:p=>p.corpse=1},
 {k:'regen',i:'plant',r:0,x:3,n:['İkinci Nefes','Second Wind'],d:['Saniyede canının %0.6\'sı dolar','Heals 0.6% health every second'],f:p=>p.regen=(p.regen||0)+.006},
 {k:'first',i:'hand-pointing',r:0,x:3,n:['İlk Vuruş','First Strike'],d:['Canı dolu düşmana +%50 hasar','+50% to enemies at full health'],f:p=>p.first=(p.first||0)+.5},
 {k:'mutm',i:'dna',r:0,x:2,ok:()=>petOk(),n:['Mutajen Avcısı','Mutagen Hunter'],d:['Mutajen düşme şansı +%50','+50% mutagen drop chance'],f:p=>p.mutm=(p.mutm||0)+.5},
 {k:'thorn',i:'biohazard',r:1,x:2,n:['Dikenli Zırh','Thorn Armor'],d:['Sana vuranın çevresi patlar','Getting hit blasts nearby enemies'],f:p=>p.thorn=(p.thorn||0)+1},
 {k:'stomp',i:'boot',r:1,x:2,n:['Deprem İnişi','Quake Landing'],d:['Yere inince şok dalgası çıkar','Landing sends out a shockwave'],f:p=>p.stomp=(p.stomp||0)+1},
 {k:'frenzy',i:'trend-up',r:1,x:2,n:['Seri Katil','Killing Spree'],d:['Her öldürme +%3 hasar, vurulunca sıfırlanır','+3% damage per kill, resets when hit'],f:p=>p.frenzy=(p.frenzy||0)+1},
 {k:'petp',i:'paw-print',r:1,x:2,ok:()=>petL()>0,n:['Sürü Ruhu','Pack Spirit'],d:['Evcilin %60 daha güçlü','Your pet is 60% stronger'],f:p=>p.petp=(p.petp||0)+.6},
 {k:'sentry',i:'hammer',r:1,x:2,n:['Kurma Taret','Sentry Gun'],d:['Her odada yanına taret kurulur','A turret is set up in every room'],f:p=>p.sentry=(p.sentry||0)+1},
 {k:'storm',i:'cloud-lightning',r:2,x:2,n:['Fırtına Bulutu','Storm Cloud'],d:['Gökten düşmanlara yıldırım düşer','Lightning strikes enemies from above'],f:p=>p.storm=(p.storm||0)+1},
 {k:'shield',i:'shield-chevron',r:2,x:2,n:['Enerji Kalkanı','Energy Shield'],d:['12 saniyede bir vuruşu tamamen engeller','Blocks one hit every 12 seconds'],f:p=>p.shield=(p.shield||0)+1},
 {k:'mega',i:'rocket-launch',r:2,x:1,n:['Bazuka Mermisi','Bazooka Round'],d:['3 saniyede bir dev roket atar','Fires a giant rocket every 3 s'],f:p=>p.mega=1}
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
 flyer:{r:'ghost_skull',h:1.35,hp:26,sp:3.8,dm:14,w:.5,run:'Fast_Flying',at:'Headbutt',goo:0x8a5ad0,fly:1,$:5},
 raptor:{r:'raptor',h:1.55,hp:46,sp:6.7,dm:15,w:.75,run:'Run',at:'Attack',goo:0xb03a3a,$:8},
 imp:{r:'imp',h:1.5,hp:36,sp:4.8,dm:17,w:.5,run:'Fast_Flying',at:'Headbutt',goo:0xff6030,fly:1,$:7},
 gunner:{r:'robot_gunner',h:1.8,hp:54,sp:2.1,dm:14,w:.6,run:'Walk',at:'Shoot',goo:0x70c8ff,spit:1,gun:1,$:9},
 slime:{r:'slime_spiky',h:1.35,hp:46,sp:2.8,dm:15,w:.75,run:'Walk',at:'Bite_Front',goo:0x70e060,split:1,$:7}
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
 final:{r:'demon',h:5,n:['Zombi İmparatoru','Zombie Emperor'],tint:0xffd060,goo:0xffc62e,mv:['leap','spray','charge','barrels','summon','slam']},
 gatekeeper:{r:'orc_brute',h:4.8,n:['Kapı Bekçisi','The Gatekeeper'],tint:0xb0c0a0,goo:0x90b060,mv:['charge','slam','summon','barrels']},
 rex:{r:'trex',h:4.8,n:['Zombi Rex','Zombie Rex'],goo:0xb03a3a,mv:['charge','leap','charge','summon']},
 mecha:{r:'robot_large',h:4.5,n:['Mega Robot','Mega Robot'],goo:0x70c8ff,mv:['spray','barrels','charge','spray']},
 vine:{r:'mushroom_king',h:4.8,n:['Sarmaşık Ana','Mother Vine'],tint:0x80e070,goo:0x60d050,mv:['summon','spray','slam','leap']},
 walrus:{r:'yeti',h:4.9,n:['Kaptan Buz','Captain Ice'],tint:0x90b8ff,goo:0x90d8ff,mv:['barrels','slam','charge','spray']},
 chef:{r:'orc_brute',h:4.9,n:['Dev Aşçı','Giant Chef'],tint:0xffe8e0,goo:0xe04830,mv:['barrels','charge','barrels','slam']},
 dragon:{r:'dragon',h:4.6,n:['Kızıl Ejder','Crimson Dragon'],goo:0xff6030,mv:['spray','charge','leap','spray','summon']},
 squid:{r:'slime_horned',h:4.2,n:['Derin Dehşet','Deep Dread'],tint:0x60d0e0,goo:0x40c0d0,mv:['leap','spray','leap','summon']},
 lunar:{r:'demon',h:4.9,n:['Ay Şeytanı','Moon Demon'],tint:0xff9090,goo:0xff4050,mv:['leap','spray','charge','slam']},
 anchor:{r:'zombie_grunt',h:4.9,n:['Çapa Reis','Captain Anchor'],tint:0xe0b080,goo:0x70b0c8,mv:['charge','barrels','slam','summon']},
 queen:{r:'alien_big',h:4.8,n:['Gül Kraliçe','Rose Queen'],tint:0xffa0c0,goo:0xff80b0,mv:['spray','summon','spray','leap']},
 volt:{r:'mech_heavy',h:4.4,n:['Volt Makinesi','Volt Machine'],tint:0xfff080,goo:0xfff060,mv:['spray','leap','barrels','charge']},
 bee:{r:'armored_bee',h:4.2,n:['Kraliçe Arı','Queen Bee'],goo:0xffc030,mv:['summon','charge','spray','leap']},
 gladiator:{r:'ninja_brute',h:4.8,n:['Gladyatör','The Gladiator'],tint:0xffc080,goo:0xe08040,mv:['charge','leap','slam','charge']},
 crabking:{r:'crab',h:3.9,n:['Yengeç Kral','Crab King'],goo:0xff8060,mv:['slam','charge','leap','spray']},
 witch:{r:'ghost_skull',h:4.8,n:['Kara Cadı','Dark Witch'],tint:0xc090ff,goo:0xa060ff,mv:['summon','spray','summon','leap']},
 pilot:{r:'mech',h:4.3,n:['Kaptan Pilot','Ace Pilot'],tint:0x90b8e0,goo:0xffb040,mv:['spray','spray','barrels','charge']},
 midas:{r:'skeleton',h:5,n:['Altın Kral','King Midas'],tint:0xffd040,goo:0xffd040,mv:['summon','charge','spray','slam']},
 magma:{r:'dragon',h:4.9,n:['Magma Ejderi','Magma Wyrm'],tint:0xff9050,goo:0xff7020,mv:['spray','leap','slam','spray']},
 chronos:{r:'demon_blue',h:5,n:['Zaman Efendisi','Time Lord'],tint:0xd0a0ff,goo:0x90f0ff,mv:['leap','leap','spray','summon']},
 brood:{r:'slime_horned',h:4.5,n:['Kovan Anası','Brood Mother'],tint:0xd080ff,goo:0xd060ff,mv:['summon','leap','summon','spray']},
 warlord:{r:'mech',h:4.5,n:['Savaş Ağası','Warlord'],tint:0xc0b070,goo:0xff8830,mv:['barrels','spray','slam','charge','barrels']},
 aurora:{r:'yeti',h:5.1,n:['Aurora Devi','Aurora Giant'],tint:0x90ffd0,goo:0x70ffc0,mv:['slam','leap','spray','charge']},
 shadow:{r:'ninja_brute',h:4.9,n:['Gölge Lord','Shadow Lord'],tint:0x706088,goo:0xff4070,mv:['leap','charge','summon','leap','spray']},
 coral:{r:'crab',h:4.2,n:['Mercan Canavarı','Coral Beast'],tint:0xffa0b0,goo:0x50e0e0,mv:['charge','slam','summon','spray']},
 martian:{r:'alien_big',h:5.1,n:['Marslı Komutan','Martian Commander'],tint:0xffb070,goo:0x60d0ff,mv:['spray','barrels','leap','summon']},
 prism:{r:'robot_large',h:4.9,n:['Prizma Golem','Prism Golem'],tint:0xd0a0ff,goo:0xff90f0,mv:['spray','slam','spray','charge']},
 triceratank:{r:'triceratops',h:4.6,n:['Kemik Trike','Bone Trike'],tint:0xfff0d0,goo:0xff6048,mv:['charge','charge','slam','summon']},
 nest:{r:'trex',h:5.2,n:['Yuva Canavarı','Nest Monster'],tint:0xa0ff70,goo:0x90ff40,mv:['summon','charge','leap','spray','slam']},
 emperor:{r:'dragon',h:5.3,n:['Kıyamet Ejderi','Doom Dragon'],tint:0xffd060,goo:0xffd040,mv:['spray','charge','summon','leap','barrels','slam']},
 mutcrab:{r:'crab',h:4.3,n:["Mutant Yengeç","Mutant Crab"],tint:0xa0ff60,goo:0x90ff40,mv:['charge', 'slam', 'leap', 'spray']},
 sporelord:{r:'mushroom_king',h:5,n:["Spor Lordu","Spore Lord"],tint:0xb0c040,goo:0xc0e040,mv:['summon', 'spray', 'summon', 'slam']},
 sandwyrm:{r:'dragon',h:5,n:["Kum Ejderi","Sand Wyrm"],tint:0xffb060,goo:0xe0a050,mv:['charge', 'leap', 'spray', 'charge']},
 froststeel:{r:'mech',h:4.5,n:["Buz Çelik","Frost Steel"],tint:0xa0d8ff,goo:0x90e0ff,mv:['barrels', 'spray', 'slam', 'leap']},
 howler:{r:'yeti',h:5.1,n:["Uluyan Dev","The Howler"],tint:0xe0d8a0,goo:0xf0e0a0,mv:['leap', 'charge', 'leap', 'slam']},
 marshqueen:{r:'slime_horned',h:4.6,n:["Mor Kraliçe","Violet Queen"],tint:0xff70e0,goo:0xe060ff,mv:['summon', 'leap', 'spray', 'summon']},
 admiral:{r:'robot_large',h:5,n:["Amiral Çelik","Admiral Steel"],tint:0x90a8c0,goo:0xffa050,mv:['barrels', 'barrels', 'spray', 'charge']},
 ashpriest:{r:'ghost_skull',h:5,n:["Kül Rahibi","Ash Priest"],tint:0xff9060,goo:0xff7030,mv:['spray', 'summon', 'leap', 'spray']},
 sugarbeast:{r:'orc_brute',h:5.1,n:["Obur Dev","The Glutton"],tint:0xffb0c0,goo:0xff90b0,mv:['barrels', 'slam', 'charge', 'barrels']},
 djdoom:{r:'alien_big',h:5.1,n:["DJ Kıyamet","DJ Doom"],tint:0xff80a0,goo:0xff60a0,mv:['spray', 'spray', 'leap', 'summon']},
 rustgiant:{r:'mech_heavy',h:4.8,n:["Pas Devi","Rust Giant"],tint:0xd08050,goo:0xe09040,mv:['charge', 'slam', 'barrels', 'spray']},
 mirror:{r:'ninja_brute',h:5,n:["Ayna Savaşçı","Mirror Fighter"],tint:0xd0f0ff,goo:0xc0f0ff,mv:['leap', 'charge', 'leap', 'spray']},
 stormlord:{r:'demon_blue',h:5.2,n:["Fırtına Lordu","Storm Lord"],tint:0xfff080,goo:0xfff060,mv:['spray', 'leap', 'slam', 'spray']},
 conductor:{r:'zombie_grunt',h:5.1,n:["Son Makinist","The Conductor"],tint:0xa0c070,goo:0xa0ff60,mv:['charge', 'charge', 'barrels', 'summon']},
 ringmaster:{r:'skeleton',h:5.2,n:["Sirk Müdürü","The Ringmaster"],tint:0xff7070,goo:0xffe040,mv:['summon', 'spray', 'barrels', 'leap']},
 fossilrex:{r:'trex',h:5.3,n:["Fosil Rex","Fossil Rex"],tint:0xfff0c0,goo:0xe8e0b0,mv:['charge', 'leap', 'charge', 'slam']},
 neonqueen:{r:'robot_gunner',h:4.8,n:["Neon Kraliçe","Neon Queen"],tint:0xff70f0,goo:0x60ffc0,mv:['spray', 'barrels', 'spray', 'leap']},
 skyking:{r:'armored_bee',h:4.7,n:["Gök Kralı","Sky King"],tint:0x90d0ff,goo:0xffe060,mv:['leap', 'spray', 'summon', 'charge']},
 smelter:{r:'demon',h:5.2,n:["Ergitici","The Smelter"],tint:0xff8030,goo:0xff9030,mv:['slam', 'barrels', 'spray', 'charge']},
 moonwatch:{r:'alien_big',h:5.2,n:["Ay Bekçisi","Moon Warden"],tint:0xc0c8ff,goo:0xa0b0ff,mv:['spray', 'leap', 'slam', 'spray']},
 nightmare:{r:'ghost_skull',h:5.2,n:["Kabus","Nightmare"],tint:0xa070c0,goo:0xff60a0,mv:['summon', 'leap', 'spray', 'leap']},
 titanx2:{r:'mech',h:4.9,n:["Titan X2","Titan X2"],tint:0xffc060,goo:0xffb040,mv:['barrels', 'spray', 'charge', 'slam', 'leap']},
 twinflame:{r:'demon_blue',h:5.3,n:["Çift Alev","Twin Flame"],tint:0xffa0a0,goo:0x80d8ff,mv:['spray', 'leap', 'spray', 'slam', 'charge']},
 scrapgod:{r:'robot_large',h:5.3,n:["Hurda Tanrısı","Scrap God"],tint:0xd0a0ff,goo:0x60ffe0,mv:['barrels', 'slam', 'spray', 'barrels']},
 goldpharaoh:{r:'skeleton',h:5.4,n:["Altın Firavun","Golden Pharaoh"],tint:0xffc830,goo:0xffd040,mv:['summon', 'charge', 'spray', 'slam']},
 abyss:{r:'slime_horned',h:5,n:["Uçurum","The Abyss"],tint:0x4090c0,goo:0x40e0e0,mv:['leap', 'spray', 'summon', 'leap']},
 bonedragon:{r:'dragon',h:5.4,n:["Kemik Ejder","Bone Dragon"],tint:0xfff0e0,goo:0xffe0b0,mv:['spray', 'charge', 'leap', 'slam', 'spray']},
 overmind:{r:'mech_heavy',h:5.2,n:["Üst Akıl","Overmind"],tint:0x60e0ff,goo:0x60f0ff,mv:['spray', 'barrels', 'spray', 'summon', 'charge']},
 patientx:{r:'demon',h:5.5,n:["Hasta X","Patient X"],tint:0xb0ff40,goo:0xb0ff30,mv:['leap', 'spray', 'summon', 'charge', 'slam']},
 endking:{r:'trex',h:5.7,n:["Sonsuzluk Kralı","King of the End"],tint:0xffb050,goo:0xffd040,mv:['charge', 'spray', 'leap', 'barrels', 'summon', 'slam']}
};
const icon=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[n]||''}"/></svg>`;
