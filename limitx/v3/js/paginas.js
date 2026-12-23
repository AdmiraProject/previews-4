(()=>{'use strict';
const {$,$$,L,by,m,esc,foto,WA,mete,elige,rotulo,accion,quieto,abreCarrito,abre,cierra,K,cambia}=window.LXT;
const suave=quieto?'auto':'smooth';

/* pedir desde una tarjeta: con sabores abre la ventana; sin sabores agrega o avisa */
document.addEventListener('click',e=>{const b=e.target.closest('[data-pide]');if(!b)return;const p=by(b.dataset.pide),hay=p.v.some(v=>v[1])&&p.p;
if(!p.p){window.open(WA(`Hola, quiero saber el precio de ${p.n}.`),'_blank','noopener');return}
if(p.v.length>1||p.a){const o=document.createElement('button');o.dataset.ver=p.k;o.hidden=true;b.after(o);o.click();o.remove();return}
if(hay){mete(p.k,p.v[0][0]);abreCarrito(b)}else window.open(WA(`Hola, avísenme cuando vuelva ${p.n}.`),'_blank','noopener')});

/* filtros */
const f=$('#filtros');if(f){const li=$$('.rej .mini'),cu=$('[data-cuantos]'),nada=$('.nada'),lim=$('[data-limpia]');
$$('.fg legend button',f).forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',v);b.closest('.fg').classList.toggle('ab',v)});
const filtra=()=>{const g={};$$('input:checked',f).forEach(i=>(g[i.name]=g[i.name]||[]).push(i.value));let n=0;
li.forEach(l=>{const d=l.dataset,ok=Object.entries(g).every(([k,vs])=>k==='mo'?vs.some(v=>d.mo.split(' ').includes(v)):k==='sa'?vs.some(v=>d.sa.split('|').includes(v)):vs.includes(d[k]));l.hidden=!ok;n+=ok});
cu.textContent=n;nada.hidden=!!n;lim.hidden=!Object.keys(g).length};
f.addEventListener('change',filtra);f.addEventListener('submit',e=>e.preventDefault());lim.onclick=()=>{$$('input:checked',f).forEach(i=>i.checked=false);filtra();$('h1').focus()};
const de=()=>{const h=location.hash.match(/momento=(\w+)/);if(h){$$('input[name=mo]',f).forEach(i=>i.checked=i.value===h[1]);filtra()}};addEventListener('hashchange',de);de();
const ab=$('[data-abref]'),velo=$('.velog');ab.onclick=()=>{f.tabIndex=-1;f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');abre(f,ab)};
$$('[data-cierraf]',f).forEach(b=>b.onclick=()=>{cierra();f.removeAttribute('role');f.removeAttribute('aria-modal')})}

/* producto */
const pr=$('[data-prod]');if(pr){const p=by(pr.dataset.prod),bs=$$('[data-compra]'),s=$('.ops',pr),bar=$('.fija'),f1=$('[data-foto]',pr);let irA;
if(s){let lista=0;elige(s,p,(v,ok,x)=>{bs.forEach(b=>{b.dataset.ok=+ok;b.dataset.sabor=v;b.textContent=rotulo(ok)});$('[data-el2]').textContent=v;
const f=p.fx[x[0]];if(f1&&p.e!=='r'&&Object.keys(p.fx).length){const src=f||p.z||p.im,mi=$('.min img',pr);[f1,mi].forEach(i=>{if(i&&i.getAttribute('src')!==src)i.src=src});const r=f1.parentNode.querySelector('.refi');if(r)r.hidden=!!f;if(lista&&irA)irA(0)}
if(p.e==='r'&&lista&&irA){const i=$$('.lam li',pr).findIndex(l=>l.dataset.c===x[0]);if(i>=0)irA(i)}lista=1})}
bs.forEach(b=>b.onclick=()=>{if(!p.p){window.open(WA(`Hola, quiero saber el precio de ${p.n}.`),'_blank','noopener');return}if(accion(p.k,b))abreCarrito(b)});
new IntersectionObserver(([e])=>{const v=!e.isIntersecting&&e.boundingClientRect.top<0;bar.classList.toggle('ab',v);bar.setAttribute('aria-hidden',!v);bs[1].tabIndex=v?0:-1}).observe(bs[0]);
const lam=$('.lam'),mi=$$('.min button');if(mi.length){const n=lam.children.length,x=i=>lam.children[i].offsetLeft-lam.children[0].offsetLeft,ya=()=>{const fin=lam.scrollWidth-lam.clientWidth-lam.scrollLeft<3;if(fin)return n-1;let b=0;for(let i=0;i<n;i++)if(Math.abs(x(i)-lam.scrollLeft)<Math.abs(x(b)-lam.scrollLeft))b=i;return b};
const ir=i=>lam.scrollTo({left:x((i+n)%n),behavior:suave});irA=ir;mi.forEach((b,i)=>b.onclick=()=>ir(i));$('.fle.a').onclick=()=>ir(ya()-1);$('.fle.s').onclick=()=>ir(ya()+1);
lam.addEventListener('scroll',()=>{const i=ya();mi.forEach((b,k)=>b.setAttribute('aria-current',k===i))},{passive:true});lam.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(ya()+(e.key==='ArrowRight'?1:-1))}})}}

