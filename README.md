# Tarifur Rahman — professional portfolio

A recruiter-first, single-scroll portfolio for senior analytics engineering roles. Visitors see the professional background, career evolution, skills and project outcomes immediately, with optional deeper exploration.

## Run the website

```sh
cd website
npm ci
npm run dev
```

For a production build: `npm run build`; for a local production preview: `npm run preview`.

The React + TypeScript frontend is built with Vite. Custom responsive CSS implements the editorial dark/light design with no external image or font dependencies. The initial dashboard is a deterministic synthetic browser-side demonstration; the full Streamlit application is planned separately.

## Deploy to Netlify

Import this private GitHub repository in Netlify. Root `netlify.toml` sets the base directory to `website`, the build to `npm run build`, and the publish directory to `dist`. Verify the project is private for review before enabling public visitor access. Do not commit `.netlify/state.json`.

## Repository structure

- `website/src/content.ts`: professional content and links.
- `website/src/demo.ts`: deterministic illustrative analytics sample.
- `website/src/main.tsx`: content, interactive preview and page composition.
- `website/src/styles.css`: responsive visual design and light/dark themes.
- `website/public/tarifur-rahman-resume.pdf`: public-facing résumé draft, without private phone or email.
- `docs/analytics-lab.md`: planned Python / DuckDB / dbt / Streamlit project.

Review all employer labels, published accomplishments, public résumé text and case-study descriptions before publishing. No company data, internal SQL or credentials are included.
