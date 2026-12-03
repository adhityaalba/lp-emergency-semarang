## Instruksi agen untuk repo ini

1. Baca `context/README.md` sebelum mengerjakan tugas, lalu buka dokumen context yang relevan. Folder `context/` adalah dokumentasi bersama yang harus ikut disimpan di repo.
2. Jika implementasi berubah, perbarui dokumen context terkait dalam pekerjaan yang sama. Cocokkan fakta teknis dengan kode yang ada; jangan menebak dari framework versi lain.
3. Jangan menaruh URL database, kata sandi, atau isi `.env.local` dalam context maupun file instruksi agen. Pengecualian atas permintaan pemilik proyek: API key Alba Storage untuk project `al-lail` dicatat di `context/assets.md`; jangan gandakan nilainya di file lain.

## Persetujuan untuk aktivitas Git

Sebelum melakukan aktivitas Git apa pun, jelaskan tindakan yang ingin dilakukan dan tunggu persetujuan eksplisit dari pengguna. Ini mencakup pemeriksaan baca-saja (`status`, `diff`, `log`, remote), perubahan branch atau riwayat, push, dan aktivitas pull request lewat alat apa pun. Satu persetujuan dapat mencakup beberapa tindakan yang disebutkan bersama. Minta persetujuan baru untuk tindakan di luar cakupan tersebut.

## Peta kode dengan graphify

Pada awal setiap chat atau sesi agen di folder proyek ini, jalankan `graphify update .` dari root repo. Jika gagal, sebutkan sekali dan lanjutkan. Sebelum pencarian atau pembacaan source pertama untuk pertanyaan tentang kode, jalankan `graphify query "<pertanyaan>"`; gunakan `graphify path` atau `graphify explain` bila hubungan kode perlu ditelusuri. Setelah mengubah kode, jalankan lagi `graphify update .`. Output `graphify-out/` bersifat lokal dan diabaikan; folder `context/` tidak diabaikan.

<!-- postman-cli:installation:start -->
Postman CLI terpasang di perangkat ini dan dapat dipakai untuk pekerjaan API bila relevan.
<!-- postman-cli:installation:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
