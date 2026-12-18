/* ---------- steps ---------- */
const STEPS = [
  {
    n: 'Welcome',
    page: 'index',
    r: () => {
      const c = contacts();
      return `<div class="hero"><div class="hx"><h2>Design your own jewelry, piece by piece</h2>
  <p>GemJam makes made-to-order jewelry in sterling silver 925, finished with white, yellow or rose gold plating and set with the stones you choose. This designer walks you through every choice with pictures, then sends your design to GemJam, who reply with your price.</p><button type="button" class="btn pink" id="heroStart">Start designing</button></div>${gemArt()}</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${['ring', 'pendant', 'earrings', 'tennis'].map((t, i) => `<div class="opt" style="cursor:default">${P(t, { metal: ['white', 'yellow', 'rose', 'white'][i], stone: ['diamond', 'emerald', 'diamond', 'sapphire'][i], style: ['halo', 'solitaire', 'halostuds', 'graduated'][i], count: 1, cut: ['oval', 'pear', 'round', 'round'][i] })}<b>${['Halo ring', 'Pear drop pendant', 'Halo studs', 'Graduated tennis'][i]}</b></div>`).join('')}</div>
  ${sec('How it works')}
  <div class="chips">${['1 · Your details and sizes', '2 · The piece', '3 · Stones and cuts', '4 · Settings and parts', '5 · Gold plating colour', '6 · Confirm and send'].map((t) => `<span class="chip" style="cursor:default">${t}</span>`).join('')}</div>
  ${sec('Contact GemJam')}
  <div class="grid">${c}</div>
  <p class="cg">Design inspiration is drawn from the jewelry library on <a href="${GJ.cgtrader}" target="_blank" rel="noopener">CGTrader</a>: rings, pendants, bracelets, earrings, necklaces, brooches and cufflinks.</p>`;
    },
    ok: () => true,
  },
  {
    n: 'Your details',
    page: 'details',
    r: () => {
      const c = S.client;
      const f = (k, l, t = 'text', sub = '', req = false, ac = '') =>
        `<label class="f">${l}${req ? ' *' : ''}${sub ? `<span>${sub}</span>` : ''}<input data-c="${k}" type="${t}" value="${esc(c[k] || '')}" ${ac ? `autocomplete="${ac}"` : ''}></label>`;
      return `<h2>Tell us about you</h2><p class="lead">We use this only to prepare your quote and deliver your piece. Fields marked * are needed. Sizes are asked later, only if your piece needs one.</p>
  <div class="form">${f('name', 'Full name', 'text', '', true, 'name')}${f('mobile', 'Mobile number', 'tel', 'With country code, e.g. +20…', true, 'tel')}${f('email', 'Email address', 'email', '', true, 'email')}${f('instagram', 'Instagram account', 'text', 'e.g. @yourname')}${f('address', 'Delivery address', 'text', 'Street, building, apartment', true, 'street-address')}${f('city', 'City', 'text', '', true, 'address-level2')}${f('country', 'Country', 'text', '', false, 'country-name')}</div>`;
    },
    ok: () => {
      const c = S.client,
        m = [];
      if (!c.name) m.push('your name');
      if (!c.mobile || c.mobile.replace(/\D/g, '').length < 8) m.push('a mobile number');
      if (!/^\S+@\S+\.\S+$/.test(c.email || '')) m.push('a valid email');
      if (!c.address) m.push('your address');
      if (!c.city) m.push('your city');
      return m.length ? 'Please add ' + m.join(', ') + '.' : true;
    },
  },
  {
    n: 'Piece',
    page: 'piece',
    r: () => `<h2>What would you like to create?</h2><p class="lead">Choose the type of piece. Everything after this is shaped to it.</p>
  <div class="grid">${TYPES.map(([v, l, d]) => card('type', v, l, d, P(v, { style: (STYLES[v] || [[]])[0][0], count: 1, setting: 'prong4', halo: false, side: 'none', shank: '', chain: '' }))).join('')}</div>`,
    ok: () => (S.type ? true : 'Choose a piece to continue.'),
  },
  {
    n: 'Style',
    page: 'style',
    r: () => `<h2>Pick a style for your ${esc(lab('type', S.type).toLowerCase())}</h2><p class="lead">These are the styles most loved in jewelry design libraries such as CGTrader. You will fine-tune every detail next.</p>
  <div class="grid">${(STYLES[S.type] || []).map(([v, l, d]) => card('style', v, l, d, P(S.type, { style: v }))).join('')}</div>${cgLink()}`,
    ok: () => (S.style ? true : 'Choose a style to continue.'),
  },
  {
    n: 'Main stone',
    page: 'main-stone',
    skip: () => noStone(S), // pure metal styles carry no stones
    r: () => {
      const st = S.main.stone,
        dia = ['diamond', 'lab', 'moissanite'].includes(st);
      return `<h2>Your main stone</h2><p class="lead">${PG().mainLead}</p>
  ${sec('Stone type')}<div class="grid sm">${STONES.map(([v, l]) => card('main.stone', v, l, '', svg(v === 'none' ? `<circle cx="60" cy="60" r="26" fill="${MET.silver[0]}" stroke="${MET.silver[1]}"/>` : gem(v === 'pearl' ? 'round' : 'round', 60, 60, 28, GEMC[v])))).join('')}</div>
  ${
    st && st !== 'none'
      ? `${sec('Cut / shape')}<div class="grid sm">${CUTS.map(([v, l, d]) => card('main.cut', v, l, d, svg(gem(v, 60, 60, 30, GEMC[st] || GEMC.diamond)))).join('')}</div>
  ${sec('Size', 'carat · millimetres for a round stone')}<div class="chips">${CARATS.map(([c, m]) => chip('main.carat', c, c + ' ct', m + ' mm')).join('')}</div>
  ${pgCounts().length > 1 ? sec(PG().countTitle || 'How many main stones') + '<div class="grid sm">' : '<div hidden>'}${pgCounts()
    .map(([v, l, d]) =>
      card(
        'main.count',
        v,
        l,
        d,
        svg(
          head(
            60,
            60,
            16,
            Object.assign(cur(), { count: +v, setting: 'prong4', halo: false, metal: 'silver' }),
            MET.silver,
          ),
        ),
      ),
    )
    .join('')}</div>
  ${dia ? `${sec('Colour grade')}<div class="chips">${COLS.map(([v, l, d]) => chip('main.color', v, l, d)).join('')}</div>${sec('Clarity grade')}<div class="chips">${CLAR.map(([v, l, d]) => chip('main.clarity', v, l, d)).join('')}</div>` : ''}
  ${tip(st === 'moissanite' ? 'Moissanite has more fire than diamond at a fraction of the cost, and is hard enough for daily wear.' : st === 'cz' ? 'Zircon (CZ) gives a bright diamond look at the friendliest price, ideal for fashion pieces.' : 'Sizes for fancy shapes are given as the round equivalent. A 1 ct oval or pear looks larger face-up than a 1 ct round.')}`
      : ''
  }`;
    },
    ok: () => {
      const m = S.main;
      if (!m.stone) return 'Choose a stone type.';
      if (m.stone === 'none') return true;
      if (!m.cut) return 'Choose a cut.';
      if (!m.carat) return 'Choose a size.';
      if (!m.count && pgCounts().length > 1) return 'Choose how many main stones.';
      return true;
    },
  },
  {
    n: 'Side stones',
    page: 'side-stones',
    skip: () => !hasSide(),
    r: () => {
      const sh = S.side.shape;
      return `<h2>Side stones</h2><p class="lead">${PG().sideLead}</p>
  ${sec('Shape')}<div class="grid sm">${SIDES.map(([v, l]) => card('side.shape', v, l, '', svg(v === 'none' ? `<path d="M40 60h40" stroke="currentColor" opacity=".4" stroke-width="3"/>` : [0, 1, 2].map((i) => gem(v, 36 + i * 24, 60, v === 'baguette' || v === 'tapered' ? 14 : 11, GEMC.diamond)).join('')))).join('')}</div>
  ${
    sh && sh !== 'none'
      ? `${sec('Size of each side stone')}<div class="chips">${SMM.map((v) => chip('side.size', v, v + ' mm')).join('')}</div>
  ${sec('Where they go')}<div class="grid sm">${pgPlaces()
    .map(([v, l]) => card('side.place', v, l, '', placeIcon(v)))
    .join('')}</div>
  ${sec('Side stone material')}<div class="chips">${SMAT.map(([v, l]) => chip('side.mat', v, l)).join('')}</div>
  <label class="f" style="max-width:260px;margin-top:14px">Number of side stones<span>Leave empty and GemJam will suggest${sideCap(S) ? ` · up to ${sideCap(S)} fit` : ''}</span><input data-s="count" type="number" min="1" max="${sideCap(S) || 300}" inputmode="numeric" value="${esc(S.side.count || '')}"></label>
  ${tip('Small round melee of 1.0 to 1.5 mm gives a continuous sparkle; baguettes give a clean, architectural line.')}`
      : ''
  }`;
    },
    ok: () => {
      const s = S.side;
      if (!s.shape) return 'Choose a side stone shape, or “No side stones”.';
      if (s.shape === 'none') return true;
      if (!s.size) return 'Choose a side stone size.';
      if (!s.place) return 'Choose where the side stones go.';
      const cap = sideCap(S);
      if (cap && +s.count > cap) return `Only ${cap} side stones fit there. Please enter ${cap} or fewer.`;
      return true;
    },
  },
  {
    n: 'Setting',
    page: 'setting',
    // nothing to set when there is no main stone and no side stones
    skip: () => (S.main.stone === 'none' || noStone(S)) && !sideOn(S),
    r: () => {
      const none = S.main.stone === 'none';
      const side = S.side.shape && S.side.shape !== 'none';
      return `<h2>Stone settings</h2><p class="lead">The setting is how the metal holds each stone. It changes the look, the sparkle and how secure the stone is.</p>
  ${
    none
      ? '<p class="tip">Your piece has no main stone, so no main setting is needed.</p>'
      : `${sec('Main stone setting', 'all universal settings')}<div class="grid sm">${pgSets()
          .map(([v, l, d]) => card('setting.main', v, l, d, setIcon(v)))
          .join('')}</div>`
  }
  ${
    side
      ? `${sec('Side stone setting')}<div class="grid sm">${pgSets(true)
          .map(([v, l, d]) => card('setting.side', v, l, d, setIcon(v)))
          .join('')}</div>`
      : ''
  }
  ${tip('Prongs let the most light in; a bezel is the safest for an active life; pavé and micro-pavé cover the metal in sparkle.')}`;
    },
    ok: () => {
      if (S.main.stone !== 'none' && !S.setting.main) return 'Choose a setting for the main stone.';
      if (S.side.shape && S.side.shape !== 'none' && !S.setting.side) return 'Choose a setting for the side stones.';
      return true;
    },
  },
  {
    n: 'Parts',
    page: 'parts',
    r: () => {
      const g = partGroups();
      const k = needsSize();
      const m = MET[S.metal || 'silver'];
      return `<h2>Build the parts</h2><p class="lead">Choose each component of your ${esc(lab('type', S.type).toLowerCase())}.</p>
  ${k ? sizeBlock(k) : ''}
  ${g.map((gr) => `${sec(gr.t, gr.s || '')}<div class="${gr.chips ? 'chips' : 'grid sm'}">${gr.o.map(([v, l, d]) => (gr.chips ? chip('parts.' + gr.k, v, l, d) : card('parts.' + gr.k, v, l, d, gr.i(v, m), gr.wide ? 'wide' : ''))).join('')}</div>`).join('')}
  ${engraveBlock()}`;
    },
    ok: () => {
      for (const gr of partGroups()) if (!S.parts[gr.k]) return 'Choose: ' + gr.t.toLowerCase() + '.';
      const k = needsSize();
      if (k && !sizeVal(k)) return 'Choose your size, or “Not sure”.';
      const ep = engraveProblem(S);
      if (ep) return ep.charAt(0).toUpperCase() + ep.slice(1) + '.';
      return true;
    },
  },
  {
    n: 'Gold colour',
    page: 'plating',
    r: () => `<h2>Choose your plating colour</h2><p class="lead">Every GemJam piece is made in sterling silver 925 and plated in the gold colour you choose.</p>
  <div class="grid">${METALS.map(([v, l, d]) => card('metal', v, l, d, P(S.type, { metal: v }))).join('')}</div>
  ${tip('White suits cool skin tones and bright white stones; yellow is warm and classic; rose is soft and flatters every skin tone.')}`,
    ok: () => (S.metal ? true : 'Choose a plating colour.'),
  },
  {
    n: 'Confirm',
    page: 'confirm',
    r: () => `<h2>Check and confirm your design</h2><p class="lead">Look through every choice. Tap any step at the top to change something.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:start">
   <div class="opt" style="cursor:default">${svg(piece(S.type))}<b>${esc(lab('type', S.type))} · ${esc(lab('style', S.style))}</b><small>${esc(lab('metal', S.metal))} on sterling silver 925</small></div>
   <div><table style="width:100%;border-collapse:collapse;font-size:15px">${rows()
     .map(
       ([a, b]) =>
         `<tr><td style="color:var(--mute);padding:5px 10px 5px 0;vertical-align:top">${esc(a)}</td><td style="padding:5px 0;font-weight:600">${esc(b)}</td></tr>`,
     )
     .join('')}</table></div>
  </div>
  ${sec('Anything else?')}
  <label class="f">Notes for GemJam<span>Paste a CGTrader or Instagram link of a design you love, or describe any detail</span><textarea data-x="notes">${esc(S.notes || '')}</textarea></label>
  <div id="aiBox" hidden>${sec('AI designer’s description')}<p id="aiOut" class="tip" style="white-space:pre-wrap">Ask the AI designer for a short description of your piece and two ideas to perfect it.</p><button type="button" class="btn alt" id="aiBtn">Describe my design</button></div>
  <label style="display:flex;gap:12px;align-items:flex-start;margin-top:22px;font-weight:600;cursor:pointer"><input type="checkbox" id="conf" ${S.confirm ? 'checked' : ''} style="width:24px;min-height:24px;height:24px;flex:none;margin-top:2px"> I confirm this design in ${esc(lab('metal', S.metal).toLowerCase())} on sterling silver 925, and I would like GemJam to send me the price.</label>
  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:18px"><button type="button" class="btn pink" id="sheetBtn" ${S.confirm ? '' : 'disabled'}>Generate AI product sheet</button><span class="cg" id="sheetHint">${S.confirm ? 'A 3D render with front, side and top views.' : 'Tick the box above to unlock your 3D product sheet.'}</span></div>`,
    ok: () => (S.confirm ? true : 'Please tick the confirmation box.'),
  },
  {
    n: 'Send',
    page: 'send',
    r: () => {
      if (!S.ref) {
        const d = new Date();
        S.ref =
          'GJ-' +
          String(d.getFullYear()).slice(2) +
          String(d.getMonth() + 1).padStart(2, '0') +
          String(d.getDate()).padStart(2, '0') +
          '-' +
          Math.floor(1000 + Math.random() * 9000);
        save();
      }
      const txt = orderText(),
        sub = `GemJam design request ${S.ref} – ${S.client.name || ''}`;
      const mail = `mailto:${GJ.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(txt)}`;
      const wa = GJ.whatsapp ? `https://wa.me/${GJ.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(txt)}` : '';
      return `<h2>Send your design to GemJam</h2><p class="lead">Your request number is <b>${esc(S.ref)}</b>. GemJam will review your design and reply with the price.</p>
  <div id="sendState" class="tip">Sending your design to GemJam…</div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:4px 0 18px"><button type="button" class="btn pink" id="sheetBtn">Generate AI product sheet</button><span class="cg">See your piece in 3D with front, side and top views.</span></div>
  <div id="fallback" hidden>
   <p>If your design did not go through automatically, send it with one tap:</p>
   <div style="display:flex;flex-wrap:wrap;gap:10px;margin:12px 0"><a class="btn" href="${mail}" target="_blank" rel="noopener">Email it to GemJam</a>${wa ? `<a class="btn pink" href="${wa}" target="_blank" rel="noopener">Send on WhatsApp</a>` : ''}<button type="button" class="btn alt" id="copyBtn">Copy my design</button></div>
   <p class="cg">GemJam email: <b>${esc(GJ.email)}</b>${GJ.whatsapp ? ` · WhatsApp: <b>+${esc(GJ.whatsapp.replace(/\D/g, ''))}</b>` : ''}. If the email button does not open your mail app, copy your design and paste it into a new email to this address.</p>
  </div>
  ${sec('Your design summary')}<pre style="white-space:pre-wrap;background:var(--soft);padding:16px;border-radius:12px;font:14px/1.6 Manrope,sans-serif">${esc(txt)}</pre>
  <button type="button" class="btn alt" id="newBtn">Start a new design</button>`;
    },
    ok: () => true,
    last: true,
  },
];

