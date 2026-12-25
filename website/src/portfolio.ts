/** Theme, the hero egg and constellation, lineage diagrams, and the Analytics Lab. */
function must<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined) throw new Error(`Missing portfolio element: ${what}`);
  return value;
}
const byId = <T extends HTMLElement>(id: string): T => must(document.getElementById(id), id) as T;

type Theme = 'light' | 'dark';
const themeButton = byId<HTMLButtonElement>('tr-theme-toggle');
const themeIcon = byId('tr-theme-icon');
const themeLabel = byId('tr-theme-label');
function applyTheme(theme: Theme, remember = false) {
  document.documentElement.dataset.theme = theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  themeIcon.textContent = next === 'light' ? '☀' : '☾';
  themeLabel.textContent = next === 'light' ? 'Light mode' : 'Dark mode';
  const action = `Switch to ${next} mode`;
  themeButton.setAttribute('aria-label', action);
  themeButton.title = action;
  if (remember) {
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
  }
}
applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeButton.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});

const lineageNotes: Record<string, readonly [string, string]> = {
  transactions: ['Transactional systems', 'Reconcile orders, payments and operational data across sources.'],
  events: ['Customer events', 'Establish reliable tracking for meaningful product and funnel analysis.'],
  models: ['Analytics modeling', 'Turn fragmented source tables into reusable, documented models.'],
  quality: ['Data quality', 'Validate model outputs and reconcile data before it reaches reporting.'],
  metrics: ['Consistent definitions', 'Publish governed, reusable business metrics instead of duplicating logic.'],
  decisions: ['Stakeholder partnership', 'Help Product, Finance and Operations make decisions with confidence.'],
};
const stages = [...document.querySelectorAll<HTMLButtonElement>('button[data-stage]')];
const stageTitle = byId('tr-stage-title');
const stageCopy = byId('tr-stage-copy');
stages.forEach(button => {
  button.addEventListener('click', () => {
    const note = lineageNotes[button.dataset.stage ?? ''];
    if (!note) return;
    stages.forEach(stage => stage.setAttribute('aria-pressed', String(stage === button)));
    stageTitle.textContent = note[0];
    stageCopy.textContent = note[1];
  });
});

/* ===== The egg: tap it (or anywhere in the hero) five times to hatch the chick ===== */
const mascot = byId<HTMLButtonElement>('tr-mascot-trigger');
const hatch = byId('tr-hatch-stage');
const scene = byId('tr-mascot-scene');
const joke = byId('tr-mascot-joke');
const connect = byId<HTMLAnchorElement>('tr-mascot-connect');
const caption = byId('tr-mascot-caption');
const jokes = [
  'Make the numbers agree|One definition per KPI, so every team gets the same answer.',
  'Model messy data|dbt models with clear grains, tests and docs, from raw tables to trusted marts.',
  'Catch bad data early|Tests and reconciliation checks before anything reaches a dashboard.',
  'Make queries cheaper|Partitioning and clustering cut one workload from 188 GB to 13 GB scanned.',
  'Turn questions into metrics|Vague asks become clear KPIs with a definition and an owner.',
  'Ship self-service BI|Governed datasets in Sigma, so teams explore without rebuilding logic.',
  'Automate the reporting|Scheduled, tested datasets instead of manual weekly prep.',
  'Speed up the team with AI|Reusable Claude Code and MCP workflows, with human review built in.',
  'Lead the roadmap|Prioritize, coordinate delivery and mentor engineers through code review.',
  'Hire me for this|Open to Senior Analytics Engineering and analytics-focused data roles.',
];
const note = byId('tr-note');
const replay = byId<HTMLButtonElement>('egg-replay');
const sound = byId<HTMLButtonElement>('egg-sound');
const soundLabel = byId('sound-label');
const tapAudio = byId<HTMLAudioElement>('tap-audio');
const hatchAudio = byId<HTMLAudioElement>('hatch-audio');
const papers = ['mint', 'pink', 'sky', 'lemon', 'peach'];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let clicks = 0;
let soundEnabled = false;

function silence() {
  tapAudio.pause();
  hatchAudio.pause();
}
function playCue(reveal: boolean) {
  if (!soundEnabled) return;
  silence();
  const cue = reveal ? hatchAudio : tapAudio;
  cue.currentTime = 0;
  cue.volume = reveal ? 0.52 : 0.36;
  cue.preservesPitch = false;
  cue.playbackRate = reveal ? 1 : [0.85, 0.97, 1.1, 1.24][Math.max(0, clicks - 1) % 4];
  void cue.play().catch(() => { /* Keep the visual interaction available without audio. */ });
}
sound.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  sound.setAttribute('aria-pressed', String(soundEnabled));
  soundLabel.textContent = soundEnabled ? 'Sound on' : 'Sound off';
  if (soundEnabled) {
    hatchAudio.load();
    playCue(false);
  } else silence();
});

// Each tap adds a sticky note to a stack; each one hangs around, then falls off on its own.
const noteStack = must(note.parentElement, 'note stack');
function restack() {
  const live = [...noteStack.querySelectorAll<HTMLElement>('.egg-note.stacked:not(.dropping)')];
  live.forEach((n, i) => n.style.setProperty('--depth', String(live.length - 1 - i)));
  return live;
}
function dropNote(el: HTMLElement) {
  if (!el.isConnected || el.classList.contains('dropping')) return;
  el.style.setProperty('--fall-x', Math.round((Math.random() - 0.3) * 70) + 'px');
  el.style.setProperty('--fall-r', Math.round(15 + Math.random() * 35) * (Math.random() < 0.5 ? -1 : 1) + 'deg');
  el.classList.add('dropping');
  const done = () => el.remove();
  el.addEventListener('animationend', done, { once: true });
  window.setTimeout(done, motion.matches ? 350 : 2200);
  restack();
}
function showNote(message: string, paper: string, temporary = true) {
  joke.textContent = message.replace('|', ': ');
  noteStack.querySelectorAll<HTMLElement>('.egg-note.stacked[data-sticky]').forEach(el => dropNote(el));
  const el = document.createElement('div');
  el.className = 'egg-note stacked';
  el.dataset.paper = paper;
  el.setAttribute('aria-hidden', 'true');
  el.style.setProperty('--tilt', ((Math.random() * 10) - 5).toFixed(1) + 'deg');
  el.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 34) + 'px');
  const [title, body] = message.split('|');
  const text = document.createElement('p');
  if (body) {
    el.classList.add('card');
    const strong = document.createElement('strong');
    strong.textContent = title;
    const small = document.createElement('span');
    small.textContent = body;
    text.append(strong, small);
  } else text.textContent = message;
  el.append(text);
  if (!temporary) el.dataset.sticky = 'true';
  noteStack.append(el);
  const live = restack();
  if (live.length > 2) dropNote(live[0]);
  if (temporary) window.setTimeout(() => dropNote(el), 5000 + Math.random() * 800);
}

