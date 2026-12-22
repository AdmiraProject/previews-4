/* Casas para tu terreno: modelos y fotos */
(function(){var d=document;[].forEach.call(d.querySelectorAll('.rs'),function(rs){
var $=function(s){return rs.querySelector(s)},$$=function(s,c){return[].slice.call((c||rs).querySelectorAll(s))};
var gs=$$('.rs-g'),pn=$$('[role=tabpanel]'),tb=$$('[role=tab]'),ct=$('.rs-p span'),n=0,f=0;
var foto=function(i){var im=$$('img',gs[n]);f=(i+im.length)%im.length;im.forEach(function(e,k){e.classList.toggle('on',k===f)});ct.textContent=(f+1)+' / '+im.length};
var sel=function(i,foc){n=(i+tb.length)%tb.length;gs.forEach(function(e,k){e.classList.toggle('on',k===n)});pn.forEach(function(e,k){e.hidden=k!==n;e.classList.toggle('pf',k===n)});tb.forEach(function(e,k){e.setAttribute('aria-selected',k===n);e.tabIndex=k===n?0:-1});foto(0);if(foc)tb[n].focus()};
tb.forEach(function(e,i){e.addEventListener('click',function(){sel(i)});e.addEventListener('keydown',function(k){var m={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tb.length-1}[k.key];if(m!=null){k.preventDefault();sel(m,1)}})});
$('[data-fp]').addEventListener('click',function(){foto(f-1)});$('[data-fn]').addEventListener('click',function(){foto(f+1)});
var x=null,b=$('.rs-i');b.addEventListener('touchstart',function(e){x=e.touches[0].clientX},{passive:true});b.addEventListener('touchend',function(e){if(x===null)return;var m=e.changedTouches[0].clientX-x;x=null;if(Math.abs(m)>45)foto(f+(m<0?1:-1))},{passive:true});
})})();
