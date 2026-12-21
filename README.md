# Sakhr Alhetar — Portfolio

[![Live Site](https://img.shields.io/badge/Live-sakhr.vercel.app-111111?style=flat-square)](https://sakhr.vercel.app)
[![Languages](https://img.shields.io/badge/Languages-EN%20%2F%20AR%20(RTL)-2563eb?style=flat-square)](https://sakhr.vercel.app)
[![Architecture](https://img.shields.io/badge/Architecture-Single--File%20Static-16a34a?style=flat-square)](#architecture)

![Sakhr Alhetar Portfolio Preview](./og-image.png)

Bilingual (**English / Arabic**) Arabic-first personal portfolio showcasing native iOS, macOS, and web tools.

> **بالعربية:** الموقع الشخصي ثنائي اللغة (عربي / إنجليزي) مع دعم كامل لاتجاه `RTL/LTR`، يعرض أبرز تطبيقات iOS وmacOS والويب، ومبني كموقع ثابت ذاتي الاكتفاء (`Single-File Static Site`) بدون خطوة بناء أو اعتماد على CDN خارجي.

---

## Featured Projects

| # | Project | Platform & Status | Description | Links |
| :-: | :--- | :--- | :--- | :--- |
| 01 | **Musaidi** | iOS · `v1.4.8` · Released | Arabic-first iPhone assistant turning natural Arabic speech and text into organized notes, tasks, and reminders (`SwiftUI`, `SwiftData`, `Gemini`). | [GitHub](https://github.com/sakrfaisal/musaidi) |
| 02 | **BidiFix** | macOS Menu Bar · `v1.1.0` · Downloadable | Lightweight macOS menu bar utility that fixes broken mixed Arabic/English text direction and alignment (`Swift`, `Unicode BiDi`). | [GitHub](https://github.com/sakrfaisal/BidiFix) |
| 03 | **Orood** | Web · Beta · In Development | Interactive price proposals as living web pages instead of static PDFs — clients toggle options, see live totals, and sign (`TypeScript`, `React`, `RTL/BiDi`). | — |
| 04 | **Turkish Study Notebook** | Web App · Live | Arabic-language study companion for learning Turkish without double translation. | [Live](https://turkish-course-sums.vercel.app/) · [GitHub](https://github.com/sakrfaisal/turkish-course-sums) |
| 05 | **QuranChroma** | macOS · Now Building | Native Mac mini-editor for Quran verse videos — trim, sync chroma overlays, reframe, and export frame-perfect clips (`SwiftUI`, `FFmpeg`). | — |

---

## Architecture

This portfolio is intentionally shipped as a **self-contained, zero-build static site**:

- **Single-file bundle (`index.html`)**: Markup, styles, scripts, and self-hosted fonts are inlined so the page loads with **zero external CDN requests**.
- **Bilingual & BiDi-first**: Instant `EN / AR` switching with full `RTL/LTR` direction handling and persisted preference.
- **Typography**: Self-hosted `Anton`, `IBM Plex Mono`, `IBM Plex Sans Arabic`, and `Noto Kufi Arabic`.
- **Motion & Accessibility**: Smooth scrolling and scroll choreography powered by `GSAP`, `ScrollTrigger`, and `Lenis`, respecting `prefers-reduced-motion`.
- **Security & Caching**: Configured via [`vercel.json`](./vercel.json) (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Cache-Control` for `og-image.png`).

---

## Repository Structure

```text
.
├── .gitignore      # Git ignore rules
├── .vercelignore   # Files excluded from static Vercel deployment
├── AGENTS.md       # Contributor & agent guidelines and invariants
├── index.html      # Complete self-contained bilingual portfolio (HTML/CSS/JS + inlined fonts & motion libs)
├── og-image.png    # Open Graph / social preview image (1200×630)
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