function celebrate() {
  if (motion.matches) return;
  const colors = ['#ffdc88', '#95ead4', '#ffb2a2', '#adcfff', '#fff3cc'];
  for (let i = 0; i < 22; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.backgroundColor = colors[i % colors.length];
    const side = i % 2 ? 1 : -1;
    const x = side * hatch.clientWidth * (0.30 + ((i * 7) % 13) / 50);
    const y = -hatch.clientHeight * (0.12 + ((i * 17) % 19) / 40);
    hatch.append(piece);
    const flight = piece.animate([
      { transform: 'translate(0,0) scale(.4)', opacity: 0 },
      { opacity: 1, offset: .1 },
      { transform: 'translate(' + x * .74 + 'px,' + y + 'px) rotate(' + side * 180 + 'deg)', opacity: 1, offset: .44 },
      { transform: 'translate(' + x + 'px,' + hatch.clientHeight * .45 + 'px) rotate(' + side * 450 + 'deg)', opacity: 0 },
    ], { duration: 760 + (i % 6) * 70, delay: (i % 5) * 24, easing: 'ease-out', fill: 'both' });
    flight.onfinish = () => piece.remove();
  }
}

// The chick dances after hatching: wiggle first, then each tap is the next move; it rests after 6 s.
const chick = document.querySelector<HTMLElement>('#tr-hatch-stage .mascot-pop');
const MOVES = ['wiggle', 'flap', 'spin', 'shuffle'];
let restTimer = 0;
function dance(move: string) {
  if (!chick) return;
  const el = chick;
  el.dataset.move = 'rest';
  void el.getBoundingClientRect();     // restart the move from its first frame
  el.dataset.move = move;
  window.clearTimeout(restTimer);
  if (move !== 'rest') restTimer = window.setTimeout(() => { el.dataset.move = 'rest'; }, 6000);
}
const danceNext = () => dance(MOVES[(MOVES.indexOf(chick?.dataset.move ?? '') + 1) % MOVES.length]);

mascot.addEventListener('click', () => {
  clicks++;
  const index = clicks <= 4 ? clicks - 1 : 4 + (clicks - 5) % (jokes.length - 4);
  showNote(jokes[index], papers[(clicks - 1) % papers.length]);
  playCue(clicks === 5);
  hatch.dataset.step = String(Math.min(clicks, 5));
  if (clicks === 5) {
    hatch.classList.remove('tapped');
    hatch.dataset.hatched = 'true';
    dance('wiggle');
    scene.dataset.reached = 'true';
    connect.hidden = replay.hidden = false;
    caption.textContent = 'Keep tapping';
    mascot.setAttribute('aria-label', 'Show another thing I can do');
    celebrate();
  } else {
    hatch.classList.remove('tapped');
    void hatch.offsetWidth;
    hatch.classList.add('tapped');
    if (clicks > 5) danceNext();
    if (clicks < 5) {
      caption.textContent = clicks === 4 ? 'One more tap…' : 'Tap again';
      mascot.setAttribute('aria-label', 'Tap the cracking egg to see what I can do');
    }
  }
});

replay.addEventListener('click', () => {
  silence();
  clicks = 0;
  hatch.querySelectorAll('.confetti').forEach(piece => piece.remove());
  hatch.classList.remove('tapped');
  hatch.dataset.step = '0';
  hatch.dataset.hatched = scene.dataset.reached = 'false';
  dance('rest');
  connect.hidden = replay.hidden = true;
  caption.textContent = 'Tap the egg';
  mascot.setAttribute('aria-label', 'Tap the egg for a data joke');
  showNote('Psst… something’s in here.', 'lemon', false);
  mascot.focus({ preventScroll: true });
});

/* ===== "You hatched it" popup on the fifth tap ===== */
const connectDialog = document.getElementById('tr-connect') as HTMLDialogElement | null;
if (connectDialog) {
  const dialog = connectDialog;
  mascot.addEventListener('click', () => {
    if (clicks !== 5 || dialog.open) return;
    window.setTimeout(() => { if (!dialog.open) dialog.showModal(); }, motion.matches ? 0 : 350);
  });
  dialog.addEventListener('click', event => {
    const target = event.target as Element;
    if (target === dialog || target.closest('[data-close]')) dialog.close();
  });
}

/* ===== Interactive constellation behind the hero ===== */
type Star = { x: number; y: number; bx: number; by: number; vx: number; vy: number; mine: boolean; age: number; flash: number };
type Ripple = { x: number; y: number; t: number; life: number; max: number; a: number };
type Shape = { name: string; pts: [number, number][]; edges: [number, number][] };
type Animal = {
  shape: Shape; x: number; y: number; s: number; rot: number; vx: number; vy: number;
  t: number; life: number; phase: number; flash: number; glow: number;
};
type Box = { l: number; r: number; t: number; b: number };

