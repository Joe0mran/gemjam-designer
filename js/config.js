/* ====== GEMJAM SETTINGS — edit these ====== */
const GJ = {
  email: 'gemjem925@gmail.com',
  whatsapp: '201099168364', // digits only with country code
  instagram: 'https://www.instagram.com/gemjam99/',
  menu: '', // link to your menu / catalogue page
  cgtrader: 'https://www.cgtrader.com/3d-print-models/jewelry',
};

const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
