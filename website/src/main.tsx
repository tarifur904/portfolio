import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LINKS, capabilities, cases, employers, experience } from './content';
import { dashboard, type View, type Period } from './demo';
import './styles.css';

function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>; }

function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('portfolio-theme'); } catch { /* offline preview may block storage */ }
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch { /* optional storage */ }
  }
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>{theme === 'dark' ? '☀' : '☾'}</button>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell header-inner">
    <a className="wordmark" href="#home" aria-label="Tarifur Rahman homepage">tarifur<span>.</span></a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-navigation" aria-label="Main" className={open ? 'nav is-open' : 'nav'}>
      {['Experience', 'Work', 'Analytics Lab', 'About'].map((label) => <a key={label} href={'#' + label.toLowerCase().replace(' ', '-')} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-resume" href={LINKS.resume} download="Tarifur-Rahman-Resume.pdf">Résumé <span aria-hidden="true">↗</span></a>
    </nav>
    <ThemeToggle />
  </div></header>;
}
function Hero() {
  return <section className="hero shell" id="home" aria-labelledby="hero-title">
    <div className="hero-main"><p className="eyebrow"><span className="signal"></span> Senior Analytics Engineer <span className="dot">·</span> New York, NY</p>
      <h1 id="hero-title">Tarifur Rahman<span>.</span></h1>
      <p className="hero-line">Building data that<br className="desktop-break" /> the business can trust.</p>
      <p className="hero-copy">I build scalable analytics platforms, transform complex data into reliable business metrics, and help teams make better decisions. My journey from BI to analytics engineering combines technical depth with a business-first perspective.</p>
      <div className="hero-actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a className="button secondary" href={LINKS.resume} download="Tarifur-Rahman-Resume.pdf">Download résumé <Arrow diagonal /></a></div>
      <div className="social-links"><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="#contact">Get in touch <Arrow /></a></div>
    </div>
    <aside className="hero-side" aria-label="Professional snapshot">
      <div className="side-title"><span>Professional snapshot</span><span className="code-text">BI → AE → AI</span></div>
      <div className="snapshot-value"><span>8<span className="plus">+</span></span><p>years of industry experience</p></div>
      <div className="snapshot-line"><span>500M+</span><p>records in source-of-truth analytics datasets</p></div>
      <div className="snapshot-line"><span>10+ hrs</span><p>saved weekly through AI engineering workflows</p></div>
      <div className="snapshot-footer"><span className="signal"></span> Data architecture <span className="dot">·</span> Business impact <span className="dot">·</span> Ownership</div>
    </aside>
  </section>;
}

function Experience() {
  return <section id="experience" className="shell section career" aria-labelledby="experience-title">
    <h2 id="experience-title" className="section-title small-title">Professional experience</h2>
    <div className="company-strip" aria-label="Employers in career order">{employers.map((name, i) => <React.Fragment key={name}><span className="employer">{name}</span>{i < employers.length - 1 && <span className="company-arrow" aria-hidden="true">→</span>}</React.Fragment>)}</div>
    <div className="career-head"><h3>From business intelligence to analytics engineering.</h3><p>From reporting and stakeholder partnership to ownership of data products, platform architecture and engineering workflows.</p></div>
    <div className="career-steps">
      <article><span className="year">2018–2022</span><h4>Business intelligence</h4><p>Built reporting solutions and KPIs with SQL, Tableau and Domo.</p></article>
      <article><span className="year">2022–2024</span><h4>Analytics engineering</h4><p>Moved deeper into scalable warehouse models, transformation and data quality.</p></article>
      <article><span className="year">2024–Present</span><h4>Ownership &amp; AI</h4><p>Led data products, roadmap delivery, technical mentorship and agentic workflows.</p></article>
    </div>
    <details className="experience-details"><summary>View full employment history <span aria-hidden="true">+</span></summary><div className="employment-list">
      {experience.map((job) => <article key={job.title + job.company}><div><h4>{job.title}</h4><p className="company-name">{job.company}</p><p>{job.summary}</p></div><span className="year">{job.date}</span></article>)}
    </div></details>
  </section>;
}
function Capabilities() {
  return <section id="capabilities" className="section shell" aria-labelledby="cap-title">
    <div className="section-heading"><div><p className="eyebrow">What I do</p><h2 id="cap-title">Own the analytics lifecycle.</h2></div><p>Engineering rigor with a clear understanding of business needs.</p></div>
    <div className="cap-grid">{capabilities.map((cap) => <article key={cap.title} className="cap"><span className="cap-mark" aria-hidden="true"></span><div><h3>{cap.title}</h3><p>{cap.text}</p><span className="code-text">{cap.tags}</span></div></article>)}</div>
  </section>;
}
function CaseVisual({ id }: { id: string }) {
  if (id === 'platform') return <div className="case-visual pipeline" role="img" aria-label="Conceptual flow: source systems through dbt models to governed KPIs and BI"><span>Sources</span><b>→</b><span>dbt models</span><b>→</b><span className="node-active">Trusted KPIs</span></div>;
  if (id === 'semantic') return <div className="case-visual semantic" role="img" aria-label="One source of metric definitions serves reporting, product and finance"><span className="hub">Shared metrics</span><div className="branch-line"></div><div className="consumers"><span>Product</span><span>Finance</span><span>BI</span></div></div>;
  if (id === 'business') return <div className="case-visual pipeline" role="img" aria-label="Signals reconciled against source data, then validated for decision-making"><span>Signals</span><b>→</b><span>Validate</span><b>→</b><span className="node-active">Decisions</span></div>;
  return <div className="case-visual pipeline" role="img" aria-label="AI engineering workflow with context, agent execution and human review"><span>Context</span><b>→</b><span>AI agent</span><b>→</b><span className="node-active">Review</span></div>;
}
function Work() {
  return <section className="section shell" id="work" aria-labelledby="work-title">
    <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2 id="work-title">Problems solved in practice.</h2></div><p>Professional accomplishments, with internal information anonymized.</p></div>
    <div className="work-grid">{cases.map((project) => <article className="case" key={project.id}>
      <div className="case-top"><p className="eyebrow">{project.type}</p><CaseVisual id={project.id}/></div>
      <div className="case-body"><h3>{project.title}</h3><p>{project.summary}</p><div className="takeaway"><strong>{project.takeaway}</strong><span>{project.label}</span></div><div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <details className="case-detail"><summary>Explore technical approach <span aria-hidden="true">+</span></summary><div className="detail-copy"><h4>Business problem</h4><p>{project.problem}</p><h4>My approach</h4><p>{project.approach}</p><h4>Outcome</h4><p>{project.outcome}</p></div></details>
      </div>
    </article>)}</div>
  </section>;
}
function Lab() {
  const [view, setView] = useState<View>('revenue');
  const [period, setPeriod] = useState<Period>(30);
  const data = useMemo(() => dashboard(view, period), [view, period]);
  const max = Math.max(...data.values.map((p) => p.value), 1);
  return <section className="section shell" id="analytics-lab" aria-labelledby="lab-title">
    <div className="lab-layout"><div className="lab-copy"><p className="eyebrow">Analytics Lab</p><h2 id="lab-title">See how the pieces fit together.</h2><p>One synthetic e-commerce project, designed to show the full analytics lifecycle—from ingestion and warehouse modeling to governed metrics, testing and business dashboards.</p>
      <div className="lab-flow" aria-label="Planned architecture"><span>Python</span><Arrow/><span>DuckDB</span><Arrow/><span>dbt</span><Arrow/><span>Streamlit</span></div>
      <p className="note">The interactive preview uses generated sample data. The shared warehouse and full Streamlit application are the next development phase.</p>
      <details className="lab-detail"><summary>Planned technical demonstrations <span aria-hidden="true">+</span></summary><ul><li>Product, customer, and marketing analytics</li><li>Revenue and payment reconciliation</li><li>dbt staging, intermediate and mart models</li><li>Data quality and actual pipeline run monitoring</li><li>Metric dictionary, lineage and documented SQL</li></ul></details></div>
      <div className="dashboard"><div className="dashboard-head"><div><span className="eyebrow">Commerce analytics</span><h3>Interactive preview</h3></div><span className="demo-label"><span className="signal"></span> Synthetic data</span></div>
        <div className="demo-controls"><div className="view-switch" aria-label="Dashboard perspective">{([{id:'revenue', name:'Finance'}, {id:'customer', name:'Product'}, {id:'quality', name:'Data quality'}] as const).map((v) => <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)}>{v.name}</button>)}</div><label className="range"><span className="sr-only">Date range</span><select value={period} onChange={(e) => setPeriod(Number(e.target.value) as Period)}><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></label></div>
        <div className="dashboard-metrics" aria-live="polite">{data.metrics.map((metric) => <div key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong></div>)}</div>
        <div className="chart"><h4>{data.title}</h4><div className="bar-chart" role="img" aria-label={data.title + ': ' + data.values.map((v) => v.label + ' ' + data.format(v.value)).join(', ')}>
          {data.values.map((v) => <div key={v.label} className="bar-column"><span className="bar-value">{data.format(v.value)}</span><div className="bar-area"><div className="bar" style={{ height: (100 * v.value / max) + '%' }}></div></div><span className="bar-label">{v.label}</span></div>)}
        </div></div><p className="chart-note">{data.caption}</p>
      </div></div>
  </section>;
}
function About() {
  return <section id="about" className="section shell about" aria-labelledby="about-title">
    <div><p className="eyebrow">About me</p><h2 id="about-title">An engineer with a business-first perspective.</h2><p>I enjoy working at the intersection of engineering and analytics: understanding the problem first, building the right data models, and making insights accessible to the people responsible for decisions.</p><p>I value reliable data, practical engineering, and working openly across teams. I see AI as a tool for amplifying engineering judgment—not a substitute for validation or ownership.</p></div>
    <aside className="credential"><p className="eyebrow">Continuous learning</p><h3>Udacity credential</h3><p>Complementing professional experience with ongoing technical development.</p><a href={LINKS.certificate} target="_blank" rel="noreferrer">View credential <Arrow diagonal /></a></aside>
  </section>;
}
function App() {
  return <><a className="skiplink" href="#home">Skip to content</a><Header/><main><Hero/><Experience/><Capabilities/><Work/><Lab/><About/><section className="section shell contact" id="contact"><div><p className="eyebrow">Get in touch</p><h2>Let's build something meaningful.</h2><p>Interested in analytics engineering, data platforms and technical leadership.</p></div><div className="hero-actions"><a className="button primary" href={LINKS.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow diagonal /></a><a className="button secondary" href={LINKS.resume} download="Tarifur-Rahman-Resume.pdf">Résumé <Arrow diagonal /></a></div></section></main><footer className="shell footer"><span>Tarifur Rahman · New York, NY</span><a href="#home">Back to top ↑</a></footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);
