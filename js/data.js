/* ---------- catalogue data ---------- */
const TYPES = [
  ['ring', 'Ring', 'Engagement, solitaire, cocktail', 'ring'],
  ['band', 'Band', 'Wedding, eternity, couple bands', 'ring'],
  ['bracelet', 'Chain bracelet', 'Link, charm, station, ID', 'bracelet'],
  ['bangle', 'Bangle / cuff', 'Rigid, open or hinged', 'bracelet'],
  ['tennis', 'Tennis bracelet', 'A full line of stones', 'bracelet'],
  ['pendant', 'Pendant', 'Drop, initial, name, motif', 'pendant'],
  ['necklace', 'Collier / necklace', 'Riviera, station, lariat', 'necklace'],
  ['choker', 'Choker', 'Short and close to the neck', 'necklace'],
  ['earrings', 'Earrings', 'Studs, drops, hoops, huggies', 'earring'],
  ['anklet', 'Anklet', 'Fine chain for the ankle', 'bracelet'],
  ['brooch', 'Brooch', 'Pin for jackets and scarves', 'brooches'],
  ['cufflinks', 'Cufflinks', 'Gentlemen’s shirt pieces', 'cufflink'],
  ['set', 'Matching set', 'Ring, pendant and earrings', ''],
];
const STYLES = {
  ring: [
    ['solitaire', 'Solitaire', 'One centre stone, timeless'],
    ['halo', 'Halo', 'Centre stone circled by small stones'],
    ['threestone', 'Three-stone', 'Past, present, future'],
    ['toietmoi', 'Toi et moi', 'Two stones side by side'],
    ['cluster', 'Cluster', 'Small stones grouped like a flower'],
    ['cocktail', 'Cocktail', 'Big statement stone'],
    ['vintage', 'Vintage / filigree', 'Milgrain edges and scrollwork'],
    ['twisted', 'Twisted', 'Two strands wound together'],
    ['celtic', 'Celtic knot', 'Interlaced knot work'],
    ['serpent', 'Serpent', 'Snake wrapping the finger'],
    ['butterfly', 'Butterfly', 'Motif ring with set wings'],
    ['signet', 'Signet', 'Flat face for initials or a crest'],
    ['stacking', 'Stacking set', 'Thin rings worn together'],
  ],
  band: [
    ['plain', 'Plain band', 'Pure polished metal'],
    ['eternity', 'Full eternity', 'Stones all the way round'],
    ['halfeternity', 'Half eternity', 'Stones across the top half'],
    ['couple', 'Couple bands', 'His and hers pair'],
    ['celtic', 'Celtic', 'Knot pattern around the band'],
    ['engraved', 'Engraved', 'Pattern or words on the outside'],
  ],
  bracelet: [
    ['link', 'Classic link', 'Chain on its own'],
    ['station', 'Station', 'Stones spaced along the chain'],
    ['charm', 'Charm', 'Small hanging charms'],
    ['id', 'ID / name bar', 'Engraved plate'],
    ['evileye', 'Evil eye', 'Protective eye charm'],
  ],
  bangle: [
    ['plain', 'Plain bangle', 'Smooth rigid band'],
    ['stone', 'Stone-set cuff', 'Stones across the front'],
    ['open', 'Open cuff', 'Two stone-set ends'],
    ['serpent', 'Serpent', 'Snake-head bangle'],
  ],
  tennis: [
    ['classic', 'Classic', 'Equal stones all round'],
    ['graduated', 'Graduated', 'Stones grow to the centre'],
    ['colour', 'Two-colour', 'White stones with coloured ones'],
  ],
  pendant: [
    ['solitaire', 'Solitaire drop', 'One stone on a chain'],
    ['halo', 'Halo', 'Centre stone in a stone frame'],
    ['initial', 'Initial letter', 'Your letter in metal'],
    ['name', 'Name', 'Your name in script'],
    ['calligraphy', 'Arabic calligraphy', 'A word in Arabic script'],
    ['heart', 'Heart', 'Heart-shaped stone or frame'],
    ['cross', 'Cross', 'Line of stones'],
    ['evileye', 'Evil eye', 'Blue eye with stones'],
    ['butterfly', 'Butterfly', 'Wings set with stones'],
    ['geometric', 'Geometric', 'Hexagon frame with stone'],
  ],
  necklace: [
    ['riviera', 'Riviera', 'A continuous line of stones'],
    ['station', 'Station', 'Stones spaced along the chain'],
    ['graduated', 'Graduated', 'Stones grow to the centre'],
    ['lariat', 'Lariat / Y drop', 'A drop from the centre'],
    ['cluster', 'Cluster centre', 'Flower of stones in front'],
    ['bib', 'Bib / collier', 'Rows of hanging stones'],
  ],
  choker: [
    ['chain', 'Chain choker', 'Fine chain with stations'],
    ['riviera', 'Riviera choker', 'A line of stones'],
    ['solitaire', 'Centre stone', 'One stone at the front'],
    ['collar', 'Rigid collar', 'Smooth metal collar'],
  ],
  earrings: [
    ['studs', 'Studs', 'Stones that sit on the ear'],
    ['halostuds', 'Halo studs', 'Studs with a stone frame'],
    ['drops', 'Drops', 'Hanging pear stones'],
    ['hoops', 'Hoops', 'Classic metal circles'],
    ['huggies', 'Huggies', 'Small hoops set with stones'],
    ['chandelier', 'Chandelier', 'Tiers of hanging stones'],
    ['climbers', 'Climbers', 'Stones up the ear line'],
  ],
  anklet: [
    ['link', 'Plain chain', 'Chain with one drop'],
    ['station', 'Station', 'Stones along the chain'],
    ['charm', 'Charm', 'Hanging charms'],
  ],
  brooch: [
    ['floral', 'Floral', 'Petals of stones'],
    ['butterfly', 'Butterfly', 'Wings with stones'],
    ['bow', 'Bow', 'Ribbon bow'],
    ['bar', 'Bar', 'Straight line of stones'],
  ],
  cufflinks: [
    ['square', 'Square', 'Square face with stone'],
    ['round', 'Round', 'Round face with stone'],
    ['initial', 'Initial', 'Your letter on the face'],
  ],
  set: [
    ['classic', 'Classic set', 'Solitaire pendant, ring and studs'],
    ['halo', 'Halo set', 'Matching halo pieces'],
    ['floral', 'Floral set', 'Flower clusters on each piece'],
  ],
};
const STONES = [
  ['diamond', 'Natural diamond'],
  ['lab', 'Lab-grown diamond'],
  ['moissanite', 'Moissanite'],
  ['cz', 'Zircon (CZ)'],
  ['sapphire', 'Blue sapphire'],
  ['ruby', 'Ruby'],
  ['emerald', 'Emerald'],
  ['amethyst', 'Amethyst'],
  ['morganite', 'Morganite'],
  ['aquamarine', 'Aquamarine'],
  ['citrine', 'Citrine'],
  ['topaz', 'Blue topaz'],
  ['onyx', 'Black onyx'],
  ['pearl', 'Pearl'],
  ['none', 'No stone'],
];
const CUTS = [
  ['round', 'Round brilliant', 'Most sparkle'],
  ['oval', 'Oval', 'Lengthens the finger'],
  ['princess', 'Princess', 'Square, sharp corners'],
  ['cushion', 'Cushion', 'Soft square, vintage feel'],
  ['emerald', 'Emerald', 'Long step cut'],
  ['asscher', 'Asscher', 'Square step cut'],
  ['radiant', 'Radiant', 'Cut corners, lots of fire'],
  ['marquise', 'Marquise', 'Boat shape'],
  ['pear', 'Pear', 'Teardrop'],
  ['heart', 'Heart', 'Romantic shape'],
  ['baguette', 'Baguette', 'Slim rectangle'],
  ['trillion', 'Trillion', 'Triangle'],
  ['oldmine', 'Old mine', 'Antique cushion'],
  ['rose', 'Rose cut', 'Flat back, soft glow'],
];
const CARATS = [
  [0.25, 4.1],
  [0.33, 4.4],
  [0.5, 5.2],
  [0.75, 5.8],
  [1, 6.5],
  [1.25, 6.9],
  [1.5, 7.4],
  [2, 8.2],
  [2.5, 8.8],
  [3, 9.3],
  [4, 10.2],
  [5, 11],
];
const COUNTS = [
  ['1', 'One stone', 'Solitaire'],
  ['2', 'Two stones', 'Toi et moi'],
  ['3', 'Three stones', 'Trilogy'],
  ['5', 'Five stones', 'Row of five'],
  ['7', 'Cluster', 'Seven stones'],
];
const COLS = [
  ['DEF', 'D–F', 'colourless'],
  ['GH', 'G–H', 'near colourless'],
  ['IJ', 'I–J', 'faint warmth'],
];
const CLAR = [
  ['IF', 'FL / IF', 'flawless'],
  ['VVS', 'VVS1–2', 'very, very slight'],
  ['VS', 'VS1–2', 'very slight'],
  ['SI', 'SI1', 'slight'],
];
const SIDES = [
  ['none', 'No side stones'],
  ['round', 'Round melee'],
  ['baguette', 'Baguette'],
  ['tapered', 'Tapered baguette'],
  ['princess', 'Princess'],
  ['marquise', 'Marquise'],
  ['pear', 'Pear'],
  ['trillion', 'Trillion'],
];
const SMM = ['0.8', '1.0', '1.3', '1.5', '1.8', '2.0', '2.5', '3.0'];
const PLACE = [
  ['shoulders', 'On the shoulders'],
  ['half', 'Half eternity'],
  ['three', 'Three-quarter'],
  ['full', 'Full eternity'],
  ['halo', 'In a halo'],
  ['doublehalo', 'Double halo'],
  ['hiddenhalo', 'Hidden halo'],
  ['gallery', 'Gallery / under the head'],
  ['bail', 'On the bail'],
  ['front', 'Across the front'],
  ['along', 'Along the chain'],
  ['suggest', 'GemJam suggests'],
];
const SMAT = [
  ['same', 'Same as main'],
  ['diamond', 'Diamond'],
  ['lab', 'Lab diamond'],
  ['moissanite', 'Moissanite'],
  ['cz', 'Zircon (CZ)'],
  ['sapphire', 'Sapphire'],
  ['ruby', 'Ruby'],
  ['emerald', 'Emerald'],
];
const SETS = [
  ['prong4', '4-prong', 'Four claws, most light reaches the stone'],
  ['prong6', '6-prong', 'Six claws, extra security'],
  ['claw', 'Double claw', 'Eight split prongs, a luxe look'],
  ['vprong', 'V-prong', 'Protects pointed tips of pear and marquise'],
  ['compass', 'Compass', 'Prongs at north, east, south, west'],
  ['kite', 'Kite', 'Square stone turned like a diamond'],
  ['bezel', 'Bezel', 'A full metal rim, very safe'],
  ['halfbezel', 'Half bezel', 'Metal on two sides, open on the others'],
  ['halo', 'Halo', 'A ring of small stones around the centre'],
  ['doublehalo', 'Double halo', 'Two rings of small stones'],
  ['hiddenhalo', 'Hidden halo', 'Stones under the head, seen from the side'],
  ['cathedral', 'Cathedral', 'Arches lift the stone from the band'],
  ['basket', 'Basket', 'Woven metal cup beneath the stone'],
  ['tension', 'Tension', 'The band seems to grip the stone'],
  ['flush', 'Flush / gypsy', 'Stone sunk into the metal'],
  ['illusion', 'Illusion', 'Mirror plate makes the stone look larger'],
  ['threestone', 'Three-stone', 'Three stones in a row'],
  ['toietmoi', 'Toi et moi', 'Two stones, one ring'],
  ['cluster', 'Cluster', 'Small stones form one large shape'],
  ['pave', 'Pavé', 'Tiny stones held by beads, metal covered'],
  ['micropave', 'Micro-pavé', 'Even smaller stones, almost no metal seen'],
  ['channel', 'Channel', 'Stones between two metal walls'],
  ['bar', 'Bar', 'Stones divided by metal bars'],
  ['invisible', 'Invisible', 'Square stones with no metal between'],
  ['bead', 'Bead / grain', 'Each stone held by tiny raised beads'],
];
const SIDESET = ['prong4', 'pave', 'micropave', 'channel', 'bar', 'bead', 'invisible', 'bezel', 'flush'];
const SHANK = [
  ['plain', 'Plain'],
  ['knife', 'Knife edge'],
  ['tapered', 'Tapered'],
  ['split', 'Split shank'],
  ['twisted', 'Twisted'],
  ['pave', 'Pavé band'],
  ['cathedral', 'Cathedral'],
  ['bypass', 'Bypass'],
  ['crisscross', 'Criss-cross'],
];
const PROFS = [
  ['flat', 'Flat'],
  ['dshape', 'D-shape'],
  ['court', 'Court / comfort'],
  ['flatcourt', 'Flat court'],
  ['knife', 'Knife edge'],
  ['concave', 'Concave'],
];
const WIDTHS = ['1.5', '2', '2.5', '3', '4', '5', '6', '8'];
const CHAINS = [
  ['cable', 'Cable'],
  ['curb', 'Curb'],
  ['rope', 'Rope'],
  ['box', 'Box'],
  ['figaro', 'Figaro'],
  ['snake', 'Snake'],
  ['herringbone', 'Herringbone'],
  ['franco', 'Franco'],
  ['singapore', 'Singapore'],
  ['wheat', 'Wheat'],
  ['bead', 'Bead'],
  ['paperclip', 'Paperclip'],
  ['tennis', 'Tennis (stones)'],
];
const CLASPS = [
  ['lobster', 'Lobster claw'],
  ['spring', 'Spring ring'],
  ['box', 'Box clasp with safety'],
  ['toggle', 'Toggle'],
  ['magnetic', 'Magnetic'],
  ['shook', 'S-hook'],
];
const BACKS = [
  ['push', 'Push back'],
  ['screw', 'Screw back'],
  ['lever', 'Lever back'],
  ['hook', 'French hook'],
  ['hinge', 'Hinged huggie'],
  ['latch', 'Latch back'],
];
const BAILS = [
  ['loop', 'Fixed loop'],
  ['hidden', 'Hidden bail'],
  ['pinch', 'Pinch bail'],
  ['pave', 'Stone-set bail'],
  ['tube', 'Slide-through'],
];
const LENS = [
  ['40', '40 cm', 'sits at the base of the neck'],
  ['45', '45 cm', 'on the collarbone'],
  ['50', '50 cm', 'just below the collarbone'],
  ['55', '55 cm', 'above the neckline'],
  ['60', '60 cm', 'matinee'],
  ['70', '70 cm', 'opera'],
  ['80', '80 cm', 'long layer'],
];
const OPEN = [
  ['closed', 'Closed bangle'],
  ['hinged', 'Hinged with clasp'],
  ['open', 'Open cuff'],
];
const PINS = [
  ['pin', 'Straight pin & safety catch'],
  ['convertible', 'Pin + pendant bail'],
];
const CUFF = [
  ['bullet', 'Bullet back'],
  ['whale', 'Whale back'],
  ['fixed', 'Fixed post'],
];
const FIN = [
  ['polish', 'High polish'],
  ['brushed', 'Brushed / matte'],
  ['hammered', 'Hammered'],
  ['sand', 'Sandblasted'],
  ['milgrain', 'Milgrain edges'],
  ['diamondcut', 'Diamond-cut sparkle'],
];
const METALS = [
  ['white', 'White gold plating', 'Rhodium bright white'],
  ['yellow', 'Yellow gold plating', 'Warm classic gold'],
  ['rose', 'Rose gold plating', 'Soft pink gold'],
];

const REG = {};
const reg = (g, arr) => {
  REG[g] = arr;
  return arr;
};
reg('type', TYPES);
reg('main.stone', STONES);
reg('main.cut', CUTS);
reg('main.count', COUNTS);
reg('main.color', COLS);
reg('main.clarity', CLAR);
reg('side.shape', SIDES);
reg('side.place', PLACE);
reg('side.mat', SMAT);
reg('setting.main', SETS);
reg('setting.side', SETS);
reg('parts.shank', SHANK);
reg('parts.profile', PROFS);
reg('parts.chain', CHAINS);
reg('parts.clasp', CLASPS);
reg('parts.back', BACKS);
reg('parts.bail', BAILS);
reg('parts.len', LENS);
reg('parts.open', OPEN);
reg('parts.pin', PINS);
reg('parts.cuff', CUFF);
reg('parts.finish', FIN);
reg('metal', METALS);
const lab = (g, v) => {
  if (v == null || v === '') return '';
  if (g === 'style') return ((STYLES[S.type] || []).find((x) => x[0] === v) || [, v])[1];
  const a = REG[g];
  const r = a && a.find((x) => String(x[0]) === String(v));
  return r ? r[1] : v;
};
