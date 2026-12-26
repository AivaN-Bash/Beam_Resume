```text
╭──────────────────────────────────────────────────────────────────╮
│  ❯ cd ~/beam-resume                                         zsh  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│   PHAWAT TANAJIRANON                                             │
│   Customer service experience · Computer Science foundation      │
│                                                                  │
│   live   https://aivan-bash.github.io/Beam_Resume/               │
│   stack  React 19 · React Router 7 · Vite 7 · Playwright + Axe   │
│   theme  locked dark (#01040e) · caramel (#b6815b) · ANSI tones  │
│                                                                  │
╰──────────────────────────────────────────────────────────────────╯
```

A personal portfolio built around procedural ASCII canvas scenes, editorial typography, and restraint—no UI framework, no animation library, and no light/dark drift across browsers.

---

### Routes

| Path | Voice | What lives there |
| :--- | :--- | :--- |
| `/` | `Anton` / `Bodoni Moda` | Twin-blade cut-in intro (`CutInLoader`), bilingual EN/TH hero name switch, parallax cutout portrait over a harbour skyline canvas, viaduct train study, interactive 3-milestone rail with a desktop matte terminal pane (scroll-linked on mobile), and 4 terminal explore panes |
| `/about` | `Cinzel` + italic serif | Centered narrative monograph over a desert skyline canvas and closing editorial quote |
| `/experience` | `Barlow Condensed` italic | Typographic date marks (`2021 / 2023`, `Mar–Jun / 2023`, `Part-Time`) paired with uniform `16:9` ASCII scenes (TypeScript rate limiter, Golden Gate fog, neon rain) |
| `/projects` | `Big Shoulders Display` | Eight builds—led by TAeOH, MONO/VAULT, Hall of Fame, and Hotel Self Check-in—with category filters (`All`, `Full-Stack`, `Web Apps`, `Other`) and a custom live ASCII canvas inside each `16:10` stage |
| `/skills` | `Chakra Petch` + `&` | 2×2 domain matrix, interactive DNS trace terminal scene, and work summary |
| `/contact` | `Playfair Display` | Direct mail/phone actions, structured details panel with one-click email copy-to-clipboard, and live direct-chat ASCII scene |

---

### Design & Architecture Notes

- **Locked nocturnal palette & print sheet** — `#01040e` ground, `#090a0e` mist, `#d9e2e7` slate, `#dbd7c8` sand, `#b6815b` / `#cf8d5c` caramel, plus matte terminal accents (`#73c0d8` cyan, `#7ec699` sage). Locked via `color-scheme: only dark`, `darkreader-lock`, and light/dark `theme-color` tags so Chrome, Brave, Vivaldi, Firefox, Zen, and Safari render the same ink and scrollbars regardless of OS theme. Responsive rules live in `src/responsive.css`, and `@media print` in `src/styles.css` strips canvas chrome for clean resume printing.
- **Procedural ASCII engine** — 16 canvas scenes, 4 terminal explore cover loops (`ExploreAsciiCover.jsx`), and the header brand mascot (`PuppyMascot.jsx`) share `AsciiScene.jsx`, `AsciiGrid.js`, `canvasSurface.js`, `canvasLoop.js`, and `canvasPause.js`. Frames paint only changed glyph cells in 16-row chunks, pause when scrolled offscreen or hidden in a background tab, redraw after webfonts settle, and freeze cleanly to a single still frame under `prefers-reduced-motion: reduce`.
- **Motion, scroll reveal & prefetching** — `CutInLoader.jsx` runs a timed initial home intro (skipped under reduced motion and in-app navigation). `useScrollReveal.js` uses two `IntersectionObserver` instances with hysteresis so blocks reveal smoothly when entering the viewport, stay visible when scrolled past the top, and reset for replay only after dropping completely below the viewport. `useTimelineScroll.js` drives the mobile scroll-linked milestone rail and keyboard controls, while `src/utils/routePrefetch.js` prefetches lazy route chunks on pointer hover and keyboard focus.
- **Single-line page titles** — Every inner page uses a topic-matched display face on one unified line paired with an inline `❯ cd ~/...` shell prompt and bilingual Thai toggle (`Noto Sans Thai`).
- **Strict CSP** — `index.html` enforces `style-src 'self' https://fonts.googleapis.com` and loads `src/styles.css` and `src/responsive.css` directly via `<link>` (so CSS-only edits during `npm run dev` need a hard refresh with `Ctrl+Shift+R`).

---

### Local Development

Requires Node.js LTS (CI builds on Node 24).

```sh
npm ci
npm run dev        # http://127.0.0.1:5174
```

Other scripts:

```sh
npm run dev:lan    # expose dev server on local network
npm run build      # bundle dist/ + generate static GitHub Pages routes
npm run preview    # serve dist/ locally
npm run test:e2e   # build dist/ and run 16 Playwright + Axe WCAG 2.1 A/AA checks
```

First time running browser tests on a machine:

```sh
npx playwright install chromium
```

---

### File Map & Editing Content

- [`src/data/portfolio.js`](src/data/portfolio.js) — `projects`, `skillGroups`, `contactInfo`, `pageMetadata`, and `nav`
- [`src/data/home.js`](src/data/home.js) — homepage `exploreCards`, `credentialMilestones`, and `marqueeItems`
- `src/pages/` — lazy-loaded route views (`Home`, `About`, `Experience`, `Projects`, `Skills`, `Contact`)
- `src/components/` — layout (`SiteLayout`, `Page`, `BackToTop`, `CutInLoader`), ASCII canvas engine and scenes, and hooks (`useScrollReveal.js`, `useTimelineScroll.js`, `useScrollParallax.js`, `useBilingualToggle.js`, `useCompactViewport.js`)
- [`src/utils/routePrefetch.js`](src/utils/routePrefetch.js) — lazy route loaders and hover/focus prefetch cache
- [`src/styles.css`](src/styles.css) & [`src/responsive.css`](src/responsive.css) — design tokens, components, `@media print`, and responsive breakpoints
- `public/images/phawat-cutout.png` — hero portrait asset

---

### Build & Deployment

The project supports dual static deployment from the same repository:

- **GitHub Pages** — `vite.config.js` builds with `base: "/Beam_Resume/"` outside Vercel. On `postbuild`, [`scripts/copy-404.mjs`](scripts/copy-404.mjs) generates per-route `index.html` files (with route-specific `<title>`, Open Graph tags, and canonical URLs) alongside a `404.html` SPA fallback, while `src/main.jsx` normalizes trailing slashes before React Router mounts.
- **Vercel** — when `process.env.VERCEL` is set, `vite.config.js` builds with `base: "/"` and [`vercel.json`](vercel.json) serves `dist/` with `cleanUrls` and an `/index.html` SPA rewrite.

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm audit --omit=dev --audit-level=high`
2. `npm run build`
3. `npm run test:e2e` (all 6 routes across `320px`–`1440px`, WCAG 2.1 A/AA, reduced-motion, keyboard focus, scroll-reveal replay, and light/dark browser theme lock)
4. Publish `dist/` to GitHub Pages
