/* ---------- summary ---------- */
function rows() {
  const r = [],
    m = S.main,
    s = S.side,
    p = S.parts;
  r.push(['Piece', `${lab('type', S.type)}${S.style ? ' · ' + lab('style', S.style) : ''}`]);
  if (m.stone)
    r.push([
      'Main stone',
      m.stone === 'none'
        ? 'No stone'
        : [
            lab('main.stone', m.stone),
            lab('main.cut', m.cut),
            m.carat ? m.carat + ' ct (≈' + mm() + ' mm)' : '',
            m.count ? '× ' + m.count : '',
          ]
            .filter(Boolean)
            .join(', '),
    ]);
  if (m.color || m.clarity)
    r.push([
      'Grade',
      [m.color && 'Colour ' + lab('main.color', m.color), m.clarity && 'Clarity ' + lab('main.clarity', m.clarity)]
        .filter(Boolean)
        .join(', '),
    ]);
  if (s.shape)
    r.push([
      'Side stones',
      s.shape === 'none'
        ? 'None'
        : [
            lab('side.shape', s.shape),
            s.size && s.size + ' mm',
            lab('side.place', s.place),
            s.mat && lab('side.mat', s.mat),
            s.count ? s.count + ' stones' : '',
          ]
            .filter(Boolean)
            .join(', '),
    ]);
  if (S.setting.main) r.push(['Main setting', lab('setting.main', S.setting.main)]);
  if (S.setting.side && s.shape && s.shape !== 'none') r.push(['Side setting', lab('setting.side', S.setting.side)]);
  for (const g of S.type ? partGroups() : [])
    if (p[g.k]) r.push([g.t, g.k === 'width' ? p[g.k] + ' mm' : lab('parts.' + g.k, p[g.k])]);
  const k = needsSize();
  if (k && sizeVal(k)) {
    const v = sizeVal(k);
    r.push([
      'Size',
      v === 'unsure'
        ? 'Not sure – please advise'
        : k === 'ring'
          ? 'US ' + v
          : v + ' cm ' + (k === 'wrist' ? 'wrist' : k === 'neck' ? 'neck' : 'ankle'),
    ]);
  }
  if (S.engrave)
    r.push([
      engraveRule(S).required ? 'Text' : 'Engraving',
      S.engrave + (engraveRule(S).where ? ' (' + engraveRule(S).where + ')' : ''),
    ]);
  if (S.metal) r.push(['Metal', lab('metal', S.metal) + ' on sterling silver 925']);
  return r;
}
function orderText() {
  const c = S.client;
  const sz = (v) => (!v ? '-' : v === 'unsure' ? 'Not sure' : v);
  return `GEMJAM DESIGN REQUEST ${S.ref || ''}

CLIENT
Name: ${c.name || ''}
Mobile: ${c.mobile || ''}
Email: ${c.email || ''}
Instagram: ${c.instagram || '-'}
Address: ${[c.address, c.city, c.country].filter(Boolean).join(', ')}

DESIGN
${rows()
  .map(([a, b]) => a + ': ' + b)
  .join('\n')}
${S.notes ? '\nNOTES\n' + S.notes : ''}
${S.ai ? '\nAI DESCRIPTION\n' + S.ai : ''}
Client confirmed the design: ${S.confirm ? 'Yes' : 'No'}
Please reply to the client with the price.`;
}
