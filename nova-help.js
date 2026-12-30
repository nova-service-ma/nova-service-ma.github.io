/* NOVA SERVICE — مساعد نوفا: أيقونة مساعدة عائمة */
(function () {
  if (window.__novaHelp) { return; }
  window.__novaHelp = true;

  var CFG = window.NOVA_AUTH || { url: 'https://yxkgjuhzmzagihyxmwgf.supabase.co', key: 'sb_publishable_3_9a7d0Wfxbe6Kuw0m92UQ_QbUx6PGs' };
  var WA = '212663215317';

  var css = ''
    + '.nh-btn{position:fixed;right:14px;bottom:86px;z-index:9998;width:52px;height:52px;border-radius:50%;border:0;'
    + 'background:linear-gradient(135deg,#8b5cf6,#5b21b6);color:#fff;display:grid;place-items:center;cursor:pointer;'
    + 'box-shadow:0 10px 24px rgba(91,33,182,.38);transition:transform .15s ease}'
    + '.nh-btn:active{transform:scale(.94)}'
    + '.nh-btn svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
    + '.nh-dot{position:absolute;top:-2px;right:-2px;width:13px;height:13px;border-radius:50%;background:#22c55e;border:2px solid #fff}'
    + '.nh-wrap{position:fixed;right:10px;bottom:86px;z-index:9999;width:min(340px,calc(100vw - 20px));'
    + 'background:#fff;border-radius:20px;box-shadow:0 18px 50px rgba(29,23,48,.28);overflow:hidden;display:none;'
    + 'font-family:inherit;direction:rtl}'
    + '.nh-wrap.on{display:block}'
    + '.nh-head{background:linear-gradient(135deg,#8b5cf6,#5b21b6);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}'
    + '.nh-head b{font-size:15px;font-weight:800}'
    + '.nh-head small{display:block;font-size:11.5px;opacity:.9;margin-top:2px}'
    + '.nh-x{margin-inline-start:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:30px;height:30px;border-radius:50%;'
    + 'font-size:16px;line-height:1;cursor:pointer}'
    + '.nh-body{padding:12px 14px 14px;max-height:min(66vh,470px);overflow:auto;background:#faf8ff}'
    + '.nh-q{display:block;width:100%;text-align:right;background:#fff;border:1px solid #ece5fa;border-radius:14px;'
    + 'padding:11px 13px;font:inherit;font-size:13.5px;font-weight:700;color:#2b2340;margin-bottom:8px;cursor:pointer}'
    + '.nh-q:active{background:#f3edff}'
    + '.nh-a{background:#fff;border:1px solid #ece5fa;border-radius:14px;padding:12px 13px;font-size:13px;line-height:1.85;'
    + 'color:#3d374a;margin-bottom:10px;white-space:pre-line}'
    + '.nh-a b{color:#5b21b6}'
    + '.nh-wa{display:flex;align-items:center;justify-content:center;gap:8px;background:#25d366;color:#fff;text-decoration:none;'
    + 'border-radius:14px;padding:12px;font-size:13.5px;font-weight:800;margin-top:4px}'
    + '.nh-wa svg{width:19px;height:19px;fill:#fff;stroke:none}'
    + '.nh-foot{font-size:11px;color:#8b8598;text-align:center;margin-top:8px;line-height:1.7}'
    + '.nh-wafab{position:fixed;right:14px;bottom:86px;z-index:9997;width:54px;height:54px;border-radius:50%;'
    + 'background:#25d366;display:grid;place-items:center;text-decoration:none;'
    + 'box-shadow:0 12px 26px -10px rgba(37,211,102,.85);transition:transform .15s ease}'
    + '.nh-wafab:active{transform:scale(.94)}'
    + '.nh-wafab svg{width:29px;height:29px;fill:#fff;stroke:none}'
    + '.nh-btn{bottom:152px}'
    + '@media(min-width:768px){.nh-wafab{bottom:24px}.nh-btn{bottom:90px}.nh-wrap{bottom:88px}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var ICON = '<svg viewBox="0 0 24 24"><path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z"/><path d="M18.5 16.5l.7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7z"/></svg>';
  var WAI = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-1.6-.6-3.2-1.7-4.4-3.3-.5-.7-.9-1.4-.9-2 0-.5.2-1 .5-1.3.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3-.1.5.3.6 1.4 1.7 2 2 .2.1.4.1.5-.1l.5-.5c.1-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4 0 .1 0 .5-.2 1.1z"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nh-btn';
  btn.setAttribute('aria-label', 'مساعدة');
  btn.innerHTML = ICON + '<i class="nh-dot"></i>';

  var waFab = document.createElement('a');
  waFab.className = 'nh-wafab';
  waFab.href = 'https://wa.me/' + WA;
  waFab.target = '_blank';
  waFab.rel = 'noopener';
  waFab.setAttribute('aria-label', 'طلب ولا سؤال فواتساب');
  waFab.innerHTML = WAI;

  var wrap = document.createElement('div');
  wrap.className = 'nh-wrap';
  wrap.innerHTML = ''
    + '<div class="nh-head"><div><b>مساعد نوفا</b><small>أجوبة فورية، وأي سؤال آخر على واتساب</small></div>'
    + '<button class="nh-x" type="button" aria-label="سد">✕</button></div>'
    + '<div class="nh-body" id="nhBody"></div>';

  var QS = [
    { q: 'شحال الثمن؟', a: 'this:prices' },
    { q: 'كيفاش نطلب؟', a: '1) عمّر الطلب فالموقع: الاسم، الهاتف، المدينة والعنوان.\n2) من بعد كنأكدو معاك فواتساب.\n3) السلعة كتوصلك لباب الدار.' },
    { q: 'التوصيل والدفع؟', a: 'التوصيل مجاني فالمغرب كامل، والدفع عند التوصيل (كاش).\nعرض الإنترنت eSIM: الدفع كيتفق عليه فواتساب قبل التفعيل.' },
    { q: 'واش كاين الستوك؟', a: 'this:stock' },
    { q: 'شحال كياخد التوصيل؟', a: 'عادة من 24 ل 48 ساعة على حساب المدينة. من بعد ما تأكد الطلب فواتساب كنعطيوك الموعد.' },
    { q: 'عرض الإنترنت كيفاش كيتفعّل؟', a: 'كتختار eSIM ولا SIM، كتخلص الثمن اللي فالموقع (كاش بلوس ولا تحويل بنكي)، ومن بعد كتصيفط لينا رقمك وكنفعّلو ليك.' }
  ];

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function money(n) { var v = Number(n) || 0; return (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0); }

  var products = null;
  function loadProducts() {
    if (products) { return Promise.resolve(products); }
    return fetch(CFG.url + '/rest/v1/products?select=title,price,stock,active&active=eq.true&order=sort_order.asc', { headers: { apikey: CFG.key }, cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { products = rows || []; return products; })
      .catch(function () { products = []; return products; });
  }

  function answer(item) {
    if (item.a === 'this:prices') {
      return loadProducts().then(function (rows) {
        if (!rows.length) { return 'شوف صفحة المنتوجات، ولا صيفط لينا فواتساب.'; }
        return rows.map(function (p) {
          var out = (p.stock != null && Number(p.stock) <= 0);
          return '• ' + p.title + ': ' + money(p.price) + ' درهم' + (out ? ' (غير متوفر دابا)' : '');
        }).join('\n');
      });
    }
    if (item.a === 'this:stock') {
      return loadProducts().then(function (rows) {
        if (!rows.length) { return 'صيفط لينا فواتساب وكنقولو ليك واش كاين.'; }
        var have = rows.filter(function (p) { return !(p.stock != null && Number(p.stock) <= 0); });
        var out = rows.filter(function (p) { return (p.stock != null && Number(p.stock) <= 0); });
        var t = have.length ? 'متوفرين دابا:\n' + have.map(function (p) { return '• ' + p.title; }).join('\n') : 'ما كاين حتى حاجة متوفرة دابا.';
        if (out.length) { t += '\n\nغير متوفر:\n' + out.map(function (p) { return '• ' + p.title; }).join('\n'); }
        return t;
      });
    }
    return Promise.resolve(item.a);
  }

  var body = wrap.querySelector('#nhBody');
  body.innerHTML = QS.map(function (item, i) {
    return '<button class="nh-q" type="button" data-i="' + i + '">' + esc(item.q) + '</button>';
  }).join('') +
    '<a class="nh-wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('سلام، بغيت مساعدة على موقع نوفا سيرفيس') + '" target="_blank" rel="noopener">' + WAI + ' المساعد على واتساب</a>' +
    '<p class="nh-foot">الأسئلة المتكررة كتجاوب هنا، وأي سؤال آخر كيجاوب عليه المساعد على واتساب.</p>';

  body.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('.nh-q') : null;
    if (!b) { return; }
    var item = QS[Number(b.getAttribute('data-i'))];
    if (!item) { return; }
    var box = document.createElement('div');
    box.className = 'nh-a';
    box.textContent = '…';
    b.parentNode.insertBefore(box, b.nextSibling);
    b.parentNode.removeChild(b);
    answer(item).then(function (text) {
      box.textContent = text;
      var a = document.createElement('a');
      a.className = 'nh-wa';
      a.style.marginTop = '10px';
      a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(item.q);
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = WAI + ' كمّل مع المساعد فواتساب';
      box.appendChild(a);
    });
  });

  wrap.querySelector('.nh-x').addEventListener('click', function () { wrap.classList.remove('on'); });
  btn.addEventListener('click', function () {
    wrap.classList.toggle('on');
    if (wrap.classList.contains('on')) { loadProducts(); }
  });

  function mount() {
    document.body.appendChild(waFab);
    document.body.appendChild(btn);
    document.body.appendChild(wrap);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', mount); } else { mount(); }

  /* ---- إعدادات الموقع: الحجم، البلاصة، والجر من طرف المالك ---- */
  var SET = null;
  var st2 = document.createElement('style');
  st2.textContent = '.nh-btn{width:44px;height:44px;box-shadow:0 8px 20px rgba(91,33,182,.34)}.nh-btn svg{width:22px;height:22px}';
  document.head.appendChild(st2);

  function applyPos() {
    if (!SET) { return; }
    if (SET.help_visible === false) { btn.style.display = 'none'; return; }
    btn.style.display = '';
    var w = btn.offsetWidth || 44, h = btn.offsetHeight || 44;
    var vw = window.innerWidth, vh = window.innerHeight;
    if (SET.pos_x == null || SET.pos_y == null) {
      btn.style.left = '12px'; btn.style.right = 'auto';
      btn.style.top = 'auto'; btn.style.bottom = '80px';
      return;
    }
    var left = Math.round(vw * Number(SET.pos_x) / 100 - w / 2);
    var top = Math.round(vh * Number(SET.pos_y) / 100 - h / 2);
    left = Math.min(Math.max(left, 6), vw - w - 6);
    top = Math.min(Math.max(top, 70), vh - h - 6);
    btn.style.left = left + 'px'; btn.style.right = 'auto';
    btn.style.top = top + 'px'; btn.style.bottom = 'auto';
  }

  function readSession() {
    try { return JSON.parse(localStorage.getItem('nova_session_v1') || 'null'); } catch (e) { return null; }
  }

  function loadSettings() {
    fetch(CFG.url + '/rest/v1/site_settings?select=*&id=eq.1', { headers: { apikey: CFG.key }, cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        SET = (rows && rows[0]) ? rows[0] : { help_visible: true, pos_x: null, pos_y: null };
        applyPos();
        enableDrag();
      })
      .catch(function () {});
  }

  var dragReady = false;
  function enableDrag() {
    if (dragReady) { return; }
    var s = readSession();
    if (!s || !s.access_token || !s.user_id) { return; }
    fetch(CFG.url + '/rest/v1/profiles?select=is_admin&id=eq.' + encodeURIComponent(s.user_id), {
      headers: { apikey: CFG.key, Authorization: 'Bearer ' + s.access_token }, cache: 'no-store'
    }).then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        if (!rows || !rows[0] || !rows[0].is_admin) { return; }
        dragReady = true;
        startDrag(s);
      }).catch(function () {});
  }

  function startDrag(s) {
    var hint = document.createElement('div');
    hint.textContent = 'جرّها فين بغيتي';
    hint.style.cssText = 'position:fixed;z-index:9997;background:rgba(29,23,48,.88);color:#fff;font:700 11px Tahoma,Arial,sans-serif;padding:5px 9px;border-radius:999px;pointer-events:none;display:none;direction:rtl;white-space:nowrap';
    document.body.appendChild(hint);
    btn.style.cursor = 'grab';
    btn.style.touchAction = 'none';
    var dragging = false, moved = false, ox = 0, oy = 0;

    function placeHint() {
      var b = btn.getBoundingClientRect();
      hint.style.left = Math.max(6, Math.min(b.left, window.innerWidth - 120)) + 'px';
      hint.style.top = Math.max(6, b.top - 30) + 'px';
    }
    btn.addEventListener('pointerenter', function () { if (!dragging) { hint.style.display = 'block'; placeHint(); } });
    btn.addEventListener('pointerleave', function () { if (!dragging) { hint.style.display = 'none'; } });
    btn.addEventListener('pointerdown', function (ev) {
      if (wrap.classList.contains('on')) { return; }
      dragging = true; moved = false;
      btn.style.cursor = 'grabbing';
      var b = btn.getBoundingClientRect();
      ox = ev.clientX - b.left; oy = ev.clientY - b.top;
      try { btn.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault();
    });
    btn.addEventListener('pointermove', function (ev) {
      if (!dragging) { return; }
      moved = true;
      var w = btn.offsetWidth, h = btn.offsetHeight;
      var left = Math.min(Math.max(ev.clientX - ox, 6), window.innerWidth - w - 6);
      var top = Math.min(Math.max(ev.clientY - oy, 70), window.innerHeight - h - 6);
      btn.style.left = left + 'px'; btn.style.right = 'auto';
      btn.style.top = top + 'px'; btn.style.bottom = 'auto';
      hint.style.display = 'block'; placeHint();
    });
    btn.addEventListener('pointerup', function () {
      if (!dragging) { return; }
      dragging = false; btn.style.cursor = 'grab'; hint.style.display = 'none';
      if (!moved) { return; }
      var b = btn.getBoundingClientRect();
      var x = Math.round(((b.left + b.width / 2) / window.innerWidth) * 1000) / 10;
      var y = Math.round(((b.top + b.height / 2) / window.innerHeight) * 1000) / 10;
      SET = SET || {}; SET.pos_x = x; SET.pos_y = y;
      fetch(CFG.url + '/rest/v1/site_settings?id=eq.1', {
        method: 'PATCH',
        headers: { apikey: CFG.key, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ pos_x: x, pos_y: y, updated_at: new Date().toISOString() })
      }).then(function (r) { if (!r.ok) { loadSettings(); } }).catch(function () { loadSettings(); });
    });
    btn.addEventListener('click', function (ev) {
      if (moved) { moved = false; ev.stopImmediatePropagation(); ev.preventDefault(); }
    }, true);
    window.addEventListener('resize', applyPos);
  }

  loadSettings();
})();
