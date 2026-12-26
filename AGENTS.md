# AGENTS.md — Sakhr Alhetar Portfolio

## Overview & Active Version
- The repository root **is** the single canonical production portfolio — a self-contained static site with **zero build step** and **zero external CDN requests**.
- Do not create nested version folders (`v2`, `v3`, etc.).

## Key Files
- `index.html` — English-first canonical portfolio (`/`) with semantic markup, SEO metadata, `hreflang` links, `JSON-LD` structured data, native `<dialog>` Case Studies, interactive Bidi Lab, Services section, clickable Earlier archive, and links to local assets.
- `ar/index.html` — Arabic-first canonical portfolio (`/ar/`, `dir="rtl"`) sharing the same local CSS/JS/fonts/media assets, with Arabic SEO metadata, `hreflang` links, Arabic `JSON-LD`, and `og-image-ar.png`.
- `assets/styles.css` — Shared stylesheet (fonts, editorial theme, responsive nav, Case Study gallery/stats, Services, Archive, print styles, and CSP-safe utility classes).
- `assets/boot.js` — Tiny synchronous `<head>` script that resolves initial language (`#ar`/`?lang=ar`, `/ar/`, `localStorage`) before first paint and skips the preloader on repeat visits or `?case=` deep-links.
- `assets/data.js` — Bilingual copy dictionary (`EN / AR`), project Case Study data (highlights, local WebP media metadata, direct release links), Bidi Lab presets, and instant pre-vendor translation helper.
- `assets/app.js` — Client interactivity with zero `innerHTML`: Bidi Lab grouped LTR run tokenizer + Unicode isolate copy, Case Study `<dialog>` gallery/deep-links/keyboard arrows/copy-link, viewport-gated marquees (`IntersectionObserver`), `/ar/` URL sync, GSAP choreography, and Print/PDF trigger.
- `assets/fonts/` — Self-hosted `WOFF2` font subsets (`Anton`, `IBM Plex Mono`, `IBM Plex Sans Arabic`, `Noto Kufi Arabic`).
- `assets/vendor/` — Self-hosted motion libraries (`gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`, `lenis.min.js`).
- `assets/projects/` — Optimized local WebP screenshots for Case Study dialogs (`musaidi-*.webp`, `bidifix.webp`, `parcelpair.webp`, `ankitoolbox.webp`, `afaq.webp`, `turkish.webp`).
- `og-image.png` / `og-image-ar.png` — Social preview / Open Graph cards (`1200×630`) for `EN` and `AR`. Regenerate if branding, hero copy, or featured projects change.
- `sitemap.xml` — XML sitemap with `xhtml:link` `hreflang` alternates for `/` and `/ar/`.
- `vercel.json` — Static hosting configuration (`framework: null`, `outputDirectory: "."`), clean URLs, strict CSP + HSTS/COOP/CORP/security headers, and scoped cache headers for `/assets/*`.
- `robots.txt` — Search engine crawler rules referencing `sitemap.xml`.
- `.vercelignore` — Excludes internal documentation and dotfiles from static deployment.
- `.gitignore` — Excludes OS files, local Vercel metadata, env files, and logs from Git.

## Local Preview
No installation or build step is required. Serve the repository root locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` (EN) or `http://localhost:8000/ar/` (AR).

## Content & Design Invariants
- Arabic name is strictly **صخر الهتار** (never `الحيتار`).
- Default language on `/` first visit is pure English (`LTR`). Arabic (`dir="rtl"`) activates on `/ar/`, or via the language toggle, `#ar`, `?lang=ar`, or saved `localStorage` preference on `/`. Direct visits to `/ar/` stay in Arabic unless `#en` or `?lang=en` is explicitly passed. Arabic glyphs stay connected (`letter-spacing: 0`).
- Preserve the animation-first editorial system (`#0a0a0a` / `#edece6` / `#ff4d00`, preloader `#loader`, `#wipe` language transition, native sticky `.manifesto-sticky` word lighting, stacked `.panel` with `.p-scrim`, native `<dialog>` Case Studies, Bidi Lab with presets/custom input/copy Unicode, marquees, precision `#cursor`, Services, and Journey timeline). Never strip features or animations to work around bugs.
- Zero inline JavaScript (other than `application/ld+json`) and zero static inline styles so strict `Content-Security-Policy` stays enforced.
- Regenerate `og-image.png` and `og-image-ar.png` (`1200×630`) if branding, hero copy, or featured projects change.

## Acceptance Test
Verify on both Desktop (`1440×900`) and Mobile (`390×844`) in both `EN` (`/`) and `AR` (`/ar/`) with `vercel.json` headers (including CSP) and a slow continuous scroll top → bottom and back:
- Zero console errors, zero CSP violations, zero failed local asset requests, and zero horizontal overflow.
- No overlapping header items (`<nav>` / mobile drawer / language toggle) or labels.
- No darkened/blackened panels mid-scroll.
- Aligned Journey timeline markers and line.
- Working native `<dialog>` Case Studies (real WebP images load, highlights, prev/next arrows respect RTL/LTR, ArrowLeft/ArrowRight stepping, `?case=` deep-link & copy-link, Escape/outside close, focus return, scroll lock).
- Working Bidi Lab in both `EN` and `AR` (grouped LTR runs do not reverse, visibly flips direction on fix/break, presets, custom input, Unicode isolate copy).
- Pure English in `EN` mode (Arabic only on the toggle and framed Bidi Lab) and properly connected Arabic letters in `AR` mode with no reload flash.

## Git & Deployment
- **Remote**: `https://github.com/sakrfaisal/personal-portfolio` (`main` branch).
- **Hosting**: Vercel project `sakhr-portfolio` (`https://sakhr.vercel.app`), auto-deployed from `main` (`framework: null`, `outputDirectory: "."`).
- Never force-push `main`, never commit `.DS_Store` or temporary files, and never push or deploy without explicit user approval.