(() => {
  const regionEl = document.getElementById('hero-play');
  const canvasEl = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
  const context = canvasEl?.getContext('2d');
  if (!regionEl || !canvasEl || !context) return;
  const region: HTMLElement = regionEl;
  const cv: HTMLCanvasElement = canvasEl;
  const ctx: CanvasRenderingContext2D = context;
  const hint = document.getElementById('bg-hint');
  const face = document.querySelector<HTMLElement>('#tr-systems .egg-face');
  const pointer = { x: 0, y: 0, on: false };
  let W = 0, H = 0, raf = 0, last = 0, visible = true, touched = false;
  let nodes: Star[] = [], ripples: Ripple[] = [];

  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const BLUE = (a: number) => 'rgba(170,198,234,' + a + ')';
  const GOLD = (a: number) => 'rgba(231,193,125,' + a + ')';
  const narrow = () => W < 700;
  // Faint behind the headline, strongest in the open space around the egg.
  function fade(x: number, y: number) {
    if (narrow()) return 0.08 + 0.92 * smooth(H * 0.5, H * 0.78, y);
    return 0.06 + 0.94 * smooth(W * 0.42, W * 0.66, x);
  }
  function mk(x: number, y: number, mine: boolean): Star {
    const a = Math.random() * Math.PI * 2, s = 0.006 + Math.random() * 0.012;
    return { x, y, bx: Math.cos(a) * s, by: Math.sin(a) * s, vx: Math.cos(a) * s, vy: Math.sin(a) * s, mine, age: 0, flash: 0 };
  }
  function seed() {
    const n = Math.round(clamp(W * H / 9000, 26, 74));
    nodes = Array.from({ length: n }, () => mk(Math.random() * W, Math.random() * H, false));
    ripples = [];
    seedAnimals();
  }

  /* Animal constellations: a few drift in the open space, fade out and are replaced by the next.
     Hover (or tap) one and it lights up gold with its "table name". */
  const SHAPES: Shape[] = [
    { name: 'dim_whale', pts: [[-1,0],[-0.6,-0.35],[0,-0.45],[0.55,-0.3],[0.85,0],[0.5,0.25],[-0.2,0.3],[-0.7,0.2],[1.15,-0.3],[1.2,0.15],[-0.55,-0.75],[-0.62,-0.05]],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[4,8],[4,9],[8,9],[1,10]] },
    { name: 'stg_fox', pts: [[-0.6,-1],[-0.35,-0.45],[0.35,-0.45],[0.6,-1],[-0.8,-0.1],[0.8,-0.1],[0,0.7],[-0.3,-0.15],[0.3,-0.15]],
      edges: [[0,4],[0,1],[1,2],[2,3],[3,5],[4,6],[5,6]] },
    { name: 'fct_cat', pts: [[-0.55,-0.95],[-0.15,-0.45],[0.15,-0.45],[0.55,-0.95],[-0.62,-0.05],[0.62,-0.05],[0,0.4],[-0.28,0.08],[-1,-0.05],[-1,0.25],[0.28,0.08],[1,-0.05],[1,0.25]],
      edges: [[4,0],[0,1],[1,2],[2,3],[3,5],[5,6],[6,4],[7,8],[7,9],[10,11],[10,12]] },
    { name: 'src_swallow', pts: [[-1.1,-0.55],[-0.5,-0.05],[0,0.1],[0.5,-0.05],[1.1,-0.55],[0,-0.25],[-0.25,0.8],[0.25,0.8],[0,0.4]],
      edges: [[0,1],[1,2],[2,3],[3,4],[5,2],[2,8],[8,6],[8,7]] },
    { name: 'int_rabbit', pts: [[-0.35,-1.2],[-0.45,-0.35],[-0.1,-0.4],[0.3,-1.2],[0.1,-0.4],[0.45,-0.35],[-0.6,0.05],[-0.3,0.45],[0.3,0.45],[0.6,0.05]],
      edges: [[0,1],[0,2],[3,4],[3,5],[1,6],[6,7],[7,8],[8,9],[9,5],[2,4]] },
  ];
  const FADE = 1600;
  let animals: Animal[] = [], nextShape = Math.floor(Math.random() * SHAPES.length);
  // Text, buttons, the note and the egg: animals never sit on top of them.
  function blockers(): Box[] {
    const rr = region.getBoundingClientRect();
    return [...region.querySelectorAll('h1,h2,p,a,button,span,.egg-note,.mascot-button,.eyebrow,[class*="pill"]')]
      .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height)
      .map(r => ({ l: r.left - rr.left - 18, r: r.right - rr.left + 18, t: r.top - rr.top - 18, b: r.bottom - rr.top + 18 }));
  }
  const blockedAt = (a: Animal) => blockers().some(b => a.x + a.s * 0.9 > b.l && a.x - a.s * 0.9 < b.r && a.y + a.s * 0.9 > b.t && a.y - a.s * 0.9 < b.b);
  function spot(size: number) {
    const c = eggCenter();
    for (let tries = 0; tries < 50; tries++) {
      const x = narrow() ? size + Math.random() * Math.max(1, W - 2 * size) : W * 0.46 + size + Math.random() * Math.max(1, W * 0.54 - 2 * size);
      const y = narrow() ? size + Math.random() * Math.max(1, H - 2 * size) : size + 16 + Math.random() * Math.max(1, H - 2 * size - 40);
      if (Math.hypot(x - c.x, y - c.y) < size + 120) continue;
      if (blockers().some(b => x + size > b.l && x - size < b.r && y + size > b.t && y - size < b.b)) continue;
      if (animals.some(a => a.t < a.life && Math.hypot(a.x - x, a.y - y) < (a.s + size) * 1.6)) continue;
      return { x, y };
    }
    return null;
  }
  function spawn(delay: number): void {
    const shape = SHAPES[nextShape++ % SHAPES.length];
    if (animals.some(a => a.shape === shape)) return spawn(delay);
    const s = narrow() ? 28 + Math.random() * 10 : 40 + Math.random() * 18;
    const p = spot(s);
    if (!p) return;
    const dir = Math.random() * Math.PI * 2;
    animals.push({ shape, x: p.x, y: p.y, s, rot: (Math.random() - 0.5) * 0.3, vx: Math.cos(dir) * 0.004, vy: Math.sin(dir) * 0.003,
      t: motion.matches ? FADE : -delay, life: 14000 + Math.random() * 6000, phase: Math.random() * 6, flash: 0, glow: 0 });
  }
  function seedAnimals() { animals = []; for (let i = 0; i < (narrow() ? 1 : 3); i++) spawn(i * 900); }
  function animalAlpha(a: Animal) {
    if (a.t <= 0) return 0;
    return Math.min(1, a.t / FADE) * (a.t > a.life ? Math.max(0, 1 - (a.t - a.life) / FADE) : 1);
  }
  function stepAnimals(dt: number) {
    const k = dt ? Math.min(1, dt / 200) : 1;
    for (const a of animals) {
      const near = pointer.on && Math.hypot(pointer.x - a.x, pointer.y - a.y) < a.s * 1.4;
      a.glow += ((near ? 1 : 0) - a.glow) * k;
      a.flash = Math.max(0, a.flash - dt / 2600);
      if (!(near && a.t > FADE && a.t < a.life)) a.t += dt;      // a hovered animal stays until you leave it
      a.x += a.vx * dt; a.y += a.vy * dt;
      if (a.x < a.s || a.x > W - a.s) a.vx *= -1;
      if (a.y < a.s || a.y > H - a.s) a.vy *= -1;
      if (a.t > 0 && Math.random() < 0.02 && blockedAt(a)) { a.vx *= -1; a.vy *= -1; a.x += a.vx * 40; a.y += a.vy * 40; }
    }
    const gone = animals.filter(a => a.t > a.life + FADE).length;
    if (gone) { animals = animals.filter(a => a.t <= a.life + FADE); for (let i = 0; i < gone; i++) spawn(400); }
  }
  function drawAnimals() {
    const now = performance.now();
    for (const a of animals) {
      const al = animalAlpha(a);
      if (al <= 0) continue;
      const g = Math.max(a.glow, a.flash), cos = Math.cos(a.rot), sin = Math.sin(a.rot);
      const P = a.shape.pts.map(([px, py]) => [a.x + (px * cos - py * sin) * a.s, a.y + (px * sin + py * cos) * a.s]);
      ctx.lineWidth = 1 + 0.5 * g;
      ctx.strokeStyle = g > 0.05 ? GOLD((0.3 + 0.5 * g) * al) : BLUE(0.34 * al);
      ctx.beginPath();
      for (const [i, j] of a.shape.edges) { ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); }
      ctx.stroke();
      P.forEach(([x, y], i) => {
        const tw = 0.75 + 0.25 * Math.sin(now / 600 + a.phase + i * 1.7);
        ctx.fillStyle = g > 0.05 ? GOLD((0.6 + 0.4 * g) * al) : BLUE(0.9 * tw * al);
        ctx.beginPath(); ctx.arc(x, y, 1.8 + 0.7 * g + 0.4 * tw, 0, Math.PI * 2); ctx.fill();
      });
      if (g > 0.05) {
        ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = GOLD(0.9 * g * al);
        ctx.fillText(a.shape.name, a.x, a.y + a.s * 1.05 + 16);
      }
    }
    ctx.lineWidth = 1;
  }
  function step(dt: number) {
    stepAnimals(dt);
    for (const n of nodes) {
      if (pointer.on) {
        const dx = pointer.x - n.x, dy = pointer.y - n.y, d = Math.hypot(dx, dy);
        if (d < 170 && d > 1) { const f = 0.00006 * (1 - d / 170) * dt; n.vx += dx / d * f; n.vy += dy / d * f; }
      }
      n.vx += (n.bx - n.vx) * 0.02; n.vy += (n.by - n.vy) * 0.02;
      n.x += n.vx * dt; n.y += n.vy * dt; n.age += dt;
      n.flash = Math.max(0, n.flash - dt / 1400);
      if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20;
    }
    for (const r of ripples) r.t += dt;
    ripples = ripples.filter(r => r.t < r.life);
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const L = 132;
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d >= L) continue;
      const f = Math.min(fade(a.x, a.y), fade(b.x, b.y)), k = 1 - d / L;
      // Stars the visitor added link to each other in gold.
      ctx.strokeStyle = a.mine && b.mine ? GOLD(0.4 * k * Math.max(f, 0.5)) : BLUE(0.24 * k * f);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    if (pointer.on) for (const n of nodes) {
      const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (d >= 150) continue;
      ctx.strokeStyle = GOLD(0.5 * (1 - d / 150));
      ctx.beginPath(); ctx.moveTo(pointer.x, pointer.y); ctx.lineTo(n.x, n.y); ctx.stroke();
    }
    for (const n of nodes) {
      const f = fade(n.x, n.y), warm = Math.max(n.mine ? clamp(1 - (n.age - 4000) / 4000, 0.35, 1) : 0, n.flash);
      ctx.fillStyle = warm > 0 ? GOLD((0.5 + 0.45 * warm) * Math.max(f, 0.6)) : BLUE(0.75 * f);
      ctx.beginPath(); ctx.arc(n.x, n.y, n.mine ? 2.4 : 1.7 + n.flash, 0, Math.PI * 2); ctx.fill();
    }
    drawAnimals();
    for (const r of ripples) {
      if (r.t < 0) continue;
      const p = r.t / r.life;
      ctx.strokeStyle = GOLD(r.a * (1 - p)); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, 8 + r.max * (1 - Math.pow(1 - p, 3)), 0, Math.PI * 2); ctx.stroke();
    }
  }
  function frame(now: number) {
    const dt = last ? Math.min(now - last, 50) : 16;
    last = now; step(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf && visible && !document.hidden && !motion.matches) { last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const still = () => { if (!raf) { step(0); draw(); } };
  function resize() {
    const r = region.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const grew = Math.abs(r.width - W) > 40 || !nodes.length;
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (grew) seed();
    still();
  }
  const local = (e: PointerEvent) => { const r = region.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function eggCenter() {
    const er = hatch.getBoundingClientRect(), rr = region.getBoundingClientRect();
    return { x: er.left - rr.left + er.width / 2, y: er.top - rr.top + er.height * 0.42 };
  }
  function look(x: number, y: number) {
    if (!face) return;
    const c = eggCenter(), a = Math.atan2(y - c.y, x - c.x), m = Math.min(1, Math.hypot(x - c.x, y - c.y) / 140) * 4;
    face.style.setProperty('--lx', (Math.cos(a) * m).toFixed(1) + 'px');
    face.style.setProperty('--ly', (Math.sin(a) * m * 0.7).toFixed(1) + 'px');
  }
  function dismissHint() { touched = true; if (hint) hint.classList.remove('show'); }

  region.addEventListener('pointermove', e => {
    const p = local(e);
    if (e.pointerType === 'mouse') { pointer.x = p.x; pointer.y = p.y; pointer.on = true; }
    look(p.x, p.y);
    if (!touched) dismissHint();
    still();
  });
  region.addEventListener('pointerleave', () => {
    pointer.on = false;
    if (face) { face.style.removeProperty('--lx'); face.style.removeProperty('--ly'); }
    still();
  });
  // A short tap on empty space adds a star and taps the egg; drags and taps on links or buttons don't.
  let downAt: { x: number; y: number; t: number } | null = null;
  region.addEventListener('pointerdown', e => {
    const onControl = (e.target as Element).closest('a,button,summary,input,.egg-note');
    downAt = (e.button > 0 || onControl) ? null : { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  region.addEventListener('pointercancel', () => { downAt = null; });
  region.addEventListener('pointerup', e => {
    const begin = downAt; downAt = null;
    if (!begin || Math.hypot(e.clientX - begin.x, e.clientY - begin.y) > 10 || performance.now() - begin.t > 700) return;
    const p = local(e);
    nodes.push(mk(p.x, p.y, true));
    const mine = nodes.filter(n => n.mine);
    if (mine.length > 40) nodes.splice(nodes.indexOf(mine[0]), 1);
    for (const a of animals) if (Math.hypot(a.x - p.x, a.y - p.y) < a.s * 1.4) a.flash = 1;
    if (!motion.matches) ripples.push({ x: p.x, y: p.y, t: 0, life: 1100, max: 70, a: 0.5 });
    dismissHint();
    look(p.x, p.y);
    const c = eggCenter();
    mascot.classList.remove('lean-l', 'lean-r'); void mascot.offsetWidth;
    mascot.classList.add(p.x < c.x ? 'lean-l' : 'lean-r');
    mascot.click();
    still();
  });

  // When the egg hatches, the whole graph lights up and scatters outward from it.
  mascot.addEventListener('click', () => {
    if (clicks !== 5) return;
    window.setTimeout(() => {
      const c = eggCenter();
      for (const n of nodes) {
        const dx = n.x - c.x, dy = n.y - c.y, dist = Math.hypot(dx, dy) || 1;
        n.flash = clamp(1 - dist / Math.max(W, H), 0.3, 1);
        if (!motion.matches) { n.vx += dx / dist * 0.12; n.vy += dy / dist * 0.12; }
      }
      for (const a of animals) a.flash = 1;
      if (!motion.matches) {
        ripples.push({ x: c.x, y: c.y, t: 0, life: 1500, max: Math.max(W, H) * 0.6, a: 0.55 });
        ripples.push({ x: c.x, y: c.y, t: -250, life: 1500, max: Math.max(W, H) * 0.45, a: 0.35 });
      }
      still();
    }, motion.matches ? 0 : 240);
  });

  new ResizeObserver(resize).observe(region);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }).observe(region);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  motion.addEventListener('change', () => { stop(); start(); still(); });
  resize();
  start();
})();

/* Start with the teaser note. */
showNote('Psst… something’s in here.', 'lemon', false);

/* ===== Copy email ===== */
document.querySelectorAll<HTMLButtonElement>('#tr-systems .copy-email').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.copy || '';
    const done = () => { btn.textContent = 'Copied'; window.setTimeout(() => { btn.textContent = 'Copy'; }, 1600); };
    const fallback = () => {
      const target = btn.parentElement?.querySelector('.email-text');
      const sel = window.getSelection();
      if (!target || !sel) return;
      const range = document.createRange(); range.selectNodeContents(target);
      sel.removeAllRanges(); sel.addRange(range);
      btn.textContent = 'Selected';
    };
    try { navigator.clipboard.writeText(value).then(done, fallback); } catch { fallback(); }
  });
});

