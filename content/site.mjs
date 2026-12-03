// Semua informasi bisnis dan teks halaman utama ada di file ini.
// Ubah di sini, lalu jalankan ulang `npm start`.

export const site = {
  name: 'Ambulance AL-LAIL',
  fullName: 'AL-LAIL Emergency Response',
  tagline: 'Cepat, Sigap, Terjangkau',
  url: 'https://emergencysemarang.com', // dipakai untuk canonical & Open Graph
  // Nomor utama: dipakai semua tombol WhatsApp dan telepon.
  phone: '6285741542388',
  phoneDisplay: '0857-4154-2388',
  email: 'ambulanceallail@gmail.com',
  address: 'Jl. Karang Sari 3 No. 3 RT.05 RW.03, Kel. Karangkidul, Kec. Semarang Tengah, Kota Semarang 50136',
  mapQuery: 'Jl. Karang sari 3 No. 3 RT.05 RW.03, Kel. Karangkidul, Kec.Semarang Tengah, Kota Semarang Kode Pos 50136',
  instagram: { handle: '@allail_smg', url: 'https://www.instagram.com/allail_smg' },
  tiktok: { handle: '@allailsemarang', url: 'https://www.tiktok.com/@allailsemarang' },
  // Google Tag Manager situs lama: GTM-PFK8NLMD. Dikosongkan agar kunjungan lokal
  // tidak masuk ke statistik. Isi kembali saat website sudah siap dipublikasikan.
  gtmId: '',
};

export const home = {
  seoTitle: 'Layanan Ambulance Terdekat - AL-LAIL',
  description: 'Butuh mobil ambulance terdekat? Melayani 24 jam dengan tim medis profesional. Ambulance AL-LAIL Semarang: antar jemput pasien, mobil jenazah, sewa alat kesehatan, dan siaga event.',
  intro: 'Jasa Ambulance Terdekat AL-LAIL Emergency merupakan perusahaan yang bergerak di bidang layanan kesehatan dan kedukaan, khususnya layanan mobil ambulance terdekat, dengan jaringan besar di seluruh Indonesia.',
  highlights: ['Layanan Cepat', 'Driver Profesional', 'Harga Kompetitif'],
  heroLead: 'Antar jemput pasien, mobil jenazah, sewa alat kesehatan, hingga siaga event. Berbasis di Semarang, melayani dalam dan luar kota.',
};

// `message` adalah teks yang otomatis terisi di WhatsApp saat tombol ditekan.
export const services = [
  { id: 'kontrol', icon: 'calendar', title: 'Antar Jemput Pasien Kontrol', button: 'Pesan Antar-Jemput', message: 'Pesan Antar Jemput Pasien Kontrol',
    text: 'Penjemputan dan pengantaran pasien untuk jadwal kontrol rutin ke rumah sakit atau klinik, dalam maupun luar kota.' },
  { id: 'igd', icon: 'ambulance', title: 'Antar Pasien IGD / Pulang Opname', button: 'Pesan Antar Pasien', message: 'Antar Pasien IGD/Pulang Opname',
    text: 'Mengantar pasien menuju IGD, rujukan antar rumah sakit, atau pulang ke rumah setelah rawat inap.' },
  { id: 'mobil-jenazah', icon: 'van', title: 'Mobil Jenazah Dalam & Luar Kota', button: 'Pesan Mobil Jenazah', message: 'Mobil Jenazah Dalam & Luar Kota',
    text: 'Armada mobil jenazah untuk wilayah Semarang hingga perjalanan antar kota dan antar provinsi.' },
  { id: 'antar-jenazah', icon: 'heart', title: 'Pengantaran Jenazah', button: 'Pesan Antar Jenazah', message: 'Pengantaran Jenazah',
    text: 'Pemindahan dan pengantaran jenazah ke rumah duka atau pemakaman dengan penanganan penuh hormat.' },
  { id: 'alkes', icon: 'kit', title: 'Sewa Alat Kesehatan', button: 'Pesan Sewa Alat', message: 'Sewa Alat Kesehatan',
    text: 'Penyewaan alat kesehatan untuk mendukung perawatan pasien di rumah (home care).' },
  { id: 'event', icon: 'flag', title: 'Kegiatan / Event Lainnya', button: 'Pesan untuk Event', message: 'untuk event',
    text: 'Ambulance siaga untuk acara olahraga, konser, kegiatan instansi, dan event lainnya.' },
];

