/* Verdant Residencial, v2: smooth scroll, pinned scenes, reveals, lists, menu and form. */
(function(){'use strict';
var D=document,W=window,H=D.documentElement,B=D.body,RM=H.classList.contains('rm');
var $=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var cl=function(v,a,b){return v<a?a:v>b?b:v},p01=function(v,a,b){return cl((v-a)/(b-a),0,1)};
var io=function(t){return t<.5?2*t*t:1-2*(1-t)*(1-t)},out=function(t){return 1-(1-t)*(1-t)},mix=function(a,b,t){return a+(b-a)*t};
var vw=0,vh=0,rem=16;
/* text: split into words or letters, keep the plain text for assistive tech */
function split(el,chars){if(el._s)return;el._s=1;var n=0,h=el.innerHTML.trim().split(/<br\s*\/?>/i),t=el.textContent.replace(/\s+/g,' ').trim();if(h.length>1)t=h.join(' ').replace(/\s+/g,' ');
 var tag=/^H[1-6]$/.test(el.tagName);if(tag)el.setAttribute('aria-label',t);
 var inner=h.map(function(l){var tmp=D.createElement('i');tmp.innerHTML=l;return tmp.textContent.trim().split(/\s+/).map(function(w){if(!chars)return'<span class="u" style="--i:'+(n)+';--d:'+((n++)*.05).toFixed(3)+'s">'+w+'</span>';
  return'<span class="wd">'+w.split('').map(function(c){return'<span class="u" style="--i:'+n+';--d:'+((n++)*(chars===2?.1:.05)).toFixed(3)+'s">'+c+'</span>'}).join('')+'</span>'}).join(' ')}).join('<br>');
 el.style.setProperty('--nn',n);el.innerHTML=tag?'<span aria-hidden="true">'+inner+'</span>':'<span class="vis" aria-hidden="true">'+inner+'</span><span class="vd-sr sr">'+t+'</span>';}
$$('[data-w],[data-w2],[data-wd]').forEach(function(e){split(e,0)});$$('[data-c],[data-ch],[data-rl],[data-h1],[data-hh]').forEach(function(e){split(e,1)});$$('[data-k]').forEach(function(e){split(e,2)});

/* wheel smoothing, native everywhere else */
var S={t:W.scrollY,c:W.scrollY,on:0};
function locked(){return B.classList.contains('noscroll')||H.classList.contains('noscroll')||!!$('dialog[open]')||getComputedStyle(B).overflowY==='hidden'}
function canScroll(n,dy){for(;n&&n!==B&&n.nodeType===1;n=n.parentNode){var o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1&&(dy<0?n.scrollTop>0:n.scrollTop+n.clientHeight<n.scrollHeight-1))return true}return false}
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches)W.addEventListener('wheel',function(e){
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||locked()||canScroll(e.target,e.deltaY))return;
 e.preventDefault();var d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?vh:1);if(!S.on){S.c=S.t=W.scrollY;S.on=1}S.t=cl(S.t+d,0,H.scrollHeight-vh);},{passive:false});
function smooth(dt){if(!S.on)return;if(Math.abs(W.scrollY-S.c)>3)
 {S.on=0;return}S.c=mix(S.c,S.t,1-Math.exp(-dt*10));if(Math.abs(S.t-S.c)<.5){S.c=S.t;S.on=0}W.scrollTo(0,S.c);S.c=S.on?S.c:W.scrollY}

