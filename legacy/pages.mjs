import { site, home, services, about, why, fleet, gallery, galleryPreview, faq, testimonials } from '../content/site.mjs';
import { page, esc, wa, tel, ext, fmtDate, breadcrumb, ctaBand } from './layout.mjs';
import { icon } from './icons.mjs';
import { beatSection } from './beat.mjs';
import { atlasSection } from './atlas.mjs';

let sizes = {};
export const setSizes = (s) => { sizes = s; };

const img = (src, alt, { lazy = true, cls = '' } = {}) => {
  const [w, h] = sizes[src] || [];
  return `<img src="${src}" alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ''}${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
};

const head = (eyebrow, title, text = '', { center = false } = {}) => `
<div class="section-head${center ? ' section-head--center' : ''}">
  <p class="eyebrow">${eyebrow}</p>
  <h2>${title}</h2>
  ${text ? `<p>${text}</p>` : ''}
</div>`;

// Judul bagian dengan tautan "lihat semua" di sisi kanan.
const headRow = (eyebrow, title, href, label) => `
<div class="head-row">
  ${head(eyebrow, title)}
  <a class="link-more" href="${href}">${label} ${icon('arrow')}</a>
</div>`;

const card = (a, level = 'h3') => `
<article class="post-card" data-search="${esc(`${a.title} ${a.tags.map((t) => t.name).join(' ')}`.toLowerCase())}">
  ${a.image ? `<div class="post-card__media">${img(a.image, a.imageAlt)}</div>` : ''}
  <div class="post-card__body">
    <p class="meta"><time datetime="${a.date}">${fmtDate(a.date)}</time></p>
    <${level}><a href="/${a.slug}/">${esc(a.title)}</a></${level}>
    <p>${esc(a.description)}</p>
    <span class="post-card__more" aria-hidden="true">Baca selengkapnya ${icon('arrow')}</span>
  </div>
</article>`;

// Bidang formulir pemesanan; dipakai di beranda (ringkas) dan halaman kontak.
const field = (id, label, control, error) => `
<div class="field">
  <label for="${id}">${label}${error ? ' <span aria-hidden="true">*</span>' : ''}</label>
  ${control}
  ${error ? `<p class="error" id="${id}-error" hidden>${error}</p>` : ''}
</div>`;

const serviceSelect = (id) => `<select id="${id}" name="layanan" required><option value="">Pilih layanan</option>${services.map((s) => `<option>${esc(s.title)}</option>`).join('')}</select>`;

const quickBooking = () => `
<section class="booking" aria-labelledby="booking-title">
  <div class="container">
    <form class="booking__card" data-wa-form data-phone="${site.phone}" novalidate>
      <div class="booking__title">
        <span class="booking__badge">${icon('ambulance')}</span>
        <div><h2 id="booking-title">Pesan Ambulance</h2><p>Terkirim lewat WhatsApp</p></div>
      </div>
      ${field('q-layanan', 'Layanan', serviceSelect('q-layanan'), 'Mohon pilih layanan.')}
      <div class="trip">
        <span class="trip__pin trip__pin--from" aria-hidden="true"></span>
        ${field('q-jemput', 'Lokasi penjemputan', '<input id="q-jemput" name="jemput" placeholder="Rumah / rumah sakit" required>', 'Mohon isi lokasi penjemputan.')}
        <span class="trip__line" aria-hidden="true"></span>
        <span class="trip__pin trip__pin--to" aria-hidden="true">${icon('pin')}</span>
        ${field('q-tujuan', 'Tujuan', '<input id="q-tujuan" name="tujuan" placeholder="Boleh dikosongkan">')}
      </div>
      <button class="btn btn--primary" type="submit"><span>Pesan Sekarang</span>${icon('arrow')}</button>
      <noscript><p><a href="${wa()}">Chat langsung via WhatsApp</a></p></noscript>
    </form>
  </div>
</section>`;

// Garis detak jantung sebagai aksen.
const pulseLine = '<svg class="ecg" viewBox="0 0 260 36" fill="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M2 22h70l8-10 9 20 11-30 11 27 7-12 6 5h134"/></svg>';

const serviceSection = () => `
<section class="section" id="layanan">
  <div class="container">
    ${head('Layanan Kami', 'Pilih layanan yang <span>Anda butuhkan</span>', 'Setiap tombol membuka WhatsApp dengan pesan yang sudah terisi sesuai layanan.', { center: true })}
    <ul class="grid grid--3">
      ${services.map((s) => `
      <li class="service">
        <div class="service__media">${img(`/assets/img/layanan/${s.id}.webp`, s.title)}</div>
        <div class="service__body">
          <span class="icon-box icon-box--solid">${icon(s.icon)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          <a class="btn btn--soft" href="${wa(s.message)}" ${ext}><span>${esc(s.button)}</span>${icon('arrow')}</a>
        </div>
      </li>`).join('')}
    </ul>
  </div>
</section>`;

const photo = (src, alt) => {
  const [w, h] = sizes[src];
  return `<img src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async" draggable="false">`;
};

