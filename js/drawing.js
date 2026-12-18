/* ---------- drawing kit ---------- */
const MET = {
  silver: ['#cfd3d8', '#7f8790'],
  white: ['#e8ebf0', '#8c95a1'],
  yellow: ['#ecc65e', '#9a7417'],
  rose: ['#eda792', '#a55c48'],
};
const GEMC = {
  diamond: '#eef8ff',
  lab: '#eef8ff',
  moissanite: '#f3fbff',
  cz: '#f8fbff',
  sapphire: '#2b56c8',
  ruby: '#c8193f',
  emerald: '#1d9a60',
  amethyst: '#8b52c6',
  morganite: '#f2a9b9',
  aquamarine: '#86d4e4',
  citrine: '#f1b83a',
  topaz: '#3fb1e6',
  onyx: '#2a2a30',
  pearl: '#f4efe6',
};
const CUT = {
  round: 'M0-1A1 1 0 1 1 0 1A1 1 0 1 1 0-1Z',
  oval: 'M0-1A.72 1 0 1 1 0 1A.72 1 0 1 1 0-1Z',
  princess: 'M-.88-.88H.88V.88H-.88Z',
  cushion: 'M-.5-.9H.5Q.9-.9.9-.5V.5Q.9.9.5.9H-.5Q-.9.9-.9.5V-.5Q-.9-.9-.5-.9Z',
  emerald: 'M-.48-1H.48L.72-.76V.76L.48 1H-.48L-.72.76V-.76Z',
  asscher: 'M-.55-.9H.55L.9-.55V.55L.55.9H-.55L-.9.55V-.55Z',
  radiant: 'M-.55-1H.55L.75-.8V.8L.55 1H-.55L-.75.8V-.8Z',
  marquise: 'M0-1Q.8 0 0 1Q-.8 0 0-1Z',
  pear: 'M0-1C.45-.5.78 0 .78.32C.78.72.42 1 0 1C-.42 1-.78.72-.78.32C-.78 0-.45-.5 0-1Z',
  heart:
    'M0 .95C-.45.6-1 .2-1-.32C-1-.75-.62-.98-.32-.98C-.14-.98 0-.86 0-.68C0-.86.14-.98.32-.98C.62-.98 1-.75 1-.32C1 .2.45.6 0 .95Z',
  baguette: 'M-.4-1H.4V1H-.4Z',
  tapered: 'M-.45-1H.45L.28 1H-.28Z',
  trillion: 'M0-.95L.95.72H-.95Z',
  rose: 'M0-1A1 1 0 1 1 0 1A1 1 0 1 1 0-1Z',
  oldmine: 'M-.6-.95H.6Q.95-.95.95-.6V.6Q.95.95.6.95H-.6Q-.95.95-.95.6V-.6Q-.95-.95-.6-.95Z',
};
const ns = 'vector-effect="non-scaling-stroke"';
function gem(cut, x, y, s, col, rot = 0) {
  const d = CUT[cut] || CUT.round;
  const pearl = col === GEMC.pearl;
  let f = `<path d="${d}" transform="scale(.5)" fill="none" stroke="rgba(30,40,60,.32)" stroke-width=".8" ${ns}/>`;
  if (cut === 'rose')
    f = `<path d="M0-1L.35 0 0 1-.35 0Z M-1 0L0-.35 1 0 0 .35Z" fill="none" stroke="rgba(30,40,60,.3)" stroke-width=".7" ${ns}/>`;
  if (cut === 'emerald' || cut === 'asscher' || cut === 'baguette')
    f += `<path d="${d}" transform="scale(.75)" fill="none" stroke="rgba(30,40,60,.25)" stroke-width=".7" ${ns}/>`;
  if (pearl) f = '';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(2)})"><path d="${pearl ? CUT.round : d}" fill="${col}" stroke="rgba(30,40,60,.6)" stroke-width="1.1" ${ns}/>${f}<path d="M-.42-.5L-.12-.62L-.3-.2Z" fill="#fff" opacity=".9"/></g>`;
}
const dot = (x, y, r, col) =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}" stroke="rgba(30,40,60,.5)" stroke-width=".6"/>`;
const pr = (x, y, m, r = 2.4) =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${m[0]}" stroke="${m[1]}" stroke-width=".8"/>`;
function band(cx, cy, rx, ry, w, m) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${m[1]}" stroke-width="${w + 2}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${m[0]}" stroke-width="${w}"/><ellipse cx="${cx}" cy="${cy - w * 0.18}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" opacity=".45" stroke-width="${Math.max(0.8, w / 4)}"/>`;
}
function ml(d, w, m) {
  return `<path d="${d}" fill="none" stroke="${m[1]}" stroke-width="${w + 1.6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${m[0]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const ep = (cx, cy, rx, ry, deg) => {
  const t = (deg * Math.PI) / 180;
  return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
};
const under = (cut, x, y, s, m, rot = 0) =>
  `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(2)})"><path d="${CUT[cut] || CUT.round}" fill="${m[0]}" stroke="${m[1]}" stroke-width="1" ${ns}/></g>`;
