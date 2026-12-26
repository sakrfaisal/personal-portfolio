/* Portfolio content dictionary, case study data, and instant pre-vendor i18n helper. */
(function () {
  "use strict";

  var I18N = {
    en: {
      skipContent: "Skip to content",
      navWork: "Work",
      navDir: "Direction",
      navJourney: "Journey",
      navServices: "Services",
      navContact: "Contact",
      menuBtn: "Menu",
      availText: "Available for freelance & collaborations",
      heroCtaWork: "Explore work ↓",
      heroCtaContact: "Get in touch",
      metaPlace: "Karabük, Türkiye",
      metaField: "Arabic-first software",
      metaStudy: "iOS · macOS · Web",
      rolePre: "I build",
      scroll: "Scroll",
      heroSide: "Independent builder shipping native iOS, macOS, and web tools — designed from scratch so Arabic text, layouts, and workflows work the way they should.",
      maniTag: "01 — The point",
      workTitle: "Selected\nwork",
      workCount: "06 shipped — scroll",
      caseBtn: "Case study +",
      releaseLabel: "Release v1.4.8",
      downloadLabel: "Download v1.1.0",
      musaidiName: "Musaidi",
      musaidiSub: "Your Arabic assistant",
      musaidiStatus: "Flagship · iPhone · v1.4.8 · Released",
      musaidiDesc: "Speak Arabic the way you speak to a friend. It comes back as notes, tasks, and reminders — filed, sorted, done.",
      bidiName: "BidiFix",
      bidifixSub: "Direction, repaired",
      bidiStatus: "macOS menu bar · v1.1.0 · Downloadable",
      bidiDesc: "Arabic meets English and the sentence falls apart. One click in the menu bar puts every word back where it belongs.",
      parcelName: "ParcelPair",
      parcelSub: "One PDF. Two clean prints.",
      parcelStatus: "Web app · PWA · Live now",
      parcelDesc: "Browser-local vector PDF splitter and cropper for 4×6 thermal shipping labels and packing slips. Zero uploads, crisp barcodes, batch queue.",
      ankiName: "Anki Toolbox",
      ankiSub: "Local-first .apkg workbench",
      ankiStatus: "Web workbench · Live now",
      ankiDesc: "Edit, inspect, convert, and diff modern and legacy Anki .apkg decks privately in your browser — without touching review history or FSRS scheduling.",
      afaqName: "Afaq Studio",
      afaqSub: "Arabic-first handmade invitations showcase",
      afaqStatus: "Client site · Live now",
      afaqDesc: "Bespoke RTL showcase website for an Arabic handmade digital-invitations studio — sealed-envelope intro, interactive card deck, and direct WhatsApp ordering.",
      turkName: "Turkish Study Notebook",
      turkSub: "Turkish, explained in Arabic",
      turkStatus: "Web app · Live now",
      turkDesc: "Learning Turkish, explained in Arabic — because translating twice is no way to learn. A 44-lesson companion is in development.",
      openLive: "Open live",
      turkStack: "Web · Arabic-first UX · Education",
      bidiTag: "03 — The signature",
      bidiTitle: "Direction is\nnot a detail.",
      bidiSub: "One live demo, on purpose: these sentences mix Arabic and English the way real messages do — and start broken. Pick an example, type your own, watch the words move back into place, and copy the Unicode-fixed result.",
      bidiDemoTag: "Live demo — mixed-direction text",
      presetMsg: "Message",
      presetApp: "App UI",
      presetProp: "Proposal",
      bidiInputLabel: "Try your own mixed Arabic and English sentence",
      bidiPlaceholder: "Try your own mixed Arabic & English sentence...",
      bidiApply: "Test sentence",
      bidiCopy: "Copy fixed text",
      bidiCopied: "Copied Unicode ✓",
      bidiCopyAnnounce: "Fixed text with Unicode direction isolates copied to clipboard",
      bidiCtaLead: "Hit this bug every day on macOS?",
      bidiCtaLink: "Download BidiFix v1.1.0",
      skillsTag: "04 — Toolkit",
      journeyTag: "05 — Journey",
      journeyTitle: "Three countries.\nOne direction.",
      j1Where: "Yemen — roots",
      j1Title: "Arabic is home",
      j1Desc: "The language I think, joke, and dream in. That's why broken Arabic software bothers me enough to fix it.",
      j2Where: "Saudi Arabia — growing up",
      j2Title: "Self-taught on the web",
      j2Desc: "HTML to React to TypeScript, building sites and tools, learning how products actually ship.",
      j3Where: "Karabük, Türkiye — now",
      j3Title: "University, Turkish, Swift",
      j3Desc: "Learning Turkish at TÖMER, building Arabic-first products, preparing for Electrical & Electronics Engineering.",
      j4Where: "Next",
      j4Title: "Circuits, formally",
      j4Desc: "EEE at Karabük University — where code meets the physical world. The product line keeps growing meanwhile.",
      srvTag: "06 — Services",
      srvTitle: "What I build\nfor clients.",
      srvSub: "Focused engagements where Arabic-first craftsmanship, fast delivery, and privacy-respecting engineering matter.",
      srv1Title: "RTL & Bilingual Websites",
      srv1Desc: "High-speed Arabic and EN/AR websites engineered natively right-to-left — editorial typography, connected glyphs, strong SEO, and zero layout shifts.",
      srv2Title: "Local-First Web Tools & PWAs",
      srv2Desc: "Browser-based utilities, PDF/data processors, and WASM workbenches that run privately on the user's device with zero server uploads.",
      srv3Title: "Native iOS & macOS Apps",
      srv3Desc: "Swift and SwiftUI apps built for Apple Silicon and iPhone — menu bar utilities, offline-first SwiftData workflows, and AI-assisted capture.",
      srv4Title: "RTL & BiDi Audits",
      srv4Desc: "Diagnosing and fixing broken mixed Arabic/English layouts, flipped icons, letter-spacing bugs, and Unicode bidirectional ordering across web and native apps.",
      srvCtaNote: "Have a scope in mind? Send a short note in Arabic, English, or Turkish.",
      srvCtaBtn: "Start a conversation",
      earlierTag: "Earlier web archive",
      earlier1: "React / TypeScript profile explorer",
      earlier2: "Multi-page site, layout craft",
      earlier3: "Landing page, working shortener UI",
      liveShort: "Live",
      contactTag: "07 — Contact",
      contactLine1: "Let's talk",
      contactLine2: "Build something",
      contactSub: "An Arabic product idea, a direction bug ruining your day, or circuits and Swift — write in Arabic, English, or your best Turkish.",
      lblEmail: "Email",
      lblGithub: "GitHub",
      lblX: "X",
      copyEmail: "Copy email",
      copiedEmail: "Copied ✓",
      copyAnnounce: "Email address copied to clipboard",
      printBtn: "Save as PDF / Print",
      footName: "Sakhr Alhetar",
      footPlace: "Karabük, Türkiye",
      footNote: "One page, two directions",
      backTop: "Back to top ↑",
      fixIt: "Fix it",
      breakIt: "Break it again",
      stateBrokenLead: "State: ",
      stateBrokenWord: "broken",
      stateBrokenTail: " — forced left-to-right",
      stateFixedLead: "State: ",
      stateFixedWord: "fixed",
      stateFixedTail: " — true right-to-left",
      heroLine1: "Sakhr",
      heroLine2: "Alhetar",
      logo: "Sakhr",
      heroAria: "Sakhr Alhetar",
      docTitle: "Sakhr Alhetar — Portfolio",
      cdProblemHead: "The problem",
      cdArchHead: "Engineering & decisions",
      cdStackHead: "Stack & status",
      cdLinksHead: "Links",
      cdPrev: "Previous",
      cdNext: "Next",
      cdCloseAria: "Close case study",
      cdCopyLink: "Copy project link",
      cdCopiedLink: "Link copied ✓",
      cdCopyLinkAnnounce: "Case study link copied to clipboard",
      cdPrivateNote: "In active development — repository is currently private."
    },
    ar: {
      skipContent: "انتقل إلى المحتوى",
      navWork: "الأعمال",
      navDir: "الاتجاه",
      navJourney: "الرحلة",
      navServices: "الخدمات",
      navContact: "تواصل",
      menuBtn: "القائمة",
      availText: "متاح لمشاريع العمل الحر والتعاون",
      heroCtaWork: "تصفّح الأعمال ↓",
      heroCtaContact: "تواصل معي",
      metaPlace: "كارابوك، تركيا",
      metaField: "برمجيات عربية أولاً",
      metaStudy: "iOS · macOS · الويب",
      rolePre: "أبني",
      scroll: "مرّر",
      heroSide: "مطوّر مستقل أبني تطبيقات أصلية لـ iOS و macOS والويب — مُصمَّمة من الصفر لتعمل النصوص العربية وتجربتها على الشاشة كما ينبغي.",
      maniTag: "01 — الفكرة",
      workTitle: "أعمال\nمختارة",
      workCount: "06 مشاريع منشورة — مرّر",
      caseBtn: "تفاصيل المشروع +",
      releaseLabel: "إصدار 1.4.8",
      downloadLabel: "تنزيل 1.1.0",
      musaidiName: "مساعدي",
      musaidiSub: "مساعدك العربي",
      musaidiStatus: "الرئيسي · آيفون · 1.4.8 · صدر",
      musaidiDesc: "تكلّم بالعربية كما تكلّم صديقاً. تعود إليك ملاحظات ومهام وتذكيرات — مصنّفة ومرتّبة ومنتهية.",
      bidiName: "إصلاح الاتجاه",
      bidifixSub: "BidiFix — الاتجاه يُصلَح",
      bidiStatus: "شريط قوائم macOS · 1.1.0 · للتنزيل",
      bidiDesc: "تلتقي العربية بالإنجليزية فتنهار الجملة. نقرة واحدة في شريط القوائم تعيد كل كلمة إلى مكانها.",
      parcelName: "ParcelPair",
      parcelSub: "ملف PDF واحد، وطباعتان نظيفتان",
      parcelStatus: "تطبيق ويب · PWA · يعمل الآن",
      parcelDesc: "أداة متصفح محلية لفصل وقص ملصقات الشحن الحرارية 4×6 وفواتير التعبئة بدقة متجهية. بلا رفع ملفات، وبمعالجة دفعات سريعة.",
      ankiName: "Anki Toolbox",
      ankiSub: "ورشة متصفح محلية لملفات .apkg",
      ankiStatus: "ورشة ويب محلية · يعمل الآن",
      ankiDesc: "حرّر وافحص وحوّل وقارن حزم Anki بصيغة .apkg محلياً داخل المتصفح — مع الحفاظ التام على سجل المراجعة وجدولة FSRS والوسائط.",
      afaqName: "استوديو آفاق",
      afaqSub: "معرض عربي أصيل للدعوات اليدوية",
      afaqStatus: "موقع عميل · يعمل الآن",
      afaqDesc: "موقع عرض عربي مخصّص (RTL) لتصاميم الدعوات الإلكترونية والبشارات اليدوية — بمقدّمة ظرف مختوم، وبطاقات تفاعلية، وطلب مباشر عبر واتساب.",
      turkName: "دفتر التركية",
      turkSub: "التركية مشروحة بالعربية",
      turkStatus: "تطبيق ويب · يعمل الآن",
      turkDesc: "تعلّم التركية مشروحاً بالعربية — لأن الترجمة مرتين ليست طريقة للتعلّم. ورفيق من 44 درساً قيد التطوير.",
      openLive: "افتح الموقع",
      turkStack: "ويب · تجربة عربية أولاً · تعليم",
      bidiTag: "03 — التوقيع",
      bidiTitle: "الاتجاه ليس\nتفصيلاً.",
      bidiSub: "عرض حي واحد، عن قصد: هذه الجمل تخلط العربية بالإنجليزية كما تفعل الرسائل الحقيقية — وتبدأ مكسورة. اختر مثالاً أو اكتب نصّك، وشاهد الكلمات تعود إلى مكانها، ثم انسخ النص مُصلَحاً بمحارف Unicode.",
      bidiDemoTag: "عرض حي — نص مختلط الاتجاه",
      presetMsg: "رسالة",
      presetApp: "واجهة تطبيق",
      presetProp: "عرض سعر",
      bidiInputLabel: "جرّب جملتك الخاصة المختلطة بين العربية والإنجليزية",
      bidiPlaceholder: "اكتب جملة مختلطة بين العربية والإنجليزية لتجربتها...",
      bidiApply: "جرّب الجملة",
      bidiCopy: "نسخ النص المُصلَح",
      bidiCopied: "تم نسخ Unicode ✓",
      bidiCopyAnnounce: "تم نسخ النص المُصلَح مع محارف عزل الاتجاه Unicode إلى الحافظة",
      bidiCtaLead: "تواجه هذه المشكلة يومياً على macOS؟",
      bidiCtaLink: "نزّل BidiFix v1.1.0",
      skillsTag: "04 — العدة",
      journeyTag: "05 — الرحلة",
      journeyTitle: "ثلاث دول.\nواتجاه واحد.",
      j1Where: "اليمن — الجذور",
      j1Title: "العربية هي البيت",
      j1Desc: "اللغة التي أفكّر وأمزح وأحلم بها. ولهذا يزعجني كسر العربية في البرمجيات بما يكفي لإصلاحه.",
      j2Where: "السعودية — النشأة",
      j2Title: "تعلّم ذاتي على الويب",
      j2Desc: "من HTML إلى React إلى TypeScript، أبني المواقع والأدوات وأتعلّم كيف تُشحن المنتجات فعلاً.",
      j3Where: "كارابوك، تركيا — الآن",
      j3Title: "جامعة وتركية و Swift",
      j3Desc: "أتعلّم التركية في TÖMER، وأبني منتجات عربية أولاً، وأستعد للهندسة الكهربائية والإلكترونية.",
      j4Where: "التالي",
      j4Title: "الدوائر، رسمياً",
      j4Desc: "الهندسة الكهربائية في جامعة كارابوك — حيث يلتقي الكود بالعالم المادي. وخط المنتجات يستمر في النمو.",
      srvTag: "06 — الخدمات",
      srvTitle: "ما أبنيه\nللعملاء.",
      srvSub: "مشاريع محدّدة تجمع بين الحرفية العربية الأصلية، والسرعة في التنفيذ، والهندسة التي تحترم خصوصية المستخدم.",
      srv1Title: "مواقع عربية وثنائية اللغة",
      srv1Desc: "مواقع سريعة مصمَّمة أصلياً باتجاه RTL مع خطوط عربية متصلة، وتباعد صحيح، وتحسين لمحركات البحث (SEO) بدون اهتزاز في التخطيط.",
      srv2Title: "أدوات ويب محلية و PWA",
      srv2Desc: "أدوات متصفح وتطبيقات معالجة ملفات و PDF و WASM تعمل محلياً على جهاز المستخدم بالكامل دون رفع أي بيانات إلى الخوادم.",
      srv3Title: "تطبيقات iOS و macOS أصلية",
      srv3Desc: "تطبيقات Swift و SwiftUI لأجهزة آيفون و macOS — أدوات شريط قوائم، وتخزين محلي عبر SwiftData، وتدفقات التقاط ذكية بالذكاء الاصطناعي.",
      srv4Title: "تدقيق وإصلاح RTL و BiDi",
      srv4Desc: "تشخيص وإصلاح أخطاء تداخل العربية والإنجليزية، والأسهم المعكوسة، ومشاكل تباعد الحروف، وترتيب Unicode في تطبيقات الويب والأصلية.",
      srvCtaNote: "لديك فكرة أو مشروع واضح؟ أرسل ملخصاً قصيراً بالعربية أو الإنجليزية أو التركية.",
      srvCtaBtn: "ابدأ محادثة",
      earlierTag: "أرشيف ويب سابق",
      earlier1: "مستكشف ملفات بـ React و TypeScript",
      earlier2: "موقع متعدد الصفحات، إتقان تخطيط",
      earlier3: "صفحة هبوط بواجهة اختصار عاملة",
      liveShort: "معاينة",
      contactTag: "07 — تواصل",
      contactLine1: "لنبنِ شيئاً",
      contactLine2: "معاً",
      contactSub: "فكرة منتج عربي، أو خطأ اتجاه يفسد يومك، أو دوائر و Swift — اكتب بالعربية أو الإنجليزية أو بأفضل تركية عندك.",
      lblEmail: "البريد الإلكتروني",
      lblGithub: "جيت هب",
      lblX: "منصة X",
      copyEmail: "نسخ البريد",
      copiedEmail: "تم النسخ ✓",
      copyAnnounce: "تم نسخ البريد الإلكتروني إلى الحافظة",
      printBtn: "حفظ كـ PDF / طباعة",
      footName: "صخر الهتار",
      footPlace: "كارابوك، تركيا",
      footNote: "صفحة واحدة، اتجاهان",
      backTop: "العودة للأعلى ↑",
      fixIt: "أصلحها",
      breakIt: "اكسرها مجدداً",
      stateBrokenLead: "الحالة: ",
      stateBrokenWord: "مكسورة",
      stateBrokenTail: " — من اليسار قسراً",
      stateFixedLead: "الحالة: ",
      stateFixedWord: "مُصلَحة",
      stateFixedTail: " — من اليمين حقاً",
      heroLine1: "صخر",
      heroLine2: "الهتار",
      logo: "صخر",
      heroAria: "صخر الهتار",
      docTitle: "صخر الهتار — معرض أعمال",
      cdProblemHead: "المشكلة",
      cdArchHead: "الهندسة والقرارات التقنية",
      cdStackHead: "الأدوات والحالة",
      cdLinksHead: "الروابط",
      cdPrev: "السابق",
      cdNext: "التالي",
      cdCloseAria: "إغلاق تفاصيل المشروع",
      cdCopyLink: "نسخ رابط المشروع",
      cdCopiedLink: "تم نسخ الرابط ✓",
      cdCopyLinkAnnounce: "تم نسخ رابط تفاصيل المشروع إلى الحافظة",
      cdPrivateNote: "قيد التطوير النشط — المستودع خاص حالياً."
    }
  };

  var CASE_ORDER = ["musaidi", "bidifix", "parcelpair", "ankitoolbox", "afaq", "turkish"];
  var CASE_DATA = {
    musaidi: {
      idx: "01/06",
      latinName: false,
      mediaLayout: "phones",
      en: {
        status: "Flagship · iPhone · v1.4.8 · Released",
        title: "Musaidi",
        sub: "Your Arabic assistant",
        highlights: [
          { value: "v1.4.8", label: "Shipped release" },
          { value: "336", label: "Core + iOS tests passing" },
          { value: "0", label: "3rd-party Swift deps" }
        ],
        media: [
          { src: "/assets/projects/musaidi-home.webp", w: 333, h: 720, alt: "Musaidi Arabic home screen for voice and text capture", caption: "Capture" },
          { src: "/assets/projects/musaidi-review.webp", w: 333, h: 720, alt: "Musaidi review screen displaying extracted reminder and note proposals", caption: "Review" },
          { src: "/assets/projects/musaidi-reminders.webp", w: 333, h: 720, alt: "Musaidi reminders screen with project filters and schedules", caption: "Reminders" }
        ],
        problem: "Most productivity apps force Arabic speakers to think in rigid English-style forms and manual filing. Natural Arabic speech mixes dialects, dates, and intent — capturing a thought quickly shouldn't require five taps.",
        arch: [
          "Built natively in SwiftUI with local-first persistence via SwiftData so notes, tasks, and reminders stay fast and dependable on iPhone.",
          "Integrated Gemini to turn free-form Arabic speech and text into structured, categorized items — with per-item alertType classification and clarification.",
          "Supports JSON backup restore alongside export, floating capsule navigation, and AlarmKit alarms on iOS 26+ with zero third-party Swift dependencies."
        ],
        stack: ["SwiftUI", "SwiftData", "Gemini", "AlarmKit", "iOS", "v1.4.8 Released"],
        links: [
          { label: "Release v1.4.8", href: "https://github.com/sakrfaisal/musaidi/releases/tag/v1.4.8" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/musaidi" }
        ]
      },
      ar: {
        status: "الرئيسي · آيفون · 1.4.8 · صدر",
        title: "مساعدي",
        sub: "مساعدك العربي",
        highlights: [
          { value: "v1.4.8", label: "أحدث إصدار منشور" },
          { value: "336", label: "اختبار وحدة وتكامل ناجح" },
          { value: "0", label: "حزم خارجية (Swift)" }
        ],
        media: [
          { src: "/assets/projects/musaidi-home.webp", w: 333, h: 720, alt: "الشاشة الرئيسية في مساعدي لالتقاط الصوت والنص العربي", caption: "الالتقاط" },
          { src: "/assets/projects/musaidi-review.webp", w: 333, h: 720, alt: "شاشة مراجعة العناصر المقترحة في تطبيق مساعدي", caption: "المراجعة" },
          { src: "/assets/projects/musaidi-reminders.webp", w: 333, h: 720, alt: "شاشة المواعيد والتذكيرات مع تصفية المشاريع في مساعدي", caption: "المواعيد" }
        ],
        problem: "معظم تطبيقات الإنتاجية تجبر المستخدم العربي على قوالب جامدة وإدخال يدوي متكرر. الكلام العربي الطبيعي يجمع بين اللهجة والتوقيت والهدف — وتسجيل فكرة سريعة لا ينبغي أن يتطلب خمس نقرات.",
        arch: [
          "بُني أصلياً بـ SwiftUI مع تخزين محلي أولاً عبر SwiftData لبقاء الملاحظات والمهام والتذكيرات سريعة وموثوقة على آيفون.",
          "دمج Gemini لتحويل الكلام والنص العربي الحر إلى عناصر منظّمة ومصنّفة مع تحديد نوع التنبيه (alertType) وجلسات التوضيح.",
          "يدعم استيراد وتصدير النسخ الاحتياطي بصيغة JSON، وتنقّل الكبسولة العائمة، ومنبهات AlarmKit على iOS 26+ بدون أي حزم خارجية."
        ],
        stack: ["SwiftUI", "SwiftData", "Gemini", "AlarmKit", "iOS", "v1.4.8 Released"],
        links: [
          { label: "إصدار v1.4.8", href: "https://github.com/sakrfaisal/musaidi/releases/tag/v1.4.8" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/musaidi" }
        ]
      }
    },
    bidifix: {
      idx: "02/06",
      latinName: true,
      mediaLayout: "single",
      en: {
        status: "macOS menu bar · v1.1.0 · Downloadable",
        title: "BidiFix",
        sub: "Direction, repaired",
        highlights: [
          { value: "v1.1.0", label: "macOS arm64 ZIP" },
          { value: "100%", label: "Offline processing" },
          { value: "MIT", label: "Open-source license" }
        ],
        media: [
          { src: "/assets/projects/bidifix.webp", w: 1200, h: 750, alt: "BidiFix before and after comparison showing mixed Arabic and English text fixed with Unicode isolates", caption: "Before / after formatting output with real macOS text rendering" }
        ],
        problem: "Whenever Arabic text mixes with English identifiers, version numbers, or punctuation across everyday apps, the Unicode Bidirectional Algorithm frequently flips word order and breaks readability.",
        arch: [
          "Engineered as a lightweight native Swift menu bar utility with global shortcuts (Control + Option + B preview, Shift variant for in-place replacement).",
          "Wraps embedded LTR runs with LRI/PDI (U+2066/U+2069) and Arabic-dominant lines with RLI/PDI (U+2067/U+2069) idempotently without stacking duplicate marks.",
          "Preserves Markdown structure, fenced code blocks, and line breaks — running fully offline with no account or API key."
        ],
        stack: ["Swift", "macOS 13+", "Unicode BiDi", "v1.1.0"],
        links: [
          { label: "Download v1.1.0", href: "https://github.com/sakrfaisal/BidiFix/releases/tag/v1.1.0" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/BidiFix" }
        ]
      },
      ar: {
        status: "شريط قوائم macOS · 1.1.0 · للتنزيل",
        title: "BidiFix",
        sub: "إصلاح الاتجاه",
        highlights: [
          { value: "v1.1.0", label: "حزمة macOS arm64" },
          { value: "100%", label: "معالجة دون إنترنت" },
          { value: "MIT", label: "مفتوح المصدر" }
        ],
        media: [
          { src: "/assets/projects/bidifix.webp", w: 1200, h: 750, alt: "مقارنة قبل وبعد باستخدام BidiFix لإصلاح اتجاه النص العربي والإنجليزي المختلط", caption: "مقارنة قبل وبعد من مخرجات المُنسّق الفعلية على macOS" }
        ],
        problem: "كلما اختلط النص العربي بمصطلحات إنجليزية أو أرقام إصدارات أو علامات ترقيم في التطبيقات اليومية، تتشابك الكلمات وتنقلب الجملة بسبب خوارزمية الاتجاه المزدوج (Unicode BiDi).",
        arch: [
          "بُني كأداة خفيفة في شريط قوائم macOS بلغة Swift مع اختصارات عامة للمعاينة (Control + Option + B) والاستبدال المباشر في مكان النص.",
          "يعزل المقاطع اللاتينية بـ LRI/PDI (U+2066/U+2069) والأسطر العربية بـ RLI/PDI (U+2067/U+2069) دون تكرار المحارف عند إعادة التشغيل.",
          "يحافظ على تنسيق Markdown والكتل البرمجية وفواصل الأسطر — ويعمل محلياً بالكامل دون اتصال أو حساب."
        ],
        stack: ["Swift", "macOS 13+", "Unicode BiDi", "v1.1.0"],
        links: [
          { label: "تنزيل v1.1.0", href: "https://github.com/sakrfaisal/BidiFix/releases/tag/v1.1.0" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/BidiFix" }
        ]
      }
    },
    parcelpair: {
      idx: "03/06",
      latinName: true,
      mediaLayout: "single",
      en: {
        status: "Web app · PWA · Live now",
        title: "ParcelPair",
        sub: "One PDF. Two clean prints.",
        highlights: [
          { value: "0", label: "Files uploaded" },
          { value: "100%", label: "Vector barcode scale" },
          { value: "60", label: "Pages per batch" }
        ],
        media: [
          { src: "/assets/projects/parcelpair.webp", w: 1200, h: 750, alt: "ParcelPair live workspace showing 4x6 thermal label and packing slip vector splitter", caption: "Live app — browser-local 4×6 label & packing slip splitter" }
        ],
        problem: "Combined shipping-label and packing-slip PDFs force sellers into awkward screenshots, blurry rasterized barcodes, or uploading customer addresses to third-party servers.",
        arch: [
          "Parses, auto-detects, crops, and exports PDFs 100% locally in the browser using pdfjs-dist and @cantoo/pdf-lib — preserving lossless vector geometry at 100% scale so thermal barcodes stay razor-sharp.",
          "Includes auto-detection, interactive drag/resize crop handles, 90° rotation, marketplace presets (StockX, GOAT/alias, eBay), and a batch queue up to 60 pages with #1/N order pairing badges.",
          "Exports 4×6 in, 100×150 mm, A6, separate packing slips, interleaved paired PDFs, or 2-up sheets as an offline-capable PWA on Cloudflare Workers with Node and Playwright E2E tests."
        ],
        stack: ["JavaScript", "Vite", "pdfjs-dist", "pdf-lib", "PWA", "Cloudflare Workers"],
        links: [
          { label: "Open live", href: "https://app.parcelpair.workers.dev/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/parcel-pair" }
        ]
      },
      ar: {
        status: "تطبيق ويب · PWA · يعمل الآن",
        title: "ParcelPair",
        sub: "ملف PDF واحد، وطباعتان نظيفتان",
        highlights: [
          { value: "0", label: "ملفات مرفوعة للخادم" },
          { value: "100%", label: "دقة باركود متجهية" },
          { value: "60", label: "صفحة في الدفعة" }
        ],
        media: [
          { src: "/assets/projects/parcelpair.webp", w: 1200, h: 750, alt: "واجهة تطبيق ParcelPair لفصل وقص ملصقات الشحن الحرارية 4×6 محلياً", caption: "التطبيق الحي — فصل محلي لملصقات الشحن 4×6 وفواتير التعبئة" }
        ],
        problem: "ملفات PDF التي تجمع ملصق الشحن وفاتورة التعبئة في صفحة واحدة تضطر البائعين إلى التقاط لقطات شاشة ضبابية أو رفع بيانات وعناوين العملاء إلى خوادم خارجية.",
        arch: [
          "يحلّل ويكتشف ويقصّ ويصدّر ملفات PDF محلياً بنسبة 100% داخل المتصفح عبر pdfjs-dist و @cantoo/pdf-lib — مع الحفاظ على دقة المتجهات (Vector) ومقياس 100% لبقاء الباركود واضحاً للطابعات الحرارية.",
          "يوفّر اكتشافاً تلقائياً، ومقابض سحب وتغيير حجم للقص، وتدوير 90°، وقوالب جاهزة للمنصات (StockX و GOAT/alias و eBay)، وطابور دفعات حتى 60 صفحة مع شارات مطابقة الطلبات #1/N.",
          "يصدّر مقاسات 4×6 إنش و 100×150 مم و A6 وفواتير منفصلة أو مدمجة بالتبادل أو صفحتين في ورقة (2-up) كتطبيق PWA يعمل دون إنترنت على Cloudflare Workers مع اختبارات Playwright E2E."
        ],
        stack: ["JavaScript", "Vite", "pdfjs-dist", "pdf-lib", "PWA", "Cloudflare Workers"],
        links: [
          { label: "افتح الموقع", href: "https://app.parcelpair.workers.dev/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/parcel-pair" }
        ]
      }
    },
    ankitoolbox: {
      idx: "04/06",
      latinName: true,
      mediaLayout: "single",
      en: {
        status: "Web workbench · Live now",
        title: "Anki Toolbox",
        sub: "Local-first .apkg workbench",
        highlights: [
          { value: "4", label: "Dedicated .apkg tools" },
          { value: "WASM", label: "SQLite in Web Worker" },
          { value: "26.9.4", label: "Anki contract verified" }
        ],
        media: [
          { src: "/assets/projects/ankitoolbox.webp", w: 1200, h: 750, alt: "Anki Toolbox live workbench interface showing Deck Editor, Inspector, CSV converter, and Deck Diff", caption: "Live workbench — zero-upload .apkg editor & inspector" }
        ],
        problem: "Editing notes, auditing missing media, converting decks to CSV, or diffing .apkg packages usually forces importing into a live Anki profile — risking review history, presets, and FSRS scheduling.",
        arch: [
          "Parses modern Zstd-compressed .anki21b (schema 18) and legacy .anki21/.anki2 (schema 11) packages strictly inside browser memory using sql.js WASM, fflate, fzstd, ankipack, and Web Workers.",
          "Ships four focused routes — Deck Editor, Package & Missing-Media Inspector, APKG-to-CSV Converter, and Deck Diff — enforcing strict memory and Zstd expansion bounds while preserving revlog, scheduling, and media bytes.",
          "Verified against official headless Anki 26.9.4 multi-profile contract tests and deployed on Cloudflare Workers Static Assets with zero server uploads."
        ],
        stack: ["TypeScript", "Vite", "sql.js WASM", "Web Workers", "fzstd", "Cloudflare Workers"],
        links: [
          { label: "Open live", href: "https://app.ankitoolbox.workers.dev/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/anki-toolbox" }
        ]
      },
      ar: {
        status: "ورشة ويب محلية · يعمل الآن",
        title: "Anki Toolbox",
        sub: "ورشة متصفح محلية لملفات .apkg",
        highlights: [
          { value: "4", label: "أدوات مخصّصة للحزم" },
          { value: "WASM", label: "SQLite داخل Web Worker" },
          { value: "26.9.4", label: "توافق Anki مختبر" }
        ],
        media: [
          { src: "/assets/projects/ankitoolbox.webp", w: 1200, h: 750, alt: "واجهة Anki Toolbox الحية لتحرير وفحص وتحويل ومقارنة حزم apkg محلياً", caption: "الورشة الحية — تعديل وفحص حزم .apkg دون رفع للخادم" }
        ],
        problem: "تعديل الملاحظات أو فحص الوسائط المفقودة أو تصدير CSV أو مقارنة حزم Anki يتطلب عادةً استيراد الملف إلى حساب حي، مما يعرّض سجل المراجعة والإعدادات وجدولة FSRS للخطر.",
        arch: [
          "يحلّل حزم .anki21b الحديثة المضغوطة بـ Zstd (مخطط 18) وحزم .anki21/.anki2 القديمة (مخطط 11) محلياً بالكامل داخل ذاكرة المتصفح عبر sql.js WASM و fflate و fzstd و ankipack و Web Workers.",
          "يقدّم أربع أدوات مخصّصة — محرّر الحزم، وفاحص الحزم والوسائط المفقودة، ومحوّل APKG إلى CSV، وأداة مقارنة الحزم — مع حدود ذاكرة وأمان صارمة لحفظ revlog والجدولة وملفات الوسائط.",
          "تم التحقق منه عبر اختبارات توافق رسمية مع Anki 26.9.4 بدون واجهة لعدة ملفات شخصية، ومنشور على Cloudflare Workers Static Assets دون أي رفع للخادم."
        ],
        stack: ["TypeScript", "Vite", "sql.js WASM", "Web Workers", "fzstd", "Cloudflare Workers"],
        links: [
          { label: "افتح الموقع", href: "https://app.ankitoolbox.workers.dev/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/anki-toolbox" }
        ]
      }
    },
    afaq: {
      idx: "05/06",
      latinName: false,
      mediaLayout: "single",
      en: {
        status: "Client site · Live now",
        title: "Afaq Studio",
        sub: "Arabic-first handmade invitations showcase",
        highlights: [
          { value: "RTL", label: "Arabic-native layout" },
          { value: "Edge", label: "Cloudflare Workers" },
          { value: "1-Tap", label: "WhatsApp order flow" }
        ],
        media: [
          { src: "/assets/projects/afaq.webp", w: 1200, h: 750, alt: "Afaq Studio live Arabic-first website showing the interactive invitations card deck", caption: "Live client site — Arabic RTL showcase with interactive card deck" }
        ],
        problem: "Independent Arabic design studios relying solely on social feeds struggle to present handmade invitations cleanly, explain their craft, or turn browsing interest into structured inquiries.",
        arch: [
          "Built an Arabic-first dir=\"rtl\" showcase pairing curated Arabic display typography with a sealed-envelope opening intro that respects prefers-reduced-motion and session state.",
          "Crafted an interactive draggable hero card deck, categorized invitation showcase, beginner course overview, and pre-filled WhatsApp order links tailored to each selected design.",
          "Deployed on Cloudflare Workers for fast edge delivery, with a developer credit in the footer linking back to this portfolio."
        ],
        stack: ["React", "TypeScript", "RTL", "Cloudflare Workers"],
        links: [
          { label: "Open live", href: "https://web.afaq-studio.workers.dev/" }
        ]
      },
      ar: {
        status: "موقع عميل · يعمل الآن",
        title: "استوديو آفاق",
        sub: "معرض عربي أصيل للدعوات اليدوية",
        highlights: [
          { value: "RTL", label: "تصميم عربي أصلي" },
          { value: "Edge", label: "استضافة Cloudflare" },
          { value: "مباشر", label: "طلب عبر واتساب" }
        ],
        media: [
          { src: "/assets/projects/afaq.webp", w: 1200, h: 750, alt: "واجهة موقع استوديو آفاق الحية للدعوات الإلكترونية والبشارات اليدوية", caption: "موقع العميل الحي — معرض عربي ببطاقات تفاعلية قابلة للسحب" }
        ],
        problem: "المشاريع العربية المستقلة في التصميم اليدوي تعتمد غالباً على حسابات التواصل فقط، مما يصعّب عرض الأعمال بهوية منظّمة وتحويل اهتمام الزائر إلى طلب واضح.",
        arch: [
          "بناء معرض عربي بالكامل باتجاه RTL يجمع بين خطوط عربية مختارة ومقدّمة ظرف مختوم تراعي تفضيل تقليل الحركة (prefers-reduced-motion) وحالة الجلسة.",
          "تصميم مجموعة بطاقات تفاعلية قابلة للسحب في الواجهة الرئيسية، ومعرض مصنّف للدعوات والبشارات، وقسم للدورة التعليمية، وروابط واتساب مجهّزة تلقائياً حسب كل تصميم.",
          "نشر الموقع على Cloudflare Workers لسرعة التصفح من أقرب خادم، مع توثيق التطوير في تذييل الموقع برابط مباشر إلى هذا المعرض."
        ],
        stack: ["React", "TypeScript", "RTL", "Cloudflare Workers"],
        links: [
          { label: "افتح الموقع", href: "https://web.afaq-studio.workers.dev/" }
        ]
      }
    },
    turkish: {
      idx: "06/06",
      latinName: false,
      mediaLayout: "single",
      en: {
        status: "Web app · Live now",
        title: "Turkish Study Notebook",
        sub: "Turkish, explained in Arabic",
        highlights: [
          { value: "44", label: "Planned lesson tracks" },
          { value: "AR→TR", label: "Direct explanations" },
          { value: "Live", label: "Mobile & desktop web" }
        ],
        media: [
          { src: "/assets/projects/turkish.webp", w: 1200, h: 818, alt: "Turkish Study Notebook lesson page explaining Turkish suffixes directly in Arabic", caption: "Lesson view — Turkish grammar explained straight in Arabic" }
        ],
        problem: "Most Turkish learning resources explain concepts in English, forcing Arabic-speaking learners to translate twice before understanding grammar or everyday expressions.",
        arch: [
          "Structured directly around Arabic-first UX so explanations, examples, and vocabulary pair Turkish phrases straight with clear Arabic meaning.",
          "Built with Astro and static deployment on Vercel for instant revision across desktop and mobile without accounts or friction.",
          "Actively expanding into a structured 44-lesson companion built from real study sessions."
        ],
        stack: ["Astro", "TypeScript", "Arabic-first UX", "Education"],
        links: [
          { label: "Open live", href: "https://turkish-course-sums.vercel.app/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/turkish-course-sums" }
        ]
      },
      ar: {
        status: "تطبيق ويب · يعمل الآن",
        title: "دفتر التركية",
        sub: "التركية مشروحة بالعربية",
        highlights: [
          { value: "44", label: "درساً قيد التوسّع" },
          { value: "AR→TR", label: "شرح عربي مباشر" },
          { value: "حي", label: "جوال وسطح مكتب" }
        ],
        media: [
          { src: "/assets/projects/turkish.webp", w: 1200, h: 818, alt: "صفحة درس في دفتر التركية تشرح قواعد اللغة التركية بالعربية مباشرة", caption: "واجهة الدرس — قواعد التركية مشروحة بالعربية دون ترجمة وسيطة" }
        ],
        problem: "معظم مصادر تعلّم اللغة التركية تشرح القواعد بالإنجليزية، مما يضطر المتعلّم العربي للترجمة مرتين قبل فهم المعنى الحقيقي أو الاستخدام اليومي.",
        arch: [
          "مُهيكَل بتجربة عربية أولاً بحيث تقابل العبارات التركية شروحات عربية مباشرة وواضحة دون لغة وسيطة.",
          "مبني بـ Astro ومنشور بشكل ثابت على Vercel للمراجعة السريعة عبر سطح المكتب والجوال دون تعقيد أو حواجز.",
          "يتوسع حالياً إلى رفيق تعليمي منظّم من 44 درساً مبني على ملاحظات دراسة فعلية."
        ],
        stack: ["Astro", "TypeScript", "Arabic-first UX", "Education"],
        links: [
          { label: "افتح الموقع", href: "https://turkish-course-sums.vercel.app/" },
          { label: "GitHub", href: "https://github.com/sakrfaisal/turkish-course-sums" }
        ]
      }
    }
  };

  var MANI = {
    en: [["Most"], ["software"], ["treats"], ["Arabic", 1], ["as"], ["a"], ["translation."], ["I"], ["build"], ["it"], ["as"], ["the"], ["original", 1], ["—"], ["direction,", 1], ["alignment,", 1], ["and"], ["all."]],
    ar: [["معظم"], ["البرمجيات"], ["تعامل"], ["العربية", 1], ["كترجمة."], ["أنا"], ["أبنيها"], ["كأصل", 1], ["—"], ["اتجاهاً", 1], ["ومحاذاةً", 1], ["وكل"], ["التفاصيل."]]
  };
  var ROT = {
    en: ["Arabic-first apps.", "Swift tools.", "AI agents.", "for the RTL world."],
    ar: ["تطبيقات عربية أولاً.", "أدوات Swift.", "وكلاء ذكاء اصطناعي.", "لعالم الاتجاهين."]
  };
  var MARQUEE = {
    en: ["Arabic-first", "Swift", "Right-to-left", "Karabük", "Musaidi", "BidiFix", "ParcelPair", "Anki Toolbox", "Afaq Studio"],
    ar: ["العربية أولاً", "Swift", "من اليمين لليسار", "كارابوك", "مساعدي", "BidiFix", "ParcelPair", "Anki Toolbox", "آفاق"]
  };
  var SKILLS = {
    en: [["Swift", "SwiftUI", "TypeScript", "React", "Arabic-first", "Direction"],
         ["Cloudflare Workers", "WASM", "Gemini", "macOS", "iOS", "Vite", "Circuits"]],
    ar: [["Swift", "SwiftUI", "TypeScript", "React", "العربية أولاً", "الاتجاه"],
         ["Cloudflare Workers", "WASM", "Gemini", "macOS", "iOS", "Vite", "دوائر"]]
  };
  var BIDI_PRESETS = {
    message: "اجتمعنا مع فريق التسويق لمناقشة إطلاق Version 2.0 يوم Monday الساعة 10:00",
    appui: "تحديث BidiFix v1.1.0 جاهز للتحميل على macOS 15.2 الآن",
    proposal: "إجمالي العرض 7,500 SAR صالح حتى 15 Jan 2027"
  };

  function setMultilineText(el, text) {
    while (el.firstChild) el.removeChild(el.firstChild);
    var lines = String(text).split("\n");
    lines.forEach(function (line, i) {
      if (i > 0) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(line));
    });
  }

  function applyStaticDomLang(lang) {
    var dict = I18N[lang] || I18N.en;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.docTitle;

    var i18nNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < i18nNodes.length; i++) {
      var el = i18nNodes[i];
      var key = el.getAttribute("data-i18n");
      var val = dict[key] !== undefined ? dict[key] : I18N.en[key];
      if (val !== undefined) {
        if (String(val).indexOf("\n") !== -1) setMultilineText(el, val);
        else el.textContent = val;
      }
    }
    var svgNodes = document.querySelectorAll("[data-en]");
    for (var j = 0; j < svgNodes.length; j++) {
      var se = svgNodes[j];
      se.textContent = se.getAttribute(lang === "ar" ? "data-ar" : "data-en");
    }
    var h1 = document.getElementById("heroLine1");
    var h2 = document.getElementById("heroLine2");
    var ht = document.getElementById("heroTitle");
    var lg = document.getElementById("logoTxt");
    if (h1) h1.textContent = dict.heroLine1;
    if (h2) h2.textContent = dict.heroLine2;
    if (ht) ht.setAttribute("aria-label", dict.heroAria);
    if (lg) lg.textContent = dict.logo;

    var enBtn = document.getElementById("langEn");
    var arBtn = document.getElementById("langAr");
    if (enBtn && arBtn) {
      enBtn.classList.toggle("active", lang === "en");
      arBtn.classList.toggle("active", lang === "ar");
      enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      arBtn.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
    }

    var arrNodes = document.querySelectorAll(".arr");
    var arrGlyph = lang === "ar" ? "↖" : "↗";
    for (var a = 0; a < arrNodes.length; a++) {
      arrNodes[a].textContent = arrGlyph;
    }

    var ariaNodes = document.querySelectorAll("[data-aria-en]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var ae = ariaNodes[k];
      ae.setAttribute("aria-label", ae.getAttribute(lang === "ar" ? "data-aria-ar" : "data-aria-en"));
    }
    var caseBtns = document.querySelectorAll("[data-case]");
    for (var c = 0; c < caseBtns.length; c++) {
      var cb = caseBtns[c];
      var item = CASE_DATA[cb.getAttribute("data-case")];
      if (!item) continue;
      cb.setAttribute("aria-label", lang === "ar"
        ? "تفاصيل مشروع " + item.ar.title
        : item.en.title + " case study");
    }
    var pNav = document.getElementById("primaryNav");
    var mNav = document.getElementById("mobileNav");
    var lt = document.getElementById("langToggle");
    if (pNav) pNav.setAttribute("aria-label", lang === "ar" ? "التنقّل الرئيسي" : "Primary");
    if (mNav) mNav.setAttribute("aria-label", lang === "ar" ? "قائمة الجوال" : "Mobile");
    if (lt) lt.setAttribute("aria-label", lang === "ar" ? "اللغة" : "Language");
    root.classList.remove("lang-pending");
  }

  window.PORTFOLIO_DATA = {
    I18N: I18N,
    CASE_ORDER: CASE_ORDER,
    CASE_DATA: CASE_DATA,
    MANI: MANI,
    ROT: ROT,
    MARQUEE: MARQUEE,
    SKILLS: SKILLS,
    BIDI_PRESETS: BIDI_PRESETS,
    setMultilineText: setMultilineText,
    applyStaticDomLang: applyStaticDomLang
  };

  /* Apply immediately before vendor scripts finish downloading when URL/saved lang != page lang */
  if (document.documentElement.classList.contains("lang-pending")) {
    applyStaticDomLang(window.__initialLang || "en");
  }
})();
