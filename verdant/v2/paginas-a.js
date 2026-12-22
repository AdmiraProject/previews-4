/* Terrenos, disponibilidad, amenidades, galería y recorrido. */
(function(){'use strict';
var D=document,W=window,H=D.documentElement,V=W.VD,RM=H.classList.contains('rm');
var $=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var cl=function(v,a,b){return v<a?a:v>b?b:v},mix=function(a,b,t){return a+(b-a)*t},io=function(t){t=cl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
var hoja='<svg class="i24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-9M12 15.500l3.500-3M12 13l-2.800-2.400"/><path d="M12 3c4 0 6.500 2.900 6.500 6.300S16 15.500 12 15.500 5.500 12.700 5.500 9.300 8 3 12 3z"/></svg>',equis='<svg class="i24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',arr='<svg class="arr" viewBox="0 0 24 9" aria-hidden="true"><path d="M0 4.500h23M19 .8l4 3.700-4 3.700"/></svg>';
function btn(t,a){var i=t+arr;return '<button class="btn btn-arena" type="button" '+a+'><span class="btn-w"><span class="btn-t">'+i+'</span><span class="btn-t" aria-hidden="true">'+i+'</span></span></button>'}
var est=function(l){return '<i class="pt pt-'+l.st+'"></i>'+V.estatus[l.st]};
function card(l){return '<a class="cd" href="disponibilidad.html?lote='+l.n+'" data-l="'+l.n+'" aria-label="Lote '+l.n+', '+l.m2+' metros cuadrados, sección '+l.sec+', '+V.estatus[l.st].toLowerCase()+'"><span class="cd-i">'+V.thumb(l).replace('<svg','<svg preserveAspectRatio="xMidYMid slice"')+'<span class="cd-s"><b>'+l.sec+'</b>'+(l.verde?'<b>'+hoja+'</b>':'')+'</span></span><span class="cd-t"><span class="cd-n">'+l.n+'</span><span class="cd-r"><span><span class="p">'+l.m2+' m²</span><span class="p">Sección '+l.sec+'</span><span class="p">'+est(l)+'</span></span><span class="lk">Ver lote</span></span></span></a>'}
function lote(l){return '<button class="lo-x" type="button" data-quita aria-label="Cerrar">'+equis+'</button><div class="lo-h"><div class="lo-m">'+V.thumb(l,40)+'</div><div><p class="ki">Lote</p><p class="lo-n">'+l.n+'</p></div></div><ul class="lo-u"><li class="p"><span>Superficie</span><span>'+l.m2+' m²</span></li><li class="p"><span>Sección</span><span>'+l.sec+(l.verde?', junto a áreas verdes':'')+'</span></li><li class="p"><span>Estatus</span><span>'+est(l)+'</span></li></ul><div class="lo-c">'+btn('Agenda tu visita','data-visita="'+l.n+'"')+'<div><button class="lk lo-v" type="button" data-plano-ir>Ver en el plano</button><button class="lk" type="button" data-share>Compartir</button></div></div><p class="sm mu">Datos de muestra. Confirma la disponibilidad con un asesor.</p>'}
function ir(y){W.scrollTo({top:y,behavior:RM?'auto':'smooth'})}
var arriba=function(e){return e.getBoundingClientRect().top+W.scrollY};
/* round button of the first screen, share links */
D.addEventListener('click',function(e){var a=e.target.closest('[data-ir]');if(a){e.preventDefault();var s=$(a.getAttribute('href'));if(s)ir(arriba(s))}
 var c=e.target.closest('[data-share]');if(c){var u=W.location.href,t=c.textContent,done=function(){c.textContent='Copiado';setTimeout(function(){c.textContent=t},1800)};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:D.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(done,function(){W.prompt('Copia el enlace',u)});else W.prompt('Copia el enlace',u)}});
/* scenes tied to the scroll */
var S=[];$$('[data-ihb]').forEach(function(b){var s=b.parentNode;S.push(function(y,h){var t=s.offsetTop;if(y<=t+h)b.style.transform='translateY('+(mix(0,20,cl((y-t)/h,0,1))).toFixed(3)+'rem)'})});
$$('[data-px]').forEach(function(b){S.push(function(y,h){var r=b.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;b.style.transform='translateY('+mix(-12,12,cl((h-r.top)/(h+r.height),0,1)).toFixed(2)+'%)'})});
$$('[data-mz]').forEach(function(s){if(RM)return;var st=$('.mz-s',s),w=$('.mz-w',s),m=$('[data-mm]',s),r=$('.mz-r',s),fg=$$('figure',r),k=0,x0=null;
 var P=[[560,0],[800,0],[852,360],[700,540],[424,302]],B0=[424/1300,0,428/1300,540/866];
 function path(q,rad){var o='',n=q.length;for(var i=0;i<n;i++){var a=q[(i+n-1)%n],b=q[i],c=q[(i+1)%n],d1=Math.hypot(a[0]-b[0],a[1]-b[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]),x=[(a[0]-b[0])/d1,(a[1]-b[1])/d1],y=[(c[0]-b[0])/d2,(c[1]-b[1])/d2],an=Math.acos(cl(x[0]*y[0]+x[1]*y[1],-1,1)),t=Math.min(rad/Math.tan(an/2),.4*Math.min(d1,d2)),f=function(v){return v.toFixed(1)};
  o+=(i?'L':'M')+f(b[0]+x[0]*t)+' '+f(b[1]+x[1]*t)+'Q'+f(b[0])+' '+f(b[1])+' '+f(b[0]+y[0]*t)+' '+f(b[1]+y[1]*t)}return o+'Z'}
 S.push(function(y,h){var top=arriba(s)+(st.offsetTop-0),R=s.getBoundingClientRect();if(R.bottom<-h||R.top>h*2)return;var vw=st.clientWidth,H0=st.clientHeight,th=$('.mz-h',s),hh=th.offsetHeight+parseFloat(getComputedStyle(th).marginBottom),start=arriba(s)+hh,p=cl((y-start)/(s.offsetHeight-hh-H0),0,1);
  var bw=w._w||(w.style.width='',w.style.height='',w._w=w.offsetWidth),bh=w._h||(w._h=w.offsetHeight),e=io(p/.5),ww=mix(bw,vw*2,e),wh=mix(bh,H0*1.5,e);w.style.width=ww.toFixed(1)+'px';w.style.height=wh.toFixed(1)+'px';
  var ox=(vw-bw)/2,oy=(H0-bh)/2,b0=[ox+B0[0]*bw,oy,B0[2]*bw,B0[3]*bh],h1=Math.min(H0,vw*1.15),b1=[(vw-h1*.793)/2,(H0-h1)/2,h1*.793,h1],b=b0.map(function(v,i){return mix(v,b1[i],e)}),g=io((p-.565)/.333),z=mix(1,Math.max(vw,H0)/Math.min(h1*.4,vw)*1.9,g),cx=b[0]+b[2]*.53,cy=b[1]+b[3]*.45;
  var q=P.map(function(v){var X=b[0]+(v[0]-424)/428*b[2],Y=b[1]+v[1]/540*b[3];return[cx+(X-cx)*z,cy+(Y-cy)*z]});m.style.clipPath=g>=1?'none':'path("'+path(q,26*bw/1300*mix(1,2.2,e)*z)+'")';
  var sc=mix(Math.max(b0[2]/vw,b0[3]/H0),1,e),ix=mix(b0[0]+b0[2]/2-vw*sc/2,0,e),iy=mix(b0[1]+b0[3]/2-H0*sc/2,0,e);r.style.transform='translate('+ix.toFixed(1)+'px,'+iy.toFixed(1)+'px) scale('+sc.toFixed(4)+')';
  st.classList.toggle('fin',p>.88);st.classList.toggle('lleno',g>.75)});
 W.addEventListener('resize',function(){w._w=w._h=0;w.style.width=w.style.height=''});
 function pon(n){k=(n+fg.length)%fg.length;fg.forEach(function(f,i){f.classList.toggle('on',i===k);f.classList.toggle('pre',i<k)})}
 $('[data-prev]',s).onclick=function(){pon(k-1)};$('[data-next]',s).onclick=function(){pon(k+1)};st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});st.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(st.classList.contains('fin')&&Math.abs(d)>50)pon(k+(d<0?1:-1))})});
