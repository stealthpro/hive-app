(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("has-js");

  var RELEASES = "https://github.com/stealthpro/hive-app/releases";
  var ASSET_BASE = "https://github.com/stealthpro/hive-app/releases/latest/download/";
  var version = "0.1.0";

  var assets = {
    macos: {
      file: "Hive-macos-aarch64.zip",
      label: "Download for macOS",
      arch: "Apple Silicon",
      icon: "#i-apple",
    },
    "macos-x86_64": {
      file: "Hive-macos-x86_64.zip",
      label: "Download for macOS",
      arch: "Intel · x86_64",
      icon: "#i-apple",
    },
    linux: {
      file: "Hive-linux-x86_64.AppImage",
      label: "Download for Linux",
      arch: "x86_64 · AppImage",
      icon: "#i-linux",
    },
    "linux-arm64": {
      file: "Hive-linux-aarch64.AppImage",
      label: "Download for Linux",
      arch: "arm64 · AppImage",
      icon: "#i-linux",
    },
    "linux-arm64-deb": {
      file: "Hive-linux-aarch64.deb",
      label: "Download for Linux",
      arch: "arm64 · .deb",
      icon: "#i-linux",
    },
  };

  function setVersion(tag) {
    if (!/^\d+\.\d+\.\d+$/.test(tag)) return;
    version = tag;
    document.querySelectorAll("[data-version]").forEach(function (node) {
      node.textContent = tag;
    });
    var current = detected();
    if (current) applyPlatform(current);
  }

  if (typeof fetch === "function") {
    fetch("https://api.github.com/repos/stealthpro/hive-app/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (release) {
        var tag = String((release && release.tag_name) || "").replace(/^v/, "");
        setVersion(tag);
      })
      .catch(function () {
        /* Keep the static fallback version. */
      });
  }

  function detected() {
    var ua = navigator.userAgent || "";
    if (/Windows/i.test(ua)) return "windows";
    if (/Linux|X11/i.test(ua) && !/Android/i.test(ua)) {
      return /aarch64|arm64|armv8/i.test(ua) ? "linux-arm64" : "linux";
    }
    return "macos";
  }

  function applyPlatform(platform) {
    var selected = assets[platform];
    var note = selected ? selected.arch : "No Windows build yet";
    var label = selected ? selected.label : "View all builds";
    var href = selected ? ASSET_BASE + selected.file : RELEASES;

    document.querySelectorAll("[data-download]").forEach(function (link) {
      link.setAttribute("href", href);
      var labelNode = link.querySelector("[data-download-label]");
      if (labelNode) {
        labelNode.textContent = link.closest(".download-split-sm")
          ? "Download"
          : label;
      }
      var archNode = link.querySelector("[data-download-arch]");
      if (archNode) archNode.textContent = note + " · v" + version;
      var icon = link.querySelector("[data-download-icon]");
      if (icon && selected) icon.setAttribute("href", selected.icon);
    });

    var currentAsset = platform;
    document.querySelectorAll("[data-download-more] [data-asset]").forEach(function (item) {
      var current = item.getAttribute("data-asset") === currentAsset;
      item.classList.toggle("is-current", current);
      if (current) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
  }

  var initial = detected();
  applyPlatform(initial);

  // Chrome exposes the CPU architecture; Safari reports Intel on every Mac.
  if (
    initial === "macos" &&
    navigator.userAgentData &&
    typeof navigator.userAgentData.getHighEntropyValues === "function"
  ) {
    navigator.userAgentData
      .getHighEntropyValues(["architecture"])
      .then(function (values) {
        if (values && values.architecture === "x86") applyPlatform("macos-x86_64");
      })
      .catch(function () {});
  }

  /* Download menus ---------------------------------------------------- */

  var menus = document.querySelectorAll("[data-download-more]");

  function closeMenus(except) {
    Array.prototype.forEach.call(menus, function (details) {
      if (details !== except) details.open = false;
    });
  }

  Array.prototype.forEach.call(menus, function (details) {
    var summary = details.querySelector("summary");
    var split = details.closest("[data-download-split]");
    details.addEventListener("toggle", function () {
      if (split) split.classList.toggle("menu-open", details.open);
      if (details.open) closeMenus(details);
    });
    details.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      details.open = false;
      if (summary) summary.focus();
    });
    details.addEventListener("focusout", function (event) {
      if (!details.contains(event.relatedTarget)) details.open = false;
    });
    details.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        details.open = false;
      });
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-download-more]")) closeMenus();
  });

  /* Header, mobile nav, active section -------------------------------- */

  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMobileNav();
      } else {
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", "Close menu");
        mobileNav.hidden = false;
      }
    });
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMobileNav();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMobileNav();
    });
  }

  document.querySelectorAll("[data-scroll-install]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById("install");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  var navLinks = {};
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    navLinks[link.getAttribute("data-nav")] = link;
  });
  var sections = Object.keys(navLinks)
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    Object.keys(navLinks).forEach(function (key) {
      var active = key === id;
      navLinks[key].classList.toggle("active", active);
      if (active) navLinks[key].setAttribute("aria-current", "true");
      else navLinks[key].removeAttribute("aria-current");
    });
  }

  function updateActiveSection() {
    var mark = window.scrollY + (header ? header.offsetHeight : 0) + 150;
    var active = null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top + window.scrollY <= mark) {
        active = section.id;
      }
    });
    if (active) setActive(active);
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  } else {
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();
  }
})();
