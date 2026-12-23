(function(){
'use strict';
// Dirección de la plataforma de compra. Cambiar solo aquí.
var PLATFORM_URL='https://www.plantamiarbol.net/choose-country-person/';
var PRECIO=7,IVA=.13,MINIMO=5;
var d=document,h=d.documentElement,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
h.classList.remove('nojs');h.classList.add('js');
var usd=function(n){return'$'+(n%1?n.toFixed(2):n)};
var guarda=function(o){try{sessionStorage.setItem('siembra',JSON.stringify(o))}catch(e){}};
var lee=function(){try{return JSON.parse(sessionStorage.getItem('siembra'))||{}}catch(e){return{}}};
$$('[data-plataforma]').forEach(function(a){a.href=PLATFORM_URL});

/* imágenes: aparecen cuando terminan de cargar */
$$('img[loading=lazy]').forEach(function(i){var f=function(){i.classList.add('lista-ya')};if(i.complete&&i.naturalWidth)f();else{i.addEventListener('load',f);i.addEventListener('error',f)}});

/* cabecera */
var ult=scrollY,tic=false,barra=$('.barra');
function sube(){tic=false;var y=scrollY;
  if(Math.abs(y-ult)>4){h.classList.toggle('baja',y>ult&&y>60);ult=y}
  if(y<=0)h.classList.remove('baja');
  h.classList.toggle('pasa',y>=25&&!$$('.pill.rosa').some(function(p){var r=p.getBoundingClientRect();return r.height&&r.bottom>90&&r.top<innerHeight}))}
addEventListener('scroll',function(){if(!tic){tic=true;requestAnimationFrame(sube)}},{passive:true});sube();
var ham=$('.ham'),menu=$('.menu');
function abre(v){h.classList.toggle('menu-abierto',v);ham.setAttribute('aria-expanded',v);ham.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');menu.inert=!v;$$('main,footer').forEach(function(e){e.inert=v});if(v)$('a',menu).focus({preventScroll:true})}
menu.inert=true;ham.addEventListener('click',function(){abre(!h.classList.contains('menu-abierto'))});
addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('menu-abierto')){abre(false);ham.focus()}});
matchMedia('(min-width:1280px)').addEventListener('change',function(e){if(e.matches)abre(false)});

/* selectores */
var n=0;
$$('.sel select').forEach(function(s){
  var c=s.parentNode,id='l'+(++n),b=d.createElement('button'),l=d.createElement('ul'),ops=[],foco=-1,busca='',tb;
  b.type='button';b.className='bt';b.setAttribute('role','combobox');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',id);
  var nombre=s.getAttribute('aria-label')||'';l.className='lista';l.id=id;l.setAttribute('role','listbox');l.setAttribute('aria-label',nombre);l.hidden=true;
  var pon=function(o){var li=d.createElement('li');li.setAttribute('role','option');li.id=id+'-'+ops.length;li.textContent=o.textContent;li.dataset.v=o.value;l.appendChild(li);ops.push(li)};
  [].forEach.call(s.children,function(o){if(o.tagName==='OPTGROUP'){var g=d.createElement('li');g.className='gr';g.setAttribute('role','presentation');g.textContent=o.label;l.appendChild(g);[].forEach.call(o.children,pon)}else pon(o)});
  var pinta=function(){var o=s.options[s.selectedIndex];b.textContent=o?o.textContent:'';b.setAttribute('aria-label',nombre+': '+b.textContent);ops.forEach(function(x){x.setAttribute('aria-selected',x.dataset.v===s.value)})};
  var mueve=function(i){foco=Math.max(0,Math.min(ops.length-1,i));ops.forEach(function(x,j){x.classList.toggle('foco',j===foco)});b.setAttribute('aria-activedescendant',ops[foco].id);var o=ops[foco];if(o.offsetTop<l.scrollTop)l.scrollTop=o.offsetTop-8;else if(o.offsetTop+o.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=o.offsetTop+o.offsetHeight-l.clientHeight+8};
  var ver=function(v){if(v===!l.hidden)return;l.hidden=!v;b.setAttribute('aria-expanded',v);if(v)mueve(s.selectedIndex);else b.removeAttribute('aria-activedescendant')};
  var elige=function(i){s.value=ops[i].dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}));ver(false)};
  b.addEventListener('click',function(){ver(l.hidden)});
  b.addEventListener('keydown',function(e){var k=e.key;
    if(l.hidden){if(['ArrowDown','ArrowUp','Enter',' '].indexOf(k)>-1){e.preventDefault();ver(true)}return}
    if(k==='ArrowDown'){e.preventDefault();mueve(foco+1)}else if(k==='ArrowUp'){e.preventDefault();mueve(foco-1)}else if(k==='Home'){e.preventDefault();mueve(0)}else if(k==='End'){e.preventDefault();mueve(ops.length-1)}
    else if(k==='Enter'||k===' '){e.preventDefault();elige(foco)}else if(k==='Escape'){e.stopPropagation();ver(false)}else if(k==='Tab')ver(false)
    else if(k.length===1){clearTimeout(tb);busca+=k.toLowerCase();tb=setTimeout(function(){busca=''},600);for(var i=0;i<ops.length;i++)if(ops[i].textContent.toLowerCase().indexOf(busca)===0){mueve(i);break}}});
  l.addEventListener('mousedown',function(e){e.preventDefault()});
  l.addEventListener('click',function(e){var i=ops.indexOf(e.target.closest('[role=option]'));if(i>-1)elige(i)});
  b.addEventListener('blur',function(){ver(false)});
  s.addEventListener('change',pinta);s.tabIndex=-1;s.setAttribute('aria-hidden','true');c.classList.add('js');c.appendChild(b);c.appendChild(l);pinta();s._pinta=pinta;
});

