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
| `/` | `Anton` / `Bodoni Moda` | Bilingual EN/TH hero name switch, parallax cutout portrait over a harbour skyline canvas, viaduct train study, interactive 3-milestone rail (scroll-linked on mobile), and 4 terminal explore panes |
| `/about` | `Cinzel` + italic serif | Centered narrative monograph over a desert skyline canvas and closing editorial quote |
| `/experience` | `Barlow Condensed` italic | Typographic date marks (`2021 / 2023`, `Mar–Jun / 2023`, `Part-Time`) paired with uniform `16:9` ASCII scenes (TypeScript rate limiter, Golden Gate fog, neon rain) |
| `/projects` | `Big Shoulders Display` | Eight builds—led by TAeOH, MONO/VAULT, Hall of Fame, and Hotel Self Check-in—each paired with a custom live ASCII canvas inside an identical `16:10` stage |
| `/skills` | `Chakra Petch` + `&` | 2×2 domain matrix, interactive DNS trace terminal scene, and work summary |
| `/contact` | `Playfair Display` | Direct mail/phone actions, structured details panel, and live direct-chat ASCII scene |

---

### Design Notes

- **Locked nocturnal palette** — `#01040e` ground, `#090a0e` mist, `#d9e2e7` slate, `#dbd7c8` sand, `#b6815b` / `#cf8d5c` caramel, plus matte terminal accents (`#73c0d8` cyan, `#7ec699` sage). Locked via `color-scheme: only dark`, `darkreader-lock`, and light/dark `theme-color` tags so Chrome, Brave, Vivaldi, Firefox, Zen, and Safari render the same ink and scrollbars regardless of OS theme.
- **Procedural ASCII engine** — 16 canvas scenes plus 4 terminal cover loops share `AsciiScene.jsx`, `AsciiGrid.js`, `canvasSurface.js`, `canvasLoop.js`, and `canvasPause.js`. Frames paint only changed glyph cells in 16-row chunks, pause automatically when scrolled offscreen or hidden in a background tab, redraw after webfonts settle, and freeze cleanly to a single still frame under `prefers-reduced-motion: reduce`.
- **Single-line page titles** — Every inner page uses a topic-matched display face on one unified line paired with an inline `❯ cd ~/...` shell prompt and bilingual Thai toggle (`Noto Sans Thai`).
- **Strict CSP** — `index.html` enforces `style-src 'self' https://fonts.googleapis.com` and loads `src/styles.css` directly via `<link>` (so CSS-only edits during `npm run dev` need a hard refresh with `Ctrl+Shift+R`).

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
npm run test:e2e   # build dist/ and run 15 Playwright + Axe WCAG 2.1 A/AA checks
```

First time running browser tests on a machine:

```sh
npx playwright install chromium
```

---

### Editing Content

Most copy, links, and metadata live in [`src/data/portfolio.js`](src/data/portfolio.js):

- `projects` — featured builds, stacks, demo URLs, and GitHub links
- `skillGroups` — skill categories and pills on `/skills`
- `contactInfo` — email, phone, location, availability, and GitHub profile
- `pageMetadata` — per-route `<title>` and `<meta name="description">`
- `nav` — desktop and mobile navigation entries

Page-specific layouts live in `src/pages/`, ASCII scenes in `src/components/`, and the hero portrait at `public/images/phawat-cutout.png`.

---

### Build & Deployment

GitHub Pages serves static files without server-side rewrites. On `postbuild`, [`scripts/copy-404.mjs`](scripts/copy-404.mjs) generates per-route `index.html` files (with route-specific `<title>`, Open Graph tags, and canonical URLs) alongside a `404.html` SPA fallback, while `src/main.jsx` normalizes trailing slashes before React Router mounts.

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm audit --omit=dev --audit-level=high`
2. `npm run build`
3. `npm run test:e2e` (all 6 routes across `320px`–`1440px`, WCAG 2.1 A/AA, reduced-motion, keyboard focus, and light/dark browser theme lock)
4. Publish `dist/` to GitHub Pages
