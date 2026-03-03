// sidebar.js — inject sidebar HTML ke setiap halaman
function renderSidebar() {
  const html = `
  <div id="ambient"></div>
  <div id="grid-overlay"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sb-logo">
      <div class="sb-logo-icon">⚡</div>
      <div class="sb-logo-text">
        <div class="t1">JASTEBAR PRO</div>
        <div class="t2">Admin Panel v2.0</div>
      </div>
    </div>
    <div class="sb-user" onclick="window.location='profil.html'">
      <div class="sb-avatar">A</div>
      <div>
        <div class="sb-uname">Admin Utama</div>
        <div class="sb-urole">Super Admin</div>
      </div>
      <div class="sb-online"></div>
    </div>
    <nav class="sb-nav">
      <div class="sb-section">Utama</div>
      <a class="sb-item" data-page="index" href="index.html"><span class="sb-icon">🏠</span>Dashboard</a>
      <a class="sb-item" data-page="pesanan" href="pesanan.html"><span class="sb-icon">📦</span>Pesanan<span class="sb-badge warn" id="bdg-pesanan">0</span></a>
      <a class="sb-item" data-page="tebar" href="tebar.html"><span class="sb-icon">🎲</span>Tebar Akun</a>

      <div class="sb-section">Stok & Data</div>
      <a class="sb-item" data-page="stok" href="stok.html"><span class="sb-icon">🎮</span>Stok Akun<span class="sb-badge teal" id="bdg-stok">0</span></a>
      <a class="sb-item" data-page="pelanggan" href="pelanggan.html"><span class="sb-icon">👥</span>Data Pelanggan</a>
      <a class="sb-item" data-page="transaksi" href="transaksi.html"><span class="sb-icon">💳</span>Transaksi</a>

      <div class="sb-section">Jadwal & Promo</div>
      <a class="sb-item" data-page="jadwal" href="jadwal.html"><span class="sb-icon">📅</span>Jadwal Tebar</a>
      <a class="sb-item" data-page="promo" href="promo.html"><span class="sb-icon">🎁</span>Promo & Voucher</a>

      <div class="sb-section">Komunikasi</div>
      <a class="sb-item" data-page="email" href="email.html"><span class="sb-icon">✉️</span>Kirim Email</a>

      <div class="sb-section">Laporan & Sistem</div>
      <a class="sb-item" data-page="laporan" href="laporan.html"><span class="sb-icon">📊</span>Laporan</a>
      <a class="sb-item" data-page="log" href="log.html"><span class="sb-icon">📋</span>Log Aktivitas</a>
      <a class="sb-item" data-page="pengaturan" href="pengaturan.html"><span class="sb-icon">⚙️</span>Pengaturan</a>
    </nav>
    <div class="sb-footer">
      <div class="sb-footer-ver"><span style="font-size:10px;color:var(--muted)">v2.0 PRO</span><span style="font-size:10px;color:var(--teal)">● Online</span></div>
      <div class="sb-logout" onclick="if(confirm('Keluar?')) showToast('Sampai jumpa! 👋','info')">🚪 Keluar</div>
    </div>
  </aside>
  <div id="toast-wrap"></div>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}
