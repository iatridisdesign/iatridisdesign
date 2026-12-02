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

## Files

| File | What it is |
|---|---|
| `index.html`, `work.html`, `shop.html`, `about.html`, `contact.html`, `404.html` | Pages |
| `assets/site.css` | All styling |
| `assets/site.js` | Menu, piece grids, photo viewer |
| `assets/pieces.js` | Your pieces |
| `assets/img/` | Web-size photos (generated) |
