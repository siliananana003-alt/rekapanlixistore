/* LiXi expflex: menu Expired lebih mudah (kelompok, cari, tombol ikon, pesan WA sesuai status). Tidak mengubah app.js.
 * Pasang paling akhir:  <script defer src="expflex.js?v=1"></script>
 * Memakai global milik app: allTxs, expiredSortedCache, expiredPage, renderExpired, daysUntilExpiry, formatWA, today.
 * Tidak menulis ke database. Tanda "WA dibuka" hanya disimpan di perangkat ini. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var body = $('expTable'), orig = window.renderExpired, KEY = 'lxReminded';
  if (!body || typeof orig !== 'function') return;
  var active = 'need', latest = {};
  var GROUPS = [
    ['need', 'Perlu diingatkan', function (d) { return d >= -30 && d <= 3; }],
    ['today', 'Hari ini', function (d) { return d === 0; }],
    ['soon', '1–3 hari', function (d) { return d >= 1 && d <= 3; }],
    ['week', '4–7 hari', function (d) { return d >= 4 && d <= 7; }],
    ['past', 'Lewat ≤30 hari', function (d) { return d < 0 && d >= -30; }],
    ['all', 'Semua', null]
  ];
  function keyOf(t) { return (formatWA(t.customer_wa) || String(t.customer_name || '').trim().toLowerCase()) + '|' + t.product_name; }
  function renewed(t) { return String(latest[keyOf(t)]) > String(t.expire_date); }
  function inGroup(t, g) { return !g[2] || (!renewed(t) && g[2](daysUntilExpiry(t.expire_date))); }
  function marks() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function dmy(s) { return new Date(String(s).slice(0, 10) + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long' }); }

  var css = document.createElement('style');
  css.textContent = '.flx-ebar{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.flx-ebar button{min-height:44px;padding:6px 14px;border:2px solid var(--p3);border-radius:99px;background:var(--panel);color:var(--ink);font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}' +
    '.flx-ebar button.on{background:var(--p);border-color:var(--p);color:#fff}.flx-esearch{width:100%;margin:0 0 8px}#expTable a.lx-ibtn{text-decoration:none}.flx-note{display:block;font-size:11px;font-weight:800;color:var(--muted)}' +
    '@media(max-width:899px){#expTable .lx-rowact .btn.lx-ibtn{flex:1 1 0;max-width:76px;min-height:52px;flex-direction:column;gap:2px;padding:5px 2px!important;font-size:10px;border-radius:18px}}';
  document.head.appendChild(css);

  var wrap = body.closest('.tablewrap');
  var search = document.createElement('input'); search.type = 'search'; search.className = 'search flx-esearch';
  search.placeholder = '🔎 Cari nama, nomor (08…), atau produk'; search.setAttribute('aria-label', 'Cari langganan');
  var bar = document.createElement('div'); bar.className = 'flx-ebar';
  wrap.insertAdjacentElement('beforebegin', search); wrap.insertAdjacentElement('beforebegin', bar);

  function matches(t) {
    var q = search.value.trim().toLowerCase();
    if (!q) return true;
    if (/^(\+62|0)[\d\s-]*$/.test(q)) q = q.replace(/\D/g, '').replace(/^0/, '62');
    return (t.customer_name + ' ' + formatWA(t.customer_wa) + ' ' + t.product_name).toLowerCase().indexOf(q) !== -1;
  }

  function iconButton(el, icon, text, label) {
    el.className = 'btn light lx-ibtn'; el.title = label; el.setAttribute('aria-label', label);
    el.innerHTML = '<span class="lx-ico"><svg class="ic" aria-hidden="true" focusable="false"><use href="#' + icon + '"/></svg></span><span class="lx-ilabel">' + text + '</span>';
  }

  function decorate() {
    var done = marks();
    [].forEach.call(body.rows, function (tr) {
      var m = /renewTx\((\d+)\)/.exec(tr.innerHTML), row = tr.querySelector('.lx-rowact');
      var t = m && allTxs.find(function (x) { return String(x.id) === m[1]; });
      if (!t || !row) return;
      var d = daysUntilExpiry(t.expire_date), wa = formatWA(t.customer_wa), a = row.querySelector('a');
      iconButton(row.querySelector('button'), 'i-renew', 'Perpanjang', 'Perpanjang');
      var note = renewed(t) ? 'Sudah diperpanjang' : done[t.id] ? 'WA dibuka ' + dmy(done[t.id]) : '';
      if (renewed(t) || !wa || !(d >= -30)) { if (a) a.remove(); }
      else {
        if (!a) { a = document.createElement('a'); row.insertBefore(a, row.firstChild); }
        var when = d < 0 ? 'sudah berakhir pada ' + dmy(t.expire_date) : d === 0 ? 'berakhir hari ini' : 'akan berakhir ' + d + ' hari lagi (' + dmy(t.expire_date) + ')';
        a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Halo Kak ' + (t.customer_name || '') + ', langganan ' + (t.product_name || '') + ' Kakak ' + when + '. Mau diperpanjang? 😊');
        a.target = '_blank'; a.rel = 'noopener noreferrer'; a.dataset.remind = t.id;
        iconButton(a, 'i-bell', 'Ingatkan', 'Ingatkan lewat WhatsApp');
      }
      if (note) row.insertAdjacentHTML('beforebegin', '<small class="flx-note">' + note + '</small>');
    });
  }

  window.renderExpired = function () {
    latest = {};
    (allTxs || []).forEach(function (t) {
      var k = keyOf(t);
      if (!latest[k] || String(t.expire_date) > latest[k]) latest[k] = String(t.expire_date);
    });
    orig.apply(this, arguments);          // menghitung kartu ringkasan & mengurutkan semua langganan
    var full = expiredSortedCache || [];
    var found = full.filter(matches);
    bar.innerHTML = GROUPS.map(function (g) {
      return '<button type="button" data-flxexp="' + g[0] + '" class="' + (g[0] === active ? 'on' : '') + '" aria-pressed="' + (g[0] === active) + '">' +
        g[1] + ' (' + found.filter(function (t) { return inGroup(t, g); }).length + ')</button>';
    }).join('');
    var group = GROUPS.filter(function (g) { return g[0] === active; })[0];
    try {
      expiredSortedCache = found.filter(function (t) { return inGroup(t, group); });
      orig.apply(this, arguments);
      if (!expiredSortedCache.length) body.innerHTML = '<tr><td colspan="7"><div class="empty">' +
        (search.value.trim() ? 'Tidak ada yang cocok di kelompok ini. Coba ketuk “Semua”.' : 'Tidak ada langganan di kelompok ini.') + '</div></td></tr>';
    } finally {
      expiredSortedCache = full;
    }
    decorate();
  };

  search.addEventListener('input', function () { expiredPage = 1; window.renderExpired(); });
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('[data-flxexp]'), r = e.target.closest && e.target.closest('[data-remind]');
    if (g) { active = g.dataset.flxexp; expiredPage = 1; window.renderExpired(); }
    else if (r) {
      var done = marks(); done[r.dataset.remind] = today();
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (err) { /* abaikan */ }
      setTimeout(function () { window.renderExpired(); }, 400);   // beri waktu WhatsApp terbuka dulu
    }
  });
})();
