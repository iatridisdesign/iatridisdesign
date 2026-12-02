/*
  ─────────────────────────────────────────────────────────────
  YOUR PIECES — edit this one file to update Work, Shop and Home.
  ─────────────────────────────────────────────────────────────

  Each piece is one { ... } block. Fields:

    id          short unique name, no spaces (used in links)
    title       name shown on the site
    year        year made
    material    e.g. "Earthenware", "Stoneware, glazed"
    size        dimensions, e.g. "12 cm tall × 9 cm wide"   (leave "" to hide)
    description one or two sentences about the piece        (leave "" to hide)
    images      list of photo names from assets/img/ (without "-sm" or ".webp").
                The first one is the cover photo.
    featured    true = shown on the Home page
    status      "available"  → appears in Shop
                "sold"       → appears in Shop marked Sold
                "archive"    → only on the Work page
    price       number, e.g. 65   (leave null to show "Price on request")
    buyLink     a Stripe Payment Link or Shopify checkout URL. When set, the
                Shop shows a "Buy" button; when "", it shows "Inquire" (email).

  To add new photos: put the full-size file in assets/originals/,
  run   bash scripts/optimize-images.sh   and use its name in "images".
*/

window.SITE = {
  currency: "USD",            // TODO: change if you price in another currency
  email: "contact@iatridisdesign.com",
  instagram: "iatridisdesign",
};

window.PIECES = [
  {
    id: "leaf-plate",
    title: "Leaf Plate",
    year: 2025,
    material: "Earthenware",
    size: "",                 // TODO
    description: "",          // TODO: one or two sentences about the piece
    images: ["leaf-plate-still"],
    featured: false,
    status: "available",      // TODO
    price: null,              // TODO
    buyLink: "",
  },
  {
    id: "blue-jar",
    title: "Blue Jar",
    year: 2025,
    material: "Earthenware",
    size: "",
    description: "",
    images: ["blue-jar-still"],
    featured: true,
    status: "available",
    price: null,
    buyLink: "",
  },
  {
    id: "plate",
    title: "Plate",
    year: 2025,
    material: "Earthenware",
    size: "",
    description: "",
    images: ["plate-still"],
    featured: true,
    status: "available",
    price: null,
    buyLink: "",
  },
  {
    id: "mate",
    title: "Mate",
    year: 2025,
    material: "Earthenware",
    size: "",
    description: "",
    images: ["mate-still"],
    featured: true,
    status: "available",
    price: null,
    buyLink: "",
  },
  {
    id: "flower-jar",
    title: "Flower Jar",
    year: 2025,
    material: "Earthenware",
    size: "",
    description: "",
    images: ["flower-jar-still"],
    featured: false,
    status: "available",
    price: null,
    buyLink: "",
  },
  {
    id: "ramen-bowl",
    title: "Ramen Bowl",
    year: 2025,
    material: "Earthenware",
    size: "",
    description: "",
    images: ["ramen-still", "ramen-top-still"],
    featured: false,
    status: "available",
    price: null,
    buyLink: "",
  },
];
