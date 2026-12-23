(function(){
'use strict';
var D=document,ES=D.documentElement.lang.slice(0,2)==='es',P=window.PRODUCTOS||{},PRE=D.body.dataset.pre||'',RAIZ=D.body.dataset.raiz||'';
var $=function(s,c){return (c||D).querySelector(s)},$$=function(s,c){return [].slice.call((c||D).querySelectorAll(s))};
var T=function(a,b){return ES?a:b};
var calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
var TEL='526647583993';
var mem={};
function lee(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}}
function guarda(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function pesos(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function wa(txt){window.open('https://wa.me/'+TEL+'?text='+encodeURIComponent(txt),'_blank','noopener')}
function plano(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}

/* aviso que alterna */
var av=$$('.aviso p');if(av.length>1&&!calma){var ai=0;setInterval(function(){av[ai].classList.remove('ve');ai=(ai+1)%av.length;av[ai].classList.add('ve')},3800)}

/* cabecera */
var cab=$('.cab');addEventListener('scroll',function(){cab.classList.toggle('baja',scrollY>40)},{passive:true});

/* cajones */
var velo=$('.velo'),abierto=null,previo=null;
function abre(id){cierra(true);var c=$(id);previo=D.activeElement;abierto=c;velo.classList.toggle('m',id==='#menu');c.classList.add('ve');velo.classList.add('ve');D.documentElement.style.overflow='hidden';setTimeout(function(){var f=$('button,a',c);if(f)f.focus()},60)}
function cierra(s){if(!abierto)return;abierto.classList.remove('ve');velo.classList.remove('ve');D.documentElement.style.overflow='';abierto=null;if(!s&&previo&&previo.focus)previo.focus()}
velo.addEventListener('click',function(){cierra()});
D.addEventListener('keydown',function(e){if(!abierto)return;if(e.key==='Escape')cierra();if(e.key==='Tab'){var f=$$('a[href],button,input',abierto).filter(function(x){return x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&D.activeElement===z){a.focus();e.preventDefault()}}});
D.addEventListener('click',function(e){var b=e.target.closest('[data-abre]');if(b){e.preventDefault();abre(b.dataset.abre)}if(e.target.closest('[data-cierra]'))cierra()});

/* carrito */
function hay(i){return typeof i==='string'&&Object.prototype.hasOwnProperty.call(P,i)}
function leeCarro(){var v=lee('pt_carro',[]),r=[];if(Array.isArray(v))v.forEach(function(l){if(!l||!hay(l.id)||r.some(function(x){return x.id===l.id}))return;var n=Math.floor(Number(l.n));if(n>=1)r.push({id:l.id,n:Math.min(20,n)})});return r}
function leeFav(){var v=lee('pt_fav',[]);return Array.isArray(v)?v.filter(function(i,k){return hay(i)&&v.indexOf(i)===k}):[]}
var carro=leeCarro();
function total(){return carro.reduce(function(s,l){return s+P[l.id].p*l.n},0)}
function lineas(){return carro.map(function(l){var p=P[l.id];return '<div class="linea" data-id="'+l.id+'"><a class="fo" href="'+RAIZ+p.h+'" tabindex="-1" aria-hidden="true"><img src="'+PRE+'img/p/'+p.i+'-m.webp" alt="" width="70" height="70"></a><div><h3><a href="'+RAIZ+p.h+'">'+esc(p.t)+'</a></h3><p>'+esc(p.d)+'</p><div class="fin"><span class="canti"><button type="button" data-n="-1" aria-label="'+T('Quitar una pieza','Remove one')+'">−</button><output aria-live="polite">'+l.n+'</output><button type="button" data-n="1" aria-label="'+T('Agregar una pieza','Add one')+'">+</button></span><b>'+pesos(p.p*l.n)+'</b></div><button type="button" class="quita">'+T('Quitar','Remove')+'</button></div></div>'}).join('')}
function pinta(){var n=carro.reduce(function(s,l){return s+l.n},0);$$('[data-cuenta]').forEach(function(b){b.textContent=n;b.hidden=!n});
var L=$('.carro .lista');if(L){L.innerHTML=carro.length?lineas():'<div class="vacio">'+T('Tu carrito está vacío. Empieza por un departamento.','Your cart is empty. Start with a department.')+'<ul>'+[['belleza','Belleza','Beauty'],['alimentos','Alimentos','Food'],['hogar','Hogar','Home'],['mascotas','Mascotas','Pets']].map(function(d){return '<li><a href="'+RAIZ+d[0]+'.html">'+T(d[1],d[2])+'</a></li>'}).join('')+'</ul></div>';$('.carro .base').hidden=!carro.length;$('.carro [data-total]').textContent=pesos(total())}
var F=$('.final');if(F){F.hidden=!carro.length;$('#final-vacio').hidden=!!carro.length;$('.lista',F).innerHTML=lineas();$$('.lista .linea',F).forEach(function(x){x.querySelector('.quita').insertAdjacentHTML('afterend',' &nbsp; <a class="ver" href="'+P[x.dataset.id].u+'" target="_blank" rel="noopener">'+T('Ver en prontoo.com.mx','See on prontoo.com.mx')+'</a>')});$('[data-total]',F).textContent=pesos(total())}
guarda('pt_carro',carro)}
function agrega(id,n){var l=carro.find(function(x){return x.id===id});if(l)l.n=Math.min(20,l.n+n);else carro.push({id:id,n:n});pinta();abre('#carro')}
D.addEventListener('click',function(e){
var a=e.target.closest('[data-agrega]');if(a){e.preventDefault();var q=a.dataset.canti?+$('#canti').textContent:1;agrega(a.dataset.agrega,q);return}
var l=e.target.closest('.linea');if(l){var id=l.dataset.id,x=carro.find(function(c){return c.id===id}),b=e.target.closest('[data-n]'),dentro=!!l.closest('.carro');
if(b){x.n+=+b.dataset.n;if(x.n<1)carro.splice(carro.indexOf(x),1);if(x.n>20)x.n=20;pinta();var otra=$((dentro?'.carro ':'.final ')+'.linea[data-id="'+id+'"] [data-n="'+b.dataset.n+'"]');if(otra)otra.focus()}
if(e.target.closest('.quita')){carro.splice(carro.indexOf(x),1);pinta();var s=$(dentro?'.carro .x':'main');if(s&&s.focus)s.focus()}}
var c=e.target.closest('#canti-menos,#canti-mas');if(c){var o=$('#canti');o.textContent=Math.max(1,Math.min(20,+o.textContent+(c.id==='canti-mas'?1:-1)))}
});

/* favoritos */
var fav=leeFav();
function pf(){$$('[data-fav]').forEach(function(b){var v=fav.indexOf(b.dataset.fav)>-1;b.setAttribute('aria-pressed',v);var t=$('span',b);if(t&&b.classList.contains('gua'))t.textContent=v?T('Guardado en favoritos','Saved to favorites'):T('Guardar en favoritos','Save to favorites')});
$$('[data-cfav]').forEach(function(b){b.textContent=fav.length;b.hidden=!fav.length})}
D.addEventListener('click',function(e){var b=e.target.closest('[data-fav]');if(!b)return;e.preventDefault();var i=fav.indexOf(b.dataset.fav);if(i>-1)fav.splice(i,1);else fav.push(b.dataset.fav);guarda('pt_fav',fav);pf();if($('#favoritos'))pinFav()});

/* tarjeta hecha en el navegador (busqueda y favoritos) */
function tar(id){var p=P[id];return '<article class="tar" data-id="'+id+'"><a class="losa" href="'+RAIZ+p.h+'" tabindex="-1" aria-hidden="true"><img src="'+PRE+'img/p/'+p.i+'-m.webp" alt="" width="720" height="720" loading="lazy"></a><button type="button" class="cor" data-fav="'+id+'" aria-pressed="false" aria-label="'+T('Guardar ','Save ')+esc(p.t)+'"><svg viewBox="0 0 18 18"><path d="M9 15.6S2 11.7 2 6.7A3.7 3.7 0 0 1 9 5a3.7 3.7 0 0 1 7 1.7c0 5-7 8.9-7 8.9z"/></svg></button><h3><a href="'+RAIZ+p.h+'"><span>'+esc(p.t)+'</span></a></h3><p class="des"><span>'+esc(p.d)+'</span></p><p class="inc"><svg viewBox="0 0 15 13"><path d="M1 3h8v7H1zM9 5.5h3l2 2V10H9z"/></svg>'+T('Envío incluido','Shipping included')+'<b class="vale">'+pesos(p.p)+'</b></p><button type="button" class="mas" data-agrega="'+id+'"><span>'+T('Agregar','Add to cart')+'</span><span>'+pesos(p.p)+'</span></button></article>'}
function pinFav(){var r=$('#favoritos');r.innerHTML=fav.map(tar).join('');r.hidden=!fav.length;$('#fav-vacio').hidden=!!fav.length;pf()}

/* segunda vista al pasar el cursor */
if(matchMedia('(hover:hover)').matches)D.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('.tar');if(!t)return;var o=$('.otra[data-src]',t);if(!o)return;o.onload=function(){o.classList.add('lista')};o.src=o.dataset.src;o.removeAttribute('data-src')});

/* rieles: avance, arrastre y teclado */
function curva(x){var a=0,b=1,t=x,k;for(k=0;k<18;k++){t=(a+b)/2;var v=3*(1-t)*(1-t)*t*.25+3*(1-t)*t*t*.25+t*t*t;if(v<x)a=t;else b=t}return 3*(1-t)*(1-t)*t*.1+3*(1-t)*t*t+t*t*t}
function lleva(r,a,fin){cancelAnimationFrame(r._f);var d=r.scrollLeft,t0;a=Math.max(0,Math.min(r.scrollWidth-r.clientWidth,a));r.style.scrollSnapType='none';if(calma){r.scrollLeft=a;r.style.scrollSnapType='';fin&&fin();return}
r._f=requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/300);r.scrollLeft=d+(a-d)*curva(p);if(p<1)r._f=requestAnimationFrame(f);else{r.style.scrollSnapType='';fin&&fin()}})}
function tramos(r,b){var h=r.children,n=h.length;if(!b||n<2)return;b.innerHTML=new Array(n+1).join('<i></i>');b.classList.add('seg');var x=$$('i',b);function m(){var k=Math.min(n-1,Math.round(r.scrollLeft/(h[1].offsetLeft-h[0].offsetLeft)));x.forEach(function(e,i){e.classList.toggle('es',i===k)})}r.addEventListener('scroll',m,{passive:true});addEventListener('resize',m);m()}
$$('.riel').forEach(function(r){tramos(r,r.parentNode.querySelector('.avance'));var c=D.createElement('div'),h=r.children,x0=null,s0,mov;c.className='rc';r.parentNode.insertBefore(c,r);c.appendChild(r);
function paso(){return h[1]?h[1].offsetLeft-h[0].offsetLeft:r.clientWidth}
var fl=[-1,1].map(function(d){var b=D.createElement('button');b.type='button';b.className='fl '+(d<0?'a':'b');b.setAttribute('aria-label',d<0?T('Anterior','Previous'):T('Siguiente','Next'));b.innerHTML='<svg viewBox="0 0 12 18"><path d="'+(d<0?'M10 2 3 9l7 7':'M2 2l7 7-7 7')+'"/></svg>';b.addEventListener('click',function(){lleva(r,(Math.round(r.scrollLeft/paso())+d)*paso())});c.appendChild(b);return b});
function fin(){fl[0].setAttribute('aria-disabled',r.scrollLeft<2);fl[1].setAttribute('aria-disabled',r.scrollLeft>r.scrollWidth-r.clientWidth-2)}r.addEventListener('scroll',fin,{passive:true});fin();
r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;cancelAnimationFrame(r._f);r.style.scrollSnapType='';x0=e.clientX;s0=r.scrollLeft;mov=false});
addEventListener('pointermove',function(e){if(x0===null)return;var d=e.clientX-x0;if(Math.abs(d)>5&&!mov){mov=true;r.classList.add('tira')}if(mov)r.scrollLeft=s0-d});
addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;x0=null;if(!mov)return;var p=paso(),n=r.scrollLeft/p;lleva(r,(d<0?Math.ceil(n-.15):Math.floor(n+.15))*p);setTimeout(function(){r.classList.remove('tira')},30)});
r.addEventListener('dragstart',function(e){e.preventDefault()});
r.addEventListener('keydown',function(e){if(e.target!==r)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();lleva(r,(Math.round(r.scrollLeft/paso())+(e.key==='ArrowRight'?1:-1))*paso())}})});
$$('.cartas').forEach(function(r){tramos(r,r.parentNode.querySelector('.puntos'))});

