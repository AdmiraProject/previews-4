/* Elastec HC: ventana de cita. Datos, día y hora, y mensaje listo para WhatsApp.
   La usan las cuatro versiones; el diseño vive en el cita.css de cada una.
   Se abre desde cualquier enlace a cotizar.html. Sin JS, esos enlaces llevan a la página. */
(function () {
  'use strict';
  var WA = '50687699191', ZONA = 'America/Costa_Rica', doc = document, raiz = doc.documentElement;
  var CAL = /^https:\/\/calendly\.com\/./.test(window.CALENDLY_URL || '') ? window.CALENDLY_URL : '';
  var PAISES = [['506', 'Costa Rica', 8], ['507', 'Panamá', 8], ['505', 'Nicaragua', 8], ['504', 'Honduras', 8], ['503', 'El Salvador', 8], ['502', 'Guatemala', 8], ['1', 'Rep. Dominicana, EE. UU.', 10], ['52', 'México', 10], ['57', 'Colombia', 10], ['593', 'Ecuador', 9], ['51', 'Perú', 9], ['34', 'España', 9]];
  var TEMAS = ['Solicitud de cotización', 'Apoyos elastoméricos', 'Juntas de expansión', 'Protección sísmica', 'Piezas de hule a la medida', 'Ingeniería', 'Catálogo de apoyos', 'Hablar con un ingeniero'];
  var HORAS = [['Mañana', ['7:30', '8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30']], ['Tarde', ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00']]];
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var FERIADOS = ['1-1', '4-11', '5-1', '7-25', '8-2', '8-15', '8-31', '9-15', '12-1', '12-25'], TOPE = 60;

  try { localStorage.removeItem('elastec_datos'); } catch (x) { }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var guarda = function (k, v) { try { sessionStorage.setItem(k, v); } catch (x) { } };
  var lee = function (k) { try { return sessionStorage.getItem(k); } catch (x) { return null; } };
  var liga = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };

  /* ---------- tema ---------- */
  var pagina = function (p) { return (p.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index'; };
  var PAG = { apoyos: TEMAS[1], 'guia-seleccion-de-apoyos': TEMAS[1], juntas: TEMAS[2], 'junta-hc50': 'Junta HC50', 'junta-dedo': 'Junta tipo dedo', 'juntas-para-edificios': 'Juntas para edificios', puentes: 'Puentes', edificios: 'Edificios', metros: 'Metros', represas: 'Represas', 'proteccion-sismica': TEMAS[3], 'otras-soluciones': TEMAS[4], ingenieria: TEMAS[5], calidad: 'Calidad y certificados' };
  var GENERAL = { apoyos: TEMAS[1], juntas: TEMAS[2], sismica: TEMAS[3], 'proteccion sismica': TEMAS[3], otra: TEMAS[4], 'otra solucion': TEMAS[4], puente: 'Puentes', edificio: 'Edificios' };
  var llano = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function temaPagina() {
    var p = pagina(location.pathname), t = /^apoyo-tipo-([a-f])$/.exec(p), h = doc.querySelector('h1');
    if (t) return 'Apoyo tipo ' + t[1].toUpperCase();
    if (/^proyecto-/.test(p) && h) return 'Similar a ' + h.textContent.replace(/\s+/g, ' ').trim();
    return PAG[p] || '';
  }
  function temaDe(a) {
    var d = a.getAttribute('data-tema') || a.getAttribute('data-solicitar') || '';
    if (/^(puentes|edificios|juntas-para-edificios)$/.test(pagina(location.pathname)) && TEMAS.indexOf(d) >= 0) d = '';
    if (d && d !== TEMAS[0]) return d.replace(/^Proyecto parecido: /, 'Similar a ');
    var q = new URL(a.href, location.href).searchParams, para = q.get('para') || '', t = /^tipo-([a-f])$/.exec(para), x = q.get('tema');
    if (x) return GENERAL[llano(x)] || x;
    if (t) return 'Apoyo tipo ' + t[1].toUpperCase();
    if (para === 'catalogo') return 'Catálogo de apoyos';
    if (q.get('ficha')) return 'Ficha técnica de apoyos';
    return temaPagina() || GENERAL[llano(para || q.get('necesito') || (q.get('obra') || '').replace('Otra', ''))] || TEMAS[0];
  }

  /* ---------- datos ---------- */
  function telefono(txt, cod) {
    var n = txt.replace(/\D/g, ''), i, p;
    if (/^\s*(\+|00)/.test(txt)) {
      n = n.replace(/^00/, '');
      for (i = 0; i < PAISES.length; i++) if (n.indexOf(PAISES[i][0]) === 0 && n.length === PAISES[i][0].length + PAISES[i][2]) { cod = PAISES[i][0]; n = n.slice(cod.length); break; }
      if (i === PAISES.length) { p = PAISES.filter(function (x) { return n.indexOf(x[0]) === 0; })[0]; if (p && !(p[0] === '52' && /^521\d{10}$/.test(n))) return { error: 'El número de ' + p[1].split(',')[0] + ' debe tener ' + p[2] + ' dígitos.' }; }
      if (i === PAISES.length) return n.length >= 9 && n.length <= 15 ? { ok: 1, txt: '+' + n } : { error: 'Revisa el número con su código de país.' };
    }
    p = PAISES.filter(function (x) { return x[0] === cod; })[0] || PAISES[0];
    if (n.length === p[0].length + p[2] && n.indexOf(p[0]) === 0) n = n.slice(p[0].length);
    if (!n) return { error: 'Escribe tu teléfono.' };
    if (n.length !== p[2]) return { error: 'El número debe tener ' + p[2] + ' dígitos.' };
    if (p[0] === '506' && !/^[24-8]/.test(n)) return { error: 'Revisa el número: no parece de Costa Rica.' };
    n = p[2] === 8 ? n.slice(0, 4) + ' ' + n.slice(4) : n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6);
    return { ok: 1, cod: p[0], num: n, txt: '+' + p[0] + ' ' + n };
  }
  var REGLA = {
    nombre: function (v) { return v.length > 1 && /\p{L}/u.test(v) ? '' : 'Escribe tu nombre.'; },
    correo: function (v) { return !v ? 'Escribe tu correo.' : /^[^\s@<>,;"]+@[^\s@<>,;".]+(\.[^\s@<>,;".]+)*\.[^\s@<>,;".]{2,}$/.test(v) ? '' : 'Revisa el correo. Ejemplo: nombre@empresa.com'; }
  };
  function revisar(f) {
    var v = function (n) { return f.elements[n].value.trim(); }, t = telefono(v('telefono'), f.elements.codigo ? f.elements.codigo.value : '506');
    return { errores: { nombre: REGLA.nombre(v('nombre')), correo: REGLA.correo(v('correo')), telefono: t.error || '' }, datos: { nombre: v('nombre').replace(/\s+/g, ' '), correo: v('correo'), telefono: t.txt || '', cod: t.cod || '', num: t.num || t.txt || '' } };
  }
  /* el código de país se ve corto y se elige con su nombre */
  var pinta = function (s) { var b = s.parentNode.querySelector('b'); if (b) b.textContent = '+' + s.value; };
  doc.addEventListener('change', function (e) { if (e.target.name === 'codigo') pinta(e.target); });
  addEventListener('pageshow', function () { [].forEach.call(doc.querySelectorAll('select[name=codigo]'), pinta); });
  var opciones = function (c) { return PAISES.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === c ? ' selected' : '') + '>' + p[1] + ' +' + p[0] + '</option>'; }).join(''); };

  /* ---------- fechas, siempre en hora de Costa Rica ---------- */
  function hoy() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: ZONA, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    return Date.UTC(p.year, p.month - 1, p.day);
  }
  var DD = 864e5;
  function pascua(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1); }
  function habil(t) {
    var d = new Date(t), h = hoy(), s = d.getUTCDay(), r = (pascua(d.getUTCFullYear()) - t) / DD;
    return t > h && t <= h + TOPE * DD && s > 0 && s < 6 && FERIADOS.indexOf((d.getUTCMonth() + 1) + '-' + d.getUTCDate()) < 0 && r !== 3 && r !== 2;
  }
  var largo = function (t) { var d = new Date(t); return DIA[d.getUTCDay()] + ' ' + d.getUTCDate() + ' de ' + MES[d.getUTCMonth()]; };
  var mayus = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  /* ---------- ventana ---------- */
  var ICO = { x: '<path d="M5 5l14 14M19 5L5 19"/>', izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>' };
  var ico = function (n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + ICO[n] + '</svg>'; };
  var D, caja, cue, S = {}, viene, mio = false, quieto = matchMedia('(prefers-reduced-motion:reduce)');
  var $ = function (s) { return D.querySelector(s); }, $$ = function (s) { return [].slice.call(D.querySelectorAll(s)); };

  function crear() {
    D = doc.createElement('dialog'); D.className = 'ct-dlg'; D.setAttribute('aria-labelledby', 'ct-h');
    D.innerHTML = '<div class="ct-caja"><button type="button" class="ct-x" aria-label="Cerrar">' + ico('x') + '</button><div class="ct-cab"><p class="ct-av" role="img"><i></i><i></i><i></i></p><h2 id="ct-h" tabindex="-1"></h2><p class="ct-d"></p></div><div class="ct-cue"></div></div>';
    doc.body.appendChild(D); caja = $('.ct-caja'); cue = $('.ct-cue');
    var fuera = false;
    D.addEventListener('mousedown', function (e) { fuera = e.target === D; });
    D.addEventListener('click', function (e) { if (e.target === D && fuera) return cerrar(); clic(e); });
    D.addEventListener('cancel', function (e) { e.preventDefault(); cerrar(); });
    D.addEventListener('close', limpia);
    D.addEventListener('keydown', teclas);
    D.addEventListener('submit', function (e) { e.preventDefault(); enviarDatos(); });
    D.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true') marca(e.target.name, revisar($('form')).errores[e.target.name]); });
    D.addEventListener('change', function (e) { var f = $('form'); if (e.target.name === 'codigo' && f && f.elements.telefono.getAttribute('aria-invalid') === 'true') marca('telefono', revisar(f).errores.telefono); });
    D.addEventListener('focusout', function (e) { var f = $('form'); if (e.target.name !== 'telefono' || !f) return; var r = revisar(f).datos; if (r.telefono) { if (r.cod) { f.elements.codigo.value = r.cod; pinta(f.elements.codigo); } else f.elements.codigo.parentNode.querySelector('b').textContent = 'Otro'; e.target.value = r.num; } });
  }
  function marca(n, t) {
    var i = $('[name=' + n + ']'), p = $('#ct-e-' + n); if (!i || !p) return;
    p.textContent = t || ''; i.setAttribute('aria-invalid', String(!!t)); i.closest('.ct-f').classList.toggle('ct-mal', !!t);
  }
  function cabeza(paso, h, d) {
    D.setAttribute('data-paso', paso); $('.ct-av').setAttribute('aria-label', 'Paso ' + paso + ' de 3');
    $$('.ct-av i').forEach(function (x, k) { x.className = k < paso ? 'si' : ''; });
    $('#ct-h').textContent = h; $('.ct-d').textContent = d; $('.ct-d').hidden = !d;
  }
  function entra(foco) {
    cue.classList.remove('ct-ent'); void cue.offsetWidth; cue.classList.add('ct-ent'); D.scrollTop = 0; caja.scrollTop = 0;
    var el = foco || $('#ct-h'); if (el) el.focus({ preventScroll: true });
  }
  var campo = function (n, l, i) { return '<div class="ct-f ct-f-' + n + '"><label for="ct-' + n + '">' + l + '</label>' + i + '<p class="ct-e" id="ct-e-' + n + '" role="alert"></p></div>'; };

  function paso1(foco) {
    var g = S.datos, t = S.tema, l = TEMAS.indexOf(t) < 0 ? [t].concat(TEMAS) : TEMAS, enForm = pagina(location.pathname) === 'cotizar';
    cabeza(1, S.habla || /ingeniero/i.test(t) ? 'Habla con un ingeniero' : /^(cat[aá]logo|ficha)/i.test(t) ? 'Pide la información' : 'Solicita tu cotización', 'Déjanos tus datos y elige cuándo quieres hablar con un ingeniero.');
    cue.innerHTML = '<form novalidate method="dialog" class="ct-form">' +
      campo('nombre', 'Nombre', '<input id="ct-nombre" name="nombre" maxlength="60" autocomplete="name" enterkeyhint="next" required aria-describedby="ct-e-nombre" value="' + esc(g.nombre || '') + '">') +
      campo('correo', 'Correo', '<input id="ct-correo" name="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" required aria-describedby="ct-e-correo" value="' + esc(g.correo || '') + '">') +
      campo('telefono', 'Teléfono', '<div class="ct-tel"><span class="ct-cod"><b aria-hidden="true">' + (/^\+/.test(g.num || '') ? 'Otro' : '+' + (g.cod || '506')) + '</b><select name="codigo" aria-label="Código de país">' + opciones(g.cod || '506') + '</select></span><input id="ct-telefono" name="telefono" type="tel" inputmode="tel" autocomplete="tel-national" required aria-describedby="ct-e-telefono" value="' + esc(g.num || '') + '"></div>') +
      campo('tema', 'Tema', '<select id="ct-tema" name="tema">' + l.map(function (x) { return '<option' + (x === t ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>') +
      '<div class="ct-pie"><button type="submit" class="ct-b">Elegir día y hora</button>' + (enForm ? '' : '<a class="ct-l" data-cita-no href="' + esc(S.href || 'cotizar.html') + '">Prefiero llenar la solicitud completa</a>') + '</div></form>';
    entra(foco);
  }
  function enviarDatos() {
    var f = $('form'), r = revisar(f), mal = Object.keys(r.errores).filter(function (n) { marca(n, r.errores[n]); return r.errores[n]; });
    if (mal.length) { f.elements[mal[0]].focus(); return; }
    S.datos = r.datos; S.tema = f.elements.tema.value; guarda('elastec-datos', JSON.stringify(S.datos)); paso2();
  }
  var pieDos = function (a) { return '<div class="ct-pie">' + a + '<button type="button" class="ct-l" data-ct="directo">Prefiero WhatsApp directo</button></div>'; };
  function paso2() {
    cabeza(2, 'Elige día y hora', 'Es una llamada con un ingeniero, en hora de Costa Rica.');
    if (CAL) {
      var u = new URL(CAL); [['name', S.datos.nombre], ['email', S.datos.correo], ['embed_domain', location.hostname || 'localhost'], ['embed_type', 'Inline'], ['hide_gdpr_banner', '1']].forEach(function (x) { u.searchParams.set(x[0], x[1]); });
      cue.innerHTML = '<div class="ct-real"><p>Cargando el calendario…</p><iframe title="Calendario para elegir día y hora" src="' + esc(u.href) + '"></iframe></div>' + pieDos('');
    } else {
      var p = hoy() + DD; while (!habil(p)) p += DD;
      if (!S.dia || !habil(S.dia)) { S.dia = 0; S.hora = ''; }
      var d = new Date(S.dia || p); S.mes = d.getUTCFullYear() * 12 + d.getUTCMonth();
      cue.innerHTML = '<p class="ct-nota"><span>Calendario de ejemplo</span></p><div class="ct-ag"><div class="ct-cal"></div><div class="ct-hs"></div></div>' + pieDos('<p class="ct-e ct-falta" role="alert"></p><button type="button" class="ct-b" data-ct="confirmar">Confirmar y abrir WhatsApp</button>');
      calendario(); horas();
    }
    entra();
  }
  function calendario() {
    var y = Math.floor(S.mes / 12), m = S.mes % 12, ini = Date.UTC(y, m, 1), n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), h = hoy(), i, t, ok, s = '', v = (new Date(ini).getUTCDay() + 6) % 7, act = 0;
    var a = new Date(h), z = new Date(h + TOPE * DD), min = a.getUTCFullYear() * 12 + a.getUTCMonth(), max = z.getUTCFullYear() * 12 + z.getUTCMonth();
    for (i = 1; i <= n; i++) { t = ini + (i - 1) * DD; if (habil(t) && (t === S.dia || !act)) act = t; }
    for (i = 0; i < v; i++) s += '<span></span>';
    for (i = 1; i <= n; i++) { t = ini + (i - 1) * DD; ok = habil(t); s += '<button type="button" data-dia="' + t + '"' + (ok ? '' : ' disabled') + ' tabindex="' + (t === act ? 0 : -1) + '" aria-pressed="' + (t === S.dia) + '" aria-label="' + largo(t) + '">' + i + '</button>'; }
    $('.ct-cal').innerHTML = '<div class="ct-mes"><button type="button" data-ct="antes" aria-label="Mes anterior"' + (S.mes <= min ? ' disabled' : '') + '>' + ico('izq') + '</button><p aria-live="polite">' + mayus(MES[m]) + ' ' + y + '</p><button type="button" data-ct="luego" aria-label="Mes siguiente"' + (S.mes >= max ? ' disabled' : '') + '>' + ico('der') + '</button></div><div class="ct-sem" aria-hidden="true">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="ct-dias" role="group" aria-label="Días disponibles">' + s + '</div>';
  }
  function horas() {
    var act = S.hora || HORAS[0][1][0];
    $('.ct-hs').innerHTML = '<p class="ct-ht">' + (S.dia ? mayus(largo(S.dia)) : 'Primero elige un día') + '</p>' + HORAS.map(function (g) {
      return '<div class="ct-hg" role="group" aria-label="' + g[0] + '"><p>' + g[0] + '</p><div>' + g[1].map(function (h) { return '<button type="button" data-hora="' + h + '"' + (S.dia ? '' : ' disabled') + ' tabindex="' + (h === act ? 0 : -1) + '" aria-pressed="' + (h === S.hora) + '">' + h + '</button>'; }).join('') + '</div></div>';
    }).join('');
  }
  var elige = function (at, v) { $$('[' + at + ']').forEach(function (b) { var si = b.getAttribute(at) === String(v); b.setAttribute('aria-pressed', si); b.tabIndex = si ? 0 : -1; }); };

  function mensaje(modo) {
    var l = ['Hola, soy ' + S.datos.nombre + '.', 'Tema: ' + S.tema];
    if (modo === 'fecha') l.push('Quiero hablar con un ingeniero el ' + S.cuando + ' (hora de Costa Rica).');
    if (modo === 'calendly') l.push('Ya agendé la llamada en el calendario.');
    return l.concat(S.extra).join('\n');
  }
  function paso3(modo) {
    var n = S.datos.nombre.split(' ')[0], m = mensaje(modo), u = liga(m), f = function (a, b) { return '<div><dt>' + a + '</dt><dd>' + esc(b) + '</dd></div>'; };
    guarda('elastec-cita', m); try { window.open(u, '_blank', 'noopener'); } catch (x) { }
    S.fin = Date.now();
    cabeza(3, modo === 'calendly' ? 'Tu llamada quedó agendada' : 'Listo, ' + n, modo === 'fecha' ? 'Envía el mensaje en WhatsApp y te confirmamos la llamada.' : modo === 'calendly' ? 'La confirmación llega a tu correo. Envía el mensaje en WhatsApp para darnos los detalles.' : 'Tu mensaje está escrito. Envíalo en WhatsApp y seguimos por ahí.');
    cue.innerHTML = '<dl class="ct-res">' + (modo === 'fecha' ? f('Día', mayus(largo(S.dia))) + f('Hora', S.hora + ', hora de Costa Rica') : '') + f('Tema', S.tema) + '</dl><p class="ct-pl">Ahí mismo puedes adjuntar planos o fotos.</p><div class="ct-pie"><a class="ct-b" data-ct="abrir" href="' + esc(u) + '" target="_blank" rel="noopener">Abrir WhatsApp</a>' + (modo === 'calendly' ? '<button type="button" class="ct-l" data-ct="cerrar">Cerrar</button>' : '<button type="button" class="ct-l" data-ct="cambiar">' + (modo === 'fecha' ? 'Cambiar día u hora' : 'Elegir día y hora') + '</button>') + '</div>';
    entra();
  }

  function clic(e) {
    var b = e.target.closest('button,a'); if (!b) return;
    if (b.classList.contains('ct-x')) return cerrar();
    if (b.getAttribute('data-ct') === 'abrir' && Date.now() - S.fin < 700) { e.preventDefault(); return; }
    if (b.hasAttribute('data-cita-no')) { var f = $('form').elements; guarda('elastec-datos', JSON.stringify({ nombre: f.nombre.value.trim(), correo: f.correo.value.trim(), num: f.telefono.value.trim(), cod: f.codigo.value })); var tv = f.tema.value; guarda('elastec-tema', tv === TEMAS[0] ? '' : tv); if (tv !== S.tema) b.href = 'cotizar.html'; if (!(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); location.replace(b.href); } return; }
    if (b.hasAttribute('data-dia')) { S.dia = +b.getAttribute('data-dia'); elige('data-dia', S.dia); $('.ct-falta').textContent = ''; horas(); return; }
    if (b.hasAttribute('data-hora')) { S.hora = b.getAttribute('data-hora'); elige('data-hora', S.hora); $('.ct-falta').textContent = ''; return; }
    switch (b.getAttribute('data-ct')) {
      case 'antes': case 'luego': var k = b.getAttribute('data-ct'); S.mes += k === 'antes' ? -1 : 1; calendario(); var o = $('[data-ct=' + k + ']'); (o.disabled ? $('.ct-dias [tabindex="0"]') || $('#ct-h') : o).focus(); break;
      case 'directo': paso3('directo'); break;
      case 'cambiar': paso2(); break;
      case 'cerrar': cerrar(); break;
      case 'confirmar':
        if (!S.dia || !S.hora) { $('.ct-falta').textContent = S.dia ? 'Elige una hora.' : 'Elige un día y una hora.'; ($(S.dia ? '.ct-hs [tabindex="0"]' : '.ct-dias [tabindex="0"]') || b).focus(); return; }
        S.cuando = largo(S.dia) + ' a las ' + S.hora; paso3('fecha');
    }
  }
  function teclas(e) {
    if (e.key === 'Tab') {
      var l = $$('a[href],button,input,select,iframe').filter(function (x) { return !x.disabled && x.tabIndex >= 0 && x.getClientRects().length; }), i = l.indexOf(doc.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0].focus(); }
      return;
    }
    var at = e.target.hasAttribute('data-dia') ? 'data-dia' : e.target.hasAttribute('data-hora') ? 'data-hora' : '', p = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: at === 'data-dia' ? -7 : -3, ArrowDown: at === 'data-dia' ? 7 : 3 }[e.key];
    if (!at || !p) return; e.preventDefault();
    var b = $$('[' + at + ']'), k = b.indexOf(e.target) + p;
    if (at === 'data-dia') while (b[k] && b[k].disabled) k += p > 0 ? 1 : -1;
    if (b[k]) { e.target.tabIndex = -1; b[k].tabIndex = 0; b[k].focus(); }
    else if (at === 'data-dia') { var f = $('[data-ct=' + (p > 0 ? 'luego' : 'antes') + ']'); if (!f.disabled) { S.mes += p > 0 ? 1 : -1; calendario(); var q = $$('[data-dia]:not([disabled])'), z = q[p > 0 ? 0 : q.length - 1]; if (z) { var c = $('.ct-dias [tabindex="0"]'); if (c) c.tabIndex = -1; z.tabIndex = 0; z.focus(); } } }
  }
  addEventListener('message', function (e) {
    var f = D && D.open && $('.ct-real iframe');
    if (f && e.origin === 'https://calendly.com' && e.source === f.contentWindow && e.data && e.data.event === 'calendly.event_scheduled') paso3('calendly');
  });

  /* con el teclado del teléfono abierto, la ventana usa solo el alto visible */
  var vv = window.visualViewport, alto = function () { if (!D || !D.open) return; D.style.setProperty('--ct-vh', vv.height * vv.scale + 'px'); D.style.setProperty('--ct-vt', vv.offsetTop + 'px'); };
  if (vv) { vv.addEventListener('resize', function () { alto(); var a = doc.activeElement; if (D && D.open && a && a.form && D.contains(a)) a.scrollIntoView({ block: 'center' }); }); vv.addEventListener('scroll', alto); }

  function abrir(o) {
    o = o || {}; if (D && D.open) return;
    if (!D) crear();
    viene = [o.desde, doc.activeElement];
    [].forEach.call(doc.querySelectorAll('dialog[open]'), function (d) { d.close(); });
    doc.dispatchEvent(new CustomEvent('cita:abre'));
    var g = {}; try { g = JSON.parse(lee('elastec-datos')) || {}; } catch (x) { }
    S = { tema: o.tema || temaPagina() || TEMAS[0], href: o.href, viva: true, habla: !!(o.desde && o.desde.textContent && /habla.*ingeniero/i.test(o.desde.textContent)), extra: o.extra || [], datos: o.datos || g, dia: 0, hora: '' };
    if (o.datos) guarda('elastec-datos', JSON.stringify(o.datos));
    if (innerWidth > raiz.clientWidth) raiz.classList.add('ct-barra');
    raiz.classList.add('ct-fija'); clearTimeout(reloj);
    D.showModal(); if (vv) alto();
    if (o.datos) paso2(); else paso1();
    if (!o.datos && matchMedia('(hover:hover) and (pointer:fine)').matches) { var v = ['nombre', 'correo', 'telefono'].filter(function (n) { return !$('[name=' + n + ']').value; })[0]; if (v) $('[name=' + v + ']').focus({ preventScroll: true }); }
    void D.offsetWidth; D.classList.add('ct-on');
    if (!mio) { history.pushState({ cita: 1 }, ''); mio = true; }
  }
  var reloj;
  function cerrar(atras) {
    if (!D || !D.open || !D.classList.contains('ct-on')) return;
    D.classList.remove('ct-on');
    if (mio) { mio = false; if (atras !== true) history.back(); }
    reloj = setTimeout(function () { if (D.open) D.close(); limpia(); }, quieto.matches ? 0 : 280);
  }
  function limpia() {
    if (!S.viva || D.open) return; S.viva = false;
    D.classList.remove('ct-on'); if (mio) { mio = false; history.back(); }
    raiz.classList.remove('ct-fija', 'ct-barra'); cue.innerHTML = '';
    var b = viene.concat([].slice.call(doc.querySelectorAll('header button[aria-expanded],nav button[aria-expanded]'))).filter(function (x) { return x && x !== doc.body && x.isConnected && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; })[0];
    if (b) b.focus({ preventScroll: true });
  }
  addEventListener('popstate', function () { if (mio) cerrar(true); });

  doc.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('data-cita-no') || a.origin !== location.origin || pagina(a.pathname) !== 'cotizar' || (a.hash && pagina(location.pathname) === 'cotizar')) return;
    e.preventDefault(); abrir({ tema: temaDe(a), href: a.getAttribute('href'), desde: a });
  });

  /* gracias.html: si hay un mensaje de esta visita, el botón lo lleva */
  var m = lee('elastec-cita'); if (m) [].forEach.call(doc.querySelectorAll('[data-cita-msg]'), function (a) { a.href = liga(m); });
  var r = doc.querySelector('[data-cita-texto]'); if (m && r) r.textContent = m;

  /* las solicitudes completas empiezan con lo que ya escribió */
  var gd = {}, gt = lee('elastec-tema'); try { gd = JSON.parse(lee('elastec-datos')) || {}; } catch (x) { }
  [].forEach.call(doc.querySelectorAll('form'), function (f) {
    var e = f.elements; if (!e.telefono || !e.codigo) return;
    if (!e.nombre.value) e.nombre.value = gd.nombre || ''; if (!e.correo.value) e.correo.value = gd.correo || '';
    if (!e.telefono.value && gd.num) { e.telefono.value = gd.num; if (gd.cod) e.codigo.value = gd.cod; } pinta(e.codigo);
    /* el tema elegido marca su casilla; si no tiene, va en el detalle. Corre después del guion de cada versión */
    if (gt && pagina(location.pathname) === 'cotizar') doc.addEventListener('DOMContentLoaded', function () {
      var re = [0, /^apoyo/, /^junta/, /sismica/, /hule|^otra/, 0, /^catalogo/][TEMAS.indexOf(gt)], l = [].slice.call(f.querySelectorAll('[name=necesitas],[name=necesito],[name=necesidad] option,input[name=necesidad]')), o = re && l.filter(function (x) { return re.test(llano(x.value)); })[0];
      if (o) l.forEach(function (x) { x[x.tagName === 'OPTION' ? 'selected' : 'checked'] = x === o; });
      else { var t = f.querySelector('textarea[name=detalle]') || f.querySelector('textarea'); if (t && !t.value) t.value = gt + '. '; }
      try { sessionStorage.removeItem('elastec-tema'); } catch (x) { }
    });
  });

  window.Cita = { abrir: abrir, revisar: revisar, tema: temaPagina };
})();
