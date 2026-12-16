/* HR4HR v3 — interactions + motion */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------- drawer (“who it's for”) ---------- */
  var drawer = $('.drawer'), lastFocus = null;
  function openDrawer() { lastFocus = d.activeElement; drawer.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); root.style.overflow = 'hidden'; setTimeout(function () { $('.dr-x', drawer).focus(); }, 60); closeMenu(); }
  function closeDrawer() { drawer.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); root.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $$('[data-drawer]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); }); });
  $$('[data-close]', drawer).forEach(function (b) { b.addEventListener('click', closeDrawer); });
  // an apply link inside the drawer closes it first, then the popup opens (hr-apply listens on document)
  $$('[data-apply]', drawer).forEach(function (b) { b.addEventListener('click', function () { closeDrawer(); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('on')) closeDrawer(); });

  /* ---------- nav dropdowns + mobile menu ---------- */
  $$('.dd > button').forEach(function (b) {
    b.addEventListener('click', function () { var p = b.parentNode, on = !p.classList.contains('open'); $$('.dd').forEach(function (x) { x.classList.remove('open'); }); p.classList.toggle('open', on); b.setAttribute('aria-expanded', on); });
  });
  d.addEventListener('click', function (e) { if (!e.target.closest('.dd')) $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); });
  var burger = $('.burger'), mnav = $('.mnav');
  function closeMenu() { if (!mnav) return; mnav.classList.remove('on'); mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var on = !mnav.classList.contains('on'); mnav.hidden = !on; mnav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); });
  $$('a, button', mnav).forEach(function (a) { a.addEventListener('click', function () { if (!a.hasAttribute('data-drawer')) closeMenu(); }); });
  $$('[data-apply]').forEach(function (a) { a.addEventListener('click', function () { $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); }); });

  /* ---------- logo marquee: two rows, opposite directions, ~44px/s ---------- */
  var tracks = $$('.mq-track');
  var mq = tracks.map(function (t) { return { el: t, x: 0, dir: t.classList.contains('r') ? 1 : -1, w: 0 }; });
  function measure() { mq.forEach(function (m) { m.w = m.el.scrollWidth / 3; if (m.dir > 0) m.x = -m.w; }); }
  measure(); window.addEventListener('load', measure); window.addEventListener('resize', measure);
  var last = performance.now(), SPEED = 44;
  function tick(now) {
    var dt = Math.min(64, now - last) / 1000; last = now;
    if (!reduce) mq.forEach(function (m) {
      if (!m.w) return; m.x += m.dir * SPEED * dt;
      if (m.dir < 0 && m.x <= -m.w) m.x += m.w;
      if (m.dir > 0 && m.x >= 0) m.x -= m.w;
      m.el.style.transform = 'translate3d(' + m.x.toFixed(2) + 'px,0,0)';
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- members by title: rotate highlighted role every 3s ---------- */
  var list = $('.mem-list');
  if (list) {
    var titles = JSON.parse(list.getAttribute('data-titles')), groups = JSON.parse(list.getAttribute('data-groups'));
    var cards = $$('.mem', list), hl = $('.hl'), hw = $('.hl-w'), cur = 0;
    function select(i) {
      cards.forEach(function (c, k) { c.classList.toggle('sel', groups[i].indexOf(k) > -1); });
      if (G && !reduce) {
        G.to(hw, { yPercent: -100, opacity: 0, duration: .22, ease: 'power3.in', onComplete: function () {
          hw.textContent = titles[i]; G.fromTo(hw, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, ease: 'power3.out' });
        } });
      } else hw.textContent = titles[i];
    }
    var timer = setInterval(function () { cur = (cur + 1) % titles.length; select(cur); }, 3000);
    cards.forEach(function (c, k) {
      c.addEventListener('mouseenter', function () {
        for (var g = 0; g < groups.length; g++) if (groups[g].indexOf(k) > -1 && g !== cur) { cur = g; select(g); }
        clearInterval(timer); timer = setInterval(function () { cur = (cur + 1) % titles.length; select(cur); }, 3000);
      });
    });
  }

  /* ---------- testimonial slider: page of 2 (1 on mobile), infinite, 300ms ease ---------- */
  $$('[data-slider]').forEach(function (s) {
    var track = $('.s-track', s), slides = $$('.slide', s), page = 0;
    function per() { return window.innerWidth < 768 ? 1 : 2; }
    function pages() { return Math.ceil(slides.length / per()); }
    function go(p) {
      var n = pages(); page = (p + n) % n;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      var x = page * per() * (slides[0].getBoundingClientRect().width + gap);
      track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
    }
    $('.prev', s).addEventListener('click', function () { go(page - 1); });
    $('.next', s).addEventListener('click', function () { go(page + 1); });
    window.addEventListener('resize', function () { go(Math.min(page, pages() - 1)); });
    // swipe
    var sx = null;
    s.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    s.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(page + (dx < 0 ? 1 : -1)); sx = null; });
  });

  /* ---------- card spotlight follows the cursor ---------- */
  $$('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });

  /* ---------- motion (GSAP + ScrollTrigger) ---------- */
  if (!G || !ST || reduce) return;
  G.registerPlugin(ST);
  root.classList.add('js-motion');

  // split headings into masked words
  $$('[data-split]').forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map(function (w) { return '<span class="split-w" aria-hidden="true"><span>' + w + '</span></span>'; }).join(' ');
  });
  var EASE = 'expo.out';

  // hero intro
  var hero = $('.hero');
  var tl = G.timeline({ defaults: { ease: EASE } });
  tl.fromTo($('.hero-bg img'), { scale: 1.14 }, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0)
    .fromTo($('.hero .eb-line'), { scaleX: 0 }, { scaleX: 1, duration: .9 }, .15)
    .fromTo($('.hero .label'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .9 }, .25)
    .fromTo($$('.hero .h1 .split-w > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.15, stagger: .06 }, .3)
    .fromTo($('.hero-lede'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, .7)
    .fromTo($$('.hero .ctas > *'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .9, stagger: .08 }, .85)
    .fromTo($('.nav'), { yPercent: -100 }, { yPercent: 0, duration: 1 }, .1);
  // hero parallax
  G.to($('.hero-bg img'), { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  var once = function (trigger, start) { return { trigger: trigger, start: start || 'top 85%', once: true }; };

  // member cards
  G.fromTo($('.mem-head'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: EASE, scrollTrigger: once('.members', 'top 92%') });
  G.fromTo($$('.mem'), { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: .07, clearProps: 'transform', scrollTrigger: once('.mem-list', 'top 92%') });
  // logos
  G.fromTo($$('.logos-h, .mq'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: .12, scrollTrigger: once('.logos') });

  // eyebrow lines + labels in sections
  $$('.sec .eyebrow, .why .eyebrow').forEach(function (e) {
    G.fromTo($('.eb-line', e), { scaleX: 0 }, { scaleX: 1, duration: .9, ease: EASE, scrollTrigger: once(e, 'top 90%') });
    G.fromTo($('.label', e), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .9, ease: EASE, delay: .1, scrollTrigger: once(e, 'top 90%') });
  });
  // section headings (masked word rise)
  $$('.sec [data-split], .why [data-split]').forEach(function (h) {
    G.fromTo($$('.split-w > span', h), { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: EASE, stagger: .06, scrollTrigger: once(h, 'top 90%') });
  });
  $$('.sec .sub, .why .em, .why-p, .head-row > .mono-link').forEach(function (el) {
    G.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: EASE, delay: .15, scrollTrigger: once(el, 'top 92%') });
  });

  // split blocks
  $$('.block').forEach(function (b, i) {
    G.fromTo($('.h3', b), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: EASE, delay: i * .08, scrollTrigger: once(b, 'top 80%') });
    G.fromTo($$('.blist li', b), { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: .9, ease: EASE, stagger: .09, delay: .15 + i * .08, scrollTrigger: once(b, 'top 80%') });
    G.fromTo($('.ghost', b), { opacity: 0 }, { opacity: 1, duration: .8, delay: .5 + i * .08, scrollTrigger: once(b, 'top 80%') });
  });

  // offer cards + line-art draw
  $$('.card').forEach(function (c, i) {
    G.fromTo(c, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, delay: (i % 2) * .1, clearProps: 'transform', scrollTrigger: once(c, 'top 90%') });
    G.fromTo($('.num', c), { opacity: 0, x: 16 }, { opacity: .6, x: 0, duration: 1.1, ease: EASE, delay: .25 + (i % 2) * .1, scrollTrigger: once(c, 'top 90%') });
    var paths = $$('.illo path, .illo circle, .illo rect', c);
    paths.forEach(function (p) { var L = 300; try { L = Math.ceil(p.getTotalLength()) + 2; } catch (e) {} p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    G.to(paths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .03, delay: .2 + (i % 2) * .1, scrollTrigger: once(c, 'top 90%') });
  });

  // testimonials
  G.fromTo($$('.slide'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: .1, scrollTrigger: once('.slider') });
  G.fromTo($$('.s-arr'), { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .8, ease: 'back.out(2)', stagger: .08, scrollTrigger: once('.s-arrows', 'top 95%') });

  // gallery: clip reveal + settle zoom
  $$('.g').forEach(function (g, i) {
    G.fromTo(g, { clipPath: 'inset(100% 0% 0% 0% round 25px)' }, { clipPath: 'inset(0% 0% 0% 0% round 25px)', duration: 1.3, ease: 'expo.inOut', delay: i * .09, scrollTrigger: once('.gallery', 'top 85%'), clearProps: 'clipPath' });
    G.fromTo($('img', g), { scale: 1.3 }, { scale: 1, duration: 1.8, ease: EASE, delay: i * .09, scrollTrigger: once('.gallery', 'top 85%'), clearProps: 'transform' });
  });

  // why: card + faces
  G.fromTo($('.cta-card'), { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, scrollTrigger: once('.cta-card', 'top 92%') });
  G.fromTo($$('.faces span'), { scale: .5, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: 'back.out(2.2)', stagger: .09, delay: .35, scrollTrigger: once('.cta-card', 'top 92%') });

  // footer
  G.fromTo($$('.foot > *'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: .08, scrollTrigger: once('.foot', 'top 95%') });

  window.addEventListener('load', function () { ST.refresh(); });
})();
