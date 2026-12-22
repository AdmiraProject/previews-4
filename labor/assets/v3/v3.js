(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width: 809px)');
  document.documentElement.classList.add('js');

  /* menus */
  var hd = $('.hd'), dds = $$('.dd'), mb = $('.hd__m'), mn = $('.mn');
  function dd(d, on) { d.classList.toggle('is-open', on); $('button', d).setAttribute('aria-expanded', on); }
  dds.forEach(function (d) {
    var b = $('button', d), tm;
    d.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(tm); dds.forEach(function (x) { dd(x, x === d); }); });
    d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') tm = setTimeout(function () { dd(d, false); }, 140); });
    b.addEventListener('click', function (e) { var on = !d.classList.contains('is-open') || e.pointerType === 'mouse'; dds.forEach(function (x) { dd(x, x === d && on); }); });
    d.addEventListener('focusout', function (e) { if (!d.contains(e.relatedTarget)) dd(d, false); });
    $$('.dd__p a', d).forEach(function (a) { a.addEventListener('click', function () { dd(d, false); }); });
  });
  function menu(on) { hd.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mn.inert = !on; document.documentElement.style.overflow = on ? 'hidden' : ''; }
  mb.addEventListener('click', function () { menu(!hd.classList.contains('is-open')); });
  mn.addEventListener('click', function (e) { if (e.target.closest('a,button')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; dds.forEach(function (d) { if (d.contains(document.activeElement)) $('button', d).focus(); dd(d, false); }); if (hd.classList.contains('is-open')) { menu(false); mb.focus(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) dds.forEach(function (d) { dd(d, false); }); });
  matchMedia('(min-width: 1024px)').addEventListener('change', function () { menu(false); });

  /* run a loop only while its element is on screen */
  function loop(el, ms, step) {
    if (still || !el) return { hold: function () {} }; var id = 0, seen = false, off = false;
    function go() { clearInterval(id); if (seen && !off && !document.hidden) id = setInterval(step, ms); }
    new IntersectionObserver(function (a) { seen = a[a.length - 1].isIntersecting; go(); }, { threshold: .25 }).observe(el);
    document.addEventListener('visibilitychange', go);
    return { hold: function (v) { off = v; go(); } };
  }
  function cycle(list) { var n = list.findIndex(function (x) { return x.classList.contains('on'); }); return function () { list[n].classList.remove('on'); n = (n + 1) % list.length; void list[n].offsetWidth; list[n].classList.add('on'); }; }

  /* tabs: scroll moves them on desktop, taps open them on phones */
  var trk = $('.tb__k'), sts = $('.tb__s'), tbs = $$('.tb__n button'), tps = $$('.tp'), cur = 0;
  tbs.forEach(function (b, i) { b.style.setProperty('--o', i * 2); tps[i].style.setProperty('--o', i * 2 + 1); });
  tps.forEach(function (p) { var s = $$('.sc', p), next = cycle(s); loop($('.pn', p), 4200, function () { if (p.classList.contains('on')) next(); }); });
  function tab(i) { if (i === cur) return; cur = i; tbs.forEach(function (b, n) { b.setAttribute('aria-expanded', n === i); }); tps.forEach(function (p, n) { p.classList.toggle('on', n === i); }); }
  function top0() { return trk.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(sts).top); }
  function toTab(i, smooth) { if (phone.matches) { tab(i); tbs[i].scrollIntoView({ block: 'start', behavior: smooth && !still ? 'smooth' : 'auto' }); return; } var room = trk.offsetHeight - sts.offsetHeight; scrollTo({ top: top0() + room * (i + .5) / tbs.length, behavior: smooth && !still ? 'smooth' : 'instant' }); }
  tbs.forEach(function (b, i) { b.addEventListener('click', function () { toTab(i, true); }); });

  /* process line fills with the scroll */
  var pr = $('.pr__g'), li = $$('.pr__g > li'), tick = false;
  function frame() {
    tick = false;
    if (!phone.matches) { var room = trk.offsetHeight - sts.offsetHeight, p = (scrollY - top0()) / room; if (p > -.6 && p < 1.4) tab(Math.max(0, Math.min(tbs.length - 1, Math.floor(p * tbs.length)))); }
    var r = pr.getBoundingClientRect(), q = Math.max(0, Math.min(1, (innerHeight * .82 - r.top) / (innerHeight * .5)));
    pr.style.setProperty('--p', still ? 1 : q); li.forEach(function (x, n) { x.classList.toggle('is-in', still || (innerWidth < 1200 ? x.getBoundingClientRect().top < innerHeight * .8 : q > n / li.length + .01)); });
    var f = $('.fn__p'), y = f.getBoundingClientRect(); if (!still && y.top < innerHeight && y.bottom > 0) f.style.setProperty('--s', ((innerHeight - y.top) * .06).toFixed(1) + 'deg');
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true }); addEventListener('resize', frame); frame();

  /* testimonials */
  var te = $('.te__c'), fg = $$('figure', te), tn = $$('.te__n button', te), at = 0;
  function say(i) { at = i; fg.forEach(function (f, n) { f.classList.toggle('on', n === i); }); tn.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); }
  var tl = loop(te, 6500, function () { say((at + 1) % fg.length); });
  tn.forEach(function (b, i) { b.addEventListener('click', function () { say(i); tl.hold(true); }); });
  te.addEventListener('pointerenter', function () { tl.hold(true); }); te.addEventListener('pointerleave', function () { tl.hold(false); });

  /* folders and team */
  loop($('.fo'), 2300, cycle($$('.fo__g > div')));
  var ts = $$('.tm__s'); ts[0].classList.add('on'); loop($('.tm'), 2600, cycle(ts));

  /* results and questions */
  var ar = $$('.ac article'); ar.forEach(function (a, i) { var b = $('button', a); b.addEventListener('click', function () { ar.forEach(function (x, n) { x.classList.toggle('on', n === i); $('button', x).setAttribute('aria-expanded', n === i); }); var h = $('.lk', a); if (h) h.focus({ preventScroll: true }); }); });
  $$('.fq__i').forEach(function (q) { var b = $('button', q), a = $('.fq__a', q); b.addEventListener('click', function () { var on = q.classList.toggle('on'); b.setAttribute('aria-expanded', on); a.inert = !on; }); });
  $$('.ft__c').forEach(function (c) { var b = $('button', c); function sync() { b.tabIndex = phone.matches ? 0 : -1; } sync(); phone.addEventListener('change', sync); b.addEventListener('click', function () { if (phone.matches) b.setAttribute('aria-expanded', c.classList.toggle('is-open')); }); });

  /* entrances and clips */
  $$('.rv').forEach(function (e) { e.style.setProperty('--k', [].indexOf.call(e.parentNode.children, e)); });
  if (still || !('IntersectionObserver' in window)) $$('.rv').forEach(function (e) { e.classList.add('is-in'); });
  else { var io = new IntersectionObserver(function (a) { a.forEach(function (x) { if (x.isIntersecting || x.boundingClientRect.top < 0) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(function (e) { io.observe(e); }); }
  var v = $('.vd'); if (v && !still) new IntersectionObserver(function (a) { if (a[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }).observe(v);

  /* links straight to a tab, from the footer or another page */
  function hash(smooth) { var m = /^#tab-(\d)$/.exec(location.hash); if (m && tbs[m[1] - 1]) toTab(m[1] - 1, smooth); }
  addEventListener('hashchange', function () { hash(true); });
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#tab-"]'); if (!a) return; e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); hash(true); });
  if (/^#tab-/.test(location.hash)) { hash(false); addEventListener('load', function () { setTimeout(function () { hash(false); }, 60); }); }
})();
