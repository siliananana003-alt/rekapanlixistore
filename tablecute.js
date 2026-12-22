/* LiXi tablecute — tahap 2: tabel Transaksi & Pelanggan (disusun ulang).
 * Hanya mengubah tampilan baris yang sudah dirender, tidak menyentuh database.
 * Pasang SETELAH customers.js dan SEBELUM tablecute3.js. Gaya ada di extras.css bagian TAHAP 2.
 * Berisi: avatar hewan, ikon tong sampah, pil profit, sisa hari, tingkat pelanggan, tombol aksi ikon. */
(function () {
  'use strict';

  // Urutan SAMA dengan tablecute3.js supaya avatar pelanggan sama di semua tabel
  var AVATARS = ['i-bunny', 'av-cat', 'av-bear', 'av-fox', 'av-panda', 'av-chick', 'av-dog', 'av-hamster'];

  var FACE = '<g stroke="none" fill="#6b4a5a"><circle cx="12" cy="17" r="1.5"/><circle cx="20" cy="17" r="1.5"/>' +
    '<g fill="#ff9fbd" opacity=".6"><ellipse cx="9.5" cy="20.5" rx="2" ry="1.2"/><ellipse cx="22.5" cy="20.5" rx="2" ry="1.2"/></g></g>' +
    '<path d="M14.6 20q1.4 1.7 2.8 0" fill="none"/>';
  function sym(id, body) {
    return '<symbol id="' + id + '" viewBox="0 0 32 32"><g stroke="#9a7384" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">' + body + '</g></symbol>';
  }
  function circle(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>'; }
  function head(fill) { return '<ellipse cx="16" cy="18" rx="12" ry="11" fill="' + fill + '"/>'; }
  function ears(fill) { return '<path d="M5 15L6 3.5L14 8ZM27 15L26 3.5L18 8Z" fill="' + fill + '"/>'; }

  var SPRITE = [
    sym('av-cat', ears('#ffe0c2') + head('#ffe0c2') + FACE),
    sym('av-bear', circle(7, 9, 4.5, '#e8c9ae') + circle(25, 9, 4.5, '#e8c9ae') + head('#e8c9ae') + FACE),
    sym('av-fox', ears('#ffbe98') + head('#ffbe98') + '<path d="M7 24Q16 14 25 24Q16 33 7 24Z" fill="#fff8fb" stroke="none"/>' + FACE),
    sym('av-panda', circle(7, 9, 4.5, '#8d7682') + circle(25, 9, 4.5, '#8d7682') + head('#fff8fb') +
      '<g stroke="none" fill="#e4d6ff"><ellipse cx="12" cy="17" rx="3.2" ry="3.8"/><ellipse cx="20" cy="17" rx="3.2" ry="3.8"/></g>' + FACE),
    sym('av-chick', '<path d="M16 8Q13 2 17 3Q16 5 19 5Q18 7 16 8Z" fill="#fff0a8"/>' + head('#fff0a8') + FACE),
    sym('av-dog', head('#fff1e0') + '<path d="M8 8Q1 9 2.5 19Q6 22 8.5 14ZM24 8Q31 9 29.5 19Q26 22 23.5 14Z" fill="#d9b193"/>' + FACE),
    sym('av-hamster', circle(8, 9, 4, '#ffc3d5') + circle(24, 9, 4, '#ffc3d5') + head('#ffe6c7') + FACE),
    sym('i-trash', '<path d="M12 7V4.5H20V7" fill="none"/><path d="M7 10H25L23.5 26Q23 29 20 29H12Q9 29 8.5 26Z" fill="#ffc3d5"/>' +
      '<rect x="4.5" y="7" width="23" height="4" rx="2" fill="#e4d6ff"/>' + FACE)
  ].join('');

  var ACTIONS = [[/hapus/i, 'i-trash', 'Hapus'], [/perpanjang/i, 'i-renew', 'Perpanjang'], [/lihat/i, 'i-search', 'Lihat trx'], [/edit/i, 'i-pencil', 'Edit']];

  function byId(id) { return document.getElementById(id); }
  function ic(id) { return '<svg class="ic" aria-hidden="true" focusable="false"><use href="#' + id + '"/></svg>'; }
  function digits(s) { return String(s || '').replace(/\D/g, ''); }

  function addAvatar(cell, key) {
    if (!cell || !key || cell.querySelector('.lx-av')) return;
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var av = document.createElement('span');
    av.className = 'lx-av'; av.setAttribute('aria-hidden', 'true');
    av.innerHTML = ic(AVATARS[h % AVATARS.length]);
    cell.insertBefore(av, cell.firstChild);
    cell.classList.add('lx-has-av');
  }

  function iconify(cell) {
    [].forEach.call(cell.querySelectorAll('button:not(.lx-ibtn)'), function (btn) {
      var text = btn.textContent.trim();
      for (var i = 0; i < ACTIONS.length; i++) {
        var a = ACTIONS[i];
        if (!a[0].test(text)) continue;
        var label = btn.getAttribute('aria-label') || a[2];
        btn.classList.add('lx-ibtn');
        if (a[1] === 'i-trash') btn.classList.add('lx-ibtn-del');
        btn.title = label; btn.setAttribute('aria-label', label);
        btn.innerHTML = '<span class="lx-ico">' + ic(a[1]) + '</span><span class="lx-ilabel">' + a[2] + '</span>';
        return;
      }
    });
  }

  function enhanceTx() {
    var body = byId('txTable');
    if (!body) return;
    [].forEach.call(body.rows, function (tr) {
      var td = tr.cells;
      if (td.length < 10) return;   // baris kosong
      var m = /editTx\((\d+)\)/.exec(tr.innerHTML);
      var t = m && (allTxs || []).find(function (x) { return String(x.id) === m[1]; });
      var nm = td[1].querySelector('b');
      addAvatar(td[1], digits(t && t.customer_wa) || (nm ? nm.textContent.trim().toLowerCase() : ''));

      if (!td[6].querySelector('.lx-profit')) {
        var pill = document.createElement('span');
        var neg = t && Number(t.price) < Number(t.cost);
        pill.className = 'lx-profit' + (neg ? ' lx-neg' : '');
        pill.textContent = td[6].textContent.trim();
        pill.insertAdjacentHTML('afterbegin', ic('i-boba'));
        td[6].textContent = '';
        td[6].appendChild(pill);
        td[6].classList.add('lx-has-pill');
      }

      // sisa hari hanya untuk yang masih berjalan atau baru lewat paling lama 30 hari
      var d = t ? daysUntilExpiry(t.expire_date) : NaN;
      if (isFinite(d) && d >= -30 && !td[7].querySelector('.lx-left')) {
        var left = document.createElement('small');
        left.className = 'lx-left' + (d < 0 ? ' is-late' : d <= 3 ? ' is-soon' : '');
        left.textContent = remainingDuration(t.expire_date);
        td[7].appendChild(left);
      }

      var bd = td[8].querySelector('.badge');
      if (bd && !bd.classList.contains('lx-has-ic')) {
        var icon = bd.classList.contains('bactive') ? 'i-sun' : bd.classList.contains('bsoon') ? 'i-bell' : 'i-ghost';
        bd.insertAdjacentHTML('afterbegin', ic(icon));
        bd.classList.add('lx-has-ic');
      }
      iconify(td[9]);
    });
  }

  function enhanceCustomers() {
    var body = byId('customerTable');
    if (!body) return;
    [].forEach.call(body.rows, function (tr) {
      var td = tr.cells;
      if (td.length < 6) return;
      var name = td[0].querySelector('.customer-name');
      var wa = digits(td[1].firstChild && td[1].firstChild.nodeValue);
      addAvatar(td[0], wa || (name ? name.textContent.trim().toLowerCase() : ''));

      // Tingkat mengikuti aturan app: repeat mulai 2 pembelian, VIP mulai 5
      if (name && !name.querySelector('.lx-tier')) {
        var n = parseInt(td[2].textContent, 10) || 0;
        var tier = n >= 5 ? [3, 'i-crown', 'VIP'] : n >= 2 ? [2, 'i-sparkle', 'Repeat'] : [1, 'i-sparkle', 'Baru'];
        name.insertAdjacentHTML('beforeend', '<span class="lx-tier lx-tier-' + tier[0] + '">' + ic(tier[1]) + tier[2] + '</span>');
      }
      iconify(td[5]);
    });
  }

  // Transaksi Terbaru di Dashboard: avatar, pil untung, dan ikon status
  function enhanceRecent() {
    var body = byId('recent');
    if (!body) return;
    [].forEach.call(body.rows, function (tr, i) {
      var td = tr.cells, t = (txs || [])[i];
      if (td.length < 5 || !t) return;
      addAvatar(td[1], digits(t.customer_wa) || String(t.customer_name || '?').trim().toLowerCase());
      if (!td[3].querySelector('.lx-profit')) {
        var neg = Number(t.price) < Number(t.cost);
        td[3].innerHTML = '<span class="lx-profit' + (neg ? ' lx-neg' : '') + '">' + ic('i-boba') + td[3].textContent + '</span>';
      }
      var bd = td[4].querySelector('.badge');
      if (bd && !bd.querySelector('.ic')) bd.insertAdjacentHTML('afterbegin', ic(bd.classList.contains('bactive') ? 'i-sun' : bd.classList.contains('bsoon') ? 'i-bell' : 'i-ghost'));
    });
  }

  function wrap(name, fn) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var r = orig.apply(this, arguments);
      try { fn(); } catch (e) { console.warn('Tampilan tabel (' + name + ') gagal dipercantik:', e); }
      return r;
    };
  }

  document.body.insertAdjacentHTML('beforeend', '<svg id="lxTableSprite" width="0" height="0" style="position:absolute" aria-hidden="true">' + SPRITE + '</svg>');
  wrap('renderDash', enhanceRecent);
  wrap('renderTx', enhanceTx);
  wrap('renderCustomers', enhanceCustomers);
})();
