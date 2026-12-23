
(function () {
  var root = document.documentElement;
  var reduce = !root.classList.contains("anim");
  var views = ["home", "chi-siamo", "cosa-facciamo", "progetti", "news-eventi", "manara", "hearing-and-beyond", "news-palestina-36", "collabora", "sostienici", "privacy"];
  var alias = { modulo: "collabora", cookie: "privacy", "sostieni-hb": "hearing-and-beyond", "galleria-hb": "hearing-and-beyond", "galleria-mostro": "news-eventi", "galleria-aquiloni": "news-eventi", "galleria-mariam": "news-eventi", "evento-aquiloni-perugia": "news-eventi", "evento-palestina-36": "news-eventi", "evento-pranzo-amicizia": "news-eventi", "campagna-hb": "sostienici", "campagna-manara": "sostienici", "modulo-idea": "collabora", "modulo-bando": "collabora", "modulo-organizzazioni": "collabora", "modulo-competenze": "collabora", "come-donare": "sostienici", manifesto: "chi-siamo", "manifesto-en": "chi-siamo", "progetti-eventi": "progetti", eventi: "news-eventi", evento: "news-eventi", partnership: "chi-siamo", contatti: "collabora", trasparenza: "sostienici" };
  var anchor = { eventi: "sec-eventi", modulo: "modulo", cookie: "cookie", "sostieni-hb": "sostieni-hb", "galleria-hb": "galleria-hb", "galleria-mostro": "galleria-mostro", "galleria-aquiloni": "galleria-aquiloni", "galleria-mariam": "galleria-mariam", "evento-aquiloni-perugia": "evento-aquiloni-perugia", "evento-palestina-36": "evento-palestina-36", "evento-pranzo-amicizia": "evento-pranzo-amicizia", "campagna-hb": "campagna-hb", "campagna-manara": "campagna-manara", "modulo-idea": "modulo", "modulo-bando": "modulo", "modulo-organizzazioni": "modulo", "modulo-competenze": "modulo", "come-donare": "come-donare", manifesto: "manifesto", "manifesto-en": "manifesto" };
  var titles = { home: "RE.VER ITALIA ETS | Innovation sociale à Assise", "chi-siamo": "Qui sommes-nous | RE.VER", "cosa-facciamo": "Ce que nous faisons | RE.VER", progetti: "Projets | RE.VER", "news-eventi": "Actualités et événements | RE.VER", manara: "MANARA, éducation à Gaza | RE.VER", "hearing-and-beyond": "Hearing & Beyond, Vietnam | RE.VER", "news-palestina-36": "Palestine 36, salle comble | RE.VER", collabora: "Collaborer avec nous | RE.VER", sostienici: "Nous soutenir | RE.VER", privacy: "Confidentialité et cookies | RE.VER" };
  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menu-btn");
  var drawer = document.getElementById("drawer"), dBd = document.getElementById("drawer-bd"), dClose = document.getElementById("drawer-close");
  function openDrawer() {
    var sw = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    if (sw > 0) document.documentElement.style.paddingRight = sw + "px";
    drawer.classList.add("open"); dBd.classList.add("open");
    drawer.setAttribute("aria-hidden", "false"); menuBtn.setAttribute("aria-expanded", "true");
    setTimeout(function () { dClose.focus(); }, 80);
  }
  function closeDrawer(restore) {
    if (!drawer.classList.contains("open")) return;
    drawer.classList.remove("open"); dBd.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true"); menuBtn.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = ""; document.documentElement.style.paddingRight = "";
    if (restore !== false) menuBtn.focus();
  }
  var hdr = document.getElementById("hdr");

  var loader = document.getElementById("loader");
  var done = false;
  function finishLoader() {
    if (done) return; done = true;
    if (loader) loader.classList.add("out");
    setTimeout(function () { if (loader) loader.hidden = true; }, 950);
  }
  var seen = false;
  try { seen = sessionStorage.getItem("rever-intro") === "1"; sessionStorage.setItem("rever-intro", "1"); } catch (e) {}
  if (reduce || seen) { if (loader) loader.hidden = true; done = true; }
  else {
    var t0 = Date.now();
    var go = function () { setTimeout(finishLoader, Math.max(0, 2150 - (Date.now() - t0))); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    setTimeout(finishLoader, 3600);
  }

  /* Carte che si impilano */
  var cards = Array.prototype.slice.call(document.querySelectorAll("#stack-cards .scard"));
  /* v2: righe degli eventi che si rivelano allo scorrimento */
  var scs = Array.prototype.slice.call(document.querySelectorAll("#sec-eventi .ecard"));
  if (reduce || !("IntersectionObserver" in window)) scs.forEach(function (c) { c.classList.add("in"); });
  else {
    var scIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); scIO.unobserve(e.target); } });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    scs.forEach(function (c) { scIO.observe(c); });
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var ticking = false;
  function frame() {
    ticking = false;
    hdr.classList.toggle("scrolled", window.scrollY > 8);
    if (reduce) return;
    cards.forEach(function (c, i) {
      var next = cards[i + 1];
      if (!next || !c.offsetHeight) { c.style.transform = ""; c.style.setProperty("--dim", 0); return; }
      var top = parseFloat(getComputedStyle(c).top) || 0;
      var p = clamp(1 - (next.getBoundingClientRect().top - top) / c.offsetHeight, 0, 1);
      c.style.transform = "scale(" + (1 - p * 0.07) + ")";
      c.style.setProperty("--dim", (p * 0.28).toFixed(3));
    });
  }
  /* Se una scheda e' piu' alta dello schermo (telefono), si ferma solo quando
     il suo fondo e' visibile: cosi' la scheda successiva non copre il testo */
  function setTops() {
    cards.forEach(function (c) {
      c.style.top = "";
      var base = parseFloat(getComputedStyle(c).top) || 0;
      var fit = window.innerHeight - c.offsetHeight - 12;
      c.style.top = Math.min(base, fit) + "px";
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { setTops(); onScroll(); });
  setTops();
  window.addEventListener("load", setTops);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTops);

  /* Eventi: in programma o realizzati in base alla data di oggi */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var nextList = document.getElementById("ev-next-list"), pastList = document.getElementById("ev-past-list");
  if (nextList && pastList) {
  var eItems = Array.prototype.slice.call(document.querySelectorAll("#v-news-eventi .ecard"));
  eItems.sort(function (x, y) { return x.dataset.date < y.dataset.date ? 1 : -1; });
  var nNext = 0;
  eItems.forEach(function (el) {
    var past = new Date(el.dataset.date + "T23:59:59") < today;
    if (past) {
      el.classList.add("past"); pastList.appendChild(el);
      var d = el.querySelector("[data-past-text]"); if (d) d.innerHTML = d.getAttribute("data-past-text");
      var row = el.querySelector(".news-meta"); if (row) { var c = document.createElement("span"); c.className = "chip done"; c.textContent = "Réalisé"; row.insertBefore(c, row.firstChild); }
    }
    else { nextList.insertBefore(el, nextList.firstChild); nNext++; }
  });
  document.getElementById("ev-next").hidden = nNext === 0;
  document.getElementById("ev-past").hidden = eItems.length - nNext === 0;
  }

  /* Viste */
  function has(list, v) { return (" " + (list || "") + " ").indexOf(" " + v + " ") > -1; }
  document.querySelectorAll("[data-until]").forEach(function (el) {
    if (new Date(el.getAttribute("data-until") + "T23:59:59") < today) el.hidden = true;
  });
  var vtFirst = true;
  function show() {
    var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (vtFirst || rm || !document.startViewTransition) { vtFirst = false; applyView(); }
    else document.startViewTransition(applyView);
  }
  function applyView() {
    var id = (location.hash || "#home").slice(1);
    var target = anchor[id] || null;
    if (alias[id]) id = alias[id];
    if (views.indexOf(id) === -1) id = "home";
    views.forEach(function (v) { document.getElementById("v-" + v).hidden = v !== id; });
    document.querySelectorAll("#nav a, #hnav a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + id || has(a.getAttribute("data-also"), id)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    closeDrawer(false);
    document.title = titles[id] || "RE.VER ITALIA ETS";
    var tEl = target && document.getElementById(target);
    if (tEl) setTimeout(function () { window.scrollTo(0, tEl.getBoundingClientRect().top + window.scrollY - (hdr.offsetHeight + 8)); }, 0);
    else window.scrollTo(0, 0);
    onScroll();
  }
  /* Dalle schede di Collabora: argomento del modulo gia' selezionato */
  function pickTopic() {
    var n = { "#modulo-idea": 1, "#modulo-bando": 2, "#modulo-organizzazioni": 3, "#modulo-competenze": 4 }[location.hash];
    var sel = document.getElementById("cf-type"); if (n && sel) sel.selectedIndex = n;
  }
  window.addEventListener("hashchange", pickTopic); pickTopic();
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll("#nav a, #hnav a").forEach(function (a) { if (a.getAttribute("data-id") === page || has(a.getAttribute("data-also"), page)) a.setAttribute("aria-current", "page"); });
    onScroll();
  } else {
    window.addEventListener("hashchange", show);
    show();
  }
  /* Menu a scomparsa da destra */
  menuBtn.addEventListener("click", openDrawer);
  dClose.addEventListener("click", function () { closeDrawer(); });
  dBd.addEventListener("click", function () { closeDrawer(); });
  drawer.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (a && (a.getAttribute("href") || "").charAt(0) === "#") closeDrawer(false);
  });
  document.addEventListener("keydown", function (e) {
    if (!drawer.classList.contains("open")) return;
    if (e.key === "Escape") { e.preventDefault(); closeDrawer(); return; }
    if (e.key === "Tab") {
      var f = Array.prototype.filter.call(drawer.querySelectorAll("a[href], button"), function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Modulo di contatto (Formspree) */
  var cf = document.getElementById("contact-form");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("cf-msg"), btn = cf.querySelector("button[type=submit]");
    function say(cls, txt) { msg.className = "form-msg " + cls; msg.textContent = txt; msg.hidden = false; }
    if (!cf.checkValidity()) { cf.reportValidity(); return; }
    var act = cf.getAttribute("action");
    if (act.indexOf("FORMSPREE_ID") > -1) { say("ok", "Formulaire de démonstration : sur le site en ligne, votre message arrivera à info@reveritalia.org."); return; }
    btn.disabled = true; btn.textContent = "Envoi en cours…";
    fetch(act, { method: "POST", body: new FormData(cf), headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); cf.reset(); say("ok", "Merci ! Votre message est bien arrivé : nous vous répondrons dès que possible."); })
      .catch(function () { say("err", "L’envoi a échoué. Réessayez ou écrivez-nous directement à info@reveritalia.org."); })
      .then(function () { btn.disabled = false; btn.textContent = "Envoyer le message"; });
  });

  /* Testi stagionali: dopo la data indicata mostra il testo alternativo */
  (function () {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    document.querySelectorAll("[data-after-date]").forEach(function (el) {
      var d = new Date(el.getAttribute("data-after-date") + "T00:00:00");
      if (!isNaN(d) && today >= d) el.textContent = el.getAttribute("data-after-text");
    });
  })();

  /* Galleria a scorrimento nella hero */
  document.querySelectorAll(".hero-show").forEach(function (h) {
    var track = h.querySelector(".hs-track"), slides = Array.prototype.slice.call(h.querySelectorAll(".hs-slide"));
    var dots = Array.prototype.slice.call(h.querySelectorAll(".hs-dot")), pb = h.querySelector(".hs-pause");
    var i = 0, timer = null, userPaused = reduce, hover = false, DELAY = 5500, first = true, OFFSET = parseInt(h.getAttribute("data-offset") || "0", 10);
    function show(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-100 * i) + "%)";
      slides.forEach(function (sl, k) { if (k === i) { sl.removeAttribute("inert"); sl.removeAttribute("aria-hidden"); } else { sl.setAttribute("inert", ""); sl.setAttribute("aria-hidden", "true"); } });
      dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
    }
    function stop() { clearTimeout(timer); timer = null; }
    function tick() { show(i + 1); timer = setTimeout(tick, DELAY); }
    function start() { stop(); if (!userPaused && !hover && !document.hidden) { timer = setTimeout(tick, DELAY + (first ? OFFSET : 0)); first = false; } }
    function setPaused(p) { userPaused = p; pb.innerHTML = p ? '<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path d="M5 3v10l8-5z"/></svg>' : '<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="3" width="3" height="10" rx="1"/><rect x="9" y="3" width="3" height="10" rx="1"/></svg>'; pb.setAttribute("aria-label", p ? "Reprendre le défilement" : "Mettre le défilement en pause"); start(); }
    h.querySelector(".hs-prev").addEventListener("click", function () { show(i - 1); start(); });
    h.querySelector(".hs-next").addEventListener("click", function () { show(i + 1); start(); });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); start(); }); });
    pb.addEventListener("click", function () { setPaused(!userPaused); });
    h.addEventListener("mouseenter", function () { hover = true; stop(); });
    h.addEventListener("mouseleave", function () { hover = false; start(); });
    h.addEventListener("focusin", function () { hover = true; stop(); });
    h.addEventListener("focusout", function () { hover = false; start(); });
    document.addEventListener("visibilitychange", start);
    var x0 = null;
    h.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    h.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; start(); });
    show(0); setPaused(userPaused);
  });

  /* Carosello foto */
  document.querySelectorAll(".carousel").forEach(function (c) {
    var track = c.querySelector(".car-track"), slides = Array.prototype.slice.call(c.querySelectorAll(".car-slide"));
    var count = c.querySelector(".car-count"), prev = c.querySelector(".car-prev"), next = c.querySelector(".car-next");
    function current() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      slides.forEach(function (sl, i) { var dd = Math.abs(sl.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function pauseAll() { c.querySelectorAll("video").forEach(function (v) { v.pause(); }); }
    function go(i) { pauseAll(); i = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" }); }
    function update() { var i = current(); count.textContent = (i + 1) + " / " + slides.length; prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
    prev.addEventListener("click", function () { go(current() - 1); });
    next.addEventListener("click", function () { go(current() + 1); });
    track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); } });
    var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener("resize", update); update();
  });

  /* Copia indirizzo email */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var txt = b.getAttribute("data-copy");
      function ok() { b.textContent = "Copié"; setTimeout(function () { b.textContent = "Copier"; }, 1600); }
      function fallback() {
        var code = b.parentNode.querySelector("code"); var r = document.createRange(); r.selectNodeContents(code);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      }
      try { navigator.clipboard.writeText(txt).then(ok, fallback); } catch (e) { fallback(); }
    });
  });

  var t = document.getElementById("notes-toggle");
  if (t) t.addEventListener("click", function () {
    var clean = document.body.classList.toggle("clean");
    t.textContent = clean ? "Mostra note di lavoro" : "Nascondi note di lavoro";
    t.setAttribute("aria-pressed", clean ? "false" : "true");
  });
})();
