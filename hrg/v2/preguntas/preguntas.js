(function(){
"use strict";
var d=document,$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var gs=$$(".ix-d>ul>li"),links=$$(".ix-d a"),ml=$$(".ix-l a"),mb=d.querySelector(".ix-b button"),mt=mb.querySelector("span"),lista=d.querySelector(".ix-l"),h3=$$(".fq-c h3"),h2=$$(".fq-c h2");
/* la caida del boton del encabezado se ve solo una vez */
d.querySelector(".hd-cta").addEventListener("animationend",function(){this.style.animation="none"});
function abre(li,v){li.dataset.active=v;li.querySelector("button").setAttribute("aria-expanded",v)}
gs.forEach(function(li){abre(li,false);li.querySelector("button").addEventListener("click",function(){abre(li,li.dataset.active!=="true")})});
function menu(v){lista.classList.toggle("in",v);mb.parentNode.classList.toggle("in",v);mb.setAttribute("aria-expanded",v)}
mb.parentNode.addEventListener("click",function(e){e.stopPropagation();menu(!lista.classList.contains("in"))});
d.addEventListener("click",function(){menu(false)});d.addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)});
/* tema y pregunta a la vista; el grupo se abre solo y los demas se quedan como estaban */
var actual=null,grupo=null;
function spy(){var a=null,g=h2[0];h3.forEach(function(h){if(h.getBoundingClientRect().top<=140)a=h});h2.forEach(function(h){if(h.getBoundingClientRect().top<=180)g=h});
  if(g!==grupo){grupo=g;ml.forEach(function(x){var s=x.hash==="#"+g.id;x.classList.toggle("active",s);if(s)mt.textContent=x.textContent})}
  if(a===actual)return;actual=a;var hs=a?[a.id]:[];if(a&&a.previousElementSibling&&a.previousElementSibling.tagName==="H2")hs.push(a.previousElementSibling.id);
  links.forEach(function(x){var s=hs.indexOf(x.hash.slice(1))>=0;x.classList.toggle("active",s);if(s){var li=x.closest("[data-g]");if(li.dataset.active!=="true")abre(li,true)}})}
var t=false;addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(function(){t=false;spy()})}},{passive:true});addEventListener("resize",spy);spy();
})();
