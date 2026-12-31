window.THEORY_DATA = [
  {
    id: 'theory-data-info',
    title: 'البيانات والمعلومات والمعرفة (Data, Information & DIKW)',
    badge: 'أساسيات قواعد البيانات',
    keywords: ['data', 'information', 'knowledge', 'wisdom', 'dikw', 'quantitative', 'qualitative', 'persistent', 'temporary', 'ram', 'بيانات', 'معلومات'],
    summary: 'قواعد البيانات تبدأ من فهم الفرق بين البيانات الخام والمعلومات المعالجة، وكيفية حفظ البيانات بشكل دائم بعد إغلاق البرنامج.',
    points: [
      '<strong>البيانات (Data):</strong> حقائق وأرقام خام غير منظمة ليس لها معنى محدد بمفردها (مثل: 85، 92، 78).',
      '<strong>المعلومات (Information):</strong> بيانات تمت معالجتها وتنظيمها ووضعها في سياق لتصبح مفيدة وتدعم اتخاذ القرار (مثل: متوسط درجات الفصل 85%).',
      '<strong>أنواع البيانات:</strong> كمية (Quantitative) وهي قيم رقمية قابلة للقياس مثل العمر والراتب، ونوعية (Qualitative) وهي أوصاف وتصنيفات مثل القسم والمدينة.',
      '<strong>هرم المعرفة (DIKW):</strong> البيانات (Data) تتحول بالسياق إلى معلومات (Information)، وبإضافة القواعد تصبح معرفة (Knowledge)، وبإضافة الخبرة تصبح حكمة (Wisdom).',
      '<strong>التخزين المؤقت مقابل الدائم:</strong> المتغيرات في الـ RAM تُفقد فور إغلاق البرنامج (Temporary)، أما قواعد البيانات فتحفظ البيانات على القرص بشكل دائم (Persistent).'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 820 160" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-di" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
        </marker>
      </defs>
      <rect x="16" y="34" width="158" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="95" y="68" fill="#38bdf8" font-size="15" font-weight="bold" text-anchor="middle">DATA</text>
      <text x="95" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">70, 94.5, 85</text>

      <line x1="174" y1="80" x2="216" y2="80" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-di)"/>

      <rect x="220" y="34" width="206" height="92" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="323" y="65" fill="#818cf8" font-size="15" font-weight="bold" text-anchor="middle">PROCESSING</text>
      <text x="323" y="90" fill="#e2e8f0" font-size="11.5" text-anchor="middle">
        <tspan x="323" dy="0">Sort / Calculate</tspan>
        <tspan x="323" dy="17">&amp; Context</tspan>
      </text>

      <line x1="426" y1="80" x2="468" y2="80" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-di)"/>

      <rect x="472" y="34" width="178" height="92" rx="10" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="561" y="68" fill="#22c55e" font-size="15" font-weight="bold" text-anchor="middle">INFORMATION</text>
      <text x="561" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">Avg Grade: 83.2%</text>

      <line x1="650" y1="80" x2="690" y2="80" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-di)"/>

      <rect x="694" y="34" width="110" height="92" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="749" y="68" fill="#f59e0b" font-size="14" font-weight="bold" text-anchor="middle">ACTION</text>
      <text x="749" y="98" fill="#e2e8f0" font-size="11.5" text-anchor="middle">Decision</text>
    </svg>`,
    comparisonTable: {
      title: 'مقارنة بين البيانات (Data) والمعلومات (Information)',
      headers: ['وجه المقارنة', 'البيانات (Data)', 'المعلومات (Information)'],
      rows: [
        ['البنية (Structure)', 'حقائق خام غير منظمة', 'بيانات منظمة وموضوعة في سياق'],
        ['القيمة (Value)', 'قيمة محدودة بمفردها', 'ذات معنى وتساعد في اتخاذ القرار'],
        ['الاعتمادية (Dependence)', 'مستقلة ولا تعتمد على المعلومات', 'تُشتق من معالجة البيانات'],
        ['مثال', 'درجات: 85، 92، 78', 'متوسط درجات الطالب: 85% (تقدير جيد جداً)']
      ]
    }
  },
  {
    id: 'theory-dbms',
    title: 'قواعد البيانات ونظام الـ DBMS مقابل نظام الملفات',
    badge: 'مفاهيم الـ DBMS',
    keywords: ['database', 'dbms', 'file-based', 'redundancy', 'inconsistency', 'isolation', 'concurrency', 'integrity', 'security', 'مكونات'],
    summary: 'نظام إدارة قواعد البيانات (DBMS) هو البرنامج الوسيط بين المستخدم وقاعدة البيانات، وجاء ليحل مشاكل أنظمة الملفات التقليدية.',
    points: [
      '<strong>قاعدة البيانات (Database):</strong> مجموعة منطقية منظمة من البيانات المترابطة غير المكررة التي تصف جزءاً من العالم الحقيقي ويمكن مشاركتها بين عدة تطبيقات.',
      '<strong>نظام الـ DBMS:</strong> حزمة برمجية (مثل SQL Server و MySQL و Oracle) تُستخدم لإنشاء وتخزين واسترجاع وتأمين البيانات وإدارة الوصول المتزامن.',
      '<strong>مشاكل نظام الملفات (File-Based Problems):</strong> تكرار البيانات (Redundancy)، تضارب البيانات (Inconsistency)، عزلة البيانات (Isolation)، صعوبة البحث، ضعف الأمان والنزاهة، تعارض المستخدمين (Concurrent Access)، واعتماد البرامج على شكل الملف (Program Dependence).',
      '<strong>مكونات بيئة الـ DBMS:</strong> الأجهزة (Hardware)، البرمجيات (Software)، البيانات والـ Metadata، الإجراءات (Procedures)، لغات الوصول (SQL)، والأشخاص (DBAs والمطورين والمستخدمين).',
      '<strong>أبرز عيوب الـ DBMS:</strong> التكلفة العالية (شراء وترخيص وصيانة) والحاجة لخبراء متخصصين في إدارته.'
    ],
    comparisonTable: {
      title: 'مقارنة بين أنظمة قواعد البيانات وأنظمة الملفات',
      headers: ['المعيار', 'نظام قواعد البيانات (Database Systems)', 'نظام الملفات (File-Based Systems)'],
      rows: [
        ['تنظيم البيانات', 'منظمة في جداول وعلاقات واضحة', 'ملفات منفصلة وغير مترابطة'],
        ['تكرار البيانات', 'تقليل التكرار لأدنى حد ومنع التضارب', 'تكرار عالي وتضارب في التحديثات'],
        ['تعدد المستخدمين', 'يدعم الوصول المتزامن مع إدارة المعاملات (Transactions)', 'وصول محدود وقد يسبب تلف البيانات'],
        ['الأمان والنزاهة', 'صلاحيات دقيقة وقيود (Constraints) لحماية البيانات', 'حماية ضعيفة وصعوبة فرض القواعد']
      ]
    }
  },
  {
    id: 'theory-models-arch',
    title: 'أنواع قواعد البيانات ومعماريات النظام',
    badge: 'أنواع ومعماريات',
    keywords: ['relational', 'nosql', 'hierarchical', 'network', 'cloud', 'standalone', 'two-tier', 'three-tier', 'distributed', 'أنواع'],
    summary: 'تطورت قواعد البيانات من نماذج هرمية وشبكية إلى النموذج العلائقي السائد اليوم، وتختلف طريقة ربط التطبيق بقاعدة البيانات حسب المعمارية.',
    points: [
      '<strong>قواعد البيانات العلائقية (Relational / SQL):</strong> تخزن البيانات في جداول (صفوف وأعمدة) وتربطها بالمفاتيح (PK/FK) مثل SQL Server و MySQL و PostgreSQL و Oracle. وهي لغة تصريحية (Declarative) تطلب فيها "ماذا تريد" والمحرك يحدد "كيف ينفذه".',
      '<strong>قواعد بيانات NoSQL:</strong> غير علائقية ذات مخطط مرن للبيانات غير المهيكلة (Document, Key-Value, Column, Graph) مثل MongoDB و Redis و Neo4j.',
      '<strong>النماذج القديمة:</strong> الهرمي (Hierarchical) على شكل شجرة Parent-Child مثل IBM IMS، والشبكي (Network) على شكل Graph يسمح بعلاقات M:N مثل IDMS.',
      '<strong>قواعد البيانات السحابية (Cloud DB):</strong> تعمل على السحابة لتوفير التوسع والتوافر العالي مثل Azure SQL و Amazon RDS و Google Cloud Spanner.',
      '<strong>معماريات التطبيق وقاعدة البيانات:</strong> (1) <strong>Standalone</strong>: التطبيق والقاعدة على نفس الجهاز (SQLite). (2) <strong>Two-Tier</strong>: العميل يتصل مباشرة بخادم القاعدة. (3) <strong>Three-Tier</strong>: العميل &larr; خادم التطبيقات &larr; خادم القاعدة (الأكثر أماناً في تطبيقات الويب). (4) <strong>Distributed</strong>: موزعة على عدة مواقع وشبكات.'
    ]
  },
  {
    id: 'theory-three-schema',
    title: 'معمارية المستويات الثلاثة واستقلالية البيانات (Three-Schema)',
    badge: 'معمارية الـ DBMS',
    keywords: ['three-schema', 'external', 'conceptual', 'internal', 'data independence', 'physical', 'logical', 'view', 'schema', 'instance'],
    summary: 'تفصل معمارية الـ Three-Schema بين ما يراه المستخدم وبين الهيكل المنطقي وطريقة التخزين الفيزيائي على القرص لتحقيق استقلالية البيانات.',
    points: [
      '<strong>المستوى الخارجي (External Level / Views):</strong> يحدد ماذا يرى كل مستخدم حسب صلاحياته (الطالب يرى درجاته فقط، العميد يرى إحصائيات الأقسام).',
      '<strong>المستوى المفاهيمي (Conceptual Level):</strong> المخطط المنطقي الكامل لقاعدة البيانات (الجداول والأعمدة والعلاقات والقيود) بدون أي تفاصيل عن التخزين الفيزيائي.',
      '<strong>المستوى الداخلي (Internal Level):</strong> يحدد كيف تُخزن البيانات فعلياً على القرص (الملفات، الصفحات، الفهارس Indexes، ومسارات الوصول).',
      '<strong>الاستقلالية الفيزيائية (Physical Data Independence):</strong> القدرة على تعديل المستوى الداخلي (مثل إضافة Index أو نقل ملفات) دون التأثير على المستوى المفاهيمي أو البرامج.',
      '<strong>الاستقلالية المنطقية (Logical Data Independence):</strong> القدرة على تعديل المستوى المفاهيمي (مثل إضافة عمود أو جدول جديد) دون كسر واجهات المستخدمين (External Views).',
      '<strong>الفرق بين Schema و Instance:</strong> الـ Schema هي الهيكل المنطقي الثابت نسبياً للقاعدة، أما الـ Instance فهي لقطة من البيانات الفعلية المخزنة في لحظة زمنية معينة.'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 310" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-ts" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
        </marker>
      </defs>

      <!-- External Level -->
      <rect x="20" y="18" width="164" height="52" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="102" y="49" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">External View 1</text>

      <rect x="208" y="18" width="164" height="52" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="290" y="49" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">External View 2</text>

      <rect x="396" y="18" width="164" height="52" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="478" y="49" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">External View N</text>

      <!-- Orthogonal Bus to Conceptual -->
      <path d="M 102 70 L 102 96 L 478 96 L 478 70" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
      <line x1="290" y1="70" x2="290" y2="122" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-ts)"/>

      <!-- Logical Independence Callout -->
      <line x1="478" y1="96" x2="584" y2="96" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="586" y="79" width="176" height="34" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="674" y="100" fill="#fbbf24" font-size="11.5" font-weight="bold" text-anchor="middle">Logical Independence</text>

      <!-- Conceptual Level -->
      <rect x="56" y="126" width="468" height="60" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="290" y="152" fill="#818cf8" font-size="15" font-weight="bold" text-anchor="middle">Conceptual Level (Logical Schema)</text>
      <text x="290" y="173" fill="#cbd5e1" font-size="11.5" text-anchor="middle">Tables, Attributes, Relationships, Constraints</text>

      <!-- Connector to Internal -->
      <line x1="290" y1="186" x2="290" y2="224" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-ts)"/>

      <!-- Physical Independence Callout -->
      <line x1="290" y1="206" x2="584" y2="206" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="586" y="189" width="176" height="34" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
      <text x="674" y="210" fill="#4ade80" font-size="11.5" font-weight="bold" text-anchor="middle">Physical Independence</text>

      <!-- Internal Level -->
      <rect x="56" y="228" width="468" height="60" rx="10" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="290" y="254" fill="#22c55e" font-size="15" font-weight="bold" text-anchor="middle">Internal Level (Physical Storage)</text>
      <text x="290" y="275" fill="#cbd5e1" font-size="11.5" text-anchor="middle">Files, Disk Blocks, Indexes, Access Paths</text>
    </svg>`
  },
  {
    id: 'theory-requirements',
    title: 'تحليل المتطلبات واستخراج قواعد العمل (Requirements & Business Rules)',
    badge: 'النمذجة المفاهيمية',
    keywords: ['requirements', 'scope', 'stakeholders', 'business rules', 'process', 'event', 'تحليل', 'متطلبات'],
    summary: 'رسم الـ ERD ليس نقطة البداية؛ بل هو النتيجة البصرية لعملية فهم المشكلة وتحديد النطاق واستخراج قواعد العمل أولاً.',
    points: [
      '<strong>تسلسل التصميم الصحيح:</strong> فهم المشكلة &larr; تحديد النطاق (Scope) وأصحاب المصلحة (Stakeholders) &larr; استخراج قواعد العمل (Business Rules) &larr; رسم الـ ERD &larr; التحقق بسيناريوهات واقعية.',
      '<strong>نطاق النظام (System Scope):</strong> يحدد ما يدخل داخل قاعدة البيانات وما يُستبعد منها (مثلاً نظام تسجيل المقررات يشمل الطلاب والمقررات والدرجات، ويستبعد المرتبات والمواصلات).',
      '<strong>الفرق بين العملية (Process) والحدث (Event):</strong> العملية هي النشاط العام الذي يدعمه النظام (مثل عملية تسجيل المقررات)، أما الحدث فهو واقعة محددة نحتاج لحفظ بياناتها (مثل تسجيل الطالب 101 في مقرر DB101 بتاريخ محدد).',
      '<strong>قواعد العمل (Business Rules):</strong> جمل صريحة تحدد ما يجب أو يجوز أو يُمنع حدوثه (مثل: كل مقرر يتبع قسماً واحداً فقط)، وهي التي تبرر الـ Cardinality والـ Constraints لاحقاً.'
    ],
    note: '<strong>قاعدة ذهبية:</strong> القاعدة تأتي أولاً (Business Rule)، ثم يُبنى عليها رمز الـ ERD والجدول — ولا نبدأ أبداً بتخمين عدد الجداول قبل فهم المتطلبات.'
  },
  {
    id: 'theory-erd-entities-attrs',
    title: 'مخطط الـ ERD: الكيانات (Entities) وأنواع الصفات (Attributes)',
    badge: 'مخطط الـ ERD',
    keywords: ['erd', 'entity', 'strong', 'weak', 'attribute', 'simple', 'composite', 'multivalued', 'derived', 'key', 'stored', 'كيان', 'صفات'],
    summary: 'يتكون الـ Entity Relationship Diagram من 3 عناصر رئيسية: الكيانات (Entities)، الصفات (Attributes)، والعلاقات (Relationships).',
    points: [
      '<strong>الكيان القوي (Strong Entity):</strong> كيان مستقل بذاته ويمتلك مفتاحاً أساسياً (Primary Key) يميزه بشكل فريد، ويُرمز له بمستطيل مفرد.',
      '<strong>الكيان الضعيف (Weak Entity):</strong> كيان يعتمد في وجوده على كيان قوي (Owner) ولا يمتلك مفتاحاً أساسياً كاملاً بل مفتاحاً جزئياً (Partial Key تحته خط متقطع)، ويُرمز له بمستطيل مزدوج.',
      '<strong>الصفة البسيطة (Simple):</strong> لا يمكن تقسيمها لأجزاء أصغر (مثل العمر أو الراتب).',
      '<strong>الصفة المركبة (Composite):</strong> يمكن تقسيمها إلى صفات فرعية أبسط (مثل Address: الشارع، المدينة، الدولة، أو Name: الأول والأخير).',
      '<strong>الصفة أحادية القيمة (Single-Valued):</strong> تحمل قيمة واحدة فقط لكل سجل (مثل الرقم القومي أو تاريخ الميلاد).',
      '<strong>الصفة متعددة القيم (Multi-Valued):</strong> يمكن أن تحمل أكثر من قيمة لنفس الكيان (مثل أرقام الهواتف أو الهوايات)، وتُرسم بشكل بيضاوي مزدوج.',
      '<strong>الصفة المشتقة (Derived) والمخزنة (Stored):</strong> المشتقة تُحسب من صفة أخرى ولا تُخزن عادةً (مثل Age يُحسب من Birthdate) وتُرسم بشكل بيضاوي متقطع، أما Birthdate فهي Stored.',
      '<strong>صفة المفتاح (Key Attribute):</strong> تميز كل سجل بشكل فريد ويُوضع تحت اسمها خط متصل (مثل StudentID).'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 310" xmlns="http://www.w3.org/2000/svg">
      <!-- Row 1: Entities & Relationships -->
      <rect x="24" y="28" width="160" height="50" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="104" y="58" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">Strong Entity</text>

      <rect x="214" y="25" width="162" height="56" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <rect x="220" y="31" width="150" height="44" rx="3" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="295" y="58" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">Weak Entity</text>

      <polygon points="485,18 566,53 485,88 404,53" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="485" y="57" fill="#fbbf24" font-size="12" font-weight="bold" text-anchor="middle">Relationship</text>

      <polygon points="675,15 760,53 675,91 590,53" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="675,23 746,53 675,83 604,53" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="675" y="57" fill="#fbbf24" font-size="11.5" font-weight="bold" text-anchor="middle">Identifying</text>

      <!-- Row 2: Attributes -->
      <ellipse cx="104" cy="154" rx="76" ry="27" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="104" y="159" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Simple Attr</text>

      <ellipse cx="295" cy="154" rx="78" ry="27" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="295" y="158" fill="#4ade80" font-size="12" font-weight="bold" text-decoration="underline" text-anchor="middle">Key Attribute</text>

      <ellipse cx="485" cy="154" rx="79" ry="29" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <ellipse cx="485" cy="154" rx="71" ry="22" fill="none" stroke="#818cf8" stroke-width="1.5"/>
      <text x="485" y="158" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Multi-Valued</text>

      <ellipse cx="675" cy="154" rx="78" ry="27" fill="#1e293b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="675" y="158" fill="#fbbf24" font-size="12" font-weight="bold" text-anchor="middle">Derived (Age)</text>

      <!-- Row 3: Composite Attribute -->
      <line x1="60" y1="202" x2="720" y2="202" stroke="#334155" stroke-width="1.2" stroke-dasharray="4,4"/>

      <ellipse cx="206" cy="246" rx="52" ry="21" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="206" y="250" fill="#e2e8f0" font-size="11.5" font-weight="bold" text-anchor="middle">Street</text>

      <line x1="258" y1="246" x2="322" y2="246" stroke="#94a3b8" stroke-width="1.8"/>

      <ellipse cx="390" cy="246" rx="68" ry="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="390" y="251" fill="#f8fafc" font-size="12.5" font-weight="bold" text-anchor="middle">Address</text>

      <line x1="458" y1="246" x2="522" y2="246" stroke="#94a3b8" stroke-width="1.8"/>

      <ellipse cx="574" cy="246" rx="52" ry="21" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="574" y="250" fill="#e2e8f0" font-size="11.5" font-weight="bold" text-anchor="middle">City</text>

      <text x="390" y="294" fill="#94a3b8" font-size="11.5" font-weight="bold" text-anchor="middle">Composite Attribute (Decomposes into Simple Sub-Attributes)</text>
    </svg>`
  },
  {
    id: 'theory-erd-degrees',
    title: 'درجات العلاقات في الـ ERD (Relationship Degrees)',
    badge: 'العلاقات',
    keywords: ['relationship', 'degree', 'unary', 'recursive', 'binary', 'ternary', 'n-ary', 'descriptive', 'درجة العلاقة'],
    summary: 'درجة العلاقة (Degree) هي عدد الكيانات المختلفة المشاركة في نفس العلاقة، وقد تحمل العلاقة نفسها صفات وصفية (Descriptive Attributes).',
    points: [
      '<strong>علاقة أحادية / متكررة (Unary / Recursive):</strong> تربط الكيان بنفسه (مثل: موظف يدير موظفين آخرين، أو مقرر يمثل متطلباً سابقاً لمقرر آخر).',
      '<strong>علاقة ثنائية (Binary):</strong> تربط بين كيانين مختلفين، وهي الأكثر شيوعاً (مثل: طالب يسجل في مقرر، أو موظف يعمل في قسم).',
      '<strong>علاقة ثلاثية (Ternary):</strong> تربط بين 3 كيانات في نفس الوقت (مثل: مورد يورد قطعة غيار لمشروع محدد).',
      '<strong>علاقة N-ary:</strong> تربط بين أكثر من كيانين ($N > 2$) في علاقة واحدة.',
      '<strong>الصفة الوصفية للعلاقة (Descriptive Attribute):</strong> صفة لا تنتمي لأي كيان بمفرده بل تخص العلاقة بينهما (مثل الدرجة Grade أو تاريخ التسجيل في علاقة الطالب بالمقرر).'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg">
      <!-- Panel 1: Unary (Recursive) -->
      <text x="118" y="26" fill="#38bdf8" font-size="12.5" font-weight="bold" text-anchor="middle">Unary (Recursive)</text>
      <rect x="58" y="48" width="120" height="44" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="118" y="75" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">Employee</text>

      <!-- Outer perimeter routes strictly outside both rect and diamond -->
      <path d="M 58 70 L 28 70 L 28 160 L 64 160" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <path d="M 178 70 L 208 70 L 208 160 L 172 160" fill="none" stroke="#94a3b8" stroke-width="2"/>

      <polygon points="118,128 172,160 118,192 64,160" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="118" y="164" fill="#fbbf24" font-size="11.5" font-weight="bold" text-anchor="middle">Manages</text>

      <!-- Divider 1 -->
      <line x1="234" y1="18" x2="234" y2="212" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,4"/>

      <!-- Panel 2: Binary Relationship -->
      <text x="380" y="26" fill="#818cf8" font-size="12.5" font-weight="bold" text-anchor="middle">Binary Relationship</text>
      <rect x="248" y="96" width="84" height="44" rx="6" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="290" y="123" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Student</text>

      <line x1="332" y1="118" x2="346" y2="118" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="380,90 414,118 380,146 346,118" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="380" y="122" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">Takes</text>
      <line x1="414" y1="118" x2="428" y2="118" stroke="#94a3b8" stroke-width="2"/>

      <rect x="428" y="96" width="84" height="44" rx="6" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="470" y="123" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Course</text>

      <!-- Divider 2 -->
      <line x1="526" y1="18" x2="526" y2="212" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,4"/>

      <!-- Panel 3: Ternary (3-way) -->
      <text x="652" y="26" fill="#22c55e" font-size="12.5" font-weight="bold" text-anchor="middle">Ternary (3-way)</text>
      <rect x="544" y="46" width="94" height="36" rx="5" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
      <text x="591" y="69" fill="#f8fafc" font-size="11.5" font-weight="bold" text-anchor="middle">Supplier</text>

      <rect x="666" y="46" width="94" height="36" rx="5" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
      <text x="713" y="69" fill="#f8fafc" font-size="11.5" font-weight="bold" text-anchor="middle">Part</text>

      <path d="M 591 82 L 591 128 L 604 128" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
      <path d="M 713 82 L 713 128 L 700 128" fill="none" stroke="#94a3b8" stroke-width="1.8"/>

      <polygon points="652,100 700,128 652,156 604,128" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="652" y="132" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">Supply</text>

      <line x1="652" y1="156" x2="652" y2="178" stroke="#94a3b8" stroke-width="1.8"/>

      <rect x="602" y="178" width="100" height="36" rx="5" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
      <text x="652" y="201" fill="#f8fafc" font-size="11.5" font-weight="bold" text-anchor="middle">Project</text>
    </svg>`
  },
  {
    id: 'theory-cardinality-participation',
    title: 'التعددية (Cardinality) والمشاركة (Participation) والكيان الترابطي',
    badge: 'قواعد الـ ERD',
    keywords: ['cardinality', 'participation', 'mandatory', 'optional', 'total', 'partial', 'one to one', 'one to many', 'many to many', 'associative'],
    summary: 'تحدد التعددية الحد الأقصى للارتباطات بين الكيانات، بينما تحدد المشاركة ما إذا كان الارتباط إجبارياً أم اختيارياً.',
    points: [
      '<strong>واحد إلى واحد (1:1):</strong> كل سجل في الكيان الأول يرتبط بسجل واحد على الأكثر في الثاني والعكس (مثل: مدير واحد يدير قسماً واحداً).',
      '<strong>واحد إلى متعدد (1:N):</strong> سجل واحد في الكيان الأول يرتبط بعدة سجلات في الثاني، لكن كل سجل في الثاني يرتبط بواحد فقط في الأول (مثل: القسم يضم عدة موظفين، والموظف يعمل في قسم واحد).',
      '<strong>متعدد إلى متعدد (M:N):</strong> عدة سجلات من الأول ترتبط بعدة سجلات من الثاني (مثل: الطالب يسجل في عدة مقررات، والمقرر يسجل فيه عدة طلاب).',
      '<strong>المشاركة الكلية / الإجبارية (Total / Mandatory):</strong> يجب على كل سجل في الكيان أن يشارك في العلاقة (تُرسم بخط مزدوج أو شرطة | في Crow\'s Foot).',
      '<strong>المشاركة الجزئية / الاختيارية (Partial / Optional):</strong> ليس شرطاً أن يشارك كل سجل في العلاقة (تُرسم بخط مفرد أو دائرة o).',
      '<strong>الكيان الترابطي (Associative Entity):</strong> يُستخدم لفك علاقة M:N وتحويلها إلى كيان مستقل عندما تحتاج العلاقة لحفظ بياناتها الخاصة (مثل كيان Enrollment الذي يحفظ Grade و Semester بين Student و Course).'
    ],
    comparisonTable: {
      title: 'ملخص أنواع الـ Cardinality والمشاركة',
      headers: ['المفهوم', 'الرمز / النوع', 'المعنى العملي'],
      rows: [
        ['1:1', 'One-to-One', 'كل موظف له جهاز كمبيوتر واحد مخصص له'],
        ['1:N', 'One-to-Many', 'القسم به عدة موظفين، والموظف يتبع قسماً واحداً'],
        ['M:N', 'Many-to-Many', 'الطالب يدرس عدة مواد، والمادة يدرسها عدة طلاب'],
        ['Total (Mandatory)', 'خط مزدوج / إلزامي', 'لا يمكن وجود موظف بدون قسم يتبع له'],
        ['Partial (Optional)', 'خط مفرد / اختياري', 'يمكن وجود موظف لا يشارك حالياً في أي مشروع']
      ]
    }
  }
];

