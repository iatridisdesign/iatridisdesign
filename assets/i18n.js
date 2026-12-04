/*
  ─────────────────────────────────────────────────────────────
  TRANSLATIONS — English, Spanish (es) and Portuguese (pt)
  ─────────────────────────────────────────────────────────────

  How the language is chosen for each visitor (in this order):
    1. The language they picked before with the EN · ES · PT switcher
    2. Their browser language, if it is Spanish or Portuguese
    3. Their time zone (e.g. Buenos Aires → Spanish, São Paulo → Portuguese)
    4. English

  Nothing is sent to any outside service: it all happens in the browser.

  The English text on the pages is the key. If you change English text in an
  HTML file, update the matching line below too, or that line will stay in
  English for everyone. Piece names and descriptions are translated in
  assets/pieces.js (the es: and pt: parts of each piece).
*/
(function () {
  const LANGS = ["en", "es", "pt"];
  const LOCALE = { en: "en-US", es: "es", pt: "pt-BR" };

  const STR = {
    // ── Shared: header, footer, page titles
    "Skip to content": ["Saltar al contenido", "Pular para o conteúdo"],
    "Ceramics": ["Cerámica", "Cerâmica"],
    "Work": ["Obra", "Obras"],
    "Shop": ["Tienda", "Loja"],
    "About": ["Estudio", "Sobre"],
    "Contact": ["Contacto", "Contato"],
    "Menu": ["Menú", "Menu"],
    "Main": ["Principal", "Principal"],
    "Handmade ceramics.": ["Cerámica hecha a mano.", "Cerâmica feita à mão."],
    "Handmade Ceramics": ["Cerámica hecha a mano", "Cerâmica feita à mão"],
    "Explore": ["Explorar", "Explorar"],
    "Follow": ["Seguir", "Siga"],
    "Email": ["Correo", "E-mail"],
    "Iatridis Design. All rights reserved.": ["Iatridis Design. Todos los derechos reservados.", "Iatridis Design. Todos os direitos reservados."],
    "Page not found": ["Página no encontrada", "Página não encontrada"],
    "Language": ["Idioma", "Idioma"],

    // ── Home
    "Handmade ceramics": ["Cerámica hecha a mano", "Cerâmica feita à mão"],
    "Forms for the everyday, made by hand.": ["Formas para el día a día, hechas a mano.", "Formas para o dia a dia, feitas à mão."],
    "A ceramic practice that lives between exhibition and everyday use. Plates, jars and bowls, each one part of an ongoing process of experimentation, change and rediscovery.":
      ["Una práctica cerámica que vive entre la exposición y el uso cotidiano. Platos, vasijas y cuencos, cada uno parte de un proceso continuo de experimentación, cambio y redescubrimiento.",
       "Uma prática cerâmica que vive entre a exposição e o uso cotidiano. Pratos, potes e tigelas, cada um parte de um processo contínuo de experimentação, mudança e redescoberta."],
    "Shop pieces": ["Ver la tienda", "Ver a loja"],
    "View the work": ["Ver la obra", "Ver as obras"],
    "Leaf-shaped earthenware plate with fine vein texture, held up against a blue sky":
      ["Plato de loza con forma de hoja y textura de nervaduras, sostenido contra un cielo azul", "Prato de faiança em forma de folha com textura de nervuras, erguido contra um céu azul"],
    "Selected pieces": ["Piezas seleccionadas", "Peças selecionadas"],
    "Recent work": ["Obra reciente", "Trabalhos recentes"],
    "See all work →": ["Ver toda la obra →", "Ver todas as obras →"],
    "Underside of a plate, showing the throwing rings and the Iatridis Design signature":
      ["Base de un plato, con los anillos del torno y la firma de Iatridis Design", "Base de um prato, com os anéis do torno e a assinatura da Iatridis Design"],
    "The studio": ["El estudio", "O ateliê"],
    "Every piece is signed and made one at a time.": ["Cada pieza está firmada y hecha una por una.", "Cada peça é assinada e feita uma de cada vez."],
    "Each piece is shaped, glazed and fired by hand, so no two are exactly alike. Small variations in form and glaze are part of the work.":
      ["Cada pieza se modela, se esmalta y se hornea a mano, así que no hay dos iguales. Las pequeñas variaciones de forma y esmalte son parte de la obra.",
       "Cada peça é modelada, esmaltada e queimada à mão, então não há duas iguais. Pequenas variações de forma e esmalte fazem parte do trabalho."],
    "About the studio": ["Sobre el estudio", "Sobre o ateliê"],
    "Stay in touch": ["Sigamos en contacto", "Fique por dentro"],
    "Hear about new pieces first.": ["Las piezas nuevas, antes que nadie.", "Saiba das peças novas antes de todo mundo."],
    "New work is released in small batches. Follow along on Instagram or ask to be added to the list.":
      ["Las piezas nuevas salen en tandas pequeñas. Sigue el estudio en Instagram o pide que te sumen a la lista.",
       "As peças novas saem em pequenos lotes. Acompanhe no Instagram ou peça para entrar na lista."],
    "Follow @iatridisdesign": ["Seguir a @iatridisdesign", "Seguir @iatridisdesign"],
    "Join the list": ["Unirme a la lista", "Entrar na lista"],
    "Add me to the list": ["Quiero sumarme a la lista", "Quero entrar na lista"],

    // ── Work
    "Gallery": ["Galería", "Galeria"],
    "Ongoing bodies of work in earthenware and stoneware. Select a piece to see more photos.":
      ["Series en curso en loza y gres. Elige una pieza para ver más fotos.", "Séries em andamento em faiança e grés. Escolha uma peça para ver mais fotos."],
    "See something you like?": ["¿Te gustó algo?", "Gostou de alguma peça?"],
    "Available pieces are in the shop. For anything else, just ask.":
      ["Las piezas disponibles están en la tienda. Para cualquier otra cosa, solo pregunta.", "As peças disponíveis estão na loja. Para qualquer outra coisa, é só perguntar."],
    "Visit the shop": ["Ir a la tienda", "Ir à loja"],
    "Get in touch": ["Escríbeme", "Fale comigo"],

    // ── Shop
    "Available now": ["Disponible ahora", "Disponível agora"],
    "Each piece is one of a kind. When it's gone, it's gone.": ["Cada pieza es única. Cuando se va, no vuelve.", "Cada peça é única. Quando acaba, acabou."],
    "Shipping": ["Envíos", "Envio"],
    "Pieces ship within 3–5 business days, wrapped by hand and double-boxed. Shipping cost depends on where you are and is confirmed by email before you pay.":
      ["Las piezas se envían en 3 a 5 días hábiles, envueltas a mano y en doble caja. El costo de envío depende de dónde estés y se confirma por correo antes de pagar.",
       "As peças são enviadas em 3 a 5 dias úteis, embaladas à mão e em caixa dupla. O frete depende de onde você está e é confirmado por e-mail antes do pagamento."],
    "Care": ["Cuidados", "Cuidados"],
    "Hand-wash in warm, soapy water and avoid sudden changes in temperature. If you plan to eat or drink from a piece, ask first and I'll confirm whether its glaze is suitable.":
      ["Lavar a mano con agua tibia y jabón, y evitar cambios bruscos de temperatura. Si piensas comer o beber en una pieza, pregunta antes y te confirmo si su esmalte es apto.",
       "Lave à mão com água morna e sabão e evite mudanças bruscas de temperatura. Se pretende comer ou beber em uma peça, pergunte antes e eu confirmo se o esmalte é adequado."],
    "Commissions": ["Encargos", "Encomendas"],
    "A small number of custom pieces are taken on each season: sets, sizes or glazes you don't see here.":
      ["Cada temporada acepto algunos encargos: juegos, tamaños o esmaltes que no ves aquí.", "A cada temporada aceito algumas encomendas: conjuntos, tamanhos ou esmaltes que você não vê aqui."],
    "with what you have in mind.": ["y cuéntame qué tienes en mente.", "e conte o que você tem em mente."],

    // ── About
    "Iatridis Design is a small ceramic studio making work that lives between exhibition and everyday use.":
      ["Iatridis Design es un pequeño estudio de cerámica que hace obra entre la exposición y el uso cotidiano.",
       "A Iatridis Design é um pequeno ateliê de cerâmica que cria peças entre a exposição e o uso cotidiano."],
    "It started with a single class and a lump of clay that refused to centre. Years later the work moves in ongoing bodies: plates, jars, bowls and cups made to be looked at and to be used. Each piece is part of a larger process of experimentation, change and rediscovery.":
      ["Empezó con una sola clase y un bollo de arcilla que no se dejaba centrar. Años después, la obra avanza en series: platos, vasijas, cuencos y tazas hechos para mirar y para usar. Cada pieza es parte de un proceso más amplio de experimentación, cambio y redescubrimiento.",
       "Começou com uma única aula e um bolo de argila que se recusava a centralizar. Anos depois, o trabalho segue em séries: pratos, potes, tigelas e xícaras feitos para olhar e para usar. Cada peça faz parte de um processo maior de experimentação, mudança e redescoberta."],
    "Pieces are made in small batches, one at a time, and every one is signed on the underside. When a batch sells out, the next one is always a little different.":
      ["Las piezas se hacen en tandas pequeñas, una por una, y cada una lleva la firma en la base. Cuando una tanda se agota, la siguiente siempre es un poco distinta.",
       "As peças são feitas em pequenos lotes, uma de cada vez, e todas são assinadas na base. Quando um lote esgota, o próximo é sempre um pouco diferente."],
    "Process": ["Proceso", "Processo"],
    "How the work is made": ["Cómo se hace", "Como é feito"],
    "Clay": ["Arcilla", "Argila"],
    "Work is made in earthenware and stoneware: warm, forgiving clays that take colour beautifully and keep the softness of the hand that shaped them.":
      ["Se trabaja en loza y gres: arcillas cálidas y nobles que toman muy bien el color y conservan la suavidad de la mano que les dio forma.",
       "O trabalho é feito em faiança e grés: argilas quentes e generosas que recebem bem a cor e guardam a suavidade da mão que as moldou."],
    "Making": ["Modelado", "Modelagem"],
    "Pieces are shaped by hand and on the wheel, so each one carries small marks of how it was made.":
      ["Las piezas se modelan a mano y en el torno, así que cada una conserva pequeñas marcas de cómo fue hecha.", "As peças são modeladas à mão e no torno, então cada uma carrega pequenas marcas de como foi feita."],
    "Glaze": ["Esmalte", "Esmalte"],
    "Glazes are applied by hand. Drips, pooling and variation from piece to piece are part of the result.":
      ["Los esmaltes se aplican a mano. Los chorreados, las acumulaciones y las diferencias entre piezas son parte del resultado.", "Os esmaltes são aplicados à mão. Escorridos, acúmulos e variações de peça para peça fazem parte do resultado."],
    "Let's talk.": ["Hablemos.", "Vamos conversar."],
    "For commissions, stockists, exhibitions or questions about a piece.":
      ["Para encargos, tiendas, exposiciones o consultas sobre una pieza.", "Para encomendas, lojas, exposições ou dúvidas sobre uma peça."],

    // ── Contact
    "Questions about a piece, commissions, wholesale or exhibitions. Emails are usually answered within a few days.":
      ["Consultas sobre una pieza, encargos, ventas al por mayor o exposiciones. Los correos suelen responderse en pocos días.",
       "Dúvidas sobre uma peça, encomendas, atacado ou exposições. Os e-mails costumam ser respondidos em poucos dias."],
    "Newsletter": ["Novedades", "Novidades"],
    "Start a commission →": ["Hacer un encargo →", "Fazer uma encomenda →"],
    "Join the list →": ["Unirme a la lista →", "Entrar na lista →"],
    "Commission inquiry": ["Consulta por encargo", "Pedido de encomenda"],

    // ── Home: commission teaser under the hero buttons
    "Request a commission": ["Pedir un encargo", "Pedir uma encomenda"],
    "Have a piece in mind? Sketch it with our AI concept tool and we'll make it together.":
      ["¿Tienes una pieza en mente? Bocétala con nuestra herramienta de IA y la hacemos juntos.",
       "Tem uma peça em mente? Faça um esboço com nossa ferramenta de IA e a gente faz junto."],
    "Imagine it.": ["Imagínala.", "Imagine."],
    "Describe your idea and get an AI concept sketch in seconds. Photos of pieces you love help too.":
      ["Describe tu idea y recibe un boceto con IA en segundos. Las fotos de piezas que te gustan también ayudan.",
       "Descreva sua ideia e receba um esboço com IA em segundos. Fotos de peças que você ama também ajudam."],
    "Shape it together.": ["Le damos forma juntos.", "Damos forma juntos."],
    "Send us the sketch and we'll talk through size, clay, glaze and timing.":
      ["Envíanos el boceto y conversamos sobre tamaño, arcilla, esmalte y plazos.",
       "Envie o esboço e conversamos sobre tamanho, argila, esmalte e prazos."],
    "Made by hand.": ["Hecha a mano.", "Feita à mão."],
    "Your piece is thrown, glazed and fired in the studio, with progress photos along the way.":
      ["Tu pieza se tornea, esmalta y hornea en el taller, con fotos del proceso en cada etapa.",
       "Sua peça é torneada, esmaltada e queimada no ateliê, com fotos do processo em cada etapa."],
    // ── Contact: commission concept sketch
    "Dream up a commission.": ["Imagina tu encargo.", "Imagine sua encomenda."],
    "Describe the piece you have in mind and get a quick sketch to start the conversation.":
      ["Describe la pieza que tienes en mente y recibe un boceto rápido para empezar a conversar.", "Descreva a peça que você imagina e receba um esboço rápido para começar a conversa."],
    "What would you like made?": ["¿Qué te gustaría encargar?", "O que você gostaria de encomendar?"],
    "A large serving bowl in a plum speckle glaze, with a wavy rim":
      ["Una fuente grande con esmalte ciruela moteado y borde ondulado", "Uma travessa grande com esmalte ameixa pintado e borda ondulada"],
    "Create concept": ["Crear boceto", "Criar esboço"],
    "Your description and photo are sent to Cloudflare's AI service to make the picture. Your photo isn't kept; the sketch is kept for six months so you can share it with us. Concepts are rough AI sketches, not previews of the finished piece.":
      ["Tu descripción y tu foto se envían al servicio de IA de Cloudflare para crear la imagen. Tu foto no se guarda; el boceto se guarda seis meses para que puedas compartirlo con nosotros. Los bocetos son aproximaciones hechas con IA, no una vista previa de la pieza final.",
       "Sua descrição e sua foto são enviadas ao serviço de IA da Cloudflare para criar a imagem. Sua foto não fica guardada; o esboço fica guardado por seis meses para você compartilhá-lo conosco. Os esboços são aproximações feitas com IA, não uma prévia da peça final."],
    "Add a photo": ["Agregar una foto", "Adicionar uma foto"],
    "(optional)": ["(opcional)", "(opcional)"],
    "A piece, colour or texture you love. The AI uses it as inspiration.":
      ["Una pieza, un color o una textura que te guste. La IA la usa como inspiración.",
       "Uma peça, uma cor ou uma textura que você ama. A IA usa como inspiração."],
    "Photo added": ["Foto agregada", "Foto adicionada"],
    "Remove": ["Quitar", "Remover"],
    "Your reference photo": ["Tu foto de referencia", "Sua foto de referência"],
    "That photo couldn't be opened. Please try a JPG or PNG.": ["No pudimos abrir esa foto. Prueba con un JPG o PNG.", "Não conseguimos abrir essa foto. Tente um JPG ou PNG."],
    "That photo couldn't be used. Please try a JPG or PNG.": ["No pudimos usar esa foto. Prueba con un JPG o PNG.", "Não conseguimos usar essa foto. Tente um JPG ou PNG."],
    "(based on my photo)": ["(basado en mi foto)", "(com base na minha foto)"],
    "I'll attach my reference photo to this email.\n\n": ["Adjunto mi foto de referencia a este correo.\n\n", "Vou anexar minha foto de referência a este e-mail.\n\n"],
    "Let's keep it to clay: describe a bowl, vase, mug, plate or other ceramic piece.":
      ["Hablemos de cerámica: describe un bol, un jarrón, una taza, un plato u otra pieza de barro.",
       "Vamos falar de cerâmica: descreva uma tigela, um vaso, uma caneca, um prato ou outra peça de barro."],
    "That's a lot of concepts at once. Please wait a minute and try again.":
      ["Son muchos bocetos seguidos. Espera un minuto y vuelve a intentarlo.",
       "São muitos esboços seguidos. Espere um minuto e tente de novo."],
    "Your concept will appear here.": ["Tu boceto aparecerá aquí.", "Seu esboço vai aparecer aqui."],
    "Shaping your concept… this takes 10 to 20 seconds.": ["Dando forma a tu boceto… tarda entre 10 y 20 segundos.", "Dando forma ao seu esboço… leva de 10 a 20 segundos."],
    "That didn't work. Please try again in a moment.": ["No funcionó. Vuelve a intentarlo en un momento.", "Não funcionou. Tente de novo em instantes."],
    "Try another": ["Probar otro", "Tentar outro"],
    "Send this concept": ["Enviar este boceto", "Enviar este esboço"],
    "AI concept sketch: {d}": ["Boceto con IA: {d}", "Esboço com IA: {d}"],
    "Commission concept": ["Boceto de encargo", "Esboço de encomenda"],
    "Hello,\n\nI'd love a commission like this:\n\n{d}\n\nConcept sketch: {u}\n\n":
      ["Hola:\n\nMe encantaría encargar algo así:\n\n{d}\n\nBoceto: {u}\n\n", "Olá,\n\nEu adoraria encomendar algo assim:\n\n{d}\n\nEsboço: {u}\n\n"],

    // ── 404
    "This page cracked in the kiln.": ["Esta página se rajó en el horno.", "Esta página rachou no forno."],
    "The page you're looking for doesn't exist or has moved.": ["La página que buscas no existe o cambió de lugar.", "A página que você procura não existe ou mudou de lugar."],
    "Back to home": ["Volver al inicio", "Voltar ao início"],

    // ── Shop cards, photo viewer, emails (used by site.js; {x} gets filled in)
    "Price on request": ["Precio a consultar", "Preço sob consulta"],
    "Sold · In a happy home": ["Vendida · En un hogar feliz", "Vendida · Num lar feliz"],
    "{n} photos": ["{n} fotos", "{n} fotos"],
    "Buy": ["Comprar", "Comprar"],
    "Inquire": ["Consultar", "Consultar"],
    "View photos of {t}": ["Ver fotos de {t}", "Ver fotos de {t}"],
    "Photo viewer": ["Visor de fotos", "Visualizador de fotos"],
    "Close": ["Cerrar", "Fechar"],
    "Previous photo": ["Foto anterior", "Foto anterior"],
    "Next photo": ["Foto siguiente", "Próxima foto"],
    "{t}, photo {i} of {n}": ["{t}, foto {i} de {n}", "{t}, foto {i} de {n}"],
    "Inquiry: {t}": ["Consulta: {t}", "Consulta: {t}"],
    "Hello,\n\nI'm interested in \"{t}\". Is it still available?\n\n":
      ["Hola:\n\nMe interesa \"{t}\". ¿Sigue disponible?\n\n", "Olá,\n\nTenho interesse em \"{t}\". Ainda está disponível?\n\n"],
    "New pieces are on the way. Follow along on {ig} to hear first.":
      ["Hay piezas nuevas en camino. Sigue el estudio en {ig} para enterarte primero.", "Novas peças estão a caminho. Acompanhe no {ig} para saber antes."],
    "Earthenware": ["Loza", "Faiança"],
    "Stoneware": ["Gres", "Grés"],
    "tall": ["de alto", "de altura"],
    "across": ["de diámetro", "de diâmetro"],
  };

  // Time zones that point to a Spanish- or Portuguese-speaking place
  const ES_TZ = ["America/Buenos_Aires", "America/Montevideo", "America/Santiago", "America/Punta_Arenas", "America/Asuncion",
    "America/La_Paz", "America/Lima", "America/Bogota", "America/Caracas", "America/Guayaquil", "Pacific/Galapagos",
    "America/Mexico_City", "America/Cancun", "America/Merida", "America/Monterrey", "America/Matamoros", "America/Chihuahua",
    "America/Ciudad_Juarez", "America/Ojinaga", "America/Hermosillo", "America/Mazatlan", "America/Bahia_Banderas", "America/Tijuana",
    "America/Guatemala", "America/El_Salvador", "America/Tegucigalpa", "America/Managua", "America/Costa_Rica", "America/Panama",
    "America/Havana", "America/Santo_Domingo", "America/Puerto_Rico", "Europe/Madrid", "Atlantic/Canary", "Africa/Ceuta", "Africa/Malabo"];
  const PT_TZ = ["America/Sao_Paulo", "America/Bahia", "America/Fortaleza", "America/Recife", "America/Belem", "America/Maceio",
    "America/Araguaina", "America/Santarem", "America/Manaus", "America/Cuiaba", "America/Campo_Grande", "America/Porto_Velho",
    "America/Boa_Vista", "America/Rio_Branco", "America/Eirunepe", "America/Noronha", "Europe/Lisbon", "Atlantic/Azores",
    "Atlantic/Madeira", "Africa/Luanda", "Africa/Maputo", "Atlantic/Cape_Verde", "Africa/Bissau", "Africa/Sao_Tome", "Asia/Dili", "Asia/Macau"];

  function detect() {
    try { const saved = localStorage.getItem("lang"); if (LANGS.includes(saved)) return saved; } catch (e) {}
    const first = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase().slice(0, 2);
    if (first === "es" || first === "pt") return first;
    let tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (PT_TZ.includes(tz)) return "pt";
    if (ES_TZ.includes(tz) || tz.startsWith("America/Argentina/")) return "es";
    return "en";
  }

  let lang = detect();
  const listeners = [];
  const norm = (s) => s.replace(/\s+/g, " ").trim();

  function t(key, vars) {
    let s = key;
    if (lang !== "en" && STR[key]) s = STR[key][lang === "es" ? 0 : 1];
    if (vars) for (const k in vars) s = s.split(`{${k}}`).join(vars[k]);
    return s;
  }

  /* ── Translate the static page ── */
  const origText = new WeakMap();
  const origAttr = new WeakMap();
  const origTitle = document.title;
  const SKIP = "script, style, [data-pieces], .lightbox, .lang-switch, [data-no-i18n]";

  function translatePage() {
    document.documentElement.lang = lang;
    document.title = origTitle.split(" · ").map((part) => t(part)).join(" · ");

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.parentElement && n.parentElement.closest(SKIP)) continue;
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      const orig = origText.get(n), key = norm(orig);
      if (!key || !STR[key]) continue;
      const lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
      n.nodeValue = lead + t(key) + trail;
    }

    document.querySelectorAll("[alt], [aria-label], [placeholder], a[href^='mailto:']").forEach((el) => {
      if (el.closest(SKIP)) return;
      if (!origAttr.has(el)) origAttr.set(el, { alt: el.getAttribute("alt"), aria: el.getAttribute("aria-label"), ph: el.getAttribute("placeholder"), href: el.getAttribute("href") });
      const o = origAttr.get(el);
      if (o.alt && STR[o.alt]) el.setAttribute("alt", t(o.alt));
      if (o.aria && STR[o.aria]) el.setAttribute("aria-label", t(o.aria));
      if (o.ph && STR[o.ph]) el.setAttribute("placeholder", t(o.ph));
      if (o.href && o.href.startsWith("mailto:") && o.href.includes("subject=")) {
        const u = o.href.split("?"), params = new URLSearchParams(u[1]);
        const subj = params.get("subject");
        if (subj && STR[subj]) el.setAttribute("href", `${u[0]}?subject=${encodeURIComponent(t(subj))}`);
        else el.setAttribute("href", o.href);
      }
    });
  }

  /* ── EN · ES · PT switcher, added to the menu ── */
  function addSwitcher() {
    const nav = document.querySelector(".nav");
    if (!nav || nav.querySelector(".lang-switch")) return;
    const box = document.createElement("div");
    box.className = "lang-switch";
    box.setAttribute("role", "group");
    box.innerHTML = LANGS.map((l) => `<button type="button" data-lang="${l}" lang="${l}">${l.toUpperCase()}</button>`).join("");
    nav.appendChild(box);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (b) setLang(b.dataset.lang, true);
    });
    markSwitcher();
  }
  function markSwitcher() {
    document.querySelectorAll(".lang-switch").forEach((box) => {
      box.setAttribute("aria-label", t("Language"));
      box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    });
  }

  function setLang(l, remember) {
    if (!LANGS.includes(l)) return;
    lang = l;
    if (remember) { try { localStorage.setItem("lang", l); } catch (e) {} }
    translatePage();
    markSwitcher();
    listeners.forEach((fn) => fn(lang));
  }

  window.I18N = {
    get lang() { return lang; },
    get locale() { return LOCALE[lang]; },
    t,
    set: setLang,
    onChange: (fn) => listeners.push(fn),
    // piece field in the current language, falling back to English
    field: (piece, name) => (piece[lang] && piece[lang][name]) || piece[name] || "",
  };

  addSwitcher();
  translatePage();
})();
