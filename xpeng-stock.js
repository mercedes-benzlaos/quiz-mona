// Which cars the team's stock sheet lists as ready, for the XPENG price and calculator pages.
// The sheet's script answers with 'Model|Version|Exterior' and 'Model|Version|Exterior|Interior'.
// Load after register-config.js. Names are matched through "stock" and "stockColors" in xpeng-prices.js.
window.XpengStock = (() => {
  const KEY = 'xpeng-stock-2';
  let stock = null, stockSeats = null;
  const names = (model, color) => [color, ...(model.stockColors?.[color] || [])];
  const api = {
    // Nothing is known until the answer arrives, or if it never does.
    get known() { return !!stock; },
    get knowsSeats() { return !!stockSeats; },
    has: (model, version, color) => names(model, color).some(c => stock.has(`${version.stock}|${c}`)),
    // The same question for one seat colour together with one body colour.
    hasSeat: (model, version, color, seat) => names(model, color).some(c => [seat.name, ...(seat.stock || [])].some(s => stockSeats.has(`${version.stock}|${c}|${s}`))),
    // A seat colour counts once the visitor picks it; the sheet names some seats we cannot match.
    ready: (model, version, color, seat) => api.has(model, version, color) && (!seat || !stockSeats || api.hasSeat(model, version, color, seat)),
    async load(changed) {
      const use = (list, seats) => { stock = new Set(list); stockSeats = seats ? new Set(seats) : null; changed(); };
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
      const age = saved ? Date.now() - saved.at : Infinity;
      if (age < 3600e3) use(saved.ready, saved.seats);
      if (age < 180e3) return;
      try {
        const out = await (await fetch(window.REGISTER_ENDPOINT + '?stock=xpeng')).json();
        if (!out.ok || !Array.isArray(out.ready)) return;
        use(out.ready, out.seats);
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), ready: out.ready, seats: out.seats }));
      } catch (e) { console.error(e); }
    }
  };
  return api;
})();
