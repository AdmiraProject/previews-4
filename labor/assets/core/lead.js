/* Lead popup shared by both versions: 1) name, email, phone → 2) Calendly inline, prefilled → 3) confirmation after a real booking.
   Trigger: any [data-book] element (optional data-topic="bpo|staffing|shelter"); page default comes from <body data-topic>.
   In-page forms: <form data-lf-inline [data-topic] novalidate> with inputs name, email, phone (optional select cc); wrap each in
   [data-f="name|email|phone"] with an empty [data-err]. Valid → opens the popup on the calendar step. Any other named field is optional
   and travels in the event as lead.extra. Also available as LMLead.submit({name, email, phone, cc, topic, extra}).
   Style per version with the --lf-* variables. Language from <html lang>. Event: document 'lm:lead' {lead, step}. */
(function () {
  /* paste Labor's live Calendly event URL in config.js (window.LM_CALENDLY). While it is empty, step 2 shows a sample
     calendar labelled as such and nothing is booked. Their old link (labormx-marketing/30min) is no longer valid (checked Dec 22, 2026). */
  const CAL = window.LM_CALENDLY || '', KEY = 'lm-lead';
  const SRC = (document.currentScript && document.currentScript.src) || '', BASE = SRC.replace(/core\/lead\.js.*$/, '');
  const en = /^en/i.test(document.documentElement.lang);
  const T = en ? { h: 'Book your call', p: 'Leave your details and pick the time that suits you.', name: 'Full name', email: 'Business email', phone: 'Phone', eN: 'Enter your first and last name', eE: 'Check your email', eP: 'Enter a 10-digit phone number', go: 'Pick a time', h2: 'Pick day and time', p2: '30-minute call with the Labor Mexicana team', back: 'Edit details', x: 'Close', legal: 'We only use your details to schedule this call.', load: 'Loading calendar…', alt: 'Open the calendar in a new tab', h3: 'Your call is booked', p3: 'The invitation is on its way to your email.', done: 'Done', cc: 'Country code', demo: 'Sample calendar. Labor’s Calendly link is still missing, so nothing gets booked here.', h4: 'This is where the booking is confirmed', p4: 'Preview only: no call was scheduled.', conf: 'Confirm', prev: 'Previous month', next: 'Next month', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], loc: 'en-US' }
    : { h: 'Agenda tu llamada', p: 'Déjanos tus datos y elige el horario que te acomode.', name: 'Nombre completo', email: 'Correo de empresa', phone: 'Teléfono', eN: 'Escribe tu nombre y apellido', eE: 'Revisa tu correo', eP: 'Escribe un teléfono de 10 dígitos', go: 'Elegir horario', h2: 'Elige día y hora', p2: 'Llamada de 30 minutos con el equipo de Labor Mexicana', back: 'Editar datos', x: 'Cerrar', legal: 'Usamos tus datos solo para agendar esta llamada.', load: 'Cargando calendario…', alt: 'Abrir el calendario en otra pestaña', h3: 'Tu llamada quedó agendada', p3: 'La invitación va en camino a tu correo.', done: 'Listo', cc: 'Lada de país', demo: 'Calendario de muestra. Falta el enlace de Calendly de Labor, así que aquí no se agenda nada.', h4: 'Aquí se confirma la cita', p4: 'Es una vista previa: no se agendó ninguna llamada.', conf: 'Confirmar', prev: 'Mes anterior', next: 'Mes siguiente', days: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], loc: 'es-MX' };
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  // a typed country code always wins over the selector; any other country is kept whole
  const tel = (v, cc) => { const x = /^\s*(\+|00)/.test(v), d = v.replace(/\D/g, '').replace(x ? /^00/ : /^$/, ''), n = d.length;
    if ((n === 12 && /^52[2-9]/.test(d)) || (n === 13 && /^521/.test(d))) return { cc: '+52', phone: d.slice(-10) };
    if (n === 11 && d[0] === '1') return { cc: '+1', phone: d.slice(1) };
    if (!x) return n === 10 ? { cc: cc || (en ? '+1' : '+52'), phone: d } : null;
    return /^(52|1)/.test(d) || n < 8 || n > 15 ? null : { cc: '', phone: '+' + d }; };
  const fmt = v => { if (v[0] === '+') return v; const d = v.replace(/\D/g, '').slice(0, 10); return d.length > 6 ? d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6) : d.length > 3 ? d.slice(0, 3) + ' ' + d.slice(3) : d; };
  const ok = { name: v => v.trim().split(/\s+/).filter(w => w.length > 1).length > 1, email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), phone: v => !!tel(v) };
  let lead = {}, topic = '', last = null, m = null, extra = null;
  const fire = step => document.dispatchEvent(new CustomEvent('lm:lead', { detail: { lead, step, topic } }));
  function calUrl(embed) {
    const u = new URL(CAL), num = (lead.cc + ' ' + fmt(lead.phone || '')).trim();
    const q = { name: lead.name, email: lead.email, a1: num, location: lead.cc + lead.phone, utm_source: 'sitio', utm_content: topic || 'home' };
    if (embed) Object.assign(q, { embed_domain: location.hostname || 'localhost', embed_type: 'Inline', hide_gdpr_banner: '1' });
    for (const k in q) if (q[k]) u.searchParams.set(k, q[k]);
    return u.toString();
  }
  function build() {
    m = document.createElement('div'); m.id = 'lf'; m.className = 'lf'; m.dataset.step = '1'; m.setAttribute('aria-hidden', 'true'); m.inert = true;
    const field = (k, type, ac, extra) => `<div class="lf__field" data-f="${k}"><label for="lf-${k}">${T[k]}</label>${extra || ''}<input id="lf-${k}" name="${k}" type="${type}" autocomplete="${ac}" aria-describedby="lf-e-${k}"${k === 'phone' ? ' inputmode="tel"></div>' : '>'}<small id="lf-e-${k}" role="alert">${T['e' + k[0].toUpperCase()]}</small></div>`;
    m.innerHTML = `<div class="lf__scrim" data-lf-close></div><div class="lf__card" role="dialog" aria-modal="true" aria-labelledby="lf-h">
      <button type="button" class="lf__x" data-lf-close aria-label="${T.x}"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
      <section data-pane="1"><img class="lf__logo" src="${BASE}brand/logo-strong.webp" alt="Labor Mexicana" width="2097" height="534"><h2 class="lf__h" id="lf-h">${T.h}</h2><p class="lf__p">${T.p}</p>
        <form novalidate>${field('name', 'text', 'name')}${field('email', 'email', 'email')}${field('phone', 'tel', 'tel-national', `<div class="lf__tel"><select name="cc" aria-label="${T.cc}"><option value="+52">MX +52</option><option value="+1">US +1</option></select>`)}
        <button type="submit" class="lf__go">${T.go}<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><p class="lf__legal">${T.legal}</p></form></section>
      <section data-pane="2"><h2 class="lf__h">${T.h2}</h2><p class="lf__p">${T.p2} · <button type="button" class="lf__back">${T.back}</button></p><div class="lf__cal"><p class="lf__load">${T.load}</p></div>${CAL ? `<a class="lf__alt" target="_blank" rel="noopener">${T.alt}</a>` : `<p class="lf__demo" data-placeholder="calendly">${T.demo}</p>`}</section>
      <section data-pane="3"><div class="lf__ok" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 28 28"><path d="M6 14.5l5.5 5.5L22 8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2 class="lf__h">${CAL ? T.h3 : T.h4}</h2><p class="lf__p">${CAL ? T.p3 : T.p4}</p><button type="button" class="lf__go" data-lf-close>${T.done}</button></section></div>`;
    document.body.appendChild(m);
    const f = $('form', m), check = k => { const good = ok[k](f.elements[k].value); $(`[data-f=${k}]`, m).classList.toggle('is-bad', !good); f.elements[k].setAttribute('aria-invalid', String(!good)); return good; };
    if (en) f.elements.cc.value = '+1';
    f.elements.phone.addEventListener('input', e => { const v = e.target.value, p = tel(v); if (/^\s*(\+|0)/.test(v) || v.replace(/\D/g, '').length > 10) { if (p && p.cc) { f.elements.cc.value = p.cc; e.target.value = fmt(p.phone); } } else e.target.value = fmt(v); });
    ['name', 'email', 'phone'].forEach(k => f.elements[k].addEventListener('change', () => check(k)));
    f.addEventListener('submit', e => {
      e.preventDefault(); const bad = ['name', 'email', 'phone'].filter(k => !check(k));
      if (bad.length) return f.elements[bad[0]].focus();
      lead = { name: f.elements.name.value.trim().replace(/\s+/g, ' '), email: f.elements.email.value.trim(), ...tel(f.elements.phone.value, f.elements.cc.value) };
      if (extra) lead.extra = extra;
      try { sessionStorage.setItem(KEY, JSON.stringify(lead)); } catch (er) {}
      fire('datos'); go(2);
    });
    m.addEventListener('click', pick);
    m.addEventListener('click', e => { if (e.target.closest('[data-lf-close]')) close(); else if (e.target.closest('.lf__back')) go(1); });
    m.addEventListener('keydown', e => {
      if (e.key === 'Escape') return close(); if (e.key !== 'Tab') return;
      const a = $$('button:not([disabled]),input,select,a[href],iframe', m).filter(x => x.offsetParent !== null); if (!a.length) return;
      if (e.shiftKey && document.activeElement === a[0]) { e.preventDefault(); a[a.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === a[a.length - 1]) { e.preventDefault(); a[0].focus(); }
    });
    window.addEventListener('message', e => { if (e.origin === 'https://calendly.com' && e.data && e.data.event === 'calendly.event_scheduled') { fire('agendado'); go(3); } });
  }
  let mon = null, day = null, slot = null;
  const same = (a, b) => a && b && a.toDateString() === b.toDateString();
  function demo() {
    const box = $('.lf__cal', m), now = new Date(); now.setHours(0, 0, 0, 0); box.classList.add('is-demo');
    const free = d => d > now && d - now < 50 * 864e5 && d.getDay() % 6 !== 0 && !/^(11-25|0-1)$/.test(d.getMonth() + '-' + d.getDate());
    if (!day) { day = new Date(now); do day.setDate(day.getDate() + 1); while (!free(day)); }
    if (!mon) mon = new Date(day.getFullYear(), day.getMonth(), 1);
    const y = mon.getFullYear(), k = mon.getMonth(), n = new Date(y, k + 1, 0).getDate(), cap = s => s[0].toUpperCase() + s.slice(1);
    let c = '<i></i>'.repeat(mon.getDay()); for (let i = 1; i <= n; i++) { const d = new Date(y, k, i); c += `<button type="button" data-d="${i}"${free(d) ? '' : ' disabled'}${same(d, day) ? ' aria-pressed="true"' : ''}>${i}</button>`; }
    box.innerHTML = `<div class="lf__m"><div class="lf__mh"><b>${cap(mon.toLocaleDateString(T.loc, { month: 'long', year: 'numeric' }))}</b><span><button type="button" data-m="-1" aria-label="${T.prev}"${mon <= now ? ' disabled' : ''}>‹</button><button type="button" data-m="1" aria-label="${T.next}">›</button></span></div><div class="lf__dw">${T.days.map(d => `<span>${d}</span>`).join('')}</div><div class="lf__dg">${c}</div></div><div class="lf__ts"><b>${cap(day.toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long' }))}</b>${['09:00', '09:30', '10:30', '11:00', '12:30', '16:00', '16:30'].map(h => slot === h ? `<div class="lf__pair"><span>${h}</span><button type="button" data-ok>${T.conf}</button></div>` : `<button type="button" data-h="${h}">${h}</button>`).join('')}</div>`;
  }
  function pick(e) {
    const b = e.target.closest('.lf__cal.is-demo button'); if (!b) return; const d = b.dataset;
    if (d.m) mon = new Date(mon.getFullYear(), mon.getMonth() + +d.m, 1); else if (d.d) { day = new Date(mon.getFullYear(), mon.getMonth(), +d.d); slot = null; } else if (d.h) slot = d.h; else if ('ok' in d) { fire('demo'); return go(3); }
    demo(); const q = d.m ? `[data-m="${d.m}"]` : d.d ? `[data-d="${d.d}"]` : '[data-ok]', f = $('.lf__cal ' + q, m); if (f) f.focus({ preventScroll: true });
  }
  function go(n) {
    m.dataset.step = String(n);
    if (n === 2 && !CAL) demo();
    if (n === 2 && CAL) { const box = $('.lf__cal', m), u = calUrl(true), cur = $('iframe', box); $('.lf__alt', m).href = calUrl(false); if (!cur || cur.src !== u) { if (cur) cur.remove(); const i = document.createElement('iframe'); i.src = u; i.title = T.h2; i.addEventListener('load', () => box.classList.add('is-ready')); box.classList.remove('is-ready'); box.appendChild(i); } }
    $('.lf__card', m).scrollTop = 0;
    const el = n === 1 ? $('#lf-name', m) : n === 2 ? $('.lf__back', m) : $('[data-pane="3"] .lf__go', m); setTimeout(() => el && el.focus({ preventScroll: true }), 60);
  }
  function open(o) {
    extra = null; if (!m) build(); topic = (o && o.topic) || document.body.dataset.topic || ''; last = document.activeElement;
    const s = read(), f = $('form', m); ['name', 'email', 'phone'].forEach(k => { if (s[k] && !f.elements[k].value) f.elements[k].value = k === 'phone' ? fmt(s[k]) : s[k]; }); if (s.cc) f.elements.cc.value = s.cc;
    m.inert = false; m.setAttribute('aria-hidden', 'false'); void m.offsetWidth; m.classList.add('is-open'); document.documentElement.classList.add('lf-lock'); go(1);
  }
  function close() { if (!m) return; m.classList.remove('is-open'); m.inert = true; m.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('lf-lock'); if (!last || !last.focus) return; last.focus({ preventScroll: true }); if (document.activeElement !== last) { const b = [...document.querySelectorAll('.hd__m, .mb__m')].find(x => x.offsetParent && getComputedStyle(x).visibility === 'visible'); if (b) b.focus({ preventScroll: true }); } }
  document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); open({ topic: b.dataset.topic }); } });
  function submit(o) {
    open(o); const f = $('form', m); f.elements.name.value = o.name; f.elements.email.value = o.email; const n = tel(o.phone, o.cc) || { cc: o.cc, phone: o.phone }; f.elements.cc.value = n.cc || (en ? '+1' : '+52'); f.elements.phone.value = fmt(n.phone);
    if (o.extra && Object.keys(o.extra).length) extra = o.extra; f.requestSubmit();
  }
  const inline = (f, k) => { const i = f.elements[k], good = ok[k](i.value), w = i.closest('[data-f]') || i.parentElement, e = $('[data-err]', w); w.classList.toggle('is-bad', !good); i.setAttribute('aria-invalid', String(!good)); if (e) { e.textContent = good ? '' : T['e' + k[0].toUpperCase()]; e.setAttribute('role', 'alert'); } return good; };
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-lf-inline]'); if (!f) return; e.preventDefault();
    const bad = ['name', 'email', 'phone'].filter(k => !inline(f, k)); if (bad.length) return f.elements[bad[0]].focus();
    const x = {}; new FormData(f).forEach((v, k) => { if (!/^(name|email|phone|cc)$/.test(k) && String(v).trim()) x[k] = String(v).trim(); });
    submit({ name: f.elements.name.value, email: f.elements.email.value, phone: f.elements.phone.value, cc: f.elements.cc && f.elements.cc.value, topic: f.dataset.topic, extra: x });
  });
  document.addEventListener('change', e => { const f = e.target.closest('form[data-lf-inline]'); if (f && ok[e.target.name]) inline(f, e.target.name); });
  window.LMLead = { open, close, submit };
})();