/* scrubbed scenes. Each returns a function(y) */
var scenes=[],off=function(el){return el.getBoundingClientRect().top+W.scrollY};
function on(el,c,v){if(el&&el.classList.contains(c)!==v)el.classList.toggle(c,v)}
var E1='M612.99 748.06 C612.99 533.04 612.99 318.02 612.99 103 612.99 53.84 568.66 17.65 522.63 29.22 446.94 48.25 371.24 67.27 295.54 86.29 274.23 91.65 256.36 106.64 246.85 127.14 167 290.27 87.14 453.39 7.28 616.51 -13.39 661.08 11.88 713.94 58.59 723.81 214.15 756.69 369.7 789.57 525.25 822.44 570.58 832.02 612.99 796.07 612.99 748.06z';
var E2='M536.07 261.24 C545.01 352.26 553.95 443.27 562.89 534.27 564.22 547.86 553.21 559.5 539.51 558.98 372.78 552.65 206.05 546.31 39.32 539.96 27.48 539.51 18 530.03 17.58 518.24 11.72 353.29 5.87 188.33 .01 23.35 -.58 6.32 17.26 -5.17 32.61 2.35 196.26 82.65 359.91 162.95 523.55 243.22 530.57 246.67 535.3 253.48 536.07 261.24z';
var nums=function(d){return d.replace(/[MCz]/g,' ').trim().split(/[\s,]+/).map(Number)},path=function(a){return'M'+a[0]+' '+a[1]+'C'+a.slice(2).join(' ')+'z'};
function numbers(sec,ps){$$('.pg em',sec).forEach(function(e,i){var a=i?ps[i-1]:1,b=i<ps.length?ps[i]:0,o=a*(1-b),y=i&&a<1?(1-a):-b;e.style.opacity=o;e.style.transform='translateY('+(y).toFixed(3)+'rem)';e.style.filter=o>.99?'none':'blur('+((1-o)*4).toFixed(2)+'px)'})}
$$('[data-intro]').forEach(function(s){if(RM)return;var w=$('[data-mw]',s),c=['#c1','#c2'].map(function(q){return $(q+' path',s)}),a=c.map(function(e){return nums(e.getAttribute('d'))}),b=[nums(E1),nums(E2)],A=$$('.mA',s),Bi=$$('.mB',s),pg=$('[data-pg]',s),ip=$('[data-ip]',s),sc=$$('.in-c',s),last=-1,top,h,F1=$('.in-1',s),F2=$('.in-2',s),FX=[20,27,35,35];
 // vertex order of the closing shapes follows the opening ones
 scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight-vh},run:function(y){if(!s.offsetParent&&!s.offsetHeight)return;var q=(y-top)/h,e=vh/h;
  on(sc[0],'on',q>=-.12&&q<.29);on(sc[1],'on',q>=.4&&q<.68);on(sc[2],'on',q>=.72);
  var i=io(p01(q,-.14,.02)),o=io(p01(q,.64,.75)),m=p01(q,.22,.46),k=i*(1-o),x=vw>1120?-Math.min(vw-2*rem*4,117.5*rem-8*rem)/2*io(m):0;
  w.style.opacity=k;w.style.filter=k>.995?'none':'blur('+(4*(1-k)).toFixed(2)+'px)';w.style.transform='translateX('+x.toFixed(2)+'px) scale('+mix(1.1,1,k).toFixed(4)+')';
  var z=io(m),B1=vw>1120,R=function(e,l,t,wd,hh){e.style.cssText='left:'+l.toFixed(1)+'px;top:'+t.toFixed(1)+'px;right:auto;bottom:auto;width:'+wd.toFixed(1)+'px;height:'+hh.toFixed(1)+'px'},ww=w.clientWidth,h1,w1,r1,t1,h2,w2,b2,l2,X=vw>1440;
  if(B1){h1=mix(vh,20*rem,z);w1=mix((X?37.5:25.75)*rem,(X?FX[0]:15)*rem,z);r1=mix(0,.1666*ww,z);t1=mix(0,.14*vh,z);h2=mix(27*rem,26.188*rem,z);w2=mix((X?20.5:14)*rem,26.375*rem,z);b2=mix(6.25*rem,.2*vh,z);l2=mix(-2.5*rem,0,z);if(X){h1=mix(vh,FX[1]*rem,z);h2=mix(27*rem,FX[2]*rem,z);w2=mix(20.5*rem,FX[3]*rem,z)}}
  else{h1=mix(.5,.35,z)*vh;w1=mix(25.75*rem,.3*vh,z);r1=mix(-2.5*rem,0,z);t1=mix(.5*vh-2.5*rem,.05*vh,z);h2=mix(27*rem,.42*vh,z);w2=mix(14*rem,.42*vh,z);b2=mix(2.5*rem,.55*vh,z);l2=mix(0,-.02*vh,z)}
  R(F1,ww-r1-w1,t1,w1,h1);R(F2,l2,vh-b2-h2,w2,h2);
  
  if(m!==last){last=m;c.forEach(function(e,j){e.setAttribute('d',path(a[j].map(function(v,z){return mix(v,b[j][z],m).toFixed(2)})))});A.forEach(function(e){e.style.opacity=(1-m)*(1-m)});Bi.forEach(function(e){e.style.opacity=1-(1-m)*(1-m)})}
  pg.style.transform='scaleX('+cl(q,0,1)+')';numbers(s,[io(p01(q,.3,.42)),io(p01(q,.66,.76))]);
  ip.style.transform='translateY('+(io(p01(q,1,1+e))*10*rem).toFixed(1)+'px)'}})});
