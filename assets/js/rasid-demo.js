/* Rasid live demo: a working, tappable copy of the app UI running on synthetic data.
   Everything lives in memory; nothing is stored or sent. DOM is built with createElement and
   positioned through CSSOM only, so the strict CSP (no inline styles/scripts) holds. */
(function () {
  "use strict";
  var scr = document.getElementById("rp-screen");
  if (!scr) return;
  var NS = "http://www.w3.org/2000/svg";

  // ── i18n ────────────────────────────────────────────────
  var L = {
    en: {
      home: "Home", activity: "Activity", accounts: "Accounts", reports: "Reports", allAcc: "All Accounts",
      across: function (n) { return "across " + n + " accounts"; }, egp: "EGP",
      grpCash: "Cash", grpBank: "Banks", grpWallet: "E-Wallets", review: "Needs review", reviewEmpty: "All caught up",
      reviewSub: function (n) { return n + (n === 1 ? " message waiting" : " messages waiting"); },
      approve: "Approve", pickCat: "Pick a category to approve", lowConf: "Needs a look", conf: "confidence",
      queueTitle: "Review queue", queueEmpty: "Nothing waiting. New bank messages show up here first.",
      expense: "Expense", income: "Income", transfer: "Transfer", from: "From", to: "To",
      saveExp: "Save expense", saveInc: "Save income", saveXfer: "Save transfer", today: "Today", yesterday: "Yesterday",
      ago: function (n) { return n + " days ago"; }, out: "Money out", inn: "Money in",
      changeCat: "Change category", refund: "Record refund", del: "Delete", undo: "Undo", deleted: "Deleted",
      refunded: "Refund recorded", refundedTag: "Refunded", refundOf: "Refund", adj: "Adjustment", xfer: "Transfer",
      settings: "Settings", language: "Language", digits: "Digits", west: "123", east: "١٢٣", hide: "Hide balances",
      lockNow: "Lock now", lockT: "Enter PIN", lockHint: "Demo PIN: 1234", backup: "Export encrypted backup",
      exported: "Backup exported (demo)", reconcile: "Reconcile", realBal: "Enter the real balance",
      neverRec: "Never reconciled", recNow: "Reconciled just now", adjDone: "Adjustment recorded", matches: "Balance already matches",
      adjNote: "Adjustments change this balance but stay out of your reports.", current: "Current balance",
      spendBy: "Spending by category", trend: "Six-month trend", savings: "Savings rate", insights: "Insights",
      thisMonth: "This month", net: "Net spending", balNote: "Balance = starting balance + credits − debits + adjustments",
      added: "Saved", approved: "Posted to ledger", skipTip: "Tap anything. It all works.", total: "Total",
      noTx: "No activity yet", account: "Account", date: "Date", sms: "Bank message", reset: "Reset",
      insBig: function (c, p) { return c + " is your biggest category (" + p + "%)."; },
      insSave: function (p) { return "You kept " + p + "% of your income this month."; },
      insAdj: "Adjustments are excluded from these totals.", insRef: "Refunds reduce net spending; they don't count as income.",
      monthName: "This month", notif: "New bank message", notifTap: "Tap to review"
    },
    ar: {
      home: "الرئيسية", activity: "النشاط", accounts: "الحسابات", reports: "التقارير", allAcc: "كل الحسابات",
      across: function (n) { return "عبر " + n + " حسابات"; }, egp: "ج.م",
      grpCash: "نقد", grpBank: "البنوك", grpWallet: "المحافظ الإلكترونية", review: "بانتظار المراجعة", reviewEmpty: "لا شيء معلّق",
      reviewSub: function (n) { return n + " رسائل بانتظارك"; },
      approve: "اعتماد", pickCat: "اختر فئة للاعتماد", lowConf: "تحتاج نظرة", conf: "ثقة",
      queueTitle: "قائمة المراجعة", queueEmpty: "لا شيء معلّق. رسائل البنك الجديدة تظهر هنا أولاً.",
      expense: "مصروف", income: "دخل", transfer: "تحويل", from: "من", to: "إلى",
      saveExp: "حفظ المصروف", saveInc: "حفظ الدخل", saveXfer: "حفظ التحويل", today: "اليوم", yesterday: "أمس",
      ago: function (n) { return "قبل " + n + " أيام"; }, out: "خارج", inn: "داخل",
      changeCat: "تغيير الفئة", refund: "تسجيل استرداد", del: "حذف", undo: "تراجع", deleted: "تم الحذف",
      refunded: "تم تسجيل الاسترداد", refundedTag: "مُسترد", refundOf: "استرداد", adj: "تسوية", xfer: "تحويل",
      settings: "الإعدادات", language: "اللغة", digits: "الأرقام", west: "123", east: "١٢٣", hide: "إخفاء الأرصدة",
      lockNow: "قفل الآن", lockT: "أدخل الرقم السري", lockHint: "الرقم التجريبي: 1234", backup: "تصدير نسخة مشفّرة",
      exported: "تم التصدير (تجريبي)", reconcile: "مطابقة الرصيد", realBal: "أدخل الرصيد الفعلي",
      neverRec: "لم تتم المطابقة", recNow: "تمت المطابقة الآن", adjDone: "تم تسجيل تسوية", matches: "الرصيد مطابق بالفعل",
      adjNote: "التسويات تغيّر الرصيد لكنها لا تدخل في التقارير.", current: "الرصيد الحالي",
      spendBy: "المصروفات حسب الفئة", trend: "اتجاه ستة أشهر", savings: "نسبة الادخار", insights: "ملاحظات",
      thisMonth: "هذا الشهر", net: "صافي الإنفاق", balNote: "الرصيد = الرصيد الابتدائي + الداخل − الخارج + التسويات",
      added: "تم الحفظ", approved: "تم الترحيل إلى الدفتر", skipTip: "اضغط على أي شيء. كله يعمل.", total: "الإجمالي",
      noTx: "لا يوجد نشاط", account: "الحساب", date: "التاريخ", sms: "رسالة البنك", reset: "إعادة",
      insBig: function (c, p) { return c + " هي أكبر فئة (" + p + "%)."; },
      insSave: function (p) { return "احتفظت بنسبة " + p + "% من دخلك هذا الشهر."; },
      insAdj: "التسويات مستبعدة من هذه الإجماليات.", insRef: "الاسترداد يقلّل صافي الإنفاق ولا يُحسب دخلاً.",
      monthName: "هذا الشهر", notif: "رسالة بنك جديدة", notifTap: "اضغط للمراجعة"
    }
  };
  var ACC = {
    cash: { en: "Cash", ar: "محفظة كاش (Cash)", g: "grpCash", k: "cash", bg: "#e3efe4", fg: "#2f7d3a" },
    cib: { en: "CIB", ar: "بنك CIB", g: "grpBank", k: "bank", bg: "#e0ebf8", fg: "#1f5fa8" },
    vcash: { en: "Vodafone Cash", ar: "فودافون كاش", g: "grpWallet", k: "phone", bg: "#fde7dc", fg: "#d4530f" },
    insta: { en: "InstaPay", ar: "إنستاباي", g: "grpWallet", k: "phone", bg: "#ece0f2", fg: "#6b2fa0" }
  };
  var ACC_ORDER = ["cash", "cib", "vcash", "insta"];
  var CAT = {
    food: { en: "Food & Groceries", ar: "طعام وبقالة", c: "#d9651b" },
    transport: { en: "Transportation", ar: "مواصلات", c: "#1f6fb5" },
    housing: { en: "Housing & Rent", ar: "سكن وإيجار", c: "#6b2fa0" },
    bills: { en: "Bills & Utilities", ar: "فواتير ومرافق", c: "#c58a12" },
    shopping: { en: "Shopping", ar: "تسوق", c: "#b0185e" },
    health: { en: "Health & Medical", ar: "صحة وعلاج", c: "#c62828" }
  };
  var CAT_ORDER = ["food", "transport", "housing", "bills", "shopping", "health"];
  var PRIOR = [231000, 289000, 254000, 312000, 276000]; // earlier months, synthetic, in piastres
  var SMS_POOL = [
    { acc: "cib", amt: 25000, merchant: "Example Market", cat: "food", conf: 94, text: "Card purchase 250.00 EGP at EXAMPLE MARKET. Available balance 48,350.00 EGP." },
    { acc: "insta", amt: 7500, merchant: "Example Ride", cat: "transport", conf: 91, text: "InstaPay: you paid 75.00 EGP to EXAMPLE RIDE." },
    { acc: "cib", amt: 31000, merchant: "Example Pharmacy", cat: "health", conf: 90, text: "Card purchase 310.00 EGP at EXAMPLE PHARMACY." },
    { acc: "vcash", amt: 18000, merchant: "Example Telecom", cat: "bills", conf: 96, text: "Vodafone Cash: you paid 180.00 EGP to EXAMPLE TELECOM." }
  ];

  // Arabic captions for the guided stories (the page language decides)
  var PAGE_AR = document.documentElement.lang === "ar";
  var AR = {
    "It's a normal day. Rasid is on the home screen.": "يوم عادي. رصيد على الشاشة الرئيسية.",
    "A bank message lands. Rasid reads it on the phone. It never leaves it.": "وصلت رسالة من البنك. يقرؤها رصيد على الهاتف ولا تغادره أبداً.",
    "Merchant, amount, account and category are already filled in, with a confidence score.": "التاجر والمبلغ والحساب والفئة معبّأة مسبقاً، مع درجة ثقة.",
    "Approved. CIB is now 48,350.00 EGP, derived from the ledger, never typed in.": "تم الاعتماد. رصيد CIB الآن 48,350.00 جنيه، مشتق من الدفتر ولم يُكتب يدوياً.",
    "Bought a coffee with cash? Tap the amber button.": "اشتريت قهوة نقداً؟ المس الزر العنبري.",
    "Type the amount.": "اكتب المبلغ.",
    "Pick a category. Cash is already the account.": "اختر الفئة. الحساب هو النقد مسبقاً.",
    "Saved. Cash dropped by 45.00 EGP, right at the top of your activity.": "تم الحفظ. انخفض النقد 45.00 جنيه، وظهرت المعاملة في أعلى نشاطك.",
    "Total across all accounts: 60,100.00 EGP. Remember it.": "إجمالي كل الحسابات: 60,100.00 جنيه. تذكّره.",
    "Send 500 from CIB to Vodafone Cash.": "حوّل 500 من CIB إلى فودافون كاش.",
    "A transfer is one record. The total is still exactly 60,100.00 EGP.": "التحويل سجل واحد. والإجمالي ما زال 60,100.00 جنيه بالضبط.",
    "Returned the market shopping? Open that transaction.": "أرجعت مشتريات السوق؟ افتح تلك المعاملة.",
    "The refund links to the original and lowers food spending. It is not counted as income.": "يرتبط الاسترداد بالأصل ويخفض إنفاق الطعام، ولا يُحسب دخلاً.",
    "Your wallet actually holds 3,200, not 3,250. Open Cash.": "محفظتك فيها فعلياً 3,200 لا 3,250. افتح النقد.",
    "Type the real balance.": "اكتب الرصيد الفعلي.",
    "One adjustment of −50.00 EGP is recorded. Reports ignore it, so your spending stays honest.": "سُجّلت تسوية واحدة بمقدار −50.00 جنيه. التقارير تتجاهلها فيبقى إنفاقك صادقاً.",
    "Every approved transaction feeds this month's report.": "كل معاملة معتمدة تغذّي تقرير هذا الشهر.",
    "Tap a category to focus it. Insights are written in plain words, and everything is computed on the phone.": "المس فئة لتركّز عليها. الملاحظات مكتوبة بكلمات بسيطة، وكل شيء يُحسب على الهاتف.",
    "Open settings from the gear.": "افتح الإعدادات من الترس.",
    "Balances are hidden for anyone looking over your shoulder.": "الأرصدة مخفية عمّن ينظر من فوق كتفك.",
    "Locked behind a PIN (and biometrics on a real phone). Demo PIN: 1234.": "مقفل برمز PIN (وبالبصمة على الهاتف الحقيقي). الرمز التجريبي: 1234.",
    "Unlocked. Balances stay hidden until you say so.": "تم الفتح. تبقى الأرصدة مخفية حتى تطلب إظهارها.",
    "Your turn. The phone is live: tap anything, or pick another story.": "دورك الآن. الهاتف يعمل فعلاً: المس أي شيء أو اختر قصة أخرى.",
    "You're in control. Everything works.": "أنت المتحكّم الآن. كل شيء يعمل.",
    "A synthetic bank message arrived. Tap the banner to review it.": "وصلت رسالة بنك وهمية. المس الإشعار لمراجعتها."
  };
  function TR(t) { return PAGE_AR && AR[t] ? AR[t] : t; }

  // ── state ───────────────────────────────────────────────
  var S, qid, txid, poolI;
  function fresh() {
    var tx = [
      { id: "t1", type: "out", amt: 32050, acc: "cash", cat: "health", title: "Pharmacy", day: 0 },
      { id: "t2", type: "out", amt: 18000, acc: "cash", cat: "food", title: "Corner Shop", day: 1 },
      { id: "t3", type: "out", amt: 6500, acc: "cash", cat: "transport", title: "Ride", day: 1 },
      { id: "t4", type: "out", amt: 42000, acc: "cib", cat: "food", title: "Example Market", day: 2 },
      { id: "t5", type: "out", amt: 55000, acc: "cib", cat: "bills", title: "Example Telecom", day: 3 },
      { id: "t6", type: "out", amt: 14000, acc: "insta", cat: "shopping", title: "Online Store", day: 4 },
      { id: "t7", type: "out", amt: 9500, acc: "cash", cat: "food", title: "Cafe", day: 5 },
      { id: "t8", type: "out", amt: 12000, acc: "cash", cat: "transport", title: "Metro Top-up", day: 6 },
      { id: "t9", type: "out", amt: 85000, acc: "vcash", cat: "shopping", title: "Clothes", day: 7 },
      { id: "t10", type: "in", amt: 650000, acc: "cib", title: "Salary (example)", day: 8 }
    ];
    var target = { cash: 325000, cib: 4860000, vcash: 185000, insta: 640000 };
    S = { lang: PAGE_AR ? "ar" : "en", digits: "west", hide: false, tab: "home", tx: tx, start: {}, rec: {}, queue: [], sheet: null, add: null, focus: null, locked: false, pin: "", notif: null, toast: null, detail: null, accSel: null, recAmt: "" };
    qid = 0; txid = 100; poolI = 0;
    ACC_ORDER.forEach(function (a) { S.start[a] = 0; });
    ACC_ORDER.forEach(function (a) { S.start[a] = target[a] - bal(a); });
    S.queue.push({ id: "q2", acc: "vcash", amt: 12000, merchant: "Example Cafe", cat: "food", conf: 86, text: "Vodafone Cash: you paid 120.00 EGP to EXAMPLE CAFE." });
    S.queue.push({ id: "q3", acc: "insta", amt: 8500, merchant: "Unknown merchant", cat: null, conf: 48, text: "InstaPay: payment 85.00 EGP at ???" });
  }
  function bal(a) {
    var b = S.start[a] || 0;
    S.tx.forEach(function (x) {
      if (x.deleted) return;
      if (x.type === "out" && x.acc === a) b -= x.amt;
      else if (x.type === "in" && x.acc === a) b += x.amt;
      else if (x.type === "xfer") { if (x.acc === a) b -= x.amt; if (x.to === a) b += x.amt; }
      else if (x.type === "adj" && x.acc === a) b += x.amt;
    });
    return b;
  }
  function totalBal() { return ACC_ORDER.reduce(function (s, a) { return s + bal(a); }, 0); }
  function report() {
    var cats = {}, spend = 0, inc = 0, hasAdj = false, hasRef = false;
    S.tx.forEach(function (x) {
      if (x.deleted) return;
      if (x.type === "out") { cats[x.cat] = (cats[x.cat] || 0) + x.amt; spend += x.amt; }
      else if (x.type === "in" && x.refundOf) { hasRef = true; cats[x.cat] = (cats[x.cat] || 0) - x.amt; spend -= x.amt; }
      else if (x.type === "in") inc += x.amt;
      else if (x.type === "adj") hasAdj = true;
    });
    return { cats: cats, spend: spend, inc: inc, hasAdj: hasAdj, hasRef: hasRef };
  }

  // ── helpers ─────────────────────────────────────────────
  function T(k) { var v = L[S.lang][k]; return v === undefined ? L.en[k] : v; }
  function dig(s) {
    if (S.digits !== "east") return s;
    return s.replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); }).replace(/,/g, "٬").replace(".", "٫");
  }
  function num(p) {
    var w = Math.floor(Math.abs(p) / 100), f = Math.abs(p) % 100;
    return dig(String(w).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + (f < 10 ? "0" : "") + f);
  }
  function money(p, signed) {
    if (S.hide) return "••••••";
    var sg = signed ? (p < 0 ? "−" : "+") : (p < 0 ? "−" : "");
    return sg + num(p) + " " + T("egp");
  }
  function plain(n) { return dig(String(n)); }
  function dayLabel(d) { return d === 0 ? T("today") : d === 1 ? T("yesterday") : T("ago")(d); }
  function aName(a) { return ACC[a][S.lang]; }
  function cName(c) { return CAT[c][S.lang]; }
  function el(tag, cls, kids, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    put(e, kids);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function put(e, k) {
    if (Array.isArray(k)) k.forEach(function (x) { put(e, x); });
    else if (k === null || k === undefined || k === false) return;
    else e.appendChild(typeof k === "object" ? k : document.createTextNode(String(k)));
  }
  function btn(cls, kids, fn, t) {
    var b = el("button", cls, kids, { type: "button" });
    if (t) b.setAttribute("data-t", t);
    b.addEventListener("click", fn);
    return b;
  }
  function svg(tag, attrs, kids) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    put(e, kids);
    return e;
  }
  function icon(kind, bg, fg) {
    var s = svg("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", stroke: fg, "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    if (kind === "cash") { s.appendChild(svg("rect", { x: "3", y: "6.5", width: "18", height: "11", rx: "2" })); s.appendChild(svg("circle", { cx: "12", cy: "12", r: "2.6" })); }
    else if (kind === "bank") { s.appendChild(svg("path", { d: "M3 9.5 12 4l9 5.5M5 20h14M6.5 11v6M12 11v6M17.5 11v6" })); }
    else { s.appendChild(svg("rect", { x: "7", y: "3", width: "10", height: "18", rx: "2.4" })); s.appendChild(svg("path", { d: "M11 17.5h2" })); }
    var w = el("span", "rp-ic", s); w.style.setProperty("background", bg); return w;
  }
  function catDot(c) { var d = el("i", "rp-dot"); d.style.setProperty("background", CAT[c].c); return d; }

  // ── render ──────────────────────────────────────────────
  var statusEl, headEl, bodyEl, navEl, panelEl, scrimEl, toastEl, notifEl, lockEl, curEl, mainEl;
  function build() {
    scr.textContent = "";
    statusEl = el("div", "rp-status", [el("span", "", "9:41"), el("span", "rp-bat", "")]);
    headEl = el("div", "rp-head");
    bodyEl = el("div", "rp-body");
    mainEl = el("div", "rp-main", [headEl, bodyEl]);
    navEl = el("nav", "rp-nav", null, { "aria-label": "Rasid" });
    scrimEl = el("div", "rp-scrim"); scrimEl.addEventListener("click", closeSheet);
    panelEl = el("div", "rp-panel");
    toastEl = el("div", "rp-toast", null, { role: "status" });
    notifEl = el("div", "rp-notif");
    lockEl = el("div", "rp-lock");
    curEl = el("div", "rp-cursor", null, { "aria-hidden": "true" });
    [statusEl, mainEl, navEl, scrimEl, panelEl, toastEl, notifEl, lockEl, curEl].forEach(function (n) { scr.appendChild(n); });
  }
  function setTab(t) { S.tab = t; S.focus = null; render(); }
  function render() {
    var root = scr.closest(".rp");
    root.setAttribute("dir", S.lang === "ar" ? "rtl" : "ltr");
    root.setAttribute("lang", S.lang);
    var keep = bodyEl.scrollTop;
    headEl.textContent = ""; bodyEl.textContent = "";
    var title = { home: S.lang === "ar" ? "رصيد" : "Rasid", activity: T("activity"), accounts: T("accounts"), reports: T("reports") }[S.tab];
    put(headEl, [el("h4", "rp-title", title), el("span", "rp-grow"),
      btn("rp-hbtn", gear(), openSettings, "gear")]);
    headEl.lastChild.setAttribute("aria-label", T("settings"));
    ({ home: viewHome, activity: viewActivity, accounts: viewAccounts, reports: viewReports })[S.tab]();
    bodyEl.scrollTop = keep;
    renderNav(); renderSheet(); renderLock(); renderToast(); renderNotif();
  }
  function gear() {
    var s = svg("svg", { viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" });
    s.appendChild(svg("circle", { cx: "12", cy: "12", r: "3" }));
    s.appendChild(svg("path", { d: "M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" }));
    return s;
  }
  function navIcon(k) {
    var s = svg("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    var d = { home: "M4 11 12 4l8 7v8.5H4zM10 19.5V14h4v5.5", activity: "M6 3.5h12v17l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6", accounts: "M4 7.5h14.5A1.5 1.5 0 0 1 20 9v9a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18zM4 7.5 15.5 4v3.5M15.5 13.5h4.5", reports: "M6 20v-7M12 20V5M18 20v-10" }[k];
    s.appendChild(svg("path", { d: d })); return s;
  }
  function renderNav() {
    navEl.textContent = "";
    function tab(k) {
      var b = btn("rp-tab" + (S.tab === k ? " on" : ""), [navIcon(k), el("span", "", T(k))], function () { setTab(k); }, "tab-" + k);
      if (S.tab === k) b.setAttribute("aria-current", "page");
      return b;
    }
    var fab = btn("rp-fab", "+", function () { openAdd("out"); }, "fab"); fab.setAttribute("aria-label", "Quick add");
    put(navEl, [tab("home"), tab("activity"), el("span", "rp-fabslot", fab), tab("accounts"), tab("reports")]);
  }

  function txRow(x) {
    var cls = x.type === "out" ? "neg" : x.type === "in" ? "pos" : "neu";
    var sign = x.type === "out" ? "▼ " : x.type === "in" ? "▲ " : x.type === "xfer" ? "⇄ " : "";
    var amtP = x.type === "out" ? -x.amt : x.type === "adj" ? x.amt : x.amt;
    var title = x.type === "xfer" ? T("xfer") + " · " + aName(x.acc) + " → " + aName(x.to) : x.type === "adj" ? T("adj") : x.refundOf ? T("refundOf") + " · " + x.title : x.title;
    var sub = (x.type === "out" || x.refundOf ? cName(x.cat) + " · " : "") + aName(x.acc) + " · " + dayLabel(x.day);
    var left = x.cat ? catDot(x.cat) : el("i", "rp-dot rp-dot-n");
    var amt = el("span", "rp-amt " + cls, S.hide ? "••••••" : sign + (x.type === "adj" ? (x.amt < 0 ? "−" : "+") : x.type === "out" ? "−" : x.type === "in" ? "+" : "") + num(x.amt) + " " + T("egp"));
    var r = btn("rp-tx", [left, el("span", "rp-tx-t", [el("b", "", title), el("small", "", sub)]), amt], function () { openDetail(x.id); }, "tx-" + x.id);
    if (x.refunded) r.appendChild(el("em", "rp-tag", T("refundedTag")));
    void amtP;
    return r;
  }
  function liveTx() { return S.tx.filter(function (x) { return !x.deleted; }).sort(function (a, b) { return a.day - b.day || (b.n || 0) - (a.n || 0); }); }

  function viewHome() {
    var tot = el("div", "rp-card rp-total", [el("small", "", T("allAcc")), el("b", "rp-big", money(totalBal())), el("small", "", T("across")(4))], { "data-t": "total" });
    var q = S.queue.length;
    var rev = btn("rp-card rp-review" + (q ? " has" : ""), [el("span", "rp-badge", plain(q)), el("span", "rp-tx-t", [el("b", "", q ? T("review") : T("reviewEmpty")), el("small", "", q ? T("reviewSub")(q) : T("queueEmpty"))]), el("span", "rp-chev", "›")], openReview, "review");
    var xf = btn("rp-pill", "⇄ " + T("transfer"), function () { openAdd("xfer"); }, "xfer-btn");
    var list = liveTx().slice(0, 5).map(txRow);
    put(bodyEl, [tot, rev, el("div", "rp-row", [el("h5", "rp-h5", T("activity")), xf]), el("div", "rp-list", list)]);
  }
  function viewActivity() {
    var r = report();
    var sum = el("p", "rp-sum", T("out") + " " + (S.hide ? "••••" : num(r.spend)) + " · " + T("inn") + " " + (S.hide ? "••••" : num(r.inc)));
    var rows = liveTx(), groups = {}, order = [];
    rows.forEach(function (x) { if (!groups[x.day]) { groups[x.day] = []; order.push(x.day); } groups[x.day].push(x); });
    var out = [sum];
    order.forEach(function (d) { out.push(el("h5", "rp-h5 rp-day", dayLabel(d))); out.push(el("div", "rp-list", groups[d].map(txRow))); });
    if (!rows.length) out.push(el("p", "rp-empty", T("noTx")));
    put(bodyEl, out);
  }
  function viewAccounts() {
    var out = [el("div", "rp-card rp-total", [el("small", "", T("allAcc")), el("b", "rp-big", money(totalBal())), el("small", "", T("across")(4))], { "data-t": "total" })];
    [["grpCash", ["cash"]], ["grpBank", ["cib"]], ["grpWallet", ["vcash", "insta"]]].forEach(function (g) {
      out.push(el("h5", "rp-h5", T(g[0])));
      g[1].forEach(function (a) {
        var A = ACC[a];
        out.push(btn("rp-card rp-acc", [icon(A.k, A.bg, A.fg), el("span", "rp-tx-t", [el("b", "", aName(a)), el("small", "", S.rec[a] ? T("recNow") : T("neverRec"))]), el("span", "rp-amt pos", money(bal(a))), el("span", "rp-chev", "›")], function () { openAccount(a); }, "acc-" + a));
      });
    });
    put(bodyEl, out);
  }
  function viewReports() {
    var r = report(), tot = 0, keys = CAT_ORDER.filter(function (c) { return (r.cats[c] || 0) > 0; });
    keys.forEach(function (c) { tot += r.cats[c]; });
    var C = 2 * Math.PI * 15.9155, off = 0;
    var d = svg("svg", { viewBox: "0 0 42 42", "class": "rp-donut", role: "img", "aria-label": T("spendBy") });
    d.appendChild(svg("circle", { cx: "21", cy: "21", r: "15.9155", fill: "none", stroke: "#e3e8e4", "stroke-width": "6" }));
    keys.forEach(function (c) {
      var len = tot ? (r.cats[c] / tot) * 100 : 0;
      var seg = svg("circle", { cx: "21", cy: "21", r: "15.9155", fill: "none", stroke: CAT[c].c, "stroke-width": S.focus === c ? "8" : "6", "stroke-dasharray": len.toFixed(3) + " " + (100 - len).toFixed(3), "stroke-dashoffset": (25 - off).toFixed(3), "pathLength": "100" });
      if (S.focus && S.focus !== c) seg.setAttribute("opacity", "0.3");
      d.appendChild(seg); off += len;
    });
    void C;
    var centre = el("div", "rp-donut-c", [el("small", "", T("net")), el("b", "", S.hide ? "••••" : num(r.spend))]);
    var legend = el("ul", "rp-legend", keys.map(function (c) {
      var pct = tot ? Math.round((r.cats[c] / tot) * 100) : 0;
      var li = el("li", "");
      var b = btn("rp-leg" + (S.focus === c ? " on" : ""), [catDot(c), el("span", "", cName(c)), el("b", "", plain(pct) + "%")], function () { S.focus = S.focus === c ? null : c; render(); }, "leg-" + c);
      li.appendChild(b); return li;
    }));
    var series = PRIOR.concat([r.spend]), mx = Math.max.apply(null, series), bars = svg("svg", { viewBox: "0 0 240 84", "class": "rp-trend", role: "img", "aria-label": T("trend") });
    series.forEach(function (v, i) {
      var h = Math.max(4, Math.round((v / mx) * 66));
      bars.appendChild(svg("rect", { x: String(8 + i * 38), y: String(72 - h), width: "26", height: String(h), rx: "4", fill: i === series.length - 1 ? "#0b6b5e" : "#b9d4cd" }));
    });
    var rate = r.inc ? Math.max(0, Math.round(((r.inc - r.spend) / r.inc) * 100)) : 0;
    var big = keys.slice().sort(function (a, b) { return r.cats[b] - r.cats[a]; })[0];
    var ins = [];
    if (big) ins.push(T("insBig")(cName(big), plain(Math.round((r.cats[big] / tot) * 100))));
    ins.push(T("insSave")(plain(rate)));
    if (r.hasRef) ins.push(T("insRef"));
    if (r.hasAdj) ins.push(T("insAdj"));
    put(bodyEl, [
      el("h5", "rp-h5", T("spendBy") + " · " + T("thisMonth")),
      el("div", "rp-card rp-donut-row", [el("div", "rp-donut-w", [d, centre]), legend]),
      el("h5", "rp-h5", T("trend")),
      el("div", "rp-card", bars),
      el("div", "rp-card rp-rate", [el("small", "", T("savings")), el("b", "rp-big", plain(rate) + "%")]),
      el("h5", "rp-h5", T("insights")),
      el("ul", "rp-ins", ins.map(function (t) { return el("li", "", t); }))
    ]);
  }

  // ── sheets ──────────────────────────────────────────────
  function closeSheet() { S.sheet = null; S.detail = null; S.accSel = null; renderSheet(); }
  function openSettings() { S.sheet = "settings"; renderSheet(); }
  function openReview() { S.sheet = "review"; S.notif = null; render(); }
  function openDetail(id) { S.sheet = "detail"; S.detail = id; S.catPick = false; renderSheet(); }
  function openAccount(a) { S.sheet = "account"; S.accSel = a; S.recAmt = ""; renderSheet(); }
  function openAdd(mode) { S.sheet = "add"; S.add = { mode: mode, amt: "", acc: "cash", to: "cib", cat: null }; renderSheet(); }

  function seg(opts, cur, fn, tp) {
    return el("div", "rp-seg", opts.map(function (o) {
      var b = btn("rp-seg-b" + (cur === o[0] ? " on" : ""), o[1], function () { fn(o[0]); }, tp + o[0]);
      b.setAttribute("aria-pressed", String(cur === o[0])); return b;
    }));
  }
  function keypad(getv, setv) {
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];
    return el("div", "rp-keys", keys.map(function (k) {
      return btn("rp-key", k === "del" ? "⌫" : k === "." ? dig(".") .replace("٫", "٫") : dig(k), function () {
        var v = getv();
        if (k === "del") v = v.slice(0, -1);
        else if (k === ".") { if (v.indexOf(".") < 0) v = (v || "0") + "."; }
        else { if (v.length < 9 && !/\.\d\d$/.test(v)) v += k; }
        setv(v);
      }, "k-" + (k === "." ? "dot" : k));
    }));
  }
  function toP(s) { return Math.round((parseFloat(s) || 0) * 100); }
  function amtShow(s) {
    if (!s) return dig("0");
    var p = s.split("."), w = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return dig(w + (p.length > 1 ? "." + p[1] : ""));
  }
  function accChips(cur, fn, pre) {
    return el("div", "rp-chips", ACC_ORDER.map(function (a) {
      var on = cur === a;
      return btn("rp-chip" + (on ? " on" : ""), [on ? "✓ " : "", aName(a)], function () { fn(a); }, pre + a);
    }));
  }
  function catChips(cur, fn, pre) {
    return el("div", "rp-chips rp-wrap", CAT_ORDER.map(function (c) {
      return btn("rp-chip" + (cur === c ? " on" : ""), [catDot(c), cName(c)], function () { fn(c); }, pre + c);
    }));
  }
  function sheetHead(title) {
    return el("div", "rp-sh-head", [el("span", "rp-grab"), el("b", "", title), btn("rp-x", "✕", closeSheet, "close")]);
  }

  function renderSheet() {
    var open = !!S.sheet;
    panelEl.classList.toggle("open", open); scrimEl.classList.toggle("open", open);
    if (!open) return;
    panelEl.textContent = "";
    ({ add: sAdd, detail: sDetail, account: sAccount, review: sReview, settings: sSettings })[S.sheet]();
  }
  function sAdd() {
    var A = S.add, p = toP(A.amt);
    var ok = p > 0 && (A.mode !== "out" || A.cat) && (A.mode !== "xfer" || A.acc !== A.to);
    var lbl = A.mode === "out" ? T("saveExp") : A.mode === "in" ? T("saveInc") : T("saveXfer");
    var parts = [
      el("div", "rp-grabrow", el("span", "rp-grab")),
      seg([["out", T("expense")], ["in", T("income")], ["xfer", T("transfer")]], A.mode, function (m) { A.mode = m; renderSheet(); }, "mode-"),
      el("p", "rp-amount", [el("b", "", amtShow(A.amt)), el("small", "", " " + T("egp"))], { "data-t": "amount" })
    ];
    if (A.mode === "xfer") parts.push(el("small", "rp-lab", T("from")), accChips(A.acc, function (a) { A.acc = a; renderSheet(); }, "acc-"), el("small", "rp-lab", T("to")), accChips(A.to, function (a) { A.to = a; renderSheet(); }, "to-"));
    else parts.push(accChips(A.acc, function (a) { A.acc = a; renderSheet(); }, "acc-"));
    if (A.mode === "out") parts.push(catChips(A.cat, function (c) { A.cat = c; renderSheet(); }, "cat-"));
    parts.push(keypad(function () { return A.amt; }, function (v) { A.amt = v; renderSheet(); }));
    var save = btn("rp-save", lbl, function () { if (ok) saveAdd(); }, "save");
    save.disabled = !ok; parts.push(save);
    put(panelEl, parts);
  }
  function saveAdd() {
    var A = S.add, p = toP(A.amt), x;
    if (A.mode === "xfer") x = { type: "xfer", amt: p, acc: A.acc, to: A.to, title: T("xfer") };
    else if (A.mode === "in") x = { type: "in", amt: p, acc: A.acc, title: T("income") };
    else x = { type: "out", amt: p, acc: A.acc, cat: A.cat, title: cName(A.cat) };
    pushTx(x); S.sheet = null; toast(T("added") + " · " + (A.mode === "xfer" ? aName(A.acc) + " → " + aName(A.to) : aName(A.acc) + " " + money(bal(A.acc))), null);
    render();
  }
  var tn = 0;
  function pushTx(x) { x.id = "n" + (++txid); x.day = 0; x.n = ++tn; S.tx.push(x); return x; }

  function sDetail() {
    var x = S.tx.filter(function (t) { return t.id === S.detail; })[0];
    if (!x) return closeSheet();
    var neg = x.type === "out";
    var rows = [el("div", "rp-det-top", [el("div", "", [el("small", "", x.type === "xfer" ? T("xfer") : x.type === "adj" ? T("adj") : neg ? T("out") : T("inn")), el("b", "rp-det-amt " + (neg ? "neg" : "pos"), (neg ? "▼ −" : "▲ +") + num(x.amt) + " " + T("egp"))]), x.cat ? el("span", "rp-catpill", [catDot(x.cat), cName(x.cat)]) : null]),
      el("p", "rp-meta", [el("small", "", T("account") + ": "), aName(x.acc)]),
      el("p", "rp-meta", [el("small", "", T("date") + ": "), dayLabel(x.day)])];
    if (x.type === "out" || x.type === "in") {
      if (x.type === "out") {
        rows.push(btn("rp-act", [T("changeCat"), el("span", "", "›")], function () { S.catPick = !S.catPick; renderSheet(); }, "chcat"));
        if (S.catPick) rows.push(catChips(x.cat, function (c) { x.cat = c; x.title = x.title; S.catPick = false; render(); }, "recat-"));
        var done = !!x.refunded;
        var rb = btn("rp-act", [T("refund"), el("span", "", done ? "✓" : "›")], function () { if (!done) doRefund(x); }, "refund");
        if (done) rb.disabled = true; rows.push(rb);
      }
    }
    rows.push(btn("rp-act del", [T("del"), el("span", "", "›")], function () { x.deleted = true; S.sheet = null; toast(T("deleted"), function () { x.deleted = false; render(); }); render(); }, "delete"));
    panelEl.appendChild(sheetHead(x.title)); put(panelEl, rows);
  }
  function doRefund(x) {
    x.refunded = true;
    pushTx({ type: "in", amt: x.amt, acc: x.acc, cat: x.cat, title: x.title, refundOf: x.id });
    S.sheet = null; toast(T("refunded") + " · " + money(bal(x.acc)), null); render();
  }
  function sAccount() {
    var a = S.accSel, A = ACC[a], real = toP(S.recAmt), diff = real - bal(a);
    var parts = [sheetHead(aName(a)),
      el("p", "rp-meta", [el("small", "", T("current") + ": "), el("b", "", money(bal(a)))]),
      el("p", "rp-note", T("balNote")),
      el("small", "rp-lab", T("realBal")),
      el("p", "rp-amount", [el("b", "", amtShow(S.recAmt)), el("small", "", " " + T("egp"))], { "data-t": "amount" }),
      keypad(function () { return S.recAmt; }, function (v) { S.recAmt = v; renderSheet(); })];
    if (S.recAmt) parts.push(el("p", "rp-note", T("adj") + ": " + (diff < 0 ? "−" : "+") + num(diff) + " " + T("egp") + ". " + T("adjNote")));
    var b = btn("rp-save", T("reconcile"), function () {
      if (!S.recAmt) return;
      if (diff === 0) toast(T("matches"), null);
      else { pushTx({ type: "adj", amt: diff, acc: a, title: T("adj") }); toast(T("adjDone") + " · " + (diff < 0 ? "−" : "+") + num(diff), null); }
      S.rec[a] = true; S.sheet = null; render();
    }, "save");
    b.disabled = !S.recAmt; parts.push(b);
    void A; put(panelEl, parts);
  }
  function sReview() {
    var items = S.queue.map(function (q) {
      var low = q.conf < 80, need = !q.cat;
      var ok = btn("rp-approve", T("approve"), function () { approve(q.id); }, "approve");
      ok.disabled = need;
      var catRow = need ? [el("small", "rp-lab", T("pickCat")), catChips(null, function (c) { q.cat = c; renderSheet(); }, "qcat-")] : [el("span", "rp-catpill", [catDot(q.cat), cName(q.cat)])];
      return el("div", "rp-card rp-q", [
        el("p", "rp-sms", q.text),
        el("div", "rp-q-grid", [el("small", "", aName(q.acc)), el("b", "", q.merchant), el("b", "neg", "−" + num(q.amt) + " " + T("egp"))]),
        el("div", "rp-q-conf", [el("div", "rp-bar" + (low ? " low" : ""), el("i", "w" + Math.round(q.conf / 5) * 5)), el("small", "", plain(q.conf) + "% " + T("conf") + (low ? " · " + T("lowConf") : ""))]),
        catRow, ok]);
    });
    panelEl.appendChild(sheetHead(T("queueTitle")));
    put(panelEl, items.length ? el("div", "rp-qlist", items) : el("p", "rp-empty", T("queueEmpty")));
  }
  function approve(id) {
    var q = S.queue.filter(function (x) { return x.id === id; })[0]; if (!q || !q.cat) return;
    pushTx({ type: "out", amt: q.amt, acc: q.acc, cat: q.cat, title: q.merchant });
    S.queue = S.queue.filter(function (x) { return x.id !== id; });
    toast(T("approved") + " · " + aName(q.acc) + " " + money(bal(q.acc)), null);
    if (!S.queue.length) S.sheet = null;
    render();
  }
  function sSettings() {
    var rows = [sheetHead(T("settings")),
      el("div", "rp-set", [el("span", "", T("language")), seg([["en", "English"], ["ar", "العربية"]], S.lang, function (v) { S.lang = v; render(); }, "lang-")]),
      el("div", "rp-set", [el("span", "", T("digits")), seg([["west", "123"], ["east", "١٢٣"]], S.digits, function (v) { S.digits = v; render(); }, "digits-")]),
      el("div", "rp-set", [el("span", "", T("hide")), btn("rp-sw" + (S.hide ? " on" : ""), el("i"), function () { S.hide = !S.hide; render(); }, "toggle-hide")]),
      btn("rp-act", [T("lockNow"), el("span", "", "›")], function () { S.sheet = null; S.locked = true; S.pin = ""; render(); }, "lock-now"),
      btn("rp-act", [T("backup"), el("span", "", "›")], function () { S.sheet = null; toast(T("exported"), null); render(); }, "backup")];
    rows[3].lastChild.setAttribute("role", "switch"); rows[3].lastChild.setAttribute("aria-checked", String(S.hide));
    var sw = rows[3].lastChild; sw.setAttribute("aria-label", T("hide"));
    put(panelEl, rows);
  }

  // ── lock / toast / notification ─────────────────────────
  function renderLock() {
    lockEl.classList.toggle("on", S.locked); lockEl.textContent = "";
    if (!S.locked) return;
    var dots = el("div", "rp-pin", [0, 1, 2, 3].map(function (i) { return el("i", i < S.pin.length ? "on" : ""); }));
    var pad = el("div", "rp-keys rp-keys-lock", ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map(function (k) {
      if (k === "") return el("span", "");
      return btn("rp-key", k === "del" ? "⌫" : dig(k), function () {
        if (k === "del") S.pin = S.pin.slice(0, -1); else if (S.pin.length < 4) S.pin += k;
        if (S.pin.length === 4) {
          if (S.pin === "1234") { S.locked = false; S.pin = ""; } else { S.pin = ""; lockEl.classList.add("shake"); setTimeout(function () { lockEl.classList.remove("shake"); }, 400); }
        }
        render();
      }, "p-" + k);
    }));
    put(lockEl, [el("b", "rp-lock-t", S.lang === "ar" ? "رصيد" : "Rasid"), el("p", "", T("lockT")), dots, pad, el("small", "", T("lockHint"))]);
  }
  var toastT;
  function toast(text, undo) { S.toast = { text: text, undo: undo }; clearTimeout(toastT); toastT = setTimeout(function () { S.toast = null; renderToast(); }, 4200); }
  function renderToast() {
    toastEl.textContent = ""; toastEl.classList.toggle("on", !!S.toast);
    if (!S.toast) return;
    put(toastEl, [el("span", "", S.toast.text), S.toast.undo ? btn("rp-undo", T("undo"), function () { S.toast.undo(); S.toast = null; render(); }, "undo") : null]);
  }
  function renderNotif() {
    notifEl.textContent = ""; notifEl.classList.toggle("on", !!S.notif);
    if (!S.notif) return;
    var n = btn("rp-notif-b", [el("small", "", "SMS · " + aName(S.notif.acc) + " · now"), el("b", "", S.notif.text), el("small", "rp-notif-tap", T("notifTap"))], openReview, "notif");
    notifEl.appendChild(n);
  }
  function incoming() {
    var m = SMS_POOL[poolI % SMS_POOL.length]; poolI++;
    var q = { id: "q" + (++qid + 10), acc: m.acc, amt: m.amt, merchant: m.merchant, cat: m.cat, conf: m.conf, text: m.text };
    S.queue.unshift(q); S.notif = q; render();
    return q;
  }

  // ── guided scenarios ────────────────────────────────────
  var runId = 0, running = false;
  var capEl = document.getElementById("demo-cap"), capStep = document.getElementById("demo-cap-step"), capText = document.getElementById("demo-cap-text");
  var scBtns = document.querySelectorAll("[data-sc]");
  function sleep(ms, id) { return new Promise(function (res, rej) { setTimeout(function () { id === runId ? res() : rej("stop"); }, ms); }); }
  function say(t, n, total) { t = TR(t); if (capText) capText.textContent = t; if (capStep) capStep.textContent = total ? n + " / " + total : ""; if (capEl) capEl.classList.add("on"); }
  function hideCursor() { curEl.classList.remove("on", "press"); }
  async function tap(sel, id) {
    var t = scr.querySelector(sel); if (!t) return;
    var body = t.closest(".rp-body, .rp-panel");
    if (body) {
      var tr = t.getBoundingClientRect(), br = body.getBoundingClientRect();
      if (tr.bottom > br.bottom - 6 || tr.top < br.top) { body.scrollTop += tr.top - br.top - br.height / 3; await sleep(300, id); }
    }
    var r = t.getBoundingClientRect(), s = scr.getBoundingClientRect();
    curEl.style.setProperty("left", (r.left - s.left + Math.min(r.width / 2, 60)) + "px");
    curEl.style.setProperty("top", (r.top - s.top + r.height / 2) + "px");
    curEl.classList.add("on");
    await sleep(750, id);
    curEl.classList.add("press"); await sleep(180, id);
    t.click(); curEl.classList.remove("press"); await sleep(520, id);
  }
  var SCEN = {
    sms: { title: "A bank text arrives", steps: [
      ["do", function () { reset(); }, 300],
      ["say", "It's a normal day. Rasid is on the home screen.", 1400],
      ["do", function () { incoming(); }, 300],
      ["say", "A bank message lands. Rasid reads it on the phone. It never leaves it.", 2200],
      ["tap", '[data-t="notif"]'],
      ["say", "Merchant, amount, account and category are already filled in, with a confidence score.", 2800],
      ["tap", '[data-t="approve"]'],
      ["do", function () { S.sheet = null; S.tab = "accounts"; render(); }, 400],
      ["say", "Approved. CIB is now 48,350.00 EGP, derived from the ledger, never typed in.", 2800]
    ] },
    add: { title: "Add a spend in three taps", steps: [
      ["do", function () { reset(); }, 300],
      ["say", "Bought a coffee with cash? Tap the amber button.", 1300],
      ["tap", '[data-t="fab"]'],
      ["say", "Type the amount.", 700],
      ["tap", '[data-t="k-4"]'], ["tap", '[data-t="k-5"]'],
      ["say", "Pick a category. Cash is already the account.", 700],
      ["tap", '[data-t="cat-food"]'],
      ["tap", '[data-t="save"]'],
      ["say", "Saved. Cash dropped by 45.00 EGP, right at the top of your activity.", 2600]
    ] },
    xfer: { title: "Move money between accounts", steps: [
      ["do", function () { reset(); }, 300],
      ["say", "Total across all accounts: 60,100.00 EGP. Remember it.", 1800],
      ["tap", '[data-t="xfer-btn"]'],
      ["say", "Send 500 from CIB to Vodafone Cash.", 900],
      ["tap", '[data-t="acc-cib"]'], ["tap", '[data-t="to-vcash"]'],
      ["tap", '[data-t="k-5"]'], ["tap", '[data-t="k-0"]'], ["tap", '[data-t="k-0"]'],
      ["tap", '[data-t="save"]'],
      ["say", "A transfer is one record. The total is still exactly 60,100.00 EGP.", 2800]
    ] },
    refund: { title: "Got a refund back", steps: [
      ["do", function () { reset(); S.tab = "activity"; render(); }, 300],
      ["say", "Returned the market shopping? Open that transaction.", 1500],
      ["tap", '[data-t="tx-t4"]'],
      ["tap", '[data-t="refund"]'],
      ["do", function () { setTab("reports"); }, 400],
      ["say", "The refund links to the original and lowers food spending. It is not counted as income.", 3000]
    ] },
    rec: { title: "Balance doesn't match? Reconcile", steps: [
      ["do", function () { reset(); setTab("accounts"); }, 300],
      ["say", "Your wallet actually holds 3,200, not 3,250. Open Cash.", 1600],
      ["tap", '[data-t="acc-cash"]'],
      ["say", "Type the real balance.", 700],
      ["tap", '[data-t="k-3"]'], ["tap", '[data-t="k-2"]'], ["tap", '[data-t="k-0"]'], ["tap", '[data-t="k-0"]'],
      ["tap", '[data-t="save"]'],
      ["say", "One adjustment of −50.00 EGP is recorded. Reports ignore it, so your spending stays honest.", 3000]
    ] },
    rep: { title: "See where it all went", steps: [
      ["do", function () { reset(); setTab("reports"); }, 300],
      ["say", "Every approved transaction feeds this month's report.", 1800],
      ["tap", '[data-t="leg-food"]'],
      ["say", "Tap a category to focus it. Insights are written in plain words, and everything is computed on the phone.", 3200]
    ] },
    ar: { title: "Switch language", steps: PAGE_AR ? [
      ["do", function () { reset(); }, 300],
      ["say", "Open settings from the gear.", 1000],
      ["tap", '[data-t="gear"]'],
      ["tap", '[data-t="lang-en"]'],
      ["say", "التطبيق كله يتحوّل إلى الإنجليزية، من اليسار لليمين.", 2200],
      ["tap", '[data-t="close"]'],
      ["say", "وتعود إلى العربية متى شئت، مع الأرقام الغربية أو الهندية العربية.", 2600]
    ] : [
      ["do", function () { reset(); }, 300],
      ["say", "Open settings from the gear.", 1000],
      ["tap", '[data-t="gear"]'],
      ["tap", '[data-t="lang-ar"]'],
      ["say", "The whole app flips to Arabic, right to left.", 1600],
      ["tap", '[data-t="digits-east"]'],
      ["tap", '[data-t="close"]'],
      ["say", "Eastern Arabic digits too. Your choice, any time.", 2400]
    ] },
    lock: { title: "Hide balances & lock", steps: [
      ["do", function () { reset(); }, 300],
      ["tap", '[data-t="gear"]'],
      ["tap", '[data-t="toggle-hide"]'],
      ["tap", '[data-t="close"]'],
      ["say", "Balances are hidden for anyone looking over your shoulder.", 2000],
      ["tap", '[data-t="gear"]'],
      ["tap", '[data-t="lock-now"]'],
      ["say", "Locked behind a PIN (and biometrics on a real phone). Demo PIN: 1234.", 1800],
      ["tap", '[data-t="p-1"]'], ["tap", '[data-t="p-2"]'], ["tap", '[data-t="p-3"]'], ["tap", '[data-t="p-4"]'],
      ["say", "Unlocked. Balances stay hidden until you say so.", 2000]
    ] }
  };
  function reset() { clearTimeout(toastT); fresh(); build(); render(); bindCursorGuard(); }
  function bindCursorGuard() { /* pointerdown listener is on the stable container, nothing to rebind */ }
  async function play(key) {
    var sc = SCEN[key]; if (!sc) return;
    var id = ++runId; running = true;
    scBtns.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-sc") === key); b.setAttribute("aria-pressed", String(b.getAttribute("data-sc") === key)); });
    var says = sc.steps.filter(function (s) { return s[0] === "say"; }).length, n = 0;
    try {
      for (var i = 0; i < sc.steps.length; i++) {
        var s = sc.steps[i];
        if (s[0] === "say") { n++; say(s[1], n, says); await sleep(s[2], id); }
        else if (s[0] === "do") { s[1](); await sleep(s[2], id); }
        else if (s[0] === "tap") await tap(s[1], id);
      }
      hideCursor(); running = false;
      say("Your turn. The phone is live: tap anything, or pick another story.", 0, 0);
    } catch (e) { if (e !== "stop") throw e; }
  }
  scr.addEventListener("pointerdown", function (e) {
    if (!e.isTrusted || !running) return;
    runId++; running = false; hideCursor();
    say("You're in control. Everything works.", 0, 0);
    scBtns.forEach(function (b) { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); });
  }, true);
  scBtns.forEach(function (b) {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { play(b.getAttribute("data-sc")); });
  });
  var rst = document.getElementById("demo-reset");
  if (rst) rst.addEventListener("click", function () { runId++; running = false; hideCursor(); scBtns.forEach(function (b) { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); }); reset(); say("Fresh data. Tap anything.", 0, 0); });
  var sim = document.getElementById("demo-sms");
  if (sim) sim.addEventListener("click", function () { if (running) { runId++; running = false; hideCursor(); } incoming(); say("A synthetic bank message arrived. Tap the banner to review it.", 0, 0); });

  reset();
  // light auto-hint once visible: nothing plays on its own, visitors choose
  window.RasidDemo = { play: play };
})();
