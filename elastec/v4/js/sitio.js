/* Elastec HC: interacciones */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mobile = function () { return window.matchMedia('(max-width: 991px)').matches; };

  /* menús: al pasar el mouse en computadora, al tocar en teléfono */
  $$('.dd').forEach(function (dd) {
    var t = $('.ndt', dd), timer;
    dd.addEventListener('mouseenter', function () { if (mobile()) return; clearTimeout(timer); $$('.dd.open').forEach(function (o) { if (o !== dd) o.classList.remove('open'); }); dd.classList.add('open'); t.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('mouseleave', function () { if (mobile()) return; timer = setTimeout(function () { dd.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); }, 120); });
    t.addEventListener('click', function (e) { e.preventDefault(); var o = !dd.classList.contains('open'); if (!mobile()) $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); dd.classList.toggle('open', o); t.setAttribute('aria-expanded', String(o)); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.dd.open').forEach(function (x) { x.classList.remove('open'); var b = $('.ndt', x); b.setAttribute('aria-expanded', 'false'); if (x.contains(document.activeElement)) b.focus(); }); });

  /* menú de teléfono */
  var nav = $('.nav'), mb = $('.mb');
  if (mb) mb.addEventListener('click', function () {
    var o = !nav.classList.contains('mopen');
    nav.classList.toggle('mopen', o); mb.setAttribute('aria-expanded', String(o));
    document.documentElement.style.overflow = o ? 'hidden' : '';
  });
  $$('.nm a').forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('mopen') && !a.hasAttribute('data-solicitar')) return; nav.classList.remove('mopen'); document.documentElement.style.overflow = ''; }); });

  /* banda de membresías, 54.5 px/s */
  $$('.mq').forEach(function (mq) {
    var trk = $('.trk', mq), set = $('.set', trk), box = $('.ctr', mq);
    if (!trk || !set) return;
    var add = function () { var c = trk.appendChild(set.cloneNode(true)); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(function (i) { i.alt = ''; }); };
    add(); while (trk.scrollWidth < 2 * Math.max(box.clientWidth, 1536) && trk.children.length < 8) add();
    var x = 0, last = performance.now(), w = 0, gap = 52;
    function measure() { w = set.getBoundingClientRect().width + gap; }
    measure(); window.addEventListener('resize', measure);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    (function tick(now) {
      var dt = Math.min(64, now - last); last = now;
      x -= 54.5 * dt / 1000; if (w && -x >= w) x += w;
      trk.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      requestAnimationFrame(tick);
    })(last);
  });

  /* preguntas: 400 ms */
  $$('.fqi').forEach(function (it) {
    var q = $('.fqq', it), a = $('.fqa', it);
    q.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      if (open) { it.classList.add('open'); a.style.height = a.scrollHeight + 'px'; a.addEventListener('transitionend', function f() { if (it.classList.contains('open')) a.style.height = 'auto'; a.removeEventListener('transitionend', f); }); }
      else { a.style.height = a.scrollHeight + 'px'; a.offsetHeight; a.style.height = '0px'; it.classList.remove('open'); }
      q.setAttribute('aria-expanded', String(open));
    });
  });

  /* carruseles: cada 5 s */
  $$('[data-sw]').forEach(function (sw) {
    var trk = $('[data-trk]', sw), sl = $$('[data-sl]', sw), dots = $$('.sdots button', sw), i = 0, timer;
    if (!sl.length) return;
    function go(n) {
      i = (n + sl.length) % sl.length;
      var s = sl[i], vw = sw.clientWidth, gap = parseFloat(getComputedStyle(trk).columnGap) || 24;
      var off = s.offsetLeft - (vw - s.offsetWidth) / 2;
      trk.style.transform = 'translate3d(' + (-off) + 'px,0,0)';
      sl.forEach(function (x, k) { x.classList.toggle('on', k === i); x.setAttribute('aria-hidden', String(k !== i)); $$('a', x).forEach(function (a) { a.tabIndex = k === i ? 0 : -1; }); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    }
    var quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function auto() { clearInterval(timer); if (quiet) return; timer = setInterval(function () { go(i + 1); }, 5000); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
    var p = $('[data-prev]', sw), n = $('[data-next]', sw);
    if (p) p.addEventListener('click', function () { go(i - 1); auto(); });
    if (n) n.addEventListener('click', function () { go(i + 1); auto(); });
    var sx = null;
    trk.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    trk.addEventListener('touchend', function (e) { if (sx == null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) { go(i + (d < 0 ? 1 : -1)); auto(); } sx = null; });
    window.addEventListener('resize', function () { trk.style.transition = 'none'; go(i); trk.offsetHeight; trk.style.transition = ''; });
    trk.style.transition = 'none'; go(sw.hasAttribute('data-start') ? +sw.getAttribute('data-start') : 0); trk.offsetHeight; trk.style.transition = '';
    sw.addEventListener('mouseenter', function () { clearInterval(timer); }); sw.addEventListener('mouseleave', auto);
    sw.addEventListener('focusin', function () { clearInterval(timer); }); sw.addEventListener('focusout', auto);
    auto();
  });

  /* filtros de proyectos */
  var fil = $('.fil');
  if (fil) {
    var sels = $$('select', fil);
    var filtrar = function () {
      var n = 0;
      $$('.sc').forEach(function (c) {
        var ok = sels.every(function (x) { return !x.value || (c.getAttribute('data-' + x.name) || '').split(' ').indexOf(x.value) > -1; });
        c.classList.toggle('hide', !ok); if (ok) n++;
      });
      $('.sin').hidden = n > 0;
    };
    sels.forEach(function (s) { s.addEventListener('change', filtrar); });
    fil.addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-limpiar]').addEventListener('click', function () { sels.forEach(function (s) { s.value = ''; }); filtrar(); sels[0].focus(); });
  }

  /* familias de recursos */
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (x) { x.classList.toggle('on', x === t); x.setAttribute('aria-pressed', String(x === t)); });
      var c = t.getAttribute('data-cat');
      $$('.pli').forEach(function (p) { p.classList.toggle('hide', c !== 'all' && (p.getAttribute('data-cat') || '').split(' ').indexOf(c) < 0); });
    });
  });

  /* ficha lateral */
  var mdl = $('.mdl');
  if (mdl) {
    var pn = $('.pn .bd', mdl), lastF;
    $$('.pc').forEach(function (c) {
      c.addEventListener('click', function () {
        lastF = c; pn.innerHTML = $('template', c.parentNode).innerHTML;
        mdl.classList.add('on'); mdl.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; $('.x', mdl).focus();
      });
    });
    var close = function () { mdl.classList.remove('on'); mdl.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; if (lastF) lastF.focus(); };
    $$('[data-mclose]', mdl).forEach(function (b) { b.addEventListener('click', close); });
    mdl.addEventListener('click', function (e) { if (e.target.closest('[data-solicitar]')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mdl.classList.contains('on')) close(); });
    mdl.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = $$('a,button', mdl), d = document.activeElement;
      if (e.shiftKey && d === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* video en grande */
  $$('.lbx').forEach(function (b) {
    b.addEventListener('click', function () {
      var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<button type="button" aria-label="Cerrar">&times;</button><video controls autoplay playsinline src="' + b.getAttribute('data-video') + '"></video>';
      lb.setAttribute('aria-label', 'Video'); document.body.appendChild(lb); lb.offsetHeight; lb.classList.add('on'); $('button', lb).focus();
      var shut = function () { lb.classList.remove('on'); setTimeout(function () { lb.remove(); }, 300); b.focus(); document.removeEventListener('keydown', k); };
      var k = function (e) { if (e.key === 'Escape') shut(); };
      document.addEventListener('keydown', k);
      lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'BUTTON') shut(); });
    });
  });

  /* WhatsApp en teléfono: aparece al pasar la portada y se va en el pie */
  var waf = $('.waf'), top1 = $('main > section'), pie = $('.ft');
  if (waf && 'IntersectionObserver' in window) {
    var ver = [true, false], obs = function (i) { return function (es) { ver[i] = es[es.length - 1].isIntersecting; waf.classList.toggle('on', !ver[0] && !ver[1]); }; };
    new IntersectionObserver(obs(0)).observe(top1); new IntersectionObserver(obs(1)).observe(pie);
  }

  /* formularios */
  var REGLA = {
    nombre: function (v) { return v.length > 1 ? '' : 'Escribe tu nombre.'; },
    correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Revisa tu correo.'; },
    telefono: function (v) { var n = v.replace(/\D/g, '').length; return n >= 8 && n <= 15 ? '' : 'Escribe un teléfono de 8 dígitos o más.'; }
  };
  $$('form.frm').forEach(function (f) {
    var val = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
    var marcar = function (n) { var el = f.elements[n], m = REGLA[n](val(n)); el.classList.toggle('er', !!m); el.setAttribute('aria-invalid', String(!!m)); $('.err', el.parentNode).textContent = m; return !m; };
    f.addEventListener('input', function (e) { if (REGLA[e.target.name] && e.target.classList.contains('er')) marcar(e.target.name); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (['nombre', 'correo', 'telefono'].map(marcar).indexOf(false) > -1) { $('.er', f).focus(); return; }
      var datos = { nombre: (val('nombre') + ' ' + val('apellido')).trim(), correo: val('correo'), telefono: val('telefono') }, extra = [];
      [['empresa', 'Empresa'], ['puesto', 'Puesto'], ['pais', 'País de la obra'], ['necesidad', 'Necesito'], ['obra', 'Tipo de obra'], ['etapa', 'Etapa'], ['mensaje', 'Datos de la obra']].forEach(function (x) { if (val(x[0]) && (x[0] !== 'necesidad' || f.hasAttribute('data-gracias'))) extra.push(x[1] + ': ' + val(x[0])); });
      if (f.hasAttribute('data-gracias')) {
        var t = ['Hola, soy ' + datos.nombre + '. Quiero solicitar una cotización.'].concat(extra, 'Correo: ' + datos.correo, 'Teléfono: ' + datos.telefono).join('\n');
        try { sessionStorage.setItem('elastec_solicitud', t); } catch (x) { }
        location.href = 'gracias.html'; return;
      }
      window.Solicitud.abrir(val('necesidad') || f.getAttribute('data-tema'), datos, extra);
    });
  });
  var res = $('[data-resumen]');
  if (res) { var s = null; try { s = sessionStorage.getItem('elastec_solicitud'); } catch (x) { } if (s) { res.textContent = s; $('[data-enviar]').href = 'https://wa.me/50687699191?text=' + encodeURIComponent(s); } }

  /* los videos fuera de pantalla no cargan ni corren */
  var vids = $$('video[autoplay],video[data-v]');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) vids.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
  else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '200px' });
    /* primero baja la película de portada; las demás esperan a que esté lista o a que la persona baje */
    var port = vids.filter(function (v) { return v.closest('.bgv'); }), otras = vids.filter(function (v) { return !v.closest('.bgv'); }), ya = false;
    var sigue = function () { if (ya) return; ya = true; window.removeEventListener('scroll', sigue); otras.forEach(function (v) { io.observe(v); }); };
    port.forEach(function (v) { io.observe(v); });
    if (!port.length || port[0].readyState > 3) sigue();
    else { port[0].addEventListener('canplaythrough', sigue); window.addEventListener('scroll', sigue, { passive: true }); }
  }
})();
