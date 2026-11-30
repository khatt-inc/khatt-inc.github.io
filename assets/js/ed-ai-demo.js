/* Khatt ED-AI live demo: a working, synthetic walkthrough of the teacher, student and parent workspaces.
   Everything is made up and in memory. Study-room answers are scripted, not generated. */
(function () {
  "use strict";
  var K = window.DemoKit, scr = document.getElementById("ed-screen");
  if (!K || !scr) return;
  var el = K.el, put = K.put, btn = K.btn, svg = K.svg;
  var PAGE_AR = K.pageAr, OTHER = PAGE_AR ? "en" : "ar";
  K.ar({
    "A teacher opens Today. Lesson files go in as PDFs.": "يفتح المعلم صفحة «اليوم». وتدخل ملفات الدروس بصيغة PDF.",
    "The source is read and draft multiple-choice questions are written from it.": "يُقرأ المصدر وتُكتب منه أسئلة اختيار من متعدد كمسودات.",
    "Drafts, not final: each one cites the page it came from, and nothing reaches students yet.": "مسودات لا نهائية: كل سؤال يذكر الصفحة التي جاء منها، ولا شيء يصل إلى الطلاب بعد.",
    "You stay in charge. Review each draft: edit, approve or reject.": "تبقى أنت المسؤول. راجع كل مسودة: عدّل أو اعتمد أو ارفض.",
    "Question 3 isn't what you want to ask. Reject it.": "السؤال 3 ليس ما تريد طرحه. ارفضه.",
    "Published: only the two approved questions are live for students.": "تم النشر: السؤالان المعتمدان فقط متاحان للطلاب.",
    "A student opens the Study Room for an enrolled course.": "يفتح الطالب غرفة المذاكرة لمقرر مسجّل فيه.",
    "The answer comes with the page and the exact excerpt, so the student can check it for themselves.": "تأتي الإجابة مع رقم الصفحة والمقتطف الدقيق، فيتحقق الطالب بنفسه.",
    "When the teacher publishes, students take the quiz.": "عندما ينشر المعلم، يحلّ الطلاب الاختبار.",
    "Results show right away, with the right answers marked.": "تظهر النتيجة فوراً مع تمييز الإجابات الصحيحة.",
    "The teacher sees who needs attention: one student scored 1 of 2.": "يرى المعلم من يحتاج إلى متابعة: طالب حصل على 1 من 2.",
    "A parent sees the fee due, in one place instead of scattered chats.": "يرى ولي الأمر الرسوم المستحقة في مكان واحد بدل المحادثات المتفرقة.",
    "Pick how you paid: Vodafone Cash, InstaPay, Fawry or cash.": "اختر طريقة السداد: فودافون كاش أو إنستاباي أو فوري أو نقداً.",
    "The teacher is notified. The invoice waits for their confirmation.": "يصل الإشعار إلى المعلم. وتنتظر الفاتورة تأكيده.",
    "Confirmed. The record is kept on the invoice.": "تم التأكيد. ويُحفظ السجل على الفاتورة.",
    "Khatt ED-AI is built for Egypt, Arabic first. Switch the language.": "خط للتعليم الذكي مبني لمصر، بالعربية أولاً. بدّل اللغة.",
    "Khatt ED-AI is built for Egypt, Arabic first. Switch to English.": "خط للتعليم الذكي مبني لمصر، بالعربية أولاً. بدّل إلى الإنجليزية.",
    "The whole workspace flips to Arabic, right to left.": "مساحة العمل كلها تتحوّل إلى العربية، من اليمين لليسار.",
    "The whole workspace flips to English, left to right.": "مساحة العمل كلها تتحوّل إلى الإنجليزية، من اليسار لليمين.",
    "Your turn. The workspace is live: switch roles, tap anything, or pick another story.": "دورك الآن. مساحة العمل تعمل فعلاً: بدّل الأدوار أو المس أي شيء أو اختر قصة أخرى."
  });
  var root = scr.closest(".ed"), urlEl = document.getElementById("ed-url");

  var TX = {
    en: {
      brand: "Khatt ED-AI", teacher: "Teacher", student: "Student", parent: "Parent", lang: "العربية",
      home: "Today", review: "Review", results: "Results", fees: "Fees", room: "Study Room", quiz: "Quizzes", progress: "Progress",
      welcomeT: "Welcome, Mr. Ahmed", welcomeS: "Welcome, Youssef", welcomeP: "Welcome, Mr. Khaled", synth: "Synthetic demo data",
      cCourses: "Courses & lessons", cReview: "Lessons to review", cStudents: "Students", cQs: "Student questions", cFees: "Fees & subscriptions",
      go: "Open", up: "Upload lesson (PDF)", upD: "Upload a PDF lesson and get draft questions to review.",
      drafting: "Drafting questions from the source…", drafted: "Drafts ready: nothing reaches students until you approve it.",
      newN: function (n) { return n + " new"; }, nCourses: function (n) { return n + (n === 1 ? " course" : " courses"); }, nStu: function (n) { return n + " student"; },
      lessonH: "Review draft questions", draftTag: "Draft", approvedTag: "Approved", rejectedTag: "Rejected", editedTag: "Edited",
      approve: "Approve", reject: "Reject", edit: "Edit", save: "Save", source: "Source", publish: "Publish to students", published: "Published",
      pubN: function (n) { return n + " approved questions are live for students."; }, needOne: "Approve at least one question to publish.",
      noWait: "Nothing waiting. Upload a lesson to get drafts.", noLesson: "No lesson uploaded yet. Upload a PDF from Today.", noRes: "No results yet. Students appear here after taking the published quiz.",
      resT: "Quiz results", stu: "Student", score: "Score", status: "Status", attention: "Needs attention", good: "On track", answered: "Answered",
      roomH: "Study Room", roomD: "Ask about your lesson. Answers point to the page they came from.", lessonName: "Photosynthesis · Grade 9 Science",
      ask: "Ask a question…", askSend: "Ask", cited: "Source", page: "page", fallback: "This demo only answers about the Photosynthesis lesson. Try one of the suggested questions.",
      quizH: "Photosynthesis quiz", noQuiz: "Your teacher hasn't published a quiz yet.", submit: "Submit answers", scoreIs: function (a, b) { return "You scored " + a + " / " + b; },
      invT: "Invoice 2026-10", due: "Due now", awaiting: "Awaiting teacher confirmation", paid: "Paid", amount: "Amount due", pay: "Choose payment method",
      methods: { vcash: "Vodafone Cash", instapay: "InstaPay", fawry: "Fawry", cash: "Cash" }, confirm: "Confirm payment", noInv: "No invoices yet.",
      payD: "Pick how you paid. The teacher is notified and the invoice stays pending until they confirm.", via: "Paid via",
      progH: "Your child's progress", progLesson: "Lesson read: Photosynthesis", progQuiz: "Quiz score", progNone: "No quiz result yet.",
      egp: "EGP", yousefName: "Youssef K."
    },
    ar: {
      brand: "خط · ED-AI", teacher: "معلم", student: "طالب", parent: "ولي أمر", lang: "English",
      home: "اليوم", review: "المراجعة", results: "النتائج", fees: "المصاريف", room: "غرفة المذاكرة", quiz: "الاختبارات", progress: "المتابعة",
      welcomeT: "أهلاً بك يا أ. أحمد", welcomeS: "أهلاً يا يوسف", welcomeP: "أهلاً يا أستاذ خالد", synth: "بيانات تجريبية وهمية",
      cCourses: "الدورات والدروس", cReview: "دروس تحتاج مراجعة", cStudents: "الطلاب", cQs: "أسئلة الطلاب", cFees: "المصاريف والاشتراكات",
      go: "فتح", up: "رفع درس (PDF)", upD: "ارفع درس PDF لتحصل على أسئلة مسودة للمراجعة.",
      drafting: "جارٍ إعداد الأسئلة من المصدر…", drafted: "المسودات جاهزة: لا شيء يصل للطلاب قبل اعتمادك.",
      newN: function (n) { return n + " جديدة"; }, nCourses: function (n) { return n + " دورة"; }, nStu: function (n) { return n + " طالب"; },
      lessonH: "مراجعة الأسئلة المسودة", draftTag: "مسودة", approvedTag: "معتمد", rejectedTag: "مرفوض", editedTag: "معدّل",
      approve: "اعتماد", reject: "رفض", edit: "تعديل", save: "حفظ", source: "المصدر", publish: "نشر للطلاب", published: "تم النشر",
      pubN: function (n) { return n + " أسئلة معتمدة متاحة الآن للطلاب."; }, needOne: "اعتمد سؤالاً واحداً على الأقل للنشر.",
      noWait: "لا شيء بانتظارك. ارفع درساً لتحصل على مسودات.", noLesson: "لم يُرفع درس بعد. ارفع ملف PDF من صفحة اليوم.", noRes: "لا نتائج بعد. يظهر الطلاب هنا بعد حل الاختبار المنشور.",
      resT: "نتائج الاختبار", stu: "الطالب", score: "الدرجة", status: "الحالة", attention: "يحتاج متابعة", good: "على المسار", answered: "أجاب",
      roomH: "غرفة المذاكرة", roomD: "اسأل عن درسك. تشير الإجابات إلى الصفحة التي جاءت منها.", lessonName: "البناء الضوئي · علوم الصف التاسع",
      ask: "اكتب سؤالك…", askSend: "اسأل", cited: "المصدر", page: "صفحة", fallback: "هذا العرض يجيب فقط عن درس البناء الضوئي. جرّب أحد الأسئلة المقترحة.",
      quizH: "اختبار البناء الضوئي", noQuiz: "لم ينشر المعلم اختباراً بعد.", submit: "تسليم الإجابات", scoreIs: function (a, b) { return "درجتك " + a + " من " + b; },
      invT: "فاتورة 2026-10", due: "مستحق الآن", awaiting: "بانتظار تأكيد المعلم", paid: "تم السداد", amount: "المبلغ المطلوب", pay: "اختيار طريقة السداد",
      methods: { vcash: "فودافون كاش", instapay: "إنستاباي", fawry: "فوري", cash: "نقداً" }, confirm: "تأكيد السداد", noInv: "لا فواتير بعد.",
      payD: "اختر طريقة السداد. يصل الإشعار للمعلم وتبقى الفاتورة معلّقة حتى يؤكد.", via: "السداد عبر",
      progH: "متابعة ابنك", progLesson: "قرأ الدرس: البناء الضوئي", progQuiz: "درجة الاختبار", progNone: "لا توجد نتيجة اختبار بعد.",
      egp: "ج.م", yousefName: "يوسف خالد"
    }
  };
  var QDATA = [
    { en: { q: "Which pigment gives leaves their green colour?", o: ["Chlorophyll", "Carotene", "Melanin", "Haemoglobin"], ex: "Chlorophyll absorbs red and blue light and reflects green light, which is why leaves look green.", a: "Leaves look green because of chlorophyll." },
      ar: { q: "أي صبغة تعطي الأوراق لونها الأخضر؟", o: ["الكلوروفيل", "الكاروتين", "الميلانين", "الهيموجلوبين"], ex: "يمتص الكلوروفيل الضوء الأحمر والأزرق ويعكس الأخضر، ولهذا تبدو الأوراق خضراء.", a: "تبدو الأوراق خضراء بسبب الكلوروفيل." }, ans: 0, page: 3 },
    { en: { q: "Which gas do plants take in for photosynthesis?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], ex: "Plants take in carbon dioxide through tiny pores called stomata and use it, with water and light, to make sugar.", a: "Plants need carbon dioxide, along with water and light." },
      ar: { q: "أي غاز تأخذه النباتات للبناء الضوئي؟", o: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"], ex: "تأخذ النباتات ثاني أكسيد الكربون عبر ثغور صغيرة وتستخدمه مع الماء والضوء لصنع السكر.", a: "تحتاج النباتات إلى ثاني أكسيد الكربون مع الماء والضوء." }, ans: 1, page: 2 },
    { en: { q: "Where in the cell does photosynthesis take place?", o: ["Mitochondria", "Nucleus", "Chloroplasts", "Ribosomes"], ex: "Photosynthesis takes place in chloroplasts, the green parts of the cell that contain chlorophyll.", a: "It happens in the chloroplasts." },
      ar: { q: "في أي جزء من الخلية يحدث البناء الضوئي؟", o: ["الميتوكوندريا", "النواة", "البلاستيدات الخضراء", "الريبوسومات"], ex: "يحدث البناء الضوئي في البلاستيدات الخضراء، وهي الأجزاء الخضراء في الخلية التي تحتوي الكلوروفيل.", a: "يحدث في البلاستيدات الخضراء." }, ans: 2, page: 4 }
  ];
  var CHIPS = [
    { en: "Why are leaves green?", ar: "لماذا الأوراق خضراء؟", q: 0 },
    { en: "What gas do plants need?", ar: "ما الغاز الذي تحتاجه النباتات؟", q: 1 },
    { en: "Where does it happen?", ar: "أين يحدث ذلك؟", q: 2 }
  ];
  var E, timers = [], run;
  function T(k) { return TX[E.lang][k]; }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearAll() { timers.forEach(clearTimeout); timers = []; }

  function fresh() {
    return { lang: PAGE_AR ? "ar" : "en", role: "teacher", view: { teacher: "home", student: "room", parent: "progress" }, up: "none", qs: [], pub: false,
      chat: [], answers: {}, submitted: false, score: 0, inv: { st: "due", method: null }, pick: false, edit: null, toast: null };
  }
  function seedDrafts() { E.up = "drafted"; E.qs = QDATA.map(function (d, i) { return { i: i, st: "draft", edited: false, txt: null }; }); }
  function approved() { return E.qs.filter(function (q) { return q.st === "approved"; }); }
  function qText(q) { return q.txt && E.lang === "en" ? q.txt : QDATA[q.i][E.lang].q; }

  function build() {
    scr.textContent = "";
    var top = el("div", "ed-top"), tabs = el("nav", "ed-tabs", null, { "aria-label": "ED-AI" }), main = el("div", "ed-main"), toast = el("div", "rp-toast ed-toast", null, { role: "status" });
    E.els = { top: top, tabs: tabs, main: main, toast: toast };
    [top, tabs, main, toast, run.cursor].forEach(function (n) { scr.appendChild(n); });
  }
  function reset() { clearAll(); E = fresh(); build(); render(); }
  function view() { return E.view[E.role]; }
  function go(v) { E.view[E.role] = v; render(); }
  function setRole(r) { E.role = r; render(); }

  var PATH = { teacher: { home: "dashboard/teacher", review: "dashboard/teacher/review", results: "dashboard/teacher/results", fees: "dashboard/teacher/fees" },
    student: { room: "student/study-room", quiz: "student/quizzes" }, parent: { progress: "parent/progress", fees: "parent/billing" } };
  var TABS = { teacher: ["home", "review", "results", "fees"], student: ["room", "quiz"], parent: ["progress", "fees"] };

  function render() {
    root.setAttribute("dir", E.lang === "ar" ? "rtl" : "ltr"); root.setAttribute("lang", E.lang);
    if (urlEl) urlEl.textContent = "edai.khatt.app/" + PATH[E.role][view()];
    var x = E.els; x.top.textContent = ""; x.tabs.textContent = ""; x.main.textContent = "";
    var logo = el("span", "ed-brand", [el("img", "", null, { src: "/assets/img/ed-ai/ed-ai-logo.svg", alt: "", width: "26", height: "26" }), el("b", "", T("brand"))]);
    var roles = el("span", "ed-roles", ["teacher", "student", "parent"].map(function (r) {
      return btn("ed-role" + (E.role === r ? " on" : ""), T(r), function () { setRole(r); }, "role-" + r);
    }));
    put(x.top, [logo, roles, btn("ed-lang", T("lang"), function () { E.lang = E.lang === "en" ? "ar" : "en"; render(); }, "lang-" + (E.lang === "en" ? "ar" : "en"))]);
    TABS[E.role].forEach(function (v) {
      var b = btn("ed-tab" + (view() === v ? " on" : ""), T(v), function () { go(v); }, "tab-" + v);
      if (E.role === "teacher" && v === "review" && E.qs.length && !E.pub) b.appendChild(el("i", "ed-n", String(E.qs.filter(function (q) { return q.st === "draft"; }).length || "")));
      x.tabs.appendChild(b);
    });
    var fn = { teacher: { home: tHome, review: tReview, results: tResults, fees: tFees }, student: { room: sRoom, quiz: sQuiz }, parent: { progress: pProg, fees: pFees } }[E.role][view()];
    fn(x.main);
    renderToast();
  }

  // ── teacher ─────────────────────────────────────────────
  function card(title, tag, body, link, fnGo, t) {
    return el("div", "ed-card", [tag ? el("span", "ed-tag", tag) : null, el("b", "", title), el("p", "", body), fnGo ? btn("ed-link", link + " →", fnGo, t) : null]);
  }
  function tHome(m) {
    var pending = E.qs.filter(function (q) { return q.st === "draft"; }).length;
    put(m, [el("h3", "ed-h", T("welcomeT")), el("small", "ed-syn", T("synth")),
      el("div", "ed-grid", [
        card(T("cCourses"), T("nCourses")(E.up === "none" ? 0 : 1), T("upD"), T("go"), function () { go("review"); }, "go-courses"),
        card(T("cReview"), pending ? T("newN")(pending) : "", pending ? T("drafted") : T("noWait"), T("go"), function () { go("review"); }, "go-review"),
        card(T("cStudents"), T("nStu")(1), T("yousefName"), T("go"), null),
        card(T("cFees"), E.inv.st === "awaiting" ? T("awaiting") : "", "450 " + T("egp"), T("go"), function () { go("fees"); }, "go-fees")]),
      el("div", "ed-drop", [
        E.up === "none" ? [el("b", "", T("up")), el("p", "", T("upD")), btn("ed-cta", T("up"), startUpload, "upload")] : null,
        E.up === "drafting" ? [el("div", "ed-file", "Photosynthesis.pdf · 5 pages"), el("p", "", T("drafting")), el("div", "ed-prog", el("i"))] : null,
        E.up === "drafted" ? [el("div", "ed-file", "Photosynthesis.pdf · 5 pages"), el("p", "", T("drafted")), btn("ed-cta", T("review") + " →", function () { go("review"); }, "to-review")] : null
      ])]);
  }
  function startUpload() {
    if (E.up !== "none") return;
    E.up = "drafting"; render();
    later(function () { seedDrafts(); E.view.teacher = "review"; render(); }, 1900);
  }
  function tReview(m) {
    if (!E.qs.length) { put(m, [el("h3", "ed-h", T("lessonH")), el("p", "ed-empty", T("noLesson"))]); return; }
    put(m, [el("h3", "ed-h", T("lessonH")), el("small", "ed-syn", "Photosynthesis.pdf")]);
    E.qs.forEach(function (q, n) {
      var d = QDATA[q.i][E.lang], k = n + 1, editing = E.edit === q.i;
      var tagCls = q.st === "approved" ? "ok" : q.st === "rejected" ? "no" : "";
      var head = el("div", "ed-q-h", [el("span", "ed-qn", "Q" + k), el("span", "ed-tag " + tagCls, q.st === "approved" ? T("approvedTag") : q.st === "rejected" ? T("rejectedTag") : T("draftTag")), q.edited ? el("span", "ed-tag", T("editedTag")) : null]);
      var qel = editing ? el("input", "ed-in", null, { type: "text", value: qText(q), "aria-label": "Question", "data-t": "inp-q" + k }) : el("p", "ed-qt", qText(q));
      var opts = el("ul", "ed-opts", d.o.map(function (o, oi) { return el("li", oi === QDATA[q.i].ans ? "key" : "", o); }));
      var src = el("small", "ed-src", T("source") + ": Photosynthesis.pdf · " + T("page") + " " + QDATA[q.i].page);
      var acts = E.pub ? null : el("div", "ed-acts", editing
        ? [btn("ed-cta sm", T("save"), function () { var v = E.els.main.querySelector(".ed-in").value.trim(); if (v) { q.txt = v; q.edited = true; } E.edit = null; render(); }, "save-q" + k)]
        : [btn("ed-cta sm" + (q.st === "approved" ? " on" : ""), T("approve"), function () { q.st = "approved"; render(); }, "approve-q" + k),
           btn("ed-ghost sm", T("edit"), function () { E.edit = q.i; render(); }, "edit-q" + k),
           btn("ed-ghost sm danger" + (q.st === "rejected" ? " on" : ""), T("reject"), function () { q.st = "rejected"; render(); }, "reject-q" + k)]);
      m.appendChild(el("div", "ed-qc " + q.st, [head, qel, opts, src, acts]));
    });
    var n = approved().length;
    m.appendChild(el("div", "ed-pub", E.pub
      ? [el("b", "ed-okt", T("published")), el("span", "", T("pubN")(n))]
      : [n ? null : el("small", "", T("needOne")), btn("ed-cta", T("publish"), function () { if (n) { E.pub = true; render(); toast(T("published")); } }, "publish")]));
    var pb = m.querySelector('[data-t="publish"]'); if (pb && !n) pb.disabled = true;
  }
  function tResults(m) {
    put(m, [el("h3", "ed-h", T("resT"))]);
    if (!E.submitted) { put(m, el("p", "ed-empty", T("noRes"))); return; }
    var tot = approved().length, low = E.score < tot;
    put(m, el("table", "ed-table", [el("thead", "", el("tr", "", [el("th", "", T("stu")), el("th", "", T("score")), el("th", "", T("status"))])),
      el("tbody", "", el("tr", "", [el("td", "", T("yousefName")), el("td", "", E.score + " / " + tot), el("td", "", el("span", "ed-tag " + (low ? "no" : "ok"), low ? T("attention") : T("good")))]))]));
  }
  function tFees(m) {
    put(m, [el("h3", "ed-h", T("fees")), el("small", "ed-syn", T("synth"))]);
    put(m, el("div", "ed-inv", [el("div", "", [el("b", "", T("invT")), el("small", "", T("yousefName"))]), el("b", "ed-amt", "450 " + T("egp")),
      invStatus(),
      E.inv.st === "awaiting" ? btn("ed-cta", T("confirm"), function () { E.inv.st = "paid"; render(); toast(T("paid")); }, "confirm-pay") : null]));
  }
  function invStatus() {
    var st = E.inv.st, label = st === "paid" ? T("paid") : st === "awaiting" ? T("awaiting") : T("due");
    return el("span", "ed-tag " + (st === "paid" ? "ok" : st === "awaiting" ? "warn" : "no"), label + (E.inv.method ? " · " + T("methods")[E.inv.method] : ""));
  }

  // ── student ─────────────────────────────────────────────
  function sRoom(m) {
    put(m, [el("h3", "ed-h", T("roomH")), el("small", "ed-syn", T("welcomeS") + " · " + T("lessonName")), el("p", "ed-sub", T("roomD"))]);
    var log = el("div", "ed-chat");
    E.chat.forEach(function (c) {
      if (c.from === "me") log.appendChild(el("div", "ed-msg me", c.text));
      else if (c.q === -1) log.appendChild(el("div", "ed-msg ai", T("fallback")));
      else {
        var d = QDATA[c.q][E.lang];
        log.appendChild(el("div", "ed-msg ai", [el("p", "", d.a),
          el("div", "ed-cite", [el("b", "", T("cited") + ": Photosynthesis.pdf · " + T("page") + " " + QDATA[c.q].page), el("blockquote", "", "“" + d.ex + "”")], { "data-t": "cite" })]));
      }
    });
    m.appendChild(log);
    m.appendChild(el("div", "ed-chips", CHIPS.map(function (c, i) { return btn("ed-chip", c[E.lang], function () { ask(c[E.lang], c.q); }, "chip-" + i); })));
    var inp = el("input", "ed-in", null, { type: "text", placeholder: T("ask"), "aria-label": T("ask"), autocomplete: "off" });
    var go = function () { var v = inp.value.trim(); if (!v) return; ask(v, match(v)); };
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    m.appendChild(el("div", "ed-ask", [inp, btn("ed-cta sm", T("askSend"), go, "ask")]));
    log.scrollTop = log.scrollHeight;
  }
  function match(v) {
    v = v.toLowerCase();
    if (/green|chlorophyll|colou?r|اخضر|خضراء|أخضر|كلوروفيل/.test(v)) return 0;
    if (/gas|carbon|co2|need|غاز|كربون/.test(v)) return 1;
    if (/where|cell|chloroplast|أين|خلية|بلاستيد/.test(v)) return 2;
    return -1;
  }
  function ask(text, q) {
    E.chat.push({ from: "me", text: text }); render();
    later(function () { E.chat.push({ from: "ai", q: q }); if (E.role === "student" && view() === "room") render(); }, 700);
  }
  function sQuiz(m) {
    put(m, el("h3", "ed-h", T("quizH")));
    var qs = approved();
    if (!E.pub || !qs.length) { put(m, el("p", "ed-empty", T("noQuiz"))); return; }
    qs.forEach(function (q, n) {
      var d = QDATA[q.i][E.lang], k = q.i + 1;
      m.appendChild(el("div", "ed-qc", [el("div", "ed-q-h", el("span", "ed-qn", "Q" + (n + 1))), el("p", "ed-qt", qText(q)),
        el("div", "ed-radios", d.o.map(function (o, oi) {
          var on = E.answers[q.i] === oi, mark = E.submitted ? (oi === QDATA[q.i].ans ? " right" : on ? " wrong" : "") : "";
          var b = btn("ed-radio" + (on ? " on" : "") + mark, [el("i"), o], function () { if (!E.submitted) { E.answers[q.i] = oi; render(); } }, "opt-q" + k + "-" + oi);
          b.setAttribute("aria-pressed", String(on)); return b;
        }))]));
    });
    if (E.submitted) m.appendChild(el("div", "ed-pub", el("b", "ed-okt", T("scoreIs")(E.score, qs.length))));
    else m.appendChild(el("div", "ed-pub", btn("ed-cta", T("submit"), function () {
      E.score = qs.filter(function (q) { return E.answers[q.i] === QDATA[q.i].ans; }).length; E.submitted = true; render(); }, "submit")));
  }

  // ── parent ──────────────────────────────────────────────
  function pProg(m) {
    put(m, [el("h3", "ed-h", T("progH")), el("small", "ed-syn", T("welcomeP") + " · " + T("yousefName")),
      el("div", "ed-inv col", [el("div", "ed-row", [el("span", "", T("progLesson")), el("span", "ed-tag ok", "✓")]),
        el("div", "ed-row", [el("span", "", T("progQuiz")), E.submitted ? el("b", "", E.score + " / " + approved().length) : el("small", "", T("progNone"))])])]);
  }
  function pFees(m) {
    put(m, [el("h3", "ed-h", T("fees")), el("small", "ed-syn", T("synth"))]);
    var inv = el("div", "ed-inv", [el("div", "", [el("b", "", T("invT")), el("small", "", T("amount"))]), el("b", "ed-amt", "450 " + T("egp")), invStatus()]);
    m.appendChild(inv);
    if (E.inv.st === "due") {
      if (!E.pick) m.appendChild(btn("ed-cta", T("pay"), function () { E.pick = true; render(); }, "pay-start"));
      else {
        m.appendChild(el("p", "ed-sub", T("payD")));
        m.appendChild(el("div", "ed-methods", Object.keys(T("methods")).map(function (k) {
          return btn("ed-chip big", T("methods")[k], function () { E.inv = { st: "awaiting", method: k }; E.pick = false; render(); toast(T("awaiting")); }, "pm-" + k);
        })));
      }
    }
  }

  var toastT;
  function toast(t) { E.toast = t; clearTimeout(toastT); toastT = setTimeout(function () { E.toast = null; renderToast(); }, 3200); renderToast(); }
  function renderToast() { var t = E.els.toast; t.textContent = ""; t.classList.toggle("on", !!E.toast); if (E.toast) t.appendChild(el("span", "", E.toast)); }

  // ── stories ─────────────────────────────────────────────
  var SC = {
    up: { steps: [
      ["do", function () { reset(); }, 300],
      ["say", "A teacher opens Today. Lesson files go in as PDFs.", 1600],
      ["tap", '[data-t="upload"]'],
      ["say", "The source is read and draft multiple-choice questions are written from it.", 2100],
      ["say", "Drafts, not final: each one cites the page it came from, and nothing reaches students yet.", 3000]
    ] },
    rev: { steps: [
      ["do", function () { reset(); seedDrafts(); E.view.teacher = "review"; render(); }, 300],
      ["say", "You stay in charge. Review each draft: edit, approve or reject.", 2000],
      ["tap", '[data-t="edit-q1"]'],
      ["do", function () { var i = scr.querySelector(".ed-in"); if (i) i.value = "Which pigment makes leaves look green?"; }, 900],
      ["tap", '[data-t="save-q1"]'],
      ["tap", '[data-t="approve-q1"]'], ["tap", '[data-t="approve-q2"]'],
      ["say", "Question 3 isn't what you want to ask. Reject it.", 1300],
      ["tap", '[data-t="reject-q3"]'],
      ["tap", '[data-t="publish"]'],
      ["say", "Published: only the two approved questions are live for students.", 2800]
    ] },
    ask: { steps: [
      ["do", function () { reset(); setRole("student"); }, 300],
      ["say", "A student opens the Study Room for an enrolled course.", 1800],
      ["tap", '[data-t="chip-0"]'],
      ["say", "The answer comes with the page and the exact excerpt, so the student can check it for themselves.", 3600]
    ] },
    quiz: { steps: [
      ["do", function () { reset(); seedDrafts(); E.qs[0].st = "approved"; E.qs[1].st = "approved"; E.qs[2].st = "rejected"; E.pub = true; setRole("student"); go("quiz"); }, 300],
      ["say", "When the teacher publishes, students take the quiz.", 1700],
      ["tap", '[data-t="opt-q1-0"]'], ["tap", '[data-t="opt-q2-0"]'],
      ["tap", '[data-t="submit"]'],
      ["say", "Results show right away, with the right answers marked.", 2200],
      ["do", function () { setRole("teacher"); go("results"); }, 400],
      ["say", "The teacher sees who needs attention: one student scored 1 of 2.", 3000]
    ] },
    pay: { steps: [
      ["do", function () { reset(); setRole("parent"); go("fees"); }, 300],
      ["say", "A parent sees the fee due, in one place instead of scattered chats.", 2000],
      ["tap", '[data-t="pay-start"]'],
      ["say", "Pick how you paid: Vodafone Cash, InstaPay, Fawry or cash.", 1600],
      ["tap", '[data-t="pm-vcash"]'],
      ["say", "The teacher is notified. The invoice waits for their confirmation.", 2200],
      ["do", function () { setRole("teacher"); go("fees"); }, 400],
      ["tap", '[data-t="confirm-pay"]'],
      ["say", "Confirmed. The record is kept on the invoice.", 2200]
    ] },
    ar: { steps: [
      ["do", function () { reset(); }, 300],
      ["say", PAGE_AR ? "Khatt ED-AI is built for Egypt, Arabic first. Switch to English." : "Khatt ED-AI is built for Egypt, Arabic first. Switch the language.", 1600],
      ["tap", '[data-t="lang-' + OTHER + '"]'],
      ["say", PAGE_AR ? "The whole workspace flips to English, left to right." : "The whole workspace flips to Arabic, right to left.", 2600]
    ] }
  };

  run = K.runner({ scr: scr, scenarios: SC, reset: reset, idle: "Your turn. The workspace is live: switch roles, tap anything, or pick another story." });
  reset();
  window.EdAiDemo = { play: run.play };
})();
