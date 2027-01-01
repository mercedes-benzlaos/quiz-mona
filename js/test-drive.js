// The test-drive form on test-drive.html and l03.html: days, time of day and the WhatsApp message.
// Load after js/xpeng-prices.js. Call TestDrive(() => 'XPENG G6') once; the function it returns redraws the form.
window.TestDrive = car => {
  const $ = id => document.getElementById(id), t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const WEEK = ['ວັນອາທິດ', 'ວັນຈັນ', 'ວັນອັງຄານ', 'ວັນພຸດ', 'ວັນພະຫັດ', 'ວັນສຸກ', 'ວັນເສົາ'];
  const MONTH = ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'];

  // Showroom hours by weekday (0 = Sunday), as [opens, closes] in hours: 8.5 is 8:30. No lunch break.
  // A day without hours here offers morning or afternoon. The last test drive starts an hour before closing.
  const HOURS = { 6: [8.5, 15] };

  // The next 30 days by name, starting tomorrow, so nobody mixes up the day and the month.
  // The showroom is open Monday to Saturday, so Sundays are left out.
  function days() {
    const picked = Math.max($('day').selectedIndex, 0), today = new Date();
    const open = Array.from({ length: 30 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1)).filter(d => d.getDay() !== 0);
    $('day').replaceChildren(...open.map((d, i) => {
      const name = t(`${WEEK[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}`, d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      const o = new Option(name, name, false, i === picked);
      o.dataset.weekday = d.getDay();
      return o;
    }));
  }

  function times() {
    const hours = HOURS[$('day').selectedOptions[0].dataset.weekday], before = $('time').value, same = $('time').selectedIndex;
    const list = hours ? Array.from({ length: (hours[1] - 1 - hours[0]) * 2 + 1 }, (_, i) => hours[0] + i / 2).map(h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`)
      : [t('ຕອນເຊົ້າ', 'Morning'), t('ຕອນບ່າຍ', 'Afternoon')];
    const pick = list.includes(before) ? list.indexOf(before) : !hours && same === 1 && !/\d/.test(before) ? 1 : 0;
    $('time').replaceChildren(...list.map((x, i) => new Option(x, x, false, i === pick)));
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
