/* Paginas interiores, grupo a */
(function(){'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* carrusel de amenidades: funde .8s */
(function(){var s=$('#fac');if(!s)return;var I=$$('.fac-s',s),C=$$('.fac-c',s),p=$('.arr-p',s),q=$('.arr-n',s),live=$('[aria-live]',s),i=0;
 function go(n){if(n<0||n>=I.length)return;[I,C].forEach(function(l){l[i].classList.remove('on');l[n].classList.add('on')});C[i].setAttribute('aria-hidden','true');C[n].removeAttribute('aria-hidden');i=n;p.disabled=!i;q.disabled=i===I.length-1;live.textContent=$('h3',C[i]).textContent}
 $$('img',s).forEach(function(m){m.loading='eager'});p.onclick=function(){go(i-1)};q.onclick=function(){go(i+1)};
 var x=null;s.addEventListener('dragstart',function(e){e.preventDefault()});s.addEventListener('pointercancel',function(){x=null});s.addEventListener('pointerdown',function(e){x=e.clientX});s.addEventListener('pointerup',function(e){if(x!=null&&Math.abs(e.clientX-x)>50)go(i+(e.clientX<x?1:-1));x=null})})();

/* recorrido: la portada se quita al tocar */
/* recorrido: solo escenas del conjunto planeado. Cada fila: archivo de assets/img, encuadre inicial, acercamiento y puntos */
var ESCENAS=[
{id:'aerea',t:'Vista aérea',img:'r-aerea',k:'r',c:[.4,.6],z:1.2,hs:[[.36,.76,'club','Casa club'],[.2,.42,'calle','Calles'],[.08,.82,'acceso','Acceso'],[.46,.34,'jardin','Una casa']]},
{id:'acceso',t:'Acceso',img:'r-acceso',k:'r',c:[.5,.6],z:1.2,hs:[[.44,.56,'calle','Entrar'],[.15,.3,'aerea','Volver a la vista aérea']]},
{id:'calle',t:'Calles',img:'r-calle',k:'r',c:[.5,.6],z:1.2,hs:[[.27,.62,'jardin','Entrar a una casa'],[.7,.68,'club','Seguir a la casa club']]},
{id:'club',t:'Casa club',img:'r-club',k:'r',c:[.5,.6],z:1.2,hs:[[.54,.62,'alberca','Pasar a la alberca'],[.09,.7,'calle','Volver a la calle']]},
{id:'alberca',t:'Alberca',img:'r-club-alberca',k:'r',c:[.5,.6],z:1.2,hs:[[.38,.6,'club','Volver a la casa club'],[.62,.6,'gimnasio','Ver el gimnasio'],[.88,.6,'jardin','Ir a una casa']]},
{id:'gimnasio',t:'Gimnasio',img:'r-gimnasio',k:'r',c:[.5,.5],z:1.2,hs:[[.5,.5,'alberca','Volver a la alberca']]},
{id:'jardin',t:'Jardín de una casa',img:'r-jardin',k:'r',c:[.5,.6],z:1.2,hs:[[.5,.63,'sala','Entrar a la sala'],[.12,.55,'calle','Salir a la calle']]},
{id:'sala',t:'Sala',img:'r-sala',k:'r',c:[.5,.6],z:1.2,hs:[[.54,.6,'jardin','Salir al jardín'],[.12,.62,'aerea','Volver a la vista aérea']]}];
(function(){var r=$('#rec');if(!r)return;var tv=$('.rec-t',r),hay=tv.dataset.escenas.split(' ');$('.rec-b',r).onclick=function(){r.classList.add('a-va');$('.vd-view',r).focus({preventScroll:true})};VD.ready(function(){tv.vd=VD.tour(tv,{scenes:ESCENAS.filter(function(e){return hay.indexOf(e.id)>=0}).map(function(e){e.hs=e.hs.filter(function(h){return hay.indexOf(h[2])>=0});return e})});$('.vd-strip',r).addEventListener('click',function(){r.classList.add('a-va')})})})();

/* disponibilidad */
(function(){var box=$('#dis');if(!box||!window.VD)return;
 var pla=$('#pla'),ficha=$('#ficha'),G=$('#lis-g'),mas=$('#mas'),vac=$('#vac'),amp=$('#amp'),E={sec:$('#f-sec'),st:$('#f-st'),min:$('#f-min'),max:$('#f-max'),ver:$('#f-ver')};
 var SL={d:'disponible',a:'apartado',n:'no-disponible'},LS={disponible:'d',apartado:'a','no-disponible':'n'},PAG=24,ver=PAG,elegido=null,F={},listo=false;
 var P=VD.plano($('#mapa'),{onselect:pon}),stage=$('.vd-stage',pla);
 function completo(){$('[data-z="0"]',stage).click()}
 function n(v){return v===''||v==null||isNaN(+v)?null:+v}
 function lee(){F={sec:E.sec.value,st:E.st.value,min:n(E.min.value),max:n(E.max.value),verde:E.ver.checked};if(F.min!=null&&F.max!=null&&F.min>F.max){var a=F.min;F.min=F.max;F.max=a;E.min.value=F.min;E.max.value=F.max}}
 function hay(){return !!(F.sec||F.st||F.min!=null||F.max!=null||F.verde)}
 function url(){var q=new URLSearchParams;if(F.sec)q.set('seccion',F.sec);if(F.min!=null)q.set('min',F.min);if(F.max!=null)q.set('max',F.max);if(F.st)q.set('estatus',SL[F.st]);if(F.verde)q.set('verde','1');if(elegido)q.set('lote',elegido.n);var s=q.toString();return location.pathname+(s?'?'+s:'')}
 function guarda(){if(listo)history.replaceState(null,'',url())}
 function lista(){var L=P.list().sort(function(a,b){var o='dan';return o.indexOf(a.st)-o.indexOf(b.st)||a.n-b.n}),c=L.length;
  if(elegido){var ix=L.indexOf(elegido);if(ix>=ver)ver=Math.ceil((ix+1)/PAG)*PAG}
  G.innerHTML=L.slice(0,ver).map(function(l){return '<li><button type="button" data-n="'+l.n+'" aria-pressed="'+(elegido===l)+'"><b>'+l.n+'</b><span>'+l.m2+' m²<small>Sección '+l.sec+(l.verde?', junto a áreas verdes':'')+'</small></span><span class="st st-'+l.st+'">'+VD.estatus[l.st]+'</span></button></li>'}).join('');
  G.hidden=!c;mas.hidden=c<=ver;vac.hidden=!!c;$('#lis-t').textContent=c+(c===1?' lote':' lotes');$('#cta').innerHTML='<b>'+c+'</b>'+(c===1?'lote':'lotes');$('#lim').hidden=!hay();
  [E.sec,E.st,E.min,E.max].forEach(function(e){e.classList.toggle('on',!!e.value)})}
 function filtra(){lee();ver=PAG;P.filter(F);if(!elegido&&stage.classList.contains('is-zoom'))completo();lista();guarda()}
 function limpia(){E.sec.value=E.st.value=E.min.value=E.max.value='';E.ver.checked=false;filtra()}
 function marca(){$$('button',G).forEach(function(b){b.setAttribute('aria-pressed',!!elegido&&+b.dataset.n===elegido.n)})}
 function pon(l){elegido=l;pla.classList.toggle('pla-e',!!l);ficha.hidden=!l;if(!P)return;if(l){
   ficha.innerHTML=fichaLote(l,'<div class="lot-l">'+(l.st==='d'?'':'<button type="button" data-par>Ver disponibles de '+l.m2+' m²</button>')+'<button type="button" data-cop>Copiar enlace</button></div>');
   ficha.scrollTop=0}
  if(listo){var L=P.list(),i=l?L.indexOf(l):-1;if(l&&!$('[data-n="'+l.n+'"]',G)&&i>=0)lista();marca();guarda()}}
 function sube(){if(pla.classList.contains('gra'))return;var r=pla.getBoundingClientRect(),hd=innerWidth<768?112:innerWidth<1025?92:24;if(r.top<hd-4||r.top>innerHeight*.35)scrollTo({top:scrollY+r.top-hd,behavior:RM?'auto':'smooth'})}
 [E.sec,E.st,E.min,E.max,E.ver].forEach(function(e){e.addEventListener('change',filtra)});$('#fil').addEventListener('submit',function(e){e.preventDefault()});
 $('#lim').onclick=function(){limpia();E.sec.focus({preventScroll:true})};$('#vac-b').onclick=function(){limpia();$('#lis').scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})};
 mas.onclick=function(){var k=ver;ver+=PAG;lista();var b=$$('button',G)[k];if(b)b.focus({preventScroll:true})};
 G.addEventListener('click',function(e){var b=e.target.closest('[data-n]');if(!b)return;P.select(+b.dataset.n);sube();ficha.focus({preventScroll:true})});
 ficha.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('lot-x')){P.select(null);completo()}
  else if(b.hasAttribute('data-par')){var m=elegido.m2;P.select(null);limpia();E.st.value='d';opc(E.min,m);opc(E.max,m);filtra()}
  else if(b.hasAttribute('data-cop')){var u=location.origin+url();(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent='Enlace copiado'},function(){b.textContent='Copia la dirección de tu navegador'})}});
 function grande(on){pla.classList.toggle('gra',on);$('main').classList.toggle('a-alto',on);amp.setAttribute('aria-pressed',on);amp.textContent=on?'Cerrar plano':'Ampliar plano';d.documentElement.style.overflow=on?'hidden':''}
 amp.onclick=function(){grande(!pla.classList.contains('gra'))};addEventListener('keydown',function(e){if(e.key==='Escape'&&pla.classList.contains('gra')&&!$('dialog[open]'))grande(false)});matchMedia('(min-width:1025px)').addEventListener('change',function(m){if(m.matches)grande(false)});
 /* estado inicial desde la direccion */
 var q=new URLSearchParams(location.search),s=(q.get('seccion')||'').toUpperCase(),lo=VD.lot(+q.get('lote'));
 function opc(e,v){v=String(v);if(!v)return;if(!$$('option',e).some(function(o){return o.value===v})){var o=d.createElement('option');o.value=v;o.textContent=v+' m²';e.appendChild(o)}e.value=v}
 if(/^[ABCD]$/.test(s))E.sec.value=s;var es=(q.get('estatus')||'').toLowerCase();if(LS[es]||SL[es])E.st.value=LS[es]||es;
 ['min','max'].forEach(function(k){var v=n(q.get(k));if(v!=null&&v>=100&&v<=999)opc(E[k],Math.round(v))});E.ver.checked=q.get('verde')==='1';
 lee();if(lo&&!VD.match(lo,F)){E.sec.value=E.st.value=E.min.value=E.max.value='';E.ver.checked=false;lee()}
 P.filter(F);if(lo)P.select(lo.n);lista();listo=true;guarda()})();
})();

// en telefono la galeria abre el video de 1080
if(innerWidth<800)document.querySelectorAll('#gal [data-src$=".mp4"]').forEach(function(b){b.dataset.src=b.dataset.src.replace('.mp4','-sm.mp4')});

/* galeria: al filtrar, la primera foto visible llena la fila si el total es impar */
(function(){var G=document.querySelector('#gal');if(!G)return;document.addEventListener('click',function(e){if(e.target.closest('[data-vd-cat]'))setTimeout(function(){var v=[].filter.call(G.children,function(n){return !n.hidden});[].forEach.call(G.children,function(n){n.classList.toggle('doble',n===v[0]&&v.length%2===1)})})})})();
