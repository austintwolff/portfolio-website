# Austin Wolff's portfolio

A single page covering what Austin Wolff has built, his consulting work, a short
introduction and how to reach him.

Live at <https://austintwolff.github.io/portfolio-website/>.

## How it is put together

Plain HTML and CSS in one file. There is no build step and nothing to install; GitHub Pages
serves the repository root as it is.

| File | What it holds |
| --- | --- |
| `index.html` | The whole page, including its styles and every project's description |
| `images/headshot.jpg` | The photo at the top |
| `images/shots/` | Phone screenshots for Breakfast Ball |
| `media/` | Short silent clips and their still images (flight simulator, concert simulator) |
| `lightshow/` | The Concert Simulator, served from this site |

The health system diagram is inline SVG in `index.html`, in a wide version for computers and
a tall version for phones.

## The résumé

The download links point at `Austin-Wolff-Resume.pdf` in the repository root. Replace that file
to update it.

## Looking at it locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
