/* LiXi dashnew — kartu dashboard "Pelanggan Baru Bulan Ini". Tidak mengubah app.js.
 * Pasang SETELAH trend12.js dan SEBELUM dashboard2.js:
 *   <script defer src="dashnew.js?v=1"></script>
 *
 * Definisi: pelanggan yang pembelian PERTAMA-nya jatuh di bulan yang dipilih di filter global.
 * Sumber tanggal pembelian pertama: transaksi yang masih ada + profil pelanggan permanen
 * (first_purchase_date), diambil yang paling awal, sehingga pelanggan lama tidak salah dihitung
 * baru setelah transaksinya dibersihkan lewat Sapu Bersih.
 * Elemen kartu tetap memakai id "dRepeatCust" karena app.js (renderDash) dan polish.js masih merujuknya.
 * Memakai global milik app: allTxs, customerProfiles, customerProfilesLoaded, formatWA, monthKeyFromInput. */
(function () {
  'use strict';

  // Kunci pelanggan: nomor WA; bila kosong, pakai nama. Dipakai oleh kedua kartu supaya hitungannya selaras.
  function keyOf(waRaw, name) {
    var n = String(name || '').trim().toLowerCase();
    return formatWA(waRaw) || (n ? 'nama:' + n : '');
  }

  function countCustomers() {
    var month = monthKeyFromInput(), first = {}, active = {};
    function note(key, dateRaw) {
      var d = String(dateRaw || '').slice(0, 10);
      if (!key || !d) return;
      if (!first[key] || d < first[key]) first[key] = d;
    }
    (allTxs || []).forEach(function (t) {
      var k = keyOf(t.customer_wa, t.customer_name);
      note(k, t.transaction_date);
      if (k && String(t.transaction_date || '').slice(0, 7) === month) active[k] = true;
    });
    if (customerProfilesLoaded) (customerProfiles || []).forEach(function (p) {
      var k = keyOf(p.customer_wa, p.customer_name);
      note(k, p.first_purchase_date);
      // transaksi bulan lama bisa sudah disapu, profil masih menyimpan tanggalnya
      [p.first_purchase_date, p.last_purchase_date].forEach(function (d) {
        if (k && String(d || '').slice(0, 7) === month) active[k] = true;
      });
    });
    var baru = Object.keys(active).filter(function (k) { return String(first[k] || '').slice(0, 7) === month; }).length;
    return { total: Object.keys(active).length, baru: baru };
  }

  var orig = window.renderDash;
  if (typeof orig !== 'function') return;
  window.renderDash = function () {
    var r = orig.apply(this, arguments);
    try {
      var c = countCustomers();
      var el = document.getElementById('dRepeatCust'), all = document.getElementById('dCustTotal');
      if (el) el.textContent = c.baru + ' Orang';
      if (all) all.textContent = c.total + ' Orang';
    } catch (e) { console.warn('Kartu pelanggan baru gagal diisi:', e); }
    return r;
  };
})();
