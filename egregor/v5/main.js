(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* promo bar close */
  var bar = $('.bar');
  if (bar) $('.bar-x', bar).addEventListener('click', function () { bar.classList.add('off'); });

  /* mobile menu */
  var bg = $('.burger'), mn = $('.mnav');
  if (bg && mn) bg.addEventListener('click', function () {
    var on = mn.classList.toggle('on'); bg.setAttribute('aria-expanded', on);
    mn.style.top = $('.hdr').getBoundingClientRect().bottom + 'px';
    document.documentElement.style.overflow = on ? 'hidden' : '';
  });
  $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { mn.classList.remove('on'); document.documentElement.style.overflow = ''; }); });

  /* hero program picker -> preselects popup program */
  var pk = $('.pick');
  if (pk) {
    var t = $('.pick-t', pk), cta = $('[data-pick-cta]');
    t.addEventListener('click', function (e) { e.stopPropagation(); pk.classList.toggle('on'); t.setAttribute('aria-expanded', pk.classList.contains('on')); });
    $$('.pick-l button', pk).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.pick-l button', pk).forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true'); $('.v', t).textContent = b.textContent;
        cta.setAttribute('data-eg-popup', b.getAttribute('data-v')); pk.classList.remove('on');
      });
    });
    document.addEventListener('click', function () { pk.classList.remove('on'); });
  }

  /* marquee: duplicate the set once for a seamless loop */
  $$('.mq-t').forEach(function (tr) { tr.innerHTML += tr.innerHTML; $$('span', tr).slice(tr.children.length / 2).forEach(function (s) { s.setAttribute('aria-hidden', 'true'); }); });

  /* feature slider: looping, centred slide with peeks */
  $$('.sl').forEach(function (sl) {
    var view = $('.sl-view', sl), tr = $('.sl-track', sl), orig = $$('.slide', tr), n = orig.length, dots = $$('.dots button', sl.parentNode);
    // clones on both sides for the loop
    orig.slice().reverse().forEach(function (s) { var c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tr.insertBefore(c, tr.firstChild); });
    orig.forEach(function (s) { var c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tr.appendChild(c); });
    var i = n, all = $$('.slide', tr);
    function go(k, anim) {
      i = k; var s = all[0], w = s.getBoundingClientRect().width, gap = parseFloat(getComputedStyle(tr).columnGap) || 0;
      var off = view.getBoundingClientRect().width / 2 - w / 2 - i * (w + gap);
      tr.style.transition = anim === false ? 'none' : ''; tr.style.transform = 'translateX(' + off + 'px)';
      var r = ((i - n) % n + n) % n; dots.forEach(function (d, j) { d.classList.toggle('on', j === r); d.setAttribute('aria-current', j === r); });
    }
    tr.addEventListener('transitionend', function () { if (i >= 2 * n || i < n) { go(((i - n) % n + n) % n + n, false); } });
    $('.sl-prev', sl).addEventListener('click', function () { go(i - 1); });
    $('.sl-next', sl).addEventListener('click', function () { go(i + 1); });
    dots.forEach(function (d, j) { d.addEventListener('click', function () { go(n + j); }); });
    var x0 = null; view.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    view.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    go(i, false); window.addEventListener('resize', function () { go(i, false); });
  });

  /* flip cards */
  $$('.fc-x').forEach(function (b) {
    b.addEventListener('click', function () { var c = b.closest('.fc'), on = c.classList.toggle('on'); b.setAttribute('aria-expanded', on); });
  });

  /* fade-in on enter (step images, avatars) */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  $$('.st-img, .av').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  /* steps rail fills with scroll */
  var rail = $('.rail'), fill = rail && $('i', rail);
  function railUp() {
    if (!rail) return; var r = rail.getBoundingClientRect(), mid = innerHeight * 0.55;
    var p = Math.max(0, Math.min(1, (mid - r.top) / r.height)); fill.style.height = (p * 100) + '%';
  }
  addEventListener('scroll', railUp, { passive: true }); addEventListener('resize', railUp); railUp();

  /* faq: audience toggle + accordion */
  var tg = $('.tg');
  if (tg) {
    var ind = $('i', tg), bs = $$('button', tg);
    function sel(b) {
      bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
      $$('.qa').forEach(function (q) { q.hidden = q.id !== b.getAttribute('aria-controls'); });
    }
    bs.forEach(function (b) { b.addEventListener('click', function () { sel(b); }); });
    sel(bs[0]); addEventListener('resize', function () { sel($('.on', tg)); });
  }
  $$('.qa button').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentNode, on = !li.classList.contains('on');
      $$('li', li.parentNode).forEach(function (x) { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('on', on); b.setAttribute('aria-expanded', on);
    });
  });

  /* newsletter: inline form -> popup */
  var nl = $('.nl');
  if (nl) {
    var em = $('input[type=email]', nl), sb = $('.btn-g', nl);
    em.addEventListener('input', function () { sb.classList.toggle('ok', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)); });
    nl.addEventListener('submit', function (e) {
      e.preventDefault(); if (!window.EgPopup) return; window.EgPopup.open('me');
      var f = document.getElementById('egp-e'); if (f && em.value) f.value = em.value;
    });
  }
})();

