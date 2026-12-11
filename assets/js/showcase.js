/* Showcase page: links, screenshots and category filtering. */
(function () {
  "use strict";
  var current = "all";

  function wire() {
    apply();
  }

  function apply() {
    var shown = 0;
    document.querySelectorAll(".filter").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === current ? "true" : "false");
    });
    document.querySelectorAll(".card").forEach(function (card) {
      var show = current === "all" || card.getAttribute("data-category") === current;
      card.hidden = !show;
      if (show) shown++;
    });
    var count = document.getElementById("visible-count");
    if (count) count.textContent = String(shown);
    var empty = document.getElementById("catalogue-empty");
    if (empty) empty.hidden = shown > 0;
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".filter");
    if (!b) return;
    current = b.getAttribute("data-filter");
    apply();
  });
  document.addEventListener("wtm:language", wire);
  document.addEventListener("wtm:ready", wire);
  if (document.documentElement.classList.contains("wtm-ready")) wire();
})();
