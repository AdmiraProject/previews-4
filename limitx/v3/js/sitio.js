(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const L=window.LX,by=k=>L.find(p=>p.k===k),m=n=>'$'+n.toLocaleString('es-MX'),esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const X='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="1.6"/></svg>';
const foto=(p,w)=>p.e==='v'||!p.im?`<span class="sinf" aria-hidden="true">${esc(p.n.split(' ').slice(0,2).join(' '))}</span>`:`<img src="${p.im}" alt="" width="${w}" height="${w}">`;
const WA=t=>'https://wa.me/526631056798?text='+encodeURIComponent(t);

/* avisos */
{const c=$('.aviso'),li=$$('li',c);let i=0,t;const ve=d=>{li[i].classList.remove('va');li[i].classList.toggle('fue',d>0);i=(i+d+li.length)%li.length;const n=li[i];n.style.transition='none';n.classList.toggle('fue',d<0);n.offsetWidth;n.style.transition='';n.classList.remove('fue');n.classList.add('va')};
const corre=()=>{clearInterval(t);if(!quieto)t=setInterval(()=>ve(1),8300)};
$('.sig',c).onclick=()=>{ve(1);corre()};$('.ant',c).onclick=()=>{ve(-1);corre()};c.onmouseenter=()=>clearInterval(t);c.onmouseleave=corre;c.addEventListener('focusin',()=>clearInterval(t));corre()}

/* encabezado */
const enc=$('.enc');new IntersectionObserver(([e])=>enc.classList.toggle('baja',!e.isIntersecting)).observe($('.aviso'));
const cons=$$('.con');const cierraCon=x=>cons.forEach(c=>{if(c!==x){c.classList.remove('abre');$('.lk',c).setAttribute('aria-expanded','false')}});
const raton=matchMedia('(hover:hover)').matches;
cons.forEach(c=>{const b=$('.lk',c),pon=v=>{if(v)cierraCon(c);c.classList.toggle('abre',v);b.setAttribute('aria-expanded',v)};let t,porRaton=0;
b.onclick=()=>{if(Date.now()-porRaton<400)return;pon(!c.classList.contains('abre'))};
if(raton){c.onmouseenter=()=>{clearTimeout(t);if(!c.classList.contains('abre')){porRaton=Date.now();pon(true)}};c.onmouseleave=()=>{t=setTimeout(()=>pon(false),180)}}
c.addEventListener('focusout',e=>{if(e.relatedTarget&&!c.contains(e.relatedTarget))pon(false)});$('.panel',c).addEventListener('click',()=>pon(false))});
document.addEventListener('click',e=>{if(!e.target.closest('.con'))cierraCon();if(!e.target.closest('.busca'))$$('.res').forEach(r=>r.hidden=true)});

/* busqueda */
const plano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
$$('.busca').forEach(b=>{const q=$('input',b),r=$('.res',b);const ve=()=>{const s=plano(q.value.trim());if(!s){r.hidden=true;return}
const h=L.filter(p=>plano([p.n,p.li,...p.d,...p.t.map(x=>x[0]),...p.v.map(v=>v[0])].join(' ')).includes(s));
r.innerHTML=h.slice(0,7).map(p=>`<a href="${p.h||'mas-productos.html'}">${foto(p,44)}<span><b>${esc(p.n)}</b><small>${esc(p.d[0]||p.f)}</small></span></a>`).join('')||`<a href="tienda.html"><span><b>No encontramos eso</b><small>Ver toda la tienda</small></span></a>`;r.hidden=false};
q.oninput=ve;q.onfocus=ve;q.onkeydown=e=>{if(e.key==='Escape'){r.hidden=true;e.stopPropagation()}if(e.key==='Enter'){e.preventDefault();const f=$('button,a',r);if(f&&!r.hidden){f.click()}}if(e.key==='ArrowDown'){const f=$('button,a',r);if(f){e.preventDefault();f.focus()}}}});

/* listas que se deslizan */
$$('.pista').forEach(p=>{let x0,s0,mov=0,baja=false;
p.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;baja=true;x0=e.clientX;s0=p.scrollLeft;mov=0});
addEventListener('pointermove',e=>{if(!baja)return;mov=Math.abs(e.clientX-x0);if(mov>6){p.classList.add('arr');p.scrollLeft=s0-(e.clientX-x0)}});
addEventListener('pointerup',()=>{if(!baja)return;baja=false;setTimeout(()=>p.classList.remove('arr'))});
p.addEventListener('click',e=>{if(mov>6){e.preventDefault();e.stopPropagation();mov=0}},true);
p.addEventListener('focusin',e=>{const t=e.target.closest('li');if(t&&t.parentNode===p&&e.target.matches(':focus-visible')){const a=t.getBoundingClientRect();if(a.right>innerWidth||a.left<0)t.scrollIntoView({inline:'nearest',block:'nearest'})}})});
if($('[data-pista=emp]')){const p=$('[data-pista=emp]'),b=$('.barra i');const f=()=>{const v=p.clientWidth/p.scrollWidth;b.style.width=v*100+'%';b.style.transform=`translateX(${p.scrollLeft/(p.scrollWidth-p.clientWidth||1)*(1/v-1)*100}%)`};p.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
if($('[data-pista=neg]')){const p=$('[data-pista=neg]'),g=$('.pag'),ln=$('.ln i',g);let n=0;const paso=()=>p.children[1].offsetLeft-p.children[0].offsetLeft,max=()=>p.scrollWidth-p.clientWidth;
const marca=()=>{const i=max()-p.scrollLeft<4?n-1:Math.min(n-1,Math.round(p.scrollLeft/paso()));$$('button',g).forEach((b,k)=>b.setAttribute('aria-current',k===i));ln.style.transform=`scaleX(${n<2?1:Math.max(.2,(i+1)/n)})`};
const arma=()=>{const k=max()<8?1:Math.min(p.children.length,Math.ceil((max()-8)/paso())+1);if(k!==n){n=k;$$('button',g).forEach(b=>b.remove());for(let i=0;i<n;i++){const b=document.createElement('button');b.type='button';b.textContent='0'+(i+1);b.setAttribute('aria-label',`Ir al grupo ${i+1} de ${n}`);b.onclick=()=>p.scrollTo({left:i*paso(),behavior:quieto?'auto':'smooth'});g.append(b)}g.style.visibility=n<2?'hidden':''}marca()};
p.addEventListener('scroll',marca,{passive:true});addEventListener('resize',arma);arma()}

/* acordeones: uno abierto por grupo */
$$('[data-acor]').forEach(g=>{const bs=$$('button[aria-controls]',g);bs.forEach(b=>b.addEventListener('click',()=>{const v=b.getAttribute('aria-expanded')!=='true';bs.forEach(o=>{const s=o===b&&v;o.setAttribute('aria-expanded',s);document.getElementById(o.getAttribute('aria-controls')).classList.toggle('ab',s)})}))});

/* cajones */
const velo=$('.velog');let abierto,regresa;
const trampa=(e,c)=>{const f=$$('a[href],button:not([disabled]),input',c).filter(x=>x.offsetParent&&x.tabIndex>=0);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===c)){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}};
const abre=(c,de)=>{if(dlg.open)dlg.close();cierra(false);regresa=de||document.activeElement;abierto=c;c.classList.add('ab');velo.classList.add('ab');document.body.classList.add('fijo');c.focus({preventScroll:true})};
const cierra=(foco=true)=>{if(!abierto)return;abierto.classList.remove('ab');velo.classList.remove('ab');document.body.classList.remove('fijo');abierto=null;if(foco&&regresa&&regresa.isConnected)regresa.focus({preventScroll:true})};
velo.onclick=()=>cierra();$$('[data-cierra]').forEach(b=>b.onclick=()=>cierra());
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&abierto)trampa(e,abierto);if(e.key==='Escape'){if(abierto)cierra();else{cierraCon();const t=$('.tar.ab');if(t){cierraT(t);$('.ag',t).focus()}}}});
$$('#menu a[href^="#"]').forEach(a=>a.addEventListener('click',()=>cierra(false)));
$$('[data-menu]').forEach(b=>b.onclick=()=>{abre($('#menu'),b);if(b.dataset.menu==='busca')setTimeout(()=>$('#q2').focus(),60)});

