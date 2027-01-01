// Runs the pages of single models (l03.html, gx.html, mona.html, x9.html, next-p7.html, g9.html, p7.html, g6.html). Each page sets window.MODEL_PAGE first:
//   photos   the model in xpeng-prices.js        color   colour shown first
//   facts    the three big figures               rows    the comparison table, as [Lao, English, cells, 'high' | 'low' | '']
//   seat     seat colour shown first
//   versus   the car to compare with, as in xpeng-compare.html?cars=
(() => {
  // Prices, colours and versions come from the price sheet and xpeng-prices.js, the rest of the table from xpeng-specs.js.
  const data = window.XPENG_PRICES, specs = window.XPENG_SPECS, XS = window.XpengStock;
  const page = window.MODEL_PAGE, model = data.models.find(m => m.photos === page.photos), versions = model.versions;
  const swatch = {
    'Arctic White': '#eef0f2', 'Polar Black': '#15171b', 'Rock Gray': '#a39a97', 'Phantom Purple': '#6b5a78',
    'Mount Everest White': '#f1f2f3', 'Danxiahong': '#5f4155', 'Fjord Gray': '#4a4e59', 'Cloud Desert Gold (Matte)': '#8f857a', 'Kunlun Cloud Realm': 'linear-gradient(155deg,#d5d8dc 49.5%,#2c3044 50.5%)',
    'Nebula White': '#eceef0', 'Matte Gray': '#54575c', 'Midnight Black': '#17191c', 'Star Beige': '#c4aa9c', 'Avocado Green': '#b3c069', 'Stellar Purple': '#8d7a92', 'Yingluo Pink': '#c17f96',
    'Star Knight Red': '#c4141f', 'Crescent Silver': '#a9adb5', 'Crescent Silver (Matte)': '#a3a7af', 'Star Gray': '#8495a8', 'Star Dusk Purple': '#8b7889', 'Rhythm Yellow': '#b7c840', 'Dusk Gold Gray': '#7f7263', 'Dawn Pink': '#bfa29b', 'Star Green': '#1f5f6b', 'Black Edition': '#101113', 'Jet Black': '#15171b', 'Fiery Orange': '#e0552b'
  };
  const $ = id => document.getElementById(id);
  const t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const usd = n => '$' + n.toLocaleString('en-US');
  const slug = s => s.toLowerCase().replace(/[()]/g, '').replace(/ /g, '-');
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const chat = lines => `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  const ASK = () => t('ສອບຖາມລາຄາ', 'Ask for price'), price = v => v.ask ? ASK() : usd(v.price);
  const tr = s => t(s, data.english[s] || s);
  // Some colours cost extra; those come after the included ones.
  const extra = (v, c) => (v.extraColors || []).find(x => x.name === c), colorsOf = v => [...v.colors, ...(v.extraColors || []).map(x => x.name)];
  // Some wheels only go with some colours. The first that fits comes with the car.
  const wheelsOf = (v, c) => (v.wheelOptions || []).filter(w => (!w.only || w.only.includes(c)) && !w.except?.includes(c));
  const shot = (v, c, w = wheelsOf(v, c)[0]) => `images/cars/${w?.photos || v.photos || model.photos}-${slug(c)}.jpg`;

  const q = new URLSearchParams(location.search);
  let version = versions[q.get('version')] || versions.find(v => v.colors.includes(page.color)) || versions[0], color = q.get('color') || page.color, touched = q.has('version') || q.has('color'), seat, seatTouched = false, wheel;

  const word = x => x === true ? '✓' : x === false ? '–' : x === null || x === undefined ? t('ສອບຖາມ', 'Ask us') : Array.isArray(x) ? t(...x) : x;
  const say = x => x === true ? t('ມີ', 'Yes') : x === false ? t('ບໍ່ມີ', 'No') : '';

  // Which cells in a row to tint green: the ones with the better figure, or that have what another version lacks.
  function best(cells, low) {
    const n = cells.map(x => x === true ? 1 : x === false ? 0 : parseFloat(String(Array.isArray(x) ? x[1] : x ?? '').replace(/,/g, '')));
    const known = n.filter(x => !isNaN(x)), top = low ? Math.min(...known) : Math.max(...known);
    return known.length < 2 || known.every(x => x === known[0]) ? cells.map(() => false) : n.map(x => x === top);
  }

  function table() {
    const of = key => versions.map(v => specs.cars[v.stock]?.[key] ?? null), all = x => versions.map(() => x);
    const rows = page.rows({ of, all, model, versions }), one = versions.length === 1;
    $('table').classList.toggle('one', one);
    $('table').style.setProperty('--n', versions.length);
    const head = versions.map(v => el('div', {}, el('img', { src: shot(v, v.colors[v.colors.length - 1]), alt: '', width: 1100, height: 480 }), el('b', {}, v.name), el('span', {}, price(v))));
    $('table').replaceChildren(...(one ? [] : [el('div', { className: 'row top' }, ...head)]), ...rows.map(([lo, en, cells, rule]) => {
      const good = rule ? best(cells, rule === 'low') : [], row = el('div', { className: 'row' }, el('h3', {}, t(lo, en)));
      // Neighbours that say the same share one wide cell.
      for (let i = 0; i < cells.length;) {
        let n = 1;
        while (i + n < cells.length && word(cells[i + n]) === word(cells[i])) n++;
        const c = el('div', { className: good[i] ? 'cell best' : 'cell' }, word(cells[i]));
        if (say(cells[i])) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${versions.slice(i, i + n).map(v => v.name).join(', ')}: ${say(cells[i])}`); }
        c.style.gridColumnEnd = `span ${n}`;
        row.append(c);
        i += n;
      }
      return row;
    }));
  }

  // Show another seat picture: the old one stays on top and fades away once the new one is ready.
  function seatPhoto(src) {
    const photo = $('seat');
    if (photo.getAttribute('src') === src) return;
    const box = photo.parentElement, old = photo.complete && photo.naturalWidth && !matchMedia('(prefers-reduced-motion:reduce)').matches && photo.cloneNode();
    box.querySelectorAll('.old').forEach(i => i.remove());
    photo.src = src;
    if (!old) return;
    old.removeAttribute('id'); old.alt = ''; old.className = 'old';
    photo.after(old);
    photo.decode().catch(() => {}).then(() => {
      old.addEventListener('transitionend', () => old.remove());
      old.getBoundingClientRect(); old.style.opacity = 0;
      setTimeout(() => old.remove(), 900);
    });
  }

  function paint() {
    // Until the visitor chooses, show a car that is ready to go, if there is one.
    if (XS.known && !touched && !XS.ready(model, version, color, null)) {
      const ready = [...versions].reverse().flatMap(v => v.colors.map(c => [v, c])).find(([v, c]) => XS.ready(model, v, c, null));
      if (ready) { [version, color] = ready; }
    }
    if (!colorsOf(version).includes(color)) color = version.colors[0];
    const wheels = wheelsOf(version, color);
    wheel = wheels.find(w => w.name === wheel?.name) || wheels[0];
    const special = extra(version, color), cost = version.ask || special?.ask || wheel?.ask ? null : version.price + (special?.price || 0) + (wheel?.price || 0);
    const name = `XPENG ${model.name} ${version.name}`;
    const electric = Math.max(...versions.filter(v => !v.erev).map(v => v.range)), hybrid = Math.max(...versions.filter(v => v.erev).map(v => v.range));
    $('facts').replaceChildren(...page.facts({ electric, hybrid, versions, t }).map(([n, unit, label]) => el('div', {}, el('dt', {}, label), el('dd', {}, String(n), ' ', el('small', {}, unit)))));
    document.querySelectorAll('[data-km]').forEach(b => { b.textContent = (b.dataset.km === 'ev' ? electric : hybrid).toLocaleString('en-US'); });
    const priced = versions.filter(v => !v.ask).map(v => v.price);
    $('from').textContent = priced.length ? `${t('ເລີ່ມຕົ້ນ', 'From')} ${usd(Math.min(...priced))}` : t('ເບິ່ງລຸ້ນ', 'See versions');

    $('photo').src = shot(version, color, wheel);
    $('photo').alt = `${name}, ${color}`;
    $('color').textContent = color;
    $('price').textContent = cost === null ? ASK() : usd(cost);
    if ($('plus')) {
      const added = [special?.price && [t('ສີພິເສດ', 'special colour'), special.price], wheel?.price && [t('ລໍ້', 'wheels'), wheel.price]].filter(Boolean);
      const parts = [added.length && `${t('ລວມ', 'Includes')} ${added.map(([what, n]) => `${what} +${usd(n)}`).join(', ')}${t(' ແລ້ວ', '')}`, special?.note && tr(special.note)].filter(Boolean);
      $('plus').hidden = !parts.length || cost === null;
      $('plus').textContent = parts.join(', ');
    }
    $('sale').hidden = !version.oldPrice;
    $('sale').replaceChildren(...(version.oldPrice ? ['Flash Sale ', el('s', {}, usd(version.oldPrice)), ` ${t('ຫຼຸດ', 'save')} ${usd(version.oldPrice - version.price)}`] : []));
    $('range').textContent = `${version.range.toLocaleString('en-US')} km (${version.test}), ${version.erev ? t('ໄຟຟ້າ + ນ້ຳມັນ', 'electric + fuel') : t('ໄຟຟ້າລ້ວນ', 'fully electric')}`;
    const keep = (box, kids) => { const at = [...box.children].indexOf(document.activeElement); box.replaceChildren(...kids); if (at >= 0) box.children[at]?.focus({ preventScroll: true }); };
    const option = (props, on, go) => { const b = el('button', { type: 'button', ...props, onclick: () => { touched = true; go(); paint(); } }); b.setAttribute('aria-pressed', on); return b; };
    keep($('colors'), colorsOf(version).map(c => {
      const b = option({}, c === color, () => { color = c; });
      b.style.setProperty('--c', swatch[c] || '#999'); b.setAttribute('aria-label', c);
      return b;
    }));
    if ($('wheels')) {
      $('wheels').hidden = wheels.length < 2;
      keep($('wheels'), wheels.map(w => {
        const b = option({}, w === wheel, () => { wheel = w; });
        b.append(el('img', { src: `images/cars/wheels/${w.image}.jpg`, alt: '', width: 48, height: 48 }), el('span', {}, el('b', {}, t(`ລໍ້ ${w.name}`, `${tr(w.name)} wheels`)), el('small', {}, w.ask ? ASK() : w.price ? `+${usd(w.price)}` : t('ມາພ້ອມລົດ', 'Included'))));
        return b;
      }));
    }
    $('versions').hidden = versions.length === 1;
    keep($('versions'), versions.map(v => option({ textContent: v.name }, v === version, () => { version = v; })));

    // Seat colours: until the visitor picks one, show the one in stock with this body colour.
    const seatList = version.interiors || model.interiors || [];
    if (!seatList.includes(seat)) { seat = null; seatTouched = false; }
    if (!seatTouched) seat = (XS.knowsSeats && seatList.find(i => XS.hasSeat(model, version, color, i))) || seatList.find(i => i.name === page.seat) || seatList[0];
    $('seats').hidden = !seat;
    if (seat) {
      seatPhoto(`images/models/${model.photos}/${seat.image}.jpg`);
      $('seat').alt = t(`ພາຍໃນ XPENG ${model.name}, ເບາະ ${seat.name}`, `XPENG ${model.name} interior, ${seat.name} seats`);
      // The buttons stay in place between colours, so that they can move. A single colour is only named.
      const box = $('seat-colors'), names = seatList.map(i => i.name).join();
      if (box.dataset.names !== names) {
        box.dataset.names = names;
        box.classList.toggle('one', seatList.length < 2);
        box.replaceChildren(...seatList.map(i => {
          const b = el(seatList.length < 2 ? 'p' : 'button', seatList.length < 2 ? {} : { type: 'button', onclick: () => { seat = i; seatTouched = touched = true; paint(); } });
          b.style.setProperty('--c', i.color);
          b.append(el('span', {}, el('b', {}, i.name)));
          if (seatList.length > 1) b.setAttribute('aria-label', i.name);
          return b;
        }));
      }
      if (seatList.length > 1) [...box.children].forEach((b, n) => b.setAttribute('aria-pressed', seatList[n] === seat));
    }

    const here = XS.known && XS.ready(model, version, color, seatTouched ? seat : null);
    $('status').hidden = !XS.known;
    $('status').className = here ? 'tag' : 'tag order';
    $('status').textContent = here ? t('ພ້ອມສົ່ງ', 'In stock') : t('ສັ່ງຈອງ', 'To order');
    // As on the price page: no payments for cars to order or without a price.
    $('pay').hidden = cost === null || (XS.known && !here);
    document.querySelectorAll('[data-pay]').forEach(a => { a.href = 'xpeng-installment.html?' + new URLSearchParams({ lang: t('lo', 'en'), model: model.photos, version: versions.indexOf(version), color, ...(seatTouched ? { seat: seat.name } : {}), ...(wheel ? { wheel: version.wheelOptions.indexOf(wheel) } : {}) }); });
    $('ask').href = chat([t(`ສະບາຍດີ, ສົນໃຈ ${name}`, `Hello, I am interested in the ${name}`), `${t('ສີ', 'Colour')}: ${color}`, ...(wheel ? [`${t('ລໍ້', 'Wheels')}: ${tr(wheel.name)}`] : []), ...(seatTouched ? [`${t('ສີເບາະ', 'Seat colour')}: ${seat.name}`] : []), `${t('ລາຄາ', 'Price')}: ${$('price').textContent}`, ...(XS.known ? [`${t('ສະຖານະ', 'Status')}: ${$('status').textContent}`] : [])]);
    $('ask').dataset.lead = JSON.stringify({ from: `ໜ້າ ${model.name}`, model: name, options: [color, wheel && `ລໍ້ ${wheel.name}`, seatTouched && `ເບາະ ${seat.name}`, XS.known && (here ? 'ພ້ອມສົ່ງ' : 'ສັ່ງຈອງ')].filter(Boolean).join(', '), price: cost });
    document.querySelectorAll('[data-chat]').forEach(a => { a.href = $('ask').href; a.dataset.lead = $('ask').dataset.lead; });
    table();
    $('versus').href = `xpeng-compare.html?lang=${t('lo', 'en')}&cars=${model.photos}.${versions.indexOf(version)},${page.versus}`;
    document.querySelectorAll('[data-home]').forEach(a => { a.href = `xpeng-price.html?lang=${t('lo', 'en')}${a.dataset.home}`; });
  }

  // Fetch the other seat pictures as the visitor gets there, so a colour changes at once.
  new IntersectionObserver((seen, eye) => {
    if (!seen.some(s => s.isIntersecting)) return;
    eye.disconnect();
    [model, ...versions].flatMap(x => x.interiors || []).forEach(i => { new Image().src = `images/models/${model.photos}/${i.image}.jpg`; });
  }, { rootMargin: '300px' }).observe($('seats'));
  // The bar turns white before the title slides under it.
  const bar = document.querySelector('header'), over = () => bar.classList.toggle('over', scrollY < 16);
  addEventListener('scroll', over, { passive: true });
  over();

  if ($('day')) TestDrive(() => `XPENG ${model.name.replace('New ', '')}`);
  // Pictures: the buttons jump to a group, and follow along when the visitor swipes.
  const track = $('track'), slides = [...track.children], groups = [...$('groups').children];
  const left = i => slides[i].offsetLeft - slides[0].offsetLeft;
  const now = () => slides.reduce((a, s, i) => Math.abs(left(i) - track.scrollLeft) < Math.abs(left(a) - track.scrollLeft) ? i : a, 0);
  const to = i => track.scrollTo({ left: left(Math.min(Math.max(i, 0), slides.length - 1)), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  function follow() {
    const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2, at = end ? slides.length - 1 : now();
    groups.forEach((b, i) => b.setAttribute('aria-pressed', i === +slides[at].dataset.group));
    $('prev').disabled = track.scrollLeft < 2; $('next').disabled = end;
  }
  groups.forEach((b, i) => { b.onclick = () => to(slides.findIndex(s => +s.dataset.group === i)); });
  $('prev').onclick = () => to(now() - 1); $('next').onclick = () => to(now() + 1);
  track.addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); follow();
  const names = () => { $('spin')?.setAttribute('aria-label', t(`ໝຸນລົດ ${model.name}`, `Turn the ${model.name}`)); track.setAttribute('aria-label', t(`ຮູບ ${model.name}`, `${model.name} pictures`)); $('prev').setAttribute('aria-label', t('ຮູບກ່ອນ', 'Previous picture')); $('next').setAttribute('aria-label', t('ຮູບຕໍ່ໄປ', 'Next picture')); };
  names();

  // Films come from XPENG's own server and start by themselves, as on xpeng.com. A play button takes over
  // when the browser refuses to start them (an iPhone saving power) or the visitor has data saving on.
  const tall = matchMedia('(max-width:759px)'), auto = !navigator.connection?.saveData;
  const films = [...document.querySelectorAll('.film[data-film]')];
  const label = b => b.setAttribute('aria-label', b.classList.contains('off') ? t('ຫຼິ້ນວິດີໂອ', 'Play film') : t('ຢຸດວິດີໂອ', 'Pause film'));
  const offer = f => { const stop = f.querySelector('.stop'); stop.classList.add('off', 'first'); stop.hidden = false; label(stop); };
  const start = f => {
    const video = f.querySelector('video');
    const film = tall.matches && f.dataset.tall || f.dataset.film;
    if (!video.src) video.src = film.startsWith('https:') ? film : `https://s-cdn.xpeng.com/commoncms/prod/${film}.mp4`;
    video.play().catch(e => { if (e.name === 'NotAllowedError') offer(f); });
  };
  const seen = new IntersectionObserver(list => list.forEach(({ target: f, isIntersecting }) => {
    if (!isIntersecting) f.querySelector('video').pause();
    else if (!f.querySelector('.stop').classList.contains('off')) start(f);
  }), { threshold: .25 });
  films.forEach(f => {
    const video = f.querySelector('video'), stop = f.querySelector('.stop');
    video.muted = true;
    video.addEventListener('playing', () => { video.classList.add('on'); stop.hidden = false; });
    video.addEventListener('error', () => { stop.hidden = true; });
    stop.onclick = () => { stop.classList.remove('first'); stop.classList.toggle('off') ? video.pause() : start(f); label(stop); };
    label(stop);
    if (!auto) offer(f);
    seen.observe(f);
  });

  if ($('spin')) turntable();
  // The two shortcuts hide on the first screen, the price, the table and the form.
  const clear = new Set(), watch = new IntersectionObserver(list => {
    list.forEach(e => clear[e.isIntersecting ? 'add' : 'delete'](e.target));
    $('side').classList.toggle('away', clear.size > 0);
  }, { rootMargin: '-35% 0px -15%' });
  document.querySelectorAll('.hero, [data-clear], footer').forEach(x => watch.observe(x));

  document.querySelectorAll('[data-call]').forEach(a => { a.href = 'tel:+' + data.whatsapp; });
  paint();
  XS.load(paint);
  LivePrices.load(paint);
  document.addEventListener('langchange', () => { names(); films.forEach(f => label(f.querySelector('.stop'))); paint(); });

  function turntable() {
    // Turntable: 72 pictures, five degrees apart. The even ones are XPENG's own, the odd ones are worked out in
    // between and only show while the car moves. Pictures are unpacked before use, so turning never waits for them.
    const TURN = 72, START = 62, spin = $('spin'), paper = spin.getContext('2d'), views = [];
    const calm = matchMedia('(prefers-reduced-motion:reduce)');
    let at = START, goal = START, speed = 0, shown = -1, frame = 0, last = 0, hold = null, tour = null;

    // Phones get smaller copies, which keeps memory low.
    const full = [spin.width, spin.height], scale = Math.min(1, (spin.clientWidth || full[0]) * Math.min(devicePixelRatio || 1, 2) / full[0]);
    spin.width = Math.round(full[0] * scale); spin.height = Math.round(full[1] * scale);

    function draw(force) {
      let n = ((Math.round(at) % TURN) + TURN) % TURN;
      if (!views[n]) n = (n + 1) % TURN & ~1;
      if (!views[n] || (n === shown && !force)) return;
      shown = n;
      paper.clearRect(0, 0, spin.width, spin.height);
      paper.drawImage(views[n], 0, 0, spin.width, spin.height);
      spin.setAttribute('aria-valuenow', n * 5);
    }
    async function load(n) {
      const i = new Image();
      i.src = `images/models/${model.photos}/spin/${String(n).padStart(2, '0')}.webp`;
      try {
        await i.decode();
        views[n] = self.createImageBitmap ? await createImageBitmap(i, { resizeWidth: spin.width, resizeHeight: spin.height, resizeQuality: 'high' }).catch(() => i) : i;
      } catch (e) { return; }
      if (n === ((Math.round(at) % TURN) + TURN) % TURN || shown < 0) draw(true);
    }

    function step(now) {
      const dt = Math.min(now - last, 50) / 16.7;
      last = now;
      if (tour) {
        const p = Math.min((now - tour.at) / 4200, 1);
        at = goal = START + TURN * (p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
        if (p === 1) { at = goal = START; tour = null; }
      } else if (!hold) {
        // Let go: the car keeps turning, slows down and stops on one of the real pictures.
        goal += speed * dt;
        speed *= .94 ** dt;
        if (Math.abs(speed) < .06) { speed = 0; goal = Math.round(goal / 2) * 2; }
      }
      at += (goal - at) * (1 - .6 ** dt);
      if (Math.abs(goal - at) < .02) at = goal;
      draw();
      frame = tour || hold || speed || at !== goal ? requestAnimationFrame(step) : 0;
    }
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };

    new IntersectionObserver(async ([e], me) => {
      if (!e.isIntersecting) return;
      me.disconnect();
      await load(START);
      const order = [...Array(TURN).keys()].map(n => (START + n) % TURN), even = order.filter(n => n % 2 === 0);
      await Promise.all(even.map(load));
      spin.ready = true;
      begin();
      order.filter(n => n % 2).forEach(load);
    }, { rootMargin: '900px 0px' }).observe(spin);

    // One slow turn the first time it is seen, to show that it moves.
    let seen = false, done = false;
    function begin() {
      if (done || !seen || !spin.ready || hold || calm.matches) return;
      done = true;
      tour = { at: performance.now() };
      run();
    }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) begin(); else if (tour) { tour = null; at = goal = START; draw(); }
    }, { threshold: .6 }).observe(spin);

    spin.addEventListener('pointerdown', e => {
      tour = null; done = true; speed = 0; goal = at;
      hold = { x: e.clientX, t: e.timeStamp };
      spin.setPointerCapture(e.pointerId);
    });
    spin.addEventListener('pointermove', e => {
      if (!hold) return;
      const by = (hold.x - e.clientX) * TURN / Math.max(spin.clientWidth, 560), dt = Math.max(e.timeStamp - hold.t, 1);
      goal += by;
      speed = speed * .6 + Math.max(-3, Math.min(3, by / dt * 16.7)) * .4;
      hold = { x: e.clientX, t: e.timeStamp };
      run();
    });
    ['pointerup', 'pointercancel'].forEach(x => spin.addEventListener(x, e => {
      if (!hold) return;
      // A finger that rested before letting go does not throw the car.
      if (e.timeStamp - hold.t > 80 || calm.matches) speed = 0;
      hold = null;
      run();
    }));
    spin.addEventListener('keydown', e => {
      const by = { ArrowLeft: 2, ArrowRight: -2 }[e.key];
      if (by) { e.preventDefault(); tour = null; done = true; speed = 0; goal = Math.round(goal / 2) * 2 + by; run(); }
    });
  }
})();
