# Konten dan desain

## Sumber konten

- Informasi bisnis, layanan, wilayah, galeri, FAQ, dan testimoni: `content/site.mjs`.
- Artikel yang dipublikasikan: tabel `articles` di Neon. `content/articles.json` adalah snapshot WordPress untuk impor awal dan fallback lokal.
- Semua 94 foto dan gambar proyek tersimpan di Alba Storage publik pada project `al-lail`; file gambar tidak lagi disimpan di `public/assets/img/`. Panduan untuk aset baru ada di [Aset gambar dan video](assets.md).
- Path gambar artikel tetap tersimpan di kolom `image` sebagai path logis `/assets/img/artikel/...`; teks alternatifnya di `image_alt` dan dipakai sebagai `imageAlt` saat render. Helper `lib/asset-storage.mjs` mengubah path itu menjadi URL storage saat halaman dibuat, termasuk gambar di isi artikel.
- Nama aset di storage mengikuti pola `img--` + path relatif dari folder gambar dengan pemisah direktori diganti `--`. Contoh: `/assets/img/galeri/1.webp` menjadi `https://img.adhityaalba.com/al-lail/img--galeri--1.webp`. Sumber PNG untuk favicon dan gambar Open Graph sudah dikonversi ke WebP.

Pertahankan slug artikel bila URL lama sudah beredar. Periksa perubahan judul, deskripsi, alt, dan tag pada halaman daftar, detail, metadata, dan tautan terkait. Jangan menaruh identitas pasien yang terlihat dalam foto baru.

## Bahasa visual

Gaya situs memakai navy `#14233a`, biru utama `#0a6cf0`, merah aksen `#d3121b`, latar putih, sudut membulat, dan bayangan ringan. Token aktual ada di `app/style.css`; gunakan token itu saat membuat komponen baru agar selaras dengan UI yang ada.

## Template thumbnail artikel

Markup kartu dan gambar utama menggunakan helper `articleThumb` di `legacy/pages.mjs`. Kelas bersama `.article-thumb` di `app/style.css` membuat dasar putih, padding dalam 6 px, garis biru tipis, sudut membulat, bayangan halus, serta garis merah–biru pada tepi bawah. Jangan menambahkan bingkai atau logo kedua ke file gambar baru.

| Penggunaan | Aturan tampilan |
| --- | --- |
| Kartu artikel `.post-card__media` | Rasio 16:9 dan `object-fit: cover`; gambar dapat terpotong |
| Gambar utama `.article-cover` | Proporsi gambar dipertahankan, tinggi maksimal 520 px |
| File gambar baru | Ideal 1200 × 675 px atau lebih besar, komposisi utama di tengah |

Sisakan sekitar 10% ruang aman pada tepi gambar. Pilih foto ambulance, tim, perlengkapan, atau lokasi layanan yang jelas. Hindari teks panjang yang tertanam dalam foto; beberapa gambar warisan WordPress sudah memiliki teks, jadi jangan menambah lapisan teks baru di CSS tanpa meninjau gambar yang ada. Isi alt dengan deskripsi gambar, bukan pengulangan judul artikel.

## Banner layanan 24 jam

Bagian “Kenapa Memilih Kami?” menggunakan `img--banner-24-jam.webp` di Alba Storage project `al-lail`, berukuran 1024 × 1536 piksel. Path logis `/assets/img/banner-24-jam.webp` digunakan untuk gambar dan tautan pembesaran di `legacy/pages.mjs`; dimensi dicatat di `content/image-sizes.json`.
