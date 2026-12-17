# Sandy's Hurrah — A Celebration of Life

A single-page static memorial site. No build step, no dependencies — plain HTML, CSS and JavaScript.

## The flow

1. **Invitation** — the invitation artwork, shown on the page.
2. **Details** — date, time, venue and dress code.
3. **RSVP** — the embedded Google Form.
4. **Photos** — a request for guests to email their photos of Sandy to `ellieminett@outlook.com`.

Navigate with the four dots at the bottom, the keyboard `←` / `→` keys, or a horizontal swipe on touch devices.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `styles.css` | All styling and responsive layout |
| `script.js` | Carousel, keyboard/swipe navigation |
| `data/invite.pdf` | The original invitation PDF |
| `data/invite-preview.jpg` | High-resolution image of the invitation, displayed on the first slide |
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

> `data/invite.pdf` is 2.3 MB, which is fine for GitHub Pages. The invitation is displayed as `data/invite-preview.jpg` to avoid the browser's PDF viewer chrome. Fonts load from Google Fonts; if a guest is offline the page falls back to system serif fonts.

## Editing the details

- Event details (date, venue, dress code) live in `index.html` in the `#slide-details` section.
- The RSVP form URL appears once, in the `<iframe src="...">` in `#slide-rsvp`.
- The photo email address appears in `#slide-photos` (both as the link text and the `mailto:` links). Remember to update both.
- To swap the invitation, replace `data/invite-preview.jpg` with the new artwork (and optionally `data/invite.pdf`).
