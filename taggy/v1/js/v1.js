(function(){
var T=window.TAGGY,D=document,$=function(s,e){return (e||D).querySelector(s)},$$=function(s,e){return [].slice.call((e||D).querySelectorAll(s))};
var mx=function(n){return '$'+Math.round(n).toLocaleString('en-US')},K='taggy-carrito';
var wa=function(t){return 'https://wa.me/'+T.wa+'?text='+encodeURIComponent(t)};
var esc=function(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7.500 2.800v5.700c0 4.600-3.200 7.900-7.500 9.500-4.300-1.600-7.500-4.900-7.500-9.500V5.800z"/></svg>';
/* precio de equipo: una sola regla para fichas, carrito, estimador y mensaje */
var DS=function(q){return q>=20?20:q>=15?15:q>=10?10:q>=5?5:0},EQ=function(p,q){return Math.round(p*q*(100-DS(q))/100)};
var UN=function(k,q){return k==='sticker'?(q===1?'sticker':'stickers'):(q===1?'tarjeta':'tarjetas')};
var NM=function(k,i){var p=T.p[k];return p.n+(p.v.length>1?' '+p.v[i].n:'')};
var QU=function(k,i,q){return 'empresas.html?modelo='+k+':'+i+'&cantidad='+q+'#cotizar'};
/* WhatsApp: el numero vive en datos.js */
$$('[data-wa]').forEach(function(a){a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
/* menu */
var nav=$('.nav'),dds=$$('[data-dd]'),mq=matchMedia('(max-width:991px)');
function dd(b,on){dds.forEach(function(x){var o=x===b&&on;x.setAttribute('aria-expanded',o);$('#'+x.getAttribute('aria-controls')).classList.toggle('on',o)})}
dds.forEach(function(b){var li=b.parentNode,t;
 b.addEventListener('click',function(e){var fromKey=e.detail===0;dd(b,mq.matches||fromKey?b.getAttribute('aria-expanded')!=='true':true)});
 li.addEventListener('mouseenter',function(){if(!mq.matches){clearTimeout(t);dd(b,true)}});
 li.addEventListener('mouseleave',function(){if(!mq.matches)t=setTimeout(function(){if(b.getAttribute('aria-expanded')==='true')dd(null)},220)})});
var bg=$('.burger');
function menu(o){nav.classList.toggle('op',o);bg.setAttribute('aria-expanded',o);D.documentElement.style.overflow=o?'hidden':'';if(!o)dd(null)}
bg.addEventListener('click',function(){menu(!nav.classList.contains('op'))});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu(false);dd(null)})});
D.addEventListener('click',function(e){if(!e.target.closest('.nav'))dd(null)});
nav.addEventListener('focusout',function(e){if(!mq.matches&&e.relatedTarget&&!nav.contains(e.relatedTarget))dd(null)});
mq.addEventListener('change',function(){menu(false)});
/* boton fijo en celular */
var st=$('[data-stick]');if(st){var fs=function(){st.classList.toggle('on',scrollY>340&&scrollY+innerHeight<D.documentElement.scrollHeight-900)};addEventListener('scroll',fs,{passive:true});fs()}
/* carrito */
function get(){try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return []}}
function set(c){try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}draw()}
function V(i){var p=T.p[i.k];return p&&p.v.filter(function(v){return v.id===i.id})[0]}
function clean(){return get().filter(function(i){return V(i)&&i.q>0})}
function total(c){return c.reduce(function(s,i){return s+V(i).p*i.q},0)}
function add(k,id,q,x){var c=clean(),h=JSON.stringify(x||{}),f=c.filter(function(i){return i.id===id&&JSON.stringify(i.x||{})===h})[0];if(f)f.q=Math.min(99,f.q+q);else c.push({k:k,id:id,q:q,x:x||{}});set(c);drawer(true)}
function li(i,n){var p=T.p[i.k],v=V(i),x=i.x||{},d=[p.v.length>1?v.n:'',x.nombre,x.puesto,x.logo?'Logo: '+x.logo:''].filter(Boolean).map(esc).join(' · '),im=v.img||p.img;
 return '<div class="li"><div class="im"'+(im?'':' style="background:var(--pink)"')+'>'+(im?'<img src="'+T.img+im+'" alt="">':X.replace('<svg','<svg style="width:2.600rem"'))+'</div><div><b>'+p.n+'</b>'+(d?'<small>'+d+'</small>':'')+'<div class="qty"><button data-d="-1" data-n="'+n+'" aria-label="Quitar una">−</button><span aria-live="polite">'+i.q+'</span><button data-d="1" data-n="'+n+'" aria-label="Agregar una">+</button></div></div><div class="pr">'+mx(v.p*i.q)+'<button data-del="'+n+'">Quitar</button></div></div>'}
