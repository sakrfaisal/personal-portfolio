# AGENTS.md — Sakhr Alhetar Portfolio

## Overview & Active Version
- The repository root **is** the single canonical production portfolio — a self-contained static site with **zero build step** and **zero external CDN requests**.
- Do not create nested version folders (`v2`, `v3`, etc.).

## Key Files
- `index.html` — Complete bilingual (`EN / AR`) portfolio with markup, styles, scripts, SEO metadata, `JSON-LD` structured data, native `<dialog>` Case Studies, interactive Bidi Lab, and links to local self-hosted assets.
- `assets/fonts/` — Self-hosted `WOFF2` font subsets (`Anton`, `IBM Plex Mono`, `IBM Plex Sans Arabic`, `Noto Kufi Arabic`).
- `assets/vendor/` — Self-hosted motion libraries (`gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`, `lenis.min.js`).
- `og-image.png` — Social preview / Open Graph card (`1200×630`). Regenerate if branding or hero copy changes.
- `sitemap.xml` — XML sitemap for search engines.
- `vercel.json` — Static hosting configuration (`framework: null`, `outputDirectory: "."`), clean URLs, HTTP security headers, and immutable cache headers for `/assets/*`.
- `robots.txt` — Search engine crawler rules referencing `sitemap.xml`.
- `.vercelignore` — Excludes internal documentation and dotfiles from static deployment.
- `.gitignore` — Excludes OS files, local Vercel metadata, env files, and logs from Git.

## Local Preview
No installation or build step is required. Serve the repository root locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Content & Design Invariants
- Arabic name is strictly **صخر الهتار** (never `الحيتار`).
- Default language on first visit is pure English (`LTR`). Arabic (`dir="rtl"`) activates via the language toggle, `#ar`, or saved `localStorage` preference, with connected Arabic glyphs (`letter-spacing: 0`).
- Preserve the animation-first editorial system (`#0a0a0a` / `#edece6` / `#ff4d00`, preloader `#loader`, native sticky `.manifesto-sticky` word lighting, stacked `.panel` with `.p-scrim`, native `<dialog>` Case Studies, Bidi Lab with presets and custom input, marquees, precision `#cursor`, and Journey timeline). Never strip features or animations to work around bugs.
- Regenerate `og-image.png` (`1200×630`) if branding or hero copy changes.

## Acceptance Test
Verify on both Desktop (`1440×900`) and Mobile (`390×844`) in both `EN` and `AR` with a slow continuous scroll top → bottom and back:
- Zero console errors, zero failed local asset requests, and zero horizontal overflow.
- No overlapping header items (`<nav>` / mobile drawer / language toggle) or labels.
- No darkened/blackened panels mid-scroll.
- Aligned Journey timeline markers and line.
- Working native `<dialog>` Case Studies (open, prev/next, Escape/outside close, focus return, scroll lock).
- Working Bidi Lab in both `EN` and `AR` (visibly flips direction on fix/break, presets, custom input).
- Pure English in `EN` mode (Arabic only on the toggle and framed Bidi Lab) and properly connected Arabic letters in `AR` mode.

## Git & Deployment
- **Remote**: `https://github.com/sakrfaisal/personal-portfolio` (`main` branch).
- **Hosting**: Vercel project `sakhr-portfolio` (`https://sakhr.vercel.app`), auto-deployed from `main` (`framework: null`, `outputDirectory: "."`).
- Never force-push `main`, never commit `.DS_Store` or temporary files, and never push or deploy without explicit user approval.
