/* ---------- sending ---------- */
/* remembered across page loads so a reload never sends the same order twice */
const sentFor = new Map(JSON.parse(sessionStorage.getItem('gj-sent') || '[]'));
const saveSent = () => {
  try {
    sessionStorage.setItem('gj-sent', JSON.stringify([...sentFor]));
  } catch (e) {}
};
async function sendOrder() {
  const ref = S.ref,
    c = S.client;
  const body = {
    _subject: `GemJam design request ${ref} – ${c.name || ''}`,
    _template: 'box',
    _captcha: 'false',
    _replyto: c.email || '',
    request: ref,
    client_name: c.name,
    mobile: c.mobile,
    email: c.email,
    instagram: c.instagram || '-',
    address: [c.address, c.city, c.country].filter(Boolean).join(', '),
    design: orderText(),
  };
  let ok = false;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 9000);
    const r = await fetch('https://formsubmit.co/ajax/' + GJ.email, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
    clearTimeout(t);
    const j = await r.json().catch(() => ({}));
    ok = r.ok && String(j.success) === 'true';
  } catch (e) {
    ok = false;
  }
  sentFor.set(ref, ok);
  saveSent();
  if (S.ref !== ref || !$('#sendState')) return;
  $('#sendState').innerHTML = ok
    ? '<b>Sent.</b> GemJam has received your design and will reply with your price.'
    : '<b>One more tap.</b> Your design could not be sent automatically from this page.';
  $('#fallback').hidden = ok;
}

/* ---------- optional AI description ---------- */
let sampleFn = null;
(async () => {
  try {
    if (window.claude && claude.use) {
      sampleFn = await claude.use('sample');
      if (sampleFn && STEPS[S.step].n === 'Confirm') initAI();
    }
  } catch (e) {
    sampleFn = null;
  }
})();
function initAI() {
  const b = $('#aiBox');
  if (!b || !sampleFn) return;
  b.hidden = false;
  if (S.ai) $('#aiOut').textContent = S.ai;
}
async function runAI() {
  const out = $('#aiOut'),
    btn = $('#aiBtn');
  if (!sampleFn) return;
  btn.disabled = true;
  out.textContent = 'Thinking…';
  const spec = rows()
    .map(([a, b]) => a + ': ' + b)
    .join('\n');
  try {
    const r = await sampleFn(
      `You are GemJam's jewelry designer. GemJam makes pieces in sterling silver 925 with gold plating. Using only the specification below, write (1) a warm 3-sentence description of the piece for the client, then (2) two short, practical suggestions to make the design even better, as a list starting with "•". No prices. Plain text only.\n\n${spec}`,
      {
        onText: ({ text }) => {
          out.textContent = text;
        },
        modelTier: 'quick',
      },
    );
    S.ai = r.text;
    out.textContent = r.text;
    save();
  } catch (e) {
    out.textContent =
      e && e.code === 'rate_limited'
        ? 'The AI designer is busy. Please try again in a minute.'
        : 'The AI designer is not available right now. Your design is complete without it.';
  }
  btn.disabled = false;
}
