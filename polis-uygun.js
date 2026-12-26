(function(){
var f=document.getElementById('uygun'),o=document.getElementById('cevap');
f.addEventListener('submit',function(e){e.preventDefault();
 var m=f.m.value,p=+f.p.value,d=f.d.value,c=f.c.value,b=+f.b.value,k=+f.k.value,bki=k/Math.pow(b/100,2);
 var lise=m==='lise',yol=lise?'PMYO':'POMEM',min=lise?250:(m==='onlisans'?65:60),eksik=[];
 if(p<min)eksik.push('Puan en az '+min+' olmalı.');
 if(!lise&&p>100)eksik.push('KPSS puanı 100 üzerinden girilmeli.');
 if(lise){if(d<'2001-01-01')eksik.push('Yaş sınırını aşıyorsun (1 Ocak 2001 ve sonrası doğumlular).');if(d>'2008-10-01')eksik.push('1 Ekim 2026 itibarıyla 18 yaşını doldurmuş olman gerekiyordu.')}
 else if(d<'1996-01-01')eksik.push('Yaş sınırını aşıyorsun (1 Ocak 1996 ve sonrası doğumlular).');
 var boy=c==='k'?162:167;if(b<boy)eksik.push('Boy en az '+boy+' cm olmalı.');
 if(bki<18||bki>27)eksik.push('Beden kitle indeksin '+bki.toFixed(1).replace('.',',')+'; 18–27 arasında olmalı.');
 o.textContent='';var h=document.createElement('h2');h.textContent=eksik.length?'✗ '+yol+': şu anki bilgilerle uymuyor':'✓ '+yol+' sana uygun görünüyor';o.appendChild(h);
 if(eksik.length){var u=document.createElement('ul');eksik.forEach(function(x){var l=document.createElement('li');l.textContent=x;u.appendChild(l)});o.appendChild(u)}
 var a=document.createElement('a');a.className='btn';a.href='/polis/surec/';a.textContent='Sıradaki adımları gör';o.appendChild(a);
});})();