export const coverage = [
  { icon: 'pill', title: 'Obat & Perawatan Kesehatan', sub: 'Medicine & Health Care' },
  { icon: 'stethoscope', title: 'Layanan Dokter & Perawat', sub: 'Doctor & Nurse Service' },
  { icon: 'tooth', title: 'Layanan Perawatan Gigi', sub: 'Dental Care Service' },
  { icon: 'kit', title: 'Peralatan Medis', sub: 'Medical Equipment' },
];

// Titik keberangkatan di peta "Melayani Seluruh Wilayah".
export const origin = { name: 'Semarang', lat: -6.98, lon: 110.42 };

// Tiga jalur di peta. `img` = nama file foto di public/assets/img/rute/.
// `cities` = contoh tujuan yang bisa dipilih pengunjung (tambah/hapus sesuai layanan nyata).
// `message`: teks WhatsApp; {kota} diganti nama kota yang dipilih.
export const routes = [
  { img: 'darat', icon: 'ambulance', title: 'Jalur Darat', message: 'Ambulance Jalur Darat dari Semarang ke {kota}',
    text: 'Penjemputan dan pengantaran pasien maupun jenazah, dalam dan luar kota.', alt: 'Ambulance AL-LAIL siaga di lapangan',
    cities: [
      { name: 'Jakarta', lat: -6.2, lon: 106.82 },
      { name: 'Bandung', lat: -6.91, lon: 107.61 },
      { name: 'Cirebon', lat: -6.71, lon: 108.56 },
      { name: 'Yogyakarta', lat: -7.8, lon: 110.37 },
      { name: 'Solo', lat: -7.57, lon: 110.82 },
      { name: 'Surabaya', lat: -7.26, lon: 112.75 },
      { name: 'Malang', lat: -7.98, lon: 112.63 },
    ] },
  { img: 'pulau', icon: 'ship', title: 'Antar Pulau', message: 'Ambulance Antar Pulau dari Semarang ke {kota}',
    text: 'Perjalanan lintas pulau, ambulance ikut menyeberang dengan kapal feri.', alt: 'Ambulance di dek kapal feri',
    cities: [
      { name: 'Lampung', lat: -5.43, lon: 105.26 },
      { name: 'Palembang', lat: -2.99, lon: 104.76 },
      { name: 'Pontianak', lat: -0.03, lon: 109.34 },
      { name: 'Banjarmasin', lat: -3.32, lon: 114.59 },
      { name: 'Denpasar', lat: -8.65, lon: 115.22 },
      { name: 'Mataram', lat: -8.58, lon: 116.1 },
    ] },
  { img: 'bandara', icon: 'plane', title: 'Bandara', message: 'Ambulance penjemputan di Bandara {kota}',
    text: 'Penjemputan dan pendampingan pasien di bandara.', alt: 'Ambulance AL-LAIL di samping pesawat medis di apron bandara',
    cities: [
      { name: 'Adi Soemarmo, Solo', lat: -7.516, lon: 110.757 },
      { name: 'YIA, Yogyakarta', lat: -7.9, lon: 110.058 },
      { name: 'Ahmad Yani, Semarang', lat: -6.973, lon: 110.374 },
    ] },
];