window.MAPPING_DATA = [
  {
    id: 'mapping-intro',
    title: 'مفهوم الـ ER-to-Relational Mapping والمصطلحات العلائقية',
    badge: 'مقدمة الـ Mapping',
    keywords: ['mapping', 'relational', 'schema', 'table', 'tuple', 'record', 'attribute', 'pk', 'fk', 'composite', 'تحويل'],
    summary: 'الـ Mapping هو عملية تحويل مخطط الـ ERD المفاهيمي إلى جداول علائقية مترابطة (Database Schema) قابلة للتنفيذ بلغة SQL.',
    points: [
      '<strong>الجدول (Table / Relation / Entity):</strong> مجموعة من السجلات تمثل كياناً أو علاقة.',
      '<strong>الصف (Row / Record / Tuple):</strong> يمثل بيانات عنصر واحد محدد داخل الجدول.',
      '<strong>العمود (Column / Attribute / Field):</strong> يمثل خاصية واحدة للكيان.',
      '<strong>المفاتيح في الـ Schema:</strong> المفتاح الأساسي (Primary Key) يوضع تحته خط متصل، والمفتاح الأجنبي (Foreign Key) يربط الجدول بجدول آخر، والمفتاح المركب (Composite PK) يتكون من أكثر من عمود معاً.',
      '<strong>الخطوات السبع للـ Mapping:</strong> (1) الكيانات العادية، (2) الكيانات الضعيفة، (3) الصفات (المركبة ومتعددة القيم والمشتقة)، (4) علاقات 1:1، (5) علاقات 1:N، (6) علاقات M:N، (7) علاقات N-ary و Unary.'
    ]
  },
  {
    id: 'mapping-entities',
    title: 'الخطوة 1: تحويل الكيانات العادية والضعيفة (Regular & Weak Entities)',
    badge: 'الخطوة 1',
    keywords: ['regular entity', 'weak entity', 'partial key', 'owner', 'composite primary key', 'كيان قوي', 'كيان ضعيف'],
    summary: 'لكل كيان قوي جدول مستقل بمفتاحه الأساسي، أما الكيان الضعيف فيأخذ مفتاحه الأساسي من دمج مفتاحه الجزئي مع مفتاح الكيان القوي المالك له.',
    points: [
      '<strong>تحويل الكيان العادي (Regular Entity):</strong> ننشئ جدولاً باسم الكيان، نضع فيه صفاته البسيطة كأعمدة، ونختار صفة المفتاح لتكون <strong>Primary Key</strong>.',
      '<strong>تحويل الكيان الضعيف (Weak Entity):</strong> ننشئ جدولاً للكيان الضعيف ونضع صفاته البسيطة.',
      '<strong>إضافة المفتاح الأجنبي للكيان الضعيف:</strong> نضيف الـ Primary Key الخاص بالكيان القوي (Owner Entity) كـ <strong>Foreign Key</strong> داخل جدول الكيان الضعيف.',
      '<strong>المفتاح الأساسي للكيان الضعيف:</strong> يكون <strong>Composite Primary Key</strong> مكوناً من (الـ FK القادم من الكيان القوي + الـ Partial Key الخاص بالكيان الضعيف).'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-me" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
        </marker>
      </defs>

      <rect x="18" y="22" width="290" height="136" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="163" y="48" fill="#38bdf8" font-size="14" font-weight="bold" text-anchor="middle">Employee (Strong Entity)</text>
      <line x1="18" y1="62" x2="308" y2="62" stroke="#334155" stroke-width="1.5"/>
      <text x="38" y="94" fill="#4ade80" font-size="13" font-weight="bold" text-decoration="underline" text-anchor="start">EmpID (PK)</text>
      <text x="38" y="126" fill="#e2e8f0" font-size="13" text-anchor="start">EmpName, Salary</text>

      <line x1="308" y1="90" x2="424" y2="90" stroke="#f59e0b" stroke-width="2" marker-end="url(#arr-me)"/>
      <text x="368" y="76" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">FK + Partial Key</text>

      <rect x="428" y="22" width="334" height="136" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="595" y="48" fill="#818cf8" font-size="14" font-weight="bold" text-anchor="middle">Dependent (Weak Entity)</text>
      <line x1="428" y1="62" x2="762" y2="62" stroke="#334155" stroke-width="1.5"/>
      <text x="448" y="94" fill="#4ade80" font-size="12.5" font-weight="bold" text-decoration="underline" text-anchor="start">EmpID (PK, FK) + DepName (PK)</text>
      <text x="448" y="126" fill="#e2e8f0" font-size="13" text-anchor="start">BirthDate, Relation</text>
    </svg>`,
    codeLabel: 'Database Schema',
    sqlCode: `CUSTOMER (CustomerID [PK], Name, Email)

EMPLOYEE (EmpID [PK], EmpName, Salary)
DEPENDENT (EmpID [PK, FK -> EMPLOYEE], DepName [PK], Relation)`
  },
  {
    id: 'mapping-attributes',
    title: 'الخطوة 2: تحويل الصفات (Composite, Multi-Valued, Derived, Complex)',
    badge: 'الخطوة 2',
    keywords: ['composite', 'multi-valued', 'multivalued', 'derived', 'complex', 'صفات مركبة', 'متعددة القيم', 'مشتقة'],
    summary: 'لا تُنقل كل الصفات كأعمدة مباشرة؛ فالصفة المركبة تُفكك، ومتعددة القيم تحتاج جدولاً منفصلاً، والمشتقة لا تُخزن.',
    points: [
      '<strong>الصفة المركبة (Composite Attribute):</strong> نُدرج الصفات البسيطة المكونة لها فقط كأعمدة في الجدول، ولا ننشئ عموداً باسم الصفة المركبة نفسها (مثلاً بدلاً من Address نضع: Street, City, State).',
      '<strong>الصفة متعددة القيم (Multi-Valued Attribute):</strong> ننشئ لها <strong>جدولاً جديداً منفصلاً</strong> يحتوي على عمودين: الـ FK القادم من جدول الكيان + عمود الصفة متعددة القيم، ويكون الاثنان معاً <strong>Composite PK</strong>.',
      '<strong>الصفة المشتقة (Derived Attribute):</strong> في أغلب الحالات <strong>لا تُخزن</strong> في قاعدة البيانات (مثل العمر Age الذي يُحسب من تاريخ الميلاد) لتجنب تضارب البيانات.',
      '<strong>الصفة المعقدة (Complex Attribute):</strong> هي صفة مركبة ومتعددة القيم معاً؛ تُعامل كـ Multi-Valued (جدول منفصل) وتُضاف مكوناتها البسيطة كأعمدة داخل هذا الجدول مع الـ FK.'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 185" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
        </marker>
      </defs>

      <rect x="18" y="20" width="318" height="145" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="177" y="46" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">STUDENT (Composite Address)</text>
      <line x1="18" y1="60" x2="336" y2="60" stroke="#334155" stroke-width="1.5"/>
      <text x="36" y="88" fill="#4ade80" font-size="12.5" font-weight="bold" text-decoration="underline" text-anchor="start">SID (PK)</text>
      <text x="36" y="116" fill="#e2e8f0" font-size="12.5" text-anchor="start">Name, Street, City, Zip</text>
      <text x="36" y="144" fill="#94a3b8" font-size="11" text-anchor="start">(No Address or Derived Age column)</text>

      <line x1="336" y1="92" x2="432" y2="92" stroke="#f59e0b" stroke-width="2" marker-end="url(#arr-ma)"/>
      <text x="386" y="78" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">Multi-Valued</text>

      <rect x="436" y="20" width="326" height="145" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="599" y="46" fill="#818cf8" font-size="13.5" font-weight="bold" text-anchor="middle">STUDENT_PHONE (New Table)</text>
      <line x1="436" y1="60" x2="762" y2="60" stroke="#334155" stroke-width="1.5"/>
      <text x="454" y="92" fill="#4ade80" font-size="12.5" font-weight="bold" text-decoration="underline" text-anchor="start">SID (PK, FK -&gt; STUDENT)</text>
      <text x="454" y="124" fill="#4ade80" font-size="12.5" font-weight="bold" text-decoration="underline" text-anchor="start">PhoneNo (PK)</text>
    </svg>`,
    codeLabel: 'Database Schema',
    sqlCode: `CUSTOMER (CID [PK], Name, Street, City, PostalCode)
CUSTOMER_PHONE (CID [PK, FK -> CUSTOMER], Phone [PK])`
  },
  {
    id: 'mapping-1to1',
    title: 'الخطوة 3: تحويل العلاقات الثنائية 1:1 (Binary 1:1)',
    badge: 'الخطوة 3',
    keywords: ['1:1', 'one to one', 'mandatory', 'optional', 'merge', 'total participation', 'علاقة واحد لواحد'],
    summary: 'يعتمد عدد الجداول في علاقة 1:1 على حالة المشاركة (Mandatory أو Optional) في كلا الطرفين، ولها 3 حالات أساسية.',
    points: [
      '<strong>الحالة 1 — كلا الطرفين Mandatory (إجباري):</strong> ندمج الكيانين معاً في <strong>جدول واحد فقط</strong> يحتوي على صفات الكيانين.',
      '<strong>الحالة 2 — طرف Mandatory وطرف Optional:</strong> ننشئ <strong>جدولين</strong>، ونضع الـ Foreign Key (مفتاح الطرف الاختياري) داخل جدول الطرف الـ <strong>Mandatory (Total Participation)</strong> لتقليل قيم NULL.',
      '<strong>الحالة 3 — كلا الطرفين Optional (اختياري):</strong> ننشئ <strong>3 جداول</strong> (جدول لكل كيان + جدول ثالث للعلاقة يحتوي على الـ FKs).'
    ],
    comparisonTable: {
      title: 'ملخص حالات تحويل علاقة Binary 1:1',
      headers: ['حالة المشاركة', 'عدد الجداول', 'الـ Schema الناتج (مثال Employee و Computer)'],
      rows: [
        ['Mandatory - Mandatory', '1 جدول (دمج)', 'Emp(EID [PK], Ename, CID, Cname)'],
        ['Optional - Mandatory', '2 جدول', 'Employee(EID [PK], Ename) | Computer(CID [PK], Cname, EID_FK)'],
        ['Optional - Optional', '3 جداول', 'Employee(EID [PK], Ename) | Computer(CID [PK], Cname) | Emp_Comp(EID, CID_FK)']
      ]
    }
  },
  {
    id: 'mapping-1toN',
    title: 'الخطوة 4: تحويل العلاقات الثنائية 1:N (Binary 1:N)',
    badge: 'الخطوة 4',
    keywords: ['1:n', '1:m', 'one to many', 'n-side', 'mandatory', 'optional', 'fk', 'علاقة واحد لمتعدد'],
    summary: 'تُحدد قاعدة تحويل علاقة 1:N بناءً على مشاركة طرف المتعدد (N-Side): هل هي إجبارية أم اختيارية.',
    points: [
      '<strong>الحالة 1 — طرف الـ N إجباري (N-Side Mandatory):</strong> ننشئ <strong>جدولين</strong> للكيانين، ونضيف الـ Primary Key الخاص بطرف الـ 1 كـ <strong>Foreign Key داخل جدول طرف الـ N</strong>، كما نضيف أي صفات وصفية للعلاقة في جدول طرف الـ N.',
      '<strong>الحالة 2 — طرف الـ N اختياري (N-Side Optional):</strong> ننشئ <strong>3 جداول</strong> (جدول لكل كيان + جدول ثالث للعلاقة يضم مفتاحي الكيانين) لتجنب كثرة القيم الفارغة (NULL) في جدول الـ N.'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-1n-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#22c55e"/>
        </marker>
        <marker id="arr-1n-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
        </marker>
      </defs>

      <!-- Left Half: N-Side Mandatory (2 Tables) -->
      <text x="194" y="26" fill="#4ade80" font-size="13.5" font-weight="bold" text-anchor="middle">N-Side Mandatory (2 Tables)</text>

      <rect x="44" y="44" width="300" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="194" y="68" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">Department (1-Side)</text>
      <text x="194" y="90" fill="#e2e8f0" font-size="12" text-anchor="middle">DID [PK], Dname</text>

      <line x1="194" y1="102" x2="194" y2="144" stroke="#22c55e" stroke-width="2" marker-end="url(#arr-1n-g)"/>
      <text x="206" y="128" fill="#4ade80" font-size="11" font-weight="bold" text-anchor="start">PK copied as FK</text>

      <rect x="44" y="148" width="300" height="62" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="194" y="172" fill="#4ade80" font-size="13" font-weight="bold" text-anchor="middle">Employee (N-Side)</text>
      <text x="194" y="196" fill="#e2e8f0" font-size="12" text-anchor="middle">EID [PK], Ename, DID [FK]</text>

      <!-- Vertical Divider -->
      <line x1="390" y1="16" x2="390" y2="216" stroke="#334155" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Right Half: N-Side Optional (3 Tables) -->
      <text x="586" y="26" fill="#fbbf24" font-size="13.5" font-weight="bold" text-anchor="middle">N-Side Optional (3 Tables)</text>

      <rect x="408" y="44" width="168" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="492" y="68" fill="#38bdf8" font-size="12.5" font-weight="bold" text-anchor="middle">Project</text>
      <text x="492" y="90" fill="#e2e8f0" font-size="11.5" text-anchor="middle">PID [PK], Pname</text>

      <rect x="596" y="44" width="168" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="680" y="68" fill="#38bdf8" font-size="12.5" font-weight="bold" text-anchor="middle">Employee</text>
      <text x="680" y="90" fill="#e2e8f0" font-size="11.5" text-anchor="middle">EID [PK], Ename</text>

      <path d="M 492 102 L 492 124 L 542 124 L 542 144" fill="none" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arr-1n-a)"/>
      <path d="M 680 102 L 680 124 L 630 124 L 630 144" fill="none" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arr-1n-a)"/>

      <rect x="436" y="148" width="300" height="62" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="586" y="172" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">Proj_Emp (3rd Table)</text>
      <text x="586" y="196" fill="#e2e8f0" font-size="12" text-anchor="middle">EID [PK, FK], PID [FK]</text>
    </svg>`,
    codeLabel: 'Database Schema',
    sqlCode: `Department (DID [PK], Dname)
Employee (EID [PK], Ename, DID [FK -> Department])

Project (PID [PK], Pname)
Employee (EID [PK], Ename)
Proj_Emp (EID [PK, FK -> Employee], PID [FK -> Project])`
  },
  {
    id: 'mapping-MtoN',
    title: 'الخطوة 5: تحويل العلاقات الثنائية M:N (Binary M:N)',
    badge: 'الخطوة 5',
    keywords: ['m:n', 'many to many', 'junction', 'bridge table', 'composite pk', 'علاقة متعدد لمتعدد'],
    summary: 'علاقة متعدد إلى متعدد (M:N) لا يمكن تمثيلها مباشرة بجدولين، ولذلك تُحوّل دائماً إلى 3 جداول.',
    points: [
      'ننشئ جدولاً للكيان الأول بمفتاحه الأساسي، وجدولاً للكيان الثاني بمفتاحه الأساسي.',
      'ننشئ <strong>جدولاً ثالثاً وسيطاً</strong> يمثل العلاقة نفسها.',
      'نضيف الـ Primary Keys للكيانين كـ <strong>Foreign Keys</strong> داخل الجدول الثالث، ويشكلان معاً <strong>Composite Primary Key</strong>.',
      'أي صفات وصفية على العلاقة (مثل الدرجة Grade أو عدد الساعات Hours) تُضاف كأعمدة في هذا الجدول الثالث.'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 780 150" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-mn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
        </marker>
      </defs>

      <rect x="18" y="32" width="190" height="86" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="113" y="62" fill="#38bdf8" font-size="14" font-weight="bold" text-anchor="middle">Student</text>
      <text x="113" y="92" fill="#e2e8f0" font-size="12.5" text-anchor="middle">SID [PK], Sname</text>

      <line x1="208" y1="75" x2="256" y2="75" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-mn)"/>

      <rect x="260" y="20" width="260" height="110" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="390" y="48" fill="#fbbf24" font-size="14" font-weight="bold" text-anchor="middle">Stud_Course (Bridge)</text>
      <line x1="260" y1="60" x2="520" y2="60" stroke="#334155" stroke-width="1.5"/>
      <text x="390" y="86" fill="#4ade80" font-size="12" font-weight="bold" text-anchor="middle">SID [PK, FK], CID [PK, FK]</text>
      <text x="390" y="110" fill="#e2e8f0" font-size="12" text-anchor="middle">Grade</text>

      <line x1="572" y1="75" x2="524" y2="75" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-mn)"/>

      <rect x="572" y="32" width="190" height="86" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="667" y="62" fill="#38bdf8" font-size="14" font-weight="bold" text-anchor="middle">Course</text>
      <text x="667" y="92" fill="#e2e8f0" font-size="12.5" text-anchor="middle">CID [PK], Cname</text>
    </svg>`,
    codeLabel: 'Database Schema',
    sqlCode: `Student (SID [PK], Sname)
Course (CID [PK], Cname)
Stud_Course (SID [PK, FK -> Student], CID [PK, FK -> Course], Grade)`
  },
  {
    id: 'mapping-nary-unary',
    title: 'الخطوة 6 و 7: تحويل العلاقات N-ary والأحادية (Unary / Recursive)',
    badge: 'الخطوة 6 و 7',
    keywords: ['n-ary', 'ternary', 'unary', 'recursive', 'self-referencing', 'علاقة ثلاثية', 'علاقة أحادية'],
    summary: 'العلاقات التي تضم أكثر من كيانين تأخذ جدولاً مستقلاً، بينما العلاقات الأحادية (الكيان مع نفسه) تختلف حسب نوعها (1:M أو M:N).',
    points: [
      '<strong>علاقة N-ary (حيث N &gt; 2 مثل Ternary):</strong> ننشئ جدولاً جديداً للعلاقة يحتوي على الـ Foreign Keys لجميع الكيانات المشاركة كـ Composite PK + أي صفات وصفية للعلاقة.',
      '<strong>علاقة Unary 1:M (أحادية واحد لمتعدد):</strong> تبقى في <strong>جدول واحد فقط</strong>؛ نضيف عمود FK جديد داخل نفس الجدول يشير إلى الـ Primary Key لنفس الجدول (Self-Referencing FK مثل Super_ID في جدول Employee).',
      '<strong>علاقة Unary M:N (أحادية متعدد لمتعدد):</strong> ننشئ <strong>جدولين</strong>: جدول الكيان الأساسي + جدول ثانٍ للعلاقة يحتوي على عمودين FK كلاهما يشير إلى الـ PK في جدول الكيان (مثل جدول المقررات وجدول المتطلبات السابقة Course_Prereq).'
    ],
    codeLabel: 'Database Schema',
    sqlCode: `Supply (SupplierID [PK, FK], PartID [PK, FK], ProjectID [PK, FK], Quantity)

Employee (EmpID [PK], Name, SuperID [FK -> Employee.EmpID])

Course (CourseID [PK], Title)
Course_Prereq (CourseID [PK, FK -> Course], PrereqID [PK, FK -> Course])`
  },
  {
    id: 'mapping-summary-example',
    title: 'ملخص قواعد الـ Mapping ومثال قاعدة بيانات الكلية (Faculty DB)',
    badge: 'ملخص وتطبيق',
    keywords: ['summary', 'cheat sheet', 'faculty', 'student', 'instructor', 'department', 'ملخص', 'تطبيق'],
    summary: 'جدول مرجعي سريع لعدد الجداول الناتجة من كل حالة، مع تطبيق كامل على مخطط قاعدة بيانات الكلية.',
    comparisonTable: {
      title: 'المرجع السريع لقواعد الـ ER-to-Relational Mapping',
      headers: ['الحالة في الـ ERD', 'قاعدة التحويل', 'عدد الجداول الناتجة'],
      rows: [
        ['Regular Entity', 'جدول للكيان + PK', '1 جدول'],
        ['Weak Entity', 'جدول + FK للـ Owner + Composite PK', '1 جدول إضافي'],
        ['Composite Attribute', 'تفكيكها لأعمدة بسيطة في نفس الجدول', '0 جداول إضافية'],
        ['Multi-Valued Attribute', 'جدول جديد (FK + القيمة) كـ Composite PK', '1 جدول إضافي'],
        ['Derived Attribute', 'لا يُخزن في قاعدة البيانات', '0 أعمدة / جداول'],
        ['Binary 1:1 (Mandatory / Mandatory)', 'دمج الكيانين في جدول واحد', '1 جدول'],
        ['Binary 1:1 (Optional / Mandatory)', 'إضافة FK في جدول الطرف الـ Mandatory', '2 جدول'],
        ['Binary 1:1 (Optional / Optional)', 'إنشاء جدول ثالث للعلاقة', '3 جداول'],
        ['Binary 1:N (N-Side Mandatory)', 'إضافة FK في جدول طرف الـ N', '2 جدول'],
        ['Binary 1:N (N-Side Optional)', 'إنشاء جدول ثالث للعلاقة', '3 جداول'],
        ['Binary M:N', 'جدول ثالث يجمع الـ FKs + صفات العلاقة', '3 جداول'],
        ['Unary 1:M', 'Self-Referencing FK في نفس الجدول', '1 جدول'],
        ['Unary M:N', 'جدول الكيان + جدول وسيط بـ 2 FK لنفس الجدول', '2 جدول']
      ]
    },
    codeLabel: 'Faculty Database Schema',
    sqlCode: `Department (Dept_ID [PK], Dept_Name, Manager_ID [FK -> Instructor], HireDate)
Instructor (Ins_ID [PK], Ins_Name, Address, Salary, Dept_ID [FK -> Department])
Student (St_id [PK], St_Fname, St_Lname, St_Age, St_Super [FK -> Student], Dept_ID [FK -> Department])
Topic (Top_ID [PK], Top_Name)
Course (Crs_id [PK], Crs_Name, Crs_Duration, Top_id [FK -> Topic])
Stud_Course (St_ID [PK, FK -> Student], Crs_ID [PK, FK -> Course], Grade)
Ins_Course (Ins_ID [PK, FK -> Instructor], Crs_ID [PK, FK -> Course], Evaluation)`
  }
];

