/* LiXi formcute: hiasan form Catat Transaksi (hati penanda, stempel struk, font). Hanya membaca isi form.
 * Pasang paling akhir:  <script defer src="formcute.js?v=3"></script>   Hapus baris itu untuk mematikan hiasan. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function v(id) { var el = $(id); return el ? String(el.value).trim() : ''; }
  var form = $('txForm'), modal = $('modal'), receipt = document.querySelector('#txReceipt .tx-rc-in');
  if (!form || !modal || !receipt) return;

  var css = document.createElement('style');
  css.textContent =
    "#txForm,#txForm input,#txForm select,#txForm button,#txForm .btn{font-family:'Fredoka','Nunito',system-ui,sans-serif}" +
    "#modalTitle,#txForm .tx-sec-h,#txForm .tx-rc-h{font-family:'Cherry Bomb One','Fredoka',cursive;font-weight:400;letter-spacing:.4px}" +
    "#txForm input[type=number],#txForm .tx-rc-price{font-family:'Fredoka','Nunito',sans-serif}" +
    '.fc-heart{margin-left:auto;font:400 22px/1 system-ui,sans-serif;color:var(--muted);opacity:.6}' +
    '.fc-heart.ok{color:var(--p);opacity:1;animation:fc-pop .35s ease-out}' +
    '#txReceipt{position:relative;margin-top:14px}' +
    '#txReceipt::before{content:"";position:absolute;z-index:1;top:-9px;left:50%;width:88px;height:20px;margin-left:-44px;transform:rotate(-3deg);opacity:.85;' +
    'background:repeating-linear-gradient(45deg,var(--p3) 0 7px,var(--p2) 7px 14px)}' +
    '.fc-stamp{width:max-content;margin:10px auto 0;padding:4px 16px;border:3px double var(--p);border-radius:99px;color:var(--ink);font-weight:700;transform:rotate(-4deg);animation:fc-pop .35s ease-out}' +
    '.fc-stamp[hidden]{display:none}' +
    '@keyframes fc-pop{50%{scale:1.2}}' +
    '@media(prefers-reduced-motion:reduce){.fc-heart.ok,.fc-stamp{animation:none}}';
  document.head.appendChild(css);

  var hearts = ['cust', 'order', 'time', 'money'].map(function (key) {
    var head = form.querySelector('.tx-sec-' + key + ' .tx-sec-h');
    if (!head) return null;
    var h = document.createElement('span');
    h.className = 'fc-heart'; h.setAttribute('role', 'img');
    head.appendChild(h);
    return h;
  });
  var stamp = document.createElement('div');
  stamp.className = 'fc-stamp'; stamp.textContent = 'Siap disimpan ♡'; stamp.hidden = true;
  receipt.appendChild(stamp);

  // Syaratnya mengikuti pemeriksaan app saat Simpan
  function states() {
    var box = $('quickProductBox'), quick = box && box.style.display !== 'none' && !v('fProduct');
    var wa = typeof formatWA === 'function' ? formatWA(v('fCustWA')) : v('fCustWA');
    var money = function (id) { return v(id) !== '' && Number(v(id)) >= 0; };
    var order = quick
      ? !!((v('qProductName') || v('fProductName')) && v('qProductPackage') && Number(v('qProductDuration')) >= 1)
      : !!v('fProduct') && Number(v('fDuration')) >= 1;
    var time = !!(v('fDate') && v('fStart') && (quick || (v('fExpire') && v('fExpire') >= v('fStart'))));
    return [
      !!v('fCustName') && /^62\d{8,13}$/.test(wa),
      order,
      time,
      quick ? money('qProductPrice') && money('qProductCost') : money('fPrice') && money('fCost')
    ];
  }
  function paint() {
    var s = states();
    hearts.forEach(function (h, i) {
      if (!h) return;
      var text = s[i] ? '♥' : '♡';
      if (h.textContent === text) return;
      h.textContent = text; h.classList.toggle('ok', s[i]);
      h.setAttribute('aria-label', s[i] ? 'Sudah lengkap' : 'Belum lengkap');
    });
    stamp.hidden = s.indexOf(false) !== -1;
  }

  var timer = null;
  function sync() {
    var open = modal.style.display === 'flex' && form.style.display !== 'none';
    if (open && !timer) { paint(); timer = setInterval(paint, 300); }
    else if (!open && timer) { clearInterval(timer); timer = null; }
  }
  new MutationObserver(sync).observe(modal, { attributes: true, attributeFilter: ['style'] });
  sync();
})();
