/* =========================================================================
   ملف المحتوى — كل حاجة في الموقع بتتعدل من هنا
   -------------------------------------------------------------------------
   • أي نص مكتوب على شكل { ar: "...", en: "..." } بيتبدل مع زرار اللغة.
   • أي صورة أو فيديو أو ملف: حط الملف جوه public/media/  وبعدها اكتب المسار
     في خانة href بالشكل ده:  "/media/final/cover.jpg"
     (مسار بيبدأ بـ / يعني جوه مجلد public)
   • لو href فاضي "" → الموقع بيوري مكان فاضي مكتوب عليه "ضيف الملف"،
     ولما تحط اللينك أو المسار بيتحول لزرار شغال لوحده.
   ========================================================================= */

export const site = {
  name: "Oraby Mahmoud",
  eyebrow: { ar: "معرض أعمال", en: "Portfolio" },
  year: "2026",
  tagline: {
    ar: "بصمّم تجارب تعليمية رقمية: ألعاب، مناهج تفاعلية، ودروس ويب — بتحوّل المحتوى لحاجة الطلبة عايزين يستخدموها.",
    en: "I design digital learning experiences: games, interactive curricula and web lessons that turn content into something students want to use.",
  },
  ctaPrimary: { ar: "شوف الأعمال", en: "View work" },
  ctaSecondary: { ar: "تواصل معايا", en: "Get in touch" },
  scrollHint: { ar: "انزل تحت", en: "Scroll" },
  nav: [
    { id: "top", label: { ar: "الرئيسية", en: "Home" } },
    { id: "work", label: { ar: "الأعمال", en: "Work" } },
    { id: "about", label: { ar: "عني", en: "About" } },
    { id: "contact", label: { ar: "تواصل", en: "Contact" } },
  ],
  work: {
    eyebrow: { ar: "٠٦ مشاريع", en: "06 projects" },
    title: { ar: "أعمال اخترتها", en: "Selected work" },
    sub: {
      ar: "ستة مشاريع من شغلي في تصميم التعليم: من عرض تقديمي واحد، لموقع كامل بلعبة تعمل على المتصفح.",
      en: "Six projects across learning design: from a single deck to a full site with a browser game.",
    },
  },
  about: {
    name: "Oraby Mahmoud",
    portrait: "/media/profile/portrait.jpg",
    eyebrow: { ar: "عني", en: "About" },
    title: { ar: "تعليم + تكنولوجيا", en: "Learning meets technology" },
    body: {
      ar: "بشتغل على تقاطع التعليم والتكنولوجيا. المشاريع اللي فوق بتغطي تصميم التعليم، التعلّم القائم على الألعاب، مناهج ICT، وأنشطة STEAM — من أول تحليل المحتوى وتصميم النشاط، لحد التنفيذ على المتصفح.",
      en: "I work where learning and technology meet. The projects above cover instructional design, game-based learning, ICT curriculum and STEAM activities — from analysing the content and designing the activity, to building it in the browser.",
    },
    process: [
      {
        num: "01",
        title: { ar: "أفهم المحتوى", en: "Understand the content" },
        body: {
          ar: "أقرأ المنهج وأحدد الهدف التعليمي قبل أي تصميم.",
          en: "I read the curriculum and fix the learning goal before designing anything.",
        },
      },
      {
        num: "02",
        title: { ar: "أختار الشكل", en: "Choose the format" },
        body: {
          ar: "لعبة، درس تفاعلي، عرض تقديمي، أو فيديو — حسب الهدف والوقت المتاح.",
          en: "A game, an interactive lesson, a deck or a video — whatever fits the goal and the time.",
        },
      },
      {
        num: "03",
        title: { ar: "أبني وأراجع", en: "Build and review" },
        body: {
          ar: "أنفّذ النسخة الأولى على المتصفح، وأعدّل بعد أول تجربة.",
          en: "I build the first version in the browser and revise it after the first try.",
        },
      },
    ],
    skills: [
      { ar: "تصميم تعليمي", en: "Instructional design" },
      { ar: "تعلّم قائم على الألعاب", en: "Game-based learning" },
      { ar: "مناهج ICT", en: "ICT curriculum" },
      { ar: "أنشطة STEAM", en: "STEAM activities" },
      { ar: "تطوير ويب (React / HTML)", en: "Web development (React / HTML)" },
      { ar: "فيديو وعروض تقديمية", en: "Video and presentations" },
    ],
  },
  contact: {
    eyebrow: { ar: "تواصل", en: "Contact" },
    title: { ar: "خلينا نتكلم", en: "Let's talk" },
    lead: {
      ar: "لو عايز تشوف ملفات أي مشروع كاملة، أو عندك شغل جديد، ابعتلي على أي وسيلة من دول.",
      en: "If you want the full files behind any project, or you have work in mind, reach me on any of these.",
    },
  },
  ui: {
    open: { ar: "افتح", en: "Open" },
    addFile: { ar: "ضيف الملف", en: "Add file" },
    details: { ar: "التفاصيل", en: "Details" },
    items: { ar: "ملف", en: "files" },
    contents: { ar: "محتويات المشروع", en: "What's inside" },
    close: { ar: "اقفل", en: "Close" },
    menu: { ar: "القائمة", en: "Menu" },
    backTop: { ar: "لأعلى", en: "Top" },
    note: {
      ar: "الملفات الصغيرة بتفتح جوه الموقع، والفيديوهات والعروض الكبيرة بتفتح من Google Drive.",
      en: "Small files open right here; big videos and decks open from Google Drive.",
    },
  },
};

