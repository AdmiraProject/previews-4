/* Verdant 4: movimiento y componentes compartidos */
(function(){
var d=document,h=d.documentElement,W=window,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,wide=matchMedia('(min-width:1024px)');
var clamp=function(v,a,b){return v<a?a:v>b?b:v},V4=W.V4={calm:calm,wide:wide,clamp:clamp},ticks=[];
/* un solo ciclo de cuadro; cada funcion recibe (scrollY, alto, dt) */
var last=0,run=function(t){var dt=Math.min(.05,(t-last)/1000||.016);last=t;var y=W.scrollY,v=innerHeight;for(var i=0;i<ticks.length;i++)ticks[i](y,v,dt);requestAnimationFrame(run)};
V4.tick=function(f){ticks.push(f)};
/* seguimiento suave de un valor, s = segundos de retraso */
V4.lag=function(c,t,s,dt){var n=c+(t-c)*(1-Math.exp(-dt*4/s));return Math.abs(t-n)<1e-4?t:n};

/* ---------- desplazamiento suave de rueda (.5s) ---------- */
if(fine&&!calm){var from=0,to=0,t0=0,on=false;
 addEventListener('wheel',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||h.classList.contains('vd-lock')||d.body.classList.contains('vd-lock')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  for(var n=e.target;n&&n!==d.body&&n.nodeType===1;n=n.parentElement){if(n.matches('.vd-stage.is-zoom,dialog,[data-scroll]'))return;var o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1)return}
  e.preventDefault();var k=e.deltaMode===1?18:e.deltaMode===2?innerHeight:1;if(!on)to=W.scrollY;to=clamp(to+e.deltaY*k,0,h.scrollHeight-innerHeight);from=W.scrollY;t0=performance.now();on=true},{passive:false});
 addEventListener('keydown',function(){on=false});addEventListener('mousedown',function(){on=false});
 ticks.push(function(){if(!on)return;var p=Math.min(1,(performance.now()-t0)/500);W.scrollTo({top:from+(to-from)*(1-Math.pow(1-p,3)),behavior:'instant'});if(p===1)on=false})}
d.addEventListener('click',function(e){var a=e.target.closest('a[href*="#"]');if(!a||a.hash.length<2||a.pathname!==location.pathname||e.defaultPrevented)return;var t=d.getElementById(a.hash.slice(1));if(!t)return;e.preventDefault();history.pushState(null,'',a.hash);t.scrollIntoView({behavior:calm?'instant':'smooth'});if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus({preventScroll:true})});

/* ---------- entradas ---------- */
function show(el){el.classList.add('in')}
function watch(sel,pct){var l=$$(sel);if(calm||!('IntersectionObserver'in W)){l.forEach(show);return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -'+pct+'% 0px'});l.forEach(function(e){io.observe(e)})}
V4.watch=watch;watch('.rv',15);watch('.sw',20);watch('.clip',12);
addEventListener('beforeprint',function(){$$('.rv,.sw,.clip').forEach(show)});
/* al llegar al final se muestra lo que quede */
ticks.push(function(y,v){if(y+v>h.scrollHeight-4)$$('.rv:not(.in),.sw:not(.in),.clip:not(.in)').forEach(show)});

/* ---------- cabecera, pestanas, riel ---------- */
var hd=$('.hd'),top=$('#inicio')||null,tb=$('.tabs3'),rail=$('.rail i');
ticks.push(function(y,v){var past=top?top.getBoundingClientRect().bottom<=hd.offsetHeight:y>24;hd.classList.toggle('on',past);
 tb.classList.toggle('hid',top?top.getBoundingClientRect().bottom>0:false);
 if(rail&&!calm&&wide.matches)rail.style.transform='translateY('+(y/Math.max(1,h.scrollHeight-v)*(v-rail.offsetHeight))+'px)'});
$$('.dd').forEach(function(x){x.addEventListener('keydown',function(e){if(e.key==='Escape'){x.classList.add('shut');$('.nl',x).focus()}});x.addEventListener('focusout',function(e){if(!x.contains(e.relatedTarget))x.classList.remove('shut')});x.addEventListener('mouseenter',function(){x.classList.remove('shut')});
 $('.nl',x).addEventListener('click',function(e){if(!fine&&!x.classList.contains('show')){e.preventDefault();$$('.dd.show').forEach(function(o){o.classList.remove('show')});x.classList.add('show')}})});
d.addEventListener('click',function(e){if(!e.target.closest('.dd'))$$('.dd.show').forEach(function(o){o.classList.remove('show')})});
var bur=$('.bur');function menu(o){hd.classList.toggle('open',o);bur.setAttribute('aria-expanded',o);bur.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
bur.addEventListener('click',function(){menu(!hd.classList.contains('open'))});addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('open')){menu(false);bur.focus()}});
$('.mob').addEventListener('click',function(e){if(e.target.closest('a,.btn'))menu(false)});wide.addEventListener('change',function(){menu(false)});