function ship(t){return t>T.envioGratis?'Envío gratis':'Te faltan '+mx(T.envioGratis-t+1)+' para el envío gratis'}
function cq(c){var t=c.filter(function(i){return i.k!=='seguro'}),n=t.reduce(function(s,i){return s+i.q},0);if(t.length&&t.every(function(i){return i.id===t[0].id}))return QU(t[0].k,T.p[t[0].k].v.indexOf(V(t[0])),n);return 'empresas.html?modelo=varios&cantidad='+n+'#cotizar'}
function sum(c,btn){var t=total(c),n=c.reduce(function(s,i){return s+(i.k==='seguro'?0:i.q)},0);
 return '<div class="rw"><span>Subtotal</span><span>'+mx(t)+'</span></div><div class="rw mute"><span>'+ship(t)+'</span></div>'+(n>=5?'<p class="b3 eqp"><b>Con '+n+' piezas tienes '+DS(n)+'% menos: '+mx(c.reduce(function(s,i){return s+(i.k==='seguro'?0:V(i).p*i.q)},0)*(100-DS(n))/100)+'.</b> El descuento se aplica en tu cotización. Aquí se cobra el precio normal. <a class="tl" href="'+cq(c)+'">Pedir cotización</a></p>':'')+(btn||'')}
var VAC='<div class="empty"><img src="'+T.img+'f-one.webp" alt="" style="width:9rem"><p class="b1">Tu carrito está vacío.</p><a class="b pri" href="tarjetas.html">Elige tu Taggy</a></div>';
function draw(){var c=clean(),n=c.reduce(function(s,i){return s+i.q},0);
 $$('[data-count]').forEach(function(b){b.textContent=n;b.hidden=!n});
 var its=$('[data-its]');its.innerHTML=c.length?c.map(li).join(''):VAC;
 $('[data-dft]').innerHTML=c.length?'<div class="sum" style="position:static;margin-top:1rem">'+sum(c,'<a class="b pri" href="checkout.html">Finalizar compra</a><a class="tl tc" href="carrito.html">Ver carrito</a>')+'</div>':'';
 var pg=$('[data-cartpage]');if(pg){var seg=c.some(function(i){return i.k==='seguro'});
  pg.innerHTML=c.length?'<div class="kg"><div>'+c.map(li).join('')+(seg?'':'<div class="seg">'+X+'<p class="b2">Si la pierdes, te la roban o se daña, el seguro la repone durante 1 año.</p><button class="b ink sm" data-add="seguro">Agregar · $499</button></div>')+'</div><div class="sum">'+sum(c,'<div class="rw tt"><span>Total</span><span>'+mx(total(c))+'</span></div><a class="b pri" href="checkout.html">Finalizar compra</a>'+(ship(total(c))==='Envío gratis'?'':'<p class="b3 mute">El envío se calcula en el pago.</p>'))+'</div></div>':VAC}
 var s=$('[data-sum]');if(s)s.innerHTML=c.length?c.map(function(i){return '<div class="rw"><span>'+T.p[i.k].n+(T.p[i.k].v.length>1?' '+V(i).n:'')+' × '+i.q+'</span><span>'+mx(V(i).p*i.q)+'</span></div>'}).join('')+sum(c,'<div class="rw tt"><span>Total</span><span>'+mx(total(c))+'</span></div>'):VAC}