$$('[data-introm]').forEach(function(s){if(RM)return;var top,h,q5=[1,2,3,4,5].map(function(i){return $('.im-'+i,s)}),pg=$('[data-pg]',s);
 scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight-vh},run:function(y){if(!s.offsetHeight)return;var q=(y-top)/h,k=q<-.12?-1:cl(Math.floor(q*5),0,4);q5.forEach(function(e,i){on(e,'on',i===k)});pg.style.transform='scaleX('+cl(q,0,1)+')';numbers(s,[.2,.4,.6,.8].map(function(v){return io(p01(q,v-.02,v+.02))}))}})});
$$('[data-film]').forEach(function(s){var bg=$('.fl-bg',s),v=$('.fl-v video,.fl-v img',s),top,h;scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight},run:function(y){if(RM)return;if(!s._g&&y+vh*.9>=top){s._g=1;s.classList.add('go')}var p=p01(y+vh,top,top+h+vh);if(p<=0||p>=1)return;bg.style.transform='translateY('+(mix(-10,10,io(p))*rem).toFixed(1)+'px)';if(v)v.style.transform='translateX(-50%) translateY('+(mix(0,10,p)*rem).toFixed(1)+'px)'}})});
$$('.op,.ar-s,.av,.pl').forEach(function(s){var px=$('.op-px',s),v=s.classList.contains('av')?$('.av-i video,.av-i img',s):null,img=$('.av-i',s),top,h,th=s.classList.contains('av')?.85:.88;scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight},run:function(y){if(RM)return;if(!s._g&&y+vh*th>=top){s._g=1;s.classList.add('go')}var p=p01(y+vh,top,top+h+vh);if(p<=0||p>=1)return;if(px&&vw>600)px.style.transform='translateY('+(mix(-5.6,5.6,p)*rem).toFixed(1)+'px)';if(v)v.style.transform='translateY('+(mix(-10,10,io(p))*rem).toFixed(1)+'px)'}})});
$$('[data-raices]').forEach(function(s){var ks=$$('[data-rk]',s),top,h;scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight},run:function(y){if(RM||!s.offsetHeight)return;if(!s._g&&y+vh*.95>=top){s._g=1;s.classList.add('go')}var p=out(p01(y+vh,top,top+h+vh)),t='translateY('+(mix(-10,5,p)*rem).toFixed(1)+'px)';ks.forEach(function(e){e.style.transform=t})}})});
$$('[data-raicesm]').forEach(function(s){var st=$('.ra-s',s),r=[3,2,1].map(function(i){return $('.rz-'+i,s)}),t=$('.rz-t',s),pg=$('[data-pg]',s),top,h;scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight-vh},run:function(y){if(RM||!s.offsetHeight)return;if(!s._g&&y+vh*.6>=top){s._g=1;s.classList.add('go')}var q=(y-top)/h;[-.12,.08,.24].forEach(function(v,i){on(r[i],'on',q>=v)});on(st,'fin',q>=.56);on(t,'on',q>=.58);pg.style.transform='scaleX('+cl(q,0,1)+')';numbers(s,[io(p01(q,.16,.24)),io(p01(q,.52,.6))])}})});
$$('[data-ho]').forEach(function(s){var x=$('[data-hx]',s),im=$('img',x),u=$$('[data-hh] .u',s),h2=$('.hero',s),a=$('.ho-a',s),b=$('.ho-b',s),n=$$('.nu',s),top,L,d,F=1.2;if(RM)return;
 scenes.push({el:s,size:function(){d=Math.max(0,vh*3020/844-vw);s.style.height=(vh+F*d)+'px';top=off(s);L=F*d},run:function(y){if(y+vh<top||y>top+L+vh)return;var q=(y-top)/L,c=1-io(p01(y,top-vh,top-vh*.3)),m=mix(p01(q,0,.97),io(p01(q,0,.97)),.5);a.style.transform=b.style.transform='scaleX('+c.toFixed(4)+')';x.style.transform='translate3d('+(-d*m).toFixed(1)+'px,0,0)';
  h2.style.transform='translateX('+(-m*vw*.1).toFixed(1)+'px)';u.forEach(function(e,i){var f=i/u.length,ii=p01(y,top-vh*.8+f*vh*.3,top-vh*.6+f*vh*.3),o=p01(q,.45+f*.36,.55+f*.36),k=ii*(1-o);e.style.opacity=k.toFixed(3);e.style.filter=k>.99?'none':'blur('+((1-k)*6).toFixed(1)+'px)'});
  [['-50%','50%',-10],['-50%','50%',-20],['-50%','-50%',-30]].forEach(function(t,i){if(n[i])n[i].style.transform='translate(calc('+t[0]+' + '+(t[2]*m).toFixed(2)+'%),'+t[1]+')'})}})});
