(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

// logo and menu boxes: small once the first section has left the window, open again when it returns
const cab=$('main>header'),mide=()=>{const y=scrollY;raiz.classList.toggle('mini',cab?cab.getBoundingClientRect().bottom<=0:y>innerHeight);raiz.classList.toggle('fl',y>=91);raiz.classList.toggle('fm',y>=132)};
addEventListener('scroll',mide,{passive:true});addEventListener('resize',mide);mide();

// menu
const menu=$('#menu'),bm=$('.bm');
const pon=si=>{menu.classList.toggle('si',si);document.body.classList.toggle('fijo',si);bm.classList.toggle('abierto',si);bm.setAttribute('aria-expanded',si);$('span',bm).textContent=si?'Cerrar':'Menú';if(si)$('a',menu).focus({preventScroll:true})};
bm.addEventListener('click',()=>pon(!menu.classList.contains('si')));
$('.velo',menu).addEventListener('click',()=>pon(false));
menu.addEventListener('click',e=>{if(e.target.closest('a'))pon(false);else if(e.target.closest('button')){pon(false);document.body.classList.add('fijo')}});
addEventListener('keydown',e=>{if(!menu.classList.contains('si'))return;if(e.key==='Escape'){pon(false);bm.focus()}
if(e.key==='Tab'){const l=[bm,...$$('a,button',menu)],i=l.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();l[l.length-1].focus()}else if(!e.shiftKey&&(i===l.length-1||i<0)){e.preventDefault();l[0].focus()}}});

// dialogs
$$('[data-dialogo]').forEach(b=>b.addEventListener('click',()=>{const d=document.getElementById(b.dataset.dialogo);d.showModal();document.body.classList.add('fijo');d.dispatchEvent(new Event('abre'))}));
$$('dialog').forEach(d=>{d.addEventListener('close',()=>document.body.classList.remove('fijo'));d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-cierra]')||(e.target.closest('a')&&!e.target.closest('a').target))d.close()})});

// films: they run only on screen, phones get the small file, everything else the 2560 one, reduced motion keeps the still
const chico=matchMedia('(max-width:767px)').matches,cintas=$$('video[data-film]');
if(cintas.length&&!quieto){const ver=(v,si)=>{if(si&&!document.hidden){if(!v.src)v.src=v.dataset.film+(chico?'-sm':'-2560')+'.mp4';v.play().catch(()=>{})}else v.pause()};
const ojo=new IntersectionObserver(l=>l.forEach(e=>{e.target.dataset.ve=e.isIntersecting?1:'';ver(e.target,e.isIntersecting)}),{threshold:.05});cintas.forEach(v=>ojo.observe(v));
document.addEventListener('visibilitychange',()=>cintas.forEach(v=>ver(v,!!v.dataset.ve)))}

// tabs
$$('[role=tablist]').forEach(l=>{const b=$$('[role=tab]',l),el=i=>b.forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=k!==i});
b.forEach((x,i)=>{x.addEventListener('click',()=>el(i));x.addEventListener('keydown',e=>{const n={ArrowRight:(i+1)%b.length,ArrowLeft:(i-1+b.length)%b.length,Home:0,End:b.length-1}[e.key];if(n!==undefined){e.preventDefault();el(n);b[n].focus()}})})});

// carousels
$$('.ca').forEach(c=>{const p=$('.pista',c),[a,s]=$$('.fle button',c),est=()=>{p.classList.toggle('ase',p.scrollWidth>p.clientWidth+4);$('.fl2',c).hidden=p.scrollWidth<=p.clientWidth+4;a.setAttribute('aria-disabled',p.scrollLeft<4);s.setAttribute('aria-disabled',p.scrollLeft>p.scrollWidth-p.clientWidth-4)};
const paso=()=>p.firstElementChild.offsetWidth+16,fin=()=>p.scrollWidth-p.clientWidth,pon=r=>p.style.setProperty('--r',r+'px');let id=0,r=0;
// one card in .3s with the standard "ease" curve
const curva=x=>{let t=x;for(let i=0;i<6;i++){const u=1-t,f=3*u*u*t*.25+3*u*t*t*.25+t*t*t-x,g=3*u*u*.25+6*u*t*0+3*t*t*.75;t-=f/(g||1)}const u=1-t;return 3*u*u*t*.1+3*u*t*t+t*t*t};
const lleva=x=>{cancelAnimationFrame(id);x=Math.max(0,Math.min(fin(),x));const x0=p.scrollLeft,r0=r,t0=performance.now();if(quieto){p.scrollLeft=x;pon(r=0);return}p.classList.add('mov');const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/300)),e=k<1?curva(k):1;p.scrollLeft=x0+(x-x0)*e;pon(r=r0*(1-e));if(k<1)id=requestAnimationFrame(f);else p.classList.remove('mov')};id=requestAnimationFrame(f)};
const va=d=>lleva((Math.round(p.scrollLeft/paso())+d)*paso());
// the mouse can drag the row; touch keeps the native swipe
let d0=null;p.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||fin()<4)return;cancelAnimationFrame(id);d0={x:e.clientX,s:p.scrollLeft,t:performance.now(),m:0}});
addEventListener('pointermove',e=>{if(!d0)return;const d=e.clientX-d0.x;if(!d0.m&&Math.abs(d)<5)return;d0.m=d;p.classList.add('mov','va');const x=d0.s-d,l=fin();p.scrollLeft=x;pon(r=x<0?(-x)**.85:x>l?-((x-l)**.85):0)});
const suelta=()=>{if(!d0)return;const {m,s,t}=d0;d0=null;p.classList.remove('va');if(!m)return;const no=e=>{e.preventDefault();e.stopPropagation()};p.addEventListener('click',no,true);setTimeout(()=>p.removeEventListener('click',no,true),0);const n=Math.round(s/paso());lleva((Math.abs(m)>paso()/2?Math.round((s-m)/paso()):performance.now()-t<300?n-Math.sign(m):n)*paso())};
addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);p.addEventListener('dragstart',e=>e.preventDefault());
a.addEventListener('click',()=>va(-1));s.addEventListener('click',()=>va(1));p.addEventListener('scroll',est,{passive:true});addEventListener('resize',est);est()});

