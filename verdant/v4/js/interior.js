/* Paginas interiores: enlace activo en la navegacion fija */
/* las imagenes con cortina se piden antes de entrar en pantalla */
(function(){if(!window.IntersectionObserver)return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);[].forEach.call(e.target.querySelectorAll('img'),function(i){i.loading='eager'})})},{rootMargin:'150% 0px'});[].forEach.call(document.querySelectorAll('.clip'),function(c){o.observe(c.parentElement)})})();
(function(){var n=document.querySelector('.subnav');if(!n||!window.V4)return;
var l=[].slice.call(n.querySelectorAll('a[href^="#"]')),t=l.map(function(a){return document.getElementById(a.hash.slice(1))}),cur=-1,box=n.querySelector('.wrap');
V4.tick(function(y,v){var k=-1;for(var i=0;i<t.length;i++)if(t[i]&&t[i].getBoundingClientRect().top<v*.45)k=i;if(k===cur)return;cur=k;
 l.forEach(function(a,i){a.classList.toggle('on',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
 if(k>-1&&box.scrollWidth>box.clientWidth)box.scrollTo({left:l[k].offsetLeft-24,behavior:V4.calm?'instant':'smooth'})});
})();
/* recorrido: escenas del proyecto terminado. Imagenes en 16:9; [x, y, destino, texto] por punto */
if(window.VD)VD.ready(function(){var r=document.getElementById('tour');if(!r)return;VD.tour(r,{scenes:[
{id:'aereo',t:'Vista aérea',img:'r-aerea',k:'r',c:[.45,.7],z:1.15,hs:[[.19,.55,'acceso','Ir al acceso'],[.27,.42,'calle','Calles interiores'],[.36,.59,'club','Casa club'],[.44,.70,'alberca','Alberca']]},
{id:'acceso',t:'Acceso',img:'r-acceso',k:'r',c:[.45,.6],z:1.15,hs:[[.465,.53,'calle','Entrar a Verdant'],[.12,.40,'aereo','Volver a la vista aérea']]},
{id:'calle',t:'Calles interiores',img:'r-calle',k:'r',c:[.45,.6],z:1.15,hs:[[.67,.63,'club','Seguir a la casa club'],[.22,.55,'jardin','Ver una idea de casa'],[.56,.77,'acceso','Volver al acceso']]},
{id:'club',t:'Casa club',img:'r-club',k:'r',c:[.5,.6],z:1.15,hs:[[.475,.60,'alberca','Pasar a la alberca'],[.75,.60,'gimnasio','Ir al gimnasio'],[.60,.79,'calle','Volver a la calle']]},
{id:'alberca',t:'Alberca y terraza',img:'r-club-alberca',k:'r',c:[.5,.6],z:1.15,hs:[[.42,.57,'club','Volver a la casa club'],[.80,.58,'gimnasio','Ir al gimnasio']]},
{id:'gimnasio',t:'Gimnasio',img:'r-gimnasio',k:'r',c:[.5,.5],z:1.12,hs:[[.72,.50,'alberca','Salir a la alberca'],[.55,.73,'club','Volver a la casa club']]},
{id:'jardin',t:'Idea de casa: jardín',img:'r-jardin',k:'r',c:[.5,.6],z:1.15,hs:[[.50,.64,'sala','Entrar a la sala'],[.24,.70,'calle','Volver a la calle']]},
{id:'sala',t:'Idea de casa: sala',img:'r-sala',k:'r',c:[.5,.6],z:1.12,hs:[[.51,.70,'jardin','Salir al jardín'],[.15,.62,'calle','Volver a la calle']]}]})});
