(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],LX=window.LX,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,$m=n=>'$'+n.toLocaleString('en-US');
const di=t=>{$('#avisos').textContent='';setTimeout(()=>$('#avisos').textContent=t,50)};
// aparición
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});
$$('[data-r]').forEach(e=>{const r=e.getBoundingClientRect();io.observe(e)});
// carruseles
const rieles=new Map();
// curva 'ease' de 400 ms para los carriles
const suave=x=>{if(x<=0||x>=1)return x<=0?0:1;const b=(u,p,q)=>3*(1-u)*(1-u)*u*p+3*(1-u)*u*u*q+u*u*u;let l=0,h=1,u=x;for(let i=0;i<18;i++){u=(l+h)/2;b(u,.25,.25)<x?l=u:h=u}return b(u,.1,1)};
function riel(el){if(rieles.has(el.id))return rieles.get(el.id);const pv=$$(`[data-prev="${el.id}"]`),nx=$$(`[data-next="${el.id}"]`);const paso=()=>{const a=el.children[0],b=el.children[1];return b?b.offsetLeft-a.offsetLeft:a.offsetWidth};
 const est=()=>{const m=el.scrollWidth-el.clientWidth;$$(`[data-prev="${el.id}"]`).forEach(b=>b.disabled=el.scrollLeft<4);$$(`[data-next="${el.id}"]`).forEach(b=>b.disabled=el.scrollLeft>m-4);el.dispatchEvent(new CustomEvent('riel',{detail:Math.round(el.scrollLeft/paso())}))};
 el.addEventListener('scroll',()=>requestAnimationFrame(est),{passive:true});let meta=null,vez=0;const va=x=>{x=Math.max(0,Math.min(el.scrollWidth-el.clientWidth,x));if(quieto){el.scrollLeft=x;return}const de=el.scrollLeft,yo=++vez;meta=x;el.style.scrollSnapType='none';let t0;const f=t=>{if(yo!==vez)return;t0??=t;const q=Math.min(1,(t-t0)/400);el.scrollLeft=de+(x-de)*suave(q);if(q<1)requestAnimationFrame(f);else fin()};requestAnimationFrame(f)},fin=()=>{vez++;meta=null;el.style.scrollSnapType=''};
 ['wheel','touchstart','pointerdown'].forEach(n=>el.addEventListener(n,()=>meta!==null&&fin(),{passive:true}));
 const o={est,ir:n=>va(n*paso()),mov:d=>va((Math.round((meta??el.scrollLeft)/paso())+d)*paso())};rieles.set(el.id,o);est();return o}
$$('.riel,.riel-m,.mo-v').forEach(riel);addEventListener('resize',()=>rieles.forEach(r=>r.est()));
document.addEventListener('click',e=>{const p=e.target.closest('[data-prev]'),n=e.target.closest('[data-next]');if(p)rieles.get(p.dataset.prev)?.mov(-1);if(n)rieles.get(n.dataset.next)?.mov(1)});
// pestañas
$$('.tabs').forEach(t=>{const bs=$$('[role=tab]',t);const act=(b,f)=>{bs.forEach(x=>{const s=x===b;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!s});const pn=document.getElementById(b.getAttribute('aria-controls'));const pie=$('#ex-pie');if(pie&&pn.classList.contains('riel')){$('.fl',pie).dataset.prev=pn.id;$$('.fl',pie)[1].dataset.next=pn.id;riel(pn).ir(0)}rieles.forEach(r=>r.est());if(f)b.focus();if(t.scrollWidth>t.clientWidth)t.scrollTo({left:b.offsetLeft-60,behavior:quieto?'auto':'smooth'})};
 bs.forEach((b,i)=>{b.onclick=()=>act(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();act(bs[(i+d+bs.length)%bs.length],1)}}})});
// acordeones
const abre=(c,s)=>{c.classList.toggle('on',s);$('button',c).setAttribute('aria-expanded',s)};
$$('.mo').forEach(m=>{const as=$$('.mo-a',m),v=$('.mo-v',m),pt=$$('.puntos i',m);let act=0,fijo=0;const marca=i=>{act=i;as.forEach((a,k)=>abre(a,k===i));pt.forEach((p,k)=>p.classList.toggle('v',k===i))};marca(0);
 as.forEach((a,i)=>$('.mo-h',a).onclick=()=>{if(a.classList.contains('on')&&i===act){abre(a,false);act=-1;return}fijo=Date.now()+700;marca(i);riel(v).ir(i)});
 v.addEventListener('riel',e=>{if(!m.hidden&&Date.now()>fijo&&e.detail!==act&&(act!==-1||v._u!==e.detail))marca(e.detail);v._u=e.detail});
 $('[data-add-mo]',m).onclick=()=>{const i=Math.round(v.scrollLeft/v.clientWidth);mete($$('.mo-c',m)[i]&&claves[m.id][i])}});