$$('[data-ft]').forEach(function(s){$$('.fe',s).forEach(function(e,i){e.style.setProperty('--i',i)});var top,h,pie=$('[data-pie]',s);scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight},run:function(y){if(!s._g&&y+vh*.85>=top){s._g=1;s.classList.add('go')}}})});
var hero=$('[data-hero]');

/* inner pages: first picture, shaped pictures and pinned slides */
$$('[data-hi]').forEach(function(s){var b=$('.hi-bg',s),h;scenes.push({el:s,size:function(){h=s.offsetHeight},run:function(y){if(RM||y>h+50)return;b.style.transform='translateY('+(io(p01(y,0,h))*(s.classList.contains('hi-faq')?8:20)*rem).toFixed(1)+'px)'}})});
$$('[data-es]').forEach(function(s){var m=$$('[data-px]',s).map(function(e){return[$('img',e)].concat(e.dataset.px.split(',').map(Number))}),top,h;scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight},run:function(y){if(RM)return;if(!s._g&&y+vh*.8>=top){s._g=1;s.classList.add('go')}var p=p01(y+vh,top,top+h+vh);m.forEach(function(e){e[0].style.transform=vw>600?'translateY('+(mix(e[1],e[2],p)/1.2*1).toFixed(2)+'%)':'none'})}})});
$$('[data-pr]').forEach(function(s){var g=$$('.pr-g',s),t=$$('.pt-b',s),n=$$('.pr-n',s),em=$$('.pg em',s),bar=$('[data-pg]',s),z=$$('.pr-z',s),box=$('.pr-b',s),u=$('.pr-u',s),o=$('.pr-o',s),cur=0,top,h,N=g.length;
 function go(i){if(i===cur)return;var f=i>cur;on(g[cur],'iz',f);on(g[i],'iz',!f);g[i].offsetWidth;[g,t,n,em].forEach(function(l){l.forEach(function(e,j){on(e,'on',j===i)})});em.forEach(function(e,j){on(e,'pas',j<i)});t.forEach(function(e,j){e.setAttribute('aria-pressed',j===i)});cur=i;s.style.setProperty('--a',i)}
 function open(v){on(box,'open',v);o.setAttribute('aria-expanded',v);o.setAttribute('aria-label',v?'Cerrar opciones':'Ver opciones');t.forEach(function(e,j){e.tabIndex=vw<=1120&&(v||j===cur)?0:-1})}
 on(em[0],'on',true);o.addEventListener('click',function(){open(!box.classList.contains('open'))});t.forEach(function(e,i){e.addEventListener('click',function(){if(vw>1120)return;if(!box.classList.contains('open')){open(true);return}go(i);open(false)})});open(false);
 scenes.push({el:s,size:function(){top=off(s);h=s.offsetHeight-vh;s.style.setProperty('--ih',t[0].offsetHeight+'px');s.style.setProperty('--uh',u.scrollHeight+'px')},run:function(y){if(!s._g&&y+vh*.7>=top){s._g=1;s.classList.add('go')}if(vw<=1120){z.forEach(function(e){e.style.transform=vw>600&&!RM?'translateX(-50%) translateY('+mix(-8.33,8.33,p01(y+vh,top,top+s.offsetHeight+vh)).toFixed(2)+'%)':'translateX(-50%)'});return}var q=cl((y-top)/h,0,1);go(Math.min(N-1,Math.floor(q*N)));bar.style.transform='scaleX('+q+')';if(!RM)z.forEach(function(e){e.style.transform='translateX(-50%) translateY('+mix(-8.33,8.33,q).toFixed(2)+'%)'})}})});