const fleetSection = () => `
<section class="section" id="armada">
  <div class="container">
    ${headRow('Armada Kami', 'Armada siap <span>berangkat</span>', '/#galeri', 'Lihat galeri')}
    <ul class="grid grid--4">
      ${fleet.map((f) => `
      <li class="unit">
        ${img(`/assets/img/armada/${f.img}.webp`, f.alt)}
        <div class="unit__body">
          <h3>${esc(f.name)}</h3>
          <p>${esc(f.use)}</p>
          <a class="btn btn--outline btn--sm" href="${wa(`Ambulance (${f.name})`)}" ${ext}><span>Tanya armada</span>${icon('arrow')}</a>
        </div>
      </li>`).join('')}
    </ul>
  </div>
</section>`;

const gallerySection = () => `
<section class="section" id="galeri">
  <div class="container">
    ${head('Galeri Kami', 'Armada dan kegiatan <span>di lapangan</span>', 'Dokumentasi penjemputan di rumah sakit dan bandara, perjalanan antar pulau, hingga siaga di berbagai acara.', { center: true })}
    <ul class="gallery">
      ${gallery.map((g, i) => `<li${i >= galleryPreview ? ' data-extra' : ''}><a href="/assets/img/galeri/${g.n}.webp" data-lightbox>${img(`/assets/img/galeri/${g.n}.webp`, g.alt)}</a></li>`).join('')}
    </ul>
    <p class="center"><button type="button" class="btn btn--outline" id="galeri-semua" aria-expanded="false" hidden><span>Lihat semua foto (${gallery.length})</span></button></p>
  </div>
  <dialog class="lightbox" aria-label="Pratinjau foto">
    <button type="button" class="lightbox__btn lightbox__close" aria-label="Tutup">${icon('close')}</button>
    <button type="button" class="lightbox__btn lightbox__prev" aria-label="Foto sebelumnya">${icon('left')}</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button type="button" class="lightbox__btn lightbox__next" aria-label="Foto berikutnya">${icon('right')}</button>
  </dialog>
</section>`;

const whySection = () => `
<section class="section section--tint" id="keunggulan">
  <div class="container split split--why">
    <figure class="flyer">
      <a href="/assets/img/flyer.webp" target="_blank" rel="noopener">${img('/assets/img/flyer.webp', `Brosur layanan transportasi ambulance AL-LAIL: antar jemput pasien dalam dan luar kota, antar jemput pasien kontrol, penyewaan alat kesehatan, home care, serta kegiatan event. Telepon dan WhatsApp ${site.phoneDisplay}.`)}</a>
      <figcaption>Brosur layanan, ketuk untuk memperbesar</figcaption>
    </figure>
    <div>
      ${head('Kenapa Memilih Kami?', 'Butuh layanan ambulance terdekat? <span>Kami hadir untuk Anda!</span>', esc(why.text))}
      <ul class="why">${why.points.map((p) => `<li><span class="icon-box">${icon(p.icon)}</span>${esc(p.title)}</li>`).join('')}</ul>
    </div>
  </div>
</section>`;

const testimonialSection = (tint = false) => `
<section class="section${tint ? ' section--tint' : ''}" id="testimoni">
  <div class="container">
    ${head('Testimonial', 'Cerita dari keluarga <span>yang kami bantu</span>', '', { center: true })}
    <ul class="grid grid--3 quotes">
      ${testimonials.map((t) => `<li><figure>${icon('quote')}<blockquote><p>${esc(t.text)}</p></blockquote><figcaption><span class="avatar" aria-hidden="true">${t.name[0]}</span>${esc(t.name)}</figcaption></figure></li>`).join('')}
    </ul>
  </div>
</section>`;

