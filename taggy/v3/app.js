/* Taggy · v3 */
(function(){
'use strict';
var CFG=window.TAGGY,D=document,R=D.documentElement;
var $=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var peso=function(n){return'$'+Math.round(n).toLocaleString('en-US')};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var ic=function(n){return'<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'};
var wa=function(t){return'https://wa.me/'+CFG.whatsapp+'?text='+encodeURIComponent(t)};
var openWa=function(t){var w=window.open(wa(t),'_blank','noopener');return w};

/* WhatsApp links: one number, set in config.js */
$$('[data-wa]').forEach(function(a){a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* header */
var hd=$('.hd'),scrim=$('.scrim'),last=scrollY,acc=0;
function closeMega(f){if(!hd.classList.contains('open'))return;hd.classList.remove('open');scrim.classList.remove('on');$$('.mega',hd).forEach(function(m){m.classList.remove('on')});$$('.nav button',hd).forEach(function(b){if(b.getAttribute('aria-expanded')==='true'&&f)b.focus();b.setAttribute('aria-expanded','false')})}
function openMega(b){closeMega();b.setAttribute('aria-expanded','true');$('#'+b.getAttribute('aria-controls')).classList.add('on');hd.classList.add('open');scrim.classList.add('on')}
var hovT=0,hovA=0;
$$('.nav button',hd).forEach(function(b){b.addEventListener('click',function(){if(Date.now()-hovA<600)return;if(b.getAttribute('aria-expanded')==='true')closeMega();else openMega(b)});
 b.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(hovT);if(b.getAttribute('aria-expanded')!=='true'){openMega(b);hovA=Date.now()}})});
hd.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){clearTimeout(hovT);hovT=setTimeout(function(){closeMega()},200)}});
hd.addEventListener('pointerenter',function(){clearTimeout(hovT)});
scrim.addEventListener('click',function(){closeMega()});
var mbtn=$('.mbtn'),mm=$('.mm');
function menu(on){R.classList.toggle('mo-on',on);mbtn.setAttribute('aria-expanded',on);mbtn.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');mm.inert=!on;if(on)$('a',mm).focus({preventScroll:true})}
mm.inert=true;mbtn.addEventListener('click',function(){menu(!R.classList.contains('mo-on'))});
D.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMega(true);if(R.classList.contains('mo-on')){menu(false);mbtn.focus()}}});
matchMedia('(min-width:1024px)').addEventListener('change',function(){menu(false);closeMega()});
function onHead(){var y=scrollY,d=y-last;
 if(y<(d>0||hd.classList.contains('up')?36:49)){if(hd.classList.contains('fx')){hd.classList.remove('fx','up')}else if(!hd.classList.contains('fx'))hd.classList.remove('up')}
 else{if(!hd.classList.contains('fx')){hd.classList.add('nt','fx');if(y>150)hd.classList.add('up');else hd.style.transform='translateY('+Math.max(0,49-y)+'px)';void hd.offsetWidth;hd.classList.remove('nt');hd.style.transform='';if(d>0)hd.classList.add('up')}
  acc=(d>0)===(acc>0)?acc+d:d;
  if(acc>8){hd.classList.add('up');if(Math.abs(d)>2)closeMega()}else if(acc<-8)hd.classList.remove('up')}
 hd.style.setProperty('--bo',Math.min(1,Math.ceil(y/40)/5));last=y}

/* reveal */
var vis=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-v');vis.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0});
$$('[data-r],[data-rm],[data-rf]').forEach(function(e){vis.observe(e)});
$$('.fan').forEach(function(f){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){f.classList.add('go');o.disconnect()}},{threshold:.2}).observe(f)});

