/* Verdant v1 */
(function(){'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var root=d.documentElement,hd=$('#hd'),menu=$('#menu'),nb=$('.hd-n'),last=scrollY,open=false;
if('scrollRestoration' in history&&!location.hash)history.scrollRestoration='auto';

/* apariciones: cada bloque entra una vez cuando su borde, con los 100px que baja el y sus padres, cruza el pie de la ventana.
   .rv mueve la seccion entera; [data-cas] mueve por separado cada div que contiene. */
var rv=RM?[]:$$('.rv,[data-cas] div,[data-cas]>img'),hasta=0,cor=false;rv.forEach(function(e){e.classList.add('pre')});
function reveal(){var end=scrollY+innerHeight>=root.scrollHeight-4;rv=rv.filter(function(e){if(!end&&e.getBoundingClientRect().top>innerHeight)return true;e.classList.remove('pre');e.classList.add('in');setTimeout(function(){e.classList.remove('in')},1050);hasta=performance.now()+1100;return false});
 if(!cor&&rv.length&&performance.now()<hasta){cor=true;requestAnimationFrame(function(){cor=false;reveal()})}}

/* encabezado */
function head(){var y=Math.max(0,scrollY);hd.classList.toggle('bg',y>50||!d.body.matches('.has-hero,.p-avance'));hd.classList.toggle('wa',y>innerHeight);
 if(!open&&Math.abs(y-last)>2){hd.classList.toggle('up',y>last&&y>50);if(y>last)$$('.hd-c').forEach(function(c){tel(false)})}last=y}
/* whatsapp flotante: se retira si queda encima de texto o de un control */
var bw=$('.hd-w'),tw=0;function libre(){if(!bw||getComputedStyle(bw).display==='none')return;var r=bw.getBoundingClientRect(),L=r.left-8,R=r.right+8,T=innerHeight-100,B=innerHeight-24,tapa=false;
 for(var x=L;x<=R&&!tapa;x+=19)for(var y=T;y<=B&&!tapa;y+=19){var e=d.elementsFromPoint(Math.min(x,innerWidth-1),y).find(function(q){return !q.closest('.hd')});tapa=!!(e&&(e.closest('a,button,input,select,label,summary,li,p,h1,h2,h3,time,.ref')))}
 if(!tapa)tapa=$$('.ref').some(function(q){var a=q.getBoundingClientRect();return a.width&&a.right>L&&a.left<R&&a.bottom>T&&a.top<B});
 bw.classList.toggle('tapa',tapa)}
function libra(){clearTimeout(tw);bw&&bw.classList.add('tapa');tw=setTimeout(libre,160)}
addEventListener('scroll',libra,{passive:true});addEventListener('resize',libra);
var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;head();if(rv.length)reveal()})},{passive:true});
addEventListener('resize',function(){head();reveal()});addEventListener('load',reveal);
head();reveal();
function tel(on){var c=$('.hd-c');c.classList.toggle('on',on);$('.hd-cb').setAttribute('aria-expanded',on)}
$('.hd-cb').addEventListener('click',function(){tel(!$('.hd-c').classList.contains('on'))});
d.addEventListener('click',function(e){if(!e.target.closest('.hd-c'))tel(false)});

/* menu */
function setMenu(on){open=on;root.classList.toggle('menu-on',on);hd.classList.toggle('open',on);root.style.overflow=on?'hidden':'';menu.inert=!on;nb.setAttribute('aria-expanded',on);nb.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');if(on)hd.classList.remove('up')}
nb.addEventListener('click',function(){setMenu(!open)});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(open){setMenu(false);nb.focus()}tel(false)}});
$$('.mr-p').forEach(function(b){b.addEventListener('click',function(){var r=b.closest('.mr'),on=!r.classList.contains('on');$$('.mr.on').forEach(function(x){x.classList.remove('on');$('.mr-p',x).setAttribute('aria-expanded','false')});r.classList.toggle('on',on);b.setAttribute('aria-expanded',on)})});
$$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
$$('.hd [data-info],.hd [data-visita]').forEach(function(b){b.addEventListener('click',function(){if(open)setMenu(false)})});

