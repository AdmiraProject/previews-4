(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// cabecera
var h=$('.hdr');function sc(){h.classList.toggle('on',scrollY>2)}addEventListener('scroll',sc,{passive:true});sc();
// menu
var m=$('#menu'),mb=$('.mb');
function menu(a){m.hidden=!a;mb.setAttribute('aria-expanded',a);d.documentElement.style.overflow=a?'hidden':'';['main','.ft','.hdr','.wa'].forEach(function(s){$(s).inert=a});(a?$('.mx'):mb).focus()}
mb.addEventListener('click',function(){menu(true)});$('.mx').addEventListener('click',function(){menu(false)});
m.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!m.hidden)menu(false);$$('.qc[aria-expanded=true]').forEach(function(q){q.setAttribute('aria-expanded',false)})}});
matchMedia('(min-width:1021px)').addEventListener('change',function(e){if(e.matches&&!m.hidden)menu(false)});
// video de ambiente: se crea al verse, se pausa al salir, archivo chico en telefono, nada con movimiento reducido
var ahorro=navigator.connection&&navigator.connection.saveData,chico=matchMedia('(max-width:768px)').matches,pausa=false;
function poner(b){if(b.v||quieto||ahorro||!b.dataset.f)return;var v=b.v=d.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.disablePictureInPicture=true;v.preload='auto';v.src='../assets/films/v2-'+b.dataset.f+(chico?'-sm':'-2560')+'.mp4';v.addEventListener('playing',function(){v.classList.add('ve')});b.appendChild(v)}
function ver(b,on){b.en=on;if(on&&!pausa){poner(b);if(b.v){var p=b.v.play();if(p)p.catch(function(){})}}else if(b.v)b.v.pause()}
var io=new IntersectionObserver(function(e){e.forEach(function(x){ver(x.target,x.isIntersecting)})},{rootMargin:'120px 0px'});
$$('.film[data-f]').forEach(function(b){io.observe(b)});
$$('.pau').forEach(function(p){if(quieto||ahorro)return;p.hidden=false;p.addEventListener('click',function(){pausa=!pausa;p.setAttribute('aria-pressed',pausa);p.setAttribute('aria-label',pausa?'Reproducir video':'Pausar video');p.classList.toggle('off',pausa);$$('.film').forEach(function(b){if(b.en||b.v)ver(b,b.en)})})});
// portada: elegir la estructura
var eli=$('.eli');if(eli){var op=$('.op4'),os=$$('a',op),ef=$('.ef'),re=$('#res'),tm,TZ='(max-width:1020px) max(100vw,68vh), max(100vw,178vh)';
 op.setAttribute('role','tablist');op.setAttribute('aria-label','Tipo de estructura');re.setAttribute('role','tabpanel');
 os.forEach(function(a,i){a.setAttribute('role','tab');a.setAttribute('aria-controls','res')});
 var marca=function(a){os.forEach(function(x){var s=x===a;x.classList.toggle('on',s);x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1});re.setAttribute('aria-labelledby',a.id)};marca(os[0]);
 var capa=function(a){var n=d.createElement('div');n.className='film nu';n.dataset.f=a.dataset.f;n.style.setProperty('--p',a.dataset.p);n.style.setProperty('--pm',a.dataset.m);n.innerHTML=(a.hasAttribute('data-mv')?'<picture><source media="(max-width:1020px)" srcset="img/f-'+a.dataset.f+'-sm.webp">':'')+'<img width="1920" height="1080" sizes="'+TZ+'">';var i=$('img',n);i.alt=a.dataset.a;i.srcset=a.dataset.s;i.src='img/f-'+a.dataset.f+'.webp';return n};
 var elige=function(a,foco){if(foco)a.focus();if(a.classList.contains('on'))return;marca(a);
  re.classList.add('ca');clearTimeout(tm);tm=setTimeout(function(){$('p',re).textContent=a.dataset.l;var b=$('.btn',re);b.textContent=a.dataset.b;b.href=a.getAttribute('href');re.classList.remove('ca')},quieto?0:180);
  var n=capa(a);ef.appendChild(n);var im=$('img',n),ya=false,listo=function(){if(ya||!n.isConnected)return;ya=true;n.offsetWidth;n.classList.add('ya');var limpia=function(){if(limpia.x)return;limpia.x=1;$$('.film',ef).forEach(function(o){if(o!==n&&(o.compareDocumentPosition(n)&4)){io.unobserve(o);if(o.v){o.v.pause();o.v.removeAttribute('src');o.v.load()}o.remove()}})};if(quieto)limpia();else{n.addEventListener('transitionend',function(e){if(e.target===n)limpia()});setTimeout(limpia,2500)}io.observe(n)};
  (im.decode?im.decode():Promise.resolve()).then(listo,listo);setTimeout(listo,900)};
 op.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();elige(a)});
 op.addEventListener('keydown',function(e){var i=os.indexOf(d.activeElement);if(i<0)return;if(e.key===' '){e.preventDefault();elige(os[i]);return}var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(e.key==='Home'||e.key==='End'){e.preventDefault();elige(os[e.key==='Home'?0:os.length-1],true)}else if(k){e.preventDefault();elige(os[(i+k+os.length)%os.length],true)}});
 addEventListener('load',function(){setTimeout(function(){os.slice(1).forEach(function(a){var m=new Image();if(chico&&a.hasAttribute('data-mv'))m.src='img/f-'+a.dataset.f+'-sm.webp';else{m.sizes=TZ;m.srcset=a.dataset.s}})},1500)})}