function chainPath(d, m, w = 1.6) {
  return `<path d="${d}" fill="none" stroke="${m[1]}" stroke-width="${w + 1}" stroke-dasharray="3 1.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${m[0]}" stroke-width="${w}" stroke-dasharray="3 1.6" stroke-linecap="round"/>`;
}
const qpt = (p0, p1, p2, t) => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];

/* centre stone cluster used by rings, pendants, studs */
function head(x, y, gs, o, m) {
  const cut = o.cut,
    col = o.col,
    st = o.setting || 'prong4',
    c = +o.count || 1;
  if (o.stone === 'none')
    return `<circle cx="${x}" cy="${y}" r="${gs * 0.6}" fill="${m[0]}" stroke="${m[1]}"/><circle cx="${x - gs * 0.2}" cy="${y - gs * 0.2}" r="${gs * 0.18}" fill="#fff" opacity=".6"/>`;
  let L;
  if (c === 2)
    L = [
      [x - gs * 0.55, y + gs * 0.3, gs * 0.78, -25],
      [x + gs * 0.55, y - gs * 0.3, gs * 0.78, 25],
    ];
  else if (c === 3)
    L = [
      [x - gs * 1.3, y + gs * 0.15, gs * 0.6, 0],
      [x + gs * 1.3, y + gs * 0.15, gs * 0.6, 0],
      [x, y, gs, 0],
    ];
  else if (c === 5)
    L = [
      [x - gs * 2.1, y + gs * 0.4, gs * 0.4, 0],
      [x + gs * 2.1, y + gs * 0.4, gs * 0.4, 0],
      [x - gs * 1.3, y + gs * 0.15, gs * 0.58, 0],
      [x + gs * 1.3, y + gs * 0.15, gs * 0.58, 0],
      [x, y, gs, 0],
    ];
  else if (c === 7) {
    L = [[x, y, gs * 0.5, 0]];
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 * Math.PI) / 180;
      L.unshift([x + Math.cos(a) * gs * 1.02, y + Math.sin(a) * gs * 1.02, gs * 0.45, 0]);
    }
  } else L = [[x, y, gs, 0]];
  let out = '';
  const halo = o.halo || st === 'halo' || st === 'doublehalo';
  if (halo && c < 7) {
    const R = gs * 1.28,
      n = Math.max(10, Math.round(gs * 1.25));
    out += `<circle cx="${x}" cy="${y}" r="${R}" fill="${m[0]}" stroke="${m[1]}" stroke-width="${gs * 0.36}"/>`;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out += dot(x + Math.cos(a) * R, y + Math.sin(a) * R, gs * 0.13, o.scol);
    }
    if (st === 'doublehalo') {
      const R2 = gs * 1.62,
        n2 = Math.round(n * 1.3);
      for (let i = 0; i < n2; i++) {
        const a = (i / n2) * Math.PI * 2;
        out += dot(x + Math.cos(a) * R2, y + Math.sin(a) * R2, gs * 0.12, o.scol);
      }
    }
  }
  const rot = st === 'kite' ? 45 : 0;
  for (const [gx, gy, s, r] of L) {
    if (['bezel', 'halfbezel', 'flush', 'illusion'].includes(st))
      out += under(cut, gx, gy, s * (st === 'illusion' ? 1.7 : 1.3), m, r + rot);
    if (st === 'tension')
      out += `<rect x="${gx - s * 1.9}" y="${gy - s * 0.55}" width="${s * 0.85}" height="${s * 1.1}" rx="${s * 0.2}" fill="${m[0]}" stroke="${m[1]}"/><rect x="${gx + s * 1.05}" y="${gy - s * 0.55}" width="${s * 0.85}" height="${s * 1.1}" rx="${s * 0.2}" fill="${m[0]}" stroke="${m[1]}"/>`;
    out += gem(cut, gx, gy, s, col, r + rot);
    let ang = [];
    if (
      [
        'prong4',
        'cathedral',
        'basket',
        'threestone',
        'toietmoi',
        'cluster',
        'hiddenhalo',
        'halo',
        'doublehalo',
      ].includes(st)
    )
      ang = [45, 135, 225, 315];
    if (st === 'prong6') ang = [30, 90, 150, 210, 270, 330];
    if (st === 'claw') ang = [37, 53, 127, 143, 217, 233, 307, 323];
    if (st === 'compass' || st === 'kite') ang = [0, 90, 180, 270];
    if (st === 'vprong') ang = [90, 270];
    for (const a of ang) {
      const t = (a * Math.PI) / 180;
      out += pr(gx + Math.cos(t) * s * 0.93, gy + Math.sin(t) * s * 0.93, m, Math.max(1.2, s * 0.17));
    }
  }
  return out;
}

