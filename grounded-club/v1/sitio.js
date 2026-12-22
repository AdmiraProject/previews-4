(()=>{'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion:reduce)'),movil=matchMedia('(max-width:767px)');
const A='../assets/v1/';
const P={ceiba:{n:'Ceiba',s:'Mango',m:'mañana',arte:'mango'},cenote:{n:'Cenote',s:'Maracuyá y manzanilla',m:'pausa',arte:'maracuya'},duna:{n:'Duna',s:'Frutos silvestres',m:'noche',arte:'moras-azules'}};
const $$$=n=>'$'+n.toLocaleString('es-MX');
const mini=k=>{const f=k==='kit'||k==='socio',w=f?'cenote':k;return `<span class="mundo s-${f?'kit':k}"><img class="cerro" src="${A}mundo-${w}-m.webp" alt="">`+(f?`<img class="bolsa i" src="${A}bolsa-ceiba-m.webp" alt=""><img class="bolsa d" src="${A}bolsa-duna-m.webp" alt=""><img class="bolsa k" src="${A}bolsa-cenote-m.webp" alt="">`:`<img class="bolsa" src="${A}bolsa-${k}-m.webp" alt="">`)+'</span>'};
const guarda={lee(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},pon(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* cabecera */
const cab=$('.cab');const baja=()=>cab.classList.toggle('baja',scrollY>60);addEventListener('scroll',baja,{passive:true});baja();
const bm=$('[data-mega]'),mega=$('#mega');let tm;
const mg=o=>{clearTimeout(tm);bm.setAttribute('aria-expanded',o);mega.classList.toggle('ab',o)};
const raton=matchMedia('(hover:hover)');
bm.addEventListener('click',()=>mg(raton.matches&&bm.matches(':hover')&&bm._h?true:bm.getAttribute('aria-expanded')!=='true'));
bm.addEventListener('mouseenter',()=>{bm._h=1;mg(true)});
[bm,mega].forEach(e=>e.addEventListener('mouseleave',()=>{bm._h=0;tm=setTimeout(()=>mg(false),220)}));
mega.addEventListener('mouseenter',()=>clearTimeout(tm));
document.addEventListener('click',e=>{if(!e.target.closest('.cab'))mg(false)});
bm.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&mega.classList.contains('ab')){e.preventDefault();$('a',mega).focus()}});
mega.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const l=$$('a',mega),x=document.activeElement;if(e.shiftKey&&x===l[0]){e.preventDefault();bm.focus()}else if(!e.shiftKey&&x===l[l.length-1]){e.preventDefault();mg(false);bm.nextElementSibling.focus()}});
cab.addEventListener('focusout',e=>{if(e.relatedTarget&&!mega.contains(e.relatedTarget)&&e.relatedTarget!==bm)mg(false)});

/* cajones */
let abierto=null,volver=null;const velo=$('.velo');
function abre(id,foco){if(abierto)cierra(false);mg(false);abierto=$('#'+id);volver=document.activeElement;abierto.classList.add('ab');velo.classList.add('ab');document.body.classList.add('fijo');$$('main,.pie,.barra,.cab').forEach(e=>e.inert=true);const f=foco?$('#'+foco):$('.x',abierto);setTimeout(()=>f&&f.focus(),60);$('.hamb').setAttribute('aria-expanded',id==='menu')}
function cierra(f=true){if(!abierto)return;abierto.classList.remove('ab');velo.classList.remove('ab');document.body.classList.remove('fijo');$$('main,.pie,.barra,.cab').forEach(e=>e.inert=false);$('.hamb').setAttribute('aria-expanded',false);abierto=null;if(f&&volver)volver.focus()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-abre]');if(a)return abre(a.dataset.abre,a.dataset.foco);if(e.target.closest('[data-cierra]'))cierra()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(abierto)cierra();else if(mega.classList.contains('ab')){mg(false);bm.focus()}}
 if(e.key==='Tab'&&abierto){const f=$$('a[href],button:not(:disabled),input,select',abierto).filter(x=>x.offsetParent);if(!f.length)return;const p=f[0],u=f[f.length-1];if(e.shiftKey&&document.activeElement===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();p.focus()}}});
