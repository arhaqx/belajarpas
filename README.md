# BelajarPas — Kuis Gaya Belajar (Landing Page & Mini App)

Aplikasi web statis (landing page + kuis gaya belajar 8 soal) untuk produk fiktif **BelajarPas** yang ditujukan bagi siswa SMA dan mahasiswa.

## Fitur Utama
- **Landing Page responsif (mobile-first):** Judul/Hero, Masalah yang diselesaikan, Manfaat, Preview 3 gaya belajar (Visual, Auditori, Kinestetik), Cara Kerja 3 langkah, dan CTA ke kuis.
- **Kuis 8 Pertanyaan:** Navigasi interaktif dengan progress bar, tombol kembali/lanjut, serta penilaian otomatis termasuk penanganan skor seri (gaya belajar kombinasi).
- **Formulir Nama & Email (Dummy):** Validasi nama & format email sebelum hasil ditampilkan (tidak menyimpan data ke database/server).
- **Halaman Hasil Personal:** Menampilkan sapaan nama, gaya belajar dominan, persentase ketiga gaya belajar, 4 tips belajar praktis, dan tombol salin hasil.
- **Simulasi Tracking (UTM & Meta Pixel Demo):** Otomatis membaca parameter UTM dari URL dan mencatat simulasi event `PageView`, `ViewContent`, `Lead`, dan `CompleteRegistration` pada drawer demo (tanpa Pixel ID atau akun asli).

## Cara Menjalankan Lokal
Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:
```bash
npx serve .
```

## Cara Deploy Cepat (Gratis)
- **Vercel:** Upload/hubungkan folder ini ke Vercel (`npx vercel` atau import repo GitHub).
- **Netlify Drop:** Drag & drop folder `belajarpas` ke https://app.netlify.com/drop untuk langsung mendapat URL live.
- **GitHub Pages:** Push ke repository GitHub publik lalu aktifkan Settings → Pages → Branch `main`.
