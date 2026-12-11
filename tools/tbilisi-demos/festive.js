// Holiday layer: snow, garland and greeting banner.
// Switch it off after the holidays by setting FESTIVE_UNTIL to a past date,
// or open the page with ?festive=off to preview the plain version.
(function () {
  var FESTIVE_UNTIL = new Date('2027-01-20T00:00:00+04:00');
  var q = new URLSearchParams(location.search).get('festive');
  var on = q ? q !== 'off' : new Date() < FESTIVE_UNTIL;
  document.documentElement.classList.toggle('festive', on);

  // Language switch: every element with data-ka gets its Georgian text.
  var lang = localStorage.getItem('lang') || 'en';
  function applyLang(l) {
    document.documentElement.lang = l === 'ka' ? 'ka' : 'en';
    document.querySelectorAll('[data-ka]').forEach(function (el) {
      if (!el.dataset.en) el.dataset.en = el.innerHTML;
      el.innerHTML = l === 'ka' ? el.dataset.ka : el.dataset.en;
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.l === l);
    });
    localStorage.setItem('lang', l);
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.dataset.l); });
    });
    applyLang(lang);
    if (on && !matchMedia('(prefers-reduced-motion: reduce)').matches) snow();
  });

  function snow() {
    var c = document.createElement('canvas');
    c.className = 'snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), w, h, flakes = [];
    function size() { w = c.width = innerWidth; h = c.height = innerHeight; }
    size(); addEventListener('resize', size);
    var n = innerWidth < 600 ? 40 : 80;
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.5, s: .3 + Math.random() * .9, d: Math.random() * 6 });
    (function tick(t) {
      x.clearRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,.85)';
      flakes.forEach(function (f) {
        f.y += f.s; f.x += Math.sin(t / 1500 + f.d) * .4;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
      });
      requestAnimationFrame(tick);
    })(0);
  }
})();