/* buscar */
const IDX=[['Ceiba','ceiba.html','mango mañana gomitas carnitina cla te verde'],['Cenote','cenote.html','maracuya manzanilla pausa tarde teanina magnesio b6'],['Duna','duna.html','frutos silvestres moras noche gaba 5-htp azafran melatonina'],['Kit de 3','kit-de-3.html','paquete tres sabores oferta'],['El club','club.html','socio fundador suscripcion trimestral'],['Ingredientes','ingredientes.html','miligramos etiqueta azucar eritritol pectina'],['Preguntas','preguntas.html','dudas faq azucar vegano calorias envio'],['Envíos','envios.html','costo entrega'],['Devoluciones','devoluciones.html','cambio reembolso'],['Contacto','contacto.html','correo telefono mensaje'],['Nosotros','nosotros.html','marca mexicana historia'],['Pre-registro','pre-registro.html','avisame lista lanzamiento cuando'],['Tienda','tienda.html','comprar precio bolsas']];
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const bq=$('#busca'),re=$('[data-res]');
bq.addEventListener('input',()=>{const q=llano(bq.value.trim());$$('[data-menu]').forEach(e=>e.hidden=!!q);re.hidden=!q;const r=IDX.filter(([n,,t])=>q.split(/\s+/).every(w=>llano(n+' '+t).includes(w)));re.innerHTML=r.length?r.map(([n,u])=>`<li><a href="${u}">${n}</a></li>`).join(''):'<li class="nada">Nada con ese nombre. Prueba con “mango” o “club”.</li>'});
bq.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=$('a',re);if(a&&!re.hidden)location.href=a.href}});

