/* HRG Seguros · Seguro de vida · vista previa: ningún formulario envía datos. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var BASE = document.currentScript.src.replace(/[^\/]+\/v1\.js.*$/, ""), root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, phone = matchMedia("(max-width:599px)");
  function seen(el, fn, th) { new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.isIntersecting); }); }, { threshold: th || .25 }).observe(el); }

  /* encabezado y botón fijo */
  var hdr = $("#hdr"), hero = $(".hero") || $(".ih") || $(".fh"), inner = $(".hdr.in"), stk = $("#stk");
  function onScroll() {
    var y = scrollY, end = hero ? hero.offsetTop + hero.offsetHeight : 0;
    hdr.classList.toggle("s", y > 0);
    if (!inner) hdr.classList.toggle("w", y >= end - 64 || (innerWidth < 900 && y > (hero ? hero.offsetTop : 0)));
    if (stk) { stk.classList.toggle("on", y > end - 64 && y + innerHeight < root.scrollHeight - 40); if (inner) hdr.classList.toggle("k", y > end - 64); }
  }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
  var nis = $$(".ni"), dps = $$(".dp"), tid;
  function drop(i) {
    clearTimeout(tid);
    nis.forEach(function (n, k) { n.classList.toggle("on", k === i); n.firstChild.setAttribute("aria-expanded", k === i); dps[k].classList.toggle("on", k === i); });
    if (innerWidth >= 900) hdr.classList.toggle("o", i >= 0);
  }
  nis.forEach(function (n, i) {
    n.addEventListener("mouseenter", function () { drop(i); });
    n.firstChild.addEventListener("click", function (e) { drop(e.detail === 0 && n.classList.contains("on") ? -1 : i); });
  });
  hdr.addEventListener("mouseleave", function () { if (innerWidth >= 900) tid = setTimeout(function () { drop(-1); }, 80); });
  hdr.addEventListener("focusout", function (e) { if (innerWidth >= 900 && e.relatedTarget && !hdr.contains(e.relatedTarget)) drop(-1); });
  var bur = $(".bur");
  function menu(on) { hdr.classList.toggle("o", on); bur.setAttribute("aria-expanded", on); root.style.overflow = on ? "hidden" : ""; }
  bur.addEventListener("click", function () { menu(bur.getAttribute("aria-expanded") !== "true"); });
  $$(".mi>button").forEach(function (b) { b.addEventListener("click", function () { var o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); b.nextSibling.classList.toggle("op", o); }); });
  $("#mm").addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  addEventListener("resize", function () { if (innerWidth >= 900 && bur.getAttribute("aria-expanded") === "true") menu(false); });

  /* entrada */
  if (!calm) { if ($(".fps")) $(".fps").animate([{ opacity: 0, easing: "cubic-bezier(.4,0,.2,1)" }, { opacity: 1 }], 500); $(".hbg").animate([{ opacity: 0 }, { opacity: 1 }], 300); if ($(".fw")) $(".fw").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000, easing: "cubic-bezier(.25,.46,.45,.94)" }); }

  /* videos de fondo */
  var hv = $("#hv"), pau = $("#pau"), cv = $("#cv");
  if (hv) {
    var pst = function () { pau.classList.toggle("p", hv.paused); pau.setAttribute("aria-label", hv.paused ? "Reproducir video de fondo" : "Pausar video de fondo"); };
    hv.addEventListener("play", pst); hv.addEventListener("pause", pst); if (calm) { hv.removeAttribute("autoplay"); hv.pause(); } pst();
    pau.addEventListener("click", function () { hv.paused ? hv.play() : hv.pause(); });
  }
  if (cv && phone.matches) cv.poster = cv.poster.replace("cierre.jpg", "cierre-m.jpg");
  if (cv && !calm) seen(cv, function (v) { v ? cv.play().catch(function () {}) : cv.pause(); }, .1);

  /* cifras */
  $$("[data-count]").forEach(function (el) { var done = 0; seen(el, function (v) { if (v && !done) { done = 1; HRG.countUp(el, +el.dataset.count, {}); } }, .4); });

  /* carrusel: la tarjeta actual se encoge en su lugar y el siguiente grupo entra desde la derecha */
  var car = $("#car");
  if (car) (function () {
    var cards = $$(".tc", car), cur = 0, first = 1, held = false, vis = false, busy = null, st, ct, x0 = null;
    function list() { return cards.filter(function (c) { return phone.matches || !c.classList.contains("fm"); }); }
    function step() { return phone.matches ? 311 : 474; }
    function lay() {
      var L = list(), n = L.length, k, c; cur = (cur + n) % n;
      cards.forEach(function (c) { c.classList.remove("v"); c.setAttribute("aria-hidden", "true"); });
      for (k = 0; k < 3; k++) { c = L[(cur + k) % n]; c.classList.add("v"); c.style.left = k * step() + "px"; c.style.zIndex = 2; }
      L[cur].removeAttribute("aria-hidden");
      cards.forEach(function (c) { var b = $("button", c); if (b) b.tabIndex = c === L[cur] ? 0 : -1; });
    }
    /* reposo: siempre tres tarjetas en su lugar, aunque se pierdan cuadros */
    function rest() { var A = busy; busy = null; clearTimeout(st); if (A) A.forEach(function (a) { a.cancel(); }); lay(); }
    function go(d, slow) {
      if (busy) rest(); var L = list(), n = L.length, out = L[cur];
      cur += d; lay(); if (calm) return;
      slow = slow || first; first = 0; var o = slow ? { duration: 1000, easing: "cubic-bezier(.25,.46,.45,.94)", fill: "both" } : { duration: 800, easing: "cubic-bezier(.6,.7,.8,1)", fill: "both" }, A = [], fade = d > 0 ? out : L[cur];
      if (d > 0) { out.classList.add("v"); out.style.left = 0; out.style.zIndex = 1; }
      A.push(fade.animate({ opacity: d > 0 ? [1, 0] : [0, 1] }, o), fade.animate({ transform: d > 0 ? ["scale(1)", "scale(.8)"] : ["scale(.8)", "scale(1)"] }, o));
      L.forEach(function (c) { if (c !== fade && c.classList.contains("v")) A.push(c.animate([{ transform: "translateX(" + d * (phone.matches ? 295 : 442) + "px)" }, { transform: "translateX(0)" }], { duration: o.duration, easing: o.easing, fill: "both", delay: 30 })); });
      busy = A; clearTimeout(st); st = setTimeout(function () { if (busy === A) rest(); }, o.duration + 120);
      Promise.all(A.map(function (a) { return a.finished; })).then(function () { if (busy === A) rest(); }, function () {});
    }
    function tick() { clearInterval(ct); if (!calm && vis && !held) ct = setInterval(function () { go(1); }, 4000); }
    document.addEventListener("visibilitychange", function () { rest(); if (document.hidden) clearInterval(ct); else tick(); });
    lay(); phone.addEventListener("change", function () { cur = 0; rest(); }); vis = true; tick();
    car.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { go(1, 1); tick(); } else if (e.key === "ArrowLeft") { go(-1, 1); tick(); }
      else if ((e.key === " " || e.key === "Enter") && e.target === car) { held = !held; tick(); } else return;
      e.preventDefault();
    });
    car.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener("touchend", function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 40) { go(d < 0 ? 1 : -1, 1); tick(); } });
  })();

  /* teléfono: línea de tiempo de 8 s, pasos de 4, 2 y 2 s */
  if ($("#phw")) (function () {
    var scr = $$(".scr"), tl = $$(".tl"), pf = $$(".pf"), bars = $$("#sbs button"), stt = $$("#stt p"), ST = [0, 4, 6, 8], t = 0, stepN = -1, last = 0, on = false, raf;
    pf.forEach(function (f) { f.dataset.p = f.textContent; });
    function cl(p) { return Math.max(0, Math.min(1, p)); }
    /* curvas medidas a 60 cuadros por segundo */
    var SL = [0, .002, .007, .016, .030, .048, .073, .107, .150, .208, .289, .397, .549, .752, .975, 1], KN = [0, .02, .03, .045, .07, .09, .115, .15, .22, .30, .39, .49, .57, .63, .68, .72, .76, .79, .815, .84, .87, .897, .91, .925, .94, .952, .963, .97, .977, .98, .985, .989, .993, .996, .998, .999, 1];
    function cur(T, a) { var x = Math.max(0, Math.min(T.length - 1, (t - a) * 60)), i = Math.floor(x); return i >= T.length - 1 ? 1 : T[i] + (T[i + 1] - T[i]) * (x - i); }
    function draw() {
      var P = [0, cur(SL, 1.95), cur(SL, 4.056), cur(SL, 6.44), 0], k = 3.6 + 41.6 * cur(KN, 4.733);
      scr.forEach(function (s, i) {
        var a = i ? P[i] : 1, b = P[i + 1];
        s.style.visibility = a > 0 && b < 1 ? "visible" : "hidden"; s.style.transform = b ? "translateX(" + -225 * b + "px)" : "none"; s.style.zIndex = i;
        s.style.clipPath = a < 1 ? "inset(0 0 0 " + (243.8 - 225 * a) + "px)" : "none";
      });
      tl[0].classList.toggle("on", t >= .6 && t < 1.95); tl[1].classList.toggle("on", t >= 1.3 && t < 1.95);
      [2.717, 3.217].forEach(function (a, i) { var y = t >= a && t < 4.067; pf[i].classList.toggle("on", y); pf[i].textContent = y ? pf[i].dataset.v : pf[i].dataset.p; });
      $(".psl i").style.width = k + "%"; $(".psl b").style.left = k + "%";
    }
    function setStep(i) {
      if (i === stepN) return; stepN = i;
      stt.forEach(function (p, k) { p.style.transform = "translateX(" + -100 * i + "%)"; p.setAttribute("aria-hidden", k !== i); });
      bars.forEach(function (b, k) {
        var f = b.firstChild; f.getAnimations().forEach(function (a) { a.cancel(); }); f.style.width = calm && k === i ? "100%" : ""; b.setAttribute("aria-current", k === i ? "step" : "false");
        if (k !== i || calm) return;
        var o = { duration: (ST[i + 1] - ST[i]) * 1000, easing: "linear", fill: "both" };
        [f.animate([{ width: "0px" }, { width: "100%" }], o), f.animate([{ backgroundColor: "rgb(233,233,233)" }, { backgroundColor: "rgb(40,186,140)" }], o)].forEach(function (x) { x.currentTime = (t - ST[i]) * 1000; if (!on) x.pause(); });
      });
    }
    function loop(now) { if (!on) return; t += Math.min(.1, (now - last) / 1000); last = now; if (t >= 8) t -= 8; setStep(t < 4 ? 0 : t < 6 ? 1 : 2); draw(); raf = requestAnimationFrame(loop); }
    function play(v) {
      if (calm || v === on) return; on = v; bars.forEach(function (b) { b.firstChild.getAnimations().forEach(function (a) { v ? a.play() : a.pause(); }); });
      if (v) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
    }
    if (calm) t = 5.6; setStep(calm ? 1 : 0); draw(); play(true);
    bars.forEach(function (b, i) { b.addEventListener("click", function () { t = calm ? [1.6, 5.6, 7.5][i] : ST[i]; stepN = -1; setStep(i); draw(); }); });
    $("#phw").fono = function (x) { if (x !== undefined) { play(false); t = x; setStep(t < 4 ? 0 : t < 6 ? 1 : 2); draw(); } return t; };
  })();

  /* preguntas */
  function faq(i, open) {
    var b = $("#fb-" + i), r = $("#fr-" + i), is = b.getAttribute("aria-expanded") === "true", h3 = b.parentNode; if (open === undefined) open = !is; if (open === is) return;
    var h0 = r.offsetHeight, o0 = getComputedStyle(r).opacity, m0 = getComputedStyle(h3).marginBottom, o = { duration: 400, easing: "ease-in-out" };
    r.getAnimations().concat(h3.getAnimations()).forEach(function (a) { a.cancel(); }); b.setAttribute("aria-expanded", open); r.classList.add("op");
    if (calm || inner) { r.classList.toggle("op", open); return; }
    r.style.visibility = "visible"; h3.animate([{ marginBottom: m0 }, { marginBottom: open ? "-18px" : "0px" }], o);
    r.animate([{ height: h0 + "px", opacity: o0 }, { height: (open ? r.scrollHeight : 0) + "px", opacity: open ? 1 : 0 }], o).onfinish = function () { r.classList.toggle("op", open); r.style.visibility = ""; };
  }
  $$(".fi button").forEach(function (b, i) { b.addEventListener("click", function () { faq(i + 1); }); });
  function toFaq(i) { faq(i, true); $("#faq-" + i).scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); $("#fb-" + i).focus({ preventScroll: true }); }
  $$("[data-faq]").forEach(function (b) { b.addEventListener("click", function () { toFaq(+b.dataset.faq); }); });
  document.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#faq-"]'); if (a) { e.preventDefault(); toFaq(+a.getAttribute("href").slice(5)); } });
  if (/^#faq-\d+$/.test(location.hash) && $(location.hash)) addEventListener("load", function () { toFaq(+location.hash.slice(5)); });

  /* índice lateral y fuentes */
  var qka = $(".qka"), ref = $(".ref button"), rfs = $("#rfs");
  if (qka) qka.addEventListener("click", function () { qka.parentNode.classList.add("all"); });
  function refs(on) { ref.setAttribute("aria-expanded", on); rfs.classList.toggle("op", on); }
  if (ref) { ref.addEventListener("click", function () { refs(ref.getAttribute("aria-expanded") !== "true"); }); document.addEventListener("click", function (e) { if (e.target.closest('a[href="#fuentes"]')) refs(true); }); if (location.hash === "#fuentes") refs(true); }

  /* ventanas */
  var open = null, back = null;
  function show(m) {
    m.style.animation = open ? "none" : ""; if (open) open.hidden = true; else back = document.activeElement; open = m; var sb = innerWidth - root.clientWidth;
    root.style.overflow = "hidden"; document.body.style.paddingRight = sb ? sb + "px" : ""; m.hidden = false;
  }
  function hide() {
    if (!open) return; var v = $("video", open); if (v) { v.pause(); v.innerHTML = ""; v.removeAttribute("src"); v.load(); }
    open.hidden = true; open = null; root.style.overflow = ""; document.body.style.paddingRight = ""; if (back && back.focus) back.focus({ preventScroll: true });
  }
  $$(".ov").forEach(function (o) { o.addEventListener("mousedown", function (e) { if (e.target === o) { e.preventDefault(); hide(); } }); $(".qx", o).addEventListener("click", hide); });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (open) hide(); else { drop(-1); if (bur.getAttribute("aria-expanded") === "true") { menu(false); bur.focus(); } } }
    if (e.key === "Tab" && open) {
      var f = $$("button,a[href],input,video", open).filter(function (x) { return x.offsetParent !== null; }), a = f[0], z = f[f.length - 1], at = document.activeElement;
      if (e.shiftKey && (at === a || f.indexOf(at) < 0)) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && at === z) { a.focus(); e.preventDefault(); }
    }
  });
  $$("[data-video]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = $("#vm"), v = $("video", m), n = BASE + "assets/video/t-" + b.dataset.video; show(m); v.poster = n + ".jpg";
      v.innerHTML = '<track kind="captions" srclang="es" label="Español" src="' + n + '.vtt" default>'; v.src = n + ".mp4"; v.play().catch(function () {}); $(".qx", m).focus();
    });
  });

  /* cotizador */
  var qm = $("#qm"), page = !qm.classList.contains("ov"), f1 = $(".q1", qm), f3 = $(".q3f", qm), qe = $("#qed"), qd = $("#qd"), qy = $("#qy"), now = { d: 0, y: 0 }, an, q;
  /* fecha de nacimiento: día, mes y año. e = "" vacía | "x" incompleta | mensaje | null si es válida */
  var FE = "Revisa tu fecha de nacimiento.", FR = "El seguro de vida se cotiza en línea de 18 a 70 años.";
  function dob(id) {
    var c = ["d", "m", "a"].map(function (k) { return $("#" + id + k); }), o = { c: c, set: function (x) { x.c.forEach(function (i, n) { c[n].value = i.value; }); } };
    o.get = function () {
      var v = c.map(function (i) { return i.value; }), any = v.join("") !== "", full = v[0] && v[1] && v[2].length === 4;
      if (!full) return { edad: NaN, e: any ? "x" : "" };
      var a = HRG.edadDe(v[2] + "-" + ("0" + v[1]).slice(-2) + "-" + ("0" + v[0]).slice(-2)), e = isNaN(a) || a > 110 ? FE : a < 18 || a > 70 ? FR : null;
      return { edad: a, e: e, t: ("0" + v[0]).slice(-2) + "/" + ("0" + v[1]).slice(-2) + "/" + v[2] };
    };
    o.mark = function (bad) { c.forEach(function (i) { i.setAttribute("aria-invalid", !!bad); }); };
    o.on = function (fn) {
      c.forEach(function (i, n) {
        i.addEventListener("input", function (ev) { i.value = i.value.replace(/\D/g, ""); if (n < 2 && i.value.length === 2 && ev.inputType !== "deleteContentBackward") { c[n + 1].focus(); c[n + 1].select(); } fn(); });
        i.addEventListener("keydown", function (ev) { if (ev.key === "Backspace" && !i.value && n) { c[n - 1].focus(); ev.preventDefault(); } });
      });
      c[0].closest("fieldset").addEventListener("focusout", function (ev) { if (!this.contains(ev.relatedTarget)) fn(true); });
    };
    return o;
  }
  var D = dob("qe"), nac = D.get();
  function val(n) { return $('input[name="' + n + '"]:checked', f1).value; }
  function gf() { return $("#qg").checked; }
  function fmt(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function suma() { return fmt(+val("suma")).slice(0, -3); }
  function paint() { qd.textContent = fmt(now.d); qy.textContent = fmt(now.y); }
  function calc(all) {
    nac = D.get(); q = HRG.quote({ edad: nac.edad, sexo: val("sexo"), fuma: val("fuma") === "1", suma: +val("suma"), funerarios: gf() });
    var m = nac.e === null ? "" : nac.e.length > 1 ? nac.e : all === true && (nac.e || all === 1) ? FE : ""; if (all === 1 && nac.e !== null && !m) m = FE;
    $("#qer").textContent = m; D.mark(m); cancelAnimationFrame(an);
    var ej = nac.e === "" && all !== 1, z0 = ej ? HRG.quote({ edad: 30, sexo: val("sexo"), fuma: val("fuma") === "1", suma: +val("suma"), funerarios: gf() }) : q;
    $("#qej").style.visibility = ej ? "" : "hidden";
    if (!z0.ok) { now = { d: 0, y: 0 }; qd.textContent = qy.textContent = "—"; return; }
    var a = { d: now.d, y: now.y }, z = { d: z0.daily, y: z0.total }, t0 = performance.now();
    if (calm) { now = z; paint(); return; }
    (function f(n) { var p = Math.max(0, Math.min(1, (n - t0) / 500)), e = 1 - Math.pow(1 - p, 3); now = { d: a.d + (z.d - a.d) * e, y: a.y + (z.y - a.y) * e }; paint(); if (p < 1) an = requestAnimationFrame(f); })(t0);
  }
  D.on(calc);
  f1.addEventListener("change", function () { calc(); });
  function pane(p) { [f1, f3].forEach(function (x) { x.hidden = x !== p; }); qm.scrollTop = 0; $("h1,h2", p).focus({ preventScroll: true }); if (page && p.getBoundingClientRect().top < 80) scrollTo({ top: scrollY + p.getBoundingClientRect().top - 96, behavior: "instant" }); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-quote]"); if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); drop(-1);
    if (b.dataset.suma) $('input[name=suma][value="' + b.dataset.suma + '"]').checked = true;
    if (page) { qm.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" }); if (f1.hidden) pane(f1); else qe.focus({ preventScroll: true }); calc(); return; }
    show(qm); pane(f1); calc();
  });
  if (page) calc();
  /* formulario corto: pasa las respuestas al cotizador */
  $$("form.gq").forEach(function (g) {
    var G = dob("ge"), b = $("button", g), er = $(".qer", g);
    function pick(n) { var x = $('input[name="' + n + '"]:checked', g); return x && x.value; }
    function upd(all) {
      var n = G.get(), m = n.e === null ? "" : n.e.length > 1 ? n.e : (all === true && n.e) || all === 1 ? FE : "", ok = n.e === null && pick("g-sexo") && pick("g-suma") && pick("g-fuma"); G.mark(m);
      er.textContent = m || (all === 1 && !ok ? "Elige una opción en cada pregunta." : ""); b.classList.toggle("off", !ok);
    }
    G.on(upd); g.addEventListener("change", function () { upd(); }); upd();
    g.addEventListener("submit", function (ev) {
      ev.preventDefault(); upd(1); if (b.classList.contains("off")) { if (G.get().e !== null) G.c[0].focus(); return; }
      ["sexo", "suma", "fuma"].forEach(function (n) { $('input[name="' + n + '"][value="' + pick("g-" + n) + '"]', f1).checked = true; });
      D.set(G); show(qm); pane(f1); calc();
    });
  });
  f1.addEventListener("submit", function (e) {
    e.preventDefault(); calc(1); if (!q.ok) { qe.focus(); return; }
    $("#qds").textContent = "Tu cotización es individual: " + suma() + " por " + fmt(q.daily) + " al día. Un solo pago al año de " + fmt(q.total) + ", con cargo a tu tarjeta." + (q.sinInvalidez ? " Desde los 56 años no incluye invalidez total y permanente." : "") + " ¿Qué te gustaría hacer?";
    pane(f3);
  });
  $(".qr", qm).addEventListener("click", function () { pane(f1); });

  /* contacto: nombre, correo y teléfono, y de ahí a WhatsApp */
  var lm = $("#lm"), l1 = $(".l1", lm), l2 = $(".l2", lm), F = { nombre: $("#ln"), correo: $("#lc"), telefono: $("#lt") }, cot = "";
  function err(k, t) { $("#" + F[k].id + "e").textContent = t || ""; F[k].setAttribute("aria-invalid", !!t); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lead]"); if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault();
    var res = f3.contains(b), dd = b.closest(".dp"), from = b.closest("#mm") ? bur : dd ? nis[dps.indexOf(dd)].firstChild : open ? null : b; drop(-1);
    cot = b.dataset.suma ? "Suma asegurada: " + HRG.whole(+b.dataset.suma) : res ? b.textContent.trim() + ". Suma asegurada: " + suma() + (gf() ? " más $100,000 para gastos funerarios" : "") + ", " + fmt(q.daily) + " al día, " + fmt(q.total) + " al año." : "";
    var lq = $("#lq"); lq.textContent = cot.replace(/^[^.:]*\. /, ""); lq.hidden = !cot;
    Object.keys(F).forEach(function (k) { err(k); }); l1.hidden = false; l2.hidden = true;
    show(lm); if (from) back = from; lm.scrollTop = 0; F.nombre.focus({ preventScroll: true });
  });
  l1.addEventListener("submit", function (e) {
    e.preventDefault(); var r = HRG.lead({ nombre: F.nombre.value, correo: F.correo.value, telefono: F.telefono.value, cotizacion: cot }), bad = null;
    Object.keys(F).forEach(function (k) { err(k, r.errores[k]); if (r.errores[k] && !bad) bad = F[k]; });
    if (!r.ok) { bad.focus(); return; }
    window.open(r.url, "_blank", "noopener"); $("#lw").href = r.url; $("#ld").textContent = "¡Listo, " + F.nombre.value.trim().split(/\s+/)[0] + "!";
    l1.hidden = true; l2.hidden = false; $("#ld").focus({ preventScroll: true });
  });
})();
