# Sanjida Portfolio

Personal portfolio site for **Sanjida Akter** — research and work across AI, public health, data science and technology for social impact.

A single-page application with a fixed profile sidebar and five routed sections: About, Resume, Portfolio, Art, and Contact. All content is authored as typed data modules under `src/data/`, so updating the site means editing structured data rather than markup.

- **Live site:** https://te9bot.github.io/Sanjida-Portfolio/
- **Repository:** https://github.com/te9bot/Sanjida-Portfolio

## Tech stack

| Purpose | Choice |
| --- | --- |
| UI library | React 18 |
| Language | TypeScript 5 (strict) |
| Build tool | Vite 5 |
| Routing | React Router 6 (`BrowserRouter`) |
| Styling | Hand-written CSS with custom-property design tokens |
| Hosting | GitHub Pages via GitHub Actions |

No CSS framework and no component library — the design system lives in `src/styles/tokens.css` and the four stylesheets layered on top of it.

## Project structure

```
src/
  components/   Reusable UI: Sidebar, Navbar, Timeline, ProjectCard, Reveal, Icon
  data/         Typed content modules (profile, about, resume, portfolio, art)
  pages/        One component per route
  styles/       tokens -> base -> layout -> components -> pages
public/         Static assets copied verbatim (profile photo, favicon)
reference/      Design reference screenshots, not shipped in the build
```

## Local development

Requires Node.js 20 or newer.

```bash
git clone https://github.com/te9bot/Sanjida-Portfolio.git
cd Sanjida-Portfolio
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement |
| `npm run build` | Type-check with `tsc -b`, then produce a production build in `dist/` |
| `npm run preview` | Serve the built `dist/` locally to verify a production build |
| `npm run typecheck` | Run the TypeScript project references check on its own |

## Build and deployment

```bash
npm run build     # outputs to dist/
npm run preview   # serves the build at http://localhost:4173/Sanjida-Portfolio/
```

Deployment is automatic: every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages through the official Pages deployment action. No `gh-pages` branch is involved, and `dist/` is never committed.

### Base path

GitHub Pages serves the site from a repository subpath (`/Sanjida-Portfolio/`) rather than a domain root, so asset URLs need that prefix. `vite.config.ts` reads it from the `BASE_PATH` environment variable and falls back to `/Sanjida-Portfolio/`:

```bash
BASE_PATH=/ npm run build   # build for a root domain instead
```

React Router picks the same value up through `import.meta.env.BASE_URL`, and any code referencing a file in `public/` should do the same:

```ts
photo: `${import.meta.env.BASE_URL}profile/sanjida-akter.webp`
```

### Deep links

GitHub Pages has no SPA rewrite rule, so a hard refresh on `/resume` would otherwise 404. The build emits a copy of `index.html` as `404.html`; Pages serves it for unknown paths, the app boots, and React Router resolves the real route from the URL.

## License

All rights reserved. The content, résumé details, artwork and photography belong to Sanjida Akter.
