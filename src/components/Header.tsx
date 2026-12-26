import React, { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage, type Language, type Localized } from "../contexts/LanguageContext";
import { profile } from "../data/profile";
import { openCommandPalette } from "../lib/events";

const navItems: { id: string; label: Localized }[] = [
  { id: "projects", label: { en: "Work", fr: "Projets", ar: "المشاريع" } },
  { id: "journey", label: { en: "Experience", fr: "Parcours", ar: "المسيرة" } },
  { id: "about", label: { en: "About", fr: "À propos", ar: "نبذة" } },
  { id: "skills", label: { en: "Skills", fr: "Compétences", ar: "المهارات" } },
  { id: "contact", label: { en: "Contact", fr: "Contact", ar: "التواصل" } },
];

const languages: { code: Language; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "ar", label: "ع", name: "العربية" },
];

const ui = {
  nav: { en: "Main", fr: "Principal", ar: "الرئيسية" },
  search: { en: "Search or run a command (Ctrl K)", fr: "Rechercher ou lancer une commande (Ctrl K)", ar: "ابحث أو نفّذ أمراً (Ctrl K)" },
  language: { en: "Language", fr: "Langue", ar: "اللغة" },
  theme: { en: "Toggle dark theme", fr: "Basculer le thème sombre", ar: "تبديل المظهر الداكن" },
  menu: { en: "Menu", fr: "Menu", ar: "القائمة" },
};

/** The section crossing the middle of the screen. */
const useActiveSection = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
};

const LanguageSwitch: React.FC = () => {
  const { language, setLanguage, tr } = useLanguage();
  return (
    <div role="group" aria-label={tr(ui.language)} className="flex" dir="ltr">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLanguage(l.code)}
          aria-label={l.name}
          aria-pressed={language === l.code}
          className={`grid h-11 min-w-[2.75rem] place-items-center text-sm transition-colors duration-200 lg:min-w-[2.25rem] ${
            language === l.code ? "font-bold text-heading" : "text-muted hover:text-heading"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const { theme, toggleTheme } = useTheme();
  const { language, tr } = useLanguage();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="wrap flex h-16 items-center gap-1">
        <a href="#home" className="me-auto flex h-full items-center whitespace-nowrap text-lg font-bold text-heading max-[359px]:text-base">
          {language === "ar" ? profile.nameAr : "Abdoulaye Zakaria"}
        </a>

        <nav aria-label={tr(ui.nav)} className="me-3 hidden lg:block">
          <ul className="flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative flex h-16 items-center px-3.5 text-base transition-colors duration-200 after:absolute after:inset-x-3.5 after:-bottom-px after:h-0.5 ${
                    active === item.id ? "text-heading after:bg-accent" : "text-muted hover:text-heading"
                  }`}
                >
                  {tr(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <LanguageSwitch />
        </div>
        <button onClick={openCommandPalette} aria-label={tr(ui.search)} title={tr(ui.search)} className="icon-btn">
          <Search size={19} />
        </button>
        <button onClick={toggleTheme} aria-label={tr(ui.theme)} aria-pressed={theme === "dark"} className="icon-btn">
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={tr(ui.menu)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="icon-btn -me-3 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={tr(ui.nav)} className="wrap absolute inset-x-0 top-full border-y border-line bg-surface pb-4 lg:hidden">
          <ul>
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-line">
                <a href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="block py-3.5 text-xl font-semibold text-heading">
                  {tr(item.label)}
                </a>
              </li>
            ))}
          </ul>
          <div className="-ms-3 mt-3">
            <LanguageSwitch />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