const faqSection = () => `
<section class="section section--tint" id="faq">
  <div class="container split split--faq">
    <div>
      ${head('Pertanyaan Umum', 'Hal yang <span>sering ditanyakan</span>', 'Belum menemukan jawabannya? Tanyakan langsung, kami siaga 24 jam.')}
      <div class="actions">
        <a class="btn btn--primary" href="${wa()}" ${ext}>${icon('chat')}<span>Tanya via WhatsApp</span></a>
      </div>
    </div>
    <div class="faq">
      ${faq.map((f, i) => `<details name="faq"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}${icon('down')}</summary><p>${esc(f.a)}</p></details>`).join('')}
    </div>
  </div>
</section>`;

const socials = () => [
  ['instagram', 'Instagram', site.instagram.handle, site.instagram.url],
  ['tiktok', 'TikTok', site.tiktok.handle, site.tiktok.url],
  ['chat', 'WhatsApp', site.phoneDisplay, wa()],
];

const locationSection = () => `
<section class="section" id="lokasi">
  <div class="container">
    ${head('Lokasi & Kontak', 'Basecamp kami <span>di Semarang</span>', '', { center: true })}
    <div class="split split--map">
      <div class="info-card">
        <ul class="info">
          <li><span class="icon-box">${icon('pin')}</span><div><strong>Alamat</strong><p>${esc(site.address)}</p></div></li>
          <li><span class="icon-box icon-box--red">${icon('phone')}</span><div><strong>Telepon & WhatsApp</strong><p><a href="${tel}">${site.phoneDisplay}</a></p></div></li>
          <li><span class="icon-box">${icon('mail')}</span><div><strong>Email</strong><p><a href="mailto:${site.email}">${site.email}</a></p></div></li>
          <li><span class="icon-box">${icon('clock')}</span><div><strong>Jam layanan</strong><p>24 jam, setiap hari</p></div></li>
        </ul>
        <a class="btn btn--primary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}" ${ext}>${icon('map')}<span>Buka di Google Maps</span></a>
      </div>
      <iframe class="map" title="Peta lokasi Ambulance AL-LAIL" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&t=m&z=16&output=embed&iwloc=near"></iframe>
    </div>
    <h3 class="social-title">Sosial Media Kami</h3>
    <ul class="grid grid--3 social-cards">
      ${socials().map(([i, label, handle, url]) => `<li><a href="${url}" ${ext}><span class="icon-box">${icon(i)}</span><span><strong>${label}</strong><small>${handle}</small></span>${icon('arrow')}</a></li>`).join('')}
    </ul>
  </div>
</section>`;

export function homePage(articles) {
  const [w, h] = sizes['/assets/img/hero-mobil.webp'];
  const points = [['bolt', home.highlights[0]], ['users', home.highlights[1]], ['tag', home.highlights[2]]];
  const body = `
<section class="hero">
  <div class="hero__stage">
    <div class="hero__meta">
      <p class="live"><span class="pulse" aria-hidden="true"></span>Siaga sekarang · 24 jam setiap hari</p>
      <p class="hero__place">${icon('pin')}Semarang, Jawa Tengah · Dalam & luar kota</p>
    </div>
    <h1 class="poster"><span class="poster__a">Layanan</span> <span class="poster__big">Ambulance</span> <span class="poster__b">Terdekat</span></h1>
    <div class="hero__floor">
      <div class="hero__left">
        <p class="lead">${esc(home.heroLead)}</p>
        <div class="hero__cta">
          <a class="callbtn" href="${tel}"><span class="callbtn__icon">${icon('phone')}</span><span><small>Telepon Darurat</small><strong>${site.phoneDisplay}</strong></span></a>
          <a class="btn btn--glass btn--lg" href="${wa('Al-Lail Ambulance')}" ${ext}>${icon('chat')}<span>Chat WhatsApp</span></a>
        </div>
      </div>
      <div class="hero__car">
        <img src="/assets/img/hero-mobil.webp" srcset="/assets/img/hero-mobil-sm.webp 720w, /assets/img/hero-mobil.webp ${w}w" sizes="(max-width: 900px) 100vw, 640px" width="${w}" height="${h}" alt="Mobil ambulance AL-LAIL putih dengan lampu rotator di atap" fetchpriority="high">
      </div>
      <div class="hero__right">
        <p class="always">Siap <strong>24 Jam</strong></p>
        ${pulseLine}
        <ul class="hero__points">${points.map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>

${quickBooking()}
${serviceSection()}
${beatSection(photo)}
${fleetSection()}
${atlasSection(photo)}
${whySection()}
${gallerySection()}
${testimonialSection(true)}

<section class="section" id="artikel">
  <div class="container">
    ${headRow('Artikel', 'Informasi seputar <span>ambulance</span>', '/news/', `Lihat semua ${articles.length} artikel`)}
    <div class="grid grid--3">${articles.slice(0, 3).map((a) => card(a)).join('')}</div>
  </div>
</section>

${faqSection()}
${locationSection()}
${ctaBand()}`;
  return page({ title: home.seoTitle, description: home.description, path: '/', active: 'home', body, extra: 'jelajah' });
}