/* ===== Finance lineage: select a model to trace it, press Run to watch a build ===== */
type DagNode = {
  id: string; label: string; layer: string; layerLabel: string; desc: string;
  grain: string; mat: string; deps: string[]; tests: string[];
};
type DagData = { layers: { id: string; label: string }[]; nodes: DagNode[] };

function walkGraph(id: string, next: (id: string) => string[], seen = new Set<string>()): Set<string> {
  for (const k of next(id)) if (!seen.has(k)) { seen.add(k); walkGraph(k, next, seen); }
  return seen;
}

(() => {
  const figEl = document.getElementById('dag');
  const dataEl = document.getElementById('dag-data');
  if (!figEl || !dataEl) return;
  const fig: HTMLElement = figEl;
  const data = JSON.parse(dataEl.textContent ?? '') as DagData;
  const info = new Map(data.nodes.map(n => [n.id, n]));
  const kids = new Map<string, string[]>(data.nodes.map(n => [n.id, []]));
  data.nodes.forEach(n => n.deps.forEach(dep => kids.get(dep)?.push(n.id)));
  const inner = must(fig.querySelector<HTMLElement>('.dag-inner'), '.dag-inner');
  const svg = must(fig.querySelector<SVGSVGElement>('.dag-edges'), '.dag-edges');
  const runBtn = byId<HTMLButtonElement>('dag-run');
  const status = byId('dag-status');
  const els = new Map([...fig.querySelectorAll<HTMLElement>('.dag-node')].map(b => [b.dataset.id ?? '', b]));
  const nodeEl = (id: string) => must(els.get(id), id);
  const field = (name: string) => must(fig.querySelector<HTMLElement>('[data-f="' + name + '"]'), name);
  const testCount = data.nodes.reduce((sum, n) => sum + n.tests.length, 0);
  const stacked = window.matchMedia('(max-width: 760px)');
  stacked.addEventListener('change', () => drawEdges());
  let edges: SVGPathElement[] = [], selected = 'finance_pnl', running = false, played = false;

  function drawEdges() {
    const box = inner.getBoundingClientRect();
    svg.setAttribute('width', String(box.width));
    svg.setAttribute('height', String(box.height));
    svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    svg.replaceChildren();
    edges = [];
    for (const n of data.nodes) for (const dep of n.deps) {
      const a = nodeEl(dep).getBoundingClientRect(), b = nodeEl(n.id).getBoundingClientRect();
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (stacked.matches) {
        const x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top;
        const x2 = b.left + b.width / 2 - box.left, y2 = b.top - box.top;
        const dy = Math.max(16, (y2 - y1) / 2);
        p.setAttribute('d', 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + dy) + ' ' + x2 + ',' + (y2 - dy) + ' ' + x2 + ',' + y2);
      } else {
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        const dx = Math.max(18, (x2 - x1) / 2);
        p.setAttribute('d', 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2);
      }
      p.dataset.from = dep; p.dataset.to = n.id;
      svg.append(p); edges.push(p);
    }
    paint();
  }
  function paint() {
    const up = walkGraph(selected, id => info.get(id)?.deps ?? []);
    const down = walkGraph(selected, id => kids.get(id) ?? []);
    const lit = new Set([selected, ...up, ...down]);
    els.forEach((b, id) => {
      b.classList.toggle('lit', lit.has(id));
      b.classList.toggle('dim', !lit.has(id));
      b.setAttribute('aria-pressed', String(id === selected));
    });
    edges.forEach(p => p.classList.toggle('lit', lit.has(p.dataset.from ?? '') && lit.has(p.dataset.to ?? '')));
    const n = info.get(selected);
    if (!n) return;
    field('name').textContent = n.label;
    field('layer').textContent = n.layerLabel;
    field('layer').dataset.layer = n.layer;
    field('desc').textContent = n.desc;
    field('grain').textContent = n.grain;
    field('mat').textContent = n.mat;
    field('up').textContent = String(up.size);
    field('down').textContent = String(down.size);
    field('tests').replaceChildren(...n.tests.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
  }
  els.forEach((b, id) => b.addEventListener('click', () => { selected = id; paint(); }));

  function run() {
    if (running) return;
    running = true; played = true; runBtn.disabled = true;
    els.forEach(b => b.classList.remove('done', 'running'));
    edges.forEach(p => p.classList.remove('flow'));
    const quick = motion.matches;
    const layerGap = quick ? 0 : 520, nodeGap = quick ? 0 : 110, buildTime = quick ? 0 : 430;
    let built = 0, finishAt = 0;
    status.textContent = 'Running dbt build…';
    data.layers.forEach((layer, i) => {
      const members = data.nodes.filter(n => n.layer === layer.id);
      window.setTimeout(() => { status.textContent = 'Building ' + layer.label.toLowerCase() + '…'; }, i * layerGap);
      members.forEach((n, k) => {
        const startAt = i * layerGap + k * nodeGap, endAt = startAt + buildTime;
        finishAt = Math.max(finishAt, endAt);
        window.setTimeout(() => {
          nodeEl(n.id).classList.add('running');
          edges.forEach(p => { if (p.dataset.to === n.id) p.classList.add('flow'); });
        }, startAt);
        window.setTimeout(() => {
          const b = nodeEl(n.id);
          b.classList.remove('running'); b.classList.add('done');
          edges.forEach(p => { if (p.dataset.to === n.id) p.classList.remove('flow'); });
          built++;
        }, endAt);
      });
    });
    window.setTimeout(() => {
      running = false; runBtn.disabled = false;
      status.textContent = 'Done. ' + built + ' nodes built, ' + testCount + ' tests and checks passed, 0 failed.';
    }, finishAt + 40);
  }
  runBtn.addEventListener('click', run);
  new ResizeObserver(drawEdges).observe(inner);
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting && !played) { obs.disconnect(); window.setTimeout(run, 400); }
  }, { threshold: 0.15 }).observe(fig);
  drawEdges();
})();