/* muros de fotos: avance continuo, sin corte al repetir */
if(!calma)$$('.pared').forEach(function(m){var o=[].slice.call(m.children),n0=o.length;function mide(){m.classList.remove('anda');m.style.marginLeft='';$$('[data-copia]',m).forEach(function(x){x.remove()});function pega(){o.forEach(function(x){var c=x.cloneNode(true);c.dataset.copia='';c.setAttribute('aria-hidden','true');$$('a',c).forEach(function(a){a.tabIndex=-1});$$('img',c).forEach(function(i){i.alt=''});m.appendChild(c)})}
pega();var w=m.children[n0].getBoundingClientRect().left-m.children[0].getBoundingClientRect().left,l=m.getBoundingClientRect().left;if(l>0){m.style.marginLeft=(parseFloat(getComputedStyle(m).marginLeft)-w)+'px';l-=w}for(var t=2*w+l;t<innerWidth+w;t+=w)pega();m.style.setProperty('--w',w+'px');m.style.setProperty('--d',(w/36)+'s');m.classList.add('anda')}
mide();var a=innerWidth;addEventListener('resize',function(){if(innerWidth!==a){a=innerWidth;mide()}})});

/* frases */
var q=$$('.frases .q p');if(q.length){var b=$$('.frases li button'),k=0,reloj;function va(n){q[k].classList.remove('ve');b[k].removeAttribute('aria-current');k=n;q[k].classList.add('ve');b[k].setAttribute('aria-current','true')}
function anda(){clearInterval(reloj);if(!calma)reloj=setInterval(function(){va((k+1)%q.length)},4000)}
b.forEach(function(x,n){x.addEventListener('click',function(){va(n);anda()})});anda()}