/* full piece drawing (viewBox 0 0 120 120) */
function piece(type, o) {
  o = Object.assign(cur(), o || {});
  const m = MET[o.metal] || MET.silver,
    sty = o.style,
    gs = o.gs;
  switch (type) {
    case 'ring': {
      if (sty === 'stacking')
        return (
          band(60, 52, 32, 12, 4, m) +
          band(60, 70, 32, 12, 4, m) +
          [200, 230, 260, 290, 320, 350]
            .map((a) => {
              const p = ep(60, 70, 32, 12, a - 180);
              return dot(p[0], p[1], 1.7, o.col);
            })
            .join('') +
          band(60, 88, 32, 12, 4, m)
        );
      let s = band(60, 76, 31, 27, 6, m);
      if (sty === 'twisted' || o.shank === 'twisted')
        s = `<g transform="rotate(-7 60 76)">${band(60, 76, 31, 27, 3, m)}</g><g transform="rotate(7 60 76)">${band(60, 76, 31, 27, 3, m)}</g>`;
      if (o.shank === 'split') s = band(60, 78, 31, 25, 3, m) + band(60, 74, 31, 29, 3, m);
      if (o.shank === 'pave' || sty === 'eternity')
        for (let a = -170; a <= -10; a += 14)
          if (Math.abs(a + 90) > 22) {
            const p = ep(60, 76, 31, 27, a);
            s += dot(p[0], p[1], 1.6, o.scol);
          }
      if (o.side && o.side !== 'none' && o.shank !== 'pave')
        for (const a of [-118, -130, -142, -62, -50, -38]) {
          const p = ep(60, 76, 31, 27, a);
          s +=
            o.side === 'baguette' || o.side === 'tapered'
              ? gem(o.side, p[0], p[1], 2.6, o.scol, a + 90)
              : dot(p[0], p[1], 2, o.scol);
        }
      if (o.shank === 'cathedral') s += ml('M36 58Q44 40 54 44M84 58Q76 40 66 44', 2.4, m);
      if (o.shank === 'bypass') s += ml('M30 66Q40 36 58 40M90 86Q86 50 64 36', 3, m);
      if (o.shank === 'crisscross') s += ml('M40 54L58 44M80 54L62 44M40 44L56 54M80 44L64 54', 2, m);
      if (sty === 'signet')
        return (
          s +
          `<rect x="40" y="32" width="40" height="22" rx="8" fill="${m[0]}" stroke="${m[1]}" stroke-width="1.4"/><text x="60" y="48.5" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="15" font-style="italic" fill="${m[1]}">GJ</text>`
        );
      if (sty === 'celtic') s += ml('M34 60q6-10 12 0t12 0M74 60q6-10 12 0', 1.6, m);
      if (sty === 'vintage')
        for (let a = -160; a <= -20; a += 10) {
          const p = ep(60, 76, 35, 31, a);
          s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r=".9" fill="${m[1]}"/>`;
        }
      if (sty === 'serpent')
        return (
          s +
          ml('M30 66Q36 30 60 36Q80 40 86 30', 4, m) +
          `<ellipse cx="88" cy="28" rx="6" ry="4" fill="${m[0]}" stroke="${m[1]}"/>` +
          dot(90, 27, 1.3, o.col) +
          head(60, 38, gs * 0.55, o, m)
        );
      if (sty === 'butterfly')
        s +=
          `<path d="M60 40C44 20 34 30 42 42C34 50 48 58 60 44C72 58 86 50 78 42C86 30 76 20 60 40Z" fill="${m[0]}" stroke="${m[1]}"/>` +
          [
            [48, 32],
            [72, 32],
            [48, 48],
            [72, 48],
          ]
            .map((p) => dot(p[0], p[1], 2, o.scol))
            .join('');
      s += ml(
        `M${60 - gs * 0.6} ${40 + gs * 1.2}L${60 - gs * 0.4} ${40 + gs * 0.3}M${60 + gs * 0.6} ${40 + gs * 1.2}L${60 + gs * 0.4} ${40 + gs * 0.3}`,
        1.6,
        m,
      );
      return (
        s +
        head(
          60,
          40,
          sty === 'cocktail' ? gs * 1.2 : sty === 'butterfly' ? gs * 0.55 : gs,
          Object.assign({}, o, {
            halo: o.halo || ['halo', 'cocktail'].includes(sty) || sty === 'vintage',
            count: sty === 'threestone' ? 3 : sty === 'toietmoi' ? 2 : sty === 'cluster' ? 7 : o.count,
          }),
          m,
        )
      );
    }
    case 'band': {
      let s = band(60, 62, 36, 30, o.width ? +o.width * 1.6 + 3 : 11, m);
      if (sty === 'couple')
        return `<g transform="translate(-14 4) scale(.8)">${band(60, 62, 36, 30, 9, m)}</g><g transform="translate(36 22) scale(.65)">${band(60, 62, 36, 30, 7, m)}${dot(60, 32, 3, o.col)}</g>`;
      if (sty === 'celtic') s += ml('M30 74q8-12 16 0t16 0t16 0t16 0', 1.4, { 0: m[1], 1: m[1] });
      if (sty === 'engraved')
        s += `<text x="60" y="96" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="10" fill="${m[1]}">forever</text>`;
      const cov =
        sty === 'eternity'
          ? [0, 360]
          : sty === 'halfeternity'
            ? [20, 160]
            : o.coverage === 'full'
              ? [0, 360]
              : o.coverage === 'half'
                ? [20, 160]
                : null;
      if (cov && o.stone !== 'none') {
        for (let a = cov[0]; a < cov[1]; a += 15) {
          const p = ep(60, 62, 36, 30, a);
          if (a > 200 && a < 340) continue;
          s += gem(o.cut, p[0], p[1], 3.2, o.col);
        }
      } else if (o.stone !== 'none' && sty !== 'plain') s += gem(o.cut, 60, 92, 5, o.col);
      return s;
    }
    case 'bracelet':
    case 'anklet': {
      const ry = type === 'anklet' ? 22 : 30,
        rx = type === 'anklet' ? 46 : 40;
      let s = '';
      if (o.chain === 'tennis' || sty === 'tennis') {
        s = `<ellipse cx="60" cy="62" rx="${rx}" ry="${ry}" fill="none" stroke="${m[0]}" stroke-width="2"/>`;
        for (let a = 0; a < 360; a += 15) s += gem(o.cut, ...ep(60, 62, rx, ry, a), 3.4, o.col);
        return s;
      }
      s = chainLoop(60, 62, rx, ry, o.chain || 'cable', m);
      if (sty === 'station' || o.stations)
        for (const a of [30, 90, 150, 210, 270, 330]) {
          const p = ep(60, 62, rx, ry, a);
          s += under('round', p[0], p[1], 4.2, m) + gem(o.cut, p[0], p[1], 3.2, o.col);
        }
      if (sty === 'charm')
        for (const a of [60, 90, 120]) {
          const p = ep(60, 62, rx, ry, a);
          s += ml(`M${p[0]} ${p[1]}v6`, 1, m) + gem(a === 90 ? 'heart' : 'round', p[0], p[1] + 10, 4.5, o.col);
        }
      if (sty === 'id')
        s += `<rect x="44" y="${62 + ry - 6}" width="32" height="12" rx="5" fill="${m[0]}" stroke="${m[1]}"/><text x="60" y="${62 + ry + 3}" text-anchor="middle" font-size="8" font-family="Cormorant Garamond,serif" font-style="italic" fill="${m[1]}">Name</text>`;
      if (sty === 'evileye')
        s += `<ellipse cx="60" cy="${62 + ry}" rx="9" ry="6" fill="#fff" stroke="${m[1]}"/><circle cx="60" cy="${62 + ry}" r="4.2" fill="#2b56c8"/><circle cx="60" cy="${62 + ry}" r="1.8" fill="#111"/>`;
      if (type === 'anklet' && sty !== 'station' && sty !== 'charm')
        s += ml(`M60 ${62 + ry}v6`, 1, m) + gem(o.cut, 60, 62 + ry + 11, 4.5, o.col);
      return s;
    }
    case 'bangle': {
      if (sty === 'open')
        return ml('M36 40A31 27 0 1 0 84 40', 7, m) + head(30, 38, gs * 0.55, o, m) + head(90, 38, gs * 0.55, o, m);
      let s = band(60, 64, 40, 30, o.width ? +o.width * 1.4 + 2 : 8, m);
      if (sty === 'stone')
        for (let a = -150; a <= -30; a += 12) {
          const p = ep(60, 64, 40, 30, a);
          s += gem(o.cut, p[0], p[1], 3.3, o.col);
        }
      if (sty === 'serpent')
        s +=
          `<ellipse cx="60" cy="34" rx="8" ry="5" fill="${m[0]}" stroke="${m[1]}"/>` +
          dot(57, 33, 1.3, o.col) +
          dot(63, 33, 1.3, o.col);
      if (sty === 'plain' && o.stone !== 'none') s += head(60, 34, gs * 0.6, o, m);
      return s;
    }
    case 'tennis': {
      let s = `<ellipse cx="60" cy="62" rx="40" ry="30" fill="none" stroke="${m[0]}" stroke-width="2.4"/>`;
      for (let a = 0, i = 0; a < 360; a += 13, i++) {
        const p = ep(60, 62, 40, 30, a);
        const big = sty === 'graduated' ? 2.4 + 2.2 * Math.max(0, Math.sin((a * Math.PI) / 180)) : 3.6;
        s += gem(o.cut, p[0], p[1], big, sty === 'colour' && i % 2 ? GEMC.sapphire : o.col);
      }
      return s + `<rect x="54" y="${92 - 3}" width="12" height="6" rx="1.5" fill="${m[0]}" stroke="${m[1]}"/>`;
    }
    case 'pendant': {
      let s =
        chainPath('M10 6Q36 40 57 60M63 60Q84 40 110 6', m) +
        `<ellipse cx="60" cy="62" rx="3.4" ry="4.4" fill="none" stroke="${m[1]}" stroke-width="2.6"/><ellipse cx="60" cy="62" rx="3.4" ry="4.4" fill="none" stroke="${m[0]}" stroke-width="1.6"/>`;
      const y = 68 + gs;
      if (sty === 'initial')
        return (
          s +
          `<text x="60" y="${y + 12}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="600" font-size="44" fill="${m[0]}" stroke="${m[1]}" stroke-width=".8">A</text>` +
          dot(68, y - 10, 2.4, o.col)
        );
      if (sty === 'name')
        return (
          s +
          `<text x="60" y="${y + 4}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-weight="600" font-size="30" fill="${m[0]}" stroke="${m[1]}" stroke-width=".7">Layla</text>` +
          dot(88, y - 10, 2, o.col)
        );
      if (sty === 'calligraphy')
        return (
          s +
          `<text x="60" y="${y + 6}" text-anchor="middle" font-family="serif" font-weight="700" font-size="28" fill="${m[0]}" stroke="${m[1]}" stroke-width=".7">جوهرة</text>`
        );
      if (sty === 'cross') {
        for (let i = 0; i < 6; i++) s += gem(o.cut, 60, 70 + i * 7, 3.4, o.col);
        return s + gem(o.cut, 52, 84, 3.4, o.col) + gem(o.cut, 68, 84, 3.4, o.col);
      }
      if (sty === 'evileye')
        return (
          s +
          `<ellipse cx="60" cy="${y}" rx="${gs * 1.5}" ry="${gs}" fill="#fff" stroke="${m[1]}" stroke-width="1.5"/><circle cx="60" cy="${y}" r="${gs * 0.7}" fill="#2b56c8"/><circle cx="60" cy="${y}" r="${gs * 0.3}" fill="#111"/>` +
          [0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => dot(...ep(60, y, gs * 1.5, gs, a), 1.4, o.scol)).join('')
        );
      if (sty === 'heart') return s + under('heart', 60, y, gs * 1.35, m) + gem('heart', 60, y, gs, o.col);
      if (sty === 'geometric')
        return (
          s +
          `<path d="M60 ${y - gs * 1.5}l${gs * 1.3} ${gs * 0.75}v${gs * 1.5}l-${gs * 1.3} ${gs * 0.75}l-${gs * 1.3}-${gs * 0.75}v-${gs * 1.5}Z" fill="none" stroke="${m[0]}" stroke-width="2.6"/>` +
          gem(o.cut, 60, y, gs * 0.6, o.col)
        );
      if (sty === 'butterfly')
        return (
          s +
          `<path d="M60 ${y}C44 ${y - 22} 30 ${y - 10} 42 ${y}C32 ${y + 10} 48 ${y + 18} 60 ${y + 4}C72 ${y + 18} 88 ${y + 10} 78 ${y}C90 ${y - 10} 76 ${y - 22} 60 ${y}Z" fill="${m[0]}" stroke="${m[1]}"/>` +
          [
            [48, y - 8],
            [72, y - 8],
            [50, y + 8],
            [70, y + 8],
          ]
            .map((p) => dot(p[0], p[1], 2.4, o.scol))
            .join('')
        );
      return (
        s +
        head(60, y, gs, Object.assign({}, o, { halo: o.halo || sty === 'halo', count: o.count > 3 ? 3 : o.count }), m)
      );
    }
    case 'necklace':
    case 'choker': {
      const ch = type === 'choker';
      const P0 = [10, ch ? 26 : 8],
        P1 = [60, ch ? 74 : 112],
        P2 = [110, ch ? 26 : 8];
      let s =
        sty === 'collar'
          ? `<path d="M${P0[0]} ${P0[1]}Q60 ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${m[1]}" stroke-width="7"/><path d="M${P0[0]} ${P0[1]}Q60 ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${m[0]}" stroke-width="5.5"/>`
          : chainPath(`M${P0[0]} ${P0[1]}Q60 ${P1[1]} ${P2[0]} ${P2[1]}`, m);
      if (sty === 'riviera') {
        for (let t = 0.18; t <= 0.821; t += 0.04) {
          const p = qpt(P0, P1, P2, t);
          s += gem(o.cut, p[0], p[1], 2.8, o.col);
        }
        return s;
      }
      if (sty === 'graduated') {
        for (let t = 0.3; t <= 0.71; t += 0.05) {
          const p = qpt(P0, P1, P2, t);
          s += gem(o.cut, p[0], p[1], 2 + 5 * (1 - Math.abs(t - 0.5) * 4.5), o.col);
        }
        return s;
      }
      if (sty === 'station' || sty === 'chain') {
        for (const t of [0.25, 0.375, 0.5, 0.625, 0.75]) {
          const p = qpt(P0, P1, P2, t);
          s += under('round', p[0], p[1], 3.6, m) + gem(o.cut, p[0], p[1], 2.6, o.col);
        }
        return s;
      }
      if (sty === 'lariat') {
        const p = qpt(P0, P1, P2, 0.5);
        return (
          s + ml(`M${p[0]} ${p[1]}v${ch ? 20 : -2}`, 1.2, m) + gem('pear', p[0], p[1] + (ch ? 26 : 4), gs * 0.6, o.col)
        );
      }
      if (sty === 'bib') {
        for (let r = 0; r < 3; r++)
          for (let t = 0.3; t <= 0.71; t += 0.08) {
            const p = qpt(P0, P1, P2, t);
            s += ml(`M${p[0]} ${p[1]}v${4 + r * 6}`, 0.8, m) + gem('pear', p[0], p[1] + 6 + r * 6, 2.2, o.col);
          }
        return s;
      }
      const c = qpt(P0, P1, P2, 0.5);
      if (sty === 'cluster' || sty === 'statement')
        return s + head(c[0], c[1] + (ch ? 8 : -6), gs * 0.7, Object.assign({}, o, { count: 7 }), m);
      return s + head(c[0], c[1] + (ch ? 8 : -6), gs * 0.8, o, m);
    }
    case 'earrings': {
      const L = [38, 82];
      let s = '';
      for (const x of L) {
        if (sty === 'hoops') s += band(x, 58, 15, 20, 3.2, m);
        else if (sty === 'huggies') {
          s += band(x, 50, 10, 11, 4, m);
          for (let a = 20; a <= 160; a += 28) s += dot(...ep(x, 50, 10, 11, a), 1.5, o.col);
        } else if (sty === 'drops') {
          s +=
            head(x, 34, 4, Object.assign({}, o, { count: 1, halo: false, cut: 'round' }), m) +
            ml(`M${x} 38v14`, 1, m) +
            gem('pear', x, 62 + gs * 0.4, gs * 0.75, o.col);
        } else if (sty === 'chandelier') {
          s += head(x, 30, 4, Object.assign({}, o, { count: 1, halo: false, cut: 'round' }), m);
          for (let i = 0; i < 5; i++) {
            const xx = x - 10 + i * 5;
            s += ml(`M${x} 33L${xx} 48`, 0.7, m) + gem('pear', xx, 54 + Math.abs(i - 2) * -3 + 6, 2.6, o.col);
          }
        } else if (sty === 'climbers') {
          for (let i = 0; i < 5; i++) s += gem(o.cut, x + Math.sin(i * 0.5) * 8, 36 + i * 8, 4.5 - i * 0.6, o.col);
        } else
          s += head(
            x,
            56,
            gs * 0.72,
            Object.assign({}, o, {
              halo: o.halo || sty === 'halostuds',
              count: o.count > 3 ? 1 : o.count === 3 ? 1 : o.count,
            }),
            m,
          );
      }
      return s;
    }
    case 'brooch': {
      let s = ml('M18 90L102 30', 1.4, m);
      if (sty === 'bar')
        return ml('M22 62H98', 6, m) + [34, 47, 60, 73, 86].map((x) => gem(o.cut, x, 62, 3.6, o.col)).join('');
      if (sty === 'bow')
        return (
          s +
          `<path d="M60 60C40 40 26 46 30 60C26 74 40 80 60 60C80 80 94 74 90 60C94 46 80 40 60 60Z" fill="${m[0]}" stroke="${m[1]}"/>` +
          head(60, 60, 6, o, m)
        );
      if (sty === 'butterfly')
        return (
          s +
          `<path d="M60 60C40 34 22 48 36 60C24 74 44 86 60 64C76 86 96 74 84 60C98 48 80 34 60 60Z" fill="${m[0]}" stroke="${m[1]}"/>` +
          [
            [44, 52],
            [76, 52],
            [46, 70],
            [74, 70],
          ]
            .map((p) => dot(p[0], p[1], 3, o.scol))
            .join('') +
          gem(o.cut, 60, 62, 4, o.col)
        );
      for (let i = 0; i < 8; i++) {
        const a = (i * 45 * Math.PI) / 180;
        s += gem('pear', 60 + Math.cos(a) * 15, 60 + Math.sin(a) * 15, 7, o.scol, i * 45 + 90);
      }
      return s + head(60, 60, gs * 0.65, Object.assign({}, o, { count: 1, halo: false }), m);
    }
    case 'cufflinks': {
      let s = '';
      for (const x of [36, 84]) {
        if (sty === 'round')
          s += `<circle cx="${x}" cy="60" r="18" fill="${m[0]}" stroke="${m[1]}" stroke-width="1.5"/>`;
        else
          s += `<rect x="${x - 17}" y="43" width="34" height="34" rx="6" fill="${m[0]}" stroke="${m[1]}" stroke-width="1.5"/>`;
        s +=
          sty === 'initial'
            ? `<text x="${x}" y="68" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="600" font-size="22" fill="${m[1]}">A</text>`
            : gem(o.cut, x, 60, gs * 0.55, o.col);
      }
      return s;
    }
    case 'set':
      return `<g transform="translate(-8 -6) scale(.7)">${piece('pendant', Object.assign({}, o, { style: 'solitaire' }))}</g><g transform="translate(62 54) scale(.5)">${piece('ring', Object.assign({}, o, { style: 'solitaire' }))}</g><g transform="translate(64 0) scale(.48)">${piece('earrings', Object.assign({}, o, { style: 'studs' }))}</g>`;
  }
  return '';
}
function chainLoop(cx, cy, rx, ry, kind, m) {
  let s = '';
  const n = kind === 'paperclip' ? 14 : kind === 'franco' || kind === 'box' ? 22 : 26;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 360,
      [x, y] = ep(cx, cy, rx, ry, a),
      r = a + 90;
    if (kind === 'box')
      s += `<rect x="${(x - 2.4).toFixed(1)}" y="${(y - 2.4).toFixed(1)}" width="4.8" height="4.8" fill="none" stroke="${m[1]}" stroke-width="1.6" transform="rotate(${r} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    else if (kind === 'bead')
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${m[0]}" stroke="${m[1]}" stroke-width=".6"/>`;
    else
      s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${kind === 'paperclip' ? 6 : 4.2}" ry="${i % 2 && kind === 'cable' ? 1.2 : 2.4}" fill="none" stroke="${m[1]}" stroke-width="1.5" transform="rotate(${r + (kind === 'curb' || kind === 'rope' ? 35 : 0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return s;
}

/* small icons for parts (own viewBoxes) */
const svg = (inner, vb = '0 0 120 120') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
function logoSVG(id) {
  const C = [
    '#dca443',
    '#a52a30',
    '#21afa5',
    '#4060aa',
    '#b25725',
    '#622863',
    '#14946c',
    '#efe253',
    '#a52a4d',
    '#171c6a',
    '#5393bc',
    '#dca443',
    '#b383c2',
    '#a52a30',
    '#21afa5',
    '#dca443',
  ];
  const t = C.map((c, i) => {
    const x = (i % 4) * 25,
      y = Math.floor(i / 4) * 25;
    return `<rect x="${x + 1.5}" y="${y + 1.5}" width="22" height="22" rx="6" fill="${c}"/><path d="M${x + 6} ${y + 6}h12v12h-12z M${x + 1.5} ${y + 1.5}l4.5 4.5M${x + 23.5} ${y + 1.5}l-5.5 4.5M${x + 1.5} ${y + 23.5}l4.5-5.5M${x + 23.5} ${y + 23.5}l-5.5-5.5" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.4)" stroke-width=".7"/>`;
  }).join('');
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><defs><clipPath id="lc${id}"><circle cx="50" cy="50" r="48"/></clipPath></defs><circle cx="50" cy="50" r="50" fill="#15121b"/><g clip-path="url(#lc${id})">${t}<g transform="rotate(-10 50 50)"><rect x="-6" y="37" width="112" height="25" fill="#fff" opacity=".93"/><text x="50" y="56.5" text-anchor="middle" font-family="'Kaushan Script',cursive" font-size="21" fill="#111">Gem Jam</text></g></g><circle cx="50" cy="50" r="48" fill="none" stroke="#15121b" stroke-width="3"/></svg>`;
}
function gemArt() {
  const G = [
    ['oval', 92, 70, 30, '#4060aa', -15],
    ['cushion', 170, 64, 26, '#a52a30', 8],
    ['emerald', 245, 82, 28, '#14946c', 0],
    ['pear', 300, 150, 26, '#efe253', 160],
    ['marquise', 60, 160, 30, '#7b3a7c', 35],
    ['round', 140, 150, 30, '#dca443', 0],
    ['trillion', 222, 165, 26, '#21afa5', 0],
    ['heart', 300, 58, 22, '#a52a4d', -10],
    ['princess', 190, 230, 20, '#b25725', 15],
    ['round', 95, 235, 18, '#5393bc', 0],
    ['baguette', 260, 232, 18, '#171c6a', 90],
    ['radiant', 30, 80, 18, '#14946c', 20],
  ];
  return `<svg viewBox="0 0 340 280" aria-hidden="true">${G.map(([c, x, y, s, col, r]) => gem(c, x, y, s, col, r)).join('')}${[
    [120, 40],
    [230, 30],
    [40, 215],
    [320, 240],
    [200, 120],
  ]
    .map(
      ([x, y]) =>
        `<path d="M${x} ${y - 7}L${x + 2} ${y - 2}L${x + 7} ${y}L${x + 2} ${y + 2}L${x} ${y + 7}L${x - 2} ${y + 2}L${x - 7} ${y}L${x - 2} ${y - 2}Z" fill="#fff" opacity=".85"/>`,
    )
    .join('')}</svg>`;
}
const STEPC = [
  ['#a52a30'],
  ['#b25725'],
  ['#dca443', '#2b1a02'],
  ['#14946c'],
  ['#13827a'],
  ['#3f5fa8'],
  ['#7b3a7c'],
  ['#a52a4d'],
  ['#b25725'],
  ['#14946c'],
  ['#8e2133'],
];
function chainIcon(k, m) {
  let s = '';
  const L = (x, y, rx, ry, r = 0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${m[1]}" stroke-width="2.2"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${m[0]}" stroke-width="1.2"/>`;
  for (let i = 0; i < 9; i++) {
    const x = 10 + i * 12.5;
    if (k === 'cable') s += L(x, 20, 7.5, i % 2 ? 2 : 5);
    if (k === 'curb') s += L(x, 20, 8, 4.6, 28);
    if (k === 'rope') s += L(x, 20, 8, 3.2, -50);
    if (k === 'box')
      s += `<rect x="${x - 5}" y="15" width="10" height="10" fill="none" stroke="${m[1]}" stroke-width="2.2"/>`;
    if (k === 'figaro') s += L(x, 20, i % 4 === 3 ? 10 : 5.5, 4);
    if (k === 'paperclip' && i % 2 === 0)
      s += `<rect x="${x - 9}" y="15" width="21" height="10" rx="5" fill="none" stroke="${m[1]}" stroke-width="2.2"/>`;
    if (k === 'bead') s += `<circle cx="${x}" cy="20" r="3.6" fill="${m[0]}" stroke="${m[1]}"/>`;
    if (k === 'wheat') s += `<path d="M${x - 6} 20q6-9 12 0q-6 9-12 0Z" fill="${m[0]}" stroke="${m[1]}"/>`;
    if (k === 'franco')
      s += `<path d="M${x - 6} 13l6 7-6 7M${x} 13l6 7-6 7" fill="none" stroke="${m[1]}" stroke-width="2.4"/>`;
    if (k === 'tennis') s += gem('round', x, 20, 4.6, GEMC.diamond);
  }
  if (k === 'snake')
    s +=
      `<rect x="4" y="15" width="112" height="10" rx="5" fill="${m[0]}" stroke="${m[1]}"/>` +
      Array.from({ length: 22 }, (_, i) => `<path d="M${8 + i * 5} 15v10" stroke="${m[1]}" stroke-width=".6"/>`).join(
        '',
      );
  if (k === 'herringbone')
    s +=
      `<rect x="4" y="15" width="112" height="10" fill="${m[0]}" stroke="${m[1]}"/>` +
      Array.from(
        { length: 22 },
        (_, i) => `<path d="M${6 + i * 5} 15l3 5-3 5" fill="none" stroke="${m[1]}" stroke-width=".8"/>`,
      ).join('');
  if (k === 'singapore')
    s += `<path d="M4 20${Array.from({ length: 14 }, (_, i) => `q4 ${i % 2 ? 7 : -7} 8 0`).join('')}" fill="none" stroke="${m[1]}" stroke-width="2.4"/><path d="M4 20${Array.from({ length: 14 }, (_, i) => `q4 ${i % 2 ? -7 : 7} 8 0`).join('')}" fill="none" stroke="${m[0]}" stroke-width="2"/>`;
  if (k === 'tennis') s = `<path d="M4 20H116" stroke="${m[0]}" stroke-width="2"/>` + s;
  if (k === 'rigid') s = `<rect x="4" y="16" width="112" height="8" rx="4" fill="${m[0]}" stroke="${m[1]}"/>`;
  return svg(s, '0 0 120 40');
}
function lenIcon(depth, m) {
  return svg(
    `<path d="M40 8v18q-16 6-24 24M80 8v18q16 6 24 24" fill="none" stroke="currentColor" opacity=".35" stroke-width="2"/>` +
      chainPath(`M40 30Q60 ${30 + depth * 2} 80 30`, m, 1.4),
    '0 0 120 120',
  );
}
function widthIcon(w, m) {
  const h = w * 3.2;
  return svg(
    `<rect x="10" y="${30 - h / 2}" width="100" height="${h}" rx="${h / 3}" fill="${m[0]}" stroke="${m[1]}"/><text x="60" y="56" text-anchor="middle" font-size="9" fill="currentColor">${w} mm</text>`,
    '0 0 120 60',
  );
}
const PROF = {
  flat: 'M15 20H105V44H15Z',
  dshape: 'M15 44V30Q60 4 105 30V44Z',
  court: 'M15 32Q60 4 105 32Q60 56 15 32Z',
  flatcourt: 'M15 22H105V38Q60 52 15 38Z',
  knife: 'M15 44L60 10L105 44Z',
  concave: 'M15 44V18Q60 34 105 18V44Z',
};
function siz(o) {
  return o;
}
