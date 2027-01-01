// The ☰ menu shared by every XPENG page. Put <button id="burger"></button> in the header and load this after xpeng-prices.js.
// A page can add links of its own with <ul id="here" data-title="L03" hidden><li><a href="#part">...</a></li></ul>.
(() => {
  const data = window.XPENG_PRICES, button = document.getElementById('burger'), here = document.getElementById('here');
  const t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const page = location.pathname.split('/').pop().replace('.html', '');

  const style = document.createElement('style');
  style.textContent = `
    #burger { flex:none; display:grid; place-items:center; width:48px; height:48px; margin:0 -10px 0 0; padding:0; border:0; background:none; color:#0e0e0c; cursor:pointer; }
    #burger i { display:block; width:28px; height:20px; background:linear-gradient(currentColor,currentColor) top/100% 1.5px no-repeat,linear-gradient(currentColor,currentColor) center/100% 1.5px no-repeat,linear-gradient(currentColor,currentColor) bottom/100% 1.5px no-repeat; }
    #burger:hover { color:#4f6d17; }
    html:has(#menu[open]) { overflow:hidden; padding-right:var(--bar,0); }
    #menu { box-sizing:border-box; width:100%; max-width:none; height:100vh; height:100dvh; max-height:none; margin:0 0 0 auto; padding:0 0 env(safe-area-inset-bottom); overflow-y:auto; overscroll-behavior:contain; border:0; background:#fff; color:#0e0e0c; font:17px/1.5 'Figtree','Noto Sans Lao',sans-serif; }
    #menu::backdrop { background:#0008; }
    #menu[open] { animation:menu-in .22s ease-out; }
    @keyframes menu-in { from { opacity:0; transform:translateY(-10px); } }
    #menu .head { position:sticky; top:0; z-index:1; display:flex; align-items:center; justify-content:space-between; min-height:64px; padding-inline:20px; border-bottom:1px solid #ececec; background:#fff; }
    #menu .head img { display:block; width:auto; height:18px; }
    #menu .head button { display:grid; place-items:center; width:48px; height:48px; margin:0 -10px 0 0; padding:0; border:0; background:none; color:inherit; cursor:pointer; }
    #menu svg { flex:none; width:24px; height:24px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
    #menu .head svg { width:28px; height:28px; }
    #menu a { color:inherit; text-decoration:none; }
    #menu summary, #menu .line { position:relative; display:flex; align-items:center; justify-content:center; min-height:60px; padding:6px 56px; border:0; font-size:1.15rem; font-weight:400; text-align:center; cursor:pointer; list-style:none; }
    #menu summary::-webkit-details-marker, #menu summary::after { display:none; }
    #menu summary svg { position:absolute; right:22px; top:calc(50% - 12px); transition:transform .2s; }
    #menu details { margin:0; border:0; }
    #menu details[open] summary svg { transform:rotate(180deg); }
    #menu summary:has(small) { min-height:70px; }
    #menu summary small { display:block; color:#5c5c60; font-size:.9rem; line-height:1.4; }
    #menu details[open] summary small { display:none; }
    #menu .in { padding:8px 0; background:#f9f9f9; }
    #menu .in .line { min-height:52px; font-size:1.05rem; }
    #menu .car { display:grid; grid-template-columns:42% 1fr; align-items:center; gap:22px; min-height:92px; padding:6px 20px 6px 26px; }
    #menu .car img { display:block; width:100%; height:auto; mix-blend-mode:multiply; }
    #menu .car b { display:block; font-size:1.25rem; font-weight:600; line-height:1.3; }
    #menu .car sup { margin-left:6px; padding:1px 7px; border-radius:99px; background:#e6f0d6; color:#4f6d17; font-size:.75rem; font-weight:600; line-height:1; vertical-align:middle; }
    #menu .car span { color:#5c5c60; font-size:1rem; text-decoration:underline; text-underline-offset:4px; }
    #menu a[aria-current] { color:#4f6d17; }
    @media (hover:hover) { #menu a:hover, #menu summary:hover, #menu .car:hover span { color:#4f6d17; } }
    @media (min-width:760px) { #menu { width:440px; } @keyframes menu-in { from { transform:translateX(100%); } } }
    #menu :focus-visible { outline:3px solid #6d9427; outline-offset:2px; }
    @media (prefers-reduced-motion:reduce) { #menu[open] { animation:none; } #menu summary svg { transition:none; } }`;
  document.head.append(style);

  const menu = document.createElement('dialog');
  menu.id = 'menu';
  button.type = 'button';
  button.append(document.createElement('i'));
  button.setAttribute('aria-haspopup', 'dialog');
  document.body.append(menu);

  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  // Links within the open page only jump; the rest carry the language along.
  const to = (file, text, part = '') => {
    const same = file === page, a = el('a', { href: same ? part || '#' : `${file}.html?lang=${t('lo', 'en')}${part}` }, text);
    if (same && !part) a.setAttribute('aria-current', 'page');
    return a;
  };
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const line = a => { a.className = 'line'; return a; };
  // One group is open at a time, because they share a name.
  const group = (title, links) => {
    const head = el('summary', {}, title), box = el('details', {}, head, el('div', { className: 'in' }, ...links));
    head.insertAdjacentHTML('beforeend', icon('M6 9l6 6 6-6'));
    box.setAttribute('name', 'menu');
    return box;
  };
  const car = m => {
    const a = m.page ? to(m.page.replace('.html', ''), '') : to('xpeng-price', '', '#' + m.photos);
    a.className = 'car';
    a.append(el('img', { src: `images/cars/side/${m.side}.jpg`, alt: '', width: 700, height: 300 }),
      el('div', {}, el('b', {}, m.name, ...(m.banner ? [el('sup', {}, 'NEW')] : [])), el('span', {}, t('ລາຍລະອຽດ', 'Learn more'))));
    return a;
  };

  function fill() {
    const close = el('button', { type: 'button', innerHTML: icon('M5 5l14 14M19 5L5 19'), onclick: () => menu.close() });
    close.setAttribute('aria-label', t('ປິດເມນູ', 'Close menu'));
    const chat = el('a', { target: '_blank', rel: 'noopener', href: `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(t('ສະບາຍດີ, ຂໍສອບຖາມລົດ XPENG', 'Hello, I would like to ask about XPENG cars'))}` }, 'WhatsApp');
    chat.dataset.lead = JSON.stringify({ from: 'ປຸ່ມຕິດຕໍ່' });
    menu.setAttribute('aria-label', t('ເມນູ', 'Menu'));
    // Cars by body type, as on xiaopeng.com. The names under a closed type say what is inside; the type of this page's car starts open.
    const types = [...new Set(data.models.map(m => m.type))].map(type => {
      const cars = data.models.filter(m => m.type === type), box = group('', cars.map(car));
      box.firstChild.prepend(el('span', {}, type, el('small', {}, cars.map(m => m.name.replace('New ', '')).join(', '))));
      box.open = cars.some(m => m.page === `${page}.html`);
      return box;
    });
    menu.replaceChildren(el('div', { className: 'head' }, el('img', { src: 'images/logo/xpeng-logo-black.svg', alt: 'XPENG' }), close),
      ...types,
      ...(here ? [group(here.dataset.title, [...here.querySelectorAll('a')].map(a => line(a.cloneNode(true))))] : []),
      line(to('xpeng-price', t('ລາຄາທຸກລຸ້ນ', 'All prices'))),
      line(to('xpeng-compare', t('ທຽບລຸ້ນລົດ', 'Compare cars'))),
      line(to('xpeng-installment', t('ຄິດໄລ່ຄ່າງວດ', 'Calculate payments'))),
      line(to('test-drive', t('ນັດທົດລອງຂັບ', 'Book a test drive'))),
      group(t('ຕິດຕໍ່', 'Contact'), [chat, el('a', { href: 'tel:+' + data.whatsapp }, `${t('ໂທ', 'Call')} ${data.phone}`),
        el('a', { href: 'https://www.facebook.com/profile.php?id=61556746001180', target: '_blank', rel: 'noopener' }, 'Facebook')].map(line)));
  }
  const name = () => button.setAttribute('aria-label', t('ເມນູ', 'Menu'));
  name();
  document.addEventListener('langchange', name);
  button.onclick = () => {
    // Keeps the page from shifting when its scrollbar goes away.
    document.documentElement.style.setProperty('--bar', `${innerWidth - document.documentElement.clientWidth}px`);
    fill();
    menu.showModal();
    menu.scrollTop = 0;
  };
  // A tap on the dark part closes the menu, and so does choosing something.
  menu.onclick = e => { if (e.target === menu || e.target.closest('a')) menu.close(); };
})();
