/* WTM-002 — menu category filter. Content comes from config.js. */
(function () {
  "use strict";
  var current = "all";

  function apply() {
    document.querySelectorAll(".menu__filters .chip").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current ? "true" : "false");
    });
    var visible = 0;
    document.querySelectorAll(".menu-cat").forEach(function (sec) {
      var show = current === "all" || sec.getAttribute("data-cat") === current;
      sec.hidden = !show;
      if (show) visible += sec.querySelectorAll(".dish").length;
    });
    var empty = document.querySelector(".menu__empty");
    if (empty) empty.hidden = visible > 0;
  }

  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".menu__filters .chip");
    if (!chip) return;
    current = chip.getAttribute("data-cat");
    apply();
  });
  document.addEventListener("wtm:language", apply);
  document.addEventListener("wtm:ready", apply);
  if (document.documentElement.classList.contains("wtm-ready")) apply();
})();