/* ---------------------------------------------------------------- وسائل التواصل
   غيّر أو زوّد زي ما تحب. أي واحدة href بتاعها فاضي مش هتظهر في الموقع.
   ملاحظة: الإيميل فاضي عن قصد — اكتبه وهيبان لوحده.
--------------------------------------------------------------------------- */
export const contactLinks = [
  {
    id: "whatsapp",
    label: { ar: "واتساب", en: "WhatsApp" },
    value: "+20 111 102 3458",
    href: "https://wa.me/201111023458",
    primary: true,
  },
  {
    id: "phone",
    label: { ar: "تليفون", en: "Phone" },
    value: "+20 111 102 3458",
    href: "tel:+201111023458",
  },
  {
    id: "github",
    label: { ar: "جيت هاب", en: "GitHub" },
    value: "github.com/orabymahmoud20",
    href: "https://github.com/orabymahmoud20",
  },
  {
    id: "email",
    label: { ar: "إيميل", en: "Email" },
    value: "",
    href: "",
  },
  {
    id: "linkedin",
    label: { ar: "لينكد إن", en: "LinkedIn" },
    value: "",
    href: "",
  },
];

/* ---------------------------------------------------------------- المشاريع */
export const projects = [
  {
    id: "final-project",
    name: "Alef Bot",
    title: { ar: "المشروع النهائي", en: "Final project" },
    category: { ar: "مشروع متكامل", en: "Multi-format" },
    accent: "#1CAAFF",
    description: {
      ar: "مشروع تخرّج اسمه Alef Bot: قصة تعليمية بروبوت، اتحوّلت لعرض تقديمي وموقع تفاعلي بـ HTML وCSS وJavaScript وفيديو ومشاهد مرسومة.",
      en: "A graduation project called Alef Bot: a learning story built around a robot, turned into a deck, an interactive HTML/CSS/JS site, a video and rendered scenes.",
    },
    tags: ["PowerPoint", "HTML", "CSS", "JavaScript", "Video"],
    cover: "/media/final/scene-1.jpg",
    items: [
      {
        id: "deck",
        type: "pptx",
        label: { ar: "العرض التقديمي", en: "Presentation" },
        href: "https://drive.google.com/file/d/1EEuFpnSwergU0iNZswh15tmPpYZ9d025/view",
      },
      {
        id: "site",
        type: "html",
        label: { ar: "الموقع التفاعلي (Alef Bot)", en: "Interactive site (Alef Bot)" },
        href: "/media/final/alef-bot.html",
      },
      {
        id: "video",
        type: "video",
        label: { ar: "فيديو المشروع", en: "Project video" },
        href: "https://drive.google.com/file/d/1tB1vvvlFZFha60PZBK15j8Xv_pi2tQDU/view",
      },
      {
        id: "scenes",
        type: "image",
        label: { ar: "صور من المشروع", en: "Images from the project" },
        gallery: [
          "/media/final/scene-1.jpg",
          "/media/final/scene-2.jpg",
          "/media/final/scene-3.jpg",
          "/media/final/scene-4.jpg",
          "/media/final/scene-5.jpg",
          "/media/final/scene-6.jpg",
          "/media/final/scene-7.jpg",
          "/media/final/deck-cover.jpg",
          "/media/final/roadmap.jpg",
        ],
      },
    ],
  },
  {
    id: "game-based",
    name: "Game-Based Learning",
    title: { ar: "التعلّم القائم على الألعاب", en: "Game-based learning" },
    category: { ar: "تصميم تعليمي", en: "Instructional design" },
    accent: "#4FB8FF",
    description: {
      ar: "عرض تقديمي عن تصميم التعلّم من خلال الألعاب، ومعاه لعبة رياضيات جاهزة اسمها Farah Fox Math Adventure: إزاي اللعبة بتحوّل المحتوى لتحدي، وإزاي نتأكد إن الطالب اتعلم وهو بيلعب.",
      en: "A presentation on designing learning through games, with a ready maths game called Farah Fox Math Adventure: how a game turns content into a challenge, and how we check that learning happened.",
    },
    tags: ["PowerPoint", "Game design", "Assessment"],
    cover: "/media/covers/game.jpg",
    items: [
      {
        id: "deck",
        type: "pptx",
        label: { ar: "عرض اللعبة (Farah Fox)", en: "Game deck (Farah Fox)" },
        href: "/media/game/farah-fox.pptx",
      },
      {
        id: "screens",
        type: "image",
        label: { ar: "شاشات من اللعبة", en: "Game screens" },
        gallery: [
          "/media/game/screen-1.jpg",
          "/media/game/screen-2.jpg",
          "/media/game/screen-3.jpg",
          "/media/game/screen-4.jpg",
        ],
      },
    ],
  },
  {
    id: "ict-curriculum",
    name: "ICT Curriculum",
    title: { ar: "منهج ICT", en: "ICT curriculum" },
    category: { ar: "منهج ICT", en: "ICT curriculum" },
    accent: "#7FE3FF",
    description: {
      ar: "لعبة تعليمية شغّالة على المتصفح اسمها Clean the Feed عن التنمّر الإلكتروني، ومعاها ورقة عمل عن انتقال البيانات جوه المنهج.",
      en: "A browser game called Clean the Feed about cyberbullying, plus a worksheet on how data travels, inside the ICT curriculum.",
    },
    tags: ["HTML game", "Curriculum", "Worksheet"],
    cover: "/media/covers/ict.jpg",
    coverFit: "frame",
    items: [
      {
        id: "game",
        type: "html",
        label: { ar: "لعبة Clean the Feed", en: "Clean the Feed game" },
        href: "/media/ict/clean-the-feed.html",
      },
      {
        id: "doc",
        type: "doc",
        label: { ar: "ورقة عمل: كيف تنتقل البيانات", en: "Worksheet: how data travels" },
        href: "https://how-data-travels.vercel.app/",
      },
    ],
  },
  {
    id: "ict-research",
    name: "ICT Research",
    title: { ar: "بحث منهج ICT", en: "ICT research" },
    category: { ar: "بحث", en: "Research" },
    accent: "#8FD6FF",
    description: {
      ar: "بحث في منهج ICT، والبيانات والنتايج متجمّعة في شيت Excel منظّم يقدر أي حد يرجع له.",
      en: "Research on the ICT curriculum, with the data and results collected in a structured spreadsheet anyone can go back to.",
    },
    tags: ["Excel", "Research", "Data"],
    cover: "/media/covers/research.jpg",
    coverFit: "frame",
    items: [
      {
        id: "sheet",
        type: "excel",
        label: { ar: "شيت البحث (Excel)", en: "Research sheet (Excel)" },
        href: "/media/research/ict-research.xlsx",
      },
    ],
  },
  {
    id: "steam-scout",
    name: "STEAM Scout",
    title: { ar: "كشافة STEAM", en: "STEAM scout" },
    category: { ar: "STEAM", en: "STEAM" },
    accent: "#5FA8FF",
    description: {
      ar: "مشروع كشافة STEAM — محور القصص الثلاث — بفيديو عن المشروع وفيديو للصف التاسع.",
      en: "The STEAM Scout project, story theme three, with a project video and a grade 9 video.",
    },
    tags: ["Video", "STEAM", "Activities"],
    cover: "/media/covers/steam.jpg",
    items: [
      {
        id: "video",
        type: "video",
        label: { ar: "فيديو المشروع", en: "Project video" },
        href: "https://drive.google.com/file/d/1LgB7xSCf4V5mmBmfnzGABUlfyVoD6x8X/view",
      },
      {
        id: "video-9",
        type: "video",
        label: { ar: "فيديو الصف التاسع", en: "Grade 9 video" },
        href: "https://drive.google.com/file/d/17ihBX-WKkQqv7qmuBh-FbFYD14x3NszJ/view",
      },
    ],
  },
  {
    id: "web-developments",
    name: "Web Developments",
    title: { ar: "تطوير الويب", en: "Web development" },
    category: { ar: "دروس ويب", en: "Web lessons" },
    accent: "#CBE2FE",
    description: {
      ar: "دروس تطوير ويب كاملة: فيديوهات شرح، عروض تقديمية، أوراق عمل، وكويز تفاعلي على المتصفح — الدرس الأول والدرس الثالث.",
      en: "Full web development lessons: explainer videos, presentations, worksheets and an interactive browser quiz — lesson one and lesson three.",
    },
    tags: ["HTML", "CSS", "Video", "Quiz"],
    cover: "/media/covers/web.jpg",
    coverFit: "frame",
    items: [
      { id: "l1-deck-1", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "pptx", label: { ar: "عرض ١ — كيف يعمل الويب", en: "Deck 1 — how the web works" }, href: "/media/web/l1/study-guide.pptx" },
      { id: "l1-deck-2", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "pptx", label: { ar: "عرض ٢ — HTML", en: "Deck 2 — HTML" }, href: "https://drive.google.com/file/d/1CL-2zSMuwvDg0k2DjBT9yKc-M0C894JK/view" },
      { id: "l1-video", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "video", label: { ar: "فيديو الشرح", en: "Lesson video" }, href: "https://drive.google.com/file/d/1EPPdeM47T_dnYtaxhHXUkQcW5S2Dn0o3/view" },
      { id: "l1-quiz", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "html", label: { ar: "كويز تفاعلي", en: "Interactive quiz" }, href: "/media/web/l1/quiz.html" },
      { id: "l1-notes", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "doc", label: { ar: "ملاحظات الدرس", en: "Lesson notes" }, href: "/media/web/l1/notes.doc" },
      { id: "l1-lecture", group: { ar: "الدرس الأول", en: "Lesson one" }, type: "doc", label: { ar: "محاضرة كيف يعمل الويب", en: "How the web works lecture" }, href: "/media/web/l1/lecture.docx" },

      { id: "l3-deck", group: { ar: "الدرس الثالث", en: "Lesson three" }, type: "pptx", label: { ar: "عرض الدرس الثالث", en: "Lesson three deck" }, href: "/media/web/l3/deck.pptx" },
      { id: "l3-video", group: { ar: "الدرس الثالث", en: "Lesson three" }, type: "video", label: { ar: "فيديو الدرس الثالث", en: "Lesson three video" }, href: "https://drive.google.com/file/d/1KreeKfZ7CdxibZ43zqieXGNbvoauSWhV/view" },

      {
        id: "slides",
        group: { ar: "من العروض", en: "From the decks" },
        type: "image",
        label: { ar: "صور من العروض", en: "Slides from the decks" },
        gallery: [
          "/media/web/l3/slide-1.jpg",
          "/media/web/l3/slide-2.jpg",
          "/media/web/l3/slide-3.jpg",
          "/media/web/l3/slide-4.jpg",
          "/media/web/l1/slide-1.jpg",
          "/media/web/l1/slide-2.jpg",
        ],
      },
    ],
  },
];

/* ---------------------------------------------------------------- أنواع الملفات */
export const typeMeta = {
  pptx: { ext: "PPTX", label: { ar: "عرض تقديمي", en: "Presentation" }, icon: "▤" },
  video: { ext: "MP4", label: { ar: "فيديو", en: "Video" }, icon: "▶" },
  html: { ext: "HTML", label: { ar: "صفحة تفاعلية", en: "Interactive page" }, icon: "</>" },
  image: { ext: "IMG", label: { ar: "صورة", en: "Image" }, icon: "◨" },
  excel: { ext: "XLSX", label: { ar: "شيت بيانات", en: "Spreadsheet" }, icon: "▦" },
  pdf: { ext: "PDF", label: { ar: "ملف PDF", en: "PDF" }, icon: "▥" },
  doc: { ext: "DOC", label: { ar: "مستند", en: "Document" }, icon: "▧" },
  link: { ext: "URL", label: { ar: "رابط", en: "Link" }, icon: "↗" },
};
