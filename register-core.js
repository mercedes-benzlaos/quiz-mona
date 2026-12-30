// Shared by the quiz registration form and the booth page.
window.Registration = (() => {
  // Returns 020XXXXXXXX or 030XXXXXXX for Lao numbers, +<digits> for foreign ones, or null.
  function cleanPhone(raw) {
    const plus = /^\s*(\+|00)/.test(raw);
    let d = raw.replace(/\D/g, '').replace(/^00/, '');
    if (d.startsWith('856')) d = d.slice(3);
    else if (plus) return /^\d{8,15}$/.test(d) ? '+' + d : null;
    d = '0' + d.replace(/^0/, '');
    return /^0(20\d{8}|30\d{7})$/.test(d) ? d : null;
  }

  // text/plain avoids a CORS preflight, which Apps Script does not answer.
  async function send(data) {
    const res = await fetch(window.REGISTER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    return out;
  }

  return { cleanPhone, send };
})();
