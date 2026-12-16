(function () {
  var hdr = document.querySelector('.hdr'), scrim = document.querySelector('.scrim');
  var items = [].slice.call(document.querySelectorAll('.nav-i')), t;
  function show(id) {
    clearTimeout(t);
    items.forEach(function (li) {
      var on = li.dataset.mega === id; li.classList.toggle('on', on);
      li.querySelector('.nav-b').setAttribute('aria-expanded', on);
      document.getElementById(li.dataset.mega).classList.toggle('on', on);
    });
    scrim.classList.toggle('on', !!id);
  }
  function later() { clearTimeout(t); t = setTimeout(function () { show(null); }, 120); }
  items.forEach(function (li) {
    var m = document.getElementById(li.dataset.mega); if (!m) return;
    li.addEventListener('mouseenter', function () { show(li.dataset.mega); });
    li.addEventListener('mouseleave', later);
    m.addEventListener('mouseenter', function () { clearTimeout(t); });
    m.addEventListener('mouseleave', later);
    li.querySelector('.nav-b').addEventListener('click', function () { show(li.classList.contains('on') ? null : li.dataset.mega); });
  });
  scrim.addEventListener('click', function () { show(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { show(null); setMenu(false); } });
  hdr.addEventListener('click', function (e) { if (e.target.closest('.mega a')) show(null); });

  // mobile menu
  var burger = document.querySelector('.burger');
  function setMenu(on) { document.body.classList.toggle('menu-open', on); burger.setAttribute('aria-expanded', on); }
  burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  document.querySelectorAll('.mmenu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // mobile carousel dots (every carousel on the page)
  document.querySelectorAll('.slides').forEach(function (sl) {
    var dots = [].slice.call(sl.parentNode.querySelectorAll('.dots i'));
    function step() { return sl.firstElementChild.getBoundingClientRect().width + 24; }
    sl.addEventListener('scroll', function () {
      var n = Math.round(sl.scrollLeft / step());
      if (sl.scrollLeft + sl.clientWidth >= sl.scrollWidth - 4) n = dots.length - 1;
      dots.forEach(function (d, i) { d.classList.toggle('on', i === n); });
    }, { passive: true });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { sl.scrollTo({ left: i * step(), behavior: 'smooth' }); }); });
  });

  // audience switch: sliding indicator + soft page change
  function place(sw, a) {
    if (!a) { sw.style.setProperty('--o', 0); return; }
    sw.style.setProperty('--x', a.offsetLeft + 'px'); sw.style.setProperty('--w', a.offsetWidth + 'px'); sw.style.setProperty('--o', 1);
  }
  document.querySelectorAll('.sw,.seg').forEach(function (sw) {
    var cur = sw.querySelector('a.on');
    function init() { sw.classList.add('no-t'); place(sw, cur); sw.offsetWidth; sw.classList.remove('no-t'); }
    init(); if (document.fonts) document.fonts.ready.then(init);
    window.addEventListener('resize', function () { place(sw, cur); });
    sw.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (a.classList.contains('on') || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        if (cur) cur.classList.remove('on'); a.classList.add('on'); place(sw, a);
        setTimeout(function () { document.body.classList.add('leaving'); }, 140);
        setTimeout(function () { location.href = a.href; }, 340);
      });
    });
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

  // review filters
  var flt = document.querySelector('.flt');
  if (flt) flt.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    flt.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    var f = b.dataset.f, cards = document.querySelectorAll('.rv-g .rv');
    cards.forEach(function (c) { c.classList.add('fade'); });
    setTimeout(function () {
      cards.forEach(function (c) { c.classList.toggle('hide', f !== 'all' && c.dataset.f.split(' ').indexOf(f) < 0); });
      requestAnimationFrame(function () { cards.forEach(function (c) { c.classList.remove('fade'); }); });
    }, 200);
  });

  // rating bars fill when seen
  var bars = document.querySelector('.bars');
  if (bars && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { bars.classList.add('in'); io.disconnect(); } }, { threshold: .4 });
    io.observe(bars);
  } else if (bars) bars.classList.add('in');

  // article table of contents: active section
  var toc = [].slice.call(document.querySelectorAll('.toc a'));
  if (toc.length && 'IntersectionObserver' in window) {
    var heads = toc.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var tio = new IntersectionObserver(function () {
      var y = 140, k = 0;
      heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < y) k = i; });
      toc.forEach(function (a, i) { a.classList.toggle('on', i === k); });
    }, { rootMargin: '-120px 0px -60% 0px', threshold: [0, 1] });
    heads.forEach(function (h) { if (h) tio.observe(h); });
    toc[0].classList.add('on');
  }

  // newsletter -> lead popup with email prefilled
  var nl = document.querySelector('.nl-f');
  if (nl) nl.addEventListener('submit', function (e) {
    e.preventDefault(); if (!window.EgPopup) return;
    var v = nl.email.value.trim(); EgPopup.open();
    var f = document.getElementById('egp-e'); if (f && v) f.value = v;
  });
})();
