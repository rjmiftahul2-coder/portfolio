# Synchron X MWD — Portfolio

Static portfolio with an interactive Three.js project gallery. No build step, no framework:
plain HTML, CSS and ES modules. Three.js is loaded from a pinned CDN build.

## Structure

- `index.html` — single page, all sections and the case-study shell
- `styles.css` — design system and responsive rules
- `js/data.js` — project and contact data (single source of truth)
- `js/gallery3d.js` — Three.js orbital gallery
- `js/app.js` — work index, filters, case studies, navigation
- `favicon.svg` — dark/blue identity
- `manifest.json` / `worker.js` — Freebuff Sites static deploy config

## Run locally

```bash
python3 -m http.server 3003
```

Then open http://localhost:3003.

## Notes

- No backend, no form endpoint: contact is email-first (mailto).
- All builds are self-initiated concept projects; no fabricated clients, results or metrics.
- Reduced-motion and WebGL fallback are supported.
