/* ---------- build rules: what can really be made ----------
   Every GemJam piece is sterling silver 925 with gold plating, hand set.
   Each rule below answers: "given what the client has chosen so far, which
   options for THIS choice can a jeweller actually build?"

   - ALLOW[group](d) returns the list of values that are possible, or null
     when everything is possible. The step pages hide anything else.
   - sanitize() drops earlier choices that a later change made impossible.
   - issues(d) lists every problem in a finished design. The audit script
     (tools/audit.js) uses it to test all combinations.

   Choices are made in this order, and a rule only ever looks at choices
   that came BEFORE it: type, style, stone, cut, size, count, side shape,
   side size, side placement, main setting, side setting, parts. */

const POINTED = ['pear', 'marquise', 'heart', 'trillion'];
const SQUARE = ['princess', 'cushion', 'asscher', 'radiant', 'oldmine'];
const HALOS = ['halo', 'doublehalo', 'hiddenhalo'];
const BAND_PLACES = ['half', 'three', 'full'];
const PRONG_SETS = ['prong4', 'prong6', 'claw', 'vprong', 'compass', 'kite', 'basket', 'cathedral'];
const LINE_STYLES = ['riviera', 'graduated', 'classic', 'colour'];

/* styles that are pure metal work: no stones at all */
const NO_STONE = {
  band: ['plain', 'engraved', 'celtic'],
  bangle: ['plain'],
  bracelet: ['link', 'id'],
  pendant: ['initial', 'name', 'calligraphy'],
  choker: ['collar'],
  earrings: ['hoops'],
  cufflinks: ['initial'],
};
const noStone = (d = S) => (NO_STONE[d.type] || []).includes(d.style);

/* can this piece carry separate accent (side) stones? */
function hasSide(d = S) {
  const g = PIECES[d.type];
  if (!g || noStone(d)) return !g ? true : false;
  if (d.type === 'tennis') return d.style === 'colour'; // the second colour
  return g.side !== false;
}

const mmOf = (d) => {
  const c = CARATS.find((x) => String(x[0]) === String((d.main || {}).carat));
  return c ? c[1] : 0;
};
const hasMain = (d) => !!d.main && !!d.main.stone && d.main.stone !== 'none';
const cnt = (d) => String((d.main || {}).count || '1');
const sideMM = (d) => parseFloat((d.side || {}).size) || 0;
const sideOn = (d) => !!d.side && !!d.side.shape && d.side.shape !== 'none';
const isLine = (d) =>
  d.type === 'tennis' || (['necklace', 'choker'].includes(d.type) && ['riviera', 'graduated'].includes(d.style));

/* ---------- limits ---------- */
/* largest stone (mm) each piece can carry, by number of main stones */
function capMM(d, count) {
  const n = String(count || cnt(d));
  const t = d.type,
    s = d.style;
  const tab = {
    ring: { 1: 11, 2: 8.8, 3: 8.2, 5: 5.2, 7: 5.8 },
    band: { 1: 7.4 },
    bangle: { 1: 11 },
    pendant: { 1: 11, 2: 8.8, 3: 8.2 },
    earrings: { 1: 8.2, 3: 5.2, 7: 4.4 },
    brooch: { 1: 11, 3: 8.2, 5: 6.5, 7: 5.8 },
    cufflinks: { 1: 8.2 },
    set: { 1: 8.2, 2: 6.5, 3: 5.8 },
    anklet: { 1: 6.5 },
    bracelet: { 1: s === 'station' ? 5.8 : 8.2 },
    tennis: { 1: s === 'graduated' ? 7.4 : 5.8 },
    necklace: { 1: { riviera: 5.8, graduated: 7.4, station: 6.9, lariat: 8.2, cluster: 8.2, bib: 5.8 }[s] || 5.8 },
    choker: { 1: { chain: 5.2, riviera: 5.2, solitaire: 8.2, collar: 8.2 }[s] || 5.2 },
  };
  const v = (tab[t] || {})[n];
  return v === undefined ? 0 : v;
}
/* a halo or hidden halo must still fit the piece */
function haloDia(d, place) {
  const mm = mmOf(d),
    s = sideMM(d) + 0.5;
  return place === 'doublehalo' ? mm + 4 * s : place === 'halo' ? mm + 2 * s : mm + 0.5;
}
const HALO_MAX = { ring: 24, pendant: 30, earrings: 18, cufflinks: 18, brooch: 40, set: 16 };
/* how many side stones physically fit */
function sideCap(d) {
  const sd = d.side || {},
    s = sideMM(d) + 0.15;
  if (!sideOn(d) || !s || !sd.place || sd.place === 'suggest') return null;
  const mm = mmOf(d) || 6;
  const len = {
    shoulders: 2 * 12,
    half: 27,
    three: 40,
    full: 54,
    bail: 8,
    front: 60,
    along: d.type === 'brooch' ? 50 : 190,
    halo: Math.PI * (mm + s),
    hiddenhalo: Math.PI * mm,
    gallery: Math.PI * mm,
    doublehalo: Math.PI * (mm + s) + Math.PI * (mm + 3 * s),
  }[sd.place];
  return len ? Math.max(1, Math.floor(len / s)) : null;
}

