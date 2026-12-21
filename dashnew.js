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

  function newCustomersThisMonth() {
    var key = monthKeyFromInput(), first = {};
    function note(waRaw, dateRaw) {
      var wa = formatWA(waRaw), d = String(dateRaw || '').slice(0, 10);
      if (!wa || !d) return;
      if (!first[wa] || d < first[wa]) first[wa] = d;
    }
    (allTxs || []).forEach(function (t) { note(t.customer_wa, t.transaction_date); });
    if (customerProfilesLoaded) (customerProfiles || []).forEach(function (p) { note(p.customer_wa, p.first_purchase_date); });
    var n = 0;
    Object.keys(first).forEach(function (wa) { if (first[wa].slice(0, 7) === key) n++; });
    return n;
  }

  var orig = window.renderDash;
  if (typeof orig !== 'function') return;
  window.renderDash = function () {
    var r = orig.apply(this, arguments);
    try {
      var el = document.getElementById('dRepeatCust');
      if (el) el.textContent = newCustomersThisMonth() + ' Orang';
    } catch (e) { console.warn('Kartu pelanggan baru gagal diisi:', e); }
    return r;
  };
})();
