# Sandy's Hurrah — A Celebration of Life

A single-page static memorial site. No build step, no dependencies — plain HTML, CSS and JavaScript.

## The flow

1. **Envelope** — a wax-sealed envelope with an embossed "S". Clicking it opens the flap (the seal breaks) and the invitation rises out, revealing the PDF.
2. **Details** — date, time, venue and dress code.
3. **RSVP** — the embedded Google Form.

Navigate with the three dots at the bottom, the keyboard `←` / `→` keys, or a horizontal swipe on touch devices.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `styles.css` | All styling, envelope animation and responsive layout |
| `script.js` | Carousel, keyboard/swipe navigation, envelope opening |
| `data/invite.pdf` | The original invitation PDF |
| `data/invite-preview.jpg` | Preview image of the invitation (shown while the PDF loads and inside the envelope) |
| `favicon.svg` | Wax-seal favicon |

## Hosting on GitHub Pages

1. Create a new repository on GitHub (e.g. `sandys-hurrah`).
2. Upload the contents of this folder to the **root** of the repository (`index.html` must be at the top level):
   ```bash
   git init
   git add .
   git commit -m "Sandy's Hurrah memorial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sandys-hurrah.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute or so the site is live at `https://<your-username>.github.io/sandys-hurrah/`.

> The PDF is 2.3 MB, which is fine for GitHub Pages. Fonts load from Google Fonts; if a guest is offline the page falls back to system serif fonts.

## Editing the details

- Event details (date, venue, dress code) live in `index.html` in the `#slide-details` section.
- The RSVP form URL appears twice: the `<iframe src="...">` in `#slide-rsvp`, and the "Open the RSVP form in a new tab" link just below it.
- To swap the invitation, replace `data/invite.pdf` and regenerate `data/invite-preview.jpg` (optional — it is only the preview/fallback).
