// The ☰ menu shared by every XPENG page. Put <button id="burger"></button> in the header and load this after xpeng-prices.js.
// A page can add links of its own with <ul id="here" hidden><li><a href="#part">...</a></li></ul>.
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
    #menu { box-sizing:border-box; width:min(88vw,420px); max-width:none; height:100vh; height:100dvh; max-height:none; margin:0 0 0 auto; padding:0 0 env(safe-area-inset-bottom); overflow-y:auto; overscroll-behavior:contain; border:0; background:#fff; color:#0e0e0c; font:17px/1.5 'Figtree','Noto Sans Lao',sans-serif; }
    #menu::backdrop { background:#0008; }
    #menu[open] { animation:menu-in .28s cubic-bezier(.2,.8,.2,1); }
    @keyframes menu-in { from { transform:translateX(100%); } }
    #menu .shut { position:sticky; top:0; z-index:1; display:flex; justify-content:flex-end; padding:10px 14px 0; background:linear-gradient(#fff 75%,#fff0); }
    #menu .shut button { display:grid; place-items:center; width:48px; height:48px; padding:0; border:0; background:none; color:inherit; cursor:pointer; }
    #menu .shut svg { width:30px; height:30px; fill:none; stroke:currentColor; stroke-width:1.2; stroke-linecap:round; }
    #menu .in { padding:0 28px 32px; }
    #menu h2 { margin:26px 0 6px; color:#5c5c60; font-size:1rem; font-weight:400; line-height:1.5; text-align:left; }
    #menu h2:first-child { margin-top:0; }
    #menu ul { display:block; max-width:none; margin:0; padding:0; list-style:none; }
    #menu ul.cars { display:grid; grid-template-columns:1fr 1fr; gap:0 16px; }
    #menu a { display:flex; align-items:center; min-height:48px; padding:4px 0; border:0; background:none; color:inherit; font-size:1.1rem; font-weight:600; text-decoration:none; }
    #menu .cars a { font-size:1.25rem; }
    #menu a:hover, #menu a[aria-current] { color:#4f6d17; }
    #menu :focus-visible { outline:3px solid #6d9427; outline-offset:2px; }
    @media (prefers-reduced-motion:reduce) { #menu[open] { animation:none; } }`;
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
  const list = (title, links, cars) => [el('h2', {}, title), el('ul', { className: cars ? 'cars' : '' }, ...links.map(a => el('li', {}, a)))];

  function fill() {
    const close = el('button', { type: 'button', onclick: () => menu.close() });
    close.setAttribute('aria-label', t('ປິດເມນູ', 'Close menu'));
    close.innerHTML = '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14"/><path d="M10.500 10.500l9 9M19.500 10.500l-9 9"/></svg>';
    const chat = el('a', { target: '_blank', rel: 'noopener', href: `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(t('ສະບາຍດີ, ຂໍສອບຖາມລົດ XPENG', 'Hello, I would like to ask about XPENG cars'))}` }, 'WhatsApp');
    chat.dataset.lead = JSON.stringify({ from: 'ປຸ່ມຕິດຕໍ່' });
    menu.setAttribute('aria-label', t('ເມນູ', 'Menu'));
    menu.replaceChildren(el('div', { className: 'shut' }, close), el('div', { className: 'in' },
      ...list(t('ລຸ້ນລົດ', 'Models'), data.models.map(m => m.page ? to(m.page.replace('.html', ''), m.name) : to('xpeng-price', m.name, '#' + m.photos)), true),
      ...(here ? list(t('ໃນໜ້ານີ້', 'On this page'), [...here.querySelectorAll('a')].map(a => a.cloneNode(true))) : []),
      ...list(t('ຊື້ລົດ', 'Buying'), [
        to('xpeng-price', t('ລາຄາທຸກລຸ້ນ', 'All prices')),
        to('xpeng-compare', t('ທຽບລຸ້ນລົດ', 'Compare cars')),
        to('xpeng-installment', t('ຄິດໄລ່ຄ່າງວດ', 'Calculate payments')),
        to('test-drive', t('ນັດທົດລອງຂັບ', 'Book a test drive'))
      ]),
      ...list(t('ຕິດຕໍ່', 'Contact'), [chat, el('a', { href: 'tel:+' + data.whatsapp }, `${t('ໂທ', 'Call')} ${data.phone}`),
        el('a', { href: 'https://www.facebook.com/profile.php?id=61556746001180', target: '_blank', rel: 'noopener' }, 'Facebook')])));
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