/* pausa */
document.addEventListener('click',e=>{const b=e.target.closest('[data-pausa]');if(!b)return;const p=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Reanudar':'Pausar');if(b.dataset.pausa==='barra')$('.barra').classList.toggle('quieto',p);else{const h=$('.hero');h.classList.toggle('pausado',p);h.getAnimations({subtree:true}).forEach(a=>a.effect?.target?.closest?.('.hero')&&a instanceof CSSAnimation&&(p?a.pause():a.play()))}});

/* carrito */
let car=guarda.lee('tgc-carrito',{});if(!car||typeof car!=='object'||Array.isArray(car))car={};for(const k of ['ceiba','cenote','duna','kit'])if(k in car&&!(Number.isInteger(car[k])&&car[k]>0&&car[k]<21))delete car[k];
const pb=n=>Math.floor(n/2)*779+(n%2)*419;
function cuenta(){let sub=0,lista=0,b=0,paq=0;for(const k in P){const n=car[k]||0;b+=n;lista+=n*419}sub+=pb(b);if(car.kit){sub+=car.kit*1099;lista+=car.kit*1257;paq+=car.kit}if(car.socio){sub+=999;lista+=999;paq++}const env=!sub?0:(b>=2||paq)?0:79;return{sub,lista,env,b,desc:b*419-pb(b),n:b+paq}}
function pinta(){const t=cuenta(),l=$('[data-lista]'),z=$('[data-total]'),n=$('[data-n]');n.textContent=t.n;n.parentElement.classList.toggle('con',t.n>0);n.parentElement.setAttribute('aria-label',`Abrir carrito, ${t.n} ${t.n===1?'producto':'productos'}`);
 if(!t.n){l.innerHTML=`<div class="vacio">${mini('kit').replace('class="mundo','class="mini mundo')}<p class="t2">Tu carrito está vacío.<br>Empieza por el kit.</p><a class="b b1" href="kit-de-3.html">Ver kit</a></div>`;z.hidden=true;return}
 const fila=(k,nom,det,pr,ant,q)=>`<div class="li">${mini(k)}<div><b>${nom}</b><small>${det}</small>${q?`<div class="cant c"><button aria-label="Quitar uno de ${nom}" data-c="${k}" data-d="-1">−</button><output>${car[k]}</output><button aria-label="Agregar uno de ${nom}" data-c="${k}" data-d="1">+</button></div>`:''}</div><div class="pr">${$$$(pr)}${ant>pr?`<s>${$$$(ant)}</s>`:''}<button class="q" data-quita="${k}" aria-label="Eliminar ${nom}">Eliminar</button></div></div>`;
 let h='';if(car.kit)h+=fila('kit','Kit de 3','Ceiba, Cenote y Duna',car.kit*1099,car.kit*1257,1);if(car.socio){const m=car.mezcla;h+=fila('socio','Socio fundador',m?Object.keys(P).filter(k=>m[k]).map(k=>m[k]+' '+P[k].n).join(', ')+' · cada 3 meses':'Cada 3 meses',999,0,0)}
 for(const k in P)if(car[k])h+=fila(k,P[k].n,P[k].s,car[k]*419,0,1);
 const f=Object.keys(P).filter(k=>!car[k]),tres=!f.length;
 if(!car.kit&&!car.socio){if(tres)h+=`<div class="sug">${mini('kit')}<p>Ya tienes los tres. En kit pagas $1,099.</p><button class="b b2 bs" data-cambia>Cambiar</button></div>`;else if(t.b){const k=f[f.length-1];h+=`<div class="sug">${mini(k)}<p>¿Le sumas otro sabor?<br>Agrega ${P[k].n}.</p><button class="b b2 bs" data-agrega="${k}">Agregar</button></div>`}}
 l.innerHTML=h;z.hidden=false;
 z.innerHTML=`<div class="tot"><span>Subtotal</span><span>${$$$(t.sub+t.desc)}</span></div>${t.desc?`<div class="tot"><span>Precio de 2 bolsas</span><span>−${$$$(t.desc)}</span></div>`:''}<div class="tot"><span>Envío</span><span>${t.env?$$$(t.env):'Gratis'}</span></div><div class="tot g"><span>Total</span><span>${$$$(t.sub+t.env)} MXN</span></div><a class="b b1 lleno" href="#checkout-pendiente" data-pagar>Ir a pagar</a><div class="aviso" id="checkout-pendiente" role="status" hidden>El pago se abre cuando lleguen las bolsas. <a href="pre-registro.html">Regístrate y te avisamos.</a></div><p style="font-size:12px;line-height:1.35;margin-top:12px;opacity:.8">Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Manténgase fuera del alcance de los niños.</p>`}
function mete(k,n){car[k]=Math.min(20,Math.max(0,(car[k]||0)+n));if(!car[k])delete car[k];guarda.pon('tgc-carrito',car);pinta()}
document.addEventListener('click',e=>{const t=e.target;let b;
 if(b=t.closest('[data-agrega]')){const o=b.closest('.agr'),q=o&&$('[data-q][aria-pressed=true]',o);mete(b.dataset.agrega,q?+q.dataset.q:1);if(!abierto)abre('carrito')}
 else if(b=t.closest('[data-c]')){const k=b.dataset.c,d=b.dataset.d;mete(k,+d);($(`[data-c="${k}"][data-d="${d}"]`)||$('.carrito .x')).focus()}
 else if(b=t.closest('[data-quita]')){delete car[b.dataset.quita];mete('_',0);$('.carrito .x').focus()}
 else if(t.closest('[data-cambia]')){for(const k in P)if(--car[k]<1)delete car[k];mete('kit',1);$('.carrito .x').focus()}
 else if(t.closest('[data-pagar]')){e.preventDefault();$('#checkout-pendiente').hidden=false}
 else if(b=t.closest('.op [data-q]'))$$('[data-q]',b.parentElement).forEach(x=>x.setAttribute('aria-pressed',x===b))});
pinta();

/* pistas */
$$('[data-carr]').forEach(c=>{const p=$('.pista',c),modo=c.dataset.carr;let base=[...p.children];const N=base.length;
 const medio=()=>modo==='centro';
 if(medio()){const cl=()=>base.map(x=>{const y=x.cloneNode(true);y.tabIndex=-1;y.setAttribute('aria-hidden','true');return y});const an=cl(),de=cl();p.prepend(...an);p.append(...de)}
 const hijos=()=>[...p.children];
 const xde=h=>medio()?h.offsetLeft-(p.clientWidth-h.offsetWidth)/2:h.offsetLeft-(parseFloat(getComputedStyle(p).scrollPaddingLeft)||0);
 const act=()=>{const x=p.scrollLeft;let m=0,d=1e9;hijos().forEach((h,i)=>{const q=Math.abs(xde(h)-x);if(q<d){d=q;m=i}});return m};
 const ir=(i,s=true)=>{const h=hijos()[i];h&&p.scrollTo({left:xde(h),behavior:s&&!calma.matches?'smooth':'instant'})};
 p.style.position='relative';
 const pts=$('.puntos',c);if(pts)pts.innerHTML='<i></i>'.repeat(N);
 const marca=()=>{const i=act(),k=hijos()[i];hijos().forEach(h=>h.classList.toggle('act',h===k));if(pts)$$('i',pts).forEach((x,j)=>x.classList.toggle('on',j===i%N));$$('[data-ir]').forEach(t=>t.setAttribute('aria-selected',t.dataset.ir===k.dataset.k));const a=$('[data-ant]',c),s=$('[data-sig]',c);if(modo===''&&a){a.disabled=p.scrollLeft<8;s.disabled=p.scrollLeft>p.scrollWidth-p.clientWidth-8}};
 let tt;p.addEventListener('scroll',()=>{marca();clearTimeout(tt);tt=setTimeout(()=>{if(medio()){const i=act();if(i<N)ir(i+N,false);else if(i>=2*N)ir(i-N,false)}},160)},{passive:true});
 $$('[data-ant],[data-sig]',c).forEach(b=>b.addEventListener('click',()=>{const d=b.matches('[data-sig]')?1:-1,n=hijos().length;ir((act()+d+n)%n)}));
 if(medio()){const cen=()=>ir(N+base.findIndex(b=>b.dataset.k==='cenote'),false);cen();addEventListener('load',cen,{once:true});let w=innerWidth;addEventListener('resize',()=>{if(w!==innerWidth){w=innerWidth;cen()}});
  $$('[data-ir]').forEach(t=>{t.addEventListener('click',()=>{const i=act();let mejor=null;hijos().forEach((h,j)=>{if(h.dataset.k===t.dataset.ir&&(mejor===null||Math.abs(j-i)<Math.abs(mejor-i)))mejor=j});ir(mejor)});
   t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const l=$$('[data-ir]'),n=l[(l.indexOf(t)+d+l.length)%l.length];n.focus();n.click()}})})}
 marca()});
