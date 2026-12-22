/* Ubicacion: cada punto cambia el mapa */
(function(){var l=document.querySelector('.pl'),m=document.querySelector('.map'),f=m&&m.querySelector('iframe'),g=document.querySelector('[data-gm]');if(!l||!f)return;
l.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.getAttribute('aria-pressed')==='true')return;[].forEach.call(l.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b)});
var q=encodeURIComponent(b.dataset.q),n=f.cloneNode(false);n.src='https://www.google.com/maps?q='+q+'&z=15&hl=es&output=embed';n.title='Mapa: '+b.dataset.n;n.removeAttribute('loading');
/* se reemplaza el marco para no sumar pasos al historial */
m.classList.add('is-off');n.addEventListener('load',function(){m.classList.remove('is-off')});setTimeout(function(){m.classList.remove('is-off')},2500);f.replaceWith(n);f=n;g.href='https://www.google.com/maps/search/?api=1&query='+q})})();
