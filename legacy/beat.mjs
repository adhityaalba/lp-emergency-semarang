// "Tentang Kami" di beranda: satu garis detak jantung yang membawa pengunjung melewati cerita.
import { about, home } from '../content/site.mjs';
import { esc, wa, ext } from './layout.mjs';
import { icon } from './icons.mjs';

// Bentuk satu detak pada bidang 1000 x 120 (garis dasar y = 60, puncak di x = 500).
const wave = [[0, 60], [290, 60], [325, 48], [360, 60], [420, 60], [448, 78], [500, 4], [546, 114], [578, 60], [650, 60], [705, 38], [760, 60], [1000, 60]];
const flat = [[0, 60], [620, 60], [660, 46], [700, 60], [1000, 60]];

// Babak bernomor genap dicerminkan: puncaknya menghadap ke bawah, ke arah foto.
const line = (points, down) => {
  const list = down ? points.map(([x, y]) => [x, 120 - y]) : points;
  const d = list.map(([x, y]) => `${x},${y}`).join(' ');
  const svg = (cls) => `<svg class="${cls}" viewBox="0 0 1000 120" preserveAspectRatio="none" focusable="false"><polyline points="${d}"/></svg>`;
  return `<span class="wave" aria-hidden="true" data-points="${d}">${svg('wave__base')}${svg('wave__live')}</span>`;
};

export const beatSection = (photo) => {
  const last = about.chapters.length - 1;
  return `
<section class="beat" id="tentang" aria-labelledby="beat-title">
  <div class="beat__stage">
    <div class="beat__scroller" tabindex="0" role="group" aria-label="Perjalanan AL-LAIL. Gunakan panah kiri dan kanan.">
      <div class="beat__track">
        <div class="beat__intro">
          <div class="beat__lead">
            <p class="beat__tag">${icon('heart')}Tentang Kami</p>
            <h2 id="beat-title">Cerita di balik <span>sirine kami</span></h2>
          </div>
          ${line(flat, false)}
          <div class="beat__about">
            <p>${esc(home.intro)}</p>
            <p class="beat__hint" aria-hidden="true">${icon('arrow')}<span class="beat__hint-scroll">Gulir untuk mengikuti perjalanan</span><span class="beat__hint-swipe">Geser untuk mengikuti perjalanan</span></p>
          </div>
        </div>
        <ol class="beat__list">
          ${about.chapters.map((c, i) => {
    const down = i % 2 === 1;
    const no = String(i + 1).padStart(2, '0');
    if (i === last) {
      return `
          <li class="moment moment--finale">
            <div class="moment__text">
              <p class="moment__word">${esc(c.word)}</p>
              <h3>${esc(c.title)}</h3>
              <p>${esc(about.commitment)}</p>
            </div>
            ${line(wave, false)}
            <span class="moment__node" aria-hidden="true">${icon('ambulance')}</span>
            <div class="moment__end">
              <div class="actions">
                <a class="btn btn--light" href="${wa()}" ${ext}>${icon('chat')}<span>Hubungi Segera</span></a>
                <a class="link-more" href="/about-us/">Baca cerita lengkap ${icon('arrow')}</a>
              </div>
              <figure>${photo('/assets/img/cerita/siaga.webp', c.alt)}</figure>
            </div>
          </li>`;
    }
    return `
          <li class="moment${down ? ' moment--down' : ''}">
            <figure class="moment__photo">${photo(`/assets/img/cerita/${i + 1}.webp`, c.alt)}<figcaption>${esc(c.tag)}</figcaption></figure>
            ${line(wave, down)}
            <span class="moment__node" aria-hidden="true">${no}</span>
            <div class="moment__text">
              <p class="moment__word">${esc(c.word)}</p>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.text)}</p>
            </div>
          </li>`;
  }).join('')}
        </ol>
        <span class="beat__head" aria-hidden="true"></span>
      </div>
    </div>
    <div class="beat__bar">
      <ol class="beat__stops" aria-label="Babak cerita">${about.chapters.map((c) => `<li><button type="button">${esc(c.word)}</button></li>`).join('')}</ol>
      <span class="beat__meter" aria-hidden="true"><span></span></span>
      <a class="beat__skip" href="#wilayah">Lewati cerita ${icon('down')}</a>
    </div>
  </div>
</section>`;
};
