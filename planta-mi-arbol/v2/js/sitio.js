(function(){
'use strict';
// Dirección de la plataforma de compra. Se cambia solo aquí.
const PLATFORM_URL='https://www.plantamiarbol.net/choose-country-person/';
const PRECIO=7,IVA=.13;
const $=(s,c)=>(c||document).querySelector(s),$$=(s,c)=>[...(c||document).querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lim=(v,a,b)=>Math.min(b===undefined?1:b,Math.max(a||0,v));
const suave=(a,b,v)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)};
const tramo=(v,a,b)=>lim((v-a)/(b-a));
const sale=t=>1-Math.pow(1-t,3);
const dinero=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const cuadro=[];let pide=false;
function pinta(){pide=false;cuadro.forEach(f=>f())}
function mueve(){if(!pide){pide=true;requestAnimationFrame(pinta)}}
addEventListener('scroll',mueve,{passive:true});addEventListener('resize',mueve);addEventListener('load',mueve);

// menú
const abre=$('.abre'),cajon=$('.cajon');
if(abre){const pon=v=>{cajon.classList.toggle('abierto',v);abre.setAttribute('aria-expanded',v);abre.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú')};
 abre.addEventListener('click',()=>pon(!cajon.classList.contains('abierto')));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&cajon.classList.contains('abierto')){pon(false);abre.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.cabeza'))pon(false)})}

// aparición
if(calma||!('IntersectionObserver' in window))$$('.rv').forEach(e=>e.classList.add('ve'));
else{const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ve');o.unobserve(e.target)}}),{threshold:.2});$$('.rv').forEach(e=>o.observe(e))}

// portada
const por=$('.portada');
if(por&&!calma){const m=$('.medio',por),d=$('.dentro',por),b=$('.baja',por),mq=matchMedia('(max-width:1023px)');
 cuadro.push(()=>{const r=por.getBoundingClientRect(),p=lim(-r.top/r.height);if(r.bottom<-50)return;
  const o=1-suave(.2,.95,p);m.style.opacity=o;m.style.transform=(mq.matches?'translateX(50%) ':'')+`translateY(${p*.1415*r.height}px)`;d.style.opacity=1-suave(.35,.85,p);b.style.opacity=1-suave(0,.12,p)})}

// la prueba
const sec=$('.fija');
if(sec&&calma)sec.classList.add('quieto');
else if(sec){const lam=$$('.lamina',sec),tr=$$('.tramo',sec),ba=$$('.barras button',sec),n=tr.length,esc=$('.escena',sec),fi=$('.ficha',sec),caja=$('.lugar-ficha',sec);
 const h=$$('.hueco',fi),vu=$('.vuelo',fi),vi=$('.visor',fi),mapa=$('.tierra',fi),pin=$('.pin',fi),es=$$('.esc',fi),lm=$('.mapa .lam',fi),lc=$('.cert .lam',fi),ce=$('.cert',fi),im=$('img',lam[0]);
 const REG={x:.308,y:.466,w:.33,h:.3312};let act=0;
 mapa.style.strokeDasharray='1';
 const muestra=i=>{if(i===act)return;act=i;[lam,tr].forEach(a=>a.forEach((e,k)=>e.classList.toggle('on',k===i)));ba.forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
 const escribe=(e,t)=>{e.style.visibility=t>0?'visible':'hidden';e.style.clipPath=t>=1?'none':`inset(-10% ${105-110*t}% -20% -5%)`};
 cuadro.push(()=>{const r=sec.getBoundingClientRect(),H=innerHeight;if(r.top>H||r.bottom<0)return;
  const p=lim(-r.top/(r.height-H));muestra(Math.min(n-1,Math.floor(p*n)));
  const T=i=>tramo(p,i/n+(i?.005:.015),i/n+(i?.105:.115));
  // papel
  const a=suave(0,.05,p);fi.style.background=`rgba(245,242,230,${a})`;fi.style.boxShadow=`0 30px 60px rgba(0,0,0,${.45*a})`;$('.alto',fi).style.opacity=a;fi.style.setProperty('--vacio',0);
  h.forEach((x,i)=>x.style.setProperty('--vacio',a*(1-suave(.6,1,i?T(i):T(0)))));
  // foto: sale de la imagen grande y entra en la ficha
  const t=T(0),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  if(e>=1){vu.style.transform='none';vu.style.clipPath='none'}else{
   const m=im.getBoundingClientRect(),nw=im.naturalWidth||3840,nh=im.naturalHeight||2880,ar=nw/nh,s=Math.max(m.width/ar,m.height),W=s*ar,Hh=s,mv=innerWidth<768;
   const R=mv?{x:.0174,y:.466,w:.7174,h:.3312}:REG,x0=m.left+(m.width-W)/2+R.x*W,y0=m.top+(m.height-Hh)/2+R.y*Hh,w0=R.w*W,q=h[0].getBoundingClientRect();
   const k=(w0/q.width)*(1-e)+e;vu.style.transform=`translate(${(x0-q.left)*(1-e)}px,${(y0-q.top)*(1-e)}px) scale(${k})`;vu.style.borderRadius=4/k+'px';
   const xa=x0*(1-e)+q.left*e,tope=mv||innerWidth<1024?0:Math.max(...[...tr[0].children].map(c=>c.getBoundingClientRect().left+(c.matches('p')?330:c.scrollWidth)))+32,cl=Math.max(0,tope-xa)/k;vu.style.clipPath=cl>.5&&q.left>tope?`inset(-40px -40px -40px ${cl}px)`:'none'}
  vi.style.opacity=1-suave(.7,1,t);
  // mapa
  const g=T(1);lm.style.opacity=suave(0,.3,g);lm.style.transform=`scale(${.86+.14*sale(tramo(g,0,.4))})`;mapa.style.strokeDashoffset=1-tramo(g,.15,.7);mapa.style.fillOpacity=tramo(g,.5,.8);
  const c=tramo(g,.62,1);pin.style.opacity=lim(c*4);pin.style.transform=`translateY(${-70*(1-sale(c))}px)`;
  // fecha, especie, certificado
  [2,3].forEach(i=>{const v=T(i);h[i].firstElementChild.style.opacity=suave(0,.35,v);escribe(es[i-2],sale(tramo(v,.15,1)))});
  const f=T(4),y=sale(tramo(f,0,.6));lc.style.opacity=suave(0,.25,f);lc.style.transform=`translateY(${(1-y)*70}px) rotate(${(1-y)*4}deg)`;escribe(es[2],sale(tramo(f,.4,1)));
 });
 const ir=i=>{const y=sec.getBoundingClientRect().top+scrollY,l=sec.offsetHeight-innerHeight;scrollTo({top:y+(i+.62)/n*l,behavior:'smooth'})};
 ba.forEach((b,i)=>b.addEventListener('click',()=>ir(i)))}

// abanico
const mz=$('.mazo');
if(mz){const ca=$$('.carta',mz),ry=$$('.rayitas button',mz),n=ca.length;let i=0,id=0,vis=false,sobre=false;
 const pon=k=>{i=(k+n)%n;ca.forEach((c,j)=>c.dataset.p=(j-i+n)%n);ry.forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));marcha()};
 const marcha=()=>{clearTimeout(id);if(vis&&!sobre&&!calma)id=setTimeout(()=>pon(i+1),5000)};
 ca.forEach((c,j)=>c.addEventListener('click',()=>pon(j)));ry.forEach((b,j)=>b.addEventListener('click',()=>pon(j)));
 mz.addEventListener('focusin',()=>{sobre=true;marcha()});mz.addEventListener('focusout',()=>{sobre=false;marcha()});
 new IntersectionObserver(l=>{vis=l[0].isIntersecting;marcha()},{threshold:.2}).observe(mz)}

// pestañas de países
const pe=$('.pesta');
if(pe){const b=$$('[role=tab]',pe),v=$$('.vista',pe),ma=$('.marco',pe);let i=0,id=0,vis=false,para=false;
 const pon=(k,f)=>{i=(k+b.length)%b.length;b.forEach((x,j)=>{x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1});v.forEach((x,j)=>x.classList.toggle('on',j===i));if(f)b[i].focus();marcha()};
 const marcha=()=>{clearTimeout(id);pe.classList.remove('corre');if(vis&&!para&&!calma){void pe.offsetWidth;pe.classList.add('corre');id=setTimeout(()=>pon(i+1),7000)}};
 b.forEach((x,j)=>{x.addEventListener('click',()=>{para=true;pon(j)});x.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pon(i+d,true)}})});
 ma.addEventListener('mouseenter',()=>{para=true;marcha()});ma.addEventListener('focusin',()=>{para=true;marcha()});ma.addEventListener('mouseleave',()=>{para=false;marcha()});
 new IntersectionObserver(l=>{vis=l[0].isIntersecting;marcha()},{threshold:.2}).observe(ma)}

