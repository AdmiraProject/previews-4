(function () {
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // legacy hash deep-links (#para-ti / #for-you / #empresas / #companies) -> the matching home
  var hm = { 'para-ti': 'b2c', 'for-you': 'b2c', 'empresas': 'b2b', 'companies': 'b2b' }[location.hash.slice(1)];
  if (hm) { var ml = $('.hero [data-mode-link="' + hm + '"]'); if (ml && !ml.classList.contains('on')) { location.replace(ml.href); return; } }

  // language menu
  var lang = $('.lang');
  if (lang) {
    $('.lang__btn', lang).addEventListener('click', function (e) { e.stopPropagation(); lang.classList.toggle('open'); });
    document.addEventListener('click', function () { lang.classList.remove('open'); });
  }
  // nav switch shows once the hero switch is out of view (homes only)
  var hs = $('.hero .seg');
  if (hs) new IntersectionObserver(function (es) { $('#nav').classList.toggle('seg-on', !es[0].isIntersecting); }, { rootMargin: '-72px 0px 0px 0px' }).observe(hs);

  // mobile menu
  var nav = $('#nav');
  $('.nav__burger').addEventListener('click', function () { nav.classList.toggle('open'); });

  // reveal
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(function (el, i) {
    var sib = el.parentElement ? $$(':scope > .rv', el.parentElement) : [];
    var idx = sib.indexOf(el);
    if (idx > 0 && sib.length > 2) el.style.transitionDelay = (Math.min(idx, 5) * 70) + 'ms';
    io.observe(el);
  });

  // count-up helper (respects locale separators)
  var nf = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'es-MX');
  function countUp(el, to, dur, fmt) {
    var t0 = performance.now();
    (function tick(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(to * e, k === 1);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function countIn(root) {
    $$('[data-count]', root).forEach(function (el) {
      var to = +el.dataset.count, suf = el.dataset.suf || '';
      countUp(el, to, 1400, function (v) { return nf.format(Math.round(v)) + suf; });
    });
  }
  // hero card
  var hc = $('#heroCard');
  if (hc) setTimeout(function () { hc.classList.add('in'); setTimeout(function () { countIn(hc); }, 500); }, 150);

  // statement: words light up as you scroll through
  var st = $('.statement h2');
  if (st) {
    st.innerHTML = st.textContent.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    var ws = $$('.w', st);
    var onScroll = function () {
      var r = st.getBoundingClientRect(), vh = innerHeight;
      var p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .45)));
      var n = Math.round(p * ws.length);
      ws.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // feature rows: chart/bars draw, numbers count, notes type
  $$('.grow rect').forEach(function (r, i) { r.style.setProperty('--i', i % 10); });
  var fio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; fio.unobserve(e.target);
      setTimeout(function () { countIn(e.target); }, 600);
      $$('.type', e.target).forEach(function (el, j) {
        var txt = el.dataset.text; el.textContent = '';
        setTimeout(function () {
          el.classList.add('typing'); var i = 0;
          var iv = setInterval(function () { el.textContent = txt.slice(0, ++i); if (i >= txt.length) { clearInterval(iv); setTimeout(function () { el.classList.remove('typing'); }, 900); } }, 45);
        }, 900 + j * 1500);
      });
    });
  }, { threshold: .35 });
  $$('.feat').forEach(function (f) { fio.observe(f); });

  // stats count-up (keeps format like 4.9/5, 97%)
  var sio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; sio.unobserve(e.target);
      var el = e.target, raw = el.dataset.stat, m = raw.match(/^([\d.,]+)(.*)$/); if (!m) return;
      var num = parseFloat(m[1].replace(',', '.')), dec = (m[1].split(/[.,]/)[1] || '').length, sep = m[1].indexOf(',') > -1 ? ',' : '.';
      countUp(el, num, 1500, function (v, end) { return (end ? m[1] : v.toFixed(dec).replace('.', sep)) + m[2]; });
    });
  }, { threshold: .6 });
  $$('[data-stat]').forEach(function (b) { sio.observe(b); });

  // video: silent preview loops when visible; play = full playback with controls
  var vid = $('#vid');
  if (vid) {
    var v = $('video', vid);
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (vid.classList.contains('playing')) return; if (e.isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); });
    }, { threshold: .3 }).observe(vid);
    $('.vid__play', vid).addEventListener('click', function () {
      vid.classList.add('playing'); v.currentTime = 0; v.controls = true; v.loop = false; v.play();
    });
  }

  // carousel: drag to scroll with momentum
  var car = $('#car');
  if (car) {
    var down = false, sx = 0, sl = 0, moved = false;
    car.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = car.scrollLeft; car.classList.add('drag'); });
    addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; car.scrollLeft = sl - dx; });
    addEventListener('pointerup', function () { if (!down) return; down = false; car.classList.remove('drag'); });
    car.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  // faq
  $$('.qa button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.parentElement, open = !q.classList.contains('open');
      q.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    });
  });

  // back to top
  $('.totop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // inline lead form -> WhatsApp
  var form = $('#leadForm');
  if (form) {
    form.addEventListener('input', function (e) { var f = e.target.closest('.fld'); if (f) f.classList.remove('err'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, d = {};
      ['fn', 'ln', 'em', 'job', 'size', 'ph'].forEach(function (n) {
        var el = form.elements[n], val = (el.value || '').trim(), bad = !val;
        if (n === 'em') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        if (n === 'ph') bad = val.replace(/\D/g, '').length < 10;
        el.closest('.fld').classList.toggle('err', bad);
        if (bad) ok = false; d[n] = val;
      });
      if (!ok) { var first = form.querySelector('.err input, .err select'); if (first) first.focus(); return; }
      try {
        var leads = JSON.parse(localStorage.getItem('eg_leads') || '[]');
        leads.push({ src: form.dataset.src || 'v1-inline', at: new Date().toISOString(), name: d.fn + ' ' + d.ln, email: d.em, job: d.job, size: d.size, phone: '+52' + d.ph.replace(/\D/g, '') });
        localStorage.setItem('eg_leads', JSON.stringify(leads));
      } catch (_) {}
      var tpl = form.dataset.tpl || '';
      var msg = tpl.replace(/\{(\w+)\}/g, function (_, k) { return d[k] || ''; });
      form.closest('.lead').classList.add('sent');
      setTimeout(function () { location.href = 'https://wa.me/523342100994?text=' + encodeURIComponent(msg); }, 1400);
    });
  }

  // ---------- subpages ----------
  // filters (chips + optional select) with fade
  $$('.filters').forEach(function (fl) {
    var grid = $(fl.dataset.filter); if (!grid) return;
    var items = $$(':scope > *', grid), empty = grid.parentElement.querySelector('.wall__empty');
    var st = { prog: 'all', role: 'all' };
    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = (st.prog === 'all' || it.dataset.prog === st.prog) && (st.role === 'all' || it.dataset.role === st.role || it.dataset.role === 'all');
        if (ok) { shown++; if (it.classList.contains('out')) { it.classList.remove('out'); it.classList.add('fade', 'in'); requestAnimationFrame(function () { requestAnimationFrame(function () { it.classList.remove('fade'); }); }); } }
        else it.classList.add('out');
      });
      if (empty) empty.hidden = shown > 0;
      if (st.prog !== 'all' || st.role !== 'all') grid.classList.add('all');
    }
    $$('.fchip', fl).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.fchip', fl).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        st.prog = b.dataset.f; apply();
      });
    });
    $$('select[data-fsel]', fl).forEach(function (s) { s.addEventListener('change', function () { st[s.dataset.fsel] = s.value; apply(); }); });
  });

  $$('.wall__more').forEach(function (b) { b.addEventListener('click', function () { $('#wallGrid').classList.add('all'); }); });

  // expandable stories / cases
  $$('.story__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.parentElement, open = !c.classList.contains('open');
      c.classList.toggle('open', open); b.textContent = open ? b.dataset.less : b.dataset.more; b.setAttribute('aria-expanded', open);
    });
  });

  // video slots without footage yet
  $$('.vslot').forEach(function (v) {
    v.addEventListener('click', function () { v.classList.add('soon'); $('.vslot__cap', v).textContent = v.dataset.soon; });
  });

  // counters inside the HR report
  $$('.hr__ui').forEach(function (h) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); setTimeout(function () { countIn(h); }, 400); } }, { threshold: .3 }).observe(h);
  });

  // community: live-class strip highlights the current hour (Mexico City time)
  var tr = $('.sched__track');
  if (tr) {
    var hr = parseInt(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Mexico_City' }).format(new Date()), 10) % 24;
    $$('.slot', tr).forEach(function (s, i) {
      s.style.setProperty('--i', i);
      var h = +s.dataset.h, sp = $('span', s);
      if (h === hr) { s.classList.add('is-now'); sp.textContent = tr.dataset.now; }
      else if (h === hr + 1 || (hr < 6 || hr > 21) && h === 6) { s.classList.add('is-next'); sp.textContent = tr.dataset.next; }
    });
  }
  // autoplay muted loops when visible
  $$('video[data-autoplay]').forEach(function (v) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }); }, { threshold: .3 }).observe(v);
  });

  // article: progress bar, sticky top bar, TOC scrollspy
  var ab = $('.abody');
  if (ab) {
    var pg = $('#aprog'), bar = $('#abar'), links = $$('.atoc a'), secs = $$('.asec');
    var onS = function () {
      var r = ab.getBoundingClientRect(), tot = r.height - innerHeight * .6, p = Math.min(1, Math.max(0, -r.top / (tot > 0 ? tot : 1)));
      pg.style.transform = 'scaleX(' + p + ')';
      bar.classList.toggle('on', scrollY > 640);
      var cur = null; secs.forEach(function (s) { if (s.getBoundingClientRect().top < 160) cur = s.id; });
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
    };
    addEventListener('scroll', onS, { passive: true }); onS();
  }
  // article mini form -> WhatsApp
  var mf = $('#miniForm');
  if (mf) {
    mf.addEventListener('input', function (e) { var f = e.target.closest('.fld'); if (f) f.classList.remove('err'); });
    mf.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, d = {};
      ['n', 'ph', 'lvl'].forEach(function (k) {
        var el = mf.elements[k], val = (el.value || '').trim(), bad = !val;
        if (k === 'ph') bad = val.replace(/\D/g, '').length < 10;
        el.closest('.fld').classList.toggle('err', bad); if (bad) ok = false; d[k] = val;
      });
      if (!ok) return;
      try { var l = JSON.parse(localStorage.getItem('eg_leads') || '[]'); l.push({ src: 'v1-why', at: new Date().toISOString(), name: d.n, phone: d.ph, level: d.lvl }); localStorage.setItem('eg_leads', JSON.stringify(l)); } catch (_) {}
      location.href = 'https://wa.me/523342100994?text=' + encodeURIComponent(mf.dataset.tpl.replace(/\{(\w+)\}/g, function (_, k) { return d[k] || ''; }));
    });
  }
})();
/* logo loop: repeat the set until it covers the screen, so it never shows an empty side, and keep 120px/s */
(()=>{document.querySelectorAll('.marquee__track').forEach(t=>{
  const set=[...t.children].slice(0,t.children.length/2);
  const fit=()=>{
    t.style.animation='none';
    t.replaceChildren(...set.map(n=>n.cloneNode(true)));
    const one=t.scrollWidth||1, need=t.parentElement.clientWidth+200;
    let k=Math.max(1,Math.ceil(need/one));
    const base=[...t.children];for(let i=1;i<k;i++)base.forEach(n=>t.appendChild(n.cloneNode(true)));
    [...t.children].forEach(n=>t.appendChild(n.cloneNode(true)));
    const half=t.scrollWidth/2;
    t.style.animation=`mq ${(half/120).toFixed(2)}s linear infinite`;
  };
  const go=()=>{const imgs=set.flatMap(n=>n.tagName==='IMG'?[n]:[...n.querySelectorAll('img')]);Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))).then(fit)};
  set.forEach(n=>n.querySelectorAll?.('img').forEach(i=>i.loading='eager'));if(set[0]?.tagName==='IMG')set.forEach(i=>i.loading='eager');
  go();let w=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-w)>40){w=innerWidth;fit()}});
});})();
