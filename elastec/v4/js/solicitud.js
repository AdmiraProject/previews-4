/* Elastec HC: ventana de solicitud.
   Datos (nombre, correo, teléfono), día y hora, y mensaje listo para WhatsApp. Los enlaces tel: piden los datos y luego marcan.
   Se abre desde cualquier elemento con data-solicitar="tema". */
(function () {
  'use strict';
  var TEL = '+50640019191', TEL_LABEL = '+506 4001-9191', WA = '50687699191';
  var T = {
    es: {
      s1k: 'Paso 1 de 3', s1t: 'Cuéntanos de tu proyecto', s1d: 'Déjanos tus datos y dinos cuándo prefieres que te llamemos. Al final se abre WhatsApp con tu solicitud escrita.',
      name: 'Nombre completo', email: 'Correo electrónico', phone: 'Teléfono', next: 'Continuar', priv: 'Usamos tus datos solo para dar seguimiento a tu solicitud.',
      errName: 'Escribe tu nombre.', errEmail: 'Escribe un correo válido.', errPhone: 'Revisa tu teléfono (8 dígitos en Costa Rica).',
      s2k: 'Paso 2 de 3', s2t: '¿Cuándo prefieres que te llamemos?', s2d: 'Hora de Costa Rica. Te confirmamos por WhatsApp.',
      video: 'Videollamada', visit: 'Llamada telefónica', back: 'Atrás', confirm: 'Continuar', pick: 'Elige un día',
      s3k: 'Paso 3 de 3', s3t: 'Ya casi, {name}', s3d: 'Prefieres hablar el {when}. Abre WhatsApp y envía el mensaje para que lo recibamos.',
      open: 'Enviar por WhatsApp', close: 'Cerrar',
      c1k: 'Paso 1 de 2', c1t: 'Habla con un ingeniero', c1d: 'Déjanos tus datos y te comunicamos con Elastec HC.', cNext: 'Llamar ahora',
      c2k: 'Paso 2 de 2', c2t: 'Llamando a Elastec HC…', c2d: 'Si la llamada no inicia sola, toca el botón para marcar al {tel}.', cBtn: 'Llamar al {tel}',
      days: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
      months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
      wd: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], at: 'a las'
    }
  }['es'];
  var COUNTRIES = [['+506', 'CR'], ['+507', 'PA'], ['+505', 'NI'], ['+503', 'SV'], ['+502', 'GT'], ['+504', 'HN'], ['+1', 'RD/US'], ['', 'Otro']];
  var lead = {}, extra = [], slot = null, mode = 'visit', flow = 'visit', root, lastFocus, closeTimer;

  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function track(ev, data) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev }, data || {})); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build() {
    root = el('<div class="sol" role="dialog" aria-modal="true" aria-labelledby="sol-title" hidden>' +
      '<div class="sol-scrim" data-sol-close></div>' +
      '<div class="sol-panel" tabindex="-1"><button class="sol-x" type="button" data-sol-close aria-label="' + T.close + '">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
      '<div class="sol-progress"><i></i></div><div class="sol-body"></div></div></div>');
    document.body.appendChild(root);
    root.addEventListener('click', function (e) { if (e.target.closest('[data-sol-close]')) close(); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { 
        var f = root.querySelectorAll('a[href],button,input,select,[tabindex]:not([tabindex="-1"])');
        f = Array.prototype.filter.call(f, function (n) { return !n.disabled && n.offsetParent; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  function setStep(n, html) {
    root.querySelector('.sol-progress i').style.width = (n / (flow === 'call' ? 2 : 3) * 100) + '%';
    var body = root.querySelector('.sol-body'), same = body.dataset.step == n;
    var sl = body.querySelector('.sol-slots'), st = sl ? sl.scrollTop : 0;
    body.dataset.step = n;
    if (same) { body.classList.remove('sol-in'); body.innerHTML = html; sl = body.querySelector('.sol-slots'); if (sl) sl.scrollTop = st; return; }
    body.classList.remove('sol-in'); body.innerHTML = html; void body.offsetWidth; body.classList.add('sol-in');
    var first = body.querySelector('input,button:not(.sol-x)'); if (first && n !== 3) setTimeout(function () { first.focus(); }, 60);
  }

  function step1() {
    var cc = COUNTRIES.map(function (c) { return '<option value="' + c[0] + '"' + ((lead.cc || '+506') === c[0] ? ' selected' : '') + '>' + (c[0] ? c[1] + ' ' + c[0] : c[1]) + '</option>'; }).join('');
    var isCall = flow === 'call';
    setStep(1, '<p class="sol-kicker">' + (isCall ? T.c1k : T.s1k) + '</p><h2 class="sol-title" id="sol-title">' + (isCall ? T.c1t : T.s1t) + '</h2><p class="sol-desc">' + (isCall ? T.c1d : T.s1d) + '</p>' +
      '<form class="sol-form" novalidate>' +
      '<label class="sol-field"><span>' + T.name + '</span><input name="name" autocomplete="name" value="' + esc(lead.name || '') + '" required><em></em></label>' +
      '<label class="sol-field"><span>' + T.email + '</span><input name="email" type="email" autocomplete="email" value="' + esc(lead.email || '') + '" required><em></em></label>' +
      '<label class="sol-field sol-phone"><span>' + T.phone + '</span><div><select name="cc" aria-label="Código de país">' + cc + '</select><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" value="' + esc(lead.phone || '') + '" required></div><em></em></label>' +
            '<button class="sol-btn" type="submit">' + (isCall ? T.cNext : T.next) + '</button><p class="sol-priv">' + T.priv + '</p></form>');
    root.querySelector('form').addEventListener('input', function (e) { var fl = e.target.closest('.sol-field'); if (fl && e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', 'false'); fl.querySelector('em').textContent = ''; } });
    root.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, ok = true;
      function err(name, msg) { var em = f[name].closest('.sol-field').querySelector('em'); em.textContent = msg || ''; if (msg) { ok = false; } f[name].setAttribute('aria-invalid', msg ? 'true' : 'false'); }
      var digits = f.phone.value.replace(/\D/g, '');
      err('name', f.name.value.trim().length < 2 ? T.errName : '');
      err('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? '' : T.errEmail);
      var need = f.cc.value === '+1' ? 10 : 8;
      err('phone', digits.length >= need && digits.length <= 15 ? '' : T.errPhone);
      if (!ok) { var bad = f.querySelector('[aria-invalid="true"]'); bad && bad.focus(); return; }
      lead = { name: f.name.value.trim(), email: f.email.value.trim(), cc: f.cc.value, phone: digits, model: lead.model || '' };
      try { localStorage.setItem('elastec_datos', JSON.stringify(lead)); } catch (x) { }
      track('lead_submit', { model: lead.model || 'any', flow: flow });
      if (flow === 'call') callFinish(); else step2();
    });
  }

  function step2() {
    var days = [], d = new Date();
    try { var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Costa_Rica', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d).split('-'); d = new Date(+p[0], +p[1] - 1, +p[2]); } catch (x) { d.setHours(0, 0, 0, 0); }
    while (days.length < 14) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) days.push(new Date(d)); }
    var first = days[0], month = first.getMonth(), year = first.getFullYear();
    function calHTML(m, y) {
      var start = new Date(y, m, 1), pad = start.getDay(), n = new Date(y, m + 1, 0).getDate(), cells = '';
      for (var i = 0; i < pad; i++) cells += '<span></span>';
      for (var k = 1; k <= n; k++) {
        var dt = new Date(y, m, k), on = days.some(function (x) { return +x === +dt; });
        var sel = slot && +slot.day === +dt;
        cells += on ? '<button type="button" class="sol-day' + (sel ? ' is-sel' : '') + '" data-day="' + (+dt) + '">' + k + '</button>' : '<span class="sol-off">' + k + '</span>';
      }
      var hasPrev = days.some(function (x) { return x.getMonth() !== m && x < new Date(y, m, 1); }), hasNext = days.some(function (x) { return x > new Date(y, m + 1, 0); });
      return '<div class="sol-calhead"><button type="button" class="sol-nav" data-mv="-1"' + (hasPrev ? '' : ' disabled') + ' aria-label="Mes anterior">‹</button><strong>' + T.months[m] + ' ' + y + '</strong><button type="button" class="sol-nav" data-mv="1"' + (hasNext ? '' : ' disabled') + ' aria-label="Mes siguiente">›</button></div>' +
        '<div class="sol-dow">' + T.days.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="sol-grid">' + cells + '</div>';
    }
    function slotsHTML() {
      if (!slot || !slot.day) return '<p class="sol-hint">' + T.pick + '</p>';
      var out = '';
      for (var q = 15; q < 33; q++) {
        if (q > 22 && q < 26) continue; /* 7:30 a 11:30 y 13:00 a 16:00 */
        var h = q >> 1, mm = q % 2, lbl = h + ':' + (mm ? '30' : '00');
        out += '<button type="button" class="sol-slot' + (slot.time === lbl ? ' is-sel' : '') + '" data-time="' + lbl + '">' + lbl + '</button>';
      }
      return out;
    }
    function render() {
      setStep(2, '<p class="sol-kicker">' + T.s2k + '</p><h2 class="sol-title" id="sol-title">' + T.s2t + '</h2><p class="sol-desc">' + T.s2d + '</p>' +
        '<div class="sol-mode" role="radiogroup"><button type="button" role="radio" aria-checked="' + (mode === 'visit') + '" data-mode="visit">' + T.visit + '</button><button type="button" role="radio" aria-checked="' + (mode === 'video') + '" data-mode="video">' + T.video + '</button></div>' +
        '<div class="sol-sched"><div class="sol-cal-native">' + calHTML(month, year) + '</div><div class="sol-slots">' + slotsHTML() + '</div></div>' +
        '<div class="sol-actions"><button class="sol-link" type="button" data-back>' + T.back + '</button><button class="sol-btn" type="button" data-confirm' + (slot && slot.time ? '' : ' disabled') + '>' + T.confirm + '</button></div>');
      var b = root.querySelector('.sol-body');
      b.querySelector('[data-back]').onclick = step1;
      b.querySelectorAll('[data-mode]').forEach(function (x) { x.onclick = function () { mode = x.dataset.mode; render(); }; });
      b.querySelectorAll('[data-mv]').forEach(function (x) { x.onclick = function () { month += +x.dataset.mv; if (month > 11) { month = 0; year++; } if (month < 0) { month = 11; year--; } render(); }; });
      b.querySelectorAll('[data-day]').forEach(function (x) { x.onclick = function () { slot = { day: new Date(+x.dataset.day) }; render(); var s = root.querySelector('.sol-slot'); s && s.focus(); }; });
      b.querySelectorAll('[data-time]').forEach(function (x) { x.onclick = function () { slot.time = x.dataset.time; track('schedule_select', { mode: mode }); render(); root.querySelector('[data-confirm]').focus(); }; });
      var c = b.querySelector('[data-confirm]'); if (c) c.onclick = finish;
    }
    render();
  }

  function callFinish() {
    track('call_redirect', { model: lead.model || 'any' });
    var t = fmt(T.cBtn, { tel: TEL_LABEL });
    setStep(2, '<div class="sol-done"><span class="sol-check sol-check-call" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z"/></svg></span>' +
      '<p class="sol-kicker">' + T.c2k + '</p><h2 class="sol-title" id="sol-title">' + T.c2t + '</h2><p class="sol-desc">' + fmt(T.c2d, { tel: '<strong>' + TEL_LABEL + '</strong>' }) + '</p>' +
      '<a class="sol-btn" href="tel:' + TEL + '">' + esc(t) + '</a></div>');
    try { window.location.href = 'tel:' + TEL; } catch (x) { }
  }
  function finish() {
    var when = T.wd[slot.day.getDay()] + ' ' + slot.day.getDate() + ' de ' + T.months[slot.day.getMonth()] + ' ' + T.at + ' ' + slot.time;
    var text = ['Hola, soy ' + lead.name + '. Necesito cotizar: ' + (lead.model || 'apoyos o juntas para un proyecto') + '.'].concat(extra, 'Prefiero ' + (mode === 'video' ? 'una videollamada' : 'una llamada') + ' el ' + when + '.', 'Correo: ' + lead.email, 'Teléfono: ' + ((lead.cc || '') + ' ' + lead.phone).trim()).join('\n');
    track('schedule_confirm', { service: lead.model || 'any', mode: mode });
    setStep(3, '<div class="sol-done"><span class="sol-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>' +
      '<p class="sol-kicker">' + T.s3k + '</p><h2 class="sol-title" id="sol-title">' + fmt(T.s3t, { name: esc(lead.name.split(' ')[0]) }) + '</h2><p class="sol-desc">' + fmt(T.s3d, { when: '<strong>' + esc(when) + '</strong>' }) + '</p>' +
      '<a class="sol-btn" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(text) + '" target="_blank" rel="noopener">' + T.open + '</a></div>');
    var go = root.querySelector('.sol-done .sol-btn'); if (go) go.focus();
  }

  function open(model, prefill, ex, f) {
    extra = ex || [];
    flow = f === 'call' ? 'call' : 'visit';
    if (!root) build();
    clearTimeout(closeTimer);
    lastFocus = document.activeElement;
    try { var saved = JSON.parse(localStorage.getItem('elastec_datos') || 'null'); if (saved) lead = Object.assign({}, lead, saved); } catch (x) { }
    if (prefill) {
      var d = prefill.telefono.replace(/\D/g, ''), cc = '';
      COUNTRIES.forEach(function (c) { if (c[0] && d.indexOf(c[0].slice(1)) === 0 && d.length > 9 && c[0].length > cc.length) cc = c[0]; });
      if (d.length === 8) cc = '+506'; else if (cc) d = d.slice(cc.length - 1);
      lead = { name: prefill.nombre, email: prefill.correo, cc: cc, phone: d };
    }
    lead.model = model || '';
    slot = null; root.querySelector('.sol-body').dataset.step = ''; root.hidden = false; document.documentElement.classList.add('sol-lock');
    requestAnimationFrame(function () { root.classList.add('is-open'); });
    track('activation_open', { model: model || 'any', flow: flow });
    if (prefill && flow === 'visit') step2(); else step1();
  }
  function close() {
    if (!root) return;
    root.classList.remove('is-open'); document.documentElement.classList.remove('sol-lock');
    closeTimer = setTimeout(function () { root.hidden = true; }, parseFloat(getComputedStyle(root).getPropertyValue('--sol-close-ms')) || 320);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('a[href^="tel:"]');
    if (c && !c.closest('.sol')) { e.preventDefault(); open('', null, null, 'call'); return; }
    var t = e.target.closest('[data-solicitar]'); if (!t) return;
    e.preventDefault(); open(t.getAttribute('data-solicitar'));
  });
  window.Solicitud = { abrir: open, cerrar: close };
})();
