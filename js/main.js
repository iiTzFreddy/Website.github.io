/* ==========================================================================
   UF in Singapore — ePortfolio
   Shared behaviour for every page. Everything here is a progressive
   enhancement: the site is fully readable with JavaScript disabled.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Mobile navigation toggle
     ------------------------------------------------------------------ */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });

    // Close the menu when a link is tapped
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });

    // Reset state if the viewport grows past the mobile breakpoint
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }

  /* ------------------------------------------------------------------
     Fade sections in as they scroll into view
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    // Sections are visible by default in CSS. Only opt into the hidden
    // starting state if we can reliably animate them back in — that way a
    // failure here can never leave content invisible.
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("js-reveal");

    function showAll() {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    // Safety net: whatever happens, nothing stays hidden for long.
    var failsafe = setTimeout(showAll, 4000);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // threshold 0 — reveal as soon as any part of the section enters view,
      // so tall sections and fast scrolling can't skip one.
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });

    // Printing or searching the page must never capture a blank section.
    window.addEventListener("beforeprint", function () {
      clearTimeout(failsafe);
      showAll();
    });
  }

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------
     Placeholder helper (development aid)

     Counts unfilled <span class="ph"> markers and logs the total, so you
     can tell at a glance how much of a page still needs real content.
     Press Shift + P to hide/show the yellow highlighting.
     ------------------------------------------------------------------ */
  function initPlaceholders() {
    var count = document.querySelectorAll(".ph").length;
    if (count) {
      console.log(
        "[ePortfolio] " +
          count +
          " placeholder(s) left on this page. Press Shift+P to toggle highlighting."
      );
    }

    document.addEventListener("keydown", function (e) {
      if (e.shiftKey && (e.key === "P" || e.key === "p")) {
        var tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        document.body.classList.toggle("hide-placeholders");
      }
    });
  }

  /* ------------------------------------------------------------------
     Print button (resume page)
     ------------------------------------------------------------------ */
  function initPrint() {
    document.querySelectorAll("[data-print]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        window.print();
      });
    });
  }

  function init() {
    initNav();
    initReveal();
    initYear();
    initPlaceholders();
    initPrint();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
