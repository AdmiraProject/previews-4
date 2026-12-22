(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion: reduce)'),mx=n=>'$'+n.toLocaleString('es-MX');
const N={ceiba:['Ceiba','Mango'],cenote:['Cenote','Maracuyá y manzanilla'],duna:['Duna','Frutos silvestres'],kit:['Kit de 3','Ceiba, Cenote y Duna'],socio:['Socio fundador','El kit cada 3 meses']};
const S=['ceiba','cenote','duna'];
/* carrito */
const K='tgc-v2-carro';let car={};try{car=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
for(const k in car)if(!N[k]||!(car[k]>0))delete car[k];
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(car))}catch(e){}};
function cuenta(){const q=S.map(k=>car[k]||0),t=Math.min(...q),r=q.reduce((a,b)=>a+b,0)-3*t,d=Math.floor(r/2),u=r%2;
 const lista=q.reduce((a,b)=>a+b,0)*419+(car.kit||0)*1257+(car.socio||0)*1257,sub=t*1099+d*779+u*419+(car.kit||0)*1099+(car.socio||0)*999;
 const env=(t||d||car.kit||car.socio)?0:u?79:0;return{sub,ahorro:lista-sub,env,total:sub+env,n:Object.values(car).reduce((a,b)=>a+b,0)}}
const foto=k=>k=='kit'||k=='socio'?'<div class="duo" style="--dh:52px"><img src="img/b-cenote.webp" alt=""><img src="img/b-ceiba.webp" alt=""><img src="img/b-duna.webp" alt=""></div>':`<img src="img/b-${k}.webp" alt="">`;
const cj=$('.cj'),cf=$('.cajon footer');
function pinta(){const c=cuenta();$$('[data-carro] i').forEach(i=>i.textContent=c.n||'');$$('[data-carro]').forEach(b=>b.setAttribute('aria-label',c.n?`Abrir carrito, ${c.n} ${c.n==1?'producto':'productos'}`:'Abrir carrito'));
 if(!c.n){cj.innerHTML='<div class="vac"><p class="d h">Tu carrito está vacío.</p><p>Empieza por el kit.</p><a class="pill pn" href="kit-de-3.html">Ver el kit de 3</a></div>';cf.hidden=true;return}
 cf.hidden=false;let h=Object.keys(car).map(k=>`<div class="ln"><div class="mi">${foto(k)}</div><div><h3 class="d">${N[k][0]}</h3><p>${N[k][1]}</p><div class="ct"><button data-q="${k}" data-d="-1" aria-label="Quitar uno de ${N[k][0]}">−</button><span>${car[k]}</span><button data-q="${k}" data-d="1" aria-label="Agregar uno de ${N[k][0]}">+</button></div></div><b>${mx({kit:1099,socio:999}[k]*car[k]||419*car[k])}</b></div>`).join('');
 const hay=S.filter(k=>car[k]),falta=S.filter(k=>!car[k]);if(hay.length&&falta.length&&!car.kit&&!car.socio){const f=falta[falta.length-1];h+=`<div class="sug"><img src="img/b-${f}.webp" alt=""><span>Otra bolsa, mejor precio.<br><b>${N[f][0]}, ${N[f][1].toLowerCase()}</b></span><button data-mas="${f}">Agregar</button></div>`}
 cj.innerHTML=h;cf.innerHTML=`<dl><dt>Precio por separado</dt><dd>${mx(c.sub+c.ahorro)}</dd>${c.ahorro?`<dt>Ahorras</dt><dd>−${mx(c.ahorro)}</dd>`:''}<dt>Envío</dt><dd>${c.env?mx(c.env):'Gratis'}</dd><dt class="tt">Total</dt><dd class="tt">${mx(c.total)}</dd></dl><a class="bt" href="pre-registro.html#checkout-pendiente">Ir a pagar</a><small>El pago abre cuando llegue el producto. Aparta tu lugar con tu correo.</small>`;}
