/* LiXi custflex: halaman Pelanggan lebih mudah (kelompok, cari nomor 08…, Order lagi, Ingatkan). Tidak mengubah app.js.
 * Pasang paling akhir:  <script defer src="custflex.js?v=1"></script>
 * Memakai global milik app: customerDirectoryCache, customerPage, renderCustomers, allTxs, products, formatWA,
 * localDateString, openTx, syncProduct. Hanya membaca data. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var body = $('customerTable'), search = $('customerSearch'), orig = window.renderCustomers;
  if (!body || !search || typeof orig !== 'function') return;
  var active = 'all', due = {};
  var GROUPS = [
    ['all', 'Semua', function () { return true; }],
    ['due', 'Perlu diingatkan', function (c) { return !!due[c.wa]; }],
    ['vip', 'VIP', function (c) { return c.count >= 5; }],
    ['repeat', 'Repeat', function (c) { return c.count >= 2 && c.count < 5; }],
    ['new', 'Baru', function (c) { return c.count === 1; }],
    ['idle', 'Lama tidak beli', function (c) { return c.last && String(c.last).slice(0, 10) < daysFromToday(-60); }]
  ];
  function daysFromToday(n) { var d = new Date(); d.setDate(d.getDate() + n); return localDateString(d); }

  var css = document.createElement('style');
  css.textContent = '.flx-groups{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}' +
    '.flx-groups button{min-height:44px;padding:6px 14px;border:2px solid var(--p3);border-radius:99px;background:var(--panel);color:var(--ink);font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}' +
    '.flx-groups button.on{background:var(--p);border-color:var(--p);color:#fff}' +
    '.flx-cact{display:contents}#customerTable a.lx-ibtn{text-decoration:none}' +
    // HP & tablet: ikon di atas, nama kecil di bawah, semua tombol muat dalam satu baris
    '@media(max-width:899px){#customerTable td:nth-child(6){gap:5px!important}' +
    '#customerTable td:nth-child(6) .btn.lx-ibtn{flex:1 1 0!important;min-width:0;max-width:64px;min-height:52px!important;flex-direction:column;gap:2px;padding:5px 2px!important;font-size:10px!important;border-radius:18px}}';
  document.head.appendChild(css);
  var bar = document.createElement('div'); bar.className = 'flx-groups';
  body.closest('.tablewrap').insertAdjacentElement('beforebegin', bar);
  search.placeholder = '🔎 Cari nama atau nomor (08…)';

  // Langganan yang berakhir dalam 3 hari, atau lewat maksimal 30 hari, dan belum diperpanjang
  function findDue() {
    var latest = {}, from = daysFromToday(-30), to = daysFromToday(3);
    (allTxs || []).forEach(function (t) {
      var wa = formatWA(t.customer_wa), key = wa + '|' + t.product_name;
      if (wa && (!latest[key] || String(t.expire_date) > String(latest[key].expire_date))) latest[key] = t;
    });
    due = {};
    Object.keys(latest).forEach(function (key) {
      var t = latest[key], e = String(t.expire_date).slice(0, 10), wa = key.split('|')[0];
      if (e >= from && e <= to && (!due[wa] || e < due[wa].expire_date)) due[wa] = t;
    });
  }

  function iconButton(el, icon, text, label) {
    el.className = 'btn light lx-ibtn';
    el.title = label; el.setAttribute('aria-label', label);
    el.innerHTML = '<span class="lx-ico"><svg class="ic" aria-hidden="true" focusable="false"><use href="#' + icon + '"/></svg></span><span class="lx-ilabel">' + text + '</span>';
  }

  function addActions() {
    [].forEach.call(body.rows, function (tr) {
      var td = tr.cells;
      if (td.length < 6 || td[5].querySelector('.flx-cact')) return;
      var wa = ((td[1].firstChild && td[1].firstChild.nodeValue) || '').trim();
      if (!/^\d+$/.test(wa)) return;
      var box = document.createElement('div'); box.className = 'flx-cact';
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.again = wa;
      iconButton(b, 'i-boba', 'Order', 'Order lagi');
      box.appendChild(b);
      var t = due[wa];
      if (t) {
        var a = document.createElement('a'), end = String(t.expire_date).slice(0, 10);
        var when = new Date(end + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
        iconButton(a, 'i-bell', 'Ingatkan', 'Ingatkan lewat WhatsApp'); a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Halo Kak ' + (t.customer_name || '') + ', langganan ' + t.product_name +
          (end < daysFromToday(0) ? ' sudah berakhir pada ' : ' akan berakhir pada ') + when + '. Mau diperpanjang? 😊');
        box.appendChild(a);
      }
      td[5].appendChild(box);
    });
  }

  window.renderCustomers = function () {
    findDue();
    // Nomor yang diketik 08… atau +62… dicocokkan dengan format simpanan 62…
    var typed = search.value, from = search.selectionStart, to = search.selectionEnd, swapped = false;
    if (/^\s*(\+62|0)[\d\s-]*$/.test(typed)) {
      var digits = typed.replace(/\D/g, '');
      search.value = digits.charAt(0) === '0' ? '62' + digits.slice(1) : digits;
      swapped = true;
    }
    try {
      orig.apply(this, arguments);
      var full = customerDirectoryCache;
      if (!full) return;
      var all = Array.from(full.values());
      bar.innerHTML = GROUPS.map(function (g) {
        return '<button type="button" data-flxgroup="' + g[0] + '" class="' + (g[0] === active ? 'on' : '') + '" aria-pressed="' + (g[0] === active) + '">' +
          g[1] + ' (' + all.filter(g[2]).length + ')</button>';
      }).join('');
      if (active !== 'all') {
        var stats = ['cTotal', 'cLoyal', 'cTrx', 'cAvg'].map(function (id) { return [$(id), $(id).textContent]; });
        var test = GROUPS.filter(function (g) { return g[0] === active; })[0][2];
        try {
          customerDirectoryCache = new Map(Array.from(full).filter(function (e) { return test(e[1]); }));
          orig.apply(this, arguments);
          if (!customerDirectoryCache.size) body.innerHTML = '<tr><td colspan="6"><div class="empty">Belum ada pelanggan di kelompok ini.</div></td></tr>';
        } finally {
          customerDirectoryCache = full;
          stats.forEach(function (s) { s[0].textContent = s[1]; });   // ringkasan atas tetap untuk semua pelanggan
        }
      }
      addActions();
    } finally {
      if (swapped) { search.value = typed; if (document.activeElement === search) search.setSelectionRange(from, to); }
    }
  };

  // Buka form transaksi dengan data pelanggan dan pesanan terakhirnya
  function orderAgain(wa) {
    var mine = (allTxs || []).filter(function (t) { return formatWA(t.customer_wa) === wa; })
      .sort(function (a, b) { return String(b.transaction_date).localeCompare(String(a.transaction_date)); });
    var info = customerDirectoryCache && customerDirectoryCache.get(wa), last = mine[0];
    openTx();
    var chips = $('quickCustChips'); if (chips) chips.style.display = 'none';
    $('fCustName').value = (info && info.name) || (last && last.customer_name) || '';
    $('fCustWA').value = wa;
    var p = last && products.find(function (x) { return String(x.id) === String(last.product_id); });
    if (!p) return;
    $('fProductName').value = p.name;
    $('fProductName').dispatchEvent(new Event('input', { bubbles: true }));
    $('fProduct').value = String(p.id);
    syncProduct();
    $('fProduct').dispatchEvent(new Event('change', { bubbles: true }));
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('[data-flxgroup]'), a = e.target.closest && e.target.closest('[data-again]');
    if (g) { active = g.dataset.flxgroup; customerPage = 1; window.renderCustomers(); }
    else if (a) orderAgain(a.dataset.again);
  });
})();
