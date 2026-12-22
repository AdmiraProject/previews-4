(function(){
"use strict";
var d=document,w=window,H=w.HRG,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)"),root=d.documentElement,body=d.body;
var ROOT=new URL(".",d.currentScript.src).href;
var clamp=function(n){return n<0?0:n>1?1:n},mix=function(a,b,p){return a+(b-a)*p};

/* encabezado, barra movil, escena y zona que se apaga */
var hd=$(".hd"),cta=$("#cta"),bar=$(".bar"),stage=$(".stage"),zone=$("#zona"),end=$("#cierre"),hero=$("#inicio"),hcta=$(".hd-cta"),cot=[cta,$("#cierre a.btn")].filter(Boolean);
var borde=body.classList.contains("articulo")?29:60,last=scrollY,shown=true,barOn=true,visto=[];
function setBar(on){if(on===barOn)return;barOn=on;bar.getAnimations().forEach(function(a){a.cancel()});
  if(on){bar.hidden=false;return}
  var a=bar.animate([{opacity:1},{opacity:0}],{duration:calm.matches?1:150,easing:"ease-out"});a.onfinish=function(){if(!barOn)bar.hidden=true}}
function onScroll(){
  if(!hd)return;
  var y=Math.max(0,scrollY),vw=innerWidth,vh=innerHeight;
  hd.classList.toggle("on",y>borde);
  var out=!cta||cta.getBoundingClientRect().bottom<=0;
  if(out)shown=true;else if(y<last)shown=false;
  /* la barra se esconde mientras un boton grande de cotizar esta a la vista; al cargar se ve */
  cot.forEach(function(a,i){var r=a.getBoundingClientRect(),v=r.bottom>0&&r.top<vh;if(visto[i]!==undefined&&v!==visto[i])setBar(!v);visto[i]=v});
  hd.classList.toggle("cta-off",!shown);hcta.inert=!shown;last=y;
  var big=vw>1024;
  if(!zone||!end)return;
  var T=end.getBoundingClientRect().top,p=clamp(((big?.71:vw>767?.6:.45)*vh-T)/(.35*end.offsetHeight));
  var s=zone.style;s.setProperty("--dark",p);s.setProperty("--dim",1-.8*p);
  function rgb(a,b){return"rgb("+a.map(function(n,i){return Math.round(mix(n,b[i],p))})+")"}
  s.setProperty("--zone",rgb([247,247,247],[30,28,59]));s.setProperty("--zone-ink",rgb([74,74,74],[255,255,255]));s.setProperty("--zone-h",rgb([47,37,77],[255,255,255]));
  if(p>=1)zone.classList.add("lit");
}
var tick=false;function ask(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;onScroll()})}}
addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);onScroll();

/* menu */
var side=$("#menu"),burger=$(".burger");
function menu(open){
  if(!side||open===side.classList.contains("in"))return;
  burger.setAttribute("aria-expanded",open);
  if(open){side.hidden=false;side.classList.add("go");side.offsetWidth;side.classList.add("in");$(".x",side).focus({preventScroll:true})}
  else{side.classList.remove("in");setTimeout(function(){if(!side.classList.contains("in"))side.hidden=true},310);burger.focus({preventScroll:true})}
}
if(side){burger.addEventListener("click",function(e){e.stopPropagation();menu(true)});
$(".x",side).addEventListener("click",function(){menu(false)});
d.addEventListener("click",function(e){if(side.classList.contains("in")&&!side.contains(e.target))menu(false)});
side.addEventListener("click",function(e){if(e.target.closest("nav a"))menu(false)})}
d.addEventListener("keydown",function(e){if(e.key==="Escape"){menu(false);sel(false)}});

/* anclas */
d.addEventListener("click",function(e){var a=e.target.closest('a[href^="#"]:not([data-quote]):not(.skip)');if(!a)return;var t=d.getElementById(a.hash.slice(1));if(!t)return;e.preventDefault();
  if(t.classList.contains("card")&&small.matches)toggle(t,true);
  scrollTo({top:t.id==="inicio"?0:t.getBoundingClientRect().top+scrollY-(t.classList.contains("card")?100:parseFloat(getComputedStyle(t).scrollMarginTop)||70),behavior:calm.matches?"auto":"smooth"})});

