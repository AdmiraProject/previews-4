(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile menu ---------- */
  const nav = $('#nav'), burger = $('#burger');
  burger && burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  /* ---------- scroll spy on header links ---------- */
  const navLinks = $$('.nav-links a');
  const spyIds = ['especificaciones', 'aplicaciones', 'respaldo', 'preguntas', 'cotizacion'];
  const spy = () => {
    let cur = 'top';
    spyIds.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) cur = id; });
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur && cur !== 'top'));
  };

  /* ---------- quote CTAs: smooth scroll + focus first field ---------- */
  $$('[data-quote]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    $('#cotizacion').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => { const f = $('.qf-step:not([hidden]) input, .qf-step:not([hidden]) textarea'); f && f.focus({ preventScroll: true }); }, 800);
  }));
  $$('[data-privacy]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  /* ---------- lazy media videos: play only while visible ---------- */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
    else if (v.src) v.pause();
  }), { rootMargin: '200px 0px' });
  $$('video[data-src]').forEach(v => vio.observe(v));

  /* ---------- reveal ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => rio.observe(el));

  /* ---------- render anchors: detected from the PNG alpha (robust if the render file is replaced) ---------- */
  const FALLBACK = { mouth: [.62, .1], seal: [.09, .14], shoulder: [.68, .31], body: [.26, .57], wall: [.74, .77] };
  let anchors = FALLBACK;
  const detect = img => {
    try {
      const W = 240, H = Math.round(W * img.naturalHeight / img.naturalWidth);
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H).data;
      const rows = [];
      let haloL = null;
      for (let y = 0; y < H; y++) {
        let L = -1, R = -1;
        for (let i = 0; i < W; i++) {
          const k = (y * W + i) * 4, a = d[k + 3], mx = Math.max(d[k], d[k + 1], d[k + 2]), mn = Math.min(d[k], d[k + 1], d[k + 2]);
          if (a > 220 && mx - mn < 28 && mx > 120) { if (L < 0) L = i; R = i; }
          if (y < H * .3 && a > 60 && mx - mn > 80 && (!haloL || i < haloL[0])) haloL = [i, y];
        }
        rows.push([L, R]);
      }
      const w = rows.map(([L, R]) => L < 0 ? 0 : R - L);
      const maxW = Math.max(...w);
      const top = w.findIndex(v => v > 0);
      let bot = H - 1; while (bot > 0 && w[bot] < maxW * .5) bot--;
      const shY = w.findIndex((v, i) => i > top + 4 && v > maxW * .72);
      const span = bot - top;
      const at = (y, side) => { y = Math.round(y); const [L, R] = rows[y]; return [(side ? R : L) / W, y / H]; };
      const a = {
        mouth: at(top + Math.max(2, span * .03), 1),
        shoulder: at(shY, 1),
        body: at(top + span * .55, 0),
        wall: at(top + span * .8, 1),
        seal: haloL ? [haloL[0] / W + .01, haloL[1] / H] : FALLBACK.seal
      };
      if (Object.values(a).every(p => p.every(n => isFinite(n) && n >= 0 && n <= 1))) return a;
    } catch (e) {}
    return FALLBACK;
  };
  const place = () => {
    $$('.hot').forEach(h => { const p = anchors[h.dataset.part]; h.style.left = p[0] * 100 + '%'; h.style.top = p[1] * 100 + '%'; });
    $$('.d-pin').forEach(h => { const p = anchors[h.dataset.pin]; h.style.left = p[0] * 100 + '%'; h.style.top = p[1] * 100 + '%'; });
    drawLines();
  };

  /* ---------- 5 datos leader lines ---------- */
  const body = $('#dBody'), svg = $('#dLines'), dImg = $('#dBox img');
  function drawLines() {
    if (!body || !dImg || !dImg.complete || getComputedStyle(svg).display === 'none') return;
    const B = body.getBoundingClientRect(), I = dImg.getBoundingClientRect();
    if (!I.width) return;
    let s = '';
    $$('.d-lab', body).forEach(lab => {
      const p = anchors[lab.dataset.to], ax = I.left - B.left + p[0] * I.width, ay = I.top - B.top + p[1] * I.height;
      lab.style.setProperty('--y', ay + 'px');
      const left = lab.closest('.d-left');
      const r = lab.getBoundingClientRect();
      const lx = left ? r.right - B.left : r.left - B.left;
      const ly = ay;
      const mid = left ? Math.min(ax - 24, lx + (ax - lx) * .55) : Math.max(ax + 24, lx - (lx - ax) * .55);
      const dpath = `M${lx} ${ly}H${ax}`;
      s += `<path d="${dpath}"/><path class="dash" d="${dpath}"/><circle class="dot" cx="${ax}" cy="${ay}" r="6"/>`;
    });
    svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    svg.innerHTML = s;
  }
  const probe = new Image();
  probe.onload = () => { anchors = detect(probe); place(); };
  probe.onerror = place;
  probe.src = '../assets/sealround-120.png';
  dImg && dImg.addEventListener('load', drawLines);
  addEventListener('resize', () => requestAnimationFrame(drawLines));
  window.addEventListener('load', drawLines);

  /* ---------- editorial specs: active module drives the pinned render ---------- */
  const edCard = $('#edCard'), mods = $$('.ed-mod'), edNum = $('#edNum'), edLbl = $('#edLbl');
  const setStep = i => {
    if (!edCard || edCard.dataset.step === String(i)) return;
    edCard.dataset.step = i; edNum.textContent = '0' + (i + 1); edLbl.textContent = mods[i].dataset.lbl;
    mods.forEach((m, j) => m.classList.toggle('on', j === i));
  };
  const edScroll = () => {
    if (!mods.length) return;
    const mid = innerHeight * .55; let best = 0, bd = 1e9;
    mods.forEach((m, i) => { const r = m.getBoundingClientRect(), c = r.top + r.height / 2, dd = Math.abs(c - mid); if (dd < bd) { bd = dd; best = i; } });
    setStep(best);
  };

  /* ---------- film: moldes -> planta -> calidad -> render end card ---------- */
  const film = $('#film'), fv = $('#filmVid'), steps = $$('#filmSteps li'), fBtn = $('#filmPause');
  const clips = ['../assets/video/moldes.mp4', '../assets/video/planta.mp4', '../assets/video/calidad.mp4'];
  let ci = 0, endT = null, paused = false, started = false;
  const mark = i => steps.forEach((s, j) => s.classList.toggle('on', j === i));
  const playClip = i => {
    ci = i; film.classList.remove('end'); mark(i);
    fv.src = clips[i]; fv.play().catch(() => {});
  };
  const showEnd = () => {
    film.classList.add('end'); mark(3);
    endT = setTimeout(() => { if (!paused) playClip(0); }, 4200);
  };
  if (fv) {
    fv.addEventListener('ended', () => { if (ci < clips.length - 1) playClip(ci + 1); else showEnd(); });
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (!started) { started = true; if (!reduce) playClip(0); else showEnd(); } else if (!paused && !film.classList.contains('end')) fv.play().catch(() => {}); }
      else fv.pause();
    }), { threshold: .3 }).observe(film);
    fBtn.addEventListener('click', () => {
      paused = !paused;
      fBtn.textContent = paused ? 'Reproducir' : 'Pausa';
      fBtn.setAttribute('aria-label', paused ? 'Reproducir video' : 'Pausar video');
      if (paused) { fv.pause(); clearTimeout(endT); }
      else if (film.classList.contains('end')) playClip(0);
      else { if (!fv.src) playClip(0); else fv.play().catch(() => {}); }
    });
  }

  /* ---------- FAQ: one open at a time ---------- */
  const qas = $$('.qa');
  qas.forEach(q => q.addEventListener('toggle', () => { if (q.open) qas.forEach(o => { if (o !== q) o.open = false; }); }));

  /* ---------- multi-step quote form ---------- */
  const f = $('#quoteForm');
  if (f) {
    const qp = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const el = f.elements[k]; if (el) el.value = qp.get(k) || ''; });
    const titles = { 1: 'Tus datos de contacto', 2: 'Tu proyecto', 3: 'Comentarios y envío' };
    let step = 1;
    const fs = n => $(`.qf-step[data-step="${n}"]`, f);
    const go = n => {
      step = n; f.dataset.step = n;
      $$('.qf-step', f).forEach(s => s.hidden = +s.dataset.step !== n);
      $('#qfNum').textContent = n; $('#qfTitle').textContent = titles[n];
      $('#qfBar').style.width = (n / 3 * 100) + '%';
    };
    const checkFld = el => {
      const v = (el.value || '').trim();
      if (el.type === 'checkbox') return el.checked;
      if (el.type === 'radio') return !!f.querySelector(`input[name="${el.name}"]:checked`);
      if (!v) return false;
      if (el.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (el.type === 'tel') return v.replace(/\D/g, '').length >= 10;
      return true;
    };
    const validate = n => {
      let ok = true, first = null;
      $$('[required]', fs(n)).forEach(el => {
        const good = checkFld(el), wrap = el.closest('.fld');
        wrap.classList.toggle('bad', !good);
        if (!good) { ok = false; first = first || el; }
      });
      if (first) first.focus({ preventScroll: false });
      return ok;
    };
    f.addEventListener('input', e => { const w = e.target.closest('.fld'); if (w && w.classList.contains('bad') && checkFld(e.target)) w.classList.remove('bad'); });
    f.addEventListener('change', e => { const w = e.target.closest('.fld'); if (w && w.classList.contains('bad') && checkFld(e.target)) w.classList.remove('bad'); });
    $('#qfNext').addEventListener('click', () => { if (validate(step)) go(step + 1); });
    $('#qfPrev').addEventListener('click', () => go(Math.max(1, step - 1)));
    f.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && step < 3) { e.preventDefault(); $('#qfNext').click(); } });
    f.addEventListener('submit', e => {
      e.preventDefault();
      for (const n of [1, 2, 3]) if (!validate(n)) { go(n); validate(n); return; }
      const vol = f.querySelector('input[name="consumo"]:checked');
      const qualified = vol && vol.dataset.q === '1';
      const data = Object.fromEntries(new FormData(f).entries());
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'form_submit', sku: data.sku, consumo: data.consumo });
      if (qualified) window.dataLayer.push({ event: 'qualified_lead', sku: data.sku, consumo: data.consumo });
      $('#calBlock').hidden = !qualified;
      f.classList.add('sent');
      f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
    go(1);
  }

  /* ---------- mobile sticky CTA: after the hero CTAs, hidden while the form is in view ---------- */
  const mcta = $('#mcta'), heroBtns = $('#heroBtns'), quote = $('#cotizacion');
  let pastHero = false, formIn = false;
  const upd = () => mcta && mcta.classList.toggle('show', pastHero && !formIn);
  heroBtns && new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroBtns);
  quote && new IntersectionObserver(([e]) => { formIn = e.isIntersecting; upd(); }, { threshold: .05 }).observe(quote);

  const onScroll = () => { spy(); edScroll(); };
  document.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
