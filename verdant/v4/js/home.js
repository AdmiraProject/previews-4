/* Inicio, version 4 */
(function(){
var d=document,V=window.V4,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))},clamp=V.clamp;
var in2=function(t){return 1-Math.pow(1-t,3)},ou2=function(t){return t*t*t};
/* 1 video ligado al desplazamiento: sigue la rueda con .22s de suavidad */
var s=$('.h1'),v=$('.h1-v video'),W=$$('.h1-w p'),cue=$('.cue'),T=[[-1,.39],[.4,.73],[.75,9]],p=0;
if(s&&!V.calm){
 var tall=matchMedia('(max-aspect-ratio:3/4)').matches,save=navigator.connection&&navigator.connection.saveData;
 if(!save){v.src=v.getAttribute(tall?'data-v2':'data-v1');v.load();var prime=function(){var q=v.play();q&&q.then(function(){v.pause()}).catch(function(){})};v.addEventListener('loadeddata',prime,{once:true})}
 var set=function(e,o,y){e.style.opacity=o;e.style.transform=y?'translateY('+y+'px)':'none';e.style.visibility=o<.01?'hidden':'visible'};
 V.tick(function(y,h,dt){var r=s.getBoundingClientRect();if(r.bottom<-200)return;var t=clamp(-r.top/(r.height-h),0,1);p=V.lag(p,t,.22,dt);
  if(v.duration&&!v.seeking){var q=p*(v.duration-.04);if(Math.abs(v.currentTime-q)>.018)v.currentTime=q}
  W.forEach(function(e,i){var a=T[i][0],b=T[i][1],o=1,yy=0;if(p<a){o=0;yy=40}else if(p<a+.08){var k=in2((p-a)/.08);o=k;yy=40*(1-k)}else if(p>b){o=0;yy=-40}else if(p>b-.08){var j=ou2((p-b+.08)/.08);o=1-j;yy=-40*j}set(e,o,yy)});
  cue.style.opacity=1-clamp((p-.03)/.05,0,1)})}
/* 3 y 9 tiras: de 8% a -8% mientras cruzan la pantalla */
if(!V.calm)$$('.stp-r').forEach(function(r){var b=r.parentElement;V.tick(function(y,h){var q=b.getBoundingClientRect();if(!q.height)return;if(q.bottom<0||q.top>h)return;var t=(h-q.top)/(h+q.height);r.style.transform='translateX('+(8-16*t)+'%)'})});
/* 6 ubicacion */
var ub=$('.ub');if(ub){var im=$$('.ub-b>*'),b=$$('.ub-l button'),bx=$$('.ub-t>div'),cur=0;var go=function(i){if(i===cur)return;cur=i;im.forEach(function(e,k){e.classList.toggle('on',k===i)});b.forEach(function(e,k){e.classList.toggle('on',k===i);e.setAttribute('aria-pressed',k===i)});bx.forEach(function(e,k){e.hidden=k!==i;e.classList.toggle('pf',k===i);$$('.sw,.rv',e).forEach(function(x){x.classList.add('in')})})};
 b.forEach(function(e,i){['mouseenter','focus','click'].forEach(function(n){e.addEventListener(n,function(){go(i)})})})}
/* testimonios */
var ts=$('.ts');if(ts){var tl=$('.ts-l',ts),paso=function(k){tl.scrollBy({left:k*(tl.children[1].offsetLeft-tl.children[0].offsetLeft),behavior:V.calm?'instant':'smooth'})};$('[data-prev]',ts).addEventListener('click',function(){paso(-1)});$('[data-next]',ts).addEventListener('click',function(){paso(1)})}
/* 8 palabras: la primera entra con la seccion; cada linea empieza a salir cuando la siguiente ya va a la mitad, asi siempre hay texto */
var wd=$('.wd');if(wd&&!V.calm){var l=$$('.wd-l>*',wd),q=0,P=3,E=1.4,tot=(l.length-1)*P+E;
 V.tick(function(y,h,dt){var r=wd.getBoundingClientRect();if(r.bottom<0||r.top>h)return;q=V.lag(q,clamp(-r.top/(r.height-h),0,1),.3,dt);var t=q*tot,en=clamp((h-r.top)/(h*.45),0,1);
  l.forEach(function(e,i){var o=i?clamp((t-i*P+E)/E,0,1):en,s=i<l.length-1?clamp((t-(i+1)*P+E/2)/E,0,1):0;e.style.opacity=o*(1-s);e.style.transform='translateY('+(50*(1-o)-50*s)+'px)'})})}
})();
