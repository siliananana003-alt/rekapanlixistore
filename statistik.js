/* LiXi Store — lapisan tambahan tampilan.
 * Muat setelah style.css. Semua warna utama mengikuti variabel tema aplikasi.
 * Cache: naikkan angka ?v= pada index.html setiap kali file ini diubah. */

/* ========================================================================== 
   KOMPONEN
   ========================================================================== */

/* Lencana status: konsisten dengan palet tema yang sedang aktif */
.lx-expired-table .badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 1px solid var(--p3);
  border-radius: 999px;
  padding: 5px 10px;
  font-weight: 800;
  line-height: 1.2;
}
.lx-expired-table .badge.bactive {
  color: var(--pd);
  background: var(--p2);
}
.lx-expired-table .badge.bsoon {
  color: var(--ink);
  background: color-mix(in srgb, var(--p2) 72%, var(--p3));
  border-style: dashed;
}
.lx-expired-table .badge.bexpired {
  color: var(--ink);
  background: var(--p3);
  border-color: var(--p);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--p) 18%, transparent);
}
.lx-expired-table .badge.bexpired::before {
  content: "✦";
  color: var(--pd);
  font-size: 11px;
}

/* Dialog utama bergaya kawaii, tetapi tetap memakai warna tema aktif */
.lx-dialog {
  background: rgba(0, 0, 0, .35);
  background: color-mix(in srgb, var(--ink) 38%, transparent);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}
.lx-dialog .box {
  position: relative;
  border: 2px solid var(--p3);
  border-radius: 28px;
  background: linear-gradient(145deg, var(--panel), var(--p2) 145%);
  box-shadow:
    0 7px 0 color-mix(in srgb, var(--p3) 88%, transparent),
    0 22px 55px color-mix(in srgb, var(--ink) 24%, transparent);
}
.lx-dialog .box > .ph:first-child {
  border-bottom: 1px dashed var(--p3);
}
.lx-dialog .box > .ph:first-child h2::before {
  content: "✿";
  display: inline-block;
  margin-right: 8px;
  color: var(--p);
  font-size: .9em;
}
.lx-dialog .box .actions {
  border-top: 1px dashed var(--p3);
}

/* ========================================================================== 
   DEKORASI
   ========================================================================== */

/* Penanda lembut pada kartu jumlah expired */
.lx-expired-cards .card {
  position: relative;
  overflow: hidden;
}
.lx-expired-cards .card:nth-child(4) {
  border-color: var(--p3);
  background: linear-gradient(145deg, var(--panel), var(--p2));
}
.lx-expired-cards .card:nth-child(4)::after {
  content: "⌛";
  position: absolute;
  top: 10px;
  right: 12px;
  font-size: 19px;
  opacity: .72;
  pointer-events: none;
}
.lx-dialog .box::before,
.lx-dialog .box::after {
  position: absolute;
  z-index: 1;
  color: var(--p);
  opacity: .65;
  pointer-events: none;
}
.lx-dialog .box::before {
  content: "✧";
  top: 9px;
  right: 15px;
  font-size: 18px;
}
.lx-dialog .box::after {
  content: "·";
  top: 31px;
  right: 25px;
  font-size: 23px;
}

/* Pelanggan: ubah nomor & hapus (customers.js) */
.lx-cust-actions { display: inline; }
.btn.light.lx-cust-del {
  color: color-mix(in srgb, var(--red) 72%, black);
  border-color: color-mix(in srgb, var(--red) 38%, var(--p3));
}
.lx-cust-dialog .box { width: min(460px, 100%); }
.lx-cust-card {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  margin-bottom: 14px;
  padding: 12px 14px;
  border: 2px dashed var(--p3);
  border-radius: 18px;
  background: var(--p2);
}
.lx-cust-gap { margin-top: 12px; }
.lx-cust-card b { font-weight: 900; overflow-wrap: anywhere; }
.lx-cust-stats { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; color: var(--muted); }
.lx-cust-stats b { color: var(--ink); }
.lx-cust-hint { min-height: 20px; margin-top: 6px; font-size: 12px; font-weight: 700; color: var(--muted); }
.lx-cust-hint.ok { color: var(--ink); }
.lx-cust-hint.ok::before { content: "✓ "; }
.lx-cust-hint.bad { color: color-mix(in srgb, var(--red) 72%, black); }
.lx-cust-hint.bad::before { content: "! "; }
.lx-cust-warn {
  margin: 12px 0;
  padding: 11px 14px;
  border: 2px dashed var(--yellow);
  border-radius: 16px;
  background: color-mix(in srgb, var(--yellow) 10%, var(--panel));
  color: var(--ink);
  font-size: 13px;
  line-height: 1.55;
}
.lx-cust-warn.is-danger {
  border-color: var(--red);
  background: color-mix(in srgb, var(--red) 9%, var(--panel));
}
.lx-cust-check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0;
  color: var(--ink);
  cursor: pointer;
}
.lx-cust-note { margin: 12px 0 0; font-size: 12px; line-height: 1.5; color: var(--muted); }
.lx-cust-dialog .btn.lx-cust-danger { background: color-mix(in srgb, var(--red) 72%, black); }

/* ========================================================================== 
   RESPONSIF
   ========================================================================== */

@media (max-width: 600px) {
  .lx-dialog .box {
    border-radius: 24px 24px 0 0;
    box-shadow: 0 -4px 0 var(--p3), 0 -12px 34px color-mix(in srgb, var(--ink) 18%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lx-dialog .box {
    animation: none;
  }
}

/* ==========================================================================
   TAHAP 1 — TABEL PELANGGAN & TRANSAKSI (CSS saja)
   Berlaku di layar >=900px. Di bawah itu (HP & tablet) tabel tampil sebagai kartu (Tahap 3). Warna selalu dari variabel tema.
   ========================================================================== */

@keyframes lx-av-wiggle {
  0%, 100% { transform: translateY(-50%) rotate(0); }
  30% { transform: translateY(-50%) rotate(-9deg); }
  65% { transform: translateY(-50%) rotate(7deg); }
}

@media (min-width: 900px) {

  /* 1. Baris jadi kartu mungil */
  .tablewrap .customer-table,
  .tablewrap .lx-tx-table {
    border-collapse: separate;
    border-spacing: 0 9px;
  }
  .tablewrap .customer-table tbody tr:nth-child(n),
  .tablewrap .lx-tx-table tbody tr:nth-child(n),
  .tablewrap .customer-table tbody tr:nth-child(n):hover,
  .tablewrap .lx-tx-table tbody tr:nth-child(n):hover {
    background: transparent;            /* matikan zebra bawaan, kartu yang jadi latar */
  }
  .tablewrap .customer-table tbody td:not([colspan]),
  .tablewrap .lx-tx-table tbody td:not([colspan]) {
    position: relative;
    padding: 13px 12px;
    border-top: 1.5px solid var(--p3);
    border-bottom: 1.5px solid var(--p3);
    background: color-mix(in srgb, var(--p2) 55%, var(--panel));
    box-shadow: 0 3px 0 var(--p3);
    transition: transform .18s var(--bounce, ease), background-color .18s ease;
  }
  .tablewrap .customer-table tbody td:not([colspan]):first-child,
  .tablewrap .lx-tx-table tbody td:not([colspan]):first-child {
    border-left: 5px solid var(--p3);
    border-radius: 18px 0 0 18px;
  }
  .tablewrap .customer-table tbody td:not([colspan]):last-child,
  .tablewrap .lx-tx-table tbody td:not([colspan]):last-child {
    border-right: 1.5px solid var(--p3);
    border-radius: 0 18px 18px 0;
  }
  .tablewrap .customer-table tbody td[colspan],
  .tablewrap .lx-tx-table tbody td[colspan] {
    border: 0;
    background: none;
  }

  /* 2. Header berbentuk pil pastel */
  .tablewrap .customer-table thead th,
  .tablewrap .lx-tx-table thead th {
    padding: 10px 12px;
    border-bottom: 0;
    background: var(--p3);
    color: var(--pd, var(--p));
    font-size: 12px;
    font-weight: 800;
  }
  .tablewrap .customer-table thead th:first-child,
  .tablewrap .lx-tx-table thead th:first-child { border-radius: 999px 0 0 999px; padding-left: 18px; }
  .tablewrap .customer-table thead th:last-child,
  .tablewrap .lx-tx-table thead th:last-child { border-radius: 0 999px 999px 0; }

  /* 12. Hover: kartu naik sedikit seperti stiker */
  @media (hover: hover) {
    .tablewrap .customer-table tbody tr:hover td:not([colspan]),
    .tablewrap .lx-tx-table tbody tr:hover td:not([colspan]) {
      background: var(--p2);
      transform: translateY(-2px);
    }
    .tablewrap .customer-table tbody tr:hover td:first-child::before,
    .tablewrap .lx-tx-table tbody tr:hover td:nth-child(2)::before {
      animation: lx-av-wiggle .5s ease;
    }
  }

  /* 3. Avatar emoji bergilir di kolom nama pelanggan */
  .tablewrap .customer-table tbody tr:nth-child(6n+1),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n+1) { --lx-av: "🐰"; }
  .tablewrap .customer-table tbody tr:nth-child(6n+2),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n+2) { --lx-av: "🐱"; }
  .tablewrap .customer-table tbody tr:nth-child(6n+3),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n+3) { --lx-av: "🐻"; }
  .tablewrap .customer-table tbody tr:nth-child(6n+4),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n+4) { --lx-av: "🦊"; }
  .tablewrap .customer-table tbody tr:nth-child(6n+5),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n+5) { --lx-av: "🐼"; }
  .tablewrap .customer-table tbody tr:nth-child(6n),
  .tablewrap .lx-tx-table tbody tr:nth-child(6n) { --lx-av: "🐥"; }

  .tablewrap .customer-table tbody td:not([colspan]):first-child,
  .tablewrap .lx-tx-table tbody td:not([colspan]):nth-child(2) {
    min-width: 190px;
    padding-left: 58px;
  }
  .tablewrap .customer-table tbody td:not([colspan]):first-child::before,
  .tablewrap .lx-tx-table tbody td:not([colspan]):nth-child(2)::before {
    content: var(--lx-av, "🐰");
    position: absolute;
    left: 12px;
    top: 50%;
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    transform: translateY(-50%);
    border: 1.5px solid var(--p3);
    border-radius: 50%;
    background: var(--panel);
    box-shadow: 0 2px 0 var(--p3);
    font-size: 18px;
  }

  /* 4. Nomor WhatsApp pelanggan: gaya chip (monospace + ikon 💬) */
  .tablewrap .customer-table tbody td:nth-child(2):not([colspan]) {
    font: 700 12.5px/1.9 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    color: var(--ink);
  }
  .tablewrap .customer-table tbody td:nth-child(2):not([colspan])::before {
    content: "💬 ";
    font-family: inherit;
  }
  .tablewrap .customer-table tbody td:nth-child(2) .badge { font-family: var(--fh, inherit); }
  .tablewrap .customer-table tbody td:nth-child(3) b {
    display: inline-block;
    min-width: 28px;
    padding: 2px 9px;
    border-radius: 999px;
    background: var(--p3);
    color: var(--pd, var(--p));
    text-align: center;
  }

  /* 5. Transaksi: strip warna status di sisi kiri baris + badge beremoji */
  .tablewrap .lx-tx-table tbody tr:has(.badge.bactive) td:first-child  { border-left-color: var(--green); }
  .tablewrap .lx-tx-table tbody tr:has(.badge.bsoon) td:first-child    { border-left-color: var(--yellow); }
  .tablewrap .lx-tx-table tbody tr:has(.badge.bexpired) td:first-child { border-left-color: color-mix(in srgb, var(--muted) 55%, var(--p3)); }

  .tablewrap .lx-tx-table .badge.bactive,
  .tablewrap .lx-tx-table .badge.bsoon,
  .tablewrap .lx-tx-table .badge.bexpired {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 5px 11px;
    border: 1.5px solid var(--p3);
    font-weight: 800;
  }
  .tablewrap .lx-tx-table .badge.bactive::before,
  .tablewrap .lx-tx-table .badge.bsoon::before,
  .tablewrap .lx-tx-table .badge.bexpired::before {
    width: auto;
    height: auto;
    margin: 0;
    border-radius: 0;
    background: none;
    font-size: 12px;
    vertical-align: baseline;
  }
  .tablewrap .lx-tx-table .badge.bactive  { color: var(--pd, var(--ink)); background: var(--p2); }
  .tablewrap .lx-tx-table .badge.bactive::before  { content: "🌷"; }
  .tablewrap .lx-tx-table .badge.bsoon    { color: var(--ink); background: color-mix(in srgb, var(--yellow) 16%, var(--panel)); border: 1.5px dashed var(--yellow); }
  .tablewrap .lx-tx-table .badge.bsoon::before    { content: "⏰"; }
  .tablewrap .lx-tx-table .badge.bexpired { color: var(--muted); background: color-mix(in srgb, var(--muted) 10%, var(--panel)); border-color: color-mix(in srgb, var(--muted) 30%, var(--p3)); }
  .tablewrap .lx-tx-table .badge.bexpired::before { content: "💤"; }

  /* 6. Harga: profit menonjol, modal diredupkan */
  .tablewrap .lx-tx-table tbody td:nth-child(6) { color: var(--muted); font-size: 13px; }
  .tablewrap .lx-tx-table tbody td:nth-child(5) { font-weight: 800; }
  .tablewrap .lx-tx-table tbody td.green {
    font-weight: 900;
    color: var(--green);
  }
  .tablewrap .lx-tx-table tbody td.green::after {
    content: " ✦";
    font-size: 11px;
    opacity: .75;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tablewrap .customer-table tbody td,
  .tablewrap .lx-tx-table tbody td { transition: none; }
  .tablewrap .customer-table tbody td::before,
  .tablewrap .lx-tx-table tbody td::before { animation: none !important; }
}


