/*
 * In-browser test runner for Website Templates Malaysia.
 *
 * Opened by tests/run_tests.py through headless Chrome (--dump-dom):
 *   /tests/browser/runner.html?page=/templates/01-corporate-business/index.html
 * It loads the page in same-origin iframes at several viewport widths, runs the
 * checks below and writes a JSON result into <pre id="results">.
 */
(function () {
  "use strict";

  var WIDTHS = [360, 390, 768, 1024, 1440];
  var params = new URLSearchParams(location.search);
  var PAGE = params.get("page");
  var results = { page: PAGE, checks: [], metrics: {} };
  var out = document.getElementById("results");

  function record(name, ok, detail) {
    results.checks.push({ name: name, ok: !!ok, detail: detail || "" });
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function load(width, height) {
    return new Promise(function (resolve, reject) {
      var old = document.getElementById("frame");
      if (old) old.remove();
      var f = document.createElement("iframe");
      f.id = "frame";
      f.style.width = width + "px";
      f.style.height = (height || 900) + "px";
      f.style.border = "0";
      var timer = setTimeout(function () { reject(new Error("timeout loading " + PAGE)); }, 20000);
      f.onload = function () {
        clearTimeout(timer);
        var w = f.contentWindow;
        var tries = 0;
        (function wait() {
          if (w.document.documentElement.classList.contains("wtm-ready") || tries > 100) {
            w.__errors = [];
            w.addEventListener("error", function (e) { w.__errors.push(String(e.message)); });
            var origError = w.console.error;
            w.console.error = function () { w.__errors.push(Array.prototype.join.call(arguments, " ")); origError.apply(w.console, arguments); };
            w.open = function (url) { w.__opened = url; return null; };
            resolve(f);
          } else { tries++; setTimeout(wait, 20); }
        })();
      };
      f.src = PAGE + (PAGE.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now();
      document.getElementById("stage").appendChild(f);
    });
  }

  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return false;
    var s = el.ownerDocument.defaultView.getComputedStyle(el);
    return s.visibility !== "hidden" && s.display !== "none";
  }

  /* ---------------- per-viewport checks ---------------- */

  function layoutChecks(f, width) {
    var w = f.contentWindow, d = w.document;
    var overflow = d.documentElement.scrollWidth - w.innerWidth;
    var offenders = [];
    if (overflow > 1) {
      d.querySelectorAll("body *").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.right > w.innerWidth + 1 && visible(el) && offenders.length < 3) offenders.push(el.tagName.toLowerCase() + "." + String(el.className).split(" ")[0]);
      });
    }
    record("no horizontal overflow @" + width, overflow <= 1, overflow > 1 ? overflow + "px: " + offenders.join(", ") : "");

    var broken = [];
    d.querySelectorAll("img").forEach(function (img) {
      if (!visible(img) || img.loading === "lazy" && !img.complete) return;
      if (!img.complete || img.naturalWidth === 0) broken.push(img.getAttribute("src"));
    });
    record("visible images load @" + width, broken.length === 0, broken.join(", "));

    // Text should not overlap the viewport edge on small screens.
    if (width <= 390) {
      var tight = [];
      d.querySelectorAll("h1, h2, p, a.btn, button").forEach(function (el) {
        if (!visible(el)) return;
        var r = el.getBoundingClientRect();
        if ((r.left < 0 || r.right > w.innerWidth) && tight.length < 3) tight.push(el.tagName + ":" + (el.textContent || "").trim().slice(0, 30));
      });
      record("text inside viewport @" + width, tight.length === 0, tight.join(" | "));
    }
  }

  function navCheck(f, width) {
    var w = f.contentWindow, d = w.document;
    var btn = d.querySelector("[data-nav-toggle]");
    if (!btn) { record("navigation present @" + width, !!d.querySelector("nav"), ""); return; }
    var target = d.getElementById(btn.getAttribute("aria-controls"));
    if (visible(btn)) {
      var hiddenBefore = !visible(target) || target.getBoundingClientRect().height === 0;
      btn.click();
      var opened = btn.getAttribute("aria-expanded") === "true" && visible(target) && target.querySelectorAll("a").length > 0;
      var linkVisible = Array.prototype.some.call(target.querySelectorAll("a"), visible);
      d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      var closed = btn.getAttribute("aria-expanded") === "false" && !visible(target);
      record("mobile menu opens & closes @" + width, hiddenBefore && opened && linkVisible && closed,
        "hiddenBefore=" + hiddenBefore + " opened=" + opened + " closed=" + closed);
    } else {
      var links = target ? target.querySelectorAll("a") : [];
      var anyVisible = Array.prototype.some.call(links, visible);
      record("desktop navigation visible @" + width, anyVisible, "");
    }
  }

  function a11yChecks(f) {
    var w = f.contentWindow, d = w.document;
    var problems = [];

    // Accessible names for interactive controls.
    d.querySelectorAll("a[href], button, input, select, textarea").forEach(function (el) {
      if (!visible(el) || el.type === "hidden") return;
      var name = (el.getAttribute("aria-label") || "").trim();
      if (!name && el.getAttribute("aria-labelledby")) name = el.getAttribute("aria-labelledby").split(" ").map(function (id) { var n = d.getElementById(id); return n ? n.textContent : ""; }).join(" ").trim();
      if (!name && el.id) { var lab = d.querySelector('label[for="' + el.id + '"]'); if (lab) name = lab.textContent.trim(); }
      if (!name && (el.tagName === "A" || el.tagName === "BUTTON")) name = el.textContent.trim() || (el.querySelector("img[alt]") ? el.querySelector("img[alt]").alt : "");
      if (!name) problems.push(el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + "." + String(el.className).split(" ")[0]);
    });
    record("interactive elements have accessible names", problems.length === 0, problems.slice(0, 5).join(", "));

    // Images must carry an alt attribute (empty allowed only for decorative).
    var noAlt = Array.prototype.filter.call(d.querySelectorAll("img"), function (i) { return !i.hasAttribute("alt"); });
    record("all images have alt attribute", noAlt.length === 0, noAlt.map(function (i) { return i.src; }).join(", "));
    var contentImgs = Array.prototype.filter.call(d.querySelectorAll("main img"), function (i) { return visible(i) && i.alt.trim() === ""; });
    record("content images have descriptive alt text", contentImgs.length === 0, contentImgs.map(function (i) { return i.getAttribute("src"); }).join(", "));

    // Document structure.
    var h1 = d.querySelectorAll("h1");
    record("exactly one h1", h1.length === 1 && h1[0].textContent.trim().length > 0, h1.length + " found");
    var levels = Array.prototype.map.call(d.querySelectorAll("h1, h2, h3, h4, h5, h6"), function (h) { return +h.tagName[1]; });
    var skip = [];
    for (var i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) skip.push(levels[i - 1] + "→" + levels[i]);
    record("heading levels do not skip", skip.length === 0, skip.join(", "));
    record("landmarks: header, nav, main, footer", !!(d.querySelector("header") && d.querySelector("nav") && d.querySelector("main#main") && d.querySelector("footer")), "");

    // Skip link is the first focusable element and targets main.
    var first = d.querySelector("a[href], button, input, select, textarea, [tabindex]");
    record("skip link is first focusable", first && first.classList.contains("skip-link") && d.querySelector(first.getAttribute("href")), first ? first.outerHTML.slice(0, 60) : "none");

    // Form fields have labels.
    var unlabeled = [];
    d.querySelectorAll("form input:not([type=hidden]), form select, form textarea").forEach(function (el) {
      if (!el.id || !d.querySelector('label[for="' + el.id + '"]')) unlabeled.push(el.name || el.id);
    });
    record("form fields have labels", unlabeled.length === 0, unlabeled.join(", "));

    // Focus indicator on keyboard-focusable elements.
    var noFocus = [];
    var focusables = Array.prototype.filter.call(d.querySelectorAll("a[href], button, input, select, textarea, summary"), visible).slice(0, 40);
    focusables.forEach(function (el) {
      el.focus({ preventScroll: true });
      var s = w.getComputedStyle(el);
      var has = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== "none");
      if (!has && noFocus.length < 5) noFocus.push(el.tagName.toLowerCase() + ":" + (el.textContent || el.name || "").trim().slice(0, 20));
    });
    if (d.activeElement) d.activeElement.blur();
    record("visible focus indicator", noFocus.length === 0, noFocus.join(" | "));

    // Touch target size for buttons (WCAG 2.2 minimum 24x24).
    var small = [];
    d.querySelectorAll("button, .btn, [data-lang-btn]").forEach(function (b) {
      if (!visible(b)) return;
      var r = b.getBoundingClientRect();
      if ((r.width < 24 || r.height < 24) && small.length < 5) small.push((b.textContent || "").trim().slice(0, 20) + " " + Math.round(r.width) + "x" + Math.round(r.height));
    });
    record("buttons meet 24px target size", small.length === 0, small.join(", "));

    // Language controls expose state.
    var langBtns = d.querySelectorAll("[data-lang-btn]");
    record("language buttons expose aria-pressed", langBtns.length === 2 && Array.prototype.every.call(langBtns, function (b) { return b.hasAttribute("aria-pressed"); }), "");

    // Colour contrast (WCAG AA) for visible text on solid backgrounds.
    record("text colour contrast (WCAG AA)", true, "");
    var fails = contrastFailures(w);
    results.checks[results.checks.length - 1] = { name: "text colour contrast (WCAG AA)", ok: fails.length === 0, detail: fails.slice(0, 6).join(" | ") };
  }

  function parseColor(c) {
    var m = String(c).match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  }
  function blend(top, bottom) {
    var a = top.a;
    return { r: top.r * a + bottom.r * (1 - a), g: top.g * a + bottom.g * (1 - a), b: top.b * a + bottom.b * (1 - a), a: 1 };
  }
  function backgroundOf(el, w) {
    var layers = [];
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var s = w.getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== "none" && !/repeating-linear-gradient|linear-gradient\(rgba/.test(s.backgroundImage)) return null;
      var bg = parseColor(s.backgroundColor);
      if (bg && bg.a > 0) { layers.push(bg); if (bg.a >= 1) break; }
    }
    var base = { r: 255, g: 255, b: 255, a: 1 };
    for (var i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
    return base;
  }
  function contrastFailures(w) {
    var d = w.document, fails = [], seen = 0;
    var walker = d.createTreeWalker(d.body, w.NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      var el = node.parentElement;
      if (!el || !visible(el) || el.closest("[aria-hidden=true], .visually-hidden, .skip-link, noscript, option")) continue;
      if (seen++ > 1500) break;
      var s = w.getComputedStyle(el);
      if (parseFloat(s.opacity) < 1) continue;
      var fg = parseColor(s.color), bg = backgroundOf(el, w);
      if (!fg || !bg) continue;
      if (fg.a < 1) fg = blend(fg, bg);
      var L1 = lum(fg), L2 = lum(bg);
      var ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      var size = parseFloat(s.fontSize), bold = parseInt(s.fontWeight, 10) >= 700;
      var large = size >= 24 || (bold && size >= 18.66);
      var need = large ? 3 : 4.5;
      if (ratio < need) {
        var label = el.tagName.toLowerCase() + "." + String(el.className).split(" ")[0] + " '" + node.textContent.trim().slice(0, 24) + "' " + ratio.toFixed(2);
        if (fails.indexOf(label) < 0) fails.push(label);
      }
    }
    return fails;
  }

  function contentChecks(f) {
    var w = f.contentWindow, d = w.document;
    var text = d.body.innerText;
    var bad = ["undefined", "[object Object]", "NaN", "{business}", "lorem ipsum"].filter(function (t) { return text.indexOf(t) >= 0; });
    record("no placeholder or binding artefacts in text", bad.length === 0, bad.join(", "));
    var empty = [];
    d.querySelectorAll("[data-t]").forEach(function (el) {
      if (el.closest("template") || !visible(el) || el.tagName === "TEMPLATE") return;
      if (!el.textContent.trim() && el.children.length === 0 && empty.length < 5) empty.push(el.getAttribute("data-t"));
    });
    record("all visible text bindings filled", empty.length === 0, empty.join(", "));
    record("title set", d.title.trim().length > 10, d.title);
    var desc = d.querySelector('meta[name="description"]');
    record("meta description set", desc && desc.content.trim().length >= 50, desc ? desc.content.length + " chars" : "missing");
    record("html lang is Malaysian locale", /^(ms|en)-MY$/.test(d.documentElement.lang), d.documentElement.lang);
    record("viewport meta present", !!d.querySelector('meta[name="viewport"][content*="width=device-width"]'), "");
    record("Open Graph tags present", !!(d.querySelector('meta[property="og:title"]') && d.querySelector('meta[property="og:description"]')), "");
    var res = w.performance.getEntriesByType("resource");
    var failed = res.filter(function (r) { return r.responseStatus && r.responseStatus >= 400; }).map(function (r) { return r.responseStatus + " " + r.name; });
    record("no failed resource requests", failed.length === 0, failed.join(", "));
    var external = res.filter(function (r) { return r.name.indexOf(location.origin) !== 0 && r.name.indexOf("data:") !== 0; }).map(function (r) { return r.name; });
    record("no external network requests", external.length === 0, external.join(", "));
  }

  /* ---------------- behaviour checks (desktop) ---------------- */

  function localisationChecks(f) {
    var w = f.contentWindow;
    var cfg = w.WTM_CONFIG, missing = [];
    (function walk(v, path) {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        var hasMs = Object.prototype.hasOwnProperty.call(v, "ms"), hasEn = Object.prototype.hasOwnProperty.call(v, "en");
        if (hasMs || hasEn) {
          if (!hasMs || !hasEn || !String(v.ms).trim() || !String(v.en).trim()) missing.push(path);
          return;
        }
        Object.keys(v).forEach(function (k) { walk(v[k], path + "." + k); });
      } else if (Array.isArray(v)) v.forEach(function (x, i) { walk(x, path + "." + i); });
    })(cfg, "config");
    record("every bilingual value has BM and EN text", missing.length === 0, missing.slice(0, 5).join(", "));
    record("config defaults: demoMode on, language ms", cfg.demoMode === true && cfg.defaultLanguage === "ms", "");
  }

  async function languageCheck(f) {
    var w = f.contentWindow, d = w.document;
    w.localStorage.clear();
    var titleMs = d.title, h1Ms = d.querySelector("h1").textContent;
    d.querySelector('[data-lang-btn="en"]').click();
    var switched = d.documentElement.lang === "en-MY" && d.title !== titleMs && d.querySelector("h1").textContent !== h1Ms;
    var pressed = d.querySelector('[data-lang-btn="en"]').getAttribute("aria-pressed") === "true";
    var desc = d.querySelector('meta[name="description"]').content;
    record("language switch to English updates page, title and meta", switched && pressed && desc === w.WTM.t(w.WTM_CONFIG.seo.description), d.title);
    // Persisted across reload.
    w.location.reload();
    await sleep(50);
    var f2 = await waitReady(f);
    var d2 = f2.contentWindow.document;
    record("language choice persists after reload", d2.documentElement.lang === "en-MY", d2.documentElement.lang);
    d2.querySelector('[data-lang-btn="ms"]').click();
    record("language switch back to Bahasa Melayu", d2.documentElement.lang === "ms-MY" && d2.title === titleMs, d2.title);
    f2.contentWindow.localStorage.clear();
    return f2;
  }

  function waitReady(f) {
    return new Promise(function (resolve) {
      var tries = 0;
      (function poll() {
        var d = f.contentWindow && f.contentWindow.document;
        if (d && d.readyState === "complete" && d.documentElement.classList.contains("wtm-ready")) {
          var w = f.contentWindow;
          w.__errors = [];
          w.addEventListener("error", function (e) { w.__errors.push(String(e.message)); });
          w.open = function (url) { w.__opened = url; return null; };
          resolve(f);
        } else if (tries++ < 250) setTimeout(poll, 20);
        else resolve(f);
      })();
    });
  }

  function whatsappChecks(f) {
    var w = f.contentWindow, d = w.document, W = w.WTM;
    // Pure helpers.
    var cases = [
      [W.normalizeMYPhone("012-345 6789"), "60123456789"],
      [W.normalizeMYPhone("+60 3-1234 5678"), "60312345678"],
      [W.normalizeMYPhone("011-1234 5678"), "601112345678"],
      [W.normalizeMYPhone("12345"), null],
      [W.normalizeMYPhone("+65 6123 4567"), null],
      [W.buildWhatsAppLink("012-345 6789", "Hai & salam"), "https://wa.me/60123456789?text=Hai%20%26%20salam"],
      [W.buildWhatsAppLink("abc", "x"), null],
      [W.buildTelLink("03-1234 5678"), "tel:+60312345678"],
      [W.formatRM(8.5), "RM8.50"],
      [W.formatRM(1200), "RM1,200"],
      [W.formatDate("2026-08-31"), "31/08/2026"]
    ];
    var wrong = cases.filter(function (c) { return c[0] !== c[1]; }).map(function (c) { return JSON.stringify(c); });
    record("phone, WhatsApp link and RM/date formatting helpers", wrong.length === 0, wrong.join(" "));
    var lang = W.lang();
    var t1 = W.formatTime("14:30"), t2 = W.formatTime("09:00"), t3 = W.formatTime("20:00");
    record("Malaysian 12-hour time format (BM)", lang !== "ms" || (t1 === "2:30 petang" && t2 === "9:00 pagi" && t3 === "8:00 malam"), [t1, t2, t3].join(" / "));

    // Demo safety: no live wa.me / tel / mailto links while demoMode is on.
    var live = d.querySelectorAll('a[href^="https://wa.me"], a[href^="tel:"], a[href^="mailto:"]');
    record("demo mode exposes no live WhatsApp/phone/email links", live.length === 0, live.length + " live links");
    if (w.WTM_CONFIG.id === "wtm-showcase") return; // the catalogue has no business contact actions
    var waBtn = Array.prototype.find.call(d.querySelectorAll("[data-wa]"), visible) || d.querySelector("[data-wa]");
    if (waBtn) {
      var before = w.location.href;
      waBtn.click();
      var notice = d.querySelector(".wtm-notice");
      var shown = notice && !notice.hidden && notice.querySelector(".wtm-notice__message").textContent.length > 5;
      var focusIn = notice && notice.contains(d.activeElement);
      record("WhatsApp click in demo mode shows notice, opens nothing", shown && focusIn && !w.__opened && w.location.href === before, "focusInDialog=" + focusIn);
      d.activeElement.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      record("demo notice closes with Escape", notice.hidden, "");
    } else record("page has a WhatsApp contact action", false, "no [data-wa] element");

    // Contact link construction with a real configuration.
    var cfg = w.WTM_CONFIG, saved = { demo: cfg.demoMode, wa: cfg.business.whatsapp, phone: cfg.business.phone };
    cfg.demoMode = false; cfg.business.whatsapp = "60123456789"; cfg.business.phone = "03-1234 5678";
    W.render();
    var links = Array.prototype.map.call(d.querySelectorAll("a[data-wa]"), function (a) { return a.getAttribute("href"); });
    var okLinks = links.length > 0 && links.every(function (h) { return /^https:\/\/wa\.me\/60123456789\?text=.+/.test(h) && h.indexOf("%7B") < 0; });
    var tel = d.querySelector("a[data-tel]");
    record("configured WhatsApp links are built correctly", okLinks, links[0] || "none");
    if (tel) record("configured phone link is built correctly", tel.getAttribute("href") === "tel:+60312345678", tel.getAttribute("href"));
    cfg.demoMode = saved.demo; cfg.business.whatsapp = saved.wa; cfg.business.phone = saved.phone;
    W.render();
  }

  function futureDate(days) {
    var dt = new Date(); dt.setDate(dt.getDate() + days);
    return dt.toISOString().slice(0, 10);
  }

  function formChecks(f) {
    var w = f.contentWindow, d = w.document;
    var forms = d.querySelectorAll("form[data-wa-form]");
    forms.forEach(function (form, idx) {
      var label = "form " + (idx + 1);
      Array.prototype.forEach.call(form.elements, function (el) {
        if (el.type === "checkbox" || el.type === "radio") { if (el.type === "checkbox") el.checked = false; }
        else if (el.tagName !== "SELECT" && el.type !== "hidden" && el.type !== "number" && el.tagName !== "BUTTON") el.value = "";
      });
      form.requestSubmit();
      var invalid = form.querySelectorAll('[aria-invalid="true"]').length;
      var status = form.querySelector(".form-status");
      var notice = d.querySelector(".wtm-notice");
      record(label + ": empty submit shows field errors", invalid > 0 && status && !status.hidden && (!notice || notice.hidden), invalid + " invalid");
      var errText = Array.prototype.map.call(form.querySelectorAll(".field-error:not([hidden])"), function (e) { return e.textContent; });
      record(label + ": error messages are linked to fields", Array.prototype.every.call(form.querySelectorAll('[aria-invalid="true"]'), function (el) { return (el.getAttribute("aria-describedby") || "").length > 0; }) && errText.length > 0, errText[0] || "");

      // Invalid phone.
      var tel = form.querySelector('input[type="tel"]');
      if (tel) {
        tel.value = "12345";
        form.requestSubmit();
        record(label + ": invalid Malaysian phone is rejected", tel.getAttribute("aria-invalid") === "true", "");
      }

      // Valid submission.
      var dateIdx = 0;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (el.type === "text" || el.tagName === "TEXTAREA") el.value = "Ali Ujian";
        if (el.type === "tel") el.value = "012-345 6789";
        if (el.type === "email") el.value = "ali@example.com";
        if (el.type === "date") el.value = futureDate(7 + 2 * dateIdx++);
      });
      form.querySelectorAll("[data-require-one]").forEach(function (g) { g.querySelector("input").checked = true; });
      form.dispatchEvent(new w.Event("change", { bubbles: true }));
      form.requestSubmit();
      var msg = notice = d.querySelector(".wtm-notice");
      var text = msg && !msg.hidden ? msg.querySelector(".wtm-notice__message").textContent : "";
      var cfgName = w.WTM.t(w.WTM_CONFIG.business.name);
      var ok = text.indexOf("Ali Ujian") >= 0 && text.indexOf(cfgName) >= 0 && !/\{\w+\}/.test(text) && !w.__opened;
      record(label + ": valid submit prepares complete WhatsApp message (demo-safe)", ok, text.replace(/\n/g, " | ").slice(0, 160));
      if (msg) msg.querySelector(".wtm-notice__close").click();
    });
  }

  function templateSpecific(f) {
    var w = f.contentWindow, d = w.document;
    if (w.WTMHomestay) {
      var r = w.WTMHomestay.estimate("2026-01-02", "2026-01-05", w.WTM_CONFIG.rates); // Fri, Sat, Sun nights
      var exp = w.WTM_CONFIG.rates.weekend * 2 + w.WTM_CONFIG.rates.weekday;
      record("homestay estimate uses weekend & weekday rates", r && r.nights === 3 && r.total === exp, JSON.stringify(r));
      record("homestay estimate rejects reversed dates", w.WTMHomestay.estimate("2026-01-05", "2026-01-02", w.WTM_CONFIG.rates) === null, "");
    }
    if (w.WTMProduct) {
      var c = w.WTMProduct.calculate(w.WTM_CONFIG, "3", 2, "east");
      record("product order total = package × qty + shipping", c && c.total === 95 && c.shipping === 15, JSON.stringify(c));
      record("product order rejects invalid quantity", w.WTMProduct.calculate(w.WTM_CONFIG, "3", 0, "east") === null, "");
      var fee = d.getElementById("sum-total").textContent;
      record("order summary shows an RM total", /^RM\d/.test(fee), fee);
    }
    var chips = d.querySelectorAll(".menu__filters .chip");
    if (chips.length) {
      chips[2].click();
      var shown = Array.prototype.filter.call(d.querySelectorAll(".menu-cat"), function (s) { return !s.hidden; });
      record("menu category filter shows one category", shown.length === 1 && shown[0].getAttribute("data-cat") === chips[2].getAttribute("data-cat"), shown.length + " shown");
      chips[0].click();
      record("menu filter 'all' restores every category", Array.prototype.every.call(d.querySelectorAll(".menu-cat"), function (s) { return !s.hidden; }), "");
    }
    var filters = d.querySelectorAll(".filter");
    if (filters.length) {
      var cfg = w.WTM_CONFIG, okAll = true, detail = [];
      filters.forEach(function (b) {
        b.click();
        var id = b.getAttribute("data-filter");
        var expected = id === "all" ? cfg.templates.length : cfg.templates.filter(function (t) { return t.category === id; }).length;
        var got = Array.prototype.filter.call(d.querySelectorAll(".card"), function (c) { return !c.hidden; }).length;
        if (got !== expected || +d.getElementById("visible-count").textContent !== expected) { okAll = false; detail.push(id + ":" + got + "/" + expected); }
      });
      filters[0].click();
      record("showcase category filter counts are correct", okAll, detail.join(", "));
      record("showcase lists all ten templates", d.querySelectorAll(".card").length === 10, d.querySelectorAll(".card").length + " cards");
    }
  }

  async function linkChecks(f) {
    var w = f.contentWindow, d = w.document;
    var urls = [];
    d.querySelectorAll("a[href], img[src], link[href], script[src]").forEach(function (el) {
      var u = el.getAttribute("href") || el.getAttribute("src");
      if (!u || /^(#|data:|https?:|mailto:|tel:)/.test(u)) return;
      urls.push(new URL(u, w.location.href).href.split("#")[0]);
    });
    urls = urls.filter(function (u, i) { return urls.indexOf(u) === i; });
    var bad = [];
    for (var i = 0; i < urls.length; i++) {
      try {
        var resp = await fetch(urls[i], { method: "GET", cache: "no-store" });
        if (!resp.ok) bad.push(resp.status + " " + urls[i]);
      } catch (e) { bad.push("error " + urls[i]); }
    }
    record("internal links and assets resolve (" + urls.length + ")", bad.length === 0, bad.join(", "));
    var anchors = [];
    d.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (id && !d.getElementById(id)) anchors.push("#" + id);
    });
    record("in-page anchors point to existing sections", anchors.length === 0, anchors.join(", "));

    // JavaScript syntax: compile every script the page loads.
    var scripts = Array.prototype.map.call(d.querySelectorAll("script[src]"), function (s) { return s.src; });
    var syntax = [];
    for (var j = 0; j < scripts.length; j++) {
      var src = await (await fetch(scripts[j])).text();
      try { new Function(src); } catch (e) { syntax.push(scripts[j] + ": " + e.message); }
    }
    record("JavaScript files parse without syntax errors (" + scripts.length + ")", syntax.length === 0, syntax.join(" | "));
    var sheets = Array.prototype.filter.call(d.styleSheets, function (s) { return s.href; });
    var emptySheets = sheets.filter(function (s) { try { return s.cssRules.length === 0; } catch (e) { return true; } }).map(function (s) { return s.href; });
    record("stylesheets load and parse (" + sheets.length + ")", sheets.length >= 2 && emptySheets.length === 0, emptySheets.join(", "));
  }

  function metrics(f, width) {
    var w = f.contentWindow;
    var res = w.performance.getEntriesByType("resource");
    var nav = w.performance.getEntriesByType("navigation")[0];
    var bytes = res.reduce(function (s, r) { return s + (r.encodedBodySize || 0); }, 0) + (nav ? nav.encodedBodySize : 0);
    var cls = 0;
    try {
      w.performance.getEntriesByType("layout-shift").forEach(function (e) { if (!e.hadRecentInput) cls += e.value; });
    } catch (e) { /* not supported */ }
    results.metrics["w" + width] = { requests: res.length + 1, kilobytes: Math.round(bytes / 102.4) / 10 };
  }

  function errorsCheck(f, label) {
    var errs = f.contentWindow.__errors || [];
    record("no JavaScript errors during " + label, errs.length === 0, errs.join(" | "));
  }

  async function run() {
    try {
      for (var i = 0; i < WIDTHS.length; i++) {
        var width = WIDTHS[i];
        var f = await load(width, width < 768 ? 800 : 900);
        await sleep(30);
        layoutChecks(f, width);
        navCheck(f, width);
        metrics(f, width);
        if (width === 390) { a11yChecks(f); }
        if (width === 1440) {
          contentChecks(f);
          localisationChecks(f);
          whatsappChecks(f);
          formChecks(f);
          templateSpecific(f);
          await linkChecks(f);
          errorsCheck(f, "interaction tests");
          f = await languageCheck(f);
          errorsCheck(f, "language switching");
        }
      }
    } catch (e) {
      record("runner completed", false, String(e && e.stack || e));
    }
    results.done = true;
    out.textContent = JSON.stringify(results);
  }

  run();
})();
