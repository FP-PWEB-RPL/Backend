<!-- BARIS TABEL -->
| 3 | Setup project Firebase dan inisialisasi (BE-01) | Revisi | `firebase.json`, `.firebaserc`, `js/firebase-config.js` | 26/11/2026 |
| 4 | Login owner dengan Firebase Authentication (BE-02) | Revisi | `js/auth.js`, `js/firebase-config.js`, `js/pages/login.js` | 03/12/2026 |
| 5 | Guard halaman owner dan tombol Keluar (BE-02) | Revisi | `js/auth-guard.js` | 03/12/2026 |
| 6 | Deploy Firebase Hosting (BE-07) | Revisi | `firebase.json`, `.gitignore` | 03/12/2026 |
| 7 | Menu di Firestore, Edit Menu, dan Security Rules (BE-03, BE-06) | Revisi | `js/services/menu-service.js`, `js/pages/menu-edit.js`, `firestore.rules` | 07/12/2026 |
| 8 | Menu pembeli, kasir, dan beranda membaca Firestore (BE-03) | Revisi | `js/pages/menu.js`, `js/pages/kasir.js`, `js/pages/homepage.js` | 07/12/2026 |
| 9 | Simpan transaksi kasir ke Firestore (BE-04) | Revisi | `js/services/transaction-service.js`, `js/pages/kasir.js`, `firestore.rules` | 07/12/2026 |

<!-- ENTRI -->

## Setup project Firebase dan inisialisasi (BE-01)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 26/11/2026
- Alur: Revisi
- Kondisi sebelum: Belum ada backend. Daftar menu dan status login hanya disimpan di localStorage/sessionStorage, dan bagian yang menunggu backend ditandai `TODO backend` di kode frontend
- Prompt: “Jelaskan langkah setup Firebase dari awal untuk proyek Roengpi: membuat project, mendaftarkan web app, mengaktifkan Authentication, Firestore, dan Hosting, memasang Firebase CLI, lalu menjalankan firebase init.”
- Dipakai: hasil `firebase init` (`firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`) di repo Backend; objek `firebaseConfig` dari Firebase Console di `js/firebase-config.js`
- Diubah: Lokasi database dipilih sendiri (`asia-southeast2`, Jakarta) dengan mode production. `firebase-config.js` bawaan Console memakai `import ... from "firebase/app"` (versi npm), diganti import module dari CDN karena frontend berupa HTML statis tanpa bundler, dan bagian Analytics dibuang. Project ID `roengpi` ternyata sudah dipakai, jadi domain default menjadi `roengpi-cfc74.web.app`. Node.js dipasang dan `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` dijalankan karena PowerShell memblokir skrip npm
- Hasil: Project `roengpi-cfc74` (paket Spark) aktif dengan Authentication (Email/Password), Firestore, dan Hosting; folder proyek terhubung ke Firebase lewat CLI
- Pengujian: `firebase --version`, `firebase login`, dan `firebase use` berjalan dan menampilkan project `roengpi-cfc74`; dashboard Hosting menampilkan domain default
- Bisa dijelaskan: ya — Firebase menyediakan server siap pakai (login, database, hosting) sehingga frontend memanggilnya langsung lewat JavaScript, dan `firebase init` menghubungkan folder lokal ke project di Console

## Login owner dengan Firebase Authentication (BE-02)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 03/12/2026
- Alur: Revisi
- Kondisi sebelum: `js/pages/login.js` hanya mengecek form terisi lalu menandai login di `sessionStorage` (ada komentar `TODO backend: ganti dengan signInWithEmailAndPassword`), sehingga email dan kata sandi apa pun bisa masuk ke dashboard
- Prompt: “Ganti checker login sementara dengan Firebase Authentication (signInWithEmailAndPassword), pertahankan validasi form, honeypot, dan kunci setelah 5 kali gagal. Akun owner dibuat manual dari Console, tanpa halaman register.”
- Dipakai: `loginOwner`, `logoutOwner`, `watchAuth`, dan `pesanError` di `js/auth.js`; inisialisasi `auth` dan `db` di `js/firebase-config.js`; handler `submit` dan `watchAuth` di `js/pages/login.js`
- Diubah: Handler submit dijadikan `async` dan `loginOwner` dibungkus `try/catch` supaya kegagalan memanggil `recordFail()` dan menampilkan pesan dari `pesanError`. Validasi form, honeypot, dan kunci 5x gagal milik tim FE dipertahankan. Saat pengujian muncul 404 pada `auth.js` karena file belum disalin ke `js/`, lalu disalin dari repo Backend dan sisa status login lama di browser dibersihkan
- Hasil: Hanya akun owner yang terdaftar di Firebase yang bisa masuk; kata sandi salah menampilkan “Email atau password salah.” tanpa pindah halaman; sesi tetap ada setelah refresh
- Pengujian: Chrome lewat server lokal (`http-server`, `localhost:5500`): kata sandi salah ditolak, akun owner masuk ke dashboard, refresh halaman tetap login
- Bisa dijelaskan: ya — form divalidasi dulu, lalu `signInWithEmailAndPassword` memeriksa akun ke Firebase dan `onAuthStateChanged` memberi tahu halaman setiap kali status login berubah

