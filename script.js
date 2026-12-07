// Animations au scroll : reveal, compteurs, scène "glacier qui fond"
(function () {
  "use strict";

  // --- Reveal des éléments au scroll ---
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // --- Compteurs animés (93/3/1 %, +180 mm) ---
  function animateCount(el, target, decimals, suffix, duration) {
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = val.toFixed(decimals).replace(".", ",") + (suffix || "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".pct[data-count]");
  var mmEl = document.getElementById("niveauMM");
  var banquiseEl = document.getElementById("banquise");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.classList.contains("pct")) {
          animateCount(e.target, parseInt(e.target.dataset.count, 10), 0, "", 1400);
        } else if (e.target === mmEl) {
          animateCount(mmEl, 180, 0, "", 1800);
        } else if (e.target === banquiseEl) {
          // compte à rebours 6,70 -> 3,41
          var start = null;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / 1800, 1);
            var v = 6.70 - (6.70 - 3.41) * (1 - Math.pow(1 - p, 3));
            banquiseEl.textContent = v.toFixed(2).replace(".", ",");
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
        cio.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
    if (mmEl) cio.observe(mmEl);
    if (banquiseEl) cio.observe(banquiseEl);
  }

  // --- Scène glacier qui fond, pilotée par le scroll ---
  var zone = document.querySelector(".glacier-zone");
  var glacier = document.getElementById("glacierBlock");
  var water = document.getElementById("waterLevel");
  var caption = document.getElementById("glacierCaption");
  var sub = document.getElementById("glacierSub");
  var drops = document.getElementById("drops");

  // gouttes qui tombent du glacier
  for (var i = 0; i < 7; i++) {
    var d = document.createElement("span");
    d.style.left = (38 + Math.random() * 24) + "%";
    d.style.top = (20 + Math.random() * 30) + "%";
    d.style.animationDelay = (Math.random() * 1.1) + "s";
    drops.appendChild(d);
  }

  var CAPTIONS = [
    { at: 0.0, t: "III. La fonte des glaces continentales", s: "Fais défiler : le glacier fond, l’eau rejoint l’océan." },
    { at: 0.45, t: "L’eau de fonte s’ajoute aux océans", s: "Groenland, Antarctique… le niveau monte (Doc 6)." },
    { at: 0.8, t: "Et la banquise ? Niveau inchangé", s: "Elle flotte déjà : un glaçon qui fond dans un verre ne fait pas déborder (Doc 5)." }
  ];

  function updateGlacier() {
    if (!zone) return;
    var rect = zone.getBoundingClientRect();
    var total = zone.offsetHeight - window.innerHeight;
    var p = Math.min(Math.max(-rect.top / total, 0), 1);
    // le glacier fond : 55% -> 4% de hauteur ; l'eau monte : 0 -> 38%
    glacier.style.height = (55 - 51 * p) + "%";
    water.style.height = (38 * p) + "%";
    // légende selon la progression
    var current = CAPTIONS[0];
    for (var i = 0; i < CAPTIONS.length; i++) { if (p >= CAPTIONS[i].at) current = CAPTIONS[i]; }
    if (caption.textContent !== current.t) { caption.textContent = current.t; sub.textContent = current.s; }
  }
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () { updateGlacier(); ticking = false; });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateGlacier();
})();
