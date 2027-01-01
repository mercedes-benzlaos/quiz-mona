// The footer shared by the model pages and test-drive.html. Put <footer></footer> in the page and load this after
// xpeng-prices.js and lang.js, before model-page.js. data-game="game-l03.html" links to the quiz of that model.
// The opening hours are also stated in test-drive.html and used in test-drive.js.
(() => {
  const data = window.XPENG_PRICES, foot = document.querySelector('footer');
  const page = location.pathname.split('/').pop().replace('.html', '');

  const style = document.createElement('style');
  style.textContent = `
    html { background:#0e0e0c; }
    body { background:#fff; }
    footer { background:#0e0e0c; color:#fff; font-size:1rem; line-height:1.5; }
    footer .in { box-sizing:border-box; max-width:1120px; margin:0 auto; padding:44px 20px calc(30px + env(safe-area-inset-bottom)); }
    footer a { color:inherit; text-decoration:none; }
    footer .logo { display:block; width:auto; height:20px; }
    footer .tel { display:block; width:max-content; margin-top:26px; color:#beff55; font-size:2rem; font-weight:600; line-height:1.25; font-variant-numeric:tabular-nums; }
    footer .hours { margin:6px 0 0; color:#b9b9b5; font-size:.95rem; }
    footer .reach { display:flex; flex-wrap:wrap; gap:8px; margin-top:20px; }
    footer .reach a { display:flex; align-items:center; gap:8px; min-height:44px; padding:0 18px 0 14px; border:1px solid #ffffff4d; border-radius:99px; font-size:.95rem; font-weight:500; transition:background .2s,color .2s; }
    footer .reach svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
    footer .links { margin-top:34px; border-top:1px solid #ffffff24; }
    footer h2 { margin:26px 0 4px; color:#8f8f8b; font-size:.9rem; font-weight:500; line-height:1.5; text-align:left; }
    footer ul { display:grid; grid-template-columns:1fr 1fr; column-gap:20px; margin:0; padding:0; list-style:none; }
    footer li a { display:flex; align-items:center; min-height:44px; }
    footer li a[aria-current] { color:#beff55; }
    footer .end { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:26px; padding-top:14px; border-top:1px solid #ffffff24; color:#8f8f8b; font-size:.9rem; }
    footer .end a { display:flex; align-items:center; gap:6px; min-height:44px; color:#fff; }
    footer .end svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
    footer :focus-visible { outline:3px solid #beff55; outline-offset:2px; }
    @media (hover:hover) { footer li a:hover, footer .end a:hover { color:#beff55; } footer .reach a:hover { background:#fff; color:#0e0e0c; } }
    @media (max-width:759px) { footer .reach { gap:6px; } footer .reach a { gap:6px; padding:0 12px 0 9px; } }
    @media (max-width:350px) { footer .tel { font-size:1.75rem; } footer .reach a { gap:4px; padding:0 9px 0 6px; font-size:.85rem; } footer .reach svg { width:17px; height:17px; } }
    @media (min-width:760px) {
      footer .in { display:grid; grid-template-columns:1.1fr 1.4fr; column-gap:72px; padding-top:60px; }
      footer .links { display:grid; grid-template-columns:1fr 1fr; column-gap:40px; margin:0; border:0; }
      footer h2 { margin-top:0; }
      footer ul { grid-template-columns:1fr; }
      footer .models { grid-template-columns:1fr 1fr; }
      footer li a { min-height:38px; }
      footer .end { grid-column:1/-1; margin-top:44px; }
    }`;
  document.head.append(style);

  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const item = (file, text) => `<li><a href="${file}"${file.split('#')[0] === `${page}.html` && !file.includes('#') ? ' aria-current="page"' : ''}>${text}</a></li>`;
  const call = `tel:+${data.whatsapp}`, hello = encodeURIComponent('ສະບາຍດີ, ຂໍສອບຖາມລົດ XPENG');
  const game = foot.dataset.game, title = data.models.find(m => m.page === `${page}.html`)?.name.replace('New ', '');
  foot.innerHTML = `<div class="in">
    <div>
      <img class="logo" src="images/logo/xpeng-logo-white.svg" alt="XPENG Laos">
      <a class="tel" href="${call}">${data.phone}</a>
      <p class="hours">${L('ຈັນ ຫາ ສຸກ 8:30-17:30, ເສົາ 8:30-15:00', 'Monday to Friday 8:30-17:30, Saturday 8:30-15:00')}</p>
      <div class="reach">
        <a data-chat data-lead='{"from":"ປຸ່ມຕິດຕໍ່"}' href="https://wa.me/${data.whatsapp}?text=${hello}" target="_blank" rel="noopener">${icon('M4 20l1.2-4A8 8 0 1 1 8.3 19zM8.5 10.5h7M8.5 13.5h4.5')}WhatsApp</a>
        <a href="${call}">${icon('M5 4h4l1.5 5-2.3 1.5a12 12 0 0 0 5.3 5.3L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z')}${L('ໂທ', 'Call')}</a>
        <a href="https://www.facebook.com/profile.php?id=61556746001180" target="_blank" rel="noopener">${icon('M14 21v-7h3l.5-3.500H14V8.500c0-1.100.5-2 2-2h1.700V3.400A19 19 0 0 0 15.300 3.200C12.700 3.200 11 4.800 11 7.800v2.700H8V14h3v7')}Facebook</a>
      </div>
    </div>
    <nav class="links">
      <div><h2>${L('ລຸ້ນລົດ', 'Models')}</h2><ul class="models">${data.models.map(m => item(m.page || `xpeng-price.html#${m.photos}`, m.name.replace('New ', ''))).join('')}</ul></div>
      <div><h2>${L('ບໍລິການ', 'Services')}</h2><ul>${[
        ['xpeng-price.html', L('ລາຄາທຸກລຸ້ນ', 'All prices')], ['xpeng-compare.html', L('ທຽບລຸ້ນລົດ', 'Compare cars')],
        ['xpeng-installment.html', L('ຄິດໄລ່ຄ່າງວດ', 'Calculate payments')], ['test-drive.html', L('ນັດທົດລອງຂັບ', 'Book a test drive')],
        game ? [game, L(`ຫຼິ້ນເກມ ${title}`, `${title} quiz`)] : ['xpeng.html', L('ຫຼິ້ນເກມ', 'Play the quiz')]
      ].map(x => item(...x)).join('')}</ul></div>
    </nav>
    <div class="end"><span>XPENG Laos</span><a href="#top">${L('ກັບຂຶ້ນເທິງ', 'Back to top')}${icon('M12 19V5M6 11l6-6 6 6')}</a></div>
  </div>`;
})();
