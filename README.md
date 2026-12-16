# Personal homepage

A single static page: `index.html`, one stylesheet, one small script. No build step and no
external requests, so it can be opened from disk or served by any static host.

The look copies Hanshi Sun's homepage (<https://preminstrel.com>) one for one: the same font
(Optima, then Georgia), colors, sizes and spacing, taken from its `red.css`; photo on the left of
the bio, a timeline of news, paper cards with the figure on the left, first-author work
highlighted, and a "Services"-style list for the background. Unlike the reference page there is
no "Selected / All Papers" switch: every paper is listed.
The page content follows the CV (`Resume_ShangqingShi.pdf`): keep both in step.

```text
index.html                 all content
assets/css/style.css       the reference page's rules, then the few additions (marked "added")
assets/js/main.js          click-to-enlarge figures, photo hover
assets/img/profile.jpg     portrait (square, 560 px or larger; shown at 280 px)
assets/img/logos/          small institution and venue logos shown inside the text
assets/img/icons/          contact icons (email, GitHub, Google Scholar, OpenReview)
assets/img/teasers/*.webp  the image on the card of each paper or project (320 px wide on the
                           card): 1200 x 750 px, except three wide figures that keep their shape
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
- **Stylesheet or script changed**: change the `?v=` date after `style.css` and `main.js` in
  `index.html`, so that browsers fetch the new file instead of a cached copy.
- **CV**: not linked at the moment. To add it, put the PDF in `assets/cv/` and add a link to the
  row of icons under the introduction (`<p class="bio-links">`).
- **Papers**: the address of each file in `papers/` is permanent (it is linked from the CV). To
  update a paper, replace the file and keep its name. `robots.txt` asks search engines not to
  fetch the manuscripts that are still under review; remove a line there once that paper is out.
- **Acceptance proofs**: `acceptance/sbls.pdf` and `acceptance/qcv.pdf` (AAAI 2027) are linked
  from the CV and from the `Acceptance` buttons and the News item on the page, so their addresses
  are permanent too. Page 1 is the official AAAI-27 decision email (header and acceptance
  paragraphs, captured at native resolution); page 2 is the OpenReview decision page. To update
  one, replace the file and keep its name. The same two pages are also merged in front of
  `papers/sbls.pdf` and `papers/qcv.pdf`, so the paper links carry the proof too. When you
  replace one of these papers, merge the proof in front of it again.
  Since 2026-12-16 both files hold the AAAI-27 camera-ready version; `papers/sbls.pdf` is
  followed by its technical appendix, `papers/qcv.pdf` has none.
- **News**: add an `<li>` at the top of the list in the `News` section. Its class is the year
  (`y2022` to `y2027`, which colors the dot and the date); add `big` to highlight the item. The
  date goes in `<time class="news-date">` (`YYYY/MM`, or `YYYY/MM/DD` as on the reference page),
  the text in `<span class="news-content">`. The box scrolls once the list is long.
- **Publications and projects**: copy an `<article class="pub">` block. Add `highlight` to the
  class for first-author or co-first-author work (yellow background). Add the figure to
  `tools/make_thumbs.py` and run `python tools/make_thumbs.py <key>`; it writes the card image
  `assets/img/teasers/<key>.webp` (a 1200 x 750 canvas with the same margin as the others) and
  the full-size figure `assets/img/figures/<key>.webp`. In the block, the `<img>` points to the
  card image and the surrounding link (`<a class="pub-img">`) to the full-size figure. A figure
  much wider than 16:10 goes into `WIDE` in the script; give its `<img>` the `width` and `height`
  the script prints. The venue goes in `<span class="venue-abbr">` followed by details in plain
  text (for work under review: `Under review` in the badge, then "at <venue>").
- **Background**: one `<li>` per position in `<ul class="services-list">`, dates in a
  `venue-abbr` badge at the end.
- **Logos in the text**: put a small square image in `assets/img/logos/` and use
  `<img class="inline-icon" ...>` in the bio or `<img class="inline-icon-sm" ...>` in the news.
- **Chinese name, photo caption, visitor globe**: the reference page has all three; each has a
  commented slot in `index.html` (after the name, under the photo, in the footer).
- **Colors and fonts**: as on the reference page, written out in `assets/css/style.css` (links
  `#224b8d`, red `#bb0000`, highlight `#ffffd0`, badges `#eef2f7`); the font is Optima, or
  Georgia where Optima is not installed.

## Publishing with GitHub Pages

1. Create a public repository named `OdurShi.github.io`.
2. Push the contents of this folder to its `main` branch.
3. In the repository settings, under Pages, choose "Deploy from a branch", `main`, `/ (root)`.

The site is served at <https://odurshi.com>. The `CNAME` file holds this custom domain; its DNS
records (four `A`, four `AAAA` and a `www` `CNAME` record, all "DNS only" at Cloudflare) point to
GitHub Pages, and <https://odurshi.github.io> redirects to it. The empty `.nojekyll` file tells
GitHub Pages to serve the files as they are.
