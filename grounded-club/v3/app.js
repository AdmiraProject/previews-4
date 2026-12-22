(()=>{
const $=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const A='../assets/v3/img/',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P={ceiba:{n:'Ceiba',s:'Mango',m:'mañana'},cenote:{n:'Cenote',s:'Maracuyá y manzanilla',m:'pausa'},duna:{n:'Duna',s:'Frutos silvestres',m:'noche'}},K=['ceiba','cenote','duna'];
const $$$=n=>'$'+n.toLocaleString('es-MX');
document.documentElement.className='js';

/* barra */
const br=$$('.bar span');if(br.length>1&&!calm){let i=0;setInterval(()=>{br[i].classList.remove('on');i=(i+1)%br.length;br[i].classList.add('on')},4200)}

/* cabecera: se esconde al bajar y vuelve al subir */
const hd=$('.hd'),mn=$('.mn'),mb=$('.mb'),ov=$('.ov');let ly=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)<6)return;hd.classList.toggle('up',y>ly&&y>160&&!mn.classList.contains('on'));ly=y},{passive:true});
hd.addEventListener('focusin',()=>hd.classList.remove('up'));
const menu=o=>{mn.classList.toggle('on',o);ov.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');mn.inert=!o};
menu(false);mb.onclick=()=>menu(mb.getAttribute('aria-expanded')!=='true');

/* acordeones */
document.addEventListener('click',e=>{const b=e.target.closest('[data-acc]');if(!b)return;const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);document.getElementById(b.getAttribute('aria-controls')).classList.toggle('on',o)});

/* sección fija */
const pin=$('.pin');if(pin&&!calm){const w=$$('.ln span',pin),so=$('.sol',pin),st=$('.st',pin);let t=0;
const f=()=>{t=0;const r=pin.getBoundingClientRect(),L=pin.offsetHeight-st.offsetHeight,k=innerWidth<1024?.45:1;if(r.bottom<-200||r.top>innerHeight*1.5)return;
const q=Math.min(1,Math.max(0,(-r.top+innerHeight*.35)/(L*.7+innerHeight*.35)));
w.forEach((e,i)=>{const a=Math.min(1,Math.max(0,(q-i*.24)/.24));e.style.transform=`translateY(${(1-a)*124}%)`});
const b=Math.min(1,Math.max(0,(-r.top-L*.55)/(L*.42)));so.style.transform=`translateY(${(90-b*255)*k}px)`};
addEventListener('scroll',()=>{t||(t=requestAnimationFrame(f))},{passive:true});addEventListener('resize',f);f()}

/* abanico y barras: solo se mueven a la vista */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target.matches('.orb'))e.target.classList.toggle('stop',!e.isIntersecting);else if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.15});
$$('.ch').forEach(e=>io.observe(e));const oo=new IntersectionObserver(es=>es.forEach(e=>$('.orb').classList.toggle('stop',!e.isIntersecting)));$('.fan')&&oo.observe($('.fan'));

/* clips reales */
const vs=$$('video[data-v]');if(vs.length){const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!calm&&!v.dataset.off){v.play().catch(()=>{})}else v.pause()}),{threshold:.4});vs.forEach(v=>vo.observe(v));
$$('[data-pv]').forEach(b=>{const v=b.parentNode.querySelector('video'),ic=()=>{b.innerHTML=v.paused?'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';b.setAttribute('aria-label',v.paused?'Reproducir video':'Pausar video')};v.addEventListener('play',ic);v.addEventListener('pause',ic);ic();b.onclick=()=>{if(v.paused){delete v.dataset.off;v.play()}else{v.dataset.off=1;v.pause()}}})}