// tarjetas con respuesta
$$('.qc').forEach(function(q){q.addEventListener('click',function(){var a=q.getAttribute('aria-expanded')==='true';$$('.qc').forEach(function(z){z.setAttribute('aria-expanded',false)});q.setAttribute('aria-expanded',!a)})});
// apoyo que se deforma
var L=$('#lienzo');if(L){
 var C=Math.cos(Math.PI/6),modo='c',v=0,raf,A=180,B=140,N=6,T=13,G=4,Hh=N*T+(N-1)*G,sv=$('svg',L),out;
 var tx={c:'La viga baja, el hule se comprime y se abomba entre las placas de acero.',m:'La viga se desplaza y el hule se inclina con ella. Al volver la viga, el apoyo recupera su forma.',g:'El extremo de la viga gira. El hule se comprime más de un lado que del otro.'};
 function P(q){return ((q[0]-q[1])*C).toFixed(1)+','+((q[0]+q[1])*.5-q[2]).toFixed(1)}
 function pg(a,f,w){out+='<polygon points="'+a.map(P).join(' ')+'" fill="'+(f||'#fff')+'"'+(w?' stroke-width="'+w+'"':'')+'/>'}
 function ln(a,w,o){out+='<polyline points="'+a.map(P).join(' ')+'" stroke-width="'+(w||.6)+'" stroke-opacity="'+(o||.6)+'"/>'}
 function def(x,y,z,b){var k=z/Hh,r=[x,y,z];
  if(modo==='c'){r[2]=z*(1-.2*v);r[0]+=(b||0)*v*13*(x>A/2?1:-1)}
  if(modo==='m')r[0]+=v*70*k;
  if(modo==='g')r[2]=z+k*v*((A/2-x)*.17)-k*v*5;
  return r}
 function cara(z0,z1,fx,gom){var n=8,a=[],c=[],i,k,z,b;
  for(i=0;i<=n;i++){k=i/n;z=z0+(z1-z0)*k;b=gom?Math.sin(Math.PI*k):0;var bx=modo==='c'?b*v*13:0,p,q;
   if(fx){p=def(A,0,z,0);q=def(A,B,z,0);p[0]+=bx;q[0]+=bx;q[1]+=bx}else{p=def(0,B,z,0);q=def(A,B,z,0);p[1]+=bx;q[1]+=bx;q[0]+=bx}
   a.push(p);c.unshift(q)}return a.concat(c)}
 function caja(x,y,z,a,b,c){pg([[x,y,z+c],[x+a,y,z+c],[x+a,y+b,z+c],[x,y+b,z+c]]);pg([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+c],[x+a,y,z+c]]);pg([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+c],[x,y+b,z+c]])}
 function dib(){out='';caja(-60,-50,-70,300,240,70);var i,z=0;
  for(i=1;i<6;i++)ln([[240,-50,-70+i*12],[240,190,-70+i*12],[-60,190,-70+i*12]],.5,.45);
  for(i=0;i<N;i++){pg(cara(z,z+T,true,true));pg(cara(z,z+T,false,true));z+=T;if(i<N-1){pg(cara(z,z+G,true),'#2819F5',.6);pg(cara(z,z+G,false),'#2819F5',.6);z+=G}}
  pg([def(0,0,Hh),def(A,0,Hh),def(A,B,Hh),def(0,B,Hh)]);
  var W=function(x,y,zz){var r=def(x,y,Hh);r[2]+=zz;return r},pf=[[-6,0],[186,0],[186,30],[120,56],[120,138],[196,150],[196,170],[-16,170],[-16,150],[60,138],[60,56],[-6,30]],Y0=-190,Y1=150;
  var f=[];pf.forEach(function(a,i){var b=pf[(i+1)%pf.length],nx=b[1]-a[1],nz=-(b[0]-a[0]);if(nx+nz>0&&(nx>0||nz>0))f.push([a,b,(a[0]+b[0])/2+(a[1]+b[1])/2*.2])});f.sort(function(a,b){return a[2]-b[2]});
  f.forEach(function(q){pg([W(q[0][0],Y0,q[0][1]),W(q[1][0],Y0,q[1][1]),W(q[1][0],Y1,q[1][1]),W(q[0][0],Y1,q[0][1])])});pg(pf.map(function(a){return W(a[0],Y1,a[1])}));
  // flechas
  var o=modo;if(v>.02){var g=function(a,b){var p=P(a).split(',').map(Number),q=P(b).split(',').map(Number),t=Math.atan2(q[1]-p[1],q[0]-p[0]),l=13;out+='<path d="M'+p+'L'+q+'M'+(q[0]-l*Math.cos(t-.45))+' '+(q[1]-l*Math.sin(t-.45))+'L'+q+'L'+(q[0]-l*Math.cos(t+.45))+' '+(q[1]-l*Math.sin(t+.45))+'" stroke-width="2.600"/>'};
   if(o==='c')g(W(90,60,190+90*v+20),W(90,60,184));if(o==='m')g(W(210,150,85),W(222+90*v,150,85));if(o==='g')g(W(196,150,190+60*v+16),W(196,150,186))}
  sv.innerHTML=out}
 sv.setAttribute('viewBox','-330 -400 860 706');
 var r=$('#amp'),ex=$('#exp');
 function anim(){cancelAnimationFrame(raf);if(quieto){v=1;r.value=100;dib();return}var t0;(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1400);v=1-Math.pow(1-k,3);r.value=Math.round(v*100);dib();if(k<1)raf=requestAnimationFrame(f)})(performance.now())}
 r.addEventListener('input',function(){cancelAnimationFrame(raf);v=r.value/100;dib()});
 var tb=$$('.tabs button');function el(b,f){tb.forEach(function(x){var a=x===b;x.setAttribute('aria-selected',a);x.tabIndex=a?0:-1});L.setAttribute('aria-labelledby',b.id);modo=b.dataset.m;ex.textContent=tx[modo];if(f)b.focus();anim()}
 tb.forEach(function(b,i){b.addEventListener('click',function(){el(b)});b.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();el(tb[(i+k+tb.length)%tb.length],true)}})});
 dib();new IntersectionObserver(function(e,o){if(e[0].isIntersecting){anim();o.disconnect()}},{threshold:.5}).observe(L)}
