/* NOVA SERVICE — السلة (محلية فالمتصفح) */
(function () {
  var KEY = 'nova_cart_v1';

  function read() {
    try {
      var v = JSON.parse(window.localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function write(list) {
    try { window.localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    paint();
    try { window.dispatchEvent(new CustomEvent('nova:cart')); } catch (e) {}
  }
  function money(n) {
    var v = Number(n) || 0;
    return v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function count() {
    return read().reduce(function (s, i) { return s + (Number(i.qty) || 0); }, 0);
  }
  function total() {
    return read().reduce(function (s, i) { return s + (Number(i.price) || 0) * (Number(i.qty) || 0); }, 0);
  }
  function add(item) {
    var list = read();
    var color = item.color ? String(item.color) : '';
    var id = String(item.id || item.title || '') + (color ? '|' + color : '');
    var found = null;
    for (var i = 0; i < list.length; i++) { if (String(list[i].id) === id) { found = list[i]; break; } }
    if (found) { found.qty = Math.min(99, (Number(found.qty) || 0) + (Number(item.qty) || 1)); }
    else {
      list.push({
        id: id,
        title: item.title || '',
        price: Number(item.price) || 0,
        image: item.image || '',
        color: color,
        qty: Math.min(99, Number(item.qty) || 1)
      });
    }
    write(list);
    return count();
  }
  function setQty(id, qty) {
    var list = read();
    var n = Number(qty) || 0;
    list = list.map(function (i) {
      if (String(i.id) === String(id)) { i.qty = Math.max(0, Math.min(99, n)); }
      return i;
    }).filter(function (i) { return (Number(i.qty) || 0) > 0; });
    write(list);
  }
  function remove(id) {
    write(read().filter(function (i) { return String(i.id) !== String(id); }));
  }
  function clear() { write([]); }

  function paint() {
    var n = count();
    var badges = document.querySelectorAll('[data-cart-badge]');
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = n > 0 ? String(n) : '';
      badges[i].hidden = n === 0;
    }
  }

  /* زيد للسلة من أي زر فيه data-add */
  function bindAdd(root) {
    var scope = root || document;
    scope.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-add]') : null;
      if (!btn || btn.disabled) { return; }
      ev.preventDefault();
      add({
        id: btn.getAttribute('data-id'),
        title: btn.getAttribute('data-title'),
        price: btn.getAttribute('data-price'),
        image: btn.getAttribute('data-image'),
        color: btn.getAttribute('data-color') || ''
      });
      var old = btn.getAttribute('aria-label') || '';
      btn.classList.add('is-in');
      window.setTimeout(function () { btn.classList.remove('is-in'); }, 320);
      var t = document.createElement('span');
      t.className = 'sr';
      t.textContent = 'تزاد للسلة';
      btn.appendChild(t);
      window.setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 1200);
      if (old) { btn.setAttribute('aria-label', old); }
    }, true);
  }

  window.NovaCart = {
    items: read, add: add, setQty: setQty, remove: remove, clear: clear,
    count: count, total: total, money: money, paint: paint, bindAdd: bindAdd
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { paint(); bindAdd(document); });
  } else { paint(); bindAdd(document); }
  window.addEventListener('storage', function (e) { if (e.key === KEY) { paint(); } });
})();
