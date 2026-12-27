# Portfolio

**[→ View the live site](https://madb0i.github.io/Portfolio/)**

Personal developer portfolio for Rupjyoti Talukdar ([@MadB0i](https://github.com/MadB0i)) — independent software developer building offline security LLMs, developer tools, AI agent security systems, and mobile apps. Built with a **Dark Systems Craft** visual identity: zero-bloat vanilla ES modules, modular CSS tokens, device-aware screenshot frames, and minimal accessible motion.

## Highlights

- **Offline Security LLMs** — `Mahoraga-4B-Sec-Distill-GGUF` & `Coding Agent Security 3B` (3,600+ Hugging Face downloads, +20.3 pts on a 40-case AppSec benchmark, 7/7 domains won)
- **ShipSafe** — Local-first VS Code / Cursor security extension (v0.3.1, 24 rules, 320+ downloads)
- **KAVACH + KavachBench** — Default-deny Rust AI agent runtime (688 tests, Zenodo DOI `10.5281/zenodo.23051753`)
- **AxomQuest** — Flutter + Firebase exam-prep Android app live on Google Play (245+ installs, 200+ mock tests)
- **AstroTrust + AstroGuard** — Multi-cohort AI safety research (93 sessions, Zenodo DOI `10.5281/zenodo.24623712`)
- **C.U.R.E** — Portable offline Windows security & storage toolkit (Rust + Tauri, 680+ tests)

## Structure

```text
index.html                                  — semantic landmarks, SEO/OG/Twitter metadata, drawer & lightbox shell
src/main.js                                 — category filters, roving-tabindex tabs, keyboard lightbox, drawer & copy-email
src/data/portfolio.js                       — single source of truth for profile, metrics, projects, research, experience & skills
src/components/render.js                    — DOM renderers with device-aware frames and benchmark telemetry panel
src/motion/effects.js                       — lightweight IntersectionObserver reveals (reduced-motion safe)
src/styles/tokens.css                       — Dark Systems Craft color, typography, spacing & motion tokens
src/styles/main.css                         — modular stylesheet (zero framework overhead)
src/assets/projects/                        — 13 WebP screenshots and research figures
public/favicon.svg                          — RT monogram SVG favicon
public/og-image.png                         — 1200×630 social share preview
public/Rupjyoti_Talukdar_Resume_Updated.pdf — downloadable resume PDF
.github/workflows/deploy.yml                — auto-build and GitHub Pages deploy on push to main
```

## Stack

Vite + Vanilla ES modules + Modular CSS. Zero runtime frameworks or animation libraries (no React, Tailwind, GSAP, or Lenis).

## Running locally

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy

Pushes to `main` automatically build and deploy to GitHub Pages via `.github/workflows/deploy.yml` with `base: '/Portfolio/'`.

## License

MIT
