# Ambulance AL-LAIL Emergency Response

Website Next.js untuk layanan Ambulance AL-LAIL di Semarang. Konten dan tampilan berasal dari folder `Ambulance Al-Lail`; rute lama dipertahankan. Halaman artikel membaca data dari Neon saat runtime.

## Context proyek untuk agen coding

Mulai dari [`context/README.md`](context/README.md) untuk peta dokumentasi produk, arsitektur, konten, desain, data, dan alur kerja. Petunjuk untuk Codex dan agen yang mendukung format umum ada di [`AGENTS.md`](AGENTS.md); Claude, Gemini, Copilot, Cursor, Windsurf, Cline, dan Roo memiliki file masuk masing-masing yang mengarah ke context yang sama. Folder `context/` sengaja tidak diabaikan Git.

## Menjalankan lokal

Butuh Node.js 20.9 atau lebih baru.

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000` (atau port lain yang dipilih). Tanpa `DATABASE_URL`, mode pengembangan membaca snapshot lama di `content/articles.json`.

## Menyiapkan artikel di Neon

1. Di project Vercel, buka **Storage**, pilih **Neon**, buat database, lalu hubungkan resource ke project untuk environment **Production** dan **Development**. Gunakan region yang dekat dengan region Vercel Functions.
2. Pastikan koneksi menambahkan `DATABASE_URL` di **Settings → Environment Variables**. Jangan simpan URL database di kode atau kirim ke chat.
3. Salin `DATABASE_URL` dari Neon ke `.env.local` di komputer ini, atau gunakan `vercel env pull .env.local` jika Vercel CLI sudah terhubung. File ini diabaikan oleh `.gitignore`.
4. Jalankan `npm run db:seed`. Skrip ini membuat tabel dan memasukkan 67 artikel dari `content/articles.json`. Bila dijalankan ulang, artikel yang sudah ada tidak ditimpa.
5. Restart dev server agar environment variable baru terbaca, lalu cek `/news/` dan satu halaman artikel. Buat deployment Vercel baru agar koneksi yang baru ditambahkan berlaku di production.

Di production, `DATABASE_URL` wajib ada. Setelah impor, ubah artikel langsung di tabel `articles` Neon; `content/articles.json` hanya snapshot untuk impor awal dan fallback lokal sebelum koneksi dibuat.

## Template thumbnail artikel

Semua kartu artikel dan gambar utama memakai bingkai `article-thumb`: dasar putih, garis biru tipis, sudut membulat, serta aksen merah dan biru pada tepi bawah. Bingkai dibuat oleh CSS, jadi jangan menambah border atau logo pada berkas gambar baru.

- Siapkan gambar baru dengan rasio **16:9**, idealnya **1200 × 675 px** atau lebih besar. Kartu artikel selalu memotong gambar ke 16:9; gambar utama mempertahankan proporsinya sampai tinggi maksimal 520 px.
- Letakkan subjek utama di area tengah dan sisakan ruang sekitar 10% pada tiap tepi agar aman saat dipotong di layar kecil.
- Pilih foto ambulance, tim, perlengkapan, atau lokasi layanan yang jelas. Hindari teks panjang di dalam foto dan identitas pasien yang terlihat.
- Isi `imageAlt` dengan deskripsi isi foto. Path gambar tetap disimpan di kolom `image` tabel `articles`.

## Mengubah website

| Kebutuhan | Lokasi |
| --- | --- |
| Nomor telepon, email, alamat, media sosial, teks beranda | `content/site.mjs` |
| Artikel dan tag | Tabel `articles` di Neon; `content/articles.json` untuk impor awal |
| Susunan halaman dan komponen HTML | `legacy/pages.mjs`, `legacy/layout.mjs` |
| Peta dan cerita interaktif | `legacy/atlas.mjs`, `legacy/beat.mjs`, `public/assets/js/jelajah.js` |
| Gaya tampilan | `app/style.css`, `app/jelajah.css` |
| Foto dan aset publik | `public/assets/` |
| Rute Next.js dan metadata | `app/`, `lib/` |

Folder `legacy/` berisi generator markup asli. Next.js App Router mengelola rute dan metadata; komponen `lib/LegacyPage.jsx` menampilkan markup asal agar tampilan dan interaksi tetap konsisten.

## Branch dan Vercel

- `main`: branch produksi. Vercel Production Branch harus `main`.
- `develop`: branch pengembangan lokal. Jika dihubungkan ke Vercel, push ke branch ini menghasilkan Preview Deployment.
- Pengembangan dimulai dari `develop`; perubahan yang siap tayang digabungkan ke `main`.
- Framework Preset: Next.js. Build Command: `npm run build`. `DATABASE_URL` wajib tersedia saat halaman artikel dilayani di production.
- Tambahkan domain `emergencysemarang.com` hanya setelah pengalihan DNS disetujui dan website sudah ditinjau.

`content/site.mjs` saat ini menggunakan `https://emergencysemarang.com` untuk canonical URL dan Open Graph. Sebelum domain dialihkan, pastikan daftar kota layanan, foto, artikel, dan informasi bisnis telah ditinjau. Catatan rinci asal konten ada di README folder sumber.
