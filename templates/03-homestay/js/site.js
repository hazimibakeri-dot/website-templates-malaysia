/* WTM-003 — booking estimate (nights × weekday/weekend rate). Rates come from config.js. */
(function () {
  "use strict";

  function parse(v) {
    var p = String(v || "").split("-");
    return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null;
  }

  /** Returns { nights, total } or null. Friday and Saturday nights use the weekend rate. */
  function estimate(checkin, checkout, rates) {
    var a = parse(checkin), b = parse(checkout);
    if (!a || !b || b <= a) return null;
    var nights = 0, total = 0;
    for (var d = new Date(a); d < b; d.setDate(d.getDate() + 1)) {
      var day = d.getDay();
      total += (day === 5 || day === 6) ? rates.weekend : rates.weekday;
      nights++;
      if (nights > 60) return null;
    }
    return { nights: nights, total: total };
  }

  function update() {
    var cfg = window.WTM_CONFIG, W = window.WTM;
    if (!cfg || !W) return;
    var form = document.querySelector("form[data-wa-form]");
    var out = document.getElementById("estimate-value");
    var hidden = document.getElementById("b-estimate");
    if (!form || !out) return;
    var r = estimate(form.elements.checkin.value, form.elements.checkout.value, cfg.rates);
    if (!r) {
      out.textContent = W.t(cfg.text.book.estimateEmpty);
      out.classList.add("is-empty");
      hidden.value = "-";
      return;
    }
    var text = W.formatRM(r.total) + " · " + r.nights + " " + W.t(cfg.text.book.nights);
    out.textContent = text;
    out.classList.remove("is-empty");
    hidden.value = text;
  }

  window.WTMHomestay = { estimate: estimate };
  document.addEventListener("input", function (e) { if (e.target.type === "date") update(); });
  document.addEventListener("change", function (e) { if (e.target.type === "date") update(); });
  document.addEventListener("wtm:language", update);
  document.addEventListener("wtm:ready", update);
  if (document.documentElement.classList.contains("wtm-ready")) update();
})();
