# Austin Wolff's portfolio

What Austin Wolff has built, a short background, career highlights and how to
reach him. It is laid out like a wiki article from the early 2000s.

Live at <https://austintwolff.github.io/portfolio-website/>.

## How it is put together

Plain HTML, CSS and JavaScript. There is no build step and nothing to install; GitHub Pages
serves the repository root as it is.

| File | What it holds |
| --- | --- |
| `index.html` | The whole page, including every project's description |
| `wiki.css` | The look |
| `site.js` | The project shelf (arrows, icons, keyboard, swipe) and the contents toggle |
| `images/icons/` | One square icon per project |
| `images/shots/` | One preview picture per project |
| `lightshow/` | Hyperdrama Rig, one of the projects, served from this site |

Without JavaScript the page still works: every project is listed one after another.

## Adding a project

1. Put a square icon in `images/icons/` and a preview in `images/shots/`.
2. In `index.html`, add an `<li>` to the `shelf-icons` list with `data-project="your-id"`.
3. Add an `<article class="project" id="your-id">` inside the `feature` box, in the same position.
4. Add it to the sidebar's projects list.

For something unfinished, add the class `under-construction` to both the icon link and the
article. The icon turns grey and gets a hazard label. For something finished that has no public
link yet, use the class `pending` and leave out the button.

## The résumé

The download links point at `Austin-Wolff-Resume.pdf` in the repository root. Replace that file
to update it.

## Looking at it locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