/* parallax inside the frame */
var px=$$('.px');
function onPx(){if(calm)return;var h=innerHeight;px.forEach(function(p){var b=p.parentNode.getBoundingClientRect();if(b.bottom<-100||b.top>h+100)return;var k=(b.top+b.height)/(h+b.height);var ih=p.offsetHeight,y=(.1-.3*Math.min(1,Math.max(0,k)))*ih,lo=Math.min(h,b.bottom)-b.top-ih,hi=Math.max(0,-b.top);p.style.transform='translate3d(0,'+Math.min(hi,Math.max(lo,y)).toFixed(1)+'px,0)'})}
var tick=false;addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;onHead();onPx()})}},{passive:true});
addEventListener('resize',onPx);onHead();onPx();

/* silent clips play only on screen */
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p)p.catch(function(){})}else v.pause()})},{threshold:.25});
if(!calm)$$('video').forEach(function(v){v.muted=true;vo.observe(v)});

/* hero loop */
var stg=$('.stg'),pz=$('.pz');
if(stg&&!calm){stg.classList.add('play');new IntersectionObserver(function(es){stg.classList.toggle('off',!es[0].isIntersecting);stg.classList.toggle('paused',!es[0].isIntersecting||stg.dataset.stop==='1')}).observe(stg);
 var flip=function(){var s=stg.dataset.stop==='1';stg.dataset.stop=s?'0':'1';stg.classList.toggle('paused',!s);pz.innerHTML=ic(s?'pause':'play');pz.setAttribute('aria-label',s?'Pausar animación':'Reproducir animación')};pz.addEventListener('click',flip)}
else if(pz)pz.remove();

/* rails */
$$('[data-rail]').forEach(function(box){var r=$('.rail',box)||$('.c',box),p=$('[data-prev]',box),n=$('[data-next]',box);if(!r)return;
 var step=function(){var k=r.children;return k.length>1?k[1].offsetLeft-k[0].offsetLeft:r.clientWidth};
 var st=function(){var a=r.scrollLeft<6,z=r.scrollLeft>r.scrollWidth-r.clientWidth-6;if(p)p.setAttribute('aria-disabled',a);if(n)n.setAttribute('aria-disabled',z);
  var ds=$$('.dots i',box);if(ds.length){var i=z?ds.length-1:Math.min(ds.length-1,Math.round(r.scrollLeft/step()));ds.forEach(function(d,j){d.classList.toggle('on',i===j)});$('.dots b',box).textContent=(i+1)+' / '+ds.length}};
 var go=function(d){r.scrollBy({left:d*step(),behavior:calm?'auto':'smooth'})};
 if(p)p.addEventListener('click',function(){go(-1)});if(n)n.addEventListener('click',function(){go(1)});
 r.addEventListener('scroll',function(){requestAnimationFrame(st)},{passive:true});addEventListener('resize',st);st();
 /* drag with the mouse */
 var x0=null,s0=0,moved=0;r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=r.scrollLeft;moved=0});
 addEventListener('pointermove',function(e){if(x0===null)return;var d=e.clientX-x0;if(Math.abs(d)>6){moved=1;r.style.scrollSnapType='none';r.scrollLeft=s0-d}});
 addEventListener('pointerup',function(){if(x0===null)return;x0=null;if(moved){var t=Math.round(r.scrollLeft/step())*step();r.scrollTo({left:t,behavior:calm?'auto':'smooth'});setTimeout(function(){r.style.scrollSnapType=''},420)}});
 r.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=0}},true);r.addEventListener('dragstart',function(e){e.preventDefault()});
});

/* expanding scene cards */
$$('.sc .pl').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('.sc'),on=!c.classList.contains('ex');$$('.sc.ex').forEach(function(o){if(o!==c)set(o,false)});set(c,on);
  if(on)setTimeout(function(){var r=c.parentNode,l=c.offsetLeft-r.children[0].offsetLeft;r.scrollTo({left:l,behavior:calm?'auto':'smooth'})},calm?0:460)})});
function set(c,on){c.classList.toggle('ex',on);var b=$('.pl',c);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',(on?'Cerrar: ':'Ver más: ')+$('h3',c).textContent)}

/* ---------- cart ---------- */
var KEY='taggy-v3';
var cart={get:function(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}},set:function(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}badge()},
 add:function(it){var l=cart.get(),k=JSON.stringify([it.id,it.opts||{}]),f=l.filter(function(x){return JSON.stringify([x.id,x.opts||{}])===k})[0];if(f)f.qty+=it.qty||1;else{it.qty=it.qty||1;l.push(it)}cart.set(l)}};
