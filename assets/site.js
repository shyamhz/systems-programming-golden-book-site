// Static docs behaviour: sidebar (mobile/desktop), collapsible TOC groups,
// theme toggle, client search over search-index.json. No frameworks.
(function () {
  "use strict";

  var COLLAPSED_KEY = "gb-collapsed-parts";
  var THEME_KEY = "gb-theme";

  function storageGet(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  function setThemeLabel() {
    if (!themeBtn) return;
    var dark = document.documentElement.dataset.theme === "dark";
    themeBtn.textContent = dark ? "☀ Light" : "☾ Dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  if (themeBtn) {
    setThemeLabel();
    themeBtn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      storageSet(THEME_KEY, next);
      setThemeLabel();
    });
  }

  /* ---------- Sidebar toggle ---------- */
  var sidebarToggle = document.getElementById("sidebar-toggle");
  function isMobile() { return window.matchMedia("(max-width: 900px)").matches; }
  function syncSidebarButton() {
    if (!sidebarToggle) return;
    var open = isMobile()
      ? document.body.classList.contains("sidebar-open")
      : !document.body.classList.contains("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (sidebarToggle) {
    syncSidebarButton();
    sidebarToggle.addEventListener("click", function () {
      if (isMobile()) {
        document.body.classList.toggle("sidebar-open");
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
      syncSidebarButton();
    });
    window.addEventListener("resize", syncSidebarButton);
    // Close the mobile drawer after choosing a chapter.
    document.querySelectorAll(".toc a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (isMobile()) {
          document.body.classList.remove("sidebar-open");
          syncSidebarButton();
        }
      });
    });
  }

  /* ---------- Collapsible TOC part groups ---------- */
  var groups = Array.prototype.slice.call(document.querySelectorAll(".toc-group"));
  function storedCollapsed() {
    try {
      var raw = storageGet(COLLAPSED_KEY, "[]");
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function applyGroup(group, collapsed) {
    group.classList.toggle("collapsed", collapsed);
    var btn = group.querySelector(".toc-toggle");
    if (btn) btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }
  function persistGroups() {
    var labels = groups
      .filter(function (g) { return g.classList.contains("collapsed"); })
      .map(function (g) { return g.getAttribute("data-part") || ""; })
      .filter(Boolean);
    storageSet(COLLAPSED_KEY, JSON.stringify(labels));
  }
  if (groups.length) {
    var collapsedSet = storedCollapsed();
    groups.forEach(function (group) {
      var label = group.getAttribute("data-part") || "";
      var isCurrent = group.classList.contains("has-active");
      // The part containing the current chapter always starts open.
      applyGroup(group, !isCurrent && collapsedSet.indexOf(label) !== -1);
      var btn = group.querySelector(".toc-toggle");
      if (btn) {
        btn.addEventListener("click", function () {
          applyGroup(group, !group.classList.contains("collapsed"));
          persistGroups();
        });
      }
    });
    var expandBtn = document.getElementById("toc-expand-all");
    var collapseBtn = document.getElementById("toc-collapse-all");
    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        groups.forEach(function (g) { applyGroup(g, false); });
        persistGroups();
      });
    }
    if (collapseBtn) {
      collapseBtn.addEventListener("click", function () {
        groups.forEach(function (g) {
          // Keep the current chapter's part open.
          applyGroup(g, !g.classList.contains("has-active"));
        });
        persistGroups();
      });
    }
    var active = document.querySelector(".toc a.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  /* ---------- TOC: jump to current + chapter filter ---------- */
  var currentBtn = document.getElementById("toc-current");
  if (currentBtn) {
    currentBtn.addEventListener("click", function () {
      var a = document.querySelector(".toc a.active");
      if (!a) return;
      var g = a.closest(".toc-group");
      if (g) { applyGroup(g, false); persistGroups(); }
      a.scrollIntoView({ block: "center" });
    });
  }
  var filterInput = document.getElementById("toc-filter");
  var noResults = document.getElementById("toc-noresults");
  var sidebarEl = document.getElementById("sidebar");
  function applyTocFilter() {
    if (!filterInput) return;
    var q = filterInput.value.trim().toLowerCase();
    var anyVisible = false;
    groups.forEach(function (g) {
      var label = (g.getAttribute("data-part") || "").toLowerCase();
      var gHit = !!q && label.indexOf(q) !== -1;
      var any = false;
      g.querySelectorAll(".toc-items li").forEach(function (li) {
        var hit = !q || gHit || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !hit;
        if (hit) any = true;
      });
      g.hidden = !!q && !any;
      if (!g.hidden) anyVisible = true;
    });
    var preface = document.querySelector(".toc-preface");
    if (preface) {
      preface.querySelectorAll("a").forEach(function (a) {
        var hit = !q || a.textContent.toLowerCase().indexOf(q) !== -1;
        a.hidden = !hit;
        if (hit) anyVisible = true;
      });
    }
    if (sidebarEl) sidebarEl.classList.toggle("toc-filtering", !!q);
    if (noResults) noResults.hidden = !q || anyVisible;
  }
  if (filterInput) {
    filterInput.addEventListener("input", applyTocFilter);
    filterInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { filterInput.value = ""; applyTocFilter(); }
    });
  }

  /* ---------- Client search ---------- */
  var searchInput = document.getElementById("site-search");
  var resultsBox = document.getElementById("search-results");
  var searchIndex = null;
  var searchLoading = null;

  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (!searchLoading) {
      searchLoading = fetch("search-index.json")
        .then(function (r) { return r.json(); })
        .then(function (data) { searchIndex = data; return data; })
        .catch(function () { searchIndex = []; return searchIndex; });
    }
    return searchLoading;
  }

  function snippetFor(text, terms) {
    var lower = text.toLowerCase();
    var best = -1;
    terms.forEach(function (t) {
      var i = lower.indexOf(t);
      if (i !== -1 && (best === -1 || i < best)) best = i;
    });
    if (best === -1) return text.slice(0, 160);
    var start = Math.max(0, best - 60);
    var end = Math.min(text.length, best + 120);
    return (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
  }

  function runSearch(query) {
    if (!resultsBox || !searchIndex) return;
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { resultsBox.hidden = true; resultsBox.innerHTML = ""; return; }
    var scored = [];
    searchIndex.forEach(function (entry) {
      var title = (entry.t || "").toLowerCase();
      var heads = (entry.h || []).join(" ").toLowerCase();
      var body = (entry.x || "").toLowerCase();
      var score = 0;
      terms.forEach(function (term) {
        if (title.indexOf(term) !== -1) score += 12;
        if (heads.indexOf(term) !== -1) score += 5;
        var idx = 0, count = 0;
        while (count < 8) {
          var found = body.indexOf(term, idx);
          if (found === -1) break;
          count++; idx = found + term.length;
        }
        score += count;
      });
      if (score > 0) scored.push({ entry: entry, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    resultsBox.innerHTML = "";
    if (!scored.length) {
      var empty = document.createElement("span");
      empty.className = "sr-empty";
      empty.textContent = "No results for “" + query + "”.";
      resultsBox.appendChild(empty);
    } else {
      scored.slice(0, 14).forEach(function (r) {
        var a = document.createElement("a");
        a.href = r.entry.u;
        var t = document.createElement("span");
        t.className = "sr-title";
        t.textContent = r.entry.t;
        var s = document.createElement("span");
        s.className = "sr-snippet";
        s.textContent = snippetFor(r.entry.x || "", terms);
        a.appendChild(t); a.appendChild(s);
        resultsBox.appendChild(a);
      });
    }
    resultsBox.hidden = false;
  }

  if (searchInput && resultsBox) {
    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim();
      if (!q) { resultsBox.hidden = true; resultsBox.innerHTML = ""; return; }
      loadIndex().then(function () { runSearch(q); });
    });
    searchInput.addEventListener("focus", function () { loadIndex(); });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = resultsBox.querySelector("a");
        if (first) window.location.href = first.href;
      } else if (e.key === "Escape") {
        resultsBox.hidden = true;
        searchInput.blur();
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".searchbox")) resultsBox.hidden = true;
    });
    // "/" or Ctrl/Cmd-K focuses search (when not already typing somewhere).
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      var typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if (!typing && e.key === "/") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }
})();