/* text blocks that open once */
var see=$$('[data-ch],[data-wd]');if(RM||!W.IntersectionObserver)see.forEach(function(e){e.classList.add('see')});else{var ob=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('see');ob.unobserve(x.target)}})},{rootMargin:'0px 0px -2% 0px'});see.forEach(function(e){ob.observe(e)})}

function measure(){vw=H.clientWidth;vh=W.innerHeight;rem=parseFloat(getComputedStyle(H).fontSize)||16;scenes.forEach(function(s){s.size()});scenes.forEach(function(s){s.size()});draw(W.scrollY)}
function draw(y){for(var i=0;i<scenes.length;i++)scenes[i].run(y)}
var ly=0,lt=0,hd=$('[data-hd]');function tick(t){smooth(Math.min(.05,(t-lt)/1000));lt=t;var y=W.scrollY;if(y!==ly){if(vw<=1120&&hd&&Math.abs(y-ly)<vh*3&&!hd.classList.contains('open'))on(hd,'up',y>ly&&y>40);else if(vw>1120)on(hd,'up',false);ly=y;draw(y)}requestAnimationFrame(tick)}
var rz;W.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(measure,80)});W.addEventListener('load',measure);if(W.ResizeObserver){var lh=0;new ResizeObserver(function(){if(Math.abs(B.offsetHeight-lh)>1){lh=B.offsetHeight;measure()}}).observe(B)}
measure();requestAnimationFrame(tick);

/* hero film: the page scroll builds the house. Every frame is a key frame, so each step is exact */
(function(){var v=$('[data-hv]');if(!v)return;if(RM){hero.classList.add('col');return}
 var small=matchMedia('(max-width:600px)').matches,cur=0,lt=0,ask=-1;
 v.addEventListener('loadeddata',function(){v.currentTime=.001},{once:true});v.addEventListener('seeked',function(){v.classList.add('on');on(hero,'col',v.currentTime/v.duration>.13)});v.addEventListener('error',function(){v.style.display='none';$('.he-s',hero).style.backgroundImage='url(video/portada'+(small?'-m':'')+'-fin.jpg)';hero.classList.add('col')});
 v.src=small?'video/portada-m.mp4':'video/portada.mp4';
 var kick=function(){var p=v.play();if(p&&p.then)p.then(function(){v.pause()},function(){})};W.addEventListener('touchstart',kick,{once:true,passive:true});
 (function t(n){var dt=Math.min(.05,(n-lt)/1000||0);lt=n;var h=hero.offsetHeight-vh,y=W.scrollY,g=cl(y/(h*.97),0,1);
  if(y<h+vh){cur=Math.abs(g-cur)<.0008?g:mix(cur,g,1-Math.exp(-dt*(S.on?30:12)));
   if(v.readyState>=2&&!v.seeking){var f=Math.round(cur*(v.duration*24-2));if(f!==ask){ask=f;v.currentTime=(f+.5)/24}}}
  requestAnimationFrame(t)})(0);
})();



/* menu */
(function(){var h=$('[data-hd]');if(!h)return;var b=$('[data-menu]',h),t=$('.hd-t',h),bar=$('.hd-bar',h);
 function set(o){h.classList.toggle('open',o);h.classList.remove('up');b.setAttribute('aria-expanded',o);t.textContent=o?'Cerrar':'Menú';b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');if(vw<=600)B.style.overflow=o?'hidden':'';if(o)S.on=0}
 set(false);b.addEventListener('click',function(){set(!h.classList.contains('open'))});D.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus()}});D.addEventListener('click',function(e){if(h.classList.contains('open')&&!h.contains(e.target))set(false)});
 $$('nav a,[data-visita]',h).forEach(function(a){a.addEventListener('click',function(){set(false)})})})();

