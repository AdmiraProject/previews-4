/* Coberturas: calculadora. Todo ocurre en esta página; no se envía ningún dato. */
(function () {
  "use strict";
  var f = document.querySelector(".cf"), bar = document.querySelector(".cb1"), res = document.querySelector(".cr"), $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function num(n) { return +(f.elements[n].value.replace(/\D/g, "") || 0); }
  function peso(n) { return "$" + Math.round(n).toLocaleString("es-MX"); }
  function nac() { var d = f.elements.d.value, m = f.elements.m.value, a = f.elements.a.value; return d && m && a.length === 4 ? a + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2) : ""; }
  function calc() {
    var g = num("gasto"), n = num("anios"), ok = g > 0 && n > 0, x = Math.max(0, g * 12 * n + num("deudas") - num("ahorros")), s = x <= 1e6 ? 1e6 : x <= 2e6 ? 2e6 : 3e6, b = nac(), e = HRG.edadDe(b), q = [], k = f.elements.kf.value;
    $$("[data-calc]").forEach(function (p) { p.textContent = ok ? peso(x) : "--"; });
    $$("[data-sum]").forEach(function (p) { p.textContent = ok ? peso(s) : "--"; });
    document.getElementById("k-nota").textContent = !ok || (x > 0 && x <= 3e6) ? "Gasto mensual por 12 y por años, más deudas y menos ahorros." : x ? "Tu cálculo supera $3,000,000, la suma más alta en línea. Un asesor puede ayudarte a revisar tus opciones." : "Tus ahorros alcanzan para cubrir ese tiempo. Aun así puedes cotizar la suma que quieras.";
    if (ok) q.push("suma=" + s); if (k === "1") q.push("funerarios=1"); if (e >= 18 && e <= 70) try { sessionStorage.setItem("hrg-nac", b); } catch (x) {}
    $$("[data-ir]").forEach(function (a) { a.href = "../cotizar/" + (q.length ? "?" + q.join("&") : ""); });
  }
  f.addEventListener("input", function (e) {
    var i = e.target; if (i.type === "radio") return calc();
    var v = i.value.replace(/\D/g, ""); if (/gasto|deudas|ahorros/.test(i.name)) v = v ? peso(+v.slice(0, 9)) : ""; i.value = v;
    if (/^[dm]$/.test(i.name) && v.length === 2 && i.nextElementSibling) i.nextElementSibling.focus();
    calc();
  });
  f.addEventListener("submit", function (e) { e.preventDefault(); });
  function ver() { bar.classList.toggle("off", scrollY < 80 || res.getBoundingClientRect().top < innerHeight); }
  addEventListener("scroll", ver, { passive: true }); addEventListener("resize", ver); ver(); calc();

  /* trazos al entrar en pantalla */
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.querySelector(".cht .u").classList.add("draw"); }); });
  $$(".pcob section:not(.ch):not(.fin)").forEach(function (s) { new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); var u = s.querySelector(".u"); if (u) u.classList.add("draw"); } }); }, { threshold: .1 }).observe(s); });

  /* sumas: la tarjeta activa cambia al tocarla o al enfocarla */
  var cs = $$(".sc1"); cs.forEach(function (c) { c.addEventListener("focus", function () { cs.forEach(function (x) { x.classList.toggle("on", x === c); }); }); });
})();
