/* Analytics: OFF until Maq picks a tool. Set ONE value below, commit, and it loads on every page.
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