/* ==========================================================================
   TAHAP 2 — pelengkap tablecute.js (pil profit, tier, tombol ikon, sisa hari)
   ========================================================================== */

/* Profit: pil hijau lembut (✦ pindah ke dalam pil) */
.tablewrap .lx-tx-table tbody td.green.lx-has-pill::after { content: none; }
.lx-profit {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 11px;
  border: 1.5px solid color-mix(in srgb, var(--green) 35%, var(--p3));
  border-radius: 999px;
  background: color-mix(in srgb, var(--green) 14%, var(--panel));
  color: var(--green);
  font-weight: 900;
}
.lx-profit.lx-neg {
  border-color: color-mix(in srgb, var(--red) 35%, var(--p3));
  background: color-mix(in srgb, var(--red) 10%, var(--panel));
  color: color-mix(in srgb, var(--red) 72%, black);
}

/* Sisa hari di bawah tanggal expired */
.lx-exp { display: inline-block; }
.lx-left { display: block; margin-top: 3px; font-size: 11px; font-weight: 700; color: var(--muted); }
.lx-left.is-soon { color: color-mix(in srgb, var(--yellow) 70%, var(--ink)); }
.lx-left.is-late { color: color-mix(in srgb, var(--red) 72%, black); }

/* Lencana tier pelanggan (menggantikan mahkota bawaan di tabel ini) */
.customer-table .customer-name > span[title="Langganan (VIP)"] { display: none; }
.lx-tier {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 6px;
  padding: 2px 9px;
  border: 1.5px solid var(--p3);
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  vertical-align: middle;
  white-space: nowrap;
}
.lx-tier-1 { background: var(--p2); color: var(--muted); }
.lx-tier-2 { background: var(--p3); color: var(--pd, var(--p)); }
.lx-tier-3 {
  border-color: var(--yellow);
  background: linear-gradient(135deg, var(--p3), color-mix(in srgb, var(--yellow) 28%, var(--p2)));
  color: var(--ink);
}

/* Tombol aksi: ikon bulat di desktop, ikon + label di HP */
.btn.light.lx-ibtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.btn.light.lx-ibtn-del { color: color-mix(in srgb, var(--red) 72%, black); }

@media (min-width: 900px) {
  .btn.light.lx-ibtn {
    width: 34px;
    height: 34px;
    margin: 3px 5px 3px 0 !important;
    padding: 0 !important;
    border-radius: 50% !important;
  }
  .lx-ibtn .lx-ilabel {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .lx-ibtn-del { opacity: .5; transition: opacity .18s ease; }
  tr:hover .lx-ibtn-del,
  .lx-ibtn-del:focus-visible { opacity: 1; }
}
@media (hover: none) {
  .lx-ibtn-del { opacity: 1 !important; }
}


/* ==========================================================================
   TAHAP 2b — ikon khas LiXi menggantikan emoji (dipasang oleh tablecute.js)
   ========================================================================== */

/* Avatar hewan: elemen .lx-av dari JS menggantikan emoji ::before dari Tahap 1 */
.lx-av { display: none; }
.lx-av .ic { width: 27px; height: 27px; display: block; }
@media (min-width: 900px) {
  .tablewrap .customer-table tbody td.lx-has-av:not([colspan]):first-child::before,
  .tablewrap .lx-tx-table tbody td.lx-has-av:not([colspan]):nth-child(2)::before { content: none; display: none; }
  .lx-av {
    position: absolute;
    left: 12px;
    top: 50%;
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    transform: translateY(-50%);
    border: 1.5px solid var(--p3);
    border-radius: 50%;
    background: var(--panel);
    box-shadow: 0 2px 0 var(--p3);
  }
  @media (hover: hover) {
    .tablewrap tbody tr:hover .lx-av { animation: lx-av-wiggle .5s ease; }
  }

  /* Ikon chat LiXi di depan nomor WhatsApp (menggantikan 💬) */
  .tablewrap .customer-table tbody td:nth-child(2):not([colspan])::before {
    content: "";
    display: inline-block;
    width: 17px;
    height: 17px;
    margin-right: 6px;
    vertical-align: -4px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg stroke='%239a7384' stroke-width='1.3' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M5 7a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-8l-6 5v-5H9a4 4 0 0 1-4-4Z' fill='%23c9efe6'/%3E%3Cg stroke='none'%3E%3Ccircle cx='12' cy='10.5' r='1.5' fill='%236b4a5a'/%3E%3Ccircle cx='20' cy='10.5' r='1.5' fill='%236b4a5a'/%3E%3Cellipse cx='9.3' cy='13.5' rx='2' ry='1.2' fill='%23ff9fbd' opacity='.6'/%3E%3Cellipse cx='22.7' cy='13.5' rx='2' ry='1.2' fill='%23ff9fbd' opacity='.6'/%3E%3C/g%3E%3Cpath d='M14.6 12.7q1.4 1.7 2.8 0' fill='none'/%3E%3C/g%3E%3C/svg%3E") center / contain no-repeat;
  }
}

/* Ukuran ikon di dalam komponen */
.lx-ico { display: inline-grid; place-items: center; line-height: 0; }
.lx-ico .ic { width: 22px; height: 22px; display: block; }
.lx-profit { gap: 4px; }
.lx-profit .ic { width: 17px; height: 17px; margin: -2px 0; }
.lx-tier { gap: 2px; }
.lx-tier .ic { width: 16px; height: 16px; margin: -2px 0; }

/* Badge status transaksi: ikon SVG menggantikan emoji ::before dari Tahap 1 */
@media (min-width: 900px) {
  .tablewrap .lx-tx-table .badge.lx-has-ic::before { content: none; display: none; }
  .tablewrap .lx-tx-table .badge.lx-has-ic { padding: 3px 11px 3px 6px; }
  .tablewrap .lx-tx-table .badge .ic { width: 20px; height: 20px; margin: -3px 0; }
}
@media (max-width: 899px) {
  .tablewrap .badge .ic { width: 18px; height: 18px; margin: -3px 0; }
  .lx-ibtn .lx-ico .ic { width: 20px; height: 20px; }
}

/* ==========================================================================
   TAHAP 3 — tabel Produk & Expired + kartu HP/tablet untuk 4 tabel
   (dipasang oleh tablecute3.js; ikon baru di sprite #lxTableSprite3)
   Desktop (>=900px): baris kartu mungil, sama seperti Pelanggan & Transaksi.
   HP & tablet (<900px): tiap baris jadi kartu. HP 1 kolom, tablet 2 kolom.
   ========================================================================== */

/* ---- komponen (semua ukuran layar) ---- */
.lx-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 11px 3px 6px;
  border: 1.5px solid var(--p3); border-radius: 999px;
  background: var(--p2); color: var(--pd, var(--ink));
  font-weight: 800; white-space: nowrap;
}
.lx-chip .ic { width: 20px; height: 20px; margin: -3px 0; }
.lx-chip-dur {
  border-color: color-mix(in srgb, var(--yellow) 35%, var(--p3));
  background: color-mix(in srgb, var(--yellow) 12%, var(--panel));
  color: var(--ink);
}
.lx-money { display: inline-flex; align-items: center; gap: 5px; font-weight: 800; white-space: nowrap; }
.lx-money .ic { width: 19px; height: 19px; margin: -3px 0; }
.lx-money-cost { color: var(--muted); font-weight: 700; }
.lx-sub { display: block; margin-top: 5px; }
.lx-profit-sm { padding: 2px 9px; font-size: 11.5px; white-space: nowrap; }

