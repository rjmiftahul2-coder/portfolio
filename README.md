# Miftahul Jannat — Portfolio

Plain HTML, CSS and JavaScript. No build step. Cream/crimson light theme by
default, black-and-crimson dark mode from the bottom-left toggle (the choice
is remembered in the browser).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Hero, projects, about, skills, contact, footer |
| `styles.css` | All styling, light + dark themes, side rail / mobile dock |
| `data.js` | **Edit this**: projects, skills, contact links, newsletter URL |
| `script.js` | Rendering, theme toggle, scrollspy rail, reveal animations |
| `assets/hero-artwork.jpg` | Your floating-island artwork (hero, about, project cards) |
| `assets/favicon.svg` | MJ favicon |

## Make it yours

1. Open `data.js` and replace every `[bracketed placeholder]` project with
   real work: title, category, one-line description, tags, link, and an
   image path (drop screenshots in `assets/`). Set `"featured": true` on
   one project to make it the wide card.
2. Edit the `skills` list the same way (`mark` is the short monogram shown
   in the tile).
3. Contact links live in `data.js` too: email and GitHub are filled in;
   add your LinkedIn URL to show that link (empty = hidden).
4. Newsletter: paste a form-service URL (Formspree, Buttondown, …) into
   `newsletterEndpoint` and the subscribe form appears. While it is empty,
   the bar shows an “Email me” button instead.
5. Replace the `[Placeholder: …]` bio line in `index.html` (About section)
   with your own words.

## Run / deploy

Open the folder with any static server, e.g.:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Deploy by uploading the folder (or pushing it to GitHub) on Vercel,
Netlify or GitHub Pages — framework preset **Other**, no build command,
no output directory. It also works from your existing `portfolio` repo.

## Notes

- All text is real HTML; the artwork contains no text.
- The side rail is a slim floating icon rail with a glowing indicator that
  follows the section you are reading; on mobile it becomes a bottom dock
  and replaces the top nav links.
- Fonts load from Google Fonts (Playfair Display, Manrope, Caveat) with
  system-font fallbacks if they cannot load.