D.addEventListener('click',function(e){var t=e.target.closest('[data-d],[data-del],[data-add]');if(!t)return;var c=clean();
 if(t.dataset.d){var i=c[t.dataset.n];i.q+=+t.dataset.d;if(i.q<1)c.splice(t.dataset.n,1);var w=t.closest('[data-dr]')?'[data-dr]':'[data-cartpage]',a='[data-n="'+t.dataset.n+'"][data-d="'+t.dataset.d+'"]';set(c);var r=$(w+' '+a);if(r)r.focus()}
 else if(t.dataset.del){c.splice(t.dataset.del,1);set(c)}
 else{var k=t.dataset.add,p=T.p[k],cd=t.closest('[data-prod]'),s=cd&&$('[data-sw][aria-pressed=true]',cd),v=p.v[s?+s.dataset.sw:0];add(k,v.id,1)}});
var dr=$('[data-dr]'),ov=$('[data-ov]'),last;
function drawer(o){if(o){last=D.activeElement;dr.inert=false}dr.classList.toggle('on',o);ov.classList.toggle('on',o);D.documentElement.style.overflow=o?'hidden':'';if(o)setTimeout(function(){$('[data-close]').focus()},60);else{dr.inert=true;if(last&&last.isConnected)last.focus()}}
$('[data-close]').addEventListener('click',function(){drawer(false)});ov.addEventListener('click',function(){drawer(false)});
$$('[data-cartopen]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();menu(false);drawer(true)})});
D.addEventListener('keydown',function(e){if(e.key==='Escape'){if(dr.classList.contains('on'))drawer(false);var op=$('[data-dd][aria-expanded=true]');if(op){dd(null);op.focus()}else if(nav.classList.contains('op')){menu(false);bg.focus()}}
 if(e.key==='Tab'&&dr.classList.contains('on')){var f=$$('button,a[href]',dr);if(!f.length)return;if(e.shiftKey&&D.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&D.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
/* colores en las tarjetas de producto */
$$('[data-prod]').forEach(function(c){var p=T.p[c.dataset.prod];$$('[data-sw]',c).forEach(function(s){s.addEventListener('click',function(){$$('[data-sw]',c).forEach(function(x){x.setAttribute('aria-pressed',x===s)});var v=p.v[+s.dataset.sw];$('.md img',c).src=T.img+v.img.replace(/^(k-)?f-std/,'$1c-std');$('[data-price]',c).textContent=mx(v.p)})})});
/* ficha de producto */
var pd=$('[data-pdp]');if(pd){var k=pd.dataset.pdp,p=T.p[k],cur=0,qi=$('[data-qty]'),main=$('[data-main]'),x={},url;
 var upd=function(){var v=p.v[cur],q=Math.max(1,Math.min(99,parseInt(qi.value,10)||1));$('[data-price]',pd).textContent=mx(v.p);$('[data-tot]').textContent=mx(v.p*q);var n=$('[data-vname]');if(n)n.textContent=v.n;
  var w=$('[data-was]');w.innerHTML=k==='standard'&&v.p===629?'<s>$799</s>':'';
  $('[data-direct]').href=p.url+(p.v.length>1?'?variant='+v.id:'');
  var d=DS(q),tm=$('[data-team]'),dc=$('[data-direct]');tm.hidden=!d;dc.hidden=!!d;$('[data-atc]').classList.toggle('out',!!d);tm.href=QU(k,cur,q);$('[data-tq]').href=q>1?tm.href:'empresas.html#cotizar';if(d)tm.textContent='Cotizar '+q+' con '+d+'% menos · '+mx(EQ(v.p,q));
  $$('[data-q]').forEach(function(b){var a=+b.dataset.q;b.setAttribute('aria-pressed',q>=a&&(q<a+5||a===20))})};
 var show=function(h,n){main.innerHTML=h+(n?'<span class="n">'+n+'/'+T.gal[k].length+'</span>':'')};
 var th=$$('[data-th]');th.forEach(function(b){b.addEventListener('click',function(){th.forEach(function(y){y.setAttribute('aria-current',y===b)});var g=T.gal[k][+b.dataset.th];show(g[0]==='vid'?'<video class="cov" style="width:100%;height:100%;object-fit:cover" src="'+T.img+g[1]+'.mp4" poster="'+T.img+g[1]+'.jpg" muted loop playsinline autoplay></video>':'<img class="'+g[0]+'" src="'+T.img+g[1]+'" alt="'+p.n+'">',+b.dataset.th+1)})});
 $$('[data-sw]',pd).forEach(function(s){s.addEventListener('click',function(){cur=+s.dataset.sw;$$('[data-sw]',pd).forEach(function(y){y.setAttribute('aria-pressed',y===s)});var f=p.v[cur].img.replace(/^(k-)?f-std/,'$1c-std');show('<img class="'+(f[0]==='p'?'cov':'ob')+'" src="'+T.img+f+'" alt="'+p.n+' '+p.v[cur].n+'">');th.forEach(function(y){y.setAttribute('aria-current','false')});upd()})});
 $('[data-m]').addEventListener('click',function(){qi.value=Math.max(1,(+qi.value||1)-1);upd()});$('[data-p]').addEventListener('click',function(){qi.value=Math.min(99,(+qi.value||1)+1);upd()});
 qi.addEventListener('input',upd);qi.addEventListener('blur',function(){qi.value=Math.max(1,Math.min(99,parseInt(qi.value,10)||1));upd()});
 $$('[data-q]').forEach(function(b){b.addEventListener('click',function(){qi.value=b.dataset.q;upd()})});
 var fr=$('[data-front]'),pn=$('[data-pn]'),pp=$('[data-pp]'),bgc='#ff6552';
 var front=function(){if(!fr)return;var r=parseInt(bgc.slice(1,3),16),g=parseInt(bgc.slice(3,5),16),b=parseInt(bgc.slice(5),16),lt=(r*299+g*587+b*114)/1000>120;$$('.pv>div').forEach(function(e){e.style.setProperty('--c',bgc)});fr.style.setProperty('--tc',lt?'#1f1511':'#fffdfa');var nm=pn.value.trim(),pu=pp.value.trim();
  if(!url&&!nm&&!pu)return;fr.innerHTML=(url?'<img class="lgx" alt="Tu logo" src="'+url+'">':'')+(nm||pu?'<span style="position:absolute;left:7%;bottom:9%;font-size:.85rem;line-height:1.25;max-width:86%;overflow-wrap:anywhere"><strong>'+esc(nm)+'</strong><br>'+esc(pu)+'</span>':'')};
 if(pn){pn.addEventListener('input',front);pp.addEventListener('input',front)}
 var cb=$('[data-bg]');if(cb)cb.addEventListener('input',function(){bgc=cb.value;$('[data-dot]').style.background=bgc;front()});
 $('[data-atc]').addEventListener('click',function(){qi.blur();x={};if(pn&&pn.value.trim())x.nombre=pn.value.trim();if(pp&&pp.value.trim())x.puesto=pp.value.trim();var u=$('[data-up]',pd);if(u&&u.files[0])x.logo=u.files[0].name;if(cb&&cb.value!=='#ff6552')x.fondo=cb.value;add(k,p.v[cur].id,Math.max(1,parseInt(qi.value,10)||1),x)});
 var up0=$('[data-up]',pd);if(up0&&fr)up0.addEventListener('change',function(){var f=up0.files[0];if(url)URL.revokeObjectURL(url);url=f&&/^image\//.test(f.type)?URL.createObjectURL(f):null;front()});
 upd()}
$$('[data-up]').forEach(function(u){var s=$('[data-fname]',u.parentNode),o=s.textContent;u.addEventListener('change',function(){var n=u.files[0]?u.files[0].name:o;s.textContent=n.length>24?n.slice(0,14)+'…'+n.slice(-8):n})});
/* carruseles */
$$('[data-trk]').forEach(function(t){var r=t.closest('section'),step=function(){var c=t.children;return c.length>1?c[1].offsetLeft-c[0].offsetLeft:t.clientWidth},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 var go=function(d){var mxs=t.scrollWidth-t.clientWidth,n=t.scrollLeft+d*step();if(d>0&&t.scrollLeft>=mxs-8)n=0;if(d<0&&t.scrollLeft<=8)n=mxs;n=Math.max(0,Math.min(mxs,n));if(rm){t.scrollLeft=n;return}var a=t.scrollLeft,t0=0,id=t._id=(t._id||0)+1;t.style.scrollSnapType='none';requestAnimationFrame(function f(x){if(id!==t._id)return;t0=t0||x;var k=Math.min(1,(x-t0)/400);t.scrollTo({left:a+(n-a)*(1-Math.pow(1-k,4)),behavior:'instant'});k<1?requestAnimationFrame(f):t.style.scrollSnapType=''})};
 $('[data-pv]',r).addEventListener('click',function(){go(-1)});$('[data-nx]',r).addEventListener('click',function(){go(1)});
 t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
 if(t.dataset.start)requestAnimationFrame(function(){t.scrollTo({left:step()*+t.dataset.start,behavior:'instant'})});
 var dn=0,sx,sl,mv;t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=1;mv=0;t._id=(t._id||0)+1;sx=e.clientX;sl=t.scrollLeft});addEventListener('pointermove',function(e){if(!dn)return;var d=e.clientX-sx;if(Math.abs(d)>6){mv=1;t.style.scrollSnapType='none';t.scrollLeft=sl-d}});addEventListener('pointerup',function(){if(!dn)return;dn=0;if(mv){var s=step();t.scrollTo({left:Math.round(t.scrollLeft/s)*s,behavior:'smooth'});setTimeout(function(){t.style.scrollSnapType=''},420)}});t.addEventListener('click',function(e){if(mv){e.preventDefault();mv=0}},true);t.addEventListener('dragstart',function(e){e.preventDefault()})});
/* preguntas: temas y altura animada */
var tb=$$('[data-tab]');tb.forEach(function(b,i){b.addEventListener('click',function(){tb.forEach(function(y){y.setAttribute('aria-selected',y===b)});$$('.q').forEach(function(q){q.hidden=!!b.dataset.tab&&q.dataset.t!==b.dataset.tab})});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=tb[(i+d+tb.length)%tb.length];n.focus();n.click()}})});
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('details.q,details.ac').forEach(function(d){var s=$('summary',d),a=s.nextElementSibling;s.addEventListener('click',function(e){if(rm||!a.animate)return;e.preventDefault();var o=!d.open;if(o)d.open=true;var h=a.offsetHeight;a.style.overflow='hidden';if(!o)d.classList.add('cl');var an=a.animate(o?[{height:0,paddingTop:0,paddingBottom:0},{height:h+'px'}]:[{height:h+'px'},{height:0,paddingTop:0,paddingBottom:0}],{duration:350,easing:'ease'});an.onfinish=function(){a.style.overflow='';if(!o){d.open=false;d.classList.remove('cl')}}})});
/* barra en celular: se esconde al bajar y vuelve al subir */
var nv=$('header.nav'),ny=scrollY;if(nv)addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-ny)<6)return;nv.classList.toggle('sube',y>ny&&y>80&&!D.querySelector('.nav [aria-expanded=true]')&&!nv.contains(D.activeElement));ny=y},{passive:true});
/* video solo cuando se ve */
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(v.tagName==='VIDEO'){if(e.isIntersecting){if(!rm){var q=v.play();if(q)q.catch(function(){})}}else v.pause()}else if(e.isIntersecting)v.classList.add('on')})},{threshold:.15});$$('main video,[data-in]').forEach(function(v){if(rm&&v.pause){v.removeAttribute('autoplay');v.pause()}io.observe(v)})}
/* calculadora de equipos */
var cc=$('[data-calc]');if(cc){var r=$('input',cc),s=$('select',cc),fm=$('[data-form=cotizacion]'),fq=fm.elements.cantidad,ms=fm.elements.modelo,fe=$('[data-qe]'),Q=10;
 var pt=function(){var a=s.value.split(':'),p=T.p[a[0]].v[+a[1]].p,d=DS(Q);$('[data-cq]',cc).textContent=Q;$('[data-cd]',cc).textContent=UN(a[0],Q)+', '+(d?d+'% menos':'precio normal');$('[data-ct]',cc).textContent=mx(EQ(p,Q));
  var w=ms.value==='varios',n=parseInt(fq.value,10)||0;fe.hidden=!n;if(n)fe.textContent=w?(DS(n)?DS(n)+'% menos por '+n+' piezas. El total depende de los modelos.':'Desde 5 piezas tienes descuento.'):'Estimado: '+(DS(n)?DS(n)+'% menos, ':'')+mx(EQ(p,n))+' sin envío.'};
 r.addEventListener('input',function(){Q=+r.value;fq.value=Q;fq.dispatchEvent(new Event('input'));pt()});
 s.addEventListener('change',function(){ms.value=s.value;if(!fq.value)fq.value=Q;pt()});
 ms.addEventListener('change',function(){if(ms.value!=='varios')s.value=ms.value;pt()});
 fq.addEventListener('input',function(){var n=parseInt(fq.value,10);if(n>0){Q=n;if(+r.value!==n)r.value=n}pt()});
 var us=new URLSearchParams(location.search),um=us.get('modelo'),uq=parseInt(us.get('cantidad'),10);
 if(um&&[].some.call(ms.options,function(o){return o.value===um})){ms.value=um;if(um!=='varios')s.value=um}
 if(uq>0&&uq<=9999){Q=uq;fq.value=uq;r.value=uq}pt()}