const mas=(k,n=1)=>{car[k]=(car[k]||0)+n;if(car[k]<1)delete car[k];guarda();pinta()};
let foco=null;const cajon=$('.cajon'),velo=$('.velo'),menu=$('.menu');
const trampa=(caja,e)=>{if(e.key!='Tab')return;const f=$$('a[href],button,input',caja).filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement==f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement==f.at(-1)){e.preventDefault();f[0].focus()}};
const abre=(el)=>{foco=document.activeElement;el.classList.add('on');document.body.style.overflow='hidden';if(el==cajon)velo.classList.add('on');requestAnimationFrame(()=>$('.cx',el).focus())};
const cierra=()=>{[cajon,velo,menu].forEach(x=>x.classList.remove('on'));$('[data-menu]').setAttribute('aria-expanded','false');document.body.style.overflow='';foco&&foco.focus&&foco.focus();foco=null};
$$('[data-carro]').forEach(b=>b.onclick=()=>abre(cajon));$('[data-menu]').onclick=e=>{e.currentTarget.setAttribute('aria-expanded','true');abre(menu)};
velo.onclick=cierra;$$('.cx').forEach(b=>b.onclick=cierra);cajon.addEventListener('keydown',e=>trampa(cajon,e));menu.addEventListener('keydown',e=>trampa(menu,e));
cj.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.q){const q=b.dataset.q,d=b.dataset.d;mas(q,+d);($(`[data-q="${q}"][data-d="${d}"]`)||$('.cajon .cx')).focus()}if(b.dataset.mas){mas(b.dataset.mas);$('.cajon .cx').focus()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-agrega]');if(!b)return;e.preventDefault();b.dataset.agrega.split(',').forEach(k=>mas(k));abre(cajon)});
/* búsqueda */
const IDX=[['Kit de 3','kit-de-3','kit tres sabores paquete 180 gomitas envío gratis mango maracuyá'],['Ceiba, mango','ceiba','mañana l-carnitina cla té verde vitamina c naranja amarilla'],['Cenote, maracuyá y manzanilla','cenote','pausa tarde l-teanina magnesio vitamina b6 c azul coral'],['Duna, frutos silvestres','duna','noche l-teanina 5-htp gaba azafrán melatonina morada'],['Dúos de dos bolsas','tienda','dos bolsas 779 dúo'],['Socio fundador','club','club plan suscripción 999 cada 3 meses cancelar'],['Ingredientes','ingredientes','etiqueta miligramos pectina eritritol azúcar vegano lista'],['Elige tu momento','elige-tu-momento','cuál empezar preguntas quiz'],['Preguntas','preguntas','envío azúcar vegano china medicamento cuántas'],['Nosotros','nosotros','marca mexicana historia'],['Envíos','envios','costo 79 gratis cuándo llegan'],['Contacto','contacto','escribir ayuda instagram'],['Pre-registro','pre-registro','avísame lista correo']];
const lim=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const bu=$('.busca'),bq=$('#q'),bl=$('ul',bu),bb=$('[data-busca]');
const halla=()=>{const t=lim(bq.value.trim()).split(/\s+/).filter(Boolean);return t.length?IDX.filter(i=>t.every(x=>lim(i[0]+' '+i[2]).includes(x))).slice(0,5):[]};
const muestra=()=>{const r=halla();bl.innerHTML=r.length?r.map(i=>`<li><a href="${i[1]}.html">${i[0]}</a></li>`).join(''):bq.value.trim()?'<li><p>No encontramos eso. Prueba con un sabor o un ingrediente.</p></li>':''};
const cb=()=>{bu.classList.remove('on');bb.setAttribute('aria-expanded','false')};
bb.onclick=()=>{const o=bu.classList.toggle('on');bb.setAttribute('aria-expanded',o);if(o)bq.focus()};bq.oninput=muestra;bu.onsubmit=e=>{e.preventDefault();const r=halla();r.length?location.href=r[0][1]+'.html':(muestra(),bq.value.trim()||bq.focus())};
document.addEventListener('click',e=>{if(!e.target.closest('.busca,[data-busca]'))cb()});
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(bu.classList.contains('on')){cb();bb.focus()}else if(cajon.classList.contains('on')||menu.classList.contains('on'))cierra()});
/* mezcla en órbita */
$$('[data-mez]').forEach(m=>{const esc=$('.esc',m),chico=matchMedia('(max-width:899px)');let k=$('.bag.on',m).dataset.b,i=0;
 const ang={};const pon=()=>{const g=$(`.tis[data-g="${k}"]`,m),ts=$$('.ti',g),n=ts.length,ch=chico.matches,R=m.classList.contains('una')?(ch?129:190):(ch?123:173.5);
  const meta=(ch?90:0)-i*360/n;let a=ang[k];if(a===undefined)a=meta;else{let d=((meta-a)%360+540)%360-180;a+=d}ang[k]=a;
  ts.forEach((t,j)=>{const x=a+j*360/n,on=j==i;t.style.transform=`translate(-50%,-50%) rotate(${x}deg) translateX(${on?R+(ch?30:m.classList.contains('una')?26:23):R}px) rotate(${-x}deg) scale(${on?1.45:.82})`;t.style.opacity=on?1:.88;t.classList.toggle('on',on)});
  $$('[data-g]',m).forEach(e=>e.hidden=e.dataset.g!=k);$$('.bag',m).forEach(b=>b.classList.toggle('on',b.dataset.b==k));
  $$('.sw button',m).forEach(b=>{const o=b.dataset.k==k;b.classList.toggle('on',o);b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1});
  $$(`.pills[data-g="${k}"] .pi`,m).forEach((p,j)=>{p.classList.toggle('on',j==i);p.setAttribute('aria-pressed',j==i)});
  $$('.cop>div',m).forEach(c=>c.classList.toggle('on',c.dataset.c==k+'-'+i));};
 $$('.ti',m).forEach(t=>t.style.transition=calma.matches?'none':'transform .8s cubic-bezier(.2,.7,.2,1),opacity .45s ease');
 m.addEventListener('click',e=>{const s=e.target.closest('.sw button'),p=e.target.closest('.pi,.ti');if(s){k=s.dataset.k;i=0;pon()}else if(p){i=+p.dataset.i;pon()}});
 const sw=$('.sw',m);sw&&sw.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const b=$$('button',sw),n=(b.findIndex(x=>x.dataset.k==k)+d+b.length)%b.length;k=b[n].dataset.k;i=0;pon();b[n].focus()});
 chico.addEventListener('change',()=>{delete ang[k];pon()});pon()});