/* option lists: hover or click changes picture and copy */
$$('[data-op]').forEach(function(s){var its=$$('.it',s),g=$$('.op-g',s),n=$$('.op-n',s),bar=$('.op-bar',s),u=$('.op-u',s),w=$('.op-w',s),o=$('.op-o',s),pb=$('.op-pg b',s),pt=$('.op-pg span',s),im=$('.op-img',s),x0=null,cur=0,k=0;
 function sizes(){if(!its[0])return;var h=its[0].offsetHeight;s.style.setProperty('--ih',h+'px');s.style.setProperty('--uh',u.scrollHeight+'px');mark(cur)}
 function mark(i){var e=its[i];bar.style.setProperty('--bh',e.offsetHeight+'px');bar.style.setProperty('--by',(e.parentNode.offsetTop)+'px')}
 function go(i){if(i===cur)return;g.forEach(function(e,j){e.classList.toggle('out',j===cur&&j!==i);e.classList.toggle('on',j===i)});cur=i;k=0;its.forEach(function(e,j){on(e,'on',j===i);e.setAttribute('aria-pressed',j===i)});n.forEach(function(e,j){on(e,'on',j===i)});s.style.setProperty('--a',i);mark(i);slide(0)}
 function slide(z){var f=$$('figure',g[cur]);k=(z+f.length)%f.length;s.classList.toggle('one',f.length<2);f.forEach(function(e,j){on(e,'on',j===k);on(e,'pre',j<k)});if(pb){pb.style.width=((k+1)/f.length*100)+'%';pt.textContent='0'+(k+1)}}
 function flat(){return vw<=1120}
 its.forEach(function(e,i){e.addEventListener('click',function(){if(flat()&&!w.classList.contains('open')){open(true);return}go(i);if(flat())open(false)});e.addEventListener('mouseenter',function(){if(flat())return;on(u,'hv',true);mark(i)})});u.addEventListener('mouseleave',function(){on(u,'hv',false)});
 function open(v){on(w,'open',v);o.setAttribute('aria-expanded',v);o.setAttribute('aria-label',v?'Cerrar opciones':'Ver opciones')}
 o.addEventListener('click',function(){open(!w.classList.contains('open'))});var P=$('[data-prev]',s),N=$('[data-next]',s);
 if(P){P.addEventListener('click',function(){slide(k-1)});N.addEventListener('click',function(){slide(k+1)});im.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});im.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40)slide(k+(d<0?1:-1))})}slide(0);
 sizes();W.addEventListener('resize',function(){setTimeout(sizes,120)});if(D.fonts)D.fonts.ready.then(sizes)});

/* places around */
$$('[data-ar]').forEach(function(u){var s=u.closest('section'),li=$$('li[data-i]',u),n=$$('.ar-n>div',s),bar=$('.op-bar',u);
 function go(i){li.forEach(function(e,j){on(e,'on',j===i)});n.forEach(function(e,j){on(e,'on',j===i)});on(u,'act',i>=0);var p=i<0?'':li[i].dataset.pin;on($('.ar-v',s),'hot',p==='verdant');$$('.ar-p',s).forEach(function(e){on(e,'hot',!!p&&e.dataset.p===p)});if(i>=0){bar.style.setProperty('--bh',li[i].offsetHeight+'px');bar.style.setProperty('--by',li[i].offsetTop+'px')}}
 li.forEach(function(e,i){['mouseenter','focus','click'].forEach(function(v){e.addEventListener(v,function(){go(i)})})});go(0);(D.fonts&&D.fonts.ready||Promise.resolve()).then(function(){go(li.findIndex(function(e){return e.classList.contains('on')}))})});
$$('[data-car]').forEach(function(c){var s=c.closest('section'),b=$('.ar-g b',s),t=$('.ar-g span',s),a=$$('article',c);function step(){return a[1]?a[1].offsetLeft-a[0].offsetLeft:c.clientWidth}
 function upd(){var i=cl(Math.round(c.scrollLeft/step()),0,a.length-1);if(c.scrollLeft+c.clientWidth>=c.scrollWidth-4)i=a.length-1;b.style.width=((i+1)/a.length*100)+'%';t.textContent='0'+(i+1)}c.addEventListener('scroll',upd,{passive:true});
 var go=function(d){c.scrollBy({left:d*step(),behavior:RM?'auto':'smooth'})};$('[data-cp]',s).onclick=function(){go(-1)};$('[data-cn]',s).onclick=function(){go(1)}});

