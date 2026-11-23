# Plan Frontend — Website Roengpi

> Proyek Akhir ER234302 Pemrograman Web (M) · Kelompok 1
> Mitra: **Roengpi** (minuman, Medokan Ayu, Rungkut, Surabaya) · Owner: Nicholaus
> Tech stack FE: **HTML + CSS + JavaScript murni** (tanpa framework/library UI)
> Backend: **Firebase** (Authentication, Cloud Firestore, Hosting) → `roengpi.web.app`

---

## 1. Tujuan & batasan

**Yang harus dicapai (dari proposal):**
- Pembeli bisa melihat menu terbaru tanpa owner cetak ulang daftar menu.
- Owner bisa mencatat pembelian (kasir), melihat rekap penjualan per metode bayar (QRIS / tunai), dan mengubah menu.

**Kriteria keberhasilan (D5):**
1. Transaksi dari kasir tercatat dan muncul di dashboard.
2. Menu bisa diubah dengan mudah, dan perubahan langsung terlihat di halaman menu publik.
3. Kasir bekerja semestinya (tambah item, ubah jumlah, hitung total, simpan transaksi).

**Di luar lingkup (D4):** payment gateway, manajemen stok, cetak struk. Jangan dikerjakan walau ada waktu sisa.

**Paket wajib (D2) yang menyentuh FE:**
- [ ] Rapi di layar HP **360 px** tanpa scroll horizontal
- [ ] Halaman **kontak** dengan link WhatsApp dan/atau peta lokasi
- [ ] SEO dasar: `<title>`, meta description, `alt` gambar, gambar pratinjau (Open Graph)
- [ ] Minimal **satu formulir dengan validasi** yang menampilkan pesan error di halaman
- [ ] Konten asli mitra (logo, foto produk, harga, alamat), bukan lorem ipsum
- [ ] Deploy dengan HTTPS (Firebase Hosting otomatis HTTPS)

> ⚠️ **Catatan:** Daftar halaman di proposal (D1) belum memuat halaman **Kontak**, padahal wajib di D2. Plan ini menambahkannya (bisa digabung sebagai section di Beranda + halaman tersendiri).
>
> ⚠️ Owner minta **penghasilan tidak boleh tampil publik** → Dashboard, Kasir, dan Edit Menu wajib di belakang login, dan aturan Firestore harus menolak baca transaksi oleh publik.

---

## 2. Peta halaman

| # | Halaman | File | Akses | Isi utama |
|---|---------|------|-------|-----------|
| 1 | Beranda | `index.html` | Publik | Hero + logo, highlight menu, jam buka, CTA ke Menu & Kontak |
| 2 | Menu | `menu.html` | Publik | Daftar menu dari Firestore, filter kategori (Kopi/Teh/Nonkopi), pencarian |
| 3 | Kontak | `kontak.html` | Publik | Alamat, tombol WhatsApp, embed Google Maps |
| 4 | Login | `admin/login.html` | Publik (form) | Login owner (email + password) — **form utama dengan validasi** |
| 5 | Kasir | `admin/kasir.html` | Owner | Grid menu + keranjang, pilih QRIS/Tunai, simpan transaksi |
| 6 | Dashboard | `admin/dashboard.html` | Owner | Total penjualan, QRIS vs Tunai, tren, menu terlaris |
| 7 | Edit Menu | `admin/menu-edit.html` | Owner | Tambah / ubah / hapus / sembunyikan menu — **form kedua dengan validasi** |

Navigasi:
- **Publik:** navbar atas (Beranda · Menu · Kontak), hamburger di HP.
- **Admin:** sidebar kiri di desktop (Beranda · Kasir · Menu · Dashboard · Edit Menu · Keluar), berubah jadi bottom-nav / drawer di HP — sesuai wireframe dashboard.

---

## 3. Struktur folder

