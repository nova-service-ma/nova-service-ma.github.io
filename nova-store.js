/* NOVA SERVICE — المتجر: جلب المنتوجات من القاعدة ورسم الكارطات */
(function () {
  var CFG = { url: 'https://yxkgjuhzmzagihyxmwgf.supabase.co', key: 'sb_publishable_3_9a7d0Wfxbe6Kuw0m92UQ_QbUx6PGs' };
  var CACHE = 'nova_products_v2';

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

  var CART_IC = '<svg viewBox="0 0 24 24"><path d="M6 7h13l-1.4 8.2a2 2 0 0 1-2 1.7H9.6a2 2 0 0 1-2-1.7L6 4.5H3"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>';

  function isEsim(p) {
    var txt = String((p && p.title) || '') + ' ' + String((p && p.slug) || '');
    return /esim|e-?sim|120\s*go/i.test(txt);
  }
  function visaLine() {
    return '<span class="payline"><span class="payvisa"><img src="visa.svg" alt="Visa" width="34" height="11"><b>الدفع بالكارط</b><i>· قريباً</i></span><span class="paynow">الدفع كيتفق عليه فواتساب قبل التفعيل</span></span>';
  }

  function cardHTML(p) {
    var price = Number(p.price) || 0;
    var old = Number(p.old_price) || 0;
    var bq = Number(p.bundle_qty) || 0, bp = Number(p.bundle_price) || 0;
    var bundle = (bq >= 2 && bp > 0) ? ('عرض: ' + (bq === 2 ? 'جوج' : bq + ' قطع') + ' بـ' + money(bp) + ' درهم') : '';
    var rev = Number(p.review_count) || 0;
    var rate = Number(p.rating) || 0;
    var out = (p.stock !== null && p.stock !== undefined && Number(p.stock) <= 0);
    var colors = Array.isArray(p.colors) ? p.colors.filter(function (c) { return c && c.label; }) : [];
    var imgSrc = (colors.length && colors[0].image) ? colors[0].image : p.image;
    var img = '<span class="st-ph" aria-hidden="true">✦</span>' + (imgSrc
      ? '<img class="st-img" src="' + esc(imgSrc) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
      : '');
    var chips = (p.features || []).slice(0, 2).map(function (f) {
      return '<span class="st-chip">' + esc(f) + '</span>';
    }).join('');
    var rateHTML = rev > 0
      ? '<span class="st-rate"><span class="st-star">★</span><b>' + rate.toFixed(1) + '</b> (' + rev + ')</span>'
      : '';
    var firstColor = colors.length ? String(colors[0].label) : '';
    var sws = colors.length > 1 ? '<span class="st-sws" role="group" aria-label="اللون">' + colors.map(function (c, i) {
      return '<button type="button" class="st-sw' + (i === 0 ? ' on' : '') + '" data-sw="' + esc(c.label) + '"' +
        ' aria-pressed="' + (i === 0 ? 'true' : 'false') + '" aria-label="' + esc(c.label) + '" title="' + esc(c.label) + '"' +
        ' data-img="' + esc(c.image || '') + '"' +
        ' style="--sw:' + esc(c.hex || '#ccc') + '"></button>';
    }).join('') + '</span>' : '';
    var link = out ? '#' : ('p.html?p=' + encodeURIComponent(p.slug || p.id));
    return '<article class="st-card"' + (colors.length > 1 ? ' data-cycle="1"' : '') + '>' +
      '<a class="st-link" href="' + link + '">' +
        '<span class="st-tile"' + (imgSrc ? ' style="background-image:url(&quot;' + esc(imgSrc) + '&quot;)"' : '') + '>' + img +
          (p.badge ? '<span class="st-badge">' + esc(p.badge) + '</span>' : '') +
          (out ? '<span class="st-oos"><b>غير متوفر</b></span>' : '') +
        '</span>' +
        '<span class="st-title">' + esc(p.title) + '</span>' +
        rateHTML +
        (chips ? '<span class="st-chips">' + chips + '</span>' : '') +
        (firstColor ? '<span class="st-colorname">' + esc(firstColor) + '</span>' : '') +
        (bundle ? '<span class="st-bundle">✦ ' + esc(bundle) + '</span>' : '') +
      '</a>' +
      (isEsim(p) ? visaLine() : '') +
      sws +
      '<span class="st-foot">' +
        '<span class="st-price"><b>' + money(price) + '<i>درهم</i></b>' +
          (old > price ? '<span class="st-old"><s>' + money(old) + '</s> درهم</span>' : '') +
        '</span>' +
        '<span class="st-actions">' +
        (out ? '' : '<a class="st-buy" href="p.html?p=' + encodeURIComponent(p.slug || p.id) + '">اطلب دابا</a>') +
        '<button type="button" class="st-add"' + (out ? ' disabled' : '') +
          ' data-add data-id="' + esc(p.id) + '" data-title="' + esc(p.title) + '"' +
          ' data-price="' + price + '" data-image="' + esc(imgSrc || '') + '"' +
          ' data-color="' + esc(firstColor) + '"' +
          ' aria-label="زيد ' + esc(p.title) + ' للسلة">' + CART_IC + '</button>' +
        '</span>' +
      '</span>' +
    '</article>';
  }

  function bindSwatches(root) {
    var scope = root || document;
    scope.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.st-sw') : null;
      if (!b) { return; }
      if (ev.isTrusted) {
        var lockedCard = b.closest ? b.closest('.st-card') : null;
        if (lockedCard) { lockedCard.setAttribute('data-locked', '1'); }
      }
      ev.preventDefault();
      var group = b.parentNode;
      var card = b.closest ? b.closest('.st-card') : null;
      Array.prototype.forEach.call(group.querySelectorAll('.st-sw'), function (x) {
        var on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var label = b.getAttribute('data-sw') || '';
      if (card) {
        var src = b.getAttribute('data-img') || '';
        var add = card.querySelector('.st-add');
        if (add) {
          add.setAttribute('data-color', label);
          if (src) { add.setAttribute('data-image', src); }
        }
        var im = card.querySelector('.st-img');
        if (im && src) { im.src = src; }
        var tile = card.querySelector('.st-tile');
        if (tile && src) { tile.style.backgroundImage = 'url("' + src + '")'; }
        var nm = card.querySelector('.st-colorname');
        if (nm) { nm.textContent = label; }
        var lnk = card.querySelector('.st-link');
        if (lnk) {
          var h = lnk.getAttribute('href') || '';
          h = h.replace(/&color=[^&]*/, '');
          if (label) { h += '&color=' + encodeURIComponent(label); }
          lnk.setAttribute('href', h);
        }
      }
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
      var cards = root.querySelectorAll('.st-card[data-cycle="1"]:not([data-locked="1"])');
      Array.prototype.forEach.call(cards, function (card) {
        var sws = card.querySelectorAll('.st-sw');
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
      var active = param('cat');

      if (cats) {
        if (!rows.length) { cats.innerHTML = ''; cats.hidden = true; }
        else {
          var chips = [{ slug: '', name: 'الكل' }].concat(catList);
          cats.innerHTML = chips.map(function (c) {
            var n = c.slug ? (byCat[c.slug] || 0) : rows.length;
            if (c.slug && !n) { return ''; }
            return '<button type="button" class="st-cat' + (active === c.slug ? ' on' : '') +
              '" aria-pressed="' + (active === c.slug ? 'true' : 'false') + '" data-cat="' + esc(c.slug) + '">' +
              '<span class="st-cat-ic">✦</span><span>' + esc(c.name) + '</span></button>';
          }).join('');
          cats.addEventListener('click', function (ev) {
            var b = ev.target.closest ? ev.target.closest('[data-cat]') : null;
            if (!b) { return; }
            var slug = b.getAttribute('data-cat') || '';
            Array.prototype.forEach.call(cats.querySelectorAll('.st-cat'), function (x) {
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
        var counts = {};
        rows.forEach(function (p) { counts[p.category || ''] = (counts[p.category || ''] || 0) + 1; });
        var all = [{ slug: '', name: 'كل المنتوجات', icon: '✦' }].concat(catList.map(function (c) {
          return { slug: c.slug, name: c.name, icon: '✦' };
        }));
        catGrid.innerHTML = all.map(function (c) {
          var n = c.slug ? (counts[c.slug] || 0) : rows.length;
          return '<a class="cat-card' + (n ? '' : ' soon') + '" href="' +
            (c.slug ? 'index.html?cat=' + encodeURIComponent(c.slug) : 'index.html') + '">' +
            '<span class="cc-ic">' + c.icon + '</span>' +
            '<b>' + esc(c.name) + '</b>' +
            '<small>' + (n ? n + ' منتوج' : 'قريباً') + '</small></a>';
        }).join('');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  window.NovaStore = { cardHTML: cardHTML, renderGrid: renderGrid, money: money, loadProducts: loadProducts, startColorCycle: startColorCycle };
})();
