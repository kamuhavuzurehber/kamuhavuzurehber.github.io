(function(){
var d=document.documentElement,al=function(k){try{return localStorage.getItem(k)}catch(e){return null}},yaz=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
d.dataset.theme=al('khr-tema')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.addEventListener('DOMContentLoaded',function(){
 var t=document.getElementById('tema');t.onclick=function(){d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';yaz('khr-tema',d.dataset.theme)};
 var kutu=document.querySelectorAll('[data-step]');
 if(kutu.length){var s;try{s=JSON.parse(al('khr-adim'))||{}}catch(e){s={}}
  var ciz=function(){var n=0;kutu.forEach(function(c){c.checked=!!s[c.dataset.step];if(c.checked)n++});document.getElementById('ilerleme').textContent=n+' / '+kutu.length+' adım tamam';document.getElementById('bar').value=Math.round(100*n/kutu.length)};
  kutu.forEach(function(c){c.onchange=function(){s[c.dataset.step]=c.checked;yaz('khr-adim',JSON.stringify(s));ciz()}});
  document.getElementById('sifirla').onclick=function(){if(confirm('Tüm işaretler silinsin mi?')){s={};yaz('khr-adim','{}');ciz()}};ciz()}
 var q=document.getElementById('q');
 if(q){var liste=null,kucuk=function(x){return x.toLocaleLowerCase('tr')},cik=document.getElementById('sonuc');
  var ara=function(){var v=kucuk(q.value.trim());cik.textContent='';if(v.length<2||!liste)return;var r=liste.filter(function(p){return kucuk(p.t+' '+p.x).indexOf(v)>-1});
   if(!r.length){cik.textContent='Sonuç bulunamadı.';return}r.forEach(function(p){var a=document.createElement('a');a.className='card link';a.href=p.u;a.textContent=p.t;cik.appendChild(a)})};
  q.oninput=ara;fetch('/arama.json').then(function(r){return r.json()}).then(function(j){liste=j;ara()}).catch(function(){cik.textContent='Arama şu an yüklenemedi.'})}
});})();