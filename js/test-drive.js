// The test-drive form on test-drive.html and l03.html: days, time of day and the WhatsApp message.
// Load after js/xpeng-prices.js. Call TestDrive(() => 'XPENG G6') once; the function it returns redraws the form.
window.TestDrive = car => {
  const $ = id => document.getElementById(id), t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const WEEK = ['ວັນອາທິດ', 'ວັນຈັນ', 'ວັນອັງຄານ', 'ວັນພຸດ', 'ວັນພະຫັດ', 'ວັນສຸກ', 'ວັນເສົາ'];
  const MONTH = ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'];

  // Showroom hours by weekday (0 = Sunday, closed), as [opens, closes] in hours: 8.5 is 8:30. No lunch break.
  // The last test drive starts an hour before closing. test-drive.html also states these hours.
  const WEEKDAY = [8.5, 17.5], HOURS = { 1: WEEKDAY, 2: WEEKDAY, 3: WEEKDAY, 4: WEEKDAY, 5: WEEKDAY, 6: [8.5, 15] };

  // The team needs a working day to get the car ready. Notes sent while the showroom is closed are
  // read when it opens, so the 24 hours count from then, and a day without hours does not count.
  const at = (d, hour) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(hour), hour % 1 * 60);
  const nextDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, d.getHours(), d.getMinutes());
  function earliest(now = new Date()) {
    let from = now;
    while (!HOURS[from.getDay()] || from >= at(from, HOURS[from.getDay()][1])) from = at(nextDay(from), 0);
    from = new Date(Math.max(from, at(from, HOURS[from.getDay()][0])));
    do from = nextDay(from); while (!HOURS[from.getDay()]);
    return from;
  }
  function slots(day, from) {
    const [opens, closes] = HOURS[day.getDay()];
    return Array.from({ length: (closes - 1 - opens) * 2 + 1 }, (_, i) => opens + i / 2).filter(h => at(day, h) >= from);
  }

  // The next 30 days by name, so nobody mixes up the day and the month. Days without free times are left out.
  let open = [];
  function days() {
    const before = $('day').selectedOptions[0]?.dataset.date, from = earliest();
    open = Array.from({ length: 30 }, (_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i))
      .filter(d => HOURS[d.getDay()]).map(d => ({ d, hours: slots(d, from) })).filter(x => x.hours.length);
    $('day').replaceChildren(...open.map(({ d }) => {
      const name = t(`${WEEK[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}`, d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      const date = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
      const o = new Option(name, name, false, date === before);
      o.dataset.date = date;
      return o;
    }));
  }

  function times() {
    const before = $('time').value, list = open[$('day').selectedIndex].hours.map(h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`);
    $('time').replaceChildren(...list.map(x => new Option(x, x, false, x === before)));
  }

  function book() {
    const name = car(), when = `${$('day').value}, ${$('time').value}`;
    const text = `${t(`ສະບາຍດີ, ຂໍນັດທົດລອງຂັບ ${name}`, `Hello, I would like to test drive the ${name}`)}\n${t('ມື້', 'Day')}: ${when}`;
    $('book').href = `https://wa.me/${window.XPENG_PRICES.whatsapp}?text=${encodeURIComponent(text)}`;
    $('book').dataset.lead = JSON.stringify({ from: 'ນັດທົດລອງຂັບ', model: name, options: when, day: $('day').selectedOptions[0].dataset.date, time: $('time').value });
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