/* avisos: suben un renglon cada 6s */
(function(){var a=$('#aviso'),w=$('.aviso-w',a);if(!a)return;
 $('.aviso-x',a).addEventListener('click',function(){root.classList.add('sin-aviso');if(RM)return a.remove();a.style.overflow='hidden';a.animate([{height:a.offsetHeight+'px'},{height:0,paddingTop:0,paddingBottom:0}],{duration:400,easing:'ease-in-out',fill:'forwards'}).onfinish=function(){a.remove()}});
 a.addEventListener('click',function(e){if(!e.target.closest('a,button'))w.firstElementChild.click()});
 if(RM)return;setInterval(function(){if(d.hidden||a.matches(':hover,:focus-within'))return;var f=w.firstElementChild;f.style.transition='margin-top 1s ease';f.style.marginTop=-(f.offsetHeight+parseFloat(getComputedStyle(f).marginBottom))+'px';setTimeout(function(){f.style.transition=f.style.marginTop='';w.appendChild(f)},1020)},6000)})();

/* un dia en Verdant */
(function(){var s=$('#dia');if(!s)return;
 var E=$$('.dia-e',s),M=$$('.dia-m',s),O=$('.dia-o',s),ref=$('.dia-f .ref',s),n=E.length,cur=0,timer=0,busy=false,pausa=RM,svg=$('#diar'),NS='http://www.w3.org/2000/svg',c1,CIR=0;
 var T=E.map(function(e){return e.dataset.t}),DUR=7000,VELO=.3;
 function mk(t,a,x){var e=d.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;svg.appendChild(e);return e}
 function draw(){svg.innerHTML='';var W=s.clientWidth,H=s.clientHeight,w=innerWidth,R=w>1024?Math.max(200,(H-350)/2):w>767?W*.329:W*.294,cx=W/2,cy=H/2,k=w>1024?1:w>767?.853:.433,ph=w<768;
  CIR=2*Math.PI*R;mk('circle',{'class':'c0',cx:cx,cy:cy,r:R});c1=mk('circle',{'class':'c1',cx:cx,cy:cy,r:R,transform:'rotate(-90 '+cx+' '+cy+')','stroke-dasharray':CIR/n+' '+CIR*(n-1)/n});c1.style.strokeDashoffset=-cur*CIR/n;
  var L=[[0,-25.7,'middle'],[21.4,-8.6,'start'],[ph?-4:6.9,36.3,'start'],[ph?4:-6.9,36.3,'end'],[-21.4,-8.6,'end']];
  T.forEach(function(t,i){var a=(-90+i*360/n)*Math.PI/180,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),l=L[i];mk('circle',{'class':'p',cx:x,cy:y,r:2*k});
   var tx=x+l[0]*k,ty=y+l[1]*k,b=mk('text',{x:tx,y:ty,'text-anchor':l[2]},t);b.addEventListener('click',function(){go(i,true)});
   var hx=l[2]==='middle'?tx-24:l[2]==='start'?tx-6:tx-42,h=mk('rect',{'class':'hit',x:hx,y:ty-27,width:48,height:44});h.addEventListener('click',function(){go(i,true)})})}
 function put(el,t,vivo){el.innerHTML=t.slice(0,2)+'<s>:</s>'+t.slice(3);el.classList.toggle('tic',!!vivo)}
 function load(m,on){var v=$('video',m);if(!v)return;if(on){if(!v.src&&v.dataset.src){var u='../assets/video/'+v.dataset.src,m=innerWidth<768&&innerHeight>innerWidth?'-m':'';v.poster=u+m+'.jpg';v.src=u+(m||(innerWidth<1025?'-sm':''))+'.mp4'}if(!RM&&!pausa)v.play().catch(function(){})}else v.pause()}
 function arm(){clearTimeout(timer);if(!pausa)timer=setTimeout(function(){go((cur+1)%n)},DUR)}
 function etiqueta(){ref.hidden=M[cur].dataset.k!=='r'}
 function fade(to,cb){if(RM){O.style.opacity=to;if(cb)cb();return}var a=O.animate([{opacity:getComputedStyle(O).opacity},{opacity:to}],{duration:to===1?260:380,easing:'cubic-bezier(.25,.46,.45,.94)'});O.style.opacity=to;a.onfinish=cb||null}
 function go(i,user){if(busy||i===cur)return;busy=true;clearTimeout(timer);var old=cur;cur=(i+n)%n;
  E[old].classList.remove('on');E[cur].classList.add('on');c1.style.strokeDashoffset=-cur*CIR/n;put($('.dia-h',E[cur]),T[cur]);load(M[cur],true);load(M[(cur+1)%n],false);
  fade(1,function(){M[old].classList.remove('on');load(M[old],false);M[cur].classList.add('on');etiqueta();fade(VELO,function(){busy=false;arm()})})}
 $('.dia-n',s).addEventListener('click',function(){go((cur+1)%n,true)});$('.dia-p',s).addEventListener('click',function(){go((cur+n-1)%n,true)});
 var pb=$('.dia-a',s);function pinta(){s.classList.toggle('pausa',pausa);pb.setAttribute('aria-label',pausa?'Reproducir':'Pausar')}
 pb.addEventListener('click',function(){pausa=!pausa;pinta();var v=$('video',M[cur]);if(pausa){clearTimeout(timer);if(v)v.pause()}else{if(v)v.play().catch(function(){});arm()}});pinta();
 var x0=null;s.addEventListener('touchstart',function(e){x0=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});s.addEventListener('touchend',function(e){if(!x0)return;var dx=e.changedTouches[0].clientX-x0[0],dy=e.changedTouches[0].clientY-x0[1];x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)go((cur+(dx<0?1:n-1))%n,true)},{passive:true});
 var f=new Intl.DateTimeFormat('es-MX',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'America/Mexico_City'}).formatToParts(new Date()),g=function(t){return f.find(function(p){return p.type===t}).value.replace('.','')},cap=function(t){return t[0].toUpperCase()+t.slice(1)};
 $('#hoy').textContent=cap(g('weekday'))+', '+g('day')+' '+cap(g('month'))+' '+g('year');
 /* empieza en el momento del dia que corresponde en Leon y muestra esa hora hasta el primer cambio; de noche, el atardecer */
 var ya=new Intl.DateTimeFormat('es-MX',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'America/Mexico_City'}).format(new Date()),dia=ya>=T[0]&&ya<'21:00',ini=n-1;if(dia)T.forEach(function(t,i){if(t<=ya)ini=i});
 E[0].classList.remove('on');M[0].classList.remove('on');cur=ini;E[cur].classList.add('on');M[cur].classList.add('on');var im=$('img',M[cur]);if(im)im.loading='eager';put($('.dia-h',E[cur]),dia?ya:T[cur],dia);
 load(M[cur],true);draw();addEventListener('resize',draw);s.classList.add('go');etiqueta();
 new IntersectionObserver(function(e){if(e[0].isIntersecting)arm();else clearTimeout(timer)}).observe(s)})();

