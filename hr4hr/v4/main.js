/* HR4HR · v4 interactions (shared ES/EN) */
(function () {
  var d = document, html = d.documentElement;
  var G = window.gsap, ST = window.ScrollTrigger;
  var mobile = function () { return window.innerWidth < 768; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── nav: mobile menu ── */
  var nav = d.querySelector('.nav'), burger = d.querySelector('.nav-burger');
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  });
  d.querySelectorAll('.nav-menu a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });

  /* ── email pill forms → gated popup ── */
  var FREE = /@(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx|mail|yandex|zoho|prodigy|terra)\./i;
  d.querySelectorAll('form.ef').forEach(function (f) {
    var inp = f.querySelector('.ef-in');
    inp.addEventListener('input', function () { f.classList.remove('bad'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value.trim();
      if (v && (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v) || FREE.test(v))) { f.classList.add('bad'); inp.focus(); return; }
      if (!window.HRApply) return;
      window.HRApply.open();
      if (v) { var t = d.querySelector('.ap [name=email]'); if (t) { t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); } }
    });
  });

  /* ── tabs: auto-advance with progress (8s), click to switch ── */
  var tabs = [].slice.call(d.querySelectorAll('.tb')), panes = [].slice.call(d.querySelectorAll('.panes .pn'));
  var cur = 0, prog = null, tabsInView = false;
  function setTab(i) {
    cur = i;
    tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); t.querySelector('.tb-prog i').style.width = '0'; });
    panes.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    runProg();
  }
  function runProg() {
    if (prog) prog.kill();
    var bar = tabs[cur].querySelector('.tb-prog i');
    if (!G) return;
    prog = G.fromTo(bar, { width: '0%' }, { width: '100%', duration: 8, ease: 'none', paused: !tabsInView, onComplete: function () { setTab((cur + 1) % tabs.length); } });
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function (e) { if (e.target.closest('[data-apply]')) return; if (k !== cur) setTab(k); });
    t.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === t) { e.preventDefault(); setTab(k); } });
  });

  /* ── testimonials carousel: loop, arrows, drag ── */
  var slider = d.querySelector('.fb-slider'), track = d.querySelector('.fb-track');
  var orig = [].slice.call(track.children), n = orig.length;
  orig.forEach(function (c) { track.appendChild(c.cloneNode(true)); });
  orig.slice().reverse().forEach(function (c) { track.insertBefore(c.cloneNode(true), track.firstChild); });
  [].slice.call(track.children).forEach(function (c, k) { if (k < n || k >= 2 * n) c.setAttribute('aria-hidden', 'true'); });
  var idx = n, x = 0;
  function step() { var c = track.children[0]; return c.getBoundingClientRect().width + 16; }
  function place(anim) {
    x = -idx * step();
    if (G && anim) G.to(track, { x: x, duration: .8, ease: 'power3.out', onComplete: norm });
    else { if (G) G.set(track, { x: x }); else track.style.transform = 'translateX(' + x + 'px)'; }
  }
  function norm() { if (idx >= 2 * n) { idx -= n; place(false); } else if (idx < n) { idx += n; place(false); } }
  d.querySelector('.fa.next').addEventListener('click', function () { idx++; place(true); });
  d.querySelector('.fa.prev').addEventListener('click', function () { idx--; place(true); });
  var sx = null, dx = 0;
  slider.addEventListener('pointerdown', function (e) { sx = e.clientX; dx = 0; slider.classList.add('drag'); if (G) G.killTweensOf(track); });
  window.addEventListener('pointermove', function (e) { if (sx === null) return; dx = e.clientX - sx; if (G) G.set(track, { x: x + dx }); });
  window.addEventListener('pointerup', function () {
    if (sx === null) return; slider.classList.remove('drag');
    var s = step(); if (Math.abs(dx) > 40) idx -= Math.round(dx / s) || (dx > 0 ? 1 : -1);
    sx = null; place(true);
  });
  slider.addEventListener('dragstart', function (e) { e.preventDefault(); });
  window.addEventListener('resize', function () { place(false); });
  place(false);

  if (!G || !ST) { html.classList.remove('js'); setTab(0); return; }
  G.registerPlugin(ST);

  /* ── scroll reveals: exactly the ones the reference runs (headings stay static) ──
     impact list items + compare cards: opacity 0→1, 1s power2.out, start "top 82.5%"
     compare windows: opacity 0→1 + y 1.5rem→0, 1s power1.out (measured: .36 @200ms, .75 @500ms), big first, stagger .6, start "top 80%" */
  G.utils.toArray('.il').forEach(function (el) {
    G.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 82.5%' } });
  });
  G.utils.toArray('.cc').forEach(function (el) {
    G.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 82.5%' } });
  });
  G.fromTo(['.win.big', '.win.small'], { opacity: 0, y: '1.5rem' }, { opacity: 1, y: '0rem', duration: 1, ease: 'power1.out', stagger: .6, scrollTrigger: { trigger: '.cmp-imgs', start: 'top 80%' } });

  /* ── steps: ink bar scrub (start top 60%, end bottom 40%, scrub 1.5, power2.out) ── */
  var dots = d.querySelectorAll('.si');
  ST.matchMedia({
    '(min-width: 768px)': function () {
      return G.fromTo('.st-line i', { width: '0%' }, { width: '100%', ease: 'power2.out', scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 40%', scrub: 1.5,
        onUpdate: function (s) { var lw = d.querySelector('.st-line').offsetWidth, w = s.progress * lw; dots.forEach(function (el) { el.classList.toggle('on', el.offsetLeft <= w + 1); }); } } });
    },
    '(max-width: 767px)': function () {
      return G.fromTo('.st-line i', { height: '0%' }, { height: '100%', ease: 'power2.out', scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 40%', scrub: 1.5,
        onUpdate: function (s) { var lh = d.querySelector('.st-line').offsetHeight, h = s.progress * lh; dots.forEach(function (el) { el.classList.toggle('on', el.offsetTop <= h + 6); }); } } });
    }
  });

  /* tabs only tick while visible */
  ST.create({ trigger: '.s-tabs', start: 'top 80%', end: 'bottom 20%', onToggle: function (s) { tabsInView = s.isActive; if (prog) s.isActive ? prog.play() : prog.pause(); } });
  setTab(0);

  /* nav: hide-on-scroll-down is not in the reference; keep fixed */
  if (reduce) G.globalTimeline.timeScale(20);
})();