/* pausa de cinta */
$$('[data-pausa]').forEach(s=>$('.pausa',s).onclick=e=>{const q=s.classList.toggle('quieta');e.currentTarget.setAttribute('aria-pressed',q);e.currentTarget.textContent=q?'▶':'❚❚';e.currentTarget.setAttribute('aria-label',q?'Reanudar movimiento':'Pausar movimiento')});
/* riel de video */
$$('[data-riel]').forEach(s=>{const r=$('.vs',s),[a,b]=$$('.fl button',s);const paso=()=>r.children[1].offsetLeft-r.children[0].offsetLeft;const est=()=>{a.setAttribute('aria-disabled',r.scrollLeft<4);b.setAttribute('aria-disabled',r.scrollLeft>r.scrollWidth-r.clientWidth-4)};a.onclick=()=>r.scrollBy({left:-paso(),behavior:calma.matches?'auto':'smooth'});b.onclick=()=>r.scrollBy({left:paso(),behavior:calma.matches?'auto':'smooth'});r.addEventListener('scroll',est,{passive:true});addEventListener('resize',est);est()});
$$('.vv').forEach(v=>{const el=$('video',v),b=$('button',v),t=b.getAttribute('aria-label');b.onclick=()=>{if(el.paused){$$('.vv video').forEach(o=>o!=el&&o.pause());el.play().catch(()=>{})}else el.pause()};el.onplay=()=>{v.classList.add('play');b.setAttribute('aria-label',t.replace('Reproducir','Pausar'))};el.onpause=()=>{v.classList.remove('play');b.setAttribute('aria-label',t)}});
/* formularios: nada sale de este navegador */
const correoOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
$$('form[data-corto]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=$('input',f),x=$('.err',f);if(!correoOk(i.value.trim())){x.hidden=false;x.textContent=i.value.trim()?'Revisa tu correo. Debe verse así: nombre@correo.com':'Escribe tu correo para avisarte.';i.setAttribute('aria-invalid','true');i.focus();return}location.href='gracias.html'});
$$('form[data-largo]').forEach(f=>{const V={nombre:v=>v.length>1||'Escribe tu nombre.',correo:v=>correoOk(v)||(v?'Revisa tu correo. Debe verse así: nombre@correo.com':'Escribe tu correo.'),tel:v=>{const d=v.replace(/\D/g,'');return(d.length==10||(d.length==12&&d.startsWith('52')))||(v?'Tu WhatsApp debe tener 10 dígitos.':'Escribe tu WhatsApp a 10 dígitos.')},mensaje:v=>v.length>3||'Cuéntanos en qué te ayudamos.'};
 const ve=i=>{const r=V[i.name]?V[i.name](i.value.trim()):true,x=$('#e-'+i.name);if(r===true){x&&(x.hidden=true);i.removeAttribute('aria-invalid');return true}x.hidden=false;x.textContent=r;i.setAttribute('aria-invalid','true');return false};
 const I=$$('input,textarea',f).filter(i=>V[i.name]);I.forEach(i=>{i.addEventListener('blur',()=>i.value&&ve(i));i.addEventListener('input',()=>i.hasAttribute('aria-invalid')&&ve(i))});
 f.onsubmit=e=>{e.preventDefault();const m=I.filter(i=>!ve(i));if(m.length)return m[0].focus();location.href='gracias.html'+(f.dataset.largo?'?de='+f.dataset.largo:'')}});
if(document.body.dataset.p=='gracias'&&new URLSearchParams(location.search).get('de')=='contacto'){$('[data-t]').textContent='Listo, recibimos tu mensaje.';$('[data-s]').textContent='Te respondemos por correo.'}
const re=$('[data-resumen]');if(re){const c=cuenta();if(c.n){re.hidden=false;$('.rl',re).innerHTML=Object.keys(car).map(k=>`<li><span>${N[k][0]}${car[k]>1?', '+car[k]+' piezas':''}</span></li>`).join('')+`<li class="t"><span>Total con envío</span><b>${mx(c.total)}</b></li>`}}
/* ficha de producto */
const fi=$('[data-ficha]');if(fi){const k=fi.dataset.ficha,g=$$('.gal .fo',fi),mi=$$('.minis button',fi);let n=0;
 const ir=i=>{n=(i+g.length)%g.length;g.forEach((x,j)=>x.classList.toggle('on',j==n));mi.forEach((x,j)=>{x.classList.toggle('on',j==n);x.setAttribute('aria-current',j==n)})};mi.forEach((b,i)=>b.onclick=()=>ir(i));$('.ga',fi).onclick=()=>ir(n-1);$('.gb',fi).onclick=()=>ir(n+1);
 let tx=null;const es=$('.esce',fi);es.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});es.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)ir(n+(d<0?1:-1))});es.addEventListener('keydown',e=>{if(e.key=='ArrowRight')ir(n+1);if(e.key=='ArrowLeft')ir(n-1)});
 const btn=$('[data-compra]',fi),term=$('.term',fi),fij=$('.fija'),dos=$('.dos',fi);
 const val=()=>{const plan=$('input[name=plan]:checked',fi).value,p=$('input[name=paq]:checked',fi);$('.paqs',fi).hidden=plan=='socio';const q=plan=='socio'?'socio':p.value;if(dos)dos.hidden=q!='2';
  const s2=dos?$('input[name=dos]:checked',dos).value:k;const D={1:[419,`Agregar ${N[k==='kit'?'ceiba':k][0]}`,'1 bolsa, 60 gomitas. Envío $79.',[k]],2:[779,'Agregar dos bolsas','2 bolsas, 120 gomitas. Envío gratis.',[k,s2]],kit:[1099,'Agregar el kit','3 bolsas, 180 gomitas. Envío gratis.',['kit']],kit2:[2198,'Agregar dos kits','6 bolsas, 360 gomitas. Envío gratis.',['kit','kit']],socio:[999,'Quiero ser socio','Tu kit cada 3 meses. Envío gratis. Cancela cuando quieras.',['socio']]}[q];
  $('span',btn).textContent=D[1];$('b',btn).textContent=mx(D[0]);btn.dataset.agrega=D[3].join(',');term.textContent=D[2];const f=$('.fija button');f.dataset.agrega=btn.dataset.agrega;$('b',f).textContent=mx(D[0]);const h=$('.fija p');if(k!='kit')h.innerHTML=q=='socio'||q=='kit'?'Kit de 3<small>180 gomitas</small>':q=='2'?`${s2==k?N[k][0]:N[k][0]+' y '+N[s2][0]}<small>120 gomitas</small>`:`${N[k][0]}<small>60 gomitas</small>`};
 $$('input',fi).forEach(i=>i.addEventListener('change',val));const u=new URLSearchParams(location.search).get('paq');if(u){const r=$(`input[name=paq][value="${CSS.escape(u)}"]`,fi);r&&(r.checked=true)}val();
 new IntersectionObserver(([e])=>{const o=!e.isIntersecting&&e.boundingClientRect.top<0;fij.classList.toggle('on',o);fij.inert=!o},{threshold:0}).observe(btn)}
