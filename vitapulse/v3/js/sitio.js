(function(){
'use strict';
var D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,VP=window.VP||{},WA='https://wa.me/5216631038663';
var pesos=function(n){return'$'+n.toLocaleString('en-US')};
var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';
/* carrito, guardado en este navegador */
var C=[];try{C=JSON.parse(localStorage.getItem('vp3')||'[]').filter(function(x){return VP[x.id]&&x.q>0})}catch(_){}
function guarda(){try{localStorage.setItem('vp3',JSON.stringify(C))}catch(_){}pinta()}
function mete(id,v,q){v=v||(VP[id].v[0]||'');var l=C.filter(function(x){return x.id===id&&x.v===v})[0];if(l)l.q=Math.min(20,l.q+q);else C.push({id:id,v:v,q:q})}
function total(){return C.reduce(function(s,x){return s+VP[x.id].p*x.q},0)}
function cuantos(){return C.reduce(function(s,x){return s+x.q},0)}
function mensaje(){return WA+'?text='+encodeURIComponent('Hola, VitaPulse. Esta es mi lista:\n'+C.map(function(x){return'- '+x.q+' × '+VP[x.id].n+(x.v?' ('+x.v+')':'')+', '+pesos(VP[x.id].p*x.q)}).join('\n')+'\nTotal: '+pesos(total()))}
function foto(x){return x.v?'ficha-'+x.id+'-'+x.v.toLowerCase():VP[x.id].i}
function linea(x,k){var p=VP[x.id];return'<div class="lin"><img src="img/'+foto(x)+'.webp" alt="" width="56" height="56"><div class="nom"><b><a href="'+p.h+'">'+p.n+'</a></b><small>'+(x.v?x.v+' · ':'')+p.c+' · '+pesos(p.p)+'</small></div><div class="cant"><button type="button" data-l="'+k+'" data-q="-1" aria-label="Quitar uno de '+p.n+'">−</button><output>'+x.q+'</output><button type="button" data-l="'+k+'" data-q="1" aria-label="Agregar uno de '+p.n+'">+</button></div></div>'}
function sumas(){var t=total(),f=1000-t;return'<div class="fila"><span>Total de tu lista</span><span>'+pesos(t)+'</span></div><div class="fila"><span>Envío</span><span>'+(f<=0?'Gratis':'Te faltan '+pesos(f)+' para el envío gratis')+'</span></div>'}
function pinta(){
 var n=cuantos();$$('[data-n]').forEach(function(e){e.textContent=n;e.hidden=!n});
 var L=C.map(linea).join(''),l=$('[data-lineas]'),s=$('[data-suma]');
 if(l){l.innerHTML=L||'<p class="vac" style="font:600 28px/34px Caveat,cursive;color:var(--tit);padding:30px 0 16px">Tu lista está vacía. Empieza por&nbsp;ti.</p><a class="b" href="por-donde-empiezo.html">¿Por dónde empiezo?'+X+'</a>';
  s.hidden=!n;s.innerHTML=sumas()+'<a class="b lleno" href="finalizar.html">Continuar mi compra'+X+'</a><a class="b o lleno" target="_blank" rel="noopener" href="'+mensaje()+'">Enviar mi lista por WhatsApp</a><p>El pago se hace en vitapulse.mx con tarjeta, PayPal o transferencia.</p>'}
 var m=$('[data-lista]');if(m){var t=total();m.innerHTML='<div class="to"><b>'+(n?(n===1?'Llevas 1 producto':'Llevas '+n+' productos'):'Tu lista')+'</b><div class="env"><i></i></div><small>'+(t>=1000?'Tu envío es gratis':'Te faltan '+pesos(1000-t)+' para el envío gratis')+'</small></div><div class="hoja">'+(L||'<p class="vac">Tu lista está vacía. Empieza por&nbsp;ti.</p>')+'</div><div class="su">'+(n?'<div class="fila"><span>Total</span><span>'+pesos(t)+'</span></div><a class="b lleno" target="_blank" rel="noopener" href="'+mensaje()+'">Enviar mi lista'+X+'</a><a class="b o lleno" href="finalizar.html">Comprar en línea</a>':'<a class="b lleno" href="por-donde-empiezo.html">¿Por dónde empiezo?'+X+'</a>')+'<p>Se guarda en este navegador.</p></div>';var ba=$('.env i',m);if(quieto)ba.style.width=Math.min(100,t/10)+'%';else{ba.style.width=(pinta.w||0)+'%';ba.offsetWidth;ba.style.width=Math.min(100,t/10)+'%'}pinta.w=Math.min(100,t/10)}
 var z=$('[data-final]');if(z)z.innerHTML=n?'<div class="to"><b>Tu carrito</b></div><div class="hoja">'+C.map(function(x){var p=VP[x.id];return'<div class="lin"><img src="img/'+foto(x)+'.webp" alt="" width="56" height="56"><div class="nom"><b>'+x.q+' × '+p.n+'</b><small>'+(x.v?x.v+' · ':'')+pesos(p.p*x.q)+'</small></div><a class="b" style="height:44px" target="_blank" rel="noopener" href="'+p.u+'" aria-label="Abrir '+p.n+' en vitapulse.mx">Abrir'+X+'</a></div>'}).join('')+'</div><div class="su">'+sumas()+'<a class="b o lleno" target="_blank" rel="noopener" href="'+mensaje()+'">Mejor por WhatsApp</a></div>':'<div class="hoja"><p class="vac">Tu lista está vacía. Empieza por&nbsp;ti.</p></div><div class="su"><a class="b lleno" href="tienda.html">Ver tienda'+X+'</a></div>';
}
var tt;function aviso(t){var e=$('.tost');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},2200)}
/* cajones */
var abierto=null,previo=null,velo=$('.velo');
function abre(id){cierra(true);var c=D.getElementById(id);if(!c)return;previo=previo||D.activeElement;abierto=c;c.hidden=false;velo.hidden=false;D.body.classList.add('fijo');var x=$('.x',c);x&&x.focus({preventScroll:true})}
function cierra(m){if(!abierto)return;abierto.hidden=true;velo.hidden=true;abierto=null;D.body.classList.remove('fijo');if(m!==true&&previo){previo.focus({preventScroll:true});previo=null}}
velo.addEventListener('click',cierra);
D.addEventListener('keydown',function(ev){if(!abierto){if(ev.key==='Escape')cierraGlo();return}if(ev.key==='Escape')return cierra();if(ev.key!=='Tab')return;var f=$$('a[href],button:not([disabled]),input',abierto).filter(function(e){return e.offsetParent}),a=f[0],z=f[f.length-1];if(ev.shiftKey&&D.activeElement===a){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&D.activeElement===z){ev.preventDefault();a.focus()}});
D.addEventListener('click',function(ev){var t=ev.target.closest('button,a');if(!t)return;
 if(t.dataset.abre)return abre(t.dataset.abre);if('cierra'in t.dataset)return cierra();
 if(t.dataset.agrega){var ids=t.dataset.agrega.split(','),v='',q=1;if('pdp'in t.dataset){var r=$('input[name=sabor]:checked');v=r?r.value:'';var o=$('[data-cant] output');q=o?+o.textContent:1}
  ids.forEach(function(i){mete(i,v,q)});guarda();if('callado'in t.dataset){aviso(VP[ids[0]].n+' va en tu lista')}else{previo=t;abre('carro')}return}
 if(t.dataset.l){var k=+t.dataset.l,caja=t.closest('[data-lineas],[data-lista]'),dq=t.dataset.q;C[k].q=Math.min(20,C[k].q+ +dq);if(C[k].q<1)C.splice(k,1);guarda();var nb=$('[data-l="'+k+'"][data-q="'+dq+'"]',caja)||$('.x',caja.closest('.cajon')||D)||$('a',caja);nb&&nb.focus({preventScroll:true});return}
 if(t.dataset.q&&t.closest('[data-cant]')){var u=$('output',t.parentNode);u.textContent=Math.max(1,Math.min(20,+u.textContent+ +t.dataset.q));return}
 if('acc'in t.dataset){var ab=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',ab);D.getElementById(t.getAttribute('aria-controls')).classList.toggle('ce',!ab);var pg=t.closest('.pg');if(pg&&ab)$$('.pg [data-acc][aria-expanded=true]',pg.parentNode).forEach(function(o){if(o!==t){o.setAttribute('aria-expanded','false');D.getElementById(o.getAttribute('aria-controls')).classList.add('ce')}});return}
 if(t.classList.contains('pausa')){var p=t.closest('.mq').classList.toggle('quieta');t.setAttribute('aria-pressed',p);t.setAttribute('aria-label',p?'Reanudar movimiento':'Pausar movimiento')}
});
pinta();
/* velocidad pareja de las cintas, en px por segundo */
function vel(){$$('.mq').forEach(function(m){var g=innerWidth>=1264,v=m.dataset.vel.split(',')[g?0:1],u=$('ul',m);m.style.setProperty('--v',(u.scrollWidth/2/v).toFixed(2)+'s')})}
if(!quieto){vel();addEventListener('load',vel);addEventListener('resize',vel);D.fonts&&D.fonts.ready.then(vel)}
/* aparece al entrar */
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ya');io.unobserve(x.target)}})},{threshold:.08});$$('.f').forEach(function(e){io.observe(e)})}else $$('.f').forEach(function(e){e.classList.add('ya')});
/* palabra que cambia */
var ro=$('[data-rota]');if(ro&&!quieto){var w=$$('span',ro),wi=0;setInterval(function(){if(D.hidden)return;w[wi].classList.remove('on');wi=(wi+1)%w.length;w[wi].classList.add('on')},2900)}
/* pestañas y cifra */
function cuenta(b){var f=+b.dataset.cuenta,u=b.dataset.u;if(quieto)return;var t0=performance.now(),dur=1500;b._r&&cancelAnimationFrame(b._r);(function p(t){var k=Math.min(1,Math.max(0,(t-t0)/dur)),e=1-Math.pow(1-k,3);b.textContent=Math.round(f*(.5+.5*e))+u;if(k<1)b._r=requestAnimationFrame(p)})(t0)}
$$('[data-tabs]').forEach(function(r){var T=$$('[role=tab]',r),B=$$('.bg',r);function va(k,fo){T.forEach(function(t,j){var s=j===k;t.setAttribute('aria-selected',s);t.tabIndex=s?0:-1;D.getElementById(t.getAttribute('aria-controls')).hidden=!s;B[j].classList.toggle('on',s)});if(fo)T[k].focus();$$('.f',D.getElementById(T[k].getAttribute('aria-controls'))).forEach(function(e){e.classList.add('ya')});cuenta($$('[data-cuenta]',r)[k])}
 T.forEach(function(t,k){t.addEventListener('click',function(){va(k)});t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();va((k+d+T.length)%T.length,true)}})});
 if('IntersectionObserver'in window){var o=new IntersectionObserver(function(l){if(l[0].isIntersecting){o.disconnect();cuenta($('[data-cuenta]',r))}},{threshold:.4});o.observe(r)}});
