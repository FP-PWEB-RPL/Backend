# AI-LOG

Catatan penggunaan AI selama hackathon UAS Pemrograman Web (Personal Money Management, persona mahasiswa kos).
Entri ditambahkan di akhir file, satu entri per tugas yang menghasilkan atau mengubah kode.
Kalau tidak memakai AI sama sekali, ganti isi file ini dengan "tidak memakai AI".

**Aturan untuk AI:** sebelum menulis entri pertama di sebuah chat/sesi baru, tanya dulu "Kamu siapa? (nama)". Pakai jawabannya untuk baris `Penulis` di semua entri berikutnya di chat yang sama, jangan tanya lagi. Chat baru = tanya lagi.

Format entri:

```md
## <nama fitur / tugas singkat>
- Prompt: “<ringkasan prompt yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
```

---

## Ringkasan tools & alur kerja

- **Tools AI:** bebas (tidak harus Claude Code), dicatat per entri di baris `Tools AI`
- **Alur utama:** (A) kirim link Figma → AI membuat/menyesuaikan UI; (B) revisi langsung pada kode yang sudah ada
- **Stack:** HTML, CSS, JavaScript (tanpa framework)
- **Aturan kami:** setiap kode dari AI dibaca dulu, dijalankan di browser, dan baru dicatat di sini setelah bisa dijelaskan sendiri

## Daftar entri

| No | Tugas | Alur | File utama | Tanggal |
|----|-------|------|------------|---------|
| 1 | _(isi)_ | Figma / Revisi | _(isi)_ | _(isi)_ |

---

## Template entri

Salin salah satu template di bawah ke bagian **Entri**, isi, lalu hapus bagian yang tidak relevan.
Tiga baris pertama (Prompt, Dipakai, Diubah) tetap ada karena itu format wajib.

### Template A — Alur Figma

```md
## <nama fitur / tugas singkat>
- Penulis: <nama, ditanyakan ke user di awal chat>
- Tools AI: <nama tool + model>
- Tanggal: <DD/MM/YYYY>
- Alur: Figma
- Link Figma: <URL frame/section yang dikirim>
- Prompt: “<ringkasan prompt yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
- Hasil AI vs desain: <bagian yang sudah sesuai Figma / bagian yang meleset (warna, spacing, font, responsif)>
- Dibuat manual: <bagian yang tidak dari AI, mis. logika, validasi, localStorage>
- Pengujian: <dicek di browser apa, ukuran layar, skenario yang dicoba>
- Bisa dijelaskan: <ya/belum> — <satu kalimat cara kerja kode ini>
```

### Template B — Alur Revisi langsung

```md
## <nama fitur / tugas singkat>
- Penulis: <nama, ditanyakan ke user di awal chat>
- Tools AI: <nama tool + model>
- Tanggal: <DD/MM/YYYY>
- Alur: Revisi
- Kondisi sebelum: <masalah/bug/kekurangan yang ditemukan>
- Prompt: “<ringkasan prompt revisi yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
- Hasil: <perilaku setelah revisi, dibanding sebelumnya>
- Pengujian: <skenario yang dicoba, termasuk kasus tepi seperti input kosong atau nominal negatif>
- Bisa dijelaskan: <ya/belum> — <satu kalimat cara kerja perubahan ini>
```

### Contoh pengisian (hapus sebelum dikumpulkan)

```md
## Form tambah transaksi
- Penulis: Afrel
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 23/11/2026
- Alur: Figma
- Link Figma: https://www.figma.com/design/xxxx?node-id=12-34
- Prompt: “Buat form tambah transaksi sesuai frame ini, HTML/CSS/JS murni, mobile 360px.”
- Dipakai: struktur form dan styling kartu di index.html, styles.css
- Diubah: validasi nominal ditulis ulang sendiri di script.js (hasil AI menerima angka negatif); warna tombol disamakan dengan token Figma
- Hasil AI vs desain: layout sesuai; jarak antar field dan font label meleset, diperbaiki manual
- Dibuat manual: perhitungan saldo dan penyimpanan ke localStorage
- Pengujian: Chrome DevTools 360px dan 1280px; nominal kosong, 0, dan negatif menampilkan pesan error
- Bisa dijelaskan: ya — submit membaca input, divalidasi, lalu dimasukkan ke array transaksi dan dirender ulang
```

---

## Entri

<!-- Tambahkan entri baru di bawah garis ini, paling bawah = paling baru -->

## README repo GitHub
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 24/11/2026
- Alur: Revisi
- Kondisi sebelum: README.md masih kosong (hanya dibuat saat membuat struktur folder)
- Prompt: “Buatkan README untuk repo GitHub, isi dengan scope, struktur, dan perkiraan output.”
- Dipakai: seluruh isi README.md, disusun dari Instruction/PLAN.md (halaman, struktur folder, kontrak data, aturan akses)
- Diubah: belum ada
- Hasil: README berisi tujuan dan scope, tabel halaman, struktur folder, perkiraan hasil tiap halaman, kontrak data Firestore, cara menjalankan, dan tim
- Pengujian: belum ada (hanya teks, tidak dijalankan); isi dicocokkan dengan PLAN.md, tabel tim masih usulan dari PLAN §12
- Bisa dijelaskan: belum — perlu dibaca dan dikonfirmasi Afrel