/* acordeon */
$$('.ac button').forEach(function(x){x.addEventListener('click',function(){var d=x.parentNode,v=!d.classList.contains('ab');d.classList.toggle('ab',v);x.setAttribute('aria-expanded',v)})});

/* galeria del producto */
var g=$('.gal');if(g){var fs=$$('figure',g),ms=$$('.minis button',g),ps=$$('.pts button',g),tira=$('.fotos',g);
function foto(n,mueve){fs.forEach(function(f,i){f.classList.toggle('ve',i===n)});ms.forEach(function(f,i){f.classList.toggle('ve',i===n)});ps.forEach(function(f,i){f.classList.toggle('ve',i===n)});if(mueve)tira.scrollTo({left:n*234,behavior:calma?'auto':'smooth'})}
ms.forEach(function(x,n){x.addEventListener('click',function(){foto(n)});x.addEventListener('pointerenter',function(){foto(n)})});ps.forEach(function(x,n){x.addEventListener('click',function(){foto(n,true)})});
tira.addEventListener('scroll',function(){if(innerWidth<1000)foto(Math.max(0,Math.min(fs.length-1,Math.round(tira.scrollLeft/234))))},{passive:true});
var fijo=$('.fijo'),ob=$('.compra');if(fijo&&window.IntersectionObserver)new IntersectionObserver(function(e){fijo.classList.toggle('ve',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(ob)}

/* fecha estimada por codigo postal */
var cpg=lee('pt_cp','');if(!/^\d{5}$/.test(cpg))cpg='';
$$('form.cp').forEach(function(f){var i=$('input',f),r=f.parentNode.querySelector('.res');
function calc(aviso){var v=i.value.trim();if(!/^\d{5}$/.test(v)||+v<1000){if(aviso){r.className='res err';r.textContent=T('Escribe los 5 números de tu código postal.','Enter the 5 digits of your Mexican postal code.');i.setAttribute('aria-invalid','true');i.focus()}return}
i.removeAttribute('aria-invalid');guarda('pt_cp',v);var h=new Date(),suma=function(n){var d=new Date(h);while(n){d.setDate(d.getDate()+1);if(d.getDay()%6&&!(d.getMonth()===11&&d.getDate()===25)&&!(d.getMonth()===0&&d.getDate()===1))n--}return d},a=suma(3),z=suma(5);var o={weekday:'long',day:'numeric',month:'long'},l=T('es-MX','en-US');
r.className='res';r.innerHTML=T('Fecha estimada para el '+v+': entre el <b>'+a.toLocaleDateString(l,o)+'</b> y el <b>'+z.toLocaleDateString(l,o)+'</b>. Es un promedio de 3 a 5 días, con preparación y envío.','Estimated date for '+v+': between <b>'+a.toLocaleDateString(l,o)+'</b> and <b>'+z.toLocaleDateString(l,o)+'</b>. This is a 3 to 5 day average, processing and transit included.')}
i.addEventListener('input',function(){i.value=i.value.replace(/\D/g,'').slice(0,5)});f.addEventListener('submit',function(e){e.preventDefault();calc(true)});if(cpg){i.value=cpg;calc(false)}});

/* filtros de la tienda */
var fi=$('.filtros');if(fi){var rej=$('.rejilla'),ts=$$('.tar',rej),act=$('.act'),nada=$('.nada');ts.forEach(function(t,i){t.dataset.o=i});
$('.abre',fi).addEventListener('click',function(){var v=fi.classList.toggle('ab');this.setAttribute('aria-expanded',v)});
var url=new URLSearchParams(location.search);['tipo','marca'].forEach(function(k){if(url.get(k))$$('input[name='+k+']',fi).forEach(function(x){if(x.value===url.get(k))x.checked=true})});
function ap(){var s={};$$('input[type=checkbox]:checked',fi).forEach(function(x){(s[x.name]=s[x.name]||[]).push(x)});var n=0;
ts.forEach(function(t){var ok=true;for(var k in s){ok=ok&&s[k].some(function(x){if(k==='precio'){var r=x.value.split('-');return +t.dataset.p>=+r[0]&&+t.dataset.p<+r[1]}return t.dataset[k]===x.value})}t.hidden=!ok;if(ok)n++});
var o=($('input[name=orden]:checked',fi)||{}).value||'o';ts.slice().sort(function(a,b){return o==='sube'?a.dataset.p-b.dataset.p:o==='baja'?b.dataset.p-a.dataset.p:o==='az'?a.dataset.n.localeCompare(b.dataset.n,'es'):a.dataset.o-b.dataset.o}).forEach(function(t){rej.appendChild(t)});
act.innerHTML='';for(var k in s)s[k].forEach(function(x){var b=D.createElement('button');b.type='button';b.textContent=x.parentNode.textContent.trim()+' ×';b.setAttribute('aria-label',T('Quitar filtro ','Remove filter ')+x.parentNode.textContent.trim());b.onclick=function(){x.checked=false;ap()};act.appendChild(b)});act.hidden=!act.children.length;nada.hidden=n>0;rej.hidden=!n}
fi.addEventListener('change',ap);$('.nada button').addEventListener('click',function(){$$('input:checked',fi).forEach(function(x){if(x.type==='checkbox')x.checked=false});ap()});
var ds=$$('details',fi);ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(x){if(x!==d)x.open=false})})});
D.addEventListener('click',function(e){if(!e.target.closest('.filtros details'))ds.forEach(function(x){x.open=false})});
D.addEventListener('keydown',function(e){if(e.key==='Escape')ds.forEach(function(x){if(x.open){x.open=false;$('summary',x).focus()}})});ap()}

