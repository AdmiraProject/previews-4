/* Labor Mexicana · versión 2 */
(() => {
  const d = document, root = d.documentElement, $ = (s, e = d) => e.querySelector(s), $$ = (s, e = d) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, EXPO = 'cubic-bezier(.22,1,.36,1)';
  const FAQ_MS = 300, FAQ_EASE = 'ease';
  root.classList.add('js');

  /* encabezado */
  const hd = $('.hd'), s1 = $('.s1'), s2 = $('.s2'), wide = matchMedia('(min-width:768px)');
  const head = () => { const w = wide.matches; hd.classList.toggle('is-scrolled', w && s1.getBoundingClientRect().bottom <= 0); hd.classList.toggle('is-small', w && s2.getBoundingClientRect().top < 0); };
  [s1, s2].forEach(s => new IntersectionObserver(head, { threshold: 0 }).observe(s)); wide.addEventListener('change', head); head();

  /* menú desplegable */
  $$('.dd').forEach(dd => {
    const b = $('.dd__b', dd), tabs = $$('.dt', dd), pans = $$('.dp', dd); let last = [0, 0], t;
    const set = i => { tabs.forEach((x, n) => x.classList.toggle('is-on', n === i)); pans.forEach((x, n) => x.classList.toggle('is-on', n === i)); };
    const sync = () => b.setAttribute('aria-expanded', String(dd.matches(':hover,:focus-within,.is-open') && !dd.classList.contains('is-closed')));
    const close = () => { dd.classList.add('is-closed'); dd.classList.remove('is-open'); sync(); };
    b.addEventListener('click', () => { const o = !dd.classList.contains('is-open'); dd.classList.toggle('is-open', o); dd.classList.toggle('is-closed', !o); sync(); });
    dd.addEventListener('mouseenter', () => { dd.classList.remove('is-closed'); sync(); });
    dd.addEventListener('mouseleave', () => { dd.classList.remove('is-open'); setTimeout(sync); });
    dd.addEventListener('focusin', () => { if (d.activeElement !== b) dd.classList.remove('is-closed'); sync(); });
    dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) { dd.classList.remove('is-open', 'is-closed'); setTimeout(sync); } });
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); b.focus(); close(); } });
    dd.addEventListener('mousemove', e => { last = [e.clientX, e.clientY]; });
    tabs.forEach((x, i) => {
      x.addEventListener('mouseenter', e => { // triángulo seguro: 75px de margen, 220ms
        clearTimeout(t); const r = $('.dp.is-on', dd).getBoundingClientRect(), a = last, p = [e.clientX, e.clientY];
        const slope = (c) => (c[1] - a[1]) / Math.max(1, c[0] - a[0]);
        const aiming = p[0] > a[0] && (p[1] - a[1]) / Math.max(1, p[0] - a[0]) > slope([r.left, r.top - 75]) && (p[1] - a[1]) / Math.max(1, p[0] - a[0]) < slope([r.left, r.bottom + 75]);
        t = setTimeout(() => set(i), aiming ? 220 : 0);
      });
      x.addEventListener('mouseleave', () => clearTimeout(t)); x.addEventListener('focus', () => set(i));
    });
  });

  /* menú móvil */
  const mb = $('.mb');
  if (mb) {
    const box = $('.mb__b', mb), pill = $('.mb__p', mb), sheet = $('.mb__s', mb), op = $('.mb__m', mb), x = $('.mb__x', mb);
    const size = o => { const e = o ? sheet : pill; box.style.width = e.offsetWidth + 'px'; box.style.height = e.offsetHeight + 'px'; };
    const set = (o, f) => { box.classList.toggle('is-open', o); pill.inert = o; sheet.inert = !o; op.setAttribute('aria-expanded', String(o)); size(o); if (f) (o ? x : op).focus({ preventScroll: true }); };
    box.style.transition = 'none'; set(false); requestAnimationFrame(() => requestAnimationFrame(() => { box.style.transition = ''; }));
    d.fonts && d.fonts.ready.then(() => size(box.classList.contains('is-open')));
    op.addEventListener('click', () => set(true, 1)); x.addEventListener('click', () => set(false, 1));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('is-open')) set(false, 1); });
    d.addEventListener('click', e => { if (box.classList.contains('is-open') && !box.contains(e.target)) set(false); });
    addEventListener('resize', () => size(box.classList.contains('is-open')));
  }

  /* botones con texto en dos líneas */
  const wrapCheck = () => $$('.btn').forEach(b => { b.classList.remove('is-wrapped'); const l = $('span', b); if (!l || !l.offsetParent) return; const r = d.createRange(); r.selectNodeContents(l); const tops = new Set([...r.getClientRects()].map(c => Math.round(c.top))); if (tops.size > 1) b.classList.add('is-wrapped'); });
  wrapCheck(); d.fonts && d.fonts.ready.then(wrapCheck); let rw; addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(wrapCheck, 120); });

  /* aparición */
  if (!still && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(es => { const n = new Map(); es.filter(e => e.isIntersecting).sort((a, b) => a.target.compareDocumentPosition(b.target) & 4 ? -1 : 1).forEach(e => { const k = e.target.closest('section'), i = n.get(k) || 0; n.set(k, i + 1); e.target.style.setProperty('--d', i * 70 + 'ms'); e.target.removeAttribute('data-idle'); seen.unobserve(e.target); }); }, { rootMargin: '0px 0px -10% 0px' });
    $$('[data-r]').forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom < 0) return; e.setAttribute('data-idle', ''); seen.observe(e); });
    requestAnimationFrame(() => $$('[data-reveal]').forEach(e => e.setAttribute('data-armed', '')));
    const sl = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); sl.unobserve(e.target); } }), { threshold: .2 }); $$('.slide').forEach(e => sl.observe(e));
    addEventListener('beforeprint', () => { $$('[data-idle]').forEach(e => e.removeAttribute('data-idle')); });
  } else $$('.slide').forEach(e => e.classList.add('is-in'));

  /* testimonios que alternan: 5 s */
  const inView = (el, cb, o) => new IntersectionObserver(([e]) => cb(e.isIntersecting), o).observe(el);
  $$('[data-rotate]').forEach(w => {
    const cards = $$('.tc__c', w), lanes = [cards.filter((_, i) => i % 2 === 0), cards.filter((_, i) => i % 2)], at = [0, 0]; let lane = 1, view = false, hold = false;
    if (still) return; inView(w, v => { view = v; });
    ['mouseenter', 'focusin'].forEach(n => w.addEventListener(n, () => { hold = true; })); ['mouseleave', 'focusout'].forEach(n => w.addEventListener(n, () => { hold = false; }));
    setInterval(() => { if (!view || hold || d.hidden) return; const l = lanes[lane]; if (l.length > 1) { l[at[lane]].classList.add('is-off'); at[lane] = (at[lane] + 1) % l.length; l[at[lane]].classList.remove('is-off'); } lane = 1 - lane; }, 5000);
  });

  /* logotipos: cada 1.5 s dos celdas intercambian marca */
  $$('[data-swap]').forEach(w => {
    const im = $$('img', w); let view = false, q = []; if (still || im.length < 2) return; inView(w, v => { view = v; });
    const keys = ['src', 'width', 'height', 'alt', 'style'];
    setInterval(() => { if (!view || d.hidden) return; if (q.length < 2) q = im.map((_, i) => i).sort(() => Math.random() - .5); const p = [q.pop(), q.pop()].map(i => im[i]);
      // cada celda funde la marca que sale con la que entra: nunca queda un hueco
      const v = p.map(e => keys.map(k => e.getAttribute(k)));
      p.forEach((e, n) => { const o = e.cloneNode(); e.loading = o.loading = 'eager'; o.alt = ''; o.setAttribute('aria-hidden', 'true'); o.classList.add('is-out'); e.after(o); keys.forEach((k, j) => e.setAttribute(k, v[1 - n][j])); e.classList.add('is-in');
        const go = () => requestAnimationFrame(() => { void o.offsetWidth; e.classList.remove('is-in'); o.style.opacity = 0; setTimeout(() => o.remove(), 260); }); e.decode ? e.decode().then(go, go) : go(); });
    }, 1500);
  });

  /* marquesina: 55 px/s */
  $$('.mq__t').forEach(t => { if (still) return; const f = () => t.style.setProperty('--mt', t.scrollWidth * .5 / 55 + 's'); f(); $$('img', t).forEach(i => i.complete || i.addEventListener('load', f, { once: true })); addEventListener('load', f); });

  /* pestañas */
  $$('[data-tabs]').forEach(g => {
    const list = $('[role=tablist]', g), tabs = $$('[role=tab]', list), ind = $('.ind', g), pans = tabs.map(t => d.getElementById(t.getAttribute('aria-controls'))), fade = g.hasAttribute('data-fade'); let cur = 0;
    const move = an => { const t = tabs[cur]; if (!an) ind.style.transitionProperty = 'none'; ind.style.width = t.getBoundingClientRect().width + 'px'; ind.style.translate = t.offsetLeft - (ind.parentElement === list ? 0 : list.scrollLeft) + 'px'; if (!an) { ind.offsetWidth; ind.style.transitionProperty = ''; } };
    const go = (i, f) => { if (i === cur) return; const box = pans[cur].parentElement, h0 = box.offsetHeight; cur = i;
      tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; pans[n].hidden = n !== i; });
      $$('[data-idle]', pans[i]).forEach(e => e.removeAttribute('data-idle')); move(true); wrapCheck();
      const t = tabs[i]; if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); if (f) t.focus({ preventScroll: true });
      if (fade && !still) { pans[i].animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: EXPO }); const h1 = box.offsetHeight; if (h0 !== h1) { box.style.overflow = 'hidden'; box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 500, easing: EXPO }).onfinish = () => { box.style.overflow = ''; }; } } };
    tabs.forEach((t, i) => { t.addEventListener('click', () => go(i)); t.addEventListener('keydown', e => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n == null) return; e.preventDefault(); go((n + tabs.length) % tabs.length, 1); }); });
    if (ind.parentElement !== list) list.addEventListener('scroll', () => move(false), { passive: true });
    move(false); d.fonts && d.fonts.ready.then(() => move(false)); addEventListener('resize', () => move(false));
  });

  /* acordeones con altura */
  const slideH = (p, o, ms, ease, done) => { const h = p.getBoundingClientRect().height; p.getAnimations().forEach(a => a.cancel()); done(); const to = o ? p.scrollHeight : 0; if (still) return; p.animate([{ height: h + 'px' }, { height: to + 'px' }], { duration: ms, easing: ease }); };
  $$('.fi').forEach(i => { const b = $('button', i), p = $('.fi__a', i), sync = o => { i.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); p.inert = !o; }; sync(i.classList.contains('is-open'));
    b.addEventListener('click', () => { const o = !i.classList.contains('is-open'); if (o) $$('.fi.is-open').forEach(n => { if (n !== i) $('button', n).click(); }); slideH(p, o, FAQ_MS, FAQ_EASE, () => sync(o)); }); });
  $$('.oa>div').forEach(i => { const b = $('button', i), p = $('.oa__p', i); p.inert = true; b.addEventListener('click', () => { const o = !i.classList.contains('is-open'); slideH(p, o, 300, 'ease', () => { i.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); p.inert = !o; }); }); });

  /* video de muestra: reproduce al pulsar */
  $$('[data-video]').forEach(v => { const m = $('video', v), b = $('.vd__b', v), s = () => { const on = !m.paused; b.classList.toggle('is-on', on); b.setAttribute('aria-label', on ? b.dataset.off : b.dataset.on); b.setAttribute('aria-pressed', String(on)); };
    b.addEventListener('click', () => { m.paused ? m.play().catch(() => {}) : m.pause(); }); m.addEventListener('click', () => b.click()); ['play', 'pause', 'ended'].forEach(n => m.addEventListener(n, s)); new IntersectionObserver(([e]) => { if (!e.isIntersecting) m.pause(); }).observe(m); });

  /* video del mosaico: en silencio al entrar en pantalla; al pulsar, desde el inicio y con sonido */
  $$('[data-reel]').forEach(n => {
    const v = $('video', n), b = $('button', n), a = $('button>span', n), o = $('img', n); let on = false, seen = false;
    const sync = () => { const idle = !on || v.paused; a.classList.toggle('is-0', !idle); o.classList.toggle('is-0', seen); b.setAttribute('aria-label', idle ? b.dataset.on : b.dataset.off); };
    const soft = () => { if (on || still) return; v.muted = true; v.play().catch(() => {}); };
    b.addEventListener('click', () => { if (on) { v.paused ? v.play().catch(() => {}) : v.pause(); } else { on = true; v.muted = false; v.volume = 1; v.currentTime = 0; v.play().catch(() => {}); } sync(); });
    const paint = () => { seen = true; sync(); }; // el póster se retira cuando ya hay un cuadro pintado
    v.requestVideoFrameCallback ? v.requestVideoFrameCallback(paint) : v.addEventListener('timeupdate', paint, { once: true });
    ['play', 'pause'].forEach(e => v.addEventListener(e, sync)); v.addEventListener('ended', () => { on = false; v.muted = true; v.currentTime = 0; soft(); sync(); });
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!on) { v.currentTime = 0; soft(); } } else v.pause(); }), { threshold: .4 }).observe(n); sync();
  });

  /* cookies: la elección se guarda en este navegador; ninguna medición se carga desde aquí */
  const ck = $('.ck');
  if (ck) {
    const KEY = 'lm-cookies', pre = $('.ck__s', ck), pb = $('[data-ck=prefs]', ck), get = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
    const save = (m, a) => { const c = { necesarias: true, medicion: m, anuncios: a }; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} ck.hidden = true; dispatchEvent(new CustomEvent('lm:cookies', { detail: c })); };
    const boxes = $$('input[name]', ck), open = () => { const c = get() || {}; boxes.forEach(b => { b.checked = !!c[b.name]; }); ck.hidden = false; };
    $('[data-ck=all]', ck).addEventListener('click', () => save(true, true)); $('[data-ck=none]', ck).addEventListener('click', () => save(false, false));
    pb.addEventListener('click', () => { if (pre.hidden) { pre.hidden = false; pb.textContent = pb.dataset.save; pb.setAttribute('aria-expanded', 'true'); } else save(boxes[0].checked, boxes[1].checked); });
    $$('[data-cookies]').forEach(b => b.addEventListener('click', () => { open(); $('button', ck).focus(); })); if (!get()) open();
  }

  /* secuencia de ÁRBOL */
  const hf = $('[data-flow]');
  if (hf && !still) {
    let T = [], live = false, hide; const at = (ms, f) => T.push(setTimeout(f, ms)), stop = () => { T.forEach(clearTimeout); T = []; };
    const typed = $('[data-typed]', hf), text = typed.textContent, cur = $('.hcur', hf), stage = $('.hf__s', hf), pill = $('.hp', hf), slot = $('.hf__slot', hf), rep = $('.hrep', hf), card = n => $(`[data-card=${n}]`, hf);
    const mid = e => { const a = stage.getBoundingClientRect(), b = e.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 }; };
    const off = () => Math.round($('.hf__w', hf).clientWidth * .25);
    const place = () => { const r = card('request'), t = mid(slot), v = typed.textContent; typed.textContent = text; const b = r.getBoundingClientRect(), bw = r.offsetWidth, bh = r.offsetHeight; typed.textContent = v; const s = stage.getBoundingClientRect(), big = s.width >= 480; let x = big ? t.x + off() + 20 : t.x + off() - 20 - bw, y = t.y + (big ? 52 : 40); const lo = Math.max(-24, 16 - s.left), hi = d.documentElement.clientWidth - 16 - bw - s.left; x = Math.min(Math.max(lo, x), Math.max(lo, hi)); y = Math.min(Math.max(-24, y), Math.max(-24, s.height - bh + 24));
      r.style.top = Math.round(y) + 'px'; if (big) { r.removeAttribute('data-tail'); r.style.right = 'auto'; r.style.left = Math.round(x) + 'px'; } else { r.setAttribute('data-tail', 'right'); r.style.left = 'auto'; r.style.right = Math.round(s.width - x - bw) + 'px'; } };
    const goTo = (e, dx = 0, dy = 0) => { const m = mid(e); clearTimeout(hide); cur.setAttribute('data-visible', ''); cur.style.translate = `${Math.round(m.x + dx - 3)}px ${Math.round(m.y + dy - 3)}px`; }, fadeCur = ms => { clearTimeout(hide); hide = setTimeout(() => cur.removeAttribute('data-visible'), ms); T.push(hide); };
    const press = e => { clearTimeout(hide); cur.setAttribute('data-visible', ''); cur.setAttribute('data-pressing', ''); if (e) e.setAttribute('data-pressed', ''); at(260, () => cur.removeAttribute('data-pressing')); };
    const show = (n, ms) => at(ms, () => card(n).setAttribute('data-shown', '')), gone = (n, ms) => at(ms, () => card(n).removeAttribute('data-shown')), repPos = () => { rep.style.bottom = Math.round(stage.clientHeight - card('ship').offsetTop + 16) + 'px'; };
    const play = () => { stop(); rep.hidden = true; hf.classList.remove('is-playing', 'is-typed'); hf.removeAttribute('data-phase'); $$('[data-shown],[data-passed]', hf).forEach(e => { e.removeAttribute('data-shown'); e.removeAttribute('data-passed'); }); cur.removeAttribute('data-visible'); cur.removeAttribute('data-pressing'); pill.removeAttribute('data-hovered'); pill.removeAttribute('data-pressed'); hf.offsetHeight;
      hf.style.setProperty('--bd', '8800ms'); hf.dataset.phase = 'await'; hf.classList.add('is-playing'); typed.textContent = ''; cur.style.translate = `${stage.clientWidth - 32}px ${stage.clientHeight + 40}px`;
      at(500, () => goTo(slot, off(), 34)); at(1600, () => { press(); fadeCur(4400); }); at(1900, () => { place(); card('request').setAttribute('data-shown', ''); });
      at(2100, () => { let i = 0; const iv = setInterval(() => { typed.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(iv); hf.classList.add('is-typed'); } }, 40); T.push(iv); });
      at(4500, () => $('.hc__th', hf).setAttribute('data-shown', '')); gone('request', 6000); show('work', 6400); gone('work', 9600); show('ship', 10000); at(10000, () => goTo(pill)); at(10900, () => pill.setAttribute('data-hovered', '')); at(11200, () => { press(pill); pill.removeAttribute('data-hovered'); fadeCur(900); }); at(11500, () => { hf.dataset.phase = 'check'; });
      $$('.hr', hf).forEach((r, i) => { at(11600 + i * 600, () => r.setAttribute('data-shown', '')); at(12400 + i * 600, () => r.setAttribute('data-passed', '')); }); at(14400, () => { hf.dataset.phase = 'done'; }); at(16200, () => { repPos(); rep.hidden = false; }); };
    const start = () => { if (!d.hidden && !hf.classList.contains('is-playing')) play(); }, halt = () => { stop(); hf.classList.remove('is-playing'); typed.textContent = text; };
    rep.addEventListener('click', play); addEventListener('resize', () => { if (!rep.hidden) repPos(); }); inView(hf, v => { live = v; v ? start() : halt(); }, { threshold: .15 }); d.addEventListener('visibilitychange', () => (!d.hidden && live ? start() : halt()));
  }
})();
