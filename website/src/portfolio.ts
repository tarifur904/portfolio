/** Theme, illustrative data lineage, and the five-click Easter egg. */
const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing portfolio element: ${id}`);
  return element as T;
};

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

const mascot = byId<HTMLButtonElement>('tr-mascot-trigger');
const hatch = byId('tr-hatch-stage');
const scene = byId('tr-mascot-scene');
const joke = byId('tr-mascot-joke');
const connect = byId<HTMLAnchorElement>('tr-mascot-connect');
const caption = byId('tr-mascot-caption');
const jokes = [
  'Two SQL tables walked into a bar. They left with a relationship.',
  '“It’s just one quick metric.” Famous last words.',
  'I tried normalizing my schedule. Too many dependencies.',
  'My favorite kind of suspense? Waiting for dbt tests to finish.',
  'At this sample size, I’m officially calling it engagement.',
  'Either you’re procrastinating, or we should probably connect.',
  'Still here? I think this is a strong signal. Let’s talk.',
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
let hideTimer: number | undefined;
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

function showNote(message: string, paper: string, temporary = true) {
  window.clearTimeout(hideTimer);
  note.classList.remove('arriving', 'leaving');
  note.dataset.paper = paper;
  joke.textContent = message;
  void note.offsetWidth;
  note.classList.add('arriving');
  if (temporary) {
    hideTimer = window.setTimeout(() => {
      note.classList.remove('arriving');
      note.classList.add('leaving');
    }, 4500);
  }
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

mascot.addEventListener('click', () => {
  clicks++;
  const index = clicks <= 4 ? clicks - 1 : 4 + (clicks - 5) % (jokes.length - 4);
  showNote(jokes[index], papers[(clicks - 1) % papers.length]);
  playCue(clicks === 5);
  hatch.dataset.step = String(Math.min(clicks, 5));
  if (clicks === 5) {
    hatch.classList.remove('tapped');
    hatch.dataset.hatched = 'true';
    scene.dataset.reached = 'true';
    connect.hidden = replay.hidden = false;
    caption.textContent = 'One more joke?';
    mascot.setAttribute('aria-label', 'Tell me another data joke');
    celebrate();
  } else {
    hatch.classList.remove('tapped');
    void hatch.offsetWidth;
    hatch.classList.add('tapped');
    if (clicks < 5) {
      caption.textContent = clicks === 4 ? 'One more tap…' : 'Tap again';
      mascot.setAttribute('aria-label', 'Tap the cracking egg for another joke');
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
  connect.hidden = replay.hidden = true;
  caption.textContent = 'Tap the egg';
  mascot.setAttribute('aria-label', 'Tap the egg for a data joke');
  showNote('Psst… something’s in here.', 'lemon', false);
  mascot.focus({ preventScroll: true });
});