/* arma el tuyo */
const pa=$('.pasos');if(pa){const n=$('[data-set-n]'),t=$('[data-set-t]'),a=$('[data-set-a]'),ss=$('.set-s'),ok=$('[data-set-ok]');
const pon=()=>{const ks=$$('input:checked',pa).map(i=>i.value).filter(Boolean),ps=ks.map(by);n.textContent=ps.length?ps.map(p=>p.n).join(' + '):'Todavía no eliges nada';t.textContent=ps.length?`Suma ${m(ps.reduce((s,p)=>s+p.p,0))} a precio de lista`:'';a.hidden=!ps.some(p=>p.a.startsWith('Contiene caf'));ok.disabled=!ps.length;
const antes={};$$('select',ss).forEach(s=>antes[s.dataset.k]=s.value);ss.innerHTML=ps.filter(p=>p.v.length>1).map(p=>`<label>Sabor de ${esc(p.n)}<select data-k="${p.k}">${p.v.filter(v=>v[1]).map(v=>`<option${antes[p.k]===v[0]?' selected':''}>${esc(v[0])}</option>`).join('')}</select></label>`).join('')};
pa.addEventListener('change',pon);pa.addEventListener('submit',e=>e.preventDefault());
ok.onclick=()=>{$$('input:checked',pa).map(i=>i.value).filter(Boolean).forEach(k=>{const s=$(`select[data-k="${k}"]`,ss),p=by(k);mete(k,s?s.value:(p.v.find(v=>v[1])||p.v[0])[0])});abreCarrito(ok)};pon()}

/* encuentra lo tuyo */
const qz=$('.quiz');if(qz){const r={},pasos=$$('.pq',qz),en=$('[data-en]'),at=$('[data-atras]'),ta=$('.tabs'),gr=$('.grans'),lea=$('[data-lea]');let i=0;
const va=(n,foco)=>{i=n;pasos.forEach((p,k)=>p.hidden=k!==n);en.textContent=n+1;at.hidden=!n;if(foco)$('input',pasos[n]).focus({preventScroll:true})};
const NOM={gim:'gimnasio',cor:'correr',yog:'yoga',hyr:'Hyrox',emp:'empezar'};
const plan=()=>{if(r.fo==='capsulas')return['omega','hmb','joint'].filter(k=>$(`[data-g="${k}"]`));const base={gim:['whey','creatina','isox'],cor:['amino','isox','creatina'],yog:['colageno','isox','creatina'],hyr:['creatina','amino','isox'],emp:['creatina','colageno','isox']}[r.ac];if(r.ex==='si'&&(r.ac==='gim'||r.ac==='hyr'))return[base[0],base[1],'xtreme'];return base};
const fin=()=>{const ks=plan();qz.hidden=true;ta.hidden=false;lea.textContent=ks.length>1?`Para ${NOM[r.ac]}, ${r.ex==='no'?'empieza por uno de estos':'mira estos'}.`:`Para ${NOM[r.ac]} en cápsulas, mira este.`;
$$('.gran',gr).forEach(g=>{const x=ks.indexOf(g.dataset.g);g.hidden=x<0;g.style.order=x});lea.focus({preventScroll:true});ta.scrollIntoView({block:'start',behavior:suave})};
qz.addEventListener('submit',e=>e.preventDefault());
const sigue=n=>{r[n.name]=n.value;i<2?va(i+1,true):fin()};let tecla=0;qz.addEventListener('keydown',e=>{tecla=/^Arrow/.test(e.key)?1:0;if(e.key==='Enter'){const c=$('input:checked',pasos[i]);if(c){e.preventDefault();sigue(c)}}if(e.key===' '&&e.target.checked){e.preventDefault();sigue(e.target)}});
qz.addEventListener('pointerdown',()=>tecla=0);qz.addEventListener('change',e=>{if(!tecla)sigue(e.target)});
at.onclick=()=>va(i-1,true);$('[data-otra]').onclick=()=>{$$('input',qz).forEach(x=>x.checked=false);qz.hidden=false;ta.hidden=true;$$('.gran',gr).forEach(g=>{g.hidden=false;g.style.order=''});va(0,true)}}