// pasos que se apilan al bajar
var ps=$$('.paso').slice(0,-1);if(ps.length&&!quieto){var pin=function(){ps.forEach(function(s){s.classList.add('pg');s.style.setProperty('--st',Math.min(0,innerHeight-s.offsetHeight)+'px')})};d.documentElement.classList.add('fij');pin();addEventListener('resize',pin);addEventListener('load',pin)}
// solicitud
var F=$('#cot');if(F){var q=new URLSearchParams(location.search);
 if(q.get('necesito'))$$('[name=necesito]',F).forEach(function(c){if(c.value===q.get('necesito'))c.checked=true});if(q.get('ficha'))F.datos.value='Necesito la ficha técnica de los apoyos elastoméricos.';if(q.get('obra')&&['Puente','Edificio','Otra'].indexOf(q.get('obra'))>-1)F.obra.value=q.get('obra');
 function er(id,t){var e=$('#e-'+id),c=$('#'+id);e.textContent=t;e.hidden=!t;if(id!=='nec')t?c.setAttribute('aria-invalid','true'):c.removeAttribute('aria-invalid');return !t}
 function val(id){var x=function(n){return F[n].value.trim()};
  if(id==='nombre')return er(id,x(id)?'':'Escribe tu nombre.');if(id==='pais')return er(id,x(id)?'':'Elige el país de la obra.');
  if(id==='nec')return er(id,$$('[name=necesito]:checked',F).length?'':'Elige al menos una opción.');
  if(id==='tel'){if(!x('tel')&&!x('correo'))return er('tel','Déjanos un WhatsApp o un correo.');return er('tel',x('tel')&&x('tel').replace(/\D/g,'').length<8?'Revisa el número: faltan dígitos.':'')}
  if(id==='correo')return er(id,x(id)&&!/^\S+@\S+\.\S{2,}$/.test(x(id))?'Revisa el correo: debe verse como nombre@empresa.com.':'')}
 var campos=['nombre','pais','tel','correo','nec'];
 F.addEventListener('input',function(e){var id=e.target.name==='necesito'?'nec':e.target.id;if(id==='correo'&&!$('#e-tel').hidden)val('tel');if(campos.indexOf(id)>-1&&!$('#e-'+id).hidden)val(id)});
 F.addEventListener('submit',function(e){e.preventDefault();var mal=campos.filter(function(c){return !val(c)});if(mal.length){(mal[0]==='nec'?$('[name=necesito]',F):$('#'+mal[0])).focus();return}
  var g=function(n){return F[n].value.trim()},l=['Hola, necesito una cotización.','','Nombre: '+g('nombre')];
  [['empresa','Empresa'],['puesto','Puesto'],['pais','País'],['tel','WhatsApp'],['correo','Correo']].forEach(function(a){if(g(a[0]))l.push(a[1]+': '+g(a[0]))});
  l.push('Necesito: '+$$('[name=necesito]:checked',F).map(function(c){return c.value}).join(', '));[['obra','Tipo de obra'],['etapa','Etapa'],['datos','Datos']].forEach(function(a){if(g(a[0]))l.push(a[1]+': '+g(a[0]))});if(F.planos.checked)l.push('Tengo planos y los adjunto en este chat.');
  var u='https://wa.me/50687699191?text='+encodeURIComponent(l.join('\n'));try{sessionStorage.setItem('wa',u)}catch(x){}
  window.open(u,'_blank','noopener');location.href='gracias.html'})}
var rw=$('#rewa');if(rw){try{var u=sessionStorage.getItem('wa');if(u&&u.indexOf('https://wa.me/50687699191')===0)rw.href=u}catch(x){}}
})();
