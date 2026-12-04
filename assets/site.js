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
  /* ── Prices: always US dollars, shown the same way in every language ── */
  const money = (n) =>
    n == null ? t("Price on request") : `US$ ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n)}`;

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
        const badge = sold ? `<span class="sold-banner">${esc(t("Sold · In a happy home"))} <span aria-hidden="true">🙂</span></span>` : "";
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
                  <div class="card-price">${esc(money(p.price))}</div>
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

  /* ── "Explore more · Explorar más · Explore mais" links: pick a language, then go ── */
  document.querySelectorAll("[data-set-lang]").forEach((a) => {
    a.addEventListener("click", () => I18N.set && I18N.set(a.dataset.setLang, true));
  });
  const markExplore = () => document.querySelectorAll("[data-set-lang]").forEach((a) =>
    a.dataset.setLang === I18N.lang ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  markExplore();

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
    $(".lb-meta").textContent = [meta(piece), piece.size ? size(piece) : "", piece.status === "sold" ? `${t("Sold · In a happy home")} 🙂` : ""].filter(Boolean).join(" · ");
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

  /* ── Commission requests (Contact page): three ways to start ──
     1. AI sketch: the description goes to our Cloudflare Worker (see worker/), which checks it is a
        ceramic piece, writes a photo prompt and draws it with Workers AI.
     2. Own sketch: the picture is shrunk in the browser and stored by the Worker for 180 days.
     3. Plain description.
     Each one ends in a pre-filled email to SITE.email. */
  const API = "https://iatridis-concepts.iatridisdesign.workers.dev";
  const mailto = (subject, body) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // Tabs
  (() => {
    const tabs = [...document.querySelectorAll(".way-tab")];
    if (!tabs.length) return;
    const show = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => show(tab));
      tab.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    const fromHash = tabs.find((t) => "#" + t.id.replace("tab-", "") === location.hash);
    if (fromHash) { show(fromHash); document.getElementById("concept").scrollIntoView(); }
  })();

  // 1. AI concept sketch
  const concept = (() => {
    const form = document.querySelector("[data-concept]");
    if (!form) return null;
    const box = document.querySelector(".concept-result");
    const frame = box.querySelector(".concept-frame");
    const img = frame.querySelector("img");
    const status = frame.querySelector(".concept-status");
    const actions = box.querySelector(".concept-actions");
    const again = box.querySelector("[data-concept-again]");
    const send = box.querySelector("[data-concept-send]");
    const button = form.querySelector("button[type=submit]");
    const field = form.querySelector("textarea");
    let state = "idle", desc = "", url = "";

    const clean = (s) => s.replace(/https?:\/\/\S+/g, "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
    const MESSAGES = {
      idle: "Your concept will appear here.",
      loading: "Shaping your concept… this takes about 10 seconds.",
      error: "That didn't work. Please try again in a moment.",
      not_ceramic: "Let's keep it to clay: describe a bowl, vase, mug, plate or other ceramic piece.",
      busy: "That's a lot of concepts at once. Please wait a minute and try again.",
    };

    function paint() {
      frame.classList.toggle("loading", state === "loading");
      status.hidden = state === "done";
      img.hidden = state !== "done";
      actions.hidden = state !== "done";
      button.disabled = state === "loading";
      status.textContent = MESSAGES[state] ? t(MESSAGES[state]) : "";
      again.textContent = t("Try another");
      send.textContent = t("Send this concept");
      img.alt = desc ? t("AI concept sketch: {d}", { d: desc }) : "";
      if (state === "done") {
        send.href = mailto(t("Commission concept"),
          t("Hello,\n\nI'd love a commission like this:\n\n{d}\n\nConcept sketch: {u}\n\n", { d: desc, u: url }));
      }
    }

    async function generate() {
      if (!desc || state === "loading") return;
      state = "loading"; paint();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 60000);
      try {
        const res = await fetch(API + "/concept", {
          method: "POST", signal: ctrl.signal,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ description: desc }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.url) throw new Error(data.error || "failed");
        await new Promise((ok, bad) => { const p = new Image(); p.onload = ok; p.onerror = bad; p.src = data.url; });
        url = data.url; img.src = url; state = "done";
      } catch (e) {
        state = MESSAGES[e && e.message] ? e.message : "error";
      } finally {
        clearTimeout(timer); paint();
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      desc = clean(field.value);
      if (desc.length < 3) { field.focus(); return; }
      generate();
    });
    again.addEventListener("click", generate);
    paint();
    return { paint };
  })();

  // Shared: show a status line under a form, then open the visitor's email app
  const say = (el, msg, vars) => { el.hidden = !msg; el.textContent = msg ? t(msg, vars) : ""; };
  const openMail = (statusEl, href) => {
    say(statusEl, "Your email app should open now with everything filled in. If it doesn't, write to us at {e}.", { e: SITE.email });
    location.href = href;
  };

  // 2. Visitor's own sketch or photo
  (() => {
    const form = document.querySelector("[data-upload]");
    if (!form) return;
    const pick = form.querySelector("#upload-file");
    const drop = form.querySelector(".upload-drop");
    const preview = drop.querySelector("img");
    const err = form.querySelector(".upload-error");
    const note = form.querySelector("#upload-text");
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");
    let photo = "", uploaded = "";

    pick.addEventListener("change", async () => {
      const file = pick.files && pick.files[0];
      err.hidden = true; say(status, "");
      if (!file) return;
      try {
        const bmp = await createImageBitmap(file);
        const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        const c = document.createElement("canvas");
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        const g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); // transparent PNGs get a white page
        g.drawImage(bmp, 0, 0, c.width, c.height);
        photo = c.toDataURL("image/jpeg", 0.85); uploaded = "";
        preview.src = photo; preview.hidden = false; drop.classList.add("has-photo");
      } catch {
        photo = ""; uploaded = ""; pick.value = "";
        preview.hidden = true; drop.classList.remove("has-photo"); err.hidden = false;
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!photo) { say(status, "Please choose a sketch or photo first."); pick.focus(); return; }
      button.disabled = true;
      try {
        if (!uploaded) {
          say(status, "Uploading your sketch…");
          const res = await fetch(API + "/upload", {
            method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ photo }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.url) throw new Error(data.error || "failed");
          uploaded = data.url;
        }
        const words = note.value.trim();
        openMail(status, mailto(t("Commission request"),
          t("Hello,\n\nHere's a sketch of what I'm thinking:\n{u}\n\n", { u: uploaded }) + (words ? words + "\n\n" : "")));
      } catch (e2) {
        say(status, e2.message === "busy" ? "That's a lot of uploads at once. Please wait a minute and try again."
          : "The upload didn't work. Please try again, or email us at {e} and attach your sketch.", { e: SITE.email });
      } finally {
        button.disabled = false;
      }
    });
  })();

  // 3. Plain description
  (() => {
    const form = document.querySelector("[data-describe]");
    if (!form) return;
    const field = form.querySelector("textarea");
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const words = field.value.trim();
      if (words.length < 3) { field.focus(); return; }
      openMail(status, mailto(t("Commission request"), t("Hello,\n\nThis is what I'm looking for:\n\n{d}\n\n", { d: words })));
    });
  })();

  /* ── Re-render when the visitor switches language ── */
  I18N.onChange(() => {
    renderGrids();
    markExplore();
    labelLightbox();
    if (piece && lb.classList.contains("open")) fillText();
    if (concept) concept.paint();
  });
})();
