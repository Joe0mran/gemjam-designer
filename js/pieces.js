/* ---------- per-piece pages ----------
   Each piece type has its own page content: which stone counts, side-stone
   placements and settings make sense, and the wording used on its pages.
   steps.js reads this so a collier never shows ring-only choices. */
const SETS_ALL = SETS.map((x) => x[0]);
const SETS_FLAT = [
  'prong4',
  'prong6',
  'bezel',
  'halfbezel',
  'flush',
  'pave',
  'micropave',
  'channel',
  'bar',
  'bead',
  'invisible',
];
const SETS_HANG = [
  'prong4',
  'prong6',
  'claw',
  'vprong',
  'bezel',
  'halfbezel',
  'halo',
  'doublehalo',
  'hiddenhalo',
  'basket',
  'flush',
  'pave',
  'micropave',
  'cluster',
  'bead',
];
const SETS_CHAIN = ['prong4', 'prong6', 'bezel', 'halfbezel', 'flush', 'pave', 'micropave', 'cluster', 'bead'];

const PIECES = {
  ring: {
    noun: 'ring',
    counts: ['1', '2', '3', '5', '7'],
    countDesc: true,
    countTitle: 'How many main stones',
    place: ['shoulders', 'half', 'three', 'full', 'halo', 'doublehalo', 'hiddenhalo', 'gallery', 'suggest'],
    sets: SETS_ALL,
    mainLead: 'The centre stone, or stones, are the heart of your ring.',
    sideLead: 'Smaller accent stones add sparkle around or beside the main stone.',
  },
  band: {
    noun: 'band',
    counts: ['1'],
    place: ['half', 'three', 'full', 'suggest'],
    sets: SETS_FLAT,
    mainLead: 'A band can carry one stone, or none at all.',
    sideLead: 'Stones can run across the top or all the way round the band.',
  },
  bracelet: {
    side: false, // a line of stones or chain: no separate accent stones
    noun: 'bracelet',
    counts: ['1'],
    place: ['along', 'suggest'],
    sets: SETS_CHAIN,
    mainLead: 'The stone or charm that stands out on your bracelet.',
    sideLead: 'Smaller stones spaced along the chain.',
  },
  bangle: {
    noun: 'bangle',
    counts: ['1'],
    place: ['front', 'along', 'suggest'],
    sets: SETS_CHAIN,
    mainLead: 'The stone that sits at the front of your bangle.',
    sideLead: 'Stones can run across the front of the bangle.',
  },
  tennis: {
    side: false, // a line of stones or chain: no separate accent stones
    noun: 'tennis bracelet',
    counts: ['1'],
    place: ['along', 'suggest'],
    sets: SETS_CHAIN,
    mainLead: 'The stones that make up the line. Choose their type, cut and size.',
    sideLead: 'Optional accent stones between or beside the main line.',
  },
  pendant: {
    noun: 'pendant',
    counts: ['1', '2', '3'],
    countTitle: 'How many stones in the drop',
    place: ['halo', 'doublehalo', 'hiddenhalo', 'gallery', 'bail', 'suggest'],
    sets: SETS_HANG,
    mainLead: 'The stone that hangs at the centre of your pendant.',
    sideLead: 'Smaller stones can frame the drop or sit on the bail.',
  },
  necklace: {
    side: false, // a line of stones or chain: no separate accent stones
    noun: 'necklace',
    counts: ['1'],
    place: ['along', 'bail', 'suggest'],
    sets: SETS_CHAIN.concat(['claw', 'basket']),
    mainLead: 'The stones that make up your collier. Choose their type, cut and size.',
    sideLead: 'Smaller stones spaced along the chain or on the centre drop.',
  },
  choker: {
    side: false, // a line of stones or chain: no separate accent stones
    noun: 'choker',
    counts: ['1'],
    place: ['along', 'suggest'],
    sets: SETS_CHAIN,
    mainLead: 'The stones at the front of your choker.',
    sideLead: 'Smaller stones along the line of the choker.',
  },
  earrings: {
    noun: 'earrings',
    counts: ['1', '3', '7'],
    countTitle: 'Stones on each earring',
    place: ['halo', 'doublehalo', 'hiddenhalo', 'suggest'],
    sets: SETS_HANG,
    mainLead: 'The stone on each earring. Both earrings are made as a matching pair.',
    sideLead: 'Smaller stones can frame each earring.',
  },
  anklet: {
    side: false, // a line of stones or chain: no separate accent stones
    noun: 'anklet',
    counts: ['1'],
    place: ['along', 'suggest'],
    sets: SETS_CHAIN,
    mainLead: 'The stone or drop on your anklet.',
    sideLead: 'Smaller stones spaced along the chain.',
  },
  brooch: {
    noun: 'brooch',
    counts: ['1', '3', '5', '7'],
    countTitle: 'How many stones in the centre',
    place: ['halo', 'doublehalo', 'along', 'suggest'],
    sets: SETS_HANG,
    mainLead: 'The stones that make the centre of your brooch.',
    sideLead: 'Smaller stones frame the brooch or follow its outline.',
  },
  cufflinks: {
    noun: 'cufflinks',
    counts: ['1'],
    place: ['halo', 'suggest'],
    sets: SETS_HANG,
    mainLead: 'The stone on the face of each cufflink. Both are made as a matching pair.',
    sideLead: 'Smaller stones can frame the face of each cufflink.',
  },
  set: {
    noun: 'set',
    counts: ['1', '2', '3'],
    countTitle: 'How many stones in the ring',
    place: ['shoulders', 'halo', 'doublehalo', 'bail', 'suggest'],
    sets: SETS_ALL,
    mainLead: 'The centre stone repeated across the ring, pendant and earrings.',
    sideLead: 'Smaller accent stones for every piece in the set.',
  },
};
const PG = (d = S) => PIECES[d.type] || PIECES.ring;
const pgCounts = () =>
  COUNTS.filter((c) => PG().counts.includes(c[0]) && isAllowed('main.count', c[0])).map((c) =>
    PG().countDesc ? c : [c[0], c[1], ''],
  );
const pgPlaces = () => PLACE.filter((p) => PG().place.includes(p[0]));
const pgSets = (side) => SETS.filter((x) => PG().sets.includes(x[0]) && (!side || SIDESET.includes(x[0])));

/* drop any choice that cannot be built (see rules.js) */
const fitToType = () => sanitize(S);
