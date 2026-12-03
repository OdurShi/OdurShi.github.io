# Personal homepage

A single static page: `index.html`, one stylesheet, one small script. No build step and no
external requests, so it can be opened from disk or served by any static host.

The layout follows Hanshi Sun's homepage (<https://preminstrel.com>): photo on the left of the
bio, a timeline of news, and paper cards with the figure on the left, where first-author work is
highlighted and a "Selected / All Papers" switch filters the list.

```text
index.html                 all content
assets/css/style.css       colors at the top, then components
assets/js/main.js          "Selected / All Papers" switch, click-to-enlarge figures
assets/img/profile.jpg     portrait (square, 560 px or larger; shown at 280 px)
assets/img/logos/          small institution and venue logos shown inside the text
assets/img/icons/          contact icons (email, GitHub, Google Scholar, OpenReview)
assets/img/teasers/*.webp  the image on the card of each paper or project: 1200 x 750 px, except
                           three wide figures that keep their own shape and span the card
assets/img/figures/*.webp  the same figures at full size, opened by a click on a card image
tools/make_thumbs.py       builds both sets (same margin and background for all)
papers/<name>.pdf          author version of a paper, main text and appendix in one file
acceptance/<name>.pdf      proof of acceptance for a paper (linked from the CV)
favicon.ico, assets/img/favicon.svg
```

## Preview

```bash
python3 -m http.server 4173 --directory .
```

then open <http://localhost:4173>.

## Updating

- **Photo**: replace `assets/img/profile.jpg` (keep the file name).
- **CV**: not linked at the moment. To add it, put the PDF in `assets/cv/` and add a link to the
  row of icons under the introduction (`<p class="bio-links">`).
- **Papers**: the address of each file in `papers/` is permanent (it is linked from the CV). To
  update a paper, replace the file and keep its name. `robots.txt` asks search engines not to
  fetch the manuscripts that are still under review; remove a line there once that paper is out.
- **Acceptance proofs**: `acceptance/sbls.pdf` and `acceptance/qcv.pdf` (AAAI 2027) are linked
  from the CV and from the `Acceptance` buttons and the News item on the page, so their addresses
  are permanent too. Page 1 is the official AAAI-27 decision email (header and acceptance
  paragraphs, captured at native resolution); page 2 is the OpenReview decision page. To update
  one, replace the file and keep its name.
- **News**: add an `<li>` at the top of the list in the `News` section. Its class is the year
  (`y2024` to `y2027`, which colors the dot and the date); add `big` to highlight the item. The
  date goes in `<time class="tl-date">` as `YYYY/MM`. The box scrolls once the list is long.
- **Publications and projects**: copy an `<article class="pub">` block. Add `highlight` to the
  class for first-author or co-first-author work (yellow background) and the attribute
  `data-selected` to list a paper under "Selected"; the counts on the switch update themselves.
  A link to a paper that "Selected" hides shows all papers first. Add the figure to
  `tools/make_thumbs.py` and run `python tools/make_thumbs.py <key>`; it writes the card image
  `assets/img/teasers/<key>.webp` (a 1200 x 750 canvas with the same margin as the others) and
  the full-size figure `assets/img/figures/<key>.webp`. In the block, the `<img>` points to the
  card image and the surrounding link to the full-size figure. A figure much wider than 16:10
  goes into `WIDE` in the script and gets `class="pub pub--wide"`: it is then shown across the
  card in its own shape, and the `width` and `height` of its `<img>` are the size the script
  prints. Use `class="venue-abbr"` for the venue (or the years of a project) and
  `class="venue-abbr review"` for work under review.
- **Logos in the text**: put a small square image in `assets/img/logos/` and use
  `<img class="inline-icon" ...>` in the bio or `<img class="inline-icon-sm" ...>` in the news.
- **Colors and fonts**: the variables at the top of `assets/css/style.css`; the font is Optima
  (Georgia where Optima is not installed), as on the reference page.

## Publishing with GitHub Pages

1. Create a public repository named `OdurShi.github.io`.
2. Push the contents of this folder to its `main` branch.
3. In the repository settings, under Pages, choose "Deploy from a branch", `main`, `/ (root)`.

The site is served at <https://odurshi.com>. The `CNAME` file holds this custom domain; its DNS
records (four `A`, four `AAAA` and a `www` `CNAME` record, all "DNS only" at Cloudflare) point to
GitHub Pages, and <https://odurshi.github.io> redirects to it. The empty `.nojekyll` file tells
GitHub Pages to serve the files as they are.
