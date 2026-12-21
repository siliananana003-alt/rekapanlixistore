/* LiXi txform — "Ringkasan transaksi" (nota kecil) di form Catat Transaksi. Tidak mengubah app.js dan hanya membaca isi form.
 * Pasang SETELAH custsearch.js:  <script defer src="txform.js?v=1"></script>
 * Menampilkan pelanggan, produk, masa berlaku, harga, dan untung secara langsung. Isi form sering diubah lewat skrip
 * (pilih produk, chip pelanggan, perpanjang), yang tidak memicu peristiwa input, jadi selama form terbuka isinya
 * diperiksa tiap 250 ms dan layar hanya diubah bila teksnya berbeda.
 * Memakai global milik app: rupiah, hideMoney, formatWA. */
(function () {
  'use strict';

  var timer = null;

  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? String(el.value == null ? '' : el.value).trim() : ''; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function rp(n) { return typeof rupiah === 'function' ? rupiah(n) : 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function masked() { return typeof hideMoney !== 'undefined' && !!hideMoney; }
  function prettyWA(w) {
    var d = typeof formatWA === 'function' ? formatWA(w) : String(w || '').replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('62') === 0) d = '0' + d.slice(2);
    return d.replace(/^(\d{4})(\d{4})(\d+)$/, '$1 $2 $3');
  }
  function dshort(s, year) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || '');
    if (!m) return '';
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('id-ID',
      year ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
  }
  function set(id, text, empty) {
    var el = $(id);
    if (!el) return;
    if (el.textContent !== text) {
      el.textContent = text;
      el.classList.remove('tx-bump'); void el.offsetWidth; el.classList.add('tx-bump');
    }
    el.classList.toggle('is-empty', !!empty);
  }

  function refresh() {
    var quickBox = $('quickProductBox');
    var quick = !!(quickBox && quickBox.style.display !== 'none');

    var name = val('fCustName'), wa = prettyWA(val('fCustWA'));
    set('rcCust', name || wa ? (name || 'Tanpa nama') + (wa ? ' · ' + wa : '') : 'Belum diisi', !name && !wa);

    var pn = (quick && val('qProductName')) || val('fProductName');
    var pk = quick ? val('qProductPackage') : val('fPackage');
    set('rcProd', pn ? pn + (pk ? ' · ' + pk : '') : 'Belum dipilih', !pn);

    var start = val('fStart'), exp = val('fExpire'), dur = val('fDuration') || (quick ? val('qProductDuration') : '');
    var when = exp ? (start ? dshort(start) + ' → ' : 'sampai ') + dshort(exp, true) + (dur ? ' (' + dur + ' hari)' : '') : '';
    set('rcDate', when || 'Belum dihitung', !when);

    var priceRaw = val('fPrice') || (quick ? val('qProductPrice') : '');
    var costRaw = val('fCost') || (quick ? val('qProductCost') : '');
    var price = num(priceRaw), cost = num(costRaw), profit = price - cost;
    var hide = masked();
    set('rcPrice', priceRaw === '' ? 'Belum ada harga' : (hide ? 'Rp ••••••' : rp(price)), priceRaw === '');
    var pill = $('rcProfit');
    if (pill) {
      var cls = 'is-zero', text = 'Untung menyusul';
      if (priceRaw !== '') {
        if (profit > 0) { cls = 'is-gain'; text = 'Untung ' + (hide ? 'Rp ••••••' : rp(profit)); }
        else if (profit < 0) { cls = 'is-loss'; text = 'Rugi ' + (hide ? 'Rp ••••••' : rp(-profit)); }
        else { text = 'Impas'; }
      }
      pill.className = 'tx-rc-profit ' + cls;
      if (pill.textContent !== text) {
        pill.textContent = text;
        pill.classList.remove('tx-bump'); void pill.offsetWidth; pill.classList.add('tx-bump');
      }
    }
  }

  function visible() {
    var modal = $('modal'), form = $('txForm');
    return !!(modal && form && modal.style.display !== 'none' && modal.style.display !== '' && form.style.display !== 'none');
  }
  function sync() {
    if (visible()) {
      if (!timer) { refresh(); timer = setInterval(refresh, 250); }
    } else if (timer) {
      clearInterval(timer); timer = null;
    }
  }

  function init() {
    var form = $('txForm'), modal = $('modal');
    if (!form || !modal || !$('txReceipt')) return;
    form.addEventListener('input', refresh);
    form.addEventListener('change', refresh);
    if (window.MutationObserver) {
      var mo = new MutationObserver(sync);
      mo.observe(modal, { attributes: true, attributeFilter: ['style'] });
      mo.observe(form, { attributes: true, attributeFilter: ['style'] });
    }
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
