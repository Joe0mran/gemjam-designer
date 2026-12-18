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
/* which page are we on? Pages are only reachable in order. */
const at = STEPS.findIndex((x) => x.page === document.body.dataset.page);
if (at > S.max && at > 0) location.replace(stepUrl(S.max));
else {
  S.step = at;
  fitToType();
  render();
}
