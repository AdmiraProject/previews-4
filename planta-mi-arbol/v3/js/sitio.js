(()=>{
const PLATFORM_URL='https://www.plantamiarbol.net/choose-country-person/';
const PRECIO=7,IVA=.13,MIN=5,MAX=9999;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* lo que escribe la persona vive solo en esta pestaña */
let S={nombre:'',palabras:'',pais:'',arboles:5,frec:'una',motivo:document.body.dataset.motivo||'regalo'};
try{S={...S,...JSON.parse(sessionStorage.getItem('pma')||'{}')}}catch(e){}
if(document.body.dataset.motivo)S.motivo=document.body.dataset.motivo;
const guarda=()=>{try{sessionStorage.setItem('pma',JSON.stringify(S))}catch(e){}};
const din=n=>'$'+(Number.isInteger(Math.round(n*100)/100)?n.toLocaleString('en-US'):n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}));
const cabe=(el)=>{const t=el.firstElementChild;if(!t)return;t.style.fontSize='';const m=el.clientWidth;const w=t.scrollWidth;if(w>m&&m)t.style.fontSize=Math.max(.3,m/w*.985)+'em'};
const escribe=(el,v)=>{const t=el.firstElementChild,ant=t.dataset.v||'';if(v===ant&&t.dataset.ya)return;t.dataset.ya=1;t.dataset.v=v;t.textContent='';
 if(!quieto&&v.length>ant.length&&v.startsWith(ant)&&el.dataset.vivo){t.append(ant);for(const c of v.slice(ant.length)){const s=document.createElement('span');s.className='tinta';s.textContent=c;t.append(s)}}else t.textContent=v;el.dataset.vivo=1;cabe(el)};