export const about = {
  summary: 'Layanan Ambulance AL-LAIL Emergency Response adalah perusahaan penyedia layanan ambulance yang berlokasi di Semarang, Jawa Tengah. Kami siap melayani berbagai kebutuhan masyarakat dalam hal transportasi medis.',
  story: [
    'Ambulance AL-LAIL Emergency Response berawal dari dunia relawan yang kami jalani selama kurang lebih 3–4 tahun. Tidak lama kemudian wabah Covid-19 merebak hampir merata di seluruh Indonesia, bahkan dunia.',
    'Seiring berjalannya waktu, makin banyak orang yang terkena penyakit tersebut dan perlu diperiksa lebih lanjut di rumah sakit. Karena banyaknya yang sakit, armada ambulance untuk membawa mereka ke rumah sakit mulai sulit didapat. Dari situlah hati kami terpanggil untuk mewujudkan sebuah ambulance.',
  ],
  // Babak cerita di beranda. Foto: public/assets/img/cerita/1-3.webp dan siaga.webp (tanpa latar).
  // Babak terakhir otomatis memakai teks `commitment` di bawah.
  chapters: [
    { word: 'Relawan', tag: '3–4 tahun sebagai relawan', title: 'Berawal dari relawan', alt: 'Penumpang berkursi roda dan pendampingnya di samping ambulance di bandara',
      text: 'Ambulance AL-LAIL Emergency Response berawal dari dunia relawan yang kami jalani selama kurang lebih 3–4 tahun.' },
    { word: 'Pandemi', tag: 'Armada sulit didapat', title: 'Wabah Covid-19', alt: 'Tim membantu pasien berpindah ke brankar',
      text: 'Wabah Covid-19 merebak hampir merata di seluruh Indonesia, bahkan dunia. Makin banyak orang perlu diperiksa lebih lanjut di rumah sakit, dan armada ambulance mulai sulit didapat.' },
    { word: 'Terpanggil', tag: 'Mewujudkan ambulance', title: 'Hati kami terpanggil', alt: 'Ambulance AL-LAIL bermotif garis merah dan hijau',
      text: 'Dari situlah hati kami terpanggil untuk mewujudkan sebuah ambulance.' },
    { word: 'Siaga', title: 'Kini siaga untuk Anda', alt: 'Mobil ambulance AL-LAIL putih dengan lampu menyala' },
  ],
  commitment: 'Ambulance AL-LAIL Emergency Response berkomitmen untuk memberikan layanan ambulance yang profesional dan terpercaya. Kami selalu mengedepankan keselamatan dan kenyamanan pasien dalam setiap pelayanannya.',
};

export const why = {
  text: 'AL-LAIL adalah layanan mobil ambulance yang siap membantu dalam situasi darurat maupun kebutuhan transportasi medis. Dengan tim profesional dan armada lengkap, kami beroperasi 24 jam untuk memastikan pasien mendapatkan pertolongan dengan cepat dan aman.',
  points: [
    { icon: 'clock', title: 'Siap 24/7' },
    { icon: 'map', title: 'Jangkauan Luas' },
    { icon: 'users', title: 'Tim Medis Berpengalaman' },
    { icon: 'kit', title: 'Fasilitas Lengkap' },
    { icon: 'bolt', title: 'Layanan Cepat & Responsif' },
  ],
};

// Armada yang tampil di bagian "Armada Kami".
export const fleet = [
  { img: 'hyundai-igd', name: 'Hyundai H-1', use: 'Siaga di Instalasi Gawat Darurat', alt: 'Ambulance Hyundai AL-LAIL di jalur Instalasi Gawat Darurat' },
  { img: 'hyundai-malam', name: 'Hyundai H-1', use: 'Penjemputan siang & malam', alt: 'Ambulance Hyundai AL-LAIL di area IGD pada malam hari dengan lampu menyala' },
  { img: 'nissan-bandara', name: 'Nissan Evalia', use: 'Penjemputan di bandara', alt: 'Ambulance Nissan AL-LAIL di apron bandara' },
  { img: 'nissan-event', name: 'Nissan Evalia', use: 'Siaga acara & event', alt: 'Ambulance Nissan AL-LAIL siaga di depan panggung acara' },
];

