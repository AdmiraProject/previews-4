/* Plano compacto: tocar un lote, ver su ficha y agendar. No cambia la direccion de la pagina. */
VD.ready(function(){document.querySelectorAll('.lt').forEach(function(root){
var $=function(s,c){return(c||root).querySelector(s)},map=$('.lt-m'),box=$('.lt-p'),n=$('[data-lt-n]'),all=$('[data-lt-all]'),SM=matchMedia('(max-width:767px)'),ST='<svg class="st" aria-hidden="true"><rect pathLength="1"/></svg>';
var free=VD.lots.filter(function(l){return l.st==='d'}).length,sel=null,only='';
var opt={contain:!SM.matches},plan=VD.plano(map,opt),stage=$('.vd-stage',map);
SM.addEventListener('change',function(){opt.contain=!SM.matches});
var hint=document.createElement('span');hint.className='lt-t';hint.textContent=matchMedia('(pointer:coarse)').matches?'Toca un lote o arrastra el plano':'Elige un lote en el plano';stage.appendChild(hint);
stage.addEventListener('pointerdown',function(){hint.classList.add('out')});
var NOTE='<p class="note">Datos de muestra. Confirma la disponibilidad con un asesor.</p>';
var dl=function(a){return'<dl class="dlb">'+a.map(function(x){return'<div><dt class="lab">'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'};
var btn=function(t,a){return'<button type="button" class="btn btn--sm btn--fill" '+a+'>'+ST+'<span>'+t+'</span></button>'};
/* recorte del plano alrededor del lote, en 16:9 */
function crop(l){var s=VD.thumb(l,48),v=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),h=v[3],w=h*16/9,x=Math.max(0,Math.min(VLOTS.w-w,l.cx-w/2));return s.replace(/viewBox="[^"]+"/,'viewBox="'+[x,v[1],w,h].map(function(k){return k.toFixed(1)}).join(' ')+'" preserveAspectRatio="xMidYMid slice"')}
function draw(){var l=sel;
 box.innerHTML='<div class="pf">'+(l?'<div class="m r169">'+crop(l)+'<span class="ref">Imagen de referencia</span></div><h3>Lote '+l.n+'</h3><p class="lt-s"><i class="dot is-'+l.st+'"></i>'+VD.estatus[l.st]+'</p>'+dl([['Sección',l.sec],['Superficie',l.m2+' m²']])+NOTE+'<div class="btns">'+(l.st==='n'?btn('Ver disponibles','data-lt-d'):btn('Agenda tu visita','data-visita="'+l.n+'"'))+'</div>'
 :'<h3>Cuatro secciones</h3>'+dl([['Superficie','160 a 300 m²'],['Disponibles',free]])+NOTE)+'</div>';
 if(all)all.href='disponibilidad.html'+(l?'?lote='+l.n:'')}
function show(v){only=v;root.querySelectorAll('[data-lt]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lt===v)});plan.filter(v?{st:v}:{});n.textContent=free;if(!sel)draw()}
map.addEventListener('vd:select',function(e){sel=e.detail;hint.classList.add('out');draw();
 if(sel&&SM.matches){var r=box.getBoundingClientRect();if(r.top>innerHeight*.3)scrollBy({top:r.top-innerHeight*.22,behavior:V4.calm?'instant':'smooth'})}});
root.addEventListener('click',function(e){var b=e.target.closest('[data-lt]');if(b)show(b.dataset.lt);else if(e.target.closest('[data-lt-d]')){plan.reset();show('d')}});
/* los enlaces "Ver lotes disponibles" de la misma pagina llegan con el filtro puesto */
document.addEventListener('click',function(e){if(e.target.closest('a[href="#lotes"]'))show('d')});
draw()})});