/* preguntas: tarjetas en escritorio, acordeon en movil */
var small=matchMedia("(max-width:1023px)"),cards=$(".cards");
function toggle(c,on){on=on===undefined?!c.classList.contains("open"):on;c.classList.toggle("open",on);c.setAttribute("aria-expanded",on);$(".fold",c).inert=!on}
function mode(){if(!cards)return;cards.classList.toggle("js-m",small.matches);$$(".card").forEach(function(c){$(".fold",c).inert=small.matches&&!c.classList.contains("open");if(small.matches){c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-expanded",c.classList.contains("open"))}else{c.removeAttribute("tabindex");c.removeAttribute("role");c.removeAttribute("aria-expanded")}})}
mode();small.addEventListener("change",mode);
if(cards)cards.addEventListener("click",function(e){var c=e.target.closest(".card");if(c&&small.matches)toggle(c)});
if(cards)cards.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("card")){e.preventDefault();toggle(e.target)}});

/* pie */
$$(".acc").forEach(function(a){var b=$("button",a),p=$(".bd",a);b.addEventListener("click",function(){var on=!a.classList.contains("open");a.classList.toggle("open",on);b.setAttribute("aria-expanded",on);p.style.height=on?p.scrollHeight+"px":0})});
var sl=$(".sel"),sb=sl&&$("button",sl);function sel(on){if(!sl)return;sl.classList.toggle("open",on);sb.setAttribute("aria-expanded",on)}
if(sl)sb.addEventListener("click",function(e){e.stopPropagation();sel(!sl.classList.contains("open"))});d.addEventListener("click",function(){sel(false)});

/* cifras */
if("IntersectionObserver"in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var n=e.target;H.countUp(n,+n.dataset.n,{prefix:n.dataset.pre||""})})},{threshold:.6});$$(".num[data-n]").forEach(function(n){n.style.display="inline-block";n.style.minWidth=n.offsetWidth+"px";io.observe(n)})}