/* anillo ligado al scroll */
$$('.anillo').forEach(a=>{const st=$('.an-e',a),t=$$('.an-t',a),L=t.length;let pend=0;const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
 if(calma.matches){a.classList.add('fijo');return}
 const f=()=>{pend=0;const r=a.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;const p=Math.min(1,Math.max(0,-(r.top-90)/(r.height-st.offsetHeight))),W=st.clientWidth,H=st.clientHeight,ch=W<700,R=ch?W*.4:Math.min(191,H*.36),ent=ease(p/.12+.45),ab=ease((p-.58)/.24);
  t.forEach((x,i)=>{const w=x.offsetWidth,h=x.offsetHeight,g=(i/L*360-90+p*230)*Math.PI/180;let X=Math.cos(g)*R,Y=Math.sin(g)*R;if(i==0){const b=ch?84:102,A=b+(W-b)*ab,B=b+(H-b)*ab;x.style.width=A+'px';x.style.height=B+'px';x.style.margin=`${-B/2}px 0 0 ${-A/2}px`;x.style.transform=`translate(${X*(1-ab)}px,${Y*(1-ab)}px)`;x.style.zIndex=ab>0?3:1;x.style.borderRadius=(30*(1-ab))+'px';x.style.opacity=1}else{x.style.transform=`translate(${X*(1+ab*.5)}px,${Y*(1+ab*.5)}px) scale(${.7+.3*ent})`;x.style.opacity=ent*(1-ab)}x.style.filter=ent<.98?`blur(${(1-ent)*14}px)`:'none'});
  $('.an-c',a).style.opacity=1-ease((p-.5)/.12);const fi=$('.an-f',a),q=ease((p-.82)/.1);fi.style.opacity=q;fi.style.transform=`translateY(${(1-q)*24}px)`;fi.style.visibility=q>.02?'visible':'hidden'};
 const go=()=>pend||(pend=requestAnimationFrame(f));addEventListener('scroll',go,{passive:true});addEventListener('resize',go);f()});