/* carruseles */
$$('[data-carr]').forEach(function(c){
  var vent=$('.vent',c),p=$('.pista',c),li=[].slice.call(p.children),t=li.length,i=0,modo=c.dataset.carr,bucle=modo==='citas',num=$('.num',c);
  if(bucle){li.forEach(function(x){var a=x.cloneNode(true),z=x.cloneNode(true);[a,z].forEach(function(q){q.setAttribute('aria-hidden','true');$$('img',q).forEach(function(m){m.loading='eager';m.classList.add('lista-ya');m.alt=''})});p.appendChild(a)});li.slice().reverse().forEach(function(x){var z=x.cloneNode(true);z.setAttribute('aria-hidden','true');p.insertBefore(z,p.firstChild)});li=[].slice.call(p.children);i=t}
  var x=0;
  function pos(k){var e=li[k];return bucle?e.offsetLeft-(vent.clientWidth-e.offsetWidth)/2:e.offsetLeft}
  function ir(k,sin){if(!bucle)k=(k+t)%t;i=k;x=-pos(i);if(sin){p.style.transition='none'}p.style.transform='translate3d('+x+'px,0,0)';
    if(sin){p.offsetWidth;p.style.transition=''}
    if(!bucle)vent.style.height=li[i].offsetHeight+'px';
    if(num)num.textContent=(i%t+1)+' / '+t;
    li.forEach(function(e,j){if(!bucle)e.inert=j!==i;if(Math.abs(j-i)<2)$$('img[loading=lazy]',e).forEach(function(m){m.loading='eager'})})}
  p.addEventListener('transitionend',function(e){if(e.target!==p||!bucle)return;if(i>=2*t)ir(i-t,true);else if(i<t)ir(i+t,true)});
  $('.ant',c).addEventListener('click',function(){ir(i-1)});$('.sig',c).addEventListener('click',function(){ir(i+1)});
  c.addEventListener('keydown',function(e){if(e.target.closest('.flecha')){if(e.key==='ArrowRight'){e.preventDefault();ir(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();ir(i-1)}}});
  var x0=null,y0,dx=0,mov=false;
  p.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('button'))return;x0=e.clientX;y0=e.clientY;dx=0;mov=false});
  addEventListener('pointermove',function(e){if(x0===null)return;dx=e.clientX-x0;if(!mov){if(Math.abs(dx)<6)return;if(Math.abs(e.clientY-y0)>Math.abs(dx)){x0=null;return}mov=true;p.classList.add('arr')}p.style.transform='translate3d('+(x+dx)+'px,0,0)'});
  var fin=function(){if(x0===null)return;x0=null;p.classList.remove('arr');if(!mov)return;var w=li[i].offsetWidth;ir(Math.abs(dx)>Math.min(90,w*.15)?i+(dx<0?1:-1):i)};
  addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
  p.addEventListener('click',function(e){if(mov){e.preventDefault();e.stopPropagation();mov=false;return}if(bucle){var k=li.indexOf(e.target.closest('.pista>li'));if(k>-1&&k!==i)ir(k)}},true);
  p.addEventListener('dragstart',function(e){e.preventDefault()});
  var esp=false;c.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<8)return;e.preventDefault();if(esp)return;esp=true;setTimeout(function(){esp=false},450);ir(i+(e.deltaX>0?1:-1))},{passive:false});
  if('ResizeObserver'in window)new ResizeObserver(function(){ir(i,true)}).observe(vent.parentNode);ir(i,true);if(d.fonts)d.fonts.ready.then(function(){ir(i,true)});
});