const pageHero = (title, text, crumbs) => `
<section class="page-hero">
  <div class="container">
    <div class="blue-panel page-hero__panel">
      ${breadcrumb(crumbs)}
      <h1>${title}</h1>
      ${text ? `<p>${text}</p>` : ''}
    </div>
  </div>
</section>`;

export function aboutPage() {
  const body = `
${pageHero('Tentang Kami', 'AL-LAIL Emergency Response, layanan ambulance di Semarang, Jawa Tengah.', [['Beranda', '/'], ['Tentang Kami']])}
<section class="section">
  <div class="container split split--media">
    <div class="photo">${img('/assets/img/tentang.webp', 'Ambulance AL-LAIL di Bandara Jenderal Ahmad Yani Semarang', { lazy: false })}</div>
    <div class="prose">
      <h2>Ambulance AL-LAIL Emergency Response</h2>
      <p>${esc(about.summary)}</p>
      <h3>Awal mula kami</h3>
      ${about.story.map((p) => `<p>${esc(p)}</p>`).join('')}
      <h3>Komitmen kami</h3>
      <blockquote><p>${esc(about.commitment)}</p></blockquote>
    </div>
  </div>
</section>
${whySection()}
${fleetSection()}
${gallerySection()}
${testimonialSection(true)}
${ctaBand()}`;
  return page({ title: 'Tentang Kami - Ambulance AL-LAIL', description: about.commitment, path: '/about-us/', active: 'about', body });
}

export function contactPage() {
  const body = `
${pageHero('Kontak Kami', 'Untuk kondisi mendesak, langsung telepon. Untuk pemesanan terjadwal, isi formulir di bawah.', [['Beranda', '/'], ['Kontak']])}
<section class="section">
  <div class="container split split--form">
    <div class="blue-panel urgent">
      <h2>Kondisi mendesak?</h2>
      <p>Hubungi kami sekarang, tim siaga 24 jam.</p>
      <p class="urgent__number"><a href="${tel}">${site.phoneDisplay}</a></p>
      <a class="btn btn--light btn--lg" href="${tel}">${icon('phone')}<span>Telepon Sekarang</span></a>
      <a class="btn btn--wa btn--lg" href="${wa()}" ${ext}>${icon('chat')}<span>Chat WhatsApp</span></a>
    </div>
    <form class="form" data-wa-form data-phone="${site.phone}" novalidate>
      <h2>Formulir pemesanan</h2>
      <p>Isian Anda akan disusun menjadi pesan WhatsApp. Website ini tidak menyimpan data apa pun.</p>
      ${field('nama', 'Nama', '<input id="nama" name="nama" autocomplete="name" required>', 'Mohon isi nama Anda.')}
      ${field('layanan-pilih', 'Layanan', serviceSelect('layanan-pilih'), 'Mohon pilih layanan.')}
      ${field('jemput', 'Lokasi penjemputan', '<input id="jemput" name="jemput" required>', 'Mohon isi lokasi penjemputan.')}
      ${field('tujuan', 'Tujuan', '<input id="tujuan" name="tujuan">')}
      <div class="field field--full">
        <label for="pesan">Catatan (kondisi pasien, jadwal, dll.)</label>
        <textarea id="pesan" name="pesan" rows="4"></textarea>
      </div>
      <button class="btn btn--primary btn--lg field--full" type="submit">${icon('chat')}<span>Kirim lewat WhatsApp</span></button>
      <noscript><p class="field--full">Formulir memerlukan JavaScript. Silakan <a href="${wa()}">chat langsung via WhatsApp</a>.</p></noscript>
    </form>
  </div>
</section>
${locationSection()}
${faqSection()}`;
  return page({ title: 'Kontak - Ambulance AL-LAIL', description: `Hubungi Ambulance AL-LAIL Semarang 24 jam. Telepon & WhatsApp ${site.phoneDisplay}, email ${site.email}.`, path: '/contact/', active: 'contact', body });
}

