# Tarifur Rahman — professional portfolio

Live at **https://tarifurrahman.netlify.app**.

Recruiter-first portfolio: a clear introduction, career timeline, selected production work, an Analytics Lab and a way to get in touch. Expand a case study for technical details. The hero egg (tap it five times), the constellation behind it and the interactive lineage diagrams all run in the browser.

## Run locally

```sh
cd website
npm ci
npm run dev
```

For a production build: `npm run build`; for a local production preview: `npm run preview`.

The approved single-page design uses semantic HTML, responsive CSS, and a small TypeScript interaction module built by Vite. Both light and dark themes are independent; light is the first-visit default, and the visitor's explicit choice is remembered locally. No analytics tracking, paid APIs, or server functions are required.

## Deploy to Netlify

Netlify builds every push to `main` (root `netlify.toml`: base directory `website`, build `npm run build`, publish `dist`) and posts a preview link on every pull request. Do not commit `.netlify/state.json`.

## Repository structure

- `website/index.html`: portfolio content and page structure.
- `website/src/portfolio.css`: responsive design and light/dark themes.
- `website/src/portfolio.ts`: theme preference, the egg and chick, the hero constellation, lineage diagrams and the Analytics Lab.
- `website/public/fonts/`: the three web fonts (subset WOFF2 files).
- `website/public/lab/`: Analytics Lab screenshots and the retail analysis report.
- `website/public/og-image.png`: the link-preview image.

Analytics Lab projects: [retail-fx](https://github.com/tarifur904/retail-fx) ([live dashboard](https://tarifur-retail-fx.streamlit.app/)) and [analytics-engineering-portfolio](https://github.com/tarifur904/analytics-engineering-portfolio) ([dbt docs](https://tarifur904.github.io/analytics-engineering-portfolio/)).

The first React prototype (`src/main.tsx`, `src/styles.css`, `src/content.ts`, `src/demo.ts`) is retained for reference and future lab work, but is not included in the current page bundle.

No company data, internal SQL or credentials are included.
