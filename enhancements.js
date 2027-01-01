/* =========================================================
   IT205 Database Systems — Dark Mode, Section Cards, Bookmarks,
   Flashcards (Strict Scope, Zero JOIN), & Output-Driven SQL Lab
   ========================================================= */
if (typeof Promise.withResolvers !== "function") {
  Promise.withResolvers = function () {
    let resolve, reject;
    const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
    return { promise, resolve, reject };
  };
}
(function () {
  const THEME_KEY = "it205_theme_v1";
  const BM_KEY = "it205_bookmarks_v1";
  const FC_KEY = "it205_fc_mastered_v1";
  const LAB_KEY = "it205_sqllab_solved_v1";

  function safeLoad(k, fb) {
    try {
      const r = localStorage.getItem(k);
      return r ? JSON.parse(r) : fb;
    } catch { return fb; }
  }
  function safeSave(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  /* ---------- 1. DARK MODE TOGGLE (Light Mode Default) ---------- */
  let theme = safeLoad(THEME_KEY, "light");
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const ic = document.getElementById("themeToggleIcon");
    if (ic) ic.textContent = theme === "dark" ? "☀️" : "🌙";
    safeSave(THEME_KEY, theme);
  }
  applyTheme();
  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      theme = theme === "light" ? "dark" : "light";
      applyTheme();
    });
  }

  /* ---------- 2. SECTION CARDS ON "الكل" (ALL) ---------- */
  const OVERVIEW_SECTIONS = [
    {
      tab: "theory",
      code: "SECTION 01",
      color: "c-blue",
      title: 'النظري و <bdi dir="ltr">ERD</bdi>',
      desc: 'مفاهيم قواعد البيانات، معمارية <bdi dir="ltr">DBMS</bdi>، وأنواع الكيانات والصفات والعلاقات في <bdi dir="ltr">ERD</bdi>.',
      cta: "فتح النظري و ERD ←"
    },
    {
      tab: "mapping",
      code: "SECTION 02",
      color: "c-green",
      title: 'التحويل للجداول (<bdi dir="ltr">Mapping</bdi>)',
      desc: 'القواعد السبع لتحويل <bdi dir="ltr">ERD</bdi> (الكيان القوي والضعيف وعلاقات <bdi dir="ltr">1:1, 1:N, M:N</bdi>) إلى جداول <bdi dir="ltr">Schema</bdi>.',
      cta: "فتح قواعد Mapping ←"
    },
    {
      tab: "sql",
      code: "SECTION 03",
      color: "c-amber",
      title: 'أوامر <bdi dir="ltr">SQL (DDL &amp; DML)</bdi>',
      desc: 'أوامر <bdi dir="ltr">CREATE / ALTER / DROP</bdi>، القيود الستة (<bdi dir="ltr">Constraints</bdi>)، و<bdi dir="ltr">INSERT / UPDATE / DELETE</bdi>.',
      cta: "فتح أوامر SQL ←"
    },
    {
      tab: "select",
      code: "SECTION 04",
      color: "c-purple",
      title: 'استعلامات <bdi dir="ltr">SELECT</bdi> و <bdi dir="ltr">GROUP BY</bdi>',
      desc: 'الفلترة بـ <bdi dir="ltr">WHERE, LIKE, BETWEEN, IN, IS NULL</bdi>، الترتيب <bdi dir="ltr">ORDER BY</bdi>، الدوال التجميعية، <bdi dir="ltr">GROUP BY</bdi> و<bdi dir="ltr">HAVING</bdi>.',
      cta: "فتح استعلامات SELECT ←"
    },
    {
      tab: "flashcards",
      code: "FLASHCARDS",
      color: "c-teal",
      title: 'بطاقات المراجعة (<bdi dir="ltr">Flashcards</bdi>)',
      desc: '18 بطاقة مراجعة سريعة لتثبيت قواعد <bdi dir="ltr">ERD, Mapping, DDL/DML, SELECT</bdi>.',
      cta: "ابدأ البطاقات ←"
    },
    {
      tab: "sqllab",
      code: "SQL LAB",
      color: "c-indigo",
      title: 'تطبيق عملي — اكتب <bdi dir="ltr">SQL</bdi> بنفسك',
      desc: 'اكتب استعلامات <bdi dir="ltr">SELECT</bdi> وأوامر <bdi dir="ltr">DDL / DML</bdi> على جدول <bdi dir="ltr">Students</bdi> وشاهد ناتجها وتحقق من حلك فوراً.',
      cta: "ابدأ التطبيق العملي ←"
    },
    {
      tab: "glossary",
      code: "GLOSSARY",
      color: "c-rose",
      title: "المصطلحات وتوقعات الأسئلة",
      desc: "قاموس المصطلحات الإنجليزية المهمة في السلايدات مع صيغ الأسئلة المتوقعة في الامتحان.",
      cta: "فتح المصطلحات ←"
    },
    {
      tab: "quiz",
      code: "PRACTICE QUIZ",
      color: "c-teal",
      title: 'كويز تدريبي (<bdi dir="ltr">Unsolved + Solved PDF</bdi>)',
      desc: 'كويز تدريبي منسّق (20 سؤالاً) متاح <bdi dir="ltr">PDF</bdi> بدون حل للتدريب ومحلول بالشرح العربي خطوة بخطوة + تدريب تفاعلي.',
      cta: "فتح الكويز التدريبي ←"
    },
    {
      tab: "exams",
      code: "EXAMS",
      color: "c-indigo",
      title: "الامتحانات والتدريبات الشاملة",
      desc: "تدريبات عملية على قواعد بيانات كاملة وامتحانات شاملة بتايمر اختياري وتصحيح تلقائي.",
      cta: "فتح الامتحانات ←"
    }
  ];

  function renderOverviewCards() {
    const grid = document.getElementById("allSectionsGrid");
    if (!grid) return;
    grid.innerHTML = OVERVIEW_SECTIONS.map(sec => `
      <article class="section-overview-card" data-open-sec="${sec.tab}">
        <div class="sec-card-top ${sec.color}">
          <span class="sec-card-pill">${sec.code}</span>
          <span style="font-size:0.8rem;font-weight:800;">IT205</span>
        </div>
        <div class="sec-card-body">
          <h3>${sec.title}</h3>
          <p>${sec.desc}</p>
          <div class="sec-card-foot">
            <span>${sec.cta}</span>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-open-sec]").forEach(card => {
      card.addEventListener("click", () => {
        switchTab(card.dataset.openSec);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ---------- 3. STRICT-SCOPE FLASHCARDS (18 Cards, ZERO JOIN) ---------- */
  const DB_FLASHCARDS = [
    { id: "dbfc-1", cat: "erd", tag: "ERD", front: "ما الفرق بين Strong Entity و Weak Entity في مخطط ERD؟", back: "Strong Entity له Primary Key خاص به (مستطيل واحد)، أما Weak Entity فليس له مفتاح أساسي كامل ويعتمد على Owner Entity (مستطيل مزدوج ومفتاحه الجزئي بخط متقطع)." },
    { id: "dbfc-2", cat: "erd", tag: "ERD", front: "ما الفرق بين Composite Attribute و Multivalued Attribute و Derived Attribute؟", back: "Composite تنقسم لأجزاء (مثل Name -> First, Last)، وMultivalued تأخذ أكثر من قيمة (شكل بيضاوي مزدوج مثل Phone)، وDerived تُحسب من صفة أخرى (بيضاوي متقطع مثل Age من BirthDate)." },
    { id: "dbfc-3", cat: "erd", tag: "ERD", front: "ما الفرق بين Total Participation و Partial Participation؟", back: "Total Participation (خط مزدوج) تعني أن كل سجل في الكيان يجب أن يشارك في العلاقة، أما Partial (خط مفرد) فالمشاركة اختيارية." },
    { id: "dbfc-4", cat: "mapping", tag: "Mapping", front: "كيف نحوّل علاقة 1:N (واحد إلى متعدد) أثناء الـ Mapping؟", back: "نضع الـ Primary Key الخاص بجهة الـ 1 كـ Foreign Key داخل جدول جهة الـ N (المتعدد)، ومعه أي صفات على العلاقة." },
    { id: "dbfc-5", cat: "mapping", tag: "Mapping", front: "كيف نحوّل علاقة M:N (متعدد إلى متعدد) أثناء الـ Mapping؟", back: "ننشئ جدولاً جديداً (Associative / Bridge Table) يحتوي على الـ Primary Keys للكيانين معاً كمفتاح أساسي مركب (Composite PK) ومفاتيح أجنبية (FKs) بالإضافة لصفات العلاقة." },
    { id: "dbfc-6", cat: "mapping", tag: "Mapping", front: "كيف نحوّل Multivalued Attribute أثناء الـ Mapping؟", back: "ننشئ جدولاً جديداً يحتوي على الـ Primary Key للكيان الأصلي (كـ FK) + الصفة متعددة القيم، ويكونان معاً Composite Primary Key." },
    { id: "dbfc-7", cat: "mapping", tag: "Mapping", front: "كيف نحوّل Weak Entity أثناء الـ Mapping؟", back: "ننشئ جدولاً للكيان الضعيف ونضيف إليه الـ Primary Key للكيان المالك (Owner) كـ Foreign Key، ويصبح Composite PK = (Owner PK + Partial Key)." },
    { id: "dbfc-8", cat: "sql", tag: "DDL & DML", front: "ما الفرق بين أوامر DDL وأوامر DML في SQL Server؟", back: "DDL (CREATE, ALTER, DROP) تتعامل مع هيكل وبنية الجداول، بينما DML (INSERT, UPDATE, DELETE) تتعامل مع البيانات/الصفوف داخل الجداول." },
    { id: "dbfc-9", cat: "sql", tag: "DDL & DML", front: "ما الفرق بين PRIMARY KEY و UNIQUE Constraint؟", back: "PRIMARY KEY لا يسمح بالتكرار ولا بـ NULL ويكون واحداً فقط في الجدول، بينما UNIQUE لا يسمح بالتكرار لكنه يسمح بقيمة NULL واحدة في SQL Server ويمكن تكراره على أكثر من عمود." },
    { id: "dbfc-10", cat: "sql", tag: "DDL & DML", front: "ما الفرق بين DELETE و DROP TABLE؟", back: "DELETE (أمر DML) تحذف صفوفاً من الجدول مع بقاء الجدول وهيكله، أما DROP TABLE (أمر DDL) فتحذف الجدول بالكامل مع بياناته وهيكله من قاعدة البيانات." },
    { id: "dbfc-11", cat: "sql", tag: "DDL & DML", front: "ماذا يحدث إذا نفّذت UPDATE أو DELETE بدون شرط WHERE؟", back: "سيتم تعديل أو حذف جميع صفوف الجدول بالكامل! لذلك يجب دائماً تحديد شرط WHERE دقيق." },
    { id: "dbfc-12", cat: "sql", tag: "DDL & DML", front: "ما وظيفة القيدين CHECK و DEFAULT؟", back: "CHECK يفرض شرطاً على القيم المقبولة في العمود (مثل CHECK (Grade >= 0 AND Grade <= 100))، وDEFAULT يضع قيمة افتراضية تلقائياً إذا لم يُدخل المستخدم قيمة." },
    { id: "dbfc-13", cat: "select", tag: "SELECT", front: "ما هو الترتيب المنطقي لتنفيذ جملة SELECT في SQL Server؟", back: "FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → TOP." },
    { id: "dbfc-14", cat: "select", tag: "SELECT", front: "ما الفرق الجوهري بين WHERE و HAVING؟", back: "WHERE تفلتر الصفوف الفردية قبل التجميع ولا تقبل Aggregate Functions، أما HAVING فتفلتر المجموعات بعد GROUP BY وتستخدم مع دوال التجميع مثل COUNT(*) و AVG()." },
    { id: "dbfc-15", cat: "select", tag: "SELECT", front: "كيف نختبر القيم الفارغة NULL في شرط WHERE؟", back: "نستخدم IS NULL أو IS NOT NULL — ولا يصح أبداً استخدام = NULL أو != NULL." },
    { id: "dbfc-16", cat: "select", tag: "SELECT", front: "ما الفرق بين رمزي % و _ مع المعامل LIKE؟", back: "الرمز % يطابق صفر أو أكثر من أي حروف، بينما الرمز _ يطابق حرفاً واحداً فقط بالضبط." },
    { id: "dbfc-17", cat: "select", tag: "SELECT", front: "ما الفرق بين COUNT(*) و COUNT(ColumnName)؟", back: "COUNT(*) تعد جميع الصفوف بما فيها الصفوف التي تحتوي على NULL، أما COUNT(ColumnName) فتعد فقط القيم غير الفارغة (Non-NULL) في هذا العمود." },
    { id: "dbfc-18", cat: "select", tag: "SELECT", front: "ما وظيفة DISTINCT و TOP و BETWEEN؟", back: "DISTINCT تمنع تكرار الصفوف في الناتج، وTOP N تعرض أول N صفوف فقط، وBETWEEN a AND b تختبر وقوع القيمة داخل النطاق شاملة الحدين a و b." }
  ];

  /* ---------- 4. BOOKMARKS HUB (localStorage) ---------- */
  let bookmarks = safeLoad(BM_KEY, { topics: [], terms: [], flashcards: [], questions: [] });
  ["topics", "terms", "flashcards", "questions"].forEach(k => {
    if (!Array.isArray(bookmarks[k])) bookmarks[k] = [];
  });

  function saveBookmarks() {
    safeSave(BM_KEY, bookmarks);
    syncStars();
  }

  function isBm(type, id) {
    return bookmarks[type].includes(String(id));
  }

  function toggleBm(type, id) {
    const sid = String(id);
    if (bookmarks[type].includes(sid)) {
      bookmarks[type] = bookmarks[type].filter(x => x !== sid);
    } else {
      bookmarks[type].push(sid);
    }
    saveBookmarks();
  }

  function syncStars() {
    const total = bookmarks.topics.length + bookmarks.terms.length + bookmarks.flashcards.length + bookmarks.questions.length;
    const badge = document.getElementById("savedCountBadge");
    if (badge) {
      badge.textContent = total;
      badge.style.display = total > 0 ? "inline-flex" : "none";
    }
    const mt = document.getElementById("savedModalTotal");
    if (mt) mt.textContent = total;

    document.querySelectorAll("[data-bm-type]").forEach(btn => {
      const starred = isBm(btn.dataset.bmType, btn.dataset.bmId);
      btn.classList.toggle("starred", starred);
      btn.textContent = starred ? "★" : "☆";
    });
  }
  window.DB_SYNC_STARS = syncStars;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bm-type]");
    if (!btn) return;
    e.stopPropagation();
    toggleBm(btn.dataset.bmType, btn.dataset.bmId);
    const modal = document.getElementById("savedModal");
    if (modal && !modal.classList.contains("hidden")) renderSavedModal();
    if (fcFilter === "saved") renderDbFlashcards();
  });

  let savedTab = "all";
  function renderSavedModal() {
    const body = document.getElementById("savedModalBody");
    if (!body) return;
    const html = [];

    if (savedTab === "all" || savedTab === "topics") {
      const allSources = [
        { tab: "theory", arr: getSafeArray("THEORY_DATA") },
        { tab: "mapping", arr: getSafeArray("MAPPING_DATA") },
        { tab: "sql", arr: getSafeArray("SQL_DATA") },
        { tab: "select", arr: getSafeArray("SELECT_DATA") }
      ];
      allSources.forEach(src => {
        src.arr.forEach(item => {
          const key = item.id || item.title;
          if (isBm("topics", key)) {
            html.push(`
              <div class="saved-item-card">
                <div>
                  <span class="topic-pill">درس · ${escapeHtml(SECTION_META[src.tab].label)}</span>
                  <div style="font-weight:800;margin-top:6px;">${escapeHtml(item.title)}</div>
                  ${item.summary ? `<div style="font-size:0.85rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(item.summary)}</div>` : ""}
                  <button type="button" class="pill-btn" style="margin-top:8px;" data-jump-db-tab="${src.tab}" data-jump-db-id="${escapeHtml(item.id || "")}">فتح الدرس ←</button>
                </div>
                <button type="button" class="star-btn starred" data-bm-type="topics" data-bm-id="${escapeHtml(key)}">★</button>
              </div>
            `);
          }
        });
      });
    }

    if (savedTab === "all" || savedTab === "terms") {
      getSafeArray("GLOSSARY_DATA").forEach(term => {
        if (isBm("terms", term.en)) {
          html.push(`
            <div class="saved-item-card">
              <div>
                <span class="topic-pill">مصطلح</span>
                <div style="font-weight:800;margin-top:6px;"><bdi dir="ltr">${escapeHtml(term.en)}</bdi> — ${escapeHtml(term.ar)}</div>
                <div style="font-size:0.85rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(term.meaning)}</div>
              </div>
              <button type="button" class="star-btn starred" data-bm-type="terms" data-bm-id="${escapeHtml(term.en)}">★</button>
            </div>
          `);
        }
      });
    }

    if (savedTab === "all" || savedTab === "flashcards") {
      DB_FLASHCARDS.forEach(c => {
        if (isBm("flashcards", c.id)) {
          html.push(`
            <div class="saved-item-card">
              <div>
                <span class="topic-pill">بطاقة · ${escapeHtml(c.tag)}</span>
                <div style="font-weight:800;margin-top:6px;">${escapeHtml(c.front)}</div>
                <div style="font-size:0.85rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(c.back)}</div>
              </div>
              <button type="button" class="star-btn starred" data-bm-type="flashcards" data-bm-id="${c.id}">★</button>
            </div>
          `);
        }
      });
    }

    if (savedTab === "all" || savedTab === "questions") {
      const exams = getSafeArray("EXAMS_DATA");
      exams.forEach(ex => {
        (ex.questions || []).forEach((q, idx) => {
          const qKey = `${ex.title || "exam"}::${idx}`;
          if (isBm("questions", qKey)) {
            html.push(`
              <div class="saved-item-card">
                <div>
                  <span class="topic-pill">سؤال · ${escapeHtml(ex.title || "امتحان")}</span>
                  <div style="font-weight:800;margin-top:6px;">${escapeHtml(q.question)}</div>
                  <div style="font-size:0.85rem;color:var(--green);font-weight:800;margin-top:4px;">الإجابة: ${escapeHtml(q.options[q.correctIndex])}</div>
                </div>
                <button type="button" class="star-btn starred" data-bm-type="questions" data-bm-id="${escapeHtml(qKey)}">★</button>
              </div>
            `);
          }
        });
      });
    }

    body.innerHTML = html.length
      ? html.join("")
      : `<div style="text-align:center;padding:28px;color:var(--text-muted);font-weight:700;">لا توجد عناصر محفوظة بعد. اضغط على أيقونة النجمة ☆ في أي درس أو مصطلح أو بطاقة أو سؤال لحفظه هنا.</div>`;

    body.querySelectorAll("[data-jump-db-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("savedModal").classList.add("hidden");
        switchTab(btn.dataset.jumpDbTab);
        const id = btn.dataset.jumpDbId;
        if (id) {
          setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        }
      });
    });
  }

  document.getElementById("openSavedBtn").addEventListener("click", () => {
    renderSavedModal();
    document.getElementById("savedModal").classList.remove("hidden");
  });
  document.getElementById("closeSavedBtn").addEventListener("click", () => {
    document.getElementById("savedModal").classList.add("hidden");
  });
  document.getElementById("savedModal").addEventListener("click", (e) => {
    if (e.target.id === "savedModal") document.getElementById("savedModal").classList.add("hidden");
  });
  document.querySelectorAll("[data-saved-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-saved-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      savedTab = btn.dataset.savedTab;
      renderSavedModal();
    });
  });

  /* ---------- 5. FLASHCARDS ENGINE ---------- */
  let fcFilter = "all";
  let fcIdx = 0;
  let fcFlipped = false;
  let fcDone = false;
  let fcMastered = safeLoad(FC_KEY, []);
  if (!Array.isArray(fcMastered)) fcMastered = [];

  function getFcDeck() {
    if (fcFilter === "all") return DB_FLASHCARDS;
    if (fcFilter === "saved") return DB_FLASHCARDS.filter(c => isBm("flashcards", c.id));
    return DB_FLASHCARDS.filter(c => c.cat === fcFilter);
  }

  function renderDbFlashcards() {
    const container = document.getElementById("dbFlashcardsContainer");
    if (!container) return;
    const badge = document.getElementById("dbFcMasteredBadge");
    if (badge) badge.textContent = `${fcMastered.length} / ${DB_FLASHCARDS.length}`;

    const deck = getFcDeck();
    if (!deck.length) {
      container.innerHTML = `<div class="neo-card" style="padding:26px;text-align:center;color:var(--text-muted);font-weight:700;">لا توجد بطاقات في هذا القسم حالياً.</div>`;
      return;
    }

    if (fcDone) {
      container.innerHTML = `
        <div class="neo-card" style="padding:28px;text-align:center;max-width:560px;margin:0 auto;">
          <h3 style="margin:0 0 8px;">أحسنت! أنهيت مراجعة جميع البطاقات (${deck.length}) ✓</h3>
          <p style="color:var(--text-muted);margin:0 0 16px;">يمكنك إعادة المراجعة من البداية أو اختيار قسم آخر.</p>
          <button type="button" class="btn-primary" id="dbFcRestart">إعادة المراجعة من البداية</button>
        </div>
      `;
      document.getElementById("dbFcRestart").addEventListener("click", () => {
        fcIdx = 0; fcFlipped = false; fcDone = false; renderDbFlashcards();
      });
      return;
    }

    const safeIdx = Math.min(fcIdx, deck.length - 1);
    const card = deck[safeIdx];
    const starred = isBm("flashcards", card.id);

    container.innerHTML = `
      <div class="dbfc-shell">
        <div class="dbfc-nav">
          <button type="button" class="btn-secondary" id="dbFcPrev" ${safeIdx === 0 ? "disabled" : ""}>→ السابق</button>
          <span class="topic-pill" dir="ltr">${safeIdx + 1} / ${deck.length} · ${card.tag}</span>
          <button type="button" class="btn-secondary" id="dbFcNext">التالي ←</button>
        </div>

        <div class="dbfc-scene" id="dbFcScene">
          <div class="dbfc-card ${fcFlipped ? "flipped" : ""}">
            <div class="dbfc-face">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="topic-pill">${escapeHtml(card.tag)}</span>
                <button type="button" class="star-btn ${starred ? "starred" : ""}" data-bm-type="flashcards" data-bm-id="${card.id}">${starred ? "★" : "☆"}</button>
              </div>
              <div style="text-align:center;padding:22px 10px;">
                <h3 style="margin:0;font-size:1.2rem;line-height:1.65;">${escapeHtml(card.front)}</h3>
              </div>
              <div style="text-align:center;color:var(--teal);font-weight:800;font-size:0.86rem;">اضغط على البطاقة لعرض الإجابة ↻</div>
            </div>

            <div class="dbfc-face dbfc-face-back">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="topic-pill" style="background:var(--green-soft);color:var(--green);">الإجابة النموذجية</span>
                <button type="button" class="star-btn ${starred ? "starred" : ""}" data-bm-type="flashcards" data-bm-id="${card.id}">${starred ? "★" : "☆"}</button>
              </div>
              <div style="padding:18px 8px;font-size:1.02rem;font-weight:700;line-height:1.75;">
                ${escapeHtml(card.back)}
              </div>
              <div style="text-align:center;color:var(--text-muted);font-size:0.82rem;">قيّم مستواك للانتقال للبطاقة التالية</div>
            </div>
          </div>
        </div>

        <div class="dbfc-rate-grid" id="dbFcRateGrid" style="display:${fcFlipped ? "grid" : "none"};">
          <button type="button" class="btn-secondary" id="dbFcReview">تحتاج مراجعة</button>
          <button type="button" class="btn-primary" id="dbFcKnow">أعرفها جيداً ✓</button>
        </div>
        <div id="dbFcFlipWrap" style="text-align:center;display:${fcFlipped ? "none" : "block"};">
          <button type="button" class="btn-primary" id="dbFcFlipBtn">اقلب البطاقة ↻</button>
        </div>
      </div>
    `;

    function toggleDbFlip(nextVal) {
      fcFlipped = typeof nextVal === "boolean" ? nextVal : !fcFlipped;
      const cardEl = container.querySelector(".dbfc-card");
      const rateGrid = document.getElementById("dbFcRateGrid");
      const flipWrap = document.getElementById("dbFcFlipWrap");
      if (cardEl) cardEl.classList.toggle("flipped", fcFlipped);
      if (rateGrid) rateGrid.style.display = fcFlipped ? "grid" : "none";
      if (flipWrap) flipWrap.style.display = fcFlipped ? "none" : "block";
    }

    document.getElementById("dbFcScene").addEventListener("click", (e) => {
      if (e.target.closest("[data-bm-type]")) return;
      toggleDbFlip();
    });
    const fb = document.getElementById("dbFcFlipBtn");
    if (fb) fb.addEventListener("click", () => toggleDbFlip(true));
    document.getElementById("dbFcPrev").addEventListener("click", () => { if (fcIdx > 0) { fcIdx--; fcFlipped = false; renderDbFlashcards(); } });
    document.getElementById("dbFcNext").addEventListener("click", () => { fcFlipped = false; if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++; renderDbFlashcards(); });
    const kb = document.getElementById("dbFcKnow");
    if (kb) kb.addEventListener("click", () => {
      if (!fcMastered.includes(card.id)) { fcMastered.push(card.id); safeSave(FC_KEY, fcMastered); }
      fcFlipped = false; if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++; renderDbFlashcards();
    });
    const rb = document.getElementById("dbFcReview");
    if (rb) rb.addEventListener("click", () => {
      fcMastered = fcMastered.filter(x => x !== card.id); safeSave(FC_KEY, fcMastered);
      fcFlipped = false; if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++; renderDbFlashcards();
    });
  }

  document.querySelectorAll("[data-dbfc]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-dbfc]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      fcFilter = btn.dataset.dbfc;
      fcIdx = 0; fcFlipped = false; fcDone = false;
      renderDbFlashcards();
    });
  });

  /* ---------- 6. UNIFIED SANDBOX SQL PRACTICE LAB (ZERO JOIN) ---------- */
  const SAMPLE_STUDENTS = [
    { ID: 1, Name: "Ahmed", Grade: 92, Dept: "CS", Age: 20 },
    { ID: 2, Name: "Sara", Grade: 85, Dept: "IT", Age: 21 },
    { ID: 3, Name: "Omar", Grade: 78, Dept: "CS", Age: 19 },
    { ID: 4, Name: "Aya", Grade: 95, Dept: "CS", Age: 20 },
    { ID: 5, Name: "Mona", Grade: 64, Dept: "IS", Age: 22 },
    { ID: 6, Name: "Ali", Grade: 45, Dept: "IT", Age: 21 },
    { ID: 7, Name: "Youssef", Grade: 88, Dept: "IT", Age: 20 },
    { ID: 8, Name: "Nour", Grade: null, Dept: "IS", Age: 19 }
  ];
  const COL_NAMES = ["ID", "Name", "Grade", "Dept", "Age"];
  const STUDENTS_TABLES_MAP = {
    students: {
      name: "Students",
      cols: COL_NAMES.slice(),
      colTypes: {},
      rows: SAMPLE_STUDENTS.map(r => Object.assign({}, r))
    }
  };

  const SQL_CHALLENGES = [
    {
      id: "sql-1",
      type: "select",
      badge: "SELECT *",
      title: "عرض جميع بيانات جدول Students",
      prompt: "اكتب استعلام SQL لعرض كل الأعمدة والصفوف الموجودة في جدول Students.",
      expectedSql: "SELECT * FROM Students",
      orderMatters: false,
      hint: "استخدم SELECT * متبوعة بـ FROM Students",
      solution: "SELECT * FROM Students;"
    },
    {
      id: "sql-2",
      type: "select",
      badge: "WHERE + ORDER BY",
      title: "الطلاب المتفوقون مرتبون تنازلياً",
      prompt: "اعرض Name و Grade للطلاب اللي درجتهم أكبر من 80 (Grade > 80) مرتبين تنازلياً حسب الدرجة.",
      expectedSql: "SELECT Name, Grade FROM Students WHERE Grade > 80 ORDER BY Grade DESC",
      orderMatters: true,
      hint: "استخدم SELECT Name, Grade FROM Students WHERE Grade > 80 ORDER BY Grade DESC",
      solution: "SELECT Name, Grade\nFROM Students\nWHERE Grade > 80\nORDER BY Grade DESC;"
    },
    {
      id: "sql-3",
      type: "select",
      badge: "MAX / TOP 1",
      title: "أعلى درجة بين جميع الطلاب",
      prompt: "اعرض أعلى درجة (Grade) بين جميع الطلاب في جدول Students (يُقبل استخدام MAX(Grade) أو TOP 1 مع ORDER BY DESC).",
      expectedSql: "SELECT MAX(Grade) FROM Students",
      orderMatters: false,
      hint: "يمكنك كتابة SELECT MAX(Grade) FROM Students أو SELECT TOP 1 Grade FROM Students ORDER BY Grade DESC",
      solution: "SELECT MAX(Grade) AS MaxGrade FROM Students;"
    },
    {
      id: "sql-4",
      type: "select",
      badge: "DISTINCT",
      title: "الأقسام بدون تكرار",
      prompt: "اعرض أسماء الأقسام (Dept) الموجودة في جدول Students بدون أي تكرار.",
      expectedSql: "SELECT DISTINCT Dept FROM Students",
      orderMatters: false,
      hint: "استخدم الكلمة المفتاحية DISTINCT قبل اسم العمود Dept.",
      solution: "SELECT DISTINCT Dept FROM Students;"
    },
    {
      id: "sql-5",
      type: "select",
      badge: "LIKE",
      title: "الطلاب اللي أسماؤهم تبدأ بحرف A",
      prompt: "اعرض Name فقط للطلاب الذين تبدأ أسماؤهم بحرف 'A'.",
      expectedSql: "SELECT Name FROM Students WHERE Name LIKE 'A%'",
      orderMatters: false,
      hint: "استخدم المعامل LIKE 'A%' مع شرط WHERE.",
      solution: "SELECT Name FROM Students WHERE Name LIKE 'A%';"
    },
    {
      id: "sql-6",
      type: "select",
      badge: "BETWEEN",
      title: "الطلاب بدرجات بين 70 و 90",
      prompt: "اعرض Name و Grade للطلاب اللي درجتهم بين 70 و 90 (شاملة الحدين).",
      expectedSql: "SELECT Name, Grade FROM Students WHERE Grade BETWEEN 70 AND 90",
      orderMatters: false,
      hint: "استخدم Grade BETWEEN 70 AND 90 أو Grade >= 70 AND Grade <= 90.",
      solution: "SELECT Name, Grade FROM Students WHERE Grade BETWEEN 70 AND 90;"
    },
    {
      id: "sql-7",
      type: "select",
      badge: "GROUP BY + HAVING",
      title: "عدد الطلاب في الأقسام التي بها أكثر من طالبين",
      prompt: "اعرض القسم (Dept) وعدد الطلاب فيه COUNT(*) فقط للأقسام اللي فيها أكثر من طالبين (> 2).",
      expectedSql: "SELECT Dept, COUNT(*) FROM Students GROUP BY Dept HAVING COUNT(*) > 2",
      orderMatters: false,
      hint: "جمّع بـ GROUP BY Dept ثم فلتر المجموعات بـ HAVING COUNT(*) > 2.",
      solution: "SELECT Dept, COUNT(*) AS StudentCount\nFROM Students\nGROUP BY Dept\nHAVING COUNT(*) > 2;"
    },
    {
      id: "sql-8",
      type: "ddl",
      badge: "DDL · ALTER TABLE",
      title: "إضافة عمود Email لجدول Students",
      prompt: "اكتب أمر T-SQL لإضافة عمود جديد باسم Email من نوع VARCHAR(100) إلى جدول Students.",
      expectedSql: "ALTER TABLE Students ADD Email VARCHAR(100);",
      hint: "الصيغة في SQL Server: ALTER TABLE Students ADD Email VARCHAR(100);",
      solution: "ALTER TABLE Students ADD Email VARCHAR(100);"
    },
    {
      id: "sql-9",
      type: "dml",
      badge: "DML · UPDATE",
      title: "تحديث درجة الطالب رقم 3",
      prompt: "اكتب أمر UPDATE لتعديل درجة (Grade) الطالب صاحب ID = 3 لتصبح 95.",
      expectedSql: "UPDATE Students SET Grade = 95 WHERE ID = 3;",
      hint: "UPDATE Students SET Grade = 95 WHERE ID = 3;",
      solution: "UPDATE Students SET Grade = 95 WHERE ID = 3;"
    },
    {
      id: "sql-10",
      type: "dml",
      badge: "DML · DELETE",
      title: "حذف الطلاب بدرجة أقل من 50",
      prompt: "اكتب أمر DELETE لحذف كل الطلاب الذين درجتهم (Grade) أقل من 50 من جدول Students.",
      expectedSql: "DELETE FROM Students WHERE Grade < 50;",
      hint: "DELETE FROM Students WHERE Grade < 50;",
      solution: "DELETE FROM Students WHERE Grade < 50;"
    }
  ];

  let solvedSql = safeLoad(LAB_KEY, []);
  if (!Array.isArray(solvedSql)) solvedSql = [];
  const sqlDrafts = {};
  const sqlFeedback = {};
  const sqlLiveTables = {};
  const sqlShowHint = {};
  const sqlShowSol = {};

  function renderSqlLab() {
    const schemaBox = document.getElementById("sqlLabSchemaBox");
    const container = document.getElementById("sqlLabChallengesContainer");
    const progBadge = document.getElementById("sqlLabProgressBadge");
    if (!schemaBox || !container) return;

    if (progBadge) progBadge.textContent = `${solvedSql.length} / ${SQL_CHALLENGES.length}`;

    schemaBox.innerHTML = `
      <div class="neo-card-head">
        <div class="neo-head-right">
          <span class="num-badge">DB</span>
          <h3 class="card-title">الجدول التدريبي: <bdi dir="ltr">Students (ID, Name, Grade, Dept, Age)</bdi></h3>
        </div>
        <span class="topic-pill">8 صفوف</span>
      </div>
      <div class="neo-card-body">
        ${renderTableHtml({
          headers: COL_NAMES,
          rows: SAMPLE_STUDENTS.map(r => COL_NAMES.map(c => (r[c] === null ? "NULL" : String(r[c]))))
        }, true)}
      </div>
    `;

    container.innerHTML = SQL_CHALLENGES.map((ch, idx) => {
      const solved = solvedSql.includes(ch.id);
      const val = sqlDrafts[ch.id] || "";
      const fb = sqlFeedback[ch.id];
      const liveTbl = sqlLiveTables[ch.id];

      return `
        <article class="neo-card">
          <div class="neo-card-head">
            <div class="neo-head-right">
              <span class="num-badge">${String(idx + 1).padStart(2, "0")}</span>
              <h3 class="card-title">${escapeHtml(ch.title)}</h3>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              ${solved ? `<span class="topic-pill" style="background:var(--green-soft);color:var(--green);">✓ تم الحل</span>` : ""}
              <span class="topic-pill" dir="ltr">${escapeHtml(ch.badge)}</span>
            </div>
          </div>
          <div class="neo-card-body">
            <p class="card-summary">${escapeHtml(ch.prompt)}</p>
            <textarea dir="ltr" class="sql-editor" id="sql-ed-${ch.id}" spellcheck="false" placeholder="Write your SQL query here...">${escapeHtml(val)}</textarea>
            <div class="sql-lab-actions">
              <button type="button" class="btn-primary" data-run-sql="${ch.id}">تشغيل والتحقق ▶</button>
              <button type="button" class="btn-secondary" data-hint-sql="${ch.id}">💡 تلميح</button>
              <button type="button" class="btn-secondary" data-sol-sql="${ch.id}">👁️ إظهار الحل النموذجي</button>
            </div>
            ${fb ? `<div class="sql-fb ${fb.ok ? "ok" : "err"}">${fb.ok ? "✓ " : "✕ "}${escapeHtml(fb.msg)}</div>` : ""}
            ${liveTbl ? `<div class="sql-live-result">${renderTableHtml({ title: liveTbl.title || "ناتج استعلامك (Live Output):", headers: liveTbl.headers, rows: liveTbl.rows.map(r => r.map(v => (v === null ? "NULL" : String(v)))) }, true)}</div>` : ""}
            ${sqlShowHint[ch.id] ? `<div class="sql-hint-box"><strong>💡 تلميح:</strong> ${escapeHtml(ch.hint)}</div>` : ""}
            ${sqlShowSol[ch.id] ? `<div class="sql-sol-box">${escapeHtml(ch.solution)}</div>` : ""}
          </div>
        </article>
      `;
    }).join("");

    SQL_CHALLENGES.forEach(ch => {
      const ed = document.getElementById(`sql-ed-${ch.id}`);
      if (ed) ed.addEventListener("input", () => { sqlDrafts[ch.id] = ed.value; });
    });

    container.querySelectorAll("[data-run-sql]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.runSql;
        const ch = SQL_CHALLENGES.find(x => x.id === id);
        const raw = document.getElementById(`sql-ed-${id}`)?.value || "";
        sqlDrafts[id] = raw;

        const res = window.DBSqlEngine.gradeSubmission({
          userSql: raw,
          expectedSql: ch.expectedSql,
          tablesMap: STUDENTS_TABLES_MAP,
          orderMatters: ch.orderMatters
        });

        sqlFeedback[id] = { ok: res.ok, msg: res.msg };
        if (res.liveTable) {
          sqlLiveTables[id] = res.liveTable;
        } else {
          delete sqlLiveTables[id];
        }
        if (res.ok && !solvedSql.includes(id)) {
          solvedSql.push(id);
          safeSave(LAB_KEY, solvedSql);
        }
        renderSqlLab();
      });
    });

    container.querySelectorAll("[data-hint-sql]").forEach(btn => {
      btn.addEventListener("click", () => {
        sqlShowHint[btn.dataset.hintSql] = !sqlShowHint[btn.dataset.hintSql];
        renderSqlLab();
      });
    });

    container.querySelectorAll("[data-sol-sql]").forEach(btn => {
      btn.addEventListener("click", () => {
        sqlShowSol[btn.dataset.solSql] = !sqlShowSol[btn.dataset.solSql];
        renderSqlLab();
      });
    });
  }

  /* ---------- 7. PRACTICE QUIZ SECTION (PDFs + Interactive Practice) ---------- */
  const PRACTICE_QUIZ_QS = [
    { n: 1, q: "Which sequence correctly represents the simplified path for accessing persistent data?", opts: ["a) User -> Server -> Client App -> Database -> DBMS", "b) User -> DBMS -> Client App -> Server -> Database", "c) User -> Client App -> DBMS -> Server -> Database", "d) User -> Client App -> Server -> DBMS -> Database"], ans: 3, ar: "المستخدم يتعامل مع Client App ثم Server ثم DBMS الذي يصل بدوره إلى Database." },
    { n: 2, q: "Which file-based problem occurs when applications are tightly coupled to physical file formats?", opts: ["a) Data isolation", "b) Program dependence", "c) Concurrent access", "d) Data inconsistency"], ans: 1, ar: "الاعتماد على البرامج (Program dependence): أي تغيير في بنية الملف الفيزيائية يتطلب تعديل كل البرامج المرتبطة به." },
    { n: 3, q: "Which item is an example of qualitative data?", opts: ["a) Salary", "b) Age", "c) Temperature", "d) Department"], ans: 3, ar: "اسم القسم (Department) بيانات نوعية/وصفية (Qualitative)، بينما Salary و Age و Temperature بيانات رقمية كمية." },
    { n: 4, q: "Which case illustrates data inconsistency rather than data redundancy?", opts: ["a) Conflicting values", "b) Repeated storage", "c) Isolated files", "d) Custom searches"], ans: 0, ar: "عدم الاتساق (Inconsistency) يعني تضارب القيم لنفس الحقيقة بين النسخ (Conflicting values)، وليس مجرد التكرار." },
    { n: 5, q: "In declarative querying, what does SQL specify?", opts: ["a) Desired data", "b) Disk navigation", "c) Physical layout", "d) Storage blocks"], ans: 0, ar: "SQL لغة تصريحية تحدد «البيانات المطلوبة» (Desired data) فقط دون تحديد كيفية الوصول الفيزيائي للقرص." },
    { n: 6, q: "In a three-tier architecture, which component sits between the client and the database server?", opts: ["a) Application server", "b) Client app", "c) Database server", "d) Distributed site"], ans: 0, ar: "خادم التطبيقات (Application server) يقع في الطبقة الوسطى بين العميل وخادم قاعدة البيانات." },
    { n: 7, q: "Which detail is handled at the internal level of the three-schema architecture?", opts: ["a) User views", "b) Logical schema", "c) Disk pages", "d) Dean reports"], ans: 2, ar: "المستوى الداخلي (Internal level) يعالج تفاصيل التخزين الفيزيائي مثل Disk pages والفهارس." },
    { n: 8, q: "Adding a search index without changing the conceptual schema illustrates which type of data independence?", opts: ["a) External redesign", "b) Data inconsistency", "c) Logical independence", "d) Physical independence"], ans: 3, ar: "تعديل التخزين الفيزيائي (مثل إضافة Index) دون التأثير على Conceptual Schema هو Physical data independence." },
    { n: 9, q: "What is the primary role of a database driver?", opts: ["a) Code compiler", "b) Communication bridge", "c) Backup manager", "d) Schema designer"], ans: 1, ar: "يعمل الـ Database driver كجسر اتصال (Communication bridge) بين التطبيق ونظام إدارة قواعد البيانات." },
    { n: 10, q: "What type of information does a dean or administrator need in a registration system?", opts: ["a) Class lists", "b) Grade entry", "c) Aggregated / historical data", "d) Student profile"], ans: 2, ar: "الإدارة العليا والعميد يحتاجون بيانات مجمّعة وتاريخية (Aggregated / historical data) لدعم القرار." },
    { n: 11, q: "Student 101 registers for DB101 in Fall 2026. How should this occurrence be classified?", opts: ["a) Process", "b) Event", "c) Entity type", "d) Attribute"], ans: 1, ar: "تسجيل طالب محدد في مقرر محدد في فصل محدد يمثّل حدثاً زمنياً (Event)." },
    { n: 12, q: "A student may not register twice for the same course in one semester. Which constraint does this rule express?", opts: ["a) Identifier uniqueness", "b) Historical retention", "c) Duplicate prevention", "d) Allowed values"], ans: 2, ar: "منع تسجيل الطالب مرتين في نفس المقرر بنفس الفصل هو قيد منع التكرار (Duplicate prevention)." },
    { n: 13, q: "What makes a business rule suitable for data modeling?", opts: ["a) Testable statement", "b) Drawing convenience", "c) Implicit notation", "d) Interface detail"], ans: 0, ar: "قاعدة العمل الجيدة للنمذجة يجب أن تكون جملة واضحة قابلة للاختبار والتحقق (Testable statement)." },
    { n: 14, q: "Before modeling the ambiguous rule \"Each course has an instructor,\" what should the designer do?", opts: ["a) Assume one", "b) Assume many", "c) Delete it", "d) Clarify rule"], ans: 3, ar: "يجب توضيح القاعدة الغامضة مع أصحاب النظام (Clarify rule) بدلاً من التخمين أو الحذف." },
    { n: 15, q: "An Address consists of Street, City, and PostalCode. How is Address classified?", opts: ["a) Simple", "b) Derived", "c) Key", "d) Composite"], ans: 3, ar: "الصفة التي تتفرع إلى مكونات أصغر ذات معنى تُصنّف كصفة مركبة (Composite attribute)." },
    { n: 16, q: "Which pair correctly classifies Age and StudentID?", opts: ["a) Age: Key / ID: Derived", "b) Age: Composite / ID: Simple", "c) Age: Derived / ID: Key", "d) Age: Multi-valued / ID: Derived"], ans: 2, ar: "العمر Age صفة مشتقة (Derived) من تاريخ الميلاد، بينما StudentID صفة مفتاحية (Key)." },
    { n: 17, q: "Each active student has one university ID card, and each card belongs to one student. What is the relationship cardinality?", opts: ["a) 1:N", "b) 1..1", "c) 1:1", "d) N..1"], ans: 2, ar: "طالب واحد لكل بطاقة وبطاقة واحدة لكل طالب تعني علاقة 1:1." },
    { n: 18, q: "An employee supervises another employee within the same Employee entity type. What type of relationship is this?", opts: ["a) Binary", "b) Ternary", "c) Recursive", "d) Many-to-many"], ans: 2, ar: "ارتباط الكيان بنفسه (Employee يشرف على Employee) يُسمّى علاقة تعاودية/ذاتية (Recursive)." },
    { n: 19, q: "What is the main difference between a relationship and an associative entity?", opts: ["a) Entity identification", "b) Physical storage", "c) Data retrieval", "d) Association-specific data"], ans: 3, ar: "الكيان الترابطي (Associative entity) يُستخدم عندما تحمل العلاقة بيانات خاصة بالارتباط نفسه (Association-specific data)." },
    { n: 20, q: "A student receives different grades in different courses. Where should the Grade attribute be assigned?", opts: ["a) Student", "b) Course", "c) Enrollment", "d) Department"], ans: 2, ar: "الدرجة Grade تعتمد على الطالب والمقرر معاً، لذا تنتمي إلى العلاقة/الكيان الترابطي Enrollment." }
  ];

  let quizPdfMode = "unsolved";
  let quizPdfZoom = 1.0; // Relative to natural 100% reading width (capped at 840px on desktop, full width on mobile)
  let quizPdfExpanded = false;
  let quizPdfPage = 1;
  let quizPdfNumPages = 0;
  let quizPdfRenderSeq = 0;
  let quizPdfLastRenderedWidth = 0;
  let quizPdfLastRenderedUrl = "";
  let quizPdfResizeObserver = null;
  let quizPdfResizeTimer = null;
  let quizPdfZoomTimer = null;
  let quizPdfPageObserver = null;
  let dbPdfJsPromise = null;
  const dbPdfDocCache = new Map();
  const dbPdfBaseDimsCache = new Map();
  const dbPdfActiveTasks = new Map();
  const quizAnswers = {};

  async function loadDbPdfJs() {
    if (!dbPdfJsPromise) {
      dbPdfJsPromise = import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs").then((lib) => {
        lib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs";
        return lib;
      });
    }
    return dbPdfJsPromise;
  }

  async function getDbPdfDoc(pdfUrl) {
    if (dbPdfDocCache.has(pdfUrl)) {
      return dbPdfDocCache.get(pdfUrl);
    }
    const pdfjsLib = await loadDbPdfJs();
    const res = await fetch(pdfUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    const loadingTask = pdfjsLib.getDocument({
      data: bytes,
      cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/cmaps/",
      cMapPacked: true,
      standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/standard_fonts/",
      useSystemFonts: true
    });
    const pdfDoc = await loadingTask.promise;
    dbPdfDocCache.set(pdfUrl, pdfDoc);
    return pdfDoc;
  }

  function cancelAllDbPdfTasks() {
    dbPdfActiveTasks.forEach((task) => {
      try { task.cancel(); } catch {}
    });
    dbPdfActiveTasks.clear();
  }

  function computeDbPdfEffectiveScale(stage, baseWidth) {
    const cs = window.getComputedStyle(stage);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const availW = Math.max(260, stage.clientWidth - padX - 8);
    // Full Fit-to-Width is the 100% baseline on both desktop and mobile
    const baseScale = availW / baseWidth;
    return Math.min(3.5, Math.max(0.4, baseScale * quizPdfZoom));
  }

  async function renderSingleDbPdfPage(pdfDoc, pageNum, slot, effScale, seq) {
    if (seq !== quizPdfRenderSeq) return;
    if (slot.dataset.renderedScale === String(effScale.toFixed(3))) return;

    const existing = dbPdfActiveTasks.get(pageNum);
    if (existing) {
      try { existing.cancel(); } catch {}
      dbPdfActiveTasks.delete(pageNum);
    }

    try {
      const page = await pdfDoc.getPage(pageNum);
      if (seq !== quizPdfRenderSeq) return;

      const vp = page.getViewport({ scale: effScale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.floor(vp.width);
      const cssH = Math.floor(vp.height);

      slot.style.width = `${cssW}px`;
      slot.style.height = `${cssH}px`;

      let canvas = slot.querySelector("canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.dir = "ltr";
        slot.insertBefore(canvas, slot.firstChild);
      }

      canvas.width = Math.floor(vp.width * dpr);
      canvas.height = Math.floor(vp.height * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.direction = "ltr";
      const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
      const task = page.render({ canvasContext: ctx, viewport: vp, transform });
      dbPdfActiveTasks.set(pageNum, task);
      await task.promise;
      dbPdfActiveTasks.delete(pageNum);
      if (seq === quizPdfRenderSeq) {
        slot.dataset.renderedScale = String(effScale.toFixed(3));
      }
    } catch (err) {
      if (err && err.name !== "RenderingCancelledException") {
        // ignore transient errors
      }
    }
  }

  async function renderDbPdfPages(pdfUrl, preserveScroll = false) {
    const stage = document.getElementById("dbPdfStage");
    const pageLabel = document.getElementById("dbPdfPageLabel");
    const zoomLabel = document.getElementById("dbPdfZoomLabel");
    if (!stage) return;

    const stageWidth = stage.clientWidth;
    if (stageWidth < 100) return;

    // Capture exact scroll ratio BEFORE resizing so zooming never jumps pages
    const prevRatio = preserveScroll && stage.scrollHeight > 0
      ? (stage.scrollTop + stage.clientHeight * 0.25) / stage.scrollHeight
      : 0;

    const seq = ++quizPdfRenderSeq;
    const isSameDoc = quizPdfLastRenderedUrl === pdfUrl && stage.querySelectorAll(".db-pdf-page-slot").length > 0;
    quizPdfLastRenderedWidth = stageWidth;
    quizPdfLastRenderedUrl = pdfUrl;

    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(quizPdfZoom * 100)}%`;
    }

    cancelAllDbPdfTasks();
    if (quizPdfPageObserver) {
      quizPdfPageObserver.disconnect();
      quizPdfPageObserver = null;
    }

    if (!isSameDoc) {
      stage.innerHTML = `<div class="db-pdf-loading">جاري تحميل صفحات الـ PDF...</div>`;
      if (pageLabel) pageLabel.textContent = "— / —";
    }

    try {
      const pdfDoc = await getDbPdfDoc(pdfUrl);
      if (seq !== quizPdfRenderSeq) return;

      quizPdfNumPages = pdfDoc.numPages;
      if (!isSameDoc) quizPdfPage = 1;
      if (pageLabel) pageLabel.textContent = `${quizPdfPage} / ${quizPdfNumPages}`;

      // Cache base page dimensions (scale 1) once per PDF URL for instant synchronous slot sizing
      let baseDims = dbPdfBaseDimsCache.get(pdfUrl);
      if (!baseDims) {
        baseDims = [];
        const p1 = await pdfDoc.getPage(1);
        const vp1 = p1.getViewport({ scale: 1 });
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          baseDims.push({ width: vp1.width, height: vp1.height });
        }
        dbPdfBaseDimsCache.set(pdfUrl, baseDims);
      }
      if (seq !== quizPdfRenderSeq) return;

      const effScale = computeDbPdfEffectiveScale(stage, baseDims[0].width);

      // Synchronously create or resize all page slots so scrollHeight is immediately accurate
      let slots = Array.from(stage.querySelectorAll(".db-pdf-page-slot"));
      if (!isSameDoc || slots.length !== pdfDoc.numPages) {
        stage.innerHTML = "";
        slots = [];
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const slot = document.createElement("div");
          slot.className = "db-pdf-page-slot";
          slot.dataset.page = String(p);
          const badge = document.createElement("span");
          badge.className = "db-pdf-page-num";
          badge.textContent = String(p);
          slot.appendChild(badge);
          stage.appendChild(slot);
          slots.push(slot);
        }
      }

      slots.forEach((slot, idx) => {
        const d = baseDims[idx] || baseDims[0];
        const cssW = Math.floor(d.width * effScale);
        const cssH = Math.floor(d.height * effScale);
        slot.style.width = `${cssW}px`;
        slot.style.height = `${cssH}px`;
        const c = slot.querySelector("canvas");
        if (c) {
          c.style.width = `${cssW}px`;
          c.style.height = `${cssH}px`;
        }
        slot.dataset.renderedScale = "";
      });

      // Restore exact scroll anchor synchronously after slot resize (zero page jumping!)
      if (preserveScroll && prevRatio > 0) {
        stage.scrollTop = Math.max(0, prevRatio * stage.scrollHeight - stage.clientHeight * 0.25);
      } else if (!isSameDoc) {
        stage.scrollTop = 0;
      }

      // Lazy-render only visible pages + buffer via IntersectionObserver
      if (typeof IntersectionObserver !== "undefined") {
        quizPdfPageObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const slot = entry.target;
              const pNum = Number(slot.dataset.page);
              renderSingleDbPdfPage(pdfDoc, pNum, slot, effScale, seq);
            }
          });
        }, { root: stage, rootMargin: "420px 0px" });
        slots.forEach((slot) => quizPdfPageObserver.observe(slot));
      } else {
        slots.forEach((slot) => renderSingleDbPdfPage(pdfDoc, Number(slot.dataset.page), slot, effScale, seq));
      }
    } catch {
      if (seq !== quizPdfRenderSeq) return;
      stage.innerHTML = `<div class="db-pdf-error">تعذّر عرض الملف مباشرة داخل الصفحة. استخدم زر «فتح في تبويب جديد» أو «تحميل» في الشريط أعلاه.</div>`;
    }
  }

  function jumpDbPdfPage(target) {
    const stage = document.getElementById("dbPdfStage");
    if (!stage || quizPdfNumPages === 0) return;
    const clamped = Math.max(1, Math.min(quizPdfNumPages, target));
    quizPdfPage = clamped;
    const label = document.getElementById("dbPdfPageLabel");
    if (label) label.textContent = `${clamped} / ${quizPdfNumPages}`;
    const el = stage.querySelector(`[data-page="${clamped}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPracticeQuizSection() {
    const container = document.getElementById("quizPracticeContainer");
    if (!container) return;

    const isSolved = quizPdfMode === "solved";
    const pdfBase = isSolved
      ? "quiz/IT205-Practice-Quiz-Solved.pdf"
      : "quiz/IT205-Practice-Quiz-Unsolved.pdf";
    const pdfDownloadName = isSolved
      ? "IT205-Practice-Quiz-Solved.pdf"
      : "IT205-Practice-Quiz-Unsolved.pdf";
    const pdfTitle = isSolved
      ? "كويز تدريبي (محلول بالشرح) — PDF"
      : "كويز تدريبي (بدون حل) — PDF";

    const answeredCount = Object.keys(quizAnswers).length;
    const correctCount = Object.entries(quizAnswers).filter(([n, idx]) => {
      const q = PRACTICE_QUIZ_QS.find(x => x.n === Number(n));
      return q && q.ans === idx;
    }).length;

    container.innerHTML = `
      <div class="neo-card">
        <div class="neo-card-head">
          <div class="neo-head-right">
            <span class="num-badge">PDF</span>
            <h3 class="card-title">ملفات الكويز التدريبي (منسّقة وجاهزة للطباعة والمذاكرة)</h3>
          </div>
          <span class="topic-pill" dir="ltr">Practice Quiz</span>
        </div>
        <div class="neo-card-body">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" class="${!isSolved ? "btn-primary" : "btn-secondary"}" id="quizShowUnsolved">📄 عرض بدون حل (للتدريب)</button>
              <button type="button" class="${isSolved ? "btn-primary" : "btn-secondary"}" id="quizShowSolved">✅ عرض بالحل والشرح</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <a href="quiz/IT205-Practice-Quiz-Unsolved.pdf" download="IT205-Practice-Quiz-Unsolved.pdf" class="btn-secondary" style="text-decoration:none;">⬇ تحميل بدون حل</a>
              <a href="quiz/IT205-Practice-Quiz-Solved.pdf" download="IT205-Practice-Quiz-Solved.pdf" class="btn-primary" style="text-decoration:none;">⬇ تحميل المحلول</a>
            </div>
          </div>

          <div class="db-pdf-viewer ${quizPdfExpanded ? "is-fullscreen" : ""}" id="dbPdfViewerShell">
            <div class="db-pdf-toolbar">
              <strong class="db-pdf-title">${escapeHtml(pdfTitle)}</strong>

              <div class="db-pdf-controls">
                <div class="db-pdf-pill-group">
                  <button type="button" class="db-pdf-pill-btn" id="dbPdfPrev" title="الصفحة السابقة">›</button>
                  <span class="db-pdf-pill-label" id="dbPdfPageLabel" dir="ltr">— / —</span>
                  <button type="button" class="db-pdf-pill-btn" id="dbPdfNext" title="الصفحة التالية">‹</button>
                </div>

                <div class="db-pdf-pill-group">
                  <button type="button" class="db-pdf-pill-btn" id="dbPdfZoomOut" title="تصغير">−</button>
                  <button type="button" class="db-pdf-pill-btn db-pdf-zoom-fit" id="dbPdfZoomFit" title="إعادة للحجم الطبيعي 100%">
                    <span id="dbPdfZoomLabel">${Math.round(quizPdfZoom * 100)}%</span>
                  </button>
                  <button type="button" class="db-pdf-pill-btn" id="dbPdfZoomIn" title="تكبير">+</button>
                </div>

                <button type="button" class="btn-secondary db-pdf-action-btn" id="dbPdfExpand" title="توسيع / تصغير">
                  ${quizPdfExpanded ? "✕ تصغير" : "⛶ توسيع"}
                </button>
              </div>

              <div class="db-pdf-links">
                <a href="${pdfBase}" target="_blank" rel="noopener noreferrer" class="btn-secondary db-pdf-action-btn" style="text-decoration:none;">↗ فتح في تبويب جديد</a>
                <a href="${pdfBase}" download="${pdfDownloadName}" class="btn-primary db-pdf-action-btn" style="text-decoration:none;">⬇ تحميل</a>
              </div>
            </div>

            <div class="db-pdf-stage" id="dbPdfStage" dir="ltr"></div>
          </div>
        </div>
      </div>

      <div class="neo-card">
        <div class="neo-card-head">
          <div class="neo-head-right">
            <span class="num-badge">20</span>
            <h3 class="card-title">تدريب تفاعلي على أسئلة الكويز</h3>
          </div>
          <span class="topic-pill" dir="ltr">Score: ${correctCount} / ${answeredCount || 20}</span>
        </div>
        <div class="neo-card-body" style="display:flex;flex-direction:column;gap:14px;">
          ${PRACTICE_QUIZ_QS.map(q => {
            const sel = quizAnswers[q.n];
            const answered = sel !== undefined;
            return `
              <div style="border:1.5px solid var(--ink);border-radius:10px;padding:12px 14px;background:var(--surface-alt);">
                <div dir="ltr" style="font-weight:800;margin-bottom:8px;text-align:left;font-family:'JetBrains Mono','Cairo',sans-serif;font-size:0.92rem;">
                  <span style="color:var(--teal);margin-right:6px;">Q${String(q.n).padStart(2, "0")}.</span>${escapeHtml(q.q)}
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;" dir="ltr">
                  ${q.opts.map((opt, idx) => {
                    let style = "text-align:left;padding:8px 11px;border-radius:8px;cursor:pointer;font-weight:700;font-size:0.86rem;";
                    if (answered) {
                      if (idx === q.ans) style += "background:var(--green-soft);border:2px solid var(--green);color:var(--text);";
                      else if (idx === sel) style += "background:var(--danger-soft);border:2px solid var(--danger);color:var(--text);";
                      else style += "opacity:0.65;";
                    }
                    return `<button type="button" class="option-btn" style="${style}" data-pq-q="${q.n}" data-pq-opt="${idx}">${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${answered ? `<div class="note-box" style="margin-top:9px;padding:8px 12px;font-size:0.88rem;"><strong>${sel === q.ans ? "✓ إجابة صحيحة — " : "✕ الإجابة الصحيحة موضّحة بالأخضر — "}</strong>${escapeHtml(q.ar)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    const schedulePdfZoom = (nextZoom) => {
      quizPdfZoom = Math.min(2.0, Math.max(0.5, +nextZoom.toFixed(2)));
      const lbl = document.getElementById("dbPdfZoomLabel");
      if (lbl) lbl.textContent = `${Math.round(quizPdfZoom * 100)}%`;
      clearTimeout(quizPdfZoomTimer);
      quizPdfZoomTimer = setTimeout(() => renderDbPdfPages(pdfBase, true), 65);
    };

    document.getElementById("quizShowUnsolved").addEventListener("click", () => { quizPdfMode = "unsolved"; renderPracticeQuizSection(); });
    document.getElementById("quizShowSolved").addEventListener("click", () => { quizPdfMode = "solved"; renderPracticeQuizSection(); });
    document.getElementById("dbPdfPrev").addEventListener("click", () => jumpDbPdfPage(quizPdfPage - 1));
    document.getElementById("dbPdfNext").addEventListener("click", () => jumpDbPdfPage(quizPdfPage + 1));
    document.getElementById("dbPdfZoomOut").addEventListener("click", () => schedulePdfZoom(quizPdfZoom - 0.15));
    document.getElementById("dbPdfZoomIn").addEventListener("click", () => schedulePdfZoom(quizPdfZoom + 0.15));
    document.getElementById("dbPdfZoomFit").addEventListener("click", () => schedulePdfZoom(1.0));
    document.getElementById("dbPdfExpand").addEventListener("click", () => {
      quizPdfExpanded = !quizPdfExpanded;
      renderPracticeQuizSection();
    });

    const stage = document.getElementById("dbPdfStage");
    if (quizPdfResizeObserver) {
      quizPdfResizeObserver.disconnect();
      quizPdfResizeObserver = null;
    }
    if (stage) {
      stage.addEventListener("scroll", () => {
        if (!quizPdfNumPages) return;
        const midY = stage.scrollTop + stage.clientHeight * 0.35;
        let best = 1, bestDist = Infinity;
        stage.querySelectorAll(".db-pdf-page-slot").forEach((el) => {
          const dist = Math.abs(el.offsetTop + el.offsetHeight * 0.4 - midY);
          if (dist < bestDist) { bestDist = dist; best = Number(el.dataset.page); }
        });
        if (best !== quizPdfPage) {
          quizPdfPage = best;
          const lbl = document.getElementById("dbPdfPageLabel");
          if (lbl) lbl.textContent = `${best} / ${quizPdfNumPages}`;
        }
      });

      if (typeof ResizeObserver !== "undefined") {
        quizPdfResizeObserver = new ResizeObserver(() => {
          const w = stage.clientWidth;
          if (w < 100) return;
          const needsInitial = quizPdfLastRenderedUrl !== pdfBase || stage.querySelectorAll(".db-pdf-page-slot").length === 0;
          const widthChanged = Math.abs(w - quizPdfLastRenderedWidth) > 24;
          if (needsInitial || widthChanged) {
            clearTimeout(quizPdfResizeTimer);
            quizPdfResizeTimer = setTimeout(() => renderDbPdfPages(pdfBase, !needsInitial), 100);
          }
        });
        quizPdfResizeObserver.observe(stage);
      }
    }

    container.querySelectorAll("[data-pq-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        quizAnswers[Number(btn.dataset.pqQ)] = Number(btn.dataset.pqOpt);
        renderPracticeQuizSection();
      });
    });

    renderDbPdfPages(pdfBase);
  }

  /* ---------- 8. UNIT & MASTER STUDY-BOOKLET PDF BARS (100%-Width Inline pdf.js) ---------- */
  const STUDY_BOOKLET_CONFIGS = [
    {
      mountId: "masterPdfMount",
      id: "master",
      accent: "accent-teal",
      badge: "MASTER PDF · 8P",
      title: "ملزمة المراجعة النهائية الشاملة لمنهج IT 205 (ليلة الامتحان)",
      subtitle: "تجمع الوحدات الأربع (النظري وERD، قواعد Mapping السبع، DDL/DML، واستعلامات SELECT) مع الرسومات التوضيحية وأسئلة الامتحان.",
      url: "pdfs/IT205_Master_Full_Course_Revision_AR.pdf",
      filename: "IT205_Master_Full_Course_Revision_AR.pdf"
    },
    {
      mountId: "theoryPdfMount",
      id: "theory",
      accent: "accent-blue",
      badge: "UNIT 01 · 4P",
      title: "ملزمة الوحدة الأولى — الأساسيات النظرية ومخطط ERD (PDF)",
      subtitle: "معمارية DBMS وThree-Schema، أنواع المفاتيح، رموز ERD والتعددية والمشاركة + بنك أسئلة إنجليزي محلول.",
      url: "pdfs/IT205_01_Theory_and_ERD_Summary_AR.pdf",
      filename: "IT205_01_Theory_and_ERD_Summary_AR.pdf"
    },
    {
      mountId: "mappingPdfMount",
      id: "mapping",
      accent: "accent-green",
      badge: "UNIT 02 · 4P",
      title: "ملزمة الوحدة الثانية — القواعد السبع للـ Mapping (PDF)",
      subtitle: "تحويل الكيانات القوية والضعيفة والصفات وعلاقات 1:1 و1:N وM:N والذاتية + جدول حسم عدد الجداول وSchema كامل.",
      url: "pdfs/IT205_02_ERD_Mapping_Rules_Summary_AR.pdf",
      filename: "IT205_02_ERD_Mapping_Rules_Summary_AR.pdf"
    },
    {
      mountId: "sqlPdfMount",
      id: "sql",
      accent: "accent-amber",
      badge: "UNIT 03 · 4P",
      title: "ملزمة الوحدة الثالثة — أوامر SQL DDL & DML والقيود (PDF)",
      subtitle: "CREATE / ALTER / DROP / TRUNCATE، القيود الستة وIDENTITY، وأوامر INSERT / UPDATE / DELETE وTransactions.",
      url: "pdfs/IT205_03_SQL_DDL_and_DML_Summary_AR.pdf",
      filename: "IT205_03_SQL_DDL_and_DML_Summary_AR.pdf"
    },
    {
      mountId: "selectPdfMount",
      id: "select",
      accent: "accent-purple",
      badge: "UNIT 04 · 4P",
      title: "ملزمة الوحدة الرابعة — استعلامات SELECT و GROUP BY (PDF)",
      subtitle: "ترتيب التنفيذ المنطقي، معاملات WHERE وLIKE وIS NULL، الترتيب وTOP، الدوال التجميعية وGROUP BY / HAVING.",
      url: "pdfs/IT205_04_SQL_SELECT_Queries_Summary_AR.pdf",
      filename: "IT205_04_SQL_SELECT_Queries_Summary_AR.pdf"
    }
  ];

  function mountStudyPdfBar(cfg) {
    const mount = document.getElementById(cfg.mountId);
    if (!mount) return;

    let isOpen = false;
    let isFullscreen = false;
    let zoom = 1.0;
    let curPage = 1;
    let numPages = 0;
    let renderSeq = 0;
    let lastWidth = 0;
    let resizeObs = null;
    let pageObs = null;
    let resizeTimer = null;
    let zoomTimer = null;
    const activeTasks = new Map();

    mount.innerHTML = `
      <div class="study-pdf-bar ${cfg.accent}" id="spb-${cfg.id}">
        <div class="study-pdf-bar-head">
          <div class="study-pdf-bar-info">
            <span class="study-pdf-badge" dir="ltr">${escapeHtml(cfg.badge)}</span>
            <div class="study-pdf-bar-text">
              <h3>${escapeHtml(cfg.title)}</h3>
              <p>${escapeHtml(cfg.subtitle)}</p>
            </div>
          </div>
          <div class="study-pdf-bar-actions">
            <button type="button" class="btn-primary" id="spb-toggle-${cfg.id}">👁️ معاينة داخل الصفحة</button>
            <a href="${cfg.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary">↗ فتح في تبويب جديد</a>
            <a href="${cfg.url}" download="${cfg.filename}" class="btn-secondary">⬇ تحميل PDF</a>
          </div>
        </div>
        <div class="study-pdf-preview-wrap hidden" id="spb-wrap-${cfg.id}">
          <div class="db-pdf-viewer" id="spb-shell-${cfg.id}">
            <div class="db-pdf-toolbar">
              <strong class="db-pdf-title">${escapeHtml(cfg.title)}</strong>
              <div class="db-pdf-controls">
                <div class="db-pdf-pill-group">
                  <button type="button" class="db-pdf-pill-btn" id="spb-prev-${cfg.id}" title="الصفحة السابقة">›</button>
                  <span class="db-pdf-pill-label" id="spb-page-${cfg.id}" dir="ltr">— / —</span>
                  <button type="button" class="db-pdf-pill-btn" id="spb-next-${cfg.id}" title="الصفحة التالية">‹</button>
                </div>
                <div class="db-pdf-pill-group">
                  <button type="button" class="db-pdf-pill-btn" id="spb-zout-${cfg.id}" title="تصغير">−</button>
                  <button type="button" class="db-pdf-pill-btn db-pdf-zoom-fit" id="spb-zfit-${cfg.id}" title="100%">
                    <span id="spb-zlabel-${cfg.id}">100%</span>
                  </button>
                  <button type="button" class="db-pdf-pill-btn" id="spb-zin-${cfg.id}" title="تكبير">+</button>
                </div>
                <button type="button" class="btn-secondary db-pdf-action-btn" id="spb-exp-${cfg.id}">⛶ توسيع</button>
              </div>
              <div class="db-pdf-links">
                <a href="${cfg.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary db-pdf-action-btn" style="text-decoration:none;">↗ فتح في تبويب جديد</a>
                <a href="${cfg.url}" download="${cfg.filename}" class="btn-primary db-pdf-action-btn" style="text-decoration:none;">⬇ تحميل</a>
              </div>
            </div>
            <div class="db-pdf-stage" id="spb-stage-${cfg.id}" dir="ltr"></div>
          </div>
        </div>
      </div>
    `;

    const barEl = document.getElementById(`spb-${cfg.id}`);
    const toggleBtn = document.getElementById(`spb-toggle-${cfg.id}`);
    const wrapEl = document.getElementById(`spb-wrap-${cfg.id}`);
    const shellEl = document.getElementById(`spb-shell-${cfg.id}`);
    const stageEl = document.getElementById(`spb-stage-${cfg.id}`);
    const pageLbl = document.getElementById(`spb-page-${cfg.id}`);
    const zLbl = document.getElementById(`spb-zlabel-${cfg.id}`);
    const expBtn = document.getElementById(`spb-exp-${cfg.id}`);

    function cancelTasks() {
      activeTasks.forEach((t) => { try { t.cancel(); } catch {} });
      activeTasks.clear();
    }

    function computeScale(baseWidth) {
      const cs = window.getComputedStyle(stageEl);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const availW = Math.max(260, stageEl.clientWidth - padX - 8);
      return Math.min(3.5, Math.max(0.4, (availW / baseWidth) * zoom));
    }

    async function renderPageSlot(pdfDoc, pNum, slot, effScale, seq) {
      if (seq !== renderSeq) return;
      if (slot.dataset.renderedScale === String(effScale.toFixed(3))) return;
      const existing = activeTasks.get(pNum);
      if (existing) { try { existing.cancel(); } catch {} activeTasks.delete(pNum); }
      try {
        const page = await pdfDoc.getPage(pNum);
        if (seq !== renderSeq) return;
        const vp = page.getViewport({ scale: effScale });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssW = Math.floor(vp.width);
        const cssH = Math.floor(vp.height);
        slot.style.width = `${cssW}px`;
        slot.style.height = `${cssH}px`;
        let canvas = slot.querySelector("canvas");
        if (!canvas) {
          canvas = document.createElement("canvas");
          canvas.dir = "ltr";
          slot.insertBefore(canvas, slot.firstChild);
        }
        canvas.width = Math.floor(vp.width * dpr);
        canvas.height = Math.floor(vp.height * dpr);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.direction = "ltr";
        const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
        const task = page.render({ canvasContext: ctx, viewport: vp, transform });
        activeTasks.set(pNum, task);
        await task.promise;
        activeTasks.delete(pNum);
        if (seq === renderSeq) slot.dataset.renderedScale = String(effScale.toFixed(3));
      } catch (err) {
        if (err && err.name !== "RenderingCancelledException") { /* ignore */ }
      }
    }

    async function renderAllPages(preserveScroll = false) {
      if (!isOpen || !stageEl) return;
      const w = stageEl.clientWidth;
      if (w < 100) return;

      const prevRatio = preserveScroll && stageEl.scrollHeight > 0
        ? (stageEl.scrollTop + stageEl.clientHeight * 0.25) / stageEl.scrollHeight
        : 0;
      const seq = ++renderSeq;
      const hasSlots = stageEl.querySelectorAll(".db-pdf-page-slot").length > 0;
      lastWidth = w;
      if (zLbl) zLbl.textContent = `${Math.round(zoom * 100)}%`;

      cancelTasks();
      if (pageObs) { pageObs.disconnect(); pageObs = null; }
      if (!hasSlots) {
        stageEl.innerHTML = `<div class="db-pdf-loading">جاري تحميل صفحات الملزمة...</div>`;
        if (pageLbl) pageLbl.textContent = "— / —";
      }

      try {
        const pdfDoc = await getDbPdfDoc(cfg.url);
        if (seq !== renderSeq) return;
        numPages = pdfDoc.numPages;
        if (!hasSlots) curPage = 1;
        if (pageLbl) pageLbl.textContent = `${curPage} / ${numPages}`;

        let baseDims = dbPdfBaseDimsCache.get(cfg.url);
        if (!baseDims) {
          baseDims = [];
          const p1 = await pdfDoc.getPage(1);
          const vp1 = p1.getViewport({ scale: 1 });
          for (let p = 1; p <= pdfDoc.numPages; p++) {
            baseDims.push({ width: vp1.width, height: vp1.height });
          }
          dbPdfBaseDimsCache.set(cfg.url, baseDims);
        }
        if (seq !== renderSeq) return;

        const effScale = computeScale(baseDims[0].width);
        let slots = Array.from(stageEl.querySelectorAll(".db-pdf-page-slot"));
        if (!hasSlots || slots.length !== pdfDoc.numPages) {
          stageEl.innerHTML = "";
          slots = [];
          for (let p = 1; p <= pdfDoc.numPages; p++) {
            const slot = document.createElement("div");
            slot.className = "db-pdf-page-slot";
            slot.dataset.page = String(p);
            const badge = document.createElement("span");
            badge.className = "db-pdf-page-num";
            badge.textContent = String(p);
            slot.appendChild(badge);
            stageEl.appendChild(slot);
            slots.push(slot);
          }
        }
        slots.forEach((slot, idx) => {
          const d = baseDims[idx] || baseDims[0];
          const cssW = Math.floor(d.width * effScale);
          const cssH = Math.floor(d.height * effScale);
          slot.style.width = `${cssW}px`;
          slot.style.height = `${cssH}px`;
          const c = slot.querySelector("canvas");
          if (c) { c.style.width = `${cssW}px`; c.style.height = `${cssH}px`; }
          slot.dataset.renderedScale = "";
        });

        if (preserveScroll && prevRatio > 0) {
          stageEl.scrollTop = Math.max(0, prevRatio * stageEl.scrollHeight - stageEl.clientHeight * 0.25);
        } else if (!hasSlots) {
          stageEl.scrollTop = 0;
        }

        if (typeof IntersectionObserver !== "undefined") {
          pageObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const slot = entry.target;
                renderPageSlot(pdfDoc, Number(slot.dataset.page), slot, effScale, seq);
              }
            });
          }, { root: stageEl, rootMargin: "420px 0px" });
          slots.forEach((s) => pageObs.observe(s));
        } else {
          slots.forEach((s) => renderPageSlot(pdfDoc, Number(s.dataset.page), s, effScale, seq));
        }
      } catch {
        if (seq !== renderSeq) return;
        stageEl.innerHTML = `<div class="db-pdf-error">تعذّر عرض الملف مباشرة داخل الصفحة. استخدم زر «فتح في تبويب جديد» أو «تحميل» أعلاه.</div>`;
      }
    }

    function jumpPage(target) {
      if (!numPages) return;
      const clamped = Math.max(1, Math.min(numPages, target));
      curPage = clamped;
      if (pageLbl) pageLbl.textContent = `${clamped} / ${numPages}`;
      const el = stageEl.querySelector(`[data-page="${clamped}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function scheduleZoom(nextZoom) {
      zoom = Math.min(2.0, Math.max(0.5, +nextZoom.toFixed(2)));
      if (zLbl) zLbl.textContent = `${Math.round(zoom * 100)}%`;
      clearTimeout(zoomTimer);
      zoomTimer = setTimeout(() => renderAllPages(true), 65);
    }

    toggleBtn.addEventListener("click", () => {
      isOpen = !isOpen;
      barEl.classList.toggle("is-open", isOpen);
      wrapEl.classList.toggle("hidden", !isOpen);
      toggleBtn.textContent = isOpen ? "✕ إخفاء المعاينة" : "👁️ معاينة داخل الصفحة";
      if (isOpen) {
        requestAnimationFrame(() => renderAllPages(false));
      } else {
        isFullscreen = false;
        shellEl.classList.remove("is-fullscreen");
        expBtn.textContent = "⛶ توسيع";
      }
    });

    document.getElementById(`spb-prev-${cfg.id}`).addEventListener("click", () => jumpPage(curPage - 1));
    document.getElementById(`spb-next-${cfg.id}`).addEventListener("click", () => jumpPage(curPage + 1));
    document.getElementById(`spb-zout-${cfg.id}`).addEventListener("click", () => scheduleZoom(zoom - 0.15));
    document.getElementById(`spb-zin-${cfg.id}`).addEventListener("click", () => scheduleZoom(zoom + 0.15));
    document.getElementById(`spb-zfit-${cfg.id}`).addEventListener("click", () => scheduleZoom(1.0));
    expBtn.addEventListener("click", () => {
      isFullscreen = !isFullscreen;
      shellEl.classList.toggle("is-fullscreen", isFullscreen);
      expBtn.textContent = isFullscreen ? "✕ تصغير" : "⛶ توسيع";
      setTimeout(() => renderAllPages(true), 60);
    });

    stageEl.addEventListener("scroll", () => {
      if (!numPages) return;
      const midY = stageEl.scrollTop + stageEl.clientHeight * 0.35;
      let best = 1, bestDist = Infinity;
      stageEl.querySelectorAll(".db-pdf-page-slot").forEach((el) => {
        const dist = Math.abs(el.offsetTop + el.offsetHeight * 0.4 - midY);
        if (dist < bestDist) { bestDist = dist; best = Number(el.dataset.page); }
      });
      if (best !== curPage) {
        curPage = best;
        if (pageLbl) pageLbl.textContent = `${best} / ${numPages}`;
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      resizeObs = new ResizeObserver(() => {
        if (!isOpen) return;
        const w = stageEl.clientWidth;
        if (w < 100) return;
        const needsInit = stageEl.querySelectorAll(".db-pdf-page-slot").length === 0;
        if (needsInit || Math.abs(w - lastWidth) > 24) {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => renderAllPages(!needsInit), 100);
        }
      });
      resizeObs.observe(stageEl);
    }
  }

  // Initial render
  renderOverviewCards();
  STUDY_BOOKLET_CONFIGS.forEach(mountStudyPdfBar);
  renderDbFlashcards();
  renderSqlLab();
  renderPracticeQuizSection();
  syncStars();
})();
