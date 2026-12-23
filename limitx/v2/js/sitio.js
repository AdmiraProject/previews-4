(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},P=window.LX,B=document.body;
var calma=matchMedia('(prefers-reduced-motion:reduce)').matches,WA='https://wa.me/526631056798?text=';
var peso=function(n){return n?'$'+n.toLocaleString('es-MX'):''},liga=function(i){return'producto-'+i+'.html'};
var mini=function(i){var p=P[i];return p.i?'<img src="'+p.i+'" alt=""'+(p.j||p.r?' class="'+(p.j?'junta ':'')+(p.r?'llena':'')+'"':'')+'>':'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(p.r?'M10 6.5a2 2 0 1 1 2.8 1.800c-.5.300-.8.700-.8 1.200V11M12 11l8.500 5.500c.8.600.4 2-.6 2H4.100c-1 0-1.400-1.400-.6-2z':'M7 3h10v3H7zM6 6h12v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zM6 11h12M6 17h12')+'"/></svg>'};
/* aviso */
var av=$('.aviso'),tav;window.lxAviso=function(t){av.textContent=t;av.classList.add('ve');clearTimeout(tav);tav=setTimeout(function(){av.classList.remove('ve')},2600)};
/* cinta */
$$('.cinta button').forEach(function(b){b.onclick=function(){var q=b.parentNode.classList.toggle('quieta');b.setAttribute('aria-pressed',q);b.setAttribute('aria-label',q?'Reanudar avisos':'Pausar avisos')}});
/* rieles: 300 ms ease por paso */
function ease(t){var x=t,i,a,d;for(i=0;i<6;i++){a=3*x*(1-x)*(1-x)*.25+3*x*x*(1-x)*.25+x*x*x-t;d=.75*(1-x)*(1-x)-1.5*x*(1-x)+1.5*x*(1-x)-.75*x*x+3*x*x;x-=a/(d||1)}return 3*x*(1-x)*(1-x)*.1+3*x*x*(1-x)+x*x*x}
$$('[data-riel]').forEach(function(r){
 var m=r.nextElementSibling,ant=m&&$('[data-ant]',m),sig=m&&$('[data-sig]',m),b=m&&$('.avance i',m),raf;
 function pinta(){var max=r.scrollWidth-r.clientWidth,f=Math.min(1,r.clientWidth/r.scrollWidth);if(b){b.style.width=f*100+'%';b.style.left=(max>0?r.scrollLeft/max:0)*(1-f)*100+'%'}if(ant){ant.disabled=r.scrollLeft<2;sig.disabled=r.scrollLeft>max-2}}
 function va(x){var max=r.scrollWidth-r.clientWidth,a=r.scrollLeft,t0;x=Math.max(0,Math.min(max,x));cancelAnimationFrame(raf);if(calma){r.scrollLeft=x;return}raf=requestAnimationFrame(function s(t){t0=t0||t;var k=Math.min(1,(t-t0)/300);r.scrollLeft=a+(x-a)*ease(k);if(k<1)raf=requestAnimationFrame(s)})}
 function paso(d){var h=r.children,w=h[1].offsetLeft-h[0].offsetLeft;va((Math.round(r.scrollLeft/w)+d)*w)}
 if(ant){ant.onclick=function(){paso(-1)};sig.onclick=function(){paso(1)}}
 r.addEventListener('scroll',pinta,{passive:true});addEventListener('resize',pinta);pinta();
 var x0,s0,mov;r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=r.scrollLeft;mov=0});
 addEventListener('pointermove',function(e){if(x0==null)return;var d=e.clientX-x0;if(Math.abs(d)>5){mov=1;r.classList.add('arrastra')}if(mov)r.scrollLeft=s0-d});
 addEventListener('pointerup',function(){if(x0==null)return;x0=null;setTimeout(function(){r.classList.remove('arrastra')},0)});
 r.addEventListener('dragstart',function(e){e.preventDefault()});
});
/* actividad */
$$('[data-pic]').forEach(function(a){var f=function(){$('.pila').classList.add('cambia');$$('.pila img').forEach(function(im,i){im.classList.toggle('va',i==a.dataset.pic)})};a.addEventListener('mouseenter',f);a.addEventListener('focus',f)});
/* misión */
var mi=$('.mision');if(mi){var le=$('.leer',mi),ce=$('.cerrar',mi),cr=$('.creencias',mi);var abre=function(v){mi.classList.toggle('abierta',v);le.setAttribute('aria-expanded',v);if(!v)$('.riel',cr).scrollLeft=0;(v?ce:le).focus({preventScroll:true})};
 le.onclick=function(){abre(true)};ce.onclick=function(){abre(false)};cr.addEventListener('click',function(){if(!mi.classList.contains('abierta'))abre(true)});
 mi.addEventListener('keydown',function(e){if(e.key==='Escape'&&mi.classList.contains('abierta'))abre(false)})}