if(S.length&&!RM){var ly=-1,lh=0,dirty=1;W.addEventListener('resize',function(){dirty=1});W.addEventListener('load',function(){dirty=1});(function t(){var y=W.scrollY,h=W.innerHeight;if(y!==ly||h!==lh||dirty||H.scrollHeight!==t.s){ly=y;lh=h;dirty=0;t.s=H.scrollHeight;S.forEach(function(f){f(y,h)})}requestAnimationFrame(t)})()}
/* terrenos */
$$('[data-mas]').forEach(function(b){var u=$('#'+b.getAttribute('aria-controls'));b.onclick=function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);$('span',b).textContent=o?'Menos':'Más';u.style.height=o?u.scrollHeight+1+'px':''}});
$$('[data-vistas]').forEach(function(v){var f=$$('figure',v),b=$$('button',v.parentNode);b.forEach(function(x,i){x.onclick=function(){f.forEach(function(e,j){e.classList.toggle('on',i===j);e.setAttribute('aria-hidden',i!==j);var im=$('img',e);if(i===j)im.loading='eager'});b.forEach(function(e,j){e.setAttribute('aria-pressed',i===j)})}})});
$$('[data-lotes]').forEach(function(c){c.innerHTML=c.dataset.lotes.split(',').map(function(n){return card(V.lot(+n))}).join('');var s=c.closest('section'),go=function(d){c.scrollBy({left:d*(c.children[1].offsetLeft-c.children[0].offsetLeft),behavior:RM?'auto':'smooth'})};$('[data-sp]',s).onclick=function(){go(-1)};$('[data-sn]',s).onclick=function(){go(1)}});
/* gallery count */
(function(){var n=$('[data-gl-n]');if(!n)return;D.addEventListener('click',function(e){if(!e.target.closest('[data-vd-cat]'))return;setTimeout(function(){n.textContent=$$('[data-src]').filter(function(x){return!x.hidden}).length+' imágenes'},0)})})();
/* small plan of the floating panel */
function mini(el,pick){var h='';['A','B','C','D'].forEach(function(s){var q=V.lots.filter(function(l){return l.sec===s}),x=q.reduce(function(a,l){return a+l.cx},0)/q.length,y=q.reduce(function(a,l){return a+l.cy},0)/q.length;h+='<g data-s="'+s+'"'+(pick?' data-v="'+s+'" role="button" tabindex="0" aria-label="Sección '+s+'"':'')+'><path d="'+q.map(function(l){return'M'+l.pts.slice(0,2)+'L'+l.pts.slice(2)+'z'}).join('')+'"/><text x="'+x.toFixed(0)+'" y="'+(y+30).toFixed(0)+'">'+s+'</text></g>'});el.innerHTML='<svg viewBox="0 60 1510 800"'+(pick?' role="group" aria-label="Secciones"':' aria-hidden="true"')+'>'+h+'</svg>'}
function menu(m){if(!m)return function(){};var b=$('.fb-b',m);function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}b.onclick=function(){set(!m.classList.contains('open'))};D.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});m.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus()}});return function(){set(false)}}
/* drawers */
W.VDA={lote:lote,ir:ir,arriba:arriba};
function abre(d){d.showModal();H.classList.add('vd-lock');d.scrollTop=0;requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('in')})})}
function cierra(d){if(!d.open)return;d.classList.remove('in');H.classList.remove('vd-lock');setTimeout(function(){d.close()},RM?0:700)}
$$('.dr').forEach(function(d){d.addEventListener('cancel',function(e){e.preventDefault();cierra(d)});d.addEventListener('click',function(e){if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target.closest('[data-cerrar]'))cierra(d)})});
/* disponibilidad: one state for plan, cards, count, controls and address */
(function(){var root=$('[data-plano]');if(!root)return;var q=new URLSearchParams(location.search),MIN=160,MAX=300,SEC={A:1,B:1,C:1,D:1},EST={disponible:'d',apartado:'a','no-disponible':'n'},ESTR={d:'disponible',a:'apartado',n:'no-disponible'};
 var num=function(v,d){v=parseInt(v,10);return isNaN(v)?d:cl(v,MIN,MAX)};var sec=(q.get('seccion')||'').toUpperCase();
 var f={sec:SEC[sec]?sec:'',st:EST[q.get('estatus')]||'',min:num(q.get('min'),MIN),max:num(q.get('max'),MAX),verde:q.get('verde')==='1'},ver=12,sel=null,cards=$('[data-cards]'),pan=$('[data-panel]'),dl=$('[data-dr-l]'),df=$('[data-dr-f]'),mas=$('[data-more]'),nada=$('[data-empty]'),lista=[];if(f.min>f.max){var z=f.min;f.min=f.max;f.max=z}
 mini($('[data-mini]'),true);var cm=menu($('[data-menu-sec]'));
 var api=V.plano(root,{onselect:function(l){sel=l;pan.hidden=!l;if(l)pan.innerHTML=lote(l);marca();url()}});
 function url(){var p=[];if(f.sec)p.push('seccion='+f.sec);if(f.min>MIN)p.push('min='+f.min);if(f.max<MAX)p.push('max='+f.max);if(f.st)p.push('estatus='+ESTR[f.st]);if(f.verde)p.push('verde=1');if(sel)p.push('lote='+sel.n);try{history.replaceState(null,'',location.pathname+(p.length?'?'+p.join('&'):'')+location.hash)}catch(e){}}
 function marca(){$$('.cd',cards).forEach(function(c){c.classList.toggle('on',!!sel&&+c.dataset.l===sel.n)})}
 function pinta(){cards.innerHTML=lista.slice(0,ver).map(card).join('');mas.hidden=lista.length<=ver;nada.hidden=!!lista.length;marca()}
 function pon(){var x={};if(f.sec)x.sec=f.sec;if(f.st)x.st=f.st;if(f.verde)x.verde=true;x.min=f.min;x.max=f.max;var c=api.filter(x);lista=api.list();ver=12;pinta();
  $$('[data-count]').forEach(function(e){e.textContent=c});$$('[data-lots]').forEach(function(e){e.textContent=c===1?'lote':'lotes'});
  $$('[data-f]').forEach(function(b){var k=b.dataset.f,v=b.dataset.v;b.setAttribute('aria-pressed',k==='verde'?f.verde:f[k]===v)});$$('[data-mini] g').forEach(function(g){g.classList.toggle('on',g.dataset.v===f.sec)});$('[data-sec-t]').textContent=f.sec?'Sección '+f.sec:'Secciones';rangos();url()}
 function rangos(){$$('[data-rg]').forEach(function(r){var lo=$('[data-rmin]',r),hi=$('[data-rmax]',r);lo.value=f.min;hi.value=f.max;lo.style.zIndex=f.min>230?3:1;hi.style.zIndex=2;$('[data-min]',r).textContent=f.min;$('[data-max]',r).textContent=f.max;var l=$('.rg-l',r);l.style.setProperty('--a',(f.min-MIN)/(MAX-MIN)*100+'%');l.style.setProperty('--b',(MAX-f.max)/(MAX-MIN)*100+'%')})}
 var tm;$$('[data-rg]').forEach(function(r){var lo=$('[data-rmin]',r),hi=$('[data-rmax]',r);var eq=null;[lo,hi].forEach(function(x){x.addEventListener('pointerdown',function(){eq=f.min===f.max?f.min:null});x.addEventListener('change',function(){eq=null})});lo.addEventListener('input',function(){var v=+lo.value;if(eq!==null){f.min=Math.min(v,eq);f.max=Math.max(v,eq)}else f.min=Math.min(v,f.max);tarde()});hi.addEventListener('input',function(){var v=+hi.value;if(eq!==null){f.min=Math.min(v,eq);f.max=Math.max(v,eq)}else f.max=Math.max(v,f.min);tarde()})});
 function tarde(){rangos();clearTimeout(tm);tm=setTimeout(pon,60)}
 function limpia(){f={sec:'',st:'',min:MIN,max:MAX,verde:false};api.reset();pon()}
 function toca(k,v){if(k==='verde')f.verde=!f.verde;else f[k]=f[k]===v&&k==='st'?'':v;pon()}
 D.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(b){toca(b.dataset.f,b.dataset.v);if(b.closest('.fb-o'))cm();return}
  var g=e.target.closest('[data-mini] g');if(g){toca('sec',f.sec===g.dataset.v?'':g.dataset.v);return}
  if(e.target.closest('[data-reset]')){limpia();return}if(e.target.closest('[data-abrir]')){abre(df);return}if(e.target.closest('[data-quita]')){api.select(null);return}
  if(e.target.closest('[data-more]')){ver+=12;var n=cards.children.length;cards.insertAdjacentHTML('beforeend',lista.slice(n,ver).map(card).join(''));mas.hidden=lista.length<=ver;marca();return}
  if(e.target.closest('[data-plano-ir]')){cierra(dl);pan.classList.remove('off');ir(arriba($('#plano')));return}
  var c=e.target.closest('.cd');if(c&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();var l=V.lot(+c.dataset.l);api.select(l.n);$('[data-lote]').innerHTML=lote(l);abre(dl)}});
 D.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('[data-mini] g');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toca('sec',f.sec===g.dataset.v?'':g.dataset.v)}});
 var L=V.lot(+q.get('lote'));pon();if(L){if(!api.list().some(function(x){return x.n===L.n})){f={sec:'',st:'',min:MIN,max:MAX,verde:false};pon()}
  api.select(L.n);W.addEventListener('load',function(){setTimeout(function(){W.scrollTo(0,arriba($('#plano')))},60)})}
 /* on small screens the lot sheet belongs to the plan: it leaves when the plan does */
 if(W.IntersectionObserver)new IntersectionObserver(function(x){pan.classList.toggle('fuera',!x[0].isIntersecting)},{rootMargin:'-30% 0px -30% 0px'}).observe($('#plano'))})();
