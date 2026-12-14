/* The AI Practical — progressive enhancement only. Works fully without JS. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Reveal-on-scroll (respect users who prefer no motion via CSS media query too)
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    // Animated counters
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseInt(el.getAttribute("data-count") || "0", 10), start = null;
        function tick(t) {
          if (!start) start = t;
          var p = Math.min((t - start) / 1200, 1);
          el.textContent = Math.round(target * p);
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });
  }

  // 3D tilt on cards (pointer-fine devices only)
  if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y2 = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y2 * 10) + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  // Copy public wallet address (shop page)
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      function done() { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy address"; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else { done(); }
    });
  });
})();

  // Waybar-style live clock (Hyprland bar)
  var clockEl = document.getElementById("waybar-clock");
  if (clockEl) {
    var tick = function () {
      var d = new Date();
      clockEl.textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + "  ·  " + d.toLocaleDateString([], { weekday: "short" });
    };
    tick(); setInterval(tick, 30000);
  }
