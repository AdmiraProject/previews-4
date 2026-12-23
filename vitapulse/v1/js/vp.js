(function(){
'use strict';
var D=document,W=window,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var R=D.documentElement.dataset.r||'',VP=W.VP||{},WA='https://wa.me/5216631038663?text=',K='vp_lista',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
var money=function(n){return'$'+n.toLocaleString('en-US')};
var ICO={c:'<g transform="rotate(45 12 12)"><rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/></g>',p:'<path d="M6 8h12v11a2 2 0 01-2 2H8a2 2 0 01-2-2zM5 4h14v4H5zM9 13h6"/>'};
function ico(k){return'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(/cáps/.test(VP[k].d)?ICO.c:ICO.p)+'</svg>'}
/* lista guardada */
var L=[];
function leer(){try{L=JSON.parse(localStorage.getItem(K))||[]}catch(e){}if(!Array.isArray(L))L=[];L=L.filter(function(x){return x&&VP[x.k]&&!VP[x.k].a&&x.c>0&&x.c<100&&x.c%1===0&&(!VP[x.k].v.length||VP[x.k].v.indexOf(x.v)>-1)})}
function guardar(){try{localStorage.setItem(K,JSON.stringify(L))}catch(e){}pintar()}
function total(){return L.reduce(function(a,x){return a+VP[x.k].p*x.c},0)}
function piezas(){return L.reduce(function(a,x){return a+x.c},0)}
function agregar(k,v,c){var q=VP[k];if(!q||q.a)return;v=q.v.length?(v||q.v[0]):'';var x=L.filter(function(y){return y.k===k&&(y.v||'')===v})[0];if(x)x.c=Math.min(99,x.c+c);else L.push({k:k,v:v,c:c})}
function resumen(){return L.map(function(x){var q=VP[x.k];return'• '+x.c+' × '+q.n+(x.v?' '+x.v.toLowerCase():'')+' ('+q.d+'): '+money(q.p*x.c)}).join('\n')+'\nTotal: '+money(total())}
function vacia(){return'<div class="vac"><h3>Tu lista está vacía</h3><p>Empieza por ti.</p><a class="bt az" href="'+R+'tienda.html">Ver tienda</a></div>'}
function pintar(){
  $$('.nu').filter(function(n){return n.tagName==='I'}).forEach(function(n){n.textContent=piezas()});
  var t=total(),en=t>=1000?'Tu envío es gratis.':'Te faltan '+money(1000-t)+' para el envío gratis. Si no llegas, ves el costo antes de pagar.';
  $$('.lineas').forEach(function(z){
    var f=D.activeElement,fk=z.contains(f)&&f.dataset.a?f.dataset.a+f.dataset.i:'';
    z.innerHTML=L.length?L.map(function(x,i){var q=VP[x.k],n=q.n+(x.v?' '+x.v.toLowerCase():'');
      var im='<img src="'+R+'img/p-'+(x.v?q.i.replace(/-(chocolate|vainilla)-/,'-'+x.v.toLowerCase()+'-'):q.i)+'.webp" alt="Envase de '+n+'">';
      return'<div class="ln"><span class="m" style="background:'+q.t+'">'+im+'</span><div><b><a href="'+R+'producto/'+x.k+'.html">'+n+'</a></b><small>'+q.d+' · '+money(q.p)+'</small><span class="ca"><button data-a="-" data-i="'+i+'" aria-label="Quitar uno de '+n+'">−</button><output>'+x.c+'</output><button data-a="+" data-i="'+i+'" aria-label="Agregar uno de '+n+'">+</button></span>'+(z.classList.contains('ex1')?'<a class="ex" href="'+q.u+'" target="_blank" rel="noopener">Comprar en vitapulse.mx</a>':'')+'</div><div class="pr">'+money(q.p*x.c)+'<br><button class="qu" data-a="x" data-i="'+i+'" aria-label="Quitar '+n+'">Quitar</button></div></div>'}).join(''):vacia();
    if(fk){var b=$$('[data-a]',z).filter(function(b){return b.dataset.a+b.dataset.i===fk})[0]||$('a,button',z);if(b)b.focus()}
  });
  $$('.su').forEach(function(s){s.textContent=money(t)});$$('.en').forEach(function(s){s.textContent=L.length?en:''});
  $$('.carrito .fi,.car2 .res2').forEach(function(s){s.hidden=!L.length});
  $$('.car2').forEach(function(s){s.classList.toggle('vaci',!L.length)});
}
D.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var x=L[+b.dataset.i];if(!x)return;if(b.dataset.a==='+')x.c=Math.min(99,x.c+1);else if(b.dataset.a==='-'){x.c--;if(!x.c)L.splice(+b.dataset.i,1)}else L.splice(+b.dataset.i,1);guardar()});
W.addEventListener('storage',function(e){if(e.key===K){leer();pintar()}});
W.addEventListener('pageshow',function(e){if(e.persisted){leer();pintar()}});
/* aviso */
var av=$('.avi'),at;function aviso(t){av.textContent=t;av.classList.add('ab');clearTimeout(at);at=setTimeout(function(){av.classList.remove('ab')},3200)}
/* cajones */
var velo=$('.velo'),abierto=null,desde=null;
function abrir(c,b){if(abierto)cerrar(true);abierto=c;desde=b;velo.classList.toggle('rap',!c.classList.contains('carrito'));c.classList.add('ab');velo.classList.add('ab');D.body.style.overflow='hidden';if(b&&b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded','true');var f=$('input',c)||$('.ce',c);setTimeout(function(){f.focus()},60)}
function cerrar(s){if(!abierto)return;abierto.classList.remove('ab');velo.classList.remove('ab');D.body.style.overflow='';if(desde){if(desde.hasAttribute('aria-expanded'))desde.setAttribute('aria-expanded','false');if(!s)desde.focus()}abierto=null}
$('.ab-menu').onclick=function(){abrir($('#menu'),this)};$('.ab-car').onclick=function(){abrir($('.carrito'),this)};$('.ab-bus').onclick=function(){abrir($('.bus'),this);buscar()};
velo.onclick=function(){cerrar()};$$('.ce').forEach(function(b){b.onclick=function(){cerrar()}});
D.addEventListener('keydown',function(e){if(!abierto)return;if(e.key==='Escape')return cerrar();if(e.key!=='Tab')return;var f=$$('a[href],button,input,select',abierto).filter(function(x){return x.offsetParent!==null&&!x.disabled});if(!f.length)return;if(e.shiftKey&&D.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&D.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}});
$('.barra button').onclick=function(){$('.barra').remove()};
/* buscar */
var q=$('#q'),plano=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function buscar(){var t=plano(q.value.trim()),r=Object.keys(VP).filter(function(k){return!t||plano(VP[k].n+' '+VP[k].d+' '+VP[k].v.join(' ')).indexOf(t)>-1}).slice(0,t?8:4);
  $('.bus ul').innerHTML=r.map(function(k){return'<li><a href="'+R+'producto/'+k+'.html"><span class="m" style="background:'+VP[k].t+'"><img src="'+R+'img/p-'+VP[k].i+'.webp" alt=""></span><span>'+VP[k].n+'</span><span>'+money(VP[k].p)+'</span></a></li>'}).join('');var n=$('.bus .na');n.hidden=!!r.length;n.textContent='No encontramos “'+q.value.trim()+'”. Prueba con creatina, magnesio o proteína.'}
q.oninput=buscar;q.onkeydown=function(e){if(e.key==='Enter'){var a=$('.bus li a');if(a&&q.value.trim())location.href=a.href}};
/* agregar */
var fc=$('.compra');
function compra(){var k=fc.dataset.id,c=+$('[name=c]:checked',fc).value,s=$('[name=s]:checked',fc),v=s?s.value:'';if(VP[k].v.length)agregar(k,v,c);else{agregar(k,'',c);if(v)agregar(v,'',1)}}
D.addEventListener('click',function(e){var b=e.target.closest('.ag');if(!b)return;e.preventDefault();if(fc&&b.dataset.id===fc.dataset.id)compra();else agregar(b.dataset.id,'',1);guardar();if($('.car2'))aviso('Agregado a tu lista');else abrir($('.carrito'),b)});
if(fc){fc.addEventListener('submit',function(e){e.preventDefault()});var se=$('#fc');
  fc.addEventListener('change',function(e){if(e.target.name==='c'&&se)se.value=e.target.value;if(e.target.name==='s'&&VP[fc.dataset.id].v.length){var o=e.target.value.toLowerCase();$$('[data-cara] img').forEach(function(i){i.src=i.src.replace(/-(chocolate|vainilla)-/,'-'+o+'-');i.alt=i.alt.replace(/sabor \w+/,'sabor '+o)})}});
  if(se)se.onchange=function(){$('[name=c][value="'+se.value+'"]',fc).checked=true}}
/* curva de Bezier para mover carruseles */
function curva(x,a,b,c,d){if(x<=0)return 0;if(x>=1)return 1;var t=x,i,X;for(i=0;i<8;i++){X=3*a*t*(1-t)*(1-t)+3*c*t*t*(1-t)+t*t*t-x;t-=X/Math.max(1e-4,3*a*(1-t)*(1-3*t)+3*c*t*(2-3*t)+3*t*t)}return 3*b*t*(1-t)*(1-t)+3*d*t*t*(1-t)+t*t*t}
/* acordeones: la altura crece y se cierra en 0.4 s */
$$('details').forEach(function(d){var s=$('summary',d),an;s.addEventListener('click',function(e){if(e.defaultPrevented||quieto||!d.animate||d.classList.contains('co'))return;e.preventDefault();var de=d.offsetHeight,ab=!d.open||d.classList.contains('cer'),a;if(an)an.cancel();d.classList.toggle('cer',!ab);if(ab){d.open=true;a=d.offsetHeight}else{d.open=false;a=d.offsetHeight;d.open=true}d.style.overflow='hidden';
  an=d.animate({height:[de+'px',a+'px']},{duration:400,easing:d.closest('.cmp')?'cubic-bezier(.4,0,.2,1)':'ease-out'});an.onfinish=function(){an=null;d.style.overflow='';if(!ab)d.open=false;d.classList.remove('cer')}})});
/* barra de compra: sale mientras el boton principal no se ve completo */
var fj=$('.fija'),bp=$('.cmp .ir');if(fj&&bp){var vf=function(){var r=bp.getBoundingClientRect();fj.classList.toggle('ver',r.bottom<0||r.bottom>innerHeight)};W.addEventListener('scroll',vf,{passive:true});W.addEventListener('resize',vf);vf()}
/* atajos dentro de la pagina */
D.addEventListener('click',function(e){var a=e.target.closest('main a[href^="#"]'),z=a&&D.getElementById(a.getAttribute('href').slice(1));if(!z)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));z.scrollIntoView({behavior:quieto?'auto':'smooth'});z.tabIndex=-1;z.focus({preventScroll:true})});
/* carruseles */
$$('.carr').forEach(function(c){
  var h=[].slice.call(c.children),z=c.closest('.lado,.rue,.gal,.cj,.eti')||c.parentNode,an=$('.an,.fch.a',z),si=$('.si,.fch.z',z),pt=$('.pts',z),pi=c.closest('.pista'),ce=!!c.closest('.rue'),mi=$$('.min li button',z),ba=c.closest('.ing')&&$('.bpr i'),ac=-1,bs=[];
  if(pt&&h.length>1){h.forEach(function(x,i){var b=D.createElement('button');b.type='button';b.setAttribute('aria-label','Ver '+(i+1)+' de '+h.length);b.onclick=function(){ir(i)};pt.appendChild(b);bs.push(b)})}
  function pos(i){var x=h[i];return ce||c.closest('.gal')?x.offsetLeft-(c.clientWidth-x.offsetWidth)/2:x.offsetLeft-h[0].offsetLeft}
  var va=0,T=c.closest('.ing')||(c.closest('.gal')&&innerWidth<768)?[300,.25,.1,.25,1]:[400,.25,1,.5,1];
  function corre(a,s){cancelAnimationFrame(va);c.style.scrollSnapType='none';if(s||quieto){va=0;c.scrollLeft=a;c.style.scrollSnapType='';return}var de=c.scrollLeft,t0;a=Math.max(0,Math.min(c.scrollWidth-c.clientWidth,a));
    va=requestAnimationFrame(function paso(t){t0=t0||t-8;var k=Math.min(1,(t-t0)/T[0]);c.scrollLeft=de+(a-de)*curva(k,T[1],T[2],T[3],T[4]);if(k<1)va=requestAnimationFrame(paso);else{va=0;c.style.scrollSnapType='';ver()}})}
  function ir(i,s){i=Math.max(0,Math.min(h.length-1,i));if(ce&&!s){ac=i;marca(i)}corre(pos(i),s)}
  ['pointerdown','wheel','touchstart'].forEach(function(n){c.addEventListener(n,function(){if(va){cancelAnimationFrame(va);va=0;c.style.scrollSnapType=''}},{passive:true})});
  function marca(m){h.forEach(function(e,i){e.classList.toggle('on',i===m)})}
  /* vuelta sin fin: la tarjeta activa queda al centro y las demas pasan al otro lado, sin copias */
  function gira(){if(!ce||va||(c.contains(D.activeElement)&&D.activeElement!==c))return;var g=ac-((h.length-1)>>1);if(!g)return;while(g>0){c.appendChild(h[0]);h.push(h.shift());g--}while(g<0){c.insertBefore(h[h.length-1],h[0]);h.unshift(h.pop());g++}ac=(h.length-1)>>1;corre(pos(ac),true)}
  var gt;if(ce)c.addEventListener('scroll',function(){clearTimeout(gt);gt=setTimeout(gira,180)},{passive:true});
  function ver(){if(ce&&va)return;var m=0,d=1e9,x=c.scrollLeft;h.forEach(function(e,i){var a=Math.abs(pos(i)-x);if(a<d-1){d=a;m=i}});var fin=x+c.clientWidth>=c.scrollWidth-2;if(fin&&!ce&&bs.length&&x>4)m=ce?m:Math.max(m,h.length-1);
    if(an)an.disabled=!ce&&x<4;if(si)si.disabled=!ce&&fin;if(pi)pi.classList.toggle('fin',fin);if(ba){ba.style.width=Math.max(8,100/h.length)+'%';ba.style.transform='translateX('+(c.scrollWidth>c.clientWidth?x/(c.scrollWidth-c.clientWidth):0)*(h.length-1)*100+'%)'}
    if(m!==ac){ac=m;h.forEach(function(e,i){if(ce)e.classList.toggle('on',i===m)});bs.forEach(function(b,i){b.classList.toggle('on',i===m);if(i===m)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});mi.forEach(function(b,i){b.classList.toggle('on',i===m);b.setAttribute('aria-pressed',i===m)})}}
  var tk;c.addEventListener('scroll',function(){if(!tk){tk=requestAnimationFrame(function(){tk=0;ver()})}},{passive:true});
  if(an)an.onclick=function(){ir(ac-1)};if(si)si.onclick=function(){ir(ac+1)};mi.forEach(function(b,i){b.onclick=function(){ir(i)}});
  c.addEventListener('keydown',function(e){if(e.target!==c)return;if(e.key==='ArrowRight'){e.preventDefault();ir(ac+1)}if(e.key==='ArrowLeft'){e.preventDefault();ir(ac-1)}});
  if(ce){ac=+c.closest('.rue').dataset.ini;gira();ac=-1;ir((h.length-1)>>1,true)}ver();var an0=innerWidth;W.addEventListener('resize',function(){if(innerWidth!==an0){an0=innerWidth;ir(ac,true)}ver()});
});
/* pestañas del diagrama */
$$('[role=tab]').forEach(function(t,i,T){function ver(){T.forEach(function(x){var s=x===t;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1});T.forEach(function(x){$('#'+x.getAttribute('aria-controls')).hidden=x!==t})}
  t.onclick=ver;t.onkeydown=function(e){if(/Arrow(Left|Right)/.test(e.key)){e.preventDefault();var o=T[1-i];o.focus();o.click()}}});
/* filtros */
var fb=$$('.fil button');
function filtrar(k){if(!fb.some(function(b){return b.dataset.k===k}))k='todo';var n=0;fb.forEach(function(b){var s=b.dataset.k===k;b.setAttribute('aria-pressed',s);if(s&&k!=='todo'){var f=$('.fil');f.scrollTo({left:b.offsetLeft-20,behavior:quieto?'auto':'smooth'})}});
  $$('.gri>li').forEach(function(l){var p=+l.dataset.p,o=k==='todo'||(k==='capsulas'?l.dataset.f==='caps':k==='polvo'?l.dataset.f==='polvo':k==='p150'?p<=150:k==='p300'?p>150&&p<=300:k==='p301'?p>300:(' '+l.dataset.m+' ').indexOf(' '+k+' ')>-1);if(l.classList.contains('fij'))o=k==='todo';else if(o)n++;l.hidden=!o});
  $('.cta').textContent=n+' productos';$('.nada').hidden=n>0}
if(fb.length){fb.forEach(function(b){b.onclick=function(){filtrar(b.dataset.k);history.replaceState(null,'',b.dataset.k==='todo'?location.pathname:'#'+b.dataset.k)}});$('.lim').onclick=function(){filtrar('todo')};var hs=function(){var h=location.hash.slice(1);if(h&&h!=='kits'&&h!=='c')filtrar(h)};hs();W.addEventListener('hashchange',hs)}
/* formularios */
function error(i){var v=i.value.trim(),e='';if(i.required&&!v)e=i.tagName==='SELECT'?'Elige una opción.':'Falta este dato.';else if(v&&i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))e='Revisa tu correo. Ejemplo: nombre@correo.com';else if(v&&i.type==='tel'){var n=v.replace(/\D/g,'');if(/[a-z]/i.test(v)||n.length<10||n.length>13)e='Escribe un teléfono de 10 dígitos.'}else if(v&&i.type==='number'&&+v<1)e='Escribe un número mayor a cero.';else if(i.type==='number'&&i.validity.badInput)e='Escribe un número.';
  var p=$('.er',i.closest('.fo2>div,.par2>div')||i.form);if(p){if(!p.id)p.id='e'+(i.id||i.name);p.textContent=e;i.setAttribute('aria-describedby',p.id)}if(e)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');return e}
function valida(f){var m=$$('input,select,textarea',f).filter(error);if(m.length)m[0].focus();return!m.length}
function campos(f){return $$('input,select,textarea',f).filter(function(i){return i.value.trim()}).map(function(i){return i.name+': '+i.value.trim()}).join('\n')}
function manda(t){return W.open(WA+encodeURIComponent(t),'_blank','noopener')}
$$('.wa-f,.pedido').forEach(function(f){f.addEventListener('input',function(e){if(e.target.hasAttribute('aria-invalid'))error(e.target)})});
$$('.wa-f').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(!valida(f))return;manda(f.dataset.t+'\n'+campos(f));aviso('Abrimos WhatsApp con tu mensaje')})});
var pe=$('.pedido');if(pe)pe.addEventListener('submit',function(e){e.preventDefault();leer();if(!L.length){pintar();return}if(!valida(pe))return;var t='Hola, quiero hacer este pedido:\n'+resumen()+'\n'+campos(pe);manda(t);try{sessionStorage.setItem('vp_pedido',JSON.stringify({t:t,n:piezas(),s:total()}))}catch(x){}L=[];guardar();location.href='gracias.html'});
var ev=$('.env');if(ev)ev.onclick=function(){if(!L.length)return;manda('Mi lista de VitaPulse:\n'+resumen());aviso('Abrimos WhatsApp con tu lista')};
var gz=$('.graz .con');if(gz){var pd=null;try{pd=JSON.parse(sessionStorage.getItem('vp_pedido'))}catch(e){}if(pd&&pd.n>0){$('.graz .sin').hidden=true;gz.hidden=false;$('.rsm').textContent='Tu pedido lleva '+pd.n+(pd.n===1?' pieza':' piezas')+' por '+money(pd.s)+'. Mándalo en WhatsApp para que lo confirmemos.';$('.otra').href=WA+encodeURIComponent(pd.t);$('.cono').onchange=function(){$('.gr9').textContent='Gracias por contarnos.'}}}
/* pie: acordeón solo en teléfono */
var co=$$('.pie .co'),mq=matchMedia('(max-width:767px)');function piea(){co.forEach(function(d,i){d.open=!mq.matches||i===0;$('summary',d).tabIndex=mq.matches?0:-1})}
co.forEach(function(d){$('summary',d).addEventListener('click',function(e){if(!mq.matches)e.preventDefault()})});mq.addEventListener('change',piea);piea();
leer();pintar();
})();
