# Synchron X MWD — Freelance Web Developer Portfolio

A premium, responsive portfolio website for a freelance web developer. Built with plain HTML, CSS, and JavaScript — no build step required.

## Features

- Dark, premium aesthetic with electric-lime accent
- Sticky responsive navbar with mobile menu
- Hero with availability badge (editable)
- Project gallery with category filtering and modal case studies
- Services, About, Skills & Workflow, FAQ sections
- Contact form with validation (ready to connect to a real email service)
- Scroll-reveal animations respecting `prefers-reduced-motion`
- Accessible: semantic HTML, keyboard navigation, focus states, ARIA
- SEO-friendly meta tags

## Project structure

```
.
├── index.html    # All markup and sections
├── styles.css    # Design system + responsive styles
├── script.js     # Project data + interactivity
└── README.md
```

## Customizing

### Brand / name
Brand: Synchron X MWD. Logo initials: SX. Update in `index.html` if rebranding.

### Projects
Edit the `projects` array at the top of `script.js`. Each entry supports: `id`, `title`, `category`, `badge`, `description`, `tech`, `overview`, `problem`, `approach`, `features`, `responsive`, `live`. Categories: `business`, `landing`, `ecommerce`, `portfolio`, `experiment`.

Mark demo projects with a clear `badge` (e.g. "Concept Project") so they aren't mistaken for real client work.

### Skills
Edit the `skills` array in `script.js`. Only list skills you actually use.

### Availability badge
In `script.js`, set `isAvailable = false` to hide the availability claim, or edit `availabilityLabel`.

### Contact links
Replace `hello@example.com`, Fiverr, and GitHub URLs in `index.html`.

### Contact form (email)
The form validates but does not send until connected. To enable real email delivery, choose one:

- **Formspree**: create a form at formspree.io, then change the form `action` to your endpoint and add `method="POST"`.
- **Web3Forms**: get an access key, add a hidden `access_key` input.
- **EmailJS**: follow their JS SDK setup.

Remove the honest "not connected" message in `script.js` once configured.

## Running locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000.

## Deployment

This is a static site — deploy to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

For Vercel: import the GitHub repo; framework preset "Other"; no build command; output directory `.`.

## License

Personal use. Replace content with your own.
