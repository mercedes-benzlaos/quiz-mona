// The test-drive form on test-drive.html and l03.html: days, time of day and the WhatsApp message.
// Load after js/xpeng-prices.js. Call TestDrive(() => 'XPENG G6') once; the function it returns redraws the form.
window.TestDrive = car => {
  const $ = id => document.getElementById(id), t = (lo, en) => document.documentElement.lang === 'en' ? en : lo;
  const WEEK = ['ວັນອາທິດ', 'ວັນຈັນ', 'ວັນອັງຄານ', 'ວັນພຸດ', 'ວັນພະຫັດ', 'ວັນສຸກ', 'ວັນເສົາ'];
  const MONTH = ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'];

  // The next 30 days by name, starting tomorrow, so nobody mixes up the day and the month.
  // The showroom is open Monday to Saturday, so Sundays are left out.
  function days() {
    const picked = Math.max($('day').selectedIndex, 0), today = new Date();
    const open = Array.from({ length: 30 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1)).filter(d => d.getDay() !== 0);
    $('day').replaceChildren(...open.map((d, i) => {
      const name = t(`${WEEK[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}`, d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      return new Option(name, name, false, i === picked);
    }));
  }

  function book() {
    const name = car(), slot = +document.querySelector('[name=slot]:checked').value;
    const when = [$('day').value, [t('ຕອນເຊົ້າ', 'morning'), t('ຕອນບ່າຍ', 'afternoon')][slot]].join(', ');
    const text = `${t(`ສະບາຍດີ, ຂໍນັດທົດລອງຂັບ ${name}`, `Hello, I would like to test drive the ${name}`)}\n${t('ມື້', 'Day')}: ${when}`;
    $('book').href = `https://wa.me/${window.XPENG_PRICES.whatsapp}?text=${encodeURIComponent(text)}`;
    $('book').dataset.lead = JSON.stringify({ from: 'ນັດທົດລອງຂັບ', model: name, options: when });
  }

  const draw = () => { days(); book(); };
  $('day').closest('form').addEventListener('change', book);
  document.addEventListener('langchange', draw);
  draw();
  return draw;
};
