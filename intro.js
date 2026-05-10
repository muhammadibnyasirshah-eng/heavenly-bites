/* ═══════════════════════════════════════════════════
   THREE.JS — ULTRA-HIGH QUALITY PARTICLE SYSTEM
   Gold dust · Rose petals · Champagne sparkles
═══════════════════════════════════════════════════ */
(function () {
  const canvas   = document.getElementById('three-canvas');
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    premultipliedAlpha: false,
    powerPreference: 'high-performance',
    precision: 'highp',
    logarithmicDepthBuffer: false
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3)); // Up to 3× for 4K screens
  renderer.setClearColor(0x000000, 0);
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.sortObjects = true;

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(0, 0, 35);

  /* ────────────────────────────────────────────────
     LAYER 1 — Champagne shimmer haze (3 200 pts)
     Slow rising, large coverage, translucent
  ──────────────────────────────────────────────── */
  const SHIMMER = 700;
  const sPos = new Float32Array(SHIMMER * 3);
  const sCol = new Float32Array(SHIMMER * 3);
  const sSiz = new Float32Array(SHIMMER);
  const sVel = [];

  for (let i = 0; i < SHIMMER; i++) {
    sPos[i*3]   = (Math.random() - .5) * 70;
    sPos[i*3+1] = (Math.random() - .5) * 55;
    sPos[i*3+2] = (Math.random() - .5) * 20 - 10;
    sVel.push({ x: (Math.random() - .5) * .022, y: .012 + Math.random() * .038 });
    sSiz[i] = .35 + Math.random() * .7;

    const r = Math.random();
    if (r < .30) {
      // Warm gold
      sCol[i*3] = .90 + Math.random() * .10;
      sCol[i*3+1] = .70 + Math.random() * .18;
      sCol[i*3+2] = .20 + Math.random() * .18;
    } else if (r < .52) {
      // Rose gold / blush
      sCol[i*3] = .85 + Math.random() * .12;
      sCol[i*3+1] = .48 + Math.random() * .22;
      sCol[i*3+2] = .45 + Math.random() * .22;
    } else if (r < .70) {
      // Champagne / ivory
      sCol[i*3] = .95 + Math.random() * .05;
      sCol[i*3+1] = .88 + Math.random() * .10;
      sCol[i*3+2] = .72 + Math.random() * .18;
    } else {
      // Soft white haze
      const g = .08 + Math.random() * .12;
      sCol[i*3] = g * 3.2;
      sCol[i*3+1] = g * 2.4;
      sCol[i*3+2] = g * 1.8;
    }
  }

  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  sGeo.setAttribute('color',    new THREE.BufferAttribute(sCol, 3));
  sGeo.setAttribute('size',     new THREE.BufferAttribute(sSiz, 1));

  scene.add(new THREE.Points(sGeo, new THREE.PointsMaterial({
    vertexColors: true,
    transparent: true,
    opacity: .22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    size: .32,
    sizeAttenuation: true
  })));


  /* ────────────────────────────────────────────────
     LAYER 2 — Gold-dust embers (500 bright motes)
     Fast, vivid, small — like floating gold leaf
  ──────────────────────────────────────────────── */
  const EMBERS = 120;
  const ePos = new Float32Array(EMBERS * 3);
  const eCol = new Float32Array(EMBERS * 3);
  const eVel = [];

  for (let i = 0; i < EMBERS; i++) {
    ePos[i*3]   = (Math.random() - .5) * 48;
    ePos[i*3+1] = Math.random() * 22 - 28;
    ePos[i*3+2] = (Math.random() - .5) * 15 - 5;
    eVel.push({
      x: (Math.random() - .5) * .07,
      y: .06 + Math.random() * .14,
      drift: Math.random() * Math.PI * 2
    });

    // Pure bright gold or bright rose
    if (Math.random() < .6) {
      eCol[i*3] = 1.0; eCol[i*3+1] = .85 + Math.random() * .15; eCol[i*3+2] = .2 + Math.random() * .3;
    } else {
      eCol[i*3] = 1.0; eCol[i*3+1] = .55 + Math.random() * .25; eCol[i*3+2] = .55 + Math.random() * .25;
    }
  }

  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  eGeo.setAttribute('color',    new THREE.BufferAttribute(eCol, 3));
  scene.add(new THREE.Points(eGeo, new THREE.PointsMaterial({
    vertexColors: true,
    size: .28,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  })));


  /* ────────────────────────────────────────────────
     LAYER 3 — Large glowing orbs (80 soft bokeh)
     Huge, very transparent — cinematic light leaks
  ──────────────────────────────────────────────── */
  const ORBS = 25;
  const oPos = new Float32Array(ORBS * 3);
  const oCol = new Float32Array(ORBS * 3);
  const oVel = [];

  for (let i = 0; i < ORBS; i++) {
    oPos[i*3]   = (Math.random() - .5) * 60;
    oPos[i*3+1] = (Math.random() - .5) * 50;
    oPos[i*3+2] = (Math.random() - .5) * 12 - 12;
    oVel.push({ x: (Math.random() - .5) * .008, y: .004 + Math.random() * .012 });

    const r = Math.random();
    if (r < .4) {
      oCol[i*3] = .92; oCol[i*3+1] = .72; oCol[i*3+2] = .28;  // gold glow
    } else if (r < .7) {
      oCol[i*3] = .85; oCol[i*3+1] = .52; oCol[i*3+2] = .58;  // rose glow
    } else {
      oCol[i*3] = .96; oCol[i*3+1] = .90; oCol[i*3+2] = .80;  // ivory glow
    }
  }

  const oGeo = new THREE.BufferGeometry();
  oGeo.setAttribute('position', new THREE.BufferAttribute(oPos, 3));
  oGeo.setAttribute('color',    new THREE.BufferAttribute(oCol, 3));
  scene.add(new THREE.Points(oGeo, new THREE.PointsMaterial({
    vertexColors: true,
    size: 3.8,
    transparent: true,
    opacity: .14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  })));


  /* ────────────────────────────────────────────────
     LAYER 4 — Falling rose petals (120 soft flakes)
     Gentle drift, blush pink
  ──────────────────────────────────────────────── */
  const PETALS = 35;
  const pPos = new Float32Array(PETALS * 3);
  const pCol = new Float32Array(PETALS * 3);
  const pVel = [];

  for (let i = 0; i < PETALS; i++) {
    pPos[i*3]   = (Math.random() - .5) * 65;
    pPos[i*3+1] = Math.random() * 55;
    pPos[i*3+2] = (Math.random() - .5) * 18 - 8;
    pVel.push({
      x: (Math.random() - .5) * .035,
      y: -(.008 + Math.random() * .02),   // falls downward
      spin: (Math.random() - .5) * .04
    });
    // Pink / mauve
    pCol[i*3] = .88 + Math.random() * .10;
    pCol[i*3+1] = .62 + Math.random() * .20;
    pCol[i*3+2] = .72 + Math.random() * .18;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(pCol, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
    vertexColors: true,
    size: .9,
    transparent: true,
    opacity: .50,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  })));


  /* ────────────────────────────────────────────────
     RENDER LOOP
  ──────────────────────────────────────────────── */
  let t = 0;

  function tick() {
    if (!document.getElementById('intro')) return;
    requestAnimationFrame(tick);
    t += 0.010;

    // Layer 1 — shimmer
    for (let i = 0; i < SHIMMER; i++) {
      sPos[i*3]   += sVel[i].x + Math.sin(t * .8 + i * .25) * .010;
      sPos[i*3+1] += sVel[i].y;
      if (sPos[i*3+1] > 30) { sPos[i*3+1] = -30; sPos[i*3] = (Math.random() - .5) * 70; }
    }
    sGeo.attributes.position.needsUpdate = true;

    // Layer 2 — embers
    for (let i = 0; i < EMBERS; i++) {
      ePos[i*3]   += eVel[i].x + Math.sin(t * 1.6 + eVel[i].drift) * .014;
      ePos[i*3+1] += eVel[i].y;
      if (ePos[i*3+1] > 25) { ePos[i*3+1] = -25; ePos[i*3] = (Math.random() - .5) * 48; }
    }
    eGeo.attributes.position.needsUpdate = true;

    // Layer 3 — orbs (very slow)
    for (let i = 0; i < ORBS; i++) {
      oPos[i*3]   += oVel[i].x + Math.sin(t * .3 + i) * .004;
      oPos[i*3+1] += oVel[i].y;
      if (oPos[i*3+1] > 28) { oPos[i*3+1] = -28; oPos[i*3] = (Math.random() - .5) * 60; }
    }
    oGeo.attributes.position.needsUpdate = true;

    // Layer 4 — falling petals
    for (let i = 0; i < PETALS; i++) {
      pPos[i*3]   += pVel[i].x + Math.sin(t * .5 + i * .4) * pVel[i].spin;
      pPos[i*3+1] += pVel[i].y;
      if (pPos[i*3+1] < -30) { pPos[i*3+1] = 30; pPos[i*3] = (Math.random() - .5) * 65; }
    }
    pGeo.attributes.position.needsUpdate = true;

    // Cinematic camera drift
    camera.position.x = Math.sin(t * .18) * 2.5;
    camera.position.y = Math.cos(t * .13) * 1.5;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  tick();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  });
})();


/* ═══════════════════════════════════════════════════
   CSS HONEY / CARAMEL DRIPS — spawned on load
═══════════════════════════════════════════════════ */
(function spawnDrips() {
  const wrap  = document.getElementById('icing-drops');
  const count = 22;

  for (let i = 0; i < count; i++) {
    const d    = document.createElement('div');
    d.className = 'idrop';

    const xPct  = 2 + (i / (count - 1)) * 96 + (Math.random() - .5) * 4;
    const w     = 4  + Math.random() * 8;
    const h     = 55 + Math.random() * 110;
    const dur   = 1.8 + Math.random() * 3.0;
    const delay = Math.random() * 4.5;
    const top   = 5  + Math.random() * 45;

    d.style.cssText = `
      left:${xPct}%;
      width:${w}px;
      height:${h}px;
      animation-duration:${dur}s;
      animation-delay:-${delay}s;
      top:${top}%;
    `;
    wrap.appendChild(d);
  }
})();


/* ═══════════════════════════════════════════════════
   ENTER SITE
═══════════════════════════════════════════════════ */
function enterSite() {
  const intro = document.getElementById('intro');
  intro.style.opacity = '0';
  setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('site').classList.add('show');
  }, 1400);
}
