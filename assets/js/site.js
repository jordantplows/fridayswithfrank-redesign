/* Fridays With Frank — interactions */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* sticky header state */
  var header = document.getElementById("site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile menu */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }
  toggle.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 960 && !menu.hidden) setMenu(false); });

  /* active nav link */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* click-to-load YouTube embed */
  var player = document.querySelector("[data-player]");
  if (player) {
    player.querySelector(".player__poster").addEventListener("click", function () {
      var id = player.getAttribute("data-video");
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      f.title = "Spoiled Diplomat Thinks He Is Above The Law — Frank Sloup on YouTube";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      player.innerHTML = "";
      player.appendChild(f);
    });
  }

  /* shop filters + show more */
  var cards = Array.prototype.slice.call(document.querySelectorAll("#product-grid .card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var moreBtn = document.querySelector("[data-show-more]");
  var status = document.querySelector("[data-filter-status]");
  var current = "all";
  var expanded = false;

  function matches(card, f) { return f === "all" || card.getAttribute("data-cat") === f; }

  function updateCounts() {
    chips.forEach(function (c) {
      var f = c.getAttribute("data-filter");
      var n = cards.filter(function (card) { return matches(card, f); }).length;
      var el = c.querySelector("[data-count]");
      if (el) el.textContent = n;
    });
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = matches(card, current);
      if (ok && current === "all" && !expanded && card.hasAttribute("data-extra")) ok = false;
      card.hidden = !ok;
      if (ok) shown++;
    });
    var extras = cards.filter(function (c) { return c.hasAttribute("data-extra"); }).length;
    if (current !== "all" || expanded || !extras) {
      moreBtn.hidden = true;
    } else {
      moreBtn.hidden = false;
      moreBtn.textContent = "Show " + extras + " more from the store";
    }
    moreBtn.setAttribute("aria-expanded", String(expanded));
    if (status) status.textContent = shown + (shown === 1 ? " product" : " products") + " shown";
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      current = c.getAttribute("data-filter");
      chips.forEach(function (o) {
        var on = o === c;
        o.classList.toggle("is-active", on);
        o.setAttribute("aria-pressed", String(on));
      });
      apply();
    });
  });
  moreBtn.addEventListener("click", function () { expanded = true; apply(); });
  updateCounts();
  apply();
})();
