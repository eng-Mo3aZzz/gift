## Project rules

- The whole experience is one route (`src/routes/index.tsx`) driven by a scene state in `src/components/surprise/Surprise.tsx`; add scenes there, not routes. Why: it is a single linear gift, with no navigation.
- Decoration (petals, sparkles, confetti) uses `seeded()` from `src/lib/seeded.ts`, never `Math.random()` at render. Why: the page is server-rendered and must hydrate identically.
- The certificate is drawn on a canvas in `src/lib/certificate.ts` and the same canvas is the download. Why: the saved image must match the screen exactly.
- Animations and decorative shapes live as classes in `src/styles.css` built on its colour tokens; components carry no hard-coded colours (the certificate canvas is the one exception).
