# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: Prospective subscription clients (founders, solo operators, small teams) evaluating Yulun's productized AI design-and-development workflow through real, live deployed web applications.
- Secondary: Visitors, peers, and Yulun (`allenyummy`) exploring and launching the live portfolio applications directly.

## Product Purpose

Serve as Yulun's high-conversion personal portfolio and productized-AI entry portal (`https://allenyummy.github.io/whoami/`), proving execution quality through live, clickable web applications (`lets-xiangqi`, `lets-stock`, `lets-zone`, `startup-notes`, and future releases) and converting interested visitors into subscription-based AI development inquiries.

## Positioning

A Traditional Chinese editorial product showcase inspired by `anbon.tw/cases/`: instead of empty agency claims or a bare link list, real deployed applications with live screenshots, problem-solving narratives, and direct interactive access prove Yulun's ability to turn ideas into shipped software via AI workflows.

## Operating Context

- Existing codebase: Vue 3 + Vite 2 + TypeScript + Sass, built and deployed automatically to GitHub Pages (`gh-pages` branch) under base path `/whoami/` via `.github/workflows/deploy.yaml` (Node 16).
- Each listed app may live on its own domain or hosting platform rather than a single shared URL pattern.
- New apps will be added over time, so app entries should be data-driven and easy to extend without restructuring the page.

## Capabilities and Constraints

- Must run cleanly as a static Vite SPA under `/whoami/` base path on GitHub Pages.
- Preserve existing `npm run build` (`vue-tsc --noEmit && vite build`) and TypeScript/ESLint/Prettier setup.
- Confirmed initial apps (from GitHub `allenyummy`):
  - `lets-xiangqi` — `https://allenyummy.github.io/lets-xiangqi/` (Face-to-face Chinese Chess)
  - `lets-stock` — `https://lets-stock.vercel.app` (Private family stock ledger)
  - `lets-zone` — `https://lets-zone-nine.vercel.app` (Street territory capture fitness app)
  - `startup-notes` — `https://allenyummy.github.io/startup-notes/` (YouTube 創業影片中英文筆記)

## Brand Commitments

- Keep existing personal assets and identity from `whoami` in a supporting role so the apps take center stage:
  - Avatar: `public/PhotoSticker.svg`
  - Bio: `"I'm Yulun. Being a reader and developer and delivering impacts on society."`
  - Social links: GitHub (`https://github.com/allenyummy`), LinkedIn (`https://www.linkedin.com/in/yulun-chiang/`), Medium (`https://medium.com/@allenyummy`), Gmail (`chiangyulun0914@gmail.com`)
  - Copyright: `Copyright © <year> Yu-Lun Chiang. All rights reserved.`

## Evidence on Hand

- Existing personal assets in `public/`: `PhotoSticker.svg`, `iconmonstr-github-3.svg`, `iconmonstr-linkedin-3.svg`, `iconmonstr-medium-3.svg`, `iconmonstr-gmail-3.svg`, and favicon/PWA icons.
- Confirmed initial app slugs and live URLs: `lets-xiangqi`, `lets-stock`, `lets-zone`.
- Absences (do not fabricate): app screenshots, live metrics/user counts, release dates, or external URLs not supplied by the user.

## Product Principles

1. **Apps lead, identity supports**: Visitors should immediately see and launch the `lets-*` applications; personal bio and social links anchor the page without competing with the portal.
2. **Built to grow**: Adding a fourth, fifth, or tenth app should feel natural in both code (single data source) and layout (graceful scaling beyond 3 items).
3. **Truthful over flashy**: Never invent fake metrics, descriptions, or URLs; clearly flag any placeholder data waiting on the user.
4. **Fast personal launchpad**: Minimal friction from landing to opening an app across desktop and mobile.