const claves={'mo-dias':['creatina','colageno','whey'],'mo-antes':['xmora','ella'],'mo-despues':['isox','matrix']};
const at=$$('.at-i');at.forEach(a=>$('button',a).onclick=()=>{const s=!a.classList.contains('on');at.forEach(x=>abre(x,x===a&&s))});
$$('.ab-c').forEach(c=>{const b=$('.ab-b',c);$('button',b).onclick=()=>abre(b,!b.classList.contains('on'))});
const hash=()=>{const c=location.hash&&$(location.hash+'.ab-c');if(c)abre($('.ab-b',c),true)};addEventListener('hashchange',hash);hash();
// hoy también cuenta: avanza una tarjeta cada 5 s, siempre en la misma dirección
if($('#cu-r')){const r=$('#cu-r'),v=$('#cu-v');let x=0,pausa=false,ult=0,empuje=0;const n=r.children.length/2,pw=()=>r.children[1].offsetLeft-r.children[0].offsetLeft;let w=pw();addEventListener('resize',()=>w=pw());
 const f=t=>{const dt=Math.min(50,t-(ult||t));ult=t;if(!pausa&&!quieto)x+=w*dt/5000;if(Math.abs(empuje)>.5){const d=empuje*Math.min(1,dt/140);x+=d;empuje-=d}const tot=w*n;x=((x%tot)+tot)%tot;r.style.transform=`translate3d(${-x}px,0,0)`;requestAnimationFrame(f)};requestAnimationFrame(f);
 v.onpointerenter=v.onfocus=()=>pausa=true;v.onpointerleave=v.onblur=()=>pausa=false;$('#cu-n').onclick=()=>empuje+=w;$('#cu-p').onclick=()=>empuje-=w;let px=null;v.onpointerdown=e=>{px=e.clientX};addEventListener('pointermove',e=>{if(px!==null){x-=e.clientX-px;px=e.clientX}});addEventListener('pointerup',()=>{px=null;pausa=false});addEventListener('pointercancel',()=>px=null);v.onkeydown=e=>{if(e.key==='ArrowRight')empuje+=w;if(e.key==='ArrowLeft')empuje-=w}}
