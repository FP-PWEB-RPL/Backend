Log Perubahan Frontend (Integrasi Backend Firebase)

Catatan detail seluruh file yang ditambahkan atau dimodifikasi di dalam repositori Frontend untuk menghubungkan antarmuka pengguna dengan layanan Firebase Authentication dan Cloud Firestore tanpa merombak struktur tampilan maupun gaya yang dibuat tim Frontend.

1. File Baru yang Ditambahkan

js/firebase-config.js (BE-01)
Inisialisasi instance aplikasi Firebase (roengpi-cfc74), auth (Firebase Authentication), dan db (Cloud Firestore) menggunakan Firebase JS SDK v11.6.0 (ES Module CDN).

js/auth.js (BE-02)
Modul pembungkus autentikasi yang menyediakan fungsi loginOwner(), logoutOwner(), watchAuth(), dan penerjemah kode error Firebase ke bahasa Indonesia (pesanError()).

js/services/menu-service.js (BE-03)
Layanan akses data untuk collection menus di Firestore (getMenus(), addMenu(), updateMenu(), dan deleteMenu()).

js/services/transaction-service.js (BE-04, BE-05)
Layanan pencatatan dan pembacaan riwayat transaksi untuk collection transactions di Firestore (saveTransaction() dan getTransactions()).

2. File Frontend yang Dimodifikasi

A. Autentikasi & Proteksi Halaman Admin (BE-02)

js/pages/login.js

Mengubah handler submit form menjadi async dan mengganti simulasi sessionStorage dengan pemanggilan await loginOwner(email, password).

Mempertahankan validasi input, honeypot anti-bot, dan mekanisme penguncian 5 kali gagal login bawaan Frontend.

Menambahkan pengecekan watchAuth() agar owner yang sudah memiliki sesi aktif langsung diarahkan ke dashboard.html.

js/auth-guard.js

Mengganti pengecekan status login dari sessionStorage menjadi pemantauan status sesi asli Firebase melalui watchAuth().

Menghubungkan fungsi logout() dengan logoutOwner() (signOut) agar sesi autentikasi benar-benar terputus saat tombol Keluar ditekan.

B. Integrasi Data Menu ke Firestore (BE-03)

js/pages/menu-edit.js

Mengganti penyimpanan menu dari localStorage (js/data/menu-store.js) ke menu-service.js.

Mengubah proses tambah, ubah, dan hapus menu menjadi operasi async ke Firestore dengan penanganan error dan pembaruan daftar menu setelah aksi berhasil.

js/pages/menu.js

Mengganti pembacaan daftar menu pembeli menjadi await getMenus() dari Firestore.

Menghapus simulasi jeda setTimeout dan event listener localStorage yang sudah tidak digunakan.

js/pages/homepage.js

Mengubah fungsi renderTopMenu() menjadi async untuk menarik data menu langsung dari Firestore melalui getMenus().

C. Integrasi Transaksi Kasir & Rekap Dashboard (BE-04, BE-05)

js/pages/kasir.js

Mengganti sumber daftar menu dari menu-store.js menjadi await getMenus() dari menu-service.js, serta menambahkan informasi jika daftar menu di database masih kosong.

Mengubah handler tombol Simpan Transaksi (#save-btn) menjadi async untuk mengirim data item pesanan (menuId, name, price, qty) dan metode pembayaran (qris / tunai) ke Firestore via await saveTransaction().

Menambahkan penguncian tombol simpan selama proses pengiriman untuk mencegah duplikasi data dan menampilkan pesan galat jika penyimpanan gagal.

js/pages/dashboard.js

Mengganti sumber riwayat transaksi dari data tiruan (js/data/dummy-transactions.js) menjadi await getTransactions() dari transaction-service.js.

Menyesuaikan pemetaan struktur data transaksi dari Firestore (paymentMethod dan konversi Timestamp ke Date) agar seluruh kartu ringkasan pemasukan, rasio metode pembayaran, grafik penjualan, dan daftar transaksi terbaru tampil akurat sesuai data asli.