/* carruseles: mover(i) recibe el indice */
function carrusel(sec,n,mover,zona){if(!sec)return;new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();if(!sec.matches('.cas'))$$('img',sec).forEach(function(m){m.loading='eager'})}},{rootMargin:'300px'}).observe(sec);var i=0,p=$('.arr-p',sec),q=$('.arr-n',sec);
 function a(k){k=Math.max(0,Math.min(n-1,k));if(k===i)return;i=k;p.disabled=i===0;q.disabled=i===n-1;mover(i)}
 p.addEventListener('click',function(){a(i-1)});q.addEventListener('click',function(){a(i+1)});var x=null,z=$(zona,sec);z.style.touchAction='pan-y';
 z.addEventListener('pointerdown',function(e){x=e.clientX;e.preventDefault()});addEventListener('pointerup',function(e){if(x===null)return;var dx=e.clientX-x;x=null;if(Math.abs(dx)>45)a(i+(dx<0?1:-1))});addEventListener('pointercancel',function(){x=null});return a}
function on(l,i){l.forEach(function(e,j){e.classList.toggle('on',i===j)})}
/* casas: las flechas pasan todas las imagenes; la ficha y la cuenta cambian con el modelo */
(function(){var s=$('.cas');if(!s)return;var I=$$('.ter-i',s),t=$('.ter-t',s),b=$('.pag b',s),de=$('.pag span',s),B=$$('.cas-t button',s),X=$$('figure',s).map(function(f){return +f.dataset.m}),z=function(k){return (k<10?'0':'')+k};
 var ir=carrusel(s,X.length,function(i){var m=X[i];t.style.transform='translateX('+-100*i+'%)';on(I,m);B.forEach(function(e,k){e.setAttribute('aria-pressed',k===m)});b.textContent=z(i-X.indexOf(m)+1);de.textContent=z(X.lastIndexOf(m)-X.indexOf(m)+1)},'.ter-v');
 B.forEach(function(e,k){e.addEventListener('click',function(){ir(X.indexOf(k))})})})();
