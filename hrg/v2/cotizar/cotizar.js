(function(){
"use strict";
var d=document,$=function(s,c){return(c||d).querySelector(s)},calm=matchMedia("(prefers-reduced-motion: reduce)"),box=$("[data-cotizador]"),run=0;
/* la pregunta se escribe sola y luego entran las respuestas */
function escribe(det){var id=++run,st=$(".st",box),say=st.firstElementChild,form=null;ed.disabled=!det.n;
  if(say.tagName==="FORM"){form=say;say=$(".f",form)}
  st.classList.add("t");var txt=say.firstChild,full=txt.nodeValue||"";
  if(!txt||txt.nodeType!==3||calm.matches){st.classList.add("ok");return}
  var pad=d.createElement("span"),cur=d.createElement("span"),ph=d.createElement("span");ph.className="ph";ph.textContent=full;cur.className="cur";cur.setAttribute("aria-hidden","true");
  pad.className="esc";pad.setAttribute("aria-hidden","true");txt.replaceWith(ph,pad);var t0=0,esp=det.n?120:700;
  (function f(t){if(id!==run)return;t0=t0||t||0;var k=Math.min(full.length,Math.floor(Math.max(0,(t||0)-t0-esp)*.16));pad.textContent=full.slice(0,k);pad.appendChild(cur);
    if(k<full.length)requestAnimationFrame(f);else{cur.remove();setTimeout(function(){if(id===run)st.classList.add("ok")},90)}})(0)}
var mb=$(".cz-m"),menu=$(".cz-menu"),ed=$(".cz-e");
function abre(v){menu.hidden=!v;mb.setAttribute("aria-expanded",v)}
mb.addEventListener("click",function(e){e.stopPropagation();abre(menu.hidden)});$(".cz-x").addEventListener("click",function(){abre(false);mb.focus()});
d.addEventListener("click",function(e){if(!menu.contains(e.target))abre(false)});d.addEventListener("keydown",function(e){if(e.key==="Escape")abre(false)});
ed.addEventListener("click",function(){abre(false);d.dispatchEvent(new Event("cotizador:ir"))});
d.addEventListener("cotizador:paso",function(e){escribe(e.detail)});escribe({n:0});
})();
