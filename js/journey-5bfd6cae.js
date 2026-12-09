// Journey layer: wrap H2 sections into stops, progress HUD, read marking.
// Defensive: no-ops when expected mdBook structures are missing (404 etc.).
(function () {
  "use strict";

  var KINDS = [
    ["checkpoint", "🏁 Checkpoint", /\bcheckpoint\b/],
    ["pitfalls", "⚠️ Pitfalls", /pitfall/],
    ["break", "💥 Break it", /\bbreak\b/],
    ["experiment", "🧪 Experiment", /experiment/],
    ["handtrace", "✍️ Hand-trace", /hand[\s-]?trace/],
    ["production", "🏭 Production", /production|dossier/],
    ["progress", "✅ Your progress", /\bprogress\b/],
    ["essence", "💡 The big idea", /essence|big idea|one line|in one line/],
    ["cards", "🃏 Cards", /function cards|pattern cards|\bcards\b/],
    ["platform", "🌍 Platforms", /platform|windows twin|twin in depth|error & edge|error and edge/],
    ["prep", "🧭 Before you start", /prerequisite|new words|bridge/]
  ];
  var DEFAULT_KIND = ["stop", "📍 Stop", null];

  function classify(headingText) {
    var t = headingText.toLowerCase();
    for (var i = 0; i < KINDS.length; i++) {
      if (KINDS[i][2] && KINDS[i][2].test(t)) return KINDS[i];
    }
    return DEFAULT_KIND;
  }

  function wrapStops(main) {
    var headings = Array.prototype.slice.call(main.querySelectorAll(":scope > h2"));
    if (!headings.length) return [];
    var sections = [];
    headings.forEach(function (h2, idx) {
      var kind = classify(h2.textContent || "");
      var section = document.createElement("section");
      section.className = "journey-stop";
      section.setAttribute("data-kind", kind[0]);
      section.setAttribute("data-stop", String(idx + 1));
      var badge = document.createElement("span");
      badge.className = "journey-badge";
      badge.textContent = "Stop " + (idx + 1) + "/" + headings.length + " · " + kind[1];
      if (h2.firstChild) h2.insertBefore(badge, h2.firstChild);
      else h2.appendChild(badge);
      main.insertBefore(section, h2);
      section.appendChild(h2);
      var node = section.nextSibling;
      while (node && !(node.nodeType === 1 && node.tagName === "H2")) {
        var next = node.nextSibling;
        section.appendChild(node);
        node = next;
      }
      sections.push(section);
    });
    // Stage/Step H3 markers inside stops and preamble
    main.querySelectorAll("h3").forEach(function (h3) {
      var t = h3.textContent || "";
      var m = t.match(/\b(?:Stage|Step|Phase)\s+(\d+)\b/i);
      if (m) {
        h3.classList.add("stage-stop");
        var b = document.createElement("span");
        b.className = "stage-badge";
        b.textContent = "▶ " + m[1];
        if (h3.firstChild) h3.insertBefore(b, h3.firstChild);
      }
    });
    return sections;
  }

  function init() {
    var main = document.querySelector("main");
    if (!main) return;
    var path = location.pathname || "";
    var isCover = /preface\.html$/.test(path) || /\/$/.test(path);
    if (isCover) document.body.classList.add("gb-cover");

    var sections = wrapStops(main);

    // Reading progress bar + HUD
    var bar = document.createElement("div");
    bar.id = "journey-progress";
    document.body.appendChild(bar);
    var hud = document.createElement("div");
    hud.id = "journey-hud";
    hud.textContent = isCover ? "🗺️ Book Cover" : "🧭 Journey";
    document.body.appendChild(hud);

    var key = "gb-progress:" + path;
    var best = 0;
    try { best = parseInt(localStorage.getItem(key) || "0", 10) || 0; } catch (e) { best = 0; }
    if (best > 0 && !isCover) hud.textContent = "🧭 " + best + "% read last time";

    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      pct = Math.max(0, Math.min(100, pct));
      bar.style.width = pct + "%";
      if (pct > best) {
        best = pct;
        try { localStorage.setItem(key, String(best)); } catch (e) {}
        if (!isCover) hud.textContent = "🧭 Stop-by-stop · " + best + "% read";
      }
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();

    // Mark stops as read when their heading passes the top of the viewport
    if ("IntersectionObserver" in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) en.target.classList.add("is-read");
        });
      }, { rootMargin: "-10% 0px -70% 0px" });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