// citas
const via=$('.via');
if(via){const p=$('.pausa');new IntersectionObserver(l=>via.classList.toggle('fuera',!l[0].isIntersecting)).observe(via);
 p.addEventListener('click',()=>{const a=via.classList.toggle('alto');p.textContent=a?'Seguir':'Pausar';p.setAttribute('aria-pressed',a)})}

// cuenta
function cuenta(c,n,mes){const s=n*PRECIO,i=Math.round(s*IVA*100)/100,u=n===1?'árbol':'árboles';
 $('[data-c=linea]',c).textContent=`${n} ${u} × $${PRECIO}`;$('[data-c=sub]',c).textContent=dinero(s);$('[data-c=iva]',c).textContent=dinero(i);$('[data-c=total]',c).textContent=dinero(s+i);$('[data-c=rotulo]',c).textContent=mes?'Total cada mes':'Total'}
$$('form.elige').forEach(f=>{const a=()=>{const d=new FormData(f);cuenta(f,+d.get('arboles'),d.get('modo')==='mes')};f.addEventListener('change',a);a()});

// letras de la dedicatoria
$$('textarea[maxlength]').forEach(t=>{const c=$('[data-cuantos]',t.parentNode);if(c)t.addEventListener('input',()=>{const q=t.maxLength-t.value.length;c.textContent=q===t.maxLength?`Hasta ${q} letras`:`Quedan ${q} letras`})});
$$('[data-dedica]').forEach(f=>{const c=f.closest('.dedica'),x={nombre:f.dataset.nombre,mensaje:f.dataset.mensaje};
 const a=()=>{const hay=f.nombre.value.trim()||f.mensaje.value.trim();['nombre','mensaje'].forEach(k=>$(`[data-v=${k}]`,c).textContent=f[k].value.trim()||(hay&&k==='mensaje'?'':x[k]))};f.addEventListener('input',a);a();
 f.addEventListener('submit',()=>[f.nombre,f.mensaje].forEach(e=>{if(!e.value.trim())e.disabled=true}));addEventListener('pageshow',()=>[f.nombre,f.mensaje].forEach(e=>e.disabled=false))});

