# Context proyek

Dokumentasi ini adalah rujukan bersama untuk agen coding yang bekerja di repo Ambulance AL-LAIL Emergency Response. Baca halaman ini dulu, lalu pilih dokumen sesuai tugas. Detail implementasi tetap perlu dicek pada kode sebelum mengubahnya.

| Tugas | Baca |
| --- | --- |
| Memahami produk, halaman, dan keputusan yang sudah dibuat | [Produk](product.md) |
| Mengubah rute, render halaman, atau struktur kode | [Arsitektur](architecture.md) |
| Mengubah teks, artikel, foto, atau thumbnail | [Konten dan desain](content-and-design.md) |
| Menambah atau mengganti gambar dan video | [Aset gambar dan video](assets.md) |
| Mengubah Neon, impor artikel, atau environment | [Data dan deployment](data-and-deployment.md) |
| Menjalankan lokal, verifikasi, atau aktivitas Git | [Alur kerja](workflow.md) |

## Prinsip pemeliharaan

- Perbarui dokumen terkait saat keputusan produk atau perilaku kode berubah. Hindari catatan sementara seperti status task atau nilai secret.
- Simpan penjelasan lengkap di folder ini. File `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, dan adapter lain hanya mengarahkan agen ke sini serta mengulang batasan penting.
- Jangan masukkan `DATABASE_URL`, kata sandi, atau isi `.env.local` ke dokumentasi. Pengecualian atas permintaan pemilik proyek: API key Alba Storage untuk project `al-lail` dicatat di [panduan aset](assets.md). Jangan gandakan key itu di dokumen lain.
- Jika dokumen berbeda dari implementasi, periksa kode dan sesuaikan dokumentasi dalam pekerjaan yang sama.
