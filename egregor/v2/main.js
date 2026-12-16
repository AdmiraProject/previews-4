/* Egregor v2 — interactions (no dependencies) */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mq = window.matchMedia('(max-width: 899px)');

  /* deep links from ads: #para-ti / #for-you open the B2C home, #empresas / #companies the B2B home */
  var seg = $$('.seg-h a, .seg-s a');
  var h = location.hash.replace('#', '');
  if (seg.length >= 2) {
    if ((h === 'para-ti' || h === 'for-you') && !document.body.classList.contains('pg-para')) location.replace(seg[1].href);
    if ((h === 'empresas' || h === 'companies') && !document.body.classList.contains('pg-home')) location.replace(seg[0].href);
  }

  /* nav */
  var hdr = $('#hdr');
  var onScroll = function () { hdr.classList.toggle('stuck', scrollY > 24); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('.burger'), mm = $('#mmenu');
  if (burger) burger.addEventListener('click', function () {
    var open = !mm.classList.contains('open');
    mm.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); mm.setAttribute('aria-hidden', !open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    burger.innerHTML = open ? '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l10 10M14 4 4 14"/></svg>' : '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 5h13M2.5 9h13M2.5 13h13"/></svg>';
  });
  if (mm) mm.addEventListener('click', function (e) { if (e.target.closest('a,button')) { mm.classList.remove('open'); document.documentElement.style.overflow = ''; } });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && mm && mm.classList.contains('open')) burger.click(); });

  /* reveal */
  var root = document.documentElement;
  var revealAll = function () { root.classList.add('rv-all'); root.classList.remove('armed'); $$('.rv').forEach(function (el) { el.classList.add('in'); }); };
  if (!('IntersectionObserver' in window)) { revealAll(); }
  else {
    root.classList.add('rv-on');
    var rvs = $$('.rv, .map, .rsum-g, .ccard, .kal');
    /* in view (minus 8% at the bottom) -> play */
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; var el = e.target;
      requestAnimationFrame(function () { el.classList.add('in'); }); io.unobserve(el); pre.unobserve(el);
    }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    /* within one screen below the fold, once the visitor scrolls -> prime (hidden, ready to animate) */
    var pre = new IntersectionObserver(function (es) { es.forEach(function (e) {
      var el = e.target; if (!e.isIntersecting || el.classList.contains('in')) return;
      if (el.getBoundingClientRect().top > innerHeight * .92) el.classList.add('pre');
    }); }, { rootMargin: '0px 0px 100% 0px', threshold: 0 });
    rvs.forEach(function (el) { io.observe(el); });
    var arm = function () {
      removeEventListener('scroll', arm);
      root.classList.add('armed');
      /* anything already above the fold stays shown; the rest gets primed as it approaches */
      rvs.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); else pre.observe(el); });
    };
    addEventListener('scroll', arm, { passive: true });
    addEventListener('beforeprint', revealAll);
  }

  /* generic slider: translateX on desktop, native scroll on mobile */
  function slider(view, track, prev, next) {
    if (!view || !track) return;
    var i = 0;
    function items() { return $$(':scope > *', track).filter(function (x) { return x.offsetParent !== null; }); }
    function max() {
      var it = items(); if (!it.length) return 0;
      var w = track.scrollWidth, vw = view.clientWidth, gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var step = it[0].offsetWidth + gap, n = 0;
      while (n * step < w - vw - 1 && n < it.length) n++;
      return n;
    }
    function go(n) {
      if (mq.matches) { track.style.transform = ''; return; }
      var it = items(); var m = max(); i = Math.max(0, Math.min(n, m));
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var x = it.length ? Math.min(i * (it[0].offsetWidth + gap), Math.max(0, track.scrollWidth - view.clientWidth)) : 0;
      track.style.transform = 'translateX(' + (-x) + 'px)';
      if (prev) prev.disabled = i === 0; if (next) next.disabled = i >= m;
    }
    if (prev) prev.addEventListener('click', function () { go(i - 1); });
    if (next) next.addEventListener('click', function () { go(i + 1); });
    addEventListener('resize', function () { go(i); });
    go(0);
    return { go: go, reset: function () { go(0); } };
  }

  /* 2 · ten things */
  var ten = $('#ten');
  if (ten) {
    var slides = $$('.ten-slide', ten), bars = $$('.ten-bars button', ten), cur = 0, timer;
    var dur = 6000;
    function show(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === cur); });
      bars.forEach(function (b, k) { b.classList.remove('on'); b.classList.toggle('done', k < cur); });
      void ten.offsetWidth; bars[cur].classList.add('on');
      clearTimeout(timer); timer = setTimeout(function () { if (!ten.classList.contains('paused')) show(cur + 1); else wait(); }, dur);
    }
    function wait() { clearTimeout(timer); timer = setTimeout(function () { if (!ten.classList.contains('paused')) show(cur + 1); else wait(); }, 400); }
    bars.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
    $('.arw.prev', ten).addEventListener('click', function () { show(cur - 1); });
    $('.arw.next', ten).addEventListener('click', function () { show(cur + 1); });
    var go = $('.ten-go', ten); if (go) go.addEventListener('click', function () { show(1); });
    ten.addEventListener('mouseenter', function () { ten.classList.add('paused'); });
    ten.addEventListener('mouseleave', function () { ten.classList.remove('paused'); });
    var started = false;
    new IntersectionObserver(function (es) { if (es[0].isIntersecting && !started) { started = true; show(0); } }, { threshold: .3 }).observe(ten);
  }

  /* 3 · route */
  $$('.route').forEach(function (r) {
    var stops = $$('.stop', r), panes = $$('.rpane', r);
    stops.forEach(function (s, k) { s.addEventListener('click', function () {
      stops.forEach(function (x, j) { x.classList.toggle('on', j === k); });
      panes.forEach(function (p, j) { p.classList.toggle('on', j === k); });
      if (mq.matches) s.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }); });
    panes.forEach(function (p) {
      var tb = $$('.rtabs button', p), ls = $$('.rlist ul', p);
      tb.forEach(function (b, k) { b.addEventListener('click', function () { tb.forEach(function (x, j) { x.classList.toggle('on', j === k); }); ls.forEach(function (u, j) { u.classList.toggle('on', j === k); }); }); });
    });
  });

  /* 4 · programs: chips filter + slider */
  $$('.programs').forEach(function (sec) {
    var view = $('.track-v', sec); if (!view) return;
    var track = $('.track', sec);
    var s = slider(view, track, $('.ph-row .prev', sec), $('.ph-row .next', sec));
    $$('.chip', sec).forEach(function (ch) { ch.addEventListener('click', function () {
      $$('.chip', sec).forEach(function (x) { x.classList.toggle('on', x === ch); });
      var f = ch.dataset.f;
      $$('.pcard', track).forEach(function (card) { card.style.display = (f === 'all' || card.dataset.k === f) ? '' : 'none'; });
      s && s.reset();
    }); });
  });

  /* 5 · outcomes: sticky chapter tabs + per-chapter sliders */
  var ctabs = $$('.ctabs button'), chaps = $$('.chap');
  ctabs.forEach(function (b, k) { b.addEventListener('click', function () {
    var top = chaps[k].getBoundingClientRect().top + scrollY - 64 - 69 - 8;
    scrollTo({ top: top, behavior: 'smooth' });
  }); });
  if (chaps.length) {
    var setTab = function () {
      var y = 64 + 69 + 40, act = 0;
      chaps.forEach(function (ch, k) { if (ch.getBoundingClientRect().top < y + 120) act = k; });
      ctabs.forEach(function (b, k) { b.classList.toggle('on', k === act); });
      if (mq.matches && ctabs[act]) { var bar = ctabs[act].parentNode; bar.scrollTo({ left: ctabs[act].offsetLeft - 16, behavior: 'smooth' }); }
    };
    addEventListener('scroll', setTab, { passive: true });
  }
  chaps.forEach(function (ch) { slider($('.row-v', ch), $('.row', ch), $('.rowh .prev', ch), $('.rowh .next', ch)); });

  /* real footage play buttons */
  $$('[data-video]').forEach(function (b) { b.addEventListener('click', function () {
    var box = b.parentNode, v = $('video', box);
    if (v.paused) { v.muted = false; v.play(); box.classList.add('playing'); } else { v.pause(); box.classList.remove('playing'); }
    v.onclick = function () { v.pause(); box.classList.remove('playing'); };
  }); });

  /* other sliders */
  slider($('.cxo-v'), $('.cxo-t'), $('.cxo .prev'), $('.cxo .next'));
  slider($('.press-v'), $('.press-t'), $('.press-h .prev'), $('.press-h .next'));
  slider($('.ev-v'), $('.ev-t'), $('.ev-h .prev'), $('.ev-h .next'));
  slider($('.coh-o'), $('.coh-t'), $('.coh-v > .prev'), $('.coh-v > .next'));

  /* 10 · coverflow */
  var cf = $('.cf');
  if (cf) {
    var cfi = $$('.cf-i', cf), cc = 0, cap = $('.cf-cap .txt');
    var layout = function () {
      var m = mq.matches, n = cfi.length;
      cfi.forEach(function (el, k) {
        var d = k - cc; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
        var a = Math.abs(d);
        var x = d * (m ? 150 : 250), sc = 1 - a * .07, rot = d * 4, y = a * 18;
        el.style.transform = 'translateX(calc(-50% + ' + x + 'px)) translateY(' + y + 'px) rotate(' + rot + 'deg) scale(' + sc + ')';
        el.style.zIndex = 10 - a; el.style.opacity = a > 2 ? 0 : 1; el.style.filter = a ? 'brightness(.55)' : 'none';
        el.classList.toggle('c', a === 0);
      });
      var c0 = cfi[cc];
      cap.innerHTML = '<small>' + c0.dataset.n + '</small><p>' + c0.dataset.cap + '</p>';
      cap.style.animation = 'none'; void cap.offsetWidth; cap.style.animation = '';
    };
    cfi.forEach(function (el, k) { el.addEventListener('click', function (e) { if (k !== cc) { e.stopPropagation(); e.preventDefault(); cc = k; layout(); } }, true); });
    $('.cf-cap .prev').addEventListener('click', function () { cc = (cc - 1 + cfi.length) % cfi.length; layout(); });
    $('.cf-cap .next').addEventListener('click', function () { cc = (cc + 1) % cfi.length; layout(); });
    addEventListener('resize', layout); layout();
  }

  /* 11 · immersion pager */
  var ig = $('.ig');
  if (ig) {
    var is = $$('.islide', ig), ic = 0, curEl = $('.ipg .cur');
    var showI = function (n) { ic = (n + is.length) % is.length; is.forEach(function (s, k) { s.classList.toggle('on', k === ic); }); curEl.textContent = String(ic + 1).padStart(2, '0'); };
    $('.ipg .prev').addEventListener('click', function () { showI(ic - 1); });
    $('.ipg .next').addEventListener('click', function () { showI(ic + 1); });
  }

  /* 13 · podcast tabs (format only) */
  $$('.ptabs .l button').forEach(function (b, k, all) { b.addEventListener('click', function () { all.forEach(function (x) { x.classList.toggle('on', x === b); }); }); });

  /* 14 · campus tabs + views */
  var cbox = $('.cbox');
  if (cbox) {
    var data = cbox.dataset.campus.split('|').map(function (r) { var p = r.split(';'); return { n: p[0], img: p[1], v: p.slice(2).map(function (x) { var q = x.split('~'); return { n: q[0], img: q[1] }; }) }; });
    var main = $('.cmain img', cbox), lb = $('.cmain .lb b', cbox), em = $('.cside .hd em', cbox), views = $$('.view', cbox), tab = 0;
    var swap = function (src) { main.style.opacity = 0; setTimeout(function () { main.src = src; main.onload = function () { main.style.opacity = 1; }; }, 220); };
    var setView = function (j) { views.forEach(function (v, k) { v.classList.toggle('on', k === j); }); em.textContent = data[tab].v[j].n; swap(data[tab].v[j].img); };
    $$('.cbtabs button', cbox).forEach(function (b, k, all) { b.addEventListener('click', function () {
      tab = k; all.forEach(function (x) { x.classList.toggle('on', x === b); });
      lb.textContent = data[k].n; em.textContent = data[k].v[0].n; swap(data[k].img);
      views.forEach(function (v, j) { $('img', v).src = data[k].v[j].img; $('span', v).textContent = data[k].v[j].n; v.classList.toggle('on', j === 0); });
    }); });
    views.forEach(function (v, j) { v.addEventListener('click', function () { setView(j); }); });
  }

  /* reviews filter */
  var rf = $('.rfil');
  if (rf) $$('.chip', rf).forEach(function (ch) { ch.addEventListener('click', function () {
    $$('.chip', rf).forEach(function (x) { x.classList.toggle('on', x === ch); });
    var f = ch.dataset.f;
    $$('.rvc').forEach(function (c) {
      var show = f === 'all' || c.dataset.p === f || c.dataset.w === f || c.dataset.p === 'all' && f === 'all';
      if (c.classList.contains('img')) show = f === 'all';
      c.classList.toggle('hide', !show);
    });
  }); });

  /* article TOC */
  var toc = $$('.toc a');
  if (toc.length) {
    var secs = toc.map(function (a) { return $(a.getAttribute('href')); });
    addEventListener('scroll', function () {
      var act = 0; secs.forEach(function (s, k) { if (s.getBoundingClientRect().top < 160) act = k; });
      toc.forEach(function (a, k) { a.classList.toggle('on', k === act); });
    }, { passive: true });
  }

  /* community tabs */
  $$('.imtabs button').forEach(function (b, k, all) { b.addEventListener('click', function () {
    all.forEach(function (x) { x.classList.toggle('on', x === b); });
    $$('.imp').forEach(function (p, j) { p.classList.toggle('on', j === k); });
  }); });

  /* count-up for stat numbers */
  var cnt = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting) return; cnt.unobserve(e.target);
    var el = e.target, end = +el.dataset.count, suf = el.textContent.replace(/[0-9]/g, ''), t0 = performance.now();
    (function step(t) { var p = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(step); })(t0);
  }); }, { threshold: .6 });
  $$('[data-count]').forEach(function (el) { cnt.observe(el); });
})();
/* hero slideshow */
(()=>{const w=document.querySelector('.hero-slides');if(!w)return;const im=[...w.children];if(im.length<2)return;let i=0;
im.forEach(x=>{x.loading='eager'});
setInterval(()=>{if(document.hidden)return;im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')},5000)})();