/* carrito */
const KEY='tgc-v3',read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};let C=read();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch{}draw()};
const N={kit:'Kit de 3',socio:'Kit de socio fundador'},price={kit:1099,socio:999};
const sums=()=>{const b=K.map(k=>C[k]||0),j=Math.min(...b),r=b.reduce((a,x)=>a+x,0)-3*j;const bags=j*1099+Math.floor(r/2)*779+(r%2)*419,kits=(C.kit||0)*1099+(C.socio||0)*999,un=(C.kit||0)*3+(C.socio||0)*3+b.reduce((a,x)=>a+x,0);return{sub:bags+kits,ship:un===1?79:0,un,full:b.reduce((a,x)=>a+x,0)*419+kits}};
const dr=$('.dr'),bd=$('.bdy'),fo=$('.fo'),ov2=$('.ov.hi');let last;
const line=k=>{const kit=k in N,q=C[k];return`<div class="ci" data-p="${kit?'kit':k}"><div class="t${kit?' k':''}">${(kit?K:[k]).map(x=>`<img src="${A}bolsa-${x}.webp" alt="" width="80" height="108">`).join('')}</div><div><b>${kit?N[k]:P[k].n}</b><small>${kit?(k==='socio'?'Uno cada 3 meses':'Ceiba, Cenote y Duna'):P[k].s}</small><div class="qt"><button data-q="${k}|-1" aria-label="Quitar uno">−</button><span aria-live="polite">${q}</span><button data-q="${k}|1" aria-label="Agregar uno">+</button></div></div><div><div class="pp">${$$$(q*(kit?price[k]:419))}</div><button class="rm" data-q="${k}|-99">Quitar</button></div></div>`};
function draw(){const s=sums();$$('.ib .n').forEach(e=>{const n=Object.values(C).reduce((a,x)=>a+x,0);e.textContent=n||''});
const ks=['kit','socio',...K].filter(k=>C[k]>0);if(!ks.length){bd.innerHTML=`<div class="em"><img src="${A}gomita-mango.webp" alt="" width="110" height="94">Tu carrito está vacío.<br>Empieza por el kit.<button class="btn" style="width:100%" data-add="kit">Agregar el kit de 3</button></div>`;fo.hidden=true;return}
const have=K.filter(k=>C[k]>0),miss=K.filter(k=>!C[k]);let sg='';if(!C.kit&&!C.socio&&have.length===2)sg=`<div class="sug" data-p="${miss[0]}"><img src="${A}bolsa-${miss[0]}.webp" alt="" width="44" height="60"><span>Completa los tres sabores con ${P[miss[0]].n}.</span><button class="btn" data-add="${miss[0]}">Agregar</button></div>`;
bd.innerHTML=ks.map(line).join('')+sg;fo.hidden=false;const ah=s.full-s.sub;
$('.tot').innerHTML=(ah>0?`<div><span>Precio por llevar más de una</span><span>−${$$$(ah)}</span></div>`:'')+`<div><span>Envío</span><span>${s.ship?$$$(s.ship):'Gratis'}</span></div><div class="to"><span>Total</span><span>${$$$(s.sub+s.ship)}</span></div>`}
const cart=o=>{if(o){last=document.activeElement;menu(false)}dr.classList.toggle('on',o);ov2.classList.toggle('on',o);dr.inert=!o;document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('.dr .xc').focus({preventScroll:true}),60);else last&&last.focus({preventScroll:true})};
dr.inert=true;const add=(k,n=1)=>{C[k]=(C[k]||0)+n;save();if(!dr.classList.contains('on'))cart(true)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),q=e.target.closest('[data-q]');if(a){e.preventDefault();add(a.dataset.add)}else if(q){const[k,n]=q.dataset.q.split('|');C[k]=Math.max(0,(C[k]||0)+ +n);if(!C[k])delete C[k];save();const f=$(`[data-q="${k}|${n}"]`)||$('.dr .xc');f.focus()}else if(e.target.closest('[data-cart]')){e.preventDefault();cart(true)}else if(e.target.closest('[data-x]')||e.target===ov2)cart(false);else if(!e.target.closest('.hd')&&mb.getAttribute('aria-expanded')==='true')menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(dr.classList.contains('on'))cart(false);else if(mb.getAttribute('aria-expanded')==='true'){menu(false);mb.focus()}}
if(e.key==='Tab'&&dr.classList.contains('on')){const f=$$('button,a[href]',dr).filter(x=>x.offsetParent),a=f[0],z=f.at(-1);if(!dr.contains(document.activeElement)){a.focus();e.preventDefault()}else if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}});
draw();addEventListener('storage',()=>{C=read();draw()});

