# GemJam build rules

What can and cannot be built in real life, and why. Every GemJam piece is **sterling silver 925, gold plated, set by hand**. The first version of the site offered every option for every piece. The site now hides what cannot be made.

The rules are coded in `js/rules.js` (numbers are at the top of that file). `node tools/audit.js` tests them.

> **Important:** these rules were written by Claude from general jewellery knowledge. They have not been checked by a jeweller. Every number (stone size limits, band widths, setting ranges) is an estimate. Please review them against your workshop and correct anything that is wrong.

**Contents**

1. How the rules work
2. Reference: stone sizes, cuts, settings
3. Reference: side stones
4. Reference: parts (shank, width, chain, clasp, back, bail…)
5. Reference: metal finish
6. Reference: engraving and text
7. Piece by piece (13 pieces)
8. What is not checked

---

## 1. How the rules work

**Order of choices.** The client chooses in this order, and a rule only looks at choices made **before** it:

`piece → style → stone → cut → size → how many stones → side stone shape → side stone size → where side stones go → main setting → side setting → parts (shank, profile, width, chain, clasp, back, bail, length, opening, finish) → engraving`

**What the site does with a rule**

| Action | When |
| --- | --- |
| Hides the option | The option cannot be built with the choices so far. The client never sees it. |
| Clears an earlier choice | The client goes back and changes something, and a later choice no longer fits (for example changing the cut removes a setting that doesn't suit it). |
| Picks automatically | Only one option is possible (for example a rigid collar can only have a rigid chain). |
| Skips a step | The step does not apply (see below). |
| Shows a message | The client types something impossible, such as too many side stones or an engraving that is too long. |

**Steps that are skipped**

| Situation | Skipped step | Why |
| --- | --- | --- |
| Metal-only style (list below) | Main stone, Side stones, Setting | The style has no stones, so there is nothing to choose. |
| Chain bracelet, collier, choker, anklet, tennis bracelet (except Two-colour) | Side stones | These pieces are made of the main stones or chain. Separate accent stones cannot be added. |
| No main stone and no side stones | Setting | Nothing to set. |

**Metal-only styles** (no stones at all, because the style is defined by the metal work):

| Piece | Styles |
| --- | --- |
| Band | Plain, Engraved, Celtic |
| Bangle | Plain |
| Chain bracelet | Classic link, ID / name bar |
| Pendant | Initial letter, Name, Arabic calligraphy |
| Choker | Rigid collar |
| Earrings | Hoops |
| Cufflinks | Initial |

---

## 2. Reference: stone sizes, cuts, settings

### Carat to millimetres

| Carat | 0.25 | 0.33 | 0.5 | 0.75 | 1 | 1.25 | 1.5 | 2 | 2.5 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mm (round) | 4.1 | 4.4 | 5.2 | 5.8 | 6.5 | 6.9 | 7.4 | 8.2 | 8.8 | 9.3 | 10.2 | 11 |

### Cut by stone

| Stone | Cuts allowed | Why |
| --- | --- | --- |
| Pearl | Round, oval, pear | Pearls grow in these shapes and cannot be faceted. |
| Everything else | All 14 cuts | Faceted stones can be cut in any shape. |

Colour and clarity grades are only asked for natural diamond, lab diamond and moissanite, because other stones aren't graded that way.

### Largest main stone per piece

The limit depends on how many main stones the piece has. A piece must carry the weight, and the stones must fit the space (a finger is about 18 to 25 mm wide).

| Piece | 1 stone | 2 stones | 3 stones | 5 stones | 7 stones | Why |
| --- | --- | --- | --- | --- | --- | --- |
| Ring | 11 mm (5 ct) | 8.8 (2.5 ct) | 8.2 (2 ct) | 5.2 (0.5 ct) | 5.8 (0.75 ct) | Stones side by side must fit across the finger. |
| Band | 7.4 (1.5 ct) | – | – | – | – | A flush stone must fit inside the band (widest band is 8 mm). |
| Bangle | 11 | – | – | – | – | A bangle is rigid and can carry a large stone. |
| Pendant | 11 | 8.8 | 8.2 | – | – | Above this the pendant is too heavy for a chain. |
| Earrings (each) | 8.2 (2 ct) | – | 5.2 | – | 4.4 | The ear cannot carry more weight; clusters must also fit the ear. |
| Brooch | 11 | – | 8.2 | 6.5 | 5.8 | The pin cannot hold more weight in cloth. |
| Cufflinks | 8.2 | – | – | – | – | The face is about 14 mm across. |
| Matching set | 8.2 | 6.5 | 5.8 | – | – | The same stone goes on the ring, pendant and earrings, so the lightest piece sets the limit. |
| Anklet | 6.5 (1 ct) | – | – | – | – | A fine chain on the ankle is exposed to knocks. |
| Chain bracelet | 8.2 (station 5.8) | – | – | – | – | A heavier stone twists and pulls a fine chain. |
| Tennis bracelet | 5.8 (graduated centre 7.4) | – | – | – | – | About 26 stones round a wrist: larger stones are too heavy and stiff. |

Collier by style: riviera 5.8 · graduated 7.4 · station 6.9 · lariat drop 8.2 · cluster centre 8.2 · bib 5.8.
Choker by style: chain 5.2 · riviera 5.2 · centre stone 8.2 · collar 8.2.

### Number of main stones tied to the style

| Piece · style | Stones allowed | Why |
| --- | --- | --- |
| Ring · Solitaire, Halo, Cocktail, Signet | 1 | One-stone styles. |
| Ring · Three-stone | 3 | Past, present, future. |
| Ring · Toi et moi | 2 | Two stones side by side. |
| Ring · Cluster | 5 or 7 | A cluster needs several stones to form a shape. |
| Ring · Cocktail | stone must be 1.5 ct or more | A cocktail ring is defined by its big statement stone. |
| Pendant · Solitaire, Halo | 1 | One-stone styles. |
| Pendant · Cross | 3 | A cross needs a line of stones. |
| Earrings · Studs, Drops | 1 or 3 | |
| Earrings · Halo studs | 1 | A halo surrounds one stone. |
| Earrings · Chandelier, Climbers | 3 or 7 | These are tiers or lines of stones. |
| Brooch · Floral | 5 or 7 | Petals need several stones. |
| Brooch · Butterfly, Bar | 3, 5 or 7 | Wings and lines need several stones. |
| Choker · Centre stone | 1 | |
| Set · Classic, Halo | 1 | |
| Set · Floral | 3 | |

### Main stone settings

**Removed everywhere**

| Setting | Why |
| --- | --- |
| Tension | It works by the metal springing against the stone. Sterling silver is too soft to hold that pressure. |
| Pavé and micro-pavé as a main setting | They hold tiny stones (about 1 to 2 mm). The smallest main stone is 4.1 mm. They remain available for side stones. |

**Rules for the rest**

| Setting | Allowed when | Why |
| --- | --- | --- |
| 4-prong | Always (any cut) | The most flexible setting. |
| 6-prong | Not baguette, trillion | Six prongs don't suit three- or four-sided cuts. |
| Double claw | Round, oval, cushion, old mine, radiant, Asscher | Eight split prongs need an even, rounded outline. |
| V-prong | Pear, marquise, heart, trillion, princess | A V protects a pointed tip. A round stone has none. |
| Compass | Round, oval, cushion, old mine, heart, rose | Prongs at north, east, south, west need a symmetrical shape. |
| Kite | Princess, cushion, Asscher, radiant, old mine | Kite turns a square stone to sit like a diamond. |
| Bezel, half bezel | Any cut | A metal rim can follow any outline. |
| Halo, double halo, hidden halo | One stone, and the client must have chosen the same halo for the side stones | The halo is the ring of small stones. Without it the head is just a plain head. |
| Cathedral | Ring and set only | The arches rise from the band. |
| Basket | Not baguette | A woven cup needs a body to hold. |
| Illusion | One stone; round, princess, cushion, oval, Asscher, radiant | The mirror plate needs a regular outline. |
| Flush / gypsy | Not pointed cuts; stone up to 9.3 mm | A point cannot sit sunk in metal, and the band must be thick enough. |
| Bead / grain | Not pointed cuts; stone up to 6.5 mm | Tiny raised beads only hold small stones. |
| Channel, bar | Round, princess, baguette, emerald, Asscher, radiant, cushion; stone up to 6.5 mm; needs a row of stones | The stone's side sits flat against a metal wall. A point or curve leaves a gap. |
| Invisible | Princess, baguette, Asscher, radiant; stone up to 6.5 mm; needs a row of stones | Stones touch edge to edge with no metal between them. |
| Three-stone | Exactly 3 stones | The setting is the arrangement. |
| Toi et moi | Exactly 2 stones | |
| Cluster | 5 or more stones | A cluster is many stones. |

A **row of stones** means 3 or more main stones, or a line piece (tennis bracelet, or a collier or choker in the riviera or graduated style).

**Pearl:** only 4-prong, 6-prong, bezel, half bezel, basket, halo, double halo, hidden halo, cathedral, cluster. Pearls are soft and cannot be squeezed, ground or sunk into the metal, so they need a cup, bezel or gentle prongs.

**Linked to where the side stones go**

| Side stones in | Main setting must be | Why |
| --- | --- | --- |
| Gallery (under the head) | A prong type (4-prong, 6-prong, double claw, V-prong, compass, kite, basket, cathedral) | The gallery is the open space under a prong head. |
| A halo | Not flush or illusion; halo setting only if it matches the halo | A flush stone has no room for a ring of stones. |

---

## 3. Reference: side stones

Side stones are the small accent stones around or beside the main one.

### Shape and size

| Shape | Smallest | Largest |
| --- | --- | --- |
| Round melee | 0.8 mm | 3.0 mm |
| Baguette, tapered baguette, princess | 1.3 mm | 3.0 mm |
| Marquise, pear, trillion | 1.8 mm | 3.0 mm |

Also, side stones must be **no bigger than 60% of the main stone**. Larger "accent" stones compete with the centre.

### Side settings

| Setting | Shapes | Size | Why |
| --- | --- | --- | --- |
| 4-prong | All | 1.8 to 3.0 mm | Below 1.8 mm the prongs are bigger than the stone. |
| Bezel | All | 1.5 to 3.0 | |
| Pavé | Round only | 1.0 to 2.0 | Beads hold small round stones. |
| Micro-pavé | Round only | 0.8 to 1.3 | |
| Bead / grain | Round only | 1.0 to 2.0 | |
| Channel | Round, princess, baguette, tapered | 1.3 to 3.0 | Needs straight sides. |
| Bar | Round, princess, baguette, tapered | 1.5 to 3.0 | |
| Invisible | Princess, baguette, tapered | 1.3 to 3.0 | Needs square or rectangular stones. |
| Flush | Round, princess, baguette, tapered | 1.0 to 3.0 | |

Marquise, pear and trillion side stones can only be 4-prong or bezel set. Their points do not fit bead rows or straight channel walls.

### Where they can go

| Placement | Allowed when | Why |
| --- | --- | --- |
| In a halo | Needs a main stone, only one; side stones up to 2.5 mm; halo fits the piece | A halo surrounds one stone. |
| Double halo | Same; side stones up to 2.0 mm | |
| Hidden halo | Same; side stones up to 2.0 mm | Hidden stones sit under the head. |
| Gallery | Needs a main stone, only one; side stones up to 2.0 mm | |
| On the shoulders | Needs a main stone (up to 3); side stones up to 3.0 mm | Shoulder stones flank a centre stone. |
| On the bail | Side stones up to 1.5 mm; the bail must be the stone-set bail | The bail is small. |
| Half, three-quarter, full eternity | Side stones up to 3.0 mm | |
| Across the front, along | Bangle and brooch only | The chain pieces do not have side stones. |

Halo stones are only **pavé, micro-pavé or bead** set. Stones on the bail are pavé, micro-pavé, bead or flush.

**The halo must fit the piece.** Halo diameter = main stone + 2 × (side stone + 0.5 mm). A double halo has two rings.

| Piece | Largest halo |
| --- | --- |
| Ring | 24 mm |
| Pendant | 30 mm |
| Earrings | 18 mm |
| Cufflinks | 18 mm |
| Brooch | 40 mm |
| Matching set | 16 mm (it must fit the earrings too) |

### How many side stones fit

Each stone needs its own size plus 0.15 mm. The box in the designer shows the maximum.

| Placement | Length available |
| --- | --- |
| Shoulders | 24 mm (12 mm each side) |
| Half eternity | 27 mm |
| Three-quarter eternity | 40 mm |
| Full eternity | 54 mm |
| On the bail | 8 mm |
| Across the front (bangle) | 60 mm |
| Along (bangle) | 190 mm |
| Along (brooch) | 50 mm |
| Halo, hidden halo, gallery | circumference around the main stone |
| Double halo | both rings |

### Styles that need side stones

Halo ring, eternity band, half-eternity band, halo pendant, halo studs, halo set. For these "No side stones" is hidden, because without them the style does not exist.

### Placement tied to the style

| Piece · style | Allowed placement | Why |
| --- | --- | --- |
| Ring · Solitaire | Shoulders, gallery, hidden halo, or "GemJam suggests" | A visible halo would make it a halo ring. |
| Ring · Halo | Halo, double halo | The halo is the style. |
| Ring · Three-stone | Shoulders | |
| Ring · Toi et moi | "GemJam suggests" only | |
| Band · Eternity | Full | Stones all the way round. |
| Band · Half eternity | Half, three-quarter | |
| Pendant · Halo | Halo, double halo, hidden halo | |
| Pendant · Solitaire | Bail, gallery | |
| Earrings · Halo studs | Halo, double halo | |
| Earrings · Studs | Gallery | |
| Set · Halo | Halo, double halo | |

---

## 4. Reference: parts

### Ring shank (ring and matching set)

| Situation | Allowed | Why |
| --- | --- | --- |
| Twisted style | Twisted only | The twist is the shank. |
| Celtic, serpent styles | Plain only | The pattern is the shank. |
| Signet style | Plain, tapered | A flat face needs a simple shank. |
| Side stones half, three-quarter or full round | Plain, tapered, cathedral, split, pavé | Stones need flat metal to be set in. |
| Side stones on the shoulders | Not knife edge, twisted, criss-cross | No flat metal on those shanks. |
| Main stone 8 mm (2 ct) or bigger | Not knife edge | Too thin to carry the weight. |

### Band profile

| Situation | Removed | Why |
| --- | --- | --- |
| Stones set in the band (eternity, front, along a bangle) | Knife edge, concave | No flat surface for stones. |
| Band or bangle with a main stone | Knife edge | Too thin to hold it. |

### Band width (ring, band, bangle, set)

Widths offered: 1.5 · 2 · 2.5 · 3 · 4 · 5 · 6 · 8 mm.

| Situation | Minimum width | Why |
| --- | --- | --- |
| Ring, main stone under 6.5 mm | 1.5 mm | |
| Ring, main stone 6.5 mm or more (1 ct+) | 2 mm | The band must carry the stone. |
| Ring, main stone 8 mm or more (2 ct+) | 2.5 mm | |
| Ring, main stone 10 mm or more (3.5 ct+) | 3 mm | |
| Band with a stone | stone size + 0.6 mm | A flush stone must fit inside the band. |
| Bangle with a stone | 60% of the stone size | It would tip over. |
| Side stones in the band, on the shoulders, across the front | side size + 0.8 mm (+1.0 for channel, bar, invisible, flush) | The metal walls need thickness. |
| Split, twisted, bypass, criss-cross shank | 2.5 mm | They are made of several strands. |
| Signet | 4 mm | A flat face needs room. |

Maximum width: 3 mm for a knife-edge shank and for the stacking style (thin rings worn together).

### Chain

| Situation | Allowed | Why |
| --- | --- | --- |
| Collier · riviera, graduated | Tennis (stones) only | That is what a riviera is. |
| Choker · riviera | Tennis only | |
| Choker · rigid collar | Rigid only | A collar is not a chain. |
| Choker · chain, centre stone | All except tennis and rigid | |
| All others (pendant, bracelet, anklet, other colliers, set) | All except tennis | A tennis chain is a line of stones; on these pieces it would be too heavy or would be a different piece (tennis bracelet). |

### Clasp

| Situation | Allowed | Why |
| --- | --- | --- |
| Tennis bracelet, or a tennis chain | Box clasp with safety, lobster claw | A line of stones needs a secure catch. |
| Choker · rigid collar | Box clasp, magnetic | A rigid piece opens on a hinge. |
| Anklet, bracelet, choker | All except S-hook | An S-hook can slip off a short piece. |
| Others | All | |

### Chain length (collier)

| Style | Lengths | Why |
| --- | --- | --- |
| Riviera | 40, 45, 50, 55, 60 cm | Beyond 60 cm a line of stones is too heavy. |
| Graduated, cluster centre | 40, 45, 50, 55 cm | The centre needs to sit at the collarbone. |
| Bib | 40, 45 cm | A bib sits close to the neck. |
| Lariat | 50, 55, 60, 70, 80 cm | A lariat needs length to hang. |
| Station | 40 to 80 cm | |

### Earring back

| Style | Allowed | Why |
| --- | --- | --- |
| Studs, halo studs, climbers | Push back, screw back | They sit on a post. |
| Drops | French hook, lever back, screw back | They hang. |
| Hoops, huggies | Hinged, latch back | A hoop must open and close. |
| Chandelier | French hook, lever back | A heavy hanging piece. |
| Matching set | Push back, screw back | The set has studs. |

Stones of 8.2 mm (2 ct) or bigger, and pearls, remove the **push back**. They are too heavy and a push back pulls loose.

### Bail (pendant, matching set)

| Situation | Allowed | Why |
| --- | --- | --- |
| Side stones on the bail | Stone-set bail only | The stones need a setting there. |
| Otherwise | All except stone-set | |
| Main stone 8.2 mm or bigger | No hidden or slide-through bail | They cannot carry the weight. |

### Bangle opening

| Style | Allowed | Why |
| --- | --- | --- |
| Plain bangle | Closed, hinged | |
| Stone-set cuff, serpent | Closed, hinged, open | |
| Open cuff | Open only | The style is open. |

---

## 5. Reference: metal finish

All finishes are applied to the silver before plating.

| Finish | Allowed on | Removed from, and why |
| --- | --- | --- |
| **High polish** | Everything | Never removed. It is the only finish for pieces with no bare metal (tennis bracelets, riviera and graduated colliers, riviera chokers, full eternity bands, full pavé shanks). |
| **Brushed / matte** | Rings, bands, bangles, pendants, chain pieces, hoops and huggies, drops, brooches, cufflinks, rigid collar | Stone lines and full eternity (no bare metal to brush). Studs and climbers (the metal is too small to show the grain). |
| **Hammered** | Rings, bands and bangles 3 mm wide or more; geometric pendant; hoops, huggies; rigid collar; brooches; cufflinks | Under 3 mm the hammer marks are bigger than the metal. Chains (links cannot be hammered flat). Letters (the marks hide the shape). Studs, drops, stone lines. |
| **Sandblasted** | Rings, bands, bangles, pendants, hoops, huggies, rigid collar, brooches, cufflinks | Chains (links trap the grit), stone lines, studs, drops. |
| **Milgrain edges** | Rings and bands 2.5 mm wide or more; stone pendants; studs, halo studs; brooches; cufflinks; matching sets | Under 2.5 mm there is no room for a row of tiny beads. Knife-edge or concave profiles (no flat edge). Chains, letters, drops, hoops. |
| **Diamond-cut sparkle** | Rings, bands and bangles 3 mm wide or more; chain pieces; hoops, huggies; rigid collar; geometric pendant; cufflinks | Needs a flat surface 3 mm wide or more for the facets. Knife-edge or concave profiles. Stone lines, letters, studs, drops. |

By piece:

| Piece | Finishes offered |
| --- | --- |
| Ring, band, bangle | By width, profile and stones (see above) |
| Tennis, riviera / graduated collier, riviera choker | Polish |
| Matching set | Polish, milgrain |
| Pendant · initial, name, calligraphy | Polish, brushed, sandblasted |
| Pendant · geometric | All six |
| Pendant · other | Polish, brushed, sandblasted, milgrain |
| Chain bracelet · ID plate | Polish, brushed, sandblasted |
| Chain bracelet, anklet, other colliers, choker chain / centre stone | Polish, brushed, diamond-cut |
| Choker · rigid collar | All except milgrain |
| Earrings · studs, halo studs, climbers | Polish, milgrain |
| Earrings · hoops, huggies | All except milgrain |
| Earrings · drops, chandelier | Polish, brushed |
| Brooch | Polish, brushed, hammered, sandblasted, milgrain |
| Cufflinks · initial | Polish, brushed, sandblasted |
| Cufflinks · other | All six |

---

## 6. Reference: engraving and text

Engraving needs a flat surface big enough for readable letters.

| Piece | Text | Needed? | Why |
| --- | --- | --- | --- |
| Ring | 10 / 15 / 20 characters inside the band (band under 2 mm / under 4 mm / wider) | Optional | The letter height has to fit the band. |
| Signet ring | 3 characters on the flat face | Optional | A monogram fits a signet face. |
| Band | Same as ring; on the outside for the Engraved style | Optional | |
| Bangle | 15 (under 2.5 mm wide) or 20, inside | Optional | |
| Chain bracelet · ID plate | 12 characters on the plate | **Needed** | The text is the design. |
| Anklet · charm | 8 characters on the charm disc | Optional | Only the disc is big enough. |
| Pendant · initial | 2 characters | **Needed** | The letter is the pendant. |
| Pendant · name | 12 characters | **Needed** | A name pendant with no name cannot be made. |
| Pendant · calligraphy | 10 characters | **Needed** | The word is the pendant. |
| Pendant · other | 12 characters on the back | Optional | The back plate is flat. |
| Choker · rigid collar | 20 characters inside | Optional | Only the rigid collar has a flat inside. |
| Brooch | 15 characters on the back | Optional | |
| Cufflinks · initial | 3 characters, monogram on the face | **Needed** | The letters are the design. |
| Cufflinks · others | 3 characters on the back | Optional | The face is about 14 mm. |
| Matching set | 10 to 20 characters inside the ring | Optional | Text goes on the ring only. |
| Collier, tennis, other chokers, earrings, other bracelets | Not offered | | No flat surface (links, fine wire, earring posts). |

Allowed characters: letters (any language, including Arabic), numbers, and `. , & - / '`.

---

## 7. Piece by piece

Each piece lists its styles, what is kept, and what is removed with the reason. General exclusions from sections 2 to 6 always apply as well.

### 7.1 Ring

**Styles**

| Style | Stones | Side stones | Notes |
| --- | --- | --- | --- |
| Solitaire | 1 | None, shoulders, gallery, hidden halo | |
| Halo | 1 | **Required**: halo or double halo | |
| Three-stone | 3 | None or shoulders | |
| Toi et moi | 2 | "GemJam suggests" only | |
| Cluster | 5 or 7 | Any | |
| Cocktail | 1, 1.5 ct or more | Any | |
| Vintage / filigree | 1, 2, 3, 5, 7 | Any | |
| Twisted | Any | Any (not in the band) | Shank is twisted. |
| Celtic knot | Any | Any | Shank is plain; the knot is the pattern. |
| Serpent | Any | Any | Shank is plain. |
| Butterfly | Any | Any | |
| Signet | 1 | Any | Width at least 4 mm; shank plain or tapered. |
| Stacking set | Any | Any | Width at most 3 mm. |

**Kept**
- Main settings: 4-prong, 6-prong, double claw, V-prong, compass, kite, bezel, half bezel, halo, double halo, hidden halo, cathedral, basket, flush, illusion, three-stone, toi et moi, cluster, channel, bar, invisible, bead (each with the cut and count conditions in section 2).
- Side settings: 4-prong, bezel, flush, pavé, micro-pavé, channel, bar, invisible, bead.
- Side stone placement: shoulders, half, three-quarter, full eternity, halo, double halo, hidden halo, gallery.
- Parts: shank, profile, width, finish. Ring size is asked.

**Removed**

| Removed | Why |
| --- | --- |
| Stone over 11 mm. Two stones over 8.8, three over 8.2, five over 5.2, seven over 5.8. | They must fit across the finger. |
| Cocktail under 1.5 ct. | Defined by its large stone. |
| Channel, bar, invisible on a single stone. | They hold a row of stones. |
| Knife-edge shank with a stone of 2 ct or more. | Too thin to carry it. |
| Band under 2 mm for 1 ct+, under 2.5 mm for 2 ct+, under 3 mm for 3.5 ct+. | The band must support the stone. |
| Twisted, bypass, criss-cross shank with stones set in the band. | No flat metal to set them in. |
| Solitaire with a halo or full eternity. | It becomes another style. |
| Halo ring with no side stones. | A halo is its ring of stones. |
| Halo wider than 24 mm. | It would not fit on the hand. |
| Half, three-quarter or full eternity with side stones over 3 mm. | Too big for a shank. |

### 7.2 Band

**Styles**

| Style | Stones | Notes |
| --- | --- | --- |
| Plain band | None | Metal only. |
| Full eternity | Side stones **required**, full | Stones all the way round. |
| Half eternity | Side stones **required**, half or three-quarter | |
| Couple bands | Optional one stone | |
| Celtic | None | Metal only. |
| Engraved | None | Metal only; text on the outside. |

**Kept**
- Main settings (one stone only): 4-prong, 6-prong, bezel, half bezel, flush, bead (channel, bar, invisible need a row of stones, so they are not available for the main stone).
- Side settings: 4-prong, bezel, flush, pavé, micro-pavé, channel, bar, bead, invisible.
- Placement: half, three-quarter, full eternity.
- Parts: profile, width, finish. Ring size is asked.

**Removed**

| Removed | Why |
| --- | --- |
| Stone over 7.4 mm, or wider than the band minus 0.6 mm. | A flush stone must fit inside the band. |
| Stones on plain, engraved, Celtic. | Defined as metal only. |
| Eternity or half eternity with no stones. | That is what makes it eternity. |
| Knife-edge or concave profile with stones set in it. | No flat surface. |
| Side stones wider than the band allows. | The metal walls need thickness. |
| Hammered or diamond-cut under 3 mm. Milgrain under 2.5 mm. | Too narrow for the marks or beads. |
| All finishes except polish on a full eternity band. | No bare metal. |

### 7.3 Chain bracelet

**Styles:** Classic link (metal only), Station, Charm, ID / name bar (metal only, text required), Evil eye.

**Kept:** main stone (station, charm, evil eye) in 4-prong, 6-prong, bezel, half bezel, flush, bead. Parts: chain, clasp, finish. Wrist size is asked.

**Removed**

| Removed | Why |
| --- | --- |
| Side stones (all styles) | The chain carries the stone. |
| Stones on classic link and ID bar | Metal only. |
| Stone over 8.2 mm (station 5.8 mm) | A heavy stone twists and pulls a fine chain. |
| Tennis chain | That is a tennis bracelet. |
| S-hook clasp | Can slip off a bracelet. |
| Finish: hammered, sandblasted, milgrain (all except the ID plate) | Chain links cannot be hammered or beaded; only polish, brushed, diamond-cut. |

### 7.4 Bangle / cuff

**Styles:** Plain (metal only, closed or hinged), Stone-set cuff, Open cuff (open only), Serpent.

**Kept:** main settings 4-prong, 6-prong, bezel, half bezel, flush, bead; side settings 4-prong, bezel, flush, pavé, micro-pavé, bead; side stones across the front or along. Parts: opening, profile, width, finish. Wrist size is asked.

**Removed**

| Removed | Why |
| --- | --- |
| Stones on a plain bangle | Metal only. |
| Stone wider than the band allows (width under 60% of the stone) | It would tip over. |
| Knife-edge or concave profile with stones | No flat surface. |
| Open cuff offered closed or hinged; plain bangle offered open | Contradicts the style. |

### 7.5 Tennis bracelet

**Styles:** Classic, Graduated, Two-colour (the second colour is set as side stones along the line).

**Kept:** main settings 4-prong, 6-prong, bezel, half bezel, flush, bead. Parts: clasp, finish (polish only). Wrist size is asked. Two-colour keeps the Side stones step.

**Removed**

| Removed | Why |
| --- | --- |
| Side stones on classic and graduated | The line already is the stones. |
| Stone over 5.8 mm (graduated centre 7.4 mm) | Too heavy and stiff. |
| Halo, three-stone and other single-head settings | They do not make a line. |
| Any clasp except box clasp with safety or lobster claw | A line of stones needs a secure catch. |
| Every finish except polish | No bare metal. |

### 7.6 Pendant

**Styles**

| Style | Stones | Notes |
| --- | --- | --- |
| Solitaire drop | 1 | Side stones on bail or gallery only. |
| Halo | 1 | Halo side stones **required**. |
| Initial letter, Name, Arabic calligraphy | None | Metal only. Text **required** (2, 12, 10 characters). |
| Heart, Evil eye, Butterfly, Geometric | 1, 2 or 3 | |
| Cross | 3 | A line of stones. |

**Kept:** main settings 4-prong, 6-prong, double claw, V-prong, bezel, half bezel, halo, double halo, hidden halo, basket, flush, bead (cluster needs 5+ stones, which a pendant doesn't have). Side stones: halo, double halo, hidden halo, gallery, on the bail. Parts: bail, chain, length, clasp, finish.

**Removed**

| Removed | Why |
| --- | --- |
| Stones on initial, name, calligraphy | The letters are the design. |
| Cross with 1 stone | A cross needs a line. |
| Stone over 11 mm (two over 8.8, three over 8.2) | Too heavy for a chain. |
| Cluster setting | Needs 5+ stones; pendants have 1 to 3. |
| Halo wider than 30 mm | Stops looking like a pendant. |
| Stones on the bail unless the bail is stone-set | The stones need a setting there. |
| Hidden or slide-through bail for stones over 8.2 mm | They cannot carry the weight. |
| Tennis chain | Heavy, and overshadows the pendant. |
| Hammered and diamond-cut on letter pendants | The marks hide the letters. |

### 7.7 Collier / necklace

**Styles:** Riviera, Station, Graduated, Lariat / Y drop, Cluster centre, Bib / collier.

**Kept:** main settings 4-prong, 6-prong, bezel, half bezel, flush, bead, double claw, basket. Parts: chain, length, clasp, finish.

**Removed**

| Removed | Why |
| --- | --- |
| Side stones | The stones are the necklace. |
| Stone over 5.8 mm (riviera, bib), 6.9 (station), 7.4 (graduated), 8.2 (lariat, cluster) | A long line of big stones is too heavy to wear. |
| Riviera and graduated on any chain except tennis | That is what they are. |
| Tennis chain on the other styles | Those have gaps between stones. |
| Riviera over 60 cm, bib over 45 cm, lariat under 50 cm | Those lengths don't suit the style. |
| Engraving | No flat surface. |
| Every finish except polish on riviera and graduated | No bare metal. |

### 7.8 Choker

**Styles:** Chain choker, Riviera choker, Centre stone, Rigid collar (metal only).

**Kept:** main settings 4-prong, 6-prong, bezel, half bezel, flush, bead. Parts: chain, clasp, finish. Neck size is asked.

**Removed**

| Removed | Why |
| --- | --- |
| Side stones | The stones are the choker. |
| Stones on the rigid collar | Metal only. |
| Stone over 5.2 mm (chain, riviera) or 8.2 mm (centre stone) | Too heavy for a close-fitting piece. |
| Collar on any chain except rigid; riviera on any chain except tennis; chain or centre stone on tennis or rigid | Each style is defined by its chain. |
| Collar with any clasp except box or magnetic | A rigid piece opens on a hinge. |
| S-hook | Can slip off. |

### 7.9 Earrings

**Styles**

| Style | Stones | Back |
| --- | --- | --- |
| Studs | 1 or 3 | Push, screw |
| Halo studs | 1; halo side stones **required** | Push, screw |
| Drops | 1 or 3 | French hook, lever, screw |
| Hoops | None (metal only) | Hinged, latch |
| Huggies | Any | Hinged, latch |
| Chandelier | 3 or 7 | French hook, lever |
| Climbers | 3 or 7 | Push, screw |

**Kept:** main settings 4-prong, 6-prong, double claw, V-prong, bezel, half bezel, halo, double halo, hidden halo, basket, flush, cluster (7 stones), bead. Side stones in a halo, double halo, hidden halo. Parts: back, finish.

**Removed**

| Removed | Why |
| --- | --- |
| Stones on hoops | Metal only. |
| Stone over 8.2 mm each (three stones over 5.2, seven over 4.4) | The ear cannot carry the weight. |
| Halo studs with 3 or 7 stones | A halo surrounds one stone. |
| Halo wider than 18 mm | Too large for an ear. |
| Push back on stones 2 ct+ and pearls | Heavy stones pull a push back loose. |
| Hook or lever backs on studs; push or screw backs on hoops and huggies | Each style has one way to fasten. |
| Chandelier with 1 stone | A chandelier is tiers of stones. |
| Engraving | No surface. |

### 7.10 Anklet

**Styles:** Plain chain with one drop, Station, Charm.

**Kept:** main settings 4-prong, 6-prong, bezel, half bezel, flush, bead. Parts: chain, clasp, finish. Ankle size is asked. Engraving on the charm disc.

**Removed**

| Removed | Why |
| --- | --- |
| Side stones | The chain carries the stone. |
| Stone over 6.5 mm (1 ct) | Too heavy and exposed for a fine ankle chain. |
| Tennis chain | |
| S-hook clasp | Can slip off. |

### 7.11 Brooch

**Styles**

| Style | Stones |
| --- | --- |
| Floral | 5 or 7 |
| Butterfly | 3, 5 or 7 |
| Bow | 1, 3, 5 or 7 |
| Bar | 3, 5 or 7 |

**Kept:** main settings 4-prong, 6-prong, double claw, V-prong, bezel, half bezel, halo, double halo, hidden halo, basket, flush, cluster, bead. Side stones in a halo, double halo, along the outline. Parts: pin type, finish. Engraving on the back.

**Removed**

| Removed | Why |
| --- | --- |
| 1 stone on floral, butterfly, bar | Those styles are made of several stones. |
| Floral with 3 stones | Petals need at least 5. |
| Stone over 11 mm (three over 8.2, five over 6.5, seven over 5.8) | A pin cannot carry that weight in cloth. |
| Halo wider than 40 mm | Too large for a brooch. |
| More outline side stones than fit in 50 mm | |

### 7.12 Cufflinks

**Styles:** Square, Round, Initial (metal only, text required, 3 characters).

**Kept:** main settings 4-prong, 6-prong, double claw, V-prong, bezel, half bezel, halo, double halo, hidden halo, basket, flush, bead. Side stones in a halo. Parts: back fitting, finish. Engraving on the back (3 characters).

**Removed**

| Removed | Why |
| --- | --- |
| Stones on the initial style | The letters are the design. |
| Stone over 8.2 mm | The face is about 14 mm wide. |
| Halo wider than 18 mm | Too big for a shirt cuff. |
| More than 1 stone | A cufflink face has one stone. |
| Hammered, diamond-cut, milgrain on initial | The marks hide the letters. |

### 7.13 Matching set (ring, pendant, earrings)

**Styles:** Classic set (1 stone), Halo set (1 stone, halo side stones required), Floral set (3 stones).

**Kept:** same settings as a ring. Parts: shank, bail, chain, length, clasp, earring back, finish. Ring size is asked. Engraving inside the ring.

**Removed**

| Removed | Why |
| --- | --- |
| Stone over 8.2 mm (two over 6.5, three over 5.8) | The same stone also goes on the earrings. |
| Halo wider than 16 mm | It must fit the earrings. |
| Earring backs other than push or screw | The set has studs. |
| Bail with stones unless stone-set | Same as pendant. |
| Tennis chain | Overpowers the pendant. |
| Finish other than polish or milgrain | One finish has to suit all three pieces. |

---

## 8. What is not checked

- **Price and availability.** The rules decide what can be built, not what is in stock or what it costs.
- **Stone weight.** The caps are by size; real weight depends on the stone and the cut.
- **Skin and hand shape.** Ring size and width comfort are not judged.
- **Matching colour.** Any stone with any plating colour is allowed.
- **Mixed side stones.** One side stone shape and size per design.
- **Numbers are estimates.** Anything in this file can be tightened or loosened by editing `js/rules.js`, then running `node tools/audit.js` to make sure no step is left without options.
