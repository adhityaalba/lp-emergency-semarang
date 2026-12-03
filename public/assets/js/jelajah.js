// Interaksi dua bagian beranda: "Garis Detak" dan peta jangkauan.
(() => {
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const frameOnce = (fn) => {
    let queued = false;
    return () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fn(); });
    };
  };

  /* ---------- Garis detak ---------- */
  const beat = document.querySelector('.beat');
  if (beat) {
    const stage = beat.querySelector('.beat__stage');
    const scroller = beat.querySelector('.beat__scroller');
    const track = beat.querySelector('.beat__track');
    const head = beat.querySelector('.beat__head');
    const moments = [...beat.querySelectorAll('.moment')];
    const panels = [beat.querySelector('.beat__intro'), ...moments];
    const stops = [...beat.querySelectorAll('.beat__stops button')];
    const shapes = panels.map((p) => p.querySelector('.wave').dataset.points.split(' ').map((s) => s.split(',').map(Number)));
    const roomy = matchMedia('(min-width: 901px) and (min-height: 580px)');
    let travel = 0; // jarak gerak ke samping
    let boxes = [];
    let reach = 0; // titik terjauh yang pernah digambar, agar yang sudah muncul tidak hilang lagi

    const cinema = () => beat.classList.contains('is-cinema');
    const progress = () => {
      if (cinema()) return clamp((80 - beat.getBoundingClientRect().top) / (travel || 1), 0, 1);
      return clamp(scroller.scrollLeft / (travel || 1), 0, 1);
    };

    const draw = () => {
      const p = progress();
      if (!beat.classList.contains('is-live')) { mark(p * travel); return; }
      if (cinema()) track.style.translate = `${-p * travel}px 0`;
      const view = scroller.clientWidth;
      const width = track.scrollWidth;
      // ujung garis mulai di sekitar 3/4 layar dan berakhir di ujung lintasan
      const from = Math.min(view * (cinema() ? 0.76 : 0.82), width);
      const tip = from + (width - from) * p;
      reach = Math.max(reach, tip);
      panels.forEach((panel, i) => {
        const box = boxes[i];
        const local = clamp((tip - box.left) / box.width, 0, 1);
        panel.style.setProperty('--p', local.toFixed(4));
        if (i === 0) return;
        const finale = i === panels.length - 1;
        panel.classList.toggle('is-on', reach >= box.left + box.width * (finale ? 0.25 : 0.4));
      });
      // titik merah mengikuti bentuk detak
      let i = panels.length - 1;
      while (i > 0 && tip < boxes[i].left) i -= 1;
      const box = boxes[i];
      const x = clamp((tip - box.left) / box.width, 0, 1) * 1000;
      const points = shapes[i];
      const k = Math.max(1, points.findIndex((pt) => pt[0] >= x));
      const [x0, y0] = points[k - 1];
      const [x1, y1] = points[k];
      const y = y0 + (y1 - y0) * ((x - x0) / (x1 - x0 || 1));
      const end = boxes[boxes.length - 1];
      head.style.opacity = p > 0.985 ? '0' : '';
      head.style.translate = `${Math.min(tip, end.left + end.width - 12)}px ${box.top + (y / 120) * box.band}px`;
      beat.style.setProperty('--drive', p.toFixed(4));
      mark(p * travel);
    };

    // babak aktif = yang posisi berhentinya paling dekat dengan posisi sekarang
    const mark = (x) => {
      const gaps = moments.map((_, i) => Math.abs(offsetFor(i) - x));
      const active = gaps.indexOf(Math.min(...gaps));
      stops.forEach((b, n) => (n === active ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    };

    const measure = () => {
      const origin = track.getBoundingClientRect();
      boxes = panels.map((panel) => {
        const wave = panel.querySelector('.wave').getBoundingClientRect();
        return { left: wave.left - origin.left, width: wave.width, top: wave.top - origin.top, band: wave.height };
      });
      travel = Math.max(0, track.scrollWidth - scroller.clientWidth);
      beat.style.height = cinema() ? `${stage.offsetHeight + travel}px` : '';
      draw();
    };

    const setMode = () => {
      const live = !calm.matches;
      beat.classList.add('is-ready');
      beat.classList.toggle('is-live', live);
      beat.classList.toggle('is-cinema', live && roomy.matches);
      track.style.translate = '';
      scroller.scrollLeft = 0;
      if (!live) panels.forEach((p) => { p.style.removeProperty('--p'); });
      measure();
    };

    // posisi guliran agar sebuah babak berada di tengah layar
    const offsetFor = (i) => {
      const last = moments.length - 1;
      if (i === 0) return 0;
      if (i === last) return travel;
      const box = boxes[i + 1];
      // setiap babak punya posisi sendiri, juga di layar yang sangat lebar
      return clamp(box.left + box.width / 2 - scroller.clientWidth / 2, travel * i * 0.2, travel * (1 - (last - i) * 0.2));
    };
    const goTo = (i, behavior = calm.matches ? 'auto' : 'smooth') => {
      const x = offsetFor(i);
      if (cinema()) scrollTo({ top: beat.getBoundingClientRect().top + scrollY - 80 + x, behavior });
      else scroller.scrollTo({ left: x, behavior });
    };

    stops.forEach((b, i) => b.addEventListener('click', () => goTo(i)));
    moments.forEach((m, i) => m.addEventListener('focusin', () => { if (cinema()) goTo(i, 'auto'); }));
    scroller.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step || !beat.classList.contains('is-live')) return;
      e.preventDefault();
      const now = Math.max(0, stops.findIndex((b) => b.hasAttribute('aria-current')));
      goTo(clamp(now + step, 0, moments.length - 1));
    });
    const tick = frameOnce(draw);
    addEventListener('scroll', tick, { passive: true });
    scroller.addEventListener('scroll', tick, { passive: true });
    new ResizeObserver(frameOnce(measure)).observe(track);
    addEventListener('resize', frameOnce(measure));
    roomy.addEventListener('change', setMode);
    calm.addEventListener('change', setMode);
    setMode();
  }

  /* ---------- Peta jangkauan ---------- */
  const atlas = document.querySelector('.atlas');
  if (atlas) {
    const map = atlas.querySelector('.atlas__map');
    const svg = atlas.querySelector('.atlas__svg');
    const layer = atlas.querySelector('.atlas__pins');
    const rays = atlas.querySelector('.atlas__rays');
    const casing = atlas.querySelector('.atlas__casing');
    const route = atlas.querySelector('.atlas__route');
    const deck = atlas.querySelector('.deck');
    const tabs = [...atlas.querySelectorAll('.deck__tabs button')];
    const ticket = atlas.querySelector('.ticket');
    const to = ticket.querySelector('.ticket__to');
    const toLabel = ticket.querySelector('.ticket__to-label');
    const go = ticket.querySelector('.ticket__go');
    const goText = go.querySelector('span');
    const other = ticket.querySelector('.ticket__other');
    const home = map.dataset.origin.split(',').map(Number);

    const modes = [...atlas.querySelectorAll('.mode')].map((el) => ({
      id: el.dataset.mode,
      el,
      href: el.dataset.href,
      otherHref: el.dataset.other,
      icon: el.querySelector('.mode__icon').innerHTML,
      cities: [],
    }));

    const make = (tag, cls, html = '') => {
      const el = document.createElement(tag);
      el.className = cls;
      el.innerHTML = html;
      return el;
    };
    const spot = (name, at, cls = '') => {
      const el = make('div', `spot ${cls}`);
      const dot = make('button', 'spot__dot');
      dot.type = 'button';
      dot.tabIndex = -1;
      const label = make('span', 'spot__label');
      label.textContent = name;
      el.append(dot, label);
      layer.append(el);
      return { el, dot, label, at };
    };

    const origin = spot(map.dataset.originName, home, 'spot--home');
    modes.forEach((mode) => {
      mode.el.querySelectorAll('[data-city]').forEach((link) => {
        const button = make('button', '');
        button.type = 'button';
        button.textContent = link.textContent;
        button.setAttribute('aria-pressed', 'false');
        link.replaceWith(button);
        const city = { name: link.dataset.city, at: link.dataset.at.split(',').map(Number), href: link.href, mode, button };
        city.spot = spot(city.name, city.at);
        city.ray = rays.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path'));
        mode.cities.push(city);
        button.addEventListener('click', () => pick(city));
        [city.spot.dot, city.spot.label].forEach((el) => el.addEventListener('click', () => pick(city)));
      });
    });
    const cities = modes.flatMap((m) => m.cities);

    const van = make('span', 'atlas__van');
    van.hidden = true;
    layer.append(van);
    const reset = make('button', 'atlas__reset', 'Lihat seluruh Indonesia');
    reset.type = 'button';
    reset.hidden = true;
    map.append(reset);
    atlas.classList.add('is-atlas');

    // lengkung rute: darat melengkung ke selatan (daratan), antar pulau ke utara (laut)
    const curve = (city) => {
      const [x0, y0] = home;
      const [x1, y1] = city.at;
      const dx = x1 - x0, dy = y1 - y0;
      const len = Math.hypot(dx, dy) || 1;
      let nx = -dy / len, ny = dx / len;
      const north = city.mode.id === 'pulau';
      if (north ? ny > 0 : ny < 0) { nx = -nx; ny = -ny; }
      const bend = len * (north ? 0.2 : 0.15);
      return [home, [(x0 + x1) / 2 + nx * bend, (y0 + y1) / 2 + ny * bend], city.at];
    };
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const along = ([a, c, b], t) => mix(mix(a, c, t), mix(c, b, t), t);
    // potongan kurva dari awal sampai t
    const path = ([a, c, b], t = 1) => {
      const c1 = mix(a, c, t);
      const end = along([a, c, b], t);
      return `M${a[0]} ${a[1]}Q${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`;
    };

    const bounds = (points, minW, minH) => {
      const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
      const w = Math.max(Math.max(...xs) - Math.min(...xs), minW);
      const h = Math.max(Math.max(...ys) - Math.min(...ys), minH);
      return { x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2, w, h };
    };
    const country = { x: 1000, y: 437, w: 1930, h: 710 };

    let mode = modes[0];
    let picked = null;
    let overview = true;
    let view = null; // { x, y: pusat tampilan dalam satuan peta, s: piksel per satuan, px, py: letak pusat di layar }
    let size = { w: 0, h: 0, free: 0 };
    let camera = 0;
    let drawn = 1;
    let grown = calm.matches ? 1 : 0;
    let started = 0;
    let visible = false;
    let loop = 0;

    const target = () => {
      const small = size.w < 700;
      let box = country;
      // rute bandara pendek, jadi boleh diperbesar lebih dekat
      const air = mode.id === 'bandara';
      if (picked) box = bounds([home, picked.at, along(curve(picked), 0.5)], air ? 80 : 190, air ? 46 : 90);
      else if (!overview) box = bounds([home, ...mode.cities.map((c) => c.at)], air ? 90 : 220, air ? 52 : 100);
      const side = small ? 40 : Math.max(60, (size.w - 1200) / 2 + 30);
      const top = small ? 62 : 70;
      const bottom = size.free - (small ? 40 : 34);
      const zoomed = box !== country;
      const padX = zoomed ? (small ? 20 : 60) : (small ? -28 : -30);
      const s = Math.min((size.w - side * 2 - padX * 2) / box.w, (bottom - top) / box.h);
      return { x: box.x, y: box.y, s: Math.max(s, 0.05), px: size.w / 2, py: (top + bottom) / 2 };
    };

    const toScreen = ([x, y]) => [(x - view.x) * view.s + view.px, (y - view.y) * view.s + view.py];

    const overlaps = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    // letakkan label di atas/bawah/kanan/kiri titik; sembunyikan bila selalu bertabrakan
    const arrange = () => {
      const taken = [];
      const order = [origin, ...(picked ? [picked.spot] : []), ...mode.cities.filter((c) => c !== picked).map((c) => c.spot), ...cities.filter((c) => c.mode !== mode).map((c) => c.spot)];
      const live = order.filter((s) => !s.el.classList.contains('is-dim'));
      live.forEach((s) => {
        const [x, y] = toScreen(s.at);
        s.el.style.translate = `${x}px ${y}px`;
        taken.push([x - 9, y - 9, x + 9, y + 9]);
      });
      live.forEach((s) => {
        const [x, y] = toScreen(s.at);
        s.w ||= s.label.offsetWidth;
        s.h ||= s.label.offsetHeight;
        const places = [[-s.w / 2, -s.h - 12], [-s.w / 2, 12], [14, -s.h / 2], [-s.w - 14, -s.h / 2]];
        const place = places.find(([ox, oy]) => {
          const r = [x + ox, y + oy, x + ox + s.w, y + oy + s.h];
          return r[0] > 4 && r[2] < size.w - 4 && r[1] > 4 && r[3] < size.free && !taken.some((t) => overlaps(r, t));
        });
        const forced = !place && (s === origin || s === picked?.spot);
        const use = place || (forced ? places[1] : null);
        s.el.classList.toggle('is-quiet', !use);
        if (!use) return;
        s.label.style.translate = `${use[0]}px ${use[1]}px`;
        taken.push([x + use[0], y + use[1], x + use[0] + s.w, y + use[1] + s.h]);
      });
    };

    const paint = () => {
      if (!view) return;
      const { w, h } = size;
      svg.setAttribute('viewBox', `${view.x - view.px / view.s} ${view.y - view.py / view.s} ${w / view.s} ${h / view.s}`);
      svg.style.setProperty('--u', String(1 / view.s));
      arrange();
      moveVan();
    };

    const moveVan = () => {
      van.hidden = !picked;
      if (!picked) return;
      // sekali menempuh rute saat dipilih, lalu terus berulang pelan
      const t = calm.matches ? 1 : drawn < 1 ? drawn : Math.min(1, ((performance.now() - started) % 3600) / 2800);
      const [x, y] = toScreen(along(curve(picked), t));
      van.style.translate = `${x}px ${y}px`;
    };

    const drawRoute = () => {
      const d = picked ? path(curve(picked), drawn) : '';
      route.setAttribute('d', d);
      casing.setAttribute('d', d);
    };
    const drawRays = () => {
      cities.forEach((c) => {
        const show = overview ? c.mode.id !== 'bandara' : c.mode === mode && c !== picked;
        c.ray.setAttribute('d', show && grown > 0 ? path(curve(c), grown) : '');
        c.ray.style.opacity = picked ? '.25' : '';
      });
    };

    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const fly = (duration = 1100) => {
      cancelAnimationFrame(camera);
      const end = target();
      const from = view || end;
      const growFrom = grown;
      if (calm.matches || !view || !duration) {
        view = end;
        drawn = 1;
        drawRoute(); drawRays(); paint();
        return;
      }
      let t0;
      const step = (now) => {
        t0 ??= now;
        const t = clamp((now - t0) / duration, 0, 1);
        const k = ease(t);
        view = {
          x: from.x + (end.x - from.x) * k,
          y: from.y + (end.y - from.y) * k,
          s: from.s * (end.s / from.s) ** k,
          px: from.px + (end.px - from.px) * k,
          py: from.py + (end.py - from.py) * k,
        };
        if (drawn < 1) drawn = clamp((t - 0.15) / 0.85, 0, 1);
        if (growFrom < 1 && grown > 0) grown = growFrom + (1 - growFrom) * k;
        drawRoute(); drawRays(); paint();
        if (t < 1) camera = requestAnimationFrame(step);
        else { drawn = 1; started = performance.now() - 2800; drive(); }
      };
      camera = requestAnimationFrame(step);
    };

    const drive = () => {
      cancelAnimationFrame(loop);
      if (!picked || !visible || calm.matches) return;
      const step = () => {
        if (drawn >= 1) moveVan();
        loop = requestAnimationFrame(step);
      };
      loop = requestAnimationFrame(step);
    };

    const sync = () => {
      map.dataset.mode = mode.id;
      tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode.id)));
      modes.forEach((m) => m.el.classList.toggle('is-active', m === mode));
      cities.forEach((c) => {
        c.button.setAttribute('aria-pressed', String(c === picked));
        c.spot.el.classList.toggle('is-picked', c === picked);
        c.spot.el.classList.toggle('is-dim', overview ? c.mode.id === 'bandara' : c.mode !== mode);
        c.spot.w = 0;
      });
      const airport = mode.id === 'bandara';
      toLabel.textContent = airport ? 'Jemput di bandara' : 'Ke';
      to.textContent = picked ? picked.name : 'Pilih tujuan';
      goText.textContent = !picked ? 'Pesan via WhatsApp' : airport ? 'Pesan penjemputan' : `Pesan ke ${picked.name}`;
      go.href = picked ? picked.href : mode.href;
      other.href = mode.otherHref;
      other.textContent = airport ? 'Bandara lain? Tanyakan' : 'Kota lain? Tanyakan';
      ticket.querySelector('.ticket__icon').innerHTML = mode.icon;
      van.innerHTML = mode.icon;
      reset.hidden = overview;
    };

    function pick(city) {
      mode = city.mode;
      picked = city;
      overview = false;
      drawn = calm.matches ? 1 : 0;
      cancelAnimationFrame(loop);
      sync();
      fly();
      const list = city.button.closest('ul');
      if (list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: city.button.parentElement.offsetLeft - list.offsetLeft - 40, behavior: calm.matches ? 'auto' : 'smooth' });
      }
    }

    tabs.forEach((b) => b.addEventListener('click', () => {
      mode = modes.find((m) => m.id === b.dataset.mode);
      picked = null;
      overview = false;
      cancelAnimationFrame(loop);
      sync();
      fly();
    }));
    reset.addEventListener('click', () => {
      picked = null;
      overview = true;
      cancelAnimationFrame(loop);
      sync();
      fly();
      tabs.find((b) => b.dataset.mode === mode.id).focus({ preventScroll: true });
    });

    const measure = () => {
      const box = map.getBoundingClientRect();
      const covered = Math.max(0, box.bottom - deck.getBoundingClientRect().top);
      size = { w: box.width, h: box.height, free: box.height - covered };
      cities.forEach((c) => { c.spot.w = 0; });
      origin.w = 0;
    };
    let lastWidth = 0;
    new ResizeObserver(frameOnce(() => {
      measure();
      // di layar sempit mulai dari tampilan Jawa agar kota-kota terbaca
      if (!lastWidth && size.w < 700) { overview = false; sync(); }
      lastWidth = size.w;
      fly(0);
    })).observe(map);
    document.fonts?.ready.then(() => { measure(); fly(0); });

    sync();
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && grown === 0) {
        // saat pertama terlihat, jaringan rute tumbuh dari Semarang
        grown = 0.001;
        measure();
        fly(1400);
      }
      drive();
    }, { threshold: 0.25 }).observe(map);
  }
})();