/* bloque de compra */
$$('.bb').forEach(bb=>{const pg=bb.dataset.pg,S={p:pg==='kit'?null:pg,plan:pg==='kit'?'kit':'solo',q:1,ev:0};
const th=$('.th',bb),mv=$('.mainv',bb);let cur=0;
const show=i=>{const im=$$('img',mv);cur=(i+im.length)%im.length;im.forEach((x,j)=>x.classList.toggle('on',j===cur));$$('button',th).forEach((b,j)=>b.setAttribute('aria-current',j===cur))};
const gf=(k,i)=>(i===4&&k!=='kit'&&k!=='cenote'&&document.documentElement.dataset.gente==='no'?'sin-':'')+`g-${k}-${i+1}`;const load=k=>{const alt=JSON.parse(bb.dataset.alts)[k];mv.innerHTML=alt.map((a,i)=>`<img src="${A}${gf(k,i)}.webp" alt="${a}" width="1278" height="1278"${i?' loading="lazy"':''}>`).join('');th.innerHTML=alt.map((a,i)=>`<button aria-label="${a}"><img src="${A}${gf(k,i)}.webp" alt="" width="85" height="85"></button>`).join('');bb.dataset.p=k;show(0)};
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show($$('button',th).indexOf(b))});
let x0=null;mv.addEventListener('pointerdown',e=>x0=e.clientX);addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)show(cur+(d<0?1:-1))});
mv.tabIndex=0;mv.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
const rd=()=>{const kit=S.plan==='kit',u=S.ev?999:1099,n=S.p?P[S.p].n:'Una bolsa';
$$('.tile',bb).forEach(t=>t.setAttribute('aria-pressed',kit||t.dataset.t===S.p));$('.cho',bb).textContent=kit?'los tres':P[S.p].n;$('.sab',bb).textContent=kit?'Una bolsa de cada sabor.':P[S.p].s+'.';
$$('.two button',bb).forEach((b,i)=>b.setAttribute('aria-pressed',S.ev===i));$$('.seg button',bb).forEach((b,i)=>b.setAttribute('aria-pressed',S.q===i+1));$('.cu',bb).textContent=kit?'¿Cuántos kits?':'¿Cuántas bolsas?';
$('[value=kit]',bb).checked=kit;$('[value=solo]',bb).checked=!kit;
$('.pk1',bb).innerHTML=$$$(u*(kit?S.q:1))+`<s>${$$$(1257*(kit?S.q:1))}</s>`;$('.ah',bb).textContent=S.ev?'Tu precio no cambia en 12 meses':`Ahorras $${158*(kit?S.q:1)} contra comprarlas por separado`;$('.tgm',bb).textContent=`${180*(kit?S.q:1)} gomitas en total`;$('.hdx',bb).textContent=S.ev?'Socio fundador, para los primeros 100':'Tres sabores, un solo paquete';
const q=kit?1:S.q;$('.ps',bb).textContent=S.p?(q>1?`2 bolsas de ${n}`:`Una bolsa de ${n}`):'Una bolsa';$('.pk2',bb).textContent=$$$(q>1?779:419);$('.sh2',bb).textContent=q>1?'Envío gratis':'Más $79 de envío';
$('.rn',bb).textContent=kit&&S.ev?'Recibes un kit cada 3 meses. Pausa o cancela cuando quieras.':kit?`${180*S.q} gomitas en total. Envío gratis.`:'60 gomitas por bolsa.'};
bb.addEventListener('click',e=>{const t=e.target.closest('button.tile'),a=e.target.closest('.two button'),s=e.target.closest('.seg button');
if(t){S.p=t.dataset.t;S.plan='solo';S.ev=0;load(S.p);rd()}if(a){S.ev=+a.dataset.e;if(S.ev&&S.plan!=='kit'){S.plan='kit';load('kit')}rd()}if(s){S.q=+s.dataset.n;rd()}
if(e.target.closest('.add')){S.plan==='kit'?add(S.ev?'socio':'kit',S.q):add(S.p,S.q)}
if(e.target.closest('.lb,.neto'))lab(S.plan==='kit'?(S.p||'ceiba'):S.p)});
bb.addEventListener('change',e=>{if(e.target.name.startsWith('plan')){S.plan=e.target.value;if(S.plan==='solo'){S.p=S.p||'ceiba';S.ev=0}load(S.plan==='kit'?'kit':S.p);rd()}});
if(new URLSearchParams(location.search).get('plan')==='socio'&&pg==='kit')S.ev=1;load(pg);rd()});

/* etiqueta */
const dg=$('#etq');function lab(k){dg.dataset.p=k;$$('[data-et]',dg).forEach(x=>x.hidden=x.dataset.et!==k);$$('.tg button',dg).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));dg.open||dg.showModal()}
if(dg){dg.addEventListener('click',e=>{const b=e.target.closest('.tg button');if(b)lab(b.dataset.k);if(e.target===dg||e.target.closest('.xc'))dg.close()});$$('[data-lab]').forEach(b=>b.onclick=()=>lab(b.dataset.lab))}

/* comparación */
$$('.tb').forEach(t=>{const hi=c=>{t.style.setProperty('--hc',['#C4480A','#1F5FD0','#5B2E87'][c]);$$('tr',t).forEach(r=>[...r.children].forEach((x,i)=>x.classList.toggle('hi',i===c+1)));$$('thead button',t).forEach((b,i)=>b.setAttribute('aria-pressed',i===c))};$$('thead button',t).forEach((b,i)=>b.onclick=()=>hi(i));hi(+t.dataset.c||0)});

