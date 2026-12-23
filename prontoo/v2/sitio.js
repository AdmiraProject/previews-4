(function(){'use strict';
var D=window.PT,E=D.l==='en',B=document.body.dataset.base,R=B+D.r,$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(a,b){return E?b:a},poco=matchMedia('(prefers-reduced-motion:reduce)').matches;
var pg=function(k){return R+D.pags[k]+'/'},pr=function(x){return '$'+x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var lee=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(x){return d}},pon=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
var lista=function(k){var v=lee(k,[]);return Array.isArray(v)?v:[]},vis={},car=lista('pt2-car').map(function(l){return {i:l&&+l.i,q:l?Math.min(20,Math.floor(+l.q)||0):0}}).filter(function(l){var k=D.p[l.i]&&l.q>0&&!vis[l.i];vis[l.i]=1;return k}),fav=lista('pt2-fav').map(Number).filter(function(i,n,a){return D.p[i]&&a.indexOf(i)===n});
var svg=function(p){return '<svg class="i" viewBox="0 0 20 20" aria-hidden="true">'+p+'</svg>'},COR='<path d="M10 16.5S3 12.6 3 7.8A3.8 3.8 0 0 1 10 5.9a3.8 3.8 0 0 1 7 1.9c0 4.8-7 8.7-7 8.7Z"/>',MAS='<path d="M10 4v12M4 10h12"/>';
var WA='https://wa.me/526647583993?text=';
/* avisos */
(function(){var c=$('.aviso'),u=$('ul',c),l=$$('li',u),n=1,q=false,z,k=[l[l.length-1],l[0]].map(function(x){x=x.cloneNode(true);x.setAttribute('aria-hidden','true');return x});u.insertBefore(k[0],l[0]);u.appendChild(k[1]);
function fija(){u.scrollTo({left:n*u.clientWidth,behavior:'instant'})}fija();addEventListener('resize',fija);
function ve(d){n+=d;if(n<0||n>l.length+1){n=n<0?l.length:1;fija();n+=d}u.scrollTo({left:n*u.clientWidth,behavior:poco?'instant':'smooth'})}
u.addEventListener('scroll',function(){clearTimeout(z);z=setTimeout(function(){n=Math.round(u.scrollLeft/u.clientWidth);if(n<1||n>l.length){n=n<1?l.length:1;fija()}},120)},{passive:true});
$('.a',c).onclick=function(){q=true;ve(-1)};$('.d',c).onclick=function(){q=true;ve(1)};
c.onmouseenter=c.onfocusin=function(){c.p=1};c.onmouseleave=c.onfocusout=function(){c.p=0};
if(!poco)setInterval(function(){if(!q&&!c.p&&!document.hidden)ve(1)},3000)})();
/* cabecera: se esconde al bajar y vuelve al subir */
(function(){var h=$('.tapa'),y0=scrollY;if(poco)return;h.addEventListener('focusin',function(){h.classList.remove('fuera')});addEventListener('scroll',function(){var y=Math.max(0,scrollY),d=y-y0;if(!d)return;y0=y;h.classList.toggle('fuera',d>0&&y>80&&!$('.mega.on')&&!h.querySelector(':focus-visible'))},{passive:true})})();
/* carruseles */
$$('[data-carr]').forEach(function(s){var p=$('.pista',s),it=[].slice.call(p.children),fl=$$('[data-ir]',s),pts=$$('.puntos',s);if(!it.length)return;
function paso(){return it.length>1?it[1].offsetLeft-it[0].offsetLeft:p.clientWidth}
function max(){return Math.max(0,Math.round((p.scrollWidth-p.clientWidth)/paso()))}
function pinta(){var m=max(),n=Math.min(m,Math.round(p.scrollLeft/paso()));if(p.scrollLeft>=p.scrollWidth-p.clientWidth-2)n=m;
pts.forEach(function(c){var b=[].slice.call(c.children);while(b.length<m+1){var x=b[0].cloneNode();x.setAttribute('aria-label',T('Ir a ','Go to ')+(b.length+1));c.appendChild(x);b.push(x)}b.forEach(function(x,i){x.hidden=i>m||m===0;x.classList.toggle('on',i===n);if(i===n)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})});
fl.forEach(function(f){f.disabled=f.dataset.ir<0?n===0:n===m;f.style.visibility=m?'':'hidden'})}
function ir(n){var f=Math.min(n*paso(),p.scrollWidth-p.clientWidth);if(poco||!s.classList.contains('res5')){p.scrollTo({left:f,behavior:poco?'auto':'smooth'});return}
var z=p.scrollLeft,t0=0,v=ir.v=(ir.v||0)+1;p.style.scrollSnapType='none';requestAnimationFrame(function k(t){if(v!=ir.v)return;t0=t0||t;var q=Math.min((t-t0)/200,1),lo=0,hi=1,m=q,i;for(i=0;i<18;i++){m=(lo+hi)/2;if(3*(1-m)*(1-m)*m*.165+3*(1-m)*m*m*.44+m*m*m<q)lo=m;else hi=m}p.scrollLeft=z+(f-z)*(q<1?3*(1-m)*(1-m)*m*.84+3*(1-m)*m*m+m*m*m:1);if(q<1)requestAnimationFrame(k);else p.style.scrollSnapType=''})}
s.addEventListener('click',function(e){var f=e.target.closest('[data-ir]'),d=e.target.closest('.puntos button');if(f)ir(Math.round(p.scrollLeft/paso())+ +f.dataset.ir);if(d)ir([].indexOf.call(d.parentNode.children,d))});
p.addEventListener('keydown',function(e){if(e.target!==p)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(Math.round(p.scrollLeft/paso())+(e.key==='ArrowRight'?1:-1))}});
var r;p.addEventListener('scroll',function(){cancelAnimationFrame(r);r=requestAnimationFrame(pinta)},{passive:true});addEventListener('resize',pinta);pinta()});
/* cajones */
var abierto=null,vuelve=null,velo=$('.velo');
function abre(id,de){cierra(true);var c=$('#'+id);if(!c)return;abierto=c;vuelve=de||document.activeElement;c.inert=false;c.classList.add('on');velo.classList.add('on');document.body.classList.add('fijo');
if(id==='carro')pintaCar();if(id==='busca'){sug('');var ta=$('.tapa'),al=ta.classList.contains('fuera')?0:Math.max(0,ta.getBoundingClientRect().top+$('.aviso').offsetHeight);c.style.top=al+'px';c.style.maxHeight='calc(100% - '+al+'px)'}var f=id==='busca'?$('input',c):$('[data-cierra]',c);setTimeout(function(){f&&f.focus({preventScroll:true})},60)}
function cierra(q){if(!abierto)return;abierto.classList.remove('on');abierto.inert=true;velo.classList.remove('on');document.body.classList.remove('fijo');var v=vuelve;abierto=null;if(!q&&v&&v.isConnected&&v.focus)v.focus({preventScroll:true})}
document.addEventListener('click',function(e){var a=e.target.closest('[data-abre]');if(a){if(e.ctrlKey||e.metaKey)return;e.preventDefault();abre(a.dataset.abre,a);return}if(e.target.closest('[data-cierra]'))cierra()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(abierto)cierra();var on=$('.mega.on');if(on){var de=mbs.filter(function(x){return pan(x)===on})[0];if(on.contains(document.activeElement))de.focus();mega(null)}}
if(e.key==='Tab'&&abierto){var f=$$('a[href],button:not([disabled]),input,select,textarea',abierto).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$$('.hambre [aria-expanded]').forEach(function(b){b.onclick=function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.nextElementSibling.hidden=!o}});
/* mega menu */
var mbs=$$('[data-mega]'),mt,pan=function(b){return $('#'+b.getAttribute('aria-controls'))};
function mega(b){clearTimeout(mt);mbs.forEach(function(x){var o=x===b;x.setAttribute('aria-expanded',o);pan(x).classList.toggle('on',o)})}
function carga(){$$('.mega').forEach(function(m){m.classList.add('vista')})}
var hov=matchMedia('(hover:hover)').matches;
mbs.forEach(function(b){var m=pan(b);b.addEventListener('focus',carga);
if(hov){$('.cab').addEventListener('mouseenter',carga,{once:true});b.onmouseenter=m.onmouseenter=function(){mega(b)};b.onmouseleave=m.onmouseleave=function(){clearTimeout(mt);mt=setTimeout(function(){mega(null)},300)}}
b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key===' '){e.preventDefault();carga();mega(b);setTimeout(function(){$('a',m).focus()},60)}});
m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget)&&e.relatedTarget!==b)mega(null)})});
/* aviso corto */
var at=$('.aviso-t'),att;function di(x){at.textContent=x;at.classList.add('on');clearTimeout(att);att=setTimeout(function(){at.classList.remove('on')},2600)}
/* carrito y favoritos */
function foto(p,z){return '<img src="'+B+'img/p/'+p.i+'-m.webp" srcset="'+B+'img/p/'+p.i+'-m.webp '+p.w[0]+'w, '+B+'img/p/'+p.i+'-c.webp 1000w" sizes="'+(z||'80px')+'" width="'+p.w[0]+'" height="'+p.w[1]+'" alt="" loading="lazy">'}
function total(){return car.reduce(function(a,l){return a+Math.round(D.p[l.i].p*100)*l.q},0)/100}
function cuenta(){var n=car.reduce(function(a,l){return a+l.q},0);$$('[data-ncar]').forEach(function(b){b.textContent=n||''});$$('[data-nfav]').forEach(function(b){b.textContent=fav.length||''});
$$('[data-fav]').forEach(function(b){b.setAttribute('aria-pressed',fav.indexOf(+b.dataset.fav)>-1)});$$('[data-total]').forEach(function(x){x.textContent=pr(total())+' MXN'})}
function linea(l,fijo){var p=D.p[l.i];return '<div class="lin" data-l="'+l.i+'"><div class="caja prod">'+foto(p)+'</div><a href="'+R+p.u+'/">'+esc(p.n)+'</a><span>'+pr(Math.round(p.p*100)*l.q/100)+'</span><span class="q">'+esc(p.m)+' · '+esc(p.z)+(fijo?' · '+l.q+(l.q>1?T(' piezas',' units'):T(' pieza',' unit')):'')+'</span>'+(fijo?'':'<div class="cant"><button type="button" data-cq="-1" aria-label="'+T('Quitar uno','Remove one')+'">−</button><input value="'+l.q+'" readonly tabindex="-1" aria-label="'+T('Cantidad','Quantity')+'"><button type="button" data-cq="1" aria-label="'+T('Agregar uno','Add one')+'">+</button></div><button class="qui" type="button" data-qui>'+T('Quitar','Remove')+'</button>')+'</div>'}
function tarjeta(p,marca){return '<article class="prd" data-i="'+p.i+'"><div class="caja prod">'+foto(p,'(max-width:767px) 50vw, 25vw')+'</div>'+(marca?'<span class="mar">'+esc(p.m)+'</span>':'')+'<a class="nom" href="'+R+p.u+'/">'+esc(p.n)+'</a><span class="pre">'+pr(p.p)+'</span><button class="fav" type="button" data-fav="'+p.i+'" aria-pressed="false" aria-label="'+T('Guardar en favoritos','Save to favorites')+': '+esc(p.n)+'">'+svg(COR)+'</button><button class="mas" type="button" data-add="'+p.i+'" aria-label="'+T('Agregar al carrito','Add to cart')+': '+esc(p.n)+'">'+svg(MAS)+'</button></article>'}
function pintaCar(){var c=$('#carro'),b=$('.cuerpo',c);if(car.length)b.innerHTML=car.map(function(l){return linea(l)}).join('');
else b.innerHTML='<div class="nada"><p>'+T('Tu carrito está vacío. Empieza por un departamento.','Your cart is empty. Start with a department.')+'</p>'+['belleza','alimentos','hogar','mascotas'].map(function(k){return '<a class="btn" style="margin-top:12px" href="'+pg(k)+'">'+T({belleza:'Belleza',alimentos:'Alimentos',hogar:'Hogar',mascotas:'Mascotas'}[k],{belleza:'Beauty',alimentos:'Food',hogar:'Home',mascotas:'Pets'}[k])+'</a>'}).join('')+'</div>';
$('footer',c).hidden=!car.length;cuenta();caja()}
function guarda(){pon('pt2-car',car);cuenta();if(abierto&&abierto.id==='carro')pintaCar();else caja()}
document.addEventListener('click',function(e){var a=e.target.closest('[data-add]'),f=e.target.closest('[data-fav]'),q=e.target.closest('[data-cq]'),x=e.target.closest('[data-qui]'),n=e.target.closest('[data-q]');
if(a){var i=+a.dataset.add,c=a.hasAttribute('data-con')&&$('#cantidad')?Math.min(20,Math.max(1,parseInt($('#cantidad').value,10)||1)):1,l=car.filter(function(z){return z.i===i})[0];if(l)l.q=Math.min(20,l.q+c);else car.push({i:i,q:c});guarda();abre('carro',a)}
if(f){var j=+f.dataset.fav,k=fav.indexOf(j);if(k>-1)fav.splice(k,1);else fav.push(j);pon('pt2-fav',fav);cuenta();di(k>-1?T('Quitado de favoritos','Removed from favorites'):T('Guardado en favoritos','Saved to favorites'));if($('[data-favoritos]'))pintaFav()}
if(q||x){var id=+(q||x).closest('[data-l]').dataset.l,m=car.filter(function(z){return z.i===id})[0];if(!m)return;if(x)m.q=0;else m.q=Math.min(20,m.q+ +q.dataset.cq);car=car.filter(function(z){return z.q>0});var d=q&&q.dataset.cq;guarda();
var fo=abierto&&($('[data-l="'+id+'"] [data-cq="'+d+'"]',abierto)||$('[data-cierra]',abierto));if(fo)fo.focus()}
if(n){var u=$('#cantidad');u.value=Math.min(20,Math.max(1,(parseInt(u.value,10)||1)+ +n.dataset.q))}});
var ct=$('#cantidad');if(ct)ct.onchange=function(){ct.value=Math.min(20,Math.max(1,parseInt(ct.value,10)||1))};
/* entrega estimada */
$$('[data-cp]').forEach(function(f){f.onsubmit=function(e){e.preventDefault();var v=f.cp.value.trim(),r=f.parentNode.querySelector('.res');if(!/^\d{5}$/.test(v)||+v<1000){r.textContent=T('Escribe un código postal de 5 dígitos.','Enter a 5-digit postal code.');r.style.color='#b3261e';f.cp.setAttribute('aria-invalid','true');f.cp.focus();return}
f.cp.removeAttribute('aria-invalid');r.style.color='';r.textContent=T('A '+v+' llega en 3 a 5 días en promedio: 1 a 2 para prepararlo y 1 a 3 en camino.','It reaches '+v+' in 3 to 5 days on average: 1 to 2 to prepare it and 1 to 3 on the way.')}});
/* galería */
$$('.minis button').forEach(function(b){b.onclick=function(){var g=$('.g1 img');g.removeAttribute('srcset');g.src=b.dataset.img;$$('.minis .on').forEach(function(x){x.classList.remove('on')});b.classList.add('on')}});
var bm=$('.barra-m');if(bm&&'IntersectionObserver' in window){new IntersectionObserver(function(x){bm.classList.toggle('on',!x[0].isIntersecting)}).observe($('.accion'))}
var bf=$('.fondo-m'),bs=function(){bf.classList.toggle('on',scrollY>160||document.documentElement.scrollHeight<innerHeight+400)};addEventListener('scroll',bs,{passive:true});bs();
/* filtros */
var rej=$('.lista .rej'),ff=$('#filtros form');
if(ff){var tar=$$('.prd',rej),pro=$$('.prom',rej),todo=[].slice.call(rej.children),vm=$('[data-vermas]'),mas=!vm,cu=$('[data-cuenta]');
var filtra=function(){var v=function(n){return $$('[name="'+n+'"]:checked',ff).map(function(x){return x.value})},s=v('s'),d=v('d'),m=v('m'),p=v('p'),o=ff.orden.value,hay=s.length||d.length||m.length||p.length||o,n=0;
if(!hay)todo.forEach(function(x){rej.appendChild(x)});
var ls=tar.filter(function(x){var ds=x.dataset,ok=(!s.length||s.indexOf(ds.s)>-1)&&(!d.length||d.indexOf(ds.d)>-1)&&(!m.length||m.indexOf(ds.m)>-1)&&(!p.length||p.some(function(r){r=r.split('-');return +ds.p>=+r[0]&&+ds.p<+r[1]+(r[0]==='0'?.01:0)}));x.hidden=!ok||(!hay&&!mas&&x.hasAttribute('data-tarde'));if(ok)n++;return ok});
if(o)ls.sort(function(a,b){return o==='az'?a.dataset.m.localeCompare(b.dataset.m):(a.dataset.p-b.dataset.p)*(o==='asc'?1:-1)}).forEach(function(x){rej.appendChild(x)});
pro.forEach(function(x){x.hidden=!!hay});$('.vacio',rej).hidden=n>0;if(vm)vm.parentNode.hidden=!!hay||mas;cu.textContent=n+' '+(n===1?T('producto','product'):T('productos','products'))};
ff.onchange=filtra;ff.onsubmit=function(e){e.preventDefault();cierra()};$$('[data-limpia]').forEach(function(z){z.onclick=function(){ff.reset();filtra()}});if(vm)vm.onclick=function(){mas=true;filtra();var x=$('[data-tarde] .nom',rej);x&&x.focus({preventScroll:true})};$('[data-aplica]').addEventListener('click',function(){$('#productos').scrollIntoView({behavior:poco?'auto':'smooth'})});filtra()}
/* búsqueda */
var lim=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function busca(q){var w=lim(q).split(/[^a-z0-9]+/).filter(function(x){return x.length>1&&!/^(de|para|la|el|los|las|con|the|for|and|un|una)$/.test(x)}).map(function(x){return x.length>4?x.replace(/(es|s)$/,''):x});if(!w.length)return [];
return D.p.map(function(p){var a=lim(p.n+' '+p.m),b=lim(p.t+' '+p.z),s=0;for(var i=0;i<w.length;i++){if(a.indexOf(w[i])>-1)s+=3;else if(b.indexOf(w[i])>-1)s+=1;else return null}return [s,p]}).filter(Boolean).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]})}
function sug(q){var r=busca(q),s=$('.sug');if(!q)r=[66,51,28,1].map(function(i){return D.p[i]});s.innerHTML=r.length?r.slice(0,4).map(function(p){return tarjeta(p,true)}).join(''):'<p style="grid-column:1/-1">'+T('No encontramos eso. ','We could not find that. ')+'<a class="txt-lnk" href="'+R+'personal-shopper/">'+T('Pídenoslo y lo buscamos por ti.','Ask us and we will look for it.')+'</a></p>';cuenta()}
var q0=$('#q0'),st;q0.oninput=function(){clearTimeout(st);st=setTimeout(function(){sug(q0.value.trim())},120)};
$('#busca form').onsubmit=function(e){if(!q0.value.trim()){e.preventDefault();q0.focus()}};
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,vz=$('[data-voz]');if(SR){vz.hidden=false;vz.onclick=function(){var r;try{r=new SR;r.lang=E?'en-US':'es-MX';r.onresult=function(e){q0.value=e.results[0][0].transcript;sug(q0.value)};r.onend=function(){vz.classList.remove('escucha')};r.onerror=function(){vz.classList.remove('escucha');di(T('No pudimos escucharte. Escribe tu búsqueda.','We could not hear you. Type your search.'))};vz.classList.add('escucha');r.start()}catch(x){vz.classList.remove('escucha')}}}
var res=$('[data-resultados]');if(res){var fq=$('[data-busca]'),pb=function(q){fq.q.value=q;var r=busca(q),h=$('[data-titulo]'),c=$('[data-cuenta]');h.textContent=q?T('Resultados para “','Results for “')+q+'”':T('Buscar','Search');
if(!q){c.textContent=T('Algunas ideas para empezar','A few ideas to start');r=[66,51,28,1,60,15,74,16].map(function(i){return D.p[i]})}else c.textContent=r.length+' '+(r.length===1?T('producto','product'):T('productos','products'));
res.innerHTML=r.map(function(p){return tarjeta(p,true)}).join('')||'<div class="vacio"><p>'+T('No lo tenemos en la tienda. Lo buscamos y lo compramos por ti.','It is not in the store. We look for it and buy it for you.')+'</p><a class="btn n" href="'+R+'personal-shopper/">'+T('Pídenos un producto','Request a product')+'</a></div>';cuenta()};
pb((new URLSearchParams(location.search).get('q')||'').trim());fq.onsubmit=function(e){e.preventDefault();var q=fq.q.value.trim();history.replaceState(null,'','?q='+encodeURIComponent(q));pb(q)}}
function pintaFav(){var c=$('[data-favoritos]');c.innerHTML=fav.map(function(i){return tarjeta(D.p[i],true)}).join('')||'<div class="vacio"><p>'+T('Aún no guardas nada. Toca el corazón de un producto para verlo aquí.','Nothing saved yet. Tap the heart on a product to see it here.')+'</p><a class="btn n" href="'+pg('tienda')+'">'+T('Ver la tienda','Go to the store')+'</a></div>';cuenta()}
if($('[data-favoritos]'))pintaFav();
/* formularios */
function vale(i){var v=i.value.trim(),ok=!i.required||!!v;if(ok&&v&&i.type==='email')ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);if(ok&&v&&i.hasAttribute('data-tel'))ok=v.replace(/\D/g,'').length>=10;if(ok&&v&&i.hasAttribute('data-cinco'))ok=/^\d{5}$/.test(v);
var c=i.closest('.campo')||i.closest('form');c.classList.toggle('mal',!ok);i.setAttribute('aria-invalid',!ok);return ok}
function revisa(f){var m=$$('input:not([type=radio]),textarea,select',f).filter(function(i){return !vale(i)});if(m[0])m[0].focus();return !m.length}
document.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true'&&e.target.form&&!e.target.form.hasAttribute('data-cp'))vale(e.target)});
var dd=$('[data-dias]');if(dd){var h='',d0=new Date,n0=0;while(n0<5){d0.setDate(d0.getDate()+1);if(d0.getDay()%6===0||/^(12-25|1-1)$/.test(d0.getMonth()+1+'-'+d0.getDate()))continue;var tx=d0.toLocaleDateString(E?'en-US':'es-MX',{weekday:'short',day:'numeric',month:'short'});h+='<label><input type="radio" name="dia" value="'+tx+'"'+(n0?'':' checked')+'><span>'+tx+'</span></label>';n0++}dd.innerHTML=h}
$$('form[data-wa]').forEach(function(f){f.onsubmit=function(e){e.preventDefault();if(!revisa(f))return;var m=f.dataset.wa+'\n';$$('.campo',f).forEach(function(c){var i=$('input,select,textarea',c);if(i.value.trim())m+='\n'+$('span',c).textContent.replace(/ \((opcional|optional)\)/,'')+': '+i.value.trim()});$$('input[type=radio]:checked',f).forEach(function(i){m+='\n'+(i.name==='dia'?T('Día','Day'):T('Horario (Tijuana)','Time (Tijuana)'))+': '+i.value});
window.open(WA+encodeURIComponent(m),'_blank','noopener');$('.ok',f).textContent=T('Abrimos WhatsApp con tu mensaje. Envíalo desde ahí.','We opened WhatsApp with your message. Send it from there.')}});
var nl=$('[data-news]');nl.onsubmit=function(e){e.preventDefault();var i=nl.correo;if(!vale(i)){i.focus();return}$('.ok',nl).textContent=T('Listo. La suscripción se activa cuando la tienda esté en línea.','Done. Subscriptions start when the store goes live.');nl.reset()};
/* finalizar */
function caja(){var c=$('[data-caja]');if(!c)return;c.hidden=!car.length;$('[data-vacio]').hidden=!!car.length;$('[data-lineas]',c).innerHTML=car.map(function(l){return linea(l,true)+'<p style="margin:-10px 0 20px;font-size:12px"><a class="txt-lnk" style="display:inline-block;padding:10px 0" target="_blank" rel="noopener" href="'+D.p[l.i].v+'">'+T('Comprar este producto en prontoo.com.mx','Buy this product on prontoo.com.mx')+'</a></p>'}).join('');cuenta()}
var pe=$('[data-pedido]');if(pe){caja();pe.onsubmit=function(e){e.preventDefault();if(!car.length||!revisa(pe))return;var m=T('Hola, quiero hacer este pedido:','Hi, I want to place this order:')+'\n';car.forEach(function(l){var p=D.p[l.i];m+='\n'+l.q+' × '+p.m+', '+p.n+' ('+p.z+'): '+pr(Math.round(p.p*100)*l.q/100)});m+='\n\nTotal: '+pr(total())+' MXN, '+T('envío incluido','shipping included')+'\n\n'+T('Nombre','Name')+': '+pe.nombre.value.trim()+'\n'+T('Teléfono','Phone')+': '+pe.telefono.value.trim()+'\n'+T('Correo','Email')+': '+pe.correo.value.trim()+'\n'+T('Código postal','Postal code')+': '+pe.cp.value.trim();
sessionStorage.setItem('pt2-pedido',JSON.stringify({l:car,m:m}));window.open(WA+encodeURIComponent(m),'_blank','noopener');car=[];pon('pt2-car',car);location.href=pg('gracias')}}
var gr=$('[data-gracias]');if(gr){var o=null;try{o=JSON.parse(sessionStorage.getItem('pt2-pedido'))}catch(x){}if(o&&Array.isArray(o.l)&&o.l.length&&o.l.every(function(l){return l&&D.p[l.i]&&l.q>0})){gr.hidden=false;$('[data-singracias]').hidden=true;$('[data-lineas]',gr).innerHTML=o.l.map(function(l){return linea(l,true)}).join('');$('[data-reabrir]').href=WA+encodeURIComponent(o.m)}else location.replace(pg('finalizar'))}
/* idioma y ancla */
var idi=$('[data-idioma]');idi.onchange=function(){if(idi.value)location.href=idi.value};
$$('a[href="#contenido"]').forEach(function(a){a.onclick=function(e){e.preventDefault();var c=$('#contenido');c.tabIndex=-1;c.focus()}});
cuenta();
})();