/* formularios */
var MSG={nombre:'Escribe tu nombre.',empresa:'Escribe el nombre de tu empresa.',telefono:'Escribe un teléfono de 10 dígitos.',correo:'Escribe un correo válido.',cantidad:'Dinos cuántas tarjetas necesitas.',mensaje:'Escribe tu mensaje.',pedido:'Escribe tu número de pedido.',rfc:'El RFC tiene 12 o 13 caracteres.',razon:'Escribe el nombre o la razón social.',cp:'Son 5 dígitos.',uso:'Elige el uso de CFDI.'};
function ok(i){var v=i.value.trim();if(!i.required&&!v)return true;if(!v)return false;if(i.name==='telefono')return /^\d{10}$/.test(v.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,''));if(i.name==='correo')return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);if(i.name==='rfc')return /^[A-Za-zÑñ&]{3,4}\d{6}[A-Za-z0-9]{3}$/.test(v);if(i.name==='cp')return /^\d{5}$/.test(v);if(i.name==='cantidad')return +v>=1;return true}
$$('[data-form]').forEach(function(fm){var ins=$$('input:not([type=file]),select,textarea',fm);
 var mark=function(i){var g=ok(i),e=i.parentNode.querySelector('.er');i.setAttribute('aria-invalid',!g);if(e)e.textContent=g?'':MSG[i.name]||'Revisa este dato.';return g};
 ins.forEach(function(i){i.addEventListener('input',function(){if(i.getAttribute('aria-invalid')==='true')mark(i)})});
 fm.addEventListener('submit',function(e){e.preventDefault();var bad=ins.filter(function(i){return !mark(i)});if(bad.length){bad[0].focus();return}
  var g=function(n){var i=fm.elements[n];return i?i.value.trim():''},t=fm.dataset.form,m;
  if(t==='pedido'){if(!clean().length){location.href='carrito.html';return}location.href='gracias.html#pedido';return}
  if(t==='cotizacion'){var qa=g('modelo').split(':'),qn=+g('cantidad'),qv=g('modelo')==='varios',ln=qv?clean().filter(function(i){return i.k!=='seguro'}):[];
   m='Hola, soy '+g('nombre')+' de '+g('empresa')+'. Quiero cotizar '+qn+' '+(qv?'piezas de varios modelos':NM(qa[0],+qa[1]))+(g('fecha')?' para el '+g('fecha').split('-').reverse().join('/'):'')+'.'+(ln.length?'\n'+ln.map(function(i){return '- '+i.q+' '+NM(i.k,T.p[i.k].v.indexOf(V(i)))}).join('\n'):'')+(qv?(DS(qn)?'\nDescuento por cantidad: '+DS(qn)+'%.':''):'\nEstimado en la página: '+(DS(qn)?DS(qn)+'% menos, ':'')+mx(EQ(T.p[qa[0]].v[+qa[1]].p,qn))+' sin envío.')+'\nWhatsApp: '+g('telefono')+'\nCorreo: '+g('correo')+(fm.elements.logo&&fm.elements.logo.files[0]?'\nTe mando mi logo por aquí.':'')}
  if(t==='contacto')m='Hola, soy '+g('nombre')+'. '+g('mensaje')+'\nWhatsApp: '+g('telefono')+'\nCorreo: '+g('correo');
  if(t==='factura')m='Hola, soy '+g('nombre')+'. Necesito la factura del pedido '+g('pedido')+'.\nRFC: '+g('rfc').toUpperCase()+'\nRazón social: '+g('razon')+'\nCódigo postal: '+g('cp')+'\nUso de CFDI: '+g('uso')+'\nCorreo: '+g('correo')+'\nWhatsApp: '+g('telefono');
  var w=window.open(wa(m),'_blank');if(w)w.opener=null;location.href='gracias.html#'+t})});
