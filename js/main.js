$('#brandLogo').innerHTML = logoSVG('h');
$('#hlinks').innerHTML = [
  GJ.instagram && ['Instagram', GJ.instagram],
  GJ.whatsapp && ['WhatsApp', 'https://wa.me/' + GJ.whatsapp.replace(/\D/g, '')],
  GJ.menu && ['Menu', GJ.menu],
  ['Email', 'mailto:' + GJ.email],
]
  .filter(Boolean)
  .map(([l, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${l}</a>`)
  .join('');
/* which page are we on? Pages are only reachable in order, and steps that do not
   apply to this piece (e.g. side stones on a collier) are skipped automatically. */
const at = STEPS.findIndex((x) => x.page === document.body.dataset.page);
fitToType();
while (skipped(S.max)) S.max = nextStep(S.max); // skipped steps count as done
const target = skipped(at) ? nextStep(at) : at;
if (target > S.max) nav(stepUrl(S.max), true);
else if (target !== at) nav(stepUrl(target), true);
else {
  S.step = at;
  render();
}
