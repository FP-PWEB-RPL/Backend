AGENTS.md
Proyek

Website katalog + kasir untuk Roengpi (usaha minuman, Medokan Ayu, Rungkut, Surabaya). Mata kuliah ER234302 Pemrograman Web, Kelompok 1. Repo ini adalah Frontend. Rencana lengkap ada di Instruction/PLAN.md.

Tech stack
Frontend: HTML, CSS, JavaScript murni (ES Modules). Tanpa framework, bundler, atau library UI.
Backend: Firebase (Authentication, Cloud Firestore, Hosting). Situs: roengpi.web.app.
Firebase SDK lewat CDN modular. Tambah library lain hanya kalau diminta eksplisit.
Halaman
Publik: Beranda, Menu (daftar menu dari Firestore), Kontak (WhatsApp + peta).
Owner (wajib login): Kasir, Dashboard, Edit Menu.
Aturan penting
Mobile-first, harus rapi di layar 360 px tanpa scroll horizontal.
Penghasilan tidak boleh tampil publik. Halaman Kasir, Dashboard, dan Edit Menu wajib di belakang login, dan data transactions tidak boleh dibaca publik.
Di luar lingkup: payment gateway, manajemen stok, cetak struk. Jangan dikerjakan.
Nominal uang disimpan sebagai bilangan bulat dan ditampilkan dengan Intl.NumberFormat('id-ID').
Nama dan harga menu disalin ke setiap transaksi, bukan hanya referensi ID.
Form divalidasi di JS dan pesan error tampil di halaman, bukan alert().
Halaman publik punya <title>, meta description, alt gambar, dan gambar pratinjau (Open Graph).
Kode dan komentar singkat dan mudah dijelaskan, karena akan ditanyakan saat ujian lisan.
Alur kerja
Figma: kalau diberi link Figma, ikuti desainnya (layout, warna, spacing, font) dan tanyakan kalau ada bagian yang tidak jelas.
Revisi: ubah hanya yang diminta. Jangan refactor atau mengubah bagian lain.
AI-LOG (wajib)

Setelah setiap tugas yang membuat atau mengubah kode, tambahkan entri di akhir Instruction/AI-LOG.md memakai template di file itu (Alur Figma atau Alur Revisi). Satu entri per tugas. Jangan menulis ulang atau menghapus entri lama.

Jangan
Jangan mengubah file di Instruction/ selain menambah entri AI-LOG.
Jangan commit atau push tanpa diminta.