// Registration form shown before each quiz.
// The web app URL lives in register-config.js. While it is empty the form is off.
(() => {
  if (!window.REGISTER_ENDPOINT) return;
  const { cleanPhone, send } = window.Registration;

  const { brand, quiz } = document.currentScript.dataset;
  const mercedes = brand === 'mercedes';
  const company = mercedes ? 'Mercedes-Benz Laos' : 'XPENG Laos';
  const accent = mercedes ? '#0078d6' : '#beff55';
  const accentText = mercedes ? '#fff' : '#0e0e0c';
  const models = mercedes
    ? ['ລົດນ້ຳມັນ', 'ລົດໄຟຟ້າ', 'ຍັງບໍ່ແນ່ໃຈ']
    : ['MONA M03', 'L03', 'G6', 'G9', 'P7', 'X9', 'GX', 'ຍັງບໍ່ແນ່ໃຈ'];
  let playerId = null; // kept in memory only, so a shared tablet never shows the last player
  let resultSaved = Promise.resolve();

  const style = document.createElement('style');
  style.textContent = `
    .reg { width:min(92vw,430px); max-height:92vh; overflow:auto; box-sizing:border-box; border:0; border-radius:8px; padding:22px; background:#fff; color:#0e0e0c; font:16px/1.6 'Noto Sans Lao','Segoe UI',sans-serif; }
    .reg::backdrop { background:rgba(0,0,0,.65); }
    .reg h2 { margin:0 0 12px; font-size:1.3rem; }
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
      <h2 id="reg-title">ລົງທະບຽນກ່ອນຫຼິ້ນ</h2>
      <label>ຊື່ / Name<input name="name" maxlength="80" required></label>
      <label>ເບີໂທ / Phone<input name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="020 XXXX XXXX" required></label>
      <label>ສົນໃຈລຸ້ນໃດ (ບໍ່ບັງຄັບ)<select name="model"><option value="">ເລືອກ</option>${models.map(m => `<option>${m}</option>`).join('')}</select></label>
      <label class="check"><input type="checkbox" name="consent"><span>ຂ້ອຍຍິນຍອມໃຫ້ ${company} ເກັບຊື່, ເບີໂທ ແລະ ຄະແນນ ເພື່ອຈັດກິດຈະກຳ ແລະ ມອບລາງວັນ (ຈຳເປັນ)</span></label>
      <label class="check"><input type="checkbox" name="contact"><span>ໃຫ້ຕິດຕໍ່ກັບເລື່ອງລົດ ແລະ ໂປຣໂມຊັນໄດ້ (ບໍ່ບັງຄັບ)</span></label>
      <p class="error" role="alert"></p>
      <div class="row"><button type="button">ຍົກເລີກ</button><button type="submit">ເລີ່ມຫຼິ້ນ</button></div>
    </form>`;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const error = dialog.querySelector('.error');
  const submit = dialog.querySelector('[type=submit]');
  dialog.querySelector('[type=button]').onclick = () => dialog.close();

  const startQuiz = window.animateToQuiz;
  window.animateToQuiz = () => {
    if (playerId) return startQuiz();
    error.textContent = '';
    dialog.showModal();
  };

  form.onsubmit = async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const f = form.elements;
    const name = f.name.value.trim();
    const phone = cleanPhone(f.phone.value);
    error.textContent = '';
    if (!name) { error.textContent = 'ກະລຸນາໃສ່ຊື່ / Please enter your name'; return f.name.focus(); }
    if (!phone) { error.textContent = 'ເບີໂທບໍ່ຖືກຕ້ອງ / Please check your phone number'; return f.phone.focus(); }
    if (!f.consent.checked) { error.textContent = 'ກະລຸນາກົດຍິນຍອມກ່ອນ / Please tick the consent box'; return f.consent.focus(); }
    submit.disabled = true;
    submit.textContent = 'ກຳລັງບັນທຶກ...';
    try {
      const out = await send({ action: 'register', brand, quiz, name, phone, model: f.model.value, consent: true, contact: f.contact.checked });
      playerId = out.id;
      form.reset();
      dialog.close();
      startQuiz();
    } catch {
      error.textContent = 'ບັນທຶກບໍ່ໄດ້. ກະລຸນາກວດອິນເຕີເນັດ ແລ້ວລອງໃໝ່ / Could not save, please try again';
    } finally {
      submit.disabled = false;
      submit.textContent = 'ເລີ່ມຫຼິ້ນ';
    }
  };

  async function saveResult(result) {
    for (let i = 0; i < 3; i++) {
      try { return await send(result); } catch { await new Promise(r => setTimeout(r, 1500)); }
    }
  }

  const showQuizResults = window.showResults;
  window.showResults = () => {
    resultSaved = saveResult({ action: 'result', brand, id: playerId, score });
    showQuizResults();
    if (booth) booth.showNext(score === quizData.length);
  };

  // Booth mode: opened by booth.html after it has registered the player.
  // No device lock, and the page goes back to booth.html for the next person.
  const booth = new URLSearchParams(location.search).has('booth') ? startBooth() : null;

  function startBooth() {
    const home = 'booth.html' + (sessionStorage.getItem('booth_brand') ? '?brand=' + sessionStorage.getItem('booth_brand') : '');
    const player = JSON.parse(sessionStorage.getItem('booth_player') || 'null');
    sessionStorage.removeItem('booth_player');
    if (!player || player.brand !== brand) { location.replace(home); return null; }
    playerId = player.id;
    ['xpeng_quiz_won_time', 'mercedes_quiz_lock_time', 'mercedes_quiz_attempts'].forEach(key => localStorage.removeItem(key));
    window.addEventListener('load', () => startQuiz());

    const bar = document.createElement('div');
    bar.className = 'booth-bar';
    bar.hidden = true;
    bar.innerHTML = '<span></span><button type="button"></button>';
    document.body.append(bar);
    style.textContent += `
      .booth-bar { position:fixed; left:0; right:0; bottom:0; z-index:20; display:flex; justify-content:space-between; align-items:center; gap:16px; padding:14px 20px; background:#fff; color:#0e0e0c; font:700 1.1rem/1.5 'Noto Sans Lao','Segoe UI',sans-serif; }
      .booth-bar[hidden] { display:none; }
      .booth-bar span { overflow-wrap:anywhere; }
      .booth-bar button { flex:none; padding:14px 24px; border:0; border-radius:4px; background:${accent}; color:${accentText}; font:inherit; cursor:pointer; }
      .booth-on .quiz-card { max-height:calc(100vh - 130px); overflow-y:auto; box-sizing:border-box; margin-bottom:70px; }`;
    const [label, next] = bar.children;

    let timer;
    async function leave() {
      clearInterval(timer);
      next.disabled = true;
      next.textContent = 'ກຳລັງບັນທຶກ...';
      await Promise.race([resultSaved, new Promise(r => setTimeout(r, 6000))]);
      location.replace(home);
    }
    next.onclick = leave;

    // Leaves after the given seconds; the button counts down once the result is showing.
    function countdown(seconds) {
      clearInterval(timer);
      const draw = () => { next.textContent = `ຄົນຕໍ່ໄປ (${seconds})`; };
      draw();
      timer = setInterval(() => { seconds--; draw(); if (seconds <= 0) leave(); }, 1000);
    }
    const playing = () => { bar.hidden = true; document.body.classList.remove('booth-on'); countdown(90); };
    document.addEventListener('pointerdown', () => { if (bar.hidden) countdown(90); });
    ['resetQuiz', 'restartQuiz'].forEach(name => {
      const original = window[name];
      if (original) window[name] = () => { playing(); original(); };
    });
    playing();

    return {
      showNext(won) {
        setTimeout(() => {
          label.textContent = won ? `${player.name}: ຄະແນນເຕັມ, ໃຫ້ພະນັກງານກວດ` : player.name;
          bar.hidden = false;
          document.body.classList.add('booth-on');
          countdown(won ? 60 : 30);
        }, 600);
      }
    };
  }
})();