function contacts() {
  const L = [
    ['Email', GJ.email, 'mailto:' + GJ.email, '✉'],
    [
      'WhatsApp',
      GJ.whatsapp ? '+' + GJ.whatsapp.replace(/\D/g, '') : '',
      GJ.whatsapp ? 'https://wa.me/' + GJ.whatsapp.replace(/\D/g, '') : '',
      '',
    ],
    [
      'Instagram',
      GJ.instagram ? GJ.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@').replace(/\/$/, '') : '',
      GJ.instagram,
      '',
    ],
    ['Menu & catalogue', GJ.menu ? 'Open the menu' : '', GJ.menu, ''],
  ];
  const ic = {
    Email:
      '<rect x="24" y="36" width="72" height="48" rx="6" fill="none" stroke="currentColor" stroke-width="4"/><path d="M26 40l34 26 34-26" fill="none" stroke="currentColor" stroke-width="4"/>',
    WhatsApp:
      '<path d="M60 26a32 32 0 0 0-27 49l-5 17 18-5a32 32 0 1 0 14-61Z" fill="none" stroke="#25a35a" stroke-width="5"/><path d="M48 50c2 10 10 18 20 21l5-5-7-4-4 3c-4-2-7-5-9-9l3-4-4-7Z" fill="#25a35a"/>',
    Instagram:
      '<rect x="30" y="30" width="60" height="60" rx="17" fill="none" stroke="#d6408a" stroke-width="5"/><circle cx="60" cy="60" r="14" fill="none" stroke="#d6408a" stroke-width="5"/><circle cx="78" cy="42" r="3.5" fill="#d6408a"/>',
    'Menu & catalogue':
      '<rect x="34" y="24" width="52" height="72" rx="6" fill="none" stroke="currentColor" stroke-width="4"/><path d="M44 42h32M44 54h32M44 66h22" stroke="currentColor" stroke-width="4"/>',
  };
  return L.filter((x) => x[1])
    .map(
      ([l, t, h]) =>
        `<a class="opt" href="${esc(h)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">${svg(ic[l])}<b>${esc(l)}</b><small>${esc(t)}</small></a>`,
    )
    .join('');
}
function placeIcon(v) {
  const m = MET.silver,
    c = GEMC.diamond;
  let s = band(60, 74, 32, 26, 5, m) + gem('round', 60, 40, 11, c);
  const d = (a) => {
    const p = ep(60, 74, 32, 26, a);
    return dot(p[0], p[1], 2, c);
  };
  if (v === 'shoulders') s += [-120, -132, -60, -48].map(d).join('');
  else if (v === 'half') s += [-170, -155, -140, -125, -55, -40, -25, -10].map(d).join('');
  else if (v === 'three')
    for (let a = -200; a <= 20; a += 14) {
      if (Math.abs(a + 90) > 16) s += d(a);
    }
  else if (v === 'full')
    for (let a = 0; a < 360; a += 14) {
      if (Math.abs(a - 270) > 16) s += d(a);
    }
  else if (v === 'halo' || v === 'doublehalo') {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      s += dot(60 + Math.cos(a) * 15, 40 + Math.sin(a) * 15, 2, c);
      if (v === 'doublehalo') s += dot(60 + Math.cos(a) * 19.5, 40 + Math.sin(a) * 19.5, 1.7, c);
    }
  } else if (v === 'hiddenhalo' || v === 'gallery') s += [48, 54, 60, 66, 72].map((x) => dot(x, 54, 1.8, c)).join('');
  else if (v === 'bail')
    return svg(
      chainPath('M20 10Q40 30 56 40M64 40Q80 30 100 10', m) +
        `<rect x="54" y="36" width="12" height="18" rx="5" fill="${m[0]}" stroke="${m[1]}"/>` +
        [40, 45, 50].map((y) => dot(60, y, 1.8, c)).join('') +
        gem('pear', 60, 76, 14, c),
    );
  else if (v === 'front')
    return svg(
      band(60, 62, 34, 28, 6, m) +
        [30, 50, 70, 90, 110, 130, 150]
          .map((a) => {
            const p = ep(60, 62, 34, 28, a);
            return gem('round', p[0], p[1], 5, c);
          })
          .join(''),
    );
  else if (v === 'along')
    return svg(
      chainPath('M10 30Q60 110 110 30', m) +
        [0.25, 0.4, 0.5, 0.6, 0.75]
          .map((t) => {
            const p = qpt([10, 30], [60, 110], [110, 30], t);
            return gem('round', p[0], p[1], 4, c);
          })
          .join(''),
    );
  else if (v === 'suggest')
    s = `<text x="60" y="72" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="42" fill="currentColor">?</text>`;
  return svg(s);
}
function setIcon(v) {
  const m = MET.white,
    c = GEMC.diamond,
    cut = ['vprong'].includes(v) ? 'marquise' : v === 'kite' || v === 'invisible' ? 'princess' : 'round';
  let s = '';
  const side = (body) =>
    svg(
      `<path d="M14 96Q60 112 106 96" fill="none" stroke="${m[1]}" stroke-width="7"/><path d="M14 96Q60 112 106 96" fill="none" stroke="${m[0]}" stroke-width="5"/>` +
        body,
    );
  const prof = (x, y, w) =>
    `<path d="M${x - w} ${y}L${x - w * 0.6} ${y - w * 0.45}H${x + w * 0.6}L${x + w} ${y}L${x} ${y + w * 0.95}Z" fill="${c}" stroke="rgba(30,40,60,.6)"/>`;
  if (v === 'cathedral')
    return side(
      ml('M20 98Q34 70 48 52M100 98Q86 70 72 52', 3.5, m) + ml('M48 34L50 58M72 34L70 58', 2, m) + prof(60, 34, 20),
    );
  if (v === 'basket') return side(ml('M44 40L48 80M76 40L72 80M46 56H74M47 68H73', 2.4, m) + prof(60, 38, 20));
  if (v === 'hiddenhalo')
    return side(
      ml('M46 40L50 80M74 40L70 80', 2.4, m) +
        [44, 52, 60, 68, 76].map((x) => dot(x, 58, 3, c)).join('') +
        prof(60, 38, 20),
    );
  if (v === 'pave' || v === 'micropave') {
    const r = v === 'pave' ? 3.6 : 2.2,
      st = v === 'pave' ? 9 : 6;
    s = `<rect x="10" y="38" width="100" height="44" rx="8" fill="${m[0]}" stroke="${m[1]}"/>`;
    for (let y = 46; y <= 76; y += st)
      for (let x = 17; x <= 104; x += st)
        s += dot(x, y, r, c) + `<circle cx="${x + r}" cy="${y - r}" r=".9" fill="${m[1]}"/>`;
    return svg(s);
  }
  if (v === 'channel') {
    s = `<rect x="8" y="36" width="104" height="8" fill="${m[0]}" stroke="${m[1]}"/><rect x="8" y="76" width="104" height="8" fill="${m[0]}" stroke="${m[1]}"/>`;
    for (let x = 19; x < 110; x += 16) s += gem('princess', x, 60, 7.5, c);
    return svg(s);
  }
  if (v === 'invisible') {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += gem('princess', 38 + i * 22, 38 + j * 22, 11, c);
    return svg(`<rect x="24" y="24" width="72" height="72" fill="${m[0]}" stroke="${m[1]}"/>` + s);
  }
  if (v === 'bar') {
    for (let i = 0; i < 5; i++)
      s +=
        gem('round', 20 + i * 20, 60, 8, c) +
        (i < 4 ? `<rect x="${28 + i * 20}" y="44" width="4" height="32" fill="${m[0]}" stroke="${m[1]}"/>` : '');
    return svg(`<path d="M8 44H112M8 76H112" stroke="${m[1]}" stroke-width="2"/>` + s);
  }
  if (v === 'bead') {
    for (const x of [32, 60, 88]) {
      s += gem('round', x, 60, 9, c);
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        s += `<circle cx="${x + a * 9}" cy="${60 + b * 9}" r="2.4" fill="${m[0]}" stroke="${m[1]}"/>`;
    }
    return svg(`<rect x="12" y="40" width="96" height="40" rx="6" fill="${m[0]}" opacity=".6"/>` + s);
  }
  if (v === 'flush')
    return svg(
      `<circle cx="60" cy="60" r="38" fill="${m[0]}" stroke="${m[1]}" stroke-width="2"/><circle cx="60" cy="60" r="17" fill="none" stroke="${m[1]}" stroke-width="3" opacity=".5"/>` +
        gem('round', 60, 60, 14, c),
    );
  if (v === 'illusion')
    return svg(
      `<path d="M60 22L72 48L98 60L72 72L60 98L48 72L22 60L48 48Z" fill="${m[0]}" stroke="${m[1]}"/><path d="M60 22V98M22 60H98" stroke="${m[1]}" opacity=".4"/>` +
        gem('round', 60, 60, 12, c),
    );
  return svg(
    head(
      60,
      60,
      30,
      {
        cut,
        col: c,
        scol: c,
        setting: v,
        count: v === 'threestone' ? 3 : v === 'toietmoi' ? 2 : v === 'cluster' ? 7 : 1,
        stone: 'diamond',
      },
      m,
    ),
  );
}
function partGroups() {
  const t = S.type,
    G = [],
    c = cur();
  const shank = {
    k: 'shank',
    t: 'Shank (band design)',
    o: SHANK,
    i: (v, m) =>
      svg(piece('ring', Object.assign({}, c, { shank: v, style: 'solitaire', count: 1, halo: false, side: 'none' }))),
  };
  const prof = {
    k: 'profile',
    t: 'Band profile',
    s: 'cross-section',
    o: PROFS,
    i: (v, m) => svg(`<path d="${PROF[v]}" fill="${m[0]}" stroke="${m[1]}" stroke-width="1.5"/>`, '0 0 120 60'),
    wide: true,
  };
  const width = {
    k: 'width',
    t: 'Band width',
    o: WIDTHS.map((w) => [w, w + ' mm']),
    i: (v, m) => widthIcon(+v, m),
    wide: true,
  };
  const chain = { k: 'chain', t: 'Chain type', o: CHAINS, i: (v, m) => chainIcon(v, m), wide: true };
  const clasp = { k: 'clasp', t: 'Clasp', o: CLASPS, i: (v, m) => claspIcon(v, m) };
  const len = { k: 'len', t: 'Chain length', o: LENS, i: (v, m) => lenIcon((+v - 38) * 0.9, m) };
  const fin = { k: 'finish', t: 'Metal finish', o: FIN, i: (v, m) => finIcon(v, m) };
  const back = { k: 'back', t: 'Earring back', o: BACKS, i: (v, m) => backIcon(v, m) };
  const bail = { k: 'bail', t: 'Bail (pendant hanger)', o: BAILS, i: (v, m) => bailIcon(v, m) };
  if (t === 'ring') G.push(shank, prof, width, fin);
  if (t === 'band') G.push(prof, width, fin);
  if (t === 'bracelet' || t === 'anklet') G.push(chain, clasp, fin);
  if (t === 'bangle')
    G.push(
      {
        k: 'open',
        t: 'Opening',
        o: OPEN,
        i: (v, m) =>
          svg(
            v === 'open'
              ? ml('M36 40A31 27 0 1 0 84 40', 6, m)
              : band(60, 62, 34, 28, 6, m) +
                  (v === 'hinged'
                    ? `<rect x="54" y="86" width="12" height="8" fill="${m[0]}" stroke="${m[1]}"/><circle cx="60" cy="34" r="4" fill="${m[1]}"/>`
                    : ''),
          ),
      },
      prof,
      width,
      fin,
    );
  if (t === 'tennis') G.push(clasp, fin);
  if (t === 'pendant') G.push(bail, chain, len, clasp, fin);
  if (t === 'necklace') G.push(chain, len, clasp, fin);
  if (t === 'choker') G.push(Object.assign({}, chain, { o: CHAINS.concat([['rigid', 'Rigid collar']]) }), clasp, fin);
  if (t === 'earrings') G.push(back, fin);
  if (t === 'brooch')
    G.push(
      {
        k: 'pin',
        t: 'Pin type',
        o: PINS,
        i: (v, m) =>
          svg(
            ml('M14 70H106', 2, m) +
              `<circle cx="106" cy="70" r="6" fill="${m[0]}" stroke="${m[1]}"/>` +
              (v === 'convertible'
                ? `<ellipse cx="60" cy="40" rx="6" ry="9" fill="none" stroke="${m[1]}" stroke-width="3"/>`
                : ''),
          ),
      },
      fin,
    );
  if (t === 'cufflinks')
    G.push(
      {
        k: 'cuff',
        t: 'Back fitting',
        o: CUFF,
        i: (v, m) =>
          svg(
            `<rect x="20" y="30" width="30" height="60" rx="5" fill="${m[0]}" stroke="${m[1]}"/>` +
              ml('M50 60H80', 4, m) +
              (v === 'bullet'
                ? `<rect x="78" y="48" width="12" height="24" rx="6" fill="${m[0]}" stroke="${m[1]}"/>`
                : v === 'whale'
                  ? `<path d="M78 60L96 50V70Z" fill="${m[0]}" stroke="${m[1]}"/>`
                  : `<rect x="78" y="40" width="8" height="40" fill="${m[0]}" stroke="${m[1]}"/>`),
          ),
      },
      fin,
    );
  if (t === 'set') G.push(shank, bail, chain, len, back, fin);
  return G;
}
function claspIcon(v, m) {
  const a = {
    lobster: `<path d="M50 30Q78 30 78 62Q78 90 56 90Q38 90 40 64L46 64Q46 82 58 82Q70 82 70 62Q70 40 50 40Z" fill="${m[0]}" stroke="${m[1]}"/>`,
    spring: `<circle cx="60" cy="62" r="22" fill="none" stroke="${m[1]}" stroke-width="6"/><circle cx="60" cy="62" r="22" fill="none" stroke="${m[0]}" stroke-width="4"/><rect x="76" y="44" width="8" height="10" fill="${m[0]}" stroke="${m[1]}"/>`,
    box: `<rect x="58" y="44" width="34" height="32" rx="4" fill="${m[0]}" stroke="${m[1]}"/><path d="M26 54H58V66H26Z" fill="${m[0]}" stroke="${m[1]}"/><path d="M92 50q10 10 0 20" fill="none" stroke="${m[1]}" stroke-width="3"/>`,
    toggle: `<circle cx="42" cy="60" r="20" fill="none" stroke="${m[1]}" stroke-width="7"/><rect x="62" y="56" width="44" height="8" rx="4" fill="${m[0]}" stroke="${m[1]}"/>`,
    magnetic: `<rect x="30" y="46" width="28" height="28" rx="12" fill="${m[0]}" stroke="${m[1]}"/><rect x="62" y="46" width="28" height="28" rx="12" fill="${m[0]}" stroke="${m[1]}"/>`,
    shook: `<path d="M60 30C40 30 40 60 60 60S80 90 60 90" fill="none" stroke="${m[1]}" stroke-width="7"/><path d="M60 30C40 30 40 60 60 60S80 90 60 90" fill="none" stroke="${m[0]}" stroke-width="5"/>`,
  };
  return svg(a[v] || '');
}
function backIcon(v, m) {
  const post = ml('M30 60H64', 2, m) + gem('round', 24, 60, 10, GEMC.diamond);
  const a = {
    push: post + `<path d="M64 42Q80 50 64 60Q80 70 64 78Q96 60 64 42Z" fill="${m[0]}" stroke="${m[1]}"/>`,
    screw:
      post +
      `<rect x="64" y="50" width="16" height="20" rx="3" fill="${m[0]}" stroke="${m[1]}"/>` +
      [54, 58, 62, 66].map((y) => `<path d="M42 ${y - 6}l6 4" stroke="${m[1]}"/>`).join(''),
    lever: ml('M60 24V64Q60 92 82 92Q96 92 96 74Q96 58 80 58', 3, m) + gem('round', 60, 30, 8, GEMC.diamond),
    hook: ml('M60 90Q60 30 76 26Q92 22 92 40', 2.4, m) + gem('pear', 60, 98, 12, GEMC.diamond),
    hinge: band(60, 60, 26, 26, 5, m) + `<rect x="54" y="30" width="12" height="7" fill="${m[1]}"/>`,
    latch: ml('M44 30Q90 40 60 96', 3, m) + ml('M60 96L44 60', 2, m),
  };
  return svg(a[v] || '');
}
function bailIcon(v, m) {
  const g = gem('pear', 60, 86, 18, GEMC.diamond);
  const a = {
    loop: `<ellipse cx="60" cy="52" rx="7" ry="10" fill="none" stroke="${m[1]}" stroke-width="4"/>`,
    hidden: `<path d="M54 50H66V68H54Z" fill="${m[0]}" stroke="${m[1]}" opacity=".7"/>`,
    pinch: `<path d="M50 40Q60 70 60 72Q60 70 70 40" fill="${m[0]}" stroke="${m[1]}"/>`,
    pave:
      `<rect x="53" y="38" width="14" height="28" rx="7" fill="${m[0]}" stroke="${m[1]}"/>` +
      [44, 52, 60].map((y) => dot(60, y, 2.4, GEMC.diamond)).join(''),
    tube: `<rect x="46" y="40" width="28" height="12" rx="6" fill="${m[0]}" stroke="${m[1]}"/><path d="M60 52V66" stroke="${m[1]}" stroke-width="3"/>`,
  };
  return svg(chainPath('M8 46H112', m) + (a[v] || '') + g);
}
function finIcon(v, m) {
  let s = `<rect x="14" y="20" width="92" height="80" rx="12" fill="${m[0]}" stroke="${m[1]}" stroke-width="1.5"/>`;
  if (v === 'polish') s += `<path d="M26 34L60 34L36 70Z" fill="#fff" opacity=".7"/>`;
  if (v === 'brushed')
    for (let y = 26; y < 98; y += 4) s += `<path d="M18 ${y}H102" stroke="${m[1]}" opacity=".35" stroke-width=".8"/>`;
  if (v === 'hammered')
    for (let i = 0; i < 14; i++)
      s += `<circle cx="${24 + (i % 4) * 24 + (i % 8 > 3 ? 12 : 0)}" cy="${32 + Math.floor(i / 4) * 20}" r="8" fill="#fff" opacity=".3" stroke="${m[1]}" stroke-opacity=".3"/>`;
  if (v === 'sand')
    for (let i = 0; i < 160; i++)
      s += `<circle cx="${18 + ((i * 37) % 86)}" cy="${24 + ((i * 53) % 74)}" r=".9" fill="${m[1]}" opacity=".45"/>`;
  if (v === 'milgrain')
    for (let x = 20; x <= 100; x += 5)
      s += `<circle cx="${x}" cy="24" r="1.6" fill="${m[1]}"/><circle cx="${x}" cy="96" r="1.6" fill="${m[1]}"/>`;
  if (v === 'diamondcut')
    for (let x = 20; x <= 96; x += 10)
      s += `<path d="M${x} 60l5-8 5 8-5 8Z" fill="#fff" opacity=".75" stroke="${m[1]}" stroke-width=".5"/>`;
  return svg(s);
}
function sizeVal(k) {
  return k === 'ring'
    ? S.client.ringSize
    : k === 'wrist'
      ? S.client.wrist
      : k === 'neck'
        ? S.client.neck
        : S.client.ankle;
}
function sizeBlock(k) {
  const map = {
    ring: ['ringSize', 'Ring size', RINGS, 'Inner diameter of a ring that fits you'],
    wrist: ['wrist', 'Bracelet size (wrist)', WRISTS, 'Measure around your wrist bone'],
    neck: ['neck', 'Choker size (neck)', NECKS, 'Measure around your neck'],
    ankle: ['ankle', 'Anklet size (ankle)', ANKLES, 'Measure around your ankle bone'],
  }[k];
  return `${sec('Your size', 'Choose “Not sure” and we will help you measure')}<label class="f" style="max-width:420px">${map[1]}<span>${map[3]}</span><select data-c="${map[0]}">${opts(map[2], S.client[map[0]])}</select></label>${k === 'ring' ? tip('No ring sizer at home? Wrap a strip of paper round your finger, mark where it meets, and measure the length in mm. Divide by 3.14 to get the inner diameter and match it to the list.') : ''}`;
}

/* ---------- which steps apply to this piece ---------- */
const skipped = (i) => !!(STEPS[i].skip && STEPS[i].skip());
const visibleSteps = () => STEPS.map((_, i) => i).filter((i) => !skipped(i));
const nextStep = (i) => {
  do i++;
  while (i < STEPS.length - 1 && skipped(i));
  return Math.min(i, STEPS.length - 1);
};
const prevStep = (i) => {
  do i--;
  while (i > 0 && skipped(i));
  return Math.max(i, 0);
};

/* the text box on the Parts step: engraving, or the name / letter / word of the piece */
function engraveBlock() {
  const e = engraveRule(S);
  if (!e.ok) return '';
  const own = e.required;
  const title = own ? 'Your text' : 'Engraving';
  const label = own ? 'Letter, name or word to make' : 'Text to engrave';
  const hint = `Up to ${e.max} characters ${e.where}${own ? '. Needed for this style' : '. Names, dates, initials'}`;
  return `${sec(title, own ? 'needed' : 'optional')}
  <label class="f" style="max-width:420px">${label}<span>${esc(hint)}</span><input data-x="engrave" maxlength="${e.max}" value="${esc(S.engrave || '')}"></label>`;
}
