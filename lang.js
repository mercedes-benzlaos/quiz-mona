// Lao / English switch shared by the home, booth and quiz pages. Lao is the default.
// Every text is on the page in both languages; this shows one and hides the other:
//   <span data-l="lo">ສະບາຍດີ</span><span data-l="en">Hello</span>   or, in scripts, L('ສະບາຍດີ', 'Hello')
// Put <button data-lang-switch></button> where the switch should appear.
(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = sessionStorage.getItem('site_lang'); } catch {}
  const asked = new URLSearchParams(location.search).get('lang');
  root.lang = (asked || saved) === 'en' ? 'en' : 'lo';

  const style = document.createElement('style');
  style.textContent = `
    html[lang=lo] [data-l=en], html[lang=en] [data-l=lo] { display:none !important; }
    [data-lang-switch] { display:inline-flex; width:auto; align-items:center; min-height:38px; margin:0; padding:6px 12px; border:1px solid; border-color:color-mix(in srgb,currentColor 40%,transparent); border-radius:99px; background:none; color:inherit; font:600 15px/1.4 'Figtree','Noto Sans Lao',sans-serif; white-space:nowrap; cursor:pointer; }
    [data-lang-switch] > span { display:inline-flex; align-items:center; gap:8px; padding:0; }
    [data-lang-switch] svg { display:block; width:26px; height:17px; border-radius:3px; }
    [data-lang-switch][hidden] { display:none; }
    [data-lang-switch]:hover { border-color:currentColor; }`;
  document.head.append(style);

  window.L = (lo, en) => `<span data-l="lo">${lo}</span><span data-l="en" lang="en">${en}</span>`;

  const english = '<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/></svg>EN';
  const lao = '<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#ce1126" d="M0 0h60v40H0z"/><path fill="#002868" d="M0 10h60v20H0z"/><circle cx="30" cy="20" r="8" fill="#fff"/></svg>ລາວ';

  // Also called by scripts that add a switch of their own, such as the registration form.
  window.fillLangSwitches = () => document.querySelectorAll('[data-lang-switch]:empty').forEach(b => {
    b.type = 'button';
    b.innerHTML = `<span data-l="lo" lang="en">${english}</span><span data-l="en" lang="lo">${lao}</span>`;
  });
  document.addEventListener('DOMContentLoaded', window.fillLangSwitches);
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-lang-switch]')) return;
    root.lang = root.lang === 'en' ? 'lo' : 'en';
    try { sessionStorage.setItem('site_lang', root.lang); } catch {}
    document.dispatchEvent(new Event('langchange'));
  });
  if (asked) try { sessionStorage.setItem('site_lang', root.lang); } catch {}
})();