/* paneles */
var ab=null,vuelve=null;
function cierra(){if(!ab)return;ab.classList.remove('ve');B.classList.remove('con-panel','menu-abierto');$$('[aria-controls="menu"]').forEach(function(b){b.setAttribute('aria-expanded',false)});document.documentElement.style.overflow='';ab=null;if(vuelve)vuelve.focus({preventScroll:true})}
function abrir(id,de){var p=$('#'+id);if(ab===p){cierra();return}if(ab)cierra();vuelve=de||document.activeElement;ab=p;p.classList.add('ve');B.classList.add('con-panel');if(id==='menu'){B.classList.add('menu-abierto');$$('[aria-controls="menu"]').forEach(function(b){b.setAttribute('aria-expanded',true)});if(innerWidth>=1024)scrollTo({top:0,behavior:'instant'})}document.documentElement.style.overflow='hidden';if(id==='buscar')busca('');var f=$$('input,a,button',p).filter(function(x){return x.offsetParent})[0];setTimeout(function(){f&&f.focus({preventScroll:true})},30)}
document.addEventListener('click',function(e){var a=e.target.closest('[data-abre]');if(a){abrir(a.dataset.abre,a);return}if(e.target.closest('[data-cierra]'))cierra()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){cierra();$$('.prod.abierto').forEach(function(p){p.classList.remove('abierto')})}
 if(e.key==='Tab'&&ab){var f=$$('a[href],button:not([disabled]),input',ab).filter(function(x){return x.offsetParent});if(!f.length)return;var u=f[f.length-1];if(!ab.contains(document.activeElement)){e.preventDefault();f[0].focus()}else if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();f[0].focus()}}});
/* buscador */
var bi=$('#buscar input'),br=$('#buscar .res'),lim=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function busca(q){var w=lim(q.trim()).split(/\s+/).filter(Boolean),k=Object.keys(P).filter(function(i){var t=lim(P[i].n+' '+P[i].t+' '+P[i].x);return w.every(function(x){return t.indexOf(x.replace(/s$/,''))>-1})});if(!w.length)k=k.slice(0,8);
 br.innerHTML=k.length?k.map(function(i){var p=P[i];return'<a href="'+liga(i)+'"><span class="m">'+mini(i)+'</span><b>'+p.n+'</b><span>'+(p.s?peso(p.p):'Agotado')+'</span></a>'}).join(''):'<p style="padding:16px 0">No encontramos eso. Prueba con “proteína” o “creatina”.</p>'}
bi.oninput=function(){busca(bi.value)};
/* carrito local */
var K='lx2-carrito',C=[];try{C=JSON.parse(localStorage.getItem(K))||[]}catch(e){}C=C.filter(function(x){return x&&P[x.i]&&P[x.i].s&&x.q>0});
function guarda(){try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}pintaC()}
var filas=function(){return'<div class="items">'+C.map(function(x,i){var p=P[x.i];return'<div class="item"><div class="m">'+mini(x.i)+'</div><div><h3><a href="'+liga(x.i)+'">'+p.n+'</a></h3>'+(x.v?'<p>'+x.v+'</p>':'')+'<div class="cant"><button type="button" data-q="-1" data-k="'+i+'" aria-label="Quitar uno de '+p.n+'">−</button><span>'+x.q+'</span><button type="button" data-q="1" data-k="'+i+'" aria-label="Agregar uno de '+p.n+'">+</button></div></div><div><p>'+peso(p.p*x.q)+'</p><button class="q" type="button" data-x="'+i+'" aria-label="Eliminar '+p.n+'">Eliminar</button></div></div>'}).join('')+'</div>'};
var envio=function(t){var f=2000-t;return'<div class="envio"><p>'+(f>0?'Te faltan <b>'+peso(f)+'</b> para el envío gratis.':'Tu envío es gratis.')+'</p><i style="--l:'+Math.min(100,t/20)+'%"></i></div>'};
function pintaC(){var n=C.reduce(function(s,x){return s+x.q},0),t=C.reduce(function(s,x){return s+x.q*P[x.i].p},0);$$('[data-n]').forEach(function(b){b.textContent=n||''});
 var c=$('[data-carro]');c.innerHTML=C.length?envio(t)+filas()+'<div class="cierre"><div><span>Subtotal</span><span>'+peso(t)+'</span></div><a class="boton" href="pagar.html">Ir a pagar</a><a class="enlace" style="text-align:center" href="carrito.html">Ver mi carrito</a></div>':'<div class="vacio"><p>Todavía no hay nada aquí.</p><a class="boton" href="tienda.html">Ver la tienda</a></div>';
 document.dispatchEvent(new CustomEvent('lx:carrito',{detail:{c:C,n:n,t:t}}))}