/* ---------- style ties (what each style means) ---------- */
const STYLE_COUNT = {
  'ring.solitaire': ['1'],
  'ring.halo': ['1'],
  'ring.threestone': ['3'],
  'ring.toietmoi': ['2'],
  'ring.cluster': ['5', '7'],
  'ring.cocktail': ['1'],
  'ring.signet': ['1'],
  'pendant.solitaire': ['1'],
  'pendant.halo': ['1'],
  'pendant.cross': ['3'],
  'earrings.studs': ['1', '3'],
  'earrings.halostuds': ['1'],
  'earrings.drops': ['1', '3'],
  'earrings.chandelier': ['3', '7'],
  'earrings.climbers': ['3', '7'],
  'brooch.floral': ['5', '7'],
  'brooch.butterfly': ['3', '5', '7'],
  'brooch.bar': ['3', '5', '7'],
  'choker.solitaire': ['1'],
  'set.classic': ['1'],
  'set.halo': ['1'],
  'set.floral': ['3'],
};
const STYLE_PLACE = {
  'ring.solitaire': ['shoulders', 'gallery', 'hiddenhalo', 'suggest'],
  'ring.halo': ['halo', 'doublehalo', 'suggest'],
  'ring.threestone': ['shoulders', 'suggest'],
  'ring.toietmoi': ['suggest', 'halo'],
  'band.eternity': ['full'],
  'band.halfeternity': ['half', 'three'],
  'pendant.halo': ['halo', 'doublehalo', 'hiddenhalo', 'suggest'],
  'pendant.solitaire': ['bail', 'gallery', 'suggest'],
  'earrings.halostuds': ['halo', 'doublehalo', 'suggest'],
  'earrings.studs': ['gallery', 'suggest'],
  'set.halo': ['halo', 'doublehalo', 'suggest'],
};
/* styles that need side stones to exist at all */
const NEEDS_SIDE = [
  'ring.halo',
  'band.eternity',
  'band.halfeternity',
  'pendant.halo',
  'earrings.halostuds',
  'set.halo',
];
const sk = (d) => d.type + '.' + d.style;

/* is there at least one band width that works for this design? */
const widthOK = (d) => {
  const w = ALLOW['parts.width'](d);
  return !w || w.length > 0;
};

