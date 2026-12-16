/* Egregor lead popup -> WhatsApp. Shared by every version.
   Open with any element carrying [data-eg-popup] (optional value = preselected program key).
   Skin per version by setting CSS vars on :root (see --egp-*). Language = <html lang>. */
(function () {
  var WA = '523342100994'; // +52 1 33 4210 0994 (egregor.io)
  var es = (document.documentElement.lang || 'es').toLowerCase().indexOf('es') === 0;
  var T = es ? {
    k: 'Habla con un asesor', h: 'Arma el programa de inglés de tu equipo',
    s: 'Déjanos tus datos y seguimos por WhatsApp en minutos.',
    name: 'Nombre completo', phone: 'WhatsApp', email: 'Correo de trabajo', company: 'Empresa',
    size: 'Tamaño del equipo', prog: '¿Qué te interesa?', pick: 'Selecciona una opción',
    sizes: ['Solo yo', '2 - 10', '11 - 50', '51 - 200', '201 - 1,000', '1,000+'],
    progs: { gop: 'Inglés de negocios (Global Opportunities)', glp: 'Liderazgo global (Global Leadership)', gum: 'Alta dirección (Global Upper Management)', me: 'Inglés para mí ($990 MXN/mes)' },
    cta: 'Continuar en WhatsApp', legal: 'Al continuar aceptas el aviso de privacidad de Egregor.',
    done: '¡Listo, {n}!', doneS: 'Te llevamos a WhatsApp para terminar con un asesor.', open: 'Abrir WhatsApp',
    err: 'Revisa este campo', close: 'Cerrar',
    msg: 'Hola Egregor, soy {name} de {company}. Me interesa: {prog}. Tamaño del equipo: {size}. Correo: {email}.'
  } : {
    k: 'Talk to an advisor', h: "Build your team's English program",
    s: "Leave your details and we'll continue on WhatsApp in minutes.",
    name: 'Full name', phone: 'WhatsApp', email: 'Work email', company: 'Company',
    size: 'Team size', prog: 'What are you interested in?', pick: 'Select an option',
    sizes: ['Just me', '2 - 10', '11 - 50', '51 - 200', '201 - 1,000', '1,000+'],
    progs: { gop: 'Business English (Global Opportunities)', glp: 'Global leadership (Global Leadership)', gum: 'Upper management (Global Upper Management)', me: 'English for me ($990 MXN/month)' },
    cta: 'Continue on WhatsApp', legal: "By continuing you accept Egregor's privacy notice.",
    done: "You're all set, {n}!", doneS: "We're taking you to WhatsApp to finish with an advisor.", open: 'Open WhatsApp',
    err: 'Check this field', close: 'Close',
    msg: "Hi Egregor, I'm {name} from {company}. I'm interested in: {prog}. Team size: {size}. Email: {email}."
  };
  var css = '' +
    '.egp{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(10,10,12,.56);font-family:var(--egp-font,inherit)}' +
    '.egp.on{display:flex;animation:egpF .2s ease}' +
    '.egp-box{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 32px);overflow:auto;background:var(--egp-bg,#fff);color:var(--egp-ink,#121117);border-radius:var(--egp-radius,16px);padding:40px 40px 32px;box-shadow:0 24px 80px rgba(0,0,0,.28);animation:egpU .28s cubic-bezier(.2,.8,.2,1)}' +
    '.egp-x{position:absolute;top:16px;right:16px;width:40px;height:40px;border:0;background:transparent;border-radius:50%;cursor:pointer;color:inherit;font-size:24px;line-height:1}' +
    '.egp-x:hover{background:rgba(0,0,0,.06)}' +
    '.egp-k{font-size:14px;font-weight:600;letter-spacing:.02em;color:var(--egp-accent-ink,#8f6a12);margin:0 0 8px}' +
    '.egp-h{font-family:var(--egp-head,inherit);font-size:32px;line-height:1.1;font-weight:700;letter-spacing:-.01em;margin:0 0 8px}' +
    '.egp-s{font-size:16px;line-height:24px;opacity:.72;margin:0 0 24px}' +
    '.egp-g{display:grid;grid-template-columns:1fr 1fr;gap:16px}.egp-f{display:flex;flex-direction:column;gap:6px}.egp-f.w{grid-column:1/-1}' +
    '.egp label{font-size:14px;font-weight:600}' +
    '.egp input,.egp select{height:48px;border:var(--egp-field-bd,2px solid #DCDCE5);border-radius:var(--egp-field-radius,8px);padding:0 14px;font:inherit;font-size:16px;color:inherit;background:var(--egp-field-bg,#fff);outline:0;width:100%;box-sizing:border-box;-webkit-appearance:none;appearance:none}' +
    '.egp select{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%23121117%27 stroke-width=%272%27%3E%3Cpath d=%27m3 6 5 5 5-5%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:40px}' +
    '.egp input:focus,.egp select:focus{border-color:var(--egp-ink,#121117)}' +
    '.egp .bad{border-color:#d12d2d!important}' +
    '.egp-ph{display:flex;align-items:center}.egp-ph span{height:48px;display:flex;align-items:center;padding:0 12px;border:var(--egp-field-bd,2px solid #DCDCE5);border-right:0;border-radius:var(--egp-field-radius,8px) 0 0 var(--egp-field-radius,8px);font-size:16px;white-space:nowrap}.egp-ph input{border-radius:0 var(--egp-field-radius,8px) var(--egp-field-radius,8px) 0}' +
    '.egp-b{margin-top:24px;width:100%;height:56px;border:var(--egp-btn-bd,0);border-radius:var(--egp-btn-radius,8px);background:var(--egp-accent,#d8a637);color:var(--egp-accent-on,#0e0e11);font:inherit;font-size:18px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:filter .15s}' +
    '.egp-b:hover{filter:brightness(.94)}' +
    '.egp-l{font-size:12px;line-height:18px;opacity:.6;margin:12px 0 0;text-align:center}' +
    '.egp-ok{text-align:center;padding:24px 0 8px}.egp-ok i{display:inline-flex;width:64px;height:64px;border-radius:50%;background:#25D366;align-items:center;justify-content:center;margin-bottom:20px}' +
    '@keyframes egpF{from{opacity:0}}@keyframes egpU{from{opacity:0;transform:translateY(16px) scale(.98)}}' +
    '@media(max-width:560px){.egp{align-items:flex-end;padding:0}.egp-box{border-radius:20px 20px 0 0;padding:32px 20px 24px;max-height:92vh}.egp-g{grid-template-columns:1fr}.egp-h{font-size:26px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var wa = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.6 3.6 0 0 0-1.1 2.6 6.2 6.2 0 0 0 1.3 3.3 14.1 14.1 0 0 0 5.4 4.8c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.4ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.9 18L.2 24l6.2-1.6A11.8 11.8 0 1 0 12 .2Z"/></svg>';
  var opts = function (arr) { return arr.map(function (v) { return '<option>' + v + '</option>'; }).join(''); };
  var popts = Object.keys(T.progs).map(function (k) { return '<option value="' + k + '">' + T.progs[k] + '</option>'; }).join('');
  var el = document.createElement('div'); el.className = 'egp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = '<div class="egp-box"><button class="egp-x" aria-label="' + T.close + '">&times;</button>' +
    '<form novalidate><p class="egp-k">' + T.k + '</p><h2 class="egp-h">' + T.h + '</h2><p class="egp-s">' + T.s + '</p>' +
    '<div class="egp-g">' +
    '<div class="egp-f w"><label for="egp-n">' + T.name + '</label><input id="egp-n" name="name" autocomplete="name" required></div>' +
    '<div class="egp-f"><label for="egp-p">' + T.phone + '</label><div class="egp-ph"><span>🇲🇽 +52</span><input id="egp-p" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" required></div></div>' +
    '<div class="egp-f"><label for="egp-e">' + T.email + '</label><input id="egp-e" name="email" type="email" autocomplete="email" required></div>' +
    '<div class="egp-f"><label for="egp-c">' + T.company + '</label><input id="egp-c" name="company" autocomplete="organization" required></div>' +
    '<div class="egp-f"><label for="egp-s">' + T.size + '</label><select id="egp-s" name="size" required><option value="">' + T.pick + '</option>' + opts(T.sizes) + '</select></div>' +
    '<div class="egp-f w"><label for="egp-g">' + T.prog + '</label><select id="egp-g" name="prog" required><option value="">' + T.pick + '</option>' + popts + '</select></div>' +
    '</div><button class="egp-b" type="submit">' + wa + T.cta + '</button><p class="egp-l">' + T.legal + '</p></form>' +
    '<div class="egp-ok" hidden><i>' + wa.replace('currentColor', '#fff').replace(/22/g, '34') + '</i><h2 class="egp-h"></h2><p class="egp-s">' + T.doneS + '</p><a class="egp-b" target="_blank" rel="noopener">' + wa + T.open + '</a></div></div>';
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(el); });
  if (document.body) document.body.appendChild(el);
  var form = el.querySelector('form'), ok = el.querySelector('.egp-ok'), last = null;
  function open(prog) {
    last = document.activeElement; form.hidden = false; ok.hidden = true;
    if (prog && T.progs[prog]) form.prog.value = prog;
    el.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { form.name.focus(); }, 60);
  }
  function close() { el.classList.remove('on'); document.documentElement.style.overflow = ''; if (last) last.focus(); }
  el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('.egp-x')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('on')) close(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-eg-popup]'); if (!t) return; e.preventDefault(); open(t.getAttribute('data-eg-popup'));
  });
  form.addEventListener('input', function (e) { e.target.classList.remove('bad'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var bad = null;
    [form.name, form.phone, form.email, form.company, form.size, form.prog].forEach(function (f) {
      var v = (f.value || '').trim(), okv = !!v;
      if (f === form.phone) okv = v.replace(/\D/g, '').length >= 10;
      if (f === form.email) okv = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (!okv) { f.classList.add('bad'); bad = bad || f; }
    });
    if (bad) { bad.focus(); return; }
    var d = { name: form.name.value.trim(), company: form.company.value.trim(), email: form.email.value.trim(), size: form.size.value, prog: T.progs[form.prog.value], phone: '+52' + form.phone.value.replace(/\D/g, '') };
    try { var L = JSON.parse(localStorage.getItem('eg_leads') || '[]'); L.push(Object.assign({ t: Date.now(), page: location.pathname }, d)); localStorage.setItem('eg_leads', JSON.stringify(L)); } catch (x) {}
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(T.msg.replace(/\{(\w+)\}/g, function (_, k) { return d[k]; }));
    form.hidden = true; ok.hidden = false; ok.querySelector('h2').textContent = T.done.replace('{n}', d.name.split(' ')[0]);
    ok.querySelector('a').href = url;
    setTimeout(function () { if (el.classList.contains('on')) location.href = url; }, 1400);
  });
  window.EgPopup = { open: open, close: close };
})();