/* busqueda */
var bu=$('#buscador');if(bu){var inp=$('input',bu),res=$('#resultados'),msj=$('#msj');
var bq=function(pon){var v=inp.value.trim(),w=plano(v).split(/\s+/).filter(function(x){return x.length>1&&['de','para','con','la','el','the','for','and'].indexOf(x)<0}).map(function(x){return x.length>4?x.replace(/(es|s)$/,''):x});
if(pon)history.replaceState(null,'','?q='+encodeURIComponent(v));
if(!w.length){res.innerHTML='';res.hidden=true;msj.textContent=v?T('Escribe al menos dos letras.','Type at least two letters.'):'';$('#sin').hidden=true;return}
var r=Object.keys(P).filter(function(i){return w.every(function(x){return P[i].b.indexOf(x)>-1})});res.innerHTML=r.map(tar).join('');res.hidden=!r.length;$('#sin').hidden=!!r.length;
msj.textContent=r.length?T('Esto encontramos para “'+v+'”.','Here is what we found for “'+v+'”.'):'';pf()};
bu.addEventListener('submit',function(e){e.preventDefault();bq(true)});inp.addEventListener('input',function(){bq(false)});
$$('.suge button').forEach(function(b){b.addEventListener('click',function(){inp.value=b.textContent;bq(true)})});
var u=new URLSearchParams(location.search).get('q');if(u)inp.value=u;bq(false);if(!u&&innerWidth>999)inp.focus();
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,vz=$('#voz');
if(!SR)vz.hidden=true;else{var esc2=false,rec=new SR();rec.lang=T('es-MX','en-US');rec.interimResults=false;
rec.onresult=function(e){inp.value=e.results[0][0].transcript.replace(/[.?!]$/,'');bq(true)};rec.onend=function(){esc2=false;vz.classList.remove('oye');vz.setAttribute('aria-pressed','false')};
rec.onerror=function(e){msj.textContent=e.error==='no-speech'?T('No alcanzamos a escucharte. Intenta otra vez.','We could not hear you. Please try again.'):T('No pudimos usar el micrófono. Revisa el permiso de tu navegador o escribe tu búsqueda.','We could not use the microphone. Check your browser permission or type your search.')};
vz.addEventListener('click',function(){if(esc2){rec.stop();return}try{rec.start();esc2=true;vz.classList.add('oye');vz.setAttribute('aria-pressed','true');msj.textContent=T('Te escuchamos. Di qué producto buscas.','Listening. Say the product you want.')}catch(x){}})}}
if($('#favoritos'))pinFav();

