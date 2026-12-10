Commit Log Backend Roengpi (BE-01 s/d BE-07)

Dokumentasi kronologis seluruh riwayat commit pada pengembangan backend dan integrasi Firebase proyek Roengpi (roengpi-cfc74).

1. Setup Project Firebase & Konfigurasi Awal (BE-01)

Tanggal: 26/11/2026

Branch: be-firebase

Commit Message:

chore(be): inisialisasi project Firebase, Firestore rules, dan konfigurasi SDK (BE-01)

Tambahkan file konfigurasi Firebase CLI (firebase.json, .firebaserc, firestore.indexes.json)

Tambahkan inisialisasi Firebase App, Auth, dan Firestore berbasis CDN module di js/firebase-config.js

Siapkan kerangka awal firestore.rules untuk proteksi akses database

2. Autentikasi Owner & Route Guard (BE-02)

Tanggal: 03/12/2026

Branch: be-auth-integration

Commit Message:

feat(be): integrasi Firebase Authentication untuk login owner dan proteksi halaman admin (BE-02)

Buat helper autentikasi (loginOwner, logoutOwner, watchAuth, pesanError) pada js/auth.js

Sambungkan form login admin (js/pages/login.js) dengan signInWithEmailAndPassword sambil mempertahankan validasi dan proteksi brute-force

Migrasikan guard halaman admin (requireLogin) dan tombol keluar pada js/auth-guard.js ke sesi Firebase Auth

3. Deploy Awal ke Firebase Hosting (BE-07)

Tanggal: 03/12/2026

Branch: be-firebase

Commit Message:

chore(be): konfigurasi Firebase Hosting dan deploy awal aplikasi ke roengpi-cfc74.web.app (BE-07)

Atur direktori public dan daftar pengecualian file internal pada firebase.json

Tambahkan public/ dan .firebase/ ke .gitignore pada repo Backend

Lakukan deploy perdana ke Firebase Hosting

4. CRUD Menu Firestore & Security Rules (BE-03, BE-06)

Tanggal: 07/12/2026

Branch: be-menu-firestore

Commit Message:

feat(be): migrasi data menu ke Firestore dan terapkan Security Rules (BE-03, BE-06)

Buat service CRUD menu (getMenus, addMenu, updateMenu, deleteMenu) pada js/services/menu-service.js

Sambungkan halaman kelola menu (js/pages/menu-edit.js) ke Firestore menggantikan penyimpanan localStorage

Perbarui pembacaan daftar menu pada halaman publik (menu.js, homepage.js) dan kasir (kasir.js) ke Firestore

Terapkan validasi struktur data dan pembatasan akses tulis khusus owner pada firestore.rules

5. Integrasi Transaksi Kasir & Rekap Dashboard (BE-04, BE-05)

Tanggal: 11/12/2026

Branch: be-transaksi-dashboard (Repo Frontend)

Commit Message:

feat(be): integrasi transaksi kasir dan rekap dashboard ke Firestore (BE-04, BE-05)

Tambahkan service transaksi (saveTransaction & getTransactions) pada js/services/transaction-service.js

Hubungkan halaman kasir (js/pages/kasir.js) ke Firestore untuk membaca daftar menu dan menyimpan transaksi QRIS/Tunai

Hubungkan halaman dashboard (js/pages/dashboard.js) ke Firestore untuk menampilkan ringkasan penjualan, grafik, dan riwayat transaksi terbaru

Selesaikan merge dengan branch main pada js/services/menu-service.js

6. Sinkronisasi Deploy Akhir & Dokumentasi (BE-04, BE-05, BE-07)

Tanggal: 11/12/2026

Branch: be-firebase / main (Repo Backend)

Commit Message:

chore(be): sinkronisasi build public, deploy produksi, dan pembaruan AI-LOG-BE (BE-04, BE-05, BE-07)

Perbarui salinan file frontend di folder public/ dengan integrasi transaksi kasir dan dashboard terbaru

Deploy build terbaru ke Firebase Hosting (roengpi-cfc74.web.app)

Lengkapi catatan implementasi dan pengujian BE-04, BE-05, serta BE-07 pada AI-LOG-BE.md