/* footer form opens a WhatsApp message with the data already written */
$$('[data-form]').forEach(function(f){var er=$('.ft-er',f);f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),n=f.nombre,t=f.tel,o=f.ok,dg=String(d.get('tel')||'').replace(/\D/g,''),bad=!n.value.trim()?[n,'Escribe tu nombre.']:dg.length<10?[t,'Escribe tu WhatsApp a 10 dígitos.']:!o.checked?[o,'Marca la casilla para continuar.']:null;
 [n,t,o].forEach(function(x){x.removeAttribute('aria-invalid')});if(bad){er.textContent=bad[1];er.hidden=false;bad[0].setAttribute('aria-invalid','true');bad[0].focus();return}er.hidden=true;
 var m='Hola, soy '+(n.value.trim()+' '+String(d.get('apellido')||'').trim()).trim()+'. Quiero agendar una visita al showroom de Verdant en Altacia. Mi WhatsApp es '+t.value.trim()+'.';W.open('https://wa.me/524291522866?text='+encodeURIComponent(m),'_blank','noopener')})});

/* questions: one open at a time */
$$('[data-qa]').forEach(function(b,_,all){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';all.forEach(function(e){var v=e===b&&o;e.setAttribute('aria-expanded',v);on(D.getElementById(e.getAttribute('aria-controls')),'on',v)})})});

/* contact form: checks the data and opens WhatsApp with the message written */
$$('[data-contacto]').forEach(function(f){var g=$('.co-g',f),st=$('.co-ok',f),solo=$$('[data-solo]',f),modes=['visita','llamada','informes'];
 function mode(){return f.modo.value}function set(first){g.dataset.m=modes.indexOf(mode());solo.forEach(function(e){var v=e.dataset.solo===mode();if(v&&e.hidden&&!first)e.classList.add('nw');e.hidden=!v})}set(true);$$('[name=modo]',f).forEach(function(r){r.addEventListener('change',function(){set()})});
 function err(e,t){var m=D.getElementById('e-'+e.name);if(t)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');m.textContent=t||''}
 function check(e){var v=e.value.trim(),t='';if(e.name==='nombre'&&!v)t='Escribe tu nombre.';if(e.name==='tel'&&v.replace(/\D/g,'').length<10)t='Escribe tu WhatsApp a 10 dígitos.';if(e.name==='correo'&&mode()==='visita'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))t='Revisa el correo.';if(e.name==='ok'&&!e.checked)t='Marca la casilla para continuar.';err(e,t);return!t}
 var F=[f.nombre,f.correo,f.tel,f.ok];F.forEach(function(e){e.addEventListener(e.type==='checkbox'?'change':'input',function(){if(e.hasAttribute('aria-invalid'))check(e)})});
 f.addEventListener('submit',function(e){e.preventDefault();var bad=F.filter(function(x){return!check(x)});if(bad.length){st.textContent='';bad[0].focus();return}
  var m='Hola, soy '+(f.nombre.value.trim()+' '+f.apellido.value.trim()).trim()+'. ',k=mode();m+=k==='visita'?'Quiero agendar una visita al showroom de Verdant en Altacia.'+(f.fam.checked?' Iré con mi familia.':''):k==='llamada'?'Quiero que me llamen. Horario: '+f.horario.value.toLowerCase()+'.':'Quiero informes de Verdant. Tema: '+f.tema.value.toLowerCase()+'.';
  m+=' Mi WhatsApp es '+f.tel.value.trim()+'.';if(k==='visita'&&f.correo.value.trim())m+=' Mi correo: '+f.correo.value.trim()+'.';if(f.nov.checked)m+=' Quiero recibir los avances de la obra.';
  W.open('https://wa.me/524291522866?text='+encodeURIComponent(m),'_blank','noopener');st.textContent='Abrimos WhatsApp con tu mensaje. Envíalo para terminar.'})});
/* opinions: arrows move one card */
$$('[data-te]').forEach(function(s){var c=$('[data-tc]',s),a=c.children,go=function(d){c.scrollBy({left:d*(a[1].offsetLeft-a[0].offsetLeft),behavior:RM?'auto':'smooth'})};$('[data-tp]',s).onclick=function(){go(-1)};$('[data-tn]',s).onclick=function(){go(1)}});
})();
