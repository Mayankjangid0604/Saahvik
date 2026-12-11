// Shared script for the Indian demo sites (wedding, cafe).
// EN / हिंदी switch: every element with data-hi gets its Hindi text.
(function () {
  function applyLang(l) {
    document.documentElement.lang = l === 'hi' ? 'hi' : 'en';
    document.querySelectorAll('[data-hi]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = l === 'hi' ? el.dataset.hi : el.dataset.en;
    });
    document.querySelectorAll('[data-ph-hi]').forEach(function (el) {
      if (el.dataset.phEn === undefined) el.dataset.phEn = el.placeholder;
      el.placeholder = l === 'hi' ? el.dataset.phHi : el.dataset.phEn;
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === l); });
    try { localStorage.setItem('demo-lang', l); } catch (e) {}
    window.__lang = l;
    window.__applyLang = applyLang;
    document.dispatchEvent(new Event('langchange'));
  }
  var hi = function () { return window.__lang === 'hi'; };

  function countdown(el) {
    var target = new Date(el.dataset.at).getTime();
    function tick() {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      var parts = [[Math.floor(s / 86400), 'days', 'दिन'], [Math.floor(s / 3600) % 24, 'hours', 'घंटे'], [Math.floor(s / 60) % 60, 'minutes', 'मिनट'], [s % 60, 'seconds', 'सेकंड']];
      el.innerHTML = parts.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + (hi() ? p[2] : p[1]) + '</span></div>'; }).join('');
    }
    tick(); setInterval(tick, 1000); document.addEventListener('langchange', tick);
  }

  function rsvp(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var events = f.getAll('event');
      var lines = hi()
        ? ['नमस्ते! शादी का निमंत्रण मिला, धन्यवाद।', 'नाम: ' + f.get('name'), 'मेहमान: ' + f.get('guests'), 'आएंगे: ' + (events.join(', ') || 'सभी कार्यक्रम')]
        : ['Hello! Thank you for the invitation.', 'Name: ' + f.get('name'), 'Guests: ' + f.get('guests'), 'Attending: ' + (events.join(', ') || 'all events')];
      if (f.get('note')) lines.push((hi() ? 'संदेश: ' : 'Message: ') + f.get('note'));
      location.href = 'https://wa.me/' + form.dataset.wa + '?text=' + encodeURIComponent(lines.join('\n'));
    });
  }

  function cart(root) {
    var wa = root.dataset.wa, items = {};
    var table = new URLSearchParams(location.search).get('table');
    var bar = document.querySelector('.cartbar');
    if (table) document.querySelectorAll('.table-no').forEach(function (t) { t.textContent = table; t.closest('.table-note').hidden = false; });
    function render() {
      var n = 0, total = 0;
      Object.keys(items).forEach(function (k) { n += items[k].q; total += items[k].q * items[k].p; });
      Object.keys(items).forEach(function (k) { if (!document.querySelector('.qty[data-k="' + k + '"]')) delete items[k]; });
      n = 0; total = 0;
      Object.keys(items).forEach(function (k) { n += items[k].q; total += items[k].q * items[k].p; });
      document.querySelectorAll('.qty').forEach(function (q) { var it = items[q.dataset.k]; q.textContent = it ? it.q : 0; q.parentNode.classList.toggle('has', !!(it && it.q)); });
      bar.hidden = n === 0;
      bar.querySelector('.count').textContent = n + (hi() ? ' आइटम' : n === 1 ? ' item' : ' items') + ' · ₹' + total;
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-d]'); if (!b) return;
      var k = b.dataset.k, cur = items[k] || { q: 0, p: +b.dataset.p, n: b.dataset.n };
      cur.q = Math.max(0, cur.q + (+b.dataset.d));
      if (cur.q) items[k] = cur; else delete items[k];
      render();
    });
    bar.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault();
      var lines = [hi() ? 'नमस्ते! मेरा ऑर्डर:' : 'Hello! My order:'];
      var total = 0;
      Object.keys(items).forEach(function (k) { var it = items[k]; total += it.q * it.p; lines.push(it.q + ' × ' + it.n + ' (₹' + it.q * it.p + ')'); });
      lines.push((hi() ? 'कुल: ₹' : 'Total: ₹') + total);
      lines.push(table ? (hi() ? 'टेबल नंबर: ' : 'Table no: ') + table : (hi() ? 'पैक करके / घर पर भेजें' : 'Takeaway / home delivery'));
      location.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));
    });
    document.addEventListener('langchange', render);
    // Pages that draw their menu later (restaurant sheet) fire 'menuchange'.
    document.addEventListener('menuchange', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.dataset.l); }); });
    var saved = 'en'; try { saved = localStorage.getItem('demo-lang') || document.documentElement.dataset.defaultLang || 'en'; } catch (e) {}
    applyLang(saved);
    document.querySelectorAll('[data-countdown]').forEach(countdown);
    document.querySelectorAll('form.rsvp').forEach(rsvp);
    document.querySelectorAll('[data-cart]').forEach(cart);
  });
})();
