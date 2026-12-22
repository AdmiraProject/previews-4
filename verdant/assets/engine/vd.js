/* Verdant shared engine: plano interactivo, recorrido virtual, galería, agenda de visita, video diferido.
   Each version styles it through --vd-* custom properties (see vd.css). */
(function(){
'use strict';
var me=document.currentScript,BASE=me.src.replace(/engine\/vd\.js.*$/,'');
var WA='524291522866',TEL='+524291522866';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
var ST={d:'Disponible',a:'Apartado',n:'No disponible'};
var I={x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 5l14 14M19 5L5 19"/></svg>',
l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 4l-8 8 8 8"/></svg>',
r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 4l8 8-8 8"/></svg>',
p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 5v14M5 12h14"/></svg>',
m:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 12h14"/></svg>',
f:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/></svg>'};

/* ---------- lotes ---------- */
var D=window.VLOTS||{w:1510,h:855,rows:[]};
var lots=D.rows.map(function(r){var p=r[5],xs=[p[0],p[2],p[4],p[6]],ys=[p[1],p[3],p[5],p[7]];
 return{n:r[0],sec:r[1],m2:r[2],st:r[3],verde:!!r[4],pts:p,cx:(xs[0]+xs[1]+xs[2]+xs[3])/4,cy:(ys[0]+ys[1]+ys[2]+ys[3])/4,
 x0:Math.min.apply(0,xs),x1:Math.max.apply(0,xs),y0:Math.min.apply(0,ys),y1:Math.max.apply(0,ys)}});
var byN={};lots.forEach(function(l){byN[l.n]=l});
function match(l,f){f=f||{};return(!f.sec||f.sec===l.sec)&&(!f.st||f.st===l.st)&&(f.min==null||l.m2>=f.min)&&(f.max==null||l.m2<=f.max)&&(!f.verde||l.verde)}
/* recorte del plano centrado en un lote: para tarjetas */
function thumb(l,pad){pad=pad||46;var s=Math.max(l.x1-l.x0,l.y1-l.y0)+pad*2,x=clamp(l.cx-s/2,0,D.w-s),y=clamp(l.cy-s/2,0,D.h-s);
 return '<svg class="vd-thumb" viewBox="'+[x,y,s,s].map(function(v){return v.toFixed(1)}).join(' ')+'" role="img" aria-label="Ubicación del lote '+l.n+' en el plano"><image href="'+BASE+'img/plano.webp" width="'+D.w+'" height="'+D.h+'"/><polygon class="vd-lot is-'+l.st+' is-on" points="'+l.pts.join(' ')+'"/></svg>'}

/* VD.plano(el,{onselect,filter,compact}) -> {filter(f),select(n),reset(),count} */
function plano(root,o){o=o||{};root.classList.add('vd-plano');
 var stage=el('div','vd-stage'),svg=sv('svg',{viewBox:'0 0 '+D.w+' '+D.h,'class':'vd-svg',role:'group','aria-label':'Plano de lotes de Verdant'}),g=sv('g',{});
 g.appendChild(sv('image',{href:BASE+'img/plano.webp',width:D.w,height:D.h}));
 var poly={};lots.forEach(function(l){var p=sv('polygon',{points:l.pts.join(' '),'class':'vd-lot is-'+l.st,'data-n':l.n});poly[l.n]=p;g.appendChild(p)});
 svg.appendChild(g);stage.appendChild(svg);
 var tip=el('div','vd-tip');stage.appendChild(tip);
 var zoom=el('div','vd-zoom','<button type="button" data-z="1" aria-label="Acercar">'+I.p+'</button><button type="button" data-z="-1" aria-label="Alejar">'+I.m+'</button><button type="button" data-z="0" aria-label="Ver plano completo">'+I.h+'</button>');stage.appendChild(zoom);
 stage.appendChild(el('span','vd-ref','Imagen de referencia'));
 var leg=el('div','vd-legend','<span class="is-d">Disponible</span><span class="is-a">Apartado</span><span class="is-n">No disponible</span><em class="vd-mock">Datos de muestra</em>');
 root.appendChild(stage);root.appendChild(leg);
 var k=1,tx=0,ty=0,sel=null,f=o.filter||{},raf=0,W=function(){return stage.clientWidth},H=function(){return stage.clientHeight},base=1;
 function fit(){base=Math.max(W()/D.w,H()/D.h);if(o.contain)base=Math.min(W()/D.w,H()/D.h)}
 function put(anim){k=clamp(k,1,7);var s=base*k,w=D.w*s,h=D.h*s;tx=w<=W()?(W()-w)/2:clamp(tx,W()-w,0);ty=h<=H()?(H()-h)/2:clamp(ty,H()-h,0);
  svg.style.transition=anim&&!RM?'transform .7s cubic-bezier(.22,.8,.24,1)':'none';svg.style.width=D.w*base+'px';svg.style.height=D.h*base+'px';svg.style.transform='translate('+tx+'px,'+ty+'px) scale('+k+')';stage.classList.toggle('is-zoom',k>1.01)}
 function zoomAt(nk,px,py,anim){nk=clamp(nk,1,7);var r=nk/k;tx=px-(px-tx)*r;ty=py-(py-ty)*r;k=nk;put(anim)}
 function center(l){var nk=Math.max(k,W()<600?3.6:2.6);k=nk;tx=W()/2-l.cx*base*k;ty=H()/2-l.cy*base*k;put(true)}
 function apply(){var c=0;lots.forEach(function(l){var ok=match(l,f);if(ok)c++;poly[l.n].classList.toggle('is-off',!ok)});api.count=c;root.dispatchEvent(new CustomEvent('vd:count',{detail:c}));return c}
 function select(n,quiet){if(sel)poly[sel].classList.remove('is-on');sel=n&&byN[n]?n:null;if(sel){var p=poly[sel];p.classList.add('is-on');g.appendChild(p);if(!quiet)center(byN[sel])}
  if(o.onselect)o.onselect(sel?byN[sel]:null);root.dispatchEvent(new CustomEvent('vd:select',{detail:sel?byN[sel]:null}))}
 var ptr={},drag=null,moved=false,pinch=0;
 stage.addEventListener('pointerdown',function(e){if(e.target.closest('.vd-zoom'))return;ptr[e.pointerId]=[e.clientX,e.clientY];moved=false;drag=[e.clientX-tx,e.clientY-ty,e.clientX,e.clientY];pinch=0});
 addEventListener('pointermove',function(e){if(!ptr[e.pointerId])return;ptr[e.pointerId]=[e.clientX,e.clientY];var ks=Object.keys(ptr),b=stage.getBoundingClientRect();
  if(ks.length===2){var a=ptr[ks[0]],c=ptr[ks[1]],d=Math.hypot(a[0]-c[0],a[1]-c[1]);if(pinch)zoomAt(k*d/pinch,(a[0]+c[0])/2-b.left,(a[1]+c[1])/2-b.top);pinch=d;moved=true;return}
  if(drag&&(moved||Math.hypot(e.clientX-drag[2],e.clientY-drag[3])>5)&&(D.w*base*k>W()+2||(k>1.01&&D.h*base*k>H()+2))){moved=true;tx=e.clientX-drag[0];ty=e.clientY-drag[1];stage.classList.add('is-drag');put()}});
 function up(e){delete ptr[e.pointerId];pinch=0;if(!Object.keys(ptr).length){drag=null;stage.classList.remove('is-drag')}}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 stage.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();var b=stage.getBoundingClientRect();zoomAt(k*Math.exp(-e.deltaY*.01),e.clientX-b.left,e.clientY-b.top)},{passive:false});
 stage.addEventListener('dblclick',function(e){if(e.target.closest('.vd-zoom'))return;var b=stage.getBoundingClientRect();zoomAt(k*1.8,e.clientX-b.left,e.clientY-b.top,true)});
 svg.addEventListener('click',function(e){var n=e.target.getAttribute&&e.target.getAttribute('data-n');if(!n||moved)return;var l=byN[n];if(!match(l,f))return;select(l.n)});
 svg.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var n=e.target.getAttribute('data-n');if(!n||moved||!match(byN[n],f)){tip.classList.remove('is-in');return}var l=byN[n],b=stage.getBoundingClientRect();tip.textContent='Lote '+l.n+' · '+ST[l.st];tip.style.left=clamp(e.clientX-b.left,80,W()-80)+'px';tip.style.top=e.clientY-b.top-14+'px';tip.classList.add('is-in')});
 svg.addEventListener('pointerleave',function(){tip.classList.remove('is-in')});
 zoom.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var z=+b.dataset.z;if(!z){k=1;put(true)}else zoomAt(z>0?k*1.6:k/1.6,W()/2,H()/2,true)});
 var api={filter:function(n){f=n||{};if(sel&&!match(byN[sel],f))select(null);return apply()},select:select,reset:function(){f={};k=1;select(null);put(true);return apply()},list:function(){return lots.filter(function(l){return match(l,f)})},count:0,el:root};
 new ResizeObserver(function(){fit();put();if(sel)center(byN[sel])}).observe(stage);fit();put();apply();return api}

