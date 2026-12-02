/* Iatridis Design — shared behaviour. Piece data lives in assets/pieces.js. */
(function () {
  const SITE = window.SITE || {};
  const PIECES = window.PIECES || [];
  const IMG = (name, small) => `assets/img/${name}${small ? "-sm" : ""}.webp`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ── Header: mobile menu + border on scroll ── */
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) nav.classList.remove("open"); });
  }
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-email]").forEach((el) => { el.href = `mailto:${SITE.email}`; if (!el.textContent.trim()) el.textContent = SITE.email; });

  /* ── Helpers ── */
  const money = (n) =>
    n == null ? "Price on request" :
    new Intl.NumberFormat(undefined, { style: "currency", currency: SITE.currency || "USD", maximumFractionDigits: 0 }).format(n);
  const meta = (p) => [p.material, p.year].filter(Boolean).join(", ");
  const inquireHref = (p) =>
    `mailto:${SITE.email}?subject=${encodeURIComponent(`Inquiry: ${p.title}`)}&body=${encodeURIComponent(`Hello,\n\nI'm interested in "${p.title}". Is it still available?\n\n`)}`;

  /* ── Render piece grids ──
     <div class="grid" data-pieces="featured|all|shop"></div> */
  document.querySelectorAll("[data-pieces]").forEach((grid) => {
    const mode = grid.dataset.pieces;
    let list = PIECES;
    if (mode === "featured") list = PIECES.filter((p) => p.featured).slice(0, 3);
    if (mode === "shop") list = PIECES.filter((p) => p.status === "available" || p.status === "sold")
      .sort((a, b) => (a.status === "sold") - (b.status === "sold"));

    if (!list.length) {
      grid.outerHTML = `<p class="muted">New pieces are on the way. Follow along on <a href="https://instagram.com/${esc(SITE.instagram)}">Instagram</a> to hear first.</p>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const sold = p.status === "sold";
      const count = p.images.length > 1 ? `<span class="badge badge-count">${p.images.length} photos</span>` : "";
      const badge = sold ? `<span class="badge">Sold</span>` : "";
      const media = `
        <div class="card-media">
          <img src="${IMG(p.images[0], true)}" alt="${esc(p.title)}, ${esc(meta(p).toLowerCase())}" loading="lazy" width="800" height="1000">
          ${badge}${count}
        </div>`;

      if (mode === "shop") {
        const action = sold ? "" :
          p.buyLink
            ? `<a class="btn" href="${esc(p.buyLink)}" rel="noopener">Buy</a>`
            : `<a class="btn btn-ghost" href="${inquireHref(p)}">Inquire</a>`;
        return `
          <article class="card-wrap">
            <button class="card ${sold ? "is-sold" : ""}" data-open="${esc(p.id)}" type="button" aria-label="View photos of ${esc(p.title)}">
              ${media}
              <div class="card-body">
                <div><div class="card-title">${esc(p.title)}</div><div class="card-meta">${esc(meta(p))}${p.size ? ` · ${esc(p.size)}` : ""}</div></div>
                <div class="card-price">${sold ? "Sold" : esc(money(p.price))}</div>
              </div>
            </button>
            ${action ? `<div class="card-actions">${action}</div>` : ""}
          </article>`;
      }

      return `
        <button class="card" data-open="${esc(p.id)}" type="button" aria-label="View photos of ${esc(p.title)}">
          ${media}
          <div class="card-body"><div><div class="card-title">${esc(p.title)}</div><div class="card-meta">${esc(meta(p))}</div></div></div>
        </button>`;
    }).join("");
  });

  /* ── Lightbox ── */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Photo viewer");
  lb.innerHTML = `
    <div class="lb-head">
      <div><div class="lb-title"></div><div class="lb-meta"></div></div>
      <button class="lb-btn lb-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="lb-stage"><img alt=""></div>
    <div class="lb-foot">
      <button class="lb-btn lb-prev" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div style="text-align:center;flex:1"><p class="lb-desc"></p><div class="lb-count"></div></div>
      <button class="lb-btn lb-next" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>`;
  document.body.appendChild(lb);

  const $ = (s) => lb.querySelector(s);
  const stage = $(".lb-stage"), img = $(".lb-stage img");
  let piece = null, idx = 0, opener = null;

  function show() {
    stage.classList.remove("zoomed");
    img.src = IMG(piece.images[idx]);
    img.alt = `${piece.title}, photo ${idx + 1} of ${piece.images.length}`;
    $(".lb-count").textContent = piece.images.length > 1 ? `${idx + 1} / ${piece.images.length}` : "";
    $(".lb-prev").disabled = idx === 0;
    $(".lb-next").disabled = idx === piece.images.length - 1;
    const single = piece.images.length < 2;
    $(".lb-prev").style.visibility = $(".lb-next").style.visibility = single ? "hidden" : "visible";
  }
  function open(id, from) {
    piece = PIECES.find((p) => p.id === id);
    if (!piece) return;
    idx = 0; opener = from;
    $(".lb-title").textContent = piece.title;
    $(".lb-meta").textContent = [meta(piece), piece.size].filter(Boolean).join(" · ");
    $(".lb-desc").textContent = piece.description || "";
    show();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".lb-close").focus();
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  const step = (d) => { const n = idx + d; if (piece && n >= 0 && n < piece.images.length) { idx = n; show(); } };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open]");
    if (t) open(t.dataset.open, t);
  });
  $(".lb-close").addEventListener("click", close);
  $(".lb-prev").addEventListener("click", () => step(-1));
  $(".lb-next").addEventListener("click", () => step(1));
  img.addEventListener("click", (e) => {
    const r = img.getBoundingClientRect();
    img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    stage.classList.toggle("zoomed");
  });
  stage.addEventListener("click", (e) => { if (e.target === stage) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  let sx = 0, sy = 0;
  stage.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (stage.classList.contains("zoomed") || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  });
})();