window.SQL_DATA = [
  {
    id: 'sql-categories',
    title: 'تصنيف أوامر لغة SQL في SQL Server',
    badge: 'أساسيات SQL',
    keywords: ['ddl', 'dml', 'dql', 'dcl', 'tcl', 't-sql', 'create', 'alter', 'drop', 'truncate', 'insert', 'update', 'delete', 'select'],
    summary: 'لغة SQL لغة تصريحية (Declarative) تنقسم إلى 5 مجموعات رئيسية حسب وظيفة الأمر، ويُسمى الإصدار الخاص بـ Microsoft SQL Server بـ T-SQL.',
    comparisonTable: {
      title: 'خريطة أوامر SQL الخمسة',
      headers: ['التصنيف', 'الاسم الكامل', 'الوظيفة الأساسية', 'أشهر الأوامر'],
      rows: [
        ['DDL', 'Data Definition Language', 'إنشاء وتعديل وحذف هيكل قاعدة البيانات والجداول', 'CREATE, ALTER, DROP, TRUNCATE'],
        ['DML', 'Data Manipulation Language', 'إضافة وتعديل وحذف الصفوف داخل الجداول', 'INSERT, UPDATE, DELETE'],
        ['DQL', 'Data Query Language', 'استرجاع والاستعلام عن البيانات (يُصنف أحياناً ضمن DML)', 'SELECT'],
        ['DCL', 'Data Control Language', 'إدارة صلاحيات وأذونات المستخدمين', 'GRANT, REVOKE, DENY'],
        ['TCL', 'Transaction Control Language', 'التحكم في المعاملات وحفظ التعديلات أو التراجع عنها', 'BEGIN TRANSACTION, COMMIT, ROLLBACK']
      ]
    },
    note: '<strong>ملاحظة:</strong> أوامر DDL تتعامل مع <strong>هيكل الجدول</strong> (الأعمدة والقيود)، بينما أوامر DML تتعامل مع <strong>البيانات (الصفوف)</strong> داخل الجدول.'
  },
  {
    id: 'sql-datatypes',
    title: 'أنواع البيانات الشائعة في SQL Server (Data Types)',
    badge: 'DDL',
    keywords: ['data types', 'int', 'decimal', 'numeric', 'char', 'varchar', 'nvarchar', 'date', 'datetime', 'bit', 'أنواع البيانات'],
    summary: 'اختيار نوع البيانات المناسب لكل عمود يمنع تخزين قيم خاطئة ويوفر المساحة ويحسّن سرعة الاستعلامات.',
    comparisonTable: {
      title: 'أهم أنواع البيانات في T-SQL',
      headers: ['النوع', 'الفئة', 'الوصف والاستخدام الأمثل'],
      rows: [
        ['INT / BIGINT', 'أرقام صحيحة', 'للأعداد الصحيحة مثل المعرفات (IDs) والكميات والأعمار'],
        ['DECIMAL(p, s)', 'أرقام عشرية دقيقة', 'للأسعار والمبالغ المالية (مثل DECIMAL(10,2) لـ 8 أرقام صحيحة ورقمين عشريين)'],
        ['CHAR(n)', 'نص ثابت الطول', 'للنصوص ذات الطول الثابت دائماً مثل كود الدولة أو الرقم القومي'],
        ['VARCHAR(n)', 'نص متغير الطول', 'للنصوص الإنجليزية متغيرة الطول مثل الإيميل واسم المنتج'],
        ['NVARCHAR(n)', 'نص Unicode متغير', 'يدعم اللغة العربية واللغات العالمية (نستخدم قبل القيمة حرف N مثل N\'أحمد\')'],
        ['DATE / DATETIME', 'التاريخ والوقت', 'DATE للتاريخ فقط (YYYY-MM-DD)، و DATETIME للتاريخ والوقت معاً'],
        ['BIT', 'منطقي (Boolean)', 'يخزن القيمة 0 أو 1 أو NULL (مثل IsActive)']
      ]
    }
  },
  {
    id: 'sql-create-constraints',
    title: 'إنشاء الجداول والقيود الستة (CREATE TABLE & Constraints)',
    badge: 'DDL & Integrity',
    keywords: ['create database', 'create table', 'primary key', 'foreign key', 'not null', 'unique', 'check', 'default', 'identity', 'cascade', 'set null', 'constraints'],
    summary: 'القيود (Constraints) هي قواعد تُفرض مباشرة على الجدول لحماية سلامة البيانات (Entity, Domain, Referential Integrity) بغض النظر عن التطبيق الذي يكتب للقاعدة.',
    points: [
      '<strong>PRIMARY KEY:</strong> يجمع بين NOT NULL و UNIQUE، يميز كل صف بشكل فريد، وللجدول مفتاح أساسي واحد فقط (يمكن أن يكون مركباً Composite).',
      '<strong>FOREIGN KEY:</strong> يربط عموداً بمفتاح أساسي في جدول آخر لمنع السجلات اليتيمة (Orphan Records). يمكن إضافة <code>ON DELETE CASCADE</code> لحذف الأبناء تلقائياً أو <code>ON DELETE SET NULL</code> لتصفير القيمة.',
      '<strong>NOT NULL:</strong> يمنع ترك العمود فارغاً (NULL).',
      '<strong>UNIQUE:</strong> يمنع تكرار القيمة في العمود (مثل الإيميل أو SKU)، ويسمح بقيمة NULL واحدة في SQL Server.',
      '<strong>CHECK:</strong> يفرض شرطاً منطقياً على القيم المدخلة (مثل <code>UnitPrice &gt; 0</code>).',
      '<strong>DEFAULT:</strong> يضع قيمة افتراضية تلقائياً إذا لم يُمرر المستخدم قيمة للعمود أثناء الـ INSERT.',
      '<strong>IDENTITY(seed, increment):</strong> خاصية للترقيم التلقائي (مثل <code>IDENTITY(1,1)</code> يبدأ من 1 ويزيد 1) ولا نكتب قيمتها في جملة INSERT.'
    ],
    codeLabel: 'T-SQL — CREATE DATABASE & TABLE',
    sqlCode: `CREATE DATABASE StoreDB;
USE StoreDB;

CREATE TABLE dbo.Categories (
    CategoryId INT IDENTITY(1,1) PRIMARY KEY,
    CategoryName NVARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE dbo.Products (
    ProductId INT IDENTITY(1,1) PRIMARY KEY,
    ProductName NVARCHAR(100) NOT NULL,
    SKU VARCHAR(20) NOT NULL UNIQUE,
    UnitPrice DECIMAL(10,2) NOT NULL CHECK (UnitPrice > 0),
    StockQty INT NOT NULL DEFAULT (0) CHECK (StockQty >= 0),
    IsActive BIT NOT NULL DEFAULT (1),
    CategoryId INT NOT NULL,
    CONSTRAINT FK_Products_Categories
        FOREIGN KEY (CategoryId) REFERENCES dbo.Categories(CategoryId)
        ON DELETE CASCADE
);`,
    note: '<strong>مهم:</strong> عند وجود علاقة Foreign Key يجب إنشاء الجدول الأب (Parent Table) أولاً قبل الجدول الابن (Child Table)، وإدخال البيانات في الأب أولاً.'
  },
  {
    id: 'sql-alter-drop-truncate',
    title: 'تعديل وحذف الجداول (ALTER, DROP, TRUNCATE)',
    badge: 'DDL Lifecycle',
    keywords: ['alter table', 'add', 'alter column', 'drop column', 'drop table', 'truncate', 'delete vs truncate vs drop'],
    summary: 'بعد إنشاء الجدول يمكنك تعديل هيكله باستخدام ALTER TABLE، أو تفريغ بياناته بـ TRUNCATE، أو حذفه نهائياً بـ DROP.',
    codeLabel: 'T-SQL — ALTER / TRUNCATE / DROP',
    sqlCode: `ALTER TABLE dbo.Products
ADD Discount DECIMAL(5,2) DEFAULT (0);

ALTER TABLE dbo.Products
ALTER COLUMN ProductName NVARCHAR(150) NOT NULL;

ALTER TABLE dbo.Products
ADD CONSTRAINT CHK_Discount CHECK (Discount >= 0 AND Discount <= 50);

ALTER TABLE dbo.Products
DROP CONSTRAINT CHK_Discount;

ALTER TABLE dbo.Products
DROP COLUMN Discount;

TRUNCATE TABLE dbo.Products;
DROP TABLE dbo.Products;`,
    comparisonTable: {
      title: 'الفرق الجوهري بين DELETE و TRUNCATE و DROP',
      headers: ['وجه المقارنة', 'DELETE', 'TRUNCATE', 'DROP'],
      rows: [
        ['نوع الأمر', 'DML', 'DDL', 'DDL'],
        ['ماذا يحذف؟', 'صفوف محددة (بـ WHERE) أو كل الصفوف', 'كل الصفوف دفعة واحدة بدون WHERE', 'يحذف البيانات وهيكل الجدول بالكامل'],
        ['بقاء هيكل الجدول', 'يبقى الجدول والقيود كما هي', 'يبقى الجدول والقيود كما هي', 'يختفي الجدول تماماً من القاعدة'],
        ['عداد IDENTITY', 'لا يُعاد تصفيره (يكمل من آخر رقم)', 'يُعاد تصفيره للبداية (Seed)', 'يُحذف الجدول بالكامل']
      ]
    }
  },
  {
    id: 'sql-insert',
    title: 'إضافة البيانات (INSERT INTO) مع جدول Before & After',
    badge: 'DML — INSERT',
    keywords: ['insert', 'insert into', 'values', 'multi-row', 'default', 'identity', 'إضافة صفوف'],
    summary: 'يُستخدم أمر INSERT لإضافة صف واحد أو عدة صفوف جديدة للجدول، ويفضل دائماً كتابة أسماء الأعمدة بشكل صريح (Explicit Column List).',
    points: [
      '<strong>إدخال صف واحد بقائمة أعمدة:</strong> نكتب أسماء الأعمدة التي نمرر قيمها فقط، ويتولى SQL Server تعبئة أعمدة <code>IDENTITY</code> و <code>DEFAULT</code> تلقائياً.',
      '<strong>إدخال عدة صفوف (Multi-Row INSERT):</strong> نضع كل صف بين أقواس ونفصل بين الصفوف بفاصلة لتنفيذها في أمر واحد أسرع.',
      '<strong>لماذا نكتب أسماء الأعمدة دائماً؟</strong> لأن وجود عمود <code>IDENTITY</code> يمنع تمرير قيمة له، ولأن أي تعديل مستقبلي بالـ <code>ALTER TABLE</code> سيكسر أوامر INSERT التي لا تحدد أسماء الأعمدة.'
    ],
    codeLabel: 'T-SQL — Single & Multi-Row INSERT',
    sqlCode: `INSERT INTO dbo.Products (ProductName, SKU, UnitPrice, StockQty)
VALUES
    (N'Wireless Mouse', 'MSE-002', 29.99, 50),
    (N'USB-C Hub', 'HUB-003', 35.00, 20);`,
    beforeAfter: {
      before: {
        title: 'BEFORE (قبل التنفيذ)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice', 'StockQty'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00', '10'],
          ['2', 'Monitor', 'MON-001', '300.00', '5']
        ]
      },
      after: {
        title: 'AFTER (بعد تنفيذ INSERT)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice', 'StockQty'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00', '10'],
          ['2', 'Monitor', 'MON-001', '300.00', '5'],
          { status: 'added', cells: ['3', 'Wireless Mouse', 'MSE-002', '29.99', '50'] },
          { status: 'added', cells: ['4', 'USB-C Hub', 'HUB-003', '35.00', '20'] }
        ]
      }
    },
    note: '<strong>تذكر:</strong> إذا خالف الصف الجديد أي قيد (مثل تكرار SKU أو سعر سالب أو FK غير موجود)، يرفض SQL Server الصف ويعرض رسالة خطأ ولا يتم إدخاله.'
  },
  {
    id: 'sql-update',
    title: 'تعديل البيانات (UPDATE) مع جدول Before & After',
    badge: 'DML — UPDATE',
    keywords: ['update', 'set', 'where', 'modify', 'تعديل بيانات'],
    summary: 'يُستخدم أمر UPDATE لتعديل قيمة عمود أو عدة أعمدة في صفوف موجودة بالفعل، مع إعادة فحص كل القيود على القيم الجديدة.',
    points: [
      'يمكن تعديل عمود واحد أو عدة أعمدة في نفس الجملة بالفصل بينها بفاصلة بعد كلمة <code>SET</code>.',
      'يمكن استخدام تعبيرات حسابية تعتمد على القيمة الحالية مثل <code>SET UnitPrice = UnitPrice - 21</code> أو <code>SET Salary = Salary + 500</code>.',
      '<strong>تحذير خطير:</strong> كتابة <code>UPDATE</code> بدون جملة <code>WHERE</code> سيقوم بتعديل <strong>جميع صفوف الجدول</strong> دفعة واحدة!'
    ],
    codeLabel: 'T-SQL — UPDATE Statement',
    sqlCode: `UPDATE dbo.Products
SET UnitPrice = 279.00,
    StockQty = StockQty + 3
WHERE ProductId = 2;`,
    beforeAfter: {
      before: {
        title: 'BEFORE (قبل التعديل)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice', 'StockQty'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00', '10'],
          ['2', 'Monitor', 'MON-001', '300.00', '5']
        ]
      },
      after: {
        title: 'AFTER (بعد تنفيذ UPDATE)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice', 'StockQty'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00', '10'],
          { status: 'updated', cells: ['2', 'Monitor', 'MON-001', { old: '300.00', new: '279.00' }, { old: '5', new: '8' }] }
        ]
      }
    }
  },
  {
    id: 'sql-delete-tcl',
    title: 'حذف البيانات (DELETE) والمعاملات الآمنة (Transactions)',
    badge: 'DML & TCL',
    keywords: ['delete', 'delete from', 'where', 'begin transaction', 'commit', 'rollback', 'tcl', 'foreign key'],
    summary: 'يحذف أمر DELETE صفوفاً محددة من الجدول، ويمكن حماية عمليات التعديل والحذف داخل Transaction لإتاحة التراجع (ROLLBACK) عند الخطأ.',
    points: [
      '<strong>DELETE مع WHERE:</strong> يحذف الصفوف التي تحقق الشرط فقط.',
      '<strong>DELETE بدون WHERE:</strong> يحذف جميع الصفوف في الجدول مع بقاء هيكل الجدول.',
      '<strong>قيود الـ Foreign Key عند الحذف:</strong> إذا حاولت حذف صف من الجدول الأب (مثل StudentID = 4) وكان له سجلات مرتبطة في جدول الابن (Enrollments) بدون CASCADE، سيرفض SQL Server الحذف — يجب حذف صفوف الابن أولاً ثم الأب.',
      '<strong>المعاملات (TCL):</strong> نفتح معاملة بـ <code>BEGIN TRANSACTION</code>، ثم ننفذ التعديل ونراجعه، فإذا كان صحيحاً نثبّته بـ <code>COMMIT</code> وإذا أخطأنا نتراجع عنه بـ <code>ROLLBACK</code>.'
    ],
    codeLabel: 'T-SQL — DELETE inside a Safe Transaction',
    sqlCode: `BEGIN TRANSACTION;

DELETE FROM dbo.Products
WHERE ProductId = 3;

ROLLBACK;`,
    beforeAfter: {
      before: {
        title: 'BEFORE (قبل الحذف)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00'],
          ['2', 'Monitor', 'MON-001', '279.00'],
          ['3', 'Old Cable', 'CBL-001', '12.00']
        ]
      },
      after: {
        title: 'AFTER (بعد تنفيذ DELETE)',
        headers: ['ProductId', 'ProductName', 'SKU', 'UnitPrice'],
        rows: [
          ['1', 'Keyboard', 'KEY-001', '45.00'],
          ['2', 'Monitor', 'MON-001', '279.00'],
          { status: 'deleted', cells: ['3', 'Old Cable', 'CBL-001', '12.00'] }
        ]
      }
    }
  }
];

