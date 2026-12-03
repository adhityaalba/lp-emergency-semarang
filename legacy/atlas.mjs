// "Melayani Seluruh Wilayah": peta interaktif dengan Semarang sebagai titik keberangkatan.
import { origin, routes, coverage } from '../content/site.mjs';
import { geo } from '../content/map.mjs';
import { esc, wa, ext } from './layout.mjs';
import { icon } from './icons.mjs';

// bujur/lintang -> koordinat peta (lihat content/map.mjs)
const spot = ({ lon, lat }) => [+((lon - geo.lon0) * geo.k).toFixed(1), +((geo.lat0 - lat) * geo.k).toFixed(1)];

const message = (route, city) => route.message.replace('{kota}', city ? city.name : '(tujuan lain)');

export const atlasSection = (photo) => `
<section class="atlas" id="wilayah" aria-labelledby="atlas-title">
  <div class="atlas__intro container">
    <h2 id="atlas-title">Melayani <span>Seluruh Wilayah</span></h2>
    <div class="atlas__lede">
      <p class="atlas__from">${icon('pin')}Berangkat dari ${esc(origin.name)}</p>
      <p>Layanan mobil ambulance dengan jaringan besar di seluruh Indonesia. <strong class="atlas__hint">Pilih kota tujuan, lihat rutenya.</strong></p>
    </div>
  </div>

  <div class="atlas__stage">
    <div class="atlas__map" data-origin="${spot(origin).join(',')}" data-origin-name="${esc(origin.name)}">
      <svg class="atlas__svg" viewBox="0 0 ${geo.width} ${geo.height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Peta Indonesia dengan ${esc(origin.name)} sebagai titik keberangkatan">
        <defs>
          <linearGradient id="atlas-land" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${geo.width}" y2="${geo.height}">
            <stop offset="0" stop-color="#5cb8ff"/><stop offset=".5" stop-color="#1f84f7"/><stop offset="1" stop-color="#4aa8ff"/>
          </linearGradient>
        </defs>
        <path class="atlas__around" d="${geo.around}"/>
        <path class="atlas__shadow" d="${geo.land}"/>
        <path class="atlas__land" d="${geo.land}" fill="url(#atlas-land)"/>
        <g class="atlas__rays"></g>
        <path class="atlas__casing" d=""/>
        <path class="atlas__route" d=""/>
        <circle class="atlas__home" cx="${spot(origin)[0]}" cy="${spot(origin)[1]}" r="11"/>
      </svg>
      <div class="atlas__pins" aria-hidden="true"></div>
      <p class="atlas__note">Garis rute hanya ilustrasi</p>
    </div>

    <div class="deck container">
      <div class="deck__card">
        <div class="deck__tabs" role="group" aria-label="Jenis jalur">
          ${routes.map((r) => `<button type="button" data-mode="${r.img}">${icon(r.icon)}<span>${esc(r.title)}</span></button>`).join('')}
        </div>
        <div class="deck__modes">
          ${routes.map((r) => `
          <div class="mode" data-mode="${r.img}" data-href="${wa(`Ambulance ${r.title}`)}" data-other="${wa(message(r))}">
            <figure class="mode__photo">${photo(`/assets/img/rute/${r.img}.webp`, r.alt)}</figure>
            <div class="mode__body">
              <h3>${esc(r.title)}</h3>
              <p>${esc(r.text)}</p>
              <ul class="mode__cities" aria-label="Tujuan ${esc(r.title)}">
                ${r.cities.map((c) => `<li><a href="${wa(message(r, c))}" ${ext} data-city="${esc(c.name)}" data-at="${spot(c).join(',')}">${esc(c.name)}</a></li>`).join('')}
              </ul>
            </div>
            <template class="mode__icon">${icon(r.icon)}</template>
          </div>`).join('')}
        </div>
        <div class="ticket">
          <div class="ticket__trip" aria-live="polite">
            <p><small>Dari</small><strong>${esc(origin.name)}</strong></p>
            <span class="ticket__way" aria-hidden="true"><span class="ticket__icon">${icon('ambulance')}</span></span>
            <p><small class="ticket__to-label">Ke</small><strong class="ticket__to">Pilih tujuan</strong></p>
          </div>
          <a class="btn btn--light ticket__go" href="${wa('Ambulance')}" ${ext}>${icon('chat')}<span>Pesan via WhatsApp</span></a>
          <a class="ticket__other" href="${wa('Ambulance (tujuan lain)')}" ${ext}>Kota lain? Tanyakan</a>
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <ul class="kit">
      ${coverage.map((c) => `<li><span class="kit__icon">${icon(c.icon)}</span><span><strong>${esc(c.title)}</strong><small lang="en">${esc(c.sub)}</small></span></li>`).join('')}
    </ul>
  </div>
</section>`;