/* ---------- recorrido virtual ---------- */
var ESC=[
{id:'aereo',t:'Vista aérea',img:'maestro-1',k:'r',c:[.4,.3],z:1.25,hs:[[.285,.185,'acceso','Acceso principal'],[.308,.27,'casa-club','Casa club'],[.375,.31,'alberca','Alberca'],[.52,.36,'calle','Calles interiores'],[.71,.40,'parque','Parque']]},
{id:'acceso',t:'Acceso',img:'acceso',k:'r',c:[.46,.55],z:1.2,hs:[[.465,.63,'casa-club','Entrar a la casa club'],[.16,.42,'aereo','Volver a la vista aérea']]},
{id:'casa-club',t:'Casa club',img:'casa-club-frente',k:'r',c:[.5,.55],z:1.2,hs:[[.475,.63,'alberca','Pasar a la alberca'],[.08,.70,'acceso','Ir al acceso']]},
{id:'alberca',t:'Alberca y terraza',img:'casa-club-alberca',k:'r',c:[.5,.58],z:1.2,hs:[[.2,.56,'casa-club','Volver a la casa club'],[.86,.6,'juegos','Ir a los juegos infantiles']]},
{id:'calle',t:'Calles interiores',img:'calle',k:'r',c:[.42,.6],z:1.2,hs:[[.35,.63,'parque','Seguir al parque'],[.72,.42,'aereo','Volver a la vista aérea']]},
{id:'parque',t:'Parque',img:'parque-sur',k:'r',c:[.5,.5],z:1.2,hs:[[.52,.44,'juegos','Juegos infantiles'],[.3,.66,'calle','Volver a la calle']]},
{id:'juegos',t:'Juegos infantiles',img:'juegos',k:'r',c:[.5,.5],z:1.15,hs:[[.36,.2,'parque','Volver al parque'],[.88,.12,'alberca','Ir a la alberca']]},
{id:'terreno',t:'El terreno hoy',vid:'valle',k:'f',c:[.5,.5],z:1.08,hs:[[.5,.42,'aereo','Ver cómo será']]},
{id:'showroom',t:'Showroom en Altacia',img:'showroom-4',k:'f',c:[.5,.55],z:1.15,hs:[[.5,.3,'aereo','Volver a la vista aérea']]}];
function tour(root,o){o=o||{};var S=o.scenes||ESC,ix={};S.forEach(function(s,i){ix[s.id]=i});root.classList.add('vd-tour');
 var view=el('div','vd-view'),lay=el('div','vd-lay'),hint=el('div','vd-hint','Arrastra para mirar alrededor'),cap=el('div','vd-cap'),strip=el('div','vd-strip');
 view.tabIndex=0;view.setAttribute('role','application');view.setAttribute('aria-label','Recorrido virtual. Usa las flechas para mirar alrededor.');
 var nav=el('div','vd-tnav','<button type="button" data-d="-1" aria-label="Escena anterior">'+I.l+'</button><button type="button" data-d="1" aria-label="Escena siguiente">'+I.r+'</button><button type="button" data-d="f" aria-label="Pantalla completa">'+I.f+'</button>');
 view.append(lay,hint,cap,nav);root.append(view,strip);
 S.forEach(function(s,i){var b=el('button','vd-th','<img loading="lazy" alt="" src="'+BASE+(s.vid?'video/'+s.vid+'.jpg':'img/'+s.img+'-sm.webp')+'"><span>'+s.t+'</span>');b.type='button';b.onclick=function(){go(i,true)};strip.appendChild(b)});
 var cur=-1,node=null,x=0,y=0,vx=0,vy=0,mw=0,mh=0,ar=1.6,touched=false,t0=0,run=false,seen=false;
 function size(){var W=view.clientWidth,H=view.clientHeight,s=S[cur];if(!s)return;var z=s.z*(W<700?1.05:1);var w=Math.max(W*z,H*z*ar),h=w/ar;mw=w-W;mh=h-H;node.style.width=w+'px';node.style.height=h+'px'}
 function draw(){x=clamp(x,-mw,0);y=clamp(y,-mh,0);if(node)node.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'}
 function loop(t){if(!run)return;if(!drag){if(Math.abs(vx)+Math.abs(vy)>.05){x+=vx;y+=vy;vx*=.94;vy*=.94}else if(!touched&&!RM){x=-mw*clamp(S[cur].c[0]+Math.sin((t-t0)/9000)*.35,0,1)}draw()}requestAnimationFrame(loop)}
 function go(i,user){i=(i+S.length)%S.length;if(i===cur)return;var s=S[i],old=node;cur=i;if(user)touched=false;
  node=el('div','vd-scene');var m;if(s.vid){m=el('video');m.muted=m.loop=m.playsInline=true;m.setAttribute('muted','');m.setAttribute('playsinline','');m.poster=BASE+'video/'+s.vid+'.jpg';m.src=BASE+'video/'+s.vid+(innerWidth<800?'-sm':'')+'.mp4';ar=16/9;if(seen)m.play().catch(function(){})}
  else{m=el('img');m.alt=s.t+' de Verdant, imagen de referencia';if(s.k==='f')m.alt=s.t;m.draggable=false;m.src=BASE+'img/'+s.img+(innerWidth<800?'-sm':'')+'.webp';ar=AR[s.img]||16/9;if(innerWidth<800){var big=new Image();big.onload=function(){m.src=big.src};big.src=BASE+'img/'+s.img+'.webp'}}
  node.appendChild(m);s.hs.forEach(function(h){var b=el('button','vd-hs'+(h[0]>.68?' is-left':''),'<i></i><span>'+h[3]+'</span>');b.type='button';b.style.left=h[0]*100+'%';b.style.top=h[1]*100+'%';b.onclick=function(e){e.stopPropagation();if(!dragged)go(ix[h[2]],true)};node.appendChild(b)});
  lay.appendChild(node);size();x=-mw*s.c[0];y=-mh*s.c[1];vx=vy=0;draw();t0=performance.now();var nn=node;requestAnimationFrame(function(){requestAnimationFrame(function(){nn.classList.add('is-in')})});if(old)setTimeout(function(){old.remove()},900);
  cap.innerHTML='<b>'+s.t+'</b>'+(s.k==='r'?'<span>Imagen de referencia</span>':'<span>Toma real</span>');
  $$('.vd-th',strip).forEach(function(b,j){b.classList.toggle('is-on',j===i);b.setAttribute('aria-current',j===i)});var a=strip.children[i];if(user)strip.scrollTo({left:a.offsetLeft-strip.clientWidth/2+a.clientWidth/2,behavior:RM?'auto':'smooth'});
  root.dispatchEvent(new CustomEvent('vd:scene',{detail:s}))}
 var AR={'maestro-1':16/9,acceso:2,'casa-club-frente':1.6,'casa-club-alberca':1.6,calle:16/9,'parque-sur':16/9,juegos:2248/1511,'showroom-4':1600/876};
 var drag=null,dragged=false;
 view.addEventListener('pointerdown',function(e){if(e.target.closest('.vd-tnav'))return;drag=[e.clientX,e.clientY,x,y,e.clientX,e.clientY];dragged=false;vx=vy=0});
 addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(!dragged&&Math.hypot(dx,dy)<6)return;dragged=true;touched=true;view.classList.add('is-drag');hint.classList.add('is-out');x=drag[2]+dx;y=drag[3]+dy;vx=e.clientX-drag[4];vy=e.clientY-drag[5];drag[4]=e.clientX;drag[5]=e.clientY;draw()});
 function up(){drag=null;view.classList.remove('is-drag');setTimeout(function(){dragged=false},0)}addEventListener('pointerup',up);addEventListener('pointercancel',up);
 view.addEventListener('keydown',function(e){var d={ArrowLeft:[14,0],ArrowRight:[-14,0],ArrowUp:[0,14],ArrowDown:[0,-14]}[e.key];if(d&&e.target===view){e.preventDefault();touched=true;hint.classList.add('is-out');vx=d[0];vy=d[1]}});
 nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.d==='f'){if(document.fullscreenElement||root.classList.contains('is-full')){if(document.fullscreenElement)document.exitFullscreen();root.classList.remove('is-full')}else if(root.requestFullscreen)root.requestFullscreen();else root.classList.add('is-full')}else go(cur+ +b.dataset.d,true)});
 new ResizeObserver(function(){var a=mw?x/mw:-.5,b=mh?y/mh:-.5;size();x=a*mw;y=b*mh;draw()}).observe(view);
 new IntersectionObserver(function(es){seen=run=es[0].isIntersecting;var v=node&&$('video',node);if(v)run?v.play().catch(function(){}):v.pause();if(run)requestAnimationFrame(loop)}).observe(view);
 go(ix[o.start]||0);return{go:function(id){go(typeof id==='number'?id:ix[id],true)},scenes:S}}