window.SELECT_DATA = [
  {
    id: 'select-logical-order',
    title: 'هيكل SELECT وترتيب التنفيذ المنطقي (Logical Query Processing)',
    badge: 'أساسيات SELECT',
    keywords: ['select', 'from', 'where', 'group by', 'having', 'order by', 'logical query processing', 'ترتيب التنفيذ'],
    summary: 'الترتيب الذي نكتب به استعلام SELECT يختلف تماماً عن الترتيب الذي ينفذه محرك SQL Server داخلياً — وفهم هذا الترتيب هو مفتاح حل معظم تريكات SQL.',
    points: [
      '<strong>ترتيب الكتابة (Syntax Order):</strong> <code>SELECT &rarr; FROM &rarr; WHERE &rarr; GROUP BY &rarr; HAVING &rarr; ORDER BY</code>.',
      '<strong>ترتيب التنفيذ الفعلي (Logical Order):</strong> يبدأ دائماً بـ <strong>1. FROM</strong> ثم <strong>2. WHERE</strong> ثم <strong>3. GROUP BY</strong> ثم <strong>4. HAVING</strong> ثم <strong>5. SELECT</strong> وأخيراً <strong>6. ORDER BY</strong>.',
      '<strong>نتيجة مهمة جداً:</strong> لا يمكنك استخدام Column Alias معرّف في <code>SELECT</code> داخل <code>WHERE</code> لأن <code>WHERE</code> تُنفذ قبل <code>SELECT</code>؛ لكن يمكنك استخدامه داخل <code>ORDER BY</code> لأن <code>ORDER BY</code> تُنفذ بعد <code>SELECT</code>.'
    ],
    svg: `<svg dir="ltr" viewBox="0 0 840 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-lo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
        </marker>
      </defs>

      <rect x="16" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="70" y="52" fill="#38bdf8" font-size="11.5" font-weight="bold" text-anchor="middle">Step 1</text>
      <text x="70" y="76" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">FROM</text>

      <line x1="124" y1="60" x2="152" y2="60" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-lo)"/>

      <rect x="156" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="210" y="52" fill="#38bdf8" font-size="11.5" font-weight="bold" text-anchor="middle">Step 2</text>
      <text x="210" y="76" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">WHERE</text>

      <line x1="264" y1="60" x2="292" y2="60" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-lo)"/>

      <rect x="296" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="350" y="52" fill="#818cf8" font-size="11.5" font-weight="bold" text-anchor="middle">Step 3</text>
      <text x="350" y="76" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">GROUP BY</text>

      <line x1="404" y1="60" x2="432" y2="60" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-lo)"/>

      <rect x="436" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
      <text x="490" y="52" fill="#818cf8" font-size="11.5" font-weight="bold" text-anchor="middle">Step 4</text>
      <text x="490" y="76" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">HAVING</text>

      <line x1="544" y1="60" x2="572" y2="60" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-lo)"/>

      <rect x="576" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="630" y="52" fill="#4ade80" font-size="11.5" font-weight="bold" text-anchor="middle">Step 5</text>
      <text x="630" y="76" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">SELECT</text>

      <line x1="684" y1="60" x2="712" y2="60" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-lo)"/>

      <rect x="716" y="28" width="108" height="64" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
      <text x="770" y="52" fill="#fbbf24" font-size="11.5" font-weight="bold" text-anchor="middle">Step 6</text>
      <text x="770" y="76" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">ORDER BY</text>
    </svg>`
  },
  {
    id: 'select-columns-aliases-distinct',
    title: 'اختيار الأعمدة والأسماء المستعارة ومنع التكرار (Aliases & DISTINCT)',
    badge: 'SELECT Basics',
    keywords: ['select *', 'alias', 'as', 'distinct', 'duplicates', 'result set'],
    summary: 'يمكن استرجاع كل الأعمدة بـ * أو أعمدة محددة (أفضل للأداء)، وتسمية الأعمدة مؤقتاً بـ AS، وإزالة التكرار من الناتج بـ DISTINCT.',
    points: [
      '<strong>SELECT *:</strong> يرجع كل الأعمدة؛ مفيد للاستكشاف لكن تحديد أسماء الأعمدة المطلوبة فقط أسرع وأكثر كفاءة.',
      '<strong>الاسم المستعار (Column Alias):</strong> اسم مؤقت يظهر في جدول النتيجة (Result Set) فقط ولا يغير اسم العمود الحقيقي في الجدول، ويُكتب بـ <code>AS AliasName</code>.',
      '<strong>DISTINCT:</strong> تزيل الصفوف المكررة من الناتج بناءً على جميع الأعمدة المذكورة بعد SELECT.'
    ],
    codeLabel: 'T-SQL — Aliases & DISTINCT',
    sqlCode: `SELECT EmpName AS EmployeeName, Salary AS MonthlySalary
FROM Employees;

SELECT DISTINCT DeptID
FROM Employees;`,
    resultTable: {
      title: 'Result Set (نتيجة SELECT DISTINCT DeptID)',
      headers: ['DeptID'],
      rows: [
        ['10'],
        ['20']
      ]
    }
  },
  {
    id: 'select-where-operators',
    title: 'فلترة الصفوف باستخدام WHERE ومعاملاتها',
    badge: 'Filtering',
    keywords: ['where', 'between', 'in', 'like', 'is null', 'is not null', 'and', 'or', 'wildcard', 'فلترة'],
    summary: 'تُستخدم جملة WHERE لاختيار الصفوف التي تحقق شرطاً محدداً قبل أي تجميع أو ترتيب.',
    points: [
      '<strong>معاملات المقارنة والمنطق:</strong> <code>=</code>, <code>&lt;&gt;</code> أو <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> مع <code>AND</code> و <code>OR</code> و <code>NOT</code>.',
      '<strong>BETWEEN a AND b:</strong> تفحص وقوع القيمة داخل نطاق شامل للحدين (Inclusive: يعني a و b داخل النطاق).',
      '<strong>IN (v1, v2, ...):</strong> تقارن العمود بقائمة من القيم (بديل أنظف لعدة جمل OR).',
      '<strong>LIKE (البحث بالأنماط Pattern Matching):</strong> رمز <code>%</code> يمثل أي عدد من الحروف (0 أو أكثر)، ورمز <code>_</code> يمثل حرفاً واحداً بالضبط. مثلاً <code>\'A%\'</code> يبدأ بحرف A، و <code>\'_E%\'</code> الحرف الثاني E.',
      '<strong>IS NULL / IS NOT NULL:</strong> لفحص غياب القيمة؛ لا نستخدم أبداً <code>= NULL</code> لأن نتيجة المقارنة بـ = مع NULL دائماً Unknown.'
    ],
    codeLabel: 'T-SQL — WHERE Examples',
    sqlCode: `SELECT EmpName, Salary
FROM Employees
WHERE Salary BETWEEN 4000 AND 6000
  AND EmpName LIKE 'A%';

SELECT *
FROM Employees
WHERE DeptID IN (10, 20)
  AND ManagerID IS NOT NULL;`,
    resultTable: {
      title: 'Result Set (الموظفون براتب بين 4000 و 6000 ويبدأ اسمهم بـ A)',
      headers: ['EmpName', 'Salary'],
      rows: [
        ['Ahmed', '5000'],
        ['Ali', '4000']
      ]
    }
  },
  {
    id: 'select-orderby-top',
    title: 'ترتيب النتائج وتحديد عدد الصفوف (ORDER BY & TOP)',
    badge: 'Sorting & Limiting',
    keywords: ['order by', 'asc', 'desc', 'top', 'percent', 'with ties', 'deterministic', 'ترتيب'],
    summary: 'بدون ORDER BY لا يوجد ترتيب مضمون للصفوف. وفي SQL Server نستخدم TOP لتحديد عدد أو نسبة الصفوف المعروضة.',
    points: [
      '<strong>ORDER BY:</strong> آخر جملة تُنفذ؛ ترتب تصاعدياً (<code>ASC</code> افتراضياً) أو تنازلياً (<code>DESC</code>)، وتضع قيم NULL معاً، ويمكنها استخدام اسم العمود أو الـ Alias.',
      '<strong>TOP (N):</strong> خاص بـ SQL Server، يرجع أول N صفوف فقط. يُستخدم دائماً مع <code>ORDER BY</code> للحصول على نتيجة ثابتة ومنطقية (Deterministic).',
      '<strong>TOP (N) PERCENT:</strong> يرجع نسبة مئوية من الصفوف (ويتم التقريب لأعلى).',
      '<strong>TOP (N) WITH TIES:</strong> يرجع أول N صفوف بالإضافة لأي صفوف أخرى تتساوى في قيمة الترتيب مع الصف الأخير (يشترط وجود <code>ORDER BY</code>).'
    ],
    codeLabel: 'T-SQL — ORDER BY & TOP',
    sqlCode: `SELECT TOP (2) EmpID, EmpName, Salary
FROM Employees
ORDER BY Salary DESC;`,
    resultTable: {
      title: 'Result Set (أعلى موظفين من حيث الراتب)',
      headers: ['EmpID', 'EmpName', 'Salary'],
      rows: [
        ['2', 'Mona', '6500'],
        ['1', 'Ahmed', '5000']
      ]
    }
  },
  {
    id: 'select-aggregates',
    title: 'دوال التجميع (Aggregate Functions: COUNT, SUM, AVG, MIN, MAX)',
    badge: 'Data Analysis',
    keywords: ['aggregate', 'count', 'sum', 'avg', 'min', 'max', 'null', 'دوال التجميع'],
    summary: 'دوال التجميع تعمل على مجموعة من الصفوف وترجع قيمة واحدة فقط، ولها قاعدة أساسية في التعامل مع القيم الفارغة (NULL).',
    points: [
      '<strong>COUNT(*):</strong> تحسب <strong>جميع الصفوف</strong> في الجدول أو المجموعة حتى لو كانت تحتوي على قيم <code>NULL</code>.',
      '<strong>COUNT(column_name):</strong> تحسب عدد الصفوف التي تحتوي على قيمة غير فارغة في العمود (تتجاهل <code>NULL</code>).',
      '<strong>SUM(col) و AVG(col):</strong> تعملان على الأعمدة الرقمية فقط وتتجاهلان <code>NULL</code> تلقائياً.',
      '<strong>MIN(col) و MAX(col):</strong> تعملان مع الأرقام والنصوص والتواريخ وتتجاهلان <code>NULL</code>.'
    ],
    codeLabel: 'T-SQL — Aggregate Functions',
    sqlCode: `SELECT
    COUNT(*) AS TotalEmployees,
    SUM(Salary) AS TotalSalaries,
    AVG(Salary) AS AvgSalary,
    MAX(Salary) AS MaxSalary,
    MIN(Salary) AS MinSalary
FROM Employees;`,
    resultTable: {
      title: 'Result Set (ملخص رواتب جدول Employees)',
      headers: ['TotalEmployees', 'TotalSalaries', 'AvgSalary', 'MaxSalary', 'MinSalary'],
      rows: [
        ['3', '15500', '5166', '6500', '4000']
      ]
    }
  },
  {
    id: 'select-groupby-having',
    title: 'التجميع وفلترة المجموعات (GROUP BY & HAVING)',
    badge: 'Grouping',
    keywords: ['group by', 'having', 'where vs having', 'summary rows', 'تجميع'],
    summary: 'تُقسم GROUP BY الصفوف إلى مجموعات متشابهة لتطبيق دوال التجميع على كل مجموعة، بينما تُستخدم HAVING لفلترة هذه المجموعات بعد التجميع.',
    points: [
      '<strong>القاعدة الذهبية لـ GROUP BY:</strong> أي عمود يظهر في جملة <code>SELECT</code> بدون دالة تجميع (Aggregate Function) <strong>يجب</strong> أن يكون مذكوراً في جملة <code>GROUP BY</code> وإلا يحدث خطأ Syntax.',
      '<strong>الفرق بين WHERE و HAVING:</strong> جملة <code>WHERE</code> تفلتر <strong>الصفوف الفردية قبل التجميع</strong> ولا تقبل دوال التجميع؛ أما <code>HAVING</code> فتفلتر <strong>المجموعات بعد التجميع</strong> وتقبل دوال التجميع مثل <code>HAVING COUNT(*) &gt; 1</code>.',
      '<strong>الجمع بينهما:</strong> يمكن استخدام <code>WHERE</code> ثم <code>GROUP BY</code> ثم <code>HAVING</code> ثم <code>ORDER BY</code> في نفس الاستعلام.'
    ],
    codeLabel: 'T-SQL — GROUP BY & HAVING',
    sqlCode: `SELECT DeptID,
       COUNT(*) AS EmployeeCount,
       AVG(Salary) AS AvgSalary
FROM Employees
GROUP BY DeptID
HAVING COUNT(*) > 1
ORDER BY AvgSalary DESC;`,
    resultTable: {
      title: 'Result Set (الأقسام التي تضم أكثر من موظف واحد)',
      headers: ['DeptID', 'EmployeeCount', 'AvgSalary'],
      rows: [
        ['10', '2', '5750']
      ]
    },
    comparisonTable: {
      title: 'مقارنة سريعة بين WHERE و HAVING',
      headers: ['المعيار', 'WHERE', 'HAVING'],
      rows: [
        ['توقيت التنفيذ', 'قبل GROUP BY (الخطوة 2)', 'بعد GROUP BY (الخطوة 4)'],
        ['ماذا تفلتر؟', 'الصفوف الفردية (Rows)', 'المجموعات الناتجة (Groups)'],
        ['استخدام دوال التجميع', 'غير مسموح (يسبب Error)', 'مسموح وهو استخدامها الأساسي']
      ]
    }
  }
];

window.GLOSSARY_DATA = [
  {
    en: 'Data Redundancy',
    ar: 'تكرار البيانات',
    category: 'النظري والـ DBMS',
    meaning: 'تخزين نفس المعلومة في أكثر من مكان أو ملف بدون داعٍ، وهو من أشهر عيوب أنظمة الملفات التقليدية.',
    examTip: 'يأتي في أسئلة مقارنة أنظمة الملفات بالـ DBMS أو صح وغلط: هل قواعد البيانات تقضي تماماً على التكرار أم تقلله (Minimize/Reduce)؟ الإجابة: تقلله لأدنى حد.'
  },
  {
    en: 'Data Inconsistency',
    ar: 'تضارب / عدم اتساق البيانات',
    category: 'النظري والـ DBMS',
    meaning: 'وجود قيم مختلفة ومتناقضة لنفس الحقيقة في مكانين مختلفين (مثلاً تغيير عنوان طالب في ملف ونسيانه في ملف آخر).',
    examTip: 'يأتي كأثر مباشر لـ Data Redundancy في أسئلة الاختيار من متعدد.'
  },
  {
    en: 'Persistent vs. Temporary Data',
    ar: 'البيانات الدائمة مقابل المؤقتة',
    category: 'النظري والـ DBMS',
    meaning: 'المؤقتة تعيش في الـ RAM وتُفقد عند إغلاق البرنامج، أما الدائمة (Persistent) فتُحفظ على القرص وتبقى بعد إغلاق التطبيق.',
    examTip: 'يأتي بصيغة: "Why do applications need databases instead of RAM variables?"'
  },
  {
    en: 'Metadata',
    ar: 'البيانات الوصفية (بيانات عن البيانات)',
    category: 'النظري والـ DBMS',
    meaning: 'معلومات تصف هيكل قاعدة البيانات نفسه (أسماء الجداول، أنواع الأعمدة، والقيود) وليست البيانات الفعلية للمستخدمين.',
    examTip: 'انتبه للخدعة: الـ DBMS هو الذي يخزن ويدير الـ Metadata (وليس شخصاً)، بينما الـ DBA هو الشخص المسؤول عن الإدارة.'
  },
  {
    en: 'Concurrency / Concurrent Access',
    ar: 'الوصول المتزامن',
    category: 'النظري والـ DBMS',
    meaning: 'قدرة عدة مستخدمين على القراءة والتعديل في قاعدة البيانات في نفس اللحظة دون أن يفسد أحدهم بيانات الآخر.',
    examTip: 'يأتي كإحدى أهم مميزات الـ DBMS مقارنة بنظام الملفات (الذي يسبب تلف البيانات عند التعديل المتزامن).'
  },
  {
    en: 'Physical vs. Logical Data Independence',
    ar: 'استقلالية البيانات الفيزيائية والمنطقية',
    category: 'النظري والـ DBMS',
    meaning: 'الفيزيائية تعني تعديل التخزين (مثل إضافة Index) دون كسر الـ Conceptual Schema؛ والمنطقية تعني تعديل الجداول دون كسر واجهات المستخدمين (External Views).',
    examTip: 'سؤال كلاسيكي جداً: يعطيك مثالاً (مثل إضافة Index أو تغيير مكان الملف) ويسألك هل هذه Physical أم Logical Independence.'
  },
  {
    en: 'Schema vs. Instance',
    ar: 'المخطط (الهيكل) مقابل اللقطة الحالية للبيانات',
    category: 'النظري والـ DBMS',
    meaning: 'الـ Schema هي التصميم المنطقي الثابت نسبياً للجداول والأعمدة، أما الـ Instance فهي الصفوف الفعلية الموجودة في لحظة معينة.',
    examTip: 'يأتي في صح وغلط أو MCQ: "A snapshot of the data at a given instant in time is called..." -> Instance.'
  },
  {
    en: 'Declarative Language',
    ar: 'لغة تصريحية',
    category: 'الـ SQL والقيود',
    meaning: 'لغة تصف فيها النتيجة التي تريدها (WHAT) وليس خطوات الوصول للقرص (HOW)، والمحرك يختار أفضل طريقة للتنفيذ.',
    examTip: 'يأتي في وصف لغة SQL: "SQL is a declarative language — you specify WHAT you want, not HOW."'
  },
  {
    en: 'Cardinality',
    ar: 'التعددية (درجة الارتباط)',
    category: 'الـ ERD والـ Mapping',
    meaning: 'تحدد الحد الأقصى لعدد السجلات التي يمكن أن ترتبط بين كيانين (1:1 أو 1:N أو M:N).',
    examTip: 'تأتي في أسئلة استخراج العلاقة من جملة Business Rule باللغة الإنجليزية.'
  },
  {
    en: 'Participation (Total / Mandatory vs. Partial / Optional)',
    ar: 'المشاركة (الإجبارية مقابل الاختيارية)',
    category: 'الـ ERD والـ Mapping',
    meaning: 'Total/Mandatory تعني يجب على كل سجل أن يشارك في العلاقة؛ Partial/Optional تعني ليس شرطاً أن يشارك كل سجل.',
    examTip: 'أساسية جداً في الـ Mapping لتحديد هل ندمج الجدولين أم نضيف FK أم ننشئ جدولاً ثالثاً.'
  },
  {
    en: 'Associative Entity',
    ar: 'الكيان الترابطي (الوسيط)',
    category: 'الـ ERD والـ Mapping',
    meaning: 'كيان يُنشأ لتمثيل علاقة M:N عندما يكون للعلاقة صفات خاصة بها (مثل Enrollment بين Student و Course ويحمل Grade).',
    examTip: 'يأتي في أسئلة: متى نحول العلاقة إلى كيان؟ الإجابة عند وجود M:N أو صفات خاصة بالارتباط.'
  },
  {
    en: 'Partial Identifier / Discriminator',
    ar: 'المفتاح الجزئي',
    category: 'الـ ERD والـ Mapping',
    meaning: 'صفة في الكيان الضعيف (Weak Entity) تميزه فقط داخل نطاق الكيان القوي المالك له، ويُوضع تحتها خط متقطع.',
    examTip: 'عند الـ Mapping يُدمج مع الـ FK الخاص بالكيان القوي ليكوّنا معاً Composite Primary Key.'
  },
  {
    en: 'Tuple / Relation / Attribute',
    ar: 'الصف / الجدول / العمود',
    category: 'الـ ERD والـ Mapping',
    meaning: 'مصطلحات النموذج العلائقي الأكاديمية: Relation تعني جدول، Tuple تعني صف (Row/Record)، و Attribute تعني عمود (Column/Field).',
    examTip: 'كثير من الطلاب يتلخبطون في كلمة Tuple — تذكر دائماً: Tuple = Row / Record.'
  },
  {
    en: 'Entity / Domain / Referential Integrity',
    ar: 'سلامة الكيان / النطاق / المرجعية',
    category: 'الـ SQL والقيود',
    meaning: 'Entity (كل صف له PK فريد وغير NULL)، Domain (القيم داخل النطاق والنوع الصحيح مثل CHECK و Data Type)، Referential (كل FK يشير لقيمة موجودة فعلاً في الأب).',
    examTip: 'يأتي في أسئلة توصيل أو MCQ: يعطيك مثالاً مثل "سعر سالب" (Domain) أو "طلب لعميل غير موجود" (Referential).'
  },
  {
    en: 'Orphan Record',
    ar: 'السجل اليتيم',
    category: 'الـ SQL والقيود',
    meaning: 'صف في جدول الابن يحتوي على Foreign Key يشير إلى سجل غير موجود أصلاً في الجدول الأب.',
    examTip: 'يأتي في شرح أهمية الـ Foreign Key: "Foreign Key prevents orphan records."'
  },
  {
    en: 'Surrogate Key vs. Natural Key',
    ar: 'المفتاح البديل (المصطنع) مقابل المفتاح الطبيعي',
    category: 'الـ SQL والقيود',
    meaning: 'الـ Natural Key قيمة حقيقية من العمل (مثل الرقم القومي أو الإيميل)، أما الـ Surrogate Key فهو رقم تسلسلي مصطنع مثل IDENTITY(1,1).',
    examTip: 'في أفضل الممارسات (Best Practices) يُفضل Surrogate Key لأنه قصير وثابت ولا يتغير.'
  },
  {
    en: 'Cascading Actions (CASCADE / SET NULL)',
    ar: 'الإجراءات المتتالية على المفتاح الأجنبي',
    category: 'الـ SQL والقيود',
    meaning: 'إجراءات تُنفذ تلقائياً على جدول الابن عند حذف أو تعديل صف في الأب: CASCADE يحذف/يعدل الأبناء، و SET NULL يصفر الـ FK.',
    examTip: 'يأتي كسؤال: ماذا يحدث إذا حذفت قسماً له موظفون مع ON DELETE CASCADE؟ يُحذف الموظفون المرتبطون به تلقائياً.'
  },
  {
    en: 'Predicate / Search Condition',
    ar: 'شرط البحث (التعبير المنطقي)',
    category: 'الـ SQL والقيود',
    meaning: 'الشرط المنطقي المكتوب بعد WHERE أو HAVING والذي تُقيّم نتيجته بـ True أو False أو Unknown.',
    examTip: 'كلمة Predicate تظهر كثيراً في السلايدات الإنجليزية بمعنى "الشرط".'
  },
  {
    en: 'Deterministic vs. Nondeterministic',
    ar: 'نتيجة محددة (ثابتة) مقابل غير مضمونة',
    category: 'الـ SQL والقيود',
    meaning: 'في استعلام TOP، إذا كان ORDER BY غير فريد أو غير موجود تصبح النتيجة غير مضمونة (Nondeterministic) وقد تختلف من تشغيل لآخر.',
    examTip: 'يأتي في أسئلة TOP: لجعل TOP (2) مضمون النتيجة (Deterministic) يجب استخدام ORDER BY على عمود فريد مثل PK.'
  },
  {
    en: 'Result Set',
    ar: 'مجموعة النتائج',
    category: 'الـ SQL والقيود',
    meaning: 'الجدول المؤقت من الصفوف والأعمدة الذي يرجعه أمر SELECT عند التنفيذ، ويختفي بمجرد انتهاء العرض ولا يعدل الجدول الأصلي.',
    examTip: 'تذكر أن Aliases و ORDER BY تؤثر على الـ Result Set فقط ولا تغير الجدول المخزن.'
  }
];