function badge(){var n=cart.get().reduce(function(a,x){return a+x.qty},0);$$('.cbtn b').forEach(function(b){b.textContent=n;b.hidden=!n});var c=$('a.cbtn');if(c)c.setAttribute('aria-label','Carrito, '+n+(n===1?' producto':' productos'))}
badge();addEventListener('storage',badge);
var toast=$('.toast'),tt;
function say(t,link){toast.innerHTML='<span>'+esc(t)+'</span>'+(link?'<a class="btn b" href="carrito.html">Ver carrito</a>':'');toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},4500)}
var seguro=function(){return{id:42753102938353,slug:'seguro',name:'Seguro Taggy',variant:'1 año',price:499,img:'',opts:{}}};
var permalink=function(l){return'https://taggy.mx/cart/'+l.map(function(x){return x.id+':'+x.qty}).join(',')};
var lines=function(l){return l.map(function(x){var o=Object.keys(x.opts||{}).map(function(k){return k+': '+x.opts[k]}).join(', ');return'• '+x.qty+' × '+x.name+(x.variant?' ('+x.variant+')':'')+(o?' · '+o:'')+' · '+peso(x.price*x.qty)}).join('\n')};

/* product page */
var pf=$('#buy');
if(pf){var P=JSON.parse($('#product').textContent),cur=P.variants[0],card=$('.duo .tc'),ob=$('.duo .ob');
 var q=new URLSearchParams(location.search).get('v');if(q){var w=P.variants.filter(function(v){return String(v.id)===q&&v.ok})[0];if(w){cur=w;var i0=$('input[name=v][value="'+q+'"]');if(i0)i0.checked=true}}
 var paint=function(){if(card&&cur.c)card.className='tc '+cur.c;if(ob&&cur.img)ob.src=cur.img;
  $$('[data-vname]').forEach(function(e){e.textContent=cur.name});$$('[data-price]').forEach(function(e){e.innerHTML=peso(cur.price)+(cur.was?' <del>'+peso(cur.was)+'</del>':'')});
  $$('[data-obj]').forEach(function(e){if(cur.img)e.src=cur.img});$$('[data-tc]').forEach(function(e){if(cur.c)e.className='tc '+cur.c})};paint();
 $$('input[name=v]').forEach(function(r){r.addEventListener('change',function(){cur=P.variants.filter(function(v){return String(v.id)===r.value})[0];paint();show(0)})});
 var bind=function(n,s,def){var f=pf.elements[n];if(f)f.addEventListener('input',function(){$$(s).forEach(function(e){e.textContent=f.value.trim()||def});if(f.value.trim())err(f,'');show(0);var c=$('[data-count="'+n+'"]');if(c)c.textContent=f.value.length+' / '+f.maxLength})};
 bind('nombre','[data-n]','Nombre Apellido');bind('puesto','[data-p]','Puesto en la empresa');
 var file=pf.elements.logo,fileName='',url;
 if(file)file.addEventListener('change',function(){var f=file.files[0],er=$('#logo-er');if(!f)return;if(f.size>15e6){er.textContent='El archivo pesa más de 15 MB. Mándanoslo por WhatsApp.';file.value='';return}er.textContent='';fileName=f.name;$('.up b').textContent=f.name;$('.up small').textContent='Archivo listo. Toca para cambiarlo.';
  if(/^image\//.test(f.type)){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);if(P.slug==='custom'){if(card){card.style.backgroundImage='url("'+url+'")';card.classList.add('full');$('.duo').classList.add('own')}}else $$('.duo .l').forEach(function(l){l.className='l im';l.innerHTML='<img alt="Tu logo" src="'+url+'">'});show(0)}});
 var gather=function(){var o={};if(pf.elements.nombre){var n=pf.elements.nombre,v=n.value.trim();if(!v){err(n,'Escribe el nombre que va en tu tarjeta de presentación.');n.focus();return null}err(n,'');o.Nombre=v;if(pf.elements.puesto.value.trim())o.Puesto=pf.elements.puesto.value.trim()}
  var d=pf.elements.diseno;if(d&&d.value)o['Diseño']=d.value;if(fileName)o.Archivo=fileName;return o};
 var put=function(){var o=gather();if(!o)return false;cart.add({id:cur.id,slug:P.slug,name:P.name,variant:P.variants.length>1?cur.name:'',price:cur.price,img:cur.thumb,opts:o});var s=pf.elements.seguro;if(s&&s.checked&&!cart.get().some(function(x){return x.slug==='seguro'}))cart.add(seguro());return true};
 pf.addEventListener('submit',function(e){e.preventDefault();if(put())say(P.name+' está en tu carrito.',true)});
 $$('[data-now]').forEach(function(b){b.addEventListener('click',function(){if(put())location.href='checkout.html'})});
 $$('[data-addbar]').forEach(function(b){b.addEventListener('click',function(){pf.requestSubmit()})});
 var sb=$('.sbar');new IntersectionObserver(function(es){var e=es[0];sb.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)}).observe($('.ab'));
 /* gallery */
 var sl=$$('.gal .sl'),dt=$$('.pg .dt'),pg=$('.pg'),at=0,tm,hold=calm;
 var show=function(i,by){at=(i+sl.length)%sl.length;sl.forEach(function(s,j){s.classList.toggle('on',j===at);s.inert=j!==at});dt.forEach(function(d,j){d.classList.toggle('on',j===at);d.setAttribute('aria-current',j===at)});clearTimeout(tm);pg.classList.remove('au');if(by===undefined)hold=true;if(!hold){void pg.offsetWidth;pg.classList.add('au');tm=setTimeout(function(){show(at+1,'auto')},5000)}};
 dt.forEach(function(d,i){d.addEventListener('click',function(){show(i)})});$('[data-gp]').addEventListener('click',function(){show(at-1)});$('[data-gn]').addEventListener('click',function(){show(at+1)});
 var gx=null,gal=$('.gal');gal.addEventListener('touchstart',function(e){gx=e.touches[0].clientX},{passive:true});gal.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-gx;if(Math.abs(d)>40)show(at+(d<0?1:-1))});
 show(0,'auto')}

