/* ---------- UI helpers ---------- */
function card(g, v, l, sub, art, cls = '') {
  if (!isAllowed(g, v)) return ''; // cannot be built with the choices so far
  const on = String(get(g)) === String(v);
  return `<button type="button" class="opt ${cls}" data-g="${g}" data-v="${esc(v)}" aria-pressed="${on}">${art}<b>${esc(l)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
}
function chip(g, v, l, sub) {
  if (!isAllowed(g, v)) return '';
  return `<button type="button" class="chip" data-g="${g}" data-v="${esc(v)}" aria-pressed="${String(get(g)) === String(v)}">${esc(l)}${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
}
const sec = (t, s) => `<div class="sec"><h3>${t}</h3>${s ? `<span>${s}</span>` : ''}</div>`;
const tip = (t) => `<div class="tip"><b>Designer note.</b> ${t}</div>`;
const P = (type, o) => svg(piece(type, o));
const cgLink = () => {
  const t = TYPES.find((x) => x[0] === S.type);
  const u = t && t[3] ? GJ.cgtrader + '/' + t[3] : GJ.cgtrader;
  return `<p class="cg">Want more ideas? <a href="${u}" target="_blank" rel="noopener">Browse ${t ? esc(t[1].toLowerCase()) : 'jewelry'} designs on CGTrader</a> and paste the link of any design you love in the notes on the last step.</p>`;
};
const needsSize = () =>
  ({
    ring: 'ring',
    band: 'ring',
    set: 'ring',
    bracelet: 'wrist',
    bangle: 'wrist',
    tennis: 'wrist',
    choker: 'neck',
    anklet: 'ankle',
  })[S.type];
const RINGS = [];
for (let u = 3; u <= 13; u += 0.5) {
  const d = 11.63 + 0.8128 * u;
  RINGS.push([String(u), `US ${u} · EU ${Math.round(d * Math.PI)} · Ø ${d.toFixed(1)} mm`]);
}
const WRISTS = [];
for (let w = 13; w <= 21; w++) WRISTS.push([String(w), `Wrist ${w} cm → bracelet about ${w + 1.5}–${w + 2} cm`]);
const NECKS = [];
for (let n = 30; n <= 42; n++) NECKS.push([String(n), `${n} cm`]);
const ANKLES = [];
for (let a = 21; a <= 28; a++) ANKLES.push([String(a), `${a} cm`]);
const opts = (arr, val) =>
  `<option value="">Choose…</option><option value="unsure"${val === 'unsure' ? ' selected' : ''}>Not sure — please advise me</option>` +
  arr.map(([v, l]) => `<option value="${v}"${v === val ? ' selected' : ''}>${esc(l)}</option>`).join('');