/* ---------- subpages ---------- */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* reveal on enter */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function watch(els) { els.forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); }); }
  watch($$('.rvl, .rs-bars, .sh-c, .hr-im'));

  /* auto marquees: duplicate once for a seamless loop */
  $$('.rk-t, .ig-t').forEach(function (tr) {
    var n = tr.children.length; tr.innerHTML += tr.innerHTML;
    Array.prototype.slice.call(tr.children, n).forEach(function (c) { c.setAttribute('aria-hidden', 'true'); });
  });

  /* review wall: filters, staggered columns, load more, story modal */
  var wall = $('.rs-g');
  if (wall) {
    var cards = $$('.rs-c', $('.rs-src')), cols = $$('.rs-col', wall), more = $('.rs-more .btn'), none = $('.rs-none');
    var f = { p: 'all', r: 'all' }, lim = 9;
    function draw(anim) {
      var hit = cards.filter(function (c) {
        return (f.p === 'all' || (' ' + c.getAttribute('data-p') + ' ').indexOf(' ' + f.p + ' ') > -1) &&
               (f.r === 'all' || c.getAttribute('data-r') === f.r);
      });
      cards.forEach(function (c) { c.hidden = true; });
      hit.slice(0, lim).forEach(function (c, i) {
        c.hidden = false; cols[i % cols.length].appendChild(c);
        if (anim) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; c.style.animationDelay = (i % 9) * 40 + 'ms'; }
      });
      if (more) more.parentNode.hidden = hit.length <= lim;
      if (none) none.hidden = hit.length > 0;
    }
    $$('.rs-f button').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-k');
        $$('.rs-f button[data-k="' + k + '"]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        f[k] = b.getAttribute('data-v'); lim = 9; draw(true);
      });
    });
    if (more) more.addEventListener('click', function (e) { e.preventDefault(); lim += 6; draw(true); });
    draw(false);

    var dlg = $('.rs-m');
    if (dlg) {
      $$('.rs-x').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = b.closest('.rs-c'), im = $('img', c);
          $('img', dlg).src = im ? im.src : ''; $('img', dlg).alt = im ? im.alt : '';
          $('img', dlg).style.display = im ? '' : 'none';
          dlg.style.gridTemplateColumns = im ? '' : '1fr';
          $('h3', dlg).textContent = $('h3', c).textContent;
          $('.who', dlg).textContent = $('.who', c).textContent;
          $('.full', dlg).innerHTML = $('.full', c).innerHTML;
          dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
        });
      });
      $('.mx', dlg).addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      $$('[data-eg-popup]', dlg).forEach(function (a) { a.addEventListener('click', function () { dlg.close(); }); });
    }
  }

  /* quote slider */
  $$('.qs').forEach(function (q) {
    var ss = $$('.qs-s', q), ds = $$('.dots button', q), i = 0, t;
    function go(k) {
      i = (k + ss.length) % ss.length;
      ss.forEach(function (s, j) { s.classList.toggle('on', j === i); s.setAttribute('aria-hidden', j !== i); });
      ds.forEach(function (d, j) { d.classList.toggle('on', j === i); d.setAttribute('aria-current', j === i); });
      clearTimeout(t); t = setTimeout(function () { go(i + 1); }, 8000);
    }
    $('.nb.p', q).addEventListener('click', function () { go(i - 1); });
    $('.nb.n', q).addEventListener('click', function () { go(i + 1); });
    ds.forEach(function (d, j) { d.addEventListener('click', function () { go(j); }); });
    go(0);
  });

  /* community category pills: highlight the section in view */
  var pills = $$('.cm-cat a[href^="#"]');
  if (pills.length && io) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) pills.forEach(function (p) { p.classList.toggle('on', p.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    pills.forEach(function (p) { var s = document.getElementById(p.getAttribute('href').slice(1)); if (s) so.observe(s); });
  }
})();
