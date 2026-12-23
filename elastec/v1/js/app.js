(()=>{
const d=document,r=d.documentElement,$=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;if(quieto)r.classList.add('quieto');
const WA='50687699191';
// barra
const nav=$('.nav'),marca=()=>nav.classList.toggle('s',scrollY>40);marca();addEventListener('scroll',marca,{passive:true});
let t;const bts=$$('.enl [aria-controls]');
const cierra=()=>{bts.forEach(b=>b.setAttribute('aria-expanded','false'));$$('.mega').forEach(m=>m.classList.remove('on'));nav.classList.remove('ab')};
const abre=b=>{cierra();b.setAttribute('aria-expanded','true');$('#'+b.getAttribute('aria-controls')).classList.add('on');nav.classList.add('ab')};
const raton=matchMedia('(hover:hover)').matches;
bts.forEach(b=>{let ab=0;
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(t);if(b.getAttribute('aria-expanded')!=='true'){abre(b);ab=Date.now()}}});
 b.addEventListener('click',()=>{if(b.getAttribute('aria-expanded')==='true'){if(Date.now()-ab>400)cierra()}else abre(b)})});
$$('.enl>li>a').forEach(a=>a.addEventListener('pointerenter',cierra));
nav.addEventListener('pointerleave',()=>{t=setTimeout(cierra,40)});nav.addEventListener('pointerenter',()=>clearTimeout(t));
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))cierra()});
const ham=$('.ham'),mov=$('.movil'),menu=v=>{ham.setAttribute('aria-expanded',v);ham.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');mov.classList.toggle('on',v);nav.classList.toggle('ab',v);d.body.style.overflow=v?'hidden':''};
ham.addEventListener('click',()=>menu(ham.getAttribute('aria-expanded')!=='true'));
matchMedia('(min-width:1200px)').addEventListener('change',()=>{menu(false);cierra()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const b=bts.find(b=>b.getAttribute('aria-expanded')==='true');cierra();if(b)b.focus();if(mov.classList.contains('on')){menu(false);ham.focus()}});
// peliculas de ambiente: cargan cerca de la pantalla y se pausan al salir. Archivo segun la ventana: vertical, 1920 o 2560
if(!quieto){const alta=matchMedia('(max-width:1024px) and (orientation:portrait)'),cual=v=>alta.matches?v.dataset.t:v.dataset.d,vs=$$('video[data-d]'),vista=new Set();
 const pon=v=>{const u=cual(v);if(v.dataset.u!==u){v.dataset.u=u;v.classList.remove('va');v.src=u;v.muted=true}v.play().catch(()=>{})};
 const po=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:x})=>{if(x){vista.add(v);pon(v)}else{vista.delete(v);v.pause()}}),{rootMargin:'120px 0px'});vs.forEach(v=>{v.addEventListener('playing',()=>v.classList.add('va'));po.observe(v)});
 d.addEventListener('visibilitychange',()=>vista.forEach(v=>d.hidden?v.pause():pon(v)));let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>vista.forEach(pon),250)})}
