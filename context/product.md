# Produk dan keputusan halaman

## Identitas

AL-LAIL Emergency Response adalah layanan ambulance berbasis di Semarang. Situs menonjolkan ketersediaan 24 jam, jangkauan dalam dan luar kota, serta jalur kontak telepon dan WhatsApp. Informasi bisnis, kontak, layanan, galeri, dan teks utama berada di `content/site.mjs`.

## Halaman dan alur pengunjung

- `/`: beranda, ringkasan layanan, cerita, wilayah layanan, alasan memilih AL-LAIL, galeri, artikel, dan CTA.
- `/about-us/`: profil dan cerita layanan.
- `/contact/`: informasi dan formulir kontak.
- `/news/`: daftar artikel dengan pencarian dan tombol muat lebih banyak.
- `/<slug>/`: detail artikel, konten, tag, serta artikel terkait.
- `/tag/<slug>/`: artikel menurut tag.

Rute lama WordPress dipertahankan melalui slug artikel. Tautan telepon dan WhatsApp adalah jalur konversi utama; jangan mengubah nomor atau pesan tanpa memeriksa `content/site.mjs` dan hasil render.

## Keputusan yang sudah diterapkan

- Section **Armada Kami** dan tautan navigasi ke section tersebut telah dihapus. Foto armada masih boleh tampil pada galeri atau artikel.
- Bilah informasi di atas header tidak ditampilkan; header utama memuat navigasi, nomor darurat, dan WhatsApp.
- Artikel aktif dibaca dari Neon saat runtime. Snapshot WordPress di `content/articles.json` hanya untuk impor awal dan fallback pengembangan tanpa database.
- Kartu dan gambar utama artikel memakai bingkai thumbnail bersama. Rinciannya ada di [Konten dan desain](content-and-design.md).

## Asal materi

Situs ini adalah migrasi dari WordPress. Materi artikel, gambar, dan slug asal dipertahankan untuk kontinuitas konten dan URL. Backup awal pernah diberikan sebagai folder lokal `/Volumes/SSDROG/Backup EmergencySemarang/4Des2026`; path itu mungkin tidak tersedia di komputer lain. Untuk perubahan berjalan, cek sumber di repo dan Neon.