/* formularios: abren WhatsApp, no guardan nada */
$$('[data-wa]').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();let mal;$$('.cam',f).forEach(c=>{const i=$('input,select,textarea',c),em=$('em',c),v=i.required&&!i.value.trim();i.setAttribute('aria-invalid',v);em.textContent=v?'Falta este dato.':'';if(v&&!mal)mal=i});if(mal){mal.focus();return}
window.open(WA([f.dataset.wa,...$$('input,select,textarea',f).filter(i=>i.value.trim()).map(i=>`${i.name}: ${i.value.trim()}`)].join('\n')),'_blank','noopener')});f.addEventListener('input',e=>{const c=e.target.closest('.cam');if(c&&e.target.value.trim()){e.target.setAttribute('aria-invalid','false');$('em',c).textContent=''}})});

/* aprende */
const fi=$('.fil');if(fi){const li=$$('.apr li'),bu=$('[data-bus]'),pl=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let te='';
const ve=()=>{let n=0;const s=pl(bu.value.trim());li.forEach(l=>{const o=(!te||l.dataset.t===te)&&pl(l.textContent).includes(s);l.hidden=!o;n+=o});$('.apr .nada').hidden=!!n};
$$('button',fi).forEach(b=>b.onclick=()=>{te=b.dataset.tema;$$('button',fi).forEach(o=>o.setAttribute('aria-pressed',o===b));ve()});bu.oninput=ve}

/* ayuda: abrir la pregunta del enlace */
const abreAncla=()=>{const h=location.hash.slice(1),d=h&&document.getElementById(h);if(d){const b=$('button[aria-expanded=false]',d);if(b&&d.closest('[data-acor]'))b.click()}};addEventListener('hashchange',abreAncla);if($('.ahero'))abreAncla();

/* carrito completo */
const c2=$('.lineas2');if(c2){const pinta=()=>{const k=K(),t=k.reduce((a,i)=>a+i.c*by(i.k).p,0);$('.paso2').hidden=$('.tot').hidden=!k.length;
c2.innerHTML=k.length?k.map((i,x)=>{const p=by(i.k);return`<div class="lin">${foto(p,112)}<div><b>${p.h?`<a href="${p.h}">${esc(p.n)}</a>`:esc(p.n)}</b><small>${esc(i.s)}</small>${p.a?`<small>${esc(p.a.split('.')[0])}</small>`:''}<span class="can"><button type="button" data-c="${x},-1" aria-label="Quitar uno de ${esc(p.n)}">−</button><span>${i.c}</span><button type="button" data-c="${x},1" aria-label="Agregar uno de ${esc(p.n)}">+</button></span><button class="q" type="button" data-c="${x},0">Quitar</button></div><strong>${m(p.p*i.c)}</strong></div>`}).join(''):'<div class="vac"><p>Todavía no hay nada aquí.<br>Agrega algo y lo verás en esta lista.</p><a class="btn" href="tienda.html">Ver la tienda</a></div>';
$('[data-t-sub]').textContent=m(t);const e=t>=2000?0:150;$('[data-t-env]').textContent=e?m(e):'Gratis';$('[data-t-tot]').textContent=m(t+e);$('[data-t-falta]').textContent=e?`Te faltan ${m(2000-t)} para el envío gratis.`:'Tu envío va gratis.';
$('.enl').innerHTML=k.map(i=>{const p=by(i.k);return`<li>${foto(p,56)}<span><b>${esc(p.n)}</b><small>${i.s==='Presentación única'?'':esc(i.s)+' · '}Cantidad: ${i.c}</small></span><a class="btn" href="${p.u}" target="_blank" rel="noopener" aria-label="Abrir ${esc(p.n)} en www.limit-x.com">Abrir en la tienda</a></li>`}).join('')};
c2.addEventListener('click',e=>{const q=e.target.closest('[data-c]');if(q){const[x,d]=q.dataset.c.split(',').map(Number);cambia(x,d);(c2.querySelector(`[data-c="${x},${d||1}"]`)||$('h1')).focus?.({preventScroll:true})}});
document.addEventListener('carrito',pinta);pinta()}
})();
