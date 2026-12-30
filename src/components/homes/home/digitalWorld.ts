import * as THREE from 'three';

/**
 * The world behind the hero window: a corridor of real product screens (web)
 * and phones (mobile) that the camera flies through as the visitor scrolls.
 * It is a single canvas, so its memory cost stays flat however close we get.
 */

const SCREENS = [
  'meetntrain/web/explore', 'alsaad-keys/home-dark', 'meetntrain/organizer/dark-home',
  'meetntrain/web/organizers', 'meetntrain/organizer/reports', 'alsaad-keys/product',
  'meetntrain/web/players', 'alsaad-keys/admin-arabic-dark',
];
const HERO_SCREEN = 'meetntrain/web/home';
const optimised = (src: string, width: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
const screenUrl = (name: string) => optimised(`/assets/img/projects/${name}.webp`, 1080);

// The React Native apps, in the order the camera meets them.
const APPS = [
  'kemet/tour', 'city-stores/products', 'news-app/home', 'kemet/place',
  'city-stores/welcome', 'news-app/articles', 'kemet/folklore', 'city-stores/outlet',
];
const HERO_APPS = ['kemet/home', 'news-app/menu'];
const appUrl = (name: string) => optimised(`/assets/img/projects/${name}.webp`, 640);

// Lines of code that fly past behind the screens. Keep each under 46 characters.
const CODE = [
  "import { motion } from 'react-native';",
  'const app = await build(idea);',
  '$ git push origin main',
  'export default function Home() {',
  'SELECT * FROM users WHERE active = 1;',
  "if (access === 'granted') unlock();",
  '$ npm run deploy --prod',
  'return <Screen data={live} />;',
  '0x7F 0xA3 0x1C 0xE9 0x42 0xB8 0x0D',
  "router.push('/checkout');",
  'while (true) { ship(); learn(); }',
  '01101000 01100101 01101100 01101100',
  "socket.on('message', decrypt);",
  'const [user, setUser] = useState(null);',
  '// TODO: change the world',
  '$ ssh dev@server -p 2222',
];
const GLYPHS = ['0', '1', '{ }', '</>', ';', '=>'];
const CODE_TOKENS = /(\/\/.*)|('[^']*')|(\b(?:import|from|const|await|export|default|function|return|if|while|true|null|SELECT|FROM|WHERE)\b|^\$)|(\b(?:0x)?[\dA-F]+\b)|\s+|\w+|./g;
const MONO = 'Consolas, Menlo, "DejaVu Sans Mono", monospace';
const CODE_ROW = 64; // pixels per line in the code texture
const CODE_HEIGHT = 0.46; // world height of a line

const LIME = '#bce70c';
const FLOOR = -4;
const START_Z = 7;
const END_Z = -72;
const FINALE_Z = -87;

const THEMES = {
  dark: { fog: '#14210d', line: '#6f9a2c', body: '#10160c', glow: ['rgba(188,231,12,.62)', 'rgba(255,150,60,.24)'], text: '#ffffff', tint: '#e2e6dc', reflect: 0.14, code: { text: '#dff58a', keyword: LIME, string: '#ff9a4a', number: '#7fe0a8', comment: '#8fa878' } },
  light: { fog: '#dbe3c9', line: '#8ea566', body: '#22291c', glow: ['rgba(255,255,255,1)', 'rgba(255,190,110,.45)'], text: '#171718', tint: '#ffffff', reflect: 0.2, code: { text: '#3c5216', keyword: '#4f7a00', string: '#b4500a', number: '#1c7048', comment: '#6d7d55' } },
};
export type WorldTheme = keyof typeof THEMES;

function canvasOf(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d')! };
}

/** Browser chrome with a screenshot inside, baked into one texture. */
function drawBrowser(image?: HTMLImageElement) {
  const { canvas, ctx } = canvasOf(1024, 688);
  ctx.beginPath();
  ctx.roundRect(3, 3, 1018, 682, 26);
  ctx.fillStyle = '#1b2514';
  ctx.fill();
  ctx.save();
  ctx.clip();
  if (image) ctx.drawImage(image, 0, 48, 1024, 640);
  ctx.restore();
  [LIME, '#5d6a51', '#5d6a51'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(34 + i * 28, 26, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.beginPath();
  ctx.roundRect(3, 3, 1018, 682, 26);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(188,231,12,.6)';
  ctx.stroke();
  return canvas;
}

/** A phone screenshot with rounded corners, cropped above Android's navigation bar. */
function drawApp(image?: HTMLImageElement) {
  const { canvas, ctx } = canvasOf(480, 1000);
  ctx.beginPath();
  ctx.roundRect(0, 0, 480, 1000, 56);
  ctx.clip();
  ctx.fillStyle = '#121b0c';
  ctx.fillRect(0, 0, 480, 1000);
  if (image) ctx.drawImage(image, 0, 0, image.naturalWidth, image.naturalWidth * (1000 / 480), 0, 0, 480, 1000);
  return canvas;
}

export function createDigitalWorld(canvas: HTMLCanvasElement, opts: { ribbon: string; rtl?: boolean; font: string; theme: WorldTheme; lite?: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 140);
  const fog = new THREE.Fog('#000', 10, 62);
  scene.fog = fog;
  const background = new THREE.Color();
  scene.background = background;
  scene.add(new THREE.HemisphereLight('#ffffff', '#4a5c36', 2.4));

  const textures: THREE.Texture[] = [];
  const texture = (source: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(source);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.push(t);
    return t;
  };

  let running = false;
  let disposed = false;
  const tinted: THREE.MeshBasicMaterial[] = [];
  const reflections: THREE.MeshBasicMaterial[] = [];
  const floating: { item: THREE.Object3D; y: number; phase: number; mirror?: THREE.Object3D }[] = [];

  /* ---- web: browser windows ---- */
  const plane = new THREE.PlaneGeometry(1, 1);
  // Uploading a screenshot to the GPU takes a few milliseconds: do one per frame, not all at once.
  const pending: (() => void)[] = [];
  const flush = () => {
    if (disposed) return;
    pending.shift()?.();
    if (pending.length) requestAnimationFrame(flush);
    else if (!running) render();
  };
  /** Starts as an empty device and fills in when the screenshot arrives. */
  const screenMaterial = (url: string, paint: (image?: HTMLImageElement) => HTMLCanvasElement) => {
    const map = texture(paint());
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      pending.push(() => {
        map.image = paint(image);
        map.needsUpdate = true;
        renderer.initTexture(map);
      });
      if (pending.length === 1) requestAnimationFrame(flush);
    };
    image.src = url;
    const material = new THREE.MeshBasicMaterial({ map, transparent: true });
    tinted.push(material);
    return material;
  };
  const browser = (name: string, width: number) => {
    const mesh = new THREE.Mesh(plane, screenMaterial(screenUrl(name), drawBrowser));
    mesh.scale.set(width, width * (688 / 1024), 1);
    return mesh;
  };

  SCREENS.forEach((name, i) => {
    const side = i % 2 ? 1 : -1;
    const mesh = browser(name, 7.4);
    const y = [0.9, 0.2, 1.7, 0.6][i % 4];
    mesh.position.set(side * 6.6, y, -5 - i * 8.4);
    mesh.rotation.y = -side * 0.62;
    scene.add(mesh);

    floating.push({ item: mesh, y, phase: i * 1.3 });
    if (opts.lite) return; // phones skip the floor reflections
    const material = new THREE.MeshBasicMaterial({ map: mesh.material.map, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    reflections.push(material);
    const mirror = new THREE.Mesh(plane, material);
    mirror.scale.copy(mesh.scale).setY(-mesh.scale.y);
    mirror.position.copy(mesh.position).setY(2 * FLOOR - y);
    mirror.rotation.copy(mesh.rotation);
    scene.add(mirror);
    floating[floating.length - 1].mirror = mirror;
  });

  /* ---- mobile: phones ---- */
  const outline = new THREE.Shape();
  const [hw, hh, r] = [0.8, 1.62, 0.22];
  outline.moveTo(-hw + r, -hh).lineTo(hw - r, -hh).absarc(hw - r, -hh + r, r, -Math.PI / 2, 0)
    .lineTo(hw, hh - r).absarc(hw - r, hh - r, r, 0, Math.PI / 2)
    .lineTo(-hw + r, hh).absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI)
    .lineTo(-hw, -hh + r).absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5);
  const bodyGeometry = new THREE.ExtrudeGeometry(outline, { depth: 0.14, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 });
  const bodyMaterial = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.3 });
  const phone = (name: string) => {
    const group = new THREE.Group();
    const face = new THREE.Mesh(plane, screenMaterial(appUrl(name), drawApp));
    face.scale.set(1.5, 3.12, 1);
    face.position.z = 0.185;
    group.add(new THREE.Mesh(bodyGeometry, bodyMaterial), face);
    return group;
  };
  APPS.forEach((name, i) => {
    const side = i % 2 ? -1 : 1;
    const item = phone(name);
    const y = [-0.6, 1.1, 0.2, -1][i % 4];
    item.position.set(side * (3.6 + (i % 3) * 0.5), y, -7.5 - i * 8);
    item.rotation.set(0.06, -side * 0.5, side * 0.1);
    scene.add(item);
    floating.push({ item, y, phase: i * 2.1 });
  });

  /* ---- finale: web and mobile together, the marquee text in orbit ---- */
  const finale = new THREE.Group();
  finale.position.set(0, 0.4, FINALE_Z);
  const main = browser(HERO_SCREEN, 12);
  main.position.y = 0.6;
  finale.add(main);
  [-1, 1].forEach((side) => {
    const item = phone(HERO_APPS[side < 0 ? 0 : 1]);
    item.scale.setScalar(1.55);
    item.position.set(side * 6, -0.5, 2.2);
    item.rotation.set(0, -side * 0.32, -side * 0.05);
    finale.add(item);
    floating.push({ item, y: -0.5, phase: side });
  });

  const ribbonCanvas = canvasOf(4096, 128);
  const ribbonMap = texture(ribbonCanvas.canvas);
  ribbonMap.wrapS = THREE.RepeatWrapping;
  const ringGeometry = new THREE.CylinderGeometry(10.4, 10.4, 1.5, 96, 1, true);
  const ringFront = new THREE.MeshBasicMaterial({ map: ribbonMap, transparent: true, depthWrite: false });
  const ringBack = new THREE.MeshBasicMaterial({ map: ribbonMap, transparent: true, depthWrite: false, side: THREE.BackSide, opacity: 0.22 });
  const ring = new THREE.Group();
  ring.add(new THREE.Mesh(ringGeometry, ringBack), new THREE.Mesh(ringGeometry, ringFront));
  ring.scale.z = 0.45;
  const orbit = new THREE.Group();
  orbit.add(ring);
  orbit.position.y = -1.5;
  orbit.rotation.set(0.5, 0, -0.05);
  finale.add(orbit);
  scene.add(finale);

  const drawRibbon = (color: string) => {
    const { ctx } = ribbonCanvas;
    ctx.clearRect(0, 0, 4096, 128);
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.direction = opts.rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'left';
    ctx.font = `700 104px ${opts.font}`;
    // Fit exactly once around the ring.
    ctx.save();
    ctx.scale(4096 / ctx.measureText(`${opts.ribbon} `).width, 1);
    ctx.fillText(opts.ribbon, 0, 68);
    ctx.restore();
    ribbonMap.needsUpdate = true;
  };

  /* ---- atmosphere: grid, floating symbols, flying code, glow on the horizon ---- */
  const gridMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5 });
  const gridPoints: number[] = [];
  for (let x = -40; x <= 40; x += 2.5) gridPoints.push(x, FLOOR, 12, x, FLOOR, -130);
  for (let z = 12; z >= -130; z -= 2.5) gridPoints.push(-40, FLOOR, z, 40, FLOOR, z);
  const gridGeometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3));
  scene.add(new THREE.LineSegments(gridGeometry, gridMaterial));

  const glyphMaterials: THREE.PointsMaterial[] = [];
  const glyphGeometries = GLYPHS.map((glyph) => {
    const points = new Float32Array((opts.lite ? 30 : 65) * 3);
    for (let i = 0; i < points.length; i += 3) {
      points[i] = (Math.random() - 0.5) * 34;
      points[i + 1] = FLOOR + Math.random() * 15;
      points[i + 2] = 8 - Math.random() * 110;
    }
    const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(points, 3));
    const { canvas: symbol, ctx } = canvasOf(64, 64);
    ctx.direction = 'ltr';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${glyph.length > 1 ? 32 : 48}px ${MONO}`;
    ctx.fillText(glyph, 32, 34);
    const material = new THREE.PointsMaterial({ size: 0.3, map: texture(symbol), transparent: true, opacity: 0.7, depthWrite: false });
    glyphMaterials.push(material);
    const cloud = new THREE.Points(geometry, material);
    cloud.renderOrder = -0.5; // drawn before the screens, so always behind them
    scene.add(cloud);
    return geometry;
  });

  // Every line of code is a row of one texture, and all flying lines are one mesh: a single draw call.
  const codeCanvas = canvasOf(1024, CODE.length * CODE_ROW);
  const codeMap = texture(codeCanvas.canvas);
  codeCanvas.ctx.font = `600 40px ${MONO}`;
  const codeWidths = CODE.map((line) => Math.min(1024, Math.ceil(codeCanvas.ctx.measureText(line).width) + 8));
  const codeCount = opts.lite ? 34 : 64;
  const codePositions = new THREE.BufferAttribute(new Float32Array(codeCount * 12), 3).setUsage(THREE.DynamicDrawUsage);
  const codeUvs = new Float32Array(codeCount * 8);
  const codeIndex: number[] = [];
  const lanes = Array.from({ length: codeCount }, (_, i) => {
    const row = i % CODE.length;
    const width = (codeWidths[row] / CODE_ROW) * CODE_HEIGHT;
    const u = codeWidths[row] / 1024;
    const top = 1 - row / CODE.length;
    const bottom = 1 - (row + 1) / CODE.length;
    codeUvs.set([0, top, u, top, 0, bottom, u, bottom], i * 8);
    codeIndex.push(i * 4, i * 4 + 2, i * 4 + 1, i * 4 + 1, i * 4 + 2, i * 4 + 3);
    // Outside the corridor of screens: overhead, or along either wall.
    const overhead = i % (opts.lite ? 2 : 3) === 0;
    const wall = (opts.lite ? 5 : 8.5) + Math.random() * 7;
    const left = overhead ? (Math.random() - 0.5) * 22 - width / 2 : i % 2 ? wall : -wall - width;
    const y = overhead ? 5 + Math.random() * 6 : FLOOR + 0.6 + Math.random() * 10;
    [left, y, 0, left + width, y, 0, left, y - CODE_HEIGHT, 0, left + width, y - CODE_HEIGHT, 0]
      .forEach((value, k) => { codePositions.array[i * 12 + k] = value; });
    return { z: (i / codeCount) * 110 + Math.random() * 2, speed: 5 + Math.random() * 8 };
  });
  const codeGeometry = new THREE.BufferGeometry()
    .setAttribute('position', codePositions)
    .setAttribute('uv', new THREE.BufferAttribute(codeUvs, 2))
    .setIndex(codeIndex);
  const codeMaterial = new THREE.MeshBasicMaterial({ map: codeMap, transparent: true, depthWrite: false });
  const code = new THREE.Mesh(codeGeometry, codeMaterial);
  code.frustumCulled = false;
  code.renderOrder = -0.5;
  scene.add(code);

  const drawCode = (colors: (typeof THEMES)[WorldTheme]['code']) => {
    const { ctx } = codeCanvas;
    ctx.clearRect(0, 0, 1024, CODE.length * CODE_ROW);
    ctx.font = `600 40px ${MONO}`;
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    CODE.forEach((line, row) => {
      let x = 4;
      for (const [token, comment, string, keyword, number] of line.matchAll(CODE_TOKENS)) {
        ctx.fillStyle = comment ? colors.comment : string ? colors.string : keyword ? colors.keyword : number ? colors.number : colors.text;
        ctx.fillText(token, x, (row + 0.5) * CODE_ROW);
        x += ctx.measureText(token).width;
      }
    });
    codeMap.needsUpdate = true;
  };

  const glow = canvasOf(256, 256);
  const glowMap = texture(glow.canvas);
  // Depth-tested and far away, so it stays behind the phones instead of tinting them.
  const glowMaterial = new THREE.MeshBasicMaterial({ map: glowMap, transparent: true, depthWrite: false, fog: false });
  const halo = new THREE.Mesh(plane, glowMaterial);
  halo.scale.set(150, 90, 1);
  halo.renderOrder = -1;
  scene.add(halo);

  /* ---- state ---- */
  let progress = 0;
  let centre = 0.5;
  let size = { width: 1, height: 1 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let time = 0;
  let last = 0;
  let frame = 0;

  function render() {
    if (disposed) return;
    // Fly fast through the corridor, then settle in front of the finale.
    const travel = 1 - Math.pow(1 - progress, 1.7);
    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    camera.position.set(
      Math.sin(progress * Math.PI * 2) * 0.7 + pointer.sx * 0.9,
      0.3 - pointer.sy * 0.5,
      START_Z + (END_Z - START_Z) * travel,
    );
    camera.rotation.set(-pointer.sy * 0.03, -pointer.sx * 0.05, Math.sin(progress * Math.PI * 2) * -0.03);
    // Keep the vanishing point in the middle of the window while it is small.
    camera.setViewOffset(size.width, size.height, 0, (0.5 - centre) * size.height, size.width, size.height);
    halo.position.set(camera.position.x, 1, camera.position.z - 70);

    floating.forEach(({ item, y, phase, mirror }) => {
      const drift = Math.sin(time * 0.8 + phase) * 0.14;
      item.position.y = y + drift;
      if (mirror) mirror.position.y = 2 * FLOOR - y - drift;
    });
    // The words arrive in reading order.
    ribbonMap.offset.x = time * (opts.rtl ? 0.018 : -0.018);
    lanes.forEach((lane, i) => {
      const z = ((lane.z + time * lane.speed) % 110) - 100; // toward the viewer
      for (let corner = 0; corner < 4; corner++) codePositions.setZ(i * 4 + corner, z);
    });
    codePositions.needsUpdate = true;
    renderer.render(scene, camera);
  }

  const loop = (now: number) => {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    if (opts.lite && now - last < 12) return; // 60 fps is plenty on a 120 Hz phone
    time += Math.min(0.05, (now - last) / 1000);
    last = now;
    render();
  };

  const api = {
    /** `centre` is the window's vertical centre as a fraction of the stage. */
    setProgress(value: number, windowCentre: number) {
      progress = value;
      centre = windowCentre;
      if (!running) render();
    },
    setPointer(x: number, y: number) { pointer.x = x; pointer.y = y; },
    setTheme(name: WorldTheme) {
      const t = THEMES[name];
      background.set(t.fog);
      fog.color.set(t.fog);
      gridMaterial.color.set(t.line);
      glyphMaterials.forEach((m) => m.color.set(name === 'dark' ? '#dff58a' : '#6d8a35'));
      bodyMaterial.color.set(t.body);
      tinted.forEach((m) => m.color.set(t.tint));
      reflections.forEach((m) => { m.opacity = t.reflect; });
      const gradient = glow.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      gradient.addColorStop(0, t.glow[0]);
      gradient.addColorStop(0.45, t.glow[1]);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      glow.ctx.clearRect(0, 0, 256, 256);
      glow.ctx.fillStyle = gradient;
      glow.ctx.fillRect(0, 0, 256, 256);
      glowMap.needsUpdate = true;
      drawRibbon(t.text);
      drawCode(t.code);
      if (!running) render();
    },
    resize(width: number, height: number) {
      size = { width, height };
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 72 : 55;
      camera.updateProjectionMatrix();
      finale.position.y = aspect < 1 ? 0.4 : 1.5;
      finale.scale.setScalar(Math.min(1, aspect < 1 ? aspect * 1.25 : aspect * 0.62));
      if (!running) render();
    },
    setRunning(value: boolean) {
      if (value === running || disposed) return;
      running = value;
      cancelAnimationFrame(frame);
      if (running) { last = performance.now(); frame = requestAnimationFrame(loop); }
    },
    dispose() {
      running = false;
      disposed = true;
      cancelAnimationFrame(frame);
      textures.forEach((t) => t.dispose());
      [plane, bodyGeometry, ringGeometry, gridGeometry, codeGeometry, ...glyphGeometries].forEach((g) => g.dispose());
      [...tinted, ...reflections, bodyMaterial, ringFront, ringBack, gridMaterial, codeMaterial, ...glyphMaterials, glowMaterial].forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
  api.setTheme(opts.theme);
  // Compile shaders and upload everything up front, not in the middle of a scroll.
  renderer.compile(scene, camera);
  textures.forEach((t) => renderer.initTexture(t));
  return api;
}

export type DigitalWorld = ReturnType<typeof createDigitalWorld>;