/* ---------- per-choice rules ---------- */
const ALLOW = {
  'main.stone': (d) => (noStone(d) ? ['none'] : null),

  'main.cut': (d) => {
    if (!hasMain(d)) return null;
    if (d.main.stone === 'pearl') return ['round', 'oval', 'pear']; // pearls are not faceted
    return null;
  },

  'main.carat': (d) => {
    if (!hasMain(d)) return null;
    const n = (d.main || {}).count;
    const tie = STYLE_COUNT[sk(d)];
    const counts = n ? [String(n)] : PG(d).counts.filter((k) => !tie || tie.includes(k));
    const ok = CARATS.filter(([c, mm]) => {
      if (d.type === 'ring' && d.style === 'cocktail' && mm < 7.4) return false; // a statement stone
      return counts.some((k) => mm <= capMM(d, k));
    });
    return ok.map((x) => String(x[0]));
  },

  'main.count': (d) => {
    const base = PG(d).counts.filter((k) => !mmOf(d) || mmOf(d) <= capMM(d, k));
    const tie = STYLE_COUNT[sk(d)];
    return tie ? base.filter((k) => tie.includes(k)) : base;
  },

  'side.shape': (d) => {
    if (!hasSide(d)) return ['none'];
    if (NEEDS_SIDE.includes(sk(d))) return SIDES.map((x) => x[0]).filter((x) => x !== 'none');
    return null;
  },

  'side.size': (d) => {
    const sh = (d.side || {}).shape;
    if (!sh || sh === 'none') return null;
    const min =
      { round: 0.8, baguette: 1.3, tapered: 1.3, princess: 1.3, marquise: 1.8, pear: 1.8, trillion: 1.8 }[sh] || 0.8;
    const max = hasMain(d) && mmOf(d) ? Math.min(3, mmOf(d) * 0.6) : 3; // side stones stay smaller than the main stone
    return SMM.filter((v) => +v >= min && +v <= max + 1e-9);
  },

  'side.place': (d) => {
    if (!sideOn(d)) return null;
    const sz = sideMM(d),
      t = d.type;
    const tie = STYLE_PLACE[sk(d)];
    return PG(d).place.filter((p) => {
      if (tie && !tie.includes(p)) return false;
      /* there must be a way to set these stones there, in a band wide enough */
      const d2 = Object.assign({}, d, { side: Object.assign({}, d.side, { place: p }) });
      const ss = ALLOW['setting.side'](d2);
      if (
        !ss.length ||
        !ss.some((s) => widthOK(Object.assign({}, d2, { setting: Object.assign({}, d.setting, { side: s }) })))
      )
        return false;
      if (p === 'suggest') return true;
      if (HALOS.includes(p)) {
        if (!hasMain(d) || cnt(d) !== '1') return false;
        if (sz > (p === 'halo' ? 2.5 : 2.0)) return false;
        const lim = HALO_MAX[t];
        return !lim || haloDia(d, p) <= lim;
      }
      if (p === 'gallery') return hasMain(d) && cnt(d) === '1' && sz <= 2.0;
      if (p === 'shoulders') return hasMain(d) && +cnt(d) <= 3 && sz <= 3.0;
      if (p === 'bail') return sz <= 1.5;
      if (BAND_PLACES.includes(p)) return sz <= 3.0;
      return true;
    });
  },

  'setting.main': (d) => {
    if (!hasMain(d)) return null;
    const m = d.main,
      cut = m.cut,
      mm = mmOf(d),
      n = +cnt(d),
      place = (d.side || {}).place;
    return PG(d).sets.filter((s) => {
      if (['tension', 'pave', 'micropave'].includes(s)) return false; // not possible for these stones in silver 925
      if (
        m.stone === 'pearl' &&
        ![
          'prong4',
          'prong6',
          'bezel',
          'halfbezel',
          'basket',
          'halo',
          'doublehalo',
          'hiddenhalo',
          'cathedral',
          'cluster',
        ].includes(s)
      )
        return false;
      if (place === 'gallery' && !PRONG_SETS.includes(s)) return false;
      if (HALOS.includes(s) && place !== s) return false; // a halo head needs its ring of stones
      if (HALOS.includes(place) && ['flush', 'illusion'].includes(s)) return false;
      if (cut) {
        if (s === 'vprong' && ![...POINTED, 'princess'].includes(cut)) return false;
        if (s === 'kite' && !SQUARE.includes(cut)) return false;
        if (s === 'compass' && !['round', 'oval', 'cushion', 'oldmine', 'heart', 'rose'].includes(cut)) return false;
        if (s === 'claw' && !['round', 'oval', 'cushion', 'oldmine', 'radiant', 'asscher'].includes(cut)) return false;
        if (s === 'prong6' && ['baguette', 'trillion'].includes(cut)) return false;
        if (s === 'basket' && cut === 'baguette') return false;
        if (s === 'illusion' && !['round', 'princess', 'cushion', 'oval', 'asscher', 'radiant'].includes(cut))
          return false;
        if (s === 'flush' && POINTED.includes(cut)) return false;
        if (s === 'bead' && POINTED.includes(cut)) return false;
        if (
          ['channel', 'bar'].includes(s) &&
          !['round', 'princess', 'baguette', 'emerald', 'asscher', 'radiant', 'cushion'].includes(cut)
        )
          return false;
        if (s === 'invisible' && !['princess', 'baguette', 'asscher', 'radiant'].includes(cut)) return false;
      }
      if (['channel', 'bar', 'invisible'].includes(s) && !(n >= 3 || isLine(d))) return false; // needs a row of stones
      if (['channel', 'bar', 'invisible', 'bead'].includes(s) && mm > 6.5) return false;
      if (['halo', 'doublehalo', 'hiddenhalo', 'illusion'].includes(s) && n !== 1) return false;
      if (s === 'threestone' && n !== 3) return false;
      if (s === 'toietmoi' && n !== 2) return false;
      if (s === 'cluster' && n < 5) return false;
      if (s === 'flush' && mm > 9.3) return false;
      return true;
    });
  },

  'setting.side': (d) => {
    if (!sideOn(d)) return null;
    const sh = d.side.shape,
      sz = sideMM(d),
      place = d.side.place;
    const R = {
      prong4: [['round', 'baguette', 'tapered', 'princess', 'marquise', 'pear', 'trillion'], 1.8, 3.0],
      bezel: [['round', 'baguette', 'tapered', 'princess', 'marquise', 'pear', 'trillion'], 1.5, 3.0],
      pave: [['round'], 1.0, 2.0],
      micropave: [['round'], 0.8, 1.3],
      bead: [['round'], 1.0, 2.0],
      channel: [['round', 'princess', 'baguette', 'tapered'], 1.3, 3.0],
      bar: [['round', 'princess', 'baguette', 'tapered'], 1.5, 3.0],
      invisible: [['princess', 'baguette', 'tapered'], 1.3, 3.0],
      flush: [['round', 'princess', 'baguette', 'tapered'], 1.0, 3.0],
    };
    return PG(d).sets.filter((s) => {
      const r = R[s];
      if (!r || !r[0].includes(sh) || sz < r[1] || sz > r[2]) return false;
      if (HALOS.includes(place) && !['pave', 'micropave', 'bead'].includes(s)) return false; // halo stones are pavé-set
      if (place === 'bail' && !['pave', 'micropave', 'bead', 'flush'].includes(s)) return false;
      return widthOK(Object.assign({}, d, { setting: Object.assign({}, d.setting, { side: s }) }));
    });
  },

  /* ----- parts ----- */
  'parts.shank': (d) => {
    if (d.type !== 'ring' && d.type !== 'set') return null;
    const pl = (d.side || {}).place;
    let a = SHANK.map((x) => x[0]);
    if (d.type === 'ring' && d.style === 'twisted') return ['twisted'];
    if (d.type === 'ring' && ['celtic', 'serpent'].includes(d.style)) return ['plain'];
    if (d.type === 'ring' && d.style === 'signet') return ['plain', 'tapered'];
    if (BAND_PLACES.includes(pl) && sideOn(d))
      a = a.filter((x) => ['plain', 'tapered', 'cathedral', 'split', 'pave'].includes(x));
    else if (pl === 'shoulders' && sideOn(d)) a = a.filter((x) => !['knife', 'twisted', 'crisscross'].includes(x));
    if (mmOf(d) >= 8) a = a.filter((x) => x !== 'knife'); // too thin to carry a big stone
    return a.filter((x) => widthOK(Object.assign({}, d, { parts: Object.assign({}, d.parts, { shank: x }) })));
  },

  'parts.profile': (d) => {
    let a = PROFS.map((x) => x[0]);
    const pl = (d.side || {}).place;
    const stoned = (BAND_PLACES.includes(pl) || ['front', 'along'].includes(pl)) && sideOn(d);
    if (stoned) a = a.filter((x) => !['knife', 'concave'].includes(x));
    if (hasMain(d) && ['band', 'bangle'].includes(d.type)) a = a.filter((x) => x !== 'knife');
    return a;
  },

  'parts.width': (d) => {
    if (!['ring', 'band', 'bangle', 'set'].includes(d.type)) return null;
    const pl = (d.side || {}).place,
      mm = mmOf(d),
      sz = sideMM(d);
    let min = 1.5,
      max = 8;
    if (d.type === 'ring' || d.type === 'set') min = mm >= 10 ? 3 : mm >= 8 ? 2.5 : mm >= 6.5 ? 2 : 1.5;
    if (d.type === 'band' && hasMain(d)) min = Math.max(min, mm + 0.6); // flush stone must fit the band
    if (d.type === 'bangle' && hasMain(d)) min = Math.max(min, +(mm * 0.6).toFixed(1));
    if (
      sideOn(d) &&
      (BAND_PLACES.includes(pl) || pl === 'shoulders' || pl === 'front' || (pl === 'along' && d.type === 'bangle'))
    ) {
      const tight = ['channel', 'bar', 'invisible', 'flush'].includes((d.setting || {}).side);
      min = Math.max(min, sz + (tight ? 1.0 : 0.8));
    }
    const p = d.parts || {};
    if (['split', 'twisted', 'bypass', 'crisscross'].includes(p.shank)) min = Math.max(min, 2.5);
    if (p.shank === 'knife') max = 3;
    if (d.type === 'ring' && d.style === 'stacking') max = 3;
    if (d.type === 'ring' && d.style === 'signet') min = Math.max(min, 4);
    return WIDTHS.filter((w) => +w >= min - 1e-9 && +w <= max);
  },

  'parts.chain': (d) => {
    const all = CHAINS.map((x) => x[0]).concat(d.type === 'choker' ? ['rigid'] : []);
    if (d.type === 'choker') {
      if (d.style === 'collar') return ['rigid'];
      if (d.style === 'riviera') return ['tennis'];
      return all.filter((x) => x !== 'rigid' && x !== 'tennis');
    }
    if (d.type === 'necklace' && ['riviera', 'graduated'].includes(d.style)) return ['tennis'];
    return all.filter((x) => x !== 'tennis');
  },

  'parts.clasp': (d) => {
    const p = d.parts || {};
    const all = CLASPS.map((x) => x[0]);
    if (d.type === 'tennis' || p.chain === 'tennis') return ['box', 'lobster']; // safety clasp for a line of stones
    if (d.type === 'choker' && d.style === 'collar') return ['box', 'magnetic'];
    if (['anklet', 'bracelet', 'choker'].includes(d.type)) return all.filter((x) => x !== 'shook');
    return all;
  },

  'parts.back': (d) => {
    const s = d.style,
      heavy = mmOf(d) >= 8.2 || (d.main || {}).stone === 'pearl';
    if (d.type === 'set') return ['push', 'screw'];
    const by = {
      studs: ['push', 'screw'],
      halostuds: ['push', 'screw'],
      drops: ['hook', 'lever', 'screw'],
      hoops: ['hinge', 'latch'],
      huggies: ['hinge', 'latch'],
      chandelier: ['hook', 'lever'],
      climbers: ['push', 'screw'],
    }[s];
    if (!by) return null;
    return heavy ? by.filter((x) => x !== 'push') : by;
  },

  'parts.bail': (d) => {
    const all = BAILS.map((x) => x[0]);
    if ((d.side || {}).place === 'bail') return ['pave']; // the stones sit on the bail itself
    return mmOf(d) >= 8.2 ? all.filter((x) => x !== 'hidden' && x !== 'tube') : all.filter((x) => x !== 'pave');
  },

  'parts.len': (d) => {
    if (d.type === 'pendant' || d.type === 'set') return null;
    const L = {
      riviera: ['40', '45', '50', '55', '60'],
      graduated: ['40', '45', '50', '55'],
      cluster: ['40', '45', '50', '55'],
      bib: ['40', '45'],
      lariat: ['50', '55', '60', '70', '80'],
    }[d.style];
    return L || null;
  },

  'parts.open': (d) => {
    const by = {
      plain: ['closed', 'hinged'],
      stone: ['closed', 'hinged', 'open'],
      open: ['open'],
      serpent: ['closed', 'hinged', 'open'],
    }[d.style];
    return by || null;
  },
  /* ----- metal finish ----- */
  'parts.finish': (d) => {
    const ALL = FIN.map((x) => x[0]);
    const t = d.type,
      s = d.style,
      p = d.parts || {},
      pl = sideOn(d) ? (d.side || {}).place : '',
      w = +p.width || 0;
    if (t === 'tennis' || isLine(d)) return ['polish']; // a line of stones: no bare metal to finish
    if (t === 'set') return ['polish', 'milgrain']; // one finish has to suit ring, pendant and earrings
    if (['ring', 'band', 'bangle'].includes(t)) {
      if (pl === 'full' && (t === 'band' || p.shank === 'pave')) return ['polish']; // stones all the way round
      let a = ALL.slice();
      if (w && w < 3) a = a.filter((x) => x !== 'hammered' && x !== 'diamondcut'); // too narrow for hammer marks or facets
      if (w && w < 2.5) a = a.filter((x) => x !== 'milgrain'); // no room for a beaded edge
      if (['knife', 'concave'].includes(p.profile) || p.shank === 'knife')
        a = a.filter((x) => x !== 'milgrain' && x !== 'diamondcut');
      return a;
    }
    if (t === 'pendant') {
      if (['initial', 'name', 'calligraphy'].includes(s)) return ['polish', 'brushed', 'sand']; // letters must stay readable
      if (s === 'geometric') return ['polish', 'brushed', 'hammered', 'sand', 'milgrain', 'diamondcut'];
      return ['polish', 'brushed', 'sand', 'milgrain'];
    }
    if (t === 'bracelet' && s === 'id') return ['polish', 'brushed', 'sand']; // the plate carries text
    if (['bracelet', 'anklet', 'necklace'].includes(t) || (t === 'choker' && s !== 'collar'))
      return ['polish', 'brushed', 'diamondcut']; // chain links
    if (t === 'choker') return ALL.filter((x) => x !== 'milgrain'); // rigid collar
    if (t === 'earrings') {
      if (['studs', 'halostuds', 'climbers'].includes(s)) return ['polish', 'milgrain'];
      if (['hoops', 'huggies'].includes(s)) return ALL.filter((x) => x !== 'milgrain');
      return ['polish', 'brushed']; // drops, chandelier: light and delicate
    }
    if (t === 'brooch') return ['polish', 'brushed', 'hammered', 'sand', 'milgrain'];
    if (t === 'cufflinks') return s === 'initial' ? ['polish', 'brushed', 'sand'] : ALL;
    return null;
  },
};