/* créditos sobre la foto */
$$('button.capt').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});

/* desplegables */
$$('.desp button').forEach(function(b){var li=b.closest('li'),c=$('.cont',li);b.addEventListener('click',function(){var a=li.classList.toggle('abierto');b.setAttribute('aria-expanded',a);c.style.maxHeight=a?c.scrollHeight+'px':'0px'})});
addEventListener('resize',function(){$$('.desp .abierto .cont').forEach(function(c){c.style.maxHeight=c.firstElementChild.offsetHeight+'px'})});

/* filtros */
$$('[data-filtra]').forEach(function(g){var it=$$(g.dataset.filtra);$$('button',g).forEach(function(b){b.addEventListener('click',function(){$$('button',g).forEach(function(o){o.setAttribute('aria-pressed',o===b)});it.forEach(function(e){e.hidden=b.value!=='todo'&&e.dataset.g!==b.value})})})});

/* mapa */
$$('.mapa .m').forEach(function(m){var a=$('.a[data-p="'+m.dataset.p+'"]');['mouseenter','focusin'].forEach(function(v){m.addEventListener(v,function(){a&&a.classList.add('on')})});['mouseleave','focusout'].forEach(function(v){m.addEventListener(v,function(){a&&a.classList.remove('on')})})});

/* portada: precio en vivo */
var fh=$('#elige');if(fh){var ph=function(){$('.tot b',fh).textContent=usd(fh.arboles.value*PRECIO)};fh.addEventListener('change',ph);ph();
  fh.addEventListener('submit',function(e){e.preventDefault();guarda({pais:fh.pais.value,arboles:+fh.arboles.value,ritmo:fh.ritmo.value,para:fh.para.value});location.href='plantar.html'})}
var fp=$('#cierre');if(fp)fp.addEventListener('submit',function(e){e.preventDefault();var nom=fp.nombre.value.trim(),o={pais:fp.lugar.value};if(nom){o.nombre=nom;o.para='regalo'}guarda(o);location.href='plantar.html'});
$$('a[data-siembra]').forEach(function(a){a.addEventListener('click',function(){guarda(JSON.parse(a.dataset.siembra))})});

/* frase para encontrar país */
var fr=$('#frase');if(fr){var ff=function(){var n=0;$$('.frase .result li').forEach(function(l){var v=l.dataset.t===fr.tema.value||l.dataset.t==='todo';l.hidden=!v;if(v)n++;var a=$('a',l);a&&(a.dataset.siembra=JSON.stringify({pais:l.dataset.p,arboles:+fr.arboles.value,para:fr.para.value}))});$('.frase .result').scrollLeft=0};fr.addEventListener('change',ff);fr.addEventListener('submit',function(e){e.preventDefault()});ff()}

/* recorrido con foto fija */
var tx=$$('.reco .tx');if(tx.length&&'IntersectionObserver'in window){var fi=$$('.reco .fija img');var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var k=tx.indexOf(e.target);fi.forEach(function(m,j){m.classList.toggle('on',j===k)})}})},{rootMargin:'-50% 0px -50% 0px'});tx.forEach(function(t){ob.observe(t)})}

/* certificado de ejemplo */
$$('[data-cert]').forEach(function(f){var c=$(f.dataset.cert),de=$('.de',c),me=$('.me',c),d0=de.textContent,m0=me.textContent;f.addEventListener('input',function(){de.textContent=f.nombre.value.trim()?(f.dataset.pre||'')+f.nombre.value.trim():d0;me.textContent=f.mensaje.value.trim()||(f.nombre.value.trim()?'':m0)});
  if(f.dataset.ir!==undefined)f.addEventListener('submit',function(e){e.preventDefault();guarda({para:f.dataset.ir,nombre:f.nombre.value.trim(),mensaje:f.mensaje.value.trim()});location.href='plantar.html'})});