export function newsPage(articles) {
  const body = `
${pageHero('Artikel', `${articles.length} artikel seputar layanan ambulance, mobil jenazah, dan alat kesehatan.`, [['Beranda', '/'], ['Artikel']])}
<section class="section">
  <div class="container">
    <div class="search" role="search">
      <label for="cari">Cari artikel</label>
      <div class="search__box">${icon('search')}<input type="search" id="cari" placeholder="Contoh: jenazah, event, alat kesehatan" autocomplete="off"></div>
      <p class="search__status" role="status"></p>
    </div>
    <div class="grid grid--3" id="daftar-artikel" data-page-size="12">${articles.map((a) => card(a, 'h2')).join('')}</div>
    <p class="center"><button type="button" class="btn btn--outline" id="muat-lagi" hidden><span>Muat lebih banyak</span></button></p>
  </div>
</section>
${ctaBand()}`;
  return page({ title: 'Artikel - Ambulance AL-LAIL', description: 'Artikel Ambulance AL-LAIL Semarang seputar layanan ambulance 24 jam, mobil jenazah, siaga event, dan sewa alat kesehatan.', path: '/news/', active: 'news', body });
}

export function tagPage(tag, list) {
  const body = `
${pageHero(esc(tag.name), `${list.length} artikel dengan topik ini.`, [['Beranda', '/'], ['Artikel', '/news/'], [tag.name]])}
<section class="section"><div class="container"><div class="grid grid--3">${list.map((a) => card(a, 'h2')).join('')}</div></div></section>
${ctaBand()}`;
  return page({ title: `${tag.name} - Ambulance AL-LAIL`, description: `Artikel Ambulance AL-LAIL tentang ${tag.name}.`, path: `/tag/${tag.slug}/`, active: 'news', body });
}

export function articlePage(a, related) {
  const body = `
<article>
  <header class="page-hero">
    <div class="container">
      <div class="blue-panel page-hero__panel page-hero__panel--article">
        ${breadcrumb([['Beranda', '/'], ['Artikel', '/news/'], [a.title]])}
        <h1>${esc(a.title)}</h1>
        <p>Dipublikasikan <time datetime="${a.date}">${fmtDate(a.date)}</time></p>
      </div>
    </div>
  </header>
  <div class="container article-layout">
    <div>
      ${a.image ? `<div class="article-cover">${img(a.image, a.imageAlt, { lazy: false })}</div>` : ''}
      <div class="prose">${a.body}</div>
      ${a.tags.length ? `<ul class="tags" aria-label="Topik">${a.tags.map((t) => `<li><a href="/tag/${t.slug}/">${esc(t.name)}</a></li>`).join('')}</ul>` : ''}
    </div>
    <aside class="sidebar" aria-label="Pesan layanan">
      <div class="blue-panel urgent">
        <h2>Butuh ambulance?</h2>
        <p>Siaga 24 jam di Semarang.</p>
        <a class="btn btn--light" href="${tel}">${icon('phone')}<span>${site.phoneDisplay}</span></a>
        <a class="btn btn--wa" href="${wa()}" ${ext}>${icon('chat')}<span>Chat WhatsApp</span></a>
      </div>
      <div class="sidebar__box">
        <h2>Layanan Kami</h2>
        <ul>${services.map((s) => `<li><a href="${wa(s.message)}" ${ext}>${esc(s.title)}${icon('arrow')}</a></li>`).join('')}</ul>
      </div>
    </aside>
  </div>
</article>
<section class="section section--tint">
  <div class="container">
    ${head('Baca juga', 'Artikel <span>terkait</span>')}
    <div class="grid grid--3">${related.map((r) => card(r)).join('')}</div>
  </div>
</section>`;
  return page({
    title: a.seoTitle || `${a.title} - Ambulance AL-LAIL`,
    description: a.description,
    path: `/${a.slug}/`,
    active: 'news',
    type: 'article',
    image: a.image || undefined,
    body,
    schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.date, dateModified: a.modified, image: a.image ? site.url + a.image : undefined, author: { '@type': 'Organization', name: site.fullName } }],
  });
}

export const notFoundPage = () => page({
  title: 'Halaman tidak ditemukan - Ambulance AL-LAIL',
  description: 'Halaman tidak ditemukan.',
  path: '/404.html',
  active: '',
  body: `
${pageHero('Halaman tidak ditemukan', 'Alamat yang Anda buka tidak tersedia.', [['Beranda', '/'], ['404']])}
<section class="section"><div class="container center"><a class="btn btn--primary" href="/"><span>Kembali ke beranda</span></a></div></section>
${ctaBand()}`,
});