/* pestañas */
$$('.tabs').forEach(s=>{const b=$$('[role=tab]',s),go=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=i!==j})};b.forEach((x,i)=>{x.onclick=()=>go(i);x.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+b.length)%b.length;go(n);b[n].focus()}}})});

/* botón fijo en la ficha */
const sk=$('.stk'),ab=$('.bb .add');if(sk&&ab){const f=()=>sk.classList.toggle('on',ab.getBoundingClientRect().bottom<0&&$('.ft').getBoundingClientRect().top>innerHeight);addEventListener('scroll',f,{passive:true});f();$('button',sk).onclick=()=>ab.click()}

/* pie en teléfono */
$$('.ft .nv button').forEach(b=>{const u=b.parentNode.nextElementSibling,mq=matchMedia('(max-width:1023px)'),s=()=>u.hidden=mq.matches&&b.getAttribute('aria-expanded')!=='true';mq.addEventListener('change',s);s();b.onclick=()=>{b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');s()}});

/* buscador de preguntas */
const se=$('#buscar');if(se){const nz=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');se.oninput=()=>{const q=nz(se.value.trim());let n=0;$$('.gr section').forEach(s=>{let m=0;$$('li',s).forEach(l=>{const ok=!q||nz(l.textContent).includes(q);l.hidden=!ok;m+=ok});s.hidden=!m;n+=m});$('.nr').hidden=!!n};se.form.onsubmit=e=>{e.preventDefault();const f=$('.gr li:not([hidden]) button');if(f&&se.value.trim()){f.getAttribute('aria-expanded')==='true'||f.click();f.focus()}}}
if(location.hash){const b=document.querySelector(`[data-acc]${location.hash}`);b&&b.click()}

/* temas de contacto */
$$('.ch2 button').forEach(b=>b.onclick=()=>{$$('.ch2 button').forEach(x=>x.setAttribute('aria-pressed',x===b));const t=$('#tema');t.value=b.textContent;$('#mensaje').focus()});
{const t={pedido:'Mi pedido',envios:'Envíos'}[new URLSearchParams(location.search).get('tema')],b=t&&[...document.querySelectorAll('.ch2 button')].find(x=>x.textContent===t);if(b){b.setAttribute('aria-pressed','true');document.querySelector('#tema').value=t}}

/* formularios: todavía no envían nada a ningún lado */
const V={nombre:v=>v.trim().length>1?'':'Escribe tu nombre.',correo:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Escribe un correo válido, por ejemplo nombre@correo.com.',whatsapp:v=>v.replace(/\D/g,'').length>=10?'':'Escribe tu WhatsApp a 10 dígitos.',mensaje:v=>v.trim().length>4?'':'Cuéntanos en qué te ayudamos.'};
$$('form[data-go]').forEach(f=>{f.noValidate=true;const ck=i=>{const m=V[i.name]?V[i.name](i.value):'';i.setAttribute('aria-invalid',!!m);$('#'+i.getAttribute('aria-describedby')).textContent=m;return!m};const is=$$('input:not([type=hidden]),textarea',f);is.forEach(i=>i.addEventListener('input',()=>i.getAttribute('aria-invalid')==='true'&&ck(i)));f.onsubmit=e=>{e.preventDefault();const bad=is.filter(i=>!ck(i));if(bad.length)bad[0].focus();else location.href=f.dataset.go}});
})();
/* carrusel de clips en teléfono */
(()=>{const u=document.querySelector('.cl ul');if(!u)return;const n=u.children.length,c=document.createElement('div');c.className='cn2';const a=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;c.innerHTML=`<button aria-label="Video anterior">${a('M15 5l-7 7 7 7')}</button><span aria-hidden="true">${'<i></i>'.repeat(n)}</span><button aria-label="Video siguiente">${a('M9 5l7 7-7 7')}</button>`;u.after(c);const st=()=>u.children[1].offsetLeft-u.children[0].offsetLeft,cur=()=>Math.round(u.scrollLeft/st()),f=()=>[...c.querySelectorAll('i')].forEach((x,i)=>x.classList.toggle('on',i===cur()));f();u.addEventListener('scroll',f,{passive:true});const[b1,b2]=c.querySelectorAll('button'),go=d=>u.scrollTo({left:((cur()+d+n)%n)*st(),behavior:'smooth'});b1.onclick=()=>go(-1);b2.onclick=()=>go(1)})();