## Guard halaman owner dan tombol Keluar memakai Firebase (BE-02)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 03/12/2026
- Alur: Revisi
- Kondisi sebelum: `js/auth-guard.js` hanya memeriksa flag `sessionStorage`. Tombol Keluar hanya menghapus flag itu, sehingga setelah login Firebase sesi tetap hidup dan halaman login melempar pengguna kembali ke dashboard
- Prompt: “Migrasikan auth-guard.js ke status login Firebase tanpa mengubah nama fungsi yang dipakai halaman admin lain, dan perbaiki tombol Keluar yang tidak memutus sesi.”
- Dipakai: `requireLogin` (memakai `watchAuth`) dan `logout` (memakai `signOut`) di `js/auth-guard.js`
- Diubah: `setLoggedIn` dijadikan fungsi kosong dan `isLoggedIn` membaca `auth.currentUser`, hanya supaya import lama tidak error. Halaman admin lain tidak perlu diubah
- Hasil: Halaman admin baru tampil setelah Firebase memastikan ada sesi login; Keluar memutus sesi Firebase lalu kembali ke login tanpa terlempar lagi
- Pengujian: Login masuk ke dashboard, refresh tetap login, Keluar kembali ke login dan tidak terlempar balik, dashboard yang dibuka tanpa login diarahkan ke login (termasuk di jendela Incognito)
- Bisa dijelaskan: ya — guard menunggu `onAuthStateChanged`: kalau tidak ada user diarahkan ke login, kalau ada halaman ditampilkan. Ini hanya pengaman tampilan; pengaman data tetap Security Rules

## Deploy ke Firebase Hosting (BE-07)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 03/12/2026
- Alur: Revisi
- Kondisi sebelum: Situs hanya berjalan lokal dan belum ada alur untuk menayangkan folder Frontend lewat repo Backend
- Prompt: “Atur deploy ke Firebase Hosting dari repo Backend dengan file dari repo Frontend.”
- Dipakai: bagian `hosting` di `firebase.json` (`public` dan `ignore`), perintah `robocopy` dan `firebase deploy --only hosting`
- Diubah: `"public": "../Frontend"` ditolak CLI (`outside of project directory`), jadi Frontend disalin ke `Backend/public` sebelum deploy. `public/` dan `.firebase/` ditambahkan ke `.gitignore`. `README.md` dan `Instruction/**` dikecualikan dari deploy supaya dokumen internal tidak tayang
- Hasil: Situs dideploy ke `roengpi-cfc74.web.app` dari salinan Frontend terbaru
- Pengujian: `firebase deploy --only hosting` dijalankan dari terminal; pengecekan login owner di versi live menyusul setelah perubahan login digabung ke repo Frontend
- Bisa dijelaskan: ya — Hosting hanya mau mengunggah folder yang ada di dalam proyek, jadi Frontend disalin ke `public` lalu diunggah dengan `firebase deploy`

