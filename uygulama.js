(function(){
var d=document.documentElement,al=function(k){try{return localStorage.getItem(k)}catch(e){return null}},yaz=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
d.dataset.theme=al('khr-tema')||'light';
document.addEventListener('DOMContentLoaded',function(){\n var sf=document.querySelector('.search-box');if(sf)sf.addEventListener('submit',function(e){e.preventDefault();var qf=document.getElementById('q');if(qf&&qf.value.trim().length<2)qf.focus()});
 var t=document.getElementById('tema');if(t){t.textContent=d.dataset.theme==='dark'?'☼':'◐';t.onclick=function(){d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';yaz('khr-tema',d.dataset.theme);t.textContent=d.dataset.theme==='dark'?'☼':'◐'}}
 var menu=document.getElementById('menu-toggle'),nav=document.getElementById('ana-menu')||document.querySelector('header nav');
 if(menu&&nav){menu.onclick=function(){var open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç')};nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')})})}
 var kutu=document.querySelectorAll('[data-step]');
 if(kutu.length){var s;try{s=JSON.parse(al('khr-adim'))||{}}catch(e){s={}}
 var ciz=function(){var n=0;kutu.forEach(function(c){c.checked=!!s[c.dataset.step];if(c.checked)n++});var ilerleme=document.getElementById('ilerleme'),bar=document.getElementById('bar');if(ilerleme)ilerleme.textContent=n+' / '+kutu.length+' adım tamam';if(bar)bar.value=Math.round(100*n/kutu.length)};
 kutu.forEach(function(c){c.onchange=function(){s[c.dataset.step]=c.checked;yaz('khr-adim',JSON.stringify(s));ciz()}});
 var sifirla=document.getElementById('sifirla');if(sifirla)sifirla.onclick=function(){if(confirm('Tüm işaretler silinsin mi?')){s={};yaz('khr-adim','{}');ciz()}};ciz()}
 var q=document.getElementById('q');
 if(q){var liste=null,kucuk=function(x){return x.toLocaleLowerCase('tr-TR')},cik=document.getElementById('sonuc');
 var ara=function(){var v=kucuk(q.value.trim());if(!cik)return;cik.textContent='';if(v.length<2||!liste)return;var r=liste.filter(function(p){return kucuk(p.t+' '+p.x).indexOf(v)>-1});
 if(!r.length){var p=document.createElement('p');p.textContent='Bu aramayla eşleşen rehber bulunamadı.';cik.appendChild(p);return}
 r.slice(0,6).forEach(function(p){var a=document.createElement('a');a.href=p.u;a.textContent=p.t+'  ↗';cik.appendChild(a)})};
 q.oninput=ara;fetch('/arama.json').then(function(r){if(!r.ok)throw new Error('Arama yüklenemedi');return r.json()}).then(function(j){liste=j;ara()}).catch(function(){if(cik)cik.textContent='Arama şu anda yüklenemiyor.'})}
});
})();