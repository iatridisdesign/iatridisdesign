# iatridisdesign.com

Static site hosted on GitHub Pages at https://iatridisdesign.com.

## Updating pieces, prices and the shop

Edit **`assets/pieces.js`**. It is the only file you need for day-to-day changes:
titles, sizes, descriptions, prices, sold/available, which pieces show on the
home page, and the Buy link for each piece. The Work, Shop and Home pages all read from it.

## Adding photos

1. Put the full-size photo (straight from your phone is fine) in `assets/originals/`.
2. Run `bash scripts/optimize-images.sh` (needs `brew install webp` once).
3. Add the photo's name (without extension) to the piece's `images` list in `assets/pieces.js`.

Full-size originals are kept in the repo but are not published to the live site.

## Taking payments

Create a Stripe Payment Link (or Shopify Buy Button checkout link) for a piece
and paste the URL into that piece's `buyLink`. Pieces without a link show an
"Inquire" button that opens an email instead.

## Languages (English, Spanish, Portuguese)

Each visitor sees the site in Spanish or Portuguese when their browser language,
or failing that their time zone, points there. Everyone else sees English.
Visitors can switch with "Explore more · Explorar más · Explore mais" on the home page
or EN · ES · PT in the menu, and their choice is remembered. Prices are always in US dollars.

- Page text: `assets/i18n.js`. The English sentence is the key, so if you change
  English text on a page, update the same line there.
- Piece names and descriptions: the `es:` and `pt:` parts of each piece in `assets/pieces.js`.

## Files

| File | What it is |
|---|---|
| `index.html`, `work.html`, `shop.html`, `about.html`, `contact.html`, `404.html` | Pages |
| `assets/site.css` | All styling |
| `assets/site.js` | Menu, piece grids, photo viewer |
| `assets/i18n.js` | Spanish and Portuguese text, language detection |
| `assets/pieces.js` | Your pieces |
| `assets/img/` | Web-size photos (generated) |

## After changing styles or scripts

The pages load `site.css`, `i18n.js`, `pieces.js` and `site.js` with a version tag
(e.g. `site.css?v=20261203`). When you change any of those files, bump the number
in all six HTML files so visitors' browsers fetch the new version instead of a cached one:

    sed -i '' 's/?v=20261203/?v=20261210/g' *.html

## Commission concept sketches (Contact page)

The "Imagine your commission" box calls a small Cloudflare Worker in `worker/`
(https://iatridis-concepts.iatridisdesign.workers.dev), on the free Cloudflare plan.
It turns away anything that isn't a ceramic piece, writes a photo prompt with Llama 3.3,
draws it with FLUX.1 schnell and keeps each picture for 180 days so the email link works.
Visitors can also add a reference photo: Llama 4 Scout looks at it and blends it into the prompt.
The photo itself is never stored.
Visitors can make 6 sketches a minute; the free tier covers roughly 100 sketches a day.

To change the rules or the photo style, edit `worker/src/index.js`, then run
`cd worker && npx wrangler deploy` (sign in once with `npx wrangler login`).