/* tarjetas centradas en teléfono */
const ce=$('[data-centro]');if(ce){const f=()=>{if(movil.matches){const m=$('.medio',ce);ce.scrollLeft=m.offsetLeft-ce.offsetLeft-(ce.clientWidth-m.offsetWidth)/2}};ce.style.position='relative';const g=()=>{if(movil.matches){const m=$('.medio',ce);ce.scrollLeft=m.offsetLeft-(ce.clientWidth-m.offsetWidth)/2}};g();addEventListener('load',g,{once:true});movil.addEventListener('change',g)}

/* hero: el día pasa solo */
const hero=$('.hero');if(hero){const or=['ceiba','cenote','duna'],esc=$$('.esc',hero),rs=$$('.rueda a',hero);let i=0,vis=true;
 const pon=n=>{i=(n+3)%3;esc.forEach((e,j)=>e.classList.toggle('on',j===i));rs.forEach((r,j)=>{r.className='p'+((j-i+3)%3)})};
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
 setInterval(()=>{if(vis&&!calma.matches&&!document.hidden&&!hero.classList.contains('pausado')&&!hero.matches(':focus-within'))pon(i+1)},6500);
 rs.forEach((r,j)=>r.addEventListener('click',e=>{if(j!==i){e.preventDefault();pon(j)}}))}