/* etapas al bajar */
var li=$('[data-linea]');if(li){var pa=$$('.pasos li',li),fo=$$('.im img',li),mar=0;var rv=function(){mar=0;var m=innerHeight*.62,k=0;pa.forEach(function(p,j){if(p.getBoundingClientRect().top<m)k=j});pa.forEach(function(p,j){p.classList.toggle('on',j===k)});fo.forEach(function(p,j){p.classList.toggle('on',j===k)})};addEventListener('scroll',function(){if(!mar)mar=requestAnimationFrame(rv)},{passive:true});rv()}
/* flechas de carruseles */
$$('[data-fl]').forEach(function(f){var c=f.dataset.fl?$(f.dataset.fl,f.closest('section')):$('.fil',f.closest('section')),bs=$$('button',f);function es(){bs[0].disabled=c.scrollLeft<4;bs[1].disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-4}
 bs.forEach(function(b){b.addEventListener('click',function(){var a=c.firstElementChild.getBoundingClientRect().width+(parseFloat(getComputedStyle(c).columnGap)||0);c.scrollBy({left:a*b.dataset.d,behavior:quieto?'auto':'smooth'})})});c.addEventListener('scroll',es,{passive:true});addEventListener('resize',es);es()});
/* pastillas y puntos del celular */
function sigue(c,bs,at,cb){var L=[].slice.call(c.children);bs.forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k!==undefined?+b.dataset.k:Math.max(0,Math.min(L.length-1,(c._k||0)+ +b.dataset.d));c.scrollTo({left:L[k].offsetLeft-L[0].offsetLeft,behavior:quieto?'auto':'smooth'})})});var es=function(){var k=0,m=1e9;L.forEach(function(x,j){var d=Math.abs(x.offsetLeft-L[0].offsetLeft-c.scrollLeft);if(d<m){m=d;k=j}});if(c.scrollLeft>c.scrollWidth-c.clientWidth-4&&c.scrollLeft>4)k=L.length-1;c._k=k;bs.forEach(function(b){if(b.dataset.k!==undefined)b.setAttribute(at,+b.dataset.k===k)});cb&&cb(k,L.length)};c.addEventListener('scroll',es,{passive:true});es()}
$$('[data-pil]').forEach(function(p){sigue($('.fil',p.parentNode),$$('button',p),'aria-pressed')});
$$('[data-mo]').forEach(function(p){sigue($('.fil',p.parentNode),$$('button',p),'aria-pressed',function(k,n){$('span',p).textContent=(k+1)+' / '+n;$('[data-d="-1"]',p).disabled=k===0;$('[data-d="1"]',p).disabled=k===n-1})});
/* reseñas de ejemplo */
$$('[data-rs]').forEach(function(r){var A=$$('article',r),M=$$('.min button',r),i=0,n=A.length,ba=$('.bar i',r);ba.style.width=100/n+'%';function va(k){i=(k+n)%n;A.forEach(function(a,j){a.classList.toggle('on',j===i);if(j===i)a.removeAttribute('aria-hidden');else a.setAttribute('aria-hidden','true')});ba.style.width=(i+1)*100/n+'%';M.forEach(function(m,j){var q=(i+1+j)%n;m.dataset.ir=q;$('img',m).src='img/cara-'+(q+1)+'-c.webp'})}
 r.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.d)va(i+ +b.dataset.d);else if(b.dataset.ir)va(+b.dataset.ir)})});
