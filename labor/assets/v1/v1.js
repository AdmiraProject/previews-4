(function () {
  const d = document, root = d.documentElement, $ = (s, r) => (r || d).querySelector(s), $$ = (s, r) => [...(r || d).querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width:768px)');
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };

  /* header dropdown: opens on click, closes on leave, outside click or Escape */
  const dd = $('.dd'), db = $('.hd__dd>button');
  const drop = v => { dd.classList.toggle('is-open', v); db.setAttribute('aria-expanded', String(v)); };
  if (dd) {
    db.addEventListener('click', () => drop(!dd.classList.contains('is-open')));
    $('.hd__dd').addEventListener('mouseleave', () => drop(false));
    d.addEventListener('click', e => { if (!e.target.closest('.hd__dd') || e.target.closest('.dd a')) drop(false); });
    $('.hd__dd').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.hd__dd')) drop(false); });
  }
  /* mobile menu */
  const mn = $('#mn'), mb = $('.hd__m'), openLabel = mb.getAttribute('aria-label');
  const menu = v => { root.classList.toggle('is-menu', v); mn.inert = !v; mb.setAttribute('aria-expanded', String(v)); mb.setAttribute('aria-label', v ? mb.dataset.x : openLabel); [...d.body.children].forEach(x => { if (!x.matches('.hd,.mn,script,.lf')) x.inert = v; }); };
  /* Tab goes round inside the open menu: logo, close, links */
  d.addEventListener('keydown', e => { if (e.key !== 'Tab' || !root.classList.contains('is-menu')) return; const f = $$('.hd a,.hd button,.mn a,.mn button').filter(x => x.getClientRects().length && !x.closest('[inert],.dd')), a = d.activeElement, i = f.indexOf(a); if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });
  mb.addEventListener('click', () => menu(!root.classList.contains('is-menu')));
  mn.addEventListener('click', e => { if (e.target.closest('a,[data-book]')) menu(false); });
  const ac = $('.mn__a'), sub = $('.mn__s'); sub.inert = true;
  ac.addEventListener('click', () => { const v = ac.getAttribute('aria-expanded') !== 'true'; ac.setAttribute('aria-expanded', String(v)); sub.inert = !v; sub.style.height = v ? sub.scrollHeight + 'px' : '0'; });
  d.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (root.classList.contains('is-menu')) { menu(false); mb.focus(); } if (dd && dd.classList.contains('is-open')) { drop(false); db.focus(); } });
  matchMedia('(min-width:991px)').addEventListener('change', e => { if (e.matches) menu(false); });

  /* reveals. Anything above the viewport counts as seen, so a fast scroll never leaves a gap */
  const late = [], seen = (els, cls, opt, again, wait) => {
    if (!els.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      const on = e.isIntersecting || (!again && e.boundingClientRect.top < 0);
      if (on) { if (wait) setTimeout(() => e.target.classList.add(cls), wait); else e.target.classList.add(cls); if (!again) io.unobserve(e.target); } else if (again) e.target.classList.remove(cls);
    }), opt);
    els.forEach(x => { io.observe(x); if (!again) late.push([x, cls]); });
  };
  seen($$('.rise'), 'is-in', { rootMargin: '0px 0px 42px 0px' }, true);
  seen($$('.bu__c'), 'x', { rootMargin: '0px 0px -8% 0px' }, false);
  $$('.bu__c').forEach(b => new MutationObserver(() => $('[data-bub]', b).classList.add('is-in')).observe(b, { attributes: true, attributeFilter: ['class'] }));
  seen($$('.he--h .he__h,.lt__h'), 'go', {}, false, 1000);

  /* scroll linked: hero media grows 1 to 1.1, sticky lists change their active item */
  const media = $('[data-scrub]'), st = $$('[data-sticky]').map(s => ({ s, at: +s.dataset.sticky, items: $$('.pl__l>li,.wh__l>li', s), pics: $$('.pl__m,.wh__m', s), i: 0 }));
  let tick = false, top0 = 0;
  const place = () => { if (media) { media.style.transform = ''; const r = media.getBoundingClientRect(); top0 = r.top + scrollY; media._h = r.height; } };
  const run = () => {
    tick = false; const vh = innerHeight;
    for (let k = late.length; k--;) { const [x, c] = late[k]; if (x.getBoundingClientRect().bottom < 0) { x.classList.add(c); late.splice(k, 1); } else if (x.classList.contains(c)) late.splice(k, 1); }
    if (media && wide.matches && !still) { const a = top0 - vh / 2, b = top0 + media._h / 2 - vh / 2; media.style.transform = `scale(${(1 + .1 * Math.min(1, Math.max(0, (scrollY - a) / (b - a)))).toFixed(4)})`; }
    st.forEach(o => { let n = 0; o.items.forEach((x, i) => { if (x.getBoundingClientRect().top < vh * o.at) n = i; }); if (n !== o.i) { o.i = n; [o.items, o.pics].forEach(l => l.forEach((x, i) => x.classList.toggle('is-on', i === n))); } });
  };
  const ask = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
  place(); run(); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { place(); ask(); }); addEventListener('load', () => { place(); ask(); });

  /* sliders: drag with resistance, snap, arrows, keyboard focus */
  $$('[data-slider]').forEach(s => {
    const t = $('.sl__t', s), sl = [...t.children]; let i = 0, x0 = null, y0 = 0, dx = 0, moved = false;
    const step = () => sl.length > 1 ? sl[1].offsetLeft - sl[0].offsetLeft : 0, last = () => { const vis = Math.floor((s.clientWidth - sl[0].offsetLeft) / step()); return Math.max(0, sl.length - Math.max(1, vis)); };
    const go = n => { i = Math.min(last(), Math.max(0, n)); t.style.transform = `translate3d(${-i * step()}px,0,0)`; $$('[data-dir]', s).forEach(b => b.setAttribute('aria-disabled', String(+b.dataset.dir < 0 ? i === 0 : i === last()))); };
    $$('[data-dir]', s).forEach(b => b.addEventListener('click', () => go(i + +b.dataset.dir)));
    s.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!k || e.target !== s) return; e.preventDefault(); go(i + k); });
    s.addEventListener('pointerdown', e => { if (e.button || e.target.closest('[data-dir]')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false; });
    addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; if (!moved) { if (Math.abs(e.clientY - y0) > 10 && Math.abs(e.clientY - y0) > Math.abs(dx)) { x0 = null; return; } if (Math.abs(dx) < 6) return; moved = true; s.classList.add('is-drag'); } const edge = (i === 0 && dx > 0) || (i === last() && dx < 0); t.style.transform = `translate3d(${-i * step() + dx * (edge ? .5 : 1)}px,0,0)`; });
    const up = () => { if (x0 === null) return; x0 = null; if (!moved) return; s.classList.remove('is-drag'); const w = step(), n = Math.round(-dx / w); go(i + (n || (Math.abs(dx) > 50 ? -Math.sign(dx) : 0))); setTimeout(() => { moved = false; }, 0); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    s.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    s.addEventListener('dragstart', e => e.preventDefault());
    t.addEventListener('focusin', e => { s.scrollLeft = 0; const k = sl.findIndex(x => x.contains(e.target)); if (k > -1 && e.target.matches(':focus-visible')) go(k); });
    addEventListener('resize', () => go(i)); go(0);
  });

  /* industry tags: small physics, circles and capsules reduced to rotated boxes made of discs */
  const box = $('[data-tags]');
  if (box) {
    const els = [...box.children];
    const play = () => {
      const W = box.clientWidth, H = box.clientHeight; box.style.height = H + 'px';
      const sz = els.map(e => [e.offsetWidth, e.offsetHeight]); box.classList.remove('is-wait'); box.classList.add('is-live');
      let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const B = els.map((e, k) => { const [w, h] = sz[k], n = Math.max(1, Math.ceil((w - h) / (h * .55)) + 1), m = w * h, r = h / 2; return { e, w, h, r, x: Math.min(W - w / 2, Math.max(w / 2, W * (.06 + .88 * ((k * 3) % els.length) / (els.length - 1)) + (rnd() - .5) * 60)), y: -h - k * h * .7, a: (rnd() - .5) * 1.1, vx: (rnd() - .5) * 60, vy: 0, va: 0, im: 1 / m, ii: 1 / (m * (w * w + h * h) / 12), d: Array.from({ length: n }, (_, j) => n === 1 ? 0 : -(w / 2 - r) + j * (w - h) / (n - 1)) }; });
      const push = (b, px, py, nx, ny, depth, c, qx, qy) => {
        const rx = px - b.x, ry = py - b.y, r2x = c ? px - c.x : 0, r2y = c ? py - c.y : 0;
        const vx = b.vx - b.va * ry - (c ? c.vx - c.va * r2y : 0), vy = b.vy + b.va * rx - (c ? c.vy + c.va * r2x : 0), vn = vx * nx + vy * ny;
        const rn = rx * ny - ry * nx, rn2 = r2x * ny - r2y * nx, k = b.im + rn * rn * b.ii + (c ? c.im + rn2 * rn2 * c.ii : 0);
        if (vn < 0) { const j = -vn * 1.12 / k, tx = -ny, ty = nx, vt = vx * tx + vy * ty, rt = rx * ty - ry * tx, rt2 = r2x * ty - r2y * tx, kt = b.im + rt * rt * b.ii + (c ? c.im + rt2 * rt2 * c.ii : 0), jt = Math.max(-j * .45, Math.min(j * .45, -vt / kt)), ix = nx * j + tx * jt, iy = ny * j + ty * jt; b.vx += ix * b.im; b.vy += iy * b.im; b.va += (rx * iy - ry * ix) * b.ii; if (c) { c.vx -= ix * c.im; c.vy -= iy * c.im; c.va -= (r2x * iy - r2y * ix) * c.ii; } }
        const p = Math.max(0, depth - .4) * .35, s = c ? b.im + c.im : b.im; b.x += nx * p * b.im / s; b.y += ny * p * b.im / s; if (c) { c.x -= nx * p * c.im / s; c.y -= ny * p * c.im / s; }
      };
      const sub = dt => {
        B.forEach(b => { b.vy += 2200 * dt; b.vx *= .998; b.va = (b.va - (Math.abs(b.a) > .5 ? Math.sign(b.a) * (Math.abs(b.a) - .5) * 60 * dt : 0)) * .985; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; });
        for (let q = 0; q < 6; q++) {
          B.forEach(b => { b.p = b.d.map(o => [b.x + Math.cos(b.a) * o, b.y + Math.sin(b.a) * o]); });
          for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], c = B[j], R = a.r + c.r; if (Math.hypot(a.x - c.x, a.y - c.y) > (a.w + c.w) / 2) continue; let best = null; a.p.forEach(u => c.p.forEach(v => { const dx = u[0] - v[0], dy = u[1] - v[1], l = Math.hypot(dx, dy) || .01; if (l < R && (!best || l < best[0])) best = [l, dx / l, dy / l, v]; })); if (best) push(a, best[3][0] + best[1] * c.r, best[3][1] + best[2] * c.r, best[1], best[2], R - best[0], c); }
          B.forEach(b => b.p.forEach(([x, y]) => { if (y + b.r > H) push(b, x, H, 0, -1, y + b.r - H); if (x - b.r < 0) push(b, 0, y, 1, 0, b.r - x); if (x + b.r > W) push(b, W, y, -1, 0, x + b.r - W); }));
        }
      };
      const draw = () => B.forEach(b => { b.e.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px,${(b.y - b.h / 2).toFixed(1)}px) rotate(${b.a.toFixed(3)}rad)`; });
      const flip = () => B.forEach(b => { b.a = ((b.a + Math.PI / 2) % Math.PI + Math.PI) % Math.PI - Math.PI / 2; });
      if (still) { for (let k = 0; k < 900; k++) sub(1 / 180); flip(); return draw(); }
      let n = 0; const loop = () => { for (let k = 0; k < 3; k++) sub(1 / 180); draw(); if (++n < 330) requestAnimationFrame(loop); }; box.parentElement.style.overflow = 'hidden'; loop();
    };
    if (!still) box.classList.add('is-wait');
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); (d.fonts && d.fonts.ready || Promise.resolve()).then(play); } }, { threshold: still ? 0 : .45 }).observe(box);
    let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 40) { w = innerWidth; box.classList.remove('is-live'); box.style.height = ''; els.forEach(e => { e.style.transform = ''; }); } });
  }

  /* floating video card with captions */
  const vc = $('[data-vc]');
  if (vc) {
    const v = $('video', vc), cap = $('.vc__t span', vc), cues = JSON.parse($('script', vc).textContent), loud = x => { v.muted = !x; vc.classList.toggle('is-loud', x); };
    const show = () => { const c = cues.find(q => v.currentTime >= q[0] && v.currentTime < q[1]), t = c ? c[2] : ''; if (cap.textContent !== t) cap.textContent = t; if (!vc.classList.contains('is-off')) (v.requestVideoFrameCallback && !v.paused ? v.requestVideoFrameCallback(show) : setTimeout(show, 120)); };
    show(); if (still) v.pause();
    $('.vc__o', vc).addEventListener('click', () => { if (vc.classList.contains('is-open')) return; vc.classList.add('is-open'); loud(true); const p = v.play(); if (p) p.catch(() => { loud(false); v.play().catch(() => {}); }); });
    $('.vc__v', vc).addEventListener('click', () => loud(v.muted)); $('.vc__x', vc).addEventListener('click', () => { v.pause(); loud(false); vc.classList.add('is-off'); const to = [$('.nb--cta'), mb].find(x => x.getClientRects().length); if (to) to.focus({ preventScroll: true }); });
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && vc.classList.contains('is-open') && !root.classList.contains('lf-open') && !$('.lf.is-open,dialog[open]')) { const f = vc.contains(d.activeElement); vc.classList.remove('is-open'); loud(false); if (f) $('.vc__o', vc).focus({ preventScroll: true }); } });
    /* phones: the card steps aside for the hero button, the cookie notice and the forms */
    const near = () => {
      if (vc.classList.contains('is-off')) return;
      const r = vc.getBoundingClientRect(), over = (x, m) => { if (!x || x.hidden) return false; const q = x.getBoundingClientRect(); return q.width > 0 && q.bottom > r.top - m && q.top < r.bottom + m && q.right > r.left - m && q.left < r.right + m; };
      const away = !wide.matches && !vc.classList.contains('is-open') && (over($('.he .ob'), 8) || over($('.ck__b'), 8) || $$('.fo form').some(f => { const q = f.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; }));
      if (away !== vc.classList.contains('is-away')) { vc.classList.toggle('is-away', away); if (!still) { if (away) v.pause(); else v.play().catch(() => {}); } }
    };
    near(); addEventListener('scroll', near, { passive: true }); addEventListener('resize', near); addEventListener('load', near); d.addEventListener('lm-ck', near); $('.vc__p', vc).addEventListener('click', () => loud(false));
  }
  if (still) $$('main video').forEach(v => v.pause());

  /* cookie notice: the choice is kept */
  const ck = $('[data-ck]');
  if (ck && !store.get('lm-cookies')) { ck.hidden = false; d.dispatchEvent(new Event('lm-ck')); $$('button', ck).forEach(b => b.addEventListener('click', () => { store.set('lm-cookies', b.className === 'ck__y' ? 'si' : 'no'); ck.remove(); d.dispatchEvent(new Event('lm-ck')); })); }
})();
