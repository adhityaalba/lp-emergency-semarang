# Ambulance AL-LAIL Emergency Response

Website Next.js untuk layanan Ambulance AL-LAIL di Semarang. Konten dan tampilan berasal dari folder `Ambulance Al-Lail`; rute lama dipertahankan. Seluruh halaman dibangun secara statis saat `next build`.

## Menjalankan lokal

Butuh Node.js 20.9 atau lebih baru.

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`. Verifikasi produksi lokal dengan `npm run build` lalu `npm run start`.

## Mengubah website

| Kebutuhan | Lokasi |
| --- | --- |
| Nomor telepon, email, alamat, media sosial, teks beranda | `content/site.mjs` |
| Artikel dan tag | `content/articles.json` |
| Susunan halaman dan komponen HTML | `legacy/pages.mjs`, `legacy/layout.mjs` |
| Peta dan cerita interaktif | `legacy/atlas.mjs`, `legacy/beat.mjs`, `public/assets/js/jelajah.js` |
| Gaya tampilan | `app/style.css`, `app/jelajah.css` |
| Foto dan aset publik | `public/assets/` |
| Rute Next.js dan metadata | `app/`, `lib/` |

Folder `legacy/` berisi generator markup asli. Next.js App Router mengelola rute, metadata, dan build statis; komponen `lib/LegacyPage.jsx` menampilkan markup asal agar tampilan dan interaksi tetap konsisten.

## Branch dan Vercel

- `main`: branch produksi. Vercel Production Branch harus `main`.
- `develop`: branch pengembangan lokal. Jika dihubungkan ke Vercel, push ke branch ini menghasilkan Preview Deployment.
- Pengembangan dimulai dari `develop`; perubahan yang siap tayang digabungkan ke `main`.
- Framework Preset: Next.js. Build Command: `npm run build`. Tidak memerlukan environment variable.
- Tambahkan domain `emergencysemarang.com` hanya setelah pengalihan DNS disetujui dan website sudah ditinjau.

`content/site.mjs` saat ini menggunakan `https://emergencysemarang.com` untuk canonical URL dan Open Graph. Sebelum domain dialihkan, pastikan daftar kota layanan, foto, artikel, dan informasi bisnis telah ditinjau. Catatan rinci asal konten ada di README folder sumber.