/* puntos de la galería en teléfono */
const gg=$('.gal-g'),gp=$('.gp');if(gg&&gp){const it=[...gg.children].filter(e=>!e.classList.contains('pas'));gp.innerHTML=it.map(()=>'<i></i>').join('');const m=()=>{const c=gg.scrollLeft+gg.clientWidth/2;let n=0,d=1e9;it.forEach((e,j)=>{const x=Math.abs(e.offsetLeft-gg.offsetLeft+e.offsetWidth/2-c);if(x<d){d=x;n=j}});[...gp.children].forEach((e,j)=>e.classList.toggle('on',j===n))};m();gg.addEventListener('scroll',m,{passive:true})}
/* comparador: en teléfono abre en el sabor de la ficha */
const dg=$('.dif-g');if(dg){const f=()=>{if(movil.matches){const m=$('.dc.on',dg)||dg.children[1];dg.scrollLeft+=m.getBoundingClientRect().left-dg.getBoundingClientRect().left-(dg.clientWidth-m.offsetWidth)/2}};f();addEventListener('load',f,{once:true})}
/* la bolsa que viaja */
const hist=$('[data-hist]');if(hist){const v=$('.viajera',hist),gi=$('.gira',v),fr=$('.frente',v),dr=$('.dorso',v),rz=$$('[data-r]',hist),tx=$$('.resp p',hist),p2=$('[data-p2]',hist);let raz=0,rot=0,meta=0,vivo=false,manual=0;
 const elige=n=>{if(n===raz)return;raz=n;rz.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));tx.forEach((p,j)=>p.classList.toggle('on',j===n))};
 rz.forEach((b,j)=>b.addEventListener('click',()=>{manual=performance.now();elige(j);if(!conViaje()){const im=$('[data-hueco] img');im.src=A+(j===1?'bolsa-cenote-dorso.webp':'bolsa-cenote.webp')}}));
 const conViaje=()=>!calma.matches;
 const med=e=>{const r=e.getBoundingClientRect(),h=hist.getBoundingClientRect();return{x:r.left-h.left+r.width/2,y:r.top-h.top+r.height/2,h:r.height,w:r.width}};
 const lerp=(a,b,t)=>a+(b-a)*t,su=t=>t<0?0:t>1?1:t*t*(3-2*t);
 const cuadro=()=>{if(!vivo)return;
  if(!conViaje()){document.documentElement.classList.remove('js-viaje');hist.classList.remove('en-viaje');requestAnimationFrame(cuadro);return}
  document.documentElement.classList.add('js-viaje');
  const b=med($('[data-hueco] img',hist)),top=hist.getBoundingClientRect().top,cy=innerHeight/2-top,chico=movil.matches;
  const a=chico?b:med($('.medio .med img',hist)),lim=$('.p-3 .t5',hist).getBoundingClientRect().top-top-24;
  const ini=chico?b.y-b.h*.9:a.y+150,fin=b.y-60,viaja=cy>ini;hist.classList.toggle('en-viaje',viaja&&!chico);hist.classList.toggle('en-hueco',chico);
  if(viaja||chico){const s1=chico?1:su((cy-ini)/(fin-ini)),h=lerp(a.h,b.h,s1),x=lerp(a.x,b.x,s1);
   /* se queda en su lugar: nunca pasa sobre el título siguiente */
   const y=Math.min(lerp(a.y,b.y,s1)+(chico?0:Math.max(0,cy-b.y)*.22),lim-h/2),pr=(cy-(b.y-b.h*.42))/(b.h*.84);
   if(performance.now()-manual>1400&&pr>-.2&&pr<1.2)elige(Math.max(0,Math.min(2,Math.floor(pr*3))));
   meta=(chico?su((cy-ini)/(b.h*.4)):s1)*360+(raz===1?180:raz===2?360:0);
   rot+=(meta-rot)*.11;
   v.style.width=h*.735+'px';v.style.height=h+'px';v.style.transform=`translate(${x-h*.3675}px,${y-h/2}px)`;
   const inc=Math.sin(s1*Math.PI)*9;gi.style.transform=`rotateZ(${inc}deg) rotateY(${rot}deg)`}
  else rot=0;
  requestAnimationFrame(cuadro)};
 new IntersectionObserver(e=>{const n=e[0].isIntersecting;if(n&&!vivo){vivo=true;requestAnimationFrame(cuadro)}else vivo=n},{rootMargin:'100px'}).observe(hist);
 const llega=$('.p-3 .carr',hist);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){llega.classList.add('llega');o.disconnect()}},{threshold:.35}).observe(llega)}

