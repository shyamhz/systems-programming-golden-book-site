(function () {
  "use strict";

  // Left-sidebar navigation enhancement.
  //
  // mdBook renders the SUMMARY flat in #mdbook-sidebar: Preface, then a
  // "Part N" separator followed by that part's chapter links, before
  // "Appendices". With 170 chapters that flat list is hard to scan, so
  // this groups each part's links behind a small caret toggle on the
  // part heading. Collapsed parts persist in localStorage and the part
  // containing the current chapter is always left open.
  //
  // The sidebar TOC is injected by mdBook's toc.js into
  // <mdbook-sidebar-scrollbox>, so enhance when it appears and fall
  // back to a MutationObserver if it has not landed yet. Everything is
  // defensive: any missing markup quietly leaves the stock sidebar.

  var STORAGE_KEY = "gb-collapsed-parts";

  function storedCollapsed() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCollapsed(labels) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(labels));
    } catch (e) { /* storage unavailable: state lasts this page only */ }
  }

  function enhanceSidebar() {
    var scrollbox =
      document.querySelector("#mdbook-sidebar .sidebar-scrollbox") ||
      document.querySelector("mdbook-sidebar-scrollbox") ||
      document.getElementById("mdbook-sidebar");
    if (!scrollbox || scrollbox.dataset.gbEnhanced === "1") return false;

    var ol = scrollbox.querySelector("ol.chapter");
    if (!ol) return false;
    scrollbox.dataset.gbEnhanced = "1";

    // Split the flat list into part groups.
    var groups = [];
    var current = null;
    Array.prototype.forEach.call(ol.children, function (item) {
      var partTitle = item.querySelector("li.part-title") ||
        (item.classList.contains("part-title") ? item : null);
      if (partTitle) {
        current = {
          label: partTitle.textContent.trim(),
          titleEl: partTitle,
          items: [],
          button: null,
          collapsed: false
        };
        groups.push(current);
      } else if (current) {
        current.items.push(item);
      }
      // Items before the first part heading (the Preface) stay visible.
    });
    if (!groups.length) return true;

    // Which group holds the current page? It must stay open.
    var currentFile = (location.pathname.split("/").pop() || "index.html");
    var currentGroup = null;
    groups.forEach(function (group) {
      group.items.forEach(function (item) {
        var link = item.querySelector("a");
        if (!link) return;
        var href = link.getAttribute("href") || "";
        var file = href.split("/").pop().split("#")[0];
        if (file === currentFile) {
          currentGroup = group;
          item.classList.add("gb-current");
        }
      });
    });

    var collapsed = storedCollapsed();

    function applyGroup(group, isCollapsed) {
      group.collapsed = isCollapsed;
      group.items.forEach(function (item) {
        item.classList.toggle("gb-hidden-item", isCollapsed);
      });
      if (group.button) {
        group.button.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
        group.button.setAttribute("aria-label",
          (isCollapsed ? "Expand " : "Collapse ") + group.label);
        group.button.title = (isCollapsed ? "Expand " : "Collapse ") + group.label;
      }
      group.titleEl.classList.toggle("gb-collapsed", isCollapsed);
    }

    function persist() {
      saveCollapsed(groups.filter(function (g) { return g.collapsed; })
        .map(function (g) { return g.label; }));
    }

    groups.forEach(function (group, gi) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "gb-part-toggle";
      button.dataset.part = group.label;
      var ids = group.items.map(function (item, ii) {
        var id = "gb-part-" + gi + "-item-" + ii;
        item.id = id;
        return id;
      });
      button.setAttribute("aria-controls", ids.join(" "));
      group.button = button;
      group.titleEl.insertBefore(button, group.titleEl.firstChild);
      button.addEventListener("click", function () {
        applyGroup(group, !group.collapsed);
        persist();
      });
      var startCollapsed = collapsed.indexOf(group.label) !== -1 && group !== currentGroup;
      applyGroup(group, startCollapsed);
    });

    // Quiet Expand all / Collapse all controls at the top of the sidebar.
    var controls = document.createElement("div");
    controls.className = "gb-sidebar-controls";
    var expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.textContent = "Expand all";
    expandBtn.addEventListener("click", function () {
      groups.forEach(function (group) { applyGroup(group, false); });
      persist();
    });
    var collapseBtn = document.createElement("button");
    collapseBtn.type = "button";
    collapseBtn.textContent = "Collapse all";
    collapseBtn.addEventListener("click", function () {
      groups.forEach(function (group) { applyGroup(group, group !== currentGroup); });
      persist();
    });
    controls.appendChild(expandBtn);
    controls.appendChild(collapseBtn);
    scrollbox.insertBefore(controls, ol);

    return true;
  }

  function boot() {
    if (enhanceSidebar()) return;
    var target = document.getElementById("mdbook-sidebar");
    if (!target || !("MutationObserver" in window)) return;
    var observer = new MutationObserver(function () {
      if (enhanceSidebar()) observer.disconnect();
    });
    observer.observe(target, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); }, 5000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