/* ---------- engraving and personal text ----------
   Returns whether this piece can carry text, where, how long it can be, and
   whether the text is the design itself (name, initial, calligraphy). */
function engraveRule(d = S) {
  const t = d.type,
    s = d.style,
    w = +(d.parts || {}).width || 0;
  const R = (max, where, o = {}) => Object.assign({ ok: true, max, where, required: false }, o);
  const inside = w && w < 2 ? 10 : w && w < 4 ? 15 : 20; // letter height must fit the band
  if (t === 'ring') return s === 'signet' ? R(3, 'on the flat face (a monogram)') : R(inside, 'inside the band');
  if (t === 'band') return R(inside, s === 'engraved' ? 'on the outside' : 'inside the band');
  if (t === 'set') return R(inside, 'inside the ring');
  if (t === 'bangle') return R(w && w < 2.5 ? 15 : 20, 'inside the bangle');
  if (t === 'bracelet' && s === 'id') return R(12, 'on the ID plate', { required: true });
  if (t === 'anklet' && s === 'charm') return R(8, 'on the charm disc');
  if (t === 'pendant') {
    if (s === 'initial') return R(2, 'the letter of the pendant', { required: true });
    if (s === 'name') return R(12, 'the name of the pendant', { required: true });
    if (s === 'calligraphy') return R(10, 'the word of the pendant', { required: true });
    return R(12, 'on the back');
  }
  if (t === 'choker' && s === 'collar') return R(20, 'inside the collar');
  if (t === 'brooch') return R(15, 'on the back');
  if (t === 'cufflinks')
    return s === 'initial' ? R(3, 'monogram on the face', { required: true }) : R(3, 'on the back');
  return { ok: false }; // chains, tennis lines, earrings: no flat surface big enough
}
const ENGRAVE_CHARS = /^[\p{L}\p{N} .,&'\/-]*$/u;
/* a problem with the text the client typed, or '' */
function engraveProblem(d = S) {
  const e = engraveRule(d),
    x = (d.engrave || '').trim();
  if (!e.ok) return x ? 'this piece has no room for text' : '';
  if (e.required && !x) return 'text is needed';
  if (x.length > e.max) return `at most ${e.max} characters fit ${e.where}`;
  if (!ENGRAVE_CHARS.test(x)) return 'letters, numbers and . , & - / only';
  return '';
}

/* ---------- applying the rules ---------- */
const allowed = (g, d = S) => {
  const f = ALLOW[g];
  const a = f ? f(d) : null;
  return a ? a.map(String) : null;
};
const isAllowed = (g, v, d = S) => {
  const a = allowed(g, d);
  return !a || a.includes(String(v));
};

/* the order choices are made in; later rules only read earlier ones */
const ORDER = [
  ['main.stone', (d) => d.main],
  ['main.cut', (d) => d.main],
  ['main.carat', (d) => d.main],
  ['main.count', (d) => d.main],
  ['side.shape', (d) => d.side],
  ['side.size', (d) => d.side],
  ['side.place', (d) => d.side],
  ['setting.main', (d) => d.setting],
  ['setting.side', (d) => d.setting],
  ['parts.shank', (d) => d.parts],
  ['parts.chain', (d) => d.parts],
  ['parts.clasp', (d) => d.parts],
  ['parts.back', (d) => d.parts],
  ['parts.bail', (d) => d.parts],
  ['parts.len', (d) => d.parts],
  ['parts.open', (d) => d.parts],
  ['parts.profile', (d) => d.parts],
  ['parts.width', (d) => d.parts],
  ['parts.finish', (d) => d.parts],
];
const getp = (d, g) => g.split('.').reduce((o, k) => (o ? o[k] : undefined), d);

/* every problem in a design, in plain words */
function issues(d = S) {
  const out = [];
  if (!PIECES[d.type]) return out;
  for (const [g] of ORDER) {
    const v = getp(d, g);
    if (v === undefined || v === '') continue;
    if (!isAllowed(g, v, d)) out.push(`${g} = ${v} cannot be built here`);
  }
  if (NEEDS_SIDE.includes(sk(d)) && d.side && d.side.shape === 'none') out.push('this style needs side stones');
  const ep = engraveProblem(d);
  if (ep) out.push('engraving: ' + ep);
  const cap = sideCap(d),
    n = +((d.side || {}).count || 0);
  if (cap && n > cap) out.push(`${n} side stones do not fit (max ${cap})`);
  return out;
}

/* remove earlier choices that no longer fit, in order */
function sanitize(d = S) {
  if (!PIECES[d.type]) return d;
  if (d.style && !(STYLES[d.type] || []).some((x) => x[0] === d.style)) d.style = '';
  d.main = d.main || {};
  d.side = d.side || {};
  d.setting = d.setting || {};
  d.parts = d.parts || {};
  if (noStone(d)) {
    d.main = { stone: 'none' };
    d.side = { shape: 'none' };
    d.setting = {};
  }
  if (!hasSide(d)) {
    d.side = { shape: 'none' };
    delete d.setting.side;
  }
  if (!hasMain(d) && d.main.stone === 'none') {
    ['cut', 'carat', 'count', 'color', 'clarity'].forEach((k) => delete d.main[k]);
    delete d.setting.main;
  }
  for (const [g, holder] of ORDER) {
    const v = getp(d, g);
    if (v === undefined || v === '') continue;
    if (!isAllowed(g, v, d)) delete holder(d)[g.split('.')[1]];
  }
  if (!sideOn(d)) {
    ['size', 'place', 'mat', 'count'].forEach((k) => delete d.side[k]);
    delete d.setting.side;
  }
  /* a choice with a single possible answer is made for the client */
  const only = (g) => {
    const a = allowed(g, d);
    return a && a.length === 1 ? a[0] : null;
  };
  const c = only('main.count');
  if (c && hasMain(d)) d.main.count = c;
  for (const g of ['parts.shank', 'parts.chain', 'parts.back', 'parts.bail', 'parts.open', 'parts.finish']) {
    const o = only(g);
    if (o && getp(d, g) === undefined) d.parts[g.split('.')[1]] = o;
  }
  /* settings depend on the choices above, so check them once more */
  for (const [g, holder] of ORDER.slice(7)) {
    const v = getp(d, g);
    if (v !== undefined && v !== '' && !isAllowed(g, v, d)) delete holder(d)[g.split('.')[1]];
  }
  const e = engraveRule(d);
  if (!e.ok) delete d.engrave;
  else if (d.engrave && d.engrave.length > e.max) d.engrave = d.engrave.slice(0, e.max);
  return d;
}