/* recorrido */
(function(){var r=$('[data-tour]');if(!r)return;var tr=r.closest('.tr'),m=$('[data-mini]'),o=$('[data-esc]'),i=$('[data-re] input'),t=$('[data-re-t]'),nf=$('[data-nv-f]');mini(m,false);
 var pos=[[10,8,40],[30,3,60],[50,0,90],[70,3,120],[90,8,140],[100,50,180],[80,96,230],[50,100,270],[20,96,310]],cur=0,ds=[],bs=[],go;
 r.addEventListener('vd:scene',function(e){W.setTimeout(function(){cur=T.scenes.indexOf(e.detail);marca()},0)});var T=V.tour(r,{scenes:[
{id:'aereo',t:'Vista aérea',img:'r-aerea',k:'r',c:[.35,.6],z:1.25,hs:[[.33,.62,'casa-club','Casa club'],[.41,.76,'alberca','Alberca'],[.2,.34,'calle','Calles interiores'],[.09,.86,'acceso','Acceso principal']]},
{id:'acceso',t:'Acceso',img:'r-acceso',k:'r',c:[.5,.5],z:1.2,hs:[[.46,.5,'calle','Entrar a Verdant'],[.12,.44,'aereo','Volver a la vista aérea']]},
{id:'calle',t:'Calles interiores',img:'r-calle',k:'r',c:[.4,.5],z:1.2,hs:[[.71,.62,'casa-club','Seguir a la casa club'],[.2,.62,'casa','Ver una casa']]},
{id:'casa-club',t:'Casa club',img:'r-club',k:'r',c:[.5,.55],z:1.2,hs:[[.47,.62,'alberca','Pasar a la alberca'],[.68,.6,'gimnasio','Ir al gimnasio'],[.06,.72,'calle','Volver a la calle']]},
{id:'alberca',t:'Alberca y terraza',img:'r-club-alberca',k:'r',c:[.5,.58],z:1.2,hs:[[.4,.6,'casa-club','Volver a la casa club'],[.84,.62,'gimnasio','Ir al gimnasio']]},
{id:'gimnasio',t:'Gimnasio',img:'r-gimnasio',k:'r',c:[.5,.5],z:1.15,hs:[[.8,.35,'alberca','Salir a la alberca']]},
{id:'casa',t:'Casa de referencia',img:'r-casa',k:'r',c:[.5,.5],z:1.2,hs:[[.5,.66,'jardin','Pasar al jardín'],[.85,.8,'calle','Volver a la calle']]},
{id:'jardin',t:'Jardín de la casa',img:'r-jardin',k:'r',c:[.5,.5],z:1.15,hs:[[.3,.66,'terraza','Ir a la terraza'],[.51,.62,'casa','Volver al frente']]},
{id:'terraza',t:'Terraza de noche',img:'r-terraza-noche',k:'r',c:[.4,.5],z:1.15,hs:[[.58,.68,'jardin','Volver al jardín']]}]});
 T.scenes.forEach(function(s,k){var d=D.createElement('button');d.type='button';d.className='nv-d';d.setAttribute('aria-label',s.t);d.style.cssText='left:'+pos[k][0]+'%;top:'+pos[k][1]+'%;--r:'+pos[k][2]+'deg';d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12 23 6v12z" style="fill:currentColor;fill-opacity:.25;stroke:none"/><circle cx="8" cy="12" r="4" fill="currentColor"/></svg>';d.onclick=function(){T.go(k)};d.onmouseenter=d.onfocus=function(){nf.textContent=s.t};d.onmouseleave=d.onblur=function(){nf.textContent='Elige una vista'};m.appendChild(d);ds.push(d);
  var b=D.createElement('button');b.type='button';b.textContent=s.t;b.onclick=function(){T.go(k);cm()};o.appendChild(b);bs.push(b)});
 var cm=menu($('.fb-m'));function marca(){ds.forEach(function(d,k){d.classList.toggle('on',k===cur);d.setAttribute('aria-current',k===cur)});bs.forEach(function(d,k){d.classList.toggle('on',k===cur)});i.value=cur;i.setAttribute('aria-valuetext',T.scenes[cur].t);t.textContent=T.scenes[cur].t}
 i.addEventListener('input',function(){T.go(+i.value)});marca();
 $('[data-full]').onclick=function(){if(D.fullscreenElement)D.exitFullscreen();else if(tr.requestFullscreen)tr.requestFullscreen();else tr.classList.toggle('is-full')}})();
})();