// menú grande
const bm=$('#bt-mega'),mg=$('#mega');const mega=s=>{mg.hidden=!s;bm.setAttribute('aria-expanded',s)};bm.onclick=()=>mega(mg.hidden);let tm;if(matchMedia('(hover:hover)').matches){bm.onpointerenter=()=>{clearTimeout(tm);mega(true)};$('.hdr').onpointerleave=()=>tm=setTimeout(()=>mega(false),180);$('.hdr').onpointerenter=()=>clearTimeout(tm)}
bm.addEventListener('pointerdown',()=>{if(!mg.hidden)bm.dataset.ab=1});bm.onclick=()=>{if(bm.dataset.ab){delete bm.dataset.ab;return}mega(mg.hidden)};mg.addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(b){$$('[data-mt]',mg).forEach(x=>x.setAttribute('aria-selected',x===b));$$('.mega-g',mg).forEach(g=>g.hidden=g.id!==b.dataset.mt)}else if(e.target.closest('a'))mega(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.hdr'))mega(false)});
// ventanas
let abierta=null,antes=null;const velo=$('#velo');function abrir(el){if(abierta)cerrar();mega(false);antes=document.activeElement;abierta=el;el.hidden=velo.hidden=false;const sb=innerWidth-document.documentElement.clientWidth;document.body.style.cssText=`overflow:hidden;padding-right:${sb}px`;($('input',el)||$('button',el)).focus()}
function cerrar(){if(!abierta)return;abierta.hidden=velo.hidden=true;document.body.style.cssText='';abierta=null;$('#bt-menu').setAttribute('aria-expanded',false);antes?.focus?.()}
velo.onclick=cerrar;document.addEventListener('click',e=>{if(e.target.closest('[data-cerrar]'))cerrar()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){cerrar();mega(false)}if(e.key==='Tab'&&abierta){const f=$$('a[href],button:not(:disabled),input',abierta).filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
$('#bt-menu').onclick=e=>{abrir($('#movil'));e.currentTarget.setAttribute('aria-expanded',true)};$('#movil').addEventListener('click',e=>{if(e.target.closest('a'))cerrar()});
// buscar
const nor=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const q=$('#q'),br=$('#bus-r');$$('[data-buscar]').forEach(b=>b.onclick=()=>{abrir($('#buscar'));q.value='';pinta()});
const todo=Object.entries(LX.c).map(([k,p])=>({k,...p}));
function pinta(){const t=nor(q.value.trim()),pal=t.split(/\s+/);const l=t?todo.filter(p=>{const h=nor([p.n,p.g==='ella'?'para ella sexy':p.g,...p.s].join(' '));return pal.every(w=>h.includes(w))}).slice(0,6):['isox','creatina','colageno','x'].map(k=>({k,...LX.c[k]}));br.replaceChildren(...(l.length?l.map(p=>{const li=document.createElement('li'),a=document.createElement('a'),im=new Image;im.src=`img/t-${p.i}.webp`;im.alt='';im.width=40;im.height=48;a.href=p.h;a.append(im,Object.assign(document.createElement('b'),{textContent:p.n}),Object.assign(document.createElement('span'),{textContent:p.st?$m(p.p):'Agotado'}));li.append(a);return li}):[Object.assign(document.createElement('li'),{innerHTML:'<p>No encontramos ese producto. <a href="tienda.html">Ver la tienda</a></p>'})]))}
q.oninput=pinta;$('.bus').onsubmit=e=>{e.preventDefault();$('a',br)?.focus()};
// carrito local
const K='lx-v1-carrito';let car=[];try{car=JSON.parse(localStorage.getItem(K))||[]}catch{}car=car.map(l=>({k:LX.d[l.k]||l.k,s:l.s||'',c:Math.min(20,Math.max(1,l.c|0))})).filter(l=>LX.c[l.k]?.st);
const img=l=>`img/t-${LX.c[l.k].f[l.s]||LX.c[l.k].i}.webp`,suma=()=>car.reduce((s,l)=>s+l.c*LX.c[l.k].p,0);
const linea=(l,i)=>{const x=LX.c[l.k];return`<div class="li-ca"><a href="${x.h}" tabindex="-1" aria-hidden="true"><img src="${img(l)}" width="76" height="92" alt=""></a><div><p><a href="${x.h}">${x.n}</a></p>${l.s?`<small>${l.s}</small><br>`:''}<div class="cant"><button type="button" data-c="${i},-1" aria-label="Quitar un ${x.n}">−</button><span>${l.c}</span><button type="button" data-c="${i},1" aria-label="Agregar otro ${x.n}"${l.c>19?' disabled':''}>+</button></div></div><p>${$m(x.p*l.c)}</p></div>`};
const falta=t=>{const f=Math.max(0,2000-t);return`<p>${f?`Te faltan ${$m(f)} para el envío gratis.`:'Tu envío es gratis.'}</p><div class="prog"><i style="width:${Math.min(100,t/20)}%"></i></div>`};
function guarda(){try{localStorage.setItem(K,JSON.stringify(car))}catch{}const n=car.reduce((s,l)=>s+l.c,0);$$('[data-n]').forEach(e=>e.textContent=n);const b=$('#car-b'),p=$('#car-p');p.hidden=!n;const t=suma();
 b.innerHTML=n?car.map(linea).join(''):`<div class="vacio"><p>Todavía no hay nada aquí.</p><a class="b-n" href="tienda.html">Ver la tienda</a></div>`;
 p.innerHTML=n?`${falta(t)}<p class="tot"><span>Total</span><span>${$m(t)} MXN</span></p><a class="b-n" href="pagar.html">Ir a pagar</a><a class="sub-l cen" href="carrito.html">Ver carrito</a><small>Este producto no es un medicamento.</small>`:'';document.dispatchEvent(new Event('carrito'))}
function pon(k,s,c=1){k=LX.d[k]||k;const x=LX.c[k];if(!x?.st)return;s=s||x.s[0]||'';const l=car.find(l=>l.k===k&&l.s===s);l?l.c=Math.min(20,l.c+c):car.push({k,s,c:Math.min(20,c)});return x}
function mete(k,s){if(!k)return;const x=pon(k,s||(k==='xmora'?'Mora Azul':''));if(!x)return;guarda();abrir($('#carrito'));di(x.n+' en tu carrito')}
const cambia=(i,d)=>{car[i].c+=d;if(car[i].c<1)car.splice(i,1);guarda()};
$('#car-b').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const[i,d]=b.dataset.c.split(',').map(Number);cambia(i,d);($(`[data-c="${i},${d}"]`)||$('[data-cerrar]',$('#carrito'))).focus()};
$$('[data-carrito]').forEach(b=>b.onclick=()=>abrir($('#carrito')));$$('[data-add]').forEach(b=>b.onclick=()=>mete(b.dataset.add));if($('#bc-add'))$('#bc-add').onclick=()=>mete('isox',$('[name=sabor]:checked').value);guarda();
// avisos y dudas: abren WhatsApp con el texto listo
const wa=t=>open(LX.wa+'?text='+encodeURIComponent(t),'_blank','noopener');let av='';document.addEventListener('click',e=>{const b=e.target.closest('[data-aviso]');if(!b)return;av=b.dataset.aviso;$('#av-p').textContent=av+'. Déjanos tu correo y te escribimos cuando regrese.';abrir($('#aviso'));$('#av-m').focus()});
$('#av-f').onsubmit=e=>{e.preventDefault();wa(`Hola, avísenme cuando vuelva ${av}. Mi correo es ${$('#av-m').value}`);cerrar()};$('#ft-f').onsubmit=e=>{e.preventDefault();wa($('#ft-q').value)};
window.LXU={$,$$,$m,di,riel,rieles,abre,abrir,cerrar,mete,pon,guarda,cambia,linea,falta,suma,wa,quieto,get car(){return car}};
})();