/* Toggles unfold and fold instead of snapping. */
type AnimatedDetails = HTMLDetailsElement & { _anim?: Animation | null; _closing?: boolean };
const EASE = 'cubic-bezier(.2,.7,.2,1)';
function setOpen(det: AnimatedDetails, open: boolean, after?: () => void) {
  if (det._anim) { det._anim.cancel(); det._anim = null; }
  const summary = det.querySelector<HTMLElement>(':scope > summary');
  const body = [...det.children].filter(el => el !== summary);
  if (motion.matches || det.open === open) {
    det.open = open;
    if (after) after();
    return;
  }
  const from = det.offsetHeight;
  det.open = true;
  const full = det.offsetHeight;
  const closed = summary ? summary.offsetHeight : 0;
  const to = open ? full : closed;
  det.style.overflow = 'hidden';
  const ms = Math.min(520, 260 + Math.abs(to - from) * 0.12);
  const anim = det.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: ms, easing: EASE });
  det._anim = anim;
  body.forEach(el => el.animate(
    open ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }]
         : [{ opacity: 1 }, { opacity: 0 }],
    { duration: open ? ms : ms * 0.6, easing: EASE, fill: 'both' }));
  anim.onfinish = () => {
    det._anim = null;
    det.style.overflow = '';
    if (!open) det.open = false;
    body.forEach(el => el.getAnimations().forEach(a => a.cancel()));
    if (after) after();
  };
}
document.querySelectorAll<HTMLElement>('#tr-systems details:not(.lab-item) > summary').forEach(summary => {
  summary.addEventListener('click', e => {
    e.preventDefault();
    const det = summary.parentElement as AnimatedDetails;
    const opening = !det.open || Boolean(det._closing);
    det._closing = !opening;
    setOpen(det, opening, () => {
      det._closing = false;
      if (opening && det.classList.contains('dag-wrap')) {
        const r = det.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.45) window.scrollTo({ top: window.scrollY + r.top - 72, behavior: motion.matches ? 'auto' : 'smooth' });
      }
    });
  });
});