## Menu di Firestore, halaman Edit Menu, dan Security Rules (BE-03, BE-06)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 07/12/2026
- Alur: Revisi
- Kondisi sebelum: Daftar menu disimpan di localStorage lewat `js/data/menu-store.js` (ada komentar `TODO backend: ganti dengan js/services/menu-service.js`), sehingga tidak dibagi antar perangkat dan bisa diubah siapa pun lewat devtools
- Prompt: “Sambungkan halaman Edit Menu ke Firestore untuk tambah, ubah, dan hapus menu, lalu buat Security Rules: menu bisa dibaca publik, hanya owner yang boleh menulis, dengan validasi nama dan harga.”
- Dipakai: `getMenus`, `addMenu`, `updateMenu`, dan `deleteMenu` di `js/services/menu-service.js`; handler tambah, ubah, hapus di `js/pages/menu-edit.js`; fungsi `isOwner` dan `validMenu` di `firestore.rules`
- Diubah: Field `category` (kopi, nonkopi, roti) ditambahkan ke validasi rules karena dipakai kartu menu. Validasi nama dan harga tidak diulang di service karena sudah ada di form dan di rules. UID owner diisi manual dari Console. Database Firestore ternyata belum terbuat, jadi dibuat dari Console (Jakarta, production mode) sebelum rules di-deploy. Handler di `menu-edit.js` dijadikan `async` dan tampilan baru diperbarui setelah Firestore berhasil; kalau gagal tampil pesan galat
- Hasil: Menu tersimpan di collection `menus` dan tetap ada setelah refresh; menu bisa dibaca publik, sedangkan penulisan hanya diterima dari owner dengan data yang valid
- Pengujian: Menu yang ditambah lewat Edit Menu muncul sebagai dokumen di Firestore (tab Data) dan tetap ada setelah refresh; uji penolakan akses non-owner lewat Rules Playground belum dilakukan
- Bisa dijelaskan: ya — Edit Menu menulis ke Firestore, lalu rules di server memeriksa bahwa penulisnya owner (berdasarkan UID) dan datanya valid sebelum diterima

## Menu pembeli, kasir, dan beranda membaca menu dari Firestore (BE-03)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 07/12/2026
- Alur: Revisi
- Kondisi sebelum: Setelah Edit Menu pindah ke Firestore, `menu.js`, `kasir.js`, dan `homepage.js` masih memanggil `getMenus()` secara langsung sehingga menu baru tidak tampil di tiga halaman itu
- Prompt: “Ganti pembacaan menu di menu.js, kasir.js, dan homepage.js ke menu-service.js (Firestore).”
- Dipakai: `getMenus` di `js/services/menu-service.js` dipanggil dengan `await` di `js/pages/menu.js`, `js/pages/kasir.js`, dan `js/pages/homepage.js`
- Diubah: Karena `getMenus()` sekarang asynchronous, pemanggilannya diberi `await` dan `renderTopMenu` dijadikan `async`. `setTimeout` 400 ms yang pura-pura loading di `menu.js` diganti loading sungguhan, dan listener `storage` dihapus karena tidak relevan lagi. Daftar “Yang sering dipesan” masih memakai transaksi dummy, jadi urutan terlaris belum asli (menunggu BE-05)
- Hasil: Menu yang sama tampil di Edit Menu, menu pembeli, kasir, dan beranda dari Firestore; halaman publik bisa membaca tanpa login
- Pengujian: Chrome lewat server lokal: menu dari Firestore tampil di halaman menu pembeli (jendela Incognito tanpa login), kasir setelah login, dan beranda
- Bisa dijelaskan: ya — Firestore dibaca lewat internet, jadi `getMenus()` mengembalikan Promise yang harus ditunggu dengan `await` sebelum menu digambar

