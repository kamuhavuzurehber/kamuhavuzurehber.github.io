(function(){
"use strict";
var KEY="khr-tsk-profil",PLAN="khr-tsk-plan";
function read(k,fallback){try{var v=localStorage.getItem(k);return v?JSON.parse(v):fallback}catch(e){return fallback}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function el(id){return document.getElementById(id)}
var form=el("career-finder");
if(form){
 var step=1,steps=[].slice.call(form.querySelectorAll(".finder-step")),back=el("finder-back"),next=el("finder-next"),submit=el("finder-submit"),progress=el("finder-progress-bar"),label=el("finder-step-label"),desc=el("finder-progress-label"),result=el("finder-result");
 var labels={1:"Profilini tanıyalım",2:"Hedefini belirleyelim",3:"Son bir bilgi"};
 function show(n){step=n;steps.forEach(function(s){s.classList.toggle("active",Number(s.dataset.fstep)===n)});back.disabled=n===1;next.hidden=n===3;submit.hidden=n!==3;label.textContent="ADIM "+n+" / 3";desc.textContent=labels[n];progress.style.width=(n/3*100)+"%";result.hidden=true}
 function selected(name){var r=form.querySelector('input[name="'+name+'"]:checked');return r?r.value:""}
 function validate(){var box=steps[step-1];if(!box.querySelector("input:checked")){box.classList.remove("nudge");void box.offsetWidth;box.classList.add("nudge");var p=box.querySelector("p");if(p){if(!p.dataset.text)p.dataset.text=p.textContent;box.onchange=function(){p.textContent=p.dataset.text;p.style.color=""};p.textContent="Devam etmek için seçeneklerden birini işaretle.";p.style.color="#b44b35"}return false}return true}
 back.onclick=function(){if(step>1)show(step-1)};
 next.onclick=function(){if(validate())show(Math.min(3,step+1))};
 form.onsubmit=function(e){e.preventDefault();if(!validate())return;var profile={education:selected("education"),goal:selected("goal"),service:selected("service")};write(KEY,profile);render(profile);form.hidden=true;result.hidden=false;result.scrollIntoView({behavior:"smooth",block:"nearest"})};
 function buildPaths(p){
  var paths=[],goal=p.goal,edu=p.education;
  var msu={name:"MSÜ askerî öğrencilik",desc:"Lise son sınıf/mezun adaylar için Harp Okulları veya Astsubay MYO rotasını ve ilgili yılın MSÜ-YKS şartlarını araştır.",url:"https://www.osym.gov.tr/",anchor:"#yollar"};
  var extSub={name:"Dış kaynaktan subaylık",desc:"Üniversite mezunlarına yönelik ilanlarda bölüm, yaş, puan ve kuvvet şartlarını tek tek kontrol et.",url:"https://personeltemin.msb.gov.tr/",anchor:"#yollar"};
  var extAst={name:"Dış kaynaktan astsubaylık",desc:"Ön lisans/lisans programı ve branş şartı bulunan temin ilanlarını takip et.",url:"https://personeltemin.msb.gov.tr/",anchor:"#yollar"};
  var expert={name:"Uzman erbaşlık",desc:"Her temin döneminin öğrenim, yaş, askerlik, sağlık ve fiziki yeterlilik şartlarını ilan üzerinden doğrula.",url:"https://personeltemin.msb.gov.tr/",anchor:"#yollar"};
  var contract={name:"Sözleşmeli er/erbaş",desc:"Bu statünün uzman erbaşlıktan farklı olduğunu bilerek güncel sözleşmeli er temin kılavuzunu incele.",url:"https://personeltemin.msb.gov.tr/",anchor:"#yollar"};
  if(goal==="subay"){paths.push(edu==="lise"?msu:extSub);if(edu==="lise")paths.push({name:"Subaylık için sonraki adım",desc:"Harp Okulu yolunda MSÜ sınavının yanında ilgili YKS oturumları ve tercih aşamaları da bulunur.",url:"https://www.msu.edu.tr/",anchor:"#yollar"})}
  else if(goal==="astsubay"){paths.push(edu==="lise"?msu:extAst);if(edu==="lise")paths.push({name:"Astsubay MYO",desc:"MSÜ sınavı, TYT, tercih ve ikinci seçim aşamalarının ilgili yıl kılavuzunu incele.",url:"https://www.msu.edu.tr/",anchor:"#yollar"})}
  else if(goal==="uzman"){paths.push(expert);paths.push(contract)}
  else if(goal==="sozlesmeli"){paths.push(contract);paths.push(expert)}
  else {if(edu==="lise")paths.push(msu);else{paths.push(extSub);paths.push(extAst)}paths.push(expert);paths.push(contract)}
  return paths;
 }
 function render(p){var paths=buildPaths(p),edu={lise:"Lise",onlisans:"Ön lisans",lisans:"Lisans",lisansustu:"Lisansüstü"}[p.education],goal={subay:"Subaylık",astsubay:"Astsubaylık",uzman:"Uzman erbaşlık",sozlesmeli:"Sözleşmeli er/erbaş",kararsiz:"Henüz karar vermedim"}[p.goal],service={yapildi:"Askerlik yaptım",muaf:"Askerlikten muafım",tecilli:"Askerliğim tecilli",yapmadim:"Askerlik yapmadım",ogrenci:"Öğrenciyim"}[p.service];
  result.innerHTML='<span class="result-kicker">SANA ÖZEL İLK YOL HARİTASI</span><h3>'+edu+' eğitim durumuna göre başlangıç rotan</h3><p>Hedefin: <b>'+goal+'</b>. Askerlik durumun: <b>'+service+'</b>. Bu seçimler, hangi ilanları araştıracağına dair başlangıç önerisidir; başvuru uygunluğu anlamına gelmez. Kesin şartları her zaman güncel kılavuz belirler.</p><div class="result-paths">'+paths.map(function(x){return '<article class="result-path"><strong>'+x.name+'</strong><small>'+x.desc+'</small></article>'}).join("")+'</div><div class="result-actions"><a href="'+paths[0].url+'" target="_blank" rel="noopener">İlgili resmî kaynağı aç ↗</a><button type="button" id="save-route">Bu yol haritasını sakla</button><button type="button" id="redo-route">Profilimi değiştir</button></div><p id="route-saved" class="route-saved" aria-live="polite"></p>';
  el("save-route").onclick=function(){write(KEY,p);el("route-saved").textContent="Yol haritan bu cihazda saklandı. Bu sayfaya tekrar geldiğinde profilini kullanabilirsin."};
  el("redo-route").onclick=function(){form.hidden=false;result.hidden=true;show(1);form.scrollIntoView({behavior:"smooth",block:"center"})};
 }
 var saved=read(KEY,null);if(saved&&saved.education&&saved.goal&&saved.service){Object.keys(saved).forEach(function(k){var r=form.querySelector('input[name="'+k+'"][value="'+saved[k]+'"]');if(r)r.checked=true});}
 show(1);
}
var a=el("compare-a"),b=el("compare-b"),out=el("compare-output");
if(a&&b&&out){
 var data={
 msu:{title:"MSÜ askerî öğrencilik",edu:"Lise son sınıf/mezuniyet şartı; MSÜ ve YKS koşulları ilgili yıl kılavuzunda.",entry:"ÖSYM sınavı + MSB tercihleri + ikinci seçim aşamaları.",focus:"Harp Okulu veya Astsubay MYO ayrımını, TYT/AYT gerekliliklerini ve takvimi birlikte takip et.",source:"https://www.osym.gov.tr/"},
 subay:{title:"Dış kaynaktan subay",edu:"İlanın istediği lisans programı ve diploma şartı.",entry:"MSB Personel Temin üzerinden dönemsel ilan ve seçim süreci.",focus:"Kabul edilen fakülte/bölüm, yaş, puan ve branş koşulları ilan bazında değişir.",source:"https://personeltemin.msb.gov.tr/"},
 astsubay:{title:"Astsubaylık",edu:"MSÜ Astsubay MYO veya ilanda kabul edilen dış kaynak mezuniyet alanları.",entry:"Askerî öğrenci seçimi veya dış kaynak temini.",focus:"Astsubay MYO ile dış kaynak astsubay teminini aynı başvuru yolu sanma.",source:"https://personeltemin.msb.gov.tr/"},
 uzman:{title:"Uzman erbaş",edu:"Öğrenim seviyesi ve diğer koşullar ilgili temin kılavuzunda.",entry:"MSB Personel Temin ilanı ve duyurulan seçim aşamaları.",focus:"Askerlik durumu, yaş, sağlık ve fiziki yeterlilik maddelerini ilgili ilandan doğrula.",source:"https://personeltemin.msb.gov.tr/"},
 sozlesmeli:{title:"Sözleşmeli er/erbaş",edu:"İlgili sözleşmeli er temin ilanında belirtilen öğrenim koşulu.",entry:"MSB Personel Temin ilanı, değerlendirme ve eğitim aşamaları.",focus:"Uzman erbaş statüsünden farklıdır; sözleşme ve hizmet koşullarını ayrı incele.",source:"https://personeltemin.msb.gov.tr/"}
 };
 function compare(){var x=data[a.value],y=data[b.value];out.innerHTML=[x,y].map(function(v,i){return '<div class="compare-row"><b>'+ (i===0?"BİRİNCİ YOL":"İKİNCİ YOL")+' · '+v.title+'</b><span><strong>Eğitim:</strong> '+v.edu+'<br><strong>Giriş:</strong> '+v.entry+'<br><strong>Dikkat:</strong> '+v.focus+'<br><a href="'+v.source+'" target="_blank" rel="noopener">Resmî kaynağa git ↗</a></span></div>'}).join("")}
 a.onchange=compare;b.onchange=compare;compare();
}
var checks=[].slice.call(document.querySelectorAll("[data-plan]")),plan=read(PLAN,{});
function drawPlan(){var count=0;checks.forEach(function(c){c.checked=!!plan[c.dataset.plan];if(c.checked)count++});var pct=Math.round(count/checks.length*100);if(el("plan-count"))el("plan-count").textContent=count+" / "+checks.length+" tamamlandı";if(el("plan-percent"))el("plan-percent").textContent=pct+"%";if(el("plan-bar"))el("plan-bar").style.width=pct+"%"}
checks.forEach(function(c){c.onchange=function(){plan[c.dataset.plan]=c.checked;write(PLAN,plan);drawPlan()}});
var reset=el("plan-reset");if(reset)reset.onclick=function(){if(confirm("30 günlük planındaki tüm işaretler silinsin mi?")){plan={};write(PLAN,plan);drawPlan()}};
if(checks.length)drawPlan();
var list=[].slice.call(document.querySelectorAll(".guide-checks input")),done=read("khr-tsk-kontrol",[]);
if(!Array.isArray(done))done=[];
list.forEach(function(c,i){c.checked=!!done[i];c.onchange=function(){done[i]=c.checked;write("khr-tsk-kontrol",done)}});
})();