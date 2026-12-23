/* HR4HR application: typeform-style, one question per screen, business-email gate, qualification, then WhatsApp with Andrés.
   Open with any element carrying [data-apply] (optional value = topic key, e.g. data-apply="event").
   Skin per version with CSS vars on :root: --ap-font --ap-head --ap-ink --ap-mute --ap-bg --ap-accent --ap-accent-on
   --ap-radius --ap-btn-radius --ap-field-radius --ap-line --ap-chip. Language = <html lang>. */
(function () {
  var WA = '523315003418'; // Andrés Solbes · Egregor
  var es = (document.documentElement.lang || 'es').toLowerCase().indexOf('es') === 0;
  var FREE = /@(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx|mail|yandex|zoho|prodigy|terra)\./i;
  var T = es ? {
    k: 'Solicitud HR4HR', close: 'Cerrar', ok: 'OK', enter: 'pulsa Enter ↵', back: 'Atrás', key: 'Tecla',
    q: [
      { h: 'Hola 👋 ¿quién eres?', s: 'HR4HR es gratis, pero no es abierto. Toma 40 segundos.', f: [['name', 'Tu nombre', 'text', 'name'], ['email', 'Correo de trabajo', 'email', 'email']] },
      { h: '¿Cuál es tu rol, {n}?', s: 'La comunidad es para quien decide RH.', o: [['chro', 'CHRO / VP de Personas'], ['dir', 'Director(a) de RH'], ['ld', 'Director(a) de L&D o Desarrollo Organizacional'], ['mgr', 'Gerente de RH'], ['other', 'Otro rol']] },
      { h: '¿Dónde trabajas?', s: 'Empresa y número de colaboradores.', f: [['company', 'Empresa', 'text', 'organization']], o: [['s1', 'Menos de 100'], ['s2', '100 a 499'], ['s3', '500 a 1,999'], ['s4', '2,000 o más']] },
      { h: '¿Qué quieres resolver este año?', s: 'Te sentamos con pares que ya lo resolvieron.', o: [['talent', 'Talento, potencial y sucesión'], ['culture', 'Cultura y engagement'], ['ld', 'L&D que mueve el negocio'], ['ai', 'IA en RH'], ['event', 'Quiero ir al evento presencial']] }
    ],
    err: { name: 'Escribe tu nombre', email: 'Escribe un correo válido', free: 'Usa tu correo de empresa: no aceptamos Gmail, Hotmail ni similares.', company: 'Escribe tu empresa', pick: 'Elige una opción' },
    yesH: 'Estás dentro de la lista, {n}.', yesS: 'Andrés Solbes revisa tu solicitud y te confirma por WhatsApp tu lugar en la próxima Masterclass.', yesB: 'Hablar con Andrés en WhatsApp',
    noH: 'Gracias, {n}.', noS: 'Hoy HR4HR es solo para líderes de RH en empresas de 100+ colaboradores. Te dejamos en lista de espera y te escribimos cuando abramos tu perfil.', noB: 'Unirme a la lista de espera',
    legal: 'Al enviar aceptas el aviso de privacidad de Egregor.',
    msgYes: 'Hola Andrés, soy {name}, {role} en {company} ({size}). Quiero unirme a HR4HR. Me interesa: {topic}. Mi correo: {email}',
    msgNo: 'Hola Andrés, soy {name} ({role}, {company}, {size}). Quiero entrar a la lista de espera de HR4HR. Mi correo: {email}'
  } : {
    k: 'HR4HR application', close: 'Close', ok: 'OK', enter: 'press Enter ↵', back: 'Back', key: 'Key',
    q: [
      { h: 'Hey 👋 who are you?', s: "HR4HR is free, but it isn't open. This takes 40 seconds.", f: [['name', 'Your name', 'text', 'name'], ['email', 'Work email', 'email', 'email']] },
      { h: "What's your role, {n}?", s: 'The community is for people who run HR.', o: [['chro', 'CHRO / VP of People'], ['dir', 'HR Director'], ['ld', 'L&D or Org Development Director'], ['mgr', 'HR Manager'], ['other', 'Something else']] },
      { h: 'Where do you work?', s: 'Company and headcount.', f: [['company', 'Company', 'text', 'organization']], o: [['s1', 'Under 100'], ['s2', '100 to 499'], ['s3', '500 to 1,999'], ['s4', '2,000+']] },
      { h: 'What do you need to solve this year?', s: "We'll seat you with peers who already solved it.", o: [['talent', 'Talent, potential and succession'], ['culture', 'Culture and engagement'], ['ld', 'L&D that moves the business'], ['ai', 'AI in HR'], ['event', 'I want to attend the in-person event']] }
    ],
    err: { name: 'Type your name', email: 'Type a valid email', free: "Use your company email: we don't accept Gmail, Hotmail or similar.", company: 'Type your company', pick: 'Pick an option' },
    yesH: "You're on the list, {n}.", yesS: 'Andrés Solbes reviews your application and confirms your seat at the next Masterclass on WhatsApp.', yesB: 'Message Andrés on WhatsApp',
    noH: 'Thanks, {n}.', noS: "Right now HR4HR is only for HR leaders at companies with 100+ employees. We've added you to the waitlist and will reach out when we open your profile.", noB: 'Join the waitlist',
    legal: "By submitting you accept Egregor's privacy notice.",
    msgYes: "Hi Andrés, I'm {name}, {role} at {company} ({size}). I'd like to join HR4HR. I'm interested in: {topic}. My email: {email}",
    msgNo: "Hi Andrés, I'm {name} ({role}, {company}, {size}). I'd like to join the HR4HR waitlist. My email: {email}"
  };
  var V = function (n, d) { return 'var(--ap-' + n + ',' + d + ')'; };
  var A = V('accent', '#AA893A');
  var css = '' +
    '.ap{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(12,12,14,.62);font-family:' + V('font', 'inherit') + ';-webkit-font-smoothing:antialiased}' +
    '.ap.on{display:flex;animation:apF .22s ease}' +
    '.ap-box{position:relative;width:100%;max-width:600px;min-height:480px;max-height:calc(100vh - 32px);overflow:auto;background:' + V('bg', '#fff') + ';color:' + V('ink', '#121117') + ';border-radius:' + V('radius', '18px') + ';padding:28px 44px 32px;box-shadow:0 30px 90px rgba(0,0,0,.32);animation:apU .34s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column}' +
    '.ap-top{display:flex;align-items:center;gap:14px;margin:0 0 40px}.ap-k{font-size:13px;font-weight:600;color:' + A + ';white-space:nowrap}' +
    '.ap-bar{flex:1;height:3px;border-radius:3px;background:' + V('line', 'rgba(0,0,0,.09)') + ';overflow:hidden}.ap-bar i{display:block;height:100%;width:0;background:' + A + ';transition:width .45s cubic-bezier(.2,.8,.2,1)}' +
    '.ap-x{width:34px;height:34px;flex:none;border:0;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer;opacity:.5}.ap-x:hover{opacity:1;background:rgba(0,0,0,.06)}' +
    '.ap-q{display:none;flex:1}.ap-q.on{display:block;animation:apS .42s cubic-bezier(.2,.8,.2,1)}.ap-q.back{animation-name:apSb}' +
    '.ap-n{font-size:14px;font-weight:600;color:' + A + ';margin:0 0 10px;display:flex;align-items:center;gap:6px}' +
    '.ap-h{font-family:' + V('head', 'inherit') + ';font-size:30px;line-height:1.15;font-weight:600;letter-spacing:-.02em;margin:0 0 8px}' +
    '.ap-s{font-size:16px;line-height:1.5;color:' + V('mute', 'rgba(18,17,23,.6)') + ';margin:0 0 26px}' +
    '.ap-in{display:block;width:100%;box-sizing:border-box;border:0;border-bottom:2px solid ' + V('line', 'rgba(0,0,0,.14)') + ';background:transparent;font:inherit;font-size:22px;color:inherit;padding:8px 0 10px;margin:0 0 18px;outline:0;border-radius:0;transition:border-color .2s}.ap-in::placeholder{color:' + V('mute', 'rgba(18,17,23,.35)') + ';opacity:.6}.ap-in:focus{border-color:' + A + '}' +
    '.ap-in.bad{border-color:#C8372D}' +
    '.ap-o{display:grid;gap:8px;margin:0 0 6px}' +
    '.ap-c{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;font-size:16px;color:inherit;background:' + V('chip', 'rgba(170,137,58,.06)') + ';border:1px solid ' + V('line', 'rgba(0,0,0,.12)') + ';border-radius:' + V('field-radius', '10px') + ';padding:12px 14px;cursor:pointer;transition:border-color .15s,background .15s,transform .15s}' +
    '.ap-c:hover{border-color:' + A + '}.ap-c kbd{flex:none;width:24px;height:24px;display:grid;place-items:center;font:600 12px/1 ' + V('font', 'inherit') + ';border:1px solid ' + V('line', 'rgba(0,0,0,.18)') + ';border-radius:5px;background:' + V('bg', '#fff') + '}' +
    '.ap-c.sel{border-color:' + A + ';background:color-mix(in srgb,' + A + ' 14%,transparent)}.ap-c.sel kbd{background:' + A + ';color:' + V('accent-on', '#fff') + ';border-color:' + A + '}' +
    '.ap-c.sel::after{content:"";margin-left:auto;width:16px;height:16px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M20 6 9 17l-5-5%27 stroke=%27black%27 stroke-width=%273%27 fill=%27none%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    '.ap-c.blink{animation:apB .3s ease 2}' +
    '.ap-e{min-height:20px;font-size:13px;color:#C8372D;margin:4px 0 0}' +
    '.ap-f{display:flex;align-items:center;gap:14px;margin-top:20px}.ap-hint{font-size:13px;color:' + V('mute', 'rgba(18,17,23,.5)') + '}' +
    '.ap-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;font:inherit;font-size:16px;font-weight:600;border:0;border-radius:' + V('btn-radius', '999px') + ';background:' + A + ';color:' + V('accent-on', '#fff') + ';cursor:pointer;text-decoration:none;transition:filter .15s,transform .15s}.ap-b:hover{filter:brightness(.93)}.ap-b:active{transform:scale(.98)}' +
    '.ap-bk{margin-right:auto;background:none;border:0;font:inherit;font-size:14px;color:inherit;opacity:.55;cursor:pointer;padding:0}.ap-bk:hover{opacity:1}' +
    '.ap-l{font-size:12px;color:' + V('mute', 'rgba(18,17,23,.5)') + ';margin:18px 0 0}' +
    '.ap-end{text-align:left}.ap-end .who{display:flex;align-items:center;gap:12px;margin:0 0 22px;font-size:14px;color:' + V('mute', 'rgba(18,17,23,.6)') + '}.ap-end .who .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:600;font-size:15px;background:color-mix(in srgb,'+A+' 16%,transparent);color:'+A+'}.ap-end .who b{display:block;color:' + V('ink', '#121117') + ';font-weight:600}' +
    '.ap-wa{background:#25D366!important;color:#fff!important}' +
    '@keyframes apF{from{opacity:0}}@keyframes apU{from{opacity:0;transform:translateY(18px) scale(.98)}}@keyframes apS{from{opacity:0;transform:translateY(22px)}}@keyframes apSb{from{opacity:0;transform:translateY(-22px)}}@keyframes apB{50%{opacity:.35}}' +
    '@media(max-width:600px){.ap{padding:0;align-items:stretch}.ap-box{max-height:none;min-height:100%;border-radius:0;padding:18px 22px 26px}.ap-top{margin-bottom:28px}.ap-h{font-size:26px}.ap-in{font-size:20px}}';
  var arrow = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 5h7M5 2l3 3-3 3" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>';
  var waIc = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2 .8 2.8.9 3.8.8a3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3M12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8m8.4-18.3A11.8 11.8 0 0 0 1.8 17.7L.1 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.5"/></svg>';
  function qHtml(q, i) {
    var h = '<div class="ap-q" data-q="' + i + '"><p class="ap-n">' + (i + 1) + ' ' + arrow + '</p><h3 class="ap-h" id="ap-h' + i + '">' + q.h + '</h3><p class="ap-s">' + q.s + '</p>';
    (q.f || []).forEach(function (f) { h += '<input class="ap-in" name="' + f[0] + '" type="' + f[2] + '" autocomplete="' + f[3] + '" placeholder="' + f[1] + '" aria-label="' + f[1] + '">'; });
    if (q.o) h += '<div class="ap-o" role="radiogroup">' + q.o.map(function (o, k) { return '<button type="button" class="ap-c" role="radio" data-v="' + o[0] + '"><kbd>' + 'ABCDE'[k] + '</kbd>' + o[1] + '</button>'; }).join('') + '</div>';
    h += '<p class="ap-e" aria-live="polite"></p><div class="ap-f">' + (i ? '<button type="button" class="ap-bk">← ' + T.back + '</button>' : '') + (q.o && !q.f ? '' : '<button type="button" class="ap-b ap-next">' + T.ok + ' ✓</button><span class="ap-hint">' + T.enter + '</span>') + '</div>' + (i === 0 ? '<p class="ap-l">' + T.legal + '</p>' : '') + '</div>';
    return h;
  }
  var html = '<div class="ap" role="dialog" aria-modal="true" aria-label="' + T.k + '"><div class="ap-box"><div class="ap-top"><span class="ap-k">' + T.k + '</span><span class="ap-bar"><i></i></span><button class="ap-x" type="button" aria-label="' + T.close + '">×</button></div>' +
    T.q.map(qHtml).join('') +
    '<div class="ap-q ap-end" data-q="end"><div class="who"><i class="av">AS</i><span><b>Andrés Solbes</b>HR4HR · Egregor</span></div><h3 class="ap-h"></h3><p class="ap-s"></p><a class="ap-b ap-wa" target="_blank" rel="noopener">' + waIc + '<span></span></a></div>' +
    '</div></div>';
  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('div'); w.innerHTML = html; var el = w.firstChild; document.body.appendChild(el);
    var qs = [].slice.call(el.querySelectorAll('.ap-q')), bar = el.querySelector('.ap-bar i'), cur = 0, data = {}, last;
    function inp(n) { return el.querySelector('[name="' + n + '"]'); }
    function show(i, back) {
      qs.forEach(function (q) { q.classList.remove('on', 'back'); });
      var q = i === 'end' ? qs[qs.length - 1] : qs[i]; q.classList.add('on'); if (back) q.classList.add('back');
      cur = i; bar.style.width = (i === 'end' ? 100 : (i / T.q.length) * 100 + 4) + '%';
      var hh = q.querySelector('.ap-h'); if (i !== 'end') hh.textContent = T.q[i].h.replace('{n}', (data.name || '').split(' ')[0]);
      q.querySelector('.ap-e') && (q.querySelector('.ap-e').textContent = '');
      var f = q.querySelector('.ap-in'); setTimeout(function () { (f || q.querySelector('.ap-c.sel') || q.querySelector('.ap-c') || q).focus && (f || q.querySelector('.ap-c')) && (f || q.querySelector('.ap-c')).focus({ preventScroll: true }); }, 80);
    }
    function err(q, m, field) { q.querySelector('.ap-e').textContent = m; if (field) { field.classList.add('bad'); field.focus(); } }
    function valid(i) {
      var q = qs[i], d = T.q[i]; q.querySelectorAll('.ap-in').forEach(function (x) { x.classList.remove('bad'); });
      for (var k = 0; d.f && k < d.f.length; k++) {
        var n = d.f[k][0], x = inp(n), v = x.value.trim();
        if (n === 'name' && v.length < 2) return err(q, T.err.name, x);
        if (n === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)) return err(q, T.err.email, x);
        if (n === 'email' && FREE.test(v)) return err(q, T.err.free, x);
        if (n === 'company' && v.length < 2) return err(q, T.err.company, x);
        data[n] = v;
      }
      if (d.o && !q.querySelector('.ap-c.sel')) return err(q, T.err.pick);
      return true;
    }
    function next() { if (cur === 'end' || !valid(cur)) return; if (cur < T.q.length - 1) show(cur + 1); else finish(); }
    function finish() {
      var role = data.role, size = data.size;
      var leader = ['chro', 'dir', 'ld'].indexOf(role) > -1 || (role === 'mgr' && (size === 's3' || size === 's4'));
      var fit = leader && size !== 's1';
      var n = data.name.split(' ')[0], q = qs[qs.length - 1];
      var d = { name: data.name, email: data.email, company: data.company, role: data.roleT, size: data.sizeT, topic: data.topicT };
      var msg = (fit ? T.msgYes : T.msgNo).replace(/\{(\w+)\}/g, function (_, k) { return d[k] || ''; });
      q.querySelector('.ap-h').textContent = (fit ? T.yesH : T.noH).replace('{n}', n);
      q.querySelector('.ap-s').textContent = fit ? T.yesS : T.noS;
      var a = q.querySelector('a'); a.querySelector('span').textContent = fit ? T.yesB : T.noB; a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      show('end');
      if (fit) setTimeout(function () { if (el.classList.contains('on') && cur === 'end') window.open(a.href, '_blank'); }, 2200);
    }
    function pick(c) {
      var q = c.closest('.ap-q'), i = +q.dataset.q, key = ['', 'role', 'size', 'topic'][i];
      q.querySelectorAll('.ap-c').forEach(function (x) { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
      c.classList.add('sel', 'blink'); c.setAttribute('aria-checked', 'true'); setTimeout(function () { c.classList.remove('blink'); }, 620);
      data[key] = c.dataset.v; data[key + 'T'] = c.textContent.slice(1).trim();
      if (!T.q[i].f) setTimeout(next, 420); else q.querySelector('.ap-e').textContent = '';
    }
    el.addEventListener('click', function (e) {
      var c = e.target.closest('.ap-c'); if (c) return pick(c);
      if (e.target.closest('.ap-next')) return next();
      if (e.target.closest('.ap-bk')) return show(cur === 'end' ? T.q.length - 1 : cur - 1, true);
      if (e.target === el || e.target.closest('.ap-x')) close();
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') return close();
      if (e.key === 'Enter' && !e.target.closest('.ap-c, .ap-b, .ap-bk, .ap-x')) { e.preventDefault(); return next(); }
      if (cur !== 'end' && !e.target.closest('.ap-in') && /^[a-e]$/i.test(e.key)) { var c = qs[cur].querySelectorAll('.ap-c')['abcde'.indexOf(e.key.toLowerCase())]; if (c) pick(c); }
    });
    el.addEventListener('input', function (e) { if (e.target.classList.contains('ap-in')) { e.target.classList.remove('bad'); qs[cur].querySelector('.ap-e').textContent = ''; } });
    function open(topic) {
      last = document.activeElement; data = {};
      el.querySelectorAll('.ap-in').forEach(function (x) { x.value = ''; x.classList.remove('bad'); });
      el.querySelectorAll('.ap-c').forEach(function (x) { x.classList.remove('sel'); });
      if (topic) { var c = qs[3].querySelector('[data-v="' + topic + '"]'); if (c) { c.classList.add('sel'); data.topic = topic; data.topicT = c.textContent.slice(1).trim(); } }
      el.classList.add('on'); document.documentElement.style.overflow = 'hidden'; show(0);
    }
    function close() { el.classList.remove('on'); document.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
    document.addEventListener('click', function (e) { var t = e.target.closest('[data-apply]'); if (t) { e.preventDefault(); open(t.getAttribute('data-apply')); } });
    window.HRApply = { open: open, close: close };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