window.LXC={lista:function(){return C},filas:filas,envio:envio,mini:mini,liga:liga,peso:peso,agrega:agrega,pinta:function(){pintaC()}};
function agrega(i,v){var x=C.filter(function(x){return x.i===i&&x.v===v})[0];x?x.q++:C.push({i:i,v:v,q:1});guarda();$$('.prod.abierto').forEach(function(p){p.classList.remove('abierto')});if(ab)cierra();abrir('carrito')}
document.addEventListener('click',function(e){var b=e.target.closest('button');
 if(!b){if(!e.target.closest('.elige'))$$('.prod.abierto').forEach(function(p){p.classList.remove('abierto')});return}
 if(b.dataset.mas){var v=P[b.dataset.mas].v,pr=b.closest('.prod');if(v.length>1||P[b.dataset.mas].caf){var o=pr.classList.contains('abierto');$$('.prod.abierto').forEach(function(p){p.classList.remove('abierto')});if(!o){pr.classList.add('abierto');$('.elige button',pr).focus({preventScroll:true})}}else agrega(b.dataset.mas,v[0]||'')}
 else if(b.dataset.id)agrega(b.dataset.id,b.dataset.v);
 else if(b.dataset.q&&b.dataset.k){var k=+b.dataset.k;C[k].q+=+b.dataset.q;if(C[k].q<1)C.splice(k,1);guarda()}
 else if(b.dataset.x){C.splice(+b.dataset.x,1);guarda()}
 else if('avisa'in b.dataset){var A=$('#avisame'),kit='kit'in b.dataset,nm=kit?b.dataset.avisa:P[b.dataset.avisa].n;$('[data-que]',A).textContent=nm;$('#av-t').textContent=kit?'Avísame del kit':'Avísame cuando vuelva';$('[data-dice]',A).textContent=kit?'Déjanos tus datos y te escribimos cuando esté listo.':'Déjanos tu correo y te escribimos cuando regrese.';$('[name=tema]',A).value=nm;$('.hecho',A).textContent='';abrir('avisame',b)}});
pintaC();
/* formularios → WhatsApp */
$$('form[data-wa]').forEach(function(f){var R={nombre:function(v){return v.trim().length<2&&'Escribe tu nombre.'},correo:function(v){return!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())&&'Revisa tu correo.'},telefono:function(v){return v.replace(/\D/g,'').length<10&&'Escribe los 10 dígitos de tu teléfono.'},negocio:function(v){return v.trim().length<2&&'Escribe el nombre de tu negocio.'}};
 var N={correo:'Correo',telefono:'Teléfono',instagram:'Instagram',actividad:'Me gusta',negocio:'Negocio',ciudad:'Ciudad',tipo:'Tengo'};
 function rev(i){if(!R[i.name])return true;var m=R[i.name](i.value)||'';i.setAttribute('aria-invalid',!!m);$('#'+i.getAttribute('aria-describedby')).textContent=m;return!m}
 $$('input',f).forEach(function(i){i.addEventListener('input',function(){if(i.getAttribute('aria-invalid')==='true')rev(i)})});
 f.onsubmit=function(e){e.preventDefault();var m=$$('input',f).filter(function(i){return!rev(i)});if(m.length){m[0].focus();return}var d=new FormData(f),t='Hola, Limit-X. Soy '+d.get('nombre').trim()+'. '+f.dataset.wa+(d.get('tema')?' '+d.get('tema')+'.':'');Object.keys(N).forEach(function(k){var v=(d.get(k)||'').trim();if(v)t+='\n'+N[k]+': '+v});window.open(WA+encodeURIComponent(t),'_blank','noopener');$('.hecho',f).textContent='Abrimos WhatsApp con tu mensaje. Solo falta que lo envíes.'}});
/* barra inferior sobre la portada */
var aj=$('.abajo'),he=$('.hero');if(he&&'IntersectionObserver'in window)new IntersectionObserver(function(e){aj.classList.toggle('sobre',e[0].isIntersecting)},{rootMargin:'0px 0px -40px 0px'}).observe(he);else aj.classList.remove('sobre');
})();
