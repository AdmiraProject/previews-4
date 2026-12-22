(function(){var c=document.querySelector(".vid");if(!c)return;var v=c.querySelector("video"),b=c.querySelector("button");
b.addEventListener("click",function(){c.classList.add("on");v.controls=true;v.play();v.focus()});
v.addEventListener("ended",function(){c.classList.remove("on");v.controls=false;v.load()})})();
/* entrada: el boton del encabezado baja y la barra movil aparece */
(function(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var c=document.querySelector(".hd-cta"),b=document.querySelector(".bar");
if(c){c.style.transition="none";c.style.transform="translateY(-100px)"}
if(b){b.style.opacity="0"}
requestAnimationFrame(function(){requestAnimationFrame(function(){if(c){c.style.transition="";c.offsetWidth;c.style.transform=""}if(b){b.style.transition="opacity .15s linear";b.offsetWidth;b.style.opacity=""}})})})();