window.EXAM_TRAPS_DATA = [
  {
    title: 'فخ 1: الفرق بين ترتيب كتابة SELECT وترتيب التنفيذ المنطقي',
    badge: 'تكرر جداً في الامتحانات',
    concept: 'كثير من الطلاب يظنون أن SQL ينفذ SELECT أولاً لأنها مكتوبة في أول السطر، والحقيقة أن FROM ثم WHERE تُنفذان قبل SELECT.',
    howAsked: 'يعطيك كوداً فيه Alias معرّف في SELECT ثم مستخدم داخل WHERE، ويسألك: هل الكود يعمل أم يعطي Error؟ ولماذا؟',
    code: `SELECT EmpName, Salary * 12 AS AnnualSalary
FROM Employees
WHERE AnnualSalary > 60000;`,
    answerKey: 'يعطي Error! لأن WHERE تُنفذ في الخطوة 2 قبل SELECT (الخطوة 5)، فلم يكن SQL Server قد تعرّف على اسم AnnualSalary بعد. الحل: اكتب Salary * 12 > 60000 في WHERE، أو استخدم الـ Alias في ORDER BY فقط.'
  },
  {
    title: 'فخ 2: استخدام دالة تجميع داخل WHERE بدلاً من HAVING',
    badge: 'أشهر خطأ SQL',
    concept: 'WHERE تفلتر صفوفاً فردية قبل التجميع، ولا يمكنها أبداً التعامل مع COUNT أو SUM أو AVG.',
    howAsked: 'يطلب عرض الأقسام التي بها أكثر من موظف، ويضع في الاختيارات خياراً بـ WHERE COUNT(*) > 1 وآخر بـ HAVING COUNT(*) > 1.',
    code: `SELECT DeptID, COUNT(*) AS EmpCount
FROM Employees
GROUP BY DeptID
HAVING COUNT(*) > 1;`,
    answerKey: 'أي شرط على دالة تجميع (COUNT, SUM, AVG, MIN, MAX) مكانه دائماً HAVING بعد GROUP BY، وليس WHERE.'
  },
  {
    title: 'فخ 3: نسيان عمود من جملة GROUP BY',
    badge: 'قاعدة GROUP BY',
    concept: 'قاعدة صارمة في SQL Server: كل عمود مكتوب في SELECT بدون دالة تجميع يجب أن يُذكر في GROUP BY.',
    howAsked: 'يعطيك استعلاماً فيه SELECT DeptID, EmpName, COUNT(*) ... GROUP BY DeptID ويسألك عن الناتج.',
    code: `SELECT DeptID, COUNT(*) AS EmpCount
FROM Employees
GROUP BY DeptID;`,
    answerKey: 'وجود EmpName في SELECT بدون ذكره في GROUP BY يسبب Error فوراً. يجب أن يطابق كل عمود غير مجمّع قائمة GROUP BY.'
  },
  {
    title: 'فخ 4: COUNT(*) مقابل COUNT(ColumnName) مع وجود NULL',
    badge: 'تريكة NULL',
    concept: 'دوال التجميع (SUM, AVG, MIN, MAX, COUNT(col)) تتجاهل قيم NULL، بينما COUNT(*) تعد كل الصفوف بما فيها الصفوف التي بها NULL.',
    howAsked: 'جدول فيه 5 طلاب، منهم 2 بدون قيمة في عمود Department (أي NULL). ما ناتج COUNT(*) وما ناتج COUNT(Department)؟',
    code: `SELECT COUNT(*) AS AllRows,
       COUNT(Department) AS AssignedDept
FROM Students;`,
    answerKey: 'COUNT(*) يرجع 5، بينما COUNT(Department) يرجع 3 فقط لأنه يتجاهل صفّي NULL.'
  },
  {
    title: 'فخ 5: فحص NULL باستخدام = NULL بدلاً من IS NULL',
    badge: 'تريكة NULL',
    concept: 'القيمة NULL تعني "غير معروف"، لذلك لا تساوي أي شيء حتى NULL أخرى! المقارنة بـ = NULL لا ترجع أي صفوف.',
    howAsked: 'أي استعلام صحيح لإحضار الموظفين الذين ليس لهم مدير (ManagerID فارغ)؟',
    code: `SELECT EmpName
FROM Employees
WHERE ManagerID IS NULL;`,
    answerKey: 'دائماً نستخدم IS NULL أو IS NOT NULL، ونرفض أي اختيار فيه = NULL أو != NULL.'
  },
  {
    title: 'فخ 6: الفرق بين DELETE و TRUNCATE و DROP',
    badge: 'سؤال نظري ومقارنة مضمون',
    concept: 'الثلاثة يحذفون، لكن نطاق الحذف وتصنيف الأمر (DDL/DML) وإعادة تصفير IDENTITY مختلفة تماماً.',
    howAsked: 'ماذا يُحذف عند تنفيذ TRUNCATE TABLE؟ أو أي أمر يعيد تصفير الـ IDENTITY؟ أو أيهم يعتبر DML؟',
    code: `DELETE FROM Employees WHERE EmpID = 3;
TRUNCATE TABLE Employees;
DROP TABLE Employees;`,
    answerKey: 'DELETE (DML، يقبل WHERE، لا يصفر IDENTITY) | TRUNCATE (DDL، يحذف كل الصفوف ويبقي الهيكل ويصفر IDENTITY) | DROP (DDL، يحذف الجدول وهيكله نهائياً).'
  },
  {
    title: 'فخ 7: التنبؤ بنجاح أو فشل أوامر INSERT و DELETE مع القيود',
    badge: 'Validate Designs',
    concept: 'في أسئلة التصميم، يُعطيك تعريف جدول بقيود (PK, FK, CHECK, UNIQUE, NOT NULL, IDENTITY) ثم يسألك أي جملة INSERT ستفشل ولماذا.',
    howAsked: 'يعطيك جملة INSERT فيها قيمة للـ IDENTITY أو قيمة سعر <= 0 أو FK غير موجود في الجدول الأب، أو حذف أب له أبناء.',
    code: `INSERT INTO Products (ProductName, SKU, UnitPrice)
VALUES (N'Mouse', 'KEY-001', -10);`,
    answerKey: 'افحص 5 أشياء بالترتيب: (1) هل مرر قيمة لعمود IDENTITY؟ (2) هل ترك عمود NOT NULL بدون DEFAULT؟ (3) هل كرر PK أو UNIQUE؟ (4) هل خالف شرط CHECK؟ (5) هل الـ FK موجود في الجدول الأب؟'
  },
  {
    title: 'فخ 8: عدد الجداول في الـ Mapping (خصوصاً 1:1 و 1:N و Multi-Valued)',
    badge: 'تريكة Mapping',
    concept: 'الطلاب غالباً ينسون أن 1:N لو طرف الـ N اختياري (Optional) تتحول لـ 3 جداول، وأن الصفة متعددة القيم (Multi-Valued) تأخذ جدولاً إضافياً، بينما المركبة (Composite) والمشتقة (Derived) لا تأخذ جداول إضافية.',
    howAsked: 'يعطيك رسمة ERD فيها كيانين وعلاقة مع صفة متعددة القيم وصفة مركبة ويسألك: كم عدد الجداول الناتجة بعد الـ Mapping؟',
    answerKey: 'احسبها بانتظام: كل Strong/Weak Entity = جدول، كل Multi-Valued = جدول إضافي، Composite/Derived = 0 جداول إضافية، M:N = جدول ثالث، 1:1 (Mandatory-Mandatory) = دمج في جدول واحد، 1:N (N-Optional) = جدول ثالث.'
  },
  {
    title: 'فخ 9: رموز البحث في LIKE (% مقابل _)',
    badge: 'Pattern Matching',
    concept: 'الـ % تعوض أي عدد من الحروف (حتى صفر حرف)، بينما _ تعوض حرفاً واحداً بالضبط.',
    howAsked: 'كيف نبحث عن الأسماء التي حرفها الثاني هو E؟ أو التي تبدأ بحرف A؟',
    code: `SELECT EmpName FROM Employees WHERE EmpName LIKE 'A%';
SELECT EmpName FROM Employees WHERE EmpName LIKE '_E%';`,
    answerKey: 'يبدأ بـ A نكتب \'A%\'، ينتهي بـ A نكتب \'%A\'، يحتوي على A نكتب \'%A%\'، الحرف الثاني E نكتب \'_E%\'.'
  }
];

window.PRACTICAL_LABS = [
  {
    title: 'تدريب عملي 1: CompanyDB (جدولين بدون JOIN)',
    dbName: 'CompanyDB',
    description: 'تطبيق متكامل على إنشاء قاعدة بيانات CompanyDB وجدولي Departments و Employees وربطهما بمفتاح أجنبي، ثم تنفيذ 18 استعلاماً وأمر DML بدون استخدام JOIN.',
    tables: [
      {
        title: 'Table 1: Departments',
        headers: ['DeptID (PK)', 'DeptName', 'Location'],
        rows: [
          ['10', 'IT', 'Cairo'],
          ['20', 'HR', 'Giza'],
          ['30', 'Finance', 'Alex']
        ]
      },
      {
        title: 'Table 2: Employees',
        headers: ['EmpID (PK)', 'EmpName', 'Salary', 'DeptID (FK)'],
        rows: [
          ['1', 'Ahmed', '5000', '10'],
          ['2', 'Mona', '6500', '10'],
          ['3', 'Ali', '4000', '20']
        ]
      }
    ],
    setupSql: `CREATE DATABASE CompanyDB;
USE CompanyDB;

CREATE TABLE Departments (
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(50),
    Location VARCHAR(50)
);

INSERT INTO Departments VALUES
(10, 'IT', 'Cairo'),
(20, 'HR', 'Giza'),
(30, 'Finance', 'Alex');

CREATE TABLE Employees (
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(50),
    Salary INT,
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Departments(DeptID)
);

INSERT INTO Employees VALUES
(1, 'Ahmed', 5000, 10),
(2, 'Mona', 6500, 10),
(3, 'Ali', 4000, 20);`,
    tasks: [
      {
        question: 'اعرض جميع البيانات من جدول Employees.',
        answerSql: `SELECT * FROM Employees;`
      },
      {
        question: 'اعرض أسماء الموظفين ورواتبهم فقط.',
        answerSql: `SELECT EmpName, Salary FROM Employees;`
      },
      {
        question: 'اعرض جميع الموظفين مرتبين تنازلياً حسب الراتب (Salary).',
        answerSql: `SELECT * FROM Employees ORDER BY Salary DESC;`
      },
      {
        question: 'اعرض الموظفين الذين يزيد راتبهم عن 4500.',
        answerSql: `SELECT * FROM Employees WHERE Salary > 4500;`
      },
      {
        question: 'اعرض الموظفين الذين يتراوح راتبهم بين 4000 و 6000.',
        answerSql: `SELECT * FROM Employees WHERE Salary BETWEEN 4000 AND 6000;`
      },
      {
        question: 'اعرض الموظفين الذين قيمة EmpID لهم ضمن (1, 3).',
        answerSql: `SELECT * FROM Employees WHERE EmpID IN (1, 3);`
      },
      {
        question: 'اعرض الموظفين الذين تبدأ أسماؤهم بحرف A.',
        answerSql: `SELECT * FROM Employees WHERE EmpName LIKE 'A%';`
      },
      {
        question: 'اعرض قيم DeptID المختلفة من جدول Employees بدون تكرار.',
        answerSql: `SELECT DISTINCT DeptID FROM Employees;`
      },
      {
        question: 'اعرض أول موظفين فقط باستخدام TOP.',
        answerSql: `SELECT TOP (2) * FROM Employees ORDER BY EmpID ASC;`,
        note: 'إضافة ORDER BY EmpID ASC تضمن أن تكون نتيجة TOP ثابتة ومنتظمة (Deterministic).'
      },
      {
        question: 'اعرض أسماء الموظفين ورواتبهم مع تسمية عمود Salary باسم MonthlySalary.',
        answerSql: `SELECT EmpName, Salary AS MonthlySalary FROM Employees;`
      },
      {
        question: 'اعرض أعلى راتب، أقل راتب، ومتوسط الرواتب.',
        answerSql: `SELECT MAX(Salary) AS MaxSalary,
       MIN(Salary) AS MinSalary,
       AVG(Salary) AS AvgSalary
FROM Employees;`
      },
      {
        question: 'احسب عدد الموظفين الكلي.',
        answerSql: `SELECT COUNT(*) AS EmployeeCount FROM Employees;`
      },
      {
        question: 'احسب مجموع رواتب جميع الموظفين.',
        answerSql: `SELECT SUM(Salary) AS TotalSalary FROM Employees;`
      },
      {
        question: 'اعرض عدد الموظفين في كل قسم (DeptID).',
        answerSql: `SELECT DeptID, COUNT(*) AS EmployeeCount
FROM Employees
GROUP BY DeptID;`
      },
      {
        question: 'اعرض الأقسام التي تحتوي على أكثر من موظف واحد باستخدام GROUP BY و HAVING.',
        answerSql: `SELECT DeptID, COUNT(*) AS EmployeeCount
FROM Employees
GROUP BY DeptID
HAVING COUNT(*) > 1;`
      },
      {
        question: 'اعرض الموظفين الذين راتبهم أكبر من 4000 و EmpID أقل من 3.',
        answerSql: `SELECT * FROM Employees WHERE Salary > 4000 AND EmpID < 3;`
      },
      {
        question: 'قم بزيادة راتب Mona بمقدار 500 باستخدام UPDATE.',
        answerSql: `UPDATE Employees
SET Salary = Salary + 500
WHERE EmpName = 'Mona';`
      },
      {
        question: 'احذف الموظف الذي يحمل EmpID = 3 باستخدام DELETE.',
        answerSql: `DELETE FROM Employees WHERE EmpID = 3;`,
        note: 'يُفضل تنفيذ أوامر UPDATE و DELETE بعد الانتهاء من كل استعلامات SELECT حتى تبقى البيانات الأصلية كما هي.'
      }
    ]
  },
  {
    title: 'تدريب عملي 2: UniversityDB (3 جداول SELECT & DML)',
    dbName: 'UniversityDB',
    description: 'تدريب شامل على 3 جداول مترابطة (Students, Courses, Enrollments) يغطي الإضافة والفلترة والتجميع والتعديل والحذف الآمن مع مراعاة الـ Foreign Keys بدون JOIN.',
    tables: [
      {
        title: 'Students',
        headers: ['StudentID (PK)', 'StudentName', 'Age', 'City'],
        rows: [
          ['1', 'Ahmed', '20', 'Cairo'],
          ['2', 'Mona', '22', 'Giza'],
          ['3', 'Ali', '19', 'Cairo']
        ]
      },
      {
        title: 'Courses',
        headers: ['CourseID (PK)', 'CourseName', 'Hours'],
        rows: [
          ['101', 'Database', '3'],
          ['102', 'Python', '4'],
          ['103', 'Networking', '2']
        ]
      },
      {
        title: 'Enrollments',
        headers: ['EnrollmentID (PK)', 'StudentID (FK)', 'CourseID (FK)', 'Grade'],
        rows: [
          ['1', '1', '101', '90'],
          ['2', '1', '102', '85'],
          ['3', '2', '101', '95']
        ]
      }
    ],
    setupSql: `CREATE DATABASE UniversityDB;
USE UniversityDB;

CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(50),
    Age INT,
    City VARCHAR(30)
);

CREATE TABLE Courses (
    CourseID INT PRIMARY KEY,
    CourseName VARCHAR(50),
    Hours INT
);

CREATE TABLE Enrollments (
    EnrollmentID INT PRIMARY KEY,
    StudentID INT,
    CourseID INT,
    Grade INT,
    FOREIGN KEY (StudentID) REFERENCES Students(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Courses(CourseID)
);`,
    tasks: [
      {
        question: 'أضف طالباً جديداً: StudentID=4, StudentName=\'Omar\', Age=21, City=\'Alexandria\'.',
        answerSql: `INSERT INTO Students (StudentID, StudentName, Age, City)
VALUES (4, 'Omar', 21, 'Alexandria');`
      },
      {
        question: 'أضف مقرراً جديداً: CourseID=104, CourseName=\'Operating Systems\', Hours=3.',
        answerSql: `INSERT INTO Courses (CourseID, CourseName, Hours)
VALUES (104, 'Operating Systems', 3);`
      },
      {
        question: 'سجّل الطالب 4 في المقرر 104 برقم تسجيل EnrollmentID=4 ودرجة Grade=88.',
        answerSql: `INSERT INTO Enrollments (EnrollmentID, StudentID, CourseID, Grade)
VALUES (4, 4, 104, 88);`,
        note: 'يجب إدخال السجلات في الجداول الأب (Students و Courses) أولاً قبل إدخالها في جدول Enrollments بسبب قيود الـ Foreign Key.'
      },
      {
        question: 'اعرض كل الأعمدة للطلاب الذين تتراوح أعمارهم بين 20 و 23 (شامل) مرتبين من الأصغر للأكبر.',
        answerSql: `SELECT * FROM Students
WHERE Age BETWEEN 20 AND 23
ORDER BY Age ASC;`
      },
      {
        question: 'اعرض أسماء الطلاب الذين تبدأ أسماؤهم بحرف A.',
        answerSql: `SELECT StudentName FROM Students WHERE StudentName LIKE 'A%';`
      },
      {
        question: 'اعرض أسماء ومدن الطلاب الذين يسكنون في Cairo أو Alexandria.',
        answerSql: `SELECT StudentName, City FROM Students
WHERE City IN ('Cairo', 'Alexandria');`
      },
      {
        question: 'اعرض أسماء المقررات وساعاتها للمقررات التي ساعاتها 3 أو أقل مرتبة من الأعلى للأقل.',
        answerSql: `SELECT CourseName, Hours FROM Courses
WHERE Hours <= 3
ORDER BY Hours DESC;`
      },
      {
        question: 'اعرض كل مدينة مرة واحدة فقط بدون تكرار.',
        answerSql: `SELECT DISTINCT City FROM Students;`
      },
      {
        question: 'اعرض عدد الطلاب في كل مدينة، وأظهر فقط المدن التي بها طالبان على الأقل.',
        answerSql: `SELECT City, COUNT(*) AS NumberOfStudents
FROM Students
GROUP BY City
HAVING COUNT(*) >= 2;`
      },
      {
        question: 'لكل CourseID في Enrollments اعرض عدد الطلاب ومتوسط الدرجة، وأظهر فقط المقررات التي بها أكثر من طالب.',
        answerSql: `SELECT CourseID,
       COUNT(*) AS NumberOfStudents,
       AVG(Grade) AS AverageGrade
FROM Enrollments
GROUP BY CourseID
HAVING COUNT(*) > 1;`
      },
      {
        question: 'اعرض أعلى درجة وأقل درجة ومتوسط الدرجات في جدول Enrollments.',
        answerSql: `SELECT MAX(Grade) AS HighestGrade,
       MIN(Grade) AS LowestGrade,
       AVG(Grade) AS AverageGrade
FROM Enrollments;`
      },
      {
        question: 'عدّل مدينة الطالب عمر (StudentID = 4) إلى Giza.',
        answerSql: `UPDATE Students SET City = 'Giza' WHERE StudentID = 4;`
      },
      {
        question: 'زِد ساعات مقرر Python بمقدار ساعة واحدة.',
        answerSql: `UPDATE Courses SET Hours = Hours + 1 WHERE CourseName = 'Python';`
      },
      {
        question: 'احذف التسجيل رقم 4 ثم احذف الطالب رقم 4.',
        answerSql: `DELETE FROM Enrollments WHERE EnrollmentID = 4;
DELETE FROM Students WHERE StudentID = 4;`,
        note: 'حذفنا من جدول الابن (Enrollments) أولاً ثم من الجدول الأب (Students) حتى لا يعترض قيد الـ Foreign Key.'
      },
      {
        question: 'احذف المقرر رقم 103.',
        answerSql: `DELETE FROM Courses WHERE CourseID = 103;`
      }
    ]
  }
];

const EXAM_EMP_TABLE_VIEW = {
  title: 'جدول Employees (EmpID, EmpName, Salary, DeptID)',
  headers: ['EmpID', 'EmpName', 'Salary', 'DeptID'],
  rows: [
    ['1', 'Ahmed', '5000', '10'],
    ['2', 'Mona', '6500', '10'],
    ['3', 'Ali', '4000', '20'],
    ['4', 'Sara', '5500', '20'],
    ['5', 'Omar', '7200', '10']
  ]
};

const EXAM_EMP_TABLES_MAP = {
  employees: {
    name: 'Employees',
    cols: ['EmpID', 'EmpName', 'Salary', 'DeptID'],
    colTypes: {},
    rows: [
      { EmpID: 1, EmpName: 'Ahmed', Salary: 5000, DeptID: 10 },
      { EmpID: 2, EmpName: 'Mona', Salary: 6500, DeptID: 10 },
      { EmpID: 3, EmpName: 'Ali', Salary: 4000, DeptID: 20 },
      { EmpID: 4, EmpName: 'Sara', Salary: 5500, DeptID: 20 },
      { EmpID: 5, EmpName: 'Omar', Salary: 7200, DeptID: 10 }
    ]
  }
};

const EXAM_STU_TABLE_VIEW = {
  title: 'جدول Students (ID, Name, Grade, Dept)',
  headers: ['ID', 'Name', 'Grade', 'Dept'],
  rows: [
    ['1', 'Ahmed', '92', 'CS'],
    ['2', 'Sara', '85', 'IT'],
    ['3', 'Omar', '78', 'CS'],
    ['4', 'Aya', '95', 'CS'],
    ['5', 'Mona', '64', 'IS']
  ]
};

const EXAM_STU_TABLES_MAP = {
  students: {
    name: 'Students',
    cols: ['ID', 'Name', 'Grade', 'Dept'],
    colTypes: {},
    rows: [
      { ID: 1, Name: 'Ahmed', Grade: 92, Dept: 'CS' },
      { ID: 2, Name: 'Sara', Grade: 85, Dept: 'IT' },
      { ID: 3, Name: 'Omar', Grade: 78, Dept: 'CS' },
      { ID: 4, Name: 'Aya', Grade: 95, Dept: 'CS' },
      { ID: 5, Name: 'Mona', Grade: 64, Dept: 'IS' }
    ]
  }
};

