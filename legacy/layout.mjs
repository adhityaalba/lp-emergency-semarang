import { site, services } from '../content/site.mjs';
import { icon } from './icons.mjs';

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const wa = (service = 'Ambulance AL-LAIL') =>
  `https://api.whatsapp.com/send?phone=${site.phone}&text=${encodeURIComponent(`Hallo Admin, Saya ingin menggunakan Layanan ${service}`)}`;

export const tel = `tel:+${site.phone}`;
export const ext = 'target="_blank" rel="noopener"';

export const fmtDate = (d) => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));

const NAV = [
  ['/', 'Beranda', 'home'],
  ['/#layanan', 'Layanan', 'layanan'],
  ['/about-us/', 'Tentang', 'about'],
  ['/#armada', 'Armada', 'armada'],
  ['/#galeri', 'Galeri', 'galeri'],
  ['/news/', 'Artikel', 'news'],
  ['/contact/', 'Kontak', 'contact'],
];

const business = {
  '@context': 'https://schema.org',
  '@type': 'EmergencyService',
  name: site.fullName,
  url: `${site.url}/`,
  logo: `${site.url}/assets/img/logo.webp`,
  image: `${site.url}/assets/img/og.png`,
  telephone: `+${site.phone}`,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Jl. Karang Sari 3 No. 3 RT.05 RW.03, Karangkidul', addressLocality: 'Semarang', addressRegion: 'Jawa Tengah', postalCode: '50136', addressCountry: 'ID' },
  openingHours: 'Mo-Su 00:00-23:59',
  sameAs: [site.instagram.url, site.tiktok.url],
};

const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export const breadcrumb = (items) => `
<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>${items.map(([label, href]) => `<li>${href ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}</li>`).join('')}</ol>
</nav>`;

export const ctaBand = () => `
<section class="cta-band">
  <div class="container">
    <div class="blue-panel cta-band__inner">
      <span class="cta-band__icon">${icon('ambulance')}</span>
      <div>
        <h2>Butuh ambulance sekarang?</h2>
        <p>Tim kami siaga 24 jam. Hubungi kami dan sampaikan lokasi penjemputan serta kondisi pasien.</p>
      </div>
      <div class="actions">
        <a class="btn btn--light" href="${tel}">${icon('phone')}<span>${site.phoneDisplay}</span></a>
        <a class="btn btn--wa" href="${wa()}" ${ext}>${icon('chat')}<span>WhatsApp Kami</span></a>
      </div>
    </div>
  </div>
</section>`;

export function page({ title, description, path, active, body, image = '/assets/img/og.png', type = 'website', schema = [], extra = '' }) {
  const canonical = site.url + path;
  const gtmHead = site.gtmId ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${site.gtmId}')</script>` : '';
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add('js')</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0a6cf0">
<meta property="og:locale" content="id_ID">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<link rel="apple-touch-icon" href="/assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/style.css">${extra ? `\n<link rel="stylesheet" href="/assets/css/${extra}.css">` : ''}
${[business, ...schema].map(jsonLd).join('\n')}
${gtmHead}
<script src="/assets/js/main.js" defer></script>${extra ? `\n<script src="/assets/js/${extra}.js" defer></script>` : ''}
</head>
<body>
<a class="skip-link" href="#konten">Lewati ke konten</a>

<div class="topbar">
  <div class="container topbar__inner">
    <p><span class="pulse" aria-hidden="true"></span>Siaga 24 Jam · Semarang, Jawa Tengah</p>
    <div class="topbar__links">
      <a href="mailto:${site.email}">${icon('mail')}${site.email}</a>
      <a href="${site.instagram.url}" ${ext}>${icon('instagram')}${site.instagram.handle}</a>
      <a href="${site.tiktok.url}" ${ext}>${icon('tiktok')}${site.tiktok.handle}</a>
    </div>
  </div>
</div>

<header class="header">
  <div class="container header__inner">
    <a class="brand" href="/">
      <img src="/assets/img/logo.webp" alt="" width="52" height="52">
      <span><strong>AL-LAIL</strong><small>Emergency Response</small></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">
      <span class="nav-toggle__open">${icon('menu')}</span><span class="nav-toggle__close">${icon('close')}</span>
      <span class="sr-only">Menu</span>
    </button>
    <nav class="nav" id="nav" aria-label="Menu utama">
      <ul>${NAV.map(([href, label, key]) => `<li><a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
      <a class="hotline" href="${tel}"><span class="hotline__icon">${icon('phone')}</span><span><small>Darurat 24 Jam</small><strong>${site.phoneDisplay}</strong></span></a>
      <a class="btn btn--primary" href="${wa()}" ${ext}>${icon('chat')}<span>WhatsApp</span></a>
    </nav>
  </div>
</header>

<main id="konten">
${body}
</main>

<footer class="footer">
  <div class="container footer__grid">
    <div>
      <a class="brand brand--light" href="/">
        <img src="/assets/img/logo.webp" alt="" width="56" height="56" loading="lazy">
        <span><strong>AL-LAIL</strong><small>Emergency Response</small></span>
      </a>
      <p>Penyedia layanan ambulance yang berlokasi di Semarang, Jawa Tengah. Kami siap melayani berbagai kebutuhan masyarakat dalam hal transportasi medis.</p>
      <ul class="social">
        <li><a href="${site.instagram.url}" ${ext} aria-label="Instagram ${site.instagram.handle}">${icon('instagram')}</a></li>
        <li><a href="${site.tiktok.url}" ${ext} aria-label="TikTok ${site.tiktok.handle}">${icon('tiktok')}</a></li>
        <li><a href="${wa()}" ${ext} aria-label="WhatsApp ${site.phoneDisplay}">${icon('chat')}</a></li>
      </ul>
    </div>
    <div>
      <h2>Layanan</h2>
      <ul>${services.map((s) => `<li><a href="${wa(s.message)}" ${ext}>${esc(s.title)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>Halaman</h2>
      <ul>${NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>Kontak Kami</h2>
      <ul class="contact-list">
        <li>${icon('phone')}<a href="${tel}">${site.phoneDisplay}</a></li>
        <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon('pin')}<span>${esc(site.address)}</span></li>
      </ul>
    </div>
  </div>
  <div class="container footer__bottom">
    <p>© ${new Date().getFullYear()} AL-LAIL Emergency Response. Semua hak dilindungi.</p>
  </div>
</footer>

<div class="mobile-bar">
  <a class="btn btn--primary" href="${tel}">${icon('phone')}<span>Telepon</span></a>
  <a class="btn btn--wa" href="${wa()}" ${ext}>${icon('chat')}<span>WhatsApp</span></a>
</div>
</body>
</html>
`;
}
