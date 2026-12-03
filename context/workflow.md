# Alur kerja agen coding

## Sebelum mengubah kode

1. Baca `AGENTS.md` dan [indeks context](README.md), lalu dokumen yang sesuai tugas.
2. Jalankan `graphify update .` pada awal sesi di root proyek; gunakan `graphify query` sebelum pencarian source pertama untuk memahami hubungan kode.
3. Untuk kode Next.js, baca panduan relevan di `node_modules/next/dist/docs/` sebelum mengedit. Jangan mengandalkan asumsi dari versi Next.js lain.

## Menjalankan lokal

```bash
npm ci
npm run dev -- -p 3018 -H 127.0.0.1
npm run build
```

Port 3018 adalah port yang dipakai proyek ini pada sesi terakhir, bukan jaminan selalu tersedia. Periksa port yang sedang digunakan dan pilih port berbeda untuk setiap proyek lokal yang berjalan. Jika build dan dev server memakai direktori `.next` yang sama, hentikan dev server saat build lalu jalankan kembali pada port semula.

## Verifikasi perubahan

- Periksa halaman yang diubah dan setidaknya satu contoh pada ukuran desktop serta mobile jika perubahan menyentuh tampilan.
- Untuk perubahan artikel atau database, periksa `/news/`, satu detail artikel, dan perilaku ketika data tidak tersedia.
- Jalankan `npm run build` untuk perubahan Next.js atau data yang berpengaruh pada produksi.
- Perbarui dokumen context yang terkait jika perilaku, keputusan, atau lokasi sumber berubah.
- Jalankan `graphify update .` setelah mengubah kode.

## Git dan publikasi

Aturan utama berada di `AGENTS.md`: sebelum aktivitas Git apa pun, termasuk `status`, `diff`, `log`, fetch, commit, push, merge, atau PR, jelaskan tindakan yang akan dilakukan dan tunggu persetujuan eksplisit pengguna. Persetujuan hanya berlaku untuk cakupan tindakan yang dijelaskan. Jangan memasukkan `.env.local` atau kredensial ke commit, kecuali API key Alba Storage di `context/assets.md` yang secara khusus diminta pemilik proyek untuk dicatat dan dipublikasikan bersama context.

Folder `context/` dan file instruksi agen adalah dokumentasi repo yang sengaja dapat dilacak Git. `graphify-out/`, `.next/`, `node_modules/`, dan `.env.local` tetap lokal sesuai `.gitignore`.
