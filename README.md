# Developer portfolio – Mohamed Fazil

Single-page portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type-check and production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm test` | Run the tests (Vitest) |
| `npm run lint` | Lint (oxlint) |
| `npm run og` | Redraw `public/og-image.png` (link-preview image) from the profile data |

## Content

All text, links and projects live in `src/data/profile.ts`.

## Deploying

Set `VITE_SITE_URL` to the live address (see `.env.example`) so link previews, the canonical link and the sitemap use it.
