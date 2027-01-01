// Prices typed in the team's Google Sheets "Car Prices - XPENG" and "Car Prices - Mercedes-Benz".
// Load after xpeng-prices.js or mercedes-prices.js and register-config.js, before the page's own script.
// The prices in those two files are only used until the sheet has answered, or if it never does.
window.LivePrices = (() => {
  const BRAND = window.XPENG_PRICES ? 'xpeng' : 'mercedes', KEY = `live-prices-${BRAND}`, FRESH = 60e3, KEEP = 7 * 24 * 3600e3;
  const xpeng = window.XPENG_PRICES, benz = window.BENZ_PRICES;
  const lists = ['extraColors', 'wheelOptions', 'addOns'];
  // Versions can share one list of options, but the sheet prices them one by one.
  xpeng?.models.forEach(m => m.versions.forEach(v => lists.forEach(k => { if (v[k]) v[k] = v[k].map(o => ({ ...o })); })));

  const between = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;
  // An empty price in the sheet (null here) means "ask us".
  function put(item, price) {
    item.price = price ?? undefined;
    item.ask = price === null;
  }
  function car(item, row) {
    if (!Array.isArray(row)) return;
    const [price, old] = row;
    if (price !== null && !between(price, 10000, 1000000)) return;
    put(item, price);
    item.oldPrice = price !== null && between(old, price + 1, 1000000) ? old : undefined;
    if ('deal' in item || row[2]) item.deal = String(row[2] || '').replace(/[<>&"]/g, '').slice(0, 30);
  }
  function use(out) {
    xpeng?.models.forEach(m => m.versions.forEach(v => {
      car(v, out.cars?.[v.stock]);
      lists.forEach(k => v[k]?.forEach(o => {
        const price = out.options?.[`${v.stock}||${o.name}`];
        if (price === null || price === 0 || between(price, 100, 50000)) put(o, price);
      }));
    }));
    benz?.models.forEach(m => car(m, out.cars?.[m.id]));
  }

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const age = saved ? Date.now() - saved.at : Infinity;
  if (age < KEEP) use(saved.out); else saved = null;

  return {
    // Calls changed() only when the sheet says something else than what is already on the page.
    async load(changed) {
      if (age < FRESH) return;
      try {
        const out = await (await fetch(window.REGISTER_ENDPOINT + `?prices=${BRAND}`)).json();
        if (!out.ok) return;
        const same = saved && JSON.stringify(saved.out) === JSON.stringify(out);
        if (!same) { use(out); changed(); }
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), out }));
      } catch (e) { console.error(e); }
    }
  };
})();