## Simpan transaksi kasir ke Firestore (BE-04)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5)
- Tanggal: 07/12/2026
- Alur: Revisi
- Kondisi sebelum: Tombol Simpan di `kasir.js` hanya menampilkan dialog dan mengosongkan pesanan tanpa menyimpan apa pun (ada komentar `TODO backend: simpan transaksi ... lewat transaction-service`)
- Prompt: “Buat transaction-service untuk menyimpan transaksi kasir ke Firestore (item dengan nama dan harga yang disalin, total, metode QRIS atau tunai, waktu server) beserta rules-nya, tanpa data pribadi pembeli.”
- Dipakai: `saveTransaction` di `js/services/transaction-service.js`; handler tombol Simpan di `js/pages/kasir.js`; fungsi `validTransaction` dan aturan `transactions` di `firestore.rules`
- Diubah: Handler Simpan dijadikan `async`, tombol dinonaktifkan selama menyimpan untuk mencegah klik ganda, dan kalau gagal pesanan tidak dikosongkan serta tampil pesan galat. `total` dihitung di service dari item, bukan dikirim dari form. Rules dibuat agar transaksi hanya bisa dibuat (tidak bisa diubah atau dihapus), hanya field `items`, `total`, `method`, dan `createdAt` yang diterima, dan hanya owner yang bisa membaca
- Hasil: Setiap transaksi disimpan sebagai satu dokumen di `transactions` dengan nama dan harga item yang disalin, sehingga riwayat tidak berubah saat harga menu diubah
- Pengujian: Belum dijalankan di browser; perlu dicek dokumen muncul di Firestore, total sesuai, dan harga lama tetap setelah harga menu diubah
- Bisa dijelaskan: belum — Simpan mengirim item (menuId, nama, harga, jumlah) dan metode bayar ke Firestore, lalu rules memastikan hanya owner dengan data valid yang bisa menulis
## Dashboard membaca transaksi dari Firestore (BE-05)
- Penulis: Muhammad Hisyam
- Tools AI: Claude (claude.ai chat, Sonnet 5.5) & Gemini
- Tanggal: 11/12/2026
- Alur: Revisi
- Kondisi sebelum: `js/pages/dashboard.js` masih mengambil riwayat transaksi dari `js/data/dummy-transactions.js` sehingga nominal pemasukan, rasio QRIS/Tunai, grafik, dan daftar transaksi terbaru belum mencerminkan transaksi asli dari kasir
- Prompt: “Tambahkan fungsi getTransactions di transaction-service.js untuk mengambil riwayat transaksi owner dari Firestore, lalu ganti sumber data di dashboard.js dari dummy-transactions.js ke Firestore.”
- Dipakai: `getTransactions` di `js/services/transaction-service.js`; pemanggilan `await getTransactions()` dan penyesuaian fungsi render di `js/pages/dashboard.js`
- Diubah: `getTransactions` mengurutkan dokumen `transactions` berdasarkan `createdAt` terbaru, memetakan field `method` menjadi `paymentMethod` agar cocok dengan struktur komponen UI frontend, serta mengonversi Firestore `Timestamp` ke objek `Date` JavaScript. Di `dashboard.js`, proses muat data dijadikan `async` setelah verifikasi `requireLogin()`
- Hasil: Seluruh ringkasan penjualan, perbandingan QRIS vs Tunai, grafik pemasukan, dan riwayat transaksi terbaru di dashboard dihitung langsung dari data Firestore
- Pengujian: Transaksi yang disimpan lewat halaman kasir langsung tampil dan terakumulasi di dashboard setelah halaman dimuat ulang
- Bisa dijelaskan: ya — `getTransactions` mengambil dokumen dari collection `transactions` menggunakan `getDocs` dengan `query` terurut berdasarkan `createdAt`, lalu `dashboard.js` menghitung agregasi pemasukan dari array hasil tersebut

## Pengujian simpan transaksi kasir dan sinkronisasi deploy (BE-04, BE-05, BE-07)
- Penulis: Muhammad Hisyam
- Tools AI: Gemini
- Tanggal: 11/12/2026
- Alur: Revisi
- Kondisi sebelum: Implementasi `BE-04` dan `BE-05` belum teruji menyeluruh di versi live (`roengpi-cfc74.web.app`), serta terdapat konflik merge pada `js/services/menu-service.js` saat menyatukan branch `be-transaksi-dashboard` dengan `main`
- Prompt: “Bantu selesaikan konflik merge menu-service.js dengan branch main, pastikan kasir.js memakai menu-service.js dan transaction-service.js, lalu sinkronkan salinan Frontend ke Backend/public dan deploy ke Firebase Hosting.”
- Dipakai: versi `Incoming` (`main`) pada `js/services/menu-service.js` agar parameter `menuId` tetap kompatibel dengan `menu-edit.js` dan `homepage.js`; `js/pages/kasir.js` dengan `getMenus()` dan `saveTransaction()`; perintah salin ke `Backend/public` (tanpa menyertakan folder `.git`) dan `firebase deploy --only hosting`
- Diubah: Konflik merge diselesaikan dengan mempertahankan fungsi CRUD menu dari `main` sambil menghubungkan `kasir.js` ke `saveTransaction()`. Folder `Backend/public` dibersihkan dan diisi ulang dari `Frontend` terbaru sebelum proses deploy agar versi hosting identik dengan kode lokal
- Hasil: Alur lengkap dari login owner, pemilihan menu dari Firestore, penyimpanan transaksi kasir (QRIS/Tunai), hingga rekap di dashboard berjalan normal pada domain produksi `roengpi-cfc74.web.app`
- Pengujian: Diuji langsung pada `roengpi-cfc74.web.app` (perangkat mobile dan desktop setelah hard reload): pesanan berhasil disimpan ke collection `transactions` dan nominalnya langsung muncul di halaman Dashboard
- Bisa dijelaskan: ya — setelah merge dengan `main`, kode di `Frontend` disalin bersih ke `Backend/public` dan diunggah lewat `firebase deploy --only hosting` sehingga layanan autentikasi, pembacaan menu, dan pencatatan transaksi berjalan penuh di server produksi