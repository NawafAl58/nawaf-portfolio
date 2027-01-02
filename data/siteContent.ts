export type Language = "en" | "ar";

type Project = {
  name: string;
  description: string;
  stack: string[];
  status: string;
  icon: string;
  image?: string;
  highlightStatus?: boolean;
  url?: string;
  stat?: string;
};

type Business = {
  name: string;
  description: string;
  url: string;
  image?: string;
  stat?: string;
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
      name: "ArabOBD",
      description:
        "Live Arabic-first OBD2 fault-code guide covering 532 codes with symptoms, severity, Saudi repair costs, and mechanic guidance. Growing organic search traffic, monetized with affiliate recommendations.",
      stack: ["Next.js", "Programmatic SEO", "Arabic UX"],
      status: "Live",
      icon: "diagnostics",
      highlightStatus: true,
      url: "https://arabobd.com",
      image: "/projects/arabobd.svg",
      stat: "532 fault codes",
    },
    {
      name: "ZATCA E-Invoice Scanner",
      description:
        "A live web tool for parsing and validating Saudi e-invoicing TLV QR codes.",
      stack: ["Next.js", "Tailwind", "QR/TLV"],
      status: "Live",
      icon: "shield",
      url: "https://tax-c.vercel.app/",
      image: "/projects/zatca.svg",
      stat: "ZATCA invoice checks",
    },
  ],
  ar: [
    {
      name: "ArabOBD",
      description:
        "دليل عربي حي لأكواد أعطال OBD2 يغطي 532 كودًا مع الأعراض والخطورة وتكلفة الإصلاح في السعودية وإرشادات للتعامل مع الميكانيكي. زيارات بحث عضوية متنامية ودخل من روابط تسويقية.",
      stack: ["Next.js", "SEO برمجي", "تجربة عربية"],
      status: "حي الآن",
      icon: "diagnostics",
      highlightStatus: true,
      url: "https://arabobd.com",
      image: "/projects/arabobd.svg",
      stat: "532 كود عطل",
    },
    {
      name: "ماسح الفواتير الإلكترونية ZATCA",
      description:
        "أداة ويب حية لتحليل رموز QR وفك ترميز TLV والتحقق من بيانات الفوترة الإلكترونية السعودية.",
      stack: ["Next.js", "Tailwind", "QR/TLV"],
      status: "حي الآن",
      icon: "shield",
      url: "https://tax-c.vercel.app/",
      image: "/projects/zatca.svg",
      stat: "فحص فواتير ZATCA",
    },
  ],
};

const businessData = {
  en: [
    {
      name: "VoltTech",
      description:
        "Registered Jeddah PC repair and custom gaming PC building service. Handled around 80 gaming PCs; currently paused for new customers while focusing on digital products.",
      url: "https://volttech.online",
      image: "/projects/volttech.svg",
      stat: "~80 gaming PCs",
    },
    {
      name: "L3eeb",
      description: "Digital gaming store on RMZ with real customer sales, built and run end to end: products, payments, and delivery.",
      url: "https://L3eeb.rmz.gg",
      image: "/projects/l3eeb.svg",
      stat: "Real sales",
    },
  ] satisfies Business[],
  ar: [
    {
      name: "VoltTech",
      description: "خدمة مسجلة في جدة لصيانة وتجميع حواسيب القيمنق، تعاملت مع حوالي 80 جهاز قيمنق. متوقفة حاليًا عن استقبال عملاء جدد مع التركيز على المنتجات الرقمية.",
      url: "https://volttech.online",
      image: "/projects/volttech.svg",
      stat: "~80 جهاز قيمنق",
    },
    {
      name: "L3eeb",
      description: "متجر قيمنق رقمي على منصة رمز بمبيعات حقيقية، بنيته وأديره بالكامل: المنتجات والدفع والتسليم.",
      url: "https://L3eeb.rmz.gg",
      image: "/projects/l3eeb.svg",
      stat: "مبيعات حقيقية",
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
        "IT student and builder of Arabic-first products, bridging web development and automation with PC hardware engineering and automotive diagnostics.",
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
    stats: [
      { value: "532", label: "fault codes documented" },
      { value: "~80", label: "gaming PCs handled" },
      { value: "4", label: "live products in market" },
      { value: "AR-first", label: "built for Saudi users" },
    ],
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
        "Live products I built and run, focused on Arabic-first tools for Saudi users.",
      items: projectData.en,
    },
    businesses: {
      eyebrow: "Beyond the screen",
      title: "Businesses",
      description:
        "Independent ventures providing hands-on service and digital products.",
      visit: "Visit website",
      items: businessData.en,
    },
    contact: {
      eyebrow: "Say hello",
      title: "Open to training and IT opportunities",
      description:
        "I am preparing for coop training and IT roles after graduation. Reach me on WhatsApp or email about training, technology, or building something useful.",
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
        "طالب تقنية معلومات وأبني منتجات عربية أولًا، وأجمع بين تطوير الويب والأتمتة وهندسة أجهزة الكمبيوتر وتشخيص أعطال السيارات.",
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
    stats: [
      { value: "532", label: "كود عطل موثق" },
      { value: "~80", label: "جهاز قيمنق تعاملت معه" },
      { value: "4", label: "منتجات حية في السوق" },
      { value: "عربي أولًا", label: "مبني للمستخدم السعودي" },
    ],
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
        "منتجات حية بنيتها وأديرها، تركز على أدوات عربية أولًا للمستخدم السعودي.",
      items: projectData.ar,
    },
    businesses: {
      eyebrow: "أعمال خارج الشاشة",
      title: "الأعمال",
      description: "مشاريع مستقلة تقدم خدمات عملية ومنتجات رقمية.",
      visit: "زيارة الموقع",
      items: businessData.ar,
    },
    contact: {
      eyebrow: "أهلاً بك",
      title: "متاح لفرص التدريب وتقنية المعلومات",
      description:
        "أستعد للتدريب التعاوني وفرص تقنية المعلومات بعد التخرج. تواصل معي واتساب أو بريدًا بخصوص التدريب أو التقنية أو بناء شيء مفيد.",
      whatsapp: "واتساب",
      email: "راسلني",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ",
      copyFailed: "تعذر النسخ",
    },
    footer: { backToTop: "العودة للأعلى" },
  },
} satisfies Record<Language, unknown>;