/* Clicking anywhere outside the lineage closes it, without making the page jump. */
(() => {
  const found = document.querySelector<HTMLDetailsElement>('#tr-systems .dag-wrap');
  if (!found) return;
  const wrap: AnimatedDetails = found;
  const root = document.documentElement;
  root.style.overflowAnchor = 'none';
  document.addEventListener('click', e => {
    if (!wrap.open || wrap._closing || wrap.contains(e.target as Node)) return;
    const anchor = e.target instanceof Element ? e.target : document.body;
    const before = anchor.getBoundingClientRect().top;
    if (before < wrap.getBoundingClientRect().top) {
      // The click is above the diagram, so nothing the visitor is looking at moves: fold it smoothly.
      wrap._closing = true;
      setOpen(wrap, false, () => { wrap._closing = false; });
      return;
    }
    // The click is below the diagram: close at once and hold the clicked spot still.
    if (wrap._anim) { wrap._anim.cancel(); wrap._anim = null; }
    wrap.open = false;
    const shift = anchor.getBoundingClientRect().top - before;
    if (Math.abs(shift) > 1) {
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, window.scrollY + shift);
      root.style.scrollBehavior = '';
    }
  });
})();

/* Analytics Lab: one project open at a time, moved by ONE animation.
   The closing project, the opening project and the page scroll all follow the same clock and easing,
   so the clicked row glides along a single smooth curve instead of being pushed by three motions. */