/* agenda del personal shopper: hora de Tijuana */
var ag=$('#agenda');if(ag){var dd=$('.dias',ag),hh=$('.horas',ag),loc=T('es-MX','en-US'),tz='America/Tijuana';
var hoy=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-'),base=new Date(Date.UTC(+hoy[0],hoy[1]-1,+hoy[2],12)),n=0,j=1;
var fd=function(d,o){return new Intl.DateTimeFormat(loc,Object.assign({timeZone:'UTC'},o)).format(d)};
while(n<5){var d=new Date(base);d.setUTCDate(base.getUTCDate()+j++);if(d.getUTCDay()===0||d.getUTCDay()===6||/^(12-25|01-01)$/.test(d.toISOString().slice(5,10)))continue;var bt=D.createElement('button');bt.type='button';bt.setAttribute('aria-pressed','false');bt.innerHTML=fd(d,{weekday:'short'}).replace('.','')+'<b>'+d.getUTCDate()+'</b>'+fd(d,{month:'short'}).replace('.','');bt.dataset.v=fd(d,{weekday:'long',day:'numeric',month:'long'});dd.appendChild(bt);n++}
['9:00','10:00','11:00','12:00','13:00','15:00','16:00','17:00'].forEach(function(h){var bt=D.createElement('button');bt.type='button';bt.setAttribute('aria-pressed','false');bt.textContent=h;bt.dataset.v=h;hh.appendChild(bt)});
[dd,hh].forEach(function(c){c.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;$$('button',c).forEach(function(y){y.setAttribute('aria-pressed',y===x)});$('input[name='+(c===dd?'dia':'hora')+']',ag).value=x.dataset.v;var er=c.parentNode.querySelector('.err');if(er)er.remove()})})}