.lx-av.lx-av-prod { border-radius: 12px; background: var(--p2); }
.lx-product-table .lx-has-av > b,
.lx-expired-table .lx-has-av > b { display: block; overflow-wrap: anywhere; white-space: normal; }

.lx-rowact { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
.lx-wa-pill {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 5px 12px;
  border: 1.5px solid color-mix(in srgb, var(--green) 40%, var(--p3)); border-radius: 999px;
  background: color-mix(in srgb, var(--green) 16%, var(--panel));
  color: color-mix(in srgb, var(--green) 70%, black);
  font-size: 12px; font-weight: 800; text-decoration: none; white-space: nowrap;
}
.lx-wa-pill::before { display: none; }
.lx-rowact .btn.light {
  display: inline-flex; align-items: center; gap: 4px;
  margin: 0 !important; padding: 5px 12px !important;
  border-radius: 999px; font-size: 12px !important; white-space: nowrap;
}

.lx-count {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 11px 3px 6px;
  border: 1.5px solid color-mix(in srgb, var(--green) 32%, var(--p3)); border-radius: 999px;
  background: color-mix(in srgb, var(--green) 12%, var(--panel));
  color: color-mix(in srgb, var(--green) 70%, black);
  font-size: 12.5px; font-weight: 800; white-space: nowrap;
}
.lx-count .ic { width: 19px; height: 19px; margin: -3px 0; }
.lx-count.is-soon { border: 1.5px dashed var(--yellow); background: color-mix(in srgb, var(--yellow) 16%, var(--panel)); color: var(--ink); }
.lx-count.is-late {
  border-color: color-mix(in srgb, var(--red) 30%, var(--p3));
  background: color-mix(in srgb, var(--muted) 10%, var(--panel));
  color: color-mix(in srgb, var(--red) 72%, black);
}
.lx-meter { display: block; width: 100%; max-width: 190px; height: 7px; margin-top: 7px; border-radius: 99px; background: var(--p3); overflow: hidden; }
.lx-meter i { display: block; height: 100%; border-radius: 99px; background: var(--green); }
.lx-meter.is-soon i { background: var(--yellow); }
.lx-meter.is-late i { background: var(--red); }

.tablewrap .lx-expired-table .badge .ic { width: 20px; height: 20px; margin: -3px 0; }
.tablewrap .lx-expired-table .badge.lx-has-ic { padding: 3px 11px 3px 6px; }
.tablewrap table .badge.lx-has-ic::before { content: none; display: none; }

/* ---- desktop: Produk & Expired jadi baris kartu mungil ---- */
@media (min-width: 900px) {
  .tablewrap :is(.lx-product-table, .lx-expired-table) { border-collapse: separate; border-spacing: 0 9px; }
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody tr:nth-child(n),
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody tr:nth-child(n):hover { background: transparent; }
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody td:not([colspan]) {
    position: relative;
    padding: 13px 12px;
    border-top: 1.5px solid var(--p3);
    border-bottom: 1.5px solid var(--p3);
    background: color-mix(in srgb, var(--p2) 55%, var(--panel));
    box-shadow: 0 3px 0 var(--p3);
    transition: transform .18s var(--bounce, ease), background-color .18s ease;
  }
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody td:not([colspan]):first-child {
    min-width: 215px; padding-left: 58px;
    border-left: 5px solid var(--p3); border-radius: 18px 0 0 18px;
  }
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody td:not([colspan]):last-child {
    border-right: 1.5px solid var(--p3); border-radius: 0 18px 18px 0;
  }
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody td[colspan] { border: 0; background: none; }
  .tablewrap :is(.lx-product-table, .lx-expired-table) thead th {
    padding: 10px 12px; border-bottom: 0;
    background: var(--p3); color: var(--pd, var(--p));
    font-size: 12px; font-weight: 800;
  }
  .tablewrap :is(.lx-product-table, .lx-expired-table) thead th:first-child { border-radius: 999px 0 0 999px; padding-left: 18px; }
  .tablewrap :is(.lx-product-table, .lx-expired-table) thead th:last-child { border-radius: 0 999px 999px 0; }
  @media (hover: hover) {
    .tablewrap :is(.lx-product-table, .lx-expired-table) tbody tr:hover td:not([colspan]) {
      background: var(--p2); transform: translateY(-2px);
    }
  }
  /* strip warna status di sisi kiri baris Expired */
  .tablewrap .lx-expired-table tbody tr:has(.badge.bactive) td:first-child  { border-left-color: var(--green); }
  .tablewrap .lx-expired-table tbody tr:has(.badge.bsoon) td:first-child    { border-left-color: var(--yellow); }
  .tablewrap .lx-expired-table tbody tr:has(.badge.bexpired) td:first-child { border-left-color: color-mix(in srgb, var(--muted) 55%, var(--p3)); }
  .tablewrap .lx-product-table tbody td:nth-child(5) { font-weight: 800; }
  /* tombol Perpanjang / Ingatkan di baris Expired tetap berlabel (aksi utama) */
  .tablewrap .lx-expired-table tbody td:first-child b { font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .tablewrap :is(.lx-product-table, .lx-expired-table) tbody td { transition: none; }
}

/* ==========================================================================
   HP & TABLET (<900px): kartu
   ========================================================================== */
@media (max-width: 899px) {
  .tablewrap:has(> table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table)) { overflow: visible; }

  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) { display: block; width: 100%; min-width: 0; border-collapse: separate; border-spacing: 0; font-size: 13px; }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody {
    display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  }

  /* kartu */
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr {
    position: relative; display: grid; align-content: start;
    grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 10px;
    margin: 0; padding: 14px 14px 14px 13px;
    border: 2px solid var(--p3); border-left: 7px solid var(--p3); border-radius: 22px;
    background: linear-gradient(150deg, var(--panel) 55%, var(--p2));
    box-shadow: 0 4px 0 -1px var(--p3);
  }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr:has(td[colspan]) {
    grid-column: 1 / -1; display: block; padding: 0; border: 0; background: none; box-shadow: none;
  }
  .tablewrap .lx-tx-table tbody tr:has(.badge.bactive),
.tablewrap .lx-expired-table tbody tr:has(.badge.bactive) { border-left-color: var(--green); }
  .tablewrap .lx-tx-table tbody tr:has(.badge.bsoon),
.tablewrap .lx-expired-table tbody tr:has(.badge.bsoon) { border-left-color: var(--yellow); }
  .tablewrap .lx-tx-table tbody tr:has(.badge.bexpired),
.tablewrap .lx-expired-table tbody tr:has(.badge.bexpired) { border-left-color: color-mix(in srgb, var(--muted) 55%, var(--p3)); }

  /* sel: label kecil di atas isi */
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td {
    display: block; min-width: 0; padding: 0; border: 0; background: none;
    box-shadow: none; transform: none; text-align: left; white-space: normal;
    font-size: 13px; overflow-wrap: anywhere;
  }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td::before {
    display: block; content: attr(data-label); flex: none; max-width: none;
    margin: 0 0 3px; font-size: 10.5px; font-weight: 800; color: var(--muted);
  }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td[colspan] { text-align: center; }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td[colspan]::before { display: none; }

  /* sel kepala (nama) & sel aksi: tanpa label */
  .tablewrap .customer-table tbody tr td:first-child,
.tablewrap .lx-tx-table tbody tr td:nth-child(2),
.tablewrap .lx-product-table tbody tr td:first-child,
.tablewrap .lx-expired-table tbody tr td:first-child,
.tablewrap .customer-table tbody tr td:nth-child(6),
.tablewrap .lx-tx-table tbody tr td:nth-child(10),
.tablewrap .lx-product-table tbody tr td:nth-child(6) { grid-column: 1 / -1; }
  .tablewrap .customer-table tbody tr td:first-child::before,
.tablewrap .lx-tx-table tbody tr td:nth-child(2)::before,
.tablewrap .lx-product-table tbody tr td:first-child::before,
.tablewrap .lx-expired-table tbody tr td:first-child::before,
.tablewrap .customer-table tbody tr td:nth-child(6)::before,
.tablewrap .lx-tx-table tbody tr td:nth-child(10)::before,
.tablewrap .lx-product-table tbody tr td:nth-child(6)::before,
.tablewrap .lx-tx-table tbody tr td:nth-child(9)::before,
.tablewrap .lx-expired-table tbody tr td:nth-child(7)::before { display: none; }
  .tablewrap .customer-table tbody tr td:first-child,
.tablewrap .lx-tx-table tbody tr td:nth-child(2),
.tablewrap .lx-product-table tbody tr td:first-child,
.tablewrap .lx-expired-table tbody tr td:first-child {
    font-size: 14.5px; font-weight: 800; min-height: 42px;
  }

  /* petak info (tile) */
  .tablewrap .customer-table tbody tr td:nth-child(n+2):nth-child(-n+5),
.tablewrap .lx-tx-table tbody tr td:nth-child(n+3):nth-child(-n+8),
.tablewrap .lx-product-table tbody tr td:nth-child(n+2):nth-child(-n+5),
.tablewrap .lx-expired-table tbody tr td:nth-child(n+2):nth-child(-n+6) {
    margin-top: 8px; padding: 8px 11px; border: 1.5px dashed var(--p3); border-radius: 14px;
    background: color-mix(in srgb, var(--p2) 70%, var(--panel));
  }
  .tablewrap .lx-expired-table tbody tr td:nth-child(6) { grid-column: 1 / -1; }
  .tablewrap .lx-meter { max-width: none; }
  .tablewrap .lx-chip, .tablewrap .lx-money, .tablewrap .lx-profit-sm { white-space: normal; max-width: 100%; }

  /* status: pojok kanan atas kartu */
  .tablewrap .lx-tx-table tbody tr td:nth-child(9),
.tablewrap .lx-expired-table tbody tr td:nth-child(7) {
    position: absolute; top: 12px; right: 12px; z-index: 1; margin: 0; padding: 0;
  }
  .tablewrap .lx-expired-table tbody tr td:first-child b { display: flex; align-items: center; min-height: 42px; padding-right: 112px; }
  .tablewrap .lx-product-table tbody tr td:first-child { display: flex; align-items: center; }

  /* transaksi: tanggal jadi baris kecil di atas, sejajar dengan status */
  .tablewrap .lx-tx-table tbody tr td:nth-child(1) {
    display: flex; align-items: center; justify-content: flex-start; gap: 4px; grid-column: 1 / -1;
    min-height: 28px; padding-right: 112px; margin-bottom: 6px;
    font-size: 11.5px; font-weight: 700; color: var(--muted);
  }
  .tablewrap .lx-tx-table tbody tr td:nth-child(1)::before { display: inline; content: attr(data-label) " ·"; margin: 0; font-size: inherit; }

  /* avatar di kartu */
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td.lx-has-av { position: relative; padding-left: 52px; }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td.lx-has-av > .lx-av {
    position: absolute; left: 0; top: 0; display: grid; place-items: center;
    width: 42px; height: 42px; transform: none;
    border: 1.5px solid var(--p3); border-radius: 50%;
    background: var(--panel); box-shadow: 0 2px 0 var(--p3);
  }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) tbody tr td.lx-has-av > .lx-av.lx-av-prod { border-radius: 14px; background: var(--p2); }
  .tablewrap table:is(.customer-table,.lx-tx-table,.lx-product-table,.lx-expired-table) .lx-av .ic { width: 30px; height: 30px; }

  /* tombol aksi: berlabel & mudah disentuh */
  .tablewrap .customer-table tbody tr td:nth-child(6),