window.EXAMS_DATA = [
  {
    title: 'امتحان 1: الأساسيات النظرية والـ ERD',
    description: '15 سؤالاً شاملاً على مفاهيم قواعد البيانات، معمارية Three-Schema، قواعد العمل، وعناصر الـ ERD.',
    questions: [
      {
        typeLabel: 'اختيار من متعدد',
        question: 'البيانات الخام غير المنظمة التي ليس لها سياق محدد بمفردها تُسمى:',
        options: ['Information', 'Data', 'Knowledge', 'Metadata'],
        correctIndex: 1,
        explanation: 'Data هي الحقائق والأرقام الخام، وتتحول إلى Information بعد المعالجة ووضعها في سياق.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'القدرة على تغيير طريقة التخزين الفيزيائي على القرص (مثل إضافة Index) دون التأثير على المستوى المفاهيمي تُسمى:',
        options: ['Logical Data Independence', 'Physical Data Independence', 'Data Redundancy', 'Referential Integrity'],
        correctIndex: 1,
        explanation: 'Physical Data Independence تفصل بين المستوى الداخلي (Internal) والمستوى المفاهيمي (Conceptual).'
      },
      {
        typeLabel: 'صح أم خطأ',
        question: 'الـ DBMS هو الشخص المسؤول عن إنشاء وإدارة البيانات الوصفية (Metadata) لقاعدة البيانات.',
        options: ['صحيح (True)', 'خطأ (False)'],
        correctIndex: 1,
        explanation: 'خطأ: الـ DBMS هو البرنامج (Software System)، أما الشخص المسؤول عن الإدارة فهو الـ DBA (Database Administrator).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في معمارية Three-Schema، أي مستوى يحدد ماذا يرى كل مستخدم حسب صلاحياته؟',
        options: ['Internal Level', 'Conceptual Level', 'External Level', 'Physical Level'],
        correctIndex: 2,
        explanation: 'المستوى الخارجي (External Level / Views) يعرض لكل مستخدم الجزء الذي يحتاجه فقط.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'الفرق بين الـ Database Schema والـ Database Instance هو أن الـ Instance تمثل:',
        options: [
          'الهيكل المنطقي الثابت للقاعدة',
          'لقطة من البيانات الفعلية المخزنة في لحظة زمنية معينة',
          'أنواع البيانات والقيود فقط',
          'واجهة المستخدم الخارجي'
        ],
        correctIndex: 1,
        explanation: 'الـ Schema هي الهيكل المنطقي، بينما الـ Instance هي البيانات الفعلية في لحظة محددة.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في مخطط الـ ERD، الشكل البيضاوي المتقطع (Dashed Oval) يرمز إلى:',
        options: ['Key Attribute', 'Multi-Valued Attribute', 'Derived Attribute', 'Composite Attribute'],
        correctIndex: 2,
        explanation: 'الصفة المشتقة (مثل Age المحسوب من Birthdate) تُرسم بشكل بيضاوي متقطع.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'صفة Address التي تنقسم إلى Street و City و PostalCode تُصنف على أنها:',
        options: ['Simple Attribute', 'Composite Attribute', 'Derived Attribute', 'Multi-Valued Attribute'],
        correctIndex: 1,
        explanation: 'الصفة المركبة (Composite) يمكن تقسيمها إلى صفات فرعية أصغر.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'الكيان الذي لا يمتلك مفتاحاً أساسياً بمفرده ويعتمد في وجوده على كيان قوي يُسمى:',
        options: ['Strong Entity', 'Associative Entity', 'Weak Entity', 'Recursive Entity'],
        correctIndex: 2,
        explanation: 'الكيان الضعيف (Weak Entity) يُرسم بمستطيل مزدوج ويمتلك Partial Key فقط.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'علاقة "موظف يدير موظفين آخرين" داخل نفس كيان Employee تُسمى علاقة من الدرجة:',
        options: ['Unary (Recursive)', 'Binary', 'Ternary', 'N-ary'],
        correctIndex: 0,
        explanation: 'العلاقة الأحادية (Unary / Recursive) تربط الكيان بنفسه.'
      },
      {
        typeLabel: 'صح أم خطأ',
        question: 'نبدأ تصميم قاعدة البيانات دائماً برسم رموز الـ ERD وتحديد عدد الجداول قبل تحليل المتطلبات وقواعد العمل.',
        options: ['صحيح (True)', 'خطأ (False)'],
        correctIndex: 1,
        explanation: 'خطأ: يجب أولاً فهم المشكلة وتحديد النطاق واستخراج الـ Business Rules قبل البدء في رسم الـ ERD.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في معمارية التطبيقات ثلاثية الطبقات (Three-Tier Architecture)، ما الطبقة الوسطى بين العميل وقاعدة البيانات؟',
        options: ['Database Driver', 'Application Server', 'File System', 'External View'],
        correctIndex: 1,
        explanation: 'في Three-Tier يقع خادم التطبيقات (Application Server) بين العميل (Client) وخادم قاعدة البيانات.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'وجود قيم متضاربة لنفس الطالب في ملفين مختلفين بنظام الملفات يُسمى:',
        options: ['Data Isolation', 'Data Inconsistency', 'Program Dependence', 'Data Independence'],
        correctIndex: 1,
        explanation: 'تضارب القيم لنفس الحقيقة بين أكثر من نسخة هو عدم الاتساق (Data Inconsistency).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في الـ ERD، الشكل البيضاوي المزدوج (Double Oval) يُستخدم لتمثيل:',
        options: ['Key Attribute', 'Derived Attribute', 'Multi-Valued Attribute', 'Simple Attribute'],
        correctIndex: 2,
        explanation: 'الصفة متعددة القيم (Multi-Valued) مثل PhoneNumbers تُرسم بشكل بيضاوي مزدوج.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'متى نستخدم الكيان الترابطي (Associative Entity) في مخطط الـ ERD؟',
        options: [
          'عندما تكون العلاقة 1:1 فقط',
          'لفك علاقة M:N عندما تحمل العلاقة صفات وصفية خاصة بها مثل Grade',
          'بدلاً من أي كيان ضعيف',
          'لتخزين الفهارس الفيزيائية'
        ],
        correctIndex: 1,
        explanation: 'الكيان الترابطي (مثل Enrollment) يفك علاقة M:N ويحتفظ بالصفات الخاصة بالارتباط مثل Grade و Semester.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'القدرة على إضافة عمود جديد للجدول في المستوى المفاهيمي دون كسر واجهات المستخدمين (Views) تُسمى:',
        options: ['Physical Data Independence', 'Logical Data Independence', 'Entity Integrity', 'Referential Integrity'],
        correctIndex: 1,
        explanation: 'Logical Data Independence تفصل بين المستوى المفاهيمي (Conceptual) والمستوى الخارجي (External Views).'
      }
    ]
  },
  {
    title: 'امتحان 2: الـ Mapping وتحويل الـ ERD لجداول',
    description: '15 سؤالاً مركزاً على القواعد السبع لتحويل الكيانات والصفات والعلاقات (1:1 و 1:N و M:N و Unary و N-ary) إلى Schema.',
    questions: [
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في مصطلحات النموذج العلائقي (Relational Model)، كلمة Tuple تشير إلى:',
        options: ['الجدول (Table)', 'العمود (Column)', 'الصف / السجل (Row / Record)', 'المفتاح الأجنبي (FK)'],
        correctIndex: 2,
        explanation: 'Relation = Table، و Attribute = Column، و Tuple = Row/Record.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تحويل الكيان الضعيف (Weak Entity) إلى جدول، يتكون الـ Primary Key الخاص به من:',
        options: [
          'الـ Partial Key فقط',
          'الـ FK الخاص بالكيان القوي فقط',
          'مفتاح مركب من (FK الكيان القوي + Partial Key للكيان الضعيف)',
          'لا يحتاج لمفتاح أساسي'
        ],
        correctIndex: 2,
        explanation: 'المفتاح الأساسي للكيان الضعيف يكون Composite PK يجمع مفتاح المالك (Owner FK) والمفتاح الجزئي.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'كيف يتم تحويل الصفة متعددة القيم (Multi-Valued Attribute) مثل PhoneNumbers في الـ Mapping؟',
        options: [
          'تُضاف كعمود نصي واحد في نفس الجدول',
          'تُهمل ولا تُخزن في القاعدة',
          'يُنشأ لها جدول جديد منفصل يحتوي على (FK + عمود القيمة) كـ Composite PK',
          'تُقسم لثلاثة أعمدة ثابتة'
        ],
        correctIndex: 2,
        explanation: 'الصفة متعددة القيم تتحول دائماً إلى جدول جديد منفصل لتجنب تكرار الصفوف أو القيم داخل خلية واحدة.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في علاقة Binary 1:1 إذا كان كلا الطرفين إجبارياً (Both Mandatory)، فكم جدولاً ينتج بعد الـ Mapping؟',
        options: ['جدول واحد فقط (دمج الكيانين)', 'جدولان', '3 جداول', '4 جداول'],
        correctIndex: 0,
        explanation: 'عندما يكون كلا الطرفين Mandatory في علاقة 1:1 ندمج الكيانين في جدول واحد.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في علاقة Binary 1:1 إذا كان طرف إجبارياً (Mandatory) والآخر اختيارياً (Optional)، أين نضع الـ Foreign Key؟',
        options: [
          'في جدول الطرف الاختياري (Optional)',
          'في جدول الطرف الإجباري (Mandatory / Total Participation)',
          'في كلا الجدولين معاً',
          'لا نضع FK'
        ],
        correctIndex: 1,
        explanation: 'نضع الـ FK في جدول الطرف الـ Mandatory لتقليل القيم الفارغة (NULL).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في علاقة Binary 1:N إذا كان طرف المتعدد (N-Side) إجبارياً (Mandatory)، فإن قاعدة التحويل هي:',
        options: [
          'دمج الكيانين في جدول واحد',
          'إنشاء جدولين وإضافة FK في جدول طرف الـ N',
          'إنشاء جدولين وإضافة FK في جدول طرف الـ 1',
          'إنشاء 3 جداول دائماً'
        ],
        correctIndex: 1,
        explanation: 'في علاقة 1:N مع N-Side Mandatory نضع مفتاح طرف الـ 1 كـ FK في جدول طرف الـ N.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في علاقة Binary 1:N إذا كان طرف المتعدد (N-Side) اختيارياً (Optional)، فكم جدولاً ينتج حسب قواعد الـ Mapping؟',
        options: ['جدول واحد', 'جدولان', '3 جداول', 'لا يمكن تحويلها'],
        correctIndex: 2,
        explanation: 'عندما يكون طرف الـ N اختيارياً ننشئ جدولاً ثالثاً للعلاقة لتجنب كثرة قيم NULL.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'كم جدولاً ينتج دائماً عند تحويل علاقة Binary M:N بين كيانين (مثل Student و Course)؟',
        options: ['جدول واحد', 'جدولان', '3 جداول', 'جدول لكل صفة'],
        correctIndex: 2,
        explanation: 'علاقة M:N تتحول دائماً إلى 3 جداول (الكيان الأول + الكيان الثاني + جدول وسيط يجمع الـ FKs).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'كيف يتم تحويل علاقة Unary 1:M (مثل Employee يشرف على Employees)؟',
        options: [
          'جدول واحد مع إضافة عمود Self-Referencing FK يشير لـ PK نفس الجدول',
          'جدولان منفصلان',
          '3 جداول',
          'تُحذف العلاقة'
        ],
        correctIndex: 0,
        explanation: 'علاقة Unary 1:M تبقى في جدول واحد بإضافة عمود FK (مثل SuperID) يشير لـ EmpID في نفس الجدول.'
      },
      {
        typeLabel: 'صح أم خطأ',
        question: 'الصفة المشتقة (Derived Attribute) مثل Age يتم تخزينها كعمود أساسي في الجدول عند الـ Mapping.',
        options: ['صحيح (True)', 'خطأ (False)'],
        correctIndex: 1,
        explanation: 'خطأ: في أغلب الحالات لا تُخزن الصفة المشتقة في قاعدة البيانات بل تُحسب عند الحاجة من الصفة المخزنة (BirthDate).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في علاقة Binary 1:1 إذا كان كلا الطرفين اختيارياً (Both Optional)، فكم جدولاً ينتج بعد الـ Mapping؟',
        options: ['جدول واحد', 'جدولان', '3 جداول', 'لا يمكن تحويلها'],
        correctIndex: 2,
        explanation: 'عندما يكون كلا الطرفين Optional في علاقة 1:1 ننشئ 3 جداول (جدول لكل كيان + جدول ثالث للعلاقة).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تحويل علاقة ثلاثية (Ternary Relationship) بين Supplier و Part و Project، كم جدولاً ينتج؟',
        options: ['3 جداول', '4 جداول (3 للكيانات + جدول رابع للعلاقة يضم الـ 3 FKs)', 'جدولان', 'جدول واحد'],
        correctIndex: 1,
        explanation: 'أي علاقة N-ary (مثل Ternary) تحتاج جدولاً لكل كيان بالإضافة لجدول للعلاقة يضم المفاتيح الأجنبية للكيانات الثلاثة.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'كيف يتم تحويل علاقة Unary M:N (مثل مقرر له عدة متطلبات سابقة Prerequisites)؟',
        options: [
          'جدول واحد فقط',
          'جدولان: جدول الكيان + جدول ثانٍ للعلاقة يحتوي على عمودين FK يشيران لنفس الجدول',
          '3 جداول',
          'عمود نصي واحد'
        ],
        correctIndex: 1,
        explanation: 'علاقة Unary M:N تحتاج جدولين: جدول الكيان (Course) + جدول وسيط يضم (CourseID, PrereqID) كـ Composite PK.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تحويل الصفة المركبة (Composite Attribute) مثل Address(Street, City, Zip) في الـ Mapping:',
        options: [
          'ننشئ عموداً واحداً باسم Address فقط',
          'ننشئ جدولاً منفصلاً دائماً',
          'نضيف الصفات البسيطة (Street, City, Zip) كأعمدة في الجدول ولا ننشئ عمود Address',
          'نحذفها تماماً'
        ],
        correctIndex: 2,
        explanation: 'الصفة المركبة تُفكك إلى صفاتها البسيطة كأعمدة مباشرة داخل جدول الكيان.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أين توضع الصفة الوصفية (Descriptive Attribute) مثل Grade في علاقة M:N بين Student و Course؟',
        options: [
          'في جدول Student',
          'في جدول Course',
          'في الجدول الوسيط الثالث (Stud_Course)',
          'لا تُخزن'
        ],
        correctIndex: 2,
        explanation: 'الصفات الوصفية لعلاقة M:N تُضاف دائماً كأعمدة داخل الجدول الوسيط الثالث.'
      }
    ]
  },
  {
    title: 'امتحان 3: أوامر الـ SQL (DDL & DML & Constraints — هجين)',
    description: '16 سؤالاً (12 اختياري وتوقع كود + 4 أسئلة كتابة أوامر DDL/DML حية مع تصحيح تلقائي).',
    questions: [
      {
        typeLabel: 'اختيار من متعدد',
        question: 'جميع الأوامر التالية تنتمي إلى DDL ما عدا:',
        options: ['CREATE', 'ALTER', 'TRUNCATE', 'UPDATE'],
        correctIndex: 3,
        explanation: 'UPDATE أمر DML لأنه يعدل البيانات (الصفوف)، بينما CREATE و ALTER و TRUNCATE أوامر DDL.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي قيد (Constraint) يضمن أن قيمة السعر UnitPrice دائماً أكبر من صفر؟',
        options: ['UNIQUE', 'DEFAULT', 'CHECK', 'NOT NULL'],
        correctIndex: 2,
        explanation: 'قيد CHECK يفرض شرطاً منطقياً على القيم المسموح بإدخالها مثل CHECK (UnitPrice > 0).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما هو عدد المفاتيح الأساسية (Primary Keys) المسموح بوجودها في الجدول الواحد؟',
        options: ['مفتاح أساسي واحد فقط (وقد يكون مركباً)', 'مفتاحان على الأكثر', 'حسب عدد الأعمدة', 'غير محدود'],
        correctIndex: 0,
        explanation: 'الجدول الواحد له Primary Key واحد فقط، لكنه قد يتكون من عمود واحد أو عدة أعمدة معاً (Composite PK).'
      },
      {
        typeLabel: 'توقع نتيجة الكود',
        question: 'إذا كان العمود ProductId معرفاً كـ INT IDENTITY(1,1) PRIMARY KEY، ما الذي يحدث عند تنفيذ الأمر التالي؟',
        code: `INSERT INTO Products (ProductName, SKU, UnitPrice)
VALUES (N'Mouse', 'MSE-01', 25.00);`,
        options: [
          'يفشل الأمر لأن ProductId غير مذكور',
          'ينجح الأمر ويقوم SQL Server بتوليد ProductId تلقائياً',
          'يتم إدخال NULL في ProductId',
          'يتم حذف الجدول'
        ],
        correctIndex: 1,
        explanation: 'الأعمدة التي تحمل خاصية IDENTITY يولّدها SQL Server تلقائياً ولا نمرر لها قيمة في INSERT.'
      },
      {
        typeLabel: 'توقع نتيجة الكود',
        question: 'ماذا يحدث عند تنفيذ أمر UPDATE التالي بدون جملة WHERE؟',
        code: `UPDATE Employees
SET Salary = 5000;`,
        options: [
          'يُعدل أول صف فقط',
          'يعطي خطأ Syntax Error',
          'يُعدّل راتب جميع الموظفين في الجدول إلى 5000',
          'لا يغير أي صف'
        ],
        correctIndex: 2,
        explanation: 'تنفيذ UPDATE بدون WHERE يطبّق التعديل على كل صفوف الجدول دفعة واحدة.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تنفيذ TRUNCATE TABLE Products، ما الذي يتم حذفه؟',
        options: [
          'هيكل الجدول والقيود والبيانات',
          'جميع الصفوف فقط مع بقاء هيكل الجدول وإعادة تصفير IDENTITY',
          'صف واحد فقط',
          'القيود فقط'
        ],
        correctIndex: 1,
        explanation: 'TRUNCATE يفرغ كل صفوف الجدول ويعيد تصفير عداد IDENTITY مع الإبقاء على هيكل الجدول.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي أمر SQL يُستخدم لتعديل هيكل جدول موجود بالفعل (مثل إضافة عمود جديد)؟',
        options: ['UPDATE TABLE', 'MODIFY TABLE', 'ALTER TABLE', 'CHANGE TABLE'],
        correctIndex: 2,
        explanation: 'أمر ALTER TABLE هو أمر DDL المخصص لتعديل هيكل الجدول.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند محاولة حذف طالب من جدول Students وله سجلات مرتبطة في جدول Enrollments (بدون CASCADE)، ما الإجراء الصحيح؟',
        options: [
          'حذف الطالب مباشرة وسيحذف التسجيلات تلقائياً',
          'حذف السجلات المرتبطة به في Enrollments أولاً ثم حذفه من Students',
          'استخدام TRUNCATE على Students',
          'لا يمكن حذفه أبداً'
        ],
        correctIndex: 1,
        explanation: 'لحماية Referential Integrity، يجب حذف صفوف الابن (Enrollments) قبل حذف صف الأب (Students).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي أمر من أوامر TCL يُستخدم للتراجع عن التعديلات التي تمت داخل BEGIN TRANSACTION؟',
        options: ['COMMIT', 'ROLLBACK', 'DROP', 'CANCEL'],
        correctIndex: 1,
        explanation: 'ROLLBACK تلغي كل التعديلات التي تمت منذ BEGIN TRANSACTION، بينما COMMIT تثبّتها نهائياً.'
      },
      {
        typeLabel: 'صح أم خطأ',
        question: 'يمكن لقيد Foreign Key أن يقبل قيمة NULL ما لم يُضف للعمود قيد NOT NULL.',
        options: ['صحيح (True)', 'خطأ (False)'],
        correctIndex: 0,
        explanation: 'صحيح: المفتاح الأجنبي يقبل NULL افتراضياً (وهو ما يمثل المشاركة الاختيارية)، إلا إذا قيدته بـ NOT NULL.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما الفرق الأساسي بين قيد PRIMARY KEY وقيد UNIQUE في SQL Server؟',
        options: [
          'كلاهما يمنع NULL',
          'PRIMARY KEY يمنع NULL ويكون واحداً للجدول، بينما UNIQUE يسمح بقيمة NULL واحدة ويمكن تكراره لأكثر من عمود',
          'UNIQUE يمنع الأرقام فقط',
          'لا يوجد أي فرق بينهما'
        ],
        correctIndex: 1,
        explanation: 'PRIMARY KEY لا يقبل NULL ومسموح بواحد فقط لكل جدول، أما UNIQUE فيسمح بـ NULL واحدة ويمكن وضعه على عدة أعمدة.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي أمر يحذف هيكل الجدول بالكامل مع بياناته وقيوده من قاعدة البيانات؟',
        options: ['DELETE TABLE', 'TRUNCATE TABLE', 'DROP TABLE', 'REMOVE TABLE'],
        correctIndex: 2,
        explanation: 'DROP TABLE أمر DDL يزيل الجدول بالكامل من قاعدة البيانات.'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DDL)',
        question: 'اكتب أمر ALTER TABLE لإضافة عمود جديد باسم Phone من نوع VARCHAR(20) إلى جدول Students.',
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: 'ALTER TABLE Students ADD Phone VARCHAR(20);',
        explanation: 'في SQL Server نضيف عموداً جديداً بـ: ALTER TABLE Students ADD Phone VARCHAR(20);'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DML)',
        question: "اكتب أمر INSERT لإضافة طالب جديد إلى جدول Students بالقيم: ID=6, Name='Nour', Grade=90, Dept='IT'.",
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: "INSERT INTO Students (ID, Name, Grade, Dept) VALUES (6, 'Nour', 90, 'IT');",
        explanation: "يُقبل INSERT مع ذكر أسماء الأعمدة أو بدونها ما دامت القيم بالترتيب الصحيح."
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DML)',
        question: 'اكتب أمر UPDATE لزيادة راتب الموظف صاحب EmpID = 3 بمقدار 500 في جدول Employees.',
        schemaTable: EXAM_EMP_TABLE_VIEW,
        tablesMap: EXAM_EMP_TABLES_MAP,
        expectedSql: 'UPDATE Employees SET Salary = Salary + 500 WHERE EmpID = 3;',
        explanation: 'نستخدم SET Salary = Salary + 500 (أو القيمة النهائية 4500) مع شرط WHERE EmpID = 3.'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DML)',
        question: 'اكتب أمر DELETE لحذف كل الطلاب الذين درجتهم أقل من 70 من جدول Students.',
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: 'DELETE FROM Students WHERE Grade < 70;',
        explanation: 'أمر الحذف المشروط: DELETE FROM Students WHERE Grade < 70;'
      }
    ]
  },
  {
    title: 'امتحان 4: الامتحان النهائي الشامل (28 سؤالاً — هجين MCQ + SQL)',
    description: 'محاكاة كاملة للامتحان النهائي (21 سؤالاً نظرياً و Mapping و DDL/DML و SELECT + 7 أسئلة كتابة SQL حية بدون JOIN).',
    questions: [
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما هو الترتيب المنطقي الصحيح الذي ينفذ به SQL Server جمل الاستعلام التالية؟',
        options: [
          'SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY',
          'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
          'FROM -> SELECT -> WHERE -> GROUP BY -> ORDER BY -> HAVING',
          'WHERE -> FROM -> GROUP BY -> SELECT -> HAVING -> ORDER BY'
        ],
        correctIndex: 1,
        explanation: 'يبدأ المحرك دائماً بتحديد الجدول (FROM)، ثم فلترة الصفوف (WHERE)، ثم التجميع (GROUP BY)، ثم فلترة المجموعات (HAVING)، ثم اختيار الأعمدة (SELECT)، وأخيراً الترتيب (ORDER BY).'
      },
      {
        typeLabel: 'توقع نتيجة الكود',
        question: 'لماذا يعطي الاستعلام التالي خطأ (Error) في SQL Server؟',
        code: `SELECT EmpName, Salary * 12 AS Yearly
FROM Employees
WHERE Yearly > 50000;`,
        options: [
          'لأن الضرب ممنوع في SELECT',
          'لأن WHERE تُنفذ قبل SELECT فلا تتعرف على الاسم المستعار Yearly',
          'لأن AS اختيارية',
          'لأن الجدول غير مرتب'
        ],
        correctIndex: 1,
        explanation: 'الاسم المستعار المعرّف في SELECT لا يكون مرئياً في WHERE (الخطوة 2)، بل يظهر فقط في ORDER BY (الخطوة 6).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي معامل يُستخدم مع WHERE للبحث عن نمط نصي معين (Pattern Matching)؟',
        options: ['IN', 'BETWEEN', 'LIKE', 'IS NULL'],
        correctIndex: 2,
        explanation: 'معامل LIKE يُستخدم للبحث بالأنماط مع الرموز % و _.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي شرط يجلب الموظفين الذين الحرف الثاني في اسمهم هو E؟',
        options: [
          "WHERE EmpName LIKE 'E%'",
          "WHERE EmpName LIKE '%E'",
          "WHERE EmpName LIKE '_E%'",
          "WHERE EmpName LIKE '%E_'"
        ],
        correctIndex: 2,
        explanation: 'الشرطة السفلية _ تمثل حرفاً واحداً (الحرف الأول)، يليها E (الحرف الثاني)، ثم % لبقية الحروف.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما هي الجملة الصحيحة لفحص غياب القيمة (عدم وجود بيانات) في عمود Email؟',
        options: [
          'WHERE Email = NULL',
          'WHERE Email IS NULL',
          'WHERE Email == NULL',
          'WHERE Email NOT EXISTS'
        ],
        correctIndex: 1,
        explanation: 'نفحص القيم الفارغة دائماً باستخدام IS NULL أو IS NOT NULL.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'لإرجاع القيم المختلفة من عمود City بدون أي تكرار، نستخدم:',
        options: ['SELECT UNIQUE City', 'SELECT DIFFERENT City', 'SELECT DISTINCT City', 'SELECT SINGLE City'],
        correctIndex: 2,
        explanation: 'الكلمة المفتاحية في SQL Server هي SELECT DISTINCT.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'جدول Students به 4 صفوف، وقيم عمود Age هي (20, 22, NULL, 19). ما ناتج COUNT(*) وما ناتج COUNT(Age)؟',
        options: ['4 و 4', '4 و 3', '3 و 3', '3 و 4'],
        correctIndex: 1,
        explanation: 'COUNT(*) تحسب كل الصفوف (4)، أما COUNT(Age) فتتجاهل القيمة NULL فترجع (3).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما هي الجملة المستخدمة لفلترة المجموعات الناتجة بعد GROUP BY؟',
        options: ['WHERE', 'ORDER BY', 'HAVING', 'TOP'],
        correctIndex: 2,
        explanation: 'HAVING تفلتر المجموعات بعد GROUP BY وتقبل دوال التجميع.'
      },
      {
        typeLabel: 'توقع نتيجة الكود',
        question: 'ما الذي ينقص الاستعلام التالي ليعمل بشكل صحيح بدون Error؟',
        code: `SELECT DeptID, COUNT(*) AS EmpCount
FROM Employees
HAVING COUNT(*) > 1;`,
        options: [
          'إضافة ORDER BY DeptID',
          'إضافة GROUP BY DeptID قبل HAVING',
          'استبدال HAVING بـ WHERE',
          'إزالة AS EmpCount'
        ],
        correctIndex: 1,
        explanation: 'بما أن DeptID موجود في SELECT مع دالة تجميع COUNT(*)، يجب تجميع الصفوف باستخدام GROUP BY DeptID.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في SQL Server، أي عبارة تعيد أول صفين بالإضافة إلى أي صفوف أخرى تتساوى في قيمة الترتيب مع الصف الثاني؟',
        options: ['SELECT TOP (2) *', 'SELECT TOP (2) PERCENT *', 'SELECT TOP (2) WITH TIES *', 'SELECT LIMIT 2 *'],
        correctIndex: 2,
        explanation: 'خيار WITH TIES مع TOP و ORDER BY يجلب الصفوف المتساوية مع آخر صف في الحد المطلوب.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'نطاق الشرط WHERE Salary BETWEEN 4000 AND 6000 يشمل:',
        options: [
          'القيم الأكبر من 4000 والأصغر من 6000 فقط',
          'القيم من 4000 إلى 6000 شاملة 4000 و 6000 (Inclusive)',
          '4000 فقط دون 6000',
          'القيم خارج هذا النطاق'
        ],
        correctIndex: 1,
        explanation: 'معامل BETWEEN شامل للحدين (يعادل Salary >= 4000 AND Salary <= 6000).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'إذا أردنا منع تخزين سجل طلب (Order) يشير إلى عميل غير موجود في جدول Customers، فهذا يحقق:',
        options: ['Domain Integrity', 'Entity Integrity', 'Referential Integrity', 'Physical Independence'],
        correctIndex: 2,
        explanation: 'Referential Integrity (عبر Foreign Key) تمنع وجود سجلات يتيمة (Orphan Records).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي دالة تجميع تتجاهل القيم الفارغة (NULL) تلقائياً عند حساب المتوسط الحسابي للرواتب؟',
        options: ['COUNT(*)', 'AVG(Salary)', 'TOP(1)', 'DISTINCT'],
        correctIndex: 1,
        explanation: 'دوال التجميع على الأعمدة (AVG, SUM, MIN, MAX, COUNT(col)) تتجاهل NULL تلقائياً.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في SQL Server، الشرط WHERE Dept IN (\'CS\', \'IT\') يكافئ تماماً:',
        options: [
          "WHERE Dept = 'CS' AND Dept = 'IT'",
          "WHERE Dept = 'CS' OR Dept = 'IT'",
          "WHERE Dept BETWEEN 'CS' AND 'IT'",
          "WHERE Dept LIKE 'CS%IT'"
        ],
        correctIndex: 1,
        explanation: 'المعامل IN هو اختصار لعدة شروط مساواة مربوطة بـ OR.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'ما الترتيب الافتراضي عند كتابة ORDER BY Salary بدون تحديد ASC أو DESC؟',
        options: ['تنازلي (DESC)', 'تصاعدي (ASC)', 'عشوائي', 'يعطي خطأ Syntax Error'],
        correctIndex: 1,
        explanation: 'الترتيب الافتراضي في ORDER BY هو تصاعدي (ASC).'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تحويل علاقة Binary 1:N وكان طرف المتعدد (N-Side) اختيارياً (Optional)، كم جدولاً ينتج؟',
        options: ['جدول واحد', 'جدولان', '3 جداول', '4 جداول'],
        correctIndex: 2,
        explanation: 'N-Side Optional في 1:N ينتج 3 جداول لتقليل قيم NULL.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'عند تحويل كيان ضعيف (Weak Entity) إلى جدول، ماذا يكون نوع المفتاح الأساسي له؟',
        options: ['Partial Key فقط', 'Composite Primary Key (Owner FK + Partial Key)', 'Foreign Key فقط', 'بدون مفتاح'],
        correctIndex: 1,
        explanation: 'الكيان الضعيف يأخذ مفتاحاً مركباً من مفتاح الكيان القوي المالك + مفتاحه الجزئي.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'في معمارية Three-Schema، أي مستوى يتعامل مع الملفات والفهارس (Indexes) على القرص؟',
        options: ['External Level', 'Conceptual Level', 'Internal Level', 'Application Level'],
        correctIndex: 2,
        explanation: 'المستوى الداخلي (Internal Level) مسؤول عن التخزين الفيزيائي والفهارس.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'أي قيد يضمن عدم ترك عمود الاسم فارغاً (NULL) عند إدخال صف جديد؟',
        options: ['CHECK', 'DEFAULT', 'NOT NULL', 'FOREIGN KEY'],
        correctIndex: 2,
        explanation: 'قيد NOT NULL يمنع تخزين قيمة NULL داخل العمود.'
      },
      {
        typeLabel: 'اختيار من متعدد',
        question: 'لماذا نستخدم WHERE قبل GROUP BY بدلاً من وضع شروط الصفوف داخل HAVING؟',
        options: [
          'لأن WHERE تفلتر الصفوف مبكراً قبل التجميع فتحسّن الأداء ولا تقبل دوال التجميع',
          'لأن HAVING لا تعمل مع GROUP BY',
          'لأن WHERE تعمل بعد SELECT',
          'لا فرق بينهما في الأداء أو الترتيب'
        ],
        correctIndex: 0,
        explanation: 'WHERE تُنفذ قبل GROUP BY فتقلل الصفوف المراد تجميعها، بينما HAVING مخصصة لفلترة المجموعات ودوال التجميع.'
      },
      {
        typeLabel: 'صح أم خطأ',
        question: 'في SQL، استخدام WHERE Grade <> 80 يعطي نفس نتيجة WHERE Grade != 80 في SQL Server.',
        options: ['صحيح (True)', 'خطأ (False)'],
        correctIndex: 0,
        explanation: 'صحيح: كلا الرمزين <> و != يمثلان «لا يساوي» في SQL Server (و <> هو القياسي في ANSI SQL).'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (SELECT)',
        question: 'اعرض EmpName و Salary للموظفين الذين يزيد راتبهم عن 5000 مرتبين تنازلياً حسب Salary.',
        schemaTable: EXAM_EMP_TABLE_VIEW,
        tablesMap: EXAM_EMP_TABLES_MAP,
        expectedSql: 'SELECT EmpName, Salary FROM Employees WHERE Salary > 5000 ORDER BY Salary DESC;',
        orderMatters: true,
        explanation: 'SELECT EmpName, Salary FROM Employees WHERE Salary > 5000 ORDER BY Salary DESC;'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (BETWEEN)',
        question: 'اعرض كل الأعمدة للموظفين الذين يتراوح راتبهم بين 4500 و 6500 (شاملة الحدين).',
        schemaTable: EXAM_EMP_TABLE_VIEW,
        tablesMap: EXAM_EMP_TABLES_MAP,
        expectedSql: 'SELECT * FROM Employees WHERE Salary BETWEEN 4500 AND 6500;',
        orderMatters: false,
        explanation: 'يُقبل Salary BETWEEN 4500 AND 6500 أو Salary >= 4500 AND Salary <= 6500.'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (LIKE)',
        question: "اعرض Name فقط للطلاب الذين تبدأ أسماؤهم بحرف 'A' من جدول Students.",
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: "SELECT Name FROM Students WHERE Name LIKE 'A%';",
        orderMatters: false,
        explanation: "SELECT Name FROM Students WHERE Name LIKE 'A%';"
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DISTINCT)',
        question: 'اعرض أرقام الأقسام (DeptID) المختلفة من جدول Employees بدون تكرار.',
        schemaTable: EXAM_EMP_TABLE_VIEW,
        tablesMap: EXAM_EMP_TABLES_MAP,
        expectedSql: 'SELECT DISTINCT DeptID FROM Employees;',
        orderMatters: false,
        explanation: 'SELECT DISTINCT DeptID FROM Employees;'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (TOP)',
        question: 'اعرض أعلى موظفين اثنين راتباً (EmpName و Salary) باستخدام TOP و ORDER BY.',
        schemaTable: EXAM_EMP_TABLE_VIEW,
        tablesMap: EXAM_EMP_TABLES_MAP,
        expectedSql: 'SELECT TOP 2 EmpName, Salary FROM Employees ORDER BY Salary DESC;',
        orderMatters: true,
        explanation: 'SELECT TOP 2 EmpName, Salary FROM Employees ORDER BY Salary DESC;'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (GROUP BY + HAVING)',
        question: 'اعرض القسم (Dept) وعدد الطلاب فيه COUNT(*) فقط للأقسام التي تحتوي على أكثر من طالبين (> 2) في جدول Students.',
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: 'SELECT Dept, COUNT(*) FROM Students GROUP BY Dept HAVING COUNT(*) > 2;',
        orderMatters: false,
        explanation: 'SELECT Dept, COUNT(*) AS StudentCount FROM Students GROUP BY Dept HAVING COUNT(*) > 2;'
      },
      {
        kind: 'sql',
        typeLabel: 'كتابة SQL (DML)',
        question: 'اكتب أمر UPDATE لتعديل درجة الطالب صاحب ID = 3 لتصبح 88 في جدول Students.',
        schemaTable: EXAM_STU_TABLE_VIEW,
        tablesMap: EXAM_STU_TABLES_MAP,
        expectedSql: 'UPDATE Students SET Grade = 88 WHERE ID = 3;',
        explanation: 'UPDATE Students SET Grade = 88 WHERE ID = 3;'
      }
    ]
  }
];

