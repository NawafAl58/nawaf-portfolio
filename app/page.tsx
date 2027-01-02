"use client";

import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  Check,
  Code2,
  Cpu,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorCog,
  Phone,
  ShieldCheck,
  Smartphone,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { useEffect, useState, type PointerEvent } from "react";
import { CONTACT_LINKS, siteContent, type Language } from "../data/siteContent";

const iconMap: Record<string, LucideIcon> = {
  blocks: Blocks,
  code: Code2,
  cpu: Cpu,
  diagnostics: MonitorCog,
  github: Code2,
  mail: Mail,
  message: MessageCircle,
  phone: Phone,
  shield: ShieldCheck,
  smartphone: Smartphone,
  wrench: Wrench,
};

const navItems = [
  { key: "focus", href: "#focus" },
  { key: "projects", href: "#projects" },
  { key: "businesses", href: "#businesses" },
  { key: "contact", href: "#contact" },
] as const;

const revealContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const revealItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const terminalContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.52, delayChildren: 0.5 } },
};

const terminalRow: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28 } },
};

function LanguageToggle({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div
      className="flex items-center rounded-full border border-zinc-800 bg-zinc-900/80 p-1 text-xs font-medium"
      aria-label={language === "en" ? "Select language" : "اختر اللغة"}
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={language === "en"}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          language === "en" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-200"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("ar")}
        aria-pressed={language === "ar"}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          language === "ar" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-200"
        }`}
      >
        عربي
      </button>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyFailed, setEmailCopyFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(
    siteContent.en.hero.rotatingRoles[0].length,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const content = siteContent[language];
  const isArabic = language === "ar";
  const prefersReducedMotion = useReducedMotion() ?? false;
  const roles = content.hero.rotatingRoles;
  const currentRole = roles[roleIndex % roles.length];
  const typedRole = prefersReducedMotion
    ? roles[0]
    : currentRole.slice(0, visibleCharacters);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      if (window.localStorage.getItem("portfolio-language") === "ar") {
        // Restore after hydration so server and first client renders both default to English.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLanguage("ar");
      }
    } catch {
      // Storage may be disabled; English remains the default.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("portfolio-language", language);
    } catch {
      // The visible language and document direction still update without storage.
    }
  }, [isArabic, language]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const finishedTyping = !isDeleting && visibleCharacters >= currentRole.length;
    const finishedDeleting = isDeleting && visibleCharacters <= 0;
    const delay = finishedTyping ? 1350 : finishedDeleting ? 260 : isDeleting ? 42 : 72;
    const timeout = window.setTimeout(() => {
      if (finishedTyping) {
        setIsDeleting(true);
      } else if (finishedDeleting) {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else {
        setVisibleCharacters((count) => Math.max(0, count + (isDeleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [currentRole, isDeleting, prefersReducedMotion, roles.length, visibleCharacters]);

  function trackCardPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || prefersReducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setEmailCopied(true);
      setEmailCopyFailed(false);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
      setEmailCopyFailed(true);
    }
  }

  function renderNavItems(onNavigate?: () => void) {
    return navItems.map(({ key, href }) => (
      <a
        key={key}
        href={href}
        onClick={onNavigate}
        className="text-sm text-zinc-400 transition-colors hover:text-white"
      >
        {content.nav[key]}
      </a>
    ));
  }

  const contactItems = [
    { key: "whatsapp", label: content.contact.whatsapp, href: CONTACT_LINKS.whatsapp, icon: MessageCircle },
    { key: "github", label: "GitHub", href: CONTACT_LINKS.github, icon: Code2 },
    { key: "linkedin", label: "LinkedIn", href: CONTACT_LINKS.linkedin, icon: ArrowUpRight },
  ].filter((item) => item.href.length > 0);

  return (
    <main id="top" className="relative z-10 min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 border-b border-zinc-800/70 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="text-sm font-semibold tracking-tight text-white sm:text-base">
            {content.brand}
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label={content.navLabel}>
            {renderNavItems()}
            <LanguageToggle language={language} onChange={setLanguage} />
          </nav>
          <div className="flex items-center gap-3 md:hidden">
            <LanguageToggle language={language} onChange={setLanguage} />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              aria-label={menuOpen ? content.closeMenu : content.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label={content.navLabel}
            className="border-t border-zinc-800/70 bg-[#09090b] px-5 py-5 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-5">
              {renderNavItems(() => setMenuOpen(false))}
            </div>
          </nav>
        )}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-cyan-400"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : scrollProgress,
            transformOrigin: isArabic ? "right center" : "left center",
          }}
        />
      </header>

      <section
        className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-6xl grid-cols-1 items-center gap-8 overflow-hidden px-6 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 size-[26rem] rounded-full bg-cyan-500/[0.07] blur-[90px]"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 20, -8, 0], y: [0, -16, 8, 0], scale: [1, 1.06, 0.97, 1] }
          }
          transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        />
        <div className="relative z-10 lg:col-span-7">
          <div className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-xs font-medium text-zinc-300 sm:text-sm">
            <span className="size-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.55)]" />
            <span>{content.hero.badge}</span>
          </div>
          <div className="mb-5 flex items-center gap-2 text-sm text-zinc-500">
            <MapPin size={15} className="text-cyan-500" aria-hidden="true" />
            <span>{content.hero.location}</span>
          </div>
          <h1 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]">
            {content.hero.name}
          </h1>
          <div
            className="mt-5 flex min-h-7 items-center gap-1.5 text-base font-medium text-cyan-300 sm:mt-6 sm:text-lg"
          >
            <span>{typedRole}</span>
            <span aria-hidden="true" className="typewriter-cursor h-5 w-px bg-cyan-300 sm:h-6" />
          </div>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            {content.hero.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-cyan-400 hover:shadow-[0_0_22px_rgba(6,182,212,0.18)]"
            >
              {content.hero.primaryCta}
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
            >
              {content.hero.secondaryCta}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <a
            href="#focus"
            className="mt-14 hidden items-center gap-2 text-xs text-zinc-600 transition-colors hover:text-zinc-400 sm:mt-16 sm:inline-flex"
          >
            {content.hero.scroll}
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>

        <motion.div
          className="relative z-10 w-full lg:col-span-5"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: prefersReducedMotion ? 0 : 0.18 }}
        >
          <motion.div
            className="terminal-window card-glow relative w-full overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-950/85 text-left shadow-2xl shadow-black/30 backdrop-blur-xl"
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 7.5, ease: "easeInOut", repeat: Infinity }}
            onPointerMove={trackCardPointer}
            dir="ltr"
            aria-label={content.terminal.title}
          >
            <div dir="ltr" className="flex items-center justify-between border-b border-zinc-800 px-5 py-4 text-left">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="size-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {content.terminal.prompt}
              </span>
              <Code2 size={15} className="text-zinc-600" aria-hidden="true" />
            </div>
            <motion.div
              dir="ltr"
              className="space-y-5 px-5 py-6 text-left font-mono text-xs sm:px-6 sm:py-7 sm:text-sm"
              variants={terminalContainer}
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
            >
              {content.terminal.commands.map((command, index) => (
                <motion.div key={command} variants={terminalRow} className="space-y-2">
                  <p dir="ltr" className="text-left text-cyan-300">
                    <span className="mr-2 text-emerald-400">›</span>
                    {command}
                  </p>
                  <p dir="ltr" className="pl-5 text-left text-zinc-300">
                    {index === content.terminal.commands.length - 1 ? (
                      <span dir="ltr" className="inline-flex items-center gap-2 text-left text-emerald-300">
                        <motion.span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-emerald-400"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: [0.45, 1, 0.45], scale: [0.85, 1, 0.85] }
                          }
                          transition={{ duration: 1.8, repeat: Infinity }}
                        />
                        <span
                          dir={isArabic ? "rtl" : "ltr"}
                          style={isArabic ? { fontFamily: "var(--font-arabic), sans-serif" } : undefined}
                        >
                          {content.terminal.outputs[index]}
                        </span>
                      </span>
                    ) : (
                      <span
                        dir={isArabic && index === 0 ? "rtl" : "ltr"}
                        style={
                          isArabic && index === 0
                            ? { fontFamily: "var(--font-arabic), sans-serif" }
                            : undefined
                        }
                      >
                        {content.terminal.outputs[index]}
                      </span>
                    )}
                  </p>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 border-t border-zinc-800 pt-4 text-[11px] text-zinc-600">
                <span className="size-1.5 rounded-full bg-cyan-500" />
                <span>JEDDAH, SA</span>
                <span className="ml-auto">UTF-8</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <section aria-label="Stats" className="border-t border-zinc-900 bg-zinc-950/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-5 py-10 sm:px-8 lg:grid-cols-4">
          {content.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={revealItem}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView={prefersReducedMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.4 }}
              className="px-2 py-3 text-center sm:px-4"
            >
              <p className="text-3xl font-bold tracking-tight text-cyan-300 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs text-zinc-500 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="focus" className="scroll-mt-24 border-t border-zinc-900 bg-zinc-950/40">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            variants={revealItem}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="mb-11 max-w-xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
              {content.focus.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {content.focus.title}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{content.focus.description}</p>
          </motion.div>
          <motion.div
            variants={revealContainer}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {content.focus.items.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.article
                  key={item.title}
                  variants={revealItem}
                  onPointerMove={trackCardPointer}
                  className="card-glow relative isolate overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-colors hover:border-zinc-700 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/[0.07] text-cyan-400">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-zinc-600">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-medium text-zinc-100">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-zinc-800 px-2.5 py-1 text-xs text-zinc-500">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            variants={revealItem}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
          >
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
                {content.projects.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {content.projects.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-500">{content.projects.description}</p>
          </motion.div>
          <motion.div
            variants={revealContainer}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {content.projects.items.map((project) => {
              const Icon = iconMap[project.icon];
              return (
                <motion.article
                  key={project.name}
                  variants={revealItem}
                  onPointerMove={trackCardPointer}
                  className="card-glow group relative isolate flex min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b] p-5 transition-colors hover:border-zinc-700 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
                >
                  {project.image ? (
                    <div className="relative mb-5 overflow-hidden rounded-xl border border-zinc-700/70">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        loading="lazy"
                        className="aspect-[8/5] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                      {project.stat ? (
                        <span className="absolute bottom-3 start-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur">
                          {project.stat}
                        </span>
                      ) : null}
                    </div>
                  ) : (
                    <div className="mb-5 flex h-24 items-center justify-center rounded-xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.08] via-zinc-900/70 to-zinc-900/80">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-300/10 bg-zinc-950/70 text-cyan-300">
                        <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                    </div>
                  )}
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-white">{project.name}</h3>
                    <span
                      className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium ${
                        project.highlightStatus
                          ? "border-cyan-400/25 bg-cyan-400/[0.08] text-cyan-300"
                          : "border-zinc-700 text-zinc-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-zinc-400">{project.description}</p>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-cyan-300 hover:text-cyan-200">
                      {project.url.replace("https://", "").replace(/\/$/, "")} ↗
                    </a>
                  ) : null}
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-md bg-zinc-900 px-2 py-1 text-[11px] text-zinc-500">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="businesses" className="scroll-mt-24 border-y border-zinc-900 bg-zinc-950/40">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            variants={revealItem}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="mb-11 max-w-xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
              {content.businesses.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {content.businesses.title}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{content.businesses.description}</p>
          </motion.div>
          <motion.div
            variants={revealContainer}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {content.businesses.items.map((business) => (
              <motion.article
                key={business.name}
                variants={revealItem}
                onPointerMove={trackCardPointer}
                className="card-glow group relative isolate flex flex-col justify-between gap-7 overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-colors hover:border-zinc-700 motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:p-7"
              >
                {business.image ? (
                  <div className="relative overflow-hidden rounded-xl border border-zinc-700/70">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={business.image}
                      alt={`${business.name} preview`}
                      loading="lazy"
                      className="aspect-[8/5] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                    {business.stat ? (
                      <span className="absolute bottom-3 start-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur">
                        {business.stat}
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div>
                  <div className="mb-5 flex size-11 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/[0.07] text-cyan-400">
                    <Wrench size={19} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{business.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">{business.description}</p>
                </div>
                <a
                  href={business.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-cyan-300"
                >
                  {content.businesses.visit}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            variants={revealItem}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#18181b] px-6 py-12 sm:px-12 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-cyan-400/[0.06] blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
                {content.contact.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {content.contact.title}
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-zinc-400">{content.contact.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {CONTACT_LINKS.email && (
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${CONTACT_LINKS.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
                    >
                      <Mail size={16} aria-hidden="true" />
                      {content.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-2.5 text-xs text-zinc-300 transition-colors hover:border-zinc-500"
                    >
                      {emailCopied ? <Check size={14} /> : <Mail size={14} />}
                      {emailCopied
                        ? content.contact.copied
                        : emailCopyFailed
                          ? content.contact.copyFailed
                          : content.contact.copyEmail}
                    </button>
                  </div>
                )}
                {contactItems.map(({ key, label, href, icon: Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 nawafalnazawi.me</span>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-400">
            {content.footer.backToTop}
            <ArrowDown size={12} className="rotate-180" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}
