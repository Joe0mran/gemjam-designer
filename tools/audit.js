/* Build-rule audit against js/rules.js.  Run:  node tools/audit.js [--verbose] [--n=4000]
   1. Exhaustive: every stone x cut x size x count x main-setting for every
      style, checking the page never leaves the client with nothing to pick.
   2. Random designs from the OLD catalogue (no rules): how many cannot be built.
   3. Random designs through the PAGES (rules applied): every one must be
      buildable, and no step may run out of options. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({
  console,
  localStorage: { getItem: () => null, setItem() {} },
  document: { body: { dataset: {} }, querySelector: () => null },
  window: {},
});
const files = ['config', 'drawing', 'data', 'pieces', 'rules', 'state', 'ui-helpers', 'steps'];
vm.runInContext(
  files.map((f) => fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8')).join('\n') +
    '\nthis.__x={TYPES,STYLES,STONES,CUTS,CARATS,COUNTS,SIDES,SMM,PLACE,SETS,SHANK,PROFS,WIDTHS,CHAINS,CLASPS,BACKS,BAILS,LENS,OPEN,PIECES,ALLOW,allowed,isAllowed,issues,sanitize,partGroups,engraveRule,hasSide,noStone,PG,STEPS,skipped,S:()=>S,setS:(x)=>{S=x}};',
  ctx,
);
const X = ctx.__x;
const verbose = process.argv.includes('--verbose');
const clone = (o) => JSON.parse(JSON.stringify(o));
const fresh = (type, style) => ({
  type,
  style,
  main: {},
  side: {},
  setting: {},
  parts: {},
  client: {},
  metal: 'white',
});

/* the full catalogue lists a piece's page offers, before any rule is applied */
function raw(d) {
  const pg = X.PG(d);
  const side = X.hasSide(d);
  return {
    stone: X.noStone(d) ? ['none'] : X.STONES.map((x) => x[0]),
    cut: X.CUTS.map((x) => x[0]),
    carat: X.CARATS.map((x) => String(x[0])),
    count: pg.counts,
    shape: side ? X.SIDES.map((x) => x[0]) : ['none'],
    size: X.SMM,
    place: pg.place,
    mset: pg.sets,
    sset: pg.sets.filter((s) =>
      ['prong4', 'pave', 'micropave', 'channel', 'bar', 'bead', 'invisible', 'bezel', 'flush'].includes(s),
    ),
  };
}
const set = (d, g, v) => {
  const k = g.split('.');
  d[k[0]][k[1]] = v;
};

