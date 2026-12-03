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
  currency: "USD",            // change if you price in another currency
  email: "contact@iatridisdesign.com",
  instagram: "iatridisdesign",
};

window.PIECES = [
  {
    id: "sunset-vase",
    title: "Sunset Vase",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "24 cm tall",        // PLACEHOLDER
    description: "A soft lilac body that warms into amber and breaks into rust-red drips at the base.",
    images: ["sunset-vase"],
    featured: true,
    status: "available",
    price: 120,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "plum-jar",
    title: "Plum Speckle Jar",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "18 cm tall",        // PLACEHOLDER
    description: "Deep plum glaze scattered with pale green speckles over a bare clay foot. Signed on the base.",
    images: ["plum-jar"],
    featured: true,
    status: "available",
    price: 85,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "drip-vase",
    title: "Midnight Drip Vase",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "17 cm tall",        // PLACEHOLDER
    description: "Dark blue glaze poured over the shoulder, left to run in long drips down a grey body.",
    images: ["drip-vase"],
    featured: false,
    status: "available",
    price: 78,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "teal-jar",
    title: "Teal Jar",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "20 cm tall",        // PLACEHOLDER
    description: "Layered teal glaze over a dark band at the foot.",
    images: ["teal-jar"],
    featured: false,
    status: "available",
    price: 80,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "midnight-cup",
    title: "Night Sky Cup",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "12 cm tall",        // PLACEHOLDER
    description: "Deep blue with pale, bubbling flecks that fall like rain. Bare stoneware at the foot.",
    images: ["midnight-cup"],
    featured: false,
    status: "available",
    price: 45,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "splatter-cup",
    title: "Splatter Cup",
    year: 2026,
    material: "Earthenware",    // PLACEHOLDER
    size: "7 cm tall",        // PLACEHOLDER
    description: "Black splashed freely over a creamy white glaze, with a soft pinch at the rim.",
    images: ["splatter-cup"],
    featured: false,
    status: "available",
    price: 32,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "espresso-cup",
    title: "Espresso Cup",
    year: 2026,
    material: "Stoneware",    // PLACEHOLDER
    size: "7 cm tall",        // PLACEHOLDER
    description: "Glossy dark brown glaze that stops just short of the bare clay foot, leaving one long drip.",
    images: ["espresso-cup"],
    featured: false,
    status: "available",
    price: 34,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "leaf-plate",
    title: "Leaf Plate",
    year: 2025,
    material: "Earthenware",
    size: "16 × 13 cm",        // PLACEHOLDER
    description: "Leaf-pressed plate with a pale, glossy glaze that settles into every vein.",
    images: ["leaf-plate-still"],
    featured: false,
    status: "available",      // TODO
    price: 55,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "blue-jar",
    title: "Blue Jar",
    year: 2025,
    material: "Earthenware",
    size: "11 cm tall",        // PLACEHOLDER
    description: "Cobalt glaze poured over the shoulder and left to run down the white body.",
    images: ["blue-jar-still"],
    featured: true,
    status: "available",
    price: 68,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "plate",
    title: "Plate",
    year: 2025,
    material: "Earthenware",
    size: "10 cm across",        // PLACEHOLDER
    description: "A small, shallow dish splashed with black over warm white. For rings, keys or a pinch of salt.",
    images: ["plate-still"],
    featured: false,
    status: "available",
    price: 38,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "mate",
    title: "Mate",
    year: 2025,
    material: "Earthenware",
    size: "9 cm tall",        // PLACEHOLDER
    description: "A mate cup with a cobalt top half over a creamy white base.",
    images: ["mate-still"],
    featured: false,
    status: "available",
    price: 42,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "flower-jar",
    title: "Flower Jar",
    year: 2025,
    material: "Earthenware",
    size: "10 cm tall",        // PLACEHOLDER
    description: "A hand-painted blossom branch in coral on a soft white glaze.",
    images: ["flower-jar-still"],
    featured: false,
    status: "available",
    price: 64,              // PLACEHOLDER
    buyLink: "",
  },
  {
    id: "ramen-bowl",
    title: "Ramen Bowl",
    year: 2025,
    material: "Earthenware",
    size: "15 cm across",        // PLACEHOLDER
    description: "A deep bowl in a glossy dark glaze, with an unglazed foot.",
    images: ["ramen-still", "ramen-top-still"],
    featured: false,
    status: "available",
    price: 48,              // PLACEHOLDER
    buyLink: "",
  },
];