/* carrito local */
let K=[];try{K=JSON.parse(localStorage.getItem('lx3')||'[]').filter(i=>by(i.k)&&i.c>0)}catch(_){}
const guarda=()=>{try{localStorage.setItem('lx3',JSON.stringify(K))}catch(_){}pinta()};
const mete=(k,s)=>{const i=K.find(x=>x.k===k&&x.s===s);i?i.c++:K.push({k,s,c:1});guarda()};
const pinta=()=>{const n=K.reduce((a,i)=>a+i.c,0),t=K.reduce((a,i)=>a+i.c*by(i.k).p,0),c=$('#carrito');
$$('[data-n]').forEach(e=>{e.textContent=n;if(e.tagName==='EM')e.hidden=!n});$('[data-cuenta]').textContent=`(${n} ${n===1?'producto':'productos'})`;
$('.falta span').innerHTML=t>=2000?'Tu envío va gratis.':`Te faltan ${m(2000-t)} para el envío gratis.`;let b=$('.falta div');if(!b){b=document.createElement('div');b.innerHTML='<i></i>';$('.falta').append(b)}b.firstChild.style.transform=`scaleX(${Math.min(1,t/2000)})`;
$('.lineas').innerHTML=K.length?K.map((i,x)=>{const p=by(i.k);return `<div class="lin">${foto(p,84)}<div><b>${esc(p.n)}</b><small>${esc(i.s)}</small>${p.a.startsWith('Contiene caf')?'<small>Contiene cafeína</small>':''}<span class="can"><button type="button" data-q="${x},-1" aria-label="Quitar uno de ${esc(p.n)}">−</button><span>${i.c}</span><button type="button" data-q="${x},1" aria-label="Agregar uno de ${esc(p.n)}">+</button></span><button class="q" type="button" data-q="${x},0">Quitar</button></div><strong>${m(p.p*i.c)}</strong></div>`}).join(''):`<div class="vac"><p>Todavía no hay nada aquí.<br>Agrega algo y lo verás en esta lista.</p><a class="btn" href="tienda.html">Ver la tienda</a></div>`;
const s=L.filter(p=>p.e==='n'&&p.v.some(v=>v[1])&&!K.some(i=>i.k===p.k)).slice(0,3);$('.sug').hidden=!s.length;$('.sug ul').innerHTML=s.map(p=>`<li><img src="${p.im}" alt="" width="72" height="72"><span><b>${esc(p.n)}</b><small>${m(p.p)}</small></span><button type="button" data-ver="${p.k}">${p.v.length>1?'Elegir sabor':'Agregar'}</button></li>`).join('');
$('.paga').hidden=!K.length;$('[data-sub]').textContent=m(t);document.dispatchEvent(new CustomEvent('carrito'))};
$('#carrito').addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(q){const[x,d]=q.dataset.q.split(',').map(Number);if(d)K[x].c+=d;if(!d||K[x].c<1)K.splice(x,1);guarda();$('#carrito').focus({preventScroll:true})}
if(e.target.closest('[data-irse]'))cierra(false)});

