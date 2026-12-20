# Trailmates website

React + Vite + TypeScript. Node 22 (see `.nvmrc`; Node 20 or newer works).

```sh
npm install
npm run dev      # local site
npm test         # Vitest + Testing Library
npm run lint
npm run build    # type check + production build into dist/ (also writes 404.html for GitHub Pages deep links)
```

## The look

All colours, fonts, type sizes, spacing, radii and shadows live in **`src/styles/tokens.css`**.
Rule: use the tokens (`var(--color-primary)`, `var(--space-4)` …), never raw colours or sizes.
`src/tokens.test.ts` fails if another CSS file writes a raw colour or font family.

Shared pieces: `src/components/` (Layout, Header, Footer, Button, TripCard). Pages: `src/pages/`.
Routes: `src/routes.tsx` (used by the app and the tests). Sample trips: `src/data/trips.ts` (made-up content).
