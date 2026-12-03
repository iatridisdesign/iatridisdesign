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
    es / pt     Spanish and Portuguese title and description. Leave one out and
                that language shows the English text instead. Sizes translate
                "tall" and "across" automatically.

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
    es: { title: "Jarrón Atardecer", description: "Un cuerpo lila suave que se entibia en ámbar y se quiebra en chorreados rojo óxido hacia la base." },
    pt: { title: "Vaso Pôr do Sol", description: "Um corpo lilás suave que aquece em âmbar e se desfaz em escorridos vermelho-ferrugem na base." },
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
    es: { title: "Vasija Ciruela", description: "Esmalte ciruela profundo salpicado de motas verde pálido sobre un pie de arcilla al natural. Firmada en la base." },
    pt: { title: "Pote Ameixa", description: "Esmalte ameixa profundo salpicado de pintas verde-claras sobre um pé de argila crua. Assinado na base." },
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
    es: { title: "Jarrón Chorreado Medianoche", description: "Esmalte azul oscuro vertido sobre el hombro, que corre en largos chorreados por un cuerpo gris." },
    pt: { title: "Vaso Escorrido Meia-Noite", description: "Esmalte azul-escuro derramado sobre o ombro, escorrendo em longas gotas por um corpo cinza." },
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
    es: { title: "Vasija Verde Azulado", description: "Capas de esmalte verde azulado sobre una franja oscura en el pie." },
    pt: { title: "Pote Azul-Petróleo", description: "Camadas de esmalte azul-petróleo sobre uma faixa escura no pé." },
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
    es: { title: "Vaso Cielo Nocturno", description: "Azul profundo con motas claras y burbujeantes que caen como lluvia. Gres al natural en el pie." },
    pt: { title: "Copo Céu Noturno", description: "Azul profundo com pintas claras e borbulhantes que caem como chuva. Grés cru no pé." },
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
    es: { title: "Vaso Salpicado", description: "Negro salpicado libremente sobre un esmalte blanco cremoso, con un suave pellizco en el borde." },
    pt: { title: "Copo Respingado", description: "Preto respingado livremente sobre um esmalte branco cremoso, com um leve beliscão na borda." },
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
    es: { title: "Taza de Espresso", description: "Esmalte marrón oscuro brillante que se detiene justo antes del pie de arcilla al natural y deja un solo chorreado largo." },
    pt: { title: "Xícara de Espresso", description: "Esmalte marrom-escuro brilhante que para pouco antes do pé de argila crua, deixando uma única gota longa." },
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
    es: { title: "Plato Hoja", description: "Plato con la impresión de una hoja y un esmalte claro y brillante que se asienta en cada nervadura." },
    pt: { title: "Prato Folha", description: "Prato com a impressão de uma folha e um esmalte claro e brilhante que assenta em cada nervura." },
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
    es: { title: "Vasija Azul", description: "Esmalte cobalto vertido sobre el hombro, que corre libremente por el cuerpo blanco." },
    pt: { title: "Pote Azul", description: "Esmalte cobalto derramado sobre o ombro, escorrendo pelo corpo branco." },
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
    es: { title: "Plato", description: "Un plato pequeño y bajo, salpicado de negro sobre un blanco cálido. Para anillos, llaves o una pizca de sal." },
    pt: { title: "Prato", description: "Um pratinho raso respingado de preto sobre branco quente. Para anéis, chaves ou uma pitada de sal." },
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
    es: { title: "Mate", description: "Un mate con la mitad superior en cobalto sobre una base blanca cremosa." },
    pt: { title: "Cuia de Mate", description: "Uma cuia de mate com a metade de cima em cobalto sobre uma base branca cremosa." },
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
    es: { title: "Vasija con Flores", description: "Una rama en flor pintada a mano en coral sobre un esmalte blanco suave." },
    pt: { title: "Pote com Flores", description: "Um galho florido pintado à mão em coral sobre um esmalte branco suave." },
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
    es: { title: "Cuenco para Ramen", description: "Un cuenco hondo con esmalte oscuro brillante y el pie sin esmaltar." },
    pt: { title: "Tigela de Ramen", description: "Uma tigela funda com esmalte escuro brilhante e o pé sem esmalte." },
  },
];
