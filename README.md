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

## Commission requests (Contact page)

The Contact page offers three ways to request a commission, each ending in a pre-filled
email to the address in `SITE.email` (`assets/pieces.js`):

1. **Sketch it with AI.** A small Cloudflare Worker in `worker/`
   (https://iatridis-concepts.iatridisdesign.workers.dev, free Cloudflare plan) turns away anything
   that isn't a ceramic piece, writes a photo prompt with Llama 3.3 and draws it with FLUX.1 schnell.
   The free tier covers roughly 100 sketches a day.
2. **Upload your own sketch.** The picture is shrunk in the browser and stored by the same Worker,
   so the email can link to it. No AI is involved.
3. **Just describe it.** Plain text.

Pictures from 1 and 2 are kept for 180 days. Each visitor can make 6 requests a minute.
To change the rules or the photo style, edit `worker/src/index.js`, then run
`cd worker && npx wrangler deploy` (sign in once with `npx wrangler login`).