function pinta(o){
 const n=S.nombre.trim(),p=S.palabras.trim(),suyo=n||p;
 /* el ejemplo cambia de tono según el motivo */
 if($('[data-in=motivo]')){const me=S.motivo=='memoria';$$('[data-nombre]').forEach(e=>e.dataset.nombre=me?'Tomás':'Lucía');$$('[data-palabras]').forEach(e=>e.dataset.palabras=me?'Gracias por enseñarnos a mirar los árboles.':'En tus 30. Que crezca contigo.');$$('textarea[data-in=palabras]').forEach(e=>e.placeholder=me?'Unas palabras, si quieres':'Que crezca contigo')}
 $$('[data-nombre]').forEach(e=>{const m=e.dataset.nombre;escribe(e,n?S.nombre.trimStart():(suyo&&!e.dataset.fijo?'':m));e.parentElement.classList.toggle('con',!!n)});
 $$('[data-palabras]').forEach(e=>{e.textContent=suyo?S.palabras:e.dataset.palabras});
 $$('[data-ej]').forEach(e=>e.textContent=suyo?'Así se verá, más o menos. Diseño de ejemplo.':'Dedicatoria de ejemplo');
 $$('[data-pais]').forEach(e=>e.textContent=S.pais||e.dataset.pais);
 $$('[data-arboles]').forEach(e=>e.textContent=S.arboles);
 const sub=S.arboles*PRECIO,iva=sub*IVA,mes=S.frec=='mes'?' al mes':'';
 $$('[data-sub]').forEach(e=>e.textContent=din(sub));$$('[data-iva]').forEach(e=>e.textContent=din(iva));$$('[data-total]').forEach(e=>e.textContent=din(sub+iva)+mes);
 $$('[data-por]').forEach(e=>e.textContent=n||'Alguien que quieres');
 $$('[data-in]').forEach(e=>{if(e===o)return;const v=S[e.dataset.in];if(e.type=='radio')e.checked=e.value==v;else if(e.value!=v)e.value=v});
 $$('[data-cuenta]').forEach(e=>e.textContent=S.palabras.length+' de 120');
 guarda()}
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(!k)return;let v=e.target.value;if(k=='arboles'){v=parseInt(v,10);if(!(v>=1))v=MIN;v=Math.min(MAX,v)}S[k]=v;pinta(e.target)});
document.addEventListener('change',e=>{if(e.target.dataset.in=='arboles'&&e.target.type=='number'){S.arboles=Math.max(MIN,Math.min(MAX,parseInt(e.target.value,10)||MIN));pinta();e.target.value=S.arboles}});
$$('[data-suma]').forEach(b=>b.onclick=()=>{S.arboles=Math.max(MIN,Math.min(MAX,S.arboles+ +b.dataset.suma));pinta()});
$$('[data-pon]').forEach(b=>b.onclick=()=>{S.arboles=+b.dataset.pon;pinta()});
$$('a[data-elige]').forEach(a=>a.addEventListener('click',()=>{S.pais=a.dataset.elige;guarda()}));
$$('a[data-motivo]').forEach(a=>a.addEventListener('click',()=>{S.motivo=a.dataset.motivo;guarda()}));
$$('a[data-mes]').forEach(a=>a.addEventListener('click',()=>{S.frec='mes';guarda()}));
pinta();document.fonts&&document.fonts.ready.then(()=>$$('[data-nombre]').forEach(cabe));addEventListener('resize',()=>$$('[data-nombre]').forEach(cabe));
/* portada: empezar lleva a la dedicatoria */
$$('form[data-empezar]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=$('#dedicatoria');d.scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'});setTimeout(()=>$(S.nombre.trim()?'[data-in=palabras]':'[data-in=nombre]',d).focus({preventScroll:true}),quieto?0:700)}));
/* cabecera y menú */
const cab=$('.cab'),port=$('.ini,.por'),menu=$('.menu'),mn=$('.mn');
const luz=()=>{const e=port&&port.matches('.ini')&&innerWidth<=860?port.firstElementChild:port;cab.classList.toggle('lisa',!e||e.getBoundingClientRect().bottom<84)};
const abre=v=>{menu.classList.toggle('on',v);cab.classList.toggle('abierta',v);mn.setAttribute('aria-expanded',v);$('.tm',mn).textContent=v?'Cerrar':'Menú';document.body.style.overflow=v?'hidden':'';$('main').inert=v;$('.fin').inert=v;if(v)$('a',menu).focus({preventScroll:true})};
mn.onclick=()=>abre(!menu.classList.contains('on'));addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('on')){abre(false);mn.focus()}});
/* entradas */
const ojo=(r,m)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=r||e.intersectionRect.height>innerHeight*.35||e.boundingClientRect.bottom<0){e.target.classList.add('ve');io.unobserve(e.target)}}),{rootMargin:`0px 0px -${m}px 0px`,threshold:[0,.05,.1,.15,.2,.3,.4,.6]});return io},io=ojo(.2,0),ioP=ojo(.15,innerWidth<600?130:100);$$('.rv').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.7)e.classList.add('ve');else(e.matches('.pt')?ioP:io).observe(e)});
addEventListener('beforeprint',()=>$$('.rv').forEach(e=>e.classList.add('ve')));
/* fotos que se mueven despacio y barra inferior */
const plx=$$('.plx'),bar=$('.bar'),desde=$('[data-bar-desde]'),vistos=new Set;
if(bar){const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vistos.add(e.target):vistos.delete(e.target));barra()});$$('main .b-r,.fin').forEach(e=>o.observe(e))}
function barra(){if(!bar)return;const v=desde&&desde.getBoundingClientRect().bottom<innerHeight*.35&&!vistos.size;bar.classList.toggle('on',v)}
let tic=0;const mueve=()=>{tic=0;luz();barra();if(quieto)return;const vh=innerHeight;plx.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;const k=.3*r.height/(vh+r.height);e.style.transform=`translate3d(0,${((vh-r.height)/2-r.top)*k}px,0) scale(1.35)`})};
addEventListener('scroll',()=>{tic||(tic=requestAnimationFrame(mueve))},{passive:true});addEventListener('resize',mueve);mueve();
/* carrusel con inercia */
$$('.ca').forEach(c=>{const tr=$('.tr',c),sl=$$('.sl',c),an=$('.an',c),sg=$('.sg',c);let i=0,x=0,v=0,obj=0,run=0,t0=0;
 const paso=()=>sl[1].offsetLeft-sl[0].offsetLeft;
 const pon=n=>{i=Math.max(0,Math.min(sl.length-1,n));sl.forEach((s,k)=>{s.classList.toggle('on',k==i);$('a',s).tabIndex=k==i?0:-1});an.setAttribute('aria-disabled',i==0);sg.setAttribute('aria-disabled',i==sl.length-1);obj=-i*paso();if(quieto){x=obj;tr.style.transform=`translateX(${x}px)`}else if(!run){run=1;t0=performance.now();requestAnimationFrame(f)}};
 const f=t=>{let n=Math.max(1,Math.min(4,Math.round((t-t0)/16.67)));t0=t;while(n--){v=(v+(obj-x)/70)*.69;x+=v}if(Math.abs(obj-x)<.3&&Math.abs(v)<.1){x=obj;v=0;run=0}tr.style.transform=`translateX(${x}px)`;if(run)requestAnimationFrame(f)};
 an.onclick=()=>pon(i-1);sg.onclick=()=>pon(i+1);let p0=null,mov=0,x0=0;
 tr.addEventListener('pointerdown',e=>{if(e.button)return;p0=e.clientX;x0=x;mov=0});addEventListener('pointermove',e=>{if(p0==null)return;mov=e.clientX-p0;if(Math.abs(mov)>6){run=0;v=0;x=x0+mov;tr.style.transform=`translateX(${x}px)`}});
 const suelta=()=>{if(p0==null)return;p0=null;if(Math.abs(mov)>50)pon(i+(mov<0?1:-1));else if(mov)pon(i)};addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
 tr.addEventListener('click',e=>{const s=e.target.closest('.sl');if(Math.abs(mov)>6||!s.classList.contains('on')){e.preventDefault();if(Math.abs(mov)<=6)pon(sl.indexOf(s))}},true);tr.addEventListener('dragstart',e=>e.preventDefault());
 c.addEventListener('keydown',e=>{if(e.key=='ArrowRight')pon(i+1);if(e.key=='ArrowLeft')pon(i-1)});addEventListener('resize',()=>{x=obj=-i*paso();tr.style.transform=`translateX(${x}px)`});pon(0)});