/* ---------- capa (dialog) ---------- */
function layer(cls,label){var d=el('dialog','vd-dlg '+cls);d.setAttribute('aria-label',label);document.body.appendChild(d);
 d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-vd-close]'))shut()});d.addEventListener('cancel',function(e){e.preventDefault();shut()});
 function shut(){d.classList.remove('is-in');document.documentElement.classList.remove('vd-lock');setTimeout(function(){d.close();d.remove()},RM?0:320)}
 d.shut=shut;document.documentElement.classList.add('vd-lock');d.showModal();requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('is-in')})});return d}
/* galería: [data-vd-gal] contiene [data-src] (opcional data-cat, data-cap, data-kind="r|f"); filtros [data-vd-cat] */
function box(items,i){var d=layer('vd-box','Galería'),n=items.length;d.innerHTML='<button class="vd-x" data-vd-close aria-label="Cerrar">'+I.x+'</button><button class="vd-prev" aria-label="Anterior">'+I.l+'</button><button class="vd-next" aria-label="Siguiente">'+I.r+'</button><figure><div class="vd-m"></div><figcaption></figcaption></figure>';
 function show(){var a=items[i],s=a.dataset.src,v=/\.mp4/.test(s),m=$('.vd-m',d);m.innerHTML=v?'<video src="'+s+'" autoplay muted loop playsinline></video>':'<img src="'+s+'" alt="'+esc(a.dataset.cap||'')+'">';
  $('figcaption',d).innerHTML='<span>'+esc(a.dataset.cap||'')+(a.dataset.kind==='r'?' · Imagen de referencia':'')+'</span><span>'+(i+1)+' / '+n+'</span>'}
 function mv(k){i=(i+k+n)%n;show()}$('.vd-prev',d).onclick=function(){mv(-1)};$('.vd-next',d).onclick=function(){mv(1)};d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)});
 var sx=null;d.addEventListener('pointerdown',function(e){sx=e.clientX});d.addEventListener('pointerup',function(e){if(sx!=null&&Math.abs(e.clientX-sx)>50)mv(e.clientX<sx?1:-1);sx=null});show()}