// secuencia del apoyo: el avance sigue al scroll normal de la pagina, sin detenerlo
const cap=$('[data-cap]');if(cap&&!quieto){const N=120,pin=$('.pin',cap),cv=$('canvas',cap),x=cv.getContext('2d'),li=$$('li',cap),et=$$('.eti',cap);let alto=innerWidth/innerHeight<.85,im=[],act=-1,u=-1,vivo=0,raf=0,W,H;
 const PUN={d:{h:[.5495,.3416],a:[.555,.5117]},m:{h:[.8524,.6035],a:[.8435,.7063]}};
 const lista=()=>{im=[];act=-1;W=cv.width=alto?780:1920;H=cv.height=alto?1688:1080;const o=[];for(const s of [16,8,4,2,1])for(let i=0;i<N;i+=s)if(!o.includes(i))o.push(i);o.push(N-1);const yo=im;let k=0;const sig=()=>{if(yo!==im||k>=o.length)return;const i=o[k++],g=new Image();g.src=`${cap.dataset.cap}${alto?'m':'d'}/${String(i).padStart(3,'0')}.webp`;g.decode().then(()=>{yo[i]=g;act=-1;pide()},()=>{}).finally(sig)};for(let j=0;j<6;j++)sig()};
 const meta=()=>{const r=cap.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-pin.offsetHeight)))};
 const pinta=()=>{raf=0;const m=meta();u=u<0?m:u+(m-u)*.22;if(Math.abs(m-u)<.0006)u=m;let i=Math.round(u*(N-1)),j=i,q=0;while(!im[j]&&q<N){q++;j=im[i-q]?i-q:im[i+q]?i+q:i}if(im[j]&&j!==act){x.drawImage(im[j],0,0,W,H);act=j}
  const p=u<.125?0:u<.56?1:u<.835?2:3;li.forEach((l,k)=>l.classList.toggle('on',k===p));const ab=u>.33&&u<.53,c=Math.max(cv.offsetWidth/W,cv.offsetHeight/H),op=getComputedStyle(cv).objectPosition.split(' ').map(parseFloat);et.forEach(e=>{e.classList.toggle('on',ab);if(!ab)return;const [a,b]=PUN[alto?'m':'d'][e.dataset.e],X=(cv.offsetWidth-W*c)*op[0]/100+a*W*c,Y=(cv.offsetHeight-H*c)*op[1]/100+b*H*c;e.style.transform=alto?`translate(${X+12}px,${Y-10}px)`:`translate(${X-62-e.offsetWidth}px,${Y-12}px)`});
  if(vivo&&u!==m)pide()};
 const pide=()=>{if(!raf)raf=requestAnimationFrame(pinta)};
 cap.classList.add('viva');let ya=0;new IntersectionObserver(([e])=>{vivo=e.isIntersecting;if(vivo&&!ya){ya=1;lista()}pide()},{rootMargin:'100% 0px'}).observe(cap);
 addEventListener('scroll',()=>vivo&&pide(),{passive:true});addEventListener('resize',()=>{const a=innerWidth/innerHeight<.85;if(a!==alto){alto=a;if(ya)lista()}pide()})}
// familia: arranca una vez, cuando su borde cruza el 60 % de la pantalla
const fam=$('.fam');if(fam){const ul=$('ul',fam),im=$$('li img',fam),ancho=matchMedia('(min-width:1200px)');
 const fin=()=>{fam.classList.add('fin');im.forEach(i=>i.style.transform='')};
 if(quieto||!ancho.matches)fin();else{const col=ul.offsetWidth/6;im.forEach((i,k)=>{i.style.transform=`translate(${(3.9-k*.8)*col+(k-2.5)*18}px,${(k-2.5)*-34}px) scale(1.42)`;i.style.zIndex=6-k});
  ancho.addEventListener('change',fin);
  const o=new IntersectionObserver(([e])=>{if(e.isIntersecting||e.boundingClientRect.top<0){o.disconnect();fin()}},{rootMargin:'0px 0px -40% 0px'});o.observe(fam)}}