// Urutan di sini = urutan tampil. `galleryPreview` foto pertama terlihat langsung,
// sisanya muncul setelah tombol "Lihat semua foto" ditekan.
export const galleryPreview = 8;
export const gallery = [
  { n: 11, alt: 'Ambulance AL-LAIL di pintu masuk rumah sakit dengan lampu menyala' },
  { n: 1, alt: 'Ambulance AL-LAIL di depan gedung IGD rumah sakit' },
  { n: 2, alt: 'Ambulance AL-LAIL mendampingi pesawat medis di apron bandara' },
  { n: 13, alt: 'Armada ambulance AL-LAIL siap berangkat' },
  { n: 14, alt: 'Ambulance AL-LAIL di depan kantor PLN' },
  { n: 5, alt: 'Ambulance di dek kapal feri untuk perjalanan antar pulau' },
  { n: 15, alt: 'Ambulance AL-LAIL siaga di lapangan saat kegiatan luar ruang' },
  { n: 7, alt: 'Ambulance AL-LAIL siaga di acara Rembuk Tani' },
  { n: 3, alt: 'Ambulance AL-LAIL di samping pesawat penumpang' },
  { n: 9, alt: 'Ambulance AL-LAIL di jalur Instalasi Gawat Darurat' },
  { n: 10, alt: 'Ambulance AL-LAIL siaga di area IGD pada malam hari' },
  { n: 12, alt: 'Ambulance AL-LAIL di area penurunan pasien rumah sakit' },
  { n: 4, alt: 'Ambulance AL-LAIL siaga di depan panggung acara' },
  { n: 16, alt: 'Armada ambulance AL-LAIL dengan lampu rotator menyala' },
  { n: 6, alt: 'Armada ambulance AL-LAIL saat cuaca hujan' },
  { n: 8, alt: 'Ambulance AL-LAIL bersama mobil pemadam kebakaran' },
];

export const faq = [
  { q: 'Apakah layanan tersedia 24 jam?', a: 'Ya. AL-LAIL siaga 24 jam untuk situasi darurat maupun kebutuhan transportasi medis.' },
  { q: 'Bagaimana cara memesan ambulance?', a: 'Telepon atau kirim pesan WhatsApp ke 0857-4154-2388. Anda juga bisa mengisi formulir pemesanan di website ini, lalu isiannya terkirim lewat WhatsApp.' },
  { q: 'Apakah melayani perjalanan luar kota?', a: 'Ya. Antar jemput pasien dan mobil jenazah tersedia untuk dalam maupun luar kota.' },
  { q: 'Layanan apa saja yang tersedia?', a: 'Antar jemput pasien kontrol, antar pasien IGD atau pulang opname, mobil dan pengantaran jenazah, sewa alat kesehatan, home care, serta siaga untuk kegiatan atau event.' },
  { q: 'Di mana lokasi AL-LAIL?', a: 'Jl. Karang Sari 3 No. 3 RT.05 RW.03, Kel. Karangkidul, Kec. Semarang Tengah, Kota Semarang 50136.' },
];

export const testimonials = [
  { name: 'Wahyu', text: 'Kami sangat puas dengan layanan dari AL-LAIL Emergency Response yang profesional dan cepat tanggap serta sangat paham apa saja yang harus disiapkan, dan jaringan RS mereka sangat luas dan terpercaya.' },
  { name: 'Putri', text: 'Terima kasih ya Mas, Mas benar-benar banyak membantu kami, sejak pertama kali mengontak, memberikan solusi sampai akhirnya Bapak bisa mendapat pertolongan medis.' },
  { name: 'Agus', text: 'Pelayanan luar biasa dan sangat membantu sehingga orang tua kami bisa tertolong dengan cepat.' },
];
