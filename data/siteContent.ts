export type Language = "en" | "ar";

type Project = {
  name: string;
  description: string;
  stack: string[];
  status: string;
  icon: string;
  image?: string;
  highlightStatus?: boolean;
};

type Business = {
  name: string;
  description: string;
  url: string;
};

export const CONTACT_LINKS = {
  whatsapp: "https://wa.me/966580083838",
  email: "FF5XKK@GMAIL.COM",
  github: "https://github.com/NawafAl58",
  linkedin: "",
} as const;

const projectData: Record<Language, Project[]> = {
  en: [
    {
      name: "Taghtiya (تَغطية)",
      description:
        "A seasonal and temporary retail staffing platform connecting supervisors with candidates across malls in Saudi Arabia.",
      stack: ["Next.js", "Supabase", "Tailwind"],
      status: "Prototype",
      icon: "blocks",
    },
    {
      name: "Tashleehak (تشليحك)",
      description:
        "A marketplace connecting car owners in Jeddah with salvage yards and workshops for spare parts.",
      stack: ["Next.js", "Supabase"],
      status: "Prototype",
      icon: "wrench",
    },
    {
      name: "AlphaPulse",
      description:
        "A Python-based stock screener web app covering Saudi (Tadawul) and US stock markets.",
      stack: ["Python", "Web App"],
      status: "Project",
      icon: "code",
    },
    {
      name: "ZATCA E-Invoice Scanner",
      description:
        "A web tool for parsing and validating Saudi e-invoicing TLV QR codes.",
      stack: ["Next.js", "Tailwind", "QR/TLV"],
      status: "Project",
      icon: "shield",
    },
    {
      name: "Arabic OBD2 Code Directory",
      description:
        "A fast, searchable Arabic directory explaining OBD2 fault codes, symptoms, severity, and likely causes.",
      stack: ["Next.js", "Programmatic SEO"],
      status: "Coming Soon",
      icon: "diagnostics",
      highlightStatus: true,
    },
  ],
  ar: [
    {
      name: "تَغطية (Taghtiya)",
      description:
        "منصة للتوظيف الموسمي والمؤقت في قطاع التجزئة، تربط المشرفين بالمرشحين في مراكز التسوق بالمملكة.",
      stack: ["Next.js", "Supabase", "Tailwind"],
      status: "نموذج أولي",
      icon: "blocks",
    },
    {
      name: "تشليحك (Tashleehak)",
      description:
        "سوق يربط ملاك السيارات في جدة بتشاليح وورش السيارات للعثور على قطع الغيار.",
      stack: ["Next.js", "Supabase"],
      status: "نموذج أولي",
      icon: "wrench",
    },
    {
      name: "AlphaPulse",
      description:
        "تطبيق ويب لفحص الأسهم مبني باستخدام Python ويغطي السوق السعودي (تداول) والأسواق الأمريكية.",
      stack: ["Python", "تطبيق ويب"],
      status: "مشروع",
      icon: "code",
    },
    {
      name: "ماسح الفواتير الإلكترونية ZATCA",
      description:
        "أداة ويب لتحليل رموز QR وفك ترميز TLV والتحقق من بيانات الفوترة الإلكترونية السعودية.",
      stack: ["Next.js", "Tailwind", "QR/TLV"],
      status: "مشروع",
      icon: "shield",
    },
    {
      name: "دليل رموز أعطال OBD2 العربي",
      description:
        "دليل عربي سريع وقابل للبحث يشرح رموز أعطال OBD2 وأعراضها وخطورتها وأسبابها المحتملة.",
      stack: ["Next.js", "SEO برمجي"],
      status: "قريباً",
      icon: "diagnostics",
      highlightStatus: true,
    },
  ],
};

const businessData = {
  en: [
    {
      name: "VoltTech",
      description:
        "A home-based PC maintenance, repair, and custom gaming PC building service in Jeddah.",
      url: "https://volttech.online",
    },
    {
      name: "L3eeb",
      description: "An online digital storefront selling video games and gaming products.",
      url: "https://L3eeb.rmz.gg",
    },
  ] satisfies Business[],
  ar: [
    {
      name: "VoltTech",
      description: "خدمة منزلية في جدة لصيانة وإصلاح أجهزة الكمبيوتر وتجميع حواسيب ألعاب مخصصة.",
      url: "https://volttech.online",
    },
    {
      name: "L3eeb",
      description: "متجر رقمي عبر الإنترنت لبيع ألعاب الفيديو ومنتجات الألعاب.",
      url: "https://L3eeb.rmz.gg",
    },
  ] satisfies Business[],
};