/* forms */
function err(f,m){var s=$('#'+f.id+'-er');if(s)s.textContent=m;if(m){f.setAttribute('aria-invalid','true');f.setAttribute('aria-describedby',f.id+'-er')}else{f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby')}}
function test(f){var v=f.value.trim();if(f.required&&!v)return f.dataset.req||'Este dato nos falta.';if(!v)return'';if(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return'Revisa el correo. Ejemplo: nombre@empresa.com';if(f.type==='tel'&&v.replace(/\D/g,'').length<10)return'Escribe los 10 dígitos de tu teléfono.';if(f.name==='cp'&&!/^\d{5}$/.test(v))return'El código postal tiene 5 dígitos.';if(f.type==='number'&&+v<+f.min)return'Escribe '+f.min+' o más.';return''}
$$('form[data-form]').forEach(function(fm){fm.noValidate=true;var fs=$$('input:not([type=file]):not([type=radio]),select,textarea',fm);
 fs.forEach(function(f){f.addEventListener('blur',function(){if(f.value.trim())err(f,test(f))});f.addEventListener('input',function(){if(f.getAttribute('aria-invalid'))err(f,test(f))})});
 fm.addEventListener('submit',function(e){e.preventDefault();var bad=null;fs.forEach(function(f){var m=test(f);err(f,m);if(m&&!bad)bad=f});if(bad){bad.focus();return}
  var kind=fm.dataset.form,val={};fs.forEach(function(f){if(f.name&&f.value.trim())val[f.name]=f.value.trim()});
  if(kind==='checkout'){try{sessionStorage.setItem(KEY+'-order',JSON.stringify({n:val.nombre,l:cart.get(),d:val}))}catch(x){}location.href='gracias.html';return}
  var fl=$('input[type=file]',fm),t=fm.dataset.msg+'\n'+fs.filter(function(f){return f.value.trim()&&f.dataset.l}).map(function(f){return f.dataset.l+': '+f.value.trim()}).join('\n');if(fl&&fl.files[0])t+='\nArchivo: '+fl.files[0].name+' (te lo mando en este chat)';
  openWa(t);var ok=$('.ok',fm.parentNode);if(ok){$('[data-again]',ok).href=wa(t);fm.hidden=true;ok.hidden=false;ok.tabIndex=-1;ok.focus()}})});
$$('.fm .up input').forEach(function(f){f.addEventListener('change',function(){if(f.files[0]){var u=f.closest('.up');$('b',u).textContent=f.files[0].name;$('small',u).textContent='Archivo listo. Lo mandas en el chat de WhatsApp.'}})});
var ask=$('#ask');if(ask)ask.addEventListener('submit',function(e){e.preventDefault();var f=ask.elements.q;if(!f.value.trim()){$('#ask-er').textContent='Escribe tu pregunta y te respondemos por WhatsApp.';f.focus();return}$('#ask-er').textContent='';openWa('Hola, Taggy. '+f.value.trim())});

/* teams calculator */
var calc=$('#calc');if(calc){var run=function(){var p=+$('input[name=m]:checked',calc).value,n=+$('#cq').value,d=n>=20?20:n>=15?15:n>=10?10:n>=5?5:0;$('#cn').textContent=n;$('#cu').textContent=peso(p*(1-d/100));$('#ct').textContent=n+(n===1?' tarjeta':' tarjetas')+' · '+peso(p*n*(1-d/100))+' en total'+(d?' · '+d+'% menos':'');$$('.trs div').forEach(function(t){t.classList.toggle('on',+t.dataset.d===d)});var c=$('#e-cuantas');if(c&&!c.dataset.own)c.value=n};
 calc.addEventListener('input',run);var ec=$('#e-cuantas');if(ec)ec.addEventListener('input',function(){ec.dataset.own=1});run()}

/* profile tabs */
$$('[role=tablist]').forEach(function(tl){var ts=$$('[role=tab]',tl);var pick=function(t,f){ts.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=$('#'+x.getAttribute('aria-controls'));p.classList.toggle('on',on);p.inert=!on});if(f)t.focus()};
 ts.forEach(function(t,i){t.addEventListener('click',function(){pick(t);history.replaceState(null,'','#'+t.dataset.k)});t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(ts[(i+d+ts.length)%ts.length],true)}})});
 var h=location.hash.slice(1),s=ts.filter(function(t){return t.dataset.k===h})[0];pick(s||ts[0])});

