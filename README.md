# Sakhr Alhetar — Portfolio

[![Live Site](https://img.shields.io/badge/Live-sakhr.vercel.app-111111?style=flat-square)](https://sakhr.vercel.app)
[![Languages](https://img.shields.io/badge/Languages-EN%20%2F%20AR%20(RTL)-2563eb?style=flat-square)](https://sakhr.vercel.app)
[![Architecture](https://img.shields.io/badge/Architecture-Zero--Build%20Static-16a34a?style=flat-square)](#architecture)

![Sakhr Alhetar Portfolio Preview](./og-image.png)

Bilingual (**English / Arabic**) Arabic-first personal portfolio showcasing native iOS, macOS, and web tools.

> **بالعربية:** الموقع الشخصي ثنائي اللغة (عربي / إنجليزي) مع دعم كامل لاتجاه `RTL/LTR`، يعرض أبرز تطبيقات iOS وmacOS والويب، مع نوافذ تفاصيل المشاريع (`Case Studies`) ومختبر `Bidi` التفاعلي، ومبني كموقع ثابت بدون خطوة بناء أو اعتماد على CDN خارجي.

---

## Featured Projects

| # | Project | Platform & Status | Description | Links |
| :-: | :--- | :--- | :--- | :--- |
| 01 | **Musaidi** | iOS · `v1.4.8` · Released | Arabic-first iPhone assistant turning natural Arabic speech and text into organized notes, tasks, and reminders (`SwiftUI`, `SwiftData`, `Gemini`). | [GitHub](https://github.com/sakrfaisal/musaidi) |
| 02 | **BidiFix** | macOS Menu Bar · `v1.1.0` · Downloadable | Lightweight macOS menu bar utility that fixes broken mixed Arabic/English text direction and alignment (`Swift`, `Unicode BiDi`). | [GitHub](https://github.com/sakrfaisal/BidiFix) |
| 03 | **ParcelPair** | Web App · PWA · Live | Browser-local vector PDF splitter and cropper for `4×6` thermal shipping labels and packing slips with zero uploads (`JavaScript`, `Vite`, `pdf-lib`, `Cloudflare Workers`). | [Live](https://app.parcelpair.workers.dev/) · [GitHub](https://github.com/sakrfaisal/parcel-pair) |
| 04 | **Anki Toolbox** | Web Workbench · Live | Local-first privacy-focused workbench to edit, inspect, convert, and diff Anki `.apkg` decks in browser memory (`TypeScript`, `Vite`, `sql.js WASM`, `Cloudflare Workers`). | [Live](https://app.ankitoolbox.workers.dev/) · [GitHub](https://github.com/sakrfaisal/anki-toolbox) |
| 05 | **Afaq Studio** | Client Site · Live | Arabic-first RTL showcase website for handmade digital invitations with sealed-envelope intro, interactive card deck, and WhatsApp ordering (`React`, `TypeScript`, `Cloudflare Workers`). | [Live](https://web.afaq-studio.workers.dev/) |
| 06 | **Turkish Study Notebook** | Web App · Live | Arabic-language study companion for learning Turkish without double translation. | [Live](https://turkish-course-sums.vercel.app/) · [GitHub](https://github.com/sakrfaisal/turkish-course-sums) |

---

## Architecture

This portfolio is intentionally shipped as a **self-contained, zero-build static site**:

- **Lightweight HTML shell (`index.html`) + local immutable assets (`/assets/`)**: Fonts (`WOFF2`) and motion libraries (`GSAP`, `ScrollTrigger`, `Flip`, `Lenis`) are self-hosted locally so the page loads fast with **zero external CDN requests** and long-lived browser caching.
- **Bilingual & BiDi-first**: Instant `EN / AR` switching with full `RTL/LTR` direction handling, URL hash support (`#ar`), and persisted `localStorage` preference.
- **Interactive Proof of Work**: Native `<dialog>` Case Studies with engineering decisions for each project, plus an interactive BiDi Lab supporting presets and custom user sentences.
- **SEO & Accessibility**: Includes `JSON-LD` structured data, `sitemap.xml`, skip navigation link, responsive `<nav>` + mobile drawer, print stylesheet (`@media print`), WCAG AA contrast, and `prefers-reduced-motion` support.
- **Security & Caching**: Configured via [`vercel.json`](./vercel.json) (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: immutable` for `/assets/*`).

---

## Repository Structure

```text
.
├── assets/
│   ├── fonts/      # Self-hosted WOFF2 subsets (Anton, IBM Plex Mono, IBM Plex Sans Arabic, Noto Kufi Arabic)
│   └── vendor/     # Self-hosted GSAP, ScrollTrigger, Flip, and Lenis
├── .gitignore      # Git ignore rules
├── .vercelignore   # Files excluded from static Vercel deployment
├── AGENTS.md       # Contributor & agent guidelines and invariants
├── index.html      # Bilingual portfolio markup, styles, SEO/JSON-LD, and app logic
├── og-image.png    # Open Graph / social preview image (1200×630)
├── sitemap.xml     # Search engine sitemap
├── vercel.json     # Static hosting config, clean URLs, and HTTP security/cache headers
├── robots.txt      # Search engine crawler rules
└── README.md       # Project documentation
```

---

## Local Preview

No build step or package installation is required. Serve the repository root with any static server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000`.

---

## Deployment

Deployed automatically as a static site on **Vercel** (`framework: null`, `outputDirectory: "."`) at [sakhr.vercel.app](https://sakhr.vercel.app).

---

## Contact

- Website: [sakhr.vercel.app](https://sakhr.vercel.app)
- Email: [alhetar.sakhr@gmail.com](mailto:alhetar.sakhr@gmail.com)
- GitHub: [@sakrfaisal](https://github.com/sakrfaisal)
- X: [@dev_sakhr](https://x.com/dev_sakhr)

---

## Usage Note

This repository holds the personal portfolio and identity of **Sakhr Alhetar**. You are welcome to explore the architecture for inspiration, but please do not copy the personal content, branding, or project assets as your own.
