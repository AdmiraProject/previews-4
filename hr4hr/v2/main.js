/* HR4HR v2 — interactions & motion */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ---- reveal on scroll ---- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('[data-r], .giant').forEach(function (el) { io.observe(el); });

  /* ---- header states ---- */
  var hd = $('.hd'), form = $('.hform');
  function onScroll() {
    var y = window.scrollY;
    hd.classList.toggle('scrolled', y > 8);
    var fb = form.getBoundingClientRect().bottom;
    hd.classList.toggle('solid', fb < hd.offsetHeight);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- mobile menu + dropdown ---- */
  var nav = $('.nav'), burger = $('.burger');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  var dd = $('.dd');
  if (dd) {
    var db = $('.dd-b', dd);
    db.addEventListener('click', function (e) { e.stopPropagation(); var o = dd.classList.toggle('open'); db.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function () { dd.classList.remove('open'); db.setAttribute('aria-expanded', 'false'); });
  }

  /* ---- hero email form → application popup (prefilled) ---- */
  var FREE = /@(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx|mail|yandex|zoho|prodigy|terra)\./i;
  var inp = $('input', form), note = $('.note');
  function setNote(msg) { note.textContent = msg || note.getAttribute('data-note'); note.classList.toggle('err', !!msg); inp.classList.toggle('bad', !!msg); }
  inp.addEventListener('input', function () { setNote(''); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = inp.value.trim();
    if (v && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)) { setNote(inp.getAttribute('data-bad')); inp.focus(); return; }
    if (v && FREE.test(v)) { setNote(inp.getAttribute('data-err')); inp.focus(); return; }
    setNote('');
    if (!window.HRApply) return;
    window.HRApply.open();
    if (v) setTimeout(function () { var f = document.querySelector('.ap [name=email]'); if (f) f.value = v; }, 30);
  });

  /* ---- count-up ---- */
  $$('[data-count]').forEach(function (el) {
    var to = +el.getAttribute('data-count'); if (reduce) return;
    var t0 = null; el.textContent = '0';
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    setTimeout(function () { requestAnimationFrame(step); }, 350);
  });

  /* ---- faces cloud: golden-angle disc, big faces near the middle ---- */
  var cloud = $('.cloud');
  if (cloud) {
    var tiles = $$('i', cloud), n = tiles.length, R = 128, ga = Math.PI * (3 - Math.sqrt(5));
    tiles.forEach(function (t, i) {
      var r = R * Math.sqrt((i + 0.6) / n), a = i * ga + 0.4;
      var x = 150 + r * Math.cos(a), y = 150 + r * Math.sin(a) * 0.98;
      var s = Math.round(60 - (r / R) * 24 + ((i * 37) % 9) - 4);
      t.style.cssText = '--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--s:' + s + 'px;--o:' + (r / R > 0.85 ? 0.82 : 1) +
        ';--t:' + (5 + (i % 5)) + 's;--dl:-' + (i * 0.7 % 5).toFixed(1) + 's;--fx:' + ((i % 3) - 1) * 3 + 'px;--fy:' + (-4 - (i % 4)) + 'px;z-index:' + (100 - Math.round(r));
    });
  }

  /* ---- network wires: dash lengths ---- */
  $$('.wires .w').forEach(function (p) { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); });

  /* ---- subtle 3D tilt on UI panels ---- */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(1200px) rotateY(' + (x * 4).toFixed(2) + 'deg) rotateX(' + (-y * 4).toFixed(2) + 'deg)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---- ribbon: a twisting silk band drawn as tiny digits + dots over a soft glow ---- */
  function Ribbon(cv, cfg) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), seeds = [], cols = 0, rows = 0, cell = cfg.cell;
    var glow = document.createElement('canvas'), g = glow.getContext('2d'), GS = 0.25;
    var visible = true, last = 0, t = 0;
    var C = [[214, 226, 253], [160, 189, 250], [96, 141, 245], [51, 108, 240], [37, 80, 200], [24, 52, 140]];
    function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    function col(v) { v = Math.max(0, Math.min(0.999, v)) * (C.length - 1); var i = Math.floor(v); return mix(C[i], C[i + 1], v - i); }
    function size() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height; if (!W || !H) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      glow.width = Math.ceil(W * GS); glow.height = Math.ceil(H * GS);
      cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1; seeds = new Float32Array(cols * rows);
      for (var i = 0; i < seeds.length; i++) seeds[i] = Math.random();
      draw(0);
    }
    function draw(dt) {
      if (!W) return;
      t += dt;
      ctx.clearRect(0, 0, W, H);
      // 1) soft silk underlay (low-res, upscaled = natural blur)
      g.clearRect(0, 0, glow.width, glow.height);
      var gy = 2 / GS;
      for (var y0 = 0; y0 < H; y0 += gy) {
        var u0 = y0 / H, cx0 = cfg.cx(u0, t) * W, hw0 = cfg.hw(u0, t) * W, f0 = cfg.face(u0, t), fd0 = cfg.fade(u0);
        var gr = g.createLinearGradient((cx0 - hw0) * GS, 0, (cx0 + hw0) * GS, 0), c0 = col(0.25 + 0.4 * f0), c1 = col(0.7 - 0.3 * f0);
        var al = cfg.under * fd0 * (0.35 + 0.65 * f0);
        gr.addColorStop(0, 'rgba(' + (c1[0] | 0) + ',' + (c1[1] | 0) + ',' + (c1[2] | 0) + ',0)');
        gr.addColorStop(0.5, 'rgba(' + (c0[0] | 0) + ',' + (c0[1] | 0) + ',' + (c0[2] | 0) + ',' + al.toFixed(3) + ')');
        gr.addColorStop(1, 'rgba(' + (c1[0] | 0) + ',' + (c1[1] | 0) + ',' + (c1[2] | 0) + ',0)');
        g.fillStyle = gr; g.fillRect((cx0 - hw0 * 1.3) * GS, y0 * GS, hw0 * 2.6 * GS, gy * GS + 1);
      }
      ctx.imageSmoothingEnabled = true; ctx.drawImage(glow, 0, 0, W, H);
      // 2) digits + halftone dots
      ctx.font = '500 ' + (cell - 1.5) + 'px "Geist Mono", ui-monospace, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var flip = dt > 0 ? 0.006 : 0;
      for (var j = 0; j < rows; j++) {
        var y = j * cell, u = y / H;
        var cx = cfg.cx(u, t) * W, hw = cfg.hw(u, t) * W, face = cfg.face(u, t), fade = cfg.fade(u);
        if (hw < 1 || fade <= 0) continue;
        var i0 = Math.max(0, Math.floor((cx - hw) / cell)), i1 = Math.min(cols - 1, Math.ceil((cx + hw) / cell));
        for (var i = i0; i <= i1; i++) {
          var x = i * cell, d = (x - cx) / hw; if (d <= -1 || d >= 1) continue;
          var k = j * cols + i; if (flip && Math.random() < flip) seeds[k] = Math.random();
          var body = Math.pow(1 - d * d, 0.45);
          // light catches one side of the fold: bright highlight band moving across the ribbon
          var hl = Math.exp(-Math.pow((d - 0.55 * Math.sin(u * 5 + t * 0.6)) * 2.2, 2));
          var a = body * fade * (0.42 + 0.58 * face) * cfg.alpha;
          if (a < 0.05) continue;
          var shade = 0.3 + 0.62 * (1 - hl) * (0.5 + 0.5 * d) + 0.4 * (1 - face) + 0.12 * u;
          var c = col(shade);
          ctx.fillStyle = 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + Math.min(1, a).toFixed(3) + ')';
          if (a > 0.3 && seeds[k] > 0.22) ctx.fillText(seeds[k] > 0.6 ? '1' : '0', x, y);
          else { var rr = Math.max(0.8, cell * 0.24 * (0.4 + a)); ctx.fillRect(x - rr / 2, y - rr / 2, rr, rr); }
        }
      }
    }
    function loop(ts) {
      if (visible && (!last || ts - last > 33)) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; draw(reduce ? 0 : dt); last = ts; }
      requestAnimationFrame(loop);
    }
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; last = 0; }).observe(cv);
    window.addEventListener('resize', size);
    size();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    requestAnimationFrame(loop);
  }
  var S = Math.sin, Co = Math.cos, PI = Math.PI;
  var cfgs = {
    hero: { cell: 9, alpha: 1.15, under: 0.5,
      cx: function (u, t) { return 0.76 - 0.5 * u + 0.17 * S(u * PI * 1.2 + 0.35 + t * 0.16) + 0.025 * S(t * 0.27); },
      hw: function (u, t) { return (0.035 + 0.2 * Math.abs(Co(u * PI * 1.25 + 0.35 + t * 0.2))) * (1 - 0.35 * u); },
      face: function (u, t) { return 0.5 + 0.5 * Co(u * PI * 1.25 + 0.35 + t * 0.2); },
      fade: function (u) { return Math.min(1, (1 - u) * 4); } },
    cta: { cell: 9, alpha: 0.8, under: 0.35,
      cx: function (u, t) { return 0.68 - 0.38 * u + 0.1 * S(u * PI * 1.6 + t * 0.2); },
      hw: function (u, t) { return 0.03 + 0.12 * Math.abs(Co(u * PI * 1.4 + 1 + t * 0.25)); },
      face: function (u, t) { return 0.5 + 0.5 * Co(u * PI * 1.4 + 1 + t * 0.25); },
      fade: function (u) { return 1; } },
  };
  var mobile = window.matchMedia('(max-width:760px)').matches;
  $$('canvas[data-ribbon]').forEach(function (cv) {
    var c = cfgs[cv.getAttribute('data-ribbon')];
    if (mobile) c.cell = 8;
    Ribbon(cv, c);
  });
})();