(function(){var s=$('.nat');if(!s)return;var I=$$('.nat-i',s),T=$$('.nat-t',s);function m(i){T.forEach(function(t){t.style.transform='translateX('+-100*(i+ +t.dataset.d)+'%)'});on(I,i)}T.forEach(function(t){t.style.transition='none'});m(0);requestAnimationFrame(function(){requestAnimationFrame(function(){T.forEach(function(t){t.style.transition=''})})});carrusel(s,I.length,m,'.nat-c')})();

/* video en ventana: cualquier [data-video="nombre"] */
$$('[data-video]').forEach(function(b){b.addEventListener('click',function(){var g=d.createElement('dialog');g.className='pop';g.setAttribute('aria-label','Video');
 g.innerHTML='<div><button type="button" aria-label="Cerrar video"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="m.5.5 15 15M15.500.5l-15 15"/></svg></button><video controls autoplay muted playsinline src="../assets/video/'+b.dataset.video+(innerWidth<800?'-sm':'')+'.mp4" poster="../assets/video/'+b.dataset.video+'.jpg"></video></div>';
 d.body.appendChild(g);g.showModal();requestAnimationFrame(function(){g.classList.add('on')});function c(){g.classList.remove('on');setTimeout(function(){if(g.open)g.close();g.remove();b.focus()},300)}
 g.addEventListener('cancel',function(e){e.preventDefault();c()});g.addEventListener('click',function(e){if(e.target===g||e.target.closest('button'))c()})})});

/* ficha de lote: la comparten portada, terrenos y disponibilidad */
window.fichaLote=function(l,extra){return '<button type="button" class="lot-x" aria-label="Cerrar lote"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="m.5.5 15 15M15.5.5l-15 15"/></svg></button><div class="lot-m">'+VD.thumb(l,60).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')+'<span class="ref">Imagen de referencia</span></div><div class="lot-c"><h2>Lote '+l.n+'</h2><dl><div><dt>Superficie</dt><dd>'+l.m2+' m²</dd></div><div><dt>Sección</dt><dd>Sección '+l.sec+'</dd></div><div><dt>Estatus</dt><dd class="st st-'+l.st+'">'+VD.estatus[l.st]+'</dd></div>'+(l.verde?'<div class="lot-v"><dt>Ubicación</dt><dd>Junto a áreas verdes</dd></div>':'')+'</dl><p class="lot-n">Datos de muestra. Confirma la disponibilidad con un asesor.</p><button type="button" class="btn btn-g" data-visita="'+l.n+'"><span>Agenda tu visita</span></button>'+(extra||'')+'</div>'};
/* plano de portada y terrenos */
(function(){var p=$('#plano'),l=$('#lote'),P;if(!p||!window.VD)return;
 P=VD.plano(p,{onselect:function(x){l.hidden=!x;l.parentNode.classList.toggle('pla-e',!!x);var tp=$('.vd-tip',p);if(tp)tp.classList.remove('is-in');if(x){l.innerHTML=fichaLote(x);l.scrollTop=0}}});
 var B=$$('.disp-b [data-lotes]'),D=VD.lots.filter(function(x){return x.st==='d'}).length;$('#lotes-n').textContent=D+' disponibles';
 l.addEventListener('click',function(e){if(e.target.closest('.lot-x')){P.select(null);$('[data-z="0"]',p).click()}});
 $$('[data-lotes]').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.lotes;P.filter(v?{st:v}:{});B.forEach(function(e){e.setAttribute('aria-pressed',e.dataset.lotes===v)})})})})();

/* testimonios: se deslizan solos con el dedo; las flechas avanzan una ficha */
(function(){var s=$('.tes');if(!s)return;var t=$('.tes-t',s),p=$('.arr-p',s),q=$('.arr-n',s);function paso(){return t.children[1].offsetLeft-t.children[0].offsetLeft}
 function m(){p.disabled=t.scrollLeft<4;q.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-4}
 p.onclick=function(){t.scrollBy({left:-paso(),behavior:RM?'auto':'smooth'})};q.onclick=function(){t.scrollBy({left:paso(),behavior:RM?'auto':'smooth'})};t.addEventListener('scroll',m,{passive:true});addEventListener('resize',m);m()})();