/* flotantes */
const fl=$$('[data-flota]');if(fl.length&&!calma.matches){let p=0;const f=()=>{p=0;fl.forEach((e,i)=>{const r=e.parentElement.getBoundingClientRect(),v=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));e.style.translate=`0 ${(v-.5)*(i%2?-1:1)*(innerWidth<900?12:28)}px`})};const g=()=>p||(p=requestAnimationFrame(f));addEventListener('scroll',g,{passive:true});f()}
/* las bolsas de "Otras formas" entran con un rebote corto, una sola vez */
$$('.pg').forEach(g=>{if(calma.matches||!Element.prototype.animate)return;new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();const ch=innerWidth<900,k=ch?.8:1,y=ch?5.4:8,T=(a,b,c)=>`translate3d(0,${a}px,0) rotate(${b}deg) scale(${c})`;
 $$('.fr',g).forEach((f,i)=>{const b=f.firstElementChild;if(b&&b.offsetHeight<f.offsetHeight*.95)b.animate([{transform:T(y,-4,.9),opacity:0,offset:0},{transform:T(y*.45,-1.79,.955),opacity:.42,offset:.1},{transform:T(0,0,1),opacity:.77,offset:.19},{transform:T(-y*.1,.42,1.01),opacity:1,offset:.27},{transform:T(0,0,1),opacity:1,offset:.46},{transform:T(0,2.52,1),opacity:1,offset:.56},{transform:T(0,-1.2,1),opacity:1,offset:.7},{transform:T(0,.5,1),opacity:1,offset:.85},{transform:'none',opacity:1,offset:1}],{duration:1300*k,delay:(120+80*i)*k,easing:'linear',fill:'backwards'})})},{rootMargin:'0px 0px -60px'}).observe(g)});
