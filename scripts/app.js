(function () {
  var VD = window.VibeDeck || {};
  var CATEGORIES = VD.CATEGORIES || [];
  var TERMS = VD.TERMS || [];
  var CLOSING = VD.CLOSING_DATA || {};

  var catMap = {};
  CATEGORIES.forEach(function (c) { catMap[c.id] = c; });

  /* Build exact 96-slide sequence */
  var SLIDES = [];
  SLIDES.push({ index: 1, type: "cover", title: "85 Vibe Coding Terms", sub: "Designer & Programmer Guideline" });
  SLIDES.push({ index: 2, type: "index", title: "How to Use & Chapter Map", sub: "8 Chapters · 85 Terms" });

  var chapterStartSlide = {};
  CATEGORIES.forEach(function (cat) {
    chapterStartSlide[cat.id] = SLIDES.length + 1;
    var catTerms = TERMS.filter(function (t) { return t.category === cat.id; });
    SLIDES.push({
      index: SLIDES.length + 1,
      type: "divider",
      category: cat,
      terms: catTerms,
      title: cat.num + " · " + cat.title,
      sub: cat.viTitle
    });
    catTerms.forEach(function (t) {
      SLIDES.push({
        index: SLIDES.length + 1,
        type: "term",
        category: cat,
        term: t,
        title: t.term,
        sub: t.tagline
      });
    });
  });

  SLIDES.push({ index: SLIDES.length + 1, type: "closing", title: "The Vibe Prompt Formula", sub: "Designer ↔ Programmer Handoff" });

  /* State */
  var currentIdx = 0;
  var roleFilter = "all";
  var destroyCurrentDemo = null;
  var toastTimer = 0;
  var cmdSelectedIdx = 0;
  var cmdMatches = [];

  /* DOM Refs */
  var stage = document.getElementById("slide-stage");
  var counterEl = document.getElementById("slide-counter");
  var chapterPill = document.getElementById("chrome-chapter-pill");
  var breadcrumbEl = document.getElementById("footer-breadcrumb");
  var progressEl = document.getElementById("chapter-progress");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var btnHome = document.getElementById("btn-home");
  var btnCmd = document.getElementById("btn-cmd");
  var btnGrid = document.getElementById("btn-grid");
  var btnFullscreen = document.getElementById("btn-fullscreen");
  var btnPrint = document.getElementById("btn-print");
  var btnTheme = document.getElementById("btn-theme");
  var btnStyleBadge = document.getElementById("btn-style-badge");
  var btnAmbient = document.getElementById("btn-ambient");
  var liquidBackdrop = document.getElementById("liquid-backdrop");
  var toastEl = document.getElementById("toast");
  var printDeckEl = document.getElementById("print-deck");

  var cmdDialog = document.getElementById("cmd-dialog");
  var cmdInput = document.getElementById("cmd-input");
  var cmdResults = document.getElementById("cmd-results");
  var cmdClose = document.getElementById("cmd-close");

  var gridDialog = document.getElementById("grid-dialog");
  var gridFilters = document.getElementById("grid-filters");
  var gridCards = document.getElementById("grid-cards");
  var gridClose = document.getElementById("grid-close");

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "style") node.setAttribute("style", attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Đã copy " + label + " ✓");
      }).catch(function () { fallbackCopy(text, label); });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = el("textarea", { style: "position:fixed;opacity:0" });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Đã copy " + label + " ✓"); }
    catch (e) { showToast("Không thể copy tự động — hãy bôi đen và copy."); }
    ta.remove();
  }

  /* ===== Theme Toggle (dark-mode-toggle guidance) ===== */
  var colorMeta = document.querySelector('meta[name="color-scheme"]');
  function getSystemScheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function getRenderedScheme() {
    var stored = null;
    try { stored = localStorage.getItem("color-scheme"); } catch (e) {}
    return stored === "light" || stored === "dark" ? stored : getSystemScheme();
  }
  function applyMetaScheme(val) {
    if (colorMeta) colorMeta.content = val || "light dark";
  }
  function toggleTheme() {
    var current = getRenderedScheme();
    var target = current === "dark" ? "light" : "dark";
    var sys = getSystemScheme();
    try {
      if (target === sys) {
        localStorage.removeItem("color-scheme");
        applyMetaScheme("light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        applyMetaScheme(target);
      }
    } catch (e) {
      applyMetaScheme(target);
    }
    showToast("Theme: " + (target === "dark" ? "Dark Studio" : "Light Editorial"));
  }
  window.addEventListener("storage", function (e) {
    if (e.key === "color-scheme") applyMetaScheme(e.newValue || "light dark");
  });

  /* ===== Top-Layer Dialog Helpers (dialog + animate-to-from-top-layer guidance) ===== */
  var supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || !window.CSS.supports || !window.CSS.supports("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    var probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS && window.CSS.supports && window.CSS.supports("overlay", "auto") && canTransitionDisplay());
  }

  function closeTopLayer(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      var anims = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
      if (anims.length > 0) {
        Promise.race([
          Promise.allSettled(anims.map(function (a) { return a.finished; })),
          new Promise(function (r) { setTimeout(r, 400); })
        ]).then(function () {
          if (!dialog.hasAttribute("data-closing")) return;
          dialog.removeAttribute("data-closing");
          dialog.close();
        });
        return;
      }
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialogFallbacks(dialog) {
    dialog.addEventListener("cancel", function (e) {
      e.preventDefault();
      closeTopLayer(dialog);
    });
    if (typeof HTMLDialogElement === "undefined" || !("closedBy" in HTMLDialogElement.prototype)) {
      var outside = function (e) {
        var r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      var pressedOut = false;
      dialog.addEventListener("pointerdown", function (e) { pressedOut = outside(e); });
      dialog.addEventListener("pointerup", function (e) { if (pressedOut && outside(e)) closeTopLayer(dialog); });
    }
  }
  setupDialogFallbacks(cmdDialog);
  setupDialogFallbacks(gridDialog);

  /* ===== Slide Navigation ===== */
  function goToSlide(idx, updateHash) {
    if (idx < 0) idx = 0;
    if (idx >= SLIDES.length) idx = SLIDES.length - 1;
    currentIdx = idx;
    renderCurrentSlide();
    if (updateHash !== false) {
      var s = SLIDES[currentIdx];
      var targetHash = s.type === "term" ? "#" + s.term.id : "#slide-" + s.index;
      if (location.hash !== targetHash) history.replaceState(null, "", targetHash);
    }
  }

  function goToTerm(termId) {
    var idx = SLIDES.findIndex(function (s) { return s.type === "term" && s.term.id === termId; });
    if (idx >= 0) goToSlide(idx);
  }

  function renderProgressBar() {
    progressEl.innerHTML = "";
    var activeSlide = SLIDES[currentIdx];
    CATEGORIES.forEach(function (cat) {
      var start = chapterStartSlide[cat.id];
      var total = 1 + cat.count;
      var end = start + total - 1;
      var slideNum = activeSlide.index;
      var pct = 0;
      if (slideNum > end) pct = 100;
      else if (slideNum >= start) pct = ((slideNum - start + 1) / total) * 100;

      var seg = el("button", {
        type: "button",
        class: "ch-seg",
        title: cat.num + ". " + cat.title + " (" + cat.slideRange + ")",
        "aria-label": "Nhảy tới chương " + cat.title
      });
      var fill = el("span", { class: "ch-seg-fill", style: "width:" + pct + "%;--seg-color:" + cat.accent });
      seg.appendChild(fill);
      seg.addEventListener("click", function () { goToSlide(start - 1); });
      progressEl.appendChild(seg);
    });
  }

  function renderCurrentSlide() {
    if (destroyCurrentDemo) {
      try { destroyCurrentDemo(); } catch (e) {}
      destroyCurrentDemo = null;
    }

    var s = SLIDES[currentIdx];
    var accent = s.category ? s.category.accent : "#7c3aed";
    document.documentElement.style.setProperty("--slide-accent", accent);

    counterEl.textContent = String(s.index).padStart(2, "0") + " / " + String(SLIDES.length).padStart(2, "0");
    chapterPill.textContent = s.category ? (s.category.num + " · " + s.category.title) : (s.type === "closing" ? "Summary" : "Overview");
    breadcrumbEl.textContent = String(s.index).padStart(2, "0") + " · " + s.title + (s.sub ? " — " + s.sub : "");

    btnPrev.disabled = currentIdx === 0;
    btnNext.disabled = currentIdx === SLIDES.length - 1;
    renderProgressBar();

    stage.innerHTML = "";
    var card = el("article", { class: "slide-card", "data-role-filter": roleFilter });
    card.appendChild(el("div", { class: "glass-specular-layer", "aria-hidden": "true" }));

    if (s.type === "cover") buildCoverSlide(card);
    else if (s.type === "index") buildIndexSlide(card);
    else if (s.type === "divider") buildDividerSlide(card, s);
    else if (s.type === "term") buildTermSlide(card, s);
    else buildClosingSlide(card);

    stage.appendChild(card);
  }

  /* ===== Slide Builders ===== */
  function buildCoverSlide(card) {
    card.classList.add("cover-slide");

    var topRow = el("div", { class: "cover-top-row" });
    topRow.appendChild(el("div", { class: "cover-kicker" }, "DESIGNER × PROGRAMMER INTERACTIVE GUIDELINE · 96 SLIDES"));
    var sigBtn = el("button", { type: "button", class: "cover-kicker", style: "cursor:pointer;color:var(--text-primary)" }, "✦ Crafted in Style #20: Liquid Glass →");
    sigBtn.addEventListener("click", function () { goToTerm("liquid-glass"); });
    topRow.appendChild(sigBtn);
    card.appendChild(topRow);

    var hero = el("div", { class: "cover-hero" });
    var left = el("div", null);
    var h1 = el("h1", { class: "cover-title" });
    h1.appendChild(document.createTextNode("85 "));
    h1.appendChild(el("span", { class: "cover-title-gradient" }, "Vibe Coding"));
    h1.appendChild(document.createTextNode(" Terms Worth Knowing"));
    left.appendChild(h1);
    left.appendChild(el("p", { class: "cover-quote" }, "“Stop asking AI to 'make it look better.' Learn the vocabulary — your prompts, Figma specs, and frontend code will feel effortlessly intentional.”"));

    var ctas = el("div", { class: "cover-cta-row" });
    var startBtn = el("button", { type: "button", class: "btn-primary" }, "Khám phá Guideline (Slide 02) →");
    startBtn.addEventListener("click", function () { goToSlide(1); });
    var gridBtn = el("button", { type: "button", class: "btn-secondary" }, "Lưới 96 slides (G)");
    gridBtn.addEventListener("click", openGridDialog);
    var cmdBtn = el("button", { type: "button", class: "btn-secondary" }, "Tìm nhanh (⌘K)");
    cmdBtn.addEventListener("click", openCmdDialog);
    ctas.appendChild(startBtn); ctas.appendChild(gridBtn); ctas.appendChild(cmdBtn);
    left.appendChild(ctas);

    var miniStats = el("div", { class: "cover-mini-stats" });
    [
      { k: "85", v: "Live Sandboxes" },
      { k: "2×", v: "Designer + Dev" },
      { k: "85", v: "AI Prompts" },
      { k: "Style #20", v: "Liquid Glass" }
    ].forEach(function (ms) {
      var chip = el("span", { class: "cover-mini-chip" });
      chip.appendChild(el("strong", null, ms.k + " "));
      chip.appendChild(document.createTextNode(ms.v));
      miniStats.appendChild(chip);
    });
    left.appendChild(miniStats);

    /* Right: 3D Liquid Glass Prism Bezel with Draggable Refractive Lens */
    var bezel = el("div", { class: "cover-prism-bezel" });
    var heroImg = el("img", {
      src: "assets/hero-prism.webp",
      alt: "Tác phẩm điêu khắc 3D Liquid Glass Prism khúc xạ ánh sáng quang học",
      width: "1248",
      height: "832",
      fetchpriority: "high",
      class: "cover-prism-img"
    });
    var lens = el("div", { class: "cover-lens", role: "img", "aria-label": "Thấu kính Liquid Glass có thể kéo tương tác" }, "Drag Lens");
    var cap = el("div", { class: "cover-prism-caption" });
    cap.appendChild(el("span", null, "Optical Caustic Specimen · #20"));
    cap.appendChild(el("span", null, "Kéo thấu kính để thử khúc xạ"));
    bezel.appendChild(heroImg);
    bezel.appendChild(lens);
    bezel.appendChild(cap);

    var ox = 0, oy = 0, dragging = false, sx = 0, sy = 0;
    function lensDown(e) {
      dragging = true;
      sx = e.clientX - ox;
      sy = e.clientY - oy;
      if (lens.setPointerCapture) lens.setPointerCapture(e.pointerId);
    }
    function lensMove(e) {
      if (!dragging) return;
      ox = Math.max(-130, Math.min(130, e.clientX - sx));
      oy = Math.max(-85, Math.min(85, e.clientY - sy));
      lens.style.transform = "translate(calc(-50% + " + ox + "px), calc(-50% + " + oy + "px))";
    }
    function lensUp() { dragging = false; }
    lens.addEventListener("pointerdown", lensDown);
    lens.addEventListener("pointermove", lensMove);
    lens.addEventListener("pointerup", lensUp);
    lens.addEventListener("pointercancel", lensUp);
    destroyCurrentDemo = function () {
      lens.removeEventListener("pointerdown", lensDown);
      lens.removeEventListener("pointermove", lensMove);
      lens.removeEventListener("pointerup", lensUp);
      lens.removeEventListener("pointercancel", lensUp);
    };

    hero.appendChild(left);
    hero.appendChild(bezel);
    card.appendChild(hero);

    var strip = el("div", { class: "cover-chapters-strip" });
    CATEGORIES.forEach(function (cat) {
      var pill = el("button", { type: "button", class: "cover-ch-pill", style: "--cat-color:" + cat.accent });
      if (cat.icon) {
        pill.appendChild(el("img", { src: cat.icon, alt: "", width: "34", height: "34", class: "cover-ch-icon" }));
      }
      var info = el("div", { class: "cover-ch-info" });
      info.appendChild(el("span", { class: "cover-ch-name" }, cat.num + ". " + cat.title));
      info.appendChild(el("span", { class: "cover-ch-count" }, cat.viTitle));
      pill.appendChild(info);
      pill.appendChild(el("span", { class: "cover-ch-badge" }, String(cat.count)));
      pill.addEventListener("click", function () { goToSlide(chapterStartSlide[cat.id] - 1); });
      strip.appendChild(pill);
    });
    card.appendChild(strip);
  }

  function buildIndexSlide(card) {
    var head = el("div", { class: "index-header" });
    var titles = el("div", null);
    titles.appendChild(el("div", { class: "slide-eyebrow" }, "SLIDE 02 · GUIDELINE ARCHITECTURE"));
    titles.appendChild(el("h1", { class: "slide-h1" }, "Cách sử dụng bộ Guideline cho Designer & Programmer"));
    titles.appendChild(el("p", { class: "slide-lead" }, "Mỗi thuật ngữ trong 85 slide tiếp theo đều có 1 Sandbox tương tác bên trái và bộ Specs + Code + Prompt bên phải."));
    head.appendChild(titles);
    card.appendChild(head);

    var howto = el("div", { class: "howto-grid" });
    [
      { t: "1. Interactive Sandbox", d: "Thử trực tiếp hiệu ứng (kéo kính, gõ debounce, cuộn parallax, chạy FLIP) để đồng bộ cảm nhận thị giác trước khi thiết kế hoặc code." },
      { t: "2. Designer ↔ Dev Specs", d: "Dùng thanh lọc All / Designer / Programmer trên top bar để tập trung vào thông số Figma Tokens hoặc CSS/JS & lưu ý hiệu năng." },
      { t: "3. Copy AI Vibe Prompt", d: "Mỗi thẻ đều có 1 câu prompt tiếng Anh chuẩn xác giúp AI tạo đúng hiệu ứng mong muốn ngay từ lần chạy đầu tiên." }
    ].forEach(function (item) {
      var box = el("div", { class: "howto-box" });
      box.appendChild(el("h3", null, item.t));
      box.appendChild(el("p", null, item.d));
      howto.appendChild(box);
    });
    card.appendChild(howto);

    var map = el("div", { class: "chapter-map-grid" });
    CATEGORIES.forEach(function (cat) {
      var btn = el("button", { type: "button", class: "chapter-map-card", style: "--cat-color:" + cat.accent });
      var headRow = el("div", { class: "chapter-map-head" });
      var top = el("div", null);
      top.appendChild(el("div", { class: "chapter-map-num" }, "CHƯƠNG " + cat.num + " · " + cat.count + " THUẬT NGỮ"));
      top.appendChild(el("div", { class: "chapter-map-title" }, cat.title));
      top.appendChild(el("div", { class: "chapter-map-vi" }, cat.viTitle));
      headRow.appendChild(top);
      if (cat.icon) {
        headRow.appendChild(el("img", { src: cat.icon, alt: "", width: "42", height: "42", loading: "lazy", class: "chapter-map-icon" }));
      }
      btn.appendChild(headRow);
      btn.appendChild(el("div", { class: "chapter-map-range" }, cat.slideRange + " →"));
      btn.addEventListener("click", function () { goToSlide(chapterStartSlide[cat.id] - 1); });
      map.appendChild(btn);
    });
    card.appendChild(map);
  }

  function buildDividerSlide(card, s) {
    card.classList.add("divider-slide");
    var cat = s.category;
    var top = el("div", { class: "divider-top" });
    var left = el("div", null);
    left.appendChild(el("div", { class: "slide-eyebrow" }, "CHAPTER " + cat.num + " · " + cat.count + " CONCEPTS"));
    left.appendChild(el("h1", { class: "slide-h1" }, cat.title));
    left.appendChild(el("p", { class: "slide-lead" }, cat.viTitle + " — " + cat.summaryVi));
    top.appendChild(left);
    var pedestal = el("div", { class: "divider-emblem-pedestal" });
    if (cat.icon) {
      pedestal.appendChild(el("img", { src: cat.icon, alt: cat.title + " 3D Liquid Glass Emblem", width: "74", height: "74", class: "divider-emblem-img" }));
    } else {
      pedestal.appendChild(el("span", { style: "font-weight:800;font-size:24px" }, cat.num));
    }
    top.appendChild(pedestal);
    card.appendChild(top);

    var body = el("div", { class: "divider-body" });
    var roles = el("div", { class: "divider-roles" });
    var dBox = el("div", { class: "divider-role-box" });
    dBox.appendChild(el("div", { class: "divider-role-label", style: "color:var(--accent-designer)" }, "Trọng tâm cho Designer"));
    dBox.appendChild(el("p", null, cat.designerFocus));
    var pBox = el("div", { class: "divider-role-box" });
    pBox.appendChild(el("div", { class: "divider-role-label", style: "color:var(--accent-dev)" }, "Trọng tâm cho Programmer"));
    pBox.appendChild(el("p", null, cat.devFocus));
    roles.appendChild(dBox); roles.appendChild(pBox);

    var termGrid = el("div", { class: "divider-terms-grid" });
    s.terms.forEach(function (t) {
      var btn = el("button", { type: "button", class: "divider-term-btn" });
      var inf = el("div", null);
      inf.appendChild(el("div", { class: "divider-term-name" }, String(t.num).padStart(2, "0") + ". " + t.term));
      inf.appendChild(el("div", { class: "divider-term-sub" }, t.tagline));
      btn.appendChild(inf);
      btn.appendChild(el("span", { style: "color:var(--text-muted);font-size:12px" }, "→"));
      btn.addEventListener("click", function () { goToTerm(t.id); });
      termGrid.appendChild(btn);
    });

    body.appendChild(roles); body.appendChild(termGrid);
    card.appendChild(body);

    var bottom = el("div", { style: "display:flex;justify-content:space-between;align-items:center" });
    bottom.appendChild(el("span", { class: "demo-status" }, cat.slideRange));
    var goFirst = el("button", { type: "button", class: "btn-primary" }, "Mở thuật ngữ đầu tiên (" + s.terms[0].term + ") →");
    goFirst.addEventListener("click", function () { goToSlide(currentIdx + 1); });
    bottom.appendChild(goFirst);
    card.appendChild(bottom);
  }

  function buildTermSlide(card, s) {
    var t = s.term;
    var cat = s.category;

    var head = el("header", { class: "term-header" });
    var tg = el("div", { class: "term-title-group" });
    tg.appendChild(el("span", { class: "term-num-badge" }, "#" + String(t.num).padStart(2, "0") + " / 85"));
    tg.appendChild(el("h1", { class: "term-title" }, t.term));
    tg.appendChild(el("span", { class: "term-tagline" }, "— " + t.tagline));
    var catBtn = el("button", { type: "button", class: "term-cat-link" });
    if (cat.icon) {
      catBtn.appendChild(el("img", { src: cat.icon, alt: "", width: "22", height: "22", class: "term-cat-icon" }));
    }
    catBtn.appendChild(document.createTextNode(cat.num + ". " + cat.title + " ↩"));
    catBtn.addEventListener("click", function () { goToSlide(chapterStartSlide[cat.id] - 1); });
    head.appendChild(tg); head.appendChild(catBtn);
    card.appendChild(head);

    var cols = el("div", { class: "term-columns" });

    /* Left: Interactive Sandbox */
    var sandbox = el("section", { class: "sandbox-panel", "aria-label": "Interactive Sandbox cho " + t.term });
    var sbar = el("div", { class: "sandbox-bar" });
    var slbl = el("span", { class: "sandbox-label" });
    slbl.appendChild(el("span", { class: "sandbox-dot", "aria-hidden": "true" }));
    slbl.appendChild(document.createTextNode("Live Interactive Sandbox"));
    sbar.appendChild(slbl);
    sbar.appendChild(el("span", { class: "sandbox-hint" }, t.demoHint || "Tương tác trực tiếp"));
    var mount = el("div", { class: "sandbox-mount" });
    sandbox.appendChild(sbar); sandbox.appendChild(mount);

    /* Right: Specs & Prompt */
    var spec = el("section", { class: "spec-panel", "aria-label": "Guideline chi tiết" });

    var summaryBox = el("div", { class: "summary-box" });
    summaryBox.appendChild(el("p", { class: "summary-text" }, t.summaryVi));
    var wa = el("div", { class: "when-avoid-row" });
    var useR = el("div", { class: "mini-rule mini-rule--use" });
    useR.appendChild(el("strong", null, "Khi nào dùng"));
    useR.appendChild(document.createTextNode(t.whenToUse));
    var avdR = el("div", { class: "mini-rule mini-rule--avoid" });
    avdR.appendChild(el("strong", null, "Tránh khi"));
    avdR.appendChild(document.createTextNode(t.avoid));
    wa.appendChild(useR); wa.appendChild(avdR);
    summaryBox.appendChild(wa);
    spec.appendChild(summaryBox);

    var roleGrid = el("div", { class: "role-grid" });

    /* Designer Card */
    var dCard = el("div", { class: "spec-card spec-card--designer" });
    var dHead = el("div", { class: "spec-card-head" });
    dHead.appendChild(el("span", { class: "spec-badge" }, "🎨 Designer Spec"));
    dCard.appendChild(dHead);
    var dFigma = el("div", { class: "spec-block" });
    dFigma.appendChild(el("strong", null, "Figma / Visual: "));
    dFigma.appendChild(document.createTextNode(t.designer.figma));
    dCard.appendChild(dFigma);
    var chips = el("div", { class: "token-chips" });
    t.designer.tokens.forEach(function (tk) { chips.appendChild(el("span", { class: "token-chip" }, tk)); });
    dCard.appendChild(chips);
    var dTip = el("div", { class: "spec-block" });
    dTip.appendChild(el("strong", null, "Craft Tip: "));
    dTip.appendChild(document.createTextNode(t.designer.tip));
    dCard.appendChild(dTip);

    /* Programmer Card */
    var pCard = el("div", { class: "spec-card spec-card--dev" });
    var pHead = el("div", { class: "spec-card-head" });
    pHead.appendChild(el("span", { class: "spec-badge" }, "💻 Programmer Spec"));
    var copyCodeBtn = el("button", { type: "button", class: "copy-mini-btn" }, "Copy Code");
    copyCodeBtn.addEventListener("click", function () { copyText(t.dev.code, "Code"); });
    pHead.appendChild(copyCodeBtn);
    pCard.appendChild(pHead);
    var pStack = el("div", { class: "spec-block" });
    pStack.appendChild(el("strong", null, "API / Stack: "));
    pStack.appendChild(document.createTextNode(t.dev.stack));
    pCard.appendChild(pStack);
    var codeWrap = el("div", { class: "code-block-wrap" });
    var pre = el("pre", null);
    pre.appendChild(el("code", null, t.dev.code));
    codeWrap.appendChild(pre);
    pCard.appendChild(codeWrap);
    var pPerf = el("div", { class: "spec-block" });
    pPerf.appendChild(el("strong", null, "Perf & A11y: "));
    pPerf.appendChild(document.createTextNode(t.dev.perf));
    pCard.appendChild(pPerf);

    roleGrid.appendChild(dCard); roleGrid.appendChild(pCard);
    spec.appendChild(roleGrid);

    /* AI Prompt Bar */
    var pBox = el("div", { class: "prompt-box" });
    var ph = el("div", { class: "prompt-head" });
    ph.appendChild(el("span", { class: "prompt-label" }, "✦ AI Vibe Coding Prompt"));
    var copyPromptBtn = el("button", { type: "button", class: "copy-mini-btn" }, "Copy Prompt");
    copyPromptBtn.addEventListener("click", function () { copyText(t.prompt, "AI Prompt"); });
    ph.appendChild(copyPromptBtn);
    pBox.appendChild(ph);
    pBox.appendChild(el("p", { class: "prompt-text" }, t.prompt));
    spec.appendChild(pBox);

    cols.appendChild(sandbox); cols.appendChild(spec);
    card.appendChild(cols);

    if (VD.mountDemo) {
      destroyCurrentDemo = VD.mountDemo(t.id, mount);
    }
  }

  function buildClosingSlide(card) {
    card.appendChild(el("div", { class: "slide-eyebrow" }, "SLIDE 96 · VIBE CODING PLAYBOOK"));
    card.appendChild(el("h1", { class: "slide-h1" }, "Công thức viết AI Prompt 4 phần & Checklist bàn giao"));
    card.appendChild(el("p", { class: "slide-lead" }, "Kết hợp từ vựng chuẩn từ 8 chương để chỉ dẫn AI và trao đổi giữa Designer ↔ Programmer không còn mơ hồ."));

    var grid = el("div", { class: "closing-grid" });

    var left = el("div", { class: "closing-card" });
    left.appendChild(el("h3", null, "Công thức Prompt 4 lớp"));
    var fRow = el("div", { class: "formula-row" });
    (CLOSING.formulaParts || []).forEach(function (fp) {
      var b = el("div", { class: "formula-part" });
      b.appendChild(el("div", null, fp.label));
      b.appendChild(el("div", { style: "font-size:11px;font-weight:500;color:var(--text-muted)" }, fp.example));
      fRow.appendChild(b);
    });
    left.appendChild(fRow);
    left.appendChild(el("h3", null, "Before vs After nâng cấp Prompt"));
    (CLOSING.beforeAfter || []).forEach(function (ba) {
      var item = el("div", { class: "before-after-item" });
      item.appendChild(el("span", { class: "ba-bad" }, ba.before));
      item.appendChild(el("span", { class: "ba-good" }, ba.after));
      left.appendChild(item);
    });

    var right = el("div", { class: "closing-card" });
    right.appendChild(el("h3", null, "Checklist bàn giao Designer ↔ Programmer"));
    var ul = el("ul", { style: "margin:0 0 10px;padding-left:18px;display:grid;gap:7px;font-size:12.5px;line-height:1.48;color:var(--text-secondary)" });
    (CLOSING.checklist || []).forEach(function (ck) { ul.appendChild(el("li", null, ck)); });
    right.appendChild(ul);
    if (CLOSING.designManifesto) {
      var mBox = el("div", { class: "manifesto-box" });
      mBox.appendChild(el("strong", { style: "display:block;margin-bottom:3px;color:var(--text-primary)" }, "✦ Kiến trúc Liquid Glass (#20) đang chạy trên chính trang này:"));
      mBox.appendChild(document.createTextNode(CLOSING.designManifesto));
      right.appendChild(mBox);
    }
    var actions = el("div", { class: "cover-cta-row" });
    var restartBtn = el("button", { type: "button", class: "btn-primary" }, "↺ Quay về Cover (Slide 01)");
    restartBtn.addEventListener("click", function () { goToSlide(0); });
    var pdfBtn = el("button", { type: "button", class: "btn-secondary" }, "🖨 Xuất PDF toàn bộ 96 slides");
    pdfBtn.addEventListener("click", triggerPrint);
    actions.appendChild(restartBtn); actions.appendChild(pdfBtn);
    right.appendChild(actions);

    grid.appendChild(left); grid.appendChild(right);
    card.appendChild(grid);
  }

  /* ===== Command Palette Dialog ===== */
  function openCmdDialog() {
    cmdInput.value = "";
    renderCmdResults("");
    if (!cmdDialog.open) cmdDialog.showModal();
    cmdInput.focus();
  }

  function renderCmdResults(q) {
    cmdResults.innerHTML = "";
    var query = q.trim().toLowerCase();
    cmdMatches = SLIDES.filter(function (s) {
      if (!query) return true;
      var hay = (s.title + " " + (s.sub || "") + " " + (s.category ? s.category.title : "") + " " + (s.term ? s.term.summaryVi : "")).toLowerCase();
      return hay.includes(query);
    }).slice(0, 24);
    cmdSelectedIdx = 0;
    if (cmdMatches.length === 0) {
      cmdResults.appendChild(el("li", { style: "padding:14px;text-align:center;color:var(--text-muted);font-size:13px" }, "Không tìm thấy thuật ngữ phù hợp."));
      return;
    }
    cmdMatches.forEach(function (s, idx) {
      var li = el("li", null);
      var btn = el("button", { type: "button", class: "cmd-item" + (idx === 0 ? " is-selected" : ""), role: "option" });
      var left = el("div", null);
      left.appendChild(el("div", { class: "cmd-item-title" }, s.title));
      left.appendChild(el("div", { class: "cmd-item-sub" }, s.sub || ""));
      btn.appendChild(left);
      btn.appendChild(el("span", { class: "cmd-item-meta" }, "Slide " + String(s.index).padStart(2, "0")));
      btn.addEventListener("click", function () {
        closeTopLayer(cmdDialog);
        goToSlide(s.index - 1);
      });
      li.appendChild(btn);
      cmdResults.appendChild(li);
    });
  }

  cmdInput.addEventListener("input", function () { renderCmdResults(cmdInput.value); });
  cmdInput.addEventListener("keydown", function (e) {
    var items = cmdResults.querySelectorAll(".cmd-item");
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (cmdMatches[cmdSelectedIdx]) {
        closeTopLayer(cmdDialog);
        goToSlide(cmdMatches[cmdSelectedIdx].index - 1);
      }
      return;
    } else {
      return;
    }
    items.forEach(function (it, i) { it.classList.toggle("is-selected", i === cmdSelectedIdx); });
    items[cmdSelectedIdx].scrollIntoView({ block: "nearest" });
  });
  cmdClose.addEventListener("click", function () { closeTopLayer(cmdDialog); });

  /* ===== Slide Grid Overview Dialog ===== */
  var gridActiveCat = "all";
  function openGridDialog() {
    renderGridFilters();
    renderGridCards();
    if (!gridDialog.open) gridDialog.showModal();
  }

  function renderGridFilters() {
    gridFilters.innerHTML = "";
    var allBtn = el("button", { type: "button", class: "grid-filter-chip" + (gridActiveCat === "all" ? " is-active" : "") }, "All (96)");
    allBtn.addEventListener("click", function () { gridActiveCat = "all"; renderGridFilters(); renderGridCards(); });
    gridFilters.appendChild(allBtn);
    CATEGORIES.forEach(function (cat) {
      var b = el("button", { type: "button", class: "grid-filter-chip" + (gridActiveCat === cat.id ? " is-active" : "") }, cat.num + ". " + cat.title);
      b.addEventListener("click", function () { gridActiveCat = cat.id; renderGridFilters(); renderGridCards(); });
      gridFilters.appendChild(b);
    });
  }

  function renderGridCards() {
    gridCards.innerHTML = "";
    SLIDES.filter(function (s) {
      if (gridActiveCat === "all") return true;
      return s.category && s.category.id === gridActiveCat;
    }).forEach(function (s) {
      var card = el("button", {
        type: "button",
        class: "grid-slide-card" + (s.index - 1 === currentIdx ? " is-current" : ""),
        style: "--card-accent:" + (s.category ? s.category.accent : "#7c3aed")
      });
      card.appendChild(el("span", { class: "grid-slide-num" }, "SLIDE " + String(s.index).padStart(2, "0") + (s.type === "divider" ? " · CHAPTER" : "")));
      card.appendChild(el("span", { class: "grid-slide-name" }, s.title));
      card.appendChild(el("span", { class: "grid-slide-sub" }, s.sub || ""));
      card.addEventListener("click", function () {
        closeTopLayer(gridDialog);
        goToSlide(s.index - 1);
      });
      gridCards.appendChild(card);
    });
  }
  gridClose.addEventListener("click", function () { closeTopLayer(gridDialog); });

  /* ===== Print / PDF Builder ===== */
  function populatePrintDeck() {
    if (printDeckEl.childElementCount > 0) return;
    SLIDES.forEach(function (s) {
      var page = el("article", { class: "print-slide" });
      var hd = el("div", { class: "print-head" });
      hd.appendChild(el("strong", null, String(s.index).padStart(2, "0") + " / 96 · " + s.title));
      hd.appendChild(el("span", null, s.category ? s.category.title : (s.sub || "")));
      page.appendChild(hd);
      if (s.type === "term") {
        var t = s.term;
        page.appendChild(el("p", { style: "margin:0 0 8px;font-size:12px" }, t.summaryVi + " (" + t.tagline + ")"));
        var g = el("div", { class: "print-grid" });
        var b1 = el("div", { class: "print-box" });
        b1.appendChild(el("strong", null, "Designer Spec: "));
        b1.appendChild(document.createTextNode(t.designer.figma + " | Tokens: " + t.designer.tokens.join(", ") + " | Tip: " + t.designer.tip));
        var b2 = el("div", { class: "print-box" });
        b2.appendChild(el("strong", null, "Programmer (" + t.dev.stack + "): "));
        b2.appendChild(document.createTextNode(t.dev.perf));
        b2.appendChild(el("pre", { class: "print-code" }, t.dev.code));
        g.appendChild(b1); g.appendChild(b2); page.appendChild(g);
        page.appendChild(el("div", { class: "print-prompt" }, "AI Prompt: " + t.prompt));
      } else if (s.type === "divider") {
        page.appendChild(el("p", { style: "font-size:12px" }, s.category.summaryVi));
        page.appendChild(el("p", { style: "font-size:11px" }, "Terms: " + s.terms.map(function (x) { return x.term; }).join(" · ")));
      } else {
        page.appendChild(el("p", { style: "font-size:12px" }, s.sub || "85 Vibe Coding Terms Guideline"));
      }
      printDeckEl.appendChild(page);
    });
  }

  function triggerPrint() {
    populatePrintDeck();
    window.print();
  }
  window.addEventListener("beforeprint", populatePrintDeck);

  /* ===== Global Controls & Keyboard Shortcuts ===== */
  btnPrev.addEventListener("click", function () { goToSlide(currentIdx - 1); });
  btnNext.addEventListener("click", function () { goToSlide(currentIdx + 1); });
  btnHome.addEventListener("click", function () { goToSlide(0); });
  btnCmd.addEventListener("click", openCmdDialog);
  btnGrid.addEventListener("click", openGridDialog);
  btnPrint.addEventListener("click", triggerPrint);
  btnTheme.addEventListener("click", toggleTheme);

  if (btnStyleBadge) {
    btnStyleBadge.addEventListener("click", function () { goToTerm("liquid-glass"); });
  }
  if (btnAmbient && liquidBackdrop) {
    btnAmbient.addEventListener("click", function () {
      var paused = liquidBackdrop.classList.toggle("is-ambient-paused");
      btnAmbient.classList.toggle("is-paused", paused);
      var lbl = btnAmbient.querySelector(".btn-label");
      if (lbl) lbl.textContent = paused ? "Play Light" : "Pause Light";
    });
  }

  /* Cursor-reactive Specular Mask Reveal (interactive-content-reveal guidance) */
  var stageRect = stage.getBoundingClientRect();
  if (typeof ResizeObserver !== "undefined") {
    var stageRO = new ResizeObserver(function () { stageRect = stage.getBoundingClientRect(); });
    stageRO.observe(stage);
  }
  stage.addEventListener("pointermove", function (e) {
    var card = stage.querySelector(".slide-card");
    if (!card || !stageRect.width || !stageRect.height) return;
    var x = ((e.clientX - stageRect.left) / stageRect.width) * 100;
    var y = ((e.clientY - stageRect.top) / stageRect.height) * 100;
    card.style.setProperty("--mouse-x", x.toFixed(1) + "%");
    card.style.setProperty("--mouse-y", y.toFixed(1) + "%");
  });

  btnFullscreen.addEventListener("click", function () {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else {
      document.exitFullscreen().catch(function () {});
    }
  });

  document.querySelectorAll(".role-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      roleFilter = pill.getAttribute("data-role") || "all";
      document.querySelectorAll(".role-pill").forEach(function (p) { p.classList.toggle("is-active", p === pill); });
      var card = stage.querySelector(".slide-card");
      if (card) card.setAttribute("data-role-filter", roleFilter);
    });
  });

  window.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdDialog();
      return;
    }
    if (cmdDialog.open || gridDialog.open) return;

    var active = document.activeElement;
    var tag = active ? active.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || (active && active.isContentEditable)) return;

    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); goToSlide(currentIdx + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); goToSlide(currentIdx - 1); }
    else if (e.key === " " && tag !== "BUTTON") { e.preventDefault(); goToSlide(currentIdx + (e.shiftKey ? -1 : 1)); }
    else if (e.key === "Home") { e.preventDefault(); goToSlide(0); }
    else if (e.key === "End") { e.preventDefault(); goToSlide(SLIDES.length - 1); }
    else if (e.key === "/") { e.preventDefault(); openCmdDialog(); }
    else if (e.key.toLowerCase() === "g") { e.preventDefault(); openGridDialog(); }
    else if (e.key.toLowerCase() === "t") { e.preventDefault(); toggleTheme(); }
    else if (e.key.toLowerCase() === "f") { e.preventDefault(); btnFullscreen.click(); }
  });

  function resolveHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (!h) { goToSlide(0, false); return; }
    if (h.indexOf("slide-") === 0) {
      var n = parseInt(h.slice(6), 10);
      if (!isNaN(n)) { goToSlide(n - 1, false); return; }
    }
    var tIdx = SLIDES.findIndex(function (s) { return s.type === "term" && s.term.id === h; });
    goToSlide(tIdx >= 0 ? tIdx : 0, false);
  }
  window.addEventListener("hashchange", resolveHash);

  resolveHash();
})();
