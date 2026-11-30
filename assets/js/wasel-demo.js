/* Wasel live demo: a working, synthetic copy of the offline mesh messenger. All data is made up and kept in memory. */
(function () {
  "use strict";
  var K = window.DemoKit, scr = document.getElementById("wl-screen");
  if (!K || !scr) return;
  var el = K.el, put = K.put, btn = K.btn, svg = K.svg;
  var PAGE_AR = K.pageAr, OTHER = PAGE_AR ? "en" : "ar";
  K.ar({
    "Mom is out of Bluetooth range. No signal anywhere. Open her chat.": "ماما خارج نطاق البلوتوث. ولا توجد إشارة في أي مكان. افتح محادثتها.",
    "Her phone is far away, so notes will wait. Send a quick one.": "هاتفها بعيد، فالرسائل ستنتظر. أرسل رسالة سريعة.",
    "It's sealed on your phone, then handed to nearby phones that carry it onward. They can't read it.": "تُختم على هاتفك أولاً، ثم تُسلَّم إلى هواتف قريبة تحملها إلى الأمام. ولا تستطيع قراءتها.",
    "Hop by hop, through two other people's phones...": "قفزة بعد قفزة، عبر هاتفين لشخصين آخرين...",
    "Delivered, with a reply that came back the same way.": "وصلت الرسالة، وعاد الرد بالطريق نفسه.",
    "Voice notes work the same way. Tap the mic to record.": "الرسائل الصوتية تعمل بالطريقة نفسها. المس الميكروفون لتسجّل.",
    "Recording...": "جارٍ التسجيل...",
    "Sent as an encrypted voice note, only to Sara.": "أُرسلت كرسالة صوتية مشفّرة إلى سارة وحدها.",
    "Add a friend in person. Tap Add friend.": "أضف صديقاً وجهاً لوجه. المس «إضافة صديق».",
    "You show your code or scan theirs. The code also protects you from impostors.": "تعرض رمزك أو تمسح رمزه. والرمز يحميك أيضاً من الانتحال.",
    "Scanning...": "جارٍ المسح...",
    "Youssef is now in your circle, verified face to face.": "أصبح يوسف في دائرتك، وتم التحقق منه وجهاً لوجه.",
    "One big button: let the people you trust know you're okay.": "زر واحد كبير: دع من تثق بهم يعرفون أنك بخير.",
    "One note goes to your contacts. Mom's copy hops through other phones. Replies show up under Heard from.": "تذهب رسالة واحدة إلى جهات اتصالك. ونسخة ماما تقفز عبر هواتف أخرى. وتظهر الردود تحت «وصلني من».",
    "Your phone helps others too: it's carrying 3 sealed notes right now.": "هاتفك يساعد غيرك أيضاً: يحمل الآن 3 رسائل مختومة.",
    "Another phone walks by. Your phone picks up one more envelope and passes it on. You can't read it, and neither can anyone relaying it.": "يمرّ هاتف آخر. فيلتقط هاتفك مظروفاً إضافياً ويمرّره. لا تستطيع قراءته، ولا يستطيع أي حامل له قراءته.",
    "Stealth mode lets you receive messages without showing your device to others.": "وضع التخفي يتيح لك استقبال الرسائل دون إظهار جهازك للآخرين.",
    "Your phone is hidden. The nearby count drops to Hidden.": "هاتفك مخفي. ويتحول عدّاد القريبين إلى «مخفي».",
    "The whole app flips right to left.": "التطبيق كله يتحوّل من اليمين إلى اليسار.",
    "One hold-to-confirm action wipes keys, chats and contacts from the phone.": "إجراء واحد بالضغط المطوّل يمسح المفاتيح والمحادثات وجهات الاتصال من الهاتف.",
    "Holding...": "استمر بالضغط...",
    "Gone. Nothing is left on this phone.": "تم المسح. لم يبق شيء على هذا الهاتف.",
    "A phone walked by and your phone carried one sealed envelope for it.": "مرّ هاتف قريب وحمل هاتفك له مظروفاً مختوماً.",
    "Wasel comes in 20 languages. Switch to Arabic.": "وصل يأتي بعشرين لغة. بدّل إلى العربية.",
    "Wasel comes in 20 languages. Switch to English.": "وصل يأتي بعشرين لغة. بدّل إلى الإنجليزية.",
    "The whole app flips left to right.": "التطبيق كله يتحوّل من اليسار إلى اليمين.",
    "Your turn. The phone is live: tap anything, or pick another story.": "دورك الآن. الهاتف يعمل فعلاً: المس أي شيء أو اختر قصة أخرى."
  });
  var root = scr.closest(".rp");

  // ── strings ─────────────────────────────────────────────
  var TX = {
    en: {
      morning: "Good morning, ", around: function (n) { return n + " around"; }, hidden: "Hidden", addFriend: "Add friend",
      aroundYou: "Around you", carrying: function (n) { return "Carrying " + n + " for others"; }, helping: "Your phone is helping",
      chats: "Chats", game: "Game", safe: "Safe", me: "Me", enc: "Encrypted end to end. Only the two of you can read this.",
      say: "Say something…", oor: "Out of range", nearby: "Nearby", away: "Away · notes will wait", way: "On the way · via other phones",
      delivered: "Delivered", via: function (n) { return "Delivered via " + n + " phones"; }, arrived: "arrived with a friend",
      ok: "ok", omw: "on my way", wait: "wait for me", gate: "I'm at the gate", voice: "Voice note", rec: "Recording… tap to send",
      safeT: "Safe check-in", safeS: "Tell the people you love you're OK.", imsafe: "I'm safe", sent: "Sent",
      sendsN: function (n) { return "Sends one note to " + n + " contacts"; }, sendsAll: "Sends one note to everyone nearby",
      mine: "My contacts", every: "Everyone nearby", myCode: "My code", scanCode: "Scan a code", heard: "Heard from",
      stealth: "Stealth mode", stealthD: "Receive messages without showing your device.", lang: "Language",
      area: "Area channels", areaD: "Off by default. Area posts are public.", fresh: "Fresh start",
      freshD: "Hold to wipe keys, chats and contacts.", holding: "Keep holding to confirm", wiped: "Wiped. Nothing is left on this phone.",
      addT: "Add a friend", addD: "Meet in person and scan their code. This also protects you from impostors.",
      scanning: "Scanning…", added: function (n) { return n + " added · verified in person"; }, pigeon: "Carrier Pigeon",
      pigeonD: "16 worlds · local multiplayer races", play: "Play", preview: "The game runs in the real app.",
      none: "No chats yet.", restore: "Restore demo data", helped: "Carried 1 sealed envelope. You can't read it.", close: "Close",
      you: "You", sentSafe: "Safe note sent. Mom's copy is hopping via other phones.", name: "Layla", meT: "Me", synth: "Demo profile · synthetic"
    },
    ar: {
      morning: "صباح الخير يا ", around: function (n) { return n + " حولك"; }, hidden: "مخفي", addFriend: "إضافة صديق",
      aroundYou: "حولك", carrying: function (n) { return "تحمل " + n + " للآخرين"; }, helping: "هاتفك يساعد",
      chats: "المحادثات", game: "اللعبة", safe: "أمان", me: "أنا", enc: "مشفرة من طرف إلى طرف. أنتما فقط من يقرأها.",
      say: "اكتب شيئاً…", oor: "خارج النطاق", nearby: "قريب", away: "بعيد · ستنتظر الرسائل", way: "في الطريق · عبر هواتف أخرى",
      delivered: "وصلت", via: function (n) { return "وصلت عبر " + n + " هواتف"; }, arrived: "وصلت مع صديق",
      ok: "تمام", omw: "في الطريق", wait: "انتظرني", gate: "أنا عند البوابة", voice: "رسالة صوتية", rec: "جارٍ التسجيل… اضغط للإرسال",
      safeT: "تأكيد السلامة", safeS: "أخبر من تحب أنك بخير.", imsafe: "أنا بخير", sent: "تم الإرسال",
      sendsN: function (n) { return "يرسل رسالة إلى " + n + " من جهات اتصالك"; }, sendsAll: "يرسل رسالة لكل من حولك",
      mine: "جهاتي", every: "كل من حولي", myCode: "رمزي", scanCode: "امسح رمزاً", heard: "وصلني من",
      stealth: "وضع التخفي", stealthD: "استقبل الرسائل دون إظهار جهازك.", lang: "اللغة",
      area: "قنوات المنطقة", areaD: "متوقفة افتراضياً. منشورات المنطقة عامة.", fresh: "بداية جديدة",
      freshD: "اضغط مطولاً لمسح المفاتيح والمحادثات وجهات الاتصال.", holding: "استمر بالضغط للتأكيد", wiped: "تم المسح. لم يبق شيء على هذا الهاتف.",
      addT: "إضافة صديق", addD: "التقيا شخصياً وامسح رمزه. هذا يحميك أيضاً من الانتحال.",
      scanning: "جارٍ المسح…", added: function (n) { return "تمت إضافة " + n + " · تم التحقق شخصياً"; }, pigeon: "الحمامة الزاجلة",
      pigeonD: "16 عالماً · سباقات محلية متعددة اللاعبين", play: "العب", preview: "اللعبة تعمل في التطبيق الحقيقي.",
      none: "لا محادثات بعد.", restore: "استعادة بيانات العرض", helped: "حملت مظروفاً مختوماً. لا يمكنك قراءته.", close: "إغلاق",
      you: "أنت", sentSafe: "أُرسلت رسالة الأمان. نسخة ماما تقفز عبر هواتف أخرى.", name: "ليلى", meT: "أنا", synth: "ملف تجريبي · بيانات وهمية"
    }
  };
  var NAMES = { sara: { en: "Sara", ar: "سارة" }, mom: { en: "Mom", ar: "ماما" }, youssef: { en: "Youssef", ar: "يوسف" }, karim: { en: "Karim", ar: "كريم" }, nour: { en: "Nour", ar: "نور" } };
  var COLORS = { sara: "#cfe5a4", mom: "#e3eeb7", youssef: "#bfe3ec", karim: "#f1d4c0", nour: "#e5d4f3" };
  var S, timers = [], recT = null;

  function T(k) { return TX[S.lang][k]; }
  function nm(id) { return NAMES[id][S.lang]; }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearAll() { timers.forEach(clearTimeout); timers = []; clearInterval(recT); recT = null; }

  function fresh() {
    return {
      lang: PAGE_AR ? "ar" : "en", tab: "chats", chat: null, sheet: null, toast: null,
      friends: ["sara", "mom"], near: { sara: true, mom: false, youssef: true },
      msgs: {
        sara: [{ f: "them", text: "Great, I'm at the gate", ar: "رائع، أنا عند البوابة", t: "now" }],
        mom: [{ f: "them", text: "Are you home yet?", ar: "هل وصلت البيت؟", t: "2h" }]
      },
      unread: { sara: 1, mom: 0 }, carrying: 3, stealth: false, area: false, route: null,
      safeTo: "contacts", safeSent: false, heard: [{ id: "sara", t: "33d" }, { id: "mom", t: "33d" }],
      recording: false, recSec: 0, wiped: false
    };
  }
  function nearCount() { return S.stealth ? 0 : S.friends.filter(function (f) { return S.near[f]; }).length; }
  function totalUnread() { return Object.keys(S.unread).reduce(function (a, k) { return a + S.unread[k]; }, 0); }

  // ── icons ───────────────────────────────────────────────
  var IC = {
    chat: "M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    plane: "M3 12l18-8-6 16-3-7zM12 13l9-9",
    heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c0-3.4 3-6 7-6s7 2.6 7 6",
    mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v3",
    send: "M4 12l16-7-6 15-3-6.5z",
    back: "M15 5l-7 7 7 7",
    plus: "M12 5v14M5 12h14",
    check: "M5 12.5l4.5 4.5L19 7.5",
    qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z",
    x: "M6 6l12 12M18 6L6 18"
  };
  function ic(k, size, w) {
    return svg("svg", { viewBox: "0 0 24 24", width: size || 20, height: size || 20, fill: "none", stroke: "currentColor", "stroke-width": w || 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, svg("path", { d: IC[k] }));
  }
  function avatar(id, big) {
    var a = el("span", "wl-av" + (big ? " big" : ""), nm(id).charAt(0));
    a.style.setProperty("background", COLORS[id]); return a;
  }
  function qr(seed) {
    var s = svg("svg", { viewBox: "0 0 21 21", "class": "wl-qr", "aria-hidden": "true", "shape-rendering": "crispEdges" });
    var x = seed;
    function rnd() { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }
    function finder(ox, oy) {
      s.appendChild(svg("rect", { x: ox, y: oy, width: 7, height: 7, fill: "currentColor" }));
      s.appendChild(svg("rect", { x: ox + 1, y: oy + 1, width: 5, height: 5, fill: "#fff" }));
      s.appendChild(svg("rect", { x: ox + 2, y: oy + 2, width: 3, height: 3, fill: "currentColor" }));
    }
    for (var r = 0; r < 21; r++) for (var c = 0; c < 21; c++) {
      var inF = (r < 8 && c < 8) || (r < 8 && c > 12) || (r > 12 && c < 8);
      if (!inF && rnd() > 0.52) s.appendChild(svg("rect", { x: c, y: r, width: 1, height: 1, fill: "currentColor" }));
    }
    finder(0, 0); finder(14, 0); finder(0, 14);
    return s;
  }
  function wave(sec) {
    var s = svg("svg", { viewBox: "0 0 80 20", "class": "wl-wave", width: 80, height: 20, "aria-hidden": "true" });
    var hs = [6, 12, 8, 16, 10, 5, 14, 18, 9, 12, 6, 15, 8, 11, 5, 13];
    hs.forEach(function (h, i) { s.appendChild(svg("rect", { x: i * 5 + 1, y: (20 - h) / 2, width: 3, height: h, rx: 1.5, fill: "currentColor" })); });
    return s;
  }

  // ── build once ──────────────────────────────────────────
  var statusEl, headEl, bodyEl, navEl, chatEl, scrimEl, panelEl, toastEl, mainEl, run;
  function build() {
    scr.textContent = "";
    statusEl = el("div", "rp-status", [el("span", "", "9:41"), el("span", "rp-bat", "")]);
    headEl = el("div", "rp-head wl-head");
    bodyEl = el("div", "rp-body");
    mainEl = el("div", "rp-main", [headEl, bodyEl]);
    navEl = el("nav", "rp-nav", null, { "aria-label": "Wasel" });
    chatEl = el("div", "wl-chat");
    scrimEl = el("div", "rp-scrim"); scrimEl.addEventListener("click", closeSheet);
    panelEl = el("div", "rp-panel");
    toastEl = el("div", "rp-toast", null, { role: "status" });
    [statusEl, mainEl, navEl, chatEl, scrimEl, panelEl, toastEl, run.cursor].forEach(function (n) { scr.appendChild(n); });
  }
  function reset() { clearAll(); S = fresh(); build(); render(); }

  // ── render ──────────────────────────────────────────────
  function render() {
    root.setAttribute("dir", S.lang === "ar" ? "rtl" : "ltr");
    root.setAttribute("lang", S.lang);
    headEl.textContent = ""; bodyEl.textContent = ""; navEl.textContent = "";
    ({ chats: viewChats, game: viewGame, safe: viewSafe, me: viewMe })[S.tab]();
    var tabs = [["chats", "chat", T("chats")], ["game", "plane", T("game")], ["safe", "heart", T("safe")], ["me", "user", T("me")]];
    put(navEl, tabs.map(function (t) {
      var b = btn("rp-tab wl-tab" + (S.tab === t[0] ? " on" : ""), [ic(t[1], 20), S.tab === t[0] ? el("span", "", t[2]) : null], function () { S.tab = t[0]; S.chat = null; render(); }, "tab-" + t[0]);
      b.setAttribute("aria-label", t[2]);
      if (t[0] === "chats" && totalUnread() > 0) b.appendChild(el("i", "wl-dot", String(totalUnread())));
      return b;
    }));
    renderChat(); renderSheet(); renderToast();
  }

  function viewChats() {
    var n = nearCount();
    put(headEl, [el("div", "wl-greet", [el("small", "", T("morning") + T("name")), el("h4", "rp-title wl-logo", "wasel")]), el("span", "rp-grow"),
      el("span", "wl-pill", [el("i", "wl-on" + (S.stealth ? " off" : "")), S.stealth ? T("hidden") : T("around")(n)], { "data-t": "around" })]);
    var row = [btn("wl-fr", [el("span", "wl-av add", ic("plus", 18)), el("small", "", T("addFriend"))], function () { S.sheet = "add"; render(); }, "add-friend")];
    S.friends.forEach(function (id) { row.push(btn("wl-fr", [avatar(id), el("small", "", nm(id))], function () { openChat(id); }, "fr-" + id)); });
    put(bodyEl, el("div", "wl-frs", row));
    put(bodyEl, [el("h5", "wl-h", T("aroundYou")),
      el("div", "wl-carry" + (S.flash ? " flash" : ""), [el("b", "", T("carrying")(S.carrying)), el("small", "", T("helping"))], { "data-t": "carry" }),
      el("h5", "wl-h", T("chats"))]);
    if (!S.friends.length) {
      put(bodyEl, [el("p", "rp-empty", S.wiped ? T("wiped") : T("none")), S.wiped ? btn("rp-pill", T("restore"), function () { reset(); }, "restore") : null]);
      return;
    }
    S.friends.forEach(function (id) {
      var ms = S.msgs[id] || [], last = ms[ms.length - 1];
      var prev = last ? (last.voice ? T("voice") : (S.lang === "ar" && last.ar ? last.ar : last.text)) : "";
      var r = btn("wl-row", [el("span", "wl-avw", [avatar(id, true), S.near[id] && !S.stealth ? el("i", "wl-near") : null]),
        el("span", "wl-rt", [el("b", "", nm(id)), el("small", "", prev)]),
        el("span", "wl-rr", [el("small", "", last ? last.t || "now" : ""), S.unread[id] ? el("i", "wl-badge", String(S.unread[id])) : null])], function () { openChat(id); }, "chat-" + id);
      bodyEl.appendChild(r);
    });
  }

  function viewGame() {
    put(headEl, [el("h4", "rp-title", T("pigeon"))]);
    put(bodyEl, el("div", "wl-game", [el("img", "wl-pig", null, { src: "/assets/img/pigeon.svg", alt: "", width: "120", height: "120" }), el("b", "", T("pigeon")), el("small", "", T("pigeonD")),
      btn("wl-cta", T("play"), function () { toast(T("preview")); }, "play")]));
  }

  function viewSafe() {
    put(headEl, [el("div", "wl-greet", [el("h4", "rp-title", T("safeT")), el("small", "", T("safeS"))])]);
    var big = btn("wl-safe" + (S.safeSent ? " done" : ""), [ic("check", 44, 2.6), el("b", "", S.safeSent ? T("sent") : T("imsafe"))], sendSafe, "safe");
    var n = S.friends.length;
    put(bodyEl, [el("div", "wl-rings", [el("i"), el("i"), big]),
      el("p", "wl-sends", S.safeTo === "contacts" ? T("sendsN")(n) : T("sendsAll")),
      el("div", "rp-seg wl-seg", [["contacts", T("mine")], ["nearby", T("every")]].map(function (o) {
        return btn("rp-seg-b" + (S.safeTo === o[0] ? " on" : ""), o[1], function () { S.safeTo = o[0]; render(); }, "seg-" + o[0]);
      })),
      el("div", "wl-two", [btn("wl-tile", [ic("qr", 20), el("span", "", T("myCode"))], function () { S.sheet = "add"; render(); }, "my-code"), btn("wl-tile", [ic("qr", 20), el("span", "", T("scanCode"))], function () { startScan(); }, "scan-tile")]),
      el("h5", "wl-h", T("heard"))]);
    S.heard.forEach(function (h) {
      bodyEl.appendChild(el("div", "wl-heard", [avatar(h.id), el("b", "", nm(h.id)), el("small", "", h.t)]));
    });
  }

  function viewMe() {
    put(headEl, [el("h4", "rp-title", T("meT"))]);
    var sw = function (on, fn, t) { return btn("rp-sw" + (on ? " on" : ""), el("i"), fn, t); };
    put(bodyEl, [
      el("div", "wl-me", [avatar("sara", true), el("span", "wl-rt", [el("b", "", T("name")), el("small", "", T("synth"))])]),
      el("div", "rp-set", [el("span", "wl-rt", [el("b", "", T("stealth")), el("small", "", T("stealthD"))]), sw(S.stealth, function () { S.stealth = !S.stealth; render(); }, "stealth")]),
      el("div", "rp-set", [el("span", "wl-rt", [el("b", "", T("area")), el("small", "", T("areaD"))]), sw(S.area, function () { S.area = !S.area; render(); }, "area")]),
      el("div", "rp-set", [el("b", "", T("lang")), el("span", "rp-seg", [["en", "English"], ["ar", "العربية"]].map(function (o) {
        return btn("rp-seg-b" + (S.lang === o[0] ? " on" : ""), o[1], function () { S.lang = o[0]; render(); }, "lang-" + o[0]);
      }))]),
      holdBtn()
    ]);
  }

  function holdBtn() {
    var tm = null;
    var b = btn("wl-hold", [el("i", "wl-hold-fill"), el("span", "wl-hold-t", [el("b", "", T("fresh")), el("small", "", T("freshD"))])], null, "fresh");
    function stop() { clearTimeout(tm); b.classList.remove("holding"); }
    b.addEventListener("pointerdown", function (e) { if (!e.isTrusted) return; b.classList.add("holding"); tm = setTimeout(wipe, 1300); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, stop); });
    b.addEventListener("click", function (e) {
      if (e.isTrusted) { if (!S.wiped) toast(T("holding")); return; }
      b.classList.add("holding"); later(wipe, 1200);
    });
    return b;
  }
  function wipe() {
    var lang = S.lang;
    S = fresh(); S.lang = lang; S.friends = []; S.msgs = {}; S.unread = {}; S.heard = []; S.carrying = 0; S.wiped = true; S.tab = "chats";
    render(); toast(T("wiped"));
  }

  // ── chat ────────────────────────────────────────────────
  function openChat(id) { S.chat = id; S.unread[id] = 0; render(); }
  function renderChat() {
    chatEl.textContent = ""; chatEl.classList.toggle("on", !!S.chat);
    if (!S.chat) return;
    var id = S.chat, near = S.near[id] && !S.stealth, ms = S.msgs[id] || [];
    var head = el("div", "wl-ch-head", [btn("rp-hbtn", ic("back", 20), function () { S.chat = null; render(); }, "back"), avatar(id),
      el("span", "wl-rt", [el("b", "", nm(id)), el("small", "", near ? T("nearby") : T("away"))])]);
    chatEl.appendChild(head);
    chatEl.appendChild(routeStrip(id, near));
    var list = el("div", "wl-msgs");
    list.appendChild(el("p", "wl-enc", [ic("check", 12, 2.6), " " + T("enc")]));
    ms.forEach(function (m) {
      var b = el("div", "wl-b " + (m.f === "me" ? "me" : "them"), m.voice ? [wave(), el("small", "", "0:0" + m.voice)] : (S.lang === "ar" && m.ar ? m.ar : m.text));
      list.appendChild(b);
      if (m.f === "me" && m.st === "way") list.appendChild(el("div", "wl-tag way", [ic("send", 12, 2.2), " " + T("way")], { "data-t": "way" }));
      if (m.f === "me" && m.st === "delivered" && m.hops) list.appendChild(el("div", "wl-tag ok", [ic("check", 12, 2.6), " " + T("via")(m.hops)], { "data-t": "delivered" }));
      if (m.f === "them" && m.note) list.appendChild(el("small", "wl-note", T("arrived")));
    });
    chatEl.appendChild(list);
    var chips = el("div", "rp-chips wl-quick", [["ok", "ok"], ["omw", "omw"], ["wait", "wait"], ["gate", "gate"]].map(function (c) {
      return btn("rp-chip", T(c[1]), function () { send(id, { text: TX.en[c[1]], ar: TX.ar[c[1]] }); }, "q-" + c[0]);
    }));
    var input = el("input", "wl-in", null, { type: "text", placeholder: T("say"), "aria-label": T("say"), autocomplete: "off" });
    var mic = btn("wl-mic" + (S.recording ? " rec" : ""), ic("mic", 20), toggleRec, "mic");
    var snd = btn("wl-mic", ic("send", 18), function () { sendText(id, input); }, "send"); snd.hidden = true;
    input.addEventListener("input", function () { snd.hidden = !input.value.trim(); mic.hidden = !snd.hidden; });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") sendText(id, input); });
    chatEl.appendChild(chips);
    chatEl.appendChild(el("div", "wl-compose", S.recording ? [el("span", "wl-recbar", [el("i"), T("rec") + " 0:0" + S.recSec]), mic] : [input, mic, snd]));
    list.scrollTop = list.scrollHeight;
  }
  function routeStrip(id, near) {
    var nodes = near ? [T("you"), nm(id)] : [T("you"), nm("karim"), nm("nour"), nm(id)];
    var step = S.route && S.route.chat === id ? S.route.step : -1;
    var kids = [];
    nodes.forEach(function (n, i) {
      var lit = step >= i || (near && i < 2);
      kids.push(el("span", "wl-n" + (lit ? " on" : "") + (step === i ? " now" : ""), n));
      if (i < nodes.length - 1) kids.push(el("i", "wl-ln" + (near || step > i ? " on" : "")));
    });
    if (!near && step < 0) { kids = [el("span", "wl-n on", T("you")), el("i", "wl-ln"), el("span", "wl-n oor", T("oor")), el("i", "wl-ln"), el("span", "wl-n", nm(id))]; }
    return el("div", "wl-route", kids, { "data-t": "route" });
  }
  function nowT() { return "now"; }
  function send(id, c) {
    var near = S.near[id] && !S.stealth;
    var m = { f: "me", text: c.text, ar: c.ar, voice: c.voice, t: nowT(), st: near ? "delivered" : "way" };
    (S.msgs[id] = S.msgs[id] || []).push(m);
    if (near) { later(function () { reply(id, 0); }, 900); render(); return; }
    S.route = { chat: id, step: 0 };
    [1, 2, 3].forEach(function (st) {
      later(function () {
        S.route = { chat: id, step: st };
        if (st === 3) { m.st = "delivered"; m.hops = 2; later(function () { reply(id, 2); }, 1300); }
        render();
      }, 800 * st);
    });
    render();
  }
  function reply(id, hops) {
    if (!S.msgs[id]) return;
    S.msgs[id].push({ f: "them", text: id === "mom" ? "Thank God" : id === "youssef" ? "Nice to meet you" : "See you soon", ar: id === "mom" ? "الحمد لله" : id === "youssef" ? "سعيد بلقائك" : "أراك قريباً", t: "now", note: hops > 0 });
    render();
  }
  function sendText(id, input) { var v = input.value.trim(); if (!v) return; send(id, { text: v, ar: v }); }
  function toggleRec() {
    if (!S.recording) {
      S.recording = true; S.recSec = 0; clearInterval(recT);
      recT = setInterval(function () { S.recSec = Math.min(9, S.recSec + 1); var b = chatEl.querySelector(".wl-recbar"); if (b) b.lastChild.nodeValue = T("rec") + " 0:0" + S.recSec; }, 1000);
      render(); return;
    }
    clearInterval(recT); var d = Math.max(2, S.recSec); S.recording = false; send(S.chat, { voice: d }); }

  // ── safe, scan, carry ───────────────────────────────────
  function sendSafe() {
    if (S.safeSent) return;
    S.safeSent = true; render(); toast(T("sentSafe"));
    later(function () { S.heard.unshift({ id: "sara", t: "now" }); if (S.tab === "safe") render(); }, 1400);
  }
  function startScan() { S.sheet = "scan"; render(); later(function () { if (S.sheet !== "scan") return; if (S.friends.indexOf("youssef") < 0) { S.friends.push("youssef"); S.msgs.youssef = []; S.unread.youssef = 0; } S.sheet = null; render(); toast(T("added")(nm("youssef"))); }, 1900); }
  function simPhone() {
    if (S.stealth) { S.stealth = false; }
    S.carrying++; S.flash = true; render(); toast(T("helped"));
    later(function () { S.flash = false; render(); }, 1200);
  }

  // ── sheet / toast ───────────────────────────────────────
  function closeSheet() { S.sheet = null; render(); }
  function renderSheet() {
    var open = !!S.sheet;
    scrimEl.classList.toggle("open", open); panelEl.classList.toggle("open", open);
    if (!open) return;
    panelEl.textContent = "";
    var head = el("div", "rp-sh-head", [el("span", "rp-grab"), el("b", "", S.sheet === "scan" ? T("scanning") : T("addT")), btn("rp-x", ic("x", 14), closeSheet, "close")]);
    panelEl.appendChild(head);
    if (S.sheet === "add") {
      put(panelEl, [el("p", "rp-note", T("addD")), el("div", "wl-qrbox", qr(7)), el("small", "wl-syn", T("synth")),
        btn("wl-cta", [ic("qr", 18), " " + T("scanCode")], startScan, "scan")]);
    } else {
      put(panelEl, [el("div", "wl-qrbox scanning", [qr(21), el("i", "wl-scanline")]), el("small", "wl-syn", T("scanning"))]);
    }
  }
  var toastT;
  function toast(text) { S.toast = text; clearTimeout(toastT); toastT = setTimeout(function () { S.toast = null; renderToast(); }, 3800); renderToast(); }
  function renderToast() { toastEl.textContent = ""; toastEl.classList.toggle("on", !!S.toast); if (S.toast) toastEl.appendChild(el("span", "", S.toast)); }

  // ── stories ─────────────────────────────────────────────
  var SC = {
    mesh: { steps: [
      ["do", function () { reset(); }, 300],
      ["say", "Mom is out of Bluetooth range. No signal anywhere. Open her chat.", 1500],
      ["tap", '[data-t="chat-mom"]'],
      ["say", "Her phone is far away, so notes will wait. Send a quick one.", 1500],
      ["tap", '[data-t="q-gate"]'],
      ["say", "It's sealed on your phone, then handed to nearby phones that carry it onward. They can't read it.", 2600],
      ["say", "Hop by hop, through two other people's phones...", 2000],
      ["say", "Delivered, with a reply that came back the same way.", 2600]
    ] },
    voice: { steps: [
      ["do", function () { reset(); S.chat = "sara"; render(); }, 300],
      ["say", "Voice notes work the same way. Tap the mic to record.", 1400],
      ["tap", '[data-t="mic"]'],
      ["say", "Recording...", 2000],
      ["tap", '[data-t="mic"]'],
      ["say", "Sent as an encrypted voice note, only to Sara.", 2600]
    ] },
    friend: { steps: [
      ["do", function () { reset(); }, 300],
      ["say", "Add a friend in person. Tap Add friend.", 1400],
      ["tap", '[data-t="add-friend"]'],
      ["say", "You show your code or scan theirs. The code also protects you from impostors.", 2200],
      ["tap", '[data-t="scan"]'],
      ["say", "Scanning...", 1700],
      ["say", "Youssef is now in your circle, verified face to face.", 2400]
    ] },
    safe: { steps: [
      ["do", function () { reset(); S.tab = "safe"; render(); }, 300],
      ["say", "One big button: let the people you trust know you're okay.", 1600],
      ["tap", '[data-t="safe"]'],
      ["say", "One note goes to your contacts. Mom's copy hops through other phones. Replies show up under Heard from.", 3200]
    ] },
    carry: { steps: [
      ["do", function () { reset(); }, 300],
      ["say", "Your phone helps others too: it's carrying 3 sealed notes right now.", 2000],
      ["do", function () { simPhone(); }, 300],
      ["say", "Another phone walks by. Your phone picks up one more envelope and passes it on. You can't read it, and neither can anyone relaying it.", 3600]
    ] },
    stealth: { steps: [
      ["do", function () { reset(); S.tab = "me"; render(); }, 300],
      ["say", "Stealth mode lets you receive messages without showing your device to others.", 2000],
      ["tap", '[data-t="stealth"]'],
      ["do", function () { S.tab = "chats"; render(); }, 300],
      ["say", "Your phone is hidden. The nearby count drops to Hidden.", 2600]
    ] },
    ar: { steps: [
      ["do", function () { reset(); S.tab = "me"; render(); }, 300],
      ["say", PAGE_AR ? "Wasel comes in 20 languages. Switch to English." : "Wasel comes in 20 languages. Switch to Arabic.", 1500],
      ["tap", '[data-t="lang-' + OTHER + '"]'],
      ["do", function () { S.tab = "chats"; render(); }, 300],
      ["say", PAGE_AR ? "The whole app flips left to right." : "The whole app flips right to left.", 2600]
    ] },
    fresh: { steps: [
      ["do", function () { reset(); S.tab = "me"; render(); }, 300],
      ["say", "One hold-to-confirm action wipes keys, chats and contacts from the phone.", 2000],
      ["tap", '[data-t="fresh"]'],
      ["say", "Holding...", 1500],
      ["say", "Gone. Nothing is left on this phone.", 2400]
    ] }
  };

  run = K.runner({ scr: scr, scenarios: SC, reset: reset, idle: "Your turn. The phone is live: tap anything, or pick another story." });
  var sim = document.getElementById("demo-sim");
  if (sim) sim.addEventListener("click", function () { if (run.isRunning()) run.stop(); simPhone(); run.say("A phone walked by and your phone carried one sealed envelope for it.", 0, 0); });
  reset();
  window.WaselDemo = { play: run.play };
})();