/* paso de siembra */
var pl=$('#siembra');if(pl){
  var q=new URLSearchParams(location.search),g=lee(),v=function(k,b){return q.get(k)||g[k]||b};
  var ps=pl.pais,arb=pl.arboles,paises=[].map.call(ps.options,function(o){return o.value});
  if(paises.indexOf(v('pais'))>-1)ps.value=v('pais');ps._pinta();
  arb.value=Math.max(MINIMO,Math.min(1000,parseInt(v('arboles',5),10)||MINIMO));
  var marca=function(n,x){var r=$('input[name='+n+'][value="'+x+'"]',pl);if(r)r.checked=true};marca('ritmo',v('ritmo','una'));marca('para',v('para','mi'));
  pl.nombre.value=g.nombre||'';pl.mensaje.value=g.mensaje||'';
  var fotos=$$('.corta .foto'),silus=$$('.corta .silu'),tit=$('#lugar');
  var act=function(){var p=ps.value,k=Math.max(MINIMO,Math.min(1000,parseInt(arb.value,10)||MINIMO)),s=k*PRECIO,i=Math.round(s*IVA*100)/100,para=pl.para.value,mes=pl.ritmo.value==='mes';
    $('#s-n').textContent=k+' árboles × $7';$('#s-s').textContent=usd(s);$('#s-i').textContent=usd(i);$('#s-t').textContent=usd(Math.round((s+i)*100)/100);$('#s-m').hidden=!mes;
    $('#s-p').textContent=p;tit.textContent=p==='Donde más se necesite'?'Donde más se necesite.':'Plantar en '+p+'.';
    var hay=false;fotos.forEach(function(f){var on=f.dataset.p===p;if(on){hay=true;var m=$('img',f);if(m&&m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src')}}f.classList.toggle('sale',!on)});silus.forEach(function(f){f.hidden=hay||f.dataset.p!==p});
    $('#dedic').hidden=para==='mi';$('#l-n').textContent=para==='memoria'?'¿A quién recuerdas?':'¿Para quién es?';
    $('.menos',pl).disabled=k<=MINIMO;$$('.chip',pl).forEach(function(c){c.setAttribute('aria-pressed',+c.value===k)});
    guarda({pais:p,arboles:k,ritmo:pl.ritmo.value,para:para,nombre:pl.nombre.value.trim(),mensaje:pl.mensaje.value.trim()})};
  $('.menos',pl).addEventListener('click',function(){arb.value=Math.max(MINIMO,(+arb.value||MINIMO)-1);act()});$('.mases',pl).addEventListener('click',function(){arb.value=Math.min(1000,(+arb.value||MINIMO)+1);act()});
  $$('.chip',pl).forEach(function(c){c.addEventListener('click',function(){arb.value=c.value;act()})});
  pl.addEventListener('change',act);pl.addEventListener('input',function(e){if(e.target!==arb||+arb.value>=MINIMO)act()});
  arb.addEventListener('blur',function(){arb.value=Math.max(MINIMO,Math.min(1000,parseInt(arb.value,10)||MINIMO));act()});
  pl.addEventListener('submit',function(e){e.preventDefault();var c=pl.nombre.closest('.campo'),falta=pl.para.value!=='mi'&&!pl.nombre.value.trim();c.classList.toggle('mal',falta);pl.nombre.setAttribute('aria-invalid',falta);if(falta){pl.nombre.focus();return}
    act();var o=lee(),r=[['Lugar',o.pais],['Árboles',o.arboles],['Ritmo',o.ritmo==='mes'?'Cada mes':'Una vez'],['Total con IVA',$('#s-t').textContent]];if(o.para!=='mi'){r.push([o.para==='memoria'?'En memoria de':'Para',o.nombre]);if(o.mensaje)r.push(['Mensaje',o.mensaje])}
    var dl=$('#listo dl');dl.textContent='';r.forEach(function(z){var w=d.createElement('div'),a=d.createElement('dt'),b=d.createElement('dd');a.textContent=z[0];b.textContent=z[1];b.style.overflowWrap='anywhere';w.appendChild(a);w.appendChild(b);dl.appendChild(w)});
    $('#paso').hidden=true;$('#listo').hidden=false;scrollTo(0,0);$('#listo h2').focus({preventScroll:true})});
  $('#vuelve').addEventListener('click',function(){$('#listo').hidden=true;$('#paso').hidden=false;scrollTo(0,0)});
  pl.nombre.addEventListener('input',function(){pl.nombre.closest('.campo').classList.remove('mal');pl.nombre.removeAttribute('aria-invalid')});act()}

/* formulario de empresas: en esta vista previa no se envía nada */
var fe=$('#f-empresas');if(fe){fe.noValidate=true;
  var ok=function(i){var s=i.value.trim();return i.type==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s):!i.required||!!s};
  var rev=function(i){var b=ok(i);i.closest('.campo').classList.toggle('mal',!b);i.setAttribute('aria-invalid',!b);return b};
  $$('input[required]',fe).forEach(function(i){i.addEventListener('blur',function(){if(i.value)rev(i)});i.addEventListener('input',function(){if(i.closest('.mal'))rev(i)})});
  fe.addEventListener('submit',function(e){e.preventDefault();var m=$$('input[required]',fe).filter(function(i){return!rev(i)});if(m.length){m[0].focus();return}$('#con-form').hidden=true;var g=$('#gracias');g.hidden=false;g.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});$('h2',g).focus({preventScroll:true})})}
})();