// ventanas: el fondo aparece y la hoja sube; al cerrar, baja
$$('[data-ven]').forEach(b=>b.addEventListener('click',()=>{const g=$('#'+b.dataset.ven),h=$('.ven',g);g.showModal();d.body.style.overflow='hidden';if(quieto)return;g.classList.add('mov');g.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease'});h.animate([{transform:'translateY(100vh)'},{transform:'none'}],{duration:500,easing:'ease'}).finished.then(()=>g.classList.remove('mov'),()=>{})}));
$$('dialog').forEach(g=>{const h=$('.ven',g);let y=0;const va=()=>{if(quieto)return g.close();if(y)return;y=1;g.classList.add('mov');h.animate([{transform:'none'},{transform:'translateY(100vh)'}],{duration:500,easing:'ease',fill:'forwards'});g.animate([{opacity:1},{opacity:0}],{duration:300,easing:'ease',fill:'forwards'}).finished.then(()=>{g.close();[g,h].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));g.classList.remove('mov');y=0},()=>{y=0})};
 g.addEventListener('close',()=>d.body.style.overflow='');g.addEventListener('cancel',e=>{e.preventDefault();va()});$('.x',g).addEventListener('click',va);g.addEventListener('click',e=>{if(e.target===g)va()})});
// preguntas: la altura acompana
$$('.faq details').forEach(x=>{const s=$('summary',x);let a;s.addEventListener('click',e=>{if(quieto)return;e.preventDefault();const abrir=!x.open||x.classList.contains('cie'),de=x.offsetHeight;if(a)a.cancel();x.classList.toggle('cie',!abrir);x.open=true;const hasta=abrir?x.offsetHeight:s.offsetHeight+1;x.style.overflow='hidden';a=x.animate([{height:de+'px'},{height:hasta+'px'}],{duration:350,easing:'ease'});a.onfinish=()=>{if(!abrir)x.open=false;x.classList.remove('cie');x.style.overflow=''}})});
// acordeon con imagen
$$('.aco').forEach(a=>{const it=$$('.it',a),im=$$('.imgs img',a);it.forEach((x,k)=>$('button',x).addEventListener('click',()=>{it.forEach((y,j)=>{const s=j===k;y.classList.toggle('on',s);$('button',y).setAttribute('aria-expanded',s)});im.forEach((y,j)=>y.classList.toggle('on',j===k))}))});
// carrusel
const eb=t=>{let u=t;for(let i=0;i<8;i++){const x=3*u*(1-u)**2*.25+3*u*u*(1-u)*.25+u**3-t,v=.75*(1-u)**2+3*u*u*.75;u-=x/(v||1)}return 3*u*(1-u)**2*.1+3*u*u*(1-u)+u**3};
$$('.car').forEach(c=>{const p=$('.pista',c),[a,b]=$$('.fle button',c),paso=()=>$('.lam',p).offsetWidth+18,es=()=>{a.setAttribute('aria-disabled',p.scrollLeft<8);b.setAttribute('aria-disabled',p.scrollLeft>p.scrollWidth-p.clientWidth-8)};
 let n=0,meta=null;const mueve=s=>{const de=p.scrollLeft,max=p.scrollWidth-p.clientWidth;meta=Math.max(0,Math.min(max,(Math.round((meta===null?de:meta)/paso())+s)*paso()));if(quieto){p.scrollLeft=meta;meta=null;return}const m=++n,fi=meta,t0=performance.now();p.style.scrollSnapType='none';const f=t=>{if(m!==n)return;const q=Math.min(1,Math.max(0,(t-t0)/300));p.scrollLeft=de+(fi-de)*eb(q);if(q<1)requestAnimationFrame(f);else{meta=null;p.style.scrollSnapType=''}};requestAnimationFrame(f)};
 ['pointerdown','wheel'].forEach(k=>p.addEventListener(k,()=>{if(meta!==null){n++;meta=null;p.style.scrollSnapType=''}},{passive:true}));a.onclick=()=>mueve(-1);b.onclick=()=>mueve(1);p.addEventListener('scroll',es,{passive:true});es()});
// galerias
$$('[data-gal]').forEach(g=>{const im=$$('[data-i]',g),bt=$$('[data-v]',g),ley=$('.ley',g);let n=0,libre=1,dentro=0,vista=0;const va=k=>{n=k;im.forEach((x,j)=>x.classList.toggle('on',j===k));bt.forEach((x,j)=>x.setAttribute('aria-current',j===k));if(ley)ley.textContent=bt[k].getAttribute('aria-label')};bt.forEach((b,k)=>b.addEventListener('click',()=>{libre=0;va(k)}));
 if(g.closest('.pan1')&&!quieto&&bt.length>1){g.addEventListener('pointerenter',()=>dentro=1);g.addEventListener('pointerleave',()=>dentro=0);g.addEventListener('focusin',()=>dentro=1);g.addEventListener('focusout',()=>dentro=0);new IntersectionObserver(([e])=>vista=e.isIntersecting).observe(g);setInterval(()=>{if(libre&&!dentro&&vista&&!d.hidden)va((n+1)%bt.length)},4000)}});
// lista con foto
$$('.pal').forEach(p=>{const b=$$('[role=tab]',p),im=$$(':scope>img',p),t=$$('.tx>div',p),va=k=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',j===k);x.tabIndex=j===k?0:-1});im.forEach((x,j)=>x.classList.toggle('on',j===k));t.forEach((x,j)=>x.classList.toggle('on',j===k))};
 b.forEach((x,k)=>{x.onclick=()=>va(k);x.onkeydown=e=>{const s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();const n=(k+s+b.length)%b.length;va(n);b[n].focus()}}})});