/* cart, checkout, thanks */
var list=$('#cart');
var sums=function(l){var s=l.reduce(function(a,x){return a+x.price*x.qty},0);return{s:s,free:s>=CFG.envioGratis}};
var summary=function(l,btn){var t=sums(l),f=CFG.envioGratis-t.s;return'<dl><dt>Subtotal</dt><dd>'+peso(t.s)+'</dd><dt>Envío</dt><dd>'+(t.free?'Gratis':'Se calcula al pagar')+'</dd></dl><p class="m" style="margin:0">'+(t.free?'Tu envío es gratis.':'Te faltan '+peso(f)+' para el envío gratis.')+'</p><div class="pb"><i style="width:'+Math.min(100,t.s/CFG.envioGratis*100)+'%"></i></div><dl class="tt"><dt>Total</dt><dd>'+peso(t.s)+'</dd></dl>'+btn};
var thumb=function(x){return'<div class="t">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':ic('shield'))+'</div>'};
function draw(){var l=cart.get();if(!l.length){list.innerHTML='<div class="empty"><p class="p20">Tu carrito está vacío.</p><a class="btn b" href="tarjetas.html">Elige tu Taggy</a></div>';return}
 list.innerHTML='<div class="g"><div>'+l.map(function(x,i){var o=Object.keys(x.opts||{}).map(function(k){return esc(k)+': '+esc(x.opts[k])}).join(' · ');return'<div class="li">'+thumb(x)+'<div><h2>'+esc(x.name)+'</h2><p>'+esc(x.variant||'')+(x.variant&&o?' · ':'')+o+'</p><div class="qt"><button type="button" data-q="-1" data-i="'+i+'" aria-label="Quitar uno de '+esc(x.name)+'">'+ic('minus')+'</button><b aria-live="polite">'+x.qty+'</b><button type="button" data-q="1" data-i="'+i+'" aria-label="Agregar uno de '+esc(x.name)+'">'+ic('plus')+'</button></div><button type="button" class="rm" data-rm="'+i+'" aria-label="Eliminar '+esc(x.name)+'">Eliminar</button></div><div class="pr2">'+peso(x.price*x.qty)+'</div></div>'}).join('')+
 (l.some(function(x){return x.slug==='seguro'})?'':'<div class="sgr">'+ic('shield')+'<div><b>Protege tu Taggy · $499</b><p>Si la pierdes, te la roban o se daña por accidente, la reponemos sin costo durante 1 año. No incluye el envío.</p></div><button type="button" class="btn o" data-sg>Agregar</button></div>')+
 '</div><aside class="sm">'+summary(l,'<a class="btn b" href="checkout.html">Continuar</a>')+'</aside></div>'}