(() => {
  const found = document.querySelector<HTMLElement>('#tr-systems .lab-acc');
  if (!found) return;
  const acc: HTMLElement = found;
  const items = [...acc.querySelectorAll<HTMLDetailsElement>(':scope > details.lab-item')];
  const root = document.documentElement;
  const DURATION = 380;
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
  const HEADER_ROOM = 64, MARGIN = 16;
  let current: { done: () => void; raf: number } | null = null;  // the running animation, so a fast second click can finish it first

  const summaryOf = (item: HTMLDetailsElement) => must(item.querySelector<HTMLElement>(':scope > summary'), 'lab summary');
  const bodyOf = (item: HTMLDetailsElement) => must(item.querySelector<HTMLElement>(':scope > .lab-body'), 'lab body');
  const n0 = (item: HTMLDetailsElement | null) => (item ? summaryOf(item).getBoundingClientRect().top : 0);  // row position before anything changes

  function heightWhen(item: HTMLDetailsElement, open: boolean) {
    const was = item.open;
    item.open = open;
    const h = item.getBoundingClientRect().height;
    item.open = was;
    return h;
  }

  function finish() {
    if (!current) return;
    cancelAnimationFrame(current.raf);
    current.done();
  }

  // Where the page should end up so the opened project is fully visible (and its top never hidden).
  function targetScroll(rowTopInViewport: number, openHeight: number, keepScroll: number, maxScroll: number) {
    const top = rowTopInViewport, bottom = top + openHeight, view = window.innerHeight;
    let delta = 0;
    if (top < HEADER_ROOM) delta = top - HEADER_ROOM;
    else if (bottom > view - MARGIN) delta = Math.min(bottom - (view - MARGIN), top - HEADER_ROOM);
    return Math.max(0, Math.min(maxScroll, keepScroll + delta));
  }

  function animate({ opening, closing }: { opening: HTMLDetailsElement | null; closing: HTMLDetailsElement | null }) {
    finish();
    const startScroll = window.scrollY;
    const reduce = motion.matches;
    const docHeightStart = root.scrollHeight;
    const rowTop = n0(opening);
    // Temporary room below the page: measuring and animating can shorten the page, and near the bottom
    // the browser would otherwise pull the scroll position up on its own (a visible jump).
    const body = document.body, padBefore = body.style.paddingBottom;
    body.style.paddingBottom = '3000px';

    // 1. measure every height we need, start and end
    const o = closing && { el: closing, from: closing.getBoundingClientRect().height, to: heightWhen(closing, false) };
    const n = opening && { el: opening, from: opening.getBoundingClientRect().height, to: heightWhen(opening, true) };

    // 2. work out the final scroll position
    let endScroll = startScroll;
    if (!n && o) {
      // Closing only: the page gets shorter. Glide to a scroll position the shorter page can hold,
      // instead of letting the browser snap there at the end, and keep the closed row on screen.
      const docHeightEndClose = docHeightStart - (o.from - o.to);
      const closedTop = summaryOf(o.el).getBoundingClientRect().top;
      if (closedTop < HEADER_ROOM) endScroll += closedTop - HEADER_ROOM;
      endScroll = Math.max(0, Math.min(docHeightEndClose - window.innerHeight, endScroll));
    }
    if (n) {
      const shrinkAbove = o && (o.el.compareDocumentPosition(n.el) & Node.DOCUMENT_POSITION_FOLLOWING) ? o.from - o.to : 0;
      const keepScroll = startScroll - shrinkAbove;                         // keeps the clicked row where it is (rowTop)…
      const docHeightEnd = docHeightStart - (o ? o.from - o.to : 0) + (n.to - n.from);
      endScroll = targetScroll(rowTop, n.to, keepScroll, docHeightEnd - window.innerHeight);  // …then reveal it fully
    }

    // 3. set the starting frame
    root.style.scrollBehavior = 'auto';
    if (o) { o.el.classList.add('is-closing'); o.el.style.overflow = 'hidden'; o.el.style.height = o.from + 'px'; }
    if (n) { n.el.open = true; n.el.style.overflow = 'hidden'; n.el.style.height = n.from + 'px'; bodyOf(n.el).style.opacity = '0'; }

    const done = () => {
      if (o) { o.el.open = false; o.el.classList.remove('is-closing'); o.el.style.height = ''; o.el.style.overflow = ''; }
      if (n) { n.el.style.height = ''; n.el.style.overflow = ''; bodyOf(n.el).style.opacity = ''; }
      body.style.paddingBottom = padBefore;
      window.scrollTo(0, endScroll);
      root.style.scrollBehavior = '';
      current = null;
    };
    if (reduce) { done(); return; }

    // 4. one clock drives all three motions
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      const p = easeInOut(t);
      if (o) o.el.style.height = lerp(o.from, o.to, p) + 'px';
      if (n) {
        n.el.style.height = lerp(n.from, n.to, p) + 'px';
        bodyOf(n.el).style.opacity = String(Math.max(0, (t - 0.35) / 0.65));
      }
      window.scrollTo(0, lerp(startScroll, endScroll, p));
      if (t >= 1) done();
      else if (current) current.raf = requestAnimationFrame(step);
    };
    current = { done, raf: requestAnimationFrame(step) };
  }

  acc.addEventListener('click', e => {
    const summary = (e.target as Element).closest('details.lab-item > summary');
    if (!summary) return;
    e.preventDefault();                       // the controller decides what opens and closes
    finish();
    const item = summary.parentElement as HTMLDetailsElement;
    if (item.open) { animate({ opening: null, closing: item }); return; }
    animate({ opening: item, closing: items.find(other => other !== item && other.open) ?? null });
  });
})();