/* ---------- desplazamiento interno de imagen ---------- */
var pars=$$('.par');if(!calm)pars.forEach(function(p){var b=p.parentElement;ticks.push(function(y,v){var r=b.getBoundingClientRect();if(r.bottom<0||r.top>v)return;p.style.transform='translateY('+((v-r.top)/(v+r.height)*14-7)/1.28+'%)'})});

/* ---------- pestanas ---------- */
function setTab(w,i,f){var b=$$('[role=tab]',w),p=$$('[role=tabpanel]',w);b.forEach(function(x,k){x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1});p.forEach(function(x,k){x.hidden=k!==i;x.classList.toggle('pf',k===i)});if(f)b[i].focus();w.dispatchEvent(new CustomEvent('tab',{detail:i}))}
V4.setTab=setTab;
$$('[data-tabs]').forEach(function(w){$$('[role=tab]',w).forEach(function(b,i,l){b.addEventListener('click',function(){setTab(w,i)});b.addEventListener('keydown',function(e){var n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:l.length-1}[e.key];if(n==null)return;e.preventDefault();setTab(w,(n+l.length)%l.length,true)})})});
/* ---------- galeria con miniaturas ---------- */
$$('[data-gal]').forEach(function(g){var im=$$('.m>img,.m>video',g),b=$$('.gth button',g),c=$('.cap',g),r=$('.m>.ref',g);b.forEach(function(x,i){x.addEventListener('click',function(){im.forEach(function(e,k){e.classList.toggle('on',k===i)});b.forEach(function(e,k){e.classList.toggle('on',k===i)});c.textContent=x.dataset.cap;r.hidden=!x.hasAttribute('data-r')})})});
$$('.pl').forEach(function(l){l.addEventListener('click',function(e){var b=e.target.closest('button');if(b)$$('button',l).forEach(function(x){x.classList.toggle('on',x===b)})})});

/* ---------- formulario: valida y pasa a WhatsApp ---------- */
$$('[data-form]').forEach(function(f){function er(n,m){var i=f.elements[n],w=i.closest('.fd,.ck'),o=$('.err',w.classList.contains('ck')?w.parentElement:w);if(o)o.remove();w.classList.toggle('bad',!!m);if(m){i.setAttribute('aria-invalid','true');var s=d.createElement('div');s.className='err';s.setAttribute('role','alert');s.textContent=m;w.classList.contains('ck')?w.after(s):w.appendChild(s)}else i.removeAttribute('aria-invalid');return!!m}
 f.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid'))er(e.target.name,'')});
 f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return f.elements[n]?f.elements[n].value.trim():''},tel=v('tel').replace(/\D/g,'').replace(/^52(?=\d{10}$)/,''),bad=[];
  if(er('nombre',v('nombre').length<2?'Escribe tu nombre.':''))bad.push('nombre');if(er('tel',tel.length!==10?'Escribe un teléfono de 10 dígitos.':''))bad.push('tel');if(er('correo',v('correo')&&!/^\S+@\S+\.\S{2,}$/.test(v('correo'))?'Revisa tu correo.':''))bad.push('correo');if(er('aviso',f.elements.aviso.checked?'':'Acepta el Aviso de privacidad para continuar.'))bad.push('aviso');
  if(bad.length){f.elements[bad[0]].focus();return}
  var t='Hola, soy '+v('nombre')+'. Quiero información de Verdant Residencial.'+(v('tema')?' Me interesa: '+v('tema')+'.':'')+(v('msg')?' '+v('msg').replace(/([^.!?…])$/,'$1.'):'')+' Mi teléfono es '+tel+'.'+(v('correo')?' Mi correo es '+v('correo')+'.':''),u='https://wa.me/524291522866?text='+encodeURIComponent(t);
  var o=d.createElement('div');o.className='fm-ok pf';o.tabIndex=-1;o.innerHTML='<h3>Falta un paso</h3><p>Tu mensaje está listo. Envíalo en WhatsApp para que un asesor te responda.</p><a class="btn btn--fill" target="_blank" rel="noopener"><svg class="st" aria-hidden="true"><rect pathLength="1"/></svg><span>Abrir WhatsApp</span></a>';$('a',o).href=u;f.replaceWith(o);o.focus()})});
requestAnimationFrame(run);
})();