/* ---------- agenda de visita ---------- */
function days(){var a=[],d=new Date();while(a.length<10){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);if(d.getDay()&&!/^(0-1|1-[1-5]|4-1|8-16|10-20|11-(24|25|31))$/.test(d.getMonth()+'-'+d.getDate()))a.push(d)}return a}
function visita(o){o=o||{};var lot=o.lote?byN[o.lote]:null,d=layer('vd-visit','Agenda tu visita'),st={day:null,h:null,name:'',tel:'',mail:'',modo:o.modo||'visita'},DD=days(),step=1;
 function head(t,s){return '<button class="vd-x" data-vd-close aria-label="Cerrar">'+I.x+'</button><h2>'+t+'</h2>'+(s?'<p>'+s+'</p>':'')}
 function r(){var w=$('.vd-in',d)||d.appendChild(el('div','vd-in'));w.scrollTop=0;
  if(step===1){w.innerHTML=head(o.modo==='info'?'Pide información':'Agenda tu visita',lot?'Lote '+lot.n+', sección '+lot.sec+'. Te recibimos en el showroom de Verdant en Altacia.':'Te recibimos en el showroom de Verdant, en Centro Comercial Altacia.')+
   '<form novalidate><label>Nombre<input name="name" autocomplete="name" value="'+esc(st.name)+'"></label><label>WhatsApp<input name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="477 000 0000" value="'+esc(st.tel)+'"></label><label>Correo (opcional)<input name="mail" type="email" autocomplete="email" value="'+esc(st.mail)+'"></label><button class="vd-btn" type="submit">'+(o.modo==='info'?'Continuar en WhatsApp':'Elegir día')+'</button></form>';
   var f=$('form',w);f.onsubmit=function(e){e.preventDefault();$$('.vd-err',f).forEach(function(n){n.remove()});var bad=null;function err(n,t){var i=f.elements[n];i.setAttribute('aria-invalid','true');i.parentNode.appendChild(el('small','vd-err',t));bad=bad||i}
    ['name','tel','mail'].forEach(function(n){st[n]=f.elements[n].value.trim();f.elements[n].removeAttribute('aria-invalid')});
    if(st.name.length<2)err('name','Escribe tu nombre.');var t=st.tel.replace(/\D/g,'');if(t.length<10||t.length>13)err('tel','Escribe un número de 10 dígitos.');if(st.mail&&!/^\S+@\S+\.\S{2,}$/.test(st.mail))err('mail','Revisa tu correo.');
    if(bad){bad.focus();return}if(o.modo==='info')return send();step=2;r()}}
  if(step===2){w.innerHTML=head('¿Cuándo te queda mejor?','Elige un día y un horario. Un asesor confirma la hora exacta por WhatsApp.')+'<div class="vd-days" role="group" aria-label="Día">'+DD.map(function(x,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(st.day===i)+'"><small>'+x.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','')+'</small><b>'+x.getDate()+'</b><small>'+x.toLocaleDateString('es-MX',{month:'short'}).replace('.','')+'</small></button>'}).join('')+'</div><div class="vd-hours" role="group" aria-label="Horario preferido">'+['Por la mañana','Al mediodía','Por la tarde'].map(function(h){return '<button type="button" data-h="'+h+'" aria-pressed="'+(st.h===h)+'">'+h+'</button>'}).join('')+'</div><div class="vd-row"><button type="button" class="vd-back">Atrás</button><button type="button" class="vd-btn" '+(st.day!=null&&st.h?'':'disabled')+'>Continuar</button></div>';
   var sc=$('.vd-days',w);$$('[data-i]',w).forEach(function(b){b.onclick=function(){st.day=+b.dataset.i;upd()}});$$('[data-h]',w).forEach(function(b){b.onclick=function(){st.h=b.dataset.h;upd()}});
   function upd(){$$('[data-i]',w).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.i===st.day)});$$('[data-h]',w).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.h===st.h)});$('.vd-btn',w).disabled=!(st.day!=null&&st.h)}
   $('.vd-back',w).onclick=function(){step=1;r()};$('.vd-btn',w).onclick=send}
  if(step===3){w.innerHTML=head('Falta un paso','Envía el mensaje en WhatsApp y un asesor te responde'+(st.h?' para confirmar tu cita':'')+'.')+(st.h?'<dl><div><dt>Día</dt><dd>'+fd()+'</dd></div><div><dt>Horario</dt><dd>'+st.h+'</dd></div><div><dt>Lugar</dt><dd>Showroom Verdant, Altacia</dd></div>'+(lot?'<div><dt>Lote</dt><dd>'+lot.n+'</dd></div>':'')+'</dl>':'')+'<a class="vd-btn" target="_blank" rel="noopener" href="'+url()+'">Abrir WhatsApp</a>'}
  var fi=$('input,.vd-btn',w);if(fi&&innerWidth>700)fi.focus({preventScroll:true})}
 function fd(){return DD[st.day].toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})}
 function url(){var m=o.modo==='info'?'Hola, soy '+st.name+'. Quiero más información de Verdant.':'Hola, soy '+st.name+'. Quiero agendar la cita en el showroom de Altacia el '+fd()+', '+st.h.toLowerCase()+'.';if(lot)m+=' Me interesa el lote '+lot.n+' (sección '+lot.sec+').';if(st.mail)m+=' Mi correo: '+st.mail;return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)}
 function send(){step=3;r()}r()}