/* plan on home and terrenos: filters, live count and lot card */
(function(){var s=document.querySelector('[data-pl]');if(!s||!window.VD)return;var q=function(x){return s.querySelector(x)},qa=function(x){return[].slice.call(s.querySelectorAll(x))},card=q('[data-p-card]'),n=q('[data-p-n]'),f={},A=window.VDA;
 var api=VD.plano(q('[data-p-plano]'),{onselect:function(l){card.hidden=!l;if(l)card.innerHTML=A.lote(l)}});
 function pon(){var c=api.filter({st:f.st,sec:f.sec}),d=VD.lots.filter(function(l){return VD.match(l,{st:'d',sec:f.sec})}).length;n.textContent=f.st?d+' lotes disponibles':c+' lotes, '+d+' disponibles';['st','sec'].forEach(function(k){qa('[data-p-'+k+']').forEach(function(b){b.setAttribute('aria-pressed',(f[k]||'')===b.getAttribute('data-p-'+k))})})}
 s.addEventListener('click',function(e){var b=e.target.closest('[data-p-st],[data-p-sec]');if(b){var k=b.hasAttribute('data-p-st')?'st':'sec';f[k]=b.getAttribute('data-p-'+k)||undefined;pon();return}if(e.target.closest('[data-quita]'))api.select(null)});
 document.addEventListener('click',function(e){if(!e.target.closest('[data-ir-plano]'))return;f={st:'d'};pon();A.ir(A.arriba(s)-16)});
 if(window.IntersectionObserver)new IntersectionObserver(function(x){card.classList.toggle('fuera',!x[0].isIntersecting)},{rootMargin:'-30% 0px -30% 0px'}).observe(q('.pl-s'));pon()})();