/* la hora */
const dia=$('[data-dia]');if(dia){const f=$('[data-hora]'),inp=$('input',f),as=$('.astro',dia),caps=$$('.cap',dia),bd=$('.bd',dia),hb=$('[data-hbs]'),toca=$('[data-toca]'),panel=$('.panel'),marco=$('.marco');
 const HB=[7,10,13,17,20,23];const pos=h=>{const t=Math.min(1,Math.max(0,((h-5+24)%24)/19.5)),u=1-t;return[u*u*8+2*u*t*50+t*t*92,u*u*58+2*u*t*-8+t*t*58]};
 const et=h=>`${h%12||12}${h<12?' am':' pm'}`;
 hb.innerHTML=HB.map(h=>{const[x,y]=pos(h);return`<button class="hb" style="left:${x}%;top:${y}%" data-h="${h}" aria-pressed="false" aria-label="${et(h)}">${et(h)}</button>`}).join('');
 const T={ceiba:['A esta hora se antoja Ceiba','Sabor mango. Para arrancar tu mañana con algo rico.'],cenote:['A esta hora se antoja Cenote','Maracuyá con manzanilla. Tu momento de calma a media jornada.'],duna:['A esta hora se antoja Duna','Frutos silvestres, sin melatonina. Para tu momento de noche.']};
 const usa=(h,m=0)=>{const x=h+m/60,k=x>=5&&x<12?'ceiba':x>=12&&x<19?'cenote':'duna';caps.forEach(c=>c.classList.toggle('on',c.classList.contains('s-'+k)));dia.classList.toggle('noche',k==='duna');bd.src=A+`bolsa-${k}.webp`;const[px,py]=pos(x);as.style.left=px+'%';as.style.top=py+'%';$$('.hb',hb).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.h===h&&!m));inp.value=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
  toca.innerHTML=`<h3>${T[k][0]}</h3><p>${T[k][1]}</p><div class="fila">${mini(k)}<div class="z"><b>${P[k].n}</b><small>60 gomitas · $419</small><br><a class="b b1 bs" href="${k}.html">Ver ${P[k].n}</a></div></div>`};
 hb.addEventListener('click',e=>{const b=e.target.closest('.hb');if(b)usa(+b.dataset.h)});
 f.addEventListener('submit',e=>{e.preventDefault();if(inp.value){const[a,b]=inp.value.split(':').map(Number);usa(a,b)}else inp.focus()});
 $('[data-ahora]').addEventListener('click',()=>{const d=new Date();usa(d.getHours(),d.getMinutes())});
 const lugar=()=>movil.matches?panel.insertBefore(dia,toca):marco.append(dia);lugar();movil.addEventListener('change',lugar);usa(17)}

/* videos */
$$('.vid').forEach(b=>{const v=$('video',b);const p=()=>{$$('.vid video').forEach(o=>{if(o!==v&&!o.paused){o.pause();o.closest('.vid').classList.remove('va')}});v.play().then(()=>b.classList.add('va')).catch(()=>{})};let solo=false;b.addEventListener('click',()=>{if(solo){solo=false;if(!v.paused)return}if(v.paused)p();else{v.pause();b.classList.remove('va')}});if(raton.matches)b.addEventListener('mouseenter',()=>{if(v.paused&&!calma.matches){solo=true;p()}})});