const SECTION_META = {
  all: { label: 'الكل', dotColor: '#0f766e' },
  theory: { label: 'النظري و ERD', dotColor: '#1d4ed8' },
  mapping: { label: 'Mapping', dotColor: '#047857' },
  sql: { label: 'DDL & DML', dotColor: '#d97706' },
  select: { label: 'SELECT', dotColor: '#7c3aed' },
  flashcards: { label: 'البطاقات', dotColor: '#0f766e' },
  sqllab: { label: 'تطبيق SQL', dotColor: '#4338ca' },
  glossary: { label: 'المصطلحات', dotColor: '#e11d48' },
  quiz: { label: 'كويز تدريبي', dotColor: '#0f766e' },
  exams: { label: 'الامتحانات', dotColor: '#4338ca' }
};

const state = {
  activeTab: 'all',
  activeLabIndex: 0,
  activeGlossaryFilter: 'الكل',
  selectedExamIndex: 0,
  currentExam: null,
  currentQuestionIndex: 0,
  userAnswers: {},
  timerInterval: null,
  secondsLeft: 0
};

function getSafeArray(name) {
  return typeof window[name] !== 'undefined' && Array.isArray(window[name]) ? window[name] : [];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateStats() {
  const totalTopics =
    getSafeArray('THEORY_DATA').length +
    getSafeArray('MAPPING_DATA').length +
    getSafeArray('SQL_DATA').length +
    getSafeArray('SELECT_DATA').length;
  const elTopics = document.getElementById('statTopics');
  const elTerms = document.getElementById('statTerms');
  const elTraps = document.getElementById('statTraps');
  const elExams = document.getElementById('statExams');
  if (elTopics) elTopics.textContent = totalTopics;
  if (elTerms) elTerms.textContent = getSafeArray('GLOSSARY_DATA').length;
  if (elTraps) elTraps.textContent = getSafeArray('EXAM_TRAPS_DATA').length;
  if (elExams) elExams.textContent = getSafeArray('EXAMS_DATA').length + getSafeArray('PRACTICAL_LABS').length;
}

function closeDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const menuBtn = document.getElementById('menuToggleBtn');
  const backdrop = document.getElementById('drawerBackdrop');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  backdrop.classList.add('hidden');
}

function openDrawer() {
  closeSearchPanel();
  const drawer = document.getElementById('mobileDrawer');
  const menuBtn = document.getElementById('menuToggleBtn');
  const backdrop = document.getElementById('drawerBackdrop');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  menuBtn.classList.add('open');
  menuBtn.setAttribute('aria-expanded', 'true');
  backdrop.classList.remove('hidden');
}

function closeSearchPanel() {
  const panel = document.getElementById('searchPanel');
  const btn = document.getElementById('searchToggleBtn');
  panel.classList.remove('open');
  btn.classList.remove('active');
  btn.setAttribute('aria-expanded', 'false');
}

function initHeaderControls() {
  const menuBtn = document.getElementById('menuToggleBtn');
  const searchBtn = document.getElementById('searchToggleBtn');
  const backdrop = document.getElementById('drawerBackdrop');
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('globalSearch');

  menuBtn.addEventListener('click', () => {
    const isOpen = document.getElementById('mobileDrawer').classList.contains('open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  searchBtn.addEventListener('click', () => {
    const isOpen = searchPanel.classList.contains('open');
    if (isOpen) {
      closeSearchPanel();
    } else {
      closeDrawer();
      searchPanel.classList.add('open');
      searchBtn.classList.add('active');
      searchBtn.setAttribute('aria-expanded', 'true');
      setTimeout(() => searchInput.focus(), 60);
    }
  });

  backdrop.addEventListener('click', closeDrawer);
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeDrawer();
  });
}