// filtro de proyectos
const fil=$('.fil');if(fil){const bs=$$('button',fil),ts=$$('.tod .ta'),av=$('.fil-n');bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;ts.forEach(x=>{x.hidden=b.dataset.f!=='todos'&&!x.dataset.t.split(' ').includes(b.dataset.f);n+=!x.hidden});av.textContent=n+(n==1?' proyecto':' proyectos');const q=$('.prox');if(q)q.hidden=b.dataset.f!=='todos'})}
// solicitud
const OBRAS={"alajuelita":"Paso a desnivel de Alajuelita","ruta-27":"Puentes de la Ruta 27","city-mall":"City Mall Alajuela","torres-azenza":"Torres Azenza","paseo-metropoli":"Paseo Metrópoli","reventazon":"Represa Reventazón","rio-barranca":"Puente sobre el río Barranca","metro-santo-domingo":"Metro de Santo Domingo","metro-panama":"Metro de Panamá, Línea 1","agora-mall":"Ágora Mall"};
const f=$('form');if(f){const q=new URLSearchParams(location.search).get('para');if(q){const o={apoyos:'Apoyos elastoméricos',juntas:'Juntas de expansión',sismica:'Protección sísmica',otra:'Otra pieza de hule',catalogo:'Catálogo de apoyos'};const c=$$('[name=necesitas]',f).find(x=>x.value===o[q]||(o[q]===undefined&&x.value===o.apoyos));if(c)c.checked=true;if(/^tipo-[a-f]$/.test(q))f.datos.value='Me interesa el apoyo tipo '+q.slice(-1).toUpperCase()+'. '}
 const ob=OBRAS[new URLSearchParams(location.search).get('obra')];if(ob&&!f.datos.value)f.datos.value='Tengo un proyecto parecido a '+ob+'. ';
 const reglas={nombre:()=>f.nombre.value.trim().length>1,pais:()=>f.pais.value!=='',necesitas:()=>$$('[name=necesitas]:checked',f).length>0,contacto:()=>{const x=f.contacto.value.trim();return/^\S+@\S+\.\S{2,}$/.test(x)||x.replace(/\D/g,'').length>=8&&/^[\d\s()+.-]+$/.test(x)}};
 const ver=k=>{const ok=reglas[k](),c=$(`[data-c=${k}]`,f);c.classList.toggle('mal',!ok);$$('input,select',c).forEach(i=>i.setAttribute('aria-invalid',!ok));return ok};
 Object.keys(reglas).forEach(k=>$(`[data-c=${k}]`,f).addEventListener('change',()=>{if($(`[data-c=${k}]`,f).classList.contains('mal'))ver(k)}));
 f.addEventListener('submit',e=>{e.preventDefault();const m=Object.keys(reglas).filter(k=>!ver(k));if(m.length){const i=$(`[data-c=${m[0]}] :is(input,select)`,f);i.focus();return}
  const g=n=>(f[n]?.value||'').trim(),nec=$$('[name=necesitas]:checked',f).map(x=>x.value).join(', ');
  const l=[nec==='Catálogo de apoyos'?'Hola, quiero recibir el catálogo de apoyos.':'Hola, quiero cotizar un proyecto.','',`Nombre: ${g('nombre')}`,g('empresa')&&`Empresa: ${g('empresa')}`,g('puesto')&&`Puesto: ${g('puesto')}`,`País: ${g('pais')}`,`Necesito: ${nec}`,g('obra')&&`Tipo de obra: ${g('obra')}`,g('etapa')&&`Etapa: ${g('etapa')}`,g('datos')&&`Detalle: ${g('datos')}`,f.planos.checked&&'Tengo planos. Los adjunto en este chat.',`Contacto: ${g('contacto')}`].filter(x=>x!==false&&x!==undefined&&x!==null&&(x!==''||1)).filter((x,i)=>x!==''||i===1);
  const u=`https://wa.me/${WA}?text=${encodeURIComponent(l.join('\n'))}`;try{sessionStorage.setItem('solicitud',u)}catch(_){}
  window.open(u,'_blank','noopener');location.href='gracias.html'})}
const ga=$('[data-gracias]');if(ga){try{const u=sessionStorage.getItem('solicitud');if(u&&u.startsWith('https://wa.me/'+WA)){ga.href=u}}catch(_){}}
})();