/* dbt flow: draw the lineage lines and trace a table's lineage on hover or tap. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll<HTMLElement>('#tr-systems .lab-flow').forEach(flow => {
    const found = flow.querySelector<SVGSVGElement>('.lab-flow-edges');
    if (!found) return;
    const svg: SVGSVGElement = found;
    const nodes = new Map([...flow.querySelectorAll<HTMLElement>('.lab-node')].map(n => [n.dataset.id ?? '', n]));
    const deps = (id: string) => (nodes.get(id)?.dataset.deps || '').split(' ').filter(d => nodes.has(d));
    const kids = new Map<string, string[]>([...nodes.keys()].map(k => [k, []]));
    nodes.forEach((_, id) => deps(id).forEach(d => kids.get(d)?.push(id)));
    const stacked = window.matchMedia('(max-width: 760px)');
    let edges: SVGPathElement[] = [];
    let pinned: string | null = 'fct_tickets', active: string | null = 'fct_tickets';

    function paint() {
      if (!active) {
        flow.classList.remove('tracing');
        nodes.forEach(n => n.classList.remove('lit'));
        edges.forEach(e => e.classList.remove('lit'));
        return;
      }
      const lit = new Set([active, ...walkGraph(active, deps), ...walkGraph(active, id => kids.get(id) ?? [])]);
      flow.classList.add('tracing');
      nodes.forEach((n, id) => n.classList.toggle('lit', lit.has(id)));
      edges.forEach(e => e.classList.toggle('lit', lit.has(e.dataset.from ?? '') && lit.has(e.dataset.to ?? '')));
    }
    function draw() {
      const box = flow.getBoundingClientRect();
      if (!box.width || !box.height) return;
      svg.setAttribute('width', String(box.width));
      svg.setAttribute('height', String(box.height));
      svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      svg.innerHTML = '<defs>'
        + '<marker id="lab-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ffffff55"/></marker>'
        + '<marker id="lab-arrow-lit" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e7c17d"/></marker>'
        + '</defs>';
      edges = [];
      nodes.forEach((n, id) => deps(id).forEach(d => {
        const a = must(nodes.get(d), d).getBoundingClientRect(), b = n.getBoundingClientRect();
        const sameCol = Math.abs(a.left - b.left) < 4;
        let path: string;
        if (stacked.matches) {
          const x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top;
          const x2 = b.left + b.width / 2 - box.left, y2 = b.top - box.top;
          const dy = Math.max(12, (y2 - y1) / 2);
          path = 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + dy) + ' ' + x2 + ',' + (y2 - dy) + ' ' + x2 + ',' + y2;
        } else if (sameCol) {
          const x = a.right - box.left, y1 = a.top + a.height / 2 - box.top, y2 = b.top + b.height / 2 - box.top;
          path = 'M' + x + ',' + y1 + ' C' + (x + 18) + ',' + y1 + ' ' + (x + 18) + ',' + y2 + ' ' + x + ',' + y2;
        } else {
          const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
          const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
          const dx = Math.max(12, (x2 - x1) / 2);
          path = 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2;
        }
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', path);
        p.dataset.from = d; p.dataset.to = id;
        svg.append(p); edges.push(p);
      }));
      paint();
    }
    nodes.forEach((n, id) => {
      n.addEventListener('mouseenter', () => { active = id; paint(); });
      n.addEventListener('mouseleave', () => { active = pinned; paint(); });
      n.addEventListener('click', () => { pinned = pinned === id ? null : id; active = pinned; paint(); });
    });
    new ResizeObserver(draw).observe(flow);
    stacked.addEventListener('change', draw);
  });
})();

/* Retail Lab pictures: hovering a thumbnail previews it in the big tile, and every click opens
   that page of the live dashboard. Leaving the pictures puts the summary back. */
(() => {
  const shots = document.querySelector<HTMLElement>('#tr-systems .lab-detail-shots');
  const main = shots?.querySelector<HTMLAnchorElement>('.lab-shot-main');
  const mainImg = main?.querySelector('img');
  if (!shots || !main || !mainImg) return;
  const tile: HTMLAnchorElement = main, picture: HTMLImageElement = mainImg;
  const thumbs = [...shots.querySelectorAll<HTMLAnchorElement>('.lab-shot-thumb')];
  const home = { href: tile.href, src: picture.getAttribute('src') ?? '', alt: picture.alt, label: tile.getAttribute('aria-label') ?? '' };

  function show(href: string, src: string, alt: string, label: string, active: HTMLAnchorElement | null) {
    thumbs.forEach(t => t.classList.toggle('is-active', t === active));
    if (picture.getAttribute('src') === src) return;
    tile.href = href;
    tile.setAttribute('aria-label', label);
    picture.src = src;
    picture.alt = alt;
    picture.classList.remove('swap');
    void picture.offsetWidth;          // restart the fade
    picture.classList.add('swap');
  }
  thumbs.forEach(thumb => {
    const img = thumb.querySelector('img');
    if (!img) return;
    const preview = () => show(thumb.href, img.getAttribute('src') ?? '', img.alt, thumb.getAttribute('aria-label') ?? '', thumb);
    thumb.addEventListener('mouseenter', preview);
    thumb.addEventListener('focus', preview);
  });
  shots.addEventListener('mouseleave', () => show(home.href, home.src, home.alt, home.label, null));
})();
