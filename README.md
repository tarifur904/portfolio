# Tarifur Rahman — professional portfolio

Recruiter-first portfolio: a clear introduction, engineering and BI stacks, career timeline, selected production work, engineering philosophy, and an Analytics Lab. Expand a case study for technical details. The optional Easter egg and interactive lineage are all browser-side.

## Run locally

```sh
cd website
npm ci
npm run dev
```

For a production build: `npm run build`; for a local production preview: `npm run preview`.

The approved single-page design uses semantic HTML, responsive CSS, and a small TypeScript interaction module built by Vite. Both light and dark themes are independent; light is the first-visit default, and the visitor's explicit choice is remembered locally. No analytics tracking, paid APIs, or server functions are required.

## Deploy to Netlify

Import this private GitHub repository in Netlify. Root `netlify.toml` sets the base directory to `website`, the build to `npm run build`, and the publish directory to `dist`. Review the site before making it publicly visible. Do not commit `.netlify/state.json`.

## Repository structure

- `website/index.html`: portfolio content and page structure.
- `website/src/portfolio.css`: responsive design and light/dark themes.
- `website/src/portfolio.ts`: theme preference, egg interaction, and lineage exploration.
- `website/public/data-mascot.webp`: original mascot illustration.
- `website/public/tarifur-rahman-resume.pdf`: public-facing résumé draft, without private phone or email.
- `docs/analytics-lab.md`: planned Python / DuckDB / dbt / Streamlit project.

The first React prototype (`src/main.tsx`, `src/styles.css`, `src/content.ts`, `src/demo.ts`) is retained for reference and future lab work, but is not included in the current page bundle.

Review employer dates, professional accomplishments, case-study descriptions and the résumé before public launch. No company data, internal SQL or credentials are included.
