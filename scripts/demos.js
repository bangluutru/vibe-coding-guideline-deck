(function () {
  window.VibeDeck = window.VibeDeck || {};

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

  function makeShell(container, darkStage) {
    var root = el("div", { class: "demo-root" });
    var stage = el("div", { class: darkStage ? "demo-stage demo-stage--dark" : "demo-stage" });
    var controls = el("div", { class: "demo-controls" });
    root.appendChild(stage);
    root.appendChild(controls);
    container.appendChild(root);

    var cleanups = [];
    return {
      root: root,
      stage: stage,
      controls: controls,
      onCleanup: function (fn) { cleanups.push(fn); },
      destroy: function () {
        cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
      }
    };
  }

  function addBtn(parent, label, onClick, isActive) {
    var b = el("button", { type: "button", class: "demo-btn" + (isActive ? " is-active" : "") }, label);
    b.addEventListener("click", onClick);
    parent.appendChild(b);
    return b;
  }

  function addRange(parent, labelText, min, max, val, step, onInput) {
    var wrap = el("label", { class: "demo-ctrl-group" });
    var lbl = el("span", null, labelText + ": ");
    var inp = el("input", { type: "range", class: "demo-range", min: String(min), max: String(max), value: String(val), step: String(step || 1) });
    var out = el("span", { class: "demo-status" }, String(val));
    inp.addEventListener("input", function () {
      out.textContent = inp.value;
      onInput(Number(inp.value), out);
    });
    wrap.appendChild(lbl);
    wrap.appendChild(inp);
    wrap.appendChild(out);
    parent.appendChild(wrap);
    return inp;
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var REGISTRY = {
    /* ===== 1. VISUAL STYLES ===== */
    "bento-grid": function (c) {
      var s = makeShell(c, false);
      var grid = el("div", { class: "d-bento" });
      var items = [
        { title: "60 FPS", sub: "Compositor Ready", cls: "d-bento-item d-bento-item--wide" },
        { title: "85", sub: "Terms", cls: "d-bento-item d-bento-item--tall" },
        { title: "Tokens", sub: "Design System", cls: "d-bento-item" },
        { title: "A11y", sub: "WCAG AA", cls: "d-bento-item" }
      ];
      items.forEach(function (it) {
        var card = el("div", { class: it.cls });
        card.appendChild(el("strong", { style: "font-size:15px" }, it.title));
        card.appendChild(el("span", { style: "font-size:11px;color:var(--text-muted)" }, it.sub));
        grid.appendChild(card);
      });
      s.stage.appendChild(grid);
      var g = el("div", { class: "demo-ctrl-group" });
      var b3 = addBtn(g, "3-Col Bento", function () { grid.classList.remove("is-2col"); b3.classList.add("is-active"); b2.classList.remove("is-active"); }, true);
      var b2 = addBtn(g, "2-Col Compact", function () { grid.classList.add("is-2col"); b2.classList.add("is-active"); b3.classList.remove("is-active"); }, false);
      s.controls.appendChild(g);
      s.controls.appendChild(el("span", { class: "demo-status" }, "grid-column/row span"));
      return s.destroy;
    },

    "glassmorphism": function (c) {
      var s = makeShell(c, true);
      s.stage.classList.add("d-glass-stage");
      s.stage.appendChild(el("div", { class: "d-orb", style: "width:120px;height:120px;background:#ec4899;top:16px;left:18%;opacity:.75" }));
      s.stage.appendChild(el("div", { class: "d-orb", style: "width:140px;height:140px;background:#06b6d4;bottom:14px;right:16%;opacity:.72" }));
      var card = el("div", { class: "d-glass-card", style: "backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)" });
      card.appendChild(el("strong", { style: "display:block;font-size:15px;margin-bottom:4px" }, "Frosted Glass Card"));
      card.appendChild(el("span", { style: "font-size:12px;opacity:.88" }, "Kéo thẻ này qua 2 quả cầu màu phía sau để kiểm tra độ nhòe & tương phản."));
      s.stage.appendChild(card);
      var ox = 0, oy = 0, dragging = false, sx = 0, sy = 0;
      function onDown(e) { dragging = true; sx = e.clientX - ox; sy = e.clientY - oy; card.setPointerCapture(e.pointerId); }
      function onMove(e) {
        if (!dragging) return;
        ox = Math.max(-75, Math.min(75, e.clientX - sx));
        oy = Math.max(-45, Math.min(45, e.clientY - sy));
        card.style.transform = "translate(" + ox + "px," + oy + "px)";
      }
      function onUp() { dragging = false; }
      card.addEventListener("pointerdown", onDown);
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerup", onUp);
      s.onCleanup(function () { card.removeEventListener("pointerdown", onDown); card.removeEventListener("pointermove", onMove); card.removeEventListener("pointerup", onUp); });
      addRange(s.controls, "Blur (px)", 0, 32, 18, 1, function (v) {
        card.style.backdropFilter = "blur(" + v + "px) saturate(160%)";
        card.style.webkitBackdropFilter = "blur(" + v + "px) saturate(160%)";
      });
      return s.destroy;
    },

    "neumorphism": function (c) {
      var s = makeShell(c, false);
      s.stage.classList.add("d-neu-stage");
      var dial = el("div", { class: "d-neu-dial" }, "72%");
      var bPlay = el("button", { type: "button", class: "d-neu-btn" }, "▶");
      var bMute = el("button", { type: "button", class: "d-neu-btn is-pressed" }, "♪");
      bPlay.addEventListener("click", function () { bPlay.classList.toggle("is-pressed"); bPlay.textContent = bPlay.classList.contains("is-pressed") ? "❚❚" : "▶"; });
      bMute.addEventListener("click", function () { bMute.classList.toggle("is-pressed"); });
      s.stage.appendChild(bPlay);
      s.stage.appendChild(dial);
      s.stage.appendChild(bMute);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Bấm nút để đổi Convex (lồi) ↔ Concave (lõm)"));
      return s.destroy;
    },

    "claymorphism": function (c) {
      var s = makeShell(c, false);
      s.stage.classList.add("d-clay-stage");
      ["Cloud", "Studio", "Play"].forEach(function (label, i) {
        var b = el("button", { type: "button", class: "d-clay-card" }, label + (i === 1 ? " ★" : ""));
        b.addEventListener("click", function () {
          b.classList.toggle("is-squished");
          setTimeout(function () { b.classList.remove("is-squished"); }, 220);
        });
        s.stage.appendChild(b);
      });
      s.controls.appendChild(el("span", { class: "demo-status" }, "2× Inset Shadow + Tinted Outer Shadow"));
      return s.destroy;
    },

    "neobrutalism": function (c) {
      var s = makeShell(c, false);
      s.stage.classList.add("d-brutal-stage");
      var card = el("div", { class: "d-brutal-card" });
      card.appendChild(el("div", { style: "font-weight:900;font-size:15px;margin-bottom:4px" }, "HARD SHADOW. ZERO BLUR."));
      card.appendChild(el("div", { style: "font-size:12px" }, "3px solid #09090b + 6px 6px 0 #09090b"));
      var count = 0;
      var btn = el("button", { type: "button", class: "d-brutal-btn" }, "SHIP IT (0)");
      btn.addEventListener("click", function () { count += 1; btn.textContent = "SHIP IT (" + count + ")"; });
      s.stage.appendChild(card);
      s.stage.appendChild(btn);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Nhấn giữ nút hồng để thấy lực lún cơ học"));
      return s.destroy;
    },

    "mesh-gradient": function (c) {
      var s = makeShell(c, true);
      var palettes = [
        ["#1e1b4b", "#8b5cf6", "#ec4899", "#06b6d4"],
        ["#0f172a", "#10b981", "#3b82f6", "#a855f7"],
        ["#27121b", "#f97316", "#ec4899", "#eab308"]
      ];
      var idx = 0, paused = false, t = 0, raf = 0;
      var box = el("div", { style: "position:absolute;inset:0;transition:background 0.6s ease" });
      var label = el("div", { style: "position:relative;z-index:2;text-align:center;font-weight:800;font-size:20px;text-shadow:0 2px 14px rgba(0,0,0,.4)" }, "Organic Mesh Gradient");
      s.stage.appendChild(box);
      s.stage.appendChild(label);
      function paint() {
        var p = palettes[idx];
        var x1 = 20 + Math.sin(t) * 14, y1 = 22 + Math.cos(t) * 12;
        var x2 = 82 + Math.cos(t * 0.8) * 12, y2 = 25 + Math.sin(t * 0.8) * 14;
        var x3 = 50 + Math.sin(t * 0.6) * 18, y3 = 82 + Math.cos(t * 0.7) * 10;
        box.style.backgroundColor = p[0];
        box.style.backgroundImage = "radial-gradient(at " + x1 + "% " + y1 + "%, " + p[1] + " 0px, transparent 58%), radial-gradient(at " + x2 + "% " + y2 + "%, " + p[2] + " 0px, transparent 55%), radial-gradient(at " + x3 + "% " + y3 + "%, " + p[3] + " 0px, transparent 58%)";
      }
      function tick() {
        if (!paused && !reducedMotion()) { t += 0.02; paint(); }
        raf = requestAnimationFrame(tick);
      }
      paint();
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "Randomize Palette", function () { idx = (idx + 1) % palettes.length; paint(); });
      var pBtn = addBtn(g, "Pause", function () { paused = !paused; pBtn.textContent = paused ? "Play" : "Pause"; });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "aurora-gradient": function (c) {
      var s = makeShell(c, true);
      s.stage.style.background = "#050711";
      var rib1 = el("div", { style: "position:absolute;width:120%;height:110px;left:-10%;top:18%;filter:blur(42px);opacity:.6;mix-blend-mode:screen;background:linear-gradient(90deg,#10b981,#06b6d4,#8b5cf6)" });
      var rib2 = el("div", { style: "position:absolute;width:110%;height:95px;left:-5%;bottom:16%;filter:blur(46px);opacity:.5;mix-blend-mode:screen;background:linear-gradient(90deg,#3b82f6,#ec4899,#22d3ee)" });
      s.stage.appendChild(rib1);
      s.stage.appendChild(rib2);
      s.stage.appendChild(el("div", { style: "position:relative;z-index:2;text-align:center;font-weight:800;font-size:20px" }, "Northern Lights Ribbon"));
      var paused = false, phase = 0, raf = 0;
      function loop() {
        if (!paused && !reducedMotion()) {
          phase += 0.025;
          rib1.style.transform = "translate3d(" + (Math.sin(phase) * 24) + "px," + (Math.cos(phase) * 10) + "px,0) rotate(" + (Math.sin(phase * 0.6) * 8 - 8) + "deg)";
          rib2.style.transform = "translate3d(" + (Math.cos(phase) * -22) + "px," + (Math.sin(phase) * 12) + "px,0) rotate(" + (Math.cos(phase * 0.5) * 8 + 6) + "deg)";
        }
        raf = requestAnimationFrame(loop);
      }
      raf = requestAnimationFrame(loop);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      var g = el("div", { class: "demo-ctrl-group" });
      var pBtn = addBtn(g, "Pause", function () { paused = !paused; pBtn.textContent = paused ? "Play" : "Pause"; });
      addBtn(g, "Solar Theme", function () {
        rib1.style.background = "linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6)";
        rib2.style.background = "linear-gradient(90deg,#ef4444,#f97316,#eab308)";
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "film-grain": function (c) {
      var s = makeShell(c, true);
      s.stage.style.background = "linear-gradient(135deg, #312e81 0%, #be185d 60%, #f59e0b 100%)";
      var grainSvg = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
      var overlay = el("div", { style: "position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:0.22;background-image:" + grainSvg });
      s.stage.appendChild(overlay);
      s.stage.appendChild(el("div", { style: "position:relative;z-index:2;text-align:center;font-weight:800;font-size:20px" }, "Cinematic Film Grain"));
      addRange(s.controls, "Grain Opacity (%)", 0, 45, 22, 1, function (v) { overlay.style.opacity = String(v / 100); });
      return s.destroy;
    },

    "halftone": function (c) {
      var s = makeShell(c, false);
      var layer = el("div", { style: "position:absolute;inset:0;color:var(--slide-accent);opacity:.35;background-image:radial-gradient(circle, currentColor 2.5px, transparent 2.6px);background-size:12px 12px" });
      s.stage.appendChild(layer);
      s.stage.appendChild(el("div", { style: "position:relative;z-index:2;text-align:center;font-weight:900;font-size:24px;letter-spacing:-0.02em" }, "RETRO HALFTONE"));
      addRange(s.controls, "Dot Size", 1, 6, 3, 0.5, function (v) {
        layer.style.backgroundImage = "radial-gradient(circle, currentColor " + v + "px, transparent " + (v + 0.3) + "px)";
      });
      addRange(s.controls, "Spacing", 8, 22, 12, 1, function (v) {
        layer.style.backgroundSize = v + "px " + v + "px";
      });
      return s.destroy;
    },

    "duotone": function (c) {
      var s = makeShell(c, true);
      var presets = [
        { name: "Spotify Neon", dark: "#1e1b4b", light: "#34d399" },
        { name: "Cyber Coral", dark: "#2e1065", light: "#fb7185" },
        { name: "Indigo Gold", dark: "#0f172a", light: "#fbbf24" },
        { name: "Cobalt Ice", dark: "#172554", light: "#38bdf8" }
      ];
      var wrap = el("div", { style: "position:relative;border-radius:12px;overflow:hidden;height:210px;display:grid;place-items:center;background:" + presets[0].dark });
      var graphic = el("div", { style: "width:100%;height:100%;background:radial-gradient(circle at 35% 35%, #ffffff 0%, #9ca3af 38%, #111827 78%);mix-blend-mode:screen;display:grid;place-items:center" });
      var tint = el("div", { style: "position:absolute;inset:0;background:" + presets[0].light + ";mix-blend-mode:multiply;pointer-events:none" });
      var txt = el("span", { style: "position:relative;z-index:3;font-weight:900;font-size:24px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.5)" }, "DUOTONE");
      wrap.appendChild(graphic);
      wrap.appendChild(tint);
      wrap.appendChild(txt);
      s.stage.appendChild(wrap);
      var g = el("div", { class: "demo-ctrl-group" });
      presets.forEach(function (p, i) {
        addBtn(g, p.name, function () {
          wrap.style.background = p.dark;
          tint.style.background = p.light;
          Array.prototype.forEach.call(g.children, function (btn, idx) { btn.classList.toggle("is-active", idx === i); });
        }, i === 0);
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    /* ===== 2. LIGHTING & TEXTURE ===== */
    "glow-effect": function (c) {
      var s = makeShell(c, true);
      var cta = el("button", { type: "button", style: "margin:auto;padding:13px 26px;border-radius:12px;border:1px solid rgba(56,189,248,.65);background:#0f172a;color:#f8fafc;font-weight:700;font-size:15px;cursor:pointer" }, "Generate with AI ✦");
      function setGlow(val) {
        var a1 = (val / 100) * 0.7;
        var a2 = (val / 100) * 0.42;
        cta.style.boxShadow = "0 0 " + Math.round(val * 0.28) + "px rgba(56,189,248," + a1 + "), 0 0 " + Math.round(val * 0.7) + "px rgba(139,92,246," + a2 + ")";
      }
      setGlow(65);
      s.stage.appendChild(cta);
      addRange(s.controls, "Glow Intensity", 0, 100, 65, 5, setGlow);
      return s.destroy;
    },

    "inner-shadow": function (c) {
      var s = makeShell(c, false);
      s.stage.style.gap = "12px";
      var input = el("input", { type: "text", value: "Search tokens & shadows...", "aria-label": "Demo recessed input", style: "width:100%;padding:10px 14px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-surface);box-shadow:inset 0 3px 8px rgba(0,0,0,.22)" });
      var row = el("div", { style: "display:flex;gap:8px;justify-content:center" });
      ["⌘", "K", "⇧"].forEach(function (k) {
        var key = el("button", { type: "button", style: "width:48px;height:44px;border-radius:9px;border:1px solid var(--border-subtle);background:var(--bg-surface);font-weight:700;cursor:pointer;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.35)" }, k);
        key.addEventListener("click", function () {
          var pressed = key.dataset.p === "1";
          key.dataset.p = pressed ? "0" : "1";
          key.style.boxShadow = pressed
            ? "inset 0 -3px 0 rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.35)"
            : "inset 0 3px 7px rgba(0,0,0,.3)";
        });
        row.appendChild(key);
      });
      s.stage.appendChild(input);
      s.stage.appendChild(row);
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "Subtle Depth", function () { input.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,.14)"; });
      addBtn(g, "Deep Recess", function () { input.style.boxShadow = "inset 0 5px 12px rgba(0,0,0,.34)"; }, true);
      s.controls.appendChild(g);
      return s.destroy;
    },

    "layered-shadows": function (c) {
      var s = makeShell(c, false);
      s.stage.style.background = "#f1f5f9";
      s.stage.style.color = "#0f172a";
      var card = el("div", { style: "margin:auto;width:240px;padding:18px;border-radius:14px;background:#ffffff;text-align:center;transition:box-shadow .25s ease" });
      card.appendChild(el("strong", null, "5-Layer Realistic Shadow"));
      card.appendChild(el("div", { style: "font-size:12px;color:#475569;margin-top:4px" }, "Chuyển chế độ để thấy bóng mịn hơn hẳn 1-layer."));
      var five = "0 1px 2px rgba(15,23,42,.05), 0 3px 6px rgba(15,23,42,.05), 0 8px 16px rgba(15,23,42,.06), 0 16px 32px rgba(15,23,42,.07), 0 28px 48px rgba(15,23,42,.08)";
      var one = "0 18px 28px rgba(15,23,42,.28)";
      card.style.boxShadow = five;
      s.stage.appendChild(card);
      var g = el("div", { class: "demo-ctrl-group" });
      var b5 = addBtn(g, "5-Layer Smooth", function () { card.style.boxShadow = five; b5.classList.add("is-active"); b1.classList.remove("is-active"); }, true);
      var b1 = addBtn(g, "1-Layer Harsh", function () { card.style.boxShadow = one; b1.classList.add("is-active"); b5.classList.remove("is-active"); }, false);
      s.controls.appendChild(g);
      return s.destroy;
    },

    "ambient-shadow": function (c) {
      var s = makeShell(c, false);
      var card = el("div", { style: "margin:auto;width:240px;padding:18px;border-radius:16px;background:linear-gradient(135deg,#06b6d4,#3b82f6);color:#fff;text-align:center;cursor:pointer;transition:transform .25s ease,box-shadow .25s ease;box-shadow:0 24px 44px -12px rgba(6,182,212,.45)" });
      card.appendChild(el("strong", null, "Tinted Ambient Glow"));
      card.appendChild(el("div", { style: "font-size:12px;opacity:.9;margin-top:4px" }, "Hover để nâng thẻ & tỏa bóng màu"));
      card.addEventListener("pointerenter", function () { card.style.transform = "translateY(-6px)"; card.style.boxShadow = "0 34px 56px -10px rgba(6,182,212,.62)"; });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; card.style.boxShadow = "0 24px 44px -12px rgba(6,182,212,.45)"; });
      s.stage.appendChild(card);
      s.controls.appendChild(el("span", { class: "demo-status" }, "negative spread (-12px) giữ bóng gọn dưới đáy"));
      return s.destroy;
    },

    "backdrop-blur": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px" });
      var bar = el("div", { style: "position:sticky;top:0;z-index:3;padding:10px 12px;font-weight:700;font-size:12.5px;border-bottom:1px solid var(--border-subtle);background:rgba(15,23,42,.55);color:#fff;backdrop-filter:blur(14px) saturate(180%);-webkit-backdrop-filter:blur(14px) saturate(180%)" }, "Sticky Header (Cuộn nội dung bên dưới)");
      box.appendChild(bar);
      var colors = ["#ec4899", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#3b82f6"];
      for (var i = 0; i < 6; i++) {
        var row = el("div", { style: "margin:10px;padding:16px;border-radius:10px;color:#fff;font-weight:700;background:" + colors[i] }, "Vibrant Content Block #" + (i + 1));
        box.appendChild(row);
      }
      s.stage.appendChild(box);
      addRange(s.controls, "Blur (px)", 0, 28, 14, 1, function (v) {
        bar.style.backdropFilter = "blur(" + v + "px) saturate(180%)";
        bar.style.webkitBackdropFilter = "blur(" + v + "px) saturate(180%)";
      });
      return s.destroy;
    },

    "spotlight-effect": function (c) {
      var s = makeShell(c, true);
      var grid = el("div", { class: "d-spotlight-grid" });
      var cards = [];
      ["Auth Gate", "Edge Cache", "Vector DB", "Telemetry"].forEach(function (t) {
        var card = el("div", { class: "d-spot-card" });
        card.appendChild(el("strong", { style: "font-size:13px;display:block;margin-bottom:4px" }, t));
        card.appendChild(el("span", { style: "font-size:11px;color:#94a3b8" }, "Hover để quét đèn rọi"));
        grid.appendChild(card);
        cards.push(card);
      });
      function onMove(e) {
        cards.forEach(function (card) {
          var r = card.getBoundingClientRect();
          card.style.setProperty("--mx", (e.clientX - r.left) + "px");
          card.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      }
      grid.addEventListener("pointermove", onMove);
      s.onCleanup(function () { grid.removeEventListener("pointermove", onMove); });
      s.stage.appendChild(grid);
      s.controls.appendChild(el("span", { class: "demo-status" }, "--mx / --my radial spotlight"));
      return s.destroy;
    },

    "gradient-border": function (c) {
      var s = makeShell(c, true);
      var box = el("div", { class: "d-grad-border-box" });
      var inner = el("div", { class: "d-grad-border-inner" });
      inner.appendChild(el("strong", { style: "display:block;font-size:15px;margin-bottom:4px" }, "Conic Rotating Border"));
      inner.appendChild(el("span", { style: "font-size:12px;color:#94a3b8" }, "Dùng @property --spin-angle để xoay mượt mà trên border bo tròn."));
      box.appendChild(inner);
      s.stage.appendChild(box);
      var pBtn = addBtn(s.controls, "Pause", function () {
        var paused = box.classList.toggle("is-paused");
        pBtn.textContent = paused ? "Play" : "Pause";
      });
      return s.destroy;
    },

    "specular-highlight": function (c) {
      var s = makeShell(c, true);
      var card = el("div", { style: "position:relative;margin:auto;width:270px;height:145px;border-radius:16px;padding:18px;background:linear-gradient(145deg,#1e293b,#0f172a);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 20px 40px rgba(0,0,0,.5);overflow:hidden;display:flex;flex-direction:column;justify-content:space-between" });
      var sheen = el("div", { style: "position:absolute;inset:-40% -20%;pointer-events:none;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.35) 50%,transparent 62%);transform:translateX(-70%)" });
      card.appendChild(sheen);
      card.appendChild(el("span", { style: "font-size:11px;letter-spacing:.12em;color:#38bdf8;font-weight:700" }, "PLATINUM MEMBER"));
      card.appendChild(el("strong", { style: "font-size:18px" }, "Vibe Studio Pro"));
      function onMove(e) {
        var r = card.getBoundingClientRect();
        var pct = ((e.clientX - r.left) / r.width) * 140 - 70;
        sheen.style.transform = "translateX(" + pct + "%)";
      }
      card.addEventListener("pointermove", onMove);
      s.onCleanup(function () { card.removeEventListener("pointermove", onMove); });
      s.stage.appendChild(card);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Rê chuột ngang mặt thẻ để quét vệt phản chiếu"));
      return s.destroy;
    },

    "chromatic-aberration": function (c) {
      var s = makeShell(c, true);
      var txt = el("div", { style: "text-align:center;font-weight:900;font-size:34px;letter-spacing:.03em;cursor:pointer;text-shadow:-3px 0 0 rgba(6,182,212,.9), 3px 0 0 rgba(236,72,153,.9)" }, "NEON PRISM");
      s.stage.appendChild(txt);
      addRange(s.controls, "RGB Offset (px)", 0, 8, 3, 0.5, function (v) {
        txt.style.textShadow = "-" + v + "px 0 0 rgba(6,182,212,.9), " + v + "px 0 0 rgba(236,72,153,.9)";
      });
      return s.destroy;
    },

    "liquid-glass": function (c) {
      var s = makeShell(c, true);
      s.stage.style.background = "radial-gradient(circle at 20% 20%, #312e81, #090b12 70%)";
      var bgText = el("div", { style: "font-size:22px;font-weight:800;line-height:1.45;text-align:center;color:rgba(248,250,252,.85);user-select:none" }, "Refractive Edge Highlights · Liquid Glass Optics · 2026 UI");
      var lens = el("div", { style: "position:absolute;left:50%;top:50%;width:140px;height:86px;transform:translate(-50%,-50%);border-radius:999px;cursor:grab;background:rgba(255,255,255,.08);backdrop-filter:blur(5px) saturate(190%) contrast(1.1);-webkit-backdrop-filter:blur(5px) saturate(190%) contrast(1.1);box-shadow:inset 2px 2px 2px rgba(255,255,255,.75),inset -2px -2px 4px rgba(56,189,248,.45),0 18px 34px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.4)" });
      s.stage.appendChild(bgText);
      s.stage.appendChild(lens);
      var ox = 0, oy = 0, drag = false, sx = 0, sy = 0;
      function dn(e) { drag = true; sx = e.clientX - ox; sy = e.clientY - oy; lens.setPointerCapture(e.pointerId); }
      function mv(e) {
        if (!drag) return;
        ox = Math.max(-130, Math.min(130, e.clientX - sx));
        oy = Math.max(-70, Math.min(70, e.clientY - sy));
        lens.style.transform = "translate(calc(-50% + " + ox + "px), calc(-50% + " + oy + "px))";
      }
      function up() { drag = false; }
      lens.addEventListener("pointerdown", dn);
      lens.addEventListener("pointermove", mv);
      lens.addEventListener("pointerup", up);
      s.onCleanup(function () { lens.removeEventListener("pointerdown", dn); lens.removeEventListener("pointermove", mv); lens.removeEventListener("pointerup", up); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Kéo viên kính qua chữ để thấy viền phản chiếu"));
      return s.destroy;
    },

    /* ===== 3. ANIMATION ===== */
    "staggered-animation": function (c) {
      var s = makeShell(c, false);
      var grid = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:8px" });
      var delayMs = 65;
      function play() {
        grid.innerHTML = "";
        for (var i = 0; i < 6; i++) {
          var card = el("div", { style: "padding:14px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);text-align:center;font-weight:700;font-size:12px;opacity:0;transform:translateY(14px)" }, "Item 0" + (i + 1));
          grid.appendChild(card);
          card.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], {
            duration: reducedMotion() ? 1 : 320,
            delay: reducedMotion() ? 0 : i * delayMs,
            easing: "cubic-bezier(0.22,1,0.36,1)",
            fill: "forwards"
          });
        }
      }
      s.stage.appendChild(grid);
      play();
      addRange(s.controls, "Delay (ms)", 20, 150, 65, 5, function (v) { delayMs = v; });
      addBtn(s.controls, "Replay", play, true);
      return s.destroy;
    },

    "spring-animation": function (c) {
      var s = makeShell(c, false);
      var track = el("div", { style: "position:relative;height:140px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);cursor:pointer;overflow:hidden" });
      var ball = el("div", { style: "position:absolute;top:50%;left:0;width:36px;height:36px;margin-top:-18px;border-radius:999px;background:var(--slide-accent);box-shadow:0 8px 18px rgba(0,0,0,.22)" });
      track.appendChild(el("span", { style: "position:absolute;top:10px;left:12px;font-size:11px;color:var(--text-muted)" }, "Bấm vào điểm bất kỳ trong khung để bắn lò xo"));
      track.appendChild(ball);
      s.stage.appendChild(track);
      var stiffness = 280, damping = 16, pos = 40, target = 220, vel = 0, raf = 0;
      function step() {
        var dt = 1 / 60;
        var force = -stiffness * (pos - target);
        var damp = -damping * vel;
        vel += (force + damp) * dt;
        pos += vel * dt;
        ball.style.transform = "translate3d(" + pos + "px, 0, 0)";
        raf = requestAnimationFrame(step);
      }
      track.addEventListener("click", function (e) {
        var r = track.getBoundingClientRect();
        target = Math.max(12, Math.min(r.width - 48, e.clientX - r.left - 18));
      });
      raf = requestAnimationFrame(step);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      addRange(s.controls, "Stiffness", 100, 500, 280, 20, function (v) { stiffness = v; });
      addRange(s.controls, "Damping", 6, 36, 16, 2, function (v) { damping = v; });
      return s.destroy;
    },

    "easing": function (c) {
      var s = makeShell(c, false);
      var curves = [
        { name: "linear", css: "linear" },
        { name: "ease-in", css: "cubic-bezier(0.42, 0, 1, 1)" },
        { name: "ease-out", css: "cubic-bezier(0, 0, 0.58, 1)" },
        { name: "UI Quint Out", css: "cubic-bezier(0.22, 1, 0.36, 1)" }
      ];
      var wrap = el("div", { class: "d-race-track" });
      var balls = curves.map(function (cv) {
        var row = el("div", { class: "d-race-row" });
        row.appendChild(el("span", null, cv.name));
        var lane = el("div", { class: "d-race-lane" });
        var b = el("div", { class: "d-race-ball" });
        lane.appendChild(b);
        row.appendChild(lane);
        wrap.appendChild(row);
        return { el: b, lane: lane, easing: cv.css };
      });
      s.stage.appendChild(wrap);
      function race() {
        balls.forEach(function (b) {
          var dist = Math.max(140, b.lane.clientWidth - 24);
          b.el.animate([{ transform: "translateX(0)" }, { transform: "translateX(" + dist + "px)" }], {
            duration: reducedMotion() ? 1 : 950,
            easing: b.easing,
            fill: "forwards"
          });
        });
      }
      setTimeout(race, 60);
      addBtn(s.controls, "Start Race (950ms)", race, true);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Quan sát độ phanh êm ở đích của UI Quint Out"));
      return s.destroy;
    },

    "fade-in": function (c) {
      var s = makeShell(c, false);
      var mode = "lift";
      var card = el("div", { style: "margin:auto;padding:20px 28px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--border-subtle);text-align:center" });
      card.appendChild(el("strong", null, "Smooth Entrance Card"));
      card.appendChild(el("div", { style: "font-size:12px;color:var(--text-muted);margin-top:4px" }, "Opacity 0 → 1 trong 240ms"));
      s.stage.appendChild(card);
      function run() {
        var fromT = mode === "lift" ? "translateY(8px)" : "translateY(0)";
        card.animate([{ opacity: 0, transform: fromT }, { opacity: 1, transform: "translateY(0)" }], {
          duration: reducedMotion() ? 1 : 260,
          easing: "ease-out",
          fill: "forwards"
        });
      }
      var g = el("div", { class: "demo-ctrl-group" });
      var b1 = addBtn(g, "Fade + 8px Lift", function () { mode = "lift"; b1.classList.add("is-active"); b2.classList.remove("is-active"); run(); }, true);
      var b2 = addBtn(g, "Pure Opacity", function () { mode = "pure"; b2.classList.add("is-active"); b1.classList.remove("is-active"); run(); }, false);
      s.controls.appendChild(g);
      addBtn(s.controls, "Replay", run);
      return s.destroy;
    },

    "slide-in": function (c) {
      var s = makeShell(c, false);
      var dir = "right";
      var card = el("div", { style: "margin:auto;padding:18px 26px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--slide-accent);font-weight:700" }, "Sliding Panel");
      s.stage.appendChild(card);
      function run(d) {
        dir = d || dir;
        var map = { top: "translate3d(0,-36px,0)", right: "translate3d(48px,0,0)", bottom: "translate3d(0,36px,0)", left: "translate3d(-48px,0,0)" };
        card.animate([{ opacity: 0, transform: map[dir] }, { opacity: 1, transform: "translate3d(0,0,0)" }], {
          duration: reducedMotion() ? 1 : 280,
          easing: "cubic-bezier(0.22,1,0.36,1)",
          fill: "forwards"
        });
      }
      var g = el("div", { class: "demo-ctrl-group" });
      ["top", "right", "bottom", "left"].forEach(function (d) {
        addBtn(g, d.toUpperCase(), function () { run(d); }, d === "right");
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "scale-animation": function (c) {
      var s = makeShell(c, false);
      var card = el("div", { style: "margin:auto;width:220px;padding:18px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--border-strong);text-align:center" });
      card.appendChild(el("strong", null, "Origin-aware Popover"));
      card.appendChild(el("div", { style: "font-size:11.5px;color:var(--text-muted);margin-top:4px" }, "scale(0.88) → 1.0"));
      s.stage.appendChild(card);
      var origin = "top left";
      function run(org) {
        if (org) origin = org;
        card.style.transformOrigin = origin;
        card.animate([{ opacity: 0, transform: "scale(0.88)" }, { opacity: 1, transform: "scale(1)" }], {
          duration: reducedMotion() ? 1 : 220,
          easing: "cubic-bezier(0.22,1,0.36,1)",
          fill: "forwards"
        });
      }
      var g = el("div", { class: "demo-ctrl-group" });
      ["top left", "center", "bottom right"].forEach(function (o) { addBtn(g, o, function () { run(o); }, o === "top left"); });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "morphing": function (c) {
      var s = makeShell(c, false);
      var shapes = [
        { name: "Blob", radius: "62% 38% 46% 54% / 60% 63% 37% 40%", w: "140px", h: "120px" },
        { name: "Pill", radius: "999px", w: "210px", h: "58px" },
        { name: "Squircle", radius: "28px", w: "130px", h: "130px" }
      ];
      var box = el("div", { style: "margin:auto;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;font-weight:800;display:grid;place-items:center;transition:all .45s cubic-bezier(0.22,1,0.36,1);width:140px;height:120px;border-radius:" + shapes[0].radius }, "MORPH");
      s.stage.appendChild(box);
      var g = el("div", { class: "demo-ctrl-group" });
      shapes.forEach(function (sh, i) {
        addBtn(g, sh.name, function () {
          box.style.borderRadius = sh.radius;
          box.style.width = sh.w;
          box.style.height = sh.h;
          Array.prototype.forEach.call(g.children, function (b, idx) { b.classList.toggle("is-active", idx === i); });
        }, i === 0);
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "shared-element-transition": function (c) {
      var s = makeShell(c, false);
      var list = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:10px" });
      var items = [
        { id: "a", title: "Aurora Kit", bg: "linear-gradient(135deg,#8b5cf6,#06b6d4)" },
        { id: "b", title: "Coral Glass", bg: "linear-gradient(135deg,#ec4899,#f59e0b)" },
        { id: "c", title: "Mint Grid", bg: "linear-gradient(135deg,#10b981,#3b82f6)" }
      ];
      var detail = el("div", { style: "display:none;flex-direction:column;gap:10px" });
      var heroBox = el("div", { style: "height:120px;border-radius:14px;display:flex;align-items:flex-end;padding:14px;color:#fff;font-weight:800;font-size:18px" });
      var detailHeading = el("h4", { tabindex: "-1", style: "margin:0;font-size:15px" });
      var backBtn = el("button", { type: "button", class: "demo-btn", style: "width:fit-content" }, "← Back to Grid");
      detail.appendChild(heroBox);
      detail.appendChild(detailHeading);
      detail.appendChild(backBtn);

      var activeThumb = null;
      function openItem(item, thumb) {
        activeThumb = thumb;
        var go = function () {
          thumb.style.viewTransitionName = "shared-hero-demo";
          heroBox.style.viewTransitionName = "";
        };
        var update = function () {
          list.style.display = "none";
          detail.style.display = "flex";
          heroBox.style.background = item.bg;
          heroBox.textContent = item.title;
          detailHeading.textContent = item.title + " — Detail View";
          thumb.style.viewTransitionName = "";
          heroBox.style.viewTransitionName = "shared-hero-demo";
        };
        if (document.startViewTransition && !reducedMotion()) {
          go();
          var t = document.startViewTransition(update);
          t.finished.finally(function () {
            heroBox.style.viewTransitionName = "";
            detailHeading.focus();
          });
        } else {
          update();
          detailHeading.focus();
        }
      }

      backBtn.addEventListener("click", function () {
        var restore = function () {
          detail.style.display = "none";
          list.style.display = "grid";
          heroBox.style.viewTransitionName = "";
          if (activeThumb) activeThumb.style.viewTransitionName = "shared-hero-demo";
        };
        if (document.startViewTransition && !reducedMotion()) {
          heroBox.style.viewTransitionName = "shared-hero-demo";
          var t = document.startViewTransition(restore);
          t.finished.finally(function () {
            if (activeThumb) {
              activeThumb.style.viewTransitionName = "";
              activeThumb.focus();
            }
          });
        } else {
          restore();
          if (activeThumb) activeThumb.focus();
        }
      });

      items.forEach(function (it) {
        var btn = el("button", { type: "button", style: "height:110px;border-radius:12px;border:0;color:#fff;font-weight:700;cursor:pointer;background:" + it.bg }, it.title);
        btn.addEventListener("click", function () { openItem(it, btn); });
        list.appendChild(btn);
      });
      s.stage.appendChild(list);
      s.stage.appendChild(detail);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Click thẻ để chạy native document.startViewTransition()"));
      return s.destroy;
    },

    "flip-animation": function (c) {
      var s = makeShell(c, false);
      var grid = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:8px" });
      var cards = [1, 2, 3, 4, 5, 6].map(function (n) {
        var d = el("div", { style: "padding:16px 8px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);text-align:center;font-weight:800" }, "#" + n);
        grid.appendChild(d);
        return d;
      });
      s.stage.appendChild(grid);
      function reorder(reverseOnly) {
        var first = new Map();
        cards.forEach(function (elCard) { first.set(elCard, elCard.getBoundingClientRect()); });
        if (reverseOnly) cards.reverse();
        else cards.sort(function () { return Math.random() - 0.5; });
        cards.forEach(function (elCard) { grid.appendChild(elCard); });
        if (reducedMotion()) return;
        cards.forEach(function (elCard) {
          var f = first.get(elCard);
          var l = elCard.getBoundingClientRect();
          var dx = f.left - l.left, dy = f.top - l.top;
          elCard.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "translate(0,0)" }], {
            duration: 380,
            easing: "cubic-bezier(0.22,1,0.36,1)"
          });
        });
      }
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "Shuffle (FLIP)", function () { reorder(false); }, true);
      addBtn(g, "Reverse", function () { reorder(true); });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "overshoot": function (c) {
      var s = makeShell(c, false);
      var row = el("div", { style: "display:flex;justify-content:space-around;align-items:center" });
      var a = el("div", { style: "width:96px;height:96px;border-radius:18px;background:var(--slide-accent);color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px" }, "Overshoot");
      var b = el("div", { style: "width:96px;height:96px;border-radius:18px;background:var(--bg-surface-2);border:1px solid var(--border-strong);display:grid;place-items:center;font-weight:700;font-size:12px" }, "Clamped");
      row.appendChild(a);
      row.appendChild(b);
      s.stage.appendChild(row);
      function play() {
        var d = reducedMotion() ? 1 : 450;
        a.animate([{ transform: "scale(0.4)" }, { transform: "scale(1)" }], { duration: d, easing: "cubic-bezier(0.34,1.56,0.64,1)" });
        b.animate([{ transform: "scale(0.4)" }, { transform: "scale(1)" }], { duration: d, easing: "cubic-bezier(0.22,1,0.36,1)" });
      }
      addBtn(s.controls, "Replay Comparison", play, true);
      return s.destroy;
    },

    "hitstop": function (c) {
      var s = makeShell(c, false);
      var hitstopOn = true;
      var target = el("div", { style: "margin:auto;width:110px;height:76px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px" }, "TARGET");
      s.stage.appendChild(target);
      var g = el("div", { class: "demo-ctrl-group" });
      var tBtn = addBtn(g, "Hitstop: ON (75ms)", function () {
        hitstopOn = !hitstopOn;
        tBtn.textContent = hitstopOn ? "Hitstop: ON (75ms)" : "Hitstop: OFF (0ms)";
        tBtn.classList.toggle("is-active", hitstopOn);
      }, true);
      addBtn(g, "STRIKE!", function () {
        target.style.transform = "scale(1.18, 0.84) translateX(-6px)";
        target.style.filter = "brightness(1.35)";
        setTimeout(function () {
          target.style.filter = "";
          target.animate([{ transform: "translateX(28px) rotate(6deg)" }, { transform: "translateX(0) rotate(0)" }], {
            duration: reducedMotion() ? 1 : 240,
            easing: "cubic-bezier(0.22,1,0.36,1)"
          });
          target.style.transform = "";
        }, hitstopOn && !reducedMotion() ? 75 : 0);
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "impact-frame": function (c) {
      var s = makeShell(c, true);
      var txt = el("div", { style: "text-align:center;font-weight:900;font-size:26px;letter-spacing:.02em" }, "CRITICAL HIT");
      s.stage.appendChild(txt);
      addBtn(s.controls, "Trigger Single Impact Frame", function () {
        if (reducedMotion()) {
          txt.textContent = "CRITICAL HIT ✓";
          return;
        }
        s.stage.style.filter = "invert(1) contrast(2)";
        txt.style.transform = "scale(1.14)";
        setTimeout(function () {
          s.stage.style.filter = "";
          txt.style.transform = "";
        }, 75);
      }, true);
      s.controls.appendChild(el("span", { class: "demo-status" }, "WCAG 2.3.1 safe: chỉ chớp 1 frame theo cú click"));
      return s.destroy;
    },

    /* ===== 4. MOUSE INTERACTIONS ===== */
    "magnetic-button": function (c) {
      var s = makeShell(c, false);
      var zone = el("div", { style: "height:200px;display:grid;place-items:center" });
      var btn = el("button", { type: "button", style: "padding:14px 28px;border-radius:999px;border:0;background:var(--slide-accent);color:#fff;font-weight:800;font-size:14px;cursor:pointer;transition:transform .2s cubic-bezier(0.22,1,0.36,1)" }, "Magnetic CTA →");
      zone.appendChild(btn);
      s.stage.appendChild(zone);
      function onMove(e) {
        if (reducedMotion()) return;
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        dx = Math.max(-14, Math.min(14, dx));
        dy = Math.max(-14, Math.min(14, dy));
        btn.style.transform = "translate3d(" + dx + "px," + dy + "px,0)";
      }
      function onLeave() { btn.style.transform = "translate3d(0,0,0)"; }
      zone.addEventListener("pointermove", onMove);
      zone.addEventListener("pointerleave", onLeave);
      s.onCleanup(function () { zone.removeEventListener("pointermove", onMove); zone.removeEventListener("pointerleave", onLeave); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Rê chuột quanh nút để cảm nhận lực hút tối đa 14px"));
      return s.destroy;
    },

    "3d-tilt": function (c) {
      var s = makeShell(c, true);
      var card = el("div", { style: "margin:auto;width:255px;height:148px;border-radius:16px;padding:18px;background:linear-gradient(135deg,#ec4899,#8b5cf6,#06b6d4);color:#fff;display:flex;flex-direction:column;justify-content:space-between;transition:transform .16s ease-out;transform-style:preserve-3d;box-shadow:0 20px 42px rgba(0,0,0,.45)" });
      card.appendChild(el("span", { style: "font-size:11px;font-weight:700;letter-spacing:.1em;transform:translateZ(20px)" }, "HOLOGRAPHIC PASS"));
      card.appendChild(el("strong", { style: "font-size:19px;transform:translateZ(28px)" }, "3D Perspective Card"));
      s.stage.appendChild(card);
      function mv(e) {
        if (reducedMotion()) return;
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -22;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 22;
        card.style.transform = "perspective(750px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      }
      function lv() { card.style.transform = "perspective(750px) rotateX(0) rotateY(0)"; }
      card.addEventListener("pointermove", mv);
      card.addEventListener("pointerleave", lv);
      s.onCleanup(function () { card.removeEventListener("pointermove", mv); card.removeEventListener("pointerleave", lv); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Nghiêng thẻ ±11° theo tọa độ pointer"));
      return s.destroy;
    },

    "hover-reveal": function (c) {
      var s = makeShell(c, false);
      var grid = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:10px" });
      ["Design Tokens", "Motion Spec"].forEach(function (title) {
        var card = el("div", { tabindex: "0", style: "position:relative;height:150px;border-radius:12px;padding:14px;background:linear-gradient(145deg,var(--bg-surface),var(--bg-surface-2));border:1px solid var(--border-subtle);overflow:hidden;display:flex;flex-direction:column;justify-content:space-between" });
        card.appendChild(el("strong", null, title));
        var rev = el("div", { style: "padding:8px 10px;border-radius:8px;background:var(--slide-accent);color:#fff;font-size:11.5px;font-weight:700;opacity:0;transform:translateY(10px);transition:opacity .2s ease,transform .2s ease" }, "Open Guideline →");
        card.appendChild(rev);
        card.addEventListener("pointerenter", function () { rev.style.opacity = "1"; rev.style.transform = "translateY(0)"; });
        card.addEventListener("pointerleave", function () { rev.style.opacity = "0"; rev.style.transform = "translateY(10px)"; });
        card.addEventListener("focus", function () { rev.style.opacity = "1"; rev.style.transform = "translateY(0)"; });
        card.addEventListener("blur", function () { rev.style.opacity = "0"; rev.style.transform = "translateY(10px)"; });
        grid.appendChild(card);
      });
      s.stage.appendChild(grid);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Hover hoặc bấm Tab để mở hành động ẩn"));
      return s.destroy;
    },

    "hover-lift": function (c) {
      var s = makeShell(c, false);
      var row = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:12px" });
      var lift = el("button", { type: "button", style: "padding:22px 12px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-surface);cursor:pointer;text-align:center;transition:transform .2s cubic-bezier(0.22,1,0.36,1),box-shadow .2s ease" });
      lift.appendChild(el("strong", { style: "display:block;margin-bottom:4px" }, "With Hover Lift"));
      lift.appendChild(el("span", { style: "font-size:11.5px;color:var(--text-muted)" }, "translateY(-6px)"));
      lift.addEventListener("pointerenter", function () { lift.style.transform = "translateY(-6px)"; lift.style.boxShadow = "0 16px 28px -12px rgba(0,0,0,.3)"; });
      lift.addEventListener("pointerleave", function () { lift.style.transform = ""; lift.style.boxShadow = ""; });
      var flat = el("div", { style: "padding:22px 12px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-surface);text-align:center;opacity:.8" });
      flat.appendChild(el("strong", { style: "display:block;margin-bottom:4px" }, "Static Card"));
      flat.appendChild(el("span", { style: "font-size:11.5px;color:var(--text-muted)" }, "Không nhấc lên"));
      row.appendChild(lift);
      row.appendChild(flat);
      s.stage.appendChild(row);
      return s.destroy;
    },

    "cursor-trail": function (c) {
      var s = makeShell(c, true);
      var canvas = el("canvas", { width: "480", height: "210", style: "width:100%;height:210px;display:block;border-radius:8px" });
      s.stage.appendChild(canvas);
      var ctx = canvas.getContext("2d");
      var pts = [], raf = 0;
      function mv(e) {
        var r = canvas.getBoundingClientRect();
        pts.push({ x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height), life: 1 });
        if (pts.length > 16) pts.shift();
      }
      canvas.addEventListener("pointermove", mv);
      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(148,163,184,.5)";
        ctx.font = "12px sans-serif";
        ctx.fillText("Di chuyển chuột trong vùng này để vẽ vệt đuôi", 16, 26);
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          p.life -= 0.04;
          if (p.life > 0) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 8 * p.life, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(236,72,153," + p.life + ")";
            ctx.fill();
          }
        }
        pts = pts.filter(function (p) { return p.life > 0; });
        raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      s.onCleanup(function () { cancelAnimationFrame(raf); canvas.removeEventListener("pointermove", mv); });
      return s.destroy;
    },

    "custom-cursor": function (c) {
      var s = makeShell(c, true);
      s.stage.style.cursor = "none";
      var row = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:10px" });
      ["VIEW", "PLAY", "DRAG"].forEach(function (lbl) {
        var z = el("div", { "data-cursor": lbl, style: "height:125px;border-radius:12px;border:1px dashed rgba(255,255,255,.25);display:grid;place-items:center;font-weight:700;font-size:13px" }, lbl + " ZONE");
        row.appendChild(z);
      });
      var ring = el("div", { style: "position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:999px;border:2px solid #ec4899;pointer-events:none;display:grid;place-items:center;font-size:9px;font-weight:800;color:#fff;transition:width .16s,height .16s,margin .16s,background-color .16s" });
      s.stage.appendChild(row);
      s.stage.appendChild(ring);
      var tx = 80, ty = 80, cx = 80, cy = 80, raf = 0;
      function mv(e) {
        var r = s.stage.getBoundingClientRect();
        tx = e.clientX - r.left; ty = e.clientY - r.top;
        var tgt = e.target.closest("[data-cursor]");
        if (tgt) {
          ring.style.width = "54px"; ring.style.height = "54px"; ring.style.margin = "-27px 0 0 -27px";
          ring.style.background = "rgba(236,72,153,.88)";
          ring.textContent = tgt.getAttribute("data-cursor");
        } else {
          ring.style.width = "28px"; ring.style.height = "28px"; ring.style.margin = "-14px 0 0 -14px";
          ring.style.background = "transparent"; ring.textContent = "";
        }
      }
      s.stage.addEventListener("pointermove", mv);
      function tick() {
        cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
        ring.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); s.stage.removeEventListener("pointermove", mv); });
      return s.destroy;
    },

    "image-magnifier": function (c) {
      var s = makeShell(c, false);
      var svgStr = "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='320'><defs><pattern id='g' width='24' height='24' patternUnits='userSpaceOnUse'><path d='M 24 0 L 0 0 0 24' fill='none' stroke='%23334155' stroke-width='1'/></pattern></defs><rect width='100%25' height='100%25' fill='%230f172a'/><rect width='100%25' height='100%25' fill='url(%23g)'/><circle cx='300' cy='160' r='90' fill='none' stroke='%23ec4899' stroke-width='3'/><circle cx='300' cy='160' r='44' fill='none' stroke='%2338bdf8' stroke-width='2'/><text x='300' y='166' text-anchor='middle' fill='%23f8fafc' font-family='monospace' font-size='18'>BLUEPRINT 2.4x</text></svg>";
      var bgUrl = "url(\"data:image/svg+xml," + svgStr + "\")";
      var art = el("div", { style: "position:relative;height:200px;border-radius:12px;overflow:hidden;background-size:cover;background-position:center;background-image:" + bgUrl });
      var loupe = el("div", { style: "position:absolute;width:98px;height:98px;border-radius:999px;border:2px solid #fff;box-shadow:0 10px 26px rgba(0,0,0,.5);pointer-events:none;display:none;background-repeat:no-repeat;background-image:" + bgUrl + ";background-size:220% 220%" });
      art.appendChild(loupe);
      s.stage.appendChild(art);
      function mv(e) {
        var r = art.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        loupe.style.display = "block";
        loupe.style.left = (x - 49) + "px"; loupe.style.top = (y - 49) + "px";
        loupe.style.backgroundPosition = ((x / r.width) * 100) + "% " + ((y / r.height) * 100) + "%";
      }
      function lv() { loupe.style.display = "none"; }
      art.addEventListener("pointermove", mv); art.addEventListener("pointerleave", lv);
      s.onCleanup(function () { art.removeEventListener("pointermove", mv); art.removeEventListener("pointerleave", lv); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Rê chuột lên bản vẽ để bật kính lúp 2.2×"));
      return s.destroy;
    },

    "ripple-effect": function (c) {
      var s = makeShell(c, false);
      var pad = el("button", { type: "button", style: "position:relative;overflow:hidden;width:100%;height:175px;border-radius:14px;border:1px solid var(--border-strong);background:var(--bg-surface);font-weight:800;font-size:15px;cursor:pointer" }, "Click anywhere inside to spawn Ripple");
      pad.addEventListener("pointerdown", function (e) {
        var r = pad.getBoundingClientRect();
        var d = Math.max(r.width, r.height) * 1.4;
        var span = el("span", { style: "position:absolute;border-radius:999px;pointer-events:none;background:color-mix(in srgb,var(--slide-accent) 32%,transparent);width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px" });
        pad.appendChild(span);
        var anim = span.animate([{ transform: "scale(0)", opacity: 0.7 }, { transform: "scale(1)", opacity: 0 }], { duration: reducedMotion() ? 100 : 520, easing: "ease-out" });
        anim.onfinish = function () { span.remove(); };
      });
      s.stage.appendChild(pad);
      return s.destroy;
    },

    "particle-trail": function (c) {
      var s = makeShell(c, true);
      var canvas = el("canvas", { width: "480", height: "205", style: "width:100%;height:205px;display:block" });
      s.stage.appendChild(canvas);
      var ctx = canvas.getContext("2d"), ps = [], raf = 0;
      var cols = ["#ec4899", "#38bdf8", "#a855f7", "#fbbf24"];
      function spawn(x, y, n) {
        for (var i = 0; i < n; i++) {
          if (ps.length > 90) ps.shift();
          ps.push({ x: x, y: y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.7) * 4, a: 1, c: cols[Math.floor(Math.random() * cols.length)] });
        }
      }
      function mv(e) {
        var r = canvas.getBoundingClientRect();
        spawn((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height), 2);
      }
      function clk(e) {
        var r = canvas.getBoundingClientRect();
        spawn((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height), 18);
      }
      canvas.addEventListener("pointermove", mv); canvas.addEventListener("click", clk);
      function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(148,163,184,.5)"; ctx.font = "12px sans-serif";
        ctx.fillText("Rê chuột hoặc Click để nổ hạt (capped 90 particles)", 14, 24);
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.a -= 0.025;
          if (p.a > 0) { ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 4, 4); }
        }
        ctx.globalAlpha = 1;
        ps = ps.filter(function (p) { return p.a > 0; });
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); canvas.removeEventListener("pointermove", mv); canvas.removeEventListener("click", clk); });
      return s.destroy;
    },

    "cursor-following-gradient": function (c) {
      var s = makeShell(c, true);
      var blob = el("div", { style: "position:absolute;width:280px;height:280px;margin:-140px 0 0 -140px;border-radius:999px;background:radial-gradient(circle,rgba(236,72,153,.42),rgba(139,92,246,.22) 45%,transparent 70%);pointer-events:none" });
      s.stage.appendChild(blob);
      s.stage.appendChild(el("div", { style: "position:relative;z-index:2;text-align:center;font-weight:800;font-size:19px" }, "Ambient Cursor Aura"));
      var tx = 180, ty = 110, gx = 180, gy = 110, raf = 0;
      function mv(e) { var r = s.stage.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; }
      s.stage.addEventListener("pointermove", mv);
      function tick() {
        gx += (tx - gx) * 0.1; gy += (ty - gy) * 0.1;
        blob.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); s.stage.removeEventListener("pointermove", mv); });
      return s.destroy;
    },

    /* ===== 5. SCROLLING ===== */
    "parallax-scrolling": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px" });
      var inner = el("div", { style: "height:520px;position:relative;padding:16px;background:linear-gradient(180deg,#0f172a,#1e293b)" });
      var far = el("div", { style: "position:sticky;top:16px;font-size:44px;font-weight:900;color:rgba(56,189,248,.22);pointer-events:none" }, "SKY 0.2×");
      var mid = el("div", { style: "margin-top:40px;padding:14px;border-radius:12px;background:#0ea5e9;color:#fff;font-weight:700" }, "Mid Layer 0.5×");
      var fg = el("div", { style: "margin-top:90px;padding:16px;border-radius:12px;background:#ffffff;color:#0f172a;font-weight:800;box-shadow:0 12px 26px rgba(0,0,0,.35)" }, "Foreground Content 1.0× (Cuộn tiếp ↓)");
      inner.appendChild(far); inner.appendChild(mid); inner.appendChild(fg);
      box.appendChild(inner); s.stage.appendChild(box);
      function onScroll() {
        if (reducedMotion()) return;
        var y = box.scrollTop;
        far.style.transform = "translateY(" + (y * 0.18) + "px)";
        mid.style.transform = "translateY(" + (-y * 0.25) + "px)";
      }
      box.addEventListener("scroll", onScroll, { passive: true });
      s.onCleanup(function () { box.removeEventListener("scroll", onScroll); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Cuộn trong khung để xem chênh lệch tốc độ 3 tầng"));
      return s.destroy;
    },

    "scroll-reveal": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;padding:12px" });
      var cards = [];
      for (var i = 0; i < 8; i++) {
        var item = el("div", { style: "padding:14px;margin-bottom:10px;border-radius:10px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-weight:700;transition:opacity .35s ease,transform .35s ease" }, "Reveal Section #" + (i + 1));
        box.appendChild(item); cards.push(item);
      }
      s.stage.appendChild(box);
      var io;
      function reset() {
        if (io) io.disconnect();
        box.scrollTop = 0;
        cards.forEach(function (cd, idx) {
          if (idx > 1 && !reducedMotion()) { cd.style.opacity = "0"; cd.style.transform = "translateY(16px)"; }
          else { cd.style.opacity = "1"; cd.style.transform = "none"; }
        });
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target); }
          });
        }, { root: box, threshold: 0.2 });
        cards.forEach(function (cd) { io.observe(cd); });
      }
      reset();
      s.onCleanup(function () { if (io) io.disconnect(); });
      addBtn(s.controls, "Reset Scroll Reveal", reset, true);
      return s.destroy;
    },

    "scroll-snap": function (c) {
      var s = makeShell(c, false);
      var track = el("div", { style: "display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:8px 24px" });
      var cards = ["Card 1 · Snap", "Card 2 · Center", "Card 3 · Align", "Card 4 · Native"].map(function (t, i) {
        var card = el("div", { style: "flex:0 0 76%;height:155px;scroll-snap-align:center;border-radius:14px;display:grid;place-items:center;font-weight:800;color:#fff;background:hsl(" + (160 + i * 35) + " 65% 42%)" }, t);
        track.appendChild(card);
        return card;
      });
      s.stage.appendChild(track);
      var g = el("div", { class: "demo-ctrl-group" });
      cards.forEach(function (cd, i) {
        addBtn(g, String(i + 1), function () { cd.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); });
      });
      s.controls.appendChild(g);
      s.controls.appendChild(el("span", { class: "demo-status" }, "scroll-snap-type: x mandatory"));
      return s.destroy;
    },

    "scroll-driven-animation": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box d-scroll-box--native", style: "height:220px;padding:12px" });
      var sticky = el("div", { style: "position:sticky;top:24px;display:grid;place-items:center;pointer-events:none" });
      var badge = el("div", { style: "width:84px;height:84px;border-radius:20px;background:linear-gradient(135deg,#10b981,#3b82f6);color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px" }, "CSS SCROLL");
      sticky.appendChild(badge);
      var spacer = el("div", { style: "height:440px;padding-top:10px" }, "Cuộn hộp này xuống để xoay & phóng đại khối theo scroll ratio.");
      box.appendChild(sticky); box.appendChild(spacer); s.stage.appendChild(box);
      function fallbackScroll() {
        var max = box.scrollHeight - box.clientHeight || 1;
        var p = box.scrollTop / max;
        badge.style.transform = "rotate(" + (p * 360) + "deg) scale(" + (0.85 + p * 0.45) + ")";
      }
      box.addEventListener("scroll", fallbackScroll, { passive: true });
      s.onCleanup(function () { box.removeEventListener("scroll", fallbackScroll); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Cuộn khung để xem animation-timeline / JS fallback"));
      return s.destroy;
    },

    "sticky-scroll": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;padding:12px" });
      var layout = el("div", { style: "display:grid;grid-template-columns:1fr 1.2fr;gap:12px;align-items:start" });
      var left = el("div", { style: "position:sticky;top:10px;padding:14px;border-radius:10px;background:var(--slide-accent);color:#fff;font-weight:700;font-size:12.5px" }, "📌 Pinned Sticky Visual");
      var right = el("div", { style: "display:grid;gap:10px" });
      for (var i = 1; i <= 6; i++) {
        right.appendChild(el("div", { style: "padding:14px;border-radius:10px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-size:12px" }, "Scrollable Step 0" + i));
      }
      layout.appendChild(left); layout.appendChild(right); box.appendChild(layout); s.stage.appendChild(box);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Lưu ý: cha của sticky không được dùng overflow: hidden"));
      return s.destroy;
    },

    "horizontal-scroll": function (c) {
      var s = makeShell(c, false);
      var strip = el("div", { style: "display:grid;grid-auto-flow:column;grid-auto-columns:155px;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;padding:8px" });
      for (var i = 1; i <= 8; i++) {
        strip.appendChild(el("div", { style: "height:150px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);padding:12px;display:flex;flex-direction:column;justify-content:space-between;font-weight:700" }, "Slide #" + i));
      }
      s.stage.appendChild(strip);
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "← Scroll Left", function () { strip.scrollBy({ left: -170, behavior: "smooth" }); });
      addBtn(g, "Scroll Right →", function () { strip.scrollBy({ left: 170, behavior: "smooth" }); }, true);
      s.controls.appendChild(g);
      return s.destroy;
    },

    "scroll-progress": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box d-scroll-box--native", style: "height:220px" });
      var bar = el("div", { class: "d-scroll-progress-bar", "aria-hidden": "true" });
      box.appendChild(bar);
      var body = el("div", { style: "padding:14px;font-size:12.5px;line-height:1.6" });
      for (var i = 1; i <= 7; i++) {
        body.appendChild(el("p", { style: "margin:0 0 14px" }, "Đoạn " + i + ": Thanh tiến độ phía trên dùng CSS scroll-timeline (có JS fallback) để báo chính xác tỷ lệ đã đọc."));
      }
      box.appendChild(body); s.stage.appendChild(box);
      var pctOut = el("span", { class: "demo-status" }, "0% read");
      function upd() {
        var p = box.scrollTop / (box.scrollHeight - box.clientHeight || 1);
        pctOut.textContent = Math.round(p * 100) + "% read";
        if (!CSS.supports("animation-timeline", "scroll()")) bar.style.transform = "scaleX(" + p + ")";
      }
      box.addEventListener("scroll", upd, { passive: true });
      s.onCleanup(function () { box.removeEventListener("scroll", upd); });
      s.controls.appendChild(pctOut);
      return s.destroy;
    },

    "scroll-scrubbing": function (c) {
      var s = makeShell(c, true);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;background:#090b12;border-color:rgba(255,255,255,.15)" });
      var stagePin = el("div", { style: "position:sticky;top:16px;padding:12px;display:flex;align-items:center;justify-content:space-between;pointer-events:none" });
      var rocket = el("div", { style: "font-size:28px" }, "🚀");
      var frameBadge = el("span", { class: "demo-status", style: "color:#38bdf8" }, "FRAME 000 / 100");
      stagePin.appendChild(rocket); stagePin.appendChild(frameBadge);
      var spacer = el("div", { style: "height:480px;padding:56px 14px 14px;font-size:12px;color:#94a3b8" }, "Cuộn lên hoặc xuống để tua tiến / tua ngược tên lửa theo thời gian thực.");
      box.appendChild(stagePin); box.appendChild(spacer); s.stage.appendChild(box);
      function scrub() {
        var r = box.scrollTop / (box.scrollHeight - box.clientHeight || 1);
        rocket.style.transform = "translate(" + (r * 190) + "px, " + (Math.sin(r * Math.PI) * -28) + "px) rotate(" + (r * 45) + "deg)";
        frameBadge.textContent = "FRAME " + String(Math.round(r * 100)).padStart(3, "0") + " / 100";
      }
      box.addEventListener("scroll", scrub, { passive: true });
      s.onCleanup(function () { box.removeEventListener("scroll", scrub); });
      return s.destroy;
    },

    "scrollytelling": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;padding:12px" });
      var grid = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start" });
      var pinned = el("div", { style: "position:sticky;top:10px;height:160px;border-radius:12px;display:grid;place-items:center;font-weight:800;color:#fff;background:#3b82f6;transition:background .3s ease;text-align:center;padding:10px" }, "Beat 1: Hook (25%)");
      var steps = el("div", { style: "display:grid;gap:42px;padding-bottom:60px" });
      var beats = [
        { bg: "#3b82f6", label: "Beat 1: Hook (25%)", txt: "Chương 1: Giới thiệu vấn đề cốt lõi." },
        { bg: "#10b981", label: "Beat 2: Insight (68%)", txt: "Chương 2: Dữ liệu chuyển biến rõ rệt." },
        { bg: "#8b5cf6", label: "Beat 3: Impact (98%)", txt: "Chương 3: Kết quả thực thi hoàn chỉnh." }
      ];
      var stepEls = beats.map(function (b, idx) {
        var st = el("div", { "data-idx": String(idx), style: "padding:16px;border-radius:10px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-size:12px" }, b.txt);
        steps.appendChild(st);
        return st;
      });
      grid.appendChild(pinned); grid.appendChild(steps); box.appendChild(grid); s.stage.appendChild(box);
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var b = beats[Number(e.target.getAttribute("data-idx"))];
            pinned.style.background = b.bg;
            pinned.textContent = b.label;
          }
        });
      }, { root: box, threshold: 0.7 });
      stepEls.forEach(function (se) { io.observe(se); });
      s.onCleanup(function () { io.disconnect(); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Cuộn qua 3 chương bên phải để đổi biểu đồ ghim"));
      return s.destroy;
    },

    "infinite-scroll": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;padding:10px" });
      var list = el("div", { style: "display:grid;gap:8px" });
      var sentinel = el("div", { style: "padding:10px;text-align:center;font-size:11.5px;color:var(--text-muted)" }, "Cuộn xuống để nạp thêm...");
      box.appendChild(list); box.appendChild(sentinel); s.stage.appendChild(box);
      var count = 0, loading = false;
      function appendBatch(n) {
        for (var i = 0; i < n; i++) {
          count += 1;
          list.appendChild(el("div", { style: "padding:10px 12px;border-radius:8px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-size:12px;font-weight:600" }, "Feed Record #" + count));
        }
      }
      appendBatch(5);
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !loading && count < 25) {
          loading = true; sentinel.textContent = "Đang tải thêm...";
          setTimeout(function () {
            appendBatch(4);
            loading = false;
            sentinel.textContent = count >= 25 ? "Đã hiển thị toàn bộ 25 mục." : "Cuộn xuống để nạp thêm...";
          }, 350);
        }
      }, { root: box });
      io.observe(sentinel);
      s.onCleanup(function () { io.disconnect(); });
      addBtn(s.controls, "Reset Feed", function () { list.innerHTML = ""; count = 0; appendBatch(5); box.scrollTop = 0; sentinel.textContent = "Cuộn xuống để nạp thêm..."; });
      return s.destroy;
    },

    /* ===== 6. TYPOGRAPHY ===== */
    "kinetic-typography": function (c) {
      var s = makeShell(c, false);
      var word = "VIBE CODING";
      var wrap = el("div", { "aria-label": word, style: "display:flex;justify-content:center;gap:3px;font-size:28px;font-weight:900;letter-spacing:-0.02em" });
      var chars = word.split("").map(function (ch) {
        var sp = el("span", { "aria-hidden": "true", style: "display:inline-block" }, ch === " " ? "\u00a0" : ch);
        wrap.appendChild(sp);
        return sp;
      });
      s.stage.appendChild(wrap);
      var paused = false, t = 0, raf = 0;
      function tick() {
        if (!paused && !reducedMotion()) {
          t += 0.08;
          chars.forEach(function (sp, i) { sp.style.transform = "translateY(" + (Math.sin(t + i * 0.55) * 9) + "px)"; });
        }
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      var pBtn = addBtn(s.controls, "Pause", function () { paused = !paused; pBtn.textContent = paused ? "Play" : "Pause"; });
      return s.destroy;
    },

    "typewriter-effect": function (c) {
      var s = makeShell(c, true);
      var phrases = ["Stop asking AI to make it look better.", "Use exact UI vocabulary.", "Ship designer-grade interfaces."];
      var out = el("div", { style: "font-family:var(--font-mono);font-size:17px;min-height:54px;display:flex;align-items:center;justify-content:center;text-align:center" });
      s.stage.appendChild(out);
      var pi = 0, ci = 0, deleting = false, paused = false, timer = 0;
      function step() {
        if (paused) return;
        var word = phrases[pi];
        if (reducedMotion()) { out.textContent = phrases[0]; return; }
        if (!deleting) {
          ci += 1; out.textContent = word.slice(0, ci) + "▌";
          if (ci >= word.length) { deleting = true; timer = setTimeout(step, 1200); return; }
          timer = setTimeout(step, 50);
        } else {
          ci -= 1; out.textContent = word.slice(0, ci) + "▌";
          if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; timer = setTimeout(step, 300); return; }
          timer = setTimeout(step, 26);
        }
      }
      step();
      s.onCleanup(function () { clearTimeout(timer); });
      var g = el("div", { class: "demo-ctrl-group" });
      var pBtn = addBtn(g, "Pause", function () { paused = !paused; pBtn.textContent = paused ? "Play" : "Pause"; if (!paused) step(); });
      addBtn(g, "Replay", function () { clearTimeout(timer); pi = 0; ci = 0; deleting = false; paused = false; pBtn.textContent = "Pause"; step(); });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "text-scramble": function (c) {
      var s = makeShell(c, true);
      var target = "DESIGN TOKENS";
      var glyphs = "!<>-_\\/[]{}—=+*^?#";
      var elTxt = el("div", { style: "font-family:var(--font-mono);font-size:24px;font-weight:800;text-align:center;letter-spacing:.08em;cursor:pointer" }, target);
      s.stage.appendChild(elTxt);
      var timer = 0;
      function scramble() {
        clearInterval(timer);
        if (reducedMotion()) { elTxt.textContent = target; return; }
        var step = 0;
        timer = setInterval(function () {
          elTxt.textContent = target.split("").map(function (ch, i) {
            if (ch === " ") return " ";
            if (i < step) return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join("");
          step += 0.45;
          if (step >= target.length) { clearInterval(timer); elTxt.textContent = target; }
        }, 32);
      }
      elTxt.addEventListener("pointerenter", scramble);
      s.onCleanup(function () { clearInterval(timer); elTxt.removeEventListener("pointerenter", scramble); });
      addBtn(s.controls, "Scramble Now", scramble, true);
      return s.destroy;
    },

    "gradient-text": function (c) {
      var s = makeShell(c, true);
      var h = el("div", { style: "font-size:32px;font-weight:900;text-align:center;letter-spacing:-0.03em;background:linear-gradient(120deg,#8b5cf6,#ec4899,#06b6d4);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent" }, "Ship Stunning UI");
      s.stage.appendChild(h);
      var g = el("div", { class: "demo-ctrl-group" });
      [
        ["Neon", "linear-gradient(120deg,#8b5cf6,#ec4899,#06b6d4)"],
        ["Sunset", "linear-gradient(120deg,#f59e0b,#ef4444,#ec4899)"],
        ["Mint", "linear-gradient(120deg,#10b981,#38bdf8,#6366f1)"]
      ].forEach(function (p, i) {
        addBtn(g, p[0], function () { h.style.backgroundImage = p[1]; }, i === 0);
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "text-reveal": function (c) {
      var s = makeShell(c, false);
      var lines = ["Craft Better Prompts.", "Speak UI Language.", "Build With Precision."];
      var wrap = el("div", { style: "display:grid;gap:4px;text-align:center" });
      var spans = lines.map(function (ln) {
        var mask = el("div", { style: "overflow:hidden;padding-bottom:4px" });
        var sp = el("span", { style: "display:block;font-size:22px;font-weight:800;letter-spacing:-0.02em" }, ln);
        mask.appendChild(sp); wrap.appendChild(mask);
        return sp;
      });
      s.stage.appendChild(wrap);
      function play() {
        spans.forEach(function (sp, i) {
          sp.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0)" }], {
            duration: reducedMotion() ? 1 : 520,
            delay: reducedMotion() ? 0 : i * 85,
            easing: "cubic-bezier(0.16,1,0.3,1)",
            fill: "both"
          });
        });
      }
      play();
      addBtn(s.controls, "Replay Mask Reveal", play, true);
      return s.destroy;
    },

    "text-marquee": function (c) {
      var s = makeShell(c, false);
      var wrap = el("div", { class: "d-marquee-wrap" });
      var track = el("div", { class: "d-marquee-track is-running" });
      var text = "BENTO GRID · GLASSMORPHISM · FLIP · SPRING · SCROLLY · OPTIMISTIC UI · ";
      track.appendChild(el("span", null, text));
      track.appendChild(el("span", { "aria-hidden": "true" }, text));
      wrap.appendChild(track);
      s.stage.appendChild(wrap);
      var pBtn = addBtn(s.controls, "Pause", function () {
        var running = track.classList.toggle("is-running");
        pBtn.textContent = running ? "Pause" : "Play";
      });
      s.controls.appendChild(el("span", { class: "demo-status" }, "WCAG 2.2.2 Pause button + aria-hidden clone"));
      return s.destroy;
    },

    "count-up-animation": function (c) {
      var s = makeShell(c, false);
      var row = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center" });
      var specs = [{ target: 85, suf: "", lbl: "Terms" }, { target: 99.4, suf: "%", dec: 1, lbl: "Lighthouse" }, { target: 12800, suf: "+", lbl: "Prompts" }];
      var numEls = specs.map(function (sp) {
        var card = el("div", { style: "padding:14px 8px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)" });
        var n = el("div", { style: "font-size:22px;font-weight:800;font-variant-numeric:tabular-nums" }, "0");
        card.appendChild(n);
        card.appendChild(el("div", { style: "font-size:11px;color:var(--text-muted)" }, sp.lbl));
        row.appendChild(card);
        return n;
      });
      s.stage.appendChild(row);
      var raf = 0;
      function run() {
        cancelAnimationFrame(raf);
        var start = performance.now(), dur = reducedMotion() ? 1 : 1000;
        function tick(now) {
          var t = Math.min(1, (now - start) / dur);
          var e = 1 - Math.pow(1 - t, 3);
          specs.forEach(function (sp, i) {
            var v = sp.target * e;
            numEls[i].textContent = (sp.dec ? v.toFixed(sp.dec) : Math.round(v).toLocaleString()) + sp.suf;
          });
          if (t < 1) raf = requestAnimationFrame(tick);
        }
        raf = requestAnimationFrame(tick);
      }
      run();
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      addBtn(s.controls, "Replay Numbers", run, true);
      return s.destroy;
    },

    "variable-font-animation": function (c) {
      var s = makeShell(c, false);
      var title = el("div", { style: "text-align:center;font-size:32px;font-weight:700;letter-spacing:-0.02em;transition:font-weight .15s,letter-spacing .15s" }, "Variable Axis");
      s.stage.appendChild(title);
      addRange(s.controls, "Weight", 100, 900, 700, 50, function (v) {
        title.style.fontWeight = String(v);
        title.style.fontVariationSettings = "\"wght\" " + v;
      });
      addRange(s.controls, "Tracking", -4, 10, -1, 1, function (v) {
        title.style.letterSpacing = (v * 0.01) + "em";
      });
      return s.destroy;
    },

    "text-stroke": function (c) {
      var s = makeShell(c, false);
      var txt = el("div", { class: "d-text-stroke", style: "text-align:center" }, "OUTLINED");
      txt.addEventListener("click", function () { txt.classList.toggle("is-filled"); });
      s.stage.appendChild(txt);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Hover hoặc Click vào chữ để tô đặc màu"));
      return s.destroy;
    },

    "glitch-effect": function (c) {
      var s = makeShell(c, true);
      var txt = el("div", { style: "font-family:var(--font-mono);font-size:30px;font-weight:900;text-align:center;letter-spacing:.06em" }, "SIGNAL_OK");
      s.stage.appendChild(txt);
      var timer = 0;
      function burst() {
        if (reducedMotion()) return;
        clearInterval(timer);
        var ticks = 0;
        timer = setInterval(function () {
          ticks += 1;
          var dx = (ticks % 2 === 0 ? 3 : -3);
          txt.style.transform = "translateX(" + dx + "px)";
          txt.style.textShadow = "-3px 0 #06b6d4, 3px 0 #ec4899";
          txt.textContent = ticks % 2 === 0 ? "S1GN@L_ERR" : "SIGNAL_OK";
          if (ticks >= 4) {
            clearInterval(timer);
            txt.style.transform = ""; txt.style.textShadow = ""; txt.textContent = "SIGNAL_OK";
          }
        }, 70);
      }
      s.onCleanup(function () { clearInterval(timer); });
      addBtn(s.controls, "Trigger Glitch (280ms)", burst, true);
      return s.destroy;
    },

    /* ===== 7. LAYOUT ===== */
    "masonry-layout": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px;padding:10px" });
      var m = el("div", { class: "d-masonry" });
      var heights = [62, 108, 78, 96, 56, 88];
      heights.forEach(function (h, i) {
        m.appendChild(el("div", { class: "d-masonry-item", style: "min-height:" + h + "px" }, "Pin #" + (i + 1)));
      });
      box.appendChild(m); s.stage.appendChild(box);
      var g = el("div", { class: "demo-ctrl-group" });
      [2, 3, 4].forEach(function (n) { addBtn(g, n + " Cols", function () { m.style.columnCount = String(n); }, n === 3); });
      addBtn(g, "+ Add Card", function () {
        var h = 55 + Math.floor(Math.random() * 65);
        m.appendChild(el("div", { class: "d-masonry-item", style: "min-height:" + h + "px" }, "Pin #" + (m.children.length + 1)));
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "split-screen": function (c) {
      var s = makeShell(c, false);
      var wrap = el("div", { style: "display:grid;grid-template-columns:50% 8px 1fr;height:200px;border-radius:10px;overflow:hidden;border:1px solid var(--border-subtle)" });
      var left = el("div", { style: "background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff;padding:14px;font-weight:700;display:grid;place-items:center" }, "Left Context");
      var handle = el("div", { style: "background:var(--bg-surface-2);cursor:col-resize;display:grid;place-items:center;font-size:10px;user-select:none" }, "⋮");
      var right = el("div", { style: "background:var(--bg-surface);padding:14px;font-weight:700;display:grid;place-items:center" }, "Right Workspace");
      wrap.appendChild(left); wrap.appendChild(handle); wrap.appendChild(right);
      s.stage.appendChild(wrap);
      var drag = false;
      function dn(e) { drag = true; handle.setPointerCapture(e.pointerId); }
      function mv(e) {
        if (!drag) return;
        var r = wrap.getBoundingClientRect();
        var pct = Math.max(22, Math.min(78, ((e.clientX - r.left) / r.width) * 100));
        wrap.style.gridTemplateColumns = pct.toFixed(1) + "% 8px 1fr";
      }
      function up() { drag = false; }
      handle.addEventListener("pointerdown", dn); handle.addEventListener("pointermove", mv); handle.addEventListener("pointerup", up);
      s.onCleanup(function () { handle.removeEventListener("pointerdown", dn); handle.removeEventListener("pointermove", mv); handle.removeEventListener("pointerup", up); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Kéo thanh ⋮ ở giữa sang trái/phải"));
      return s.destroy;
    },

    "asymmetric-layout": function (c) {
      var s = makeShell(c, false);
      var grid = el("div", { style: "display:grid;grid-template-columns:7fr 5fr;gap:14px;align-items:start" });
      var main = el("div", { style: "height:150px;border-radius:12px;background:linear-gradient(135deg,#3b82f6,#06b6d4);color:#fff;padding:16px;font-weight:800;display:flex;align-items:flex-end" }, "7-Col Visual Anchor");
      var aside = el("div", { style: "margin-top:28px;padding:14px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-strong);font-size:12px" }, "5-Col Editorial Offset (+28px)");
      grid.appendChild(main); grid.appendChild(aside); s.stage.appendChild(grid);
      var g = el("div", { class: "demo-ctrl-group" });
      var bA = addBtn(g, "Asymmetric 7:5", function () { grid.style.gridTemplateColumns = "7fr 5fr"; aside.style.marginTop = "28px"; bA.classList.add("is-active"); bS.classList.remove("is-active"); }, true);
      var bS = addBtn(g, "Symmetric 50/50", function () { grid.style.gridTemplateColumns = "1fr 1fr"; aside.style.marginTop = "0"; bS.classList.add("is-active"); bA.classList.remove("is-active"); }, false);
      s.controls.appendChild(g);
      return s.destroy;
    },

    "hero-section": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { style: "padding:18px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);min-height:190px;display:flex;flex-direction:column;justify-content:center;gap:10px" });
      function renderHero(mode) {
        box.innerHTML = "";
        box.style.textAlign = mode === "center" ? "center" : "left";
        if (mode === "split") {
          var row = el("div", { style: "display:grid;grid-template-columns:1.2fr 0.8fr;gap:12px;align-items:center" });
          var txt = el("div", null);
          txt.appendChild(el("strong", { style: "font-size:17px;display:block;margin-bottom:4px" }, "Ship Faster With Clarity"));
          txt.appendChild(el("span", { style: "font-size:11.5px;color:var(--text-secondary);display:block;margin-bottom:8px" }, "85 terms shared across design & code."));
          txt.appendChild(el("button", { type: "button", class: "demo-btn is-active" }, "Get Started"));
          var vis = el("div", { style: "height:110px;border-radius:10px;background:linear-gradient(135deg,#3b82f6,#8b5cf6)" });
          row.appendChild(txt); row.appendChild(vis); box.appendChild(row);
        } else {
          box.appendChild(el("span", { style: "font-size:11px;font-weight:700;color:var(--slide-accent)" }, "ABOVE THE FOLD"));
          box.appendChild(el("strong", { style: "font-size:19px" }, "Ship Faster With Clarity"));
          box.appendChild(el("div", { style: "font-size:12px;color:var(--text-secondary)" }, "Clear H1 hierarchy + 1 Primary CTA + Visual Focus."));
          var cta = el("div", { style: "display:flex;gap:8px;justify-content:" + (mode === "center" ? "center" : "flex-start") });
          cta.appendChild(el("button", { type: "button", class: "demo-btn is-active" }, "Primary CTA"));
          cta.appendChild(el("button", { type: "button", class: "demo-btn" }, "Learn More"));
          box.appendChild(cta);
        }
      }
      renderHero("center");
      s.stage.appendChild(box);
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "Centered", function () { renderHero("center"); }, true);
      addBtn(g, "Split Visual", function () { renderHero("split"); });
      addBtn(g, "Editorial Left", function () { renderHero("left"); });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "sticky-navigation": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { class: "d-scroll-box", style: "height:220px" });
      var sentinel = el("div", { style: "height:1px" });
      var nav = el("div", { style: "position:sticky;top:0;z-index:4;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;transition:all .2s ease;background:transparent" });
      nav.appendChild(el("strong", null, "BrandNav"));
      nav.appendChild(el("span", { style: "font-size:11px" }, "Docs · Pricing"));
      box.appendChild(sentinel); box.appendChild(nav);
      for (var i = 1; i <= 6; i++) box.appendChild(el("div", { style: "margin:10px;padding:14px;border-radius:8px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-size:12px" }, "Section " + i));
      s.stage.appendChild(box);
      var io = new IntersectionObserver(function (entries) {
        var sc = !entries[0].isIntersecting;
        nav.style.padding = sc ? "7px 14px" : "12px 14px";
        nav.style.background = sc ? "rgba(15,23,42,.82)" : "transparent";
        nav.style.color = sc ? "#fff" : "inherit";
        nav.style.backdropFilter = sc ? "blur(12px)" : "none";
      }, { root: box });
      io.observe(sentinel);
      s.onCleanup(function () { io.disconnect(); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Cuộn để thấy Navbar co gọn nhờ 1px sentinel"));
      return s.destroy;
    },

    "responsive-grid": function (c) {
      var s = makeShell(c, false);
      var wrap = el("div", { style: "margin:0 auto;width:100%;max-width:100%;border:1px dashed var(--border-strong);border-radius:10px;padding:10px;transition:width .15s ease" });
      var grid = el("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px" });
      for (var i = 1; i <= 4; i++) grid.appendChild(el("div", { style: "padding:14px 8px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);text-align:center;font-weight:700;font-size:12px" }, "Col " + i));
      wrap.appendChild(grid); s.stage.appendChild(wrap);
      addRange(s.controls, "Width (%)", 35, 100, 100, 5, function (v) { wrap.style.width = v + "%"; });
      return s.destroy;
    },

    "floating-action-button": function (c) {
      var s = makeShell(c, false);
      var frame = el("div", { style: "position:relative;height:210px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);padding:14px" }, "Mobile Feed Canvas");
      var menu = el("div", { style: "position:absolute;right:14px;bottom:68px;display:none;flex-direction:column;gap:6px;align-items:flex-end" });
      ["New Note", "Upload Image", "Ask AI"].forEach(function (lbl) {
        var it = el("button", { type: "button", class: "demo-btn" }, lbl);
        it.addEventListener("click", function () { frame.firstChild.textContent = "Action: " + lbl; toggle(false); });
        menu.appendChild(it);
      });
      var fab = el("button", { type: "button", "aria-expanded": "false", style: "position:absolute;right:14px;bottom:14px;width:46px;height:46px;border-radius:999px;border:0;background:var(--slide-accent);color:#fff;font-size:22px;font-weight:700;cursor:pointer;box-shadow:0 10px 22px rgba(0,0,0,.28)" }, "+");
      function toggle(force) {
        var open = force !== undefined ? force : fab.getAttribute("aria-expanded") !== "true";
        fab.setAttribute("aria-expanded", String(open));
        fab.textContent = open ? "×" : "+";
        menu.style.display = open ? "flex" : "none";
      }
      fab.addEventListener("click", function () { toggle(); });
      frame.appendChild(menu); frame.appendChild(fab); s.stage.appendChild(frame);
      return s.destroy;
    },

    "bottom-sheet": function (c) {
      var s = makeShell(c, false);
      var phone = el("div", { style: "position:relative;height:215px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--border-subtle);overflow:hidden;padding:14px" });
      var openBtn = el("button", { type: "button", class: "demo-btn is-active" }, "Open Bottom Sheet");
      var backdrop = el("div", { style: "position:absolute;inset:0;background:rgba(0,0,0,.45);display:none" });
      var sheet = el("div", { style: "position:absolute;left:0;right:0;bottom:0;height:130px;background:var(--bg-slide);border-radius:18px 18px 0 0;padding:10px 16px;box-shadow:0 -10px 30px rgba(0,0,0,.25);transform:translateY(105%);transition:transform .24s cubic-bezier(0.22,1,0.36,1),height .24s ease" });
      sheet.appendChild(el("div", { style: "width:36px;height:4px;border-radius:999px;background:var(--border-strong);margin:0 auto 10px" }));
      sheet.appendChild(el("strong", { style: "display:block;font-size:13px;margin-bottom:8px" }, "Filter & Sort Options"));
      var actRow = el("div", { class: "demo-ctrl-group" });
      addBtn(actRow, "Snap Full", function () { sheet.style.height = "185px"; });
      addBtn(actRow, "Snap Peek", function () { sheet.style.height = "120px"; });
      addBtn(actRow, "Dismiss", function () { close(); });
      sheet.appendChild(actRow);
      function open() { backdrop.style.display = "block"; sheet.style.transform = "translateY(0)"; }
      function close() { backdrop.style.display = "none"; sheet.style.transform = "translateY(105%)"; }
      openBtn.addEventListener("click", open); backdrop.addEventListener("click", close);
      phone.appendChild(openBtn); phone.appendChild(backdrop); phone.appendChild(sheet); s.stage.appendChild(phone);
      return s.destroy;
    },

    "drawer": function (c) {
      var s = makeShell(c, false);
      var frame = el("div", { style: "position:relative;height:210px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);overflow:hidden;padding:14px" });
      var btn = el("button", { type: "button", class: "demo-btn is-active" }, "☰ Open Left Drawer");
      var bd = el("div", { style: "position:absolute;inset:0;background:rgba(0,0,0,.42);display:none" });
      var drw = el("div", { style: "position:absolute;top:0;bottom:0;left:0;width:185px;background:var(--bg-slide);border-right:1px solid var(--border-subtle);padding:14px;transform:translateX(-105%);transition:transform .24s cubic-bezier(0.22,1,0.36,1);display:flex;flex-direction:column;gap:8px" });
      drw.appendChild(el("strong", null, "Navigation"));
      ["Dashboard", "Projects", "Tokens", "Settings"].forEach(function (x) { drw.appendChild(el("div", { style: "font-size:12px;padding:5px 8px;border-radius:6px;background:var(--bg-surface)" }, x)); });
      var cls = el("button", { type: "button", class: "demo-btn" }, "Close ✕");
      cls.addEventListener("click", function () { bd.style.display = "none"; drw.style.transform = "translateX(-105%)"; });
      bd.addEventListener("click", function () { bd.style.display = "none"; drw.style.transform = "translateX(-105%)"; });
      btn.addEventListener("click", function () { bd.style.display = "block"; drw.style.transform = "translateX(0)"; });
      drw.appendChild(cls); frame.appendChild(btn); frame.appendChild(bd); frame.appendChild(drw); s.stage.appendChild(frame);
      return s.destroy;
    },

    "lightbox": function (c) {
      var s = makeShell(c, false);
      var photos = [
        { title: "01 · Aurora", bg: "linear-gradient(135deg,#06b6d4,#8b5cf6)" },
        { title: "02 · Sunset", bg: "linear-gradient(135deg,#f97316,#ec4899)" },
        { title: "03 · Forest", bg: "linear-gradient(135deg,#10b981,#14b8a6)" },
        { title: "04 · Indigo", bg: "linear-gradient(135deg,#3b82f6,#4338ca)" }
      ];
      var grid = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:8px" });
      var overlay = el("div", { style: "position:absolute;inset:0;background:rgba(5,7,14,.92);display:none;flex-direction:column;justify-content:space-between;padding:14px;color:#fff;z-index:5" });
      var preview = el("div", { style: "flex:1;margin:8px 0;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:18px" });
      var cur = 0;
      function show(idx) {
        cur = (idx + photos.length) % photos.length;
        preview.style.background = photos[cur].bg;
        preview.textContent = photos[cur].title;
        overlay.style.display = "flex";
      }
      var top = el("div", { style: "display:flex;justify-content:space-between;align-items:center" });
      top.appendChild(el("span", { style: "font-size:12px" }, "Lightbox Preview"));
      addBtn(top, "✕ Close", function () { overlay.style.display = "none"; });
      var nav = el("div", { style: "display:flex;justify-content:space-between" });
      addBtn(nav, "← Prev", function () { show(cur - 1); });
      addBtn(nav, "Next →", function () { show(cur + 1); });
      overlay.appendChild(top); overlay.appendChild(preview); overlay.appendChild(nav);
      photos.forEach(function (p, i) {
        var th = el("button", { type: "button", style: "height:82px;border-radius:10px;border:0;color:#fff;font-weight:700;cursor:pointer;background:" + p.bg }, p.title);
        th.addEventListener("click", function () { show(i); });
        grid.appendChild(th);
      });
      s.stage.appendChild(grid); s.stage.appendChild(overlay);
      return s.destroy;
    },

    /* ===== 8. UX PATTERNS ===== */
    "command-palette": function (c) {
      var s = makeShell(c, false);
      var box = el("div", { style: "border-radius:12px;border:1px solid var(--border-strong);background:var(--bg-surface);overflow:hidden" });
      var inp = el("input", { type: "search", placeholder: "Gõ lệnh (vd: theme, export, bento)...", style: "width:100%;padding:10px 12px;border:0;border-bottom:1px solid var(--border-subtle);background:transparent;outline:none" });
      var list = el("div", { style: "padding:6px;display:grid;gap:4px" });
      var cmds = ["Toggle Dark/Light Theme", "Export Slide Deck to PDF", "Jump to Bento Grid", "Jump to FLIP Animation"];
      var out = el("span", { class: "demo-status" }, "Mẹo: Nhấn ⌘K bất kỳ lúc nào để mở Palette thật của deck!");
      function render(q) {
        list.innerHTML = "";
        cmds.filter(function (x) { return x.toLowerCase().includes(q.toLowerCase()); }).forEach(function (cmd) {
          var b = el("button", { type: "button", style: "text-align:left;padding:7px 10px;border-radius:7px;border:0;background:transparent;cursor:pointer;font-size:12px" }, "⌘ " + cmd);
          b.addEventListener("click", function () { out.textContent = "Executed: " + cmd; });
          list.appendChild(b);
        });
      }
      inp.addEventListener("input", function () { render(inp.value); });
      render(""); box.appendChild(inp); box.appendChild(list); s.stage.appendChild(box);
      s.controls.appendChild(out);
      return s.destroy;
    },

    "drag-and-drop": function (c) {
      var s = makeShell(c, false);
      var list = el("div", { style: "display:grid;gap:7px" });
      var items = ["1. Design Tokens", "2. Interactive Sandbox", "3. Keyboard A11y", "4. Print PDF"];
      var dragIdx = -1;
      function draw() {
        list.innerHTML = "";
        items.forEach(function (txt, idx) {
          var row = el("div", { draggable: "true", style: "display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:9px;background:var(--bg-surface);border:1px solid var(--border-subtle);cursor:grab;font-size:12.5px;font-weight:600" });
          row.appendChild(el("span", null, "⋮⋮ " + txt));
          var btns = el("div", { class: "demo-ctrl-group" });
          var up = el("button", { type: "button", class: "demo-btn", "aria-label": "Move up" }, "↑");
          var dn = el("button", { type: "button", class: "demo-btn", "aria-label": "Move down" }, "↓");
          up.addEventListener("click", function () { if (idx > 0) { var t = items[idx - 1]; items[idx - 1] = items[idx]; items[idx] = t; draw(); } });
          dn.addEventListener("click", function () { if (idx < items.length - 1) { var t = items[idx + 1]; items[idx + 1] = items[idx]; items[idx] = t; draw(); } });
          btns.appendChild(up); btns.appendChild(dn); row.appendChild(btns);
          row.addEventListener("dragstart", function () { dragIdx = idx; row.style.opacity = "0.5"; });
          row.addEventListener("dragend", function () { row.style.opacity = "1"; });
          row.addEventListener("dragover", function (e) { e.preventDefault(); });
          row.addEventListener("drop", function () {
            if (dragIdx >= 0 && dragIdx !== idx) {
              var moved = items.splice(dragIdx, 1)[0];
              items.splice(idx, 0, moved);
              draw();
            }
          });
          list.appendChild(row);
        });
      }
      draw(); s.stage.appendChild(list);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Kéo thả bằng chuột hoặc dùng nút ↑/↓ cho bàn phím"));
      return s.destroy;
    },

    "autocomplete": function (c) {
      var s = makeShell(c, false);
      var dict = ["Bento Grid", "Backdrop Blur", "Bottom Sheet", "Glassmorphism", "Gradient Border", "Scroll Scrubbing", "Spotlight Effect"];
      var inp = el("input", { type: "search", placeholder: "Gõ thử: glass, blur, grid...", style: "width:100%;padding:9px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg-surface);margin-bottom:6px" });
      var menu = el("div", { style: "display:grid;gap:4px" });
      function update() {
        menu.innerHTML = "";
        var q = inp.value.trim().toLowerCase();
        var matches = dict.filter(function (d) { return d.toLowerCase().includes(q); }).slice(0, 5);
        matches.forEach(function (m) {
          var b = el("button", { type: "button", style: "text-align:left;padding:7px 10px;border-radius:7px;border:1px solid var(--border-subtle);background:var(--bg-surface);cursor:pointer;font-size:12.5px" });
          var pos = q ? m.toLowerCase().indexOf(q) : -1;
          if (pos >= 0) {
            b.appendChild(document.createTextNode(m.slice(0, pos)));
            var mk = el("mark", { style: "background:color-mix(in srgb,var(--slide-accent) 30%,transparent);color:inherit;border-radius:3px;padding:0 2px" }, m.slice(pos, pos + q.length));
            b.appendChild(mk);
            b.appendChild(document.createTextNode(m.slice(pos + q.length)));
          } else {
            b.textContent = m;
          }
          b.addEventListener("click", function () { inp.value = m; menu.innerHTML = ""; });
          menu.appendChild(b);
        });
      }
      inp.addEventListener("input", update);
      update(); s.stage.appendChild(inp); s.stage.appendChild(menu);
      return s.destroy;
    },

    "debounce": function (c) {
      var s = makeShell(c, false);
      var inp = el("input", { type: "text", placeholder: "Gõ nhanh liên tục vào đây...", style: "width:100%;padding:10px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg-surface);margin-bottom:12px" });
      var row = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center" });
      var rawN = 0, debN = 0, delay = 400, timer = 0;
      var rawBox = el("div", { style: "padding:12px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)" });
      var rawVal = el("strong", { style: "font-size:22px;display:block" }, "0");
      rawBox.appendChild(rawVal); rawBox.appendChild(el("span", { style: "font-size:11px;color:var(--text-muted)" }, "Raw Keystrokes"));
      var debBox = el("div", { style: "padding:12px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--slide-accent)" });
      var debVal = el("strong", { style: "font-size:22px;display:block;color:var(--slide-accent)" }, "0");
      debBox.appendChild(debVal); debBox.appendChild(el("span", { style: "font-size:11px;color:var(--text-muted)" }, "Debounced API Calls"));
      row.appendChild(rawBox); row.appendChild(debBox);
      s.stage.appendChild(inp); s.stage.appendChild(row);
      inp.addEventListener("input", function () {
        rawN += 1; rawVal.textContent = String(rawN);
        clearTimeout(timer);
        timer = setTimeout(function () { debN += 1; debVal.textContent = String(debN); }, delay);
      });
      s.onCleanup(function () { clearTimeout(timer); });
      addRange(s.controls, "Delay (ms)", 150, 800, 400, 50, function (v) { delay = v; });
      return s.destroy;
    },

    "inline-editing": function (c) {
      var s = makeShell(c, false);
      var card = el("div", { style: "padding:18px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)" });
      var status = el("span", { class: "demo-status" }, "Click vào tiêu đề bên trên để sửa tại chỗ");
      var titleVal = "Q4 Design System Rollout";
      var btn = el("button", { type: "button", style: "border:1px dashed transparent;background:transparent;font-size:18px;font-weight:800;padding:4px 6px;border-radius:6px;cursor:text;text-align:left;width:100%" }, titleVal + " ✎");
      btn.addEventListener("pointerenter", function () { btn.style.borderColor = "var(--border-strong)"; });
      btn.addEventListener("pointerleave", function () { btn.style.borderColor = "transparent"; });
      btn.addEventListener("click", function () {
        var inp = el("input", { type: "text", value: titleVal, style: "font-size:18px;font-weight:800;padding:4px 6px;border-radius:6px;border:1px solid var(--slide-accent);background:var(--bg-slide);width:100%" });
        card.replaceChild(inp, btn);
        inp.focus(); inp.select();
        function save() {
          titleVal = inp.value.trim() || titleVal;
          btn.textContent = titleVal + " ✎";
          if (inp.parentNode === card) card.replaceChild(btn, inp);
          status.textContent = "Saved inline ✓";
        }
        function cancel() {
          if (inp.parentNode === card) card.replaceChild(btn, inp);
          status.textContent = "Cancelled (Esc)";
        }
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") save(); if (e.key === "Escape") cancel(); });
        inp.addEventListener("blur", save);
      });
      card.appendChild(btn);
      card.appendChild(el("p", { style: "margin:8px 6px 0;font-size:12px;color:var(--text-secondary)" }, "Enter để lưu · Esc để hủy · Không cần mở Modal."));
      s.stage.appendChild(card); s.controls.appendChild(status);
      return s.destroy;
    },

    "progressive-disclosure": function (c) {
      var s = makeShell(c, false);
      var card = el("div", { style: "padding:14px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);display:grid;gap:10px" });
      card.appendChild(el("div", { style: "font-weight:700;font-size:13.5px" }, "Export Settings (Essential)"));
      card.appendChild(el("label", { style: "font-size:12px;display:flex;justify-content:space-between" }, "Format: PDF Landscape (16:9)"));
      var det = el("details", { style: "border-top:1px solid var(--border-subtle);padding-top:8px" });
      det.appendChild(el("summary", { style: "cursor:pointer;font-size:12px;font-weight:700;color:var(--slide-accent)" }, "Advanced Compression & Margins (2 options)"));
      det.appendChild(el("div", { style: "margin-top:8px;font-size:11.5px;color:var(--text-secondary);display:grid;gap:4px" }, "• Color Profile: sRGB IEC61966  •Bleed: 0.35in"));
      card.appendChild(det); s.stage.appendChild(card);
      s.controls.appendChild(el("span", { class: "demo-status" }, "Native <details>/<summary> giấu bớt cấu hình ít dùng"));
      return s.destroy;
    },

    "undo-pattern": function (c) {
      var s = makeShell(c, false);
      var list = el("div", { style: "display:grid;gap:6px" });
      var toast = el("div", { style: "display:none;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:8px;background:#0f172a;color:#fff;font-size:12px" });
      var items = ["Draft Proposal.pdf", "Hero Motion Spec.fig", "Color Tokens.json", "API Contract.md"];
      var timer = 0, lastDel = null;
      function render() {
        list.innerHTML = "";
        items.forEach(function (it, idx) {
          var r = el("div", { style: "display:flex;justify-content:space-between;align-items:center;padding:8px 11px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:12px" });
          r.appendChild(el("span", null, it));
          var del = el("button", { type: "button", class: "demo-btn" }, "Delete");
          del.addEventListener("click", function () {
            lastDel = { item: items.splice(idx, 1)[0], index: idx };
            render();
            showToast();
          });
          r.appendChild(del); list.appendChild(r);
        });
      }
      function showToast() {
        clearTimeout(timer);
        toast.innerHTML = "";
        toast.appendChild(el("span", null, "Deleted \"" + lastDel.item + "\""));
        var undo = el("button", { type: "button", style: "border:0;background:var(--slide-accent);color:#fff;padding:4px 10px;border-radius:6px;font-weight:700;cursor:pointer" }, "Undo");
        undo.addEventListener("click", function () {
          clearTimeout(timer);
          if (lastDel) items.splice(lastDel.index, 0, lastDel.item);
          lastDel = null; toast.style.display = "none"; render();
        });
        toast.appendChild(undo); toast.style.display = "flex";
        timer = setTimeout(function () { toast.style.display = "none"; lastDel = null; }, 5000);
      }
      render(); s.stage.appendChild(list); s.stage.appendChild(toast);
      s.onCleanup(function () { clearTimeout(timer); });
      return s.destroy;
    },

    "long-press": function (c) {
      var s = makeShell(c, false);
      var btn = el("button", { type: "button", style: "margin:auto;display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:999px;border:1px solid #ef4444;background:rgba(239,68,68,.12);color:#ef4444;font-weight:800;cursor:pointer;user-select:none" });
      var svgNS = "http://www.w3.org/2000/svg";
      var svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("width", "24"); svg.setAttribute("height", "24"); svg.setAttribute("viewBox", "0 0 24 24");
      var circ = document.createElementNS(svgNS, "circle");
      circ.setAttribute("cx", "12"); circ.setAttribute("cy", "12"); circ.setAttribute("r", "9");
      circ.setAttribute("fill", "none"); circ.setAttribute("stroke", "currentColor"); circ.setAttribute("stroke-width", "3");
      var len = 2 * Math.PI * 9;
      circ.setAttribute("stroke-dasharray", String(len)); circ.setAttribute("stroke-dashoffset", String(len));
      svg.appendChild(circ);
      var lbl = el("span", null, "Hold 800ms to Reset");
      btn.appendChild(svg); btn.appendChild(lbl); s.stage.appendChild(btn);
      var raf = 0, start = 0;
      function dn() {
        start = performance.now(); lbl.textContent = "Keep holding...";
        function tick(now) {
          var p = Math.min(1, (now - start) / 800);
          circ.setAttribute("stroke-dashoffset", String(len * (1 - p)));
          if (p >= 1) { lbl.textContent = "Confirmed & Reset ✓"; return; }
          raf = requestAnimationFrame(tick);
        }
        raf = requestAnimationFrame(tick);
      }
      function cancel() {
        cancelAnimationFrame(raf);
        if (lbl.textContent === "Keep holding...") {
          circ.setAttribute("stroke-dashoffset", String(len));
          lbl.textContent = "Hold 800ms to Reset";
        }
      }
      btn.addEventListener("pointerdown", dn); btn.addEventListener("pointerup", cancel);
      btn.addEventListener("pointerleave", cancel); btn.addEventListener("pointercancel", cancel);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      return s.destroy;
    },

    "swipe-actions": function (c) {
      var s = makeShell(c, false);
      var wrap = el("div", { style: "position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--border-subtle)" });
      var bg = el("div", { style: "position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center;padding:0 16px;font-weight:800;font-size:12px;color:#fff;background:linear-gradient(90deg,#10b981 50%,#ef4444 50%)" });
      bg.appendChild(el("span", null, "✓ ARCHIVE")); bg.appendChild(el("span", null, "DELETE ✕"));
      var fg = el("div", { style: "position:relative;z-index:2;padding:16px;background:var(--bg-surface);touch-action:pan-y;cursor:grab;transition:transform .2s ease;display:flex;justify-content:space-between;align-items:center" });
      fg.appendChild(el("strong", { style: "font-size:13px" }, "← Kéo ngang dòng này →"));
      var st = el("span", { class: "demo-status" }, "Inbox");
      fg.appendChild(st);
      wrap.appendChild(bg); wrap.appendChild(fg); s.stage.appendChild(wrap);
      var drag = false, sx = 0, dx = 0;
      function dn(e) { drag = true; sx = e.clientX; fg.style.transition = "none"; fg.setPointerCapture(e.pointerId); }
      function mv(e) { if (!drag) return; dx = Math.max(-130, Math.min(130, e.clientX - sx)); fg.style.transform = "translate3d(" + dx + "px,0,0)"; }
      function up() {
        if (!drag) return; drag = false; fg.style.transition = "transform .22s ease";
        if (dx > 75) st.textContent = "Archived ✓";
        else if (dx < -75) st.textContent = "Deleted ✕";
        dx = 0; fg.style.transform = "translate3d(0,0,0)";
      }
      fg.addEventListener("pointerdown", dn); fg.addEventListener("pointermove", mv); fg.addEventListener("pointerup", up);
      s.onCleanup(function () { fg.removeEventListener("pointerdown", dn); fg.removeEventListener("pointermove", mv); fg.removeEventListener("pointerup", up); });
      var g = el("div", { class: "demo-ctrl-group" });
      addBtn(g, "Archive", function () { st.textContent = "Archived ✓"; });
      addBtn(g, "Delete", function () { st.textContent = "Deleted ✕"; });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "rubber-banding": function (c) {
      var s = makeShell(c, false);
      var frame = el("div", { style: "height:200px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-surface);overflow:hidden;padding:10px" });
      var list = el("div", { style: "display:grid;gap:6px;cursor:grab;user-select:none;transition:transform .35s cubic-bezier(0.22,1,0.36,1)" });
      for (var i = 1; i <= 4; i++) list.appendChild(el("div", { style: "padding:10px;border-radius:8px;background:var(--bg-slide);border:1px solid var(--border-subtle);font-size:12px;font-weight:600" }, "Edge Item #" + i));
      frame.appendChild(list); s.stage.appendChild(frame);
      var drag = false, sy = 0;
      function dn(e) { drag = true; sy = e.clientY; list.style.transition = "none"; list.setPointerCapture(e.pointerId); }
      function mv(e) {
        if (!drag) return;
        var raw = e.clientY - sy;
        var sign = raw < 0 ? -1 : 1;
        var abs = Math.abs(raw);
        var damped = (abs * 0.45 * 85) / (85 + abs * 0.45);
        list.style.transform = "translate3d(0," + (sign * damped) + "px,0)";
      }
      function up() { drag = false; list.style.transition = "transform .38s cubic-bezier(0.22,1,0.36,1)"; list.style.transform = "translate3d(0,0,0)"; }
      list.addEventListener("pointerdown", dn); list.addEventListener("pointermove", mv); list.addEventListener("pointerup", up);
      s.onCleanup(function () { list.removeEventListener("pointerdown", dn); list.removeEventListener("pointermove", mv); list.removeEventListener("pointerup", up); });
      s.controls.appendChild(el("span", { class: "demo-status" }, "Kéo lên/xuống vượt biên rồi thả tay để thấy lực cản dây chun"));
      return s.destroy;
    },

    "coyote-time": function (c) {
      var s = makeShell(c, true);
      var coyoteMs = 140;
      var stage = el("div", { style: "position:relative;height:180px;border-radius:10px;background:#0b1120;overflow:hidden" });
      var ledge = el("div", { style: "position:absolute;left:0;bottom:28px;width:58%;height:14px;background:#10b981;border-radius:0 6px 0 0" });
      var player = el("div", { style: "position:absolute;left:24px;bottom:42px;width:22px;height:22px;border-radius:6px;background:#f59e0b" });
      var msg = el("div", { style: "position:absolute;top:12px;left:12px;font-size:12px;color:#94a3b8" }, "Bấm Run & Jump để thử nhảy sát mép vực!");
      stage.appendChild(ledge); stage.appendChild(player); stage.appendChild(msg);
      s.stage.appendChild(stage);
      var x = 24, y = 42, vy = 0, running = false, leftLedgeAt = 0, raf = 0;
      function reset() { x = 24; y = 42; vy = 0; running = false; leftLedgeAt = 0; player.style.left = x + "px"; player.style.bottom = y + "px"; }
      function tick() {
        if (running) {
          x += 2.6;
          var onLedge = x <= stage.clientWidth * 0.58;
          if (!onLedge && !leftLedgeAt) leftLedgeAt = performance.now();
          if (!onLedge || vy > 0) { vy -= 0.45; y += vy; }
          if (y < -30) { running = false; msg.textContent = "Rơi hụt! Bấm Reset & thử lại."; }
          if (x > stage.clientWidth - 30) { running = false; msg.textContent = "Nhảy qua vực thành công ✓"; }
          player.style.left = x + "px"; player.style.bottom = y + "px";
        }
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
      s.onCleanup(function () { cancelAnimationFrame(raf); });
      var g = el("div", { class: "demo-ctrl-group" });
      var cBtn = addBtn(g, "Coyote: 140ms", function () { coyoteMs = coyoteMs ? 0 : 140; cBtn.textContent = coyoteMs ? "Coyote: 140ms" : "Strict: 0ms"; cBtn.classList.toggle("is-active", coyoteMs > 0); }, true);
      addBtn(g, "1. Run", function () { reset(); running = true; msg.textContent = "Đang chạy tới mép..."; });
      addBtn(g, "2. JUMP!", function () {
        var onLedge = x <= stage.clientWidth * 0.58;
        var withinGrace = leftLedgeAt && (performance.now() - leftLedgeAt <= coyoteMs);
        if (onLedge || withinGrace) { vy = 7.5; msg.textContent = withinGrace ? "Coyote Jump Saved! ✓" : "Normal Jump ✓"; }
        else msg.textContent = "Quá trễ (hết cửa sổ " + coyoteMs + "ms)!";
      });
      s.controls.appendChild(g);
      return s.destroy;
    },

    "optimistic-ui": function (c) {
      var s = makeShell(c, false);
      var count = 128, liked = false, failNext = false;
      var card = el("div", { style: "margin:auto;padding:18px 24px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--border-subtle);display:flex;align-items:center;gap:14px" });
      var btn = el("button", { type: "button", class: "demo-btn", style: "font-size:15px;padding:8px 16px" }, "♡ 128");
      var status = el("span", { class: "demo-status" }, "0ms local feedback");
      card.appendChild(btn); card.appendChild(status); s.stage.appendChild(card);
      btn.addEventListener("click", function () {
        var prevLiked = liked, prevCount = count;
        liked = !liked; count += liked ? 1 : -1;
        btn.textContent = (liked ? "♥ " : "♡ ") + count;
        btn.classList.toggle("is-active", liked);
        status.textContent = "Updated in 0ms · Syncing...";
        setTimeout(function () {
          if (failNext) {
            liked = prevLiked; count = prevCount;
            btn.textContent = (liked ? "♥ " : "♡ ") + count;
            btn.classList.toggle("is-active", liked);
            status.textContent = "Server 500 → Rolled back!";
          } else {
            status.textContent = "Synced with server ✓";
          }
        }, 700);
      });
      var fBtn = addBtn(s.controls, "Simulate Error: OFF", function () {
        failNext = !failNext;
        fBtn.textContent = failNext ? "Simulate Error: ON" : "Simulate Error: OFF";
        fBtn.classList.toggle("is-active", failNext);
      });
      return s.destroy;
    },

    "perceived-latency": function (c) {
      var s = makeShell(c, false);
      var row = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:12px" });
      var left = el("div", { style: "height:155px;padding:14px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);display:grid;place-items:center;text-align:center" }, "Blank + Spinner");
      var right = el("div", { style: "height:155px;padding:14px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:8px;justify-content:center" }, "Skeleton Shimmer");
      row.appendChild(left); row.appendChild(right); s.stage.appendChild(row);
      var timer = 0;
      function run() {
        clearTimeout(timer);
        left.textContent = "⏳ Loading...";
        right.innerHTML = "";
        right.appendChild(el("div", { class: "d-skeleton-shimmer", style: "height:18px;width:65%" }));
        right.appendChild(el("div", { class: "d-skeleton-shimmer", style: "height:12px;width:95%" }));
        right.appendChild(el("div", { class: "d-skeleton-shimmer", style: "height:12px;width:82%" }));
        timer = setTimeout(function () {
          left.textContent = "Done (1.4s)";
          right.innerHTML = "";
          right.appendChild(el("strong", null, "Profile Loaded ✓"));
          right.appendChild(el("span", { style: "font-size:11.5px;color:var(--text-secondary)" }, "Layout khớp 100%, cảm giác nhanh hơn hẳn."));
        }, 1400);
      }
      s.onCleanup(function () { clearTimeout(timer); });
      addBtn(s.controls, "Run 1.4s Simulated Load", run, true);
      return s.destroy;
    }
  };

  window.VibeDeck.DEMO_REGISTRY = REGISTRY;
  window.VibeDeck.mountDemo = function (termId, containerEl) {
    containerEl.innerHTML = "";
    var fn = REGISTRY[termId];
    if (!fn) return function () {};
    return fn(containerEl);
  };
})();