/* gracias */
var gr=$('[data-gracias]');if(gr){var h=location.hash.slice(1);
 if(h==='pedido'){var c=clean();if(c.length){var u=T.tienda+'/cart/'+c.map(function(i){return i.id+':'+i.q}).join(','),ps=c.filter(function(i){return ['custom','premium','standard'].indexOf(i.k)>=0});
  var m='Hola, estos son los datos para personalizar mi pedido:\n'+ps.map(function(i){var x=i.x||{};return '- '+T.p[i.k].n+(T.p[i.k].v.length>1?' '+V(i).n:'')+' x'+i.q+(x.nombre?', nombre: '+x.nombre:'')+(x.puesto?', puesto: '+x.puesto:'')+(x.fondo?', fondo: '+x.fondo:'')}).join('\n')+'\nTe mando mi logo por aquí.';
  $('h1',gr).textContent='Tu pedido está listo. Falta el pago.';$('p',gr).textContent='Pagas y pones tu dirección en la tienda de taggy.mx.'+(ps.length?' Después mándanos tus datos y tu logo para personalizarla.':'');
  var b=$('.b',gr);b.outerHTML='<div class="btns c"><a class="b pri" href="'+u+'" target="_blank" rel="noopener">Pagar '+mx(total(c))+' en taggy.mx</a>'+(ps.length?'<a class="b pri out" href="'+wa(m)+'" target="_blank" rel="noopener">Mandar mis datos</a>':'')+'</div><a class="tl" href="carrito.html">Volver al carrito</a>'}}
 else if(h==='contacto'){$('h1',gr).textContent='Falta un paso: envía el mensaje';$('p',gr).textContent='Ya está escrito en WhatsApp. Al enviarlo te contestamos ahí mismo.'}
 else if(h==='factura'){$('h1',gr).textContent='Falta un paso: envía el mensaje';$('p',gr).textContent='Tu solicitud ya está escrita en WhatsApp. Al enviarla preparamos tu factura.'}}
draw();addEventListener('storage',draw);
})();
