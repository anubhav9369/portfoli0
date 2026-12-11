# Anubhav Verma — Portfolio (live site source)
Personal portfolio website. **Live:** https://anubhaverma.me (hosted on Vercel)
This repo — `anubhav9369/portfoli0` — is the live site's source. Do not confuse it
with `anubhav9369/portfolio`, a separate older terminal-style site that is NOT
what anubhaverma.me serves.

## Design
A "drawing sheet" theme: rulers on the edges, dashed guide rails, a page minimap,
handwritten labels, and numbered frames. Visuals first; details open on click.
The first visit of a browser session opens with an ink avatar card that types a
hello and flies into the profile photo.

| Frame | What it is |
| --- | --- |
| 01 Identity | Avatar, name, three lines, the 3D stack cube (drag it), the playable music staff |
| 02 Work | Four case studies as tabbed drawing sheets: hover the parts, flip to *as built* |
| 03 Builds | Five apps as a full-bleed mosaic; click a tile for its entry panel |
| 04 Outside the Grid | Draggable polaroids that flip over, plus the bucket list as a punch list |
| 05 Journey | 2021 → now as a schematic with lanes; click a part, or press *play the route* |
| 06 Signed off | Achievements as stamps + a check table (testimonials can go here later) |
| 07 Writing | dev.to posts as a register; hover a row for its cover |

## Files
| Path | What it is |
| --- | --- |
| `index.html` | Home page markup |
| `project.html` | Case-study page, rendered from `assets/js/projects.js` (`?p=<id>`) |
| `blog.html`, `blogs.js` | Writing register, fed from dev.to |
| `assets/css/site.css` | All styles (shared by the three pages) |
| `assets/js/projects.js` | **Project data** — one entry per project. `group: "sheet"` → Frame 02, `group: "build"` → Frame 03 |
| `assets/js/drawings.js` | The SVG system drawings on the four sheets |
| `assets/js/home.js` | Home interactions: intro, cube, staff, sheets, builds, polaroids (`PHOTOS`), bucket list (`BUCKET`), journey (`journeyNodes`), achievements (`CHECKS`) |
| `assets/js/chrome.js` | Shared chrome: rulers, minimap, clock/weather, frame counter, chatbot (`KB`), footer drawing |
| `assets/img/avatar.svg` | Cartoon ink avatar (240×240 viewBox), used by the intro card, profile circle and chat bar |
| `assets/img/photos/` | Polaroid photos (webp, ≤900px) |
| `assets/img/work/` | Project covers, screenshots, live captures and video loops |
| `Anubhav_Verma_DataScience.pdf` | Résumé linked from the site |

The old root-level images (`proj-*.png`, `me.png`, `code.jpeg`, `travel.jpeg`,
`lift.png`) and the two mp3 files are no longer used by the site.

## Common edits
- **Replace the avatar:** overwrite `assets/img/avatar.svg` with any square image
  (face centred). If you switch to a PNG/WebP, update the path in `index.html`
  (preload + profile `<img>`) and `window.AVATAR` / the chat bar `<img>` in `assets/js/chrome.js`.
- **Add a testimonial:** add an entry to `CHECKS` in `assets/js/home.js` with the
  quote in `body`, the person in `by` / `role`, and a short `note` for the table.
- **Add or move a project:** edit `assets/js/projects.js` and `ORDER`. A sheet
  project also needs a drawing in `assets/js/drawings.js`.
- **Replay the intro:** it runs once per browser session; open a new tab or clear
  `sessionStorage.av_intro_v2`.

## View locally
No build step. Serve the folder (e.g. `python3 -m http.server`) and open
http://localhost:8000 — opening `index.html` straight from disk also works.

## Links
- GitHub: https://github.com/anubhav9369
- Portfolio: https://anubhaverma.me
