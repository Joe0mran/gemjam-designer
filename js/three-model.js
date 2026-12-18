/* ---------- 3D product sheet ---------- */
let T3 = null,
  SH = null;
async function loadThree() {
  if (T3) return T3;
  const THREE = await import('three');
  const [oc, re] = await Promise.all([
    import('three/addons/controls/OrbitControls.js'),
    import('three/addons/environments/RoomEnvironment.js'),
  ]);
  T3 = { THREE, OrbitControls: oc.OrbitControls, RoomEnvironment: re.RoomEnvironment };
  return T3;
}
function ringD() {
  const v = S.client.ringSize;
  const u = v && v !== 'unsure' ? +v : 7;
  return 11.63 + 0.8128 * u;
}
function wristCirc() {
  const v = S.client.wrist;
  return (v && v !== 'unsure' ? +v : 16) * 10 + 17;
}
function ankleCirc() {
  const v = S.client.ankle;
  return (v && v !== 'unsure' ? +v : 23) * 10 + 12;
}

function buildModel(THREE) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const PL = { white: 0xe9ecf1, yellow: 0xf6c65a, rose: 0xf2ae94, silver: 0xededed };
  const fin = S.parts.finish;
  const metal = new THREE.MeshPhysicalMaterial({
    color: PL[S.metal] || PL.silver,
    metalness: 1,
    roughness: fin === 'brushed' ? 0.3 : fin === 'sand' ? 0.46 : fin === 'hammered' ? 0.16 : 0.07,
    envMapIntensity: 1.15,
  });
  const GM = {};
  function gemMat(k) {
    if (GM[k]) return GM[k];
    let m;
    if (k === 'pearl')
      m = new THREE.MeshPhysicalMaterial({
        color: 0xf3ece2,
        roughness: 0.22,
        clearcoat: 1,
        sheen: 1,
        sheenColor: new THREE.Color(0xffe1ec),
      });
    else if (k === 'onyx')
      m = new THREE.MeshPhysicalMaterial({ color: 0x0e0e12, roughness: 0.04, clearcoat: 1, flatShading: true });
    else {
      const clear = ['diamond', 'lab', 'moissanite', 'cz'].includes(k),
        c = new THREE.Color(GEMC[k] || '#ffffff');
      m = new THREE.MeshPhysicalMaterial({
        color: clear ? 0xffffff : c,
        metalness: 0,
        roughness: 0,
        transmission: clear ? 0.8 : 1,
        thickness: clear ? 3 : 1.6,
        ior: clear ? 2.42 : 1.76,
        dispersion: clear ? (k === 'moissanite' ? 9 : 5) : 0,
        attenuationColor: clear ? new THREE.Color(0xffffff) : c,
        attenuationDistance: clear ? 60 : 1.1,
        specularIntensity: 1,
        envMapIntensity: clear ? 3.2 : 2.4,
        flatShading: true,
        iridescence: k === 'moissanite' ? 0.35 : 0,
      });
    }
    return (GM[k] = m);
  }
  const mainKey = S.main.stone && S.main.stone !== 'none' ? S.main.stone : 'diamond';
  const sideKey = S.side.mat && S.side.mat !== 'same' ? S.side.mat : mainKey;
  const mmMain = mm();
  const sideMM = +(S.side.size || 1.3);

  /* ---- stone outlines (normalised width 1, counter-clockwise) ---- */
  const OC = {};
  function outline(cut) {
    if (OC[cut]) return OC[cut];
    let P = [];
    const sup = (p, ry, N = 40) => {
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2,
          c = Math.cos(a),
          s = Math.sin(a);
        P.push([0.5 * Math.sign(c) * Math.abs(c) ** (2 / p), ry * Math.sign(s) * Math.abs(s) ** (2 / p)]);
      }
    };
    const poly = (pts, k) => {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i],
          b = pts[(i + 1) % pts.length];
        for (let j = 0; j < k; j++) {
          const t = j / k;
          P.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
      }
    };
    const oct = (w, h, c) =>
      poly(
        [
          [-w + c, -h],
          [w - c, -h],
          [w, -h + c],
          [w, h - c],
          [w - c, h],
          [-w + c, h],
          [-w, h - c],
          [-w, -h + c],
        ],
        2,
      );
    switch (cut) {
      case 'oval':
        sup(2, 0.675, 24);
        break;
      case 'princess':
        poly(
          [
            [-0.5, -0.5],
            [0.5, -0.5],
            [0.5, 0.5],
            [-0.5, 0.5],
          ],
          4,
        );
        break;
      case 'cushion':
        sup(3.4, 0.5, 28);
        break;
      case 'oldmine':
        sup(2.9, 0.52, 28);
        break;
      case 'emerald':
        oct(0.5, 0.7, 0.15);
        break;
      case 'asscher':
        oct(0.5, 0.5, 0.17);
        break;
      case 'radiant':
        oct(0.5, 0.625, 0.11);
        break;
      case 'baguette':
        poly(
          [
            [-0.5, -1.1],
            [0.5, -1.1],
            [0.5, 1.1],
            [-0.5, 1.1],
          ],
          3,
        );
        break;
      case 'tapered':
        poly(
          [
            [-0.32, -1.1],
            [0.32, -1.1],
            [0.5, 1.1],
            [-0.5, 1.1],
          ],
          3,
        );
        break;
      case 'trillion':
        poly(
          [
            [0, 0.58],
            [-0.5, -0.29],
            [0.5, -0.29],
          ],
          5,
        );
        break;
      case 'marquise':
        for (let i = 0; i <= 12; i++) {
          const y = -1 + i / 6;
          P.push([0.5 * (1 - y * y) ** 0.8, y]);
        }
        for (let i = 11; i > 0; i--) {
          const y = -1 + i / 6;
          P.push([-0.5 * (1 - y * y) ** 0.8, y]);
        }
        break;
      case 'pear':
        for (let i = 0; i <= 10; i++) {
          const y = i / 10;
          P.push([0.5 * Math.cos((y * Math.PI) / 2) ** 0.9, y]);
        }
        for (let i = 9; i >= 0; i--) {
          const y = i / 10;
          P.push([-0.5 * Math.cos((y * Math.PI) / 2) ** 0.9, y]);
        }
        for (let i = 1; i < 12; i++) {
          const a = Math.PI + (i / 12) * Math.PI;
          P.push([0.5 * Math.cos(a), 0.5 * Math.sin(a)]);
        }
        break;
      case 'heart':
        for (let i = 0; i < 36; i++) {
          const t = (i / 36) * Math.PI * 2;
          P.push([
            (16 * Math.sin(t) ** 3) / 32,
            (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 32,
          ]);
        }
        break;
      default:
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          P.push([0.5 * Math.cos(a), 0.5 * Math.sin(a)]);
        }
    }
    let mnx = 1e9,
      mxx = -1e9,
      mny = 1e9,
      mxy = -1e9;
    for (const [x, y] of P) {
      mnx = Math.min(mnx, x);
      mxx = Math.max(mxx, x);
      mny = Math.min(mny, y);
      mxy = Math.max(mxy, y);
    }
    const W = mxx - mnx,
      cx = (mnx + mxx) / 2,
      cy = (mny + mxy) / 2;
    P = P.map(([x, y]) => [(x - cx) / W, (y - cy) / W]);
    let ar = 0;
    for (let i = 0; i < P.length; i++) {
      const a = P[i],
        b = P[(i + 1) % P.length];
      ar += a[0] * b[1] - b[0] * a[1];
    }
    if (ar < 0) P.reverse();
    return (OC[cut] = { pts: P, len: (mxy - mny) / W });
  }
  /* faceted stone, table facing +Z, girdle at z=0 */
  function gem(cut, size, key) {
    const o = outline(cut),
      w = o.len > 1 ? size / Math.sqrt(o.len) : size,
      L = w * o.len;
    if (key === 'pearl') {
      const m = new THREE.Mesh(new THREE.SphereGeometry(w / 2, 32, 20), gemMat(key));
      m.position.z = 0;
      return { m, w, L: w, crown: w / 2, pav: w / 2, pts: outline('round').pts };
    }
    const rose = cut === 'rose',
      crown = (rose ? 0.32 : 0.16) * w,
      pav = (rose ? 0.03 : 0.43) * w,
      gir = 0.025 * w,
      ts = rose ? 0.04 : 0.56;
    const g = o.pts.map(([x, y]) => [x * w, y * w]),
      N = g.length,
      pos = [];
    const P = (a) => pos.push(a[0], a[1], a[2]),
      tri = (a, b, c) => {
        P(a);
        P(b);
        P(c);
      };
    const top = [0, 0, crown + gir],
      cul = [0, 0, -pav];
    for (let i = 0; i < N; i++) {
      const a = g[i],
        b = g[(i + 1) % N];
      const Ta = [a[0] * ts, a[1] * ts, crown + gir],
        Tb = [b[0] * ts, b[1] * ts, crown + gir],
        Ga = [a[0], a[1], gir],
        Gb = [b[0], b[1], gir],
        Ha = [a[0], a[1], 0],
        Hb = [b[0], b[1], 0];
      tri(top, Ta, Tb);
      tri(Ga, Gb, Tb);
      tri(Ga, Tb, Ta);
      tri(Ha, Hb, Gb);
      tri(Ha, Gb, Ga);
      tri(Hb, Ha, cul);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return { m: new THREE.Mesh(geo, gemMat(key)), w, L, crown: crown + gir, pav, pts: o.pts };
  }
  const rod = (a, b, r) => {
    const d = b.clone().sub(a),
      L = d.length(),
      m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), metal);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return m;
  };
  const ball = (p, r) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), metal);
    m.position.copy(p);
    return m;
  };
  const tube = (pts, r, closed = false) =>
    new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts, closed, 'catmullrom', 0.5),
        Math.max(32, pts.length * 5),
        r,
        10,
        closed,
      ),
      metal,
    );
  class FC extends THREE.Curve {
    constructor(f) {
      super();
      this.f = f;
    }
    getPoint(t, v = new THREE.Vector3()) {
      return v.copy(this.f(t));
    }
  }
  const ftube = (f, r, n = 260) => new THREE.Mesh(new THREE.TubeGeometry(new FC(f), n, r, 12, true), metal);
  const box = (x, y, z, p, mat = metal) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat);
    if (p) m.position.copy(p);
    return m;
  };
  function offsetPath(pts, w, d) {
    const n = pts.length;
    return pts.map((p, i) => {
      const a = pts[(i - 1 + n) % n],
        b = pts[(i + 1) % n],
        tx = b[0] - a[0],
        ty = b[1] - a[1],
        l = Math.hypot(tx, ty) || 1;
      return [p[0] * w + (ty / l) * d, p[1] * w - (tx / l) * d];
    });
  }
  function resample(path, step) {
    const n = path.length,
      L = [];
    let tot = 0;
    for (let i = 0; i < n; i++) {
      const a = path[i],
        b = path[(i + 1) % n],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      L.push(l);
      tot += l;
    }
    const k = Math.max(8, Math.round(tot / step)),
      out = [];
    let i = 0,
      acc = 0;
    for (let j = 0; j < k; j++) {
      const tg = (j * tot) / k;
      let guard = 0;
      while (acc + L[i] < tg && guard++ < n) {
        acc += L[i];
        i = (i + 1) % n;
      }
      const t = L[i] ? (tg - acc) / L[i] : 0,
        a = path[i],
        b = path[(i + 1) % n];
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return out;
  }
  function roundPoly(P, r) {
    const n = P.length,
      out = [];
    for (let i = 0; i < n; i++) {
      const a = P[(i - 1 + n) % n],
        p = P[i],
        b = P[(i + 1) % n];
      const la = Math.hypot(a[0] - p[0], a[1] - p[1]),
        lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const rr = Math.min(r, la * 0.45, lb * 0.45);
      if (rr < 1e-4) {
        out.push(p);
        continue;
      }
      const s = [p[0] + ((a[0] - p[0]) / la) * rr, p[1] + ((a[1] - p[1]) / la) * rr],
        e = [p[0] + ((b[0] - p[0]) / lb) * rr, p[1] + ((b[1] - p[1]) / lb) * rr];
      for (let k = 0; k <= 4; k++) {
        const t = k / 4,
          u = 1 - t;
        out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]);
      }
    }
    return out;
  }
  /* band made by spinning a cross-section; ring lies in the XY plane, finger along Z */
  function bandMesh(ri, t, w, prof, phiStart = 0, phiLen = Math.PI * 2) {
    const h = w / 2;
    let P = [];
    const N = 20;
    switch (prof) {
      case 'flat':
        P = [
          [ri, -h],
          [ri + t, -h],
          [ri + t, h],
          [ri, h],
        ];
        break;
      case 'dshape':
        P.push([ri, -h]);
        for (let i = 0; i <= N; i++) {
          const a = -Math.PI / 2 + (i / N) * Math.PI;
          P.push([ri + 0.3 * t + 0.7 * t * Math.cos(a), h * Math.sin(a)]);
        }
        P.push([ri, h]);
        break;
      case 'flatcourt':
        P.push([ri + t, -h], [ri + t, h]);
        for (let i = 0; i <= N; i++) {
          const a = h - (i / N) * 2 * h;
          P.push([ri + 0.32 * t * (a / h) ** 2, a]);
        }
        break;
      case 'knife':
        P = [
          [ri, -h],
          [ri + t * 0.45, -h],
          [ri + t * 1.25, 0],
          [ri + t * 0.45, h],
          [ri, h],
        ];
        break;
      case 'concave':
        P.push([ri, -h], [ri + t, -h]);
        for (let i = 1; i < N; i++) {
          const a = -h + (i / N) * 2 * h;
          P.push([ri + t - 0.3 * t * (1 - (a / h) ** 2), a]);
        }
        P.push([ri + t, h], [ri, h]);
        break;
      default:
        for (let i = 0; i < N * 2; i++) {
          const a = (i / (N * 2)) * Math.PI * 2 - Math.PI / 2;
          P.push([ri + t / 2 + (t / 2) * Math.cos(a), h * Math.sin(a)]);
        }
    }
    let ar = 0;
    for (let i = 0; i < P.length; i++) {
      const a = P[i],
        b = P[(i + 1) % P.length];
      ar += a[0] * b[1] - b[0] * a[1];
    }
    if (ar < 0) P.reverse();
    P = roundPoly(P, Math.min(0.25, t * 0.18));
    P.push(P[0]);
    const geo = new THREE.LatheGeometry(
      P.map((p) => new THREE.Vector2(p[0], p[1])),
      160,
      phiStart,
      phiLen,
    );
    geo.rotateX(Math.PI / 2);
    return new THREE.Mesh(geo, metal);
  }
  /* stones set around a circle of radius R (XY plane), measured from the top */
  function bandStones(g, R, size, key, cut, from, to) {
    const st = (size * 1.12) / R;
    for (let a = from; a <= to + 1e-6; a += st) {
      const both = a > 1e-4 && Math.abs(a - Math.PI) > st * 0.4;
      for (const sg of both ? [1, -1] : [1]) {
        const th = Math.PI / 2 + sg * a,
          dir = V(Math.cos(th), Math.sin(th), 0);
        const G = gem(cut, size, key);
        G.m.position.copy(dir).multiplyScalar(R - 0.12);
        G.m.quaternion.setFromUnitVectors(V(0, 0, 1), dir);
        g.add(G.m);
      }
    }
  }
  /* stone head: table facing +Y, seat at y=0 */
  function head(o) {
    const g = new THREE.Group(),
      c = +o.count || 1,
      st = o.setting || 'prong4',
      cut = o.cut || 'round',
      size = o.mm || 6.5;
    if (o.none) {
      g.add(ball(V(0, size * 0.32, 0), size * 0.32));
      return { g, top: size * 0.64, hw: size * 0.32, gy: size * 0.32, pav: 0, w: size * 0.64, L: size * 0.64 };
    }
    let items;
    if (c === 2)
      items = [
        [-size * 0.42, size * 0.26, 0.85, cut],
        [size * 0.42, -size * 0.26, 0.85, cut],
      ];
    else if (c === 3) {
      const a = size * 0.5 + size * 0.31 + 0.3;
      items = [
        [0, 0, 1, cut],
        [-a, 0, 0.62, cut],
        [a, 0, 0.62, cut],
      ];
    } else if (c === 5) {
      const a = size * 0.81 + 0.3,
        b = a + size * 0.52 + 0.3;
      items = [
        [0, 0, 1, cut],
        [-a, 0, 0.62, cut],
        [a, 0, 0.62, cut],
        [-b, 0, 0.42, cut],
        [b, 0, 0.42, cut],
      ];
    } else if (c === 7) {
      items = [[0, 0, 0.5, 'round']];
      for (let i = 0; i < 6; i++) {
        const t = (i * Math.PI) / 3;
        items.push([Math.cos(t) * size * 0.5, Math.sin(t) * size * 0.5, 0.46, 'round']);
      }
    } else items = [[0, 0, 1, cut]];
    let top = 0,
      hw = 0,
      M = null,
      Mgy = 0;
    for (const [x, y, s, ct] of items) {
      const G = gem(ct, size * s, o.key),
        gy = G.pav + 0.45,
        hold = new THREE.Group();
      G.m.rotation.x = -Math.PI / 2;
      G.m.position.y = gy;
      hold.add(G.m);
      hold.position.set(x, 0, -y);
      if (st === 'kite') hold.rotation.y = Math.PI / 4;
      g.add(hold);
      if (!M) {
        M = G;
        Mgy = gy;
      }
      top = Math.max(top, gy + G.crown);
      hw = Math.max(hw, Math.abs(x) + G.w / 2);
      setting(hold, G, gy, c === 7 ? 'prong4' : st);
    }
    const place = o.place || '';
    const halo = c < 7 && (['halo', 'doublehalo'].includes(st) || ['halo', 'doublehalo'].includes(place) || o.halo);
    const hs = o.sideMM || Math.max(1, size * 0.17);
    const ringOf = (d, y, s) => {
      const path = resample(offsetPath(M.pts, M.w, d), s * 1.12);
      g.add(
        tube(
          path.map((p) => V(p[0], y - s * 0.38, -p[1])),
          s * 0.5,
          true,
        ),
      );
      for (const p of path) {
        const H = gem('round', s, o.sideKey || o.key);
        H.m.rotation.x = -Math.PI / 2;
        H.m.position.set(p[0], y - s * 0.1, -p[1]);
        g.add(H.m);
      }
    };
    if (halo) {
      ringOf(hs * 0.6 + 0.3, Mgy + M.crown * -0.1, hs);
      hw = Math.max(hw, M.w / 2 + hs * 1.3);
      if (st === 'doublehalo' || place === 'doublehalo') {
        ringOf(hs * 1.75 + 0.45, Mgy - M.crown * 0.4, hs * 0.92);
        hw += hs;
      }
    }
    if (c < 7 && ['hiddenhalo', 'gallery'].includes(place)) ringOf(-M.w * 0.18 + hs * 0.4, Mgy - M.pav * 0.5, hs * 0.8);
    if (c < 7 && st === 'hiddenhalo' && !['hiddenhalo', 'gallery'].includes(place))
      ringOf(-M.w * 0.18 + hs * 0.4, Mgy - M.pav * 0.5, hs * 0.8);
    return { g, top, hw, gy: Mgy, pav: M.pav, w: M.w, L: M.L };
  }
  function setting(hold, G, gy, st) {
    const P = (px, py, y) => V(px * G.w, y, -py * G.w),
      pr = Math.max(0.32, G.w * 0.06);
    const pick = (a) => {
      const dx = Math.cos((a * Math.PI) / 180),
        dy = Math.sin((a * Math.PI) / 180);
      let best = G.pts[0],
        bd = -1e9;
      for (const p of G.pts) {
        const d = p[0] * dx + p[1] * dy;
        if (d > bd) {
          bd = d;
          best = p;
        }
      }
      return best;
    };
    let A = [];
    if (
      [
        'prong4',
        'cathedral',
        'basket',
        'threestone',
        'toietmoi',
        'cluster',
        'halo',
        'doublehalo',
        'hiddenhalo',
        'pave',
        'micropave',
        'channel',
        'bar',
        'bead',
        'invisible',
      ].includes(st)
    )
      A = [45, 135, 225, 315];
    if (st === 'prong6') A = [30, 90, 150, 210, 270, 330];
    if (st === 'claw') A = [38, 52, 128, 142, 218, 232, 308, 322];
    if (st === 'compass' || st === 'kite') A = [0, 90, 180, 270];
    if (st === 'vprong') A = [90, 270, 0, 180];
    for (const a of A) {
      const p = pick(a),
        t = P(p[0] * 1.03, p[1] * 1.03, gy + G.crown * 0.5),
        b = P(p[0] * 0.42, p[1] * 0.42, 0);
      hold.add(rod(b, t, st === 'vprong' && (a === 90 || a === 270) ? pr * 1.5 : pr), ball(t, pr * 1.15));
    }
    if (A.length) {
      hold.add(
        tube(
          G.pts.map((p) => P(p[0] * 0.55, p[1] * 0.55, gy - G.pav * 0.6)),
          pr * 0.8,
          true,
        ),
      );
      if (st === 'basket')
        hold.add(
          tube(
            G.pts.map((p) => P(p[0] * 0.72, p[1] * 0.72, gy - G.pav * 0.25)),
            pr * 0.7,
            true,
          ),
        );
    }
    if (st === 'bezel' || st === 'halfbezel') {
      const sel = st === 'bezel' ? G.pts : null;
      if (sel) {
        hold.add(
          tube(
            G.pts.map((p) => P(p[0] * 1.04, p[1] * 1.04, gy + 0.12)),
            0.42,
            true,
          ),
          tube(
            G.pts.map((p) => P(p[0] * 0.92, p[1] * 0.92, gy - G.pav * 0.55)),
            0.5,
            true,
          ),
        );
        for (const a of [45, 135, 225, 315]) {
          const p = pick(a);
          hold.add(rod(P(p[0] * 1.0, p[1] * 1.0, gy), P(p[0] * 0.6, p[1] * 0.6, 0), 0.42));
        }
      } else
        for (const sg of [1, -1]) {
          const pts = G.pts.filter((p) => p[0] * sg > 0.16);
          if (pts.length > 2) {
            pts.sort((a, b) => Math.atan2(a[1], a[0] * sg) - Math.atan2(b[1], b[0] * sg));
            hold.add(
              tube(
                pts.map((p) => P(p[0] * 1.04, p[1] * 1.04, gy + 0.1)),
                0.42,
              ),
              rod(P(sg * 0.5, 0, gy), P(sg * 0.3, 0, 0), 0.6),
            );
          }
        }
    }
    if (st === 'flush' || st === 'illusion') {
      const r = G.w * (st === 'illusion' ? 0.95 : 0.8),
        m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.9, 1.3, st === 'illusion' ? 8 : 40), metal);
      m.position.y = gy - 0.45;
      hold.add(m);
    }
    if (st === 'tension')
      for (const sg of [1, -1])
        hold.add(box(1.6, 2.4, Math.max(2.4, G.L * 0.7), V(sg * (G.w / 2 + 0.75), gy - 0.3, 0)));
  }
  function textSolid(txt, wmm, hmm, arabic, dark) {
    const fam = arabic ? '"Noto Naskh Arabic","Amiri","Geeza Pro","Arial",serif' : '"Cormorant Garamond",Georgia,serif',
      font = `${arabic ? 'bold' : 'italic 700'} 400px ${fam}`;
    const cv = document.createElement('canvas'),
      x = cv.getContext('2d');
    x.font = font;
    const mt = x.measureText(txt);
    const l = mt.actualBoundingBoxLeft || 0,
      r = mt.actualBoundingBoxRight || mt.width,
      a = mt.actualBoundingBoxAscent || 300,
      d = mt.actualBoundingBoxDescent || 80,
      pad = 24;
    cv.width = Math.ceil(l + r + pad * 2);
    cv.height = Math.ceil(a + d + pad * 2);
    x.font = font;
    x.fillStyle = '#000';
    x.fillRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#fff';
    x.textBaseline = 'alphabetic';
    x.fillText(txt, pad + l, pad + a);
    const asp = cv.width / cv.height;
    let W = wmm,
      H = wmm / asp;
    if (H > hmm) {
      H = hmm;
      W = hmm * asp;
    }
    const tex = new THREE.CanvasTexture(cv),
      mat = metal.clone();
    mat.alphaMap = tex;
    mat.alphaTest = 0.5;
    mat.side = THREE.DoubleSide;
    if (dark) {
      mat.color.multiplyScalar(0.35);
      mat.roughness = 0.6;
    }
    const g = new THREE.Group(),
      geo = new THREE.PlaneGeometry(W, H);
    for (let k = 0; k < 8; k++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.z = k * 0.17;
      g.add(m);
    }
    return g;
  }
  function wingShape(s) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(-s * 0.6, s * 0.9, -s * 1.5, s * 0.6, -s * 0.9, 0);
    sh.bezierCurveTo(-s * 1.4, -s * 0.5, -s * 0.6, -s * 0.9, 0, 0);
    sh.bezierCurveTo(s * 0.6, -s * 0.9, s * 1.4, -s * 0.5, s * 0.9, 0);
    sh.bezierCurveTo(s * 1.5, s * 0.6, s * 0.6, s * 0.9, 0, 0);
    return sh;
  }
  const flat = (shape, depth) =>
    new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.25,
        bevelSize: 0.25,
        bevelSegments: 2,
        curveSegments: 24,
      }),
      metal,
    );
  const hopts = (x) =>
    Object.assign(
      {
        cut: S.main.cut || 'round',
        mm: mmMain,
        key: mainKey,
        count: +(S.main.count || 1),
        setting: S.setting.main || 'prong4',
        place: S.side.shape && S.side.shape !== 'none' ? S.side.place : '',
        sideMM: S.side.shape && S.side.shape !== 'none' ? sideMM : 0,
        sideKey,
        none: S.main.stone === 'none',
      },
      x || {},
    );
  /* front-facing head (table toward +Z) */
  const fhead = (x) => {
    const H = head(hopts(x));
    H.g.rotation.x = Math.PI / 2;
    return H;
  };

  function ring() {
    const g = new THREE.Group(),
      ri = ringD() / 2,
      t = 1.7,
      w = +(S.parts.width || 2.5),
      R = ri + t,
      sty = S.style,
      sh = S.parts.shank || 'plain';
    if (sty === 'stacking') {
      for (const z of [-2.4, 0, 2.4]) {
        const b = bandMesh(ri, 1.4, 1.7, 'court');
        b.position.z = z;
        g.add(b);
      }
      bandStones(g, ri + 1.4, 1.5, mainKey, 'round', 0, Math.PI / 2);
      return g;
    }
    if (['split', 'twisted', 'bypass', 'crisscross'].includes(sh)) {
      const f = (k) => (u) => {
        const th = u * Math.PI * 2;
        let z = 0,
          rr = ri + t / 2;
        if (sh === 'split') z = k * 0.34 * w * Math.max(0, Math.sin(th)) ** 2;
        if (sh === 'bypass') z = k * 0.3 * w * Math.sin(th);
        if (sh === 'crisscross') z = k * 0.3 * w * Math.sin(3 * th);
        if (sh === 'twisted') {
          z = k * 0.26 * w * Math.sin(7 * th);
          rr += k * 0.22 * t * Math.cos(7 * th);
        }
        return V(rr * Math.cos(th), rr * Math.sin(th), z);
      };
      g.add(ftube(f(1), t * 0.47), ftube(f(-1), t * 0.47));
    } else g.add(bandMesh(ri, sh === 'knife' ? t * 1.15 : t, w, sh === 'knife' ? 'knife' : S.parts.profile || 'court'));
    if (sty === 'signet') {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 5.6, 2.4, 56), metal);
      p.scale.z = 0.82;
      p.position.y = R + 0.7;
      g.add(p);
      const tx = textSolid((S.engrave || 'GJ').slice(0, 4), 9, 6, /[؀-ۿ]/.test(S.engrave || ''), true);
      tx.rotation.x = -Math.PI / 2;
      tx.position.y = R + 1.97;
      tx.scale.z = 0.12;
      g.add(tx);
      return g;
    }
    const H = head(
      hopts({
        halo: ['halo', 'cocktail', 'vintage'].includes(sty),
        count: sty === 'threestone' ? 3 : sty === 'toietmoi' ? 2 : sty === 'cluster' ? 7 : +(S.main.count || 1),
        mm: mmMain * (sty === 'cocktail' ? 1.2 : 1),
      }),
    );
    H.g.position.y = R - 0.35;
    g.add(H.g);
    if (sh === 'cathedral' || S.setting.main === 'cathedral')
      for (const s of [1, -1])
        g.add(
          tube(
            [
              V(s * R * Math.sin(0.72) * 0.98, R * Math.cos(0.72) * 0.98, 0),
              V(s * (H.hw * 0.95), R + 0.5, 0),
              V(s * H.hw * 0.5, R - 0.35 + H.gy - H.pav * 0.45, 0),
            ],
            0.55,
          ),
        );
    if (sty === 'butterfly')
      for (const s of [1, -1]) {
        const m = flat(wingShape(H.hw * 1.25 + 2), 0.8);
        m.rotation.x = -Math.PI / 2;
        m.position.set(0, R + 0.2, 0);
        m.scale.x = s;
        g.add(m);
      }
    const shp = S.side.shape,
      pl = S.side.place;
    const from = (H.hw + 0.9) / R + (sideMM * 0.6) / R;
    if (shp && shp !== 'none' && ['shoulders', 'half', 'three', 'full'].includes(pl))
      bandStones(
        g,
        R,
        sideMM,
        sideKey,
        ['round', 'princess', 'baguette', 'marquise'].includes(shp) ? shp : 'round',
        from,
        pl === 'shoulders' ? from + 0.55 : pl === 'half' ? Math.PI / 2 : pl === 'three' ? Math.PI * 0.75 : Math.PI,
      );
    else if (sh === 'pave') bandStones(g, R, 1.3, sideKey, 'round', from, Math.PI / 2);
    return g;
  }
  function band() {
    const g = new THREE.Group(),
      ri = ringD() / 2,
      t = 1.8,
      w = +(S.parts.width || 4),
      R = ri + t,
      sty = S.style;
    if (sty === 'couple') {
      const a = bandMesh(ri, t, w, S.parts.profile || 'court');
      a.position.x = -(R + 3);
      const b = bandMesh(ri * 1.12, t, w + 1, S.parts.profile || 'court');
      b.position.x = R * 1.12 + 3;
      g.add(a, b);
      return g;
    }
    g.add(bandMesh(ri, t, w, S.parts.profile || 'court'));
    const sz = Math.min(mmMain, w * 0.8);
    if (S.main.stone !== 'none') {
      if (sty === 'eternity' || S.side.place === 'full')
        bandStones(g, R, sz, mainKey, S.main.cut || 'round', 0, Math.PI);
      else if (sty === 'halfeternity' || S.side.place === 'half')
        bandStones(g, R, sz, mainKey, S.main.cut || 'round', 0, Math.PI / 2);
      else if (sty !== 'plain') {
        const G = gem(S.main.cut || 'round', sz, mainKey);
        G.m.rotation.x = -Math.PI / 2;
        G.m.position.y = R - 0.3;
        g.add(G.m);
      }
    }
    if (sty === 'engraved' || S.engrave) {
      const tx = textSolid(S.engrave || 'forever', Math.min(14, w * 3.6), w * 0.55, /[؀-ۿ]/.test(S.engrave || ''));
      tx.position.set(0, -R - 0.05, 0);
      tx.rotation.x = Math.PI / 2;
      tx.scale.z = 0.3;
      g.add(tx);
    }
    return g;
  }
  function chainLoop(g, R, kind) {
    if (kind === 'tennis') {
      bandStones(g, R, 3, mainKey, 'round', 0, Math.PI);
      g.add(new THREE.Mesh(new THREE.TorusGeometry(R - 1, 0.5, 8, 200), metal));
      return;
    }
    if (['snake', 'herringbone', 'rigid'].includes(kind)) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(R, kind === 'rigid' ? 1.7 : 1.15, 18, 220), metal);
      if (kind === 'herringbone') m.scale.z = 2.2;
      g.add(m);
      return;
    }
    let geo, len;
    if (kind === 'bead') {
      geo = new THREE.SphereGeometry(1.35, 14, 10);
      len = 3.2;
    } else if (kind === 'box') {
      geo = new THREE.TorusGeometry(1.5, 0.45, 4, 4);
      len = 3.9;
    } else if (kind === 'paperclip') {
      geo = new THREE.TorusGeometry(1.4, 0.4, 8, 22);
      geo.scale(2.4, 1, 1);
      len = 7.4;
    } else {
      geo = new THREE.TorusGeometry(1.5, 0.45, 8, 22);
      geo.scale(1.35, 1, 1);
      len = 5;
    }
    if (kind === 'curb' || kind === 'franco') geo.scale(1, 1, 0.55);
    const n = Math.round((2 * Math.PI * R) / (len * 0.74)),
      im = new THREE.InstancedMesh(geo, metal, n),
      Mx = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2,
        X = V(-Math.sin(a), Math.cos(a), 0),
        Rr = V(Math.cos(a), Math.sin(a), 0),
        Z = V(0, 0, 1);
      let Y = i % 2 && kind !== 'bead' && kind !== 'curb' && kind !== 'franco' ? Z.clone() : Rr.clone();
      if (['rope', 'wheat', 'singapore'].includes(kind))
        Y = Rr.clone()
          .multiplyScalar(Math.cos(i * 0.9))
          .add(Z.clone().multiplyScalar(Math.sin(i * 0.9)));
      const Zv = new THREE.Vector3().crossVectors(X, Y).normalize();
      Y = new THREE.Vector3().crossVectors(Zv, X);
      Mx.makeBasis(X, Y, Zv);
      if (kind === 'figaro' && i % 4 === 3) Mx.scale(V(1.7, 1, 1));
      Mx.setPosition(Rr.multiplyScalar(R));
      im.setMatrixAt(i, Mx);
    }
    im.computeBoundingBox && im.computeBoundingBox();
    g.add(im);
  }
  function bracelet(ank) {
    const g = new THREE.Group(),
      R = (ank ? ankleCirc() : wristCirc()) / (2 * Math.PI),
      sty = S.style;
    chainLoop(g, R, S.parts.chain || 'cable');
    if (sty === 'station') {
      for (let i = 0; i < 6; i++) {
        const th = (i / 6) * Math.PI * 2,
          G = gem(S.main.cut || 'round', 3.2, mainKey),
          dir = V(Math.cos(th), Math.sin(th), 0);
        G.m.position.copy(dir.clone().multiplyScalar(R + 1.2));
        G.m.quaternion.setFromUnitVectors(V(0, 0, 1), dir);
        g.add(G.m);
        const cup = new THREE.Mesh(new THREE.TorusGeometry(G.w / 2 + 0.2, 0.35, 8, 24), metal);
        cup.position.copy(G.m.position);
        cup.quaternion.copy(G.m.quaternion);
        g.add(cup);
      }
    }
    if (sty === 'charm' || (ank && sty === 'link')) {
      for (const a of ank && sty === 'link' ? [0] : [-0.5, 0, 0.5]) {
        const G = gem(a === 0 ? 'heart' : 'round', 4.5, mainKey);
        G.m.position.set(Math.sin(a) * (R + 5), -Math.cos(a) * (R + 5), 0);
        g.add(
          G.m,
          rod(
            V(Math.sin(a) * (R + 1), -Math.cos(a) * (R + 1), 0),
            V(Math.sin(a) * (R + 3), -Math.cos(a) * (R + 3), 0),
            0.35,
          ),
        );
      }
    }
    if (sty === 'id') {
      const p = box(22, 1.3, 6, V(0, -R - 0.9, 0));
      g.add(p);
      const tx = textSolid(
        S.engrave || (S.client.name || 'Name').split(' ')[0],
        18,
        4.5,
        /[؀-ۿ]/.test(S.engrave || S.client.name || ''),
      );
      tx.rotation.x = Math.PI / 2;
      tx.position.y = -R - 1.6;
      tx.scale.z = 0.3;
      g.add(tx);
    }
    if (sty === 'evileye') {
      const mk = (r, c, z) => {
        const m = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, 0.8, 40),
          new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, clearcoat: 1 }),
        );
        m.rotation.x = Math.PI / 2;
        m.position.set(0, -R - 6, z);
        return m;
      };
      g.add(
        mk(5.5, 0xffffff, 0),
        mk(3.4, 0x2b56c8, 0.3),
        mk(1.5, 0x111111, 0.6),
        new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.5, 10, 48), metal).translateY(-R - 6),
      );
    }
    const cl = box(6, 2.6, 3, V(0, -R, 0));
    g.add(cl);
    return g;
  }
  function tennis() {
    const g = new THREE.Group(),
      R = wristCirc() / (2 * Math.PI),
      sty = S.style,
      base = Math.min(4, mmMain * 0.6);
    g.add(new THREE.Mesh(new THREE.TorusGeometry(R - 0.6, 0.55, 8, 220), metal));
    const n = Math.round((2 * Math.PI * R) / (base * 1.12));
    for (let i = 0; i < n; i++) {
      const th = (i / n) * Math.PI * 2,
        dir = V(Math.cos(th), Math.sin(th), 0),
        s = sty === 'graduated' ? base * (0.6 + 0.55 * Math.max(0, -Math.sin(th))) : base;
      const G = gem(
        S.main.cut === 'princess' ? 'princess' : 'round',
        s,
        sty === 'colour' && i % 2 ? 'sapphire' : mainKey,
      );
      G.m.position.copy(dir.clone().multiplyScalar(R + 0.3));
      G.m.quaternion.setFromUnitVectors(V(0, 0, 1), dir);
      g.add(G.m);
    }
    g.add(box(7, 3, base + 1, V(0, R + 1.3, 0)));
    return g;
  }
  function bangle() {
    const g = new THREE.Group(),
      ri = (wristCirc() / (2 * Math.PI)) * 0.96,
      t = 2,
      w = +(S.parts.width || 5),
      sty = S.style,
      R = ri + t,
      open = sty === 'open' || S.parts.open === 'open';
    const gap = open ? 0.9 : 0;
    g.add(bandMesh(ri, t, w, S.parts.profile || 'dshape', Math.PI + gap / 2, Math.PI * 2 - gap));
    if (open)
      for (const s of [1, -1]) {
        const H = fhead({ count: 1, halo: false, mm: Math.min(mmMain, 7) });
        const th = Math.PI / 2 + (s * gap) / 2;
        H.g.rotation.set(0, 0, 0);
        H.g.position.set(Math.cos(th) * (R - 0.4), Math.sin(th) * (R - 0.4), 0);
        H.g.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.cos(th), Math.sin(th), 0));
        g.add(H.g);
      }
    if (sty === 'stone') bandStones(g, R, Math.min(3.2, w * 0.7), mainKey, S.main.cut || 'round', 0, Math.PI * 0.42);
    if (sty === 'serpent') {
      const hd = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 16), metal);
      hd.scale.set(1.5, 0.8, 1);
      hd.position.set(0, R + 2, 0);
      g.add(hd);
      for (const s of [1, -1]) {
        const G = gem('round', 1.6, mainKey);
        G.m.rotation.x = -Math.PI / 2;
        G.m.position.set(s * 2, R + 4.6, 1.4);
        g.add(G.m);
      }
    }
    if (sty === 'plain' && S.main.stone !== 'none') {
      const H = head(hopts({ count: 1, halo: false, mm: Math.min(mmMain, 6) }));
      H.g.position.y = R - 0.3;
      g.add(H.g);
    }
    if (S.parts.open === 'hinged') g.add(box(4, 2.8, w + 0.6, V(0, -R + 0.4, 0)));
    return g;
  }
  function bail(g, topY, z) {
    const b = S.parts.bail || 'loop';
    let y = topY;
    if (b === 'hidden') {
      g.add(box(2.2, 5, 1, V(0, topY - 0.8, z - 1.2)));
      y = topY + 1.6;
    } else if (b === 'pinch') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.35, 5, 16), metal);
      m.position.set(0, topY + 2.2, z);
      g.add(m);
      y = topY + 4.7;
    } else if (b === 'pave') {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(1, 3.2, 6, 14), metal);
      m.position.set(0, topY + 2.8, z);
      g.add(m);
      for (const k of [0, 1, 2]) {
        const G = gem('round', 1.1, sideKey);
        G.m.position.set(0, topY + 1.5 + k * 1.3, z + 1);
        g.add(G.m);
      }
      y = topY + 5.6;
    } else if (b === 'tube') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 5.5, 20), metal);
      m.rotation.z = Math.PI / 2;
      m.position.set(0, topY + 1.6, z);
      g.add(m);
      y = topY + 2.4;
    } else {
      const m = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.5, 10, 28), metal);
      m.rotation.y = Math.PI / 2;
      m.position.set(0, topY + 1.9, z);
      g.add(m);
      y = topY + 3.4;
    }
    return y;
  }
  function chainStub(g, y, z, span = 11, rise = 13) {
    for (const s of [1, -1])
      g.add(
        tube(
          [
            V(0, y, z),
            V(s * span * 0.25, y + rise * 0.2, z),
            V(s * span * 0.62, y + rise * 0.6, z),
            V(s * span, y + rise, z),
          ],
          0.42,
        ),
      );
  }
  function pendant(noChain) {
    const g = new THREE.Group(),
      sty = S.style,
      body = new THREE.Group();
    const ar = (t) => /[؀-ۿ]/.test(t);
    if (sty === 'initial') {
      const t = (S.engrave || '').trim().charAt(0) || 'A';
      body.add(textSolid(t, 15, 17, ar(t)));
    } else if (sty === 'name') {
      const t = (S.engrave || (S.client.name || 'Layla').split(' ')[0]).slice(0, 12);
      body.add(textSolid(t, 30, 11, ar(t)));
    } else if (sty === 'calligraphy') {
      const t = S.engrave && ar(S.engrave) ? S.engrave : 'جوهرة';
      body.add(textSolid(t, 30, 13, true));
    } else if (sty === 'evileye') {
      const mk = (r, c, z) => {
        const m = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, 1, 48),
          new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, clearcoat: 1 }),
        );
        m.rotation.x = Math.PI / 2;
        m.position.z = z;
        return m;
      };
      body.add(mk(7, 0xffffff, 0), mk(4.2, 0x2b56c8, 0.35), mk(1.9, 0x111111, 0.7));
      const path = resample(offsetPath(outline('round').pts, 14, 0.95), 1.5);
      body.add(
        tube(
          path.map((p) => V(p[0], p[1], -0.2)),
          0.7,
          true,
        ),
      );
      for (const p of path) {
        const G = gem('round', 1.4, sideKey);
        G.m.position.set(p[0], p[1], 0.5);
        body.add(G.m);
      }
    } else if (sty === 'geometric') {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        pts.push(V(Math.cos(a) * 10, Math.sin(a) * 10, 0));
      }
      for (let i = 0; i < 6; i++) body.add(rod(pts[i], pts[(i + 1) % 6], 0.8), ball(pts[i], 0.8));
      const H = fhead({ count: 1, halo: false, mm: Math.min(mmMain, 7) });
      body.add(H.g);
      for (const a of [90, 270])
        body.add(rod(V(0, a === 90 ? H.L / 2 : -H.L / 2, 0.6), V(0, a === 90 ? 9 : -9, 0), 0.5));
    } else if (sty === 'cross') {
      const s = Math.min(3, mmMain * 0.5);
      body.add(box(s + 1.2, s * 7.3, 1.2, V(0, -s * 1.2, -0.6)), box(s * 5.2, s + 1.2, 1.2, V(0, s * 0.6, -0.6)));
      for (let i = 0; i < 7; i++) {
        const G = gem('round', s, mainKey);
        G.m.position.set(0, s * 2.4 - i * s * 1.12, 0);
        body.add(G.m);
      }
      for (const x of [-2, -1, 1, 2]) {
        const G = gem('round', s, mainKey);
        G.m.position.set(x * s * 1.12, s * 0.6, 0);
        body.add(G.m);
      }
    } else if (sty === 'butterfly') {
      const m = flat(wingShape(9), 1);
      body.add(m);
      for (const [x, y] of [
        [-5, 2.5],
        [5, 2.5],
        [-4.5, -2.5],
        [4.5, -2.5],
      ]) {
        const G = gem('round', 2.2, sideKey);
        G.m.position.set(x, y, 1.3);
        body.add(G.m);
      }
      const G = gem(S.main.cut || 'round', Math.min(mmMain, 4), mainKey);
      G.m.position.set(0, 0, 1.4);
      body.add(G.m);
    } else {
      const H = fhead({
        cut: sty === 'heart' ? 'heart' : S.main.cut || 'round',
        halo: sty === 'halo',
        count: Math.min(3, +(S.main.count || 1)),
      });
      body.add(H.g);
    }
    g.add(body);
    const bb = new THREE.Box3().setFromObject(body);
    const y = bail(
      g,
      bb.max.y - (['initial', 'name', 'calligraphy'].includes(sty) ? 1.4 : 0),
      ((bb.min.z + bb.max.z) / 2) * 0.5,
    );
    if (!noChain) chainStub(g, y, ((bb.min.z + bb.max.z) / 2) * 0.5);
    return g;
  }
  function necklace(ch) {
    const g = new THREE.Group(),
      sty = S.style,
      span = ch ? 96 : 120,
      depth = ch ? 44 : 92;
    const C = (s) => V((s * span) / 2, -depth * Math.cos((s * Math.PI) / 2), 0);
    const pts = [];
    for (let i = 0; i <= 60; i++) pts.push(C(-1 + i / 30));
    g.add(tube(pts, sty === 'collar' ? 1.8 : 0.55));
    const putGem = (s, size, cut = 'round', drop = 0) => {
      const p = C(s);
      const G = gem(cut, size, mainKey);
      G.m.position.set(p.x, p.y - drop, 0.4);
      g.add(G.m);
      if (drop) g.add(rod(p, V(p.x, p.y - drop + size / 2, 0), 0.35));
      const cup = new THREE.Mesh(new THREE.TorusGeometry(G.w / 2 + 0.2, 0.3, 8, 24), metal);
      cup.position.copy(G.m.position);
      g.add(cup);
    };
    if (sty === 'riviera') {
      for (let s = -0.62; s <= 0.621; s += 0.05) putGem(s, 3.2);
    } else if (sty === 'graduated') {
      for (let s = -0.45; s <= 0.451; s += 0.075) putGem(s, 2.4 + 4 * (1 - Math.abs(s) / 0.45));
    } else if (sty === 'station' || sty === 'chain') {
      for (const s of [-0.5, -0.25, 0, 0.25, 0.5]) putGem(s, 3);
    } else if (sty === 'bib') {
      for (let r = 0; r < 3; r++) for (let s = -0.36; s <= 0.361; s += 0.12) putGem(s, 2.6, 'pear', 3 + r * 4.2);
    } else if (sty === 'lariat') {
      const p = C(0);
      g.add(rod(p, V(0, p.y - 22, 0), 0.5));
      const H = fhead({ cut: 'pear', count: 1, halo: false, mm: Math.min(mmMain, 8) });
      H.g.position.set(0, p.y - 26, 0);
      g.add(H.g);
    }
    if (!['riviera', 'graduated', 'station', 'chain', 'bib', 'lariat'].includes(sty)) {
      const H = fhead({ count: sty === 'cluster' ? 7 : +(S.main.count || 1), halo: false });
      const p = C(0);
      const bb = new THREE.Box3().setFromObject(H.g);
      H.g.position.set(0, p.y - bb.max.y - 0.6, 0);
      g.add(H.g);
    }
    g.add(box(5, 2, 2, V(span / 2 - 1, 0, 0)));
    return g;
  }
  function earring() {
    const g = new THREE.Group(),
      sty = S.style;
    if (sty === 'hoops') {
      g.add(new THREE.Mesh(new THREE.TorusGeometry(9, 0.95, 14, 64), metal));
      return g;
    }
    if (sty === 'huggies') {
      g.add(new THREE.Mesh(new THREE.TorusGeometry(5.5, 1.3, 14, 56), metal));
      for (let a = 200; a <= 340; a += 20) {
        const t = (a * Math.PI) / 180,
          G = gem('round', 1.5, mainKey);
        G.m.position.set(Math.cos(t) * 5.5, Math.sin(t) * 5.5, 1.1);
        g.add(G.m);
      }
      return g;
    }
    const post = () => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 10, 10), metal);
      p.rotation.x = Math.PI / 2;
      p.position.z = -5;
      g.add(p);
      const bk = S.parts.back || 'push';
      if (bk === 'push' || bk === 'screw') {
        const b = new THREE.Mesh(
          new THREE.CylinderGeometry(bk === 'screw' ? 2 : 3.2, bk === 'screw' ? 2 : 3.2, 1.6, 24),
          metal,
        );
        b.rotation.x = Math.PI / 2;
        b.position.z = -7.5;
        g.add(b);
      }
    };
    if (sty === 'drops' || sty === 'chandelier' || sty === 'climbers') {
      const top = fhead({ count: 1, halo: false, mm: 3.4, cut: 'round', setting: 'prong4' });
      g.add(top.g);
      post();
      if (sty === 'drops') {
        g.add(rod(V(0, -2, 0), V(0, -8, 0), 0.4));
        const H = fhead({ count: 1, halo: false, cut: 'pear', mm: Math.min(mmMain, 8) });
        H.g.rotation.z = Math.PI;
        const bb = new THREE.Box3().setFromObject(H.g);
        H.g.position.y = -8 - bb.max.y;
        g.add(H.g);
      }
      if (sty === 'chandelier') {
        g.add(box(16, 1, 1, V(0, -6, 0)));
        g.add(rod(V(0, -2, 0), V(0, -6, 0), 0.4));
        for (let i = 0; i < 5; i++) {
          const x = -8 + i * 4,
            len = 4 + Math.abs(2 - i) * -1.2 + 3;
          g.add(rod(V(x, -6, 0), V(x, -6 - len, 0), 0.3));
          const G = gem('pear', 2.6, mainKey);
          G.m.rotation.z = Math.PI;
          G.m.position.set(x, -6 - len - 2, 0);
          g.add(G.m);
        }
      }
      if (sty === 'climbers') {
        for (let i = 1; i < 6; i++) {
          const G = gem('round', 3.4 - i * 0.45, mainKey);
          G.m.position.set(Math.sin(i * 0.45) * 7, i * 4.2, 0);
          g.add(G.m);
        }
        g.add(tube([V(0, 2, -0.6), V(3, 9, -0.6), V(6, 17, -0.6), V(6.8, 22, -0.6)], 0.6));
      }
      return g;
    }
    const H = fhead({ halo: sty === 'halostuds', count: Math.min(+(S.main.count || 1), 2) });
    g.add(H.g);
    post();
    if (S.parts.back === 'hook' || S.parts.back === 'lever') {
      g.children.at(-1).visible = false;
      g.add(tube([V(0, 4, -0.5), V(0, 12, -2), V(0, 14, -6), V(0, 8, -9)], 0.5));
    }
    return g;
  }
  function earrings() {
    const g = new THREE.Group(),
      a = earring(),
      b = earring();
    const bb = new THREE.Box3().setFromObject(a),
      dx = (bb.max.x - bb.min.x) / 2 + 6;
    a.position.x = -dx;
    b.position.x = dx;
    b.scale.x = -1;
    g.add(a, b);
    return g;
  }
  function brooch() {
    const g = new THREE.Group(),
      sty = S.style;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 46, 10), metal);
    pin.rotation.z = Math.PI / 2;
    pin.position.z = -3;
    g.add(pin);
    if (S.parts.pin === 'convertible') bail(g, sty === 'bar' ? 2.5 : 14, -1);
    if (sty === 'bar') {
      const b = box(42, 5, 2, V(0, 0, -1));
      g.add(b);
      for (let i = -2; i <= 2; i++) {
        const G = gem(S.main.cut || 'round', 3.6, mainKey);
        G.m.position.set(i * 7, 0, 0.2);
        g.add(G.m);
      }
      return g;
    }
    if (sty === 'butterfly' || sty === 'bow') {
      const m = flat(wingShape(sty === 'bow' ? 12 : 15), 1.6);
      m.position.z = -1.5;
      if (sty === 'bow') m.scale.y = 0.6;
      g.add(m);
      for (const [x, y] of [
        [-8, 4],
        [8, 4],
        [-7, -4],
        [7, -4],
      ]) {
        const G = gem('round', 3, sideKey);
        G.m.position.set(x, y * (sty === 'bow' ? 0.6 : 1), 0.4);
        g.add(G.m);
      }
      const H = fhead({ count: 1, halo: false, mm: Math.min(mmMain, 6) });
      g.add(H.g);
      return g;
    }
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 1.4, 48), metal);
    disc.rotation.x = Math.PI / 2;
    disc.position.z = -1.6;
    g.add(disc);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2,
        G = gem('pear', 7, sideKey);
      G.m.position.set(Math.cos(a) * 8.5, Math.sin(a) * 8.5, 0);
      G.m.rotation.z = a - Math.PI / 2;
      g.add(G.m);
    }
    const H = fhead({ count: 1, halo: false, mm: Math.min(mmMain, 6.5) });
    g.add(H.g);
    return g;
  }
  function cufflinks() {
    const g = new THREE.Group(),
      sty = S.style;
    for (const s of [-1, 1]) {
      const c = new THREE.Group();
      const face =
        sty === 'round'
          ? (() => {
              const m = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 2, 48), metal);
              m.rotation.x = Math.PI / 2;
              return m;
            })()
          : box(15, 15, 2);
      c.add(face);
      if (sty === 'initial') {
        const t = (S.engrave || S.client.name || 'A').trim().charAt(0) || 'A';
        const tx = textSolid(t, 9, 9, /[؀-ۿ]/.test(t));
        tx.position.z = 1;
        tx.scale.z = 0.5;
        c.add(tx);
      } else {
        const G = gem(S.main.cut || 'round', Math.min(mmMain, 6), mainKey);
        G.m.position.z = 1;
        c.add(G.m);
      }
      c.add(rod(V(0, 0, -1), V(0, 0, -12), 0.9));
      const bk = S.parts.cuff || 'bullet';
      c.add(
        bk === 'bullet'
          ? (() => {
              const m = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, 5, 6, 14), metal);
              m.position.z = -13;
              return m;
            })()
          : box(bk === 'whale' ? 11 : 3, 3, 2, V(0, 0, -13)),
      );
      c.position.x = s * 13;
      g.add(c);
    }
    return g;
  }
  const B = {
    ring,
    band,
    bracelet: () => bracelet(false),
    anklet: () => bracelet(true),
    bangle,
    tennis,
    pendant: () => pendant(false),
    necklace: () => necklace(false),
    choker: () => necklace(true),
    earrings,
    brooch,
    cufflinks,
  };
  if (S.type === 'set') {
    const g = new THREE.Group(),
      r = ring(),
      p = pendant(true),
      e = earrings();
    const fit = (o, x) => {
      const bb = new THREE.Box3().setFromObject(o);
      o.position.x = x - (bb.min.x + bb.max.x) / 2;
      o.position.y -= (bb.min.y + bb.max.y) / 2;
      g.add(o);
      return bb.max.x - bb.min.x;
    };
    const wr = fit(r, 0);
    const wp = new THREE.Box3().setFromObject(p);
    fit(p, -(wr / 2 + 8 + (wp.max.x - wp.min.x) / 2));
    const we = new THREE.Box3().setFromObject(e);
    fit(e, wr / 2 + 8 + (we.max.x - we.min.x) / 2);
    return { g, metal };
  }
  return { g: (B[S.type] || ring)(), metal };
}