/* formularios que abren WhatsApp */
function error(c,t){var o=c.querySelector('.err');if(o)o.remove();var i=$('input:not([type=hidden]),select,textarea',c);if(!t){if(i)i.removeAttribute('aria-invalid');return}
var p=D.createElement('p');p.className='err';p.id='e'+Math.random().toString(36).slice(2,8);p.setAttribute('role','alert');p.textContent=t;c.appendChild(p);if(i){i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',p.id)}}
function valida(c){var i=$('input,select,textarea',c),v=i.value.trim(),k=i.name,t='';
if(i.dataset.pide!==undefined&&!v)t=i.dataset.pide;else if(v&&i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))t=T('Revisa tu correo. Debe verse así: nombre@correo.com','Check your email. It should look like name@email.com');
else if(v&&i.type==='tel'&&v.replace(/\D/g,'').length<10)t=T('Escribe tu teléfono a 10 dígitos.','Enter a phone number with at least 10 digits.');else if(v&&k==='cp'&&!/^\d{5}$/.test(v))t=T('El código postal lleva 5 números.','The postal code has 5 digits.');error(c,t);return !t}
$$('form[data-wa]').forEach(function(f){var cs=$$('.c',f);cs.forEach(function(c){var i=$('input:not([type=hidden]),select,textarea',c);if(i)i.addEventListener('blur',function(){if(i.value.trim())valida(c)})});
f.addEventListener('submit',function(e){e.preventDefault();var mal=cs.filter(function(c){return !valida(c)});if(mal.length){var z=$('input:not([type=hidden]),select,textarea,button',mal[0]);z.focus();return}
if(f.id==='pedido'&&!carro.length)return;
var t=f.dataset.wa+'\n';if(f.id==='pedido'){carro.forEach(function(l){t+='\n'+l.n+' × '+P[l.id].t+' ('+P[l.id].d+') '+pesos(P[l.id].p*l.n)});t+='\n'+T('Total con envío incluido: ','Total with shipping included: ')+pesos(total())+' MXN\n'}
cs.forEach(function(c){var i=$('input,select,textarea',c);if(i.value.trim())t+='\n'+(i.dataset.n||$('label,.lab',c).textContent.replace('*','').trim())+': '+i.value.trim()});
wa(t);if(f.id==='pedido'){try{sessionStorage.setItem('pt_gracias',$('[name=nombre]',f).value.trim().split(' ')[0])}catch(x){}carro=[];guarda('pt_carro',carro);location.href='gracias.html';return}
var ok=$('.ok',f)||f.appendChild(Object.assign(D.createElement('p'),{className:'ok'}));ok.setAttribute('role','status');ok.textContent=T('Abrimos WhatsApp con tu mensaje listo. Solo falta que lo envíes.','We opened WhatsApp with your message ready. You just need to send it.')})});
$$('form[data-correo]').forEach(function(f){var i=$('input',f);f.addEventListener('submit',function(e){e.preventDefault();var o=f.parentNode.querySelector('.res2');o.className='res2 err';if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())){o.textContent=T('Escribe un correo válido.','Enter a valid email.');i.setAttribute('aria-invalid','true');i.focus();return}i.removeAttribute('aria-invalid');o.className='res2';wa(T('Hola, quiero recibir novedades de Prontoo. Mi correo: ','Hi, I would like Prontoo news. My email: ')+i.value.trim());o.textContent=T('Abrimos WhatsApp para confirmar tu correo.','We opened WhatsApp to confirm your email.')})});

/* gracias: solo despues de un pedido */
if(D.body.dataset.gracias!==undefined){var no=null;try{no=sessionStorage.getItem('pt_gracias')}catch(e){}if(!no)location.replace('tienda.html');else{$('#quien').textContent=no;D.body.style.visibility=''}}
pinta();pf();addEventListener('storage',function(e){if(e.key==='pt_carro'){carro=leeCarro();pinta()}if(e.key==='pt_fav'){fav=leeFav();if($('#favoritos'))pinFav();else pf()}});
})();