```
roengpi/
├── index.html
├── menu.html
├── kontak.html
├── 404.html
├── admin/
│   ├── login.html
│   ├── kasir.html
│   ├── dashboard.html
│   └── menu-edit.html
├── css/
│   ├── base.css          # reset, variabel warna/font, tipografi
│   ├── layout.css        # container, grid, navbar, sidebar, footer
│   ├── components.css    # button, card, badge, input, modal, toast, tabel
│   └── pages/
│       ├── home.css
│       ├── menu.css
│       ├── kasir.css
│       └── dashboard.css
├── js/
│   ├── firebase-config.js   # initializeApp + export db, auth
│   ├── auth-guard.js        # redirect ke login kalau belum login
│   ├── services/
│   │   ├── menu-service.js         # CRUD koleksi menu
│   │   └── transaction-service.js  # simpan & query transaksi
│   ├── utils/
│   │   ├── format.js        # formatRupiah, formatTanggal
│   │   ├── validate.js      # helper validasi form
│   │   └── dom.js           # helper render, toast, loading
│   └── pages/
│       ├── menu.js
│       ├── login.js
│       ├── kasir.js
│       ├── dashboard.js
│       └── menu-edit.js
├── assets/
│   ├── img/                 # logo, foto produk, og-image.jpg (1200×630)
│   └── icons/               # favicon, ikon SVG
├── firebase.json
├── firestore.rules
├── .firebaserc
├── README.md
└── AI-LOG.md
```

Prinsip:
- Semua JS memakai **ES Modules** (`<script type="module">`), tanpa bundler.
- Firebase SDK dimuat via **CDN modular** (`https://www.gstatic.com/firebasejs/<versi>/firebase-app.js`, `firebase-auth.js`, `firebase-firestore.js`). Pakai versi terbaru dari dokumentasi Firebase dan samakan versinya di semua import.
- FE **tidak** memanggil Firestore langsung dari file halaman; semua lewat `services/` supaya bagian FE dan BE jelas batasnya saat ujian lisan.

---

## 4. Kontrak data dengan Backend (Firestore)

Disepakati bersama Hisyam (BE) sebelum minggu 5. Proposal menyebut String untuk menu dan Int untuk harga/transaksi — di Firestore keduanya `string` dan `number` (simpan rupiah sebagai **bilangan bulat**, tanpa desimal).

### Koleksi `menus`
```js
{
  name: "Kopi Susu",          // string, wajib
  category: "kopi",           // "kopi" | "teh" | "nonkopi"
  price: 18000,               // number (int), > 0
  description: "…",           // string, opsional
  imageUrl: "assets/img/kopi-susu.jpg", // string, opsional
  isAvailable: true,          // boolean — false = disembunyikan dari menu publik & kasir
  order: 1,                   // number, urutan tampil
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Koleksi `transactions`
```js
{
  orderNo: "20261123-001",     // string, dibuat di FE (tanggal + urutan harian)
  items: [                     // snapshot saat transaksi, BUKAN referensi
    { menuId: "abc", name: "Kopi Susu", price: 18000, qty: 2, subtotal: 36000 }
  ],
  totalItems: 5,               // number
  total: 74000,                // number (int)
  paymentMethod: "qris",       // "qris" | "tunai"
  cashReceived: 100000,        // number, hanya untuk tunai
  change: 26000,               // number, hanya untuk tunai
  orderType: "dine_in",        // "dine_in" | "take_away" (opsional, dari wireframe)
  createdAt: Timestamp         // serverTimestamp()
}
```

> Nama & harga item disalin ke transaksi supaya rekap lama tidak berubah saat owner mengubah harga menu.

### Aturan keamanan (dikerjakan BE, FE perlu tahu)
- `menus`: **read** publik, **write** hanya user login (owner).
- `transactions`: **read & write** hanya user login. Publik tidak bisa baca → penghasilan aman.
- Akun owner dibuat manual di Firebase Console (tidak ada halaman daftar).

---

## 5. Desain visual

- **Mobile-first**: tulis CSS untuk 360 px dulu, lalu `@media (min-width: 768px)` dan `(min-width: 1024px)`.
- Variabel CSS di `base.css`:
  ```css
  :root {
    --color-primary: …;   /* ambil dari warna logo/neon box Roengpi */
    --color-bg: #fafafa;
    --color-text: #1a1a1a;
    --color-muted: #6b6b6b;
    --color-success: …;   /* QRIS */
    --color-accent: …;    /* Tunai */
    --radius: 8px;
    --space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px;
    --font-body: system-ui, sans-serif;
  }
  ```
- Layout pakai **Flexbox + CSS Grid** (`grid-template-columns: repeat(auto-fill, minmax(150px, 1fr))` untuk kartu menu).
- Semua gambar `max-width: 100%`; tabel lebar dibungkus `overflow-x: auto` di dalam kartunya (yang scroll tabelnya, bukan halaman).
- Ahmad (UI/UX) finalisasi warna, font, dan ikon dari wireframe sebelum minggu 4.

---

## 6. Rincian per halaman

### 6.1 Beranda (`index.html`)
- Hero: logo, nama, tagline, tombol "Lihat Menu" & "Hubungi Kami".
- Section "Menu Favorit": 3–4 item (bisa statis dulu, nanti ambil dari Firestore `order` teratas).
- Section info: alamat singkat, jam buka, link ke Kontak.
- Footer: alamat, link WhatsApp, © Roengpi.

### 6.2 Menu publik (`menu.html` + `js/pages/menu.js`)
- Ambil `menus` where `isAvailable == true`, urut `order`.
- Pakai `onSnapshot` supaya perubahan dari owner langsung muncul tanpa reload.
- Filter chip kategori (Semua / Kopi / Teh / Nonkopi) + kolom pencarian nama — filter dilakukan di client.
- State: loading (skeleton), kosong ("Menu belum tersedia"), error (pesan + tombol coba lagi).
- **Tidak** menampilkan data transaksi apa pun.

### 6.3 Kontak (`kontak.html`)
- Alamat lengkap: Jl. Raya Medokan Sawah No.31, Medokan Ayu, Rungkut, Surabaya 60295.
- Tombol WhatsApp: `https://wa.me/6282143265465?text=Halo%20Roengpi` (konfirmasi dulu ke owner nomor ini boleh dipublikasikan).
- `<iframe>` Google Maps embed, `loading="lazy"`, lebar 100%.

