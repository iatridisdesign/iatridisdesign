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
    "Have a piece in mind? There are three easy ways to start, and we'll make it together.":
      ["¿Tienes una pieza en mente? Hay tres formas fáciles de empezar, y la hacemos juntos.",
       "Tem uma peça em mente? Há três jeitos fáceis de começar, e a gente faz junto."],
    "Imagine it.": ["Imagínala.", "Imagine."],
    "Sketch it with our AI tool, upload your own drawing or photo, or simply describe what you're looking for.":
      ["Bocétala con nuestra herramienta de IA, sube tu propio dibujo o foto, o simplemente describe lo que buscas.",
       "Faça um esboço com nossa ferramenta de IA, envie seu próprio desenho ou foto, ou simplesmente descreva o que procura."],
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
    "Your description is sent to Cloudflare's AI service to make the picture, and the picture is kept for six months so you can share it with us. Concepts are rough AI sketches, not previews of the finished piece.":
      ["Tu descripción se envía al servicio de IA de Cloudflare para crear la imagen, que se guarda seis meses para que puedas compartirla con nosotros. Los bocetos son aproximaciones hechas con IA, no una vista previa de la pieza final.",
       "Sua descrição é enviada ao serviço de IA da Cloudflare para criar a imagem, que fica guardada por seis meses para você compartilhá-la conosco. Os esboços são aproximações feitas com IA, não uma prévia da peça final."],
    // ── Contact: three ways to request a commission
    "Request a commission.": ["Pide un encargo.", "Peça uma encomenda."],
    "Three ways to start. Pick whichever feels easiest and we'll take it from there by email.":
      ["Tres formas de empezar. Elige la que te resulte más fácil y seguimos por correo.",
       "Três jeitos de começar. Escolha o mais fácil para você e seguimos por e-mail."],
    "Ways to request a commission": ["Formas de pedir un encargo", "Formas de pedir uma encomenda"],
    "Sketch it with AI": ["Bocétalo con IA", "Esboce com IA"],
    "Describe it and get a concept picture": ["Descríbelo y recibe una imagen de concepto", "Descreva e receba uma imagem de conceito"],
    "Upload your own sketch": ["Sube tu propio boceto", "Envie seu próprio esboço"],
    "A drawing or photo of what you're imagining": ["Un dibujo o una foto de lo que imaginas", "Um desenho ou uma foto do que você imagina"],
    "Just describe it": ["Solo descríbelo", "Só descreva"],
    "Tell us in your own words": ["Cuéntanos con tus palabras", "Conte com suas palavras"],
    "Your sketch or photo": ["Tu boceto o foto", "Seu esboço ou foto"],
    "Your sketch": ["Tu boceto", "Seu esboço"],
    "Choose a sketch or photo": ["Elige un boceto o una foto", "Escolha um esboço ou uma foto"],
    "That picture couldn't be opened. Please try a JPG or PNG.": ["No pudimos abrir esa imagen. Prueba con un JPG o PNG.", "Não conseguimos abrir essa imagem. Tente um JPG ou PNG."],
    "Tell us about it": ["Cuéntanos sobre él", "Conte sobre ele"],
    "(optional)": ["(opcional)", "(opcional)"],
    "This is what I was thinking: a tall jug, about 25 cm, in a dark blue glaze":
      ["Esto es lo que tenía en mente: una jarra alta, de unos 25 cm, con esmalte azul oscuro",
       "Era isso que eu estava pensando: uma jarra alta, de uns 25 cm, com esmalte azul-escuro"],
    "Send my sketch": ["Enviar mi boceto", "Enviar meu esboço"],
    "Your picture is uploaded so we can see it, and kept for six months. Sending opens your email app with everything filled in.":
      ["Tu imagen se sube para que podamos verla y se guarda seis meses. Al enviar se abre tu correo con todo completo.",
       "Sua imagem é enviada para que possamos vê-la e fica guardada por seis meses. Ao enviar, seu e-mail abre com tudo preenchido."],
    "What are you looking for?": ["¿Qué estás buscando?", "O que você está procurando?"],
    "A set of six dinner plates in a speckled white glaze, for everyday use":
      ["Un juego de seis platos llanos con esmalte blanco moteado, para el día a día",
       "Um jogo de seis pratos rasos com esmalte branco pontilhado, para o dia a dia"],
    "Please describe what you're looking for: the piece or set, rough size, colours or glaze, how you'll use it, and when you'd like it.":
      ["Por favor, describe lo que buscas: la pieza o el juego, el tamaño aproximado, colores o esmalte, cómo la usarás y para cuándo la quieres.",
       "Por favor, descreva o que procura: a peça ou o jogo, o tamanho aproximado, cores ou esmalte, como vai usar e para quando quer."],
    "Send request": ["Enviar pedido", "Enviar pedido"],
    "Sending opens your email app with your request filled in.": ["Al enviar se abre tu correo con el pedido completo.", "Ao enviar, seu e-mail abre com o pedido preenchido."],
    "Your email app should open now with everything filled in. If it doesn't, write to us at {e}.":
      ["Tu correo debería abrirse ahora con todo completo. Si no se abre, escríbenos a {e}.",
       "Seu e-mail deve abrir agora com tudo preenchido. Se não abrir, escreva para {e}."],
    "Please choose a sketch or photo first.": ["Primero elige un boceto o una foto.", "Primeiro escolha um esboço ou uma foto."],
    "Uploading your sketch…": ["Subiendo tu boceto…", "Enviando seu esboço…"],
    "That's a lot of uploads at once. Please wait a minute and try again.": ["Son muchas subidas seguidas. Espera un minuto y vuelve a intentarlo.", "São muitos envios seguidos. Espere um minuto e tente de novo."],
    "The upload didn't work. Please try again, or email us at {e} and attach your sketch.":
      ["La subida no funcionó. Inténtalo de nuevo o escríbenos a {e} con tu boceto adjunto.",
       "O envio não funcionou. Tente de novo ou escreva para {e} com seu esboço anexado."],
    "Commission request": ["Pedido de encargo", "Pedido de encomenda"],
    "Hello,\n\nHere's a sketch of what I'm thinking:\n{u}\n\n": ["Hola:\n\nAquí va un boceto de lo que tengo en mente:\n{u}\n\n", "Olá,\n\nAqui vai um esboço do que estou pensando:\n{u}\n\n"],
    "Hello,\n\nThis is what I'm looking for:\n\n{d}\n\n": ["Hola:\n\nEsto es lo que estoy buscando:\n\n{d}\n\n", "Olá,\n\nIsto é o que estou procurando:\n\n{d}\n\n"],
    "Let's keep it to clay: describe a bowl, vase, mug, plate or other ceramic piece.":
      ["Hablemos de cerámica: describe un bol, un jarrón, una taza, un plato u otra pieza de barro.",
       "Vamos falar de cerâmica: descreva uma tigela, um vaso, uma caneca, um prato ou outra peça de barro."],
    "That's a lot of concepts at once. Please wait a minute and try again.":
      ["Son muchos bocetos seguidos. Espera un minuto y vuelve a intentarlo.",
       "São muitos esboços seguidos. Espere um minuto e tente de novo."],
    "Your concept will appear here.": ["Tu boceto aparecerá aquí.", "Seu esboço vai aparecer aqui."],
    "Shaping your concept… this takes about 10 seconds.": ["Dando forma a tu boceto… tarda unos 10 segundos.", "Dando forma ao seu esboço… leva uns 10 segundos."],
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