// cinco datos: al señalar uno, la ficha lo muestra
const ci=$('.cinco');
if(ci){const f=$('.ficha',ci),pz=$$('[data-pieza]',f),pon=i=>{f.classList.toggle('mira',i!==null);pz.forEach(x=>x.classList.toggle('si',x.dataset.pieza===i))};
 $$('[data-mira]',ci).forEach(l=>{['mouseenter','focus'].forEach(e=>l.addEventListener(e,()=>pon(l.dataset.mira)));['mouseleave','blur'].forEach(e=>l.addEventListener(e,()=>pon(null)))})}

// errores de formulario
function falta(e,m){let s=e.parentNode.querySelector('.error');if(!s){s=document.createElement('span');s.className='error';s.id=e.id+'-e';e.parentNode.append(s)}s.textContent=m;s.hidden=!m;e.setAttribute('aria-invalid',!!m);m?e.setAttribute('aria-describedby',s.id):e.removeAttribute('aria-describedby')}
const em=$('#empresas');
if(em){const M={nombre:'Escribe tu nombre.',empresa:'Escribe el nombre de tu empresa.',cargo:'Escribe tu cargo.',correo:'Escribe tu correo.',arboles:'Escribe un número aproximado.',objetivo:'Elige un objetivo.'};
 const ve=e=>{const v=e.value.trim();let m=v?'':M[e.name];if(v&&e.name==='correo'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='Revisa el correo. Ejemplo: nombre@empresa.com';if(v&&e.name==='arboles'&&!/^\d[\d.,\s]*$/.test(v))m='Usa solo números.';falta(e,m);return !m};
 const cs=$$('input,select',em);cs.forEach(e=>e.addEventListener('blur',()=>{if(e.value||e.getAttribute('aria-invalid'))ve(e)}));cs.forEach(e=>e.addEventListener('input',()=>{if(e.getAttribute('aria-invalid')==='true')ve(e)}));
 // Vista previa: no se envía nada. Aquí se conecta el envío real.
 em.addEventListener('submit',e=>{e.preventDefault();const mal=cs.filter(x=>!ve(x));if(mal[0])return mal[0].focus();em.hidden=true;const g=$('#gracias');g.hidden=false;g.focus({preventScroll:true});g.scrollIntoView({block:'center'})})}

// pedido
const pd=$('#pedido');
if(pd){const q=new URLSearchParams(location.search),re=$('.resumen'),ar=pd.arboles,li=$('#listo');
 const marca=(n,v)=>{const e=$$(`[name=${n}]`,pd).find(x=>x.value===v);if(e)e.checked=true};
 marca('pais',q.get('pais'));marca('modo',q.get('modo'));marca('para',q.get('para'));if(+q.get('arboles')>0)ar.value=Math.min(1000,Math.floor(+q.get('arboles')));if(q.get('nombre'))pd.nombre.value=q.get('nombre').slice(0,40);if(q.get('mensaje'))pd.mensaje.value=q.get('mensaje').slice(0,120);
 const n=()=>lim(Math.floor(+ar.value)||1,1,1000);
 const a=()=>{const d=new FormData(pd),k=n(),p=d.get('pais'),r=d.get('para'),nom=(d.get('nombre')||'').trim();cuenta(re,k,d.get('modo')==='mes');$$('[name=pack]',pd).forEach(x=>x.checked=+x.value===k);
  $('[data-r=nombre]').textContent=r==='regalo'?'¿Para quién es?':r==='memoria'?'Su nombre':'Nombre en el certificado';
  const u=k===1?'árbol':'árboles';$('[data-c=frase]').textContent=`${k} ${u}${p?' en '+p:''}${r==='memoria'&&nom?', en memoria de '+nom:r==='regalo'&&nom?', para '+nom:''}.${p?'':' Elige el país.'}`;
  if(p)$('#e-pais').hidden=true};
 pd.addEventListener('input',e=>{if(e.target.name==='pack')ar.value=e.target.value;li.hidden=true;a()});ar.addEventListener('blur',()=>{ar.value=n();a()});
 $$('[data-m]',pd).forEach(b=>b.addEventListener('click',()=>{ar.value=lim(n()+ +b.dataset.m,1,1000);li.hidden=true;a()}));
 $('[data-plataforma]').href=PLATFORM_URL;
 pd.addEventListener('submit',e=>{e.preventDefault();if(!new FormData(pd).get('pais')){$('#e-pais').hidden=false;$('#paso-pais').scrollIntoView({block:'start'});$('[name=pais]',pd).focus({preventScroll:true});return}li.hidden=false;li.focus({preventScroll:true});li.scrollIntoView({block:'nearest'})});a()}
mueve();
})();
