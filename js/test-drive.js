// The test-drive form on test-drive.html and l03.html: days, time of day and the WhatsApp message.
// Load after js/xpeng-prices.js. Call TestDrive(() => 'XPENG G6') once; the function it returns redraws the form.
window.TestDrive = car => {
  const $ = id => document.getElementById(id), t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const WEEK = ['ວັນອາທິດ', 'ວັນຈັນ', 'ວັນອັງຄານ', 'ວັນພຸດ', 'ວັນພະຫັດ', 'ວັນສຸກ', 'ວັນເສົາ'];
  const MONTH = ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'];

  // Showroom hours by weekday (0 = Sunday, closed), as [opens, closes] in hours: 8.5 is 8:30. No lunch break.
  // The last test drive starts an hour before closing. test-drive.html also states these hours.
  const WEEKDAY = [8.5, 17.5], HOURS = { 1: WEEKDAY, 2: WEEKDAY, 3: WEEKDAY, 4: WEEKDAY, 5: WEEKDAY, 6: [8.5, 15] };

  // The next 30 days by name, starting tomorrow, so nobody mixes up the day and the month.
  // Days without hours are left out.
  function days() {
    const picked = Math.max($('day').selectedIndex, 0), today = new Date();
    const open = Array.from({ length: 30 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1)).filter(d => HOURS[d.getDay()]);
    $('day').replaceChildren(...open.map((d, i) => {
      const name = t(`${WEEK[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}`, d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      const o = new Option(name, name, false, i === picked);
      o.dataset.weekday = d.getDay();
      return o;
    }));
  }

  function times() {
    const [opens, closes] = HOURS[$('day').selectedOptions[0].dataset.weekday], before = $('time').value;
    const list = Array.from({ length: (closes - 1 - opens) * 2 + 1 }, (_, i) => opens + i / 2).map(h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`);
    $('time').replaceChildren(...list.map(x => new Option(x, x, false, x === before)));
  }

  function book() {
    const name = car(), when = `${$('day').value}, ${$('time').value}`;
    const text = `${t(`ສະບາຍດີ, ຂໍນັດທົດລອງຂັບ ${name}`, `Hello, I would like to test drive the ${name}`)}\n${t('ມື້', 'Day')}: ${when}`;
    $('book').href = `https://wa.me/${window.XPENG_PRICES.whatsapp}?text=${encodeURIComponent(text)}`;
    $('book').dataset.lead = JSON.stringify({ from: 'ນັດທົດລອງຂັບ', model: name, options: when });
  }

  // Name and phone are needed to confirm the booking. This runs before leads.js, so an unfinished form
  // neither opens WhatsApp nor adds a row to the team's sheet.
  const nameBad = () => !$('lead-name').value.trim(), phoneBad = () => !window.Registration.cleanPhone($('lead-phone').value);
  const mark = (input, warn, bad) => { $(warn).hidden = !bad; $(input).setAttribute('aria-invalid', bad); return bad; };
  const check = e => {
    if (!e.target.closest?.('#book')) return;
    const noName = mark('lead-name', 'name-warn', nameBad()), noPhone = mark('lead-phone', 'lead-warn', phoneBad());
    if (!noName && !noPhone) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    $(noName ? 'lead-name' : 'lead-phone').focus();
  };
  window.addEventListener('click', check, true);
  window.addEventListener('auxclick', check, true);
  $('lead-name').addEventListener('input', () => { if (!$('name-warn').hidden) mark('lead-name', 'name-warn', nameBad()); });
  $('lead-phone').addEventListener('input', () => { if (!$('lead-warn').hidden) mark('lead-phone', 'lead-warn', phoneBad()); });

  const draw = () => { days(); times(); book(); };
  $('day').closest('form').addEventListener('change', e => { if (e.target === $('day')) times(); book(); });
  document.addEventListener('langchange', draw);
  draw();
  return draw;
};