/* pie: abre WhatsApp con el nombre escrito */
var ff=$('#ftf');if(ff)ff.addEventListener('submit',function(e){e.preventDefault();var n=ff.nombre.value.trim();window.open((window.VD?VD.wa:'https://wa.me/524291522866')+'?text='+encodeURIComponent('Hola'+(n?', soy '+n:'')+'. Quiero más información de Verdant.'),'_blank','noopener')});

/* avance: lupa que se arrastra sobre la toma aerea (al doble de tamano) */
(function(){var z=$('#lupa');if(!z)return;var g=$('.lu-g',z),b=$('i',g),x=0,y=0,p=null;
 function put(){var w=z.clientWidth,h=z.clientHeight;x=Math.max(-113,Math.min(w-113,x));y=Math.max(-113,Math.min(h-113,y));g.style.transform='translate('+x+'px,'+y+'px)';b.style.backgroundSize=w*2+'px '+h*2+'px';b.style.backgroundPosition=-(2*(x+113)-113)+'px '+-(2*(y+113)-113)+'px';g.setAttribute('aria-valuenow',Math.round((x+113)/w*100));g.setAttribute('aria-valuetext',Math.round((x+113)/w*100)+'% a lo ancho, '+Math.round((y+113)/h*100)+'% a lo alto')}
 g.addEventListener('pointerdown',function(e){p=[e.clientX-x,e.clientY-y];g.setPointerCapture(e.pointerId);e.preventDefault();g.focus({preventScroll:true})});g.addEventListener('pointermove',function(e){if(p){x=e.clientX-p[0];y=e.clientY-p[1];put()}});['pointerup','pointercancel'].forEach(function(t){g.addEventListener(t,function(){p=null})});
 g.addEventListener('keydown',function(e){var k={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key];if(k){e.preventDefault();x+=k[0];y+=k[1];put()}});put();addEventListener('resize',put);
 $('.lu-b').addEventListener('click',function(){var o=this,q=d.createElement('dialog');q.className='pop cerca';q.setAttribute('aria-label','El terreno desde el aire');q.innerHTML='<div><button type="button" aria-label="Cerrar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="m.5.5 15 15M15.5.5l-15 15"/></svg></button><p><img src="img/av-mapa.webp" alt="El terreno, las calles vecinas y la ciudad desde el aire"></p></div>';d.body.appendChild(q);q.showModal();var s=$('p',q);s.scrollLeft=s.scrollWidth;s.scrollTop=s.scrollHeight*.35;requestAnimationFrame(function(){q.classList.add('on')});function c(){q.classList.remove('on');setTimeout(function(){if(q.open)q.close();q.remove();o.focus()},300)}q.addEventListener('cancel',function(e){e.preventDefault();c()});q.addEventListener('click',function(e){if(e.target===q||e.target.closest('button'))c()})})})();
/* avance: tomas. La anterior se recoge hacia la izquierda y la nueva pasa de 1.1 a 1 */
(function(){var s=$('.av-s');if(!s)return;var L=$$('.sl',s),b=$('.pag b',s),n=L.length,i=0,t=0,sub=$('.sl-s img',s);
 new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();$$('img',s).forEach(function(m){m.loading='eager'})}},{rootMargin:'400px'}).observe(s);
 function go(k){k=(k+n)%n;if(k===i)return;clearTimeout(t);L.forEach(function(e){e.classList.remove('va')});L[i].classList.add('va');L[i].classList.remove('on');L[k].classList.add('on');i=k;b.textContent='0'+(k+1);sub.src='img/av-'+((k+1)%n+1)+'a.webp';ina();t=setTimeout(function(){L.forEach(function(e){e.classList.remove('va')})},RM?0:820)}
 function ina(){L.forEach(function(e,k){e.inert=innerWidth>767&&k!==i})}ina();addEventListener('resize',ina);
 $('.arr-p',s).addEventListener('click',function(){go(i-1)});$('.arr-n',s).addEventListener('click',function(){go(i+1)})})();