/* escena: el abuelo lanza a su nieta; curvas [alto,izquierda] cada 33.3 ms por lanzamiento */
var CURVA=[[740,235,692,238,621,245,562,258,506,273,457,288,414,303,374,320,334,340,297,358,264,373,237,388,215,400,197,405,182,405,170,405,162,405,157,405,155,403,155,400,158,397,165,392,175,387,188,382,205,378,228,372,256,367,290,362,338,360,404,357,495,352,593,342,661,335,683,338,690,340,700,343,713,345,730,342,750,335,773,325,795,315,815,310,782,290,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,270,740,268,740,265,740,265,740,265,743,265,745,265],[717,262,656,260,596,260,543,265,496,273,455,278,417,283,382,288,349,285,319,283,292,285,270,285,250,285,232,288,220,293,210,295,200,298,195,303,192,305,190,308,193,310,198,310,205,310,215,313,230,315,250,315,276,315,310,315,361,315,429,315,519,312,604,310,643,310,655,310,668,305,685,297,708,292,733,290,758,290,783,290,805,293,779,277,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,260,745,257,745,255,745,252,748,247,750,245,750,242],[722,235,665,225,605,215,552,207,507,205,462,202,421,200,385,200,347,200,315,203,287,205,262,205,242,208,227,205,212,203,200,210,192,220,187,230,185,243,185,258,188,270,195,283,205,298,215,310,230,320,253,328,281,333,319,338,369,343,434,348,524,350,604,350,643,353,655,352,668,342,685,330,706,320,731,310,758,302,784,300,806,300,778,271,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,245,745,242,745,240,748,237,750,235,750,235,740,235]];
var ART={"kid1":{"src":"kid-1.svg","w":466},"kid2":{"src":"kid-2.svg","w":466},"abuelo":{"src":"abuelo.svg","w":425}};
if(stage)(function(){
var cv=$("#escena"),cx=cv.getContext("2d"),falta=0,t0=0,W=0,HH=0,k=1,ox=0,oy=0,rig={},all=[],NS="http://www.w3.org/2000/svg";
/* Cada figura es un svg con grupos (cabeza, brazos, piernas...) y su punto de giro.
   Se separa en trozos, cada trozo se rasteriza una vez por tamano y en cada cuadro solo se giran. */
function parts(n,txt){
  var svg=new DOMParser().parseFromString(txt,"image/svg+xml").documentElement,vb=svg.getAttribute("viewBox").split(/[\s,]+/).map(Number),A=ART[n],s=A.w/vb[2],R={segs:[],piv:{},vb:vb,s:s};
  var host=d.createElement("div");host.style.cssText="position:absolute;width:0;height:0;overflow:hidden;visibility:hidden";host.appendChild(d.importNode(svg,true));body.appendChild(host);var live=host.firstChild;
  var defs="";[].forEach.call(live.children,function(c){if(/^(defs|style|clipPath)$/i.test(c.tagName))defs+=new XMLSerializer().serializeToString(c)});
  var root=live.cloneNode(false);root.removeAttribute("width");root.removeAttribute("height");
  function wrap(node,html){for(var e=node;e&&e!==live;e=e.parentNode){var c=e.cloneNode(false);c.removeAttribute("id");c.removeAttribute("data-pivot");c.innerHTML="";var o=new XMLSerializer().serializeToString(c);html=/\/>$/.test(o)?o.replace(/\/>$/,">")+html+"</"+c.tagName+">":o.replace(/<\/[^>]+>$/,html+"$&")}return html}
  function walk(node,chain){var buf="",x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    function cut(){if(buf){R.segs.push({chain:chain,svg:wrap(node,buf),b:[x0-6,y0-6,x1-x0+12,y1-y0+12]})}buf="";x0=y0=1e9;x1=y1=-1e9}
    [].forEach.call(node.children,function(c){
      if(/^(defs|style|clipPath|title|desc)$/i.test(c.tagName))return;
      var pv=c.getAttribute("data-pivot");
      if(pv||c.querySelector("[data-pivot]")){cut();if(pv)R.piv[c.id]=pv.split(/[\s,]+/).map(Number);walk(c,pv?chain.concat(c.id):chain);return}
      var b=c.getBBox();if(b.width||b.height){var m=(c.transform.baseVal.consolidate()||{matrix:live.createSVGMatrix()}).matrix;[[0,0],[1,0],[0,1],[1,1]].forEach(function(e){var X=b.x+e[0]*b.width,Y=b.y+e[1]*b.height,u=m.a*X+m.c*Y+m.e,v=m.b*X+m.d*Y+m.f;x0=Math.min(x0,u);y0=Math.min(y0,v);x1=Math.max(x1,u);y1=Math.max(y1,v)})}buf+=new XMLSerializer().serializeToString(c)});
    cut()}
  walk(live,[]);
  R.segs.forEach(function(g){var r=root.cloneNode(false),b=g.b;r.setAttribute("viewBox",b.join(" "));r.setAttribute("width",b[2]*s);r.setAttribute("height",b[3]*s);r.innerHTML="";var o=new XMLSerializer().serializeToString(r).replace(/\/>$/,"></svg>").replace(/<\/svg>$/,defs+g.svg+"</svg>");g.w=b[2]*s;g.h=b[3]*s;g.i=new Image;falta++;g.i.onload=function(){all.push(g);ras(g);if(calm.matches)draw(700);else if(!--falta&&Object.keys(rig).length===Object.keys(ART).length&&!t0){t0=performance.now();cv.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease-out"})}};g.i.src=URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))});
  host.remove();rig[n]=R}
function ras(g){var q=Math.min(2,devicePixelRatio||1)*k,c=d.createElement("canvas");c.width=Math.ceil(g.w*q);c.height=Math.ceil(g.h*q);c.getContext("2d").drawImage(g.i,0,0,c.width,c.height);g.c=c}
function load(n,f){fetch(ROOT+"../assets/v2/hero/"+f).then(function(r){return r.text()}).then(function(t){parts(n,t)}).catch(function(){})}
for(var a in ART)load(a,ART[a].src);
/* encuadre: el abuelo queda siempre a la vista y la nieta salta a un lado del titulo y del boton, sin taparlos.
   suelo = borde inferior del lienzo; ox = donde empieza la pareja; alto = cuanto sube el salto (1 = completo) */
var alto=[1,1,1];
function encuadre(){var vw=innerWidth,y0=stage.getBoundingClientRect().top,big=vw>1024,lado=(vw-560)/2,B=HH-(big?50:0);
  function pie(s){var e=$(s);return e?e.getBoundingClientRect().bottom-y0:0}
  if(big){k=Math.max(.9,Math.min(1.2,vw/1600));ox=Math.max(10,lado-20-(vw>1700?510:450)*k)-205*k}
  else{k=vw>767?.72:.5;ox=vw/2-480*k}
  oy=B-1340*k;
  /* el primer lanzamiento es el mas ancho: cada uno sube solo hasta donde no toca texto ni boton */
  alto=[760,665,665].map(function(r){var x=ox+r*k,tope=!big||x>vw/2-125?pie(".from")+12:x>lado?pie(".hero .p")+14:0;return Math.max(.1,Math.min(big?.62:.4,clamp((oy+735*k-tope)/k/590)))})}
function size(){var r=Math.min(2,devicePixelRatio||1);W=stage.clientWidth;HH=stage.clientHeight;cv.width=W*r;cv.height=HH*r;encuadre();cx.setTransform(r*k,0,0,r*k,r*ox,r*oy);all.forEach(ras);if(calm.matches)draw(700)}
/* x,y: donde cae el punto (ax,ay) del dibujo; pose: grados por grupo; solo: filtro de grupos */
function put(n,x,y,ax,ay,rot,pose,solo){var R=rig[n];if(!R)return;R.segs.forEach(function(g){
  if(!g.c||solo&&!solo(g.chain))return;cx.save();cx.translate(x,y);cx.rotate((rot||0)*Math.PI/180);cx.scale(R.s,R.s);cx.translate(-ax,-ay);
  var ch=/^braid/.test(g.chain[0])?["head"].concat(g.chain):g.chain;
  ch.forEach(function(id){var a=pose&&pose[id],p=R.piv[id];if(!a||!p)return;cx.translate(p[0],p[1]);cx.rotate(a*Math.PI/180);cx.translate(-p[0],-p[1])});
  cx.drawImage(g.c,g.b[0],g.b[1],g.b[2],g.b[3]);cx.restore()})}

/* i = cuadro del lanzamiento (0 a 66, 33.33 ms cada uno). Cada pista: [cuadro,valor,...] con paso suave */
function pista(t,i){for(var n=2;n<t.length&&t[n]<i;n+=2);if(i<=t[0])return t[1];if(n>=t.length)return t[t.length-1];var x=clamp((i-t[n-2])/(t[n]-t[n-2]));x=x*x*(3-2*x);return mix(t[n-1],t[n+1],x)}
function pose(o,i){var r={};for(var a in o)r[a]=pista(o[a],i);return r}
/* 0 estirada, 1 y 2 sentada en el aire; en brazos y en el abrazo comparten postura */
var LEJOS=[
 {"leg-l":[9.5,-38,15,-28,27,-6,36,-4,41,-14,53,-38],"leg-r":[9.5,20,15,14,27,0,36,2,41,8,53,20],"leg-l-low":[9.5,14,15,10,27,4,41,8,53,14],"leg-r-low":[9.5,-10,27,0,41,-8,53,-10],"arm-l":[9.5,-14,16,4,26,22,40,16,47,10,53,-14],"arm-r":[9.5,14,16,2,26,8,40,0,53,14],"arm-l-fore":[9.5,18,16,8,26,0,53,18],"arm-r-fore":[9.5,-20,16,-8,26,0,53,-20]},
 {"leg-l":[9.5,14,16,20,24,-4,34,-12,42,4,53,14],"leg-r":[9.5,10,16,-4,24,-12,34,-6,42,4,53,10],"leg-l-low":[9.5,8,24,-6,42,6],"leg-r-low":[9.5,6,24,-8,42,4],"arm-l":[9.5,-14,18,6,28,18,42,14,53,-14],"arm-r":[9.5,14,18,4,28,-4,42,0,53,14],"arm-l-fore":[9.5,18,18,6,28,0,53,18],"arm-r-fore":[9.5,-20,18,-6,28,0,53,-20]},
 {"leg-l":[9.5,14,16,4,24,-15,34,-10,42,4,53,14],"leg-r":[9.5,10,16,-10,24,-16,34,-9,42,4,53,10],"leg-l-low":[9.5,8,20,-10,30,4,42,6],"leg-r-low":[9.5,6,20,-10,30,2,42,4],"arm-l":[9.5,-14,16,-20,26,-6,36,18,42,14,53,-14],"arm-r":[9.5,14,18,8,28,4,42,0,53,14],"arm-l-fore":[9.5,18,18,10,28,-4,53,18],"arm-r-fore":[9.5,-20,18,-10,28,0,53,-20]}];
/* brazos del abuelo: 0 cargando, 1 arriba */
var SUBE=[9.5,0,14,1,39,1,43,.72,47,.16,50,-.06,54,0],MIRA=[9.5,0,15,7,38,5,44,-2,49,-9,54,0];
function draw(ms){
  cx.clearRect(-2000,-2000,6000,6000);
  var P=2255.6,n=Math.floor(ms/P),tn=((n%3)+3)%3,c=CURVA[tn],f=(ms-n*P)/33.33,i=Math.min(66,Math.floor(f)),z=i===41||i===42?0:Math.min(1,f-i);
  if(ms<-P){tn=0;c=CURVA[0];i=0;f=z=0}
  function at(q,o){q=Math.max(0,Math.min(66,q));return c[q*2+o]}
  var alza=mix(at(i,0),at(i+1,0),z),top=748-(748-alza)*(alza<748?alto[tn]:1),left=mix(at(i,1),at(i+1,1),z),up=clamp((745-alza)/400),vel=(at(i+2,0)-at(i-2,0))/4;
  /* kid1 va estirada; la 2 recoge las piernas en el aire y al caer en brazos */
  /* g: cuadro contado desde que empieza a tomar impulso */
  var g=f+9.5,estira=g<13||g>=52.5||tn===0&&g<40,quien=estira?"kid1":"kid2",abre=tn>0&&f>.5&&g<(tn===1?34:32.5),cara=abre?"kid1":"kid2",o=pose(LEJOS[estira?0:tn||1],g);
  var pelo=Math.max(-9,Math.min(24,vel*.9)),bamb=Math.sin(f*.55)*2*up;o["braid-l"]=pelo+bamb;o["braid-r"]=-pelo+bamb;o.head=pista([9.5,-3,15,-7,26,-2,40,5,49,2,54,-3],g);
  var giro=pista([[9.5,0,16,-3,28,5,40,2,53,0],[9.5,0,18,-4,30,-8,42,0],[9.5,0,16,-6,28,-14,40,-4,46,0]][tn],g),x=left+mix(165,141,up),y=top+mix(97,136-[50,28,21][tn],up);
  var u=pista(SUBE,g),b={"arm-far":71*u,"arm-far-fore":-78*u,"arm-near":63*u,"arm-near-fore":-57*u,head:pista(MIRA,g)};
  function ab(solo){put("abuelo",366,775,240,150,0,b,solo)}
  ab(function(h){return/^(arm-far|body)/.test(h[0])});
  put(quien,x,y,530,430,giro,o,function(h){return h[0]!=="head"||cara===quien});
  if(cara!==quien){var p=rig[quien]&&rig[quien].piv.head,q=rig[cara]&&rig[cara].piv.head;if(p&&q)put(cara,x,y,530+q[0]-p[0],430,giro,o,function(h){return h[0]==="head"})}
  ab(function(h){return!/^(arm-far|body)/.test(h[0])});
}
/* la primera vuelta arranca con la nieta ya en el aire y acorta la espera; desde 1.4 s el ciclo corre a su ritmo normal */
function reloj(u){return u<1000?600+u*.6:u<1400?1200+(u-1000)*3.215:2486+u-1400}
var near=true;new IntersectionObserver(function(e){near=e[0].isIntersecting}).observe(stage);
size();addEventListener("resize",size);if(d.fonts)d.fonts.ready.then(size);addEventListener("load",size);
if(calm.matches)draw(700);else(function loop(){if(t0&&near&&!d.hidden)draw(reloj(performance.now()-t0));requestAnimationFrame(loop)})();
})();

function el(h){var t=d.createElement("template");t.innerHTML=h.trim();return t.content.firstChild}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ventana de contacto: valida y arma el mensaje HRG.lead(); aqui no se envia ni se guarda nada */
var ld,back,quote="";
function campo(n,l,a){return'<div class="c"><label for="ld-'+n+'">'+l+'</label><input id="ld-'+n+'" name="'+n+'" '+a+' aria-describedby="ld-e-'+n+'"><p class="e" id="ld-e-'+n+'"></p></div>'}
function build(){
  ld=el('<div class="lead" hidden><div class="ld" role="dialog" aria-modal="true" aria-labelledby="ld-t"><button class="x" type="button" aria-label="Cerrar"><svg width="20" height="20" viewBox="0 0 20 20" stroke="#4a4a4a" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m3 3 14 14M17 3 3 17"/></svg></button><h2 id="ld-t" tabindex="-1"></h2><p class="s"></p><form novalidate>'+campo("nombre","Nombre",'autocomplete="name"')+campo("correo","Correo",'type="email" inputmode="email" autocomplete="email"')+campo("telefono","Teléfono",'type="tel" inputmode="tel" autocomplete="tel"')+'<button class="btn" type="submit">Continuar por WhatsApp</button><p class="n">Al continuar aceptas el <a href="'+ROOT+'aviso-de-privacidad/" target="_blank" rel="noopener">aviso de privacidad</a>.</p></form><a class="w" target="_blank" rel="noopener" hidden>Abrir WhatsApp</a></div></div>');
  body.appendChild(ld);$(".x",ld).addEventListener("click",close);
  ld.addEventListener("pointerdown",function(e){if(e.target===ld){e.preventDefault();close()}});
  ld.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.stopPropagation();close();return}
    if(e.key!=="Tab")return;var f=$$("button,input,a[href]",ld).filter(function(n){return n.offsetParent}),a=f[0],z=f[f.length-1],o=d.activeElement;
    if(e.shiftKey&&(o===a||f.indexOf(o)<0)){e.preventDefault();z.focus()}else if(!e.shiftKey&&o===z){e.preventDefault();a.focus()}});
  $("form",ld).addEventListener("submit",function(e){e.preventDefault();var f=e.target,k=["nombre","correo","telefono"],r=H.lead({nombre:f.nombre.value,correo:f.correo.value,telefono:f.telefono.value,cotizacion:quote}),mal=null;
    k.forEach(function(n){var m=r.errores[n]||"";$("#ld-e-"+n).textContent=m;f[n].setAttribute("aria-invalid",!!m);if(m&&!mal)mal=f[n]});
    if(!r.ok){mal.focus();return}
    w.open(r.url,"_blank","noopener");
    f.hidden=true;$("#ld-t").textContent="¡Listo, "+f.nombre.value.trim().split(/\s+/)[0]+"!";$(".s",ld).textContent="Envía el mensaje en WhatsApp y un asesor de HRG Seguros te responderá. Si no se abrió, usa este enlace.";
    var a=$(".w",ld);a.href=r.url;a.hidden=false;$("#ld-t").focus()});
}
function open(from,q,s){
  if(!ld)build();back=from;quote=q||"";$("form",ld).hidden=false;$(".w",ld).hidden=true;
  $("#ld-t").textContent="Cotiza tu seguro de vida";$(".s",ld).textContent=s||"Déjanos tus datos y seguimos por WhatsApp.";
  $$(".e",ld).forEach(function(n){n.textContent=""});$$("input",ld).forEach(function(n){n.removeAttribute("aria-invalid")});
  ld.hidden=false;ld.scrollTop=0;ld.offsetWidth;ld.classList.add("in");var gap=innerWidth-root.clientWidth;body.classList.add("lock");if(gap)body.style.paddingRight=gap+"px";$("input",ld).focus({preventScroll:true})}
function close(){ld.classList.remove("in");body.classList.remove("lock");body.style.paddingRight="";setTimeout(function(){if(!ld.classList.contains("in"))ld.hidden=true},310);if(back)back.focus({preventScroll:true})}
d.addEventListener("click",function(e){var b=e.target.closest("[data-quote]");if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
  var s=+b.dataset.suma,t=s?"Suma asegurada: "+H.whole(s):"";if(side&&side.contains(b)){menu(false);b=burger}
  open(b,t,t)});

/* calculadora de cotizar/: una pregunta a la vez, sin pedir datos de contacto */
var st={dia:"",mes:"",anio:"",edad:null,sexo:null,fuma:null,suma:1000000,funerarios:false},box,step,prev=0;
/* pagina completa: <div class="qz pg"><div class="col1" data-cotizador></div></div> */
var full=$("[data-cotizador]");
var STEPS=["sexo","edad","fuma","suma","listo"];
function q(){return H.quote({edad:st.edad,sexo:st.sexo,fuma:st.fuma,suma:st.suma,funerarios:st.funerarios})}
function go(s){step=s;box.innerHTML='<div class="st">'+V[s]()+"</div>";var f=$("[data-f]",box)||$(".say",box);if(f){if(!f.matches("input,button"))f.tabIndex=-1;f.focus({preventScroll:true})}if(s==="suma"){prev=0;price()}d.dispatchEvent(new CustomEvent("cotizador:paso",{detail:{paso:s,n:STEPS.indexOf(s)}}))}
function sig(){go(STEPS[STEPS.indexOf(step)+1])}
function bk(){var i=STEPS.indexOf(step);return i?'<button type="button" class="bk" data-back>Regresar</button>':""}
function op(k,l,v){return'<button type="button" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(String(st[k])===String(v))+'">'+l+"</button>"}
function fe(n,l,m){return'<input class="in" '+(n==="dia"?"data-f ":"")+'name="'+n+'" aria-label="'+l+'" placeholder="'+l+'" inputmode="numeric" maxlength="'+m+'" autocomplete="bday-'+{dia:"day",mes:"month",anio:"year"}[n]+'" aria-describedby="er" value="'+st[n]+'">'}
function pago(r){return"al día, "+r.yearText+" al año.<br>Un solo pago al año, con cargo a tu tarjeta."}
function price(){var r=q();if(!r.ok)return;H.countUp($("[data-price]",box),r.daily,{prefix:"$",dec:2,ms:600,from:prev});prev=r.daily;$("[data-year]",box).innerHTML=pago(r)}
var V={
edad:function(){return'<form novalidate><div class="f" role="group" aria-label="¿Cuál es tu fecha de nacimiento?">¿Cuál es tu fecha de nacimiento?<div class="fn">'+fe("dia","Día",2)+fe("mes","Mes",2)+fe("anio","Año",4)+'</div></div><div class="er" id="er" role="alert"></div><button class="btn" type="submit">Continuar</button>'+bk()+"</form>"},
sexo:function(){return'<div class="say">'+"¡Hola!\n\nVamos a cotizar tu seguro de vida en línea. ¿Cuál es tu sexo?\n(Lo usamos solo para calcular tu precio)"+'</div><div class="op">'+op("sexo","Mujer","Mujer")+op("sexo","Hombre","Hombre")+"</div>"+(bk()&&'<div style="margin-top:20px"><button type="button" class="bk" style="margin:0" data-back>Regresar</button></div>')},
fuma:function(){return'<div class="say">¿Fumas?</div><div class="op">'+op("fuma","No","false")+op("fuma","Sí","true")+'</div><div style="margin-top:20px"><button type="button" class="bk" style="margin:0" data-back>Regresar</button></div>'},
suma:function(){return'<div class="hi">¿Cuánto quieres dejarle a tu familia?</div><div class="op ln">'+op("suma","$1,000,000",1e6)+op("suma","$2,000,000",2e6)+op("suma","$3,000,000",3e6)+'</div><div class="hi" style="margin-top:32px">¿Agregas $100,000 para gastos funerarios?</div><div class="op ln">'+op("funerarios","No","false")+op("funerarios","Sí","true")+'</div><div class="pr"><b data-price>$0.00</b><span data-year></span></div><button class="btn" type="button" data-next>Continuar</button>'+bk()+(q().sinInvalidez?'<div class="note">A partir de los 56 años el seguro no incluye invalidez total y permanente.</div>':"")},
listo:function(){var r=q(),c="Suma asegurada: "+r.sumaText+(st.funerarios?", con gastos funerarios":"")+". Precio: "+r.dailyText+" al día, "+r.yearText+" al año",b=function(x,i,t){return'<button type="button" data-lead="'+esc(i+c)+'"'+x+">"+t+"</button>"};
  return'<div class="say hi">¡Listo! Qué gusto que pienses en los tuyos.</div><div>Tu seguro de vida por '+r.sumaText+(st.funerarios?", con gastos funerarios":"")+'</div><div class="pr"><b>'+r.dailyText+"</b><span>"+pago(r)+"</span></div>"+b(' class="btn"',"","Quiero contratar")+'<div class="op ln fin">'+b("","Tengo dudas sobre esta cotización. ","Tengo dudas")+'<a href="'+H.calendly+'" target="_blank" rel="noopener">Agendar llamada</a></div><div class="note">Tu cotización es individual. '+b(' class="en"',"Quiero una cotización familiar. Esta es la mía. ","Quiero una cotización familiar")+'</div><div class="note">Precio de referencia, sujeto a evaluación y aceptación de la aseguradora.'+(r.sinInvalidez?" A partir de los 56 años el seguro no incluye invalidez total y permanente.":"")+"</div>"}
};
function fail(m,i){$("#er",box).textContent=m;$$(".in",box).forEach(function(n){n.setAttribute("aria-invalid",i==="fecha"||n===i)});if(i==="fecha")i=$(".in",box);if(i)i.focus()}
d.addEventListener("click",function(e){
  if(!box||!box.contains(e.target))return;var b=e.target.closest("button");if(!b)return;
  if(b.dataset.lead){var r=q();return open(b,b.dataset.lead,"Tu seguro de vida por "+r.sumaText+", "+r.dailyText+" al día.")}
  if("back"in b.dataset)return go(STEPS[STEPS.indexOf(step)-1]);
  if("next"in b.dataset)return go("listo");
  if(b.dataset.k){var v=b.dataset.v,key=b.dataset.k;st[key]=v==="true"?true:v==="false"?false:key==="suma"?+v:v;
    if(step==="suma"){$$('[data-k="'+key+'"]',box).forEach(function(n){n.setAttribute("aria-pressed",n===b)});price()}else sig()}
});
/* la fecha acepta solo numeros y pasa sola al siguiente campo */
d.addEventListener("input",function(e){var n=e.target;if(!box||!n.closest(".fn"))return;var v=n.value.replace(/\D/g,"");if(v!==n.value)n.value=v;st[n.name]=v;if(v.length===n.maxLength&&n.nextElementSibling&&n.selectionStart===v.length){n.nextElementSibling.focus();n.nextElementSibling.select()}});
d.addEventListener("keydown",function(e){var n=e.target;if(e.key==="Backspace"&&box&&n.closest&&n.closest(".fn")&&!n.value&&n.previousElementSibling){e.preventDefault();n.previousElementSibling.focus()}});
d.addEventListener("submit",function(e){if(!box||!box.contains(e.target))return;e.preventDefault();var f=e.target;
  if(step==="edad"){["dia","mes","anio"].forEach(function(k){st[k]=f[k].value.trim()});var a=H.edadDe(st.anio+"-"+("0"+st.mes).slice(-2)+"-"+("0"+st.dia).slice(-2));if(!(a>=0))return fail("Revisa tu fecha de nacimiento.","fecha");if(a<18||a>70)return fail("El seguro de vida se cotiza en línea de 18 a 70 años.","fecha");st.edad=a;return sig()}
});
if(full){box=full;var m=/[?&]suma=(\d+)/.exec(location.search);if(m&&H.data.sumas.indexOf(+m[1])>=0)st.suma=+m[1];d.addEventListener("cotizador:ir",function(){go(STEPS[0])});go(STEPS[0])}
})();
