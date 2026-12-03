# Arsitektur aplikasi

## Stack

- Next.js 16.5.0 App Router, React 19.3.1, Node.js minimal 20.9.
- PostgreSQL di Neon melalui paket `pg`.
- CSS biasa, tanpa framework UI.
- `next.config.mjs` mengaktifkan `trailingSlash` agar URL lama tetap cocok.

Versi Next.js terpasang dapat berbeda dari pengetahuan umum agen. Sebelum menulis kode Next.js, baca panduan yang relevan di `node_modules/next/dist/docs/`, sesuai `AGENTS.md`.

## Alur render

```text
app/*/page.jsx
  → lib/site.js (memilih data dan halaman)
  → legacy/pages.mjs + legacy/layout.mjs (HTML halaman)
  → lib/LegacyPage.jsx (menampilkan HTML)
```

`lib/metadata.js` menurunkan metadata Next.js dari HTML halaman. `app/page.jsx`, `app/news/page.jsx`, `app/[slug]/page.jsx`, dan `app/tag/[slug]/page.jsx` memakai render dinamis karena data artikel berasal dari Neon. Halaman profil dan kontak bersifat statis.

## Lokasi perubahan

| Kebutuhan | File utama |
| --- | --- |
| Rute dan metadata | `app/`, `lib/metadata.js` |
| Data artikel dan pilihan halaman | `lib/site.js` |
| Markup halaman dan kartu artikel | `legacy/pages.mjs` |
| Header, footer, tautan dasar | `legacy/layout.mjs` |
| Konten bisnis dan galeri | `content/site.mjs` |
| Peta dan cerita interaktif | `legacy/atlas.mjs`, `legacy/beat.mjs`, `public/assets/js/` |
| Gaya utama | `app/style.css` dan salinan `public/assets/css/style.css` |
| Aset gambar | Alba Storage; URL dibentuk oleh `lib/asset-storage.mjs` dari `URL_ASSET_STORAGE` |

Jika mengubah gaya utama, jaga `app/style.css` dan `public/assets/css/style.css` tetap selaras karena keduanya dipakai oleh bagian situs yang berbeda.