/* ---------- arranque ---------- */
function vids(){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.v){v.src=BASE+'video/'+v.dataset.v+(v.hasAttribute('data-m')&&innerWidth<600&&innerHeight>innerWidth?'-m':innerWidth<800?'-sm':'')+'.mp4'}if(!RM&&!v.dataset.userPaused)v.play().catch(function(){})}else v.pause()})},{rootMargin:'25% 0px'});
 $$('video[data-v]').forEach(function(v){v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');if(!v.poster)v.poster=BASE+'video/'+v.dataset.v+'.jpg';io.observe(v)})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-visita],[data-info],a[href*="#agenda"]');if(b){e.preventDefault();visita({lote:b.dataset.visita||null,modo:b.hasAttribute('data-info')?'info':'visita'});return}
 var g=e.target.closest('[data-vd-gal] [data-src]');if(g){e.preventDefault();var it=$$('[data-src]',g.closest('[data-vd-gal]')).filter(function(n){return !n.hidden});box(it,it.indexOf(g));return}
 var c=e.target.closest('[data-vd-cat]');if(c){var G=$(c.dataset.for||'[data-vd-gal]'),v=c.dataset.vdCat;$$('[data-vd-cat]').filter(function(n){return (n.dataset.for||'')===(c.dataset.for||'')}).forEach(function(n){n.setAttribute('aria-pressed',n===c)});$$('[data-src]',G).forEach(function(n){var h=v&&n.dataset.cat!==v;n.hidden=h;if(!h&&!RM)n.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.22,.8,.24,1)'})})}});
window.VD={base:BASE,lots:lots,lot:function(n){return byN[n]},match:match,thumb:thumb,estatus:ST,plano:plano,tour:tour,visita:visita,wa:'https://wa.me/'+WA,tel:TEL,videos:vids,ready:function(f){document.readyState==='loading'?addEventListener('DOMContentLoaded',f):f()}};
VD.ready(function(){vids();$$('[data-vd="tour"]').forEach(function(n){n.vd=tour(n)});$$('[data-vd="plano"]').forEach(function(n){n.vd=plano(n)})});
})();
