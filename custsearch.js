/* LiXi custsearch — pencarian pelanggan yang mudah di form Catat Transaksi. Tidak mengubah database.
 * Pasang SETELAH txdate.js:  <script defer src="custsearch.js?v=1"></script>
 *
 * - Kolom Nama dan kolom No. WhatsApp sama-sama memberi saran langsung saat mengetik.
 * - Bisa mencari dengan nama (sebagian, urutan kata bebas) atau nomor (08…, 62…, +62…, atau 4 digit terakhir).
 * - Tiap saran menampilkan nama, nomor, status expired terakhir, jumlah pembelian, dan produk terakhir.
 * - Memilih saran mengisi nama dan nomor sekaligus. Papan ketik: panah atas/bawah, Enter memilih saran
 *   yang disorot (tanpa menyorot, Enter tetap menyimpan form seperti biasa), Esc menutup saran.
 * - Bila nomor yang diketik sudah terdaftar atas nama lain, muncul catatan kecil dengan tombol "Pakai nama ini".
 * - window.lxMatchCustomer(q, item) juga dipakai daftar pilihan (bottom-sheet) di HP agar pencarian nomornya sama.
 * Memakai global milik app: allTxs, customerProfiles, customerProfilesLoaded, formatWA, editId, today. */
(function () {
  'use strict';

  var MAX = 8;
  var instances = [];
  var cache = { list: null, tx: null, pr: null, n: -1 };

  function byId(id) { return document.getElementById(id); }
  function digits(s) { return String(s == null ? '' : s).replace(/\D/g, ''); }
  function lower(s) { return String(s == null ? '' : s).toLocaleLowerCase('id'); }
  function waKey(w) { return typeof formatWA === 'function' ? formatWA(w) : digits(w); }
  function isNumLike(s) { return /^[\d\s+\-().]+$/.test(s); }

  /* ---------- Pencocokan ---------- */
  // Kueri yang hanya berisi angka dan pemisah dianggap satu nomor; selain itu dipecah per kata.
  function parse(q) {
    q = String(q == null ? '' : q).trim();
    var out = { raw: q, low: lower(q), tokens: [] };
    if (!q) return out;
    out.tokens = isNumLike(q) ? [q] : q.split(/\s+/).filter(Boolean);
    return out;
  }
  // Nomor yang diketik -> deretan digit untuk dicari di nomor tersimpan (08xx dibaca sebagai 628xx).
  function probe(tok) {
    var d = digits(tok);
    if (d.length < 3) return '';
    if (d.indexOf('00') === 0) d = d.slice(2);
    if (d.charAt(0) === '0') d = '62' + d.slice(1);
    return d;
  }
  function tokenScore(tok, c) {
    var best = 0, p = isNumLike(tok) ? probe(tok) : '';
    if (p) {
      if (c.wd) {
        var i = c.wd.indexOf(p);
        if (i === 0) best = 4;
        else if (i > 0) best = (i + p.length === c.wd.length) ? 3 : 2;
      }
      return best;
    }
    var t = lower(tok).trim();
    if (!t) return 0;
    var j = c.nl.indexOf(t);
    if (j === 0) return 4;
    if (j > 0) return c.nl.charAt(j - 1) === ' ' ? 3 : 1;
    return 0;
  }
  function scoreItem(P, c) {
    var total = 0;
    for (var k = 0; k < P.tokens.length; k++) {
      var s = tokenScore(P.tokens[k], c);
      if (!s) return 0;
      total += s;
    }
    return total;
  }
  // Dipakai daftar pilihan bottom-sheet di app.js: >0 berarti cocok. Item tanpa properti wa (mis. produk) dicocokkan biasa.
  window.lxMatchCustomer = function (q, item) {
    var P = parse(q);
    if (!P.tokens.length) return 1;
    if (!item) return 0;
    if (!Object.prototype.hasOwnProperty.call(item, 'wa')) {
      return (lower(item.name) + ' ' + lower(item.sub)).indexOf(P.low) > -1 ? 1 : 0;
    }
    return scoreItem(P, { nl: lower(item.name), wd: waKey(item.wa) });
  };

  /* ---------- Daftar pelanggan (profil permanen + transaksi), di-cache ---------- */
  function directory() {
    var tx = (typeof allTxs !== 'undefined' && allTxs) || [];
    var pr = (typeof customerProfilesLoaded !== 'undefined' && customerProfilesLoaded &&
      typeof customerProfiles !== 'undefined' && customerProfiles) || [];
    if (cache.list && cache.tx === tx && cache.pr === pr && cache.n === tx.length) return cache.list;
    var map = {}, list = [];
    function entry(name, wa) {
      name = String(name || '').trim();
      var key = waKey(wa) || (name ? 'n:' + lower(name) : '');
      if (!key) return null;
      var c = map[key];
      if (!c) {
        c = map[key] = { key: key, name: name, wa: wa || '', nl: lower(name), wd: waKey(wa), count: 0,
          lastDate: '', lastProduct: '', lastPackage: '', lastExpire: '', fromProfile: false };
        list.push(c);
      } else {
        if (!c.name && name) { c.name = name; c.nl = lower(name); }
        if (!c.wa && wa) { c.wa = wa; c.wd = waKey(wa); }
      }
      return c;
    }
    pr.forEach(function (p) {
      var c = entry(p.customer_name, p.customer_wa);
      if (!c) return;
      c.fromProfile = true;
      c.count = Number(p.purchase_count) || 0;
      c.lastDate = String(p.last_purchase_date || '').slice(0, 10);
      c.lastProduct = p.last_product || ''; c.lastPackage = p.last_package || ''; c.lastExpire = p.last_expire_date || '';
    });
    tx.forEach(function (t) {
      var c = entry(t.customer_name, t.customer_wa);
      if (!c) return;
      if (!c.fromProfile) c.count++;
      var d = String(t.transaction_date || '').slice(0, 10);
      if (d && d > c.lastDate) {
        c.lastDate = d; c.lastProduct = t.product_name || ''; c.lastPackage = t.package || ''; c.lastExpire = t.expire_date || '';
      }
    });
    cache = { list: list, tx: tx, pr: pr, n: tx.length };
    return list;
  }
  function search(q) {
    var P = parse(q), res = [];
    if (!P.tokens.length) return res;
    directory().forEach(function (c) { var s = scoreItem(P, c); if (s > 0) res.push({ c: c, s: s }); });
    res.sort(function (a, b) {
      return b.s - a.s || String(b.c.lastDate).localeCompare(String(a.c.lastDate)) || a.c.name.localeCompare(b.c.name, 'id');
    });
    return res;
  }

  /* ---------- Tampilan teks ---------- */
  function pretty(wa) {
    var d = waKey(wa);
    if (!d) return String(wa || '');
    if (d.indexOf('62') === 0) d = '0' + d.slice(2);
    return d.replace(/^(\d{4})(\d{4})(\d+)$/, '$1 $2 $3');
  }
  function dshort(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '';
  }
  function subline(c) {
    var parts = [pretty(c.wa)].filter(Boolean);
    if (c.lastExpire) {
      var ds = dshort(c.lastExpire), t = typeof today === 'function' ? today() : '';
      if (ds) parts.push((t && String(c.lastExpire).slice(0, 10) < t ? 'expired ' : 'aktif s/d ') + ds);
    }
    if (c.count) parts.push(c.count + '× beli');
    var prod = [c.lastProduct, c.lastPackage].filter(Boolean).join(' ');
    if (prod) parts.push(prod);
    return parts.join(' · ');
  }
  function highlight(el, text, tokens) {
    var tl = lower(text), ranges = [];
    if (tl.length === text.length) {
      tokens.forEach(function (tok) {
        if (isNumLike(tok) && digits(tok).length >= 3) return;
        var t = lower(tok).trim(), i = t ? tl.indexOf(t) : -1;
        if (i >= 0) ranges.push([i, i + t.length]);
      });
    }
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]); else merged.push(r.slice());
    });
    var pos = 0;
    merged.forEach(function (r) {
      if (r[0] > pos) el.appendChild(document.createTextNode(text.slice(pos, r[0])));
      var m = document.createElement('mark'); m.textContent = text.slice(r[0], r[1]); el.appendChild(m);
      pos = r[1];
    });
    if (pos < text.length) el.appendChild(document.createTextNode(text.slice(pos)));
  }

  /* ---------- Mengisi form ---------- */
  var live = null;
  function say(msg) {
    if (!live) {
      live = document.createElement('div');
      live.className = 'lx-cs-sr'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
      document.body.appendChild(live);
    }
    live.textContent = msg;
  }
  function closeAll() { instances.forEach(function (i) { i.close(); }); }
  function pick(c) {
    var nm = byId('fCustName'), wa = byId('fCustWA');
    if (!nm || !wa) return;
    nm.value = c.name;          // sengaja tanpa peristiwa 'input': autofill bawaan app bisa menimpa nomor bila ada nama kembar
    wa.value = c.wa || '';
    closeAll();
    hideNote();
    say(c.name + ' dipilih');
    var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var next = byId('fProductName');
    if (fine && next) next.focus();
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }

  /* ---------- Catatan "nomor sudah terdaftar" ---------- */
  var note = null;
  function ensureNote() {
    if (note) return note;
    var wa = byId('fCustWA');
    if (!wa || !wa.parentNode) return null;
    note = document.createElement('div');
    note.id = 'lxCustMatch'; note.className = 'lx-cs-note'; note.hidden = true; note.setAttribute('role', 'status');
    wa.parentNode.appendChild(note);
    return note;
  }
  function hideNote() { if (note) note.hidden = true; }
  function checkNote() {
    var wa = byId('fCustWA'), nm = byId('fCustName');
    if (!wa || !nm) return;
    var box = ensureNote(); if (!box) return;
    var key = waKey(wa.value), hit = null;
    if (typeof editId !== 'undefined' && editId) key = '';
    if (key && /^62\d{8,13}$/.test(key)) {
      var list = directory();
      for (var i = 0; i < list.length; i++) { if (list[i].wd === key) { hit = list[i]; break; } }
    }
    if (!hit || (hit.nl && lower(nm.value).trim() === hit.nl)) { box.hidden = true; return; }
    box.textContent = '';
    var msg = document.createElement('span');
    msg.appendChild(document.createTextNode(nm.value.trim() ? 'Nomor ini terdaftar atas nama ' : 'Pelanggan lama: '));
    var b = document.createElement('b'); b.textContent = hit.name; msg.appendChild(b);
    if (hit.count) msg.appendChild(document.createTextNode(' (' + hit.count + '× beli)'));
    msg.appendChild(document.createTextNode('.'));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn light'; btn.textContent = nm.value.trim() ? 'Pakai nama ini' : 'Isi nama';
    btn.addEventListener('click', function () { nm.value = hit.name; box.hidden = true; });
    box.appendChild(msg); box.appendChild(btn);
    box.hidden = false;
  }

  /* ---------- Komponen saran untuk satu kolom ---------- */
  function attach(input) {
    if (!input || input.dataset.lxCs) return;
    input.dataset.lxCs = '1';
    var anchor = input.closest('.pk-wrap') || input, cell = anchor.parentNode;
    if (window.getComputedStyle(cell).position === 'static') cell.style.position = 'relative';
    var list = document.createElement('div');
    list.className = 'lx-cs'; list.id = input.id + 'Suggest'; list.hidden = true;
    list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Saran pelanggan');
    cell.appendChild(list);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', list.id);
    var rows = [], act = -1;

    function close() {
      list.hidden = true; act = -1;
      input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
    }
    function open() {
      list.style.top = (anchor.offsetTop + anchor.offsetHeight + 4) + 'px';
      list.hidden = false; input.setAttribute('aria-expanded', 'true');
      if (typeof list.scrollIntoView === 'function') list.scrollIntoView({ block: 'nearest' });
    }
    function setActive(i) {
      act = i;
      rows.forEach(function (r, k) { r.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      if (rows[i]) {
        input.setAttribute('aria-activedescendant', rows[i].id);
        if (typeof rows[i].scrollIntoView === 'function') rows[i].scrollIntoView({ block: 'nearest' });
      }
    }
    function render() {
      var q = input.value, P = parse(q);
      if (!P.tokens.length || (isNumLike(q.trim()) && digits(q).length < 3)) { close(); return; }
      var res = search(q);
      list.textContent = ''; rows = []; act = -1;
      input.removeAttribute('aria-activedescendant');
      if (!res.length) {
        var e = document.createElement('div');
        e.className = 'lx-cs-empty';
        e.textContent = isNumLike(q.trim()) ? 'Nomor ini belum terdaftar. Lanjut isi untuk pelanggan baru.' : 'Belum ada yang cocok. Lanjut isi untuk pelanggan baru.';
        list.appendChild(e); say('Tidak ada saran'); open(); return;
      }
      res.slice(0, MAX).forEach(function (r, i) {
        var c = r.c, row = document.createElement('div');
        row.className = 'lx-cs-row'; row.id = list.id + '-' + i; row.setAttribute('role', 'option'); row.setAttribute('aria-selected', 'false');
        row._c = c;
        var av = document.createElement('span'); av.className = 'lx-cs-av'; av.textContent = (c.name.charAt(0) || '?').toUpperCase();
        var tx = document.createElement('span'); tx.className = 'lx-cs-tx';
        var nm = document.createElement('b'); highlight(nm, c.name || '(tanpa nama)', P.tokens);
        var sm = document.createElement('small'); sm.textContent = subline(c);
        tx.appendChild(nm); tx.appendChild(sm); row.appendChild(av); row.appendChild(tx);
        list.appendChild(row); rows.push(row);
      });
      if (res.length > MAX) {
        var more = document.createElement('div');
        more.className = 'lx-cs-more'; more.textContent = (res.length - MAX) + ' lainnya. Ketik lebih lengkap untuk mempersempit.';
        list.appendChild(more);
      }
      list.scrollTop = 0;
      say(res.length + ' saran pelanggan');
      open();
    }

    input.addEventListener('input', function (e) {
      checkNote();
      // hanya ketikan pengguna; peristiwa buatan skrip (mis. dari daftar pilihan HP) tidak membuka saran
      if (e.isTrusted === true || (typeof InputEvent !== 'undefined' && e instanceof InputEvent)) render();
    });
    input.addEventListener('keydown', function (e) {
      var isOpen = !list.hidden;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!isOpen) { if (!input.value.trim()) return; render(); isOpen = !list.hidden; }
        if (!isOpen || !rows.length) return;
        e.preventDefault();
        var n = rows.length;
        setActive(e.key === 'ArrowDown' ? (act + 1) % n : (act <= 0 ? n - 1 : act - 1));
      } else if (e.key === 'Enter') {
        if (isOpen && act >= 0 && rows[act]) { e.preventDefault(); pick(rows[act]._c); }
      } else if (e.key === 'Escape') {
        if (isOpen) { e.preventDefault(); e.stopPropagation(); close(); }
      } else if (e.key === 'Tab') {
        close();
      }
    });
    input.addEventListener('blur', function () { setTimeout(close, 150); });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });   // fokus tetap di kolom
    list.addEventListener('click', function (e) {
      var r = e.target.closest && e.target.closest('.lx-cs-row');
      if (r && r._c) pick(r._c);
    });
    instances.push({ close: close, input: input });
  }

  function init() {
    var nm = byId('fCustName'), wa = byId('fCustWA');
    if (!nm || !wa) return;
    // daftar bawaan browser hanya mencari nama; digantikan saran di atas
    nm.removeAttribute('list');
    if (window.MutationObserver) {
      new MutationObserver(function () { if (nm.hasAttribute('list')) nm.removeAttribute('list'); })
        .observe(nm, { attributes: true, attributeFilter: ['list'] });
    }
    attach(nm); attach(wa);
    var form = byId('txForm');
    if (form) {
      form.addEventListener('focusin', function () { checkNote(); });
      form.addEventListener('click', function () { setTimeout(checkNote, 0); });
    }
    var modal = byId('modal');
    if (modal && window.MutationObserver) {
      new MutationObserver(function () { closeAll(); checkNote(); }).observe(modal, { attributes: true, attributeFilter: ['style'] });
    }
  }
  window.lxCustSearch = { search: search, directory: directory };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
