/* preguntas: temas, buscador y sugerencias */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var tabs = $$("[role=tab]"), pans = $$(".fpn"), items = $$(".fx"), box = $("#temas"), inp = $("#fq"), sg = $("#sg"), no = $("#fno");
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function tab(i, focus) {
    tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    pans.forEach(function (p, k) { p.classList.toggle("on", k === i); }); if (focus) tabs[i].focus();
  }
  function fold(p, on) { p.classList.toggle("op", on); $(".fah", p).setAttribute("aria-expanded", on); }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { inp.value = ""; find(); tab(i); });
    t.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { inp.value = ""; find(); tab((i + d + tabs.length) % tabs.length, true); e.preventDefault(); } });
  });
  pans.forEach(function (p) {
    $(".fah", p).addEventListener("click", function () { if (!box.classList.contains("q")) fold(p, !p.classList.contains("op")); });
    var a = $(".fall", p); if (a) a.addEventListener("click", function () { p.classList.add("all"); });
  });
  var STOP = /^(el|la|los|las|de|del|un|una|en|y|o|a|que|me|mi|mis|se|es|por|para|con|al|lo|si)$/;
  function find() {
    var q = norm(inp.value.trim()), w = q.split(/[^a-z0-9$]+/).filter(function (x) { return x && !STOP.test(x); }), n = 0; if (!w.length && q) w = [q];
    sg.textContent = ""; box.classList.toggle("q", !!q); $(".ftb").hidden = !!q;
    pans.forEach(function (p) { p.classList.remove("has"); });
    items.forEach(function (f) {
      var h = $("h3", f).textContent.trim(), t = norm(h + " " + $("p", f).textContent), ok = !q || w.every(function (x) { return t.indexOf(x) >= 0; }); f.classList.toggle("no", !ok);
      if (!q || !ok) return; f.closest(".fpn").classList.add("has"); if (n++ > 4) return;
      var li = document.createElement("li"), a = document.createElement("a"), at = norm(h).indexOf(w[0]); a.href = f.getAttribute("href");
      if (at < 0) a.textContent = h; else { a.append(h.slice(0, at)); var b = document.createElement("b"); b.textContent = h.slice(at, at + w[0].length); a.append(b, h.slice(at + w[0].length)); }
      li.append(a); sg.append(li);
    });
    no.hidden = !q || n > 0;
  }
  inp.addEventListener("input", find);
  inp.addEventListener("keydown", function (e) { if (e.key === "Escape") { inp.value = ""; find(); } });
  $("#buscar").addEventListener("submit", function (e) { e.preventDefault(); find(); if (inp.value.trim()) box.scrollIntoView({ behavior: "smooth", block: "start" }); });
  function hash() {
    var id = location.hash.slice(1); if (id === "buscar") { inp.focus({ preventScroll: true }); return; }
    var f = id && document.getElementById(id); if (!f || !f.classList.contains("fx")) return;
    inp.value = ""; find(); var p = f.closest(".fpn"); tab(pans.indexOf(p)); fold(p, true); p.classList.add("all");
    items.forEach(function (x) { x.classList.toggle("hit", x === f); }); f.scrollIntoView({ block: "center" }); f.focus({ preventScroll: true });
  }
  addEventListener("hashchange", hash); if (document.readyState === "complete") hash(); else addEventListener("load", hash);
})();