### 6.4 Login (`admin/login.html` + `js/pages/login.js`)
- Form email + password → `signInWithEmailAndPassword`.
- **Validasi (memenuhi syarat D2):**
  - Email kosong / format salah → pesan di bawah input.
  - Password kosong / < 6 karakter → pesan di bawah input.
  - Error Firebase (`auth/invalid-credential`, `auth/too-many-requests`, dll.) diterjemahkan ke Bahasa Indonesia dan tampil di atas tombol.
- Tombol disabled + teks "Memproses…" saat request berjalan.
- Kalau sudah login → langsung redirect ke `kasir.html`.

### 6.5 Auth guard (`js/auth-guard.js`)
- Dipanggil paling awal di setiap halaman admin.
- `onAuthStateChanged`: kalau `null` → `location.replace('login.html')`; kalau ada → tampilkan `<body>` (sembunyikan dulu dengan class `is-loading` supaya konten tidak berkedip).
- Ekspor fungsi `logout()` untuk tombol Keluar.

### 6.6 Kasir (`admin/kasir.html` + `js/pages/kasir.js`) — fitur dinamis utama
Mengikuti wireframe: kiri daftar minuman, kanan rincian pesanan.

**Kiri – Daftar minuman**
- Pencarian + chip kategori (sama seperti halaman menu, reuse fungsi filter).
- Kartu menu: kategori, nama, harga, tombol `+`.

**Kanan – Rincian pesanan**
- Header: nomor order, tombol **Reset**.
- Pilihan "Minum di tempat / Bawa pulang" + nomor meja (opsional).
- Daftar item: nama, harga satuan, stepper `− qty +`, subtotal. Qty 0 → item dihapus.
- Ringkasan: jumlah menu & item, subtotal, **Total bayar**.
- Tombol **Lanjut pembayaran** → modal:
  - Pilih **QRIS** atau **Tunai**.
  - Tunai: input uang diterima, kembalian dihitung otomatis; validasi uang ≥ total.
  - Tombol "Simpan transaksi" → `transaction-service.create()` → toast sukses → keranjang reset, nomor order naik.

**State keranjang** (di memori, objek JS):
```js
const cart = new Map(); // menuId -> { menuId, name, price, qty }
```
Fungsi murni yang gampang dijelaskan & dites: `addItem`, `changeQty`, `removeItem`, `getTotals`, `resetCart`. Render ulang panel kanan setiap kali state berubah.

