// Notes every tap on a WhatsApp link in the team's Google Sheet, and puts the same short code
// at the end of the message, so the sales team can match a chat with its row.
// Pages describe the link with data-lead='{"from":"...","model":"..."}'.
// Load after register-config.js and register-core.js.
// Fields named lead-name and lead-phone, where a page has them, are optional for the customer.
(() => {
  const BRANDS = { xpeng: 'XP', mercedes: 'MB' }, REPEAT = 30 * 60 * 1000;
  const brand = document.currentScript.dataset.brand, { cleanPhone } = window.Registration;
  const sent = new Map(); // message -> { code, at }, so tapping twice gives one row
  const field = id => document.getElementById(id)?.value.trim() || '';

  // No letters or digits that look alike, because people read the code to each other.
  const newCode = () => BRANDS[brand] + '-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => 'ACDEFHJKMNPQRTUVWXY34679'[b % 24]).join('');

  function track(e) {
    const link = e.target.closest?.('a[href^="https://wa.me/"]');
    if (!link || (e.type === 'auxclick' && e.button !== 1)) return;
    try {
      const url = new URL(link.href), en = document.documentElement.lang === 'en';
      const name = field('lead-name').slice(0, 80), typed = field('lead-phone').slice(0, 30), phone = cleanPhone(typed) || typed;
      link.leadText = link.leadHref === link.href ? link.leadText : url.searchParams.get('text') || '';
      const text = [link.leadText, name && `${en ? 'Name' : 'ຊື່'}: ${name}`, phone && `${en ? 'Phone' : 'ເບີໂທ'}: ${phone}`].filter(Boolean).join('\n');
      const now = Date.now(), before = sent.get(text), again = before && now - before.at < REPEAT;
      const code = again ? before.code : newCode();
      link.href = url.origin + url.pathname + '?text=' + encodeURIComponent(`${text}\n\n${en ? 'From smpauto.la, code' : 'ຈາກເວັບ smpauto.la, ລະຫັດ'} ${code}`);
      link.leadHref = link.href;
      if (again) return;
      sent.set(text, { code, at: now });
      // keepalive lets the note finish while WhatsApp opens; nothing here may hold the customer up.
      fetch(window.REGISTER_ENDPOINT, {
        method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...JSON.parse(link.dataset.lead || '{}'), action: 'lead', brand, code, name, phone, lang: en ? 'en' : 'lo' })
      }).catch(() => {});
    } catch (err) { console.error(err); }
  }
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);

  // A mistyped number is pointed out, but never stops the customer.
  const phone = document.getElementById('lead-phone'), warn = document.getElementById('lead-warn');
  if (phone && warn) {
    const check = () => { warn.hidden = !phone.value.trim() || !!cleanPhone(phone.value); };
    phone.addEventListener('change', check);
    phone.addEventListener('input', () => { if (!warn.hidden) check(); });
  }
})();
