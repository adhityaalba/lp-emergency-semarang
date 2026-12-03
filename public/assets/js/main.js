document.documentElement.classList.add('js');

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.header')) setMenu(false); });

// Galeri: tampilkan sebagian foto dulu
const allPhotos = document.getElementById('galeri-semua');
if (allPhotos) {
  const grid = document.querySelector('.gallery');
  const label = allPhotos.querySelector('span');
  const closedLabel = label.textContent;
  grid.classList.add('is-collapsed');
  allPhotos.hidden = false;
  allPhotos.addEventListener('click', () => {
    const open = !grid.classList.toggle('is-collapsed');
    allPhotos.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Tampilkan lebih sedikit' : closedLabel;
    if (open) grid.querySelector('[data-extra] a')?.focus({ preventScroll: true });
    else document.getElementById('galeri').scrollIntoView();
  });
}

// Pratinjau foto
const box = document.querySelector('.lightbox');
if (box?.showModal) {
  const links = [...document.querySelectorAll('[data-lightbox]')];
  const picture = box.querySelector('figure img');
  const caption = box.querySelector('figcaption');
  let index = 0;
  const show = (i) => {
    index = (i + links.length) % links.length;
    const alt = links[index].querySelector('img').alt;
    picture.src = links[index].href;
    picture.alt = alt;
    caption.textContent = `${alt} (${index + 1}/${links.length})`;
  };
  links.forEach((link, i) => link.addEventListener('click', (e) => {
    e.preventDefault();
    show(i);
    box.showModal();
  }));
  box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
  box.querySelector('.lightbox__prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lightbox__next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

// Daftar artikel: pencarian + muat lebih banyak
const list = document.getElementById('daftar-artikel');
if (list) {
  const cards = [...list.children];
  const size = Number(list.dataset.pageSize);
  const search = document.getElementById('cari');
  const more = document.getElementById('muat-lagi');
  const status = document.querySelector('.search__status');
  let limit = size;
  const render = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const found = cards.filter((c) => words.every((w) => c.dataset.search.includes(w)));
    cards.forEach((c) => { c.hidden = true; });
    found.slice(0, limit).forEach((c) => { c.hidden = false; });
    more.hidden = found.length <= limit;
    status.textContent = !words.length ? '' : found.length ? `${found.length} artikel ditemukan.` : 'Tidak ada artikel yang cocok. Coba kata kunci lain.';
  };
  search.addEventListener('input', () => { limit = size; render(); });
  more.addEventListener('click', () => {
    const firstNew = limit;
    limit += size;
    render();
    list.querySelectorAll('.post-card:not([hidden]) a')[firstNew]?.focus({ preventScroll: true });
  });
  render();
}

// Formulir pemesanan -> WhatsApp (beranda dan halaman kontak)
document.querySelectorAll('[data-wa-form]').forEach((form) => {
  const required = [...form.querySelectorAll('[required]')];
  const check = (el) => {
    const bad = !el.value.trim();
    el.setAttribute('aria-invalid', String(bad));
    const error = document.getElementById(`${el.id}-error`);
    error.hidden = !bad;
    if (bad) el.setAttribute('aria-describedby', error.id);
    else el.removeAttribute('aria-describedby');
    return !bad;
  };
  required.forEach((el) => el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalid = required.filter((el) => !check(el));
    if (invalid.length) { invalid[0].focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const details = [
      ['Nama', data.nama],
      ['Lokasi penjemputan', data.jemput],
      ['Tujuan', data.tujuan],
      ['Catatan', data.pesan],
    ].filter(([, v]) => v?.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    const text = [`Hallo Admin, Saya ingin menggunakan Layanan ${data.layanan}`, '', ...details].join('\n');
    window.open(`https://api.whatsapp.com/send?phone=${form.dataset.phone}&text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
});

// Muncul halus saat digulir
const reveals = document.querySelectorAll('[data-reveal]');
if (reveals.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    watch.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.documentElement.classList.add('reveal');
  reveals.forEach((el) => watch.observe(el));
}
