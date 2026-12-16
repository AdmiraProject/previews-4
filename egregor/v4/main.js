/* Egregor v4 — interactions */
(function () {
  var mqDesk = window.matchMedia('(min-width:768px)');

  /* ---------- mobile nav ---------- */
  var nav = document.querySelector('.nav'), burger = document.querySelector('.nav__burger');
  burger.addEventListener('click', function () {
    var on = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', on);
    document.body.style.overflow = on ? 'hidden' : '';
  });
  nav.querySelectorAll('.nav__drawer a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; });
  });

  /* ---------- continuous marquee grids (linear, row 2 reversed) ---------- */
  var SPEED = 27.5; // px/s  (one ~165px cell per 6000ms)
  var rows = [];
  function setupMarquee() {
    rows = [];
    document.querySelectorAll('.mq__row').forEach(function (row) {
      var track = row.querySelector('.mq__track');
      track.querySelectorAll('[data-dup]').forEach(function (n) { n.remove(); });
      track.style.transform = '';
      if (!mqDesk.matches) return;
      var orig = Array.prototype.slice.call(track.children);
      var setW = track.scrollWidth, vw = row.clientWidth;
      var copies = Math.ceil(vw / setW) + 3, k = Math.floor(copies / 2);
      for (var c = 1; c < copies; c++) orig.forEach(function (n) { var d = n.cloneNode(true); d.setAttribute('data-dup', ''); d.setAttribute('aria-hidden', 'true'); track.appendChild(d); });
      // the k-th copy starts centered (like centeredSlides)
      rows.push({ track: track, setW: setW, base: (vw - setW) / 2 - k * setW, dir: row.hasAttribute('data-rev') ? 1 : -1, off: 0 });
    });
  }
  var last = performance.now();
  function tick(now) {
    var dt = Math.min(64, now - last) / 1000; last = now;
    rows.forEach(function (r) {
      r.off = (r.off + r.dir * SPEED * dt) % r.setW;
      r.track.style.transform = 'translate3d(' + (r.base + r.off).toFixed(2) + 'px,0,0)';
    });
    requestAnimationFrame(tick);
  }

  /* ---------- teacher carousels (looped, centered, drag + keys, speed 2500) ---------- */
  var cars = [];
  function Car(row) {
    this.row = row; this.n = row.children.length; this.orig = Array.prototype.slice.call(row.children);
    this.build();
    var self = this, sx = 0, sx0 = 0, down = false, moved = 0;
    row.addEventListener('pointerdown', function (e) { down = true; moved = 0; sx = e.clientX; sx0 = self.x; row.classList.add('drag'); row.style.transition = 'none'; row.setPointerCapture(e.pointerId); });
    row.addEventListener('pointermove', function (e) { if (!down) return; moved = e.clientX - sx; self.set(sx0 + moved); });
    function up() { if (!down) return; down = false; row.classList.remove('drag');
      var step = self.step, idx = Math.round((self.center - self.x) / step);
      if (Math.abs(moved) > 30 && Math.round((self.center - sx0) / step) === idx) idx += moved < 0 ? 1 : -1;
      self.go(idx); }
    row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up);
    row.addEventListener('transitionend', function () { self.normalize(); });
  }
  Car.prototype.build = function () {
    var row = this.row; row.querySelectorAll('[data-dup]').forEach(function (n) { n.remove(); });
    var self = this;
    [0, 1].forEach(function () { self.orig.forEach(function (n) { var d = n.cloneNode(true); d.setAttribute('data-dup', ''); d.setAttribute('aria-hidden', 'true'); row.appendChild(d); }); });
    // order: copy A (orig), copy B, copy C — center on copy B, card 3
    var c0 = row.children[0], cs = getComputedStyle(c0);
    this.step = c0.offsetWidth + parseFloat(cs.marginLeft) + parseFloat(cs.marginRight);
    this.center = row.parentNode.clientWidth / 2 - this.step / 2;
    this.idx = this.n + 2;
    row.style.transition = 'none'; this.set(this.center - this.idx * this.step);
  };
  Car.prototype.set = function (x) { this.x = x; this.row.style.transform = 'translate3d(' + x + 'px,0,0)'; };
  Car.prototype.go = function (idx) { this.idx = idx; this.row.style.transition = 'transform 2500ms cubic-bezier(.25,.1,.25,1)'; this.set(this.center - idx * this.step); };
  Car.prototype.normalize = function () {
    var i = ((this.idx % this.n) + this.n) % this.n + this.n;
    if (i !== this.idx) { this.idx = i; this.row.style.transition = 'none'; this.set(this.center - i * this.step); }
  };
  document.querySelectorAll('[data-car]').forEach(function (r) { cars.push(new Car(r)); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var car = document.querySelector('.car'); var r = car.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    cars.forEach(function (c) { c.go(c.idx + (e.key === 'ArrowRight' ? 1 : -1)); });
  });

  /* ---------- dark photo band (centered slide, prev/next, swipe) ---------- */
  document.querySelectorAll('[data-band]').forEach(function (bd) {
    var tr = bd.querySelector('.band__track'), vp = bd.querySelector('.band__vp'), n = tr.children.length, i = 0;
    var orig = Array.prototype.slice.call(tr.children);
    orig.forEach(function (s) { var d = s.cloneNode(true); d.setAttribute('aria-hidden', 'true'); tr.appendChild(d); });
    orig.slice().reverse().forEach(function (s) { var d = s.cloneNode(true); d.setAttribute('aria-hidden', 'true'); tr.insertBefore(d, tr.firstChild); });
    i = n;
    function place(anim) {
      var s = tr.children[0], st = s.offsetWidth + parseFloat(getComputedStyle(s).marginRight);
      tr.style.transition = anim ? 'transform .6s cubic-bezier(.25,.1,.25,1)' : 'none';
      tr.style.transform = 'translate3d(' + (vp.clientWidth / 2 - s.offsetWidth / 2 - i * st) + 'px,0,0)';
    }
    function go(d) { i += d; place(true); }
    tr.addEventListener('transitionend', function () { if (i >= 2 * n) { i -= n; place(false); } if (i < n) { i += n; place(false); } });
    bd.querySelectorAll('.band__b').forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.dir); }); });
    var sx = null; vp.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    vp.addEventListener('pointerup', function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
    place(false); window.addEventListener('resize', function () { place(false); });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { place(false); });
  });

  /* ---------- review filters ---------- */
  var fl = document.querySelector('.filters');
  if (fl) fl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    fl.querySelectorAll('button').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.classList.toggle('btn-s--ghost', !on); });
    var f = b.dataset.f;
    document.querySelectorAll('.wall .wc').forEach(function (c) {
      var show = f === 'all' || (' ' + c.dataset.tags + ' ').indexOf(' ' + f + ' ') > -1;
      if (show) { c.hidden = false; requestAnimationFrame(function () { c.classList.remove('out'); }); }
      else { c.classList.add('out'); setTimeout(function () { if (c.classList.contains('out')) c.hidden = true; }, 250); }
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__item').forEach(function (it) {
    var q = it.querySelector('.faq__q'), a = it.querySelector('.faq__a');
    q.addEventListener('click', function () {
      var on = !it.classList.contains('on');
      if (on) { it.classList.add('on'); a.style.height = a.scrollHeight + 'px'; }
      else { a.style.height = a.scrollHeight + 'px'; a.offsetHeight; a.style.height = '0px'; it.classList.remove('on'); }
      q.setAttribute('aria-expanded', on);
    });
    a.addEventListener('transitionend', function () { if (it.classList.contains('on')) a.style.height = 'auto'; });
  });

  function init() { setupMarquee(); cars.forEach(function (c) { c.build(); }); }
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(init, 150); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { init(); requestAnimationFrame(function (t) { last = t; tick(t); }); });
  /* re-measure the logo rows once their images have real widths, so the loop never jumps */
  document.querySelectorAll('.mq__track img').forEach(function (i) { i.loading = 'eager'; if (!i.complete) i.addEventListener('load', function () { clearTimeout(rt); rt = setTimeout(init, 120); }, { once: true }); });
  window.addEventListener('load', function () { init(); });
})();