/* ---- focal points: keep people's faces inside photo crops on every screen size ---- */
(function(){var F={"pexels-15177076.jpg":[0.567,0.225,0.074],"pexels-3727464.jpg":[0.492,0.191,0.078],"pexels-7652178.jpg":[0.451,0.396,0.15],"pexels-4342126.jpg":[0.572,0.418,0.313],"tm-2.jpg":[0.552,0.526,0.353],"tm-4.jpg":[0.451,0.557,0.391],"pexels-18999270.jpg":[0.837,0.375,0.345],"pexels-7640442.jpg":[0.497,0.475,0.401],"pexels-15361048.jpg":[0.478,0.487,0.163],"v5-hero.jpg":[0.551,0.26,0.125],"v3-article-2.jpg":[0.589,0.257,0.14],"v5-card-teacher.jpg":[0.446,0.208,0.065],"v5-av-1.jpg":[0.485,0.244,0.091],"v5-av-3.jpg":[0.48,0.488,0.259],"v5-t-2.jpg":[0.483,0.249,0.082],"v5-av-5.jpg":[0.513,0.5,0.212],"v5-step-1.jpg":[0.609,0.305,0.192],"v5-t-1.jpg":[0.405,0.576,0.198],"v4-av-3.jpg":[0.46,0.307,0.148],"class-poster.jpg":[0.471,0.243,0.038],"egregor-film-poster.jpg":[0.315,0.213,0.047],"v5-slide-3.jpg":[0.577,0.344,0.19],"v4-ev-8.jpg":[0.65,0.318,0.193],"v3-negotiation.jpg":[0.477,0.25,0.093],"v5-slide-1.jpg":[0.354,0.507,0.448],"v3-hero-poster.jpg":[0.537,0.362,0.154],"v5-slide-2.jpg":[0.638,0.367,0.077],"v4-ev-9.jpg":[0.494,0.276,0.113],"v4-ev-2.jpg":[0.68,0.358,0.315],"v4-ev-12.jpg":[0.528,0.562,0.395],"v4-ev-7.jpg":[0.51,0.413,0.237],"v4-teacher-10.jpg":[0.609,0.305,0.192],"v4-ev-6.jpg":[0.515,0.388,0.217],"v4-ev-3.jpg":[0.798,0.381,0.16],"v4-ev-5.jpg":[0.49,0.477,0.372],"v4-ev-4.jpg":[0.59,0.522,0.355],"v2-L-1600880292203.jpg":[0.674,0.329,0.252],"v2-L-1552664730.jpg":[0.528,0.562,0.392],"v2-L-1542744173.jpg":[0.36,0.308,0.19],"v2-L-1543269865.jpg":[0.493,0.277,0.115],"v2-L-1560439513.jpg":[0.681,0.357,0.313],"v2-1522071820081.jpg":[0.592,0.133,0.037],"v2-1559136555.jpg":[0.392,0.443,0.402],"v2-L-1611095973763.jpg":[0.538,0.333,0.197],"v2-1581091226825.jpg":[0.55,0.502,0.442],"v2-1580894908361.jpg":[0.812,0.184,0.027],"v2-L-1515187029135.jpg":[0.513,0.384,0.217],"v2-1573497019940.jpg":[0.492,0.374,0.253],"v2-1507003211169.jpg":[0.47,0.387,0.186],"v2-1580489944761.jpg":[0.493,0.537,0.357],"v2-1500648767791.jpg":[0.477,0.366,0.164],"v2-1531123897727.jpg":[0.578,0.396,0.163],"v2-1556157382.jpg":[0.505,0.351,0.235],"v2-1517245386807.jpg":[0.244,0.104,0.0],"v2-1573496359142.jpg":[0.561,0.283,0.201],"v2-1551836022.jpg":[0.454,0.39,0.313],"v2-L-1573496359142.jpg":[0.561,0.283,0.201],"v2-1560250097.jpg":[0.483,0.279,0.126],"v2-L-1590650153855.jpg":[0.693,0.378,0.29],"v2-1506794778202.jpg":[0.493,0.334,0.153],"v2-1508214751196.jpg":[0.434,0.414,0.208],"v2-1519085360753.jpg":[0.551,0.266,0.178],"v2-L-1504384308090.jpg":[0.73,0.462,0.44],"v2-1494790108377.jpg":[0.487,0.336,0.189],"v2-1472099645785.jpg":[0.529,0.446,0.313],"v2-1544005313.jpg":[0.495,0.379,0.206],"v2-1539571696357.jpg":[0.512,0.458,0.289],"v2-1529626455594.jpg":[0.492,0.533,0.364],"v2-1438761681033.jpg":[0.502,0.449,0.193],"v2-1552664730.jpg":[0.528,0.562,0.395],"v2-1588196749597.jpg":[0.798,0.381,0.16],"v2-1531545514256.jpg":[0.51,0.413,0.237],"v2-1622675363311.jpg":[0.404,0.412,0.262],"v2-1611095973763.jpg":[0.537,0.335,0.2],"v2-1522202176988.jpg":[0.65,0.318,0.193],"v2-L-1528605248644.jpg":[0.574,0.4,0.3],"v2-L-1588196749597.jpg":[0.798,0.381,0.16],"v2-L-1522202176988.jpg":[0.65,0.318,0.195],"v2-L-1531482615713.jpg":[0.801,0.45,0.225],"v2-1600880292203.jpg":[0.486,0.295,0.182],"v2-1600486913747.jpg":[0.489,0.421,0.2],"v2-1577896851231.jpg":[0.299,0.429,0.208],"v2-1590650153855.jpg":[0.694,0.378,0.292],"v2-L-1522071820081.jpg":[0.592,0.133,0.038],"v2-1557804506.jpg":[0.49,0.477,0.372],"v2-L-1556761175.jpg":[0.739,0.404,0.311],"v2-1591115765373.jpg":[0.59,0.522,0.355],"v2-1560439513.jpg":[0.68,0.358,0.315],"v2-1515187029135.jpg":[0.515,0.388,0.217],"v3-clients.jpg":[0.492,0.191,0.078],"v3-article-1.jpg":[0.381,0.423,0.162],"v3-article-3.jpg":[0.464,0.187,0.077],"v4-teacher-1.jpg":[0.485,0.244,0.091],"v4-teacher-2.jpg":[0.48,0.488,0.259],"v4-teacher-3.jpg":[0.557,0.428,0.247],"v4-teacher-4.jpg":[0.49,0.374,0.253],"v4-teacher-5.jpg":[0.405,0.576,0.198],"v4-teacher-8.jpg":[0.513,0.5,0.212],"v4-teacher-9.jpg":[0.446,0.208,0.065],"v5-av-4.jpg":[0.557,0.428,0.247],"v5-av-2.jpg":[0.361,0.545,0.163],"v5-x-pro-5.jpg":[0.493,0.537,0.357],"v5-card-practice.jpg":[0.46,0.307,0.148],"v5-t-3.jpg":[0.49,0.374,0.253],"v5-x-pro-6.jpg":[0.483,0.279,0.126],"v5-x-pro-3.jpg":[0.477,0.366,0.164],"v5-x-article-2.jpg":[0.589,0.257,0.14],"v5-x-article-1.jpg":[0.381,0.423,0.162],"v5-x-hero-b2c-poster.jpg":[0.581,0.184,0.081],"v5-x-hero-poster.jpg":[0.578,0.311,0.235],"v5-x-ev-12.jpg":[0.528,0.562,0.395],"v5-x-ev-5.jpg":[0.49,0.477,0.372],"v5-x-ev-7.jpg":[0.51,0.413,0.237],"v5-x-ev-9.jpg":[0.494,0.276,0.113],"v5-x-negotiation.jpg":[0.477,0.25,0.093],"v5-x-ev-3.jpg":[0.798,0.381,0.16],"v5-x-ev-2.jpg":[0.68,0.358,0.315],"v5-x-ev-6.jpg":[0.515,0.388,0.217],"v5-x-ev-8.jpg":[0.65,0.318,0.193],"v5-x-article-3.jpg":[0.464,0.187,0.077]};
function pc(v,d){v=(v||'').trim();if(v==='left'||v==='top')return 0;if(v==='right'||v==='bottom')return 1;if(v==='center'||!v)return .5;if(/%$/.test(v))return parseFloat(v)/100;if(/px$/.test(v))return d?parseFloat(v)/d:.5;return .5}
function fit(el,name,nw,nh,isBg){var f=F[name];if(!f||!nw)return;var r=el.getBoundingClientRect(),w=r.width,h=r.height;if(w<40||h<40)return;
 var s=Math.max(w/nw,h/nh),rw=nw*s,rh=nh*s,cs=getComputedStyle(el);
 var p=(isBg?cs.backgroundPosition:cs.objectPosition).split(',')[0].split(/\s+/);
 var dx=w-rw,dy=h-rh,px=pc(p[0],dx),py=pc(p[1]||'center',dy);
 if(el.__egF){px=el.__egF[0];py=el.__egF[1]}else el.__egF=[px,py];
 var nx=(f[0]*rw+dx*px)/w,ny=(f[1]*rh+dy*py)/h,top=(f[2]*rh+dy*py)/h;
 var tx=Math.min(.72,Math.max(.28,nx)),ty=Math.min(.58,Math.max(.24,ny));if(top<.04)ty=Math.max(ty,ny+(.04-top));
 var qx=px,qy=py;if(Math.abs(dx)>1&&tx!==nx)qx=Math.min(1,Math.max(0,(tx*w-f[0]*rw)/dx));if(Math.abs(dy)>1&&ty!==ny)qy=Math.min(1,Math.max(0,(ty*h-f[1]*rh)/dy));
 if(Math.abs(qx-px)<.01&&Math.abs(qy-py)<.01){if(isBg)el.style.backgroundPosition='';else el.style.objectPosition='';return}
 var v=(qx*100).toFixed(1)+'% '+(qy*100).toFixed(1)+'%';if(isBg)el.style.backgroundPosition=v;else el.style.objectPosition=v}
var bgSize={};
function run(){document.querySelectorAll('img').forEach(function(i){var n=(i.currentSrc||i.src||'').split('/').pop().split('?')[0];if(!F[n])return;
  if(getComputedStyle(i).objectFit!=='cover')return;if(!i.complete){i.addEventListener('load',run,{once:true});return}fit(i,n,i.naturalWidth,i.naturalHeight,false)});
 document.querySelectorAll('[style*="photos/"]').forEach(function(e){var m=(e.getAttribute('style')||'').match(/photos\/([^)"']+)/);if(!m)return;var n=m[1];if(!F[n]||getComputedStyle(e).backgroundSize!=='cover')return;
  var d=bgSize[n];if(d)return fit(e,n,d[0],d[1],true);var im=new Image();im.onload=function(){bgSize[n]=[im.naturalWidth,im.naturalHeight];fit(e,n,im.naturalWidth,im.naturalHeight,true)};im.src=e.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g,'')})}
var t;function later(){clearTimeout(t);t=setTimeout(run,120)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
addEventListener('load',run);addEventListener('resize',later);setTimeout(run,1500);
})();
