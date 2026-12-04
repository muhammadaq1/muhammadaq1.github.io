/* Analytics: Cloudflare Web Analytics is ON via a static beacon tag in every page head (build.py). Leave CF_BEACON_TOKEN empty to avoid double counting.
   TODO(Maq): Recommended: Cloudflare Web Analytics (free, no cookies, no consent banner needed). Paste the token from the Cloudflare dashboard.
   Alternative: GA4 measurement ID "G-XXXXXXXXXX" (sets cookies; EU/UK visitors then need a consent banner). Never put secrets here: these IDs are public by design. */
(function () {
  var CF_BEACON_TOKEN = "";   // e.g. "0123456789abcdef0123456789abcdef"
  var GA4_ID = "";            // e.g. "G-XXXXXXXXXX"
  if (location.hostname !== "muhammadaq.com") return;
  if (CF_BEACON_TOKEN) {
    var s = document.createElement("script"); s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_BEACON_TOKEN }));
    document.head.appendChild(s);
  } else if (GA4_ID) {
    var g = document.createElement("script"); g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", GA4_ID);
  }
})();

(function () {
  var nav = document.querySelector(".site-nav");
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("nav-menu");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (!btn || !menu) return;
  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("open", open);
  }
  btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
})();

(function () {
  var root = document.querySelector(".reviews-slider");
  if (!root) return;
  var viewport = root.querySelector(".reviews-viewport");
  var slides = Array.prototype.slice.call(root.querySelectorAll(".reviews-slide"));
  var prevBtn = root.querySelector(".reviews-prev");
  var nextBtn = root.querySelector(".reviews-next");
  var dots = Array.prototype.slice.call(root.querySelectorAll(".reviews-dots button"));
  var live = root.querySelector("[aria-live]");
  var reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var twoUpMq = window.matchMedia("(min-width: 960px)");
  var index = 0;
  var timer = null;
  var paused = false;
  var scrolling = false;
  var INTERVAL = 7000;

  function reduceMotion() { return reduceMq.matches; }
  function visibleCount() { return twoUpMq.matches ? 2 : 1; }
  function maxIndex() { return Math.max(0, slides.length - visibleCount()); }
  function step() { return visibleCount(); }
  function slideLeft(i) { return slides[i].offsetLeft - slides[0].offsetLeft; }

  function announce() {
    if (!live) return;
    var last = Math.min(index + visibleCount(), slides.length);
    if (last - index > 1) live.textContent = "Showing reviews " + (index + 1) + " and " + last + " of " + slides.length;
    else live.textContent = "Showing review " + (index + 1) + " of " + slides.length;
  }

  function syncDots() {
    var vis = visibleCount();
    dots.forEach(function (d, i) {
      var isPage = i % vis === 0 && i <= maxIndex();
      d.hidden = !isPage;
      if (!isPage) {
        d.removeAttribute("aria-current");
        return;
      }
      var pageEnd = Math.min(i + vis, slides.length);
      if (vis > 1) d.setAttribute("aria-label", "Show reviews " + (i + 1) + " and " + pageEnd);
      else d.setAttribute("aria-label", "Show review " + (i + 1));
      if (i === index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }

  function go(i, user) {
    var max = maxIndex();
    if (i < 0) index = max;
    else if (i > max) index = 0;
    else index = i;
    scrolling = true;
    viewport.scrollTo({ left: slideLeft(index), behavior: reduceMotion() ? "auto" : "smooth" });
    syncDots();
    announce();
    window.setTimeout(function () { scrolling = false; }, 500);
    if (user) restartTimer();
  }

  function next(user) { go(index + step(), user); }
  function prev(user) { go(index - step(), user); }

  function fromScroll() {
    var left = viewport.scrollLeft;
    var best = 0, bestDist = Infinity;
    for (var i = 0; i <= maxIndex(); i++) {
      var dist = Math.abs(slideLeft(i) - left);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
    return best;
  }

  function onScroll() {
    if (scrolling) return;
    var i = fromScroll();
    if (i !== index) { index = i; syncDots(); announce(); }
  }

  function stopTimer() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  function startTimer() {
    stopTimer();
    if (reduceMotion() || paused || document.hidden) return;
    timer = window.setInterval(function () { next(false); }, INTERVAL);
  }
  function restartTimer() { stopTimer(); startTimer(); }
  function setPaused(p) {
    paused = p;
    if (paused) stopTimer();
    else startTimer();
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { prev(true); });
  if (nextBtn) nextBtn.addEventListener("click", function () { next(true); });
  dots.forEach(function (d, i) {
    d.addEventListener("click", function () { go(Math.min(i, maxIndex()), true); });
  });
  viewport.addEventListener("scroll", onScroll, { passive: true });
  viewport.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(true); }
    else if (e.key === "ArrowRight") { e.preventDefault(); next(true); }
    else if (e.key === "Home") { e.preventDefault(); go(0, true); }
    else if (e.key === "End") { e.preventDefault(); go(maxIndex(), true); }
  });
  root.addEventListener("mouseenter", function () { setPaused(true); });
  root.addEventListener("mouseleave", function () { setPaused(false); });
  root.addEventListener("focusin", function () { setPaused(true); });
  root.addEventListener("focusout", function (e) {
    if (!root.contains(e.relatedTarget)) setPaused(false);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopTimer();
    else if (!paused) startTimer();
  });
  function onLayout() {
    if (index > maxIndex()) go(maxIndex(), false);
    else { go(index, false); }
  }
  if (twoUpMq.addEventListener) twoUpMq.addEventListener("change", onLayout);
  else if (twoUpMq.addListener) twoUpMq.addListener(onLayout);
  if (reduceMq.addEventListener) {
    reduceMq.addEventListener("change", function () {
      if (reduceMotion()) stopTimer();
      else if (!paused) startTimer();
    });
  }
  syncDots();
  startTimer();
})();
