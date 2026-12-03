# Data dan deployment

## Neon

`lib/site.js` membaca `DATABASE_URL` melalui `pg` dan mengambil artikel dengan `is_published = true`, diurutkan menurut tanggal publikasi lalu slug. Opsi koneksi ada di `lib/db-options.mjs`. Di production, aplikasi membutuhkan `DATABASE_URL`; tanpa variabel itu, mode development memakai `content/articles.json`.

Tabel `articles` dibuat oleh `scripts/seed-articles.mjs`. Kolom penting: `slug`, `title`, `published_date`, `modified_date`, `seo_title`, `description`, `image`, `image_alt`, `tags` (JSONB), `body_html`, dan `is_published`. Skrip seed memakai `ON CONFLICT (slug) DO NOTHING`, jadi menjalankannya lagi tidak menimpa artikel yang sudah diubah di database. Periksa target database sebelum menjalankannya.

Untuk setup lokal, isi `.env.local` dengan `DATABASE_URL` dan `URL_ASSET_STORAGE=https://img.adhityaalba.com`. Variabel kedua adalah origin Alba Storage yang dapat diakses browser; aplikasi menambahkan path project `al-lail` dan nama aset. Tambahkan `API_ASSET_STORAGE_ALBA` hanya bila perlu mengunggah aset dari mesin lokal. `.env.example` menunjukkan contoh konfigurasi tanpa kredensial. Jangan menyalin URL database, kata sandi, atau isi `.env.local` ke repo, log, dokumentasi, atau chat. Pengecualian untuk API key Alba Storage yang diminta pemilik proyek ada di [panduan aset](assets.md). Setup proyek ini memakai environment variable; tidak perlu menghubungkan Neon atau Vercel ke konektor ChatGPT.

## Vercel

- Project: `lp-emergency-semarang` pada tim `ambulanceallail-7382`.
- `main` adalah branch produksi; `develop` untuk pengembangan dan, bila terhubung, preview.
- Framework: Next.js; build command `npm run build`.
- Pastikan `DATABASE_URL` dan `URL_ASSET_STORAGE` tersedia untuk environment Vercel yang melayani halaman artikel. Nilai `URL_ASSET_STORAGE` di production harus berupa `https://img.adhityaalba.com`. `API_ASSET_STORAGE_ALBA` hanya diperlukan oleh kode server yang melakukan upload, bukan untuk merender gambar publik. Perubahan environment variable membutuhkan deployment baru agar berlaku.
- `content/site.mjs` saat ini memakai `https://emergencysemarang.com` untuk canonical dan Open Graph. Cocokkan dengan domain produksi sebelum mengubah DNS atau metadata.

Status deployment harus diverifikasi dari Vercel atau status commit; keberhasilan push saja tidak membuktikan halaman runtime terhubung ke Neon. Periksa `/news/` dan satu halaman artikel setelah deployment.
