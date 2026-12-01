# CyberSparring — Website

Landing page for [CyberSparring GitHub Pages](https://cybersparing.github.io/).

**EN-US:** `/`  ·  **PL:** `/pl/`  ·  GitHub Pages  ·  Plain HTML/CSS/JavaScript; no build step.

## Deployment

GitHub Pages: deploy from `main`, root directory, at https://cybersparing.github.io/. No custom domain required.

## Current appearance — approved decisions

- **TEST / RED on the left**, **TOGETHER / JOINT in the center**, **DEFEND / BLUE on the right**.
- Coral `#FFAB87`, yellow-lime `#E4F58A` with gentle glow, blue `#7DCAFF`.
- C/S reticle logo enlarged; the C/S geometry is also scaled within the reticle to avoid large margins.
- All accepted text, responsive structure, parallax, and SEO/WCAG foundations retained; pulse motion now follows the network lines.
- Footer attribution to [MagTK](https://github.com/magtk) is included as approved.

## Files

- `index.html`, `pl/index.html`: indexable EN and PL pages
- `style.css`, `app.js`: styling and decorative background/network animation
- `assets/`: approved image background and logo + icon SVGs
- `favicon.svg`: small C/S mark without reticle
- `.nojekyll`: GitHub Pages configuration
- `robots.txt`, `sitemap.xml`: search engine metadata

No tracking, cookies, third-party fonts, or external JavaScript.

## Training materials

Both landing pages link to matching language guides. Polish HTML stays in `docs/` to preserve existing page URLs; US English guides are in `docs/en/`. Both contain current role guides, HANDOVER, FAQ, and five scenarios, with links to the language-specific Markdown source. SQLite tutorial and working files remain in the template repository.

Documentation snapshot: template commit `b2fd755e3d95a594e6ae9c1238f70c876845ffb2`. Refresh the HTML when source Markdown changes.

The landing page alternates the two approved backgrounds per tab on each page load using session storage.

Merge updates that depend on new template documentation only after the corresponding Markdown appears on the template repository’s `main` branch.

## Accessibility

The animations respect `prefers-reduced-motion`, links show keyboard focus, the language switch and pages have proper labels. The v0.3 audit is preserved in `AUDIT-WCAG-SEO-GEO.md`; the updated v0.7 appearance has **not** been independently certified WCAG 2.2 AA.

## Ownership / licensing

The source and artwork are **not offered under an open-source license** at this stage. Please agree on licensing explicitly before adding a `LICENSE` file. Repository visibility does not itself grant an open license.


## Aktualizacja v0.7 / Update v0.7
- C/S enlarged inside the reticle (the mark itself, not only the image dimensions).
- Motion follows the drawn network paths: short illuminated line segments replace independent glowing dots.
- Project information moved into a keyboard-accessible **About** modal beside EN / PL; open with click/Enter/Space and close with Escape or the × button.
- Existing EN/PL About copy, page order, footer credit, metadata, icons and page background retained.
- `prefers-reduced-motion` disables pulse animation and retains static connecting lines.