**Mobile (360 px):** grid menu penuh di atas, keranjang jadi **bottom sheet** dengan bar ringkas "3 item · Rp74.000 ▸" yang bisa diketuk.

**Penanganan gagal simpan:** tombol tetap aktif lagi, keranjang tidak dihapus, tampilkan pesan error — jangan sampai transaksi hilang diam-diam.

### 6.7 Dashboard (`admin/dashboard.html` + `js/pages/dashboard.js`)
Mengikuti wireframe:
- **Filter periode:** Harian / Mingguan / Bulanan + navigasi tanggal `‹ 13 Nov 2026 ›`.
- **3 kartu ringkasan:** Total pemasukan (+ jumlah transaksi), Pemasukan QRIS (+ % dari total), Pemasukan Tunai (+ %).
- **Tren pemasukan:** grafik batang. Karena tanpa library, buat sendiri dengan **SVG** atau `<div>` ber-tinggi persen (lebih mudah dijelaskan saat ujian).
- **Metode pembayaran:** dua progress bar QRIS vs Tunai.
- **Menu paling laris:** tabel No · Nama · Jumlah terjual · Pemasukan · bar popularitas (top 5).
- Tombol **Ekspor CSV** (opsional, mengganti rekap Excel owner — buat `Blob` dari data periode).

Alur data:
1. Hitung `start`/`end` dari periode yang dipilih.
2. Query `transactions` where `createdAt >= start && createdAt < end`.
3. Agregasi di client: `reduce` untuk total per metode, per hari/jam (tren), dan per `menuId` (terlaris).

> Untuk skala UMKM mikro, agregasi di client cukup. Jika nanti data sangat banyak, BE bisa menambah dokumen ringkasan harian — tapi itu bukan target proyek ini.

### 6.8 Edit Menu (`admin/menu-edit.html` + `js/pages/menu-edit.js`)
- Tabel/daftar semua menu (termasuk yang disembunyikan) dengan toggle **Tersedia**, tombol **Edit**, **Hapus** (konfirmasi dengan modal buatan sendiri, bukan `confirm()` bawaan).
- Tombol **+ Tambah menu** → form (modal atau panel):
  - Nama (wajib, 2–40 karakter, tidak boleh duplikat).
  - Kategori (wajib, select).
  - Harga (wajib, bilangan bulat, ≥ 1000).
  - Deskripsi (opsional, maks 120 karakter).
  - URL/nama file gambar (opsional). *Upload ke Firebase Storage tidak wajib; kalau ingin ditambahkan, diskusikan dengan BE karena Storage mungkin butuh paket berbayar.*
- Pesan error tampil di bawah tiap field; tombol simpan disabled saat proses.
- Perubahan langsung terlihat di `menu.html` (karena pakai `onSnapshot`) — ini yang didemokan ke mitra untuk kriteria D5 #2.

---

## 7. Utilitas bersama

```js
// js/utils/format.js
export const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export const formatTanggal = (date) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
```

```js
// js/utils/validate.js — pola yang sama dipakai di login & edit menu
export function showError(input, message) { /* tambah class .is-invalid + isi <small> */ }
export function clearError(input) { /* hapus class + kosongkan <small> */ }
export function validateForm(form, rules) { /* return true/false */ }
```

Komponen UI cukup fungsi kecil di `dom.js`: `showToast(msg, type)`, `openModal(id)`, `closeModal(id)`, `setLoading(button, bool)`.

---

## 8. SEO & aksesibilitas (halaman publik)

Setiap halaman publik punya:
```html
<html lang="id">
<title>Menu — Roengpi | Minuman Dingin Medokan Ayu</title>
<meta name="description" content="Daftar menu minuman Roengpi di Medokan Ayu, Rungkut, Surabaya.">
<meta property="og:title" content="Roengpi">
<meta property="og:description" content="…">
<meta property="og:image" content="https://roengpi.web.app/assets/img/og-image.jpg">
<meta property="og:url" content="https://roengpi.web.app/menu.html">
<link rel="icon" href="/assets/icons/favicon.png">
```
- Semua `<img>` punya `alt` yang deskriptif ("Es Kopi Susu Roengpi dalam gelas plastik").
- Halaman admin diberi `<meta name="robots" content="noindex">`.
- Pakai elemen semantik (`header`, `nav`, `main`, `section`, `footer`), `label` untuk setiap input, kontras warna cukup, tombol bisa difokus keyboard.

