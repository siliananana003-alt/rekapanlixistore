/* LiXi txflex: pilih produk & durasi lebih fleksibel di form Catat Transaksi. Tidak mengubah app.js.
 * Pasang paling akhir:  <script defer src="txflex.js?v=1"></script>
 * Memakai global milik app: products, allTxs, updateExpire, calendarDaysBetween, esc. Tidak menulis ke database. */
(function () {
  'use strict';
  var PRESETS = [[7, '7 hari'], [14, '14 hari'], [30, '1 bulan'], [60, '2 bulan'], [90, '3 bulan'], [180, '6 bulan'], [365, '1 tahun']];
  function $(id) { return document.getElementById(id); }
  var name = $('fProductName'), dur = $('fDuration'), pack = $('fPackage'), start = $('fStart'), exp = $('fExpire'), form = $('txForm'), modal = $('modal');
  if (!name || !dur || !pack || !start || !exp || !form || !modal) return;

  var css = document.createElement('style');
  css.textContent = '.flx-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.flx-chip{min-height:44px;padding:6px 12px;border:2px solid var(--p3);border-radius:99px;background:var(--panel);color:var(--ink);font-family:inherit;font-size:12px;font-weight:800;cursor:pointer}' +
    '.flx-chip.on{background:var(--p);border-color:var(--p);color:#fff}.flx-chip.adj{border-style:dashed}' +
    '.flx-full{grid-column:1/-1}.flx-full[hidden]{display:none!important}' +
    '.flx-more{grid-column:1/-1;width:100%;min-height:44px;border:0;background:none;color:var(--ink);font-family:inherit;font-size:13px;font-weight:800;text-decoration:underline;cursor:pointer}' +
    '@media(max-width:480px){.inline-product-row{flex-wrap:wrap}.inline-product-row>:not(.btn){flex:1 1 100%;min-width:0}}';
  document.head.appendChild(css);

  /* 1) Produk favorit: sekali ketuk */
  var fav = document.createElement('div'); fav.className = 'flx-row';
  name.closest('.inline-product-row').insertAdjacentElement('afterend', fav);
  function renderFav() {
    var count = {};
    (products || []).forEach(function (p) { if (p.name) count[p.name] = 0; });
    (allTxs || []).forEach(function (t) { if (t.product_name in count) count[t.product_name]++; });
    fav.innerHTML = Object.keys(count).sort(function (a, b) { return count[b] - count[a] || a.localeCompare(b, 'id'); })
      .slice(0, 6).map(function (n) { return '<button type="button" class="flx-chip" data-prod="' + esc(n) + '">' + esc(n) + '</button>'; }).join('');
  }

  /* 2) Nama paket boleh diubah, durasi pindah ke bagian Pesanan */
  var packBox = pack.parentNode, durBox = dur.parentNode;
  packBox.style.display = ''; packBox.className = 'flx-full';
  pack.insertAdjacentHTML('beforebegin', '<label for="fPackage">Nama paket di catatan (boleh diubah)</label>');
  pack.placeholder = 'Contoh: 1 Bulan + bonus 3 hari';
  durBox.className = 'flx-full';
  packBox.parentNode.insertBefore(durBox, packBox);
  dur.insertAdjacentHTML('afterend', '<div class="flx-row" role="group" aria-label="Pilihan durasi cepat">' +
    PRESETS.map(function (p) { return '<button type="button" class="flx-chip" data-days="' + p[0] + '">' + p[1] + '</button>'; }).join('') +
    '</div><div class="flx-row" role="group" aria-label="Tambah atau kurangi hari">' +
    [[-1, '−1 hari'], [1, '+1 hari'], [3, '+3 hari'], [7, '+7 hari']].map(function (a) { return '<button type="button" class="flx-chip adj" data-add="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>');

  /* Yang jarang dipakai (nama paket & bonus hari) dilipat supaya form tidak panjang */
  packBox.appendChild(durBox.querySelector('[data-add]').parentNode);
  var more = document.createElement('button'); more.type = 'button'; more.className = 'flx-more';
  packBox.parentNode.insertBefore(more, packBox);
  function openMore(open) {
    packBox.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
    more.textContent = open ? 'Tutup pengaturan tambahan ▴' : 'Ubah nama paket atau tambah bonus hari ▾';
  }
  more.addEventListener('click', function () { openMore(packBox.hidden); });
  openMore(false);

  /* Pesan kesalahan digulir ke tengah layar supaya tidak terlewat saat menekan Simpan */
  var err = $('formError');
  if (err) new MutationObserver(function () {
    if (err.textContent) err.scrollIntoView({ block: 'center' });
  }).observe(err, { childList: true });

  function quickOpen() { var q = $('quickProductBox'); return q && q.style.display !== 'none'; }
  function mark() {
    [].forEach.call(form.querySelectorAll('[data-days]'), function (b) { b.classList.toggle('on', b.dataset.days === dur.value); });
    [].forEach.call(fav.children, function (b) { b.classList.toggle('on', b.dataset.prod === name.value); });
  }

  form.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.flx-chip');
    if (b && b.dataset.prod !== undefined) {
      name.value = b.dataset.prod;
      name.dispatchEvent(new Event('input', { bubbles: true }));
    } else if (b) {
      // Pilihan cepat: paket yang cocok ikut terpilih. Tombol +/-: hanya durasi, harga & paket tetap.
      var preset = b.dataset.days !== undefined;
      var days = preset ? +b.dataset.days : Math.max(1, (+dur.value || 0) + +b.dataset.add);
      dur.value = days;
      if (preset) dur.dispatchEvent(new Event('input', { bubbles: true }));
      updateExpire();
      if (quickOpen()) $('qProductDuration').value = days;
    }
    setTimeout(mark, 0);
  });
  form.addEventListener('input', function () { setTimeout(mark, 0); });

  /* 3) Ganti tanggal mulai tidak lagi mengembalikan durasi & harga ke bawaan paket */
  start.onchange = function () { updateExpire(); };
  /* 4) Pilih tanggal expired langsung: durasi ikut dihitung */
  exp.addEventListener('change', function () {
    var d = calendarDaysBetween(start.value, exp.value);
    if (d > 0) { dur.value = d; if (quickOpen()) $('qProductDuration').value = d; mark(); }
  });

  new MutationObserver(function () {
    if (modal.style.display !== 'flex') return;
    renderFav(); mark();
    var chosen = (products || []).filter(function (p) { return String(p.id) === String($('fProduct').value); })[0];
    openMore(!!(chosen && pack.value && pack.value !== chosen.package));   // nama khusus tetap terlihat saat diedit
  }).observe(modal, { attributes: true, attributeFilter: ['style'] });
})();