// the WhatsApp box leaves over the footer
new IntersectionObserver(l=>document.body.classList.toggle('pie-a-la-vista',l[0].isIntersecting)).observe($('.pie'));

// the WhatsApp box steps aside when it would cover something to read, press or watch
const wa=$('.wa'),tapa=$$('.hf p,.hl .lg,.dato b,.dato span,.obra1 .ab p,.prod p,.ln,.banda p,.otros a,.amb,.li h3,.li p,.pista h3,.pista p,.bt,.fle,.tl,.fic,.usp p,.usp h3,.pa p,.pa h3,.em,.do li,summary,details p,#cotiza,.pista a,.li li a,.lg,h1,h2,.h3,.galeria figcaption,figure+p,.tp .tx>p,.tabs+p,.esq,.texto');
const ran=document.createRange(),marco=e=>{if(!/^(H\d|P|DIV)$/.test(e.tagName)||e.matches('.esq,.texto,.fic'))return e.getBoundingClientRect();ran.selectNodeContents(e);return ran.getBoundingClientRect()};
let turno=false;const cubre=()=>{turno=false;const h=innerHeight,m=parseFloat(getComputedStyle(wa).bottom)||0,w=wa.offsetWidth,x0=wa.offsetLeft,y0=h-m-wa.offsetHeight,si=tapa.some(e=>{const r=marco(e);return r.width&&r.bottom>y0&&r.top<h-m&&r.right>x0&&r.left<x0+w});wa.classList.toggle('fuera',si)};
const pide=()=>{if(!turno){turno=true;requestAnimationFrame(cubre)}};addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);cubre();

// quote form: builds the WhatsApp message
const f=$('#cotiza');
if(f){const q=new URLSearchParams(location.search);const nec=q.get('necesito');if(nec)$$('[name=necesidad]',f).forEach(r=>{if(r.value===nec)r.checked=true});if(q.get('tema'))f.detalle.value=q.get('tema');
const caja=n=>$(`[data-c="${n}"]`,f);
const quita=n=>{const c=caja(n);c.classList.remove('mal');const e=$('.er',c);if(e)e.remove();$$('input,select',c).forEach(i=>{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')})};
const pone=(n,t)=>{const c=caja(n);quita(n);c.classList.add('mal');const p=document.createElement('p');p.className='er';p.id='er-'+n;p.textContent=t;c.append(p);$$('input,select',c).forEach(i=>{i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',p.id)})};
const mira=()=>{const r=[];if(!f.nombre.value.trim())r.push(['nombre','Escribe tu nombre.']);if(!f.pais.value)r.push(['pais','Elige el país de la obra.']);if(!f.necesidad.value)r.push(['necesidad','Elige qué necesitas.']);
const c=f.correo.value.trim(),w=f.whatsapp.value.replace(/\D/g,'');if(!c&&!f.whatsapp.value.trim())r.push(['correo','Déjanos un correo o un WhatsApp para responderte.']);if(c&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c))r.push(['correo','Revisa el correo. Ejemplo: nombre@empresa.com']);if(f.whatsapp.value.trim()&&w.length<8)r.push(['whatsapp','Escribe al menos 8 dígitos, con código de país si no estás en Costa Rica.']);return r};
let probado=false;const marca=()=>{['nombre','pais','necesidad','correo','whatsapp'].forEach(quita);const r=mira();r.forEach(x=>pone(...x));return r};
f.addEventListener('input',()=>probado&&marca());f.addEventListener('change',()=>probado&&marca());
f.addEventListener('submit',e=>{e.preventDefault();probado=true;const r=marca();$('#aviso').textContent=r.length?'Falta completar: '+r.map(x=>x[1]).join(' '):'';if(r.length){$('input,select',caja(r[0][0])).focus();return}
const L=[['Nombre','nombre'],['Empresa','empresa'],['Puesto','puesto'],['País','pais'],['Necesito','necesidad'],['Tipo de obra','obra'],['Etapa','etapa'],['Planos','planos'],['Cargas y movimientos','cargas'],['Detalle','detalle'],['Correo','correo'],['WhatsApp','whatsapp']];
const m='Hola, quiero cotizar para un proyecto.\n'+L.map(([t,n])=>[t,(f.elements[n].value||'').trim()]).filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n');
const u='https://wa.me/50687699191?text='+encodeURIComponent(m);try{sessionStorage.setItem('elastec-wa',u)}catch(_){}
window.open(u,'_blank','noopener');location.href='gracias.html'})}
const g=$('#otra-vez');if(g){try{const u=sessionStorage.getItem('elastec-wa');if(u&&u.startsWith('https://wa.me/50687699191'))g.href=u}catch(_){}}
})();
