# Synchron X MWD — Independent Web Developer

A static portfolio for an independent web developer. Plain HTML, CSS and JavaScript — no build step,
no framework, no dependencies beyond three Google Fonts.

## Design direction

Warm paper (`#f2efe8`), ink (`#15140f`) and a single vermilion accent (`#b23a22`). Instrument Serif for
display type, Archivo for body text, IBM Plex Mono for labels and metadata. Hairline rules and editorial
columns instead of rounded cards; one dark full-bleed band for services and the footer.

## Sections

- **Hero** — headline, positioning, primary and secondary actions, and an "at a glance" spec table.
- **Work** — five self-initiated concept projects in an index list. Each row expands into the brief,
  the build, what it includes, and a spec list. Filters show real counts.
- **Services** — five services on the dark band, each with what you get and what is included.
- **About** — working approach, honest note on AI-assisted development, and a facts table.
- **Process** — five phases with the quality check performed in each.
- **FAQ** — five native `details` items.
- **Contact** — email-first. No form, because no form backend is configured; the primary action opens a
  pre-filled email draft. GitHub link included.
- **Footer** — wordmark, section links, back-to-top.

## Project structure

```
.
├── index.html    # Markup for every section
├── styles.css    # Design tokens, layout, responsive rules
├── script.js     # Project data + filtering, accordion, nav, scroll spy, reveals
├── favicon.svg   # Ink square with paper wordmark and accent block
├── manifest.json # Sites deploy manifest
├── worker.js     # Static asset worker
└── public/       # Deploy source (copies of the three site files + favicon)
```

## Editing content

### Projects

Edit the `projects` array at the top of `script.js`. Fields: `id`, `title`, `category`, `type`, `tag`,
`status`, `problem`, `approach`, `features`, `tech`, `screens`. Categories: `business`, `landing`,
`ecommerce`, `portfolio`, `experiment` (they drive the filter row and its counts).

Concept builds must keep a `status` and the panel note stating they are not client work. Only set a live
link if the project actually has one — the current template does not render live links.

### Services, process, FAQ

These are static markup in `index.html`. Keep the copy specific; remove anything you cannot stand behind.

### Contact

The site uses `mailto:` only. To add a real form later, choose a provider (Formspree, Web3Forms, etc.),
add the form markup back, configure the endpoint, and test a real submission before claiming it works.

## Running locally

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000.

## Deployment

Static output. The Freebuff Sites manifest deploys `public/` with a pass-through worker. Any static host
(Cloudflare Pages, Netlify, Vercel, GitHub Pages) works too — publish the three files plus `favicon.svg`.
