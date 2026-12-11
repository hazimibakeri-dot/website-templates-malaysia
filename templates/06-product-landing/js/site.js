/* WTM-006 — order total calculator and package buttons. No payment is processed. */
(function () {
  "use strict";

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i];
    return null;
  }

  /** Pure calculation so it can be tested: returns { subtotal, shipping, total } or null. */
  function calculate(cfg, packageId, qty, deliveryId) {
    var pkg = find(cfg.packages, packageId), del = find(cfg.delivery, deliveryId);
    qty = parseInt(qty, 10);
    if (!pkg || !del || !(qty >= 1)) return null;
    var subtotal = pkg.price * qty;
    return { subtotal: subtotal, shipping: del.fee, total: subtotal + del.fee };
  }

  function update() {
    var cfg = window.WTM_CONFIG, W = window.WTM;
    var form = document.getElementById("order-form");
    if (!cfg || !W || !form) return;
    var pickup = form.elements.delivery.value === "pickup";
    form.elements.address.required = !pickup;
    var r = calculate(cfg, form.elements.package.value, form.elements.qty.value, form.elements.delivery.value);
    var set = function (id, v) { document.getElementById(id).textContent = v; };
    if (!r) { set("sum-sub", "-"); set("sum-ship", "-"); set("sum-total", "-"); form.elements.total.value = "-"; return; }
    set("sum-sub", W.formatRM(r.subtotal));
    set("sum-ship", W.formatRM(r.shipping));
    set("sum-total", W.formatRM(r.total));
    form.elements.total.value = W.formatRM(r.total);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-package]");
    if (!b) return;
    var sel = document.getElementById("o-package");
    sel.value = b.getAttribute("data-package");
    update();
    document.getElementById("order").scrollIntoView();
    sel.focus({ preventScroll: true });
  });
  document.addEventListener("input", function (e) { if (e.target.closest("#order-form")) update(); });
  document.addEventListener("change", function (e) { if (e.target.closest("#order-form")) update(); });
  document.addEventListener("wtm:language", update);
  document.addEventListener("wtm:ready", update);
  if (document.documentElement.classList.contains("wtm-ready")) update();

  window.WTMProduct = { calculate: calculate };
})();
