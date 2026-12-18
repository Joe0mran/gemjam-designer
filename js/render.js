/* ---------- render ---------- */
function render(focus) {
  const st = STEPS[S.step];
  $('#stepper').innerHTML = STEPS.map(
    (x, i) =>
      `<li>${i > S.max ? `<span class="lk off" style="--g:${STEPC[i][0]}">${i + 1}. ${x.n}</span>` : `<a class="lk ${i < S.max ? 'done' : ''}" href="${stepUrl(i)}" style="--g:${STEPC[i][0]};--gi:${STEPC[i][1] || '#fff'}" ${i === S.step ? 'aria-current="step"' : ''}>${i + 1}. ${x.n}</a>`}</li>`,
  ).join('');
  const last = st.last,
    first = S.step === 0;
  document.body.dataset.at = S.step;
  $('#prog').style.width = (S.step / (STEPS.length - 1)) * 100 + '%';
  $('#prog').style.setProperty('--bw', (document.querySelector('.prog').clientWidth || 1000) + 'px');
  $('#main').style.setProperty('--g', STEPC[S.step][0]);
  $('#main').innerHTML =
    st.r() +
    (last
      ? ''
      : `<div class="err" id="err" role="status"></div><div class="nav">${first ? '<span></span>' : '<button type="button" class="btn alt" id="back">Back</button>'}<button type="button" class="btn ${first ? 'pink' : ''}" id="next">${first ? 'Start designing' : S.step === STEPS.length - 2 ? 'Confirm and send' : 'Next'}</button></div>`);
  preview();
  const ac = document.querySelector('[aria-current=step]');
  if (ac) ac.scrollIntoView({ block: 'nearest', inline: 'center' });
  if (focus) {
    const el = document.querySelector(`[data-g="${focus[0]}"][data-v="${CSS.escape(focus[1])}"]`);
    if (el) el.focus({ preventScroll: true });
  }
  if (st.n === 'Confirm') initAI();
  if (last && !sentFor.has(S.ref)) sendOrder();
  else if (last) {
    $('#sendState').innerHTML = sentFor.get(S.ref)
      ? '<b>Sent.</b> GemJam has received your design and will reply with your price.'
      : 'Your design was not sent automatically.';
    $('#fallback').hidden = !!sentFor.get(S.ref);
  }
  save();
}
function preview() {
  $('#pv').innerHTML = S.type
    ? piece(S.type)
    : piece('ring', { style: 'halo', metal: 'rose', stone: 'diamond', cut: 'oval', count: 1 });
  const r = S.type ? rows() : [['Start', 'Choose a piece to see it here']];
  $('#sum').innerHTML = r
    .slice(0, 9)
    .map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`)
    .join('');
}
function go(n) {
  n = Math.max(0, Math.min(STEPS.length - 1, n));
  S.max = Math.max(S.max, n);
  save();
  location.href = stepUrl(n);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-g]');
  if (b) {
    const g = b.dataset.g,
      v = b.dataset.v;
    const typeChanged = g === 'type' && S.type !== v;
    if (typeChanged) {
      S.style = '';
      S.parts = {};
      S.max = Math.min(S.max, S.step);
    }
    if (g === 'main.stone' && v === 'none') {
      S.setting.main = '';
    }
    setv(g, v);
    if (typeChanged) fitToType();
    if (g === 'side.place' && ['halo', 'doublehalo', 'hiddenhalo'].includes(v) && !S.setting.main) S.setting.main = v;
    if (g === 'style' && ['halo', 'threestone', 'toietmoi', 'cluster'].includes(v) && !S.setting.main)
      S.setting.main = v === 'halo' ? 'halo' : v;
    render([g, v]);
    return;
  }
  if (e.target.id === 'next') {
    const ok = STEPS[S.step].ok();
    if (ok !== true) {
      $('#err').textContent = ok;
      return;
    }
    go(S.step + 1);
  }
  if (e.target.id === 'back') go(S.step - 1);
  if (e.target.id === 'heroStart') go(1);
  if (e.target.id === 'copyBtn') {
    navigator.clipboard.writeText(orderText()).then(
      () => {
        e.target.textContent = 'Copied';
      },
      () => {
        e.target.textContent = 'Select the summary below and copy it';
      },
    );
  }
  if (e.target.id === 'newBtn') {
    const c = S.client;
    S = {
      step: 2,
      max: 2,
      client: c,
      type: '',
      style: '',
      main: {},
      side: {},
      setting: {},
      parts: {},
      metal: '',
      engrave: '',
      notes: '',
      ref: '',
      confirm: false,
      ai: '',
    };
    save();
    location.href = stepUrl(2);
  }
  if (e.target.id === 'aiBtn') runAI();
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.c) {
    S.client[t.dataset.c] = t.value;
    save();
  }
  if (t.dataset.s) {
    S.side[t.dataset.s] = t.value;
    save();
    preview();
  }
  if (t.dataset.x) {
    S[t.dataset.x] = t.value;
    save();
    preview();
  }
  if (t.id === 'conf') {
    S.confirm = t.checked;
    save();
    const b = $('#sheetBtn');
    if (b) {
      b.disabled = !t.checked;
      $('#sheetHint').textContent = t.checked
        ? 'A 3D render with front, side and top views.'
        : 'Tick the box above to unlock your 3D product sheet.';
    }
  }
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.c) {
    S.client[e.target.dataset.c] = e.target.value;
    save();
    preview();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox])')) {
    e.preventDefault();
    $('#next') && $('#next').click();
  }
});
