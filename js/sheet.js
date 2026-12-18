/* ---------- sheet UI ---------- */
const VIEWS = [
  { k: 'front', n: 'Front elevation', h: 'x', v: 'y', pos: [0, 0, 1], up: [0, 1, 0] },
  { k: 'side', n: 'Side elevation', h: 'z', v: 'y', pos: [1, 0, 0], up: [0, 1, 0] },
  { k: 'top', n: 'Top view (plan)', h: 'x', v: 'z', pos: [0, 1, 0], up: [0, 0, -1] },
];
function dimsFor(view, size, center, half) {
  const s = 1000 / (2 * half),
    hE = size[view.h],
    vE = size[view.v],
    x0 = 500 - (hE * s) / 2,
    x1 = 500 + (hE * s) / 2,
    y0 = 500 - (vE * s) / 2,
    y1 = 500 + (vE * s) / 2,
    L = [];
  const yd = Math.min(960, y1 + 48),
    xd = Math.min(960, x1 + 48);
  L.push(
    { t: 'line', a: [x0, y1 + 10, x0, yd + 12] },
    { t: 'line', a: [x1, y1 + 10, x1, yd + 12] },
    { t: 'dim', a: [x0, yd, x1, yd], label: hE.toFixed(1) + ' mm' },
  );
  L.push(
    { t: 'line', a: [x1 + 10, y0, xd + 12, y0] },
    { t: 'line', a: [x1 + 10, y1, xd + 12, y1] },
    { t: 'dim', a: [xd, y0, xd, y1], label: vE.toFixed(1) + ' mm', vert: true },
  );
  if (view.k === 'front' && (S.type === 'ring' || S.type === 'band')) {
    const d = ringD(),
      cy = 500 + center.y * s,
      cx = 500 - center.x * s;
    L.push({
      t: 'dim',
      a: [cx - (d / 2) * s, cy, cx + (d / 2) * s, cy],
      label: 'Ø ' + d.toFixed(1) + ' inside',
      inner: true,
    });
  }
  return L;
}
function dimsSVG(L) {
  const arrow = (x, y, ang) => {
    const a = 0.42,
      l = 16;
    return `M${x} ${y}L${x + l * Math.cos(ang + a)} ${y + l * Math.sin(ang + a)}M${x} ${y}L${x + l * Math.cos(ang - a)} ${y + l * Math.sin(ang - a)}`;
  };
  return L.map((d) => {
    const [x1, y1, x2, y2] = d.a;
    if (d.t === 'line') return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#8e2133" stroke-width="1.6" opacity=".55"/>`;
    const ang = Math.atan2(y2 - y1, x2 - x1),
      mx = (x1 + x2) / 2,
      my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1}L${x2} ${y2}${arrow(x1, y1, ang)}${arrow(x2, y2, ang + Math.PI)}" stroke="${d.inner ? '#e2557a' : '#8e2133'}" stroke-width="2.4" fill="none"/><text x="${d.vert ? mx - 14 : mx}" y="${d.vert ? my : my - 14}" font-size="30" font-family="Manrope,sans-serif" font-weight="700" fill="${d.inner ? '#c0365c' : '#8e2133'}" text-anchor="middle" ${d.vert ? `transform="rotate(-90 ${mx - 14} ${my})"` : ''} paint-order="stroke" stroke="#f5f7f7" stroke-width="6">${esc(d.label)}</text>`;
  }).join('');
}
function dimsCanvas(ctx, L, ox, oy, sc) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(sc, sc);
  ctx.lineCap = 'round';
  for (const d of L) {
    const [x1, y1, x2, y2] = d.a;
    ctx.strokeStyle = d.inner ? '#e2557a' : '#8e2133';
    ctx.globalAlpha = d.t === 'line' ? 0.55 : 1;
    ctx.lineWidth = d.t === 'line' ? 1.6 : 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    if (d.t === 'dim') {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      for (const [x, y, g] of [
        [x1, y1, ang],
        [x2, y2, ang + Math.PI],
      ])
        for (const s of [0.42, -0.42]) {
          ctx.moveTo(x, y);
          ctx.lineTo(x + 16 * Math.cos(g + s), y + 16 * Math.sin(g + s));
        }
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (d.t === 'dim') {
      const mx = (x1 + x2) / 2,
        my = (y1 + y2) / 2;
      ctx.save();
      ctx.translate(d.vert ? mx - 14 : mx, d.vert ? my : my - 14);
      if (d.vert) ctx.rotate(-Math.PI / 2);
      ctx.font = '700 30px Manrope,sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#f5f7f7';
      ctx.strokeText(d.label, 0, 0);
      ctx.fillStyle = d.inner ? '#c0365c' : '#8e2133';
      ctx.fillText(d.label, 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}
function autoNotes() {
  const st = lab('style', S.style),
    ty = lab('type', S.type).toLowerCase(),
    me = lab('metal', S.metal).toLowerCase(),
    m = S.main;
  let t = `A ${st.toLowerCase()} ${ty} handmade in sterling silver 925 with ${me}.`;
  if (m.stone && m.stone !== 'none')
    t += ` It is set with ${m.count && m.count !== '1' ? m.count + ' ' : 'a '}${lab('main.cut', m.cut).toLowerCase()} ${lab('main.stone', m.stone).toLowerCase()}${m.count && m.count !== '1' ? 's' : ''} of about ${m.carat} ct (${mm()} mm)${S.setting.main ? ' in a ' + lab('setting.main', S.setting.main).toLowerCase() + ' setting' : ''}.`;
  if (S.side.shape && S.side.shape !== 'none')
    t += ` ${lab('side.shape', S.side.shape)} side stones of ${S.side.size} mm are placed ${lab('side.place', S.side.place).toLowerCase()}.`;
  return t;
}
function sheetHTML() {
  const d = new Date(),
    date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  if (!S.ref) {
    S.ref =
      'GJ-' +
      String(d.getFullYear()).slice(2) +
      String(d.getMonth() + 1).padStart(2, '0') +
      String(d.getDate()).padStart(2, '0') +
      '-' +
      Math.floor(1000 + Math.random() * 9000);
    save();
  }
  return `<div class="tb"><span style="width:62px;height:62px;display:block">${logoSVG('s')}</span>
  <div><small>GemJam · product sheet</small><h2 id="shT">${esc(lab('type', S.type))} · ${esc(lab('style', S.style))}</h2><small>${esc(lab('metal', S.metal))} on sterling silver 925</small></div>
  <div style="text-align:right"><small>Request</small><b>${esc(S.ref)}</b><small>${esc(date)}</small><small>${esc(S.client.name || '')}</small></div></div>
  <div class="r1"><div class="v3d"><canvas id="c3d" aria-label="Rotatable 3D view of the piece"></canvas><b class="vlab">3D view</b><span id="h3d">Building your 3D model…</span></div>
  <div class="spec"><h3>Specification</h3><table>${rows()
    .map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`)
    .join('')}<tr><td>Overall size</td><td id="shSize">…</td></tr></table>
  <h3 style="margin-top:16px">AI designer’s notes</h3><p id="shAI" style="font-size:15px;white-space:pre-wrap;margin:0">${esc(S.ai || autoNotes())}</p></div></div>
  <div class="views">${VIEWS.map((v) => `<figure><div class="vw" id="v-${v.k}">Rendering…</div><figcaption>${v.n}<small>dimensions in mm</small></figcaption></figure>`).join('')}</div>
  <p class="fine">Rendered from the client’s selections. Dimensions are approximate (±0.5 mm) and the final handmade piece may differ slightly. Prices are confirmed by GemJam.</p>`;
}
async function openSheet() {
  const ov = $('#sheet');
  ov.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  $('#paper').innerHTML = sheetHTML();
  $('#shImg').hidden = true;
  $('#shClose').focus();
  let T;
  try {
    T = await loadThree();
  } catch (e) {
    $('#h3d').textContent =
      'The 3D engine could not load on this connection. Please check your internet and try again.';
    VIEWS.forEach((v) => ($('#v-' + v.k).textContent = 'Not available'));
    return;
  }
  if (ov.hidden) return;
  const { THREE, OrbitControls, RoomEnvironment } = T,
    cv = $('#c3d');
  if (SH) closeGL();
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f7f7);
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.035).texture;
  const dl = new THREE.DirectionalLight(0xffffff, 1.4);
  dl.position.set(40, 70, 90);
  const dl2 = new THREE.DirectionalLight(0xffffff, 0.6);
  dl2.position.set(-60, 20, -40);
  scene.add(dl, dl2, new THREE.AmbientLight(0xffffff, 0.25));
  let model;
  try {
    model = buildModel(THREE);
  } catch (e) {
    $('#h3d').textContent = 'This combination could not be modelled in 3D. Your design is still complete.';
    console.error(e);
    return;
  }
  scene.add(model.g);
  const bb = new THREE.Box3().setFromObject(model.g),
    size = bb.getSize(new THREE.Vector3()),
    center = bb.getCenter(new THREE.Vector3()),
    maxE = Math.max(size.x, size.y, size.z);
  $('#shSize').textContent = `${size.x.toFixed(1)} × ${size.y.toFixed(1)} × ${size.z.toFixed(1)} mm (W × H × D)`;
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, maxE * 40);
  const dir = new THREE.Vector3(0.9, 0.65, 1.35).normalize();
  cam.position.copy(center).addScaledVector(dir, (maxE / (2 * Math.tan((14 * Math.PI) / 180))) * 1.25);
  const ctl = new OrbitControls(cam, cv);
  ctl.target.copy(center);
  ctl.enableDamping = true;
  ctl.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  ctl.autoRotateSpeed = 1.6;
  ctl.minDistance = maxE * 0.6;
  ctl.maxDistance = maxE * 8;
  ctl.update();
  const fit = () => {
    const w = cv.clientWidth || 600;
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    r.setSize(w, w, false);
    cam.aspect = 1;
    cam.updateProjectionMatrix();
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(cv.parentElement);
  const shots = {};
  const capture = (camera, px = 1000) => {
    r.setPixelRatio(1);
    r.setSize(px, px, false);
    r.render(scene, camera);
    const u = r.domElement.toDataURL('image/png');
    fit();
    return u;
  };
  for (const v of VIEWS) {
    const half = (Math.max(size[v.h], size[v.v]) / 2) * 1.36 + 0.5,
      oc = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, maxE * 20);
    oc.up.set(...v.up);
    oc.position.copy(center).add(new THREE.Vector3(...v.pos).multiplyScalar(maxE * 5));
    oc.lookAt(center);
    oc.updateProjectionMatrix();
    const u = capture(oc),
      Lf = dimsFor(v, size, center, half);
    shots[v.k] = { u, L: Lf };
    $('#v-' + v.k).innerHTML =
      `<img alt="${esc(v.n)}" src="${u}"><svg viewBox="0 0 1000 1000" aria-hidden="true">${dimsSVG(Lf)}</svg>`;
  }
  $('#h3d').textContent = 'Drag to rotate · pinch or scroll to zoom';
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    ctl.update();
    r.render(scene, cam);
  };
  loop();
  SH = { r, scene, cam, ctl, ro, stop: () => cancelAnimationFrame(raf), shots, capture, model };
  $('#shRot').textContent = ctl.autoRotate ? 'Pause rotation' : 'Rotate';
  sheetAI();
}
function closeGL() {
  if (!SH) return;
  SH.stop();
  SH.ro.disconnect();
  SH.ctl.dispose();
  SH.scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
  });
  SH.r.dispose();
  SH = null;
}
function closeSheet() {
  $('#sheet').hidden = true;
  document.documentElement.style.overflow = '';
  closeGL();
  const b = $('#sheetBtn');
  if (b) b.focus();
}
async function sheetAI() {
  const out = $('#shAI');
  if (!sampleFn || !out || S.aiSheet) return;
  const spec = rows()
    .map(([a, b]) => a + ': ' + b)
    .join('\n');
  let images;
  try {
    const lim = await sampleFn.limits();
    if (lim && lim.images && SH) {
      const u = SH.capture(SH.cam, 768);
      const b = atob(u.split(',')[1]),
        a = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      images = [new Blob([a], { type: 'image/png' })];
    }
  } catch (e) {
    images = undefined;
  }
  try {
    const r = await sampleFn(
      `You are GemJam's jewelry designer writing the notes block of a product sheet. GemJam makes pieces in sterling silver 925 with gold plating.${images ? ' The attached image is the 3D render of the piece.' : ''} Using the specification below, write 3 short sentences describing the finished piece for the client, then one line starting "Care:" with a practical care tip. No prices, no markdown.\n\n${spec}`,
      Object.assign(
        {
          modelTier: 'quick',
          onText: ({ text }) => {
            out.textContent = text;
          },
        },
        images ? { images } : {},
      ),
    );
    S.aiSheet = r.text;
    S.ai = S.ai || r.text;
    out.textContent = r.text;
    save();
  } catch (e) {
    out.textContent = S.ai || autoNotes();
  }
}
async function saveSheet() {
  if (!SH) return;
  const btn = $('#shSave');
  btn.disabled = true;
  btn.textContent = 'Preparing…';
  try {
    const W = 1654,
      H = 2339,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    const img = (u) =>
      new Promise((ok, no) => {
        const i = new Image();
        i.onload = () => ok(i);
        i.onerror = no;
        i.src = u;
      });
    const wrap = (t, X, Y, mw, lh) => {
      const words = String(t).split(/\s+/);
      let line = '',
        y = Y;
      for (const w of words) {
        const tst = line ? line + ' ' + w : w;
        if (x.measureText(tst).width > mw && line) {
          x.fillText(line, X, y);
          line = w;
          y += lh;
        } else line = tst;
      }
      if (line) x.fillText(line, X, y);
      return y + lh;
    };
    x.fillStyle = '#fff';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#8e2133';
    x.fillRect(0, 0, W, 170);
    ['#a52a30', '#b25725', '#dca443', '#efe253', '#14946c', '#21afa5', '#4060aa', '#171c6a', '#7b3a7c'].forEach(
      (c, k) => {
        x.fillStyle = c;
        x.fillRect((k * W) / 9, 170, W / 9 + 1, 10);
      },
    );
    x.fillStyle = '#fff';
    x.font = '600 64px "Cormorant Garamond",Georgia,serif';
    x.fillText('GemJam', 70, 104);
    x.font = '500 26px Manrope,sans-serif';
    x.fillText('Product sheet · sterling silver 925', 72, 145);
    x.textAlign = 'right';
    x.font = '700 30px Manrope,sans-serif';
    x.fillText(S.ref || '', W - 70, 90);
    x.font = '500 24px Manrope,sans-serif';
    x.fillText(
      new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      W - 70,
      130,
    );
    x.textAlign = 'left';
    x.fillStyle = '#141a1c';
    x.font = '600 54px "Cormorant Garamond",Georgia,serif';
    x.fillText(`${lab('type', S.type)} · ${lab('style', S.style)}`, 70, 250);
    x.font = '500 24px Manrope,sans-serif';
    x.fillStyle = '#56615f';
    x.fillText(`Client: ${S.client.name || ''}   ·   ${lab('metal', S.metal)} on sterling silver 925`, 72, 292);
    const p3 = await img(SH.capture(SH.cam, 1000));
    x.fillStyle = '#f5f7f7';
    x.fillRect(70, 320, 900, 900);
    x.drawImage(p3, 70, 320, 900, 900);
    x.strokeStyle = '#d9e3e1';
    x.lineWidth = 2;
    x.strokeRect(70, 320, 900, 900);
    x.fillStyle = '#8e2133';
    x.font = '700 24px Manrope,sans-serif';
    x.fillText('3D view', 90, 355);
    let y = 345;
    x.fillStyle = '#141a1c';
    x.font = '600 36px "Cormorant Garamond",Georgia,serif';
    x.fillText('Specification', 1010, y);
    y += 40;
    const rs = rows().concat([['Overall size', $('#shSize').textContent]]);
    for (const [a, b] of rs) {
      x.font = '500 20px Manrope,sans-serif';
      x.fillStyle = '#56615f';
      x.fillText(a, 1010, y);
      x.fillStyle = '#141a1c';
      x.font = '700 21px Manrope,sans-serif';
      y = wrap(b, 1010, y + 26, 574, 26) + 6;
      if (y > 1200) break;
    }
    let i = 0;
    for (const v of VIEWS) {
      const s = SH.shots[v.k],
        X = 70 + i * 517,
        Y = 1270;
      const im = await img(s.u);
      x.drawImage(im, X, Y, 480, 480);
      dimsCanvas(x, s.L, X, Y, 0.48);
      x.strokeStyle = '#d9e3e1';
      x.strokeRect(X, Y, 480, 480);
      x.fillStyle = '#141a1c';
      x.font = '700 24px Manrope,sans-serif';
      x.fillText(v.n, X, Y + 520);
      i++;
    }
    x.fillStyle = '#141a1c';
    x.font = '600 36px "Cormorant Garamond",Georgia,serif';
    x.fillText('Designer’s notes', 70, 1880);
    x.font = '500 23px Manrope,sans-serif';
    x.fillStyle = '#2a3335';
    let ny = 1922;
    for (const para of String($('#shAI').textContent).split('\n')) ny = wrap(para, 70, ny, 1514, 32);
    x.fillStyle = '#56615f';
    x.font = '500 19px Manrope,sans-serif';
    wrap(
      'Rendered from the client’s selections. Dimensions are approximate (±0.5 mm); the final handmade piece may differ slightly. Prices are confirmed by GemJam · ' +
        GJ.email,
      70,
      H - 80,
      1514,
      26,
    );
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
    const url = URL.createObjectURL(blob);
    const box = $('#shImg');
    box.hidden = false;
    box.innerHTML = `<h3 style="margin:0 0 6px">Your product sheet image</h3><p style="margin:0;color:#56615f">On a phone, press and hold the image to save it. On a computer, right-click it and choose “Save image as”.</p><div id="dlRow" style="margin-top:10px"></div><img alt="GemJam product sheet" src="${url}">`;
    const dl = await dlCap();
    if (dl) {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = 'Download PNG';
      b.onclick = async () => {
        try {
          await dl.save({ filename: `GemJam ${S.ref || 'design'}.png`, data: blob });
          b.textContent = 'Saved';
        } catch (e) {
          b.textContent = 'Download was not completed';
        }
      };
      $('#dlRow').append(b);
    }
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    console.error(e);
  }
  btn.disabled = false;
  btn.textContent = 'Save sheet as image';
}
let dlP = null;
function dlCap() {
  if (!dlP)
    dlP = (async () => {
      try {
        return window.claude && claude.use ? await claude.use('downloads') : null;
      } catch (e) {
        return null;
      }
    })();
  return dlP;
}

/* ---------- sheet wiring ---------- */
document.addEventListener('click', (e) => {
  if (e.target.id === 'sheetBtn' && !e.target.disabled) openSheet();
  if (e.target.id === 'shClose') closeSheet();
  if (e.target.id === 'shSave') saveSheet();
  if (e.target.id === 'shRot' && SH) {
    SH.ctl.autoRotate = !SH.ctl.autoRotate;
    e.target.textContent = SH.ctl.autoRotate ? 'Pause rotation' : 'Rotate';
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet();
});
