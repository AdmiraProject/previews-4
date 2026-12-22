/* Verdant Residencial v3: chrome, sliders, finder, availability */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var B=document.body,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,small=matchMedia('(max-width:699px)');
var WA='https://wa.me/524291522866?text=';
function on(e,t,f,o){if(e)e.addEventListener(t,f,o)}

/* header */
var hero=$('.hero'),bk=$('.bk');
if(hero){var hs=function(){B.classList.toggle('on-bar',scrollY>hero.offsetHeight-44)};on(window,'scroll',hs,{passive:true});hs()}
function bw(){if(bk)document.documentElement.style.setProperty('--bkw',bk.offsetWidth+44+'px')}bw();if(document.fonts)document.fonts.ready.then(bw);

/* panels: menu, finder, help */
function panel(el,btns,o){if(!el)return null;var last=null;o=o||{};
 function set(v){if(v===el.classList.contains('on'))return;el.classList.toggle('on',v);el.inert=!v;if(o.lock)B.classList.toggle('lock',v);btns().forEach(function(b){if(b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded',v)});
  if(v){last=document.activeElement;var x=$('.x',el);x&&x.focus({preventScroll:true})}else if(last&&el.contains(document.activeElement)||v===false&&last)last.focus({preventScroll:true})}
 on($('.x',el),'click',function(){set(false)});on(document,'keydown',function(e){if(e.key==='Escape')set(false)});return set}
var menu=panel($('#menu'),function(){return $$('.bg')},{lock:1}),find=panel($('#buscador'),function(){return []}),help=panel($('#ayuda'),function(){return $$('.bb .h')});
on($('.bg'),'click',function(){find&&find(false);menu(true)});
on($('.bb .h'),'click',function(){help(!$('#ayuda').classList.contains('on'))});
on(document,'click',function(e){if(e.target.closest('[data-fo]')){menu&&menu(false);find(true);return}
 if(e.target.closest('[data-visita]'))help&&help(false);
 var f=$('#buscador');if(f&&f.classList.contains('on')&&!e.target.closest('#buscador'))find(false)});
$$('#buscador form').forEach(function(f){on(f,'submit',function(e){e.preventDefault();var q=new URLSearchParams(),r=(f.m2.value||'').split('-');if(f.seccion.value)q.set('seccion',f.seccion.value);if(r[1]){q.set('min',r[0]);q.set('max',r[1])}if(f.estatus.value)q.set('estatus',f.estatus.value);location.href='disponibilidad.html'+(q+''?'?'+q:'')})});

/* photo behind the menu item under the pointer */
$$('.mn .p a').forEach(function(a,i){var b=$$('.mi i')[i];function s(v){return function(){if(!matchMedia('(hover:hover) and (min-width:1024px)').matches)return;if(v&&!b.style.backgroundImage)b.style.backgroundImage='url('+b.dataset.bg+')';b.classList.toggle('on',v)}}on(a,'mouseenter',s(true));on(a,'mouseleave',s(false));on(a,'focus',s(true));on(a,'blur',s(false))});

/* video toggles: the shared observer replays on re-entry, so a paused clip is held */
$$('.pz').forEach(function(b){var v=$('video',b.parentNode);if(!v){b.hidden=true;return}
 function set(off){b.classList.toggle('off',off);b.setAttribute('aria-label',off?'Reproducir video':'Pausar video')}
 if(RM)set(true);on(v,'play',function(){if(b.classList.contains('off'))v.pause()});
 on(b,'click',function(e){e.stopPropagation();var off=!b.classList.contains('off');set(off);off?v.pause():v.play()})});

/* dots helper */
function dots(el,n,go){if(!el||n<2)return function(){};el.innerHTML='';for(var i=0;i<n;i++)(function(i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ir a '+(i+1)+' de '+n);b.onclick=function(){go(i)};el.appendChild(b)})(i);
 return function(k){$$('button',el).forEach(function(b,i){b.setAttribute('aria-selected',i===k)})}}
/* crossfade slider */
$$('[data-fade]').forEach(function(r){var s=$$('article',r),i=0,x0=null,mark=dots($('.dots',r),s.length,go);
 function go(k){i=(k+s.length)%s.length;s.forEach(function(a,j){a.classList.toggle('on',j===i);a.inert=j!==i});mark(i)}mark(0);
 $$('[data-fp]',r).forEach(function(b){on(b,'click',function(){go(i+ +b.dataset.fp)})});
 on(r,'touchstart',function(e){x0=e.touches[0].clientX},{passive:true});on(r,'touchend',function(e){if(x0==null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(i+(d<0?1:-1));x0=null})});
/* carousels: [data-snap=max width]; data-loop = endless and centred (650 ms), the rest stop at the ends (300 ms) */
$$('[data-snap]').forEach(function(r){var t=$('.snap',r),d=$(':scope>.dots',r);if(!t)return;
 var loop=r.hasAttribute('data-loop'),mq=matchMedia('(max-width:'+r.dataset.snap+'px)'),k=[].slice.call(t.children),n=k.length,i=0,pos=[],mark=function(){},x=0,g=null,moved=false,made=false;
 function clones(){if(made||!loop)return;made=true;var f=document.createDocumentFragment(),e=f.cloneNode();[f,e].forEach(function(w){k.forEach(function(s){var q=s.cloneNode(true),v=$('video',q);q.setAttribute('aria-hidden','true');q.inert=true;if(v){var m=new Image;m.src='../assets/video/'+v.dataset.v+'.jpg';m.alt='';v.replaceWith(m);$$('.pz',q).forEach(function(b){b.remove()})}w.appendChild(q)})});t.insertBefore(f,k[0]);t.appendChild(e)}
 function at(s){return s.offsetLeft-t.firstElementChild.offsetLeft}
 function move(v,an){x=v;t.style.transition=an&&!RM?'':'none';t.style.transform='translate3d('+-v+'px,0,0)'}
 function where(p){return loop?at(t.children[n+p])-(r.clientWidth-k[0].offsetWidth)/2:pos[p]}
 function go(p,an){if(loop){i=(p+n)%n;move(where(p),an);if(p!==i)setTimeout(function(){if(!g&&mq.matches)move(where(i),false)},RM||!an?0:660)}else{i=Math.max(0,Math.min(pos.length-1,p));move(pos[i],an)}
  mark(i);k.forEach(function(s,q){if(loop)s.inert=q!==i})}
 function lay(){if(!mq.matches){t.style.transform=t.style.transition='';k.forEach(function(s){s.inert=false});return}
  if(loop)clones();else{var cs=getComputedStyle(t),pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight),l=k[n-1],mx=Math.max(0,at(l)+l.offsetWidth-t.clientWidth+pad);pos=[];k.forEach(function(s){var v=Math.min(at(s),mx);if(!pos.length||v-pos[pos.length-1]>2)pos.push(v)})}
  mark=dots(d,loop?n:pos.length,function(p){go(p,true)});go(Math.min(i,(loop?n:pos.length)-1),false)}
 on(t,'pointerdown',function(e){if(!mq.matches||e.button||e.target.closest('.pz'))return;moved=false;if(loop)move(where(i),false);g={x:e.clientX,o:x,t:Date.now(),id:e.pointerId}});
 on(t,'pointermove',function(e){if(!g)return;var q=e.clientX-g.x;if(!moved&&Math.abs(q)<7)return;if(!moved){moved=true;t.setPointerCapture(g.id)}move(g.o-q,false)});
 function up(e){if(!g)return;var q=e.clientX-g.x,f=Date.now()-g.t<300,s=g;g=null;if(!moved)return;if(e.type==='pointercancel')return go(i,true);go(Math.abs(q)>(f?30:k[0].offsetWidth/4)?i+(q<0?1:-1):i,true)}
 on(t,'pointerup',up);on(t,'pointercancel',up);on(t,'dragstart',function(e){if(mq.matches)e.preventDefault()});
 on(t,'click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 on(t,'focusin',function(e){if(!mq.matches||loop||g||!e.target.matches(':focus-visible'))return;k.forEach(function(s,q){if(s.contains(e.target)){r.scrollLeft=t.scrollLeft=0;go(Math.min(q,pos.length-1),true)}})});
 var w0=0;new ResizeObserver(function(){var w=r.clientWidth+'/'+k[0].offsetWidth;if(w!==w0){w0=w;lay()}}).observe(r);lay()});
/* image strip: 6.45 s autoplay, one page per step, 450 ms */
$$('[data-slide]').forEach(function(r){var t=$('.tr',r),k=[].slice.call(t.children),i=0,hov=false,vis=false,x0=null;
 function c(){return innerWidth>=1024?[4,40]:innerWidth>=700?[2,30]:[1,0]}
 function draw(){var p=c();t.style.transform='translateX('+-(i*(k[0].offsetWidth+p[1]))+'px)';k.forEach(function(b,j){b.tabIndex=j>=i&&j<i+p[0]?0:-1})}
 function step(d){var p=c()[0],m=k.length-p;i+=d*p;if(i>m)i=i-p>=m?0:m;if(i<0)i=i+p<=0?m:0;draw()}
 if(!RM)setInterval(function(){if(!hov&&vis&&!document.hidden&&!$('dialog[open]'))step(1)},6450);
 on(r,'mouseenter',function(){hov=true});on(r,'mouseleave',function(){hov=false});on(r,'focusin',function(){hov=true});on(r,'focusout',function(){hov=false});
 new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.3}).observe(r);
 on(r,'touchstart',function(e){x0=e.touches[0].clientX},{passive:true});on(r,'touchend',function(e){if(x0==null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)step(d<0?1:-1);x0=null});
 on(window,'resize',function(){i=Math.min(i,k.length-c()[0]);draw()});draw()});
/* rows with arrows and progress bar */
$$('[data-row]').forEach(function(r){var t=$('.tr',r),n=$('.ar:not(.pv)',r),p=$('.ar.pv',r),b=$('.bar i',r);
 function st(){var w=t.children[1].offsetLeft-t.children[0].offsetLeft;return Math.max(w,Math.floor(t.clientWidth/w)*w)}
 function u(){var m=t.scrollWidth-t.clientWidth;if(p)p.disabled=t.scrollLeft<4;if(n)n.disabled=t.scrollLeft>m-4;if(b)b.style.width=Math.min(100,100*(t.scrollLeft+t.clientWidth)/t.scrollWidth)+'%'}
 on(n,'click',function(){t.scrollBy({left:st(),behavior:RM?'auto':'smooth'})});on(p,'click',function(){t.scrollBy({left:-st(),behavior:RM?'auto':'smooth'})});on(t,'scroll',u,{passive:true});on(window,'resize',u);on(window,'load',u);u()});
/* reveal */
if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.av').forEach(function(n){io.observe(n)})}else $$('.av').forEach(function(n){n.classList.add('in')});
/* footer fold on phones */
var fc=$('.fc'),ft=$('.ct-t');on(ft,'click',function(){var v=fc.classList.toggle('on');ft.setAttribute('aria-expanded',v)});
/* ask box */
$$('[data-ask]').forEach(function(f){on(f,'submit',function(e){e.preventDefault();var q=f.q.value.trim();if(!q){f.q.focus();return}window.open(WA+encodeURIComponent('Hola, tengo una pregunta sobre Verdant: '+q),'_blank','noopener')})});
/* contact form */
$$('[data-contact]').forEach(function(f){on(f,'submit',function(e){e.preventDefault();$$('.er1',f).forEach(function(n){n.remove()});$$('[aria-invalid]',f).forEach(function(n){n.removeAttribute('aria-invalid')});var bad=null;
 function err(i,t){i.setAttribute('aria-invalid','true');var s=document.createElement('small');s.className='er1';s.textContent=t;(i.type==='checkbox'?i.parentNode:i.parentNode).appendChild(s);bad=bad||i}
 if(!f.nombre.value.trim())err(f.nombre,'Escribe tu nombre.');if(f.tel.value.replace(/\D/g,'').length<10)err(f.tel,'Escribe los 10 dígitos de tu WhatsApp.');if(f.mail.value&&!/^\S+@\S+\.\S+$/.test(f.mail.value))err(f.mail,'Revisa tu correo.');if(!f.ok.checked)err(f.ok,'Acepta el aviso para continuar.');
 if(bad){bad.focus();return}
 var t='Hola, soy '+(f.nombre.value+' '+f.apellido.value).trim()+'. Motivo: '+f.motivo.value+'.'+(f.msg.value.trim()?' '+f.msg.value.trim():'')+' Mi WhatsApp: '+f.tel.value+(f.mail.value?'. Mi correo: '+f.mail.value:''),u=WA+encodeURIComponent(t);
 var d=document.createElement('div');d.className='ok';d.setAttribute('role','status');d.innerHTML='<p>Tu mensaje está listo. Envíalo por WhatsApp y un asesor te responde.</p><p style="margin-top:16px"><a class="btn" target="_blank" rel="noopener">Abrir WhatsApp</a></p>';$('a',d).href=u;f.replaceWith(d);$('a',d).focus()})});
/* amenities */
$$('[data-fil]').forEach(function(g){var L=$(g.dataset.fil),F=$('[data-feat]');on(g,'click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.dataset.v0;$$('button',g).forEach(function(n){n.setAttribute('aria-pressed',n===b)});if(F)F.hidden=!!v;[].forEach.call(L.children,function(n){n.hidden=v&&n.dataset.c!==v;if(!n.hidden&&!RM)n.animate([{opacity:0},{opacity:1}],{duration:250,easing:'ease'})})})});
/* virtual tour: v3 scene list, reference images only */
var TR=$('#tour');if(TR)VD.ready(function(){TR.vd=VD.tour(TR,{scenes:[
{id:'aerea',t:'Vista aérea',img:'r-aerea',k:'r',c:[.4,.6],z:1.25,hs:[[.055,.72,'acceso','Acceso'],[.285,.63,'club','Casa club'],[.465,.69,'alberca','Alberca'],[.38,.42,'calle','Calles interiores']]},
{id:'acceso',t:'Acceso',img:'r-acceso',k:'r',c:[.5,.6],z:1.2,hs:[[.46,.52,'calle','Entrar a Verdant'],[.16,.3,'aerea','Volver a la vista aérea']]},
{id:'calle',t:'Calle arbolada',img:'r-calle',k:'r',c:[.45,.6],z:1.2,hs:[[.7,.64,'club','Seguir a la casa club'],[.21,.63,'jardin','Conocer una casa'],[.47,.655,'acceso','Volver al acceso']]},
{id:'club',t:'Casa club',img:'r-club',k:'r',c:[.5,.65],z:1.2,hs:[[.465,.66,'alberca','Pasar a la alberca'],[.73,.6,'gimnasio','Ir al gimnasio'],[.105,.57,'calle','Volver a la calle']]},
{id:'alberca',t:'Alberca',img:'r-club-alberca',k:'r',c:[.5,.7],z:1.2,hs:[[.5,.6,'club','Volver a la casa club'],[.79,.6,'gimnasio','Ir al gimnasio']]},
{id:'gimnasio',t:'Gimnasio',img:'r-gimnasio',k:'r',c:[.5,.55],z:1.2,hs:[[.76,.42,'alberca','Salir a la alberca'],[.3,.5,'club','Volver a la casa club']]},
{id:'jardin',t:'Jardín de una casa',img:'r-jardin',k:'r',c:[.5,.6],z:1.15,hs:[[.5,.64,'sala','Entrar a la sala'],[.1,.68,'calle','Volver a la calle']]},
{id:'sala',t:'Sala',img:'r-sala',k:'r',c:[.5,.6],z:1.15,hs:[[.5,.62,'jardin','Salir al jardín'],[.15,.7,'aerea','Volver a la vista aérea']]}]})});

/* phones: portrait poster for portrait heroes, lighter clips in the lightbox */
if(innerWidth<600&&innerHeight>innerWidth)$$('video[data-m]').forEach(function(v){v.poster='../assets/video/'+v.dataset.v+'-m.jpg'});
if(innerWidth<800)$$('[data-src$=".mp4"]').forEach(function(b){b.dataset.src=b.dataset.src.replace('.mp4','-sm.mp4')});

/* gallery filters */
var G=$('[data-gal]');if(G){var g={c:'',t:''},P=new URLSearchParams(location.search),cs=$$('[data-gc]'),ts=$$('[data-k]');g.c=P.get('ver')||'';g.t=P.get('tipo')==='videos'?'v':P.get('tipo')==='fotos'?'f':'';if(!cs.some(function(b){return b.dataset.gc===g.c}))g.c='';
 var draw=function(a){cs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.gc===g.c)});ts.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===g.t)});
  $$('[data-g]',G).forEach(function(n){n.hidden=!!(g.c&&n.dataset.g!==g.c||g.t&&n.dataset.t!==g.t);if(!n.hidden&&a&&!RM)n.animate([{opacity:0},{opacity:1}],{duration:250,easing:'ease'})});
  var q=new URLSearchParams();if(g.c)q.set('ver',g.c);if(g.t)q.set('tipo',g.t==='v'?'videos':'fotos');if(a)history.replaceState(null,'',location.pathname+(q+''?'?'+q:''))};
 cs.forEach(function(b){on(b,'click',function(){g.c=b.dataset.gc;draw(1);if(scrollY>300)scrollTo({top:0,behavior:RM?'auto':'smooth'})})});ts.forEach(function(b){on(b,'click',function(){g.t=b.dataset.k;draw(1)})});draw()}

/* ---------- lots: shared card ---------- */
function crop(l,pad,q){var s=VD.thumb(l,pad),d=s.match(/image [^>]*width="(\d+)" height="(\d+)"/),W=+d[1],H=+d[2],b=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),w=b[2]*q,h=b[3];var x=Math.max(0,Math.min(W-w,l.cx-w/2)),y=Math.max(0,Math.min(H-h,l.cy-h/2));return s.replace(/viewBox="[^"]+"/,'viewBox="'+[x,y,w,h].map(function(v){return v.toFixed(1)}).join(' ')+'" preserveAspectRatio="xMidYMid slice"')}
function est(l){return '<i class="dt '+l.st+'"></i>'+VD.estatus[l.st]}
function lotBox(l,x){return '<button class="x" type="button" aria-label="Cerrar detalle"></button><div class="in"><div class="cr">'+crop(l,34,small.matches?.75:1.85)+'</div><div class="bd"><h2>Lote '+l.n+'</h2><dl><div><dt>Superficie</dt><dd>'+l.m2+' m²</dd></div><div><dt>Sección</dt><dd>'+l.sec+'</dd></div><div><dt>Estatus</dt><dd>'+est(l)+'</dd></div>'+(l.verde?'<div><dt>Junto a áreas verdes</dt><dd>Sí</dd></div>':'')+'</dl></div><div class="bd ac"><p class="note">Datos de muestra. Imagen de referencia. Confirma la disponibilidad con un asesor.</p><div class="cg"><button class="btn na" type="button" data-visita="'+l.n+'">Agenda tu visita</button>'+x+'</div></div></div>'}
/* compact plan on home and terrenos */
$$('[data-lotes]').forEach(function(r){VD.ready(function(){var el=$('.lp',r),box=$('.lot',r),out=$('[data-ln]',r),bt=$$('[data-lf]',r),plan=VD.plano(el,{});
 function set(v){var f=v==='d'?{st:'d'}:v==='v'?{verde:true}:{},n,d;bt.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lf===v)});plan.filter(f);n=VD.lots.filter(function(l){return VD.match(l,f)});d=n.filter(function(l){return l.st==='d'}).length;out.textContent=v==='d'?d+' terrenos disponibles':n.length+' terrenos, '+d+' disponibles'}
 on(el,'vd:select',function(e){var l=e.detail;box.classList.toggle('on',!!l);box.inert=!l;if(!l)return;box.innerHTML=lotBox(l,'<a class="tl" href="disponibilidad.html?lote='+l.n+'">Abrir plano</a>');$('.x',box).onclick=function(){plan.select(null)}});
 bt.forEach(function(b){on(b,'click',function(){set(b.dataset.lf)})});
 new IntersectionObserver(function(e){if(!e[0].isIntersecting&&small.matches&&box.classList.contains('on'))plan.select(null)}).observe($('.pw',r));
 $$('[data-lots]').forEach(function(b){on(b,'click',function(e){e.preventDefault();set(b.dataset.lots);r.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})})});set('')})});
