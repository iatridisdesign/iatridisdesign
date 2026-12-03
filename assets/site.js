/* Iatridis Design — shared behaviour.
   Piece data lives in assets/pieces.js, translations in assets/i18n.js. */
(function () {
  const SITE = window.SITE || {};
  const PIECES = window.PIECES || [];
  const I18N = window.I18N || { t: (s, v) => { for (const k in v || {}) s = s.split(`{${k}}`).join(v[k]); return s; }, field: (p, n) => p[n] || "", locale: "en-US", onChange() {} };
  const t = I18N.t;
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

  /* ── Piece text in the current language ── */
  const title = (p) => I18N.field(p, "title");
  const desc = (p) => I18N.field(p, "description");
  const size = (p) => I18N.field(p, "size").replace(/\b(tall|across)\b/g, (w) => t(w));
  const meta = (p) => [t(p.material || ""), p.year].filter(Boolean).join(", ");
  /* ── Prices: pesos in Argentina (official rate), reais in Brazil, dollars elsewhere ──
     Rates come from assets/rates.json, refreshed daily by scripts/update-rates.py.
     Prices in pieces.js stay in US dollars; they are converted and rounded here. */
  const LOCAL = {
    AR: { code: "ARS", locale: "es-AR", step: 1000, note: "Prices in Argentine pesos at the official exchange rate, updated {d}." },
    BR: { code: "BRL", locale: "pt-BR", step: 5, note: "Prices in Brazilian reais at the day's exchange rate, updated {d}." },
  }[I18N.region || ""];
  let rates = null;
  const rate = () => (LOCAL && rates && rates[LOCAL.code]) || 0;

  const money = (n) => {
    if (n == null) return t("Price on request");
    if (rate()) {
      const v = Math.max(LOCAL.step, Math.round((n * rate()) / LOCAL.step) * LOCAL.step);
      return new Intl.NumberFormat(LOCAL.locale, { style: "currency", currency: LOCAL.code, maximumFractionDigits: 0 }).format(v);
    }
    return new Intl.NumberFormat(I18N.locale, { style: "currency", currency: SITE.currency || "USD", maximumFractionDigits: 0 }).format(n);
  };

  function priceNote() {
    document.querySelectorAll("[data-price-note]").forEach((el) => {
      if (rate()) {
        const d = new Date(rates.updated + "T12:00:00Z").toLocaleDateString(I18N.locale, { day: "numeric", month: "long", year: "numeric" });
        el.textContent = t(LOCAL.note, { d });
      } else {
        el.textContent = t("Prices in US dollars.");
      }
    });
  }
  const inquireHref = (p) =>
    `mailto:${SITE.email}?subject=${encodeURIComponent(t("Inquiry: {t}", { t: title(p) }))}&body=${encodeURIComponent(t("Hello,\n\nI'm interested in \"{t}\". Is it still available?\n\n", { t: title(p) }))}`;

  /* ── Render piece grids ──
     <div class="grid" data-pieces="featured|all|shop"></div> */
  function renderGrids() {
    document.querySelectorAll("[data-pieces]").forEach((grid) => {
      const mode = grid.dataset.pieces;
      let list = PIECES;
      if (mode === "featured") list = PIECES.filter((p) => p.featured).slice(0, 3);
      if (mode === "shop") list = PIECES.filter((p) => p.status === "available" || p.status === "sold")
        .sort((a, b) => (a.status === "sold") - (b.status === "sold"));

      if (!list.length) {
        const ig = `<a href="https://instagram.com/${esc(SITE.instagram)}">Instagram</a>`;
        grid.innerHTML = `<p class="muted">${esc(t("New pieces are on the way. Follow along on {ig} to hear first.")).replace("{ig}", ig)}</p>`;
        return;
      }

      grid.innerHTML = list.map((p) => {
        const sold = p.status === "sold";
        const count = p.images.length > 1 ? `<span class="badge badge-count">${esc(t("{n} photos", { n: p.images.length }))}</span>` : "";
        const badge = sold ? `<span class="badge">${esc(t("Sold"))}</span>` : "";
        const media = `
          <div class="card-media">
            <img src="${IMG(p.images[0], true)}" alt="${esc(title(p))}, ${esc(meta(p).toLowerCase())}" loading="lazy" width="800" height="1000">
            ${badge}${count}
          </div>`;
        const label = esc(t("View photos of {t}", { t: title(p) }));

        if (mode === "shop") {
          const action = sold ? "" :
            p.buyLink
              ? `<a class="btn" href="${esc(p.buyLink)}" rel="noopener">${esc(t("Buy"))}</a>`
              : `<a class="btn btn-ghost" href="${inquireHref(p)}">${esc(t("Inquire"))}</a>`;
          return `
            <article class="card-wrap">
              <button class="card ${sold ? "is-sold" : ""}" data-open="${esc(p.id)}" type="button" aria-label="${label}">
                ${media}
                <div class="card-body">
                  <div><div class="card-title">${esc(title(p))}</div><div class="card-meta">${esc(meta(p))}${p.size ? ` · ${esc(size(p))}` : ""}</div></div>
                  <div class="card-price">${sold ? esc(t("Sold")) : esc(money(p.price))}</div>
                </div>
              </button>
              ${action ? `<div class="card-actions">${action}</div>` : ""}
            </article>`;
        }

        return `
          <button class="card" data-open="${esc(p.id)}" type="button" aria-label="${label}">
            ${media}
            <div class="card-body"><div><div class="card-title">${esc(title(p))}</div><div class="card-meta">${esc(meta(p))}</div></div></div>
          </button>`;
      }).join("");
    });
  }
  renderGrids();
  priceNote();

  // Only visitors in Argentina or Brazil need the rates file
  if (LOCAL) {
    fetch("assets/rates.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (j) { rates = j; renderGrids(); priceNote(); } })
      .catch(() => {});
  }

  /* ── Lightbox ── */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <div class="lb-head">
      <div><div class="lb-title"></div><div class="lb-meta"></div></div>
      <button class="lb-btn lb-close" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="lb-stage"><img alt=""></div>
    <div class="lb-foot">
      <button class="lb-btn lb-prev" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div style="text-align:center;flex:1"><p class="lb-desc"></p><div class="lb-count"></div></div>
      <button class="lb-btn lb-next" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>`;
  document.body.appendChild(lb);

  const $ = (s) => lb.querySelector(s);
  const stage = $(".lb-stage"), img = $(".lb-stage img");
  let piece = null, idx = 0, opener = null;

  function labelLightbox() {
    lb.setAttribute("aria-label", t("Photo viewer"));
    $(".lb-close").setAttribute("aria-label", t("Close"));
    $(".lb-prev").setAttribute("aria-label", t("Previous photo"));
    $(".lb-next").setAttribute("aria-label", t("Next photo"));
  }
  labelLightbox();

  function fillText() {
    $(".lb-title").textContent = title(piece);
    $(".lb-meta").textContent = [meta(piece), piece.size ? size(piece) : ""].filter(Boolean).join(" · ");
    $(".lb-desc").textContent = desc(piece);
    img.alt = t("{t}, photo {i} of {n}", { t: title(piece), i: idx + 1, n: piece.images.length });
  }
  function show() {
    stage.classList.remove("zoomed");
    img.src = IMG(piece.images[idx]);
    fillText();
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
    show();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".lb-close").focus();
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (opener && document.contains(opener)) opener.focus();
  }
  const step = (d) => { const n = idx + d; if (piece && n >= 0 && n < piece.images.length) { idx = n; show(); } };

  document.addEventListener("click", (e) => {
    const tgt = e.target.closest("[data-open]");
    if (tgt) open(tgt.dataset.open, tgt);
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

  /* ── Re-render when the visitor switches language ── */
  I18N.onChange(() => {
    renderGrids();
    priceNote();
    labelLightbox();
    if (piece && lb.classList.contains("open")) fillText();
  });
})();