/* pestañas */
$$('[data-tabs]').forEach(c=>{const t=$$('[role=tab]',c),p=$$('[role=tabpanel]',c);t.forEach((b,i)=>{b.tabIndex=i?-1:0;const u=()=>{t.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;p[j].hidden=i!==j})};b.addEventListener('click',u);b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=t[(i+d+t.length)%t.length];n.focus();n.click()}})})});
/* ingrediente */
$$('[data-elige]').forEach(c=>$$('[data-e]',c).forEach((b,i)=>{const u=()=>{$$('[data-e]',c).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.capas',c).forEach(k=>[...k.children].forEach((x,j)=>x.classList.toggle('on',i===j)))};b.addEventListener('click',u);b.addEventListener('mouseenter',u)}));
/* compra */
$$('[data-compra]').forEach(f=>{const o=$('output',f),me=$('[data-menos]',f),ma=$('[data-mas]',f);let n=1;const p=()=>{o.textContent=n;me.disabled=n<2;ma.disabled=n>9};me.addEventListener('click',()=>{n--;p()});ma.addEventListener('click',()=>{n++;p()});
 const cam=()=>{$$('.opc',f).forEach(l=>l.classList.toggle('on',$('input',l).checked));const s=f.elements.op.value==='socio';$('.cant',f).style.display=s?'none':'';$('.comp .b',f).textContent=s?'Armar mi kit':'Agregar al carrito'};f.addEventListener('change',cam);cam();
 f.addEventListener('submit',e=>{e.preventDefault();const v=f.elements.op.value;if(v==='socio'){location.href='club.html#arma';return}mete(f.dataset.compra,v==='kit'?n:n*v);abre('carrito')})});
/* tienda */
const ti=$('[data-tienda]');if(ti){const e={m:'todo',t:'todo'};const u=()=>$$('.it',ti).forEach(i=>{const pk=i.dataset.t==='paquete',ok=(e.m==='todo'||pk&&e.t==='paquete'||i.dataset.m===e.m)&&(e.t==='todo'||i.dataset.t===e.t);i.classList.toggle('no-ver',!ok)})||$$('.rej',ti).forEach(r=>r.classList.toggle('no-ver',!$('.it:not(.no-ver)',r)));
 ['m','t'].forEach(k=>$$(`button[data-${k}]`,ti).forEach(b=>b.addEventListener('click',()=>{e[k]=b.dataset[k];if(k==='m'&&e.t==='paquete')e.t='todo';if(k==='t'&&b.dataset.t==='paquete')e.m='todo';$$('.losa',ti).forEach(x=>{const o=x.dataset.m===e.m;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});$$('.filtro button',ti).forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===e.t));u()})));
 if(new URLSearchParams(location.search).get('ver')==='dos')$$('.op [data-q="2"]',ti).forEach(b=>b.click())}
/* arma tu kit */
const ar=$('[data-arma]');if(ar){let m={ceiba:1,cenote:1,duna:1};const er=$('.err',ar),u=()=>{const s=m.ceiba+m.cenote+m.duna;for(const k in m){$(`[data-cn=${k}]`).textContent=m[k];$(`[data-club=${k}][data-d="-1"]`).disabled=!m[k];$(`[data-club=${k}][data-d="1"]`).disabled=s>=3}$('[data-ct]').textContent=`${s} de 3 bolsas`;$('[data-gs]').innerHTML=Object.keys(m).map(k=>`<img src="${A}arte-gomita-${k}.webp" alt="${P[k].n}">`.repeat(m[k])).join('')+'<i></i>'.repeat(3-s);const uno=m.ceiba===1&&m.cenote===1&&m.duna===1;$$('[data-pl]',ar).forEach(b=>b.setAttribute('aria-pressed',(b.dataset.pl==='1')===uno));if(s===3)er.textContent=''};
 ar.addEventListener('click',e=>{const b=e.target.closest('[data-club]'),q=e.target.closest('[data-pl]');if(b){m[b.dataset.club]+=+b.dataset.d;u()}else if(q){m=q.dataset.pl==='1'?{ceiba:1,cenote:1,duna:1}:{ceiba:0,cenote:0,duna:0};u()}else if(e.target.closest('[data-aparta]')){const f=3-m.ceiba-m.cenote-m.duna;if(f){er.textContent=f===1?'Te falta una bolsa.':`Te faltan ${f} bolsas.`;return}car.mezcla=m;car.socio=1;guarda.pon('tgc-carrito',car);pinta();abre('carrito')}});u()}
/* guía */
const gu=$('[data-guia]');if(gu){const as=$$('nav a',gu),se=$$('section',gu);const m=i=>as.forEach((a,j)=>{a.classList.toggle('on',i===j);i===j?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});let bl=0;as.forEach((a,i)=>a.addEventListener('click',()=>{bl=performance.now()+900;m(i)}));addEventListener('scroll',()=>{if(performance.now()<bl)return;let k=0;se.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)k=i});if(scrollY+innerHeight>document.documentElement.scrollHeight-40)k=se.length-1;m(k)},{passive:true})}
/* acordeón */
$$('.ac').forEach(d=>{const s=$('summary',d),r=$('.re',d);s.addEventListener('click',e=>{if(calma.matches)return;e.preventDefault();if(d._a)d._a.cancel();const ab=!d.open;if(ab)d.open=true;const h=r.scrollHeight;d._a=r.animate({height:ab?['0px',h+'px']:[h+'px','0px'],opacity:ab?[0,1]:[1,0]},{duration:300,easing:'ease'});d._a.onfinish=()=>{if(!ab)d.open=false;d._a=null}})});
/* losas de formulario */
$$('[data-losas]').forEach(c=>{const f=$('form',c),pon=b=>{$$('.losa',c).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});f.elements.tema.value=b.dataset.v};$$('.losa',c).forEach(b=>b.addEventListener('click',()=>pon(b)));const s=$('select',c);s&&s.addEventListener('change',()=>pon($$('.losa',c).find(b=>b.dataset.v===s.value)));const m={ceiba:'Mañana',cenote:'Pausa',duna:'Noche'}[new URLSearchParams(location.search).get('m')];if(m){const b=$$('.losa',c).find(x=>x.dataset.v===m);b&&pon(b)}});
/* formularios: no se envía nada; solo se pasa a gracias */
$$('[data-form]').forEach(f=>{const err=i=>{const v=i.value.trim();if(!v)return{nombre:'Escribe tu nombre.',correo:'Escribe tu correo.',whatsapp:'Escribe tu número.',mensaje:'Cuéntanos en qué te ayudamos.'}[i.name];if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return'Revisa tu correo, parece incompleto.';if(i.type==='tel'&&v.replace(/\D/g,'').length<10)return'Escribe tu número a 10 dígitos.';return''};
 const marca=i=>{const m=err(i),s=i.parentElement.querySelector('.err');s.textContent=m;s.id=s.id||'e-'+i.id;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');i.setAttribute('aria-describedby',s.id);return!m};const cs=$$('input[required],textarea[required]',f);
 cs.forEach(i=>i.addEventListener('input',()=>i.hasAttribute('aria-invalid')&&marca(i)));
 f.addEventListener('submit',e=>{e.preventDefault();const mal=cs.filter(i=>!marca(i));if(mal.length){mal[0].focus();return}try{sessionStorage.setItem('tgc-gracias',JSON.stringify({f:f.dataset.form,n:(f.elements.nombre?.value||'').trim().split(/\s+/)[0]}))}catch{}location.href='gracias.html'})});
const g1=$('[data-g1]');if(g1){try{const d=JSON.parse(sessionStorage.getItem('tgc-gracias')||'{}');if(d.f==='contacto'){g1.textContent=`Gracias${d.n?', '+d.n:''}`;$('[data-g2]').textContent='Recibimos tu mensaje.'}else if(d.n)g1.textContent=`Listo, ${d.n}, ya estás en la lista`}catch{}}
/* entrada suave */
if(!calma.matches&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.p-1 .t5,.p-3>.t5,.marco,.porque .mundo,.porque .tx,.fab .cont>div:first-child,.formas.sola .cont,.lin,.pre-i,.dif .t5').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('sube');io.observe(e)}})}
})();
