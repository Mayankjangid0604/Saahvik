// Restaurant menu: drawn from the owner's Google Sheet, so prices and dishes
// change without us. Falls back to the menu built into the page.
// Sheet columns (row 1 = headers, any order):
//   Category, Category Hindi, Dish, Dish Hindi, Description, Description Hindi,
//   Price, Veg (veg / non-veg / egg), Photo (image link), Tag, Available (yes / no)
(function () {
  var cfg = window.MENU_CONFIG || {};
  var IMG = 'https://images.unsplash.com/photo-{}?auto=format&fit=crop&w=400&q=65';

  function parseCSV(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    var head = rows.shift().map(function (h) { return h.trim().toLowerCase(); });
    return rows.filter(function (r) { return r.some(function (x) { return x.trim(); }); }).map(function (r) {
      var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); }); return o;
    });
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function photo(p) { return !p ? '' : /^https?:/.test(p) ? p : IMG.replace('{}', p); }

  function draw(rows, source) {
    var groups = [], by = {};
    rows.forEach(function (r) {
      if (/^(no|n|false|0)$/i.test(r['available'] || 'yes')) return;
      var c = r['category'] || 'Menu';
      if (!by[c]) { by[c] = { name: c, hi: r['category hindi'] || c, items: [] }; groups.push(by[c]); }
      by[c].items.push(r);
    });
    var chips = document.getElementById('chips'), menu = document.getElementById('menu-list');
    chips.innerHTML = groups.map(function (g) { return '<a href="#cat-' + slug(g.name) + '" data-hi="' + esc(g.hi) + '">' + esc(g.name) + '</a>'; }).join('');
    menu.innerHTML = groups.map(function (g) {
      return '<div class=cat id="cat-' + slug(g.name) + '"><h3 data-hi="' + esc(g.hi) + '">' + esc(g.name) + '</h3>' + g.items.map(function (r) {
        var veg = (r['veg'] || 'veg').toLowerCase(), k = slug(r['dish']), p = parseFloat(String(r['price']).replace(/[^0-9.]/g, '')) || 0;
        var mark = veg.indexOf('non') === 0 ? 'nonveg' : veg === 'egg' ? 'egg' : 'veg';
        var img = photo(r['photo']);
        return '<div class="dish rdish" data-veg="' + mark + '">' +
          (img ? '<img loading=lazy src="' + esc(img) + '" alt="">' : '<div class=noimg></div>') +
          '<div class=info><div class=nm><i class="mk ' + mark + '" title="' + mark + '"></i><span data-hi="' + esc(r['dish hindi'] || r['dish']) + '">' + esc(r['dish']) + '</span>' +
          (r['tag'] ? '<span class=tag>' + esc(r['tag']) + '</span>' : '') + '</div>' +
          '<small data-hi="' + esc(r['description hindi'] || r['description']) + '">' + esc(r['description']) + '</small>' +
          '<div class=r><span class=price>₹' + p + '</span><div class=step>' +
          '<button class=minus type=button data-d=-1 data-k="' + k + '" data-p=' + p + ' data-n="' + esc(r['dish']) + '" aria-label="Remove one">−</button>' +
          '<span class=qty data-k="' + k + '">0</span>' +
          '<button class=plus type=button data-d=1 data-k="' + k + '" data-p=' + p + ' data-n="' + esc(r['dish']) + '" aria-label="Add one">+</button></div></div></div></div>';
      }).join('') + '</div>';
    }).join('');
    document.getElementById('menu-source').textContent = source;
    if (window.__applyLang) window.__applyLang(window.__lang || 'en');
    applyVegFilter();
    document.dispatchEvent(new Event('menuchange'));
  }

  function applyVegFilter() {
    var on = document.getElementById('veg-only').checked;
    document.querySelectorAll('.rdish').forEach(function (d) { d.hidden = on && d.dataset.veg !== 'veg'; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('veg-only').addEventListener('change', applyVegFilter);
    draw(cfg.fallback || [], '');
    if (!cfg.sheetId) return;
    // The sheet must be shared as "anyone with the link can view". First tab unless sheetName is set.
    var url = 'https://docs.google.com/spreadsheets/d/' + cfg.sheetId + '/gviz/tq?tqx=out:csv' + (cfg.sheetName ? '&sheet=' + encodeURIComponent(cfg.sheetName) : '');
    fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { var rows = parseCSV(t); if (rows.length) draw(rows, 'Menu updated live from the restaurant\'s Google Sheet.'); })
      .catch(function () { /* keep the built-in menu */ });
  });
})();