/* fundidos: citas y galería */
$$('[data-fundido]').forEach(c=>{const f=$$('figure',c),n=$('[data-n]',c),pt=$('[data-pt]',c);let i=0;const pon=k=>{i=(k+f.length)%f.length;f.forEach((e,j)=>{e.classList.toggle('on',j==i);e.setAttribute('aria-hidden',j!=i)});if(n)n.textContent=(i+1)+' / '+f.length;if(pt)pt.textContent=f[i].dataset.pie};$('.an',c).onclick=()=>pon(i-1);$('.sg',c).onclick=()=>pon(i+1);c.addEventListener('keydown',e=>{if(e.key=='ArrowRight')pon(i+1);if(e.key=='ArrowLeft')pon(i-1)});let p=null;c.addEventListener('touchstart',e=>p=e.touches[0].clientX,{passive:true});c.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-p;if(Math.abs(d)>50)pon(i+(d<0?1:-1))});pon(0)});
/* pestañas */
$$('.tabs').forEach(t=>{const g=document.getElementById(t.dataset.de);$$('button',t).forEach(b=>b.onclick=()=>{$$('button',t).forEach(x=>x.setAttribute('aria-pressed',x==b));$$('[data-r]',g).forEach(e=>{const v=b.dataset.v=='todos'||e.dataset.r==b.dataset.v;e.hidden=!v;if(v&&!quieto)e.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(0,0,.2,1)'});e.classList.add('ve')});mueve()})});
/* acordeones */
$$('.ac h3 button,.fin h3 button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true'));
/* formularios */
const correo=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const mal=(e)=>{const v=e.value.trim(),c=e.closest('.c');let m='';if(e.required&&!v)m=e.dataset.falta||'Falta este dato.';else if(e.type=='email'&&v&&!correo.test(v))m='Revisa el correo. Debe verse como nombre@empresa.com.';c.classList.toggle('mal',!!m);e.setAttribute('aria-invalid',!!m);$('.er',c).textContent=m;return m};
$$('form[data-valida]').forEach(f=>{f.noValidate=true;const cs=$$('.in',f).filter(e=>$('.er',e.closest('.c')));cs.forEach(e=>e.addEventListener('input',()=>e.closest('.c').classList.contains('mal')&&mal(e)));
 f.addEventListener('submit',e=>{e.preventDefault();const p=cs.filter(mal)[0];if(p)return p.focus();const g=document.getElementById(f.dataset.valida);f.hidden=true;$$('[data-oculta]').forEach(x=>x.hidden=true);g.hidden=false;const pf=$('[data-plataforma]',g);if(pf)pf.href=PLATFORM_URL;pinta();g.focus({preventScroll:true});scrollTo({top:g.getBoundingClientRect().top+scrollY-150,behavior:quieto?'auto':'smooth'})})});
$$('[data-volver]').forEach(b=>b.onclick=()=>{const g=b.closest('.gracias');g.hidden=true;$$('form[data-valida]').forEach(f=>f.hidden=false);$$('[data-oculta]').forEach(x=>x.hidden=false);scrollTo({top:0,behavior:quieto?'auto':'smooth'})});
})();