---

## 9. Deploy

1. `npm i -g firebase-tools` → `firebase login` → `firebase init hosting firestore`.
2. Public directory: root proyek (atau `public/` jika dipindah), **bukan** SPA (pilih "No" untuk rewrite ke index.html).
3. `firebase deploy` → `https://roengpi.web.app`.
4. Pakai **preview channel** (`firebase hosting:channel:deploy demo`) untuk demo ke mitra sebelum rilis.
5. Serah terima: tambahkan email owner sebagai Owner di proyek Firebase & collaborator di repo GitHub.

---

## 10. Timeline FE (dipetakan ke rencana kerja proposal)

| Minggu | Target FE | Luaran yang bisa dicek |
|--------|-----------|------------------------|
| 3 | Finalisasi wireframe + design token (warna, font) bersama Ahmad | Wireframe disetujui mitra, `base.css` |
| 4 | Halaman statis: Beranda, Menu (data dummy), Kontak, layout admin, responsif 360 px | Link preview channel untuk demo pertama |
| 5 | `firebase-config.js`, login + auth guard, Menu publik dari Firestore, Edit Menu CRUD | Owner bisa login & ubah menu |
| 6 | Kasir (keranjang + pembayaran + simpan) dan Dashboard (agregasi + grafik); perbaikan dari umpan balik mitra | Transaksi muncul di dashboard |
| 7 | SEO, alt teks, og-image, konten asli, uji di HP, deploy produksi | `roengpi.web.app` live, dokumen serah terima |
| 8 | Bersih-bersih kode, lengkapi komentar & AI-LOG, latihan menjelaskan kode | Repo final |

---

## 11. Checklist pengujian sebelum serah terima

**Fungsional**
- [ ] Tambah menu di Edit Menu → muncul di halaman Menu publik & Kasir.
- [ ] Sembunyikan menu → hilang dari publik & Kasir, masih ada di Edit Menu.
- [ ] Kasir: tambah, ubah qty, hapus item, reset — total selalu benar.
- [ ] Bayar tunai: uang kurang ditolak, kembalian benar.
- [ ] Transaksi QRIS & tunai tersimpan dan terhitung terpisah di Dashboard.
- [ ] Ganti harga menu → transaksi lama tetap memakai harga lama.
- [ ] Filter Harian/Mingguan/Bulanan menghasilkan angka yang cocok dengan hitung manual.

**Keamanan**
- [ ] Buka `admin/kasir.html` tanpa login → dilempar ke login.
- [ ] Coba baca `transactions` tanpa login (dari console browser) → ditolak rules.
- [ ] Logout benar-benar mengakhiri sesi.

**Tampilan & wajib D2**
- [ ] Semua halaman di 360 px (Chrome DevTools) tanpa scroll horizontal.
- [ ] Uji di HP asli owner.
- [ ] Form login & edit menu menampilkan pesan error di halaman.
- [ ] Link WhatsApp dan peta berfungsi.
- [ ] Preview link saat dibagikan di WhatsApp menampilkan og-image.
- [ ] Lighthouse: SEO & Accessibility ≥ 90.

---

## 12. Pembagian & catatan ujian lisan

| Anggota | Bagian kode yang dijelaskan |
|---------|-----------------------------|
| Afrel (FE) | `js/pages/kasir.js` (state keranjang & render), `js/pages/dashboard.js` (agregasi & grafik), `js/utils/validate.js`, CSS layout responsif |
| Hisyam (BE) | `js/firebase-config.js`, `js/services/*.js`, `firestore.rules`, `js/auth-guard.js` |
| Ahmad (UI/UX) | Wireframe, `css/base.css` & `components.css`, halaman Beranda & Kontak, SEO/aksesibilitas |

> Usulan pembagian ini perlu dikonfirmasi kelompok — di proposal kolom "Bagian kode" masih kosong.

- Setiap potongan kode dari AI dicatat di `AI-LOG.md` (tanggal, prompt singkat, file, apa yang diubah, sudah dipahami/dites).
- Biasakan commit kecil dengan pesan jelas per anggota supaya riwayat kontribusi terlihat.