.tablewrap .lx-tx-table tbody tr td:nth-child(10),
.tablewrap .lx-product-table tbody tr td:nth-child(6) {
    display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;
  }
  .tablewrap .lx-cust-actions { display: contents; }
  .tablewrap .customer-table tbody tr td:nth-child(6) .btn,
.tablewrap .lx-tx-table tbody tr td:nth-child(10) .btn,
.tablewrap .lx-product-table tbody tr td:nth-child(6) .btn {
    flex: 1 1 auto; justify-content: center; min-height: 40px;
    margin: 0 !important; padding: 8px 10px !important; font-size: 12.5px !important; white-space: nowrap;
  }
  .tablewrap .lx-rowact { gap: 8px; margin: 9px 0 0 -52px; }
  .tablewrap .lx-rowact > * { flex: 1 1 auto; justify-content: center; }
  .tablewrap .lx-rowact > * { min-height: 40px; }
  .tablewrap .lx-rowact .btn.light { padding: 6px 14px !important; }

  /* transaksi: bar urut (kolom yang bisa diurutkan jadi chip, sebelumnya hilang di HP) */
  .tablewrap table.lx-tx-table thead {
    position: static; display: block; width: auto; height: auto; overflow: visible; clip: auto; margin-bottom: 10px;
  }
  .tablewrap table.lx-tx-table thead tr {
    display: flex; align-items: center; gap: 6px; padding: 2px 2px 8px;
    overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none;
  }
  .tablewrap table.lx-tx-table thead tr::-webkit-scrollbar { display: none; }
  .tablewrap table.lx-tx-table thead tr::before {
    content: "Urutkan"; flex: none; margin-right: 2px; font-size: 11px; font-weight: 800; color: var(--muted);
  }
  .tablewrap table.lx-tx-table thead th { display: none; }
  .tablewrap table.lx-tx-table thead th[data-sort] {
    display: inline-flex; align-items: center; flex: none; min-height: 36px; padding: 0 14px;
    border: 1.5px solid var(--p3); border-radius: 999px; background: var(--p2);
    color: var(--pd, var(--p)); font-size: 12px; font-weight: 800; white-space: nowrap;
  }
  .tablewrap table.lx-tx-table thead th[data-sort][data-dir] { background: var(--p3); border-color: var(--p); }
}

/* ==========================================================================
   TAHAP 4 — halaman Statistik (dipasang oleh statistik.js)
   ========================================================================== */
