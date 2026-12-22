(function(){
var d=document,$=function(s){return d.querySelector(s)},quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
var hd=$(".hd"),hero=$(".vh-hero"),clip=$(".clip"),esc=$(".esc"),v=$(".film"),son=$(".son"),A="../../assets/v2/nosotros/";
var alto=innerWidth<768?"film-m":"film";
v.poster=A+alto+".jpg";v.muted=true;
["webm","mp4"].forEach(function(x){var s=d.createElement("source");s.src=A+alto+"."+x;s.type="video/"+x;v.appendChild(s)});
v.load();
function listo(){v.classList.add("ok")}
if(v.readyState>1)listo();else v.addEventListener("loadeddata",listo,{once:true});
setTimeout(listo,2500);
if(quieto){v.autoplay=false;v.loop=false;v.pause()}else{var pr=v.play();if(pr)pr.catch(function(){})}
v.addEventListener("timeupdate",function(){$(".baja").style.opacity=v.duration&&v.duration-v.currentTime<10?1:0});
son.addEventListener("click",function(){v.muted=!v.muted;son.firstElementChild.src=v.muted?son.dataset.mudo:son.dataset.voz;son.setAttribute("aria-label",v.muted?"Activar sonido":"Silenciar");if(v.paused)v.play()});
var t=false;
function mover(){t=false;var y=Math.max(0,scrollY),p=quieto?0:Math.min(1,y/(hero.offsetHeight/2));
clip.style.clipPath="inset("+5*p+"% round "+24*p+"px)";esc.style.transform="scale("+(1-.1*p)+")";v.style.borderRadius=24*p+"px";esc.style.setProperty("--y",y+"px");
var q=y/(hero.offsetHeight/2);hd.style.setProperty("--pn",Math.max(-80,Math.min(0,-80+(q-.2)*400))+"px");hd.classList.toggle("hp",q>=1/3);hd.classList.toggle("ln",y>350)}
addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(mover)}},{passive:true});addEventListener("resize",mover);mover();
/* escudo que gira y se vuelve corazon: 5.88 s */
var g=$(".giro"),ob=$(".ob"),ca=$(".canto"),fa=$(".cara"),co=$(".co"),NS="http://www.w3.org/2000/svg",N=14,ta=[],tb=[];
[0,1].forEach(function(k){for(var i=0;i<N;i++){var u=d.createElementNS(NS,"use");u.setAttribute("href","#esc");u.setAttribute("fill","#e0e0e0");if(!k){u.setAttribute("stroke","#4a4a4a");u.setAttribute("stroke-width","1.3");u.setAttribute("vector-effect","non-scaling-stroke")}ca.appendChild(u);(k?tb:ta).push(u)}});
var E1=[0,30,45,48,51,52,53,53,53,51,49,44,32,15,5,-32,-74,-68,-84],E2=[80,66,58,40,8,-12,-33,-42,-47,-50,-51,-51,-49,-46,-40,-28,-14,-8,0];
var H=[.48,.55,1,.8,.52,.57,.72,.91,.98,1.12,1.05,1.01,.97,.94,.94,.94,.94,.95,.96,.98,1,1.03,1.12,1.08,1.06,1.05,1.02,1.01,1,1,1,1,1,1.01,1.03,1.06,1.17,.92,.6,.5,.65,.48,.76];
function en(a,x){var i=Math.floor(x),f=x-i;return i+1<a.length?a[i]+(a[i+1]-a[i])*f:a[a.length-1]}
function sx(e,s,x){e.setAttribute("transform","translate("+(70+x)+" 0) scale("+s+" 1) translate(-70 0)")}
function pinta(s){var k=s/5.88*84;
if(k>=19&&k<62){ob.style.display="none";co.style.display="";sx(co,en(H,k-19),0);return}
co.style.display="none";ob.style.display="";
var a=(k<19?en(E1,k):en(E2,k-62.5<0?0:k-62.5+0*1))*Math.PI/180,c=Math.max(.04,Math.cos(a)),q=22*Math.sin(a);
for(var i=0;i<N;i++){var x=q/2-q*0+(-q)*(i/(N-1))*-1-q;x=q*(1-i/(N-1))-q/2;sx(ta[i],c,x);sx(tb[i],c,x)}sx(fa,c,-q/2)}
if(quieto)pinta(3);else{var t0=null,ve=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){ve=e[0].isIntersecting}).observe(g);
(function cic(n){if(t0===null)t0=n;if(ve)pinta((((n-t0)/1000)%5.88+5.88)%5.88);requestAnimationFrame(cic)})(performance.now())}
})();
