(function(){
document.addEventListener('DOMContentLoaded',function(){
 var grid=document.getElementById('catalog-grid'),search=document.getElementById('catalog-search'),family=document.getElementById('catalog-family'),route=document.getElementById('catalog-route'),result=document.getElementById('catalog-result'),count=document.getElementById('catalog-count'),featured=document.getElementById('catalog-featured'),familiesBox=document.getElementById('catalog-families');
 if(!grid)return;var records=[];
 function norm(s){return String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 var initialQ='';try{initialQ=new URLSearchParams(window.location.search).get('q')||'';search.value=initialQ}catch(e){}
 var roleVisuals={
 'kh-001':{src:'https://dogugazetesicom.teimg.com/crop/1280x720/dogugazetesi-com/uploads/2025/12/polis-2.jpg',alt:'Şehir içinde görev yapan üniformalı Türk polis memuru'},
 'kh-003':{src:'https://foto.haberler.com/haber/2026/04/09/bekcilerin-yetkileri-degisti_f2e0ddc8fe_amp.jpg',alt:'Bekçi yazılı üniformasıyla gece devriyesindeki çarşı ve mahalle bekçisi'},
 'kh-004':{src:'https://fibhabercom.teimg.com/crop/1280x720/fibhaber-com/uploads/2025/07/523331323-1087420306898125-9206527774115327859-n-1.jpg',alt:'Kırsal bölgede devriye görevindeki jandarma personeli'},
 'kh-005':{src:'https://im.haberturk.com/l/2024/03/19/ver1710828333/3670466/jpg/1200x628',alt:'Jandarma personelinin arazi görevinden fotoğraf'},
 'kh-007':{src:'https://trthaberstatic.cdn.wp.trt.com.tr/resimler/1926000/sahil-guvenlik-aa-1927454.jpg',alt:'Devriye botunda görev yapan Sahil Güvenlik personeli'},
 'kh-008':{src:'https://61saatcom.teimg.com/61saat-com/uploads/2024/11/ekran-resmi-2024-11-15-131200.png',alt:'Sahil Güvenlik botunda görevli personel ve devriye gemisi'},
 'kh-009':{src:'https://images.unsplash.com/photo-1508615070457-7baeda0a2f4c?auto=format&fit=crop&w=900&q=82',alt:'Deniz güvenliği ve komuta görevini temsil eden denizcilik görseli'},
 'kh-010':{src:'https://www.kkk.tsk.tr/default/img/haber/984/4.jpg',alt:'Türk Kara Kuvvetleri personelinin arazi eğitiminden fotoğraf'},
 'kh-011':{src:'https://cdnuploads.aa.com.tr/uploads/PhotoGallery/2014/07/20/thumbs_b2_5bc5513ba8b093f6ef3a09dab385be94.jpg',alt:'Kamuflajlı askerî öğrencilerin sahada eğitim faaliyeti'},
 'kh-012':{src:'https://images.pexels.com/photos/30835311/pexels-photo-30835311.jpeg?cs=srgb&dl=pexels-ceyda-sefer-1084731070-30835311.jpg&fm=jpg',alt:'Anıtkabir’de nöbet görevindeki Türk askeri'},
 'kh-013':{src:'https://kho.msu.edu.tr/MyImages/photo_galleries/hrb_ask_egt/E%C4%9Fitim%20Sayfas%C4%B1/Yeni%20klas%C3%B6r/ke%20%289%29.jpg',alt:'Kara Harp Okulunda askerî eğitim yapan personel'},
 'kh-014':{src:'https://kho.msu.edu.tr/MyImages/page_imgs/askeri/alay/ana%20sekme.jpg',alt:'Kara Harp Okulu askerî öğrencileri ve tören düzeni'},
 'kh-015':{src:'https://img.piri.net/resim/imagecrop/2022/11/24/01/26/resized_39a40-5e4a16f3c4b1cc87nfazkorumamemuru.jpg',alt:'Ceza infaz kurumunda görevli infaz ve koruma memuru'},
 'kh-016':{src:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=82',alt:'Adliyede zabıt kâtipliği ve resmî evrak işlemleri'},
 'kh-017':{src:'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=900&q=82',alt:'Adliye salonu ve mübaşirlik görev ortamı'},
 'kh-018':{src:'https://cdn.halktv.com.tr/other/2024/06/25/ozel-guvenlik.webp',alt:'Özel güvenlik yazılı üniformasıyla bina girişinde görevli güvenlik personeli'},
 'kh-019':{src:'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=82',alt:'Gümrük ve sınır lojistiği alanı'},
 'kh-020':{src:'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=82',alt:'Orman muhafaza ve doğa koruma alanı'},
 'kh-021':{src:'https://images.unsplash.com/photo-1599708153386-62bf2f03f89a?auto=format&fit=crop&w=900&q=82',alt:'Arama kurtarma ve afet müdahale çalışması'},
 'kh-022':{src:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82',alt:'Saha ve afet planlama çalışmasını temsil eden görsel'},
 'kh-023':{src:'https://www.sherbornma.org/ImageRepository/Document?documentId=3683',alt:'Acil müdahale ve itfaiye kurtarma çalışması'},
 'kh-024':{src:'https://www.mersin.bel.tr/uploads/images/buyuksehir-zabita-ekipleri-kentin-dort-bir-yaninda-denetimde-1jpg-43655120241010091250.jpg',alt:'Belediye zabıta ekiplerinin denetim görevi'}
 };
 function visualFor(r){
  if(roleVisuals[r.id])return roleVisuals[r.id];
  var title=String(r.title||r.family||'Kamu kariyeri');
  var id=String(r.id||'');
  var kind='career';
  var rules=[
   [/uzman hekim|pratisyen hekim|doktor öğretim/i,'doctor'],
   [/hemşire/i,'nurse'],[/ebe/i,'midwife'],[/paramedik|acil tıp teknisyeni/i,'ambulance'],
   [/diş tabibi/i,'dentist'],[/eczacı/i,'pharmacist'],[/anestezi/i,'anesthesia'],
   [/laboratuvar|laborant|biyolog|sağlık fizikçisi/i,'lab'],[/radyoloji/i,'radiology'],
   [/ameliyathane/i,'surgery'],[/fizyoterapist|ergoterapist/i,'therapy'],
   [/diyetisyen/i,'nutrition'],[/psikolog|psikolojik danışman/i,'psychology'],
   [/odyolog/i,'hearing'],[/dil ve konuşma terapisti/i,'speech'],
   [/sosyal çalışmacı|çocuk gelişimcisi|adli destek/i,'social'],
   [/öğretmen|öğretici|eğitim/i,'teacher'],[/araştırma görevlisi|öğretim görevlisi|doçent|profesör|akademisyen/i,'academic'],
   [/hâkim|hakim|savcı|avukat|hukuk müşaviri/i,'justice'],
   [/zabıt kâtibi|mübaşir|icra müdürü|icra müdür yardımcısı/i,'court'],
   [/infaz ve koruma/i,'prison'],[/uzman yardımcısı|müfettiş|denetçi|kontrolör|kaymakam/i,'inspector'],
   [/gelir uzmanı|vergi|mali hizmetler|muhasebe|ekonomist/i,'finance'],
   [/diplomat|konsolosluk/i,'diplomat'],[/insan kaynakları/i,'people'],
   [/memur|büro personeli|veri hazırlama|bilgisayar işletmeni|arşiv|kütüphaneci|tercüman|istatistikçi/i,'office'],
   [/bilgisayar mühendisi|yazılım|programcı|siber güvenlik|sistem uzmanı|bilgisayar teknikeri/i,'computer'],
   [/elektrik/i,'electric'],[/makine/i,'mechanic'],[/inşaat|şehir plancısı|mimar/i,'building'],
   [/harita|cbs/i,'mapping'],[/jeoloji|jeofizik|maden|petrol|nükleer|enerji/i,'energy'],
   [/çevre|orman|peyzaj|yaban hayatı/i,'nature'],[/ziraat|gıda mühendisi|veteriner|hayvancılık/i,'agriculture'],
   [/su ürünleri|balıkçılık/i,'marinebio'],[/meteoroloji/i,'weather'],
   [/pilot|hava trafik|uçak bakım/i,'aviation'],[/gemi|liman|sahil güvenlik/i,'ship'],
   [/demiryolu|tren|makinist/i,'rail'],[/posta|lojistik|ulaştırma|haberleşme/i,'logistics'],
   [/arkeolog|müze|sanat tarihçisi/i,'museum'],[/restoratör|konservatör/i,'restoration'],
   [/grafiker|sanatçı|müzisyen|tiyatro/i,'arts'],[/antrenör|spor/i,'sport'],
   [/temizlik görevlisi/i,'cleaning'],[/şoför/i,'driver'],[/iş makinesi operatörü/i,'machine'],
   [/aşçı/i,'chef'],[/bakım-onarım|tekniker|teknisyen/i,'tools'],
   [/kalorifer|ısıtma/i,'heating'],[/imam-hatip|müezzin|vaiz|kur.an kursu|din hizmetleri/i,'religion'],
   [/itfaiye/i,'fire'],[/afad|arama kurtarma|sivil savunma/i,'rescue'],
   [/polis|komiser|bekçi/i,'police'],[/jandarma|uzman erbaş|subay|astsubay|askerî öğrenci|askeri öğrenci/i,'military'],
   [/güvenlik|koruma/i,'security'],[/gümrük/i,'customs'],[/zabıta/i,'municipal']
  ];
  for(var ri=0;ri<rules.length;ri++){if(rules[ri][0].test(title)){kind=rules[ri][1];break}}
  if(!r.title&&r.family){kind='family'}
  var icons={
   doctor:'<path d="M390 92h120v70c0 42-26 68-60 68s-60-26-60-68z" fill="#fff" stroke="#315b75" stroke-width="8"/><path d="M410 92v-18h80v18" fill="none" stroke="#315b75" stroke-width="8"/><path d="M450 230v46m0 0c0 34 54 34 54 0v-20" fill="none" stroke="#f4c56a" stroke-width="12" stroke-linecap="round"/><circle cx="504" cy="270" r="13" fill="none" stroke="#f4c56a" stroke-width="8"/><path d="M375 300c10-48 44-64 75-64s65 16 75 64" fill="#eaf2f6" stroke="#315b75" stroke-width="8"/>',
   nurse:'<path d="M390 112q60-72 120 0v28H390z" fill="#fff" stroke="#315b75" stroke-width="8"/><path d="M438 96h24m-12-12v24" stroke="#d84a4a" stroke-width="9" stroke-linecap="round"/><circle cx="450" cy="190" r="48" fill="#e9b995"/><path d="M365 310q10-70 85-70t85 70" fill="#fff" stroke="#315b75" stroke-width="8"/><path d="M450 260v45m-20-22h40" stroke="#d84a4a" stroke-width="9" stroke-linecap="round"/>',
   midwife:'<circle cx="415" cy="155" r="40" fill="#e9b995"/><circle cx="490" cy="210" r="27" fill="#f0c7a5"/><path d="M350 305q12-90 80-90 42 0 60 42 12-26 42-26 44 0 58 74" fill="#fff" stroke="#315b75" stroke-width="8"/><path d="M450 180q25 30 52 30" stroke="#d98c76" stroke-width="10" fill="none" stroke-linecap="round"/>',
   ambulance:'<rect x="345" y="150" width="210" height="125" rx="18" fill="#fff" stroke="#315b75" stroke-width="9"/><path d="M555 195h45l40 45v35H555z" fill="#e7f1f5" stroke="#315b75" stroke-width="9"/><path d="M435 175v70m-35-35h70" stroke="#d84a4a" stroke-width="16" stroke-linecap="round"/><circle cx="410" cy="285" r="22" fill="#263b4a"/><circle cx="575" cy="285" r="22" fill="#263b4a"/>',
   dentist:'<path d="M450 90c-75-42-112 26-90 100 13 43 22 105 53 105 23 0 15-65 37-65s14 65 37 65c31 0 40-62 53-105 22-74-15-142-90-100z" fill="#fff" stroke="#315b75" stroke-width="9"/><path d="M405 165q45 30 90 0" fill="none" stroke="#8ab5c4" stroke-width="9"/>',
   pharmacist:'<path d="M385 110h130v180H385z" rx="15" fill="#fff" stroke="#315b75" stroke-width="9"/><path d="M385 160h130" stroke="#315b75" stroke-width="8"/><path d="M450 185v70m-35-35h70" stroke="#54a58b" stroke-width="16" stroke-linecap="round"/><path d="M365 90h170" stroke="#f4c56a" stroke-width="12" stroke-linecap="round"/>',
   teacher:'<path d="M330 110h240v175H330z" fill="#315b75" rx="12"/><path d="M355 140h190v115H355z" fill="#eaf2f6"/><path d="M390 180h120m-120 35h80" stroke="#54a58b" stroke-width="10" stroke-linecap="round"/><path d="M450 285v28m-55 0h110" stroke="#f4c56a" stroke-width="10" stroke-linecap="round"/>',
   justice:'<path d="M450 95v185m-90-145h180M390 135l-45 80h90zm120 0-45 80h90z" fill="none" stroke="#f4c56a" stroke-width="11" stroke-linejoin="round"/><path d="M370 285h160" stroke="#315b75" stroke-width="13" stroke-linecap="round"/>',
   court:'<path d="M350 145l100-55 100 55z" fill="#f4c56a" stroke="#315b75" stroke-width="8"/><path d="M370 155v120m55-120v120m55-120v120m55-120v120M345 285h210" stroke="#315b75" stroke-width="11"/>',
   computer:'<rect x="325" y="105" width="250" height="165" rx="15" fill="#eaf2f6" stroke="#315b75" stroke-width="10"/><path d="M450 270v40m-65 0h130" stroke="#315b75" stroke-width="12" stroke-linecap="round"/><path d="M390 160l35 30-35 30m70 0h50" fill="none" stroke="#54a58b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
   lab:'<path d="M415 90h70m-55 0v85l-65 105q-10 20 20 20h130q30 0 20-20l-65-105V90" fill="#eaf2f6" stroke="#315b75" stroke-width="10" stroke-linejoin="round"/><path d="M385 245h130" stroke="#54a58b" stroke-width="14"/>',
   building:'<path d="M345 300V155l105-65 105 65v145" fill="#eaf2f6" stroke="#315b75" stroke-width="10"/><path d="M410 300v-80h80v80m-110-105h35m65 0h35" stroke="#54a58b" stroke-width="10"/>',
   agriculture:'<path d="M450 295V130m0 75q-105 0-110-100 95 0 110 100zm0 40q105 0 110-100-95 0-110 100z" fill="#70ad83" stroke="#315b75" stroke-width="9" stroke-linejoin="round"/>',
   police:'<path d="M450 85l105 40v75q0 85-105 120-105-35-105-120v-75z" fill="#315b75" stroke="#f4c56a" stroke-width="9"/><path d="M410 185h80m-40-40v80" stroke="#fff" stroke-width="15" stroke-linecap="round"/>',
   military:'<path d="M350 150q100-100 200 0l-20 45H370z" fill="#6d8666" stroke="#315b75" stroke-width="9"/><path d="M375 200h150v90H375z" fill="#49664e" stroke="#315b75" stroke-width="9"/><path d="M450 220l18 22-18 22-18-22z" fill="#f4c56a"/>',
   ship:'<path d="M320 220h260l-35 65H370z" fill="#315b75"/><path d="M420 220V110h95v110m-95-70h95" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M330 300q40 25 80 0t80 0 80 0" fill="none" stroke="#54a5b5" stroke-width="10"/>',
   aviation:'<path d="M450 75l35 130 120 55-5 25-125-35-15 80-25 0-15-80-125 35-5-25 120-55z" fill="#eaf2f6" stroke="#315b75" stroke-width="9" stroke-linejoin="round"/>',
   rail:'<path d="M390 90h120q35 0 35 40v145q0 35-35 35H390q-35 0-35-35V130q0-40 35-40z" fill="#eaf2f6" stroke="#315b75" stroke-width="10"/><path d="M385 145h130v70H385z" fill="#54a5b5"/><circle cx="400" cy="285" r="15" fill="#315b75"/><circle cx="500" cy="285" r="15" fill="#315b75"/>',
   religion:'<path d="M350 295V175q100-135 200 0v120" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M450 90v-45m-12 18h24" stroke="#f4c56a" stroke-width="9"/><path d="M420 295v-65h60v65" fill="#54a58b"/>',
   fire:'<path d="M450 75q70 75 25 135 45-10 45 55 0 70-70 70t-70-70q0-45 45-85-10 55 25 60-15-75 0-165z" fill="#e36e48" stroke="#315b75" stroke-width="9"/>',
   rescue:'<path d="M450 85l105 40v75q0 85-105 120-105-35-105-120v-75z" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M450 145v100m-50-50h100" stroke="#d84a4a" stroke-width="17" stroke-linecap="round"/>',
   finance:'<path d="M340 155h220v145H340z" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M380 250l40-45 35 25 65-75" fill="none" stroke="#54a58b" stroke-width="12" stroke-linecap="round"/><path d="M380 120h140" stroke="#f4c56a" stroke-width="12" stroke-linecap="round"/>',
   tools:'<path d="M370 105l65 65-45 45-65-65q-15-25 5-45t40 0zm100 90l65 65q20 20 0 40t-40 0l-65-65z" fill="#f4c56a" stroke="#315b75" stroke-width="9"/><path d="M390 255l130-130" stroke="#315b75" stroke-width="18" stroke-linecap="round"/>',
   social:'<circle cx="405" cy="150" r="38" fill="#e9b995"/><circle cx="495" cy="150" r="38" fill="#d9a783"/><path d="M330 295q8-85 75-85t75 85m-20 0q8-85 75-85t75 85" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/>',
   nature:'<path d="M450 300V145m0 65q-100 0-115-105 100 0 115 105zm0 25q100 0 115-105-100 0-115 105z" fill="#70ad83" stroke="#315b75" stroke-width="9"/>',
   sport:'<circle cx="450" cy="190" r="90" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M450 100l35 50-20 60h-60l-20-60zm-90 90l55 20 35 70m90-90l-55 20-35 70" fill="none" stroke="#54a58b" stroke-width="9"/>',
   arts:'<path d="M350 280q-35-130 80-180 110-45 150 70 25 90-75 120-100 30-155-10z" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M405 170l25 25m45-50l25 25m-50 65l25 15" stroke="#d8896b" stroke-width="17" stroke-linecap="round"/>',
   family:'<circle cx="450" cy="185" r="92" fill="#eaf2f6" stroke="#315b75" stroke-width="9"/><path d="M450 125v120m-60-60h120" stroke="#54a58b" stroke-width="12" stroke-linecap="round"/>'
  };
  var palette=['#173f5d','#315b50','#6a4d2e','#3d5275','#4c465f'];
  var ix=Array.from(title).reduce(function(a,c){return a+c.charCodeAt(0)},0)%palette.length;
  var glyphs={academic:'🎓',inspector:'🔎',diplomat:'🌐',people:'👥',office:'🗂️',electric:'⚡',mechanic:'⚙️',mapping:'🗺️',marinebio:'🐟',weather:'🌦️',logistics:'📦',museum:'🏺',restoration:'🛠️',cleaning:'🧹',driver:'🚐',machine:'🚜',chef:'🍳',heating:'♨️',prison:'🔒',security:'🛡️',customs:'🛃',municipal:'🏙️',anesthesia:'🩺',radiology:'🩻',surgery:'🏥',therapy:'🧑‍🦽',nutrition:'🥗',psychology:'🧠',hearing:'👂',speech:'🗣️',career:'✦'};
  var icon=icons[kind]||('<text x="450" y="235" text-anchor="middle" font-size="150">'+(glyphs[kind]||'✦')+'</text>');
  var safe=title.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]});
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 360"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="'+palette[ix]+'"/><stop offset="1" stop-color="#101d29"/></linearGradient></defs><rect width="900" height="360" fill="url(#g)"/><circle cx="450" cy="180" r="142" fill="#fff" opacity=".07"/><g>'+icon+'</g><path d="M45 45h130" stroke="#f4c56a" stroke-width="5" stroke-linecap="round"/><text x="52" y="65" fill="#f5bd61" font-family="Arial,sans-serif" font-size="18" font-weight="700">KAMUHAVUZU REHBER</text><text x="52" y="340" fill="#fff" font-family="Arial,sans-serif" font-size="24" font-weight="700">'+safe+'</text></svg>';
  return {src:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg),alt:title+' mesleğini diğer unvanlardan ayıran özel kariyer illüstrasyonu'};
 }
 function makeMedia(r,cls){var m=document.createElement('div');m.className=cls;var im=document.createElement('img');var v=visualFor(r);im.src=v.src;im.alt=v.alt;im.loading='lazy';im.decoding='async';m.appendChild(im);return m}
 function routeMatches(r,v){if(!v)return true;var s=norm(r.route+' '+r.pathway);if(v==='KPSS')return s.indexOf('kpss')>-1;if(v==='Kurum sınavı')return /kurum sinavi|yazili.sozlu sinav|yarisma sinavi/.test(s);if(v==='Özel mevzuat')return /ozel mevzuat|personel temin kilavuzu/.test(s);if(v==='Akademik ilan')return /akademik|universite/.test(s);if(v==='İŞKUR')return /iskur|kamu isci/.test(s);return true}
 function draw(){var q=norm(search.value),f=family.value,v=route.value,shown=0;grid.querySelectorAll('.catalog-item').forEach(function(el){var r=records[Number(el.dataset.index)],hay=norm(r.title+' '+r.family+' '+r.what+' '+r.pathway);var ok=(!q||hay.indexOf(q)>-1)&&(!f||r.family===f)&&routeMatches(r,v);el.hidden=!ok;if(ok)shown++});result.textContent=shown+' meslek gösteriliyor';var no=grid.querySelector('.catalog-empty');if(no)no.hidden=shown!==0}
 function makeCard(r,i,featuredMode){var a=document.createElement(featuredMode?'a':'article');a.className=featuredMode?'featured-career':'catalog-item';if(featuredMode)a.href='/meslek/?id='+encodeURIComponent(r.id);a.style.setProperty('--card-order',String(i%12));a.appendChild(makeMedia(r,'catalog-media'));var top=document.createElement('span');top.className='catalog-family';top.textContent=r.family;var h=document.createElement('h2');h.textContent=r.title;var p=document.createElement('p');p.textContent=r.what;var tag=document.createElement('span');tag.className='catalog-route';tag.textContent=r.route;var go=document.createElement(featuredMode?'span':'a');go.className='catalog-card-go';go.textContent='Kariyer yolunu keşfet ↗';if(!featuredMode){go.href='/meslek/?id='+encodeURIComponent(r.id);go.addEventListener('click',function(e){e.stopPropagation()})}a.append(top,h,p,tag,go);return a}
 fetch('/meslekler.json?v=20261225-7',{cache:'no-store'}).then(function(r){if(!r.ok)throw Error('Katalog yüklenemedi');return r.json()}).then(function(data){
 records=data.roles||[];count.textContent=records.length+' ayrı kamu unvanı ve kariyer yolu';
 if(familiesBox){familiesBox.textContent='';data.families.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className='family-tile';b.style.setProperty('--card-order',String(i));var n=records.filter(function(r){return r.family===x}).length;var v=visualFor({family:x});var media=document.createElement('span');media.className='family-media';var im=document.createElement('img');im.src=v.src;im.alt=v.alt;im.loading='lazy';im.decoding='async';media.appendChild(im);var strong=document.createElement('strong');strong.textContent=x;var small=document.createElement('small');small.textContent=n+' unvanı keşfet';b.append(media,strong,small);b.addEventListener('click',function(){family.value=x;draw();grid.scrollIntoView({behavior:'smooth',block:'start'})});familiesBox.appendChild(b)})}
 data.families.forEach(function(x){var o=document.createElement('option');o.value=x;o.textContent=x;family.appendChild(o)});
 if(featured){featured.textContent='';var picks=records.filter(function(r){return /Polis memuru|Hemşire|Öğretmen|Zabıta memuru|Bilgisayar mühendisi|Uzman erbaş|Zabıt kâtibi|Paramedik/i.test(r.title)}).slice(0,8);picks.forEach(function(r,i){featured.appendChild(makeCard(r,i,true))})}
 grid.textContent='';records.forEach(function(r,i){var card=makeCard(r,i,false);card.dataset.index=i;var details=document.createElement('details');details.className='catalog-inline-details';var sum=document.createElement('summary');sum.textContent='İşe giriş yolu ve resmî kaynak';var info=document.createElement('p');info.textContent=r.pathway;var status=document.createElement('p');status.textContent=r.status;var source=document.createElement('a');source.className='catalog-source';source.href=r.sourceUrl;source.target='_blank';source.rel='noopener noreferrer';source.textContent='Resmî kaynak: '+r.sourceName+' ↗';details.append(sum,info,status,source);card.appendChild(details);grid.appendChild(card)});
 var empty=document.createElement('p');empty.className='catalog-empty';empty.textContent='Bu filtrelerle eşleşen meslek bulunamadı.';empty.hidden=true;grid.appendChild(empty);draw()
 }).catch(function(){grid.textContent='Meslek kataloğu şu anda yüklenemiyor. Lütfen daha sonra tekrar deneyin.';count.textContent='Katalog yüklenemedi'});
 [search,family,route].forEach(function(el){el.addEventListener('input',draw);el.addEventListener('change',draw)});
});
})();