/* ---------- state ---------- */
let S = {
  step: 0,
  max: 0,
  client: {},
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
try {
  const sv = JSON.parse(localStorage.getItem('gj-design') || 'null');
  if (sv && sv.v === 1) S = Object.assign(S, sv.s);
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('gj-design', JSON.stringify({ v: 1, s: S }));
  } catch (e) {}
};
function get(p) {
  return p.split('.').reduce((o, k) => (o ? o[k] : undefined), S);
}
function setv(p, v) {
  const k = p.split('.');
  let o = S;
  for (let i = 0; i < k.length - 1; i++) o = o[k[i]] = o[k[i]] || {};
  o[k.at(-1)] = v;
}
function mm() {
  const c = CARATS.find((x) => String(x[0]) === String(S.main.carat));
  return c ? c[1] : 6.5;
}
function cur() {
  const stone = S.main.stone || 'diamond';
  const col = GEMC[stone] || GEMC.diamond;
  const sm = S.side.mat && S.side.mat !== 'same' ? GEMC[S.side.mat] : col;
  const st = S.setting.main || '';
  return {
    metal: S.metal || 'silver',
    style: S.style,
    cut: S.main.cut || 'round',
    col,
    scol: sm || GEMC.diamond,
    stone,
    count: +(S.main.count || 1),
    gs: 5 + mm() * 1.15,
    setting: st,
    halo: ['halo', 'doublehalo'].includes(S.side.place),
    side: S.side.shape,
    shank: S.parts.shank,
    chain: S.parts.chain,
    width: S.parts.width,
    coverage: S.side.place,
  };
}

/* ---------- pages: each step is its own HTML file ---------- */
const ROOT = document.body.dataset.root || '';
const stepUrl = (i) => (i === 0 ? ROOT + 'index.html' : (ROOT ? '' : 'pages/') + STEPS[i].page + '.html');
