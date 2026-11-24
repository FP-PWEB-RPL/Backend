# Roengpi — Website Katalog & Kasir

Website untuk **Roengpi**, usaha minuman di Medokan Ayu, Rungkut, Surabaya.
Proyek Akhir ER234302 Pemrograman Web (M), Kelompok 1. Repo ini adalah bagian **Frontend**.

- Situs: https://roengpi.web.app
- Rencana lengkap: [Instruction/PLAN.md](Instruction/PLAN.md)
- Catatan penggunaan AI: [Instruction/AI-LOG.md](Instruction/AI-LOG.md)

## Tech stack

- Frontend: HTML, CSS, JavaScript murni (ES Modules). Tanpa framework, bundler, atau library UI.
- Backend: Firebase (Authentication, Cloud Firestore, Hosting). Firebase SDK dimuat lewat CDN modular.

## Scope

**Tujuan**
- Pembeli bisa melihat menu terbaru tanpa owner mencetak ulang daftar menu.
- Owner bisa mencatat pembelian (kasir), melihat rekap penjualan per metode bayar (QRIS / tunai), dan mengubah menu.

**Halaman**

| Halaman | File | Akses |
|---------|------|-------|
| Beranda | `index.html` | Publik |
| Menu | `menu.html` | Publik |
| Kontak | `kontak.html` | Publik |
| Login | `admin/login.html` | Publik (form) |
| Kasir | `admin/kasir.html` | Owner |
| Dashboard | `admin/dashboard.html` | Owner |
| Edit Menu | `admin/menu-edit.html` | Owner |

**Aturan penting**
- Mobile-first, rapi di layar 360 px tanpa scroll horizontal.
- Penghasilan tidak tampil publik: Kasir, Dashboard, dan Edit Menu di belakang login, dan data `transactions` tidak bisa dibaca publik.
- Nominal uang disimpan sebagai bilangan bulat dan ditampilkan dengan `Intl.NumberFormat('id-ID')`.
- Nama dan harga menu disalin ke setiap transaksi, jadi rekap lama tidak berubah saat harga menu diubah.
- Form divalidasi di JavaScript, pesan error tampil di halaman (bukan `alert()`).

**Di luar lingkup:** payment gateway, manajemen stok, cetak struk.

## Struktur folder

```
.
├── index.html, menu.html, kontak.html, 404.html   # halaman publik
├── admin/                                          # halaman owner (wajib login)
│   ├── login.html
│   ├── kasir.html
│   ├── dashboard.html
│   └── menu-edit.html
├── css/
│   ├── base.css          # reset, variabel warna/font
│   ├── layout.css        # container, grid, navbar, sidebar, footer
│   ├── components.css    # button, card, input, modal, toast, tabel
│   └── pages/            # home, menu, kasir, dashboard
├── js/
│   ├── firebase-config.js    # initializeApp, export db & auth
│   ├── auth-guard.js         # redirect ke login jika belum login
│   ├── services/             # satu-satunya tempat memanggil Firestore
│   │   ├── menu-service.js
│   │   └── transaction-service.js
│   ├── utils/                # format.js, validate.js, dom.js
│   └── pages/                # logika tiap halaman
├── assets/
│   ├── img/                  # logo, foto produk, og-image
│   └── icons/                # favicon, ikon SVG
└── Instruction/              # PLAN, AGENTS, AI-LOG
```

File Firebase (`firebase.json`, `.firebaserc`, `firestore.rules`) dibuat saat `firebase init`.

## Perkiraan hasil

- **Beranda:** hero dengan logo dan tagline, tombol "Lihat Menu" dan "Hubungi Kami", menu favorit, jam buka.
- **Menu:** kartu menu dari Firestore dengan filter kategori (Kopi / Teh / Nonkopi) dan pencarian. Perubahan dari owner langsung muncul tanpa reload.
- **Kontak:** alamat, tombol WhatsApp, dan peta Google Maps.
- **Login:** form email dan password dengan validasi dan pesan error berbahasa Indonesia.
- **Kasir:** daftar minuman di kiri, rincian pesanan di kanan (di HP berupa bottom sheet). Tambah item, ubah jumlah, hitung total, pilih QRIS atau Tunai (kembalian dihitung otomatis), lalu simpan transaksi.
- **Dashboard:** filter harian / mingguan / bulanan, total pemasukan, pemasukan QRIS vs Tunai, grafik tren, dan 5 menu terlaris.
- **Edit Menu:** tambah, ubah, hapus, atau sembunyikan menu dengan form tervalidasi. Hasilnya langsung terlihat di halaman Menu.

## Data (Firestore)

- `menus`: `name`, `category`, `price`, `description`, `imageUrl`, `isAvailable`, `order`, `createdAt`, `updatedAt`
- `transactions`: `orderNo`, `items[]` (snapshot nama dan harga), `total`, `paymentMethod`, `cashReceived`, `change`, `orderType`, `createdAt`

Aturan akses: `menus` bisa dibaca publik dan hanya owner yang bisa menulis. `transactions` hanya bisa dibaca dan ditulis user yang login.

## Menjalankan

Tidak ada build. Karena memakai ES Modules, buka lewat server lokal, bukan `file://`:

```
npx serve .
```

Deploy: `firebase deploy` (butuh akses ke project Firebase).

## Tim

| Nama | Peran |
|------|-------|
| Afrel | Frontend |
| Hisyam | Backend (Firebase) |
| Iyo | UI/UX |
