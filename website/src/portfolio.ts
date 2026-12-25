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
let clicks = 0;
mascot.addEventListener('click', () => {
  clicks++;
  const index = clicks <= 4 ? clicks - 1 : 4 + (clicks - 5) % 3;
  joke.textContent = jokes[index];
  caption.textContent = clicks >= 5 ? 'You hatched the data mascot' : 'Tap again';
  connect.hidden = clicks < 5;
  scene.dataset.reached = String(clicks >= 5);
  hatch.dataset.step = String(Math.min(clicks, 5));
  if (clicks >= 5) {
    hatch.dataset.hatched = 'true';
    mascot.setAttribute('aria-label', 'Ask the data mascot another question');
  } else {
    mascot.setAttribute('aria-label', 'Tap the cracking egg for another joke');
    hatch.classList.remove('tapped');
    void hatch.offsetWidth;
    hatch.classList.add('tapped');
  }
});