if(list){draw();list.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var l=cart.get();if(b.dataset.q){var i=+b.dataset.i;l[i].qty+=+b.dataset.q;if(l[i].qty<1)l.splice(i,1);cart.set(l);draw();var again=$('[data-q="'+b.dataset.q+'"][data-i="'+i+'"]',list);if(again)again.focus()}else if(b.dataset.rm){l.splice(+b.dataset.rm,1);cart.set(l);draw()}else if('sg'in b.dataset){cart.add(seguro());draw()}})}
var co=$('#co');if(co){var cl=cart.get();if(!cl.length){$('#co-main').innerHTML='<div class="empty"><p class="p20">Tu carrito está vacío.</p><a class="btn b" href="tarjetas.html">Elige tu Taggy</a></div>'}
 else co.innerHTML=cl.map(function(x){return'<p style="display:flex;justify-content:space-between;gap:16px;margin-bottom:10px"><span>'+x.qty+' × '+esc(x.name)+(x.variant?' · '+esc(x.variant):'')+'</span><span>'+peso(x.price*x.qty)+'</span></p>'}).join('')+'<hr style="border:0;border-top:1px solid rgba(74,71,65,.2);margin:16px 0">'+summary(cl,'')}
var th=$('#thanks');if(th){var od=null;try{od=JSON.parse(sessionStorage.getItem(KEY+'-order'))}catch(e){}
 if(od&&od.l&&od.l.length){$('[data-hi]').textContent='Ya casi, '+od.n.split(' ')[0]+'.';$('[data-pay]').href=permalink(od.l);$('[data-send]').href=wa('Hola, Taggy. Este es mi pedido:\n'+lines(od.l)+'\nNombre: '+od.n+'\nCorreo: '+(od.d.correo||'')+'\nTeléfono: '+(od.d.telefono||'')+'\nTe mando mi logo o diseño en este chat.');$('#ol').innerHTML=od.l.map(function(x){return'<div class="li">'+thumb(x)+'<div><h2>'+esc(x.name)+'</h2><p>'+x.qty+' × '+peso(x.price)+(x.variant?' · '+esc(x.variant):'')+'</p></div><div class="pr2">'+peso(x.price*x.qty)+'</div></div>'}).join('')}
 else{$('[data-hi]').textContent='Aún no hay un pedido.';$('#has').hidden=true;$('#none').hidden=false}}
})();
