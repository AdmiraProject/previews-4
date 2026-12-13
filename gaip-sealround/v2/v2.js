/* SealRound 120 landing — v2 interactions. No backend. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mqMob = matchMedia('(max-width:767px)');
  const mqDesk = matchMedia('(min-width:1024px)');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  window.dataLayer = window.dataLayer || [];

  /* ---------- header scroll state + current section ---------- */
  const onScroll = () => document.body.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navLinks = $$('.nav__menu a');
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-cur', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = $(a.getAttribute('href')); if (s) secIO.observe(s); });

  /* ---------- mobile menu ---------- */
  const tog = $('#navToggle'), mnav = $('#mnav');
  const setM = open => { tog.setAttribute('aria-expanded', String(open)); tog.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); mnav.hidden = !open; };
  tog.addEventListener('click', () => setM(mnav.hidden));
  mnav.addEventListener('click', e => { if (e.target.closest('a')) setM(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mnav.hidden) setM(false); });

  /* ---------- privacy placeholder links ---------- */
  $$('[data-privacy]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  /* ---------- lazy videos: play only when visible (and active) ---------- */
  const ensureSrc = v => { if (!v.getAttribute('src') && v.dataset.src) { v.src = v.dataset.src; v.load(); } };
  const tryPlay = v => { if (!v || v.tagName !== 'VIDEO') return; ensureSrc(v); const p = v.play(); if (p) p.catch(() => {}); };
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target; v._vis = e.isIntersecting;
    const blade = v.closest('.blade');
    if (v.closest('.film')) return; // film handles its own playback
    if (e.isIntersecting && (!blade || blade.classList.contains('is-active'))) tryPlay(v);
    else if (!e.isIntersecting) v.pause();
  }), { rootMargin: '200px 0px' });
  $$('video[data-src]').forEach(v => vio.observe(v));

  /* ---------- logo marquee: duplicate set for seamless loop ---------- */
  $$('.logos__set').forEach(set => { const c = set.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(i => i.alt = ''); set.parentElement.appendChild(c); });

  /* ---------- specs: scroll-driven accordion + 5 datos diagram ---------- */
  const fa = $('[data-fa]');
  if (fa) {
    const rows = $$('.fa__row', fa), track = $('[data-fa-track]'), dg = $('[data-dg]');
    const prev = $('.fa__nav .arrow--prev'), next = $('.fa__nav .arrow--next'), count = $('.fa__count');
    const keyEls = $$('[data-k]', dg);
    let cur = -1;
    const setFA = i => {
      i = Math.max(0, Math.min(rows.length - 1, i));
      if (i === cur) return; cur = i;
      rows.forEach((r, k) => { r.classList.toggle('is-active', k === i); $('.fa__btn', r).setAttribute('aria-expanded', String(k === i)); });
      const keys = rows[i].dataset.keys.split(' ');
      dg.classList.add('is-init');
      dg.className = dg.className.replace(/\bk-\S+/g, '').trim();
      keys.forEach(k => dg.classList.add('k-' + k));
      keyEls.forEach(el => { el.classList.remove('is-on'); void el.getBoundingClientRect(); el.classList.toggle('is-on', keys.includes(el.dataset.k)); });
      prev.disabled = i === 0; next.disabled = i === rows.length - 1; count.textContent = `${i + 1} / ${rows.length}`;
    };
    const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navh')) + 36 || 114;
    const geo = () => { const b = track.getBoundingClientRect(); return { top: b.top + scrollY, span: Math.max(1, track.offsetHeight - innerHeight + navH()) }; };
    const onScrollFA = () => {
      if (!mqDesk.matches) return;
      const g = geo(); const p = Math.min(1, Math.max(0, (scrollY - g.top + navH()) / g.span));
      const n = rows.length, f = p * n, k = Math.min(n - 1, Math.floor(f));
      setFA(k);
      $$('.fa__prog', fa).forEach((b, i) => b.style.setProperty('--p', i < k ? 1 : i === k ? Math.min(1, f - k) : 0));
    };
    addEventListener('scroll', onScrollFA, { passive: true }); addEventListener('resize', onScrollFA);
    // start the diagram highlight once it scrolls into view (all 5 data visible before that)
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { if (cur < 0) { const c = 0; cur = -1; setFA(c); } onScrollFA(); o.disconnect(); } }), { threshold: .35 }).observe(dg);
    rows.forEach((r, k) => $('.fa__btn', r).addEventListener('click', () => {
      if (mqDesk.matches) { const g = geo(); scrollTo({ top: g.top - navH() + g.span * (k + .5) / rows.length, behavior: reduce ? 'auto' : 'smooth' }); }
      else setFA(k);
    }));
    prev.addEventListener('click', () => setFA(cur - 1));
    next.addEventListener('click', () => setFA(cur + 1));
    let sx = null; const media = $('.fa__media', fa);
    media.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    media.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) setFA(cur + (dx < 0 ? 1 : -1)); sx = null; });
  }

  /* ---------- blades ---------- */
  const bl = $('[data-blades]');
  if (bl) {
    const blades = $$('.blade', bl);
    const setB = i => {
      blades.forEach((b, k) => {
        const on = k === i; b.classList.toggle('is-active', on);
        $('.blade__tab', b).setAttribute('aria-expanded', String(on));
        const v = $('video', b); if (on) tryPlay(v); else v.pause();
      });
      bl.style.setProperty('--bt', blades.map((_, k) => k === i ? '1000fr' : '150fr').join(' '));
    };
    blades.forEach((b, k) => $('.blade__tab', b).addEventListener('click', () => setB(k)));
  }

  /* ---------- "Del molde al envase" film: moldes → planta → calidad → render, muted loop ---------- */
  const film = $('[data-film]');
  if (film) {
    const clips = $$('.film__clip', film), steps = $$('.film__steps li', film), pp = $('[data-film-pp]', film);
    const DUR = [4.5, 4.5, 4.5, 3.5];
    let idx = 0, t0 = 0, elapsed = 0, raf = 0, visible = false, paused = reduce;
    const show = i => {
      idx = i; elapsed = 0; t0 = performance.now();
      clips.forEach((c, k) => {
        c.classList.toggle('is-on', k === i);
        if (c.tagName === 'VIDEO') { if (k === i) { ensureSrc(c); try { c.currentTime = 0; } catch (e) {} if (!paused) tryPlay(c); } else c.pause(); }
      });
      // preload the next clip
      const nx = clips[(i + 1) % clips.length]; if (nx.tagName === 'VIDEO') ensureSrc(nx);
      steps.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-done', k < i); $('i', s).style.setProperty('--p', 0); });
    };
    const tick = now => {
      if (!paused && visible) {
        const t = elapsed + (now - t0) / 1000;
        $('i', steps[idx]).style.setProperty('--p', Math.min(1, t / DUR[idx]));
        if (t >= DUR[idx]) show((idx + 1) % clips.length);
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => { t0 = performance.now(); const c = clips[idx]; if (c.tagName === 'VIDEO') tryPlay(c); };
    const stop = () => { elapsed += (performance.now() - t0) / 1000; const c = clips[idx]; if (c.tagName === 'VIDEO') c.pause(); };
    new IntersectionObserver(es => es.forEach(e => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) { if (!raf) { show(0); raf = requestAnimationFrame(tick); } if (!paused) run(); }
      else if (!visible && was && !paused) stop();
    }), { threshold: .3 }).observe(film);
    const setPaused = p => {
      paused = p; film.classList.toggle('is-paused', p);
      pp.setAttribute('aria-label', p ? 'Reproducir video' : 'Pausar video');
      if (p) stop(); else run();
    };
    if (reduce) { film.classList.add('is-paused'); pp.setAttribute('aria-label', 'Reproducir video'); }
    pp.addEventListener('click', () => setPaused(!paused));
  }

  /* ---------- stats count-up ---------- */
  const stats = $('[data-stats]');
  if (stats && !reduce) {
    const nums = $$('[data-count]', stats);
    nums.forEach(n => n.textContent = (n.dataset.prefix || '') + '0');
    new IntersectionObserver((es, o) => es.forEach(e => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), D = 1200;
      const step = now => {
        const p = Math.min(1, (now - t0) / D), ease = 1 - Math.pow(1 - p, 3);
        nums.forEach(n => n.textContent = (n.dataset.prefix || '') + Math.round(+n.dataset.count * ease));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: .5 }).observe(stats);
  }

  /* ---------- reveal on scroll ---------- */
  const rvEls = $$('.sec-head, .logos__h, .fa__head, .panel__h, .panel__p, .stat, .tcard, .faq__head, .faq__item, .quote__copy, .qcard, .blades, .film');
  rvEls.forEach(el => el.classList.add('rv'));
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rvEls.forEach(el => rio.observe(el));

  /* ---------- multi-step quote form ---------- */
  const form = $('#qform'), done = $('#qdone');
  if (form) {
    // UTM capture
    const qs = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { if (form[k]) form[k].value = qs.get(k) || ''; });

    const stepsEls = $$('.qstep', form), N = stepsEls.length;
    const prev = $('#qPrev'), next = $('#qNext'), send = $('#qSend');
    const title = $('#qStepTitle'), count = $('#qCount'), bar = $('#qBar');
    let s = 0;
    const go = i => {
      s = i;
      stepsEls.forEach((f, k) => { f.hidden = k !== i; f.classList.toggle('is-on', k === i); });
      title.textContent = stepsEls[i].dataset.title; count.textContent = `${i + 1} / ${N}`;
      bar.style.width = ((i + 1) / N * 100) + '%';
      prev.disabled = i === 0; next.hidden = i === N - 1; send.hidden = i !== N - 1;
    };
    const bad = (el, on) => { const w = el.closest('.fld') || el.closest('.chk'); if (w) w.classList.toggle('is-bad', on); };
    const validStep = i => {
      let ok = true, first = null;
      const f = stepsEls[i];
      $$('input[required]:not([type=radio]):not([type=checkbox]), textarea[required]', f).forEach(el => {
        const v = el.value.trim();
        let b = !v;
        if (!b && el.type === 'email') b = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        if (!b && el.type === 'tel') b = v.replace(/\D/g, '').length < 10;
        bad(el, b); if (b) { ok = false; first = first || el; }
      });
      const radios = $$('input[type=radio][required]', f);
      if (radios.length) {
        const grp = radios[0].closest('.fld--group'); const b = !form.querySelector(`input[name="${radios[0].name}"]:checked`);
        grp.classList.toggle('is-bad', b); if (b) { ok = false; first = first || radios[0]; }
      }
      const chk = $('input[type=checkbox][required]', f);
      if (chk) { const b = !chk.checked; $('.fld__err--chk', f).classList.toggle('is-show', b); if (b) { ok = false; first = first || chk; } }
      if (first) first.focus();
      return ok;
    };
    next.addEventListener('click', () => { if (validStep(s)) { go(s + 1); const fi = $('input:not([type=hidden]), textarea', stepsEls[s]); fi && fi.focus({ preventScroll: true }); } });
    prev.addEventListener('click', () => go(Math.max(0, s - 1)));
    form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && s < N - 1) { e.preventDefault(); next.click(); } });
    $$('input, textarea', form).forEach(el => el.addEventListener('input', () => {
      bad(el, false);
      if (el.type === 'radio') el.closest('.fld--group').classList.remove('is-bad');
      if (el.type === 'checkbox') $('.fld__err--chk', form).classList.remove('is-show');
    }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      for (let i = 0; i < N; i++) if (!validStep(i)) { go(i); validStep(i); return; }
      const picked = form.querySelector('input[name="consumo"]:checked');
      const qualified = !!(picked && picked.hasAttribute('data-q'));
      const data = Object.fromEntries(new FormData(form).entries());
      window.dataLayer.push({ event: 'form_submit', form: 'cotizacion_sealround_120', sku: data.sku, consumo: data.consumo, utm_source: data.utm_source, utm_medium: data.utm_medium, utm_campaign: data.utm_campaign, utm_content: data.utm_content });
      if (qualified) window.dataLayer.push({ event: 'qualified_lead', sku: data.sku, consumo: data.consumo });
      $('#qcall').hidden = !qualified;
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
      $('#qcard').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
    go(0);
  }

  /* ---------- mobile sticky CTA: visible after the hero CTAs, hidden while the form is in view ---------- */
  const mcta = $('#mcta');
  if (mcta) {
    let heroVis = true, formVis = false;
    const upd = () => { const on = !heroVis && !formVis; mcta.classList.toggle('is-on', on); mcta.setAttribute('aria-hidden', String(!on)); $('a', mcta).tabIndex = on ? 0 : -1; };
    new IntersectionObserver(es => es.forEach(e => { heroVis = e.isIntersecting; upd(); })).observe($('#heroCtas'));
    new IntersectionObserver(es => es.forEach(e => { formVis = e.isIntersecting; upd(); }), { threshold: 0 }).observe($('#cotizacion'));
  }
})();