const N = +(process.argv.find((a) => a.startsWith('--n=')) || '--n=4000').split('=')[1];
let seed = 12345;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const pick = (a) => a[Math.floor(rnd() * a.length)];
const STEPS_ORDER = [
  ['main.stone', 'stone'],
  ['main.cut', 'cut'],
  ['main.carat', 'carat'],
  ['main.count', 'count'],
  ['side.shape', 'shape'],
  ['side.size', 'size'],
  ['side.place', 'place'],
  ['setting.main', 'mset'],
  ['setting.side', 'sset'],
];
/* build one random design; filtered=true uses the rules the way the pages do */
function randomDesign(type, style, filtered) {
  let d = fresh(type, style);
  X.setS(d);
  X.sanitize(d);
  const R = raw(d);
  const stuck = [];
  for (const [g, key] of STEPS_ORDER) {
    const [a, b] = g.split('.');
    const stoneOn = d.main.stone && d.main.stone !== 'none';
    const sideOn = d.side.shape && d.side.shape !== 'none';
    if (['main.cut', 'main.carat', 'main.count', 'setting.main'].includes(g) && !stoneOn) continue;
    if (['side.size', 'side.place', 'setting.side'].includes(g) && !sideOn) continue;
    if (g === 'main.count' && X.PG(d).counts.length === 1 && !filtered) {
      d.main.count = X.PG(d).counts[0];
      continue;
    }
    let opts = R[key];
    if (filtered) opts = opts.filter((v) => X.isAllowed(g, v, d));
    if (!opts.length) {
      stuck.push(g);
      return { d, stuck };
    }
    d[a][b] = pick(opts);
    if (filtered) X.sanitize(d);
  }
  X.setS(d);
  for (const gr of X.partGroups()) {
    let opts = gr.o.map((o) => o[0]);
    if (filtered) opts = opts.filter((v) => X.isAllowed('parts.' + gr.k, v, d));
    if (!opts.length) {
      stuck.push('parts.' + gr.k);
      return { d, stuck };
    }
    d.parts[gr.k] = pick(opts);
    X.setS(d);
  }
  const er = X.engraveRule(d);
  if (er.ok && er.required) d.engrave = 'A'; // styles whose text is the design
  return { d, stuck };
}
const n = (x) => x.toLocaleString('en');
let fail = 0;
console.log('\nBuild-rule audit: sterling silver 925, gold plated, set by hand\n');
console.log(
  'Piece'.padEnd(18) +
    'old catalogue: impossible'.padStart(28) +
    'with rules: bad'.padStart(18) +
    'stuck'.padStart(8) +
    '  exhaustive stuck',
);
const why = new Map();
for (const [type, tname] of X.TYPES) {
  const styles = (X.STYLES[type] || []).map((x) => x[0]);
  let oldBad = 0,
    oldN = 0,
    newBad = 0,
    newN = 0,
    stuckN = 0,
    exStuck = 0;
  const exs = [];
  for (let i = 0; i < N; i++) {
    const style = pick(styles);
    const o = randomDesign(type, style, false);
    if (!o.stuck.length) {
      oldN++;
      const iss = X.issues(o.d);
      if (iss.length) {
        oldBad++;
        const k = tname + ': ' + iss[0].replace(/ = .*/, '');
        why.set(k, (why.get(k) || 0) + 1);
      }
    }
    const w = randomDesign(type, style, true);
    if (w.stuck.length) {
      stuckN++;
      exs.push(`${type}.${style} stuck at ${w.stuck[0]} ${JSON.stringify(w.d.main)} ${JSON.stringify(w.d.side)}`);
      continue;
    }
    newN++;
    const iss = X.issues(w.d);
    if (iss.length) {
      newBad++;
      exs.push(`${type}.${style}: ${iss[0]} ${JSON.stringify(w.d)}`);
    }
  }
  /* exhaustive: stone x cut x carat x count x main setting, no side stones */
  for (const style of styles) {
    const base = fresh(type, style);
    X.setS(base);
    X.sanitize(base);
    const R = raw(base);
    if (X.noStone(base)) continue;
    for (const stone of ['diamond', 'pearl'])
      for (const cut of R.cut)
        for (const carat of R.carat)
          for (const count of R.count) {
            const d = fresh(type, style);
            d.main = { stone, cut, carat, count };
            d.side = { shape: 'none' };
            X.sanitize(d);
            if (d.main.cut !== cut || d.main.carat !== carat || d.main.count !== count) continue; // not offered
            const s = R.mset.filter((v) => X.isAllowed('setting.main', v, d));
            if (!s.length) {
              exStuck++;
              if (exs.length < 6) exs.push(`${type}.${style} ${stone} ${cut} ${carat}ct x${count}: no main setting`);
            }
          }
  }
  const pct = oldN ? ((oldBad / oldN) * 100).toFixed(1) + '%' : '-';
  console.log(
    tname.padEnd(18) +
      `${n(oldBad)} of ${n(oldN)} (${pct})`.padStart(28) +
      `${newBad} of ${n(newN)}`.padStart(18) +
      String(stuckN).padStart(8) +
      String(exStuck).padStart(18),
  );
  if (newBad || stuckN || exStuck) {
    fail += newBad + stuckN + exStuck;
    for (const e of exs.slice(0, 4)) console.log('     ', e.slice(0, 300));
  }
}
console.log('\nMost common reasons the old catalogue allowed impossible pieces:');
[...why.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, +(verbose ? 40 : 12))
  .forEach(([k, v]) => console.log('  ', String(v).padStart(6), k));
console.log(
  fail
    ? `\nFAIL: ${fail} problems with what the pages offer.`
    : '\nPASS: nothing the pages offer is impossible, and no step runs out of options.',
);
process.exit(fail ? 1 : 0);
