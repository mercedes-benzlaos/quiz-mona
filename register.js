// Registration form shown before each quiz.
// The web app URL lives in register-config.js. While it is empty the form is off.
(() => {
  if (!window.REGISTER_ENDPOINT) return;
  const { cleanPhone, send } = window.Registration;
  // A phone may still hold an older page that does not load lang.js; it then gets both languages.
  const L = window.L || ((lo, en) => `${lo} / ${en}`);

  const { brand, quiz } = document.currentScript.dataset;
  const mercedes = brand === 'mercedes';
  const company = mercedes ? 'Mercedes-Benz Laos' : 'XPENG Laos';
  const accent = mercedes ? '#0078d6' : '#beff55';
  const accentText = mercedes ? '#fff' : '#0e0e0c';
  // The Lao text is what the sheet stores, whichever language the visitor reads.
  const unsure = ['ຍັງບໍ່ແນ່ໃຈ', 'Not sure yet'];
  const models = mercedes
    ? [['ລົດນ້ຳມັນ', 'Petrol or diesel'], ['ລົດໄຟຟ້າ', 'Electric'], unsure]
    : ['MONA M03', 'L03', 'G6', 'G9', 'The Next P7', 'P7', 'X9', 'GX', unsure].map(m => [m].flat());
  let playerId = null; // kept in memory only, so the next person on a shared phone never sees it

  const style = document.createElement('style');
  style.textContent = `
    .reg { width:min(92vw,430px); max-height:92vh; overflow:auto; box-sizing:border-box; border:0; border-radius:8px; padding:22px; background:#fff; color:#0e0e0c; font:16px/1.6 'Noto Sans Lao','Segoe UI',sans-serif; }
    .reg::backdrop { background:rgba(0,0,0,.65); }
    .reg h2 { margin:0 0 4px; font-size:1.3rem; line-height:1.4; }
    .reg label { display:block; margin:10px 0 0; font-weight:700; font-size:.95rem; }
    .reg input:not([type=checkbox]), .reg select { width:100%; box-sizing:border-box; margin-top:4px; padding:10px 12px; border:1px solid #8a8a84; border-radius:4px; background:#fff; color:inherit; font:inherit; font-weight:400; }
    .reg .check { display:flex; gap:10px; align-items:flex-start; font-weight:400; }
    .reg .check input { width:20px; height:20px; margin:3px 0 0; flex:none; }
    .reg .error { margin:12px 0 0; color:#b3261e; }
    .reg .error:empty { display:none; }
    .reg .row { display:flex; gap:10px; margin-top:18px; }
    .reg button { padding:12px 18px; border-radius:4px; border:1px solid #0e0e0c; background:#fff; color:#0e0e0c; font:inherit; font-weight:700; cursor:pointer; }
    .reg button[type=submit] { flex:1; border-color:${accent}; background:${accent}; color:${accentText}; }
    .reg button:disabled { opacity:.6; cursor:wait; }
    .reg :focus-visible { outline:3px solid #4b8bd8; outline-offset:2px; }`;
  document.head.append(style);

  const dialog = document.createElement('dialog');
  dialog.className = 'reg';
  dialog.setAttribute('aria-labelledby', 'reg-title');
  dialog.innerHTML = `
    <form novalidate autocomplete="off">
      <h2 id="reg-title">${L('ລົງທະບຽນກ່ອນຫຼິ້ນ', 'Register to play')}</h2>
      <label>${L('ຊື່', 'Name')}<input name="name" maxlength="80" required></label>
      <label>${L('ເບີໂທ', 'Phone')}<input name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="020 XXXX XXXX" required></label>
      <label>${L('ດຽວນີ້ທ່ານຢູ່ງານໃດ?', 'Which event are you at now?')}<input name="event" placeholder="Motor Show" maxlength="60" required></label>
      <label>${L('ສົນໃຈລຸ້ນໃດ (ບໍ່ບັງຄັບ)', 'Which model interests you? (optional)')}<select name="model"></select></label>
      <label class="check"><input type="checkbox" name="consent"><span>${L(`ຂ້ອຍຍິນຍອມໃຫ້ ${company} ເກັບຊື່, ເບີໂທ ແລະ ຄະແນນ ເພື່ອຈັດກິດຈະກຳ ແລະ ມອບລາງວັນ (ຈຳເປັນ)`, `I agree that ${company} may keep my name, phone number and score to run this activity and award prizes (required)`)}</span></label>
      <label class="check"><input type="checkbox" name="contact"><span>${L('ໃຫ້ຕິດຕໍ່ກັບເລື່ອງລົດ ແລະ ໂປຣໂມຊັນໄດ້ (ບໍ່ບັງຄັບ)', 'You may contact me about cars and promotions (optional)')}</span></label>
      <p class="error" role="alert"></p>
      <div class="row"><button type="button" class="cancel">${L('ຍົກເລີກ', 'Cancel')}</button><button type="submit">${L('ເລີ່ມຫຼິ້ນ', 'Start')}</button></div>
    </form>`;
  document.body.append(dialog);
  // Browsers do not hide options reliably, so the list is refilled when the language changes.
  const select = dialog.querySelector('select');
  const fillModels = () => {
    const picked = select.value, en = document.documentElement.lang === 'en';
    select.replaceChildren(new Option(en ? 'Choose' : 'ເລືອກ', ''), ...models.map(([lo, eng = lo]) => new Option(en ? eng : lo, lo)));
    select.value = picked;
  };
  fillModels();
  document.addEventListener('langchange', fillModels);
  const form = dialog.querySelector('form');
  const error = dialog.querySelector('.error');
  const submit = dialog.querySelector('[type=submit]');
  dialog.querySelector('.cancel').onclick = () => dialog.close();

  const startQuiz = window.animateToQuiz;
  window.animateToQuiz = () => {
    if (playerId) return startQuiz();
    error.textContent = '';
    dialog.showModal();
  };

  form.onsubmit = async submitted => {
    submitted.preventDefault();
    if (submit.disabled) return;
    const f = form.elements;
    const name = f.name.value.trim();
    const phone = cleanPhone(f.phone.value);
    const event = f.event.value.trim();
    error.textContent = '';
    if (!name) { error.innerHTML = L('ກະລຸນາໃສ່ຊື່', 'Please enter your name'); return f.name.focus(); }
    if (!phone) { error.innerHTML = f.phone.value.trim() ? L('ເບີໂທບໍ່ຖືກຕ້ອງ', 'Please check your phone number') : L('ກະລຸນາໃສ່ເບີໂທ', 'Please enter your phone number'); return f.phone.focus(); }
    if (!event) { error.innerHTML = L('ກະລຸນາໃສ່ຊື່ງານທີ່ທ່ານຢູ່ດຽວນີ້', 'Please enter the event you are at now'); return f.event.focus(); }
    if (!f.consent.checked) { error.innerHTML = L('ກະລຸນາກົດຍິນຍອມກ່ອນ', 'Please tick the consent box'); return f.consent.focus(); }
    submit.disabled = true;
    submit.innerHTML = L('ກຳລັງບັນທຶກ...', 'Saving...');
    try {
      const out = await send({ action: 'register', source: 'web', brand, quiz, name, phone, event, model: f.model.value, consent: true, contact: f.contact.checked });
      playerId = out.id;
      form.reset();
      dialog.close();
      startQuiz();
    } catch {
      error.innerHTML = L('ບັນທຶກບໍ່ໄດ້. ກະລຸນາກວດອິນເຕີເນັດ ແລ້ວລອງໃໝ່', 'Could not save, please try again');
    } finally {
      submit.disabled = false;
      submit.innerHTML = L('ເລີ່ມຫຼິ້ນ', 'Start');
    }
  };

  async function saveResult(result) {
    for (let i = 0; i < 3; i++) {
      try { return await send(result); } catch { await new Promise(r => setTimeout(r, 1500)); }
    }
  }

  const showQuizResults = window.showResults;
  window.showResults = () => {
    saveResult({ action: 'result', brand, id: playerId, score });
    showQuizResults();
  };

  // booth.html has already registered this player, so go straight to the first question.
  const player = JSON.parse(sessionStorage.getItem('booth_player') || 'null');
  if (player && player.brand === brand) {
    sessionStorage.removeItem('booth_player');
    playerId = player.id;
    window.addEventListener('load', () => {
      if (!document.getElementById('home-step').classList.contains('hidden')) startQuiz();
    });
  }
})();
