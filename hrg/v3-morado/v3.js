/* HRG Seguros · Seguro de vida · v3 (inicio y páginas interiores) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var H = window.HRG, A = new URL("../assets/v3/video/", document.currentScript.src).href;

  /* encabezado y menú */
  var top = $(".top"), burger = $(".burger"), menu = $(".menu");
  function sc() { top.classList.toggle("sc", scrollY > 0); }
  function setMenu(on) { if (!menu) return; menu.classList.toggle("on", on); burger.setAttribute("aria-expanded", on); burger.setAttribute("aria-label", on ? "Cerrar menú" : "Abrir menú"); document.body.classList.toggle("lock", on); }
  if (menu) {
    addEventListener("scroll", sc, { passive: true }); sc();
    burger.onclick = function () { setMenu(!menu.classList.contains("on")); };
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    matchMedia("(min-width:1176px)").addEventListener("change", function () { setMenu(false); });
  }

  /* trazos y cifras al entrar en pantalla */
  requestAnimationFrame(function () { requestAnimationFrame(function () { $$(".htab .u,.lines svg").forEach(function (s) { s.classList.add("draw"); }); }); });
  function seen(el, th, fn) { new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); fn(); } }); }, { threshold: th }).observe(el); }
  function draw(sec, sel, th) { $$(sec).forEach(function (s) { seen(s, th, function () { $$(sel, s).forEach(function (x) { x.classList.add("draw"); }); }); }); }
  draw(".sec.n", ".u,.l1", 0); draw(".pasos,.cal", ".pu", .1); draw(".fin", ".u,.l2", .1); draw(".p", ".d", .2);
  $$(".nums b").forEach(function (b) {
    b.setAttribute("aria-label", b.textContent);
    seen(b, .3, function () { H.countUp(b, +b.dataset.n, { prefix: b.dataset.pre || "", suffix: b.dataset.suf || "", ms: 1600 }); });
  });

  /* fotos: aparecen al cargar */
  $$("img.fx").forEach(function (i) { function on() { i.classList.add("ok"); } if (i.complete) on(); else { i.addEventListener("load", on); i.addEventListener("error", on); } });

  /* páginas de texto: índice, barra fija y definiciones */
  var ti = $(".ti"), tb = $("[data-toc]");
  if (ti) $("button", ti).onclick = function () { var o = ti.classList.toggle("ab"); this.setAttribute("aria-expanded", o); this.setAttribute("aria-label", o ? "Ver menos del índice" : "Ver el índice completo"); };
  if (tb) {
    var tbtn = $("button", tb), tl = $$("nav a:not(.up)", tb), abre = function (o) { tb.classList.toggle("ab", o); tbtn.setAttribute("aria-expanded", o); };
    tbtn.onclick = function () { abre(!tb.classList.contains("ab")); };
    tb.addEventListener("click", function (e) { if (e.target.closest("nav a")) abre(false); });
    document.addEventListener("click", function (e) { if (!tb.contains(e.target)) abre(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tb.classList.contains("ab")) { abre(false); tbtn.focus(); } });
    var mide = function () {
      var off = scrollY < 650, act = null; tb.classList.toggle("off", off); if (off) abre(false);
      tl.forEach(function (a) { var t = document.getElementById(a.hash.slice(1)); if (t && t.getBoundingClientRect().top < 170) act = a; a.classList.remove("on"); });
      if (act) act.classList.add("on");
    };
    addEventListener("scroll", mide, { passive: true }); mide();
  }
  $$(".tm,.rv").forEach(function (t) {
    t.addEventListener("keydown", function (e) { if (e.key === "Escape") t.classList.add("cerrado"); });
    ["mouseenter", "focusin"].forEach(function (n) { t.addEventListener(n, function () { t.classList.remove("cerrado"); var b = t.firstElementChild, c = $(".tip", t); if (t.classList.contains("tm")) c.style.top = b.offsetTop + b.offsetHeight + "px"; c.style.setProperty("--f", b.offsetLeft + Math.min(b.offsetWidth / 2, 60) - 5 + "px"); }); });
  });

  /* historias: dos páginas */
  var pages = $$(".bento"), dots = $$(".dots button"), cur = 0, busy = 0;
  dots.forEach(function (d, i) { d.onclick = function () {
    if (i === cur || busy) return; busy = 1;
    dots.forEach(function (x, j) { x.classList.toggle("on", j === i); if (j === i) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
    var a = pages[cur], b = pages[i]; a.classList.remove("in"); a.classList.add("out");
    setTimeout(function () { a.hidden = true; a.classList.remove("out"); b.hidden = false; b.classList.add("in"); cur = i; busy = 0; }, 300);
  }; });

  /* ventanas */
  var last, open;
  function show(m, focus) { last = document.activeElement; open = m; m.hidden = false; document.body.classList.add("lock"); (focus || $(".cl", m)).focus({ preventScroll: true }); }
  function hide() { if (!open) return; var m = open; open = null; m.hidden = true; document.body.classList.remove("lock");
    if (m.id === "video") { var v = $("video", m); v.pause(); v.removeAttribute("src"); v.innerHTML = ""; v.load(); $$(".k.open").forEach(function (k) { k.classList.remove("open"); }); }
    if (last && !last.offsetParent && burger) last = burger; if (last && last.focus) last.focus({ preventScroll: true }); }
  $$(".mo").forEach(function (m) { $(".cl", m).onclick = hide; m.addEventListener("mousedown", function (e) { if (e.target === m) hide(); }); });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (open) hide(); else if (menu && menu.classList.contains("on")) { setMenu(false); burger.focus(); } }
    if (e.key === "Tab" && open) {
      var f = $$("button,a[href],input,video", open).filter(function (x) { return x.offsetParent !== null && x.tabIndex >= 0; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      else if (!open.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
    }
  });

  /* videos: vista previa sin sonido al pasar el cursor, video completo al hacer clic */
  $$(".k.v").forEach(function (k) {
    var v = $(".vh", k), src = A + k.dataset.video;
    k.addEventListener("mouseenter", function () { if (!matchMedia("(hover:hover)").matches || k.classList.contains("open")) return; if (!v.src) v.src = src + "-card.mp4"; v.play().catch(function () {}); k.classList.add("play"); });
    k.addEventListener("mouseleave", function () { v.pause(); if (v.readyState) v.currentTime = 0; k.classList.remove("play"); });
    $(".pb", k).onclick = function () {
      v.pause(); if (v.readyState) v.currentTime = 0; k.classList.remove("play"); k.classList.add("open");
      var m = $("#video"), f = $("video", m); f.src = src + ".mp4";
      f.innerHTML = '<track kind="captions" srclang="es" label="Español" default src="' + src + '.vtt">';
      show(m); f.play().catch(function () {});
    };
  });

  /* preguntas */
  function faq(q, on) { q.classList.toggle("on", on); $("button", q).setAttribute("aria-expanded", on); }
  $$(".q1").forEach(function (q) { $("button", q).onclick = function () { faq(q, !q.classList.contains("on")); }; });
  function hash() { var q = /^#p-/.test(location.hash) && $(location.hash); if (q) faq(q, true); }
  addEventListener("hashchange", hash); hash();

  /* fecha de nacimiento en un solo campo: se guarda en este navegador para llenar cotizar/, nunca en la dirección */
  $$("[data-nac]").forEach(function (i) { i.addEventListener("input", function (e) {
    var v = i.value.replace(/^(\d)\D/, "0$1/").replace(/^(\d\d)\D(\d)\D/, "$1/0$2/").replace(/\D/g, "").slice(0, 8), t = v.slice(0, 2) + (v.length > 2 ? "/" + v.slice(2, 4) : "") + (v.length > 4 ? "/" + v.slice(4) : ""), b = v.length === 8 ? v.slice(4) + "-" + v.slice(2, 4) + "-" + v.slice(0, 2) : "";
    i.value = t; try { if (H.edadDe(b) >= 0) sessionStorage.setItem("hrg-nac", b); else sessionStorage.removeItem("hrg-nac"); } catch (x) {}
  }); });

  /* ventana de contacto: nombre, correo y teléfono; después, WhatsApp. No guarda ni envía datos: solo abre el mensaje */
  function err(id, inp, t) { $(id).textContent = t; if (inp) { if (t) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid"); } return !t; }
  var mo = $("#contacto"), lf = $(".lead", mo), hecho = $(".hecho", mo), C = ["nombre", "correo", "telefono"], cot = "";
  function contacto(b, texto) {
    cot = texto || ""; lf.hidden = false; hecho.hidden = true; mo.setAttribute("aria-labelledby", "le-t");
    C.forEach(function (k) { err("#x-" + k, lf.elements[k], ""); });
    var c = $("#le-cot"); c.textContent = cot.replace(/^(Quiero|Tengo)[^.]*\. /, ""); c.hidden = !cot;
    show(mo, lf.elements.nombre); last = b;
  }
  C.forEach(function (k) { lf.elements[k].addEventListener("input", function () { err("#x-" + k, this, ""); }); });
  lf.addEventListener("submit", function (e) {
    e.preventDefault(); var d = { cotizacion: cot }, mal; C.forEach(function (k) { d[k] = lf.elements[k].value; });
    var r = H.lead(d); C.forEach(function (k) { if (!err("#x-" + k, lf.elements[k], r.errores[k] || "") && !mal) mal = lf.elements[k]; });
    if (!r.ok) return mal.focus();
    window.open(r.url, "_blank", "noopener"); $("#le-wa").href = r.url;
    $("#le-ok").textContent = "¡Listo, " + d.nombre.trim().split(/\s+/)[0] + "!";
    lf.hidden = true; hecho.hidden = false; mo.setAttribute("aria-labelledby", "le-ok"); $("#le-ok").focus();
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cotizar]"); if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); setMenu(false);
    contacto(b, b.dataset.suma ? "Suma asegurada: " + H.whole(+b.dataset.suma) + (b.hasAttribute("data-fun") ? ", con gastos funerarios por $100,000" : "") : b.hasAttribute("data-fun") ? "Gastos funerarios: $100,000" : "");
  });

  /* calculadora de precio (inicio y cotizar/) */
  var form = $(".cq"); if (!form) return;
  var p0 = $('[data-paso="0"]', form), p1 = $('[data-paso="1"]', form), fd = $("#cz-d"), fm = $("#cz-m"), fa = $("#cz-a"), F = [fd, fm, fa], dia = $("#cz-dia"), shown = 0;
  function val(n) { return form.elements[n].value; }
  function lleno() { return !!fd.value && !!fm.value && fa.value.length === 4; }
  function iso() { return lleno() ? fa.value + "-" + ("0" + fm.value).slice(-2) + "-" + ("0" + fd.value).slice(-2) : ""; }
  /* fecha de nacimiento: mensaje de error, o "" si se puede cotizar en línea */
  function fecha(mal) { var e = H.edadDe(iso()), t = isNaN(e) ? "Revisa tu fecha de nacimiento." : e < 18 || e > 70 ? "El seguro de vida se cotiza en línea de 18 a 70 años." : ""; if (mal !== undefined) { var x = mal ? t : ""; F.forEach(function (i) { err("#e-edad", i, x); }); } return !t; }
  function campo(e) { var i = F.indexOf(e.target); if (i < 0) return false; var v = e.target.value = e.target.value.replace(/\D/g, ""); if (v.length === 2 && i < 2 && !/^delete/.test(e.inputType || "")) F[i + 1].focus(); return true; }
  function data() { return { edad: H.edadDe(iso()), sexo: val("sexo"), fuma: val("fuma") === "1", suma: +val("suma"), funerarios: val("fun") === "1" }; }
  /* sin precio solo se ve la indicación; los botones aparecen con el precio, en el mismo espacio */
  function con(si) { var x = $(".res1", form); if (x) x.classList.toggle("lista", si); }
  function price(now) {
    var x = data(), ej = !p0 && !fd.value && !fm.value && !fa.value && !now; if (ej) x.edad = 30;
    var r = H.quote(x); if (!ej) fecha(!!now || lleno());
    var vac = $("#cz-ej"); if (vac) vac.hidden = !ej;
    var qv = $("#cz-vac"); if (qv) qv.textContent = lleno() && !r.ok ? "Revisa tu fecha de nacimiento para ver tu precio." : "Completa tu fecha de nacimiento para ver tu precio.";
    if (!r.ok) { dia._cu = (dia._cu || 0) + 1; dia.textContent = "–"; $("#cz-anio").textContent = ""; shown = 0; con(false); return r; }
    con(true);
    if (now) { dia._cu = (dia._cu || 0) + 1; dia.textContent = r.dailyText; } else H.countUp(dia, r.daily, { from: shown, prefix: "$", dec: 2, ms: 500 });
    shown = r.daily; $("#cz-anio").textContent = r.yearText + " en un solo pago al año, con cargo a tu tarjeta.";
    $("#cz-nota").textContent = "Precio de referencia, sujeto a evaluación y aceptación de la aseguradora." + (r.sinInvalidez ? " A tu edad no incluye invalidez total y permanente." : "");
    return r;
  }
  try { var nb = /^(\d{4})-(\d\d)-(\d\d)$/.exec(sessionStorage.getItem("hrg-nac") || ""); sessionStorage.removeItem("hrg-nac"); if (nb) { fd.value = nb[3]; fm.value = nb[2]; fa.value = nb[1]; } } catch (x) {}
  $$("[data-accion]", form).forEach(function (a) { a.addEventListener("click", function (e) {
    e.preventDefault(); if (!p0 && !lleno() && a.dataset.accion !== "Quiero contratar") return contacto(a, a.dataset.accion + ".");
    var r = price(true); if (!r.ok) return fd.focus();
    contacto(a, a.dataset.accion + ". Suma asegurada: " + r.sumaText + (val("fun") === "1" ? ", con gastos funerarios por $100,000" : "") + ". Precio: " + r.dailyText + " al día, " + r.yearText + " al año.");
  }); });
  if (!p0) {
    form.addEventListener("input", function (e) { campo(e); price(); });
    fd.closest("fieldset").addEventListener("focusout", function (e) { if (!this.contains(e.relatedTarget) && (fd.value || fm.value || fa.value)) fecha(true); });
    form.addEventListener("submit", function (e) { e.preventDefault(); price(true); }); price(); return; }

  /* página cotizar/: primer paso con sexo, suma y fecha de nacimiento; después, el precio */
  function listo() { var ok = !!val("sexo") && !!val("suma") && fecha(); $("[data-cont]", form).classList.toggle("si", ok); return ok; }
  var u = new URLSearchParams(location.search), s = /^\d+$/.test(u.get("suma") || "") && $('[name=suma][value="' + u.get("suma") + '"]', form);
  if (s) s.checked = true; if (u.get("funerarios") === "1") $('[name=fun][value="1"]', form).checked = true; listo();
  form.addEventListener("input", function (e) {
    if (p0.hidden) return price();
    if (campo(e)) fecha(lleno()); else err(e.target.name === "suma" ? "#e-suma" : "#e-sexo", null, ""); listo();
  });
  function sigue() {
    var a = err("#e-sexo", null, val("sexo") ? "" : "Elige una opción."), b = err("#e-suma", null, val("suma") ? "" : "Elige cuánto quieres proteger."), c = fecha(true);
    if (!a) return $("[name=sexo]", form).focus(); if (!b) return $("[name=suma]", form).focus(); if (!c) return fd.focus();
    p0.hidden = true; p1.hidden = false; price(true); scrollTo(0, 0); $("#cz-t").focus({ preventScroll: true });
  }
  
  $("[data-inicio]", form).onclick = function () { p1.hidden = true; p0.hidden = false; listo(); $("[name=sexo]:checked", form).focus(); };
  form.addEventListener("submit", function (e) { e.preventDefault(); if (!p0.hidden) sigue(); });
})();