function renderTableHtml(tableObj, isLtr = false) {
  if (!tableObj || !tableObj.headers || !tableObj.rows) return '';
  const ltrClass = isLtr ? ' ltr-table' : '';
  const headersHtml = tableObj.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
  const rowsHtml = tableObj.rows.map(row => {
    const rowClass = row.status ? ` class="row-${row.status}"` : '';
    const cells = Array.isArray(row) ? row : row.cells;
    const cellsHtml = cells.map(cell => {
      if (cell && typeof cell === 'object' && cell.old !== undefined) {
        return `<td><span class="old-val">${escapeHtml(cell.old)}</span> &rarr; <span class="new-val">${escapeHtml(cell.new)}</span></td>`;
      }
      return `<td>${escapeHtml(cell)}</td>`;
    }).join('');
    return `<tr${rowClass}>${cellsHtml}</tr>`;
  }).join('');

  const titleHtml = tableObj.title ? `<div class="table-label">${escapeHtml(tableObj.title)}</div>` : '';
  return `
    ${titleHtml}
    <div class="table-scroll">
      <table class="data-table${ltrClass}">
        <thead><tr>${headersHtml}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

function renderCodeBlock(code, label = 'T-SQL') {
  if (!code) return '';
  return `
    <div class="code-wrapper">
      <div class="code-header">
        <span>${escapeHtml(label)}</span>
        <button type="button" class="copy-btn" data-copy="${encodeURIComponent(code)}">نسخ الكود</button>
      </div>
      <pre><code>${escapeHtml(code)}</code></pre>
    </div>
  `;
}

function buildTopicCard(item, index = 0) {
  const numStr = String(index + 1).padStart(2, '0');
  const badgeHtml = item.badge ? `<span class="topic-pill">${escapeHtml(item.badge)}</span>` : '';
  const summaryHtml = item.summary
    ? `<div class="summary-box"><div class="summary-box-title">الفكرة باختصار:</div><p class="card-summary">${escapeHtml(item.summary)}</p></div>`
    : '';
  const pointsHtml = item.points && item.points.length
    ? `<ul class="points-list">${item.points.map(p => `<li>${p}</li>`).join('')}</ul>`
    : '';
  const svgHtml = item.svg ? `<div class="svg-box" dir="ltr">${item.svg}</div>` : '';
  const comparisonHtml = item.comparisonTable ? renderTableHtml(item.comparisonTable, false) : '';
  const codeHtml = item.sqlCode ? renderCodeBlock(item.sqlCode, item.codeLabel || 'T-SQL') : '';

  let beforeAfterHtml = '';
  if (item.beforeAfter) {
    beforeAfterHtml = `
      <div class="before-after-grid">
        <div class="ba-panel">${renderTableHtml(item.beforeAfter.before, true)}</div>
        <div class="ba-panel">${renderTableHtml(item.beforeAfter.after, true)}</div>
      </div>
    `;
  }

  const resultHtml = item.resultTable ? renderTableHtml(item.resultTable, true) : '';
  const noteHtml = item.note ? `<div class="note-box">${item.note}</div>` : '';

  return `
    <article class="neo-card" id="${escapeHtml(item.id || '')}">
      <div class="neo-card-head">
        <div class="neo-head-right">
          <span class="num-badge">${numStr}</span>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="star-btn" data-bm-type="topics" data-bm-id="${escapeHtml(item.id || item.title)}" title="حفظ في المحفوظات" aria-label="حفظ الدرس">☆</button>
          ${badgeHtml}
        </div>
      </div>
      <div class="neo-card-body">
        ${summaryHtml}
        ${pointsHtml}
        ${svgHtml}
        ${comparisonHtml}
        ${codeHtml}
        ${beforeAfterHtml}
        ${resultHtml}
        ${noteHtml}
      </div>
    </article>
  `;
}

function buildGlossaryCard(term) {
  return `
    <article class="glossary-card">
      <div class="glossary-head">
        <span class="glossary-en">${escapeHtml(term.en)}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="star-btn" data-bm-type="terms" data-bm-id="${escapeHtml(term.en)}" title="حفظ المصطلح" aria-label="حفظ المصطلح">☆</button>
          <span class="topic-pill">${escapeHtml(term.category)}</span>
        </div>
      </div>
      <div class="glossary-body">
        <div class="glossary-ar">${escapeHtml(term.ar)}</div>
        <p class="glossary-meaning">${escapeHtml(term.meaning)}</p>
        <div class="exam-how-box">
          <strong>كيف يأتي في السؤال:</strong> ${escapeHtml(term.examTip)}
        </div>
      </div>
    </article>
  `;
}

function buildTrapCard(trap, index = 0) {
  const numStr = String(index + 1).padStart(2, '0');
  const codeHtml = trap.code ? renderCodeBlock(trap.code, 'SQL Example') : '';
  return `
    <article class="neo-card">
      <div class="neo-card-head">
        <div class="neo-head-right">
          <span class="num-badge">${numStr}</span>
          <h3 class="card-title">${escapeHtml(trap.title)}</h3>
        </div>
        <span class="topic-pill">${escapeHtml(trap.badge || 'فكرة امتحان')}</span>
      </div>
      <div class="neo-card-body">
        <p class="card-summary">${escapeHtml(trap.concept)}</p>
        <div class="trap-question-box">
          <strong>صيغة السؤال المتوقعة:</strong> ${escapeHtml(trap.howAsked)}
        </div>
        ${codeHtml}
        <div class="trap-answer-box">
          <strong>المفتاح للحل الصحيح:</strong> ${escapeHtml(trap.answerKey)}
        </div>
      </div>
    </article>
  `;
}

function renderAllSections() {
  const mapping = [
    { dataName: 'THEORY_DATA', containerId: 'theoryContainer' },
    { dataName: 'MAPPING_DATA', containerId: 'mappingContainer' },
    { dataName: 'SQL_DATA', containerId: 'sqlContainer' },
    { dataName: 'SELECT_DATA', containerId: 'selectContainer' }
  ];

  mapping.forEach(({ dataName, containerId }) => {
    const data = getSafeArray(dataName);
    const el = document.getElementById(containerId);
    if (!data.length) {
      el.innerHTML = `<div class="neo-card"><div class="neo-card-body"><p class="card-summary">جاري تحميل المحتوى...</p></div></div>`;
      return;
    }
    el.innerHTML = data.map((item, idx) => buildTopicCard(item, idx)).join('');
  });
}

function renderGlossaryAndTraps() {
  const terms = getSafeArray('GLOSSARY_DATA');
  const filtersEl = document.getElementById('glossaryFilters');
  const containerEl = document.getElementById('glossaryContainer');

  if (!terms.length) {
    containerEl.innerHTML = `<div class="neo-card"><div class="neo-card-body"><p class="card-summary">جاري تحميل المصطلحات...</p></div></div>`;
  } else {
    const categories = ['الكل', ...Array.from(new Set(terms.map(t => t.category)))];
    filtersEl.innerHTML = categories.map(cat => `
      <button type="button" class="pill-btn ${cat === state.activeGlossaryFilter ? 'active' : ''}" data-gcat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `).join('');

    filtersEl.querySelectorAll('.pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeGlossaryFilter = btn.dataset.gcat;
        renderGlossaryAndTraps();
      });
    });

    const filtered = state.activeGlossaryFilter === 'الكل'
      ? terms
      : terms.filter(t => t.category === state.activeGlossaryFilter);

    containerEl.innerHTML = filtered.map(buildGlossaryCard).join('');
  }

  const traps = getSafeArray('EXAM_TRAPS_DATA');
  const trapsEl = document.getElementById('trapsContainer');
  if (!traps.length) {
    trapsEl.innerHTML = `<div class="neo-card"><div class="neo-card-body"><p class="card-summary">جاري تحميل التوقعات...</p></div></div>`;
  } else {
    trapsEl.innerHTML = traps.map((t, idx) => buildTrapCard(t, idx)).join('');
  }
}

function initTabs() {
  document.querySelectorAll('.nav-tab, .drawer-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      switchTab(targetTab);
      closeDrawer();
      const targetEl = document.getElementById(`tab-${targetTab}`);
      if (targetEl && window.innerWidth <= 900) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('.sub-tab').forEach(st => {
    st.addEventListener('click', () => {
      const group = st.closest('.sub-tabs').dataset.group;
      document.querySelectorAll(`.sub-tabs[data-group="${group}"] .sub-tab`).forEach(b => b.classList.remove('active'));
      st.classList.add('active');
      document.querySelectorAll(`.sub-panel[data-group="${group}"]`).forEach(p => p.classList.remove('active'));
      document.getElementById(`subtab-${st.dataset.subtab}`).classList.add('active');
    });
  });
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.getElementById('searchResultsSection').classList.add('hidden');
  document.getElementById('heroCard').classList.remove('hidden');

  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName);
  });
  document.querySelectorAll('.drawer-item').forEach(d => {
    d.classList.toggle('active', d.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });

  const meta = SECTION_META[tabName];
  if (meta) {
    document.getElementById('activeSectionDot').style.backgroundColor = meta.dotColor;
    document.getElementById('menuToggleLabel').textContent = meta.label;
  }
  if (window.DB_SYNC_STARS) window.DB_SYNC_STARS();
}

function initSearch() {
  const input = document.getElementById('globalSearch');
  const clearBtn = document.getElementById('clearSearch');
  const closeBtn = document.getElementById('closeSearchBtn');

  const runSearch = () => {
    const q = input.value.trim().toLowerCase();
    clearBtn.classList.toggle('hidden', !q);
    if (!q) {
      document.getElementById('searchResultsSection').classList.add('hidden');
      document.getElementById('heroCard').classList.remove('hidden');
      document.getElementById(`tab-${state.activeTab}`).classList.add('active');
      return;
    }

    const sources = [
      { label: 'النظري والـ ERD', data: getSafeArray('THEORY_DATA') },
      { label: 'الـ Mapping', data: getSafeArray('MAPPING_DATA') },
      { label: 'الـ SQL', data: getSafeArray('SQL_DATA') },
      { label: 'استعلامات SELECT', data: getSafeArray('SELECT_DATA') }
    ];

    const matches = [];
    sources.forEach(src => {
      src.data.forEach((item, idx) => {
        const titleLower = (item.title || '').toLowerCase();
        const keywordsLower = (item.keywords || []).join(' ').toLowerCase();
        const bodyLower = [
          item.summary || '',
          (item.points || []).join(' '),
          item.sqlCode || '',
          item.note || ''
        ].join(' ').toLowerCase();

        let score = 0;
        if (titleLower.includes(q)) score += 100;
        if (keywordsLower.includes(q)) score += 60;
        if (bodyLower.includes(q)) score += 20;

        if (score > 0) {
          matches.push({ html: buildTopicCard(Object.assign({}, item, { badge: src.label }), idx), score });
        }
      });
    });

    getSafeArray('GLOSSARY_DATA').forEach(term => {
      const enLower = (term.en || '').toLowerCase();
      const arLower = (term.ar || '').toLowerCase();
      const restLower = `${term.meaning || ''} ${term.examTip || ''}`.toLowerCase();
      let score = 0;
      if (enLower.includes(q) || arLower.includes(q)) score += 110;
      if (restLower.includes(q)) score += 25;
      if (score > 0) {
        matches.push({ html: buildGlossaryCard(term), score });
      }
    });

    getSafeArray('EXAM_TRAPS_DATA').forEach((trap, idx) => {
      const textLower = `${trap.title} ${trap.concept} ${trap.howAsked} ${trap.answerKey} ${trap.code || ''}`.toLowerCase();
      if (textLower.includes(q)) {
        const score = trap.title.toLowerCase().includes(q) ? 95 : 30;
        matches.push({ html: buildTrapCard(trap, idx), score });
      }
    });

    matches.sort((a, b) => b.score - a.score);

    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('heroCard').classList.add('hidden');
    const resultsSection = document.getElementById('searchResultsSection');
    resultsSection.classList.remove('hidden');
    document.getElementById('searchCount').textContent = matches.length;

    const grid = document.getElementById('searchResultsGrid');
    if (!matches.length) {
      grid.innerHTML = `<div class="neo-card"><div class="neo-card-body"><p class="card-summary">مفيش نتائج مطابقة لكلمة "${escapeHtml(input.value)}".</p></div></div>`;
      return;
    }

    grid.innerHTML = matches.map(m => m.html).join('');
  };

  input.addEventListener('input', runSearch);
  clearBtn.addEventListener('click', () => {
    input.value = '';
    runSearch();
    input.focus();
  });
  closeBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.classList.add('hidden');
    closeSearchPanel();
    switchTab(state.activeTab);
  });
}

/* ---------- Unified Interactive Multi-Table SQL Evaluator for Practical Labs ---------- */
function getSandboxForLabTask(lab, taskIdx) {
  const engine = window.DBSqlEngine;
  const baseMap = engine.buildTablesMapFromLab(lab);
  const task = lab.tasks[taskIdx];
  if (!task || !task.answerSql) return baseMap;

  if (/^\s*(UPDATE|DELETE)\b/i.test(task.answerSql)) {
    try {
      const probe = engine.executeScript(task.answerSql, baseMap);
      const anyZero = probe.results.some(r => (r.cmd === 'UPDATE' || r.cmd === 'DELETE') && r.affectedRows === 0);
      if (anyZero) {
        let seededDb = engine.cloneTablesMap(baseMap);
        for (let k = 0; k < taskIdx; k++) {
          const prev = lab.tasks[k];
          if (prev && /^\s*INSERT\b/i.test(prev.answerSql)) {
            seededDb = engine.executeScript(prev.answerSql, seededDb).db;
          }
        }
        return seededDb;
      }
    } catch {
      return baseMap;
    }
  }
  return baseMap;
}

const labDrafts = {};
const labFeedback = {};
const labLiveTables = {};
const labShowSol = {};

function renderLabs() {
  const labs = getSafeArray('PRACTICAL_LABS');
  const selector = document.getElementById('labsSelector');
  const container = document.getElementById('labsContainer');

  if (!labs.length) {
    container.innerHTML = `<div class="neo-card"><div class="neo-card-body"><p class="card-summary">جاري تحميل التدريبات العملية...</p></div></div>`;
    return;
  }

  selector.innerHTML = labs.map((lab, idx) => `
    <button type="button" class="pill-btn ${idx === state.activeLabIndex ? 'active' : ''}" data-lab-idx="${idx}">
      ${escapeHtml(lab.title)}
    </button>
  `).join('');

  selector.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeLabIndex = Number(btn.dataset.labIdx);
      renderLabs();
    });
  });

  const lab = labs[state.activeLabIndex];
  const tablesHtml = (lab.tables || []).map(t => renderTableHtml(t, true)).join('');
  const setupSqlHtml = lab.setupSql ? renderCodeBlock(lab.setupSql, 'Schema Setup (T-SQL)') : '';

  const tasksHtml = (lab.tasks || []).map((task, i) => {
    const key = `lab-${state.activeLabIndex}-t-${i}`;
    const draft = labDrafts[key] || '';
    const fb = labFeedback[key];
    const live = labLiveTables[key];
    const solOpen = Boolean(labShowSol[key]);

    return `
      <div class="lab-task-item">
        <div class="lab-task-header">
          <strong>${i + 1}. ${escapeHtml(task.question)}</strong>
        </div>
        <textarea dir="ltr" class="sql-editor" id="ed-${key}" spellcheck="false" placeholder="Write your SQL query here...">${escapeHtml(draft)}</textarea>
        <div class="sql-lab-actions">
          <button type="button" class="btn-primary" data-run-lab="${i}">تشغيل وتحقق ▶</button>
          <button type="button" class="btn-secondary" data-sol-lab="${i}">${solOpen ? 'إخفاء الحل' : '👁️ إظهار الحل'}</button>
        </div>
        ${fb ? `<div class="sql-fb ${fb.ok ? 'ok' : 'err'}">${fb.ok ? '✓ ' : '✕ '}${escapeHtml(fb.msg)}</div>` : ''}
        ${live ? `<div class="sql-live-result">${renderTableHtml({ title: live.title || 'ناتج استعلامك (Live Output):', headers: live.headers, rows: live.rows.map(r => r.map(v => (v === null ? 'NULL' : String(v)))) }, true)}</div>` : ''}
        ${solOpen ? `<div style="margin-top:10px;">${renderCodeBlock(task.answerSql, 'الحل النموذجي')}${task.note ? `<div class="note-box">${escapeHtml(task.note)}</div>` : ''}</div>` : ''}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <article class="neo-card">
      <div class="neo-card-head">
        <div class="neo-head-right">
          <span class="num-badge">0${state.activeLabIndex + 1}</span>
          <h3 class="card-title">${escapeHtml(lab.title)}</h3>
        </div>
        <span class="topic-pill">${escapeHtml(lab.dbName || 'SQL Server')}</span>
      </div>
      <div class="neo-card-body">
        <p class="card-summary">${escapeHtml(lab.description || '')}</p>
        ${tablesHtml}
        ${setupSqlHtml}
        <div class="tasks-wrapper">${tasksHtml}</div>
      </div>
    </article>
  `;

  (lab.tasks || []).forEach((_, i) => {
    const key = `lab-${state.activeLabIndex}-t-${i}`;
    const ed = document.getElementById(`ed-${key}`);
    if (ed) ed.addEventListener('input', () => { labDrafts[key] = ed.value; });
  });

  container.querySelectorAll('[data-run-lab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.runLab);
      const task = lab.tasks[i];
      const key = `lab-${state.activeLabIndex}-t-${i}`;
      const ed = document.getElementById(`ed-${key}`);
      const userSql = ed ? ed.value : '';
      labDrafts[key] = userSql;

      const sandboxMap = getSandboxForLabTask(lab, i);
      const res = window.DBSqlEngine.gradeSubmission({
        userSql,
        expectedSql: task.answerSql,
        tablesMap: sandboxMap
      });

      labFeedback[key] = { ok: res.ok, msg: res.msg };
      if (res.liveTable) {
        labLiveTables[key] = res.liveTable;
      } else {
        delete labLiveTables[key];
      }
      renderLabs();
    });
  });

  container.querySelectorAll('[data-sol-lab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.solLab);
      const key = `lab-${state.activeLabIndex}-t-${i}`;
      labShowSol[key] = !labShowSol[key];
      renderLabs();
    });
  });
}

function initExams() {
  const exams = getSafeArray('EXAMS_DATA');
  const listGrid = document.getElementById('examListGrid');
  const timerCheck = document.getElementById('enableTimerCheckbox');
  const timerSelect = document.getElementById('timerDurationSelect');

  timerCheck.addEventListener('change', () => {
    timerSelect.disabled = !timerCheck.checked;
  });

  if (!exams.length) {
    listGrid.innerHTML = `<p class="card-summary">جاري تحميل الامتحانات...</p>`;
    return;
  }

  const renderExamOptions = () => {
    listGrid.innerHTML = exams.map((ex, idx) => `
      <button type="button" class="exam-option-card ${idx === state.selectedExamIndex ? 'selected' : ''}" data-ex-idx="${idx}">
        <h4>${escapeHtml(ex.title)}</h4>
        <p>${escapeHtml(ex.description)}</p>
        <p><strong>${ex.questions.length} سؤال</strong></p>
      </button>
    `).join('');

    listGrid.querySelectorAll('.exam-option-card').forEach(card => {
      card.addEventListener('click', () => {
        state.selectedExamIndex = Number(card.dataset.exIdx);
        renderExamOptions();
      });
    });
  };

  renderExamOptions();

  document.getElementById('startExamBtn').addEventListener('click', startExam);
  document.getElementById('prevQuestionBtn').addEventListener('click', () => navigateQuestion(-1));
  document.getElementById('nextQuestionBtn').addEventListener('click', () => navigateQuestion(1));
  document.getElementById('submitExamBtn').addEventListener('click', finishExam);
  document.getElementById('quitExamBtn').addEventListener('click', resetExamToSetup);
}

function startExam() {
  const exams = getSafeArray('EXAMS_DATA');
  const exam = exams[state.selectedExamIndex];
  if (!exam) return;

  state.currentExam = exam;
  state.currentQuestionIndex = 0;
  state.userAnswers = {};

  document.getElementById('examSetupView').classList.add('hidden');
  document.getElementById('examResultView').classList.add('hidden');
  document.getElementById('examActiveView').classList.remove('hidden');
  document.getElementById('examTitleDisplay').textContent = exam.title;

  const timerCheck = document.getElementById('enableTimerCheckbox');
  const timerDisplay = document.getElementById('examTimerDisplay');
  clearInterval(state.timerInterval);

  if (timerCheck.checked) {
    state.secondsLeft = Number(document.getElementById('timerDurationSelect').value) * 60;
    timerDisplay.classList.remove('hidden');
    updateTimerText();
    state.timerInterval = setInterval(() => {
      state.secondsLeft -= 1;
      updateTimerText();
      if (state.secondsLeft <= 0) {
        clearInterval(state.timerInterval);
        finishExam();
      }
    }, 1000);
  } else {
    timerDisplay.classList.add('hidden');
  }

  renderCurrentQuestion();
}

function updateTimerText() {
  const m = String(Math.floor(state.secondsLeft / 60)).padStart(2, '0');
  const s = String(state.secondsLeft % 60).padStart(2, '0');
  document.getElementById('examTimerDisplay').textContent = `${m}:${s}`;
}

function renderCurrentQuestion() {
  const exam = state.currentExam;
  const idx = state.currentQuestionIndex;
  const q = exam.questions[idx];
  const total = exam.questions.length;

  document.getElementById('examProgressText').textContent = `سؤال ${idx + 1} من ${total}`;
  document.getElementById('examProgressBar').style.width = `${((idx + 1) / total) * 100}%`;

  const codeHtml = q.code ? renderCodeBlock(q.code, 'SQL') : '';
  const selectedAns = state.userAnswers[idx];
  const qKey = `${exam.title || 'exam'}::${idx}`;

  let bodyHtml = '';
  if (q.kind === 'sql') {
    const schemaHtml = q.schemaTable ? renderTableHtml(q.schemaTable, true) : '';
    const sqlVal = typeof selectedAns === 'string' ? selectedAns : '';
    bodyHtml = `
      ${schemaHtml}
      <textarea dir="ltr" id="examSqlEditor" class="sql-editor" spellcheck="false" placeholder="Write your SQL query here...">${escapeHtml(sqlVal)}</textarea>
      <div class="sql-lab-actions">
        <button type="button" id="examRunSqlBtn" class="btn-secondary">تشغيل ومعاينة الناتج ▶</button>
      </div>
      <div id="examSqlPreviewOut" class="sql-live-result"></div>
    `;
  } else {
    const optionsHtml = q.options.map((opt, optIdx) => `
      <button type="button" class="option-btn ${selectedAns === optIdx ? 'selected' : ''}" data-opt-idx="${optIdx}">
        ${escapeHtml(opt)}
      </button>
    `).join('');
    bodyHtml = `${codeHtml}<div class="options-list">${optionsHtml}</div>`;
  }

  document.getElementById('questionCard').innerHTML = `
    <div class="neo-card-head">
      <div class="neo-head-right">
        <span class="num-badge">${String(idx + 1).padStart(2, '0')}</span>
        <h3 class="card-title">${escapeHtml(q.question)}</h3>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <button type="button" class="star-btn" data-bm-type="questions" data-bm-id="${escapeHtml(qKey)}" title="حفظ السؤال في المحفوظات" aria-label="حفظ السؤال">☆</button>
        <span class="topic-pill">${escapeHtml(q.typeLabel || 'اختيار من متعدد')}</span>
      </div>
    </div>
    <div class="neo-card-body">
      ${bodyHtml}
    </div>
  `;
  if (window.DB_SYNC_STARS) window.DB_SYNC_STARS();

  if (q.kind === 'sql') {
    const ed = document.getElementById('examSqlEditor');
    const runBtn = document.getElementById('examRunSqlBtn');
    const outBox = document.getElementById('examSqlPreviewOut');
    if (ed) {
      ed.addEventListener('input', () => { state.userAnswers[idx] = ed.value; });
    }
    if (runBtn && ed && outBox) {
      runBtn.addEventListener('click', () => {
        const raw = ed.value;
        state.userAnswers[idx] = raw;
        try {
          const exec = window.DBSqlEngine.executeScript(raw, q.tablesMap);
          const last = exec.last;
          if (last && last.headers) {
            outBox.innerHTML = renderTableHtml({
              title: last.kind === 'select' ? `ناتج استعلامك (${last.rows.length} صفوف):` : `جدول ${last.table} بعد التنفيذ:`,
              headers: last.headers,
              rows: last.rows.map(r => r.map(v => (v === null ? 'NULL' : String(v))))
            }, true);
          } else {
            outBox.innerHTML = `<div class="sql-fb ok">✓ تم تنفيذ الأمر بنجاح بدون أخطاء صيغة.</div>`;
          }
        } catch (err) {
          outBox.innerHTML = `<div class="sql-fb err">✕ ${escapeHtml(err.message || 'خطأ في صيغة SQL.')}</div>`;
        }
      });
    }
  } else {
    document.querySelectorAll('#questionCard .option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.userAnswers[idx] = Number(btn.dataset.optIdx);
        renderCurrentQuestion();
      });
    });
  }

  document.getElementById('prevQuestionBtn').disabled = idx === 0;
  document.getElementById('nextQuestionBtn').classList.toggle('hidden', idx === total - 1);
  document.getElementById('submitExamBtn').classList.toggle('hidden', idx !== total - 1);
}

function navigateQuestion(delta) {
  const next = state.currentQuestionIndex + delta;
  if (next >= 0 && next < state.currentExam.questions.length) {
    state.currentQuestionIndex = next;
    renderCurrentQuestion();
  }
}

function finishExam() {
  clearInterval(state.timerInterval);
  const exam = state.currentExam;
  let score = 0;

  const reviewHtml = exam.questions.map((q, idx) => {
    let isCorrect = false;
    let detailsHtml = '';

    if (q.kind === 'sql') {
      const userSql = typeof state.userAnswers[idx] === 'string' ? state.userAnswers[idx] : '';
      const graded = window.DBSqlEngine.gradeSubmission({
        userSql,
        expectedSql: q.expectedSql,
        tablesMap: q.tablesMap,
        orderMatters: q.orderMatters
      });
      isCorrect = graded.ok;
      if (isCorrect) score += 1;

      detailsHtml = `
        <p><strong>إجابتك:</strong></p>
        ${userSql.trim() ? renderCodeBlock(userSql.trim(), 'Your SQL') : '<p style="color:var(--danger);font-weight:700;">لم يتم كتابة استعلام</p>'}
        <div class="sql-fb ${isCorrect ? 'ok' : 'err'}" style="margin-bottom:10px;">${isCorrect ? '✓ ' : '✕ '}${escapeHtml(graded.msg)}</div>
        ${!isCorrect ? `<p><strong>الحل النموذجي:</strong></p>${renderCodeBlock(q.expectedSql, 'Expected SQL')}` : ''}
        ${q.explanation ? `<div class="note-box">${escapeHtml(q.explanation)}</div>` : ''}
      `;
    } else {
      const userIdx = state.userAnswers[idx];
      isCorrect = userIdx === q.correctIndex;
      if (isCorrect) score += 1;

      const userText = userIdx !== undefined ? q.options[userIdx] : 'لم يتم الإجابة';
      const correctText = q.options[q.correctIndex];
      detailsHtml = `
        ${q.code ? renderCodeBlock(q.code, 'SQL') : ''}
        <p>إجابتك: <strong>${escapeHtml(userText)}</strong></p>
        ${!isCorrect ? `<p>الإجابة الصحيحة: <strong>${escapeHtml(correctText)}</strong></p>` : ''}
        ${q.explanation ? `<div class="note-box">${escapeHtml(q.explanation)}</div>` : ''}
      `;
    }

    return `
      <article class="neo-card ${isCorrect ? 'review-correct' : 'review-wrong'}">
        <div class="neo-card-head">
          <div class="neo-head-right">
            <span class="num-badge">${String(idx + 1).padStart(2, '0')}</span>
            <h3 class="card-title">${escapeHtml(q.question)}</h3>
          </div>
          <span class="topic-pill">${isCorrect ? 'إجابة صحيحة' : 'إجابة خاطئة'}</span>
        </div>
        <div class="neo-card-body">
          ${detailsHtml}
        </div>
      </article>
    `;
  }).join('');

  const percent = Math.round((score / exam.questions.length) * 100);
  document.getElementById('examActiveView').classList.add('hidden');
  const resultView = document.getElementById('examResultView');
  resultView.classList.remove('hidden');

  resultView.innerHTML = `
    <div class="result-summary">
      <h3>نتيجة ${escapeHtml(exam.title)}</h3>
      <div class="score-circle">${score} / ${exam.questions.length} (${percent}%)</div>
      <button type="button" id="retakeExamBtn" class="btn-primary">العودة لقائمة الامتحانات</button>
    </div>
    <div class="cards-stack">${reviewHtml}</div>
  `;

  document.getElementById('retakeExamBtn').addEventListener('click', resetExamToSetup);
}

function resetExamToSetup() {
  clearInterval(state.timerInterval);
  document.getElementById('examActiveView').classList.add('hidden');
  document.getElementById('examResultView').classList.add('hidden');
  document.getElementById('examSetupView').classList.remove('hidden');
}

document.addEventListener('click', e => {
  if (e.target.classList.contains('copy-btn')) {
    const text = decodeURIComponent(e.target.dataset.copy);
    navigator.clipboard.writeText(text).then(() => {
      const old = e.target.textContent;
      e.target.textContent = 'تم النسخ';
      setTimeout(() => { e.target.textContent = old; }, 1200);
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  updateStats();
  renderAllSections();
  renderGlossaryAndTraps();
  initHeaderControls();
  initTabs();
  initSearch();
  renderLabs();
  initExams();
  switchTab('theory');
});