/* picture pager on the house rows: .45 s crossfade, arrows, swipe, keys */
$$('[data-pg]').forEach(function(r){var k=$$('.pgs>.m',r),i=0,c=$('.pc',r),x0=null;function go(d){i=(i+d+k.length)%k.length;k.forEach(function(m,j){m.classList.toggle('on',j===i);m.setAttribute('aria-hidden',j!==i);var g=$('img',m);if(Math.abs(j-i)<2)g.loading='eager'});c.textContent=(i+1)+' / '+k.length}
 $$('.ar',r).forEach(function(b){on(b,'click',function(){go(b.classList.contains('pv')?-1:1)})});on(r,'keydown',function(e){if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
 on(r,'touchstart',function(e){x0=e.touches[0].clientX},{passive:true});on(r,'touchend',function(e){if(x0==null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(d<0?1:-1);x0=null});k.forEach(function(m,j){m.setAttribute('aria-hidden',j>0)})});

/* ---------- availability ---------- */
var PL=$('#plano');if(PL)VD.ready(function(){
 var EST={disponible:'d',apartado:'a','no-disponible':'n'},ESR={d:'disponible',a:'apartado',n:'no-disponible'};
 var q=new URLSearchParams(location.search),num=function(k,d){var v=parseInt(q.get(k),10);return v>=160&&v<=300?v:d};
 var S={sec:/^[ABCD]$/.test(q.get('seccion')||'')?q.get('seccion'):'',min:num('min',160),max:num('max',300),st:EST[q.get('estatus')]||'',verde:q.get('verdes')==='1',lote:VD.lot(+q.get('lote'))?+q.get('lote'):null};
 if(S.min>S.max){var t0=S.min;S.min=S.max;S.max=t0}
 var plan=VD.plano(PL,{}),list=$('#lista'),box=$('.lot'),more=$('[data-more]'),emp=$('.emp'),shown=12,cmp=[],busy=false,cur=[];
 function F(){return{sec:S.sec||undefined,st:S.st||undefined,min:S.min,max:S.max,verde:S.verde}}
 function url(){var p=new URLSearchParams();if(S.sec)p.set('seccion',S.sec);if(S.min>160)p.set('min',S.min);if(S.max<300)p.set('max',S.max);if(S.st)p.set('estatus',ESR[S.st]);if(S.verde)p.set('verdes','1');if(S.lote)p.set('lote',S.lote);history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}
 function dirty(){return S.sec||S.st||S.verde||S.min>160||S.max<300}
 function opt(v,def){var s=$('[data-f="'+v+'"]');if(![].some.call(s.options,function(o){return +o.value===S[v]})){var o=new Option(S[v]+' m²',S[v]);s.add(o)}s.value=S[v]}
 function ui(){$('[data-f="sec"]').value=S.sec;opt('min');opt('max');$('[data-f="st"]').value=S.st;$$('[data-sec]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sec===S.sec)});$('[data-verde]').setAttribute('aria-pressed',S.verde);$('.rs [data-clear]').hidden=!dirty()}
 function card(l){return '<li class="lc'+(l.n===S.lote?' is':'')+'" data-lc="'+l.n+'"><button type="button" aria-label="Ver lote '+l.n+' en el plano"><span class="cr">'+crop(l,40,1.5)+'</span><span class="tt">Lote '+l.n+'<i class="cir"></i></span><span class="sp">Sección '+l.sec+', '+l.m2+' m²</span><span class="sp">'+est(l)+'</span></button><label><input type="checkbox" value="'+l.n+'"'+(cmp.indexOf(l.n)>-1?' checked':'')+'>Comparar</label></li>'}
 function render(){list.innerHTML=cur.slice(0,shown).map(card).join('');more.hidden=cur.length<=shown;emp.hidden=cur.length>0;$('[data-n]').textContent=cur.length===1?'1 terreno':cur.length+' terrenos'}
 function apply(){busy=true;if(S.lote&&!VD.match(VD.lot(S.lote),F()))S.lote=null;cur=VD.lots.filter(function(l){return VD.match(l,F())});plan.filter(F());busy=false;shown=12;ui();render();detail();url()}
 function detail(){var l=S.lote&&VD.lot(S.lote);$$('.lc',list).forEach(function(n){n.classList.toggle('is',+n.dataset.lc===S.lote)});box.classList.toggle('on',!!l);box.inert=!l;if(!l)return;
  box.innerHTML=lotBox(l,'<button class="tl" type="button" data-share>Compartir</button>');
  $('.x',box).onclick=function(){pick(null)};$('[data-share]',box).onclick=function(e){var b=e.currentTarget,d={title:'Lote '+l.n+', Verdant Residencial',url:location.href};if(navigator.share&&small.matches)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){b.textContent='Enlace copiado'},function(){prompt('Copia el enlace',location.href)});else prompt('Copia el enlace',location.href)}}
 function pick(n){S.lote=n;busy=true;plan.select(n);busy=false;detail();url()}
 on(PL,'vd:select',function(e){if(busy)return;S.lote=e.detail?e.detail.n:null;detail();url()});
 on(list,'click',function(e){var b=e.target.closest('.lc>button');if(!b)return;pick(+b.parentNode.dataset.lc);if(!small.matches)$('.rs').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
 on(list,'change',function(e){var n=+e.target.value;if(e.target.checked){if(cmp.length>=3){e.target.checked=false;openCmp('Puedes comparar hasta tres terrenos.');return}cmp.push(n)}else cmp=cmp.filter(function(x){return x!==n});cn()});
 function cn(){$('[data-cmp]').classList.toggle('has',cmp.length>0);$('[data-cn]').textContent=cmp.length?' ('+cmp.length+')':''}
 on(more,'click',function(){var k=shown;shown+=12;render();var f=list.children[k];f&&$('button',f).focus({preventScroll:true})});
 $$('[data-f]').forEach(function(s){on(s,'change',function(){var k=s.dataset.f;S[k]=k==='min'||k==='max'?+s.value:s.value;if(S.min>S.max){if(k==='min')S.max=S.min;else S.min=S.max}apply()})});
 $$('[data-sec]').forEach(function(b){on(b,'click',function(){S.sec=b.dataset.sec;apply()})});
 on($('[data-verde]'),'click',function(){S.verde=!S.verde;apply()});
 $$('[data-clear]').forEach(function(b){on(b,'click',function(){S.sec=S.st='';S.verde=false;S.min=160;S.max=300;apply()})});
 function openCmp(msg){var d=document.createElement('dialog');d.className='cd1';d.setAttribute('aria-label','Comparar terrenos');d.innerHTML='<div class="in"><button class="x" type="button" aria-label="Cerrar"></button><h2 class="h2">Comparar terrenos</h2>'+(msg?'<p class="note" style="margin:0 0 16px">'+msg+'</p>':'')+(cmp.length?'<div class="cols">'+cmp.map(function(n){var l=VD.lot(n);return '<div><div class="cr">'+crop(l,40,1.5)+'</div><h3>Lote '+n+'</h3><dl><div><dt>Superficie</dt><dd>'+l.m2+' m²</dd></div><div><dt>Sección</dt><dd>'+l.sec+'</dd></div><div><dt>Estatus</dt><dd>'+est(l)+'</dd></div><div><dt>Junto a áreas verdes</dt><dd>'+(l.verde?'Sí':'No')+'</dd></div></dl><button class="btn na" type="button" data-visita="'+n+'">Agenda tu visita</button></div>'}).join('')+'</div><p class="note">Datos de muestra. Imagen de referencia. Confirma la disponibilidad con un asesor.</p>':'<p class="dsc">Marca “Comparar” en hasta tres terrenos de la lista y míralos aquí lado a lado.</p>')+'</div>';
  document.body.appendChild(d);d.showModal();on($('.x',d),'click',function(){d.close()});on(d,'click',function(e){if(e.target===d||e.target.closest('[data-visita]'))d.close()});on(d,'close',function(){d.remove()})}
 on($('[data-cmp]'),'click',function(){openCmp()});
 var L0=S.lote;apply();if(L0&&S.lote){busy=true;plan.select(L0);busy=false}});
})();