export const siteContent = {
  en: {
    brand: "Nawaf Alnazawi",
    navLabel: "Main navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    nav: {
      focus: "Focus",
      projects: "Projects",
      businesses: "Businesses",
      contact: "Contact",
    },
    hero: {
      badge:
        "IT & Cybersecurity Student · Prince Abdulrahman bin Musaed University",
      location: "Jeddah, Saudi Arabia",
      name: "Nawaf Ahmed Mohammed Alnazawi",
      tagline:
        "Bridging web development and automation with PC hardware engineering and automotive diagnostics.",
      rotatingRoles: [
        "Web Development & Automation",
        "PC Hardware Engineering",
        "Automotive Tech & OBD2",
        "Cybersecurity Student",
      ],
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      scroll: "Scroll to explore",
    },
    terminal: {
      prompt: "nawaf@jeddah:~$",
      commands: ["$ whoami", "$ focus", "$ businesses", "$ status"],
      outputs: [
        "Nawaf Ahmed Mohammed Alnazawi",
        "[Next.js, Python, PC Builds, OBD2]",
        "VoltTech · L3eeb",
        "Building & shipping...",
      ],
      title: "Live terminal",
    },
    focus: {
      eyebrow: "What I do",
      title: "Areas of focus",
      description:
        "Curiosity across software, hardware, and automotive technology—built around practical tools and real-world problem solving.",
      items: [
        {
          title: "Web Development & Automation",
          description:
            "Practical web tools and APIs, with a focus on useful products and streamlined workflows.",
          skills: ["Next.js", "Python", "Supabase", "APIs"],
          icon: "code",
        },
        {
          title: "PC Hardware & Building",
          description:
            "Custom PC builds, troubleshooting, BIOS and hardware diagnostics, and stability testing.",
          skills: ["Custom builds", "BIOS", "Diagnostics"],
          icon: "cpu",
        },
        {
          title: "Automotive Tech & Diagnostics",
          description:
            "Vehicle diagnostics, automotive data tools, and marketplace platforms for car owners.",
          skills: ["OBD2", "Vehicle data", "Marketplaces"],
          icon: "diagnostics",
        },
      ],
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects & apps",
      description:
        "A mix of tools and platforms built to solve focused problems across commerce, finance, and automotive tech.",
      items: projectData.en,
    },
    businesses: {
      eyebrow: "Beyond the screen",
      title: "Active businesses",
      description:
        "Independent ventures providing hands-on service and digital products.",
      visit: "Visit website",
      items: businessData.en,
    },
    contact: {
      eyebrow: "Say hello",
      title: "Have a project in mind?",
      description:
        "I’m open to conversations about technology, practical ideas, and opportunities to build something useful.",
      whatsapp: "WhatsApp",
      email: "Email me",
      copyEmail: "Copy email",
      copied: "Copied",
      copyFailed: "Copy failed",
    },
    footer: { backToTop: "Back to top" },
  },
  ar: {
    brand: "نواف النزاوي",
    navLabel: "التنقل الرئيسي",
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    nav: {
      focus: "مجالات التركيز",
      projects: "المشاريع",
      businesses: "الأعمال",
      contact: "التواصل",
    },
    hero: {
      badge: "طالب تقنية المعلومات والأمن السيبراني · جامعة الأمير عبد الرحمن بن مساعد",
      location: "جدة، المملكة العربية السعودية",
      name: "نواف أحمد محمد النزاوي",
      tagline:
        "أجمع بين تطوير الويب والأتمتة وهندسة أجهزة الكمبيوتر وتشخيص أعطال السيارات.",
      rotatingRoles: [
        "تطوير الويب والأتمتة",
        "صيانة وتجميع أجهزة الـ PC",
        "تقنيات وتشخيص السيارات OBD2",
        "طالب أمن سيبراني",
      ],
      primaryCta: "استكشف المشاريع",
      secondaryCta: "تواصل معي",
      scroll: "تابع لاستكشاف المزيد",
    },
    terminal: {
      prompt: "nawaf@jeddah:~$",
      commands: ["$ whoami", "$ focus", "$ businesses", "$ status"],
      outputs: [
        "نواف أحمد محمد النزاوي",
        "[Next.js, Python, PC Builds, OBD2]",
        "VoltTech · L3eeb",
        "أبني وأطلق...",
      ],
      title: "سطر الأوامر",
    },
    focus: {
      eyebrow: "ما أعمل عليه",
      title: "مجالات التركيز",
      description:
        "اهتمامات متنوعة في البرمجيات والأجهزة وتقنيات السيارات، مع التركيز على الأدوات العملية وحل المشكلات الواقعية.",
      items: [
        {
          title: "تطوير الويب والأتمتة",
          description: "أدوات ويب وواجهات API عملية، مع التركيز على المنتجات المفيدة وسير العمل الأكثر كفاءة.",
          skills: ["Next.js", "Python", "Supabase", "واجهات API"],
          icon: "code",
        },
        {
          title: "أجهزة الكمبيوتر وتجميعها",
          description: "تجميع أجهزة مخصصة، واستكشاف الأعطال، وتشخيص BIOS والأجهزة، واختبار الاستقرار.",
          skills: ["تجميع مخصص", "BIOS", "تشخيص"],
          icon: "cpu",
        },
        {
          title: "تقنيات السيارات وتشخيصها",
          description: "تشخيص المركبات وأدوات بيانات السيارات ومنصات الأسواق المخصصة لملاك السيارات.",
          skills: ["OBD2", "بيانات المركبات", "الأسواق"],
          icon: "diagnostics",
        },
      ],
    },
    projects: {
      eyebrow: "أعمال مختارة",
      title: "المشاريع والتطبيقات",
      description:
        "مجموعة من الأدوات والمنصات لحل تحديات محددة في التجارة والتمويل وتقنيات السيارات.",
      items: projectData.ar,
    },
    businesses: {
      eyebrow: "أعمال خارج الشاشة",
      title: "الأعمال النشطة",
      description: "مشاريع مستقلة تقدم خدمات عملية ومنتجات رقمية.",
      visit: "زيارة الموقع",
      items: businessData.ar,
    },
    contact: {
      eyebrow: "أهلاً بك",
      title: "هل لديك فكرة لمشروع؟",
      description:
        "يسعدني الحديث عن التقنية والأفكار العملية والفرص لبناء شيء مفيد.",
      whatsapp: "واتساب",
      email: "راسلني",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ",
      copyFailed: "تعذر النسخ",
    },
    footer: { backToTop: "العودة للأعلى" },
  },
} satisfies Record<Language, unknown>;
