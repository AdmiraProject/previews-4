/* Avance: la pregunta se abre lista en WhatsApp */
(function(){var f=document.querySelector('[data-ask]');if(!f)return;var i=f.elements.pregunta,p=f.querySelector('p'),t=p.textContent;
f.addEventListener('submit',function(e){e.preventDefault();var v=i.value.trim();if(v.length<3){f.classList.add('bad');i.setAttribute('aria-invalid','true');p.textContent='Escribe tu pregunta para continuar.';i.focus();return}
window.open('https://wa.me/524291522866?text='+encodeURIComponent('Hola, tengo una pregunta sobre la obra de Verdant Residencial: '+v),'_blank','noopener')});
i.addEventListener('input',function(){f.classList.remove('bad');i.removeAttribute('aria-invalid');p.textContent=t})})();