/* preguntas: abre y cierra con altura animada; sin JS funciona como details */
$$('.ac details').forEach(function(x){var c=x.lastElementChild,a;$('summary',x).addEventListener('click',function(e){if(RM)return;e.preventDefault();var ab=x.open&&!x.classList.contains('cierra'),h=x.open?c.offsetHeight:0;if(a)a.cancel();x.classList.toggle('cierra',ab);x.open=true;a=c.animate([{height:h+'px'},{height:(ab?0:c.scrollHeight)+'px'}],{duration:300,easing:'ease-in-out'});a.onfinish=function(){if(ab){x.open=false;x.classList.remove('cierra')}a=null}})});

/* contacto: valida y abre WhatsApp con el mensaje listo; no envia ni guarda datos */
(function(){var f=$('#ctf');if(!f)return;var E=f.elements,m=$('.gp-m',f),mb=$('.mas-b',f),ok=$('.ct-ok',f);
 var q=new URLSearchParams(location.search).get('lote');if(q&&/^\d{1,3}$/.test(q))E.lote.value=q;
 var t=new Date(Date.now()+864e5),iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};E.desde.min=E.hasta.min=iso(t);E.desde.addEventListener('change',function(){E.hasta.min=E.desde.value||iso(t)});
 mb.addEventListener('click',function(){var o=m.classList.toggle('on');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Ocultar comentarios':'Agregar comentarios');if(o)E.mensaje.focus({preventScroll:true})});
 function err(e,msg){var g=e.closest('.gp,.gp-c'),old=$('.er',g);if(old)old.remove();if(msg){var p=d.createElement('p');p.className='er';p.id='er-'+e.name;p.textContent=msg;g.appendChild(p);e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',p.id)}else{e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby')}return !msg}
 var R={nombre:function(){return E.nombre.value.trim().length<2?'Escribe tu nombre.':''},correo:function(){var v=E.correo.value.trim();return v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'Revisa tu correo.':''},tel:function(){return E.tel.value.replace(/\D/g,'').length!==10?'Escribe tu teléfono a 10 dígitos.':''},lote:function(){var v=E.lote.value.trim();return v&&!(window.VD&&VD.lot(+v))?'Ese lote no aparece en el plano.':''},hasta:function(){var a=E.desde.value,b=E.hasta.value;return (a&&a<iso(t))||(b&&b<iso(t))?'Elige días a partir de mañana.':a&&b&&b<a?'El segundo día va después del primero.':''},acepto:function(){return E.acepto.checked?'':'Acepta el aviso de privacidad para continuar.'}};
 var visto=false;function una(k){return err(E[k],R[k]())}Object.keys(R).forEach(function(k){['input','change'].forEach(function(ev){E[k].addEventListener(ev,function(){if(visto)una(k)})})});E.desde.addEventListener('change',function(){if(visto)una('hasta')});
 function dia(v){return new Date(v+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'long'})}
 f.addEventListener('submit',function(e){e.preventDefault();visto=true;ok.textContent='';var mal=Object.keys(R).filter(function(k){return !una(k)});if(mal.length){E[mal[0]].focus();return}
  var a=E.desde.value,b=E.hasta.value,L=['Hola, soy '+E.nombre.value.trim()+'. Quiero visitar el showroom de Altacia.'];
  if(a||b)L.push('Puedo ir '+(a&&b&&a!==b?'del '+dia(a)+' al '+dia(b):'el '+dia(a||b))+'.');if(E.lote.value.trim())L.push('Me interesa el lote '+E.lote.value.trim()+'.');if(E.superficie.value)L.push('Superficie: '+E.superficie.value+'.');if(E.tema.value)L.push('Quiero saber sobre: '+E.tema.value+'.');if(E.mensaje.value.trim())L.push(E.mensaje.value.trim());
  L.push('Teléfono: '+E.lada.value+' '+E.tel.value.trim());if(E.correo.value.trim())L.push('Correo: '+E.correo.value.trim());
  var u=(window.VD?VD.wa:'https://wa.me/524291522866')+'?text='+encodeURIComponent(L.join('\n')),l=d.createElement('a');window.open(u,'_blank','noopener');l.href=u;l.target='_blank';l.rel='noopener';l.textContent='Abrir WhatsApp de nuevo';ok.textContent='Tu mensaje está listo en WhatsApp. Falta que lo envíes. ';ok.appendChild(l)})})();
})();
