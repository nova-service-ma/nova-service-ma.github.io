/* NOVA SERVICE — المتجر: جلب المنتوجات من القاعدة ورسم الكارطات */
(function () {
  var CFG = { url: 'https://yxkgjuhzmzagihyxmwgf.supabase.co', key: 'sb_publishable_3_9a7d0Wfxbe6Kuw0m92UQ_QbUx6PGs' };
  var CACHE = 'nova_products_v2';
  var STATIC_PAGES = { 'airpods-4': 1, 'watch-classic': 1, 'net-120go-esim': 1 };

  function money(n) {
    var v = Number(n) || 0;
    var s = (Math.round(v * 100) / 100).toFixed(2);
    if (s.slice(-3) === '.00') { s = s.slice(0, -3); }
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function get(path) {
    return fetch(CFG.url + path, { headers: { apikey: CFG.key } }).then(function (r) {
      if (!r.ok) { throw new Error('bad'); }
      return r.json();
    });
  }
  function loadProducts() {
    return get('/rest/v1/products?select=*&active=eq.true&order=sort_order.asc')
      .then(function (rows) {
        try { window.sessionStorage.setItem(CACHE, JSON.stringify(rows)); } catch (e) {}
        return rows || [];
      })
      .catch(function () {
        try {
          var c = JSON.parse(window.sessionStorage.getItem(CACHE) || 'null');
          if (c && c.length) { return c; }
        } catch (e) {}
        return [];
      });
  }
  function loadCats() {
    return get('/rest/v1/categories?select=*&active=eq.true&order=sort_order.asc').catch(function () { return []; });
  }

  var CART_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h13l-1.4 8.2a2 2 0 0 1-2 1.7H9.6a2 2 0 0 1-2-1.7L6 4.5H3"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>';

  function isEsim(p) {
    var txt = String((p && p.title) || '') + ' ' + String((p && p.slug) || '');
    return /esim|e-?sim|120\s*go/i.test(txt);
  }
  function productHref(p) {
    if (!p) { return 'index.html'; }
    if (p.slug && STATIC_PAGES[p.slug]) { return p.slug + '.html'; }
    return 'p.html?p=' + encodeURIComponent(p.slug || p.id);
  }
  function colorsOf(p) {
    return Array.isArray(p && p.colors) ? p.colors.filter(function (c) { return c && c.label; }) : [];
  }
  function mainImage(p) {
    var cols = colorsOf(p);
    return (cols.length && cols[0].image) ? cols[0].image : (p.image || '');
  }

  function cardHTML(p) {
    var price = Number(p.price) || 0;
    var old = Number(p.old_price) || 0;
    var bq = Number(p.bundle_qty) || 0, bp = Number(p.bundle_price) || 0;
    var bundle = (bq >= 2 && bp > 0) ? ('عرض: ' + (bq === 2 ? 'جوج' : bq + ' قطع') + ' بـ' + money(bp) + ' درهم') : '';
    var out = (p.stock !== null && p.stock !== undefined && Number(p.stock) <= 0);
    var cols = colorsOf(p);
    var imgSrc = mainImage(p);
    var href = out ? '#' : productHref(p);
    var firstColor = cols.length ? String(cols[0].label) : '';
    var sws = cols.length > 1 ? '<span class="sf-sws" role="group" aria-label="اللون">' + cols.map(function (c, i) {
      return '<button type="button" class="sf-sw' + (i === 0 ? ' on' : '') + '" data-sw="' + esc(c.label) + '"' +
        ' aria-label="' + esc(c.label) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '"' +
        ' data-img="' + esc(c.image || '') + '" style="--sw:' + esc(c.hex || '#ccc') + '"></button>';
    }).join('') + '</span>' : '';

    return '<article class="sf-card"' + (cols.length > 1 ? ' data-cycle="1"' : '') + '>' +
      '<a class="sf-card-media" href="' + href + '" aria-label="' + esc(p.title) + '">' +
        (imgSrc ? '<img src="' + esc(imgSrc) + '" alt="' + esc(p.title) + '" loading="lazy" data-img>' : '') +
        (p.badge ? '<span class="sf-badge">' + esc(p.badge) + '</span>' : '') +
        (out ? '<span class="sf-oos"><b>غير متوفر</b></span>' : '') +
      '</a>' +
      (out ? '' : '<button type="button" class="sf-add" data-add data-id="' + esc(p.id) + '"' +
        ' data-title="' + esc(p.title) + '" data-price="' + price + '" data-image="' + esc(imgSrc || '') + '"' +
        ' data-color="' + esc(firstColor) + '" aria-label="زيد ' + esc(p.title) + ' للسلة">' + CART_IC + '</button>') +
      '<a class="sf-name" href="' + href + '">' + esc(p.title) + '</a>' +
      '<span class="sf-sub">' + sws + (bundle ? '<span class="sf-bundle">✦ ' + esc(bundle) + '</span>' : '') + '</span>' +
      '<span class="sf-foot">' +
        '<span class="sf-price"><b>' + money(price) + '</b><i>درهم</i>' +
          (old > price ? '<s>' + money(old) + '</s>' : '') + '</span>' +
        (out ? '<span class="sf-buy" style="background:#d9d3e6;box-shadow:none">غير متوفر</span>'
             : '<a class="sf-buy" href="' + href + '">اطلب دابا</a>') +
      '</span>' +
    '</article>';
  }

  function bindSwatches(root) {
    var scope = root || document;
    scope.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.sf-sw') : null;
      if (!b) { return; }
      if (ev.isTrusted) {
        var lockedCard = b.closest ? b.closest('.sf-card') : null;
        if (lockedCard) { lockedCard.setAttribute('data-locked', '1'); }
      }
      ev.preventDefault();
      var group = b.parentNode;
      var card = b.closest ? b.closest('.sf-card') : null;
      Array.prototype.forEach.call(group.querySelectorAll('.sf-sw'), function (x) {
        var on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var label = b.getAttribute('data-sw') || '';
      if (!card) { return; }
      var src = b.getAttribute('data-img') || '';
      var add = card.querySelector('.sf-add');
      if (add) {
        add.setAttribute('data-color', label);
        if (src) { add.setAttribute('data-image', src); }
      }
      var im = card.querySelector('.sf-card-media img');
      if (im && src) { im.src = src; }
    }, true);
  }

  function renderGrid(el, rows) {
    if (!el) { return; }
    el.innerHTML = rows.map(cardHTML).join('');
    startColorCycle(el);
  }

  var cycleTimer = null;
  function startColorCycle(scope) {
    var root = scope || document;
    if (cycleTimer) { return; }
    cycleTimer = window.setInterval(function () {
      if (document.hidden) { return; }
      var cards = root.querySelectorAll('.sf-card[data-cycle="1"]:not([data-locked="1"])');
      Array.prototype.forEach.call(cards, function (card) {
        var sws = card.querySelectorAll('.sf-sw');
        if (sws.length < 2) { return; }
        var idx = 0;
        Array.prototype.forEach.call(sws, function (x, k) { if (x.classList.contains('on')) { idx = k; } });
        var next = sws[(idx + 1) % sws.length];
        if (next) { next.click(); }
      });
    }, 3000);
  }

  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ''; } catch (e) { return ''; }
  }

  function catImageMap(rows) {
    var map = {};
    rows.forEach(function (p) {
      var c = p.category || '';
      if (!map[c]) { map[c] = mainImage(p); }
    });
    return map;
  }

  function init() {
    var grid = document.getElementById('stGrid');
    var cats = document.getElementById('stCats');
    var empty = document.getElementById('stEmpty');
    var catGrid = document.getElementById('catGrid');
    if (!grid && !cats && !catGrid) { return; }
    bindSwatches(document);

    Promise.all([loadProducts(), loadCats()]).then(function (res) {
      var rows = res[0] || [];
      var catList = res[1] || [];
      var byCat = {};
      rows.forEach(function (p) { var c = p.category || ''; byCat[c] = (byCat[c] || 0) + 1; });
      var imgs = catImageMap(rows);
      var active = param('cat');

      if (cats) {
        if (!rows.length) { cats.innerHTML = ''; cats.hidden = true; }
        else {
          var items = [{ slug: '', name: 'الكل', img: rows[0] ? mainImage(rows[0]) : '' }]
            .concat(catList.map(function (c) { return { slug: c.slug, name: c.name, img: imgs[c.slug] || '' }; }))
            .filter(function (it) { return !it.slug || byCat[it.slug]; });
          cats.innerHTML = items.map(function (c) {
            return '<button type="button" class="sf-cat' + (active === c.slug ? ' on' : '') + '"' +
              ' data-cat="' + esc(c.slug) + '" aria-pressed="' + (active === c.slug ? 'true' : 'false') + '">' +
              '<span class="sf-cat-img">' + (c.img
                ? '<img src="' + esc(c.img) + '" alt="" loading="lazy">'
                : '<span class="sf-cat-ic">✦</span>') + '</span>' +
              '<b>' + esc(c.name) + '</b></button>';
          }).join('');
          cats.addEventListener('click', function (ev) {
            var b = ev.target.closest ? ev.target.closest('[data-cat]') : null;
            if (!b) { return; }
            var slug = b.getAttribute('data-cat') || '';
            Array.prototype.forEach.call(cats.querySelectorAll('.sf-cat'), function (x) {
              var on = x === b;
              x.classList.toggle('on', on);
              x.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            var list = slug ? rows.filter(function (p) { return p.category === slug; }) : rows;
            renderGrid(grid, list);
            if (empty) { empty.hidden = list.length > 0; }
            try {
              var u = new URL(window.location.href);
              if (slug) { u.searchParams.set('cat', slug); } else { u.searchParams.delete('cat'); }
              window.history.replaceState({}, '', u.toString());
            } catch (e) {}
          });
        }
      }

      if (grid) {
        var list = active ? rows.filter(function (p) { return p.category === active; }) : rows;
        renderGrid(grid, list);
        startColorCycle(grid);
        if (empty) { empty.hidden = list.length > 0; }
      }

      if (catGrid) {
        var all = [{ slug: '', name: 'كل المنتوجات', img: rows[0] ? mainImage(rows[0]) : '' }]
          .concat(catList.map(function (c) { return { slug: c.slug, name: c.name, img: imgs[c.slug] || '' }; }));
        catGrid.innerHTML = all.map(function (c) {
          var n = c.slug ? (byCat[c.slug] || 0) : rows.length;
          return '<a class="sf-cat' + (n ? '' : ' soon') + '" href="' +
            (c.slug ? 'index.html?cat=' + encodeURIComponent(c.slug) : 'index.html') + '">' +
            '<span class="sf-cat-img">' + (c.img
              ? '<img src="' + esc(c.img) + '" alt="" loading="lazy">'
              : '<span class="sf-cat-ic">✦</span>') + '</span>' +
            '<b>' + esc(c.name) + '</b>' +
            '<small style="font-size:10.5px;color:#8b8598;font-weight:700">' + (n ? n + ' منتوج' : 'قريباً') + '</small></a>';
        }).join('');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  window.NovaStore = { cardHTML: cardHTML, renderGrid: renderGrid, money: money, loadProducts: loadProducts, startColorCycle: startColorCycle, productHref: productHref };
})();
