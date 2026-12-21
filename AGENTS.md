# AGENTS.md — Sakhr Alhetar Portfolio

## Overview & Active Version
- The repository root **is** the single canonical production portfolio — a self-contained, single-file static site with zero build step and zero external CDN requests.
- Do not create nested version folders (`v2`, `v3`, etc.).

## Key Files
- `index.html` — Complete bilingual (`EN / AR`) portfolio with inlined styles, scripts, WOFF2 fonts, `GSAP`/`ScrollTrigger`, and `Lenis`.
- `og-image.png` — Social preview / Open Graph card (`1200×630`). Regenerate if branding or hero copy changes.
- `vercel.json` — Static hosting configuration (`framework: null`, `outputDirectory: "."`), clean URLs, and HTTP security/cache headers.
- `robots.txt` — Search engine crawler rules.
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
- Default language is pure English (`LTR`). Arabic (`dir="rtl"`) activates via the language toggle or `#ar`, with connected Arabic glyphs (`letter-spacing: 0`).
- Preserve the animation-first editorial system (`#0a0a0a` / `#edece6` / `#ff4d00`, preloader `#loader`, native sticky `.manifesto-sticky` word lighting, stacked `.panel` with `.p-scrim`, Bidi direction-flip demo, marquees, precision `#cursor`, and Journey timeline). Never strip features or animations to work around bugs.
- Regenerate `og-image.png` (`1200×630`) if branding or hero copy changes.

## Acceptance Test
Verify on both Desktop (`1440×900`) and Mobile (`390×844`) in both `EN` and `AR` with a slow continuous scroll top → bottom and back:
- Zero console errors and zero horizontal overflow.
- No overlapping header items or labels.
- No darkened/blackened panels mid-scroll.
- Aligned Journey timeline markers and line.
- Pure English in `EN` mode (Arabic only on the toggle and framed Bidi demo) and properly connected Arabic letters in `AR` mode.

## Git & Deployment
- **Remote**: `https://github.com/sakrfaisal/personal-portfolio` (`main` branch).
- **Hosting**: Vercel project `sakhr-portfolio` (`https://sakhr.vercel.app`), auto-deployed from `main` (`framework: null`, `outputDirectory: "."`).
- Never force-push `main`, never commit `.DS_Store` or temporary files, and never push or deploy without explicit user approval.
