/* Khatt demo kit: DOM helpers + guided-story runner shared by the live product demos.
   No innerHTML, no inline styles (CSP): dynamic values go through CSSOM / SVG attributes. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var PAGE_AR = document.documentElement.lang === "ar";
  var AR = {
    "Your turn. It's live: tap anything, or pick another story.": "دورك الآن. كل شيء يعمل فعلاً: المس أي شيء أو اختر قصة أخرى.",
    "You're in control. Everything works.": "أنت المتحكّم الآن. كل شيء يعمل.",
    "Reset to the starting data.": "عادت البيانات إلى وضعها الأول."
  };
  function ar(map) { for (var k in map) AR[k] = map[k]; }
  function tr(t) { return PAGE_AR && AR[t] ? AR[t] : t; }

  function put(e, k) {
    if (Array.isArray(k)) k.forEach(function (x) { put(e, x); });
    else if (k === null || k === undefined || k === false) return;
    else e.appendChild(typeof k === "object" ? k : document.createTextNode(String(k)));
  }
  function el(tag, cls, kids, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    put(e, kids);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function btn(cls, kids, fn, t) {
    var b = el("button", cls, kids, { type: "button" });
    if (t) b.setAttribute("data-t", t);
    if (fn) b.addEventListener("click", fn);
    return b;
  }
  function svg(tag, attrs, kids) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    put(e, kids);
    return e;
  }

  function scroller(t, root) {
    for (var n = t.parentElement; n && n !== root; n = n.parentElement) {
      var o = getComputedStyle(n).overflowY;
      if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight + 2) return n;
    }
    return null;
  }

  /* cfg: { scr, scenarios, reset(), hello? } — page needs #demo-cap, #demo-cap-step, #demo-cap-text,
     [data-sc] buttons, optional #demo-reset. Returns { play, stop, say, cursor }. */
  function runner(cfg) {
    var scr = cfg.scr, SCEN = cfg.scenarios;
    var cursor = el("div", "rp-cursor", null, { "aria-hidden": "true" });
    var runId = 0, running = false;
    var capEl = document.getElementById("demo-cap"), capStep = document.getElementById("demo-cap-step"), capText = document.getElementById("demo-cap-text");
    var scBtns = document.querySelectorAll("[data-sc]");
    var IDLE = cfg.idle || "Your turn. It's live: tap anything, or pick another story.";

    function sleep(ms, id) { return new Promise(function (res, rej) { setTimeout(function () { id === runId ? res() : rej("stop"); }, ms); }); }
    function say(t, n, total) { t = tr(t); if (capText) capText.textContent = t; if (capStep) capStep.textContent = total ? n + " / " + total : ""; if (capEl) capEl.classList.add("on"); }
    function hide() { cursor.classList.remove("on", "press"); }
    function mark(key) { scBtns.forEach(function (b) { var on = b.getAttribute("data-sc") === key; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); }
    function stop(msg) { runId++; running = false; hide(); mark(null); if (msg) say(msg, 0, 0); }

    async function tap(sel, id) {
      var t = scr.querySelector(sel); if (!t) return;
      var sc = scroller(t, scr);
      if (sc) {
        var tr = t.getBoundingClientRect(), br = sc.getBoundingClientRect();
        if (tr.bottom > br.bottom - 6 || tr.top < br.top) { sc.scrollTop += tr.top - br.top - br.height / 3; await sleep(320, id); }
      }
      var r = t.getBoundingClientRect(), s = scr.getBoundingClientRect();
      cursor.style.setProperty("left", (r.left - s.left + Math.min(r.width / 2, 60)) + "px");
      cursor.style.setProperty("top", (r.top - s.top + r.height / 2) + "px");
      cursor.classList.add("on");
      await sleep(750, id);
      cursor.classList.add("press"); await sleep(180, id);
      t.click(); cursor.classList.remove("press"); await sleep(520, id);
    }

    async function play(key) {
      var sc = SCEN[key]; if (!sc) return;
      var id = ++runId; running = true; mark(key);
      var says = sc.steps.filter(function (s) { return s[0] === "say"; }).length, n = 0;
      try {
        for (var i = 0; i < sc.steps.length; i++) {
          var s = sc.steps[i];
          if (s[0] === "say") { n++; say(s[1], n, says); await sleep(s[2], id); }
          else if (s[0] === "do") { s[1](); await sleep(s[2] || 300, id); }
          else if (s[0] === "tap") await tap(s[1], id);
        }
        hide(); running = false; mark(null);
        say(IDLE, 0, 0);
      } catch (e) { if (e !== "stop") throw e; }
    }

    scr.addEventListener("pointerdown", function (e) {
      if (!e.isTrusted || !running) return;
      stop("You're in control. Everything works.");
    }, true);
    scBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { play(b.getAttribute("data-sc")); });
    });
    var rst = document.getElementById("demo-reset");
    if (rst) rst.addEventListener("click", function () { stop("Reset to the starting data."); cfg.reset(); });

    return { play: play, stop: stop, say: say, cursor: cursor, isRunning: function () { return running; } };
  }

  window.DemoKit = { el: el, put: put, btn: btn, svg: svg, runner: runner, ar: ar, tr: tr, pageAr: PAGE_AR };
})();
