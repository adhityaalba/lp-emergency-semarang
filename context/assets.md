# Aset gambar dan video

## Lokasi dan URL

Gambar dan video situs disimpan di project `al-lail` pada Alba Storage. URL publik mengikuti pola `https://img.adhityaalba.com/al-lail/<nama-file>`. Jangan menyimpan aset baru di `public/`, `app/`, atau direktori lain di repo. File sumber boleh berada sementara di luar repo selama proses upload.

`URL_ASSET_STORAGE` berisi origin publik `https://img.adhityaalba.com`; helper `lib/asset-storage.mjs` menambahkan nama project dan nama file untuk gambar lama yang masih dicatat sebagai path logis `/assets/img/...`. `API_ASSET_STORAGE_ALBA` adalah key project `al-lail` untuk upload, ganti, atau hapus aset. Set key ini di `.env.local` saat perlu mengunggah dari mesin lokal, atau sebagai secret di deployment bila ada fitur upload server. Pemilik proyek meminta key dicatat di context ini agar agen coding dapat langsung menggunakannya. Jangan gandakan nilainya di source code atau log.

```dotenv
API_ASSET_STORAGE_ALBA=alba_28b05d9b_SnmG2Xt24tPE5lA7Hu5FEvC4LhAvzXbznu-_P5Z9J80
```

Seluruh 94 gambar lama sudah diunggah ke project publik `al-lail`. Tidak ada video lokal saat migrasi. Dua sumber PNG (`favicon` dan `og`) dikonversi lossless ke WebP sebelum upload; URL publiknya masing-masing berakhir `img--favicon.webp` dan `img--og.webp`.

## Alur saat menambah aset

1. Pilih nama file unik tanpa spasi. Untuk gambar lama, nama storage memakai `img--` diikuti path relatif dengan pemisah folder diganti `--`, misalnya `galeri/1.webp` menjadi `img--galeri--1.webp`.
2. Upload file ke project `al-lail` melalui API dengan key `API_ASSET_STORAGE_ALBA`. Contoh untuk WebP:

   ```bash
   ASSET_FILE=/path/di-luar-repo/foto.webp
   ASSET_NAME=img--foto.webp
   curl --fail-with-body -X POST \
     -H "Authorization: Bearer $API_ASSET_STORAGE_ALBA" \
     -H "Content-Type: image/webp" \
     --data-binary "@$ASSET_FILE" \
     "https://img.adhityaalba.com/al-lail/$ASSET_NAME"
   ```

   Sesuaikan `Content-Type` dengan format file, misalnya `image/svg+xml` atau `video/mp4`. Respons upload baru harus `201`. Jika `409`, gunakan nama lain; gunakan `PUT` hanya bila memang ingin mengganti aset yang sudah ada. Saat migrasi, CDN storage mengembalikan `404` untuk `POST` ke URL berakhiran `.png`, `.jpg`, dan `.jpeg`, meski API key valid. Konversi gambar jenis itu ke WebP sebelum upload, atau pastikan rute CDN sudah diperbaiki. Jangan mengubah ekstensi tanpa mengonversi isi file. Jika API mengembalikan `404` untuk format lain, periksa rute layanan storage sebelum mengubah kode situs.
3. Bentuk URL publik dari origin, project, dan nama file; respons upload saat migrasi pernah berisi origin internal. Buka URL publik tersebut dan pastikan respons `200` serta isinya benar.
4. Baru setelah itu pakai URL publik di `src`, `srcset`, tautan galeri, metadata, atau data konten. Contoh: `<img src="https://img.adhityaalba.com/al-lail/img--foto.webp" alt="Deskripsi foto">`. Untuk gambar lama yang memakai helper `assetUrl()`, pertahankan path logisnya agar mapping yang sudah ada tetap konsisten.
5. Perbarui `content/image-sizes.json` bila gambar baru dipakai oleh helper yang membutuhkan dimensi. Jangan menyalin file aset ke dalam repo.

Artikel lama di tabel `articles` dan snapshot `content/articles.json` masih menyimpan path logis gambar; `lib/asset-storage.mjs` menerjemahkannya saat render. Gambar baru boleh memakai URL publik langsung. Setelah mengubah referensi, periksa beranda, `/news/`, satu artikel, dan metadata gambarnya. Jangan mengambil atau mengunggah ulang aset yang URL publiknya sudah berfungsi.
