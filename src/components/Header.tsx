import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BookIcon, CodeIcon, GitCommitIcon, IssueOpenedIcon, MoonIcon, PersonIcon, RepoIcon, SearchIcon, SunIcon, type Icon } from "@primer/octicons-react";
import { themes, useTheme, type Theme } from "../contexts/ThemeContext";
import { useLanguage, type Language, type Localized } from "../contexts/LanguageContext";
import { milestones } from "../data/journey";
import { asset, profile } from "../data/profile";
import { projects } from "../data/projects";
import { openCommandPalette } from "../lib/events";

const tabs: { id: string; icon: Icon; label: Localized; count?: number }[] = [
  { id: "home", icon: PersonIcon, label: { en: "Overview", fr: "Aperçu", ar: "نظرة عامة" } },
  { id: "projects", icon: RepoIcon, label: { en: "Projects", fr: "Projets", ar: "المشاريع" }, count: projects.length },
  { id: "journey", icon: GitCommitIcon, label: { en: "Experience", fr: "Parcours", ar: "المسيرة" }, count: milestones.length },
  { id: "about", icon: BookIcon, label: { en: "About", fr: "À propos", ar: "نبذة" } },
  { id: "skills", icon: CodeIcon, label: { en: "Skills", fr: "Compétences", ar: "المهارات" } },
  { id: "contact", icon: IssueOpenedIcon, label: { en: "Contact", fr: "Contact", ar: "التواصل" } },
];

const languages: { code: Language; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "ar", label: "ع", name: "العربية" },
];

const ui = {
  nav: { en: "Sections", fr: "Sections", ar: "الأقسام" },
  search: { en: "to search or run a command", fr: "pour chercher ou lancer une commande", ar: "للبحث أو تنفيذ أمر" },
  type: { en: "Type", fr: "Tapez", ar: "اكتب" },
  searchLabel: { en: "Search or run a command", fr: "Chercher ou lancer une commande", ar: "ابحث أو نفّذ أمراً" },
  language: { en: "Language", fr: "Langue", ar: "اللغة" },
  theme: { en: "Change theme. Next:", fr: "Changer de thème. Suivant :", ar: "تغيير المظهر. التالي:" },
};

const themeIcon: Record<Theme, React.ReactNode> = {
  light: <SunIcon size={18} />,
  dark: <MoonIcon size={18} />,
  dimmed: <MoonIcon size={18} className="opacity-50" />,
};

/** The section crossing the middle of the screen. */
const useActiveSection = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    tabs.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
};

const Header: React.FC = () => {
  const active = useActiveSection();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, tr } = useLanguage();
  const listRef = useRef<HTMLUListElement>(null);
  const next = themes[(themes.findIndex((t) => t.id === theme) + 1) % themes.length];

  // on phones the tabs scroll sideways: keep the current one in view
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !tab) return;
    const a = list.getBoundingClientRect();
    const b = tab.getBoundingClientRect();
    list.scrollBy({ left: b.left + b.width / 2 - (a.left + a.width / 2), behavior: "smooth" });
  }, [active]);

  return (
    <>
      <header className="wrap flex h-16 items-center gap-2 bg-panel sm:gap-3">
        <a href="#home" className="flex min-h-[2.75rem] min-w-0 items-center gap-3" dir="ltr">
          <img src={asset("favicon.svg")} alt="" className="h-8 w-8 rounded" />
          <span className="truncate text-heading max-[374px]:hidden">
            <strong className="sm:font-normal">{profile.handle}</strong>
            <span className="max-sm:hidden"> <span className="text-muted">/</span> <strong>portfolio</strong></span>
          </span>
        </a>

        <button
          onClick={openCommandPalette}
          aria-label={tr(ui.searchLabel)}
          className="ms-auto flex h-11 items-center gap-2 rounded border border-line bg-surface px-3 text-sm text-muted transition-colors duration-200 hover:border-muted max-lg:w-11 max-lg:justify-center max-lg:px-0"
        >
          <SearchIcon size={16} />
          <span className="hidden whitespace-nowrap lg:inline">
            {tr(ui.type)} <kbd className="mx-0.5 rounded border border-line px-1.5 font-mono text-xs">/</kbd> {tr(ui.search)}
          </span>
        </button>

        <div role="group" aria-label={tr(ui.language)} className="flex" dir="ltr">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              aria-label={l.name}
              aria-pressed={language === l.code}
              className={`grid h-11 w-10 place-items-center rounded text-sm transition-colors duration-200 ${
                language === l.code ? "font-bold text-heading" : "text-muted hover:text-heading"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setTheme(next.id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
          }}
          aria-label={`${tr(ui.theme)} ${tr(next.label)}`}
          title={`${tr(ui.theme)} ${tr(next.label)}`}
          className="icon-btn border border-line bg-surface"
        >
          {themeIcon[theme]}
        </button>
      </header>

      <nav aria-label={tr(ui.nav)} className="sticky top-0 z-50 border-b border-line bg-panel">
        {/* once the profile has scrolled away, a small one takes its place */}
        <a
          href="#home"
          tabIndex={active === "home" ? -1 : 0}
          aria-hidden={active === "home"}
          className={`absolute end-[var(--gutter)] top-0 hidden h-[3.25rem] items-center gap-2.5 text-sm font-semibold text-heading transition duration-300 lg:flex ${
            active === "home" ? "pointer-events-none translate-y-3 opacity-0" : ""
          }`}
        >
          <img src={profile.photo} alt="" width={28} height={28} className="h-7 w-7 rounded-full" />
          {language === "ar" ? profile.nameAr : profile.name}
        </a>
        <ul ref={listRef} className="flex overflow-x-auto overflow-y-hidden overscroll-x-contain px-[calc(var(--gutter)-0.75rem)] [scrollbar-width:none]">
          {tabs.map((t) => (
            <li key={t.id} className="relative shrink-0">
              <a
                href={`#${t.id}`}
                aria-current={active === t.id ? "true" : undefined}
                className={`flex h-[3.25rem] items-center gap-2 px-3 text-[0.95rem] transition-colors duration-200 ${
                  active === t.id ? "font-semibold text-heading" : "text-muted hover:text-heading"
                }`}
              >
                <t.icon size={17} />
                {tr(t.label)}
                {t.count && <span className="rounded-full bg-line/60 px-2 text-xs font-medium text-heading">{t.count}</span>}
              </a>
              {active === t.id && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-[#fd8c73]"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Header;