.st-page { --st-a: #9aa0d4; --st-b: #f1d24d; }
.st-card { margin-top: 16px; }
.st-title { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 18px; }
.st-title .ic { width: 22px; height: 22px; }
.st-h3 { font-size: 15px; margin: 0 0 12px; }
.st-sub { margin-bottom: 10px; color: var(--muted); font-size: 12px; font-weight: 700; }
.st-note { color: var(--muted); font-size: 12px; font-weight: 600; }
.st-lbl { display: flex; align-items: center; gap: 6px; color: var(--muted); font-size: 13px; font-weight: 700; }
.st-lbl .ic { width: 20px; height: 20px; }
.st-hr { margin: 16px 0; border: 0; border-top: 2px dashed var(--p3); }

.st-top, .st-charts { display: grid; gap: 16px; }
.st-top { grid-template-columns: minmax(0, 1fr); }
.st-charts { margin-top: 16px; grid-template-columns: minmax(0, 1fr); }
.st-top .st-card, .st-charts .st-card { margin-top: 0; }

.st-sumrow, .st-runrow { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.st-sumrow { margin-top: 12px; }
.st-stats { display: grid; flex: 1; gap: 14px; min-width: 0; }
.st-stat { padding-left: 12px; border-left: 4px solid var(--green); }
.st-stat.is-yellow { border-left-color: var(--st-b); }
.st-num { font-family: var(--fh); font-size: 30px; font-weight: 800; line-height: 1.15; }
.st-num small { color: var(--muted); font-size: 13px; font-weight: 700; }
.st-big { margin: 4px 0 2px; font-family: var(--fh); font-size: 26px; font-weight: 800; }

.st-ring { position: relative; flex: none; width: 132px; height: 132px; }
.st-ring-sm { width: 96px; height: 96px; }
.st-ringsvg { display: block; width: 100%; height: 100%; }
.st-rtrack { fill: none; stroke: var(--p3); stroke-width: 12; }
.st-rfill { fill: none; stroke: var(--p); stroke-width: 12; stroke-linecap: round; }
.st-ringtx { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
.st-ringtx b { font-family: var(--fh); font-size: 28px; line-height: 1; }
.st-ring-sm .st-ringtx b { font-size: 20px; }
.st-ringtx span { margin-top: 3px; color: var(--muted); font-size: 12px; font-weight: 700; }

.st-profits { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.st-pf { display: grid; align-content: start; gap: 7px; min-width: 0; }
.st-pf b { font-size: 13px; }
.st-pf strong { font-size: 13px; overflow-wrap: anywhere; }
.st-bar { display: block; height: 7px; overflow: hidden; border-radius: 99px; background: var(--p3); }
.st-bar i { display: block; height: 100%; border-radius: 99px; background: var(--p); }
.st-pf:nth-child(1) .st-bar i { background: var(--st-a); }
.st-pf:nth-child(3) .st-bar i { background: var(--st-b); }

.st-rrow { display: grid; grid-template-columns: 64px minmax(0, 1fr); align-items: center; gap: 10px; margin-top: 10px; }
.st-rrow label { font-weight: 800; }
.st-range select {
  width: 100%; padding: 11px 16px; border: 2px solid var(--p3); border-radius: 999px;
  background: var(--panel); color: var(--ink); font: inherit; font-weight: 700; box-shadow: 0 3px 0 -1px var(--p3);
}
.st-range .st-note { min-height: 16px; margin-top: 8px; }

.st-svg { display: block; width: 100%; height: auto; overflow: visible; }
.st-svg text, .st-donut text { font-family: var(--fh, inherit); font-weight: 800; }
.st-grid { stroke: var(--p3); stroke-width: 1.5; stroke-dasharray: 4 5; }
.st-axis, .st-val { fill: var(--muted); font-size: 10px; }
.st-mon { fill: var(--ink); font-size: 11px; }
.st-b-a { fill: var(--st-a); }
.st-b-b { fill: var(--st-b); }
.st-pill { fill: var(--p3); }
.st-pilltx { fill: var(--ink); font-size: 9.5px; }
.st-line { fill: none; stroke: var(--st-a); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
.st-area { fill: color-mix(in srgb, var(--st-a) 16%, transparent); stroke: none; }
.st-dot { fill: var(--panel); stroke: var(--st-a); stroke-width: 3; }
.st-dot.is-last { fill: var(--st-a); }

.st-legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 18px; margin-top: 10px; font-size: 13px; font-weight: 700; }
.st-legend span { display: inline-flex; align-items: center; gap: 6px; }
.st-legend i { width: 12px; height: 12px; border-radius: 50%; }
.d-a { background: var(--st-a); }
.d-b { background: var(--st-b); }
.d-c { background: var(--p); }

.st-donutrow { display: flex; align-items: center; gap: 20px; }
.st-donut { flex: none; width: 128px; height: 128px; }
.st-donutnum { fill: var(--ink); font-size: 20px; }
.st-dlist { flex: 1; margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
.st-dlist li { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }
.st-dlist li i { width: 12px; height: 12px; border-radius: 50%; }
.st-dlist li b { margin-left: auto; }

.st-apps { display: grid; gap: 14px; }
.st-app > div { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 6px; font-size: 14px; }
.st-app > div span { color: var(--muted); font-weight: 800; }
.st-empty { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 28px 8px; color: var(--muted); font-weight: 700; }
.st-empty .ic { width: 28px; height: 28px; }

@media (min-width: 900px) {
  .st-top { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); align-items: start; }
  .st-charts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .st-charts .st-wide { grid-column: 1 / -1; }
  .st-rrow { max-width: 520px; }
}
@media (max-width: 600px) {
  .st-num { font-size: 26px; }
  .st-ring { width: 112px; height: 112px; }
  .st-ring-sm { width: 88px; height: 88px; }
  .st-profits { gap: 8px; }
  .st-pf strong, .st-pf b { font-size: 12px; }
}

/* ==========================================================================
   TAHAP 5 — Dashboard: minggu ini, Rekapanku, 4 kartu ringkasan (dashboard2.js)
   ========================================================================== */
#dashboard > .top { display: none; }
.dx { margin-bottom: 18px; }
.dx-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
.dx-day {
  position: relative; display: grid; gap: 2px; justify-items: center; padding: 9px 0 10px;
  border: 2px solid var(--p3); border-radius: 20px; background: var(--panel); color: var(--ink);
  font: inherit; font-weight: 800; box-shadow: 0 3px 0 -1px var(--p3); cursor: pointer;
}
.dx-day small { color: var(--muted); font-size: 11px; }
.dx-day strong { font-family: var(--fh); font-size: 19px; line-height: 1.2; }
.dx-day.is-today { border-color: var(--p); background: var(--p3); }
.dx-day.has-tx::after { content: ""; position: absolute; bottom: 4px; width: 5px; height: 5px; border-radius: 50%; background: var(--p); }

.dx-hero { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 0; overflow: hidden; }
.dx-hero::before { content: ""; position: absolute; right: -30px; top: -40px; width: 170px; height: 170px; border-radius: 50%; background: var(--p2); }
.dx-herotx { position: relative; min-width: 0; }
.dx-herotx h2 { margin: 0; font-family: var(--fh); font-size: 30px; line-height: 1.1; }
.dx-date { margin: 6px 0 14px; color: var(--muted); font-weight: 700; }
.dx-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.dx-chip {
  min-height: 40px; padding: 8px 16px; border: 2px solid var(--p3); border-radius: 999px;
  font: inherit; font-size: 13px; font-weight: 800; color: var(--ink); cursor: pointer; box-shadow: 0 3px 0 -1px var(--p3);
}
.dx-chip.is-main { background: var(--p2); color: var(--pd, var(--p)); }

.dx-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 14px; }
.dx-card { display: flex; flex-direction: column; gap: 8px; margin-top: 0; padding: 16px; min-width: 0; }
.dx-lbl { color: var(--muted); font-size: 13px; font-weight: 800; }
.dx-big { font-family: var(--fh); font-size: 32px; font-weight: 800; line-height: 1.1; }
.dx-big.dx-money { font-size: 24px; overflow-wrap: anywhere; }
.dx-bars { display: flex; align-items: flex-end; gap: 6px; height: 78px; margin-top: auto; }
.dx-col { display: flex; flex: 1; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; height: 100%; min-width: 0; }
.dx-col i { display: block; width: 100%; border-radius: 8px 8px 3px 3px; background: color-mix(in srgb, var(--p) 45%, var(--p3)); }
.dx-col i.is-last { background: var(--p); }
.dx-col span { color: var(--muted); font-size: 10px; font-weight: 800; }
.dx-stack { display: flex; height: 16px; margin-top: auto; overflow: hidden; border-radius: 99px; background: var(--p3); }
.dx-stack i, .dx-leg i { display: block; }
.s-a { background: var(--green); }
.s-b { background: #f1d24d; }
.s-c { background: var(--p); }
.dx-leg { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font-size: 12px; font-weight: 800; }
.dx-leg span { display: inline-flex; align-items: center; gap: 4px; }
.dx-leg span i { width: 10px; height: 10px; border-radius: 50%; }
.dx-leg b { margin-left: auto; color: var(--muted); }
.dx-soon { display: grid; gap: 6px; margin-top: auto; }
.dx-soon button {
  display: flex; justify-content: space-between; gap: 8px; padding: 6px 10px;
  border: 1.5px dashed var(--p3); border-radius: 12px; background: var(--p2);
  font: inherit; font-size: 12px; color: var(--ink); cursor: pointer;
}
.dx-soon b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dx-soon span { flex: none; color: var(--muted); font-weight: 800; }
.dx-ok { display: flex; align-items: center; gap: 6px; margin-top: auto; color: var(--green); font-weight: 800; }
.dx-ok .ic { width: 24px; height: 24px; }
.dx-spark { display: block; width: 100%; height: auto; margin-top: auto; overflow: visible; }
.dx-spark .l { fill: none; stroke: var(--p); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.dx-spark .a { fill: color-mix(in srgb, var(--p) 14%, transparent); }
.dx-spark circle { fill: var(--p); }

@media (min-width: 1100px) {
  .dx-cards { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .dx-herotx h2 { font-size: 26px; }
  .dx-week { gap: 5px; }
  .dx-day { padding: 7px 0 9px; border-radius: 16px; }
  .dx-day strong { font-size: 17px; }
  .dx-big { font-size: 28px; }
}

/* ==========================================================================
   TAHAP 5b — Dashboard dirapikan: angka bulanan yang dobel disembunyikan
   (ada di kartu baru Dashboard dan di halaman Statistik/Laporan). Elemennya tetap ada & tetap diisi app.js.
   Untuk mengembalikan salah satunya, hapus aturan yang bersangkutan di bawah ini.
   ========================================================================== */
#dashboard .kawaii-card:has(#dOmzet),
#dashboard .kawaii-card:has(#dProfit),
#dashboard .kawaii-card:has(#dCount) { display: none; }
#dashboard .dash-grid-kawaii { grid-template-columns: minmax(0, 1fr); }
#statistik #lixiInsightPanel { margin-top: 16px; }
@media (max-width: 899px) {
  #dashboard .cards .kawaii-card:has(#dRepeatCust) { grid-column: 1 / -1; }
}

/* ==========================================================================
   TAHAP 6 — Laporan = rincian satu bulan; Statistik = tren & kondisi order
   ========================================================================== */
.lx-rep-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.lx-rep-actions .ic { width: 20px; height: 20px; }
#statistik .trend-panel { margin-top: 16px; }
@media (max-width: 600px) {
  #laporan .top { flex-wrap: wrap; gap: 10px; }
}

/* Kartu dashboard: Pelanggan Baru Bulan Ini (id #dRepeatCust dipertahankan untuk app.js & polish.js) */
.kawaii-card .k-mini[data-k=new]::after { content: '🌱'; }

/* ==========================================================================
   Catat transaksi: saran pelanggan saat mengetik nama atau nomor (custsearch.js)
   ========================================================================== */
.lx-cs { position: absolute; left: 0; right: 0; z-index: 6; max-height: min(300px, 40vh); overflow-y: auto; overscroll-behavior: contain;
  padding: 6px; border: 2px solid var(--p3); border-radius: 18px; background: var(--panel);
  box-shadow: 0 6px 0 -2px color-mix(in srgb, var(--p3) 55%, transparent), 0 14px 28px rgba(90, 60, 80, .18); }
.lx-cs[hidden] { display: none; }
.lx-cs-row { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 6px 8px; border-radius: 14px; cursor: pointer; }
.lx-cs-row[aria-selected="true"] { background: var(--p2); box-shadow: inset 0 0 0 2px var(--p3); }
@media (hover: hover) { .lx-cs-row:hover { background: var(--p2); } }
.lx-cs-av { flex: none; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; background: var(--p3); color: var(--pd, var(--p)); font: 600 15px var(--fh); }
.lx-cs-tx { min-width: 0; flex: 1; display: flex; flex-direction: column; line-height: 1.25; }
.lx-cs-tx b { font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lx-cs-tx small { color: var(--mt, var(--muted)); font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lx-cs mark { background: color-mix(in srgb, var(--p) 24%, transparent); color: inherit; border-radius: 4px; padding: 0 1px; }
.lx-cs-empty, .lx-cs-more { padding: 10px 12px; font-size: 12px; font-weight: 700; color: var(--mt, var(--muted)); }
.lx-cs-note { margin-top: 6px; padding: 8px 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px;
  border: 2px dashed var(--p3); border-radius: 14px; background: var(--p2); font-size: 12px; font-weight: 700; }
.lx-cs-note[hidden] { display: none; }
.lx-cs-note .btn { flex: none; padding: 5px 10px; font-size: 12px; }
.lx-cs-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* ==========================================================================
   Form Catat Transaksi: kartu bagian berwarna lembut + nota kecil (txform.js)
   Warna kartu memakai --sc; mengikuti tema aktif lewat color-mix.
   ========================================================================== */
#modal .box > .ph:first-child h2 { font-size: 20px; }
#modal .box > .ph:first-child > .btn {
  width: 38px; height: 38px; padding: 0; display: grid; place-items: center; border-radius: 50%; font-size: 14px;
}
#txForm { display: flex; flex-direction: column; gap: 12px; }
#txForm .formgrid { gap: 12px; }
#txForm .tx-pair { grid-template-columns: 1fr 1fr; }

.tx-sec {
  --sc: #ffc9db;
  padding: 14px 14px 16px;
  border: 2px solid color-mix(in srgb, var(--sc) 62%, var(--panel));
  border-radius: 22px;
  background: color-mix(in srgb, var(--sc) 14%, var(--panel));
}
.tx-sec-order { --sc: #bfe8dc; }
.tx-sec-time  { --sc: #ffe596; }
.tx-sec-money { --sc: #d9c8f7; }
.tx-sec-h { display: flex; align-items: center; gap: 9px; margin: 0 0 12px; font: 600 15px var(--fh); color: var(--ink); }
.tx-ico {
  flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%;
  background: var(--panel);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--sc) 75%, var(--panel)), 0 3px 0 color-mix(in srgb, var(--sc) 55%, var(--panel));
}
.tx-ico .ic { width: 21px; height: 21px; }

#txForm label { margin-bottom: 6px; padding-left: 2px; font-size: 12.5px; color: var(--mt, var(--muted)); }
#txForm input, #txForm select {
  padding-top: 11px; padding-bottom: 11px; padding-left: 14px;
  border-radius: 16px;
  border-color: color-mix(in srgb, var(--sc, var(--p3)) 70%, var(--panel));
}
#txForm input::placeholder { color: color-mix(in srgb, var(--muted) 70%, transparent); font-weight: 500; }
#txForm input:focus, #txForm select:focus {
  border-color: var(--p);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--p) 20%, transparent);
}
#txForm .customer-meta { font-size: 11.5px; line-height: 1.45; margin-top: 6px; padding-left: 2px; }

/* chip pelanggan terakhir: kini di dalam kartu Pelanggan */
#txForm #quickCustChips { margin: 0 0 12px; padding: 0; border: 0; background: none; gap: 7px; }
#txForm #quickCustChips small { font-size: 11.5px; color: var(--mt, var(--muted)); }
#txForm #quickCustChips .chip { padding: 6px 13px; font-size: 12.5px; border-radius: 99px; }

/* produk baru dari dalam transaksi */
.tx-quick {
  grid-column: 1 / -1; padding: 14px; border-radius: 18px;
  border: 2px dashed color-mix(in srgb, var(--sc) 80%, var(--p));
  background: color-mix(in srgb, var(--sc) 38%, var(--panel));
}

#txForm .error:empty { display: none; }
#txForm .error {
  margin: 0; padding: 9px 13px; border-radius: 14px;
  border: 2px dashed color-mix(in srgb, var(--red) 45%, var(--p3));
  background: color-mix(in srgb, var(--red) 9%, var(--panel));
}

/* nota kecil: tepi bawah bergerigi seperti struk */
.tx-rc { margin: 2px 2px 4px; filter: drop-shadow(0 4px 0 color-mix(in srgb, var(--p3) 92%, transparent)); }
.tx-rc-in {
  --t: 9px; --w: 18px;
  padding: 14px 16px calc(14px + var(--t));
  background: var(--panel);
  -webkit-mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / var(--w) var(--t) repeat-x,
                linear-gradient(#000 0 0) top / 100% calc(100% - var(--t) + 1px) no-repeat;
          mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / var(--w) var(--t) repeat-x,
                linear-gradient(#000 0 0) top / 100% calc(100% - var(--t) + 1px) no-repeat;
  border-radius: 18px 18px 0 0;
}
[data-theme=dark] .tx-rc-in { background: color-mix(in srgb, var(--panel) 86%, #fff); }
.tx-rc-h { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font: 600 15px var(--fh); }
.tx-rc-h .ic { width: 22px; height: 22px; }
.tx-rc-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 5px 0; font-size: 13.5px; }
.tx-rc-row > span { flex: none; color: var(--mt, var(--muted)); font-weight: 700; }
.tx-rc-row > b { min-width: 0; text-align: right; font-weight: 700; overflow-wrap: anywhere; }
.tx-rc .is-empty { color: var(--muted); font-weight: 600; }
.tx-rc-total {
  margin-top: 8px; padding-top: 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  border-top: 2px dashed var(--p3);
}
.tx-rc-price { font: 600 21px var(--fh); }
.tx-rc-price.is-empty { font-size: 14px; }
.tx-rc-profit {
  display: inline-flex; align-items: center; padding: 5px 12px; border-radius: 99px; font-size: 12.5px; font-weight: 800;
  border: 2px solid var(--p3); background: var(--p2); color: var(--mt, var(--muted));
}
.tx-rc-profit.is-gain {
  color: color-mix(in srgb, var(--green) 62%, var(--ink));
  border-color: color-mix(in srgb, var(--green) 38%, var(--panel));
  background: color-mix(in srgb, var(--green) 15%, var(--panel));
}
.tx-rc-profit.is-loss {
  color: color-mix(in srgb, var(--red) 68%, var(--ink));
  border-color: color-mix(in srgb, var(--red) 40%, var(--panel));
  background: color-mix(in srgb, var(--red) 11%, var(--panel));
}
.tx-bump { animation: tx-bump .28s var(--bounce); }
@keyframes tx-bump { 0% { transform: scale(.94); } 100% { transform: scale(1); } }

#txForm .actions .btn:not(.light) { padding: 12px 28px; font-size: 15px; }
@media (max-width: 520px) {
  .tx-sec { padding: 12px 12px 14px; }
  #txForm .actions .btn { flex: 1 1 auto; }
  #txForm .actions .btn:not(.light) { flex-basis: 100%; }
}

/* Judul dialog: hanya bunga ✿ (sebelumnya bertumpuk dengan titik boba dari aturan judul panel) */
.lx-dialog .box > .ph:first-child h2::before {
  width: auto; height: auto; border-radius: 0; background: none; vertical-align: baseline;
  -webkit-mask: none; mask: none;
}
#txForm .error { color: color-mix(in srgb, var(--red) 72%, var(--ink)); }

/* ===== Perbaikan: kartu Dashboard di HP & tabel di laptop ===== */
.dx-soon { grid-template-columns: minmax(0, 1fr); }
.dx-soon button { min-width: 0; width: 100%; gap: 6px; }
.dx-soon button b { flex: 1 1 0; min-width: 0; text-align: left; }
@media (max-width: 440px) {
  .dx-big.dx-money { font-size: clamp(17px, 5.2vw, 22px); white-space: nowrap; }
}
@media (min-width: 900px) {
  .page .tablewrap table:is(.lx-tx-table, .customer-table) tbody td:not([colspan]) { padding-right: 6px; white-space: normal; font-size: 12.5px; }
  .page .tablewrap table:is(.lx-tx-table, .customer-table) tbody td:not([colspan]):not(.lx-has-av) { padding-left: 6px; }
  .page .tablewrap table:is(.lx-tx-table, .customer-table) thead th { padding-left: 6px; padding-right: 6px; white-space: normal; }
  .page .tablewrap table.lx-tx-table tbody td:last-child { min-width: 118px; }
  .page .tablewrap .lx-profit { padding: 3px 7px; white-space: nowrap; }
}
/* laptop kecil: kolom Aksi menempel di kanan supaya tombolnya selalu terlihat */
@media (min-width: 900px) and (max-width: 1199px) {
  .page .tablewrap table.lx-tx-table tbody td:last-child { position: sticky; right: 0; z-index: 2; background: var(--panel); }
}
/* tombol aksi transaksi tetap satu baris supaya baris tabel tidak tinggi */
@media (min-width: 900px) {
  .page .tablewrap table.lx-tx-table tbody td:last-child { white-space: nowrap; }
  .page .tablewrap table.lx-tx-table .btn.light.lx-ibtn { width: 30px; height: 30px; margin: 0 3px 0 0 !important; }
}

/* ===== Dashboard: kotak tanggal imut + tombol + di laptop ===== */
.dx-datebox { margin-bottom: 14px; padding: 14px 10px 12px; border-radius: 28px; border: 2px dashed var(--p3); background: linear-gradient(170deg, var(--p2), var(--panel)); }
.dx-datehead { display: flex; justify-content: center; align-items: center; gap: 8px; margin-bottom: 18px; font-family: var(--fh); font-size: 16px; font-weight: 700; color: var(--ink); text-align: center; }
.dx-datebox .dx-week { margin-bottom: 0; }
.dx-datebox .dx-day { position: relative; overflow: visible; border-radius: 99px; padding: 10px 0 17px; background: var(--panel); }
.dx-datebox .dx-day.is-today { background: var(--p); border-color: var(--p); color: #fff; }
.dx-datebox .dx-day.is-today small, .dx-datebox .dx-day.is-today strong { color: #fff; }
.dx-datebox .dx-day.is-today::before { content: ""; position: absolute; top: -12px; left: calc(50% - 11px); width: 9px; height: 18px; border-radius: 50%; background: var(--p); box-shadow: 13px 0 0 var(--p); }
.dx-datebox .dx-day.has-tx::after { content: "\2665"; position: absolute; left: 0; right: 0; bottom: 2px; width: auto; height: auto; background: none; color: var(--p); font-size: 11px; text-align: center; }
.dx-datebox .dx-day.is-today.has-tx::after { color: #fff; }
@media screen and (min-width: 900px) {
  #fabAdd { display: block !important; position: fixed; left: calc(var(--sw) + 14px); bottom: 22px; }
}

/* kotak tanggal versi mungil, pita khas LiXi di pojok seperti di logo */
.dx-datebox { position: relative; max-width: 520px; margin: 8px auto 12px; padding: 8px 8px 7px; border-radius: 22px; }
.dx-datebox .dx-bow { position: absolute; top: -11px; right: -4px; width: 30px; height: 30px; transform: rotate(12deg); }
.dx-datebox .dx-datehead { margin-bottom: 11px; font-size: 12.5px; }
.dx-datebox .dx-week { gap: 5px; }
.dx-datebox .dx-day { min-height: 0; padding: 4px 0 11px; }
.dx-datebox .dx-day small { font-size: 9.5px; }
.dx-datebox .dx-day strong { font-size: 14px; }
.dx-datebox .dx-day.is-today::before { top: -8px; left: calc(50% - 8px); width: 6px; height: 12px; box-shadow: 10px 0 0 var(--p); }
.dx-datebox .dx-day.has-tx::after { bottom: 0; font-size: 9px; }
/* ===== Dashboard: Transaksi Terbaru jadi kartu stiker ===== */
.tablewrap:has(#recent) { overflow: visible; }
.tablewrap:has(#recent) table { display: block; min-width: 0; }
.tablewrap:has(#recent) thead { display: none; }
.tablewrap #recent { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 12px; padding-top: 8px; }
.tablewrap #recent tr { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "nama untung" "produk status" "tgl status"; align-content: center; gap: 3px 8px; margin: 0; padding: 12px 12px 12px 66px; border: 2px dashed var(--p3); border-radius: 22px; background: linear-gradient(135deg, var(--p2), var(--panel) 70%); box-shadow: 0 4px 0 var(--p3); }
.tablewrap #recent td { display: block; padding: 0; border: 0; text-align: left; white-space: normal; min-width: 0; overflow-wrap: anywhere; }
.tablewrap #recent td::before { content: none; }
.tablewrap #recent td:nth-child(1) { grid-area: tgl; font-size: 11px; font-weight: 700; color: var(--muted); }
.tablewrap #recent td:nth-child(2) { grid-area: nama; font-size: 14px; }
.tablewrap #recent td:nth-child(3) { grid-area: produk; font-size: 12.5px; font-weight: 700; }
.tablewrap #recent td:nth-child(4) { grid-area: untung; justify-self: end; }
.tablewrap #recent td:nth-child(5) { grid-area: status; justify-self: end; align-self: end; }
#recent .lx-av { display: grid; place-items: center; position: absolute; left: 11px; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 50%; background: var(--panel); border: 2px solid var(--p3); }
#recent .lx-av .ic { width: 30px; height: 30px; }
#recent .badge .ic { width: 18px; height: 18px; margin: -3px 0; }
#recent .badge::before { content: none; }
#recent tr:first-child::after { content: "\2665 terbaru"; position: absolute; top: -9px; left: 12px; padding: 1px 9px; border-radius: 99px; background: var(--p); color: #fff; font-size: 10px; font-weight: 800; }
#recent td[colspan] { grid-column: 1 / -1; text-align: center; }
#recent tr:has(td[colspan]) { display: block; padding: 12px; }
#recent tr:has(td[colspan])::after { content: none; }

/* ===== Kotak tanggal selebar Target Omzet ===== */
.dx-datebox { max-width: none; width: 100%; box-sizing: border-box; margin: 10px 0 14px; padding: 18px 14px 14px; border-radius: 26px;
  background: radial-gradient(circle at 8px 0, var(--p3) 7px, transparent 8px) 0 0 / 16px 10px repeat-x, linear-gradient(170deg, var(--p2), var(--panel) 75%); }
.dx-datebox .dx-datehead { justify-content: flex-start; text-align: left; gap: 10px; margin-bottom: 14px; font-size: 16px; }
.dx-datehead > span { flex: 1; min-width: 0; }
.dx-datehead small { display: block; font-size: 11.5px; font-weight: 700; color: var(--muted); }
.dx-mascot { display: grid; place-items: center; flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--panel); border: 2px dashed var(--p); }
.dx-datebox .dx-mascot .ic { width: 32px; height: 32px; }
.dx-add { flex: none; min-height: 40px; margin: 0; }
.dx-datebox .dx-day { cursor: pointer; font: inherit; color: var(--ink); border: 2px solid var(--p3); display: flex; flex-direction: column; align-items: center; min-height: 66px; padding: 7px 0 5px; border-radius: 22px; }
.dx-datebox .dx-day.has-tx::after { content: none; }
.dx-day em { font-style: normal; font-weight: 800; line-height: 1; }
.dx-n { margin-top: 3px; font-size: 10px; color: var(--p); }
.dx-day.is-today .dx-n { color: #fff; }
.dx-end { position: absolute; top: -6px; right: -3px; min-width: 18px; padding: 3px 4px; box-sizing: border-box; border-radius: 99px; background: var(--red); color: #fff; font-size: 10px; }
.dx-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 8px; margin-top: 12px; }
.dx-tile { display: flex; align-items: center; gap: 10px; min-height: 56px; padding: 8px 12px; text-align: left; font: inherit; font-size: 13px; font-weight: 800; color: var(--ink); cursor: pointer; border: 2px dashed var(--p3); border-radius: 20px; background: var(--panel); box-shadow: 0 3px 0 var(--p3); }
.dx-tile .ic { flex: none; width: 30px; height: 30px; }
.dx-tile b { font-family: var(--fh); font-size: 20px; }
.dx-tile small { display: block; font-size: 11px; font-weight: 700; color: var(--muted); }
.t-pink { background: var(--p2); }
.dx-tile:focus-visible, .dx-day:focus-visible { outline: 3px solid var(--p); outline-offset: 2px; }
@media (max-width: 420px) { .dx-datebox { padding-left: 8px; padding-right: 8px; } .dx-datebox .dx-week { gap: 3px; } .dx-datebox .dx-datehead { font-size: 13.5px; } .dx-mascot { display: none; } }

/* ===== Dashboard: kartu ringkasan ringkas (HP, tablet, laptop) ===== */
.cards { display: flex; flex-wrap: wrap; gap: 8px; }
.cards > .kawaii-card { flex: 1 1 180px; min-height: 0; padding: 9px 50px 9px 14px; gap: 3px; border-width: 2px; border-radius: 20px; box-shadow: 0 4px 0 rgba(174,147,179,.2); outline: 1.5px dashed rgba(190,105,145,.35); outline-offset: -6px; }
.cards .kawaii-card::after { content: none; }
.cards .kawaii-card .k-mini { display: none; }
.cards .kawaii-card .k-title { opacity: 1; color: var(--ink); font-size: 11.5px; line-height: 1.25; }
.cards .kawaii-card .k-title::after { content: " ♡"; color: var(--p); }
.cards .kawaii-card .k-value { align-self: flex-start; padding: 0 10px; border-radius: 99px; background: var(--panel); font-size: 16px; white-space: nowrap; overflow-wrap: normal; }
.cards .kawaii-card .k-icon { right: 10px; top: 50%; bottom: auto; width: 36px; height: 36px; box-sizing: border-box; padding: 4px; border-radius: 50%; background: var(--panel); border: 1.5px dashed var(--p3); transform: translateY(-50%) rotate(-6deg); }
.cards .kawaii-card:hover .k-icon { transform: translateY(-50%) rotate(8deg); }
@media (max-width: 600px) {
  .cards > .kawaii-card { flex-basis: calc(50% - 4px); padding: 8px 38px 8px 11px; }
  .cards .kawaii-card .k-title { font-size: 10.5px; }
  .cards .kawaii-card .k-value { font-size: 14px; padding: 0 8px; }
  .cards .kawaii-card .k-icon { right: 7px; width: 28px; height: 28px; padding: 2px; }
}
/* Laptop: lima kartu sejajar sama lebar. Mengikuti lebar area kartu, bukan lebar layar. */
.cards { container-type: inline-size; }
@container (min-width: 520px) {
  .cards > .kawaii-card { flex: 1 1 calc(33.333% - 8px); }
}
@container (min-width: 720px) {
  .cards > .kawaii-card { flex: 1 1 0; min-width: 0; padding-right: 42px; }
  .cards .kawaii-card .k-icon { right: 8px; width: 30px; height: 30px; padding: 3px; }
  .cards .kawaii-card .k-value { font-size: 15px; padding: 0 8px; }
}
/* ===== HEADER KAWAII LiXi: maskot per halaman, balon sapa, renda ===== */
.page:not(#dashboard)>.top{min-height:112px;padding:18px 124px 24px 22px;background:radial-gradient(circle at 8px 100%,var(--p3) 7px,transparent 7.5px) left bottom/16px 9px repeat-x,linear-gradient(112deg,var(--p2),var(--panel) 60%,var(--p3))}
.page:not(#dashboard)>.top>*{position:relative;z-index:1}
.page:not(#dashboard)>.top::after{right:12px;top:auto;bottom:0;width:104px;height:88px;opacity:1;-webkit-mask:none;mask:none;background:var(--mascot) center bottom/contain no-repeat;filter:hue-rotate(var(--hue,0deg));animation:lx-peek 4s ease-in-out infinite}
.page:not(#dashboard)>.top::before{display:none;content:var(--sapa);right:122px;top:14px;width:auto;height:auto;opacity:1;-webkit-mask:none;mask:none;animation:none;background:var(--panel);color:var(--ink);border:2px dashed var(--p);border-radius:18px 18px 4px 18px;padding:6px 13px;font:600 12px var(--fh);white-space:nowrap}
@media(min-width:1100px){.page:not(#dashboard)>.top{padding-right:310px}.page:not(#dashboard)>.top::before{display:block}}
@media(max-width:600px){.page:not(#dashboard)>.top{padding:14px 14px 22px}.page:not(#dashboard)>.top>div:first-child{padding-right:68px}.page:not(#dashboard)>.top::after{right:6px;bottom:auto;top:8px;width:68px;height:60px}}
@keyframes lx-peek{0%,100%{transform:translateY(5px)}50%{transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.page:not(#dashboard)>.top::after{animation:none}}
#pelanggan{--sapa:"Sayangi pelangganmu ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Cpath%20d%3D%22M60%2091C48%2083%2054%2073%2060%2080C66%2073%2072%2083%2060%2091Z%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#produk{--sapa:"Etalase manis LiXi ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Crect%20x%3D%2244%22%20y%3D%2276%22%20width%3D%2232%22%20height%3D%2222%22%20rx%3D%224%22%20fill%3D%22%23e4d6ff%22/%3E%3Crect%20x%3D%2241%22%20y%3D%2273%22%20width%3D%2238%22%20height%3D%228%22%20rx%3D%224%22%20fill%3D%22%23cdb8f5%22/%3E%3Cpath%20d%3D%22M60%2073v25%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M60%2075C48%2067%2054%2057%2060%2064C66%2057%2072%2067%2060%2075Z%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#expired{--sapa:"Jangan lupa ingatkan ya ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2274%22%20r%3D%225%22%20fill%3D%22%23ffd166%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2274%22%20r%3D%225%22%20fill%3D%22%23ffd166%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2286%22%20r%3D%2213%22%20fill%3D%22%23fff0a8%22/%3E%3Cpath%20d%3D%22M60%2079v7l5%203%22%20fill%3D%22none%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#transaksi{--sapa:"Setiap order berharga ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Cpath%20d%3D%22M46%2073H74V98L69%2095L65%2098L60%2095L55%2098L51%2095L46%2098Z%22%20fill%3D%22%23fff8d8%22/%3E%3Cpath%20d%3D%22M52%2080h16M52%2086h16%22%20fill%3D%22none%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#laporan{--sapa:"Lihat hasil kerjamu ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Crect%20x%3D%2242%22%20y%3D%2272%22%20width%3D%2236%22%20height%3D%2226%22%20rx%3D%224%22%20fill%3D%22%23d9f2e3%22/%3E%3Crect%20x%3D%2248%22%20y%3D%2285%22%20width%3D%226%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23f48fb4%22/%3E%3Crect%20x%3D%2257%22%20y%3D%2280%22%20width%3D%226%22%20height%3D%2214%22%20rx%3D%221%22%20fill%3D%22%23cdb8f5%22/%3E%3Crect%20x%3D%2266%22%20y%3D%2276%22%20width%3D%226%22%20height%3D%2218%22%20rx%3D%221%22%20fill%3D%22%23ffd166%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#statistik{--sapa:"Yuk intip trennya ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Cpath%20d%3D%22M68%2088L78%2098%22%20fill%3D%22none%22/%3E%3Ccircle%20cx%3D%2258%22%20cy%3D%2282%22%20r%3D%2212%22%20fill%3D%22%23d9ecff%22/%3E%3Cpath%20d%3D%22M58%2089C46%2081%2052%2071%2058%2078C64%2071%2070%2081%2058%2089Z%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}
#pengaturan{--sapa:"Atur sesukamu ♡";--mascot:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%20100%22%3E%3Cg%20stroke%3D%22%239a7384%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%229%22%20ry%3D%2222%22%20fill%3D%22%23fff%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2244%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%28-10%2044%2024%29%22/%3E%3Cellipse%20cx%3D%2276%22%20cy%3D%2224%22%20rx%3D%224%22%20ry%3D%2214%22%20fill%3D%22%23ffc3d5%22%20stroke%3D%22none%22%20transform%3D%22rotate%2812%2076%2024%29%22/%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2262%22%20rx%3D%2234%22%20ry%3D%2229%22%20fill%3D%22%23fff%22/%3E%3Cg%20stroke%3D%22none%22%20fill%3D%22%236b4a5a%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2258%22%20r%3D%223%22%20fill%3D%22%236b4a5a%22/%3E%3C/g%3E%3Cg%20stroke%3D%22none%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%2266%22%20r%3D%225%22%20fill%3D%22%23ff9fbd%22/%3E%3C/g%3E%3Cpath%20d%3D%22M55%2064q2.500%204%205%200q2.500%204%205%200%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M74%2040L90%2030L91%2048ZM74%2040L62%2030L60%2046Z%22%20fill%3D%22%23f48fb4%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22%23ffc3d5%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2272%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2285%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2298%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2285%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2269%22%20cy%3D%2276%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2269%22%20cy%3D%2294%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%2294%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%2276%22%20r%3D%225%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2285%22%20r%3D%2212%22%20fill%3D%22%23cdb8f5%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2285%22%20r%3D%224%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%2288%22%20r%3D%228%22%20fill%3D%22%23fff%22/%3E%3C/g%3E%3C/svg%3E")}

/* ===== Kartu order bulan ini ===== */
#dashboard .dx-card.dx-month{border:2px dashed var(--p);background:linear-gradient(150deg,var(--p2),var(--panel) 65%)}
.dx-month .dx-lbl{display:flex;align-items:center;gap:6px}
.dx-month .dx-big{color:var(--p)}
.dx-month .dx-big small{font-size:13px;color:var(--muted)}
.dx-month .dx-note{font-size:12px;font-weight:800;color:var(--ink);margin-bottom:8px}
.dx-month .dx-all{margin-top:8px;padding:4px 10px;border-radius:99px;background:var(--p2);text-align:center;font-size:11px;font-weight:700;color:var(--muted)}
/* Pita total transaksi bulan ini (kotak tanggal Dashboard) */
.dx-datebox .dx-month { width: 100%; box-sizing: border-box; margin-top: 12px; background: linear-gradient(100deg, var(--p2), var(--panel)); border-style: solid; }
.dx-month > span { flex: 1; min-width: 0; font-size: 14px; }
.dx-datebox .dx-month > b { display: flex; align-items: center; justify-content: center; min-width: 52px; height: 44px; padding: 0 10px; border-radius: 99px; background: var(--p); color: #fff; font-size: 22px; box-shadow: 0 0 0 3px var(--panel), 0 0 0 5px var(--p3); margin-right: 5px; }

/* Header halaman: etalase toko dengan tenda belang bergelombang (Dashboard tidak ikut) */
.page:not(#dashboard)>.top{border:3px solid var(--p3);border-radius:14px 14px 32px 32px;padding-top:42px;min-height:136px;box-shadow:0 6px 0 var(--p3);
  background:
    linear-gradient(90deg,var(--p) 50%,var(--p3) 50%) left top/40px 16px repeat-x,
    radial-gradient(circle at 10px 0,var(--p) 10px,transparent 10.5px) left 16px/40px 11px repeat-x,
    radial-gradient(circle at 30px 0,var(--p3) 10px,transparent 10.5px) left 16px/40px 11px repeat-x,
    linear-gradient(180deg,var(--panel),var(--p2))}
.page:not(#dashboard)>.top h1{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:4px}
.page:not(#dashboard)>.top h1::before{content:none}
.page:not(#dashboard)>.top h1 .ic{order:-1;flex:none;box-sizing:border-box;width:46px;height:46px;margin:0;padding:8px;border-radius:50%;background:var(--panel);border:2px dashed var(--p);box-shadow:0 4px 0 var(--p3)}
@media(min-width:1100px){.page:not(#dashboard)>.top::before{top:40px}}
@media(max-width:600px){
  .page:not(#dashboard)>.top{padding-top:38px}
  .page:not(#dashboard)>.top::after{top:32px}
  .page:not(#dashboard)>.top h1{gap:8px}
  .page:not(#dashboard)>.top h1 .ic{width:38px;height:38px;padding:6px}
}

/* Omzet & profit hari ini sudah digabung ke tombol "order hari ini" */
#dashboard .cards .kawaii-card:has(#dOmzetToday),
#dashboard .cards .kawaii-card:has(#dProfitToday) { display: none; }

/* Bulan = label berpita, jam = kapsul bertelinga kelinci */
.global-bar{padding-top:10px}
.global-bar .month-control,.global-bar .clock-control{border:2px solid var(--p);border-radius:99px;outline:2px dashed var(--panel);outline-offset:-6px;box-shadow:0 4px 0 var(--p3);color:var(--ink);min-height:48px}
.global-bar .month-control{background:repeating-linear-gradient(90deg,var(--p3) 0 8px,transparent 8px 16px),repeating-linear-gradient(0deg,var(--p3) 0 8px,var(--p2) 8px 16px)}
.global-bar .month-control::before{content:"🎀";top:-13px;left:-4px;right:auto;font-size:21px;transform:rotate(-18deg);animation:none}
.global-bar .month-control #globalMonth{background:var(--panel);border-radius:99px;padding:2px 12px;text-align:center;font-family:var(--fh);font-weight:600}
.global-bar .clock-control{background:linear-gradient(180deg,var(--panel),var(--p2));padding-right:16px}
.global-bar .clock-control::before{content:"";left:50%;top:-11px;width:9px;height:14px;margin-left:-11px;border-radius:50% 50% 0 0;background:var(--p);box-shadow:13px 0 0 var(--p);animation:none}
.global-bar .clock-control #liveClockText{font-family:var(--fh);font-weight:600;font-size:17px}
.global-bar .clock-control #liveClockText::after{content:" ♡";color:var(--p)}
@media(max-width:600px){
  .global-bar .month-control #globalMonth{padding:2px 6px}
  .global-bar .clock-control{padding-right:10px}
  .global-bar .clock-control #liveClockText{font-size:13px}
  .global-bar .clock-control #liveClockText::after{content:none}
}

/* Statistik: segmentasi pelanggan di bawah "Order berjalan" */
.st-side { display: grid; gap: 16px; min-width: 0; }

/* Pita LiXi (bukan emoji) di label bulan */
.global-bar .month-control::before { content: none; }
.global-bar .month-control { position: relative; }
.global-bar .month-control .lx-mbow { position: absolute; top: -14px; left: -6px; width: 30px; height: 30px; transform: rotate(-18deg); pointer-events: none; }

/* Header: tenda belang diganti renda satu warna */
.page:not(#dashboard)>.top {
  background:
    radial-gradient(circle, var(--panel) 2.5px, transparent 3px) left 6px/20px 8px repeat-x,
    linear-gradient(var(--p3), var(--p3)) left top/100% 16px no-repeat,
    radial-gradient(circle at 10px 0, var(--p3) 10px, transparent 10.5px) left 16px/20px 11px repeat-x,
    linear-gradient(180deg, var(--panel), var(--p2)); }

/* Segmentasi: tiga gelembung + satu bar gabungan */
.st-seg .is-vip { --seg: #f1c94d; }
.st-seg .is-rep { --seg: var(--p); }
.st-seg .is-new { --seg: #9aa0d4; }
.st-bubs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 12px 0 10px; }
.st-bub { display: grid; justify-items: center; gap: 2px; padding: 4px 0; border: 0; background: none; color: var(--ink); font-family: var(--fh); cursor: pointer; transition: transform .15s; }
.st-bub:hover { transform: translateY(-2px); }
.st-bub > i { display: grid; place-items: center; width: 50px; height: 50px; margin-bottom: 4px; border-radius: 50%; background: var(--p2); box-shadow: 0 0 0 3px var(--seg); }
.st-bub > i .ic { width: 30px; height: 30px; }
.st-bub b { font-size: 20px; line-height: 1.1; }
.st-bub span { font-size: 12px; color: var(--muted); }
.st-mix { display: flex; height: 10px; margin-bottom: 8px; border-radius: 10px; overflow: hidden; background: var(--p2); }
.st-mix > span { background: var(--seg); }
.st-seginfo { text-align: center; }