/* galería de producto */
$$('[data-gal]').forEach(function(g){var ti=$('.ti',g),mi=$$('.mi button',g),pu=$$('.pu i',g),im=$$('img',ti);function ir(k){ti.scrollTo({left:im[k].offsetLeft-im[0].offsetLeft,behavior:quieto?'auto':'smooth'})}
 mi.forEach(function(b,k){b.addEventListener('click',function(){ir(k)})});ti.addEventListener('scroll',function(){var k=0,m=1e9;im.forEach(function(x,j){var d=Math.abs(x.offsetLeft-im[0].offsetLeft-ti.scrollLeft);if(d<m){m=d;k=j}});if(ti.scrollLeft>ti.scrollWidth-ti.clientWidth-4)k=im.length-1;mi.forEach(function(b,j){b.classList.toggle('on',j===k)});pu.forEach(function(b,j){b.classList.toggle('on',j===k)})},{passive:true});
 $$('input[name=sabor]').forEach(function(o){o.addEventListener('change',function(){ir(+o.dataset.foto)})})});
var br=$('[data-barra]'),bt=$('.acc');if(br&&bt&&'IntersectionObserver'in window)new IntersectionObserver(function(l){var on=!l[l.length-1].isIntersecting;br.classList.toggle('on',on);$('.b',br).tabIndex=on?0:-1},{rootMargin:'0px 0px 99999px 0px'}).observe(bt);
/* filtros */
var ti=$('[data-tienda]');if(ti){var fl={f:'',m:'',p:''};var ap=function(){var n=0;$$('.pro',ti).forEach(function(a){var ok=(!fl.f||a.dataset.f===fl.f)&&(!fl.m||a.dataset.m===fl.m)&&(!fl.p||+a.dataset.p<=+fl.p);a.hidden=!ok;n+=ok});$$('.gru',ti).forEach(function(g){g.hidden=!$('.pro:not([hidden])',g)});$('.nada',ti).hidden=n>0;$('[data-cuantos]',ti).textContent=n+' productos';$$('.filt button',ti).forEach(function(b){var v=b.dataset.v;b.setAttribute('aria-pressed',v?fl[b.dataset.g]===v:!fl.f&&!fl.m&&!fl.p)})};
 ti.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if('limpia'in b.dataset||b.dataset.v===''){fl={f:'',m:'',p:''};ap()}else if(b.dataset.g){fl[b.dataset.g]=fl[b.dataset.g]===b.dataset.v?'':b.dataset.v;ap()}})}
