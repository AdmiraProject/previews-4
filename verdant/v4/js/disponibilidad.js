/* Disponibilidad: filtros, acercamiento por seccion, ficha, tarjetas, enlaces directos
   ?seccion=A &min=160&max=180 &estatus=disponible|apartado|no-disponible &verdes=1 &lote=24 */
VD.ready(function(){
var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var map=$('#mapa'),det=$('#detalle'),form=$('.ds-s'),list=$('.ds-l'),emp=$('.ds-e'),bar=$('.ds-b'),more=$('.js-more'),clr=$('[data-clear]'),ord=$('[name=orden]');
var calm=V4.calm,SM=matchMedia('(max-width:767px)'),ES={disponible:'d',apartado:'a','no-disponible':'n'},SE={d:'disponible',a:'apartado',n:'no-disponible'},ST='<svg class="st" aria-hidden="true"><rect pathLength="1"/></svg>';
var q=new URLSearchParams(location.search),num=function(k){var v=parseInt(q.get(k),10);return v>0?v:null};
var S={sec:/^[A-D]$/i.test(q.get('seccion')||'')?q.get('seccion').toUpperCase():'',min:num('min'),max:num('max'),st:ES[q.get('estatus')]||'',verde:q.get('verdes')==='1',lote:VD.lot(num('lote'))?num('lote'):null};
if(S.lote&&S.sec!==VD.lot(S.lote).sec&&S.sec)S.sec=VD.lot(S.lote).sec;
var opt={contain:!SM.matches},plan=VD.plano(map,opt),stage=$('.vd-stage',map),svg=$('.vd-svg',map),lock=false,shown=0,cur=[];
var step=function(){return SM.matches?8:12};
var hint=d.createElement('span');hint.className='ds-h';hint.textContent='Arrastra el plano o elige una sección';if(SM.matches)stage.appendChild(hint);
stage.addEventListener('pointerdown',function(){hint.classList.add('out')});
function F(){var f={};if(S.sec)f.sec=S.sec;if(S.min)f.min=S.min;if(S.max)f.max=S.max;if(S.st)f.st=S.st;if(S.verde)f.verde=true;return f}
function dirty(){return!!(S.sec||S.min||S.max||S.st||S.verde)}
/* acerca el plano a un grupo de terrenos usando el zoom del propio motor */
function zoom(l,anim){if(!l.length)return;var m=(svg.style.transform.match(/-?[\d.]+(?:e-?\d+)?/g)||[0,0,1]).map(Number),tx=m[0],ty=m[1],k=m[2],b=parseFloat(svg.style.width)/VLOTS.w,W=stage.clientWidth,H=stage.clientHeight;
 var x0=1e9,x1=0,y0=1e9,y1=0;l.forEach(function(o){x0=Math.min(x0,o.x0);x1=Math.max(x1,o.x1);y0=Math.min(y0,o.y0);y1=Math.max(y1,o.y1)});
 var cover=SM.matches,rx=W*.92/((x1-x0)*b),ry=H*.92/((y1-y0)*b),k2=V4.clamp(cover?Math.max(rx,ry*.8):Math.min(rx,ry),1.01,5),r=k2/k;if(Math.abs(r-1)<.001)r=1.002;
 var px=(W/2-(tx+(x0+x1)/2*b*k)*r)/(1-r),py=(H/2-(ty+(y0+y1)/2*b*k)*r)/(1-r),box=stage.getBoundingClientRect(),old=svg.style.transform;
 stage.dispatchEvent(new WheelEvent('wheel',{ctrlKey:true,cancelable:true,deltaY:-Math.log(r)/.01,clientX:px+box.left,clientY:py+box.top}));
 if(anim&&!calm){var to=svg.style.transform;svg.style.transition='none';svg.style.transform=old;svg.getBoundingClientRect();svg.style.transition='transform .7s cubic-bezier(.22,.61,.36,1)';svg.style.transform=to}}
function secLots(){return VD.lots.filter(function(l){return l.sec===S.sec})}
function crop(l,ar,pad){var s=VD.thumb(l,pad||44),b=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),h=b[3],w=h*ar,x=V4.clamp(l.cx-w/2,0,VLOTS.w-w);return s.replace(/viewBox="[^"]+"/,'viewBox="'+[x,b[1],w,h].map(function(v){return v.toFixed(1)}).join(' ')+'" preserveAspectRatio="xMidYMid slice"')}
var st=function(l){return'<i class="dot is-'+l.st+'"></i>'+VD.estatus[l.st]};
var btn=function(t,a,f){return'<button type="button" class="btn btn--sm'+(f?' btn--fill':'')+'" '+a+'>'+ST+'<span>'+t+'</span></button>'};
var tl=function(t,a){return'<button type="button" class="tl" '+a+'><b>'+t+'</b><i aria-hidden="true">→</i></button>'};
var dl=function(a){return'<dl class="dlb">'+a.map(function(x){return'<div><dt class="lab">'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'};
var NOTE='<p class="note">Datos de muestra. Confirma la disponibilidad con un asesor.</p>';
function act(l){return l.st==='n'?btn('Ver parecidos','data-like',1):btn('Agenda tu visita','data-visita="'+l.n+'"',1)}
function detail(){var l=S.lote&&VD.lot(S.lote),h;
 if(l)h='<h3 tabindex="-1">Lote '+l.n+'</h3>'+dl([['Superficie',l.m2+' m²'],['Sección',l.sec],['Estatus',st(l)],['Junto a áreas verdes',l.verde?'Sí':'No']])+NOTE+'<div class="btns">'+act(l)+btn('Compartir','data-share')+'</div>'+tl(S.sec?'Ver toda la sección '+S.sec:'Ver todo el plano','data-none');
 else{var a=S.sec?secLots():VD.lots,m=a.map(function(x){return x.m2}),n=function(k){return a.filter(function(x){return x.st===k}).length};
  h='<h3>'+(S.sec?'Sección '+S.sec:'Todas las secciones')+'</h3>'+dl([['Superficie',Math.min.apply(0,m)+' a '+Math.max.apply(0,m)+' m²'],['Terrenos',a.length],['Disponibles',n('d')],['Junto a áreas verdes',a.filter(function(x){return x.verde}).length]])+NOTE+(S.st==='d'?'':tl('Ver solo disponibles','data-av'))}
 det.innerHTML='<div class="pf">'+h+'</div>';
 bar.hidden=!l;if(l){$('b',bar).textContent='Lote '+l.n;$('.ds-bt span',bar).textContent='Sección '+l.sec+', '+l.m2+' m². '+VD.estatus[l.st];$('div',bar).innerHTML=act(l).replace('Agenda tu visita','Agendar');seen()}
 $$('.card',list).forEach(function(c){c.classList.toggle('is-sel',+c.dataset.n===S.lote)})}
function card(l){return'<li class="card pf'+(l.n===S.lote?' is-sel':'')+'" data-n="'+l.n+'"><button type="button" aria-label="Ver el lote '+l.n+' en el plano, sección '+l.sec+', '+l.m2+' metros cuadrados, '+VD.estatus[l.st].toLowerCase()+'"><div class="m r43 z">'+crop(l,4/3)+'<span class="ref">Imagen de referencia</span></div><div class="lab">'+st(l)+'</div><h3>Lote '+l.n+'</h3><span class="sp">Sección '+l.sec+', '+l.m2+' m²</span></button>'+(l.st==='n'?'':tl('Agenda tu visita','data-visita="'+l.n+'" aria-label="Agenda tu visita para ver el lote '+l.n+'"'))+'</li>'}
function sort(a){var o=ord.value,R={d:0,a:1,n:2};return a.slice().sort(function(x,y){return(o==='menor'?x.m2-y.m2:o==='mayor'?y.m2-x.m2:o==='num'?0:R[x.st]-R[y.st])||x.n-y.n})}
function render(add){var from=add?shown:0;shown=Math.min(cur.length,from+step());var h=cur.slice(from,shown).map(card).join('');if(add)list.insertAdjacentHTML('beforeend',h);else list.innerHTML=h;more.hidden=shown>=cur.length;$('span',more).textContent='Ver más terrenos';emp.hidden=!!cur.length;list.hidden=!cur.length;$('.ds-m .note').hidden=!cur.length;if(add){var f=list.children[from];if(f)$('button',f).focus({preventScroll:true})}}
function url(){var p=new URLSearchParams();if(S.sec)p.set('seccion',S.sec);if(S.min)p.set('min',S.min);if(S.max)p.set('max',S.max);if(S.st)p.set('estatus',SE[S.st]);if(S.verde)p.set('verdes','1');if(S.lote)p.set('lote',S.lote);history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}
function ui(){$$('[data-sec]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sec===S.sec)});var m=form.m2,v=S.min||S.max?(S.min||160)+'-'+(S.max||300):'';$$('[data-x]',m).forEach(function(o){o.remove()});if(v&&!$$('option',m).some(function(o){return o.value===v})){var o=new Option((S.min||160)+' a '+(S.max||300)+' m²',v);o.dataset.x=1;m.add(o)}m.value=v;form.st.value=S.st;form.verde.checked=S.verde;form.lote.value=S.lote||'';
 $('[data-count]').textContent=cur.length;$('[data-count-t]').textContent=cur.length===1?'terreno':'terrenos';clr.hidden=!dirty()}
/* w: 'sec' acerca a la seccion, 'lot' acerca al lote, '' no mueve el plano */
function apply(w,anim){lock=true;if(S.lote&&!VD.match(VD.lot(S.lote),F()))S.lote=null;
 if(!S.sec&&!S.lote&&w)plan.reset();plan.filter(F());
 if(S.lote)plan.select(S.lote,w!=='lot');else{plan.select(null);if(w&&S.sec)zoom(secLots(),anim)}
 lock=false;cur=sort(plan.list());ui();render();detail();url();err('')}
function err(t){var w=form.lote.closest('.fd'),e=$('.err',w);if(e)e.remove();w.classList.toggle('bad',!!t);if(t){form.lote.setAttribute('aria-invalid','true');e=d.createElement('div');e.className='err';e.setAttribute('role','alert');e.textContent=t;w.appendChild(e)}else form.lote.removeAttribute('aria-invalid')}
function pick(n){hint.classList.add('out');S.lote=n;ui();detail();url();err('')}
map.addEventListener('vd:select',function(e){if(lock)return;pick(e.detail?e.detail.n:null)});
$$('[data-sec]').forEach(function(b){b.addEventListener('click',function(){hint.classList.add('out');S.sec=b.dataset.sec;S.lote=null;apply('sec',true)})});
form.m2.addEventListener('change',function(){var v=this.value.split('-');S.min=+v[0]||null;S.max=+v[1]||null;apply('')});
form.st.addEventListener('change',function(){S.st=this.value;apply('')});
form.verde.addEventListener('change',function(){S.verde=this.checked;apply('')});
function find(){var v=form.lote.value.trim(),n=/^\d+$/.test(v)?+v:0;if(!v){if(S.lote){S.lote=null;apply('sec',true)}else err('');return}if(n===S.lote)return;if(!VD.lot(n)){err('Escribe un número del 1 al '+VD.lots.length+'.');return}
 var l=VD.lot(n);if(!VD.match(l,F())){S.min=S.max=null;S.st='';S.verde=false;if(S.sec)S.sec=l.sec}S.lote=n;apply('lot',true)}
form.lote.addEventListener('change',find);form.addEventListener('submit',function(e){e.preventDefault();find();if(S.lote)form.lote.blur()});
function clear(){S.sec='';S.min=S.max=null;S.st='';S.verde=false;S.lote=null;apply('sec',true)}
clr.addEventListener('click',function(){clear();$('[data-sec=""]').focus({preventScroll:true})});$('.js-clear').addEventListener('click',function(){clear();$('#lista').scrollIntoView({behavior:calm?'instant':'smooth'})});
more.addEventListener('click',function(){render(true)});ord.addEventListener('change',function(){cur=sort(plan.list());render()});
function toMap(){var y=map.getBoundingClientRect().top+scrollY-d.querySelector('.hd').offsetHeight-16;scrollTo({top:y,behavior:calm?'instant':'smooth'})}
list.addEventListener('click',function(e){if(e.target.closest('[data-visita]'))return;var c=e.target.closest('.card');if(!c)return;S.lote=+c.dataset.n;lock=true;plan.select(S.lote);lock=false;pick(S.lote);toMap();var h=$('h3',det);if(h)h.focus({preventScroll:true})});
function none(){S.lote=null;apply('sec',true)}
function like(){var l=VD.lot(S.lote);S.lote=null;S.sec=l.sec;S.min=Math.max(160,l.m2-15);S.max=Math.min(300,l.m2+15);S.st='d';S.verde=false;apply('sec',true)}
function share(b){var u=location.href,t='Lote '+S.lote+' en Verdant Residencial',ok=function(){var s=$('span',b);s.textContent='Enlace copiado';setTimeout(function(){s.textContent='Compartir'},2000)};if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('Copia el enlace',u)});else prompt('Copia el enlace',u)}
det.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if('none'in b.dataset)none();if('av'in b.dataset){S.st='d';apply('')}if('like'in b.dataset)like();if('share'in b.dataset)share(b)});
/* barra del telefono: visible mientras la ficha no este en pantalla */
var inV=false;function seen(){bar.classList.toggle('sr',inV);bar.inert=inV}
new IntersectionObserver(function(es){inV=es[0].isIntersecting;seen()},{rootMargin:'-20% 0px -35% 0px'}).observe(det);
bar.addEventListener('click',function(e){if(e.target.closest('.ds-bx'))none();else if(e.target.closest('[data-like]')){like();toMap()}else if(e.target.closest('.ds-bt'))det.scrollIntoView({behavior:calm?'instant':'smooth',block:'center'})});
SM.addEventListener('change',function(){opt.contain=!SM.matches});
var rw=0;new ResizeObserver(function(){var w=stage.clientWidth;if(w===rw)return;rw=w;requestAnimationFrame(function(){if(S.sec&&!S.lote)zoom(secLots(),false)})}).observe(stage);
apply(S.lote?'lot':'sec',false);
});
