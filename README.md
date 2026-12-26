# Sakhr Alhetar — Portfolio

[![Live Site](https://img.shields.io/badge/Live-sakhr.vercel.app-111111?style=flat-square)](https://sakhr.vercel.app)
[![Languages](https://img.shields.io/badge/Languages-EN%20%2F%20AR%20(RTL)-2563eb?style=flat-square)](https://sakhr.vercel.app/ar/)
[![Architecture](https://img.shields.io/badge/Architecture-Zero--Build%20Static-16a34a?style=flat-square)](#architecture)

![Sakhr Alhetar Portfolio Preview](./og-image.png)

Bilingual (**English / Arabic**) Arabic-first personal portfolio showcasing native iOS, macOS, and web tools, with dedicated SEO-indexed routes for `/` (EN) and `/ar/` (AR).

> **بالعربية:** الموقع الشخصي ثنائي اللغة (عربي / إنجليزي) مع صفحتين مفهرستين (`/` للإنجليزية و `/ar/` للعربية)، ودعم كامل لاتجاه `RTL/LTR`، يعرض أبرز تطبيقات iOS وmacOS والويب، مع نوافذ تفاصيل المشاريع (`Case Studies`) مدعومة بلقطات فعلية ومقاييس وروابط مباشرة، ومختبر `Bidi` التفاعلي مع نسخ محارف Unicode، وقسم الخدمات، ومبني كموقع ثابت بدون خطوة بناء أو اعتماد على CDN خارجي.

---

## Featured Projects

| # | Project | Platform & Status | Description | Links |
| :-: | :--- | :--- | :--- | :--- |
| 01 | **Musaidi** | iOS · `v1.4.8` · Released | Arabic-first iPhone assistant turning natural Arabic speech and text into organized notes, tasks, and reminders (`SwiftUI`, `SwiftData`, `Gemini`). | [Release](https://github.com/sakrfaisal/musaidi/releases/tag/v1.4.8) · [GitHub](https://github.com/sakrfaisal/musaidi) |
| 02 | **BidiFix** | macOS Menu Bar · `v1.1.0` · Downloadable | Lightweight macOS menu bar utility that fixes broken mixed Arabic/English text direction and alignment (`Swift`, `Unicode BiDi`). | [Download](https://github.com/sakrfaisal/BidiFix/releases/tag/v1.1.0) · [GitHub](https://github.com/sakrfaisal/BidiFix) |
| 03 | **ParcelPair** | Web App · PWA · Live | Browser-local vector PDF splitter and cropper for `4×6` thermal shipping labels and packing slips with zero uploads (`JavaScript`, `Vite`, `pdf-lib`, `Cloudflare Workers`). | [Live](https://app.parcelpair.workers.dev/) · [GitHub](https://github.com/sakrfaisal/parcel-pair) |
| 04 | **Anki Toolbox** | Web Workbench · Live | Local-first privacy-focused workbench to edit, inspect, convert, and diff Anki `.apkg` decks in browser memory (`TypeScript`, `Vite`, `sql.js WASM`, `Cloudflare Workers`). | [Live](https://app.ankitoolbox.workers.dev/) · [GitHub](https://github.com/sakrfaisal/anki-toolbox) |
| 05 | **Afaq Studio** | Client Site · Live | Arabic-first RTL showcase website for handmade digital invitations with sealed-envelope intro, interactive card deck, and WhatsApp ordering (`React`, `TypeScript`, `Cloudflare Workers`). | [Live](https://web.afaq-studio.workers.dev/) |
| 06 | **Turkish Study Notebook** | Web App · Live | Arabic-language study companion for learning Turkish without double translation (`Astro`, `TypeScript`). | [Live](https://turkish-course-sums.vercel.app/) · [GitHub](https://github.com/sakrfaisal/turkish-course-sums) |

---

## Architecture

This portfolio is intentionally shipped as a **self-contained, zero-build static site**:

- **Dual SEO-indexed shells (`/` & `/ar/`) + shared local assets (`/assets/`)**: Both English and Arabic routes ship pre-rendered HTML with `hreflang` alternates, localized `JSON-LD` structured data, and dedicated Open Graph cards (`og-image.png` / `og-image-ar.png`). Styles, scripts, fonts (`WOFF2`), project screenshots (`WebP`), and motion libraries (`GSAP`, `ScrollTrigger`, `Flip`, `Lenis`) are all served locally with **zero external CDN requests**.
- **Bilingual & BiDi-first**: Instant `EN / AR` switching via `/ar/` and `/` with full `RTL/LTR` handling, persisted `localStorage` preference, no reload flash, and connected Arabic typography (`letter-spacing: 0`).
- **Interactive Proof of Work**: Native `<dialog>` Case Studies with real WebP screenshots, factual highlights, direct release downloads, `?case=` shareable deep-links, and keyboard arrow navigation, plus an upgraded BiDi Lab that groups consecutive LTR runs and copies real Unicode isolate characters (`LRI`/`RLI`/`PDI`).
- **Services, Archive & Print/PDF**: Clear 4-card client services overview, clickable earlier web archive (with Live & GitHub links), and a built-in Save as PDF / Print button powered by `@media print`.
- **Performance & Security**: Viewport-gated marquees (`IntersectionObserver`), trimmed preloader timing, zero `innerHTML`, zero inline scripts/styles, and strict headers in [`vercel.json`](./vercel.json) (`Content-Security-Policy`, `HSTS`, `COOP`, `CORP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and scoped cache lifetimes).

---

## Repository Structure

```text
.
├── ar/
│   └── index.html      # Arabic-first SEO-indexed route (/ar/)
├── assets/
│   ├── app.js          # App interactivity, BiDi Lab, Case Studies, motion choreography
│   ├── boot.js         # Tiny synchronous language/preloader guard
│   ├── data.js         # Bilingual copy, project data, media metadata & instant i18n
│   ├── styles.css      # Shared editorial stylesheet & print styles
│   ├── fonts/          # Self-hosted WOFF2 subsets (Anton, IBM Plex Mono, IBM Plex Sans Arabic, Noto Kufi Arabic)
│   ├── projects/       # Optimized local WebP project screenshots
│   └── vendor/         # Self-hosted GSAP, ScrollTrigger, Flip, and Lenis
├── .gitignore          # Git ignore rules
├── .vercelignore       # Files excluded from static Vercel deployment
├── AGENTS.md           # Contributor & agent guidelines and invariants
├── index.html          # English-first SEO-indexed route (/)
├── og-image.png        # English Open Graph / social preview image (1200×630)
├── og-image-ar.png     # Arabic Open Graph / social preview image (1200×630)
├── sitemap.xml         # Search engine sitemap with hreflang alternates
├── vercel.json         # Static hosting config, clean URLs, CSP/security & cache headers
├── robots.txt          # Search engine crawler rules
└── README.md           # Project documentation
```

---

## Local Preview

No build step or package installation is required. Serve the repository root with any static server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000` (EN) or `http://localhost:8000/ar/` (AR).

---

## Deployment

Deployed automatically as a static site on **Vercel** (`framework: null`, `outputDirectory: "."`) at [sakhr.vercel.app](https://sakhr.vercel.app).

---

## Contact

- Website: [sakhr.vercel.app](https://sakhr.vercel.app) ([العربية](https://sakhr.vercel.app/ar/))
- Email: [alhetar.sakhr@gmail.com](mailto:alhetar.sakhr@gmail.com)
- GitHub: [@sakrfaisal](https://github.com/sakrfaisal)
- X: [@dev_sakhr](https://x.com/dev_sakhr)

---

## Usage Note

This repository holds the personal portfolio and identity of **Sakhr Alhetar**. You are welcome to explore the architecture for inspiration, but please do not copy the personal content, branding, or project assets as your own.