/* preguntas */
const pb=$('#pb');if(pb){const it=$$('.lista details'),c=$('.cnt');const f=()=>{const t=lim(pb.value.trim());let n=0;it.forEach(d=>{const o=!t||lim(d.textContent).includes(t);d.hidden=!o;n+=o});c.textContent=t?(n?`${n} ${n==1?'respuesta':'respuestas'}`:'No hay respuestas con esa palabra. Escríbenos desde Contacto.'):`${it.length} respuestas`};pb.oninput=f;pb.form.onsubmit=e=>{e.preventDefault();const p=it.find(d=>!d.hidden);if(p&&pb.value.trim()){p.open=true;$('summary',p).focus()}};f()}
/* filtros de tienda */
const ch=$$('[data-filtro]');if(ch.length)ch.forEach(b=>b.onclick=()=>{ch.forEach(x=>{const o=x==b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});const v=b.dataset.filtro;$$('[data-grupo]').forEach(g=>g.hidden=v!='todo'&&g.dataset.grupo!=v)});
if(ch.length&&location.hash=='#duos')$('#duos').scrollIntoView();
/* elige tu momento */
const qz=$('[data-quiz]');if(qz){const ps=$$('fieldset',qz),res=$('.res',qz),bar=$('.pro i',qz),lab=$('.pro span',qz),at=$('.atr',qz);let n=0,v=[];
 const ver=(foc)=>{ps.forEach((p,i)=>p.hidden=i!=n);res.hidden=n<ps.length;at.hidden=n==0;bar.style.width=(n/ps.length*100)+'%';lab.textContent=n<ps.length?`${n+1} de ${ps.length}`:'Listo';
  if(n==ps.length){const s={ceiba:0,cenote:0,duna:0};v.forEach((x,i)=>x.split('+').forEach(y=>s[y]!==undefined&&(s[y]+=i==0?3:2)));const m=v[0]=='kit'?'kit':S.slice().sort((a,b)=>s[b]-s[a])[0];$$('.rs',res).forEach(r=>r.hidden=r.dataset.r!=m)}
  if(foc){const h=n<ps.length?$('legend',ps[n]):$('.rs:not([hidden]) h2',res);h.tabIndex=-1;h.focus({preventScroll:true})}};
 qz.addEventListener('click',e=>{const o=e.target.closest('.op');if(o){v[n]=o.dataset.v;n++;ver(1)}if(e.target.closest('.atr')){n--;ver(1)}if(e.target.closest('.otra')){n=0;v=[];ver(1)}});ver()}
addEventListener('pageshow',()=>{try{car=JSON.parse(localStorage.getItem(K))||{}}catch(e){}pinta()});pinta();
})();