/* puntos de la foto */
var glo=null;function cierraGlo(){if(glo){glo.b.setAttribute('aria-expanded','false');glo.e.remove();glo=null}}
$$('[data-mapa] .pt-b').forEach(function(b){b.addEventListener('click',function(){var ya=glo&&glo.b===b;cierraGlo();if(ya)return;var e=D.createElement('div');e.className='glo';e.innerHTML='<b>'+b.dataset.t+'</b>'+b.dataset.c+' <a class="sub" href="'+b.dataset.h+'">Ver producto</a>';b.after(e);var W=b.parentNode.clientWidth;e.style.left=Math.max(116,Math.min(W-116,b.offsetLeft+20))+'px';e.style.top=b.style.top;b.setAttribute('aria-expanded','true');glo={b:b,e:e}})});
/* formularios: abren WhatsApp, nada se manda solo */
function revisa(c){var v=c.value.trim(),m='';if(c.required&&!v)m='Escribe '+({nombre:'tu nombre',correo:'tu correo',tel:'tu teléfono',msj:'tu mensaje',negocio:'el nombre de tu negocio',ciudad:'tu ciudad'}[c.id]||'este dato')+'.';else if(c.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='Revisa tu correo. Ejemplo: nombre@correo.com';else if(c.type==='tel'&&v&&v.replace(/\D/g,'').length<10)m='Tu teléfono necesita 10 dígitos.';c.classList.toggle('mal',!!m);c.setAttribute('aria-invalid',!!m);var e=D.getElementById(c.id+'-e');if(e)e.textContent=m;return!m}
$$('form[data-wa]').forEach(function(f){var c=$$('input,textarea,select',f);c.forEach(function(x){x.addEventListener('input',function(){if(x.classList.contains('mal'))revisa(x)})});f.addEventListener('submit',function(e){e.preventDefault();var mal=c.filter(function(x){return!revisa(x)});if(mal.length)return mal[0].focus();var u=WA+'?text='+encodeURIComponent(f.dataset.wa+'\n'+c.filter(function(x){return x.value.trim()}).map(function(x){return x.name+': '+x.value.trim()}).join('\n'));window.open(u,'_blank','noopener');var h=$('.hecho',f);h.hidden=false;h.innerHTML='Abrimos WhatsApp con tu mensaje. Si no se abrió, <a class="sub" target="_blank" rel="noopener" href="'+u+'">ábrelo aquí</a>.'})});
var cp=$('[data-cp]');if(cp)cp.addEventListener('submit',function(e){e.preventDefault();var i=$('input',cp),er=$('.er',cp),ok=/^\d{5}$/.test(i.value.trim());er.textContent=ok?'':'Escribe los 5 números de tu código postal.';i.setAttribute('aria-invalid',!ok);var h=$('.hecho',cp);h.hidden=!ok;if(ok){h.textContent='Abrimos el buscador en otra pestaña. Escribe ahí tu código postal, '+i.value.trim()+', para ver la tienda más cercana.';window.open('https://www.vitapulse.mx/#donde-comprar','_blank','noopener')}else i.focus()});
var co=$('[data-conociste]');if(co)co.addEventListener('change',function(){$('[data-gra]',co).textContent='Gracias por contarnos.'});
})();