/* selectores de la ficha y la ventana: color + talla, o solo sabor. Lo que hay va primero; lo agotado queda en gris y se puede pedir aviso */
const parte=(p,s)=>p.g.length>1?s.split(', '):[s];
const TODO={'Color,Talla':'todos los colores y tallas','Color,Diseño':'todos los colores y diseños',Talla:'todas las tallas',Sabor:'todos los sabores',Color:'todos los colores'};
const opc=p=>{const hay=p.p&&p.v.some(v=>v[1]);return '<div class="ops">'+p.g.map((t,i)=>`<p class="el">${t}: <b data-el="${i}"></b></p><div class="sab gr" role="group" aria-label="Elige ${t.toLowerCase()}" data-g="${i}">${[...new Set(p.v.map(v=>parte(p,v[0])[i]))].map(x=>`<button type="button" data-o="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>`).join('')+(!hay&&p.p?`<p class="agt"><b>Agotado por ahora en ${TODO[p.g.join()]}.</b> Elige el tuyo y te avisamos cuando vuelva.</p>`:p.v.some(v=>!v[1])?'<p class="agt q">En gris, lo agotado. Tócalo y te avisamos cuando vuelva.</p>':'')+'</div>'};
const elige=(caja,p,cambia)=>{const hay=p.p&&p.v.some(v=>v[1]);let s=parte(p,(p.v.find(v=>v[1])||p.v[0])[0]);
const da=x=>p.v.find(v=>v[0]===x.join(', ')),pon=()=>{const v=da(s)||p.v[0];$$('[data-g]',caja).forEach((g,i)=>{$$('button',g).forEach(b=>{const x=b.dataset.o,y=s.slice();y[i]=x;const ok=!!(da(y)||[])[1];b.setAttribute('aria-pressed',s[i]===x);b.classList.toggle('no',!!hay&&!ok);let r=$('.sr',b);if(ok){if(r)r.remove()}else if(!r)b.insertAdjacentHTML('beforeend','<span class="sr"> (agotado)</span>')});$(`[data-el="${i}"]`,caja).textContent=s[i]});cambia(v[0],!!(v[1]&&p.p),s)};
$$('[data-g] button',caja).forEach(b=>b.onclick=()=>{s[+b.closest('[data-g]').dataset.g]=b.dataset.o;pon()});pon()};
const rotulo=ok=>ok?'Agregar al carrito':'Avísame cuando vuelva';

/* sabores en la tarjeta */
const cierraT=t=>t.classList.remove('ab');
const eligeSabor=(caja,p,accion)=>{const pon=b=>{$$('button',caja).forEach(o=>o.setAttribute('aria-pressed',o===b));const ok=b.dataset.ok==='1';accion.dataset.sabor=b.dataset.sabor;accion.textContent=ok?'Agregar al carrito':'Avísame cuando vuelva';accion.dataset.ok=ok?1:0};$$('button',caja).forEach(b=>b.onclick=()=>pon(b));pon($('[data-ok="1"]',caja)||$('button',caja))};
const accion=(k,b)=>{if(b.dataset.ok==='1'){mete(k,b.dataset.sabor);return true}window.open(WA(`Hola, avísenme cuando vuelva ${by(k).n}, ${b.dataset.sabor==='Presentación única'?'gracias':(by(k).e==='r'?'':'sabor ')+b.dataset.sabor}.`),'_blank','noopener');return false};
$$('.tar').forEach(t=>{const k=t.dataset.k,p=by(k),a=$('.ag',t),r=$('.rap',t);
if(!r){a.onclick=()=>{if(!p.v[0][1]){window.open(WA(`Hola, avísenme cuando vuelva ${p.n}.`),'_blank','noopener');return}mete(k,p.v[0][0]);abre($('#carrito'),a)};return}
const go=$('[data-mete]',r);eligeSabor($('.sab',r),p,go);
a.onclick=()=>{$$('.tar.ab').forEach(cierraT);t.classList.add('ab');setTimeout(()=>$('[aria-pressed=true]',r).focus({preventScroll:true}),30)};
const x=()=>{cierraT(t);a.focus({preventScroll:true})};$('.x',r).onclick=x;$('.velo',t).onclick=x;go.onclick=()=>{if(accion(k,go)){cierraT(t);abre($('#carrito'),a)}}});

/* ventana de producto y de grupos */
const dlg=$('#dlg');let dlgDe;const muestra=(h,de)=>{const vuelve=de||document.activeElement;cierra(false);dlgDe=vuelve;dlg.innerHTML=`<button class="cierra" type="button" aria-label="Cerrar">${X}</button>`+h;$('.cierra',dlg).onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.classList.add('fijo')};
dlg.addEventListener('close',()=>{if(!abierto)document.body.classList.remove('fijo');if(!abierto&&dlgDe&&dlgDe.isConnected)dlgDe.focus({preventScroll:true})});dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const ver=(k,de)=>{const p=by(k);muestra(`<div class="dg"><div class="foto">${(p.im?`<img src="${p.fx[parte(p,(p.v[0]||[''])[0])[0]]||p.im}" alt="${esc(p.n)}" width="560" height="560"${p.li==='Ropa'?' class="cubre"':''}>`:foto(p,560))}<small data-ref>${esc(p.r)}</small></div><div class="tx"><h2 id="dlg-t">${esc(p.n)}</h2><p>${esc(p.m||p.f)}</p>${p.t.length?`<dl>${p.t.slice(0,9).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`:`<p class="nota">${esc(p.des)}</p>`}<p class="nota">${p.t.length?'Cantidades por porción. ':''}${p.e==='r'?'':'Este producto no es un medicamento. '}${p.h?`<a class="sub" href="${p.h}">Ver la ficha completa</a>`:''}</p>${p.v.length>1?`${opc(p)}`:''}${p.a?`<p class="nota av">${p.a}</p>`:''}<div class="cmp"><strong>${p.p?m(p.p):'Precio por confirmar'}</strong><button class="btn" type="button" data-comprar data-ok="${+(p.v[0]?.[1]&&!!p.p)}" data-sabor="${esc(p.v[0]?.[0]||'Presentación única')}">${p.v[0]?.[1]&&p.p?'Agregar al carrito':'Avísame cuando vuelva'}</button></div></div></div>`,de);
const b=$('[data-comprar]',dlg),s=$('.ops',dlg);if(s)elige(s,p,(v,ok,x)=>{b.dataset.sabor=v;b.dataset.ok=+ok;b.textContent=rotulo(ok);const f=p.fx[x[0]],i=$('.foto img',dlg);if(f&&i&&i.getAttribute('src')!==f)i.src=f;$('[data-ref]',dlg).hidden=!p.r||!!f});b.onclick=()=>{if(accion(k,b)){const d=dlgDe;dlg.close();abre($('#carrito'),d)}}};
document.addEventListener('click',e=>{const v=e.target.closest('[data-ver]');if(v){const f=v.closest('.res')?v.closest('.busca').querySelector('input'):v;$$('.res').forEach(r=>r.hidden=true);ver(v.dataset.ver,dlg.contains(v)?dlgDe:f);return}
const c=e.target.closest('[data-carrito]');if(c)abre($('#carrito'),c)});
window.LXT={$,$$,L,by,m,esc,foto,WA,mete,elige,rotulo,accion,quieto,X,abreCarrito:de=>abre($('#carrito'),de),abre,cierra,K:()=>K,cambia:(x,d)=>{if(d)K[x].c+=d;if(!d||K[x].c<1)K.splice(x,1);guarda()}};
pinta();
})();
